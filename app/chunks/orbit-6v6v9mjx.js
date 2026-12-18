import{a as a8,b as Z5,c as f6,d as y6,e as u6,f as h6,g as p6}from"./app-mnbkwz3q.js";import{la as i3,ma as L8,na as h2,oa as b6}from"./app-hfxnr8w7.js";import{pa as B0,qa as g5,ra as z3,sa as B3,ua as V3,va as N0}from"./app-3k7vrh9e.js";import{Ja as y3,Ka as A3,La as a2,Ma as y2,Na as v6,Oa as e3,Pa as H8,Qa as g6,Ra as x6,Ta as u3}from"./app-kmnrtnd8.js";import{oc as X1}from"./app-0339bg10.js";function i0($,J){let X=J.info.offsets[$.id]??J.height($.origin[0],$.origin[2]),[G,_,Y,V,H,U]=$.bounds;if((V-G)*(U-Y)<30&&H-_<8){let I=[0,0.5,1].flatMap((K)=>[0,0.5,1].map((M)=>J.height(G+(V-G)*K,Y+(U-Y)*M))),O=_+X-Math.max(...I);if(O>0.15)X-=O}return X}function s0($,J,X,G,_){let Y=X.heading*Math.PI/180,V=X.span/_,H=($-G/2)*V,U=(J-_/2)*V/Math.sin(X.pitch*Math.PI/180);return[H*Math.cos(Y)+U*Math.sin(Y),U*Math.cos(Y)-H*Math.sin(Y)]}function r0([$,J]){let X=J.x-$.x,G=J.y-$.y;return{x:($.x+J.x)/2,y:($.y+J.y)/2,distance:Math.max(1,Math.hypot(X,G)),angle:Math.atan2(G,X)}}function n6($,J,X){if(X)return"transform";let[G,_]=J.map((H,U)=>({x:H.x-$[U].x,y:H.y-$[U].y})),Y=Math.hypot(G.x+_.x,G.y+_.y)/2,V=Math.hypot(G.x-_.x,G.y-_.y)/2;if(Y>=5&&Y>V*1.4&&G.x*_.x+G.y*_.y>0)return"orbit";if(V>=5)return"transform";return null}function i6($,J,X,G,_,Y,V,H){let U={...$},I=J[0],O=X[0];if(X.length===2){if(I=r0(J),O=r0(X),G==="orbit")return U.heading-=(O.x-I.x)*0.3,U.pitch=Math.max(20,Math.min(65,$.pitch-(O.y-I.y)*0.22)),U;U.span=Math.min(H.max,Math.max(H.min,$.span*I.distance/O.distance));let W=O.angle-I.angle;if(!_)U.heading+=Math.atan2(Math.sin(W),Math.cos(W))*180/Math.PI}let K=s0(I.x,I.y,$,Y,V),M=s0(O.x,O.y,U,Y,V);return U.x+=K[0]-M[0],U.z+=K[1]-M[1],U}function a0($,{read:J,apply:X,limits:G,fixed:_,start:Y,end:V,pick:H}){let U=new Map,I=[],O=[],K=null,M=null,W=0,D=()=>Array.from(U.values());function q(){if(cancelAnimationFrame(W),W=0,!U.size||U.size>2)return;let k=D();if(k.every((C,a)=>C.x===I[a].x&&C.y===I[a].y))return;if(k.length===2){let C=n6(O,k,_());if(C)K=C,O=k;if(!K)return}if(k.length===1&&M)return;X(i6(J(),I,k,K,_(),$.clientWidth,$.clientHeight,G())),I=k}function L(){I=D(),O=I,K=null}function T(k){let C=$.getBoundingClientRect();return{x:k.clientX-C.left,y:k.clientY-C.top}}function F(k){if(k.pointerType!=="touch")return;k.stopImmediatePropagation(),q();let C=T(k);if(M=U.size===0?C:null,!U.size)Y();U.set(k.pointerId,C),$.setPointerCapture(k.pointerId),L()}function E(k){if(!U.has(k.pointerId))return;k.stopImmediatePropagation();let C=T(k);if(M&&Math.hypot(M.x-C.x,M.y-C.y)>4)M=null;if(U.set(k.pointerId,C),!W)W=requestAnimationFrame(q)}function z(k){if(!U.has(k.pointerId))return;if(k.stopImmediatePropagation(),k.type==="pointerup")E(k);else M=null;if(q(),U.delete(k.pointerId),L(),!U.size){if(V(),M)H(k.clientX,k.clientY)}M=null}function R(){cancelAnimationFrame(W),W=0,M=null;let k=[...U.keys()];U.clear(),L();for(let C of k)if($.hasPointerCapture(C))$.releasePointerCapture(C);if(k.length)V()}for(let[k,C]of Object.entries({pointerdown:F,pointermove:E,pointerup:z,pointercancel:z,lostpointercapture:z}))$.addEventListener(k,C,!0);return window.addEventListener("blur",R),{cancel:R}}import*as l2 from"three";var Y3=[-2700,-4200,4400,2400];import*as f2 from"three";var k1={envSun:{value:new f2.Vector3(0,1,0)},envBeam:{value:new f2.Vector3(1,1,1)},envSky:{value:new f2.Vector3(0.7,0.7,0.7)},envGround:{value:new f2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new f2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLandMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new f2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new f2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new f2.Vector4},envPhenology:{value:new f2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new f2.Vector3},envGlow:{value:new f2.Vector3},envFocus:{value:new f2.Vector3},envEye:{value:new f2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envShadowNear:{value:null},envNearMatrix:{value:new f2.Matrix4},envNearInfo:{value:new f2.Vector4(1,0,0,0)},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new f2.Matrix4},envTopInfo:{value:new f2.Vector4(640,200,0,0)},envHeightMask:{value:0}},r6=[0.085,0.16,0.33],a6=[0.05,0.06,0.07];function J0($,J){let X=Math.max($,-3),G=1/(Math.sin(X*Math.PI/180)+0.15*Math.pow(X+3.885,-1.253));return r6.map((_,Y)=>Math.exp(-(_+a6[Y]*(1+4*J))*G))}var t0=($,J,X)=>{return $=Math.min(1,Math.max(0,($-J)/(X-J))),$*$*(3-2*$)},Z0=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function K0({alt:$,cloud:J,rain:X,snow:G,haze:_,day:Y,twilight:V,daylight:H}){let U=(p,i)=>Math.exp(-(((Y-p)/i)**2)),I=U(205,60),O=U(15,50)+U(365,50),K=0.08+0.1*I-0.03*O+0.6*_+0.15*X,M=J0(60,K),W=J0(Math.max($,-1),K).map((p,i)=>(p/M[i])**0.6),D=J0(Math.max($,6),K).map((p,i)=>(p/M[i])**0.6),q=Z0(D),L=[1.42,0.88,0.47],T=1-t0($,-1,7),F=D.map((p,i)=>p/q*(1-T)+L[i]*T),E=t0($,-1,0.6),z=Math.max(Z0(W),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),R=0.92+0.06*H,k=F.map((p)=>R*p*z*E*(1-J*0.94)),C=J*V*(0.3+0.08*H-0.07*X+0.06*G),a=(0.72-0.14*H*(1-J))*(1-J)+J,b=[(0.46+0.1*V+0.3*H)*a+C,(0.55+0.09*V+0.255*H)*a+C*0.97,(0.69+0.03*V+0.22*H)*a+C*0.9],t=Z0(b),W1=Math.min(1,K*0.9+_*0.6);b=b.map((p,i)=>p*(1-W1)+t*[1.03,1,0.96][i]*W1);let n=b.map((p,i)=>p*[0.7,0.66,0.56][i]+k[i]*0.16*[1,0.96,0.88][i]);return{beam:k,sky:b,ground:n}}function e0($,J,X){let G=null,_=0,Y=new f2.OrthographicCamera;Y.layers.set(2);let V=new f2.Color(16777215);return{render(H,U,I,O){if(_!==I)G?.dispose(),G=new f2.WebGLRenderTarget(I,I,{minFilter:f2.NearestFilter,magFilter:f2.NearestFilter,generateMipmaps:!1}),_=I;let K=new f2.Box3().setFromPoints(U),M=K.getCenter(new f2.Vector3);Y.position.set(M.x,K.max.y+10,M.z),Y.up.set(0,0,-1),Y.lookAt(M.x,K.min.y,M.z),Y.updateMatrixWorld();let W=Math.max(K.max.x-K.min.x,K.max.z-K.min.z);Object.assign(Y,{left:-W/2,right:W/2,top:W/2,bottom:-W/2,near:1,far:K.max.y-K.min.y+20}),Y.updateProjectionMatrix(),J.envTopMatrix.value.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),J.envTopInfo.value.set(W,Y.far-Y.near,0,0);let{background:D,overrideMaterial:q}=H,L=$.getRenderTarget();H.background=V,H.overrideMaterial=X;let T=(F)=>{$.setRenderTarget(F),$.render(H,Y)};if(O)O(G,T);else T(G);$.setRenderTarget(L),H.overrideMaterial=q,H.background=D,J.envTop.value=G.texture},dispose(){G?.dispose(),J.envTop.value=null}}}var e2=`
#include <packing>
uniform sampler2D envShadow,envLampMap,envCityMap,envLandMap,envTop;
// City map (4 m texels close up): cubic B-spline in four bilinear taps. Read bilinearly, its road,
// campus and land masks drew 45° chamfered stair steps one texel wide wherever a mask edge runs
// across the grid (燕东园 at 60 m and 315 m, r60); the B-spline gives smooth, round contours.
// Mip selection keeps the plain derivatives of uv, so far views read the same.
vec3 citySample(vec3 p){
  vec2 uv=(p.xz-vec2(${a8[0]}.0,${a8[1]}.0))/vec2(${a8[2]-a8[0]}.0,${a8[3]-a8[1]}.0);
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
  vec2 span=vec2(${Y3[2]-Y3[0]}.0,${Y3[3]-Y3[1]}.0);
  vec2 uv=(p.xz-vec2(${Y3[0]}.0,${Y3[1]}.0))/span;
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
vec3 shadowLift(vec3 n){return n*min(1.5*envShadowTexel,.8);}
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
`;var t6=40;function $5($,J,X){let G=new l2.Scene,_=new l2.Camera,Y=new l2.Frustum,V=new l2.Matrix4,H=J.map(([E,z])=>new l2.Box3(new l2.Vector3(E,-12,z),new l2.Vector3(E+64,20,z+64))),U=matchMedia("(prefers-reduced-motion: reduce)"),I={...k1,frame:{value:null},crop:{value:new l2.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new l2.Matrix4},upUV:{value:new l2.Vector2},ceiling:{value:1},texel:{value:new l2.Vector2(1,1)}},O=new l2.Vector4,K=new l2.ShaderMaterial({uniforms:I,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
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
      }`}),M=new l2.Mesh(new l2.PlaneGeometry(2,2),K);M.frustumCulled=!1,G.add(M);let W,D;function q(){clearTimeout(W),cancelAnimationFrame(D)}function L(){if(document.hidden||!I.frame.value)return;if(I.seconds.value=performance.now()/1000,$.render(G,_),I.waves.value>0&&!U.matches)W=setTimeout(()=>{D=requestAnimationFrame(L)},40)}function T(E){return E.updateMatrixWorld(),Y.setFromProjectionMatrix(V.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse)),H.some((z)=>Y.intersectsBox(z))}function F(){if(q(),!document.hidden)X()}return U.addEventListener("change",F),document.addEventListener("visibilitychange",F),{reach(E){return E.updateMatrixWorld(),O.set(0,1,0,0).applyMatrix4(E.matrixWorldInverse),2*t6*Math.abs(O.y)},eligible(E){return!U.matches&&!document.hidden&&T(E)},present(E,z,R){q(),I.frame.value=z.texture,I.crop.value.copy(z.crop),I.ceiling.value=z.ceiling??1;let k=z.texture.image;if(k?.width)I.texel.value.set(1/k.width,1/k.height);I.waves.value=R,I.toWorld.value.multiplyMatrices(E.matrixWorld,E.projectionMatrixInverse),O.set(0,1,0,0).applyMatrix4(E.matrixWorldInverse).applyMatrix4(E.projectionMatrix),I.upUV.value.set(O.x*0.5,O.y*0.5),L()},stop:q,release(){q(),I.frame.value=null}}}var z8=($)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+$+"</svg>",e6={gate:z8('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6a3 3 0 0 1 6 0v6"/><path d="M3 20h18"/>'),library:z8('<path d="M5 4.5h4.5a2.5 2.5 0 0 1 2.5 2.5v13a2 2 0 0 0-2-2H5z"/><path d="M19 4.5h-4.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h5z"/>'),water:z8('<path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),food:z8('<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.2 1.3-3.5 3.7-3.5 7v3H17"/>'),sport:z8('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/><path d="M6 6c3 2.5 3 9.5 0 12M18 6c-3 2.5-3 9.5 0 12"/>'),home:z8('<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'),monument:z8('<path d="M10 3h4l1 13H9z"/><path d="M7 16h10v4H7z"/><path d="M5 20h14"/>'),garden:z8('<path d="M12 21v-7"/><path d="M12 14c-4 0-6.5-2.8-6.5-6.5C9.5 7.5 12 10 12 14Z"/><path d="M12 14c4 0 6.5-2.8 6.5-6.5-4 0-6.5 2.5-6.5 6.5Z"/>'),hall:z8('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>'),station:z8('<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9.5 14h.01M14.5 14h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4"/>'),building:z8('<path d="M5 20.5V5.5l7-2v17M12 7.5l7 2v11"/><path d="M8 8h1M8 11h1M8 14h1M15 12h1M15 15h1"/><path d="M3 20.5h18"/>'),road:z8('<path d="M8 3.5 5 20.5M16 3.5l3 17"/><path d="M12 4v2.5M12 10.5v3M12 17.5v3"/>'),pin:z8('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>')},$7=[["station",/站|地铁|出口/],["road",/路$|街$|大道|道路|胡同/],["gate",/[东西南北]门|校门|门$/],["library",/图书馆|书馆|档案馆|书店/],["water",/湖|池|河|塘|泉|溪|水/],["food",/食堂|餐厅|饭|咖啡|面包|超市|小吃|美食/],["sport",/体育|运动|球场|操场|游泳|田径|健身|网球|篮球|足球/],["home",/宿舍|公寓|斋|学生.*楼|家属|住宅|楼群|园区|里$/],["monument",/像$|碑|塔|钟|亭|雕|石舫|华表|日晷/],["garden",/园$|花园|林|山|岛|草坪/],["hall",/讲堂|礼堂|剧院|博物馆|纪念馆|艺术馆|展览|音乐厅/],["building",/楼|馆|院|中心|所|厅|堂|室|部|系/]];function J7($="",J=""){for(let X of[$,J])for(let[G,_]of $7)if(_.test(X))return G;return"pin"}function J5($,J){return e6[J7($,J)]}function K5($,J,X){let[G,_,Y,V]=Z5.bounds,H=360,U=J.getAzimuthalAngle(),I=J.getPolarAngle(),O=Math.sin(U),K=Math.cos(U),M=Math.max(0.1,Math.cos(I)),W=Math.sin(I)/M,D=($.right-$.left)/($.top-$.bottom),q=D*Math.abs(K)+Math.abs(O)/M,L=D*Math.abs(O)+Math.abs(K)/M,T=Math.min((Y-G-720)/q,(V-_-720)/L),F=Math.min(($.top-$.bottom)/$.zoom,T),E=J.target,z=(p,i,f)=>Math.max(i,Math.min(f,p));E.y=z(E.y,-10,100);let R=F*q/2,k=F*L/2,C=E.y*W*O,a=E.y*W*K;E.x=z(E.x,Math.max(X[0],G+360+R+C),Math.min(X[2],Y-360-R+C)),E.z=z(E.z,Math.max(X[1],_+360+k+a),Math.min(X[3],V-360-k+a));let b=F*0.65*W+500,t=Math.max(3600,b+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(t).add(E);let W1=($.top-$.bottom)/F,n=t+b+400;if(Math.abs($.zoom-W1)>0.0000000001||Math.abs($.far-n)>0.001)$.zoom=W1,$.far=n,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as _8 from"three";function X5($){let J=new _8.OrthographicCamera,X=new _8.Matrix4,G=new _8.Matrix4,_=new _8.Vector2,Y=new _8.Vector4,V={texture:null,crop:Y,drawn:!1,ceiling:1},H=new Map,U=null,I="",O=!1,K=!1,M=[0,0,0,0],W=[],D=new _8.Vector3;function q(T,F){let E=1/0,z=1/0,R=-1/0,k=-1/0;for(let C of W)for(let a=0;a<8;a++){D.set(a&1?C.max.x:C.min.x,a&2?C.max.y:C.min.y,a&4?C.max.z:C.min.z).applyMatrix4(G);let b=(D.x+1)/2*T,t=(D.y+1)/2*F;E=Math.min(E,b),z=Math.min(z,t),R=Math.max(R,b),k=Math.max(k,t)}return E=Math.max(M[0],Math.floor(E)-2),z=Math.max(M[1],Math.floor(z)-2),R=Math.min(M[2],Math.ceil(R)+2),k=Math.min(M[3],Math.ceil(k)+2),R>E&&k>z?[E,z,R-E,k-z]:null}function L(T){X.copy(G).multiply(T.matrixWorld).multiply(T.projectionMatrixInverse);let F=X.elements;Y.set(F[0],F[5],(1+F[12]-F[0])/2,(1+F[13]-F[5])/2)}return{get damageDraw(){return Boolean(V.damageDraw)},invalidate(){O=!1,W.length=0},damage(T){if(!O)return;for(let F of T)W.push(F.clone())},get scissored(){return M[2]-M[0]<(U?.width||0)||M[3]-M[1]<(U?.height||0)},release(){for(let T of H.values())T.dispose();H.clear(),U=null,I="",V.texture=null,O=!1},capture(T,F,E=1,z=4,R=0,k=!1){if(T.updateMatrixWorld(),$.getDrawingBufferSize(_),E<1)_.set(Math.max(1,Math.round(_.x*E)),Math.max(1,Math.round(_.y*E)));z=Math.min(z,$.capabilities.maxSamples);let C=E+"/"+z;if(C!==I)I=C,O=!1,U=H.get(I)||null;V.drawn=!1;let a=0.87,b=Math.ceil(_.y*(1/a-1)/2),t=R||k?Math.ceil(_.y*0.75):0,W1=(T.top-T.bottom)/T.zoom/_.y,n=R?Math.min(b+t,Math.max(b,Math.ceil(R/W1))):0,p=_.x+2*Math.ceil(_.x*(1/a-1)/2),i=_.y+2*b+t;if(!U){U=new _8.WebGLRenderTarget(p,i,{minFilter:_8.LinearFilter,magFilter:_8.LinearFilter,generateMipmaps:!1,samples:z}),H.set(I,U);for(let[H1,x]of H)if(H.size>2&&x!==U)x.dispose(),H.delete(H1)}else if(U.width!==p||U.height!==i)U.setSize(p,i),O=!1;if(O)L(T);if(O)Y.z=Math.round(Y.z*p)/p,Y.w=Math.round(Y.w*i)/i;let f=Y.z*p,Y1=Y.w*i,G1=f+Y.x*p,o=Math.min(i,Y1+Y.y*i+n),B1=16,J1=!O||J.quaternion.angleTo(T.quaternion)>0.000001||Math.abs(Y.x*p/_.x-1)>0.00001||Math.abs(Y.y*i/_.y-1)>0.00001;if(J1||f<M[0]+(R&&M[0]>0?B1:0)-0.001||Y1<M[1]-0.001||G1>M[2]-(R&&M[2]<p?B1:0)+0.001||o>M[3]+0.001||Y1+Y.y*i>M[3]+0.001){J.copy(T),J.left*=p/_.x,J.right*=p/_.x;let H1=T.top+T.bottom+t*(T.top-T.bottom)/_.y/T.zoom,x=(T.top-T.bottom)*(_.y+2*b+t)/_.y/2;J.top=H1/2+x,J.bottom=H1/2-x,J.updateProjectionMatrix(),J.updateMatrixWorld(),G.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse);let N1=(p-_.x)/2,A1=K&&J1,x1=R?Math.min(i,2*b+_.y+n):i-t;if(A1)M.splice(0,4,Math.max(0,N1-(R?B1:0)),b,Math.min(p,N1+_.x+(R?B1:0)),R?x1:b+_.y);else M.splice(0,4,0,0,p,x1);let b1=$.getRenderTarget();U.scissor.set(M[0],M[1],M[2]-M[0],M[3]-M[1]),U.scissorTest=A1,$.setRenderTarget(U);try{F(J)}finally{U.scissorTest=!1,U.scissor.set(0,0,p,i),$.setRenderTarget(b1)}O=!0,V.drawn=!0,W.length=0,L(T),K=!0}else if(W.length){let H1=q(p,i);if(W.length=0,H1){let x=$.getRenderTarget();U.scissor.set(...H1),U.scissorTest=!0,$.setRenderTarget(U),V.damageDraw=!0;try{F(J)}finally{V.damageDraw=!1,U.scissorTest=!1,U.scissor.set(0,0,p,i),$.setRenderTarget(x)}V.drawn=!0}K=!1}else K=!1;return V.texture=U.texture,V.ceiling=M[3]/i,V}}}import*as v2 from"three";import*as U5 from"three";var Y5={"art/3d/campus-first.bin.gz":{revision:"fda55b3ee654c899",scale:0.06,sha:"8207c56b45d688ff",source:"art/3d/catalog.json",triangles:29545},"art/3d/geography-first.webp":{revision:"07bd14759bd7e4b4",sha:"542c60bfadc7cb0a",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"eea088df6dbe413e",sha:"0cc3fa6020fd0118",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"85965cd9deb3eecf",sha:"381e8d171cccb149",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"1902b1269a28cc15",sha:"c0f24019e30fd8e8",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"0e355544d0266bf1",sha:"3848968e363a1bb8",source:"art/tsinghua/terrain.dat"}};var Q5=250,g3=0,H5=0,X0=0,V5=-1/0,R3=new Set;function B5(){V5=performance.now()}function N5(){let $=performance.now();for(let J of R3)if($-J.seen>2000)R3.delete(J);return R3.size>0}function W5($){if($>250)g3=3,H5=performance.now()+Math.min(30000,Math.max(2000,3*$));else g3=Math.max(0,g3-1)}function Q0($){X0=Math.max(X0,performance.now()+$)}var Y0=0;try{new PerformanceObserver(($)=>{for(let J of $.getEntries())if(J.duration>=500)Y0=Math.max(Y0,J.startTime+J.duration+Math.min(20000,4*J.duration))}).observe({type:"longtask"})}catch{}function Q3(){let $=performance.now();return g3>0&&$<H5||$<X0||$<Y0}function D3($,J,X){if(K7($,J,X)>=X)return R3.delete($),X;return $.seen=performance.now(),R3.add($),$.progress}function K7($,J,X){if($.last===void 0)return $.first=J,$.last=J,$.elapsed=0,$.progress=Q3()?X:0;let G=J-$.last;if(G>250||$.first<=V5)return X;return $.elapsed=($.elapsed||0)+Math.min(50,Math.max(0,G)),$.last=J,$.progress=Math.max($.elapsed,Math.max(0,J-$.first)*X/Math.max(1000,X))}function M8($,J){let X=globalThis.campusEarly,G=X?.get($);if(G)return X.delete($),G;return fetch($,J)}function H0($){let J=Y5[$]?.revision;return J?$+"?v="+J:$}function I3($){let J=H0($);return globalThis.campusEarly?.has(J)?J:null}function x3(){let $;return{promise:new Promise((X)=>{$=X}),open:$}}var G5=x3(),D5=x3(),I5=x3(),b3=G5.promise,k8=D5.promise,X7=I5.promise;function _5(){D5.open()}var H3=k8.then(()=>o8()),O5=x3(),_3=O5.promise.then(()=>o8());function A5(){O5.open()}function E5(){G5.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function P5(){I5.open()}var o8=()=>X7.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)})),M5=Promise.resolve();function Z3($){let J=M5.then(()=>new Promise((X)=>{if(!N5()||document.hidden){setTimeout(X,0);return}B5(),requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(X,0)))})).then($);return M5=J.catch(()=>{}),J}async function Y7($,J=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...J&&{imageOrientation:"flipY"}})}catch{}let X=URL.createObjectURL($);try{let G=new Image;return G.src=X,await G.decode(),G}finally{URL.revokeObjectURL(X)}}async function X8($,{priority:J,cache:X,flipY:G=!1}={}){let _={...J&&{priority:J},...X&&{cache:X}},Y=await(J||X?fetch($,_):M8($));if(!Y.ok)throw Error($+" "+Y.status);let V=await Y7(await Y.blob(),G),H=new U5.Texture(V);return H.flipY=G&&!(globalThis.ImageBitmap&&V instanceof ImageBitmap),H.needsUpdate=!0,H}import*as A8 from"three";function S3($,J,X,G){let _=X.reduce((D,q)=>D+q.position.length/3,0),Y=Object.fromEntries(Object.entries(G).map(([D,q])=>[D,new Float32Array(_*q)])),V=Object.fromEntries(Object.entries(Y).map(([D,q])=>[D,new A8.BufferAttribute(q,G[D])])),H=()=>{let D=new A8.BufferGeometry;for(let[q,L]of Object.entries(V))D.setAttribute(q,L);return D},U=[],I=Y.position,O=new A8.Vector3,K=0;for(let D of X){let q=D.position.length/3;for(let[E,z]of Object.entries(Y))z.set(D[E],K*G[E]);let L=H();L.setDrawRange(K,q);let T=L.boundingBox=new A8.Box3;for(let E=K;E<K+q;E++)T.expandByPoint(O.fromArray(I,E*3));L.boundingSphere=T.getBoundingSphere(new A8.Sphere);let F=new A8.Mesh(L,J);$.add(F),U.push(F),K+=q}let M=H();M.boundingBox=U.reduce((D,q)=>D.union(q.geometry.boundingBox),new A8.Box3),M.boundingSphere=M.boundingBox.getBoundingSphere(new A8.Sphere);let W=new A8.Mesh(M,J);return W.visible=!1,$.add(W),{setWide(D){if(W.visible===D)return;W.visible=D;for(let q of U)q.visible=!D}}}var V0=null;function F5($){V0=$}function n8($,J){if(!V0){J();return}let X=!1,G=()=>{if(!X)X=!0,J()};V0($).then(G,G)}var i8=-1,f3=-0.5,L5=2.5;var C5="art/tsinghua/";async function j3($){return h2(C5+$+".json",{options:{cache:"no-cache"},fetcher:M8})}async function q5(){await k8;let[$,J,X]=await Promise.all([h2(C5+"street-mesh.bin.gz",{read:"blob"}),j3("field-lines"),j3("oneway")]),G=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(G.length%7)throw Error("Incomplete regional pavement mesh");return{packed:G,lines:J,directions:X}}function T5($,J,X,G){let _=new v2.Group,Y=new Map,V=null,H=!1,U=()=>new v2.BufferGeometry().setAttribute("position",new v2.Float32BufferAttribute([],3)),I=2,O={value:0},K=new v2.Vector2,M=new v2.MeshBasicMaterial({color:14737102,side:v2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,transparent:!0,depthWrite:!1,blending:v2.CustomBlending,blendEquation:v2.AddEquation,blendSrc:v2.SrcAlphaFactor,blendDst:v2.OneMinusSrcAlphaFactor,blendSrcAlpha:v2.ZeroFactor,blendDstAlpha:v2.OneFactor});M.onBeforeCompile=(L)=>{L.uniforms.linePixel=O,L.vertexShader=L.vertexShader.replace("void main() {",`attribute vec3 across;uniform float linePixel;varying float vCover;
void main() {`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float hw=length(across),need=.5*${I.toFixed(2)}*linePixel;vCover=1.;
        if(hw>0. && hw<need){transformed+=across*(need/hw-1.);vCover=hw/need;}`),L.fragmentShader=L.fragmentShader.replace("void main() {",`varying float vCover;
void main() {`).replace("vec4 diffuseColor = vec4( diffuse, opacity );","vec4 diffuseColor = vec4( diffuse, opacity*vCover );")};let W=new v2.Mesh(U(),M);W.onBeforeRender=(L,T,F)=>{if(!F.isOrthographicCamera){O.value=0;return}let E=L.getRenderTarget(),z=E?E.height:L.getDrawingBufferSize(K).y;O.value=(F.top-F.bottom)/F.zoom/Math.max(1,z)};let D=new v2.Mesh(U(),new v2.MeshBasicMaterial({color:16772013,side:v2.DoubleSide}));D.visible=!1,_.add(D),$.add(_,W),Promise.all([X,o8()]).then(([L])=>Z3(()=>q(L))).catch((L)=>console.error("Regional streets",L));function q({packed:L,lines:T,directions:F}){let E=new v2.ShaderMaterial({uniforms:J.thematic,side:v2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${e2}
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
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});for(let C=0;C<L.length;C+=7){let a=L[C+6],b=Math.floor(L[C]/24000)+","+Math.floor(L[C+1]/24000);if(!Y.has(b))Y.set(b,{pos:[],kind:[]});let t=Y.get(b);for(let W1=0;W1<3;W1++){let n=L[C+W1*2]/100,p=L[C+W1*2+1]/100,i=a===1?0.19:a===2?0.11:a===3?0.13:0.23+(a-4)*0.035;t.pos.push(n,J.height(n,p)+i,p),t.kind.push(a)}}if(Y.size)V=S3(_,E,[...Y.values()].map((C)=>({position:C.pos,roadType:C.kind})),{position:3,roadType:1}),V.setWide(H),_.traverse((C)=>{if(C.isMesh)C.renderOrder=f3});let z=[],R=[];for(let C of T)for(let a=1;a<C.length;a++){let f=function(Y1,G1){let o=b[0]+(t[0]-b[0])*Y1+n*G1,B1=b[1]+(t[1]-b[1])*Y1+p*G1;return[o,J.height(o,B1)+0.06,B1]},b=C[a-1],t=C[a],W1=Math.hypot(t[0]-b[0],t[1]-b[1]);if(W1<0.01)continue;let n=(t[1]-b[1])*0.09/W1,p=(b[0]-t[0])*0.09/W1,i=Math.ceil(W1/3);for(let Y1=0;Y1<i;Y1++){let G1=Y1/i,o=(Y1+1)/i;for(let B1 of[f(G1,-1),f(o,-1),f(o,1),f(G1,-1),f(o,1),f(G1,1)])z.push(...B1);for(let B1 of[-1,-1,1,-1,1,1])R.push(n*B1,0,p*B1)}}W.geometry.dispose(),W.geometry=new v2.BufferGeometry,W.geometry.setAttribute("position",new v2.Float32BufferAttribute(z,3)),W.geometry.setAttribute("across",new v2.Float32BufferAttribute(R,3));let k=[];for(let[C,a,b,t]of F)for(let[W1,n]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let p=C+W1*b-n*t,i=a+W1*t+n*b;k.push(p,J.height(p,i)+0.53,i)}D.geometry.dispose(),D.geometry=new v2.BufferGeometry,D.geometry.setAttribute("position",new v2.Float32BufferAttribute(k,3)),G()}return{roads:_,sports:W,guide:D,setWide(L){H=L,V?.setWide(L)}}}import*as O8 from"three";var R5=1.5;function Q7($){let J=new DataView($),X=J.getInt32(0,!0),G=[],_=4;for(let Y=0;Y<X;Y++){let V=J.getUint16(_,!0),H=J.getUint8(_+2),U=J.getUint8(_+3),I=J.getUint8(_+4),O=J.getUint8(_+5)/8;_+=6;let K=J.getInt32(_,!0),M=J.getInt32(_+4,!0);_+=8;let W=[[K/4,M/4]];for(let q=1;q<V;q++)K+=J.getInt16(_,!0),M+=J.getInt16(_+2,!0),_+=4,W.push([K/4,M/4]);let D=new Uint8Array($,_,V-1).slice();_+=V-1,G.push({points:W,cls:H,lanes:U,oneway:I&1,layer:I>>1&7,over:I>>4&1,inner:I>>5&1,link:I>>6&1,half:O,marks:D})}return G}async function S5(){await k8;let $=await h2("art/environment/city-streets.bin.gz",{read:"blob"});return Q7(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function j5($,J,X,G,_,Y){let V={...G.thematic,viewport:{value:new O8.Vector2(1,1)},depthScale:{value:0.0001}},H=new O8.ShaderMaterial({uniforms:V,side:O8.DoubleSide,vertexShader:`
    uniform vec2 viewport;
    attribute vec2 miter;attribute vec4 road;attribute vec3 meta;
    varying vec3 p;varying vec2 lateral;varying vec3 info;varying float along,mark;
    void main(){
      float hw=road.x,side=road.y;
      vec3 m=vec3(miter.x,0.,miter.y);
      vec4 a=projectionMatrix*modelViewMatrix*vec4(position,1.),b=projectionMatrix*modelViewMatrix*vec4(position+m,1.);
      // Pixels per metre across the road (the miter vector is ≥ 1 m long): the ribbon is the
      // carriageway plus a margin of ${R5} px for the fragment shader's box filter.
      float ppm=max(length((b.xy/b.w-a.xy/a.w)*viewport*.5),1e-4);
      float reach=hw+${R5}/ppm;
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
    ${e2}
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
    }`}),U=new O8.Mesh(new O8.BufferGeometry,H);U.frustumCulled=!1,U.visible=!1;let I=new O8.Vector2;U.onBeforeRender=(K,M,W)=>{K.getDrawingBufferSize(I);let D=K.getRenderTarget();if(D)I.set(D.width,D.height);V.viewport.value.copy(I),V.depthScale.value=0.2/Math.max(1,W.far-W.near)},$.add(U),Promise.all([_,o8()]).then(([K])=>Z3(()=>O(K))).catch((K)=>console.error("City streets",K));function O(K){let[M,W,D,q]=X,L=[],T=[],F=[],E=[],z=[];for(let k of K){let C=[],a=[];for(let o=1;o<k.points.length;o++){let[B1,J1]=k.points[o-1],[H1,x]=k.points[o],N1=Math.hypot(H1-B1,x-J1),A1=Math.max(B1,H1)>M-50&&Math.min(B1,H1)<D+50&&Math.max(J1,x)>W-50&&Math.min(J1,x)<q+50,x1=Math.max(1,Math.ceil(N1/(A1?12:400)));for(let b1=o===1?0:1;b1<=x1;b1++)if(C.push([B1+(H1-B1)*b1/x1,J1+(x-J1)*b1/x1]),b1>0)a.push(k.marks[o-1])}if(C.length<2)continue;let b=[0];for(let o=1;o<C.length;o++)b.push(b[o-1]+Math.hypot(C[o][0]-C[o-1][0],C[o][1]-C[o-1][1]));let t=C.map(([o,B1])=>J(o,B1)),W1=new Float32Array(C.length);for(let o=1;o<C.length;o++){let[B1,J1]=C[o-1],[H1,x]=C[o],N1=b[o]-b[o-1],A1=Math.ceil(N1/3),x1=0;if(N1<60)for(let b1=1;b1<A1;b1++){let $2=b1/A1;x1=Math.max(x1,J(B1+(H1-B1)*$2,J1+(x-J1)*$2)-(t[o-1]+(t[o]-t[o-1])*$2))}W1[o-1]=Math.max(W1[o-1],x1),W1[o]=Math.max(W1[o],x1)}let n=k.half,p=(o,B1)=>{let J1=B1[0]-o[0],H1=B1[1]-o[1],x=Math.hypot(J1,H1)||1;return[J1/x,H1/x]},i=p(C[0],C[1]),f=p(C.at(-2),C.at(-1)),Y1=[],G1=C.length-1;Y1.push([C[0][0]-i[0]*n,C[0][1]-i[1]*n,t[0]+W1[0],-i[1],i[0],-n]);for(let o=0;o<=G1;o++){let B1=p(C[Math.max(0,o-1)],C[o===0?1:o]),J1=p(C[o===G1?o-1:o],C[Math.min(G1,o+1)]),H1=-(B1[1]+J1[1]),x=B1[0]+J1[0],N1=Math.hypot(H1,x);if(N1<0.001)H1=-B1[1],x=B1[0];else H1/=N1,x/=N1;let A1=Math.max(0.5,H1*-B1[1]+x*B1[0]);Y1.push([C[o][0],C[o][1],t[o]+W1[o],H1/A1,x/A1,b[o]])}Y1.push([C[G1][0]+f[0]*n,C[G1][1]+f[1]*n,t[G1]+W1[G1],-f[1],f[0],b[G1]+n]);for(let o=1;o<Y1.length;o++){let B1=o===1||o===Y1.length-1?0:a[o-2],J1=L.length/3;for(let[H1,x,N1,A1,x1,b1]of[Y1[o-1],Y1[o]])for(let $2 of[-1,1])L.push(H1,N1,x),T.push(A1,x1),F.push(k.half,$2,b1,B1),E.push(k.lanes,k.oneway,k.cls+4*k.layer+32*(k.over||k.inner)+64*k.link);z.push(J1,J1+1,J1+2,J1+1,J1+3,J1+2)}}let R=U.geometry;R.setAttribute("position",new O8.Float32BufferAttribute(L,3)),R.setAttribute("miter",new O8.Float32BufferAttribute(T,2)),R.setAttribute("road",new O8.Float32BufferAttribute(F,4)),R.setAttribute("meta",new O8.Float32BufferAttribute(E,3)),R.setIndex(z),U.visible=!0,Y()}return{mesh:U}}import*as d1 from"three";function H7($,J,X,G,_){let Y=document.createElement("canvas");Y.width=Y.height=$*2;let V=Y.getContext("2d");if(!V)return"none";V.scale(2,2),V.lineCap="round";let H=X==="rain"||X==="mixed"||X==="hail",U=H?J?14800:10500:J?22500:16500,I=Math.round($*$*G/U),O=Math.ceil(Math.sqrt(I)),K=Math.ceil(I/O);for(let M=0;M<I;M++){let W=(M%O+0.09+Math.random()*0.82)*$/O,D=(Math.floor(M/O)+0.12+Math.random()*0.7)*$/K,q=0.65+Math.random()*0.35;if(V.globalAlpha=q,V.beginPath(),X==="rain"||H&&M%3!==0){let L=(J?10:6)*q;V.moveTo(W,D),V.lineTo(W+L*0.16,D+L),V.lineWidth=J?1.1:0.9,V.strokeStyle=J?"#eaf3f986":_?"#bdd6e85c":"#cbdce672",V.stroke()}else V.arc(W,D,(X==="grains"||X==="hail"?1.1:J?1.9:1.25)*q,0,2*Math.PI),V.fillStyle=J?"#fffef0ec":"#dfecf5bb",V.fill()}return"url("+Y.toDataURL()+")"}function z5($,J){let X=$.querySelector(".sky-wash"),G=matchMedia("(prefers-reduced-motion: reduce)"),_=new Map,Y="clear",V=!1,H=!1,U=!0;function I(){let{particles:O,rain:K,snow:M}=V3[Y],W=U&&!V&&!document.hidden&&!G.matches&&O&&$.isConnected;if(W){let D=Y+(H?"-night":"");if(J.dataset.tile!==D){if(!_.has(D))_.set(D,[331,463].map((T,F)=>H7(T,F===1,O,(O==="rain"?0.75:0.45)+3.6*Math.max(K*K,M*M),H)));let[q,L]=_.get(D);J.style.setProperty("--far-particles",q),J.style.setProperty("--near-particles",L),J.dataset.tile=D,J.dataset.weather=["rain","hail"].includes(O)?"rain":"snow",J.dataset.heavy=String(M>0.8)}}J.hidden=!W}return document.addEventListener("visibilitychange",I),G.addEventListener("change",I),{update(O,K,M,W){Y=O,H=K<0.35,U=W,X.hidden=!W;let D=V3[O],q=D.cloud>0.3||D.haze>0.7||D.snow>0.15||D.rain>0.25,L=(z,R,k)=>{return z=Math.min(1,Math.max(0,(z-R)/(k-R))),z*z*(3-2*z)},T=1-L(M,4,16),F=1-L(M,-4,0.5),E=1-L(M,-9,-4);X.dataset.tone=q&&!H?D.snow>0.15?"snow":D.haze>0.7?"fog":D.rain>0.25?"rain":"cloud":"sky";for(let[z,R]of[["--golden",T],["--blue",F],["--night",q?1:E]])X.style.setProperty(z,R.toFixed(3));I()},suspend(){V=!0,I()},resume(){V=!1,I()}}}var u2=d1.MathUtils.smoothstep,V7=[0.96,0.97,1.04],B7=[0.9,0.9,0.92],N7={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},W7=new d1.Vector3;function k5($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let J=Date.parse($+"T12:00:00Z");return Number.isFinite(J)&&new Date(J).toISOString().slice(0,10)===$}function w5($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var N3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function M7($){let J=K0($),{alt:X}=$,G=1+0.6*(1-u2(X,2,12))*(1-u2(-X,1.5,7));if(G>1){for(let M of["sky","ground"])J[M]=J[M].map((W)=>W*G);J.beam=J.beam.map((M)=>M*(1+(G-1)*0.5))}let _=u2(X,3,14);if(_<=0)return v5(J,$);let Y=K0({...$,alt:Math.max(X,55),daylight:1}),V=N3(J.beam),H=N3(Y.beam);if(V>0.0001&&H>0.0001)J.beam=J.beam.map((M,W)=>M+(Y.beam[W]*V/H-M)*0.85*_);let U=(M)=>N3(M.beam)*Math.max(0,Math.sin(X*Math.PI/180))+N3(M.sky),I=Math.max(0,Math.sin(55*Math.PI/180)),O=N3(Y.beam)*I+N3(Y.sky),K=1+(Math.min(1.25,Math.max(1,Math.sqrt(O/Math.max(0.05,U(J)))))-1)*_;for(let M of["beam","sky","ground"])J[M]=J[M].map((W)=>W*K);return v5(J,$)}var O3=($,J,X)=>$.map((G,_)=>G+(J[_]-G)*X);function v5($,{alt:J,cloud:X,rain:G,snow:_,haze:Y}){let V=Math.max(0,1-X*1.6)*Math.max(0,1-G*2)*Math.max(0,1-_*2)*(1-0.5*Y),H=u2(J,-8,-3.5)*(1-u2(J,9,22))*V;if(H<=0)return $;let U=Math.min(1,Math.max(0,(J-0.5)/14)),I=[1,0.56+0.35*U,0.27+0.5*U**1.3],O=N3(I),K=(1+0.32*u2(J,0,8))*u2(J,-1,3)*(1-X*0.94),M=I.map((q)=>q/O*K),W=O3(O3([0.38,0.46,0.64],[0.44,0.46,0.55],u2(J,-2.5,0.5)),[0.36,0.41,0.52],u2(J,1,6)),D=W.map((q,L)=>q*[0.66,0.63,0.55][L]+M[L]*0.2*[1,0.93,0.8][L]);return{beam:O3($.beam,M,H),sky:O3($.sky,W,H),ground:O3($.ground,D,H)}}function U7({alt:$,cloud:J,rain:X,snow:G,haze:_}){let Y=Math.max(0,1-J*1.6)*Math.max(0,1-X*2)*Math.max(0,1-G*2),V=u2($,-3.5,0.5)*(1-u2($,7,18))*Y*(1+0.6*_);return O3([1,0.55,0.3],[1,0.78,0.52],u2($,-2,10)).map((H)=>H*V*(0.1+0.06*(1-u2($,2,9))))}function x5($,J,X,G,_,Y,V,H,U){let I=z5(H("view"),H("precipitation")),O=z3(),K=O.date,M=O.minutes,W="clear",D=!0,q=!0,L=!0,T=null,F,E=null,z=0,R=!0,k=0,C=null,a=!1,b="campus-weather-beijing-v2";try{let Q=JSON.parse(localStorage.getItem(b));if(Q)C=N0(Q)}catch{}let t=39.992,W1=116.304,n="",p,i,f="",Y1=-1,G1=new d1.Color,o=new d1.Color(2898514),B1=new d1.Color(15197654),J1=new d1.Color(11197178),H1=new d1.Color(14411241),x=new d1.Color(13547952),N1=new d1.Color(14861988),A1=new d1.Color(4874902),x1=new d1.Color,b1=()=>Math.min(y2().shadowSize,J.capabilities.maxTextureSize),$2=b1(),J2=new d1.WebGLRenderTarget($2,$2,{minFilter:d1.NearestFilter,magFilter:d1.NearestFilter,generateMipmaps:!1}),j1=new d1.OrthographicCamera;j1.layers.set(2);let u=new d1.MeshDepthMaterial({depthPacking:d1.RGBADepthPacking,side:d1.DoubleSide}),$1=e0(J,k1,u);H8(()=>{L=!0,Y()});let p1=new d1.Color(16777215),T1=new d1.Vector3(760,0,-900),V2=new d1.DataTexture(new Uint8Array([255,255,255,255]),1,1);V2.needsUpdate=!0;let O2=H("view").querySelector(".sky-wash"),B2,D2=[],Z2=[],a1=0,N2=1,Z1=!1,D1="",s,g1=new d1.Vector3;for(let Q of[G.bounds[0],G.bounds[2]])for(let A of[G.bounds[1],G.bounds[3]])for(let w of[-20,150])D2.push(new d1.Vector3(Q,w,A));k1.envShadow.value=J2.texture,k1.envMapSize.value=$2,k1.envShadowNear.value=V2;let t1=new d1.OrthographicCamera;t1.layers.set(2);let s1=()=>y2().shadowSize>=2048?Math.min(y2().shadowSize,J.capabilities.maxTextureSize):0,Y2=null,A2="",Q2=0,B=!1,P=[],l=200,c=new d1.Matrix4,h=0,m=0,F1=250,P1=[],V1=!1,U1=!1,i1=!1,O1=0,l1="",C2=new d1.Scene,I1=new d1.OrthographicCamera(-1,1,1,-1,0,1),N=new d1.ShaderMaterial({uniforms:{source:{value:null},level:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D source;uniform float level;
      const float bayer[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
      void main(){ivec2 at=ivec2(gl_FragCoord.xy);if((bayer[(at.y&3)*4+(at.x&3)]+.5)/16.>level)discard;gl_FragColor=texelFetch(source,at,0);}`});C2.add(new d1.Mesh(new d1.PlaneGeometry(2,2),N)),C2.children[0].frustumCulled=!1;let j=[],g=!1,v=0,r=(Q,A)=>new d1.WebGLRenderTarget(Q,A,{minFilter:d1.NearestFilter,magFilter:d1.NearestFilter,generateMipmaps:!1});function M1(Q,A){let w=j.findIndex((y)=>y.width===Q&&y.height===A);return w>=0?j.splice(w,1)[0]:r(Q,A)}function w1(Q){j.push(Q);while(j.length>3)j.shift().dispose()}function K1(){if(!g||J.getContext().isContextLost())return;let Q=[J2.width,s1(),y2().ambientOcclusion?1024:0].filter(Boolean),A=J.getRenderTarget();for(let w of Q){if(j.filter((Q1)=>Q1.width===w).length+P1.filter((Q1)=>Q1.staging.width===w).length>=Q.filter((Q1)=>Q1===w).length)continue;let y=r(w,w);J.setRenderTarget(y),J.clear(),w1(y)}J.setRenderTarget(A),J.getContext().flush()}function e(Q,A){if(!V1){for(let y=P1.length-1;y>=0;y--)if(P1[y].into===Q)w1(P1[y].staging),P1.splice(y,1);A(Q);return}let w=P1.find((y)=>y.into===Q);if(!w)w={into:Q,staging:M1(Q.width,Q.height)},P1.push(w);w.elapsed=0,w.last=void 0,A(w.staging)}function S1(){if(!P1.length)return;let Q=performance.now(),A=J.getRenderTarget(),w=J.autoClear;J.autoClear=!1;for(let y=P1.length-1;y>=0;y--){let Q1=P1[y],_1=Math.min(1,D3(Q1,Q,F1)/F1);if(N.uniforms.source.value=Q1.staging.texture,N.uniforms.level.value=_1,J.setRenderTarget(Q1.into),J.render(C2,I1),_1>=1)w1(Q1.staging),P1.splice(y,1)}if(J.setRenderTarget(A),J.autoClear=w,P1.length&&!O1)O1=requestAnimationFrame(()=>{O1=0,Y()})}if(location.hash.includes("debug=1"))globalThis.__shadow=()=>({soft:P1.length,near:A2,region:D1,texel:k1.envShadowTexel.value,fade:k1.envNearInfo.value.w});let L1=new d1.Vector3,f1=new d1.Vector3,h1=new d1.Vector3,C1=new d1.Vector3;H8(()=>{let Q=s1();if(Y2&&Y2.width!==Q)Y2.dispose(),Y2=null,A2="",k1.envNearInfo.value.z=0,k1.envShadowNear.value=V2,Y();let A=b1();if(g=!1,A===J2.width)return;J2.setSize(A,A),k1.envMapSize.value=A,L=!0,Y()});let E1=null,y1=null;function L2(){E1??=k8.then(()=>Promise.all([X8("art/environment/lamps.webp?v=2"),p2()])).then(([Q])=>{Q.format=d1.RedFormat,k1.envLampMap.value=Q,Y()},(Q)=>{E1=null,console.warn("Lamp map",Q)})}let[I2,n1,E2,H2]=G.bounds;k1.envLampBounds.value.set(I2,n1,E2-I2,H2-n1);let q2=new d1.BufferGeometry;q2.setAttribute("position",new d1.Float32BufferAttribute(G.lamps.flatMap(([Q,A])=>[Q,_(Q,A)+5.2,A]),3));let X2=new d1.Points(q2,new d1.ShaderMaterial({uniforms:k1,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.+projectionMatrix[1][1]*200.,2.,8.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.70,.42),vec3(1.,.88,.68),core),envDark*(.60-.545*smoothstep(300.,1500.,envSpan))*(.70*core+.26*glow));}"}));$.add(X2);function p2(){return h2("art/environment/city-lamps.json").then(({lamps:Q})=>{let A=new d1.BufferGeometry;A.setAttribute("position",new d1.Float32BufferAttribute(Q.flatMap(([y,Q1])=>[y,_(y,Q1)+5.2,Q1]),3));let w=X2.material.clone();w.uniforms=k1,w.vertexShader=w.vertexShader.replace("clamp(2.+projectionMatrix[1][1]*200.,2.,8.)","clamp(2.+projectionMatrix[1][1]*110.,2.,5.)"),w.fragmentShader=w.fragmentShader.replace("gl_FragColor=vec4(","gl_FragColor=vec4(1.,1.,1.,.6)*vec4("),y1=new d1.Points(A,w),y1.visible=X2.visible,$.add(y1),Y()})}function U2(){i=B0(K,M,t,W1);let Q=K+" "+t.toFixed(3)+" "+W1.toFixed(3);if(Q!==n)n=Q,p=g5(K,t,W1),H("env-transit").textContent="太阳正午 "+B3(p[2])+"　高度 "+B0(K,p[2],t,W1).apparent.toFixed(1)+"°";let A=i.apparent,w=u2(A,-8,5),y=1-u2(A,1,29),Q1=V3[W],_1=E??Q1.cloud,z1=Q1.rain,e1=Q1.snow,m1=Q1.haze;if(T){let K2=u2(performance.now()-T.start,0,6000);if(_1=d1.MathUtils.lerp(T.from.x,_1,K2),z1=d1.MathUtils.lerp(T.from.y,z1,K2),e1=d1.MathUtils.lerp(T.from.z,e1,K2),m1=d1.MathUtils.lerp(T.from.w,m1,K2),clearTimeout(F),K2<1&&U()&&!document.hidden)F=setTimeout(U2,450);else T=null}if(R&&Number.isFinite(C?.bearing)&&Number.isFinite(C.wind)){let K2=C.bearing*Math.PI/180;k1.envWind.value.set(-Math.sin(K2),Math.cos(K2),C.wind)}else k1.envWind.value.set(0.86,0.51,2.5);let G2=u2(A,4,35),R2=(Date.parse(K+"T12:00Z")-Date.parse(K.slice(0,4)+"-01-01T12:00Z"))/86400000+1,z2=R2>=355||R2<=46;k1.envIce.value=Number(z2||!R&&W==="heavySnow");let S2=M7({alt:A,cloud:_1,rain:z1,snow:e1,haze:m1,day:R2,twilight:w,daylight:G2});k1.envSun.value.fromArray(i.direction),k1.envBeam.value.fromArray(S2.beam),k1.envSky.value.fromArray(S2.sky),k1.envGround.value.fromArray(S2.ground),k1.envGlow.value.fromArray(U7({alt:A,cloud:_1,rain:z1,snow:e1,haze:m1}));let o2=u2(A,-6,-1.5)*(1-u2(A,2,9))*(1-_1*0.82)*(1-m1*0.6);if(k1.envSky.value.x+=0.045*o2,k1.envSky.value.y+=0.012*o2,k1.envDark.value=1-u2(A,-6,-0.5),k1.envDark.value>0.01)L2();let $8=1-u2(A,-9,-2);if($8>0)for(let[K2,B8]of[["envSky",V7],["envGround",B7]])k1[K2].value.set(...k1[K2].value.toArray().map((f8,n2)=>f8*(1-(1-B8[n2])*$8)));I.update(W,w,A,q),H("view").parentElement.classList.toggle("night-ui",q&&A<-1.5),k1.envWeather.value.set(_1,z1,e1,m1);let j2=(Date.parse(K+"T12:00Z")-Date.parse(K.slice(0,4)+"-01-01T12:00Z"))/86400000+1,s2=u2(j2,68,114)*(1-u2(j2,285,325)),D8=u2(j2,64,90)*(1-u2(j2,99,135)),$3=u2(j2,245,295)*(1-u2(j2,306,331));k1.envPhenology.value.set(s2,D8,$3,1-s2),X.season(s2,j2),G1.copy(o).lerp(J1,w).lerp(x,o2*0.53).lerp(H1,_1*0.8*w);let R8=Math.max(0,1-_1*1.6)*Math.max(0,1-z1*2)*Math.max(0,1-e1*2)*(1-0.5*m1);if(R8>0)x1.copy(o).lerp(A1,u2(A,-9,-4)).lerp(N1,u2(A,-4,0.5)).lerp(J1,u2(A,8,22)).lerp(H1,_1*0.8*w),G1.lerp(x1,R8);if($.background=q?G1:B1,k1.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),X2.visible=q&&k1.envDark.value>0.04,y1)y1.visible=X2.visible;H("env-date-value").textContent=K,H("env-time-value").textContent=B3(M),H("env-date").value=K,H("env-time").value=B3(M),H("env-slider").value=M,H("env-weather").value=R?"auto":W;for(let K2 of document.querySelectorAll("#env-weather-chips button"))K2.setAttribute("aria-pressed",String(K2.dataset.value===(R?"auto":W)));H("env-slider").style.setProperty("--progress",M/1439*100+"%"),H("env-live").setAttribute("aria-pressed",String(D)),H("env-sun").textContent="太阳高度 "+i.apparent.toFixed(1)+"°　方位 "+i.azimuth.toFixed(1)+"°",H("env-events").textContent="日出 "+B3(p[0])+"　日落 "+B3(p[1]),H("env-shadow-length").textContent=A>0?"平地上 10 米立杆影长约 "+(10/Math.tan(A*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let I8=q?Math.min(1,0.6+0.4*w):1;if(Y1!==I8)Y1=I8,$.traverse((K2)=>{if(K2.material?.isMeshBasicMaterial)K2.material.userData.dayColor??=K2.material.color.clone(),K2.material.color.copy(K2.material.userData.dayColor).multiplyScalar(I8**2)});let o1=[K,M,Math.round(W1*10),Math.round(t*10),s2,q].join("/");L=L||o1!==f,f=o1,Y()}function t2(Q=!1){let A=q&&i.apparent>0;if(Q){if(L||B||U1||P1.length||A&&X.version!==Q2)Y();return}k1.envShadowOn.value=A?1:0;let w=q&&y2().ambientOcclusion&&Z2.length>0&&a1<=1280;k1.envAO.value=w&&Z1?N2:0,V1=!1;let y=!i1||performance.now()-h>l&&!L;if(A&&X.version!==Q2)if(Q2=X.version,V1=y,k1.envNearInfo.value.z>0)A2="";else B=!0;if(U1&&!L)U1=!1,V1=y,L=B=!0;else if(L)U1=!1;if((L||B)&&(A||w)){let Q1=L;if(L=!1,B=!1,w&&Q1){let _1=V1&&Z1;$1.render($,Z2,1024,_1?e:void 0),Z1=!0,k1.envAO.value=N2}if(A)c2(),A2=""}if(A)x2();else k1.envNearInfo.value.z=0;if(V1=!1,S1(),!g&&A)g=!0,setTimeout(()=>(globalThis.requestIdleCallback||setTimeout)(K1,{timeout:3000}),4000)}function Q8(Q,A){let{background:w,overrideMaterial:y}=$,Q1=J.getRenderTarget();$.background=p1,$.overrideMaterial=u;let _1=X.group;if(_1)_1.visible=!1;if(J.setRenderTarget(Q),J.render($,A),_1)_1.visible=!0;$.overrideMaterial=y;let z1=k1.envShadow.value,e1=k1.envShadowNear.value;k1.envShadow.value=V2,k1.envShadowNear.value=V2,X.renderShadow?.(J,$,A),k1.envShadow.value=z1,k1.envShadowNear.value=e1,J.setRenderTarget(Q1),$.background=w}function x2(){let Q=s1(),A=1/0,w=-1/0,y=1/0,Q1=-1/0;for(let z2 of P)L1.copy(z2).applyMatrix4(j1.matrixWorldInverse),A=Math.min(A,L1.x),w=Math.max(w,L1.x),y=Math.min(y,L1.y),Q1=Math.max(Q1,L1.y);let _1=P.length?Math.max(192,Math.SQRT2**Math.ceil(2*Math.log2(1.8*Math.max(w-A,Q1-y)))):1/0,z1=Q>0?_1/Q/k1.envShadowTexel.value:1;if(z1>=0.75){k1.envNearInfo.value.z=0;return}k1.envNearInfo.value.w=u2(Math.log(0.75/z1),0,Math.log(1.875));let e1=_1/8,m1=Math.round((A+w)/2/e1)*e1,G2=Math.round((y+Q1)/2/e1)*e1,R2=_1+"/"+m1+"/"+G2;if(R2!==A2||!Y2){let z2=R2===l1&&Y2;if(!Y2)Y2=new d1.WebGLRenderTarget(Q,Q,{minFilter:d1.NearestFilter,magFilter:d1.NearestFilter,generateMipmaps:!1});A2=l1=R2,t1.position.copy(j1.position),t1.quaternion.copy(j1.quaternion),t1.updateMatrixWorld(),Object.assign(t1,{left:m1-_1/2,right:m1+_1/2,bottom:G2-_1/2,top:G2+_1/2,near:j1.near,far:j1.far}),t1.updateProjectionMatrix(),k1.envNearMatrix.value.multiplyMatrices(t1.projectionMatrix,t1.matrixWorldInverse),k1.envShadowNear.value=V2,k1.envNearInfo.value.z=0;let S2=V1;V1=V1&&Boolean(z2),e(Y2,(o2)=>Q8(o2,t1)),V1=S2,k1.envShadowNear.value=Y2.texture,k1.envNearInfo.value.x=Q}k1.envNearInfo.value.z=1}function c2(){g1.copy(k1.envSun.value),j1.position.copy(T1).addScaledVector(k1.envSun.value,6200),j1.lookAt(T1),j1.updateMatrixWorld();let Q=new d1.Box3().setFromPoints((Z2.length?Z2:D2).map((Q1)=>Q1.clone().applyMatrix4(j1.matrixWorldInverse))),A=Math.max(Q.max.x-Q.min.x,Q.max.y-Q.min.y,1)*1.01/J2.width+4/J2.width,w=Math.floor((Q.min.x-2)/A)*A,y=Math.floor((Q.min.y-2)/A)*A;Object.assign(j1,{left:w,right:w+A*J2.width,bottom:y,top:y+A*J2.height,near:Math.max(0.1,-Q.max.z-5),far:-Q.min.z+5}),j1.updateProjectionMatrix(),k1.envShadowMatrix.value.multiplyMatrices(j1.projectionMatrix,j1.matrixWorldInverse),k1.envShadowTexel.value=(j1.right-j1.left)/J2.width,e(J2,(Q1)=>Q8(Q1,j1))}function T2(){clearTimeout(F),T=null,z++,a=!1,E=null,H("env-report").replaceChildren(),H("weather-details").hidden=!0}function T8(){D=!1,U2(),V()}H("env-date").onchange=(Q)=>{if(k5(Q.target.value))K=Q.target.value;T8()},H("env-time").onchange=(Q)=>{let A=w5(Q.target.value);if(A!==null)M=A;T8()},H("env-slider").oninput=(Q)=>{M=Number(Q.target.value),T8()},H("env-weather").onchange=(Q)=>{if(T2(),R=Q.target.value==="auto",R)k=0,p8();else W=Q.target.value;U2(),V()},H("env-presets").onchange=(Q)=>{if(Q.target.value)K=K.slice(0,4)+"-"+N7[Q.target.value],Q.target.value="",T8()},H("env-live").onclick=()=>{if(D=!D,D)({date:K,minutes:M}=z3());U2(),V()},H("env-noon").onclick=()=>{M=p[2],T8()},H("env-night").onclick=()=>{M=1260,T8()};function w8(Q=""){let A=H("env-report");if(!C){A.textContent=Q;return}W=C.key,E=C.cloud,H("weather-readings").replaceChildren(...C.measurements.flatMap(([Q1,_1,z1])=>{let e1=document.createElement("dt"),m1=document.createElement("dd");return e1.textContent=Q1,m1.textContent=_1+z1,[e1,m1]})),H("weather-details").hidden=!1;let y=document.createElement("a");y.href="https://open-meteo.com/en/docs",y.target="_blank",y.rel="noreferrer",y.textContent="Open-Meteo",A.replaceChildren(y," · 校园网格 "+C.time.replace("T"," ")+" · "+C.label+" · "+C.temperature+" °C"+(Q?" · "+Q:""))}async function p8(){if(!R||!U()||document.hidden||a||Date.now()<k)return;a=!0;let Q=++z;w8(C?"更新中":"正在读取校园网格天气…");try{let A=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),w=await fetch("https://api.open-meteo.com/v1/forecast?"+A,{signal:AbortSignal.timeout(9000)});if(!w.ok)throw Error("weather");let{current:y}=await w.json();if(Q!==z)return;let Q1=N0(y);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(Q1.key!==W||Math.abs(Q1.cloud-(E??V3[W].cloud))>0.03))T={from:k1.envWeather.value.clone(),start:performance.now()};C=Q1;try{localStorage.setItem(b,JSON.stringify(y))}catch{}k=Date.now()+900000,w8(),U2()}catch{if(Q!==z)return;k=Date.now()+120000,w8(C?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(Q===z)a=!1}}H("env-grid").onclick=()=>{T2(),R=!0,k=0,p8(),U2(),V()};let b8=H("env-button"),m8=H("env-panel");function V8(Q){u3(m8,b8,Q)}b8.onclick=()=>V8(b8.getAttribute("aria-expanded")!=="true"),b8.addEventListener("keydown",(Q)=>{if(Q.key==="Escape")V8(!1)}),H("view").parentElement.addEventListener("pointerdown",(Q)=>{if(!m8.hidden&&!m8.contains(Q.target)&&!b8.contains(Q.target)&&!(y3()&&Q.target.closest("#orbit-canvas,#pins"))&&!Q.target.closest(".zoom,.orientation"))V8(!1)}),m8.addEventListener("keydown",(Q)=>{if(Q.key==="Escape")V8(!1),b8.focus()});let e8=()=>{if(!U()||document.hidden)return;if(p8(),!D)return;let Q=z3();if(Q.date!==K||Q.minutes!==M)({date:K,minutes:M}=Q),U2()};return setInterval(e8,1e4),document.addEventListener("visibilitychange",e8),U2(),{renderShadow:t2,suspend(){I.suspend(),clearTimeout(v),v=setTimeout(()=>{g=!1;for(let Q of j.splice(0))Q.dispose()},1e4),clearTimeout(F),T=null},resume(){clearTimeout(v),I.resume()},invalidate(){L=!0,Y1=-1,U2()},recast(){U1=!0,Y1=-1,U2()},motion(Q){i1=Q},focus(Q,A){if(!c.equals(A.matrixWorld)||A.zoom!==m)c.copy(A.matrixWorld),m=A.zoom,h=performance.now();if(O2.dataset.tone==="sky"&&i.apparent<16&&i.apparent>-9){let o2=Math.atan2(A.position.x-Q.x,A.position.z-Q.z),$8=Math.cos(o2)*k1.envSun.value.x-Math.sin(o2)*k1.envSun.value.z,j2=Math.round(50+$8*64);if(j2!==B2)B2=j2,O2.style.setProperty("--sun-side",j2+"%")}let w=(A.right-A.left)/A.zoom,y=(A.top-A.bottom)/A.zoom;if(k1.envSpan.value=y,P.length=0,A.matrixWorld.extractBasis(f1,h1,C1),C1.negate(),C1.y<-0.05)for(let o2 of[A.left,A.right])for(let $8 of[A.top,A.bottom])for(let j2 of[-4,30]){let s2=L1.copy(A.position).addScaledVector(f1,o2/A.zoom).addScaledVector(h1,$8/A.zoom);P.push(s2.clone().addScaledVector(C1,(Q.y+j2-s2.y)/C1.y))}let Q1=1/Math.max(0.33,(A.position.y-Q.y)/A.position.distanceTo(Q)),_1=Math.max(w,y*Q1)+Math.min(1100,150/Math.max(0.07,k1.envSun.value.y)),z1=[320,640,1280,2560].find((o2)=>o2>=_1),e1=Math.min(1,Math.max(0,Math.log(_1/400)/Math.log(3.2)));N2=1-e1*e1*(3-2*e1);let m1=z1?Math.round(Q.x/(z1*0.75))*z1*0.75:0,G2=z1?Math.round(Q.z/(z1*0.75))*z1*0.75:0,R2=[z1,m1,G2].join("/");if(R2!==D1){if(D1=R2,L=!0,Z1=!1,Z2.length=0,a1=z1||0,z1)for(let o2 of[-z1,z1])for(let $8 of[-z1,z1])for(let j2 of[-20,150])Z2.push(new d1.Vector3(m1+o2,j2,G2+$8))}k1.envFocus.value.copy(Q),k1.envEye.value.copy(W7.subVectors(Q,A.position).normalize());let z2=39.992-Q.z/111034.48,S2=116.304+Q.x/85403.82;if(Math.max(Math.abs(z2-t),Math.abs(S2-W1))>=0.0001)t=z2,W1=S2,U2(),clearTimeout(s),s=setTimeout(()=>{if(q&&i.apparent>0&&g1.angleTo(k1.envSun.value)>0.0004)L=!0,Y()},180)},physical(Q){q=Q,k1.envPhysical.value=Number(Q),L=!0,U2()},write(Q){if(!D)Q.set("date",K),Q.set("time",B3(M));if(!R)Q.set("weather",W);if(!R&&E!==null)Q.set("cloud",E)},restore(Q){let A=R;T2();let w=Number(Q.get("cloud"));if(Q.has("cloud")&&Number.isFinite(w)&&w>=0&&w<=1)E=w;let y=w5(Q.get("time")),Q1=k5(Q.get("date"))?Q.get("date"):null;if(D=y===null&&!Q1,{date:K,minutes:M}=z3(),Q1)K=Q1;if(y!==null)M=y;if(R=!Object.hasOwn(V3,Q.get("weather")),W=R?C?.key||"clear":Q.get("weather"),R){if(E=C?.cloud??null,!A)k=0;w8(C?"":Date.now()<k?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),p8()}U2()}}}import*as _2 from"three";function b5($,J){let X=new Int16Array(J);if(X.length!==$.cols*$.rows)throw Error("Terrain dimensions");for(let U=1;U<$.cols;U++)X[U]+=X[U-1];for(let U=1,I=$.cols;U<$.rows;U++)for(let O=0;O<$.cols;O++,I++)X[I]+=X[I-$.cols]+(O?X[I-1]-X[I-$.cols-1]:0);let[G,_]=$.bounds,Y=$.step,V=(U,I,O)=>Math.max(I,Math.min(O,U));function H(U,I){let O=V((U-G)/Y,0,$.cols-1.00001),K=V((I-_)/Y,0,$.rows-1.00001),M=Math.floor(O),W=Math.floor(K),D=W*$.cols+M,q=O-M,L=K-W;if(q+L<=1)return(X[D]+(X[D+1]-X[D])*q+(X[D+$.cols]-X[D])*L)/100;let T=D+$.cols+1;return(X[T]+(X[T-1]-X[T])*(1-q)+(X[T-$.cols]-X[T])*(1-L))/100}return{h:X,height:H}}import*as W0 from"three";var f5=new Map;function h3($){let J=f5.get($);if(!J||J.retryAt&&Date.now()>=J.retryAt)J={retryAt:0},J.promise=X8("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((X)=>{return X.anisotropy=8,X}).catch((X)=>{throw J.retryAt=Date.now()+30000,X}),f5.set($,J);return J.promise}var M0={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function y5(){k1.envTier.value=y2().surfaceDetail?A3.indexOf(a2.tier):0}y5();H8(y5);function u5($=y2()){let J=$.textureSize>=1024;return{albedo:J?"materials-1k":"materials-preview",normal:J?"materials-normal-1k":null}}var G7=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],D7=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],h5={materialInfo:{value:G7.map(($)=>new W0.Vector4(...$))},materialMean:{value:D7.map(($)=>new W0.Vector4(...$))}},p5=`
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
`;import*as W2 from"three";async function U0($="art/3d/"){let J=(u,$1)=>h2($+u,{read:$1,fetcher:M8}),X=new W2.TextureLoader,G=["geography","sinolc"].map((u)=>I3($+u+"-first.webp")||$+u+".webp"),_=(u)=>L8(($1)=>X8(u,$1?{cache:"reload"}:void 0)),Y=$==="art/tsinghua/",[V,H,U,I,O,K,M,W]=await Promise.all([J("geography.json","json"),h2(H0($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:M8}),...G.map(_),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((u)=>_($+u)),Y?_($+"ground-extent.png"):null]),D=new W2.DataTexture(new Uint8Array([0,0,0,255]),1,1);if(D.needsUpdate=!0,W)W.format=W2.RedFormat,W.flipY=!1,W.generateMipmaps=!1,W.minFilter=W2.LinearFilter,W.magFilter=W2.LinearFilter,W.needsUpdate=!0;let q=()=>{},L=new Set;function T(u,$1,p1=!1){if(L.has(u))return;L.add(u),X.load($+$1,(T1)=>{if(T1.flipY=!1,T1.generateMipmaps=!1,T1.minFilter=W2.NearestFilter,T1.magFilter=W2.NearestFilter,p1)T1.format=W2.RedFormat;T1.needsUpdate=!0,f[u].value=T1,q()},void 0,()=>L.delete(u))}let{h:F,height:E}=b5(V,H),[z,R,k,C]=V.bounds,a=V.step,b=new Float32Array(F.length*3);for(let u=0;u<V.rows;u++)for(let $1=0;$1<V.cols;$1++){let p1=u*V.cols+$1;b[3*p1]=z+a*$1,b[3*p1+1]=F[p1]/100,b[3*p1+2]=R+a*u}let t=new W2.BufferAttribute(b,3),W1=new Int16Array(F.length*3);for(let u=0;u<V.rows;u++)for(let $1=0;$1<V.cols;$1++){let p1=u*V.cols+$1,T1=$1>0?p1-1:p1,V2=$1<V.cols-1?p1+1:p1,O2=u>0?p1-V.cols:p1,B2=u<V.rows-1?p1+V.cols:p1,D2=(F[T1]-F[V2])/(100*a*(V2-T1||1)),Z2=(F[O2]-F[B2])/(100*a*((B2-O2)/V.cols||1)),a1=Math.hypot(D2,1,Z2);W1[3*p1]=Math.round(D2/a1*32767),W1[3*p1+1]=Math.round(32767/a1),W1[3*p1+2]=Math.round(Z2/a1*32767)}let n=new W2.BufferAttribute(W1,3,!0);for(let u of[I,O,K,M])u.format=W2.RedFormat;for(let u of[U,I,O,K,M])u.flipY=!1,u.generateMipmaps=!1,u.minFilter=W2.NearestFilter,u.magFilter=W2.NearestFilter,u.needsUpdate=!0;if(G.some((u)=>u.includes("-first.webp")))H3.then(()=>Promise.all(["geography","sinolc"].map((u)=>_($+u+".webp")))).then(([u,$1])=>{$1.format=W2.RedFormat;for(let p1 of[u,$1])p1.flipY=!1,p1.generateMipmaps=!1,p1.minFilter=W2.NearestFilter,p1.magFilter=W2.NearestFilter,p1.needsUpdate=!0;f.cover.value.dispose(),f.sino.value.dispose(),f.cover.value=u,f.sino.value=$1,q()},(u)=>console.warn("Full class rasters",$,u));let p=!1,i=!1,f={...k1,lawnField:{value:D},lawnReady:{value:0},sportCover:{value:M},sportGrain:{value:D},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:D},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new W2.Vector3(1,1,1))},sceneClass:{value:K},sino:{value:I},evidence:{value:O},compareWater:{value:!1},satellite:{value:D},baseline:{value:0},outlines:{value:!0},cover:{value:U},chm:{value:D},bounds:{value:new W2.Vector4(z,R,k-z,C-R)},base:{value:V.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1},groundExtent:{value:W||D}},Y1=$==="art/tsinghua/"?{REGIONAL:1}:{},G1=new W2.ShaderMaterial({uniforms:f,defines:Y1,vertexShader:`
    uniform vec4 bounds;varying vec3 ground,smoothNormal;varying vec2 mapUV;
    void main(){ground=position;smoothNormal=normal;mapUV=(position.xz-bounds.xy)/bounds.zw;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    ${e2}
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
    }`}),o=new W2.Group,B1=72,J1=[],H1=new Uint32Array((V.cols-1)*(V.rows-1)*6),x=0,N1=new W2.BufferAttribute(H1,1);for(let u=0;u<V.rows-1;u+=B1)for(let $1=0;$1<V.cols-1;$1+=B1){let p1=Math.min($1+B1,V.cols-1),T1=Math.min(u+B1,V.rows-1),V2=x,O2=1/0,B2=-1/0;for(let a1=u;a1<=T1;a1++)for(let N2=$1;N2<=p1;N2++){let Z1=a1*V.cols+N2;if(O2=Math.min(O2,F[Z1]),B2=Math.max(B2,F[Z1]),a1===T1||N2===p1)continue;H1[x++]=Z1,H1[x++]=Z1+V.cols,H1[x++]=Z1+1,H1[x++]=Z1+V.cols,H1[x++]=Z1+V.cols+1,H1[x++]=Z1+1}let D2=new W2.BufferGeometry;D2.setAttribute("position",t),D2.setAttribute("normal",n),D2.setIndex(N1),D2.setDrawRange(V2,x-V2),D2.boundingBox=new W2.Box3(new W2.Vector3(z+$1*a,O2/100,R+u*a),new W2.Vector3(z+p1*a,B2/100,R+T1*a)),D2.boundingSphere=D2.boundingBox.getBoundingSphere(new W2.Sphere);let Z2=new W2.Mesh(D2,G1);J1.push(Z2),o.add(Z2)}let A1=new W2.ShaderMaterial({uniforms:f,defines:{...Y1,SOLID:1},vertexShader:G1.vertexShader,fragmentShader:G1.fragmentShader}),x1=[];for(let u=0;u<V.rows-1;u+=B1)for(let $1=0;$1<V.cols-1;$1+=B1)x1.push([$1,u,Math.min($1+B1,V.cols-1),Math.min(u+B1,V.rows-1)]);k8.then(()=>I7(U.image)).then((u)=>{if(!u)return;let $1=x1.map(([T1,V2,O2,B2])=>{let D2=Math.max(0,Math.floor(T1/(V.cols-1)*u.width)-1),Z2=Math.min(u.width-1,Math.ceil(O2/(V.cols-1)*u.width)+1),a1=Math.max(0,Math.floor(V2/(V.rows-1)*u.height)-1),N2=Math.min(u.height-1,Math.ceil(B2/(V.rows-1)*u.height)+1);for(let Z1=a1>>4;Z1<=N2>>4;Z1++)for(let D1=D2>>4;D1<=Z2>>4;D1++)if(!u.full[Z1*u.cols+D1])return!1;return!0});if(!$1.some(Boolean))return;let p1=new W2.Mesh(new W2.BufferGeometry,A1);p1.geometry.setAttribute("position",new W2.Float32BufferAttribute(new Float32Array(9),3)),p1.geometry.setAttribute("normal",new W2.Float32BufferAttribute(new Float32Array(9),3)),p1.frustumCulled=!1,n8(p1,()=>{p1.geometry.dispose(),J1.forEach((T1,V2)=>{if($1[V2])T1.material=A1}),q()})}).catch((u)=>console.warn("Ground coverage",u));let b1=new W2.BufferGeometry;b1.setAttribute("position",t),b1.setAttribute("normal",n),b1.setIndex(N1),b1.boundingBox=J1.reduce((u,$1)=>u.union($1.geometry.boundingBox),new W2.Box3),b1.boundingSphere=b1.boundingBox.getBoundingSphere(new W2.Sphere);let $2=new W2.Mesh(b1,G1);$2.visible=!1,o.add($2);let J2=new Map;function j1(u){if(J2.has(u))return J2.get(u);let $1=Math.ceil((V.cols-1)/u),p1=Math.ceil((V.rows-1)/u),T1=new Uint32Array($1*p1*6),V2=0;for(let B2=0;B2<V.rows-1;B2+=u)for(let D2=0;D2<V.cols-1;D2+=u){let Z2=Math.min(D2+u,V.cols-1),a1=Math.min(B2+u,V.rows-1),N2=B2*V.cols+D2,Z1=B2*V.cols+Z2,D1=a1*V.cols+D2,s=a1*V.cols+Z2;T1[V2++]=N2,T1[V2++]=D1,T1[V2++]=Z1,T1[V2++]=D1,T1[V2++]=s,T1[V2++]=Z1}let O2=new W2.BufferAttribute(T1.subarray(0,V2),1);return J2.set(u,O2),O2}return{mesh:o,height:E,info:V,thematic:f,merge(u,$1=1){let p1=$1===!0?2:$1||1,T1=p1>1?j1(p1):N1;if(b1.index!==T1)b1.setIndex(T1);if($2.visible===u)return;$2.visible=u;for(let V2 of J1)V2.visible=!u},detail(u,$1,p1){if(u<0.6&&!i)i=!0,L8(()=>X8($+"lawn-field.webp",{priority:"low"})).then((T1)=>{T1.format=W2.RedFormat,T1.generateMipmaps=!1,T1.minFilter=W2.LinearFilter,T1.magFilter=W2.LinearFilter,T1.needsUpdate=!0,f.lawnField.value=T1,f.lawnReady.value=1,q()}).catch(()=>{i=!1});if(u>=0.16||f.sportReady.value||p)return;if(!V.sportsBounds?.some(([T1,V2,O2,B2])=>$1.x+p1>=T1&&$1.x-p1<=O2&&$1.z+p1>=V2&&$1.z-p1<=B2))return;p=!0,h3("athletics-grain").then((T1)=>{f.sportGrain.value=T1,f.sportReady.value=1,q()}).catch(()=>{}).finally(()=>{p=!1})},onChange(u){q=u},set(u,$1){if(u==="baseline"&&$1===1)T("satellite","sentinel-rgb.webp");if(u==="canopyHeights"&&$1)T("chm","canopy.png",!0);if((u==="contours"||u==="districtView")&&$1)T("districtTex","districts.png");f[u].value=$1}}}async function I7($){let J=$?.width,X=$?.height;if(!J||!X||typeof OffscreenCanvas!=="function")return null;let G=Math.ceil(J/16),_=Math.ceil(X/16),Y=new Uint8Array(G*_).fill(1),V=128,H=new OffscreenCanvas(J,V),U=H.getContext("2d",{willReadFrequently:!0});if(!U)return null;for(let I=0;I<X;I+=V){let O=Math.min(V,X-I);U.clearRect(0,0,J,V),U.drawImage($,0,I,J,O,0,0,J,O);let K=U.getImageData(0,0,J,O).data;for(let M=0;M<O;M++){let W=(I+M>>4)*G,D=M*J*4;for(let q=0;q<J;q++)if(K[D+q*4+3]<1)Y[W+(q>>4)]=0}await new Promise((M)=>setTimeout(M,0))}return{width:J,height:X,cols:G,full:Y}}import*as F2 from"three";function m5($,J){let{band:X,stroke:G,crossing:_,polygon:Y,guideArrow:V}=J;for(let H of $){let L=function(F,E,z){if(!q.has(F))q.set(F,{type:E,points:[]});q.get(F).points.push(z)},T=function(F=new Set){for(let[E,z]of q)if(!F.has(E)){if(z.points.length>=2)G(z.type,z.points);q.delete(E)}},U=H.sections,I=H.axis==="x",O=H.name==="成府路",K=(F,E)=>I?[F,E]:[E,F],M=(F)=>H.openings.some(([E,z])=>F>=E&&F<=z),W=(F,E,z)=>{let[R,k,C,a,b]=F;return K(R,E<0?k+(C-k)*z:a+(b-a)*z)};for(let F of H.links){let E=F.kind==="footway",z=F.kind==="cycleway";J.link(F.points,E?2.2:z?3.3:F.kind==="service"?4.2:6,E?"#b9b2a2":z?"#93958d":"#777a76",E?2:1)}let D=(F,E)=>H.shoulderOpenings[F].some(([z,R])=>E>=z&&E<=R),q=new Map;for(let F=0;F<U.length;F++){let b=function(t,W1,n){a.add(t),L(t,W1,n)},[E,z,R,k,C]=U[F];if(F){let[t,W1,n,p,i]=U[F-1],f=(E+t)/2,Y1=(G1,o,B1,J1,H1,x,N1)=>X(K(t,G1),K(t,o),K(E,B1),K(E,J1),H1,x,N1);Y1(W1,i,C,z,"#757775",0.09,1);{if(!M(f)&&(p-n>0.45||k-R>0.45)){if(Y1(n,p,k,R,O?"#b5b2a5":"#7b9055",0.115,O?2:5),!O&&p-n>1.2&&k-R>1.2)Y1(n,n+0.2,R+0.2,R,"#b7b2a3",0.125,0),Y1(p-0.2,p,k,k-0.2,"#b7b2a3",0.125,0)}if(!I&&!D(1,f)){let G1=(o)=>o<135?1.15+0.8*Math.max(0,(o+460)/595):2.1;Y1(i,i+G1(t),C+G1(E),C,"#b8ad9c",0.074,2)}else if(O)for(let G1 of[-1,1]){if(D(G1<0?0:1,f))continue;let o=G1<0?W1:i,B1=G1<0?z:C;Y1(o,o+G1*1.5,B1+G1*1.5,B1,"#a4a58a",0.092,1),Y1(o+G1*1.5,o+G1*4.7,B1+G1*4.7,B1+G1*1.5,"#999a93",0.087,1)}}}if(M(E)){T();continue}let a=new Set;if(k-R<0.45)b("center","opposing",K(E,(k+R)/2));for(let t of[-1,1]){let W1=t<0?z:C;if(!D(t<0?0:1,E))b("edge"+t,"edge",K(E,W1-t*0.28));if(H.dividedRuns.some(([p,i,f])=>p===t&&E>=i&&E<=f)){let p=H.dividedLanes;for(let i=1;i<p;i++)b(t+"lane"+i,"lane",W(U[F],t,i/p))}else if(I)b("cycle"+t,"edge",K(E,W1-t*2.65));if(F%22===12){let p=(I?1:-1)*t;V(W(U[F],t,0.5),I?[p,0]:[0,p])}}T(a)}T();for(let F of H.crossingStations){let E=U.findIndex((b)=>b[0]>=F);if(E<=0)continue;let z=U[E-1],R=U[E],k=(F-z[0])/(R[0]-z[0]),C=(b)=>z[b]+k*(R[b]-z[b]),a=C(3)-C(2)>1?[[C(1),C(2)],[C(3),C(4)]]:[[C(1),C(4)]];for(let[b,t]of a)_([K(F,b+0.25),K(F,t-0.25)],4);for(let b of[-1,1]){let t=(I?1:-1)*b,W1=F-t*4.1,n=b<0?C(1):C(3),p=b<0?C(2):C(4);G("stop",[K(W1,n+0.25),K(W1,p-0.25)])}}if(!I){let F=U.find((C)=>C[0]>=144),E=U.find((C)=>C[0]>=168),z=(F[2]+F[3])/2,R=(E[2]+E[3])/2,k=(C)=>K(F[0]+(E[0]-F[0])*C,z+(R-z)*C);for(let C=1;C<11;C++){let a=C/11,[b,t]=k(a),W1=a*1.75;Y([[b-W1,t+0.85],[b+W1,t-0.85],[b+W1,t-0.55],[b-W1,t+1.15]],"#e2decd",0.158)}}}}function c5($,J){let{stroke:X,polygon:G,profile:_,atDistance:Y,flat:V,quad:H,beam:U}=J;for(let I of $.edges)X("seam",I);for(let I of $.observedEdges)X("curbJoint",I);for(let I of $.parking)G(I.ring,"#96948b",0.074);for(let I of $.bikes)G(I.ring,"#b2aa9b",0.074);for(let I of $.parking)for(let O of I.rows)X("parking",O);for(let I of $.bikes)for(let[O,K]of I.rows){let M=V(...O,0.73),W=V(...K,0.73);U(V(...O,0.07),M,0.052,"#827e72"),U(M,W,0.052,"#a29e92"),U(W,V(...K,0.07),0.052,"#827e72")}for(let I of $.stairs){let O=_(I.points,1.25),K=O.at(-1).d,M=I.count||Math.max(2,Math.round(K/0.43)),W=(L,T)=>[-1,1].map((F)=>V(L.x+F*L.nx*I.width/2,L.z+F*L.nz*I.width/2,T)),D=W(O[0],0.085),q;for(let L=1;L<=M;L++){let T=W(Y(O,L*K/M),0.085),F=Math.max(...[...D,...T].map((z)=>z[1])),E=([z,,R],k)=>[z,k,R];if(H(E(D[0],F),E(D[1],F),E(T[1],F),E(T[0],F),L%2?"#b1aa97":"#b9b19e"),q!==void 0)H(E(D[0],q),E(D[1],q),E(D[1],F),E(D[0],F),"#948d7c");q=F,D=T}}for(let I of $.fixtures){let[O,K]=I.p;if(I.type==="bollard"){U(V(O,K,0.04),V(O,K,0.85),0.18,"#787971");continue}let[M,W]=I.dir,D=(q,L,T)=>V(O+q*M-L*W,K+q*W+L*M,T);if(U(D(-3.4,0,0),D(-3.4,0,2.9),0.12,"#6f777a"),H(D(-3.4,-0.05,1.7),D(-3.4,0.55,1.7),D(-3.4,0.55,2.85),D(-3.4,-0.05,2.85),"#c9cfd2"),U(D(-3.4,0.25,2.86),D(-3.4,0.25,2.98),0.62,"#3f6f9a"),I.shelter){for(let E of[-2.8,0,2.8])U(D(E,0.95,0),D(E,0.95,2.55),0.1,"#737a7d"),U(D(E,-0.19999999999999998,0),D(E,-0.19999999999999998,2.55),0.08,"#737a7d");let F=(E,z,R)=>D(E,z,R);H(F(-3.1,-0.6,2.75),F(3.1,-0.6,2.75),F(3.1,1.2,2.75),F(-3.1,1.2,2.75),"#c8cbca"),H(F(-3.1,-0.6,2.55),F(3.1,-0.6,2.55),F(3.1,1.2,2.55),F(-3.1,1.2,2.55),"#8e9394");for(let[E,z,R,k]of[[-3.1,-0.6,3.1,-0.6],[-3.1,1.2,3.1,1.2],[-3.1,-0.6,-3.1,1.2],[3.1,-0.6,3.1,1.2]])H(F(E,z,2.55),F(R,k,2.55),F(R,k,2.75),F(E,z,2.75),"#aeb2b2");H(D(-2.8,0.95,0.25),D(2.8,0.95,0.25),D(2.8,0.95,2.2),D(-2.8,0.95,2.2),"#93a3a6");for(let E of[0.83,1.0699999999999998])H(D(2.15,E,0.1),D(2.8,E,0.1),D(2.8,E,2.1),D(2.15,E,2.1),"#d9dcd4");H(D(2.15,0.83,2.1),D(2.8,0.83,2.1),D(2.8,1.0699999999999998,2.1),D(2.15,1.0699999999999998,2.1),"#9ea3a3")}if(I.bench||I.shelter)U(D(-1.6,0.55,0.46),D(1.6,0.55,0.46),0.38,"#8a8f90")}}var p3={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function G0($,J){if($.length<2)return $;let[X,G]=J||(([M,W])=>[W[1]-M[1],M[0]-W[0]])([$[0],$.at(-1)]),_=Math.hypot(X,G),Y=X/_,V=G/_,H=-V,U=Y,I=0;for(let[M,W]of $)I+=M*Y+W*V;I/=$.length;let O=$.map(([M,W])=>M*H+W*U),K=[Math.min(...O),Math.max(...O)];if($[0][0]*H+$[0][1]*U>$.at(-1)[0]*H+$.at(-1)[1]*U)K.reverse();return K.map((M)=>[I*Y+M*H,I*V+M*U])}function d5($,J,X=p3.crosswalk.depth,G){let{bar:_,gap:Y}=p3.crosswalk,V=$.at(-1).d,H=Math.floor((V+Y)/(_+Y)),U=(V-(H-1)*(_+Y))/2,I=[];for(let O=0;O<H;O++){let K=J($,U+O*(_+Y)),[M,W]=G||[K.nx,K.nz],D=X/(2*Math.hypot(M,W));I.push([[-1,1].map((q)=>[K.x+q*M*D,K.z+q*W*D]),_])}return I}var _7={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function D0({center:$,direction:J,length:X,movement:G}){let _=Math.hypot(...J),Y=J[0]/_,V=J[1]/_;return _7[G].map(([H,U])=>[$[0]+X*(U*Y+H*V),$[1]+X*(U*V-H*Y)])}var K3="#eee9d9",l5="#c7c6b6",I0=new Map;function U8($){if(!I0.has($))I0.set($,[1,3,5].map((J)=>parseInt($.slice(J,J+2),16)/255));return I0.get($)}var o5="#6b6d6a",O7="#999791";async function n5(){let $=I3("art/environment/city-first.webp"),[J,X,G,_]=await Promise.all([h2("art/3d/surfaces.json",{fetcher:M8}),h2("data/zhongguancun-avenue.json",{fetcher:M8}),L8((H)=>X8($||"art/environment/city-preview.webp?v=16200",H?{cache:"reload"}:void 0)),L8((H)=>X8("art/environment/city-land.webp?v=3",H?{cache:"reload"}:void 0))]);G.anisotropy=4,k1.envCityMap.value=G,G.userData.standIn=Boolean($),k1.envLandMap.value=_;let Y=(H)=>h2(H,{read:"blob"}).then((U)=>new Response(U.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),V=k8.then(()=>Promise.all([Y("art/3d/paving.bin.gz"),Y("art/3d/bridge-decks.bin.gz"),h2("art/3d/footbridges.json")])).then(([H,U,I])=>({packed:H,deckBuffer:U,footbridges:I}));return{data:J,avenue:X,context:G,heavy:V}}function i5($,J,X,G,{data:_,avenue:Y,context:V,heavy:H},U){let I=V,{height:O}=J,K=new F2.Group,M=new F2.Group,W=new F2.Group,D=new Map;$.add(K,M),W.visible=!1,K.add(W);let[q,L,T,F]=a8,E=new F2.PlaneGeometry(T-q,F-L,180,150);E.rotateX(-Math.PI/2),E.translate((T+q)/2,0,(L+F)/2);let z=E.attributes.position;for(let f=0;f<z.count;f++)z.setY(f,G(z.getX(f),z.getZ(f))-0.7);let R=new F2.ShaderMaterial({uniforms:J.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}",fragmentShader:`${e2}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`}),k=new F2.Mesh(E,R);k.renderOrder=L5,$.add(k);let C=!1,a=0;if(I.userData.standIn)H3.then(()=>L8(()=>X8("art/environment/city-preview.webp?v=16200"))).then((f)=>{if(f.anisotropy=4,k1.envCityMap.value===I)k1.envCityMap.value=f,X();I.dispose(),I=f},(f)=>console.warn("City map",f));function b(f){let Y1=y2().textureSize>=1024?6:3;if(C||f>Y1||Date.now()<a)return;C=!0,_3.then(()=>X8("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((G1)=>{G1.anisotropy=4,k1.envCityMap.value=G1,I.dispose(),X()},()=>{C=!1,a=Date.now()+30000})}let t=[],W1=!1,p={data:_,roads:K,sports:M,outer:k,guide:W,detail:b,setWide:(f)=>{W1=f;for(let Y1 of t)Y1.setWide(f)}};Promise.all([H,o8()]).then(([f])=>Z3(()=>i(f))).catch((f)=>console.error("Campus surfaces",f));function i({packed:f,deckBuffer:Y1,footbridges:G1}){function o(N,j,g,v,r,M1=0,w1=null){let K1=N.id+":"+Math.floor(j[0]/175)+","+Math.floor(j[2]/175),e=D.get(K1);if(!e)e={group:N,p:[],c:[],k:[],a:[]},D.set(K1,e);if(e.p.push(...j,...g,...v),e.c.push(...r,...r,...r),e.k.push(M1,M1,M1),N===M)e.a.push(...w1?w1.flat():[0,0,0,0,0,0,0,0,0])}function B1(N,j,g){return[N,O(N,j)+g,j]}function J1(N,j,g,v,r,M1,w1=0,K1=null){o(N,j,g,v,M1,w1,K1&&[K1[0],K1[1],K1[2]]),o(N,j,v,r,M1,w1,K1&&[K1[0],K1[2],K1[3]])}let H1={groundExtent:U?.groundExtent??{value:null},extentBounds:U?.bounds??{value:new F2.Vector4(0,0,1,1)}},x=2,N1={value:0},A1=new F2.Vector2,x1=(N)=>new F2.ShaderMaterial({side:F2.DoubleSide,uniforms:{...J.thematic,...H1,...N?{linePixel:N1}:{}},defines:{...U?.groundExtent?{GROUND_EXTENT:1}:{},...N?{LINES:1}:{}},...N?{transparent:!0,depthWrite:!1,blending:F2.CustomBlending,blendEquation:F2.AddEquation,blendSrc:F2.SrcAlphaFactor,blendDst:F2.OneMinusSrcAlphaFactor,blendSrcAlpha:F2.ZeroFactor,blendDstAlpha:F2.OneFactor}:{},vertexShader:`
    attribute vec3 tint;attribute float surface;varying vec3 ink,p;varying float k;
    #ifdef LINES
    attribute vec3 across;uniform float linePixel;varying float cover;
    #endif
    void main(){
      p=position;ink=tint;k=surface;
      #ifdef LINES
      // Half width in metres against the half width LINE_PX pixels need here (linePixel: metres
      // per pixel of the orthographic view, 0 when unknown).
      float hw=length(across),need=.5*${x.toFixed(2)}*linePixel;cover=1.;
      if(hw>0. && hw<need){p+=across*(need/hw-1.);cover=hw/need;}
      #endif
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`
    ${e2}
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
    }`}),b1=x1(!1),$2=x1(!0);function J2(N,j,g){if(!g.isOrthographicCamera){N1.value=0;return}let v=N.getRenderTarget(),r=v?v.height:N.getDrawingBufferSize(A1).y;N1.value=(g.top-g.bottom)/g.zoom/Math.max(1,r)}function j1(N,j=2.4){let g=[],v=0;for(let r=1;r<N.length;r++){let[M1,w1]=N[r-1],[K1,e]=N[r],S1=K1-M1,L1=e-w1,f1=Math.hypot(S1,L1);if(f1<0.003)continue;let h1=Math.ceil(f1/j);for(let C1=0;C1<h1;C1++)g.push([M1+S1*C1/h1,w1+L1*C1/h1,v+f1*C1/h1]);v+=f1}if(v)g.push([...N.at(-1),v]);return g.map(([r,M1,w1],K1)=>{let e=g[Math.max(0,K1-1)],S1=g[Math.min(g.length-1,K1+1)],L1=S1[0]-e[0],f1=S1[1]-e[1],h1=Math.hypot(L1,f1)||1;return{x:r,z:M1,d:w1,nx:-f1/h1,nz:L1/h1}})}function u(N,j,g){let v=N.x+j*N.nx,r=N.z+j*N.nz;return[v,g===null?O(v,r):g,r]}function $1(N,j,g){let v={};for(let r of["x","z","nx","nz","d"])v[r]=N[r]+(j[r]-N[r])*g;return v}function p1(N,j,g,v,r,M1,w1=0,K1=null){let e=U8(r);for(let S1=1;S1<j.length;S1++){let L1=j[S1-1],f1=j[S1];if(f1.d<=L1.d)continue;for(let h1=L1.d;h1<f1.d-0.00001;){let C1=K1?K1[0]+K1[1]:1,E1=h1-Math.floor((h1+0.0000001)/C1)*C1,y1=!K1||E1<K1[0]-0.0000001,L2=K1?Math.min(f1.d,h1-E1+(y1?K1[0]:C1)):f1.d;if(y1){let I2=$1(L1,f1,(h1-L1.d)/(f1.d-L1.d)),n1=$1(L1,f1,(L2-L1.d)/(f1.d-L1.d)),E2=[[I2,-1],[I2,1],[n1,1],[n1,-1]],H2=E2.map(([q2,X2])=>{let p2=u(q2,g+X2*v/2,null);return p2[1]+=M1,p2});J1(N,...H2,e,w1,N===M?E2.map(([q2,X2])=>[q2.nx*X2*v/2,0,q2.nz*X2*v/2]):null)}h1=L2}}}function T1(N,j,g,v,r){let M1=new F2.Vector3(...j),w1=new F2.Vector3(...g),K1=w1.clone().sub(M1).normalize(),e=new F2.Vector3().crossVectors(K1,Math.abs(K1.y)>0.9?new F2.Vector3(1,0,0):new F2.Vector3(0,1,0)).normalize().multiplyScalar(v/2),S1=new F2.Vector3().crossVectors(K1,e).normalize().multiplyScalar(v/2),L1=(E1)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([y1,L2])=>E1.clone().addScaledVector(e,y1).addScaledVector(S1,L2).toArray()),f1=L1(M1),h1=L1(w1),C1=U8(r);for(let E1=0;E1<4;E1++)J1(N,f1[E1],f1[(E1+1)%4],h1[(E1+1)%4],h1[E1],C1);J1(N,...h1,C1)}let V2=new DataView(f);for(let N=0;N<V2.byteLength;N+=14){let j=V2.getUint16(N+12,!0),g=[0,4,8].map((v)=>B1(V2.getInt16(N+v,!0)/16,V2.getInt16(N+v+2,!0)/16,0.032));o(K,...g,U8(j===1?o5:j===4?"#a09b90":O7),j)}let O2=new DataView(Y1);for(let N=0;N<O2.byteLength;N+=40){if(O2.getUint8(N+39))continue;let j=[0,12,24].map((g)=>[0,4,8].map((v)=>O2.getFloat32(N+g+v,!0)));o(K,...j,[36,37,38].map((g)=>O2.getUint8(N+g)/255))}function B2(N,j){let g=1;while(g<N.length-1&&N[g].d<j)g++;let v=N[g-1],r=N[g];return $1(v,r,F2.MathUtils.clamp((j-v.d)/(r.d-v.d),0,1))}function D2(N,j,g=0){let v=p3[N];p1(K,j,g,v.width,v.color||K3,v.lift??0.158,0,v.pattern)}function Z2(N,j,g){for(let[v,r]of d5(j1(G0(N,g),1),B2,j,g))p1(K,j1(v,1),0,r,"#dedbcc",0.162)}function a1(N,j,g){let v=F2.ShapeUtils.triangulateShape(N.map(([r,M1])=>new F2.Vector2(r,M1)),[]);for(let r of v)o(K,...r.map((M1)=>B1(...N[M1],g)),U8(j))}let N2=Y.sections,Z1=(N)=>Y.openings.some(([j,g])=>N>=j&&N<=g);function D1(N,j,g){return B1(N,j,g)}function s(N,j){if(j<N2[0][0]||j>N2.at(-1)[0])return!1;let g=Math.min(N2.length-1,Math.round((j-N2[0][0])/2));return N>=N2[g][1]-0.45&&N<=N2[g][3]+0.45}function g1(N,j){let g=N.findIndex((w1)=>w1[0]>=j);if(g<=0)return g===0?N[0]:N.at(-1);let v=N[g-1],r=N[g],M1=(j-v[0])/(r[0]-v[0]);return v.map((w1,K1)=>w1+(r[K1]-w1)*M1)}let t1=Y.junction.verges;for(let N=1;N<N2.length;N++){let[j,g,,v]=N2[N-1],[r,M1,,w1]=N2[N];if(j<t1[0][0]||r>t1.at(-1)[0]||Z1((j+r)/2))continue;let[,K1,e]=g1(t1,j),[,S1,L1]=g1(t1,r);for(let[f1,h1,C1,E1]of[[K1,g,M1,S1],[v,e,L1,w1]])J1(K,B1(f1,j,0.052),B1(h1,j,0.052),B1(C1,r,0.052),B1(E1,r,0.052),U8("#9a958b"),2)}for(let N of Y.sides){let j=j1(N.points,1.7),g=N.kind==="footway",v=N.kind==="cycleway";p1(K,j,0,g?2.45:v?3.1:4.4,g?"#9c968c":v?"#878883":o5,0.067,g?2:1)}for(let N=1;N<N2.length;N++){let[j,g,v,r]=N2[N-1],[M1,w1,K1,e]=N2[N],S1=(L1,f1,h1,C1,E1,y1,L2)=>{let I2=Math.max(1,Math.ceil(Math.max(Math.abs(f1-L1),Math.abs(h1-C1))/2));for(let n1=0;n1<I2;n1++){let E2=n1/I2,H2=(n1+1)/I2;J1(K,D1(L1+(f1-L1)*E2,j,E1),D1(L1+(f1-L1)*H2,j,E1),D1(C1+(h1-C1)*H2,M1,E1),D1(C1+(h1-C1)*E2,M1,E1),U8(y1),L2)}};if(S1(g,v,K1,w1,0.09,"#767875",1),S1(v,r,e,K1,0.09,"#777975",1),!Z1((j+M1)/2))S1(v-0.22,v+0.22,K1+0.22,K1-0.22,0.16,"#c2baa1",0),S1(g-0.16,g+0.1,w1+0.1,w1-0.16,0.12,"#a8a596",0),S1(r-0.1,r+0.16,e+0.16,e-0.1,0.12,"#a8a596",0);if(N%28===0&&!Z1(j))for(let[L1,f1]of[[(g+v)/2,1],[(v+r)/2,-1]]){let h1=(E1,y1)=>B1(L1+y1,j+f1*E1,0.18),C1=U8("#afd6d9");J1(W,h1(-1.9,-0.18),h1(-1.9,0.18),h1(0.3,0.18),h1(0.3,-0.18),C1),o(W,h1(0.3,-0.72),h1(0.3,0.72),h1(2,0),C1)}}function s1(N){let j=Y.openings.find(([r,M1])=>N>=r&&N<=M1),[g,v]=j?[j[0]-20,j[1]+20]:[N-12,N+12];return[g1(N2,v)[2]-g1(N2,g)[2],v-g]}for(let N of Y.markings)if(N.type==="crosswalk"){let j=N.points.reduce((g,v)=>g+v[1],0)/N.points.length;Z2(N.points,N.depth,s1(j))}else if(N.type==="arrow")a1(D0(N),K3,0.16);else D2(N.type,j1(N.points,1.4));let Y2={profile:j1,atDistance:B2,flat:B1,crossing:Z2,polygon:a1,link:(N,j,g,v)=>p1(K,j1(N,1.8),0,j,g,0.068,v),stroke:(N,j)=>D2(N,j1(j,1.4)),beam:(N,j,g,v)=>T1(K,N,j,g,v),quad:(N,j,g,v,r)=>J1(K,N,j,g,v,U8(r)),band:(N,j,g,v,r,M1,w1)=>{let K1=Math.max(1,Math.ceil(Math.max(Math.hypot(j[0]-N[0],j[1]-N[1]),Math.hypot(g[0]-v[0],g[1]-v[1]))/2)),e=(S1,L1,f1)=>B1(S1[0]+(L1[0]-S1[0])*f1/K1,S1[1]+(L1[1]-S1[1])*f1/K1,M1);for(let S1=0;S1<K1;S1++)J1(K,e(N,j,S1),e(N,j,S1+1),e(v,g,S1+1),e(v,g,S1),U8(r),w1)},guideArrow:(N,j)=>{let g=D0({center:N,direction:j,length:3.6,movement:"through"}),v=F2.ShapeUtils.triangulateShape(g.map(([r,M1])=>new F2.Vector2(r,M1)),[]);for(let r of v)o(W,...r.map((M1)=>B1(...g[M1],0.18)),U8("#afd6d9"))}};m5(_.citySections,Y2),c5(_.campusStreets,Y2);function A2(N,j){return _.citySections.some((g)=>{let[v,r]=g.axis==="x"?[N,j]:[j,N];if(v<g.sections[0][0]||v>g.sections.at(-1)[0])return!1;let[,M1,,,w1]=g1(g.sections,v);return r>=M1-1&&r<=w1+1&&g.crossingStations.some((K1)=>Math.abs(K1-v)<9)})}function Q2(N,j){return _.citySections.some((g)=>{let[v,r]=g.axis==="x"?[N,j]:[j,N];if(v<g.sections[0][0]||v>g.sections.at(-1)[0])return!1;let[,M1,,,w1]=g1(g.sections,v);return r>=M1-6&&r<=w1+6})}let B=Y.markings.filter((N)=>N.type==="crosswalk").map((N)=>{let j=N.points.reduce((g,v)=>g+v[1],0)/N.points.length;return G0(N.points,s1(j))}),P=(N,j)=>B.some(([g,v])=>{let r=v[0]-g[0],M1=v[1]-g[1],w1=Math.max(0,Math.min(1,((N-g[0])*r+(j-g[1])*M1)/(r*r+M1*M1)));return Math.hypot(g[0]+r*w1-N,g[1]+M1*w1-j)<5});for(let{p:N,axis:j,width:g,marked:v}of _.crossings){let[r,M1]=N,[w1,K1]=j,e=-K1,S1=w1;if(s(r,M1)||P(r,M1)||A2(r,M1)||v==="location only"&&Q2(r,M1))continue;Z2([[r-e*g/2,M1-S1*g/2],[r+e*g/2,M1+S1*g/2]],3.3)}for(let N of _.imagePaint.filter((j)=>!s(...j.points[0])))p1(K,j1(N.points),0,N.width,N.color,0.121);for(let[,N]of _.curbs){let j=j1(N,1);for(let g=1;g<j.length;g++){let v=j[g-1],r=j[g];T1(K,[v.x,O(v.x,v.z)+0.12,v.z],[r.x,O(r.x,r.z)+0.12,r.z],0.145,"#bab6a6")}}let l=[];for(let{p:N,axis:j,width:g}of _.signals){if(l.some((S1)=>Math.hypot(S1[0]-N[0],S1[1]-N[1])<9))continue;l.push(N);let[v,r]=j,M1=N[1]+v*(g/2+0.8),w1=N[0]-r*(g/2+0.8);if(s(...N)){let[,S1,,L1]=g1(N2,M1);w1=r>0?S1-0.7:L1+0.7}let K1=O(w1,M1);T1(K,[w1,K1,M1],[w1,K1+4.5,M1],0.14,l5);let e=[w1+r*2.8,K1+4.35,M1-v*2.8];T1(K,[w1,K1+4.35,M1],e,0.13,l5),T1(K,[e[0],e[1]-0.72,e[2]],e,0.3,"#404845");for(let S1=0;S1<3;S1++){let L1=[e[0]-v*0.17,e[1]-0.13-0.23*S1,e[2]-r*0.17];T1(K,L1,[L1[0]-v*0.05,L1[1],L1[2]-r*0.05],0.13,["#ad7465","#a79764","#688b75"][S1])}}let c=G,h={walk:U8("#8f928e"),fascia:U8("#bec1c0"),soffit:U8("#959a9a"),panel:U8("#c9cbc8"),inner:U8("#b3b5b2"),rail:"#7d878b",pier:"#c2bfb7",tread:U8("#aaa79e"),riser:U8("#8e8b83")},m=0.9,F1=1.15,P1=(N,j,g)=>[N[0]+j[0]*g,N[1]+j[1]*g],V1=(N,j)=>{let g=j[0]-N[0],v=j[1]-N[1],r=Math.hypot(g,v)||1;return[g/r,v/r]},U1=(N,j)=>[N[0],j,N[1]];function i1(N,j,g,v,r){let M1=[r[0]*0.08,r[1]*0.08],K1=[N[0]-M1[0],N[1]-M1[1]],e=[j[0]-M1[0],j[1]-M1[1]],S1=[N[0]+M1[0],N[1]+M1[1]],L1=[j[0]+M1[0],j[1]+M1[1]];J1(K,U1(S1,g-m*0.5),U1(L1,v-m*0.5),U1(L1,v+0.3),U1(S1,g+0.3),h.panel),J1(K,U1(K1,g),U1(e,v),U1(e,v+0.3),U1(K1,g+0.3),h.inner),J1(K,U1(S1,g+0.3),U1(L1,v+0.3),U1(e,v+0.3),U1(K1,g+0.3),h.panel);let f1=Math.hypot(j[0]-N[0],j[1]-N[1]),h1=Math.max(1,Math.round(f1/1.5));for(let C1=0;C1<=h1;C1++){let E1=C1/h1,y1=g+(v-g)*E1,L2=N[0]+(j[0]-N[0])*E1,I2=N[1]+(j[1]-N[1])*E1;T1(K,[L2,y1+0.3,I2],[L2,y1+F1,I2],0.06,h.rail)}for(let C1 of[0.7,F1])T1(K,[N[0],g+C1,N[1]],[j[0],v+C1,j[1]],C1===F1?0.07:0.045,h.rail)}function O1(N,j,g,v,r,M1=[!0,!0],w1=m){let K1=V1(N,j),e=[-K1[1],K1[0]],S1=r/2,L1=[N[0]+e[0]*S1,N[1]+e[1]*S1],f1=[N[0]-e[0]*S1,N[1]-e[1]*S1],h1=[j[0]+e[0]*S1,j[1]+e[1]*S1],C1=[j[0]-e[0]*S1,j[1]-e[1]*S1];J1(K,U1(L1,g),U1(h1,v),U1(C1,v),U1(f1,g),h.walk),J1(K,U1(L1,g-w1),U1(h1,v-w1),U1(C1,v-w1),U1(f1,g-w1),h.soffit);for(let[E1,y1]of[[L1,h1],[f1,C1]])J1(K,U1(E1,g),U1(y1,v),U1(y1,v-w1),U1(E1,g-w1),h.fascia);if(M1[0])i1(L1,h1,g,v,e);if(M1[1])i1(f1,C1,g,v,[-e[0],-e[1]])}function l1(N,j,g,v,r=m){let M1=[-j[1],j[0]],w1=v/2,K1=[N[0]+M1[0]*w1,N[1]+M1[1]*w1],e=[N[0]-M1[0]*w1,N[1]-M1[1]*w1];return J1(K,U1(K1,g),U1(e,g),U1(e,g-r),U1(K1,g-r),h.fascia),[K1,e]}function C2(N,j,g=0.7){let v=c(N[0],N[1]);if(j-v<0.3)return;T1(K,[N[0],v,N[1]],[N[0],j,N[1]],g,h.pier)}for(let N of G1?.bridges||[]){let j=N.width,g=-1/0;for(let K1 of N.decks)for(let e=1;e<K1.length;e++)for(let S1=0;S1<=1;S1+=0.05){let L1=K1[e-1][0]+(K1[e][0]-K1[e-1][0])*S1,f1=K1[e-1][1]+(K1[e][1]-K1[e-1][1])*S1;g=Math.max(g,c(L1,f1))}let v=g+5+m,r=(K1)=>K1[0].toFixed(1)+","+K1[1].toFixed(1),M1=new Map;for(let K1 of N.flights){if(!M1.has(r(K1.at)))M1.set(r(K1.at),[]);M1.get(r(K1.at)).push(K1)}let w1=new Map;for(let K1 of N.decks)for(let e of[K1[0],K1.at(-1)])w1.set(r(e),(w1.get(r(e))||0)+1);for(let K1 of N.decks)for(let e=1;e<K1.length;e++){let S1=K1[e-1],L1=K1[e],f1=V1(S1,L1),h1=[-f1[1],f1[0]],C1=[!1,!1];for(let[E1,y1,L2]of[[S1,-1,!0],[L1,1,!1]]){if(L2?e!==1:e!==K1.length-1)continue;let I2=M1.get(r(E1))||[],n1=w1.get(r(E1))>1,E2=I2.length?Math.max(...I2.map((X2)=>X2.width))+0.3:n1?j/2:0.4,H2=P1(E1,f1,y1*E2);if(O1(L2?H2:E1,L2?E1:H2,v,v,j,[!I2.some((X2)=>X2.dir[0]*h1[0]+X2.dir[1]*h1[1]>0.5),!I2.some((X2)=>X2.dir[0]*h1[0]+X2.dir[1]*h1[1]<-0.5)]),!n1){let[X2,p2]=l1(H2,f1,v,j);if(!I2.some((U2)=>U2.dir[0]*f1[0]*y1+U2.dir[1]*f1[1]*y1>0.5))i1(X2,p2,v,v,[f1[0]*y1,f1[1]*y1])}let q2=c(E1[0],E1[1]);T1(K,[E1[0]-h1[0]*j*0.25,q2,E1[1]-h1[1]*j*0.25],[E1[0]-h1[0]*j*0.25,v-m,E1[1]-h1[1]*j*0.25],0.8,h.pier),T1(K,[E1[0]+h1[0]*j*0.25,q2,E1[1]+h1[1]*j*0.25],[E1[0]+h1[0]*j*0.25,v-m,E1[1]+h1[1]*j*0.25],0.8,h.pier),T1(K,[E1[0]-h1[0]*j*0.42,v-m-0.35,E1[1]-h1[1]*j*0.42],[E1[0]+h1[0]*j*0.42,v-m-0.35,E1[1]+h1[1]*j*0.42],0.7,h.pier)}if(O1(S1,L1,v,v,j),e<K1.length-1){let E1=j/2,y1=L1,L2=[[-E1,-E1],[E1,-E1],[E1,E1],[-E1,E1]].map(([I2,n1])=>[y1[0]+f1[0]*I2+h1[0]*n1,y1[1]+f1[1]*I2+h1[1]*n1]);J1(K,...L2.map((I2)=>U1(I2,v+0.004)),h.walk),J1(K,...L2.map((I2)=>U1(I2,v-m)),h.soffit)}}for(let K1 of N.flights){let{dir:e,width:S1}=K1,L1=N.decks.find((x2)=>r(x2[0])===r(K1.at)||r(x2.at(-1))===r(K1.at)),f1=L1?r(L1[0])===r(K1.at)?V1(L1[1],L1[0]):V1(L1.at(-2),L1.at(-1)):e,C1=Math.abs(e[0]*-f1[1]+e[1]*f1[0])>0.5?P1(P1(K1.at,f1,S1/2+0.15),e,j/2):P1(K1.at,e,S1+0.3),E1=P1(C1,e,14),y1=v-c(E1[0],E1[1]),L2=Math.max(4,Math.round(y1/0.155)),I2=y1/L2,n1=0.3,E2=Math.floor(L2/2),H2=1.6,q2=(x2)=>x2*n1+(x2>E2?H2-n1:0),X2=[-e[1],e[0]],p2=S1/2,U2=(x2,c2,T2)=>[C1[0]+e[0]*x2+X2[0]*p2*T2,c2,C1[1]+e[1]*x2+X2[1]*p2*T2];for(let x2=0;x2<L2;x2++){let c2=v-(x2+1)*I2,T2=q2(x2),T8=x2===E2-1?q2(x2)+H2:q2(x2)+n1;J1(K,U2(T2,c2+I2,-1),U2(T2,c2+I2,1),U2(T2,c2,1),U2(T2,c2,-1),h.riser),J1(K,U2(T2,c2,-1),U2(T2,c2,1),U2(T8,c2,1),U2(T8,c2,-1),h.tread)}let t2=q2(L2-1)+n1;for(let x2 of[-1,1]){let c2=[C1[0]+X2[0]*p2*x2,C1[1]+X2[1]*p2*x2],T2=[c2[0]+e[0]*t2,c2[1]+e[1]*t2];J1(K,U1(c2,v),U1(T2,v-y1+I2),U1(T2,v-y1-0.35),U1(c2,v-0.75),h.fascia),i1(c2,T2,v,v-y1+I2,[X2[0]*x2,X2[1]*x2])}J1(K,U2(0,v-0.75,-1),U2(0,v-0.75,1),U2(t2,v-y1-0.35,1),U2(t2,v-y1-0.35,-1),h.soffit);let Q8=P1(C1,e,q2(E2)+H2/2);C2(Q8,v-y1/2-0.3,0.5)}for(let K1 of N.ramps){let{points:e,width:S1}=K1,L1=[0];for(let E1=1;E1<e.length;E1++)L1.push(L1[E1-1]+Math.hypot(e[E1][0]-e[E1-1][0],e[E1][1]-e[E1-1][1]));let f1=c(...e.at(-1))+0.05,h1=L1.at(-1),C1=(E1)=>v+(f1-v)*E1/h1;for(let E1=1;E1<e.length;E1++){let y1=e[E1-1],L2=e[E1],I2=C1(L1[E1-1]),n1=C1(L1[E1]),E2=Math.max(0.45,Math.min(m,Math.min(I2,n1)-c(...L2)));if(O1(y1,L2,I2,n1,S1,[!0,!0],Math.min(I2,n1)-Math.max(c(...y1),c(...L2))<1.6?Math.max(I2,n1)-Math.min(c(...y1),c(...L2)):E2),E1<e.length-1){let H2=V1(y1,L2),q2=L2,X2=S1/2,p2=[[q2[0]-H2[0]*X2-H2[1]*X2,q2[1]-H2[1]*X2+H2[0]*X2],[q2[0]+H2[0]*X2-H2[1]*X2,q2[1]+H2[1]*X2+H2[0]*X2],[q2[0]+H2[0]*X2+H2[1]*X2,q2[1]+H2[1]*X2-H2[0]*X2],[q2[0]-H2[0]*X2+H2[1]*X2,q2[1]-H2[1]*X2-H2[0]*X2]];J1(K,...p2.map((U2)=>U1(U2,n1+0.005)),h.walk)}}for(let E1 of K1.columns||[]){let y1=0,L2=1/0;for(let E2=0;E2<e.length;E2++){let H2=Math.hypot(e[E2][0]-E1[0],e[E2][1]-E1[1]);if(H2<L2)L2=H2,y1=E2}let I2=0,n1=1/0;for(let E2=1;E2<e.length;E2++){let H2=e[E2-1],q2=e[E2],X2=q2[0]-H2[0],p2=q2[1]-H2[1],U2=Math.hypot(X2,p2)||1,t2=Math.max(0,Math.min(1,((E1[0]-H2[0])*X2+(E1[1]-H2[1])*p2)/(U2*U2))),Q8=Math.hypot(H2[0]+X2*t2-E1[0],H2[1]+p2*t2-E1[1]);if(Q8<n1)n1=Q8,I2=L1[E2-1]+U2*t2}if(C1(I2)-c(E1[0],E1[1])>1.8)C2(E1,C1(I2)-m,0.55)}}}for(let[N,j]of _.sportsPaint)p1(M,j1(j,1.65),0,N,K3,0.082);for(let[N,j,g,v]of _.goals){let r=O((N[0]+j[0])/2,(N[1]+j[1])/2)+0.055,M1=(w1,K1,e=0)=>[w1[0]-g[0]*e,r+K1,w1[1]-g[1]*e];for(let w1 of[N,j])T1(M,M1(w1,0),M1(w1,v),0.1,K3),T1(M,M1(w1,v),M1(w1,v*0.77,1.1),0.07,K3),T1(M,M1(w1,v*0.77,1.1),M1(w1,0,1.5),0.07,K3);T1(M,M1(N,v),M1(j,v),0.1,K3),T1(M,M1(N,v*0.77,1.1),M1(j,v*0.77,1.1),0.07,K3)}let I1=new Map;for(let N of D.values()){if(!I1.has(N.group))I1.set(N.group,[]);I1.get(N.group).push({position:N.p,tint:N.c,surface:N.k,...N.group===M?{across:N.a}:{}})}for(let[N,j]of I1)t.push(N===M?S3(N,$2,j,{position:3,tint:3,surface:1,across:3}):S3(N,b1,j,{position:3,tint:3,surface:1}));M.traverse((N)=>{if(N.isMesh)N.onBeforeRender=J2});for(let N of t)N.setWide(W1);for(let N of[K,M])N.traverse((j)=>{if(j.isMesh)j.renderOrder=f3});D.clear(),X()}return p}import*as E3 from"three";function s5($,J,X,G,_,Y,V,H=[]){let U=window.CAMPUS,I=[],O=new E3.Vector3,K=null;function M(x){if(!V||x.button>0)return;K={id:x.currentTarget.dataset.id,x:x.clientX,y:x.clientY,pointer:x.pointerId},V.dispatchEvent(new PointerEvent("pointerdown",x)),x.preventDefault()}addEventListener("pointerup",(x)=>{if(!K||x.pointerId!==K.pointer)return;let{id:N1,x:A1,y:x1}=K;if(K=null,N1&&Math.hypot(x.clientX-A1,x.clientY-x1)<6)setTimeout(()=>_(N1))},!0),addEventListener("pointercancel",()=>{K=null});let W=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function D(x){let N1=J.get(x.id);if(N1){let x1=x.campus==="thu"&&x.point;return new E3.Vector3(x1?x1[0]:N1.origin[0],N1.bounds[4]+1.3,x1?x1[1]:N1.origin[2])}let A1=x.point;if(!A1){let x1=(x.x-U.screenOrigin[0])/2.1213203436,b1=(x.y-U.screenOrigin[1])/1.0606601718;A1=[(x1+b1)/2,(b1-x1)/2]}return new E3.Vector3(A1[0],G.height(...A1)+0.5,A1[1])}let q={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},L=Object.fromEntries(Object.entries(q).filter(([,x])=>x)),T=new Map;for(let x of $.values()){let N1=D(x);if(!Number.isFinite(N1.x)||!Number.isFinite(N1.z))continue;let A1=W.indexOf(x.district);T.set(x.id,{id:x.id,name:x.name,short:L[x.id],district:x.district,pt:N1,rank:X.has(x.id)||x.major?-1:A1<0?6:A1,known:!["未命名","待核","未核名","地图单体"].some((x1)=>x.name.includes(x1)),source:x.source,title:[x.name,...x.aliases||[]].join(" · ")})}let F=new Map,E=new Map,z=(x,N1)=>Math.floor(x/30)+","+Math.floor(N1/30);for(let x of T.values()){let N1=z(x.pt.x,x.pt.z);if(!E.has(N1))E.set(N1,[]);E.get(N1).push(x)}for(let x of T.values()){let N1=Math.floor(x.pt.x/30),A1=Math.floor(x.pt.z/30);for(let x1=-1;x1<=1;x1++)for(let b1=-1;b1<=1;b1++)for(let $2 of E.get(N1+x1+","+(A1+b1))||[]){if($2===x||x.name.length<2||$2.name.length<2||!(x.name.includes($2.name)||$2.name.includes(x.name)))continue;if((x.pt.x-$2.pt.x)**2+(x.pt.z-$2.pt.z)**2>900)continue;if(!F.has(x.id))F.set(x.id,[]);F.get(x.id).push($2.id)}}let R=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],k=[...T.values()].sort((x,N1)=>x.rank-N1.rank),C=R.map(([x,N1])=>T.has(x)?{...T.get(x),name:N1||T.get(x).name,priority:!0}:null).filter(Boolean),a=new Set(C.map((x)=>x.id)),b=k.filter((x)=>$.get(x.id)?.major&&!a.has(x.id)),t=420,W1={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},n=[...T.values()].filter((x)=>x.known&&((x.id in q)||(x.district in W1))&&!a.has(x.id)&&x.name.length>=2&&x.name.length<=12).map((x)=>({...x,weight:x.id in q?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(x.name)?0.8:W1[x.district]})),p=G.info.labels.map(([x,N1,A1])=>({pt:new E3.Vector3(x,A1-G.info.datum+0.12,N1),n:A1,name:A1+" m"})),i=G.info.laser.map(([x,N1,A1,x1,b1,$2,J2])=>({pt:new E3.Vector3(x,G.height(x,N1)+0.3,N1),name:A1.toFixed(2)+" m · "+x1,title:b1+" · "+$2+" · "+J2})),f=new Map,Y1=4,G1=[],o=0;function B1(x){let N1=performance.now();if(N1-o<300)return;o=N1;let A1=x.getBoundingClientRect();G1=[];for(let x1 of H){let b1=x1.getBoundingClientRect();if(b1.width&&b1.height&&!x1.closest("[hidden]"))G1.push([b1.left-A1.left,b1.top-A1.top,b1.right-A1.left,b1.bottom-A1.top])}}function J1(x,N1,A1,x1,b1,$2){let J2=x-A1/2-Y1,j1=x+A1/2+Y1,u=N1-x1-2,$1=N1+2;if(J2<0||j1>b1||u<0)return!1;return!G1.some(([p1,T1,V2,O2])=>J2<V2&&j1>p1&&u<O2&&$1>T1)}function H1(x,N1,A1,x1,b1){B1(N1);let{clientWidth:$2,clientHeight:J2}=N1,j1=b1.density==="major",u=[],$1=new Set,p1=new Set,T1=0,V2=$2<600,O2=$2<600?12:28,B2=$2<600?42:55;function D2(s,g1,t1=!1){if(!s)return;if(O.copy(s.pt),b1.flat&&g1==="name")O.y=G.height(O.x,O.z)+0.5;if(O.project(x),O.z<-1||O.z>1||Math.abs(O.x)>1||O.y<-1||!t1&&O.y>1)return;let s1=g1==="minor";if(s1)g1="name";let Y2=s1?V2?10:12:g1==="name"?V2?10.5:13:g1==="zone"?12:6.5,A2=g1==="name"?t1?18:6:16,Q2=(O.x+1)*$2/2,B=t1?Math.max(40,(1-O.y)*J2/2):(1-O.y)*J2/2,P=(s.name.length*Y2+A2)/2,l=g1==="name"?"marker"+(s.id===x1?" selected":s1?" minor":""):"height-label "+g1,c=l+(innerWidth>730?"|w|":"|n|")+s.name,h=f.get(c),m=h?h[0]/2+Y1:P;if(Q2<m||Q2>$2-m||B<(h?h[1]+2:23)||B<23||B>J2-8||h&&!J1(Q2,B,h[0],h[1],$2,J2))return;if(!t1&&j1&&g1==="name"&&(B<Math.min(80,J2*0.16)||B>J2-Math.min(95,J2*0.12)))return;let F1=s1?6:j1?O2:4,P1=s1?26:j1?B2:25;if(!t1&&($1.has(s.name)||F.get(s.id)?.some((l1)=>p1.has(l1))||u.some(([l1,C2,I1])=>Math.abs(l1-Q2)<I1+P+F1&&Math.abs(C2-B)<P1)))return;let V1=I[T1];if(!V1)V1=document.createElement("button"),V1.type="button",V1.onpointerdown=M,V1.onclick=(l1)=>{if((!V||l1.detail===0)&&V1.dataset.id)_(V1.dataset.id)},I.push(V1),Y.append(V1);if(T1++,V1.hidden)V1.hidden=!1;if(V1.className!==l)V1.className=l;if(V1.textContent!==s.name)V1.textContent=s.name;if(!h){let l1=[V1.offsetWidth,V1.offsetHeight];if(l1[0]>0){if(f.set(c,l1),!J1(Q2,B,l1[0],l1[1],$2,J2)){V1.hidden=!0,T1--;return}}}let U1=s.title||s.name,i1=s.id||"",O1=g1==="name"?0:-1;if(V1.title!==U1)V1.title=U1;if(V1.dataset.id!==i1)V1.dataset.id=i1;if(V1.tabIndex!==O1)V1.tabIndex=O1;if(V1.style.translate=Math.round(Q2)+"px "+Math.round(B)+"px",u.push([Q2,B,P]),g1==="name"){if($1.add(s.name),s.id)p1.add(s.id)}}let Z2=b1.density!=="none";if(Z2&&b1.zones)for(let s of b1.zones)D2(s,"zone");if(Z2){let s=T.get(x1),g1=b1.focusPin?.id===x1?b1.focusPin.pt:null,t1=s&&b1.top?.(x1);D2(s&&g1?{...s,pt:g1}:s&&t1>s.pt.y-1.3?{...s,pt:s.pt.clone().setY(t1+1.3)}:s,"name",!0)}if(b1.laser)for(let s of i)D2(s,"laser");if(b1.contours){for(let s of p)if(s.n%b1.interval===0)D2(s,"contour")}let a1=J.get(x1)?.bounds||$.get(x1)?.bounds,N2=a1?(s)=>s.x>a1[0]-4&&s.x<a1[3]+4&&s.z>a1[2]-4&&s.z<a1[5]+4:()=>!1,Z1=k;if(b1.density==="major"){for(let s of b)O.copy(s.pt).project(x),s.distance=O.x**2+O.y**2;Z1=[...C,...b.sort((s,g1)=>s.distance-g1.distance)]}let D1=Math.max(4,Math.min(10,Math.round($2*J2/60000)+1));if(Z2)for(let s of Z1){if(b1.density==="major"&&$1.size>=D1)break;if(!s.known||s.id===x1||N2(s.pt)||!s.priority&&(A1>680&&s.rank>4||A1>350&&s.rank>7))continue;D2(s,"name")}if(Z2&&b1.density==="major"&&A1<t){let s=A1*1.3,g1=b1.center?.x??0,t1=b1.center?.z??0,s1=[];for(let Q2 of n){if(A1>260&&Q2.weight>0.3||Math.abs(Q2.pt.x-g1)>s||Math.abs(Q2.pt.z-t1)>s||p1.has(Q2.id)||Q2.id===x1||N2(Q2.pt))continue;if(O.copy(Q2.pt).project(x),Math.abs(O.x)>0.92||Math.abs(O.y)>0.92)continue;s1.push([Q2.weight+Math.hypot(O.x,O.y*0.8),Q2])}s1.sort((Q2,B)=>Q2[0]-B[0]);let Y2=$2<600?5:9,A2=0;for(let[,Q2]of s1){if(A2>=Y2)break;let B=T1;if(D2(Q2.short?{...Q2,name:Q2.short}:Q2,"minor"),T1>B)A2++}}for(let s=T1;s<I.length;s++)if(!I[s].hidden)I[s].hidden=!0}return{render:H1,anchor:D}}import{Controls as A7,MOUSE as F3,Quaternion as r5,Spherical as a5,TOUCH as P3,Vector2 as u8,Vector3 as s8,Plane as E7,Ray as P7,MathUtils as F7}from"three";var t5={type:"change"},O0={type:"start"},$6={type:"end"},m3=new P7,e5=new E7,L7=Math.cos(70*F7.DEG2RAD),Y8=new s8,C8=2*Math.PI,d2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},_0=0.000001;class A0 extends A7{constructor($,J=null){super($,J);if(this.state=d2.NONE,this.enabled=!0,this.target=new s8,this.cursor=new s8,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:F3.ROTATE,MIDDLE:F3.DOLLY,RIGHT:F3.PAN},this.touches={ONE:P3.ROTATE,TWO:P3.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new s8,this._lastQuaternion=new r5,this._lastTargetPosition=new s8,this._quat=new r5().setFromUnitVectors($.up,new s8(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new a5,this._sphericalDelta=new a5,this._scale=1,this._panOffset=new s8,this._rotateStart=new u8,this._rotateEnd=new u8,this._rotateDelta=new u8,this._panStart=new u8,this._panEnd=new u8,this._panDelta=new u8,this._dollyStart=new u8,this._dollyEnd=new u8,this._dollyDelta=new u8,this._dollyDirection=new s8,this._mouse=new u8,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=q7.bind(this),this._onPointerDown=C7.bind(this),this._onPointerUp=T7.bind(this),this._onContextMenu=v7.bind(this),this._onMouseWheel=j7.bind(this),this._onKeyDown=z7.bind(this),this._onTouchStart=k7.bind(this),this._onTouchMove=w7.bind(this),this._onMouseDown=R7.bind(this),this._onMouseMove=S7.bind(this),this._interceptControlDown=g7.bind(this),this._interceptControlUp=x7.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(t5),this.update(),this.state=d2.NONE}update($=null){let J=this.object.position;if(Y8.copy(J).sub(this.target),Y8.applyQuaternion(this._quat),this._spherical.setFromVector3(Y8),this.autoRotate&&this.state===d2.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let X=this.minAzimuthAngle,G=this.maxAzimuthAngle;if(isFinite(X)&&isFinite(G)){if(X<-Math.PI)X+=C8;else if(X>Math.PI)X-=C8;if(G<-Math.PI)G+=C8;else if(G>Math.PI)G-=C8;if(X<=G)this._spherical.theta=Math.max(X,Math.min(G,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(X+G)/2?Math.max(X,this._spherical.theta):Math.min(G,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let _=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let Y=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),_=Y!=this._spherical.radius}if(Y8.setFromSpherical(this._spherical),Y8.applyQuaternion(this._quatInverse),J.copy(this.target).add(Y8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let Y=null;if(this.object.isPerspectiveCamera){let V=Y8.length();Y=this._clampDistance(V*this._scale);let H=V-Y;this.object.position.addScaledVector(this._dollyDirection,H),this.object.updateMatrixWorld(),_=!!H}else if(this.object.isOrthographicCamera){let V=new s8(this._mouse.x,this._mouse.y,0);V.unproject(this.object);let H=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),_=H!==this.object.zoom;let U=new s8(this._mouse.x,this._mouse.y,0);U.unproject(this.object),this.object.position.sub(U).add(V),this.object.updateMatrixWorld(),Y=Y8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(Y!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(Y).add(this.object.position);else if(m3.origin.copy(this.object.position),m3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(m3.direction))<L7)this.object.lookAt(this.target);else e5.setFromNormalAndCoplanarPoint(this.object.up,this.target),m3.intersectPlane(e5,this.target)}else if(this.object.isOrthographicCamera){let Y=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),Y!==this.object.zoom)this.object.updateProjectionMatrix(),_=!0}if(this._scale=1,this._performCursorZoom=!1,_||this._lastPosition.distanceToSquared(this.object.position)>_0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>_0||this._lastTargetPosition.distanceToSquared(this.target)>_0)return this.dispatchEvent(t5),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return C8/60*this.autoRotateSpeed*$;else return C8/60/60*this.autoRotateSpeed}_getZoomScale($){let J=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*J)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,J){Y8.setFromMatrixColumn(J,0),Y8.multiplyScalar(-$),this._panOffset.add(Y8)}_panUp($,J){if(this.screenSpacePanning===!0)Y8.setFromMatrixColumn(J,1);else Y8.setFromMatrixColumn(J,0),Y8.crossVectors(this.object.up,Y8);Y8.multiplyScalar($),this._panOffset.add(Y8)}_pan($,J){let X=this.domElement;if(this.object.isPerspectiveCamera){let G=this.object.position;Y8.copy(G).sub(this.target);let _=Y8.length();_*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*_/X.clientHeight,this.object.matrix),this._panUp(2*J*_/X.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/X.clientWidth,this.object.matrix),this._panUp(J*(this.object.top-this.object.bottom)/this.object.zoom/X.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,J){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let X=this.domElement.getBoundingClientRect(),G=$-X.left,_=J-X.top,Y=X.width,V=X.height;this._mouse.x=G/Y*2-1,this._mouse.y=-(_/V)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(C8*this._rotateDelta.x/J.clientHeight),this._rotateUp(C8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let J=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(C8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);J=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-C8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);J=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(C8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);J=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-C8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);J=!0;break}if(J)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),G=0.5*($.pageY+J.y);this._rotateStart.set(X,G)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),G=0.5*($.pageY+J.y);this._panStart.set(X,G)}}_handleTouchStartDolly($){let J=this._getSecondPointerPosition($),X=$.pageX-J.x,G=$.pageY-J.y,_=Math.sqrt(X*X+G*G);this._dollyStart.set(0,_)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let X=this._getSecondPointerPosition($),G=0.5*($.pageX+X.x),_=0.5*($.pageY+X.y);this._rotateEnd.set(G,_)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(C8*this._rotateDelta.x/J.clientHeight),this._rotateUp(C8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),G=0.5*($.pageY+J.y);this._panEnd.set(X,G)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let J=this._getSecondPointerPosition($),X=$.pageX-J.x,G=$.pageY-J.y,_=Math.sqrt(X*X+G*G);this._dollyEnd.set(0,_),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let Y=($.pageX+J.x)*0.5,V=($.pageY+J.y)*0.5;this._updateZoomParameters(Y,V)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId){this._pointers.splice(J,1);return}}_isTrackingPointer($){for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId)return!0;return!1}_trackPointer($){let J=this._pointerPositions[$.pointerId];if(J===void 0)J=new u8,this._pointerPositions[$.pointerId]=J;J.set($.pageX,$.pageY)}_getSecondPointerPosition($){let J=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[J]}_customWheelEvent($){let J=$.deltaMode,X={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(J){case 1:X.deltaY*=16;break;case 2:X.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)X.deltaY*=10;return X}}function C7($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function q7($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function T7($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent($6),this.state=d2.NONE;break;case 1:let J=this._pointers[0],X=this._pointerPositions[J];this._onTouchStart({pointerId:J,pageX:X.x,pageY:X.y});break}}function R7($){let J;switch($.button){case 0:J=this.mouseButtons.LEFT;break;case 1:J=this.mouseButtons.MIDDLE;break;case 2:J=this.mouseButtons.RIGHT;break;default:J=-1}switch(J){case F3.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=d2.DOLLY;break;case F3.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=d2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=d2.ROTATE}break;case F3.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=d2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=d2.PAN}break;default:this.state=d2.NONE}if(this.state!==d2.NONE)this.dispatchEvent(O0)}function S7($){switch(this.state){case d2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case d2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case d2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function j7($){if(this.enabled===!1||this.enableZoom===!1||this.state!==d2.NONE)return;$.preventDefault(),this.dispatchEvent(O0),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent($6)}function z7($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function k7($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case P3.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=d2.TOUCH_ROTATE;break;case P3.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=d2.TOUCH_PAN;break;default:this.state=d2.NONE}break;case 2:switch(this.touches.TWO){case P3.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=d2.TOUCH_DOLLY_PAN;break;case P3.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=d2.TOUCH_DOLLY_ROTATE;break;default:this.state=d2.NONE}break;default:this.state=d2.NONE}if(this.state!==d2.NONE)this.dispatchEvent(O0)}function w7($){switch(this._trackPointer($),this.state){case d2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case d2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case d2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case d2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=d2.NONE}}function v7($){if(this.enabled===!1)return;$.preventDefault()}function g7($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function x7($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as R1 from"three";import*as G8 from"three";function J6($,J,X,G,_){let Y=!1,V=null,H=0,U=new G8.Box3;for(let I of J.models)if(I.signs)U.expandByPoint(new G8.Vector3(...I.bounds.slice(0,3))),U.expandByPoint(new G8.Vector3(...I.bounds.slice(3)));return function(O){let K=J.signTexture;if(!K||V||Y||Date.now()<H||!O.intersectsBox(U))return;Y=!0,X8(X+K.file+"?v="+J.geometryRevision,{priority:"low"}).then((M)=>{M.anisotropy=8;let W=[],D=[],q=[];for(let F of J.models){let E=F.signs;if(!E)continue;for(let z=0;z<E.length;z+=5){for(let R=0;R<3;R++)W.push(F.origin[R]+E[z+R]/64);D.push(E[z+3]/(16*K.size[0]),E[z+4]/(16*K.size[1]))}}for(let F=0;F<W.length/9;F++){let E=(J1)=>W.slice(F*9+J1*3,F*9+J1*3+3),z=(J1)=>D.slice(F*6+J1*2,F*6+J1*2+2),[R,k,C]=[E(0),E(1),E(2)],[a,b,t]=[z(0),z(1),z(2)],W1=[0,1,2].map((J1)=>k[J1]-R[J1]),n=[0,1,2].map((J1)=>C[J1]-R[J1]),p=[b[0]-a[0],b[1]-a[1]],i=[t[0]-a[0],t[1]-a[1]],f=p[0]*i[1]-p[1]*i[0]||0.000000000001,Y1=[0,1,2].map((J1)=>(W1[J1]*i[1]-n[J1]*p[1])/f),G1=[0,1,2].map((J1)=>(n[J1]*p[0]-W1[J1]*i[0])/f),o=[-(Y1[1]*G1[2]-Y1[2]*G1[1]),-(Y1[2]*G1[0]-Y1[0]*G1[2]),-(Y1[0]*G1[1]-Y1[1]*G1[0])],B1=Math.hypot(...o)||1;for(let J1=0;J1<3;J1++)q.push(o[0]/B1,o[1]/B1,o[2]/B1)}let L=new G8.BufferGeometry;L.setAttribute("position",new G8.Float32BufferAttribute(W,3)),L.setAttribute("uv",new G8.Float32BufferAttribute(D,2)),L.setAttribute("facing",new G8.Float32BufferAttribute(q,3));let T=new G8.ShaderMaterial({uniforms:{...G,lettering:{value:M}},side:G8.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
          attribute vec3 facing;
          varying vec2 coord; varying vec3 world; varying vec3 side;
          void main(){coord=uv;world=position;side=facing;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
        `,fragmentShader:`
          ${e2}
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
        `});V=new G8.Mesh(L,T),n8(V,()=>{$.add(V),_()})},()=>{Y=!1,H=Date.now()+5000})}}function Z6($,J,X,G,_){let Y=null,V=null,H=null,U,I=[],O=new Map;function K(D){for(let q of D)G(q)}function M(){clearTimeout(U),H?.terminate(),H=null,K(I),I=[]}function W(D){if(D!==null&&Date.now()<(O.get(D)||0))D=null;if(D===V)return;if(M(),V=D,Y)K(Y.meshes),Y=null;if(D===null)return;U=setTimeout(()=>{let q=$[D],L=q.parts,T=0;H=new Worker("orbit-worker.js");let F=()=>{O.set(D,Date.now()+30000),M(),V=null,_()};function E(){let[z,R]=L[T];H.postMessage({key:D,url:"art/3d/parts/"+q.file+"-"+z+".bin.gz"+J,roofs:!0,groups:[[{index:D,origin:q.origin,offset:0,count:R,retint:q.retint}]]})}H.onerror=F,H.onmessage=({data:z})=>{if(z.error){F();return}if(z.batch){let R=X(z.batch);R.visible=!1,I.push(R)}if(z.done&&++T===L.length){Y={index:D,meshes:I},I=[],H.terminate(),H=null;for(let R of Y.meshes)R.visible=!0;_()}else if(z.done)E()},E()},180)}return{update:W,showing:(D)=>Y?.index===D,requested:()=>V,meshes:()=>Y?.meshes||[]}}import*as g8 from"three";var K6={},E0=6,X6=14;function c3(){return 0}function P0($){let J=(X)=>{let G=c3(X)>0;if(G==="FACADES"in $.defines)return;if(G)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};J(a2.tier),H8(J)}function b7($,J){let X=K6[J.includes("tsinghua")?"thu":"pku"]||{},G=new Float32Array($.length*E0*4);for(let[Y,V]of $.entries()){let H=X[V.id];if(!H)continue;let U=Y*E0*4,I=H.ent||[],O=I[0]||[0,0,-1,0],K=I[1]||[0,0,-1,0];G.set([V.bounds[1],H.fh,H.g,H.st],U),G.set([H.wall[0]/255,H.wall[1]/255,H.wall[2]/255,H.sty+16*(H.flat||0)],U+4),G.set([H.w[0],H.w[1],H.w[2],H.w[3]],U+8),G.set([H.frame[0]/255,H.frame[1]/255,H.frame[2]/255,H.px],U+12),G.set([H.pz,O[0],O[1],O[2]*8+O[3]],U+16);let M=H.base?(H.base[0]>>3<<10|H.base[1]>>3<<5|H.base[2]>>3)*4+(H.bs||1):0;G.set([K[0],K[1],K[2]*8+K[3],M],U+20)}let _=new g8.DataTexture(G,E0,$.length,g8.RGBAFormat,g8.FloatType);return _.needsUpdate=!0,_}function Y6($,J){let X={facadeTex:{value:b7($,J)},facadeLevel:{value:c3(a2.tier)}};return H8((G)=>{X.facadeLevel.value=c3(G)}),X}var Q6=`
flat varying float fOwner;
void facadeFetch(float owner,float count){fOwner=owner;}`,H6=`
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
  if(facadeLevel<.5 || abs(n.y)>.5 || sw==${X6}.)return f;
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
}`;function V6($,J,X){let _=(K6[X.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!_||!_.ent||c3(a2.tier)===0)return null;let Y=[],V=[],H=[0.8,0.79,0.76],U=[0.7,0.69,0.66];function I(K,M,W,D,q,L,T){let F=[[K,M,W],[D,M,W],[D,q,W],[K,q,W],[K,M,L],[D,M,L],[D,q,L],[K,q,L]],E=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[z,R,k,C]of E)for(let a of[z,R,k,z,k,C])Y.push(...F[a]),V.push(T[0]*255,T[1]*255,T[2]*255,X6)}for(let[K,M,W,D]of _.ent){let C=function(a,b,t,W1,n,p,i){let f=[K+T*a+q*t,K+T*b+q*t,K+T*b+q*W1,K+T*a+q*W1],Y1=[M+F*a+L*t,M+F*b+L*t,M+F*b+L*W1,M+F*a+L*W1];I(Math.min(...f),n,Math.min(...Y1),Math.max(...f),p,Math.max(...Y1),i)},q=W===0?1:W===1?-1:0,L=W===3?1:W===4?-1:0,T=L,F=-q,E=$.bounds[1],z=D/2+0.7,R=D>3?2.2:1.6,k=Math.min(_.g-0.25,3.05);if(C(-z,z,-0.4,R,E+k-0.22,E+k,H),D>3)C(-z+0.15,-z+0.4,R-0.35,R-0.1,E,E+k-0.22,U),C(z-0.4,z-0.15,R-0.35,R-0.1,E,E+k-0.22,U);for(let a=0;a<3;a++)C(-z+0.2-a*0.12,z-0.2+a*0.12,-0.3,0.5+(a+1)*0.32,E-0.02,E+0.38-a*0.12,U)}let O=new g8.BufferGeometry;return O.setAttribute("position",new g8.BufferAttribute(new Float32Array(Y),3)),O.setAttribute("tint",new g8.BufferAttribute(new Uint8Array(V),4,!0)),O.setAttribute("owner",new g8.BufferAttribute(new Uint16Array(Y.length/3).fill(J),1)),O.computeBoundingSphere(),O.computeBoundingBox(),O}import*as x8 from"three";function B6($,J){let X=1/0,G=1/0,_=1/0,Y=-1/0,V=-1/0,H=-1/0;for(let U=0;U<J.length;U+=3){let I=J[U],O=J[U+1],K=J[U+2];if(I<X)X=I;if(I>Y)Y=I;if(O<G)G=O;if(O>V)V=O;if(K<_)_=K;if(K>H)H=K}if(!(X<=Y)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new x8.Box3(new x8.Vector3(X,G,_),new x8.Vector3(Y,V,H)),$.boundingSphere=new x8.Sphere(new x8.Vector3((X+Y)/2,(G+V)/2,(_+H)/2),Math.hypot(Y-X,V-G,H-_)/2)}function N6($){let J=1/0,X=1/0,G=1/0,_=-1/0,Y=-1/0,V=-1/0;for(let H=0;H<$.length;H+=3){let U=$[H],I=$[H+1],O=$[H+2];if(U<J)J=U;if(U>_)_=U;if(I<X)X=I;if(I>Y)Y=I;if(O<G)G=O;if(O>V)V=O}return J<=_?new x8.Box3(new x8.Vector3(J,X,G),new x8.Vector3(_,Y,V)):new x8.Box3}import*as r1 from"three";var f7=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],y7=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],u7=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],h7=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class F0 extends Error{}var k3=null;function p7(){if(k3)return k3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};k3=class{constructor(X){this.real=X,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let J=k3.prototype;for(let X of u7)if(X in $)J[X]=function(...G){this.ops.push(1,X,G)};for(let X of f7)if(X in $)J[X]=function(...G){if(this.ops.push(1,X,G),this.mirror[X](...G),X==="save")this.stack.push({...this.state});else if(X==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let X of y7)if(X in $)J[X]=function(...G){return this.real[X](...G)};for(let X of h7)if(X in $)Object.defineProperty(J,X,{get(){return X in this.state?this.state[X]:this.real[X]},set(G){this.state[X]=G,this.ops.push(0,X,G)}});for(let X of Object.getOwnPropertyNames($))if(!(X in J)&&typeof Object.getOwnPropertyDescriptor($,X).value==="function")J[X]=()=>{throw new F0(X)};return k3}var d3=null;function W6($,J,X){let G=p7();if(!d3){let Y=document.createElement("canvas");Y.width=Y.height=1,d3=Y.getContext("2d")}d3.setTransform($.getTransform());let _=new G($);_.mirror=d3;try{J(_,...X)}catch(Y){if(Y instanceof F0)return null;throw Y}return _.ops}function M6($,J,X,G){let _=X;while(_<J.length){let Y=Math.min(J.length,_+1536);for(;_<Y;_+=3)if(J[_]===0)$[J[_+1]]=J[_+2];else $[J[_+1]](...J[_+2]);if(performance.now()>=G)break}return _}function U6($,J,X){$.updateMatrixWorld(!0);let G=new Map;$.traverse((Y)=>{if(Y.isMesh&&Y.geometry?.attributes.position)G.set(Y.geometry,(G.get(Y.geometry)||0)+1)});let _=0;return $.traverse((Y)=>{if(!Y.isMesh||Y.isInstancedMesh||!Y.geometry?.attributes.position)return;let V=Y.matrixWorld.elements,H=Y.geometry.attributes.position;if(Math.abs(V[1])>0.000001||Math.abs(V[9])>0.000001||Math.abs(V[4])>0.000001||Math.abs(V[6])>0.000001||!(V[5]>0))return;let U=H,I=!1;for(let O=0;O<H.count;O++){let K=H.getX(O),M=H.getY(O),W=H.getZ(O),D=V[1]*K+V[5]*M+V[9]*W+V[13];if(D>X+0.12)continue;let q=V[0]*K+V[4]*M+V[8]*W+V[12],L=V[2]*K+V[6]*M+V[10]*W+V[14],T=J(q,L);if(!(D-T>0.1))continue;if(!I){if(G.get(Y.geometry)>1)Y.geometry=Y.geometry.clone(),G.set(Y.geometry,1);U=Y.geometry.attributes.position,I=!0}U.setY(O,M+(T-0.05-D)/V[5]),_++}if(I)U.needsUpdate=!0,Y.geometry.computeBoundingBox(),Y.geometry.computeBoundingSphere()}),_}var t8=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62,phone:{extent:50,low:0.3}},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-5w99ta4d.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-sjvj8zqr.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:0.04,phone:{extent:124}},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-ap8tc0qn.js")},{id:"pku-wusi",view:{azimuth:40,tilt:30,extent:135,look:[264.4,632.3],phone:{azimuth:0,tilt:40,extent:215,low:0,look:[262,630]}},campus:"pku",replaces:[],place:"relation/20442151",at:[264.4,632.3],radius:60},{id:"pku-weiming-lake",view:{azimuth:-111,tilt:28,extent:220},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0,extent:36,low:0.32,phone:{extent:36,low:0.08}},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-0ne22syy.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-r2n32y2y.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:118,tilt:21,extent:44,low:0.18,look:[454.3,136],phone:{azimuth:118,extent:38,low:0.35,look:[454.3,127]}},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-kar7eakf.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-esazc7g1.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-33p516fw.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-sw928b4q.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-nb5yfq1g.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-vcwaqy8n.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-j0ewexv4.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-4xe15d7y.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-xd71c4f7.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-mr6zybkt.js")},{id:"pku-sanjiaodi",view:{azimuth:-30,extent:32,phone:{extent:36,low:0.32}},campus:"pku",replaces:[],place:"way/1100981978",at:[30.2,444.6],radius:16,load:()=>import("./sanjiaodi-x67q33s5.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-g4r7aeyq.js")},{id:"pku-jingyuan-lawn",view:{azimuth:40,tilt:34,extent:135,phone:{azimuth:70,tilt:36,extent:150,low:0,look:[-200,180]}},campus:"pku",replaces:[],place:"way/226703004",at:[-163.6,176],radius:60},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-3cqtz9x9.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-3cqtz9x9.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-3cqtz9x9.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-3cqtz9x9.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-3cqtz9x9.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-3cqtz9x9.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-100,tilt:14,low:0.05,phone:{azimuth:-90,tilt:20,extent:80,low:0.3,roof:0},extent:46,front:[228,178],wall:22.5,roof:0.25},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-q3nr3aag.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-rsj62e5v.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-21hwgsy9.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-4dbdk2yz.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-wsxj74d8.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-4g5x4d6q.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-4g5x4d6q.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-4g5x4d6q.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-4g5x4d6q.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-1v8ss1sw.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-1v8ss1sw.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-8n7xwh2g.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-742w9a92.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-akrbnr7d.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-zbmrae5k.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-4sa20pen.js")},{id:"pku-nongyuan",view:{azimuth:135,tilt:16,extent:30,low:0.3,front:[212,457],phone:{tilt:22,extent:75,low:0.35}},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-dxnfnex5.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-z8ttb16a.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-nzqdshvn.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-phakz6qr.js")},{id:"pku-dorms28",view:{azimuth:90,tilt:16,extent:50,low:0.3,phone:{azimuth:65,tilt:24,extent:66,low:0.28,look:[19.7,542.4]}},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-7q55q433.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-w92bs36z.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-2fcw5v5g.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-mfmj52x6.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-vtbmvw89.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-p7qfp3k3.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-p7qfp3k3.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-p7qfp3k3.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-canteen",view:{azimuth:90,tilt:18,extent:30,low:0.3,front:[29.2,310.5],phone:{tilt:24,extent:80,low:0.35}},campus:"pku",replaces:[],at:[11.6,307.2],radius:24,clip:{model:"way/446944417",boxes:[[26.7,0,304.8,31,9,317]]},load:()=>import("./yannan-canteen-8rax4yzv.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-82gqcgyv.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-82gqcgyv.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-82gqcgyv.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-82gqcgyv.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-82gqcgyv.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-82gqcgyv.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-jvfh7qpv.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-jvfh7qpv.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-jvfh7qpv.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-jvfh7qpv.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-guanghua",view:{azimuth:50,tilt:28,extent:45,low:0.3,front:[281.5,-306.3],look:[288,-311],phone:{extent:100,low:0.1,look:[276,-314]}},campus:"pku",replaces:["way/240825567"],at:[300,-300],radius:60,load:()=>import("./guanghua-5tf33h6s.js")},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-j6gxftr1.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0,look:[1218.5,-866.3],extent:24,low:0,phone:{look:[1218.5,-866.3]}},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-yefmrmg2.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-98qnxs6j.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997],phone:{extent:140,low:0.32}},campus:"thu",replaces:["way/83805067","way/1337329588"],load:()=>import("./xuetang-8n998qgh.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-w45c512e.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-n99tvc71.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-bym5z0kc.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90,phone:{extent:60,low:0.2}},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-sdvd2nmx.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-svcmcwbt.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-hgak1dzc.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-6e0m8fam.js")},{id:"thu-old-library",view:{azimuth:-35,tilt:14,extent:60,low:0.3,front:[1280,-1274],phone:{tilt:20,extent:80,low:0.25}},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-henzffcr.js")},{id:"thu-new-xuetang",view:{azimuth:-90,tilt:14,extent:64,low:0.35,front:[1613.5,-926],wall:17,roof:0.3,near:45,phone:{azimuth:-65,tilt:26,extent:160,low:0.12,roof:0}},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-s5eqsr5w.js")},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-am09s0tp.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-sk4h9s71.js")},{id:"thu-zijing",view:{azimuth:20,phone:{azimuth:15,tilt:28,extent:140,low:0.35,look:[1515.6,-1935.8]}},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-k729rw1k.js")},{id:"thu-guanchou",view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:0.25,phone:{azimuth:45,extent:58,low:0.2}},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-txrn2dy6.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-mmh4e8wr.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-1bdrhvv1.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-4pb5pgz8.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-ab953t2h.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-sfdeyx5e.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-mng4mwge.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-5vm8b36s.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-xb4tt61g.js")},{id:"thu-qingfenyuan",view:{azimuth:-90,tilt:25,extent:36,low:0.08,front:[1518.6,-1410],wall:15.4,roof:0.25,phone:{extent:85,low:0.25,roof:0}},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-w53s8z8v.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-ayk55324.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-ayk55324.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-ayk55324.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:-40,tilt:22,extent:75,low:0.3,front:[1650.8,-1015.4],phone:{tilt:26,extent:120,low:0.35}},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-vd2412bx.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-1nztjr9d.js")},{id:"thu-zijing-field",view:{azimuth:15,tilt:28,extent:150,look:[1640,-1880],phone:{tilt:26,extent:150,low:0.3,look:[1640,-1940]}},campus:"thu",replaces:[],place:"way/32954864",at:[1651.4,-1851.1],radius:60},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-nf5eqz7h.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-1xskm1jg.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-bwhqmrg9.js")},{id:"thu-lingling-pavilion",view:{azimuth:0},campus:"thu",replaces:["way/1070554929"],load:()=>import("./lingling-pavilion-b42dc99q.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-xe9xdtmf.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-xe9xdtmf.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-b3qsfga3.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-j7f38b05.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-5ypmp74j.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-8bberr6b.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-1m2ds7z8.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:0.36,phone:{extent:60,low:0.3}},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-z5r8cq24.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-aerknzxz.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-ebmh0y0d.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-kzpp457j.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-hrsvmgrr.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-x7zrema5.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-xf06twwk.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-f7a85pt1.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-ntsjmazy.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-3n96k9gf.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-p6cabagf.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-3jndq8kj.js")}],L0=[8000,20000,40000],D6=[[453.4,134.8,7]];function q0($){let J=t8.find((X)=>X.view&&(X.replaces.includes($)||X.place===$||X.clip?.model===$));return J?{tilt:25,...J.view}:null}function G6($={}){let J={...k1,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new r1.Vector3(..._6($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},landmarkFade:$.fade||{value:new r1.Vector2(0,1)},flood:{value:new r1.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)},groundLevel:{value:$.ground??-1e4},planSide:{value:$.planSide??0},fineTo:{value:new r1.Vector4(...$.fine?.to||[1,1,1],$.fine?.width||0.1)}},X={};if($.fine)X.FINE=1;if($.flat)X.FLAT=1;if($.batch)X.BATCH=1;if($.vine)X.VINE=1;if($.lawn)X.LAWN=1;if($.roofTiles)X.ROOF_TILES=1;return new r1.ShaderMaterial({uniforms:J,vertexColors:!0,side:$.side??r1.FrontSide,defines:X,vertexShader:`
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
      ${e2}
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
      }`})}var C0=new WeakMap;function I6($){if(C0.has($))return C0.get($);let J=$.image,X=Math.max(8,Math.min(256,J?.width||0,J?.height||0)),G=()=>[1,1,1,1];try{let _=document.createElement("canvas");_.width=_.height=X;let Y=_.getContext("2d",{willReadFrequently:!0});Y.drawImage(J,0,0,X,X);let V=Y.getImageData(0,0,X,X).data,H=new Float64Array((X+1)*(X+1)*4);for(let O=0;O<X;O++)for(let K=0;K<X;K++)for(let M=0;M<4;M++){let W=((O+1)*(X+1)+K+1)*4+M;H[W]=V[(O*X+K)*4+M]/255+H[W-4]+H[W-(X+1)*4]-H[W-(X+1)*4-4]}let U=(O,K,M,W,D)=>{let q=(M-O)*(W-K);for(let L=0;L<4;L++)D[L]+=H[(W*(X+1)+M)*4+L]-H[(K*(X+1)+M)*4+L]-H[(W*(X+1)+O)*4+L]+H[(K*(X+1)+O)*4+L];return q},I=(O,K)=>{if(K-O>=1)return[[0,X]];let M=O-Math.floor(O),W=M+(K-O),D=Math.floor(M*X),q=Math.max(D+1,Math.ceil(W*X));return q<=X?[[D,q]]:[[D,X],[0,q-X]]};G=(O,K,M,W)=>{let D=[0,0,0,0],q=0;if($.flipY){let L=1-W;W=1-K,K=L}for(let[L,T]of I(O,M))for(let[F,E]of I(K,W))q+=U(L,F,T,E,D);return D.map((L)=>L/Math.max(1,q))}}catch{}return C0.set($,G),G}function m7($,J){let X=[],G=[],_=[],Y=[];$.updateMatrixWorld(!0);let V=new r1.Vector3;return $.traverse((H)=>{if(!H.isMesh)return;let U=H.geometry.index?H.geometry.toNonIndexed():H.geometry,I=H.material.uniforms||{},O=U.attributes.position,K=U.attributes.color,M=U.attributes.uv,W=I.hasMap?.value>0.5?I.map.value:null,D=W?I6(W):null,q=I.tintColor?.value||{x:1,y:1,z:1},L=I.glow?.value||0,T=I.flood?.value;for(let F=0;F+2<O.count;F+=3){let E=[1,1,1,1];if(D&&M){let z=[M.getX(F),M.getX(F+1),M.getX(F+2)],R=[M.getY(F),M.getY(F+1),M.getY(F+2)];E=D(Math.min(...z),Math.min(...R),Math.max(...z)+0.0001,Math.max(...R)+0.0001)}for(let z=F;z<F+3;z++){V.fromBufferAttribute(O,z).applyMatrix4(H.matrixWorld),X.push(V.x,V.y,V.z);let R=K?K.getX(z):1,k=K?K.getY(z):1,C=K?K.getZ(z):1;G.push(R*q.x*E[0],k*q.y*E[1],C*q.z*E[2]);let a=T?.x>0?T.x*Math.exp(-Math.max(0,V.y-T.y)/T.z)*(0.3*R*q.x*E[0]+0.59*k*q.y*E[1]+0.11*C*q.z*E[2])*1.1:0;_.push(L*(1-E[3])+a),Y.push(J)}}}),{pos:X,col:G,glow:_,slots:Y}}function _6($){let J=typeof $==="string"?parseInt($.slice(1),16):$;return[(J>>16&255)/255,(J>>8&255)/255,(J&255)/255]}function c7($,J){let X=[],G=0;for(let K of $){let M=K.geometry;if(M.index)M=M.toNonIndexed();if(K.matrix)M=M.clone().applyMatrix4(K.matrix);if(!M.attributes.normal)M.computeVertexNormals();let W=M.attributes.position.array,D=M.attributes.normal.array,q=M.attributes.uv?.array,L=W.length/3;if(K.uv){let[T,F,E,z]=K.uv,R=new Float32Array(L*2);for(let k=0;k<L;k++){let C=q?Math.min(1,Math.max(0,q[2*k])):0.5,a=q?Math.min(1,Math.max(0,q[2*k+1])):0.5;R[2*k]=T+C*E,R[2*k+1]=F+(1-a)*z}q=R}X.push({part:K,p:W,n:D,uv:q,count:L}),G+=L}let _=new Float32Array(G*3),Y=new Float32Array(G*3),V=new Float32Array(G*3),H=new Float32Array(G*2),U=0;for(let{part:K,p:M,n:W,uv:D,count:q}of X){if(_.set(M,U*3),Y.set(W.length===M.length?W:W.subarray(0,M.length),U*3),K.colors)V.set(K.colors.length>q*3?K.colors.slice(0,q*3):K.colors,U*3);else{let[L,T,F]=_6(K.color??16777215);for(let E=U*3,z=(U+q)*3;E<z;E+=3)V[E]=L,V[E+1]=T,V[E+2]=F}if(D)H.set(D.length>q*2?D.subarray(0,q*2):D,U*2);U+=q}let I=new r1.BufferGeometry;I.setAttribute("position",new r1.BufferAttribute(_,3)),I.setAttribute("normal",new r1.BufferAttribute(Y,3)),I.setAttribute("color",new r1.BufferAttribute(V,3)),I.setAttribute("uv",new r1.BufferAttribute(H,2)),I.computeBoundingSphere(),I.computeBoundingBox();let O=new r1.Mesh(I,J);return O.layers.enable(2),O}function d7($){let J=0;return $.traverse((X)=>{if(X.isMesh){let G=X.geometry;J+=(G.index?G.index.count:G.attributes.position.count)/3}}),J}function h8($){$.traverse((J)=>{if(J.geometry)J.geometry.dispose();let X=Array.isArray(J.material)?J.material:J.material?[J.material]:[];for(let G of X){for(let _ of Object.keys(G.uniforms||{}))if(_==="map"&&G.uniforms.map.value)G.uniforms.map.value.dispose();G.dispose()}})}function O6($,J,X,G,_=()=>{}){let Y=0,V=120,H=()=>{if(!Y)Y=setTimeout(()=>{Y=0,_()},V)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},motion(){},pick(){},top(){return null},dispose(){}};let U=new r1.Group;U.name="landmarks",$.add(U);let I=new r1.Frustum,O=new r1.Matrix4,K=[];for(let B of t8){if(!B.load)continue;let P=J.find((P1)=>P1.campus===B.campus);if(!P)continue;let l=B.replaces.map((P1)=>P.models.find((V1)=>V1.id===P1)).filter(Boolean);if(B.replaces.length&&!l.length)continue;let c=B.clip&&P.models.find((P1)=>P1.id===B.clip.model);if(B.clip&&!c)continue;if(c&&!l.length)l.push(c);let h=new r1.Box3;if(l.length&&!B.at)for(let P1 of l)h.expandByPoint(new r1.Vector3(...P1.bounds.slice(0,3))),h.expandByPoint(new r1.Vector3(...P1.bounds.slice(3)));else{let[P1,V1]=B.at,U1=X(P1,V1),i1=B.radius;h.set(new r1.Vector3(P1-i1,U1-1,V1-i1),new r1.Vector3(P1+i1,U1+i1*1.5,V1+i1))}let m=l[0],F1=m?{origin:m.origin,bounds:m.bounds,ground:m.bounds[1],center:{x:(m.bounds[0]+m.bounds[3])/2,z:(m.bounds[2]+m.bounds[5])/2},size:{x:m.bounds[3]-m.bounds[0],y:m.bounds[4]-m.bounds[1],z:m.bounds[5]-m.bounds[2]}}:{origin:[B.at[0],X(...B.at),B.at[1]],bounds:h.min.toArray().concat(h.max.toArray()),ground:X(...B.at),center:{x:B.at[0],z:B.at[1]},size:{x:B.radius*2,y:B.radius*1.5,z:B.radius*2}};K.push({spec:B,region:P,anchor:F1,box:h,size:h.getSize(new r1.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:K.length,baked:null})}let M=Math.max(1,K.length),W=new Uint8Array(M).fill(255),D=new r1.DataTexture(W,M,1,r1.RedFormat,r1.UnsignedByteType);D.needsUpdate=!0;let q=G6({batch:!0,flat:!0,side:r1.DoubleSide,snow:0.8,wet:0.4,hidden:D,hiddenCount:M}),L=new Map,T=!1;function F(B,P){return E(B,P?1:0)}function E(B,P){return R(B,P>=1?255:Math.round(Math.max(0,P)*127))}function z(B,P){return R(B,P<=0?255:P>=1?0:128+Math.round(P*126))}function R(B,P){if(W[B.slot]===P)return!1;return W[B.slot]=P,D.needsUpdate=!0,!0}function k(){for(let B of K)if(B.target==="far"&&B.shown!=="far"&&(B.shown!==null||!B.hidden)&&t(B))f(B,"far")}let C=260,a=new Set,b=0,t=(B)=>{let P=L.get(B.spec.campus);return Boolean(B.baked&&P?.mesh&&!P.dirty&&P.mesh.parent)};function W1(B){let P=a.delete(B);B.fade=null;let l=B.built.get("prev");if(l&&B.shown!=="prev")B.built.delete("prev"),U.remove(l),h8(l),P=!0;for(let[c,h]of B.built){let m=c===B.shown,F1=h.userData.fade?.value;if(h.visible!==m||F1&&(F1.x!==0||F1.y!==1))P=!0;h.visible=m,F1?.set(0,1)}return F(B,B.shown!=="far")||P}function n(B){b=0;for(let P of a){let l=P.fade,c=Math.min(1,D3(l,B,l.duration)/l.duration);if(c>=1){p(P);continue}if(l.voxels){let m=l.voxels!=="near";for(let[F1,P1]of P.built)if(P1.visible=F1===l.to,F1===l.to)P1.userData.fade?.value.set(...m?[0,c]:[1-c,1]);if(l.to!=="far")F(P,!0);else if(m)z(P,c);else E(P,1-c);continue}let h=l.to==="far"?1-c:c;for(let[m,F1]of P.built){let P1=m===l.to?!0:m===l.from?!1:null;if(F1.visible=P1!==null,P1!==null)F1.userData.fade?.value.set(...P1===(l.to!=="far")?[0,h]:[h,1])}if(l.to==="far"||l.from==="far")E(P,h);else F(P,!0)}if(G(),a.size)b=requestAnimationFrame(n)}function p(B){let P=B.fade;if(W1(B),B.clipAfter)B.clipAfter=!1,J2(B);if(P.voxels||P.from!=="far"&&P.from!==null)H()}function i(B,P){if(B.fade=P,Q3()){p(B),G();return}if(a.add(B),!b)b=requestAnimationFrame(n)}function f(B,P){if(B.fade?.to===P)return;if(B.ahead===P)B.ahead=void 0,a1.delete(B);let l=B.fade?B.fade.to:B.shown;if(l===null&&B.hidden&&W[B.slot]===0&&t(B))l="far";let c=B.fade?W1(B):!1,h=P==="far"?t(B):B.built.has(P),m=l!==null&&(l==="far"?t(B):B.built.has(l));if(P==="far"&&!h&&m){if(c)G();return}if(P==="far"&&!h&&l===null&&!B.hidden){if(c)G();return}if(l===null&&h&&Y1(B,P))return;if(B.shown=P,l===P||!h||!m){if(W1(B)||c)G();return}if(i(B,{from:l,to:P,start:performance.now(),duration:C}),P!=="far")H()}function Y1(B,P){if(B.hidden&&(B.spec.replaces.length||B.spec.clip))return!1;let l=B.region.architecture,c=new Set(B.spec.replaces.map((F1)=>l.level(F1))),h=!B.spec.replaces.length||B.spec.clip?"none":c.size===1?[...c][0]:null;if(!h){if(B.voxelTries=(B.voxelTries||0)+1,B.voxelTries>4)return!1;for(let F1 of B.spec.replaces)if(l.level(F1)==="near")l.yieldTo(F1);return clearTimeout(B.voxelTimer),B.voxelTimer=setTimeout(()=>{if(B.shown===null&&B.target===P&&!B.fade)f(B,P)},C+80),!0}B.voxelTries=0;let m=C;if(B.spec.clip)B.clipAfter=!0;else{for(let F1 of B.spec.replaces)l.replace(F1,!0,m);B.hidden=!0}return B.shown=P,H(),i(B,{from:null,to:P,start:performance.now(),duration:m,voxels:h}),!0}function G1(){T=!1;for(let[B,P]of L){if(!P.dirty)continue;P.dirty=!1;let l=K.filter((O1)=>O1.spec.campus===B&&O1.baked),c=l.reduce((O1,l1)=>O1+l1.baked.slots.length,0),h=new Float32Array(c*3),m=new Float32Array(c*3),F1=new Float32Array(c),P1=new Float32Array(c),V1=0;for(let O1 of l)h.set(O1.baked.pos,V1*3),m.set(O1.baked.col,V1*3),F1.set(O1.baked.glow,V1),P1.set(O1.baked.slots,V1),V1+=O1.baked.slots.length;let U1=new r1.BufferGeometry;U1.setAttribute("position",new r1.BufferAttribute(h,3)),U1.setAttribute("color",new r1.BufferAttribute(m,3)),U1.setAttribute("glowAmount",new r1.BufferAttribute(F1,1)),U1.setAttribute("slot",new r1.BufferAttribute(P1,1)),U1.setAttribute("normal",new r1.BufferAttribute(new Float32Array(c*3),3)),U1.setAttribute("uv",new r1.BufferAttribute(new Float32Array(c*2),2));let i1=new r1.Box3;for(let O1 of l)i1.union(O1.baked.box);if(U1.boundingBox=i1,U1.boundingSphere=i1.isEmpty()?new r1.Sphere:i1.getBoundingSphere(new r1.Sphere),P.mesh)P.mesh.geometry.dispose(),P.mesh.geometry=U1;else{P.mesh=new r1.Mesh(U1,q),P.mesh.renderOrder=i8,P.mesh.layers.enable(2),P.mesh.userData.batch=B,P.mesh.frustumCulled=!0;let O1=P.mesh;n8(O1,()=>{U.add(O1),k(),H(),G()})}}k(),H(),G()}function o(B,P){let l=m7(P,B.slot);return l.box=N6(l.pos),l.textureSize=y2().textureSize,h8(P),l}function B1(B,P){B.baked=P?o(B,P):B.prebaked,B.prebaked=null;let l=L.get(B.spec.campus)||{mesh:null,dirty:!1};if(L.set(B.spec.campus,l),l.dirty=!0,!T)T=!0,setTimeout(G1,120)}function J1(B,P,l=!1){let h=y2().textureSize,m=[];return m.fade={value:new r1.Vector2(0,1)},{THREE:r1,detail:P,budget:L0[P],anchor:B.anchor,ground:X,textureSize:h,paints:m,material:(F1)=>G6({fade:m.fade,ground:B.anchor.ground,planSide:Math.min(B.anchor.size.x,B.anchor.size.z),...B.spec.floodlit?{flood:{strength:B.spec.floodlit,base:B.anchor.ground,reach:B.spec.floodReach}}:{},...F1}),merge:c7,dispose:h8,canvas(F1,P1,V1){let U1=Math.min(1,h/Math.max(F1,P1)),i1=document.createElement("canvas");i1.width=Math.max(1,Math.round(F1*U1)),i1.height=Math.max(1,Math.round(P1*U1));let O1=i1.getContext("2d",l?{willReadFrequently:!0}:void 0);O1.scale(U1,U1);for(let C2 of[V1].flat())m.push({c:O1,draw:C2,args:[F1,P1]});let l1=new r1.CanvasTexture(i1);return m.textures=[...m.textures||[],l1],l1.flipY=!1,l1.anisotropy=4,l1.wrapS=l1.wrapT=r1.RepeatWrapping,l1}}}let H1=null;function x(B,P,l=!1){let c=l?"far":P,h=y2().textureSize,m=B.prebuilt.get(c);if(m){if(B.prebuilt.delete(c),m.textureSize===h)return m.object;h8(m.object)}if(H1)return null;try{let F1=J1(B,P,l),P1=B.module.build(F1);if(B.module.footing!==!1)U6(P1,X,B.anchor.ground);P1.userData.fade=F1.paints.fade;let V1=d7(P1);if(V1>L0[P])console.warn("Landmark",B.spec.id,"detail",P,"uses",V1,"triangles (budget",L0[P]+")");let U1=[...F1.paints];if(l)for(let i1 of F1.paints.textures||[])U1.push(()=>I6(i1));if(!U1.length)return P1;return H1={entry:B,key:c,object:P1,steps:U1,textures:F1.paints.textures||[],textureSize:h,bake:l},null}catch(F1){return console.error("Landmark",B.spec.id,F1),B.failed=Date.now()+60000,null}}function N1(B=8){let P=H1,l=performance.now(),c=l+B;try{do{if(P.ops){if(P.at=M6(P.ops.c,P.ops.list,P.at,c),P.at<P.ops.list.length)break;P.ops=null;continue}if(performance.now()>Math.max(l+3,c-5))break;let h=P.steps.shift();if(typeof h==="function"){h();continue}let m=W6(h.c,h.draw,h.args);if(m)P.ops={c:h.c,list:m},P.at=0;else h.draw(h.c,...h.args)}while((P.steps.length||P.ops)&&performance.now()<c)}catch(h){return console.error("Landmark",P.entry.spec.id,h),P.entry.failed=Date.now()+60000,H1=null,h8(P.object),!0}if(P.steps.length||P.ops)return!1;for(let h of P.textures)h.needsUpdate=!0;return H1=null,P.entry.prebuilt.set(P.key,{object:P.object,textureSize:P.textureSize}),!0}let A1=(B)=>B.prebaked?.textureSize===y2().textureSize,x1=(B,P,l)=>{let c=y2().textureSize;if(l)return B.baked?.textureSize===c;return(B.pending.get(P)||B.built.get(P))?.userData.textureSize===c};function b1(B,P,l){let c=l?"far":P;if(B.target=c,B.shown===c&&x1(B,P,l))return;if(l){if(!x1(B,0,!0))if(A1(B))B1(B,null);else{let h=x(B,0,!0);if(!h)return;B1(B,h)}f(B,"far")}else if(!x1(B,P,!1)){let h=x(B,P);if(!h)return;if($2(B,P,h),B.shown===null&&!B.baked)return;if(B.shown===null)f(B,"far")}else if(B.built.has(P))f(B,P);J2(B)}function $2(B,P,l,c=!1){l.userData.textureSize=y2().textureSize,l.name=B.spec.id,l.traverse((h)=>{if(h.isMesh){if(!h.userData.noShadow)h.layers.enable(2);if(h.userData.landmark=B,!h.material.transparent)h.renderOrder=i8}}),B.pending.set(P,l),n8(l,()=>{if(B.pending.get(P)!==l){h8(l);return}B.pending.delete(P);let h=B.built.get(P);if(h&&B.target!==P&&(B.shown===P||B.fade?.from===P||B.fade?.to===P)){h8(l);return}if(h){if(B.fade)W1(B);if(B.shown===P&&B.target===P){let m=B.built.get("prev");if(m)U.remove(m),h8(m);B.built.set("prev",h),B.shown="prev"}else U.remove(h),h8(h)}if(B.built.set(P,l),l.visible=!1,U.add(l),c&&B.target!==P){B.ahead=P,a1.add(B);return}if(B.target===P){if(h&&B.shown===P)B.shown=null;f(B,P),J2(B)}H(),G()})}function J2(B){if(B.hidden||B.shown===null||B.clipAfter)return;B.hidden=!0;for(let P of B.spec.replaces)B.region.architecture.replace(P,!0);if(B.spec.clip){let P=B.anchor.ground;B.clipBoxes??=B.spec.clip.boxes.map(([l,c,h,m,F1,P1])=>[l,c+P,h,m,F1+P,P1]),B.region.architecture.clip(B.spec.clip.model,B.clipBoxes,!0)}H()}let j1=new Map,u=0,$1=!1,p1=0,T1=250,V2=new r1.Matrix4,O2=0,B2=()=>$1&&performance.now()-p1<T1,D2=globalThis.requestIdleCallback?(B)=>requestIdleCallback(B,{timeout:250}):(B)=>setTimeout(B,30);function Z2(B){if(u=0,H1){let l=!B2()&&B?.timeRemaining?Math.min(40,Math.max(8,B.timeRemaining())):8;if(N1(l)){if(Y2)A2(...Y2)}if(!u&&(H1||j1.size||!N2))u=D2(Z2);return}let P=null;for(let[l,c]of j1)if(!P||c.priority>P[1].priority)P=[l,c];if(!P){if(B2()){u=setTimeout(Z2,Math.max(40,T1-(performance.now()-p1)));return}if(g1())u=D2(Z2);return}if(B2()&&!P[0].prebuilt.has(P[1].far?"far":P[1].detail)&&!x1(P[0],P[1].detail,P[1].far)&&!(P[1].far&&A1(P[0]))){u=setTimeout(Z2,Math.max(40,T1-(performance.now()-p1)));return}if(j1.delete(P[0]),b1(P[0],P[1].detail,P[1].far),j1.size||H1||!N2)u=D2(Z2)}let a1=new Set,N2=!1,Z1=!1,D1=new r1.Ray,s=new r1.Vector3;function g1(){if(N2||!Y2||H1)return!1;let B=y2(),P=B.textureSize,l=B.landmarkAhead??0,c=Math.min(B.landmarkDetail,1),h=Y2[0];D1.origin.setFromMatrixPosition(h.matrixWorld),h.getWorldDirection(D1.direction);let m=K.filter((O1)=>!(Date.now()<O1.failed)&&!O1.loading).map((O1)=>[Math.sqrt(D1.distanceSqToPoint(O1.box.getCenter(s))),O1]),F1=m.sort((O1,l1)=>O1[0]-l1[0]).map((O1)=>O1[1]),P1=m.map(([O1,l1])=>[O1/Math.max(l1.size,1),l1]).sort((O1,l1)=>O1[0]-l1[0]).slice(0,l).map((O1)=>O1[1]);if(a1.size>l){let O1=null,l1=-1;for(let C2 of a1){let I1=C2.ahead;if(P1.includes(C2)||C2.target===I1||C2.shown===I1||C2.fade?.to===I1||C2.fade?.from===I1)continue;let N=D1.distanceSqToPoint(C2.box.getCenter(s));if(N>l1)l1=N,O1=C2}if(O1){let C2=O1.built.get(O1.ahead);if(C2)U.remove(C2),h8(C2),O1.built.delete(O1.ahead);O1.ahead=void 0,a1.delete(O1)}}let V1=F1.find((O1)=>O1.baked?.textureSize!==P&&O1.prebaked?.textureSize!==P),U1=P1.find((O1)=>!O1.built.has(c)&&!O1.pending.has(c));Z1=!Z1;let i1=U1&&(Z1||!V1)?U1:V1;if(i1){if(!i1.module)return i1.loading=!0,i1.spec.load().then((O1)=>{if(i1.module=O1.default,i1.loading=!1,!u)u=D2(Z2)}).catch((O1)=>{i1.loading=!1,i1.failed=Date.now()+30000,console.warn("Landmark module",i1.spec.id,O1)}),!0;if(i1===V1){let O1=x(i1,0,!0);if(O1)i1.prebaked=o(i1,O1)}else{let O1=x(i1,c);if(O1)$2(i1,c,O1,!0)}return!0}return N2=!0,!1}function t1(B,P,l,c){if(x1(B,P,l)||l&&A1(B)){j1.delete(B),b1(B,P,l);return}if(B.shown===null&&B.hidden&&!B.fade){let h=[...B.built.keys()].filter((F1)=>F1!=="prev").sort((F1,P1)=>Math.abs(F1-P)-Math.abs(P1-P)),m=l&&t(B)?"far":h.length?h[0]:t(B)?"far":null;if(m!==null)B.target=m,f(B,m)}if(j1.set(B,{detail:P,far:l,priority:c}),!u)u=D2(Z2)}function s1(B){if(B.shown===null)return;B.target=null;let P=a.delete(B);B.fade=null;for(let l of B.built.values())P||=l.visible,l.visible=!1,l.userData.fade?.value.set(0,1);if(B.baked)P=F(B,!1)||P;if(B.shown=null,P)G()}let Y2=null;function A2(B,P,l){if(Y2=[B,P,l],!V2.equals(B.matrixWorld)||B.zoom!==O2)V2.copy(B.matrixWorld),O2=B.zoom,p1=performance.now(),N2=!1;O.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),I.setFromProjectionMatrix(O);let c=y2();for(let h of K){if(!I.intersectsBox(h.box)){j1.delete(h),s1(h);continue}let m=h.size*P.clientHeight/l,F1=h.target??h.shown,P1=F1!==null&&F1!=="far",V1=m<=(P1?138.5:140),U1=Math.min(c.landmarkDetail,m>(F1===2?515:520)?2:m>(P1?138.5:140)?1:0);if(h.module){t1(h,U1,V1,m);continue}if(h.loading||Date.now()<h.failed)continue;h.loading=!0,h.spec.load().then((i1)=>{if(h.module=i1.default,h.loading=!1,Y2)A2(...Y2)}).catch((i1)=>{h.loading=!1,h.failed=Date.now()+30000,console.warn("Landmark module",h.spec.id,i1)})}if(!u&&!N2)u=D2(Z2)}H8(()=>{let B=y2();N2=!1;for(let P of K){for(let[l,c]of P.built)if(l>B.landmarkDetail){if(U.remove(c),h8(c),P.built.delete(l),P.shown===l)P.shown=null}for(let l of P.pending.keys())if(l>B.landmarkDetail)P.pending.delete(l)}if(Y2)A2(...Y2)});let Q2=new WeakMap;return{update:A2,motion(B){if($1=B,!B&&!u&&(j1.size||H1||!N2))u=D2(Z2)},bakes(){let B=0,P=new Set,l=[];for(let c of a1){let h=B;c.built.get(c.ahead)?.traverse((m)=>{if(!m.isMesh)return;if(!P.has(m.geometry)){P.add(m.geometry);for(let P1 of Object.values(m.geometry.attributes))B+=P1.array.byteLength;B+=m.geometry.index?.array.byteLength||0}let F1=m.material.uniforms?.map?.value;if(F1?.image&&!P.has(F1))P.add(F1),B+=F1.image.width*F1.image.height*4}),l.push(c.spec.id+":"+((B-h)/1e6).toFixed(1))}return{done:N2,ahead:a1.size,aheadMB:+(B/1e6).toFixed(1),list:l.join(" "),prebaked:K.filter((c)=>c.prebaked).length,baked:K.filter((c)=>c.baked).length,total:K.length,queued:j1.size,painting:Boolean(H1)}},state(){let B=Y2;if(!B)return[];return K.filter((P)=>I.intersectsBox(P.box)).map((P)=>({id:P.spec.id,shown:P.shown,pixels:Math.round(P.size*B[1].clientHeight/B[2]),queued:j1.has(P),built:[...P.built.keys()],painting:H1?.entry===P,hidden:P.hidden,batch:W[P.slot],fade:P.fade&&[P.fade.from,P.fade.to,P.fade.voxels||""].join(">"),levels:P.spec.replaces.map((l)=>P.region.architecture.level?.(l)).join(","),target:P.target,prebaked:Boolean(P.prebaked)}))},top(B){let P=K.find((c)=>c.spec.place===B||c.spec.replaces.includes(B)||c.spec.clip?.model===B),l=P&&[...P.built.values()].find((c)=>c.visible);if(!l)return null;if(!Q2.has(l))Q2.set(l,new r1.Box3().setFromObject(l).max.y);return Q2.get(l)},pick(B){let P=B.intersectObjects(U.children.filter((l)=>l.visible),!0);for(let l of P){let c=l.object.userData.landmark;if(l.object.userData.batch){if(c=K[l.object.geometry.attributes.slot.getX(l.face.a)],!c||W[c.slot])continue}if(!c)continue;let h=c.spec.place||c.spec.replaces[0]||c.spec.clip?.model;if(h)return{id:h,distance:l.distance}}},group:U}}import*as M2 from"three";var A6=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1208.2,-705.8],[1209.8,-488.2],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];var T0=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],L3=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],E6=800,l3=i8+0.25,P6=globalThis.requestIdleCallback?($)=>requestIdleCallback($,{timeout:200}):($)=>setTimeout($,16),q8={...k1,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1},treeShadowSpan:{value:320},treeForce:{value:-1}},o3=1.3,F6=Math.log(1.15),R0=`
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
    float cards=treeForce<0.?1.-smoothstep(c,c*${o3},span):treeForce;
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
}`,S0=`
${e2}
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
}`;async function o7($){let J=await h2("art/3d/"+$,{read:"blob"});return new Response(J.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function n7($,J,X){let G=J.templates[X],Y=G.vertexCount,V=G.vertexOffset*16,H=new DataView($),U=new Float32Array(Y*3),I=new Int8Array(Y*3),O=new Uint16Array(Y*2),K=new Uint8Array(Y),M=new Uint8Array(Y),W=new Uint8Array(Y);for(let q=0;q<Y;q++){let L=V+q*16;for(let T=0;T<3;T++)U[3*q+T]=H.getInt16(L+2*T,!0)/64,I[3*q+T]=H.getInt8(L+6+T);K[q]=H.getUint8(L+9),O[2*q]=H.getUint16(L+10,!0),O[2*q+1]=H.getUint16(L+12,!0),M[q]=H.getUint8(L+14),W[q]=H.getUint8(L+15)}let D=new M2.BufferGeometry;return D.setAttribute("position",new M2.BufferAttribute(U,3)),D.setAttribute("normal",new M2.BufferAttribute(I,3,!0)),D.setAttribute("uv",new M2.BufferAttribute(O,2,!0)),D.setAttribute("kind",new M2.BufferAttribute(K,1)),D.setAttribute("drop",new M2.BufferAttribute(M,1)),D.setAttribute("ao",new M2.BufferAttribute(W,1)),D.setIndex(new M2.BufferAttribute(new Uint16Array($,J.vertexBytes+G.indexOffset*2,G.indexCount),1)),D}function i7($){let J=$.attributes.kind.array,X=$.attributes.position.array,G=$.index.array,_=[],Y=[];for(let W=0;W<J.length;W++)if(J[W]===2)Y.push(W);for(let W=0;W<G.length;W+=3)if(J[G[W]]===4)_.push(G[W],G[W+1],G[W+2]);if(Y.length<8)return null;let V=0,H=0,U=Y[0],I=Y[0];for(let W of Y){if(V+=X[W*3],H+=X[W*3+2],X[W*3+1]>X[U*3+1])U=W;if(X[W*3+1]<X[I*3+1])I=W}V/=Y.length,H/=Y.length;let O=[,,,,,,].fill(-1),K=[,,,,,,].fill(-1);for(let W of Y){if(W===U||W===I)continue;let D=X[W*3]-V,q=X[W*3+2]-H,L=D*D+q*q,T=Math.floor((Math.atan2(q,D)/Math.PI+1)*3)%6;if(L>K[T])K[T]=L,O[T]=W}let M=O.filter((W)=>W>=0);if(M.length<3)return null;for(let W=0;W<M.length;W++){let D=M[W],q=M[(W+1)%M.length];_.push(U,D,q,I,q,D)}return _}function s7($,J,X){let Y=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],V=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],H=[150,170,230,230,170,150],U=[0.5,0.75,0.5,0.6666666666666666],I=[],O=[],K=[],M=[],W=[],D=[],q=[],L=[];for(let E of $){let z=0,R=Math.abs(Math.sin(E[0][0]*12.9898+E[0][1]*78.233)*43758.5453)%1;for(let k=0;k<E.length;k++){let[C,a]=E[k],[b,t]=E[Math.max(0,k-1)],[W1,n]=E[Math.min(E.length-1,k+1)],p=W1-b,i=n-t,f=Math.hypot(p,i)||1;if(p/=f,i/=f,k)z+=Math.hypot(C-b,a-t);let Y1=i,G1=-p,o=J(C,a),B1=U[0]+(U[1]-U[0])*Math.abs(z/4%2-1),J1=I.length/3;if(Y.forEach(([H1,x],N1)=>{I.push(C+Y1*H1,o+x,a+G1*H1),O.push(Math.round(Y1*V[N1][0]*127),Math.round(V[N1][1]*127),Math.round(G1*V[N1][0]*127)),K.push(Math.round(B1*65535),Math.round((U[2]+(U[3]-U[2])*N1/5)*65535)),M.push(2),W.push(0),D.push(H[N1]),q.push(6,R,1)}),k)for(let H1=0;H1<5;H1++){let x=J1-6+H1,N1=J1+H1;L.push(x,N1,x+1,x+1,N1,N1+1)}}}let T=new M2.BufferGeometry;T.setAttribute("position",new M2.BufferAttribute(new Float32Array(I),3)),T.setAttribute("normal",new M2.BufferAttribute(new Int8Array(O),3,!0)),T.setAttribute("uv",new M2.BufferAttribute(new Uint16Array(K),2,!0)),T.setAttribute("kind",new M2.BufferAttribute(new Uint8Array(M),1)),T.setAttribute("drop",new M2.BufferAttribute(new Uint8Array(W),1)),T.setAttribute("ao",new M2.BufferAttribute(new Uint8Array(D),1)),T.setAttribute("treeInfo",new M2.BufferAttribute(new Float32Array(q),3)),T.setIndex(new M2.BufferAttribute(new Uint32Array(L),1)),T.computeBoundingSphere();let F=new M2.Mesh(T,X);return F.renderOrder=l3,F.layers.enable(3),F}function j0($,J,X,G,_,Y,V=new Set,H=[]){let U=new M2.Group;$.add(U);let I=new Set(A6.map(([Z1,D1])=>Z1+","+D1)),O=(Z1)=>D6.some(([D1,s,g1])=>(Z1[1]-D1)**2+(Z1[2]-s)**2<g1*g1),K=[],M=[];J.forEach((Z1,D1)=>{if(!I.has(Z1[1]+","+Z1[2])&&!O(Z1)&&!V.has(Z1))K.push(Z1),M.push(Number(_[D1])||0)});let W=new Uint8Array(K.length),D=new Uint8Array(K.length),q=new M2.ShaderMaterial({uniforms:q8,vertexShader:R0,fragmentShader:S0,side:M2.DoubleSide,defines:{INSTANCED:1,TREE_EQUAL:1},depthFunc:M2.EqualDepth,depthWrite:!1}),L=new M2.ShaderMaterial({uniforms:q8,vertexShader:R0,fragmentShader:S0,side:M2.DoubleSide,defines:{INSTANCED:1,TREE_PREPASS:1},colorWrite:!1}),T=new M2.ShaderMaterial({uniforms:q8,vertexShader:R0,fragmentShader:S0,side:M2.DoubleSide}),F=new M2.Object3D,E=new Map,z=new Map,R=!1,k,C=L3[y2().treeDetail]||L3[2],a=[],b=!1,t=null,W1=0,n=null,p=!1,i=()=>!y2().treeDetail;q8.treeClumps.value=i()?0:1;let f=new Set,Y1=0,G1=0,o=0,B1=0,J1=new Map,H1=new Float32Array(K.length),x=(Z1)=>Math.abs(Math.round(Z1[1]*7+Z1[2]*13))%2,N1=(Z1)=>Math.abs(Math.sin(Z1[1]*12.9898+Z1[2]*78.233)*43758.5453)%1,A1=(Z1)=>{let[,D1,s,g1]=Z1;return F.position.set(D1,G(D1,s),s),F.rotation.set(0,Math.abs(D1*19+s*37)%6.28,0),F.scale.setScalar(g1),F.updateMatrix(),F.matrix};function x1(Z1){let D1=M[Z1];return D1===1?5:D1===2?7:D1===3?4:D1===4?2:D1===5?9:0}let b1=k8.then(()=>Promise.all([o7("trees-species.bin.gz"),h2("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((Z1)=>Z1.ok?Z1.json():null).catch(()=>null),L8(()=>X8("art/3d/tree-atlas.webp")),o8()])).then((Z1)=>Z3(()=>Z1)).then(([Z1,D1,s,g1])=>{g1.flipY=!1,g1.anisotropy=4,g1.generateMipmaps=!0,g1.minFilter=M2.LinearMipmapLinearFilter,q8.treeAtlas.value=g1,q8.treeBark.value=D1.barkCells.map((c)=>new M2.Vector4(...c));let t1=new Map;J.forEach((c,h)=>t1.set(c,h)),K.forEach((c,h)=>{let m=s?.species?.[t1.get(c)];W[h]=m===void 0?x1(h):parseInt(m,36),D[h]=s?.paint?.[t1.get(c)]==="1"?16:0;let F1=s?.scale?.[t1.get(c)];if(F1)K[h]=[c[0],c[1],c[2],F1]});let s1=K.map((c)=>c[3]).sort((c,h)=>c-h),Y2=s1[s1.length>>1]||1;K.forEach((c,h)=>{let m=Math.abs(Math.sin(c[1]*39.3468+c[2]*11.135)*24634.6345)%1;H1[h]=Math.min(1.1,Math.max(0.93,Math.sqrt(c[3]/Y2)))*(0.97+0.15*m)});let A2=new Map,Q2=(c)=>{if(!A2.has(c))A2.set(c,n7(Z1,D1,c));return A2.get(c)},B=(c,h)=>{let m=0,F1=0,P1=0,V1=c.map((S1)=>{let L1=Q2(T0[W[S1]]+(h?"-farlow-":"-far-")+x(K[S1]));return m+=L1.attributes.position.count,F1+=L1.index.count,L1.userData.coarse??=i7(L1)||Array.from(L1.index.array),P1+=L1.userData.coarse.length,L1}),U1=new Float32Array(m*3),i1=new Int8Array(m*3),O1=new Uint16Array(m*2),l1=new Uint8Array(m),C2=new Uint8Array(m),I1=new Uint8Array(m),N=new Float32Array(m*3),j=new Uint32Array(F1),g=new Uint32Array(P1),v=new Map,r=0,M1=0,w1=0;c.forEach((S1,L1)=>{let f1=V1[L1],h1=f1.attributes.position.count,C1=A1(K[S1]).elements,E1=f1.attributes.position.array,y1=f1.attributes.normal.array,L2=W[S1],I2=N1(K[S1]);for(let n1=0,E2=3*r;n1<h1;n1++,E2+=3){let H2=E1[3*n1],q2=E1[3*n1+1],X2=E1[3*n1+2];U1[E2]=C1[0]*H2+C1[4]*q2+C1[8]*X2+C1[12],U1[E2+1]=C1[1]*H2+C1[5]*q2+C1[9]*X2+C1[13],U1[E2+2]=C1[2]*H2+C1[6]*q2+C1[10]*X2+C1[14];let p2=y1[3*n1],U2=y1[3*n1+1],t2=y1[3*n1+2],Q8=C1[0]*p2+C1[4]*U2+C1[8]*t2,x2=C1[1]*p2+C1[5]*U2+C1[9]*t2,c2=C1[2]*p2+C1[6]*U2+C1[10]*t2,T2=127/(Math.hypot(Q8,x2,c2)||1);i1[E2]=Math.round(Q8*T2),i1[E2+1]=Math.round(x2*T2),i1[E2+2]=Math.round(c2*T2),N[E2]=L2,N[E2+1]=I2,N[E2+2]=1}O1.set(f1.attributes.uv.array,r*2),l1.set(f1.attributes.kind.array,r),C2.set(f1.attributes.drop.array,r),I1.set(f1.attributes.ao.array,r);for(let n1=0;n1<f1.index.count;n1++)j[M1+n1]=f1.index.array[n1]+r;for(let n1 of f1.userData.coarse)g[w1++]=n1+r;v.set(S1,{start:r,count:h1,template:f1}),r+=h1,M1+=f1.index.count});let K1=new M2.BufferGeometry;K1.setAttribute("position",new M2.BufferAttribute(U1,3)),K1.setAttribute("normal",new M2.BufferAttribute(i1,3,!0)),K1.setAttribute("uv",new M2.BufferAttribute(O1,2,!0)),K1.setAttribute("kind",new M2.BufferAttribute(l1,1)),K1.setAttribute("drop",new M2.BufferAttribute(C2,1)),K1.setAttribute("ao",new M2.BufferAttribute(I1,1)),K1.setAttribute("treeInfo",new M2.BufferAttribute(N,3)),K1.setIndex(new M2.BufferAttribute(j,1));let e=new M2.Mesh(K1,T);e.renderOrder=l3,e.layers.enable(3),e.userData.full=K1.index,e.userData.coarse=new M2.BufferAttribute(g,1),K1.computeBoundingSphere();for(let S1 of v.values())S1.mesh=e;return{mesh:e,refs:v}},P=()=>{let c=new Map;return K.forEach((h,m)=>{let F1=[Math.floor(h[1]/E6),Math.floor(h[2]/E6)].join("/");if(!c.has(F1))c.set(F1,[]);c.get(F1).push(m)}),[...c.values()]},l=(c,h)=>{for(let m of a)U.remove(m),m.geometry.dispose();a=[],E.clear(),b=h,t=null;for(let{mesh:m,refs:F1}of c){if(p)m.geometry.setIndex(m.userData.coarse);U.add(m),a.push(m);for(let[P1,V1]of F1)E.set(P1,V1)}for(let m of j1)$2(m,!1);for(let m of f)if(J1.has(m))V2(m,J1.get(m));else $2(m,!1)};if(n=(c,h=!1)=>{let m=++W1,F1=P();if(!h){l(F1.map((U1)=>B(U1,c)),c);return}let P1=[];t=c;let V1=()=>{if(m!==W1){for(let U1 of P1)U1.mesh.geometry.dispose();return}if(P1.push(B(F1[P1.length],c)),P1.length<F1.length){P6(V1);return}l(P1,c),X()};P6(V1)},n(i()),H.length)U.add(s7(H,G,T));for(let c of T0)for(let h of[0,1]){let m=c+"-near-"+h,F1=Q2(m).clone();F1.setAttribute("treeInfo",new M2.InstancedBufferAttribute(new Float32Array(Math.max(3*L3[2].count,C.count)*3),3));let P1=new M2.InstancedMesh(F1,q,Math.max(3*L3[2].count,C.count));P1.renderOrder=l3,P1.layers.enable(3),P1.count=0,P1.frustumCulled=!1;let V1=new M2.InstancedMesh(F1,L,P1.instanceMatrix.count);V1.instanceMatrix=P1.instanceMatrix,V1.renderOrder=l3-0.01,V1.layers.enable(3),V1.count=0,V1.visible=!1,V1.frustumCulled=!1,P1.userData.pre=V1,U.add(V1,P1),z.set(m,P1)}if(R=!0,X(),Y?.(),J2)$1(J2);if(k)O2(...k)}).catch((Z1)=>console.warn("Trees",Z1));function $2(Z1,D1){let{mesh:s,start:g1,count:t1}=E.get(Z1),s1=s.geometry.attributes.kind,Y2=E.get(Z1).kinds??=s1.array.slice(g1,g1+t1);if(D1)s1.array.set(Y2,g1);else s1.array.fill(9,g1,g1+t1);s1.addUpdateRange(g1,t1),s1.needsUpdate=!0}let J2=null,j1=new Set,u=(Z1)=>{let D1=Z1[1]-J2.x,s=Z1[2]-J2.z,g1=D1*J2.dx+s*J2.dz;return g1>-(J2.back??J2.r)&&g1<J2.length&&Math.abs(D1*J2.dz-s*J2.dx)<J2.r+3.4*Z1[3]};function $1(Z1){if(J2=Z1,!R)return;for(let D1 of j1)if(!f.has(D1))$2(D1,!0);if(j1=new Set,J2)K.forEach((D1,s)=>{if(u(D1)){if(j1.add(s),!f.has(s))$2(s,!1)}});if(Y1=0,k)O2(...k);X()}let p1=(Z1)=>Math.max(1,Math.round(C.span*H1[Z1])),T1=1.24;function V2(Z1,D1){let{mesh:s,start:g1,count:t1}=E.get(Z1),s1=s.geometry.attributes.treeInfo,Y2=D1?-D1:1;for(let A2=g1;A2<g1+t1;A2++)s1.array[3*A2+2]=Y2;s1.addUpdateRange(3*g1,3*t1),s1.needsUpdate=!0}function O2(Z1,D1,s=k?.[2]){if(k=[Z1.clone(),D1,s],!R)return;let{flat:g1,radius:t1}=C,s1=s?Math.sin(s.azimuth):0,Y2=s?Math.cos(s.azimuth):0,A2=s?Math.sin(s.pitch):1,Q2=s?Math.cos(s.pitch):0,B=s&&!g1?(I1)=>{let N=I1[1]-Z1.x,j=I1[2]-Z1.z;return Math.hypot(N*Y2-j*s1,(N*s1+j*Y2)*A2-5.5*I1[3]*Q2)}:(I1)=>Math.hypot(I1[1]-Z1.x,I1[2]-Z1.z),P=12+0.2*D1,l=D1*(s?.aspect||1)/2,c=D1/2,h=s&&!g1?(I1)=>{let N=I1[1]-Z1.x,j=I1[2]-Z1.z;return Math.max(0,Math.abs(N*Y2-j*s1)-l,Math.abs((N*s1+j*Y2)*A2-5.5*I1[3]*Q2)-c)}:()=>0,m=C.span*T1*o3,F1=g1?()=>D1<=C.span:(I1)=>D1<m*(f.has(I1)?1.5:1.25),P1=s?.aspect||1,V1=s&&!g1?(I1)=>{let N=I1[1]-Z1.x,j=I1[2]-Z1.z;return Math.max(Math.abs(N*Y2-j*s1)/P1,Math.abs((N*s1+j*Y2)*A2-5.5*I1[3]*Q2))}:B,U1=K.map((I1,N)=>[g1?B(I1):V1(I1),N,h(I1)]).filter(([I1,N,j])=>!j1.has(N)&&F1(N)&&(!g1||I1<t1)&&j<(f.has(N)?2*P:P)).sort((I1,N)=>f.has(N[1])-f.has(I1[1])||I1[0]-N[0]),i1=U1.filter((I1)=>I1[2]===0);o=i1.length,U1.length=Math.min(U1.length,3*C.count);let O1=(I1)=>(I1[1]-Z1.x)*s1+(I1[2]-Z1.z)*Y2;U1.sort(s&&!g1?(I1,N)=>O1(K[N[1]])-O1(K[I1[1]]):(I1,N)=>I1[0]-N[0]);let l1=new Set(U1.map(([,I1])=>I1));if(!g1){let I1=Math.exp(Math.round(Math.log(D1)/F6)*F6),N=q8.treeShadowSpan.value;if(I1!==N){let j=(g)=>[...J1.values()].some((v)=>g>v&&g<v*o3);if(q8.treeShadowSpan.value=I1,j(N)||j(I1))G1++,X()}}if(Math.abs(D1-Y1)<Y1*0.12&&l1.size===f.size&&[...l1].every((I1)=>f.has(I1)))return;for(let I1 of f)if(!l1.has(I1)){if(J1.has(I1))V2(I1,0),J1.delete(I1);$2(I1,!j1.has(I1))}for(let I1 of z.values())I1.count=0,I1.visible=!1;let C2=new Set;for(let[I1,N]of U1){let j=K[N],g=z.get(T0[W[N]]+"-near-"+x(j)),v=g.geometry.attributes.treeInfo;if(g.count>=g.instanceMatrix.count)continue;let r=C.detail;if(g1){if(!f.has(N))$2(N,!1)}else{let M1=p1(N),w1=f.has(N)?J1.get(N):void 0,K1=Math.max(1,Math.floor(D1/o3)),e=w1??M1;if(w1===void 0&&K1<M1&&Y1>0)e=K1,B2.add(N);if(J1.get(N)!==e)V2(N,e),J1.set(N,e);r+=2+e,D2.set(N,[g,g.count])}g.visible=!0,C2.add(N),v.setXYZ(g.count,W[N]+D[N],N1(j),r),v.needsUpdate=!0,g.setMatrixAt(g.count++,A1(j)),g.instanceMatrix.needsUpdate=!0}for(let I1 of f)if(!C2.has(I1)&&l1.has(I1)){if(J1.has(I1))V2(I1,0),J1.delete(I1);$2(I1,!0)}for(let I1 of z.values())I1.userData.pre.count=I1.count,I1.userData.pre.visible=I1.visible;if(B1=i1.filter((I1)=>!C2.has(I1[1])).length,f=C2,Y1=D1,G1++,X(),B2.size&&!a1)a1=setTimeout(N2,Z2)}let B2=new Set,D2=new Map,Z2=60,a1=0;function N2(){a1=0;let Z1=k?.[1];for(let D1 of B2){let s=D2.get(D1);if(!f.has(D1)||!s||!Z1){B2.delete(D1);continue}let g1=p1(D1),t1=J1.get(D1)??g1,s1=t1>=Z1?g1:Math.min(g1,Math.max(t1+1,Math.round(t1*1.04)));if(s1>=g1)s1=g1,B2.delete(D1);V2(D1,s1),J1.set(D1,s1);let[Y2,A2]=s,Q2=Y2.geometry.attributes.treeInfo;Q2.setZ(A2,C.detail+2+s1),Q2.needsUpdate=!0}if(B2.size)a1=setTimeout(N2,Z2);else G1++;X()}if(H8((Z1,D1)=>{C=L3[D1.treeDetail]||L3[2],Y1=0,q8.treeClumps.value=D1.treeDetail>0?1:0;let s=!D1.treeDetail;if(n){if(s===b)W1++,t=null;else if(s!==t)n(s,!0)}if(k)O2(...k)}),/(?:^|[#&?])debug\b/.test(location.hash+location.search))globalThis.__trees={uniforms:q8,stats:()=>({kept:K.length,shown:f.size,wanted:o,hullIn:B1,rising:B2.size,fading:J1.size,shadowSpan:q8.treeShadowSpan.value,c:[...J1.values()].sort((Z1,D1)=>Z1-D1)})};return{group:U,update:O2,get version(){return G1},loaded:b1.then(()=>{},()=>{}),coarse(Z1){if(Z1===p)return;p=Z1;for(let D1 of a)D1.geometry.setIndex(Z1?D1.userData.coarse:D1.userData.full)},cut(Z1){if(Z1!==J2&&(Z1||J2))$1(Z1)},season(Z1,D1){if(D1!==void 0)q8.treeDay.value=D1},renderShadow(Z1,D1,s){if(!R)return;let g1=s.layers.mask,t1=D1.background,s1=Z1.autoClear;q8.treeDepth.value=1,s.layers.set(3),D1.background=null,Z1.autoClear=!1,Z1.render(D1,s),q8.treeDepth.value=0,s.layers.mask=g1,D1.background=t1,Z1.autoClear=s1}}}var L6=()=>a2.tier!=="low",r7="2",n3=new Map;function a7($,J){if(!n3.has($))n3.set($,h2($+"facade-layout.json"+C6(J),{tries:3}).catch((X)=>{throw n3.delete($),X}));return n3.get($)}var C6=($)=>($?$+"&":"?")+"atlas="+r7;async function z0($,J,X,G){let _=["colour"+X,"mask"+X,...$.includes("tsinghua")?[]:["sky"]],[Y,...V]=await Promise.all([a7($,J),..._.map((H)=>L8(()=>X8($+"facade-"+H+".webp"+C6(J),{priority:G}),{tries:3}))]);for(let H of V)H.anisotropy=4;return{textures:V,layout:Y}}var q6="orbit-worker.js?v=overview11";async function k0($,J){let X=globalThis.campusWorkers?.pop()||null;if(!X&&typeof Worker==="function")X=new Worker(q6),X.onerror=(K)=>{K.preventDefault?.(),X.failed=!0};let G=await J,_=G.geometryRevision?"?v="+encodeURIComponent(G.geometryRevision):"",Y=$+"campus.bin.gz"+_,V=()=>h2(Y,{read:"blob",options:{cache:"reload"},tries:3}),H=I3($+"campus-first.bin.gz"),U=h2(H||Y,{read:"blob",fetcher:M8}).then((K)=>({blob:K}),(K)=>({error:K}));return{catalog:G,geometry:U,appearance:()=>z0($,_,"-preview").then((K)=>({atlas:K,full:!1}),()=>z0($,_,"").then((K)=>({atlas:K,full:!0}))).catch((K)=>{return console.warn("Building appearance",$,K),null}),revision:_,reload:V,full:H?()=>h2(Y,{read:"blob",tries:3}):null,worker:X}}function t7($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function w0($,J,X,G,_,Y,V,H,U=()=>""){let{catalog:I,revision:O}=J,K=I.models,M=J6($,I,V,Y,X),W=new Uint8Array(K.length),D=new R1.DataTexture(W,K.length,1,R1.RedFormat,R1.UnsignedByteType);D.needsUpdate=!0;let q=new R1.TextureLoader,L=()=>a2.tier==="low"?1:4,T=q.load("art/3d/materials-preview.webp",X);T.anisotropy=L();let F=new R1.DataTexture(Uint8Array.from(K.flatMap((Q)=>[M0[Q.id]||0,Math.round(255*t7(U(Q.id))),Math.round(255*(Q.wallLum??0.5)),255])),K.length,1,R1.RGBAFormat);F.needsUpdate=!0;let E=(Q)=>K.flatMap((A)=>A[Q]?[...A[Q].map((w)=>Math.min(255,Math.round(w*128))),255]:[0,0,0,0]),z=K.flatMap((Q)=>Q.roofSw!==void 0?[Q.roofSw,0,0,255]:[0,0,0,0]),R=new R1.DataTexture(Uint8Array.from([...E("tone"),...E("roofTone"),...z]),K.length,3,R1.RGBAFormat);R.needsUpdate=!0;let k=!1,C=!1,a=K.some((Q)=>M0[Q.id]),b={...Y,...h5,...Y6(K,V),finishes:{value:F},tones:{value:R},masonry:{value:T},masonryReady:{value:0},palette:{value:T},paletteNormal:{value:T},paletteDetail:{value:0},visibility:{value:D},count:{value:K.length},clipLo:{value:Array.from({length:8},()=>new R1.Vector3)},clipHi:{value:Array.from({length:8},()=>new R1.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},t=new Float32Array(K.length*8),W1=new Set(t8.flatMap((Q)=>Q.replaces||[]));for(let[Q,A]of K.entries())t.set(A.bounds.slice(0,3),Q*8),t[Q*8+3]=W1.has(A.id)?1:0,t.set(A.bounds.slice(3).map((w,y)=>Math.max(0.01,w-A.bounds[y])),Q*8+4);let n=new R1.DataTexture(t,2,K.length,R1.RGBAFormat,R1.FloatType);n.needsUpdate=!0,Object.assign(b,{boxTexture:{value:n},facadeCrisp:{value:L6()},faceColour:{value:T},faceMask:{value:T},faceSky:{value:T},faceColourPrev:{value:T},faceMaskPrev:{value:T},faceSwap:{value:1},faceSkyWeight:{value:new R1.Vector2(0,0)},faceReady:{value:0},faceRects:{value:T},faceGutter:{value:2},faceAtlas:{value:new R1.Vector2(1,1)}});let p=new Map;H8(()=>{b.facadeCrisp.value=L6(),p.clear(),T.anisotropy=L(),T.needsUpdate=!0,X()});function i(Q,A,w){if(Date.now()<(p.get(Q)||0))return;p.set(Q,1/0),X8(A,{priority:"low",flipY:!0}).then((y)=>{if(V1){y.dispose();return}y.anisotropy=L(),w(y),X()},()=>p.set(Q,Date.now()+30000))}let f=!1,Y1=0;function G1(Q){if(Q.value>0)return;let A=performance.now();Q.value=0.001;let w=(y)=>{if(V1)return;let Q1=Math.min(1,Math.max(0,(y-A)/450));if(Q.value=Math.max(0.001,1-(1-Q1)*(1-Q1)*(1-Q1)),X(),Q1<1)requestAnimationFrame(w)};requestAnimationFrame(w)}function o({textures:[Q,A,w],layout:y}){if(b.faceReady.value){if(b.faceColourPrev.value!==T)b.faceColourPrev.value.dispose(),b.faceMaskPrev.value.dispose();if(b.faceColourPrev.value=b.faceColour.value,b.faceMaskPrev.value=b.faceMask.value,b.faceSky.value!==T)b.faceSky.value.dispose();let Q1=performance.now(),_1=[b.faceColour.value,b.faceMask.value];b.faceSwap.value=0;let z1=(e1)=>{if(V1)return;let m1=Math.min(1,Math.max(0,(e1-Q1)/450));if(b.faceSwap.value=1-(1-m1)*(1-m1)*(1-m1),X(),m1<1)return requestAnimationFrame(z1);if(b.faceColourPrev.value===_1[0]){for(let G2 of _1)G2.dispose();b.faceColourPrev.value=b.faceMaskPrev.value=T}};requestAnimationFrame(z1)}if(b.faceRects.value===T){let Q1=new Map(y.ids.map((e1,m1)=>[e1,m1])),_1=new Float32Array(K.length*20);for(let[e1,m1]of K.entries()){let G2=Q1.get(m1.id);if(G2!==void 0)_1.set(y.rects.slice(G2*20,G2*20+20),e1*20)}let z1=new R1.DataTexture(_1,5,K.length,R1.RGBAFormat,R1.FloatType);z1.needsUpdate=!0,b.faceRects.value=z1,b.faceAtlas.value.set(...y.size),b.faceGutter.value=y.gutter}b.faceColour.value=Q,b.faceMask.value=A,b.faceSky.value=w||T,G1(b.faceReady)}function B1(Q,A=!1){let w=Q?V.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(A)w.SOLID=1;return new R1.ShaderMaterial({side:R1.DoubleSide,uniforms:b,defines:w,vertexShader:`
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
        ${Q6}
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
        ${e2}
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;varying float roofSw,landmarked;
        uniform float facadeCrisp;
        #else
        varying vec4 vRoof;
        #endif
        ${p5}
        #ifdef FACADES
        ${H6}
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
          }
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
        }`})}let J1=B1(!0),H1=B1(!1),x=B1(!0,!0),N1=B1(!1,!0);P0(H1),P0(N1);let A1=!1,x1=!1,b1=null;function $2(){if(x1||V1)return;x1=!0;let Q=new R1.BufferGeometry;Q.setAttribute("position",new R1.Float32BufferAttribute(new Float32Array(9),3)),Q.setAttribute("tint",new R1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),Q.setAttribute("owner",new R1.Float32BufferAttribute(new Float32Array(3),1)),Q.setAttribute("roofNormal",new R1.Int8BufferAttribute(new Int8Array(12),4,!0));let A=new R1.Group;A.add(new R1.Mesh(Q,N1),new R1.Mesh(Q,x));for(let w of A.children)w.frustumCulled=!1;n8(A,()=>{if(Q.dispose(),V1)return;A1=!0,j1(),X()})}let J2=()=>new Set(l1.map((Q)=>Q.owner));function j1(){if(!A1)return;let Q=J2(),A=new Set;for(let _1 of C1.keys())A.add(_1);let w=(_1,z1)=>{let e1=!A.has(_1)&&W[_1]===255,m1=e1&&!Q.has(_1)?N1:e1?p1(_1,z1):H1;if(!Array.isArray(m1)&&z1.geometry.groups.length)z1.geometry.clearGroups(),z1.geometry.userData.splitKey=null;if(z1.material!==m1){z1.material=m1;let G2=Array.isArray(m1)?H1:m1;for(let R2 of z1.children)if(R2.material===H1||R2.material===N1)R2.material=G2}};for(let[_1,z1]of a1)w(_1,z1);let y=n1?.requested();if(y!=null&&n1.showing(y))for(let _1 of n1.meshes())w(y,_1);let Q1=(_1)=>A.has(_1)||Q.has(_1);if(b1)for(let[_1,z1]of Z2.entries())$1(z1,b1[_1],Q1);if(N)$1(N,null,Q1,A.size+Q.size)}let u=[x,J1];function $1(Q,A,w,y){let Q1=Q.geometry,_1=x,z1=null,e1=A?A.some(w):y>0;if(e1&&!r.size)_1=J1;else if(e1){_1=u,z1=[];let m1=(G2,R2)=>{let z2=r.get(G2);if(!z2||!z2[1])return;let S2=z1.at(-1);if(S2&&S2[2]===R2&&S2[0]+S2[1]===z2[0])S2[1]+=z2[1];else z1.push([z2[0],z2[1],R2])};if(A)for(let G2 of A)m1(G2,w(G2)?1:0);else for(let G2 of r.keys())m1(G2,w(G2)?1:0)}if(!z1&&!Q1.groups.length){Q.material=_1;return}if(Q1.clearGroups(),z1)for(let[m1,G2,R2]of z1)Q1.addGroup(m1,G2,R2);Q.material=_1}function p1(Q,A){let w=l1.slice(0,8).filter((z1)=>z1.owner===Q).map((z1)=>z1.box),y=w.map((z1)=>z1.join(",")).join(";"),Q1=A.geometry,_1=A.userData.split;if(_1?.key!==y){let z1=Q1.getAttribute("position").array,e1=Q1.index?.array,m1=e1?e1.length:Q1.getAttribute("position").count,R2=[],z2=-1,S2=0,o2=(j2)=>{if(z2>=0&&z2<2&&j2>S2)R2.push([S2,j2-S2,z2])};for(let j2=0;j2<m1/3;j2++){let s2=e1?e1[j2*3]*3:j2*9,D8=e1?e1[j2*3+1]*3:j2*9+3,$3=e1?e1[j2*3+2]*3:j2*9+6,R8=!0,I8=!1;for(let K2 of w){let B8=!1,f8=!0;for(let n2=0;n2<3;n2++){let E8=z1[s2+n2],J8=z1[D8+n2],c8=z1[$3+n2];if(E8<K2[n2]-0.01&&J8<K2[n2]-0.01&&c8<K2[n2]-0.01||E8>K2[n2+3]+0.01&&J8>K2[n2+3]+0.01&&c8>K2[n2+3]+0.01)B8=!0;if(!(Math.min(E8,J8,c8)>K2[n2]+0.01&&Math.max(E8,J8,c8)<K2[n2+3]-0.01))f8=!1}if(f8){I8=!0;break}if(!B8)R8=!1}let o1=I8?z2===1?1:2:R8?0:1;if(o1!==z2)o2(j2*3),z2=o1,S2=j2*3}o2(m1);let $8=[];for(let j2 of R2){let s2=j2[2]===0&&j2[1]<3000?[j2[0],j2[1],1]:j2,D8=$8.at(-1);if(D8&&D8[2]===s2[2]&&s2[0]-D8[0]-D8[1]<=(s2[2]===1?3000:0))D8[1]=s2[0]+s2[1]-D8[0];else $8.push([...s2])}_1=A.userData.split={key:y,groups:$8,materials:_1?.materials||[N1,H1]}}if(Q1.userData.splitKey!==y||!Q1.groups.length){Q1.clearGroups();for(let[z1,e1,m1]of _1.groups)Q1.addGroup(z1,e1,m1);Q1.userData.splitKey=y}return _1.materials}let T1=new R1.BufferGeometry;T1.setAttribute("position",new R1.Float32BufferAttribute(new Float32Array(9),3)),T1.setAttribute("tint",new R1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),T1.setAttribute("owner",new R1.Float32BufferAttribute(new Float32Array(3),1));let V2=new R1.Mesh(T1,J1);V2.frustumCulled=!1,$.add(V2);let O2,B2=null,D2=0,Z2=[],a1=new Map,N2=new Map,Z1=new R1.Vector3,D1=new R1.Matrix4,s=new R1.Frustum,g1=new R1.Frustum,t1=new R1.Frustum,s1=new R1.Matrix4,Y2=new R1.Vector3,A2=new R1.Vector2,Q2=K.map((Q)=>new R1.Box3(new R1.Vector3(...Q.bounds.slice(0,3)),new R1.Vector3(...Q.bounds.slice(3)))),B=Q2.map((Q)=>Q.getSize(new R1.Vector3).length()),P=new Map,l=3,c=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),h=new Set,m=[],F1=[],P1=new Set,V1=!1,U1=!1,i1=new Float64Array(K.length),O1=new Set,l1=[],C2=new Set;for(let Q=0;Q<K.length;Q++){let A=K[Q],w=Math.floor(A.origin[0]/180)+","+Math.floor(A.origin[2]/180);if(!N2.has(w))N2.set(w,[]);N2.get(w).push({index:Q,origin:A.origin,count:A.count,offset:A.offset,retint:A.retint,bounds:A.bounds})}function I1(Q,A){let w=new R1.BufferGeometry;if(w.setAttribute("position",new R1.BufferAttribute(Q.position,3)),w.setAttribute("tint",new R1.BufferAttribute(Q.tint,4,!0)),w.setAttribute("owner",new R1.BufferAttribute(Q.owner,1)),Q.roof)w.setAttribute("roofNormal",new R1.BufferAttribute(Q.roof,4,!0));if(Q.index)w.setIndex(new R1.BufferAttribute(Q.index,1));if(Q.box&&Q.box[0]<=Q.box[3]){let Q1=Q.box;w.boundingBox=new R1.Box3(new R1.Vector3(Q1[0],Q1[1],Q1[2]),new R1.Vector3(Q1[3],Q1[4],Q1[5])),w.boundingSphere=w.boundingBox.getBoundingSphere(new R1.Sphere)}else B6(w,Q.position);let y=new R1.Mesh(w,A);if(y.renderOrder=i8,A===J1)y.layers.enable(2),$.add(y);else n8(y,()=>{if(!y.userData.gone)$.add(y),X()});return y}let N=null,j=!1;function g(Q,A,w){let y=new R1.BufferGeometry;y.setAttribute("position",new R1.BufferAttribute(Q.position,3)),y.setAttribute("tint",new R1.BufferAttribute(Q.tint,4,!0)),y.setAttribute("owner",new R1.BufferAttribute(Q.owner,1));let Q1=Q.position;for(let[z1,[e1,m1]]of A.entries()){let G2=new R1.BufferGeometry;for(let S2 of["position","tint","owner"])G2.setAttribute(S2,y.getAttribute(S2));G2.setDrawRange(e1,m1);let R2=G2.boundingBox=new R1.Box3;if(w&&m1)R2.min.fromArray(w,z1*6),R2.max.fromArray(w,z1*6+3);else for(let S2=e1;S2<e1+m1;S2++)R2.expandByPoint(Z1.set(Q1[S2*3],Q1[S2*3+1],Q1[S2*3+2]));G2.boundingSphere=R2.getBoundingSphere(new R1.Sphere);let z2=new R1.Mesh(G2,J1);z2.renderOrder=i8,z2.layers.enable(2),$.add(z2),Z2.push(z2)}let _1=[...N2.values()];if(_1.length===A.length)b1=_1.map((z1)=>z1.map((e1)=>e1.index));if(w){y.boundingBox=new R1.Box3;for(let z1 of Z2)y.boundingBox.union(z1.geometry.boundingBox);y.boundingSphere=y.boundingBox.getBoundingSphere(new R1.Sphere)}else y.computeBoundingBox(),y.computeBoundingSphere();N=new R1.Mesh(y,J1),N.renderOrder=i8,N.visible=!1,$.add(N);for(let z1 of O1)K1(z1,!0);for(let z1 of new Set(l1.map((e1)=>e1.owner)))S1(z1)}let v=new Map,r=new Map;function M1(Q=(A)=>K[A].count){r.clear();let A=0;for(let w of N2.values())for(let y of w){let Q1=Q(y.index);r.set(y.index,[A,Q1*3]),A+=Q1*3}}M1();function w1(Q,A){let[w,y]=r.get(A);Q.addUpdateRange(w*3,y*3),Q.needsUpdate=!0}function K1(Q,A){if(!N)return;let w=N.geometry.getAttribute("position"),y=w.array,[Q1,_1]=r.get(Q);if(A&&!v.has(Q)){if(!_1)return;v.set(Q,y.slice(Q1*3,(Q1+_1)*3));for(let z1=Q1+1;z1<Q1+_1;z1++)y.copyWithin(z1*3,Q1*3,Q1*3+3);w1(w,Q)}else if(!A&&v.has(Q))y.set(v.get(Q),Q1*3),v.delete(Q),w1(w,Q)}let e=new Map;function S1(Q){if(!N)return;let A=N.geometry.getAttribute("position"),w=A.array,y=e.get(Q);if(y)y.idx.forEach((m1,G2)=>w.set(y.keep.subarray(G2*3,G2*3+3),m1*3)),e.delete(Q);let Q1=l1.filter((m1)=>m1.owner===Q).map((m1)=>m1.box),_1=[],[z1,e1]=r.get(Q);if(Q1.length)for(let m1=z1;m1<z1+e1;m1+=3){let G2=(w[m1*3]+w[m1*3+3]+w[m1*3+6])/3,R2=(w[m1*3+1]+w[m1*3+4]+w[m1*3+7])/3,z2=(w[m1*3+2]+w[m1*3+5]+w[m1*3+8])/3;if(Q1.some((S2)=>G2>S2[0]&&G2<S2[3]&&R2>S2[1]&&R2<S2[4]&&z2>S2[2]&&z2<S2[5]))_1.push(m1,m1+1,m1+2)}if(_1.length){let m1=new Float32Array(_1.length*3);_1.forEach((G2,R2)=>m1.set(w.subarray(G2*3,G2*3+3),R2*3));for(let G2=0;G2<_1.length;G2+=3){let R2=_1[G2]*3;for(let z2 of[_1[G2+1],_1[G2+2]])w.set(w.subarray(R2,R2+3),z2*3)}e.set(Q,{idx:_1,keep:m1})}w1(A,Q)}let L1=new Set,f1=0,h1=null,C1=new Map,E1=[];function y1(Q){f1=0,E1.length=0,$.updateMatrixWorld();for(let[A,w]of C1){E1.push(Q2[A].clone().applyMatrix4($.matrixWorld));let y=Math.min(1,D3(w,Q,w.duration||200)/(w.duration||200));if(W[A]=Math.round(w.from+(w.to-w.from)*y),y===1){if(C1.delete(A),!w.to&&a1.has(A))a1.get(A).visible=!1;w.done?.()}}if(D.needsUpdate=!0,j1(),X.damage)X.damage(E1);else X();if(C1.size)f1=requestAnimationFrame(y1)}function L2(Q,A,w=0){if(O1.has(Q))return;let y=A?255:0;if(C1.get(Q)?.to===y||!C1.has(Q)&&W[Q]===y)return;if(w&&!y){if(C1.delete(Q),W[Q]=0,D.needsUpdate=!0,j1(),w>1)X();return}if(C1.set(Q,{from:W[Q],to:y,start:performance.now(),duration:200}),j1(),!f1)f1=requestAnimationFrame(y1)}function I2(){j1();for(let Q of L1){let A=a1.get(Q);if(A)A.visible=!n1.showing(Q);let w=A||n1.showing(Q)?255:0;L2(Q,w!==0)}X()}let n1=Z6(K,O,(Q)=>I1(Q,H1),(Q)=>{Q.userData.gone=!0,$.remove(Q),Q.geometry.dispose()},I2);function E2(Q){let A=a1.get(Q);if(!A)return;A.userData.gone=!0,$.remove(A),A.geometry.dispose();for(let w of A.children)w.geometry.dispose();a1.delete(Q),W[Q]=0,D.needsUpdate=!0}function H2(){if(!H()||!U1||V1)return;while(h.size<l){let Q=(y)=>!a1.has(y)&&!P1.has(y)&&!h.has(y),A=m.find(Q)??F1.find(Q);if(A===void 0)return;h.add(A);let w=K[A];O2.postMessage({key:A,url:V+"models/"+w.file+".bin.gz"+O,roofs:!0,glazing:!0,groups:[[{index:A,origin:w.origin,offset:0,count:w.detail,retint:w.retint}]]})}}function q2(Q){if(V1||U1)return;if(++D2>=3){console.error(V+"campus.bin.gz",Q),_();return}J.full=null,console.warn("Retrying overview",V,Q),setTimeout(()=>{if(V1)return;J.reload().then((A)=>{B2={...B2,compressed:A},O2.postMessage(B2)},(A)=>{console.error(V+"campus.bin.gz",A),_()})},i3(D2))}function X2(){if(J.worker?.failed)J.worker.terminate();O2=J.worker&&!J.worker.failed?J.worker:new Worker(q6),J.worker=null,O2.onmessage=U2,O2.onerror=(Q)=>{if(Q.preventDefault?.(),O2.terminate(),V1)return;if(++p2>=3){console.error("Geometry worker",V,Q.message),_();return}setTimeout(()=>{if(V1)return;if(X2(),h.clear(),!U1&&B2)O2.postMessage(B2);else H2();if(t2&&!Q8)H3.then(c2)},i3(p2))}}let p2=0;function U2({data:Q}){if(V1)return;if(Q.error){if(Q.key==="base"){q2(Q.error);return}if(Q.key==="full"){T2(Q.error);return}let A=Q.key,w=(P.get(A)||0)+1;if(P.set(A,w),P1.add(A),h.delete(A),w<3)setTimeout(()=>{P1.delete(A),H2()},w*1200);H2();return}if(Q.batch){if(Q.key==="base")$.remove(V2),T1.dispose();if(Q.key==="full"){T8(Q);return}if(Q.key==="base"&&Q.counts)M1((A)=>Q.counts[A]);if(Q.key==="base"&&Q.ranges)g(Q.batch,Q.ranges,Q.boxes);else if(Q.key==="base"){let A=I1(Q.batch,J1);Z2.push(A)}else if(m.includes(Q.key)||F1.includes(Q.key)){let A=m.includes(Q.key),w=I1(Q.batch,H1);if(a1.set(Q.key,w),w.visible=A&&!n1.showing(Q.key),A)L2(Q.key,!0);let y=V6(K[Q.key],Q.key,V);if(y){let Q1=new R1.Mesh(y,H1);Q1.renderOrder=i8,w.add(Q1)}j1()}X()}if(Q.done){if(Q.key==="full")return;if(Q.key==="base"){if(!U1)U1=!0,G(),$2();if(J.full&&!t2)t2=!0,H3.then(c2)}else h.delete(Q.key);H2()}}let t2=!1,Q8=!1,x2=0;function c2(){if(V1)return;J.full().then((Q)=>{if(!V1)O2.postMessage({key:"full",compressed:Q,groups:[...N2.values()],merged:!0})},T2)}function T2(Q){if(V1)return;if(++x2<3)setTimeout(c2,i3(x2));else console.warn("Full overview",V,Q?.message||Q)}function T8({batch:Q,ranges:A,boxes:w}){if(V1||!Q||Q8)return;Q8=!0;for(let y of Z2)$.remove(y),y.geometry.dispose();if(Z2.length=0,N)$.remove(N),N.geometry.dispose(),N=null;v.clear(),e.clear(),M1(),g(Q,A,w),N.visible=j;for(let y of Z2)y.visible=!j;j1(),X()}X2(),J.geometry.then(({blob:Q,error:A})=>{if(A){console.error("Overview geometry",V,A),_();return}B2={key:"base",compressed:Q,groups:[...N2.values()],merged:!0},O2.postMessage(B2)});let w8=Q2.reduce((Q,A)=>Q.union(A),new R1.Box3),p8=null;function b8(){return p8??=J.appearance().then((Q)=>{if(!Q||V1)return;if(f){for(let A of Q.atlas.textures)A.dispose();return}o(Q.atlas),f=Q.full,X()}),p8}J.geometry=null;let m8=!1;function V8(){if(m8||!h1||V1)return;m8=!0,queueMicrotask(()=>{if(m8=!1,!V1)e8.update(...h1)})}let e8={inView(Q){return Q.updateMatrixWorld(),s.setFromProjectionMatrix(D1.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse)),s.intersectsBox(w8)},requestAppearance:b8,surfaces(){return N?{position:N.geometry.getAttribute("position").array,owner:N.geometry.getAttribute("owner").array,models:K}:null},setWide(Q){if(j=Q,!N||N.visible===Q)return;N.visible=Q;for(let A of Z2)A.visible=!Q},shadowPass(Q){if(!N)return;if(j){if(Q)N.layers.enable(2);else N.layers.disable(2);return}N.visible=Q;for(let A of Z2)A.visible=!Q;if(Q)N.layers.enable(2);else N.layers.disable(2)},update(Q,A,w,y){if(h1=[Q,A,w,y],D1.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),s.setFromProjectionMatrix(D1),!p8&&s.intersectsBox(w8))b3.then(b8);let Q1=w/Math.max(1,A.clientHeight);if(U1&&Q1<1.5)M(s);if(Z1.copy(Y2).project(Q),Y2.copy(Q.position),Math.hypot(Z1.x,Z1.y)<2)A2.set(-Z1.x,-Z1.y);else A2.set(0,0);if(A2.lengthSq()>0.000001)A2.normalize();s1.makeScale(0.5555555555555556,0.5555555555555556,1),s1.elements[12]=-A2.x*0.35,s1.elements[13]=-A2.y*0.35,g1.setFromProjectionMatrix(s1.multiply(D1));let _1=[],z1=[];for(let o1=0;o1<K.length;o1++){let K2=K[o1];if(O1.has(o1)||C2.has(o1)||!g1.intersectsBox(Q2[o1]))continue;let B8=B[o1]*A.clientHeight/w,f8=L1.has(o1),n2=K2.id===y;if(B8<(f8?58:62)&&!n2)continue;Z1.fromArray(K2.origin).project(Q);let E8=Math.hypot(Z1.x,Z1.y);if(!s.intersectsBox(Q2[o1])){z1.push([B8/(1+0.8*E8)*(1+0.6*Math.max(0,(Z1.x*A2.x+Z1.y*A2.y)/Math.max(E8,0.001))),o1]);continue}_1.push([n2?1/0:B8,o1,f8])}_1.sort((o1,K2)=>K2[0]-o1[0]),z1.sort((o1,K2)=>K2[0]-o1[0]);let{triangleBudget:e1,nearModels:m1,textureSize:G2}=y2(),R2=G2>=1024;m=[];let z2=0;if(c)_1.length=z1.length=0;for(let[,o1]of _1){if(m.length&&(z2+K[o1].detail>e1||m.length>=m1))continue;m.push(o1),z2+=K[o1].detail}F1=[];let S2=0;for(let[,o1]of z1){if(F1.length>=m1/2||S2+K[o1].detail>e1*0.5)break;F1.push(o1),S2+=K[o1].detail}let o2=new Set(m);if(L1=o2,R2&&U1&&!f&&Date.now()>=Y1)Y1=1/0,_3.then(()=>z0(V,O,"","low")).then((o1)=>{if(V1)return;o(o1),f=!0,X()}).catch(()=>{Y1=Date.now()+30000});if(U1&&!C)C=!0,_3.then(()=>{if(V1)return;let o1=u5();if(o1.albedo!=="materials-preview")i(o1.albedo,"art/3d/"+o1.albedo+".webp",(K2)=>{b.palette.value=K2});if(o1.normal)i(o1.normal,"art/3d/"+o1.normal+".webp",(K2)=>{b.paletteNormal.value=K2,G1(b.paletteDetail)})});if(U1&&a&&!b.masonryReady.value&&!k)k=!0,_3.then(()=>h3("campus-masonry")).then((o1)=>{if(V1)return;b.masonry.value=o1,G1(b.masonryReady),X()}).catch(()=>{}).finally(()=>{k=!1});let $8=null,j2=1/0;if(Q1<0.125)for(let o1 of m){if(!K[o1].parts)continue;Z1.fromArray(K[o1].origin).project(Q);let K2=K[o1].id===y?0:Math.hypot(Z1.x,Z1.y)*(n1.showing(o1)?0.8:1);if(K2<0.9&&K2<j2)j2=K2,$8=o1}n1.update($8);let s2=performance.now(),D8=new Set(F1);for(let o1 of m)i1[o1]=s2;let $3=[...a1.keys()].filter((o1)=>!o2.has(o1)&&!C1.has(o1)).sort((o1,K2)=>D8.has(K2)-D8.has(o1)||i1[K2]-i1[o1]),R8=0,I8=e1*(a2.tier==="low"?0.6:1);for(let o1 of $3)if((R8+=K[o1].detail)>I8)E2(o1);s1.makeScale(0.7407407407407407,0.7407407407407407,1),t1.setFromProjectionMatrix(s1.multiply(D1));for(let[o1,K2]of a1){let B8=o2.has(o1)||s.intersectsBox(Q2[o1])?0:t1.intersectsBox(Q2[o1])?2:1;L2(o1,o2.has(o1),B8),K2.visible=(o2.has(o1)||W[o1]>0)&&!n1.showing(o1)}H2()},inspect(Q){let A=K.findIndex((w)=>w.id===Q);return{index:A,replaced:O1.has(A),mask:W[A],near:a1.has(A),nearVisible:a1.get(A)?.visible,parts:n1.showing(A),partMeshes:n1.meshes().length,desired:m.includes(A),ahead:F1.includes(A),pending:[...h]}},debugLevel(Q){for(let[A,w]of a1)W[A]=Q===null?L1.has(A)?255:0:Q,w.visible=W[A]>0&&!n1.showing(A);C1.clear(),D.needsUpdate=!0,j1(),X()},streaming(){let Q=(A)=>[...A].map((w)=>K[w].id);return{atlas:f?"full":b.faceReady.value>0?"preview":"none",desired:Q(m),ahead:Q(F1),near:Q(a1.keys()),pending:Q(h),failed:Q(P1),triangles:m.reduce((A,w)=>A+K[w].detail,0),inView:K.map((A,w)=>[A.id,g1.intersectsBox(Q2[w]),s.intersectsBox(Q2[w]),Math.round(B[w]*h1[1].clientHeight/h1[2]),A.detail,W[w],O1.has(w),A.file,A.bounds.map((y)=>Math.round(y))]).filter((A)=>A[2]).map((A)=>A.join("|"))}},level(Q){let A=K.findIndex((w)=>w.id===Q);if(A<0||O1.has(A)||C1.has(A)||n1.showing(A)||n1.requested()===A)return null;return W[A]===255&&a1.get(A)?.visible?"near":W[A]===0?"far":null},yieldTo(Q){let A=K.findIndex((w)=>w.id===Q);if(A<0||C2.has(A))return;C2.add(A),V8()},replace(Q,A,w=0){let y=K.findIndex((_1)=>_1.id===Q);if(y<0)return!1;C2.delete(y);let Q1=A&&w?e8.level(Q):null;if(Q1){if(O1.add(y),m=m.filter((_1)=>_1!==y),L1.delete(y),Q1==="far")E2(y);if(Q1==="near")K1(y,!0),C1.set(y,{from:255,to:0,start:performance.now(),duration:w,done:()=>{if(O1.has(y))E2(y),W[y]=255,D.needsUpdate=!0,j1()}});else C1.set(y,{from:0,to:255,start:performance.now(),duration:w,done:()=>{if(O1.has(y))K1(y,!0),j1()}});if(j1(),!f1)f1=requestAnimationFrame(y1);return X(),V8(),!0}if(A){if(O1.add(y),C1.delete(y),m=m.filter((_1)=>_1!==y),L1.delete(y),E2(y),W[y]=255,n1.showing(y)||n1.requested()===y)n1.update(null);K1(y,!0)}else O1.delete(y),C1.delete(y),W[y]=0,K1(y,!1);return D.needsUpdate=!0,j1(),X(),V8(),!0},clip(Q,A,w){let y=K.findIndex((Q1)=>Q1.id===Q);if(y<0)return!1;if(l1=l1.filter((Q1)=>Q1.owner!==y||!A.includes(Q1.box)),w)for(let Q1 of A)l1.push({owner:y,box:Q1});if(l1.length>8)console.warn("Too many clip boxes",l1.length);return l1.slice(0,8).forEach((Q1,_1)=>{b.clipLo.value[_1].fromArray(Q1.box,0),b.clipHi.value[_1].fromArray(Q1.box,3),b.clipOwner.value[_1]=Q1.owner}),b.clipCount.value=Math.min(8,l1.length),S1(y),j1(),X(),!0},pick(Q){let A=Q.intersectObjects([...a1.values()].filter((w)=>w.visible).concat(n1.meshes(),Z2),!1);for(let w of A){let y=w.object.geometry.getAttribute("owner").getX(w.face.a);if((w.object===N||Z2.includes(w.object))&&W[y])continue;return{id:K[y].id,distance:w.distance}}}};return e8}function T6($,J,X,G,_){let Y=Math.ceil(2*G/1.5),V=J-G,H=X-G,U=new Float32Array(Y*Y).fill(-1e4),I=new Float32Array(Y*Y).fill(-1e4),O=new Float32Array(Y*Y).fill(1e4),K=(W,D)=>[Math.floor((W-V)/1.5),Math.floor((D-H)/1.5)],M=(W,D,q,L,T,F)=>{let[E,z]=K(W,D),[R,k]=K(q,L);for(let C=Math.max(0,z);C<=Math.min(Y-1,k);C++)for(let a=Math.max(0,E);a<=Math.min(Y-1,R);a++){if(F&&!F(V+(a+0.5)*1.5,H+(C+0.5)*1.5))continue;let b=C*Y+a;if(T>U[b])U[b]=T}};for(let{position:W,owner:D,models:q}of $.meshes){let L=new Uint8Array(q.length);q.forEach((T,F)=>{if(_.has(T.id))L[F]=1});for(let T=0;T+8<W.length;T+=9){let F=W[T],E=W[T+2],z=W[T+3],R=W[T+5],k=W[T+6],C=W[T+8],a=Math.min(F,z,k),b=Math.max(F,z,k),t=Math.min(E,R,C),W1=Math.max(E,R,C);if(b<V||a>V+Y*1.5||W1<H||t>H+Y*1.5)continue;if(L[D[T/3]])continue;let n=(z-F)*(C-E)-(k-F)*(R-E);if(Math.abs(n)<0.0001)continue;let p=Math.max(W[T+1],W[T+4],W[T+7]);if(b-a<1.5&&W1-t<1.5){M(a,t,b,W1,p);continue}let i=Math.sign(n);M(a,t,b,W1,p,(f,Y1)=>i*((z-F)*(Y1-E)-(f-F)*(R-E))>=-0.6&&i*((k-z)*(Y1-R)-(f-z)*(C-R))>=-0.6&&i*((F-k)*(Y1-C)-(f-k)*(E-C))>=-0.6)}}for(let{id:W,bounds:D}of $.boxes||[]){if(_.has(W))continue;let q=(D[3]-D[0])*0.08,L=(D[5]-D[2])*0.08;M(D[0]+q,D[2]+L,D[3]-q,D[5]-L,D[4])}for(let[W,D,q,L,T]of $.trees||[]){if(Math.abs(W-J)>G+T||Math.abs(D-X)>G+T)continue;let[F,E]=K(W-T,D-T),[z,R]=K(W+T,D+T);for(let k=Math.max(0,E);k<=Math.min(Y-1,R);k++)for(let C=Math.max(0,F);C<=Math.min(Y-1,z);C++){let a=V+(C+0.5)*1.5-W,b=H+(k+0.5)*1.5-D;if(a*a+b*b>T*T)continue;let t=k*Y+C;I[t]=Math.max(I[t],q),O[t]=Math.min(O[t],L)}}return{n:Y,x0:V,z0:H,solid:U,crown:I,crownLow:O}}function C3($,J,X,G,_=!0,Y=null){let V=Math.PI/180,H=Math.cos(G*V),U=[Math.sin(X*V)*H,Math.sin(G*V),Math.cos(X*V)*H],[I,O,K,M,W,D]=J,q=Math.max(1,W-O),L=[],T=(n,p,i,f,Y1,G1)=>{let o=n*U[0]+p*U[2];if(o<0.12)return;for(let B1=0;B1<5;B1++)for(let[J1,H1]of[[0,2],[0.3,1.2],[0.65,0.7]]){let x=(B1+0.5)/5,N1=Math.min(1.5,q*0.3);L.push([i+(Y1-i)*x+n*0.6,O+N1+(q-N1)*J1*0.9,f+(G1-f)*x+p*0.6,o*H1])}};T(0,1,I,D,M,D),T(0,-1,I,K,M,K),T(1,0,M,K,M,D),T(-1,0,I,K,I,D);for(let n=0;n<3;n++)for(let p=0;p<3;p++)L.push([I+(M-I)*(n+0.5)/3,W+0.3,K+(D-K)*(p+0.5)/3,0.35]);if(Y)for(let n of[-3,0,3])for(let p of[1.2,3.5,Math.min(q,8)]){let i=Y[0]+U[2]*n+U[0]*0.8,f=Y[1]-U[0]*n+U[2]*0.8;L.push([i,O+p,f,3])}let{n:F,x0:E,z0:z,solid:R,crown:k,crownLow:C}=$,a=-1e4;for(let n=0;n<R.length;n++){if(R[n]>a)a=R[n];if(k[n]>a)a=k[n]}let b=1.0499999999999998/Math.max(0.2,Math.hypot(U[0],U[2])),t=0,W1=0;for(let[n,p,i,f]of L){let Y1=0;for(let G1=b;;G1+=b){let o=n+U[0]*G1,B1=p+U[1]*G1,J1=i+U[2]*G1;if(B1>a)break;let H1=Math.floor((o-E)/1.5),x=Math.floor((J1-z)/1.5);if(H1<0||x<0||H1>=F||x>=F)break;let N1=x*F+H1;if(B1<R[N1]+2){Y1=1;break}if(_&&B1<k[N1]&&B1>C[N1]){if(Y1+=0.3,Y1>=1){Y1=1;break}}}t+=Y1*f,W1+=f}return W1?t/W1:0}var s3=35,r3=20,v0=14,g0=24;function R6($,J,X,G,{turn:_=!0,maxPitch:Y=s3,turnLimit:V=45,trees:H=!0,entrance:U=null}={}){let I=_?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((M)=>Math.abs(M)<=V):[0],O=[G];for(let M=Math.ceil((G+1)/5)*5;M<=Y;M+=5)O.push(M);let K={azimuth:X,pitch:G,hidden:C3($,J,X,G,H,U),cost:0};if(K.cost=K.hidden,K.hidden<0.08)return K;for(let M of I)for(let W of O){if(!M&&W===G)continue;let D=C3($,J,X+M,W,H,U),q=D+0.0045*Math.abs(M)+0.006*(W-G);if(q<K.cost)K={azimuth:X+M,pitch:W,hidden:D,cost:q}}return K}function S6($,J,X,{entrance:G=null,aspect:_=1,free:Y=1,shift:V=0,low:H=0.22,extent:U=0,least:I=22,wall:O=0,roof:K=1,over:M=K}={}){let W=J*Math.PI/180,D=X*Math.PI/180,q=Math.sin(W),L=Math.cos(W),T=Math.cos(W),F=-Math.sin(W),E=($[0]+$[3])/2,z=($[2]+$[5])/2,R=($[3]-$[0])/2,k=($[5]-$[2])/2,C=E,a=z;if(G)[C,a]=G;else if(Math.max(R,k)>10.5){let x1=0.92*Math.min(Math.abs(q)>0.001?R/Math.abs(q):1e9,Math.abs(L)>0.001?k/Math.abs(L):1e9);C=E+q*x1,a=z+L*x1}let b=0,t=0,W1=0;for(let x1 of[$[0],$[3]])for(let b1 of[$[2],$[5]])for(let $2 of[$[1],$[4]]){let J2=x1-C,j1=b1-a,u=J2*T+j1*F;b=Math.min(b,u),t=Math.max(t,u),W1=Math.max(W1,-(J2*q+j1*L)*Math.sin(D)+($2-$[1])*Math.cos(D))}let p=1.08*Math.min(t-b,G?90:1e9)/Math.max(_,0.8),i=W1/((0.47+H)*Y),f=U||Math.max(I,p,Math.min(i,1.5*Math.max(p,40)*Math.max(1,0.75/Y))),Y1=(O||$[4]-$[1])*Math.cos(D),G1=Math.max(0,W1-Y1),o=V-H*Y,B1=(x1)=>Math.max(0,(0.5-o)*x1-Y1)/x1,H1=[((x1)=>Math.min(G1/x1,B1(x1)))(f),B1(f)];if(H1[0]>M){if(f=Math.max(I,Math.min(f,Y1/Math.max(0.05,0.5-o-K))),B1(f)>K)o=Math.min(V+0.08,0.5-K-Y1/f)}let x=f*_,N1=Math.max(-x/6,Math.min(x/6,(b+t)/2)),A1=-o*f/Math.max(0.2,Math.sin(D));return{target:[C-q*A1+T*N1,$[1],a-L*A1+F*N1],extent:f,entrance:[C,a],width:t-b,roof:[...H1,B1(f)]}}import*as m2 from"three";function j6([$,J,X,G,_,Y],V){let H=-G,U=X,I=V($,J),O=_/2,K=Math.max(2,Math.round(_/3.6)),M=[];for(let W=0;W<=K;W++){let D=-O+0.15+(_-0.3)*W/K;for(let q of[-1,1]){let L=q*(Y/2-0.25),T=$+X*D+H*L,F=J+G*D+U*L;M.push([T,Math.min(I,V(T,F)-0.03),F,D,L])}}return M}var z6={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},q3=48,X3=0.9,a3=1.12,e7=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],k6=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],$4=[0.25,0.2,0.06,0.24,0.28,0.1],x0={...k1,bikeExtras:{value:1},bikeScale:{value:0.05}},J4=`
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
}`,Z4=`
${e2}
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
}`;function K4(){let $=[],J=[],X=[],G=[];function _(W,D,q,L,T,F,E){let z=[W,D,q,L];for(let R of[0,1,2,0,2,3])$.push(...z[R]),J.push(...T),G.push(F),X.push(...E?E[R]:[0,0])}_([-X3,0,0],[X3,0,0],[X3,a3,0],[-X3,a3,0],[0,0,1],0,[[-X3,0],[X3,0],[X3,a3],[-X3,a3]]);let Y=0.31,V=1.01;_([Y-0.02,V,-0.28],[Y+0.02,V,-0.28],[Y+0.02,V,0.28],[Y-0.02,V,0.28],[0,1,0],1),_([Y+0.02,V-0.025,-0.28],[Y+0.02,V-0.025,0.28],[Y+0.02,V+0.005,0.28],[Y+0.02,V+0.005,-0.28],[1,0,0],1),_([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let H=0.47,U=0.79,I=0.8,O=0.99,K=0.17;_([H,I,-K],[U,I,-K],[U,O,-K],[H,O,-K],[0,0,-1],3),_([U,I,K],[H,I,K],[H,O,K],[U,O,K],[0,0,1],3),_([U,I,-K],[U,I,K],[U,O,K],[U,O,-K],[1,0,0],3),_([H,I,K],[H,I,-K],[H,O,-K],[H,O,K],[-1,0,0],3),_([H,I,-K],[H,I,K],[U,I,K],[U,I,-K],[0,1,0],3);let M=new m2.InstancedBufferGeometry;return M.setAttribute("position",new m2.Float32BufferAttribute($,3)),M.setAttribute("normal",new m2.Float32BufferAttribute(J,3)),M.setAttribute("uv",new m2.Float32BufferAttribute(X,2)),M.setAttribute("part",new m2.Float32BufferAttribute(G,1)),M}function X4($,J){let X=[],G=[],_=[],Y=[0.3,0.72,0.74],V=[0.17,0.55,0.47];for(let[U,I,O,K,M,W]of $){let D=-K,q=O,L=J(U,I),E=(n,p,i)=>[U+O*n+D*p,L+i,I+K*n+q*p],z=(n)=>2.3+0.55*Math.cos(Math.PI*n/W),R=(n,p,i,f)=>{let Y1=[p[0]-n[0],p[1]-n[1],p[2]-n[2]],G1=[i[0]-n[0],i[1]-n[1],i[2]-n[2]],o=[Y1[1]*G1[2]-Y1[2]*G1[1],Y1[2]*G1[0]-Y1[0]*G1[2],Y1[0]*G1[1]-Y1[1]*G1[0]],B1=Math.hypot(...o)||1;if(o[1]<0)o.forEach((J1,H1)=>o[H1]=-o[H1]);for(let J1 of[n,p,i])X.push(...J1),G.push(...f),_.push(o[0]/B1,o[1]/B1,o[2]/B1)},k=(n,p,i,f,Y1)=>{R(n,p,i,Y1),R(n,i,f,Y1)},C=M/2,a=6,b=[...Array(7)].map((n,p)=>-W/2+W*p/6);for(let n=0;n<6;n++){let[p,i]=[b[n],b[n+1]];k(E(-C,p,z(p)),E(C,p,z(p)),E(C,i,z(i)),E(-C,i,z(i)),Y)}let t=Math.max(2,Math.round(M/3.6)),W1=j6([U,I,O,K,M,W],J);for(let n=0;n<=t;n++){let p=-C+0.15+(M-0.3)*n/t;for(let i of[0,1]){let[,f,,,Y1]=W1[2*n+i],G1=f-L;k(E(p-0.045,Y1,G1),E(p+0.045,Y1,G1),E(p+0.045,Y1,z(Y1)),E(p-0.045,Y1,z(Y1)),V),k(E(p,Y1-0.045,G1),E(p,Y1+0.045,G1),E(p,Y1+0.045,z(Y1)),E(p,Y1-0.045,z(Y1)),V)}for(let i=0;i<6;i++){let[f,Y1]=[b[i],b[i+1]];k(E(p-0.04,f,z(f)-0.12),E(p+0.04,f,z(f)-0.12),E(p+0.04,Y1,z(Y1)-0.12),E(p-0.04,Y1,z(Y1)-0.12),V)}}for(let n of[-1,1]){let p=n*(W/2-0.25);k(E(-C,p,z(p)-0.2),E(C,p,z(p)-0.2),E(C,p,z(p)-0.02),E(-C,p,z(p)-0.02),V)}}let H=new m2.BufferGeometry;return H.setAttribute("position",new m2.Float32BufferAttribute(X,3)),H.setAttribute("color",new m2.Float32BufferAttribute(G,3)),H.setAttribute("normal",new m2.Float32BufferAttribute(_,3)),H.computeBoundingSphere(),H}var Y4=()=>new m2.ShaderMaterial({uniforms:k1,vertexColors:!0,side:m2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${e2}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function t3($){let J=Math.sin($*12.9898)*43758.5453;return J-Math.floor(J)}function w6($,J,X,G){let _=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",Y=new m2.Group;Y.name="street-life",$.add(Y);let V=null,H=!1,U=null,I=null,O=null,K=null,M=!1,W=null,D="",q=()=>_?null:z6[a2.tier];function L(){if(H||V||!q())return;H=!0,fetch("art/environment/street-life.json").then((R)=>{if(!R.ok)throw Error("street-life");return R.json()}).then((R)=>{if(V=R,T(),W)z(...W)}).catch((R)=>{H=!1,console.warn("Street life",R)})}function T(){let R=[],k=[],C=[],a=[],b=[];for(let[i,f,Y1,G1,o,B1,J1,H1,x]of V.rows){let N1=$4[B1]??0.25;for(let A1=0;A1<o;A1++){let x1=t3(H1*31.7+A1*7.13+i*0.01);if(x1>J1)continue;let b1=t3(x1*91.3+A1),$2=t3(b1*57.1+H1),J2=i+Y1*A1*V.pitch+($2-0.5)*0.08,j1=f+G1*A1*V.pitch,u=x+(b1-0.5)*0.32+($2<0.08?Math.PI:0),$1=(b1-0.5)*0.24,p1=J2+Math.cos(x)*$1,T1=j1+Math.sin(x)*$1;R.push(p1),k.push(T1),C.push(X(p1,T1)),a.push(u);let V2=t3(H1*3.1+Math.floor(A1/6)*17.7),O2=V2<N1,B2=O2?e7[Math.floor(V2/N1*3)%3]:k6[Math.floor(b1*k6.length*0.999)];b.push(Math.round(B2[0]*255),Math.round(B2[1]*255),Math.round(B2[2]*255),O2||b1>0.62?255:0)}}U={px:Float32Array.from(R),pz:Float32Array.from(k),py:Float32Array.from(C),yaw:Float32Array.from(a),colour:Uint8Array.from(b),count:R.length},I=new Map;for(let i=0;i<U.count;i++){let f=Math.floor(U.px[i]/q3)+","+Math.floor(U.pz[i]/q3);if(!I.has(f))I.set(f,[]);I.get(f).push(i)}let t=K4(),W1=z6.high.count,n=new m2.InstancedBufferAttribute(new Float32Array(W1*4),4),p=new m2.InstancedBufferAttribute(new Uint8Array(W1*4),4,!0);if(n.setUsage(m2.DynamicDrawUsage),p.setUsage(m2.DynamicDrawUsage),t.setAttribute("iPose",n),t.setAttribute("iColor",p),t.instanceCount=0,O=new m2.Mesh(t,new m2.ShaderMaterial({uniforms:x0,vertexShader:J4,fragmentShader:Z4,side:m2.DoubleSide})),O.frustumCulled=!1,O.visible=!1,Y.add(O),V.sheds.length)K=new m2.Mesh(X4(V.sheds,X),Y4()),K.layers.enable(2),Y.add(K);E()}function F(R){if(!V||M===R)return;M=R;for(let k of V.hide)for(let C of J)if(C.architecture?.replace(k,R))break}function E(){let R=q();if(K)K.visible=!!R;if(F(!!R),!R&&O)O.visible=!1;D="",G()}function z(R,k){W=[R.clone(),k];let C=q();if(!C){if(O?.visible)O.visible=!1,G();return}if(!V){L();return}let a=k/Math.max(320,innerHeight);if(x0.bikeScale.value=a,k>C.span||a>0.12){if(O.visible)O.visible=!1,G();return}x0.bikeExtras.value=C.extras&&k<260?1:0;let b=k*1.35+20,t=b*0.2,W1=[Math.round(R.x/t),Math.round(R.z/t),Math.round(Math.log2(k)*4),C.count].join("/");if(W1===D){if(!O.visible)O.visible=!0,G();return}D=W1;let n=[],p=Math.floor((R.x-b)/q3),i=Math.floor((R.x+b)/q3),f=Math.floor((R.z-b)/q3),Y1=Math.floor((R.z+b)/q3);for(let H1=p;H1<=i;H1++)for(let x=f;x<=Y1;x++){let N1=I.get(H1+","+x);if(!N1)continue;for(let A1 of N1){let x1=Math.hypot(U.px[A1]-R.x,U.pz[A1]-R.z);if(x1<b)n.push(x1,A1)}}let G1=[];for(let H1=0;H1<n.length;H1+=2)G1.push(H1);if(G1.length>C.count)G1=G1.sort((H1,x)=>n[H1]-n[x]).slice(0,C.count);let o=O.geometry,B1=o.attributes.iPose,J1=o.attributes.iColor;G1.forEach((H1,x)=>{let N1=n[H1+1];B1.array.set([U.px[N1],U.py[N1],U.pz[N1],U.yaw[N1]],x*4),J1.array.set(U.colour.subarray(N1*4,N1*4+4),x*4)}),o.instanceCount=G1.length,B1.clearUpdateRanges(),J1.clearUpdateRanges(),B1.addUpdateRange(0,G1.length*4),J1.addUpdateRange(0,G1.length*4),B1.needsUpdate=J1.needsUpdate=!0,O.visible=G1.length>0,G()}return H8(()=>{if(V)E();else L();if(W)z(...W)}),L(),{group:Y,update:z,stats:()=>({loaded:!!V,bikes:U?.count||0,shown:O?.visible?O.geometry.instanceCount:0,sheds:V?.sheds.length||0})}}async function m$($,J,X,G){let _=()=>$.isConnected,Y=(Z)=>$.querySelector("#"+Z),V=Y("orbit-status"),H=Y("view"),U=Y("view")?.querySelector(".sky-wash"),I=Y("orbit-canvas"),O=Y("place"),K=_2.MathUtils.clamp,M=_2.MathUtils.degToRad,W=_2.MathUtils.radToDeg,D={clientWidth:0,clientHeight:0};function q(){D.clientWidth=H.clientWidth,D.clientHeight=H.clientHeight}q();let L=new URLSearchParams(location.search).get("pixel")==="1",T=window.CAMPUS,F=new Map([...window.PKU_BUILDINGS,...T.landscapes,...T.places].map((Z)=>[Z.id,Z])),E=new _2.Raycaster,z=new _2.Vector2,R;function k(Z){X?.(!1,Z)}let C=(Z)=>L8(Z,{tries:2,onRetry:(S,d)=>console.warn("Retrying map data",d,S?.message||S)}),a=h2("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:M8}),b=[k0("art/3d/",a),C(()=>U0()),h2("data/heritage-trees.json",{fetcher:M8}),h2("data/map-names.json",{fetcher:M8}),C(()=>U0("art/tsinghua/")),k0("art/tsinghua/",j3("catalog")),j3("places"),h2("art/environment/scene.json?v=20261203s",{fetcher:M8}),h2("art/environment/water-tiles.json",{fetcher:M8}),C(()=>n5())],t=0,[W1,n,p,i,f,Y1,G1,o,B1,J1]=await Promise.all(b.map((Z)=>Z.then((S)=>{return G?.(30+Math.round(36*++t/b.length),"正在载入地形与道路"),S})));Promise.all([W1.geometry,Y1.geometry]).then(E5);let H1=W1.catalog,x=Y1.catalog,N1=(Z,S)=>Z>=n.info.bounds[0]&&S>=n.info.bounds[1]&&Z<=n.info.bounds[2]&&S<=n.info.bounds[3],A1={...n,info:{...n.info,labels:[...n.info.labels,...f.info.labels]},height:(Z,S)=>N1(Z,S)?n.height(Z,S):f.height(Z,S),set:(Z,S)=>{n.set(Z,S),f.set(Z,S)}},x1=new Set(x.models.filter((Z)=>Z.outside).map((Z)=>Z.id));for(let Z of G1)if(!F.has(Z.id)&&!x1.has(Z.id))F.set(Z.id,{...Z,campus:"thu"});for(let Z of i){let S=F.get(Z.id);F.set(Z.id,{...S,...Z,name:Z.guide?Z.name:S?.name||Z.name,aliases:[...new Set([...Z.aliases||[],Z.name,S?.name].filter(Boolean))]})}u6(F),F.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let b1={...y6,...f6(H1)};H1.models=H1.models.filter((Z)=>!b1[Z.id]);for(let Z of Object.keys(b1))F.delete(Z);for(let[Z,S]of[[H1,n],[x,f]])for(let d of Z.models){let q1=i0(d,S);d.origin[1]+=q1,d.bounds[1]+=q1,d.bounds[4]+=q1}try{R=await L8(()=>new _2.WebGLRenderer({canvas:I,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(Z){throw Object.assign(Error("WebGL initialization failed",{cause:Z}),{code:"graphics"})}x6(R.getContext());let $2=L&&new URLSearchParams(location.search).get("bake")==="1";if($2)for(let Z of A3)Object.assign(y2(Z),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if($2)e3("high","override");R.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let J2=new _2.WebGLRenderTarget(1,1);F5((Z)=>{let S=R.getRenderTarget();R.setRenderTarget(J2);try{return R.compileAsync(Z,u,j1)}finally{R.setRenderTarget(S)}});let j1=new _2.Scene;j1.background=new _2.Color(15197654);let u=new _2.OrthographicCamera(-100,100,100,-100,0.1,1e4),$1=new A0(u,I);function p1(Z){$1.mouseButtons.LEFT=Z?_2.MOUSE.ROTATE:_2.MOUSE.PAN,$1.mouseButtons.RIGHT=_2.MOUSE.ROTATE,Y("pan-mode").setAttribute("aria-pressed",String(!Z)),Y("rotate-mode").setAttribute("aria-pressed",String(Z));let S=L?"拖动平移":Z?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",d=L?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";H.setAttribute("aria-label",(L?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?d:S+"。滚轮缩放。")),$.querySelector(".hint").textContent=S+"　/　滚轮缩放　/　点击建筑定位"}Y("pan-mode").onclick=()=>p1(!1),Y("rotate-mode").onclick=()=>p1(!0),p1(!1),$1.minPolarAngle=M(25),$1.maxPolarAngle=M(70),$1.screenSpacePanning=!1,$1.enableDamping=!1,$1.rotateSpeed=0.65,$1.zoomSpeed=1.05,$1.zoomToCursor=!0;let T1=new Map([...H1.models,...x.models].map((Z)=>[Z.id,Z]));for(let Z of F.values()){let S=Z.members?.map((d)=>T1.get(d)).filter(Boolean);if(S?.length)Z.bounds=[0,1,2].map((d)=>Math.min(...S.map((q1)=>q1.bounds[d]))).concat([3,4,5].map((d)=>Math.max(...S.map((q1)=>q1.bounds[d]))))}for(let Z of H1.models)if(!F.has(Z.id))F.set(Z.id,{id:Z.id,name:"未命名建筑 "+Z.id.split("/").pop(),district:"未命名建筑"});let V2=new Intl.Collator("zh-CN",{numeric:!0}),O2=new Set(T.places.map((Z)=>Z.id)),B2=new Map;for(let Z of[...F.values()].sort((S,d)=>V2.compare(S.name,d.name))){let S=O2.has(Z.id)?"校园地标":Z.district||"建筑";if(!B2.has(S)){let d=document.createElement("optgroup");d.label=S,B2.set(S,d)}B2.get(S).append(new Option(Z.name,Z.id))}if(B2.has("校园地标"))O.append(B2.get("校园地标"));for(let[Z,S]of B2)if(Z!=="校园地标")O.append(S);let D2=!1,Z2=null,a1=0,N2=0,Z1,D1,s="",g1=!1,t1,s1,Y2,A2,Q2,B,P=Y("place-card"),l=(Z,S)=>[39.992-S/111034.48,116.304+Z/85403.82];function c(Z){let S=F.get(Z),d=T1.get(Z);if(d)return[d.origin[0],d.origin[2]];if(S?.bounds)return[(S.bounds[0]+S.bounds[3])/2,(S.bounds[2]+S.bounds[5])/2];if(S?.point)return S.point;let q1=C2.anchor(S);return[q1.x,q1.z]}function h(Z){let S=F.get(Z);if(!S){P.hidden=!0;return}let d=S.campus==="thu"||(S.district||"").startsWith("清华")?"清华大学":"北京大学",q1=O2.has(S.id)?"校园地标":S.district||"建筑";Y("place-kicker").textContent=q1.includes("清华")||q1.includes("北大")||q1==="校园地标"?q1+" · "+d:d+" · "+q1,Y("place-name").textContent=S.name;let v1=p6(S.name,S.aliases),c1=S.heightNote?"高度 "+S.heightNote:v1.length?"又称 "+v1.join(" · "):"",u1=Y("place-note");u1.textContent=c1,u1.hidden=!c1;let[g2,b2]=l(...c(Z));P.dataset.coords=g2.toFixed(5)+", "+b2.toFixed(5);let k2=Y("place-copy");k2.lastChild.textContent="复制坐标",k2.title=P.dataset.coords,P.hidden=!1}function m(Z){if(Z===s&&P.hidden===!Z)return;if(s=Z,O.value=Z,h(Z),Z)P1(Z)}function F1(){try{let Z=JSON.parse(localStorage.getItem("campus-recent-places-v1")||"[]");return Array.isArray(Z)?Z.filter((S)=>typeof S==="string"):[]}catch{return[]}}function P1(Z){try{localStorage.setItem("campus-recent-places-v1",JSON.stringify([Z,...F1().filter((S)=>S!==Z)].slice(0,5)))}catch{}}Y("place-close").onclick=()=>{m(""),X2(),y1(),clearTimeout(D1),D1=setTimeout(q2,100)},Y("place-locate").onclick=()=>{if(s)V8(s)},Y("place-sun").onclick=()=>{let Z=Y("env-button");if(Z.getAttribute("aria-expanded")!=="true")Z.click()},Y("place-copy").onclick=async()=>{let Z=Y("place-copy"),S=Z.lastChild;try{await navigator.clipboard.writeText(P.dataset.coords),S.textContent="已复制"}catch{S.textContent=P.dataset.coords}clearTimeout(Z._reset),Z._reset=setTimeout(()=>{S.textContent="复制坐标"},1800)},new ResizeObserver(()=>{$.style.setProperty("--place-card-h",(P.hidden?0:P.offsetHeight)+"px")}).observe(P);let V1=new _2.Group;j1.add(V1);let U1=X5(R),i1=j0(j1,[...n.info.trees,...f.info.trees,...o.extraTrees||[],...o.streetTrees||[],...o.avenueTrees||[]],y1,A1.height,o.forms,()=>O1.invalidate(),a2.tier==="low"?new Set(o.streetTrees||[]):new Set,o.hedges||[]),O1=x5(j1,R,i1,o,A1.height,y1,()=>{clearTimeout(D1),D1=setTimeout(q2,180)},Y,_),l1={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(Z)=>A2?.top(Z)},C2=s5(F,T1,O2,A1,V8,Y("pins"),I,[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")]),I1=()=>200/u.zoom,N=$5(R,B1,y1),j=b6({onLost(){if(delete I.dataset.ready,cancelAnimationFrame(a1),a1=0,N.stop(),a2.source!=="override"){let Z=A3.indexOf(a2.tier);if(Z>0)e3(A3[Z-1],"recovery")}k("context")},onRestored(){delete I.dataset.ready,U1.invalidate(),O1.invalidate(),y1()},onGiveUp:()=>k("graphics")});if($2)window.__bake={look:(Z,S,d)=>U2(new _2.Vector3(Z,0,S),45,30,d),ready:()=>g1&&Boolean(I.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:R,scene:j1,camera:u,controls:$1,env:O1,frames:U1,drawScene:(Z)=>g(Z),render:()=>L2(),motion:(Z)=>{I2=Z}};for(let Z of["input","change"])$.addEventListener(Z,()=>U1.invalidate(),!0);function g(Z){let S=I1(),d=S>900,{farDetail:q1}=y2(),v1=d&&(q1===0||S>1500&&q1<2),c1=!v1?1:q1===0&&S>1500?4:2;n.merge(d,c1),f.merge(d,c1),i1.coarse(v1),Y2?.setWide(d),B?.setWide(d),t1?.setWide(d),s1?.setWide(d),O1.focus($1.target,u);let u1=S>=350;if(u1)t1?.shadowPass(!0),s1?.shadowPass(!0);try{O1.renderShadow(U1.damageDraw)}finally{if(u1)t1?.shadowPass(!1),s1?.shadowPass(!1)}R.render(j1,Z)}function v(){if(g1&&D2&&_()&&!a1)N2=performance.now(),a1=requestAnimationFrame(L2)}let r=0,M1=null,w1=null,K1=0,e=0,S1=[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")],L1=new Uint8Array(4096),f1=new Map,h1=0;function C1(){let Z=R.getContext();if(!Z||R.getRenderTarget()||M1||typeof Z.fenceSync!=="function"||Z.isContextLost())return;if(Q3()){if(!h1)h1=setTimeout(function c1(){if(h1=Q3()?setTimeout(c1,1000):0,!h1)v()},1000);return}if(w1!==Z)w1=Z,f1.clear();let S=I.getBoundingClientRect(),d=R.getPixelRatio(),q1=[];try{for(let c1 of S1){let u1=c1.getBoundingClientRect();if(!u1.width||u1.bottom<S.top||u1.top>S.bottom||u1.right<S.left||u1.left>S.right)continue;let g2=Math.min(32,Math.max(1,Math.round(u1.width*d))),b2=Math.min(32,Math.max(1,Math.round(u1.height*d))),k2=Math.round((u1.left-S.left+u1.width/2)*d-g2/2),w2=Math.round((S.bottom-u1.bottom+u1.height/2)*d-b2/2),P2=f1.get(c1);if(!P2)P2=Z.createBuffer(),f1.set(c1,P2),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,P2),Z.bufferData(Z.PIXEL_PACK_BUFFER,L1.byteLength,Z.STREAM_READ);else Z.bindBuffer(Z.PIXEL_PACK_BUFFER,P2);Z.readPixels(Math.max(0,k2),Math.max(0,w2),g2,b2,Z.RGBA,Z.UNSIGNED_BYTE,0),q1.push({surface:c1,buffer:P2,w:g2,h:b2})}}catch{return}finally{Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null)}if(!q1.length)return;let v1=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);Z.flush(),M1={gl:Z,sync:v1,jobs:q1,at:performance.now()},setTimeout(E1,40)}function E1(){let{gl:Z,sync:S,jobs:d,at:q1}=M1,v1=performance.now();if(Z.isContextLost()||Z!==R.getContext()){M1=null;return}if(Z.getSyncParameter(S,Z.SYNC_STATUS)!==Z.SIGNALED){if(v1-q1>Q5)K1=v1+8000,Q0(8000);setTimeout(E1,100);return}if((v1<K1||Q3())&&v1-e<500){setTimeout(E1,250);return}Z.deleteSync(S),M1=null;let c1=performance.now();try{for(let{surface:u1,buffer:g2,w:b2,h:k2}of d){Z.bindBuffer(Z.PIXEL_PACK_BUFFER,g2),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,L1,0,b2*k2*4);let w2=0,P2=0,N8=0;for(let S8=0;S8<b2*k2*4;S8+=16){let K8=(L1[S8]*0.299+L1[S8+1]*0.587+L1[S8+2]*0.114)/255;w2+=K8,P2+=K8*K8,N8++}let r2=w2/N8,Z8=Math.sqrt(Math.max(0,P2/N8-r2*r2)),P8=r2<0.64&&(r2>0.1||Z8>0.06);if(window.__orbit)(window.__orbit.chrome??={})[u1.className.split(" ")[0]]={mean:+r2.toFixed(3),sd:+Z8.toFixed(3),dense:P8};if(u1.dataset.backdrop==="dense"!==P8)if(P8)u1.dataset.backdrop="dense";else delete u1.dataset.backdrop}}catch{}finally{Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null)}if(performance.now()-c1>50)K1=performance.now()+8000,Q0(8000)}function y1(){U1.invalidate(),v()}y1.damage=(Z)=>{U1.damage(Z),v()};function L2(){if(a1)W5(performance.now()-N2);if(a1=0,!_())return;if(!j.canDraw(R.getContext()))return;let Z=n.thematic,S=y2(),d=g1&&!$2&&a2.tier!=="low"&&Z.envPhysical.value&&Z.water.value&&Z.envIce.value<0.5&&I1()<850&&N.eligible(u)?1-_2.MathUtils.smoothstep(I1(),600,850):0,q1=U1.capture(u,(k2)=>{A1.set("waterMask",!0),k1.envHeightMask.value=1;try{g(k2)}finally{A1.set("waterMask",!1),k1.envHeightMask.value=0}},1,S.msaa,d>0?N.reach(u):0,!$2&&a2.tier!=="low"),v1=performance.now();if(e=v1,N.present(u,q1,d),l1.center=$1.target,C2.render(u,H,I1(),s,l1),!I2&&v1-r>280)r=v1,C1();if(!I.dataset.ready)I.dataset.ready="true",V.textContent="",X?.(!0),P5();if(l1.coordinates){let{x:k2,z:w2}=$1.target,[P2,N8,r2,Z8]=f.info.bounds,P8=k2>=P2&&k2<=r2&&w2>=N8&&w2<=Z8;Y("ground-readout").textContent=(116.304+k2/85403.82).toFixed(5)+"° E　"+(39.992-w2/111034.48).toFixed(5)+"° N"+(P8?"　地形约 "+(A1.height(k2,w2)+A1.info.datum).toFixed(1)+" m":"")}let c1=W($1.getAzimuthalAngle()),u1=90-W($1.getPolarAngle()),g2=W(Math.atan2(Math.sin(M(c1)),Math.sin(M(u1))*Math.cos(M(c1))));Y("north").style.transform="rotate("+g2+"deg)";{let k2=Y("angle"),w2=Math.round(u1)+"°";if(k2.value!==w2)k2.value=w2,k2.setAttribute("aria-label","俯角 "+w2),k2.title="俯角 "+w2+"（视线与地面的夹角）"}let b2=L?"":(0.12+0.88*_2.MathUtils.smoothstep(I1(),220,1500)).toFixed(2);if(U&&U.style.opacity!==b2)U.style.opacity=b2;I.dataset.azimuth=c1.toFixed(2),I.dataset.pitch=u1.toFixed(2),I.dataset.span=I1().toFixed(2)}let I2=!1,n1,E2=0;function H2(){if(!g1||!D2||!_()||Z1)return;Z1=setTimeout(()=>{if(Z1=0,!_())return;u.updateMatrixWorld();let Z=I1()/Math.max(1,D.clientHeight),S=(D.clientWidth+D.clientHeight)*Z;for(let d of[n,f])d.detail(Z,$1.target,S);Y2?.detail(Z),t1?.update(u,D,I1(),s),s1?.update(u,D,I1(),s),A2?.update(u,D,I1()),i1.update($1.target,I1(),{azimuth:$1.getAzimuthalAngle(),pitch:Math.PI/2-$1.getPolarAngle(),aspect:u.right/u.top}),Q2?.update($1.target,I1())},I2?150:85)}function q2(){if(!_())return;let Z=new URLSearchParams;if(O1.write(Z),s)Z.set("place",s);if(a2.source==="override")Z.set("quality",a2.tier);Z.set("at",[$1.target.x,$1.target.y,$1.target.z].map((d)=>d.toFixed(1)).join(",")),Z.set("orbit",[W($1.getAzimuthalAngle()),90-W($1.getPolarAngle()),I1()].map((d)=>d.toFixed(1)).join(",")),history.replaceState(null,"","#"+Z),J?.();let S=Y("pixel-link");if(S.setAttribute("data-camera-link",""),S.href="index.html?pixel=1#"+Z,Y("atlas-link").href="pixel.html#"+Z,L)$.querySelector("nav [data-resume=orbit]").href="index.html#"+Z}function X2(){if(Z2)Z2=null,i1.cut(null)}function p2(){if(Z2&&(s!==Z2.id||I1()>320||Math.hypot($1.target.x-Z2.tx,$1.target.z-Z2.tz)>45))X2();K5(u,$1,f.info.bounds),v(),H2(),clearTimeout(D1),D1=setTimeout(q2,220)}$1.addEventListener("change",p2);function U2(Z,S,d,q1,v1=20){$1.maxPolarAngle=M(90-v1);let c1=M(L?45:S),u1=M(L?30:K(d,v1,65)),g2=3600;$1.target.copy(Z),u.position.set(Z.x+g2*Math.sin(c1)*Math.cos(u1),Z.y+g2*Math.sin(u1),Z.z+g2*Math.cos(c1)*Math.cos(u1)),u.zoom=K(200/q1,$1.minZoom,$1.maxZoom),u.updateProjectionMatrix(),$1.update(),p2()}let t2=new _2.Vector2;function Q8(){if(!_())return;let{clientWidth:Z,clientHeight:S}=D,d=Z/S;u.left=-100*d,u.right=100*d,u.top=100,u.bottom=-100,$1.minZoom=200/Math.max(5700,6000/d),$1.maxZoom=50;let q1=y2(),v1=L?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,q1.maxDpr,Math.sqrt(q1.pixelBudget/(Z*S)));I.style.imageRendering=L?"pixelated":"auto";let c1=R.getSize(t2);if(R.getPixelRatio()!==v1||c1.x!==Z||c1.y!==S)R.setPixelRatio(v1),R.setSize(Z,S,!1);U1.invalidate(),u.updateProjectionMatrix(),p2()}$1.addEventListener("start",()=>{if(clearTimeout(n1),I2)return;I2=!0,$.classList.add("manipulating"),A2?.motion(!0),O1.motion(!0)}),$1.addEventListener("end",()=>{clearTimeout(n1),n1=setTimeout(()=>{if(I2=!1,$.classList.remove("manipulating"),A2?.motion(!1),O1.motion(!1),!_())return;H2(),v()},360)});let x2=null,c2=null,T2=null,T8=()=>{return x2??=[...n.info.trees,...f.info.trees,...o.extraTrees||[],...o.streetTrees||[],...o.avenueTrees||[]].map(([,Z,S,d])=>{let q1=A1.height(Z,S);return[Z,S,q1+8.3*d,q1+2.6*d,3.4*d]}),c2??=t8.flatMap((Z)=>Z.replaces.map((S)=>T1.get(S)).filter(Boolean).map((S)=>({id:S.id,bounds:S.bounds}))),{boxes:c2,trees:x2}},w8=null,p8=null;function b8(Z){if(w8)return w8[Z]||null;p8??=h2("data/building-fronts.json").then((S)=>{if(w8=S,T2&&s===T2.id&&T2.view?.equals(u.position)&&u.zoom===T2.zoom)V8(T2.id)},()=>{w8={}});return}function m8(Z,S,d){if(!S||H.clientWidth>=H.clientHeight)return{};if(Z)return Z.roof?{roof:Z.roof,over:0,...Z.near?{least:Z.near}:{}}:{};return d<=g0+1?{roof:0.25,over:0.2}:{}}function V8(Z){if(Z==="thu/avenue"){e1("avenue");return}let S=F.get(Z),d=S?.bounds?S.members.map((K8)=>T1.get(K8)).filter(Boolean):null,q1=T1.get(Z)||(d?{bounds:S.bounds}:null);if(!S)return;m(Z),T2=null,X2();let v1=t8.find((K8)=>K8.place===Z&&K8.at),c1,u1;if(q1)u1=q1.bounds,c1=d?new _2.Vector3((u1[0]+u1[3])/2,u1[1],(u1[2]+u1[5])/2):new _2.Vector3(...q1.origin);else if(v1){let[K8,v8]=v1.at,d8=A1.height(K8,v8),F8=v1.radius;c1=new _2.Vector3(K8,d8+1,v8),u1=[K8-F8*0.7,d8,v8-F8*0.7,K8+F8*0.7,d8+Math.max(3,Math.min(10,F8*0.6)),v8+F8*0.7]}else c1=C2.anchor(S),u1=[c1.x-3,c1.y-0.5,c1.z-3,c1.x+3,c1.y+3,c1.z+3];let g2=Math.max(0.95,H.clientWidth/H.clientHeight),b2=Math.hypot(u1[3]-u1[0],u1[5]-u1[2]),k2=u1[4]-u1[1],w2=Math.max(22,1.24*b2/g2,1.2*(b2*0.48+k2*0.85));if(!q1&&!v1)w2=Z==="relation/21716245"?320:135;let P2=q0(Z)||(d?.length?q0(d[0].id):null);if(P2?.phone&&H.clientWidth<H.clientHeight)P2={...P2,...P2.phone};let N8=!P2&&q1&&!d?b8(Z):null,r2=P2?P2.azimuth:N8?N8[2]:q1||v1?0:W($1.getAzimuthalAngle()),Z8=P2?P2.tilt:q1||v1?g0:Math.min(45,90-W($1.getPolarAngle())),P8=P2?.look||P2?.front||(N8?N8.slice(0,2):null);if(P2)w2=Math.max(w2,30);if(P2?.extent)w2=P2.extent;let S8=c1;if((q1||v1)&&!L){let K8=[t1?.surfaces(),s1?.surfaces()].filter(Boolean);T2=K8.length<2||N8===void 0?{id:Z}:null;let v8=T6({meshes:K8,...T8()},(u1[0]+u1[3])/2,(u1[2]+u1[5])/2,Math.min(260,Math.max(90,w2*1.6)),new Set([Z,...(d||[]).map((l8)=>l8.id)])),d8=!!(P2||N8);if(!d8&&q1)r2=(u1[3]-u1[0]>=u1[5]-u1[2]?[0,180]:[-90,90]).map((y8)=>[y8,C3(v8,u1,y8,Z8,!1)+(y8===0||y8===-90?0:0.04)]).sort((y8,G3)=>y8[1]-G3[1])[0][0];let F8=P2?.tilt<r3,r8=F8?{azimuth:r2,pitch:Math.max(v0,Z8)}:R6(v8,u1,r2,K(Z8,r3,s3),{turn:!0,maxPitch:s3,turnLimit:P2?30:d8?45:90,trees:!d8,entrance:P8});if(Math.abs(r8.azimuth-r2)>20)P8=null;r2=r8.azimuth,Z8=r8.pitch;let j8=y(),W8=S6(u1,r2,Z8,{entrance:P8,aspect:H.clientWidth/H.clientHeight,free:j8.free,shift:(j8.bottom-j8.top)/2/j8.height,extent:P2?.extent||0,least:P2?30:22,low:P2?.low,wall:P2?.wall,...m8(P2,q1&&!d,Z8)});if(window.__orbit)window.__orbit.focus={id:Z,azimuth:r2,pitch:Z8,...W8};w2=W8.extent,S8=new _2.Vector3(...W8.target);let U3=P2?.look?P2.front:W8.entrance;l1.focusPin=P2?.front?{id:Z,pt:new _2.Vector3(U3[0],u1[4]+1.3,U3[1])}:null;let T3=C3(v8,u1,r2,Z8,!0,W8.entrance);if(F8||T3-C3(v8,u1,r2,Z8,!1,W8.entrance)>0.05){let l8=M(r2);Z2={id:Z,x:W8.entrance[0],z:W8.entrance[1],dx:Math.sin(l8),dz:Math.cos(l8),r:F8?K(0.45*W8.extent*H.clientWidth/H.clientHeight,4,40):K(0.3*W8.width,4,14),tx:W8.target[0],tz:W8.target[2],...F8?{back:6}:{},length:K((F8?20:16)/Math.tan(M(Z8)),25,F8?80:60)},i1.cut(Z2)}}if(U2(S8,r2,Z8,w2,Math.min(r3,Z8)),T2)T2.view=u.position.clone(),T2.zoom=u.zoom}let e8=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],Q=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],A=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],w=()=>H.clientWidth<H.clientHeight||H.clientHeight<600;function y(){let Z=H.getBoundingClientRect(),S=0,d=0;for(let q1 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let v1=q1.getBoundingClientRect();if(!v1.height||v1.bottom<Z.top||v1.top>Z.bottom)continue;if((v1.top+v1.bottom)/2-Z.top<Z.height/2){if(!q1.matches(".location")||w()&&v1.width>0.35*Z.width)S=Math.max(S,v1.bottom-Z.top)}else d=Math.max(d,Z.bottom-v1.top)}if(!P.hidden){let q1=P.getBoundingClientRect(),v1=parseFloat(getComputedStyle(P).translate.split(" ")[1])||0;if(q1.height&&q1.width>0.5*Z.width)d=Math.max(d,Z.bottom-(q1.top-v1)+10)}return{height:Z.height,top:S,bottom:d,free:K((Z.height-S-d)/Z.height,0.45,1)}}function Q1(Z,{pitch:S,from:d,to:q1,prefer:v1,side:c1,cost:u1,depth:g2=1.06}){let b2=H.clientWidth/H.clientHeight,k2=M(S),w2=null,{height:P2,top:N8,bottom:r2,free:Z8}=y();for(let r8=d;r8<=q1;r8+=5){let j8=M(r8),W8=[Math.sin(j8)*Math.cos(k2),Math.sin(k2),Math.cos(j8)*Math.cos(k2)],U3=[Math.cos(j8),-Math.sin(j8)],T3=[W8[1]*-Math.sin(j8),W8[2]*Math.cos(j8)-W8[0]*-Math.sin(j8),-W8[1]*Math.cos(j8)],l8=1/0,y8=-1/0,G3=1/0,v3=-1/0;for(let[d0,l0]of Z){let o0=d0*U3[0]+l0*U3[1],n0=d0*T3[0]+l0*T3[2];l8=Math.min(l8,o0),y8=Math.max(y8,o0),G3=Math.min(G3,n0),v3=Math.max(v3,n0)}let m0=Math.max((v3-G3)*g2/Z8,(y8-l8)*c1/b2),c0=m0*(1+u1*Math.abs(r8-v1));if(!w2||c0<w2.cost)w2={a:r8,cost:c0,extent:m0,cx:(l8+y8)/2,cy:(G3+v3)/2,xs:U3,up:T3}}let{xs:P8,up:S8,cx:K8}=w2,v8=w2.cy+(N8-r2)/2/P2*w2.extent,d8=P8[0]*S8[2]-P8[1]*S8[0],F8=new _2.Vector3((K8*S8[2]-P8[1]*v8)/d8,0,(P8[0]*v8-K8*S8[0])/d8);U2(F8,w2.a,S,w2.extent)}function _1(){if(m(""),w()){Q1([...Q,...A],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let Z=H.clientWidth/H.clientHeight;Q1(e8,{pitch:59,from:-40,to:50,prefer:10,side:Z<1?1.1:1.04,cost:Z<1?0.001:0.003})}function z1(){let Z=new URLSearchParams(location.hash.slice(1)),S=b1[Z.get("place")]||Z.get("place"),d=g6(location.hash);if(d)e3(d,"override"),a2.source="override";if(Z.get("detail")==="lean"||Z.get("detail")==="full")v6(Z.get("detail")==="lean");O1.restore(Z);let q1=Z.get("at")?.split(",").map(Number),v1=Z.get("orbit")?.split(",").map(Number);if(q1?.length===3&&v1?.length===3&&[...q1,...v1].every(Number.isFinite)&&v1[2]>0){m(F.has(S)?S:""),U2(new _2.Vector3(K(q1[0],f.info.bounds[0],f.info.bounds[2]),K(q1[1],-10,100),K(q1[2],f.info.bounds[1],f.info.bounds[3])),v1[0],v1[1],v1[2],K(v1[1],v0,20));return}if(Z.get("view")==="avenue"){e1("avenue");return}if(Z.get("view")==="thu"){e1("thu");return}if(Z.get("view")==="pku"){e1("pku");return}if(Z.get("view")==="all"){_1();return}if(F.has(S)){V8(S);return}_1()}function e1(Z){if(m(""),Z==="all"){_1();return}if(Z==="avenue"){U2(new _2.Vector3(575,0,-950),0,64,Math.max(3470,850*H.clientHeight/H.clientWidth));return}if(w()){let S=H.clientWidth<H.clientHeight;if(Z==="thu")Q1(A,{pitch:55,from:-25,to:25,prefer:10,side:S?0.92:1.06,cost:0.002});else Q1(Q,{pitch:S?60:55,from:-10,to:40,prefer:20,side:S?0.8:1.1,cost:0.002});return}if(Z==="thu")U2(new _2.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*H.clientHeight/H.clientWidth));else U2(new _2.Vector3(-130,0,0),38,53,Math.max(1680,2540*H.clientHeight/H.clientWidth))}Y("campus-view").onchange=(Z)=>{e1(Z.target.value),Z.target.value=""},n.onChange(y1),f.onChange(y1),j1.add(n.mesh,f.mesh);let m1=0;function G2(){if(m1++,G?.(m1===2?96:85,m1===2?"正在绘制首帧":"正在组装校园建筑"),m1===2){if(O1.invalidate(),g1=!0,T2&&s===T2.id&&T2.view?.equals(u.position)&&u.zoom===T2.zoom)V8(T2.id)}H2(),y1()}t1=w0(V1,W1,y1,G2,k,n.thematic,"art/3d/",_,(Z)=>F.get(Z)?.name),s1=w0(V1,Y1,y1,G2,k,f.thematic,"art/tsinghua/",_,(Z)=>F.get(Z)?.name);for(let[Z,S]of[[t1,H1],[s1,x]])for(let d of S.models)if(d.outside)Z.replace(d.id,!0);if(A2=O6(V1,[{campus:"pku",models:H1.models,architecture:t1},{campus:"thu",models:x.models,architecture:s1}],A1.height,y1,()=>O1.recast()),Q2=w6(j1,[{campus:"pku",architecture:t1},{campus:"thu",architecture:s1}],A1.height,y1),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:t1,thuArchitecture:s1,landmarks:A2,streetLife:Q2,scene:j1,camera:u,terrain:A1.height,catalogs:[H1,x]};Y2=i5(j1,n,y1,A1.height,J1,f.thematic);let R2=q5();B=T5(j1,f,R2,y1),j5(Y2.roads,A1.height,f.info.bounds,f,S5(),y1),Promise.allSettled([J1.heavy,R2,i1.loaded]).then(A5);let z2,S2=new Promise((Z)=>{z2=Z});Promise.all([b3,S2]).then(()=>{let Z=[t1,s1].filter((S)=>S.inView(u)).map((S)=>S.requestAppearance());return Promise.allSettled(Z)}).then(_5),G?.(74,"正在组装校园建筑");{let Z=new _2.WebGLRenderTarget(1,1);R.setRenderTarget(Z),R.compileAsync(j1,u).catch(()=>{}).finally(()=>Z.dispose()),R.setRenderTarget(null)}let o2=Y("zone-legend"),$8=Y("zone-list"),j2=[[n,Y2.data.districts],[f,f.info.districts]].flatMap(([Z,S])=>S.map((d,q1)=>{let v1=[1,3,5].map((u1)=>parseInt(d.color.slice(u1,u1+2),16)/255);Z.thematic.zoneColors.value[q1].set(...v1);let c1=document.createElement("button");return c1.type="button",c1.textContent=d.name,c1.style.setProperty("--zone",d.color),$8.append(c1),c1.setAttribute("aria-pressed","false"),c1.onclick=()=>{$8.querySelectorAll("button").forEach((P2)=>P2.setAttribute("aria-pressed",String(P2===c1))),n.set("activeZone",-1),f.set("activeZone",-1),Z.set("activeZone",q1+1),m("");let[u1,g2,b2,k2]=d.bounds,w2=new _2.Vector3((u1+b2)/2,A1.height(...d.center),(g2+k2)/2);U2(w2,0,64,Math.max((b2-u1)*H.clientHeight/H.clientWidth,k2-g2)*1.28+35)},{name:d.name,pt:new _2.Vector3(d.center[0],A1.height(...d.center)+2,d.center[1])}}));function s2(){A1.set("activeZone",0),$8.querySelectorAll("button").forEach((Z)=>Z.setAttribute("aria-pressed","false")),_1()}Y("drive-arrows").onchange=(Z)=>{Y2.guide.visible=Z.target.checked,B.guide.visible=Z.target.checked,y1()},Y("zone-all").onclick=s2,Y("districts").onchange=(Z)=>{let S=Z.target.checked;if(o2.hidden=!S,A1.set("districtView",S),l1.zones=S?j2:null,S)s2();E8(),y1()};let D8=new _2.BufferGeometry,$3=[];for(let[Z,S]of p.points)$3.push(Z,A1.height(Z,S)+0.15,S);D8.setAttribute("position",new _2.Float32BufferAttribute($3,3));let R8=new _2.Points(D8,new _2.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));R8.visible=!1,R8.renderOrder=3,j1.add(R8),new ResizeObserver(()=>{q(),Q8()}).observe(H),H8(()=>{Q8(),H2(),y1()});function I8(Z,S=0){U2($1.target.clone(),W($1.getAzimuthalAngle())+Z,90-W($1.getPolarAngle())+S,I1(),90-W($1.maxPolarAngle))}function o1(Z){u.zoom=K(u.zoom*Z,$1.minZoom,$1.maxZoom),u.updateProjectionMatrix(),$1.update(),p2()}O.onchange=()=>{let Z=O.value;if(Y("find-place").value)Y("find-place").value="",M3();Z?V8(Z):_1()},Y("fit").onclick=_1,Y("north").onclick=()=>I8(-W($1.getAzimuthalAngle())),Y("plus").onclick=()=>o1(1.35),Y("minus").onclick=()=>o1(0.7407407407407407),Y("turn-left").onclick=()=>I8(-45),Y("turn-right").onclick=()=>I8(45);let K2=Y("map-layers"),B8=Y("layers-button"),f8;function n2(Z){if(u3(K2,B8,Z),!Z)return;let S=F.get(s),d=Y("place-evidence");if(d.replaceChildren(),!S?.source)return;f8??=fetch("data/appearance-references.json").then((q1)=>{if(!q1.ok)throw Error(q1.status);return q1.json()}).catch(()=>{return f8=null,{}}),f8.then((q1)=>{let v1=q1[S.id];if(!v1||s!==S.id||K2.hidden||!d.isConnected)return;let c1=document.createElement("p");if(c1.textContent=v1.note+" ",v1.url){let u1=document.createElement("a");u1.href=v1.url,u1.target="_blank",u1.rel="noreferrer",u1.textContent="复核资料",c1.append(u1)}d.querySelector("[data-appearance]")?.remove(),c1.dataset.appearance="",d.append(c1)}),d.append(document.createTextNode(S.name+(S.heightNote?" · "+S.heightNote:"")+"。"+(S.formNote||"")+" "));for(let[q1,v1]of[[S.source,"位置来源"],[S.guide,S.heightNote?"标高依据":"校方导览"],[S.formSource,"立面资料"]]){if(!q1||!/^https?:/.test(q1))continue;let c1=document.createElement("a");c1.href=q1,c1.target="_blank",c1.rel="noreferrer",c1.textContent=v1,d.append(c1," ")}}B8.onclick=()=>n2(B8.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(Z)=>{if(!K2.hidden&&!K2.contains(Z.target)&&!B8.contains(Z.target)&&!(y3()&&Z.target.closest("#orbit-canvas,#pins"))&&!Z.target.closest(".zoom,.orientation"))n2(!1)}),B8.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")n2(!1)}),K2.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")n2(!1),B8.focus()});function E8(){let Z=Number(Y("basemap").value),S=Z===0,d=S&&!l1.contours;Y("terrain-note").hidden=!l1.contours,l1.flat=!d,O1.physical(d&&!Y("districts").checked&&!K2.querySelector("[data-layer=canopyHeights]").checked&&!K2.querySelector("[data-layer=compareWater]").checked),A1.set("baseline",Z),V1.visible=d;let q1=K2.querySelector("[data-layer=roads]").checked;if(Y2.roads.visible=S&&q1,B.roads.visible=d&&q1,Y2.sports.visible=S,B.sports.visible=d,i1.group.visible=d&&Y("trees").checked,Y("trees").disabled=!d,Y("outline-control").hidden=S,Y("baseline-credit").hidden=S,Y("raster-credit").hidden=S,Y("raster-credit").textContent=Z===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",Z===3)Y("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(Z===1)Y("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(Z===2)Y("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";y1()}Y("source-photo").addEventListener("click",()=>{let{x:Z,z:S}=$1.target,d=Math.max(55,Math.min(650,I1()*0.54)),q1=[116.304+(Z-d)/85403.82,39.992-(S+d)/111034.48,116.304+(Z+d)/85403.82,39.992-(S-d)/111034.48],v1=new URLSearchParams({bbox:q1.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});Y("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+v1}),Y("imagery-link").addEventListener("click",()=>{let{x:Z,z:S}=$1.target,d=new URL("https://www.arcgis.com/apps/mapviewer/index.html");d.search=new URLSearchParams({basemap:"satellite",center:[116.304+Z/85403.82,39.992-S/111034.48].map((q1)=>q1.toFixed(6)).join(","),level:"18"}),Y("imagery-link").href=d.href}),Y("basemap").onchange=E8,Y("outlines").onchange=(Z)=>{A1.set("outlines",Z.target.checked),y1()},Y("trees").onchange=E8,Y("name-density").onchange=(Z)=>{l1.density=Z.target.value,y1()},Y("history-trees").onchange=(Z)=>{R8.visible=Z.target.checked,Y("history-legend").hidden=!R8.visible,y1()},Y("coordinates").onchange=(Z)=>{l1.coordinates=Z.target.checked,Y("ground-readout").hidden=!Z.target.checked,Y("map-centre").hidden=!Z.target.checked,y1()},Y("laser-points").onchange=(Z)=>{l1.laser=Z.target.checked,y1()};for(let Z of K2.querySelectorAll("[data-layer]"))Z.onchange=()=>{let S=Z.dataset.layer;if(A1.set(S,Z.checked),S==="roads")Y2.roads.visible=Z.checked&&Number(Y("basemap").value)===0,B.roads.visible=Y2.roads.visible&&!l1.contours;if(S==="contours")l1.contours=Z.checked,Y("height-legend").hidden=!Z.checked,E8();if(S==="canopyHeights"||S==="compareWater")E8();if(S==="canopyHeights")Y("canopy-legend").hidden=!Z.checked;if(S==="compareWater")Y("water-legend").hidden=!Z.checked;y1()};Y("contour-step").onchange=(Z)=>{l1.interval=Number(Z.target.value),A1.set("interval",l1.interval),K2.querySelector("[data-layer=contours]").checked=!0,A1.set("contours",!0),l1.contours=!0,Y("height-legend").hidden=!1,E8(),y1()};let J8=Y("find-place"),c8=[...O.options].filter((Z)=>Z.value),b0=new Map(c8.map((Z)=>[Z.value,Z])),m6=(Z)=>!!t8.find((S)=>S.place===Z||S.replaces.includes(Z)||S.clip?.model===Z)||!!F.get(Z)?.members?.some((S)=>t8.some((d)=>d.replaces.includes(S))),c6=h6(c8.map((Z)=>F.get(Z.value)||{id:Z.value,name:Z.textContent}),{landmark:m6,featured:(Z)=>O2.has(Z.id)||!!Z.major,locate:(Z)=>{let S=T1.get(Z.id),d=S?S.origin:C2.anchor(Z);return S?[d[0],d[2]]:[d.x,d.z]}}),d6=(Z,S,d)=>{let q1=!1;for(let v1=0,c1=Z.length-1;v1<Z.length;c1=v1++){let[u1,g2]=Z[v1],[b2,k2]=Z[c1];if(g2>d!==k2>d&&S<(b2-u1)*(d-g2)/(k2-g2)+u1)q1=!q1}return q1},l6=()=>{let{x:Z,z:S}=$1.target;return{campus:d6(A,Z,S)?"thu":"pku",at:[Z,S]}},f0={thu:"清华",pku:"北大"},W3=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),i2=Y("place-matches"),$0=new Map(c8.map((Z)=>[Z,Z.parentElement])),w3=!1;function y0(Z){if(!Z)return;if(J8.value="",i2.hidden=!0,M3(),V8(Z.value),J8.blur(),i2.contains(document.activeElement))H.focus({preventScroll:!0})}function M3(){let Z=J8.value.trim().toLowerCase(),S=l6(),d=Z?c6(Z,S).map((v1)=>b0.get(v1.id)):c8,q1=Z?[]:F1().map((v1)=>b0.get(v1)).filter(Boolean);if(!i2.hidden)i2.hidden=!Z&&!q1.length;if((Z||q1.length)&&document.activeElement===J8){i2.replaceChildren();let v1=new Map;if(!Z)v1.set("最近",q1);for(let c1 of Z?d.slice(0,8):[]){let u1=F.get(c1.value)?.campus==="thu"?"thu":"pku",g2=$0.get(c1).label,b2=u1===S.campus||g2.includes(f0[u1])?g2:g2+" · "+f0[u1];if(!v1.has(b2))v1.set(b2,[]);v1.get(b2).push(c1)}for(let[c1,u1]of v1){let g2=document.createElement("div");g2.className="match-section",g2.setAttribute("role","presentation"),g2.textContent=c1,i2.append(g2);for(let b2 of u1){let k2=document.createElement("button");k2.type="button",k2.title=b2.textContent,k2.setAttribute("aria-label",b2.textContent+"，"+c1);let w2=document.createElement("i"),P2=document.createElement("span"),N8=document.createElement("b");w2.className="match-glyph",w2.setAttribute("aria-hidden","true"),w2.innerHTML=J5(b2.textContent,$0.get(b2).label),N8.textContent=b2.textContent,P2.append(N8),k2.append(w2,P2),k2.onclick=()=>y0(b2),i2.append(k2)}}if(Z&&!d.length){let c1=document.createElement("p");c1.textContent="没有匹配的地点",i2.append(c1)}if(!W3.matches){let c1=J8.closest(".location");i2.style.top=c1.offsetTop+c1.offsetHeight+8+"px",i2.style.left=c1.offsetLeft+"px",i2.style.width=Math.max(c1.offsetWidth,340)+"px"}i2.hidden=!1}if(!W3.matches||w3){if(Z||w3){for(let v1 of B2.values())v1.replaceChildren();for(let v1 of W3.matches?c8:d)$0.get(v1).append(v1)}w3=!!Z&&!W3.matches,O.options[0].textContent=Z&&!d.length?"没有匹配的地点":"浏览校园",O.value=w3?"":s}return d[0]}function u0(){if(W3.matches&&document.activeElement===J8)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",u0),J8.onfocus=()=>{u0(),M3()},J8.oninput=M3,J8.onkeydown=(Z)=>{if(Z.isComposing)return;if(Z.key==="Enter")y0(M3()),Z.preventDefault();if(Z.key==="ArrowDown"&&!i2.hidden)Z.preventDefault(),i2.querySelector("button")?.focus();if(Z.key==="Escape")i2.hidden=!0,J8.blur()};let h0=(Z)=>{if(!i2.contains(Z.relatedTarget)&&Z.relatedTarget!==J8)i2.hidden=!0};J8.addEventListener("focusout",h0),i2.addEventListener("focusout",h0),i2.onkeydown=(Z)=>{if(Z.key==="Escape"){J8.focus(),i2.hidden=!0;return}if(Z.key==="ArrowDown"||Z.key==="ArrowUp"){Z.preventDefault();let S=[...i2.querySelectorAll("button")],d=S.indexOf(Z.target);(Z.key==="ArrowDown"?S[d+1]:S[d-1]||J8)?.focus()}},W3.addEventListener("change",()=>{i2.hidden=!0,M3()});let J3=null;I.addEventListener("pointerdown",(Z)=>{J3=Z.isPrimary&&Z.button===0&&!Z.shiftKey?[Z.clientX,Z.clientY]:null}),I.addEventListener("pointercancel",()=>J3=null),I.addEventListener("pointermove",(Z)=>{if(J3&&Math.hypot(J3[0]-Z.clientX,J3[1]-Z.clientY)>4)J3=null});function p0(Z,S){if(!g1||!V1.visible)return;let d=I.getBoundingClientRect();z.set((Z-d.left)/d.width*2-1,1-(S-d.top)/d.height*2),E.setFromCamera(z,u);let q1=[t1.pick(E),s1.pick(E),A2.pick(E)].filter(Boolean).sort((v1,c1)=>v1.distance-c1.distance)[0];if(q1)V8(q1.id)}I.addEventListener("pointerup",(Z)=>{if(J3)p0(Z.clientX,Z.clientY);J3=null});let o6=a0(I,{read:()=>({x:$1.target.x,z:$1.target.z,heading:W($1.getAzimuthalAngle()),pitch:90-W($1.getPolarAngle()),span:I1()}),apply:(Z)=>U2(new _2.Vector3(Z.x,$1.target.y,Z.z),Z.heading,Z.pitch,Z.span),limits:()=>({min:200/$1.maxZoom,max:200/$1.minZoom}),fixed:()=>L,start:()=>$1.dispatchEvent({type:"start"}),end:()=>$1.dispatchEvent({type:"end"}),pick:p0});return window.addEventListener("keydown",(Z)=>{if(!_()||Z.target.closest?.("select,input,a,button")||Z.ctrlKey||Z.metaKey)return;switch(Z.key){case"ArrowLeft":I8(-10);break;case"ArrowRight":I8(10);break;case"ArrowUp":I8(0,5);break;case"ArrowDown":I8(0,-5);break;case"+":case"=":o1(1.25);break;case"-":o1(0.8);break;case"Home":_1();break;default:return}Z.preventDefault()}),I.addEventListener("webglcontextlost",(Z)=>{Z.preventDefault(),j.lose()}),I.addEventListener("webglcontextrestored",()=>j.restore()),{resume(Z){let S=new URLSearchParams(location.search).get("pixel")==="1",d=S&&new URLSearchParams(location.search).get("panel")==="weather"&&(!D2||Z);L=S,$1.enableRotate=!L,$.classList.toggle("fixed-projection",L),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",L);for(let v1 of $.querySelectorAll("nav a"))if(v1.dataset.resume===(L?"pixel":"orbit"))v1.setAttribute("aria-current","page");else v1.removeAttribute("aria-current");if(L)p1(!1);else p1(Y("rotate-mode").getAttribute("aria-pressed")==="true");if(Y("north").disabled=L,L)document.title="云上校园 · 等距模式";if(clearTimeout(E2),O1.resume(),q(),Q8(),!D2)U2(new _2.Vector3,40,34,320),D2=!0,Z=!0;if(Z)z1();if(z2(),d&&Y("env-panel").hidden)Y("env-button").click();q2(),H2(),y1()},suspend(){if(o6.cancel(),O1.suspend(),clearTimeout(E2),E2=setTimeout(()=>U1.release(),1e4),N.release(),clearTimeout(n1),I2=!1,$.classList.remove("manipulating"),A2?.motion(!1),O1.motion(!1),clearTimeout(D1),clearTimeout(Z1),Z1=0,cancelAnimationFrame(a1),a1=0,n2(!1),Y("env-button").getAttribute("aria-expanded")==="true")Y("env-button").click()},flush:q2}}export{m$ as mountOrbit};
