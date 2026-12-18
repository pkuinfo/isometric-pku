import{a as t8,b as J5,c as b7,d as f7,e as y7,f as u7,g as h7}from"./app-mnbkwz3q.js";import{la as i3,ma as q8,na as i2,oa as x7}from"./app-hfxnr8w7.js";import{pa as W0,qa as g5,ra as z3,sa as W3,ua as V3,va as B0}from"./app-3k7vrh9e.js";import{Ja as y3,Ka as A3,La as Q8,Ma as n2,Na as w7,Oa as e3,Pa as N8,Qa as g7,Ra as v7,Ta as u3}from"./app-kmnrtnd8.js";import{oc as X1}from"./app-0339bg10.js";function o0($,J){let X=J.info.offsets[$.id]??J.height($.origin[0],$.origin[2]),[U,I,Y,H,Q,M]=$.bounds;if((H-U)*(M-Y)<30&&Q-I<8){let D=[0,0.5,1].flatMap((K)=>[0,0.5,1].map((N)=>J.height(U+(H-U)*K,Y+(M-Y)*N))),_=I+X-Math.max(...D);if(_>0.15)X-=_}return X}function i0($,J,X,U,I){let Y=X.heading*Math.PI/180,H=X.span/I,Q=($-U/2)*H,M=(J-I/2)*H/Math.sin(X.pitch*Math.PI/180);return[Q*Math.cos(Y)+M*Math.sin(Y),M*Math.cos(Y)-Q*Math.sin(Y)]}function s0([$,J]){let X=J.x-$.x,U=J.y-$.y;return{x:($.x+J.x)/2,y:($.y+J.y)/2,distance:Math.max(1,Math.hypot(X,U)),angle:Math.atan2(U,X)}}function n7($,J,X){if(X)return"transform";let[U,I]=J.map((Q,M)=>({x:Q.x-$[M].x,y:Q.y-$[M].y})),Y=Math.hypot(U.x+I.x,U.y+I.y)/2,H=Math.hypot(U.x-I.x,U.y-I.y)/2;if(Y>=5&&Y>H*1.4&&U.x*I.x+U.y*I.y>0)return"orbit";if(H>=5)return"transform";return null}function o7($,J,X,U,I,Y,H,Q){let M={...$},D=J[0],_=X[0];if(X.length===2){if(D=s0(J),_=s0(X),U==="orbit")return M.heading-=(_.x-D.x)*0.3,M.pitch=Math.max(20,Math.min(65,$.pitch-(_.y-D.y)*0.22)),M;M.span=Math.min(Q.max,Math.max(Q.min,$.span*D.distance/_.distance));let B=_.angle-D.angle;if(!I)M.heading+=Math.atan2(Math.sin(B),Math.cos(B))*180/Math.PI}let K=i0(D.x,D.y,$,Y,H),N=i0(_.x,_.y,M,Y,H);return M.x+=K[0]-N[0],M.z+=K[1]-N[1],M}function r0($,{read:J,apply:X,limits:U,fixed:I,start:Y,end:H,pick:Q}){let M=new Map,D=[],_=[],K=null,N=null,B=0,G=()=>Array.from(M.values());function C(){if(cancelAnimationFrame(B),B=0,!M.size||M.size>2)return;let z=G();if(z.every((L,o)=>L.x===D[o].x&&L.y===D[o].y))return;if(z.length===2){let L=n7(_,z,I());if(L)K=L,_=z;if(!K)return}if(z.length===1&&N)return;X(o7(J(),D,z,K,I(),$.clientWidth,$.clientHeight,U())),D=z}function F(){D=G(),_=D,K=null}function q(z){let L=$.getBoundingClientRect();return{x:z.clientX-L.left,y:z.clientY-L.top}}function P(z){if(z.pointerType!=="touch")return;z.stopImmediatePropagation(),C();let L=q(z);if(N=M.size===0?L:null,!M.size)Y();M.set(z.pointerId,L),$.setPointerCapture(z.pointerId),F()}function O(z){if(!M.has(z.pointerId))return;z.stopImmediatePropagation();let L=q(z);if(N&&Math.hypot(N.x-L.x,N.y-L.y)>4)N=null;if(M.set(z.pointerId,L),!B)B=requestAnimationFrame(C)}function S(z){if(!M.has(z.pointerId))return;if(z.stopImmediatePropagation(),z.type==="pointerup")O(z);else N=null;if(C(),M.delete(z.pointerId),F(),!M.size){if(H(),N)Q(z.clientX,z.clientY)}N=null}function T(){cancelAnimationFrame(B),B=0,N=null;let z=[...M.keys()];M.clear(),F();for(let L of z)if($.hasPointerCapture(L))$.releasePointerCapture(L);if(z.length)H()}for(let[z,L]of Object.entries({pointerdown:P,pointermove:O,pointerup:S,pointercancel:S,lostpointercapture:S}))$.addEventListener(z,L,!0);return window.addEventListener("blur",T),{cancel:T}}import*as a2 from"three";var Y3=[-2700,-4200,4400,2400];import*as c2 from"three";var k1={envSun:{value:new c2.Vector3(0,1,0)},envBeam:{value:new c2.Vector3(1,1,1)},envSky:{value:new c2.Vector3(0.7,0.7,0.7)},envGround:{value:new c2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new c2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLandMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new c2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new c2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new c2.Vector4},envPhenology:{value:new c2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new c2.Vector3},envGlow:{value:new c2.Vector3},envFocus:{value:new c2.Vector3},envEye:{value:new c2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envShadowNear:{value:null},envNearMatrix:{value:new c2.Matrix4},envNearInfo:{value:new c2.Vector4(1,0,0,0)},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new c2.Matrix4},envTopInfo:{value:new c2.Vector4(640,200,0,0)},envHeightMask:{value:0}},s7=[0.085,0.16,0.33],r7=[0.05,0.06,0.07];function J0($,J){let X=Math.max($,-3),U=1/(Math.sin(X*Math.PI/180)+0.15*Math.pow(X+3.885,-1.253));return s7.map((I,Y)=>Math.exp(-(I+r7[Y]*(1+4*J))*U))}var a0=($,J,X)=>{return $=Math.min(1,Math.max(0,($-J)/(X-J))),$*$*(3-2*$)},Z0=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function K0({alt:$,cloud:J,rain:X,snow:U,haze:I,day:Y,twilight:H,daylight:Q}){let M=(u,J1)=>Math.exp(-(((Y-u)/J1)**2)),D=M(205,60),_=M(15,50)+M(365,50),K=0.08+0.1*D-0.03*_+0.6*I+0.15*X,N=J0(60,K),B=J0(Math.max($,-1),K).map((u,J1)=>(u/N[J1])**0.6),G=J0(Math.max($,6),K).map((u,J1)=>(u/N[J1])**0.6),C=Z0(G),F=[1.42,0.88,0.47],q=1-a0($,-1,7),P=G.map((u,J1)=>u/C*(1-q)+F[J1]*q),O=a0($,-1,0.6),S=Math.max(Z0(B),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),T=0.92+0.06*Q,z=P.map((u)=>T*u*S*O*(1-J*0.94)),L=J*H*(0.3+0.08*Q-0.07*X+0.06*U),o=(0.72-0.14*Q*(1-J))*(1-J)+J,x=[(0.46+0.1*H+0.3*Q)*o+L,(0.55+0.09*H+0.255*Q)*o+L*0.97,(0.69+0.03*H+0.22*Q)*o+L*0.9],t=Z0(x),W1=Math.min(1,K*0.9+I*0.6);x=x.map((u,J1)=>u*(1-W1)+t*[1.03,1,0.96][J1]*W1);let h=x.map((u,J1)=>u*[0.7,0.66,0.56][J1]+z[J1]*0.16*[1,0.96,0.88][J1]);return{beam:z,sky:x,ground:h}}function t0($,J,X){let U=null,I=0,Y=new c2.OrthographicCamera;Y.layers.set(2);let H=new c2.Color(16777215);return{render(Q,M,D,_){if(I!==D)U?.dispose(),U=new c2.WebGLRenderTarget(D,D,{minFilter:c2.NearestFilter,magFilter:c2.NearestFilter,generateMipmaps:!1}),I=D;let K=new c2.Box3().setFromPoints(M),N=K.getCenter(new c2.Vector3);Y.position.set(N.x,K.max.y+10,N.z),Y.up.set(0,0,-1),Y.lookAt(N.x,K.min.y,N.z),Y.updateMatrixWorld();let B=Math.max(K.max.x-K.min.x,K.max.z-K.min.z);Object.assign(Y,{left:-B/2,right:B/2,top:B/2,bottom:-B/2,near:1,far:K.max.y-K.min.y+20}),Y.updateProjectionMatrix(),J.envTopMatrix.value.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),J.envTopInfo.value.set(B,Y.far-Y.near,0,0);let{background:G,overrideMaterial:C}=Q,F=$.getRenderTarget();Q.background=H,Q.overrideMaterial=X;let q=(P)=>{$.setRenderTarget(P),$.render(Q,Y)};if(_)_(U,q);else q(U);$.setRenderTarget(F),Q.overrideMaterial=C,Q.background=G,J.envTop.value=U.texture},dispose(){U?.dispose(),J.envTop.value=null}}}var Y8=`
#include <packing>
uniform sampler2D envShadow,envLampMap,envCityMap,envLandMap,envTop;
// City map (4 m texels close up): cubic B-spline in four bilinear taps. Read bilinearly, its road,
// campus and land masks drew 45° chamfered stair steps one texel wide wherever a mask edge runs
// across the grid (燕东园 at 60 m and 315 m, r60); the B-spline gives smooth, round contours.
// Mip selection keeps the plain derivatives of uv, so far views read the same.
vec3 citySample(vec3 p){
  vec2 uv=(p.xz-vec2(${t8[0]}.0,${t8[1]}.0))/vec2(${t8[2]-t8[0]}.0,${t8[3]-t8[1]}.0);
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
`;var a7=40;function e0($,J,X){let U=new a2.Scene,I=new a2.Camera,Y=new a2.Frustum,H=new a2.Matrix4,Q=J.map(([O,S])=>new a2.Box3(new a2.Vector3(O,-12,S),new a2.Vector3(O+64,20,S+64))),M=matchMedia("(prefers-reduced-motion: reduce)"),D={...k1,frame:{value:null},crop:{value:new a2.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new a2.Matrix4},upUV:{value:new a2.Vector2},ceiling:{value:1},texel:{value:new a2.Vector2(1,1)}},_=new a2.Vector4,K=new a2.ShaderMaterial({uniforms:D,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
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
      }`}),N=new a2.Mesh(new a2.PlaneGeometry(2,2),K);N.frustumCulled=!1,U.add(N);let B,G;function C(){clearTimeout(B),cancelAnimationFrame(G)}function F(){if(document.hidden||!D.frame.value)return;if(D.seconds.value=performance.now()/1000,$.render(U,I),D.waves.value>0&&!M.matches)B=setTimeout(()=>{G=requestAnimationFrame(F)},40)}function q(O){return O.updateMatrixWorld(),Y.setFromProjectionMatrix(H.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse)),Q.some((S)=>Y.intersectsBox(S))}function P(){if(C(),!document.hidden)X()}return M.addEventListener("change",P),document.addEventListener("visibilitychange",P),{reach(O){return O.updateMatrixWorld(),_.set(0,1,0,0).applyMatrix4(O.matrixWorldInverse),2*a7*Math.abs(_.y)},eligible(O){return!M.matches&&!document.hidden&&q(O)},present(O,S,T){C(),D.frame.value=S.texture,D.crop.value.copy(S.crop),D.ceiling.value=S.ceiling??1;let z=S.texture.image;if(z?.width)D.texel.value.set(1/z.width,1/z.height);D.waves.value=T,D.toWorld.value.multiplyMatrices(O.matrixWorld,O.projectionMatrixInverse),_.set(0,1,0,0).applyMatrix4(O.matrixWorldInverse).applyMatrix4(O.projectionMatrix),D.upUV.value.set(_.x*0.5,_.y*0.5),F()},stop:C,release(){C(),D.frame.value=null}}}var z8=($)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+$+"</svg>",t7={gate:z8('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6a3 3 0 0 1 6 0v6"/><path d="M3 20h18"/>'),library:z8('<path d="M5 4.5h4.5a2.5 2.5 0 0 1 2.5 2.5v13a2 2 0 0 0-2-2H5z"/><path d="M19 4.5h-4.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h5z"/>'),water:z8('<path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),food:z8('<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.2 1.3-3.5 3.7-3.5 7v3H17"/>'),sport:z8('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/><path d="M6 6c3 2.5 3 9.5 0 12M18 6c-3 2.5-3 9.5 0 12"/>'),home:z8('<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'),monument:z8('<path d="M10 3h4l1 13H9z"/><path d="M7 16h10v4H7z"/><path d="M5 20h14"/>'),garden:z8('<path d="M12 21v-7"/><path d="M12 14c-4 0-6.5-2.8-6.5-6.5C9.5 7.5 12 10 12 14Z"/><path d="M12 14c4 0 6.5-2.8 6.5-6.5-4 0-6.5 2.5-6.5 6.5Z"/>'),hall:z8('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>'),station:z8('<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9.5 14h.01M14.5 14h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4"/>'),building:z8('<path d="M5 20.5V5.5l7-2v17M12 7.5l7 2v11"/><path d="M8 8h1M8 11h1M8 14h1M15 12h1M15 15h1"/><path d="M3 20.5h18"/>'),road:z8('<path d="M8 3.5 5 20.5M16 3.5l3 17"/><path d="M12 4v2.5M12 10.5v3M12 17.5v3"/>'),pin:z8('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>')},e7=[["station",/站|地铁|出口/],["road",/路$|街$|大道|道路|胡同/],["gate",/[东西南北]门|校门|门$/],["library",/图书馆|书馆|档案馆|书店/],["water",/湖|池|河|塘|泉|溪|水/],["food",/食堂|餐厅|饭|咖啡|面包|超市|小吃|美食/],["sport",/体育|运动|球场|操场|游泳|田径|健身|网球|篮球|足球/],["home",/宿舍|公寓|斋|学生.*楼|家属|住宅|楼群|园区|里$/],["monument",/像$|碑|塔|钟|亭|雕|石舫|华表|日晷/],["garden",/园$|花园|林|山|岛|草坪/],["hall",/讲堂|礼堂|剧院|博物馆|纪念馆|艺术馆|展览|音乐厅/],["building",/楼|馆|院|中心|所|厅|堂|室|部|系/]];function $6($="",J=""){for(let X of[$,J])for(let[U,I]of e7)if(I.test(X))return U;return"pin"}function $5($,J){return t7[$6($,J)]}function Z5($,J,X){let[U,I,Y,H]=J5.bounds,Q=360,M=J.getAzimuthalAngle(),D=J.getPolarAngle(),_=Math.sin(M),K=Math.cos(M),N=Math.max(0.1,Math.cos(D)),B=Math.sin(D)/N,G=($.right-$.left)/($.top-$.bottom),C=G*Math.abs(K)+Math.abs(_)/N,F=G*Math.abs(_)+Math.abs(K)/N,q=Math.min((Y-U-720)/C,(H-I-720)/F),P=Math.min(($.top-$.bottom)/$.zoom,q),O=J.target,S=(u,J1,v)=>Math.max(J1,Math.min(v,u));O.y=S(O.y,-10,100);let T=P*C/2,z=P*F/2,L=O.y*B*_,o=O.y*B*K;O.x=S(O.x,Math.max(X[0],U+360+T+L),Math.min(X[2],Y-360-T+L)),O.z=S(O.z,Math.max(X[1],I+360+z+o),Math.min(X[3],H-360-z+o));let x=P*0.65*B+500,t=Math.max(3600,x+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(t).add(O);let W1=($.top-$.bottom)/P,h=t+x+400;if(Math.abs($.zoom-W1)>0.0000000001||Math.abs($.far-h)>0.001)$.zoom=W1,$.far=h,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as A8 from"three";function K5($){let J=new A8.OrthographicCamera,X=new A8.Matrix4,U=new A8.Matrix4,I=new A8.Vector2,Y=new A8.Vector4,H={texture:null,crop:Y,drawn:!1,ceiling:1},Q=new Map,M=null,D="",_=!1,K=!1,N=[0,0,0,0],B=[],G=new A8.Vector3;function C(q,P){let O=1/0,S=1/0,T=-1/0,z=-1/0;for(let L of B)for(let o=0;o<8;o++){G.set(o&1?L.max.x:L.min.x,o&2?L.max.y:L.min.y,o&4?L.max.z:L.min.z).applyMatrix4(U);let x=(G.x+1)/2*q,t=(G.y+1)/2*P;O=Math.min(O,x),S=Math.min(S,t),T=Math.max(T,x),z=Math.max(z,t)}return O=Math.max(N[0],Math.floor(O)-2),S=Math.max(N[1],Math.floor(S)-2),T=Math.min(N[2],Math.ceil(T)+2),z=Math.min(N[3],Math.ceil(z)+2),T>O&&z>S?[O,S,T-O,z-S]:null}function F(q){X.copy(U).multiply(q.matrixWorld).multiply(q.projectionMatrixInverse);let P=X.elements;Y.set(P[0],P[5],(1+P[12]-P[0])/2,(1+P[13]-P[5])/2)}return{get damageDraw(){return Boolean(H.damageDraw)},invalidate(){_=!1,B.length=0},damage(q){if(!_)return;for(let P of q)B.push(P.clone())},get scissored(){return N[2]-N[0]<(M?.width||0)||N[3]-N[1]<(M?.height||0)},release(){for(let q of Q.values())q.dispose();Q.clear(),M=null,D="",H.texture=null,_=!1},capture(q,P,O=1,S=4,T=0){if(q.updateMatrixWorld(),$.getDrawingBufferSize(I),O<1)I.set(Math.max(1,Math.round(I.x*O)),Math.max(1,Math.round(I.y*O)));S=Math.min(S,$.capabilities.maxSamples);let z=O+"/"+S;if(z!==D)D=z,_=!1,M=Q.get(D)||null;H.drawn=!1;let L=0.87,o=Math.ceil(I.y*(1/L-1)/2),x=T?Math.ceil(I.y*0.75):0,t=(q.top-q.bottom)/q.zoom/I.y,W1=T?Math.min(o+x,Math.max(o,Math.ceil(T/t))):0,h=I.x+2*Math.ceil(I.x*(1/L-1)/2),u=I.y+2*o+x;if(!M){M=new A8.WebGLRenderTarget(h,u,{minFilter:A8.LinearFilter,magFilter:A8.LinearFilter,generateMipmaps:!1,samples:S}),Q.set(D,M);for(let[$1,H1]of Q)if(Q.size>2&&H1!==M)H1.dispose(),Q.delete($1)}else if(M.width!==h||M.height!==u)M.setSize(h,u),_=!1;if(_)F(q);if(_)Y.z=Math.round(Y.z*h)/h,Y.w=Math.round(Y.w*u)/u;let J1=Y.z*h,v=Y.w*u,Q1=J1+Y.x*h,G1=Math.min(u,v+Y.y*u+W1),c=16,M1=!_||J.quaternion.angleTo(q.quaternion)>0.000001||Math.abs(Y.x*h/I.x-1)>0.00001||Math.abs(Y.y*u/I.y-1)>0.00001;if(M1||J1<N[0]+(T&&N[0]>0?c:0)-0.001||v<N[1]-0.001||Q1>N[2]-(T&&N[2]<h?c:0)+0.001||G1>N[3]+0.001||v+Y.y*u>N[3]+0.001){J.copy(q),J.left*=h/I.x,J.right*=h/I.x;let $1=q.top+q.bottom+x*(q.top-q.bottom)/I.y/q.zoom,H1=(q.top-q.bottom)*(I.y+2*o+x)/I.y/2;J.top=$1/2+H1,J.bottom=$1/2-H1,J.updateProjectionMatrix(),J.updateMatrixWorld(),U.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse);let b=(h-I.x)/2,B1=K&&M1,O1=T?Math.min(u,2*o+I.y+W1):u;if(B1)N.splice(0,4,Math.max(0,b-(T?c:0)),o,Math.min(h,b+I.x+(T?c:0)),T?O1:o+I.y);else N.splice(0,4,0,0,h,O1);let x1=$.getRenderTarget();M.scissor.set(N[0],N[1],N[2]-N[0],N[3]-N[1]),M.scissorTest=B1,$.setRenderTarget(M);try{P(J)}finally{M.scissorTest=!1,M.scissor.set(0,0,h,u),$.setRenderTarget(x1)}_=!0,H.drawn=!0,B.length=0,F(q),K=!0}else if(B.length){let $1=C(h,u);if(B.length=0,$1){let H1=$.getRenderTarget();M.scissor.set(...$1),M.scissorTest=!0,$.setRenderTarget(M),H.damageDraw=!0;try{P(J)}finally{H.damageDraw=!1,M.scissorTest=!1,M.scissor.set(0,0,h,u),$.setRenderTarget(H1)}H.drawn=!0}K=!1}else K=!1;return H.texture=M.texture,H.ceiling=N[3]/u,H}}}import*as x2 from"three";import*as M5 from"three";var X5={"art/3d/campus-first.bin.gz":{revision:"aa456e02c2ac358e",scale:0.06,sha:"73342bfb022f9df9",source:"art/3d/catalog.json",triangles:29545},"art/3d/geography-first.webp":{revision:"07bd14759bd7e4b4",sha:"542c60bfadc7cb0a",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"eea088df6dbe413e",sha:"0cc3fa6020fd0118",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"85965cd9deb3eecf",sha:"381e8d171cccb149",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"ab573e79ba56f412",sha:"bb3e98119291ddaf",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"0e355544d0266bf1",sha:"3848968e363a1bb8",source:"art/tsinghua/terrain.dat"}};var Y5=250,v3=0,Q5=0,X0=0,H5=-1/0,R3=new Set;function V5(){H5=performance.now()}function W5(){let $=performance.now();for(let J of R3)if($-J.seen>2000)R3.delete(J);return R3.size>0}function B5($){if($>250)v3=3,Q5=performance.now()+Math.min(30000,Math.max(2000,3*$));else v3=Math.max(0,v3-1)}function Q0($){X0=Math.max(X0,performance.now()+$)}var Y0=0;try{new PerformanceObserver(($)=>{for(let J of $.getEntries())if(J.duration>=500)Y0=Math.max(Y0,J.startTime+J.duration+Math.min(20000,4*J.duration))}).observe({type:"longtask"})}catch{}function Q3(){let $=performance.now();return v3>0&&$<Q5||$<X0||$<Y0}function D3($,J,X){if(Z6($,J,X)>=X)return R3.delete($),X;return $.seen=performance.now(),R3.add($),$.progress}function Z6($,J,X){if($.last===void 0)return $.first=J,$.last=J,$.elapsed=0,$.progress=Q3()?X:0;let U=J-$.last;if(U>250||$.first<=H5)return X;return $.elapsed=($.elapsed||0)+Math.min(50,Math.max(0,U)),$.last=J,$.progress=Math.max($.elapsed,Math.max(0,J-$.first)*X/Math.max(1000,X))}function G8($,J){let X=globalThis.campusEarly,U=X?.get($);if(U)return X.delete($),U;return fetch($,J)}function H0($){let J=X5[$]?.revision;return J?$+"?v="+J:$}function I3($){let J=H0($);return globalThis.campusEarly?.has(J)?J:null}function x3(){let $;return{promise:new Promise((X)=>{$=X}),open:$}}var U5=x3(),G5=x3(),D5=x3(),b3=U5.promise,k8=G5.promise,K6=D5.promise;function I5(){G5.open()}var H3=k8.then(()=>n8()),_5=x3(),_3=_5.promise.then(()=>n8());function O5(){_5.open()}function A5(){U5.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function E5(){D5.open()}var n8=()=>K6.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)})),N5=Promise.resolve();function J3($){let J=N5.then(()=>new Promise((X)=>{if(!W5()||document.hidden){setTimeout(X,0);return}V5(),requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(X,0)))})).then($);return N5=J.catch(()=>{}),J}async function X6($,J=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...J&&{imageOrientation:"flipY"}})}catch{}let X=URL.createObjectURL($);try{let U=new Image;return U.src=X,await U.decode(),U}finally{URL.revokeObjectURL(X)}}async function W8($,{priority:J,cache:X,flipY:U=!1}={}){let I={...J&&{priority:J},...X&&{cache:X}},Y=await(J||X?fetch($,I):G8($));if(!Y.ok)throw Error($+" "+Y.status);let H=await X6(await Y.blob(),U),Q=new M5.Texture(H);return Q.flipY=U&&!(globalThis.ImageBitmap&&H instanceof ImageBitmap),Q.needsUpdate=!0,Q}import*as F8 from"three";function S3($,J,X,U){let I=X.reduce((G,C)=>G+C.position.length/3,0),Y=Object.fromEntries(Object.entries(U).map(([G,C])=>[G,new Float32Array(I*C)])),H=Object.fromEntries(Object.entries(Y).map(([G,C])=>[G,new F8.BufferAttribute(C,U[G])])),Q=()=>{let G=new F8.BufferGeometry;for(let[C,F]of Object.entries(H))G.setAttribute(C,F);return G},M=[],D=Y.position,_=new F8.Vector3,K=0;for(let G of X){let C=G.position.length/3;for(let[O,S]of Object.entries(Y))S.set(G[O],K*U[O]);let F=Q();F.setDrawRange(K,C);let q=F.boundingBox=new F8.Box3;for(let O=K;O<K+C;O++)q.expandByPoint(_.fromArray(D,O*3));F.boundingSphere=q.getBoundingSphere(new F8.Sphere);let P=new F8.Mesh(F,J);$.add(P),M.push(P),K+=C}let N=Q();N.boundingBox=M.reduce((G,C)=>G.union(C.geometry.boundingBox),new F8.Box3),N.boundingSphere=N.boundingBox.getBoundingSphere(new F8.Sphere);let B=new F8.Mesh(N,J);return B.visible=!1,$.add(B),{setWide(G){if(B.visible===G)return;B.visible=G;for(let C of M)C.visible=!G}}}var V0=null;function P5($){V0=$}function o8($,J){if(!V0){J();return}let X=!1,U=()=>{if(!X)X=!0,J()};V0($).then(U,U)}var i8=-1,f3=-0.5,F5=2.5;var L5="art/tsinghua/";async function j3($){return i2(L5+$+".json",{options:{cache:"no-cache"},fetcher:G8})}async function C5(){await k8;let[$,J,X]=await Promise.all([i2(L5+"street-mesh.bin.gz",{read:"blob"}),j3("field-lines"),j3("oneway")]),U=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(U.length%7)throw Error("Incomplete regional pavement mesh");return{packed:U,lines:J,directions:X}}function q5($,J,X,U){let I=new x2.Group,Y=new Map,H=null,Q=!1,M=()=>new x2.BufferGeometry().setAttribute("position",new x2.Float32BufferAttribute([],3)),D=2,_={value:0},K=new x2.Vector2,N=new x2.MeshBasicMaterial({color:14737102,side:x2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,transparent:!0,depthWrite:!1,blending:x2.CustomBlending,blendEquation:x2.AddEquation,blendSrc:x2.SrcAlphaFactor,blendDst:x2.OneMinusSrcAlphaFactor,blendSrcAlpha:x2.ZeroFactor,blendDstAlpha:x2.OneFactor});N.onBeforeCompile=(F)=>{F.uniforms.linePixel=_,F.vertexShader=F.vertexShader.replace("void main() {",`attribute vec3 across;uniform float linePixel;varying float vCover;
void main() {`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float hw=length(across),need=.5*${D.toFixed(2)}*linePixel;vCover=1.;
        if(hw>0. && hw<need){transformed+=across*(need/hw-1.);vCover=hw/need;}`),F.fragmentShader=F.fragmentShader.replace("void main() {",`varying float vCover;
void main() {`).replace("vec4 diffuseColor = vec4( diffuse, opacity );","vec4 diffuseColor = vec4( diffuse, opacity*vCover );")};let B=new x2.Mesh(M(),N);B.onBeforeRender=(F,q,P)=>{if(!P.isOrthographicCamera){_.value=0;return}let O=F.getRenderTarget(),S=O?O.height:F.getDrawingBufferSize(K).y;_.value=(P.top-P.bottom)/P.zoom/Math.max(1,S)};let G=new x2.Mesh(M(),new x2.MeshBasicMaterial({color:16772013,side:x2.DoubleSide}));G.visible=!1,I.add(G),$.add(I,B),Promise.all([X,n8()]).then(([F])=>J3(()=>C(F))).catch((F)=>console.error("Regional streets",F));function C({packed:F,lines:q,directions:P}){let O=new x2.ShaderMaterial({uniforms:J.thematic,side:x2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${Y8}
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
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});for(let L=0;L<F.length;L+=7){let o=F[L+6],x=Math.floor(F[L]/24000)+","+Math.floor(F[L+1]/24000);if(!Y.has(x))Y.set(x,{pos:[],kind:[]});let t=Y.get(x);for(let W1=0;W1<3;W1++){let h=F[L+W1*2]/100,u=F[L+W1*2+1]/100,J1=o===1?0.19:o===2?0.11:o===3?0.13:0.23+(o-4)*0.035;t.pos.push(h,J.height(h,u)+J1,u),t.kind.push(o)}}if(Y.size)H=S3(I,O,[...Y.values()].map((L)=>({position:L.pos,roadType:L.kind})),{position:3,roadType:1}),H.setWide(Q),I.traverse((L)=>{if(L.isMesh)L.renderOrder=f3});let S=[],T=[];for(let L of q)for(let o=1;o<L.length;o++){let v=function(Q1,G1){let c=x[0]+(t[0]-x[0])*Q1+h*G1,M1=x[1]+(t[1]-x[1])*Q1+u*G1;return[c,J.height(c,M1)+0.06,M1]},x=L[o-1],t=L[o],W1=Math.hypot(t[0]-x[0],t[1]-x[1]);if(W1<0.01)continue;let h=(t[1]-x[1])*0.09/W1,u=(x[0]-t[0])*0.09/W1,J1=Math.ceil(W1/3);for(let Q1=0;Q1<J1;Q1++){let G1=Q1/J1,c=(Q1+1)/J1;for(let M1 of[v(G1,-1),v(c,-1),v(c,1),v(G1,-1),v(c,1),v(G1,1)])S.push(...M1);for(let M1 of[-1,-1,1,-1,1,1])T.push(h*M1,0,u*M1)}}B.geometry.dispose(),B.geometry=new x2.BufferGeometry,B.geometry.setAttribute("position",new x2.Float32BufferAttribute(S,3)),B.geometry.setAttribute("across",new x2.Float32BufferAttribute(T,3));let z=[];for(let[L,o,x,t]of P)for(let[W1,h]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let u=L+W1*x-h*t,J1=o+W1*t+h*x;z.push(u,J.height(u,J1)+0.53,J1)}G.geometry.dispose(),G.geometry=new x2.BufferGeometry,G.geometry.setAttribute("position",new x2.Float32BufferAttribute(z,3)),U()}return{roads:I,sports:B,guide:G,setWide(F){Q=F,H?.setWide(F)}}}import*as E8 from"three";var T5=1.5;function Y6($){let J=new DataView($),X=J.getInt32(0,!0),U=[],I=4;for(let Y=0;Y<X;Y++){let H=J.getUint16(I,!0),Q=J.getUint8(I+2),M=J.getUint8(I+3),D=J.getUint8(I+4),_=J.getUint8(I+5)/8;I+=6;let K=J.getInt32(I,!0),N=J.getInt32(I+4,!0);I+=8;let B=[[K/4,N/4]];for(let C=1;C<H;C++)K+=J.getInt16(I,!0),N+=J.getInt16(I+2,!0),I+=4,B.push([K/4,N/4]);let G=new Uint8Array($,I,H-1).slice();I+=H-1,U.push({points:B,cls:Q,lanes:M,oneway:D&1,layer:D>>1&7,over:D>>4&1,inner:D>>5&1,link:D>>6&1,half:_,marks:G})}return U}async function R5(){await k8;let $=await i2("art/environment/city-streets.bin.gz",{read:"blob"});return Y6(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function S5($,J,X,U,I,Y){let H={...U.thematic,viewport:{value:new E8.Vector2(1,1)},depthScale:{value:0.0001}},Q=new E8.ShaderMaterial({uniforms:H,side:E8.DoubleSide,vertexShader:`
    uniform vec2 viewport;
    attribute vec2 miter;attribute vec4 road;attribute vec3 meta;
    varying vec3 p;varying vec2 lateral;varying vec3 info;varying float along,mark;
    void main(){
      float hw=road.x,side=road.y;
      vec3 m=vec3(miter.x,0.,miter.y);
      vec4 a=projectionMatrix*modelViewMatrix*vec4(position,1.),b=projectionMatrix*modelViewMatrix*vec4(position+m,1.);
      // Pixels per metre across the road (the miter vector is ≥ 1 m long): the ribbon is the
      // carriageway plus a margin of ${T5} px for the fragment shader's box filter.
      float ppm=max(length((b.xy/b.w-a.xy/a.w)*viewport*.5),1e-4);
      float reach=hw+${T5}/ppm;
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
    }`}),M=new E8.Mesh(new E8.BufferGeometry,Q);M.frustumCulled=!1,M.visible=!1;let D=new E8.Vector2;M.onBeforeRender=(K,N,B)=>{K.getDrawingBufferSize(D);let G=K.getRenderTarget();if(G)D.set(G.width,G.height);H.viewport.value.copy(D),H.depthScale.value=0.2/Math.max(1,B.far-B.near)},$.add(M),Promise.all([I,n8()]).then(([K])=>J3(()=>_(K))).catch((K)=>console.error("City streets",K));function _(K){let[N,B,G,C]=X,F=[],q=[],P=[],O=[],S=[];for(let z of K){let L=[],o=[];for(let c=1;c<z.points.length;c++){let[M1,$1]=z.points[c-1],[H1,b]=z.points[c],B1=Math.hypot(H1-M1,b-$1),O1=Math.max(M1,H1)>N-50&&Math.min(M1,H1)<G+50&&Math.max($1,b)>B-50&&Math.min($1,b)<C+50,x1=Math.max(1,Math.ceil(B1/(O1?12:400)));for(let f1=c===1?0:1;f1<=x1;f1++)if(L.push([M1+(H1-M1)*f1/x1,$1+(b-$1)*f1/x1]),f1>0)o.push(z.marks[c-1])}if(L.length<2)continue;let x=[0];for(let c=1;c<L.length;c++)x.push(x[c-1]+Math.hypot(L[c][0]-L[c-1][0],L[c][1]-L[c-1][1]));let t=L.map(([c,M1])=>J(c,M1)),W1=new Float32Array(L.length);for(let c=1;c<L.length;c++){let[M1,$1]=L[c-1],[H1,b]=L[c],B1=x[c]-x[c-1],O1=Math.ceil(B1/3),x1=0;if(B1<60)for(let f1=1;f1<O1;f1++){let Z2=f1/O1;x1=Math.max(x1,J(M1+(H1-M1)*Z2,$1+(b-$1)*Z2)-(t[c-1]+(t[c]-t[c-1])*Z2))}W1[c-1]=Math.max(W1[c-1],x1),W1[c]=Math.max(W1[c],x1)}let h=z.half,u=(c,M1)=>{let $1=M1[0]-c[0],H1=M1[1]-c[1],b=Math.hypot($1,H1)||1;return[$1/b,H1/b]},J1=u(L[0],L[1]),v=u(L.at(-2),L.at(-1)),Q1=[],G1=L.length-1;Q1.push([L[0][0]-J1[0]*h,L[0][1]-J1[1]*h,t[0]+W1[0],-J1[1],J1[0],-h]);for(let c=0;c<=G1;c++){let M1=u(L[Math.max(0,c-1)],L[c===0?1:c]),$1=u(L[c===G1?c-1:c],L[Math.min(G1,c+1)]),H1=-(M1[1]+$1[1]),b=M1[0]+$1[0],B1=Math.hypot(H1,b);if(B1<0.001)H1=-M1[1],b=M1[0];else H1/=B1,b/=B1;let O1=Math.max(0.5,H1*-M1[1]+b*M1[0]);Q1.push([L[c][0],L[c][1],t[c]+W1[c],H1/O1,b/O1,x[c]])}Q1.push([L[G1][0]+v[0]*h,L[G1][1]+v[1]*h,t[G1]+W1[G1],-v[1],v[0],x[G1]+h]);for(let c=1;c<Q1.length;c++){let M1=c===1||c===Q1.length-1?0:o[c-2],$1=F.length/3;for(let[H1,b,B1,O1,x1,f1]of[Q1[c-1],Q1[c]])for(let Z2 of[-1,1])F.push(H1,B1,b),q.push(O1,x1),P.push(z.half,Z2,f1,M1),O.push(z.lanes,z.oneway,z.cls+4*z.layer+32*(z.over||z.inner)+64*z.link);S.push($1,$1+1,$1+2,$1+1,$1+3,$1+2)}}let T=M.geometry;T.setAttribute("position",new E8.Float32BufferAttribute(F,3)),T.setAttribute("miter",new E8.Float32BufferAttribute(q,2)),T.setAttribute("road",new E8.Float32BufferAttribute(P,4)),T.setAttribute("meta",new E8.Float32BufferAttribute(O,3)),T.setIndex(S),M.visible=!0,Y()}return{mesh:M}}import*as o1 from"three";function Q6($,J,X,U,I){let Y=document.createElement("canvas");Y.width=Y.height=$*2;let H=Y.getContext("2d");if(!H)return"none";H.scale(2,2),H.lineCap="round";let Q=X==="rain"||X==="mixed"||X==="hail",M=Q?J?14800:10500:J?22500:16500,D=Math.round($*$*U/M),_=Math.ceil(Math.sqrt(D)),K=Math.ceil(D/_);for(let N=0;N<D;N++){let B=(N%_+0.09+Math.random()*0.82)*$/_,G=(Math.floor(N/_)+0.12+Math.random()*0.7)*$/K,C=0.65+Math.random()*0.35;if(H.globalAlpha=C,H.beginPath(),X==="rain"||Q&&N%3!==0){let F=(J?10:6)*C;H.moveTo(B,G),H.lineTo(B+F*0.16,G+F),H.lineWidth=J?1.1:0.9,H.strokeStyle=J?"#eaf3f986":I?"#bdd6e85c":"#cbdce672",H.stroke()}else H.arc(B,G,(X==="grains"||X==="hail"?1.1:J?1.9:1.25)*C,0,2*Math.PI),H.fillStyle=J?"#fffef0ec":"#dfecf5bb",H.fill()}return"url("+Y.toDataURL()+")"}function j5($,J){let X=$.querySelector(".sky-wash"),U=matchMedia("(prefers-reduced-motion: reduce)"),I=new Map,Y="clear",H=!1,Q=!1,M=!0;function D(){let{particles:_,rain:K,snow:N}=V3[Y],B=M&&!H&&!document.hidden&&!U.matches&&_&&$.isConnected;if(B){let G=Y+(Q?"-night":"");if(J.dataset.tile!==G){if(!I.has(G))I.set(G,[331,463].map((q,P)=>Q6(q,P===1,_,(_==="rain"?0.75:0.45)+3.6*Math.max(K*K,N*N),Q)));let[C,F]=I.get(G);J.style.setProperty("--far-particles",C),J.style.setProperty("--near-particles",F),J.dataset.tile=G,J.dataset.weather=["rain","hail"].includes(_)?"rain":"snow",J.dataset.heavy=String(N>0.8)}}J.hidden=!B}return document.addEventListener("visibilitychange",D),U.addEventListener("change",D),{update(_,K,N,B){Y=_,Q=K<0.35,M=B,X.hidden=!B;let G=V3[_],C=G.cloud>0.3||G.haze>0.7||G.snow>0.15||G.rain>0.25,F=(S,T,z)=>{return S=Math.min(1,Math.max(0,(S-T)/(z-T))),S*S*(3-2*S)},q=1-F(N,4,16),P=1-F(N,-4,0.5),O=1-F(N,-9,-4);X.dataset.tone=C&&!Q?G.snow>0.15?"snow":G.haze>0.7?"fog":G.rain>0.25?"rain":"cloud":"sky";for(let[S,T]of[["--golden",q],["--blue",P],["--night",C?1:O]])X.style.setProperty(S,T.toFixed(3));D()},suspend(){H=!0,D()},resume(){H=!1,D()}}}var l2=o1.MathUtils.smoothstep,H6=[0.96,0.97,1.04],V6=[0.9,0.9,0.92],W6={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},B6=new o1.Vector3;function z5($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let J=Date.parse($+"T12:00:00Z");return Number.isFinite(J)&&new Date(J).toISOString().slice(0,10)===$}function k5($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var B3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function N6($){let J=K0($),{alt:X}=$,U=1+0.6*(1-l2(X,2,12))*(1-l2(-X,1.5,7));if(U>1){for(let N of["sky","ground"])J[N]=J[N].map((B)=>B*U);J.beam=J.beam.map((N)=>N*(1+(U-1)*0.5))}let I=l2(X,3,14);if(I<=0)return w5(J,$);let Y=K0({...$,alt:Math.max(X,55),daylight:1}),H=B3(J.beam),Q=B3(Y.beam);if(H>0.0001&&Q>0.0001)J.beam=J.beam.map((N,B)=>N+(Y.beam[B]*H/Q-N)*0.85*I);let M=(N)=>B3(N.beam)*Math.max(0,Math.sin(X*Math.PI/180))+B3(N.sky),D=Math.max(0,Math.sin(55*Math.PI/180)),_=B3(Y.beam)*D+B3(Y.sky),K=1+(Math.min(1.25,Math.max(1,Math.sqrt(_/Math.max(0.05,M(J)))))-1)*I;for(let N of["beam","sky","ground"])J[N]=J[N].map((B)=>B*K);return w5(J,$)}var O3=($,J,X)=>$.map((U,I)=>U+(J[I]-U)*X);function w5($,{alt:J,cloud:X,rain:U,snow:I,haze:Y}){let H=Math.max(0,1-X*1.6)*Math.max(0,1-U*2)*Math.max(0,1-I*2)*(1-0.5*Y),Q=l2(J,-8,-3.5)*(1-l2(J,9,22))*H;if(Q<=0)return $;let M=Math.min(1,Math.max(0,(J-0.5)/14)),D=[1,0.56+0.35*M,0.27+0.5*M**1.3],_=B3(D),K=(1+0.32*l2(J,0,8))*l2(J,-1,3)*(1-X*0.94),N=D.map((C)=>C/_*K),B=O3(O3([0.38,0.46,0.64],[0.44,0.46,0.55],l2(J,-2.5,0.5)),[0.36,0.41,0.52],l2(J,1,6)),G=B.map((C,F)=>C*[0.66,0.63,0.55][F]+N[F]*0.2*[1,0.93,0.8][F]);return{beam:O3($.beam,N,Q),sky:O3($.sky,B,Q),ground:O3($.ground,G,Q)}}function M6({alt:$,cloud:J,rain:X,snow:U,haze:I}){let Y=Math.max(0,1-J*1.6)*Math.max(0,1-X*2)*Math.max(0,1-U*2),H=l2($,-3.5,0.5)*(1-l2($,7,18))*Y*(1+0.6*I);return O3([1,0.55,0.3],[1,0.78,0.52],l2($,-2,10)).map((Q)=>Q*H*(0.1+0.06*(1-l2($,2,9))))}function v5($,J,X,U,I,Y,H,Q,M){let D=j5(Q("view"),Q("precipitation")),_=z3(),K=_.date,N=_.minutes,B="clear",G=!0,C=!0,F=!0,q=null,P,O=null,S=0,T=!0,z=0,L=null,o=!1,x="campus-weather-beijing-v2";try{let Y1=JSON.parse(localStorage.getItem(x));if(Y1)L=B0(Y1)}catch{}let t=39.992,W1=116.304,h="",u,J1,v="",Q1=-1,G1=new o1.Color,c=new o1.Color(2898514),M1=new o1.Color(15197654),$1=new o1.Color(11197178),H1=new o1.Color(14411241),b=new o1.Color(13547952),B1=new o1.Color(14861988),O1=new o1.Color(4874902),x1=new o1.Color,f1=()=>Math.min(n2().shadowSize,J.capabilities.maxTextureSize),Z2=f1(),K2=new o1.WebGLRenderTarget(Z2,Z2,{minFilter:o1.NearestFilter,magFilter:o1.NearestFilter,generateMipmaps:!1}),j1=new o1.OrthographicCamera;j1.layers.set(2);let f=new o1.MeshDepthMaterial({depthPacking:o1.RGBADepthPacking,side:o1.DoubleSide}),a=t0(J,k1,f);N8(()=>{F=!0,Y()});let m1=new o1.Color(16777215),C1=new o1.Vector3(760,0,-900),W2=new o1.DataTexture(new Uint8Array([255,255,255,255]),1,1);W2.needsUpdate=!0;let O2=Q("view").querySelector(".sky-wash"),B2,D2=[],X2=[],e1=0,N2=1,K1=!1,D1="",i,v1=new o1.Vector3;for(let Y1 of[U.bounds[0],U.bounds[2]])for(let F1 of[U.bounds[1],U.bounds[3]])for(let M2 of[-20,150])D2.push(new o1.Vector3(Y1,M2,F1));k1.envShadow.value=K2.texture,k1.envMapSize.value=Z2,k1.envShadowNear.value=W2;let $2=new o1.OrthographicCamera;$2.layers.set(2);let a1=()=>n2().shadowSize>=2048?Math.min(n2().shadowSize,J.capabilities.maxTextureSize):0,Y2=null,A2="",Q2=0,V=!1,E=[],l=200,m=new o1.Matrix4,y=0,p=0,E1=250,P1=[],V1=!1,U1=!1,r1=!1,_1=0,i1="",j2=new o1.Scene,I1=new o1.OrthographicCamera(-1,1,1,-1,0,1),W=new o1.ShaderMaterial({uniforms:{source:{value:null},level:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D source;uniform float level;
      const float bayer[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
      void main(){ivec2 at=ivec2(gl_FragCoord.xy);if((bayer[(at.y&3)*4+(at.x&3)]+.5)/16.>level)discard;gl_FragColor=texelFetch(source,at,0);}`});j2.add(new o1.Mesh(new o1.PlaneGeometry(2,2),W)),j2.children[0].frustumCulled=!1;function j(Y1,F1){if(!V1){for(let P2=P1.length-1;P2>=0;P2--)if(P1[P2].into===Y1)P1[P2].staging.dispose(),P1.splice(P2,1);F1(Y1);return}let M2=P1.find((P2)=>P2.into===Y1);if(!M2)M2={into:Y1,staging:new o1.WebGLRenderTarget(Y1.width,Y1.height,{minFilter:o1.NearestFilter,magFilter:o1.NearestFilter,generateMipmaps:!1})},P1.push(M2);M2.elapsed=0,M2.last=void 0,F1(M2.staging)}function g(){if(!P1.length)return;let Y1=performance.now(),F1=J.getRenderTarget(),M2=J.autoClear;J.autoClear=!1;for(let P2=P1.length-1;P2>=0;P2--){let F2=P1[P2],k2=Math.min(1,D3(F2,Y1,E1)/E1);if(W.uniforms.source.value=F2.staging.texture,W.uniforms.level.value=k2,J.setRenderTarget(F2.into),J.render(j2,I1),k2>=1)F2.staging.dispose(),P1.splice(P2,1)}if(J.setRenderTarget(F1),J.autoClear=M2,P1.length&&!_1)_1=requestAnimationFrame(()=>{_1=0,Y()})}if(location.hash.includes("debug=1"))globalThis.__shadow=()=>({soft:P1.length,near:A2,region:D1,texel:k1.envShadowTexel.value,fade:k1.envNearInfo.value.w});let k=new o1.Vector3,s=new o1.Vector3,N1=new o1.Vector3,z1=new o1.Vector3;N8(()=>{let Y1=a1();if(Y2&&Y2.width!==Y1)Y2.dispose(),Y2=null,A2="",k1.envNearInfo.value.z=0,k1.envShadowNear.value=W2,Y();let F1=f1();if(F1===K2.width)return;K2.setSize(F1,F1),k1.envMapSize.value=F1,F=!0,Y()});let Z1=null,r=null;function R1(){Z1??=k8.then(()=>Promise.all([W8("art/environment/lamps.webp?v=2"),S2()])).then(([Y1])=>{Y1.format=o1.RedFormat,k1.envLampMap.value=Y1,Y()},(Y1)=>{Z1=null,console.warn("Lamp map",Y1)})}let[q1,b1,p1,S1]=U.bounds;k1.envLampBounds.value.set(q1,b1,p1-q1,S1-b1);let A1=new o1.BufferGeometry;A1.setAttribute("position",new o1.Float32BufferAttribute(U.lamps.flatMap(([Y1,F1])=>[Y1,I(Y1,F1)+5.2,F1]),3));let y1=new o1.Points(A1,new o1.ShaderMaterial({uniforms:k1,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.+projectionMatrix[1][1]*200.,2.,8.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.70,.42),vec3(1.,.88,.68),core),envDark*(.60-.545*smoothstep(300.,1500.,envSpan))*(.70*core+.26*glow));}"}));$.add(y1);function S2(){return i2("art/environment/city-lamps.json").then(({lamps:Y1})=>{let F1=new o1.BufferGeometry;F1.setAttribute("position",new o1.Float32BufferAttribute(Y1.flatMap(([P2,F2])=>[P2,I(P2,F2)+5.2,F2]),3));let M2=y1.material.clone();M2.uniforms=k1,M2.vertexShader=M2.vertexShader.replace("clamp(2.+projectionMatrix[1][1]*200.,2.,8.)","clamp(2.+projectionMatrix[1][1]*110.,2.,5.)"),M2.fragmentShader=M2.fragmentShader.replace("gl_FragColor=vec4(","gl_FragColor=vec4(1.,1.,1.,.6)*vec4("),r=new o1.Points(F1,M2),r.visible=y1.visible,$.add(r),Y()})}function J2(){J1=W0(K,N,t,W1);let Y1=K+" "+t.toFixed(3)+" "+W1.toFixed(3);if(Y1!==h)h=Y1,u=g5(K,t,W1),Q("env-transit").textContent="太阳正午 "+W3(u[2])+"　高度 "+W0(K,u[2],t,W1).apparent.toFixed(1)+"°";let F1=J1.apparent,M2=l2(F1,-8,5),P2=1-l2(F1,1,29),F2=V3[B],k2=O??F2.cloud,u2=F2.rain,A=F2.snow,w=F2.haze;if(q){let C2=l2(performance.now()-q.start,0,6000);if(k2=o1.MathUtils.lerp(q.from.x,k2,C2),u2=o1.MathUtils.lerp(q.from.y,u2,C2),A=o1.MathUtils.lerp(q.from.z,A,C2),w=o1.MathUtils.lerp(q.from.w,w,C2),clearTimeout(P),C2<1&&M()&&!document.hidden)P=setTimeout(J2,450);else q=null}if(T&&Number.isFinite(L?.bearing)&&Number.isFinite(L.wind)){let C2=L.bearing*Math.PI/180;k1.envWind.value.set(-Math.sin(C2),Math.cos(C2),L.wind)}else k1.envWind.value.set(0.86,0.51,2.5);let n=l2(F1,4,35),e=(Date.parse(K+"T12:00Z")-Date.parse(K.slice(0,4)+"-01-01T12:00Z"))/86400000+1,w1=e>=355||e<=46;k1.envIce.value=Number(w1||!T&&B==="heavySnow");let d1=N6({alt:F1,cloud:k2,rain:u2,snow:A,haze:w,day:e,twilight:M2,daylight:n});k1.envSun.value.fromArray(J1.direction),k1.envBeam.value.fromArray(d1.beam),k1.envSky.value.fromArray(d1.sky),k1.envGround.value.fromArray(d1.ground),k1.envGlow.value.fromArray(M6({alt:F1,cloud:k2,rain:u2,snow:A,haze:w}));let h1=l2(F1,-6,-1.5)*(1-l2(F1,2,9))*(1-k2*0.82)*(1-w*0.6);if(k1.envSky.value.x+=0.045*h1,k1.envSky.value.y+=0.012*h1,k1.envDark.value=1-l2(F1,-6,-0.5),k1.envDark.value>0.01)R1();let L2=1-l2(F1,-9,-2);if(L2>0)for(let[C2,P8]of[["envSky",H6],["envGround",V6]])k1[C2].value.set(...k1[C2].value.toArray().map((O8,y8)=>O8*(1-(1-P8[y8])*L2)));D.update(B,M2,F1,C),Q("view").parentElement.classList.toggle("night-ui",C&&F1<-1.5),k1.envWeather.value.set(k2,u2,A,w);let l1=(Date.parse(K+"T12:00Z")-Date.parse(K.slice(0,4)+"-01-01T12:00Z"))/86400000+1,I2=l2(l1,68,114)*(1-l2(l1,285,325)),d2=l2(l1,64,90)*(1-l2(l1,99,135)),o2=l2(l1,245,295)*(1-l2(l1,306,331));k1.envPhenology.value.set(I2,d2,o2,1-I2),X.season(I2,l1),G1.copy(c).lerp($1,M2).lerp(b,h1*0.53).lerp(H1,k2*0.8*M2);let h2=Math.max(0,1-k2*1.6)*Math.max(0,1-u2*2)*Math.max(0,1-A*2)*(1-0.5*w);if(h2>0)x1.copy(c).lerp(O1,l2(F1,-9,-4)).lerp(B1,l2(F1,-4,0.5)).lerp($1,l2(F1,8,22)).lerp(H1,k2*0.8*M2),G1.lerp(x1,h2);if($.background=C?G1:M1,k1.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),y1.visible=C&&k1.envDark.value>0.04,r)r.visible=y1.visible;Q("env-date-value").textContent=K,Q("env-time-value").textContent=W3(N),Q("env-date").value=K,Q("env-time").value=W3(N),Q("env-slider").value=N,Q("env-weather").value=T?"auto":B;for(let C2 of document.querySelectorAll("#env-weather-chips button"))C2.setAttribute("aria-pressed",String(C2.dataset.value===(T?"auto":B)));Q("env-slider").style.setProperty("--progress",N/1439*100+"%"),Q("env-live").setAttribute("aria-pressed",String(G)),Q("env-sun").textContent="太阳高度 "+J1.apparent.toFixed(1)+"°　方位 "+J1.azimuth.toFixed(1)+"°",Q("env-events").textContent="日出 "+W3(u[0])+"　日落 "+W3(u[1]),Q("env-shadow-length").textContent=F1>0?"平地上 10 米立杆影长约 "+(10/Math.tan(F1*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let _8=C?Math.min(1,0.6+0.4*M2):1;if(Q1!==_8)Q1=_8,$.traverse((C2)=>{if(C2.material?.isMeshBasicMaterial)C2.material.userData.dayColor??=C2.material.color.clone(),C2.material.color.copy(C2.material.userData.dayColor).multiplyScalar(_8**2)});let f8=[K,N,Math.round(W1*10),Math.round(t*10),I2,C].join("/");F=F||f8!==v,v=f8,Y()}function s1(Y1=!1){let F1=C&&J1.apparent>0;if(Y1){if(F||V||U1||P1.length||F1&&X.version!==Q2)Y();return}k1.envShadowOn.value=F1?1:0;let M2=C&&n2().ambientOcclusion&&X2.length>0&&e1<=1280;k1.envAO.value=M2&&K1?N2:0,V1=!1;let P2=!r1||performance.now()-y>l&&!F;if(F1&&X.version!==Q2)if(Q2=X.version,V1=P2,k1.envNearInfo.value.z>0)A2="";else V=!0;if(U1&&!F)U1=!1,V1=P2,F=V=!0;else if(F)U1=!1;if((F||V)&&(F1||M2)){let F2=F;if(F=!1,V=!1,M2&&F2){let k2=V1&&K1;a.render($,X2,1024,k2?j:void 0),K1=!0,k1.envAO.value=N2}if(F1)v2(),A2=""}if(F1)V2();else k1.envNearInfo.value.z=0;V1=!1,g()}function E2(Y1,F1){let{background:M2,overrideMaterial:P2}=$,F2=J.getRenderTarget();$.background=m1,$.overrideMaterial=f;let k2=X.group;if(k2)k2.visible=!1;if(J.setRenderTarget(Y1),J.render($,F1),k2)k2.visible=!0;$.overrideMaterial=P2;let u2=k1.envShadow.value,A=k1.envShadowNear.value;k1.envShadow.value=W2,k1.envShadowNear.value=W2,X.renderShadow?.(J,$,F1),k1.envShadow.value=u2,k1.envShadowNear.value=A,J.setRenderTarget(F2),$.background=M2}function V2(){let Y1=a1(),F1=1/0,M2=-1/0,P2=1/0,F2=-1/0;for(let w1 of E)k.copy(w1).applyMatrix4(j1.matrixWorldInverse),F1=Math.min(F1,k.x),M2=Math.max(M2,k.x),P2=Math.min(P2,k.y),F2=Math.max(F2,k.y);let k2=E.length?Math.max(192,Math.SQRT2**Math.ceil(2*Math.log2(1.8*Math.max(M2-F1,F2-P2)))):1/0,u2=Y1>0?k2/Y1/k1.envShadowTexel.value:1;if(u2>=0.75){k1.envNearInfo.value.z=0;return}k1.envNearInfo.value.w=l2(Math.log(0.75/u2),0,Math.log(1.875));let A=k2/8,w=Math.round((F1+M2)/2/A)*A,n=Math.round((P2+F2)/2/A)*A,e=k2+"/"+w+"/"+n;if(e!==A2||!Y2){let w1=e===i1&&Y2;if(!Y2)Y2=new o1.WebGLRenderTarget(Y1,Y1,{minFilter:o1.NearestFilter,magFilter:o1.NearestFilter,generateMipmaps:!1});A2=i1=e,$2.position.copy(j1.position),$2.quaternion.copy(j1.quaternion),$2.updateMatrixWorld(),Object.assign($2,{left:w-k2/2,right:w+k2/2,bottom:n-k2/2,top:n+k2/2,near:j1.near,far:j1.far}),$2.updateProjectionMatrix(),k1.envNearMatrix.value.multiplyMatrices($2.projectionMatrix,$2.matrixWorldInverse),k1.envShadowNear.value=W2,k1.envNearInfo.value.z=0;let d1=V1;V1=V1&&Boolean(w1),j(Y2,(h1)=>E2(h1,$2)),V1=d1,k1.envShadowNear.value=Y2.texture,k1.envNearInfo.value.x=Y1}k1.envNearInfo.value.z=1}function v2(){v1.copy(k1.envSun.value),j1.position.copy(C1).addScaledVector(k1.envSun.value,6200),j1.lookAt(C1),j1.updateMatrixWorld();let Y1=new o1.Box3().setFromPoints((X2.length?X2:D2).map((F2)=>F2.clone().applyMatrix4(j1.matrixWorldInverse))),F1=Math.max(Y1.max.x-Y1.min.x,Y1.max.y-Y1.min.y,1)*1.01/K2.width+4/K2.width,M2=Math.floor((Y1.min.x-2)/F1)*F1,P2=Math.floor((Y1.min.y-2)/F1)*F1;Object.assign(j1,{left:M2,right:M2+F1*K2.width,bottom:P2,top:P2+F1*K2.height,near:Math.max(0.1,-Y1.max.z-5),far:-Y1.min.z+5}),j1.updateProjectionMatrix(),k1.envShadowMatrix.value.multiplyMatrices(j1.projectionMatrix,j1.matrixWorldInverse),k1.envShadowTexel.value=(j1.right-j1.left)/K2.width,j(K2,(F2)=>E2(F2,j1))}function H2(){clearTimeout(P),q=null,S++,o=!1,O=null,Q("env-report").replaceChildren(),Q("weather-details").hidden=!0}function z2(){G=!1,J2(),H()}Q("env-date").onchange=(Y1)=>{if(z5(Y1.target.value))K=Y1.target.value;z2()},Q("env-time").onchange=(Y1)=>{let F1=k5(Y1.target.value);if(F1!==null)N=F1;z2()},Q("env-slider").oninput=(Y1)=>{N=Number(Y1.target.value),z2()},Q("env-weather").onchange=(Y1)=>{if(H2(),T=Y1.target.value==="auto",T)z=0,t2();else B=Y1.target.value;J2(),H()},Q("env-presets").onchange=(Y1)=>{if(Y1.target.value)K=K.slice(0,4)+"-"+W6[Y1.target.value],Y1.target.value="",z2()},Q("env-live").onclick=()=>{if(G=!G,G)({date:K,minutes:N}=z3());J2(),H()},Q("env-noon").onclick=()=>{N=u[2],z2()},Q("env-night").onclick=()=>{N=1260,z2()};function y2(Y1=""){let F1=Q("env-report");if(!L){F1.textContent=Y1;return}B=L.key,O=L.cloud,Q("weather-readings").replaceChildren(...L.measurements.flatMap(([F2,k2,u2])=>{let A=document.createElement("dt"),w=document.createElement("dd");return A.textContent=F2,w.textContent=k2+u2,[A,w]})),Q("weather-details").hidden=!1;let P2=document.createElement("a");P2.href="https://open-meteo.com/en/docs",P2.target="_blank",P2.rel="noreferrer",P2.textContent="Open-Meteo",F1.replaceChildren(P2," · 校园网格 "+L.time.replace("T"," ")+" · "+L.label+" · "+L.temperature+" °C"+(Y1?" · "+Y1:""))}async function t2(){if(!T||!M()||document.hidden||o||Date.now()<z)return;o=!0;let Y1=++S;y2(L?"更新中":"正在读取校园网格天气…");try{let F1=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),M2=await fetch("https://api.open-meteo.com/v1/forecast?"+F1,{signal:AbortSignal.timeout(9000)});if(!M2.ok)throw Error("weather");let{current:P2}=await M2.json();if(Y1!==S)return;let F2=B0(P2);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(F2.key!==B||Math.abs(F2.cloud-(O??V3[B].cloud))>0.03))q={from:k1.envWeather.value.clone(),start:performance.now()};L=F2;try{localStorage.setItem(x,JSON.stringify(P2))}catch{}z=Date.now()+900000,y2(),J2()}catch{if(Y1!==S)return;z=Date.now()+120000,y2(L?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(Y1===S)o=!1}}Q("env-grid").onclick=()=>{H2(),T=!0,z=0,t2(),J2(),H()};let K8=Q("env-button"),b2=Q("env-panel");function T2(Y1){u3(b2,K8,Y1)}K8.onclick=()=>T2(K8.getAttribute("aria-expanded")!=="true"),K8.addEventListener("keydown",(Y1)=>{if(Y1.key==="Escape")T2(!1)}),Q("view").parentElement.addEventListener("pointerdown",(Y1)=>{if(!b2.hidden&&!b2.contains(Y1.target)&&!K8.contains(Y1.target)&&!(y3()&&Y1.target.closest("#orbit-canvas,#pins"))&&!Y1.target.closest(".zoom,.orientation"))T2(!1)}),b2.addEventListener("keydown",(Y1)=>{if(Y1.key==="Escape")T2(!1),K8.focus()});let e2=()=>{if(!M()||document.hidden)return;if(t2(),!G)return;let Y1=z3();if(Y1.date!==K||Y1.minutes!==N)({date:K,minutes:N}=Y1),J2()};return setInterval(e2,1e4),document.addEventListener("visibilitychange",e2),J2(),{renderShadow:s1,suspend(){D.suspend(),clearTimeout(P),q=null},resume(){D.resume()},invalidate(){F=!0,Q1=-1,J2()},recast(){U1=!0,Q1=-1,J2()},motion(Y1){r1=Y1},focus(Y1,F1){if(!m.equals(F1.matrixWorld)||F1.zoom!==p)m.copy(F1.matrixWorld),p=F1.zoom,y=performance.now();if(O2.dataset.tone==="sky"&&J1.apparent<16&&J1.apparent>-9){let h1=Math.atan2(F1.position.x-Y1.x,F1.position.z-Y1.z),L2=Math.cos(h1)*k1.envSun.value.x-Math.sin(h1)*k1.envSun.value.z,l1=Math.round(50+L2*64);if(l1!==B2)B2=l1,O2.style.setProperty("--sun-side",l1+"%")}let M2=(F1.right-F1.left)/F1.zoom,P2=(F1.top-F1.bottom)/F1.zoom;if(k1.envSpan.value=P2,E.length=0,F1.matrixWorld.extractBasis(s,N1,z1),z1.negate(),z1.y<-0.05)for(let h1 of[F1.left,F1.right])for(let L2 of[F1.top,F1.bottom])for(let l1 of[-4,30]){let I2=k.copy(F1.position).addScaledVector(s,h1/F1.zoom).addScaledVector(N1,L2/F1.zoom);E.push(I2.clone().addScaledVector(z1,(Y1.y+l1-I2.y)/z1.y))}let F2=1/Math.max(0.33,(F1.position.y-Y1.y)/F1.position.distanceTo(Y1)),k2=Math.max(M2,P2*F2)+Math.min(1100,150/Math.max(0.07,k1.envSun.value.y)),u2=[320,640,1280,2560].find((h1)=>h1>=k2),A=Math.min(1,Math.max(0,Math.log(k2/400)/Math.log(3.2)));N2=1-A*A*(3-2*A);let w=u2?Math.round(Y1.x/(u2*0.75))*u2*0.75:0,n=u2?Math.round(Y1.z/(u2*0.75))*u2*0.75:0,e=[u2,w,n].join("/");if(e!==D1){if(D1=e,F=!0,K1=!1,X2.length=0,e1=u2||0,u2)for(let h1 of[-u2,u2])for(let L2 of[-u2,u2])for(let l1 of[-20,150])X2.push(new o1.Vector3(w+h1,l1,n+L2))}k1.envFocus.value.copy(Y1),k1.envEye.value.copy(B6.subVectors(Y1,F1.position).normalize());let w1=39.992-Y1.z/111034.48,d1=116.304+Y1.x/85403.82;if(Math.max(Math.abs(w1-t),Math.abs(d1-W1))>=0.0001)t=w1,W1=d1,J2(),clearTimeout(i),i=setTimeout(()=>{if(C&&J1.apparent>0&&v1.angleTo(k1.envSun.value)>0.0004)F=!0,Y()},180)},physical(Y1){C=Y1,k1.envPhysical.value=Number(Y1),F=!0,J2()},write(Y1){if(!G)Y1.set("date",K),Y1.set("time",W3(N));if(!T)Y1.set("weather",B);if(!T&&O!==null)Y1.set("cloud",O)},restore(Y1){let F1=T;H2();let M2=Number(Y1.get("cloud"));if(Y1.has("cloud")&&Number.isFinite(M2)&&M2>=0&&M2<=1)O=M2;let P2=k5(Y1.get("time")),F2=z5(Y1.get("date"))?Y1.get("date"):null;if(G=P2===null&&!F2,{date:K,minutes:N}=z3(),F2)K=F2;if(P2!==null)N=P2;if(T=!Object.hasOwn(V3,Y1.get("weather")),B=T?L?.key||"clear":Y1.get("weather"),T){if(O=L?.cloud??null,!F1)z=0;y2(L?"":Date.now()<z?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),t2()}J2()}}}import*as _2 from"three";function x5($,J){let X=new Int16Array(J);if(X.length!==$.cols*$.rows)throw Error("Terrain dimensions");for(let M=1;M<$.cols;M++)X[M]+=X[M-1];for(let M=1,D=$.cols;M<$.rows;M++)for(let _=0;_<$.cols;_++,D++)X[D]+=X[D-$.cols]+(_?X[D-1]-X[D-$.cols-1]:0);let[U,I]=$.bounds,Y=$.step,H=(M,D,_)=>Math.max(D,Math.min(_,M));function Q(M,D){let _=H((M-U)/Y,0,$.cols-1.00001),K=H((D-I)/Y,0,$.rows-1.00001),N=Math.floor(_),B=Math.floor(K),G=B*$.cols+N,C=_-N,F=K-B;if(C+F<=1)return(X[G]+(X[G+1]-X[G])*C+(X[G+$.cols]-X[G])*F)/100;let q=G+$.cols+1;return(X[q]+(X[q-1]-X[q])*(1-C)+(X[q-$.cols]-X[q])*(1-F))/100}return{h:X,height:Q}}import*as N0 from"three";var b5=new Map;function h3($){let J=b5.get($);if(!J||J.retryAt&&Date.now()>=J.retryAt)J={retryAt:0},J.promise=W8("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((X)=>{return X.anisotropy=8,X}).catch((X)=>{throw J.retryAt=Date.now()+30000,X}),b5.set($,J);return J.promise}var M0={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function f5(){k1.envTier.value=n2().surfaceDetail?A3.indexOf(Q8.tier):0}f5();N8(f5);function y5($=n2()){let J=$.textureSize>=1024;return{albedo:J?"materials-1k":"materials-preview",normal:J?"materials-normal-1k":null}}var U6=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],G6=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],u5={materialInfo:{value:U6.map(($)=>new N0.Vector4(...$))},materialMean:{value:G6.map(($)=>new N0.Vector4(...$))}},h5=`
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
`;import*as U2 from"three";async function U0($="art/3d/"){let J=(f,a)=>i2($+f,{read:a,fetcher:G8}),X=new U2.TextureLoader,U=["geography","sinolc"].map((f)=>I3($+f+"-first.webp")||$+f+".webp"),I=(f)=>q8((a)=>W8(f,a?{cache:"reload"}:void 0)),Y=$==="art/tsinghua/",[H,Q,M,D,_,K,N,B]=await Promise.all([J("geography.json","json"),i2(H0($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:G8}),...U.map(I),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((f)=>I($+f)),Y?I($+"ground-extent.png"):null]),G=new U2.DataTexture(new Uint8Array([0,0,0,255]),1,1);if(G.needsUpdate=!0,B)B.format=U2.RedFormat,B.flipY=!1,B.generateMipmaps=!1,B.minFilter=U2.LinearFilter,B.magFilter=U2.LinearFilter,B.needsUpdate=!0;let C=()=>{},F=new Set;function q(f,a,m1=!1){if(F.has(f))return;F.add(f),X.load($+a,(C1)=>{if(C1.flipY=!1,C1.generateMipmaps=!1,C1.minFilter=U2.NearestFilter,C1.magFilter=U2.NearestFilter,m1)C1.format=U2.RedFormat;C1.needsUpdate=!0,v[f].value=C1,C()},void 0,()=>F.delete(f))}let{h:P,height:O}=x5(H,Q),[S,T,z,L]=H.bounds,o=H.step,x=new Float32Array(P.length*3);for(let f=0;f<H.rows;f++)for(let a=0;a<H.cols;a++){let m1=f*H.cols+a;x[3*m1]=S+o*a,x[3*m1+1]=P[m1]/100,x[3*m1+2]=T+o*f}let t=new U2.BufferAttribute(x,3),W1=new Int16Array(P.length*3);for(let f=0;f<H.rows;f++)for(let a=0;a<H.cols;a++){let m1=f*H.cols+a,C1=a>0?m1-1:m1,W2=a<H.cols-1?m1+1:m1,O2=f>0?m1-H.cols:m1,B2=f<H.rows-1?m1+H.cols:m1,D2=(P[C1]-P[W2])/(100*o*(W2-C1||1)),X2=(P[O2]-P[B2])/(100*o*((B2-O2)/H.cols||1)),e1=Math.hypot(D2,1,X2);W1[3*m1]=Math.round(D2/e1*32767),W1[3*m1+1]=Math.round(32767/e1),W1[3*m1+2]=Math.round(X2/e1*32767)}let h=new U2.BufferAttribute(W1,3,!0);for(let f of[D,_,K,N])f.format=U2.RedFormat;for(let f of[M,D,_,K,N])f.flipY=!1,f.generateMipmaps=!1,f.minFilter=U2.NearestFilter,f.magFilter=U2.NearestFilter,f.needsUpdate=!0;if(U.some((f)=>f.includes("-first.webp")))H3.then(()=>Promise.all(["geography","sinolc"].map((f)=>I($+f+".webp")))).then(([f,a])=>{a.format=U2.RedFormat;for(let m1 of[f,a])m1.flipY=!1,m1.generateMipmaps=!1,m1.minFilter=U2.NearestFilter,m1.magFilter=U2.NearestFilter,m1.needsUpdate=!0;v.cover.value.dispose(),v.sino.value.dispose(),v.cover.value=f,v.sino.value=a,C()},(f)=>console.warn("Full class rasters",$,f));let u=!1,J1=!1,v={...k1,lawnField:{value:G},lawnReady:{value:0},sportCover:{value:N},sportGrain:{value:G},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:G},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new U2.Vector3(1,1,1))},sceneClass:{value:K},sino:{value:D},evidence:{value:_},compareWater:{value:!1},satellite:{value:G},baseline:{value:0},outlines:{value:!0},cover:{value:M},chm:{value:G},bounds:{value:new U2.Vector4(S,T,z-S,L-T)},base:{value:H.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1},groundExtent:{value:B||G}},Q1=$==="art/tsinghua/"?{REGIONAL:1}:{},G1=new U2.ShaderMaterial({uniforms:v,defines:Q1,vertexShader:`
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
    }`}),c=new U2.Group,M1=72,$1=[],H1=new Uint32Array((H.cols-1)*(H.rows-1)*6),b=0,B1=new U2.BufferAttribute(H1,1);for(let f=0;f<H.rows-1;f+=M1)for(let a=0;a<H.cols-1;a+=M1){let m1=Math.min(a+M1,H.cols-1),C1=Math.min(f+M1,H.rows-1),W2=b,O2=1/0,B2=-1/0;for(let e1=f;e1<=C1;e1++)for(let N2=a;N2<=m1;N2++){let K1=e1*H.cols+N2;if(O2=Math.min(O2,P[K1]),B2=Math.max(B2,P[K1]),e1===C1||N2===m1)continue;H1[b++]=K1,H1[b++]=K1+H.cols,H1[b++]=K1+1,H1[b++]=K1+H.cols,H1[b++]=K1+H.cols+1,H1[b++]=K1+1}let D2=new U2.BufferGeometry;D2.setAttribute("position",t),D2.setAttribute("normal",h),D2.setIndex(B1),D2.setDrawRange(W2,b-W2),D2.boundingBox=new U2.Box3(new U2.Vector3(S+a*o,O2/100,T+f*o),new U2.Vector3(S+m1*o,B2/100,T+C1*o)),D2.boundingSphere=D2.boundingBox.getBoundingSphere(new U2.Sphere);let X2=new U2.Mesh(D2,G1);$1.push(X2),c.add(X2)}let O1=new U2.ShaderMaterial({uniforms:v,defines:{...Q1,SOLID:1},vertexShader:G1.vertexShader,fragmentShader:G1.fragmentShader}),x1=[];for(let f=0;f<H.rows-1;f+=M1)for(let a=0;a<H.cols-1;a+=M1)x1.push([a,f,Math.min(a+M1,H.cols-1),Math.min(f+M1,H.rows-1)]);k8.then(()=>D6(M.image)).then((f)=>{if(!f)return;let a=x1.map(([C1,W2,O2,B2])=>{let D2=Math.max(0,Math.floor(C1/(H.cols-1)*f.width)-1),X2=Math.min(f.width-1,Math.ceil(O2/(H.cols-1)*f.width)+1),e1=Math.max(0,Math.floor(W2/(H.rows-1)*f.height)-1),N2=Math.min(f.height-1,Math.ceil(B2/(H.rows-1)*f.height)+1);for(let K1=e1>>4;K1<=N2>>4;K1++)for(let D1=D2>>4;D1<=X2>>4;D1++)if(!f.full[K1*f.cols+D1])return!1;return!0});if(!a.some(Boolean))return;let m1=new U2.Mesh(new U2.BufferGeometry,O1);m1.geometry.setAttribute("position",new U2.Float32BufferAttribute(new Float32Array(9),3)),m1.geometry.setAttribute("normal",new U2.Float32BufferAttribute(new Float32Array(9),3)),m1.frustumCulled=!1,o8(m1,()=>{m1.geometry.dispose(),$1.forEach((C1,W2)=>{if(a[W2])C1.material=O1}),C()})}).catch((f)=>console.warn("Ground coverage",f));let f1=new U2.BufferGeometry;f1.setAttribute("position",t),f1.setAttribute("normal",h),f1.setIndex(B1),f1.boundingBox=$1.reduce((f,a)=>f.union(a.geometry.boundingBox),new U2.Box3),f1.boundingSphere=f1.boundingBox.getBoundingSphere(new U2.Sphere);let Z2=new U2.Mesh(f1,G1);Z2.visible=!1,c.add(Z2);let K2=new Map;function j1(f){if(K2.has(f))return K2.get(f);let a=Math.ceil((H.cols-1)/f),m1=Math.ceil((H.rows-1)/f),C1=new Uint32Array(a*m1*6),W2=0;for(let B2=0;B2<H.rows-1;B2+=f)for(let D2=0;D2<H.cols-1;D2+=f){let X2=Math.min(D2+f,H.cols-1),e1=Math.min(B2+f,H.rows-1),N2=B2*H.cols+D2,K1=B2*H.cols+X2,D1=e1*H.cols+D2,i=e1*H.cols+X2;C1[W2++]=N2,C1[W2++]=D1,C1[W2++]=K1,C1[W2++]=D1,C1[W2++]=i,C1[W2++]=K1}let O2=new U2.BufferAttribute(C1.subarray(0,W2),1);return K2.set(f,O2),O2}return{mesh:c,height:O,info:H,thematic:v,merge(f,a=1){let m1=a===!0?2:a||1,C1=m1>1?j1(m1):B1;if(f1.index!==C1)f1.setIndex(C1);if(Z2.visible===f)return;Z2.visible=f;for(let W2 of $1)W2.visible=!f},detail(f,a,m1){if(f<0.6&&!J1)J1=!0,q8(()=>W8($+"lawn-field.webp",{priority:"low"})).then((C1)=>{C1.format=U2.RedFormat,C1.generateMipmaps=!1,C1.minFilter=U2.LinearFilter,C1.magFilter=U2.LinearFilter,C1.needsUpdate=!0,v.lawnField.value=C1,v.lawnReady.value=1,C()}).catch(()=>{J1=!1});if(f>=0.16||v.sportReady.value||u)return;if(!H.sportsBounds?.some(([C1,W2,O2,B2])=>a.x+m1>=C1&&a.x-m1<=O2&&a.z+m1>=W2&&a.z-m1<=B2))return;u=!0,h3("athletics-grain").then((C1)=>{v.sportGrain.value=C1,v.sportReady.value=1,C()}).catch(()=>{}).finally(()=>{u=!1})},onChange(f){C=f},set(f,a){if(f==="baseline"&&a===1)q("satellite","sentinel-rgb.webp");if(f==="canopyHeights"&&a)q("chm","canopy.png",!0);if((f==="contours"||f==="districtView")&&a)q("districtTex","districts.png");v[f].value=a}}}async function D6($){let J=$?.width,X=$?.height;if(!J||!X||typeof OffscreenCanvas!=="function")return null;let U=Math.ceil(J/16),I=Math.ceil(X/16),Y=new Uint8Array(U*I).fill(1),H=128,Q=new OffscreenCanvas(J,H),M=Q.getContext("2d",{willReadFrequently:!0});if(!M)return null;for(let D=0;D<X;D+=H){let _=Math.min(H,X-D);M.clearRect(0,0,J,H),M.drawImage($,0,D,J,_,0,0,J,_);let K=M.getImageData(0,0,J,_).data;for(let N=0;N<_;N++){let B=(D+N>>4)*U,G=N*J*4;for(let C=0;C<J;C++)if(K[G+C*4+3]<1)Y[B+(C>>4)]=0}await new Promise((N)=>setTimeout(N,0))}return{width:J,height:X,cols:U,full:Y}}import*as R2 from"three";function p5($,J){let{band:X,stroke:U,crossing:I,polygon:Y,guideArrow:H}=J;for(let Q of $){let F=function(P,O,S){if(!C.has(P))C.set(P,{type:O,points:[]});C.get(P).points.push(S)},q=function(P=new Set){for(let[O,S]of C)if(!P.has(O)){if(S.points.length>=2)U(S.type,S.points);C.delete(O)}},M=Q.sections,D=Q.axis==="x",_=Q.name==="成府路",K=(P,O)=>D?[P,O]:[O,P],N=(P)=>Q.openings.some(([O,S])=>P>=O&&P<=S),B=(P,O,S)=>{let[T,z,L,o,x]=P;return K(T,O<0?z+(L-z)*S:o+(x-o)*S)};for(let P of Q.links){let O=P.kind==="footway",S=P.kind==="cycleway";J.link(P.points,O?2.2:S?3.3:P.kind==="service"?4.2:6,O?"#b9b2a2":S?"#93958d":"#777a76",O?2:1)}let G=(P,O)=>Q.shoulderOpenings[P].some(([S,T])=>O>=S&&O<=T),C=new Map;for(let P=0;P<M.length;P++){let x=function(t,W1,h){o.add(t),F(t,W1,h)},[O,S,T,z,L]=M[P];if(P){let[t,W1,h,u,J1]=M[P-1],v=(O+t)/2,Q1=(G1,c,M1,$1,H1,b,B1)=>X(K(t,G1),K(t,c),K(O,M1),K(O,$1),H1,b,B1);Q1(W1,J1,L,S,"#757775",0.09,1);{if(!N(v)&&(u-h>0.45||z-T>0.45)){if(Q1(h,u,z,T,_?"#b5b2a5":"#7b9055",0.115,_?2:5),!_&&u-h>1.2&&z-T>1.2)Q1(h,h+0.2,T+0.2,T,"#b7b2a3",0.125,0),Q1(u-0.2,u,z,z-0.2,"#b7b2a3",0.125,0)}if(!D&&!G(1,v)){let G1=(c)=>c<135?1.15+0.8*Math.max(0,(c+460)/595):2.1;Q1(J1,J1+G1(t),L+G1(O),L,"#b8ad9c",0.074,2)}else if(_)for(let G1 of[-1,1]){if(G(G1<0?0:1,v))continue;let c=G1<0?W1:J1,M1=G1<0?S:L;Q1(c,c+G1*1.5,M1+G1*1.5,M1,"#a4a58a",0.092,1),Q1(c+G1*1.5,c+G1*4.7,M1+G1*4.7,M1+G1*1.5,"#999a93",0.087,1)}}}if(N(O)){q();continue}let o=new Set;if(z-T<0.45)x("center","opposing",K(O,(z+T)/2));for(let t of[-1,1]){let W1=t<0?S:L;if(!G(t<0?0:1,O))x("edge"+t,"edge",K(O,W1-t*0.28));if(Q.dividedRuns.some(([u,J1,v])=>u===t&&O>=J1&&O<=v)){let u=Q.dividedLanes;for(let J1=1;J1<u;J1++)x(t+"lane"+J1,"lane",B(M[P],t,J1/u))}else if(D)x("cycle"+t,"edge",K(O,W1-t*2.65));if(P%22===12){let u=(D?1:-1)*t;H(B(M[P],t,0.5),D?[u,0]:[0,u])}}q(o)}q();for(let P of Q.crossingStations){let O=M.findIndex((x)=>x[0]>=P);if(O<=0)continue;let S=M[O-1],T=M[O],z=(P-S[0])/(T[0]-S[0]),L=(x)=>S[x]+z*(T[x]-S[x]),o=L(3)-L(2)>1?[[L(1),L(2)],[L(3),L(4)]]:[[L(1),L(4)]];for(let[x,t]of o)I([K(P,x+0.25),K(P,t-0.25)],4);for(let x of[-1,1]){let t=(D?1:-1)*x,W1=P-t*4.1,h=x<0?L(1):L(3),u=x<0?L(2):L(4);U("stop",[K(W1,h+0.25),K(W1,u-0.25)])}}if(!D){let P=M.find((L)=>L[0]>=144),O=M.find((L)=>L[0]>=168),S=(P[2]+P[3])/2,T=(O[2]+O[3])/2,z=(L)=>K(P[0]+(O[0]-P[0])*L,S+(T-S)*L);for(let L=1;L<11;L++){let o=L/11,[x,t]=z(o),W1=o*1.75;Y([[x-W1,t+0.85],[x+W1,t-0.85],[x+W1,t-0.55],[x-W1,t+1.15]],"#e2decd",0.158)}}}}function m5($,J){let{stroke:X,polygon:U,profile:I,atDistance:Y,flat:H,quad:Q,beam:M}=J;for(let D of $.edges)X("seam",D);for(let D of $.observedEdges)X("curbJoint",D);for(let D of $.parking)U(D.ring,"#96948b",0.074);for(let D of $.bikes)U(D.ring,"#b2aa9b",0.074);for(let D of $.parking)for(let _ of D.rows)X("parking",_);for(let D of $.bikes)for(let[_,K]of D.rows){let N=H(..._,0.73),B=H(...K,0.73);M(H(..._,0.07),N,0.052,"#827e72"),M(N,B,0.052,"#a29e92"),M(B,H(...K,0.07),0.052,"#827e72")}for(let D of $.stairs){let _=I(D.points,1.25),K=_.at(-1).d,N=D.count||Math.max(2,Math.round(K/0.43)),B=(F,q)=>[-1,1].map((P)=>H(F.x+P*F.nx*D.width/2,F.z+P*F.nz*D.width/2,q)),G=B(_[0],0.085),C;for(let F=1;F<=N;F++){let q=B(Y(_,F*K/N),0.085),P=Math.max(...[...G,...q].map((S)=>S[1])),O=([S,,T],z)=>[S,z,T];if(Q(O(G[0],P),O(G[1],P),O(q[1],P),O(q[0],P),F%2?"#b1aa97":"#b9b19e"),C!==void 0)Q(O(G[0],C),O(G[1],C),O(G[1],P),O(G[0],P),"#948d7c");C=P,G=q}}for(let D of $.fixtures){let[_,K]=D.p;if(D.type==="bollard"){M(H(_,K,0.04),H(_,K,0.85),0.18,"#787971");continue}let[N,B]=D.dir,G=(C,F,q)=>H(_+C*N-F*B,K+C*B+F*N,q);if(M(G(-3.4,0,0),G(-3.4,0,2.9),0.12,"#6f777a"),Q(G(-3.4,-0.05,1.7),G(-3.4,0.55,1.7),G(-3.4,0.55,2.85),G(-3.4,-0.05,2.85),"#c9cfd2"),M(G(-3.4,0.25,2.86),G(-3.4,0.25,2.98),0.62,"#3f6f9a"),D.shelter){for(let O of[-2.8,0,2.8])M(G(O,0.95,0),G(O,0.95,2.55),0.1,"#737a7d"),M(G(O,-0.19999999999999998,0),G(O,-0.19999999999999998,2.55),0.08,"#737a7d");let P=(O,S,T)=>G(O,S,T);Q(P(-3.1,-0.6,2.75),P(3.1,-0.6,2.75),P(3.1,1.2,2.75),P(-3.1,1.2,2.75),"#c8cbca"),Q(P(-3.1,-0.6,2.55),P(3.1,-0.6,2.55),P(3.1,1.2,2.55),P(-3.1,1.2,2.55),"#8e9394");for(let[O,S,T,z]of[[-3.1,-0.6,3.1,-0.6],[-3.1,1.2,3.1,1.2],[-3.1,-0.6,-3.1,1.2],[3.1,-0.6,3.1,1.2]])Q(P(O,S,2.55),P(T,z,2.55),P(T,z,2.75),P(O,S,2.75),"#aeb2b2");Q(G(-2.8,0.95,0.25),G(2.8,0.95,0.25),G(2.8,0.95,2.2),G(-2.8,0.95,2.2),"#93a3a6");for(let O of[0.83,1.0699999999999998])Q(G(2.15,O,0.1),G(2.8,O,0.1),G(2.8,O,2.1),G(2.15,O,2.1),"#d9dcd4");Q(G(2.15,0.83,2.1),G(2.8,0.83,2.1),G(2.8,1.0699999999999998,2.1),G(2.15,1.0699999999999998,2.1),"#9ea3a3")}if(D.bench||D.shelter)M(G(-1.6,0.55,0.46),G(1.6,0.55,0.46),0.38,"#8a8f90")}}var p3={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function G0($,J){if($.length<2)return $;let[X,U]=J||(([N,B])=>[B[1]-N[1],N[0]-B[0]])([$[0],$.at(-1)]),I=Math.hypot(X,U),Y=X/I,H=U/I,Q=-H,M=Y,D=0;for(let[N,B]of $)D+=N*Y+B*H;D/=$.length;let _=$.map(([N,B])=>N*Q+B*M),K=[Math.min(..._),Math.max(..._)];if($[0][0]*Q+$[0][1]*M>$.at(-1)[0]*Q+$.at(-1)[1]*M)K.reverse();return K.map((N)=>[D*Y+N*Q,D*H+N*M])}function c5($,J,X=p3.crosswalk.depth,U){let{bar:I,gap:Y}=p3.crosswalk,H=$.at(-1).d,Q=Math.floor((H+Y)/(I+Y)),M=(H-(Q-1)*(I+Y))/2,D=[];for(let _=0;_<Q;_++){let K=J($,M+_*(I+Y)),[N,B]=U||[K.nx,K.nz],G=X/(2*Math.hypot(N,B));D.push([[-1,1].map((C)=>[K.x+C*N*G,K.z+C*B*G]),I])}return D}var I6={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function D0({center:$,direction:J,length:X,movement:U}){let I=Math.hypot(...J),Y=J[0]/I,H=J[1]/I;return I6[U].map(([Q,M])=>[$[0]+X*(M*Y+Q*H),$[1]+X*(M*H-Q*Y)])}var Z3="#eee9d9",d5="#c7c6b6",I0=new Map;function D8($){if(!I0.has($))I0.set($,[1,3,5].map((J)=>parseInt($.slice(J,J+2),16)/255));return I0.get($)}var l5="#6b6d6a",_6="#999791";async function n5(){let $=I3("art/environment/city-first.webp"),[J,X,U,I]=await Promise.all([i2("art/3d/surfaces.json",{fetcher:G8}),i2("data/zhongguancun-avenue.json",{fetcher:G8}),q8((Q)=>W8($||"art/environment/city-preview.webp?v=16200",Q?{cache:"reload"}:void 0)),q8((Q)=>W8("art/environment/city-land.webp?v=3",Q?{cache:"reload"}:void 0))]);U.anisotropy=4,k1.envCityMap.value=U,U.userData.standIn=Boolean($),k1.envLandMap.value=I;let Y=(Q)=>i2(Q,{read:"blob"}).then((M)=>new Response(M.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),H=k8.then(()=>Promise.all([Y("art/3d/paving.bin.gz"),Y("art/3d/bridge-decks.bin.gz"),i2("art/3d/footbridges.json")])).then(([Q,M,D])=>({packed:Q,deckBuffer:M,footbridges:D}));return{data:J,avenue:X,context:U,heavy:H}}function o5($,J,X,U,{data:I,avenue:Y,context:H,heavy:Q},M){let D=H,{height:_}=J,K=new R2.Group,N=new R2.Group,B=new R2.Group,G=new Map;$.add(K,N),B.visible=!1,K.add(B);let[C,F,q,P]=t8,O=new R2.PlaneGeometry(q-C,P-F,180,150);O.rotateX(-Math.PI/2),O.translate((q+C)/2,0,(F+P)/2);let S=O.attributes.position;for(let v=0;v<S.count;v++)S.setY(v,U(S.getX(v),S.getZ(v))-0.7);let T=new R2.ShaderMaterial({uniforms:J.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}",fragmentShader:`${Y8}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`}),z=new R2.Mesh(O,T);z.renderOrder=F5,$.add(z);let L=!1,o=0;if(D.userData.standIn)H3.then(()=>q8(()=>W8("art/environment/city-preview.webp?v=16200"))).then((v)=>{if(v.anisotropy=4,k1.envCityMap.value===D)k1.envCityMap.value=v,X();D.dispose(),D=v},(v)=>console.warn("City map",v));function x(v){let Q1=n2().textureSize>=1024?6:3;if(L||v>Q1||Date.now()<o)return;L=!0,_3.then(()=>W8("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((G1)=>{G1.anisotropy=4,k1.envCityMap.value=G1,D.dispose(),X()},()=>{L=!1,o=Date.now()+30000})}let t=[],W1=!1,u={data:I,roads:K,sports:N,outer:z,guide:B,detail:x,setWide:(v)=>{W1=v;for(let Q1 of t)Q1.setWide(v)}};Promise.all([Q,n8()]).then(([v])=>J3(()=>J1(v))).catch((v)=>console.error("Campus surfaces",v));function J1({packed:v,deckBuffer:Q1,footbridges:G1}){function c(W,j,g,k,s,N1=0,z1=null){let Z1=W.id+":"+Math.floor(j[0]/175)+","+Math.floor(j[2]/175),r=G.get(Z1);if(!r)r={group:W,p:[],c:[],k:[],a:[]},G.set(Z1,r);if(r.p.push(...j,...g,...k),r.c.push(...s,...s,...s),r.k.push(N1,N1,N1),W===N)r.a.push(...z1?z1.flat():[0,0,0,0,0,0,0,0,0])}function M1(W,j,g){return[W,_(W,j)+g,j]}function $1(W,j,g,k,s,N1,z1=0,Z1=null){c(W,j,g,k,N1,z1,Z1&&[Z1[0],Z1[1],Z1[2]]),c(W,j,k,s,N1,z1,Z1&&[Z1[0],Z1[2],Z1[3]])}let H1={groundExtent:M?.groundExtent??{value:null},extentBounds:M?.bounds??{value:new R2.Vector4(0,0,1,1)}},b=2,B1={value:0},O1=new R2.Vector2,x1=(W)=>new R2.ShaderMaterial({side:R2.DoubleSide,uniforms:{...J.thematic,...H1,...W?{linePixel:B1}:{}},defines:{...M?.groundExtent?{GROUND_EXTENT:1}:{},...W?{LINES:1}:{}},...W?{transparent:!0,depthWrite:!1,blending:R2.CustomBlending,blendEquation:R2.AddEquation,blendSrc:R2.SrcAlphaFactor,blendDst:R2.OneMinusSrcAlphaFactor,blendSrcAlpha:R2.ZeroFactor,blendDstAlpha:R2.OneFactor}:{},vertexShader:`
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
    }`}),f1=x1(!1),Z2=x1(!0);function K2(W,j,g){if(!g.isOrthographicCamera){B1.value=0;return}let k=W.getRenderTarget(),s=k?k.height:W.getDrawingBufferSize(O1).y;B1.value=(g.top-g.bottom)/g.zoom/Math.max(1,s)}function j1(W,j=2.4){let g=[],k=0;for(let s=1;s<W.length;s++){let[N1,z1]=W[s-1],[Z1,r]=W[s],R1=Z1-N1,q1=r-z1,b1=Math.hypot(R1,q1);if(b1<0.003)continue;let p1=Math.ceil(b1/j);for(let S1=0;S1<p1;S1++)g.push([N1+R1*S1/p1,z1+q1*S1/p1,k+b1*S1/p1]);k+=b1}if(k)g.push([...W.at(-1),k]);return g.map(([s,N1,z1],Z1)=>{let r=g[Math.max(0,Z1-1)],R1=g[Math.min(g.length-1,Z1+1)],q1=R1[0]-r[0],b1=R1[1]-r[1],p1=Math.hypot(q1,b1)||1;return{x:s,z:N1,d:z1,nx:-b1/p1,nz:q1/p1}})}function f(W,j,g){let k=W.x+j*W.nx,s=W.z+j*W.nz;return[k,g===null?_(k,s):g,s]}function a(W,j,g){let k={};for(let s of["x","z","nx","nz","d"])k[s]=W[s]+(j[s]-W[s])*g;return k}function m1(W,j,g,k,s,N1,z1=0,Z1=null){let r=D8(s);for(let R1=1;R1<j.length;R1++){let q1=j[R1-1],b1=j[R1];if(b1.d<=q1.d)continue;for(let p1=q1.d;p1<b1.d-0.00001;){let S1=Z1?Z1[0]+Z1[1]:1,A1=p1-Math.floor((p1+0.0000001)/S1)*S1,y1=!Z1||A1<Z1[0]-0.0000001,S2=Z1?Math.min(b1.d,p1-A1+(y1?Z1[0]:S1)):b1.d;if(y1){let J2=a(q1,b1,(p1-q1.d)/(b1.d-q1.d)),s1=a(q1,b1,(S2-q1.d)/(b1.d-q1.d)),E2=[[J2,-1],[J2,1],[s1,1],[s1,-1]],V2=E2.map(([v2,H2])=>{let z2=f(v2,g+H2*k/2,null);return z2[1]+=N1,z2});$1(W,...V2,r,z1,W===N?E2.map(([v2,H2])=>[v2.nx*H2*k/2,0,v2.nz*H2*k/2]):null)}p1=S2}}}function C1(W,j,g,k,s){let N1=new R2.Vector3(...j),z1=new R2.Vector3(...g),Z1=z1.clone().sub(N1).normalize(),r=new R2.Vector3().crossVectors(Z1,Math.abs(Z1.y)>0.9?new R2.Vector3(1,0,0):new R2.Vector3(0,1,0)).normalize().multiplyScalar(k/2),R1=new R2.Vector3().crossVectors(Z1,r).normalize().multiplyScalar(k/2),q1=(A1)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([y1,S2])=>A1.clone().addScaledVector(r,y1).addScaledVector(R1,S2).toArray()),b1=q1(N1),p1=q1(z1),S1=D8(s);for(let A1=0;A1<4;A1++)$1(W,b1[A1],b1[(A1+1)%4],p1[(A1+1)%4],p1[A1],S1);$1(W,...p1,S1)}let W2=new DataView(v);for(let W=0;W<W2.byteLength;W+=14){let j=W2.getUint16(W+12,!0),g=[0,4,8].map((k)=>M1(W2.getInt16(W+k,!0)/16,W2.getInt16(W+k+2,!0)/16,0.032));c(K,...g,D8(j===1?l5:j===4?"#a09b90":_6),j)}let O2=new DataView(Q1);for(let W=0;W<O2.byteLength;W+=40){if(O2.getUint8(W+39))continue;let j=[0,12,24].map((g)=>[0,4,8].map((k)=>O2.getFloat32(W+g+k,!0)));c(K,...j,[36,37,38].map((g)=>O2.getUint8(W+g)/255))}function B2(W,j){let g=1;while(g<W.length-1&&W[g].d<j)g++;let k=W[g-1],s=W[g];return a(k,s,R2.MathUtils.clamp((j-k.d)/(s.d-k.d),0,1))}function D2(W,j,g=0){let k=p3[W];m1(K,j,g,k.width,k.color||Z3,k.lift??0.158,0,k.pattern)}function X2(W,j,g){for(let[k,s]of c5(j1(G0(W,g),1),B2,j,g))m1(K,j1(k,1),0,s,"#dedbcc",0.162)}function e1(W,j,g){let k=R2.ShapeUtils.triangulateShape(W.map(([s,N1])=>new R2.Vector2(s,N1)),[]);for(let s of k)c(K,...s.map((N1)=>M1(...W[N1],g)),D8(j))}let N2=Y.sections,K1=(W)=>Y.openings.some(([j,g])=>W>=j&&W<=g);function D1(W,j,g){return M1(W,j,g)}function i(W,j){if(j<N2[0][0]||j>N2.at(-1)[0])return!1;let g=Math.min(N2.length-1,Math.round((j-N2[0][0])/2));return W>=N2[g][1]-0.45&&W<=N2[g][3]+0.45}function v1(W,j){let g=W.findIndex((z1)=>z1[0]>=j);if(g<=0)return g===0?W[0]:W.at(-1);let k=W[g-1],s=W[g],N1=(j-k[0])/(s[0]-k[0]);return k.map((z1,Z1)=>z1+(s[Z1]-z1)*N1)}let $2=Y.junction.verges;for(let W=1;W<N2.length;W++){let[j,g,,k]=N2[W-1],[s,N1,,z1]=N2[W];if(j<$2[0][0]||s>$2.at(-1)[0]||K1((j+s)/2))continue;let[,Z1,r]=v1($2,j),[,R1,q1]=v1($2,s);for(let[b1,p1,S1,A1]of[[Z1,g,N1,R1],[k,r,q1,z1]])$1(K,M1(b1,j,0.052),M1(p1,j,0.052),M1(S1,s,0.052),M1(A1,s,0.052),D8("#9a958b"),2)}for(let W of Y.sides){let j=j1(W.points,1.7),g=W.kind==="footway",k=W.kind==="cycleway";m1(K,j,0,g?2.45:k?3.1:4.4,g?"#9c968c":k?"#878883":l5,0.067,g?2:1)}for(let W=1;W<N2.length;W++){let[j,g,k,s]=N2[W-1],[N1,z1,Z1,r]=N2[W],R1=(q1,b1,p1,S1,A1,y1,S2)=>{let J2=Math.max(1,Math.ceil(Math.max(Math.abs(b1-q1),Math.abs(p1-S1))/2));for(let s1=0;s1<J2;s1++){let E2=s1/J2,V2=(s1+1)/J2;$1(K,D1(q1+(b1-q1)*E2,j,A1),D1(q1+(b1-q1)*V2,j,A1),D1(S1+(p1-S1)*V2,N1,A1),D1(S1+(p1-S1)*E2,N1,A1),D8(y1),S2)}};if(R1(g,k,Z1,z1,0.09,"#767875",1),R1(k,s,r,Z1,0.09,"#777975",1),!K1((j+N1)/2))R1(k-0.22,k+0.22,Z1+0.22,Z1-0.22,0.16,"#c2baa1",0),R1(g-0.16,g+0.1,z1+0.1,z1-0.16,0.12,"#a8a596",0),R1(s-0.1,s+0.16,r+0.16,r-0.1,0.12,"#a8a596",0);if(W%28===0&&!K1(j))for(let[q1,b1]of[[(g+k)/2,1],[(k+s)/2,-1]]){let p1=(A1,y1)=>M1(q1+y1,j+b1*A1,0.18),S1=D8("#afd6d9");$1(B,p1(-1.9,-0.18),p1(-1.9,0.18),p1(0.3,0.18),p1(0.3,-0.18),S1),c(B,p1(0.3,-0.72),p1(0.3,0.72),p1(2,0),S1)}}function a1(W){let j=Y.openings.find(([s,N1])=>W>=s&&W<=N1),[g,k]=j?[j[0]-20,j[1]+20]:[W-12,W+12];return[v1(N2,k)[2]-v1(N2,g)[2],k-g]}for(let W of Y.markings)if(W.type==="crosswalk"){let j=W.points.reduce((g,k)=>g+k[1],0)/W.points.length;X2(W.points,W.depth,a1(j))}else if(W.type==="arrow")e1(D0(W),Z3,0.16);else D2(W.type,j1(W.points,1.4));let Y2={profile:j1,atDistance:B2,flat:M1,crossing:X2,polygon:e1,link:(W,j,g,k)=>m1(K,j1(W,1.8),0,j,g,0.068,k),stroke:(W,j)=>D2(W,j1(j,1.4)),beam:(W,j,g,k)=>C1(K,W,j,g,k),quad:(W,j,g,k,s)=>$1(K,W,j,g,k,D8(s)),band:(W,j,g,k,s,N1,z1)=>{let Z1=Math.max(1,Math.ceil(Math.max(Math.hypot(j[0]-W[0],j[1]-W[1]),Math.hypot(g[0]-k[0],g[1]-k[1]))/2)),r=(R1,q1,b1)=>M1(R1[0]+(q1[0]-R1[0])*b1/Z1,R1[1]+(q1[1]-R1[1])*b1/Z1,N1);for(let R1=0;R1<Z1;R1++)$1(K,r(W,j,R1),r(W,j,R1+1),r(k,g,R1+1),r(k,g,R1),D8(s),z1)},guideArrow:(W,j)=>{let g=D0({center:W,direction:j,length:3.6,movement:"through"}),k=R2.ShapeUtils.triangulateShape(g.map(([s,N1])=>new R2.Vector2(s,N1)),[]);for(let s of k)c(B,...s.map((N1)=>M1(...g[N1],0.18)),D8("#afd6d9"))}};p5(I.citySections,Y2),m5(I.campusStreets,Y2);function A2(W,j){return I.citySections.some((g)=>{let[k,s]=g.axis==="x"?[W,j]:[j,W];if(k<g.sections[0][0]||k>g.sections.at(-1)[0])return!1;let[,N1,,,z1]=v1(g.sections,k);return s>=N1-1&&s<=z1+1&&g.crossingStations.some((Z1)=>Math.abs(Z1-k)<9)})}function Q2(W,j){return I.citySections.some((g)=>{let[k,s]=g.axis==="x"?[W,j]:[j,W];if(k<g.sections[0][0]||k>g.sections.at(-1)[0])return!1;let[,N1,,,z1]=v1(g.sections,k);return s>=N1-6&&s<=z1+6})}let V=Y.markings.filter((W)=>W.type==="crosswalk").map((W)=>{let j=W.points.reduce((g,k)=>g+k[1],0)/W.points.length;return G0(W.points,a1(j))}),E=(W,j)=>V.some(([g,k])=>{let s=k[0]-g[0],N1=k[1]-g[1],z1=Math.max(0,Math.min(1,((W-g[0])*s+(j-g[1])*N1)/(s*s+N1*N1)));return Math.hypot(g[0]+s*z1-W,g[1]+N1*z1-j)<5});for(let{p:W,axis:j,width:g,marked:k}of I.crossings){let[s,N1]=W,[z1,Z1]=j,r=-Z1,R1=z1;if(i(s,N1)||E(s,N1)||A2(s,N1)||k==="location only"&&Q2(s,N1))continue;X2([[s-r*g/2,N1-R1*g/2],[s+r*g/2,N1+R1*g/2]],3.3)}for(let W of I.imagePaint.filter((j)=>!i(...j.points[0])))m1(K,j1(W.points),0,W.width,W.color,0.121);for(let[,W]of I.curbs){let j=j1(W,1);for(let g=1;g<j.length;g++){let k=j[g-1],s=j[g];C1(K,[k.x,_(k.x,k.z)+0.12,k.z],[s.x,_(s.x,s.z)+0.12,s.z],0.145,"#bab6a6")}}let l=[];for(let{p:W,axis:j,width:g}of I.signals){if(l.some((R1)=>Math.hypot(R1[0]-W[0],R1[1]-W[1])<9))continue;l.push(W);let[k,s]=j,N1=W[1]+k*(g/2+0.8),z1=W[0]-s*(g/2+0.8);if(i(...W)){let[,R1,,q1]=v1(N2,N1);z1=s>0?R1-0.7:q1+0.7}let Z1=_(z1,N1);C1(K,[z1,Z1,N1],[z1,Z1+4.5,N1],0.14,d5);let r=[z1+s*2.8,Z1+4.35,N1-k*2.8];C1(K,[z1,Z1+4.35,N1],r,0.13,d5),C1(K,[r[0],r[1]-0.72,r[2]],r,0.3,"#404845");for(let R1=0;R1<3;R1++){let q1=[r[0]-k*0.17,r[1]-0.13-0.23*R1,r[2]-s*0.17];C1(K,q1,[q1[0]-k*0.05,q1[1],q1[2]-s*0.05],0.13,["#ad7465","#a79764","#688b75"][R1])}}let m=U,y={walk:D8("#8f928e"),fascia:D8("#bec1c0"),soffit:D8("#959a9a"),panel:D8("#c9cbc8"),inner:D8("#b3b5b2"),rail:"#7d878b",pier:"#c2bfb7",tread:D8("#aaa79e"),riser:D8("#8e8b83")},p=0.9,E1=1.15,P1=(W,j,g)=>[W[0]+j[0]*g,W[1]+j[1]*g],V1=(W,j)=>{let g=j[0]-W[0],k=j[1]-W[1],s=Math.hypot(g,k)||1;return[g/s,k/s]},U1=(W,j)=>[W[0],j,W[1]];function r1(W,j,g,k,s){let N1=[s[0]*0.08,s[1]*0.08],Z1=[W[0]-N1[0],W[1]-N1[1]],r=[j[0]-N1[0],j[1]-N1[1]],R1=[W[0]+N1[0],W[1]+N1[1]],q1=[j[0]+N1[0],j[1]+N1[1]];$1(K,U1(R1,g-p*0.5),U1(q1,k-p*0.5),U1(q1,k+0.3),U1(R1,g+0.3),y.panel),$1(K,U1(Z1,g),U1(r,k),U1(r,k+0.3),U1(Z1,g+0.3),y.inner),$1(K,U1(R1,g+0.3),U1(q1,k+0.3),U1(r,k+0.3),U1(Z1,g+0.3),y.panel);let b1=Math.hypot(j[0]-W[0],j[1]-W[1]),p1=Math.max(1,Math.round(b1/1.5));for(let S1=0;S1<=p1;S1++){let A1=S1/p1,y1=g+(k-g)*A1,S2=W[0]+(j[0]-W[0])*A1,J2=W[1]+(j[1]-W[1])*A1;C1(K,[S2,y1+0.3,J2],[S2,y1+E1,J2],0.06,y.rail)}for(let S1 of[0.7,E1])C1(K,[W[0],g+S1,W[1]],[j[0],k+S1,j[1]],S1===E1?0.07:0.045,y.rail)}function _1(W,j,g,k,s,N1=[!0,!0],z1=p){let Z1=V1(W,j),r=[-Z1[1],Z1[0]],R1=s/2,q1=[W[0]+r[0]*R1,W[1]+r[1]*R1],b1=[W[0]-r[0]*R1,W[1]-r[1]*R1],p1=[j[0]+r[0]*R1,j[1]+r[1]*R1],S1=[j[0]-r[0]*R1,j[1]-r[1]*R1];$1(K,U1(q1,g),U1(p1,k),U1(S1,k),U1(b1,g),y.walk),$1(K,U1(q1,g-z1),U1(p1,k-z1),U1(S1,k-z1),U1(b1,g-z1),y.soffit);for(let[A1,y1]of[[q1,p1],[b1,S1]])$1(K,U1(A1,g),U1(y1,k),U1(y1,k-z1),U1(A1,g-z1),y.fascia);if(N1[0])r1(q1,p1,g,k,r);if(N1[1])r1(b1,S1,g,k,[-r[0],-r[1]])}function i1(W,j,g,k,s=p){let N1=[-j[1],j[0]],z1=k/2,Z1=[W[0]+N1[0]*z1,W[1]+N1[1]*z1],r=[W[0]-N1[0]*z1,W[1]-N1[1]*z1];return $1(K,U1(Z1,g),U1(r,g),U1(r,g-s),U1(Z1,g-s),y.fascia),[Z1,r]}function j2(W,j,g=0.7){let k=m(W[0],W[1]);if(j-k<0.3)return;C1(K,[W[0],k,W[1]],[W[0],j,W[1]],g,y.pier)}for(let W of G1?.bridges||[]){let j=W.width,g=-1/0;for(let Z1 of W.decks)for(let r=1;r<Z1.length;r++)for(let R1=0;R1<=1;R1+=0.05){let q1=Z1[r-1][0]+(Z1[r][0]-Z1[r-1][0])*R1,b1=Z1[r-1][1]+(Z1[r][1]-Z1[r-1][1])*R1;g=Math.max(g,m(q1,b1))}let k=g+5+p,s=(Z1)=>Z1[0].toFixed(1)+","+Z1[1].toFixed(1),N1=new Map;for(let Z1 of W.flights){if(!N1.has(s(Z1.at)))N1.set(s(Z1.at),[]);N1.get(s(Z1.at)).push(Z1)}let z1=new Map;for(let Z1 of W.decks)for(let r of[Z1[0],Z1.at(-1)])z1.set(s(r),(z1.get(s(r))||0)+1);for(let Z1 of W.decks)for(let r=1;r<Z1.length;r++){let R1=Z1[r-1],q1=Z1[r],b1=V1(R1,q1),p1=[-b1[1],b1[0]],S1=[!1,!1];for(let[A1,y1,S2]of[[R1,-1,!0],[q1,1,!1]]){if(S2?r!==1:r!==Z1.length-1)continue;let J2=N1.get(s(A1))||[],s1=z1.get(s(A1))>1,E2=J2.length?Math.max(...J2.map((H2)=>H2.width))+0.3:s1?j/2:0.4,V2=P1(A1,b1,y1*E2);if(_1(S2?V2:A1,S2?A1:V2,k,k,j,[!J2.some((H2)=>H2.dir[0]*p1[0]+H2.dir[1]*p1[1]>0.5),!J2.some((H2)=>H2.dir[0]*p1[0]+H2.dir[1]*p1[1]<-0.5)]),!s1){let[H2,z2]=i1(V2,b1,k,j);if(!J2.some((y2)=>y2.dir[0]*b1[0]*y1+y2.dir[1]*b1[1]*y1>0.5))r1(H2,z2,k,k,[b1[0]*y1,b1[1]*y1])}let v2=m(A1[0],A1[1]);C1(K,[A1[0]-p1[0]*j*0.25,v2,A1[1]-p1[1]*j*0.25],[A1[0]-p1[0]*j*0.25,k-p,A1[1]-p1[1]*j*0.25],0.8,y.pier),C1(K,[A1[0]+p1[0]*j*0.25,v2,A1[1]+p1[1]*j*0.25],[A1[0]+p1[0]*j*0.25,k-p,A1[1]+p1[1]*j*0.25],0.8,y.pier),C1(K,[A1[0]-p1[0]*j*0.42,k-p-0.35,A1[1]-p1[1]*j*0.42],[A1[0]+p1[0]*j*0.42,k-p-0.35,A1[1]+p1[1]*j*0.42],0.7,y.pier)}if(_1(R1,q1,k,k,j),r<Z1.length-1){let A1=j/2,y1=q1,S2=[[-A1,-A1],[A1,-A1],[A1,A1],[-A1,A1]].map(([J2,s1])=>[y1[0]+b1[0]*J2+p1[0]*s1,y1[1]+b1[1]*J2+p1[1]*s1]);$1(K,...S2.map((J2)=>U1(J2,k+0.004)),y.walk),$1(K,...S2.map((J2)=>U1(J2,k-p)),y.soffit)}}for(let Z1 of W.flights){let{dir:r,width:R1}=Z1,q1=W.decks.find((b2)=>s(b2[0])===s(Z1.at)||s(b2.at(-1))===s(Z1.at)),b1=q1?s(q1[0])===s(Z1.at)?V1(q1[1],q1[0]):V1(q1.at(-2),q1.at(-1)):r,S1=Math.abs(r[0]*-b1[1]+r[1]*b1[0])>0.5?P1(P1(Z1.at,b1,R1/2+0.15),r,j/2):P1(Z1.at,r,R1+0.3),A1=P1(S1,r,14),y1=k-m(A1[0],A1[1]),S2=Math.max(4,Math.round(y1/0.155)),J2=y1/S2,s1=0.3,E2=Math.floor(S2/2),V2=1.6,v2=(b2)=>b2*s1+(b2>E2?V2-s1:0),H2=[-r[1],r[0]],z2=R1/2,y2=(b2,T2,e2)=>[S1[0]+r[0]*b2+H2[0]*z2*e2,T2,S1[1]+r[1]*b2+H2[1]*z2*e2];for(let b2=0;b2<S2;b2++){let T2=k-(b2+1)*J2,e2=v2(b2),Y1=b2===E2-1?v2(b2)+V2:v2(b2)+s1;$1(K,y2(e2,T2+J2,-1),y2(e2,T2+J2,1),y2(e2,T2,1),y2(e2,T2,-1),y.riser),$1(K,y2(e2,T2,-1),y2(e2,T2,1),y2(Y1,T2,1),y2(Y1,T2,-1),y.tread)}let t2=v2(S2-1)+s1;for(let b2 of[-1,1]){let T2=[S1[0]+H2[0]*z2*b2,S1[1]+H2[1]*z2*b2],e2=[T2[0]+r[0]*t2,T2[1]+r[1]*t2];$1(K,U1(T2,k),U1(e2,k-y1+J2),U1(e2,k-y1-0.35),U1(T2,k-0.75),y.fascia),r1(T2,e2,k,k-y1+J2,[H2[0]*b2,H2[1]*b2])}$1(K,y2(0,k-0.75,-1),y2(0,k-0.75,1),y2(t2,k-y1-0.35,1),y2(t2,k-y1-0.35,-1),y.soffit);let K8=P1(S1,r,v2(E2)+V2/2);j2(K8,k-y1/2-0.3,0.5)}for(let Z1 of W.ramps){let{points:r,width:R1}=Z1,q1=[0];for(let A1=1;A1<r.length;A1++)q1.push(q1[A1-1]+Math.hypot(r[A1][0]-r[A1-1][0],r[A1][1]-r[A1-1][1]));let b1=m(...r.at(-1))+0.05,p1=q1.at(-1),S1=(A1)=>k+(b1-k)*A1/p1;for(let A1=1;A1<r.length;A1++){let y1=r[A1-1],S2=r[A1],J2=S1(q1[A1-1]),s1=S1(q1[A1]),E2=Math.max(0.45,Math.min(p,Math.min(J2,s1)-m(...S2)));if(_1(y1,S2,J2,s1,R1,[!0,!0],Math.min(J2,s1)-Math.max(m(...y1),m(...S2))<1.6?Math.max(J2,s1)-Math.min(m(...y1),m(...S2)):E2),A1<r.length-1){let V2=V1(y1,S2),v2=S2,H2=R1/2,z2=[[v2[0]-V2[0]*H2-V2[1]*H2,v2[1]-V2[1]*H2+V2[0]*H2],[v2[0]+V2[0]*H2-V2[1]*H2,v2[1]+V2[1]*H2+V2[0]*H2],[v2[0]+V2[0]*H2+V2[1]*H2,v2[1]+V2[1]*H2-V2[0]*H2],[v2[0]-V2[0]*H2+V2[1]*H2,v2[1]-V2[1]*H2-V2[0]*H2]];$1(K,...z2.map((y2)=>U1(y2,s1+0.005)),y.walk)}}for(let A1 of Z1.columns||[]){let y1=0,S2=1/0;for(let E2=0;E2<r.length;E2++){let V2=Math.hypot(r[E2][0]-A1[0],r[E2][1]-A1[1]);if(V2<S2)S2=V2,y1=E2}let J2=0,s1=1/0;for(let E2=1;E2<r.length;E2++){let V2=r[E2-1],v2=r[E2],H2=v2[0]-V2[0],z2=v2[1]-V2[1],y2=Math.hypot(H2,z2)||1,t2=Math.max(0,Math.min(1,((A1[0]-V2[0])*H2+(A1[1]-V2[1])*z2)/(y2*y2))),K8=Math.hypot(V2[0]+H2*t2-A1[0],V2[1]+z2*t2-A1[1]);if(K8<s1)s1=K8,J2=q1[E2-1]+y2*t2}if(S1(J2)-m(A1[0],A1[1])>1.8)j2(A1,S1(J2)-p,0.55)}}}for(let[W,j]of I.sportsPaint)m1(N,j1(j,1.65),0,W,Z3,0.082);for(let[W,j,g,k]of I.goals){let s=_((W[0]+j[0])/2,(W[1]+j[1])/2)+0.055,N1=(z1,Z1,r=0)=>[z1[0]-g[0]*r,s+Z1,z1[1]-g[1]*r];for(let z1 of[W,j])C1(N,N1(z1,0),N1(z1,k),0.1,Z3),C1(N,N1(z1,k),N1(z1,k*0.77,1.1),0.07,Z3),C1(N,N1(z1,k*0.77,1.1),N1(z1,0,1.5),0.07,Z3);C1(N,N1(W,k),N1(j,k),0.1,Z3),C1(N,N1(W,k*0.77,1.1),N1(j,k*0.77,1.1),0.07,Z3)}let I1=new Map;for(let W of G.values()){if(!I1.has(W.group))I1.set(W.group,[]);I1.get(W.group).push({position:W.p,tint:W.c,surface:W.k,...W.group===N?{across:W.a}:{}})}for(let[W,j]of I1)t.push(W===N?S3(W,Z2,j,{position:3,tint:3,surface:1,across:3}):S3(W,f1,j,{position:3,tint:3,surface:1}));N.traverse((W)=>{if(W.isMesh)W.onBeforeRender=K2});for(let W of t)W.setWide(W1);for(let W of[K,N])W.traverse((j)=>{if(j.isMesh)j.renderOrder=f3});G.clear(),X()}return u}import*as E3 from"three";function i5($,J,X,U,I,Y,H,Q=[]){let M=window.CAMPUS,D=[],_=new E3.Vector3,K=null;function N(b){if(!H||b.button>0)return;K={id:b.currentTarget.dataset.id,x:b.clientX,y:b.clientY,pointer:b.pointerId},H.dispatchEvent(new PointerEvent("pointerdown",b)),b.preventDefault()}addEventListener("pointerup",(b)=>{if(!K||b.pointerId!==K.pointer)return;let{id:B1,x:O1,y:x1}=K;if(K=null,B1&&Math.hypot(b.clientX-O1,b.clientY-x1)<6)setTimeout(()=>I(B1))},!0),addEventListener("pointercancel",()=>{K=null});let B=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function G(b){let B1=J.get(b.id);if(B1){let x1=b.campus==="thu"&&b.point;return new E3.Vector3(x1?x1[0]:B1.origin[0],B1.bounds[4]+1.3,x1?x1[1]:B1.origin[2])}let O1=b.point;if(!O1){let x1=(b.x-M.screenOrigin[0])/2.1213203436,f1=(b.y-M.screenOrigin[1])/1.0606601718;O1=[(x1+f1)/2,(f1-x1)/2]}return new E3.Vector3(O1[0],U.height(...O1)+0.5,O1[1])}let C={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},F=Object.fromEntries(Object.entries(C).filter(([,b])=>b)),q=new Map;for(let b of $.values()){let B1=G(b);if(!Number.isFinite(B1.x)||!Number.isFinite(B1.z))continue;let O1=B.indexOf(b.district);q.set(b.id,{id:b.id,name:b.name,short:F[b.id],district:b.district,pt:B1,rank:X.has(b.id)||b.major?-1:O1<0?6:O1,known:!["未命名","待核","未核名","地图单体"].some((x1)=>b.name.includes(x1)),source:b.source,title:[b.name,...b.aliases||[]].join(" · ")})}let P=new Map,O=new Map,S=(b,B1)=>Math.floor(b/30)+","+Math.floor(B1/30);for(let b of q.values()){let B1=S(b.pt.x,b.pt.z);if(!O.has(B1))O.set(B1,[]);O.get(B1).push(b)}for(let b of q.values()){let B1=Math.floor(b.pt.x/30),O1=Math.floor(b.pt.z/30);for(let x1=-1;x1<=1;x1++)for(let f1=-1;f1<=1;f1++)for(let Z2 of O.get(B1+x1+","+(O1+f1))||[]){if(Z2===b||b.name.length<2||Z2.name.length<2||!(b.name.includes(Z2.name)||Z2.name.includes(b.name)))continue;if((b.pt.x-Z2.pt.x)**2+(b.pt.z-Z2.pt.z)**2>900)continue;if(!P.has(b.id))P.set(b.id,[]);P.get(b.id).push(Z2.id)}}let T=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],z=[...q.values()].sort((b,B1)=>b.rank-B1.rank),L=T.map(([b,B1])=>q.has(b)?{...q.get(b),name:B1||q.get(b).name,priority:!0}:null).filter(Boolean),o=new Set(L.map((b)=>b.id)),x=z.filter((b)=>$.get(b.id)?.major&&!o.has(b.id)),t=420,W1={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},h=[...q.values()].filter((b)=>b.known&&((b.id in C)||(b.district in W1))&&!o.has(b.id)&&b.name.length>=2&&b.name.length<=12).map((b)=>({...b,weight:b.id in C?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(b.name)?0.8:W1[b.district]})),u=U.info.labels.map(([b,B1,O1])=>({pt:new E3.Vector3(b,O1-U.info.datum+0.12,B1),n:O1,name:O1+" m"})),J1=U.info.laser.map(([b,B1,O1,x1,f1,Z2,K2])=>({pt:new E3.Vector3(b,U.height(b,B1)+0.3,B1),name:O1.toFixed(2)+" m · "+x1,title:f1+" · "+Z2+" · "+K2})),v=new Map,Q1=4,G1=[],c=0;function M1(b){let B1=performance.now();if(B1-c<300)return;c=B1;let O1=b.getBoundingClientRect();G1=[];for(let x1 of Q){let f1=x1.getBoundingClientRect();if(f1.width&&f1.height&&!x1.closest("[hidden]"))G1.push([f1.left-O1.left,f1.top-O1.top,f1.right-O1.left,f1.bottom-O1.top])}}function $1(b,B1,O1,x1,f1,Z2){let K2=b-O1/2-Q1,j1=b+O1/2+Q1,f=B1-x1-2,a=B1+2;if(K2<0||j1>f1||f<0)return!1;return!G1.some(([m1,C1,W2,O2])=>K2<W2&&j1>m1&&f<O2&&a>C1)}function H1(b,B1,O1,x1,f1){M1(B1);let{clientWidth:Z2,clientHeight:K2}=B1,j1=f1.density==="major",f=[],a=new Set,m1=new Set,C1=0,W2=Z2<600,O2=Z2<600?12:28,B2=Z2<600?42:55;function D2(i,v1,$2=!1){if(!i)return;if(_.copy(i.pt),f1.flat&&v1==="name")_.y=U.height(_.x,_.z)+0.5;if(_.project(b),_.z<-1||_.z>1||Math.abs(_.x)>1||_.y<-1||!$2&&_.y>1)return;let a1=v1==="minor";if(a1)v1="name";let Y2=a1?W2?10:12:v1==="name"?W2?10.5:13:v1==="zone"?12:6.5,A2=v1==="name"?$2?18:6:16,Q2=(_.x+1)*Z2/2,V=$2?Math.max(40,(1-_.y)*K2/2):(1-_.y)*K2/2,E=(i.name.length*Y2+A2)/2,l=v1==="name"?"marker"+(i.id===x1?" selected":a1?" minor":""):"height-label "+v1,m=l+(innerWidth>730?"|w|":"|n|")+i.name,y=v.get(m),p=y?y[0]/2+Q1:E;if(Q2<p||Q2>Z2-p||V<(y?y[1]+2:23)||V<23||V>K2-8||y&&!$1(Q2,V,y[0],y[1],Z2,K2))return;if(!$2&&j1&&v1==="name"&&(V<Math.min(80,K2*0.16)||V>K2-Math.min(95,K2*0.12)))return;let E1=a1?6:j1?O2:4,P1=a1?26:j1?B2:25;if(!$2&&(a.has(i.name)||P.get(i.id)?.some((i1)=>m1.has(i1))||f.some(([i1,j2,I1])=>Math.abs(i1-Q2)<I1+E+E1&&Math.abs(j2-V)<P1)))return;let V1=D[C1];if(!V1)V1=document.createElement("button"),V1.type="button",V1.onpointerdown=N,V1.onclick=(i1)=>{if((!H||i1.detail===0)&&V1.dataset.id)I(V1.dataset.id)},D.push(V1),Y.append(V1);if(C1++,V1.hidden)V1.hidden=!1;if(V1.className!==l)V1.className=l;if(V1.textContent!==i.name)V1.textContent=i.name;if(!y){let i1=[V1.offsetWidth,V1.offsetHeight];if(i1[0]>0){if(v.set(m,i1),!$1(Q2,V,i1[0],i1[1],Z2,K2)){V1.hidden=!0,C1--;return}}}let U1=i.title||i.name,r1=i.id||"",_1=v1==="name"?0:-1;if(V1.title!==U1)V1.title=U1;if(V1.dataset.id!==r1)V1.dataset.id=r1;if(V1.tabIndex!==_1)V1.tabIndex=_1;if(V1.style.translate=Math.round(Q2)+"px "+Math.round(V)+"px",f.push([Q2,V,E]),v1==="name"){if(a.add(i.name),i.id)m1.add(i.id)}}let X2=f1.density!=="none";if(X2&&f1.zones)for(let i of f1.zones)D2(i,"zone");if(X2){let i=q.get(x1),v1=f1.focusPin?.id===x1?f1.focusPin.pt:null,$2=i&&f1.top?.(x1);D2(i&&v1?{...i,pt:v1}:i&&$2>i.pt.y-1.3?{...i,pt:i.pt.clone().setY($2+1.3)}:i,"name",!0)}if(f1.laser)for(let i of J1)D2(i,"laser");if(f1.contours){for(let i of u)if(i.n%f1.interval===0)D2(i,"contour")}let e1=J.get(x1)?.bounds||$.get(x1)?.bounds,N2=e1?(i)=>i.x>e1[0]-4&&i.x<e1[3]+4&&i.z>e1[2]-4&&i.z<e1[5]+4:()=>!1,K1=z;if(f1.density==="major"){for(let i of x)_.copy(i.pt).project(b),i.distance=_.x**2+_.y**2;K1=[...L,...x.sort((i,v1)=>i.distance-v1.distance)]}let D1=Math.max(4,Math.min(10,Math.round(Z2*K2/60000)+1));if(X2)for(let i of K1){if(f1.density==="major"&&a.size>=D1)break;if(!i.known||i.id===x1||N2(i.pt)||!i.priority&&(O1>680&&i.rank>4||O1>350&&i.rank>7))continue;D2(i,"name")}if(X2&&f1.density==="major"&&O1<t){let i=O1*1.3,v1=f1.center?.x??0,$2=f1.center?.z??0,a1=[];for(let Q2 of h){if(O1>260&&Q2.weight>0.3||Math.abs(Q2.pt.x-v1)>i||Math.abs(Q2.pt.z-$2)>i||m1.has(Q2.id)||Q2.id===x1||N2(Q2.pt))continue;if(_.copy(Q2.pt).project(b),Math.abs(_.x)>0.92||Math.abs(_.y)>0.92)continue;a1.push([Q2.weight+Math.hypot(_.x,_.y*0.8),Q2])}a1.sort((Q2,V)=>Q2[0]-V[0]);let Y2=Z2<600?5:9,A2=0;for(let[,Q2]of a1){if(A2>=Y2)break;let V=C1;if(D2(Q2.short?{...Q2,name:Q2.short}:Q2,"minor"),C1>V)A2++}}for(let i=C1;i<D.length;i++)if(!D[i].hidden)D[i].hidden=!0}return{render:H1,anchor:G}}import{Controls as O6,MOUSE as F3,Quaternion as s5,Spherical as r5,TOUCH as P3,Vector2 as p8,Vector3 as s8,Plane as A6,Ray as E6,MathUtils as P6}from"three";var a5={type:"change"},O0={type:"start"},e5={type:"end"},m3=new E6,t5=new A6,F6=Math.cos(70*P6.DEG2RAD),B8=new s8,T8=2*Math.PI,r2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},_0=0.000001;class A0 extends O6{constructor($,J=null){super($,J);if(this.state=r2.NONE,this.enabled=!0,this.target=new s8,this.cursor=new s8,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:F3.ROTATE,MIDDLE:F3.DOLLY,RIGHT:F3.PAN},this.touches={ONE:P3.ROTATE,TWO:P3.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new s8,this._lastQuaternion=new s5,this._lastTargetPosition=new s8,this._quat=new s5().setFromUnitVectors($.up,new s8(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new r5,this._sphericalDelta=new r5,this._scale=1,this._panOffset=new s8,this._rotateStart=new p8,this._rotateEnd=new p8,this._rotateDelta=new p8,this._panStart=new p8,this._panEnd=new p8,this._panDelta=new p8,this._dollyStart=new p8,this._dollyEnd=new p8,this._dollyDelta=new p8,this._dollyDirection=new s8,this._mouse=new p8,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=C6.bind(this),this._onPointerDown=L6.bind(this),this._onPointerUp=q6.bind(this),this._onContextMenu=w6.bind(this),this._onMouseWheel=S6.bind(this),this._onKeyDown=j6.bind(this),this._onTouchStart=z6.bind(this),this._onTouchMove=k6.bind(this),this._onMouseDown=T6.bind(this),this._onMouseMove=R6.bind(this),this._interceptControlDown=g6.bind(this),this._interceptControlUp=v6.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(a5),this.update(),this.state=r2.NONE}update($=null){let J=this.object.position;if(B8.copy(J).sub(this.target),B8.applyQuaternion(this._quat),this._spherical.setFromVector3(B8),this.autoRotate&&this.state===r2.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let X=this.minAzimuthAngle,U=this.maxAzimuthAngle;if(isFinite(X)&&isFinite(U)){if(X<-Math.PI)X+=T8;else if(X>Math.PI)X-=T8;if(U<-Math.PI)U+=T8;else if(U>Math.PI)U-=T8;if(X<=U)this._spherical.theta=Math.max(X,Math.min(U,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(X+U)/2?Math.max(X,this._spherical.theta):Math.min(U,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let I=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let Y=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),I=Y!=this._spherical.radius}if(B8.setFromSpherical(this._spherical),B8.applyQuaternion(this._quatInverse),J.copy(this.target).add(B8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let Y=null;if(this.object.isPerspectiveCamera){let H=B8.length();Y=this._clampDistance(H*this._scale);let Q=H-Y;this.object.position.addScaledVector(this._dollyDirection,Q),this.object.updateMatrixWorld(),I=!!Q}else if(this.object.isOrthographicCamera){let H=new s8(this._mouse.x,this._mouse.y,0);H.unproject(this.object);let Q=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),I=Q!==this.object.zoom;let M=new s8(this._mouse.x,this._mouse.y,0);M.unproject(this.object),this.object.position.sub(M).add(H),this.object.updateMatrixWorld(),Y=B8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(Y!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(Y).add(this.object.position);else if(m3.origin.copy(this.object.position),m3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(m3.direction))<F6)this.object.lookAt(this.target);else t5.setFromNormalAndCoplanarPoint(this.object.up,this.target),m3.intersectPlane(t5,this.target)}else if(this.object.isOrthographicCamera){let Y=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),Y!==this.object.zoom)this.object.updateProjectionMatrix(),I=!0}if(this._scale=1,this._performCursorZoom=!1,I||this._lastPosition.distanceToSquared(this.object.position)>_0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>_0||this._lastTargetPosition.distanceToSquared(this.target)>_0)return this.dispatchEvent(a5),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return T8/60*this.autoRotateSpeed*$;else return T8/60/60*this.autoRotateSpeed}_getZoomScale($){let J=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*J)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,J){B8.setFromMatrixColumn(J,0),B8.multiplyScalar(-$),this._panOffset.add(B8)}_panUp($,J){if(this.screenSpacePanning===!0)B8.setFromMatrixColumn(J,1);else B8.setFromMatrixColumn(J,0),B8.crossVectors(this.object.up,B8);B8.multiplyScalar($),this._panOffset.add(B8)}_pan($,J){let X=this.domElement;if(this.object.isPerspectiveCamera){let U=this.object.position;B8.copy(U).sub(this.target);let I=B8.length();I*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*I/X.clientHeight,this.object.matrix),this._panUp(2*J*I/X.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/X.clientWidth,this.object.matrix),this._panUp(J*(this.object.top-this.object.bottom)/this.object.zoom/X.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,J){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let X=this.domElement.getBoundingClientRect(),U=$-X.left,I=J-X.top,Y=X.width,H=X.height;this._mouse.x=U/Y*2-1,this._mouse.y=-(I/H)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(T8*this._rotateDelta.x/J.clientHeight),this._rotateUp(T8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let J=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(T8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);J=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-T8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);J=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(T8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);J=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-T8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);J=!0;break}if(J)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),U=0.5*($.pageY+J.y);this._rotateStart.set(X,U)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),U=0.5*($.pageY+J.y);this._panStart.set(X,U)}}_handleTouchStartDolly($){let J=this._getSecondPointerPosition($),X=$.pageX-J.x,U=$.pageY-J.y,I=Math.sqrt(X*X+U*U);this._dollyStart.set(0,I)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let X=this._getSecondPointerPosition($),U=0.5*($.pageX+X.x),I=0.5*($.pageY+X.y);this._rotateEnd.set(U,I)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(T8*this._rotateDelta.x/J.clientHeight),this._rotateUp(T8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),U=0.5*($.pageY+J.y);this._panEnd.set(X,U)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let J=this._getSecondPointerPosition($),X=$.pageX-J.x,U=$.pageY-J.y,I=Math.sqrt(X*X+U*U);this._dollyEnd.set(0,I),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let Y=($.pageX+J.x)*0.5,H=($.pageY+J.y)*0.5;this._updateZoomParameters(Y,H)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId){this._pointers.splice(J,1);return}}_isTrackingPointer($){for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId)return!0;return!1}_trackPointer($){let J=this._pointerPositions[$.pointerId];if(J===void 0)J=new p8,this._pointerPositions[$.pointerId]=J;J.set($.pageX,$.pageY)}_getSecondPointerPosition($){let J=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[J]}_customWheelEvent($){let J=$.deltaMode,X={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(J){case 1:X.deltaY*=16;break;case 2:X.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)X.deltaY*=10;return X}}function L6($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function C6($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function q6($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(e5),this.state=r2.NONE;break;case 1:let J=this._pointers[0],X=this._pointerPositions[J];this._onTouchStart({pointerId:J,pageX:X.x,pageY:X.y});break}}function T6($){let J;switch($.button){case 0:J=this.mouseButtons.LEFT;break;case 1:J=this.mouseButtons.MIDDLE;break;case 2:J=this.mouseButtons.RIGHT;break;default:J=-1}switch(J){case F3.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=r2.DOLLY;break;case F3.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=r2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=r2.ROTATE}break;case F3.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=r2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=r2.PAN}break;default:this.state=r2.NONE}if(this.state!==r2.NONE)this.dispatchEvent(O0)}function R6($){switch(this.state){case r2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case r2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case r2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function S6($){if(this.enabled===!1||this.enableZoom===!1||this.state!==r2.NONE)return;$.preventDefault(),this.dispatchEvent(O0),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(e5)}function j6($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function z6($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case P3.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=r2.TOUCH_ROTATE;break;case P3.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=r2.TOUCH_PAN;break;default:this.state=r2.NONE}break;case 2:switch(this.touches.TWO){case P3.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=r2.TOUCH_DOLLY_PAN;break;case P3.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=r2.TOUCH_DOLLY_ROTATE;break;default:this.state=r2.NONE}break;default:this.state=r2.NONE}if(this.state!==r2.NONE)this.dispatchEvent(O0)}function k6($){switch(this._trackPointer($),this.state){case r2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case r2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case r2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case r2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=r2.NONE}}function w6($){if(this.enabled===!1)return;$.preventDefault()}function g6($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function v6($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as T1 from"three";import*as I8 from"three";function $7($,J,X,U,I){let Y=!1,H=null,Q=0,M=new I8.Box3;for(let D of J.models)if(D.signs)M.expandByPoint(new I8.Vector3(...D.bounds.slice(0,3))),M.expandByPoint(new I8.Vector3(...D.bounds.slice(3)));return function(_){let K=J.signTexture;if(!K||H||Y||Date.now()<Q||!_.intersectsBox(M))return;Y=!0,W8(X+K.file+"?v="+J.geometryRevision,{priority:"low"}).then((N)=>{N.anisotropy=8;let B=[],G=[],C=[];for(let P of J.models){let O=P.signs;if(!O)continue;for(let S=0;S<O.length;S+=5){for(let T=0;T<3;T++)B.push(P.origin[T]+O[S+T]/64);G.push(O[S+3]/(16*K.size[0]),O[S+4]/(16*K.size[1]))}}for(let P=0;P<B.length/9;P++){let O=($1)=>B.slice(P*9+$1*3,P*9+$1*3+3),S=($1)=>G.slice(P*6+$1*2,P*6+$1*2+2),[T,z,L]=[O(0),O(1),O(2)],[o,x,t]=[S(0),S(1),S(2)],W1=[0,1,2].map(($1)=>z[$1]-T[$1]),h=[0,1,2].map(($1)=>L[$1]-T[$1]),u=[x[0]-o[0],x[1]-o[1]],J1=[t[0]-o[0],t[1]-o[1]],v=u[0]*J1[1]-u[1]*J1[0]||0.000000000001,Q1=[0,1,2].map(($1)=>(W1[$1]*J1[1]-h[$1]*u[1])/v),G1=[0,1,2].map(($1)=>(h[$1]*u[0]-W1[$1]*J1[0])/v),c=[-(Q1[1]*G1[2]-Q1[2]*G1[1]),-(Q1[2]*G1[0]-Q1[0]*G1[2]),-(Q1[0]*G1[1]-Q1[1]*G1[0])],M1=Math.hypot(...c)||1;for(let $1=0;$1<3;$1++)C.push(c[0]/M1,c[1]/M1,c[2]/M1)}let F=new I8.BufferGeometry;F.setAttribute("position",new I8.Float32BufferAttribute(B,3)),F.setAttribute("uv",new I8.Float32BufferAttribute(G,2)),F.setAttribute("facing",new I8.Float32BufferAttribute(C,3));let q=new I8.ShaderMaterial({uniforms:{...U,lettering:{value:N}},side:I8.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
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
        `});H=new I8.Mesh(F,q),o8(H,()=>{$.add(H),I()})},()=>{Y=!1,Q=Date.now()+5000})}}function J7($,J,X,U,I){let Y=null,H=null,Q=null,M,D=[],_=new Map;function K(G){for(let C of G)U(C)}function N(){clearTimeout(M),Q?.terminate(),Q=null,K(D),D=[]}function B(G){if(G!==null&&Date.now()<(_.get(G)||0))G=null;if(G===H)return;if(N(),H=G,Y)K(Y.meshes),Y=null;if(G===null)return;M=setTimeout(()=>{let C=$[G],F=C.parts,q=0;Q=new Worker("orbit-worker.js");let P=()=>{_.set(G,Date.now()+30000),N(),H=null,I()};function O(){let[S,T]=F[q];Q.postMessage({key:G,url:"art/3d/parts/"+C.file+"-"+S+".bin.gz"+J,roofs:!0,groups:[[{index:G,origin:C.origin,offset:0,count:T,retint:C.retint}]]})}Q.onerror=P,Q.onmessage=({data:S})=>{if(S.error){P();return}if(S.batch){let T=X(S.batch);T.visible=!1,D.push(T)}if(S.done&&++q===F.length){Y={index:G,meshes:D},D=[],Q.terminate(),Q=null;for(let T of Y.meshes)T.visible=!0;I()}else if(S.done)O()},O()},180)}return{update:B,showing:(G)=>Y?.index===G,requested:()=>H,meshes:()=>Y?.meshes||[]}}import*as x8 from"three";var Z7={},E0=6,K7=14;function c3(){return 0}function P0($){let J=(X)=>{let U=c3(X)>0;if(U==="FACADES"in $.defines)return;if(U)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};J(Q8.tier),N8(J)}function x6($,J){let X=Z7[J.includes("tsinghua")?"thu":"pku"]||{},U=new Float32Array($.length*E0*4);for(let[Y,H]of $.entries()){let Q=X[H.id];if(!Q)continue;let M=Y*E0*4,D=Q.ent||[],_=D[0]||[0,0,-1,0],K=D[1]||[0,0,-1,0];U.set([H.bounds[1],Q.fh,Q.g,Q.st],M),U.set([Q.wall[0]/255,Q.wall[1]/255,Q.wall[2]/255,Q.sty+16*(Q.flat||0)],M+4),U.set([Q.w[0],Q.w[1],Q.w[2],Q.w[3]],M+8),U.set([Q.frame[0]/255,Q.frame[1]/255,Q.frame[2]/255,Q.px],M+12),U.set([Q.pz,_[0],_[1],_[2]*8+_[3]],M+16);let N=Q.base?(Q.base[0]>>3<<10|Q.base[1]>>3<<5|Q.base[2]>>3)*4+(Q.bs||1):0;U.set([K[0],K[1],K[2]*8+K[3],N],M+20)}let I=new x8.DataTexture(U,E0,$.length,x8.RGBAFormat,x8.FloatType);return I.needsUpdate=!0,I}function X7($,J){let X={facadeTex:{value:x6($,J)},facadeLevel:{value:c3(Q8.tier)}};return N8((U)=>{X.facadeLevel.value=c3(U)}),X}var Y7=`
flat varying float fOwner;
void facadeFetch(float owner,float count){fOwner=owner;}`,Q7=`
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
  if(facadeLevel<.5 || abs(n.y)>.5 || sw==${K7}.)return f;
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
}`;function H7($,J,X){let I=(Z7[X.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!I||!I.ent||c3(Q8.tier)===0)return null;let Y=[],H=[],Q=[0.8,0.79,0.76],M=[0.7,0.69,0.66];function D(K,N,B,G,C,F,q){let P=[[K,N,B],[G,N,B],[G,C,B],[K,C,B],[K,N,F],[G,N,F],[G,C,F],[K,C,F]],O=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[S,T,z,L]of O)for(let o of[S,T,z,S,z,L])Y.push(...P[o]),H.push(q[0]*255,q[1]*255,q[2]*255,K7)}for(let[K,N,B,G]of I.ent){let L=function(o,x,t,W1,h,u,J1){let v=[K+q*o+C*t,K+q*x+C*t,K+q*x+C*W1,K+q*o+C*W1],Q1=[N+P*o+F*t,N+P*x+F*t,N+P*x+F*W1,N+P*o+F*W1];D(Math.min(...v),h,Math.min(...Q1),Math.max(...v),u,Math.max(...Q1),J1)},C=B===0?1:B===1?-1:0,F=B===3?1:B===4?-1:0,q=F,P=-C,O=$.bounds[1],S=G/2+0.7,T=G>3?2.2:1.6,z=Math.min(I.g-0.25,3.05);if(L(-S,S,-0.4,T,O+z-0.22,O+z,Q),G>3)L(-S+0.15,-S+0.4,T-0.35,T-0.1,O,O+z-0.22,M),L(S-0.4,S-0.15,T-0.35,T-0.1,O,O+z-0.22,M);for(let o=0;o<3;o++)L(-S+0.2-o*0.12,S-0.2+o*0.12,-0.3,0.5+(o+1)*0.32,O-0.02,O+0.38-o*0.12,M)}let _=new x8.BufferGeometry;return _.setAttribute("position",new x8.BufferAttribute(new Float32Array(Y),3)),_.setAttribute("tint",new x8.BufferAttribute(new Uint8Array(H),4,!0)),_.setAttribute("owner",new x8.BufferAttribute(new Uint16Array(Y.length/3).fill(J),1)),_.computeBoundingSphere(),_.computeBoundingBox(),_}import*as b8 from"three";function V7($,J){let X=1/0,U=1/0,I=1/0,Y=-1/0,H=-1/0,Q=-1/0;for(let M=0;M<J.length;M+=3){let D=J[M],_=J[M+1],K=J[M+2];if(D<X)X=D;if(D>Y)Y=D;if(_<U)U=_;if(_>H)H=_;if(K<I)I=K;if(K>Q)Q=K}if(!(X<=Y)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new b8.Box3(new b8.Vector3(X,U,I),new b8.Vector3(Y,H,Q)),$.boundingSphere=new b8.Sphere(new b8.Vector3((X+Y)/2,(U+H)/2,(I+Q)/2),Math.hypot(Y-X,H-U,Q-I)/2)}function W7($){let J=1/0,X=1/0,U=1/0,I=-1/0,Y=-1/0,H=-1/0;for(let Q=0;Q<$.length;Q+=3){let M=$[Q],D=$[Q+1],_=$[Q+2];if(M<J)J=M;if(M>I)I=M;if(D<X)X=D;if(D>Y)Y=D;if(_<U)U=_;if(_>H)H=_}return J<=I?new b8.Box3(new b8.Vector3(J,X,U),new b8.Vector3(I,Y,H)):new b8.Box3}import*as t1 from"three";var b6=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],f6=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],y6=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],u6=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class F0 extends Error{}var k3=null;function h6(){if(k3)return k3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};k3=class{constructor(X){this.real=X,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let J=k3.prototype;for(let X of y6)if(X in $)J[X]=function(...U){this.ops.push(1,X,U)};for(let X of b6)if(X in $)J[X]=function(...U){if(this.ops.push(1,X,U),this.mirror[X](...U),X==="save")this.stack.push({...this.state});else if(X==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let X of f6)if(X in $)J[X]=function(...U){return this.real[X](...U)};for(let X of u6)if(X in $)Object.defineProperty(J,X,{get(){return X in this.state?this.state[X]:this.real[X]},set(U){this.state[X]=U,this.ops.push(0,X,U)}});for(let X of Object.getOwnPropertyNames($))if(!(X in J)&&typeof Object.getOwnPropertyDescriptor($,X).value==="function")J[X]=()=>{throw new F0(X)};return k3}var d3=null;function B7($,J,X){let U=h6();if(!d3){let Y=document.createElement("canvas");Y.width=Y.height=1,d3=Y.getContext("2d")}d3.setTransform($.getTransform());let I=new U($);I.mirror=d3;try{J(I,...X)}catch(Y){if(Y instanceof F0)return null;throw Y}return I.ops}function N7($,J,X,U){let I=X;while(I<J.length){let Y=Math.min(J.length,I+1536);for(;I<Y;I+=3)if(J[I]===0)$[J[I+1]]=J[I+2];else $[J[I+1]](...J[I+2]);if(performance.now()>=U)break}return I}function M7($,J,X){$.updateMatrixWorld(!0);let U=new Map;$.traverse((Y)=>{if(Y.isMesh&&Y.geometry?.attributes.position)U.set(Y.geometry,(U.get(Y.geometry)||0)+1)});let I=0;return $.traverse((Y)=>{if(!Y.isMesh||Y.isInstancedMesh||!Y.geometry?.attributes.position)return;let H=Y.matrixWorld.elements,Q=Y.geometry.attributes.position;if(Math.abs(H[1])>0.000001||Math.abs(H[9])>0.000001||Math.abs(H[4])>0.000001||Math.abs(H[6])>0.000001||!(H[5]>0))return;let M=Q,D=!1;for(let _=0;_<Q.count;_++){let K=Q.getX(_),N=Q.getY(_),B=Q.getZ(_),G=H[1]*K+H[5]*N+H[9]*B+H[13];if(G>X+0.12)continue;let C=H[0]*K+H[4]*N+H[8]*B+H[12],F=H[2]*K+H[6]*N+H[10]*B+H[14],q=J(C,F);if(!(G-q>0.1))continue;if(!D){if(U.get(Y.geometry)>1)Y.geometry=Y.geometry.clone(),U.set(Y.geometry,1);M=Y.geometry.attributes.position,D=!0}M.setY(_,N+(q-0.05-G)/H[5]),I++}if(D)M.needsUpdate=!0,Y.geometry.computeBoundingBox(),Y.geometry.computeBoundingSphere()}),I}var e8=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62,phone:{extent:50,low:0.3}},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-5w99ta4d.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-sjvj8zqr.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:0.04,phone:{extent:124}},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-ap8tc0qn.js")},{id:"pku-wusi",view:{azimuth:40,tilt:30,extent:135,look:[264.4,632.3],phone:{azimuth:0,tilt:40,extent:215,low:0,look:[262,630]}},campus:"pku",replaces:[],place:"relation/20442151",at:[264.4,632.3],radius:60},{id:"pku-weiming-lake",view:{azimuth:-111,tilt:28,extent:220},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0,extent:36,low:0.32,phone:{extent:36,low:0.08}},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-0ne22syy.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-r2n32y2y.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:118,tilt:21,extent:44,low:0.18,look:[454.3,136],phone:{azimuth:118,extent:38,low:0.35,look:[454.3,127]}},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-ccd06r02.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-esazc7g1.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-33p516fw.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-sw928b4q.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-nb5yfq1g.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-shrh1ngn.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-5100yp8q.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-4xe15d7y.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-xd71c4f7.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-mr6zybkt.js")},{id:"pku-sanjiaodi",view:{azimuth:-30,extent:32,phone:{extent:36,low:0.32}},campus:"pku",replaces:[],place:"way/1100981978",at:[30.2,444.6],radius:16,load:()=>import("./sanjiaodi-x67q33s5.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-g4r7aeyq.js")},{id:"pku-jingyuan-lawn",view:{azimuth:40,tilt:34,extent:135,phone:{azimuth:70,tilt:36,extent:150,low:0,look:[-200,180]}},campus:"pku",replaces:[],place:"way/226703004",at:[-163.6,176],radius:60},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-3cqtz9x9.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-3cqtz9x9.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-3cqtz9x9.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-3cqtz9x9.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-3cqtz9x9.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-3cqtz9x9.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-100,tilt:14,low:0.05,phone:{azimuth:-90,tilt:20,extent:80,low:0.3,roof:0},extent:46,front:[228,178],wall:22.5,roof:0.25},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-q3nr3aag.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-rsj62e5v.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-21hwgsy9.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-4dbdk2yz.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-wsxj74d8.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-4g5x4d6q.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-4g5x4d6q.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-4g5x4d6q.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-4g5x4d6q.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-1v8ss1sw.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-1v8ss1sw.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-8n7xwh2g.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-742w9a92.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-akrbnr7d.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-zbmrae5k.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-4sa20pen.js")},{id:"pku-nongyuan",view:{azimuth:135,tilt:16,extent:30,low:0.3,front:[212,457],phone:{tilt:22,extent:75,low:0.35}},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-dxnfnex5.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-z8ttb16a.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-nzqdshvn.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-phakz6qr.js")},{id:"pku-dorms28",view:{azimuth:90,tilt:16,extent:50,low:0.3,phone:{azimuth:65,tilt:24,extent:66,low:0.28,look:[19.7,542.4]}},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-7q55q433.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-w92bs36z.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-2fcw5v5g.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-mfmj52x6.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-vtbmvw89.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-p7qfp3k3.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-p7qfp3k3.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-p7qfp3k3.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-canteen",view:{azimuth:90,tilt:18,extent:30,low:0.3,front:[29.2,310.5],phone:{tilt:24,extent:80,low:0.35}},campus:"pku",replaces:[],at:[11.6,307.2],radius:24,clip:{model:"way/446944417",boxes:[[26.7,0,304.8,31,9,317]]},load:()=>import("./yannan-canteen-0z4m12pk.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-82gqcgyv.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-82gqcgyv.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-82gqcgyv.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-82gqcgyv.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-82gqcgyv.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-82gqcgyv.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-jvfh7qpv.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-jvfh7qpv.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-jvfh7qpv.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-jvfh7qpv.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-guanghua",view:{azimuth:50,tilt:28,extent:45,low:0.3,front:[281.5,-306.3],look:[288,-311],phone:{extent:100,low:0.1,look:[276,-314]}},campus:"pku",replaces:["way/240825567"],at:[300,-300],radius:60,load:()=>import("./guanghua-5tf33h6s.js")},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-j6gxftr1.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0,look:[1218.5,-866.3],extent:24,low:0,phone:{look:[1218.5,-866.3]}},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-yefmrmg2.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-98qnxs6j.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997],phone:{extent:140,low:0.32}},campus:"thu",replaces:["way/83805067","way/1337329588"],load:()=>import("./xuetang-8n998qgh.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-w45c512e.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-n99tvc71.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-bym5z0kc.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90,phone:{extent:60,low:0.2}},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-sdvd2nmx.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-svcmcwbt.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-hgak1dzc.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-6e0m8fam.js")},{id:"thu-old-library",view:{azimuth:-35,tilt:14,extent:60,low:0.3,front:[1280,-1274],phone:{tilt:20,extent:80,low:0.25}},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-2zy1d0qc.js")},{id:"thu-new-xuetang",view:{azimuth:-90,tilt:14,extent:64,low:0.35,front:[1613.5,-926],wall:17,roof:0.3,near:45,phone:{azimuth:-65,tilt:26,extent:160,low:0.12,roof:0}},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-1mz4hzmb.js")},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-am09s0tp.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-sk4h9s71.js")},{id:"thu-zijing",view:{azimuth:20,phone:{azimuth:15,tilt:28,extent:140,low:0.35,look:[1515.6,-1935.8]}},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-a3fd44pm.js")},{id:"thu-guanchou",view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:0.25,phone:{azimuth:45,extent:58,low:0.2}},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-dj0ctaqd.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-mmh4e8wr.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-1bdrhvv1.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-4pb5pgz8.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-ab953t2h.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-sfdeyx5e.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-mng4mwge.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-p9y47332.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-62xdhpxr.js")},{id:"thu-qingfenyuan",view:{azimuth:-90,tilt:25,extent:36,low:0.08,front:[1518.6,-1410],wall:15.4,roof:0.25,phone:{extent:85,low:0.25,roof:0}},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-432fc6wr.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-ayk55324.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-ayk55324.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-ayk55324.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:-40,tilt:22,extent:75,low:0.3,front:[1650.8,-1015.4],phone:{tilt:26,extent:120,low:0.35}},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-vd2412bx.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-1nztjr9d.js")},{id:"thu-zijing-field",view:{azimuth:15,tilt:28,extent:150,look:[1640,-1880],phone:{tilt:26,extent:150,low:0.3,look:[1640,-1940]}},campus:"thu",replaces:[],place:"way/32954864",at:[1651.4,-1851.1],radius:60},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-nf5eqz7h.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-1xskm1jg.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-bwhqmrg9.js")},{id:"thu-lingling-pavilion",view:{azimuth:0},campus:"thu",replaces:["way/1070554929"],load:()=>import("./lingling-pavilion-b42dc99q.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-xe9xdtmf.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-xe9xdtmf.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-b3qsfga3.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-j7f38b05.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-5ypmp74j.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-8bberr6b.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-1m2ds7z8.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:0.36,phone:{extent:60,low:0.3}},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-z5r8cq24.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-aerknzxz.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-ebmh0y0d.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-kzpp457j.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-hrsvmgrr.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-x7zrema5.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-xf06twwk.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-f7a85pt1.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-ntsjmazy.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-3n96k9gf.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-p6cabagf.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-3jndq8kj.js")}],L0=[8000,20000,40000],G7=[[453.4,134.8,7]];function q0($){let J=e8.find((X)=>X.view&&(X.replaces.includes($)||X.place===$||X.clip?.model===$));return J?{tilt:25,...J.view}:null}function U7($={}){let J={...k1,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new t1.Vector3(...I7($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},landmarkFade:$.fade||{value:new t1.Vector2(0,1)},flood:{value:new t1.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)},groundLevel:{value:$.ground??-1e4},planSide:{value:$.planSide??0},fineTo:{value:new t1.Vector4(...$.fine?.to||[1,1,1],$.fine?.width||0.1)}},X={};if($.fine)X.FINE=1;if($.flat)X.FLAT=1;if($.batch)X.BATCH=1;if($.vine)X.VINE=1;if($.lawn)X.LAWN=1;if($.roofTiles)X.ROOF_TILES=1;return new t1.ShaderMaterial({uniforms:J,vertexColors:!0,side:$.side??t1.FrontSide,defines:X,vertexShader:`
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
      }`})}var C0=new WeakMap;function D7($){if(C0.has($))return C0.get($);let J=$.image,X=Math.max(8,Math.min(256,J?.width||0,J?.height||0)),U=()=>[1,1,1,1];try{let I=document.createElement("canvas");I.width=I.height=X;let Y=I.getContext("2d",{willReadFrequently:!0});Y.drawImage(J,0,0,X,X);let H=Y.getImageData(0,0,X,X).data,Q=new Float64Array((X+1)*(X+1)*4);for(let _=0;_<X;_++)for(let K=0;K<X;K++)for(let N=0;N<4;N++){let B=((_+1)*(X+1)+K+1)*4+N;Q[B]=H[(_*X+K)*4+N]/255+Q[B-4]+Q[B-(X+1)*4]-Q[B-(X+1)*4-4]}let M=(_,K,N,B,G)=>{let C=(N-_)*(B-K);for(let F=0;F<4;F++)G[F]+=Q[(B*(X+1)+N)*4+F]-Q[(K*(X+1)+N)*4+F]-Q[(B*(X+1)+_)*4+F]+Q[(K*(X+1)+_)*4+F];return C},D=(_,K)=>{if(K-_>=1)return[[0,X]];let N=_-Math.floor(_),B=N+(K-_),G=Math.floor(N*X),C=Math.max(G+1,Math.ceil(B*X));return C<=X?[[G,C]]:[[G,X],[0,C-X]]};U=(_,K,N,B)=>{let G=[0,0,0,0],C=0;if($.flipY){let F=1-B;B=1-K,K=F}for(let[F,q]of D(_,N))for(let[P,O]of D(K,B))C+=M(F,P,q,O,G);return G.map((F)=>F/Math.max(1,C))}}catch{}return C0.set($,U),U}function p6($,J){let X=[],U=[],I=[],Y=[];$.updateMatrixWorld(!0);let H=new t1.Vector3;return $.traverse((Q)=>{if(!Q.isMesh)return;let M=Q.geometry.index?Q.geometry.toNonIndexed():Q.geometry,D=Q.material.uniforms||{},_=M.attributes.position,K=M.attributes.color,N=M.attributes.uv,B=D.hasMap?.value>0.5?D.map.value:null,G=B?D7(B):null,C=D.tintColor?.value||{x:1,y:1,z:1},F=D.glow?.value||0,q=D.flood?.value;for(let P=0;P+2<_.count;P+=3){let O=[1,1,1,1];if(G&&N){let S=[N.getX(P),N.getX(P+1),N.getX(P+2)],T=[N.getY(P),N.getY(P+1),N.getY(P+2)];O=G(Math.min(...S),Math.min(...T),Math.max(...S)+0.0001,Math.max(...T)+0.0001)}for(let S=P;S<P+3;S++){H.fromBufferAttribute(_,S).applyMatrix4(Q.matrixWorld),X.push(H.x,H.y,H.z);let T=K?K.getX(S):1,z=K?K.getY(S):1,L=K?K.getZ(S):1;U.push(T*C.x*O[0],z*C.y*O[1],L*C.z*O[2]);let o=q?.x>0?q.x*Math.exp(-Math.max(0,H.y-q.y)/q.z)*(0.3*T*C.x*O[0]+0.59*z*C.y*O[1]+0.11*L*C.z*O[2])*1.1:0;I.push(F*(1-O[3])+o),Y.push(J)}}}),{pos:X,col:U,glow:I,slots:Y}}function I7($){let J=typeof $==="string"?parseInt($.slice(1),16):$;return[(J>>16&255)/255,(J>>8&255)/255,(J&255)/255]}function m6($,J){let X=[],U=0;for(let K of $){let N=K.geometry;if(N.index)N=N.toNonIndexed();if(K.matrix)N=N.clone().applyMatrix4(K.matrix);if(!N.attributes.normal)N.computeVertexNormals();let B=N.attributes.position.array,G=N.attributes.normal.array,C=N.attributes.uv?.array,F=B.length/3;if(K.uv){let[q,P,O,S]=K.uv,T=new Float32Array(F*2);for(let z=0;z<F;z++){let L=C?Math.min(1,Math.max(0,C[2*z])):0.5,o=C?Math.min(1,Math.max(0,C[2*z+1])):0.5;T[2*z]=q+L*O,T[2*z+1]=P+(1-o)*S}C=T}X.push({part:K,p:B,n:G,uv:C,count:F}),U+=F}let I=new Float32Array(U*3),Y=new Float32Array(U*3),H=new Float32Array(U*3),Q=new Float32Array(U*2),M=0;for(let{part:K,p:N,n:B,uv:G,count:C}of X){if(I.set(N,M*3),Y.set(B.length===N.length?B:B.subarray(0,N.length),M*3),K.colors)H.set(K.colors.length>C*3?K.colors.slice(0,C*3):K.colors,M*3);else{let[F,q,P]=I7(K.color??16777215);for(let O=M*3,S=(M+C)*3;O<S;O+=3)H[O]=F,H[O+1]=q,H[O+2]=P}if(G)Q.set(G.length>C*2?G.subarray(0,C*2):G,M*2);M+=C}let D=new t1.BufferGeometry;D.setAttribute("position",new t1.BufferAttribute(I,3)),D.setAttribute("normal",new t1.BufferAttribute(Y,3)),D.setAttribute("color",new t1.BufferAttribute(H,3)),D.setAttribute("uv",new t1.BufferAttribute(Q,2)),D.computeBoundingSphere(),D.computeBoundingBox();let _=new t1.Mesh(D,J);return _.layers.enable(2),_}function c6($){let J=0;return $.traverse((X)=>{if(X.isMesh){let U=X.geometry;J+=(U.index?U.index.count:U.attributes.position.count)/3}}),J}function m8($){$.traverse((J)=>{if(J.geometry)J.geometry.dispose();let X=Array.isArray(J.material)?J.material:J.material?[J.material]:[];for(let U of X){for(let I of Object.keys(U.uniforms||{}))if(I==="map"&&U.uniforms.map.value)U.uniforms.map.value.dispose();U.dispose()}})}function _7($,J,X,U,I=()=>{}){let Y=0,H=120,Q=()=>{if(!Y)Y=setTimeout(()=>{Y=0,I()},H)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},motion(){},pick(){},top(){return null},dispose(){}};let M=new t1.Group;M.name="landmarks",$.add(M);let D=new t1.Frustum,_=new t1.Matrix4,K=[];for(let V of e8){if(!V.load)continue;let E=J.find((P1)=>P1.campus===V.campus);if(!E)continue;let l=V.replaces.map((P1)=>E.models.find((V1)=>V1.id===P1)).filter(Boolean);if(V.replaces.length&&!l.length)continue;let m=V.clip&&E.models.find((P1)=>P1.id===V.clip.model);if(V.clip&&!m)continue;if(m&&!l.length)l.push(m);let y=new t1.Box3;if(l.length&&!V.at)for(let P1 of l)y.expandByPoint(new t1.Vector3(...P1.bounds.slice(0,3))),y.expandByPoint(new t1.Vector3(...P1.bounds.slice(3)));else{let[P1,V1]=V.at,U1=X(P1,V1),r1=V.radius;y.set(new t1.Vector3(P1-r1,U1-1,V1-r1),new t1.Vector3(P1+r1,U1+r1*1.5,V1+r1))}let p=l[0],E1=p?{origin:p.origin,bounds:p.bounds,ground:p.bounds[1],center:{x:(p.bounds[0]+p.bounds[3])/2,z:(p.bounds[2]+p.bounds[5])/2},size:{x:p.bounds[3]-p.bounds[0],y:p.bounds[4]-p.bounds[1],z:p.bounds[5]-p.bounds[2]}}:{origin:[V.at[0],X(...V.at),V.at[1]],bounds:y.min.toArray().concat(y.max.toArray()),ground:X(...V.at),center:{x:V.at[0],z:V.at[1]},size:{x:V.radius*2,y:V.radius*1.5,z:V.radius*2}};K.push({spec:V,region:E,anchor:E1,box:y,size:y.getSize(new t1.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:K.length,baked:null})}let N=Math.max(1,K.length),B=new Uint8Array(N).fill(255),G=new t1.DataTexture(B,N,1,t1.RedFormat,t1.UnsignedByteType);G.needsUpdate=!0;let C=U7({batch:!0,flat:!0,side:t1.DoubleSide,snow:0.8,wet:0.4,hidden:G,hiddenCount:N}),F=new Map,q=!1;function P(V,E){return O(V,E?1:0)}function O(V,E){return T(V,E>=1?255:Math.round(Math.max(0,E)*127))}function S(V,E){return T(V,E<=0?255:E>=1?0:128+Math.round(E*126))}function T(V,E){if(B[V.slot]===E)return!1;return B[V.slot]=E,G.needsUpdate=!0,!0}function z(){for(let V of K)if(V.target==="far"&&V.shown!=="far"&&(V.shown!==null||!V.hidden)&&t(V))v(V,"far")}let L=260,o=new Set,x=0,t=(V)=>{let E=F.get(V.spec.campus);return Boolean(V.baked&&E?.mesh&&!E.dirty&&E.mesh.parent)};function W1(V){let E=o.delete(V);V.fade=null;let l=V.built.get("prev");if(l&&V.shown!=="prev")V.built.delete("prev"),M.remove(l),m8(l),E=!0;for(let[m,y]of V.built){let p=m===V.shown,E1=y.userData.fade?.value;if(y.visible!==p||E1&&(E1.x!==0||E1.y!==1))E=!0;y.visible=p,E1?.set(0,1)}return P(V,V.shown!=="far")||E}function h(V){x=0;for(let E of o){let l=E.fade,m=Math.min(1,D3(l,V,l.duration)/l.duration);if(m>=1){u(E);continue}if(l.voxels){let p=l.voxels!=="near";for(let[E1,P1]of E.built)if(P1.visible=E1===l.to,E1===l.to)P1.userData.fade?.value.set(...p?[0,m]:[1-m,1]);if(l.to!=="far")P(E,!0);else if(p)S(E,m);else O(E,1-m);continue}let y=l.to==="far"?1-m:m;for(let[p,E1]of E.built){let P1=p===l.to?!0:p===l.from?!1:null;if(E1.visible=P1!==null,P1!==null)E1.userData.fade?.value.set(...P1===(l.to!=="far")?[0,y]:[y,1])}if(l.to==="far"||l.from==="far")O(E,y);else P(E,!0)}if(U(),o.size)x=requestAnimationFrame(h)}function u(V){let E=V.fade;if(W1(V),V.clipAfter)V.clipAfter=!1,K2(V);if(E.voxels||E.from!=="far"&&E.from!==null)Q()}function J1(V,E){if(V.fade=E,Q3()){u(V),U();return}if(o.add(V),!x)x=requestAnimationFrame(h)}function v(V,E){if(V.fade?.to===E)return;if(V.ahead===E)V.ahead=void 0,e1.delete(V);let l=V.fade?V.fade.to:V.shown;if(l===null&&V.hidden&&B[V.slot]===0&&t(V))l="far";let m=V.fade?W1(V):!1,y=E==="far"?t(V):V.built.has(E),p=l!==null&&(l==="far"?t(V):V.built.has(l));if(E==="far"&&!y&&p){if(m)U();return}if(E==="far"&&!y&&l===null&&!V.hidden){if(m)U();return}if(l===null&&y&&Q1(V,E))return;if(V.shown=E,l===E||!y||!p){if(W1(V)||m)U();return}if(J1(V,{from:l,to:E,start:performance.now(),duration:L}),E!=="far")Q()}function Q1(V,E){if(V.hidden&&(V.spec.replaces.length||V.spec.clip))return!1;let l=V.region.architecture,m=new Set(V.spec.replaces.map((E1)=>l.level(E1))),y=!V.spec.replaces.length||V.spec.clip?"none":m.size===1?[...m][0]:null;if(!y){if(V.voxelTries=(V.voxelTries||0)+1,V.voxelTries>4)return!1;for(let E1 of V.spec.replaces)if(l.level(E1)==="near")l.yieldTo(E1);return clearTimeout(V.voxelTimer),V.voxelTimer=setTimeout(()=>{if(V.shown===null&&V.target===E&&!V.fade)v(V,E)},L+80),!0}V.voxelTries=0;let p=L;if(V.spec.clip)V.clipAfter=!0;else{for(let E1 of V.spec.replaces)l.replace(E1,!0,p);V.hidden=!0}return V.shown=E,Q(),J1(V,{from:null,to:E,start:performance.now(),duration:p,voxels:y}),!0}function G1(){q=!1;for(let[V,E]of F){if(!E.dirty)continue;E.dirty=!1;let l=K.filter((_1)=>_1.spec.campus===V&&_1.baked),m=l.reduce((_1,i1)=>_1+i1.baked.slots.length,0),y=new Float32Array(m*3),p=new Float32Array(m*3),E1=new Float32Array(m),P1=new Float32Array(m),V1=0;for(let _1 of l)y.set(_1.baked.pos,V1*3),p.set(_1.baked.col,V1*3),E1.set(_1.baked.glow,V1),P1.set(_1.baked.slots,V1),V1+=_1.baked.slots.length;let U1=new t1.BufferGeometry;U1.setAttribute("position",new t1.BufferAttribute(y,3)),U1.setAttribute("color",new t1.BufferAttribute(p,3)),U1.setAttribute("glowAmount",new t1.BufferAttribute(E1,1)),U1.setAttribute("slot",new t1.BufferAttribute(P1,1)),U1.setAttribute("normal",new t1.BufferAttribute(new Float32Array(m*3),3)),U1.setAttribute("uv",new t1.BufferAttribute(new Float32Array(m*2),2));let r1=new t1.Box3;for(let _1 of l)r1.union(_1.baked.box);if(U1.boundingBox=r1,U1.boundingSphere=r1.isEmpty()?new t1.Sphere:r1.getBoundingSphere(new t1.Sphere),E.mesh)E.mesh.geometry.dispose(),E.mesh.geometry=U1;else{E.mesh=new t1.Mesh(U1,C),E.mesh.renderOrder=i8,E.mesh.layers.enable(2),E.mesh.userData.batch=V,E.mesh.frustumCulled=!0;let _1=E.mesh;o8(_1,()=>{M.add(_1),z(),Q(),U()})}}z(),Q(),U()}function c(V,E){let l=p6(E,V.slot);return l.box=W7(l.pos),l.textureSize=n2().textureSize,m8(E),l}function M1(V,E){V.baked=E?c(V,E):V.prebaked,V.prebaked=null;let l=F.get(V.spec.campus)||{mesh:null,dirty:!1};if(F.set(V.spec.campus,l),l.dirty=!0,!q)q=!0,setTimeout(G1,120)}function $1(V,E,l=!1){let y=n2().textureSize,p=[];return p.fade={value:new t1.Vector2(0,1)},{THREE:t1,detail:E,budget:L0[E],anchor:V.anchor,ground:X,textureSize:y,paints:p,material:(E1)=>U7({fade:p.fade,ground:V.anchor.ground,planSide:Math.min(V.anchor.size.x,V.anchor.size.z),...V.spec.floodlit?{flood:{strength:V.spec.floodlit,base:V.anchor.ground,reach:V.spec.floodReach}}:{},...E1}),merge:m6,dispose:m8,canvas(E1,P1,V1){let U1=Math.min(1,y/Math.max(E1,P1)),r1=document.createElement("canvas");r1.width=Math.max(1,Math.round(E1*U1)),r1.height=Math.max(1,Math.round(P1*U1));let _1=r1.getContext("2d",l?{willReadFrequently:!0}:void 0);_1.scale(U1,U1);for(let j2 of[V1].flat())p.push({c:_1,draw:j2,args:[E1,P1]});let i1=new t1.CanvasTexture(r1);return p.textures=[...p.textures||[],i1],i1.flipY=!1,i1.anisotropy=4,i1.wrapS=i1.wrapT=t1.RepeatWrapping,i1}}}let H1=null;function b(V,E,l=!1){let m=l?"far":E,y=n2().textureSize,p=V.prebuilt.get(m);if(p){if(V.prebuilt.delete(m),p.textureSize===y)return p.object;m8(p.object)}if(H1)return null;try{let E1=$1(V,E,l),P1=V.module.build(E1);if(V.module.footing!==!1)M7(P1,X,V.anchor.ground);P1.userData.fade=E1.paints.fade;let V1=c6(P1);if(V1>L0[E])console.warn("Landmark",V.spec.id,"detail",E,"uses",V1,"triangles (budget",L0[E]+")");let U1=[...E1.paints];if(l)for(let r1 of E1.paints.textures||[])U1.push(()=>D7(r1));if(!U1.length)return P1;return H1={entry:V,key:m,object:P1,steps:U1,textures:E1.paints.textures||[],textureSize:y,bake:l},null}catch(E1){return console.error("Landmark",V.spec.id,E1),V.failed=Date.now()+60000,null}}function B1(V=8){let E=H1,l=performance.now(),m=l+V;try{do{if(E.ops){if(E.at=N7(E.ops.c,E.ops.list,E.at,m),E.at<E.ops.list.length)break;E.ops=null;continue}if(performance.now()>Math.max(l+3,m-5))break;let y=E.steps.shift();if(typeof y==="function"){y();continue}let p=B7(y.c,y.draw,y.args);if(p)E.ops={c:y.c,list:p},E.at=0;else y.draw(y.c,...y.args)}while((E.steps.length||E.ops)&&performance.now()<m)}catch(y){return console.error("Landmark",E.entry.spec.id,y),E.entry.failed=Date.now()+60000,H1=null,m8(E.object),!0}if(E.steps.length||E.ops)return!1;for(let y of E.textures)y.needsUpdate=!0;return H1=null,E.entry.prebuilt.set(E.key,{object:E.object,textureSize:E.textureSize}),!0}let O1=(V)=>V.prebaked?.textureSize===n2().textureSize,x1=(V,E,l)=>{let m=n2().textureSize;if(l)return V.baked?.textureSize===m;return(V.pending.get(E)||V.built.get(E))?.userData.textureSize===m};function f1(V,E,l){let m=l?"far":E;if(V.target=m,V.shown===m&&x1(V,E,l))return;if(l){if(!x1(V,0,!0))if(O1(V))M1(V,null);else{let y=b(V,0,!0);if(!y)return;M1(V,y)}v(V,"far")}else if(!x1(V,E,!1)){let y=b(V,E);if(!y)return;if(Z2(V,E,y),V.shown===null&&!V.baked)return;if(V.shown===null)v(V,"far")}else if(V.built.has(E))v(V,E);K2(V)}function Z2(V,E,l,m=!1){l.userData.textureSize=n2().textureSize,l.name=V.spec.id,l.traverse((y)=>{if(y.isMesh){if(!y.userData.noShadow)y.layers.enable(2);if(y.userData.landmark=V,!y.material.transparent)y.renderOrder=i8}}),V.pending.set(E,l),o8(l,()=>{if(V.pending.get(E)!==l){m8(l);return}V.pending.delete(E);let y=V.built.get(E);if(y&&V.target!==E&&(V.shown===E||V.fade?.from===E||V.fade?.to===E)){m8(l);return}if(y){if(V.fade)W1(V);if(V.shown===E&&V.target===E){let p=V.built.get("prev");if(p)M.remove(p),m8(p);V.built.set("prev",y),V.shown="prev"}else M.remove(y),m8(y)}if(V.built.set(E,l),l.visible=!1,M.add(l),m&&V.target!==E){V.ahead=E,e1.add(V);return}if(V.target===E){if(y&&V.shown===E)V.shown=null;v(V,E),K2(V)}Q(),U()})}function K2(V){if(V.hidden||V.shown===null||V.clipAfter)return;V.hidden=!0;for(let E of V.spec.replaces)V.region.architecture.replace(E,!0);if(V.spec.clip){let E=V.anchor.ground;V.clipBoxes??=V.spec.clip.boxes.map(([l,m,y,p,E1,P1])=>[l,m+E,y,p,E1+E,P1]),V.region.architecture.clip(V.spec.clip.model,V.clipBoxes,!0)}Q()}let j1=new Map,f=0,a=!1,m1=0,C1=250,W2=new t1.Matrix4,O2=0,B2=()=>a&&performance.now()-m1<C1,D2=globalThis.requestIdleCallback?(V)=>requestIdleCallback(V,{timeout:250}):(V)=>setTimeout(V,30);function X2(V){if(f=0,H1){let l=!B2()&&V?.timeRemaining?Math.min(40,Math.max(8,V.timeRemaining())):8;if(B1(l)){if(Y2)A2(...Y2)}if(!f&&(H1||j1.size||!N2))f=D2(X2);return}let E=null;for(let[l,m]of j1)if(!E||m.priority>E[1].priority)E=[l,m];if(!E){if(B2()){f=setTimeout(X2,Math.max(40,C1-(performance.now()-m1)));return}if(v1())f=D2(X2);return}if(B2()&&!E[0].prebuilt.has(E[1].far?"far":E[1].detail)&&!x1(E[0],E[1].detail,E[1].far)&&!(E[1].far&&O1(E[0]))){f=setTimeout(X2,Math.max(40,C1-(performance.now()-m1)));return}if(j1.delete(E[0]),f1(E[0],E[1].detail,E[1].far),j1.size||H1||!N2)f=D2(X2)}let e1=new Set,N2=!1,K1=!1,D1=new t1.Ray,i=new t1.Vector3;function v1(){if(N2||!Y2||H1)return!1;let V=n2(),E=V.textureSize,l=V.landmarkAhead??0,m=Math.min(V.landmarkDetail,1),y=Y2[0];D1.origin.setFromMatrixPosition(y.matrixWorld),y.getWorldDirection(D1.direction);let p=K.filter((_1)=>!(Date.now()<_1.failed)&&!_1.loading).map((_1)=>[Math.sqrt(D1.distanceSqToPoint(_1.box.getCenter(i))),_1]),E1=p.sort((_1,i1)=>_1[0]-i1[0]).map((_1)=>_1[1]),P1=p.map(([_1,i1])=>[_1/Math.max(i1.size,1),i1]).sort((_1,i1)=>_1[0]-i1[0]).slice(0,l).map((_1)=>_1[1]);if(e1.size>l){let _1=null,i1=-1;for(let j2 of e1){let I1=j2.ahead;if(P1.includes(j2)||j2.target===I1||j2.shown===I1||j2.fade?.to===I1||j2.fade?.from===I1)continue;let W=D1.distanceSqToPoint(j2.box.getCenter(i));if(W>i1)i1=W,_1=j2}if(_1){let j2=_1.built.get(_1.ahead);if(j2)M.remove(j2),m8(j2),_1.built.delete(_1.ahead);_1.ahead=void 0,e1.delete(_1)}}let V1=E1.find((_1)=>_1.baked?.textureSize!==E&&_1.prebaked?.textureSize!==E),U1=P1.find((_1)=>!_1.built.has(m)&&!_1.pending.has(m));K1=!K1;let r1=U1&&(K1||!V1)?U1:V1;if(r1){if(!r1.module)return r1.loading=!0,r1.spec.load().then((_1)=>{if(r1.module=_1.default,r1.loading=!1,!f)f=D2(X2)}).catch((_1)=>{r1.loading=!1,r1.failed=Date.now()+30000,console.warn("Landmark module",r1.spec.id,_1)}),!0;if(r1===V1){let _1=b(r1,0,!0);if(_1)r1.prebaked=c(r1,_1)}else{let _1=b(r1,m);if(_1)Z2(r1,m,_1,!0)}return!0}return N2=!0,!1}function $2(V,E,l,m){if(x1(V,E,l)||l&&O1(V)){j1.delete(V),f1(V,E,l);return}if(V.shown===null&&V.hidden&&!V.fade){let y=[...V.built.keys()].filter((E1)=>E1!=="prev").sort((E1,P1)=>Math.abs(E1-E)-Math.abs(P1-E)),p=l&&t(V)?"far":y.length?y[0]:t(V)?"far":null;if(p!==null)V.target=p,v(V,p)}if(j1.set(V,{detail:E,far:l,priority:m}),!f)f=D2(X2)}function a1(V){if(V.shown===null)return;V.target=null;let E=o.delete(V);V.fade=null;for(let l of V.built.values())E||=l.visible,l.visible=!1,l.userData.fade?.value.set(0,1);if(V.baked)E=P(V,!1)||E;if(V.shown=null,E)U()}let Y2=null;function A2(V,E,l){if(Y2=[V,E,l],!W2.equals(V.matrixWorld)||V.zoom!==O2)W2.copy(V.matrixWorld),O2=V.zoom,m1=performance.now(),N2=!1;_.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),D.setFromProjectionMatrix(_);let m=n2();for(let y of K){if(!D.intersectsBox(y.box)){j1.delete(y),a1(y);continue}let p=y.size*E.clientHeight/l,E1=y.target??y.shown,P1=E1!==null&&E1!=="far",V1=p<=(P1?138.5:140),U1=Math.min(m.landmarkDetail,p>(E1===2?515:520)?2:p>(P1?138.5:140)?1:0);if(y.module){$2(y,U1,V1,p);continue}if(y.loading||Date.now()<y.failed)continue;y.loading=!0,y.spec.load().then((r1)=>{if(y.module=r1.default,y.loading=!1,Y2)A2(...Y2)}).catch((r1)=>{y.loading=!1,y.failed=Date.now()+30000,console.warn("Landmark module",y.spec.id,r1)})}if(!f&&!N2)f=D2(X2)}N8(()=>{let V=n2();N2=!1;for(let E of K){for(let[l,m]of E.built)if(l>V.landmarkDetail){if(M.remove(m),m8(m),E.built.delete(l),E.shown===l)E.shown=null}for(let l of E.pending.keys())if(l>V.landmarkDetail)E.pending.delete(l)}if(Y2)A2(...Y2)});let Q2=new WeakMap;return{update:A2,motion(V){if(a=V,!V&&!f&&(j1.size||H1||!N2))f=D2(X2)},bakes(){let V=0,E=new Set,l=[];for(let m of e1){let y=V;m.built.get(m.ahead)?.traverse((p)=>{if(!p.isMesh)return;if(!E.has(p.geometry)){E.add(p.geometry);for(let P1 of Object.values(p.geometry.attributes))V+=P1.array.byteLength;V+=p.geometry.index?.array.byteLength||0}let E1=p.material.uniforms?.map?.value;if(E1?.image&&!E.has(E1))E.add(E1),V+=E1.image.width*E1.image.height*4}),l.push(m.spec.id+":"+((V-y)/1e6).toFixed(1))}return{done:N2,ahead:e1.size,aheadMB:+(V/1e6).toFixed(1),list:l.join(" "),prebaked:K.filter((m)=>m.prebaked).length,baked:K.filter((m)=>m.baked).length,total:K.length,queued:j1.size,painting:Boolean(H1)}},state(){let V=Y2;if(!V)return[];return K.filter((E)=>D.intersectsBox(E.box)).map((E)=>({id:E.spec.id,shown:E.shown,pixels:Math.round(E.size*V[1].clientHeight/V[2]),queued:j1.has(E),built:[...E.built.keys()],painting:H1?.entry===E,hidden:E.hidden,batch:B[E.slot],fade:E.fade&&[E.fade.from,E.fade.to,E.fade.voxels||""].join(">"),levels:E.spec.replaces.map((l)=>E.region.architecture.level?.(l)).join(","),target:E.target,prebaked:Boolean(E.prebaked)}))},top(V){let E=K.find((m)=>m.spec.place===V||m.spec.replaces.includes(V)||m.spec.clip?.model===V),l=E&&[...E.built.values()].find((m)=>m.visible);if(!l)return null;if(!Q2.has(l))Q2.set(l,new t1.Box3().setFromObject(l).max.y);return Q2.get(l)},pick(V){let E=V.intersectObjects(M.children.filter((l)=>l.visible),!0);for(let l of E){let m=l.object.userData.landmark;if(l.object.userData.batch){if(m=K[l.object.geometry.attributes.slot.getX(l.face.a)],!m||B[m.slot])continue}if(!m)continue;let y=m.spec.place||m.spec.replaces[0]||m.spec.clip?.model;if(y)return{id:y,distance:l.distance}}},group:M}}import*as G2 from"three";var O7=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1208.2,-705.8],[1209.8,-488.2],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];var T0=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],L3=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],A7=800,l3=i8+0.25,E7=globalThis.requestIdleCallback?($)=>requestIdleCallback($,{timeout:200}):($)=>setTimeout($,16),R8={...k1,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1},treeShadowSpan:{value:320},treeForce:{value:-1}},n3=1.3,P7=Math.log(1.15),R0=`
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
    float cards=treeForce<0.?1.-smoothstep(c,c*${n3},span):treeForce;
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
}`;async function l6($){let J=await i2("art/3d/"+$,{read:"blob"});return new Response(J.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function n6($,J,X){let U=J.templates[X],Y=U.vertexCount,H=U.vertexOffset*16,Q=new DataView($),M=new Float32Array(Y*3),D=new Int8Array(Y*3),_=new Uint16Array(Y*2),K=new Uint8Array(Y),N=new Uint8Array(Y),B=new Uint8Array(Y);for(let C=0;C<Y;C++){let F=H+C*16;for(let q=0;q<3;q++)M[3*C+q]=Q.getInt16(F+2*q,!0)/64,D[3*C+q]=Q.getInt8(F+6+q);K[C]=Q.getUint8(F+9),_[2*C]=Q.getUint16(F+10,!0),_[2*C+1]=Q.getUint16(F+12,!0),N[C]=Q.getUint8(F+14),B[C]=Q.getUint8(F+15)}let G=new G2.BufferGeometry;return G.setAttribute("position",new G2.BufferAttribute(M,3)),G.setAttribute("normal",new G2.BufferAttribute(D,3,!0)),G.setAttribute("uv",new G2.BufferAttribute(_,2,!0)),G.setAttribute("kind",new G2.BufferAttribute(K,1)),G.setAttribute("drop",new G2.BufferAttribute(N,1)),G.setAttribute("ao",new G2.BufferAttribute(B,1)),G.setIndex(new G2.BufferAttribute(new Uint16Array($,J.vertexBytes+U.indexOffset*2,U.indexCount),1)),G}function o6($){let J=$.attributes.kind.array,X=$.attributes.position.array,U=$.index.array,I=[],Y=[];for(let B=0;B<J.length;B++)if(J[B]===2)Y.push(B);for(let B=0;B<U.length;B+=3)if(J[U[B]]===4)I.push(U[B],U[B+1],U[B+2]);if(Y.length<8)return null;let H=0,Q=0,M=Y[0],D=Y[0];for(let B of Y){if(H+=X[B*3],Q+=X[B*3+2],X[B*3+1]>X[M*3+1])M=B;if(X[B*3+1]<X[D*3+1])D=B}H/=Y.length,Q/=Y.length;let _=[,,,,,,].fill(-1),K=[,,,,,,].fill(-1);for(let B of Y){if(B===M||B===D)continue;let G=X[B*3]-H,C=X[B*3+2]-Q,F=G*G+C*C,q=Math.floor((Math.atan2(C,G)/Math.PI+1)*3)%6;if(F>K[q])K[q]=F,_[q]=B}let N=_.filter((B)=>B>=0);if(N.length<3)return null;for(let B=0;B<N.length;B++){let G=N[B],C=N[(B+1)%N.length];I.push(M,G,C,D,C,G)}return I}function i6($,J,X){let Y=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],H=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],Q=[150,170,230,230,170,150],M=[0.5,0.75,0.5,0.6666666666666666],D=[],_=[],K=[],N=[],B=[],G=[],C=[],F=[];for(let O of $){let S=0,T=Math.abs(Math.sin(O[0][0]*12.9898+O[0][1]*78.233)*43758.5453)%1;for(let z=0;z<O.length;z++){let[L,o]=O[z],[x,t]=O[Math.max(0,z-1)],[W1,h]=O[Math.min(O.length-1,z+1)],u=W1-x,J1=h-t,v=Math.hypot(u,J1)||1;if(u/=v,J1/=v,z)S+=Math.hypot(L-x,o-t);let Q1=J1,G1=-u,c=J(L,o),M1=M[0]+(M[1]-M[0])*Math.abs(S/4%2-1),$1=D.length/3;if(Y.forEach(([H1,b],B1)=>{D.push(L+Q1*H1,c+b,o+G1*H1),_.push(Math.round(Q1*H[B1][0]*127),Math.round(H[B1][1]*127),Math.round(G1*H[B1][0]*127)),K.push(Math.round(M1*65535),Math.round((M[2]+(M[3]-M[2])*B1/5)*65535)),N.push(2),B.push(0),G.push(Q[B1]),C.push(6,T,1)}),z)for(let H1=0;H1<5;H1++){let b=$1-6+H1,B1=$1+H1;F.push(b,B1,b+1,b+1,B1,B1+1)}}}let q=new G2.BufferGeometry;q.setAttribute("position",new G2.BufferAttribute(new Float32Array(D),3)),q.setAttribute("normal",new G2.BufferAttribute(new Int8Array(_),3,!0)),q.setAttribute("uv",new G2.BufferAttribute(new Uint16Array(K),2,!0)),q.setAttribute("kind",new G2.BufferAttribute(new Uint8Array(N),1)),q.setAttribute("drop",new G2.BufferAttribute(new Uint8Array(B),1)),q.setAttribute("ao",new G2.BufferAttribute(new Uint8Array(G),1)),q.setAttribute("treeInfo",new G2.BufferAttribute(new Float32Array(C),3)),q.setIndex(new G2.BufferAttribute(new Uint32Array(F),1)),q.computeBoundingSphere();let P=new G2.Mesh(q,X);return P.renderOrder=l3,P.layers.enable(3),P}function j0($,J,X,U,I,Y,H=new Set,Q=[]){let M=new G2.Group;$.add(M);let D=new Set(O7.map(([K1,D1])=>K1+","+D1)),_=(K1)=>G7.some(([D1,i,v1])=>(K1[1]-D1)**2+(K1[2]-i)**2<v1*v1),K=[],N=[];J.forEach((K1,D1)=>{if(!D.has(K1[1]+","+K1[2])&&!_(K1)&&!H.has(K1))K.push(K1),N.push(Number(I[D1])||0)});let B=new Uint8Array(K.length),G=new Uint8Array(K.length),C=new G2.ShaderMaterial({uniforms:R8,vertexShader:R0,fragmentShader:S0,side:G2.DoubleSide,defines:{INSTANCED:1,TREE_EQUAL:1},depthFunc:G2.EqualDepth,depthWrite:!1}),F=new G2.ShaderMaterial({uniforms:R8,vertexShader:R0,fragmentShader:S0,side:G2.DoubleSide,defines:{INSTANCED:1,TREE_PREPASS:1},colorWrite:!1}),q=new G2.ShaderMaterial({uniforms:R8,vertexShader:R0,fragmentShader:S0,side:G2.DoubleSide}),P=new G2.Object3D,O=new Map,S=new Map,T=!1,z,L=L3[n2().treeDetail]||L3[2],o=[],x=!1,t=null,W1=0,h=null,u=!1,J1=()=>!n2().treeDetail;R8.treeClumps.value=J1()?0:1;let v=new Set,Q1=0,G1=0,c=0,M1=0,$1=new Map,H1=new Float32Array(K.length),b=(K1)=>Math.abs(Math.round(K1[1]*7+K1[2]*13))%2,B1=(K1)=>Math.abs(Math.sin(K1[1]*12.9898+K1[2]*78.233)*43758.5453)%1,O1=(K1)=>{let[,D1,i,v1]=K1;return P.position.set(D1,U(D1,i),i),P.rotation.set(0,Math.abs(D1*19+i*37)%6.28,0),P.scale.setScalar(v1),P.updateMatrix(),P.matrix};function x1(K1){let D1=N[K1];return D1===1?5:D1===2?7:D1===3?4:D1===4?2:D1===5?9:0}let f1=k8.then(()=>Promise.all([l6("trees-species.bin.gz"),i2("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((K1)=>K1.ok?K1.json():null).catch(()=>null),q8(()=>W8("art/3d/tree-atlas.webp")),n8()])).then((K1)=>J3(()=>K1)).then(([K1,D1,i,v1])=>{v1.flipY=!1,v1.anisotropy=4,v1.generateMipmaps=!0,v1.minFilter=G2.LinearMipmapLinearFilter,R8.treeAtlas.value=v1,R8.treeBark.value=D1.barkCells.map((m)=>new G2.Vector4(...m));let $2=new Map;J.forEach((m,y)=>$2.set(m,y)),K.forEach((m,y)=>{let p=i?.species?.[$2.get(m)];B[y]=p===void 0?x1(y):parseInt(p,36),G[y]=i?.paint?.[$2.get(m)]==="1"?16:0;let E1=i?.scale?.[$2.get(m)];if(E1)K[y]=[m[0],m[1],m[2],E1]});let a1=K.map((m)=>m[3]).sort((m,y)=>m-y),Y2=a1[a1.length>>1]||1;K.forEach((m,y)=>{let p=Math.abs(Math.sin(m[1]*39.3468+m[2]*11.135)*24634.6345)%1;H1[y]=Math.min(1.1,Math.max(0.93,Math.sqrt(m[3]/Y2)))*(0.97+0.15*p)});let A2=new Map,Q2=(m)=>{if(!A2.has(m))A2.set(m,n6(K1,D1,m));return A2.get(m)},V=(m,y)=>{let p=0,E1=0,P1=0,V1=m.map((R1)=>{let q1=Q2(T0[B[R1]]+(y?"-farlow-":"-far-")+b(K[R1]));return p+=q1.attributes.position.count,E1+=q1.index.count,q1.userData.coarse??=o6(q1)||Array.from(q1.index.array),P1+=q1.userData.coarse.length,q1}),U1=new Float32Array(p*3),r1=new Int8Array(p*3),_1=new Uint16Array(p*2),i1=new Uint8Array(p),j2=new Uint8Array(p),I1=new Uint8Array(p),W=new Float32Array(p*3),j=new Uint32Array(E1),g=new Uint32Array(P1),k=new Map,s=0,N1=0,z1=0;m.forEach((R1,q1)=>{let b1=V1[q1],p1=b1.attributes.position.count,S1=O1(K[R1]).elements,A1=b1.attributes.position.array,y1=b1.attributes.normal.array,S2=B[R1],J2=B1(K[R1]);for(let s1=0,E2=3*s;s1<p1;s1++,E2+=3){let V2=A1[3*s1],v2=A1[3*s1+1],H2=A1[3*s1+2];U1[E2]=S1[0]*V2+S1[4]*v2+S1[8]*H2+S1[12],U1[E2+1]=S1[1]*V2+S1[5]*v2+S1[9]*H2+S1[13],U1[E2+2]=S1[2]*V2+S1[6]*v2+S1[10]*H2+S1[14];let z2=y1[3*s1],y2=y1[3*s1+1],t2=y1[3*s1+2],K8=S1[0]*z2+S1[4]*y2+S1[8]*t2,b2=S1[1]*z2+S1[5]*y2+S1[9]*t2,T2=S1[2]*z2+S1[6]*y2+S1[10]*t2,e2=127/(Math.hypot(K8,b2,T2)||1);r1[E2]=Math.round(K8*e2),r1[E2+1]=Math.round(b2*e2),r1[E2+2]=Math.round(T2*e2),W[E2]=S2,W[E2+1]=J2,W[E2+2]=1}_1.set(b1.attributes.uv.array,s*2),i1.set(b1.attributes.kind.array,s),j2.set(b1.attributes.drop.array,s),I1.set(b1.attributes.ao.array,s);for(let s1=0;s1<b1.index.count;s1++)j[N1+s1]=b1.index.array[s1]+s;for(let s1 of b1.userData.coarse)g[z1++]=s1+s;k.set(R1,{start:s,count:p1,template:b1}),s+=p1,N1+=b1.index.count});let Z1=new G2.BufferGeometry;Z1.setAttribute("position",new G2.BufferAttribute(U1,3)),Z1.setAttribute("normal",new G2.BufferAttribute(r1,3,!0)),Z1.setAttribute("uv",new G2.BufferAttribute(_1,2,!0)),Z1.setAttribute("kind",new G2.BufferAttribute(i1,1)),Z1.setAttribute("drop",new G2.BufferAttribute(j2,1)),Z1.setAttribute("ao",new G2.BufferAttribute(I1,1)),Z1.setAttribute("treeInfo",new G2.BufferAttribute(W,3)),Z1.setIndex(new G2.BufferAttribute(j,1));let r=new G2.Mesh(Z1,q);r.renderOrder=l3,r.layers.enable(3),r.userData.full=Z1.index,r.userData.coarse=new G2.BufferAttribute(g,1),Z1.computeBoundingSphere();for(let R1 of k.values())R1.mesh=r;return{mesh:r,refs:k}},E=()=>{let m=new Map;return K.forEach((y,p)=>{let E1=[Math.floor(y[1]/A7),Math.floor(y[2]/A7)].join("/");if(!m.has(E1))m.set(E1,[]);m.get(E1).push(p)}),[...m.values()]},l=(m,y)=>{for(let p of o)M.remove(p),p.geometry.dispose();o=[],O.clear(),x=y,t=null;for(let{mesh:p,refs:E1}of m){if(u)p.geometry.setIndex(p.userData.coarse);M.add(p),o.push(p);for(let[P1,V1]of E1)O.set(P1,V1)}for(let p of j1)Z2(p,!1);for(let p of v)if($1.has(p))W2(p,$1.get(p));else Z2(p,!1)};if(h=(m,y=!1)=>{let p=++W1,E1=E();if(!y){l(E1.map((U1)=>V(U1,m)),m);return}let P1=[];t=m;let V1=()=>{if(p!==W1){for(let U1 of P1)U1.mesh.geometry.dispose();return}if(P1.push(V(E1[P1.length],m)),P1.length<E1.length){E7(V1);return}l(P1,m),X()};E7(V1)},h(J1()),Q.length)M.add(i6(Q,U,q));for(let m of T0)for(let y of[0,1]){let p=m+"-near-"+y,E1=Q2(p).clone();E1.setAttribute("treeInfo",new G2.InstancedBufferAttribute(new Float32Array(Math.max(3*L3[2].count,L.count)*3),3));let P1=new G2.InstancedMesh(E1,C,Math.max(3*L3[2].count,L.count));P1.renderOrder=l3,P1.layers.enable(3),P1.count=0,P1.frustumCulled=!1;let V1=new G2.InstancedMesh(E1,F,P1.instanceMatrix.count);V1.instanceMatrix=P1.instanceMatrix,V1.renderOrder=l3-0.01,V1.layers.enable(3),V1.count=0,V1.visible=!1,V1.frustumCulled=!1,P1.userData.pre=V1,M.add(V1,P1),S.set(p,P1)}if(T=!0,X(),Y?.(),K2)a(K2);if(z)O2(...z)}).catch((K1)=>console.warn("Trees",K1));function Z2(K1,D1){let{mesh:i,start:v1,count:$2}=O.get(K1),a1=i.geometry.attributes.kind,Y2=O.get(K1).kinds??=a1.array.slice(v1,v1+$2);if(D1)a1.array.set(Y2,v1);else a1.array.fill(9,v1,v1+$2);a1.addUpdateRange(v1,$2),a1.needsUpdate=!0}let K2=null,j1=new Set,f=(K1)=>{let D1=K1[1]-K2.x,i=K1[2]-K2.z,v1=D1*K2.dx+i*K2.dz;return v1>-(K2.back??K2.r)&&v1<K2.length&&Math.abs(D1*K2.dz-i*K2.dx)<K2.r+3.4*K1[3]};function a(K1){if(K2=K1,!T)return;for(let D1 of j1)if(!v.has(D1))Z2(D1,!0);if(j1=new Set,K2)K.forEach((D1,i)=>{if(f(D1)){if(j1.add(i),!v.has(i))Z2(i,!1)}});if(Q1=0,z)O2(...z);X()}let m1=(K1)=>Math.max(1,Math.round(L.span*H1[K1])),C1=1.24;function W2(K1,D1){let{mesh:i,start:v1,count:$2}=O.get(K1),a1=i.geometry.attributes.treeInfo,Y2=D1?-D1:1;for(let A2=v1;A2<v1+$2;A2++)a1.array[3*A2+2]=Y2;a1.addUpdateRange(3*v1,3*$2),a1.needsUpdate=!0}function O2(K1,D1,i=z?.[2]){if(z=[K1.clone(),D1,i],!T)return;let{flat:v1,radius:$2}=L,a1=i?Math.sin(i.azimuth):0,Y2=i?Math.cos(i.azimuth):0,A2=i?Math.sin(i.pitch):1,Q2=i?Math.cos(i.pitch):0,V=i&&!v1?(I1)=>{let W=I1[1]-K1.x,j=I1[2]-K1.z;return Math.hypot(W*Y2-j*a1,(W*a1+j*Y2)*A2-5.5*I1[3]*Q2)}:(I1)=>Math.hypot(I1[1]-K1.x,I1[2]-K1.z),E=12+0.2*D1,l=D1*(i?.aspect||1)/2,m=D1/2,y=i&&!v1?(I1)=>{let W=I1[1]-K1.x,j=I1[2]-K1.z;return Math.max(0,Math.abs(W*Y2-j*a1)-l,Math.abs((W*a1+j*Y2)*A2-5.5*I1[3]*Q2)-m)}:()=>0,p=L.span*C1*n3,E1=v1?()=>D1<=L.span:(I1)=>D1<p*(v.has(I1)?1.5:1.25),P1=i?.aspect||1,V1=i&&!v1?(I1)=>{let W=I1[1]-K1.x,j=I1[2]-K1.z;return Math.max(Math.abs(W*Y2-j*a1)/P1,Math.abs((W*a1+j*Y2)*A2-5.5*I1[3]*Q2))}:V,U1=K.map((I1,W)=>[v1?V(I1):V1(I1),W,y(I1)]).filter(([I1,W,j])=>!j1.has(W)&&E1(W)&&(!v1||I1<$2)&&j<(v.has(W)?2*E:E)).sort((I1,W)=>v.has(W[1])-v.has(I1[1])||I1[0]-W[0]),r1=U1.filter((I1)=>I1[2]===0);c=r1.length,U1.length=Math.min(U1.length,3*L.count);let _1=(I1)=>(I1[1]-K1.x)*a1+(I1[2]-K1.z)*Y2;U1.sort(i&&!v1?(I1,W)=>_1(K[W[1]])-_1(K[I1[1]]):(I1,W)=>I1[0]-W[0]);let i1=new Set(U1.map(([,I1])=>I1));if(!v1){let I1=Math.exp(Math.round(Math.log(D1)/P7)*P7),W=R8.treeShadowSpan.value;if(I1!==W){let j=(g)=>[...$1.values()].some((k)=>g>k&&g<k*n3);if(R8.treeShadowSpan.value=I1,j(W)||j(I1))G1++,X()}}if(Math.abs(D1-Q1)<Q1*0.12&&i1.size===v.size&&[...i1].every((I1)=>v.has(I1)))return;for(let I1 of v)if(!i1.has(I1)){if($1.has(I1))W2(I1,0),$1.delete(I1);Z2(I1,!j1.has(I1))}for(let I1 of S.values())I1.count=0,I1.visible=!1;let j2=new Set;for(let[I1,W]of U1){let j=K[W],g=S.get(T0[B[W]]+"-near-"+b(j)),k=g.geometry.attributes.treeInfo;if(g.count>=g.instanceMatrix.count)continue;let s=L.detail;if(v1){if(!v.has(W))Z2(W,!1)}else{let N1=m1(W),z1=v.has(W)?$1.get(W):void 0,Z1=Math.max(1,Math.floor(D1/n3)),r=z1??N1;if(z1===void 0&&Z1<N1&&Q1>0)r=Z1,B2.add(W);if($1.get(W)!==r)W2(W,r),$1.set(W,r);s+=2+r,D2.set(W,[g,g.count])}g.visible=!0,j2.add(W),k.setXYZ(g.count,B[W]+G[W],B1(j),s),k.needsUpdate=!0,g.setMatrixAt(g.count++,O1(j)),g.instanceMatrix.needsUpdate=!0}for(let I1 of v)if(!j2.has(I1)&&i1.has(I1)){if($1.has(I1))W2(I1,0),$1.delete(I1);Z2(I1,!0)}for(let I1 of S.values())I1.userData.pre.count=I1.count,I1.userData.pre.visible=I1.visible;if(M1=r1.filter((I1)=>!j2.has(I1[1])).length,v=j2,Q1=D1,G1++,X(),B2.size&&!e1)e1=setTimeout(N2,X2)}let B2=new Set,D2=new Map,X2=60,e1=0;function N2(){e1=0;let K1=z?.[1];for(let D1 of B2){let i=D2.get(D1);if(!v.has(D1)||!i||!K1){B2.delete(D1);continue}let v1=m1(D1),$2=$1.get(D1)??v1,a1=$2>=K1?v1:Math.min(v1,Math.max($2+1,Math.round($2*1.04)));if(a1>=v1)a1=v1,B2.delete(D1);W2(D1,a1),$1.set(D1,a1);let[Y2,A2]=i,Q2=Y2.geometry.attributes.treeInfo;Q2.setZ(A2,L.detail+2+a1),Q2.needsUpdate=!0}if(B2.size)e1=setTimeout(N2,X2);else G1++;X()}if(N8((K1,D1)=>{L=L3[D1.treeDetail]||L3[2],Q1=0,R8.treeClumps.value=D1.treeDetail>0?1:0;let i=!D1.treeDetail;if(h){if(i===x)W1++,t=null;else if(i!==t)h(i,!0)}if(z)O2(...z)}),/(?:^|[#&?])debug\b/.test(location.hash+location.search))globalThis.__trees={uniforms:R8,stats:()=>({kept:K.length,shown:v.size,wanted:c,hullIn:M1,rising:B2.size,fading:$1.size,shadowSpan:R8.treeShadowSpan.value,c:[...$1.values()].sort((K1,D1)=>K1-D1)})};return{group:M,update:O2,get version(){return G1},loaded:f1.then(()=>{},()=>{}),coarse(K1){if(K1===u)return;u=K1;for(let D1 of o)D1.geometry.setIndex(K1?D1.userData.coarse:D1.userData.full)},cut(K1){if(K1!==K2&&(K1||K2))a(K1)},season(K1,D1){if(D1!==void 0)R8.treeDay.value=D1},renderShadow(K1,D1,i){if(!T)return;let v1=i.layers.mask,$2=D1.background,a1=K1.autoClear;R8.treeDepth.value=1,i.layers.set(3),D1.background=null,K1.autoClear=!1,K1.render(D1,i),R8.treeDepth.value=0,i.layers.mask=v1,D1.background=$2,K1.autoClear=a1}}}var F7=()=>Q8.tier!=="low",s6="2",o3=new Map;function r6($,J){if(!o3.has($))o3.set($,i2($+"facade-layout.json"+L7(J),{tries:3}).catch((X)=>{throw o3.delete($),X}));return o3.get($)}var L7=($)=>($?$+"&":"?")+"atlas="+s6;async function z0($,J,X,U){let I=["colour"+X,"mask"+X,...$.includes("tsinghua")?[]:["sky"]],[Y,...H]=await Promise.all([r6($,J),...I.map((Q)=>q8(()=>W8($+"facade-"+Q+".webp"+L7(J),{priority:U}),{tries:3}))]);for(let Q of H)Q.anisotropy=4;return{textures:H,layout:Y}}var C7="orbit-worker.js?v=overview11";async function k0($,J){let X=globalThis.campusWorkers?.pop()||null;if(!X&&typeof Worker==="function")X=new Worker(C7),X.onerror=(K)=>{K.preventDefault?.(),X.failed=!0};let U=await J,I=U.geometryRevision?"?v="+encodeURIComponent(U.geometryRevision):"",Y=$+"campus.bin.gz"+I,H=()=>i2(Y,{read:"blob",options:{cache:"reload"},tries:3}),Q=I3($+"campus-first.bin.gz"),M=i2(Q||Y,{read:"blob",fetcher:G8}).then((K)=>({blob:K}),(K)=>({error:K}));return{catalog:U,geometry:M,appearance:()=>z0($,I,"-preview").then((K)=>({atlas:K,full:!1}),()=>z0($,I,"").then((K)=>({atlas:K,full:!0}))).catch((K)=>{return console.warn("Building appearance",$,K),null}),revision:I,reload:H,full:Q?()=>i2(Y,{read:"blob",tries:3}):null,worker:X}}function a6($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function w0($,J,X,U,I,Y,H,Q,M=()=>""){let{catalog:D,revision:_}=J,K=D.models,N=$7($,D,H,Y,X),B=new Uint8Array(K.length),G=new T1.DataTexture(B,K.length,1,T1.RedFormat,T1.UnsignedByteType);G.needsUpdate=!0;let C=new T1.TextureLoader,F=()=>Q8.tier==="low"?1:4,q=C.load("art/3d/materials-preview.webp",X);q.anisotropy=F();let P=new T1.DataTexture(Uint8Array.from(K.flatMap((A)=>[M0[A.id]||0,Math.round(255*a6(M(A.id))),Math.round(255*(A.wallLum??0.5)),255])),K.length,1,T1.RGBAFormat);P.needsUpdate=!0;let O=(A)=>K.flatMap((w)=>w[A]?[...w[A].map((n)=>Math.min(255,Math.round(n*128))),255]:[0,0,0,0]),S=K.flatMap((A)=>A.roofSw!==void 0?[A.roofSw,0,0,255]:[0,0,0,0]),T=new T1.DataTexture(Uint8Array.from([...O("tone"),...O("roofTone"),...S]),K.length,3,T1.RGBAFormat);T.needsUpdate=!0;let z=!1,L=!1,o=K.some((A)=>M0[A.id]),x={...Y,...u5,...X7(K,H),finishes:{value:P},tones:{value:T},masonry:{value:q},masonryReady:{value:0},palette:{value:q},paletteNormal:{value:q},paletteDetail:{value:0},visibility:{value:G},count:{value:K.length},clipLo:{value:Array.from({length:8},()=>new T1.Vector3)},clipHi:{value:Array.from({length:8},()=>new T1.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},t=new Float32Array(K.length*8),W1=new Set(e8.flatMap((A)=>A.replaces||[]));for(let[A,w]of K.entries())t.set(w.bounds.slice(0,3),A*8),t[A*8+3]=W1.has(w.id)?1:0,t.set(w.bounds.slice(3).map((n,e)=>Math.max(0.01,n-w.bounds[e])),A*8+4);let h=new T1.DataTexture(t,2,K.length,T1.RGBAFormat,T1.FloatType);h.needsUpdate=!0,Object.assign(x,{boxTexture:{value:h},facadeCrisp:{value:F7()},faceColour:{value:q},faceMask:{value:q},faceSky:{value:q},faceColourPrev:{value:q},faceMaskPrev:{value:q},faceSwap:{value:1},faceSkyWeight:{value:new T1.Vector2(0,0)},faceReady:{value:0},faceRects:{value:q},faceGutter:{value:2},faceAtlas:{value:new T1.Vector2(1,1)}});let u=new Map;N8(()=>{x.facadeCrisp.value=F7(),u.clear(),q.anisotropy=F(),q.needsUpdate=!0,X()});function J1(A,w,n){if(Date.now()<(u.get(A)||0))return;u.set(A,1/0),W8(w,{priority:"low",flipY:!0}).then((e)=>{if(V1){e.dispose();return}e.anisotropy=F(),n(e),X()},()=>u.set(A,Date.now()+30000))}let v=!1,Q1=0;function G1(A){if(A.value>0)return;let w=performance.now();A.value=0.001;let n=(e)=>{if(V1)return;let w1=Math.min(1,Math.max(0,(e-w)/450));if(A.value=Math.max(0.001,1-(1-w1)*(1-w1)*(1-w1)),X(),w1<1)requestAnimationFrame(n)};requestAnimationFrame(n)}function c({textures:[A,w,n],layout:e}){if(x.faceReady.value){if(x.faceColourPrev.value!==q)x.faceColourPrev.value.dispose(),x.faceMaskPrev.value.dispose();if(x.faceColourPrev.value=x.faceColour.value,x.faceMaskPrev.value=x.faceMask.value,x.faceSky.value!==q)x.faceSky.value.dispose();let w1=performance.now(),d1=[x.faceColour.value,x.faceMask.value];x.faceSwap.value=0;let h1=(L2)=>{if(V1)return;let l1=Math.min(1,Math.max(0,(L2-w1)/450));if(x.faceSwap.value=1-(1-l1)*(1-l1)*(1-l1),X(),l1<1)return requestAnimationFrame(h1);if(x.faceColourPrev.value===d1[0]){for(let I2 of d1)I2.dispose();x.faceColourPrev.value=x.faceMaskPrev.value=q}};requestAnimationFrame(h1)}if(x.faceRects.value===q){let w1=new Map(e.ids.map((L2,l1)=>[L2,l1])),d1=new Float32Array(K.length*20);for(let[L2,l1]of K.entries()){let I2=w1.get(l1.id);if(I2!==void 0)d1.set(e.rects.slice(I2*20,I2*20+20),L2*20)}let h1=new T1.DataTexture(d1,5,K.length,T1.RGBAFormat,T1.FloatType);h1.needsUpdate=!0,x.faceRects.value=h1,x.faceAtlas.value.set(...e.size),x.faceGutter.value=e.gutter}x.faceColour.value=A,x.faceMask.value=w,x.faceSky.value=n||q,G1(x.faceReady)}function M1(A,w=!1){let n=A?H.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(w)n.SOLID=1;return new T1.ShaderMaterial({side:T1.DoubleSide,uniforms:x,defines:n,vertexShader:`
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
        ${Y7}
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
        ${h5}
        #ifdef FACADES
        ${Q7}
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
        }`})}let $1=M1(!0),H1=M1(!1),b=M1(!0,!0),B1=M1(!1,!0);P0(H1),P0(B1);let O1=!1,x1=!1,f1=null;function Z2(){if(x1||V1)return;x1=!0;let A=new T1.BufferGeometry;A.setAttribute("position",new T1.Float32BufferAttribute(new Float32Array(9),3)),A.setAttribute("tint",new T1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),A.setAttribute("owner",new T1.Float32BufferAttribute(new Float32Array(3),1)),A.setAttribute("roofNormal",new T1.Int8BufferAttribute(new Int8Array(12),4,!0));let w=new T1.Group;w.add(new T1.Mesh(A,B1),new T1.Mesh(A,b));for(let n of w.children)n.frustumCulled=!1;o8(w,()=>{if(A.dispose(),V1)return;O1=!0,j1(),X()})}let K2=()=>new Set(i1.map((A)=>A.owner));function j1(){if(!O1)return;let A=K2(),w=new Set;for(let d1 of S1.keys())w.add(d1);let n=(d1,h1)=>{let L2=!w.has(d1)&&B[d1]===255,l1=L2&&!A.has(d1)?B1:L2?m1(d1,h1):H1;if(!Array.isArray(l1)&&h1.geometry.groups.length)h1.geometry.clearGroups(),h1.geometry.userData.splitKey=null;if(h1.material!==l1){h1.material=l1;let I2=Array.isArray(l1)?H1:l1;for(let d2 of h1.children)if(d2.material===H1||d2.material===B1)d2.material=I2}};for(let[d1,h1]of e1)n(d1,h1);let e=s1?.requested();if(e!=null&&s1.showing(e))for(let d1 of s1.meshes())n(e,d1);let w1=(d1)=>w.has(d1)||A.has(d1);if(f1)for(let[d1,h1]of X2.entries())a(h1,f1[d1],w1);if(W)a(W,null,w1,w.size+A.size)}let f=[b,$1];function a(A,w,n,e){let w1=A.geometry,d1=b,h1=null,L2=w?w.some(n):e>0;if(L2&&!s.size)d1=$1;else if(L2){d1=f,h1=[];let l1=(I2,d2)=>{let o2=s.get(I2);if(!o2||!o2[1])return;let h2=h1.at(-1);if(h2&&h2[2]===d2&&h2[0]+h2[1]===o2[0])h2[1]+=o2[1];else h1.push([o2[0],o2[1],d2])};if(w)for(let I2 of w)l1(I2,n(I2)?1:0);else for(let I2 of s.keys())l1(I2,n(I2)?1:0)}if(!h1&&!w1.groups.length){A.material=d1;return}if(w1.clearGroups(),h1)for(let[l1,I2,d2]of h1)w1.addGroup(l1,I2,d2);A.material=d1}function m1(A,w){let n=i1.slice(0,8).filter((h1)=>h1.owner===A).map((h1)=>h1.box),e=n.map((h1)=>h1.join(",")).join(";"),w1=w.geometry,d1=w.userData.split;if(d1?.key!==e){let h1=w1.getAttribute("position").array,L2=w1.index?.array,l1=L2?L2.length:w1.getAttribute("position").count,d2=[],o2=-1,h2=0,_8=(C2)=>{if(o2>=0&&o2<2&&C2>h2)d2.push([h2,C2-h2,o2])};for(let C2=0;C2<l1/3;C2++){let P8=L2?L2[C2*3]*3:C2*9,O8=L2?L2[C2*3+1]*3:C2*9+3,y8=L2?L2[C2*3+2]*3:C2*9+6,w8=!0,r8=!1;for(let f2 of n){let g8=!1,u8=!0;for(let $8=0;$8<3;$8++){let J8=h1[P8+$8],c8=h1[O8+$8],X3=h1[y8+$8];if(J8<f2[$8]-0.01&&c8<f2[$8]-0.01&&X3<f2[$8]-0.01||J8>f2[$8+3]+0.01&&c8>f2[$8+3]+0.01&&X3>f2[$8+3]+0.01)g8=!0;if(!(Math.min(J8,c8,X3)>f2[$8]+0.01&&Math.max(J8,c8,X3)<f2[$8+3]-0.01))u8=!1}if(u8){r8=!0;break}if(!g8)w8=!1}let n1=r8?o2===1?1:2:w8?0:1;if(n1!==o2)_8(C2*3),o2=n1,h2=C2*3}_8(l1);let f8=[];for(let C2 of d2){let P8=C2[2]===0&&C2[1]<3000?[C2[0],C2[1],1]:C2,O8=f8.at(-1);if(O8&&O8[2]===P8[2]&&P8[0]-O8[0]-O8[1]<=(P8[2]===1?3000:0))O8[1]=P8[0]+P8[1]-O8[0];else f8.push([...P8])}d1=w.userData.split={key:e,groups:f8,materials:d1?.materials||[B1,H1]}}if(w1.userData.splitKey!==e||!w1.groups.length){w1.clearGroups();for(let[h1,L2,l1]of d1.groups)w1.addGroup(h1,L2,l1);w1.userData.splitKey=e}return d1.materials}let C1=new T1.BufferGeometry;C1.setAttribute("position",new T1.Float32BufferAttribute(new Float32Array(9),3)),C1.setAttribute("tint",new T1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),C1.setAttribute("owner",new T1.Float32BufferAttribute(new Float32Array(3),1));let W2=new T1.Mesh(C1,$1);W2.frustumCulled=!1,$.add(W2);let O2,B2=null,D2=0,X2=[],e1=new Map,N2=new Map,K1=new T1.Vector3,D1=new T1.Matrix4,i=new T1.Frustum,v1=new T1.Frustum,$2=new T1.Frustum,a1=new T1.Matrix4,Y2=new T1.Vector3,A2=new T1.Vector2,Q2=K.map((A)=>new T1.Box3(new T1.Vector3(...A.bounds.slice(0,3)),new T1.Vector3(...A.bounds.slice(3)))),V=Q2.map((A)=>A.getSize(new T1.Vector3).length()),E=new Map,l=3,m=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),y=new Set,p=[],E1=[],P1=new Set,V1=!1,U1=!1,r1=new Float64Array(K.length),_1=new Set,i1=[],j2=new Set;for(let A=0;A<K.length;A++){let w=K[A],n=Math.floor(w.origin[0]/180)+","+Math.floor(w.origin[2]/180);if(!N2.has(n))N2.set(n,[]);N2.get(n).push({index:A,origin:w.origin,count:w.count,offset:w.offset,retint:w.retint,bounds:w.bounds})}function I1(A,w){let n=new T1.BufferGeometry;if(n.setAttribute("position",new T1.BufferAttribute(A.position,3)),n.setAttribute("tint",new T1.BufferAttribute(A.tint,4,!0)),n.setAttribute("owner",new T1.BufferAttribute(A.owner,1)),A.roof)n.setAttribute("roofNormal",new T1.BufferAttribute(A.roof,4,!0));if(A.index)n.setIndex(new T1.BufferAttribute(A.index,1));if(A.box&&A.box[0]<=A.box[3]){let w1=A.box;n.boundingBox=new T1.Box3(new T1.Vector3(w1[0],w1[1],w1[2]),new T1.Vector3(w1[3],w1[4],w1[5])),n.boundingSphere=n.boundingBox.getBoundingSphere(new T1.Sphere)}else V7(n,A.position);let e=new T1.Mesh(n,w);if(e.renderOrder=i8,w===$1)e.layers.enable(2),$.add(e);else o8(e,()=>{if(!e.userData.gone)$.add(e),X()});return e}let W=null,j=!1;function g(A,w,n){let e=new T1.BufferGeometry;e.setAttribute("position",new T1.BufferAttribute(A.position,3)),e.setAttribute("tint",new T1.BufferAttribute(A.tint,4,!0)),e.setAttribute("owner",new T1.BufferAttribute(A.owner,1));let w1=A.position;for(let[h1,[L2,l1]]of w.entries()){let I2=new T1.BufferGeometry;for(let h2 of["position","tint","owner"])I2.setAttribute(h2,e.getAttribute(h2));I2.setDrawRange(L2,l1);let d2=I2.boundingBox=new T1.Box3;if(n&&l1)d2.min.fromArray(n,h1*6),d2.max.fromArray(n,h1*6+3);else for(let h2=L2;h2<L2+l1;h2++)d2.expandByPoint(K1.set(w1[h2*3],w1[h2*3+1],w1[h2*3+2]));I2.boundingSphere=d2.getBoundingSphere(new T1.Sphere);let o2=new T1.Mesh(I2,$1);o2.renderOrder=i8,o2.layers.enable(2),$.add(o2),X2.push(o2)}let d1=[...N2.values()];if(d1.length===w.length)f1=d1.map((h1)=>h1.map((L2)=>L2.index));if(n){e.boundingBox=new T1.Box3;for(let h1 of X2)e.boundingBox.union(h1.geometry.boundingBox);e.boundingSphere=e.boundingBox.getBoundingSphere(new T1.Sphere)}else e.computeBoundingBox(),e.computeBoundingSphere();W=new T1.Mesh(e,$1),W.renderOrder=i8,W.visible=!1,$.add(W);for(let h1 of _1)Z1(h1,!0);for(let h1 of new Set(i1.map((L2)=>L2.owner)))R1(h1)}let k=new Map,s=new Map;function N1(A=(w)=>K[w].count){s.clear();let w=0;for(let n of N2.values())for(let e of n){let w1=A(e.index);s.set(e.index,[w,w1*3]),w+=w1*3}}N1();function z1(A,w){let[n,e]=s.get(w);A.addUpdateRange(n*3,e*3),A.needsUpdate=!0}function Z1(A,w){if(!W)return;let n=W.geometry.getAttribute("position"),e=n.array,[w1,d1]=s.get(A);if(w&&!k.has(A)){if(!d1)return;k.set(A,e.slice(w1*3,(w1+d1)*3));for(let h1=w1+1;h1<w1+d1;h1++)e.copyWithin(h1*3,w1*3,w1*3+3);z1(n,A)}else if(!w&&k.has(A))e.set(k.get(A),w1*3),k.delete(A),z1(n,A)}let r=new Map;function R1(A){if(!W)return;let w=W.geometry.getAttribute("position"),n=w.array,e=r.get(A);if(e)e.idx.forEach((l1,I2)=>n.set(e.keep.subarray(I2*3,I2*3+3),l1*3)),r.delete(A);let w1=i1.filter((l1)=>l1.owner===A).map((l1)=>l1.box),d1=[],[h1,L2]=s.get(A);if(w1.length)for(let l1=h1;l1<h1+L2;l1+=3){let I2=(n[l1*3]+n[l1*3+3]+n[l1*3+6])/3,d2=(n[l1*3+1]+n[l1*3+4]+n[l1*3+7])/3,o2=(n[l1*3+2]+n[l1*3+5]+n[l1*3+8])/3;if(w1.some((h2)=>I2>h2[0]&&I2<h2[3]&&d2>h2[1]&&d2<h2[4]&&o2>h2[2]&&o2<h2[5]))d1.push(l1,l1+1,l1+2)}if(d1.length){let l1=new Float32Array(d1.length*3);d1.forEach((I2,d2)=>l1.set(n.subarray(I2*3,I2*3+3),d2*3));for(let I2=0;I2<d1.length;I2+=3){let d2=d1[I2]*3;for(let o2 of[d1[I2+1],d1[I2+2]])n.set(n.subarray(d2,d2+3),o2*3)}r.set(A,{idx:d1,keep:l1})}z1(w,A)}let q1=new Set,b1=0,p1=null,S1=new Map,A1=[];function y1(A){b1=0,A1.length=0,$.updateMatrixWorld();for(let[w,n]of S1){A1.push(Q2[w].clone().applyMatrix4($.matrixWorld));let e=Math.min(1,D3(n,A,n.duration||200)/(n.duration||200));if(B[w]=Math.round(n.from+(n.to-n.from)*e),e===1){if(S1.delete(w),!n.to&&e1.has(w))e1.get(w).visible=!1;n.done?.()}}if(G.needsUpdate=!0,j1(),X.damage)X.damage(A1);else X();if(S1.size)b1=requestAnimationFrame(y1)}function S2(A,w,n=0){if(_1.has(A))return;let e=w?255:0;if(S1.get(A)?.to===e||!S1.has(A)&&B[A]===e)return;if(n&&!e){if(S1.delete(A),B[A]=0,G.needsUpdate=!0,j1(),n>1)X();return}if(S1.set(A,{from:B[A],to:e,start:performance.now(),duration:200}),j1(),!b1)b1=requestAnimationFrame(y1)}function J2(){j1();for(let A of q1){let w=e1.get(A);if(w)w.visible=!s1.showing(A);let n=w||s1.showing(A)?255:0;S2(A,n!==0)}X()}let s1=J7(K,_,(A)=>I1(A,H1),(A)=>{A.userData.gone=!0,$.remove(A),A.geometry.dispose()},J2);function E2(A){let w=e1.get(A);if(!w)return;w.userData.gone=!0,$.remove(w),w.geometry.dispose();for(let n of w.children)n.geometry.dispose();e1.delete(A),B[A]=0,G.needsUpdate=!0}function V2(){if(!Q()||!U1||V1)return;while(y.size<l){let A=(e)=>!e1.has(e)&&!P1.has(e)&&!y.has(e),w=p.find(A)??E1.find(A);if(w===void 0)return;y.add(w);let n=K[w];O2.postMessage({key:w,url:H+"models/"+n.file+".bin.gz"+_,roofs:!0,glazing:!0,groups:[[{index:w,origin:n.origin,offset:0,count:n.detail,retint:n.retint}]]})}}function v2(A){if(V1||U1)return;if(++D2>=3){console.error(H+"campus.bin.gz",A),I();return}J.full=null,console.warn("Retrying overview",H,A),setTimeout(()=>{if(V1)return;J.reload().then((w)=>{B2={...B2,compressed:w},O2.postMessage(B2)},(w)=>{console.error(H+"campus.bin.gz",w),I()})},i3(D2))}function H2(){if(J.worker?.failed)J.worker.terminate();O2=J.worker&&!J.worker.failed?J.worker:new Worker(C7),J.worker=null,O2.onmessage=y2,O2.onerror=(A)=>{if(A.preventDefault?.(),O2.terminate(),V1)return;if(++z2>=3){console.error("Geometry worker",H,A.message),I();return}setTimeout(()=>{if(V1)return;if(H2(),y.clear(),!U1&&B2)O2.postMessage(B2);else V2();if(t2&&!K8)H3.then(T2)},i3(z2))}}let z2=0;function y2({data:A}){if(V1)return;if(A.error){if(A.key==="base"){v2(A.error);return}if(A.key==="full"){e2(A.error);return}let w=A.key,n=(E.get(w)||0)+1;if(E.set(w,n),P1.add(w),y.delete(w),n<3)setTimeout(()=>{P1.delete(w),V2()},n*1200);V2();return}if(A.batch){if(A.key==="base")$.remove(W2),C1.dispose();if(A.key==="full"){Y1(A);return}if(A.key==="base"&&A.counts)N1((w)=>A.counts[w]);if(A.key==="base"&&A.ranges)g(A.batch,A.ranges,A.boxes);else if(A.key==="base"){let w=I1(A.batch,$1);X2.push(w)}else if(p.includes(A.key)||E1.includes(A.key)){let w=p.includes(A.key),n=I1(A.batch,H1);if(e1.set(A.key,n),n.visible=w&&!s1.showing(A.key),w)S2(A.key,!0);let e=H7(K[A.key],A.key,H);if(e){let w1=new T1.Mesh(e,H1);w1.renderOrder=i8,n.add(w1)}j1()}X()}if(A.done){if(A.key==="full")return;if(A.key==="base"){if(!U1)U1=!0,U(),Z2();if(J.full&&!t2)t2=!0,H3.then(T2)}else y.delete(A.key);V2()}}let t2=!1,K8=!1,b2=0;function T2(){if(V1)return;J.full().then((A)=>{if(!V1)O2.postMessage({key:"full",compressed:A,groups:[...N2.values()],merged:!0})},e2)}function e2(A){if(V1)return;if(++b2<3)setTimeout(T2,i3(b2));else console.warn("Full overview",H,A?.message||A)}function Y1({batch:A,ranges:w,boxes:n}){if(V1||!A||K8)return;K8=!0;for(let e of X2)$.remove(e),e.geometry.dispose();if(X2.length=0,W)$.remove(W),W.geometry.dispose(),W=null;k.clear(),r.clear(),N1(),g(A,w,n),W.visible=j;for(let e of X2)e.visible=!j;j1(),X()}H2(),J.geometry.then(({blob:A,error:w})=>{if(w){console.error("Overview geometry",H,w),I();return}B2={key:"base",compressed:A,groups:[...N2.values()],merged:!0},O2.postMessage(B2)});let F1=Q2.reduce((A,w)=>A.union(w),new T1.Box3),M2=null;function P2(){return M2??=J.appearance().then((A)=>{if(!A||V1)return;if(v){for(let w of A.atlas.textures)w.dispose();return}c(A.atlas),v=A.full,X()}),M2}J.geometry=null;let F2=!1;function k2(){if(F2||!p1||V1)return;F2=!0,queueMicrotask(()=>{if(F2=!1,!V1)u2.update(...p1)})}let u2={inView(A){return A.updateMatrixWorld(),i.setFromProjectionMatrix(D1.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse)),i.intersectsBox(F1)},requestAppearance:P2,surfaces(){return W?{position:W.geometry.getAttribute("position").array,owner:W.geometry.getAttribute("owner").array,models:K}:null},setWide(A){if(j=A,!W||W.visible===A)return;W.visible=A;for(let w of X2)w.visible=!A},shadowPass(A){if(!W)return;if(j){if(A)W.layers.enable(2);else W.layers.disable(2);return}W.visible=A;for(let w of X2)w.visible=!A;if(A)W.layers.enable(2);else W.layers.disable(2)},update(A,w,n,e){if(p1=[A,w,n,e],D1.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),i.setFromProjectionMatrix(D1),!M2&&i.intersectsBox(F1))b3.then(P2);let w1=n/Math.max(1,w.clientHeight);if(U1&&w1<1.5)N(i);if(K1.copy(Y2).project(A),Y2.copy(A.position),Math.hypot(K1.x,K1.y)<2)A2.set(-K1.x,-K1.y);else A2.set(0,0);if(A2.lengthSq()>0.000001)A2.normalize();a1.makeScale(0.5555555555555556,0.5555555555555556,1),a1.elements[12]=-A2.x*0.35,a1.elements[13]=-A2.y*0.35,v1.setFromProjectionMatrix(a1.multiply(D1));let d1=[],h1=[];for(let n1=0;n1<K.length;n1++){let f2=K[n1];if(_1.has(n1)||j2.has(n1)||!v1.intersectsBox(Q2[n1]))continue;let g8=V[n1]*w.clientHeight/n,u8=q1.has(n1),$8=f2.id===e;if(g8<(u8?58:62)&&!$8)continue;K1.fromArray(f2.origin).project(A);let J8=Math.hypot(K1.x,K1.y);if(!i.intersectsBox(Q2[n1])){h1.push([g8/(1+0.8*J8)*(1+0.6*Math.max(0,(K1.x*A2.x+K1.y*A2.y)/Math.max(J8,0.001))),n1]);continue}d1.push([$8?1/0:g8,n1,u8])}d1.sort((n1,f2)=>f2[0]-n1[0]),h1.sort((n1,f2)=>f2[0]-n1[0]);let{triangleBudget:L2,nearModels:l1,textureSize:I2}=n2(),d2=I2>=1024;p=[];let o2=0;if(m)d1.length=h1.length=0;for(let[,n1]of d1){if(p.length&&(o2+K[n1].detail>L2||p.length>=l1))continue;p.push(n1),o2+=K[n1].detail}E1=[];let h2=0;for(let[,n1]of h1){if(E1.length>=l1/2||h2+K[n1].detail>L2*0.5)break;E1.push(n1),h2+=K[n1].detail}let _8=new Set(p);if(q1=_8,d2&&U1&&!v&&Date.now()>=Q1)Q1=1/0,_3.then(()=>z0(H,_,"","low")).then((n1)=>{if(V1)return;c(n1),v=!0,X()}).catch(()=>{Q1=Date.now()+30000});if(U1&&!L)L=!0,_3.then(()=>{if(V1)return;let n1=y5();if(n1.albedo!=="materials-preview")J1(n1.albedo,"art/3d/"+n1.albedo+".webp",(f2)=>{x.palette.value=f2});if(n1.normal)J1(n1.normal,"art/3d/"+n1.normal+".webp",(f2)=>{x.paletteNormal.value=f2,G1(x.paletteDetail)})});if(U1&&o&&!x.masonryReady.value&&!z)z=!0,_3.then(()=>h3("campus-masonry")).then((n1)=>{if(V1)return;x.masonry.value=n1,G1(x.masonryReady),X()}).catch(()=>{}).finally(()=>{z=!1});let f8=null,C2=1/0;if(w1<0.125)for(let n1 of p){if(!K[n1].parts)continue;K1.fromArray(K[n1].origin).project(A);let f2=K[n1].id===e?0:Math.hypot(K1.x,K1.y)*(s1.showing(n1)?0.8:1);if(f2<0.9&&f2<C2)C2=f2,f8=n1}s1.update(f8);let P8=performance.now(),O8=new Set(E1);for(let n1 of p)r1[n1]=P8;let y8=[...e1.keys()].filter((n1)=>!_8.has(n1)&&!S1.has(n1)).sort((n1,f2)=>O8.has(f2)-O8.has(n1)||r1[f2]-r1[n1]),w8=0,r8=L2*(Q8.tier==="low"?0.6:1);for(let n1 of y8)if((w8+=K[n1].detail)>r8)E2(n1);a1.makeScale(0.7407407407407407,0.7407407407407407,1),$2.setFromProjectionMatrix(a1.multiply(D1));for(let[n1,f2]of e1){let g8=_8.has(n1)||i.intersectsBox(Q2[n1])?0:$2.intersectsBox(Q2[n1])?2:1;S2(n1,_8.has(n1),g8),f2.visible=(_8.has(n1)||B[n1]>0)&&!s1.showing(n1)}V2()},inspect(A){let w=K.findIndex((n)=>n.id===A);return{index:w,replaced:_1.has(w),mask:B[w],near:e1.has(w),nearVisible:e1.get(w)?.visible,parts:s1.showing(w),partMeshes:s1.meshes().length,desired:p.includes(w),ahead:E1.includes(w),pending:[...y]}},debugLevel(A){for(let[w,n]of e1)B[w]=A===null?q1.has(w)?255:0:A,n.visible=B[w]>0&&!s1.showing(w);S1.clear(),G.needsUpdate=!0,j1(),X()},streaming(){let A=(w)=>[...w].map((n)=>K[n].id);return{atlas:v?"full":x.faceReady.value>0?"preview":"none",desired:A(p),ahead:A(E1),near:A(e1.keys()),pending:A(y),failed:A(P1),triangles:p.reduce((w,n)=>w+K[n].detail,0),inView:K.map((w,n)=>[w.id,v1.intersectsBox(Q2[n]),i.intersectsBox(Q2[n]),Math.round(V[n]*p1[1].clientHeight/p1[2]),w.detail,B[n],_1.has(n),w.file,w.bounds.map((e)=>Math.round(e))]).filter((w)=>w[2]).map((w)=>w.join("|"))}},level(A){let w=K.findIndex((n)=>n.id===A);if(w<0||_1.has(w)||S1.has(w)||s1.showing(w)||s1.requested()===w)return null;return B[w]===255&&e1.get(w)?.visible?"near":B[w]===0?"far":null},yieldTo(A){let w=K.findIndex((n)=>n.id===A);if(w<0||j2.has(w))return;j2.add(w),k2()},replace(A,w,n=0){let e=K.findIndex((d1)=>d1.id===A);if(e<0)return!1;j2.delete(e);let w1=w&&n?u2.level(A):null;if(w1){if(_1.add(e),p=p.filter((d1)=>d1!==e),q1.delete(e),w1==="far")E2(e);if(w1==="near")Z1(e,!0),S1.set(e,{from:255,to:0,start:performance.now(),duration:n,done:()=>{if(_1.has(e))E2(e),B[e]=255,G.needsUpdate=!0,j1()}});else S1.set(e,{from:0,to:255,start:performance.now(),duration:n,done:()=>{if(_1.has(e))Z1(e,!0),j1()}});if(j1(),!b1)b1=requestAnimationFrame(y1);return X(),k2(),!0}if(w){if(_1.add(e),S1.delete(e),p=p.filter((d1)=>d1!==e),q1.delete(e),E2(e),B[e]=255,s1.showing(e)||s1.requested()===e)s1.update(null);Z1(e,!0)}else _1.delete(e),S1.delete(e),B[e]=0,Z1(e,!1);return G.needsUpdate=!0,j1(),X(),k2(),!0},clip(A,w,n){let e=K.findIndex((w1)=>w1.id===A);if(e<0)return!1;if(i1=i1.filter((w1)=>w1.owner!==e||!w.includes(w1.box)),n)for(let w1 of w)i1.push({owner:e,box:w1});if(i1.length>8)console.warn("Too many clip boxes",i1.length);return i1.slice(0,8).forEach((w1,d1)=>{x.clipLo.value[d1].fromArray(w1.box,0),x.clipHi.value[d1].fromArray(w1.box,3),x.clipOwner.value[d1]=w1.owner}),x.clipCount.value=Math.min(8,i1.length),R1(e),j1(),X(),!0},pick(A){let w=A.intersectObjects([...e1.values()].filter((n)=>n.visible).concat(s1.meshes(),X2),!1);for(let n of w){let e=n.object.geometry.getAttribute("owner").getX(n.face.a);if((n.object===W||X2.includes(n.object))&&B[e])continue;return{id:K[e].id,distance:n.distance}}}};return u2}function q7($,J,X,U,I){let Y=Math.ceil(2*U/1.5),H=J-U,Q=X-U,M=new Float32Array(Y*Y).fill(-1e4),D=new Float32Array(Y*Y).fill(-1e4),_=new Float32Array(Y*Y).fill(1e4),K=(B,G)=>[Math.floor((B-H)/1.5),Math.floor((G-Q)/1.5)],N=(B,G,C,F,q,P)=>{let[O,S]=K(B,G),[T,z]=K(C,F);for(let L=Math.max(0,S);L<=Math.min(Y-1,z);L++)for(let o=Math.max(0,O);o<=Math.min(Y-1,T);o++){if(P&&!P(H+(o+0.5)*1.5,Q+(L+0.5)*1.5))continue;let x=L*Y+o;if(q>M[x])M[x]=q}};for(let{position:B,owner:G,models:C}of $.meshes){let F=new Uint8Array(C.length);C.forEach((q,P)=>{if(I.has(q.id))F[P]=1});for(let q=0;q+8<B.length;q+=9){let P=B[q],O=B[q+2],S=B[q+3],T=B[q+5],z=B[q+6],L=B[q+8],o=Math.min(P,S,z),x=Math.max(P,S,z),t=Math.min(O,T,L),W1=Math.max(O,T,L);if(x<H||o>H+Y*1.5||W1<Q||t>Q+Y*1.5)continue;if(F[G[q/3]])continue;let h=(S-P)*(L-O)-(z-P)*(T-O);if(Math.abs(h)<0.0001)continue;let u=Math.max(B[q+1],B[q+4],B[q+7]);if(x-o<1.5&&W1-t<1.5){N(o,t,x,W1,u);continue}let J1=Math.sign(h);N(o,t,x,W1,u,(v,Q1)=>J1*((S-P)*(Q1-O)-(v-P)*(T-O))>=-0.6&&J1*((z-S)*(Q1-T)-(v-S)*(L-T))>=-0.6&&J1*((P-z)*(Q1-L)-(v-z)*(O-L))>=-0.6)}}for(let{id:B,bounds:G}of $.boxes||[]){if(I.has(B))continue;let C=(G[3]-G[0])*0.08,F=(G[5]-G[2])*0.08;N(G[0]+C,G[2]+F,G[3]-C,G[5]-F,G[4])}for(let[B,G,C,F,q]of $.trees||[]){if(Math.abs(B-J)>U+q||Math.abs(G-X)>U+q)continue;let[P,O]=K(B-q,G-q),[S,T]=K(B+q,G+q);for(let z=Math.max(0,O);z<=Math.min(Y-1,T);z++)for(let L=Math.max(0,P);L<=Math.min(Y-1,S);L++){let o=H+(L+0.5)*1.5-B,x=Q+(z+0.5)*1.5-G;if(o*o+x*x>q*q)continue;let t=z*Y+L;D[t]=Math.max(D[t],C),_[t]=Math.min(_[t],F)}}return{n:Y,x0:H,z0:Q,solid:M,crown:D,crownLow:_}}function C3($,J,X,U,I=!0,Y=null){let H=Math.PI/180,Q=Math.cos(U*H),M=[Math.sin(X*H)*Q,Math.sin(U*H),Math.cos(X*H)*Q],[D,_,K,N,B,G]=J,C=Math.max(1,B-_),F=[],q=(h,u,J1,v,Q1,G1)=>{let c=h*M[0]+u*M[2];if(c<0.12)return;for(let M1=0;M1<5;M1++)for(let[$1,H1]of[[0,2],[0.3,1.2],[0.65,0.7]]){let b=(M1+0.5)/5,B1=Math.min(1.5,C*0.3);F.push([J1+(Q1-J1)*b+h*0.6,_+B1+(C-B1)*$1*0.9,v+(G1-v)*b+u*0.6,c*H1])}};q(0,1,D,G,N,G),q(0,-1,D,K,N,K),q(1,0,N,K,N,G),q(-1,0,D,K,D,G);for(let h=0;h<3;h++)for(let u=0;u<3;u++)F.push([D+(N-D)*(h+0.5)/3,B+0.3,K+(G-K)*(u+0.5)/3,0.35]);if(Y)for(let h of[-3,0,3])for(let u of[1.2,3.5,Math.min(C,8)]){let J1=Y[0]+M[2]*h+M[0]*0.8,v=Y[1]-M[0]*h+M[2]*0.8;F.push([J1,_+u,v,3])}let{n:P,x0:O,z0:S,solid:T,crown:z,crownLow:L}=$,o=-1e4;for(let h=0;h<T.length;h++){if(T[h]>o)o=T[h];if(z[h]>o)o=z[h]}let x=1.0499999999999998/Math.max(0.2,Math.hypot(M[0],M[2])),t=0,W1=0;for(let[h,u,J1,v]of F){let Q1=0;for(let G1=x;;G1+=x){let c=h+M[0]*G1,M1=u+M[1]*G1,$1=J1+M[2]*G1;if(M1>o)break;let H1=Math.floor((c-O)/1.5),b=Math.floor(($1-S)/1.5);if(H1<0||b<0||H1>=P||b>=P)break;let B1=b*P+H1;if(M1<T[B1]+2){Q1=1;break}if(I&&M1<z[B1]&&M1>L[B1]){if(Q1+=0.3,Q1>=1){Q1=1;break}}}t+=Q1*v,W1+=v}return W1?t/W1:0}var s3=35,r3=20,g0=14,v0=24;function T7($,J,X,U,{turn:I=!0,maxPitch:Y=s3,turnLimit:H=45,trees:Q=!0,entrance:M=null}={}){let D=I?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((N)=>Math.abs(N)<=H):[0],_=[U];for(let N=Math.ceil((U+1)/5)*5;N<=Y;N+=5)_.push(N);let K={azimuth:X,pitch:U,hidden:C3($,J,X,U,Q,M),cost:0};if(K.cost=K.hidden,K.hidden<0.08)return K;for(let N of D)for(let B of _){if(!N&&B===U)continue;let G=C3($,J,X+N,B,Q,M),C=G+0.0045*Math.abs(N)+0.006*(B-U);if(C<K.cost)K={azimuth:X+N,pitch:B,hidden:G,cost:C}}return K}function R7($,J,X,{entrance:U=null,aspect:I=1,free:Y=1,shift:H=0,low:Q=0.22,extent:M=0,least:D=22,wall:_=0,roof:K=1,over:N=K}={}){let B=J*Math.PI/180,G=X*Math.PI/180,C=Math.sin(B),F=Math.cos(B),q=Math.cos(B),P=-Math.sin(B),O=($[0]+$[3])/2,S=($[2]+$[5])/2,T=($[3]-$[0])/2,z=($[5]-$[2])/2,L=O,o=S;if(U)[L,o]=U;else if(Math.max(T,z)>10.5){let x1=0.92*Math.min(Math.abs(C)>0.001?T/Math.abs(C):1e9,Math.abs(F)>0.001?z/Math.abs(F):1e9);L=O+C*x1,o=S+F*x1}let x=0,t=0,W1=0;for(let x1 of[$[0],$[3]])for(let f1 of[$[2],$[5]])for(let Z2 of[$[1],$[4]]){let K2=x1-L,j1=f1-o,f=K2*q+j1*P;x=Math.min(x,f),t=Math.max(t,f),W1=Math.max(W1,-(K2*C+j1*F)*Math.sin(G)+(Z2-$[1])*Math.cos(G))}let u=1.08*Math.min(t-x,U?90:1e9)/Math.max(I,0.8),J1=W1/((0.47+Q)*Y),v=M||Math.max(D,u,Math.min(J1,1.5*Math.max(u,40)*Math.max(1,0.75/Y))),Q1=(_||$[4]-$[1])*Math.cos(G),G1=Math.max(0,W1-Q1),c=H-Q*Y,M1=(x1)=>Math.max(0,(0.5-c)*x1-Q1)/x1,H1=[((x1)=>Math.min(G1/x1,M1(x1)))(v),M1(v)];if(H1[0]>N){if(v=Math.max(D,Math.min(v,Q1/Math.max(0.05,0.5-c-K))),M1(v)>K)c=Math.min(H+0.08,0.5-K-Q1/v)}let b=v*I,B1=Math.max(-b/6,Math.min(b/6,(x+t)/2)),O1=-c*v/Math.max(0.2,Math.sin(G));return{target:[L-C*O1+q*B1,$[1],o-F*O1+P*B1],extent:v,entrance:[L,o],width:t-x,roof:[...H1,M1(v)]}}import*as s2 from"three";function S7([$,J,X,U,I,Y],H){let Q=-U,M=X,D=H($,J),_=I/2,K=Math.max(2,Math.round(I/3.6)),N=[];for(let B=0;B<=K;B++){let G=-_+0.15+(I-0.3)*B/K;for(let C of[-1,1]){let F=C*(Y/2-0.25),q=$+X*G+Q*F,P=J+U*G+M*F;N.push([q,Math.min(D,H(q,P)-0.03),P,G,F])}}return N}var j7={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},q3=48,K3=0.9,a3=1.12,t6=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],z7=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],e6=[0.25,0.2,0.06,0.24,0.28,0.1],x0={...k1,bikeExtras:{value:1},bikeScale:{value:0.05}},$4=`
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
}`,J4=`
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
}`;function Z4(){let $=[],J=[],X=[],U=[];function I(B,G,C,F,q,P,O){let S=[B,G,C,F];for(let T of[0,1,2,0,2,3])$.push(...S[T]),J.push(...q),U.push(P),X.push(...O?O[T]:[0,0])}I([-K3,0,0],[K3,0,0],[K3,a3,0],[-K3,a3,0],[0,0,1],0,[[-K3,0],[K3,0],[K3,a3],[-K3,a3]]);let Y=0.31,H=1.01;I([Y-0.02,H,-0.28],[Y+0.02,H,-0.28],[Y+0.02,H,0.28],[Y-0.02,H,0.28],[0,1,0],1),I([Y+0.02,H-0.025,-0.28],[Y+0.02,H-0.025,0.28],[Y+0.02,H+0.005,0.28],[Y+0.02,H+0.005,-0.28],[1,0,0],1),I([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let Q=0.47,M=0.79,D=0.8,_=0.99,K=0.17;I([Q,D,-K],[M,D,-K],[M,_,-K],[Q,_,-K],[0,0,-1],3),I([M,D,K],[Q,D,K],[Q,_,K],[M,_,K],[0,0,1],3),I([M,D,-K],[M,D,K],[M,_,K],[M,_,-K],[1,0,0],3),I([Q,D,K],[Q,D,-K],[Q,_,-K],[Q,_,K],[-1,0,0],3),I([Q,D,-K],[Q,D,K],[M,D,K],[M,D,-K],[0,1,0],3);let N=new s2.InstancedBufferGeometry;return N.setAttribute("position",new s2.Float32BufferAttribute($,3)),N.setAttribute("normal",new s2.Float32BufferAttribute(J,3)),N.setAttribute("uv",new s2.Float32BufferAttribute(X,2)),N.setAttribute("part",new s2.Float32BufferAttribute(U,1)),N}function K4($,J){let X=[],U=[],I=[],Y=[0.3,0.72,0.74],H=[0.17,0.55,0.47];for(let[M,D,_,K,N,B]of $){let G=-K,C=_,F=J(M,D),O=(h,u,J1)=>[M+_*h+G*u,F+J1,D+K*h+C*u],S=(h)=>2.3+0.55*Math.cos(Math.PI*h/B),T=(h,u,J1,v)=>{let Q1=[u[0]-h[0],u[1]-h[1],u[2]-h[2]],G1=[J1[0]-h[0],J1[1]-h[1],J1[2]-h[2]],c=[Q1[1]*G1[2]-Q1[2]*G1[1],Q1[2]*G1[0]-Q1[0]*G1[2],Q1[0]*G1[1]-Q1[1]*G1[0]],M1=Math.hypot(...c)||1;if(c[1]<0)c.forEach(($1,H1)=>c[H1]=-c[H1]);for(let $1 of[h,u,J1])X.push(...$1),U.push(...v),I.push(c[0]/M1,c[1]/M1,c[2]/M1)},z=(h,u,J1,v,Q1)=>{T(h,u,J1,Q1),T(h,J1,v,Q1)},L=N/2,o=6,x=[...Array(7)].map((h,u)=>-B/2+B*u/6);for(let h=0;h<6;h++){let[u,J1]=[x[h],x[h+1]];z(O(-L,u,S(u)),O(L,u,S(u)),O(L,J1,S(J1)),O(-L,J1,S(J1)),Y)}let t=Math.max(2,Math.round(N/3.6)),W1=S7([M,D,_,K,N,B],J);for(let h=0;h<=t;h++){let u=-L+0.15+(N-0.3)*h/t;for(let J1 of[0,1]){let[,v,,,Q1]=W1[2*h+J1],G1=v-F;z(O(u-0.045,Q1,G1),O(u+0.045,Q1,G1),O(u+0.045,Q1,S(Q1)),O(u-0.045,Q1,S(Q1)),H),z(O(u,Q1-0.045,G1),O(u,Q1+0.045,G1),O(u,Q1+0.045,S(Q1)),O(u,Q1-0.045,S(Q1)),H)}for(let J1=0;J1<6;J1++){let[v,Q1]=[x[J1],x[J1+1]];z(O(u-0.04,v,S(v)-0.12),O(u+0.04,v,S(v)-0.12),O(u+0.04,Q1,S(Q1)-0.12),O(u-0.04,Q1,S(Q1)-0.12),H)}}for(let h of[-1,1]){let u=h*(B/2-0.25);z(O(-L,u,S(u)-0.2),O(L,u,S(u)-0.2),O(L,u,S(u)-0.02),O(-L,u,S(u)-0.02),H)}}let Q=new s2.BufferGeometry;return Q.setAttribute("position",new s2.Float32BufferAttribute(X,3)),Q.setAttribute("color",new s2.Float32BufferAttribute(U,3)),Q.setAttribute("normal",new s2.Float32BufferAttribute(I,3)),Q.computeBoundingSphere(),Q}var X4=()=>new s2.ShaderMaterial({uniforms:k1,vertexColors:!0,side:s2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${Y8}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function t3($){let J=Math.sin($*12.9898)*43758.5453;return J-Math.floor(J)}function k7($,J,X,U){let I=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",Y=new s2.Group;Y.name="street-life",$.add(Y);let H=null,Q=!1,M=null,D=null,_=null,K=null,N=!1,B=null,G="",C=()=>I?null:j7[Q8.tier];function F(){if(Q||H||!C())return;Q=!0,fetch("art/environment/street-life.json").then((T)=>{if(!T.ok)throw Error("street-life");return T.json()}).then((T)=>{if(H=T,q(),B)S(...B)}).catch((T)=>{Q=!1,console.warn("Street life",T)})}function q(){let T=[],z=[],L=[],o=[],x=[];for(let[J1,v,Q1,G1,c,M1,$1,H1,b]of H.rows){let B1=e6[M1]??0.25;for(let O1=0;O1<c;O1++){let x1=t3(H1*31.7+O1*7.13+J1*0.01);if(x1>$1)continue;let f1=t3(x1*91.3+O1),Z2=t3(f1*57.1+H1),K2=J1+Q1*O1*H.pitch+(Z2-0.5)*0.08,j1=v+G1*O1*H.pitch,f=b+(f1-0.5)*0.32+(Z2<0.08?Math.PI:0),a=(f1-0.5)*0.24,m1=K2+Math.cos(b)*a,C1=j1+Math.sin(b)*a;T.push(m1),z.push(C1),L.push(X(m1,C1)),o.push(f);let W2=t3(H1*3.1+Math.floor(O1/6)*17.7),O2=W2<B1,B2=O2?t6[Math.floor(W2/B1*3)%3]:z7[Math.floor(f1*z7.length*0.999)];x.push(Math.round(B2[0]*255),Math.round(B2[1]*255),Math.round(B2[2]*255),O2||f1>0.62?255:0)}}M={px:Float32Array.from(T),pz:Float32Array.from(z),py:Float32Array.from(L),yaw:Float32Array.from(o),colour:Uint8Array.from(x),count:T.length},D=new Map;for(let J1=0;J1<M.count;J1++){let v=Math.floor(M.px[J1]/q3)+","+Math.floor(M.pz[J1]/q3);if(!D.has(v))D.set(v,[]);D.get(v).push(J1)}let t=Z4(),W1=j7.high.count,h=new s2.InstancedBufferAttribute(new Float32Array(W1*4),4),u=new s2.InstancedBufferAttribute(new Uint8Array(W1*4),4,!0);if(h.setUsage(s2.DynamicDrawUsage),u.setUsage(s2.DynamicDrawUsage),t.setAttribute("iPose",h),t.setAttribute("iColor",u),t.instanceCount=0,_=new s2.Mesh(t,new s2.ShaderMaterial({uniforms:x0,vertexShader:$4,fragmentShader:J4,side:s2.DoubleSide})),_.frustumCulled=!1,_.visible=!1,Y.add(_),H.sheds.length)K=new s2.Mesh(K4(H.sheds,X),X4()),K.layers.enable(2),Y.add(K);O()}function P(T){if(!H||N===T)return;N=T;for(let z of H.hide)for(let L of J)if(L.architecture?.replace(z,T))break}function O(){let T=C();if(K)K.visible=!!T;if(P(!!T),!T&&_)_.visible=!1;G="",U()}function S(T,z){B=[T.clone(),z];let L=C();if(!L){if(_?.visible)_.visible=!1,U();return}if(!H){F();return}let o=z/Math.max(320,innerHeight);if(x0.bikeScale.value=o,z>L.span||o>0.12){if(_.visible)_.visible=!1,U();return}x0.bikeExtras.value=L.extras&&z<260?1:0;let x=z*1.35+20,t=x*0.2,W1=[Math.round(T.x/t),Math.round(T.z/t),Math.round(Math.log2(z)*4),L.count].join("/");if(W1===G){if(!_.visible)_.visible=!0,U();return}G=W1;let h=[],u=Math.floor((T.x-x)/q3),J1=Math.floor((T.x+x)/q3),v=Math.floor((T.z-x)/q3),Q1=Math.floor((T.z+x)/q3);for(let H1=u;H1<=J1;H1++)for(let b=v;b<=Q1;b++){let B1=D.get(H1+","+b);if(!B1)continue;for(let O1 of B1){let x1=Math.hypot(M.px[O1]-T.x,M.pz[O1]-T.z);if(x1<x)h.push(x1,O1)}}let G1=[];for(let H1=0;H1<h.length;H1+=2)G1.push(H1);if(G1.length>L.count)G1=G1.sort((H1,b)=>h[H1]-h[b]).slice(0,L.count);let c=_.geometry,M1=c.attributes.iPose,$1=c.attributes.iColor;G1.forEach((H1,b)=>{let B1=h[H1+1];M1.array.set([M.px[B1],M.py[B1],M.pz[B1],M.yaw[B1]],b*4),$1.array.set(M.colour.subarray(B1*4,B1*4+4),b*4)}),c.instanceCount=G1.length,M1.clearUpdateRanges(),$1.clearUpdateRanges(),M1.addUpdateRange(0,G1.length*4),$1.addUpdateRange(0,G1.length*4),M1.needsUpdate=$1.needsUpdate=!0,_.visible=G1.length>0,U()}return N8(()=>{if(H)O();else F();if(B)S(...B)}),F(),{group:Y,update:S,stats:()=>({loaded:!!H,bikes:M?.count||0,shown:_?.visible?_.geometry.instanceCount:0,sheds:H?.sheds.length||0})}}async function p$($,J,X,U){let I=()=>$.isConnected,Y=(Z)=>$.querySelector("#"+Z),H=Y("orbit-status"),Q=Y("view"),M=Y("view")?.querySelector(".sky-wash"),D=Y("orbit-canvas"),_=Y("place"),K=_2.MathUtils.clamp,N=_2.MathUtils.degToRad,B=_2.MathUtils.radToDeg,G={clientWidth:0,clientHeight:0};function C(){G.clientWidth=Q.clientWidth,G.clientHeight=Q.clientHeight}C();let F=new URLSearchParams(location.search).get("pixel")==="1",q=window.CAMPUS,P=new Map([...window.PKU_BUILDINGS,...q.landscapes,...q.places].map((Z)=>[Z.id,Z])),O=new _2.Raycaster,S=new _2.Vector2,T;function z(Z){X?.(!1,Z)}let L=(Z)=>q8(Z,{tries:2,onRetry:(R,d)=>console.warn("Retrying map data",d,R?.message||R)}),o=i2("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:G8}),x=[k0("art/3d/",o),L(()=>U0()),i2("data/heritage-trees.json",{fetcher:G8}),i2("data/map-names.json",{fetcher:G8}),L(()=>U0("art/tsinghua/")),k0("art/tsinghua/",j3("catalog")),j3("places"),i2("art/environment/scene.json?v=20261203s",{fetcher:G8}),i2("art/environment/water-tiles.json",{fetcher:G8}),L(()=>n5())],t=0,[W1,h,u,J1,v,Q1,G1,c,M1,$1]=await Promise.all(x.map((Z)=>Z.then((R)=>{return U?.(30+Math.round(36*++t/x.length),"正在载入地形与道路"),R})));Promise.all([W1.geometry,Q1.geometry]).then(A5);let H1=W1.catalog,b=Q1.catalog,B1=(Z,R)=>Z>=h.info.bounds[0]&&R>=h.info.bounds[1]&&Z<=h.info.bounds[2]&&R<=h.info.bounds[3],O1={...h,info:{...h.info,labels:[...h.info.labels,...v.info.labels]},height:(Z,R)=>B1(Z,R)?h.height(Z,R):v.height(Z,R),set:(Z,R)=>{h.set(Z,R),v.set(Z,R)}},x1=new Set(b.models.filter((Z)=>Z.outside).map((Z)=>Z.id));for(let Z of G1)if(!P.has(Z.id)&&!x1.has(Z.id))P.set(Z.id,{...Z,campus:"thu"});for(let Z of J1){let R=P.get(Z.id);P.set(Z.id,{...R,...Z,name:Z.guide?Z.name:R?.name||Z.name,aliases:[...new Set([...Z.aliases||[],Z.name,R?.name].filter(Boolean))]})}y7(P),P.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let f1={...f7,...b7(H1)};H1.models=H1.models.filter((Z)=>!f1[Z.id]);for(let Z of Object.keys(f1))P.delete(Z);for(let[Z,R]of[[H1,h],[b,v]])for(let d of Z.models){let L1=o0(d,R);d.origin[1]+=L1,d.bounds[1]+=L1,d.bounds[4]+=L1}try{T=await q8(()=>new _2.WebGLRenderer({canvas:D,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(Z){throw Object.assign(Error("WebGL initialization failed",{cause:Z}),{code:"graphics"})}v7(T.getContext());let Z2=F&&new URLSearchParams(location.search).get("bake")==="1";if(Z2)for(let Z of A3)Object.assign(n2(Z),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(Z2)e3("high","override");T.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let K2=new _2.WebGLRenderTarget(1,1);P5((Z)=>{let R=T.getRenderTarget();T.setRenderTarget(K2);try{return T.compileAsync(Z,f,j1)}finally{T.setRenderTarget(R)}});let j1=new _2.Scene;j1.background=new _2.Color(15197654);let f=new _2.OrthographicCamera(-100,100,100,-100,0.1,1e4),a=new A0(f,D);function m1(Z){a.mouseButtons.LEFT=Z?_2.MOUSE.ROTATE:_2.MOUSE.PAN,a.mouseButtons.RIGHT=_2.MOUSE.ROTATE,Y("pan-mode").setAttribute("aria-pressed",String(!Z)),Y("rotate-mode").setAttribute("aria-pressed",String(Z));let R=F?"拖动平移":Z?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",d=F?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";Q.setAttribute("aria-label",(F?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?d:R+"。滚轮缩放。")),$.querySelector(".hint").textContent=R+"　/　滚轮缩放　/　点击建筑定位"}Y("pan-mode").onclick=()=>m1(!1),Y("rotate-mode").onclick=()=>m1(!0),m1(!1),a.minPolarAngle=N(25),a.maxPolarAngle=N(70),a.screenSpacePanning=!1,a.enableDamping=!1,a.rotateSpeed=0.65,a.zoomSpeed=1.05,a.zoomToCursor=!0;let C1=new Map([...H1.models,...b.models].map((Z)=>[Z.id,Z]));for(let Z of P.values()){let R=Z.members?.map((d)=>C1.get(d)).filter(Boolean);if(R?.length)Z.bounds=[0,1,2].map((d)=>Math.min(...R.map((L1)=>L1.bounds[d]))).concat([3,4,5].map((d)=>Math.max(...R.map((L1)=>L1.bounds[d]))))}for(let Z of H1.models)if(!P.has(Z.id))P.set(Z.id,{id:Z.id,name:"未命名建筑 "+Z.id.split("/").pop(),district:"未命名建筑"});let W2=new Intl.Collator("zh-CN",{numeric:!0}),O2=new Set(q.places.map((Z)=>Z.id)),B2=new Map;for(let Z of[...P.values()].sort((R,d)=>W2.compare(R.name,d.name))){let R=O2.has(Z.id)?"校园地标":Z.district||"建筑";if(!B2.has(R)){let d=document.createElement("optgroup");d.label=R,B2.set(R,d)}B2.get(R).append(new Option(Z.name,Z.id))}if(B2.has("校园地标"))_.append(B2.get("校园地标"));for(let[Z,R]of B2)if(Z!=="校园地标")_.append(R);let D2=!1,X2=null,e1=0,N2=0,K1,D1,i="",v1=!1,$2,a1,Y2,A2,Q2,V,E=Y("place-card"),l=(Z,R)=>[39.992-R/111034.48,116.304+Z/85403.82];function m(Z){let R=P.get(Z),d=C1.get(Z);if(d)return[d.origin[0],d.origin[2]];if(R?.bounds)return[(R.bounds[0]+R.bounds[3])/2,(R.bounds[2]+R.bounds[5])/2];if(R?.point)return R.point;let L1=j2.anchor(R);return[L1.x,L1.z]}function y(Z){let R=P.get(Z);if(!R){E.hidden=!0;return}let d=R.campus==="thu"||(R.district||"").startsWith("清华")?"清华大学":"北京大学",L1=O2.has(R.id)?"校园地标":R.district||"建筑";Y("place-kicker").textContent=L1.includes("清华")||L1.includes("北大")||L1==="校园地标"?L1+" · "+d:d+" · "+L1,Y("place-name").textContent=R.name;let g1=h7(R.name,R.aliases),c1=R.heightNote?"高度 "+R.heightNote:g1.length?"又称 "+g1.join(" · "):"",u1=Y("place-note");u1.textContent=c1,u1.hidden=!c1;let[p2,m2]=l(...m(Z));E.dataset.coords=p2.toFixed(5)+", "+m2.toFixed(5);let w2=Y("place-copy");w2.lastChild.textContent="复制坐标",w2.title=E.dataset.coords,E.hidden=!1}function p(Z){if(Z===i&&E.hidden===!Z)return;if(i=Z,_.value=Z,y(Z),Z)P1(Z)}function E1(){try{let Z=JSON.parse(localStorage.getItem("campus-recent-places-v1")||"[]");return Array.isArray(Z)?Z.filter((R)=>typeof R==="string"):[]}catch{return[]}}function P1(Z){try{localStorage.setItem("campus-recent-places-v1",JSON.stringify([Z,...E1().filter((R)=>R!==Z)].slice(0,5)))}catch{}}Y("place-close").onclick=()=>{p(""),v2(),y1(),clearTimeout(D1),D1=setTimeout(V2,100)},Y("place-locate").onclick=()=>{if(i)F2(i)},Y("place-sun").onclick=()=>{let Z=Y("env-button");if(Z.getAttribute("aria-expanded")!=="true")Z.click()},Y("place-copy").onclick=async()=>{let Z=Y("place-copy"),R=Z.lastChild;try{await navigator.clipboard.writeText(E.dataset.coords),R.textContent="已复制"}catch{R.textContent=E.dataset.coords}clearTimeout(Z._reset),Z._reset=setTimeout(()=>{R.textContent="复制坐标"},1800)},new ResizeObserver(()=>{$.style.setProperty("--place-card-h",(E.hidden?0:E.offsetHeight)+"px")}).observe(E);let V1=new _2.Group;j1.add(V1);let U1=K5(T),r1=j0(j1,[...h.info.trees,...v.info.trees,...c.extraTrees||[],...c.streetTrees||[],...c.avenueTrees||[]],y1,O1.height,c.forms,()=>_1.invalidate(),Q8.tier==="low"?new Set(c.streetTrees||[]):new Set,c.hedges||[]),_1=v5(j1,T,r1,c,O1.height,y1,()=>{clearTimeout(D1),D1=setTimeout(V2,180)},Y,I),i1={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(Z)=>A2?.top(Z)},j2=i5(P,C1,O2,O1,F2,Y("pins"),D,[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")]),I1=()=>200/f.zoom,W=e0(T,M1,y1),j=x7({onLost(){if(delete D.dataset.ready,cancelAnimationFrame(e1),e1=0,W.stop(),Q8.source!=="override"){let Z=A3.indexOf(Q8.tier);if(Z>0)e3(A3[Z-1],"recovery")}z("context")},onRestored(){delete D.dataset.ready,U1.invalidate(),_1.invalidate(),y1()},onGiveUp:()=>z("graphics")});if(Z2)window.__bake={look:(Z,R,d)=>z2(new _2.Vector3(Z,0,R),45,30,d),ready:()=>v1&&Boolean(D.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:T,scene:j1,camera:f,controls:a,env:_1,frames:U1,drawScene:(Z)=>g(Z),render:()=>S2(),motion:(Z)=>{J2=Z}};for(let Z of["input","change"])$.addEventListener(Z,()=>U1.invalidate(),!0);function g(Z){let R=I1(),d=R>900,{farDetail:L1}=n2(),g1=d&&(L1===0||R>1500&&L1<2),c1=!g1?1:L1===0&&R>1500?4:2;h.merge(d,c1),v.merge(d,c1),r1.coarse(g1),Y2?.setWide(d),V?.setWide(d),$2?.setWide(d),a1?.setWide(d),_1.focus(a.target,f);let u1=R>=350;if(u1)$2?.shadowPass(!0),a1?.shadowPass(!0);try{_1.renderShadow(U1.damageDraw)}finally{if(u1)$2?.shadowPass(!1),a1?.shadowPass(!1)}T.render(j1,Z)}function k(){if(v1&&D2&&I()&&!e1)N2=performance.now(),e1=requestAnimationFrame(S2)}let s=0,N1=null,z1=null,Z1=0,r=0,R1=[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")],q1=new Uint8Array(4096),b1=new Map,p1=0;function S1(){let Z=T.getContext();if(!Z||T.getRenderTarget()||N1||typeof Z.fenceSync!=="function"||Z.isContextLost())return;if(Q3()){if(!p1)p1=setTimeout(function c1(){if(p1=Q3()?setTimeout(c1,1000):0,!p1)k()},1000);return}if(z1!==Z)z1=Z,b1.clear();let R=D.getBoundingClientRect(),d=T.getPixelRatio(),L1=[];try{for(let c1 of R1){let u1=c1.getBoundingClientRect();if(!u1.width||u1.bottom<R.top||u1.top>R.bottom||u1.right<R.left||u1.left>R.right)continue;let p2=Math.min(32,Math.max(1,Math.round(u1.width*d))),m2=Math.min(32,Math.max(1,Math.round(u1.height*d))),w2=Math.round((u1.left-R.left+u1.width/2)*d-p2/2),g2=Math.round((R.bottom-u1.bottom+u1.height/2)*d-m2/2),q2=b1.get(c1);if(!q2)q2=Z.createBuffer(),b1.set(c1,q2),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,q2),Z.bufferData(Z.PIXEL_PACK_BUFFER,q1.byteLength,Z.STREAM_READ);else Z.bindBuffer(Z.PIXEL_PACK_BUFFER,q2);Z.readPixels(Math.max(0,w2),Math.max(0,g2),p2,m2,Z.RGBA,Z.UNSIGNED_BYTE,0),L1.push({surface:c1,buffer:q2,w:p2,h:m2})}}catch{return}finally{Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null)}if(!L1.length)return;let g1=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);Z.flush(),N1={gl:Z,sync:g1,jobs:L1,at:performance.now()},setTimeout(A1,40)}function A1(){let{gl:Z,sync:R,jobs:d,at:L1}=N1,g1=performance.now();if(Z.isContextLost()||Z!==T.getContext()){N1=null;return}if(Z.getSyncParameter(R,Z.SYNC_STATUS)!==Z.SIGNALED){if(g1-L1>Y5)Z1=g1+8000,Q0(8000);setTimeout(A1,100);return}if((g1<Z1||Q3())&&g1-r<500){setTimeout(A1,250);return}Z.deleteSync(R),N1=null;let c1=performance.now();try{for(let{surface:u1,buffer:p2,w:m2,h:w2}of d){Z.bindBuffer(Z.PIXEL_PACK_BUFFER,p2),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,q1,0,m2*w2*4);let g2=0,q2=0,M8=0;for(let S8=0;S8<m2*w2*4;S8+=16){let V8=(q1[S8]*0.299+q1[S8+1]*0.587+q1[S8+2]*0.114)/255;g2+=V8,q2+=V8*V8,M8++}let X8=g2/M8,H8=Math.sqrt(Math.max(0,q2/M8-X8*X8)),L8=X8<0.64&&(X8>0.1||H8>0.06);if(window.__orbit)(window.__orbit.chrome??={})[u1.className.split(" ")[0]]={mean:+X8.toFixed(3),sd:+H8.toFixed(3),dense:L8};if(u1.dataset.backdrop==="dense"!==L8)if(L8)u1.dataset.backdrop="dense";else delete u1.dataset.backdrop}}catch{}finally{Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null)}if(performance.now()-c1>50)Z1=performance.now()+8000,Q0(8000)}function y1(){U1.invalidate(),k()}y1.damage=(Z)=>{U1.damage(Z),k()};function S2(){if(e1)B5(performance.now()-N2);if(e1=0,!I())return;if(!j.canDraw(T.getContext()))return;let Z=h.thematic,R=n2(),d=v1&&!Z2&&Q8.tier!=="low"&&Z.envPhysical.value&&Z.water.value&&Z.envIce.value<0.5&&I1()<850&&W.eligible(f)?1-_2.MathUtils.smoothstep(I1(),600,850):0,L1=U1.capture(f,(w2)=>{O1.set("waterMask",!0),k1.envHeightMask.value=1;try{g(w2)}finally{O1.set("waterMask",!1),k1.envHeightMask.value=0}},1,R.msaa,d>0?W.reach(f):0),g1=performance.now();if(r=g1,W.present(f,L1,d),i1.center=a.target,j2.render(f,Q,I1(),i,i1),!J2&&g1-s>280)s=g1,S1();if(!D.dataset.ready)D.dataset.ready="true",H.textContent="",X?.(!0),E5();if(i1.coordinates){let{x:w2,z:g2}=a.target,[q2,M8,X8,H8]=v.info.bounds,L8=w2>=q2&&w2<=X8&&g2>=M8&&g2<=H8;Y("ground-readout").textContent=(116.304+w2/85403.82).toFixed(5)+"° E　"+(39.992-g2/111034.48).toFixed(5)+"° N"+(L8?"　地形约 "+(O1.height(w2,g2)+O1.info.datum).toFixed(1)+" m":"")}let c1=B(a.getAzimuthalAngle()),u1=90-B(a.getPolarAngle()),p2=B(Math.atan2(Math.sin(N(c1)),Math.sin(N(u1))*Math.cos(N(c1))));Y("north").style.transform="rotate("+p2+"deg)";{let w2=Y("angle"),g2=Math.round(u1)+"°";if(w2.value!==g2)w2.value=g2,w2.setAttribute("aria-label","俯角 "+g2),w2.title="俯角 "+g2+"（视线与地面的夹角）"}let m2=F?"":(0.12+0.88*_2.MathUtils.smoothstep(I1(),220,1500)).toFixed(2);if(M&&M.style.opacity!==m2)M.style.opacity=m2;D.dataset.azimuth=c1.toFixed(2),D.dataset.pitch=u1.toFixed(2),D.dataset.span=I1().toFixed(2)}let J2=!1,s1;function E2(){if(!v1||!D2||!I()||K1)return;K1=setTimeout(()=>{if(K1=0,!I())return;f.updateMatrixWorld();let Z=I1()/Math.max(1,G.clientHeight),R=(G.clientWidth+G.clientHeight)*Z;for(let d of[h,v])d.detail(Z,a.target,R);Y2?.detail(Z),$2?.update(f,G,I1(),i),a1?.update(f,G,I1(),i),A2?.update(f,G,I1()),r1.update(a.target,I1(),{azimuth:a.getAzimuthalAngle(),pitch:Math.PI/2-a.getPolarAngle(),aspect:f.right/f.top}),Q2?.update(a.target,I1())},J2?150:85)}function V2(){if(!I())return;let Z=new URLSearchParams;if(_1.write(Z),i)Z.set("place",i);if(Q8.source==="override")Z.set("quality",Q8.tier);Z.set("at",[a.target.x,a.target.y,a.target.z].map((d)=>d.toFixed(1)).join(",")),Z.set("orbit",[B(a.getAzimuthalAngle()),90-B(a.getPolarAngle()),I1()].map((d)=>d.toFixed(1)).join(",")),history.replaceState(null,"","#"+Z),J?.();let R=Y("pixel-link");if(R.setAttribute("data-camera-link",""),R.href="index.html?pixel=1#"+Z,Y("atlas-link").href="pixel.html#"+Z,F)$.querySelector("nav [data-resume=orbit]").href="index.html#"+Z}function v2(){if(X2)X2=null,r1.cut(null)}function H2(){if(X2&&(i!==X2.id||I1()>320||Math.hypot(a.target.x-X2.tx,a.target.z-X2.tz)>45))v2();Z5(f,a,v.info.bounds),k(),E2(),clearTimeout(D1),D1=setTimeout(V2,220)}a.addEventListener("change",H2);function z2(Z,R,d,L1,g1=20){a.maxPolarAngle=N(90-g1);let c1=N(F?45:R),u1=N(F?30:K(d,g1,65)),p2=3600;a.target.copy(Z),f.position.set(Z.x+p2*Math.sin(c1)*Math.cos(u1),Z.y+p2*Math.sin(u1),Z.z+p2*Math.cos(c1)*Math.cos(u1)),f.zoom=K(200/L1,a.minZoom,a.maxZoom),f.updateProjectionMatrix(),a.update(),H2()}let y2=new _2.Vector2;function t2(){if(!I())return;let{clientWidth:Z,clientHeight:R}=G,d=Z/R;f.left=-100*d,f.right=100*d,f.top=100,f.bottom=-100,a.minZoom=200/Math.max(5700,6000/d),a.maxZoom=50;let L1=n2(),g1=F?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,L1.maxDpr,Math.sqrt(L1.pixelBudget/(Z*R)));D.style.imageRendering=F?"pixelated":"auto";let c1=T.getSize(y2);if(T.getPixelRatio()!==g1||c1.x!==Z||c1.y!==R)T.setPixelRatio(g1),T.setSize(Z,R,!1);U1.invalidate(),f.updateProjectionMatrix(),H2()}a.addEventListener("start",()=>{if(clearTimeout(s1),J2)return;J2=!0,$.classList.add("manipulating"),A2?.motion(!0),_1.motion(!0)}),a.addEventListener("end",()=>{clearTimeout(s1),s1=setTimeout(()=>{if(J2=!1,$.classList.remove("manipulating"),A2?.motion(!1),_1.motion(!1),!I())return;E2(),k()},360)});let K8=null,b2=null,T2=null,e2=()=>{return K8??=[...h.info.trees,...v.info.trees,...c.extraTrees||[],...c.streetTrees||[],...c.avenueTrees||[]].map(([,Z,R,d])=>{let L1=O1.height(Z,R);return[Z,R,L1+8.3*d,L1+2.6*d,3.4*d]}),b2??=e8.flatMap((Z)=>Z.replaces.map((R)=>C1.get(R)).filter(Boolean).map((R)=>({id:R.id,bounds:R.bounds}))),{boxes:b2,trees:K8}},Y1=null,F1=null;function M2(Z){if(Y1)return Y1[Z]||null;F1??=i2("data/building-fronts.json").then((R)=>{if(Y1=R,T2&&i===T2.id&&T2.view?.equals(f.position)&&f.zoom===T2.zoom)F2(T2.id)},()=>{Y1={}});return}function P2(Z,R,d){if(!R||Q.clientWidth>=Q.clientHeight)return{};if(Z)return Z.roof?{roof:Z.roof,over:0,...Z.near?{least:Z.near}:{}}:{};return d<=v0+1?{roof:0.25,over:0.2}:{}}function F2(Z){if(Z==="thu/avenue"){h1("avenue");return}let R=P.get(Z),d=R?.bounds?R.members.map((V8)=>C1.get(V8)).filter(Boolean):null,L1=C1.get(Z)||(d?{bounds:R.bounds}:null);if(!R)return;p(Z),T2=null,v2();let g1=e8.find((V8)=>V8.place===Z&&V8.at),c1,u1;if(L1)u1=L1.bounds,c1=d?new _2.Vector3((u1[0]+u1[3])/2,u1[1],(u1[2]+u1[5])/2):new _2.Vector3(...L1.origin);else if(g1){let[V8,v8]=g1.at,d8=O1.height(V8,v8),C8=g1.radius;c1=new _2.Vector3(V8,d8+1,v8),u1=[V8-C8*0.7,d8,v8-C8*0.7,V8+C8*0.7,d8+Math.max(3,Math.min(10,C8*0.6)),v8+C8*0.7]}else c1=j2.anchor(R),u1=[c1.x-3,c1.y-0.5,c1.z-3,c1.x+3,c1.y+3,c1.z+3];let p2=Math.max(0.95,Q.clientWidth/Q.clientHeight),m2=Math.hypot(u1[3]-u1[0],u1[5]-u1[2]),w2=u1[4]-u1[1],g2=Math.max(22,1.24*m2/p2,1.2*(m2*0.48+w2*0.85));if(!L1&&!g1)g2=Z==="relation/21716245"?320:135;let q2=q0(Z)||(d?.length?q0(d[0].id):null);if(q2?.phone&&Q.clientWidth<Q.clientHeight)q2={...q2,...q2.phone};let M8=!q2&&L1&&!d?M2(Z):null,X8=q2?q2.azimuth:M8?M8[2]:L1||g1?0:B(a.getAzimuthalAngle()),H8=q2?q2.tilt:L1||g1?v0:Math.min(45,90-B(a.getPolarAngle())),L8=q2?.look||q2?.front||(M8?M8.slice(0,2):null);if(q2)g2=Math.max(g2,30);if(q2?.extent)g2=q2.extent;let S8=c1;if((L1||g1)&&!F){let V8=[$2?.surfaces(),a1?.surfaces()].filter(Boolean);T2=V8.length<2||M8===void 0?{id:Z}:null;let v8=q7({meshes:V8,...e2()},(u1[0]+u1[3])/2,(u1[2]+u1[5])/2,Math.min(260,Math.max(90,g2*1.6)),new Set([Z,...(d||[]).map((l8)=>l8.id)])),d8=!!(q2||M8);if(!d8&&L1)X8=(u1[3]-u1[0]>=u1[5]-u1[2]?[0,180]:[-90,90]).map((h8)=>[h8,C3(v8,u1,h8,H8,!1)+(h8===0||h8===-90?0:0.04)]).sort((h8,G3)=>h8[1]-G3[1])[0][0];let C8=q2?.tilt<r3,a8=C8?{azimuth:X8,pitch:Math.max(g0,H8)}:T7(v8,u1,X8,K(H8,r3,s3),{turn:!0,maxPitch:s3,turnLimit:q2?30:d8?45:90,trees:!d8,entrance:L8});if(Math.abs(a8.azimuth-X8)>20)L8=null;X8=a8.azimuth,H8=a8.pitch;let j8=n(),U8=R7(u1,X8,H8,{entrance:L8,aspect:Q.clientWidth/Q.clientHeight,free:j8.free,shift:(j8.bottom-j8.top)/2/j8.height,extent:q2?.extent||0,least:q2?30:22,low:q2?.low,wall:q2?.wall,...P2(q2,L1&&!d,H8)});if(window.__orbit)window.__orbit.focus={id:Z,azimuth:X8,pitch:H8,...U8};g2=U8.extent,S8=new _2.Vector3(...U8.target);let U3=q2?.look?q2.front:U8.entrance;i1.focusPin=q2?.front?{id:Z,pt:new _2.Vector3(U3[0],u1[4]+1.3,U3[1])}:null;let T3=C3(v8,u1,X8,H8,!0,U8.entrance);if(C8||T3-C3(v8,u1,X8,H8,!1,U8.entrance)>0.05){let l8=N(X8);X2={id:Z,x:U8.entrance[0],z:U8.entrance[1],dx:Math.sin(l8),dz:Math.cos(l8),r:C8?K(0.45*U8.extent*Q.clientWidth/Q.clientHeight,4,40):K(0.3*U8.width,4,14),tx:U8.target[0],tz:U8.target[2],...C8?{back:6}:{},length:K((C8?20:16)/Math.tan(N(H8)),25,C8?80:60)},r1.cut(X2)}}if(z2(S8,X8,H8,g2,Math.min(r3,H8)),T2)T2.view=f.position.clone(),T2.zoom=f.zoom}let k2=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],u2=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],A=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],w=()=>Q.clientWidth<Q.clientHeight||Q.clientHeight<600;function n(){let Z=Q.getBoundingClientRect(),R=0,d=0;for(let L1 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let g1=L1.getBoundingClientRect();if(!g1.height||g1.bottom<Z.top||g1.top>Z.bottom)continue;if((g1.top+g1.bottom)/2-Z.top<Z.height/2){if(!L1.matches(".location")||w()&&g1.width>0.35*Z.width)R=Math.max(R,g1.bottom-Z.top)}else d=Math.max(d,Z.bottom-g1.top)}if(!E.hidden){let L1=E.getBoundingClientRect(),g1=parseFloat(getComputedStyle(E).translate.split(" ")[1])||0;if(L1.height&&L1.width>0.5*Z.width)d=Math.max(d,Z.bottom-(L1.top-g1)+10)}return{height:Z.height,top:R,bottom:d,free:K((Z.height-R-d)/Z.height,0.45,1)}}function e(Z,{pitch:R,from:d,to:L1,prefer:g1,side:c1,cost:u1,depth:p2=1.06}){let m2=Q.clientWidth/Q.clientHeight,w2=N(R),g2=null,{height:q2,top:M8,bottom:X8,free:H8}=n();for(let a8=d;a8<=L1;a8+=5){let j8=N(a8),U8=[Math.sin(j8)*Math.cos(w2),Math.sin(w2),Math.cos(j8)*Math.cos(w2)],U3=[Math.cos(j8),-Math.sin(j8)],T3=[U8[1]*-Math.sin(j8),U8[2]*Math.cos(j8)-U8[0]*-Math.sin(j8),-U8[1]*Math.cos(j8)],l8=1/0,h8=-1/0,G3=1/0,g3=-1/0;for(let[c0,d0]of Z){let l0=c0*U3[0]+d0*U3[1],n0=c0*T3[0]+d0*T3[2];l8=Math.min(l8,l0),h8=Math.max(h8,l0),G3=Math.min(G3,n0),g3=Math.max(g3,n0)}let p0=Math.max((g3-G3)*p2/H8,(h8-l8)*c1/m2),m0=p0*(1+u1*Math.abs(a8-g1));if(!g2||m0<g2.cost)g2={a:a8,cost:m0,extent:p0,cx:(l8+h8)/2,cy:(G3+g3)/2,xs:U3,up:T3}}let{xs:L8,up:S8,cx:V8}=g2,v8=g2.cy+(M8-X8)/2/q2*g2.extent,d8=L8[0]*S8[2]-L8[1]*S8[0],C8=new _2.Vector3((V8*S8[2]-L8[1]*v8)/d8,0,(L8[0]*v8-V8*S8[0])/d8);z2(C8,g2.a,R,g2.extent)}function w1(){if(p(""),w()){e([...u2,...A],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let Z=Q.clientWidth/Q.clientHeight;e(k2,{pitch:59,from:-40,to:50,prefer:10,side:Z<1?1.1:1.04,cost:Z<1?0.001:0.003})}function d1(){let Z=new URLSearchParams(location.hash.slice(1)),R=f1[Z.get("place")]||Z.get("place"),d=g7(location.hash);if(d)e3(d,"override"),Q8.source="override";if(Z.get("detail")==="lean"||Z.get("detail")==="full")w7(Z.get("detail")==="lean");_1.restore(Z);let L1=Z.get("at")?.split(",").map(Number),g1=Z.get("orbit")?.split(",").map(Number);if(L1?.length===3&&g1?.length===3&&[...L1,...g1].every(Number.isFinite)&&g1[2]>0){p(P.has(R)?R:""),z2(new _2.Vector3(K(L1[0],v.info.bounds[0],v.info.bounds[2]),K(L1[1],-10,100),K(L1[2],v.info.bounds[1],v.info.bounds[3])),g1[0],g1[1],g1[2],K(g1[1],g0,20));return}if(Z.get("view")==="avenue"){h1("avenue");return}if(Z.get("view")==="thu"){h1("thu");return}if(Z.get("view")==="pku"){h1("pku");return}if(Z.get("view")==="all"){w1();return}if(P.has(R)){F2(R);return}w1()}function h1(Z){if(p(""),Z==="all"){w1();return}if(Z==="avenue"){z2(new _2.Vector3(575,0,-950),0,64,Math.max(3470,850*Q.clientHeight/Q.clientWidth));return}if(w()){let R=Q.clientWidth<Q.clientHeight;if(Z==="thu")e(A,{pitch:55,from:-25,to:25,prefer:10,side:R?0.92:1.06,cost:0.002});else e(u2,{pitch:R?60:55,from:-10,to:40,prefer:20,side:R?0.8:1.1,cost:0.002});return}if(Z==="thu")z2(new _2.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*Q.clientHeight/Q.clientWidth));else z2(new _2.Vector3(-130,0,0),38,53,Math.max(1680,2540*Q.clientHeight/Q.clientWidth))}Y("campus-view").onchange=(Z)=>{h1(Z.target.value),Z.target.value=""},h.onChange(y1),v.onChange(y1),j1.add(h.mesh,v.mesh);let L2=0;function l1(){if(L2++,U?.(L2===2?96:85,L2===2?"正在绘制首帧":"正在组装校园建筑"),L2===2){if(_1.invalidate(),v1=!0,T2&&i===T2.id&&T2.view?.equals(f.position)&&f.zoom===T2.zoom)F2(T2.id)}E2(),y1()}$2=w0(V1,W1,y1,l1,z,h.thematic,"art/3d/",I,(Z)=>P.get(Z)?.name),a1=w0(V1,Q1,y1,l1,z,v.thematic,"art/tsinghua/",I,(Z)=>P.get(Z)?.name);for(let[Z,R]of[[$2,H1],[a1,b]])for(let d of R.models)if(d.outside)Z.replace(d.id,!0);if(A2=_7(V1,[{campus:"pku",models:H1.models,architecture:$2},{campus:"thu",models:b.models,architecture:a1}],O1.height,y1,()=>_1.recast()),Q2=k7(j1,[{campus:"pku",architecture:$2},{campus:"thu",architecture:a1}],O1.height,y1),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:$2,thuArchitecture:a1,landmarks:A2,streetLife:Q2,scene:j1,camera:f,terrain:O1.height,catalogs:[H1,b]};Y2=o5(j1,h,y1,O1.height,$1,v.thematic);let I2=C5();V=q5(j1,v,I2,y1),S5(Y2.roads,O1.height,v.info.bounds,v,R5(),y1),Promise.allSettled([$1.heavy,I2,r1.loaded]).then(O5);let d2,o2=new Promise((Z)=>{d2=Z});Promise.all([b3,o2]).then(()=>{let Z=[$2,a1].filter((R)=>R.inView(f)).map((R)=>R.requestAppearance());return Promise.allSettled(Z)}).then(I5),U?.(74,"正在组装校园建筑");{let Z=new _2.WebGLRenderTarget(1,1);T.setRenderTarget(Z),T.compileAsync(j1,f).catch(()=>{}).finally(()=>Z.dispose()),T.setRenderTarget(null)}let h2=Y("zone-legend"),_8=Y("zone-list"),f8=[[h,Y2.data.districts],[v,v.info.districts]].flatMap(([Z,R])=>R.map((d,L1)=>{let g1=[1,3,5].map((u1)=>parseInt(d.color.slice(u1,u1+2),16)/255);Z.thematic.zoneColors.value[L1].set(...g1);let c1=document.createElement("button");return c1.type="button",c1.textContent=d.name,c1.style.setProperty("--zone",d.color),_8.append(c1),c1.setAttribute("aria-pressed","false"),c1.onclick=()=>{_8.querySelectorAll("button").forEach((q2)=>q2.setAttribute("aria-pressed",String(q2===c1))),h.set("activeZone",-1),v.set("activeZone",-1),Z.set("activeZone",L1+1),p("");let[u1,p2,m2,w2]=d.bounds,g2=new _2.Vector3((u1+m2)/2,O1.height(...d.center),(p2+w2)/2);z2(g2,0,64,Math.max((m2-u1)*Q.clientHeight/Q.clientWidth,w2-p2)*1.28+35)},{name:d.name,pt:new _2.Vector3(d.center[0],O1.height(...d.center)+2,d.center[1])}}));function C2(){O1.set("activeZone",0),_8.querySelectorAll("button").forEach((Z)=>Z.setAttribute("aria-pressed","false")),w1()}Y("drive-arrows").onchange=(Z)=>{Y2.guide.visible=Z.target.checked,V.guide.visible=Z.target.checked,y1()},Y("zone-all").onclick=C2,Y("districts").onchange=(Z)=>{let R=Z.target.checked;if(h2.hidden=!R,O1.set("districtView",R),i1.zones=R?f8:null,R)C2();$8(),y1()};let P8=new _2.BufferGeometry,O8=[];for(let[Z,R]of u.points)O8.push(Z,O1.height(Z,R)+0.15,R);P8.setAttribute("position",new _2.Float32BufferAttribute(O8,3));let y8=new _2.Points(P8,new _2.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));y8.visible=!1,y8.renderOrder=3,j1.add(y8),new ResizeObserver(()=>{C(),t2()}).observe(Q),N8(()=>{t2(),E2(),y1()});function w8(Z,R=0){z2(a.target.clone(),B(a.getAzimuthalAngle())+Z,90-B(a.getPolarAngle())+R,I1(),90-B(a.maxPolarAngle))}function r8(Z){f.zoom=K(f.zoom*Z,a.minZoom,a.maxZoom),f.updateProjectionMatrix(),a.update(),H2()}_.onchange=()=>{let Z=_.value;if(Y("find-place").value)Y("find-place").value="",M3();Z?F2(Z):w1()},Y("fit").onclick=w1,Y("north").onclick=()=>w8(-B(a.getAzimuthalAngle())),Y("plus").onclick=()=>r8(1.35),Y("minus").onclick=()=>r8(0.7407407407407407),Y("turn-left").onclick=()=>w8(-45),Y("turn-right").onclick=()=>w8(45);let n1=Y("map-layers"),f2=Y("layers-button"),g8;function u8(Z){if(u3(n1,f2,Z),!Z)return;let R=P.get(i),d=Y("place-evidence");if(d.replaceChildren(),!R?.source)return;g8??=fetch("data/appearance-references.json").then((L1)=>{if(!L1.ok)throw Error(L1.status);return L1.json()}).catch(()=>{return g8=null,{}}),g8.then((L1)=>{let g1=L1[R.id];if(!g1||i!==R.id||n1.hidden||!d.isConnected)return;let c1=document.createElement("p");if(c1.textContent=g1.note+" ",g1.url){let u1=document.createElement("a");u1.href=g1.url,u1.target="_blank",u1.rel="noreferrer",u1.textContent="复核资料",c1.append(u1)}d.querySelector("[data-appearance]")?.remove(),c1.dataset.appearance="",d.append(c1)}),d.append(document.createTextNode(R.name+(R.heightNote?" · "+R.heightNote:"")+"。"+(R.formNote||"")+" "));for(let[L1,g1]of[[R.source,"位置来源"],[R.guide,R.heightNote?"标高依据":"校方导览"],[R.formSource,"立面资料"]]){if(!L1||!/^https?:/.test(L1))continue;let c1=document.createElement("a");c1.href=L1,c1.target="_blank",c1.rel="noreferrer",c1.textContent=g1,d.append(c1," ")}}f2.onclick=()=>u8(f2.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(Z)=>{if(!n1.hidden&&!n1.contains(Z.target)&&!f2.contains(Z.target)&&!(y3()&&Z.target.closest("#orbit-canvas,#pins"))&&!Z.target.closest(".zoom,.orientation"))u8(!1)}),f2.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")u8(!1)}),n1.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")u8(!1),f2.focus()});function $8(){let Z=Number(Y("basemap").value),R=Z===0,d=R&&!i1.contours;Y("terrain-note").hidden=!i1.contours,i1.flat=!d,_1.physical(d&&!Y("districts").checked&&!n1.querySelector("[data-layer=canopyHeights]").checked&&!n1.querySelector("[data-layer=compareWater]").checked),O1.set("baseline",Z),V1.visible=d;let L1=n1.querySelector("[data-layer=roads]").checked;if(Y2.roads.visible=R&&L1,V.roads.visible=d&&L1,Y2.sports.visible=R,V.sports.visible=d,r1.group.visible=d&&Y("trees").checked,Y("trees").disabled=!d,Y("outline-control").hidden=R,Y("baseline-credit").hidden=R,Y("raster-credit").hidden=R,Y("raster-credit").textContent=Z===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",Z===3)Y("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(Z===1)Y("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(Z===2)Y("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";y1()}Y("source-photo").addEventListener("click",()=>{let{x:Z,z:R}=a.target,d=Math.max(55,Math.min(650,I1()*0.54)),L1=[116.304+(Z-d)/85403.82,39.992-(R+d)/111034.48,116.304+(Z+d)/85403.82,39.992-(R-d)/111034.48],g1=new URLSearchParams({bbox:L1.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});Y("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+g1}),Y("imagery-link").addEventListener("click",()=>{let{x:Z,z:R}=a.target,d=new URL("https://www.arcgis.com/apps/mapviewer/index.html");d.search=new URLSearchParams({basemap:"satellite",center:[116.304+Z/85403.82,39.992-R/111034.48].map((L1)=>L1.toFixed(6)).join(","),level:"18"}),Y("imagery-link").href=d.href}),Y("basemap").onchange=$8,Y("outlines").onchange=(Z)=>{O1.set("outlines",Z.target.checked),y1()},Y("trees").onchange=$8,Y("name-density").onchange=(Z)=>{i1.density=Z.target.value,y1()},Y("history-trees").onchange=(Z)=>{y8.visible=Z.target.checked,Y("history-legend").hidden=!y8.visible,y1()},Y("coordinates").onchange=(Z)=>{i1.coordinates=Z.target.checked,Y("ground-readout").hidden=!Z.target.checked,Y("map-centre").hidden=!Z.target.checked,y1()},Y("laser-points").onchange=(Z)=>{i1.laser=Z.target.checked,y1()};for(let Z of n1.querySelectorAll("[data-layer]"))Z.onchange=()=>{let R=Z.dataset.layer;if(O1.set(R,Z.checked),R==="roads")Y2.roads.visible=Z.checked&&Number(Y("basemap").value)===0,V.roads.visible=Y2.roads.visible&&!i1.contours;if(R==="contours")i1.contours=Z.checked,Y("height-legend").hidden=!Z.checked,$8();if(R==="canopyHeights"||R==="compareWater")$8();if(R==="canopyHeights")Y("canopy-legend").hidden=!Z.checked;if(R==="compareWater")Y("water-legend").hidden=!Z.checked;y1()};Y("contour-step").onchange=(Z)=>{i1.interval=Number(Z.target.value),O1.set("interval",i1.interval),n1.querySelector("[data-layer=contours]").checked=!0,O1.set("contours",!0),i1.contours=!0,Y("height-legend").hidden=!1,$8(),y1()};let J8=Y("find-place"),c8=[..._.options].filter((Z)=>Z.value),X3=new Map(c8.map((Z)=>[Z.value,Z])),p7=(Z)=>!!e8.find((R)=>R.place===Z||R.replaces.includes(Z)||R.clip?.model===Z)||!!P.get(Z)?.members?.some((R)=>e8.some((d)=>d.replaces.includes(R))),m7=u7(c8.map((Z)=>P.get(Z.value)||{id:Z.value,name:Z.textContent}),{landmark:p7,featured:(Z)=>O2.has(Z.id)||!!Z.major,locate:(Z)=>{let R=C1.get(Z.id),d=R?R.origin:j2.anchor(Z);return R?[d[0],d[2]]:[d.x,d.z]}}),c7=(Z,R,d)=>{let L1=!1;for(let g1=0,c1=Z.length-1;g1<Z.length;c1=g1++){let[u1,p2]=Z[g1],[m2,w2]=Z[c1];if(p2>d!==w2>d&&R<(m2-u1)*(d-p2)/(w2-p2)+u1)L1=!L1}return L1},d7=()=>{let{x:Z,z:R}=a.target;return{campus:c7(A,Z,R)?"thu":"pku",at:[Z,R]}},b0={thu:"清华",pku:"北大"},N3=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),Z8=Y("place-matches"),$0=new Map(c8.map((Z)=>[Z,Z.parentElement])),w3=!1;function f0(Z){if(!Z)return;if(J8.value="",Z8.hidden=!0,M3(),F2(Z.value),J8.blur(),Z8.contains(document.activeElement))Q.focus({preventScroll:!0})}function M3(){let Z=J8.value.trim().toLowerCase(),R=d7(),d=Z?m7(Z,R).map((g1)=>X3.get(g1.id)):c8,L1=Z?[]:E1().map((g1)=>X3.get(g1)).filter(Boolean);if(!Z8.hidden)Z8.hidden=!Z&&!L1.length;if((Z||L1.length)&&document.activeElement===J8){Z8.replaceChildren();let g1=new Map;if(!Z)g1.set("最近",L1);for(let c1 of Z?d.slice(0,8):[]){let u1=P.get(c1.value)?.campus==="thu"?"thu":"pku",p2=$0.get(c1).label,m2=u1===R.campus||p2.includes(b0[u1])?p2:p2+" · "+b0[u1];if(!g1.has(m2))g1.set(m2,[]);g1.get(m2).push(c1)}for(let[c1,u1]of g1){let p2=document.createElement("div");p2.className="match-section",p2.setAttribute("role","presentation"),p2.textContent=c1,Z8.append(p2);for(let m2 of u1){let w2=document.createElement("button");w2.type="button",w2.title=m2.textContent,w2.setAttribute("aria-label",m2.textContent+"，"+c1);let g2=document.createElement("i"),q2=document.createElement("span"),M8=document.createElement("b");g2.className="match-glyph",g2.setAttribute("aria-hidden","true"),g2.innerHTML=$5(m2.textContent,$0.get(m2).label),M8.textContent=m2.textContent,q2.append(M8),w2.append(g2,q2),w2.onclick=()=>f0(m2),Z8.append(w2)}}if(Z&&!d.length){let c1=document.createElement("p");c1.textContent="没有匹配的地点",Z8.append(c1)}if(!N3.matches){let c1=J8.closest(".location");Z8.style.top=c1.offsetTop+c1.offsetHeight+8+"px",Z8.style.left=c1.offsetLeft+"px",Z8.style.width=Math.max(c1.offsetWidth,340)+"px"}Z8.hidden=!1}if(!N3.matches||w3){if(Z||w3){for(let g1 of B2.values())g1.replaceChildren();for(let g1 of N3.matches?c8:d)$0.get(g1).append(g1)}w3=!!Z&&!N3.matches,_.options[0].textContent=Z&&!d.length?"没有匹配的地点":"浏览校园",_.value=w3?"":i}return d[0]}function y0(){if(N3.matches&&document.activeElement===J8)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",y0),J8.onfocus=()=>{y0(),M3()},J8.oninput=M3,J8.onkeydown=(Z)=>{if(Z.isComposing)return;if(Z.key==="Enter")f0(M3()),Z.preventDefault();if(Z.key==="ArrowDown"&&!Z8.hidden)Z.preventDefault(),Z8.querySelector("button")?.focus();if(Z.key==="Escape")Z8.hidden=!0,J8.blur()};let u0=(Z)=>{if(!Z8.contains(Z.relatedTarget)&&Z.relatedTarget!==J8)Z8.hidden=!0};J8.addEventListener("focusout",u0),Z8.addEventListener("focusout",u0),Z8.onkeydown=(Z)=>{if(Z.key==="Escape"){J8.focus(),Z8.hidden=!0;return}if(Z.key==="ArrowDown"||Z.key==="ArrowUp"){Z.preventDefault();let R=[...Z8.querySelectorAll("button")],d=R.indexOf(Z.target);(Z.key==="ArrowDown"?R[d+1]:R[d-1]||J8)?.focus()}},N3.addEventListener("change",()=>{Z8.hidden=!0,M3()});let $3=null;D.addEventListener("pointerdown",(Z)=>{$3=Z.isPrimary&&Z.button===0&&!Z.shiftKey?[Z.clientX,Z.clientY]:null}),D.addEventListener("pointercancel",()=>$3=null),D.addEventListener("pointermove",(Z)=>{if($3&&Math.hypot($3[0]-Z.clientX,$3[1]-Z.clientY)>4)$3=null});function h0(Z,R){if(!v1||!V1.visible)return;let d=D.getBoundingClientRect();S.set((Z-d.left)/d.width*2-1,1-(R-d.top)/d.height*2),O.setFromCamera(S,f);let L1=[$2.pick(O),a1.pick(O),A2.pick(O)].filter(Boolean).sort((g1,c1)=>g1.distance-c1.distance)[0];if(L1)F2(L1.id)}D.addEventListener("pointerup",(Z)=>{if($3)h0(Z.clientX,Z.clientY);$3=null});let l7=r0(D,{read:()=>({x:a.target.x,z:a.target.z,heading:B(a.getAzimuthalAngle()),pitch:90-B(a.getPolarAngle()),span:I1()}),apply:(Z)=>z2(new _2.Vector3(Z.x,a.target.y,Z.z),Z.heading,Z.pitch,Z.span),limits:()=>({min:200/a.maxZoom,max:200/a.minZoom}),fixed:()=>F,start:()=>a.dispatchEvent({type:"start"}),end:()=>a.dispatchEvent({type:"end"}),pick:h0});return window.addEventListener("keydown",(Z)=>{if(!I()||Z.target.closest?.("select,input,a,button")||Z.ctrlKey||Z.metaKey)return;switch(Z.key){case"ArrowLeft":w8(-10);break;case"ArrowRight":w8(10);break;case"ArrowUp":w8(0,5);break;case"ArrowDown":w8(0,-5);break;case"+":case"=":r8(1.25);break;case"-":r8(0.8);break;case"Home":w1();break;default:return}Z.preventDefault()}),D.addEventListener("webglcontextlost",(Z)=>{Z.preventDefault(),j.lose()}),D.addEventListener("webglcontextrestored",()=>j.restore()),{resume(Z){let R=new URLSearchParams(location.search).get("pixel")==="1",d=R&&new URLSearchParams(location.search).get("panel")==="weather"&&(!D2||Z);F=R,a.enableRotate=!F,$.classList.toggle("fixed-projection",F),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",F);for(let g1 of $.querySelectorAll("nav a"))if(g1.dataset.resume===(F?"pixel":"orbit"))g1.setAttribute("aria-current","page");else g1.removeAttribute("aria-current");if(F)m1(!1);else m1(Y("rotate-mode").getAttribute("aria-pressed")==="true");if(Y("north").disabled=F,F)document.title="云上校园 · 等距模式";if(_1.resume(),C(),t2(),!D2)z2(new _2.Vector3,40,34,320),D2=!0,Z=!0;if(Z)d1();if(d2(),d&&Y("env-panel").hidden)Y("env-button").click();V2(),E2(),y1()},suspend(){if(l7.cancel(),_1.suspend(),U1.release(),W.release(),clearTimeout(s1),J2=!1,$.classList.remove("manipulating"),A2?.motion(!1),_1.motion(!1),clearTimeout(D1),clearTimeout(K1),K1=0,cancelAnimationFrame(e1),e1=0,u8(!1),Y("env-button").getAttribute("aria-expanded")==="true")Y("env-button").click()},flush:V2}}export{p$ as mountOrbit};
