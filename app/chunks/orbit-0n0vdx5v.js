import{a as Z3,b as U5,c as o7,d as n7,e as i7,f as s7,g as r7,h as a7,i as t7,j as e7}from"./app-2qn521mt.js";import{oa as J0,pa as j8,qa as n2,ra as l7}from"./app-qyyk46cj.js";import{sa as O0,ta as d5,ua as b3,va as U3,xa as M3,ya as F0}from"./app-tjks3bcf.js";import{Ma as l3,Na as C3,Oa as H8,Pa as u2,Qa as m7,Ra as Y0,Sa as _8,Ta as c7,Ua as d7,Wa as o3}from"./app-n4f01vv4.js";import{rc as X1}from"./app-ch9kdhag.js";function Q5($,J){let X=J.info.offsets[$.id]??J.height($.origin[0],$.origin[2]),[N,_,Q,V,Y,W]=$.bounds;if((V-N)*(W-Q)<30&&Y-_<8){let D=[0,0.5,1].flatMap((K)=>[0,0.5,1].map((I)=>J.height(N+(V-N)*K,Q+(W-Q)*I))),O=_+X-Math.max(...D);if(O>0.15)X-=O}return X}function Y5($,J,X,N,_){let Q=X.heading*Math.PI/180,V=X.span/_,Y=($-N/2)*V,W=(J-_/2)*V/Math.sin(X.pitch*Math.PI/180);return[Y*Math.cos(Q)+W*Math.sin(Q),W*Math.cos(Q)-Y*Math.sin(Q)]}function V5([$,J]){let X=J.x-$.x,N=J.y-$.y;return{x:($.x+J.x)/2,y:($.y+J.y)/2,distance:Math.max(1,Math.hypot(X,N)),angle:Math.atan2(N,X)}}function Q6($,J,X){if(X)return"transform";let[N,_]=J.map((Y,W)=>({x:Y.x-$[W].x,y:Y.y-$[W].y})),Q=Math.hypot(N.x+_.x,N.y+_.y)/2,V=Math.hypot(N.x-_.x,N.y-_.y)/2;if(Q>=5&&Q>V*1.4&&N.x*_.x+N.y*_.y>0)return"orbit";if(V>=5)return"transform";return null}function Y6($,J,X,N,_,Q,V,Y){let W={...$},D=J[0],O=X[0];if(X.length===2){if(D=V5(J),O=V5(X),N==="orbit")return W.heading-=(O.x-D.x)*0.3,W.pitch=Math.max(20,Math.min(65,$.pitch-(O.y-D.y)*0.22)),W;W.span=Math.min(Y.max,Math.max(Y.min,$.span*D.distance/O.distance));let B=O.angle-D.angle;if(!_)W.heading+=Math.atan2(Math.sin(B),Math.cos(B))*180/Math.PI}let K=Y5(D.x,D.y,$,Q,V),I=Y5(O.x,O.y,W,Q,V);return W.x+=K[0]-I[0],W.z+=K[1]-I[1],W}function B5($,{read:J,apply:X,limits:N,fixed:_,start:Q,end:V,pick:Y}){let W=new Map,D=[],O=[],K=null,I=null,B=0,M=()=>Array.from(W.values());function q(){if(cancelAnimationFrame(B),B=0,!W.size||W.size>2)return;let P=M();if(P.every((j,d)=>j.x===D[d].x&&j.y===D[d].y))return;if(P.length===2){let j=Q6(O,P,_());if(j)K=j,O=P;if(!K)return}if(P.length===1&&I)return;X(Y6(J(),D,P,K,_(),$.clientWidth,$.clientHeight,N())),D=P}function L(){D=M(),O=D,K=null}function k(P){let j=$.getBoundingClientRect();return{x:P.clientX-j.left,y:P.clientY-j.top}}function G(P){if(P.pointerType!=="touch")return;P.stopImmediatePropagation(),q();let j=k(P);if(I=W.size===0?j:null,!W.size)Q();W.set(P.pointerId,j),$.setPointerCapture(P.pointerId),L()}function F(P){if(!W.has(P.pointerId))return;P.stopImmediatePropagation();let j=k(P);if(I&&Math.hypot(I.x-j.x,I.y-j.y)>4)I=null;if(W.set(P.pointerId,j),!B)B=requestAnimationFrame(q)}function w(P){if(!W.has(P.pointerId))return;if(P.stopImmediatePropagation(),P.type==="pointerup")F(P);else I=null;if(q(),W.delete(P.pointerId),L(),!W.size){if(V(),I)Y(P.clientX,P.clientY)}I=null}function S(){cancelAnimationFrame(B),B=0,I=null;let P=[...W.keys()];W.clear(),L();for(let j of P)if($.hasPointerCapture(j))$.releasePointerCapture(j);if(P.length)V()}for(let[P,j]of Object.entries({pointerdown:G,pointermove:F,pointerup:w,pointercancel:w,lostpointercapture:w}))$.addEventListener(P,j,!0);return window.addEventListener("blur",S),{cancel:S}}import*as $8 from"three";var H3=[-2700,-4200,4400,2400];import*as p2 from"three";var x1={envSun:{value:new p2.Vector3(0,1,0)},envBeam:{value:new p2.Vector3(1,1,1)},envSky:{value:new p2.Vector3(0.7,0.7,0.7)},envGround:{value:new p2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new p2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLandMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new p2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new p2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new p2.Vector4},envPhenology:{value:new p2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new p2.Vector3},envGlow:{value:new p2.Vector3},envFocus:{value:new p2.Vector3},envEye:{value:new p2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envShadowNear:{value:null},envNearMatrix:{value:new p2.Matrix4},envNearInfo:{value:new p2.Vector4(1,0,0,0)},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new p2.Matrix4},envTopInfo:{value:new p2.Vector4(640,200,0,0)},envHeightMask:{value:0}},B6=[0.085,0.16,0.33],H6=[0.05,0.06,0.07];function B0($,J){let X=Math.max($,-3),N=1/(Math.sin(X*Math.PI/180)+0.15*Math.pow(X+3.885,-1.253));return B6.map((_,Q)=>Math.exp(-(_+H6[Q]*(1+4*J))*N))}var H5=($,J,X)=>{return $=Math.min(1,Math.max(0,($-J)/(X-J))),$*$*(3-2*$)},H0=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function N0({alt:$,cloud:J,rain:X,snow:N,haze:_,day:Q,twilight:V,daylight:Y}){let W=(h,x)=>Math.exp(-(((Q-h)/x)**2)),D=W(205,60),O=W(15,50)+W(365,50),K=0.08+0.1*D-0.03*O+0.6*_+0.15*X,I=B0(60,K),B=B0(Math.max($,-1),K).map((h,x)=>(h/I[x])**0.6),M=B0(Math.max($,6),K).map((h,x)=>(h/I[x])**0.6),q=H0(M),L=[1.42,0.88,0.47],k=1-H5($,-1,7),G=M.map((h,x)=>h/q*(1-k)+L[x]*k),F=H5($,-1,0.6),w=Math.max(H0(B),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),S=0.92+0.06*Y,P=G.map((h)=>S*h*w*F*(1-J*0.94)),j=J*V*(0.3+0.08*Y-0.07*X+0.06*N),d=(0.72-0.14*Y*(1-J))*(1-J)+J,f=[(0.46+0.1*V+0.3*Y)*d+j,(0.55+0.09*V+0.255*Y)*d+j*0.97,(0.69+0.03*V+0.22*Y)*d+j*0.9],a=H0(f),W1=Math.min(1,K*0.9+_*0.6);f=f.map((h,x)=>h*(1-W1)+a*[1.03,1,0.96][x]*W1);let s=f.map((h,x)=>h*[0.7,0.66,0.56][x]+P[x]*0.16*[1,0.96,0.88][x]);return{beam:P,sky:f,ground:s}}function N5($,J,X){let N=null,_=0,Q=new p2.OrthographicCamera;Q.layers.set(2);let V=new p2.Color(16777215);return{render(Y,W,D,O){if(_!==D)N?.dispose(),N=new p2.WebGLRenderTarget(D,D,{minFilter:p2.NearestFilter,magFilter:p2.NearestFilter,generateMipmaps:!1}),_=D;let K=new p2.Box3().setFromPoints(W),I=K.getCenter(new p2.Vector3);Q.position.set(I.x,K.max.y+10,I.z),Q.up.set(0,0,-1),Q.lookAt(I.x,K.min.y,I.z),Q.updateMatrixWorld();let B=Math.max(K.max.x-K.min.x,K.max.z-K.min.z);Object.assign(Q,{left:-B/2,right:B/2,top:B/2,bottom:-B/2,near:1,far:K.max.y-K.min.y+20}),Q.updateProjectionMatrix(),J.envTopMatrix.value.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),J.envTopInfo.value.set(B,Q.far-Q.near,0,0);let{background:M,overrideMaterial:q}=Y,L=$.getRenderTarget();Y.background=V,Y.overrideMaterial=X;let k=(G)=>{$.setRenderTarget(G),$.render(Y,Q)};if(O)O(N,k);else k(N);$.setRenderTarget(L),Y.overrideMaterial=q,Y.background=M,J.envTop.value=N.texture},dispose(){N?.dispose(),J.envTop.value=null}}}var B8=`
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
`;var N6=40;function W5($,J,X){let N=new $8.Scene,_=new $8.Camera,Q=new $8.Frustum,V=new $8.Matrix4,Y=J.map(([F,w])=>new $8.Box3(new $8.Vector3(F,-12,w),new $8.Vector3(F+64,20,w+64))),W=matchMedia("(prefers-reduced-motion: reduce)"),D={...x1,frame:{value:null},crop:{value:new $8.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new $8.Matrix4},upUV:{value:new $8.Vector2},ceiling:{value:1},texel:{value:new $8.Vector2(1,1)}},O=new $8.Vector4,K=new $8.ShaderMaterial({uniforms:D,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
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
      }`}),I=new $8.Mesh(new $8.PlaneGeometry(2,2),K);I.frustumCulled=!1,N.add(I);let B,M;function q(){clearTimeout(B),cancelAnimationFrame(M)}function L(){if(document.hidden||!D.frame.value)return;if(D.seconds.value=performance.now()/1000,$.render(N,_),D.waves.value>0&&!W.matches)B=setTimeout(()=>{M=requestAnimationFrame(L)},40)}function k(F){return F.updateMatrixWorld(),Q.setFromProjectionMatrix(V.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse)),Y.some((w)=>Q.intersectsBox(w))}function G(){if(q(),!document.hidden)X()}return W.addEventListener("change",G),document.addEventListener("visibilitychange",G),{reach(F){return F.updateMatrixWorld(),O.set(0,1,0,0).applyMatrix4(F.matrixWorldInverse),2*N6*Math.abs(O.y)},eligible(F){return!W.matches&&!document.hidden&&k(F)},present(F,w,S){q(),D.frame.value=w.texture,D.crop.value.copy(w.crop),D.ceiling.value=w.ceiling??1;let P=w.texture.image;if(P?.width)D.texel.value.set(1/P.width,1/P.height);D.waves.value=S,D.toWorld.value.multiplyMatrices(F.matrixWorld,F.projectionMatrixInverse),O.set(0,1,0,0).applyMatrix4(F.matrixWorldInverse).applyMatrix4(F.projectionMatrix),D.upUV.value.set(O.x*0.5,O.y*0.5),L()},stop:q,release(){q(),D.frame.value=null}}}var g8=($)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+$+"</svg>",W6={gate:g8('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6a3 3 0 0 1 6 0v6"/><path d="M3 20h18"/>'),library:g8('<path d="M5 4.5h4.5a2.5 2.5 0 0 1 2.5 2.5v13a2 2 0 0 0-2-2H5z"/><path d="M19 4.5h-4.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h5z"/>'),water:g8('<path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),food:g8('<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.2 1.3-3.5 3.7-3.5 7v3H17"/>'),sport:g8('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/><path d="M6 6c3 2.5 3 9.5 0 12M18 6c-3 2.5-3 9.5 0 12"/>'),home:g8('<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'),monument:g8('<path d="M10 3h4l1 13H9z"/><path d="M7 16h10v4H7z"/><path d="M5 20h14"/>'),garden:g8('<path d="M12 21v-7"/><path d="M12 14c-4 0-6.5-2.8-6.5-6.5C9.5 7.5 12 10 12 14Z"/><path d="M12 14c4 0 6.5-2.8 6.5-6.5-4 0-6.5 2.5-6.5 6.5Z"/>'),hall:g8('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>'),station:g8('<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9.5 14h.01M14.5 14h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4"/>'),building:g8('<path d="M5 20.5V5.5l7-2v17M12 7.5l7 2v11"/><path d="M8 8h1M8 11h1M8 14h1M15 12h1M15 15h1"/><path d="M3 20.5h18"/>'),road:g8('<path d="M8 3.5 5 20.5M16 3.5l3 17"/><path d="M12 4v2.5M12 10.5v3M12 17.5v3"/>'),pin:g8('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>')},M6=[["station",/站|地铁|出口/],["road",/路$|街$|大道|道路|胡同/],["gate",/[东西南北]门|校门|门$/],["library",/图书馆|书馆|档案馆|书店/],["water",/湖|池|河|塘|泉|溪|水/],["food",/食堂|餐厅|饭|咖啡|面包|超市|小吃|美食/],["sport",/体育|运动|球场|操场|游泳|田径|健身|网球|篮球|足球/],["home",/宿舍|公寓|斋|学生.*楼|家属|住宅|楼群|园区|里$/],["monument",/像$|碑|塔|钟|亭|雕|石舫|华表|日晷/],["garden",/园$|花园|林|山|岛|草坪/],["hall",/讲堂|礼堂|剧院|博物馆|纪念馆|艺术馆|展览|音乐厅/],["building",/楼|馆|院|中心|所|厅|堂|室|部|系/]];function U6($="",J=""){for(let X of[$,J])for(let[N,_]of M6)if(_.test(X))return N;return"pin"}function M5($,J){return W6[U6($,J)]}function G5($,J,X){let[N,_,Q,V]=U5.bounds,Y=360,W=J.getAzimuthalAngle(),D=J.getPolarAngle(),O=Math.sin(W),K=Math.cos(W),I=Math.max(0.1,Math.cos(D)),B=Math.sin(D)/I,M=($.right-$.left)/($.top-$.bottom),q=M*Math.abs(K)+Math.abs(O)/I,L=M*Math.abs(O)+Math.abs(K)/I,k=Math.min((Q-N-720)/q,(V-_-720)/L),G=Math.min(($.top-$.bottom)/$.zoom,k),F=J.target,w=(h,x,C)=>Math.max(x,Math.min(C,h));F.y=w(F.y,-10,100);let S=G*q/2,P=G*L/2,j=F.y*B*O,d=F.y*B*K;F.x=w(F.x,Math.max(X[0],N+360+S+j),Math.min(X[2],Q-360-S+j)),F.z=w(F.z,Math.max(X[1],_+360+P+d),Math.min(X[3],V-360-P+d));let f=G*0.65*B+500,a=Math.max(3600,f+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(a).add(F);let W1=($.top-$.bottom)/G,s=a+f+400;if(Math.abs($.zoom-W1)>0.0000000001||Math.abs($.far-s)>0.001)$.zoom=W1,$.far=s,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as C8 from"three";function D5($){let J=new C8.OrthographicCamera,X=new C8.Matrix4,N=new C8.Matrix4,_=new C8.Vector2,Q=new C8.Vector4,V={texture:null,crop:Q,drawn:!1,ceiling:1},Y=new Map,W=null,D="",O=!1,K=!1,I=!1,B=[0,0,0,0],M=[],q=new C8.Vector3;function L(G,F){let w=1/0,S=1/0,P=-1/0,j=-1/0;for(let d of M)for(let f=0;f<8;f++){q.set(f&1?d.max.x:d.min.x,f&2?d.max.y:d.min.y,f&4?d.max.z:d.min.z).applyMatrix4(N);let a=(q.x+1)/2*G,W1=(q.y+1)/2*F;w=Math.min(w,a),S=Math.min(S,W1),P=Math.max(P,a),j=Math.max(j,W1)}return w=Math.max(B[0],Math.floor(w)-2),S=Math.max(B[1],Math.floor(S)-2),P=Math.min(B[2],Math.ceil(P)+2),j=Math.min(B[3],Math.ceil(j)+2),P>w&&j>S?[w,S,P-w,j-S]:null}function k(G){X.copy(N).multiply(G.matrixWorld).multiply(G.projectionMatrixInverse);let F=X.elements;Q.set(F[0],F[5],(1+F[12]-F[0])/2,(1+F[13]-F[5])/2)}return{get damageDraw(){return Boolean(V.damageDraw)},invalidate(){O=!1,M.length=0},damage(G){if(!O)return;for(let F of G)M.push(F.clone())},get scissored(){return O&&I},fill(){if(!O||!I)return!1;return O=!1,K=!1,!0},release(){for(let G of Y.values())G.dispose();Y.clear(),W=null,D="",V.texture=null,O=!1},capture(G,F,w=1,S=4,P=0,j=!1){if(G.updateMatrixWorld(),$.getDrawingBufferSize(_),w<1)_.set(Math.max(1,Math.round(_.x*w)),Math.max(1,Math.round(_.y*w)));S=Math.min(S,$.capabilities.maxSamples);let d=w+"/"+S;if(d!==D)D=d,O=!1,W=Y.get(D)||null;V.drawn=!1;let f=0.87,a=Math.ceil(_.y*(1/f-1)/2),W1=P||j?Math.ceil(_.y*0.75):0,s=(G.top-G.bottom)/G.zoom/_.y,h=P?Math.min(a+W1,Math.max(a,Math.ceil(P/s))):0,x=_.x+2*Math.ceil(_.x*(1/f-1)/2),C=_.y+2*a+W1;if(!W){W=new C8.WebGLRenderTarget(x,C,{minFilter:C8.LinearFilter,magFilter:C8.LinearFilter,generateMipmaps:!1,samples:S}),Y.set(D,W);for(let[u,V1]of Y)if(Y.size>2&&V1!==W)V1.dispose(),Y.delete(u)}else if(W.width!==x||W.height!==C)W.setSize(x,C),O=!1;if(O)k(G);if(O)Q.z=Math.round(Q.z*x)/x,Q.w=Math.round(Q.w*C)/C;let e=Q.z*x,Y1=Q.w*C,M1=e+Q.x*x,_1=Math.min(C,Y1+Q.y*C+h),B1=16,C1=!O||J.quaternion.angleTo(G.quaternion)>0.000001||Math.abs(Q.x*x/_.x-1)>0.00001||Math.abs(Q.y*C/_.y-1)>0.00001;if(C1||e<B[0]+(P&&B[0]>0?B1:0)-0.001||Y1<B[1]-0.001||M1>B[2]-(P&&B[2]<x?B1:0)+0.001||_1>B[3]+0.001||Y1+Q.y*C>B[3]+0.001){J.copy(G),J.left*=x/_.x,J.right*=x/_.x;let u=G.top+G.bottom+W1*(G.top-G.bottom)/_.y/G.zoom,V1=(G.top-G.bottom)*(_.y+2*a+W1)/_.y/2;J.top=u/2+V1,J.bottom=u/2-V1,J.updateProjectionMatrix(),J.updateMatrixWorld(),N.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse);let O1=(x-_.x)/2,k1=K&&C1;I=k1;let m1=P?Math.min(C,2*a+_.y+h):C-W1;if(k1)B.splice(0,4,Math.max(0,O1-(P?B1:0)),a,Math.min(x,O1+_.x+(P?B1:0)),P?m1:a+_.y);else B.splice(0,4,0,0,x,m1);let X2=$.getRenderTarget();W.scissor.set(B[0],B[1],B[2]-B[0],B[3]-B[1]),W.scissorTest=k1,$.setRenderTarget(W);try{F(J)}finally{W.scissorTest=!1,W.scissor.set(0,0,x,C),$.setRenderTarget(X2)}O=!0,V.drawn=!0,M.length=0,k(G),K=!0}else if(M.length){let u=L(x,C);if(M.length=0,u){let V1=$.getRenderTarget();W.scissor.set(...u),W.scissorTest=!0,$.setRenderTarget(W),V.damageDraw=!0;try{F(J)}finally{V.damageDraw=!1,W.scissorTest=!1,W.scissor.set(0,0,x,C),$.setRenderTarget(V1)}V.drawn=!0}K=!1}else K=!1;return V.texture=W.texture,V.ceiling=B[3]/C,V}}}function I5($,J=1){let X=[];return{push(){if(typeof $.fenceSync!=="function"||$.isContextLost())return;let N=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);if(N)X.push({sync:N,at:performance.now()}),$.flush()},full(){if($.isContextLost())X.length=0;while(X.length){let{sync:N,at:_}=X[0];if($.getSyncParameter(N,$.SYNC_STATUS)!==$.SIGNALED&&performance.now()-_<5000)break;$.deleteSync(N),X.shift()}return X.length>J}}}import*as v2 from"three";import*as A5 from"three";var _5={"art/3d/campus-first.bin.gz":{revision:"fda55b3ee654c899",scale:0.06,sha:"db1303053fd512be",source:"art/3d/catalog.json",triangles:29545},"art/3d/geography-first.webp":{revision:"07bd14759bd7e4b4",sha:"542c60bfadc7cb0a",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"8612b568710a4b24",sha:"0dd21f9a2eaaec27",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"85965cd9deb3eecf",sha:"381e8d171cccb149",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"edfa7e68cc0e92b7",sha:"d9a711e10e07da7f",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"0e355544d0266bf1",sha:"3848968e363a1bb8",source:"art/tsinghua/terrain.dat"}};var U0=250,p3=0,O5=0,W0=0,F5=-1/0,v3=new Set;function L5(){F5=performance.now()}function E5(){let $=performance.now();for(let J of v3)if($-J.seen>2000)v3.delete(J);return v3.size>0}function G0($){if($>250)p3=3,O5=performance.now()+Math.min(30000,Math.max(2000,3*$));else p3=Math.max(0,p3-1)}function D0($){W0=Math.max(W0,performance.now()+$)}var M0=0;try{new PerformanceObserver(($)=>{for(let J of $.getEntries())if(J.duration>=500)M0=Math.max(M0,J.startTime+J.duration+Math.min(20000,4*J.duration))}).observe({type:"longtask"})}catch{}function N3(){let $=performance.now();return p3>0&&$<O5||$<W0||$<M0}function F3($,J,X){if(D6($,J,X)>=X)return v3.delete($),X;return $.seen=performance.now(),v3.add($),$.progress}function D6($,J,X){if($.last===void 0)return $.first=J,$.last=J,$.elapsed=0,$.progress=N3()?X:0;let N=J-$.last;if(N>250||$.first<=F5)return X;return $.elapsed=($.elapsed||0)+Math.min(50,Math.max(0,N)),$.last=J,$.progress=Math.max($.elapsed,Math.max(0,J-$.first)*X/Math.max(1000,X))}function E8($,J){let X=globalThis.campusEarly,N=X?.get($);if(N)return X.delete($),N;return fetch($,J)}function I0($){let J=_5[$]?.revision;return J?$+"?v="+J:$}function L3($){let J=I0($);return globalThis.campusEarly?.has(J)?J:null}function m3(){let $;return{promise:new Promise((X)=>{$=X}),open:$}}var C5=m3(),q5=m3(),T5=m3(),c3=C5.promise,b8=q5.promise,I6=T5.promise;function R5(){q5.open()}var W3=b8.then(()=>a8()),S5=m3(),E3=S5.promise.then(()=>a8());function j5(){S5.open()}function z5(){C5.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function k5(){T5.open()}var a8=()=>I6.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)})),P5=Promise.resolve();function Y3($){let J=P5.then(()=>new Promise((X)=>{if(!E5()||document.hidden){setTimeout(X,0);return}L5(),requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(X,0)))})).then($);return P5=J.catch(()=>{}),J}async function _6($,J=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...J&&{imageOrientation:"flipY"}})}catch{}let X=URL.createObjectURL($);try{let N=new Image;return N.src=X,await N.decode(),N}finally{URL.revokeObjectURL(X)}}async function D8($,{priority:J,cache:X,flipY:N=!1}={}){let _={...J&&{priority:J},...X&&{cache:X}},Q=await(J||X?fetch($,_):E8($));if(!Q.ok)throw Error($+" "+Q.status);let V=await _6(await Q.blob(),N),Y=new A5.Texture(V);return Y.flipY=N&&!(globalThis.ImageBitmap&&V instanceof ImageBitmap),Y.needsUpdate=!0,Y}import*as q8 from"three";function x3($,J,X,N){let _=X.reduce((M,q)=>M+q.position.length/3,0),Q=Object.fromEntries(Object.entries(N).map(([M,q])=>[M,new Float32Array(_*q)])),V=Object.fromEntries(Object.entries(Q).map(([M,q])=>[M,new q8.BufferAttribute(q,N[M])])),Y=()=>{let M=new q8.BufferGeometry;for(let[q,L]of Object.entries(V))M.setAttribute(q,L);return M},W=[],D=Q.position,O=new q8.Vector3,K=0;for(let M of X){let q=M.position.length/3;for(let[F,w]of Object.entries(Q))w.set(M[F],K*N[F]);let L=Y();L.setDrawRange(K,q);let k=L.boundingBox=new q8.Box3;for(let F=K;F<K+q;F++)k.expandByPoint(O.fromArray(D,F*3));L.boundingSphere=k.getBoundingSphere(new q8.Sphere);let G=new q8.Mesh(L,J);$.add(G),W.push(G),K+=q}let I=Y();I.boundingBox=W.reduce((M,q)=>M.union(q.geometry.boundingBox),new q8.Box3),I.boundingSphere=I.boundingBox.getBoundingSphere(new q8.Sphere);let B=new q8.Mesh(I,J);return B.visible=!1,$.add(B),{setWide(M){if(B.visible===M)return;B.visible=M;for(let q of W)q.visible=!M}}}var _0=null;function w5($){_0=$}function t8($,J){if(!_0){J();return}let X=!1,N=()=>{if(!X)X=!0,J()};_0($).then(N,N)}var e8=-1,d3=-0.5,v5=2.5;var x5="art/tsinghua/";async function g3($){return n2(x5+$+".json",{options:{cache:"no-cache"},fetcher:E8})}async function g5(){await b8;let[$,J,X]=await Promise.all([n2(x5+"street-mesh.bin.gz",{read:"blob"}),g3("field-lines"),g3("oneway")]),N=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(N.length%7)throw Error("Incomplete regional pavement mesh");return{packed:N,lines:J,directions:X}}function b5($,J,X,N){let _=new v2.Group,Q=new Map,V=null,Y=!1,W=()=>new v2.BufferGeometry().setAttribute("position",new v2.Float32BufferAttribute([],3)),D=2,O={value:0},K=new v2.Vector2,I=new v2.MeshBasicMaterial({color:14737102,side:v2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,transparent:!0,depthWrite:!1,blending:v2.CustomBlending,blendEquation:v2.AddEquation,blendSrc:v2.SrcAlphaFactor,blendDst:v2.OneMinusSrcAlphaFactor,blendSrcAlpha:v2.ZeroFactor,blendDstAlpha:v2.OneFactor});I.onBeforeCompile=(L)=>{L.uniforms.linePixel=O,L.vertexShader=L.vertexShader.replace("void main() {",`attribute vec3 across;uniform float linePixel;varying float vCover;
void main() {`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float hw=length(across),need=.5*${D.toFixed(2)}*linePixel;vCover=1.;
        if(hw>0. && hw<need){transformed+=across*(need/hw-1.);vCover=hw/need;}`),L.fragmentShader=L.fragmentShader.replace("void main() {",`varying float vCover;
void main() {`).replace("vec4 diffuseColor = vec4( diffuse, opacity );","vec4 diffuseColor = vec4( diffuse, opacity*vCover );")};let B=new v2.Mesh(W(),I);B.onBeforeRender=(L,k,G)=>{if(!G.isOrthographicCamera){O.value=0;return}let F=L.getRenderTarget(),w=F?F.height:L.getDrawingBufferSize(K).y;O.value=(G.top-G.bottom)/G.zoom/Math.max(1,w)};let M=new v2.Mesh(W(),new v2.MeshBasicMaterial({color:16772013,side:v2.DoubleSide}));M.visible=!1,_.add(M),$.add(_,B),Promise.all([X,a8()]).then(([L])=>Y3(()=>q(L))).catch((L)=>console.error("Regional streets",L));function q({packed:L,lines:k,directions:G}){let F=new v2.ShaderMaterial({uniforms:J.thematic,side:v2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${B8}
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
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});for(let j=0;j<L.length;j+=7){let d=L[j+6],f=Math.floor(L[j]/24000)+","+Math.floor(L[j+1]/24000);if(!Q.has(f))Q.set(f,{pos:[],kind:[]});let a=Q.get(f);for(let W1=0;W1<3;W1++){let s=L[j+W1*2]/100,h=L[j+W1*2+1]/100,x=d===1?0.19:d===2?0.11:d===3?0.13:0.23+(d-4)*0.035;a.pos.push(s,J.height(s,h)+x,h),a.kind.push(d)}}if(Q.size)V=x3(_,F,[...Q.values()].map((j)=>({position:j.pos,roadType:j.kind})),{position:3,roadType:1}),V.setWide(Y),_.traverse((j)=>{if(j.isMesh)j.renderOrder=d3});let w=[],S=[];for(let j of k)for(let d=1;d<j.length;d++){let C=function(e,Y1){let M1=f[0]+(a[0]-f[0])*e+s*Y1,_1=f[1]+(a[1]-f[1])*e+h*Y1;return[M1,J.height(M1,_1)+0.06,_1]},f=j[d-1],a=j[d],W1=Math.hypot(a[0]-f[0],a[1]-f[1]);if(W1<0.01)continue;let s=(a[1]-f[1])*0.09/W1,h=(f[0]-a[0])*0.09/W1,x=Math.ceil(W1/3);for(let e=0;e<x;e++){let Y1=e/x,M1=(e+1)/x;for(let _1 of[C(Y1,-1),C(M1,-1),C(M1,1),C(Y1,-1),C(M1,1),C(Y1,1)])w.push(..._1);for(let _1 of[-1,-1,1,-1,1,1])S.push(s*_1,0,h*_1)}}B.geometry.dispose(),B.geometry=new v2.BufferGeometry,B.geometry.setAttribute("position",new v2.Float32BufferAttribute(w,3)),B.geometry.setAttribute("across",new v2.Float32BufferAttribute(S,3));let P=[];for(let[j,d,f,a]of G)for(let[W1,s]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let h=j+W1*f-s*a,x=d+W1*a+s*f;P.push(h,J.height(h,x)+0.53,x)}M.geometry.dispose(),M.geometry=new v2.BufferGeometry,M.geometry.setAttribute("position",new v2.Float32BufferAttribute(P,3)),N()}return{roads:_,sports:B,guide:M,setWide(L){Y=L,V?.setWide(L)}}}import*as Y8 from"three";var f5=1.5,O6=0.55,u8=0.85,P3=1.5;function F6($){let J=new DataView($),X=J.getInt32(0,!0),N=[],_=4;for(let Q=0;Q<X;Q++){let V=J.getUint16(_,!0),Y=J.getUint8(_+2),W=J.getUint8(_+3),D=J.getUint8(_+4),O=J.getUint8(_+5)/8;_+=6;let K=J.getInt32(_,!0),I=J.getInt32(_+4,!0);_+=8;let B=[[K/4,I/4]];for(let q=1;q<V;q++)K+=J.getInt16(_,!0),I+=J.getInt16(_+2,!0),_+=4,B.push([K/4,I/4]);let M=new Uint8Array($,_,V-1).slice();_+=V-1,N.push({points:B,cls:Y,lanes:W,oneway:D&1,layer:D>>1&7,over:D>>4&1,inner:D>>5&1,link:D>>6&1,half:O,marks:M})}for(let Q=J.getInt32(_,!0),V=_+4;Q>0;Q--){let Y=N[J.getInt32(V,!0)],W=Y.points.length;V+=4,Y.lift=Array.from({length:W},(D,O)=>J.getUint16(V+2*O,!0)/100),V+=2*W,Y.edges=new Uint8Array($,V,W-1),V+=W-1}return N}async function y5(){await b8;let $=await n2("art/environment/city-streets.bin.gz",{read:"blob"});return F6(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function u5($,J,X,N,_,Q,V=Q){let Y={...N.thematic,viewport:{value:new Y8.Vector2(1,1)},depthScale:{value:0.0001}},W=new Y8.ShaderMaterial({uniforms:Y,side:Y8.DoubleSide,vertexShader:`
    uniform vec2 viewport;
    attribute vec2 miter;attribute vec4 road;attribute vec3 meta;
    varying vec3 p;varying vec2 lateral;varying vec3 info;varying float along,mark;
    void main(){
      float hw=road.x,side=road.y;
      vec3 m=vec3(miter.x,0.,miter.y);
      vec4 a=projectionMatrix*modelViewMatrix*vec4(position,1.),b=projectionMatrix*modelViewMatrix*vec4(position+m,1.);
      // Pixels per metre across the road (the miter vector is ≥ 1 m long): the ribbon is the
      // carriageway plus a margin of ${f5} px for the fragment shader's box filter.
      float ppm=max(length((b.xy/b.w-a.xy/a.w)*viewport*.5),1e-4);
      float reach=hw+${f5}/ppm;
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
    ${B8}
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
    }`}),D=new Y8.Mesh(new Y8.BufferGeometry,W);D.frustumCulled=!1,D.visible=!1;let O={position:[],normal:[]},K=new Y8.Mesh(new Y8.BufferGeometry,new Y8.ShaderMaterial({uniforms:Y,side:Y8.DoubleSide,vertexShader:`
    varying vec3 p,n;
    void main(){p=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
    ${B8}
    uniform bool roads,waterMask;varying vec3 p,n;
    void main(){
      if(!roads)discard;
      // The 35 cm tops of the parapets, then the walls, fall under a pixel in wide views and broke
      // the ramps into pale dots: there they ease into the asphalt's tone, and a ramp reads as one road.
      float px=max(length(dFdx(p)),length(dFdy(p)));
      vec3 ink=mix(vec3(.56,.555,.54),vec3(.375,.38,.375),n.y>.5?smoothstep(.35,1.3,px):smoothstep(.8,2.,px));
      vec3 lit=surfaceLight(ink,p,normalize(n),.7,.7,.35,.92,.02);
      gl_FragColor=vec4(mix(envHaze,lit,citySample(p).b),waterMask?.97:1.);
    }`}));K.layers.enable(2),K.visible=!1,$.add(K),K.onBeforeRender=(L,k,G)=>{if(G.layers.mask===4&&G.matrixWorld.elements[9]>0.9999)K.geometry.setDrawRange(0,0)},K.onAfterRender=()=>K.geometry.setDrawRange(0,1/0);let I=new Y8.Vector2;D.onBeforeRender=(L,k,G)=>{L.getDrawingBufferSize(I);let F=L.getRenderTarget();if(F)I.set(F.width,F.height);Y.viewport.value.copy(I),Y.depthScale.value=0.2/Math.max(1,G.far-G.near)},$.add(D),Promise.all([_,a8()]).then(([L])=>Y3(()=>B(L))).catch((L)=>console.error("City streets",L));function B(L){let[k,G,F,w]=X,S=[],P=[],j=[],d=[],f=[],a=new Map,W1=(x)=>x.join();for(let x of L)if(x.lift)for(let[C,e,Y1]of[[x.points[0],x.points[1],1],[x.points.at(-1),x.points.at(-2),-1]]){let M1=Math.hypot(e[0]-C[0],e[1]-C[1]),_1=W1(C);if(!a.has(_1))a.set(_1,[]);a.get(_1).push({r:x,dir:[(e[0]-C[0])*Y1/M1,(e[1]-C[1])*Y1/M1]})}let s=(x,C,e)=>{let Y1=x.lift&&(a.get(W1(C))||[]).filter((M1)=>M1.r!==x&&M1.r.half===x.half&&M1.dir[0]*e[0]+M1.dir[1]*e[1]>0.8);return Y1?.length===1?Y1[0].dir:null};for(let x of L){let C=[],e=[];for(let m=1;m<x.points.length;m++){let[b,c]=x.points[m-1],[R1,D1]=x.points[m],a1=Math.hypot(R1-b,D1-c),Q2=Math.max(b,R1)>k-50&&Math.min(b,R1)<F+50&&Math.max(c,D1)>G-50&&Math.min(c,D1)<w+50,t1=x.lift?1:Math.max(1,Math.ceil(a1/(Q2?12:400)));for(let K2=m===1?0:1;K2<=t1;K2++)if(C.push([b+(R1-b)*K2/t1,c+(D1-c)*K2/t1]),K2>0)e.push(x.marks[m-1])}if(C.length<2)continue;let Y1=[0];for(let m=1;m<C.length;m++)Y1.push(Y1[m-1]+Math.hypot(C[m][0]-C[m-1][0],C[m][1]-C[m-1][1]));let M1=C.map(([m,b])=>J(m,b)),_1=new Float32Array(C.length);for(let m=1;m<C.length;m++){let[b,c]=C[m-1],[R1,D1]=C[m],a1=Y1[m]-Y1[m-1],Q2=Math.ceil(a1/3),t1=0;if(a1<60)for(let K2=1;K2<Q2;K2++){let e1=K2/Q2;t1=Math.max(t1,J(b+(R1-b)*e1,c+(D1-c)*e1)-(M1[m-1]+(M1[m]-M1[m-1])*e1))}_1[m-1]=Math.max(_1[m-1],t1),_1[m]=Math.max(_1[m],t1)}if(x.lift)for(let m=0;m<C.length;m++)M1[m]+=x.lift[m],_1[m]*=Math.max(0,1-2*x.lift[m]);let B1=x.half,C1=(m,b)=>{let c=b[0]-m[0],R1=b[1]-m[1],D1=Math.hypot(c,R1)||1;return[c/D1,R1/D1]},u=C1(C[0],C[1]),V1=C1(C.at(-2),C.at(-1)),O1=[],k1=C.length-1,m1=s(x,C[0],u),X2=s(x,C[k1],V1),r1=(m,b)=>x.lift&&x.lift[m]>0.3?(M1[m]+_1[m]-M1[b]-_1[b])/Math.max(1,Math.abs(Y1[m]-Y1[b]))*B1-0.03:0;O1.push([C[0][0]-u[0]*B1,C[0][1]-u[1]*B1,M1[0]+_1[0]+r1(0,1),-u[1],u[0],-B1]);for(let m=0;m<=k1;m++){let b=m?C1(C[m-1],C[m]):m1||u,c=m<k1?C1(C[m],C[m+1]):X2||V1,R1=-(b[1]+c[1]),D1=b[0]+c[0],a1=Math.hypot(R1,D1);if(a1<0.001)R1=-b[1],D1=b[0];else R1/=a1,D1/=a1;let Q2=Math.max(0.5,R1*-b[1]+D1*b[0]);O1.push([C[m][0],C[m][1],M1[m]+_1[m],R1/Q2,D1/Q2,Y1[m]])}O1.push([C[k1][0]+V1[0]*B1,C[k1][1]+V1[1]*B1,M1[k1]+_1[k1]+r1(k1,k1-1),-V1[1],V1[0],Y1[k1]+B1]);for(let m=1;m<O1.length;m++){if(m===1&&m1||m===O1.length-1&&X2)continue;let b=m===1||m===O1.length-1?0:e[m-2],c=S.length/3;for(let[R1,D1,a1,Q2,t1,K2]of[O1[m-1],O1[m]])for(let e1 of[-1,1])S.push(R1,a1,D1),P.push(Q2,t1),j.push(x.half,e1,K2,b),d.push(x.lanes,x.oneway,x.cls+4*x.layer+32*(x.over||x.inner)+64*x.link);f.push(c,c+1,c+2,c+1,c+3,c+2)}if(x.lift)q(x,O1)}let h=D.geometry;if(h.setAttribute("position",new Y8.Float32BufferAttribute(S,3)),h.setAttribute("miter",new Y8.Float32BufferAttribute(P,2)),h.setAttribute("road",new Y8.Float32BufferAttribute(j,4)),h.setAttribute("meta",new Y8.Float32BufferAttribute(d,3)),h.setIndex(f),O.position.length){let x=K.geometry;x.setAttribute("position",new Y8.Float32BufferAttribute(O.position,3)),x.setAttribute("normal",new Y8.Float32BufferAttribute(O.normal,3)),x.computeBoundingSphere(),K.visible=!0}D.visible=!0,V(),Q()}function M(L,k,G,F,w){for(let S of[L,k,G,k,F,G])O.position.push(...S),O.normal.push(...w)}function q(L,k){let G=(P,j,d)=>{let f=k[P+1];return[f[0]+f[3]*j,d,f[1]+f[4]*j]},F=(P)=>k[P+1][2],w=L.layer>0,S=L.half+O6;for(let P=0;P<L.edges.length;P++){let j=L.edges[P],d=F(P),f=F(P+1);if(Math.max(L.lift[P],L.lift[P+1])<0.3)continue;let a=j&1?-S:-L.half,W1=j&2?S:L.half;if(M(G(P,a,d-0.06),G(P,W1,d-0.06),G(P+1,a,f-0.06),G(P+1,W1,f-0.06),[0,1,0]),w)M(G(P,a,d-P3),G(P,W1,d-P3),G(P+1,a,f-P3),G(P+1,W1,f-P3),[0,-1,0]);for(let[s,h]of[[1,-1],[2,1]]){if(!(j&s))continue;let x=[k[P+1][3]*h,0,k[P+1][4]*h],C=Math.hypot(x[0],x[2]);x[0]/=C,x[2]/=C;let e=(S-0.35)*h,Y1=S*h,M1=(C1,u)=>{if(w)return u-P3;let V1=G(C1,Y1,0);return Math.min(u,J(V1[0],V1[2]))-0.5};M(G(P,e,d+u8),G(P,Y1,d+u8),G(P+1,e,f+u8),G(P+1,Y1,f+u8),[0,1,0]),M(G(P,Y1,d+u8),G(P,Y1,M1(P,d)),G(P+1,Y1,f+u8),G(P+1,Y1,M1(P+1,f)),x),M(G(P,e,d+u8),G(P,e,d-0.06),G(P+1,e,f+u8),G(P+1,e,f-0.06),[-x[0],0,-x[2]]);let _1=[k[P+2][0]-k[P+1][0],0,k[P+2][1]-k[P+1][1]],B1=Math.hypot(_1[0],_1[2]);if(!(P&&L.edges[P-1]&s))M(G(P,e,d+u8),G(P,Y1,d+u8),G(P,e,d-0.06),G(P,Y1,d-0.06),[-_1[0]/B1,0,-_1[2]/B1]);if(!(L.edges[P+1]&s))M(G(P+1,e,f+u8),G(P+1,Y1,f+u8),G(P+1,e,f-0.06),G(P+1,Y1,f-0.06),[_1[0]/B1,0,_1[2]/B1])}if(j&4){let s=d-P3,h=k[P+1],x=[h[3],h[4]],C=[x[1],-x[0]],e=(M1,_1,B1,C1)=>{let u=(V1,O1,k1)=>[h[0]+x[0]*(M1+V1*_1)+C[0]*O1*0.6,k1,h[1]+x[1]*(M1+V1*_1)+C[1]*O1*0.6];for(let[V1,O1]of[[1,0],[-1,0],[0,1],[0,-1]]){let k1=V1?[V1,-1]:[-1,O1],m1=V1?[V1,1]:[1,O1];M(u(...k1,B1),u(...m1,B1),u(...k1,C1),u(...m1,C1),[x[0]*V1+C[0]*O1,0,x[1]*V1+C[1]*O1])}},Y1=J(h[0],h[1])-1;e(0,L.half*0.75,s-0.9,s);for(let M1 of L.half>4.5?[-L.half*0.5,L.half*0.5]:[0])e(M1,0.6,Y1,s-0.9)}}}return{mesh:D,decks:K}}import*as o1 from"three";function L6($,J,X,N,_){let Q=document.createElement("canvas");Q.width=Q.height=$*2;let V=Q.getContext("2d");if(!V)return"none";V.scale(2,2),V.lineCap="round";let Y=X==="rain"||X==="mixed"||X==="hail",W=Y?J?14800:10500:J?22500:16500,D=Math.round($*$*N/W),O=Math.ceil(Math.sqrt(D)),K=Math.ceil(D/O);for(let I=0;I<D;I++){let B=(I%O+0.09+Math.random()*0.82)*$/O,M=(Math.floor(I/O)+0.12+Math.random()*0.7)*$/K,q=0.65+Math.random()*0.35;if(V.globalAlpha=q,V.beginPath(),X==="rain"||Y&&I%3!==0){let L=(J?10:6)*q;V.moveTo(B,M),V.lineTo(B+L*0.16,M+L),V.lineWidth=J?1.1:0.9,V.strokeStyle=J?"#eaf3f986":_?"#bdd6e85c":"#cbdce672",V.stroke()}else V.arc(B,M,(X==="grains"||X==="hail"?1.1:J?1.9:1.25)*q,0,2*Math.PI),V.fillStyle=J?"#fffef0ec":"#dfecf5bb",V.fill()}return"url("+Q.toDataURL()+")"}function h5($,J){let X=$.querySelector(".sky-wash"),N=matchMedia("(prefers-reduced-motion: reduce)"),_=new Map,Q="clear",V=!1,Y=!1,W=!0;function D(){let{particles:O,rain:K,snow:I}=M3[Q],B=W&&!V&&!document.hidden&&!N.matches&&O&&$.isConnected;if(B){let M=Q+(Y?"-night":"");if(J.dataset.tile!==M){if(!_.has(M))_.set(M,[331,463].map((k,G)=>L6(k,G===1,O,(O==="rain"?0.75:0.45)+3.6*Math.max(K*K,I*I),Y)));let[q,L]=_.get(M);J.style.setProperty("--far-particles",q),J.style.setProperty("--near-particles",L),J.dataset.tile=M,J.dataset.weather=["rain","hail"].includes(O)?"rain":"snow",J.dataset.heavy=String(I>0.8)}}J.hidden=!B}return document.addEventListener("visibilitychange",D),N.addEventListener("change",D),{update(O,K,I,B){Q=O,Y=K<0.35,W=B,X.hidden=!B;let M=M3[O],q=M.cloud>0.3||M.haze>0.7||M.snow>0.15||M.rain>0.25,L=(w,S,P)=>{return w=Math.min(1,Math.max(0,(w-S)/(P-S))),w*w*(3-2*w)},k=1-L(I,4,16),G=1-L(I,-4,0.5),F=1-L(I,-9,-4);X.dataset.tone=q&&!Y?M.snow>0.15?"snow":M.haze>0.7?"fog":M.rain>0.25?"rain":"cloud":"sky";for(let[w,S]of[["--golden",k],["--blue",G],["--night",q?1:F]])X.style.setProperty(w,S.toFixed(3));D()},suspend(){V=!0,D()},resume(){V=!1,D()}}}var c2=o1.MathUtils.smoothstep,E6=[0.96,0.97,1.04],P6=[0.9,0.9,0.92],A6={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},C6=new o1.Vector3;function p5($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let J=Date.parse($+"T12:00:00Z");return Number.isFinite(J)&&new Date(J).toISOString().slice(0,10)===$}function m5($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var G3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function q6($){let J=N0($),{alt:X}=$,N=1+0.6*(1-c2(X,2,12))*(1-c2(-X,1.5,7));if(N>1){for(let I of["sky","ground"])J[I]=J[I].map((B)=>B*N);J.beam=J.beam.map((I)=>I*(1+(N-1)*0.5))}let _=c2(X,3,14);if(_<=0)return c5(J,$);let Q=N0({...$,alt:Math.max(X,55),daylight:1}),V=G3(J.beam),Y=G3(Q.beam);if(V>0.0001&&Y>0.0001)J.beam=J.beam.map((I,B)=>I+(Q.beam[B]*V/Y-I)*0.85*_);let W=(I)=>G3(I.beam)*Math.max(0,Math.sin(X*Math.PI/180))+G3(I.sky),D=Math.max(0,Math.sin(55*Math.PI/180)),O=G3(Q.beam)*D+G3(Q.sky),K=1+(Math.min(1.25,Math.max(1,Math.sqrt(O/Math.max(0.05,W(J)))))-1)*_;for(let I of["beam","sky","ground"])J[I]=J[I].map((B)=>B*K);return c5(J,$)}var A3=($,J,X)=>$.map((N,_)=>N+(J[_]-N)*X);function c5($,{alt:J,cloud:X,rain:N,snow:_,haze:Q}){let V=Math.max(0,1-X*1.6)*Math.max(0,1-N*2)*Math.max(0,1-_*2)*(1-0.5*Q),Y=c2(J,-8,-3.5)*(1-c2(J,9,22))*V;if(Y<=0)return $;let W=Math.min(1,Math.max(0,(J-0.5)/14)),D=[1,0.56+0.35*W,0.27+0.5*W**1.3],O=G3(D),K=(1+0.32*c2(J,0,8))*c2(J,-1,3)*(1-X*0.94),I=D.map((q)=>q/O*K),B=A3(A3([0.38,0.46,0.64],[0.44,0.46,0.55],c2(J,-2.5,0.5)),[0.36,0.41,0.52],c2(J,1,6)),M=B.map((q,L)=>q*[0.66,0.63,0.55][L]+I[L]*0.2*[1,0.93,0.8][L]);return{beam:A3($.beam,I,Y),sky:A3($.sky,B,Y),ground:A3($.ground,M,Y)}}function T6({alt:$,cloud:J,rain:X,snow:N,haze:_}){let Q=Math.max(0,1-J*1.6)*Math.max(0,1-X*2)*Math.max(0,1-N*2),V=c2($,-3.5,0.5)*(1-c2($,7,18))*Q*(1+0.6*_);return A3([1,0.55,0.3],[1,0.78,0.52],c2($,-2,10)).map((Y)=>Y*V*(0.1+0.06*(1-c2($,2,9))))}function l5($,J,X,N,_,Q,V,Y,W){let D=h5(Y("view"),Y("precipitation")),O=b3(),K=O.date,I=O.minutes,B="clear",M=!0,q=!0,L=!0,k=null,G,F=null,w=0,S=!0,P=0,j=null,d=!1,f="campus-weather-beijing-v2";try{let Z1=JSON.parse(localStorage.getItem(f));if(Z1)j=F0(Z1)}catch{}let a=39.992,W1=116.304,s="",h,x,C="",e=-1,Y1=new o1.Color,M1=new o1.Color(2898514),_1=new o1.Color(15197654),B1=new o1.Color(11197178),C1=new o1.Color(14411241),u=new o1.Color(13547952),V1=new o1.Color(14861988),O1=new o1.Color(4874902),k1=new o1.Color,m1=()=>Math.min(u2().shadowSize,J.capabilities.maxTextureSize),X2=m1(),r1=new o1.WebGLRenderTarget(X2,X2,{minFilter:o1.NearestFilter,magFilter:o1.NearestFilter,generateMipmaps:!1}),m=new o1.OrthographicCamera;m.layers.set(2);let b=new o1.MeshDepthMaterial({depthPacking:o1.RGBADepthPacking,side:o1.DoubleSide}),c=N5(J,x1,b);_8(()=>{L=!0,Q()});let R1=new o1.Color(16777215),D1=new o1.Vector3(760,0,-900),a1=new o1.DataTexture(new Uint8Array([255,255,255,255]),1,1);a1.needsUpdate=!0;let Q2=Y("view").querySelector(".sky-wash"),t1,K2=[],e1=[],$2=0,T2=1,Q1=!1,E1="",l,p1=new o1.Vector3;for(let Z1 of[N.bounds[0],N.bounds[2]])for(let I1 of[N.bounds[1],N.bounds[3]])for(let U of[-20,150])K2.push(new o1.Vector3(Z1,U,I1));x1.envShadow.value=r1.texture,x1.envMapSize.value=X2,x1.envShadowNear.value=a1;let Y2=new o1.OrthographicCamera;Y2.layers.set(2);let s1=()=>u2().shadowSize>=2048?Math.min(u2().shadowSize,J.capabilities.maxTextureSize):0,H2=null,W2="",B2=0,H=!1,A=[],r=200,$1=new o1.Matrix4,t=0,J1=0,G1=250,u1=[],U1=!1,b1=!1,f1=!1,F1=0,Z2="",N2=new o1.Scene,L1=new o1.OrthographicCamera(-1,1,1,-1,0,1),N1=new o1.ShaderMaterial({uniforms:{source:{value:null},level:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D source;uniform float level;
      const float bayer[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
      void main(){ivec2 at=ivec2(gl_FragCoord.xy);if((bayer[(at.y&3)*4+(at.x&3)]+.5)/16.>level)discard;gl_FragColor=texelFetch(source,at,0);}`});N2.add(new o1.Mesh(new o1.PlaneGeometry(2,2),N1)),N2.children[0].frustumCulled=!1;let M2=[],x2=!1,t2=0,d2=(Z1,I1)=>new o1.WebGLRenderTarget(Z1,I1,{minFilter:o1.NearestFilter,magFilter:o1.NearestFilter,generateMipmaps:!1});function K8(Z1,I1){let U=M2.findIndex((T)=>T.width===Z1&&T.height===I1);return U>=0?M2.splice(U,1)[0]:d2(Z1,I1)}function E(Z1){M2.push(Z1);while(M2.length>3)M2.shift().dispose()}function R(){if(!x2||J.getContext().isContextLost())return;let Z1=[r1.width,s1(),u2().ambientOcclusion?1024:0].filter(Boolean),I1=J.getRenderTarget();for(let U of Z1){if(M2.filter((y)=>y.width===U).length+u1.filter((y)=>y.staging.width===U).length>=Z1.filter((y)=>y===U).length)continue;let T=d2(U,U);J.setRenderTarget(T),J.clear(),E(T)}J.setRenderTarget(I1),J.getContext().flush()}function g(Z1,I1){if(!U1){for(let T=u1.length-1;T>=0;T--)if(u1[T].into===Z1)E(u1[T].staging),u1.splice(T,1);I1(Z1);return}let U=u1.find((T)=>T.into===Z1);if(!U)U={into:Z1,staging:K8(Z1.width,Z1.height)},u1.push(U);U.elapsed=0,U.last=void 0,I1(U.staging)}function v(){if(!u1.length)return;let Z1=performance.now(),I1=J.getRenderTarget(),U=J.autoClear;J.autoClear=!1;for(let T=u1.length-1;T>=0;T--){let y=u1[T],o=Math.min(1,F3(y,Z1,G1)/G1);if(N1.uniforms.source.value=y.staging.texture,N1.uniforms.level.value=o,J.setRenderTarget(y.into),J.render(N2,L1),o>=1)E(y.staging),u1.splice(T,1)}if(J.setRenderTarget(I1),J.autoClear=U,u1.length&&!F1)F1=requestAnimationFrame(()=>{F1=0,Q()})}if(location.hash.includes("debug=1"))globalThis.__shadow=()=>({soft:u1.length,near:W2,region:E1,texel:x1.envShadowTexel.value,fade:x1.envNearInfo.value.w});let p=new o1.Vector3,H1=new o1.Vector3,q1=new o1.Vector3,n=new o1.Vector3;_8(()=>{let Z1=s1();if(H2&&H2.width!==Z1)H2.dispose(),H2=null,W2="",x1.envNearInfo.value.z=0,x1.envShadowNear.value=a1,Q();let I1=m1();if(x2=!1,I1===r1.width)return;r1.setSize(I1,I1),x1.envMapSize.value=I1,L=!0,Q()});let K1=null,w1=null;function l1(){K1??=b8.then(()=>Promise.all([D8("art/environment/lamps.webp?v=2"),E2()])).then(([Z1])=>{Z1.format=o1.RedFormat,x1.envLampMap.value=Z1,Q()},(Z1)=>{K1=null,console.warn("Lamp map",Z1)})}let[j1,T1,c1,P1]=N.bounds;x1.envLampBounds.value.set(j1,T1,c1-j1,P1-T1);let V2=new o1.BufferGeometry;V2.setAttribute("position",new o1.Float32BufferAttribute(N.lamps.flatMap(([Z1,I1])=>[Z1,_(Z1,I1)+5.2,I1]),3));let F2=new o1.Points(V2,new o1.ShaderMaterial({uniforms:x1,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.+projectionMatrix[1][1]*200.,2.,8.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.70,.42),vec3(1.,.88,.68),core),envDark*(.60-.545*smoothstep(300.,1500.,envSpan))*(.70*core+.26*glow));}"}));$.add(F2);function E2(){return n2("art/environment/city-lamps.json").then(({lamps:Z1})=>{let I1=new o1.BufferGeometry;I1.setAttribute("position",new o1.Float32BufferAttribute(Z1.flatMap(([T,y])=>[T,_(T,y)+5.2,y]),3));let U=F2.material.clone();U.uniforms=x1,U.vertexShader=U.vertexShader.replace("clamp(2.+projectionMatrix[1][1]*200.,2.,8.)","clamp(2.+projectionMatrix[1][1]*110.,2.,5.)"),U.fragmentShader=U.fragmentShader.replace("gl_FragColor=vec4(","gl_FragColor=vec4(1.,1.,1.,.6)*vec4("),w1=new o1.Points(I1,U),w1.visible=F2.visible,$.add(w1),Q()})}function I2(){x=O0(K,I,a,W1);let Z1=K+" "+a.toFixed(3)+" "+W1.toFixed(3);if(Z1!==s)s=Z1,h=d5(K,a,W1),Y("env-transit").textContent="太阳正午 "+U3(h[2])+"　高度 "+O0(K,h[2],a,W1).apparent.toFixed(1)+"°";let I1=x.apparent,U=c2(I1,-8,5),T=1-c2(I1,1,29),y=M3[B],o=F??y.cloud,A1=y.rain,v1=y.snow,y1=y.haze;if(k){let m2=c2(performance.now()-k.start,0,6000);if(o=o1.MathUtils.lerp(k.from.x,o,m2),A1=o1.MathUtils.lerp(k.from.y,A1,m2),v1=o1.MathUtils.lerp(k.from.z,v1,m2),y1=o1.MathUtils.lerp(k.from.w,y1,m2),clearTimeout(G),m2<1&&W()&&!document.hidden)G=setTimeout(I2,450);else k=null}if(S&&Number.isFinite(j?.bearing)&&Number.isFinite(j.wind)){let m2=j.bearing*Math.PI/180;x1.envWind.value.set(-Math.sin(m2),Math.cos(m2),j.wind)}else x1.envWind.value.set(0.86,0.51,2.5);let A2=c2(I1,4,35),i1=(Date.parse(K+"T12:00Z")-Date.parse(K.slice(0,4)+"-01-01T12:00Z"))/86400000+1,U2=i1>=355||i1<=46;x1.envIce.value=Number(U2||!S&&B==="heavySnow");let z2=q6({alt:I1,cloud:o,rain:A1,snow:v1,haze:y1,day:i1,twilight:U,daylight:A2});x1.envSun.value.fromArray(x.direction),x1.envBeam.value.fromArray(z2.beam),x1.envSky.value.fromArray(z2.sky),x1.envGround.value.fromArray(z2.ground),x1.envGlow.value.fromArray(T6({alt:I1,cloud:o,rain:A1,snow:v1,haze:y1}));let q2=c2(I1,-6,-1.5)*(1-c2(I1,2,9))*(1-o*0.82)*(1-y1*0.6);if(x1.envSky.value.x+=0.045*q2,x1.envSky.value.y+=0.012*q2,x1.envDark.value=1-c2(I1,-6,-0.5),x1.envDark.value>0.01)l1();let S2=1-c2(I1,-9,-2);if(S2>0)for(let[m2,n1]of[["envSky",E6],["envGround",P6]])x1[m2].value.set(...x1[m2].value.toArray().map((b2,V8)=>b2*(1-(1-n1[V8])*S2)));D.update(B,U,I1,q),Y("view").parentElement.classList.toggle("night-ui",q&&I1<-1.5),x1.envWeather.value.set(o,A1,v1,y1);let e2=(Date.parse(K+"T12:00Z")-Date.parse(K.slice(0,4)+"-01-01T12:00Z"))/86400000+1,A8=c2(e2,68,114)*(1-c2(e2,285,325)),s2=c2(e2,64,90)*(1-c2(e2,99,135)),T8=c2(e2,245,295)*(1-c2(e2,306,331));x1.envPhenology.value.set(A8,s2,T8,1-A8),X.season(A8,e2),Y1.copy(M1).lerp(B1,U).lerp(u,q2*0.53).lerp(C1,o*0.8*U);let F8=Math.max(0,1-o*1.6)*Math.max(0,1-A1*2)*Math.max(0,1-v1*2)*(1-0.5*y1);if(F8>0)k1.copy(M1).lerp(O1,c2(I1,-9,-4)).lerp(V1,c2(I1,-4,0.5)).lerp(B1,c2(I1,8,22)).lerp(C1,o*0.8*U),Y1.lerp(k1,F8);if($.background=q?Y1:_1,x1.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),F2.visible=q&&x1.envDark.value>0.04,w1)w1.visible=F2.visible;Y("env-date-value").textContent=K,Y("env-time-value").textContent=U3(I),Y("env-date").value=K,Y("env-time").value=U3(I),Y("env-slider").value=I,Y("env-weather").value=S?"auto":B;for(let m2 of document.querySelectorAll("#env-weather-chips button"))m2.setAttribute("aria-pressed",String(m2.dataset.value===(S?"auto":B)));Y("env-slider").style.setProperty("--progress",I/1439*100+"%"),Y("env-live").setAttribute("aria-pressed",String(M)),Y("env-sun").textContent="太阳高度 "+x.apparent.toFixed(1)+"°　方位 "+x.azimuth.toFixed(1)+"°",Y("env-events").textContent="日出 "+U3(h[0])+"　日落 "+U3(h[1]),Y("env-shadow-length").textContent=I1>0?"平地上 10 米立杆影长约 "+(10/Math.tan(I1*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let n8=q?Math.min(1,0.6+0.4*U):1;if(e!==n8)e=n8,$.traverse((m2)=>{if(m2.material?.isMeshBasicMaterial)m2.material.userData.dayColor??=m2.material.color.clone(),m2.material.color.copy(m2.material.userData.dayColor).multiplyScalar(n8**2)});let i8=[K,I,Math.round(W1*10),Math.round(a*10),A8,q].join("/");L=L||i8!==C,C=i8,Q()}function j2(Z1=!1){let I1=q&&x.apparent>0;if(Z1){if(L||H||b1||u1.length||I1&&X.version!==B2)Q();return}x1.envShadowOn.value=I1?1:0;let U=q&&u2().ambientOcclusion&&e1.length>0&&$2<=1280;x1.envAO.value=U&&Q1?T2:0,U1=!1;let T=!f1||performance.now()-t>r&&!L;if(I1&&X.version!==B2)if(B2=X.version,U1=T,x1.envNearInfo.value.z>0)W2="";else H=!0;if(b1&&!L)b1=!1,U1=T,L=H=!0;else if(L)b1=!1;if((L||H)&&(I1||U)){let y=L;if(L=!1,H=!1,U&&y){let o=U1&&Q1;c.render($,e1,1024,o?g:void 0),Q1=!0,x1.envAO.value=T2}if(I1)_2(),W2=""}if(I1)P2();else x1.envNearInfo.value.z=0;if(U1=!1,v(),!x2&&I1)x2=!0,setTimeout(()=>(globalThis.requestIdleCallback||setTimeout)(R,{timeout:3000}),4000)}function L2(Z1,I1){let{background:U,overrideMaterial:T}=$,y=J.getRenderTarget();$.background=R1,$.overrideMaterial=b;let o=X.group;if(o)o.visible=!1;if(J.setRenderTarget(Z1),J.render($,I1),o)o.visible=!0;$.overrideMaterial=T;let A1=x1.envShadow.value,v1=x1.envShadowNear.value;x1.envShadow.value=a1,x1.envShadowNear.value=a1,X.renderShadow?.(J,$,I1),x1.envShadow.value=A1,x1.envShadowNear.value=v1,J.setRenderTarget(y),$.background=U}function P2(){let Z1=s1(),I1=1/0,U=-1/0,T=1/0,y=-1/0;for(let U2 of A)p.copy(U2).applyMatrix4(m.matrixWorldInverse),I1=Math.min(I1,p.x),U=Math.max(U,p.x),T=Math.min(T,p.y),y=Math.max(y,p.y);let o=A.length?Math.max(192,Math.SQRT2**Math.ceil(2*Math.log2(1.8*Math.max(U-I1,y-T)))):1/0,A1=Z1>0?o/Z1/x1.envShadowTexel.value:1;if(A1>=0.75){x1.envNearInfo.value.z=0;return}x1.envNearInfo.value.w=c2(Math.log(0.75/A1),0,Math.log(1.875));let v1=o/8,y1=Math.round((I1+U)/2/v1)*v1,A2=Math.round((T+y)/2/v1)*v1,i1=o+"/"+y1+"/"+A2;if(i1!==W2||!H2){let U2=i1===Z2&&H2;if(!H2)H2=new o1.WebGLRenderTarget(Z1,Z1,{minFilter:o1.NearestFilter,magFilter:o1.NearestFilter,generateMipmaps:!1});W2=Z2=i1,Y2.position.copy(m.position),Y2.quaternion.copy(m.quaternion),Y2.updateMatrixWorld(),Object.assign(Y2,{left:y1-o/2,right:y1+o/2,bottom:A2-o/2,top:A2+o/2,near:m.near,far:m.far}),Y2.updateProjectionMatrix(),x1.envNearMatrix.value.multiplyMatrices(Y2.projectionMatrix,Y2.matrixWorldInverse),x1.envShadowNear.value=a1,x1.envNearInfo.value.z=0;let z2=U1;U1=U1&&Boolean(U2),g(H2,(q2)=>L2(q2,Y2)),U1=z2,x1.envShadowNear.value=H2.texture,x1.envNearInfo.value.x=Z1}x1.envNearInfo.value.z=1}function _2(){p1.copy(x1.envSun.value),m.position.copy(D1).addScaledVector(x1.envSun.value,6200),m.lookAt(D1),m.updateMatrixWorld();let Z1=new o1.Box3().setFromPoints((e1.length?e1:K2).map((y)=>y.clone().applyMatrix4(m.matrixWorldInverse))),I1=Math.max(Z1.max.x-Z1.min.x,Z1.max.y-Z1.min.y,1)*1.01/r1.width+4/r1.width,U=Math.floor((Z1.min.x-2)/I1)*I1,T=Math.floor((Z1.min.y-2)/I1)*I1;Object.assign(m,{left:U,right:U+I1*r1.width,bottom:T,top:T+I1*r1.height,near:Math.max(0.1,-Z1.max.z-5),far:-Z1.min.z+5}),m.updateProjectionMatrix(),x1.envShadowMatrix.value.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),x1.envShadowTexel.value=(m.right-m.left)/r1.width,g(r1,(y)=>L2(y,m))}function l2(){clearTimeout(G),k=null,w++,d=!1,F=null,Y("env-report").replaceChildren(),Y("weather-details").hidden=!0}function g2(){M=!1,I2(),V()}Y("env-date").onchange=(Z1)=>{if(p5(Z1.target.value))K=Z1.target.value;g2()},Y("env-time").onchange=(Z1)=>{let I1=m5(Z1.target.value);if(I1!==null)I=I1;g2()},Y("env-slider").oninput=(Z1)=>{I=Number(Z1.target.value),g2()},Y("env-weather").onchange=(Z1)=>{if(l2(),S=Z1.target.value==="auto",S)P=0,a2();else B=Z1.target.value;I2(),V()},Y("env-presets").onchange=(Z1)=>{if(Z1.target.value)K=K.slice(0,4)+"-"+A6[Z1.target.value],Z1.target.value="",g2()},Y("env-live").onclick=()=>{if(M=!M,M)({date:K,minutes:I}=b3());I2(),V()},Y("env-noon").onclick=()=>{I=h[2],g2()},Y("env-night").onclick=()=>{I=1260,g2()};function W8(Z1=""){let I1=Y("env-report");if(!j){I1.textContent=Z1;return}B=j.key,F=j.cloud,Y("weather-readings").replaceChildren(...j.measurements.flatMap(([y,o,A1])=>{let v1=document.createElement("dt"),y1=document.createElement("dd");return v1.textContent=y,y1.textContent=o+A1,[v1,y1]})),Y("weather-details").hidden=!1;let T=document.createElement("a");T.href="https://open-meteo.com/en/docs",T.target="_blank",T.rel="noreferrer",T.textContent="Open-Meteo",I1.replaceChildren(T," · 校园网格 "+j.time.replace("T"," ")+" · "+j.label+" · "+j.temperature+" °C"+(Z1?" · "+Z1:""))}async function a2(){if(!S||!W()||document.hidden||d||Date.now()<P)return;d=!0;let Z1=++w;W8(j?"更新中":"正在读取校园网格天气…");try{let I1=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),U=await fetch("https://api.open-meteo.com/v1/forecast?"+I1,{signal:AbortSignal.timeout(9000)});if(!U.ok)throw Error("weather");let{current:T}=await U.json();if(Z1!==w)return;let y=F0(T);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(y.key!==B||Math.abs(y.cloud-(F??M3[B].cloud))>0.03))k={from:x1.envWeather.value.clone(),start:performance.now()};j=y;try{localStorage.setItem(f,JSON.stringify(T))}catch{}P=Date.now()+900000,W8(),I2()}catch{if(Z1!==w)return;P=Date.now()+120000,W8(j?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(Z1===w)d=!1}}Y("env-grid").onclick=()=>{l2(),S=!0,P=0,a2(),I2(),V()};let f2=Y("env-button"),o2=Y("env-panel");function X8(Z1){o3(o2,f2,Z1)}f2.onclick=()=>X8(f2.getAttribute("aria-expanded")!=="true"),f2.addEventListener("keydown",(Z1)=>{if(Z1.key==="Escape")X8(!1)}),Y("view").parentElement.addEventListener("pointerdown",(Z1)=>{if(!o2.hidden&&!o2.contains(Z1.target)&&!f2.contains(Z1.target)&&!(l3()&&Z1.target.closest("#orbit-canvas,#pins"))&&!Z1.target.closest(".zoom,.orientation"))X8(!1)}),o2.addEventListener("keydown",(Z1)=>{if(Z1.key==="Escape")X8(!1),f2.focus()});let m8=()=>{if(!W()||document.hidden)return;if(a2(),!M)return;let Z1=b3();if(Z1.date!==K||Z1.minutes!==I)({date:K,minutes:I}=Z1),I2()};return setInterval(m8,1e4),document.addEventListener("visibilitychange",m8),I2(),{renderShadow:j2,suspend(){D.suspend(),clearTimeout(t2),t2=setTimeout(()=>{x2=!1;for(let Z1 of M2.splice(0))Z1.dispose()},1e4),clearTimeout(G),k=null},resume(){clearTimeout(t2),D.resume()},invalidate(){L=!0,e=-1,I2()},recast(){b1=!0,e=-1,I2()},motion(Z1){f1=Z1},focus(Z1,I1){if(!$1.equals(I1.matrixWorld)||I1.zoom!==J1)$1.copy(I1.matrixWorld),J1=I1.zoom,t=performance.now();if(Q2.dataset.tone==="sky"&&x.apparent<16&&x.apparent>-9){let q2=Math.atan2(I1.position.x-Z1.x,I1.position.z-Z1.z),S2=Math.cos(q2)*x1.envSun.value.x-Math.sin(q2)*x1.envSun.value.z,e2=Math.round(50+S2*64);if(e2!==t1)t1=e2,Q2.style.setProperty("--sun-side",e2+"%")}let U=(I1.right-I1.left)/I1.zoom,T=(I1.top-I1.bottom)/I1.zoom;if(x1.envSpan.value=T,A.length=0,I1.matrixWorld.extractBasis(H1,q1,n),n.negate(),n.y<-0.05)for(let q2 of[I1.left,I1.right])for(let S2 of[I1.top,I1.bottom])for(let e2 of[-4,30]){let A8=p.copy(I1.position).addScaledVector(H1,q2/I1.zoom).addScaledVector(q1,S2/I1.zoom);A.push(A8.clone().addScaledVector(n,(Z1.y+e2-A8.y)/n.y))}let y=1/Math.max(0.33,(I1.position.y-Z1.y)/I1.position.distanceTo(Z1)),o=Math.max(U,T*y)+Math.min(1100,150/Math.max(0.07,x1.envSun.value.y)),A1=[320,640,1280,2560].find((q2)=>q2>=o),v1=Math.min(1,Math.max(0,Math.log(o/400)/Math.log(3.2)));T2=1-v1*v1*(3-2*v1);let y1=A1?Math.round(Z1.x/(A1*0.75))*A1*0.75:0,A2=A1?Math.round(Z1.z/(A1*0.75))*A1*0.75:0,i1=[A1,y1,A2].join("/");if(i1!==E1){if(E1=i1,L=!0,Q1=!1,e1.length=0,$2=A1||0,A1)for(let q2 of[-A1,A1])for(let S2 of[-A1,A1])for(let e2 of[-20,150])e1.push(new o1.Vector3(y1+q2,e2,A2+S2))}x1.envFocus.value.copy(Z1),x1.envEye.value.copy(C6.subVectors(Z1,I1.position).normalize());let U2=39.992-Z1.z/111034.48,z2=116.304+Z1.x/85403.82;if(Math.max(Math.abs(U2-a),Math.abs(z2-W1))>=0.0001)a=U2,W1=z2,I2(),clearTimeout(l),l=setTimeout(()=>{if(q&&x.apparent>0&&p1.angleTo(x1.envSun.value)>0.0004)L=!0,Q()},180)},physical(Z1){q=Z1,x1.envPhysical.value=Number(Z1),L=!0,I2()},write(Z1){if(!M)Z1.set("date",K),Z1.set("time",U3(I));if(!S)Z1.set("weather",B);if(!S&&F!==null)Z1.set("cloud",F)},restore(Z1){let I1=S;l2();let U=Number(Z1.get("cloud"));if(Z1.has("cloud")&&Number.isFinite(U)&&U>=0&&U<=1)F=U;let T=m5(Z1.get("time")),y=p5(Z1.get("date"))?Z1.get("date"):null;if(M=T===null&&!y,{date:K,minutes:I}=b3(),y)K=y;if(T!==null)I=T;if(S=!Object.hasOwn(M3,Z1.get("weather")),B=S?j?.key||"clear":Z1.get("weather"),S){if(F=j?.cloud??null,!I1)P=0;W8(j?"":Date.now()<P?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),a2()}I2()}}}import*as O2 from"three";function o5($,J){let X=new Int16Array(J);if(X.length!==$.cols*$.rows)throw Error("Terrain dimensions");for(let W=1;W<$.cols;W++)X[W]+=X[W-1];for(let W=1,D=$.cols;W<$.rows;W++)for(let O=0;O<$.cols;O++,D++)X[D]+=X[D-$.cols]+(O?X[D-1]-X[D-$.cols-1]:0);let[N,_]=$.bounds,Q=$.step,V=(W,D,O)=>Math.max(D,Math.min(O,W));function Y(W,D){let O=V((W-N)/Q,0,$.cols-1.00001),K=V((D-_)/Q,0,$.rows-1.00001),I=Math.floor(O),B=Math.floor(K),M=B*$.cols+I,q=O-I,L=K-B;if(q+L<=1)return(X[M]+(X[M+1]-X[M])*q+(X[M+$.cols]-X[M])*L)/100;let k=M+$.cols+1;return(X[k]+(X[k-1]-X[k])*(1-q)+(X[k-$.cols]-X[k])*(1-L))/100}return{h:X,height:Y}}import*as L0 from"three";var n5=new Map;function n3($){let J=n5.get($);if(!J||J.retryAt&&Date.now()>=J.retryAt)J={retryAt:0},J.promise=D8("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((X)=>{return X.anisotropy=8,X}).catch((X)=>{throw J.retryAt=Date.now()+30000,X}),n5.set($,J);return J.promise}var E0={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function i5(){x1.envTier.value=u2().surfaceDetail?C3.indexOf(H8.tier):0}i5();_8(i5);function s5($=u2()){let J=$.textureSize>=1024;return{albedo:J?"materials-1k":"materials-preview",normal:J?"materials-normal-1k":null}}var R6=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],S6=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],r5={materialInfo:{value:R6.map(($)=>new L0.Vector4(...$))},materialMean:{value:S6.map(($)=>new L0.Vector4(...$))}},a5=`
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
`;import*as G2 from"three";async function P0($="art/3d/"){let J=(b,c)=>n2($+b,{read:c,fetcher:E8}),X=new G2.TextureLoader,N=["geography","sinolc"].map((b)=>L3($+b+"-first.webp")||$+b+".webp"),_=(b)=>j8((c)=>D8(b,c?{cache:"reload"}:void 0)),Q=$==="art/tsinghua/",[V,Y,W,D,O,K,I,B]=await Promise.all([J("geography.json","json"),n2(I0($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:E8}),...N.map(_),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((b)=>_($+b)),Q?_($+"ground-extent.png"):null]),M=new G2.DataTexture(new Uint8Array([0,0,0,255]),1,1);if(M.needsUpdate=!0,B)B.format=G2.RedFormat,B.flipY=!1,B.generateMipmaps=!1,B.minFilter=G2.LinearFilter,B.magFilter=G2.LinearFilter,B.needsUpdate=!0;let q=()=>{},L=new Set;function k(b,c,R1=!1){if(L.has(b))return;L.add(b),X.load($+c,(D1)=>{if(D1.flipY=!1,D1.generateMipmaps=!1,D1.minFilter=G2.NearestFilter,D1.magFilter=G2.NearestFilter,R1)D1.format=G2.RedFormat;D1.needsUpdate=!0,C[b].value=D1,q()},void 0,()=>L.delete(b))}let{h:G,height:F}=o5(V,Y),[w,S,P,j]=V.bounds,d=V.step,f=new Float32Array(G.length*3);for(let b=0;b<V.rows;b++)for(let c=0;c<V.cols;c++){let R1=b*V.cols+c;f[3*R1]=w+d*c,f[3*R1+1]=G[R1]/100,f[3*R1+2]=S+d*b}let a=new G2.BufferAttribute(f,3),W1=new Int16Array(G.length*3);for(let b=0;b<V.rows;b++)for(let c=0;c<V.cols;c++){let R1=b*V.cols+c,D1=c>0?R1-1:R1,a1=c<V.cols-1?R1+1:R1,Q2=b>0?R1-V.cols:R1,t1=b<V.rows-1?R1+V.cols:R1,K2=(G[D1]-G[a1])/(100*d*(a1-D1||1)),e1=(G[Q2]-G[t1])/(100*d*((t1-Q2)/V.cols||1)),$2=Math.hypot(K2,1,e1);W1[3*R1]=Math.round(K2/$2*32767),W1[3*R1+1]=Math.round(32767/$2),W1[3*R1+2]=Math.round(e1/$2*32767)}let s=new G2.BufferAttribute(W1,3,!0);for(let b of[D,O,K,I])b.format=G2.RedFormat;for(let b of[W,D,O,K,I])b.flipY=!1,b.generateMipmaps=!1,b.minFilter=G2.NearestFilter,b.magFilter=G2.NearestFilter,b.needsUpdate=!0;if(N.some((b)=>b.includes("-first.webp")))W3.then(()=>Promise.all(["geography","sinolc"].map((b)=>_($+b+".webp")))).then(([b,c])=>{c.format=G2.RedFormat;for(let R1 of[b,c])R1.flipY=!1,R1.generateMipmaps=!1,R1.minFilter=G2.NearestFilter,R1.magFilter=G2.NearestFilter,R1.needsUpdate=!0;C.cover.value.dispose(),C.sino.value.dispose(),C.cover.value=b,C.sino.value=c,q()},(b)=>console.warn("Full class rasters",$,b));let h=!1,x=!1,C={...x1,lawnField:{value:M},lawnReady:{value:0},sportCover:{value:I},sportGrain:{value:M},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:M},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new G2.Vector3(1,1,1))},sceneClass:{value:K},sino:{value:D},evidence:{value:O},compareWater:{value:!1},satellite:{value:M},baseline:{value:0},outlines:{value:!0},cover:{value:W},chm:{value:M},bounds:{value:new G2.Vector4(w,S,P-w,j-S)},base:{value:V.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1},groundExtent:{value:B||M}},e=$==="art/tsinghua/"?{REGIONAL:1}:{},Y1=new G2.ShaderMaterial({uniforms:C,defines:e,vertexShader:`
    uniform vec4 bounds;varying vec3 ground,smoothNormal;varying vec2 mapUV;
    void main(){ground=position;smoothNormal=normal;mapUV=(position.xz-bounds.xy)/bounds.zw;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    ${B8}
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
    }`}),M1=new G2.Group,_1=72,B1=[],C1=new Uint32Array((V.cols-1)*(V.rows-1)*6),u=0,V1=new G2.BufferAttribute(C1,1);for(let b=0;b<V.rows-1;b+=_1)for(let c=0;c<V.cols-1;c+=_1){let R1=Math.min(c+_1,V.cols-1),D1=Math.min(b+_1,V.rows-1),a1=u,Q2=1/0,t1=-1/0;for(let $2=b;$2<=D1;$2++)for(let T2=c;T2<=R1;T2++){let Q1=$2*V.cols+T2;if(Q2=Math.min(Q2,G[Q1]),t1=Math.max(t1,G[Q1]),$2===D1||T2===R1)continue;C1[u++]=Q1,C1[u++]=Q1+V.cols,C1[u++]=Q1+1,C1[u++]=Q1+V.cols,C1[u++]=Q1+V.cols+1,C1[u++]=Q1+1}let K2=new G2.BufferGeometry;K2.setAttribute("position",a),K2.setAttribute("normal",s),K2.setIndex(V1),K2.setDrawRange(a1,u-a1),K2.boundingBox=new G2.Box3(new G2.Vector3(w+c*d,Q2/100,S+b*d),new G2.Vector3(w+R1*d,t1/100,S+D1*d)),K2.boundingSphere=K2.boundingBox.getBoundingSphere(new G2.Sphere);let e1=new G2.Mesh(K2,Y1);B1.push(e1),M1.add(e1)}let O1=new G2.ShaderMaterial({uniforms:C,defines:{...e,SOLID:1},vertexShader:Y1.vertexShader,fragmentShader:Y1.fragmentShader}),k1=[];for(let b=0;b<V.rows-1;b+=_1)for(let c=0;c<V.cols-1;c+=_1)k1.push([c,b,Math.min(c+_1,V.cols-1),Math.min(b+_1,V.rows-1)]);b8.then(()=>j6(W.image)).then((b)=>{if(!b)return;let c=k1.map(([D1,a1,Q2,t1])=>{let K2=Math.max(0,Math.floor(D1/(V.cols-1)*b.width)-1),e1=Math.min(b.width-1,Math.ceil(Q2/(V.cols-1)*b.width)+1),$2=Math.max(0,Math.floor(a1/(V.rows-1)*b.height)-1),T2=Math.min(b.height-1,Math.ceil(t1/(V.rows-1)*b.height)+1);for(let Q1=$2>>4;Q1<=T2>>4;Q1++)for(let E1=K2>>4;E1<=e1>>4;E1++)if(!b.full[Q1*b.cols+E1])return!1;return!0});if(!c.some(Boolean))return;let R1=new G2.Mesh(new G2.BufferGeometry,O1);R1.geometry.setAttribute("position",new G2.Float32BufferAttribute(new Float32Array(9),3)),R1.geometry.setAttribute("normal",new G2.Float32BufferAttribute(new Float32Array(9),3)),R1.frustumCulled=!1,t8(R1,()=>{R1.geometry.dispose(),B1.forEach((D1,a1)=>{if(c[a1])D1.material=O1}),q()})}).catch((b)=>console.warn("Ground coverage",b));let m1=new G2.BufferGeometry;m1.setAttribute("position",a),m1.setAttribute("normal",s),m1.setIndex(V1),m1.boundingBox=B1.reduce((b,c)=>b.union(c.geometry.boundingBox),new G2.Box3),m1.boundingSphere=m1.boundingBox.getBoundingSphere(new G2.Sphere);let X2=new G2.Mesh(m1,Y1);X2.visible=!1,M1.add(X2);let r1=new Map;function m(b){if(r1.has(b))return r1.get(b);let c=Math.ceil((V.cols-1)/b),R1=Math.ceil((V.rows-1)/b),D1=new Uint32Array(c*R1*6),a1=0;for(let t1=0;t1<V.rows-1;t1+=b)for(let K2=0;K2<V.cols-1;K2+=b){let e1=Math.min(K2+b,V.cols-1),$2=Math.min(t1+b,V.rows-1),T2=t1*V.cols+K2,Q1=t1*V.cols+e1,E1=$2*V.cols+K2,l=$2*V.cols+e1;D1[a1++]=T2,D1[a1++]=E1,D1[a1++]=Q1,D1[a1++]=E1,D1[a1++]=l,D1[a1++]=Q1}let Q2=new G2.BufferAttribute(D1.subarray(0,a1),1);return r1.set(b,Q2),Q2}return{mesh:M1,height:F,info:V,thematic:C,merge(b,c=1){let R1=c===!0?2:c||1,D1=R1>1?m(R1):V1;if(m1.index!==D1)m1.setIndex(D1);if(X2.visible===b)return;X2.visible=b;for(let a1 of B1)a1.visible=!b},detail(b,c,R1){if(b<0.6&&!x)x=!0,j8(()=>D8($+"lawn-field.webp",{priority:"low"})).then((D1)=>{D1.format=G2.RedFormat,D1.generateMipmaps=!1,D1.minFilter=G2.LinearFilter,D1.magFilter=G2.LinearFilter,D1.needsUpdate=!0,C.lawnField.value=D1,C.lawnReady.value=1,q()}).catch(()=>{x=!1});if(b>=0.16||C.sportReady.value||h)return;if(!V.sportsBounds?.some(([D1,a1,Q2,t1])=>c.x+R1>=D1&&c.x-R1<=Q2&&c.z+R1>=a1&&c.z-R1<=t1))return;h=!0,n3("athletics-grain").then((D1)=>{C.sportGrain.value=D1,C.sportReady.value=1,q()}).catch(()=>{}).finally(()=>{h=!1})},onChange(b){q=b},set(b,c){if(b==="baseline"&&c===1)k("satellite","sentinel-rgb.webp");if(b==="canopyHeights"&&c)k("chm","canopy.png",!0);if((b==="contours"||b==="districtView")&&c)k("districtTex","districts.png");C[b].value=c}}}async function j6($){let J=$?.width,X=$?.height;if(!J||!X||typeof OffscreenCanvas!=="function")return null;let N=Math.ceil(J/16),_=Math.ceil(X/16),Q=new Uint8Array(N*_).fill(1),V=128,Y=new OffscreenCanvas(J,V),W=Y.getContext("2d",{willReadFrequently:!0});if(!W)return null;for(let D=0;D<X;D+=V){let O=Math.min(V,X-D);W.clearRect(0,0,J,V),W.drawImage($,0,D,J,O,0,0,J,O);let K=W.getImageData(0,0,J,O).data;for(let I=0;I<O;I++){let B=(D+I>>4)*N,M=I*J*4;for(let q=0;q<J;q++)if(K[M+q*4+3]<1)Q[B+(q>>4)]=0}await new Promise((I)=>setTimeout(I,0))}return{width:J,height:X,cols:N,full:Q}}import*as R2 from"three";var f3="#606160",y3="#6b6d6a",i3={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function A0($,J){if($.length<2)return $;let[X,N]=J||(([I,B])=>[B[1]-I[1],I[0]-B[0]])([$[0],$.at(-1)]),_=Math.hypot(X,N),Q=X/_,V=N/_,Y=-V,W=Q,D=0;for(let[I,B]of $)D+=I*Q+B*V;D/=$.length;let O=$.map(([I,B])=>I*Y+B*W),K=[Math.min(...O),Math.max(...O)];if($[0][0]*Y+$[0][1]*W>$.at(-1)[0]*Y+$.at(-1)[1]*W)K.reverse();return K.map((I)=>[D*Q+I*Y,D*V+I*W])}function t5($,J,X=i3.crosswalk.depth,N){let{bar:_,gap:Q}=i3.crosswalk,V=$.at(-1).d,Y=Math.floor((V+Q)/(_+Q)),W=(V-(Y-1)*(_+Q))/2,D=[];for(let O=0;O<Y;O++){let K=J($,W+O*(_+Q)),[I,B]=N||[K.nx,K.nz],M=X/(2*Math.hypot(I,B));D.push([[-1,1].map((q)=>[K.x+q*I*M,K.z+q*B*M]),_])}return D}var z6={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function C0({center:$,direction:J,length:X,movement:N}){let _=Math.hypot(...J),Q=J[0]/_,V=J[1]/_;return z6[N].map(([Y,W])=>[$[0]+X*(W*Q+Y*V),$[1]+X*(W*V-Y*Q)])}function e5($,J){let{band:X,stroke:N,crossing:_,polygon:Q,guideArrow:V}=J;for(let Y of $){let L=function(G,F,w){if(!q.has(G))q.set(G,{type:F,points:[]});q.get(G).points.push(w)},k=function(G=new Set){for(let[F,w]of q)if(!G.has(F)){if(w.points.length>=2)N(w.type,w.points);q.delete(F)}},W=Y.sections,D=Y.axis==="x",O=Y.name==="成府路",K=(G,F)=>D?[G,F]:[F,G],I=(G)=>Y.openings.some(([F,w])=>G>=F&&G<=w),B=(G,F,w)=>{let[S,P,j,d,f]=G;return K(S,F<0?P+(j-P)*w:d+(f-d)*w)};for(let G of Y.links){let F=G.kind==="footway",w=G.kind==="cycleway";J.link(G.points,F?2.2:w?3.3:G.kind==="service"?4.2:6,F?"#b9b2a2":y3,F?2:1)}let M=(G,F)=>Y.shoulderOpenings[G].some(([w,S])=>F>=w&&F<=S),q=new Map;for(let G=0;G<W.length;G++){let f=function(a,W1,s){d.add(a),L(a,W1,s)},[F,w,S,P,j]=W[G];if(G){let[a,W1,s,h,x]=W[G-1],C=(F+a)/2,e=(Y1,M1,_1,B1,C1,u,V1)=>X(K(a,Y1),K(a,M1),K(F,_1),K(F,B1),C1,u,V1);e(W1,x,j,w,f3,0.09,1);{if(!I(C)&&(h-s>0.45||P-S>0.45)){if(e(s,h,P,S,O?"#b5b2a5":"#7b9055",0.115,O?2:5),!O&&h-s>1.2&&P-S>1.2)e(s,s+0.2,S+0.2,S,"#b7b2a3",0.125,0),e(h-0.2,h,P,P-0.2,"#b7b2a3",0.125,0)}if(!D&&!M(1,C)){let Y1=(M1)=>M1<135?1.15+0.8*Math.max(0,(M1+460)/595):2.1;e(x,x+Y1(a),j+Y1(F),j,"#b8ad9c",0.074,2)}else if(O)for(let Y1 of[-1,1]){if(M(Y1<0?0:1,C))continue;let M1=Y1<0?W1:x,_1=Y1<0?w:j;e(M1,M1+Y1*1.5,_1+Y1*1.5,_1,"#a4a58a",0.092,1),e(M1+Y1*1.5,M1+Y1*4.7,_1+Y1*4.7,_1+Y1*1.5,"#999a93",0.087,1)}}}if(I(F)){k();continue}let d=new Set;if(P-S<0.45)f("center","opposing",K(F,(P+S)/2));for(let a of[-1,1]){let W1=a<0?w:j;if(!M(a<0?0:1,F))f("edge"+a,"edge",K(F,W1-a*0.28));if(Y.dividedRuns.some(([h,x,C])=>h===a&&F>=x&&F<=C)){let h=Y.dividedLanes;for(let x=1;x<h;x++)f(a+"lane"+x,"lane",B(W[G],a,x/h))}else if(D)f("cycle"+a,"edge",K(F,W1-a*2.65));if(G%22===12){let h=(D?1:-1)*a;V(B(W[G],a,0.5),D?[h,0]:[0,h])}}k(d)}k();for(let G of Y.crossingStations){let F=W.findIndex((f)=>f[0]>=G);if(F<=0)continue;let w=W[F-1],S=W[F],P=(G-w[0])/(S[0]-w[0]),j=(f)=>w[f]+P*(S[f]-w[f]),d=j(3)-j(2)>1?[[j(1),j(2)],[j(3),j(4)]]:[[j(1),j(4)]];for(let[f,a]of d)_([K(G,f+0.25),K(G,a-0.25)],4);for(let f of[-1,1]){let a=(D?1:-1)*f,W1=G-a*4.1,s=f<0?j(1):j(3),h=f<0?j(2):j(4);N("stop",[K(W1,s+0.25),K(W1,h-0.25)])}}if(!D){let G=W.find((j)=>j[0]>=144),F=W.find((j)=>j[0]>=168),w=(G[2]+G[3])/2,S=(F[2]+F[3])/2,P=(j)=>K(G[0]+(F[0]-G[0])*j,w+(S-w)*j);for(let j=1;j<11;j++){let d=j/11,[f,a]=P(d),W1=d*1.75;Q([[f-W1,a+0.85],[f+W1,a-0.85],[f+W1,a-0.55],[f-W1,a+1.15]],"#e2decd",0.158)}}}}function $7($,J){let{stroke:X,polygon:N,profile:_,atDistance:Q,flat:V,quad:Y,beam:W}=J;for(let D of $.edges)X("seam",D);for(let D of $.observedEdges)X("curbJoint",D);for(let D of $.parking)N(D.ring,"#96948b",0.074);for(let D of $.bikes)N(D.ring,"#b2aa9b",0.074);for(let D of $.parking)for(let O of D.rows)X("parking",O);for(let D of $.bikes)for(let[O,K]of D.rows){let I=V(...O,0.73),B=V(...K,0.73);W(V(...O,0.07),I,0.052,"#827e72"),W(I,B,0.052,"#a29e92"),W(B,V(...K,0.07),0.052,"#827e72")}for(let D of $.stairs){let O=_(D.points,1.25),K=O.at(-1).d,I=D.count||Math.max(2,Math.round(K/0.43)),B=(L,k)=>[-1,1].map((G)=>V(L.x+G*L.nx*D.width/2,L.z+G*L.nz*D.width/2,k)),M=B(O[0],0.085),q;for(let L=1;L<=I;L++){let k=B(Q(O,L*K/I),0.085),G=Math.max(...[...M,...k].map((w)=>w[1])),F=([w,,S],P)=>[w,P,S];if(Y(F(M[0],G),F(M[1],G),F(k[1],G),F(k[0],G),L%2?"#b1aa97":"#b9b19e"),q!==void 0)Y(F(M[0],q),F(M[1],q),F(M[1],G),F(M[0],G),"#948d7c");q=G,M=k}}for(let D of $.fixtures){let[O,K]=D.p;if(D.type==="bollard"){W(V(O,K,0.04),V(O,K,0.85),0.18,"#787971");continue}let[I,B]=D.dir,M=(q,L,k)=>V(O+q*I-L*B,K+q*B+L*I,k);if(W(M(-3.4,0,0),M(-3.4,0,2.9),0.12,"#6f777a"),Y(M(-3.4,-0.05,1.7),M(-3.4,0.55,1.7),M(-3.4,0.55,2.85),M(-3.4,-0.05,2.85),"#c9cfd2"),W(M(-3.4,0.25,2.86),M(-3.4,0.25,2.98),0.62,"#3f6f9a"),D.shelter){for(let F of[-2.8,0,2.8])W(M(F,0.95,0),M(F,0.95,2.55),0.1,"#737a7d"),W(M(F,-0.19999999999999998,0),M(F,-0.19999999999999998,2.55),0.08,"#737a7d");let G=(F,w,S)=>M(F,w,S);Y(G(-3.1,-0.6,2.75),G(3.1,-0.6,2.75),G(3.1,1.2,2.75),G(-3.1,1.2,2.75),"#c8cbca"),Y(G(-3.1,-0.6,2.55),G(3.1,-0.6,2.55),G(3.1,1.2,2.55),G(-3.1,1.2,2.55),"#8e9394");for(let[F,w,S,P]of[[-3.1,-0.6,3.1,-0.6],[-3.1,1.2,3.1,1.2],[-3.1,-0.6,-3.1,1.2],[3.1,-0.6,3.1,1.2]])Y(G(F,w,2.55),G(S,P,2.55),G(S,P,2.75),G(F,w,2.75),"#aeb2b2");Y(M(-2.8,0.95,0.25),M(2.8,0.95,0.25),M(2.8,0.95,2.2),M(-2.8,0.95,2.2),"#93a3a6");for(let F of[0.83,1.0699999999999998])Y(M(2.15,F,0.1),M(2.8,F,0.1),M(2.8,F,2.1),M(2.15,F,2.1),"#d9dcd4");Y(M(2.15,0.83,2.1),M(2.8,0.83,2.1),M(2.8,1.0699999999999998,2.1),M(2.15,1.0699999999999998,2.1),"#9ea3a3")}if(D.bench||D.shelter)W(M(-1.6,0.55,0.46),M(1.6,0.55,0.46),0.38,"#8a8f90")}}var V3="#eee9d9",J7="#c7c6b6",q0=new Map;function O8($){if(!q0.has($))q0.set($,[1,3,5].map((J)=>parseInt($.slice(J,J+2),16)/255));return q0.get($)}var T0=f3,k6="#999791";async function Z7(){let $=L3("art/environment/city-first.webp"),[J,X,N,_]=await Promise.all([n2("art/3d/surfaces.json",{fetcher:E8}),n2("data/zhongguancun-avenue.json",{fetcher:E8}),j8((Y)=>D8($||"art/environment/city-preview.webp?v=16200",Y?{cache:"reload"}:void 0)),j8((Y)=>D8("art/environment/city-land.webp?v=3",Y?{cache:"reload"}:void 0))]);N.anisotropy=4,x1.envCityMap.value=N,N.userData.standIn=Boolean($),x1.envLandMap.value=_;let Q=(Y)=>n2(Y,{read:"blob"}).then((W)=>new Response(W.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),V=b8.then(()=>Promise.all([Q("art/3d/paving.bin.gz"),Q("art/3d/bridge-decks.bin.gz"),n2("art/3d/footbridges.json")])).then(([Y,W,D])=>({packed:Y,deckBuffer:W,footbridges:D}));return{data:J,avenue:X,context:N,heavy:V}}function K7($,J,X,N,{data:_,avenue:Q,context:V,heavy:Y},W){let D=V,O=N,K=new R2.Group,I=new R2.Group,B=new R2.Group,M=new Map;$.add(K,I),B.visible=!1,K.add(B);let[q,L,k,G]=Z3,F=new R2.PlaneGeometry(k-q,G-L,180,150);F.rotateX(-Math.PI/2),F.translate((k+q)/2,0,(L+G)/2);let w=F.attributes.position;for(let C=0;C<w.count;C++)w.setY(C,N(w.getX(C),w.getZ(C))-0.7);let S=new R2.ShaderMaterial({uniforms:J.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}",fragmentShader:`${B8}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`}),P=new R2.Mesh(F,S);P.renderOrder=v5,$.add(P);let j=!1,d=0;if(D.userData.standIn)W3.then(()=>j8(()=>D8("art/environment/city-preview.webp?v=16200"))).then((C)=>{if(C.anisotropy=4,x1.envCityMap.value===D)x1.envCityMap.value=C,X();D.dispose(),D=C},(C)=>console.warn("City map",C));function f(C){let e=u2().textureSize>=1024?6:3;if(j||C>e||Date.now()<d)return;j=!0,E3.then(()=>D8("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((Y1)=>{Y1.anisotropy=4,x1.envCityMap.value=Y1,D.dispose(),X()},()=>{j=!1,d=Date.now()+30000})}let a=[],W1=!1,h={data:_,roads:K,sports:I,outer:P,guide:B,detail:f,setWide:(C)=>{W1=C;for(let e of a)e.setWide(C)}};Promise.all([Y,a8()]).then(([C])=>Y3(()=>x(C))).catch((C)=>console.error("Campus surfaces",C));function x({packed:C,deckBuffer:e,footbridges:Y1}){function M1(E,R,g,v,p,H1=0,q1=null){let n=E.id+":"+Math.floor(R[0]/175)+","+Math.floor(R[2]/175),K1=M.get(n);if(!K1)K1={group:E,p:[],c:[],k:[],a:[]},M.set(n,K1);if(K1.p.push(...R,...g,...v),K1.c.push(...p,...p,...p),K1.k.push(H1,H1,H1),E===I)K1.a.push(...q1?q1.flat():[0,0,0,0,0,0,0,0,0])}function _1(E,R,g){return[E,O(E,R)+g,R]}function B1(E,R,g,v,p,H1,q1=0,n=null){M1(E,R,g,v,H1,q1,n&&[n[0],n[1],n[2]]),M1(E,R,v,p,H1,q1,n&&[n[0],n[2],n[3]])}let C1={groundExtent:W?.groundExtent??{value:null},extentBounds:W?.bounds??{value:new R2.Vector4(0,0,1,1)}},u=2,V1={value:0},O1=new R2.Vector2,k1=(E)=>new R2.ShaderMaterial({side:R2.DoubleSide,uniforms:{...J.thematic,...C1,...E?{linePixel:V1}:{}},defines:{...W?.groundExtent?{GROUND_EXTENT:1}:{},...E?{LINES:1}:{}},...E?{transparent:!0,depthWrite:!1,blending:R2.CustomBlending,blendEquation:R2.AddEquation,blendSrc:R2.SrcAlphaFactor,blendDst:R2.OneMinusSrcAlphaFactor,blendSrcAlpha:R2.ZeroFactor,blendDstAlpha:R2.OneFactor}:{},vertexShader:`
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
    ${B8}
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
    }`}),m1=k1(!1),X2=k1(!0);function r1(E,R,g){if(!g.isOrthographicCamera){V1.value=0;return}let v=E.getRenderTarget(),p=v?v.height:E.getDrawingBufferSize(O1).y;V1.value=(g.top-g.bottom)/g.zoom/Math.max(1,p)}function m(E,R=2.4){let g=[],v=0;for(let p=1;p<E.length;p++){let[H1,q1]=E[p-1],[n,K1]=E[p],w1=n-H1,l1=K1-q1,j1=Math.hypot(w1,l1);if(j1<0.003)continue;let T1=Math.ceil(j1/R);for(let c1=0;c1<T1;c1++)g.push([H1+w1*c1/T1,q1+l1*c1/T1,v+j1*c1/T1]);v+=j1}if(v)g.push([...E.at(-1),v]);return g.map(([p,H1,q1],n)=>{let K1=g[Math.max(0,n-1)],w1=g[Math.min(g.length-1,n+1)],l1=w1[0]-K1[0],j1=w1[1]-K1[1],T1=Math.hypot(l1,j1)||1;return{x:p,z:H1,d:q1,nx:-j1/T1,nz:l1/T1}})}function b(E,R,g){let v=E.x+R*E.nx,p=E.z+R*E.nz;return[v,g===null?O(v,p):g,p]}function c(E,R,g){let v={};for(let p of["x","z","nx","nz","d"])v[p]=E[p]+(R[p]-E[p])*g;return v}function R1(E,R,g,v,p,H1,q1=0,n=null){let K1=O8(p);for(let w1=1;w1<R.length;w1++){let l1=R[w1-1],j1=R[w1];if(j1.d<=l1.d)continue;for(let T1=l1.d;T1<j1.d-0.00001;){let c1=n?n[0]+n[1]:1,P1=T1-Math.floor((T1+0.0000001)/c1)*c1,V2=!n||P1<n[0]-0.0000001,F2=n?Math.min(j1.d,T1-P1+(V2?n[0]:c1)):j1.d;if(V2){let E2=c(l1,j1,(T1-l1.d)/(j1.d-l1.d)),I2=c(l1,j1,(F2-l1.d)/(j1.d-l1.d)),j2=[[E2,-1],[E2,1],[I2,1],[I2,-1]],L2=j2.map(([P2,_2])=>{let l2=b(P2,g+_2*v/2,null);return l2[1]+=H1,l2});B1(E,...L2,K1,q1,E===I?j2.map(([P2,_2])=>[P2.nx*_2*v/2,0,P2.nz*_2*v/2]):null)}T1=F2}}}function D1(E,R,g,v,p){let H1=new R2.Vector3(...R),q1=new R2.Vector3(...g),n=q1.clone().sub(H1).normalize(),K1=new R2.Vector3().crossVectors(n,Math.abs(n.y)>0.9?new R2.Vector3(1,0,0):new R2.Vector3(0,1,0)).normalize().multiplyScalar(v/2),w1=new R2.Vector3().crossVectors(n,K1).normalize().multiplyScalar(v/2),l1=(P1)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([V2,F2])=>P1.clone().addScaledVector(K1,V2).addScaledVector(w1,F2).toArray()),j1=l1(H1),T1=l1(q1),c1=O8(p);for(let P1=0;P1<4;P1++)B1(E,j1[P1],j1[(P1+1)%4],T1[(P1+1)%4],T1[P1],c1);B1(E,...T1,c1)}let a1=new DataView(C);for(let E=0;E<a1.byteLength;E+=14){let R=a1.getUint16(E+12,!0),g=[0,4,8].map((v)=>_1(a1.getInt16(E+v,!0)/16,a1.getInt16(E+v+2,!0)/16,0.032));M1(K,...g,O8(R===1?y3:R===4?"#a09b90":k6),R)}let Q2=Q.sections,t1=[Q2[0][0]-4,Q2.at(-1)[0]+4],K2=(E,R)=>{if(R<t1[0]||R>t1[1])return!1;let g=Q2[Math.max(0,Math.min(Q2.length-1,Math.round((R-Q2[0][0])/2)))];return E>g[1]+0.6&&E<g[3]-0.6},e1=new DataView(e);for(let E=0;E<e1.byteLength;E+=40){if(e1.getUint8(E+39))continue;let R=[0,12,24].map((p)=>[0,4,8].map((H1)=>e1.getFloat32(E+p+H1,!0))),g=[36,37,38].map((p)=>e1.getUint8(E+p)),v=g[0]===119&&g[1]===122&&g[2]===118;if(!v&&R.every(([p,,H1])=>K2(p,H1)))continue;M1(K,...R,v?O8(R[0][0]>380?f3:y3):g.map((p)=>p/255),v?1:0)}function $2(E,R){let g=1;while(g<E.length-1&&E[g].d<R)g++;let v=E[g-1],p=E[g];return c(v,p,R2.MathUtils.clamp((R-v.d)/(p.d-v.d),0,1))}function T2(E,R,g=0){let v=i3[E];R1(K,R,g,v.width,v.color||V3,v.lift??0.158,0,v.pattern)}function Q1(E,R,g){for(let[v,p]of t5(m(A0(E,g),1),$2,R,g))R1(K,m(v,1),0,p,"#dedbcc",0.162)}function E1(E,R,g){let v=R2.ShapeUtils.triangulateShape(E.map(([p,H1])=>new R2.Vector2(p,H1)),[]);for(let p of v)M1(K,...p.map((H1)=>_1(...E[H1],g)),O8(R))}let l=Q.sections,p1=(E)=>Q.openings.some(([R,g])=>E>=R&&E<=g),Y2=(E,R)=>(E??Q.openings).some(([g,v])=>R>=g&&R<=v);function s1(E,R,g){return _1(E,R,g)}function H2(E,R){if(R<l[0][0]||R>l.at(-1)[0])return!1;let g=Math.min(l.length-1,Math.round((R-l[0][0])/2));return E>=l[g][1]-0.45&&E<=l[g][3]+0.45}function W2(E,R){let g=E.findIndex((q1)=>q1[0]>=R);if(g<=0)return g===0?E[0]:E.at(-1);let v=E[g-1],p=E[g],H1=(R-v[0])/(p[0]-v[0]);return v.map((q1,n)=>q1+(p[n]-q1)*H1)}let B2=Q.junction.verges;for(let E=1;E<l.length;E++){let[R,g,,v]=l[E-1],[p,H1,,q1]=l[E];if(R<B2[0][0]||p>B2.at(-1)[0]||p1((R+p)/2))continue;let[,n,K1]=W2(B2,R),[,w1,l1]=W2(B2,p);for(let[j1,T1,c1,P1]of[[n,g,H1,w1],[v,K1,l1,q1]])B1(K,_1(j1,R,0.052),_1(T1,R,0.052),_1(c1,p,0.052),_1(P1,p,0.052),O8("#9a958b"),2)}let H=(E)=>{let R=l[0][0],g=l.at(-1)[0],v=[];return E.forEach((p,H1)=>{let q1=E[H1-1];if(q1){for(let n of q1[1]<p[1]?[R,g]:[g,R])if((q1[1]-n)*(p[1]-n)<0)v.push([q1[0]+(p[0]-q1[0])*(n-q1[1])/(p[1]-q1[1]),n])}if(p[1]>=R&&p[1]<=g)v.push(p)}),v};for(let E of Q.sides){let R=H(E.points);if(R.length<2)continue;let g=m(R,1.7),v=E.kind==="footway",p=E.kind==="cycleway";R1(K,g,0,v?2.45:p?3.1:4.4,v?"#9c968c":T0,0.067,v?2:1)}for(let E=1;E<l.length;E++){let[R,g,v,p]=l[E-1],[H1,q1,n,K1]=l[E],w1=(j1,T1,c1,P1,V2,F2,E2)=>{let I2=Math.max(1,Math.ceil(Math.max(Math.abs(T1-j1),Math.abs(c1-P1))/2));for(let j2=0;j2<I2;j2++){let L2=j2/I2,P2=(j2+1)/I2;B1(K,s1(j1+(T1-j1)*L2,R,V2),s1(j1+(T1-j1)*P2,R,V2),s1(P1+(c1-P1)*P2,H1,V2),s1(P1+(c1-P1)*L2,H1,V2),O8(F2),E2)}};w1(g,v,n,q1,0.09,T0,1),w1(v,p,K1,n,0.09,T0,1);let l1=(R+H1)/2;if(!Y2(Q.medianGaps,l1))w1(v-0.22,v+0.22,n+0.22,n-0.22,0.16,"#c2baa1",0);if(!Y2(Q.kerbOpenings?.west,l1))w1(g-0.16,g+0.1,q1+0.1,q1-0.16,0.12,"#a8a596",0);if(!Y2(Q.kerbOpenings?.east,l1))w1(p-0.1,p+0.16,K1+0.16,K1-0.1,0.12,"#a8a596",0);if(E%28===0&&!p1(R))for(let[j1,T1]of[[(g+v)/2,1],[(v+p)/2,-1]]){let c1=(V2,F2)=>_1(j1+F2,R+T1*V2,0.18),P1=O8("#afd6d9");B1(B,c1(-1.9,-0.18),c1(-1.9,0.18),c1(0.3,0.18),c1(0.3,-0.18),P1),M1(B,c1(0.3,-0.72),c1(0.3,0.72),c1(2,0),P1)}}function A(E){let R=Q.openings.find(([p,H1])=>E>=p&&E<=H1),[g,v]=R?[R[0]-20,R[1]+20]:[E-12,E+12];return[W2(l,v)[2]-W2(l,g)[2],v-g]}for(let E of Q.markings)if(E.type==="crosswalk"){let R=E.points.reduce((g,v)=>g+v[1],0)/E.points.length;Q1(E.points,E.depth,A(R))}else if(E.type==="arrow")E1(C0(E),V3,0.16);else T2(E.type,m(E.points,1.4));let r={profile:m,atDistance:$2,flat:_1,crossing:Q1,polygon:E1,link:(E,R,g,v)=>R1(K,m(E,1.8),0,R,g,0.068,v),stroke:(E,R)=>T2(E,m(R,1.4)),beam:(E,R,g,v)=>D1(K,E,R,g,v),quad:(E,R,g,v,p)=>B1(K,E,R,g,v,O8(p)),band:(E,R,g,v,p,H1,q1)=>{let n=Math.max(1,Math.ceil(Math.max(Math.hypot(R[0]-E[0],R[1]-E[1]),Math.hypot(g[0]-v[0],g[1]-v[1]))/2)),K1=(w1,l1,j1)=>_1(w1[0]+(l1[0]-w1[0])*j1/n,w1[1]+(l1[1]-w1[1])*j1/n,H1);for(let w1=0;w1<n;w1++)B1(K,K1(E,R,w1),K1(E,R,w1+1),K1(v,g,w1+1),K1(v,g,w1),O8(p),q1)},guideArrow:(E,R)=>{let g=C0({center:E,direction:R,length:3.6,movement:"through"}),v=R2.ShapeUtils.triangulateShape(g.map(([p,H1])=>new R2.Vector2(p,H1)),[]);for(let p of v)M1(B,...p.map((H1)=>_1(...g[H1],0.18)),O8("#afd6d9"))}},$1=(E)=>E.reduce((R,g,v)=>v?R+Math.hypot(g[0]-E[v-1][0],g[1]-E[v-1][1]):0,0);e5(_.citySections.map((E)=>({...E,links:E.links.filter((R)=>R.kind!=="cycleway"||$1(R.points)>=12)})),r),$7(_.campusStreets,r);function t(E,R){return _.citySections.some((g)=>{let[v,p]=g.axis==="x"?[E,R]:[R,E];if(v<g.sections[0][0]||v>g.sections.at(-1)[0])return!1;let[,H1,,,q1]=W2(g.sections,v);return p>=H1-1&&p<=q1+1&&g.crossingStations.some((n)=>Math.abs(n-v)<9)})}function J1(E,R){return _.citySections.some((g)=>{let[v,p]=g.axis==="x"?[E,R]:[R,E];if(v<g.sections[0][0]||v>g.sections.at(-1)[0])return!1;let[,H1,,,q1]=W2(g.sections,v);return p>=H1-6&&p<=q1+6})}let G1=Q.markings.filter((E)=>E.type==="crosswalk").map((E)=>{let R=E.points.reduce((g,v)=>g+v[1],0)/E.points.length;return A0(E.points,A(R))}),u1=(E,R)=>G1.some(([g,v])=>{let p=v[0]-g[0],H1=v[1]-g[1],q1=Math.max(0,Math.min(1,((E-g[0])*p+(R-g[1])*H1)/(p*p+H1*H1)));return Math.hypot(g[0]+p*q1-E,g[1]+H1*q1-R)<5});for(let{p:E,axis:R,width:g,marked:v}of _.crossings){let[p,H1]=E,[q1,n]=R,K1=-n,w1=q1;if(H2(p,H1)||u1(p,H1)||t(p,H1)||v==="location only"&&J1(p,H1))continue;Q1([[p-K1*g/2,H1-w1*g/2],[p+K1*g/2,H1+w1*g/2]],3.3)}for(let E of _.imagePaint.filter((R)=>!H2(...R.points[0])))R1(K,m(E.points),0,E.width,E.color,0.121);for(let[,E]of _.curbs){let R=m(E,1);for(let g=1;g<R.length;g++){let v=R[g-1],p=R[g];D1(K,[v.x,O(v.x,v.z)+0.12,v.z],[p.x,O(p.x,p.z)+0.12,p.z],0.145,"#bab6a6")}}let U1=[];for(let{p:E,axis:R,width:g}of _.signals){if(U1.some((w1)=>Math.hypot(w1[0]-E[0],w1[1]-E[1])<9))continue;U1.push(E);let[v,p]=R,H1=E[1]+v*(g/2+0.8),q1=E[0]-p*(g/2+0.8);if(H2(...E)){let[,w1,,l1]=W2(l,H1);q1=p>0?w1-0.7:l1+0.7}let n=O(q1,H1);D1(K,[q1,n,H1],[q1,n+4.5,H1],0.14,J7);let K1=[q1+p*2.8,n+4.35,H1-v*2.8];D1(K,[q1,n+4.35,H1],K1,0.13,J7),D1(K,[K1[0],K1[1]-0.72,K1[2]],K1,0.3,"#404845");for(let w1=0;w1<3;w1++){let l1=[K1[0]-v*0.17,K1[1]-0.13-0.23*w1,K1[2]-p*0.17];D1(K,l1,[l1[0]-v*0.05,l1[1],l1[2]-p*0.05],0.13,["#ad7465","#a79764","#688b75"][w1])}}let b1=N,f1={walk:O8("#8f928e"),fascia:O8("#bec1c0"),soffit:O8("#959a9a"),panel:O8("#c9cbc8"),inner:O8("#b3b5b2"),rail:"#7d878b",pier:"#c2bfb7",tread:O8("#aaa79e"),riser:O8("#8e8b83")},F1=0.9,Z2=1.15,N2=(E,R,g)=>[E[0]+R[0]*g,E[1]+R[1]*g],L1=(E,R)=>{let g=R[0]-E[0],v=R[1]-E[1],p=Math.hypot(g,v)||1;return[g/p,v/p]},N1=(E,R)=>[E[0],R,E[1]];function M2(E,R,g,v,p){let H1=[p[0]*0.08,p[1]*0.08],n=[E[0]-H1[0],E[1]-H1[1]],K1=[R[0]-H1[0],R[1]-H1[1]],w1=[E[0]+H1[0],E[1]+H1[1]],l1=[R[0]+H1[0],R[1]+H1[1]];B1(K,N1(w1,g-F1*0.5),N1(l1,v-F1*0.5),N1(l1,v+0.3),N1(w1,g+0.3),f1.panel),B1(K,N1(n,g),N1(K1,v),N1(K1,v+0.3),N1(n,g+0.3),f1.inner),B1(K,N1(w1,g+0.3),N1(l1,v+0.3),N1(K1,v+0.3),N1(n,g+0.3),f1.panel);let j1=Math.hypot(R[0]-E[0],R[1]-E[1]),T1=Math.max(1,Math.round(j1/1.5));for(let c1=0;c1<=T1;c1++){let P1=c1/T1,V2=g+(v-g)*P1,F2=E[0]+(R[0]-E[0])*P1,E2=E[1]+(R[1]-E[1])*P1;D1(K,[F2,V2+0.3,E2],[F2,V2+Z2,E2],0.06,f1.rail)}for(let c1 of[0.7,Z2])D1(K,[E[0],g+c1,E[1]],[R[0],v+c1,R[1]],c1===Z2?0.07:0.045,f1.rail)}function x2(E,R,g,v,p,H1=[!0,!0],q1=F1){let n=L1(E,R),K1=[-n[1],n[0]],w1=p/2,l1=[E[0]+K1[0]*w1,E[1]+K1[1]*w1],j1=[E[0]-K1[0]*w1,E[1]-K1[1]*w1],T1=[R[0]+K1[0]*w1,R[1]+K1[1]*w1],c1=[R[0]-K1[0]*w1,R[1]-K1[1]*w1];B1(K,N1(l1,g),N1(T1,v),N1(c1,v),N1(j1,g),f1.walk),B1(K,N1(l1,g-q1),N1(T1,v-q1),N1(c1,v-q1),N1(j1,g-q1),f1.soffit);for(let[P1,V2]of[[l1,T1],[j1,c1]])B1(K,N1(P1,g),N1(V2,v),N1(V2,v-q1),N1(P1,g-q1),f1.fascia);if(H1[0])M2(l1,T1,g,v,K1);if(H1[1])M2(j1,c1,g,v,[-K1[0],-K1[1]])}function t2(E,R,g,v,p=F1){let H1=[-R[1],R[0]],q1=v/2,n=[E[0]+H1[0]*q1,E[1]+H1[1]*q1],K1=[E[0]-H1[0]*q1,E[1]-H1[1]*q1];return B1(K,N1(n,g),N1(K1,g),N1(K1,g-p),N1(n,g-p),f1.fascia),[n,K1]}function d2(E,R,g=0.7){let v=b1(E[0],E[1]);if(R-v<0.3)return;D1(K,[E[0],v,E[1]],[E[0],R,E[1]],g,f1.pier)}for(let E of Y1?.bridges||[]){let R=E.width,g=-1/0;for(let n of E.decks)for(let K1=1;K1<n.length;K1++)for(let w1=0;w1<=1;w1+=0.05){let l1=n[K1-1][0]+(n[K1][0]-n[K1-1][0])*w1,j1=n[K1-1][1]+(n[K1][1]-n[K1-1][1])*w1;g=Math.max(g,b1(l1,j1))}let v=g+5+F1,p=(n)=>n[0].toFixed(1)+","+n[1].toFixed(1),H1=new Map;for(let n of E.flights){if(!H1.has(p(n.at)))H1.set(p(n.at),[]);H1.get(p(n.at)).push(n)}let q1=new Map;for(let n of E.decks)for(let K1 of[n[0],n.at(-1)])q1.set(p(K1),(q1.get(p(K1))||0)+1);for(let n of E.decks)for(let K1=1;K1<n.length;K1++){let w1=n[K1-1],l1=n[K1],j1=L1(w1,l1),T1=[-j1[1],j1[0]],c1=[!1,!1];for(let[P1,V2,F2]of[[w1,-1,!0],[l1,1,!1]]){if(F2?K1!==1:K1!==n.length-1)continue;let E2=H1.get(p(P1))||[],I2=q1.get(p(P1))>1,j2=E2.length?Math.max(...E2.map((_2)=>_2.width))+0.3:I2?R/2:0.4,L2=N2(P1,j1,V2*j2);if(x2(F2?L2:P1,F2?P1:L2,v,v,R,[!E2.some((_2)=>_2.dir[0]*T1[0]+_2.dir[1]*T1[1]>0.5),!E2.some((_2)=>_2.dir[0]*T1[0]+_2.dir[1]*T1[1]<-0.5)]),!I2){let[_2,l2]=t2(L2,j1,v,R);if(!E2.some((g2)=>g2.dir[0]*j1[0]*V2+g2.dir[1]*j1[1]*V2>0.5))M2(_2,l2,v,v,[j1[0]*V2,j1[1]*V2])}let P2=b1(P1[0],P1[1]);D1(K,[P1[0]-T1[0]*R*0.25,P2,P1[1]-T1[1]*R*0.25],[P1[0]-T1[0]*R*0.25,v-F1,P1[1]-T1[1]*R*0.25],0.8,f1.pier),D1(K,[P1[0]+T1[0]*R*0.25,P2,P1[1]+T1[1]*R*0.25],[P1[0]+T1[0]*R*0.25,v-F1,P1[1]+T1[1]*R*0.25],0.8,f1.pier),D1(K,[P1[0]-T1[0]*R*0.42,v-F1-0.35,P1[1]-T1[1]*R*0.42],[P1[0]+T1[0]*R*0.42,v-F1-0.35,P1[1]+T1[1]*R*0.42],0.7,f1.pier)}if(x2(w1,l1,v,v,R),K1<n.length-1){let P1=R/2,V2=l1,F2=[[-P1,-P1],[P1,-P1],[P1,P1],[-P1,P1]].map(([E2,I2])=>[V2[0]+j1[0]*E2+T1[0]*I2,V2[1]+j1[1]*E2+T1[1]*I2]);B1(K,...F2.map((E2)=>N1(E2,v+0.004)),f1.walk),B1(K,...F2.map((E2)=>N1(E2,v-F1)),f1.soffit)}}for(let n of E.flights){let{dir:K1,width:w1}=n,l1=E.decks.find((f2)=>p(f2[0])===p(n.at)||p(f2.at(-1))===p(n.at)),j1=l1?p(l1[0])===p(n.at)?L1(l1[1],l1[0]):L1(l1.at(-2),l1.at(-1)):K1,c1=Math.abs(K1[0]*-j1[1]+K1[1]*j1[0])>0.5?N2(N2(n.at,j1,w1/2+0.15),K1,R/2):N2(n.at,K1,w1+0.3),P1=N2(c1,K1,14),V2=v-b1(P1[0],P1[1]),F2=Math.max(4,Math.round(V2/0.155)),E2=V2/F2,I2=0.3,j2=Math.floor(F2/2),L2=1.6,P2=(f2)=>f2*I2+(f2>j2?L2-I2:0),_2=[-K1[1],K1[0]],l2=w1/2,g2=(f2,o2,X8)=>[c1[0]+K1[0]*f2+_2[0]*l2*X8,o2,c1[1]+K1[1]*f2+_2[1]*l2*X8];for(let f2=0;f2<F2;f2++){let o2=v-(f2+1)*E2,X8=P2(f2),m8=f2===j2-1?P2(f2)+L2:P2(f2)+I2;B1(K,g2(X8,o2+E2,-1),g2(X8,o2+E2,1),g2(X8,o2,1),g2(X8,o2,-1),f1.riser),B1(K,g2(X8,o2,-1),g2(X8,o2,1),g2(m8,o2,1),g2(m8,o2,-1),f1.tread)}let W8=P2(F2-1)+I2;for(let f2 of[-1,1]){let o2=[c1[0]+_2[0]*l2*f2,c1[1]+_2[1]*l2*f2],X8=[o2[0]+K1[0]*W8,o2[1]+K1[1]*W8];B1(K,N1(o2,v),N1(X8,v-V2+E2),N1(X8,v-V2-0.35),N1(o2,v-0.75),f1.fascia),M2(o2,X8,v,v-V2+E2,[_2[0]*f2,_2[1]*f2])}B1(K,g2(0,v-0.75,-1),g2(0,v-0.75,1),g2(W8,v-V2-0.35,1),g2(W8,v-V2-0.35,-1),f1.soffit);let a2=N2(c1,K1,P2(j2)+L2/2);d2(a2,v-V2/2-0.3,0.5)}for(let n of E.ramps){let{points:K1,width:w1}=n,l1=[0];for(let P1=1;P1<K1.length;P1++)l1.push(l1[P1-1]+Math.hypot(K1[P1][0]-K1[P1-1][0],K1[P1][1]-K1[P1-1][1]));let j1=b1(...K1.at(-1))+0.05,T1=l1.at(-1),c1=(P1)=>v+(j1-v)*P1/T1;for(let P1=1;P1<K1.length;P1++){let V2=K1[P1-1],F2=K1[P1],E2=c1(l1[P1-1]),I2=c1(l1[P1]),j2=Math.max(0.45,Math.min(F1,Math.min(E2,I2)-b1(...F2)));if(x2(V2,F2,E2,I2,w1,[!0,!0],Math.min(E2,I2)-Math.max(b1(...V2),b1(...F2))<1.6?Math.max(E2,I2)-Math.min(b1(...V2),b1(...F2)):j2),P1<K1.length-1){let L2=L1(V2,F2),P2=F2,_2=w1/2,l2=[[P2[0]-L2[0]*_2-L2[1]*_2,P2[1]-L2[1]*_2+L2[0]*_2],[P2[0]+L2[0]*_2-L2[1]*_2,P2[1]+L2[1]*_2+L2[0]*_2],[P2[0]+L2[0]*_2+L2[1]*_2,P2[1]+L2[1]*_2-L2[0]*_2],[P2[0]-L2[0]*_2+L2[1]*_2,P2[1]-L2[1]*_2-L2[0]*_2]];B1(K,...l2.map((g2)=>N1(g2,I2+0.005)),f1.walk)}}for(let P1 of n.columns||[]){let V2=0,F2=1/0;for(let j2=0;j2<K1.length;j2++){let L2=Math.hypot(K1[j2][0]-P1[0],K1[j2][1]-P1[1]);if(L2<F2)F2=L2,V2=j2}let E2=0,I2=1/0;for(let j2=1;j2<K1.length;j2++){let L2=K1[j2-1],P2=K1[j2],_2=P2[0]-L2[0],l2=P2[1]-L2[1],g2=Math.hypot(_2,l2)||1,W8=Math.max(0,Math.min(1,((P1[0]-L2[0])*_2+(P1[1]-L2[1])*l2)/(g2*g2))),a2=Math.hypot(L2[0]+_2*W8-P1[0],L2[1]+l2*W8-P1[1]);if(a2<I2)I2=a2,E2=l1[j2-1]+g2*W8}if(c1(E2)-b1(P1[0],P1[1])>1.8)d2(P1,c1(E2)-F1,0.55)}}}for(let[E,R]of _.sportsPaint)R1(I,m(R,1.65),0,E,V3,0.082);for(let[E,R,g,v]of _.goals){let p=O((E[0]+R[0])/2,(E[1]+R[1])/2)+0.055,H1=(q1,n,K1=0)=>[q1[0]-g[0]*K1,p+n,q1[1]-g[1]*K1];for(let q1 of[E,R])D1(I,H1(q1,0),H1(q1,v),0.1,V3),D1(I,H1(q1,v),H1(q1,v*0.77,1.1),0.07,V3),D1(I,H1(q1,v*0.77,1.1),H1(q1,0,1.5),0.07,V3);D1(I,H1(E,v),H1(R,v),0.1,V3),D1(I,H1(E,v*0.77,1.1),H1(R,v*0.77,1.1),0.07,V3)}let K8=new Map;for(let E of M.values()){if(!K8.has(E.group))K8.set(E.group,[]);K8.get(E.group).push({position:E.p,tint:E.c,surface:E.k,...E.group===I?{across:E.a}:{}})}for(let[E,R]of K8)a.push(E===I?x3(E,X2,R,{position:3,tint:3,surface:1,across:3}):x3(E,m1,R,{position:3,tint:3,surface:1}));I.traverse((E)=>{if(E.isMesh)E.onBeforeRender=r1});for(let E of a)E.setWide(W1);for(let E of[K,I])E.traverse((R)=>{if(R.isMesh)R.renderOrder=d3});M.clear(),X()}return h}import*as q3 from"three";function X7($,J,X,N,_,Q,V,Y=[]){let W=window.CAMPUS,D=[],O=new q3.Vector3,K=null;function I(u){if(!V||u.button>0)return;K={id:u.currentTarget.dataset.id,x:u.clientX,y:u.clientY,pointer:u.pointerId},V.dispatchEvent(new PointerEvent("pointerdown",u)),u.preventDefault()}addEventListener("pointerup",(u)=>{if(!K||u.pointerId!==K.pointer)return;let{id:V1,x:O1,y:k1}=K;if(K=null,V1&&Math.hypot(u.clientX-O1,u.clientY-k1)<6)setTimeout(()=>_(V1))},!0),addEventListener("pointercancel",()=>{K=null});let B=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function M(u){let V1=J.get(u.id);if(V1){let k1=u.campus==="thu"&&u.point;return new q3.Vector3(k1?k1[0]:V1.origin[0],V1.bounds[4]+1.3,k1?k1[1]:V1.origin[2])}let O1=u.point;if(!O1){let k1=(u.x-W.screenOrigin[0])/2.1213203436,m1=(u.y-W.screenOrigin[1])/1.0606601718;O1=[(k1+m1)/2,(m1-k1)/2]}return new q3.Vector3(O1[0],N.height(...O1)+0.5,O1[1])}let q={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},L=Object.fromEntries(Object.entries(q).filter(([,u])=>u)),k=new Map;for(let u of $.values()){let V1=M(u);if(!Number.isFinite(V1.x)||!Number.isFinite(V1.z))continue;let O1=B.indexOf(u.district);k.set(u.id,{id:u.id,name:u.name,short:L[u.id],district:u.district,pt:V1,rank:X.has(u.id)||u.major?-1:O1<0?6:O1,known:!u.unlisted&&!["未命名","待核","未核名","地图单体"].some((k1)=>u.name.includes(k1)),source:u.source,title:[u.name,...u.aliases||[]].join(" · ")})}let G=new Map,F=new Map,w=(u,V1)=>Math.floor(u/30)+","+Math.floor(V1/30);for(let u of k.values()){let V1=w(u.pt.x,u.pt.z);if(!F.has(V1))F.set(V1,[]);F.get(V1).push(u)}for(let u of k.values()){let V1=Math.floor(u.pt.x/30),O1=Math.floor(u.pt.z/30);for(let k1=-1;k1<=1;k1++)for(let m1=-1;m1<=1;m1++)for(let X2 of F.get(V1+k1+","+(O1+m1))||[]){if(X2===u||u.name.length<2||X2.name.length<2||!(u.name.includes(X2.name)||X2.name.includes(u.name)))continue;if((u.pt.x-X2.pt.x)**2+(u.pt.z-X2.pt.z)**2>900)continue;if(!G.has(u.id))G.set(u.id,[]);G.get(u.id).push(X2.id)}}let S=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],P=[...k.values()].sort((u,V1)=>u.rank-V1.rank),j=S.map(([u,V1])=>k.has(u)?{...k.get(u),name:V1||k.get(u).name,priority:!0}:null).filter(Boolean),d=new Set(j.map((u)=>u.id)),f=P.filter((u)=>$.get(u.id)?.major&&!d.has(u.id)),a=420,W1={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},s=[...k.values()].filter((u)=>u.known&&((u.id in q)||(u.district in W1))&&!d.has(u.id)&&u.name.length>=2&&u.name.length<=12).map((u)=>({...u,weight:u.id in q?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(u.name)?0.8:W1[u.district]})),h=N.info.labels.map(([u,V1,O1])=>({pt:new q3.Vector3(u,O1-N.info.datum+0.12,V1),n:O1,name:O1+" m"})),x=N.info.laser.map(([u,V1,O1,k1,m1,X2,r1])=>({pt:new q3.Vector3(u,N.height(u,V1)+0.3,V1),name:O1.toFixed(2)+" m · "+k1,title:m1+" · "+X2+" · "+r1})),C=new Map,e=4,Y1=[],M1=0;function _1(u){let V1=performance.now();if(V1-M1<300)return;M1=V1;let O1=u.getBoundingClientRect();Y1=[];for(let k1 of Y){let m1=k1.getBoundingClientRect();if(m1.width&&m1.height&&!k1.closest("[hidden]"))Y1.push([m1.left-O1.left,m1.top-O1.top,m1.right-O1.left,m1.bottom-O1.top])}}function B1(u,V1,O1,k1,m1,X2){let r1=u-O1/2-e,m=u+O1/2+e,b=V1-k1-2,c=V1+2;if(r1<0||m>m1||b<0)return!1;return!Y1.some(([R1,D1,a1,Q2])=>r1<a1&&m>R1&&b<Q2&&c>D1)}function C1(u,V1,O1,k1,m1){_1(V1);let{clientWidth:X2,clientHeight:r1}=V1,m=m1.density==="major",b=[],c=new Set,R1=new Set,D1=0,a1=X2<600,Q2=X2<600?12:28,t1=X2<600?42:55;function K2(l,p1,Y2=!1){if(!l)return;if(O.copy(l.pt),m1.flat&&p1==="name")O.y=N.height(O.x,O.z)+0.5;if(O.project(u),O.z<-1||O.z>1||Math.abs(O.x)>1||O.y<-1||!Y2&&O.y>1)return;let s1=p1==="minor";if(s1)p1="name";let H2=s1?a1?10:12:p1==="name"?a1?10.5:13:p1==="zone"?12:6.5,W2=p1==="name"?Y2?18:6:16,B2=(O.x+1)*X2/2,H=Y2?Math.max(40,(1-O.y)*r1/2):(1-O.y)*r1/2,A=(l.name.length*H2+W2)/2,r=p1==="name"?"marker"+(l.id===k1?" selected":s1?" minor":""):"height-label "+p1,$1=r+(innerWidth>730?"|w|":"|n|")+l.name,t=C.get($1),J1=t?t[0]/2+e:A;if(B2<J1||B2>X2-J1||H<(t?t[1]+2:23)||H<23||H>r1-8||t&&!B1(B2,H,t[0],t[1],X2,r1))return;if(!Y2&&m&&p1==="name"&&(H<Math.min(80,r1*0.16)||H>r1-Math.min(95,r1*0.12)))return;let G1=s1?6:m?Q2:4,u1=s1?26:m?t1:25;if(!Y2&&(c.has(l.name)||G.get(l.id)?.some((Z2)=>R1.has(Z2))||b.some(([Z2,N2,L1])=>Math.abs(Z2-B2)<L1+A+G1&&Math.abs(N2-H)<u1)))return;let U1=D[D1];if(!U1)U1=document.createElement("button"),U1.type="button",U1.onpointerdown=I,U1.onclick=(Z2)=>{if((!V||Z2.detail===0)&&U1.dataset.id)_(U1.dataset.id)},D.push(U1),Q.append(U1);if(D1++,U1.hidden)U1.hidden=!1;if(U1.className!==r)U1.className=r;if(U1.textContent!==l.name)U1.textContent=l.name;if(!t){let Z2=[U1.offsetWidth,U1.offsetHeight];if(Z2[0]>0){if(C.set($1,Z2),!B1(B2,H,Z2[0],Z2[1],X2,r1)){U1.hidden=!0,D1--;return}}}let b1=l.title||l.name,f1=l.id||"",F1=p1==="name"?0:-1;if(U1.title!==b1)U1.title=b1;if(U1.dataset.id!==f1)U1.dataset.id=f1;if(U1.tabIndex!==F1)U1.tabIndex=F1;if(U1.style.translate=Math.round(B2)+"px "+Math.round(H)+"px",b.push([B2,H,A]),p1==="name"){if(c.add(l.name),l.id)R1.add(l.id)}}let e1=m1.density!=="none";if(e1&&m1.zones)for(let l of m1.zones)K2(l,"zone");if(e1){let l=k.get(k1),p1=m1.focusPin?.id===k1?m1.focusPin.pt:null,Y2=l&&m1.top?.(k1);K2(l&&p1?{...l,pt:p1}:l&&Y2>l.pt.y-1.3?{...l,pt:l.pt.clone().setY(Y2+1.3)}:l,"name",!0)}if(m1.laser)for(let l of x)K2(l,"laser");if(m1.contours){for(let l of h)if(l.n%m1.interval===0)K2(l,"contour")}let $2=J.get(k1)?.bounds||$.get(k1)?.bounds,T2=$2?(l)=>l.x>$2[0]-4&&l.x<$2[3]+4&&l.z>$2[2]-4&&l.z<$2[5]+4:()=>!1,Q1=P;if(m1.density==="major"){for(let l of f)O.copy(l.pt).project(u),l.distance=O.x**2+O.y**2;Q1=[...j,...f.sort((l,p1)=>l.distance-p1.distance)]}let E1=Math.max(4,Math.min(10,Math.round(X2*r1/60000)+1));if(e1)for(let l of Q1){if(m1.density==="major"&&c.size>=E1)break;if(!l.known||l.id===k1||T2(l.pt)||!l.priority&&(O1>680&&l.rank>4||O1>350&&l.rank>7))continue;K2(l,"name")}if(e1&&m1.density==="major"&&O1<a){let l=O1*1.3,p1=m1.center?.x??0,Y2=m1.center?.z??0,s1=[];for(let B2 of s){if(O1>260&&B2.weight>0.3||Math.abs(B2.pt.x-p1)>l||Math.abs(B2.pt.z-Y2)>l||R1.has(B2.id)||B2.id===k1||T2(B2.pt))continue;if(O.copy(B2.pt).project(u),Math.abs(O.x)>0.92||Math.abs(O.y)>0.92)continue;s1.push([B2.weight+Math.hypot(O.x,O.y*0.8),B2])}s1.sort((B2,H)=>B2[0]-H[0]);let H2=X2<600?5:9,W2=0;for(let[,B2]of s1){if(W2>=H2)break;let H=D1;if(K2(B2.short?{...B2,name:B2.short}:B2,"minor"),D1>H)W2++}}for(let l=D1;l<D.length;l++)if(!D[l].hidden)D[l].hidden=!0}return{render:C1,anchor:M}}import{Controls as w6,MOUSE as R3,Quaternion as Q7,Spherical as Y7,TOUCH as T3,Vector2 as l8,Vector3 as $3,Plane as v6,Ray as x6,MathUtils as g6}from"three";var V7={type:"change"},S0={type:"start"},H7={type:"end"},s3=new x6,B7=new v6,b6=Math.cos(70*g6.DEG2RAD),I8=new $3,z8=2*Math.PI,r2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},R0=0.000001;class j0 extends w6{constructor($,J=null){super($,J);if(this.state=r2.NONE,this.enabled=!0,this.target=new $3,this.cursor=new $3,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:R3.ROTATE,MIDDLE:R3.DOLLY,RIGHT:R3.PAN},this.touches={ONE:T3.ROTATE,TWO:T3.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new $3,this._lastQuaternion=new Q7,this._lastTargetPosition=new $3,this._quat=new Q7().setFromUnitVectors($.up,new $3(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Y7,this._sphericalDelta=new Y7,this._scale=1,this._panOffset=new $3,this._rotateStart=new l8,this._rotateEnd=new l8,this._rotateDelta=new l8,this._panStart=new l8,this._panEnd=new l8,this._panDelta=new l8,this._dollyStart=new l8,this._dollyEnd=new l8,this._dollyDelta=new l8,this._dollyDirection=new $3,this._mouse=new l8,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=y6.bind(this),this._onPointerDown=f6.bind(this),this._onPointerUp=u6.bind(this),this._onContextMenu=o6.bind(this),this._onMouseWheel=m6.bind(this),this._onKeyDown=c6.bind(this),this._onTouchStart=d6.bind(this),this._onTouchMove=l6.bind(this),this._onMouseDown=h6.bind(this),this._onMouseMove=p6.bind(this),this._interceptControlDown=n6.bind(this),this._interceptControlUp=i6.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(V7),this.update(),this.state=r2.NONE}update($=null){let J=this.object.position;if(I8.copy(J).sub(this.target),I8.applyQuaternion(this._quat),this._spherical.setFromVector3(I8),this.autoRotate&&this.state===r2.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let X=this.minAzimuthAngle,N=this.maxAzimuthAngle;if(isFinite(X)&&isFinite(N)){if(X<-Math.PI)X+=z8;else if(X>Math.PI)X-=z8;if(N<-Math.PI)N+=z8;else if(N>Math.PI)N-=z8;if(X<=N)this._spherical.theta=Math.max(X,Math.min(N,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(X+N)/2?Math.max(X,this._spherical.theta):Math.min(N,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let _=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let Q=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),_=Q!=this._spherical.radius}if(I8.setFromSpherical(this._spherical),I8.applyQuaternion(this._quatInverse),J.copy(this.target).add(I8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let Q=null;if(this.object.isPerspectiveCamera){let V=I8.length();Q=this._clampDistance(V*this._scale);let Y=V-Q;this.object.position.addScaledVector(this._dollyDirection,Y),this.object.updateMatrixWorld(),_=!!Y}else if(this.object.isOrthographicCamera){let V=new $3(this._mouse.x,this._mouse.y,0);V.unproject(this.object);let Y=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),_=Y!==this.object.zoom;let W=new $3(this._mouse.x,this._mouse.y,0);W.unproject(this.object),this.object.position.sub(W).add(V),this.object.updateMatrixWorld(),Q=I8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(Q!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(Q).add(this.object.position);else if(s3.origin.copy(this.object.position),s3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(s3.direction))<b6)this.object.lookAt(this.target);else B7.setFromNormalAndCoplanarPoint(this.object.up,this.target),s3.intersectPlane(B7,this.target)}else if(this.object.isOrthographicCamera){let Q=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),Q!==this.object.zoom)this.object.updateProjectionMatrix(),_=!0}if(this._scale=1,this._performCursorZoom=!1,_||this._lastPosition.distanceToSquared(this.object.position)>R0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>R0||this._lastTargetPosition.distanceToSquared(this.target)>R0)return this.dispatchEvent(V7),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return z8/60*this.autoRotateSpeed*$;else return z8/60/60*this.autoRotateSpeed}_getZoomScale($){let J=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*J)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,J){I8.setFromMatrixColumn(J,0),I8.multiplyScalar(-$),this._panOffset.add(I8)}_panUp($,J){if(this.screenSpacePanning===!0)I8.setFromMatrixColumn(J,1);else I8.setFromMatrixColumn(J,0),I8.crossVectors(this.object.up,I8);I8.multiplyScalar($),this._panOffset.add(I8)}_pan($,J){let X=this.domElement;if(this.object.isPerspectiveCamera){let N=this.object.position;I8.copy(N).sub(this.target);let _=I8.length();_*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*_/X.clientHeight,this.object.matrix),this._panUp(2*J*_/X.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/X.clientWidth,this.object.matrix),this._panUp(J*(this.object.top-this.object.bottom)/this.object.zoom/X.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,J){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let X=this.domElement.getBoundingClientRect(),N=$-X.left,_=J-X.top,Q=X.width,V=X.height;this._mouse.x=N/Q*2-1,this._mouse.y=-(_/V)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(z8*this._rotateDelta.x/J.clientHeight),this._rotateUp(z8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let J=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);J=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);J=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);J=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);J=!0;break}if(J)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),N=0.5*($.pageY+J.y);this._rotateStart.set(X,N)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),N=0.5*($.pageY+J.y);this._panStart.set(X,N)}}_handleTouchStartDolly($){let J=this._getSecondPointerPosition($),X=$.pageX-J.x,N=$.pageY-J.y,_=Math.sqrt(X*X+N*N);this._dollyStart.set(0,_)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let X=this._getSecondPointerPosition($),N=0.5*($.pageX+X.x),_=0.5*($.pageY+X.y);this._rotateEnd.set(N,_)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(z8*this._rotateDelta.x/J.clientHeight),this._rotateUp(z8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),N=0.5*($.pageY+J.y);this._panEnd.set(X,N)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let J=this._getSecondPointerPosition($),X=$.pageX-J.x,N=$.pageY-J.y,_=Math.sqrt(X*X+N*N);this._dollyEnd.set(0,_),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let Q=($.pageX+J.x)*0.5,V=($.pageY+J.y)*0.5;this._updateZoomParameters(Q,V)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId){this._pointers.splice(J,1);return}}_isTrackingPointer($){for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId)return!0;return!1}_trackPointer($){let J=this._pointerPositions[$.pointerId];if(J===void 0)J=new l8,this._pointerPositions[$.pointerId]=J;J.set($.pageX,$.pageY)}_getSecondPointerPosition($){let J=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[J]}_customWheelEvent($){let J=$.deltaMode,X={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(J){case 1:X.deltaY*=16;break;case 2:X.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)X.deltaY*=10;return X}}function f6($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function y6($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function u6($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(H7),this.state=r2.NONE;break;case 1:let J=this._pointers[0],X=this._pointerPositions[J];this._onTouchStart({pointerId:J,pageX:X.x,pageY:X.y});break}}function h6($){let J;switch($.button){case 0:J=this.mouseButtons.LEFT;break;case 1:J=this.mouseButtons.MIDDLE;break;case 2:J=this.mouseButtons.RIGHT;break;default:J=-1}switch(J){case R3.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=r2.DOLLY;break;case R3.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=r2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=r2.ROTATE}break;case R3.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=r2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=r2.PAN}break;default:this.state=r2.NONE}if(this.state!==r2.NONE)this.dispatchEvent(S0)}function p6($){switch(this.state){case r2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case r2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case r2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function m6($){if(this.enabled===!1||this.enableZoom===!1||this.state!==r2.NONE)return;$.preventDefault(),this.dispatchEvent(S0),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(H7)}function c6($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function d6($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case T3.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=r2.TOUCH_ROTATE;break;case T3.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=r2.TOUCH_PAN;break;default:this.state=r2.NONE}break;case 2:switch(this.touches.TWO){case T3.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=r2.TOUCH_DOLLY_PAN;break;case T3.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=r2.TOUCH_DOLLY_ROTATE;break;default:this.state=r2.NONE}break;default:this.state=r2.NONE}if(this.state!==r2.NONE)this.dispatchEvent(S0)}function l6($){switch(this._trackPointer($),this.state){case r2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case r2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case r2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case r2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=r2.NONE}}function o6($){if(this.enabled===!1)return;$.preventDefault()}function n6($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function i6($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as z1 from"three";import*as P8 from"three";function N7($,J,X,N,_){let Q=!1,V=null,Y=0,W=new P8.Box3;for(let D of J.models)if(D.signs)W.expandByPoint(new P8.Vector3(...D.bounds.slice(0,3))),W.expandByPoint(new P8.Vector3(...D.bounds.slice(3)));return function(O){let K=J.signTexture;if(!K||V||Q||Date.now()<Y||!O.intersectsBox(W))return;Q=!0,D8(X+K.file+"?v="+J.geometryRevision,{priority:"low"}).then((I)=>{I.anisotropy=8;let B=[],M=[],q=[];for(let G of J.models){let F=G.signs;if(!F)continue;for(let w=0;w<F.length;w+=5){for(let S=0;S<3;S++)B.push(G.origin[S]+F[w+S]/64);M.push(F[w+3]/(16*K.size[0]),F[w+4]/(16*K.size[1]))}}for(let G=0;G<B.length/9;G++){let F=(B1)=>B.slice(G*9+B1*3,G*9+B1*3+3),w=(B1)=>M.slice(G*6+B1*2,G*6+B1*2+2),[S,P,j]=[F(0),F(1),F(2)],[d,f,a]=[w(0),w(1),w(2)],W1=[0,1,2].map((B1)=>P[B1]-S[B1]),s=[0,1,2].map((B1)=>j[B1]-S[B1]),h=[f[0]-d[0],f[1]-d[1]],x=[a[0]-d[0],a[1]-d[1]],C=h[0]*x[1]-h[1]*x[0]||0.000000000001,e=[0,1,2].map((B1)=>(W1[B1]*x[1]-s[B1]*h[1])/C),Y1=[0,1,2].map((B1)=>(s[B1]*h[0]-W1[B1]*x[0])/C),M1=[-(e[1]*Y1[2]-e[2]*Y1[1]),-(e[2]*Y1[0]-e[0]*Y1[2]),-(e[0]*Y1[1]-e[1]*Y1[0])],_1=Math.hypot(...M1)||1;for(let B1=0;B1<3;B1++)q.push(M1[0]/_1,M1[1]/_1,M1[2]/_1)}let L=new P8.BufferGeometry;L.setAttribute("position",new P8.Float32BufferAttribute(B,3)),L.setAttribute("uv",new P8.Float32BufferAttribute(M,2)),L.setAttribute("facing",new P8.Float32BufferAttribute(q,3));let k=new P8.ShaderMaterial({uniforms:{...N,lettering:{value:I}},side:P8.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
          attribute vec3 facing;
          varying vec2 coord; varying vec3 world; varying vec3 side;
          void main(){coord=uv;world=position;side=facing;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
        `,fragmentShader:`
          ${B8}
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
        `});V=new P8.Mesh(L,k),t8(V,()=>{$.add(V),_()})},()=>{Q=!1,Y=Date.now()+5000})}}function W7($,J,X,N,_){let Q=null,V=null,Y=null,W,D=[],O=new Map;function K(M){for(let q of M)N(q)}function I(){clearTimeout(W),Y?.terminate(),Y=null,K(D),D=[]}function B(M){if(M!==null&&Date.now()<(O.get(M)||0))M=null;if(M===V)return;if(I(),V=M,Q)K(Q.meshes),Q=null;if(M===null)return;W=setTimeout(()=>{let q=$[M],L=q.parts,k=0;Y=new Worker("orbit-worker.js");let G=()=>{O.set(M,Date.now()+30000),I(),V=null,_()};function F(){let[w,S]=L[k];Y.postMessage({key:M,url:"art/3d/parts/"+q.file+"-"+w+".bin.gz"+J,roofs:!0,groups:[[{index:M,origin:q.origin,offset:0,count:S,retint:q.retint}]]})}Y.onerror=G,Y.onmessage=({data:w})=>{if(w.error){G();return}if(w.batch){let S=X(w.batch);S.visible=!1,D.push(S)}if(w.done&&++k===L.length){Q={index:M,meshes:D},D=[],Y.terminate(),Y=null;for(let S of Q.meshes)S.visible=!0;_()}else if(w.done)F()},F()},180)}return{update:B,showing:(M)=>Q?.index===M,requested:()=>V,meshes:()=>Q?.meshes||[]}}import*as h8 from"three";var M7={},z0=6,U7=14;function r3(){return 0}function k0($){let J=(X)=>{let N=r3(X)>0;if(N==="FACADES"in $.defines)return;if(N)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};J(H8.tier),_8(J)}function s6($,J){let X=M7[J.includes("tsinghua")?"thu":"pku"]||{},N=new Float32Array($.length*z0*4);for(let[Q,V]of $.entries()){let Y=X[V.id];if(!Y)continue;let W=Q*z0*4,D=Y.ent||[],O=D[0]||[0,0,-1,0],K=D[1]||[0,0,-1,0];N.set([V.bounds[1],Y.fh,Y.g,Y.st],W),N.set([Y.wall[0]/255,Y.wall[1]/255,Y.wall[2]/255,Y.sty+16*(Y.flat||0)],W+4),N.set([Y.w[0],Y.w[1],Y.w[2],Y.w[3]],W+8),N.set([Y.frame[0]/255,Y.frame[1]/255,Y.frame[2]/255,Y.px],W+12),N.set([Y.pz,O[0],O[1],O[2]*8+O[3]],W+16);let I=Y.base?(Y.base[0]>>3<<10|Y.base[1]>>3<<5|Y.base[2]>>3)*4+(Y.bs||1):0;N.set([K[0],K[1],K[2]*8+K[3],I],W+20)}let _=new h8.DataTexture(N,z0,$.length,h8.RGBAFormat,h8.FloatType);return _.needsUpdate=!0,_}function G7($,J){let X={facadeTex:{value:s6($,J)},facadeLevel:{value:r3(H8.tier)}};return _8((N)=>{X.facadeLevel.value=r3(N)}),X}var D7=`
flat varying float fOwner;
void facadeFetch(float owner,float count){fOwner=owner;}`,I7=`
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
  if(facadeLevel<.5 || abs(n.y)>.5 || sw==${U7}.)return f;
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
}`;function _7($,J,X){let _=(M7[X.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!_||!_.ent||r3(H8.tier)===0)return null;let Q=[],V=[],Y=[0.8,0.79,0.76],W=[0.7,0.69,0.66];function D(K,I,B,M,q,L,k){let G=[[K,I,B],[M,I,B],[M,q,B],[K,q,B],[K,I,L],[M,I,L],[M,q,L],[K,q,L]],F=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[w,S,P,j]of F)for(let d of[w,S,P,w,P,j])Q.push(...G[d]),V.push(k[0]*255,k[1]*255,k[2]*255,U7)}for(let[K,I,B,M]of _.ent){let j=function(d,f,a,W1,s,h,x){let C=[K+k*d+q*a,K+k*f+q*a,K+k*f+q*W1,K+k*d+q*W1],e=[I+G*d+L*a,I+G*f+L*a,I+G*f+L*W1,I+G*d+L*W1];D(Math.min(...C),s,Math.min(...e),Math.max(...C),h,Math.max(...e),x)},q=B===0?1:B===1?-1:0,L=B===3?1:B===4?-1:0,k=L,G=-q,F=$.bounds[1],w=M/2+0.7,S=M>3?2.2:1.6,P=Math.min(_.g-0.25,3.05);if(j(-w,w,-0.4,S,F+P-0.22,F+P,Y),M>3)j(-w+0.15,-w+0.4,S-0.35,S-0.1,F,F+P-0.22,W),j(w-0.4,w-0.15,S-0.35,S-0.1,F,F+P-0.22,W);for(let d=0;d<3;d++)j(-w+0.2-d*0.12,w-0.2+d*0.12,-0.3,0.5+(d+1)*0.32,F-0.02,F+0.38-d*0.12,W)}let O=new h8.BufferGeometry;return O.setAttribute("position",new h8.BufferAttribute(new Float32Array(Q),3)),O.setAttribute("tint",new h8.BufferAttribute(new Uint8Array(V),4,!0)),O.setAttribute("owner",new h8.BufferAttribute(new Uint16Array(Q.length/3).fill(J),1)),O.computeBoundingSphere(),O.computeBoundingBox(),O}import*as p8 from"three";function O7($,J){let X=1/0,N=1/0,_=1/0,Q=-1/0,V=-1/0,Y=-1/0;for(let W=0;W<J.length;W+=3){let D=J[W],O=J[W+1],K=J[W+2];if(D<X)X=D;if(D>Q)Q=D;if(O<N)N=O;if(O>V)V=O;if(K<_)_=K;if(K>Y)Y=K}if(!(X<=Q)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new p8.Box3(new p8.Vector3(X,N,_),new p8.Vector3(Q,V,Y)),$.boundingSphere=new p8.Sphere(new p8.Vector3((X+Q)/2,(N+V)/2,(_+Y)/2),Math.hypot(Q-X,V-N,Y-_)/2)}function F7($){let J=1/0,X=1/0,N=1/0,_=-1/0,Q=-1/0,V=-1/0;for(let Y=0;Y<$.length;Y+=3){let W=$[Y],D=$[Y+1],O=$[Y+2];if(W<J)J=W;if(W>_)_=W;if(D<X)X=D;if(D>Q)Q=D;if(O<N)N=O;if(O>V)V=O}return J<=_?new p8.Box3(new p8.Vector3(J,X,N),new p8.Vector3(_,Q,V)):new p8.Box3}import*as J2 from"three";var r6=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],a6=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],t6=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],e6=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class w0 extends Error{}var u3=null;function $4(){if(u3)return u3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};u3=class{constructor(X){this.real=X,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let J=u3.prototype;for(let X of t6)if(X in $)J[X]=function(...N){this.ops.push(1,X,N)};for(let X of r6)if(X in $)J[X]=function(...N){if(this.ops.push(1,X,N),this.mirror[X](...N),X==="save")this.stack.push({...this.state});else if(X==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let X of a6)if(X in $)J[X]=function(...N){return this.real[X](...N)};for(let X of e6)if(X in $)Object.defineProperty(J,X,{get(){return X in this.state?this.state[X]:this.real[X]},set(N){this.state[X]=N,this.ops.push(0,X,N)}});for(let X of Object.getOwnPropertyNames($))if(!(X in J)&&typeof Object.getOwnPropertyDescriptor($,X).value==="function")J[X]=()=>{throw new w0(X)};return u3}var a3=null;function L7($,J,X){let N=$4();if(!a3){let Q=document.createElement("canvas");Q.width=Q.height=1,a3=Q.getContext("2d")}a3.setTransform($.getTransform());let _=new N($);_.mirror=a3;try{J(_,...X)}catch(Q){if(Q instanceof w0)return null;throw Q}return _.ops}function E7($,J,X,N){let _=X;while(_<J.length){let Q=Math.min(J.length,_+1536);for(;_<Q;_+=3)if(J[_]===0)$[J[_+1]]=J[_+2];else $[J[_+1]](...J[_+2]);if(performance.now()>=N)break}return _}function P7($,J,X){$.updateMatrixWorld(!0);let N=new Map;$.traverse((Q)=>{if(Q.isMesh&&Q.geometry?.attributes.position)N.set(Q.geometry,(N.get(Q.geometry)||0)+1)});let _=0;return $.traverse((Q)=>{if(!Q.isMesh||Q.isInstancedMesh||!Q.geometry?.attributes.position)return;let V=Q.matrixWorld.elements,Y=Q.geometry.attributes.position;if(Math.abs(V[1])>0.000001||Math.abs(V[9])>0.000001||Math.abs(V[4])>0.000001||Math.abs(V[6])>0.000001||!(V[5]>0))return;let W=Y,D=!1;for(let O=0;O<Y.count;O++){let K=Y.getX(O),I=Y.getY(O),B=Y.getZ(O),M=V[1]*K+V[5]*I+V[9]*B+V[13];if(M>X+0.12)continue;let q=V[0]*K+V[4]*I+V[8]*B+V[12],L=V[2]*K+V[6]*I+V[10]*B+V[14],k=J(q,L);if(!(M-k>0.1))continue;if(!D){if(N.get(Q.geometry)>1)Q.geometry=Q.geometry.clone(),N.set(Q.geometry,1);W=Q.geometry.attributes.position,D=!0}W.setY(O,I+(k-0.05-M)/V[5]),_++}if(D)W.needsUpdate=!0,Q.geometry.computeBoundingBox(),Q.geometry.computeBoundingSphere()}),_}var K3=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62,phone:{extent:50,low:0.3}},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-4md5p69r.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-yvetaens.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:0.04,phone:{extent:124}},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-n3nmqw6z.js")},{id:"pku-wusi",view:{azimuth:40,tilt:30,extent:135,look:[264.4,632.3],phone:{azimuth:0,tilt:40,extent:215,low:0,look:[262,630]}},campus:"pku",replaces:[],place:"relation/20442151",at:[264.4,632.3],radius:60},{id:"pku-weiming-lake",view:{azimuth:-111,tilt:28,extent:220},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0,extent:36,low:0.32,phone:{extent:36,low:0.08}},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-tn3k17jd.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-58qvfh1b.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:118,tilt:21,extent:44,low:0.18,look:[454.3,136],phone:{azimuth:118,extent:38,low:0.35,look:[454.3,127]}},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-899ny681.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-ta1tkps2.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-wmbs6ta9.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-d5k3kkdr.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-1ap2mcbf.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-trk7frna.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-shq02vnt.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-brrpcmp5.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-6zdewra6.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-9mjk9g41.js")},{id:"pku-sanjiaodi",view:{azimuth:-30,extent:32,phone:{extent:36,low:0.32}},campus:"pku",replaces:[],place:"way/1100981978",at:[30.2,444.6],radius:16,load:()=>import("./sanjiaodi-09a2j9g5.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-zgs7zpba.js")},{id:"pku-jingyuan-lawn",view:{azimuth:40,tilt:34,extent:135,phone:{azimuth:70,tilt:36,extent:150,low:0,look:[-200,180]}},campus:"pku",replaces:[],place:"way/226703004",at:[-163.6,176],radius:60},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-msjsv8x1.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-msjsv8x1.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-msjsv8x1.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-msjsv8x1.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-msjsv8x1.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-msjsv8x1.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-100,tilt:14,low:0.05,phone:{azimuth:-90,tilt:20,extent:80,low:0.3,roof:0},extent:46,front:[228,178],wall:22.5,roof:0.25},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-qj2fcg2h.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-48ajw5b0.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-h4gcytpf.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-k2dwreqa.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-1pq7dsm7.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-c7btsh80.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-c7btsh80.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-c7btsh80.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-c7btsh80.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-hzye09fg.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-hzye09fg.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-ycrjqmte.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-1w7n8ag6.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-6sze5vk3.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-tphtt64r.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-n278y8rs.js")},{id:"pku-nongyuan",view:{azimuth:135,tilt:16,extent:30,low:0.3,front:[212,457],phone:{tilt:22,extent:75,low:0.35}},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-zw1krqz0.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-ybwjtjat.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-hxc4jmg1.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-nek9kkjv.js")},{id:"pku-dorms28",view:{azimuth:90,tilt:16,extent:50,low:0.3,phone:{azimuth:65,tilt:24,extent:66,low:0.28,look:[19.7,542.4]}},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-s7fy2cwr.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-42f7y8za.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-3da0r9g5.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-mf9z8934.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-x97wrnjv.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-jgfw1sgd.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-jgfw1sgd.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-jgfw1sgd.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-canteen",view:{azimuth:90,tilt:18,extent:30,low:0.3,front:[29.2,310.5],phone:{tilt:24,extent:80,low:0.35}},campus:"pku",replaces:[],at:[11.6,307.2],radius:24,clip:{model:"way/446944417",boxes:[[26.7,0,304.8,31,9,317]]},load:()=>import("./yannan-canteen-wbc5j2jn.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-xpmamtyg.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-xpmamtyg.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-xpmamtyg.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-xpmamtyg.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-xpmamtyg.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-xpmamtyg.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-xpmamtyg.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-xpmamtyg.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-xpmamtyg.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-xpmamtyg.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-fkk22q9y.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-fkk22q9y.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-fkk22q9y.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-fkk22q9y.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-fkk22q9y.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-fkk22q9y.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-ngdt8vxq.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-ngdt8vxq.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-ngdt8vxq.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-ngdt8vxq.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-guanghua",view:{azimuth:50,tilt:28,extent:45,low:0.3,front:[281.5,-306.3],look:[288,-311],phone:{extent:100,low:0.1,look:[276,-314]}},campus:"pku",replaces:["way/240825567"],at:[300,-300],radius:60,load:()=>import("./guanghua-aqhekhey.js")},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-t6j4z6r8.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0,look:[1218.5,-866.3],extent:24,low:0,phone:{look:[1218.5,-866.3]}},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-apy5m4xs.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-md8xb5qh.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997],phone:{extent:140,low:0.32}},campus:"thu",replaces:["way/83805067","way/1337329588"],load:()=>import("./xuetang-nm4xz3k8.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-00sfc1mb.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-m7t39nq3.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-v91zzg13.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90,phone:{extent:60,low:0.2}},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-4khx83m5.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-nmm1ptvp.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-0vwdk0fy.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-ftyc85qs.js")},{id:"thu-old-library",view:{azimuth:-35,tilt:14,extent:60,low:0.3,front:[1280,-1274],phone:{tilt:20,extent:80,low:0.25}},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-ww9n62by.js")},{id:"thu-new-xuetang",view:{azimuth:-90,tilt:14,extent:64,low:0.35,front:[1613.5,-926],wall:17,roof:0.3,near:45,phone:{azimuth:-65,tilt:26,extent:160,low:0.12,roof:0}},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-1ae9sces.js")},{id:"thu-xuetang-plaza",campus:"thu",replaces:[],at:[1598.1,-917.5],radius:48,base:"way/158112141",load:()=>import("./xuetang-plaza-39ysxtwk.js")},{id:"thu-music-hall",view:{azimuth:0,front:[1572,-938.5],wall:15.4},campus:"thu",replaces:["way/226671400"],load:()=>import("./xuetang-wing-3z7tjntv.js").then(($)=>({default:$.MUSIC}))},{id:"thu-history-museum",view:{azimuth:0,front:[1597.2,-960.4]},campus:"thu",replaces:["way/226671389"],load:()=>import("./xuetang-wing-3z7tjntv.js").then(($)=>({default:$.MUSEUM}))},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-nfjggs35.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-6wh41rfv.js")},{id:"thu-zijing",view:{azimuth:20,phone:{azimuth:15,tilt:28,extent:140,low:0.35,look:[1515.6,-1935.8]}},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-0ssha69y.js")},{id:"thu-guanchou",view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:0.25,phone:{azimuth:45,extent:58,low:0.2}},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-s1wkv1dt.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-806gxkf1.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-jvkzkq97.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-zt9ht4rn.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-xawa1bkt.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-jsk9g6k1.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-zmbgab43.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-m972eadx.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-0hnxetq7.js")},{id:"thu-qingfenyuan",view:{azimuth:-90,tilt:25,extent:36,low:0.08,front:[1518.6,-1410],wall:15.4,roof:0.25,phone:{extent:85,low:0.25,roof:0}},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-3h0d8mgn.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-5ak6fbgv.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-5ak6fbgv.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-5ak6fbgv.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:-40,tilt:22,extent:75,low:0.3,front:[1650.8,-1015.4],phone:{tilt:26,extent:120,low:0.35}},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-pgseqcv7.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-0py3d3qq.js")},{id:"thu-zijing-field",view:{azimuth:15,tilt:28,extent:150,look:[1640,-1880],phone:{tilt:26,extent:150,low:0.3,look:[1640,-1940]}},campus:"thu",replaces:[],place:"way/32954864",at:[1651.4,-1851.1],radius:60},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-68syjw68.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-4s4yx262.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-t8tjzv6w.js")},{id:"thu-lingling-pavilion",view:{azimuth:0},campus:"thu",replaces:["way/1070554929"],load:()=>import("./lingling-pavilion-7qmqhrs1.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-ptweedbd.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-ptweedbd.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-m1s283yp.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-2gasf9kj.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-hhj9ac5n.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-ge285056.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-g62btzxx.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:0.36,phone:{extent:60,low:0.3}},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-8kssx04p.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-03b28n9y.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-he0dw0h1.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-svanezc4.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-pc2270vg.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-fak2kq4w.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-cjmjn1zy.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-q2ngsq61.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-yynv6r42.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-bkennhha.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-h708spz0.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-kbc3bv9p.js")}],v0=[8000,20000,40000],C7=[[453.4,134.8,7]];function g0($){let J=K3.find((X)=>X.view&&(X.replaces.includes($)||X.place===$||X.clip?.model===$));return J?{tilt:25,...J.view}:null}function A7($={}){let J={...x1,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new J2.Vector3(...T7($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},landmarkFade:$.fade||{value:new J2.Vector2(0,1)},flood:{value:new J2.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)},groundLevel:{value:$.ground??-1e4},planSide:{value:$.planSide??0},fineTo:{value:new J2.Vector4(...$.fine?.to||[1,1,1],$.fine?.width||0.1)}},X={};if($.fine)X.FINE=1;if($.flat)X.FLAT=1;if($.batch)X.BATCH=1;if($.vine)X.VINE=1;if($.lawn)X.LAWN=1;if($.roofTiles)X.ROOF_TILES=1;return new J2.ShaderMaterial({uniforms:J,vertexColors:!0,side:$.side??J2.FrontSide,defines:X,vertexShader:`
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
      ${B8}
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
      }`})}var x0=new WeakMap;function q7($){if(x0.has($))return x0.get($);let J=$.image,X=Math.max(8,Math.min(256,J?.width||0,J?.height||0)),N=()=>[1,1,1,1];try{let _=document.createElement("canvas");_.width=_.height=X;let Q=_.getContext("2d",{willReadFrequently:!0});Q.drawImage(J,0,0,X,X);let V=Q.getImageData(0,0,X,X).data,Y=new Float64Array((X+1)*(X+1)*4);for(let O=0;O<X;O++)for(let K=0;K<X;K++)for(let I=0;I<4;I++){let B=((O+1)*(X+1)+K+1)*4+I;Y[B]=V[(O*X+K)*4+I]/255+Y[B-4]+Y[B-(X+1)*4]-Y[B-(X+1)*4-4]}let W=(O,K,I,B,M)=>{let q=(I-O)*(B-K);for(let L=0;L<4;L++)M[L]+=Y[(B*(X+1)+I)*4+L]-Y[(K*(X+1)+I)*4+L]-Y[(B*(X+1)+O)*4+L]+Y[(K*(X+1)+O)*4+L];return q},D=(O,K)=>{if(K-O>=1)return[[0,X]];let I=O-Math.floor(O),B=I+(K-O),M=Math.floor(I*X),q=Math.max(M+1,Math.ceil(B*X));return q<=X?[[M,q]]:[[M,X],[0,q-X]]};N=(O,K,I,B)=>{let M=[0,0,0,0],q=0;if($.flipY){let L=1-B;B=1-K,K=L}for(let[L,k]of D(O,I))for(let[G,F]of D(K,B))q+=W(L,G,k,F,M);return M.map((L)=>L/Math.max(1,q))}}catch{}return x0.set($,N),N}function J4($,J){let X=[],N=[],_=[],Q=[];$.updateMatrixWorld(!0);let V=new J2.Vector3;return $.traverse((Y)=>{if(!Y.isMesh)return;let W=Y.geometry.index?Y.geometry.toNonIndexed():Y.geometry,D=Y.material.uniforms||{},O=W.attributes.position,K=W.attributes.color,I=W.attributes.uv,B=D.hasMap?.value>0.5?D.map.value:null,M=B?q7(B):null,q=D.tintColor?.value||{x:1,y:1,z:1},L=D.glow?.value||0,k=D.flood?.value;for(let G=0;G+2<O.count;G+=3){let F=[1,1,1,1];if(M&&I){let w=[I.getX(G),I.getX(G+1),I.getX(G+2)],S=[I.getY(G),I.getY(G+1),I.getY(G+2)];F=M(Math.min(...w),Math.min(...S),Math.max(...w)+0.0001,Math.max(...S)+0.0001)}for(let w=G;w<G+3;w++){V.fromBufferAttribute(O,w).applyMatrix4(Y.matrixWorld),X.push(V.x,V.y,V.z);let S=K?K.getX(w):1,P=K?K.getY(w):1,j=K?K.getZ(w):1;N.push(S*q.x*F[0],P*q.y*F[1],j*q.z*F[2]);let d=k?.x>0?k.x*Math.exp(-Math.max(0,V.y-k.y)/k.z)*(0.3*S*q.x*F[0]+0.59*P*q.y*F[1]+0.11*j*q.z*F[2])*1.1:0;_.push(L*(1-F[3])+d),Q.push(J)}}}),{pos:X,col:N,glow:_,slots:Q}}function T7($){let J=typeof $==="string"?parseInt($.slice(1),16):$;return[(J>>16&255)/255,(J>>8&255)/255,(J&255)/255]}function Z4($,J){let X=[],N=0;for(let K of $){let I=K.geometry;if(I.index)I=I.toNonIndexed();if(K.matrix)I=I.clone().applyMatrix4(K.matrix);if(!I.attributes.normal)I.computeVertexNormals();let B=I.attributes.position.array,M=I.attributes.normal.array,q=I.attributes.uv?.array,L=B.length/3;if(K.uv){let[k,G,F,w]=K.uv,S=new Float32Array(L*2);for(let P=0;P<L;P++){let j=q?Math.min(1,Math.max(0,q[2*P])):0.5,d=q?Math.min(1,Math.max(0,q[2*P+1])):0.5;S[2*P]=k+j*F,S[2*P+1]=G+(1-d)*w}q=S}X.push({part:K,p:B,n:M,uv:q,count:L}),N+=L}let _=new Float32Array(N*3),Q=new Float32Array(N*3),V=new Float32Array(N*3),Y=new Float32Array(N*2),W=0;for(let{part:K,p:I,n:B,uv:M,count:q}of X){if(_.set(I,W*3),Q.set(B.length===I.length?B:B.subarray(0,I.length),W*3),K.colors)V.set(K.colors.length>q*3?K.colors.slice(0,q*3):K.colors,W*3);else{let[L,k,G]=T7(K.color??16777215);for(let F=W*3,w=(W+q)*3;F<w;F+=3)V[F]=L,V[F+1]=k,V[F+2]=G}if(M)Y.set(M.length>q*2?M.subarray(0,q*2):M,W*2);W+=q}let D=new J2.BufferGeometry;D.setAttribute("position",new J2.BufferAttribute(_,3)),D.setAttribute("normal",new J2.BufferAttribute(Q,3)),D.setAttribute("color",new J2.BufferAttribute(V,3)),D.setAttribute("uv",new J2.BufferAttribute(Y,2)),D.computeBoundingSphere(),D.computeBoundingBox();let O=new J2.Mesh(D,J);return O.layers.enable(2),O}function K4($){let J=0;return $.traverse((X)=>{if(X.isMesh){let N=X.geometry;J+=(N.index?N.index.count:N.attributes.position.count)/3}}),J}function o8($){$.traverse((J)=>{if(J.geometry)J.geometry.dispose();let X=Array.isArray(J.material)?J.material:J.material?[J.material]:[];for(let N of X){for(let _ of Object.keys(N.uniforms||{}))if(_==="map"&&N.uniforms.map.value)N.uniforms.map.value.dispose();N.dispose()}})}function R7($,J,X,N,_=()=>{}){let Q=0,V=120,Y=()=>{if(!Q)Q=setTimeout(()=>{Q=0,_()},V)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},motion(){},pick(){},top(){return null},dispose(){}};let W=new J2.Group;W.name="landmarks",$.add(W);let D=new J2.Frustum,O=new J2.Matrix4,K=[];for(let H of K3){if(!H.load)continue;let A=J.find((U1)=>U1.campus===H.campus);if(!A)continue;let r=H.replaces.map((U1)=>A.models.find((b1)=>b1.id===U1)).filter(Boolean);if(H.replaces.length&&!r.length)continue;let $1=H.clip&&A.models.find((U1)=>U1.id===H.clip.model);if(H.clip&&!$1)continue;if($1&&!r.length)r.push($1);let t=(U1)=>A.models.find((b1)=>b1.id===U1.base)?.bounds[1]??X(...U1.at),J1=new J2.Box3;if(r.length&&!H.at)for(let U1 of r)J1.expandByPoint(new J2.Vector3(...U1.bounds.slice(0,3))),J1.expandByPoint(new J2.Vector3(...U1.bounds.slice(3)));else{let[U1,b1]=H.at,f1=X(U1,b1),F1=H.radius;J1.set(new J2.Vector3(U1-F1,f1-1,b1-F1),new J2.Vector3(U1+F1,f1+F1*1.5,b1+F1))}let G1=r[0],u1=G1?{origin:G1.origin,bounds:G1.bounds,ground:G1.bounds[1],center:{x:(G1.bounds[0]+G1.bounds[3])/2,z:(G1.bounds[2]+G1.bounds[5])/2},size:{x:G1.bounds[3]-G1.bounds[0],y:G1.bounds[4]-G1.bounds[1],z:G1.bounds[5]-G1.bounds[2]}}:{origin:[H.at[0],t(H),H.at[1]],bounds:J1.min.toArray().concat(J1.max.toArray()),ground:t(H),center:{x:H.at[0],z:H.at[1]},size:{x:H.radius*2,y:H.radius*1.5,z:H.radius*2}};K.push({spec:H,region:A,anchor:u1,box:J1,size:J1.getSize(new J2.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:K.length,baked:null})}let I=Math.max(1,K.length),B=new Uint8Array(I).fill(255),M=new J2.DataTexture(B,I,1,J2.RedFormat,J2.UnsignedByteType);M.needsUpdate=!0;let q=A7({batch:!0,flat:!0,side:J2.DoubleSide,snow:0.8,wet:0.4,hidden:M,hiddenCount:I}),L=new Map,k=!1;function G(H,A){return F(H,A?1:0)}function F(H,A){return S(H,A>=1?255:Math.round(Math.max(0,A)*127))}function w(H,A){return S(H,A<=0?255:A>=1?0:128+Math.round(A*126))}function S(H,A){if(B[H.slot]===A)return!1;return B[H.slot]=A,M.needsUpdate=!0,!0}function P(){for(let H of K)if(H.target==="far"&&H.shown!=="far"&&(H.shown!==null||!H.hidden)&&a(H))C(H,"far")}let j=260,d=new Set,f=0,a=(H)=>{let A=L.get(H.spec.campus);return Boolean(H.baked&&A?.mesh&&!A.dirty&&A.mesh.parent)};function W1(H){let A=d.delete(H);H.fade=null;let r=H.built.get("prev");if(r&&H.shown!=="prev")H.built.delete("prev"),W.remove(r),o8(r),A=!0;for(let[$1,t]of H.built){let J1=$1===H.shown,G1=t.userData.fade?.value;if(t.visible!==J1||G1&&(G1.x!==0||G1.y!==1))A=!0;t.visible=J1,G1?.set(0,1)}return G(H,H.shown!=="far")||A}function s(H){f=0;for(let A of d){let r=A.fade,$1=Math.min(1,F3(r,H,r.duration)/r.duration);if($1>=1){h(A);continue}if(r.voxels){let J1=r.voxels!=="near";for(let[G1,u1]of A.built)if(u1.visible=G1===r.to,G1===r.to)u1.userData.fade?.value.set(...J1?[0,$1]:[1-$1,1]);if(r.to!=="far")G(A,!0);else if(J1)w(A,$1);else F(A,1-$1);continue}let t=r.to==="far"?1-$1:$1;for(let[J1,G1]of A.built){let u1=J1===r.to?!0:J1===r.from?!1:null;if(G1.visible=u1!==null,u1!==null)G1.userData.fade?.value.set(...u1===(r.to!=="far")?[0,t]:[t,1])}if(r.to==="far"||r.from==="far")F(A,t);else G(A,!0)}if(N(),d.size)f=requestAnimationFrame(s)}function h(H){let A=H.fade;if(W1(H),H.clipAfter)H.clipAfter=!1,r1(H);if(A.voxels||A.from!=="far"&&A.from!==null)Y()}function x(H,A){if(H.fade=A,N3()){h(H),N();return}if(d.add(H),!f)f=requestAnimationFrame(s)}function C(H,A){if(H.fade?.to===A)return;if(H.ahead===A)H.ahead=void 0,$2.delete(H);let r=H.fade?H.fade.to:H.shown;if(r===null&&H.hidden&&B[H.slot]===0&&a(H))r="far";let $1=H.fade?W1(H):!1,t=A==="far"?a(H):H.built.has(A),J1=r!==null&&(r==="far"?a(H):H.built.has(r));if(A==="far"&&!t&&J1){if($1)N();return}if(A==="far"&&!t&&r===null&&!H.hidden){if($1)N();return}if(r===null&&t&&e(H,A))return;if(H.shown=A,t)r1(H);if(r===A||!t||!J1){if(W1(H)||$1)N();return}if(x(H,{from:r,to:A,start:performance.now(),duration:j}),A!=="far")Y()}function e(H,A){if(H.hidden&&(H.spec.replaces.length||H.spec.clip))return!1;let r=H.region.architecture,$1=new Set(H.spec.replaces.map((G1)=>r.level(G1))),t=!H.spec.replaces.length||H.spec.clip?"none":$1.size===1?[...$1][0]:null;if(!t){if(H.voxelTries=(H.voxelTries||0)+1,H.voxelTries>4)return!1;for(let G1 of H.spec.replaces)if(r.level(G1)==="near")r.yieldTo(G1);return clearTimeout(H.voxelTimer),H.voxelTimer=setTimeout(()=>{if(H.shown===null&&H.target===A&&!H.fade)C(H,A)},j+80),!0}H.voxelTries=0;let J1=j;if(H.spec.clip)H.clipAfter=!0;else{for(let G1 of H.spec.replaces)r.replace(G1,!0,J1);H.hidden=!0}return H.shown=A,Y(),x(H,{from:null,to:A,start:performance.now(),duration:J1,voxels:t}),!0}function Y1(){k=!1;for(let[H,A]of L){if(!A.dirty)continue;A.dirty=!1;let r=K.filter((F1)=>F1.spec.campus===H&&F1.baked),$1=r.reduce((F1,Z2)=>F1+Z2.baked.slots.length,0),t=new Float32Array($1*3),J1=new Float32Array($1*3),G1=new Float32Array($1),u1=new Float32Array($1),U1=0;for(let F1 of r)t.set(F1.baked.pos,U1*3),J1.set(F1.baked.col,U1*3),G1.set(F1.baked.glow,U1),u1.set(F1.baked.slots,U1),U1+=F1.baked.slots.length;let b1=new J2.BufferGeometry;b1.setAttribute("position",new J2.BufferAttribute(t,3)),b1.setAttribute("color",new J2.BufferAttribute(J1,3)),b1.setAttribute("glowAmount",new J2.BufferAttribute(G1,1)),b1.setAttribute("slot",new J2.BufferAttribute(u1,1)),b1.setAttribute("normal",new J2.BufferAttribute(new Float32Array($1*3),3)),b1.setAttribute("uv",new J2.BufferAttribute(new Float32Array($1*2),2));let f1=new J2.Box3;for(let F1 of r)f1.union(F1.baked.box);if(b1.boundingBox=f1,b1.boundingSphere=f1.isEmpty()?new J2.Sphere:f1.getBoundingSphere(new J2.Sphere),A.mesh)A.mesh.geometry.dispose(),A.mesh.geometry=b1;else{A.mesh=new J2.Mesh(b1,q),A.mesh.renderOrder=e8,A.mesh.layers.enable(2),A.mesh.userData.batch=H,A.mesh.frustumCulled=!0;let F1=A.mesh;t8(F1,()=>{W.add(F1),P(),Y(),N()})}}P(),Y(),N()}function M1(H,A){let r=J4(A,H.slot);return r.box=F7(r.pos),r.textureSize=u2().textureSize,o8(A),r}function _1(H,A){H.baked=A?M1(H,A):H.prebaked,H.prebaked=null;let r=L.get(H.spec.campus)||{mesh:null,dirty:!1};if(L.set(H.spec.campus,r),r.dirty=!0,!k)k=!0,setTimeout(Y1,120)}function B1(H,A,r=!1){let t=u2().textureSize,J1=[];return J1.fade={value:new J2.Vector2(0,1)},{THREE:J2,detail:A,budget:v0[A],anchor:H.anchor,ground:X,textureSize:t,paints:J1,material:(G1)=>A7({fade:J1.fade,ground:H.anchor.ground,planSide:Math.min(H.anchor.size.x,H.anchor.size.z),...H.spec.floodlit?{flood:{strength:H.spec.floodlit,base:H.anchor.ground,reach:H.spec.floodReach}}:{},...G1}),merge:Z4,dispose:o8,canvas(G1,u1,U1){let b1=Math.min(1,t/Math.max(G1,u1)),f1=document.createElement("canvas");f1.width=Math.max(1,Math.round(G1*b1)),f1.height=Math.max(1,Math.round(u1*b1));let F1=f1.getContext("2d",{willReadFrequently:!0});F1.scale(b1,b1);for(let N2 of[U1].flat())J1.push({c:F1,draw:N2,args:[G1,u1]});let Z2=new J2.CanvasTexture(f1);return J1.textures=[...J1.textures||[],Z2],Z2.flipY=!1,Z2.anisotropy=4,Z2.wrapS=Z2.wrapT=J2.RepeatWrapping,Z2}}}let C1=null;function u(H,A,r=!1){let $1=r?"far":A,t=u2().textureSize,J1=H.prebuilt.get($1);if(J1){if(H.prebuilt.delete($1),J1.textureSize===t)return J1.object;o8(J1.object)}if(C1)return null;try{let G1=B1(H,A,r),u1=H.module.build(G1);if(H.module.footing!==!1)P7(u1,X,H.anchor.ground);u1.userData.fade=G1.paints.fade;let U1=K4(u1);if(U1>v0[A])console.warn("Landmark",H.spec.id,"detail",A,"uses",U1,"triangles (budget",v0[A]+")");let b1=[...G1.paints];if(r)for(let f1 of G1.paints.textures||[])b1.push(()=>q7(f1));if(!b1.length)return u1;return C1={entry:H,key:$1,object:u1,steps:b1,textures:G1.paints.textures||[],textureSize:t,bake:r},null}catch(G1){return console.error("Landmark",H.spec.id,G1),H.failed=Date.now()+60000,null}}function V1(H=8){let A=C1,r=performance.now(),$1=r+H;try{do{if(A.ops){if(A.at=E7(A.ops.c,A.ops.list,A.at,$1),A.at<A.ops.list.length)break;A.ops=null;continue}if(performance.now()>Math.max(r+3,$1-5))break;let t=A.steps.shift();if(typeof t==="function"){t();continue}let J1=L7(t.c,t.draw,t.args);if(J1)A.ops={c:t.c,list:J1},A.at=0;else t.draw(t.c,...t.args)}while((A.steps.length||A.ops)&&performance.now()<$1)}catch(t){return console.error("Landmark",A.entry.spec.id,t),A.entry.failed=Date.now()+60000,C1=null,o8(A.object),!0}if(A.steps.length||A.ops)return!1;for(let t of A.textures)t.needsUpdate=!0;return C1=null,A.entry.prebuilt.set(A.key,{object:A.object,textureSize:A.textureSize}),!0}let O1=(H)=>H.prebaked?.textureSize===u2().textureSize,k1=(H,A,r)=>{let $1=u2().textureSize;if(r)return H.baked?.textureSize===$1;return(H.pending.get(A)||H.built.get(A))?.userData.textureSize===$1};function m1(H,A,r){let $1=r?"far":A;if(H.target=$1,H.shown===$1&&k1(H,A,r))return;if(r){if(!k1(H,0,!0))if(O1(H))_1(H,null);else{let t=u(H,0,!0);if(!t)return;_1(H,t)}C(H,"far")}else if(!k1(H,A,!1)){let t=u(H,A);if(!t)return;if(X2(H,A,t),H.shown===null&&!H.baked)return;if(H.shown===null)C(H,"far")}else if(H.built.has(A))C(H,A);r1(H)}function X2(H,A,r,$1=!1){r.userData.textureSize=u2().textureSize,r.name=H.spec.id,r.traverse((t)=>{if(t.isMesh){if(!t.userData.noShadow)t.layers.enable(2);if(t.userData.landmark=H,!t.material.transparent)t.renderOrder=e8}}),H.pending.set(A,r),t8(r,()=>{if(H.pending.get(A)!==r){o8(r);return}H.pending.delete(A);let t=H.built.get(A);if(t&&H.target!==A&&(H.shown===A||H.fade?.from===A||H.fade?.to===A)){o8(r);return}if(t){if(H.fade)W1(H);if(H.shown===A&&H.target===A){let J1=H.built.get("prev");if(J1)W.remove(J1),o8(J1);H.built.set("prev",t),H.shown="prev"}else W.remove(t),o8(t)}if(H.built.set(A,r),r.visible=!1,W.add(r),$1&&H.target!==A){H.ahead=A,$2.add(H);return}if(H.target===A){if(t&&H.shown===A)H.shown=null;C(H,A),r1(H)}Y(),N()})}function r1(H){if(H.hidden||H.shown===null||H.clipAfter)return;H.hidden=!0;for(let A of H.spec.replaces)H.region.architecture.replace(A,!0);if(H.spec.clip){let A=H.anchor.ground;H.clipBoxes??=H.spec.clip.boxes.map(([r,$1,t,J1,G1,u1])=>[r,$1+A,t,J1,G1+A,u1]),H.region.architecture.clip(H.spec.clip.model,H.clipBoxes,!0)}Y()}let m=new Map,b=0,c=!1,R1=0,D1=250,a1=new J2.Matrix4,Q2=0,t1=()=>c&&performance.now()-R1<D1,K2=globalThis.requestIdleCallback?(H)=>requestIdleCallback(H,{timeout:250}):(H)=>setTimeout(H,30);function e1(H){if(b=0,C1){let r=!t1()&&H?.timeRemaining?Math.min(40,Math.max(8,H.timeRemaining())):8;if(V1(r)){if(H2)W2(...H2)}if(!b&&(C1||m.size||!T2))b=K2(e1);return}let A=null;for(let[r,$1]of m)if(!A||$1.priority>A[1].priority)A=[r,$1];if(!A){if(t1()){b=setTimeout(e1,Math.max(40,D1-(performance.now()-R1)));return}if(p1())b=K2(e1);return}if(t1()&&!A[0].prebuilt.has(A[1].far?"far":A[1].detail)&&!k1(A[0],A[1].detail,A[1].far)&&!(A[1].far&&O1(A[0]))){b=setTimeout(e1,Math.max(40,D1-(performance.now()-R1)));return}if(m.delete(A[0]),m1(A[0],A[1].detail,A[1].far),m.size||C1||!T2)b=K2(e1)}let $2=new Set,T2=!1,Q1=!1,E1=new J2.Ray,l=new J2.Vector3;function p1(){if(T2||!H2||C1)return!1;let H=u2(),A=H.textureSize,r=H.landmarkAhead??0,$1=Math.min(H.landmarkDetail,1),t=H2[0];E1.origin.setFromMatrixPosition(t.matrixWorld),t.getWorldDirection(E1.direction);let J1=K.filter((F1)=>!(Date.now()<F1.failed)&&!F1.loading).map((F1)=>[Math.sqrt(E1.distanceSqToPoint(F1.box.getCenter(l))),F1]),G1=J1.sort((F1,Z2)=>F1[0]-Z2[0]).map((F1)=>F1[1]),u1=J1.map(([F1,Z2])=>[F1/Math.max(Z2.size,1),Z2]).sort((F1,Z2)=>F1[0]-Z2[0]).slice(0,r).map((F1)=>F1[1]);if($2.size>r){let F1=null,Z2=-1;for(let N2 of $2){let L1=N2.ahead;if(u1.includes(N2)||N2.target===L1||N2.shown===L1||N2.fade?.to===L1||N2.fade?.from===L1)continue;let N1=E1.distanceSqToPoint(N2.box.getCenter(l));if(N1>Z2)Z2=N1,F1=N2}if(F1){let N2=F1.built.get(F1.ahead);if(N2)W.remove(N2),o8(N2),F1.built.delete(F1.ahead);F1.ahead=void 0,$2.delete(F1)}}let U1=G1.find((F1)=>F1.baked?.textureSize!==A&&F1.prebaked?.textureSize!==A),b1=u1.find((F1)=>!F1.built.has($1)&&!F1.pending.has($1));Q1=!Q1;let f1=b1&&(Q1||!U1)?b1:U1;if(f1){if(!f1.module)return f1.loading=!0,f1.spec.load().then((F1)=>{if(f1.module=F1.default,f1.loading=!1,!b)b=K2(e1)}).catch((F1)=>{f1.loading=!1,f1.failed=Date.now()+30000,console.warn("Landmark module",f1.spec.id,F1)}),!0;if(f1===U1){let F1=u(f1,0,!0);if(F1)f1.prebaked=M1(f1,F1)}else{let F1=u(f1,$1);if(F1)X2(f1,$1,F1,!0)}return!0}return T2=!0,!1}function Y2(H,A,r,$1){if(k1(H,A,r)||r&&O1(H)){m.delete(H),m1(H,A,r);return}if(H.shown===null&&H.hidden&&!H.fade){let t=[...H.built.keys()].filter((G1)=>G1!=="prev").sort((G1,u1)=>Math.abs(G1-A)-Math.abs(u1-A)),J1=r&&a(H)?"far":t.length?t[0]:a(H)?"far":null;if(J1!==null)H.target=J1,C(H,J1)}if(m.set(H,{detail:A,far:r,priority:$1}),!b)b=K2(e1)}function s1(H){if(H.shown===null)return;H.target=null;let A=d.delete(H);H.fade=null;for(let r of H.built.values())A||=r.visible,r.visible=!1,r.userData.fade?.value.set(0,1);if(H.baked)A=G(H,!1)||A;if(H.shown=null,A)N()}let H2=null;function W2(H,A,r){if(H2=[H,A,r],!a1.equals(H.matrixWorld)||H.zoom!==Q2)a1.copy(H.matrixWorld),Q2=H.zoom,R1=performance.now(),T2=!1;O.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),D.setFromProjectionMatrix(O);let $1=u2();for(let t of K){if(!D.intersectsBox(t.box)){m.delete(t),s1(t);continue}let J1=t.size*A.clientHeight/r,G1=t.target??t.shown,u1=G1!==null&&G1!=="far",U1=J1<=(u1?138.5:140),b1=Math.min($1.landmarkDetail,J1>(G1===2?515:520)?2:J1>(u1?138.5:140)?1:0);if(t.module){Y2(t,b1,U1,J1);continue}if(t.loading||Date.now()<t.failed)continue;t.loading=!0,t.spec.load().then((f1)=>{if(t.module=f1.default,t.loading=!1,H2)W2(...H2)}).catch((f1)=>{t.loading=!1,t.failed=Date.now()+30000,console.warn("Landmark module",t.spec.id,f1)})}if(!b&&!T2)b=K2(e1)}_8(()=>{let H=u2();T2=!1;for(let A of K){for(let[r,$1]of A.built)if(r>H.landmarkDetail){if(W.remove($1),o8($1),A.built.delete(r),A.shown===r)A.shown=null}for(let r of A.pending.keys())if(r>H.landmarkDetail)A.pending.delete(r)}if(H2)W2(...H2)});let B2=new WeakMap;return{update:W2,motion(H){if(c=H,!H&&!b&&(m.size||C1||!T2))b=K2(e1)},bakes(){let H=0,A=new Set,r=[];for(let $1 of $2){let t=H;$1.built.get($1.ahead)?.traverse((J1)=>{if(!J1.isMesh)return;if(!A.has(J1.geometry)){A.add(J1.geometry);for(let u1 of Object.values(J1.geometry.attributes))H+=u1.array.byteLength;H+=J1.geometry.index?.array.byteLength||0}let G1=J1.material.uniforms?.map?.value;if(G1?.image&&!A.has(G1))A.add(G1),H+=G1.image.width*G1.image.height*4}),r.push($1.spec.id+":"+((H-t)/1e6).toFixed(1))}return{done:T2,ahead:$2.size,aheadMB:+(H/1e6).toFixed(1),list:r.join(" "),prebaked:K.filter(($1)=>$1.prebaked).length,baked:K.filter(($1)=>$1.baked).length,total:K.length,queued:m.size,painting:Boolean(C1)}},state(){let H=H2;if(!H)return[];return K.filter((A)=>D.intersectsBox(A.box)).map((A)=>({id:A.spec.id,shown:A.shown,pixels:Math.round(A.size*H[1].clientHeight/H[2]),queued:m.has(A),built:[...A.built.keys()],painting:C1?.entry===A,hidden:A.hidden,batch:B[A.slot],fade:A.fade&&[A.fade.from,A.fade.to,A.fade.voxels||""].join(">"),levels:A.spec.replaces.map((r)=>A.region.architecture.level?.(r)).join(","),target:A.target,prebaked:Boolean(A.prebaked)}))},top(H){let A=K.find(($1)=>$1.spec.place===H||$1.spec.replaces.includes(H)||$1.spec.clip?.model===H),r=A&&[...A.built.values()].find(($1)=>$1.visible);if(!r)return null;if(!B2.has(r))B2.set(r,new J2.Box3().setFromObject(r).max.y);return B2.get(r)},pick(H){let A=H.intersectObjects(W.children.filter((r)=>r.visible),!0);for(let r of A){let $1=r.object.userData.landmark;if(r.object.userData.batch){if($1=K[r.object.geometry.attributes.slot.getX(r.face.a)],!$1||B[$1.slot])continue}if(!$1)continue;let t=$1.spec.place||$1.spec.replaces[0]||$1.spec.clip?.model;if(t)return{id:t,distance:r.distance}}},group:W}}import*as D2 from"three";var S7=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1204.5,-844],[1208.2,-705.8],[1209.8,-488.2],[1210,-850],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1237.5,-845],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];var b0=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],S3=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],j7=800,t3=e8+0.25,z7=globalThis.requestIdleCallback?($)=>requestIdleCallback($,{timeout:200}):($)=>setTimeout($,16),k8={...x1,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1},treeShadowSpan:{value:320},treeForce:{value:-1}},e3=1.3,k7=Math.log(1.15),f0=`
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
    float cards=treeForce<0.?1.-smoothstep(c,c*${e3},span):treeForce;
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
${B8}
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
}`;async function Q4($){let J=await n2("art/3d/"+$,{read:"blob"});return new Response(J.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function Y4($,J,X){let N=J.templates[X],Q=N.vertexCount,V=N.vertexOffset*16,Y=new DataView($),W=new Float32Array(Q*3),D=new Int8Array(Q*3),O=new Uint16Array(Q*2),K=new Uint8Array(Q),I=new Uint8Array(Q),B=new Uint8Array(Q);for(let q=0;q<Q;q++){let L=V+q*16;for(let k=0;k<3;k++)W[3*q+k]=Y.getInt16(L+2*k,!0)/64,D[3*q+k]=Y.getInt8(L+6+k);K[q]=Y.getUint8(L+9),O[2*q]=Y.getUint16(L+10,!0),O[2*q+1]=Y.getUint16(L+12,!0),I[q]=Y.getUint8(L+14),B[q]=Y.getUint8(L+15)}let M=new D2.BufferGeometry;return M.setAttribute("position",new D2.BufferAttribute(W,3)),M.setAttribute("normal",new D2.BufferAttribute(D,3,!0)),M.setAttribute("uv",new D2.BufferAttribute(O,2,!0)),M.setAttribute("kind",new D2.BufferAttribute(K,1)),M.setAttribute("drop",new D2.BufferAttribute(I,1)),M.setAttribute("ao",new D2.BufferAttribute(B,1)),M.setIndex(new D2.BufferAttribute(new Uint16Array($,J.vertexBytes+N.indexOffset*2,N.indexCount),1)),M}function V4($){let J=$.attributes.kind.array,X=$.attributes.position.array,N=$.index.array,_=[],Q=[];for(let B=0;B<J.length;B++)if(J[B]===2)Q.push(B);for(let B=0;B<N.length;B+=3)if(J[N[B]]===4)_.push(N[B],N[B+1],N[B+2]);if(Q.length<8)return null;let V=0,Y=0,W=Q[0],D=Q[0];for(let B of Q){if(V+=X[B*3],Y+=X[B*3+2],X[B*3+1]>X[W*3+1])W=B;if(X[B*3+1]<X[D*3+1])D=B}V/=Q.length,Y/=Q.length;let O=[,,,,,,].fill(-1),K=[,,,,,,].fill(-1);for(let B of Q){if(B===W||B===D)continue;let M=X[B*3]-V,q=X[B*3+2]-Y,L=M*M+q*q,k=Math.floor((Math.atan2(q,M)/Math.PI+1)*3)%6;if(L>K[k])K[k]=L,O[k]=B}let I=O.filter((B)=>B>=0);if(I.length<3)return null;for(let B=0;B<I.length;B++){let M=I[B],q=I[(B+1)%I.length];_.push(W,M,q,D,q,M)}return _}function B4($,J,X){let Q=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],V=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],Y=[150,170,230,230,170,150],W=[0.5,0.75,0.5,0.6666666666666666],D=[],O=[],K=[],I=[],B=[],M=[],q=[],L=[];for(let F of $){let w=0,S=Math.abs(Math.sin(F[0][0]*12.9898+F[0][1]*78.233)*43758.5453)%1;for(let P=0;P<F.length;P++){let[j,d]=F[P],[f,a]=F[Math.max(0,P-1)],[W1,s]=F[Math.min(F.length-1,P+1)],h=W1-f,x=s-a,C=Math.hypot(h,x)||1;if(h/=C,x/=C,P)w+=Math.hypot(j-f,d-a);let e=x,Y1=-h,M1=J(j,d),_1=W[0]+(W[1]-W[0])*Math.abs(w/4%2-1),B1=D.length/3;if(Q.forEach(([C1,u],V1)=>{D.push(j+e*C1,M1+u,d+Y1*C1),O.push(Math.round(e*V[V1][0]*127),Math.round(V[V1][1]*127),Math.round(Y1*V[V1][0]*127)),K.push(Math.round(_1*65535),Math.round((W[2]+(W[3]-W[2])*V1/5)*65535)),I.push(2),B.push(0),M.push(Y[V1]),q.push(6,S,1)}),P)for(let C1=0;C1<5;C1++){let u=B1-6+C1,V1=B1+C1;L.push(u,V1,u+1,u+1,V1,V1+1)}}}let k=new D2.BufferGeometry;k.setAttribute("position",new D2.BufferAttribute(new Float32Array(D),3)),k.setAttribute("normal",new D2.BufferAttribute(new Int8Array(O),3,!0)),k.setAttribute("uv",new D2.BufferAttribute(new Uint16Array(K),2,!0)),k.setAttribute("kind",new D2.BufferAttribute(new Uint8Array(I),1)),k.setAttribute("drop",new D2.BufferAttribute(new Uint8Array(B),1)),k.setAttribute("ao",new D2.BufferAttribute(new Uint8Array(M),1)),k.setAttribute("treeInfo",new D2.BufferAttribute(new Float32Array(q),3)),k.setIndex(new D2.BufferAttribute(new Uint32Array(L),1)),k.computeBoundingSphere();let G=new D2.Mesh(k,X);return G.renderOrder=t3,G.layers.enable(3),G}function u0($,J,X,N,_,Q,V=new Set,Y=[]){let W=new D2.Group;$.add(W);let D=new Set(S7.map(([Q1,E1])=>Q1+","+E1)),O=(Q1)=>C7.some(([E1,l,p1])=>(Q1[1]-E1)**2+(Q1[2]-l)**2<p1*p1),K=[],I=[];J.forEach((Q1,E1)=>{if(!D.has(Q1[1]+","+Q1[2])&&!O(Q1)&&!V.has(Q1))K.push(Q1),I.push(Number(_[E1])||0)});let B=new Uint8Array(K.length),M=new Uint8Array(K.length),q=new D2.ShaderMaterial({uniforms:k8,vertexShader:f0,fragmentShader:y0,side:D2.DoubleSide,defines:{INSTANCED:1,TREE_EQUAL:1},depthFunc:D2.EqualDepth,depthWrite:!1}),L=new D2.ShaderMaterial({uniforms:k8,vertexShader:f0,fragmentShader:y0,side:D2.DoubleSide,defines:{INSTANCED:1,TREE_PREPASS:1},colorWrite:!1}),k=new D2.ShaderMaterial({uniforms:k8,vertexShader:f0,fragmentShader:y0,side:D2.DoubleSide}),G=new D2.Object3D,F=new Map,w=new Map,S=!1,P,j=S3[u2().treeDetail]||S3[2],d=[],f=!1,a=null,W1=0,s=null,h=!1,x=()=>!u2().treeDetail;k8.treeClumps.value=x()?0:1;let C=new Set,e=0,Y1=0,M1=0,_1=0,B1=new Map,C1=new Float32Array(K.length),u=(Q1)=>Math.abs(Math.round(Q1[1]*7+Q1[2]*13))%2,V1=(Q1)=>Math.abs(Math.sin(Q1[1]*12.9898+Q1[2]*78.233)*43758.5453)%1,O1=(Q1)=>{let[,E1,l,p1]=Q1;return G.position.set(E1,N(E1,l),l),G.rotation.set(0,Math.abs(E1*19+l*37)%6.28,0),G.scale.setScalar(p1),G.updateMatrix(),G.matrix};function k1(Q1){let E1=I[Q1];return E1===1?5:E1===2?7:E1===3?4:E1===4?2:E1===5?9:0}let m1=b8.then(()=>Promise.all([Q4("trees-species.bin.gz"),n2("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((Q1)=>Q1.ok?Q1.json():null).catch(()=>null),j8(()=>D8("art/3d/tree-atlas.webp")),a8()])).then((Q1)=>Y3(()=>Q1)).then(([Q1,E1,l,p1])=>{p1.flipY=!1,p1.anisotropy=4,p1.generateMipmaps=!0,p1.minFilter=D2.LinearMipmapLinearFilter,k8.treeAtlas.value=p1,k8.treeBark.value=E1.barkCells.map(($1)=>new D2.Vector4(...$1));let Y2=new Map;J.forEach(($1,t)=>Y2.set($1,t)),K.forEach(($1,t)=>{let J1=l?.species?.[Y2.get($1)];B[t]=J1===void 0?k1(t):parseInt(J1,36),M[t]=l?.paint?.[Y2.get($1)]==="1"?16:0;let G1=l?.scale?.[Y2.get($1)];if(G1)K[t]=[$1[0],$1[1],$1[2],G1]});let s1=K.map(($1)=>$1[3]).sort(($1,t)=>$1-t),H2=s1[s1.length>>1]||1;K.forEach(($1,t)=>{let J1=Math.abs(Math.sin($1[1]*39.3468+$1[2]*11.135)*24634.6345)%1;C1[t]=Math.min(1.1,Math.max(0.93,Math.sqrt($1[3]/H2)))*(0.97+0.15*J1)});let W2=new Map,B2=($1)=>{if(!W2.has($1))W2.set($1,Y4(Q1,E1,$1));return W2.get($1)},H=($1,t)=>{let J1=0,G1=0,u1=0,U1=$1.map((v)=>{let p=B2(b0[B[v]]+(t?"-farlow-":"-far-")+u(K[v]));return J1+=p.attributes.position.count,G1+=p.index.count,p.userData.coarse??=V4(p)||Array.from(p.index.array),u1+=p.userData.coarse.length,p}),b1=new Float32Array(J1*3),f1=new Int8Array(J1*3),F1=new Uint16Array(J1*2),Z2=new Uint8Array(J1),N2=new Uint8Array(J1),L1=new Uint8Array(J1),N1=new Float32Array(J1*3),M2=new Uint32Array(G1),x2=new Uint32Array(u1),t2=new Map,d2=0,K8=0,E=0;$1.forEach((v,p)=>{let H1=U1[p],q1=H1.attributes.position.count,n=O1(K[v]).elements,K1=H1.attributes.position.array,w1=H1.attributes.normal.array,l1=B[v],j1=V1(K[v]);for(let T1=0,c1=3*d2;T1<q1;T1++,c1+=3){let P1=K1[3*T1],V2=K1[3*T1+1],F2=K1[3*T1+2];b1[c1]=n[0]*P1+n[4]*V2+n[8]*F2+n[12],b1[c1+1]=n[1]*P1+n[5]*V2+n[9]*F2+n[13],b1[c1+2]=n[2]*P1+n[6]*V2+n[10]*F2+n[14];let E2=w1[3*T1],I2=w1[3*T1+1],j2=w1[3*T1+2],L2=n[0]*E2+n[4]*I2+n[8]*j2,P2=n[1]*E2+n[5]*I2+n[9]*j2,_2=n[2]*E2+n[6]*I2+n[10]*j2,l2=127/(Math.hypot(L2,P2,_2)||1);f1[c1]=Math.round(L2*l2),f1[c1+1]=Math.round(P2*l2),f1[c1+2]=Math.round(_2*l2),N1[c1]=l1,N1[c1+1]=j1,N1[c1+2]=1}F1.set(H1.attributes.uv.array,d2*2),Z2.set(H1.attributes.kind.array,d2),N2.set(H1.attributes.drop.array,d2),L1.set(H1.attributes.ao.array,d2);for(let T1=0;T1<H1.index.count;T1++)M2[K8+T1]=H1.index.array[T1]+d2;for(let T1 of H1.userData.coarse)x2[E++]=T1+d2;t2.set(v,{start:d2,count:q1,template:H1}),d2+=q1,K8+=H1.index.count});let R=new D2.BufferGeometry;R.setAttribute("position",new D2.BufferAttribute(b1,3)),R.setAttribute("normal",new D2.BufferAttribute(f1,3,!0)),R.setAttribute("uv",new D2.BufferAttribute(F1,2,!0)),R.setAttribute("kind",new D2.BufferAttribute(Z2,1)),R.setAttribute("drop",new D2.BufferAttribute(N2,1)),R.setAttribute("ao",new D2.BufferAttribute(L1,1)),R.setAttribute("treeInfo",new D2.BufferAttribute(N1,3)),R.setIndex(new D2.BufferAttribute(M2,1));let g=new D2.Mesh(R,k);g.renderOrder=t3,g.layers.enable(3),g.userData.full=R.index,g.userData.coarse=new D2.BufferAttribute(x2,1),R.computeBoundingSphere();for(let v of t2.values())v.mesh=g;return{mesh:g,refs:t2}},A=()=>{let $1=new Map;return K.forEach((t,J1)=>{let G1=[Math.floor(t[1]/j7),Math.floor(t[2]/j7)].join("/");if(!$1.has(G1))$1.set(G1,[]);$1.get(G1).push(J1)}),[...$1.values()]},r=($1,t)=>{for(let J1 of d)W.remove(J1),J1.geometry.dispose();d=[],F.clear(),f=t,a=null;for(let{mesh:J1,refs:G1}of $1){if(h)J1.geometry.setIndex(J1.userData.coarse);W.add(J1),d.push(J1);for(let[u1,U1]of G1)F.set(u1,U1)}for(let J1 of m)X2(J1,!1);for(let J1 of C)if(B1.has(J1))a1(J1,B1.get(J1));else X2(J1,!1)};if(s=($1,t=!1)=>{let J1=++W1,G1=A();if(!t){r(G1.map((b1)=>H(b1,$1)),$1);return}let u1=[];a=$1;let U1=()=>{if(J1!==W1){for(let b1 of u1)b1.mesh.geometry.dispose();return}if(u1.push(H(G1[u1.length],$1)),u1.length<G1.length){z7(U1);return}r(u1,$1),X()};z7(U1)},s(x()),Y.length)W.add(B4(Y,N,k));for(let $1 of b0)for(let t of[0,1]){let J1=$1+"-near-"+t,G1=B2(J1).clone();G1.setAttribute("treeInfo",new D2.InstancedBufferAttribute(new Float32Array(Math.max(3*S3[2].count,j.count)*3),3));let u1=new D2.InstancedMesh(G1,q,Math.max(3*S3[2].count,j.count));u1.renderOrder=t3,u1.layers.enable(3),u1.count=0,u1.frustumCulled=!1;let U1=new D2.InstancedMesh(G1,L,u1.instanceMatrix.count);U1.instanceMatrix=u1.instanceMatrix,U1.renderOrder=t3-0.01,U1.layers.enable(3),U1.count=0,U1.visible=!1,U1.frustumCulled=!1,u1.userData.pre=U1,W.add(U1,u1),w.set(J1,u1)}if(S=!0,X(),Q?.(),r1)c(r1);if(P)Q2(...P)}).catch((Q1)=>console.warn("Trees",Q1));function X2(Q1,E1){let{mesh:l,start:p1,count:Y2}=F.get(Q1),s1=l.geometry.attributes.kind,H2=F.get(Q1).kinds??=s1.array.slice(p1,p1+Y2);if(E1)s1.array.set(H2,p1);else s1.array.fill(9,p1,p1+Y2);s1.addUpdateRange(p1,Y2),s1.needsUpdate=!0}let r1=null,m=new Set,b=(Q1)=>{let E1=Q1[1]-r1.x,l=Q1[2]-r1.z,p1=E1*r1.dx+l*r1.dz;return p1>-(r1.back??r1.r)&&p1<Math.max(r1.length,r1.tan?10*Q1[3]/r1.tan+3.4*Q1[3]:0)&&Math.abs(E1*r1.dz-l*r1.dx)<r1.r+3.4*Q1[3]};function c(Q1){if(r1=Q1,!S)return;for(let E1 of m)if(!C.has(E1))X2(E1,!0);if(m=new Set,r1)K.forEach((E1,l)=>{if(b(E1)){if(m.add(l),!C.has(l))X2(l,!1)}});if(e=0,P)Q2(...P);X()}let R1=(Q1)=>Math.max(1,Math.round(j.span*C1[Q1])),D1=1.24;function a1(Q1,E1){let{mesh:l,start:p1,count:Y2}=F.get(Q1),s1=l.geometry.attributes.treeInfo,H2=E1?-E1:1;for(let W2=p1;W2<p1+Y2;W2++)s1.array[3*W2+2]=H2;s1.addUpdateRange(3*p1,3*Y2),s1.needsUpdate=!0}function Q2(Q1,E1,l=P?.[2]){if(P=[Q1.clone(),E1,l],!S)return;let{flat:p1,radius:Y2}=j,s1=l?Math.sin(l.azimuth):0,H2=l?Math.cos(l.azimuth):0,W2=l?Math.sin(l.pitch):1,B2=l?Math.cos(l.pitch):0,H=l&&!p1?(L1)=>{let N1=L1[1]-Q1.x,M2=L1[2]-Q1.z;return Math.hypot(N1*H2-M2*s1,(N1*s1+M2*H2)*W2-5.5*L1[3]*B2)}:(L1)=>Math.hypot(L1[1]-Q1.x,L1[2]-Q1.z),A=12+0.2*E1,r=E1*(l?.aspect||1)/2,$1=E1/2,t=l&&!p1?(L1)=>{let N1=L1[1]-Q1.x,M2=L1[2]-Q1.z;return Math.max(0,Math.abs(N1*H2-M2*s1)-r,Math.abs((N1*s1+M2*H2)*W2-5.5*L1[3]*B2)-$1)}:()=>0,J1=j.span*D1*e3,G1=p1?()=>E1<=j.span:(L1)=>E1<J1*(C.has(L1)?1.5:1.25),u1=l?.aspect||1,U1=l&&!p1?(L1)=>{let N1=L1[1]-Q1.x,M2=L1[2]-Q1.z;return Math.max(Math.abs(N1*H2-M2*s1)/u1,Math.abs((N1*s1+M2*H2)*W2-5.5*L1[3]*B2))}:H,b1=K.map((L1,N1)=>[p1?H(L1):U1(L1),N1,t(L1)]).filter(([L1,N1,M2])=>!m.has(N1)&&G1(N1)&&(!p1||L1<Y2)&&M2<(C.has(N1)?2*A:A)).sort((L1,N1)=>C.has(N1[1])-C.has(L1[1])||L1[0]-N1[0]),f1=b1.filter((L1)=>L1[2]===0);M1=f1.length,b1.length=Math.min(b1.length,3*j.count);let F1=(L1)=>(L1[1]-Q1.x)*s1+(L1[2]-Q1.z)*H2;b1.sort(l&&!p1?(L1,N1)=>F1(K[N1[1]])-F1(K[L1[1]]):(L1,N1)=>L1[0]-N1[0]);let Z2=new Set(b1.map(([,L1])=>L1));if(!p1){let L1=Math.exp(Math.round(Math.log(E1)/k7)*k7),N1=k8.treeShadowSpan.value;if(L1!==N1){let M2=(x2)=>[...B1.values()].some((t2)=>x2>t2&&x2<t2*e3);if(k8.treeShadowSpan.value=L1,M2(N1)||M2(L1))Y1++,X()}}if(Math.abs(E1-e)<e*0.12&&Z2.size===C.size&&[...Z2].every((L1)=>C.has(L1)))return;for(let L1 of C)if(!Z2.has(L1)){if(B1.has(L1))a1(L1,0),B1.delete(L1);X2(L1,!m.has(L1))}for(let L1 of w.values())L1.count=0,L1.visible=!1;let N2=new Set;for(let[L1,N1]of b1){let M2=K[N1],x2=w.get(b0[B[N1]]+"-near-"+u(M2)),t2=x2.geometry.attributes.treeInfo;if(x2.count>=x2.instanceMatrix.count)continue;let d2=j.detail;if(p1){if(!C.has(N1))X2(N1,!1)}else{let K8=R1(N1),E=C.has(N1)?B1.get(N1):void 0,R=Math.max(1,Math.floor(E1/e3)),g=E??K8;if(E===void 0&&R<K8&&e>0)g=R,t1.add(N1);if(B1.get(N1)!==g)a1(N1,g),B1.set(N1,g);d2+=2+g,K2.set(N1,[x2,x2.count])}x2.visible=!0,N2.add(N1),t2.setXYZ(x2.count,B[N1]+M[N1],V1(M2),d2),t2.needsUpdate=!0,x2.setMatrixAt(x2.count++,O1(M2)),x2.instanceMatrix.needsUpdate=!0}for(let L1 of C)if(!N2.has(L1)&&Z2.has(L1)){if(B1.has(L1))a1(L1,0),B1.delete(L1);X2(L1,!0)}for(let L1 of w.values())L1.userData.pre.count=L1.count,L1.userData.pre.visible=L1.visible;if(_1=f1.filter((L1)=>!N2.has(L1[1])).length,C=N2,e=E1,Y1++,X(),t1.size&&!$2)$2=setTimeout(T2,e1)}let t1=new Set,K2=new Map,e1=60,$2=0;function T2(){$2=0;let Q1=P?.[1];for(let E1 of t1){let l=K2.get(E1);if(!C.has(E1)||!l||!Q1){t1.delete(E1);continue}let p1=R1(E1),Y2=B1.get(E1)??p1,s1=Y2>=Q1?p1:Math.min(p1,Math.max(Y2+1,Math.round(Y2*1.04)));if(s1>=p1)s1=p1,t1.delete(E1);a1(E1,s1),B1.set(E1,s1);let[H2,W2]=l,B2=H2.geometry.attributes.treeInfo;B2.setZ(W2,j.detail+2+s1),B2.needsUpdate=!0}if(t1.size)$2=setTimeout(T2,e1);else Y1++;X()}if(_8((Q1,E1)=>{j=S3[E1.treeDetail]||S3[2],e=0,k8.treeClumps.value=E1.treeDetail>0?1:0;let l=!E1.treeDetail;if(s){if(l===f)W1++,a=null;else if(l!==a)s(l,!0)}if(P)Q2(...P)}),/(?:^|[#&?])debug\b/.test(location.hash+location.search))globalThis.__trees={uniforms:k8,stats:()=>({kept:K.length,shown:C.size,wanted:M1,hullIn:_1,rising:t1.size,fading:B1.size,shadowSpan:k8.treeShadowSpan.value,c:[...B1.values()].sort((Q1,E1)=>Q1-E1)})};return{group:W,update:Q2,get version(){return Y1},loaded:m1.then(()=>{},()=>{}),coarse(Q1){if(Q1===h)return;h=Q1;for(let E1 of d)E1.geometry.setIndex(Q1?E1.userData.coarse:E1.userData.full)},cut(Q1){if(Q1!==r1&&(Q1||r1))c(Q1)},season(Q1,E1){if(E1!==void 0)k8.treeDay.value=E1},renderShadow(Q1,E1,l){if(!S)return;let p1=l.layers.mask,Y2=E1.background,s1=Q1.autoClear;k8.treeDepth.value=1,l.layers.set(3),E1.background=null,Q1.autoClear=!1,Q1.render(E1,l),k8.treeDepth.value=0,l.layers.mask=p1,E1.background=Y2,Q1.autoClear=s1}}}var w7=()=>H8.tier!=="low",H4="2",$0=new Map;function N4($,J){if(!$0.has($))$0.set($,n2($+"facade-layout.json"+v7(J),{tries:3}).catch((X)=>{throw $0.delete($),X}));return $0.get($)}var v7=($)=>($?$+"&":"?")+"atlas="+H4;async function h0($,J,X,N){let _=["colour"+X,"mask"+X,...$.includes("tsinghua")?[]:["sky"]],[Q,...V]=await Promise.all([N4($,J),..._.map((Y)=>j8(()=>D8($+"facade-"+Y+".webp"+v7(J),{priority:N}),{tries:3}))]);for(let Y of V)Y.anisotropy=4;return{textures:V,layout:Q}}var x7="orbit-worker.js?v=overview11";async function p0($,J){let X=globalThis.campusWorkers?.pop()||null;if(!X&&typeof Worker==="function")X=new Worker(x7),X.onerror=(K)=>{K.preventDefault?.(),X.failed=!0};let N=await J,_=N.geometryRevision?"?v="+encodeURIComponent(N.geometryRevision):"",Q=$+"campus.bin.gz"+_,V=()=>n2(Q,{read:"blob",options:{cache:"reload"},tries:3}),Y=L3($+"campus-first.bin.gz"),W=n2(Y||Q,{read:"blob",fetcher:E8}).then((K)=>({blob:K}),(K)=>({error:K}));return{catalog:N,geometry:W,appearance:()=>h0($,_,"-preview").then((K)=>({atlas:K,full:!1}),()=>h0($,_,"").then((K)=>({atlas:K,full:!0}))).catch((K)=>{return console.warn("Building appearance",$,K),null}),revision:_,reload:V,full:Y?()=>n2(Q,{read:"blob",tries:3}):null,worker:X}}function W4($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function m0($,J,X,N,_,Q,V,Y,W=()=>""){let{catalog:D,revision:O}=J,K=D.models,I=N7($,D,V,Q,X),B=new Uint8Array(K.length),M=new z1.DataTexture(B,K.length,1,z1.RedFormat,z1.UnsignedByteType);M.needsUpdate=!0;let q=new z1.TextureLoader,L=()=>H8.tier==="low"?1:4,k=q.load("art/3d/materials-preview.webp",X);k.anisotropy=L();let G=new z1.DataTexture(Uint8Array.from(K.flatMap((U)=>[E0[U.id]||0,Math.round(255*W4(W(U.id))),Math.round(255*(U.wallLum??0.5)),255])),K.length,1,z1.RGBAFormat);G.needsUpdate=!0;let F=(U)=>K.flatMap((T)=>T[U]?[...T[U].map((y)=>Math.min(255,Math.round(y*128))),255]:[0,0,0,0]),w=K.flatMap((U)=>U.roofSw!==void 0?[U.roofSw,0,0,255]:[0,0,0,0]),S=new z1.DataTexture(Uint8Array.from([...F("tone"),...F("roofTone"),...w]),K.length,3,z1.RGBAFormat);S.needsUpdate=!0;let P=!1,j=!1,d=K.some((U)=>E0[U.id]),f={...Q,...r5,...G7(K,V),finishes:{value:G},tones:{value:S},masonry:{value:k},masonryReady:{value:0},palette:{value:k},paletteNormal:{value:k},paletteDetail:{value:0},visibility:{value:M},count:{value:K.length},clipLo:{value:Array.from({length:8},()=>new z1.Vector3)},clipHi:{value:Array.from({length:8},()=>new z1.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},a=new Float32Array(K.length*8),W1=new Set(K3.flatMap((U)=>U.replaces||[]));for(let[U,T]of K.entries())a.set(T.bounds.slice(0,3),U*8),a[U*8+3]=W1.has(T.id)?1:0,a.set(T.bounds.slice(3).map((y,o)=>Math.max(0.01,y-T.bounds[o])),U*8+4);let s=new z1.DataTexture(a,2,K.length,z1.RGBAFormat,z1.FloatType);s.needsUpdate=!0,Object.assign(f,{boxTexture:{value:s},facadeCrisp:{value:w7()},faceColour:{value:k},faceMask:{value:k},faceSky:{value:k},faceColourPrev:{value:k},faceMaskPrev:{value:k},faceSwap:{value:1},faceSkyWeight:{value:new z1.Vector2(0,0)},faceReady:{value:0},faceRects:{value:k},faceGutter:{value:2},faceAtlas:{value:new z1.Vector2(1,1)}});let h=new Map;_8(()=>{f.facadeCrisp.value=w7(),h.clear(),k.anisotropy=L(),k.needsUpdate=!0,X()});function x(U,T,y){if(Date.now()<(h.get(U)||0))return;h.set(U,1/0),D8(T,{priority:"low",flipY:!0}).then((o)=>{if(U1){o.dispose();return}o.anisotropy=L(),y(o),X()},()=>h.set(U,Date.now()+30000))}let C=!1,e=0;function Y1(U){if(U.value>0)return;let T=performance.now();U.value=0.001;let y=(o)=>{if(U1)return;let A1=Math.min(1,Math.max(0,(o-T)/450));if(U.value=Math.max(0.001,1-(1-A1)*(1-A1)*(1-A1)),X(),A1<1)requestAnimationFrame(y)};requestAnimationFrame(y)}function M1({textures:[U,T,y],layout:o}){if(f.faceReady.value){if(f.faceColourPrev.value!==k)f.faceColourPrev.value.dispose(),f.faceMaskPrev.value.dispose();if(f.faceColourPrev.value=f.faceColour.value,f.faceMaskPrev.value=f.faceMask.value,f.faceSky.value!==k)f.faceSky.value.dispose();let A1=performance.now(),v1=[f.faceColour.value,f.faceMask.value];f.faceSwap.value=0;let y1=(A2)=>{if(U1)return;let i1=Math.min(1,Math.max(0,(A2-A1)/450));if(f.faceSwap.value=1-(1-i1)*(1-i1)*(1-i1),X(),i1<1)return requestAnimationFrame(y1);if(f.faceColourPrev.value===v1[0]){for(let U2 of v1)U2.dispose();f.faceColourPrev.value=f.faceMaskPrev.value=k}};requestAnimationFrame(y1)}if(f.faceRects.value===k){let A1=new Map(o.ids.map((A2,i1)=>[A2,i1])),v1=new Float32Array(K.length*20);for(let[A2,i1]of K.entries()){let U2=A1.get(i1.id);if(U2!==void 0)v1.set(o.rects.slice(U2*20,U2*20+20),A2*20)}let y1=new z1.DataTexture(v1,5,K.length,z1.RGBAFormat,z1.FloatType);y1.needsUpdate=!0,f.faceRects.value=y1,f.faceAtlas.value.set(...o.size),f.faceGutter.value=o.gutter}f.faceColour.value=U,f.faceMask.value=T,f.faceSky.value=y||k,Y1(f.faceReady)}function _1(U,T=!1){let y=U?V.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(T)y.SOLID=1;return new z1.ShaderMaterial({side:z1.DoubleSide,uniforms:f,defines:y,vertexShader:`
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
        ${D7}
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
        ${B8}
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;varying float roofSw,landmarked;
        uniform float facadeCrisp;
        #else
        varying vec4 vRoof;
        #endif
        ${a5}
        #ifdef FACADES
        ${I7}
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
        }`})}let B1=_1(!0),C1=_1(!1),u=_1(!0,!0),V1=_1(!1,!0);k0(C1),k0(V1);let O1=!1,k1=!1,m1=null;function X2(){if(k1||U1)return;k1=!0;let U=new z1.BufferGeometry;U.setAttribute("position",new z1.Float32BufferAttribute(new Float32Array(9),3)),U.setAttribute("tint",new z1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),U.setAttribute("owner",new z1.Float32BufferAttribute(new Float32Array(3),1)),U.setAttribute("roofNormal",new z1.Int8BufferAttribute(new Int8Array(12),4,!0));let T=new z1.Group;T.add(new z1.Mesh(U,V1),new z1.Mesh(U,u));for(let y of T.children)y.frustumCulled=!1;t8(T,()=>{if(U.dispose(),U1)return;O1=!0,m(),X()})}let r1=()=>new Set(Z2.map((U)=>U.owner));function m(){if(!O1)return;let U=r1(),T=new Set;for(let v1 of n.keys())T.add(v1);let y=(v1,y1)=>{let A2=!T.has(v1)&&B[v1]===255,i1=A2&&!U.has(v1)?V1:A2?R1(v1,y1):C1;if(!Array.isArray(i1)&&y1.geometry.groups.length)y1.geometry.clearGroups(),y1.geometry.userData.splitKey=null;if(y1.material!==i1){y1.material=i1;let U2=Array.isArray(i1)?C1:i1;for(let z2 of y1.children)if(z2.material===C1||z2.material===V1)z2.material=U2}};for(let[v1,y1]of $2)y(v1,y1);let o=T1?.requested();if(o!=null&&T1.showing(o))for(let v1 of T1.meshes())y(o,v1);let A1=(v1)=>T.has(v1)||U.has(v1);if(m1)for(let[v1,y1]of e1.entries())c(y1,m1[v1],A1);if(N1)c(N1,null,A1,T.size+U.size)}let b=[u,B1];function c(U,T,y,o){let A1=U.geometry,v1=u,y1=null,A2=T?T.some(y):o>0;if(A2&&!d2.size)v1=B1;else if(A2){v1=b,y1=[];let i1=(U2,z2)=>{let q2=d2.get(U2);if(!q2||!q2[1])return;let S2=y1.at(-1);if(S2&&S2[2]===z2&&S2[0]+S2[1]===q2[0])S2[1]+=q2[1];else y1.push([q2[0],q2[1],z2])};if(T)for(let U2 of T)i1(U2,y(U2)?1:0);else for(let U2 of d2.keys())i1(U2,y(U2)?1:0)}if(!y1&&!A1.groups.length){U.material=v1;return}if(A1.clearGroups(),y1)for(let[i1,U2,z2]of y1)A1.addGroup(i1,U2,z2);U.material=v1}function R1(U,T){let y=Z2.slice(0,8).filter((y1)=>y1.owner===U).map((y1)=>y1.box),o=y.map((y1)=>y1.join(",")).join(";"),A1=T.geometry,v1=T.userData.split;if(v1?.key!==o){let y1=A1.getAttribute("position").array,A2=A1.index?.array,i1=A2?A2.length:A1.getAttribute("position").count,z2=[],q2=-1,S2=0,e2=(s2)=>{if(q2>=0&&q2<2&&s2>S2)z2.push([S2,s2-S2,q2])};for(let s2=0;s2<i1/3;s2++){let T8=A2?A2[s2*3]*3:s2*9,F8=A2?A2[s2*3+1]*3:s2*9+3,n8=A2?A2[s2*3+2]*3:s2*9+6,i8=!0,m2=!1;for(let b2 of y){let V8=!1,f8=!0;for(let N8=0;N8<3;N8++){let w8=y1[T8+N8],c8=y1[F8+N8],M8=y1[n8+N8];if(w8<b2[N8]-0.01&&c8<b2[N8]-0.01&&M8<b2[N8]-0.01||w8>b2[N8+3]+0.01&&c8>b2[N8+3]+0.01&&M8>b2[N8+3]+0.01)V8=!0;if(!(Math.min(w8,c8,M8)>b2[N8]+0.01&&Math.max(w8,c8,M8)<b2[N8+3]-0.01))f8=!1}if(f8){m2=!0;break}if(!V8)i8=!1}let n1=m2?q2===1?1:2:i8?0:1;if(n1!==q2)e2(s2*3),q2=n1,S2=s2*3}e2(i1);let A8=[];for(let s2 of z2){let T8=s2[2]===0&&s2[1]<3000?[s2[0],s2[1],1]:s2,F8=A8.at(-1);if(F8&&F8[2]===T8[2]&&T8[0]-F8[0]-F8[1]<=(T8[2]===1?3000:0))F8[1]=T8[0]+T8[1]-F8[0];else A8.push([...T8])}v1=T.userData.split={key:o,groups:A8,materials:v1?.materials||[V1,C1]}}if(A1.userData.splitKey!==o||!A1.groups.length){A1.clearGroups();for(let[y1,A2,i1]of v1.groups)A1.addGroup(y1,A2,i1);A1.userData.splitKey=o}return v1.materials}let D1=new z1.BufferGeometry;D1.setAttribute("position",new z1.Float32BufferAttribute(new Float32Array(9),3)),D1.setAttribute("tint",new z1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),D1.setAttribute("owner",new z1.Float32BufferAttribute(new Float32Array(3),1));let a1=new z1.Mesh(D1,B1);a1.frustumCulled=!1,$.add(a1);let Q2,t1=null,K2=0,e1=[],$2=new Map,T2=new Map,Q1=new z1.Vector3,E1=new z1.Matrix4,l=new z1.Frustum,p1=new z1.Frustum,Y2=new z1.Frustum,s1=new z1.Matrix4,H2=new z1.Vector3,W2=new z1.Vector2,B2=K.map((U)=>new z1.Box3(new z1.Vector3(...U.bounds.slice(0,3)),new z1.Vector3(...U.bounds.slice(3)))),H=B2.map((U)=>U.getSize(new z1.Vector3).length()),A=new Map,r=3,$1=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),t=new Set,J1=[],G1=[],u1=new Set,U1=!1,b1=!1,f1=new Float64Array(K.length),F1=new Set,Z2=[],N2=new Set;for(let U=0;U<K.length;U++){let T=K[U],y=Math.floor(T.origin[0]/180)+","+Math.floor(T.origin[2]/180);if(!T2.has(y))T2.set(y,[]);T2.get(y).push({index:U,origin:T.origin,count:T.count,offset:T.offset,retint:T.retint,bounds:T.bounds})}function L1(U,T){let y=new z1.BufferGeometry;if(y.setAttribute("position",new z1.BufferAttribute(U.position,3)),y.setAttribute("tint",new z1.BufferAttribute(U.tint,4,!0)),y.setAttribute("owner",new z1.BufferAttribute(U.owner,1)),U.roof)y.setAttribute("roofNormal",new z1.BufferAttribute(U.roof,4,!0));if(U.index)y.setIndex(new z1.BufferAttribute(U.index,1));if(U.box&&U.box[0]<=U.box[3]){let A1=U.box;y.boundingBox=new z1.Box3(new z1.Vector3(A1[0],A1[1],A1[2]),new z1.Vector3(A1[3],A1[4],A1[5])),y.boundingSphere=y.boundingBox.getBoundingSphere(new z1.Sphere)}else O7(y,U.position);let o=new z1.Mesh(y,T);if(o.renderOrder=e8,T===B1)o.layers.enable(2),$.add(o);else t8(o,()=>{if(!o.userData.gone)$.add(o),X()});return o}let N1=null,M2=!1;function x2(U,T,y){let o=new z1.BufferGeometry;o.setAttribute("position",new z1.BufferAttribute(U.position,3)),o.setAttribute("tint",new z1.BufferAttribute(U.tint,4,!0)),o.setAttribute("owner",new z1.BufferAttribute(U.owner,1));let A1=U.position;for(let[y1,[A2,i1]]of T.entries()){let U2=new z1.BufferGeometry;for(let S2 of["position","tint","owner"])U2.setAttribute(S2,o.getAttribute(S2));U2.setDrawRange(A2,i1);let z2=U2.boundingBox=new z1.Box3;if(y&&i1)z2.min.fromArray(y,y1*6),z2.max.fromArray(y,y1*6+3);else for(let S2=A2;S2<A2+i1;S2++)z2.expandByPoint(Q1.set(A1[S2*3],A1[S2*3+1],A1[S2*3+2]));U2.boundingSphere=z2.getBoundingSphere(new z1.Sphere);let q2=new z1.Mesh(U2,B1);q2.renderOrder=e8,q2.layers.enable(2),$.add(q2),e1.push(q2)}let v1=[...T2.values()];if(v1.length===T.length)m1=v1.map((y1)=>y1.map((A2)=>A2.index));if(y){o.boundingBox=new z1.Box3;for(let y1 of e1)o.boundingBox.union(y1.geometry.boundingBox);o.boundingSphere=o.boundingBox.getBoundingSphere(new z1.Sphere)}else o.computeBoundingBox(),o.computeBoundingSphere();N1=new z1.Mesh(o,B1),N1.renderOrder=e8,N1.visible=!1,$.add(N1);for(let y1 of F1)R(y1,!0);for(let y1 of new Set(Z2.map((A2)=>A2.owner)))v(y1)}let t2=new Map,d2=new Map;function K8(U=(T)=>K[T].count){d2.clear();let T=0;for(let y of T2.values())for(let o of y){let A1=U(o.index);d2.set(o.index,[T,A1*3]),T+=A1*3}}K8();function E(U,T){let[y,o]=d2.get(T);U.addUpdateRange(y*3,o*3),U.needsUpdate=!0}function R(U,T){if(!N1)return;let y=N1.geometry.getAttribute("position"),o=y.array,[A1,v1]=d2.get(U);if(T&&!t2.has(U)){if(!v1)return;t2.set(U,o.slice(A1*3,(A1+v1)*3));for(let y1=A1+1;y1<A1+v1;y1++)o.copyWithin(y1*3,A1*3,A1*3+3);E(y,U)}else if(!T&&t2.has(U))o.set(t2.get(U),A1*3),t2.delete(U),E(y,U)}let g=new Map;function v(U){if(!N1)return;let T=N1.geometry.getAttribute("position"),y=T.array,o=g.get(U);if(o)o.idx.forEach((i1,U2)=>y.set(o.keep.subarray(U2*3,U2*3+3),i1*3)),g.delete(U);let A1=Z2.filter((i1)=>i1.owner===U).map((i1)=>i1.box),v1=[],[y1,A2]=d2.get(U);if(A1.length)for(let i1=y1;i1<y1+A2;i1+=3){let U2=(y[i1*3]+y[i1*3+3]+y[i1*3+6])/3,z2=(y[i1*3+1]+y[i1*3+4]+y[i1*3+7])/3,q2=(y[i1*3+2]+y[i1*3+5]+y[i1*3+8])/3;if(A1.some((S2)=>U2>S2[0]&&U2<S2[3]&&z2>S2[1]&&z2<S2[4]&&q2>S2[2]&&q2<S2[5]))v1.push(i1,i1+1,i1+2)}if(v1.length){let i1=new Float32Array(v1.length*3);v1.forEach((U2,z2)=>i1.set(y.subarray(U2*3,U2*3+3),z2*3));for(let U2=0;U2<v1.length;U2+=3){let z2=v1[U2]*3;for(let q2 of[v1[U2+1],v1[U2+2]])y.set(y.subarray(z2,z2+3),q2*3)}g.set(U,{idx:v1,keep:i1})}E(T,U)}let p=new Set,H1=0,q1=null,n=new Map,K1=[];function w1(U){H1=0,K1.length=0,$.updateMatrixWorld();for(let[T,y]of n){K1.push(B2[T].clone().applyMatrix4($.matrixWorld));let o=Math.min(1,F3(y,U,y.duration||200)/(y.duration||200));if(B[T]=Math.round(y.from+(y.to-y.from)*o),o===1){if(n.delete(T),!y.to&&$2.has(T))$2.get(T).visible=!1;y.done?.()}}if(M.needsUpdate=!0,m(),X.damage)X.damage(K1);else X();if(n.size)H1=requestAnimationFrame(w1)}function l1(U,T,y=0){if(F1.has(U))return;let o=T?255:0;if(n.get(U)?.to===o||!n.has(U)&&B[U]===o)return;if(y&&!o){if(n.delete(U),B[U]=0,M.needsUpdate=!0,m(),y>1)X();return}if(n.set(U,{from:B[U],to:o,start:performance.now(),duration:200}),m(),!H1)H1=requestAnimationFrame(w1)}function j1(){m();for(let U of p){let T=$2.get(U);if(T)T.visible=!T1.showing(U);let y=T||T1.showing(U)?255:0;l1(U,y!==0)}X()}let T1=W7(K,O,(U)=>L1(U,C1),(U)=>{U.userData.gone=!0,$.remove(U),U.geometry.dispose()},j1);function c1(U){let T=$2.get(U);if(!T)return;T.userData.gone=!0,$.remove(T),T.geometry.dispose();for(let y of T.children)y.geometry.dispose();$2.delete(U),B[U]=0,M.needsUpdate=!0}let P1=(U)=>u2().midModels&&K[U].mid||0,V2=(U)=>P1(U)||K[U].detail;function F2(){if(!Y()||!b1||U1)return;while(t.size<r){let U=(o)=>!$2.has(o)&&!u1.has(o)&&!t.has(o),T=J1.find(U)??G1.find(U);if(T===void 0)return;t.add(T);let y=K[T];Q2.postMessage({key:T,url:V+"models/"+y.file+(P1(T)?".mid.bin.gz?v="+D.midRevision:".bin.gz"+O),roofs:!0,glazing:!0,groups:[[{index:T,origin:y.origin,offset:0,count:V2(T),retint:y.retint}]]})}}function E2(U){if(U1||b1)return;if(++K2>=3){console.error(V+"campus.bin.gz",U),_();return}J.full=null,console.warn("Retrying overview",V,U),setTimeout(()=>{if(U1)return;J.reload().then((T)=>{t1={...t1,compressed:T},Q2.postMessage(t1)},(T)=>{console.error(V+"campus.bin.gz",T),_()})},J0(K2))}function I2(){if(J.worker?.failed)J.worker.terminate();Q2=J.worker&&!J.worker.failed?J.worker:new Worker(x7),J.worker=null,Q2.onmessage=L2,Q2.onerror=(U)=>{if(U.preventDefault?.(),Q2.terminate(),U1)return;if(++j2>=3){console.error("Geometry worker",V,U.message),_();return}setTimeout(()=>{if(U1)return;if(I2(),t.clear(),!b1&&t1)Q2.postMessage(t1);else F2();if(P2&&!_2)W3.then(g2)},J0(j2))}}let j2=0;function L2({data:U}){if(U1)return;if(U.error){if(U.key==="base"){E2(U.error);return}if(U.key==="full"){W8(U.error);return}let T=U.key,y=(A.get(T)||0)+1;if(A.set(T,y),u1.add(T),t.delete(T),y<3)setTimeout(()=>{u1.delete(T),F2()},y*1200);F2();return}if(U.batch){if(U.key==="base")$.remove(a1),D1.dispose();if(U.key==="full"){a2(U);return}if(U.key==="base"&&U.counts)K8((T)=>U.counts[T]);if(U.key==="base"&&U.ranges)x2(U.batch,U.ranges,U.boxes);else if(U.key==="base"){let T=L1(U.batch,B1);e1.push(T)}else if(J1.includes(U.key)||G1.includes(U.key)){let T=J1.includes(U.key),y=L1(U.batch,C1);if($2.set(U.key,y),y.visible=T&&!T1.showing(U.key),T)l1(U.key,!0);let o=_7(K[U.key],U.key,V);if(o){let A1=new z1.Mesh(o,C1);A1.renderOrder=e8,y.add(A1)}m()}X()}if(U.done){if(U.key==="full")return;if(U.key==="base"){if(!b1)b1=!0,N(),X2();if(J.full&&!P2)P2=!0,W3.then(g2)}else t.delete(U.key);F2()}}let P2=!1,_2=!1,l2=0;function g2(){if(U1)return;J.full().then((U)=>{if(!U1)Q2.postMessage({key:"full",compressed:U,groups:[...T2.values()],merged:!0})},W8)}function W8(U){if(U1)return;if(++l2<3)setTimeout(g2,J0(l2));else console.warn("Full overview",V,U?.message||U)}function a2({batch:U,ranges:T,boxes:y}){if(U1||!U||_2)return;_2=!0;for(let o of e1)$.remove(o),o.geometry.dispose();if(e1.length=0,N1)$.remove(N1),N1.geometry.dispose(),N1=null;t2.clear(),g.clear(),K8(),x2(U,T,y),N1.visible=M2;for(let o of e1)o.visible=!M2;m(),X()}I2(),J.geometry.then(({blob:U,error:T})=>{if(T){console.error("Overview geometry",V,T),_();return}t1={key:"base",compressed:U,groups:[...T2.values()],merged:!0},Q2.postMessage(t1)});let f2=B2.reduce((U,T)=>U.union(T),new z1.Box3),o2=null;function X8(){return o2??=J.appearance().then((U)=>{if(!U||U1)return;if(C){for(let T of U.atlas.textures)T.dispose();return}M1(U.atlas),C=U.full,X()}),o2}J.geometry=null;let m8=!1;function Z1(){if(m8||!q1||U1)return;m8=!0,queueMicrotask(()=>{if(m8=!1,!U1)I1.update(...q1)})}let I1={inView(U){return U.updateMatrixWorld(),l.setFromProjectionMatrix(E1.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse)),l.intersectsBox(f2)},requestAppearance:X8,surfaces(){return N1?{position:N1.geometry.getAttribute("position").array,owner:N1.geometry.getAttribute("owner").array,models:K}:null},setWide(U){if(M2=U,!N1||N1.visible===U)return;N1.visible=U;for(let T of e1)T.visible=!U},shadowPass(U){if(!N1)return;if(M2){if(U)N1.layers.enable(2);else N1.layers.disable(2);return}N1.visible=U;for(let T of e1)T.visible=!U;if(U)N1.layers.enable(2);else N1.layers.disable(2)},update(U,T,y,o){if(q1=[U,T,y,o],E1.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),l.setFromProjectionMatrix(E1),!o2&&l.intersectsBox(f2))c3.then(X8);let A1=y/Math.max(1,T.clientHeight);if(b1&&A1<1.5)I(l);if(Q1.copy(H2).project(U),H2.copy(U.position),Math.hypot(Q1.x,Q1.y)<2)W2.set(-Q1.x,-Q1.y);else W2.set(0,0);if(W2.lengthSq()>0.000001)W2.normalize();s1.makeScale(0.5555555555555556,0.5555555555555556,1),s1.elements[12]=-W2.x*0.35,s1.elements[13]=-W2.y*0.35,p1.setFromProjectionMatrix(s1.multiply(E1));let v1=[],y1=[];for(let n1=0;n1<K.length;n1++){let b2=K[n1];if(F1.has(n1)||N2.has(n1)||!p1.intersectsBox(B2[n1]))continue;let V8=H[n1]*T.clientHeight/y,f8=p.has(n1),N8=b2.id===o;if(V8<(f8?58:62)&&!N8)continue;Q1.fromArray(b2.origin).project(U);let w8=Math.hypot(Q1.x,Q1.y);if(!l.intersectsBox(B2[n1])){y1.push([V8/(1+0.8*w8)*(1+0.6*Math.max(0,(Q1.x*W2.x+Q1.y*W2.y)/Math.max(w8,0.001))),n1]);continue}v1.push([N8?1/0:V8,n1,f8])}v1.sort((n1,b2)=>b2[0]-n1[0]),y1.sort((n1,b2)=>b2[0]-n1[0]);let{triangleBudget:A2,nearModels:i1,textureSize:U2}=u2(),z2=U2>=1024;J1=[];let q2=0;if($1)v1.length=y1.length=0;for(let[,n1]of v1){if(J1.length&&(q2+V2(n1)>A2||J1.length>=i1))continue;J1.push(n1),q2+=V2(n1)}G1=[];let S2=0;for(let[,n1]of y1){if(G1.length>=i1/2||S2+V2(n1)>A2*0.5)break;G1.push(n1),S2+=V2(n1)}let e2=new Set(J1);if(p=e2,z2&&b1&&!C&&Date.now()>=e)e=1/0,E3.then(()=>h0(V,O,"","low")).then((n1)=>{if(U1)return;M1(n1),C=!0,X()}).catch(()=>{e=Date.now()+30000});if(b1&&!j)j=!0,E3.then(()=>{if(U1)return;let n1=s5();if(n1.albedo!=="materials-preview")x(n1.albedo,"art/3d/"+n1.albedo+".webp",(b2)=>{f.palette.value=b2});if(n1.normal)x(n1.normal,"art/3d/"+n1.normal+".webp",(b2)=>{f.paletteNormal.value=b2,Y1(f.paletteDetail)})});if(b1&&d&&!f.masonryReady.value&&!P)P=!0,E3.then(()=>n3("campus-masonry")).then((n1)=>{if(U1)return;f.masonry.value=n1,Y1(f.masonryReady),X()}).catch(()=>{}).finally(()=>{P=!1});let A8=null,s2=1/0;if(A1<0.125)for(let n1 of J1){if(!K[n1].parts)continue;Q1.fromArray(K[n1].origin).project(U);let b2=K[n1].id===o?0:Math.hypot(Q1.x,Q1.y)*(T1.showing(n1)?0.8:1);if(b2<0.9&&b2<s2)s2=b2,A8=n1}T1.update(A8);let T8=performance.now(),F8=new Set(G1);for(let n1 of J1)f1[n1]=T8;let n8=[...$2.keys()].filter((n1)=>!e2.has(n1)&&!n.has(n1)).sort((n1,b2)=>F8.has(b2)-F8.has(n1)||f1[b2]-f1[n1]),i8=0,m2=A2*(H8.tier==="low"?0.6:1);for(let n1 of n8)if((i8+=V2(n1))>m2)c1(n1);s1.makeScale(0.7407407407407407,0.7407407407407407,1),Y2.setFromProjectionMatrix(s1.multiply(E1));for(let[n1,b2]of $2){let V8=e2.has(n1)||l.intersectsBox(B2[n1])?0:Y2.intersectsBox(B2[n1])?2:1;l1(n1,e2.has(n1),V8),b2.visible=(e2.has(n1)||B[n1]>0)&&!T1.showing(n1)}F2()},inspect(U){let T=K.findIndex((y)=>y.id===U);return{index:T,replaced:F1.has(T),mask:B[T],near:$2.has(T),nearVisible:$2.get(T)?.visible,parts:T1.showing(T),partMeshes:T1.meshes().length,desired:J1.includes(T),ahead:G1.includes(T),pending:[...t]}},debugLevel(U){for(let[T,y]of $2)B[T]=U===null?p.has(T)?255:0:U,y.visible=B[T]>0&&!T1.showing(T);n.clear(),M.needsUpdate=!0,m(),X()},streaming(){let U=(T)=>[...T].map((y)=>K[y].id);return{atlas:C?"full":f.faceReady.value>0?"preview":"none",desired:U(J1),ahead:U(G1),near:U($2.keys()),pending:U(t),failed:U(u1),triangles:J1.reduce((T,y)=>T+V2(y),0),inView:K.map((T,y)=>[T.id,p1.intersectsBox(B2[y]),l.intersectsBox(B2[y]),Math.round(H[y]*q1[1].clientHeight/q1[2]),V2(y),B[y],F1.has(y),T.file,T.bounds.map((o)=>Math.round(o))]).filter((T)=>T[2]).map((T)=>T.join("|"))}},level(U){let T=K.findIndex((y)=>y.id===U);if(T<0||F1.has(T)||n.has(T)||T1.showing(T)||T1.requested()===T)return null;return B[T]===255&&$2.get(T)?.visible?"near":B[T]===0?"far":null},yieldTo(U){let T=K.findIndex((y)=>y.id===U);if(T<0||N2.has(T))return;N2.add(T),Z1()},replace(U,T,y=0){let o=K.findIndex((v1)=>v1.id===U);if(o<0)return!1;N2.delete(o);let A1=T&&y?I1.level(U):null;if(A1){if(F1.add(o),J1=J1.filter((v1)=>v1!==o),p.delete(o),A1==="far")c1(o);if(A1==="near")R(o,!0),n.set(o,{from:255,to:0,start:performance.now(),duration:y,done:()=>{if(F1.has(o))c1(o),B[o]=255,M.needsUpdate=!0,m()}});else n.set(o,{from:0,to:255,start:performance.now(),duration:y,done:()=>{if(F1.has(o))R(o,!0),m()}});if(m(),!H1)H1=requestAnimationFrame(w1);return X(),Z1(),!0}if(T){if(F1.add(o),n.delete(o),J1=J1.filter((v1)=>v1!==o),p.delete(o),c1(o),B[o]=255,T1.showing(o)||T1.requested()===o)T1.update(null);R(o,!0)}else F1.delete(o),n.delete(o),B[o]=0,R(o,!1);return M.needsUpdate=!0,m(),X(),Z1(),!0},clip(U,T,y){let o=K.findIndex((A1)=>A1.id===U);if(o<0)return!1;if(Z2=Z2.filter((A1)=>A1.owner!==o||!T.includes(A1.box)),y)for(let A1 of T)Z2.push({owner:o,box:A1});if(Z2.length>8)console.warn("Too many clip boxes",Z2.length);return Z2.slice(0,8).forEach((A1,v1)=>{f.clipLo.value[v1].fromArray(A1.box,0),f.clipHi.value[v1].fromArray(A1.box,3),f.clipOwner.value[v1]=A1.owner}),f.clipCount.value=Math.min(8,Z2.length),v(o),m(),X(),!0},pick(U){let T=U.intersectObjects([...$2.values()].filter((y)=>y.visible).concat(T1.meshes(),e1),!1);for(let y of T){let o=y.object.geometry.getAttribute("owner").getX(y.face.a);if((y.object===N1||e1.includes(y.object))&&B[o])continue;return{id:K[o].id,distance:y.distance}}}};return I1}function g7($,J,X,N,_){let Q=Math.ceil(2*N/1.5),V=J-N,Y=X-N,W=new Float32Array(Q*Q).fill(-1e4),D=new Float32Array(Q*Q).fill(-1e4),O=new Float32Array(Q*Q).fill(1e4),K=(B,M)=>[Math.floor((B-V)/1.5),Math.floor((M-Y)/1.5)],I=(B,M,q,L,k,G)=>{let[F,w]=K(B,M),[S,P]=K(q,L);for(let j=Math.max(0,w);j<=Math.min(Q-1,P);j++)for(let d=Math.max(0,F);d<=Math.min(Q-1,S);d++){if(G&&!G(V+(d+0.5)*1.5,Y+(j+0.5)*1.5))continue;let f=j*Q+d;if(k>W[f])W[f]=k}};for(let{position:B,owner:M,models:q}of $.meshes){let L=new Uint8Array(q.length);q.forEach((k,G)=>{if(_.has(k.id))L[G]=1});for(let k=0;k+8<B.length;k+=9){let G=B[k],F=B[k+2],w=B[k+3],S=B[k+5],P=B[k+6],j=B[k+8],d=Math.min(G,w,P),f=Math.max(G,w,P),a=Math.min(F,S,j),W1=Math.max(F,S,j);if(f<V||d>V+Q*1.5||W1<Y||a>Y+Q*1.5)continue;if(L[M[k/3]])continue;let s=(w-G)*(j-F)-(P-G)*(S-F);if(Math.abs(s)<0.0001)continue;let h=Math.max(B[k+1],B[k+4],B[k+7]);if(f-d<1.5&&W1-a<1.5){I(d,a,f,W1,h);continue}let x=Math.sign(s);I(d,a,f,W1,h,(C,e)=>x*((w-G)*(e-F)-(C-G)*(S-F))>=-0.6&&x*((P-w)*(e-S)-(C-w)*(j-S))>=-0.6&&x*((G-P)*(e-j)-(C-P)*(F-j))>=-0.6)}}for(let{id:B,bounds:M}of $.boxes||[]){if(_.has(B))continue;let q=(M[3]-M[0])*0.08,L=(M[5]-M[2])*0.08;I(M[0]+q,M[2]+L,M[3]-q,M[5]-L,M[4])}for(let[B,M,q,L,k]of $.trees||[]){if(Math.abs(B-J)>N+k||Math.abs(M-X)>N+k)continue;let[G,F]=K(B-k,M-k),[w,S]=K(B+k,M+k);for(let P=Math.max(0,F);P<=Math.min(Q-1,S);P++)for(let j=Math.max(0,G);j<=Math.min(Q-1,w);j++){let d=V+(j+0.5)*1.5-B,f=Y+(P+0.5)*1.5-M;if(d*d+f*f>k*k)continue;let a=P*Q+j;D[a]=Math.max(D[a],q),O[a]=Math.min(O[a],L)}}return{n:Q,x0:V,z0:Y,solid:W,crown:D,crownLow:O}}function j3($,J,X,N,_=!0,Q=null){let V=Math.PI/180,Y=Math.cos(N*V),W=[Math.sin(X*V)*Y,Math.sin(N*V),Math.cos(X*V)*Y],[D,O,K,I,B,M]=J,q=Math.max(1,B-O),L=[],k=(s,h,x,C,e,Y1)=>{let M1=s*W[0]+h*W[2];if(M1<0.12)return;for(let _1=0;_1<5;_1++)for(let[B1,C1]of[[0,2],[0.3,1.2],[0.65,0.7]]){let u=(_1+0.5)/5,V1=Math.min(1.5,q*0.3);L.push([x+(e-x)*u+s*0.6,O+V1+(q-V1)*B1*0.9,C+(Y1-C)*u+h*0.6,M1*C1])}};k(0,1,D,M,I,M),k(0,-1,D,K,I,K),k(1,0,I,K,I,M),k(-1,0,D,K,D,M);for(let s=0;s<3;s++)for(let h=0;h<3;h++)L.push([D+(I-D)*(s+0.5)/3,B+0.3,K+(M-K)*(h+0.5)/3,0.35]);if(Q)for(let s of[-3,0,3])for(let h of[1.2,3.5,Math.min(q,8)]){let x=Q[0]+W[2]*s+W[0]*0.8,C=Q[1]-W[0]*s+W[2]*0.8;L.push([x,O+h,C,3])}let{n:G,x0:F,z0:w,solid:S,crown:P,crownLow:j}=$,d=-1e4;for(let s=0;s<S.length;s++){if(S[s]>d)d=S[s];if(P[s]>d)d=P[s]}let f=1.0499999999999998/Math.max(0.2,Math.hypot(W[0],W[2])),a=0,W1=0;for(let[s,h,x,C]of L){let e=0;for(let Y1=f;;Y1+=f){let M1=s+W[0]*Y1,_1=h+W[1]*Y1,B1=x+W[2]*Y1;if(_1>d)break;let C1=Math.floor((M1-F)/1.5),u=Math.floor((B1-w)/1.5);if(C1<0||u<0||C1>=G||u>=G)break;let V1=u*G+C1;if(_1<S[V1]+2){e=1;break}if(_&&_1<P[V1]&&_1>j[V1]){if(e+=0.3,e>=1){e=1;break}}}a+=e*C,W1+=C}return W1?a/W1:0}var Z0=35,K0=20,c0=14,d0=24;function b7($,J,X,N,{turn:_=!0,maxPitch:Q=Z0,turnLimit:V=45,trees:Y=!0,entrance:W=null}={}){let D=_?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((I)=>Math.abs(I)<=V):[0],O=[N];for(let I=Math.ceil((N+1)/5)*5;I<=Q;I+=5)O.push(I);let K={azimuth:X,pitch:N,hidden:j3($,J,X,N,Y,W),cost:0};if(K.cost=K.hidden,K.hidden<0.08)return K;for(let I of D)for(let B of O){if(!I&&B===N)continue;let M=j3($,J,X+I,B,Y,W),q=M+0.0045*Math.abs(I)+0.006*(B-N);if(q<K.cost)K={azimuth:X+I,pitch:B,hidden:M,cost:q}}return K}function f7($,J,X,{entrance:N=null,aspect:_=1,free:Q=1,shift:V=0,low:Y=0.22,extent:W=0,least:D=22,wall:O=0,roof:K=1,over:I=K}={}){let B=J*Math.PI/180,M=X*Math.PI/180,q=Math.sin(B),L=Math.cos(B),k=Math.cos(B),G=-Math.sin(B),F=($[0]+$[3])/2,w=($[2]+$[5])/2,S=($[3]-$[0])/2,P=($[5]-$[2])/2,j=F,d=w;if(N)[j,d]=N;else if(Math.max(S,P)>10.5){let k1=0.92*Math.min(Math.abs(q)>0.001?S/Math.abs(q):1e9,Math.abs(L)>0.001?P/Math.abs(L):1e9);j=F+q*k1,d=w+L*k1}let f=0,a=0,W1=0;for(let k1 of[$[0],$[3]])for(let m1 of[$[2],$[5]])for(let X2 of[$[1],$[4]]){let r1=k1-j,m=m1-d,b=r1*k+m*G;f=Math.min(f,b),a=Math.max(a,b),W1=Math.max(W1,-(r1*q+m*L)*Math.sin(M)+(X2-$[1])*Math.cos(M))}let h=1.08*Math.min(a-f,N?90:1e9)/Math.max(_,0.8),x=W1/((0.47+Y)*Q),C=W||Math.max(D,h,Math.min(x,1.5*Math.max(h,40)*Math.max(1,0.75/Q))),e=(O||$[4]-$[1])*Math.cos(M),Y1=Math.max(0,W1-e),M1=V-Y*Q,_1=(k1)=>Math.max(0,(0.5-M1)*k1-e)/k1,C1=[((k1)=>Math.min(Y1/k1,_1(k1)))(C),_1(C)];if(C1[0]>I){if(C=Math.max(D,Math.min(C,e/Math.max(0.05,0.5-M1-K))),_1(C)>K)M1=Math.min(V+0.08,0.5-K-e/C)}let u=C*_,V1=Math.max(-u/6,Math.min(u/6,(f+a)/2)),O1=-M1*C/Math.max(0.2,Math.sin(M));return{target:[j-q*O1+k*V1,$[1],d-L*O1+G*V1],extent:C,entrance:[j,d],width:a-f,roof:[...C1,_1(C)]}}import*as i2 from"three";function y7([$,J,X,N,_,Q],V){let Y=-N,W=X,D=V($,J),O=_/2,K=Math.max(2,Math.round(_/3.6)),I=[];for(let B=0;B<=K;B++){let M=-O+0.15+(_-0.3)*B/K;for(let q of[-1,1]){let L=q*(Q/2-0.25),k=$+X*M+Y*L,G=J+N*M+W*L;I.push([k,Math.min(D,V(k,G)-0.03),G,M,L])}}return I}var u7={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},z3=48,B3=0.9,X0=1.12,M4=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],h7=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],U4=[0.25,0.2,0.06,0.24,0.28,0.1],l0={...x1,bikeExtras:{value:1},bikeScale:{value:0.05}},G4=`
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
${B8}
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
}`;function I4(){let $=[],J=[],X=[],N=[];function _(B,M,q,L,k,G,F){let w=[B,M,q,L];for(let S of[0,1,2,0,2,3])$.push(...w[S]),J.push(...k),N.push(G),X.push(...F?F[S]:[0,0])}_([-B3,0,0],[B3,0,0],[B3,X0,0],[-B3,X0,0],[0,0,1],0,[[-B3,0],[B3,0],[B3,X0],[-B3,X0]]);let Q=0.31,V=1.01;_([Q-0.02,V,-0.28],[Q+0.02,V,-0.28],[Q+0.02,V,0.28],[Q-0.02,V,0.28],[0,1,0],1),_([Q+0.02,V-0.025,-0.28],[Q+0.02,V-0.025,0.28],[Q+0.02,V+0.005,0.28],[Q+0.02,V+0.005,-0.28],[1,0,0],1),_([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let Y=0.47,W=0.79,D=0.8,O=0.99,K=0.17;_([Y,D,-K],[W,D,-K],[W,O,-K],[Y,O,-K],[0,0,-1],3),_([W,D,K],[Y,D,K],[Y,O,K],[W,O,K],[0,0,1],3),_([W,D,-K],[W,D,K],[W,O,K],[W,O,-K],[1,0,0],3),_([Y,D,K],[Y,D,-K],[Y,O,-K],[Y,O,K],[-1,0,0],3),_([Y,D,-K],[Y,D,K],[W,D,K],[W,D,-K],[0,1,0],3);let I=new i2.InstancedBufferGeometry;return I.setAttribute("position",new i2.Float32BufferAttribute($,3)),I.setAttribute("normal",new i2.Float32BufferAttribute(J,3)),I.setAttribute("uv",new i2.Float32BufferAttribute(X,2)),I.setAttribute("part",new i2.Float32BufferAttribute(N,1)),I}function _4($,J){let X=[],N=[],_=[],Q=[0.3,0.72,0.74],V=[0.17,0.55,0.47];for(let[W,D,O,K,I,B]of $){let M=-K,q=O,L=J(W,D),F=(s,h,x)=>[W+O*s+M*h,L+x,D+K*s+q*h],w=(s)=>2.3+0.55*Math.cos(Math.PI*s/B),S=(s,h,x,C)=>{let e=[h[0]-s[0],h[1]-s[1],h[2]-s[2]],Y1=[x[0]-s[0],x[1]-s[1],x[2]-s[2]],M1=[e[1]*Y1[2]-e[2]*Y1[1],e[2]*Y1[0]-e[0]*Y1[2],e[0]*Y1[1]-e[1]*Y1[0]],_1=Math.hypot(...M1)||1;if(M1[1]<0)M1.forEach((B1,C1)=>M1[C1]=-M1[C1]);for(let B1 of[s,h,x])X.push(...B1),N.push(...C),_.push(M1[0]/_1,M1[1]/_1,M1[2]/_1)},P=(s,h,x,C,e)=>{S(s,h,x,e),S(s,x,C,e)},j=I/2,d=6,f=[...Array(7)].map((s,h)=>-B/2+B*h/6);for(let s=0;s<6;s++){let[h,x]=[f[s],f[s+1]];P(F(-j,h,w(h)),F(j,h,w(h)),F(j,x,w(x)),F(-j,x,w(x)),Q)}let a=Math.max(2,Math.round(I/3.6)),W1=y7([W,D,O,K,I,B],J);for(let s=0;s<=a;s++){let h=-j+0.15+(I-0.3)*s/a;for(let x of[0,1]){let[,C,,,e]=W1[2*s+x],Y1=C-L;P(F(h-0.045,e,Y1),F(h+0.045,e,Y1),F(h+0.045,e,w(e)),F(h-0.045,e,w(e)),V),P(F(h,e-0.045,Y1),F(h,e+0.045,Y1),F(h,e+0.045,w(e)),F(h,e-0.045,w(e)),V)}for(let x=0;x<6;x++){let[C,e]=[f[x],f[x+1]];P(F(h-0.04,C,w(C)-0.12),F(h+0.04,C,w(C)-0.12),F(h+0.04,e,w(e)-0.12),F(h-0.04,e,w(e)-0.12),V)}}for(let s of[-1,1]){let h=s*(B/2-0.25);P(F(-j,h,w(h)-0.2),F(j,h,w(h)-0.2),F(j,h,w(h)-0.02),F(-j,h,w(h)-0.02),V)}}let Y=new i2.BufferGeometry;return Y.setAttribute("position",new i2.Float32BufferAttribute(X,3)),Y.setAttribute("color",new i2.Float32BufferAttribute(N,3)),Y.setAttribute("normal",new i2.Float32BufferAttribute(_,3)),Y.computeBoundingSphere(),Y}var O4=()=>new i2.ShaderMaterial({uniforms:x1,vertexColors:!0,side:i2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${B8}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function Q0($){let J=Math.sin($*12.9898)*43758.5453;return J-Math.floor(J)}function p7($,J,X,N){let _=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",Q=new i2.Group;Q.name="street-life",$.add(Q);let V=null,Y=!1,W=null,D=null,O=null,K=null,I=!1,B=null,M="",q=()=>_?null:u7[H8.tier];function L(){if(Y||V||!q())return;Y=!0,fetch("art/environment/street-life.json").then((S)=>{if(!S.ok)throw Error("street-life");return S.json()}).then((S)=>{if(V=S,k(),B)w(...B)}).catch((S)=>{Y=!1,console.warn("Street life",S)})}function k(){let S=[],P=[],j=[],d=[],f=[];for(let[x,C,e,Y1,M1,_1,B1,C1,u]of V.rows){let V1=U4[_1]??0.25;for(let O1=0;O1<M1;O1++){let k1=Q0(C1*31.7+O1*7.13+x*0.01);if(k1>B1)continue;let m1=Q0(k1*91.3+O1),X2=Q0(m1*57.1+C1),r1=x+e*O1*V.pitch+(X2-0.5)*0.08,m=C+Y1*O1*V.pitch,b=u+(m1-0.5)*0.32+(X2<0.08?Math.PI:0),c=(m1-0.5)*0.24,R1=r1+Math.cos(u)*c,D1=m+Math.sin(u)*c;S.push(R1),P.push(D1),j.push(X(R1,D1)),d.push(b);let a1=Q0(C1*3.1+Math.floor(O1/6)*17.7),Q2=a1<V1,t1=Q2?M4[Math.floor(a1/V1*3)%3]:h7[Math.floor(m1*h7.length*0.999)];f.push(Math.round(t1[0]*255),Math.round(t1[1]*255),Math.round(t1[2]*255),Q2||m1>0.62?255:0)}}W={px:Float32Array.from(S),pz:Float32Array.from(P),py:Float32Array.from(j),yaw:Float32Array.from(d),colour:Uint8Array.from(f),count:S.length},D=new Map;for(let x=0;x<W.count;x++){let C=Math.floor(W.px[x]/z3)+","+Math.floor(W.pz[x]/z3);if(!D.has(C))D.set(C,[]);D.get(C).push(x)}let a=I4(),W1=u7.high.count,s=new i2.InstancedBufferAttribute(new Float32Array(W1*4),4),h=new i2.InstancedBufferAttribute(new Uint8Array(W1*4),4,!0);if(s.setUsage(i2.DynamicDrawUsage),h.setUsage(i2.DynamicDrawUsage),a.setAttribute("iPose",s),a.setAttribute("iColor",h),a.instanceCount=0,O=new i2.Mesh(a,new i2.ShaderMaterial({uniforms:l0,vertexShader:G4,fragmentShader:D4,side:i2.DoubleSide})),O.frustumCulled=!1,O.visible=!1,Q.add(O),V.sheds.length)K=new i2.Mesh(_4(V.sheds,X),O4()),K.layers.enable(2),Q.add(K);F()}function G(S){if(!V||I===S)return;I=S;for(let P of V.hide)for(let j of J)if(j.architecture?.replace(P,S))break}function F(){let S=q();if(K)K.visible=!!S;if(G(!!S),!S&&O)O.visible=!1;M="",N()}function w(S,P){B=[S.clone(),P];let j=q();if(!j){if(O?.visible)O.visible=!1,N();return}if(!V){L();return}let d=P/Math.max(320,innerHeight);if(l0.bikeScale.value=d,P>j.span||d>0.12){if(O.visible)O.visible=!1,N();return}l0.bikeExtras.value=j.extras&&P<260?1:0;let f=P*1.35+20,a=f*0.2,W1=[Math.round(S.x/a),Math.round(S.z/a),Math.round(Math.log2(P)*4),j.count].join("/");if(W1===M){if(!O.visible)O.visible=!0,N();return}M=W1;let s=[],h=Math.floor((S.x-f)/z3),x=Math.floor((S.x+f)/z3),C=Math.floor((S.z-f)/z3),e=Math.floor((S.z+f)/z3);for(let C1=h;C1<=x;C1++)for(let u=C;u<=e;u++){let V1=D.get(C1+","+u);if(!V1)continue;for(let O1 of V1){let k1=Math.hypot(W.px[O1]-S.x,W.pz[O1]-S.z);if(k1<f)s.push(k1,O1)}}let Y1=[];for(let C1=0;C1<s.length;C1+=2)Y1.push(C1);if(Y1.length>j.count)Y1=Y1.sort((C1,u)=>s[C1]-s[u]).slice(0,j.count);let M1=O.geometry,_1=M1.attributes.iPose,B1=M1.attributes.iColor;Y1.forEach((C1,u)=>{let V1=s[C1+1];_1.array.set([W.px[V1],W.py[V1],W.pz[V1],W.yaw[V1]],u*4),B1.array.set(W.colour.subarray(V1*4,V1*4+4),u*4)}),M1.instanceCount=Y1.length,_1.clearUpdateRanges(),B1.clearUpdateRanges(),_1.addUpdateRange(0,Y1.length*4),B1.addUpdateRange(0,Y1.length*4),_1.needsUpdate=B1.needsUpdate=!0,O.visible=Y1.length>0,N()}return _8(()=>{if(V)F();else L();if(B)w(...B)}),L(),{group:Q,update:w,stats:()=>({loaded:!!V,bikes:W?.count||0,shown:O?.visible?O.geometry.instanceCount:0,sheds:V?.sheds.length||0})}}async function QJ($,J,X,N){let _=()=>$.isConnected,Q=(Z)=>$.querySelector("#"+Z),V=Q("orbit-status"),Y=Q("view"),W=Q("view")?.querySelector(".sky-wash"),D=Q("orbit-canvas"),O=Q("place"),K=O2.MathUtils.clamp,I=O2.MathUtils.degToRad,B=O2.MathUtils.radToDeg,M={clientWidth:0,clientHeight:0};function q(){M.clientWidth=Y.clientWidth,M.clientHeight=Y.clientHeight}q();let L=new URLSearchParams(location.search).get("pixel")==="1",k=window.CAMPUS,G=new Map([...window.PKU_BUILDINGS,...k.landscapes,...k.places].map((Z)=>[Z.id,Z])),F=new O2.Raycaster,w=new O2.Vector2,S;function P(Z){X?.(!1,Z)}let j=(Z)=>j8(Z,{tries:2,onRetry:(z,i)=>console.warn("Retrying map data",i,z?.message||z)}),d=n2("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:E8}),f=[p0("art/3d/",d),j(()=>P0()),n2("data/heritage-trees.json",{fetcher:E8}),n2("data/map-names.json",{fetcher:E8}),j(()=>P0("art/tsinghua/")),p0("art/tsinghua/",g3("catalog")),g3("places"),n2("art/environment/scene.json?v=20261203s",{fetcher:E8}),n2("art/environment/water-tiles.json",{fetcher:E8}),j(()=>Z7())],a=0,[W1,s,h,x,C,e,Y1,M1,_1,B1]=await Promise.all(f.map((Z)=>Z.then((z)=>{return N?.(30+Math.round(36*++a/f.length),"正在载入地形与道路"),z})));Promise.all([W1.geometry,e.geometry]).then(z5);let C1=W1.catalog,u=e.catalog,V1=(Z,z)=>Z>=s.info.bounds[0]&&z>=s.info.bounds[1]&&Z<=s.info.bounds[2]&&z<=s.info.bounds[3],O1={...s,info:{...s.info,labels:[...s.info.labels,...C.info.labels]},height:(Z,z)=>V1(Z,z)?s.height(Z,z):C.height(Z,z),set:(Z,z)=>{s.set(Z,z),C.set(Z,z)}},k1=new Set(u.models.filter((Z)=>Z.outside).map((Z)=>Z.id));for(let Z of Y1)if(!G.has(Z.id)&&!k1.has(Z.id))G.set(Z.id,{...Z,campus:"thu"});for(let Z of x){let z=G.get(Z.id);G.set(Z.id,{...z,...Z,name:Z.guide?Z.name:z?.name||Z.name,aliases:[...new Set([...Z.aliases||[],Z.name,z?.name].filter(Boolean))]})}a7(G),G.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let m1={...r7,...s7(C1)};C1.models=C1.models.filter((Z)=>!m1[Z.id]);for(let Z of Object.keys(m1))G.delete(Z);for(let[Z,z]of[[C1,s],[u,C]])for(let i of Z.models){let S1=Q5(i,z);i.origin[1]+=S1,i.bounds[1]+=S1,i.bounds[4]+=S1}try{S=await j8(()=>new O2.WebGLRenderer({canvas:D,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(Z){throw Object.assign(Error("WebGL initialization failed",{cause:Z}),{code:"graphics"})}d7(S.getContext());let X2=L&&new URLSearchParams(location.search).get("bake")==="1";if(X2)for(let Z of C3)Object.assign(u2(Z),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(X2)Y0("high","override");S.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let r1=new O2.WebGLRenderTarget(1,1);w5((Z)=>{let z=S.getRenderTarget();S.setRenderTarget(r1);try{return S.compileAsync(Z,b,m)}finally{S.setRenderTarget(z)}});let m=new O2.Scene;m.background=new O2.Color(15197654);let b=new O2.OrthographicCamera(-100,100,100,-100,0.1,1e4),c=new j0(b,D);function R1(Z){c.mouseButtons.LEFT=Z?O2.MOUSE.ROTATE:O2.MOUSE.PAN,c.mouseButtons.RIGHT=O2.MOUSE.ROTATE,Q("pan-mode").setAttribute("aria-pressed",String(!Z)),Q("rotate-mode").setAttribute("aria-pressed",String(Z));let z=L?"拖动平移":Z?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",i=L?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";Y.setAttribute("aria-label",(L?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?i:z+"。滚轮缩放。")),$.querySelector(".hint").textContent=z+"　/　滚轮缩放　/　点击建筑定位"}Q("pan-mode").onclick=()=>R1(!1),Q("rotate-mode").onclick=()=>R1(!0),R1(!1),c.minPolarAngle=I(25),c.maxPolarAngle=I(70),c.screenSpacePanning=!1,c.enableDamping=!1,c.rotateSpeed=0.65,c.zoomSpeed=1.05,c.zoomToCursor=!0;let D1=new Map([...C1.models,...u.models].map((Z)=>[Z.id,Z]));for(let Z of G.values()){let z=Z.members?.map((i)=>D1.get(i)).filter(Boolean);if(z?.length)Z.bounds=[0,1,2].map((i)=>Math.min(...z.map((S1)=>S1.bounds[i]))).concat([3,4,5].map((i)=>Math.max(...z.map((S1)=>S1.bounds[i]))))}for(let Z of C1.models)if(!G.has(Z.id))G.set(Z.id,{id:Z.id,name:o7,district:"建筑",unlisted:!0});let a1=new Intl.Collator("zh-CN",{numeric:!0}),Q2=new Set(k.places.map((Z)=>Z.id)),t1=new Map;for(let Z of[...G.values()].filter((z)=>!z.unlisted).sort((z,i)=>a1.compare(z.name,i.name))){let z=Q2.has(Z.id)?"校园地标":Z.district||"建筑";if(!t1.has(z)){let i=document.createElement("optgroup");i.label=z,t1.set(z,i)}t1.get(z).append(new Option(Z.name,Z.id))}if(t1.has("校园地标"))O.append(t1.get("校园地标"));for(let[Z,z]of t1)if(Z!=="校园地标")O.append(z);let K2=!1,e1=null,$2=0,T2=0,Q1,E1,l="",p1=!1,Y2,s1,H2,W2,B2,H,A=Q("place-card"),r=(Z,z)=>[39.992-z/111034.48,116.304+Z/85403.82];function $1(Z){let z=G.get(Z),i=D1.get(Z);if(i)return[i.origin[0],i.origin[2]];if(z?.bounds)return[(z.bounds[0]+z.bounds[3])/2,(z.bounds[2]+z.bounds[5])/2];if(z?.point)return z.point;let S1=N1.anchor(z);return[S1.x,S1.z]}function t(Z){let z=G.get(Z);if(!z){A.hidden=!0;return}let i=z.campus==="thu"||(z.district||"").startsWith("清华")?"清华大学":"北京大学",S1=Q2.has(z.id)?"校园地标":z.district||"建筑";Q("place-kicker").textContent=S1.includes("清华")||S1.includes("北大")||S1==="校园地标"?S1+" · "+i:i+" · "+S1,Q("place-name").textContent=z.name;let g1=i7(z,e7(z.name,z.aliases)),d1=Q("place-note");d1.textContent=g1,d1.hidden=!g1;let[h1,y2]=r(...$1(Z));A.dataset.coords=h1.toFixed(5)+", "+y2.toFixed(5);let h2=Q("place-copy");h2.lastChild.textContent="复制坐标",h2.title=A.dataset.coords,A.hidden=!1}function J1(Z){if(O.value=Z,O.selectedIndex<0)O.value=""}function G1(Z){if(Z===l&&A.hidden===!Z)return;if(l=Z,J1(Z),t(Z),Z&&!G.get(Z)?.unlisted)U1(Z)}function u1(){try{let Z=JSON.parse(localStorage.getItem("campus-recent-places-v1")||"[]");return Array.isArray(Z)?Z.filter((z)=>typeof z==="string"):[]}catch{return[]}}function U1(Z){try{localStorage.setItem("campus-recent-places-v1",JSON.stringify([Z,...u1().filter((z)=>z!==Z)].slice(0,5)))}catch{}}Q("place-close").onclick=()=>{G1(""),j2(),j1(),clearTimeout(E1),E1=setTimeout(I2,100)},Q("place-locate").onclick=()=>{if(l)I1(l)},Q("place-sun").onclick=()=>{let Z=Q("env-button");if(Z.getAttribute("aria-expanded")!=="true")Z.click()},Q("place-copy").onclick=async()=>{let Z=Q("place-copy"),z=Z.lastChild;try{await navigator.clipboard.writeText(A.dataset.coords),z.textContent="已复制"}catch{z.textContent=A.dataset.coords}clearTimeout(Z._reset),Z._reset=setTimeout(()=>{z.textContent="复制坐标"},1800)},new ResizeObserver(()=>{$.style.setProperty("--place-card-h",(A.hidden?0:A.offsetHeight)+"px")}).observe(A);let b1=new O2.Group;m.add(b1);let f1=D5(S),F1=I5(S.getContext()),Z2=u0(m,[...s.info.trees,...C.info.trees,...M1.extraTrees||[],...M1.streetTrees||[],...M1.avenueTrees||[]],j1,O1.height,M1.forms,()=>N2.invalidate(),H8.tier==="low"?new Set(M1.streetTrees||[]):new Set,M1.hedges||[]),N2=l5(m,S,Z2,M1,O1.height,j1,()=>{clearTimeout(E1),E1=setTimeout(I2,180)},Q,_),L1={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(Z)=>W2?.top(Z)},N1=X7(G,D1,Q2,O1,I1,Q("pins"),D,[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")]),M2=()=>200/b.zoom,x2=W5(S,_1,j1),t2=l7({onLost(){if(delete D.dataset.ready,cancelAnimationFrame($2),$2=0,x2.stop(),H8.source!=="override"){let Z=C3.indexOf(H8.tier);if(Z>0)Y0(C3[Z-1],"recovery")}P("context")},onRestored(){delete D.dataset.ready,f1.invalidate(),N2.invalidate(),j1()},onGiveUp:()=>P("graphics")});if(X2)window.__bake={look:(Z,z,i)=>P2(new O2.Vector3(Z,0,z),45,30,i),ready:()=>p1&&Boolean(D.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:S,scene:m,camera:b,controls:c,env:N2,frames:f1,drawScene:(Z)=>d2(Z),render:()=>T1(),motion:(Z)=>{c1=Z}};for(let Z of["input","change"])$.addEventListener(Z,()=>f1.invalidate(),!0);function d2(Z){let z=M2(),i=z>900,{farDetail:S1}=u2(),g1=i&&(S1===0||z>1500&&S1<2),d1=!g1?1:S1===0&&z>1500?4:2;s.merge(i,d1),C.merge(i,d1),Z2.coarse(g1),H2?.setWide(i),H?.setWide(i),Y2?.setWide(i),s1?.setWide(i),N2.focus(c.target,b);let h1=z>=350;if(h1)Y2?.shadowPass(!0),s1?.shadowPass(!0);try{N2.renderShadow(f1.damageDraw)}finally{if(h1)Y2?.shadowPass(!1),s1?.shadowPass(!1)}S.render(m,Z)}function K8(){if(p1&&K2&&_()&&!$2)T2=performance.now(),$2=requestAnimationFrame(T1)}let E=0,R=null,g=null,v=0,p=0,H1=[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")],q1=new Uint8Array(4096),n=new Map,K1=0;function w1(){let Z=S.getContext();if(!Z||S.getRenderTarget()||R||typeof Z.fenceSync!=="function"||Z.isContextLost())return;if(N3()){if(!K1)K1=setTimeout(function d1(){if(K1=N3()?setTimeout(d1,1000):0,!K1)K8()},1000);return}if(g!==Z)g=Z,n.clear();let z=D.getBoundingClientRect(),i=S.getPixelRatio(),S1=[];try{for(let d1 of H1){let h1=d1.getBoundingClientRect();if(!h1.width||h1.bottom<z.top||h1.top>z.bottom||h1.right<z.left||h1.left>z.right)continue;let y2=Math.min(32,Math.max(1,Math.round(h1.width*i))),h2=Math.min(32,Math.max(1,Math.round(h1.height*i))),k2=Math.round((h1.left-z.left+h1.width/2)*i-y2/2),w2=Math.round((z.bottom-h1.bottom+h1.height/2)*i-h2/2),C2=n.get(d1);if(!C2)C2=Z.createBuffer(),n.set(d1,C2),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,C2),Z.bufferData(Z.PIXEL_PACK_BUFFER,q1.byteLength,Z.STREAM_READ);else Z.bindBuffer(Z.PIXEL_PACK_BUFFER,C2);Z.readPixels(Math.max(0,k2),Math.max(0,w2),y2,h2,Z.RGBA,Z.UNSIGNED_BYTE,0),S1.push({surface:d1,buffer:C2,w:y2,h:h2})}}catch{return}finally{Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null)}if(!S1.length)return;let g1=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);Z.flush(),R={gl:Z,sync:g1,jobs:S1,at:performance.now()},setTimeout(l1,40)}function l1(){let{gl:Z,sync:z,jobs:i,at:S1}=R,g1=performance.now();if(Z.isContextLost()||Z!==S.getContext()){R=null;return}if(Z.getSyncParameter(z,Z.SYNC_STATUS)!==Z.SIGNALED){if(g1-S1>U0)v=g1+8000,D0(8000);setTimeout(l1,100);return}if((g1<v||N3())&&g1-p<500){setTimeout(l1,250);return}Z.deleteSync(z),R=null;let d1=performance.now();try{for(let{surface:h1,buffer:y2,w:h2,h:k2}of i){Z.bindBuffer(Z.PIXEL_PACK_BUFFER,y2),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,q1,0,h2*k2*4);let w2=0,C2=0,U8=0;for(let v8=0;v8<h2*k2*4;v8+=16){let G8=(q1[v8]*0.299+q1[v8+1]*0.587+q1[v8+2]*0.114)/255;w2+=G8,C2+=G8*G8,U8++}let J8=w2/U8,Z8=Math.sqrt(Math.max(0,C2/U8-J8*J8)),R8=J8<0.64&&(J8>0.1||Z8>0.06);if(window.__orbit)(window.__orbit.chrome??={})[h1.className.split(" ")[0]]={mean:+J8.toFixed(3),sd:+Z8.toFixed(3),dense:R8};if(h1.dataset.backdrop==="dense"!==R8)if(R8)h1.dataset.backdrop="dense";else delete h1.dataset.backdrop}}catch{}finally{Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null)}if(performance.now()-d1>50)v=performance.now()+8000,D0(8000)}function j1(){f1.invalidate(),K8()}j1.damage=(Z)=>{f1.damage(Z),K8()};function T1(){if($2&&!X2&&_()&&F1.full()){let k2=performance.now()-T2;if(k2>U0)G0(k2);$2=requestAnimationFrame(T1);return}if($2)G0(performance.now()-T2);if($2=0,!_())return;if(!t2.canDraw(S.getContext()))return;let Z=s.thematic,z=u2(),i=p1&&!X2&&H8.tier!=="low"&&Z.envPhysical.value&&Z.water.value&&Z.envIce.value<0.5&&M2()<850&&x2.eligible(b)?1-O2.MathUtils.smoothstep(M2(),600,850):0,S1=f1.capture(b,(k2)=>{O1.set("waterMask",!0),x1.envHeightMask.value=1;try{d2(k2)}finally{O1.set("waterMask",!1),x1.envHeightMask.value=0}},1,z.msaa,i>0?x2.reach(b):0,!X2&&H8.tier!=="low"),g1=performance.now();if(p=g1,clearTimeout(F2),f1.scissored&&!X2)F2=setTimeout(()=>{if(!c1&&!$2&&_()&&f1.fill())K8()},400);if(x2.present(b,S1,i),S1.drawn)F1.push();if(L1.center=c.target,N1.render(b,Y,M2(),l,L1),!c1&&g1-E>280)E=g1,w1();if(!D.dataset.ready)D.dataset.ready="true",V.textContent="",X?.(!0),k5();if(L1.coordinates){let{x:k2,z:w2}=c.target,[C2,U8,J8,Z8]=C.info.bounds,R8=k2>=C2&&k2<=J8&&w2>=U8&&w2<=Z8;Q("ground-readout").textContent=(116.304+k2/85403.82).toFixed(5)+"° E　"+(39.992-w2/111034.48).toFixed(5)+"° N"+(R8?"　地形约 "+(O1.height(k2,w2)+O1.info.datum).toFixed(1)+" m":"")}let d1=B(c.getAzimuthalAngle()),h1=90-B(c.getPolarAngle()),y2=B(Math.atan2(Math.sin(I(d1)),Math.sin(I(h1))*Math.cos(I(d1))));Q("north").style.transform="rotate("+y2+"deg)";{let k2=Q("angle"),w2=Math.round(h1)+"°";if(k2.value!==w2)k2.value=w2,k2.setAttribute("aria-label","俯角 "+w2),k2.title="俯角 "+w2+"（视线与地面的夹角）"}let h2=L?"":(0.12+0.88*O2.MathUtils.smoothstep(M2(),220,1500)).toFixed(2);if(W&&W.style.opacity!==h2)W.style.opacity=h2;D.dataset.azimuth=d1.toFixed(2),D.dataset.pitch=h1.toFixed(2),D.dataset.span=M2().toFixed(2)}let c1=!1,P1,V2=0,F2=0;function E2(){if(!p1||!K2||!_()||Q1)return;Q1=setTimeout(()=>{if(Q1=0,!_())return;b.updateMatrixWorld();let Z=M2()/Math.max(1,M.clientHeight),z=(M.clientWidth+M.clientHeight)*Z;for(let i of[s,C])i.detail(Z,c.target,z);H2?.detail(Z),Y2?.update(b,M,M2(),l),s1?.update(b,M,M2(),l),W2?.update(b,M,M2()),Z2.update(c.target,M2(),{azimuth:c.getAzimuthalAngle(),pitch:Math.PI/2-c.getPolarAngle(),aspect:b.right/b.top}),B2?.update(c.target,M2())},c1?150:85)}function I2(){if(!_())return;let Z=new URLSearchParams;if(N2.write(Z),l)Z.set("place",l);if(H8.source==="override")Z.set("quality",H8.tier);Z.set("at",[c.target.x,c.target.y,c.target.z].map((i)=>i.toFixed(1)).join(",")),Z.set("orbit",[B(c.getAzimuthalAngle()),90-B(c.getPolarAngle()),M2()].map((i)=>i.toFixed(1)).join(",")),history.replaceState(null,"","#"+Z),J?.();let z=Q("pixel-link");if(z.setAttribute("data-camera-link",""),z.href="index.html?pixel=1#"+Z,Q("atlas-link").href="pixel.html#"+Z,L)$.querySelector("nav [data-resume=orbit]").href="index.html#"+Z}function j2(){if(e1)e1=null,Z2.cut(null)}function L2(){if(e1&&(l!==e1.id||M2()>320||Math.hypot(c.target.x-e1.tx,c.target.z-e1.tz)>45))j2();G5(b,c,C.info.bounds),K8(),E2(),clearTimeout(E1),E1=setTimeout(I2,220)}c.addEventListener("change",L2);function P2(Z,z,i,S1,g1=20){c.maxPolarAngle=I(90-g1);let d1=I(L?45:z),h1=I(L?30:K(i,g1,65)),y2=3600;c.target.copy(Z),b.position.set(Z.x+y2*Math.sin(d1)*Math.cos(h1),Z.y+y2*Math.sin(h1),Z.z+y2*Math.cos(d1)*Math.cos(h1)),b.zoom=K(200/S1,c.minZoom,c.maxZoom),b.updateProjectionMatrix(),c.update(),L2()}let _2=new O2.Vector2;function l2(){if(!_())return;let{clientWidth:Z,clientHeight:z}=M,i=Z/z;b.left=-100*i,b.right=100*i,b.top=100,b.bottom=-100,c.minZoom=200/Math.max(5700,6000/i),c.maxZoom=50;let S1=u2(),g1=L?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,S1.maxDpr,Math.sqrt(S1.pixelBudget/(Z*z)));D.style.imageRendering=L?"pixelated":"auto";let d1=S.getSize(_2);if(S.getPixelRatio()!==g1||d1.x!==Z||d1.y!==z)S.setPixelRatio(g1),S.setSize(Z,z,!1);f1.invalidate(),b.updateProjectionMatrix(),L2()}c.addEventListener("start",()=>{if(clearTimeout(P1),c1)return;c1=!0,$.classList.add("manipulating"),W2?.motion(!0),N2.motion(!0)}),c.addEventListener("end",()=>{clearTimeout(P1),P1=setTimeout(()=>{if(c1=!1,$.classList.remove("manipulating"),W2?.motion(!1),N2.motion(!1),!_())return;E2(),K8()},360)});let g2=null,W8=null,a2=null,f2=()=>{return g2??=[...s.info.trees,...C.info.trees,...M1.extraTrees||[],...M1.streetTrees||[],...M1.avenueTrees||[]].map(([,Z,z,i])=>{let S1=O1.height(Z,z);return[Z,z,S1+8.3*i,S1+2.6*i,3.4*i]}),W8??=K3.flatMap((Z)=>Z.replaces.map((z)=>D1.get(z)).filter(Boolean).map((z)=>({id:z.id,bounds:z.bounds}))),{boxes:W8,trees:g2}},o2=null,X8=null;function m8(Z){if(o2)return o2[Z]||null;X8??=n2("data/building-fronts.json").then((z)=>{if(o2=z,a2&&l===a2.id&&a2.view?.equals(b.position)&&b.zoom===a2.zoom)I1(a2.id)},()=>{o2={}});return}function Z1(Z,z,i){if(!z||Y.clientWidth>=Y.clientHeight)return{};if(Z)return Z.roof?{roof:Z.roof,over:0,...Z.near?{least:Z.near}:{}}:{};return i<=d0+1?{roof:0.25,over:0.2}:{}}function I1(Z){if(Z==="thu/avenue"){i1("avenue");return}let z=G.get(Z),i=z?.bounds?z.members.map((G8)=>D1.get(G8)).filter(Boolean):null,S1=D1.get(Z)||(i?{bounds:z.bounds}:null);if(!z)return;G1(Z),a2=null,j2();let g1=K3.find((G8)=>G8.place===Z&&G8.at),d1,h1;if(S1)h1=S1.bounds,d1=i?new O2.Vector3((h1[0]+h1[3])/2,h1[1],(h1[2]+h1[5])/2):new O2.Vector3(...S1.origin);else if(g1){let[G8,y8]=g1.at,s8=O1.height(G8,y8),S8=g1.radius;d1=new O2.Vector3(G8,s8+1,y8),h1=[G8-S8*0.7,s8,y8-S8*0.7,G8+S8*0.7,s8+Math.max(3,Math.min(10,S8*0.6)),y8+S8*0.7]}else d1=N1.anchor(z),h1=[d1.x-3,d1.y-0.5,d1.z-3,d1.x+3,d1.y+3,d1.z+3];let y2=Math.max(0.95,Y.clientWidth/Y.clientHeight),h2=Math.hypot(h1[3]-h1[0],h1[5]-h1[2]),k2=h1[4]-h1[1],w2=Math.max(22,1.24*h2/y2,1.2*(h2*0.48+k2*0.85));if(!S1&&!g1)w2=Z==="relation/21716245"?320:135;let C2=g0(Z)||(i?.length?g0(i[0].id):null);if(C2?.phone&&Y.clientWidth<Y.clientHeight)C2={...C2,...C2.phone};let U8=!C2&&S1&&!i?m8(Z):null,J8=C2?C2.azimuth:U8?U8[2]:S1||g1?0:B(c.getAzimuthalAngle()),Z8=C2?C2.tilt:S1||g1?d0:Math.min(45,90-B(c.getPolarAngle())),R8=C2?.look||C2?.front||(U8?U8.slice(0,2):null);if(C2)w2=Math.max(w2,30);if(C2?.extent)w2=C2.extent;let v8=d1;if((S1||g1)&&!L){let G8=[Y2?.surfaces(),s1?.surfaces()].filter(Boolean);a2=G8.length<2||U8===void 0?{id:Z}:null;let y8=g7({meshes:G8,...f2()},(h1[0]+h1[3])/2,(h1[2]+h1[5])/2,Math.min(260,Math.max(90,w2*1.6)),new Set([Z,...(i||[]).map((r8)=>r8.id)])),s8=!!(C2||U8);if(!s8&&S1)J8=(h1[3]-h1[0]>=h1[5]-h1[2]?[0,180]:[-90,90]).map((d8)=>[d8,j3(y8,h1,d8,Z8,!1)+(d8===0||d8===-90?0:0.04)]).sort((d8,O3)=>d8[1]-O3[1])[0][0];let S8=C2?.tilt<K0,J3=S8?{azimuth:J8,pitch:Math.max(c0,Z8)}:b7(y8,h1,J8,K(Z8,K0,Z0),{turn:!0,maxPitch:Z0,turnLimit:C2?30:s8?45:90,trees:!s8,entrance:R8});if(Math.abs(J3.azimuth-J8)>20)R8=null;J8=J3.azimuth,Z8=J3.pitch;let x8=A1(),L8=f7(h1,J8,Z8,{entrance:R8,aspect:Y.clientWidth/Y.clientHeight,free:x8.free,shift:(x8.bottom-x8.top)/2/x8.height,extent:C2?.extent||0,least:C2?30:22,low:C2?.low,wall:C2?.wall,...Z1(C2,S1&&!i,Z8)});if(window.__orbit)window.__orbit.focus={id:Z,azimuth:J8,pitch:Z8,...L8};w2=L8.extent,v8=new O2.Vector3(...L8.target);let _3=C2?.look?C2.front:L8.entrance;L1.focusPin=C2?.front?{id:Z,pt:new O2.Vector3(_3[0],h1[4]+1.3,_3[1])}:null;let w3=j3(y8,h1,J8,Z8,!0,L8.entrance),Q3=S8||w3-j3(y8,h1,J8,Z8,!1,L8.entrance)>0.05;if(Q3||C2){let r8=I(J8);e1={id:Z,x:L8.entrance[0],z:L8.entrance[1],dx:Math.sin(r8),dz:Math.cos(r8),r:S8?K(0.45*L8.extent*Y.clientWidth/Y.clientHeight,4,40):K(0.3*L8.width,4,14),tx:L8.target[0],tz:L8.target[2],tan:Math.tan(I(Z8)),...S8?{back:6}:Q3?{}:{back:-12},length:Q3?K((S8?20:16)/Math.tan(I(Z8)),25,S8?80:60):0},Z2.cut(e1)}}if(P2(v8,J8,Z8,w2,Math.min(K0,Z8)),a2)a2.view=b.position.clone(),a2.zoom=b.zoom}let U=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],T=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],y=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],o=()=>Y.clientWidth<Y.clientHeight||Y.clientHeight<600;function A1(){let Z=Y.getBoundingClientRect(),z=0,i=0;for(let S1 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let g1=S1.getBoundingClientRect();if(!g1.height||g1.bottom<Z.top||g1.top>Z.bottom)continue;if((g1.top+g1.bottom)/2-Z.top<Z.height/2){if(!S1.matches(".location")||o()&&g1.width>0.35*Z.width)z=Math.max(z,g1.bottom-Z.top)}else i=Math.max(i,Z.bottom-g1.top)}if(!A.hidden){let S1=A.getBoundingClientRect(),g1=parseFloat(getComputedStyle(A).translate.split(" ")[1])||0;if(S1.height&&S1.width>0.5*Z.width)i=Math.max(i,Z.bottom-(S1.top-g1)+10)}return{height:Z.height,top:z,bottom:i,free:K((Z.height-z-i)/Z.height,0.45,1)}}function v1(Z,{pitch:z,from:i,to:S1,prefer:g1,side:d1,cost:h1,depth:y2=1.06}){let h2=Y.clientWidth/Y.clientHeight,k2=I(z),w2=null,{height:C2,top:U8,bottom:J8,free:Z8}=A1();for(let J3=i;J3<=S1;J3+=5){let x8=I(J3),L8=[Math.sin(x8)*Math.cos(k2),Math.sin(k2),Math.cos(x8)*Math.cos(k2)],_3=[Math.cos(x8),-Math.sin(x8)],w3=[L8[1]*-Math.sin(x8),L8[2]*Math.cos(x8)-L8[0]*-Math.sin(x8),-L8[1]*Math.cos(x8)],Q3=1/0,r8=-1/0,d8=1/0,O3=-1/0;for(let[J5,Z5]of Z){let K5=J5*_3[0]+Z5*_3[1],X5=J5*w3[0]+Z5*w3[2];Q3=Math.min(Q3,K5),r8=Math.max(r8,K5),d8=Math.min(d8,X5),O3=Math.max(O3,X5)}let e0=Math.max((O3-d8)*y2/Z8,(r8-Q3)*d1/h2),$5=e0*(1+h1*Math.abs(J3-g1));if(!w2||$5<w2.cost)w2={a:J3,cost:$5,extent:e0,cx:(Q3+r8)/2,cy:(d8+O3)/2,xs:_3,up:w3}}let{xs:R8,up:v8,cx:G8}=w2,y8=w2.cy+(U8-J8)/2/C2*w2.extent,s8=R8[0]*v8[2]-R8[1]*v8[0],S8=new O2.Vector3((G8*v8[2]-R8[1]*y8)/s8,0,(R8[0]*y8-G8*v8[0])/s8);P2(S8,w2.a,z,w2.extent)}function y1(){if(G1(""),o()){v1([...T,...y],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let Z=Y.clientWidth/Y.clientHeight;v1(U,{pitch:59,from:-40,to:50,prefer:10,side:Z<1?1.1:1.04,cost:Z<1?0.001:0.003})}function A2(){let Z=new URLSearchParams(location.hash.slice(1)),z=m1[Z.get("place")]||Z.get("place"),i=c7(location.hash);if(i)Y0(i,"override"),H8.source="override";if(Z.get("detail")==="lean"||Z.get("detail")==="full")m7(Z.get("detail")==="lean");N2.restore(Z);let S1=Z.get("at")?.split(",").map(Number),g1=Z.get("orbit")?.split(",").map(Number);if(S1?.length===3&&g1?.length===3&&[...S1,...g1].every(Number.isFinite)&&g1[2]>0){G1(G.has(z)?z:""),P2(new O2.Vector3(K(S1[0],C.info.bounds[0],C.info.bounds[2]),K(S1[1],-10,100),K(S1[2],C.info.bounds[1],C.info.bounds[3])),g1[0],g1[1],g1[2],K(g1[1],c0,20));return}if(Z.get("view")==="avenue"){i1("avenue");return}if(Z.get("view")==="thu"){i1("thu");return}if(Z.get("view")==="pku"){i1("pku");return}if(Z.get("view")==="all"){y1();return}if(G.has(z)){I1(z);return}y1()}function i1(Z){if(G1(""),Z==="all"){y1();return}if(Z==="avenue"){P2(new O2.Vector3(575,0,-950),0,64,Math.max(3470,850*Y.clientHeight/Y.clientWidth));return}if(o()){let z=Y.clientWidth<Y.clientHeight;if(Z==="thu")v1(y,{pitch:55,from:-25,to:25,prefer:10,side:z?0.92:1.06,cost:0.002});else v1(T,{pitch:z?60:55,from:-10,to:40,prefer:20,side:z?0.8:1.1,cost:0.002});return}if(Z==="thu")P2(new O2.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*Y.clientHeight/Y.clientWidth));else P2(new O2.Vector3(-130,0,0),38,53,Math.max(1680,2540*Y.clientHeight/Y.clientWidth))}Q("campus-view").onchange=(Z)=>{i1(Z.target.value),Z.target.value=""},s.onChange(j1),C.onChange(j1),m.add(s.mesh,C.mesh);let U2=0;function z2(){if(U2++,N?.(U2===2?96:85,U2===2?"正在绘制首帧":"正在组装校园建筑"),U2===2){if(N2.invalidate(),p1=!0,a2&&l===a2.id&&a2.view?.equals(b.position)&&b.zoom===a2.zoom)I1(a2.id)}E2(),j1()}Y2=m0(b1,W1,j1,z2,P,s.thematic,"art/3d/",_,(Z)=>G.get(Z)?.name),s1=m0(b1,e,j1,z2,P,C.thematic,"art/tsinghua/",_,(Z)=>G.get(Z)?.name);for(let[Z,z]of[[Y2,C1],[s1,u]])for(let i of z.models)if(i.outside)Z.replace(i.id,!0);if(W2=R7(b1,[{campus:"pku",models:C1.models,architecture:Y2},{campus:"thu",models:u.models,architecture:s1}],O1.height,j1,()=>N2.recast()),B2=p7(m,[{campus:"pku",architecture:Y2},{campus:"thu",architecture:s1}],O1.height,j1),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:Y2,thuArchitecture:s1,landmarks:W2,streetLife:B2,scene:m,camera:b,terrain:O1.height,catalogs:[C1,u]};H2=K7(m,s,j1,O1.height,B1,C.thematic);let q2=g5();H=b5(m,C,q2,j1),u5(H2.roads,O1.height,C.info.bounds,C,y5(),j1,()=>N2.recast()),Promise.allSettled([B1.heavy,q2,Z2.loaded]).then(j5);let S2,e2=new Promise((Z)=>{S2=Z});Promise.all([c3,e2]).then(()=>{let Z=[Y2,s1].filter((z)=>z.inView(b)).map((z)=>z.requestAppearance());return Promise.allSettled(Z)}).then(R5),N?.(74,"正在组装校园建筑");{let Z=new O2.WebGLRenderTarget(1,1);S.setRenderTarget(Z),S.compileAsync(m,b).catch(()=>{}).finally(()=>Z.dispose()),S.setRenderTarget(null)}let A8=Q("zone-legend"),s2=Q("zone-list"),T8=[[s,H2.data.districts],[C,C.info.districts]].flatMap(([Z,z])=>z.map((i,S1)=>{let g1=[1,3,5].map((h1)=>parseInt(i.color.slice(h1,h1+2),16)/255);Z.thematic.zoneColors.value[S1].set(...g1);let d1=document.createElement("button");return d1.type="button",d1.textContent=i.name,d1.style.setProperty("--zone",i.color),s2.append(d1),d1.setAttribute("aria-pressed","false"),d1.onclick=()=>{s2.querySelectorAll("button").forEach((C2)=>C2.setAttribute("aria-pressed",String(C2===d1))),s.set("activeZone",-1),C.set("activeZone",-1),Z.set("activeZone",S1+1),G1("");let[h1,y2,h2,k2]=i.bounds,w2=new O2.Vector3((h1+h2)/2,O1.height(...i.center),(y2+k2)/2);P2(w2,0,64,Math.max((h2-h1)*Y.clientHeight/Y.clientWidth,k2-y2)*1.28+35)},{name:i.name,pt:new O2.Vector3(i.center[0],O1.height(...i.center)+2,i.center[1])}}));function F8(){O1.set("activeZone",0),s2.querySelectorAll("button").forEach((Z)=>Z.setAttribute("aria-pressed","false")),y1()}Q("drive-arrows").onchange=(Z)=>{H2.guide.visible=Z.target.checked,H.guide.visible=Z.target.checked,j1()},Q("zone-all").onclick=F8,Q("districts").onchange=(Z)=>{let z=Z.target.checked;if(A8.hidden=!z,O1.set("districtView",z),L1.zones=z?T8:null,z)F8();c8(),j1()};let n8=new O2.BufferGeometry,i8=[];for(let[Z,z]of h.points)i8.push(Z,O1.height(Z,z)+0.15,z);n8.setAttribute("position",new O2.Float32BufferAttribute(i8,3));let m2=new O2.Points(n8,new O2.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));m2.visible=!1,m2.renderOrder=3,m.add(m2),new ResizeObserver(()=>{q(),l2()}).observe(Y),_8(()=>{l2(),E2(),j1()});function n1(Z,z=0){P2(c.target.clone(),B(c.getAzimuthalAngle())+Z,90-B(c.getPolarAngle())+z,M2(),90-B(c.maxPolarAngle))}function b2(Z){b.zoom=K(b.zoom*Z,c.minZoom,c.maxZoom),b.updateProjectionMatrix(),c.update(),L2()}O.onchange=()=>{let Z=O.value;if(Q("find-place").value)Q("find-place").value="",I3();Z?I1(Z):y1()},Q("fit").onclick=y1,Q("north").onclick=()=>n1(-B(c.getAzimuthalAngle())),Q("plus").onclick=()=>b2(1.35),Q("minus").onclick=()=>b2(0.7407407407407407),Q("turn-left").onclick=()=>n1(-45),Q("turn-right").onclick=()=>n1(45);let V8=Q("map-layers"),f8=Q("layers-button"),N8;function w8(Z){if(o3(V8,f8,Z),!Z)return;let z=G.get(l),i=Q("place-evidence");if(i.replaceChildren(),!z?.source)return;N8??=fetch("data/appearance-references.json").then((S1)=>{if(!S1.ok)throw Error(S1.status);return S1.json()}).catch(()=>{return N8=null,{}}),N8.then((S1)=>{let g1=S1[z.id];if(!g1||l!==z.id||V8.hidden||!i.isConnected)return;let d1=document.createElement("p");if(d1.textContent=g1.note+" ",g1.url){let h1=document.createElement("a");h1.href=g1.url,h1.target="_blank",h1.rel="noreferrer",h1.textContent="复核资料",d1.append(h1)}i.querySelector("[data-appearance]")?.remove(),d1.dataset.appearance="",i.append(d1)}),i.append(document.createTextNode(z.name+(z.heightNote?" · "+z.heightNote:"")+"。"+(z.formNote||"")+" "));for(let[S1,g1]of[[z.source,"位置来源"],[z.guide,z.heightNote?"标高依据":"校方导览"],[z.formSource,"立面资料"]]){if(!S1||!/^https?:/.test(S1))continue;let d1=document.createElement("a");d1.href=S1,d1.target="_blank",d1.rel="noreferrer",d1.textContent=g1,i.append(d1," ")}}f8.onclick=()=>w8(f8.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(Z)=>{if(!V8.hidden&&!V8.contains(Z.target)&&!f8.contains(Z.target)&&!(l3()&&Z.target.closest("#orbit-canvas,#pins"))&&!Z.target.closest(".zoom,.orientation"))w8(!1)}),f8.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")w8(!1)}),V8.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")w8(!1),f8.focus()});function c8(){let Z=Number(Q("basemap").value),z=Z===0,i=z&&!L1.contours;Q("terrain-note").hidden=!L1.contours,L1.flat=!i,N2.physical(i&&!Q("districts").checked&&!V8.querySelector("[data-layer=canopyHeights]").checked&&!V8.querySelector("[data-layer=compareWater]").checked),O1.set("baseline",Z),b1.visible=i;let S1=V8.querySelector("[data-layer=roads]").checked;if(H2.roads.visible=z&&S1,H.roads.visible=i&&S1,H2.sports.visible=z,H.sports.visible=i,Z2.group.visible=i&&Q("trees").checked,Q("trees").disabled=!i,Q("outline-control").hidden=z,Q("baseline-credit").hidden=z,Q("raster-credit").hidden=z,Q("raster-credit").textContent=Z===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",Z===3)Q("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(Z===1)Q("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(Z===2)Q("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";j1()}Q("source-photo").addEventListener("click",()=>{let{x:Z,z}=c.target,i=Math.max(55,Math.min(650,M2()*0.54)),S1=[116.304+(Z-i)/85403.82,39.992-(z+i)/111034.48,116.304+(Z+i)/85403.82,39.992-(z-i)/111034.48],g1=new URLSearchParams({bbox:S1.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});Q("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+g1}),Q("imagery-link").addEventListener("click",()=>{let{x:Z,z}=c.target,i=new URL("https://www.arcgis.com/apps/mapviewer/index.html");i.search=new URLSearchParams({basemap:"satellite",center:[116.304+Z/85403.82,39.992-z/111034.48].map((S1)=>S1.toFixed(6)).join(","),level:"18"}),Q("imagery-link").href=i.href}),Q("basemap").onchange=c8,Q("outlines").onchange=(Z)=>{O1.set("outlines",Z.target.checked),j1()},Q("trees").onchange=c8,Q("name-density").onchange=(Z)=>{L1.density=Z.target.value,j1()},Q("history-trees").onchange=(Z)=>{m2.visible=Z.target.checked,Q("history-legend").hidden=!m2.visible,j1()},Q("coordinates").onchange=(Z)=>{L1.coordinates=Z.target.checked,Q("ground-readout").hidden=!Z.target.checked,Q("map-centre").hidden=!Z.target.checked,j1()},Q("laser-points").onchange=(Z)=>{L1.laser=Z.target.checked,j1()};for(let Z of V8.querySelectorAll("[data-layer]"))Z.onchange=()=>{let z=Z.dataset.layer;if(O1.set(z,Z.checked),z==="roads")H2.roads.visible=Z.checked&&Number(Q("basemap").value)===0,H.roads.visible=H2.roads.visible&&!L1.contours;if(z==="contours")L1.contours=Z.checked,Q("height-legend").hidden=!Z.checked,c8();if(z==="canopyHeights"||z==="compareWater")c8();if(z==="canopyHeights")Q("canopy-legend").hidden=!Z.checked;if(z==="compareWater")Q("water-legend").hidden=!Z.checked;j1()};Q("contour-step").onchange=(Z)=>{L1.interval=Number(Z.target.value),O1.set("interval",L1.interval),V8.querySelector("[data-layer=contours]").checked=!0,O1.set("contours",!0),L1.contours=!0,Q("height-legend").hidden=!1,c8(),j1()};let M8=Q("find-place"),k3=[...O.options].filter((Z)=>Z.value),o0=new Map(k3.map((Z)=>[Z.value,Z])),$6=(Z)=>!!K3.find((z)=>z.place===Z||z.replaces.includes(Z)||z.clip?.model===Z)||!!G.get(Z)?.members?.some((z)=>K3.some((i)=>i.replaces.includes(z))),J6=t7(k3.map((Z)=>G.get(Z.value)||{id:Z.value,name:Z.textContent}),{landmark:$6,featured:(Z)=>Q2.has(Z.id)||!!Z.major,locate:(Z)=>{let z=D1.get(Z.id),i=z?z.origin:N1.anchor(Z);return z?[i[0],i[2]]:[i.x,i.z]}}),Z6=(Z,z,i)=>{let S1=!1;for(let g1=0,d1=Z.length-1;g1<Z.length;d1=g1++){let[h1,y2]=Z[g1],[h2,k2]=Z[d1];if(y2>i!==k2>i&&z<(h2-h1)*(i-y2)/(k2-y2)+h1)S1=!S1}return S1},n0=(Z,z)=>{let i=new O2.Vector3(Z,0,z).project(b);return Math.abs(i.x)<1&&Math.abs(i.y)<1},K6=()=>{let{x:Z,z}=c.target;if(n0(-450,150)&&n0(2100,-1100))return{campus:null};return{campus:Z6(y,Z,z)?"thu":"pku",at:[Z,z]}},i0={thu:"清华",pku:"北大"},D3=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),Q8=Q("place-matches"),V0=new Map(k3.map((Z)=>[Z,Z.parentElement])),h3=!1;function s0(Z){if(!Z)return;if(M8.value="",Q8.hidden=!0,I3(),I1(Z.value),M8.blur(),Q8.contains(document.activeElement))Y.focus({preventScroll:!0})}function I3(){let Z=M8.value.trim().toLowerCase(),z=K6(),i=Z?J6(Z,z).map((g1)=>o0.get(g1.id)):k3,S1=Z?[]:u1().map((g1)=>o0.get(g1)).filter(Boolean);if(!Q8.hidden)Q8.hidden=!Z&&!S1.length;if((Z||S1.length)&&document.activeElement===M8){Q8.replaceChildren();let g1=new Map;if(!Z)g1.set("最近",S1);for(let d1 of Z?i.slice(0,8):[]){let h1=G.get(d1.value)?.campus==="thu"?"thu":"pku",y2=V0.get(d1).label,h2=h1===z.campus||y2.includes(i0[h1])?y2:y2+" · "+i0[h1];if(!g1.has(h2))g1.set(h2,[]);g1.get(h2).push(d1)}for(let[d1,h1]of g1){let y2=document.createElement("div");y2.className="match-section",y2.setAttribute("role","presentation"),y2.textContent=d1,Q8.append(y2);for(let h2 of h1){let k2=document.createElement("button");k2.type="button";let w2=document.createElement("i"),C2=document.createElement("span"),U8=document.createElement("b");w2.className="match-glyph",w2.setAttribute("aria-hidden","true"),w2.innerHTML=M5(h2.textContent,V0.get(h2).label);let J8=G.get(h2.value),Z8=n7(J8||{name:""})?.name;U8.textContent=h2.textContent+(Z8&&!J8.name.includes(Z8)?" · "+Z8:""),C2.append(U8),k2.append(w2,C2),k2.title=U8.textContent,k2.setAttribute("aria-label",U8.textContent+"，"+d1),k2.onclick=()=>s0(h2),Q8.append(k2)}}if(Z&&!i.length){let d1=document.createElement("p");d1.textContent="没有匹配的地点",Q8.append(d1)}if(!D3.matches){let d1=M8.closest(".location");Q8.style.top=d1.offsetTop+d1.offsetHeight+8+"px",Q8.style.left=d1.offsetLeft+"px",Q8.style.width=Math.max(d1.offsetWidth,340)+"px"}Q8.hidden=!1}if(!D3.matches||h3){if(Z||h3){for(let g1 of t1.values())g1.replaceChildren();for(let g1 of D3.matches?k3:i)V0.get(g1).append(g1)}h3=!!Z&&!D3.matches,O.options[0].textContent=Z&&!i.length?"没有匹配的地点":"浏览校园",J1(h3?"":l)}return i[0]}function r0(){if(D3.matches&&document.activeElement===M8)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",r0),M8.onfocus=()=>{r0(),I3()},M8.oninput=I3,M8.onkeydown=(Z)=>{if(Z.isComposing)return;if(Z.key==="Enter")s0(I3()),Z.preventDefault();if(Z.key==="ArrowDown"&&!Q8.hidden)Z.preventDefault(),Q8.querySelector("button")?.focus();if(Z.key==="Escape")Q8.hidden=!0,M8.blur()};let a0=(Z)=>{if(!Q8.contains(Z.relatedTarget)&&Z.relatedTarget!==M8)Q8.hidden=!0};M8.addEventListener("focusout",a0),Q8.addEventListener("focusout",a0),Q8.onkeydown=(Z)=>{if(Z.key==="Escape"){M8.focus(),Q8.hidden=!0;return}if(Z.key==="ArrowDown"||Z.key==="ArrowUp"){Z.preventDefault();let z=[...Q8.querySelectorAll("button")],i=z.indexOf(Z.target);(Z.key==="ArrowDown"?z[i+1]:z[i-1]||M8)?.focus()}},D3.addEventListener("change",()=>{Q8.hidden=!0,I3()});let X3=null;D.addEventListener("pointerdown",(Z)=>{X3=Z.isPrimary&&Z.button===0&&!Z.shiftKey?[Z.clientX,Z.clientY]:null}),D.addEventListener("pointercancel",()=>X3=null),D.addEventListener("pointermove",(Z)=>{if(X3&&Math.hypot(X3[0]-Z.clientX,X3[1]-Z.clientY)>4)X3=null});function t0(Z,z){if(!p1||!b1.visible)return;let i=D.getBoundingClientRect();w.set((Z-i.left)/i.width*2-1,1-(z-i.top)/i.height*2),F.setFromCamera(w,b);let S1=[Y2.pick(F),s1.pick(F),W2.pick(F)].filter(Boolean).sort((g1,d1)=>g1.distance-d1.distance)[0];if(S1)I1(S1.id)}D.addEventListener("pointerup",(Z)=>{if(X3)t0(Z.clientX,Z.clientY);X3=null});let X6=B5(D,{read:()=>({x:c.target.x,z:c.target.z,heading:B(c.getAzimuthalAngle()),pitch:90-B(c.getPolarAngle()),span:M2()}),apply:(Z)=>P2(new O2.Vector3(Z.x,c.target.y,Z.z),Z.heading,Z.pitch,Z.span),limits:()=>({min:200/c.maxZoom,max:200/c.minZoom}),fixed:()=>L,start:()=>c.dispatchEvent({type:"start"}),end:()=>c.dispatchEvent({type:"end"}),pick:t0});return window.addEventListener("keydown",(Z)=>{if(!_()||Z.target.closest?.("select,input,a,button")||Z.ctrlKey||Z.metaKey)return;switch(Z.key){case"ArrowLeft":n1(-10);break;case"ArrowRight":n1(10);break;case"ArrowUp":n1(0,5);break;case"ArrowDown":n1(0,-5);break;case"+":case"=":b2(1.25);break;case"-":b2(0.8);break;case"Home":y1();break;default:return}Z.preventDefault()}),D.addEventListener("webglcontextlost",(Z)=>{Z.preventDefault(),t2.lose()}),D.addEventListener("webglcontextrestored",()=>t2.restore()),{resume(Z){let z=new URLSearchParams(location.search).get("pixel")==="1",i=z&&new URLSearchParams(location.search).get("panel")==="weather"&&(!K2||Z);L=z,c.enableRotate=!L,$.classList.toggle("fixed-projection",L),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",L);for(let g1 of $.querySelectorAll("nav a"))if(g1.dataset.resume===(L?"pixel":"orbit"))g1.setAttribute("aria-current","page");else g1.removeAttribute("aria-current");if(L)R1(!1);else R1(Q("rotate-mode").getAttribute("aria-pressed")==="true");if(Q("north").disabled=L,L)document.title="云上校园 · 等距模式";if(clearTimeout(V2),N2.resume(),q(),l2(),!K2)P2(new O2.Vector3,40,34,320),K2=!0,Z=!0;if(Z)A2();if(S2(),i&&Q("env-panel").hidden)Q("env-button").click();I2(),E2(),j1()},suspend(){if(X6.cancel(),N2.suspend(),clearTimeout(V2),V2=setTimeout(()=>f1.release(),1e4),x2.release(),clearTimeout(P1),c1=!1,$.classList.remove("manipulating"),W2?.motion(!1),N2.motion(!1),clearTimeout(E1),clearTimeout(Q1),Q1=0,cancelAnimationFrame($2),$2=0,w8(!1),Q("env-button").getAttribute("aria-expanded")==="true")Q("env-button").click()},flush:I2}}export{QJ as mountOrbit};
