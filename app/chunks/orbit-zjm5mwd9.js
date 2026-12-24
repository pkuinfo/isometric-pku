import{a as Z3,b as U5,c as a6,d as t6,e as e6,f as $7,g as J7}from"./app-mnbkwz3q.js";import{la as K0,ma as C8,na as p2,oa as s6,pa as r6,qa as o0}from"./app-30d1np1q.js";import{ra as O0,sa as l5,ta as y3,ua as G3,wa as U3,xa as A0}from"./app-fr2tmrv7.js";import{La as n3,Ma as K3,Na as r2,Oa as v2,Pa as o6,Qa as h3,Ra as N8,Sa as n6,Ta as i6,Va as i3}from"./app-a9wqzzbb.js";import{qc as Y1}from"./app-8vzr3mbb.js";function Y5($,J){let X=J.info.offsets[$.id]??J.height($.origin[0],$.origin[2]),[B,I,Y,W,H,M]=$.bounds;if((W-B)*(M-Y)<30&&H-I<8){let O=[0,0.5,1].flatMap((K)=>[0,0.5,1].map((_)=>J.height(B+(W-B)*K,Y+(M-Y)*_))),A=I+X-Math.max(...O);if(A>0.15)X-=A}return X}function Q5($,J,X,B,I){let Y=X.heading*Math.PI/180,W=X.span/I,H=($-B/2)*W,M=(J-I/2)*W/Math.sin(X.pitch*Math.PI/180);return[H*Math.cos(Y)+M*Math.sin(Y),M*Math.cos(Y)-H*Math.sin(Y)]}function H5([$,J]){let X=J.x-$.x,B=J.y-$.y;return{x:($.x+J.x)/2,y:($.y+J.y)/2,distance:Math.max(1,Math.hypot(X,B)),angle:Math.atan2(B,X)}}function H7($,J,X){if(X)return"transform";let[B,I]=J.map((H,M)=>({x:H.x-$[M].x,y:H.y-$[M].y})),Y=Math.hypot(B.x+I.x,B.y+I.y)/2,W=Math.hypot(B.x-I.x,B.y-I.y)/2;if(Y>=5&&Y>W*1.4&&B.x*I.x+B.y*I.y>0)return"orbit";if(W>=5)return"transform";return null}function V7($,J,X,B,I,Y,W,H){let M={...$},O=J[0],A=X[0];if(X.length===2){if(O=H5(J),A=H5(X),B==="orbit")return M.heading-=(A.x-O.x)*0.3,M.pitch=Math.max(20,Math.min(65,$.pitch-(A.y-O.y)*0.22)),M;M.span=Math.min(H.max,Math.max(H.min,$.span*O.distance/A.distance));let N=A.angle-O.angle;if(!I)M.heading+=Math.atan2(Math.sin(N),Math.cos(N))*180/Math.PI}let K=Q5(O.x,O.y,$,Y,W),_=Q5(A.x,A.y,M,Y,W);return M.x+=K[0]-_[0],M.z+=K[1]-_[1],M}function V5($,{read:J,apply:X,limits:B,fixed:I,start:Y,end:W,pick:H}){let M=new Map,O=[],A=[],K=null,_=null,N=0,G=()=>Array.from(M.values());function C(){if(cancelAnimationFrame(N),N=0,!M.size||M.size>2)return;let k=G();if(k.every((F,o)=>F.x===O[o].x&&F.y===O[o].y))return;if(k.length===2){let F=H7(A,k,I());if(F)K=F,A=k;if(!K)return}if(k.length===1&&_)return;X(V7(J(),O,k,K,I(),$.clientWidth,$.clientHeight,B())),O=k}function L(){O=G(),A=O,K=null}function v(k){let F=$.getBoundingClientRect();return{x:k.clientX-F.left,y:k.clientY-F.top}}function P(k){if(k.pointerType!=="touch")return;k.stopImmediatePropagation(),C();let F=v(k);if(_=M.size===0?F:null,!M.size)Y();M.set(k.pointerId,F),$.setPointerCapture(k.pointerId),L()}function E(k){if(!M.has(k.pointerId))return;k.stopImmediatePropagation();let F=v(k);if(_&&Math.hypot(_.x-F.x,_.y-F.y)>4)_=null;if(M.set(k.pointerId,F),!N)N=requestAnimationFrame(C)}function w(k){if(!M.has(k.pointerId))return;if(k.stopImmediatePropagation(),k.type==="pointerup")E(k);else _=null;if(C(),M.delete(k.pointerId),L(),!M.size){if(W(),_)H(k.clientX,k.clientY)}_=null}function S(){cancelAnimationFrame(N),N=0,_=null;let k=[...M.keys()];M.clear(),L();for(let F of k)if($.hasPointerCapture(F))$.releasePointerCapture(F);if(k.length)W()}for(let[k,F]of Object.entries({pointerdown:P,pointermove:E,pointerup:w,pointercancel:w,lostpointercapture:w}))$.addEventListener(k,F,!0);return window.addEventListener("blur",S),{cancel:S}}import*as s2 from"three";var W3=[-2700,-4200,4400,2400];import*as y2 from"three";var R1={envSun:{value:new y2.Vector3(0,1,0)},envBeam:{value:new y2.Vector3(1,1,1)},envSky:{value:new y2.Vector3(0.7,0.7,0.7)},envGround:{value:new y2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new y2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLandMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new y2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new y2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new y2.Vector4},envPhenology:{value:new y2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new y2.Vector3},envGlow:{value:new y2.Vector3},envFocus:{value:new y2.Vector3},envEye:{value:new y2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envShadowNear:{value:null},envNearMatrix:{value:new y2.Matrix4},envNearInfo:{value:new y2.Vector4(1,0,0,0)},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new y2.Matrix4},envTopInfo:{value:new y2.Vector4(640,200,0,0)},envHeightMask:{value:0}},W7=[0.085,0.16,0.33],B7=[0.05,0.06,0.07];function W0($,J){let X=Math.max($,-3),B=1/(Math.sin(X*Math.PI/180)+0.15*Math.pow(X+3.885,-1.253));return W7.map((I,Y)=>Math.exp(-(I+B7[Y]*(1+4*J))*B))}var N5=($,J,X)=>{return $=Math.min(1,Math.max(0,($-J)/(X-J))),$*$*(3-2*$)},B0=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function M0({alt:$,cloud:J,rain:X,snow:B,haze:I,day:Y,twilight:W,daylight:H}){let M=(d,y)=>Math.exp(-(((Y-d)/y)**2)),O=M(205,60),A=M(15,50)+M(365,50),K=0.08+0.1*O-0.03*A+0.6*I+0.15*X,_=W0(60,K),N=W0(Math.max($,-1),K).map((d,y)=>(d/_[y])**0.6),G=W0(Math.max($,6),K).map((d,y)=>(d/_[y])**0.6),C=B0(G),L=[1.42,0.88,0.47],v=1-N5($,-1,7),P=G.map((d,y)=>d/C*(1-v)+L[y]*v),E=N5($,-1,0.6),w=Math.max(B0(N),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),S=0.92+0.06*H,k=P.map((d)=>S*d*w*E*(1-J*0.94)),F=J*W*(0.3+0.08*H-0.07*X+0.06*B),o=(0.72-0.14*H*(1-J))*(1-J)+J,f=[(0.46+0.1*W+0.3*H)*o+F,(0.55+0.09*W+0.255*H)*o+F*0.97,(0.69+0.03*W+0.22*H)*o+F*0.9],i=B0(f),M1=Math.min(1,K*0.9+I*0.6);f=f.map((d,y)=>d*(1-M1)+i*[1.03,1,0.96][y]*M1);let N1=f.map((d,y)=>d*[0.7,0.66,0.56][y]+k[y]*0.16*[1,0.96,0.88][y]);return{beam:k,sky:f,ground:N1}}function W5($,J,X){let B=null,I=0,Y=new y2.OrthographicCamera;Y.layers.set(2);let W=new y2.Color(16777215);return{render(H,M,O,A){if(I!==O)B?.dispose(),B=new y2.WebGLRenderTarget(O,O,{minFilter:y2.NearestFilter,magFilter:y2.NearestFilter,generateMipmaps:!1}),I=O;let K=new y2.Box3().setFromPoints(M),_=K.getCenter(new y2.Vector3);Y.position.set(_.x,K.max.y+10,_.z),Y.up.set(0,0,-1),Y.lookAt(_.x,K.min.y,_.z),Y.updateMatrixWorld();let N=Math.max(K.max.x-K.min.x,K.max.z-K.min.z);Object.assign(Y,{left:-N/2,right:N/2,top:N/2,bottom:-N/2,near:1,far:K.max.y-K.min.y+20}),Y.updateProjectionMatrix(),J.envTopMatrix.value.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),J.envTopInfo.value.set(N,Y.far-Y.near,0,0);let{background:G,overrideMaterial:C}=H,L=$.getRenderTarget();H.background=W,H.overrideMaterial=X;let v=(P)=>{$.setRenderTarget(P),$.render(H,Y)};if(A)A(B,v);else v(B);$.setRenderTarget(L),H.overrideMaterial=C,H.background=G,J.envTop.value=B.texture},dispose(){B?.dispose(),J.envTop.value=null}}}var K8=`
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
`;var M7=40;function B5($,J,X){let B=new s2.Scene,I=new s2.Camera,Y=new s2.Frustum,W=new s2.Matrix4,H=J.map(([E,w])=>new s2.Box3(new s2.Vector3(E,-12,w),new s2.Vector3(E+64,20,w+64))),M=matchMedia("(prefers-reduced-motion: reduce)"),O={...R1,frame:{value:null},crop:{value:new s2.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new s2.Matrix4},upUV:{value:new s2.Vector2},ceiling:{value:1},texel:{value:new s2.Vector2(1,1)}},A=new s2.Vector4,K=new s2.ShaderMaterial({uniforms:O,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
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
      }`}),_=new s2.Mesh(new s2.PlaneGeometry(2,2),K);_.frustumCulled=!1,B.add(_);let N,G;function C(){clearTimeout(N),cancelAnimationFrame(G)}function L(){if(document.hidden||!O.frame.value)return;if(O.seconds.value=performance.now()/1000,$.render(B,I),O.waves.value>0&&!M.matches)N=setTimeout(()=>{G=requestAnimationFrame(L)},40)}function v(E){return E.updateMatrixWorld(),Y.setFromProjectionMatrix(W.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse)),H.some((w)=>Y.intersectsBox(w))}function P(){if(C(),!document.hidden)X()}return M.addEventListener("change",P),document.addEventListener("visibilitychange",P),{reach(E){return E.updateMatrixWorld(),A.set(0,1,0,0).applyMatrix4(E.matrixWorldInverse),2*M7*Math.abs(A.y)},eligible(E){return!M.matches&&!document.hidden&&v(E)},present(E,w,S){C(),O.frame.value=w.texture,O.crop.value.copy(w.crop),O.ceiling.value=w.ceiling??1;let k=w.texture.image;if(k?.width)O.texel.value.set(1/k.width,1/k.height);O.waves.value=S,O.toWorld.value.multiplyMatrices(E.matrixWorld,E.projectionMatrixInverse),A.set(0,1,0,0).applyMatrix4(E.matrixWorldInverse).applyMatrix4(E.projectionMatrix),O.upUV.value.set(A.x*0.5,A.y*0.5),L()},stop:C,release(){C(),O.frame.value=null}}}var k8=($)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+$+"</svg>",U7={gate:k8('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6a3 3 0 0 1 6 0v6"/><path d="M3 20h18"/>'),library:k8('<path d="M5 4.5h4.5a2.5 2.5 0 0 1 2.5 2.5v13a2 2 0 0 0-2-2H5z"/><path d="M19 4.5h-4.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h5z"/>'),water:k8('<path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),food:k8('<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.2 1.3-3.5 3.7-3.5 7v3H17"/>'),sport:k8('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/><path d="M6 6c3 2.5 3 9.5 0 12M18 6c-3 2.5-3 9.5 0 12"/>'),home:k8('<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'),monument:k8('<path d="M10 3h4l1 13H9z"/><path d="M7 16h10v4H7z"/><path d="M5 20h14"/>'),garden:k8('<path d="M12 21v-7"/><path d="M12 14c-4 0-6.5-2.8-6.5-6.5C9.5 7.5 12 10 12 14Z"/><path d="M12 14c4 0 6.5-2.8 6.5-6.5-4 0-6.5 2.5-6.5 6.5Z"/>'),hall:k8('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>'),station:k8('<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9.5 14h.01M14.5 14h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4"/>'),building:k8('<path d="M5 20.5V5.5l7-2v17M12 7.5l7 2v11"/><path d="M8 8h1M8 11h1M8 14h1M15 12h1M15 15h1"/><path d="M3 20.5h18"/>'),road:k8('<path d="M8 3.5 5 20.5M16 3.5l3 17"/><path d="M12 4v2.5M12 10.5v3M12 17.5v3"/>'),pin:k8('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>')},G7=[["station",/站|地铁|出口/],["road",/路$|街$|大道|道路|胡同/],["gate",/[东西南北]门|校门|门$/],["library",/图书馆|书馆|档案馆|书店/],["water",/湖|池|河|塘|泉|溪|水/],["food",/食堂|餐厅|饭|咖啡|面包|超市|小吃|美食/],["sport",/体育|运动|球场|操场|游泳|田径|健身|网球|篮球|足球/],["home",/宿舍|公寓|斋|学生.*楼|家属|住宅|楼群|园区|里$/],["monument",/像$|碑|塔|钟|亭|雕|石舫|华表|日晷/],["garden",/园$|花园|林|山|岛|草坪/],["hall",/讲堂|礼堂|剧院|博物馆|纪念馆|艺术馆|展览|音乐厅/],["building",/楼|馆|院|中心|所|厅|堂|室|部|系/]];function D7($="",J=""){for(let X of[$,J])for(let[B,I]of G7)if(I.test(X))return B;return"pin"}function M5($,J){return U7[D7($,J)]}function G5($,J,X){let[B,I,Y,W]=U5.bounds,H=360,M=J.getAzimuthalAngle(),O=J.getPolarAngle(),A=Math.sin(M),K=Math.cos(M),_=Math.max(0.1,Math.cos(O)),N=Math.sin(O)/_,G=($.right-$.left)/($.top-$.bottom),C=G*Math.abs(K)+Math.abs(A)/_,L=G*Math.abs(A)+Math.abs(K)/_,v=Math.min((Y-B-720)/C,(W-I-720)/L),P=Math.min(($.top-$.bottom)/$.zoom,v),E=J.target,w=(d,y,h)=>Math.max(y,Math.min(h,d));E.y=w(E.y,-10,100);let S=P*C/2,k=P*L/2,F=E.y*N*A,o=E.y*N*K;E.x=w(E.x,Math.max(X[0],B+360+S+F),Math.min(X[2],Y-360-S+F)),E.z=w(E.z,Math.max(X[1],I+360+k+o),Math.min(X[3],W-360-k+o));let f=P*0.65*N+500,i=Math.max(3600,f+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(i).add(E);let M1=($.top-$.bottom)/P,N1=i+f+400;if(Math.abs($.zoom-M1)>0.0000000001||Math.abs($.far-N1)>0.001)$.zoom=M1,$.far=N1,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as _8 from"three";function D5($){let J=new _8.OrthographicCamera,X=new _8.Matrix4,B=new _8.Matrix4,I=new _8.Vector2,Y=new _8.Vector4,W={texture:null,crop:Y,drawn:!1,ceiling:1},H=new Map,M=null,O="",A=!1,K=!1,_=!1,N=[0,0,0,0],G=[],C=new _8.Vector3;function L(P,E){let w=1/0,S=1/0,k=-1/0,F=-1/0;for(let o of G)for(let f=0;f<8;f++){C.set(f&1?o.max.x:o.min.x,f&2?o.max.y:o.min.y,f&4?o.max.z:o.min.z).applyMatrix4(B);let i=(C.x+1)/2*P,M1=(C.y+1)/2*E;w=Math.min(w,i),S=Math.min(S,M1),k=Math.max(k,i),F=Math.max(F,M1)}return w=Math.max(N[0],Math.floor(w)-2),S=Math.max(N[1],Math.floor(S)-2),k=Math.min(N[2],Math.ceil(k)+2),F=Math.min(N[3],Math.ceil(F)+2),k>w&&F>S?[w,S,k-w,F-S]:null}function v(P){X.copy(B).multiply(P.matrixWorld).multiply(P.projectionMatrixInverse);let E=X.elements;Y.set(E[0],E[5],(1+E[12]-E[0])/2,(1+E[13]-E[5])/2)}return{get damageDraw(){return Boolean(W.damageDraw)},invalidate(){A=!1,G.length=0},damage(P){if(!A)return;for(let E of P)G.push(E.clone())},get scissored(){return A&&_},fill(){if(!A||!_)return!1;return A=!1,K=!1,!0},release(){for(let P of H.values())P.dispose();H.clear(),M=null,O="",W.texture=null,A=!1},capture(P,E,w=1,S=4,k=0,F=!1){if(P.updateMatrixWorld(),$.getDrawingBufferSize(I),w<1)I.set(Math.max(1,Math.round(I.x*w)),Math.max(1,Math.round(I.y*w)));S=Math.min(S,$.capabilities.maxSamples);let o=w+"/"+S;if(o!==O)O=o,A=!1,M=H.get(O)||null;W.drawn=!1;let f=0.87,i=Math.ceil(I.y*(1/f-1)/2),M1=k||F?Math.ceil(I.y*0.75):0,N1=(P.top-P.bottom)/P.zoom/I.y,d=k?Math.min(i+M1,Math.max(i,Math.ceil(k/N1))):0,y=I.x+2*Math.ceil(I.x*(1/f-1)/2),h=I.y+2*i+M1;if(!M){M=new _8.WebGLRenderTarget(y,h,{minFilter:_8.LinearFilter,magFilter:_8.LinearFilter,generateMipmaps:!1,samples:S}),H.set(O,M);for(let[b,H1]of H)if(H.size>2&&H1!==M)H1.dispose(),H.delete(b)}else if(M.width!==y||M.height!==h)M.setSize(y,h),A=!1;if(A)v(P);if(A)Y.z=Math.round(Y.z*y)/y,Y.w=Math.round(Y.w*h)/h;let W1=Y.z*y,J1=Y.w*h,s=W1+Y.x*y,G1=Math.min(h,J1+Y.y*h+d),a=16,P1=!A||J.quaternion.angleTo(P.quaternion)>0.000001||Math.abs(Y.x*y/I.x-1)>0.00001||Math.abs(Y.y*h/I.y-1)>0.00001;if(P1||W1<N[0]+(k&&N[0]>0?a:0)-0.001||J1<N[1]-0.001||s>N[2]-(k&&N[2]<y?a:0)+0.001||G1>N[3]+0.001||J1+Y.y*h>N[3]+0.001){J.copy(P),J.left*=y/I.x,J.right*=y/I.x;let b=P.top+P.bottom+M1*(P.top-P.bottom)/I.y/P.zoom,H1=(P.top-P.bottom)*(I.y+2*i+M1)/I.y/2;J.top=b/2+H1,J.bottom=b/2-H1,J.updateProjectionMatrix(),J.updateMatrixWorld(),B.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse);let g1=(y-I.x)/2,v1=K&&P1;_=v1;let I1=k?Math.min(h,2*i+I.y+d):h-M1;if(v1)N.splice(0,4,Math.max(0,g1-(k?a:0)),i,Math.min(y,g1+I.x+(k?a:0)),k?I1:i+I.y);else N.splice(0,4,0,0,y,I1);let Z2=$.getRenderTarget();M.scissor.set(N[0],N[1],N[2]-N[0],N[3]-N[1]),M.scissorTest=v1,$.setRenderTarget(M);try{E(J)}finally{M.scissorTest=!1,M.scissor.set(0,0,y,h),$.setRenderTarget(Z2)}A=!0,W.drawn=!0,G.length=0,v(P),K=!0}else if(G.length){let b=L(y,h);if(G.length=0,b){let H1=$.getRenderTarget();M.scissor.set(...b),M.scissorTest=!0,$.setRenderTarget(M),W.damageDraw=!0;try{E(J)}finally{W.damageDraw=!1,M.scissorTest=!1,M.scissor.set(0,0,y,h),$.setRenderTarget(H1)}W.drawn=!0}K=!1}else K=!1;return W.texture=M.texture,W.ceiling=N[3]/h,W}}}import*as k2 from"three";import*as C5 from"three";var I5={"art/3d/campus-first.bin.gz":{revision:"fda55b3ee654c899",scale:0.06,sha:"680fd2cfe185025e",source:"art/3d/catalog.json",triangles:29545},"art/3d/geography-first.webp":{revision:"07bd14759bd7e4b4",sha:"542c60bfadc7cb0a",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"eea088df6dbe413e",sha:"0cc3fa6020fd0118",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"85965cd9deb3eecf",sha:"381e8d171cccb149",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"1902b1269a28cc15",sha:"c0f24019e30fd8e8",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"0e355544d0266bf1",sha:"3848968e363a1bb8",source:"art/tsinghua/terrain.dat"}};var _5=250,c3=0,O5=0,U0=0,A5=-1/0,x3=new Set;function E5(){A5=performance.now()}function P5(){let $=performance.now();for(let J of x3)if($-J.seen>2000)x3.delete(J);return x3.size>0}function L5($){if($>250)c3=3,O5=performance.now()+Math.min(30000,Math.max(2000,3*$));else c3=Math.max(0,c3-1)}function D0($){U0=Math.max(U0,performance.now()+$)}var G0=0;try{new PerformanceObserver(($)=>{for(let J of $.getEntries())if(J.duration>=500)G0=Math.max(G0,J.startTime+J.duration+Math.min(20000,4*J.duration))}).observe({type:"longtask"})}catch{}function B3(){let $=performance.now();return c3>0&&$<O5||$<U0||$<G0}function L3($,J,X){if(_7($,J,X)>=X)return x3.delete($),X;return $.seen=performance.now(),x3.add($),$.progress}function _7($,J,X){if($.last===void 0)return $.first=J,$.last=J,$.elapsed=0,$.progress=B3()?X:0;let B=J-$.last;if(B>250||$.first<=A5)return X;return $.elapsed=($.elapsed||0)+Math.min(50,Math.max(0,B)),$.last=J,$.progress=Math.max($.elapsed,Math.max(0,J-$.first)*X/Math.max(1000,X))}function G8($,J){let X=globalThis.campusEarly,B=X?.get($);if(B)return X.delete($),B;return fetch($,J)}function I0($){let J=I5[$]?.revision;return J?$+"?v="+J:$}function F3($){let J=I0($);return globalThis.campusEarly?.has(J)?J:null}function d3(){let $;return{promise:new Promise((X)=>{$=X}),open:$}}var q5=d3(),T5=d3(),R5=d3(),l3=q5.promise,w8=T5.promise,O7=R5.promise;function S5(){T5.open()}var M3=w8.then(()=>i8()),j5=d3(),C3=j5.promise.then(()=>i8());function z5(){j5.open()}function k5(){q5.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function w5(){R5.open()}var i8=()=>O7.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)})),F5=Promise.resolve();function H3($){let J=F5.then(()=>new Promise((X)=>{if(!P5()||document.hidden){setTimeout(X,0);return}E5(),requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(X,0)))})).then($);return F5=J.catch(()=>{}),J}async function A7($,J=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...J&&{imageOrientation:"flipY"}})}catch{}let X=URL.createObjectURL($);try{let B=new Image;return B.src=X,await B.decode(),B}finally{URL.revokeObjectURL(X)}}async function H8($,{priority:J,cache:X,flipY:B=!1}={}){let I={...J&&{priority:J},...X&&{cache:X}},Y=await(J||X?fetch($,I):G8($));if(!Y.ok)throw Error($+" "+Y.status);let W=await A7(await Y.blob(),B),H=new C5.Texture(W);return H.flipY=B&&!(globalThis.ImageBitmap&&W instanceof ImageBitmap),H.needsUpdate=!0,H}import*as E8 from"three";function f3($,J,X,B){let I=X.reduce((G,C)=>G+C.position.length/3,0),Y=Object.fromEntries(Object.entries(B).map(([G,C])=>[G,new Float32Array(I*C)])),W=Object.fromEntries(Object.entries(Y).map(([G,C])=>[G,new E8.BufferAttribute(C,B[G])])),H=()=>{let G=new E8.BufferGeometry;for(let[C,L]of Object.entries(W))G.setAttribute(C,L);return G},M=[],O=Y.position,A=new E8.Vector3,K=0;for(let G of X){let C=G.position.length/3;for(let[E,w]of Object.entries(Y))w.set(G[E],K*B[E]);let L=H();L.setDrawRange(K,C);let v=L.boundingBox=new E8.Box3;for(let E=K;E<K+C;E++)v.expandByPoint(A.fromArray(O,E*3));L.boundingSphere=v.getBoundingSphere(new E8.Sphere);let P=new E8.Mesh(L,J);$.add(P),M.push(P),K+=C}let _=H();_.boundingBox=M.reduce((G,C)=>G.union(C.geometry.boundingBox),new E8.Box3),_.boundingSphere=_.boundingBox.getBoundingSphere(new E8.Sphere);let N=new E8.Mesh(_,J);return N.visible=!1,$.add(N),{setWide(G){if(N.visible===G)return;N.visible=G;for(let C of M)C.visible=!G}}}var _0=null;function v5($){_0=$}function s8($,J){if(!_0){J();return}let X=!1,B=()=>{if(!X)X=!0,J()};_0($).then(B,B)}var r8=-1,o3=-0.5,g5=2.5;var x5="art/tsinghua/";async function b3($){return p2(x5+$+".json",{options:{cache:"no-cache"},fetcher:G8})}async function f5(){await w8;let[$,J,X]=await Promise.all([p2(x5+"street-mesh.bin.gz",{read:"blob"}),b3("field-lines"),b3("oneway")]),B=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(B.length%7)throw Error("Incomplete regional pavement mesh");return{packed:B,lines:J,directions:X}}function b5($,J,X,B){let I=new k2.Group,Y=new Map,W=null,H=!1,M=()=>new k2.BufferGeometry().setAttribute("position",new k2.Float32BufferAttribute([],3)),O=2,A={value:0},K=new k2.Vector2,_=new k2.MeshBasicMaterial({color:14737102,side:k2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,transparent:!0,depthWrite:!1,blending:k2.CustomBlending,blendEquation:k2.AddEquation,blendSrc:k2.SrcAlphaFactor,blendDst:k2.OneMinusSrcAlphaFactor,blendSrcAlpha:k2.ZeroFactor,blendDstAlpha:k2.OneFactor});_.onBeforeCompile=(L)=>{L.uniforms.linePixel=A,L.vertexShader=L.vertexShader.replace("void main() {",`attribute vec3 across;uniform float linePixel;varying float vCover;
void main() {`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float hw=length(across),need=.5*${O.toFixed(2)}*linePixel;vCover=1.;
        if(hw>0. && hw<need){transformed+=across*(need/hw-1.);vCover=hw/need;}`),L.fragmentShader=L.fragmentShader.replace("void main() {",`varying float vCover;
void main() {`).replace("vec4 diffuseColor = vec4( diffuse, opacity );","vec4 diffuseColor = vec4( diffuse, opacity*vCover );")};let N=new k2.Mesh(M(),_);N.onBeforeRender=(L,v,P)=>{if(!P.isOrthographicCamera){A.value=0;return}let E=L.getRenderTarget(),w=E?E.height:L.getDrawingBufferSize(K).y;A.value=(P.top-P.bottom)/P.zoom/Math.max(1,w)};let G=new k2.Mesh(M(),new k2.MeshBasicMaterial({color:16772013,side:k2.DoubleSide}));G.visible=!1,I.add(G),$.add(I,N),Promise.all([X,i8()]).then(([L])=>H3(()=>C(L))).catch((L)=>console.error("Regional streets",L));function C({packed:L,lines:v,directions:P}){let E=new k2.ShaderMaterial({uniforms:J.thematic,side:k2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${K8}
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
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});for(let F=0;F<L.length;F+=7){let o=L[F+6],f=Math.floor(L[F]/24000)+","+Math.floor(L[F+1]/24000);if(!Y.has(f))Y.set(f,{pos:[],kind:[]});let i=Y.get(f);for(let M1=0;M1<3;M1++){let N1=L[F+M1*2]/100,d=L[F+M1*2+1]/100,y=o===1?0.19:o===2?0.11:o===3?0.13:0.23+(o-4)*0.035;i.pos.push(N1,J.height(N1,d)+y,d),i.kind.push(o)}}if(Y.size)W=f3(I,E,[...Y.values()].map((F)=>({position:F.pos,roadType:F.kind})),{position:3,roadType:1}),W.setWide(H),I.traverse((F)=>{if(F.isMesh)F.renderOrder=o3});let w=[],S=[];for(let F of v)for(let o=1;o<F.length;o++){let h=function(W1,J1){let s=f[0]+(i[0]-f[0])*W1+N1*J1,G1=f[1]+(i[1]-f[1])*W1+d*J1;return[s,J.height(s,G1)+0.06,G1]},f=F[o-1],i=F[o],M1=Math.hypot(i[0]-f[0],i[1]-f[1]);if(M1<0.01)continue;let N1=(i[1]-f[1])*0.09/M1,d=(f[0]-i[0])*0.09/M1,y=Math.ceil(M1/3);for(let W1=0;W1<y;W1++){let J1=W1/y,s=(W1+1)/y;for(let G1 of[h(J1,-1),h(s,-1),h(s,1),h(J1,-1),h(s,1),h(J1,1)])w.push(...G1);for(let G1 of[-1,-1,1,-1,1,1])S.push(N1*G1,0,d*G1)}}N.geometry.dispose(),N.geometry=new k2.BufferGeometry,N.geometry.setAttribute("position",new k2.Float32BufferAttribute(w,3)),N.geometry.setAttribute("across",new k2.Float32BufferAttribute(S,3));let k=[];for(let[F,o,f,i]of P)for(let[M1,N1]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let d=F+M1*f-N1*i,y=o+M1*i+N1*f;k.push(d,J.height(d,y)+0.53,y)}G.geometry.dispose(),G.geometry=new k2.BufferGeometry,G.geometry.setAttribute("position",new k2.Float32BufferAttribute(k,3)),B()}return{roads:I,sports:N,guide:G,setWide(L){H=L,W?.setWide(L)}}}import*as O8 from"three";var y5=1.5;function E7($){let J=new DataView($),X=J.getInt32(0,!0),B=[],I=4;for(let Y=0;Y<X;Y++){let W=J.getUint16(I,!0),H=J.getUint8(I+2),M=J.getUint8(I+3),O=J.getUint8(I+4),A=J.getUint8(I+5)/8;I+=6;let K=J.getInt32(I,!0),_=J.getInt32(I+4,!0);I+=8;let N=[[K/4,_/4]];for(let C=1;C<W;C++)K+=J.getInt16(I,!0),_+=J.getInt16(I+2,!0),I+=4,N.push([K/4,_/4]);let G=new Uint8Array($,I,W-1).slice();I+=W-1,B.push({points:N,cls:H,lanes:M,oneway:O&1,layer:O>>1&7,over:O>>4&1,inner:O>>5&1,link:O>>6&1,half:A,marks:G})}return B}async function u5(){await w8;let $=await p2("art/environment/city-streets.bin.gz",{read:"blob"});return E7(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function h5($,J,X,B,I,Y){let W={...B.thematic,viewport:{value:new O8.Vector2(1,1)},depthScale:{value:0.0001}},H=new O8.ShaderMaterial({uniforms:W,side:O8.DoubleSide,vertexShader:`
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
    }`}),M=new O8.Mesh(new O8.BufferGeometry,H);M.frustumCulled=!1,M.visible=!1;let O=new O8.Vector2;M.onBeforeRender=(K,_,N)=>{K.getDrawingBufferSize(O);let G=K.getRenderTarget();if(G)O.set(G.width,G.height);W.viewport.value.copy(O),W.depthScale.value=0.2/Math.max(1,N.far-N.near)},$.add(M),Promise.all([I,i8()]).then(([K])=>H3(()=>A(K))).catch((K)=>console.error("City streets",K));function A(K){let[_,N,G,C]=X,L=[],v=[],P=[],E=[],w=[];for(let k of K){let F=[],o=[];for(let s=1;s<k.points.length;s++){let[G1,a]=k.points[s-1],[P1,b]=k.points[s],H1=Math.hypot(P1-G1,b-a),g1=Math.max(G1,P1)>_-50&&Math.min(G1,P1)<G+50&&Math.max(a,b)>N-50&&Math.min(a,b)<C+50,v1=Math.max(1,Math.ceil(H1/(g1?12:400)));for(let I1=s===1?0:1;I1<=v1;I1++)if(F.push([G1+(P1-G1)*I1/v1,a+(b-a)*I1/v1]),I1>0)o.push(k.marks[s-1])}if(F.length<2)continue;let f=[0];for(let s=1;s<F.length;s++)f.push(f[s-1]+Math.hypot(F[s][0]-F[s-1][0],F[s][1]-F[s-1][1]));let i=F.map(([s,G1])=>J(s,G1)),M1=new Float32Array(F.length);for(let s=1;s<F.length;s++){let[G1,a]=F[s-1],[P1,b]=F[s],H1=f[s]-f[s-1],g1=Math.ceil(H1/3),v1=0;if(H1<60)for(let I1=1;I1<g1;I1++){let Z2=I1/g1;v1=Math.max(v1,J(G1+(P1-G1)*Z2,a+(b-a)*Z2)-(i[s-1]+(i[s]-i[s-1])*Z2))}M1[s-1]=Math.max(M1[s-1],v1),M1[s]=Math.max(M1[s],v1)}let N1=k.half,d=(s,G1)=>{let a=G1[0]-s[0],P1=G1[1]-s[1],b=Math.hypot(a,P1)||1;return[a/b,P1/b]},y=d(F[0],F[1]),h=d(F.at(-2),F.at(-1)),W1=[],J1=F.length-1;W1.push([F[0][0]-y[0]*N1,F[0][1]-y[1]*N1,i[0]+M1[0],-y[1],y[0],-N1]);for(let s=0;s<=J1;s++){let G1=d(F[Math.max(0,s-1)],F[s===0?1:s]),a=d(F[s===J1?s-1:s],F[Math.min(J1,s+1)]),P1=-(G1[1]+a[1]),b=G1[0]+a[0],H1=Math.hypot(P1,b);if(H1<0.001)P1=-G1[1],b=G1[0];else P1/=H1,b/=H1;let g1=Math.max(0.5,P1*-G1[1]+b*G1[0]);W1.push([F[s][0],F[s][1],i[s]+M1[s],P1/g1,b/g1,f[s]])}W1.push([F[J1][0]+h[0]*N1,F[J1][1]+h[1]*N1,i[J1]+M1[J1],-h[1],h[0],f[J1]+N1]);for(let s=1;s<W1.length;s++){let G1=s===1||s===W1.length-1?0:o[s-2],a=L.length/3;for(let[P1,b,H1,g1,v1,I1]of[W1[s-1],W1[s]])for(let Z2 of[-1,1])L.push(P1,H1,b),v.push(g1,v1),P.push(k.half,Z2,I1,G1),E.push(k.lanes,k.oneway,k.cls+4*k.layer+32*(k.over||k.inner)+64*k.link);w.push(a,a+1,a+2,a+1,a+3,a+2)}}let S=M.geometry;S.setAttribute("position",new O8.Float32BufferAttribute(L,3)),S.setAttribute("miter",new O8.Float32BufferAttribute(v,2)),S.setAttribute("road",new O8.Float32BufferAttribute(P,4)),S.setAttribute("meta",new O8.Float32BufferAttribute(E,3)),S.setIndex(w),M.visible=!0,Y()}return{mesh:M}}import*as c1 from"three";function P7($,J,X,B,I){let Y=document.createElement("canvas");Y.width=Y.height=$*2;let W=Y.getContext("2d");if(!W)return"none";W.scale(2,2),W.lineCap="round";let H=X==="rain"||X==="mixed"||X==="hail",M=H?J?14800:10500:J?22500:16500,O=Math.round($*$*B/M),A=Math.ceil(Math.sqrt(O)),K=Math.ceil(O/A);for(let _=0;_<O;_++){let N=(_%A+0.09+Math.random()*0.82)*$/A,G=(Math.floor(_/A)+0.12+Math.random()*0.7)*$/K,C=0.65+Math.random()*0.35;if(W.globalAlpha=C,W.beginPath(),X==="rain"||H&&_%3!==0){let L=(J?10:6)*C;W.moveTo(N,G),W.lineTo(N+L*0.16,G+L),W.lineWidth=J?1.1:0.9,W.strokeStyle=J?"#eaf3f986":I?"#bdd6e85c":"#cbdce672",W.stroke()}else W.arc(N,G,(X==="grains"||X==="hail"?1.1:J?1.9:1.25)*C,0,2*Math.PI),W.fillStyle=J?"#fffef0ec":"#dfecf5bb",W.fill()}return"url("+Y.toDataURL()+")"}function p5($,J){let X=$.querySelector(".sky-wash"),B=matchMedia("(prefers-reduced-motion: reduce)"),I=new Map,Y="clear",W=!1,H=!1,M=!0;function O(){let{particles:A,rain:K,snow:_}=U3[Y],N=M&&!W&&!document.hidden&&!B.matches&&A&&$.isConnected;if(N){let G=Y+(H?"-night":"");if(J.dataset.tile!==G){if(!I.has(G))I.set(G,[331,463].map((v,P)=>P7(v,P===1,A,(A==="rain"?0.75:0.45)+3.6*Math.max(K*K,_*_),H)));let[C,L]=I.get(G);J.style.setProperty("--far-particles",C),J.style.setProperty("--near-particles",L),J.dataset.tile=G,J.dataset.weather=["rain","hail"].includes(A)?"rain":"snow",J.dataset.heavy=String(_>0.8)}}J.hidden=!N}return document.addEventListener("visibilitychange",O),B.addEventListener("change",O),{update(A,K,_,N){Y=A,H=K<0.35,M=N,X.hidden=!N;let G=U3[A],C=G.cloud>0.3||G.haze>0.7||G.snow>0.15||G.rain>0.25,L=(w,S,k)=>{return w=Math.min(1,Math.max(0,(w-S)/(k-S))),w*w*(3-2*w)},v=1-L(_,4,16),P=1-L(_,-4,0.5),E=1-L(_,-9,-4);X.dataset.tone=C&&!H?G.snow>0.15?"snow":G.haze>0.7?"fog":G.rain>0.25?"rain":"cloud":"sky";for(let[w,S]of[["--golden",v],["--blue",P],["--night",C?1:E]])X.style.setProperty(w,S.toFixed(3));O()},suspend(){W=!0,O()},resume(){W=!1,O()}}}var u2=c1.MathUtils.smoothstep,L7=[0.96,0.97,1.04],F7=[0.9,0.9,0.92],C7={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},q7=new c1.Vector3;function m5($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let J=Date.parse($+"T12:00:00Z");return Number.isFinite(J)&&new Date(J).toISOString().slice(0,10)===$}function c5($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var D3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function T7($){let J=M0($),{alt:X}=$,B=1+0.6*(1-u2(X,2,12))*(1-u2(-X,1.5,7));if(B>1){for(let _ of["sky","ground"])J[_]=J[_].map((N)=>N*B);J.beam=J.beam.map((_)=>_*(1+(B-1)*0.5))}let I=u2(X,3,14);if(I<=0)return d5(J,$);let Y=M0({...$,alt:Math.max(X,55),daylight:1}),W=D3(J.beam),H=D3(Y.beam);if(W>0.0001&&H>0.0001)J.beam=J.beam.map((_,N)=>_+(Y.beam[N]*W/H-_)*0.85*I);let M=(_)=>D3(_.beam)*Math.max(0,Math.sin(X*Math.PI/180))+D3(_.sky),O=Math.max(0,Math.sin(55*Math.PI/180)),A=D3(Y.beam)*O+D3(Y.sky),K=1+(Math.min(1.25,Math.max(1,Math.sqrt(A/Math.max(0.05,M(J)))))-1)*I;for(let _ of["beam","sky","ground"])J[_]=J[_].map((N)=>N*K);return d5(J,$)}var q3=($,J,X)=>$.map((B,I)=>B+(J[I]-B)*X);function d5($,{alt:J,cloud:X,rain:B,snow:I,haze:Y}){let W=Math.max(0,1-X*1.6)*Math.max(0,1-B*2)*Math.max(0,1-I*2)*(1-0.5*Y),H=u2(J,-8,-3.5)*(1-u2(J,9,22))*W;if(H<=0)return $;let M=Math.min(1,Math.max(0,(J-0.5)/14)),O=[1,0.56+0.35*M,0.27+0.5*M**1.3],A=D3(O),K=(1+0.32*u2(J,0,8))*u2(J,-1,3)*(1-X*0.94),_=O.map((C)=>C/A*K),N=q3(q3([0.38,0.46,0.64],[0.44,0.46,0.55],u2(J,-2.5,0.5)),[0.36,0.41,0.52],u2(J,1,6)),G=N.map((C,L)=>C*[0.66,0.63,0.55][L]+_[L]*0.2*[1,0.93,0.8][L]);return{beam:q3($.beam,_,H),sky:q3($.sky,N,H),ground:q3($.ground,G,H)}}function R7({alt:$,cloud:J,rain:X,snow:B,haze:I}){let Y=Math.max(0,1-J*1.6)*Math.max(0,1-X*2)*Math.max(0,1-B*2),W=u2($,-3.5,0.5)*(1-u2($,7,18))*Y*(1+0.6*I);return q3([1,0.55,0.3],[1,0.78,0.52],u2($,-2,10)).map((H)=>H*W*(0.1+0.06*(1-u2($,2,9))))}function o5($,J,X,B,I,Y,W,H,M){let O=p5(H("view"),H("precipitation")),A=y3(),K=A.date,_=A.minutes,N="clear",G=!0,C=!0,L=!0,v=null,P,E=null,w=0,S=!0,k=0,F=null,o=!1,f="campus-weather-beijing-v2";try{let $1=JSON.parse(localStorage.getItem(f));if($1)F=A0($1)}catch{}let i=39.992,M1=116.304,N1="",d,y,h="",W1=-1,J1=new c1.Color,s=new c1.Color(2898514),G1=new c1.Color(15197654),a=new c1.Color(11197178),P1=new c1.Color(14411241),b=new c1.Color(13547952),H1=new c1.Color(14861988),g1=new c1.Color(4874902),v1=new c1.Color,I1=()=>Math.min(v2().shadowSize,J.capabilities.maxTextureSize),Z2=I1(),t1=new c1.WebGLRenderTarget(Z2,Z2,{minFilter:c1.NearestFilter,magFilter:c1.NearestFilter,generateMipmaps:!1}),x1=new c1.OrthographicCamera;x1.layers.set(2);let t=new c1.MeshDepthMaterial({depthPacking:c1.RGBADepthPacking,side:c1.DoubleSide}),h1=W5(J,R1,t);N8(()=>{L=!0,Y()});let j1=new c1.Color(16777215),V1=new c1.Vector3(760,0,-900),U1=new c1.DataTexture(new Uint8Array([255,255,255,255]),1,1);U1.needsUpdate=!0;let M2=H("view").querySelector(".sky-wash"),Y2,I2=[],Q2=[],e1=0,K2=1,e=!1,D1="",Z1,z1=new c1.Vector3;for(let $1 of[B.bounds[0],B.bounds[2]])for(let B1 of[B.bounds[1],B.bounds[3]])for(let D of[-20,150])I2.push(new c1.Vector3($1,D,B1));R1.envShadow.value=t1.texture,R1.envMapSize.value=Z2,R1.envShadowNear.value=U1;let J2=new c1.OrthographicCamera;J2.layers.set(2);let d1=()=>v2().shadowSize>=2048?Math.min(v2().shadowSize,J.capabilities.maxTextureSize):0,L2=null,D2="",s1=0,W2=!1,x2=[],a2=200,Q=new c1.Matrix4,U=0,z=0,Q1=250,m=[],u=!1,K1=!1,m1=!1,a1=0,p1="",i1=new c1.Scene,p=new c1.OrthographicCamera(-1,1,1,-1,0,1),V=new c1.ShaderMaterial({uniforms:{source:{value:null},level:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D source;uniform float level;
      const float bayer[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
      void main(){ivec2 at=ivec2(gl_FragCoord.xy);if((bayer[(at.y&3)*4+(at.x&3)]+.5)/16.>level)discard;gl_FragColor=texelFetch(source,at,0);}`});i1.add(new c1.Mesh(new c1.PlaneGeometry(2,2),V)),i1.children[0].frustumCulled=!1;let T=[],j=!1,g=0,n=($1,B1)=>new c1.WebGLRenderTarget($1,B1,{minFilter:c1.NearestFilter,magFilter:c1.NearestFilter,generateMipmaps:!1});function _1($1,B1){let D=T.findIndex((q)=>q.width===$1&&q.height===B1);return D>=0?T.splice(D,1)[0]:n($1,B1)}function k1($1){T.push($1);while(T.length>3)T.shift().dispose()}function X1(){if(!j||J.getContext().isContextLost())return;let $1=[t1.width,d1(),v2().ambientOcclusion?1024:0].filter(Boolean),B1=J.getRenderTarget();for(let D of $1){if(T.filter((x)=>x.width===D).length+m.filter((x)=>x.staging.width===D).length>=$1.filter((x)=>x===D).length)continue;let q=n(D,D);J.setRenderTarget(q),J.clear(),k1(q)}J.setRenderTarget(B1),J.getContext().flush()}function r($1,B1){if(!u){for(let q=m.length-1;q>=0;q--)if(m[q].into===$1)k1(m[q].staging),m.splice(q,1);B1($1);return}let D=m.find((q)=>q.into===$1);if(!D)D={into:$1,staging:_1($1.width,$1.height)},m.push(D);D.elapsed=0,D.last=void 0,B1(D.staging)}function F1(){if(!m.length)return;let $1=performance.now(),B1=J.getRenderTarget(),D=J.autoClear;J.autoClear=!1;for(let q=m.length-1;q>=0;q--){let x=m[q],c=Math.min(1,L3(x,$1,Q1)/Q1);if(V.uniforms.source.value=x.staging.texture,V.uniforms.level.value=c,J.setRenderTarget(x.into),J.render(i1,p),c>=1)k1(x.staging),m.splice(q,1)}if(J.setRenderTarget(B1),J.autoClear=D,m.length&&!a1)a1=requestAnimationFrame(()=>{a1=0,Y()})}if(location.hash.includes("debug=1"))globalThis.__shadow=()=>({soft:m.length,near:D2,region:D1,texel:R1.envShadowTexel.value,fade:R1.envNearInfo.value.w});let C1=new c1.Vector3,w1=new c1.Vector3,u1=new c1.Vector3,O1=new c1.Vector3;N8(()=>{let $1=d1();if(L2&&L2.width!==$1)L2.dispose(),L2=null,D2="",R1.envNearInfo.value.z=0,R1.envShadowNear.value=U1,Y();let B1=I1();if(j=!1,B1===t1.width)return;t1.setSize(B1,B1),R1.envMapSize.value=B1,L=!0,Y()});let A1=null,X2=null;function R2(){A1??=w8.then(()=>Promise.all([H8("art/environment/lamps.webp?v=2"),U2()])).then(([$1])=>{$1.format=c1.RedFormat,R1.envLampMap.value=$1,Y()},($1)=>{A1=null,console.warn("Lamp map",$1)})}let[A2,l1,_2,B2]=B.bounds;R1.envLampBounds.value.set(A2,l1,_2-A2,B2-l1);let q2=new c1.BufferGeometry;q2.setAttribute("position",new c1.Float32BufferAttribute(B.lamps.flatMap(([$1,B1])=>[$1,I($1,B1)+5.2,B1]),3));let $2=new c1.Points(q2,new c1.ShaderMaterial({uniforms:R1,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.+projectionMatrix[1][1]*200.,2.,8.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.70,.42),vec3(1.,.88,.68),core),envDark*(.60-.545*smoothstep(300.,1500.,envSpan))*(.70*core+.26*glow));}"}));$.add($2);function U2(){return p2("art/environment/city-lamps.json").then(({lamps:$1})=>{let B1=new c1.BufferGeometry;B1.setAttribute("position",new c1.Float32BufferAttribute($1.flatMap(([q,x])=>[q,I(q,x)+5.2,x]),3));let D=$2.material.clone();D.uniforms=R1,D.vertexShader=D.vertexShader.replace("clamp(2.+projectionMatrix[1][1]*200.,2.,8.)","clamp(2.+projectionMatrix[1][1]*110.,2.,5.)"),D.fragmentShader=D.fragmentShader.replace("gl_FragColor=vec4(","gl_FragColor=vec4(1.,1.,1.,.6)*vec4("),X2=new c1.Points(B1,D),X2.visible=$2.visible,$.add(X2),Y()})}function F2(){y=O0(K,_,i,M1);let $1=K+" "+i.toFixed(3)+" "+M1.toFixed(3);if($1!==N1)N1=$1,d=l5(K,i,M1),H("env-transit").textContent="太阳正午 "+G3(d[2])+"　高度 "+O0(K,d[2],i,M1).apparent.toFixed(1)+"°";let B1=y.apparent,D=u2(B1,-8,5),q=1-u2(B1,1,29),x=U3[N],c=E??x.cloud,L1=x.rain,q1=x.snow,y1=x.haze;if(v){let o2=u2(performance.now()-v.start,0,6000);if(c=c1.MathUtils.lerp(v.from.x,c,o2),L1=c1.MathUtils.lerp(v.from.y,L1,o2),q1=c1.MathUtils.lerp(v.from.z,q1,o2),y1=c1.MathUtils.lerp(v.from.w,y1,o2),clearTimeout(P),o2<1&&M()&&!document.hidden)P=setTimeout(F2,450);else v=null}if(S&&Number.isFinite(F?.bearing)&&Number.isFinite(F.wind)){let o2=F.bearing*Math.PI/180;R1.envWind.value.set(-Math.sin(o2),Math.cos(o2),F.wind)}else R1.envWind.value.set(0.86,0.51,2.5);let O2=u2(B1,4,35),o1=(Date.parse(K+"T12:00Z")-Date.parse(K.slice(0,4)+"-01-01T12:00Z"))/86400000+1,N2=o1>=355||o1<=46;R1.envIce.value=Number(N2||!S&&N==="heavySnow");let S2=T7({alt:B1,cloud:c,rain:L1,snow:q1,haze:y1,day:o1,twilight:D,daylight:O2});R1.envSun.value.fromArray(y.direction),R1.envBeam.value.fromArray(S2.beam),R1.envSky.value.fromArray(S2.sky),R1.envGround.value.fromArray(S2.ground),R1.envGlow.value.fromArray(R7({alt:B1,cloud:c,rain:L1,snow:q1,haze:y1}));let E2=u2(B1,-6,-1.5)*(1-u2(B1,2,9))*(1-c*0.82)*(1-y1*0.6);if(R1.envSky.value.x+=0.045*E2,R1.envSky.value.y+=0.012*E2,R1.envDark.value=1-u2(B1,-6,-0.5),R1.envDark.value>0.01)R2();let P2=1-u2(B1,-9,-2);if(P2>0)for(let[o2,n1]of[["envSky",L7],["envGround",F7]])R1[o2].value.set(...R1[o2].value.toArray().map((f2,R8)=>f2*(1-(1-n1[R8])*P2)));O.update(N,D,B1,C),H("view").parentElement.classList.toggle("night-ui",C&&B1<-1.5),R1.envWeather.value.set(c,L1,q1,y1);let i2=(Date.parse(K+"T12:00Z")-Date.parse(K.slice(0,4)+"-01-01T12:00Z"))/86400000+1,Z8=u2(i2,68,114)*(1-u2(i2,285,325)),m2=u2(i2,64,90)*(1-u2(i2,99,135)),A8=u2(i2,245,295)*(1-u2(i2,306,331));R1.envPhenology.value.set(Z8,m2,A8,1-Z8),X.season(Z8,i2),J1.copy(s).lerp(a,D).lerp(b,E2*0.53).lerp(P1,c*0.8*D);let B8=Math.max(0,1-c*1.6)*Math.max(0,1-L1*2)*Math.max(0,1-q1*2)*(1-0.5*y1);if(B8>0)v1.copy(s).lerp(g1,u2(B1,-9,-4)).lerp(H1,u2(B1,-4,0.5)).lerp(a,u2(B1,8,22)).lerp(P1,c*0.8*D),J1.lerp(v1,B8);if($.background=C?J1:G1,R1.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),$2.visible=C&&R1.envDark.value>0.04,X2)X2.visible=$2.visible;H("env-date-value").textContent=K,H("env-time-value").textContent=G3(_),H("env-date").value=K,H("env-time").value=G3(_),H("env-slider").value=_,H("env-weather").value=S?"auto":N;for(let o2 of document.querySelectorAll("#env-weather-chips button"))o2.setAttribute("aria-pressed",String(o2.dataset.value===(S?"auto":N)));H("env-slider").style.setProperty("--progress",_/1439*100+"%"),H("env-live").setAttribute("aria-pressed",String(G)),H("env-sun").textContent="太阳高度 "+y.apparent.toFixed(1)+"°　方位 "+y.azimuth.toFixed(1)+"°",H("env-events").textContent="日出 "+G3(d[0])+"　日落 "+G3(d[1]),H("env-shadow-length").textContent=B1>0?"平地上 10 米立杆影长约 "+(10/Math.tan(B1*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let d8=C?Math.min(1,0.6+0.4*D):1;if(W1!==d8)W1=d8,$.traverse((o2)=>{if(o2.material?.isMeshBasicMaterial)o2.material.userData.dayColor??=o2.material.color.clone(),o2.material.color.copy(o2.material.userData.dayColor).multiplyScalar(d8**2)});let e8=[K,_,Math.round(M1*10),Math.round(i*10),Z8,C].join("/");L=L||e8!==h,h=e8,Y()}function n2($1=!1){let B1=C&&y.apparent>0;if($1){if(L||W2||K1||m.length||B1&&X.version!==s1)Y();return}R1.envShadowOn.value=B1?1:0;let D=C&&v2().ambientOcclusion&&Q2.length>0&&e1<=1280;R1.envAO.value=D&&e?K2:0,u=!1;let q=!m1||performance.now()-U>a2&&!L;if(B1&&X.version!==s1)if(s1=X.version,u=q,R1.envNearInfo.value.z>0)D2="";else W2=!0;if(K1&&!L)K1=!1,u=q,L=W2=!0;else if(L)K1=!1;if((L||W2)&&(B1||D)){let x=L;if(L=!1,W2=!1,D&&x){let c=u&&e;h1.render($,Q2,1024,c?r:void 0),e=!0,R1.envAO.value=K2}if(B1)d2(),D2=""}if(B1)w2();else R1.envNearInfo.value.z=0;if(u=!1,F1(),!j&&B1)j=!0,setTimeout(()=>(globalThis.requestIdleCallback||setTimeout)(X1,{timeout:3000}),4000)}function W8($1,B1){let{background:D,overrideMaterial:q}=$,x=J.getRenderTarget();$.background=j1,$.overrideMaterial=t;let c=X.group;if(c)c.visible=!1;if(J.setRenderTarget($1),J.render($,B1),c)c.visible=!0;$.overrideMaterial=q;let L1=R1.envShadow.value,q1=R1.envShadowNear.value;R1.envShadow.value=U1,R1.envShadowNear.value=U1,X.renderShadow?.(J,$,B1),R1.envShadow.value=L1,R1.envShadowNear.value=q1,J.setRenderTarget(x),$.background=D}function w2(){let $1=d1(),B1=1/0,D=-1/0,q=1/0,x=-1/0;for(let N2 of x2)C1.copy(N2).applyMatrix4(x1.matrixWorldInverse),B1=Math.min(B1,C1.x),D=Math.max(D,C1.x),q=Math.min(q,C1.y),x=Math.max(x,C1.y);let c=x2.length?Math.max(192,Math.SQRT2**Math.ceil(2*Math.log2(1.8*Math.max(D-B1,x-q)))):1/0,L1=$1>0?c/$1/R1.envShadowTexel.value:1;if(L1>=0.75){R1.envNearInfo.value.z=0;return}R1.envNearInfo.value.w=u2(Math.log(0.75/L1),0,Math.log(1.875));let q1=c/8,y1=Math.round((B1+D)/2/q1)*q1,O2=Math.round((q+x)/2/q1)*q1,o1=c+"/"+y1+"/"+O2;if(o1!==D2||!L2){let N2=o1===p1&&L2;if(!L2)L2=new c1.WebGLRenderTarget($1,$1,{minFilter:c1.NearestFilter,magFilter:c1.NearestFilter,generateMipmaps:!1});D2=p1=o1,J2.position.copy(x1.position),J2.quaternion.copy(x1.quaternion),J2.updateMatrixWorld(),Object.assign(J2,{left:y1-c/2,right:y1+c/2,bottom:O2-c/2,top:O2+c/2,near:x1.near,far:x1.far}),J2.updateProjectionMatrix(),R1.envNearMatrix.value.multiplyMatrices(J2.projectionMatrix,J2.matrixWorldInverse),R1.envShadowNear.value=U1,R1.envNearInfo.value.z=0;let S2=u;u=u&&Boolean(N2),r(L2,(E2)=>W8(E2,J2)),u=S2,R1.envShadowNear.value=L2.texture,R1.envNearInfo.value.x=$1}R1.envNearInfo.value.z=1}function d2(){z1.copy(R1.envSun.value),x1.position.copy(V1).addScaledVector(R1.envSun.value,6200),x1.lookAt(V1),x1.updateMatrixWorld();let $1=new c1.Box3().setFromPoints((Q2.length?Q2:I2).map((x)=>x.clone().applyMatrix4(x1.matrixWorldInverse))),B1=Math.max($1.max.x-$1.min.x,$1.max.y-$1.min.y,1)*1.01/t1.width+4/t1.width,D=Math.floor(($1.min.x-2)/B1)*B1,q=Math.floor(($1.min.y-2)/B1)*B1;Object.assign(x1,{left:D,right:D+B1*t1.width,bottom:q,top:q+B1*t1.height,near:Math.max(0.1,-$1.max.z-5),far:-$1.min.z+5}),x1.updateProjectionMatrix(),R1.envShadowMatrix.value.multiplyMatrices(x1.projectionMatrix,x1.matrixWorldInverse),R1.envShadowTexel.value=(x1.right-x1.left)/t1.width,r(t1,(x)=>W8(x,x1))}function h2(){clearTimeout(P),v=null,w++,o=!1,E=null,H("env-report").replaceChildren(),H("weather-details").hidden=!0}function J8(){G=!1,F2(),W()}H("env-date").onchange=($1)=>{if(m5($1.target.value))K=$1.target.value;J8()},H("env-time").onchange=($1)=>{let B1=c5($1.target.value);if(B1!==null)_=B1;J8()},H("env-slider").oninput=($1)=>{_=Number($1.target.value),J8()},H("env-weather").onchange=($1)=>{if(h2(),S=$1.target.value==="auto",S)k=0,y8();else N=$1.target.value;F2(),W()},H("env-presets").onchange=($1)=>{if($1.target.value)K=K.slice(0,4)+"-"+C7[$1.target.value],$1.target.value="",J8()},H("env-live").onclick=()=>{if(G=!G,G)({date:K,minutes:_}=y3());F2(),W()},H("env-noon").onclick=()=>{_=d[2],J8()},H("env-night").onclick=()=>{_=1260,J8()};function b8($1=""){let B1=H("env-report");if(!F){B1.textContent=$1;return}N=F.key,E=F.cloud,H("weather-readings").replaceChildren(...F.measurements.flatMap(([x,c,L1])=>{let q1=document.createElement("dt"),y1=document.createElement("dd");return q1.textContent=x,y1.textContent=c+L1,[q1,y1]})),H("weather-details").hidden=!1;let q=document.createElement("a");q.href="https://open-meteo.com/en/docs",q.target="_blank",q.rel="noreferrer",q.textContent="Open-Meteo",B1.replaceChildren(q," · 校园网格 "+F.time.replace("T"," ")+" · "+F.label+" · "+F.temperature+" °C"+($1?" · "+$1:""))}async function y8(){if(!S||!M()||document.hidden||o||Date.now()<k)return;o=!0;let $1=++w;b8(F?"更新中":"正在读取校园网格天气…");try{let B1=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),D=await fetch("https://api.open-meteo.com/v1/forecast?"+B1,{signal:AbortSignal.timeout(9000)});if(!D.ok)throw Error("weather");let{current:q}=await D.json();if($1!==w)return;let x=A0(q);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(x.key!==N||Math.abs(x.cloud-(E??U3[N].cloud))>0.03))v={from:R1.envWeather.value.clone(),start:performance.now()};F=x;try{localStorage.setItem(f,JSON.stringify(q))}catch{}k=Date.now()+900000,b8(),F2()}catch{if($1!==w)return;k=Date.now()+120000,b8(F?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if($1===w)o=!1}}H("env-grid").onclick=()=>{h2(),S=!0,k=0,y8(),F2(),W()};let e2=H("env-button"),c8=H("env-panel");function u8($1){i3(c8,e2,$1)}e2.onclick=()=>u8(e2.getAttribute("aria-expanded")!=="true"),e2.addEventListener("keydown",($1)=>{if($1.key==="Escape")u8(!1)}),H("view").parentElement.addEventListener("pointerdown",($1)=>{if(!c8.hidden&&!c8.contains($1.target)&&!e2.contains($1.target)&&!(n3()&&$1.target.closest("#orbit-canvas,#pins"))&&!$1.target.closest(".zoom,.orientation"))u8(!1)}),c8.addEventListener("keydown",($1)=>{if($1.key==="Escape")u8(!1),e2.focus()});let t8=()=>{if(!M()||document.hidden)return;if(y8(),!G)return;let $1=y3();if($1.date!==K||$1.minutes!==_)({date:K,minutes:_}=$1),F2()};return setInterval(t8,1e4),document.addEventListener("visibilitychange",t8),F2(),{renderShadow:n2,suspend(){O.suspend(),clearTimeout(g),g=setTimeout(()=>{j=!1;for(let $1 of T.splice(0))$1.dispose()},1e4),clearTimeout(P),v=null},resume(){clearTimeout(g),O.resume()},invalidate(){L=!0,W1=-1,F2()},recast(){K1=!0,W1=-1,F2()},motion($1){m1=$1},focus($1,B1){if(!Q.equals(B1.matrixWorld)||B1.zoom!==z)Q.copy(B1.matrixWorld),z=B1.zoom,U=performance.now();if(M2.dataset.tone==="sky"&&y.apparent<16&&y.apparent>-9){let E2=Math.atan2(B1.position.x-$1.x,B1.position.z-$1.z),P2=Math.cos(E2)*R1.envSun.value.x-Math.sin(E2)*R1.envSun.value.z,i2=Math.round(50+P2*64);if(i2!==Y2)Y2=i2,M2.style.setProperty("--sun-side",i2+"%")}let D=(B1.right-B1.left)/B1.zoom,q=(B1.top-B1.bottom)/B1.zoom;if(R1.envSpan.value=q,x2.length=0,B1.matrixWorld.extractBasis(w1,u1,O1),O1.negate(),O1.y<-0.05)for(let E2 of[B1.left,B1.right])for(let P2 of[B1.top,B1.bottom])for(let i2 of[-4,30]){let Z8=C1.copy(B1.position).addScaledVector(w1,E2/B1.zoom).addScaledVector(u1,P2/B1.zoom);x2.push(Z8.clone().addScaledVector(O1,($1.y+i2-Z8.y)/O1.y))}let x=1/Math.max(0.33,(B1.position.y-$1.y)/B1.position.distanceTo($1)),c=Math.max(D,q*x)+Math.min(1100,150/Math.max(0.07,R1.envSun.value.y)),L1=[320,640,1280,2560].find((E2)=>E2>=c),q1=Math.min(1,Math.max(0,Math.log(c/400)/Math.log(3.2)));K2=1-q1*q1*(3-2*q1);let y1=L1?Math.round($1.x/(L1*0.75))*L1*0.75:0,O2=L1?Math.round($1.z/(L1*0.75))*L1*0.75:0,o1=[L1,y1,O2].join("/");if(o1!==D1){if(D1=o1,L=!0,e=!1,Q2.length=0,e1=L1||0,L1)for(let E2 of[-L1,L1])for(let P2 of[-L1,L1])for(let i2 of[-20,150])Q2.push(new c1.Vector3(y1+E2,i2,O2+P2))}R1.envFocus.value.copy($1),R1.envEye.value.copy(q7.subVectors($1,B1.position).normalize());let N2=39.992-$1.z/111034.48,S2=116.304+$1.x/85403.82;if(Math.max(Math.abs(N2-i),Math.abs(S2-M1))>=0.0001)i=N2,M1=S2,F2(),clearTimeout(Z1),Z1=setTimeout(()=>{if(C&&y.apparent>0&&z1.angleTo(R1.envSun.value)>0.0004)L=!0,Y()},180)},physical($1){C=$1,R1.envPhysical.value=Number($1),L=!0,F2()},write($1){if(!G)$1.set("date",K),$1.set("time",G3(_));if(!S)$1.set("weather",N);if(!S&&E!==null)$1.set("cloud",E)},restore($1){let B1=S;h2();let D=Number($1.get("cloud"));if($1.has("cloud")&&Number.isFinite(D)&&D>=0&&D<=1)E=D;let q=c5($1.get("time")),x=m5($1.get("date"))?$1.get("date"):null;if(G=q===null&&!x,{date:K,minutes:_}=y3(),x)K=x;if(q!==null)_=q;if(S=!Object.hasOwn(U3,$1.get("weather")),N=S?F?.key||"clear":$1.get("weather"),S){if(E=F?.cloud??null,!B1)k=0;b8(F?"":Date.now()<k?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),y8()}F2()}}}import*as G2 from"three";function n5($,J){let X=new Int16Array(J);if(X.length!==$.cols*$.rows)throw Error("Terrain dimensions");for(let M=1;M<$.cols;M++)X[M]+=X[M-1];for(let M=1,O=$.cols;M<$.rows;M++)for(let A=0;A<$.cols;A++,O++)X[O]+=X[O-$.cols]+(A?X[O-1]-X[O-$.cols-1]:0);let[B,I]=$.bounds,Y=$.step,W=(M,O,A)=>Math.max(O,Math.min(A,M));function H(M,O){let A=W((M-B)/Y,0,$.cols-1.00001),K=W((O-I)/Y,0,$.rows-1.00001),_=Math.floor(A),N=Math.floor(K),G=N*$.cols+_,C=A-_,L=K-N;if(C+L<=1)return(X[G]+(X[G+1]-X[G])*C+(X[G+$.cols]-X[G])*L)/100;let v=G+$.cols+1;return(X[v]+(X[v-1]-X[v])*(1-C)+(X[v-$.cols]-X[v])*(1-L))/100}return{h:X,height:H}}import*as E0 from"three";var i5=new Map;function s3($){let J=i5.get($);if(!J||J.retryAt&&Date.now()>=J.retryAt)J={retryAt:0},J.promise=H8("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((X)=>{return X.anisotropy=8,X}).catch((X)=>{throw J.retryAt=Date.now()+30000,X}),i5.set($,J);return J.promise}var P0={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function s5(){R1.envTier.value=v2().surfaceDetail?K3.indexOf(r2.tier):0}s5();N8(s5);function r5($=v2()){let J=$.textureSize>=1024;return{albedo:J?"materials-1k":"materials-preview",normal:J?"materials-normal-1k":null}}var S7=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],j7=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],a5={materialInfo:{value:S7.map(($)=>new E0.Vector4(...$))},materialMean:{value:j7.map(($)=>new E0.Vector4(...$))}},t5=`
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
`;import*as H2 from"three";async function L0($="art/3d/"){let J=(t,h1)=>p2($+t,{read:h1,fetcher:G8}),X=new H2.TextureLoader,B=["geography","sinolc"].map((t)=>F3($+t+"-first.webp")||$+t+".webp"),I=(t)=>C8((h1)=>H8(t,h1?{cache:"reload"}:void 0)),Y=$==="art/tsinghua/",[W,H,M,O,A,K,_,N]=await Promise.all([J("geography.json","json"),p2(I0($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:G8}),...B.map(I),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((t)=>I($+t)),Y?I($+"ground-extent.png"):null]),G=new H2.DataTexture(new Uint8Array([0,0,0,255]),1,1);if(G.needsUpdate=!0,N)N.format=H2.RedFormat,N.flipY=!1,N.generateMipmaps=!1,N.minFilter=H2.LinearFilter,N.magFilter=H2.LinearFilter,N.needsUpdate=!0;let C=()=>{},L=new Set;function v(t,h1,j1=!1){if(L.has(t))return;L.add(t),X.load($+h1,(V1)=>{if(V1.flipY=!1,V1.generateMipmaps=!1,V1.minFilter=H2.NearestFilter,V1.magFilter=H2.NearestFilter,j1)V1.format=H2.RedFormat;V1.needsUpdate=!0,h[t].value=V1,C()},void 0,()=>L.delete(t))}let{h:P,height:E}=n5(W,H),[w,S,k,F]=W.bounds,o=W.step,f=new Float32Array(P.length*3);for(let t=0;t<W.rows;t++)for(let h1=0;h1<W.cols;h1++){let j1=t*W.cols+h1;f[3*j1]=w+o*h1,f[3*j1+1]=P[j1]/100,f[3*j1+2]=S+o*t}let i=new H2.BufferAttribute(f,3),M1=new Int16Array(P.length*3);for(let t=0;t<W.rows;t++)for(let h1=0;h1<W.cols;h1++){let j1=t*W.cols+h1,V1=h1>0?j1-1:j1,U1=h1<W.cols-1?j1+1:j1,M2=t>0?j1-W.cols:j1,Y2=t<W.rows-1?j1+W.cols:j1,I2=(P[V1]-P[U1])/(100*o*(U1-V1||1)),Q2=(P[M2]-P[Y2])/(100*o*((Y2-M2)/W.cols||1)),e1=Math.hypot(I2,1,Q2);M1[3*j1]=Math.round(I2/e1*32767),M1[3*j1+1]=Math.round(32767/e1),M1[3*j1+2]=Math.round(Q2/e1*32767)}let N1=new H2.BufferAttribute(M1,3,!0);for(let t of[O,A,K,_])t.format=H2.RedFormat;for(let t of[M,O,A,K,_])t.flipY=!1,t.generateMipmaps=!1,t.minFilter=H2.NearestFilter,t.magFilter=H2.NearestFilter,t.needsUpdate=!0;if(B.some((t)=>t.includes("-first.webp")))M3.then(()=>Promise.all(["geography","sinolc"].map((t)=>I($+t+".webp")))).then(([t,h1])=>{h1.format=H2.RedFormat;for(let j1 of[t,h1])j1.flipY=!1,j1.generateMipmaps=!1,j1.minFilter=H2.NearestFilter,j1.magFilter=H2.NearestFilter,j1.needsUpdate=!0;h.cover.value.dispose(),h.sino.value.dispose(),h.cover.value=t,h.sino.value=h1,C()},(t)=>console.warn("Full class rasters",$,t));let d=!1,y=!1,h={...R1,lawnField:{value:G},lawnReady:{value:0},sportCover:{value:_},sportGrain:{value:G},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:G},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new H2.Vector3(1,1,1))},sceneClass:{value:K},sino:{value:O},evidence:{value:A},compareWater:{value:!1},satellite:{value:G},baseline:{value:0},outlines:{value:!0},cover:{value:M},chm:{value:G},bounds:{value:new H2.Vector4(w,S,k-w,F-S)},base:{value:W.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1},groundExtent:{value:N||G}},W1=$==="art/tsinghua/"?{REGIONAL:1}:{},J1=new H2.ShaderMaterial({uniforms:h,defines:W1,vertexShader:`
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
    }`}),s=new H2.Group,G1=72,a=[],P1=new Uint32Array((W.cols-1)*(W.rows-1)*6),b=0,H1=new H2.BufferAttribute(P1,1);for(let t=0;t<W.rows-1;t+=G1)for(let h1=0;h1<W.cols-1;h1+=G1){let j1=Math.min(h1+G1,W.cols-1),V1=Math.min(t+G1,W.rows-1),U1=b,M2=1/0,Y2=-1/0;for(let e1=t;e1<=V1;e1++)for(let K2=h1;K2<=j1;K2++){let e=e1*W.cols+K2;if(M2=Math.min(M2,P[e]),Y2=Math.max(Y2,P[e]),e1===V1||K2===j1)continue;P1[b++]=e,P1[b++]=e+W.cols,P1[b++]=e+1,P1[b++]=e+W.cols,P1[b++]=e+W.cols+1,P1[b++]=e+1}let I2=new H2.BufferGeometry;I2.setAttribute("position",i),I2.setAttribute("normal",N1),I2.setIndex(H1),I2.setDrawRange(U1,b-U1),I2.boundingBox=new H2.Box3(new H2.Vector3(w+h1*o,M2/100,S+t*o),new H2.Vector3(w+j1*o,Y2/100,S+V1*o)),I2.boundingSphere=I2.boundingBox.getBoundingSphere(new H2.Sphere);let Q2=new H2.Mesh(I2,J1);a.push(Q2),s.add(Q2)}let g1=new H2.ShaderMaterial({uniforms:h,defines:{...W1,SOLID:1},vertexShader:J1.vertexShader,fragmentShader:J1.fragmentShader}),v1=[];for(let t=0;t<W.rows-1;t+=G1)for(let h1=0;h1<W.cols-1;h1+=G1)v1.push([h1,t,Math.min(h1+G1,W.cols-1),Math.min(t+G1,W.rows-1)]);w8.then(()=>z7(M.image)).then((t)=>{if(!t)return;let h1=v1.map(([V1,U1,M2,Y2])=>{let I2=Math.max(0,Math.floor(V1/(W.cols-1)*t.width)-1),Q2=Math.min(t.width-1,Math.ceil(M2/(W.cols-1)*t.width)+1),e1=Math.max(0,Math.floor(U1/(W.rows-1)*t.height)-1),K2=Math.min(t.height-1,Math.ceil(Y2/(W.rows-1)*t.height)+1);for(let e=e1>>4;e<=K2>>4;e++)for(let D1=I2>>4;D1<=Q2>>4;D1++)if(!t.full[e*t.cols+D1])return!1;return!0});if(!h1.some(Boolean))return;let j1=new H2.Mesh(new H2.BufferGeometry,g1);j1.geometry.setAttribute("position",new H2.Float32BufferAttribute(new Float32Array(9),3)),j1.geometry.setAttribute("normal",new H2.Float32BufferAttribute(new Float32Array(9),3)),j1.frustumCulled=!1,s8(j1,()=>{j1.geometry.dispose(),a.forEach((V1,U1)=>{if(h1[U1])V1.material=g1}),C()})}).catch((t)=>console.warn("Ground coverage",t));let I1=new H2.BufferGeometry;I1.setAttribute("position",i),I1.setAttribute("normal",N1),I1.setIndex(H1),I1.boundingBox=a.reduce((t,h1)=>t.union(h1.geometry.boundingBox),new H2.Box3),I1.boundingSphere=I1.boundingBox.getBoundingSphere(new H2.Sphere);let Z2=new H2.Mesh(I1,J1);Z2.visible=!1,s.add(Z2);let t1=new Map;function x1(t){if(t1.has(t))return t1.get(t);let h1=Math.ceil((W.cols-1)/t),j1=Math.ceil((W.rows-1)/t),V1=new Uint32Array(h1*j1*6),U1=0;for(let Y2=0;Y2<W.rows-1;Y2+=t)for(let I2=0;I2<W.cols-1;I2+=t){let Q2=Math.min(I2+t,W.cols-1),e1=Math.min(Y2+t,W.rows-1),K2=Y2*W.cols+I2,e=Y2*W.cols+Q2,D1=e1*W.cols+I2,Z1=e1*W.cols+Q2;V1[U1++]=K2,V1[U1++]=D1,V1[U1++]=e,V1[U1++]=D1,V1[U1++]=Z1,V1[U1++]=e}let M2=new H2.BufferAttribute(V1.subarray(0,U1),1);return t1.set(t,M2),M2}return{mesh:s,height:E,info:W,thematic:h,merge(t,h1=1){let j1=h1===!0?2:h1||1,V1=j1>1?x1(j1):H1;if(I1.index!==V1)I1.setIndex(V1);if(Z2.visible===t)return;Z2.visible=t;for(let U1 of a)U1.visible=!t},detail(t,h1,j1){if(t<0.6&&!y)y=!0,C8(()=>H8($+"lawn-field.webp",{priority:"low"})).then((V1)=>{V1.format=H2.RedFormat,V1.generateMipmaps=!1,V1.minFilter=H2.LinearFilter,V1.magFilter=H2.LinearFilter,V1.needsUpdate=!0,h.lawnField.value=V1,h.lawnReady.value=1,C()}).catch(()=>{y=!1});if(t>=0.16||h.sportReady.value||d)return;if(!W.sportsBounds?.some(([V1,U1,M2,Y2])=>h1.x+j1>=V1&&h1.x-j1<=M2&&h1.z+j1>=U1&&h1.z-j1<=Y2))return;d=!0,s3("athletics-grain").then((V1)=>{h.sportGrain.value=V1,h.sportReady.value=1,C()}).catch(()=>{}).finally(()=>{d=!1})},onChange(t){C=t},set(t,h1){if(t==="baseline"&&h1===1)v("satellite","sentinel-rgb.webp");if(t==="canopyHeights"&&h1)v("chm","canopy.png",!0);if((t==="contours"||t==="districtView")&&h1)v("districtTex","districts.png");h[t].value=h1}}}async function z7($){let J=$?.width,X=$?.height;if(!J||!X||typeof OffscreenCanvas!=="function")return null;let B=Math.ceil(J/16),I=Math.ceil(X/16),Y=new Uint8Array(B*I).fill(1),W=128,H=new OffscreenCanvas(J,W),M=H.getContext("2d",{willReadFrequently:!0});if(!M)return null;for(let O=0;O<X;O+=W){let A=Math.min(W,X-O);M.clearRect(0,0,J,W),M.drawImage($,0,O,J,A,0,0,J,A);let K=M.getImageData(0,0,J,A).data;for(let _=0;_<A;_++){let N=(O+_>>4)*B,G=_*J*4;for(let C=0;C<J;C++)if(K[G+C*4+3]<1)Y[N+(C>>4)]=0}await new Promise((_)=>setTimeout(_,0))}return{width:J,height:X,cols:B,full:Y}}import*as T2 from"three";function e5($,J){let{band:X,stroke:B,crossing:I,polygon:Y,guideArrow:W}=J;for(let H of $){let L=function(P,E,w){if(!C.has(P))C.set(P,{type:E,points:[]});C.get(P).points.push(w)},v=function(P=new Set){for(let[E,w]of C)if(!P.has(E)){if(w.points.length>=2)B(w.type,w.points);C.delete(E)}},M=H.sections,O=H.axis==="x",A=H.name==="成府路",K=(P,E)=>O?[P,E]:[E,P],_=(P)=>H.openings.some(([E,w])=>P>=E&&P<=w),N=(P,E,w)=>{let[S,k,F,o,f]=P;return K(S,E<0?k+(F-k)*w:o+(f-o)*w)};for(let P of H.links){let E=P.kind==="footway",w=P.kind==="cycleway";J.link(P.points,E?2.2:w?3.3:P.kind==="service"?4.2:6,E?"#b9b2a2":w?"#93958d":"#777a76",E?2:1)}let G=(P,E)=>H.shoulderOpenings[P].some(([w,S])=>E>=w&&E<=S),C=new Map;for(let P=0;P<M.length;P++){let f=function(i,M1,N1){o.add(i),L(i,M1,N1)},[E,w,S,k,F]=M[P];if(P){let[i,M1,N1,d,y]=M[P-1],h=(E+i)/2,W1=(J1,s,G1,a,P1,b,H1)=>X(K(i,J1),K(i,s),K(E,G1),K(E,a),P1,b,H1);W1(M1,y,F,w,"#757775",0.09,1);{if(!_(h)&&(d-N1>0.45||k-S>0.45)){if(W1(N1,d,k,S,A?"#b5b2a5":"#7b9055",0.115,A?2:5),!A&&d-N1>1.2&&k-S>1.2)W1(N1,N1+0.2,S+0.2,S,"#b7b2a3",0.125,0),W1(d-0.2,d,k,k-0.2,"#b7b2a3",0.125,0)}if(!O&&!G(1,h)){let J1=(s)=>s<135?1.15+0.8*Math.max(0,(s+460)/595):2.1;W1(y,y+J1(i),F+J1(E),F,"#b8ad9c",0.074,2)}else if(A)for(let J1 of[-1,1]){if(G(J1<0?0:1,h))continue;let s=J1<0?M1:y,G1=J1<0?w:F;W1(s,s+J1*1.5,G1+J1*1.5,G1,"#a4a58a",0.092,1),W1(s+J1*1.5,s+J1*4.7,G1+J1*4.7,G1+J1*1.5,"#999a93",0.087,1)}}}if(_(E)){v();continue}let o=new Set;if(k-S<0.45)f("center","opposing",K(E,(k+S)/2));for(let i of[-1,1]){let M1=i<0?w:F;if(!G(i<0?0:1,E))f("edge"+i,"edge",K(E,M1-i*0.28));if(H.dividedRuns.some(([d,y,h])=>d===i&&E>=y&&E<=h)){let d=H.dividedLanes;for(let y=1;y<d;y++)f(i+"lane"+y,"lane",N(M[P],i,y/d))}else if(O)f("cycle"+i,"edge",K(E,M1-i*2.65));if(P%22===12){let d=(O?1:-1)*i;W(N(M[P],i,0.5),O?[d,0]:[0,d])}}v(o)}v();for(let P of H.crossingStations){let E=M.findIndex((f)=>f[0]>=P);if(E<=0)continue;let w=M[E-1],S=M[E],k=(P-w[0])/(S[0]-w[0]),F=(f)=>w[f]+k*(S[f]-w[f]),o=F(3)-F(2)>1?[[F(1),F(2)],[F(3),F(4)]]:[[F(1),F(4)]];for(let[f,i]of o)I([K(P,f+0.25),K(P,i-0.25)],4);for(let f of[-1,1]){let i=(O?1:-1)*f,M1=P-i*4.1,N1=f<0?F(1):F(3),d=f<0?F(2):F(4);B("stop",[K(M1,N1+0.25),K(M1,d-0.25)])}}if(!O){let P=M.find((F)=>F[0]>=144),E=M.find((F)=>F[0]>=168),w=(P[2]+P[3])/2,S=(E[2]+E[3])/2,k=(F)=>K(P[0]+(E[0]-P[0])*F,w+(S-w)*F);for(let F=1;F<11;F++){let o=F/11,[f,i]=k(o),M1=o*1.75;Y([[f-M1,i+0.85],[f+M1,i-0.85],[f+M1,i-0.55],[f-M1,i+1.15]],"#e2decd",0.158)}}}}function $6($,J){let{stroke:X,polygon:B,profile:I,atDistance:Y,flat:W,quad:H,beam:M}=J;for(let O of $.edges)X("seam",O);for(let O of $.observedEdges)X("curbJoint",O);for(let O of $.parking)B(O.ring,"#96948b",0.074);for(let O of $.bikes)B(O.ring,"#b2aa9b",0.074);for(let O of $.parking)for(let A of O.rows)X("parking",A);for(let O of $.bikes)for(let[A,K]of O.rows){let _=W(...A,0.73),N=W(...K,0.73);M(W(...A,0.07),_,0.052,"#827e72"),M(_,N,0.052,"#a29e92"),M(N,W(...K,0.07),0.052,"#827e72")}for(let O of $.stairs){let A=I(O.points,1.25),K=A.at(-1).d,_=O.count||Math.max(2,Math.round(K/0.43)),N=(L,v)=>[-1,1].map((P)=>W(L.x+P*L.nx*O.width/2,L.z+P*L.nz*O.width/2,v)),G=N(A[0],0.085),C;for(let L=1;L<=_;L++){let v=N(Y(A,L*K/_),0.085),P=Math.max(...[...G,...v].map((w)=>w[1])),E=([w,,S],k)=>[w,k,S];if(H(E(G[0],P),E(G[1],P),E(v[1],P),E(v[0],P),L%2?"#b1aa97":"#b9b19e"),C!==void 0)H(E(G[0],C),E(G[1],C),E(G[1],P),E(G[0],P),"#948d7c");C=P,G=v}}for(let O of $.fixtures){let[A,K]=O.p;if(O.type==="bollard"){M(W(A,K,0.04),W(A,K,0.85),0.18,"#787971");continue}let[_,N]=O.dir,G=(C,L,v)=>W(A+C*_-L*N,K+C*N+L*_,v);if(M(G(-3.4,0,0),G(-3.4,0,2.9),0.12,"#6f777a"),H(G(-3.4,-0.05,1.7),G(-3.4,0.55,1.7),G(-3.4,0.55,2.85),G(-3.4,-0.05,2.85),"#c9cfd2"),M(G(-3.4,0.25,2.86),G(-3.4,0.25,2.98),0.62,"#3f6f9a"),O.shelter){for(let E of[-2.8,0,2.8])M(G(E,0.95,0),G(E,0.95,2.55),0.1,"#737a7d"),M(G(E,-0.19999999999999998,0),G(E,-0.19999999999999998,2.55),0.08,"#737a7d");let P=(E,w,S)=>G(E,w,S);H(P(-3.1,-0.6,2.75),P(3.1,-0.6,2.75),P(3.1,1.2,2.75),P(-3.1,1.2,2.75),"#c8cbca"),H(P(-3.1,-0.6,2.55),P(3.1,-0.6,2.55),P(3.1,1.2,2.55),P(-3.1,1.2,2.55),"#8e9394");for(let[E,w,S,k]of[[-3.1,-0.6,3.1,-0.6],[-3.1,1.2,3.1,1.2],[-3.1,-0.6,-3.1,1.2],[3.1,-0.6,3.1,1.2]])H(P(E,w,2.55),P(S,k,2.55),P(S,k,2.75),P(E,w,2.75),"#aeb2b2");H(G(-2.8,0.95,0.25),G(2.8,0.95,0.25),G(2.8,0.95,2.2),G(-2.8,0.95,2.2),"#93a3a6");for(let E of[0.83,1.0699999999999998])H(G(2.15,E,0.1),G(2.8,E,0.1),G(2.8,E,2.1),G(2.15,E,2.1),"#d9dcd4");H(G(2.15,0.83,2.1),G(2.8,0.83,2.1),G(2.8,1.0699999999999998,2.1),G(2.15,1.0699999999999998,2.1),"#9ea3a3")}if(O.bench||O.shelter)M(G(-1.6,0.55,0.46),G(1.6,0.55,0.46),0.38,"#8a8f90")}}var r3={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function F0($,J){if($.length<2)return $;let[X,B]=J||(([_,N])=>[N[1]-_[1],_[0]-N[0]])([$[0],$.at(-1)]),I=Math.hypot(X,B),Y=X/I,W=B/I,H=-W,M=Y,O=0;for(let[_,N]of $)O+=_*Y+N*W;O/=$.length;let A=$.map(([_,N])=>_*H+N*M),K=[Math.min(...A),Math.max(...A)];if($[0][0]*H+$[0][1]*M>$.at(-1)[0]*H+$.at(-1)[1]*M)K.reverse();return K.map((_)=>[O*Y+_*H,O*W+_*M])}function J6($,J,X=r3.crosswalk.depth,B){let{bar:I,gap:Y}=r3.crosswalk,W=$.at(-1).d,H=Math.floor((W+Y)/(I+Y)),M=(W-(H-1)*(I+Y))/2,O=[];for(let A=0;A<H;A++){let K=J($,M+A*(I+Y)),[_,N]=B||[K.nx,K.nz],G=X/(2*Math.hypot(_,N));O.push([[-1,1].map((C)=>[K.x+C*_*G,K.z+C*N*G]),I])}return O}var k7={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function C0({center:$,direction:J,length:X,movement:B}){let I=Math.hypot(...J),Y=J[0]/I,W=J[1]/I;return k7[B].map(([H,M])=>[$[0]+X*(M*Y+H*W),$[1]+X*(M*W-H*Y)])}var V3="#eee9d9",Z6="#c7c6b6",q0=new Map;function D8($){if(!q0.has($))q0.set($,[1,3,5].map((J)=>parseInt($.slice(J,J+2),16)/255));return q0.get($)}var K6="#6b6d6a",w7="#999791";async function X6(){let $=F3("art/environment/city-first.webp"),[J,X,B,I]=await Promise.all([p2("art/3d/surfaces.json",{fetcher:G8}),p2("data/zhongguancun-avenue.json",{fetcher:G8}),C8((H)=>H8($||"art/environment/city-preview.webp?v=16200",H?{cache:"reload"}:void 0)),C8((H)=>H8("art/environment/city-land.webp?v=3",H?{cache:"reload"}:void 0))]);B.anisotropy=4,R1.envCityMap.value=B,B.userData.standIn=Boolean($),R1.envLandMap.value=I;let Y=(H)=>p2(H,{read:"blob"}).then((M)=>new Response(M.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),W=w8.then(()=>Promise.all([Y("art/3d/paving.bin.gz"),Y("art/3d/bridge-decks.bin.gz"),p2("art/3d/footbridges.json")])).then(([H,M,O])=>({packed:H,deckBuffer:M,footbridges:O}));return{data:J,avenue:X,context:B,heavy:W}}function Y6($,J,X,B,{data:I,avenue:Y,context:W,heavy:H},M){let O=W,{height:A}=J,K=new T2.Group,_=new T2.Group,N=new T2.Group,G=new Map;$.add(K,_),N.visible=!1,K.add(N);let[C,L,v,P]=Z3,E=new T2.PlaneGeometry(v-C,P-L,180,150);E.rotateX(-Math.PI/2),E.translate((v+C)/2,0,(L+P)/2);let w=E.attributes.position;for(let h=0;h<w.count;h++)w.setY(h,B(w.getX(h),w.getZ(h))-0.7);let S=new T2.ShaderMaterial({uniforms:J.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}",fragmentShader:`${K8}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`}),k=new T2.Mesh(E,S);k.renderOrder=g5,$.add(k);let F=!1,o=0;if(O.userData.standIn)M3.then(()=>C8(()=>H8("art/environment/city-preview.webp?v=16200"))).then((h)=>{if(h.anisotropy=4,R1.envCityMap.value===O)R1.envCityMap.value=h,X();O.dispose(),O=h},(h)=>console.warn("City map",h));function f(h){let W1=v2().textureSize>=1024?6:3;if(F||h>W1||Date.now()<o)return;F=!0,C3.then(()=>H8("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((J1)=>{J1.anisotropy=4,R1.envCityMap.value=J1,O.dispose(),X()},()=>{F=!1,o=Date.now()+30000})}let i=[],M1=!1,d={data:I,roads:K,sports:_,outer:k,guide:N,detail:f,setWide:(h)=>{M1=h;for(let W1 of i)W1.setWide(h)}};Promise.all([H,i8()]).then(([h])=>H3(()=>y(h))).catch((h)=>console.error("Campus surfaces",h));function y({packed:h,deckBuffer:W1,footbridges:J1}){function s(V,T,j,g,n,_1=0,k1=null){let X1=V.id+":"+Math.floor(T[0]/175)+","+Math.floor(T[2]/175),r=G.get(X1);if(!r)r={group:V,p:[],c:[],k:[],a:[]},G.set(X1,r);if(r.p.push(...T,...j,...g),r.c.push(...n,...n,...n),r.k.push(_1,_1,_1),V===_)r.a.push(...k1?k1.flat():[0,0,0,0,0,0,0,0,0])}function G1(V,T,j){return[V,A(V,T)+j,T]}function a(V,T,j,g,n,_1,k1=0,X1=null){s(V,T,j,g,_1,k1,X1&&[X1[0],X1[1],X1[2]]),s(V,T,g,n,_1,k1,X1&&[X1[0],X1[2],X1[3]])}let P1={groundExtent:M?.groundExtent??{value:null},extentBounds:M?.bounds??{value:new T2.Vector4(0,0,1,1)}},b=2,H1={value:0},g1=new T2.Vector2,v1=(V)=>new T2.ShaderMaterial({side:T2.DoubleSide,uniforms:{...J.thematic,...P1,...V?{linePixel:H1}:{}},defines:{...M?.groundExtent?{GROUND_EXTENT:1}:{},...V?{LINES:1}:{}},...V?{transparent:!0,depthWrite:!1,blending:T2.CustomBlending,blendEquation:T2.AddEquation,blendSrc:T2.SrcAlphaFactor,blendDst:T2.OneMinusSrcAlphaFactor,blendSrcAlpha:T2.ZeroFactor,blendDstAlpha:T2.OneFactor}:{},vertexShader:`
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
    }`}),I1=v1(!1),Z2=v1(!0);function t1(V,T,j){if(!j.isOrthographicCamera){H1.value=0;return}let g=V.getRenderTarget(),n=g?g.height:V.getDrawingBufferSize(g1).y;H1.value=(j.top-j.bottom)/j.zoom/Math.max(1,n)}function x1(V,T=2.4){let j=[],g=0;for(let n=1;n<V.length;n++){let[_1,k1]=V[n-1],[X1,r]=V[n],F1=X1-_1,C1=r-k1,w1=Math.hypot(F1,C1);if(w1<0.003)continue;let u1=Math.ceil(w1/T);for(let O1=0;O1<u1;O1++)j.push([_1+F1*O1/u1,k1+C1*O1/u1,g+w1*O1/u1]);g+=w1}if(g)j.push([...V.at(-1),g]);return j.map(([n,_1,k1],X1)=>{let r=j[Math.max(0,X1-1)],F1=j[Math.min(j.length-1,X1+1)],C1=F1[0]-r[0],w1=F1[1]-r[1],u1=Math.hypot(C1,w1)||1;return{x:n,z:_1,d:k1,nx:-w1/u1,nz:C1/u1}})}function t(V,T,j){let g=V.x+T*V.nx,n=V.z+T*V.nz;return[g,j===null?A(g,n):j,n]}function h1(V,T,j){let g={};for(let n of["x","z","nx","nz","d"])g[n]=V[n]+(T[n]-V[n])*j;return g}function j1(V,T,j,g,n,_1,k1=0,X1=null){let r=D8(n);for(let F1=1;F1<T.length;F1++){let C1=T[F1-1],w1=T[F1];if(w1.d<=C1.d)continue;for(let u1=C1.d;u1<w1.d-0.00001;){let O1=X1?X1[0]+X1[1]:1,A1=u1-Math.floor((u1+0.0000001)/O1)*O1,X2=!X1||A1<X1[0]-0.0000001,R2=X1?Math.min(w1.d,u1-A1+(X2?X1[0]:O1)):w1.d;if(X2){let A2=h1(C1,w1,(u1-C1.d)/(w1.d-C1.d)),l1=h1(C1,w1,(R2-C1.d)/(w1.d-C1.d)),_2=[[A2,-1],[A2,1],[l1,1],[l1,-1]],B2=_2.map(([q2,$2])=>{let U2=t(q2,j+$2*g/2,null);return U2[1]+=_1,U2});a(V,...B2,r,k1,V===_?_2.map(([q2,$2])=>[q2.nx*$2*g/2,0,q2.nz*$2*g/2]):null)}u1=R2}}}function V1(V,T,j,g,n){let _1=new T2.Vector3(...T),k1=new T2.Vector3(...j),X1=k1.clone().sub(_1).normalize(),r=new T2.Vector3().crossVectors(X1,Math.abs(X1.y)>0.9?new T2.Vector3(1,0,0):new T2.Vector3(0,1,0)).normalize().multiplyScalar(g/2),F1=new T2.Vector3().crossVectors(X1,r).normalize().multiplyScalar(g/2),C1=(A1)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([X2,R2])=>A1.clone().addScaledVector(r,X2).addScaledVector(F1,R2).toArray()),w1=C1(_1),u1=C1(k1),O1=D8(n);for(let A1=0;A1<4;A1++)a(V,w1[A1],w1[(A1+1)%4],u1[(A1+1)%4],u1[A1],O1);a(V,...u1,O1)}let U1=new DataView(h);for(let V=0;V<U1.byteLength;V+=14){let T=U1.getUint16(V+12,!0),j=[0,4,8].map((g)=>G1(U1.getInt16(V+g,!0)/16,U1.getInt16(V+g+2,!0)/16,0.032));s(K,...j,D8(T===1?K6:T===4?"#a09b90":w7),T)}let M2=new DataView(W1);for(let V=0;V<M2.byteLength;V+=40){if(M2.getUint8(V+39))continue;let T=[0,12,24].map((j)=>[0,4,8].map((g)=>M2.getFloat32(V+j+g,!0)));s(K,...T,[36,37,38].map((j)=>M2.getUint8(V+j)/255))}function Y2(V,T){let j=1;while(j<V.length-1&&V[j].d<T)j++;let g=V[j-1],n=V[j];return h1(g,n,T2.MathUtils.clamp((T-g.d)/(n.d-g.d),0,1))}function I2(V,T,j=0){let g=r3[V];j1(K,T,j,g.width,g.color||V3,g.lift??0.158,0,g.pattern)}function Q2(V,T,j){for(let[g,n]of J6(x1(F0(V,j),1),Y2,T,j))j1(K,x1(g,1),0,n,"#dedbcc",0.162)}function e1(V,T,j){let g=T2.ShapeUtils.triangulateShape(V.map(([n,_1])=>new T2.Vector2(n,_1)),[]);for(let n of g)s(K,...n.map((_1)=>G1(...V[_1],j)),D8(T))}let K2=Y.sections,e=(V)=>Y.openings.some(([T,j])=>V>=T&&V<=j);function D1(V,T,j){return G1(V,T,j)}function Z1(V,T){if(T<K2[0][0]||T>K2.at(-1)[0])return!1;let j=Math.min(K2.length-1,Math.round((T-K2[0][0])/2));return V>=K2[j][1]-0.45&&V<=K2[j][3]+0.45}function z1(V,T){let j=V.findIndex((k1)=>k1[0]>=T);if(j<=0)return j===0?V[0]:V.at(-1);let g=V[j-1],n=V[j],_1=(T-g[0])/(n[0]-g[0]);return g.map((k1,X1)=>k1+(n[X1]-k1)*_1)}let J2=Y.junction.verges;for(let V=1;V<K2.length;V++){let[T,j,,g]=K2[V-1],[n,_1,,k1]=K2[V];if(T<J2[0][0]||n>J2.at(-1)[0]||e((T+n)/2))continue;let[,X1,r]=z1(J2,T),[,F1,C1]=z1(J2,n);for(let[w1,u1,O1,A1]of[[X1,j,_1,F1],[g,r,C1,k1]])a(K,G1(w1,T,0.052),G1(u1,T,0.052),G1(O1,n,0.052),G1(A1,n,0.052),D8("#9a958b"),2)}for(let V of Y.sides){let T=x1(V.points,1.7),j=V.kind==="footway",g=V.kind==="cycleway";j1(K,T,0,j?2.45:g?3.1:4.4,j?"#9c968c":g?"#878883":K6,0.067,j?2:1)}for(let V=1;V<K2.length;V++){let[T,j,g,n]=K2[V-1],[_1,k1,X1,r]=K2[V],F1=(C1,w1,u1,O1,A1,X2,R2)=>{let A2=Math.max(1,Math.ceil(Math.max(Math.abs(w1-C1),Math.abs(u1-O1))/2));for(let l1=0;l1<A2;l1++){let _2=l1/A2,B2=(l1+1)/A2;a(K,D1(C1+(w1-C1)*_2,T,A1),D1(C1+(w1-C1)*B2,T,A1),D1(O1+(u1-O1)*B2,_1,A1),D1(O1+(u1-O1)*_2,_1,A1),D8(X2),R2)}};if(F1(j,g,X1,k1,0.09,"#767875",1),F1(g,n,r,X1,0.09,"#777975",1),!e((T+_1)/2))F1(g-0.22,g+0.22,X1+0.22,X1-0.22,0.16,"#c2baa1",0),F1(j-0.16,j+0.1,k1+0.1,k1-0.16,0.12,"#a8a596",0),F1(n-0.1,n+0.16,r+0.16,r-0.1,0.12,"#a8a596",0);if(V%28===0&&!e(T))for(let[C1,w1]of[[(j+g)/2,1],[(g+n)/2,-1]]){let u1=(A1,X2)=>G1(C1+X2,T+w1*A1,0.18),O1=D8("#afd6d9");a(N,u1(-1.9,-0.18),u1(-1.9,0.18),u1(0.3,0.18),u1(0.3,-0.18),O1),s(N,u1(0.3,-0.72),u1(0.3,0.72),u1(2,0),O1)}}function d1(V){let T=Y.openings.find(([n,_1])=>V>=n&&V<=_1),[j,g]=T?[T[0]-20,T[1]+20]:[V-12,V+12];return[z1(K2,g)[2]-z1(K2,j)[2],g-j]}for(let V of Y.markings)if(V.type==="crosswalk"){let T=V.points.reduce((j,g)=>j+g[1],0)/V.points.length;Q2(V.points,V.depth,d1(T))}else if(V.type==="arrow")e1(C0(V),V3,0.16);else I2(V.type,x1(V.points,1.4));let L2={profile:x1,atDistance:Y2,flat:G1,crossing:Q2,polygon:e1,link:(V,T,j,g)=>j1(K,x1(V,1.8),0,T,j,0.068,g),stroke:(V,T)=>I2(V,x1(T,1.4)),beam:(V,T,j,g)=>V1(K,V,T,j,g),quad:(V,T,j,g,n)=>a(K,V,T,j,g,D8(n)),band:(V,T,j,g,n,_1,k1)=>{let X1=Math.max(1,Math.ceil(Math.max(Math.hypot(T[0]-V[0],T[1]-V[1]),Math.hypot(j[0]-g[0],j[1]-g[1]))/2)),r=(F1,C1,w1)=>G1(F1[0]+(C1[0]-F1[0])*w1/X1,F1[1]+(C1[1]-F1[1])*w1/X1,_1);for(let F1=0;F1<X1;F1++)a(K,r(V,T,F1),r(V,T,F1+1),r(g,j,F1+1),r(g,j,F1),D8(n),k1)},guideArrow:(V,T)=>{let j=C0({center:V,direction:T,length:3.6,movement:"through"}),g=T2.ShapeUtils.triangulateShape(j.map(([n,_1])=>new T2.Vector2(n,_1)),[]);for(let n of g)s(N,...n.map((_1)=>G1(...j[_1],0.18)),D8("#afd6d9"))}};e5(I.citySections,L2),$6(I.campusStreets,L2);function D2(V,T){return I.citySections.some((j)=>{let[g,n]=j.axis==="x"?[V,T]:[T,V];if(g<j.sections[0][0]||g>j.sections.at(-1)[0])return!1;let[,_1,,,k1]=z1(j.sections,g);return n>=_1-1&&n<=k1+1&&j.crossingStations.some((X1)=>Math.abs(X1-g)<9)})}function s1(V,T){return I.citySections.some((j)=>{let[g,n]=j.axis==="x"?[V,T]:[T,V];if(g<j.sections[0][0]||g>j.sections.at(-1)[0])return!1;let[,_1,,,k1]=z1(j.sections,g);return n>=_1-6&&n<=k1+6})}let W2=Y.markings.filter((V)=>V.type==="crosswalk").map((V)=>{let T=V.points.reduce((j,g)=>j+g[1],0)/V.points.length;return F0(V.points,d1(T))}),x2=(V,T)=>W2.some(([j,g])=>{let n=g[0]-j[0],_1=g[1]-j[1],k1=Math.max(0,Math.min(1,((V-j[0])*n+(T-j[1])*_1)/(n*n+_1*_1)));return Math.hypot(j[0]+n*k1-V,j[1]+_1*k1-T)<5});for(let{p:V,axis:T,width:j,marked:g}of I.crossings){let[n,_1]=V,[k1,X1]=T,r=-X1,F1=k1;if(Z1(n,_1)||x2(n,_1)||D2(n,_1)||g==="location only"&&s1(n,_1))continue;Q2([[n-r*j/2,_1-F1*j/2],[n+r*j/2,_1+F1*j/2]],3.3)}for(let V of I.imagePaint.filter((T)=>!Z1(...T.points[0])))j1(K,x1(V.points),0,V.width,V.color,0.121);for(let[,V]of I.curbs){let T=x1(V,1);for(let j=1;j<T.length;j++){let g=T[j-1],n=T[j];V1(K,[g.x,A(g.x,g.z)+0.12,g.z],[n.x,A(n.x,n.z)+0.12,n.z],0.145,"#bab6a6")}}let a2=[];for(let{p:V,axis:T,width:j}of I.signals){if(a2.some((F1)=>Math.hypot(F1[0]-V[0],F1[1]-V[1])<9))continue;a2.push(V);let[g,n]=T,_1=V[1]+g*(j/2+0.8),k1=V[0]-n*(j/2+0.8);if(Z1(...V)){let[,F1,,C1]=z1(K2,_1);k1=n>0?F1-0.7:C1+0.7}let X1=A(k1,_1);V1(K,[k1,X1,_1],[k1,X1+4.5,_1],0.14,Z6);let r=[k1+n*2.8,X1+4.35,_1-g*2.8];V1(K,[k1,X1+4.35,_1],r,0.13,Z6),V1(K,[r[0],r[1]-0.72,r[2]],r,0.3,"#404845");for(let F1=0;F1<3;F1++){let C1=[r[0]-g*0.17,r[1]-0.13-0.23*F1,r[2]-n*0.17];V1(K,C1,[C1[0]-g*0.05,C1[1],C1[2]-n*0.05],0.13,["#ad7465","#a79764","#688b75"][F1])}}let Q=B,U={walk:D8("#8f928e"),fascia:D8("#bec1c0"),soffit:D8("#959a9a"),panel:D8("#c9cbc8"),inner:D8("#b3b5b2"),rail:"#7d878b",pier:"#c2bfb7",tread:D8("#aaa79e"),riser:D8("#8e8b83")},z=0.9,Q1=1.15,m=(V,T,j)=>[V[0]+T[0]*j,V[1]+T[1]*j],u=(V,T)=>{let j=T[0]-V[0],g=T[1]-V[1],n=Math.hypot(j,g)||1;return[j/n,g/n]},K1=(V,T)=>[V[0],T,V[1]];function m1(V,T,j,g,n){let _1=[n[0]*0.08,n[1]*0.08],X1=[V[0]-_1[0],V[1]-_1[1]],r=[T[0]-_1[0],T[1]-_1[1]],F1=[V[0]+_1[0],V[1]+_1[1]],C1=[T[0]+_1[0],T[1]+_1[1]];a(K,K1(F1,j-z*0.5),K1(C1,g-z*0.5),K1(C1,g+0.3),K1(F1,j+0.3),U.panel),a(K,K1(X1,j),K1(r,g),K1(r,g+0.3),K1(X1,j+0.3),U.inner),a(K,K1(F1,j+0.3),K1(C1,g+0.3),K1(r,g+0.3),K1(X1,j+0.3),U.panel);let w1=Math.hypot(T[0]-V[0],T[1]-V[1]),u1=Math.max(1,Math.round(w1/1.5));for(let O1=0;O1<=u1;O1++){let A1=O1/u1,X2=j+(g-j)*A1,R2=V[0]+(T[0]-V[0])*A1,A2=V[1]+(T[1]-V[1])*A1;V1(K,[R2,X2+0.3,A2],[R2,X2+Q1,A2],0.06,U.rail)}for(let O1 of[0.7,Q1])V1(K,[V[0],j+O1,V[1]],[T[0],g+O1,T[1]],O1===Q1?0.07:0.045,U.rail)}function a1(V,T,j,g,n,_1=[!0,!0],k1=z){let X1=u(V,T),r=[-X1[1],X1[0]],F1=n/2,C1=[V[0]+r[0]*F1,V[1]+r[1]*F1],w1=[V[0]-r[0]*F1,V[1]-r[1]*F1],u1=[T[0]+r[0]*F1,T[1]+r[1]*F1],O1=[T[0]-r[0]*F1,T[1]-r[1]*F1];a(K,K1(C1,j),K1(u1,g),K1(O1,g),K1(w1,j),U.walk),a(K,K1(C1,j-k1),K1(u1,g-k1),K1(O1,g-k1),K1(w1,j-k1),U.soffit);for(let[A1,X2]of[[C1,u1],[w1,O1]])a(K,K1(A1,j),K1(X2,g),K1(X2,g-k1),K1(A1,j-k1),U.fascia);if(_1[0])m1(C1,u1,j,g,r);if(_1[1])m1(w1,O1,j,g,[-r[0],-r[1]])}function p1(V,T,j,g,n=z){let _1=[-T[1],T[0]],k1=g/2,X1=[V[0]+_1[0]*k1,V[1]+_1[1]*k1],r=[V[0]-_1[0]*k1,V[1]-_1[1]*k1];return a(K,K1(X1,j),K1(r,j),K1(r,j-n),K1(X1,j-n),U.fascia),[X1,r]}function i1(V,T,j=0.7){let g=Q(V[0],V[1]);if(T-g<0.3)return;V1(K,[V[0],g,V[1]],[V[0],T,V[1]],j,U.pier)}for(let V of J1?.bridges||[]){let T=V.width,j=-1/0;for(let X1 of V.decks)for(let r=1;r<X1.length;r++)for(let F1=0;F1<=1;F1+=0.05){let C1=X1[r-1][0]+(X1[r][0]-X1[r-1][0])*F1,w1=X1[r-1][1]+(X1[r][1]-X1[r-1][1])*F1;j=Math.max(j,Q(C1,w1))}let g=j+5+z,n=(X1)=>X1[0].toFixed(1)+","+X1[1].toFixed(1),_1=new Map;for(let X1 of V.flights){if(!_1.has(n(X1.at)))_1.set(n(X1.at),[]);_1.get(n(X1.at)).push(X1)}let k1=new Map;for(let X1 of V.decks)for(let r of[X1[0],X1.at(-1)])k1.set(n(r),(k1.get(n(r))||0)+1);for(let X1 of V.decks)for(let r=1;r<X1.length;r++){let F1=X1[r-1],C1=X1[r],w1=u(F1,C1),u1=[-w1[1],w1[0]],O1=[!1,!1];for(let[A1,X2,R2]of[[F1,-1,!0],[C1,1,!1]]){if(R2?r!==1:r!==X1.length-1)continue;let A2=_1.get(n(A1))||[],l1=k1.get(n(A1))>1,_2=A2.length?Math.max(...A2.map(($2)=>$2.width))+0.3:l1?T/2:0.4,B2=m(A1,w1,X2*_2);if(a1(R2?B2:A1,R2?A1:B2,g,g,T,[!A2.some(($2)=>$2.dir[0]*u1[0]+$2.dir[1]*u1[1]>0.5),!A2.some(($2)=>$2.dir[0]*u1[0]+$2.dir[1]*u1[1]<-0.5)]),!l1){let[$2,U2]=p1(B2,w1,g,T);if(!A2.some((F2)=>F2.dir[0]*w1[0]*X2+F2.dir[1]*w1[1]*X2>0.5))m1($2,U2,g,g,[w1[0]*X2,w1[1]*X2])}let q2=Q(A1[0],A1[1]);V1(K,[A1[0]-u1[0]*T*0.25,q2,A1[1]-u1[1]*T*0.25],[A1[0]-u1[0]*T*0.25,g-z,A1[1]-u1[1]*T*0.25],0.8,U.pier),V1(K,[A1[0]+u1[0]*T*0.25,q2,A1[1]+u1[1]*T*0.25],[A1[0]+u1[0]*T*0.25,g-z,A1[1]+u1[1]*T*0.25],0.8,U.pier),V1(K,[A1[0]-u1[0]*T*0.42,g-z-0.35,A1[1]-u1[1]*T*0.42],[A1[0]+u1[0]*T*0.42,g-z-0.35,A1[1]+u1[1]*T*0.42],0.7,U.pier)}if(a1(F1,C1,g,g,T),r<X1.length-1){let A1=T/2,X2=C1,R2=[[-A1,-A1],[A1,-A1],[A1,A1],[-A1,A1]].map(([A2,l1])=>[X2[0]+w1[0]*A2+u1[0]*l1,X2[1]+w1[1]*A2+u1[1]*l1]);a(K,...R2.map((A2)=>K1(A2,g+0.004)),U.walk),a(K,...R2.map((A2)=>K1(A2,g-z)),U.soffit)}}for(let X1 of V.flights){let{dir:r,width:F1}=X1,C1=V.decks.find((w2)=>n(w2[0])===n(X1.at)||n(w2.at(-1))===n(X1.at)),w1=C1?n(C1[0])===n(X1.at)?u(C1[1],C1[0]):u(C1.at(-2),C1.at(-1)):r,O1=Math.abs(r[0]*-w1[1]+r[1]*w1[0])>0.5?m(m(X1.at,w1,F1/2+0.15),r,T/2):m(X1.at,r,F1+0.3),A1=m(O1,r,14),X2=g-Q(A1[0],A1[1]),R2=Math.max(4,Math.round(X2/0.155)),A2=X2/R2,l1=0.3,_2=Math.floor(R2/2),B2=1.6,q2=(w2)=>w2*l1+(w2>_2?B2-l1:0),$2=[-r[1],r[0]],U2=F1/2,F2=(w2,d2,h2)=>[O1[0]+r[0]*w2+$2[0]*U2*h2,d2,O1[1]+r[1]*w2+$2[1]*U2*h2];for(let w2=0;w2<R2;w2++){let d2=g-(w2+1)*A2,h2=q2(w2),J8=w2===_2-1?q2(w2)+B2:q2(w2)+l1;a(K,F2(h2,d2+A2,-1),F2(h2,d2+A2,1),F2(h2,d2,1),F2(h2,d2,-1),U.riser),a(K,F2(h2,d2,-1),F2(h2,d2,1),F2(J8,d2,1),F2(J8,d2,-1),U.tread)}let n2=q2(R2-1)+l1;for(let w2 of[-1,1]){let d2=[O1[0]+$2[0]*U2*w2,O1[1]+$2[1]*U2*w2],h2=[d2[0]+r[0]*n2,d2[1]+r[1]*n2];a(K,K1(d2,g),K1(h2,g-X2+A2),K1(h2,g-X2-0.35),K1(d2,g-0.75),U.fascia),m1(d2,h2,g,g-X2+A2,[$2[0]*w2,$2[1]*w2])}a(K,F2(0,g-0.75,-1),F2(0,g-0.75,1),F2(n2,g-X2-0.35,1),F2(n2,g-X2-0.35,-1),U.soffit);let W8=m(O1,r,q2(_2)+B2/2);i1(W8,g-X2/2-0.3,0.5)}for(let X1 of V.ramps){let{points:r,width:F1}=X1,C1=[0];for(let A1=1;A1<r.length;A1++)C1.push(C1[A1-1]+Math.hypot(r[A1][0]-r[A1-1][0],r[A1][1]-r[A1-1][1]));let w1=Q(...r.at(-1))+0.05,u1=C1.at(-1),O1=(A1)=>g+(w1-g)*A1/u1;for(let A1=1;A1<r.length;A1++){let X2=r[A1-1],R2=r[A1],A2=O1(C1[A1-1]),l1=O1(C1[A1]),_2=Math.max(0.45,Math.min(z,Math.min(A2,l1)-Q(...R2)));if(a1(X2,R2,A2,l1,F1,[!0,!0],Math.min(A2,l1)-Math.max(Q(...X2),Q(...R2))<1.6?Math.max(A2,l1)-Math.min(Q(...X2),Q(...R2)):_2),A1<r.length-1){let B2=u(X2,R2),q2=R2,$2=F1/2,U2=[[q2[0]-B2[0]*$2-B2[1]*$2,q2[1]-B2[1]*$2+B2[0]*$2],[q2[0]+B2[0]*$2-B2[1]*$2,q2[1]+B2[1]*$2+B2[0]*$2],[q2[0]+B2[0]*$2+B2[1]*$2,q2[1]+B2[1]*$2-B2[0]*$2],[q2[0]-B2[0]*$2+B2[1]*$2,q2[1]-B2[1]*$2-B2[0]*$2]];a(K,...U2.map((F2)=>K1(F2,l1+0.005)),U.walk)}}for(let A1 of X1.columns||[]){let X2=0,R2=1/0;for(let _2=0;_2<r.length;_2++){let B2=Math.hypot(r[_2][0]-A1[0],r[_2][1]-A1[1]);if(B2<R2)R2=B2,X2=_2}let A2=0,l1=1/0;for(let _2=1;_2<r.length;_2++){let B2=r[_2-1],q2=r[_2],$2=q2[0]-B2[0],U2=q2[1]-B2[1],F2=Math.hypot($2,U2)||1,n2=Math.max(0,Math.min(1,((A1[0]-B2[0])*$2+(A1[1]-B2[1])*U2)/(F2*F2))),W8=Math.hypot(B2[0]+$2*n2-A1[0],B2[1]+U2*n2-A1[1]);if(W8<l1)l1=W8,A2=C1[_2-1]+F2*n2}if(O1(A2)-Q(A1[0],A1[1])>1.8)i1(A1,O1(A2)-z,0.55)}}}for(let[V,T]of I.sportsPaint)j1(_,x1(T,1.65),0,V,V3,0.082);for(let[V,T,j,g]of I.goals){let n=A((V[0]+T[0])/2,(V[1]+T[1])/2)+0.055,_1=(k1,X1,r=0)=>[k1[0]-j[0]*r,n+X1,k1[1]-j[1]*r];for(let k1 of[V,T])V1(_,_1(k1,0),_1(k1,g),0.1,V3),V1(_,_1(k1,g),_1(k1,g*0.77,1.1),0.07,V3),V1(_,_1(k1,g*0.77,1.1),_1(k1,0,1.5),0.07,V3);V1(_,_1(V,g),_1(T,g),0.1,V3),V1(_,_1(V,g*0.77,1.1),_1(T,g*0.77,1.1),0.07,V3)}let p=new Map;for(let V of G.values()){if(!p.has(V.group))p.set(V.group,[]);p.get(V.group).push({position:V.p,tint:V.c,surface:V.k,...V.group===_?{across:V.a}:{}})}for(let[V,T]of p)i.push(V===_?f3(V,Z2,T,{position:3,tint:3,surface:1,across:3}):f3(V,I1,T,{position:3,tint:3,surface:1}));_.traverse((V)=>{if(V.isMesh)V.onBeforeRender=t1});for(let V of i)V.setWide(M1);for(let V of[K,_])V.traverse((T)=>{if(T.isMesh)T.renderOrder=o3});G.clear(),X()}return d}import*as T3 from"three";function Q6($,J,X,B,I,Y,W,H=[]){let M=window.CAMPUS,O=[],A=new T3.Vector3,K=null;function _(b){if(!W||b.button>0)return;K={id:b.currentTarget.dataset.id,x:b.clientX,y:b.clientY,pointer:b.pointerId},W.dispatchEvent(new PointerEvent("pointerdown",b)),b.preventDefault()}addEventListener("pointerup",(b)=>{if(!K||b.pointerId!==K.pointer)return;let{id:H1,x:g1,y:v1}=K;if(K=null,H1&&Math.hypot(b.clientX-g1,b.clientY-v1)<6)setTimeout(()=>I(H1))},!0),addEventListener("pointercancel",()=>{K=null});let N=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function G(b){let H1=J.get(b.id);if(H1){let v1=b.campus==="thu"&&b.point;return new T3.Vector3(v1?v1[0]:H1.origin[0],H1.bounds[4]+1.3,v1?v1[1]:H1.origin[2])}let g1=b.point;if(!g1){let v1=(b.x-M.screenOrigin[0])/2.1213203436,I1=(b.y-M.screenOrigin[1])/1.0606601718;g1=[(v1+I1)/2,(I1-v1)/2]}return new T3.Vector3(g1[0],B.height(...g1)+0.5,g1[1])}let C={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},L=Object.fromEntries(Object.entries(C).filter(([,b])=>b)),v=new Map;for(let b of $.values()){let H1=G(b);if(!Number.isFinite(H1.x)||!Number.isFinite(H1.z))continue;let g1=N.indexOf(b.district);v.set(b.id,{id:b.id,name:b.name,short:L[b.id],district:b.district,pt:H1,rank:X.has(b.id)||b.major?-1:g1<0?6:g1,known:!["未命名","待核","未核名","地图单体"].some((v1)=>b.name.includes(v1)),source:b.source,title:[b.name,...b.aliases||[]].join(" · ")})}let P=new Map,E=new Map,w=(b,H1)=>Math.floor(b/30)+","+Math.floor(H1/30);for(let b of v.values()){let H1=w(b.pt.x,b.pt.z);if(!E.has(H1))E.set(H1,[]);E.get(H1).push(b)}for(let b of v.values()){let H1=Math.floor(b.pt.x/30),g1=Math.floor(b.pt.z/30);for(let v1=-1;v1<=1;v1++)for(let I1=-1;I1<=1;I1++)for(let Z2 of E.get(H1+v1+","+(g1+I1))||[]){if(Z2===b||b.name.length<2||Z2.name.length<2||!(b.name.includes(Z2.name)||Z2.name.includes(b.name)))continue;if((b.pt.x-Z2.pt.x)**2+(b.pt.z-Z2.pt.z)**2>900)continue;if(!P.has(b.id))P.set(b.id,[]);P.get(b.id).push(Z2.id)}}let S=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],k=[...v.values()].sort((b,H1)=>b.rank-H1.rank),F=S.map(([b,H1])=>v.has(b)?{...v.get(b),name:H1||v.get(b).name,priority:!0}:null).filter(Boolean),o=new Set(F.map((b)=>b.id)),f=k.filter((b)=>$.get(b.id)?.major&&!o.has(b.id)),i=420,M1={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},N1=[...v.values()].filter((b)=>b.known&&((b.id in C)||(b.district in M1))&&!o.has(b.id)&&b.name.length>=2&&b.name.length<=12).map((b)=>({...b,weight:b.id in C?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(b.name)?0.8:M1[b.district]})),d=B.info.labels.map(([b,H1,g1])=>({pt:new T3.Vector3(b,g1-B.info.datum+0.12,H1),n:g1,name:g1+" m"})),y=B.info.laser.map(([b,H1,g1,v1,I1,Z2,t1])=>({pt:new T3.Vector3(b,B.height(b,H1)+0.3,H1),name:g1.toFixed(2)+" m · "+v1,title:I1+" · "+Z2+" · "+t1})),h=new Map,W1=4,J1=[],s=0;function G1(b){let H1=performance.now();if(H1-s<300)return;s=H1;let g1=b.getBoundingClientRect();J1=[];for(let v1 of H){let I1=v1.getBoundingClientRect();if(I1.width&&I1.height&&!v1.closest("[hidden]"))J1.push([I1.left-g1.left,I1.top-g1.top,I1.right-g1.left,I1.bottom-g1.top])}}function a(b,H1,g1,v1,I1,Z2){let t1=b-g1/2-W1,x1=b+g1/2+W1,t=H1-v1-2,h1=H1+2;if(t1<0||x1>I1||t<0)return!1;return!J1.some(([j1,V1,U1,M2])=>t1<U1&&x1>j1&&t<M2&&h1>V1)}function P1(b,H1,g1,v1,I1){G1(H1);let{clientWidth:Z2,clientHeight:t1}=H1,x1=I1.density==="major",t=[],h1=new Set,j1=new Set,V1=0,U1=Z2<600,M2=Z2<600?12:28,Y2=Z2<600?42:55;function I2(Z1,z1,J2=!1){if(!Z1)return;if(A.copy(Z1.pt),I1.flat&&z1==="name")A.y=B.height(A.x,A.z)+0.5;if(A.project(b),A.z<-1||A.z>1||Math.abs(A.x)>1||A.y<-1||!J2&&A.y>1)return;let d1=z1==="minor";if(d1)z1="name";let L2=d1?U1?10:12:z1==="name"?U1?10.5:13:z1==="zone"?12:6.5,D2=z1==="name"?J2?18:6:16,s1=(A.x+1)*Z2/2,W2=J2?Math.max(40,(1-A.y)*t1/2):(1-A.y)*t1/2,x2=(Z1.name.length*L2+D2)/2,a2=z1==="name"?"marker"+(Z1.id===v1?" selected":d1?" minor":""):"height-label "+z1,Q=a2+(innerWidth>730?"|w|":"|n|")+Z1.name,U=h.get(Q),z=U?U[0]/2+W1:x2;if(s1<z||s1>Z2-z||W2<(U?U[1]+2:23)||W2<23||W2>t1-8||U&&!a(s1,W2,U[0],U[1],Z2,t1))return;if(!J2&&x1&&z1==="name"&&(W2<Math.min(80,t1*0.16)||W2>t1-Math.min(95,t1*0.12)))return;let Q1=d1?6:x1?M2:4,m=d1?26:x1?Y2:25;if(!J2&&(h1.has(Z1.name)||P.get(Z1.id)?.some((p1)=>j1.has(p1))||t.some(([p1,i1,p])=>Math.abs(p1-s1)<p+x2+Q1&&Math.abs(i1-W2)<m)))return;let u=O[V1];if(!u)u=document.createElement("button"),u.type="button",u.onpointerdown=_,u.onclick=(p1)=>{if((!W||p1.detail===0)&&u.dataset.id)I(u.dataset.id)},O.push(u),Y.append(u);if(V1++,u.hidden)u.hidden=!1;if(u.className!==a2)u.className=a2;if(u.textContent!==Z1.name)u.textContent=Z1.name;if(!U){let p1=[u.offsetWidth,u.offsetHeight];if(p1[0]>0){if(h.set(Q,p1),!a(s1,W2,p1[0],p1[1],Z2,t1)){u.hidden=!0,V1--;return}}}let K1=Z1.title||Z1.name,m1=Z1.id||"",a1=z1==="name"?0:-1;if(u.title!==K1)u.title=K1;if(u.dataset.id!==m1)u.dataset.id=m1;if(u.tabIndex!==a1)u.tabIndex=a1;if(u.style.translate=Math.round(s1)+"px "+Math.round(W2)+"px",t.push([s1,W2,x2]),z1==="name"){if(h1.add(Z1.name),Z1.id)j1.add(Z1.id)}}let Q2=I1.density!=="none";if(Q2&&I1.zones)for(let Z1 of I1.zones)I2(Z1,"zone");if(Q2){let Z1=v.get(v1),z1=I1.focusPin?.id===v1?I1.focusPin.pt:null,J2=Z1&&I1.top?.(v1);I2(Z1&&z1?{...Z1,pt:z1}:Z1&&J2>Z1.pt.y-1.3?{...Z1,pt:Z1.pt.clone().setY(J2+1.3)}:Z1,"name",!0)}if(I1.laser)for(let Z1 of y)I2(Z1,"laser");if(I1.contours){for(let Z1 of d)if(Z1.n%I1.interval===0)I2(Z1,"contour")}let e1=J.get(v1)?.bounds||$.get(v1)?.bounds,K2=e1?(Z1)=>Z1.x>e1[0]-4&&Z1.x<e1[3]+4&&Z1.z>e1[2]-4&&Z1.z<e1[5]+4:()=>!1,e=k;if(I1.density==="major"){for(let Z1 of f)A.copy(Z1.pt).project(b),Z1.distance=A.x**2+A.y**2;e=[...F,...f.sort((Z1,z1)=>Z1.distance-z1.distance)]}let D1=Math.max(4,Math.min(10,Math.round(Z2*t1/60000)+1));if(Q2)for(let Z1 of e){if(I1.density==="major"&&h1.size>=D1)break;if(!Z1.known||Z1.id===v1||K2(Z1.pt)||!Z1.priority&&(g1>680&&Z1.rank>4||g1>350&&Z1.rank>7))continue;I2(Z1,"name")}if(Q2&&I1.density==="major"&&g1<i){let Z1=g1*1.3,z1=I1.center?.x??0,J2=I1.center?.z??0,d1=[];for(let s1 of N1){if(g1>260&&s1.weight>0.3||Math.abs(s1.pt.x-z1)>Z1||Math.abs(s1.pt.z-J2)>Z1||j1.has(s1.id)||s1.id===v1||K2(s1.pt))continue;if(A.copy(s1.pt).project(b),Math.abs(A.x)>0.92||Math.abs(A.y)>0.92)continue;d1.push([s1.weight+Math.hypot(A.x,A.y*0.8),s1])}d1.sort((s1,W2)=>s1[0]-W2[0]);let L2=Z2<600?5:9,D2=0;for(let[,s1]of d1){if(D2>=L2)break;let W2=V1;if(I2(s1.short?{...s1,name:s1.short}:s1,"minor"),V1>W2)D2++}}for(let Z1=V1;Z1<O.length;Z1++)if(!O[Z1].hidden)O[Z1].hidden=!0}return{render:P1,anchor:G}}import{Controls as v7,MOUSE as S3,Quaternion as H6,Spherical as V6,TOUCH as R3,Vector2 as p8,Vector3 as a8,Plane as g7,Ray as x7,MathUtils as f7}from"three";var N6={type:"change"},R0={type:"start"},B6={type:"end"},a3=new x7,W6=new g7,b7=Math.cos(70*f7.DEG2RAD),V8=new a8,q8=2*Math.PI,l2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},T0=0.000001;class S0 extends v7{constructor($,J=null){super($,J);if(this.state=l2.NONE,this.enabled=!0,this.target=new a8,this.cursor=new a8,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:S3.ROTATE,MIDDLE:S3.DOLLY,RIGHT:S3.PAN},this.touches={ONE:R3.ROTATE,TWO:R3.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new a8,this._lastQuaternion=new H6,this._lastTargetPosition=new a8,this._quat=new H6().setFromUnitVectors($.up,new a8(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new V6,this._sphericalDelta=new V6,this._scale=1,this._panOffset=new a8,this._rotateStart=new p8,this._rotateEnd=new p8,this._rotateDelta=new p8,this._panStart=new p8,this._panEnd=new p8,this._panDelta=new p8,this._dollyStart=new p8,this._dollyEnd=new p8,this._dollyDelta=new p8,this._dollyDirection=new a8,this._mouse=new p8,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=u7.bind(this),this._onPointerDown=y7.bind(this),this._onPointerUp=h7.bind(this),this._onContextMenu=n7.bind(this),this._onMouseWheel=c7.bind(this),this._onKeyDown=d7.bind(this),this._onTouchStart=l7.bind(this),this._onTouchMove=o7.bind(this),this._onMouseDown=p7.bind(this),this._onMouseMove=m7.bind(this),this._interceptControlDown=i7.bind(this),this._interceptControlUp=s7.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(N6),this.update(),this.state=l2.NONE}update($=null){let J=this.object.position;if(V8.copy(J).sub(this.target),V8.applyQuaternion(this._quat),this._spherical.setFromVector3(V8),this.autoRotate&&this.state===l2.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let X=this.minAzimuthAngle,B=this.maxAzimuthAngle;if(isFinite(X)&&isFinite(B)){if(X<-Math.PI)X+=q8;else if(X>Math.PI)X-=q8;if(B<-Math.PI)B+=q8;else if(B>Math.PI)B-=q8;if(X<=B)this._spherical.theta=Math.max(X,Math.min(B,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(X+B)/2?Math.max(X,this._spherical.theta):Math.min(B,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let I=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let Y=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),I=Y!=this._spherical.radius}if(V8.setFromSpherical(this._spherical),V8.applyQuaternion(this._quatInverse),J.copy(this.target).add(V8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let Y=null;if(this.object.isPerspectiveCamera){let W=V8.length();Y=this._clampDistance(W*this._scale);let H=W-Y;this.object.position.addScaledVector(this._dollyDirection,H),this.object.updateMatrixWorld(),I=!!H}else if(this.object.isOrthographicCamera){let W=new a8(this._mouse.x,this._mouse.y,0);W.unproject(this.object);let H=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),I=H!==this.object.zoom;let M=new a8(this._mouse.x,this._mouse.y,0);M.unproject(this.object),this.object.position.sub(M).add(W),this.object.updateMatrixWorld(),Y=V8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(Y!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(Y).add(this.object.position);else if(a3.origin.copy(this.object.position),a3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(a3.direction))<b7)this.object.lookAt(this.target);else W6.setFromNormalAndCoplanarPoint(this.object.up,this.target),a3.intersectPlane(W6,this.target)}else if(this.object.isOrthographicCamera){let Y=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),Y!==this.object.zoom)this.object.updateProjectionMatrix(),I=!0}if(this._scale=1,this._performCursorZoom=!1,I||this._lastPosition.distanceToSquared(this.object.position)>T0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>T0||this._lastTargetPosition.distanceToSquared(this.target)>T0)return this.dispatchEvent(N6),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return q8/60*this.autoRotateSpeed*$;else return q8/60/60*this.autoRotateSpeed}_getZoomScale($){let J=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*J)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,J){V8.setFromMatrixColumn(J,0),V8.multiplyScalar(-$),this._panOffset.add(V8)}_panUp($,J){if(this.screenSpacePanning===!0)V8.setFromMatrixColumn(J,1);else V8.setFromMatrixColumn(J,0),V8.crossVectors(this.object.up,V8);V8.multiplyScalar($),this._panOffset.add(V8)}_pan($,J){let X=this.domElement;if(this.object.isPerspectiveCamera){let B=this.object.position;V8.copy(B).sub(this.target);let I=V8.length();I*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*I/X.clientHeight,this.object.matrix),this._panUp(2*J*I/X.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/X.clientWidth,this.object.matrix),this._panUp(J*(this.object.top-this.object.bottom)/this.object.zoom/X.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,J){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let X=this.domElement.getBoundingClientRect(),B=$-X.left,I=J-X.top,Y=X.width,W=X.height;this._mouse.x=B/Y*2-1,this._mouse.y=-(I/W)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(q8*this._rotateDelta.x/J.clientHeight),this._rotateUp(q8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let J=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(q8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);J=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-q8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);J=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(q8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);J=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-q8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);J=!0;break}if(J)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),B=0.5*($.pageY+J.y);this._rotateStart.set(X,B)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),B=0.5*($.pageY+J.y);this._panStart.set(X,B)}}_handleTouchStartDolly($){let J=this._getSecondPointerPosition($),X=$.pageX-J.x,B=$.pageY-J.y,I=Math.sqrt(X*X+B*B);this._dollyStart.set(0,I)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let X=this._getSecondPointerPosition($),B=0.5*($.pageX+X.x),I=0.5*($.pageY+X.y);this._rotateEnd.set(B,I)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(q8*this._rotateDelta.x/J.clientHeight),this._rotateUp(q8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),B=0.5*($.pageY+J.y);this._panEnd.set(X,B)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let J=this._getSecondPointerPosition($),X=$.pageX-J.x,B=$.pageY-J.y,I=Math.sqrt(X*X+B*B);this._dollyEnd.set(0,I),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let Y=($.pageX+J.x)*0.5,W=($.pageY+J.y)*0.5;this._updateZoomParameters(Y,W)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId){this._pointers.splice(J,1);return}}_isTrackingPointer($){for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId)return!0;return!1}_trackPointer($){let J=this._pointerPositions[$.pointerId];if(J===void 0)J=new p8,this._pointerPositions[$.pointerId]=J;J.set($.pageX,$.pageY)}_getSecondPointerPosition($){let J=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[J]}_customWheelEvent($){let J=$.deltaMode,X={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(J){case 1:X.deltaY*=16;break;case 2:X.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)X.deltaY*=10;return X}}function y7($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function u7($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function h7($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(B6),this.state=l2.NONE;break;case 1:let J=this._pointers[0],X=this._pointerPositions[J];this._onTouchStart({pointerId:J,pageX:X.x,pageY:X.y});break}}function p7($){let J;switch($.button){case 0:J=this.mouseButtons.LEFT;break;case 1:J=this.mouseButtons.MIDDLE;break;case 2:J=this.mouseButtons.RIGHT;break;default:J=-1}switch(J){case S3.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=l2.DOLLY;break;case S3.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=l2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=l2.ROTATE}break;case S3.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=l2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=l2.PAN}break;default:this.state=l2.NONE}if(this.state!==l2.NONE)this.dispatchEvent(R0)}function m7($){switch(this.state){case l2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case l2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case l2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function c7($){if(this.enabled===!1||this.enableZoom===!1||this.state!==l2.NONE)return;$.preventDefault(),this.dispatchEvent(R0),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(B6)}function d7($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function l7($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case R3.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=l2.TOUCH_ROTATE;break;case R3.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=l2.TOUCH_PAN;break;default:this.state=l2.NONE}break;case 2:switch(this.touches.TWO){case R3.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=l2.TOUCH_DOLLY_PAN;break;case R3.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=l2.TOUCH_DOLLY_ROTATE;break;default:this.state=l2.NONE}break;default:this.state=l2.NONE}if(this.state!==l2.NONE)this.dispatchEvent(R0)}function o7($){switch(this._trackPointer($),this.state){case l2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case l2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case l2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case l2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=l2.NONE}}function n7($){if(this.enabled===!1)return;$.preventDefault()}function i7($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function s7($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as T1 from"three";import*as I8 from"three";function M6($,J,X,B,I){let Y=!1,W=null,H=0,M=new I8.Box3;for(let O of J.models)if(O.signs)M.expandByPoint(new I8.Vector3(...O.bounds.slice(0,3))),M.expandByPoint(new I8.Vector3(...O.bounds.slice(3)));return function(A){let K=J.signTexture;if(!K||W||Y||Date.now()<H||!A.intersectsBox(M))return;Y=!0,H8(X+K.file+"?v="+J.geometryRevision,{priority:"low"}).then((_)=>{_.anisotropy=8;let N=[],G=[],C=[];for(let P of J.models){let E=P.signs;if(!E)continue;for(let w=0;w<E.length;w+=5){for(let S=0;S<3;S++)N.push(P.origin[S]+E[w+S]/64);G.push(E[w+3]/(16*K.size[0]),E[w+4]/(16*K.size[1]))}}for(let P=0;P<N.length/9;P++){let E=(a)=>N.slice(P*9+a*3,P*9+a*3+3),w=(a)=>G.slice(P*6+a*2,P*6+a*2+2),[S,k,F]=[E(0),E(1),E(2)],[o,f,i]=[w(0),w(1),w(2)],M1=[0,1,2].map((a)=>k[a]-S[a]),N1=[0,1,2].map((a)=>F[a]-S[a]),d=[f[0]-o[0],f[1]-o[1]],y=[i[0]-o[0],i[1]-o[1]],h=d[0]*y[1]-d[1]*y[0]||0.000000000001,W1=[0,1,2].map((a)=>(M1[a]*y[1]-N1[a]*d[1])/h),J1=[0,1,2].map((a)=>(N1[a]*d[0]-M1[a]*y[0])/h),s=[-(W1[1]*J1[2]-W1[2]*J1[1]),-(W1[2]*J1[0]-W1[0]*J1[2]),-(W1[0]*J1[1]-W1[1]*J1[0])],G1=Math.hypot(...s)||1;for(let a=0;a<3;a++)C.push(s[0]/G1,s[1]/G1,s[2]/G1)}let L=new I8.BufferGeometry;L.setAttribute("position",new I8.Float32BufferAttribute(N,3)),L.setAttribute("uv",new I8.Float32BufferAttribute(G,2)),L.setAttribute("facing",new I8.Float32BufferAttribute(C,3));let v=new I8.ShaderMaterial({uniforms:{...B,lettering:{value:_}},side:I8.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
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
        `});W=new I8.Mesh(L,v),s8(W,()=>{$.add(W),I()})},()=>{Y=!1,H=Date.now()+5000})}}function U6($,J,X,B,I){let Y=null,W=null,H=null,M,O=[],A=new Map;function K(G){for(let C of G)B(C)}function _(){clearTimeout(M),H?.terminate(),H=null,K(O),O=[]}function N(G){if(G!==null&&Date.now()<(A.get(G)||0))G=null;if(G===W)return;if(_(),W=G,Y)K(Y.meshes),Y=null;if(G===null)return;M=setTimeout(()=>{let C=$[G],L=C.parts,v=0;H=new Worker("orbit-worker.js");let P=()=>{A.set(G,Date.now()+30000),_(),W=null,I()};function E(){let[w,S]=L[v];H.postMessage({key:G,url:"art/3d/parts/"+C.file+"-"+w+".bin.gz"+J,roofs:!0,groups:[[{index:G,origin:C.origin,offset:0,count:S,retint:C.retint}]]})}H.onerror=P,H.onmessage=({data:w})=>{if(w.error){P();return}if(w.batch){let S=X(w.batch);S.visible=!1,O.push(S)}if(w.done&&++v===L.length){Y={index:G,meshes:O},O=[],H.terminate(),H=null;for(let S of Y.meshes)S.visible=!0;I()}else if(w.done)E()},E()},180)}return{update:N,showing:(G)=>Y?.index===G,requested:()=>W,meshes:()=>Y?.meshes||[]}}import*as x8 from"three";var G6={},j0=6,D6=14;function t3(){return 0}function z0($){let J=(X)=>{let B=t3(X)>0;if(B==="FACADES"in $.defines)return;if(B)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};J(r2.tier),N8(J)}function r7($,J){let X=G6[J.includes("tsinghua")?"thu":"pku"]||{},B=new Float32Array($.length*j0*4);for(let[Y,W]of $.entries()){let H=X[W.id];if(!H)continue;let M=Y*j0*4,O=H.ent||[],A=O[0]||[0,0,-1,0],K=O[1]||[0,0,-1,0];B.set([W.bounds[1],H.fh,H.g,H.st],M),B.set([H.wall[0]/255,H.wall[1]/255,H.wall[2]/255,H.sty+16*(H.flat||0)],M+4),B.set([H.w[0],H.w[1],H.w[2],H.w[3]],M+8),B.set([H.frame[0]/255,H.frame[1]/255,H.frame[2]/255,H.px],M+12),B.set([H.pz,A[0],A[1],A[2]*8+A[3]],M+16);let _=H.base?(H.base[0]>>3<<10|H.base[1]>>3<<5|H.base[2]>>3)*4+(H.bs||1):0;B.set([K[0],K[1],K[2]*8+K[3],_],M+20)}let I=new x8.DataTexture(B,j0,$.length,x8.RGBAFormat,x8.FloatType);return I.needsUpdate=!0,I}function I6($,J){let X={facadeTex:{value:r7($,J)},facadeLevel:{value:t3(r2.tier)}};return N8((B)=>{X.facadeLevel.value=t3(B)}),X}var _6=`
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
}`;function A6($,J,X){let I=(G6[X.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!I||!I.ent||t3(r2.tier)===0)return null;let Y=[],W=[],H=[0.8,0.79,0.76],M=[0.7,0.69,0.66];function O(K,_,N,G,C,L,v){let P=[[K,_,N],[G,_,N],[G,C,N],[K,C,N],[K,_,L],[G,_,L],[G,C,L],[K,C,L]],E=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[w,S,k,F]of E)for(let o of[w,S,k,w,k,F])Y.push(...P[o]),W.push(v[0]*255,v[1]*255,v[2]*255,D6)}for(let[K,_,N,G]of I.ent){let F=function(o,f,i,M1,N1,d,y){let h=[K+v*o+C*i,K+v*f+C*i,K+v*f+C*M1,K+v*o+C*M1],W1=[_+P*o+L*i,_+P*f+L*i,_+P*f+L*M1,_+P*o+L*M1];O(Math.min(...h),N1,Math.min(...W1),Math.max(...h),d,Math.max(...W1),y)},C=N===0?1:N===1?-1:0,L=N===3?1:N===4?-1:0,v=L,P=-C,E=$.bounds[1],w=G/2+0.7,S=G>3?2.2:1.6,k=Math.min(I.g-0.25,3.05);if(F(-w,w,-0.4,S,E+k-0.22,E+k,H),G>3)F(-w+0.15,-w+0.4,S-0.35,S-0.1,E,E+k-0.22,M),F(w-0.4,w-0.15,S-0.35,S-0.1,E,E+k-0.22,M);for(let o=0;o<3;o++)F(-w+0.2-o*0.12,w-0.2+o*0.12,-0.3,0.5+(o+1)*0.32,E-0.02,E+0.38-o*0.12,M)}let A=new x8.BufferGeometry;return A.setAttribute("position",new x8.BufferAttribute(new Float32Array(Y),3)),A.setAttribute("tint",new x8.BufferAttribute(new Uint8Array(W),4,!0)),A.setAttribute("owner",new x8.BufferAttribute(new Uint16Array(Y.length/3).fill(J),1)),A.computeBoundingSphere(),A.computeBoundingBox(),A}import*as f8 from"three";function E6($,J){let X=1/0,B=1/0,I=1/0,Y=-1/0,W=-1/0,H=-1/0;for(let M=0;M<J.length;M+=3){let O=J[M],A=J[M+1],K=J[M+2];if(O<X)X=O;if(O>Y)Y=O;if(A<B)B=A;if(A>W)W=A;if(K<I)I=K;if(K>H)H=K}if(!(X<=Y)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new f8.Box3(new f8.Vector3(X,B,I),new f8.Vector3(Y,W,H)),$.boundingSphere=new f8.Sphere(new f8.Vector3((X+Y)/2,(B+W)/2,(I+H)/2),Math.hypot(Y-X,W-B,H-I)/2)}function P6($){let J=1/0,X=1/0,B=1/0,I=-1/0,Y=-1/0,W=-1/0;for(let H=0;H<$.length;H+=3){let M=$[H],O=$[H+1],A=$[H+2];if(M<J)J=M;if(M>I)I=M;if(O<X)X=O;if(O>Y)Y=O;if(A<B)B=A;if(A>W)W=A}return J<=I?new f8.Box3(new f8.Vector3(J,X,B),new f8.Vector3(I,Y,W)):new f8.Box3}import*as r1 from"three";var a7=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],t7=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],e7=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],$4=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class k0 extends Error{}var u3=null;function J4(){if(u3)return u3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};u3=class{constructor(X){this.real=X,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let J=u3.prototype;for(let X of e7)if(X in $)J[X]=function(...B){this.ops.push(1,X,B)};for(let X of a7)if(X in $)J[X]=function(...B){if(this.ops.push(1,X,B),this.mirror[X](...B),X==="save")this.stack.push({...this.state});else if(X==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let X of t7)if(X in $)J[X]=function(...B){return this.real[X](...B)};for(let X of $4)if(X in $)Object.defineProperty(J,X,{get(){return X in this.state?this.state[X]:this.real[X]},set(B){this.state[X]=B,this.ops.push(0,X,B)}});for(let X of Object.getOwnPropertyNames($))if(!(X in J)&&typeof Object.getOwnPropertyDescriptor($,X).value==="function")J[X]=()=>{throw new k0(X)};return u3}var e3=null;function L6($,J,X){let B=J4();if(!e3){let Y=document.createElement("canvas");Y.width=Y.height=1,e3=Y.getContext("2d")}e3.setTransform($.getTransform());let I=new B($);I.mirror=e3;try{J(I,...X)}catch(Y){if(Y instanceof k0)return null;throw Y}return I.ops}function F6($,J,X,B){let I=X;while(I<J.length){let Y=Math.min(J.length,I+1536);for(;I<Y;I+=3)if(J[I]===0)$[J[I+1]]=J[I+2];else $[J[I+1]](...J[I+2]);if(performance.now()>=B)break}return I}function w0($){let J=0,X=new Set;return $.traverse((B)=>{if(!B.isMesh)return;let I=B.geometry,Y=B.material.uniforms?.map?.value,W=Y?.image;if(!X.has(I)){X.add(I);for(let H of[...Object.values(I.attributes),I.index])J+=H?.array.byteLength||0}if(W&&!X.has(Y))X.add(Y),J+=W.width*W.height*4*4/3}),Math.round(J)}function C6($){$.traverse((J)=>{if(J.isMesh)J.geometry.dispose(),J.material.uniforms?.map?.value?.dispose()})}function q6($,J){let X=$.reduce((I,Y)=>I+Y.bytes,0),B=[];for(let I of $.filter((Y)=>!Y.keep).sort((Y,W)=>Y.used-W.used)){if(X<=J)break;B.push(I),X-=I.bytes}return B}function T6($,J,X){$.updateMatrixWorld(!0);let B=new Map;$.traverse((Y)=>{if(Y.isMesh&&Y.geometry?.attributes.position)B.set(Y.geometry,(B.get(Y.geometry)||0)+1)});let I=0;return $.traverse((Y)=>{if(!Y.isMesh||Y.isInstancedMesh||!Y.geometry?.attributes.position)return;let W=Y.matrixWorld.elements,H=Y.geometry.attributes.position;if(Math.abs(W[1])>0.000001||Math.abs(W[9])>0.000001||Math.abs(W[4])>0.000001||Math.abs(W[6])>0.000001||!(W[5]>0))return;let M=H,O=!1;for(let A=0;A<H.count;A++){let K=H.getX(A),_=H.getY(A),N=H.getZ(A),G=W[1]*K+W[5]*_+W[9]*N+W[13];if(G>X+0.12)continue;let C=W[0]*K+W[4]*_+W[8]*N+W[12],L=W[2]*K+W[6]*_+W[10]*N+W[14],v=J(C,L);if(!(G-v>0.1))continue;if(!O){if(B.get(Y.geometry)>1)Y.geometry=Y.geometry.clone(),B.set(Y.geometry,1);M=Y.geometry.attributes.position,O=!0}M.setY(A,_+(v-0.05-G)/W[5]),I++}if(O)M.needsUpdate=!0,Y.geometry.computeBoundingBox(),Y.geometry.computeBoundingSphere()}),I}var X3=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62,phone:{extent:50,low:0.3}},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-k4g02kym.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-fhfj77e9.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:0.04,phone:{extent:124}},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-2dqfm2ct.js")},{id:"pku-wusi",view:{azimuth:40,tilt:30,extent:135,look:[264.4,632.3],phone:{azimuth:0,tilt:40,extent:215,low:0,look:[262,630]}},campus:"pku",replaces:[],place:"relation/20442151",at:[264.4,632.3],radius:60},{id:"pku-weiming-lake",view:{azimuth:-111,tilt:28,extent:220},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0,extent:36,low:0.32,phone:{extent:36,low:0.08}},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-ww7e4e3v.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-th3fgbgr.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:118,tilt:21,extent:44,low:0.18,look:[454.3,136],phone:{azimuth:118,extent:38,low:0.35,look:[454.3,127]}},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-3d1rpygc.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-8asbepgc.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-a973ag2b.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-eks0va9k.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-hx0p85yp.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-a06an6p8.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-f6szd8df.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-f5n3ctfg.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-jf0ew6c7.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-bj8btesk.js")},{id:"pku-sanjiaodi",view:{azimuth:-30,extent:32,phone:{extent:36,low:0.32}},campus:"pku",replaces:[],place:"way/1100981978",at:[30.2,444.6],radius:16,load:()=>import("./sanjiaodi-jd64j8nz.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-rsszn85q.js")},{id:"pku-jingyuan-lawn",view:{azimuth:40,tilt:34,extent:135,phone:{azimuth:70,tilt:36,extent:150,low:0,look:[-200,180]}},campus:"pku",replaces:[],place:"way/226703004",at:[-163.6,176],radius:60},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-6b674ebr.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-6b674ebr.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-6b674ebr.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-6b674ebr.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-6b674ebr.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-6b674ebr.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-100,tilt:14,low:0.05,phone:{azimuth:-90,tilt:20,extent:80,low:0.3,roof:0},extent:46,front:[228,178],wall:22.5,roof:0.25},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-cv639w8s.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-xg3ppgda.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-26e1y5hv.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-ew0e3rr1.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-6eygnn35.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-0wch8vag.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-0wch8vag.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-0wch8vag.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-0wch8vag.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-0psgz3b4.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-0psgz3b4.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-g8531cpw.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-ca3bjrqc.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-ecm6k8ky.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-87mrdx32.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-49bjvf0d.js")},{id:"pku-nongyuan",view:{azimuth:135,tilt:16,extent:30,low:0.3,front:[212,457],phone:{tilt:22,extent:75,low:0.35}},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-v3n93ebr.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-v0fsgdnq.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-jtjf3j1y.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-vwy0bdst.js")},{id:"pku-dorms28",view:{azimuth:90,tilt:16,extent:50,low:0.3,phone:{azimuth:65,tilt:24,extent:66,low:0.28,look:[19.7,542.4]}},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-wteyxyq1.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-7frd818b.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-mzd04qn7.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-gnq0x79s.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-ba7yb1da.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-penp1yky.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-penp1yky.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-penp1yky.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-canteen",view:{azimuth:90,tilt:18,extent:30,low:0.3,front:[29.2,310.5],phone:{tilt:24,extent:80,low:0.35}},campus:"pku",replaces:[],at:[11.6,307.2],radius:24,clip:{model:"way/446944417",boxes:[[26.7,0,304.8,31,9,317]]},load:()=>import("./yannan-canteen-a5x3nwyh.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-5mwzfpkm.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-5mwzfpkm.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-5mwzfpkm.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-5mwzfpkm.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-5mwzfpkm.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-5mwzfpkm.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-5mwzfpkm.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-5mwzfpkm.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-5mwzfpkm.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-5mwzfpkm.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-638wx6jz.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-638wx6jz.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-638wx6jz.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-638wx6jz.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-638wx6jz.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-638wx6jz.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-zz3h91w9.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-zz3h91w9.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-zz3h91w9.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-zz3h91w9.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-guanghua",view:{azimuth:50,tilt:28,extent:45,low:0.3,front:[281.5,-306.3],look:[288,-311],phone:{extent:100,low:0.1,look:[276,-314]}},campus:"pku",replaces:["way/240825567"],at:[300,-300],radius:60,load:()=>import("./guanghua-rekwqmeg.js")},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-m0vytg1z.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0,look:[1218.5,-866.3],extent:24,low:0,phone:{look:[1218.5,-866.3]}},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-ab9fm7d9.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-gfdff81t.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997],phone:{extent:140,low:0.32}},campus:"thu",replaces:["way/83805067","way/1337329588"],load:()=>import("./xuetang-hwzrc162.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-qt8p5amh.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-907gyhr4.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-zsmp279k.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90,phone:{extent:60,low:0.2}},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-mcghesj6.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-y3rdyb5w.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-42e9597t.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-ff9400sj.js")},{id:"thu-old-library",view:{azimuth:-35,tilt:14,extent:60,low:0.3,front:[1280,-1274],phone:{tilt:20,extent:80,low:0.25}},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-33sa27n5.js")},{id:"thu-new-xuetang",view:{azimuth:-90,tilt:14,extent:64,low:0.35,front:[1613.5,-926],wall:17,roof:0.3,near:45,phone:{azimuth:-65,tilt:26,extent:160,low:0.12,roof:0}},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-4pw1gs7x.js")},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-4pxgtw0k.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-n0twxvee.js")},{id:"thu-zijing",view:{azimuth:20,phone:{azimuth:15,tilt:28,extent:140,low:0.35,look:[1515.6,-1935.8]}},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-ckxsw1mp.js")},{id:"thu-guanchou",view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:0.25,phone:{azimuth:45,extent:58,low:0.2}},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-4jq8cj9q.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-nt5f6jb3.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-bt8kjjhf.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-570f9cer.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-e76t3g7v.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-gtjeg3vh.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-1ay4hnqn.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-xh3jeq80.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-5t6bznrz.js")},{id:"thu-qingfenyuan",view:{azimuth:-90,tilt:25,extent:36,low:0.08,front:[1518.6,-1410],wall:15.4,roof:0.25,phone:{extent:85,low:0.25,roof:0}},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-bmt29j3w.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-h8rvsxhr.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-h8rvsxhr.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-h8rvsxhr.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:-40,tilt:22,extent:75,low:0.3,front:[1650.8,-1015.4],phone:{tilt:26,extent:120,low:0.35}},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-0tds7tzj.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-2q8bp5fs.js")},{id:"thu-zijing-field",view:{azimuth:15,tilt:28,extent:150,look:[1640,-1880],phone:{tilt:26,extent:150,low:0.3,look:[1640,-1940]}},campus:"thu",replaces:[],place:"way/32954864",at:[1651.4,-1851.1],radius:60},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-g3rxx4qp.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-a3wkyc1m.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-t3wnha8b.js")},{id:"thu-lingling-pavilion",view:{azimuth:0},campus:"thu",replaces:["way/1070554929"],load:()=>import("./lingling-pavilion-5zpgzh81.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-c9jk8rye.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-c9jk8rye.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-nvrpjfwd.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-cjvgsca1.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-d4qxyen6.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-086p83ce.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-2dv22fdd.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:0.36,phone:{extent:60,low:0.3}},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-7wsgp9fw.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-v5vd28qw.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-bn5vjrhv.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-nf01v5y6.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-mx7mct7d.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-fpw3ck9h.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-djqyjjay.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-peq9rt36.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-grmh9d5d.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-8sd6n4d2.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-vh02x9fb.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-n56jyxzw.js")}],v0=[8000,20000,40000],S6=[[453.4,134.8,7]];function x0($){let J=X3.find((X)=>X.view&&(X.replaces.includes($)||X.place===$||X.clip?.model===$));return J?{tilt:25,...J.view}:null}function R6($={}){let J={...R1,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new r1.Vector3(...z6($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},landmarkFade:$.fade||{value:new r1.Vector2(0,1)},flood:{value:new r1.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)},groundLevel:{value:$.ground??-1e4},planSide:{value:$.planSide??0},fineTo:{value:new r1.Vector4(...$.fine?.to||[1,1,1],$.fine?.width||0.1)}},X={};if($.fine)X.FINE=1;if($.flat)X.FLAT=1;if($.batch)X.BATCH=1;if($.vine)X.VINE=1;if($.lawn)X.LAWN=1;if($.roofTiles)X.ROOF_TILES=1;return new r1.ShaderMaterial({uniforms:J,vertexColors:!0,side:$.side??r1.FrontSide,defines:X,vertexShader:`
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
      }`})}var g0=new WeakMap;function j6($){if(g0.has($))return g0.get($);let J=$.image,X=Math.max(8,Math.min(256,J?.width||0,J?.height||0)),B=()=>[1,1,1,1];try{let I=document.createElement("canvas");I.width=I.height=X;let Y=I.getContext("2d",{willReadFrequently:!0});Y.drawImage(J,0,0,X,X);let W=Y.getImageData(0,0,X,X).data,H=new Float64Array((X+1)*(X+1)*4);for(let A=0;A<X;A++)for(let K=0;K<X;K++)for(let _=0;_<4;_++){let N=((A+1)*(X+1)+K+1)*4+_;H[N]=W[(A*X+K)*4+_]/255+H[N-4]+H[N-(X+1)*4]-H[N-(X+1)*4-4]}let M=(A,K,_,N,G)=>{let C=(_-A)*(N-K);for(let L=0;L<4;L++)G[L]+=H[(N*(X+1)+_)*4+L]-H[(K*(X+1)+_)*4+L]-H[(N*(X+1)+A)*4+L]+H[(K*(X+1)+A)*4+L];return C},O=(A,K)=>{if(K-A>=1)return[[0,X]];let _=A-Math.floor(A),N=_+(K-A),G=Math.floor(_*X),C=Math.max(G+1,Math.ceil(N*X));return C<=X?[[G,C]]:[[G,X],[0,C-X]]};B=(A,K,_,N)=>{let G=[0,0,0,0],C=0;if($.flipY){let L=1-N;N=1-K,K=L}for(let[L,v]of O(A,_))for(let[P,E]of O(K,N))C+=M(L,P,v,E,G);return G.map((L)=>L/Math.max(1,C))}}catch{}return g0.set($,B),B}function Z4($,J){let X=[],B=[],I=[],Y=[];$.updateMatrixWorld(!0);let W=new r1.Vector3;return $.traverse((H)=>{if(!H.isMesh)return;let M=H.geometry.index?H.geometry.toNonIndexed():H.geometry,O=H.material.uniforms||{},A=M.attributes.position,K=M.attributes.color,_=M.attributes.uv,N=O.hasMap?.value>0.5?O.map.value:null,G=N?j6(N):null,C=O.tintColor?.value||{x:1,y:1,z:1},L=O.glow?.value||0,v=O.flood?.value;for(let P=0;P+2<A.count;P+=3){let E=[1,1,1,1];if(G&&_){let w=[_.getX(P),_.getX(P+1),_.getX(P+2)],S=[_.getY(P),_.getY(P+1),_.getY(P+2)];E=G(Math.min(...w),Math.min(...S),Math.max(...w)+0.0001,Math.max(...S)+0.0001)}for(let w=P;w<P+3;w++){W.fromBufferAttribute(A,w).applyMatrix4(H.matrixWorld),X.push(W.x,W.y,W.z);let S=K?K.getX(w):1,k=K?K.getY(w):1,F=K?K.getZ(w):1;B.push(S*C.x*E[0],k*C.y*E[1],F*C.z*E[2]);let o=v?.x>0?v.x*Math.exp(-Math.max(0,W.y-v.y)/v.z)*(0.3*S*C.x*E[0]+0.59*k*C.y*E[1]+0.11*F*C.z*E[2])*1.1:0;I.push(L*(1-E[3])+o),Y.push(J)}}}),{pos:X,col:B,glow:I,slots:Y}}function z6($){let J=typeof $==="string"?parseInt($.slice(1),16):$;return[(J>>16&255)/255,(J>>8&255)/255,(J&255)/255]}function K4($,J){let X=[],B=0;for(let K of $){let _=K.geometry;if(_.index)_=_.toNonIndexed();if(K.matrix)_=_.clone().applyMatrix4(K.matrix);if(!_.attributes.normal)_.computeVertexNormals();let N=_.attributes.position.array,G=_.attributes.normal.array,C=_.attributes.uv?.array,L=N.length/3;if(K.uv){let[v,P,E,w]=K.uv,S=new Float32Array(L*2);for(let k=0;k<L;k++){let F=C?Math.min(1,Math.max(0,C[2*k])):0.5,o=C?Math.min(1,Math.max(0,C[2*k+1])):0.5;S[2*k]=v+F*E,S[2*k+1]=P+(1-o)*w}C=S}X.push({part:K,p:N,n:G,uv:C,count:L}),B+=L}let I=new Float32Array(B*3),Y=new Float32Array(B*3),W=new Float32Array(B*3),H=new Float32Array(B*2),M=0;for(let{part:K,p:_,n:N,uv:G,count:C}of X){if(I.set(_,M*3),Y.set(N.length===_.length?N:N.subarray(0,_.length),M*3),K.colors)W.set(K.colors.length>C*3?K.colors.slice(0,C*3):K.colors,M*3);else{let[L,v,P]=z6(K.color??16777215);for(let E=M*3,w=(M+C)*3;E<w;E+=3)W[E]=L,W[E+1]=v,W[E+2]=P}if(G)H.set(G.length>C*2?G.subarray(0,C*2):G,M*2);M+=C}let O=new r1.BufferGeometry;O.setAttribute("position",new r1.BufferAttribute(I,3)),O.setAttribute("normal",new r1.BufferAttribute(Y,3)),O.setAttribute("color",new r1.BufferAttribute(W,3)),O.setAttribute("uv",new r1.BufferAttribute(H,2)),O.computeBoundingSphere(),O.computeBoundingBox();let A=new r1.Mesh(O,J);return A.layers.enable(2),A}function X4($){let J=0;return $.traverse((X)=>{if(X.isMesh){let B=X.geometry;J+=(B.index?B.index.count:B.attributes.position.count)/3}}),J}function m8($){$.traverse((J)=>{if(J.geometry)J.geometry.dispose();let X=Array.isArray(J.material)?J.material:J.material?[J.material]:[];for(let B of X){for(let I of Object.keys(B.uniforms||{}))if(I==="map"&&B.uniforms.map.value)B.uniforms.map.value.dispose();B.dispose()}})}function k6($,J,X,B,I=()=>{}){let Y=0,W=120,H=()=>{if(!Y)Y=setTimeout(()=>{Y=0,I()},W)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},motion(){},pick(){},top(){return null},dispose(){}};let M=new r1.Group;M.name="landmarks",$.add(M);let O=new r1.Frustum,A=new r1.Matrix4,K=[];for(let Q of X3){if(!Q.load)continue;let U=J.find((m1)=>m1.campus===Q.campus);if(!U)continue;let z=Q.replaces.map((m1)=>U.models.find((a1)=>a1.id===m1)).filter(Boolean);if(Q.replaces.length&&!z.length)continue;let Q1=Q.clip&&U.models.find((m1)=>m1.id===Q.clip.model);if(Q.clip&&!Q1)continue;if(Q1&&!z.length)z.push(Q1);let m=new r1.Box3;if(z.length&&!Q.at)for(let m1 of z)m.expandByPoint(new r1.Vector3(...m1.bounds.slice(0,3))),m.expandByPoint(new r1.Vector3(...m1.bounds.slice(3)));else{let[m1,a1]=Q.at,p1=X(m1,a1),i1=Q.radius;m.set(new r1.Vector3(m1-i1,p1-1,a1-i1),new r1.Vector3(m1+i1,p1+i1*1.5,a1+i1))}let u=z[0],K1=u?{origin:u.origin,bounds:u.bounds,ground:u.bounds[1],center:{x:(u.bounds[0]+u.bounds[3])/2,z:(u.bounds[2]+u.bounds[5])/2},size:{x:u.bounds[3]-u.bounds[0],y:u.bounds[4]-u.bounds[1],z:u.bounds[5]-u.bounds[2]}}:{origin:[Q.at[0],X(...Q.at),Q.at[1]],bounds:m.min.toArray().concat(m.max.toArray()),ground:X(...Q.at),center:{x:Q.at[0],z:Q.at[1]},size:{x:Q.radius*2,y:Q.radius*1.5,z:Q.radius*2}};K.push({spec:Q,region:U,anchor:K1,box:m,size:m.getSize(new r1.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:K.length,baked:null})}let _=Math.max(1,K.length),N=new Uint8Array(_).fill(255),G=new r1.DataTexture(N,_,1,r1.RedFormat,r1.UnsignedByteType);G.needsUpdate=!0;let C=R6({batch:!0,flat:!0,side:r1.DoubleSide,snow:0.8,wet:0.4,hidden:G,hiddenCount:_}),L=new Map,v=!1;function P(Q,U){return E(Q,U?1:0)}function E(Q,U){return S(Q,U>=1?255:Math.round(Math.max(0,U)*127))}function w(Q,U){return S(Q,U<=0?255:U>=1?0:128+Math.round(U*126))}function S(Q,U){if(N[Q.slot]===U)return!1;return N[Q.slot]=U,G.needsUpdate=!0,!0}function k(){for(let Q of K)if(Q.target==="far"&&Q.shown!=="far"&&(Q.shown!==null||!Q.hidden)&&i(Q))h(Q,"far")}let F=260,o=new Set,f=0,i=(Q)=>{let U=L.get(Q.spec.campus);return Boolean(Q.baked&&U?.mesh&&!U.dirty&&U.mesh.parent)};function M1(Q){let U=o.delete(Q);Q.fade=null;let z=Q.built.get("prev");if(z&&Q.shown!=="prev")Q.built.delete("prev"),M.remove(z),m8(z),U=!0;for(let[Q1,m]of Q.built){let u=Q1===Q.shown,K1=m.userData.fade?.value;if(m.visible!==u||K1&&(K1.x!==0||K1.y!==1))U=!0;m.visible=u,K1?.set(0,1)}return P(Q,Q.shown!=="far")||U}function N1(Q){f=0;for(let U of o){let z=U.fade,Q1=Math.min(1,L3(z,Q,z.duration)/z.duration);if(Q1>=1){d(U);continue}if(z.voxels){let u=z.voxels!=="near";for(let[K1,m1]of U.built)if(m1.visible=K1===z.to,K1===z.to)m1.userData.fade?.value.set(...u?[0,Q1]:[1-Q1,1]);if(z.to!=="far")P(U,!0);else if(u)w(U,Q1);else E(U,1-Q1);continue}let m=z.to==="far"?1-Q1:Q1;for(let[u,K1]of U.built){let m1=u===z.to?!0:u===z.from?!1:null;if(K1.visible=m1!==null,m1!==null)K1.userData.fade?.value.set(...m1===(z.to!=="far")?[0,m]:[m,1])}if(z.to==="far"||z.from==="far")E(U,m);else P(U,!0)}if(B(),o.size)f=requestAnimationFrame(N1)}function d(Q){let U=Q.fade;if(M1(Q),Q.clipAfter)Q.clipAfter=!1,t1(Q);if(U.voxels||U.from!=="far"&&U.from!==null)H()}function y(Q,U){if(Q.fade=U,B3()){d(Q),B();return}if(o.add(Q),!f)f=requestAnimationFrame(N1)}function h(Q,U){if(Q.fade?.to===U)return;if(Q.ahead===U)Q.ahead=void 0,e1.delete(Q);let z=Q.fade?Q.fade.to:Q.shown;if(z===null&&Q.hidden&&N[Q.slot]===0&&i(Q))z="far";let Q1=Q.fade?M1(Q):!1,m=U==="far"?i(Q):Q.built.has(U),u=z!==null&&(z==="far"?i(Q):Q.built.has(z));if(U==="far"&&!m&&u){if(Q1)B();return}if(U==="far"&&!m&&z===null&&!Q.hidden){if(Q1)B();return}if(z===null&&m&&W1(Q,U))return;if(J2(Q),Q.shown=U,J2(Q),z===U||!m||!u){if(M1(Q)||Q1)B();return}if(y(Q,{from:z,to:U,start:performance.now(),duration:F}),U!=="far")H()}function W1(Q,U){if(Q.hidden&&(Q.spec.replaces.length||Q.spec.clip))return!1;let z=Q.region.architecture,Q1=new Set(Q.spec.replaces.map((K1)=>z.level(K1))),m=!Q.spec.replaces.length||Q.spec.clip?"none":Q1.size===1?[...Q1][0]:null;if(!m){if(Q.voxelTries=(Q.voxelTries||0)+1,Q.voxelTries>4)return!1;for(let K1 of Q.spec.replaces)if(z.level(K1)==="near")z.yieldTo(K1);return clearTimeout(Q.voxelTimer),Q.voxelTimer=setTimeout(()=>{if(Q.shown===null&&Q.target===U&&!Q.fade)h(Q,U)},F+80),!0}Q.voxelTries=0;let u=F;if(Q.spec.clip)Q.clipAfter=!0;else{for(let K1 of Q.spec.replaces)z.replace(K1,!0,u);Q.hidden=!0}return Q.shown=U,J2(Q),H(),y(Q,{from:null,to:U,start:performance.now(),duration:u,voxels:m}),!0}function J1(){v=!1;for(let[Q,U]of L){if(!U.dirty)continue;U.dirty=!1;let z=K.filter((p)=>p.spec.campus===Q&&p.baked),Q1=z.reduce((p,V)=>p+V.baked.slots.length,0),m=new Float32Array(Q1*3),u=new Float32Array(Q1*3),K1=new Float32Array(Q1),m1=new Float32Array(Q1),a1=0;for(let p of z)m.set(p.baked.pos,a1*3),u.set(p.baked.col,a1*3),K1.set(p.baked.glow,a1),m1.set(p.baked.slots,a1),a1+=p.baked.slots.length;let p1=new r1.BufferGeometry;p1.setAttribute("position",new r1.BufferAttribute(m,3)),p1.setAttribute("color",new r1.BufferAttribute(u,3)),p1.setAttribute("glowAmount",new r1.BufferAttribute(K1,1)),p1.setAttribute("slot",new r1.BufferAttribute(m1,1)),p1.setAttribute("normal",new r1.BufferAttribute(new Float32Array(Q1*3),3)),p1.setAttribute("uv",new r1.BufferAttribute(new Float32Array(Q1*2),2));let i1=new r1.Box3;for(let p of z)i1.union(p.baked.box);if(p1.boundingBox=i1,p1.boundingSphere=i1.isEmpty()?new r1.Sphere:i1.getBoundingSphere(new r1.Sphere),U.mesh)U.mesh.geometry.dispose(),U.mesh.geometry=p1;else{U.mesh=new r1.Mesh(p1,C),U.mesh.renderOrder=r8,U.mesh.layers.enable(2),U.mesh.userData.batch=Q,U.mesh.frustumCulled=!0;let p=U.mesh;s8(p,()=>{M.add(p),k(),H(),B()})}}k(),H(),B()}function s(Q,U){let z=Z4(U,Q.slot);return z.box=P6(z.pos),z.textureSize=v2().textureSize,m8(U),z}function G1(Q,U){Q.baked=U?s(Q,U):Q.prebaked,Q.prebaked=null;let z=L.get(Q.spec.campus)||{mesh:null,dirty:!1};if(L.set(Q.spec.campus,z),z.dirty=!0,!v)v=!0,setTimeout(J1,120)}function a(Q,U,z=!1){let m=v2().textureSize,u=[];return u.fade={value:new r1.Vector2(0,1)},{THREE:r1,detail:U,budget:v0[U],anchor:Q.anchor,ground:X,textureSize:m,paints:u,material:(K1)=>R6({fade:u.fade,ground:Q.anchor.ground,planSide:Math.min(Q.anchor.size.x,Q.anchor.size.z),...Q.spec.floodlit?{flood:{strength:Q.spec.floodlit,base:Q.anchor.ground,reach:Q.spec.floodReach}}:{},...K1}),merge:K4,dispose:m8,canvas(K1,m1,a1){let p1=Math.min(1,m/Math.max(K1,m1)),i1=document.createElement("canvas");i1.width=Math.max(1,Math.round(K1*p1)),i1.height=Math.max(1,Math.round(m1*p1));let p=i1.getContext("2d",{willReadFrequently:!0});p.scale(p1,p1);for(let T of[a1].flat())u.push({c:p,draw:T,args:[K1,m1]});let V=new r1.CanvasTexture(i1);return u.textures=[...u.textures||[],V],V.flipY=!1,V.anisotropy=4,V.wrapS=V.wrapT=r1.RepeatWrapping,V}}}let P1=null;function b(Q,U,z=!1){let Q1=z?"far":U,m=v2().textureSize,u=Q.prebuilt.get(Q1);if(u){if(Q.prebuilt.delete(Q1),u.textureSize===m)return u.object;m8(u.object)}if(P1)return null;try{let K1=a(Q,U,z),m1=Q.module.build(K1);if(Q.module.footing!==!1)T6(m1,X,Q.anchor.ground);m1.userData.fade=K1.paints.fade;let a1=X4(m1);if(a1>v0[U])console.warn("Landmark",Q.spec.id,"detail",U,"uses",a1,"triangles (budget",v0[U]+")");let p1=[...K1.paints];if(z)for(let i1 of K1.paints.textures||[])p1.push(()=>j6(i1));if(!p1.length)return m1;return P1={entry:Q,key:Q1,object:m1,steps:p1,textures:K1.paints.textures||[],textureSize:m,bake:z},null}catch(K1){return console.error("Landmark",Q.spec.id,K1),Q.failed=Date.now()+60000,null}}function H1(Q=8){let U=P1,z=performance.now(),Q1=z+Q;try{do{if(U.ops){if(U.at=F6(U.ops.c,U.ops.list,U.at,Q1),U.at<U.ops.list.length)break;U.ops=null;continue}if(performance.now()>Math.max(z+3,Q1-5))break;let m=U.steps.shift();if(typeof m==="function"){m();continue}let u=L6(m.c,m.draw,m.args);if(u)U.ops={c:m.c,list:u},U.at=0;else m.draw(m.c,...m.args)}while((U.steps.length||U.ops)&&performance.now()<Q1)}catch(m){return console.error("Landmark",U.entry.spec.id,m),U.entry.failed=Date.now()+60000,P1=null,m8(U.object),!0}if(U.steps.length||U.ops)return!1;for(let m of U.textures)m.needsUpdate=!0;return P1=null,U.entry.prebuilt.set(U.key,{object:U.object,textureSize:U.textureSize}),!0}let g1=(Q)=>Q.prebaked?.textureSize===v2().textureSize,v1=(Q,U,z)=>{let Q1=v2().textureSize;if(z)return Q.baked?.textureSize===Q1;return(Q.pending.get(U)||Q.built.get(U))?.userData.textureSize===Q1};function I1(Q,U,z){let Q1=z?"far":U;if(Q.target=Q1,Q.shown===Q1&&v1(Q,U,z))return;if(z){if(!v1(Q,0,!0))if(g1(Q))G1(Q,null);else{let m=b(Q,0,!0);if(!m)return;G1(Q,m)}h(Q,"far")}else if(!v1(Q,U,!1)){let m=b(Q,U);if(!m)return;if(Z2(Q,U,m),Q.shown===null&&!Q.baked)return;if(Q.shown===null)h(Q,"far")}else if(Q.built.has(U))h(Q,U);t1(Q)}function Z2(Q,U,z,Q1=!1){z.userData.textureSize=v2().textureSize,z.name=Q.spec.id,z.traverse((m)=>{if(m.isMesh){if(!m.userData.noShadow)m.layers.enable(2);if(m.userData.landmark=Q,!m.material.transparent)m.renderOrder=r8}}),Q.pending.set(U,z),s8(z,()=>{if(Q.pending.get(U)!==z){m8(z);return}Q.pending.delete(U);let m=Q.built.get(U);if(m&&Q.target!==U&&(Q.shown===U||Q.fade?.from===U||Q.fade?.to===U)){m8(z);return}if(m){if(Q.fade)M1(Q);if(Q.shown===U&&Q.target===U){let u=Q.built.get("prev");if(u)M.remove(u),m8(u);Q.built.set("prev",m),Q.shown="prev"}else M.remove(m),m8(m)}if(Q.built.set(U,z),z.visible=!1,M.add(z),Q1&&Q.target!==U){Q.ahead=U,e1.add(Q);return}if(Q.target===U){if(m&&Q.shown===U)Q.shown=null;h(Q,U),t1(Q)}H(),B()})}function t1(Q){if(Q.hidden||Q.shown===null||Q.clipAfter)return;Q.hidden=!0;for(let U of Q.spec.replaces)Q.region.architecture.replace(U,!0);if(Q.spec.clip){let U=Q.anchor.ground;Q.clipBoxes??=Q.spec.clip.boxes.map(([z,Q1,m,u,K1,m1])=>[z,Q1+U,m,u,K1+U,m1]),Q.region.architecture.clip(Q.spec.clip.model,Q.clipBoxes,!0)}H()}let x1=new Map,t=0,h1=!1,j1=0,V1=250,U1=new r1.Matrix4,M2=0,Y2=()=>h1&&performance.now()-j1<V1,I2=globalThis.requestIdleCallback?(Q)=>requestIdleCallback(Q,{timeout:250}):(Q)=>setTimeout(Q,30);function Q2(Q){if(t=0,P1){let z=!Y2()&&Q?.timeRemaining?Math.min(40,Math.max(8,Q.timeRemaining())):8;if(H1(z)){if(W2)x2(...W2)}if(!t&&(P1||x1.size||!K2))t=I2(Q2);return}let U=null;for(let[z,Q1]of x1)if(!U||Q1.priority>U[1].priority)U=[z,Q1];if(!U){if(Y2()){t=setTimeout(Q2,Math.max(40,V1-(performance.now()-j1)));return}if(L2())t=I2(Q2);return}if(Y2()&&!U[0].prebuilt.has(U[1].far?"far":U[1].detail)&&!v1(U[0],U[1].detail,U[1].far)&&!(U[1].far&&g1(U[0]))){t=setTimeout(Q2,Math.max(40,V1-(performance.now()-j1)));return}if(x1.delete(U[0]),I1(U[0],U[1].detail,U[1].far),x1.size||P1||!K2)t=I2(Q2)}let e1=new Set,K2=!1,e=!1,D1=new r1.Ray,Z1=new r1.Vector3,z1=!1;function J2(Q){let U=Q.built.get(Q.shown)?.userData;if(!U)return;if(U.used=performance.now(),U.gpu)return;if(U.gpu=!0,!z1)z1=!0,queueMicrotask(d1)}function d1(){z1=!1;let Q=[];for(let U of K)for(let[z,Q1]of U.built){let m=Q1.userData;if(m.gpu)Q.push({object:Q1,bytes:m.bytes??=w0(Q1),used:m.used,keep:Q1.visible||U.shown===z||Boolean(U.fade)})}for(let{object:U}of q6(Q,v2().landmarkMemory*1e6))C6(U),U.userData.gpu=!1}function L2(){if(K2||!W2||P1)return!1;let Q=v2(),U=Q.textureSize,z=Q.landmarkAhead??0,Q1=Math.min(Q.landmarkDetail,1),m=W2[0];D1.origin.setFromMatrixPosition(m.matrixWorld),m.getWorldDirection(D1.direction);let u=K.filter((p)=>!(Date.now()<p.failed)&&!p.loading).map((p)=>[Math.sqrt(D1.distanceSqToPoint(p.box.getCenter(Z1))),p]),K1=u.sort((p,V)=>p[0]-V[0]).map((p)=>p[1]),m1=u.map(([p,V])=>[p/Math.max(V.size,1),V]).sort((p,V)=>p[0]-V[0]).slice(0,z).map((p)=>p[1]);if(e1.size>z){let p=null,V=-1;for(let T of e1){let j=T.ahead;if(m1.includes(T)||T.target===j||T.shown===j||T.fade?.to===j||T.fade?.from===j)continue;let g=D1.distanceSqToPoint(T.box.getCenter(Z1));if(g>V)V=g,p=T}if(p){let T=p.built.get(p.ahead);if(T)M.remove(T),m8(T),p.built.delete(p.ahead);p.ahead=void 0,e1.delete(p)}}let a1=K1.find((p)=>p.baked?.textureSize!==U&&p.prebaked?.textureSize!==U),p1=m1.find((p)=>!p.built.has(Q1)&&!p.pending.has(Q1));e=!e;let i1=p1&&(e||!a1)?p1:a1;if(i1){if(!i1.module)return i1.loading=!0,i1.spec.load().then((p)=>{if(i1.module=p.default,i1.loading=!1,!t)t=I2(Q2)}).catch((p)=>{i1.loading=!1,i1.failed=Date.now()+30000,console.warn("Landmark module",i1.spec.id,p)}),!0;if(i1===a1){let p=b(i1,0,!0);if(p)i1.prebaked=s(i1,p)}else{let p=b(i1,Q1);if(p)Z2(i1,Q1,p,!0)}return!0}return K2=!0,!1}function D2(Q,U,z,Q1){if(v1(Q,U,z)||z&&g1(Q)){x1.delete(Q),I1(Q,U,z);return}if(Q.shown===null&&Q.hidden&&!Q.fade){let m=[...Q.built.keys()].filter((K1)=>K1!=="prev").sort((K1,m1)=>Math.abs(K1-U)-Math.abs(m1-U)),u=z&&i(Q)?"far":m.length?m[0]:i(Q)?"far":null;if(u!==null)Q.target=u,h(Q,u)}if(x1.set(Q,{detail:U,far:z,priority:Q1}),!t)t=I2(Q2)}function s1(Q){if(Q.shown===null)return;J2(Q),Q.target=null;let U=o.delete(Q);Q.fade=null;for(let z of Q.built.values())U||=z.visible,z.visible=!1,z.userData.fade?.value.set(0,1);if(Q.baked)U=P(Q,!1)||U;if(Q.shown=null,U)B()}let W2=null;function x2(Q,U,z){if(W2=[Q,U,z],!U1.equals(Q.matrixWorld)||Q.zoom!==M2)U1.copy(Q.matrixWorld),M2=Q.zoom,j1=performance.now(),K2=!1;A.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),O.setFromProjectionMatrix(A);let Q1=v2();for(let m of K){if(!O.intersectsBox(m.box)){x1.delete(m),s1(m);continue}let u=m.size*U.clientHeight/z,K1=m.target??m.shown,m1=K1!==null&&K1!=="far",a1=u<=(m1?138.5:140),p1=Math.min(Q1.landmarkDetail,u>(K1===2?515:520)?2:u>(m1?138.5:140)?1:0);if(m.module){D2(m,p1,a1,u);continue}if(m.loading||Date.now()<m.failed)continue;m.loading=!0,m.spec.load().then((i1)=>{if(m.module=i1.default,m.loading=!1,W2)x2(...W2)}).catch((i1)=>{m.loading=!1,m.failed=Date.now()+30000,console.warn("Landmark module",m.spec.id,i1)})}if(!t&&!K2)t=I2(Q2)}N8(()=>{let Q=v2();K2=!1;for(let U of K){for(let[z,Q1]of U.built)if(z>Q.landmarkDetail){if(M.remove(Q1),m8(Q1),U.built.delete(z),U.shown===z)U.shown=null}for(let z of U.pending.keys())if(z>Q.landmarkDetail)U.pending.delete(z)}if(W2)x2(...W2)});let a2=new WeakMap;return{update:x2,motion(Q){if(h1=Q,!Q&&!t&&(x1.size||P1||!K2))t=I2(Q2)},bakes(){let Q=0,U=new Set,z=[];for(let u of e1){let K1=Q;u.built.get(u.ahead)?.traverse((m1)=>{if(!m1.isMesh)return;if(!U.has(m1.geometry)){U.add(m1.geometry);for(let p1 of Object.values(m1.geometry.attributes))Q+=p1.array.byteLength;Q+=m1.geometry.index?.array.byteLength||0}let a1=m1.material.uniforms?.map?.value;if(a1?.image&&!U.has(a1))U.add(a1),Q+=a1.image.width*a1.image.height*4}),z.push(u.spec.id+":"+((Q-K1)/1e6).toFixed(1))}let Q1=0,m=0;for(let u of K)for(let K1 of u.built.values())if(K1.userData.gpu)Q1++,m+=(K1.userData.bytes??=w0(K1))/1e6;return{done:K2,kept:Q1,keptMB:Math.round(m),ahead:e1.size,aheadMB:+(Q/1e6).toFixed(1),list:z.join(" "),prebaked:K.filter((u)=>u.prebaked).length,baked:K.filter((u)=>u.baked).length,total:K.length,queued:x1.size,painting:Boolean(P1)}},state(){let Q=W2;if(!Q)return[];return K.filter((U)=>O.intersectsBox(U.box)).map((U)=>({id:U.spec.id,shown:U.shown,pixels:Math.round(U.size*Q[1].clientHeight/Q[2]),queued:x1.has(U),built:[...U.built.keys()],painting:P1?.entry===U,hidden:U.hidden,batch:N[U.slot],fade:U.fade&&[U.fade.from,U.fade.to,U.fade.voxels||""].join(">"),levels:U.spec.replaces.map((z)=>U.region.architecture.level?.(z)).join(","),target:U.target,prebaked:Boolean(U.prebaked)}))},top(Q){let U=K.find((Q1)=>Q1.spec.place===Q||Q1.spec.replaces.includes(Q)||Q1.spec.clip?.model===Q),z=U&&[...U.built.values()].find((Q1)=>Q1.visible);if(!z)return null;if(!a2.has(z))a2.set(z,new r1.Box3().setFromObject(z).max.y);return a2.get(z)},pick(Q){let U=Q.intersectObjects(M.children.filter((z)=>z.visible),!0);for(let z of U){let Q1=z.object.userData.landmark;if(z.object.userData.batch){if(Q1=K[z.object.geometry.attributes.slot.getX(z.face.a)],!Q1||N[Q1.slot])continue}if(!Q1)continue;let m=Q1.spec.place||Q1.spec.replaces[0]||Q1.spec.clip?.model;if(m)return{id:m,distance:z.distance}}},group:M}}import*as V2 from"three";var w6=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1208.2,-705.8],[1209.8,-488.2],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];var f0=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],j3=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],v6=800,$0=r8+0.25,g6=globalThis.requestIdleCallback?($)=>requestIdleCallback($,{timeout:200}):($)=>setTimeout($,16),T8={...R1,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1},treeShadowSpan:{value:320},treeForce:{value:-1}},J0=1.3,x6=Math.log(1.15),b0=`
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
}`;async function Q4($){let J=await p2("art/3d/"+$,{read:"blob"});return new Response(J.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function H4($,J,X){let B=J.templates[X],Y=B.vertexCount,W=B.vertexOffset*16,H=new DataView($),M=new Float32Array(Y*3),O=new Int8Array(Y*3),A=new Uint16Array(Y*2),K=new Uint8Array(Y),_=new Uint8Array(Y),N=new Uint8Array(Y);for(let C=0;C<Y;C++){let L=W+C*16;for(let v=0;v<3;v++)M[3*C+v]=H.getInt16(L+2*v,!0)/64,O[3*C+v]=H.getInt8(L+6+v);K[C]=H.getUint8(L+9),A[2*C]=H.getUint16(L+10,!0),A[2*C+1]=H.getUint16(L+12,!0),_[C]=H.getUint8(L+14),N[C]=H.getUint8(L+15)}let G=new V2.BufferGeometry;return G.setAttribute("position",new V2.BufferAttribute(M,3)),G.setAttribute("normal",new V2.BufferAttribute(O,3,!0)),G.setAttribute("uv",new V2.BufferAttribute(A,2,!0)),G.setAttribute("kind",new V2.BufferAttribute(K,1)),G.setAttribute("drop",new V2.BufferAttribute(_,1)),G.setAttribute("ao",new V2.BufferAttribute(N,1)),G.setIndex(new V2.BufferAttribute(new Uint16Array($,J.vertexBytes+B.indexOffset*2,B.indexCount),1)),G}function V4($){let J=$.attributes.kind.array,X=$.attributes.position.array,B=$.index.array,I=[],Y=[];for(let N=0;N<J.length;N++)if(J[N]===2)Y.push(N);for(let N=0;N<B.length;N+=3)if(J[B[N]]===4)I.push(B[N],B[N+1],B[N+2]);if(Y.length<8)return null;let W=0,H=0,M=Y[0],O=Y[0];for(let N of Y){if(W+=X[N*3],H+=X[N*3+2],X[N*3+1]>X[M*3+1])M=N;if(X[N*3+1]<X[O*3+1])O=N}W/=Y.length,H/=Y.length;let A=[,,,,,,].fill(-1),K=[,,,,,,].fill(-1);for(let N of Y){if(N===M||N===O)continue;let G=X[N*3]-W,C=X[N*3+2]-H,L=G*G+C*C,v=Math.floor((Math.atan2(C,G)/Math.PI+1)*3)%6;if(L>K[v])K[v]=L,A[v]=N}let _=A.filter((N)=>N>=0);if(_.length<3)return null;for(let N=0;N<_.length;N++){let G=_[N],C=_[(N+1)%_.length];I.push(M,G,C,O,C,G)}return I}function N4($,J,X){let Y=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],W=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],H=[150,170,230,230,170,150],M=[0.5,0.75,0.5,0.6666666666666666],O=[],A=[],K=[],_=[],N=[],G=[],C=[],L=[];for(let E of $){let w=0,S=Math.abs(Math.sin(E[0][0]*12.9898+E[0][1]*78.233)*43758.5453)%1;for(let k=0;k<E.length;k++){let[F,o]=E[k],[f,i]=E[Math.max(0,k-1)],[M1,N1]=E[Math.min(E.length-1,k+1)],d=M1-f,y=N1-i,h=Math.hypot(d,y)||1;if(d/=h,y/=h,k)w+=Math.hypot(F-f,o-i);let W1=y,J1=-d,s=J(F,o),G1=M[0]+(M[1]-M[0])*Math.abs(w/4%2-1),a=O.length/3;if(Y.forEach(([P1,b],H1)=>{O.push(F+W1*P1,s+b,o+J1*P1),A.push(Math.round(W1*W[H1][0]*127),Math.round(W[H1][1]*127),Math.round(J1*W[H1][0]*127)),K.push(Math.round(G1*65535),Math.round((M[2]+(M[3]-M[2])*H1/5)*65535)),_.push(2),N.push(0),G.push(H[H1]),C.push(6,S,1)}),k)for(let P1=0;P1<5;P1++){let b=a-6+P1,H1=a+P1;L.push(b,H1,b+1,b+1,H1,H1+1)}}}let v=new V2.BufferGeometry;v.setAttribute("position",new V2.BufferAttribute(new Float32Array(O),3)),v.setAttribute("normal",new V2.BufferAttribute(new Int8Array(A),3,!0)),v.setAttribute("uv",new V2.BufferAttribute(new Uint16Array(K),2,!0)),v.setAttribute("kind",new V2.BufferAttribute(new Uint8Array(_),1)),v.setAttribute("drop",new V2.BufferAttribute(new Uint8Array(N),1)),v.setAttribute("ao",new V2.BufferAttribute(new Uint8Array(G),1)),v.setAttribute("treeInfo",new V2.BufferAttribute(new Float32Array(C),3)),v.setIndex(new V2.BufferAttribute(new Uint32Array(L),1)),v.computeBoundingSphere();let P=new V2.Mesh(v,X);return P.renderOrder=$0,P.layers.enable(3),P}function u0($,J,X,B,I,Y,W=new Set,H=[]){let M=new V2.Group;$.add(M);let O=new Set(w6.map(([e,D1])=>e+","+D1)),A=(e)=>S6.some(([D1,Z1,z1])=>(e[1]-D1)**2+(e[2]-Z1)**2<z1*z1),K=[],_=[];J.forEach((e,D1)=>{if(!O.has(e[1]+","+e[2])&&!A(e)&&!W.has(e))K.push(e),_.push(Number(I[D1])||0)});let N=new Uint8Array(K.length),G=new Uint8Array(K.length),C=new V2.ShaderMaterial({uniforms:T8,vertexShader:b0,fragmentShader:y0,side:V2.DoubleSide,defines:{INSTANCED:1,TREE_EQUAL:1},depthFunc:V2.EqualDepth,depthWrite:!1}),L=new V2.ShaderMaterial({uniforms:T8,vertexShader:b0,fragmentShader:y0,side:V2.DoubleSide,defines:{INSTANCED:1,TREE_PREPASS:1},colorWrite:!1}),v=new V2.ShaderMaterial({uniforms:T8,vertexShader:b0,fragmentShader:y0,side:V2.DoubleSide}),P=new V2.Object3D,E=new Map,w=new Map,S=!1,k,F=j3[v2().treeDetail]||j3[2],o=[],f=!1,i=null,M1=0,N1=null,d=!1,y=()=>!v2().treeDetail;T8.treeClumps.value=y()?0:1;let h=new Set,W1=0,J1=0,s=0,G1=0,a=new Map,P1=new Float32Array(K.length),b=(e)=>Math.abs(Math.round(e[1]*7+e[2]*13))%2,H1=(e)=>Math.abs(Math.sin(e[1]*12.9898+e[2]*78.233)*43758.5453)%1,g1=(e)=>{let[,D1,Z1,z1]=e;return P.position.set(D1,B(D1,Z1),Z1),P.rotation.set(0,Math.abs(D1*19+Z1*37)%6.28,0),P.scale.setScalar(z1),P.updateMatrix(),P.matrix};function v1(e){let D1=_[e];return D1===1?5:D1===2?7:D1===3?4:D1===4?2:D1===5?9:0}let I1=w8.then(()=>Promise.all([Q4("trees-species.bin.gz"),p2("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((e)=>e.ok?e.json():null).catch(()=>null),C8(()=>H8("art/3d/tree-atlas.webp")),i8()])).then((e)=>H3(()=>e)).then(([e,D1,Z1,z1])=>{z1.flipY=!1,z1.anisotropy=4,z1.generateMipmaps=!0,z1.minFilter=V2.LinearMipmapLinearFilter,T8.treeAtlas.value=z1,T8.treeBark.value=D1.barkCells.map((Q)=>new V2.Vector4(...Q));let J2=new Map;J.forEach((Q,U)=>J2.set(Q,U)),K.forEach((Q,U)=>{let z=Z1?.species?.[J2.get(Q)];N[U]=z===void 0?v1(U):parseInt(z,36),G[U]=Z1?.paint?.[J2.get(Q)]==="1"?16:0;let Q1=Z1?.scale?.[J2.get(Q)];if(Q1)K[U]=[Q[0],Q[1],Q[2],Q1]});let d1=K.map((Q)=>Q[3]).sort((Q,U)=>Q-U),L2=d1[d1.length>>1]||1;K.forEach((Q,U)=>{let z=Math.abs(Math.sin(Q[1]*39.3468+Q[2]*11.135)*24634.6345)%1;P1[U]=Math.min(1.1,Math.max(0.93,Math.sqrt(Q[3]/L2)))*(0.97+0.15*z)});let D2=new Map,s1=(Q)=>{if(!D2.has(Q))D2.set(Q,H4(e,D1,Q));return D2.get(Q)},W2=(Q,U)=>{let z=0,Q1=0,m=0,u=Q.map((F1)=>{let C1=s1(f0[N[F1]]+(U?"-farlow-":"-far-")+b(K[F1]));return z+=C1.attributes.position.count,Q1+=C1.index.count,C1.userData.coarse??=V4(C1)||Array.from(C1.index.array),m+=C1.userData.coarse.length,C1}),K1=new Float32Array(z*3),m1=new Int8Array(z*3),a1=new Uint16Array(z*2),p1=new Uint8Array(z),i1=new Uint8Array(z),p=new Uint8Array(z),V=new Float32Array(z*3),T=new Uint32Array(Q1),j=new Uint32Array(m),g=new Map,n=0,_1=0,k1=0;Q.forEach((F1,C1)=>{let w1=u[C1],u1=w1.attributes.position.count,O1=g1(K[F1]).elements,A1=w1.attributes.position.array,X2=w1.attributes.normal.array,R2=N[F1],A2=H1(K[F1]);for(let l1=0,_2=3*n;l1<u1;l1++,_2+=3){let B2=A1[3*l1],q2=A1[3*l1+1],$2=A1[3*l1+2];K1[_2]=O1[0]*B2+O1[4]*q2+O1[8]*$2+O1[12],K1[_2+1]=O1[1]*B2+O1[5]*q2+O1[9]*$2+O1[13],K1[_2+2]=O1[2]*B2+O1[6]*q2+O1[10]*$2+O1[14];let U2=X2[3*l1],F2=X2[3*l1+1],n2=X2[3*l1+2],W8=O1[0]*U2+O1[4]*F2+O1[8]*n2,w2=O1[1]*U2+O1[5]*F2+O1[9]*n2,d2=O1[2]*U2+O1[6]*F2+O1[10]*n2,h2=127/(Math.hypot(W8,w2,d2)||1);m1[_2]=Math.round(W8*h2),m1[_2+1]=Math.round(w2*h2),m1[_2+2]=Math.round(d2*h2),V[_2]=R2,V[_2+1]=A2,V[_2+2]=1}a1.set(w1.attributes.uv.array,n*2),p1.set(w1.attributes.kind.array,n),i1.set(w1.attributes.drop.array,n),p.set(w1.attributes.ao.array,n);for(let l1=0;l1<w1.index.count;l1++)T[_1+l1]=w1.index.array[l1]+n;for(let l1 of w1.userData.coarse)j[k1++]=l1+n;g.set(F1,{start:n,count:u1,template:w1}),n+=u1,_1+=w1.index.count});let X1=new V2.BufferGeometry;X1.setAttribute("position",new V2.BufferAttribute(K1,3)),X1.setAttribute("normal",new V2.BufferAttribute(m1,3,!0)),X1.setAttribute("uv",new V2.BufferAttribute(a1,2,!0)),X1.setAttribute("kind",new V2.BufferAttribute(p1,1)),X1.setAttribute("drop",new V2.BufferAttribute(i1,1)),X1.setAttribute("ao",new V2.BufferAttribute(p,1)),X1.setAttribute("treeInfo",new V2.BufferAttribute(V,3)),X1.setIndex(new V2.BufferAttribute(T,1));let r=new V2.Mesh(X1,v);r.renderOrder=$0,r.layers.enable(3),r.userData.full=X1.index,r.userData.coarse=new V2.BufferAttribute(j,1),X1.computeBoundingSphere();for(let F1 of g.values())F1.mesh=r;return{mesh:r,refs:g}},x2=()=>{let Q=new Map;return K.forEach((U,z)=>{let Q1=[Math.floor(U[1]/v6),Math.floor(U[2]/v6)].join("/");if(!Q.has(Q1))Q.set(Q1,[]);Q.get(Q1).push(z)}),[...Q.values()]},a2=(Q,U)=>{for(let z of o)M.remove(z),z.geometry.dispose();o=[],E.clear(),f=U,i=null;for(let{mesh:z,refs:Q1}of Q){if(d)z.geometry.setIndex(z.userData.coarse);M.add(z),o.push(z);for(let[m,u]of Q1)E.set(m,u)}for(let z of x1)Z2(z,!1);for(let z of h)if(a.has(z))U1(z,a.get(z));else Z2(z,!1)};if(N1=(Q,U=!1)=>{let z=++M1,Q1=x2();if(!U){a2(Q1.map((K1)=>W2(K1,Q)),Q);return}let m=[];i=Q;let u=()=>{if(z!==M1){for(let K1 of m)K1.mesh.geometry.dispose();return}if(m.push(W2(Q1[m.length],Q)),m.length<Q1.length){g6(u);return}a2(m,Q),X()};g6(u)},N1(y()),H.length)M.add(N4(H,B,v));for(let Q of f0)for(let U of[0,1]){let z=Q+"-near-"+U,Q1=s1(z).clone();Q1.setAttribute("treeInfo",new V2.InstancedBufferAttribute(new Float32Array(Math.max(3*j3[2].count,F.count)*3),3));let m=new V2.InstancedMesh(Q1,C,Math.max(3*j3[2].count,F.count));m.renderOrder=$0,m.layers.enable(3),m.count=0,m.frustumCulled=!1;let u=new V2.InstancedMesh(Q1,L,m.instanceMatrix.count);u.instanceMatrix=m.instanceMatrix,u.renderOrder=$0-0.01,u.layers.enable(3),u.count=0,u.visible=!1,u.frustumCulled=!1,m.userData.pre=u,M.add(u,m),w.set(z,m)}if(S=!0,X(),Y?.(),t1)h1(t1);if(k)M2(...k)}).catch((e)=>console.warn("Trees",e));function Z2(e,D1){let{mesh:Z1,start:z1,count:J2}=E.get(e),d1=Z1.geometry.attributes.kind,L2=E.get(e).kinds??=d1.array.slice(z1,z1+J2);if(D1)d1.array.set(L2,z1);else d1.array.fill(9,z1,z1+J2);d1.addUpdateRange(z1,J2),d1.needsUpdate=!0}let t1=null,x1=new Set,t=(e)=>{let D1=e[1]-t1.x,Z1=e[2]-t1.z,z1=D1*t1.dx+Z1*t1.dz;return z1>-(t1.back??t1.r)&&z1<t1.length&&Math.abs(D1*t1.dz-Z1*t1.dx)<t1.r+3.4*e[3]};function h1(e){if(t1=e,!S)return;for(let D1 of x1)if(!h.has(D1))Z2(D1,!0);if(x1=new Set,t1)K.forEach((D1,Z1)=>{if(t(D1)){if(x1.add(Z1),!h.has(Z1))Z2(Z1,!1)}});if(W1=0,k)M2(...k);X()}let j1=(e)=>Math.max(1,Math.round(F.span*P1[e])),V1=1.24;function U1(e,D1){let{mesh:Z1,start:z1,count:J2}=E.get(e),d1=Z1.geometry.attributes.treeInfo,L2=D1?-D1:1;for(let D2=z1;D2<z1+J2;D2++)d1.array[3*D2+2]=L2;d1.addUpdateRange(3*z1,3*J2),d1.needsUpdate=!0}function M2(e,D1,Z1=k?.[2]){if(k=[e.clone(),D1,Z1],!S)return;let{flat:z1,radius:J2}=F,d1=Z1?Math.sin(Z1.azimuth):0,L2=Z1?Math.cos(Z1.azimuth):0,D2=Z1?Math.sin(Z1.pitch):1,s1=Z1?Math.cos(Z1.pitch):0,W2=Z1&&!z1?(p)=>{let V=p[1]-e.x,T=p[2]-e.z;return Math.hypot(V*L2-T*d1,(V*d1+T*L2)*D2-5.5*p[3]*s1)}:(p)=>Math.hypot(p[1]-e.x,p[2]-e.z),x2=12+0.2*D1,a2=D1*(Z1?.aspect||1)/2,Q=D1/2,U=Z1&&!z1?(p)=>{let V=p[1]-e.x,T=p[2]-e.z;return Math.max(0,Math.abs(V*L2-T*d1)-a2,Math.abs((V*d1+T*L2)*D2-5.5*p[3]*s1)-Q)}:()=>0,z=F.span*V1*J0,Q1=z1?()=>D1<=F.span:(p)=>D1<z*(h.has(p)?1.5:1.25),m=Z1?.aspect||1,u=Z1&&!z1?(p)=>{let V=p[1]-e.x,T=p[2]-e.z;return Math.max(Math.abs(V*L2-T*d1)/m,Math.abs((V*d1+T*L2)*D2-5.5*p[3]*s1))}:W2,K1=K.map((p,V)=>[z1?W2(p):u(p),V,U(p)]).filter(([p,V,T])=>!x1.has(V)&&Q1(V)&&(!z1||p<J2)&&T<(h.has(V)?2*x2:x2)).sort((p,V)=>h.has(V[1])-h.has(p[1])||p[0]-V[0]),m1=K1.filter((p)=>p[2]===0);s=m1.length,K1.length=Math.min(K1.length,3*F.count);let a1=(p)=>(p[1]-e.x)*d1+(p[2]-e.z)*L2;K1.sort(Z1&&!z1?(p,V)=>a1(K[V[1]])-a1(K[p[1]]):(p,V)=>p[0]-V[0]);let p1=new Set(K1.map(([,p])=>p));if(!z1){let p=Math.exp(Math.round(Math.log(D1)/x6)*x6),V=T8.treeShadowSpan.value;if(p!==V){let T=(j)=>[...a.values()].some((g)=>j>g&&j<g*J0);if(T8.treeShadowSpan.value=p,T(V)||T(p))J1++,X()}}if(Math.abs(D1-W1)<W1*0.12&&p1.size===h.size&&[...p1].every((p)=>h.has(p)))return;for(let p of h)if(!p1.has(p)){if(a.has(p))U1(p,0),a.delete(p);Z2(p,!x1.has(p))}for(let p of w.values())p.count=0,p.visible=!1;let i1=new Set;for(let[p,V]of K1){let T=K[V],j=w.get(f0[N[V]]+"-near-"+b(T)),g=j.geometry.attributes.treeInfo;if(j.count>=j.instanceMatrix.count)continue;let n=F.detail;if(z1){if(!h.has(V))Z2(V,!1)}else{let _1=j1(V),k1=h.has(V)?a.get(V):void 0,X1=Math.max(1,Math.floor(D1/J0)),r=k1??_1;if(k1===void 0&&X1<_1&&W1>0)r=X1,Y2.add(V);if(a.get(V)!==r)U1(V,r),a.set(V,r);n+=2+r,I2.set(V,[j,j.count])}j.visible=!0,i1.add(V),g.setXYZ(j.count,N[V]+G[V],H1(T),n),g.needsUpdate=!0,j.setMatrixAt(j.count++,g1(T)),j.instanceMatrix.needsUpdate=!0}for(let p of h)if(!i1.has(p)&&p1.has(p)){if(a.has(p))U1(p,0),a.delete(p);Z2(p,!0)}for(let p of w.values())p.userData.pre.count=p.count,p.userData.pre.visible=p.visible;if(G1=m1.filter((p)=>!i1.has(p[1])).length,h=i1,W1=D1,J1++,X(),Y2.size&&!e1)e1=setTimeout(K2,Q2)}let Y2=new Set,I2=new Map,Q2=60,e1=0;function K2(){e1=0;let e=k?.[1];for(let D1 of Y2){let Z1=I2.get(D1);if(!h.has(D1)||!Z1||!e){Y2.delete(D1);continue}let z1=j1(D1),J2=a.get(D1)??z1,d1=J2>=e?z1:Math.min(z1,Math.max(J2+1,Math.round(J2*1.04)));if(d1>=z1)d1=z1,Y2.delete(D1);U1(D1,d1),a.set(D1,d1);let[L2,D2]=Z1,s1=L2.geometry.attributes.treeInfo;s1.setZ(D2,F.detail+2+d1),s1.needsUpdate=!0}if(Y2.size)e1=setTimeout(K2,Q2);else J1++;X()}if(N8((e,D1)=>{F=j3[D1.treeDetail]||j3[2],W1=0,T8.treeClumps.value=D1.treeDetail>0?1:0;let Z1=!D1.treeDetail;if(N1){if(Z1===f)M1++,i=null;else if(Z1!==i)N1(Z1,!0)}if(k)M2(...k)}),/(?:^|[#&?])debug\b/.test(location.hash+location.search))globalThis.__trees={uniforms:T8,stats:()=>({kept:K.length,shown:h.size,wanted:s,hullIn:G1,rising:Y2.size,fading:a.size,shadowSpan:T8.treeShadowSpan.value,c:[...a.values()].sort((e,D1)=>e-D1)})};return{group:M,update:M2,get version(){return J1},loaded:I1.then(()=>{},()=>{}),coarse(e){if(e===d)return;d=e;for(let D1 of o)D1.geometry.setIndex(e?D1.userData.coarse:D1.userData.full)},cut(e){if(e!==t1&&(e||t1))h1(e)},season(e,D1){if(D1!==void 0)T8.treeDay.value=D1},renderShadow(e,D1,Z1){if(!S)return;let z1=Z1.layers.mask,J2=D1.background,d1=e.autoClear;T8.treeDepth.value=1,Z1.layers.set(3),D1.background=null,e.autoClear=!1,e.render(D1,Z1),T8.treeDepth.value=0,Z1.layers.mask=z1,D1.background=J2,e.autoClear=d1}}}var f6=()=>r2.tier!=="low",W4="2",Z0=new Map;function B4($,J){if(!Z0.has($))Z0.set($,p2($+"facade-layout.json"+b6(J),{tries:3}).catch((X)=>{throw Z0.delete($),X}));return Z0.get($)}var b6=($)=>($?$+"&":"?")+"atlas="+W4;async function h0($,J,X,B){let I=["colour"+X,"mask"+X,...$.includes("tsinghua")?[]:["sky"]],[Y,...W]=await Promise.all([B4($,J),...I.map((H)=>C8(()=>H8($+"facade-"+H+".webp"+b6(J),{priority:B}),{tries:3}))]);for(let H of W)H.anisotropy=4;return{textures:W,layout:Y}}var y6="orbit-worker.js?v=overview11";async function p0($,J){let X=globalThis.campusWorkers?.pop()||null;if(!X&&typeof Worker==="function")X=new Worker(y6),X.onerror=(K)=>{K.preventDefault?.(),X.failed=!0};let B=await J,I=B.geometryRevision?"?v="+encodeURIComponent(B.geometryRevision):"",Y=$+"campus.bin.gz"+I,W=()=>p2(Y,{read:"blob",options:{cache:"reload"},tries:3}),H=F3($+"campus-first.bin.gz"),M=p2(H||Y,{read:"blob",fetcher:G8}).then((K)=>({blob:K}),(K)=>({error:K}));return{catalog:B,geometry:M,appearance:()=>h0($,I,"-preview").then((K)=>({atlas:K,full:!1}),()=>h0($,I,"").then((K)=>({atlas:K,full:!0}))).catch((K)=>{return console.warn("Building appearance",$,K),null}),revision:I,reload:W,full:H?()=>p2(Y,{read:"blob",tries:3}):null,worker:X}}function M4($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function m0($,J,X,B,I,Y,W,H,M=()=>""){let{catalog:O,revision:A}=J,K=O.models,_=M6($,O,W,Y,X),N=new Uint8Array(K.length),G=new T1.DataTexture(N,K.length,1,T1.RedFormat,T1.UnsignedByteType);G.needsUpdate=!0;let C=new T1.TextureLoader,L=()=>r2.tier==="low"?1:4,v=C.load("art/3d/materials-preview.webp",X);v.anisotropy=L();let P=new T1.DataTexture(Uint8Array.from(K.flatMap((D)=>[P0[D.id]||0,Math.round(255*M4(M(D.id))),Math.round(255*(D.wallLum??0.5)),255])),K.length,1,T1.RGBAFormat);P.needsUpdate=!0;let E=(D)=>K.flatMap((q)=>q[D]?[...q[D].map((x)=>Math.min(255,Math.round(x*128))),255]:[0,0,0,0]),w=K.flatMap((D)=>D.roofSw!==void 0?[D.roofSw,0,0,255]:[0,0,0,0]),S=new T1.DataTexture(Uint8Array.from([...E("tone"),...E("roofTone"),...w]),K.length,3,T1.RGBAFormat);S.needsUpdate=!0;let k=!1,F=!1,o=K.some((D)=>P0[D.id]),f={...Y,...a5,...I6(K,W),finishes:{value:P},tones:{value:S},masonry:{value:v},masonryReady:{value:0},palette:{value:v},paletteNormal:{value:v},paletteDetail:{value:0},visibility:{value:G},count:{value:K.length},clipLo:{value:Array.from({length:8},()=>new T1.Vector3)},clipHi:{value:Array.from({length:8},()=>new T1.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},i=new Float32Array(K.length*8),M1=new Set(X3.flatMap((D)=>D.replaces||[]));for(let[D,q]of K.entries())i.set(q.bounds.slice(0,3),D*8),i[D*8+3]=M1.has(q.id)?1:0,i.set(q.bounds.slice(3).map((x,c)=>Math.max(0.01,x-q.bounds[c])),D*8+4);let N1=new T1.DataTexture(i,2,K.length,T1.RGBAFormat,T1.FloatType);N1.needsUpdate=!0,Object.assign(f,{boxTexture:{value:N1},facadeCrisp:{value:f6()},faceColour:{value:v},faceMask:{value:v},faceSky:{value:v},faceColourPrev:{value:v},faceMaskPrev:{value:v},faceSwap:{value:1},faceSkyWeight:{value:new T1.Vector2(0,0)},faceReady:{value:0},faceRects:{value:v},faceGutter:{value:2},faceAtlas:{value:new T1.Vector2(1,1)}});let d=new Map;N8(()=>{f.facadeCrisp.value=f6(),d.clear(),v.anisotropy=L(),v.needsUpdate=!0,X()});function y(D,q,x){if(Date.now()<(d.get(D)||0))return;d.set(D,1/0),H8(q,{priority:"low",flipY:!0}).then((c)=>{if(u){c.dispose();return}c.anisotropy=L(),x(c),X()},()=>d.set(D,Date.now()+30000))}let h=!1,W1=0;function J1(D){if(D.value>0)return;let q=performance.now();D.value=0.001;let x=(c)=>{if(u)return;let L1=Math.min(1,Math.max(0,(c-q)/450));if(D.value=Math.max(0.001,1-(1-L1)*(1-L1)*(1-L1)),X(),L1<1)requestAnimationFrame(x)};requestAnimationFrame(x)}function s({textures:[D,q,x],layout:c}){if(f.faceReady.value){if(f.faceColourPrev.value!==v)f.faceColourPrev.value.dispose(),f.faceMaskPrev.value.dispose();if(f.faceColourPrev.value=f.faceColour.value,f.faceMaskPrev.value=f.faceMask.value,f.faceSky.value!==v)f.faceSky.value.dispose();let L1=performance.now(),q1=[f.faceColour.value,f.faceMask.value];f.faceSwap.value=0;let y1=(O2)=>{if(u)return;let o1=Math.min(1,Math.max(0,(O2-L1)/450));if(f.faceSwap.value=1-(1-o1)*(1-o1)*(1-o1),X(),o1<1)return requestAnimationFrame(y1);if(f.faceColourPrev.value===q1[0]){for(let N2 of q1)N2.dispose();f.faceColourPrev.value=f.faceMaskPrev.value=v}};requestAnimationFrame(y1)}if(f.faceRects.value===v){let L1=new Map(c.ids.map((O2,o1)=>[O2,o1])),q1=new Float32Array(K.length*20);for(let[O2,o1]of K.entries()){let N2=L1.get(o1.id);if(N2!==void 0)q1.set(c.rects.slice(N2*20,N2*20+20),O2*20)}let y1=new T1.DataTexture(q1,5,K.length,T1.RGBAFormat,T1.FloatType);y1.needsUpdate=!0,f.faceRects.value=y1,f.faceAtlas.value.set(...c.size),f.faceGutter.value=c.gutter}f.faceColour.value=D,f.faceMask.value=q,f.faceSky.value=x||v,J1(f.faceReady)}function G1(D,q=!1){let x=D?W.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(q)x.SOLID=1;return new T1.ShaderMaterial({side:T1.DoubleSide,uniforms:f,defines:x,vertexShader:`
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
        }`})}let a=G1(!0),P1=G1(!1),b=G1(!0,!0),H1=G1(!1,!0);z0(P1),z0(H1);let g1=!1,v1=!1,I1=null;function Z2(){if(v1||u)return;v1=!0;let D=new T1.BufferGeometry;D.setAttribute("position",new T1.Float32BufferAttribute(new Float32Array(9),3)),D.setAttribute("tint",new T1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),D.setAttribute("owner",new T1.Float32BufferAttribute(new Float32Array(3),1)),D.setAttribute("roofNormal",new T1.Int8BufferAttribute(new Int8Array(12),4,!0));let q=new T1.Group;q.add(new T1.Mesh(D,H1),new T1.Mesh(D,b));for(let x of q.children)x.frustumCulled=!1;s8(q,()=>{if(D.dispose(),u)return;g1=!0,x1(),X()})}let t1=()=>new Set(p1.map((D)=>D.owner));function x1(){if(!g1)return;let D=t1(),q=new Set;for(let q1 of O1.keys())q.add(q1);let x=(q1,y1)=>{let O2=!q.has(q1)&&N[q1]===255,o1=O2&&!D.has(q1)?H1:O2?j1(q1,y1):P1;if(!Array.isArray(o1)&&y1.geometry.groups.length)y1.geometry.clearGroups(),y1.geometry.userData.splitKey=null;if(y1.material!==o1){y1.material=o1;let N2=Array.isArray(o1)?P1:o1;for(let S2 of y1.children)if(S2.material===P1||S2.material===H1)S2.material=N2}};for(let[q1,y1]of e1)x(q1,y1);let c=l1?.requested();if(c!=null&&l1.showing(c))for(let q1 of l1.meshes())x(c,q1);let L1=(q1)=>q.has(q1)||D.has(q1);if(I1)for(let[q1,y1]of Q2.entries())h1(y1,I1[q1],L1);if(V)h1(V,null,L1,q.size+D.size)}let t=[b,a];function h1(D,q,x,c){let L1=D.geometry,q1=b,y1=null,O2=q?q.some(x):c>0;if(O2&&!n.size)q1=a;else if(O2){q1=t,y1=[];let o1=(N2,S2)=>{let E2=n.get(N2);if(!E2||!E2[1])return;let P2=y1.at(-1);if(P2&&P2[2]===S2&&P2[0]+P2[1]===E2[0])P2[1]+=E2[1];else y1.push([E2[0],E2[1],S2])};if(q)for(let N2 of q)o1(N2,x(N2)?1:0);else for(let N2 of n.keys())o1(N2,x(N2)?1:0)}if(!y1&&!L1.groups.length){D.material=q1;return}if(L1.clearGroups(),y1)for(let[o1,N2,S2]of y1)L1.addGroup(o1,N2,S2);D.material=q1}function j1(D,q){let x=p1.slice(0,8).filter((y1)=>y1.owner===D).map((y1)=>y1.box),c=x.map((y1)=>y1.join(",")).join(";"),L1=q.geometry,q1=q.userData.split;if(q1?.key!==c){let y1=L1.getAttribute("position").array,O2=L1.index?.array,o1=O2?O2.length:L1.getAttribute("position").count,S2=[],E2=-1,P2=0,i2=(m2)=>{if(E2>=0&&E2<2&&m2>P2)S2.push([P2,m2-P2,E2])};for(let m2=0;m2<o1/3;m2++){let A8=O2?O2[m2*3]*3:m2*9,B8=O2?O2[m2*3+1]*3:m2*9+3,d8=O2?O2[m2*3+2]*3:m2*9+6,e8=!0,o2=!1;for(let f2 of x){let R8=!1,Y3=!0;for(let X8=0;X8<3;X8++){let S8=y1[A8+X8],v8=y1[B8+X8],$3=y1[d8+X8];if(S8<f2[X8]-0.01&&v8<f2[X8]-0.01&&$3<f2[X8]-0.01||S8>f2[X8+3]+0.01&&v8>f2[X8+3]+0.01&&$3>f2[X8+3]+0.01)R8=!0;if(!(Math.min(S8,v8,$3)>f2[X8]+0.01&&Math.max(S8,v8,$3)<f2[X8+3]-0.01))Y3=!1}if(Y3){o2=!0;break}if(!R8)e8=!1}let n1=o2?E2===1?1:2:e8?0:1;if(n1!==E2)i2(m2*3),E2=n1,P2=m2*3}i2(o1);let Z8=[];for(let m2 of S2){let A8=m2[2]===0&&m2[1]<3000?[m2[0],m2[1],1]:m2,B8=Z8.at(-1);if(B8&&B8[2]===A8[2]&&A8[0]-B8[0]-B8[1]<=(A8[2]===1?3000:0))B8[1]=A8[0]+A8[1]-B8[0];else Z8.push([...A8])}q1=q.userData.split={key:c,groups:Z8,materials:q1?.materials||[H1,P1]}}if(L1.userData.splitKey!==c||!L1.groups.length){L1.clearGroups();for(let[y1,O2,o1]of q1.groups)L1.addGroup(y1,O2,o1);L1.userData.splitKey=c}return q1.materials}let V1=new T1.BufferGeometry;V1.setAttribute("position",new T1.Float32BufferAttribute(new Float32Array(9),3)),V1.setAttribute("tint",new T1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),V1.setAttribute("owner",new T1.Float32BufferAttribute(new Float32Array(3),1));let U1=new T1.Mesh(V1,a);U1.frustumCulled=!1,$.add(U1);let M2,Y2=null,I2=0,Q2=[],e1=new Map,K2=new Map,e=new T1.Vector3,D1=new T1.Matrix4,Z1=new T1.Frustum,z1=new T1.Frustum,J2=new T1.Frustum,d1=new T1.Matrix4,L2=new T1.Vector3,D2=new T1.Vector2,s1=K.map((D)=>new T1.Box3(new T1.Vector3(...D.bounds.slice(0,3)),new T1.Vector3(...D.bounds.slice(3)))),W2=s1.map((D)=>D.getSize(new T1.Vector3).length()),x2=new Map,a2=3,Q=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),U=new Set,z=[],Q1=[],m=new Set,u=!1,K1=!1,m1=new Float64Array(K.length),a1=new Set,p1=[],i1=new Set;for(let D=0;D<K.length;D++){let q=K[D],x=Math.floor(q.origin[0]/180)+","+Math.floor(q.origin[2]/180);if(!K2.has(x))K2.set(x,[]);K2.get(x).push({index:D,origin:q.origin,count:q.count,offset:q.offset,retint:q.retint,bounds:q.bounds})}function p(D,q){let x=new T1.BufferGeometry;if(x.setAttribute("position",new T1.BufferAttribute(D.position,3)),x.setAttribute("tint",new T1.BufferAttribute(D.tint,4,!0)),x.setAttribute("owner",new T1.BufferAttribute(D.owner,1)),D.roof)x.setAttribute("roofNormal",new T1.BufferAttribute(D.roof,4,!0));if(D.index)x.setIndex(new T1.BufferAttribute(D.index,1));if(D.box&&D.box[0]<=D.box[3]){let L1=D.box;x.boundingBox=new T1.Box3(new T1.Vector3(L1[0],L1[1],L1[2]),new T1.Vector3(L1[3],L1[4],L1[5])),x.boundingSphere=x.boundingBox.getBoundingSphere(new T1.Sphere)}else E6(x,D.position);let c=new T1.Mesh(x,q);if(c.renderOrder=r8,q===a)c.layers.enable(2),$.add(c);else s8(c,()=>{if(!c.userData.gone)$.add(c),X()});return c}let V=null,T=!1;function j(D,q,x){let c=new T1.BufferGeometry;c.setAttribute("position",new T1.BufferAttribute(D.position,3)),c.setAttribute("tint",new T1.BufferAttribute(D.tint,4,!0)),c.setAttribute("owner",new T1.BufferAttribute(D.owner,1));let L1=D.position;for(let[y1,[O2,o1]]of q.entries()){let N2=new T1.BufferGeometry;for(let P2 of["position","tint","owner"])N2.setAttribute(P2,c.getAttribute(P2));N2.setDrawRange(O2,o1);let S2=N2.boundingBox=new T1.Box3;if(x&&o1)S2.min.fromArray(x,y1*6),S2.max.fromArray(x,y1*6+3);else for(let P2=O2;P2<O2+o1;P2++)S2.expandByPoint(e.set(L1[P2*3],L1[P2*3+1],L1[P2*3+2]));N2.boundingSphere=S2.getBoundingSphere(new T1.Sphere);let E2=new T1.Mesh(N2,a);E2.renderOrder=r8,E2.layers.enable(2),$.add(E2),Q2.push(E2)}let q1=[...K2.values()];if(q1.length===q.length)I1=q1.map((y1)=>y1.map((O2)=>O2.index));if(x){c.boundingBox=new T1.Box3;for(let y1 of Q2)c.boundingBox.union(y1.geometry.boundingBox);c.boundingSphere=c.boundingBox.getBoundingSphere(new T1.Sphere)}else c.computeBoundingBox(),c.computeBoundingSphere();V=new T1.Mesh(c,a),V.renderOrder=r8,V.visible=!1,$.add(V);for(let y1 of a1)X1(y1,!0);for(let y1 of new Set(p1.map((O2)=>O2.owner)))F1(y1)}let g=new Map,n=new Map;function _1(D=(q)=>K[q].count){n.clear();let q=0;for(let x of K2.values())for(let c of x){let L1=D(c.index);n.set(c.index,[q,L1*3]),q+=L1*3}}_1();function k1(D,q){let[x,c]=n.get(q);D.addUpdateRange(x*3,c*3),D.needsUpdate=!0}function X1(D,q){if(!V)return;let x=V.geometry.getAttribute("position"),c=x.array,[L1,q1]=n.get(D);if(q&&!g.has(D)){if(!q1)return;g.set(D,c.slice(L1*3,(L1+q1)*3));for(let y1=L1+1;y1<L1+q1;y1++)c.copyWithin(y1*3,L1*3,L1*3+3);k1(x,D)}else if(!q&&g.has(D))c.set(g.get(D),L1*3),g.delete(D),k1(x,D)}let r=new Map;function F1(D){if(!V)return;let q=V.geometry.getAttribute("position"),x=q.array,c=r.get(D);if(c)c.idx.forEach((o1,N2)=>x.set(c.keep.subarray(N2*3,N2*3+3),o1*3)),r.delete(D);let L1=p1.filter((o1)=>o1.owner===D).map((o1)=>o1.box),q1=[],[y1,O2]=n.get(D);if(L1.length)for(let o1=y1;o1<y1+O2;o1+=3){let N2=(x[o1*3]+x[o1*3+3]+x[o1*3+6])/3,S2=(x[o1*3+1]+x[o1*3+4]+x[o1*3+7])/3,E2=(x[o1*3+2]+x[o1*3+5]+x[o1*3+8])/3;if(L1.some((P2)=>N2>P2[0]&&N2<P2[3]&&S2>P2[1]&&S2<P2[4]&&E2>P2[2]&&E2<P2[5]))q1.push(o1,o1+1,o1+2)}if(q1.length){let o1=new Float32Array(q1.length*3);q1.forEach((N2,S2)=>o1.set(x.subarray(N2*3,N2*3+3),S2*3));for(let N2=0;N2<q1.length;N2+=3){let S2=q1[N2]*3;for(let E2 of[q1[N2+1],q1[N2+2]])x.set(x.subarray(S2,S2+3),E2*3)}r.set(D,{idx:q1,keep:o1})}k1(q,D)}let C1=new Set,w1=0,u1=null,O1=new Map,A1=[];function X2(D){w1=0,A1.length=0,$.updateMatrixWorld();for(let[q,x]of O1){A1.push(s1[q].clone().applyMatrix4($.matrixWorld));let c=Math.min(1,L3(x,D,x.duration||200)/(x.duration||200));if(N[q]=Math.round(x.from+(x.to-x.from)*c),c===1){if(O1.delete(q),!x.to&&e1.has(q))e1.get(q).visible=!1;x.done?.()}}if(G.needsUpdate=!0,x1(),X.damage)X.damage(A1);else X();if(O1.size)w1=requestAnimationFrame(X2)}function R2(D,q,x=0){if(a1.has(D))return;let c=q?255:0;if(O1.get(D)?.to===c||!O1.has(D)&&N[D]===c)return;if(x&&!c){if(O1.delete(D),N[D]=0,G.needsUpdate=!0,x1(),x>1)X();return}if(O1.set(D,{from:N[D],to:c,start:performance.now(),duration:200}),x1(),!w1)w1=requestAnimationFrame(X2)}function A2(){x1();for(let D of C1){let q=e1.get(D);if(q)q.visible=!l1.showing(D);let x=q||l1.showing(D)?255:0;R2(D,x!==0)}X()}let l1=U6(K,A,(D)=>p(D,P1),(D)=>{D.userData.gone=!0,$.remove(D),D.geometry.dispose()},A2);function _2(D){let q=e1.get(D);if(!q)return;q.userData.gone=!0,$.remove(q),q.geometry.dispose();for(let x of q.children)x.geometry.dispose();e1.delete(D),N[D]=0,G.needsUpdate=!0}let B2=(D)=>v2().midModels&&K[D].mid||0,q2=(D)=>B2(D)||K[D].detail;function $2(){if(!H()||!K1||u)return;while(U.size<a2){let D=(c)=>!e1.has(c)&&!m.has(c)&&!U.has(c),q=z.find(D)??Q1.find(D);if(q===void 0)return;U.add(q);let x=K[q];M2.postMessage({key:q,url:W+"models/"+x.file+(B2(q)?".mid.bin.gz?v="+O.midRevision:".bin.gz"+A),roofs:!0,glazing:!0,groups:[[{index:q,origin:x.origin,offset:0,count:q2(q),retint:x.retint}]]})}}function U2(D){if(u||K1)return;if(++I2>=3){console.error(W+"campus.bin.gz",D),I();return}J.full=null,console.warn("Retrying overview",W,D),setTimeout(()=>{if(u)return;J.reload().then((q)=>{Y2={...Y2,compressed:q},M2.postMessage(Y2)},(q)=>{console.error(W+"campus.bin.gz",q),I()})},K0(I2))}function F2(){if(J.worker?.failed)J.worker.terminate();M2=J.worker&&!J.worker.failed?J.worker:new Worker(y6),J.worker=null,M2.onmessage=W8,M2.onerror=(D)=>{if(D.preventDefault?.(),M2.terminate(),u)return;if(++n2>=3){console.error("Geometry worker",W,D.message),I();return}setTimeout(()=>{if(u)return;if(F2(),U.clear(),!K1&&Y2)M2.postMessage(Y2);else $2();if(w2&&!d2)M3.then(J8)},K0(n2))}}let n2=0;function W8({data:D}){if(u)return;if(D.error){if(D.key==="base"){U2(D.error);return}if(D.key==="full"){b8(D.error);return}let q=D.key,x=(x2.get(q)||0)+1;if(x2.set(q,x),m.add(q),U.delete(q),x<3)setTimeout(()=>{m.delete(q),$2()},x*1200);$2();return}if(D.batch){if(D.key==="base")$.remove(U1),V1.dispose();if(D.key==="full"){y8(D);return}if(D.key==="base"&&D.counts)_1((q)=>D.counts[q]);if(D.key==="base"&&D.ranges)j(D.batch,D.ranges,D.boxes);else if(D.key==="base"){let q=p(D.batch,a);Q2.push(q)}else if(z.includes(D.key)||Q1.includes(D.key)){let q=z.includes(D.key),x=p(D.batch,P1);if(e1.set(D.key,x),x.visible=q&&!l1.showing(D.key),q)R2(D.key,!0);let c=A6(K[D.key],D.key,W);if(c){let L1=new T1.Mesh(c,P1);L1.renderOrder=r8,x.add(L1)}x1()}X()}if(D.done){if(D.key==="full")return;if(D.key==="base"){if(!K1)K1=!0,B(),Z2();if(J.full&&!w2)w2=!0,M3.then(J8)}else U.delete(D.key);$2()}}let w2=!1,d2=!1,h2=0;function J8(){if(u)return;J.full().then((D)=>{if(!u)M2.postMessage({key:"full",compressed:D,groups:[...K2.values()],merged:!0})},b8)}function b8(D){if(u)return;if(++h2<3)setTimeout(J8,K0(h2));else console.warn("Full overview",W,D?.message||D)}function y8({batch:D,ranges:q,boxes:x}){if(u||!D||d2)return;d2=!0;for(let c of Q2)$.remove(c),c.geometry.dispose();if(Q2.length=0,V)$.remove(V),V.geometry.dispose(),V=null;g.clear(),r.clear(),_1(),j(D,q,x),V.visible=T;for(let c of Q2)c.visible=!T;x1(),X()}F2(),J.geometry.then(({blob:D,error:q})=>{if(q){console.error("Overview geometry",W,q),I();return}Y2={key:"base",compressed:D,groups:[...K2.values()],merged:!0},M2.postMessage(Y2)});let e2=s1.reduce((D,q)=>D.union(q),new T1.Box3),c8=null;function u8(){return c8??=J.appearance().then((D)=>{if(!D||u)return;if(h){for(let q of D.atlas.textures)q.dispose();return}s(D.atlas),h=D.full,X()}),c8}J.geometry=null;let t8=!1;function $1(){if(t8||!u1||u)return;t8=!0,queueMicrotask(()=>{if(t8=!1,!u)B1.update(...u1)})}let B1={inView(D){return D.updateMatrixWorld(),Z1.setFromProjectionMatrix(D1.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse)),Z1.intersectsBox(e2)},requestAppearance:u8,surfaces(){return V?{position:V.geometry.getAttribute("position").array,owner:V.geometry.getAttribute("owner").array,models:K}:null},setWide(D){if(T=D,!V||V.visible===D)return;V.visible=D;for(let q of Q2)q.visible=!D},shadowPass(D){if(!V)return;if(T){if(D)V.layers.enable(2);else V.layers.disable(2);return}V.visible=D;for(let q of Q2)q.visible=!D;if(D)V.layers.enable(2);else V.layers.disable(2)},update(D,q,x,c){if(u1=[D,q,x,c],D1.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Z1.setFromProjectionMatrix(D1),!c8&&Z1.intersectsBox(e2))l3.then(u8);let L1=x/Math.max(1,q.clientHeight);if(K1&&L1<1.5)_(Z1);if(e.copy(L2).project(D),L2.copy(D.position),Math.hypot(e.x,e.y)<2)D2.set(-e.x,-e.y);else D2.set(0,0);if(D2.lengthSq()>0.000001)D2.normalize();d1.makeScale(0.5555555555555556,0.5555555555555556,1),d1.elements[12]=-D2.x*0.35,d1.elements[13]=-D2.y*0.35,z1.setFromProjectionMatrix(d1.multiply(D1));let q1=[],y1=[];for(let n1=0;n1<K.length;n1++){let f2=K[n1];if(a1.has(n1)||i1.has(n1)||!z1.intersectsBox(s1[n1]))continue;let R8=W2[n1]*q.clientHeight/x,Y3=C1.has(n1),X8=f2.id===c;if(R8<(Y3?58:62)&&!X8)continue;e.fromArray(f2.origin).project(D);let S8=Math.hypot(e.x,e.y);if(!Z1.intersectsBox(s1[n1])){y1.push([R8/(1+0.8*S8)*(1+0.6*Math.max(0,(e.x*D2.x+e.y*D2.y)/Math.max(S8,0.001))),n1]);continue}q1.push([X8?1/0:R8,n1,Y3])}q1.sort((n1,f2)=>f2[0]-n1[0]),y1.sort((n1,f2)=>f2[0]-n1[0]);let{triangleBudget:O2,nearModels:o1,textureSize:N2}=v2(),S2=N2>=1024;z=[];let E2=0;if(Q)q1.length=y1.length=0;for(let[,n1]of q1){if(z.length&&(E2+q2(n1)>O2||z.length>=o1))continue;z.push(n1),E2+=q2(n1)}Q1=[];let P2=0;for(let[,n1]of y1){if(Q1.length>=o1/2||P2+q2(n1)>O2*0.5)break;Q1.push(n1),P2+=q2(n1)}let i2=new Set(z);if(C1=i2,S2&&K1&&!h&&Date.now()>=W1)W1=1/0,C3.then(()=>h0(W,A,"","low")).then((n1)=>{if(u)return;s(n1),h=!0,X()}).catch(()=>{W1=Date.now()+30000});if(K1&&!F)F=!0,C3.then(()=>{if(u)return;let n1=r5();if(n1.albedo!=="materials-preview")y(n1.albedo,"art/3d/"+n1.albedo+".webp",(f2)=>{f.palette.value=f2});if(n1.normal)y(n1.normal,"art/3d/"+n1.normal+".webp",(f2)=>{f.paletteNormal.value=f2,J1(f.paletteDetail)})});if(K1&&o&&!f.masonryReady.value&&!k)k=!0,C3.then(()=>s3("campus-masonry")).then((n1)=>{if(u)return;f.masonry.value=n1,J1(f.masonryReady),X()}).catch(()=>{}).finally(()=>{k=!1});let Z8=null,m2=1/0;if(L1<0.125)for(let n1 of z){if(!K[n1].parts)continue;e.fromArray(K[n1].origin).project(D);let f2=K[n1].id===c?0:Math.hypot(e.x,e.y)*(l1.showing(n1)?0.8:1);if(f2<0.9&&f2<m2)m2=f2,Z8=n1}l1.update(Z8);let A8=performance.now(),B8=new Set(Q1);for(let n1 of z)m1[n1]=A8;let d8=[...e1.keys()].filter((n1)=>!i2.has(n1)&&!O1.has(n1)).sort((n1,f2)=>B8.has(f2)-B8.has(n1)||m1[f2]-m1[n1]),e8=0,o2=O2*(r2.tier==="low"?0.6:1);for(let n1 of d8)if((e8+=q2(n1))>o2)_2(n1);d1.makeScale(0.7407407407407407,0.7407407407407407,1),J2.setFromProjectionMatrix(d1.multiply(D1));for(let[n1,f2]of e1){let R8=i2.has(n1)||Z1.intersectsBox(s1[n1])?0:J2.intersectsBox(s1[n1])?2:1;R2(n1,i2.has(n1),R8),f2.visible=(i2.has(n1)||N[n1]>0)&&!l1.showing(n1)}$2()},inspect(D){let q=K.findIndex((x)=>x.id===D);return{index:q,replaced:a1.has(q),mask:N[q],near:e1.has(q),nearVisible:e1.get(q)?.visible,parts:l1.showing(q),partMeshes:l1.meshes().length,desired:z.includes(q),ahead:Q1.includes(q),pending:[...U]}},debugLevel(D){for(let[q,x]of e1)N[q]=D===null?C1.has(q)?255:0:D,x.visible=N[q]>0&&!l1.showing(q);O1.clear(),G.needsUpdate=!0,x1(),X()},streaming(){let D=(q)=>[...q].map((x)=>K[x].id);return{atlas:h?"full":f.faceReady.value>0?"preview":"none",desired:D(z),ahead:D(Q1),near:D(e1.keys()),pending:D(U),failed:D(m),triangles:z.reduce((q,x)=>q+q2(x),0),inView:K.map((q,x)=>[q.id,z1.intersectsBox(s1[x]),Z1.intersectsBox(s1[x]),Math.round(W2[x]*u1[1].clientHeight/u1[2]),q2(x),N[x],a1.has(x),q.file,q.bounds.map((c)=>Math.round(c))]).filter((q)=>q[2]).map((q)=>q.join("|"))}},level(D){let q=K.findIndex((x)=>x.id===D);if(q<0||a1.has(q)||O1.has(q)||l1.showing(q)||l1.requested()===q)return null;return N[q]===255&&e1.get(q)?.visible?"near":N[q]===0?"far":null},yieldTo(D){let q=K.findIndex((x)=>x.id===D);if(q<0||i1.has(q))return;i1.add(q),$1()},replace(D,q,x=0){let c=K.findIndex((q1)=>q1.id===D);if(c<0)return!1;i1.delete(c);let L1=q&&x?B1.level(D):null;if(L1){if(a1.add(c),z=z.filter((q1)=>q1!==c),C1.delete(c),L1==="far")_2(c);if(L1==="near")X1(c,!0),O1.set(c,{from:255,to:0,start:performance.now(),duration:x,done:()=>{if(a1.has(c))_2(c),N[c]=255,G.needsUpdate=!0,x1()}});else O1.set(c,{from:0,to:255,start:performance.now(),duration:x,done:()=>{if(a1.has(c))X1(c,!0),x1()}});if(x1(),!w1)w1=requestAnimationFrame(X2);return X(),$1(),!0}if(q){if(a1.add(c),O1.delete(c),z=z.filter((q1)=>q1!==c),C1.delete(c),_2(c),N[c]=255,l1.showing(c)||l1.requested()===c)l1.update(null);X1(c,!0)}else a1.delete(c),O1.delete(c),N[c]=0,X1(c,!1);return G.needsUpdate=!0,x1(),X(),$1(),!0},clip(D,q,x){let c=K.findIndex((L1)=>L1.id===D);if(c<0)return!1;if(p1=p1.filter((L1)=>L1.owner!==c||!q.includes(L1.box)),x)for(let L1 of q)p1.push({owner:c,box:L1});if(p1.length>8)console.warn("Too many clip boxes",p1.length);return p1.slice(0,8).forEach((L1,q1)=>{f.clipLo.value[q1].fromArray(L1.box,0),f.clipHi.value[q1].fromArray(L1.box,3),f.clipOwner.value[q1]=L1.owner}),f.clipCount.value=Math.min(8,p1.length),F1(c),x1(),X(),!0},pick(D){let q=D.intersectObjects([...e1.values()].filter((x)=>x.visible).concat(l1.meshes(),Q2),!1);for(let x of q){let c=x.object.geometry.getAttribute("owner").getX(x.face.a);if((x.object===V||Q2.includes(x.object))&&N[c])continue;return{id:K[c].id,distance:x.distance}}}};return B1}function u6($,J,X,B,I){let Y=Math.ceil(2*B/1.5),W=J-B,H=X-B,M=new Float32Array(Y*Y).fill(-1e4),O=new Float32Array(Y*Y).fill(-1e4),A=new Float32Array(Y*Y).fill(1e4),K=(N,G)=>[Math.floor((N-W)/1.5),Math.floor((G-H)/1.5)],_=(N,G,C,L,v,P)=>{let[E,w]=K(N,G),[S,k]=K(C,L);for(let F=Math.max(0,w);F<=Math.min(Y-1,k);F++)for(let o=Math.max(0,E);o<=Math.min(Y-1,S);o++){if(P&&!P(W+(o+0.5)*1.5,H+(F+0.5)*1.5))continue;let f=F*Y+o;if(v>M[f])M[f]=v}};for(let{position:N,owner:G,models:C}of $.meshes){let L=new Uint8Array(C.length);C.forEach((v,P)=>{if(I.has(v.id))L[P]=1});for(let v=0;v+8<N.length;v+=9){let P=N[v],E=N[v+2],w=N[v+3],S=N[v+5],k=N[v+6],F=N[v+8],o=Math.min(P,w,k),f=Math.max(P,w,k),i=Math.min(E,S,F),M1=Math.max(E,S,F);if(f<W||o>W+Y*1.5||M1<H||i>H+Y*1.5)continue;if(L[G[v/3]])continue;let N1=(w-P)*(F-E)-(k-P)*(S-E);if(Math.abs(N1)<0.0001)continue;let d=Math.max(N[v+1],N[v+4],N[v+7]);if(f-o<1.5&&M1-i<1.5){_(o,i,f,M1,d);continue}let y=Math.sign(N1);_(o,i,f,M1,d,(h,W1)=>y*((w-P)*(W1-E)-(h-P)*(S-E))>=-0.6&&y*((k-w)*(W1-S)-(h-w)*(F-S))>=-0.6&&y*((P-k)*(W1-F)-(h-k)*(E-F))>=-0.6)}}for(let{id:N,bounds:G}of $.boxes||[]){if(I.has(N))continue;let C=(G[3]-G[0])*0.08,L=(G[5]-G[2])*0.08;_(G[0]+C,G[2]+L,G[3]-C,G[5]-L,G[4])}for(let[N,G,C,L,v]of $.trees||[]){if(Math.abs(N-J)>B+v||Math.abs(G-X)>B+v)continue;let[P,E]=K(N-v,G-v),[w,S]=K(N+v,G+v);for(let k=Math.max(0,E);k<=Math.min(Y-1,S);k++)for(let F=Math.max(0,P);F<=Math.min(Y-1,w);F++){let o=W+(F+0.5)*1.5-N,f=H+(k+0.5)*1.5-G;if(o*o+f*f>v*v)continue;let i=k*Y+F;O[i]=Math.max(O[i],C),A[i]=Math.min(A[i],L)}}return{n:Y,x0:W,z0:H,solid:M,crown:O,crownLow:A}}function z3($,J,X,B,I=!0,Y=null){let W=Math.PI/180,H=Math.cos(B*W),M=[Math.sin(X*W)*H,Math.sin(B*W),Math.cos(X*W)*H],[O,A,K,_,N,G]=J,C=Math.max(1,N-A),L=[],v=(N1,d,y,h,W1,J1)=>{let s=N1*M[0]+d*M[2];if(s<0.12)return;for(let G1=0;G1<5;G1++)for(let[a,P1]of[[0,2],[0.3,1.2],[0.65,0.7]]){let b=(G1+0.5)/5,H1=Math.min(1.5,C*0.3);L.push([y+(W1-y)*b+N1*0.6,A+H1+(C-H1)*a*0.9,h+(J1-h)*b+d*0.6,s*P1])}};v(0,1,O,G,_,G),v(0,-1,O,K,_,K),v(1,0,_,K,_,G),v(-1,0,O,K,O,G);for(let N1=0;N1<3;N1++)for(let d=0;d<3;d++)L.push([O+(_-O)*(N1+0.5)/3,N+0.3,K+(G-K)*(d+0.5)/3,0.35]);if(Y)for(let N1 of[-3,0,3])for(let d of[1.2,3.5,Math.min(C,8)]){let y=Y[0]+M[2]*N1+M[0]*0.8,h=Y[1]-M[0]*N1+M[2]*0.8;L.push([y,A+d,h,3])}let{n:P,x0:E,z0:w,solid:S,crown:k,crownLow:F}=$,o=-1e4;for(let N1=0;N1<S.length;N1++){if(S[N1]>o)o=S[N1];if(k[N1]>o)o=k[N1]}let f=1.0499999999999998/Math.max(0.2,Math.hypot(M[0],M[2])),i=0,M1=0;for(let[N1,d,y,h]of L){let W1=0;for(let J1=f;;J1+=f){let s=N1+M[0]*J1,G1=d+M[1]*J1,a=y+M[2]*J1;if(G1>o)break;let P1=Math.floor((s-E)/1.5),b=Math.floor((a-w)/1.5);if(P1<0||b<0||P1>=P||b>=P)break;let H1=b*P+P1;if(G1<S[H1]+2){W1=1;break}if(I&&G1<k[H1]&&G1>F[H1]){if(W1+=0.3,W1>=1){W1=1;break}}}i+=W1*h,M1+=h}return M1?i/M1:0}var X0=35,Y0=20,c0=14,d0=24;function h6($,J,X,B,{turn:I=!0,maxPitch:Y=X0,turnLimit:W=45,trees:H=!0,entrance:M=null}={}){let O=I?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((_)=>Math.abs(_)<=W):[0],A=[B];for(let _=Math.ceil((B+1)/5)*5;_<=Y;_+=5)A.push(_);let K={azimuth:X,pitch:B,hidden:z3($,J,X,B,H,M),cost:0};if(K.cost=K.hidden,K.hidden<0.08)return K;for(let _ of O)for(let N of A){if(!_&&N===B)continue;let G=z3($,J,X+_,N,H,M),C=G+0.0045*Math.abs(_)+0.006*(N-B);if(C<K.cost)K={azimuth:X+_,pitch:N,hidden:G,cost:C}}return K}function p6($,J,X,{entrance:B=null,aspect:I=1,free:Y=1,shift:W=0,low:H=0.22,extent:M=0,least:O=22,wall:A=0,roof:K=1,over:_=K}={}){let N=J*Math.PI/180,G=X*Math.PI/180,C=Math.sin(N),L=Math.cos(N),v=Math.cos(N),P=-Math.sin(N),E=($[0]+$[3])/2,w=($[2]+$[5])/2,S=($[3]-$[0])/2,k=($[5]-$[2])/2,F=E,o=w;if(B)[F,o]=B;else if(Math.max(S,k)>10.5){let v1=0.92*Math.min(Math.abs(C)>0.001?S/Math.abs(C):1e9,Math.abs(L)>0.001?k/Math.abs(L):1e9);F=E+C*v1,o=w+L*v1}let f=0,i=0,M1=0;for(let v1 of[$[0],$[3]])for(let I1 of[$[2],$[5]])for(let Z2 of[$[1],$[4]]){let t1=v1-F,x1=I1-o,t=t1*v+x1*P;f=Math.min(f,t),i=Math.max(i,t),M1=Math.max(M1,-(t1*C+x1*L)*Math.sin(G)+(Z2-$[1])*Math.cos(G))}let d=1.08*Math.min(i-f,B?90:1e9)/Math.max(I,0.8),y=M1/((0.47+H)*Y),h=M||Math.max(O,d,Math.min(y,1.5*Math.max(d,40)*Math.max(1,0.75/Y))),W1=(A||$[4]-$[1])*Math.cos(G),J1=Math.max(0,M1-W1),s=W-H*Y,G1=(v1)=>Math.max(0,(0.5-s)*v1-W1)/v1,P1=[((v1)=>Math.min(J1/v1,G1(v1)))(h),G1(h)];if(P1[0]>_){if(h=Math.max(O,Math.min(h,W1/Math.max(0.05,0.5-s-K))),G1(h)>K)s=Math.min(W+0.08,0.5-K-W1/h)}let b=h*I,H1=Math.max(-b/6,Math.min(b/6,(f+i)/2)),g1=-s*h/Math.max(0.2,Math.sin(G));return{target:[F-C*g1+v*H1,$[1],o-L*g1+P*H1],extent:h,entrance:[F,o],width:i-f,roof:[...P1,G1(h)]}}import*as c2 from"three";function m6([$,J,X,B,I,Y],W){let H=-B,M=X,O=W($,J),A=I/2,K=Math.max(2,Math.round(I/3.6)),_=[];for(let N=0;N<=K;N++){let G=-A+0.15+(I-0.3)*N/K;for(let C of[-1,1]){let L=C*(Y/2-0.25),v=$+X*G+H*L,P=J+B*G+M*L;_.push([v,Math.min(O,W(v,P)-0.03),P,G,L])}}return _}var c6={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},k3=48,N3=0.9,Q0=1.12,U4=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],d6=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],G4=[0.25,0.2,0.06,0.24,0.28,0.1],l0={...R1,bikeExtras:{value:1},bikeScale:{value:0.05}},D4=`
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
}`,I4=`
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
}`;function _4(){let $=[],J=[],X=[],B=[];function I(N,G,C,L,v,P,E){let w=[N,G,C,L];for(let S of[0,1,2,0,2,3])$.push(...w[S]),J.push(...v),B.push(P),X.push(...E?E[S]:[0,0])}I([-N3,0,0],[N3,0,0],[N3,Q0,0],[-N3,Q0,0],[0,0,1],0,[[-N3,0],[N3,0],[N3,Q0],[-N3,Q0]]);let Y=0.31,W=1.01;I([Y-0.02,W,-0.28],[Y+0.02,W,-0.28],[Y+0.02,W,0.28],[Y-0.02,W,0.28],[0,1,0],1),I([Y+0.02,W-0.025,-0.28],[Y+0.02,W-0.025,0.28],[Y+0.02,W+0.005,0.28],[Y+0.02,W+0.005,-0.28],[1,0,0],1),I([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let H=0.47,M=0.79,O=0.8,A=0.99,K=0.17;I([H,O,-K],[M,O,-K],[M,A,-K],[H,A,-K],[0,0,-1],3),I([M,O,K],[H,O,K],[H,A,K],[M,A,K],[0,0,1],3),I([M,O,-K],[M,O,K],[M,A,K],[M,A,-K],[1,0,0],3),I([H,O,K],[H,O,-K],[H,A,-K],[H,A,K],[-1,0,0],3),I([H,O,-K],[H,O,K],[M,O,K],[M,O,-K],[0,1,0],3);let _=new c2.InstancedBufferGeometry;return _.setAttribute("position",new c2.Float32BufferAttribute($,3)),_.setAttribute("normal",new c2.Float32BufferAttribute(J,3)),_.setAttribute("uv",new c2.Float32BufferAttribute(X,2)),_.setAttribute("part",new c2.Float32BufferAttribute(B,1)),_}function O4($,J){let X=[],B=[],I=[],Y=[0.3,0.72,0.74],W=[0.17,0.55,0.47];for(let[M,O,A,K,_,N]of $){let G=-K,C=A,L=J(M,O),E=(N1,d,y)=>[M+A*N1+G*d,L+y,O+K*N1+C*d],w=(N1)=>2.3+0.55*Math.cos(Math.PI*N1/N),S=(N1,d,y,h)=>{let W1=[d[0]-N1[0],d[1]-N1[1],d[2]-N1[2]],J1=[y[0]-N1[0],y[1]-N1[1],y[2]-N1[2]],s=[W1[1]*J1[2]-W1[2]*J1[1],W1[2]*J1[0]-W1[0]*J1[2],W1[0]*J1[1]-W1[1]*J1[0]],G1=Math.hypot(...s)||1;if(s[1]<0)s.forEach((a,P1)=>s[P1]=-s[P1]);for(let a of[N1,d,y])X.push(...a),B.push(...h),I.push(s[0]/G1,s[1]/G1,s[2]/G1)},k=(N1,d,y,h,W1)=>{S(N1,d,y,W1),S(N1,y,h,W1)},F=_/2,o=6,f=[...Array(7)].map((N1,d)=>-N/2+N*d/6);for(let N1=0;N1<6;N1++){let[d,y]=[f[N1],f[N1+1]];k(E(-F,d,w(d)),E(F,d,w(d)),E(F,y,w(y)),E(-F,y,w(y)),Y)}let i=Math.max(2,Math.round(_/3.6)),M1=m6([M,O,A,K,_,N],J);for(let N1=0;N1<=i;N1++){let d=-F+0.15+(_-0.3)*N1/i;for(let y of[0,1]){let[,h,,,W1]=M1[2*N1+y],J1=h-L;k(E(d-0.045,W1,J1),E(d+0.045,W1,J1),E(d+0.045,W1,w(W1)),E(d-0.045,W1,w(W1)),W),k(E(d,W1-0.045,J1),E(d,W1+0.045,J1),E(d,W1+0.045,w(W1)),E(d,W1-0.045,w(W1)),W)}for(let y=0;y<6;y++){let[h,W1]=[f[y],f[y+1]];k(E(d-0.04,h,w(h)-0.12),E(d+0.04,h,w(h)-0.12),E(d+0.04,W1,w(W1)-0.12),E(d-0.04,W1,w(W1)-0.12),W)}}for(let N1 of[-1,1]){let d=N1*(N/2-0.25);k(E(-F,d,w(d)-0.2),E(F,d,w(d)-0.2),E(F,d,w(d)-0.02),E(-F,d,w(d)-0.02),W)}}let H=new c2.BufferGeometry;return H.setAttribute("position",new c2.Float32BufferAttribute(X,3)),H.setAttribute("color",new c2.Float32BufferAttribute(B,3)),H.setAttribute("normal",new c2.Float32BufferAttribute(I,3)),H.computeBoundingSphere(),H}var A4=()=>new c2.ShaderMaterial({uniforms:R1,vertexColors:!0,side:c2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${K8}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function H0($){let J=Math.sin($*12.9898)*43758.5453;return J-Math.floor(J)}function l6($,J,X,B){let I=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",Y=new c2.Group;Y.name="street-life",$.add(Y);let W=null,H=!1,M=null,O=null,A=null,K=null,_=!1,N=null,G="",C=()=>I?null:c6[r2.tier];function L(){if(H||W||!C())return;H=!0,fetch("art/environment/street-life.json").then((S)=>{if(!S.ok)throw Error("street-life");return S.json()}).then((S)=>{if(W=S,v(),N)w(...N)}).catch((S)=>{H=!1,console.warn("Street life",S)})}function v(){let S=[],k=[],F=[],o=[],f=[];for(let[y,h,W1,J1,s,G1,a,P1,b]of W.rows){let H1=G4[G1]??0.25;for(let g1=0;g1<s;g1++){let v1=H0(P1*31.7+g1*7.13+y*0.01);if(v1>a)continue;let I1=H0(v1*91.3+g1),Z2=H0(I1*57.1+P1),t1=y+W1*g1*W.pitch+(Z2-0.5)*0.08,x1=h+J1*g1*W.pitch,t=b+(I1-0.5)*0.32+(Z2<0.08?Math.PI:0),h1=(I1-0.5)*0.24,j1=t1+Math.cos(b)*h1,V1=x1+Math.sin(b)*h1;S.push(j1),k.push(V1),F.push(X(j1,V1)),o.push(t);let U1=H0(P1*3.1+Math.floor(g1/6)*17.7),M2=U1<H1,Y2=M2?U4[Math.floor(U1/H1*3)%3]:d6[Math.floor(I1*d6.length*0.999)];f.push(Math.round(Y2[0]*255),Math.round(Y2[1]*255),Math.round(Y2[2]*255),M2||I1>0.62?255:0)}}M={px:Float32Array.from(S),pz:Float32Array.from(k),py:Float32Array.from(F),yaw:Float32Array.from(o),colour:Uint8Array.from(f),count:S.length},O=new Map;for(let y=0;y<M.count;y++){let h=Math.floor(M.px[y]/k3)+","+Math.floor(M.pz[y]/k3);if(!O.has(h))O.set(h,[]);O.get(h).push(y)}let i=_4(),M1=c6.high.count,N1=new c2.InstancedBufferAttribute(new Float32Array(M1*4),4),d=new c2.InstancedBufferAttribute(new Uint8Array(M1*4),4,!0);if(N1.setUsage(c2.DynamicDrawUsage),d.setUsage(c2.DynamicDrawUsage),i.setAttribute("iPose",N1),i.setAttribute("iColor",d),i.instanceCount=0,A=new c2.Mesh(i,new c2.ShaderMaterial({uniforms:l0,vertexShader:D4,fragmentShader:I4,side:c2.DoubleSide})),A.frustumCulled=!1,A.visible=!1,Y.add(A),W.sheds.length)K=new c2.Mesh(O4(W.sheds,X),A4()),K.layers.enable(2),Y.add(K);E()}function P(S){if(!W||_===S)return;_=S;for(let k of W.hide)for(let F of J)if(F.architecture?.replace(k,S))break}function E(){let S=C();if(K)K.visible=!!S;if(P(!!S),!S&&A)A.visible=!1;G="",B()}function w(S,k){N=[S.clone(),k];let F=C();if(!F){if(A?.visible)A.visible=!1,B();return}if(!W){L();return}let o=k/Math.max(320,innerHeight);if(l0.bikeScale.value=o,k>F.span||o>0.12){if(A.visible)A.visible=!1,B();return}l0.bikeExtras.value=F.extras&&k<260?1:0;let f=k*1.35+20,i=f*0.2,M1=[Math.round(S.x/i),Math.round(S.z/i),Math.round(Math.log2(k)*4),F.count].join("/");if(M1===G){if(!A.visible)A.visible=!0,B();return}G=M1;let N1=[],d=Math.floor((S.x-f)/k3),y=Math.floor((S.x+f)/k3),h=Math.floor((S.z-f)/k3),W1=Math.floor((S.z+f)/k3);for(let P1=d;P1<=y;P1++)for(let b=h;b<=W1;b++){let H1=O.get(P1+","+b);if(!H1)continue;for(let g1 of H1){let v1=Math.hypot(M.px[g1]-S.x,M.pz[g1]-S.z);if(v1<f)N1.push(v1,g1)}}let J1=[];for(let P1=0;P1<N1.length;P1+=2)J1.push(P1);if(J1.length>F.count)J1=J1.sort((P1,b)=>N1[P1]-N1[b]).slice(0,F.count);let s=A.geometry,G1=s.attributes.iPose,a=s.attributes.iColor;J1.forEach((P1,b)=>{let H1=N1[P1+1];G1.array.set([M.px[H1],M.py[H1],M.pz[H1],M.yaw[H1]],b*4),a.array.set(M.colour.subarray(H1*4,H1*4+4),b*4)}),s.instanceCount=J1.length,G1.clearUpdateRanges(),a.clearUpdateRanges(),G1.addUpdateRange(0,J1.length*4),a.addUpdateRange(0,J1.length*4),G1.needsUpdate=a.needsUpdate=!0,A.visible=J1.length>0,B()}return N8(()=>{if(W)E();else L();if(N)w(...N)}),L(),{group:Y,update:w,stats:()=>({loaded:!!W,bikes:M?.count||0,shown:A?.visible?A.geometry.instanceCount:0,sheds:W?.sheds.length||0})}}async function XJ($,J,X,B){let I=()=>$.isConnected,Y=(Z)=>$.querySelector("#"+Z),W=Y("orbit-status"),H=Y("view"),M=Y("view")?.querySelector(".sky-wash"),O=Y("orbit-canvas"),A=Y("place"),K=G2.MathUtils.clamp,_=G2.MathUtils.degToRad,N=G2.MathUtils.radToDeg,G={clientWidth:0,clientHeight:0};function C(){G.clientWidth=H.clientWidth,G.clientHeight=H.clientHeight}C();let L=new URLSearchParams(location.search).get("pixel")==="1",v=window.CAMPUS,P=new Map([...window.PKU_BUILDINGS,...v.landscapes,...v.places].map((Z)=>[Z.id,Z])),E=new G2.Raycaster,w=new G2.Vector2,S,k=()=>sessionStorage;function F(){let Z=document.createElement("canvas").getContext("webgl2");return Z?.getExtension("WEBGL_lose_context")?.loseContext(),Boolean(Z)}function o(Z){X?.(!1,Z)}let f=(Z)=>C8(Z,{tries:2,onRetry:(R,l)=>console.warn("Retrying map data",l,R?.message||R)}),i=p2("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:G8}),M1=[p0("art/3d/",i),f(()=>L0()),p2("data/heritage-trees.json",{fetcher:G8}),p2("data/map-names.json",{fetcher:G8}),f(()=>L0("art/tsinghua/")),p0("art/tsinghua/",b3("catalog")),b3("places"),p2("art/environment/scene.json?v=20261203s",{fetcher:G8}),p2("art/environment/water-tiles.json",{fetcher:G8}),f(()=>X6())],N1=0,[d,y,h,W1,J1,s,G1,a,P1,b]=await Promise.all(M1.map((Z)=>Z.then((R)=>{return B?.(30+Math.round(36*++N1/M1.length),"正在载入地形与道路"),R})));Promise.all([d.geometry,s.geometry]).then(k5);let H1=d.catalog,g1=s.catalog,v1=(Z,R)=>Z>=y.info.bounds[0]&&R>=y.info.bounds[1]&&Z<=y.info.bounds[2]&&R<=y.info.bounds[3],I1={...y,info:{...y.info,labels:[...y.info.labels,...J1.info.labels]},height:(Z,R)=>v1(Z,R)?y.height(Z,R):J1.height(Z,R),set:(Z,R)=>{y.set(Z,R),J1.set(Z,R)}},Z2=new Set(g1.models.filter((Z)=>Z.outside).map((Z)=>Z.id));for(let Z of G1)if(!P.has(Z.id)&&!Z2.has(Z.id))P.set(Z.id,{...Z,campus:"thu"});for(let Z of W1){let R=P.get(Z.id);P.set(Z.id,{...R,...Z,name:Z.guide?Z.name:R?.name||Z.name,aliases:[...new Set([...Z.aliases||[],Z.name,R?.name].filter(Boolean))]})}e6(P),P.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let t1={...t6,...a6(H1)};H1.models=H1.models.filter((Z)=>!t1[Z.id]);for(let Z of Object.keys(t1))P.delete(Z);for(let[Z,R]of[[H1,y],[g1,J1]])for(let l of Z.models){let E1=Y5(l,R);l.origin[1]+=E1,l.bounds[1]+=E1,l.bounds[4]+=E1}try{S=await C8(()=>new G2.WebGLRenderer({canvas:O,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(Z){throw o0({store:k,probe:F,reload:()=>location.reload(),card(){},stopped:()=>!I()}),Object.assign(Error("WebGL initialization failed",{cause:Z}),{code:"graphics"})}i6(S.getContext());let x1=r6(k);if(r2.source!=="override"&&K3.indexOf(x1?.tier)>=0&&K3.indexOf(x1.tier)<K3.indexOf(r2.tier))h3(x1.tier,"recovery");let t=L&&new URLSearchParams(location.search).get("bake")==="1";if(t)for(let Z of K3)Object.assign(v2(Z),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(t)h3("high","override");S.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let h1=new G2.WebGLRenderTarget(1,1);v5((Z)=>{let R=S.getRenderTarget();S.setRenderTarget(h1);try{return S.compileAsync(Z,V1,j1)}finally{S.setRenderTarget(R)}});let j1=new G2.Scene;j1.background=new G2.Color(15197654);let V1=new G2.OrthographicCamera(-100,100,100,-100,0.1,1e4),U1=new S0(V1,O);function M2(Z){U1.mouseButtons.LEFT=Z?G2.MOUSE.ROTATE:G2.MOUSE.PAN,U1.mouseButtons.RIGHT=G2.MOUSE.ROTATE,Y("pan-mode").setAttribute("aria-pressed",String(!Z)),Y("rotate-mode").setAttribute("aria-pressed",String(Z));let R=L?"拖动平移":Z?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",l=L?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";H.setAttribute("aria-label",(L?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?l:R+"。滚轮缩放。")),$.querySelector(".hint").textContent=R+"　/　滚轮缩放　/　点击建筑定位"}Y("pan-mode").onclick=()=>M2(!1),Y("rotate-mode").onclick=()=>M2(!0),M2(!1),U1.minPolarAngle=_(25),U1.maxPolarAngle=_(70),U1.screenSpacePanning=!1,U1.enableDamping=!1,U1.rotateSpeed=0.65,U1.zoomSpeed=1.05,U1.zoomToCursor=!0;let Y2=new Map([...H1.models,...g1.models].map((Z)=>[Z.id,Z]));for(let Z of P.values()){let R=Z.members?.map((l)=>Y2.get(l)).filter(Boolean);if(R?.length)Z.bounds=[0,1,2].map((l)=>Math.min(...R.map((E1)=>E1.bounds[l]))).concat([3,4,5].map((l)=>Math.max(...R.map((E1)=>E1.bounds[l]))))}for(let Z of H1.models)if(!P.has(Z.id))P.set(Z.id,{id:Z.id,name:"未命名建筑 "+Z.id.split("/").pop(),district:"未命名建筑"});let I2=new Intl.Collator("zh-CN",{numeric:!0}),Q2=new Set(v.places.map((Z)=>Z.id)),e1=new Map;for(let Z of[...P.values()].sort((R,l)=>I2.compare(R.name,l.name))){let R=Q2.has(Z.id)?"校园地标":Z.district||"建筑";if(!e1.has(R)){let l=document.createElement("optgroup");l.label=R,e1.set(R,l)}e1.get(R).append(new Option(Z.name,Z.id))}if(e1.has("校园地标"))A.append(e1.get("校园地标"));for(let[Z,R]of e1)if(Z!=="校园地标")A.append(R);let K2=!1,e=null,D1=0,Z1=0,z1,J2,d1="",L2=!1,D2,s1,W2,x2,a2,Q,U=Y("place-card"),z=(Z,R)=>[39.992-R/111034.48,116.304+Z/85403.82];function Q1(Z){let R=P.get(Z),l=Y2.get(Z);if(l)return[l.origin[0],l.origin[2]];if(R?.bounds)return[(R.bounds[0]+R.bounds[3])/2,(R.bounds[2]+R.bounds[5])/2];if(R?.point)return R.point;let E1=T.anchor(R);return[E1.x,E1.z]}function m(Z){let R=P.get(Z);if(!R){U.hidden=!0;return}let l=R.campus==="thu"||(R.district||"").startsWith("清华")?"清华大学":"北京大学",E1=Q2.has(R.id)?"校园地标":R.district||"建筑";Y("place-kicker").textContent=E1.includes("清华")||E1.includes("北大")||E1==="校园地标"?E1+" · "+l:l+" · "+E1,Y("place-name").textContent=R.name;let S1=J7(R.name,R.aliases),b1=R.heightNote?"高度 "+R.heightNote:S1.length?"又称 "+S1.join(" · "):"",f1=Y("place-note");f1.textContent=b1,f1.hidden=!b1;let[g2,b2]=z(...Q1(Z));U.dataset.coords=g2.toFixed(5)+", "+b2.toFixed(5);let j2=Y("place-copy");j2.lastChild.textContent="复制坐标",j2.title=U.dataset.coords,U.hidden=!1}function u(Z){if(Z===d1&&U.hidden===!Z)return;if(d1=Z,A.value=Z,m(Z),Z)m1(Z)}function K1(){try{let Z=JSON.parse(localStorage.getItem("campus-recent-places-v1")||"[]");return Array.isArray(Z)?Z.filter((R)=>typeof R==="string"):[]}catch{return[]}}function m1(Z){try{localStorage.setItem("campus-recent-places-v1",JSON.stringify([Z,...K1().filter((R)=>R!==Z)].slice(0,5)))}catch{}}Y("place-close").onclick=()=>{u(""),b8(),U2(),clearTimeout(J2),J2=setTimeout(J8,100)},Y("place-locate").onclick=()=>{if(d1)q1(d1)},Y("place-sun").onclick=()=>{let Z=Y("env-button");if(Z.getAttribute("aria-expanded")!=="true")Z.click()},Y("place-copy").onclick=async()=>{let Z=Y("place-copy"),R=Z.lastChild;try{await navigator.clipboard.writeText(U.dataset.coords),R.textContent="已复制"}catch{R.textContent=U.dataset.coords}clearTimeout(Z._reset),Z._reset=setTimeout(()=>{R.textContent="复制坐标"},1800)},new ResizeObserver(()=>{$.style.setProperty("--place-card-h",(U.hidden?0:U.offsetHeight)+"px")}).observe(U);let a1=new G2.Group;j1.add(a1);let p1=D5(S),i1=u0(j1,[...y.info.trees,...J1.info.trees,...a.extraTrees||[],...a.streetTrees||[],...a.avenueTrees||[]],U2,I1.height,a.forms,()=>p.invalidate(),r2.tier==="low"?new Set(a.streetTrees||[]):new Set,a.hedges||[]),p=o5(j1,S,i1,a,I1.height,U2,()=>{clearTimeout(J2),J2=setTimeout(J8,180)},Y,I),V={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(Z)=>x2?.top(Z)},T=Q6(P,Y2,Q2,I1,q1,Y("pins"),O,[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")]),j=()=>200/V1.zoom,g=B5(S,P1,U2),n=()=>[...Y("map-layers").querySelectorAll("select,input[type=checkbox]")].sort((Z,R)=>(Z.type==="checkbox")-(R.type==="checkbox")),_1=()=>n().map((Z)=>Z.type==="checkbox"?Z.checked:Z.value);function k1(Z){n().forEach((R,l)=>{let E1=Z?.[l];if(R.type==="checkbox"){if(typeof E1==="boolean"&&R.checked!==E1)R.checked=E1,R.dispatchEvent(new Event("change",{bubbles:!0}))}else if(typeof E1==="string"&&R.value!==E1)[...R.parentElement.querySelectorAll("[data-value]")].find((S1)=>S1.dataset.value===E1)?.click()})}let X1=!1;async function r(){if(X1)return;X1=!0,J8(),await o0({store:k,state:{tier:r2.tier,layers:_1(),cut:e},probe:F,reload:()=>location.reload(),card:()=>o("graphics"),stopped:()=>!F1.lost||!I()||document.hidden}),X1=!1}let F1=s6({watching:()=>I()&&!document.hidden,onLost(){if(delete O.dataset.ready,cancelAnimationFrame(D1),D1=0,g.stop(),r2.source!=="override"){let Z=K3.indexOf(r2.tier);if(Z>0)h3(K3[Z-1],"recovery")}o("context")},onRestored(){delete O.dataset.ready,_2.clear(),O1=null,p1.invalidate(),p.invalidate(),U2()},onGiveUp:r});if(t)window.__bake={look:(Z,R,l)=>e2(new G2.Vector3(Z,0,R),45,30,l),ready:()=>L2&&Boolean(O.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:S,scene:j1,camera:V1,controls:U1,env:p,frames:p1,drawScene:(Z)=>C1(Z),render:()=>F2(),motion:(Z)=>{n2=Z}};for(let Z of["input","change"])$.addEventListener(Z,()=>p1.invalidate(),!0);function C1(Z){let R=j(),l=R>900,{farDetail:E1}=v2(),S1=l&&(E1===0||R>1500&&E1<2),b1=!S1?1:E1===0&&R>1500?4:2;y.merge(l,b1),J1.merge(l,b1),i1.coarse(S1),W2?.setWide(l),Q?.setWide(l),D2?.setWide(l),s1?.setWide(l),p.focus(U1.target,V1);let f1=R>=350;if(f1)D2?.shadowPass(!0),s1?.shadowPass(!0);try{p.renderShadow(p1.damageDraw)}finally{if(f1)D2?.shadowPass(!1),s1?.shadowPass(!1)}S.render(j1,Z)}function w1(){if(L2&&K2&&I()&&!D1)Z1=performance.now(),D1=requestAnimationFrame(F2)}let u1=0,O1=null,A1=null,X2=0,R2=0,A2=[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")],l1=new Uint8Array(4096),_2=new Map,B2=0;function q2(){let Z=S.getContext();if(!Z||S.getRenderTarget()||O1||typeof Z.fenceSync!=="function"||Z.isContextLost())return;if(B3()){if(!B2)B2=setTimeout(function b1(){if(B2=B3()?setTimeout(b1,1000):0,!B2)w1()},1000);return}if(A1!==Z)A1=Z,_2.clear();let R=O.getBoundingClientRect(),l=S.getPixelRatio(),E1=[];try{for(let b1 of A2){let f1=b1.getBoundingClientRect();if(!f1.width||f1.bottom<R.top||f1.top>R.bottom||f1.right<R.left||f1.left>R.right)continue;let g2=Math.min(32,Math.max(1,Math.round(f1.width*l))),b2=Math.min(32,Math.max(1,Math.round(f1.height*l))),j2=Math.round((f1.left-R.left+f1.width/2)*l-g2/2),z2=Math.round((R.bottom-f1.bottom+f1.height/2)*l-b2/2),C2=_2.get(b1);if(!C2)C2=Z.createBuffer(),_2.set(b1,C2),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,C2),Z.bufferData(Z.PIXEL_PACK_BUFFER,l1.byteLength,Z.STREAM_READ);else Z.bindBuffer(Z.PIXEL_PACK_BUFFER,C2);Z.readPixels(Math.max(0,j2),Math.max(0,z2),g2,b2,Z.RGBA,Z.UNSIGNED_BYTE,0),E1.push({surface:b1,buffer:C2,w:g2,h:b2})}}catch{return}finally{Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null)}if(!E1.length)return;let S1=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);Z.flush(),O1={gl:Z,sync:S1,jobs:E1,at:performance.now()},setTimeout($2,40)}function $2(){if(!O1)return;let{gl:Z,sync:R,jobs:l,at:E1}=O1,S1=performance.now();if(Z.isContextLost()||Z!==S.getContext()){O1=null;return}if(Z.getSyncParameter(R,Z.SYNC_STATUS)!==Z.SIGNALED){if(S1-E1>_5)X2=S1+8000,D0(8000);setTimeout($2,100);return}if((S1<X2||B3())&&S1-R2<500){setTimeout($2,250);return}Z.deleteSync(R),O1=null;let b1=performance.now();try{for(let{surface:f1,buffer:g2,w:b2,h:j2}of l){Z.bindBuffer(Z.PIXEL_PACK_BUFFER,g2),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,l1,0,b2*j2*4);let z2=0,C2=0,M8=0;for(let j8=0;j8<b2*j2*4;j8+=16){let Q8=(l1[j8]*0.299+l1[j8+1]*0.587+l1[j8+2]*0.114)/255;z2+=Q8,C2+=Q8*Q8,M8++}let $8=z2/M8,Y8=Math.sqrt(Math.max(0,C2/M8-$8*$8)),L8=$8<0.64&&($8>0.1||Y8>0.06);if(window.__orbit)(window.__orbit.chrome??={})[f1.className.split(" ")[0]]={mean:+$8.toFixed(3),sd:+Y8.toFixed(3),dense:L8};if(f1.dataset.backdrop==="dense"!==L8)if(L8)f1.dataset.backdrop="dense";else delete f1.dataset.backdrop}}catch{}finally{Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null)}if(performance.now()-b1>50)X2=performance.now()+8000,D0(8000)}function U2(){p1.invalidate(),w1()}U2.damage=(Z)=>{p1.damage(Z),w1()};function F2(){if(D1)L5(performance.now()-Z1);if(D1=0,!I())return;if(!F1.canDraw(S.getContext()))return;let Z=y.thematic,R=v2(),l=L2&&!t&&r2.tier!=="low"&&Z.envPhysical.value&&Z.water.value&&Z.envIce.value<0.5&&j()<850&&g.eligible(V1)?1-G2.MathUtils.smoothstep(j(),600,850):0,E1=p1.capture(V1,(j2)=>{I1.set("waterMask",!0),R1.envHeightMask.value=1;try{C1(j2)}finally{I1.set("waterMask",!1),R1.envHeightMask.value=0}},1,R.msaa,l>0?g.reach(V1):0,!t&&r2.tier!=="low"),S1=performance.now();if(R2=S1,clearTimeout(d2),p1.scissored&&!t)d2=setTimeout(()=>{if(!n2&&!D1&&I()&&p1.fill())w1()},400);if(g.present(V1,E1,l),V.center=U1.target,T.render(V1,H,j(),d1,V),!n2&&S1-u1>280)u1=S1,q2();if(!O.dataset.ready)O.dataset.ready="true",W.textContent="",X?.(!0),w5();if(V.coordinates){let{x:j2,z:z2}=U1.target,[C2,M8,$8,Y8]=J1.info.bounds,L8=j2>=C2&&j2<=$8&&z2>=M8&&z2<=Y8;Y("ground-readout").textContent=(116.304+j2/85403.82).toFixed(5)+"° E　"+(39.992-z2/111034.48).toFixed(5)+"° N"+(L8?"　地形约 "+(I1.height(j2,z2)+I1.info.datum).toFixed(1)+" m":"")}let b1=N(U1.getAzimuthalAngle()),f1=90-N(U1.getPolarAngle()),g2=N(Math.atan2(Math.sin(_(b1)),Math.sin(_(f1))*Math.cos(_(b1))));Y("north").style.transform="rotate("+g2+"deg)";{let j2=Y("angle"),z2=Math.round(f1)+"°";if(j2.value!==z2)j2.value=z2,j2.setAttribute("aria-label","俯角 "+z2),j2.title="俯角 "+z2+"（视线与地面的夹角）"}let b2=L?"":(0.12+0.88*G2.MathUtils.smoothstep(j(),220,1500)).toFixed(2);if(M&&M.style.opacity!==b2)M.style.opacity=b2;O.dataset.azimuth=b1.toFixed(2),O.dataset.pitch=f1.toFixed(2),O.dataset.span=j().toFixed(2)}let n2=!1,W8,w2=0,d2=0;function h2(){if(!L2||!K2||!I()||z1)return;z1=setTimeout(()=>{if(z1=0,!I())return;V1.updateMatrixWorld();let Z=j()/Math.max(1,G.clientHeight),R=(G.clientWidth+G.clientHeight)*Z;for(let l of[y,J1])l.detail(Z,U1.target,R);W2?.detail(Z),D2?.update(V1,G,j(),d1),s1?.update(V1,G,j(),d1),x2?.update(V1,G,j()),i1.update(U1.target,j(),{azimuth:U1.getAzimuthalAngle(),pitch:Math.PI/2-U1.getPolarAngle(),aspect:V1.right/V1.top}),a2?.update(U1.target,j())},n2?150:85)}function J8(){if(!I())return;let Z=new URLSearchParams;if(p.write(Z),d1)Z.set("place",d1);if(r2.source==="override")Z.set("quality",r2.tier);Z.set("at",[U1.target.x,U1.target.y,U1.target.z].map((l)=>l.toFixed(1)).join(",")),Z.set("orbit",[N(U1.getAzimuthalAngle()),90-N(U1.getPolarAngle()),j()].map((l)=>l.toFixed(1)).join(",")),history.replaceState(null,"","#"+Z),J?.();let R=Y("pixel-link");if(R.setAttribute("data-camera-link",""),R.href="index.html?pixel=1#"+Z,Y("atlas-link").href="pixel.html#"+Z,L)$.querySelector("nav [data-resume=orbit]").href="index.html#"+Z}function b8(){if(e)e=null,i1.cut(null)}function y8(){if(e&&(d1!==e.id||j()>320||Math.hypot(U1.target.x-e.tx,U1.target.z-e.tz)>45))b8();G5(V1,U1,J1.info.bounds),w1(),h2(),clearTimeout(J2),J2=setTimeout(J8,220)}U1.addEventListener("change",y8);function e2(Z,R,l,E1,S1=20){U1.maxPolarAngle=_(90-S1);let b1=_(L?45:R),f1=_(L?30:K(l,S1,65)),g2=3600;U1.target.copy(Z),V1.position.set(Z.x+g2*Math.sin(b1)*Math.cos(f1),Z.y+g2*Math.sin(f1),Z.z+g2*Math.cos(b1)*Math.cos(f1)),V1.zoom=K(200/E1,U1.minZoom,U1.maxZoom),V1.updateProjectionMatrix(),U1.update(),y8()}let c8=new G2.Vector2;function u8(){if(!I())return;let{clientWidth:Z,clientHeight:R}=G,l=Z/R;V1.left=-100*l,V1.right=100*l,V1.top=100,V1.bottom=-100,U1.minZoom=200/Math.max(5700,6000/l),U1.maxZoom=50;let E1=v2(),S1=L?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,E1.maxDpr,Math.sqrt(E1.pixelBudget/(Z*R)));O.style.imageRendering=L?"pixelated":"auto";let b1=S.getSize(c8);if(S.getPixelRatio()!==S1||b1.x!==Z||b1.y!==R)S.setPixelRatio(S1),S.setSize(Z,R,!1);p1.invalidate(),V1.updateProjectionMatrix(),y8()}U1.addEventListener("start",()=>{if(clearTimeout(W8),n2)return;n2=!0,$.classList.add("manipulating"),x2?.motion(!0),p.motion(!0)}),U1.addEventListener("end",()=>{clearTimeout(W8),W8=setTimeout(()=>{if(n2=!1,$.classList.remove("manipulating"),x2?.motion(!1),p.motion(!1),!I())return;h2(),w1()},360)});let t8=null,$1=null,B1=null,D=()=>{return t8??=[...y.info.trees,...J1.info.trees,...a.extraTrees||[],...a.streetTrees||[],...a.avenueTrees||[]].map(([,Z,R,l])=>{let E1=I1.height(Z,R);return[Z,R,E1+8.3*l,E1+2.6*l,3.4*l]}),$1??=X3.flatMap((Z)=>Z.replaces.map((R)=>Y2.get(R)).filter(Boolean).map((R)=>({id:R.id,bounds:R.bounds}))),{boxes:$1,trees:t8}},q=null,x=null;function c(Z){if(q)return q[Z]||null;x??=p2("data/building-fronts.json").then((R)=>{if(q=R,B1&&d1===B1.id&&B1.view?.equals(V1.position)&&V1.zoom===B1.zoom)q1(B1.id)},()=>{q={}});return}function L1(Z,R,l){if(!R||H.clientWidth>=H.clientHeight)return{};if(Z)return Z.roof?{roof:Z.roof,over:0,...Z.near?{least:Z.near}:{}}:{};return l<=d0+1?{roof:0.25,over:0.2}:{}}function q1(Z){if(Z==="thu/avenue"){Z8("avenue");return}let R=P.get(Z),l=R?.bounds?R.members.map((Q8)=>Y2.get(Q8)).filter(Boolean):null,E1=Y2.get(Z)||(l?{bounds:R.bounds}:null);if(!R)return;u(Z),B1=null,b8();let S1=X3.find((Q8)=>Q8.place===Z&&Q8.at),b1,f1;if(E1)f1=E1.bounds,b1=l?new G2.Vector3((f1[0]+f1[3])/2,f1[1],(f1[2]+f1[5])/2):new G2.Vector3(...E1.origin);else if(S1){let[Q8,g8]=S1.at,o8=I1.height(Q8,g8),F8=S1.radius;b1=new G2.Vector3(Q8,o8+1,g8),f1=[Q8-F8*0.7,o8,g8-F8*0.7,Q8+F8*0.7,o8+Math.max(3,Math.min(10,F8*0.6)),g8+F8*0.7]}else b1=T.anchor(R),f1=[b1.x-3,b1.y-0.5,b1.z-3,b1.x+3,b1.y+3,b1.z+3];let g2=Math.max(0.95,H.clientWidth/H.clientHeight),b2=Math.hypot(f1[3]-f1[0],f1[5]-f1[2]),j2=f1[4]-f1[1],z2=Math.max(22,1.24*b2/g2,1.2*(b2*0.48+j2*0.85));if(!E1&&!S1)z2=Z==="relation/21716245"?320:135;let C2=x0(Z)||(l?.length?x0(l[0].id):null);if(C2?.phone&&H.clientWidth<H.clientHeight)C2={...C2,...C2.phone};let M8=!C2&&E1&&!l?c(Z):null,$8=C2?C2.azimuth:M8?M8[2]:E1||S1?0:N(U1.getAzimuthalAngle()),Y8=C2?C2.tilt:E1||S1?d0:Math.min(45,90-N(U1.getPolarAngle())),L8=C2?.look||C2?.front||(M8?M8.slice(0,2):null);if(C2)z2=Math.max(z2,30);if(C2?.extent)z2=C2.extent;let j8=b1;if((E1||S1)&&!L){let Q8=[D2?.surfaces(),s1?.surfaces()].filter(Boolean);B1=Q8.length<2||M8===void 0?{id:Z}:null;let g8=u6({meshes:Q8,...D()},(f1[0]+f1[3])/2,(f1[2]+f1[5])/2,Math.min(260,Math.max(90,z2*1.6)),new Set([Z,...(l||[]).map((n8)=>n8.id)])),o8=!!(C2||M8);if(!o8&&E1)$8=(f1[3]-f1[0]>=f1[5]-f1[2]?[0,180]:[-90,90]).map((h8)=>[h8,z3(g8,f1,h8,Y8,!1)+(h8===0||h8===-90?0:0.04)]).sort((h8,P3)=>h8[1]-P3[1])[0][0];let F8=C2?.tilt<Y0,J3=F8?{azimuth:$8,pitch:Math.max(c0,Y8)}:h6(g8,f1,$8,K(Y8,Y0,X0),{turn:!0,maxPitch:X0,turnLimit:C2?30:o8?45:90,trees:!o8,entrance:L8});if(Math.abs(J3.azimuth-$8)>20)L8=null;$8=J3.azimuth,Y8=J3.pitch;let z8=S2(),U8=p6(f1,$8,Y8,{entrance:L8,aspect:H.clientWidth/H.clientHeight,free:z8.free,shift:(z8.bottom-z8.top)/2/z8.height,extent:C2?.extent||0,least:C2?30:22,low:C2?.low,wall:C2?.wall,...L1(C2,E1&&!l,Y8)});if(window.__orbit)window.__orbit.focus={id:Z,azimuth:$8,pitch:Y8,...U8};z2=U8.extent,j8=new G2.Vector3(...U8.target);let E3=C2?.look?C2.front:U8.entrance;V.focusPin=C2?.front?{id:Z,pt:new G2.Vector3(E3[0],f1[4]+1.3,E3[1])}:null;let g3=z3(g8,f1,$8,Y8,!0,U8.entrance);if(F8||g3-z3(g8,f1,$8,Y8,!1,U8.entrance)>0.05){let n8=_($8);e={id:Z,x:U8.entrance[0],z:U8.entrance[1],dx:Math.sin(n8),dz:Math.cos(n8),r:F8?K(0.45*U8.extent*H.clientWidth/H.clientHeight,4,40):K(0.3*U8.width,4,14),tx:U8.target[0],tz:U8.target[2],...F8?{back:6}:{},length:K((F8?20:16)/Math.tan(_(Y8)),25,F8?80:60)},i1.cut(e)}}if(e2(j8,$8,Y8,z2,Math.min(Y0,Y8)),B1)B1.view=V1.position.clone(),B1.zoom=V1.zoom}let y1=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],O2=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],o1=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],N2=()=>H.clientWidth<H.clientHeight||H.clientHeight<600;function S2(){let Z=H.getBoundingClientRect(),R=0,l=0;for(let E1 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let S1=E1.getBoundingClientRect();if(!S1.height||S1.bottom<Z.top||S1.top>Z.bottom)continue;if((S1.top+S1.bottom)/2-Z.top<Z.height/2){if(!E1.matches(".location")||N2()&&S1.width>0.35*Z.width)R=Math.max(R,S1.bottom-Z.top)}else l=Math.max(l,Z.bottom-S1.top)}if(!U.hidden){let E1=U.getBoundingClientRect(),S1=parseFloat(getComputedStyle(U).translate.split(" ")[1])||0;if(E1.height&&E1.width>0.5*Z.width)l=Math.max(l,Z.bottom-(E1.top-S1)+10)}return{height:Z.height,top:R,bottom:l,free:K((Z.height-R-l)/Z.height,0.45,1)}}function E2(Z,{pitch:R,from:l,to:E1,prefer:S1,side:b1,cost:f1,depth:g2=1.06}){let b2=H.clientWidth/H.clientHeight,j2=_(R),z2=null,{height:C2,top:M8,bottom:$8,free:Y8}=S2();for(let J3=l;J3<=E1;J3+=5){let z8=_(J3),U8=[Math.sin(z8)*Math.cos(j2),Math.sin(j2),Math.cos(z8)*Math.cos(j2)],E3=[Math.cos(z8),-Math.sin(z8)],g3=[U8[1]*-Math.sin(z8),U8[2]*Math.cos(z8)-U8[0]*-Math.sin(z8),-U8[1]*Math.cos(z8)],n8=1/0,h8=-1/0,P3=1/0,m3=-1/0;for(let[J5,Z5]of Z){let K5=J5*E3[0]+Z5*E3[1],X5=J5*g3[0]+Z5*g3[2];n8=Math.min(n8,K5),h8=Math.max(h8,K5),P3=Math.min(P3,X5),m3=Math.max(m3,X5)}let e0=Math.max((m3-P3)*g2/Y8,(h8-n8)*b1/b2),$5=e0*(1+f1*Math.abs(J3-S1));if(!z2||$5<z2.cost)z2={a:J3,cost:$5,extent:e0,cx:(n8+h8)/2,cy:(P3+m3)/2,xs:E3,up:g3}}let{xs:L8,up:j8,cx:Q8}=z2,g8=z2.cy+(M8-$8)/2/C2*z2.extent,o8=L8[0]*j8[2]-L8[1]*j8[0],F8=new G2.Vector3((Q8*j8[2]-L8[1]*g8)/o8,0,(L8[0]*g8-Q8*j8[0])/o8);e2(F8,z2.a,R,z2.extent)}function P2(){if(u(""),N2()){E2([...O2,...o1],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let Z=H.clientWidth/H.clientHeight;E2(y1,{pitch:59,from:-40,to:50,prefer:10,side:Z<1?1.1:1.04,cost:Z<1?0.001:0.003})}function i2(){let Z=new URLSearchParams(location.hash.slice(1)),R=t1[Z.get("place")]||Z.get("place"),l=n6(location.hash);if(l)h3(l,"override"),r2.source="override";if(Z.get("detail")==="lean"||Z.get("detail")==="full")o6(Z.get("detail")==="lean");p.restore(Z);let E1=Z.get("at")?.split(",").map(Number),S1=Z.get("orbit")?.split(",").map(Number);if(E1?.length===3&&S1?.length===3&&[...E1,...S1].every(Number.isFinite)&&S1[2]>0){u(P.has(R)?R:""),e2(new G2.Vector3(K(E1[0],J1.info.bounds[0],J1.info.bounds[2]),K(E1[1],-10,100),K(E1[2],J1.info.bounds[1],J1.info.bounds[3])),S1[0],S1[1],S1[2],K(S1[1],c0,20));return}if(Z.get("view")==="avenue"){Z8("avenue");return}if(Z.get("view")==="thu"){Z8("thu");return}if(Z.get("view")==="pku"){Z8("pku");return}if(Z.get("view")==="all"){P2();return}if(P.has(R)){q1(R);return}P2()}function Z8(Z){if(u(""),Z==="all"){P2();return}if(Z==="avenue"){e2(new G2.Vector3(575,0,-950),0,64,Math.max(3470,850*H.clientHeight/H.clientWidth));return}if(N2()){let R=H.clientWidth<H.clientHeight;if(Z==="thu")E2(o1,{pitch:55,from:-25,to:25,prefer:10,side:R?0.92:1.06,cost:0.002});else E2(O2,{pitch:R?60:55,from:-10,to:40,prefer:20,side:R?0.8:1.1,cost:0.002});return}if(Z==="thu")e2(new G2.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*H.clientHeight/H.clientWidth));else e2(new G2.Vector3(-130,0,0),38,53,Math.max(1680,2540*H.clientHeight/H.clientWidth))}Y("campus-view").onchange=(Z)=>{Z8(Z.target.value),Z.target.value=""},y.onChange(U2),J1.onChange(U2),j1.add(y.mesh,J1.mesh);let m2=0;function A8(){if(m2++,B?.(m2===2?96:85,m2===2?"正在绘制首帧":"正在组装校园建筑"),m2===2){if(p.invalidate(),L2=!0,B1&&d1===B1.id&&B1.view?.equals(V1.position)&&V1.zoom===B1.zoom)q1(B1.id)}h2(),U2()}D2=m0(a1,d,U2,A8,o,y.thematic,"art/3d/",I,(Z)=>P.get(Z)?.name),s1=m0(a1,s,U2,A8,o,J1.thematic,"art/tsinghua/",I,(Z)=>P.get(Z)?.name);for(let[Z,R]of[[D2,H1],[s1,g1]])for(let l of R.models)if(l.outside)Z.replace(l.id,!0);if(x2=k6(a1,[{campus:"pku",models:H1.models,architecture:D2},{campus:"thu",models:g1.models,architecture:s1}],I1.height,U2,()=>p.recast()),a2=l6(j1,[{campus:"pku",architecture:D2},{campus:"thu",architecture:s1}],I1.height,U2),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:D2,thuArchitecture:s1,landmarks:x2,streetLife:a2,scene:j1,camera:V1,terrain:I1.height,catalogs:[H1,g1]};W2=Y6(j1,y,U2,I1.height,b,J1.thematic);let B8=f5();Q=b5(j1,J1,B8,U2),h5(W2.roads,I1.height,J1.info.bounds,J1,u5(),U2),Promise.allSettled([b.heavy,B8,i1.loaded]).then(z5);let d8,e8=new Promise((Z)=>{d8=Z});Promise.all([l3,e8]).then(()=>{let Z=[D2,s1].filter((R)=>R.inView(V1)).map((R)=>R.requestAppearance());return Promise.allSettled(Z)}).then(S5),B?.(74,"正在组装校园建筑");{let Z=new G2.WebGLRenderTarget(1,1);S.setRenderTarget(Z),S.compileAsync(j1,V1).catch(()=>{}).finally(()=>Z.dispose()),S.setRenderTarget(null)}let o2=Y("zone-legend"),n1=Y("zone-list"),f2=[[y,W2.data.districts],[J1,J1.info.districts]].flatMap(([Z,R])=>R.map((l,E1)=>{let S1=[1,3,5].map((f1)=>parseInt(l.color.slice(f1,f1+2),16)/255);Z.thematic.zoneColors.value[E1].set(...S1);let b1=document.createElement("button");return b1.type="button",b1.textContent=l.name,b1.style.setProperty("--zone",l.color),n1.append(b1),b1.setAttribute("aria-pressed","false"),b1.onclick=()=>{n1.querySelectorAll("button").forEach((C2)=>C2.setAttribute("aria-pressed",String(C2===b1))),y.set("activeZone",-1),J1.set("activeZone",-1),Z.set("activeZone",E1+1),u("");let[f1,g2,b2,j2]=l.bounds,z2=new G2.Vector3((f1+b2)/2,I1.height(...l.center),(g2+j2)/2);e2(z2,0,64,Math.max((b2-f1)*H.clientHeight/H.clientWidth,j2-g2)*1.28+35)},{name:l.name,pt:new G2.Vector3(l.center[0],I1.height(...l.center)+2,l.center[1])}}));function R8(){I1.set("activeZone",0),n1.querySelectorAll("button").forEach((Z)=>Z.setAttribute("aria-pressed","false")),P2()}Y("drive-arrows").onchange=(Z)=>{W2.guide.visible=Z.target.checked,Q.guide.visible=Z.target.checked,U2()},Y("zone-all").onclick=R8,Y("districts").onchange=(Z)=>{let R=Z.target.checked;if(o2.hidden=!R,I1.set("districtView",R),V.zones=R?f2:null,R)R8();_3(),U2()};let Y3=new G2.BufferGeometry,X8=[];for(let[Z,R]of h.points)X8.push(Z,I1.height(Z,R)+0.15,R);Y3.setAttribute("position",new G2.Float32BufferAttribute(X8,3));let S8=new G2.Points(Y3,new G2.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));S8.visible=!1,S8.renderOrder=3,j1.add(S8),new ResizeObserver(()=>{C(),u8()}).observe(H),N8(()=>{u8(),h2(),U2()});function v8(Z,R=0){e2(U1.target.clone(),N(U1.getAzimuthalAngle())+Z,90-N(U1.getPolarAngle())+R,j(),90-N(U1.maxPolarAngle))}function $3(Z){V1.zoom=K(V1.zoom*Z,U1.minZoom,U1.maxZoom),V1.updateProjectionMatrix(),U1.update(),y8()}A.onchange=()=>{let Z=A.value;if(Y("find-place").value)Y("find-place").value="",A3();Z?q1(Z):P2()},Y("fit").onclick=P2,Y("north").onclick=()=>v8(-N(U1.getAzimuthalAngle())),Y("plus").onclick=()=>$3(1.35),Y("minus").onclick=()=>$3(0.7407407407407407),Y("turn-left").onclick=()=>v8(-45),Y("turn-right").onclick=()=>v8(45);let l8=Y("map-layers"),I3=Y("layers-button"),V0;function w3(Z){if(i3(l8,I3,Z),!Z)return;let R=P.get(d1),l=Y("place-evidence");if(l.replaceChildren(),!R?.source)return;V0??=fetch("data/appearance-references.json").then((E1)=>{if(!E1.ok)throw Error(E1.status);return E1.json()}).catch(()=>{return V0=null,{}}),V0.then((E1)=>{let S1=E1[R.id];if(!S1||d1!==R.id||l8.hidden||!l.isConnected)return;let b1=document.createElement("p");if(b1.textContent=S1.note+" ",S1.url){let f1=document.createElement("a");f1.href=S1.url,f1.target="_blank",f1.rel="noreferrer",f1.textContent="复核资料",b1.append(f1)}l.querySelector("[data-appearance]")?.remove(),b1.dataset.appearance="",l.append(b1)}),l.append(document.createTextNode(R.name+(R.heightNote?" · "+R.heightNote:"")+"。"+(R.formNote||"")+" "));for(let[E1,S1]of[[R.source,"位置来源"],[R.guide,R.heightNote?"标高依据":"校方导览"],[R.formSource,"立面资料"]]){if(!E1||!/^https?:/.test(E1))continue;let b1=document.createElement("a");b1.href=E1,b1.target="_blank",b1.rel="noreferrer",b1.textContent=S1,l.append(b1," ")}}I3.onclick=()=>w3(I3.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(Z)=>{if(!l8.hidden&&!l8.contains(Z.target)&&!I3.contains(Z.target)&&!(n3()&&Z.target.closest("#orbit-canvas,#pins"))&&!Z.target.closest(".zoom,.orientation"))w3(!1)}),I3.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")w3(!1)}),l8.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")w3(!1),I3.focus()});function _3(){let Z=Number(Y("basemap").value),R=Z===0,l=R&&!V.contours;Y("terrain-note").hidden=!V.contours,V.flat=!l,p.physical(l&&!Y("districts").checked&&!l8.querySelector("[data-layer=canopyHeights]").checked&&!l8.querySelector("[data-layer=compareWater]").checked),I1.set("baseline",Z),a1.visible=l;let E1=l8.querySelector("[data-layer=roads]").checked;if(W2.roads.visible=R&&E1,Q.roads.visible=l&&E1,W2.sports.visible=R,Q.sports.visible=l,i1.group.visible=l&&Y("trees").checked,Y("trees").disabled=!l,Y("outline-control").hidden=R,Y("baseline-credit").hidden=R,Y("raster-credit").hidden=R,Y("raster-credit").textContent=Z===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",Z===3)Y("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(Z===1)Y("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(Z===2)Y("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";U2()}Y("source-photo").addEventListener("click",()=>{let{x:Z,z:R}=U1.target,l=Math.max(55,Math.min(650,j()*0.54)),E1=[116.304+(Z-l)/85403.82,39.992-(R+l)/111034.48,116.304+(Z+l)/85403.82,39.992-(R-l)/111034.48],S1=new URLSearchParams({bbox:E1.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});Y("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+S1}),Y("imagery-link").addEventListener("click",()=>{let{x:Z,z:R}=U1.target,l=new URL("https://www.arcgis.com/apps/mapviewer/index.html");l.search=new URLSearchParams({basemap:"satellite",center:[116.304+Z/85403.82,39.992-R/111034.48].map((E1)=>E1.toFixed(6)).join(","),level:"18"}),Y("imagery-link").href=l.href}),Y("basemap").onchange=_3,Y("outlines").onchange=(Z)=>{I1.set("outlines",Z.target.checked),U2()},Y("trees").onchange=_3,Y("name-density").onchange=(Z)=>{V.density=Z.target.value,U2()},Y("history-trees").onchange=(Z)=>{S8.visible=Z.target.checked,Y("history-legend").hidden=!S8.visible,U2()},Y("coordinates").onchange=(Z)=>{V.coordinates=Z.target.checked,Y("ground-readout").hidden=!Z.target.checked,Y("map-centre").hidden=!Z.target.checked,U2()},Y("laser-points").onchange=(Z)=>{V.laser=Z.target.checked,U2()};for(let Z of l8.querySelectorAll("[data-layer]"))Z.onchange=()=>{let R=Z.dataset.layer;if(I1.set(R,Z.checked),R==="roads")W2.roads.visible=Z.checked&&Number(Y("basemap").value)===0,Q.roads.visible=W2.roads.visible&&!V.contours;if(R==="contours")V.contours=Z.checked,Y("height-legend").hidden=!Z.checked,_3();if(R==="canopyHeights"||R==="compareWater")_3();if(R==="canopyHeights")Y("canopy-legend").hidden=!Z.checked;if(R==="compareWater")Y("water-legend").hidden=!Z.checked;U2()};Y("contour-step").onchange=(Z)=>{V.interval=Number(Z.target.value),I1.set("interval",V.interval),l8.querySelector("[data-layer=contours]").checked=!0,I1.set("contours",!0),V.contours=!0,Y("height-legend").hidden=!1,_3(),U2()};let P8=Y("find-place"),v3=[...A.options].filter((Z)=>Z.value),n0=new Map(v3.map((Z)=>[Z.value,Z])),Z7=(Z)=>!!X3.find((R)=>R.place===Z||R.replaces.includes(Z)||R.clip?.model===Z)||!!P.get(Z)?.members?.some((R)=>X3.some((l)=>l.replaces.includes(R))),K7=$7(v3.map((Z)=>P.get(Z.value)||{id:Z.value,name:Z.textContent}),{landmark:Z7,featured:(Z)=>Q2.has(Z.id)||!!Z.major,locate:(Z)=>{let R=Y2.get(Z.id),l=R?R.origin:T.anchor(Z);return R?[l[0],l[2]]:[l.x,l.z]}}),X7=(Z,R,l)=>{let E1=!1;for(let S1=0,b1=Z.length-1;S1<Z.length;b1=S1++){let[f1,g2]=Z[S1],[b2,j2]=Z[b1];if(g2>l!==j2>l&&R<(b2-f1)*(l-g2)/(j2-g2)+f1)E1=!E1}return E1},Y7=()=>{let{x:Z,z:R}=U1.target;return{campus:X7(o1,Z,R)?"thu":"pku",at:[Z,R]}},i0={thu:"清华",pku:"北大"},O3=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),t2=Y("place-matches"),N0=new Map(v3.map((Z)=>[Z,Z.parentElement])),p3=!1;function s0(Z){if(!Z)return;if(P8.value="",t2.hidden=!0,A3(),q1(Z.value),P8.blur(),t2.contains(document.activeElement))H.focus({preventScroll:!0})}function A3(){let Z=P8.value.trim().toLowerCase(),R=Y7(),l=Z?K7(Z,R).map((S1)=>n0.get(S1.id)):v3,E1=Z?[]:K1().map((S1)=>n0.get(S1)).filter(Boolean);if(!t2.hidden)t2.hidden=!Z&&!E1.length;if((Z||E1.length)&&document.activeElement===P8){t2.replaceChildren();let S1=new Map;if(!Z)S1.set("最近",E1);for(let b1 of Z?l.slice(0,8):[]){let f1=P.get(b1.value)?.campus==="thu"?"thu":"pku",g2=N0.get(b1).label,b2=f1===R.campus||g2.includes(i0[f1])?g2:g2+" · "+i0[f1];if(!S1.has(b2))S1.set(b2,[]);S1.get(b2).push(b1)}for(let[b1,f1]of S1){let g2=document.createElement("div");g2.className="match-section",g2.setAttribute("role","presentation"),g2.textContent=b1,t2.append(g2);for(let b2 of f1){let j2=document.createElement("button");j2.type="button",j2.title=b2.textContent,j2.setAttribute("aria-label",b2.textContent+"，"+b1);let z2=document.createElement("i"),C2=document.createElement("span"),M8=document.createElement("b");z2.className="match-glyph",z2.setAttribute("aria-hidden","true"),z2.innerHTML=M5(b2.textContent,N0.get(b2).label),M8.textContent=b2.textContent,C2.append(M8),j2.append(z2,C2),j2.onclick=()=>s0(b2),t2.append(j2)}}if(Z&&!l.length){let b1=document.createElement("p");b1.textContent="没有匹配的地点",t2.append(b1)}if(!O3.matches){let b1=P8.closest(".location");t2.style.top=b1.offsetTop+b1.offsetHeight+8+"px",t2.style.left=b1.offsetLeft+"px",t2.style.width=Math.max(b1.offsetWidth,340)+"px"}t2.hidden=!1}if(!O3.matches||p3){if(Z||p3){for(let S1 of e1.values())S1.replaceChildren();for(let S1 of O3.matches?v3:l)N0.get(S1).append(S1)}p3=!!Z&&!O3.matches,A.options[0].textContent=Z&&!l.length?"没有匹配的地点":"浏览校园",A.value=p3?"":d1}return l[0]}function r0(){if(O3.matches&&document.activeElement===P8)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",r0),P8.onfocus=()=>{r0(),A3()},P8.oninput=A3,P8.onkeydown=(Z)=>{if(Z.isComposing)return;if(Z.key==="Enter")s0(A3()),Z.preventDefault();if(Z.key==="ArrowDown"&&!t2.hidden)Z.preventDefault(),t2.querySelector("button")?.focus();if(Z.key==="Escape")t2.hidden=!0,P8.blur()};let a0=(Z)=>{if(!t2.contains(Z.relatedTarget)&&Z.relatedTarget!==P8)t2.hidden=!0};P8.addEventListener("focusout",a0),t2.addEventListener("focusout",a0),t2.onkeydown=(Z)=>{if(Z.key==="Escape"){P8.focus(),t2.hidden=!0;return}if(Z.key==="ArrowDown"||Z.key==="ArrowUp"){Z.preventDefault();let R=[...t2.querySelectorAll("button")],l=R.indexOf(Z.target);(Z.key==="ArrowDown"?R[l+1]:R[l-1]||P8)?.focus()}},O3.addEventListener("change",()=>{t2.hidden=!0,A3()});let Q3=null;O.addEventListener("pointerdown",(Z)=>{Q3=Z.isPrimary&&Z.button===0&&!Z.shiftKey?[Z.clientX,Z.clientY]:null}),O.addEventListener("pointercancel",()=>Q3=null),O.addEventListener("pointermove",(Z)=>{if(Q3&&Math.hypot(Q3[0]-Z.clientX,Q3[1]-Z.clientY)>4)Q3=null});function t0(Z,R){if(!L2||!a1.visible)return;let l=O.getBoundingClientRect();w.set((Z-l.left)/l.width*2-1,1-(R-l.top)/l.height*2),E.setFromCamera(w,V1);let E1=[D2.pick(E),s1.pick(E),x2.pick(E)].filter(Boolean).sort((S1,b1)=>S1.distance-b1.distance)[0];if(E1)q1(E1.id)}O.addEventListener("pointerup",(Z)=>{if(Q3)t0(Z.clientX,Z.clientY);Q3=null});let Q7=V5(O,{read:()=>({x:U1.target.x,z:U1.target.z,heading:N(U1.getAzimuthalAngle()),pitch:90-N(U1.getPolarAngle()),span:j()}),apply:(Z)=>e2(new G2.Vector3(Z.x,U1.target.y,Z.z),Z.heading,Z.pitch,Z.span),limits:()=>({min:200/U1.maxZoom,max:200/U1.minZoom}),fixed:()=>L,start:()=>U1.dispatchEvent({type:"start"}),end:()=>U1.dispatchEvent({type:"end"}),pick:t0});if(window.addEventListener("keydown",(Z)=>{if(!I()||Z.target.closest?.("select,input,a,button")||Z.ctrlKey||Z.metaKey)return;switch(Z.key){case"ArrowLeft":v8(-10);break;case"ArrowRight":v8(10);break;case"ArrowUp":v8(0,5);break;case"ArrowDown":v8(0,-5);break;case"+":case"=":$3(1.25);break;case"-":$3(0.8);break;case"Home":P2();break;default:return}Z.preventDefault()}),O.addEventListener("webglcontextlost",(Z)=>{Z.preventDefault(),F1.lose()}),O.addEventListener("webglcontextrestored",()=>F1.restore()),document.addEventListener("visibilitychange",()=>{if(document.hidden)F1.sleep();else F1.wake()}),x1)k1(x1.layers);return{resume(Z){F1.wake();let R=new URLSearchParams(location.search).get("pixel")==="1",l=R&&new URLSearchParams(location.search).get("panel")==="weather"&&(!K2||Z);L=R,U1.enableRotate=!L,$.classList.toggle("fixed-projection",L),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",L);for(let b1 of $.querySelectorAll("nav a"))if(b1.dataset.resume===(L?"pixel":"orbit"))b1.setAttribute("aria-current","page");else b1.removeAttribute("aria-current");if(L)M2(!1);else M2(Y("rotate-mode").getAttribute("aria-pressed")==="true");if(Y("north").disabled=L,L)document.title="云上校园 · 等距模式";clearTimeout(w2),p.resume(),C(),u8();let S1=!K2;if(S1)e2(new G2.Vector3,40,34,320),K2=!0,Z=!0;if(Z)i2();if(S1&&x1?.cut?.id===d1)e=x1.cut,i1.cut(e);if(d8(),l&&Y("env-panel").hidden)Y("env-button").click();J8(),h2(),U2()},suspend(){if(Q7.cancel(),p.suspend(),clearTimeout(w2),w2=setTimeout(()=>p1.release(),1e4),g.release(),clearTimeout(W8),n2=!1,$.classList.remove("manipulating"),x2?.motion(!1),p.motion(!1),clearTimeout(J2),clearTimeout(z1),z1=0,cancelAnimationFrame(D1),D1=0,w3(!1),Y("env-button").getAttribute("aria-expanded")==="true")Y("env-button").click()},flush:J8}}export{XJ as mountOrbit};
