import{a as e8,b as X5,c as l7,d as o7,e as n7,f as i7,g as s7}from"./app-mnbkwz3q.js";import{la as r3,ma as j8,na as y2,oa as d7}from"./app-hfxnr8w7.js";import{pa as N0,qa as m5,ra as w3,sa as W3,ua as V3,va as M0}from"./app-3k7vrh9e.js";import{Ja as h3,Ka as F3,La as Q8,Ma as l2,Na as p7,Oa as J0,Pa as G8,Qa as m7,Ra as c7,Ta as p3}from"./app-kmnrtnd8.js";import{oc as H1}from"./app-0339bg10.js";function r0($,J){let X=J.info.offsets[$.id]??J.height($.origin[0],$.origin[2]),[U,D,Y,H,Q,W]=$.bounds;if((H-U)*(W-Y)<30&&Q-D<8){let I=[0,0.5,1].flatMap((Z)=>[0,0.5,1].map((N)=>J.height(U+(H-U)*Z,Y+(W-Y)*N))),_=D+X-Math.max(...I);if(_>0.15)X-=_}return X}function a0($,J,X,U,D){let Y=X.heading*Math.PI/180,H=X.span/D,Q=($-U/2)*H,W=(J-D/2)*H/Math.sin(X.pitch*Math.PI/180);return[Q*Math.cos(Y)+W*Math.sin(Y),W*Math.cos(Y)-Q*Math.sin(Y)]}function t0([$,J]){let X=J.x-$.x,U=J.y-$.y;return{x:($.x+J.x)/2,y:($.y+J.y)/2,distance:Math.max(1,Math.hypot(X,U)),angle:Math.atan2(U,X)}}function J6($,J,X){if(X)return"transform";let[U,D]=J.map((Q,W)=>({x:Q.x-$[W].x,y:Q.y-$[W].y})),Y=Math.hypot(U.x+D.x,U.y+D.y)/2,H=Math.hypot(U.x-D.x,U.y-D.y)/2;if(Y>=5&&Y>H*1.4&&U.x*D.x+U.y*D.y>0)return"orbit";if(H>=5)return"transform";return null}function Z6($,J,X,U,D,Y,H,Q){let W={...$},I=J[0],_=X[0];if(X.length===2){if(I=t0(J),_=t0(X),U==="orbit")return W.heading-=(_.x-I.x)*0.3,W.pitch=Math.max(20,Math.min(65,$.pitch-(_.y-I.y)*0.22)),W;W.span=Math.min(Q.max,Math.max(Q.min,$.span*I.distance/_.distance));let B=_.angle-I.angle;if(!D)W.heading+=Math.atan2(Math.sin(B),Math.cos(B))*180/Math.PI}let Z=a0(I.x,I.y,$,Y,H),N=a0(_.x,_.y,W,Y,H);return W.x+=Z[0]-N[0],W.z+=Z[1]-N[1],W}function e0($,{read:J,apply:X,limits:U,fixed:D,start:Y,end:H,pick:Q}){let W=new Map,I=[],_=[],Z=null,N=null,B=0,V=()=>Array.from(W.values());function F(){if(cancelAnimationFrame(B),B=0,!W.size||W.size>2)return;let S=V();if(S.every((A,c)=>A.x===I[c].x&&A.y===I[c].y))return;if(S.length===2){let A=J6(_,S,D());if(A)Z=A,_=S;if(!Z)return}if(S.length===1&&N)return;X(Z6(J(),I,S,Z,D(),$.clientWidth,$.clientHeight,U())),I=S}function P(){I=V(),_=I,Z=null}function L(S){let A=$.getBoundingClientRect();return{x:S.clientX-A.left,y:S.clientY-A.top}}function O(S){if(S.pointerType!=="touch")return;S.stopImmediatePropagation(),F();let A=L(S);if(N=W.size===0?A:null,!W.size)Y();W.set(S.pointerId,A),$.setPointerCapture(S.pointerId),P()}function E(S){if(!W.has(S.pointerId))return;S.stopImmediatePropagation();let A=L(S);if(N&&Math.hypot(N.x-A.x,N.y-A.y)>4)N=null;if(W.set(S.pointerId,A),!B)B=requestAnimationFrame(F)}function R(S){if(!W.has(S.pointerId))return;if(S.stopImmediatePropagation(),S.type==="pointerup")E(S);else N=null;if(F(),W.delete(S.pointerId),P(),!W.size){if(H(),N)Q(S.clientX,S.clientY)}N=null}function T(){cancelAnimationFrame(B),B=0,N=null;let S=[...W.keys()];W.clear(),P();for(let A of S)if($.hasPointerCapture(A))$.releasePointerCapture(A);if(S.length)H()}for(let[S,A]of Object.entries({pointerdown:O,pointermove:E,pointerup:R,pointercancel:R,lostpointercapture:R}))$.addEventListener(S,A,!0);return window.addEventListener("blur",T),{cancel:T}}import*as J8 from"three";var Y3=[-2700,-4200,4400,2400];import*as m2 from"three";var S1={envSun:{value:new m2.Vector3(0,1,0)},envBeam:{value:new m2.Vector3(1,1,1)},envSky:{value:new m2.Vector3(0.7,0.7,0.7)},envGround:{value:new m2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new m2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLandMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new m2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new m2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new m2.Vector4},envPhenology:{value:new m2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new m2.Vector3},envGlow:{value:new m2.Vector3},envFocus:{value:new m2.Vector3},envEye:{value:new m2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envShadowNear:{value:null},envNearMatrix:{value:new m2.Matrix4},envNearInfo:{value:new m2.Vector4(1,0,0,0)},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new m2.Matrix4},envTopInfo:{value:new m2.Vector4(640,200,0,0)},envHeightMask:{value:0}},X6=[0.085,0.16,0.33],Y6=[0.05,0.06,0.07];function K0($,J){let X=Math.max($,-3),U=1/(Math.sin(X*Math.PI/180)+0.15*Math.pow(X+3.885,-1.253));return X6.map((D,Y)=>Math.exp(-(D+Y6[Y]*(1+4*J))*U))}var $5=($,J,X)=>{return $=Math.min(1,Math.max(0,($-J)/(X-J))),$*$*(3-2*$)},X0=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function Y0({alt:$,cloud:J,rain:X,snow:U,haze:D,day:Y,twilight:H,daylight:Q}){let W=(v,m)=>Math.exp(-(((Y-v)/m)**2)),I=W(205,60),_=W(15,50)+W(365,50),Z=0.08+0.1*I-0.03*_+0.6*D+0.15*X,N=K0(60,Z),B=K0(Math.max($,-1),Z).map((v,m)=>(v/N[m])**0.6),V=K0(Math.max($,6),Z).map((v,m)=>(v/N[m])**0.6),F=X0(V),P=[1.42,0.88,0.47],L=1-$5($,-1,7),O=V.map((v,m)=>v/F*(1-L)+P[m]*L),E=$5($,-1,0.6),R=Math.max(X0(B),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),T=0.92+0.06*Q,S=O.map((v)=>T*v*R*E*(1-J*0.94)),A=J*H*(0.3+0.08*Q-0.07*X+0.06*U),c=(0.72-0.14*Q*(1-J))*(1-J)+J,w=[(0.46+0.1*H+0.3*Q)*c+A,(0.55+0.09*H+0.255*Q)*c+A*0.97,(0.69+0.03*H+0.22*Q)*c+A*0.9],u=X0(w),i=Math.min(1,Z*0.9+D*0.6);w=w.map((v,m)=>v*(1-i)+u*[1.03,1,0.96][m]*i);let b=w.map((v,m)=>v*[0.7,0.66,0.56][m]+S[m]*0.16*[1,0.96,0.88][m]);return{beam:S,sky:w,ground:b}}function J5($,J,X){let U=null,D=0,Y=new m2.OrthographicCamera;Y.layers.set(2);let H=new m2.Color(16777215);return{render(Q,W,I,_){if(D!==I)U?.dispose(),U=new m2.WebGLRenderTarget(I,I,{minFilter:m2.NearestFilter,magFilter:m2.NearestFilter,generateMipmaps:!1}),D=I;let Z=new m2.Box3().setFromPoints(W),N=Z.getCenter(new m2.Vector3);Y.position.set(N.x,Z.max.y+10,N.z),Y.up.set(0,0,-1),Y.lookAt(N.x,Z.min.y,N.z),Y.updateMatrixWorld();let B=Math.max(Z.max.x-Z.min.x,Z.max.z-Z.min.z);Object.assign(Y,{left:-B/2,right:B/2,top:B/2,bottom:-B/2,near:1,far:Z.max.y-Z.min.y+20}),Y.updateProjectionMatrix(),J.envTopMatrix.value.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),J.envTopInfo.value.set(B,Y.far-Y.near,0,0);let{background:V,overrideMaterial:F}=Q,P=$.getRenderTarget();Q.background=H,Q.overrideMaterial=X;let L=(O)=>{$.setRenderTarget(O),$.render(Q,Y)};if(_)_(U,L);else L(U);$.setRenderTarget(P),Q.overrideMaterial=F,Q.background=V,J.envTop.value=U.texture},dispose(){U?.dispose(),J.envTop.value=null}}}var Z8=`
#include <packing>
uniform sampler2D envShadow,envLampMap,envCityMap,envLandMap,envTop;
// City map (4 m texels close up): cubic B-spline in four bilinear taps. Read bilinearly, its road,
// campus and land masks drew 45° chamfered stair steps one texel wide wherever a mask edge runs
// across the grid (燕东园 at 60 m and 315 m, r60); the B-spline gives smooth, round contours.
// Mip selection keeps the plain derivatives of uv, so far views read the same.
vec3 citySample(vec3 p){
  vec2 uv=(p.xz-vec2(${e8[0]}.0,${e8[1]}.0))/vec2(${e8[2]-e8[0]}.0,${e8[3]-e8[1]}.0);
  vec2 size=vec2(textureSize(envCityMap,0)),st=uv*size-.5,i=floor(st),f=st-i,f2=f*f,f3=f2*f;
  vec2 w0=(1.-3.*f+3.*f2-f3)/6.,w1=(4.-6.*f2+3.*f3)/6.,w2=(1.+3.*f+3.*f2-3.*f3)/6.,w3=f3/6.;
  vec2 g0=w0+w1,g1=w2+w3,h0=(i-.5+w1/g0)/size,h1=(i+1.5+w3/g1)/size;
  vec2 dx=dFdx(uv),dy=dFdy(uv);
  return g0.y*(g0.x*textureGrad(envCityMap,vec2(h0.x,h0.y),dx,dy).rgb+g1.x*textureGrad(envCityMap,vec2(h1.x,h0.y),dx,dy).rgb)
        +g1.y*(g0.x*textureGrad(envCityMap,vec2(h0.x,h1.y),dx,dy).rgb+g1.x*textureGrad(envCityMap,vec2(h1.x,h1.y),dx,dy).rgb);
}
uniform float envSpan;
// Neutral pale grey: the city around the campuses is concrete and asphalt, not sand.
// Same ink at every zoom: nothing may change colour with the view span. The city's streets are no
// longer inked from the soft road raster (a pale ghost that dissolved away from the campus): they
// are drawn as asphalt from their centrelines (orbit-city-streets.js), so the plane is plain.
// Off the campus ground the city is simplified, not erased (tools/detail/city_blocks.py): its
// ground is a calm neutral pavement grey, lit to the campus granite's tone (it was 12 % lighter in
// ink, ≈ 10 % lit, and stepped visibly where the ground's edge crosses a paved verge: reviewer U8
// at 四通桥's north approach; the plane's flat sceneLight lacks the granite's fill), parks and wood
// a muted grey-green, water a grey blue, and the buildings stand as plain masses on it
// (orbit-city-blocks.js). city-land.webp (4 m, read with the same B-spline as the city map, so its
// edges are smooth curves at any zoom) holds park land (r), water (g) and the region's soft outer
// edge (b); a kilometre past the campuses the plane fades back to the old pale ink. Same ink at
// every zoom: nothing may change colour with the view span.
const vec3 CITY_PALE=vec3(.90,.90,.885),CITY_GROUND=vec3(.484,.479,.466),CITY_PARK=vec3(.47,.52,.43),CITY_WATER=vec3(.50,.58,.61);
// Lake water a step deeper than the old grey blue, which matched the sky haze near the horizon (X7).
const vec3 CITY_LAKE=vec3(.45,.55,.60);
vec3 landSample(vec3 p){
  vec2 uv=(p.xz-vec2(${Y3[0]}.0,${Y3[1]}.0))/vec2(${Y3[2]-Y3[0]}.0,${Y3[3]-Y3[1]}.0);
  if(any(lessThan(uv,vec2(0.))) || any(greaterThan(uv,vec2(1.))))return vec3(0.);
  vec2 size=vec2(textureSize(envLandMap,0)),st=uv*size-.5,i=floor(st),f=st-i,f2=f*f,f3=f2*f;
  vec2 w0=(1.-3.*f+3.*f2-f3)/6.,w1=(4.-6.*f2+3.*f3)/6.,w2=(1.+3.*f+3.*f2-3.*f3)/6.,w3=f3/6.;
  vec2 g0=w0+w1,g1=w2+w3,h0=(i-.5+w1/g0)/size,h1=(i+1.5+w3/g1)/size;
  // Level 0 always: far and grazing views picked a coarser mip, whose 8–16 m texels drew the lake
  // and park edges soft and stepped (reviewer X7); the half-coverage contour is anti-aliased by
  // its own fwidth in cityInk, so the full-resolution field is sharp at every zoom.
  return g0.y*(g0.x*textureLod(envLandMap,vec2(h0.x,h0.y),0.).rgb+g1.x*textureLod(envLandMap,vec2(h1.x,h0.y),0.).rgb)
        +g1.y*(g0.x*textureLod(envLandMap,vec2(h0.x,h1.y),0.).rgb+g1.x*textureLod(envLandMap,vec2(h1.x,h1.y),0.).rgb);
}
vec3 cityInk(vec3 c,vec3 p,bool roads){
  vec3 land=landSample(p);
  // Park and water edges at the half-coverage contour of the smooth field, anti-aliased over a
  // pixel: a crisp curved edge close up instead of a 20 m blur, the same coverage far away.
  vec2 aa=max(fwidth(land.rg)*.7,vec2(.04));
  // A shore line just inside the water (reviewer X7): ~1.5 m, never under a pixel, a shade deeper,
  // so the lakes keep a crisp outline against the haze at every zoom as the campus banks do.
  float shore=1.-smoothstep(.5+aa.y,.5+max(aa.y*3.,fwidth(land.g)/max(length(fwidth(p.xz)),1e-3)*1.5),land.g);
  land.rg=smoothstep(.5-aa,.5+aa,land.rg);
  vec3 ground=mix(mix(CITY_GROUND,CITY_PARK,land.r*.92),CITY_LAKE*(1.-.12*shore),land.g*.92);
  return mix(CITY_PALE,ground,land.b);
}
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
uniform float envDark,envShadowOn,envMapSize,envPhysical,envTier,envAO,envHeightMask;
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
  vec3 ink=cityInk(c,p,roads),lit=sceneLight(ink,p,vec3(0.,1.,0.),.35,.65,1.);
  // The plane stands in for blocks it does not model. Under a low sun the street canyons fall
  // into shade (less open sky) and the walls turned to the sun catch the warm beam: a flat
  // plane under that light came out a neutral mauve-grey at 17:16 where photos of the city
  // read warm. Zero from ~33° up (noon unchanged) and once the disc is down (blue hour, night).
  float low=(1.-smoothstep(.15,.55,envSun.y))*smoothstep(-.02,.04,envSun.y)*(1.-envDark);
  if(low>0.)lit+=ink*low*(envBeam*.15-envSky*.17*(1.-envWeather.x));
  // Lamp pools (pools 1 above) spill off the carriageways onto the plane as on the campus ground
  // (the city's arterial lamps are in the lamp map too, reviewer X2).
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
`;var Q6=40;function Z5($,J,X){let U=new J8.Scene,D=new J8.Camera,Y=new J8.Frustum,H=new J8.Matrix4,Q=J.map(([E,R])=>new J8.Box3(new J8.Vector3(E,-12,R),new J8.Vector3(E+64,20,R+64))),W=matchMedia("(prefers-reduced-motion: reduce)"),I={...S1,frame:{value:null},crop:{value:new J8.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new J8.Matrix4},upUV:{value:new J8.Vector2},ceiling:{value:1},texel:{value:new J8.Vector2(1,1)}},_=new J8.Vector4,Z=new J8.ShaderMaterial({uniforms:I,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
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
      }`}),N=new J8.Mesh(new J8.PlaneGeometry(2,2),Z);N.frustumCulled=!1,U.add(N);let B,V;function F(){clearTimeout(B),cancelAnimationFrame(V)}function P(){if(document.hidden||!I.frame.value)return;if(I.seconds.value=performance.now()/1000,$.render(U,D),I.waves.value>0&&!W.matches)B=setTimeout(()=>{V=requestAnimationFrame(P)},40)}function L(E){return E.updateMatrixWorld(),Y.setFromProjectionMatrix(H.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse)),Q.some((R)=>Y.intersectsBox(R))}function O(){if(F(),!document.hidden)X()}return W.addEventListener("change",O),document.addEventListener("visibilitychange",O),{reach(E){return E.updateMatrixWorld(),_.set(0,1,0,0).applyMatrix4(E.matrixWorldInverse),2*Q6*Math.abs(_.y)},eligible(E){return!W.matches&&!document.hidden&&L(E)},present(E,R,T){F(),I.frame.value=R.texture,I.crop.value.copy(R.crop),I.ceiling.value=R.ceiling??1;let S=R.texture.image;if(S?.width)I.texel.value.set(1/S.width,1/S.height);I.waves.value=T,I.toWorld.value.multiplyMatrices(E.matrixWorld,E.projectionMatrixInverse),_.set(0,1,0,0).applyMatrix4(E.matrixWorldInverse).applyMatrix4(E.projectionMatrix),I.upUV.value.set(_.x*0.5,_.y*0.5),P()},stop:F,release(){F(),I.frame.value=null}}}var f8=($)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+$+"</svg>",H6={gate:f8('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6a3 3 0 0 1 6 0v6"/><path d="M3 20h18"/>'),library:f8('<path d="M5 4.5h4.5a2.5 2.5 0 0 1 2.5 2.5v13a2 2 0 0 0-2-2H5z"/><path d="M19 4.5h-4.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h5z"/>'),water:f8('<path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),food:f8('<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.2 1.3-3.5 3.7-3.5 7v3H17"/>'),sport:f8('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/><path d="M6 6c3 2.5 3 9.5 0 12M18 6c-3 2.5-3 9.5 0 12"/>'),home:f8('<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'),monument:f8('<path d="M10 3h4l1 13H9z"/><path d="M7 16h10v4H7z"/><path d="M5 20h14"/>'),garden:f8('<path d="M12 21v-7"/><path d="M12 14c-4 0-6.5-2.8-6.5-6.5C9.5 7.5 12 10 12 14Z"/><path d="M12 14c4 0 6.5-2.8 6.5-6.5-4 0-6.5 2.5-6.5 6.5Z"/>'),hall:f8('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>'),station:f8('<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9.5 14h.01M14.5 14h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4"/>'),building:f8('<path d="M5 20.5V5.5l7-2v17M12 7.5l7 2v11"/><path d="M8 8h1M8 11h1M8 14h1M15 12h1M15 15h1"/><path d="M3 20.5h18"/>'),road:f8('<path d="M8 3.5 5 20.5M16 3.5l3 17"/><path d="M12 4v2.5M12 10.5v3M12 17.5v3"/>'),pin:f8('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>')},V6=[["station",/站|地铁|出口/],["road",/路$|街$|大道|道路|胡同/],["gate",/[东西南北]门|校门|门$/],["library",/图书馆|书馆|档案馆|书店/],["water",/湖|池|河|塘|泉|溪|水/],["food",/食堂|餐厅|饭|咖啡|面包|超市|小吃|美食/],["sport",/体育|运动|球场|操场|游泳|田径|健身|网球|篮球|足球/],["home",/宿舍|公寓|斋|学生.*楼|家属|住宅|楼群|园区|里$/],["monument",/像$|碑|塔|钟|亭|雕|石舫|华表|日晷/],["garden",/园$|花园|林|山|岛|草坪/],["hall",/讲堂|礼堂|剧院|博物馆|纪念馆|艺术馆|展览|音乐厅/],["building",/楼|馆|院|中心|所|厅|堂|室|部|系/]];function W6($="",J=""){for(let X of[$,J])for(let[U,D]of V6)if(D.test(X))return U;return"pin"}function K5($,J){return H6[W6($,J)]}function Y5($,J,X){let[U,D,Y,H]=X5.bounds,Q=360,W=J.getAzimuthalAngle(),I=J.getPolarAngle(),_=Math.sin(W),Z=Math.cos(W),N=Math.max(0.1,Math.cos(I)),B=Math.sin(I)/N,V=($.right-$.left)/($.top-$.bottom),F=V*Math.abs(Z)+Math.abs(_)/N,P=V*Math.abs(_)+Math.abs(Z)/N,L=Math.min((Y-U-720)/F,(H-D-720)/P),O=Math.min(($.top-$.bottom)/$.zoom,L),E=J.target,R=(v,m,z)=>Math.max(m,Math.min(z,v));E.y=R(E.y,-10,100);let T=O*F/2,S=O*P/2,A=E.y*B*_,c=E.y*B*Z;E.x=R(E.x,Math.max(X[0],U+360+T+A),Math.min(X[2],Y-360-T+A)),E.z=R(E.z,Math.max(X[1],D+360+S+c),Math.min(X[3],H-360-S+c));let w=O*0.65*B+500,u=Math.max(3600,w+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(u).add(E);let i=($.top-$.bottom)/O,b=u+w+400;if(Math.abs($.zoom-i)>0.0000000001||Math.abs($.far-b)>0.001)$.zoom=i,$.far=b,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as P8 from"three";function Q5($){let J=new P8.OrthographicCamera,X=new P8.Matrix4,U=new P8.Matrix4,D=new P8.Vector2,Y=new P8.Vector4,H={texture:null,crop:Y,drawn:!1,ceiling:1},Q=new Map,W=null,I="",_=!1,Z=!1,N=[0,0,0,0],B=[],V=new P8.Vector3;function F(L,O){let E=1/0,R=1/0,T=-1/0,S=-1/0;for(let A of B)for(let c=0;c<8;c++){V.set(c&1?A.max.x:A.min.x,c&2?A.max.y:A.min.y,c&4?A.max.z:A.min.z).applyMatrix4(U);let w=(V.x+1)/2*L,u=(V.y+1)/2*O;E=Math.min(E,w),R=Math.min(R,u),T=Math.max(T,w),S=Math.max(S,u)}return E=Math.max(N[0],Math.floor(E)-2),R=Math.max(N[1],Math.floor(R)-2),T=Math.min(N[2],Math.ceil(T)+2),S=Math.min(N[3],Math.ceil(S)+2),T>E&&S>R?[E,R,T-E,S-R]:null}function P(L){X.copy(U).multiply(L.matrixWorld).multiply(L.projectionMatrixInverse);let O=X.elements;Y.set(O[0],O[5],(1+O[12]-O[0])/2,(1+O[13]-O[5])/2)}return{get damageDraw(){return Boolean(H.damageDraw)},invalidate(){_=!1,B.length=0},damage(L){if(!_)return;for(let O of L)B.push(O.clone())},get scissored(){return N[2]-N[0]<(W?.width||0)||N[3]-N[1]<(W?.height||0)},release(){for(let L of Q.values())L.dispose();Q.clear(),W=null,I="",H.texture=null,_=!1},capture(L,O,E=1,R=4,T=0){if(L.updateMatrixWorld(),$.getDrawingBufferSize(D),E<1)D.set(Math.max(1,Math.round(D.x*E)),Math.max(1,Math.round(D.y*E)));R=Math.min(R,$.capabilities.maxSamples);let S=E+"/"+R;if(S!==I)I=S,_=!1,W=Q.get(I)||null;H.drawn=!1;let A=0.87,c=Math.ceil(D.y*(1/A-1)/2),w=T?Math.ceil(D.y*0.75):0,u=(L.top-L.bottom)/L.zoom/D.y,i=T?Math.min(c+w,Math.max(c,Math.ceil(T/u))):0,b=D.x+2*Math.ceil(D.x*(1/A-1)/2),v=D.y+2*c+w;if(!W){W=new P8.WebGLRenderTarget(b,v,{minFilter:P8.LinearFilter,magFilter:P8.LinearFilter,generateMipmaps:!1,samples:R}),Q.set(I,W);for(let[J1,V1]of Q)if(Q.size>2&&V1!==W)V1.dispose(),Q.delete(J1)}else if(W.width!==b||W.height!==v)W.setSize(b,v),_=!1;if(_)P(L);if(_)Y.z=Math.round(Y.z*b)/b,Y.w=Math.round(Y.w*v)/v;let m=Y.z*b,z=Y.w*v,t=m+Y.x*b,B1=Math.min(v,z+Y.y*v+i),d=16,G1=!_||J.quaternion.angleTo(L.quaternion)>0.000001||Math.abs(Y.x*b/D.x-1)>0.00001||Math.abs(Y.y*v/D.y-1)>0.00001;if(G1||m<N[0]+(T&&N[0]>0?d:0)-0.001||z<N[1]-0.001||t>N[2]-(T&&N[2]<b?d:0)+0.001||B1>N[3]+0.001||z+Y.y*v>N[3]+0.001){J.copy(L),J.left*=b/D.x,J.right*=b/D.x;let J1=L.top+L.bottom+w*(L.top-L.bottom)/D.y/L.zoom,V1=(L.top-L.bottom)*(D.y+2*c+w)/D.y/2;J.top=J1/2+V1,J.bottom=J1/2-V1,J.updateProjectionMatrix(),J.updateMatrixWorld(),U.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse);let h=(b-D.x)/2,N1=Z&&G1,I1=T?Math.min(v,2*c+D.y+i):v;if(N1)N.splice(0,4,Math.max(0,h-(T?d:0)),c,Math.min(b,h+D.x+(T?d:0)),T?I1:c+D.y);else N.splice(0,4,0,0,b,I1);let k1=$.getRenderTarget();W.scissor.set(N[0],N[1],N[2]-N[0],N[3]-N[1]),W.scissorTest=N1,$.setRenderTarget(W);try{O(J)}finally{W.scissorTest=!1,W.scissor.set(0,0,b,v),$.setRenderTarget(k1)}_=!0,H.drawn=!0,B.length=0,P(L),Z=!0}else if(B.length){let J1=F(b,v);if(B.length=0,J1){let V1=$.getRenderTarget();W.scissor.set(...J1),W.scissorTest=!0,$.setRenderTarget(W),H.damageDraw=!0;try{O(J)}finally{H.damageDraw=!1,W.scissorTest=!1,W.scissor.set(0,0,b,v),$.setRenderTarget(V1)}H.drawn=!0}Z=!1}else Z=!1;return H.texture=W.texture,H.ceiling=N[3]/v,H}}}import*as v2 from"three";import*as D5 from"three";var H5={"art/3d/campus-first.bin.gz":{revision:"aa456e02c2ac358e",scale:0.06,sha:"73342bfb022f9df9",source:"art/3d/catalog.json",triangles:29545},"art/3d/geography-first.webp":{revision:"07bd14759bd7e4b4",sha:"542c60bfadc7cb0a",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"eea088df6dbe413e",sha:"0cc3fa6020fd0118",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"85965cd9deb3eecf",sha:"381e8d171cccb149",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"ab573e79ba56f412",sha:"bb3e98119291ddaf",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"0e355544d0266bf1",sha:"3848968e363a1bb8",source:"art/tsinghua/terrain.dat"}};var V5=250,f3=0,W5=0,Q0=0,B5=-1/0,j3=new Set;function N5(){B5=performance.now()}function M5(){let $=performance.now();for(let J of j3)if($-J.seen>2000)j3.delete(J);return j3.size>0}function U5($){if($>250)f3=3,W5=performance.now()+Math.min(30000,Math.max(2000,3*$));else f3=Math.max(0,f3-1)}function V0($){Q0=Math.max(Q0,performance.now()+$)}var H0=0;try{new PerformanceObserver(($)=>{for(let J of $.getEntries())if(J.duration>=500)H0=Math.max(H0,J.startTime+J.duration+Math.min(20000,4*J.duration))}).observe({type:"longtask"})}catch{}function Q3(){let $=performance.now();return f3>0&&$<W5||$<Q0||$<H0}function I3($,J,X){if(N6($,J,X)>=X)return j3.delete($),X;return $.seen=performance.now(),j3.add($),$.progress}function N6($,J,X){if($.last===void 0)return $.first=J,$.last=J,$.elapsed=0,$.progress=Q3()?X:0;let U=J-$.last;if(U>250||$.first<=B5)return X;return $.elapsed=($.elapsed||0)+Math.min(50,Math.max(0,U)),$.last=J,$.progress=Math.max($.elapsed,Math.max(0,J-$.first)*X/Math.max(1000,X))}function _8($,J){let X=globalThis.campusEarly,U=X?.get($);if(U)return X.delete($),U;return fetch($,J)}function W0($){let J=H5[$]?.revision;return J?$+"?v="+J:$}function _3($){let J=W0($);return globalThis.campusEarly?.has(J)?J:null}function b3(){let $;return{promise:new Promise((X)=>{$=X}),open:$}}var I5=b3(),_5=b3(),O5=b3(),y3=I5.promise,O8=_5.promise,M6=O5.promise;function E5(){_5.open()}var H3=O8.then(()=>S8()),F5=b3(),O3=F5.promise.then(()=>S8());function A5(){F5.open()}function P5(){I5.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function L5(){O5.open()}var S8=()=>M6.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)})),G5=Promise.resolve();function h8($){let J=G5.then(()=>new Promise((X)=>{if(!M5()||document.hidden){setTimeout(X,0);return}N5(),requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(X,0)))})).then($);return G5=J.catch(()=>{}),J}async function U6($,J=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...J&&{imageOrientation:"flipY"}})}catch{}let X=URL.createObjectURL($);try{let U=new Image;return U.src=X,await U.decode(),U}finally{URL.revokeObjectURL(X)}}async function M8($,{priority:J,cache:X,flipY:U=!1}={}){let D={...J&&{priority:J},...X&&{cache:X}},Y=await(J||X?fetch($,D):_8($));if(!Y.ok)throw Error($+" "+Y.status);let H=await U6(await Y.blob(),U),Q=new D5.Texture(H);return Q.flipY=U&&!(globalThis.ImageBitmap&&H instanceof ImageBitmap),Q.needsUpdate=!0,Q}import*as C8 from"three";function z3($,J,X,U){let D=X.reduce((V,F)=>V+F.position.length/3,0),Y=Object.fromEntries(Object.entries(U).map(([V,F])=>[V,new Float32Array(D*F)])),H=Object.fromEntries(Object.entries(Y).map(([V,F])=>[V,new C8.BufferAttribute(F,U[V])])),Q=()=>{let V=new C8.BufferGeometry;for(let[F,P]of Object.entries(H))V.setAttribute(F,P);return V},W=[],I=Y.position,_=new C8.Vector3,Z=0;for(let V of X){let F=V.position.length/3;for(let[E,R]of Object.entries(Y))R.set(V[E],Z*U[E]);let P=Q();P.setDrawRange(Z,F);let L=P.boundingBox=new C8.Box3;for(let E=Z;E<Z+F;E++)L.expandByPoint(_.fromArray(I,E*3));P.boundingSphere=L.getBoundingSphere(new C8.Sphere);let O=new C8.Mesh(P,J);$.add(O),W.push(O),Z+=F}let N=Q();N.boundingBox=W.reduce((V,F)=>V.union(F.geometry.boundingBox),new C8.Box3),N.boundingSphere=N.boundingBox.getBoundingSphere(new C8.Sphere);let B=new C8.Mesh(N,J);return B.visible=!1,$.add(B),{setWide(V){if(B.visible===V)return;B.visible=V;for(let F of W)F.visible=!V}}}var B0=null;function C5($){B0=$}function r8($,J){if(!B0){J();return}let X=!1,U=()=>{if(!X)X=!0,J()};B0($).then(U,U)}var b8=-1,u3=-0.5,T5=2.5;var q5="art/tsinghua/";async function k3($){return y2(q5+$+".json",{options:{cache:"no-cache"},fetcher:_8})}async function R5(){await O8;let[$,J,X]=await Promise.all([y2(q5+"street-mesh.bin.gz",{read:"blob"}),k3("field-lines"),k3("oneway")]),U=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(U.length%7)throw Error("Incomplete regional pavement mesh");return{packed:U,lines:J,directions:X}}function S5($,J,X,U){let D=new v2.Group,Y=new Map,H=null,Q=!1,W=()=>new v2.BufferGeometry().setAttribute("position",new v2.Float32BufferAttribute([],3)),I=2,_={value:0},Z=new v2.Vector2,N=new v2.MeshBasicMaterial({color:14737102,side:v2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,transparent:!0,depthWrite:!1,blending:v2.CustomBlending,blendEquation:v2.AddEquation,blendSrc:v2.SrcAlphaFactor,blendDst:v2.OneMinusSrcAlphaFactor,blendSrcAlpha:v2.ZeroFactor,blendDstAlpha:v2.OneFactor});N.onBeforeCompile=(P)=>{P.uniforms.linePixel=_,P.vertexShader=P.vertexShader.replace("void main() {",`attribute vec3 across;uniform float linePixel;varying float vCover;
void main() {`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float hw=length(across),need=.5*${I.toFixed(2)}*linePixel;vCover=1.;
        if(hw>0. && hw<need){transformed+=across*(need/hw-1.);vCover=hw/need;}`),P.fragmentShader=P.fragmentShader.replace("void main() {",`varying float vCover;
void main() {`).replace("vec4 diffuseColor = vec4( diffuse, opacity );","vec4 diffuseColor = vec4( diffuse, opacity*vCover );")};let B=new v2.Mesh(W(),N);B.onBeforeRender=(P,L,O)=>{if(!O.isOrthographicCamera){_.value=0;return}let E=P.getRenderTarget(),R=E?E.height:P.getDrawingBufferSize(Z).y;_.value=(O.top-O.bottom)/O.zoom/Math.max(1,R)};let V=new v2.Mesh(W(),new v2.MeshBasicMaterial({color:16772013,side:v2.DoubleSide}));V.visible=!1,D.add(V),$.add(D,B),Promise.all([X,S8()]).then(([P])=>h8(()=>F(P))).catch((P)=>console.error("Regional streets",P));function F({packed:P,lines:L,directions:O}){let E=new v2.ShaderMaterial({uniforms:J.thematic,side:v2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${Z8}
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
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});for(let A=0;A<P.length;A+=7){let c=P[A+6],w=Math.floor(P[A]/24000)+","+Math.floor(P[A+1]/24000);if(!Y.has(w))Y.set(w,{pos:[],kind:[]});let u=Y.get(w);for(let i=0;i<3;i++){let b=P[A+i*2]/100,v=P[A+i*2+1]/100,m=c===1?0.19:c===2?0.11:c===3?0.13:0.23+(c-4)*0.035;u.pos.push(b,J.height(b,v)+m,v),u.kind.push(c)}}if(Y.size)H=z3(D,E,[...Y.values()].map((A)=>({position:A.pos,roadType:A.kind})),{position:3,roadType:1}),H.setWide(Q),D.traverse((A)=>{if(A.isMesh)A.renderOrder=u3});let R=[],T=[];for(let A of L)for(let c=1;c<A.length;c++){let z=function(t,B1){let d=w[0]+(u[0]-w[0])*t+b*B1,G1=w[1]+(u[1]-w[1])*t+v*B1;return[d,J.height(d,G1)+0.06,G1]},w=A[c-1],u=A[c],i=Math.hypot(u[0]-w[0],u[1]-w[1]);if(i<0.01)continue;let b=(u[1]-w[1])*0.09/i,v=(w[0]-u[0])*0.09/i,m=Math.ceil(i/3);for(let t=0;t<m;t++){let B1=t/m,d=(t+1)/m;for(let G1 of[z(B1,-1),z(d,-1),z(d,1),z(B1,-1),z(d,1),z(B1,1)])R.push(...G1);for(let G1 of[-1,-1,1,-1,1,1])T.push(b*G1,0,v*G1)}}B.geometry.dispose(),B.geometry=new v2.BufferGeometry,B.geometry.setAttribute("position",new v2.Float32BufferAttribute(R,3)),B.geometry.setAttribute("across",new v2.Float32BufferAttribute(T,3));let S=[];for(let[A,c,w,u]of O)for(let[i,b]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let v=A+i*w-b*u,m=c+i*u+b*w;S.push(v,J.height(v,m)+0.53,m)}V.geometry.dispose(),V.geometry=new v2.BufferGeometry,V.geometry.setAttribute("position",new v2.Float32BufferAttribute(S,3)),U()}return{roads:D,sports:B,guide:V,setWide(P){Q=P,H?.setWide(P)}}}import*as L8 from"three";var j5=1.5;function G6($){let J=new DataView($),X=J.getInt32(0,!0),U=[],D=4;for(let Y=0;Y<X;Y++){let H=J.getUint16(D,!0),Q=J.getUint8(D+2),W=J.getUint8(D+3),I=J.getUint8(D+4),_=J.getUint8(D+5)/8;D+=6;let Z=J.getInt32(D,!0),N=J.getInt32(D+4,!0);D+=8;let B=[[Z/4,N/4]];for(let F=1;F<H;F++)Z+=J.getInt16(D,!0),N+=J.getInt16(D+2,!0),D+=4,B.push([Z/4,N/4]);let V=new Uint8Array($,D,H-1).slice();D+=H-1,U.push({points:B,cls:Q,lanes:W,oneway:I&1,layer:I>>1&7,over:I>>4&1,inner:I>>5&1,link:I>>6&1,half:_,marks:V})}return U}async function z5(){await O8;let $=await y2("art/environment/city-streets.bin.gz",{read:"blob"});return G6(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function k5($,J,X,U,D,Y){let H={...U.thematic,viewport:{value:new L8.Vector2(1,1)},depthScale:{value:0.0001}},Q=new L8.ShaderMaterial({uniforms:H,side:L8.DoubleSide,vertexShader:`
    uniform vec2 viewport;
    attribute vec2 miter;attribute vec4 road;attribute vec3 meta;
    varying vec3 p;varying vec2 lateral;varying vec3 info;varying float along,mark;
    void main(){
      float hw=road.x,side=road.y;
      vec3 m=vec3(miter.x,0.,miter.y);
      vec4 a=projectionMatrix*modelViewMatrix*vec4(position,1.),b=projectionMatrix*modelViewMatrix*vec4(position+m,1.);
      // Pixels per metre across the road (the miter vector is ≥ 1 m long): the ribbon is the
      // carriageway plus a margin of ${j5} px for the fragment shader's box filter.
      float ppm=max(length((b.xy/b.w-a.xy/a.w)*viewport*.5),1e-4);
      float reach=hw+${j5}/ppm;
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
      vec3 lit=surfaceLight(colour,p,up,.42,.82,1.,.90,.02);
      // Sodium-white street light at night (the city plane's own former road glow).
      if(envDark>.01 && envPhysical>.5)lit+=envDark*vec3(.17,.115,.06)*(cls<.5?1.:cls<1.5?.75:.5)*(.55+.45*smoothstep(400.,1600.,envSpan));
      vec3 c=citySample(p);
      vec3 plane=envPhysical>.5?cityGround(c,p,up,false):vec3(.90,.90,.885);
      vec3 colourOut=mix(envHaze,mix(plane,lit,cover),c.b);
      gl_FragColor=vec4(colourOut,waterMask?.97:1.);
      // Margin pixels sit a little behind the carriageway: where ribbons overlap at junctions the
      // solid road wins over a neighbour's soft edge, whatever the draw order.
      gl_FragDepth=gl_FragCoord.z+(1.-cover)*depthScale;
    }`}),W=new L8.Mesh(new L8.BufferGeometry,Q);W.frustumCulled=!1,W.visible=!1;let I=new L8.Vector2;W.onBeforeRender=(Z,N,B)=>{Z.getDrawingBufferSize(I);let V=Z.getRenderTarget();if(V)I.set(V.width,V.height);H.viewport.value.copy(I),H.depthScale.value=0.2/Math.max(1,B.far-B.near)},$.add(W),Promise.all([D,S8()]).then(([Z])=>h8(()=>_(Z))).catch((Z)=>console.error("City streets",Z));function _(Z){let[N,B,V,F]=X,P=[],L=[],O=[],E=[],R=[];for(let S of Z){let A=[],c=[];for(let d=1;d<S.points.length;d++){let[G1,J1]=S.points[d-1],[V1,h]=S.points[d],N1=Math.hypot(V1-G1,h-J1),I1=Math.max(G1,V1)>N-50&&Math.min(G1,V1)<V+50&&Math.max(J1,h)>B-50&&Math.min(J1,h)<F+50,k1=Math.max(1,Math.ceil(N1/(I1?12:400)));for(let v1=d===1?0:1;v1<=k1;v1++)if(A.push([G1+(V1-G1)*v1/k1,J1+(h-J1)*v1/k1]),v1>0)c.push(S.marks[d-1])}if(A.length<2)continue;let w=[0];for(let d=1;d<A.length;d++)w.push(w[d-1]+Math.hypot(A[d][0]-A[d-1][0],A[d][1]-A[d-1][1]));let u=A.map(([d,G1])=>J(d,G1)),i=new Float32Array(A.length);for(let d=1;d<A.length;d++){let[G1,J1]=A[d-1],[V1,h]=A[d],N1=w[d]-w[d-1],I1=Math.ceil(N1/3),k1=0;if(N1<60)for(let v1=1;v1<I1;v1++){let H2=v1/I1;k1=Math.max(k1,J(G1+(V1-G1)*H2,J1+(h-J1)*H2)-(u[d-1]+(u[d]-u[d-1])*H2))}i[d-1]=Math.max(i[d-1],k1),i[d]=Math.max(i[d],k1)}let b=S.half,v=(d,G1)=>{let J1=G1[0]-d[0],V1=G1[1]-d[1],h=Math.hypot(J1,V1)||1;return[J1/h,V1/h]},m=v(A[0],A[1]),z=v(A.at(-2),A.at(-1)),t=[],B1=A.length-1;t.push([A[0][0]-m[0]*b,A[0][1]-m[1]*b,u[0]+i[0],-m[1],m[0],-b]);for(let d=0;d<=B1;d++){let G1=v(A[Math.max(0,d-1)],A[d===0?1:d]),J1=v(A[d===B1?d-1:d],A[Math.min(B1,d+1)]),V1=-(G1[1]+J1[1]),h=G1[0]+J1[0],N1=Math.hypot(V1,h);if(N1<0.001)V1=-G1[1],h=G1[0];else V1/=N1,h/=N1;let I1=Math.max(0.5,V1*-G1[1]+h*G1[0]);t.push([A[d][0],A[d][1],u[d]+i[d],V1/I1,h/I1,w[d]])}t.push([A[B1][0]+z[0]*b,A[B1][1]+z[1]*b,u[B1]+i[B1],-z[1],z[0],w[B1]+b]);for(let d=1;d<t.length;d++){let G1=d===1||d===t.length-1?0:c[d-2],J1=P.length/3;for(let[V1,h,N1,I1,k1,v1]of[t[d-1],t[d]])for(let H2 of[-1,1])P.push(V1,N1,h),L.push(I1,k1),O.push(S.half,H2,v1,G1),E.push(S.lanes,S.oneway,S.cls+4*S.layer+32*(S.over||S.inner)+64*S.link);R.push(J1,J1+1,J1+2,J1+1,J1+3,J1+2)}}let T=W.geometry;T.setAttribute("position",new L8.Float32BufferAttribute(P,3)),T.setAttribute("miter",new L8.Float32BufferAttribute(L,2)),T.setAttribute("road",new L8.Float32BufferAttribute(O,4)),T.setAttribute("meta",new L8.Float32BufferAttribute(E,3)),T.setIndex(R),W.visible=!0,Y()}return{mesh:W}}import*as C2 from"three";function D6($){let J=new DataView($),X=J.getInt32(0,!0),U=[],D=4;for(let Y=0;Y<X;Y++){let H=J.getUint16(D,!0),Q=J.getUint16(D+2,!0)/10,W=[J.getUint8(D+4),J.getUint8(D+5),J.getUint8(D+6)],I=J.getUint8(D+7)/10,_=J.getInt32(D+8,!0),Z=J.getInt32(D+12,!0);D+=16;let N=[[_/4,Z/4]];for(let B=1;B<H;B++)_+=J.getInt16(D,!0),Z+=J.getInt16(D+2,!0),D+=4,N.push([_/4,Z/4]);U.push({points:N,height:Q,rgb:W,lift:I})}return U}async function w5(){await O8;let $=await y2("art/environment/city-blocks.bin.gz",{read:"blob"});return D6(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function g5($,J,X,U){let D=new C2.ShaderMaterial({uniforms:S1,side:C2.DoubleSide,vertexShader:`
    attribute vec4 tint;attribute float base;
    varying vec3 world,vn;varying vec4 vTint;varying float above;
    void main(){world=position;vn=normal;vTint=tint;above=position.y-base;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    ${Z8}
    varying vec3 world,vn;varying vec4 vTint;varying float above;
    void main(){
      vec3 n=normalize(vn);
      bool roof=n.y>.5;
      // Roof: the campus lids' grey membrane, a touch of the wall tone; walls: the muted tone.
      vec3 rgb=roof?mix(vec3(.47,.47,.46),vTint.rgb,.18):vTint.rgb;
      // Contact shade along the foot of the walls stands the masses on the ground (as the campus).
      if(!roof)rgb*=1.-.22*exp(-max(0.,above)/2.4);
      // The region's outer edge: the masses fade into the pale plane with the ground.
      vec3 land=landSample(world);
      // Matte, without the height-map sky occlusion: that map is re-rendered per view region, and
      // its resolution step lit whole walls of the masses a shade lighter or darker between zooms.
      vec3 lit=sceneLight(rgb,world+shadowLift(n),n,.82,.55,.12);
      if(envPhysical>.5){
        // Night windows (reviewer X2), the campus models' rule (orbit-scene.js): rooms 3.5 m wide
        // and 3.2 m tall lit on a hash at the block's evening occupancy (homes, the warm residential
        // tones, more than offices), the pane the middle of the room, box-filtered over the pixel.
        // Farther out the rooms blur to their mean and the walls take the mean pane share, as the
        // campus walls do, so the city reads as the same warm speckle up to the campus edge.
        // Fixed per block and room: the same rooms stay lit at every zoom and every frame.
        if(!roof && envDark>0. && n.y>-.5){
          float floors=smoothstep(1.,3.,above);
          vec2 cell=vec2(dot(world.xz,vec2(-n.z,n.x))/3.5,above/3.2),fw=max(fwidth(cell),vec2(1e-4)),f=fract(cell);
          vec2 room=floor(cell)+floor(vTint.rgb*255.).xy*7.;
          float share=clamp((min(f.x-.5+fw.x*.5,.27)-max(f.x-.5-fw.x*.5,-.27))/fw.x,0.,1.)*clamp((min(f.y-.55+fw.y*.5,.24)-max(f.y-.55-fw.y*.5,-.24))/fw.y,0.,1.);
          float home=step(4.,(vTint.r-vTint.b)*255.),block=fract(sin(dot(floor(vTint.rgb*255.),vec3(12.99,78.23,37.71)))*43758.5);
          float occupancy=mix(.22,.42,home)*(.75+.5*block);
          float occupied=step(1.-occupancy,fract(sin(dot(room,vec2(17.13,87.31)))*17319.7));
          vec3 windowLight=mix(vec3(.63,.39,.19),vec3(.52,.46,.33),fract(sin(dot(room,vec2(4.31,29.73)))*1457.));
          float footprint=max(length(dFdx(world)),length(dFdy(world)));
          float distant=smoothstep(180.,850.,envSpan),blur=1.-smoothstep(1.5,3.,3.2/max(footprint,1e-3));
          float paneShare=max(share*(1.-blur)+.22*blur,distant*.34)*floors;
          lit+=.85*paneShare*envDark*mix(occupied,occupancy,blur)*(1.+1.2*distant)*windowLight;
        }
        lit=mix(cityGround(vec3(0.),world,vec3(0.,1.,0.),false),lit,land.b);
      }
      gl_FragColor=vec4(lit,frameAlpha(world.y));
    }`}),Y=new C2.Mesh(new C2.BufferGeometry,D);Y.renderOrder=b8,Y.visible=!1,Y.layers.enable(2),$.add(Y),Promise.all([X,S8()]).then(([Q])=>h8(()=>H(Q))).catch((Q)=>console.error("City blocks",Q));function H(Q){let W=0,I=0,_=[];for(let R of Q){let T=R.points,S=0;for(let m=0;m<T.length;m++){let[z,t]=T[m],[B1,d]=T[(m+1)%T.length];S+=z*d-B1*t}let A=S<0?T.slice().reverse():T,c=A.map(([m,z])=>new C2.Vector2(m,z)),w=C2.ShapeUtils.triangulateShape(c,[]),u=A.map(([m,z])=>J(m,z)),i=Math.min(...u),b=R.lift>0?i+R.lift:i-0.6,v=i+R.height;_.push({ring:A,faces:w,bottom:b,top:v,rgb:R.rgb,under:R.lift>0}),W+=A.length*4+A.length*(R.lift>0?2:1),I+=A.length*2+w.length*(R.lift>0?2:1)}let Z=new Float32Array(W*3),N=new Float32Array(W*3),B=new Uint8Array(W*4),V=new Float32Array(W),F=new Uint32Array(I*3),P=0,L=0,O=(R,T,S,A,c,w,u,i)=>{return Z.set([R,T,S],P*3),N.set([A,c,w],P*3),B.set([u[0],u[1],u[2],255],P*4),V[P]=i,P++};for(let R of _){let{ring:T,faces:S,bottom:A,top:c,rgb:w,under:u}=R,i=T.length;for(let v=0;v<i;v++){let[m,z]=T[v],[t,B1]=T[(v+1)%i],d=t-m,G1=B1-z,J1=Math.hypot(d,G1)||1,V1=G1/J1,h=-d/J1,N1=O(m,A,z,V1,0,h,w,A),I1=O(t,A,B1,V1,0,h,w,A),k1=O(t,c,B1,V1,0,h,w,A),v1=O(m,c,z,V1,0,h,w,A);F.set([N1,k1,I1,N1,v1,k1],L),L+=6}let b=P;for(let[v,m]of T)O(v,c,m,0,1,0,w,A);for(let[v,m,z]of S)F.set([b+v,b+z,b+m],L),L+=3;if(u){let v=P;for(let[m,z]of T)O(m,A,z,0,-1,0,w,A-8);for(let[m,z,t]of S)F.set([v+m,v+z,v+t],L),L+=3}}let E=Y.geometry;E.setAttribute("position",new C2.BufferAttribute(Z,3)),E.setAttribute("normal",new C2.BufferAttribute(N,3)),E.setAttribute("tint",new C2.BufferAttribute(B,4,!0)),E.setAttribute("base",new C2.BufferAttribute(V,1)),E.setIndex(new C2.BufferAttribute(F,1)),E.computeBoundingSphere(),Y.userData.stats={blocks:Q.length,vertices:W,triangles:I},Y.visible=!0,U()}return{mesh:Y}}function I6($){let J=new DataView($),X=J.getInt32(0,!0),U=[];for(let D=0,Y=4;D<X;D++,Y+=6)U.push([J.getInt16(Y,!0)/4,J.getInt16(Y+2,!0)/4,J.getUint8(Y+4,!0)/10,J.getUint8(Y+5)]);return U}async function v5(){await O8;let $=await y2("art/environment/city-trees.bin.gz",{read:"blob"});return I6(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function x5($,J,X,U){let D=new C2.ShaderMaterial({uniforms:S1,vertexShader:`
    attribute vec2 tint;
    varying vec3 world,vn;varying vec2 vTint;
    void main(){
      vec4 p=instanceMatrix*vec4(position,1.);world=p.xyz;
      // Normals through the instance's scale (sphere normals of the squashed crown).
      mat3 m=mat3(instanceMatrix);vn=m*(normal/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2])));
      vTint=tint;gl_Position=projectionMatrix*modelViewMatrix*p;}
  `,fragmentShader:`
    ${Z8}
    varying vec3 world,vn;varying vec2 vTint;
    void main(){
      vec3 n=normalize(vn);
      // vTint: (variant, shade / 1.2) for the crown; shade 0 marks the trunk.
      // The campus hulls' green (orbit-trees.js inks), not the old olive; the crown's lower half
      // in its own soft shade, as a leafy crown's underside reads.
      vec3 rgb=vTint.y<.01?vec3(.33,.30,.26):leafColor(vec3(.20,.37,.16)*vTint.y*1.2,0.,vTint.x);
      if(vTint.y>=.01)rgb*=mix(.72,1.,smoothstep(-.7,.5,n.y));
      vec3 lit=sceneLight(rgb,world+shadowLift(n),n,.30,.45,0.);
      if(envPhysical>.5)lit=mix(cityGround(vec3(0.),world,vec3(0.,1.,0.),false),lit,landSample(world).b);
      gl_FragColor=vec4(lit,frameAlpha(world.y));
    }`}),Y=[[0.62,0.8,0.5],[0,1,0],[-0.52,0.74,0.5]],H=[[0,1,0]];for(let[V,F,P]of Y)for(let L=0;L<8;L++){let O=(L+P)/8*Math.PI*2;H.push([Math.cos(O)*F,V,Math.sin(O)*F])}H.push([0,-0.8,0]);let Q=[],W=H.length-1;for(let V=0;V<8;V++){let F=(V+1)%8;Q.push(0,1+F,1+V);for(let P=0;P<2;P++){let L=1+P*8,O=L+8;if(P===0)Q.push(L+V,L+F,O+F,L+V,O+F,O+V);else Q.push(L+V,L+F,O+V,L+F,O+F,O+V)}Q.push(W,17+V,17+F)}let I=new C2.BufferGeometry;I.setAttribute("position",new C2.Float32BufferAttribute(H.flat(),3)),I.setAttribute("normal",new C2.Float32BufferAttribute(H.flat(),3)),I.setIndex(Q);let _=new C2.CylinderGeometry(0.16,0.22,1,4,1,!0),Z=[[I,"crowns"],[_,"trunks"]].map(([V])=>{let F=new C2.InstancedMesh(V,D,1);return F.count=0,F.renderOrder=b8,F.visible=!1,F.frustumCulled=!1,F.layers.enable(2),$.add(F),F}),N=Z[0];Promise.all([X,S8()]).then(([V])=>h8(()=>B(V))).catch((V)=>console.error("City trees",V));function B(V){let F=V.length,P=new Float32Array(F*16),L=new Float32Array(F*16),O=new Uint8Array(F*2),E=new C2.Matrix4,R=new C2.Quaternion,T=new C2.Vector3,S=new C2.Vector3,A=new C2.Vector3(0,1,0);for(let[w,[u,i,b]]of V.entries()){let v=J(u,i),m=b*0.86,z=2.6+b*0.6,t=Math.abs(Math.sin(w*12.9898)*43758.5453)%1,B1=0.92+0.16*(t*7.3%1);E.compose(T.set(u,v+z,i),R.setFromAxisAngle(A,-t*Math.PI/4),S.set(b,m,b)),E.toArray(P,w*16),O.set([Math.round(t*255),Math.round(B1/1.2*255)],w*2);let d=z-m*0.4+0.3;E.compose(T.set(u,v-0.3+d/2,i),R.identity(),S.set(1,d,1)),E.toArray(L,w*16)}for(let[w,u,i]of[[Z[0],P,O],[Z[1],L,new Uint8Array(F*2)]])w.instanceMatrix=new C2.InstancedBufferAttribute(u,16),w.geometry.setAttribute("tint",new C2.InstancedBufferAttribute(i,2,!0)),w.count=F,w.visible=!0;let c=(Q.length+_.index.count)/3;N.userData.stats={trees:F,park:V.filter((w)=>w[3]===3).length,trianglesPerTree:c,triangles:F*c,instanceBytes:F*132},U()}return{mesh:N,meshes:Z}}function _6($){let J=new DataView($),X=J.getInt32(0,!0),U=[],D=4;for(let Y=0;Y<X;Y++){let H=J.getUint16(D,!0),Q=J.getUint8(D+2)/8,W=J.getInt32(D+3,!0),I=J.getInt32(D+7,!0);D+=11;let _=[[W/4,I/4]];for(let Z=1;Z<H;Z++)W+=J.getInt16(D,!0),I+=J.getInt16(D+2,!0),D+=4,_.push([W/4,I/4]);U.push({points:_,half:Q})}return U}async function f5(){await O8;let $=await y2("art/environment/city-paths.bin.gz",{read:"blob"});return _6(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function b5($,J,X,U,D){let Y={...X.thematic,viewport:{value:new C2.Vector2(1,1)}},H=new C2.ShaderMaterial({uniforms:Y,side:C2.DoubleSide,vertexShader:`
    uniform vec2 viewport;
    attribute vec2 miter;attribute vec2 road;
    varying vec3 p;varying vec2 lateral;
    void main(){
      float hw=road.x,side=road.y;
      vec3 m=vec3(miter.x,0.,miter.y);
      vec4 a=projectionMatrix*modelViewMatrix*vec4(position,1.),b=projectionMatrix*modelViewMatrix*vec4(position+m,1.);
      float ppm=max(length((b.xy/b.w-a.xy/a.w)*viewport*.5),1e-4);
      float reach=hw+1.5/ppm;
      p=position+m*side*reach;lateral=vec2(side*reach,hw);
      vec4 v=modelViewMatrix*vec4(p,1.);
      // Over the city plane, under every street ribbon (those lift .35 m and more).
      v.z+=.22;
      gl_Position=projectionMatrix*v;
    }`,fragmentShader:`
    ${Z8}
    uniform bool roads;uniform sampler2D groundExtent;uniform vec4 bounds;
    varying vec3 p;varying vec2 lateral;
    float band(float d,float w,float f){f=max(f,1e-4);return clamp((min(d+f*.5,w*.5)-max(d-f*.5,-w*.5))/f,0.,1.);}
    void main(){
      if(!roads)discard;
      vec2 extentUV=(p.xz-bounds.xy)/bounds.zw;
      float sd=all(greaterThanEqual(extentUV,vec2(0.))) && all(lessThanEqual(extentUV,vec2(1.)))?(texture2D(groundExtent,extentUV).r*255.-128.)*.25:-99.;
      if(sd>-1.)discard;
      float cover=band(lateral.x,2.*lateral.y,fwidth(lateral.x));
      if(cover<.004)discard;
      vec3 up=vec3(0.,1.,0.);
      // Park paving: a pale warm grey a step lighter than the city ground (satellite: pale paths).
      vec3 c=citySample(p);
      vec3 plane=envPhysical>.5?cityGround(c,p,up,false):vec3(.90,.90,.885);
      vec3 lit=envPhysical>.5?sceneLight(vec3(.60,.59,.565),p,up,.35,.65,1.):vec3(.86,.86,.84);
      gl_FragColor=vec4(mix(envHaze,mix(plane,lit,cover),c.b),1.);
    }`}),Q=new C2.Mesh(new C2.BufferGeometry,H);Q.frustumCulled=!1,Q.visible=!1;let W=new C2.Vector2;Q.onBeforeRender=(_)=>{_.getDrawingBufferSize(W);let Z=_.getRenderTarget();if(Z)W.set(Z.width,Z.height);Y.viewport.value.copy(W)},$.add(Q),Promise.all([U,S8()]).then(([_])=>h8(()=>I(_))).catch((_)=>console.error("City paths",_));function I(_){let Z=[],N=[],B=[],V=[],F=(L,O)=>{let E=O[0]-L[0],R=O[1]-L[1],T=Math.hypot(E,R)||1;return[E/T,R/T]};for(let L of _){let O=[];for(let u=1;u<L.points.length;u++){let[i,b]=L.points[u-1],[v,m]=L.points[u],z=Math.max(1,Math.ceil(Math.hypot(v-i,m-b)/6));for(let t=u===1?0:1;t<=z;t++)O.push([i+(v-i)*t/z,b+(m-b)*t/z])}if(O.length<2)continue;let E=O.length-1,R=O.map(([u,i])=>J(u,i)+0.05),T=F(O[0],O[1]),S=F(O[E-1],O[E]),A=L.half,c=[[O[0][0]-T[0]*A,O[0][1]-T[1]*A,R[0],-T[1],T[0]]];for(let u=0;u<=E;u++){let i=F(O[Math.max(0,u-1)],O[u===0?1:u]),b=F(O[u===E?u-1:u],O[Math.min(E,u+1)]),v=-(i[1]+b[1]),m=i[0]+b[0],z=Math.hypot(v,m);if(z<0.001)v=-i[1],m=i[0];else v/=z,m/=z;let t=Math.max(0.5,v*-i[1]+m*i[0]);c.push([O[u][0],O[u][1],R[u],v/t,m/t])}c.push([O[E][0]+S[0]*A,O[E][1]+S[1]*A,R[E],-S[1],S[0]]);let w=Z.length/3;for(let[u,i,b,v,m]of c)for(let z of[-1,1])Z.push(u,b,i),N.push(v,m),B.push(L.half,z);for(let u=1;u<c.length;u++){let i=w+(u-1)*2;V.push(i,i+1,i+2,i+1,i+3,i+2)}}let P=Q.geometry;P.setAttribute("position",new C2.Float32BufferAttribute(Z,3)),P.setAttribute("miter",new C2.Float32BufferAttribute(N,2)),P.setAttribute("road",new C2.Float32BufferAttribute(B,2)),P.setIndex(V),Q.userData.stats={paths:_.length,vertices:Z.length/3,triangles:V.length/3},Q.visible=!0,D()}return{mesh:Q}}import*as l1 from"three";function O6($,J,X,U,D){let Y=document.createElement("canvas");Y.width=Y.height=$*2;let H=Y.getContext("2d");if(!H)return"none";H.scale(2,2),H.lineCap="round";let Q=X==="rain"||X==="mixed"||X==="hail",W=Q?J?14800:10500:J?22500:16500,I=Math.round($*$*U/W),_=Math.ceil(Math.sqrt(I)),Z=Math.ceil(I/_);for(let N=0;N<I;N++){let B=(N%_+0.09+Math.random()*0.82)*$/_,V=(Math.floor(N/_)+0.12+Math.random()*0.7)*$/Z,F=0.65+Math.random()*0.35;if(H.globalAlpha=F,H.beginPath(),X==="rain"||Q&&N%3!==0){let P=(J?10:6)*F;H.moveTo(B,V),H.lineTo(B+P*0.16,V+P),H.lineWidth=J?1.1:0.9,H.strokeStyle=J?"#eaf3f986":D?"#bdd6e85c":"#cbdce672",H.stroke()}else H.arc(B,V,(X==="grains"||X==="hail"?1.1:J?1.9:1.25)*F,0,2*Math.PI),H.fillStyle=J?"#fffef0ec":"#dfecf5bb",H.fill()}return"url("+Y.toDataURL()+")"}function y5($,J){let X=$.querySelector(".sky-wash"),U=matchMedia("(prefers-reduced-motion: reduce)"),D=new Map,Y="clear",H=!1,Q=!1,W=!0;function I(){let{particles:_,rain:Z,snow:N}=V3[Y],B=W&&!H&&!document.hidden&&!U.matches&&_&&$.isConnected;if(B){let V=Y+(Q?"-night":"");if(J.dataset.tile!==V){if(!D.has(V))D.set(V,[331,463].map((L,O)=>O6(L,O===1,_,(_==="rain"?0.75:0.45)+3.6*Math.max(Z*Z,N*N),Q)));let[F,P]=D.get(V);J.style.setProperty("--far-particles",F),J.style.setProperty("--near-particles",P),J.dataset.tile=V,J.dataset.weather=["rain","hail"].includes(_)?"rain":"snow",J.dataset.heavy=String(N>0.8)}}J.hidden=!B}return document.addEventListener("visibilitychange",I),U.addEventListener("change",I),{update(_,Z,N,B){Y=_,Q=Z<0.35,W=B,X.hidden=!B;let V=V3[_],F=V.cloud>0.3||V.haze>0.7||V.snow>0.15||V.rain>0.25,P=(R,T,S)=>{return R=Math.min(1,Math.max(0,(R-T)/(S-T))),R*R*(3-2*R)},L=1-P(N,4,16),O=1-P(N,-4,0.5),E=1-P(N,-9,-4);X.dataset.tone=F&&!Q?V.snow>0.15?"snow":V.haze>0.7?"fog":V.rain>0.25?"rain":"cloud":"sky";for(let[R,T]of[["--golden",L],["--blue",O],["--night",F?1:E]])X.style.setProperty(R,T.toFixed(3));I()},suspend(){H=!0,I()},resume(){H=!1,I()}}}var d2=l1.MathUtils.smoothstep,E6=[0.96,0.97,1.04],F6=[0.9,0.9,0.92],A6={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},P6=new l1.Vector3;function u5($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let J=Date.parse($+"T12:00:00Z");return Number.isFinite(J)&&new Date(J).toISOString().slice(0,10)===$}function h5($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var B3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function L6($){let J=Y0($),{alt:X}=$,U=1+0.6*(1-d2(X,2,12))*(1-d2(-X,1.5,7));if(U>1){for(let N of["sky","ground"])J[N]=J[N].map((B)=>B*U);J.beam=J.beam.map((N)=>N*(1+(U-1)*0.5))}let D=d2(X,3,14);if(D<=0)return p5(J,$);let Y=Y0({...$,alt:Math.max(X,55),daylight:1}),H=B3(J.beam),Q=B3(Y.beam);if(H>0.0001&&Q>0.0001)J.beam=J.beam.map((N,B)=>N+(Y.beam[B]*H/Q-N)*0.85*D);let W=(N)=>B3(N.beam)*Math.max(0,Math.sin(X*Math.PI/180))+B3(N.sky),I=Math.max(0,Math.sin(55*Math.PI/180)),_=B3(Y.beam)*I+B3(Y.sky),Z=1+(Math.min(1.25,Math.max(1,Math.sqrt(_/Math.max(0.05,W(J)))))-1)*D;for(let N of["beam","sky","ground"])J[N]=J[N].map((B)=>B*Z);return p5(J,$)}var E3=($,J,X)=>$.map((U,D)=>U+(J[D]-U)*X);function p5($,{alt:J,cloud:X,rain:U,snow:D,haze:Y}){let H=Math.max(0,1-X*1.6)*Math.max(0,1-U*2)*Math.max(0,1-D*2)*(1-0.5*Y),Q=d2(J,-8,-3.5)*(1-d2(J,9,22))*H;if(Q<=0)return $;let W=Math.min(1,Math.max(0,(J-0.5)/14)),I=[1,0.56+0.35*W,0.27+0.5*W**1.3],_=B3(I),Z=(1+0.32*d2(J,0,8))*d2(J,-1,3)*(1-X*0.94),N=I.map((F)=>F/_*Z),B=E3(E3([0.38,0.46,0.64],[0.44,0.46,0.55],d2(J,-2.5,0.5)),[0.36,0.41,0.52],d2(J,1,6)),V=B.map((F,P)=>F*[0.66,0.63,0.55][P]+N[P]*0.2*[1,0.93,0.8][P]);return{beam:E3($.beam,N,Q),sky:E3($.sky,B,Q),ground:E3($.ground,V,Q)}}function C6({alt:$,cloud:J,rain:X,snow:U,haze:D}){let Y=Math.max(0,1-J*1.6)*Math.max(0,1-X*2)*Math.max(0,1-U*2),H=d2($,-3.5,0.5)*(1-d2($,7,18))*Y*(1+0.6*D);return E3([1,0.55,0.3],[1,0.78,0.52],d2($,-2,10)).map((Q)=>Q*H*(0.1+0.06*(1-d2($,2,9))))}function c5($,J,X,U,D,Y,H,Q,W){let I=y5(Q("view"),Q("precipitation")),_=w3(),Z=_.date,N=_.minutes,B="clear",V=!0,F=!0,P=!0,L=null,O,E=null,R=0,T=!0,S=0,A=null,c=!1,w="campus-weather-beijing-v2";try{let e=JSON.parse(localStorage.getItem(w));if(e)A=M0(e)}catch{}let u=39.992,i=116.304,b="",v,m,z="",t=-1,B1=new l1.Color,d=new l1.Color(2898514),G1=new l1.Color(15197654),J1=new l1.Color(11197178),V1=new l1.Color(14411241),h=new l1.Color(13547952),N1=new l1.Color(14861988),I1=new l1.Color(4874902),k1=new l1.Color,v1=()=>Math.min(l2().shadowSize,J.capabilities.maxTextureSize),H2=v1(),d1=new l1.WebGLRenderTarget(H2,H2,{minFilter:l1.NearestFilter,magFilter:l1.NearestFilter,generateMipmaps:!1}),U1=new l1.OrthographicCamera;U1.layers.set(2);let x=new l1.MeshDepthMaterial({depthPacking:l1.RGBADepthPacking,side:l1.DoubleSide}),y1=J5(J,S1,x);G8(()=>{P=!0,Y()});let h1=new l1.Color(16777215),w1=new l1.Vector3(760,0,-900),Z2=new l1.DataTexture(new Uint8Array([255,255,255,255]),1,1);Z2.needsUpdate=!0;let G2=Q("view").querySelector(".sky-wash"),D2,W2=[],J2=[],Y2=0,Q2=1,Y1=!1,M1="",K1,j1=new l1.Vector3;for(let e of[U.bounds[0],U.bounds[2]])for(let F1 of[U.bounds[1],U.bounds[3]])for(let F2 of[-20,150])W2.push(new l1.Vector3(e,F2,F1));S1.envShadow.value=d1.texture,S1.envMapSize.value=H2,S1.envShadowNear.value=Z2;let e1=new l1.OrthographicCamera;e1.layers.set(2);let a1=()=>l2().shadowSize>=2048?Math.min(l2().shadowSize,J.capabilities.maxTextureSize):0,V2=null,q2="",$2=0,M=!1,q=[],s=200,n=new l1.Matrix4,p=0,l=0,A1=250,E1=[],W1=!1,_1=!1,p1=!1,O1=0,K2="",I2=new l1.Scene,L1=new l1.OrthographicCamera(-1,1,1,-1,0,1),G=new l1.ShaderMaterial({uniforms:{source:{value:null},level:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D source;uniform float level;
      const float bayer[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
      void main(){ivec2 at=ivec2(gl_FragCoord.xy);if((bayer[(at.y&3)*4+(at.x&3)]+.5)/16.>level)discard;gl_FragColor=texelFetch(source,at,0);}`});I2.add(new l1.Mesh(new l1.PlaneGeometry(2,2),G)),I2.children[0].frustumCulled=!1;function k(e,F1){if(!W1){for(let E2=E1.length-1;E2>=0;E2--)if(E1[E2].into===e)E1[E2].staging.dispose(),E1.splice(E2,1);F1(e);return}let F2=E1.find((E2)=>E2.into===e);if(!F2)F2={into:e,staging:new l1.WebGLRenderTarget(e.width,e.height,{minFilter:l1.NearestFilter,magFilter:l1.NearestFilter,generateMipmaps:!1})},E1.push(F2);F2.elapsed=0,F2.last=void 0,F1(F2.staging)}function f(){if(!E1.length)return;let e=performance.now(),F1=J.getRenderTarget(),F2=J.autoClear;J.autoClear=!1;for(let E2=E1.length-1;E2>=0;E2--){let T2=E1[E2],k2=Math.min(1,I3(T2,e,A1)/A1);if(G.uniforms.source.value=T2.staging.texture,G.uniforms.level.value=k2,J.setRenderTarget(T2.into),J.render(I2,L1),k2>=1)T2.staging.dispose(),E1.splice(E2,1)}if(J.setRenderTarget(F1),J.autoClear=F2,E1.length&&!O1)O1=requestAnimationFrame(()=>{O1=0,Y()})}if(location.hash.includes("debug=1"))globalThis.__shadow=()=>({soft:E1.length,near:q2,region:M1,texel:S1.envShadowTexel.value,fade:S1.envNearInfo.value.w});let g=new l1.Vector3,r=new l1.Vector3,D1=new l1.Vector3,z1=new l1.Vector3;G8(()=>{let e=a1();if(V2&&V2.width!==e)V2.dispose(),V2=null,q2="",S1.envNearInfo.value.z=0,S1.envShadowNear.value=Z2,Y();let F1=v1();if(F1===d1.width)return;d1.setSize(F1,F1),S1.envMapSize.value=F1,P=!0,Y()});let Q1=null;function $1(){Q1??=O8.then(()=>Promise.all([M8("art/environment/lamps.webp?v=2"),_2()])).then(([e])=>{e.format=l1.RedFormat,S1.envLampMap.value=e,Y()},(e)=>{Q1=null,console.warn("Lamp map",e)})}let[P1,R1,f1,m1]=U.bounds;S1.envLampBounds.value.set(P1,R1,f1-P1,m1-R1);let C1=new l1.BufferGeometry;C1.setAttribute("position",new l1.Float32BufferAttribute(U.lamps.flatMap(([e,F1])=>[e,D(e,F1)+5.2,F1]),3));let X1=new l1.Points(C1,new l1.ShaderMaterial({uniforms:S1,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.+projectionMatrix[1][1]*200.,2.,8.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.70,.42),vec3(1.,.88,.68),core),envDark*(.60-.545*smoothstep(300.,1500.,envSpan))*(.70*core+.26*glow));}"}));$.add(X1);function _2(){return y2("art/environment/city-lamps.json").then(({lamps:e})=>{let F1=new l1.BufferGeometry;F1.setAttribute("position",new l1.Float32BufferAttribute(e.flatMap(([F2,E2])=>[F2,D(F2,E2)+5.2,E2]),3)),$.add(new l1.Points(F1,X1.material)),Y()})}function X2(){m=N0(Z,N,u,i);let e=Z+" "+u.toFixed(3)+" "+i.toFixed(3);if(e!==b)b=e,v=m5(Z,u,i),Q("env-transit").textContent="太阳正午 "+W3(v[2])+"　高度 "+N0(Z,v[2],u,i).apparent.toFixed(1)+"°";let F1=m.apparent,F2=d2(F1,-8,5),E2=1-d2(F1,1,29),T2=V3[B],k2=E??T2.cloud,b2=T2.rain,a2=T2.snow,C=T2.haze;if(L){let i2=d2(performance.now()-L.start,0,6000);if(k2=l1.MathUtils.lerp(L.from.x,k2,i2),b2=l1.MathUtils.lerp(L.from.y,b2,i2),a2=l1.MathUtils.lerp(L.from.z,a2,i2),C=l1.MathUtils.lerp(L.from.w,C,i2),clearTimeout(O),i2<1&&W()&&!document.hidden)O=setTimeout(X2,450);else L=null}if(T&&Number.isFinite(A?.bearing)&&Number.isFinite(A.wind)){let i2=A.bearing*Math.PI/180;S1.envWind.value.set(-Math.sin(i2),Math.cos(i2),A.wind)}else S1.envWind.value.set(0.86,0.51,2.5);let y=d2(F1,4,35),o=(Date.parse(Z+"T12:00Z")-Date.parse(Z.slice(0,4)+"-01-01T12:00Z"))/86400000+1,Z1=o>=355||o<=46;S1.envIce.value=Number(Z1||!T&&B==="heavySnow");let u1=L6({alt:F1,cloud:k2,rain:b2,snow:a2,haze:C,day:o,twilight:F2,daylight:y});S1.envSun.value.fromArray(m.direction),S1.envBeam.value.fromArray(u1.beam),S1.envSky.value.fromArray(u1.sky),S1.envGround.value.fromArray(u1.ground),S1.envGlow.value.fromArray(C6({alt:F1,cloud:k2,rain:b2,snow:a2,haze:C}));let x1=d2(F1,-6,-1.5)*(1-d2(F1,2,9))*(1-k2*0.82)*(1-C*0.6);if(S1.envSky.value.x+=0.045*x1,S1.envSky.value.y+=0.012*x1,S1.envDark.value=1-d2(F1,-6,-0.5),S1.envDark.value>0.01)$1();let o1=1-d2(F1,-9,-2);if(o1>0)for(let[i2,t2]of[["envSky",E6],["envGround",F6]])S1[i2].value.set(...S1[i2].value.toArray().map((T8,A8)=>T8*(1-(1-t2[A8])*o1)));I.update(B,F2,F1,F),Q("view").parentElement.classList.toggle("night-ui",F&&F1<-1.5),S1.envWeather.value.set(k2,b2,a2,C);let N2=(Date.parse(Z+"T12:00Z")-Date.parse(Z.slice(0,4)+"-01-01T12:00Z"))/86400000+1,r1=d2(N2,68,114)*(1-d2(N2,285,325)),R2=d2(N2,64,90)*(1-d2(N2,99,135)),o2=d2(N2,245,295)*(1-d2(N2,306,331));S1.envPhenology.value.set(r1,R2,o2,1-r1),X.season(r1,N2),B1.copy(d).lerp(J1,F2).lerp(h,x1*0.53).lerp(V1,k2*0.8*F2);let c2=Math.max(0,1-k2*1.6)*Math.max(0,1-b2*2)*Math.max(0,1-a2*2)*(1-0.5*C);if(c2>0)k1.copy(d).lerp(I1,d2(F1,-9,-4)).lerp(N1,d2(F1,-4,0.5)).lerp(J1,d2(F1,8,22)).lerp(V1,k2*0.8*F2),B1.lerp(k1,c2);$.background=F?B1:G1,S1.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),X1.visible=F&&S1.envDark.value>0.04,Q("env-date-value").textContent=Z,Q("env-time-value").textContent=W3(N),Q("env-date").value=Z,Q("env-time").value=W3(N),Q("env-slider").value=N,Q("env-weather").value=T?"auto":B;for(let i2 of document.querySelectorAll("#env-weather-chips button"))i2.setAttribute("aria-pressed",String(i2.dataset.value===(T?"auto":B)));Q("env-slider").style.setProperty("--progress",N/1439*100+"%"),Q("env-live").setAttribute("aria-pressed",String(V)),Q("env-sun").textContent="太阳高度 "+m.apparent.toFixed(1)+"°　方位 "+m.azimuth.toFixed(1)+"°",Q("env-events").textContent="日出 "+W3(v[0])+"　日落 "+W3(v[1]),Q("env-shadow-length").textContent=F1>0?"平地上 10 米立杆影长约 "+(10/Math.tan(F1*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let f2=F?Math.min(1,0.6+0.4*F2):1;if(t!==f2)t=f2,$.traverse((i2)=>{if(i2.material?.isMeshBasicMaterial)i2.material.userData.dayColor??=i2.material.color.clone(),i2.material.color.copy(i2.material.userData.dayColor).multiplyScalar(f2**2)});let w8=[Z,N,Math.round(i*10),Math.round(u*10),r1,F].join("/");P=P||w8!==z,z=w8,Y()}function P2(e=!1){let F1=F&&m.apparent>0;if(e){if(P||M||_1||E1.length||F1&&X.version!==$2)Y();return}S1.envShadowOn.value=F1?1:0;let F2=F&&l2().ambientOcclusion&&J2.length>0&&Y2<=1280;S1.envAO.value=F2&&Y1?Q2:0,W1=!1;let E2=!p1||performance.now()-p>s&&!P;if(F1&&X.version!==$2)if($2=X.version,W1=E2,S1.envNearInfo.value.z>0)q2="";else M=!0;if(_1&&!P)_1=!1,W1=E2,P=M=!0;else if(P)_1=!1;if((P||M)&&(F1||F2)){let T2=P;if(P=!1,M=!1,F2&&T2){let k2=W1&&Y1;y1.render($,J2,1024,k2?k:void 0),Y1=!0,S1.envAO.value=Q2}if(F1)B2(),q2=""}if(F1)A2();else S1.envNearInfo.value.z=0;W1=!1,f()}function n1(e,F1){let{background:F2,overrideMaterial:E2}=$,T2=J.getRenderTarget();$.background=h1,$.overrideMaterial=x;let k2=X.group;if(k2)k2.visible=!1;if(J.setRenderTarget(e),J.render($,F1),k2)k2.visible=!0;$.overrideMaterial=E2;let b2=S1.envShadow.value,a2=S1.envShadowNear.value;S1.envShadow.value=Z2,S1.envShadowNear.value=Z2,X.renderShadow?.(J,$,F1),S1.envShadow.value=b2,S1.envShadowNear.value=a2,J.setRenderTarget(T2),$.background=F2}function A2(){let e=a1(),F1=1/0,F2=-1/0,E2=1/0,T2=-1/0;for(let Z1 of q)g.copy(Z1).applyMatrix4(U1.matrixWorldInverse),F1=Math.min(F1,g.x),F2=Math.max(F2,g.x),E2=Math.min(E2,g.y),T2=Math.max(T2,g.y);let k2=q.length?Math.max(192,Math.SQRT2**Math.ceil(2*Math.log2(1.8*Math.max(F2-F1,T2-E2)))):1/0,b2=e>0?k2/e/S1.envShadowTexel.value:1;if(b2>=0.75){S1.envNearInfo.value.z=0;return}S1.envNearInfo.value.w=d2(Math.log(0.75/b2),0,Math.log(1.875));let a2=k2/8,C=Math.round((F1+F2)/2/a2)*a2,y=Math.round((E2+T2)/2/a2)*a2,o=k2+"/"+C+"/"+y;if(o!==q2||!V2){let Z1=o===K2&&V2;if(!V2)V2=new l1.WebGLRenderTarget(e,e,{minFilter:l1.NearestFilter,magFilter:l1.NearestFilter,generateMipmaps:!1});q2=K2=o,e1.position.copy(U1.position),e1.quaternion.copy(U1.quaternion),e1.updateMatrixWorld(),Object.assign(e1,{left:C-k2/2,right:C+k2/2,bottom:y-k2/2,top:y+k2/2,near:U1.near,far:U1.far}),e1.updateProjectionMatrix(),S1.envNearMatrix.value.multiplyMatrices(e1.projectionMatrix,e1.matrixWorldInverse),S1.envShadowNear.value=Z2,S1.envNearInfo.value.z=0;let u1=W1;W1=W1&&Boolean(Z1),k(V2,(x1)=>n1(x1,e1)),W1=u1,S1.envShadowNear.value=V2.texture,S1.envNearInfo.value.x=e}S1.envNearInfo.value.z=1}function B2(){j1.copy(S1.envSun.value),U1.position.copy(w1).addScaledVector(S1.envSun.value,6200),U1.lookAt(w1),U1.updateMatrixWorld();let e=new l1.Box3().setFromPoints((J2.length?J2:W2).map((T2)=>T2.clone().applyMatrix4(U1.matrixWorldInverse))),F1=Math.max(e.max.x-e.min.x,e.max.y-e.min.y,1)*1.01/d1.width+4/d1.width,F2=Math.floor((e.min.x-2)/F1)*F1,E2=Math.floor((e.min.y-2)/F1)*F1;Object.assign(U1,{left:F2,right:F2+F1*d1.width,bottom:E2,top:E2+F1*d1.height,near:Math.max(0.1,-e.max.z-5),far:-e.min.z+5}),U1.updateProjectionMatrix(),S1.envShadowMatrix.value.multiplyMatrices(U1.projectionMatrix,U1.matrixWorldInverse),S1.envShadowTexel.value=(U1.right-U1.left)/d1.width,k(d1,(T2)=>n1(T2,U1))}function z2(){clearTimeout(O),L=null,R++,c=!1,E=null,Q("env-report").replaceChildren(),Q("weather-details").hidden=!0}function s1(){V=!1,X2(),H()}Q("env-date").onchange=(e)=>{if(u5(e.target.value))Z=e.target.value;s1()},Q("env-time").onchange=(e)=>{let F1=h5(e.target.value);if(F1!==null)N=F1;s1()},Q("env-slider").oninput=(e)=>{N=Number(e.target.value),s1()},Q("env-weather").onchange=(e)=>{if(z2(),T=e.target.value==="auto",T)S=0,x2();else B=e.target.value;X2(),H()},Q("env-presets").onchange=(e)=>{if(e.target.value)Z=Z.slice(0,4)+"-"+A6[e.target.value],e.target.value="",s1()},Q("env-live").onclick=()=>{if(V=!V,V)({date:Z,minutes:N}=w3());X2(),H()},Q("env-noon").onclick=()=>{N=v[2],s1()},Q("env-night").onclick=()=>{N=1260,s1()};function n2(e=""){let F1=Q("env-report");if(!A){F1.textContent=e;return}B=A.key,E=A.cloud,Q("weather-readings").replaceChildren(...A.measurements.flatMap(([T2,k2,b2])=>{let a2=document.createElement("dt"),C=document.createElement("dd");return a2.textContent=T2,C.textContent=k2+b2,[a2,C]})),Q("weather-details").hidden=!1;let E2=document.createElement("a");E2.href="https://open-meteo.com/en/docs",E2.target="_blank",E2.rel="noreferrer",E2.textContent="Open-Meteo",F1.replaceChildren(E2," · 校园网格 "+A.time.replace("T"," ")+" · "+A.label+" · "+A.temperature+" °C"+(e?" · "+e:""))}async function x2(){if(!T||!W()||document.hidden||c||Date.now()<S)return;c=!0;let e=++R;n2(A?"更新中":"正在读取校园网格天气…");try{let F1=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),F2=await fetch("https://api.open-meteo.com/v1/forecast?"+F1,{signal:AbortSignal.timeout(9000)});if(!F2.ok)throw Error("weather");let{current:E2}=await F2.json();if(e!==R)return;let T2=M0(E2);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(T2.key!==B||Math.abs(T2.cloud-(E??V3[B].cloud))>0.03))L={from:S1.envWeather.value.clone(),start:performance.now()};A=T2;try{localStorage.setItem(w,JSON.stringify(E2))}catch{}S=Date.now()+900000,n2(),X2()}catch{if(e!==R)return;S=Date.now()+120000,n2(A?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(e===R)c=!1}}Q("env-grid").onclick=()=>{z2(),T=!0,S=0,x2(),X2(),H()};let $8=Q("env-button"),H8=Q("env-panel");function L2(e){p3(H8,$8,e)}$8.onclick=()=>L2($8.getAttribute("aria-expanded")!=="true"),$8.addEventListener("keydown",(e)=>{if(e.key==="Escape")L2(!1)}),Q("view").parentElement.addEventListener("pointerdown",(e)=>{if(!H8.hidden&&!H8.contains(e.target)&&!$8.contains(e.target)&&!(h3()&&e.target.closest("#orbit-canvas,#pins"))&&!e.target.closest(".zoom,.orientation"))L2(!1)}),H8.addEventListener("keydown",(e)=>{if(e.key==="Escape")L2(!1),$8.focus()});let r2=()=>{if(!W()||document.hidden)return;if(x2(),!V)return;let e=w3();if(e.date!==Z||e.minutes!==N)({date:Z,minutes:N}=e),X2()};return setInterval(r2,1e4),document.addEventListener("visibilitychange",r2),X2(),{renderShadow:P2,suspend(){I.suspend(),clearTimeout(O),L=null},resume(){I.resume()},invalidate(){P=!0,t=-1,X2()},recast(){_1=!0,t=-1,X2()},motion(e){p1=e},focus(e,F1){if(!n.equals(F1.matrixWorld)||F1.zoom!==l)n.copy(F1.matrixWorld),l=F1.zoom,p=performance.now();if(G2.dataset.tone==="sky"&&m.apparent<16&&m.apparent>-9){let x1=Math.atan2(F1.position.x-e.x,F1.position.z-e.z),o1=Math.cos(x1)*S1.envSun.value.x-Math.sin(x1)*S1.envSun.value.z,N2=Math.round(50+o1*64);if(N2!==D2)D2=N2,G2.style.setProperty("--sun-side",N2+"%")}let F2=(F1.right-F1.left)/F1.zoom,E2=(F1.top-F1.bottom)/F1.zoom;if(S1.envSpan.value=E2,q.length=0,F1.matrixWorld.extractBasis(r,D1,z1),z1.negate(),z1.y<-0.05)for(let x1 of[F1.left,F1.right])for(let o1 of[F1.top,F1.bottom])for(let N2 of[-4,30]){let r1=g.copy(F1.position).addScaledVector(r,x1/F1.zoom).addScaledVector(D1,o1/F1.zoom);q.push(r1.clone().addScaledVector(z1,(e.y+N2-r1.y)/z1.y))}let T2=1/Math.max(0.33,(F1.position.y-e.y)/F1.position.distanceTo(e)),k2=Math.max(F2,E2*T2)+Math.min(1100,150/Math.max(0.07,S1.envSun.value.y)),b2=[320,640,1280,2560].find((x1)=>x1>=k2),a2=Math.min(1,Math.max(0,Math.log(k2/400)/Math.log(3.2)));Q2=1-a2*a2*(3-2*a2);let C=b2?Math.round(e.x/(b2*0.75))*b2*0.75:0,y=b2?Math.round(e.z/(b2*0.75))*b2*0.75:0,o=[b2,C,y].join("/");if(o!==M1){if(M1=o,P=!0,Y1=!1,J2.length=0,Y2=b2||0,b2)for(let x1 of[-b2,b2])for(let o1 of[-b2,b2])for(let N2 of[-20,150])J2.push(new l1.Vector3(C+x1,N2,y+o1))}S1.envFocus.value.copy(e),S1.envEye.value.copy(P6.subVectors(e,F1.position).normalize());let Z1=39.992-e.z/111034.48,u1=116.304+e.x/85403.82;if(Math.max(Math.abs(Z1-u),Math.abs(u1-i))>=0.0001)u=Z1,i=u1,X2(),clearTimeout(K1),K1=setTimeout(()=>{if(F&&m.apparent>0&&j1.angleTo(S1.envSun.value)>0.0004)P=!0,Y()},180)},physical(e){F=e,S1.envPhysical.value=Number(e),P=!0,X2()},write(e){if(!V)e.set("date",Z),e.set("time",W3(N));if(!T)e.set("weather",B);if(!T&&E!==null)e.set("cloud",E)},restore(e){let F1=T;z2();let F2=Number(e.get("cloud"));if(e.has("cloud")&&Number.isFinite(F2)&&F2>=0&&F2<=1)E=F2;let E2=h5(e.get("time")),T2=u5(e.get("date"))?e.get("date"):null;if(V=E2===null&&!T2,{date:Z,minutes:N}=w3(),T2)Z=T2;if(E2!==null)N=E2;if(T=!Object.hasOwn(V3,e.get("weather")),B=T?A?.key||"clear":e.get("weather"),T){if(E=A?.cloud??null,!F1)S=0;n2(A?"":Date.now()<S?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),x2()}X2()}}}import*as O2 from"three";function d5($,J){let X=new Int16Array(J);if(X.length!==$.cols*$.rows)throw Error("Terrain dimensions");for(let W=1;W<$.cols;W++)X[W]+=X[W-1];for(let W=1,I=$.cols;W<$.rows;W++)for(let _=0;_<$.cols;_++,I++)X[I]+=X[I-$.cols]+(_?X[I-1]-X[I-$.cols-1]:0);let[U,D]=$.bounds,Y=$.step,H=(W,I,_)=>Math.max(I,Math.min(_,W));function Q(W,I){let _=H((W-U)/Y,0,$.cols-1.00001),Z=H((I-D)/Y,0,$.rows-1.00001),N=Math.floor(_),B=Math.floor(Z),V=B*$.cols+N,F=_-N,P=Z-B;if(F+P<=1)return(X[V]+(X[V+1]-X[V])*F+(X[V+$.cols]-X[V])*P)/100;let L=V+$.cols+1;return(X[L]+(X[L-1]-X[L])*(1-F)+(X[L-$.cols]-X[L])*(1-P))/100}return{h:X,height:Q}}import*as U0 from"three";var l5=new Map;function m3($){let J=l5.get($);if(!J||J.retryAt&&Date.now()>=J.retryAt)J={retryAt:0},J.promise=M8("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((X)=>{return X.anisotropy=8,X}).catch((X)=>{throw J.retryAt=Date.now()+30000,X}),l5.set($,J);return J.promise}var G0={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function o5(){S1.envTier.value=l2().surfaceDetail?F3.indexOf(Q8.tier):0}o5();G8(o5);function n5($=l2()){let J=$.textureSize>=1024;return{albedo:J?"materials-1k":"materials-preview",normal:J?"materials-normal-1k":null}}var T6=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],q6=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],i5={materialInfo:{value:T6.map(($)=>new U0.Vector4(...$))},materialMean:{value:q6.map(($)=>new U0.Vector4(...$))}},s5=`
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
`;import*as M2 from"three";async function D0($="art/3d/"){let J=(x,y1)=>y2($+x,{read:y1,fetcher:_8}),X=new M2.TextureLoader,U=["geography","sinolc"].map((x)=>_3($+x+"-first.webp")||$+x+".webp"),D=(x)=>j8((y1)=>M8(x,y1?{cache:"reload"}:void 0)),Y=$==="art/tsinghua/",[H,Q,W,I,_,Z,N,B]=await Promise.all([J("geography.json","json"),y2(W0($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:_8}),...U.map(D),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((x)=>D($+x)),Y?D($+"ground-extent.png"):null]),V=new M2.DataTexture(new Uint8Array([0,0,0,255]),1,1);if(V.needsUpdate=!0,B)B.format=M2.RedFormat,B.flipY=!1,B.generateMipmaps=!1,B.minFilter=M2.LinearFilter,B.magFilter=M2.LinearFilter,B.needsUpdate=!0;let F=()=>{},P=new Set;function L(x,y1,h1=!1){if(P.has(x))return;P.add(x),X.load($+y1,(w1)=>{if(w1.flipY=!1,w1.generateMipmaps=!1,w1.minFilter=M2.NearestFilter,w1.magFilter=M2.NearestFilter,h1)w1.format=M2.RedFormat;w1.needsUpdate=!0,z[x].value=w1,F()},void 0,()=>P.delete(x))}let{h:O,height:E}=d5(H,Q),[R,T,S,A]=H.bounds,c=H.step,w=new Float32Array(O.length*3);for(let x=0;x<H.rows;x++)for(let y1=0;y1<H.cols;y1++){let h1=x*H.cols+y1;w[3*h1]=R+c*y1,w[3*h1+1]=O[h1]/100,w[3*h1+2]=T+c*x}let u=new M2.BufferAttribute(w,3),i=new Int16Array(O.length*3);for(let x=0;x<H.rows;x++)for(let y1=0;y1<H.cols;y1++){let h1=x*H.cols+y1,w1=y1>0?h1-1:h1,Z2=y1<H.cols-1?h1+1:h1,G2=x>0?h1-H.cols:h1,D2=x<H.rows-1?h1+H.cols:h1,W2=(O[w1]-O[Z2])/(100*c*(Z2-w1||1)),J2=(O[G2]-O[D2])/(100*c*((D2-G2)/H.cols||1)),Y2=Math.hypot(W2,1,J2);i[3*h1]=Math.round(W2/Y2*32767),i[3*h1+1]=Math.round(32767/Y2),i[3*h1+2]=Math.round(J2/Y2*32767)}let b=new M2.BufferAttribute(i,3,!0);for(let x of[I,_,Z,N])x.format=M2.RedFormat;for(let x of[W,I,_,Z,N])x.flipY=!1,x.generateMipmaps=!1,x.minFilter=M2.NearestFilter,x.magFilter=M2.NearestFilter,x.needsUpdate=!0;if(U.some((x)=>x.includes("-first.webp")))H3.then(()=>Promise.all(["geography","sinolc"].map((x)=>D($+x+".webp")))).then(([x,y1])=>{y1.format=M2.RedFormat;for(let h1 of[x,y1])h1.flipY=!1,h1.generateMipmaps=!1,h1.minFilter=M2.NearestFilter,h1.magFilter=M2.NearestFilter,h1.needsUpdate=!0;z.cover.value.dispose(),z.sino.value.dispose(),z.cover.value=x,z.sino.value=y1,F()},(x)=>console.warn("Full class rasters",$,x));let v=!1,m=!1,z={...S1,lawnField:{value:V},lawnReady:{value:0},sportCover:{value:N},sportGrain:{value:V},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:V},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new M2.Vector3(1,1,1))},sceneClass:{value:Z},sino:{value:I},evidence:{value:_},compareWater:{value:!1},satellite:{value:V},baseline:{value:0},outlines:{value:!0},cover:{value:W},chm:{value:V},bounds:{value:new M2.Vector4(R,T,S-R,A-T)},base:{value:H.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1},groundExtent:{value:B||V}},t=$==="art/tsinghua/"?{REGIONAL:1}:{},B1=new M2.ShaderMaterial({uniforms:z,defines:t,vertexShader:`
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
    }`}),d=new M2.Group,G1=72,J1=[],V1=new Uint32Array((H.cols-1)*(H.rows-1)*6),h=0,N1=new M2.BufferAttribute(V1,1);for(let x=0;x<H.rows-1;x+=G1)for(let y1=0;y1<H.cols-1;y1+=G1){let h1=Math.min(y1+G1,H.cols-1),w1=Math.min(x+G1,H.rows-1),Z2=h,G2=1/0,D2=-1/0;for(let Y2=x;Y2<=w1;Y2++)for(let Q2=y1;Q2<=h1;Q2++){let Y1=Y2*H.cols+Q2;if(G2=Math.min(G2,O[Y1]),D2=Math.max(D2,O[Y1]),Y2===w1||Q2===h1)continue;V1[h++]=Y1,V1[h++]=Y1+H.cols,V1[h++]=Y1+1,V1[h++]=Y1+H.cols,V1[h++]=Y1+H.cols+1,V1[h++]=Y1+1}let W2=new M2.BufferGeometry;W2.setAttribute("position",u),W2.setAttribute("normal",b),W2.setIndex(N1),W2.setDrawRange(Z2,h-Z2),W2.boundingBox=new M2.Box3(new M2.Vector3(R+y1*c,G2/100,T+x*c),new M2.Vector3(R+h1*c,D2/100,T+w1*c)),W2.boundingSphere=W2.boundingBox.getBoundingSphere(new M2.Sphere);let J2=new M2.Mesh(W2,B1);J1.push(J2),d.add(J2)}let I1=new M2.ShaderMaterial({uniforms:z,defines:{...t,SOLID:1},vertexShader:B1.vertexShader,fragmentShader:B1.fragmentShader}),k1=[];for(let x=0;x<H.rows-1;x+=G1)for(let y1=0;y1<H.cols-1;y1+=G1)k1.push([y1,x,Math.min(y1+G1,H.cols-1),Math.min(x+G1,H.rows-1)]);O8.then(()=>R6(W.image)).then((x)=>{if(!x)return;let y1=k1.map(([w1,Z2,G2,D2])=>{let W2=Math.max(0,Math.floor(w1/(H.cols-1)*x.width)-1),J2=Math.min(x.width-1,Math.ceil(G2/(H.cols-1)*x.width)+1),Y2=Math.max(0,Math.floor(Z2/(H.rows-1)*x.height)-1),Q2=Math.min(x.height-1,Math.ceil(D2/(H.rows-1)*x.height)+1);for(let Y1=Y2>>4;Y1<=Q2>>4;Y1++)for(let M1=W2>>4;M1<=J2>>4;M1++)if(!x.full[Y1*x.cols+M1])return!1;return!0});if(!y1.some(Boolean))return;let h1=new M2.Mesh(new M2.BufferGeometry,I1);h1.geometry.setAttribute("position",new M2.Float32BufferAttribute(new Float32Array(9),3)),h1.geometry.setAttribute("normal",new M2.Float32BufferAttribute(new Float32Array(9),3)),h1.frustumCulled=!1,r8(h1,()=>{h1.geometry.dispose(),J1.forEach((w1,Z2)=>{if(y1[Z2])w1.material=I1}),F()})}).catch((x)=>console.warn("Ground coverage",x));let v1=new M2.BufferGeometry;v1.setAttribute("position",u),v1.setAttribute("normal",b),v1.setIndex(N1),v1.boundingBox=J1.reduce((x,y1)=>x.union(y1.geometry.boundingBox),new M2.Box3),v1.boundingSphere=v1.boundingBox.getBoundingSphere(new M2.Sphere);let H2=new M2.Mesh(v1,B1);H2.visible=!1,d.add(H2);let d1=new Map;function U1(x){if(d1.has(x))return d1.get(x);let y1=Math.ceil((H.cols-1)/x),h1=Math.ceil((H.rows-1)/x),w1=new Uint32Array(y1*h1*6),Z2=0;for(let D2=0;D2<H.rows-1;D2+=x)for(let W2=0;W2<H.cols-1;W2+=x){let J2=Math.min(W2+x,H.cols-1),Y2=Math.min(D2+x,H.rows-1),Q2=D2*H.cols+W2,Y1=D2*H.cols+J2,M1=Y2*H.cols+W2,K1=Y2*H.cols+J2;w1[Z2++]=Q2,w1[Z2++]=M1,w1[Z2++]=Y1,w1[Z2++]=M1,w1[Z2++]=K1,w1[Z2++]=Y1}let G2=new M2.BufferAttribute(w1.subarray(0,Z2),1);return d1.set(x,G2),G2}return{mesh:d,height:E,info:H,thematic:z,merge(x,y1=1){let h1=y1===!0?2:y1||1,w1=h1>1?U1(h1):N1;if(v1.index!==w1)v1.setIndex(w1);if(H2.visible===x)return;H2.visible=x;for(let Z2 of J1)Z2.visible=!x},detail(x,y1,h1){if(x<0.6&&!m)m=!0,j8(()=>M8($+"lawn-field.webp",{priority:"low"})).then((w1)=>{w1.format=M2.RedFormat,w1.generateMipmaps=!1,w1.minFilter=M2.LinearFilter,w1.magFilter=M2.LinearFilter,w1.needsUpdate=!0,z.lawnField.value=w1,z.lawnReady.value=1,F()}).catch(()=>{m=!1});if(x>=0.16||z.sportReady.value||v)return;if(!H.sportsBounds?.some(([w1,Z2,G2,D2])=>y1.x+h1>=w1&&y1.x-h1<=G2&&y1.z+h1>=Z2&&y1.z-h1<=D2))return;v=!0,m3("athletics-grain").then((w1)=>{z.sportGrain.value=w1,z.sportReady.value=1,F()}).catch(()=>{}).finally(()=>{v=!1})},onChange(x){F=x},set(x,y1){if(x==="baseline"&&y1===1)L("satellite","sentinel-rgb.webp");if(x==="canopyHeights"&&y1)L("chm","canopy.png",!0);if((x==="contours"||x==="districtView")&&y1)L("districtTex","districts.png");z[x].value=y1}}}async function R6($){let J=$?.width,X=$?.height;if(!J||!X||typeof OffscreenCanvas!=="function")return null;let U=Math.ceil(J/16),D=Math.ceil(X/16),Y=new Uint8Array(U*D).fill(1),H=128,Q=new OffscreenCanvas(J,H),W=Q.getContext("2d",{willReadFrequently:!0});if(!W)return null;for(let I=0;I<X;I+=H){let _=Math.min(H,X-I);W.clearRect(0,0,J,H),W.drawImage($,0,I,J,_,0,0,J,_);let Z=W.getImageData(0,0,J,_).data;for(let N=0;N<_;N++){let B=(I+N>>4)*U,V=N*J*4;for(let F=0;F<J;F++)if(Z[V+F*4+3]<1)Y[B+(F>>4)]=0}await new Promise((N)=>setTimeout(N,0))}return{width:J,height:X,cols:U,full:Y}}import*as j2 from"three";function r5($,J){let{band:X,stroke:U,crossing:D,polygon:Y,guideArrow:H}=J;for(let Q of $){let P=function(O,E,R){if(!F.has(O))F.set(O,{type:E,points:[]});F.get(O).points.push(R)},L=function(O=new Set){for(let[E,R]of F)if(!O.has(E)){if(R.points.length>=2)U(R.type,R.points);F.delete(E)}},W=Q.sections,I=Q.axis==="x",_=Q.name==="成府路",Z=(O,E)=>I?[O,E]:[E,O],N=(O)=>Q.openings.some(([E,R])=>O>=E&&O<=R),B=(O,E,R)=>{let[T,S,A,c,w]=O;return Z(T,E<0?S+(A-S)*R:c+(w-c)*R)};for(let O of Q.links){let E=O.kind==="footway",R=O.kind==="cycleway";J.link(O.points,E?2.2:R?3.3:O.kind==="service"?4.2:6,E?"#b9b2a2":R?"#93958d":"#777a76",E?2:1)}let V=(O,E)=>Q.shoulderOpenings[O].some(([R,T])=>E>=R&&E<=T),F=new Map;for(let O=0;O<W.length;O++){let w=function(u,i,b){c.add(u),P(u,i,b)},[E,R,T,S,A]=W[O];if(O){let[u,i,b,v,m]=W[O-1],z=(E+u)/2,t=(B1,d,G1,J1,V1,h,N1)=>X(Z(u,B1),Z(u,d),Z(E,G1),Z(E,J1),V1,h,N1);t(i,m,A,R,"#757775",0.09,1);{if(!N(z)&&(v-b>0.45||S-T>0.45)){if(t(b,v,S,T,_?"#b5b2a5":"#7b9055",0.115,_?2:5),!_&&v-b>1.2&&S-T>1.2)t(b,b+0.2,T+0.2,T,"#b7b2a3",0.125,0),t(v-0.2,v,S,S-0.2,"#b7b2a3",0.125,0)}if(!I&&!V(1,z)){let B1=(d)=>d<135?1.15+0.8*Math.max(0,(d+460)/595):2.1;t(m,m+B1(u),A+B1(E),A,"#b8ad9c",0.074,2)}else if(_)for(let B1 of[-1,1]){if(V(B1<0?0:1,z))continue;let d=B1<0?i:m,G1=B1<0?R:A;t(d,d+B1*1.5,G1+B1*1.5,G1,"#a4a58a",0.092,1),t(d+B1*1.5,d+B1*4.7,G1+B1*4.7,G1+B1*1.5,"#999a93",0.087,1)}}}if(N(E)){L();continue}let c=new Set;if(S-T<0.45)w("center","opposing",Z(E,(S+T)/2));for(let u of[-1,1]){let i=u<0?R:A;if(!V(u<0?0:1,E))w("edge"+u,"edge",Z(E,i-u*0.28));if(Q.dividedRuns.some(([v,m,z])=>v===u&&E>=m&&E<=z)){let v=Q.dividedLanes;for(let m=1;m<v;m++)w(u+"lane"+m,"lane",B(W[O],u,m/v))}else if(I)w("cycle"+u,"edge",Z(E,i-u*2.65));if(O%22===12){let v=(I?1:-1)*u;H(B(W[O],u,0.5),I?[v,0]:[0,v])}}L(c)}L();for(let O of Q.crossingStations){let E=W.findIndex((w)=>w[0]>=O);if(E<=0)continue;let R=W[E-1],T=W[E],S=(O-R[0])/(T[0]-R[0]),A=(w)=>R[w]+S*(T[w]-R[w]),c=A(3)-A(2)>1?[[A(1),A(2)],[A(3),A(4)]]:[[A(1),A(4)]];for(let[w,u]of c)D([Z(O,w+0.25),Z(O,u-0.25)],4);for(let w of[-1,1]){let u=(I?1:-1)*w,i=O-u*4.1,b=w<0?A(1):A(3),v=w<0?A(2):A(4);U("stop",[Z(i,b+0.25),Z(i,v-0.25)])}}if(!I){let O=W.find((A)=>A[0]>=144),E=W.find((A)=>A[0]>=168),R=(O[2]+O[3])/2,T=(E[2]+E[3])/2,S=(A)=>Z(O[0]+(E[0]-O[0])*A,R+(T-R)*A);for(let A=1;A<11;A++){let c=A/11,[w,u]=S(c),i=c*1.75;Y([[w-i,u+0.85],[w+i,u-0.85],[w+i,u-0.55],[w-i,u+1.15]],"#e2decd",0.158)}}}}function a5($,J){let{stroke:X,polygon:U,profile:D,atDistance:Y,flat:H,quad:Q,beam:W}=J;for(let I of $.edges)X("seam",I);for(let I of $.observedEdges)X("curbJoint",I);for(let I of $.parking)U(I.ring,"#96948b",0.074);for(let I of $.bikes)U(I.ring,"#b2aa9b",0.074);for(let I of $.parking)for(let _ of I.rows)X("parking",_);for(let I of $.bikes)for(let[_,Z]of I.rows){let N=H(..._,0.73),B=H(...Z,0.73);W(H(..._,0.07),N,0.052,"#827e72"),W(N,B,0.052,"#a29e92"),W(B,H(...Z,0.07),0.052,"#827e72")}for(let I of $.stairs){let _=D(I.points,1.25),Z=_.at(-1).d,N=I.count||Math.max(2,Math.round(Z/0.43)),B=(P,L)=>[-1,1].map((O)=>H(P.x+O*P.nx*I.width/2,P.z+O*P.nz*I.width/2,L)),V=B(_[0],0.085),F;for(let P=1;P<=N;P++){let L=B(Y(_,P*Z/N),0.085),O=Math.max(...[...V,...L].map((R)=>R[1])),E=([R,,T],S)=>[R,S,T];if(Q(E(V[0],O),E(V[1],O),E(L[1],O),E(L[0],O),P%2?"#b1aa97":"#b9b19e"),F!==void 0)Q(E(V[0],F),E(V[1],F),E(V[1],O),E(V[0],O),"#948d7c");F=O,V=L}}for(let I of $.fixtures){let[_,Z]=I.p;if(I.type==="bollard"){W(H(_,Z,0.04),H(_,Z,0.85),0.18,"#787971");continue}let[N,B]=I.dir,V=(F,P,L)=>H(_+F*N-P*B,Z+F*B+P*N,L);if(W(V(-3.4,0,0),V(-3.4,0,2.9),0.12,"#6f777a"),Q(V(-3.4,-0.05,1.7),V(-3.4,0.55,1.7),V(-3.4,0.55,2.85),V(-3.4,-0.05,2.85),"#c9cfd2"),W(V(-3.4,0.25,2.86),V(-3.4,0.25,2.98),0.62,"#3f6f9a"),I.shelter){for(let E of[-2.8,0,2.8])W(V(E,0.95,0),V(E,0.95,2.55),0.1,"#737a7d"),W(V(E,-0.19999999999999998,0),V(E,-0.19999999999999998,2.55),0.08,"#737a7d");let O=(E,R,T)=>V(E,R,T);Q(O(-3.1,-0.6,2.75),O(3.1,-0.6,2.75),O(3.1,1.2,2.75),O(-3.1,1.2,2.75),"#c8cbca"),Q(O(-3.1,-0.6,2.55),O(3.1,-0.6,2.55),O(3.1,1.2,2.55),O(-3.1,1.2,2.55),"#8e9394");for(let[E,R,T,S]of[[-3.1,-0.6,3.1,-0.6],[-3.1,1.2,3.1,1.2],[-3.1,-0.6,-3.1,1.2],[3.1,-0.6,3.1,1.2]])Q(O(E,R,2.55),O(T,S,2.55),O(T,S,2.75),O(E,R,2.75),"#aeb2b2");Q(V(-2.8,0.95,0.25),V(2.8,0.95,0.25),V(2.8,0.95,2.2),V(-2.8,0.95,2.2),"#93a3a6");for(let E of[0.83,1.0699999999999998])Q(V(2.15,E,0.1),V(2.8,E,0.1),V(2.8,E,2.1),V(2.15,E,2.1),"#d9dcd4");Q(V(2.15,0.83,2.1),V(2.8,0.83,2.1),V(2.8,1.0699999999999998,2.1),V(2.15,1.0699999999999998,2.1),"#9ea3a3")}if(I.bench||I.shelter)W(V(-1.6,0.55,0.46),V(1.6,0.55,0.46),0.38,"#8a8f90")}}var c3={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function I0($,J){if($.length<2)return $;let[X,U]=J||(([N,B])=>[B[1]-N[1],N[0]-B[0]])([$[0],$.at(-1)]),D=Math.hypot(X,U),Y=X/D,H=U/D,Q=-H,W=Y,I=0;for(let[N,B]of $)I+=N*Y+B*H;I/=$.length;let _=$.map(([N,B])=>N*Q+B*W),Z=[Math.min(..._),Math.max(..._)];if($[0][0]*Q+$[0][1]*W>$.at(-1)[0]*Q+$.at(-1)[1]*W)Z.reverse();return Z.map((N)=>[I*Y+N*Q,I*H+N*W])}function t5($,J,X=c3.crosswalk.depth,U){let{bar:D,gap:Y}=c3.crosswalk,H=$.at(-1).d,Q=Math.floor((H+Y)/(D+Y)),W=(H-(Q-1)*(D+Y))/2,I=[];for(let _=0;_<Q;_++){let Z=J($,W+_*(D+Y)),[N,B]=U||[Z.nx,Z.nz],V=X/(2*Math.hypot(N,B));I.push([[-1,1].map((F)=>[Z.x+F*N*V,Z.z+F*B*V]),D])}return I}var S6={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function _0({center:$,direction:J,length:X,movement:U}){let D=Math.hypot(...J),Y=J[0]/D,H=J[1]/D;return S6[U].map(([Q,W])=>[$[0]+X*(W*Y+Q*H),$[1]+X*(W*H-Q*Y)])}var Z3="#eee9d9",e5="#c7c6b6",O0=new Map;function E8($){if(!O0.has($))O0.set($,[1,3,5].map((J)=>parseInt($.slice(J,J+2),16)/255));return O0.get($)}var $7="#6b6d6a",j6="#999791";async function J7(){let $=_3("art/environment/city-first.webp"),[J,X,U,D]=await Promise.all([y2("art/3d/surfaces.json",{fetcher:_8}),y2("data/zhongguancun-avenue.json",{fetcher:_8}),j8((Q)=>M8($||"art/environment/city-preview.webp?v=16200",Q?{cache:"reload"}:void 0)),j8((Q)=>M8("art/environment/city-land.webp?v=2",Q?{cache:"reload"}:void 0))]);U.anisotropy=4,S1.envCityMap.value=U,U.userData.standIn=Boolean($),S1.envLandMap.value=D;let Y=(Q)=>y2(Q,{read:"blob"}).then((W)=>new Response(W.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),H=O8.then(()=>Promise.all([Y("art/3d/paving.bin.gz"),Y("art/3d/bridge-decks.bin.gz"),y2("art/3d/footbridges.json")])).then(([Q,W,I])=>({packed:Q,deckBuffer:W,footbridges:I}));return{data:J,avenue:X,context:U,heavy:H}}function Z7($,J,X,U,{data:D,avenue:Y,context:H,heavy:Q},W){let I=H,{height:_}=J,Z=new j2.Group,N=new j2.Group,B=new j2.Group,V=new Map;$.add(Z,N),B.visible=!1,Z.add(B);let[F,P,L,O]=e8,E=new j2.PlaneGeometry(L-F,O-P,180,150);E.rotateX(-Math.PI/2),E.translate((L+F)/2,0,(P+O)/2);let R=E.attributes.position;for(let z=0;z<R.count;z++)R.setY(z,U(R.getX(z),R.getZ(z))-0.7);let T=new j2.ShaderMaterial({uniforms:J.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}",fragmentShader:`${Z8}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`}),S=new j2.Mesh(E,T);S.renderOrder=T5,$.add(S);let A=!1,c=0;if(I.userData.standIn)H3.then(()=>j8(()=>M8("art/environment/city-preview.webp?v=16200"))).then((z)=>{if(z.anisotropy=4,S1.envCityMap.value===I)S1.envCityMap.value=z,X();I.dispose(),I=z},(z)=>console.warn("City map",z));function w(z){let t=l2().textureSize>=1024?6:3;if(A||z>t||Date.now()<c)return;A=!0,O3.then(()=>M8("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((B1)=>{B1.anisotropy=4,S1.envCityMap.value=B1,I.dispose(),X()},()=>{A=!1,c=Date.now()+30000})}let u=[],i=!1,v={data:D,roads:Z,sports:N,outer:S,guide:B,detail:w,setWide:(z)=>{i=z;for(let t of u)t.setWide(z)}};Promise.all([Q,S8()]).then(([z])=>h8(()=>m(z))).catch((z)=>console.error("Campus surfaces",z));function m({packed:z,deckBuffer:t,footbridges:B1}){function d(G,k,f,g,r,D1=0,z1=null){let Q1=G.id+":"+Math.floor(k[0]/175)+","+Math.floor(k[2]/175),$1=V.get(Q1);if(!$1)$1={group:G,p:[],c:[],k:[],a:[]},V.set(Q1,$1);if($1.p.push(...k,...f,...g),$1.c.push(...r,...r,...r),$1.k.push(D1,D1,D1),G===N)$1.a.push(...z1?z1.flat():[0,0,0,0,0,0,0,0,0])}function G1(G,k,f){return[G,_(G,k)+f,k]}function J1(G,k,f,g,r,D1,z1=0,Q1=null){d(G,k,f,g,D1,z1,Q1&&[Q1[0],Q1[1],Q1[2]]),d(G,k,g,r,D1,z1,Q1&&[Q1[0],Q1[2],Q1[3]])}let V1={groundExtent:W?.groundExtent??{value:null},extentBounds:W?.bounds??{value:new j2.Vector4(0,0,1,1)}},h=2,N1={value:0},I1=new j2.Vector2,k1=(G)=>new j2.ShaderMaterial({side:j2.DoubleSide,uniforms:{...J.thematic,...V1,...G?{linePixel:N1}:{}},defines:{...W?.groundExtent?{GROUND_EXTENT:1}:{},...G?{LINES:1}:{}},...G?{transparent:!0,depthWrite:!1,blending:j2.CustomBlending,blendEquation:j2.AddEquation,blendSrc:j2.SrcAlphaFactor,blendDst:j2.OneMinusSrcAlphaFactor,blendSrcAlpha:j2.ZeroFactor,blendDstAlpha:j2.OneFactor}:{},vertexShader:`
    attribute vec3 tint;attribute float surface;varying vec3 ink,p;varying float k;
    #ifdef LINES
    attribute vec3 across;uniform float linePixel;varying float cover;
    #endif
    void main(){
      p=position;ink=tint;k=surface;
      #ifdef LINES
      // Half width in metres against the half width LINE_PX pixels need here (linePixel: metres
      // per pixel of the orthographic view, 0 when unknown).
      float hw=length(across),need=.5*${h.toFixed(2)}*linePixel;cover=1.;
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
    }`}),v1=k1(!1),H2=k1(!0);function d1(G,k,f){if(!f.isOrthographicCamera){N1.value=0;return}let g=G.getRenderTarget(),r=g?g.height:G.getDrawingBufferSize(I1).y;N1.value=(f.top-f.bottom)/f.zoom/Math.max(1,r)}function U1(G,k=2.4){let f=[],g=0;for(let r=1;r<G.length;r++){let[D1,z1]=G[r-1],[Q1,$1]=G[r],P1=Q1-D1,R1=$1-z1,f1=Math.hypot(P1,R1);if(f1<0.003)continue;let m1=Math.ceil(f1/k);for(let C1=0;C1<m1;C1++)f.push([D1+P1*C1/m1,z1+R1*C1/m1,g+f1*C1/m1]);g+=f1}if(g)f.push([...G.at(-1),g]);return f.map(([r,D1,z1],Q1)=>{let $1=f[Math.max(0,Q1-1)],P1=f[Math.min(f.length-1,Q1+1)],R1=P1[0]-$1[0],f1=P1[1]-$1[1],m1=Math.hypot(R1,f1)||1;return{x:r,z:D1,d:z1,nx:-f1/m1,nz:R1/m1}})}function x(G,k,f){let g=G.x+k*G.nx,r=G.z+k*G.nz;return[g,f===null?_(g,r):f,r]}function y1(G,k,f){let g={};for(let r of["x","z","nx","nz","d"])g[r]=G[r]+(k[r]-G[r])*f;return g}function h1(G,k,f,g,r,D1,z1=0,Q1=null){let $1=E8(r);for(let P1=1;P1<k.length;P1++){let R1=k[P1-1],f1=k[P1];if(f1.d<=R1.d)continue;for(let m1=R1.d;m1<f1.d-0.00001;){let C1=Q1?Q1[0]+Q1[1]:1,X1=m1-Math.floor((m1+0.0000001)/C1)*C1,_2=!Q1||X1<Q1[0]-0.0000001,X2=Q1?Math.min(f1.d,m1-X1+(_2?Q1[0]:C1)):f1.d;if(_2){let P2=y1(R1,f1,(m1-R1.d)/(f1.d-R1.d)),n1=y1(R1,f1,(X2-R1.d)/(f1.d-R1.d)),A2=[[P2,-1],[P2,1],[n1,1],[n1,-1]],B2=A2.map(([z2,s1])=>{let n2=x(z2,f+s1*g/2,null);return n2[1]+=D1,n2});J1(G,...B2,$1,z1,G===N?A2.map(([z2,s1])=>[z2.nx*s1*g/2,0,z2.nz*s1*g/2]):null)}m1=X2}}}function w1(G,k,f,g,r){let D1=new j2.Vector3(...k),z1=new j2.Vector3(...f),Q1=z1.clone().sub(D1).normalize(),$1=new j2.Vector3().crossVectors(Q1,Math.abs(Q1.y)>0.9?new j2.Vector3(1,0,0):new j2.Vector3(0,1,0)).normalize().multiplyScalar(g/2),P1=new j2.Vector3().crossVectors(Q1,$1).normalize().multiplyScalar(g/2),R1=(X1)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([_2,X2])=>X1.clone().addScaledVector($1,_2).addScaledVector(P1,X2).toArray()),f1=R1(D1),m1=R1(z1),C1=E8(r);for(let X1=0;X1<4;X1++)J1(G,f1[X1],f1[(X1+1)%4],m1[(X1+1)%4],m1[X1],C1);J1(G,...m1,C1)}let Z2=new DataView(z);for(let G=0;G<Z2.byteLength;G+=14){let k=Z2.getUint16(G+12,!0),f=[0,4,8].map((g)=>G1(Z2.getInt16(G+g,!0)/16,Z2.getInt16(G+g+2,!0)/16,0.032));d(Z,...f,E8(k===1?$7:k===4?"#a09b90":j6),k)}let G2=new DataView(t);for(let G=0;G<G2.byteLength;G+=40){if(G2.getUint8(G+39))continue;let k=[0,12,24].map((f)=>[0,4,8].map((g)=>G2.getFloat32(G+f+g,!0)));d(Z,...k,[36,37,38].map((f)=>G2.getUint8(G+f)/255))}function D2(G,k){let f=1;while(f<G.length-1&&G[f].d<k)f++;let g=G[f-1],r=G[f];return y1(g,r,j2.MathUtils.clamp((k-g.d)/(r.d-g.d),0,1))}function W2(G,k,f=0){let g=c3[G];h1(Z,k,f,g.width,g.color||Z3,g.lift??0.158,0,g.pattern)}function J2(G,k,f){for(let[g,r]of t5(U1(I0(G,f),1),D2,k,f))h1(Z,U1(g,1),0,r,"#dedbcc",0.162)}function Y2(G,k,f){let g=j2.ShapeUtils.triangulateShape(G.map(([r,D1])=>new j2.Vector2(r,D1)),[]);for(let r of g)d(Z,...r.map((D1)=>G1(...G[D1],f)),E8(k))}let Q2=Y.sections,Y1=(G)=>Y.openings.some(([k,f])=>G>=k&&G<=f);function M1(G,k,f){return G1(G,k,f)}function K1(G,k){if(k<Q2[0][0]||k>Q2.at(-1)[0])return!1;let f=Math.min(Q2.length-1,Math.round((k-Q2[0][0])/2));return G>=Q2[f][1]-0.45&&G<=Q2[f][3]+0.45}function j1(G,k){let f=G.findIndex((z1)=>z1[0]>=k);if(f<=0)return f===0?G[0]:G.at(-1);let g=G[f-1],r=G[f],D1=(k-g[0])/(r[0]-g[0]);return g.map((z1,Q1)=>z1+(r[Q1]-z1)*D1)}let e1=Y.junction.verges;for(let G=1;G<Q2.length;G++){let[k,f,,g]=Q2[G-1],[r,D1,,z1]=Q2[G];if(k<e1[0][0]||r>e1.at(-1)[0]||Y1((k+r)/2))continue;let[,Q1,$1]=j1(e1,k),[,P1,R1]=j1(e1,r);for(let[f1,m1,C1,X1]of[[Q1,f,D1,P1],[g,$1,R1,z1]])J1(Z,G1(f1,k,0.052),G1(m1,k,0.052),G1(C1,r,0.052),G1(X1,r,0.052),E8("#9a958b"),2)}for(let G of Y.sides){let k=U1(G.points,1.7),f=G.kind==="footway",g=G.kind==="cycleway";h1(Z,k,0,f?2.45:g?3.1:4.4,f?"#9c968c":g?"#878883":$7,0.067,f?2:1)}for(let G=1;G<Q2.length;G++){let[k,f,g,r]=Q2[G-1],[D1,z1,Q1,$1]=Q2[G],P1=(R1,f1,m1,C1,X1,_2,X2)=>{let P2=Math.max(1,Math.ceil(Math.max(Math.abs(f1-R1),Math.abs(m1-C1))/2));for(let n1=0;n1<P2;n1++){let A2=n1/P2,B2=(n1+1)/P2;J1(Z,M1(R1+(f1-R1)*A2,k,X1),M1(R1+(f1-R1)*B2,k,X1),M1(C1+(m1-C1)*B2,D1,X1),M1(C1+(m1-C1)*A2,D1,X1),E8(_2),X2)}};if(P1(f,g,Q1,z1,0.09,"#767875",1),P1(g,r,$1,Q1,0.09,"#777975",1),!Y1((k+D1)/2))P1(g-0.22,g+0.22,Q1+0.22,Q1-0.22,0.16,"#c2baa1",0),P1(f-0.16,f+0.1,z1+0.1,z1-0.16,0.12,"#a8a596",0),P1(r-0.1,r+0.16,$1+0.16,$1-0.1,0.12,"#a8a596",0);if(G%28===0&&!Y1(k))for(let[R1,f1]of[[(f+g)/2,1],[(g+r)/2,-1]]){let m1=(X1,_2)=>G1(R1+_2,k+f1*X1,0.18),C1=E8("#afd6d9");J1(B,m1(-1.9,-0.18),m1(-1.9,0.18),m1(0.3,0.18),m1(0.3,-0.18),C1),d(B,m1(0.3,-0.72),m1(0.3,0.72),m1(2,0),C1)}}function a1(G){let k=Y.openings.find(([r,D1])=>G>=r&&G<=D1),[f,g]=k?[k[0]-20,k[1]+20]:[G-12,G+12];return[j1(Q2,g)[2]-j1(Q2,f)[2],g-f]}for(let G of Y.markings)if(G.type==="crosswalk"){let k=G.points.reduce((f,g)=>f+g[1],0)/G.points.length;J2(G.points,G.depth,a1(k))}else if(G.type==="arrow")Y2(_0(G),Z3,0.16);else W2(G.type,U1(G.points,1.4));let V2={profile:U1,atDistance:D2,flat:G1,crossing:J2,polygon:Y2,link:(G,k,f,g)=>h1(Z,U1(G,1.8),0,k,f,0.068,g),stroke:(G,k)=>W2(G,U1(k,1.4)),beam:(G,k,f,g)=>w1(Z,G,k,f,g),quad:(G,k,f,g,r)=>J1(Z,G,k,f,g,E8(r)),band:(G,k,f,g,r,D1,z1)=>{let Q1=Math.max(1,Math.ceil(Math.max(Math.hypot(k[0]-G[0],k[1]-G[1]),Math.hypot(f[0]-g[0],f[1]-g[1]))/2)),$1=(P1,R1,f1)=>G1(P1[0]+(R1[0]-P1[0])*f1/Q1,P1[1]+(R1[1]-P1[1])*f1/Q1,D1);for(let P1=0;P1<Q1;P1++)J1(Z,$1(G,k,P1),$1(G,k,P1+1),$1(g,f,P1+1),$1(g,f,P1),E8(r),z1)},guideArrow:(G,k)=>{let f=_0({center:G,direction:k,length:3.6,movement:"through"}),g=j2.ShapeUtils.triangulateShape(f.map(([r,D1])=>new j2.Vector2(r,D1)),[]);for(let r of g)d(B,...r.map((D1)=>G1(...f[D1],0.18)),E8("#afd6d9"))}};r5(D.citySections,V2),a5(D.campusStreets,V2);function q2(G,k){return D.citySections.some((f)=>{let[g,r]=f.axis==="x"?[G,k]:[k,G];if(g<f.sections[0][0]||g>f.sections.at(-1)[0])return!1;let[,D1,,,z1]=j1(f.sections,g);return r>=D1-1&&r<=z1+1&&f.crossingStations.some((Q1)=>Math.abs(Q1-g)<9)})}function $2(G,k){return D.citySections.some((f)=>{let[g,r]=f.axis==="x"?[G,k]:[k,G];if(g<f.sections[0][0]||g>f.sections.at(-1)[0])return!1;let[,D1,,,z1]=j1(f.sections,g);return r>=D1-6&&r<=z1+6})}let M=Y.markings.filter((G)=>G.type==="crosswalk").map((G)=>{let k=G.points.reduce((f,g)=>f+g[1],0)/G.points.length;return I0(G.points,a1(k))}),q=(G,k)=>M.some(([f,g])=>{let r=g[0]-f[0],D1=g[1]-f[1],z1=Math.max(0,Math.min(1,((G-f[0])*r+(k-f[1])*D1)/(r*r+D1*D1)));return Math.hypot(f[0]+r*z1-G,f[1]+D1*z1-k)<5});for(let{p:G,axis:k,width:f,marked:g}of D.crossings){let[r,D1]=G,[z1,Q1]=k,$1=-Q1,P1=z1;if(K1(r,D1)||q(r,D1)||q2(r,D1)||g==="location only"&&$2(r,D1))continue;J2([[r-$1*f/2,D1-P1*f/2],[r+$1*f/2,D1+P1*f/2]],3.3)}for(let G of D.imagePaint.filter((k)=>!K1(...k.points[0])))h1(Z,U1(G.points),0,G.width,G.color,0.121);for(let[,G]of D.curbs){let k=U1(G,1);for(let f=1;f<k.length;f++){let g=k[f-1],r=k[f];w1(Z,[g.x,_(g.x,g.z)+0.12,g.z],[r.x,_(r.x,r.z)+0.12,r.z],0.145,"#bab6a6")}}let s=[];for(let{p:G,axis:k,width:f}of D.signals){if(s.some((P1)=>Math.hypot(P1[0]-G[0],P1[1]-G[1])<9))continue;s.push(G);let[g,r]=k,D1=G[1]+g*(f/2+0.8),z1=G[0]-r*(f/2+0.8);if(K1(...G)){let[,P1,,R1]=j1(Q2,D1);z1=r>0?P1-0.7:R1+0.7}let Q1=_(z1,D1);w1(Z,[z1,Q1,D1],[z1,Q1+4.5,D1],0.14,e5);let $1=[z1+r*2.8,Q1+4.35,D1-g*2.8];w1(Z,[z1,Q1+4.35,D1],$1,0.13,e5),w1(Z,[$1[0],$1[1]-0.72,$1[2]],$1,0.3,"#404845");for(let P1=0;P1<3;P1++){let R1=[$1[0]-g*0.17,$1[1]-0.13-0.23*P1,$1[2]-r*0.17];w1(Z,R1,[R1[0]-g*0.05,R1[1],R1[2]-r*0.05],0.13,["#ad7465","#a79764","#688b75"][P1])}}let n=U,p={walk:E8("#8f928e"),fascia:E8("#bec1c0"),soffit:E8("#959a9a"),panel:E8("#c9cbc8"),inner:E8("#b3b5b2"),rail:"#7d878b",pier:"#c2bfb7",tread:E8("#aaa79e"),riser:E8("#8e8b83")},l=0.9,A1=1.15,E1=(G,k,f)=>[G[0]+k[0]*f,G[1]+k[1]*f],W1=(G,k)=>{let f=k[0]-G[0],g=k[1]-G[1],r=Math.hypot(f,g)||1;return[f/r,g/r]},_1=(G,k)=>[G[0],k,G[1]];function p1(G,k,f,g,r){let D1=[r[0]*0.08,r[1]*0.08],Q1=[G[0]-D1[0],G[1]-D1[1]],$1=[k[0]-D1[0],k[1]-D1[1]],P1=[G[0]+D1[0],G[1]+D1[1]],R1=[k[0]+D1[0],k[1]+D1[1]];J1(Z,_1(P1,f-l*0.5),_1(R1,g-l*0.5),_1(R1,g+0.3),_1(P1,f+0.3),p.panel),J1(Z,_1(Q1,f),_1($1,g),_1($1,g+0.3),_1(Q1,f+0.3),p.inner),J1(Z,_1(P1,f+0.3),_1(R1,g+0.3),_1($1,g+0.3),_1(Q1,f+0.3),p.panel);let f1=Math.hypot(k[0]-G[0],k[1]-G[1]),m1=Math.max(1,Math.round(f1/1.5));for(let C1=0;C1<=m1;C1++){let X1=C1/m1,_2=f+(g-f)*X1,X2=G[0]+(k[0]-G[0])*X1,P2=G[1]+(k[1]-G[1])*X1;w1(Z,[X2,_2+0.3,P2],[X2,_2+A1,P2],0.06,p.rail)}for(let C1 of[0.7,A1])w1(Z,[G[0],f+C1,G[1]],[k[0],g+C1,k[1]],C1===A1?0.07:0.045,p.rail)}function O1(G,k,f,g,r,D1=[!0,!0],z1=l){let Q1=W1(G,k),$1=[-Q1[1],Q1[0]],P1=r/2,R1=[G[0]+$1[0]*P1,G[1]+$1[1]*P1],f1=[G[0]-$1[0]*P1,G[1]-$1[1]*P1],m1=[k[0]+$1[0]*P1,k[1]+$1[1]*P1],C1=[k[0]-$1[0]*P1,k[1]-$1[1]*P1];J1(Z,_1(R1,f),_1(m1,g),_1(C1,g),_1(f1,f),p.walk),J1(Z,_1(R1,f-z1),_1(m1,g-z1),_1(C1,g-z1),_1(f1,f-z1),p.soffit);for(let[X1,_2]of[[R1,m1],[f1,C1]])J1(Z,_1(X1,f),_1(_2,g),_1(_2,g-z1),_1(X1,f-z1),p.fascia);if(D1[0])p1(R1,m1,f,g,$1);if(D1[1])p1(f1,C1,f,g,[-$1[0],-$1[1]])}function K2(G,k,f,g,r=l){let D1=[-k[1],k[0]],z1=g/2,Q1=[G[0]+D1[0]*z1,G[1]+D1[1]*z1],$1=[G[0]-D1[0]*z1,G[1]-D1[1]*z1];return J1(Z,_1(Q1,f),_1($1,f),_1($1,f-r),_1(Q1,f-r),p.fascia),[Q1,$1]}function I2(G,k,f=0.7){let g=n(G[0],G[1]);if(k-g<0.3)return;w1(Z,[G[0],g,G[1]],[G[0],k,G[1]],f,p.pier)}for(let G of B1?.bridges||[]){let k=G.width,f=-1/0;for(let Q1 of G.decks)for(let $1=1;$1<Q1.length;$1++)for(let P1=0;P1<=1;P1+=0.05){let R1=Q1[$1-1][0]+(Q1[$1][0]-Q1[$1-1][0])*P1,f1=Q1[$1-1][1]+(Q1[$1][1]-Q1[$1-1][1])*P1;f=Math.max(f,n(R1,f1))}let g=f+5+l,r=(Q1)=>Q1[0].toFixed(1)+","+Q1[1].toFixed(1),D1=new Map;for(let Q1 of G.flights){if(!D1.has(r(Q1.at)))D1.set(r(Q1.at),[]);D1.get(r(Q1.at)).push(Q1)}let z1=new Map;for(let Q1 of G.decks)for(let $1 of[Q1[0],Q1.at(-1)])z1.set(r($1),(z1.get(r($1))||0)+1);for(let Q1 of G.decks)for(let $1=1;$1<Q1.length;$1++){let P1=Q1[$1-1],R1=Q1[$1],f1=W1(P1,R1),m1=[-f1[1],f1[0]],C1=[!1,!1];for(let[X1,_2,X2]of[[P1,-1,!0],[R1,1,!1]]){if(X2?$1!==1:$1!==Q1.length-1)continue;let P2=D1.get(r(X1))||[],n1=z1.get(r(X1))>1,A2=P2.length?Math.max(...P2.map((s1)=>s1.width))+0.3:n1?k/2:0.4,B2=E1(X1,f1,_2*A2);if(O1(X2?B2:X1,X2?X1:B2,g,g,k,[!P2.some((s1)=>s1.dir[0]*m1[0]+s1.dir[1]*m1[1]>0.5),!P2.some((s1)=>s1.dir[0]*m1[0]+s1.dir[1]*m1[1]<-0.5)]),!n1){let[s1,n2]=K2(B2,f1,g,k);if(!P2.some((x2)=>x2.dir[0]*f1[0]*_2+x2.dir[1]*f1[1]*_2>0.5))p1(s1,n2,g,g,[f1[0]*_2,f1[1]*_2])}let z2=n(X1[0],X1[1]);w1(Z,[X1[0]-m1[0]*k*0.25,z2,X1[1]-m1[1]*k*0.25],[X1[0]-m1[0]*k*0.25,g-l,X1[1]-m1[1]*k*0.25],0.8,p.pier),w1(Z,[X1[0]+m1[0]*k*0.25,z2,X1[1]+m1[1]*k*0.25],[X1[0]+m1[0]*k*0.25,g-l,X1[1]+m1[1]*k*0.25],0.8,p.pier),w1(Z,[X1[0]-m1[0]*k*0.42,g-l-0.35,X1[1]-m1[1]*k*0.42],[X1[0]+m1[0]*k*0.42,g-l-0.35,X1[1]+m1[1]*k*0.42],0.7,p.pier)}if(O1(P1,R1,g,g,k),$1<Q1.length-1){let X1=k/2,_2=R1,X2=[[-X1,-X1],[X1,-X1],[X1,X1],[-X1,X1]].map(([P2,n1])=>[_2[0]+f1[0]*P2+m1[0]*n1,_2[1]+f1[1]*P2+m1[1]*n1]);J1(Z,...X2.map((P2)=>_1(P2,g+0.004)),p.walk),J1(Z,...X2.map((P2)=>_1(P2,g-l)),p.soffit)}}for(let Q1 of G.flights){let{dir:$1,width:P1}=Q1,R1=G.decks.find((L2)=>r(L2[0])===r(Q1.at)||r(L2.at(-1))===r(Q1.at)),f1=R1?r(R1[0])===r(Q1.at)?W1(R1[1],R1[0]):W1(R1.at(-2),R1.at(-1)):$1,C1=Math.abs($1[0]*-f1[1]+$1[1]*f1[0])>0.5?E1(E1(Q1.at,f1,P1/2+0.15),$1,k/2):E1(Q1.at,$1,P1+0.3),X1=E1(C1,$1,14),_2=g-n(X1[0],X1[1]),X2=Math.max(4,Math.round(_2/0.155)),P2=_2/X2,n1=0.3,A2=Math.floor(X2/2),B2=1.6,z2=(L2)=>L2*n1+(L2>A2?B2-n1:0),s1=[-$1[1],$1[0]],n2=P1/2,x2=(L2,r2,e)=>[C1[0]+$1[0]*L2+s1[0]*n2*e,r2,C1[1]+$1[1]*L2+s1[1]*n2*e];for(let L2=0;L2<X2;L2++){let r2=g-(L2+1)*P2,e=z2(L2),F1=L2===A2-1?z2(L2)+B2:z2(L2)+n1;J1(Z,x2(e,r2+P2,-1),x2(e,r2+P2,1),x2(e,r2,1),x2(e,r2,-1),p.riser),J1(Z,x2(e,r2,-1),x2(e,r2,1),x2(F1,r2,1),x2(F1,r2,-1),p.tread)}let $8=z2(X2-1)+n1;for(let L2 of[-1,1]){let r2=[C1[0]+s1[0]*n2*L2,C1[1]+s1[1]*n2*L2],e=[r2[0]+$1[0]*$8,r2[1]+$1[1]*$8];J1(Z,_1(r2,g),_1(e,g-_2+P2),_1(e,g-_2-0.35),_1(r2,g-0.75),p.fascia),p1(r2,e,g,g-_2+P2,[s1[0]*L2,s1[1]*L2])}J1(Z,x2(0,g-0.75,-1),x2(0,g-0.75,1),x2($8,g-_2-0.35,1),x2($8,g-_2-0.35,-1),p.soffit);let H8=E1(C1,$1,z2(A2)+B2/2);I2(H8,g-_2/2-0.3,0.5)}for(let Q1 of G.ramps){let{points:$1,width:P1}=Q1,R1=[0];for(let X1=1;X1<$1.length;X1++)R1.push(R1[X1-1]+Math.hypot($1[X1][0]-$1[X1-1][0],$1[X1][1]-$1[X1-1][1]));let f1=n(...$1.at(-1))+0.05,m1=R1.at(-1),C1=(X1)=>g+(f1-g)*X1/m1;for(let X1=1;X1<$1.length;X1++){let _2=$1[X1-1],X2=$1[X1],P2=C1(R1[X1-1]),n1=C1(R1[X1]),A2=Math.max(0.45,Math.min(l,Math.min(P2,n1)-n(...X2)));if(O1(_2,X2,P2,n1,P1,[!0,!0],Math.min(P2,n1)-Math.max(n(..._2),n(...X2))<1.6?Math.max(P2,n1)-Math.min(n(..._2),n(...X2)):A2),X1<$1.length-1){let B2=W1(_2,X2),z2=X2,s1=P1/2,n2=[[z2[0]-B2[0]*s1-B2[1]*s1,z2[1]-B2[1]*s1+B2[0]*s1],[z2[0]+B2[0]*s1-B2[1]*s1,z2[1]+B2[1]*s1+B2[0]*s1],[z2[0]+B2[0]*s1+B2[1]*s1,z2[1]+B2[1]*s1-B2[0]*s1],[z2[0]-B2[0]*s1+B2[1]*s1,z2[1]-B2[1]*s1-B2[0]*s1]];J1(Z,...n2.map((x2)=>_1(x2,n1+0.005)),p.walk)}}for(let X1 of Q1.columns||[]){let _2=0,X2=1/0;for(let A2=0;A2<$1.length;A2++){let B2=Math.hypot($1[A2][0]-X1[0],$1[A2][1]-X1[1]);if(B2<X2)X2=B2,_2=A2}let P2=0,n1=1/0;for(let A2=1;A2<$1.length;A2++){let B2=$1[A2-1],z2=$1[A2],s1=z2[0]-B2[0],n2=z2[1]-B2[1],x2=Math.hypot(s1,n2)||1,$8=Math.max(0,Math.min(1,((X1[0]-B2[0])*s1+(X1[1]-B2[1])*n2)/(x2*x2))),H8=Math.hypot(B2[0]+s1*$8-X1[0],B2[1]+n2*$8-X1[1]);if(H8<n1)n1=H8,P2=R1[A2-1]+x2*$8}if(C1(P2)-n(X1[0],X1[1])>1.8)I2(X1,C1(P2)-l,0.55)}}}for(let[G,k]of D.sportsPaint)h1(N,U1(k,1.65),0,G,Z3,0.082);for(let[G,k,f,g]of D.goals){let r=_((G[0]+k[0])/2,(G[1]+k[1])/2)+0.055,D1=(z1,Q1,$1=0)=>[z1[0]-f[0]*$1,r+Q1,z1[1]-f[1]*$1];for(let z1 of[G,k])w1(N,D1(z1,0),D1(z1,g),0.1,Z3),w1(N,D1(z1,g),D1(z1,g*0.77,1.1),0.07,Z3),w1(N,D1(z1,g*0.77,1.1),D1(z1,0,1.5),0.07,Z3);w1(N,D1(G,g),D1(k,g),0.1,Z3),w1(N,D1(G,g*0.77,1.1),D1(k,g*0.77,1.1),0.07,Z3)}let L1=new Map;for(let G of V.values()){if(!L1.has(G.group))L1.set(G.group,[]);L1.get(G.group).push({position:G.p,tint:G.c,surface:G.k,...G.group===N?{across:G.a}:{}})}for(let[G,k]of L1)u.push(G===N?z3(G,H2,k,{position:3,tint:3,surface:1,across:3}):z3(G,v1,k,{position:3,tint:3,surface:1}));N.traverse((G)=>{if(G.isMesh)G.onBeforeRender=d1});for(let G of u)G.setWide(i);for(let G of[Z,N])G.traverse((k)=>{if(k.isMesh)k.renderOrder=u3});V.clear(),X()}return v}import*as A3 from"three";function K7($,J,X,U,D,Y,H,Q=[]){let W=window.CAMPUS,I=[],_=new A3.Vector3,Z=null;function N(h){if(!H||h.button>0)return;Z={id:h.currentTarget.dataset.id,x:h.clientX,y:h.clientY,pointer:h.pointerId},H.dispatchEvent(new PointerEvent("pointerdown",h)),h.preventDefault()}addEventListener("pointerup",(h)=>{if(!Z||h.pointerId!==Z.pointer)return;let{id:N1,x:I1,y:k1}=Z;if(Z=null,N1&&Math.hypot(h.clientX-I1,h.clientY-k1)<6)setTimeout(()=>D(N1))},!0),addEventListener("pointercancel",()=>{Z=null});let B=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function V(h){let N1=J.get(h.id);if(N1){let k1=h.campus==="thu"&&h.point;return new A3.Vector3(k1?k1[0]:N1.origin[0],N1.bounds[4]+1.3,k1?k1[1]:N1.origin[2])}let I1=h.point;if(!I1){let k1=(h.x-W.screenOrigin[0])/2.1213203436,v1=(h.y-W.screenOrigin[1])/1.0606601718;I1=[(k1+v1)/2,(v1-k1)/2]}return new A3.Vector3(I1[0],U.height(...I1)+0.5,I1[1])}let F={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},P=Object.fromEntries(Object.entries(F).filter(([,h])=>h)),L=new Map;for(let h of $.values()){let N1=V(h);if(!Number.isFinite(N1.x)||!Number.isFinite(N1.z))continue;let I1=B.indexOf(h.district);L.set(h.id,{id:h.id,name:h.name,short:P[h.id],district:h.district,pt:N1,rank:X.has(h.id)||h.major?-1:I1<0?6:I1,known:!["未命名","待核","未核名","地图单体"].some((k1)=>h.name.includes(k1)),source:h.source,title:[h.name,...h.aliases||[]].join(" · ")})}let O=new Map,E=new Map,R=(h,N1)=>Math.floor(h/30)+","+Math.floor(N1/30);for(let h of L.values()){let N1=R(h.pt.x,h.pt.z);if(!E.has(N1))E.set(N1,[]);E.get(N1).push(h)}for(let h of L.values()){let N1=Math.floor(h.pt.x/30),I1=Math.floor(h.pt.z/30);for(let k1=-1;k1<=1;k1++)for(let v1=-1;v1<=1;v1++)for(let H2 of E.get(N1+k1+","+(I1+v1))||[]){if(H2===h||h.name.length<2||H2.name.length<2||!(h.name.includes(H2.name)||H2.name.includes(h.name)))continue;if((h.pt.x-H2.pt.x)**2+(h.pt.z-H2.pt.z)**2>900)continue;if(!O.has(h.id))O.set(h.id,[]);O.get(h.id).push(H2.id)}}let T=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],S=[...L.values()].sort((h,N1)=>h.rank-N1.rank),A=T.map(([h,N1])=>L.has(h)?{...L.get(h),name:N1||L.get(h).name,priority:!0}:null).filter(Boolean),c=new Set(A.map((h)=>h.id)),w=S.filter((h)=>$.get(h.id)?.major&&!c.has(h.id)),u=420,i={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},b=[...L.values()].filter((h)=>h.known&&((h.id in F)||(h.district in i))&&!c.has(h.id)&&h.name.length>=2&&h.name.length<=12).map((h)=>({...h,weight:h.id in F?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(h.name)?0.8:i[h.district]})),v=U.info.labels.map(([h,N1,I1])=>({pt:new A3.Vector3(h,I1-U.info.datum+0.12,N1),n:I1,name:I1+" m"})),m=U.info.laser.map(([h,N1,I1,k1,v1,H2,d1])=>({pt:new A3.Vector3(h,U.height(h,N1)+0.3,N1),name:I1.toFixed(2)+" m · "+k1,title:v1+" · "+H2+" · "+d1})),z=new Map,t=4,B1=[],d=0;function G1(h){let N1=performance.now();if(N1-d<300)return;d=N1;let I1=h.getBoundingClientRect();B1=[];for(let k1 of Q){let v1=k1.getBoundingClientRect();if(v1.width&&v1.height&&!k1.closest("[hidden]"))B1.push([v1.left-I1.left,v1.top-I1.top,v1.right-I1.left,v1.bottom-I1.top])}}function J1(h,N1,I1,k1,v1,H2){let d1=h-I1/2-t,U1=h+I1/2+t,x=N1-k1-2,y1=N1+2;if(d1<0||U1>v1||x<0)return!1;return!B1.some(([h1,w1,Z2,G2])=>d1<Z2&&U1>h1&&x<G2&&y1>w1)}function V1(h,N1,I1,k1,v1){G1(N1);let{clientWidth:H2,clientHeight:d1}=N1,U1=v1.density==="major",x=[],y1=new Set,h1=new Set,w1=0,Z2=H2<600,G2=H2<600?12:28,D2=H2<600?42:55;function W2(K1,j1,e1=!1){if(!K1)return;if(_.copy(K1.pt),v1.flat&&j1==="name")_.y=U.height(_.x,_.z)+0.5;if(_.project(h),_.z<-1||_.z>1||Math.abs(_.x)>1||_.y<-1||!e1&&_.y>1)return;let a1=j1==="minor";if(a1)j1="name";let V2=a1?Z2?10:12:j1==="name"?Z2?10.5:13:j1==="zone"?12:6.5,q2=j1==="name"?e1?18:6:16,$2=(_.x+1)*H2/2,M=e1?Math.max(40,(1-_.y)*d1/2):(1-_.y)*d1/2,q=(K1.name.length*V2+q2)/2,s=j1==="name"?"marker"+(K1.id===k1?" selected":a1?" minor":""):"height-label "+j1,n=s+(innerWidth>730?"|w|":"|n|")+K1.name,p=z.get(n),l=p?p[0]/2+t:q;if($2<l||$2>H2-l||M<(p?p[1]+2:23)||M<23||M>d1-8||p&&!J1($2,M,p[0],p[1],H2,d1))return;if(!e1&&U1&&j1==="name"&&(M<Math.min(80,d1*0.16)||M>d1-Math.min(95,d1*0.12)))return;let A1=a1?6:U1?G2:4,E1=a1?26:U1?D2:25;if(!e1&&(y1.has(K1.name)||O.get(K1.id)?.some((K2)=>h1.has(K2))||x.some(([K2,I2,L1])=>Math.abs(K2-$2)<L1+q+A1&&Math.abs(I2-M)<E1)))return;let W1=I[w1];if(!W1)W1=document.createElement("button"),W1.type="button",W1.onpointerdown=N,W1.onclick=(K2)=>{if((!H||K2.detail===0)&&W1.dataset.id)D(W1.dataset.id)},I.push(W1),Y.append(W1);if(w1++,W1.hidden)W1.hidden=!1;if(W1.className!==s)W1.className=s;if(W1.textContent!==K1.name)W1.textContent=K1.name;if(!p){let K2=[W1.offsetWidth,W1.offsetHeight];if(K2[0]>0){if(z.set(n,K2),!J1($2,M,K2[0],K2[1],H2,d1)){W1.hidden=!0,w1--;return}}}let _1=K1.title||K1.name,p1=K1.id||"",O1=j1==="name"?0:-1;if(W1.title!==_1)W1.title=_1;if(W1.dataset.id!==p1)W1.dataset.id=p1;if(W1.tabIndex!==O1)W1.tabIndex=O1;if(W1.style.translate=Math.round($2)+"px "+Math.round(M)+"px",x.push([$2,M,q]),j1==="name"){if(y1.add(K1.name),K1.id)h1.add(K1.id)}}let J2=v1.density!=="none";if(J2&&v1.zones)for(let K1 of v1.zones)W2(K1,"zone");if(J2){let K1=L.get(k1),j1=v1.focusPin?.id===k1?v1.focusPin.pt:null,e1=K1&&v1.top?.(k1);W2(K1&&j1?{...K1,pt:j1}:K1&&e1>K1.pt.y-1.3?{...K1,pt:K1.pt.clone().setY(e1+1.3)}:K1,"name",!0)}if(v1.laser)for(let K1 of m)W2(K1,"laser");if(v1.contours){for(let K1 of v)if(K1.n%v1.interval===0)W2(K1,"contour")}let Y2=J.get(k1)?.bounds||$.get(k1)?.bounds,Q2=Y2?(K1)=>K1.x>Y2[0]-4&&K1.x<Y2[3]+4&&K1.z>Y2[2]-4&&K1.z<Y2[5]+4:()=>!1,Y1=S;if(v1.density==="major"){for(let K1 of w)_.copy(K1.pt).project(h),K1.distance=_.x**2+_.y**2;Y1=[...A,...w.sort((K1,j1)=>K1.distance-j1.distance)]}let M1=Math.max(4,Math.min(10,Math.round(H2*d1/60000)+1));if(J2)for(let K1 of Y1){if(v1.density==="major"&&y1.size>=M1)break;if(!K1.known||K1.id===k1||Q2(K1.pt)||!K1.priority&&(I1>680&&K1.rank>4||I1>350&&K1.rank>7))continue;W2(K1,"name")}if(J2&&v1.density==="major"&&I1<u){let K1=I1*1.3,j1=v1.center?.x??0,e1=v1.center?.z??0,a1=[];for(let $2 of b){if(I1>260&&$2.weight>0.3||Math.abs($2.pt.x-j1)>K1||Math.abs($2.pt.z-e1)>K1||h1.has($2.id)||$2.id===k1||Q2($2.pt))continue;if(_.copy($2.pt).project(h),Math.abs(_.x)>0.92||Math.abs(_.y)>0.92)continue;a1.push([$2.weight+Math.hypot(_.x,_.y*0.8),$2])}a1.sort(($2,M)=>$2[0]-M[0]);let V2=H2<600?5:9,q2=0;for(let[,$2]of a1){if(q2>=V2)break;let M=w1;if(W2($2.short?{...$2,name:$2.short}:$2,"minor"),w1>M)q2++}}for(let K1=w1;K1<I.length;K1++)if(!I[K1].hidden)I[K1].hidden=!0}return{render:V1,anchor:V}}import{Controls as z6,MOUSE as L3,Quaternion as X7,Spherical as Y7,TOUCH as P3,Vector2 as l8,Vector3 as a8,Plane as k6,Ray as w6,MathUtils as g6}from"three";var Q7={type:"change"},F0={type:"start"},V7={type:"end"},d3=new w6,H7=new k6,v6=Math.cos(70*g6.DEG2RAD),U8=new a8,z8=2*Math.PI,e2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},E0=0.000001;class A0 extends z6{constructor($,J=null){super($,J);if(this.state=e2.NONE,this.enabled=!0,this.target=new a8,this.cursor=new a8,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:L3.ROTATE,MIDDLE:L3.DOLLY,RIGHT:L3.PAN},this.touches={ONE:P3.ROTATE,TWO:P3.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new a8,this._lastQuaternion=new X7,this._lastTargetPosition=new a8,this._quat=new X7().setFromUnitVectors($.up,new a8(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Y7,this._sphericalDelta=new Y7,this._scale=1,this._panOffset=new a8,this._rotateStart=new l8,this._rotateEnd=new l8,this._rotateDelta=new l8,this._panStart=new l8,this._panEnd=new l8,this._panDelta=new l8,this._dollyStart=new l8,this._dollyEnd=new l8,this._dollyDelta=new l8,this._dollyDirection=new a8,this._mouse=new l8,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=f6.bind(this),this._onPointerDown=x6.bind(this),this._onPointerUp=b6.bind(this),this._onContextMenu=d6.bind(this),this._onMouseWheel=h6.bind(this),this._onKeyDown=p6.bind(this),this._onTouchStart=m6.bind(this),this._onTouchMove=c6.bind(this),this._onMouseDown=y6.bind(this),this._onMouseMove=u6.bind(this),this._interceptControlDown=l6.bind(this),this._interceptControlUp=o6.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Q7),this.update(),this.state=e2.NONE}update($=null){let J=this.object.position;if(U8.copy(J).sub(this.target),U8.applyQuaternion(this._quat),this._spherical.setFromVector3(U8),this.autoRotate&&this.state===e2.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let X=this.minAzimuthAngle,U=this.maxAzimuthAngle;if(isFinite(X)&&isFinite(U)){if(X<-Math.PI)X+=z8;else if(X>Math.PI)X-=z8;if(U<-Math.PI)U+=z8;else if(U>Math.PI)U-=z8;if(X<=U)this._spherical.theta=Math.max(X,Math.min(U,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(X+U)/2?Math.max(X,this._spherical.theta):Math.min(U,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let D=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let Y=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),D=Y!=this._spherical.radius}if(U8.setFromSpherical(this._spherical),U8.applyQuaternion(this._quatInverse),J.copy(this.target).add(U8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let Y=null;if(this.object.isPerspectiveCamera){let H=U8.length();Y=this._clampDistance(H*this._scale);let Q=H-Y;this.object.position.addScaledVector(this._dollyDirection,Q),this.object.updateMatrixWorld(),D=!!Q}else if(this.object.isOrthographicCamera){let H=new a8(this._mouse.x,this._mouse.y,0);H.unproject(this.object);let Q=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),D=Q!==this.object.zoom;let W=new a8(this._mouse.x,this._mouse.y,0);W.unproject(this.object),this.object.position.sub(W).add(H),this.object.updateMatrixWorld(),Y=U8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(Y!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(Y).add(this.object.position);else if(d3.origin.copy(this.object.position),d3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(d3.direction))<v6)this.object.lookAt(this.target);else H7.setFromNormalAndCoplanarPoint(this.object.up,this.target),d3.intersectPlane(H7,this.target)}else if(this.object.isOrthographicCamera){let Y=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),Y!==this.object.zoom)this.object.updateProjectionMatrix(),D=!0}if(this._scale=1,this._performCursorZoom=!1,D||this._lastPosition.distanceToSquared(this.object.position)>E0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>E0||this._lastTargetPosition.distanceToSquared(this.target)>E0)return this.dispatchEvent(Q7),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return z8/60*this.autoRotateSpeed*$;else return z8/60/60*this.autoRotateSpeed}_getZoomScale($){let J=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*J)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,J){U8.setFromMatrixColumn(J,0),U8.multiplyScalar(-$),this._panOffset.add(U8)}_panUp($,J){if(this.screenSpacePanning===!0)U8.setFromMatrixColumn(J,1);else U8.setFromMatrixColumn(J,0),U8.crossVectors(this.object.up,U8);U8.multiplyScalar($),this._panOffset.add(U8)}_pan($,J){let X=this.domElement;if(this.object.isPerspectiveCamera){let U=this.object.position;U8.copy(U).sub(this.target);let D=U8.length();D*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*D/X.clientHeight,this.object.matrix),this._panUp(2*J*D/X.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/X.clientWidth,this.object.matrix),this._panUp(J*(this.object.top-this.object.bottom)/this.object.zoom/X.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,J){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let X=this.domElement.getBoundingClientRect(),U=$-X.left,D=J-X.top,Y=X.width,H=X.height;this._mouse.x=U/Y*2-1,this._mouse.y=-(D/H)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(z8*this._rotateDelta.x/J.clientHeight),this._rotateUp(z8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let J=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);J=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);J=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);J=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);J=!0;break}if(J)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),U=0.5*($.pageY+J.y);this._rotateStart.set(X,U)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),U=0.5*($.pageY+J.y);this._panStart.set(X,U)}}_handleTouchStartDolly($){let J=this._getSecondPointerPosition($),X=$.pageX-J.x,U=$.pageY-J.y,D=Math.sqrt(X*X+U*U);this._dollyStart.set(0,D)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let X=this._getSecondPointerPosition($),U=0.5*($.pageX+X.x),D=0.5*($.pageY+X.y);this._rotateEnd.set(U,D)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(z8*this._rotateDelta.x/J.clientHeight),this._rotateUp(z8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),U=0.5*($.pageY+J.y);this._panEnd.set(X,U)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let J=this._getSecondPointerPosition($),X=$.pageX-J.x,U=$.pageY-J.y,D=Math.sqrt(X*X+U*U);this._dollyEnd.set(0,D),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let Y=($.pageX+J.x)*0.5,H=($.pageY+J.y)*0.5;this._updateZoomParameters(Y,H)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId){this._pointers.splice(J,1);return}}_isTrackingPointer($){for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId)return!0;return!1}_trackPointer($){let J=this._pointerPositions[$.pointerId];if(J===void 0)J=new l8,this._pointerPositions[$.pointerId]=J;J.set($.pageX,$.pageY)}_getSecondPointerPosition($){let J=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[J]}_customWheelEvent($){let J=$.deltaMode,X={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(J){case 1:X.deltaY*=16;break;case 2:X.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)X.deltaY*=10;return X}}function x6($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function f6($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function b6($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(V7),this.state=e2.NONE;break;case 1:let J=this._pointers[0],X=this._pointerPositions[J];this._onTouchStart({pointerId:J,pageX:X.x,pageY:X.y});break}}function y6($){let J;switch($.button){case 0:J=this.mouseButtons.LEFT;break;case 1:J=this.mouseButtons.MIDDLE;break;case 2:J=this.mouseButtons.RIGHT;break;default:J=-1}switch(J){case L3.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=e2.DOLLY;break;case L3.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=e2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=e2.ROTATE}break;case L3.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=e2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=e2.PAN}break;default:this.state=e2.NONE}if(this.state!==e2.NONE)this.dispatchEvent(F0)}function u6($){switch(this.state){case e2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case e2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case e2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function h6($){if(this.enabled===!1||this.enableZoom===!1||this.state!==e2.NONE)return;$.preventDefault(),this.dispatchEvent(F0),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(V7)}function p6($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function m6($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case P3.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=e2.TOUCH_ROTATE;break;case P3.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=e2.TOUCH_PAN;break;default:this.state=e2.NONE}break;case 2:switch(this.touches.TWO){case P3.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=e2.TOUCH_DOLLY_PAN;break;case P3.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=e2.TOUCH_DOLLY_ROTATE;break;default:this.state=e2.NONE}break;default:this.state=e2.NONE}if(this.state!==e2.NONE)this.dispatchEvent(F0)}function c6($){switch(this._trackPointer($),this.state){case e2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case e2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case e2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case e2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=e2.NONE}}function d6($){if(this.enabled===!1)return;$.preventDefault()}function l6($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function o6($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as q1 from"three";import*as F8 from"three";function W7($,J,X,U,D){let Y=!1,H=null,Q=0,W=new F8.Box3;for(let I of J.models)if(I.signs)W.expandByPoint(new F8.Vector3(...I.bounds.slice(0,3))),W.expandByPoint(new F8.Vector3(...I.bounds.slice(3)));return function(_){let Z=J.signTexture;if(!Z||H||Y||Date.now()<Q||!_.intersectsBox(W))return;Y=!0,M8(X+Z.file+"?v="+J.geometryRevision,{priority:"low"}).then((N)=>{N.anisotropy=8;let B=[],V=[],F=[];for(let O of J.models){let E=O.signs;if(!E)continue;for(let R=0;R<E.length;R+=5){for(let T=0;T<3;T++)B.push(O.origin[T]+E[R+T]/64);V.push(E[R+3]/(16*Z.size[0]),E[R+4]/(16*Z.size[1]))}}for(let O=0;O<B.length/9;O++){let E=(J1)=>B.slice(O*9+J1*3,O*9+J1*3+3),R=(J1)=>V.slice(O*6+J1*2,O*6+J1*2+2),[T,S,A]=[E(0),E(1),E(2)],[c,w,u]=[R(0),R(1),R(2)],i=[0,1,2].map((J1)=>S[J1]-T[J1]),b=[0,1,2].map((J1)=>A[J1]-T[J1]),v=[w[0]-c[0],w[1]-c[1]],m=[u[0]-c[0],u[1]-c[1]],z=v[0]*m[1]-v[1]*m[0]||0.000000000001,t=[0,1,2].map((J1)=>(i[J1]*m[1]-b[J1]*v[1])/z),B1=[0,1,2].map((J1)=>(b[J1]*v[0]-i[J1]*m[0])/z),d=[-(t[1]*B1[2]-t[2]*B1[1]),-(t[2]*B1[0]-t[0]*B1[2]),-(t[0]*B1[1]-t[1]*B1[0])],G1=Math.hypot(...d)||1;for(let J1=0;J1<3;J1++)F.push(d[0]/G1,d[1]/G1,d[2]/G1)}let P=new F8.BufferGeometry;P.setAttribute("position",new F8.Float32BufferAttribute(B,3)),P.setAttribute("uv",new F8.Float32BufferAttribute(V,2)),P.setAttribute("facing",new F8.Float32BufferAttribute(F,3));let L=new F8.ShaderMaterial({uniforms:{...U,lettering:{value:N}},side:F8.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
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
        `});H=new F8.Mesh(P,L),r8(H,()=>{$.add(H),D()})},()=>{Y=!1,Q=Date.now()+5000})}}function B7($,J,X,U,D){let Y=null,H=null,Q=null,W,I=[],_=new Map;function Z(V){for(let F of V)U(F)}function N(){clearTimeout(W),Q?.terminate(),Q=null,Z(I),I=[]}function B(V){if(V!==null&&Date.now()<(_.get(V)||0))V=null;if(V===H)return;if(N(),H=V,Y)Z(Y.meshes),Y=null;if(V===null)return;W=setTimeout(()=>{let F=$[V],P=F.parts,L=0;Q=new Worker("orbit-worker.js");let O=()=>{_.set(V,Date.now()+30000),N(),H=null,D()};function E(){let[R,T]=P[L];Q.postMessage({key:V,url:"art/3d/parts/"+F.file+"-"+R+".bin.gz"+J,roofs:!0,groups:[[{index:V,origin:F.origin,offset:0,count:T,retint:F.retint}]]})}Q.onerror=O,Q.onmessage=({data:R})=>{if(R.error){O();return}if(R.batch){let T=X(R.batch);T.visible=!1,I.push(T)}if(R.done&&++L===P.length){Y={index:V,meshes:I},I=[],Q.terminate(),Q=null;for(let T of Y.meshes)T.visible=!0;D()}else if(R.done)E()},E()},180)}return{update:B,showing:(V)=>Y?.index===V,requested:()=>H,meshes:()=>Y?.meshes||[]}}import*as p8 from"three";var N7={},P0=6,M7=14;function l3(){return 0}function L0($){let J=(X)=>{let U=l3(X)>0;if(U==="FACADES"in $.defines)return;if(U)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};J(Q8.tier),G8(J)}function n6($,J){let X=N7[J.includes("tsinghua")?"thu":"pku"]||{},U=new Float32Array($.length*P0*4);for(let[Y,H]of $.entries()){let Q=X[H.id];if(!Q)continue;let W=Y*P0*4,I=Q.ent||[],_=I[0]||[0,0,-1,0],Z=I[1]||[0,0,-1,0];U.set([H.bounds[1],Q.fh,Q.g,Q.st],W),U.set([Q.wall[0]/255,Q.wall[1]/255,Q.wall[2]/255,Q.sty+16*(Q.flat||0)],W+4),U.set([Q.w[0],Q.w[1],Q.w[2],Q.w[3]],W+8),U.set([Q.frame[0]/255,Q.frame[1]/255,Q.frame[2]/255,Q.px],W+12),U.set([Q.pz,_[0],_[1],_[2]*8+_[3]],W+16);let N=Q.base?(Q.base[0]>>3<<10|Q.base[1]>>3<<5|Q.base[2]>>3)*4+(Q.bs||1):0;U.set([Z[0],Z[1],Z[2]*8+Z[3],N],W+20)}let D=new p8.DataTexture(U,P0,$.length,p8.RGBAFormat,p8.FloatType);return D.needsUpdate=!0,D}function U7($,J){let X={facadeTex:{value:n6($,J)},facadeLevel:{value:l3(Q8.tier)}};return G8((U)=>{X.facadeLevel.value=l3(U)}),X}var G7=`
flat varying float fOwner;
void facadeFetch(float owner,float count){fOwner=owner;}`,D7=`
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
  if(facadeLevel<.5 || abs(n.y)>.5 || sw==${M7}.)return f;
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
}`;function I7($,J,X){let D=(N7[X.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!D||!D.ent||l3(Q8.tier)===0)return null;let Y=[],H=[],Q=[0.8,0.79,0.76],W=[0.7,0.69,0.66];function I(Z,N,B,V,F,P,L){let O=[[Z,N,B],[V,N,B],[V,F,B],[Z,F,B],[Z,N,P],[V,N,P],[V,F,P],[Z,F,P]],E=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[R,T,S,A]of E)for(let c of[R,T,S,R,S,A])Y.push(...O[c]),H.push(L[0]*255,L[1]*255,L[2]*255,M7)}for(let[Z,N,B,V]of D.ent){let A=function(c,w,u,i,b,v,m){let z=[Z+L*c+F*u,Z+L*w+F*u,Z+L*w+F*i,Z+L*c+F*i],t=[N+O*c+P*u,N+O*w+P*u,N+O*w+P*i,N+O*c+P*i];I(Math.min(...z),b,Math.min(...t),Math.max(...z),v,Math.max(...t),m)},F=B===0?1:B===1?-1:0,P=B===3?1:B===4?-1:0,L=P,O=-F,E=$.bounds[1],R=V/2+0.7,T=V>3?2.2:1.6,S=Math.min(D.g-0.25,3.05);if(A(-R,R,-0.4,T,E+S-0.22,E+S,Q),V>3)A(-R+0.15,-R+0.4,T-0.35,T-0.1,E,E+S-0.22,W),A(R-0.4,R-0.15,T-0.35,T-0.1,E,E+S-0.22,W);for(let c=0;c<3;c++)A(-R+0.2-c*0.12,R-0.2+c*0.12,-0.3,0.5+(c+1)*0.32,E-0.02,E+0.38-c*0.12,W)}let _=new p8.BufferGeometry;return _.setAttribute("position",new p8.BufferAttribute(new Float32Array(Y),3)),_.setAttribute("tint",new p8.BufferAttribute(new Uint8Array(H),4,!0)),_.setAttribute("owner",new p8.BufferAttribute(new Uint16Array(Y.length/3).fill(J),1)),_.computeBoundingSphere(),_.computeBoundingBox(),_}import*as m8 from"three";function _7($,J){let X=1/0,U=1/0,D=1/0,Y=-1/0,H=-1/0,Q=-1/0;for(let W=0;W<J.length;W+=3){let I=J[W],_=J[W+1],Z=J[W+2];if(I<X)X=I;if(I>Y)Y=I;if(_<U)U=_;if(_>H)H=_;if(Z<D)D=Z;if(Z>Q)Q=Z}if(!(X<=Y)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new m8.Box3(new m8.Vector3(X,U,D),new m8.Vector3(Y,H,Q)),$.boundingSphere=new m8.Sphere(new m8.Vector3((X+Y)/2,(U+H)/2,(D+Q)/2),Math.hypot(Y-X,H-U,Q-D)/2)}function O7($){let J=1/0,X=1/0,U=1/0,D=-1/0,Y=-1/0,H=-1/0;for(let Q=0;Q<$.length;Q+=3){let W=$[Q],I=$[Q+1],_=$[Q+2];if(W<J)J=W;if(W>D)D=W;if(I<X)X=I;if(I>Y)Y=I;if(_<U)U=_;if(_>H)H=_}return J<=D?new m8.Box3(new m8.Vector3(J,X,U),new m8.Vector3(D,Y,H)):new m8.Box3}import*as t1 from"three";var i6=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],s6=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],r6=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],a6=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class C0 extends Error{}var g3=null;function t6(){if(g3)return g3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};g3=class{constructor(X){this.real=X,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let J=g3.prototype;for(let X of r6)if(X in $)J[X]=function(...U){this.ops.push(1,X,U)};for(let X of i6)if(X in $)J[X]=function(...U){if(this.ops.push(1,X,U),this.mirror[X](...U),X==="save")this.stack.push({...this.state});else if(X==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let X of s6)if(X in $)J[X]=function(...U){return this.real[X](...U)};for(let X of a6)if(X in $)Object.defineProperty(J,X,{get(){return X in this.state?this.state[X]:this.real[X]},set(U){this.state[X]=U,this.ops.push(0,X,U)}});for(let X of Object.getOwnPropertyNames($))if(!(X in J)&&typeof Object.getOwnPropertyDescriptor($,X).value==="function")J[X]=()=>{throw new C0(X)};return g3}var o3=null;function E7($,J,X){let U=t6();if(!o3){let Y=document.createElement("canvas");Y.width=Y.height=1,o3=Y.getContext("2d")}o3.setTransform($.getTransform());let D=new U($);D.mirror=o3;try{J(D,...X)}catch(Y){if(Y instanceof C0)return null;throw Y}return D.ops}function F7($,J,X,U){let D=X;while(D<J.length){let Y=Math.min(J.length,D+1536);for(;D<Y;D+=3)if(J[D]===0)$[J[D+1]]=J[D+2];else $[J[D+1]](...J[D+2]);if(performance.now()>=U)break}return D}function A7($,J,X){$.updateMatrixWorld(!0);let U=new Map;$.traverse((Y)=>{if(Y.isMesh&&Y.geometry?.attributes.position)U.set(Y.geometry,(U.get(Y.geometry)||0)+1)});let D=0;return $.traverse((Y)=>{if(!Y.isMesh||Y.isInstancedMesh||!Y.geometry?.attributes.position)return;let H=Y.matrixWorld.elements,Q=Y.geometry.attributes.position;if(Math.abs(H[1])>0.000001||Math.abs(H[9])>0.000001||Math.abs(H[4])>0.000001||Math.abs(H[6])>0.000001||!(H[5]>0))return;let W=Q,I=!1;for(let _=0;_<Q.count;_++){let Z=Q.getX(_),N=Q.getY(_),B=Q.getZ(_),V=H[1]*Z+H[5]*N+H[9]*B+H[13];if(V>X+0.12)continue;let F=H[0]*Z+H[4]*N+H[8]*B+H[12],P=H[2]*Z+H[6]*N+H[10]*B+H[14],L=J(F,P);if(!(V-L>0.1))continue;if(!I){if(U.get(Y.geometry)>1)Y.geometry=Y.geometry.clone(),U.set(Y.geometry,1);W=Y.geometry.attributes.position,I=!0}W.setY(_,N+(L-0.05-V)/H[5]),D++}if(I)W.needsUpdate=!0,Y.geometry.computeBoundingBox(),Y.geometry.computeBoundingSphere()}),D}var $3=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62,phone:{extent:50,low:0.3}},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-5w99ta4d.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-sjvj8zqr.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:0.04,phone:{extent:124}},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-ap8tc0qn.js")},{id:"pku-wusi",view:{azimuth:40,tilt:30,extent:135,look:[264.4,632.3],phone:{azimuth:0,tilt:40,extent:215,low:0,look:[262,630]}},campus:"pku",replaces:[],place:"relation/20442151",at:[264.4,632.3],radius:60},{id:"pku-weiming-lake",view:{azimuth:-111,tilt:28,extent:220},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0,extent:36,low:0.32,phone:{extent:36,low:0.08}},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-0ne22syy.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-bknkcngb.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:118,tilt:21,extent:44,low:0.18,look:[454.3,136],phone:{azimuth:118,extent:38,low:0.35,look:[454.3,127]}},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-ccd06r02.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-esazc7g1.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-33p516fw.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-sw928b4q.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-nb5yfq1g.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-shrh1ngn.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-5100yp8q.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-4xe15d7y.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-xd71c4f7.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-mr6zybkt.js")},{id:"pku-sanjiaodi",view:{azimuth:-30,extent:32,phone:{extent:36,low:0.32}},campus:"pku",replaces:[],place:"way/1100981978",at:[30.2,444.6],radius:16,load:()=>import("./sanjiaodi-x67q33s5.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-g4r7aeyq.js")},{id:"pku-jingyuan-lawn",view:{azimuth:40,tilt:34,extent:135,phone:{azimuth:70,tilt:36,extent:150,low:0,look:[-200,180]}},campus:"pku",replaces:[],place:"way/226703004",at:[-163.6,176],radius:60},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-3cqtz9x9.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-3cqtz9x9.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-3cqtz9x9.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-3cqtz9x9.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-3cqtz9x9.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-3cqtz9x9.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-100,tilt:14,low:0.05,phone:{azimuth:-90,tilt:20,extent:80,low:0.3,roof:0},extent:46,front:[228,178],wall:22.5,roof:0.25},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-q3nr3aag.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-rsj62e5v.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-21hwgsy9.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-4dbdk2yz.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-wsxj74d8.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-4g5x4d6q.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-4g5x4d6q.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-4g5x4d6q.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-4g5x4d6q.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-1v8ss1sw.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-1v8ss1sw.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-8n7xwh2g.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-742w9a92.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-akrbnr7d.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-zbmrae5k.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-4sa20pen.js")},{id:"pku-nongyuan",view:{azimuth:135,tilt:16,extent:30,low:0.3,front:[212,457],phone:{tilt:22,extent:75,low:0.35}},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-dxnfnex5.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-z8ttb16a.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-nzqdshvn.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-phakz6qr.js")},{id:"pku-dorms28",view:{azimuth:90,tilt:16,extent:50,low:0.3,phone:{azimuth:65,tilt:24,extent:66,low:0.28,look:[19.7,542.4]}},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-7q55q433.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-w92bs36z.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-2fcw5v5g.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-mfmj52x6.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-vtbmvw89.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-p7qfp3k3.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-p7qfp3k3.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-p7qfp3k3.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-canteen",view:{azimuth:90,tilt:18,extent:30,low:0.3,front:[29.2,310.5],phone:{tilt:24,extent:80,low:0.35}},campus:"pku",replaces:[],at:[11.6,307.2],radius:24,clip:{model:"way/446944417",boxes:[[26.7,0,304.8,31,9,317]]},load:()=>import("./yannan-canteen-0z4m12pk.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-82gqcgyv.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-82gqcgyv.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-82gqcgyv.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-82gqcgyv.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-82gqcgyv.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-82gqcgyv.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-jvfh7qpv.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-jvfh7qpv.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-jvfh7qpv.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-jvfh7qpv.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-guanghua",view:{azimuth:50,tilt:28,extent:45,low:0.3,front:[281.5,-306.3],look:[288,-311],phone:{extent:100,low:0.1,look:[276,-314]}},campus:"pku",replaces:["way/240825567"],at:[300,-300],radius:60,load:()=>import("./guanghua-5tf33h6s.js")},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-j6gxftr1.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0,look:[1218.5,-866.3],extent:24,low:0,phone:{look:[1218.5,-866.3]}},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-yefmrmg2.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-98qnxs6j.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997],phone:{extent:140,low:0.32}},campus:"thu",replaces:["way/83805067","way/1337329588"],load:()=>import("./xuetang-8n998qgh.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-w45c512e.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-n99tvc71.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-bym5z0kc.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90,phone:{extent:60,low:0.2}},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-sdvd2nmx.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-svcmcwbt.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-0544j4t3.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-6e0m8fam.js")},{id:"thu-old-library",view:{azimuth:-35,tilt:14,extent:60,low:0.3,front:[1280,-1274],phone:{tilt:20,extent:80,low:0.25}},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-2zy1d0qc.js")},{id:"thu-new-xuetang",view:{azimuth:-90,tilt:14,extent:64,low:0.35,front:[1613.5,-926],wall:17,roof:0.3,near:45,phone:{azimuth:-65,tilt:26,extent:160,low:0.12,roof:0}},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-1mz4hzmb.js")},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-am09s0tp.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-sk4h9s71.js")},{id:"thu-zijing",view:{azimuth:20,phone:{azimuth:15,tilt:28,extent:140,low:0.35,look:[1515.6,-1935.8]}},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-a3fd44pm.js")},{id:"thu-guanchou",view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:0.25,phone:{azimuth:45,extent:58,low:0.2}},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-dj0ctaqd.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-mmh4e8wr.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-1bdrhvv1.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-4pb5pgz8.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-ab953t2h.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-sfdeyx5e.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-mng4mwge.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-p9y47332.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-62xdhpxr.js")},{id:"thu-qingfenyuan",view:{azimuth:-90,tilt:25,extent:36,low:0.08,front:[1518.6,-1410],wall:15.4,roof:0.25,phone:{extent:85,low:0.25,roof:0}},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-432fc6wr.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-ayk55324.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-ayk55324.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-ayk55324.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:-40,tilt:22,extent:75,low:0.3,front:[1650.8,-1015.4],phone:{tilt:26,extent:120,low:0.35}},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-vd2412bx.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-1nztjr9d.js")},{id:"thu-zijing-field",view:{azimuth:15,tilt:28,extent:150,look:[1640,-1880],phone:{tilt:26,extent:150,low:0.3,look:[1640,-1940]}},campus:"thu",replaces:[],place:"way/32954864",at:[1651.4,-1851.1],radius:60},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-nf5eqz7h.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-1xskm1jg.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-bwhqmrg9.js")},{id:"thu-lingling-pavilion",view:{azimuth:0},campus:"thu",replaces:["way/1070554929"],load:()=>import("./lingling-pavilion-b42dc99q.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-xe9xdtmf.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-xe9xdtmf.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-b3qsfga3.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-j7f38b05.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-5ypmp74j.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-8bberr6b.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-1m2ds7z8.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:0.36,phone:{extent:60,low:0.3}},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-z5r8cq24.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-aerknzxz.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-ebmh0y0d.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-kzpp457j.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-hrsvmgrr.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-x7zrema5.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-xf06twwk.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-f7a85pt1.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-ntsjmazy.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-3n96k9gf.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-p6cabagf.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-3jndq8kj.js")}],T0=[8000,20000,40000],L7=[[453.4,134.8,7]];function R0($){let J=$3.find((X)=>X.view&&(X.replaces.includes($)||X.place===$||X.clip?.model===$));return J?{tilt:25,...J.view}:null}function P7($={}){let J={...S1,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new t1.Vector3(...T7($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},landmarkFade:$.fade||{value:new t1.Vector2(0,1)},flood:{value:new t1.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)},groundLevel:{value:$.ground??-1e4},planSide:{value:$.planSide??0},fineTo:{value:new t1.Vector4(...$.fine?.to||[1,1,1],$.fine?.width||0.1)}},X={};if($.fine)X.FINE=1;if($.flat)X.FLAT=1;if($.batch)X.BATCH=1;if($.vine)X.VINE=1;if($.lawn)X.LAWN=1;if($.roofTiles)X.ROOF_TILES=1;return new t1.ShaderMaterial({uniforms:J,vertexColors:!0,side:$.side??t1.FrontSide,defines:X,vertexShader:`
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
      }`})}var q0=new WeakMap;function C7($){if(q0.has($))return q0.get($);let J=$.image,X=Math.max(8,Math.min(256,J?.width||0,J?.height||0)),U=()=>[1,1,1,1];try{let D=document.createElement("canvas");D.width=D.height=X;let Y=D.getContext("2d",{willReadFrequently:!0});Y.drawImage(J,0,0,X,X);let H=Y.getImageData(0,0,X,X).data,Q=new Float64Array((X+1)*(X+1)*4);for(let _=0;_<X;_++)for(let Z=0;Z<X;Z++)for(let N=0;N<4;N++){let B=((_+1)*(X+1)+Z+1)*4+N;Q[B]=H[(_*X+Z)*4+N]/255+Q[B-4]+Q[B-(X+1)*4]-Q[B-(X+1)*4-4]}let W=(_,Z,N,B,V)=>{let F=(N-_)*(B-Z);for(let P=0;P<4;P++)V[P]+=Q[(B*(X+1)+N)*4+P]-Q[(Z*(X+1)+N)*4+P]-Q[(B*(X+1)+_)*4+P]+Q[(Z*(X+1)+_)*4+P];return F},I=(_,Z)=>{if(Z-_>=1)return[[0,X]];let N=_-Math.floor(_),B=N+(Z-_),V=Math.floor(N*X),F=Math.max(V+1,Math.ceil(B*X));return F<=X?[[V,F]]:[[V,X],[0,F-X]]};U=(_,Z,N,B)=>{let V=[0,0,0,0],F=0;if($.flipY){let P=1-B;B=1-Z,Z=P}for(let[P,L]of I(_,N))for(let[O,E]of I(Z,B))F+=W(P,O,L,E,V);return V.map((P)=>P/Math.max(1,F))}}catch{}return q0.set($,U),U}function e6($,J){let X=[],U=[],D=[],Y=[];$.updateMatrixWorld(!0);let H=new t1.Vector3;return $.traverse((Q)=>{if(!Q.isMesh)return;let W=Q.geometry.index?Q.geometry.toNonIndexed():Q.geometry,I=Q.material.uniforms||{},_=W.attributes.position,Z=W.attributes.color,N=W.attributes.uv,B=I.hasMap?.value>0.5?I.map.value:null,V=B?C7(B):null,F=I.tintColor?.value||{x:1,y:1,z:1},P=I.glow?.value||0,L=I.flood?.value;for(let O=0;O+2<_.count;O+=3){let E=[1,1,1,1];if(V&&N){let R=[N.getX(O),N.getX(O+1),N.getX(O+2)],T=[N.getY(O),N.getY(O+1),N.getY(O+2)];E=V(Math.min(...R),Math.min(...T),Math.max(...R)+0.0001,Math.max(...T)+0.0001)}for(let R=O;R<O+3;R++){H.fromBufferAttribute(_,R).applyMatrix4(Q.matrixWorld),X.push(H.x,H.y,H.z);let T=Z?Z.getX(R):1,S=Z?Z.getY(R):1,A=Z?Z.getZ(R):1;U.push(T*F.x*E[0],S*F.y*E[1],A*F.z*E[2]);let c=L?.x>0?L.x*Math.exp(-Math.max(0,H.y-L.y)/L.z)*(0.3*T*F.x*E[0]+0.59*S*F.y*E[1]+0.11*A*F.z*E[2])*1.1:0;D.push(P*(1-E[3])+c),Y.push(J)}}}),{pos:X,col:U,glow:D,slots:Y}}function T7($){let J=typeof $==="string"?parseInt($.slice(1),16):$;return[(J>>16&255)/255,(J>>8&255)/255,(J&255)/255]}function $4($,J){let X=[],U=0;for(let Z of $){let N=Z.geometry;if(N.index)N=N.toNonIndexed();if(Z.matrix)N=N.clone().applyMatrix4(Z.matrix);if(!N.attributes.normal)N.computeVertexNormals();let B=N.attributes.position.array,V=N.attributes.normal.array,F=N.attributes.uv?.array,P=B.length/3;if(Z.uv){let[L,O,E,R]=Z.uv,T=new Float32Array(P*2);for(let S=0;S<P;S++){let A=F?Math.min(1,Math.max(0,F[2*S])):0.5,c=F?Math.min(1,Math.max(0,F[2*S+1])):0.5;T[2*S]=L+A*E,T[2*S+1]=O+(1-c)*R}F=T}X.push({part:Z,p:B,n:V,uv:F,count:P}),U+=P}let D=new Float32Array(U*3),Y=new Float32Array(U*3),H=new Float32Array(U*3),Q=new Float32Array(U*2),W=0;for(let{part:Z,p:N,n:B,uv:V,count:F}of X){if(D.set(N,W*3),Y.set(B.length===N.length?B:B.subarray(0,N.length),W*3),Z.colors)H.set(Z.colors.length>F*3?Z.colors.slice(0,F*3):Z.colors,W*3);else{let[P,L,O]=T7(Z.color??16777215);for(let E=W*3,R=(W+F)*3;E<R;E+=3)H[E]=P,H[E+1]=L,H[E+2]=O}if(V)Q.set(V.length>F*2?V.subarray(0,F*2):V,W*2);W+=F}let I=new t1.BufferGeometry;I.setAttribute("position",new t1.BufferAttribute(D,3)),I.setAttribute("normal",new t1.BufferAttribute(Y,3)),I.setAttribute("color",new t1.BufferAttribute(H,3)),I.setAttribute("uv",new t1.BufferAttribute(Q,2)),I.computeBoundingSphere(),I.computeBoundingBox();let _=new t1.Mesh(I,J);return _.layers.enable(2),_}function J4($){let J=0;return $.traverse((X)=>{if(X.isMesh){let U=X.geometry;J+=(U.index?U.index.count:U.attributes.position.count)/3}}),J}function o8($){$.traverse((J)=>{if(J.geometry)J.geometry.dispose();let X=Array.isArray(J.material)?J.material:J.material?[J.material]:[];for(let U of X){for(let D of Object.keys(U.uniforms||{}))if(D==="map"&&U.uniforms.map.value)U.uniforms.map.value.dispose();U.dispose()}})}function q7($,J,X,U,D=()=>{}){let Y=0,H=120,Q=()=>{if(!Y)Y=setTimeout(()=>{Y=0,D()},H)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},motion(){},pick(){},top(){return null},dispose(){}};let W=new t1.Group;W.name="landmarks",$.add(W);let I=new t1.Frustum,_=new t1.Matrix4,Z=[];for(let M of $3){if(!M.load)continue;let q=J.find((E1)=>E1.campus===M.campus);if(!q)continue;let s=M.replaces.map((E1)=>q.models.find((W1)=>W1.id===E1)).filter(Boolean);if(M.replaces.length&&!s.length)continue;let n=M.clip&&q.models.find((E1)=>E1.id===M.clip.model);if(M.clip&&!n)continue;if(n&&!s.length)s.push(n);let p=new t1.Box3;if(s.length&&!M.at)for(let E1 of s)p.expandByPoint(new t1.Vector3(...E1.bounds.slice(0,3))),p.expandByPoint(new t1.Vector3(...E1.bounds.slice(3)));else{let[E1,W1]=M.at,_1=X(E1,W1),p1=M.radius;p.set(new t1.Vector3(E1-p1,_1-1,W1-p1),new t1.Vector3(E1+p1,_1+p1*1.5,W1+p1))}let l=s[0],A1=l?{origin:l.origin,bounds:l.bounds,ground:l.bounds[1],center:{x:(l.bounds[0]+l.bounds[3])/2,z:(l.bounds[2]+l.bounds[5])/2},size:{x:l.bounds[3]-l.bounds[0],y:l.bounds[4]-l.bounds[1],z:l.bounds[5]-l.bounds[2]}}:{origin:[M.at[0],X(...M.at),M.at[1]],bounds:p.min.toArray().concat(p.max.toArray()),ground:X(...M.at),center:{x:M.at[0],z:M.at[1]},size:{x:M.radius*2,y:M.radius*1.5,z:M.radius*2}};Z.push({spec:M,region:q,anchor:A1,box:p,size:p.getSize(new t1.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:Z.length,baked:null})}let N=Math.max(1,Z.length),B=new Uint8Array(N).fill(255),V=new t1.DataTexture(B,N,1,t1.RedFormat,t1.UnsignedByteType);V.needsUpdate=!0;let F=P7({batch:!0,flat:!0,side:t1.DoubleSide,snow:0.8,wet:0.4,hidden:V,hiddenCount:N}),P=new Map,L=!1;function O(M,q){return E(M,q?1:0)}function E(M,q){return T(M,q>=1?255:Math.round(Math.max(0,q)*127))}function R(M,q){return T(M,q<=0?255:q>=1?0:128+Math.round(q*126))}function T(M,q){if(B[M.slot]===q)return!1;return B[M.slot]=q,V.needsUpdate=!0,!0}function S(){for(let M of Z)if(M.target==="far"&&M.shown!=="far"&&(M.shown!==null||!M.hidden)&&u(M))z(M,"far")}let A=260,c=new Set,w=0,u=(M)=>{let q=P.get(M.spec.campus);return Boolean(M.baked&&q?.mesh&&!q.dirty&&q.mesh.parent)};function i(M){let q=c.delete(M);M.fade=null;let s=M.built.get("prev");if(s&&M.shown!=="prev")M.built.delete("prev"),W.remove(s),o8(s),q=!0;for(let[n,p]of M.built){let l=n===M.shown,A1=p.userData.fade?.value;if(p.visible!==l||A1&&(A1.x!==0||A1.y!==1))q=!0;p.visible=l,A1?.set(0,1)}return O(M,M.shown!=="far")||q}function b(M){w=0;for(let q of c){let s=q.fade,n=Math.min(1,I3(s,M,s.duration)/s.duration);if(n>=1){v(q);continue}if(s.voxels){let l=s.voxels!=="near";for(let[A1,E1]of q.built)if(E1.visible=A1===s.to,A1===s.to)E1.userData.fade?.value.set(...l?[0,n]:[1-n,1]);if(s.to!=="far")O(q,!0);else if(l)R(q,n);else E(q,1-n);continue}let p=s.to==="far"?1-n:n;for(let[l,A1]of q.built){let E1=l===s.to?!0:l===s.from?!1:null;if(A1.visible=E1!==null,E1!==null)A1.userData.fade?.value.set(...E1===(s.to!=="far")?[0,p]:[p,1])}if(s.to==="far"||s.from==="far")E(q,p);else O(q,!0)}if(U(),c.size)w=requestAnimationFrame(b)}function v(M){let q=M.fade;if(i(M),M.clipAfter)M.clipAfter=!1,d1(M);if(q.voxels||q.from!=="far"&&q.from!==null)Q()}function m(M,q){if(M.fade=q,Q3()){v(M),U();return}if(c.add(M),!w)w=requestAnimationFrame(b)}function z(M,q){if(M.fade?.to===q)return;if(M.ahead===q)M.ahead=void 0,Y2.delete(M);let s=M.fade?M.fade.to:M.shown;if(s===null&&M.hidden&&B[M.slot]===0&&u(M))s="far";let n=M.fade?i(M):!1,p=q==="far"?u(M):M.built.has(q),l=s!==null&&(s==="far"?u(M):M.built.has(s));if(q==="far"&&!p&&l){if(n)U();return}if(q==="far"&&!p&&s===null&&!M.hidden){if(n)U();return}if(s===null&&p&&t(M,q))return;if(M.shown=q,s===q||!p||!l){if(i(M)||n)U();return}if(m(M,{from:s,to:q,start:performance.now(),duration:A}),q!=="far")Q()}function t(M,q){if(M.hidden&&(M.spec.replaces.length||M.spec.clip))return!1;let s=M.region.architecture,n=new Set(M.spec.replaces.map((A1)=>s.level(A1))),p=!M.spec.replaces.length||M.spec.clip?"none":n.size===1?[...n][0]:null;if(!p){if(M.voxelTries=(M.voxelTries||0)+1,M.voxelTries>4)return!1;for(let A1 of M.spec.replaces)if(s.level(A1)==="near")s.yieldTo(A1);return clearTimeout(M.voxelTimer),M.voxelTimer=setTimeout(()=>{if(M.shown===null&&M.target===q&&!M.fade)z(M,q)},A+80),!0}M.voxelTries=0;let l=A;if(M.spec.clip)M.clipAfter=!0;else{for(let A1 of M.spec.replaces)s.replace(A1,!0,l);M.hidden=!0}return M.shown=q,Q(),m(M,{from:null,to:q,start:performance.now(),duration:l,voxels:p}),!0}function B1(){L=!1;for(let[M,q]of P){if(!q.dirty)continue;q.dirty=!1;let s=Z.filter((O1)=>O1.spec.campus===M&&O1.baked),n=s.reduce((O1,K2)=>O1+K2.baked.slots.length,0),p=new Float32Array(n*3),l=new Float32Array(n*3),A1=new Float32Array(n),E1=new Float32Array(n),W1=0;for(let O1 of s)p.set(O1.baked.pos,W1*3),l.set(O1.baked.col,W1*3),A1.set(O1.baked.glow,W1),E1.set(O1.baked.slots,W1),W1+=O1.baked.slots.length;let _1=new t1.BufferGeometry;_1.setAttribute("position",new t1.BufferAttribute(p,3)),_1.setAttribute("color",new t1.BufferAttribute(l,3)),_1.setAttribute("glowAmount",new t1.BufferAttribute(A1,1)),_1.setAttribute("slot",new t1.BufferAttribute(E1,1)),_1.setAttribute("normal",new t1.BufferAttribute(new Float32Array(n*3),3)),_1.setAttribute("uv",new t1.BufferAttribute(new Float32Array(n*2),2));let p1=new t1.Box3;for(let O1 of s)p1.union(O1.baked.box);if(_1.boundingBox=p1,_1.boundingSphere=p1.isEmpty()?new t1.Sphere:p1.getBoundingSphere(new t1.Sphere),q.mesh)q.mesh.geometry.dispose(),q.mesh.geometry=_1;else{q.mesh=new t1.Mesh(_1,F),q.mesh.renderOrder=b8,q.mesh.layers.enable(2),q.mesh.userData.batch=M,q.mesh.frustumCulled=!0;let O1=q.mesh;r8(O1,()=>{W.add(O1),S(),Q(),U()})}}S(),Q(),U()}function d(M,q){let s=e6(q,M.slot);return s.box=O7(s.pos),s.textureSize=l2().textureSize,o8(q),s}function G1(M,q){M.baked=q?d(M,q):M.prebaked,M.prebaked=null;let s=P.get(M.spec.campus)||{mesh:null,dirty:!1};if(P.set(M.spec.campus,s),s.dirty=!0,!L)L=!0,setTimeout(B1,120)}function J1(M,q,s=!1){let p=l2().textureSize,l=[];return l.fade={value:new t1.Vector2(0,1)},{THREE:t1,detail:q,budget:T0[q],anchor:M.anchor,ground:X,textureSize:p,paints:l,material:(A1)=>P7({fade:l.fade,ground:M.anchor.ground,planSide:Math.min(M.anchor.size.x,M.anchor.size.z),...M.spec.floodlit?{flood:{strength:M.spec.floodlit,base:M.anchor.ground,reach:M.spec.floodReach}}:{},...A1}),merge:$4,dispose:o8,canvas(A1,E1,W1){let _1=Math.min(1,p/Math.max(A1,E1)),p1=document.createElement("canvas");p1.width=Math.max(1,Math.round(A1*_1)),p1.height=Math.max(1,Math.round(E1*_1));let O1=p1.getContext("2d",s?{willReadFrequently:!0}:void 0);O1.scale(_1,_1);for(let I2 of[W1].flat())l.push({c:O1,draw:I2,args:[A1,E1]});let K2=new t1.CanvasTexture(p1);return l.textures=[...l.textures||[],K2],K2.flipY=!1,K2.anisotropy=4,K2.wrapS=K2.wrapT=t1.RepeatWrapping,K2}}}let V1=null;function h(M,q,s=!1){let n=s?"far":q,p=l2().textureSize,l=M.prebuilt.get(n);if(l){if(M.prebuilt.delete(n),l.textureSize===p)return l.object;o8(l.object)}if(V1)return null;try{let A1=J1(M,q,s),E1=M.module.build(A1);if(M.module.footing!==!1)A7(E1,X,M.anchor.ground);E1.userData.fade=A1.paints.fade;let W1=J4(E1);if(W1>T0[q])console.warn("Landmark",M.spec.id,"detail",q,"uses",W1,"triangles (budget",T0[q]+")");let _1=[...A1.paints];if(s)for(let p1 of A1.paints.textures||[])_1.push(()=>C7(p1));if(!_1.length)return E1;return V1={entry:M,key:n,object:E1,steps:_1,textures:A1.paints.textures||[],textureSize:p,bake:s},null}catch(A1){return console.error("Landmark",M.spec.id,A1),M.failed=Date.now()+60000,null}}function N1(M=8){let q=V1,s=performance.now(),n=s+M;try{do{if(q.ops){if(q.at=F7(q.ops.c,q.ops.list,q.at,n),q.at<q.ops.list.length)break;q.ops=null;continue}if(performance.now()>Math.max(s+3,n-5))break;let p=q.steps.shift();if(typeof p==="function"){p();continue}let l=E7(p.c,p.draw,p.args);if(l)q.ops={c:p.c,list:l},q.at=0;else p.draw(p.c,...p.args)}while((q.steps.length||q.ops)&&performance.now()<n)}catch(p){return console.error("Landmark",q.entry.spec.id,p),q.entry.failed=Date.now()+60000,V1=null,o8(q.object),!0}if(q.steps.length||q.ops)return!1;for(let p of q.textures)p.needsUpdate=!0;return V1=null,q.entry.prebuilt.set(q.key,{object:q.object,textureSize:q.textureSize}),!0}let I1=(M)=>M.prebaked?.textureSize===l2().textureSize,k1=(M,q,s)=>{let n=l2().textureSize;if(s)return M.baked?.textureSize===n;return(M.pending.get(q)||M.built.get(q))?.userData.textureSize===n};function v1(M,q,s){let n=s?"far":q;if(M.target=n,M.shown===n&&k1(M,q,s))return;if(s){if(!k1(M,0,!0))if(I1(M))G1(M,null);else{let p=h(M,0,!0);if(!p)return;G1(M,p)}z(M,"far")}else if(!k1(M,q,!1)){let p=h(M,q);if(!p)return;if(H2(M,q,p),M.shown===null&&!M.baked)return;if(M.shown===null)z(M,"far")}else if(M.built.has(q))z(M,q);d1(M)}function H2(M,q,s,n=!1){s.userData.textureSize=l2().textureSize,s.name=M.spec.id,s.traverse((p)=>{if(p.isMesh){if(!p.userData.noShadow)p.layers.enable(2);if(p.userData.landmark=M,!p.material.transparent)p.renderOrder=b8}}),M.pending.set(q,s),r8(s,()=>{if(M.pending.get(q)!==s){o8(s);return}M.pending.delete(q);let p=M.built.get(q);if(p&&M.target!==q&&(M.shown===q||M.fade?.from===q||M.fade?.to===q)){o8(s);return}if(p){if(M.fade)i(M);if(M.shown===q&&M.target===q){let l=M.built.get("prev");if(l)W.remove(l),o8(l);M.built.set("prev",p),M.shown="prev"}else W.remove(p),o8(p)}if(M.built.set(q,s),s.visible=!1,W.add(s),n&&M.target!==q){M.ahead=q,Y2.add(M);return}if(M.target===q){if(p&&M.shown===q)M.shown=null;z(M,q),d1(M)}Q(),U()})}function d1(M){if(M.hidden||M.shown===null||M.clipAfter)return;M.hidden=!0;for(let q of M.spec.replaces)M.region.architecture.replace(q,!0);if(M.spec.clip){let q=M.anchor.ground;M.clipBoxes??=M.spec.clip.boxes.map(([s,n,p,l,A1,E1])=>[s,n+q,p,l,A1+q,E1]),M.region.architecture.clip(M.spec.clip.model,M.clipBoxes,!0)}Q()}let U1=new Map,x=0,y1=!1,h1=0,w1=250,Z2=new t1.Matrix4,G2=0,D2=()=>y1&&performance.now()-h1<w1,W2=globalThis.requestIdleCallback?(M)=>requestIdleCallback(M,{timeout:250}):(M)=>setTimeout(M,30);function J2(M){if(x=0,V1){let s=!D2()&&M?.timeRemaining?Math.min(40,Math.max(8,M.timeRemaining())):8;if(N1(s)){if(V2)q2(...V2)}if(!x&&(V1||U1.size||!Q2))x=W2(J2);return}let q=null;for(let[s,n]of U1)if(!q||n.priority>q[1].priority)q=[s,n];if(!q){if(D2()){x=setTimeout(J2,Math.max(40,w1-(performance.now()-h1)));return}if(j1())x=W2(J2);return}if(D2()&&!q[0].prebuilt.has(q[1].far?"far":q[1].detail)&&!k1(q[0],q[1].detail,q[1].far)&&!(q[1].far&&I1(q[0]))){x=setTimeout(J2,Math.max(40,w1-(performance.now()-h1)));return}if(U1.delete(q[0]),v1(q[0],q[1].detail,q[1].far),U1.size||V1||!Q2)x=W2(J2)}let Y2=new Set,Q2=!1,Y1=!1,M1=new t1.Ray,K1=new t1.Vector3;function j1(){if(Q2||!V2||V1)return!1;let M=l2(),q=M.textureSize,s=M.landmarkAhead??0,n=Math.min(M.landmarkDetail,1),p=V2[0];M1.origin.setFromMatrixPosition(p.matrixWorld),p.getWorldDirection(M1.direction);let l=Z.filter((O1)=>!(Date.now()<O1.failed)&&!O1.loading).map((O1)=>[Math.sqrt(M1.distanceSqToPoint(O1.box.getCenter(K1))),O1]),A1=l.sort((O1,K2)=>O1[0]-K2[0]).map((O1)=>O1[1]),E1=l.map(([O1,K2])=>[O1/Math.max(K2.size,1),K2]).sort((O1,K2)=>O1[0]-K2[0]).slice(0,s).map((O1)=>O1[1]);if(Y2.size>s){let O1=null,K2=-1;for(let I2 of Y2){let L1=I2.ahead;if(E1.includes(I2)||I2.target===L1||I2.shown===L1||I2.fade?.to===L1||I2.fade?.from===L1)continue;let G=M1.distanceSqToPoint(I2.box.getCenter(K1));if(G>K2)K2=G,O1=I2}if(O1){let I2=O1.built.get(O1.ahead);if(I2)W.remove(I2),o8(I2),O1.built.delete(O1.ahead);O1.ahead=void 0,Y2.delete(O1)}}let W1=A1.find((O1)=>O1.baked?.textureSize!==q&&O1.prebaked?.textureSize!==q),_1=E1.find((O1)=>!O1.built.has(n)&&!O1.pending.has(n));Y1=!Y1;let p1=_1&&(Y1||!W1)?_1:W1;if(p1){if(!p1.module)return p1.loading=!0,p1.spec.load().then((O1)=>{if(p1.module=O1.default,p1.loading=!1,!x)x=W2(J2)}).catch((O1)=>{p1.loading=!1,p1.failed=Date.now()+30000,console.warn("Landmark module",p1.spec.id,O1)}),!0;if(p1===W1){let O1=h(p1,0,!0);if(O1)p1.prebaked=d(p1,O1)}else{let O1=h(p1,n);if(O1)H2(p1,n,O1,!0)}return!0}return Q2=!0,!1}function e1(M,q,s,n){if(k1(M,q,s)||s&&I1(M)){U1.delete(M),v1(M,q,s);return}if(M.shown===null&&M.hidden&&!M.fade){let p=[...M.built.keys()].filter((A1)=>A1!=="prev").sort((A1,E1)=>Math.abs(A1-q)-Math.abs(E1-q)),l=s&&u(M)?"far":p.length?p[0]:u(M)?"far":null;if(l!==null)M.target=l,z(M,l)}if(U1.set(M,{detail:q,far:s,priority:n}),!x)x=W2(J2)}function a1(M){if(M.shown===null)return;M.target=null;let q=c.delete(M);M.fade=null;for(let s of M.built.values())q||=s.visible,s.visible=!1,s.userData.fade?.value.set(0,1);if(M.baked)q=O(M,!1)||q;if(M.shown=null,q)U()}let V2=null;function q2(M,q,s){if(V2=[M,q,s],!Z2.equals(M.matrixWorld)||M.zoom!==G2)Z2.copy(M.matrixWorld),G2=M.zoom,h1=performance.now(),Q2=!1;_.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),I.setFromProjectionMatrix(_);let n=l2();for(let p of Z){if(!I.intersectsBox(p.box)){U1.delete(p),a1(p);continue}let l=p.size*q.clientHeight/s,A1=p.target??p.shown,E1=A1!==null&&A1!=="far",W1=l<=(E1?138.5:140),_1=Math.min(n.landmarkDetail,l>(A1===2?515:520)?2:l>(E1?138.5:140)?1:0);if(p.module){e1(p,_1,W1,l);continue}if(p.loading||Date.now()<p.failed)continue;p.loading=!0,p.spec.load().then((p1)=>{if(p.module=p1.default,p.loading=!1,V2)q2(...V2)}).catch((p1)=>{p.loading=!1,p.failed=Date.now()+30000,console.warn("Landmark module",p.spec.id,p1)})}if(!x&&!Q2)x=W2(J2)}G8(()=>{let M=l2();Q2=!1;for(let q of Z){for(let[s,n]of q.built)if(s>M.landmarkDetail){if(W.remove(n),o8(n),q.built.delete(s),q.shown===s)q.shown=null}for(let s of q.pending.keys())if(s>M.landmarkDetail)q.pending.delete(s)}if(V2)q2(...V2)});let $2=new WeakMap;return{update:q2,motion(M){if(y1=M,!M&&!x&&(U1.size||V1||!Q2))x=W2(J2)},bakes(){let M=0,q=new Set,s=[];for(let n of Y2){let p=M;n.built.get(n.ahead)?.traverse((l)=>{if(!l.isMesh)return;if(!q.has(l.geometry)){q.add(l.geometry);for(let E1 of Object.values(l.geometry.attributes))M+=E1.array.byteLength;M+=l.geometry.index?.array.byteLength||0}let A1=l.material.uniforms?.map?.value;if(A1?.image&&!q.has(A1))q.add(A1),M+=A1.image.width*A1.image.height*4}),s.push(n.spec.id+":"+((M-p)/1e6).toFixed(1))}return{done:Q2,ahead:Y2.size,aheadMB:+(M/1e6).toFixed(1),list:s.join(" "),prebaked:Z.filter((n)=>n.prebaked).length,baked:Z.filter((n)=>n.baked).length,total:Z.length,queued:U1.size,painting:Boolean(V1)}},state(){let M=V2;if(!M)return[];return Z.filter((q)=>I.intersectsBox(q.box)).map((q)=>({id:q.spec.id,shown:q.shown,pixels:Math.round(q.size*M[1].clientHeight/M[2]),queued:U1.has(q),built:[...q.built.keys()],painting:V1?.entry===q,hidden:q.hidden,batch:B[q.slot],fade:q.fade&&[q.fade.from,q.fade.to,q.fade.voxels||""].join(">"),levels:q.spec.replaces.map((s)=>q.region.architecture.level?.(s)).join(","),target:q.target,prebaked:Boolean(q.prebaked)}))},top(M){let q=Z.find((n)=>n.spec.place===M||n.spec.replaces.includes(M)||n.spec.clip?.model===M),s=q&&[...q.built.values()].find((n)=>n.visible);if(!s)return null;if(!$2.has(s))$2.set(s,new t1.Box3().setFromObject(s).max.y);return $2.get(s)},pick(M){let q=M.intersectObjects(W.children.filter((s)=>s.visible),!0);for(let s of q){let n=s.object.userData.landmark;if(s.object.userData.batch){if(n=Z[s.object.geometry.attributes.slot.getX(s.face.a)],!n||B[n.slot])continue}if(!n)continue;let p=n.spec.place||n.spec.replaces[0]||n.spec.clip?.model;if(p)return{id:p,distance:s.distance}}},group:W}}import*as U2 from"three";var R7=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1208.2,-705.8],[1209.8,-488.2],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];var S0=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],C3=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],S7=800,n3=b8+0.25,j7=globalThis.requestIdleCallback?($)=>requestIdleCallback($,{timeout:200}):($)=>setTimeout($,16),k8={...S1,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1},treeShadowSpan:{value:320},treeForce:{value:-1}},i3=1.3,z7=Math.log(1.15),j0=`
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
}`;async function K4($){let J=await y2("art/3d/"+$,{read:"blob"});return new Response(J.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function X4($,J,X){let U=J.templates[X],Y=U.vertexCount,H=U.vertexOffset*16,Q=new DataView($),W=new Float32Array(Y*3),I=new Int8Array(Y*3),_=new Uint16Array(Y*2),Z=new Uint8Array(Y),N=new Uint8Array(Y),B=new Uint8Array(Y);for(let F=0;F<Y;F++){let P=H+F*16;for(let L=0;L<3;L++)W[3*F+L]=Q.getInt16(P+2*L,!0)/64,I[3*F+L]=Q.getInt8(P+6+L);Z[F]=Q.getUint8(P+9),_[2*F]=Q.getUint16(P+10,!0),_[2*F+1]=Q.getUint16(P+12,!0),N[F]=Q.getUint8(P+14),B[F]=Q.getUint8(P+15)}let V=new U2.BufferGeometry;return V.setAttribute("position",new U2.BufferAttribute(W,3)),V.setAttribute("normal",new U2.BufferAttribute(I,3,!0)),V.setAttribute("uv",new U2.BufferAttribute(_,2,!0)),V.setAttribute("kind",new U2.BufferAttribute(Z,1)),V.setAttribute("drop",new U2.BufferAttribute(N,1)),V.setAttribute("ao",new U2.BufferAttribute(B,1)),V.setIndex(new U2.BufferAttribute(new Uint16Array($,J.vertexBytes+U.indexOffset*2,U.indexCount),1)),V}function Y4($){let J=$.attributes.kind.array,X=$.attributes.position.array,U=$.index.array,D=[],Y=[];for(let B=0;B<J.length;B++)if(J[B]===2)Y.push(B);for(let B=0;B<U.length;B+=3)if(J[U[B]]===4)D.push(U[B],U[B+1],U[B+2]);if(Y.length<8)return null;let H=0,Q=0,W=Y[0],I=Y[0];for(let B of Y){if(H+=X[B*3],Q+=X[B*3+2],X[B*3+1]>X[W*3+1])W=B;if(X[B*3+1]<X[I*3+1])I=B}H/=Y.length,Q/=Y.length;let _=[,,,,,,].fill(-1),Z=[,,,,,,].fill(-1);for(let B of Y){if(B===W||B===I)continue;let V=X[B*3]-H,F=X[B*3+2]-Q,P=V*V+F*F,L=Math.floor((Math.atan2(F,V)/Math.PI+1)*3)%6;if(P>Z[L])Z[L]=P,_[L]=B}let N=_.filter((B)=>B>=0);if(N.length<3)return null;for(let B=0;B<N.length;B++){let V=N[B],F=N[(B+1)%N.length];D.push(W,V,F,I,F,V)}return D}function Q4($,J,X){let Y=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],H=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],Q=[150,170,230,230,170,150],W=[0.5,0.75,0.5,0.6666666666666666],I=[],_=[],Z=[],N=[],B=[],V=[],F=[],P=[];for(let E of $){let R=0,T=Math.abs(Math.sin(E[0][0]*12.9898+E[0][1]*78.233)*43758.5453)%1;for(let S=0;S<E.length;S++){let[A,c]=E[S],[w,u]=E[Math.max(0,S-1)],[i,b]=E[Math.min(E.length-1,S+1)],v=i-w,m=b-u,z=Math.hypot(v,m)||1;if(v/=z,m/=z,S)R+=Math.hypot(A-w,c-u);let t=m,B1=-v,d=J(A,c),G1=W[0]+(W[1]-W[0])*Math.abs(R/4%2-1),J1=I.length/3;if(Y.forEach(([V1,h],N1)=>{I.push(A+t*V1,d+h,c+B1*V1),_.push(Math.round(t*H[N1][0]*127),Math.round(H[N1][1]*127),Math.round(B1*H[N1][0]*127)),Z.push(Math.round(G1*65535),Math.round((W[2]+(W[3]-W[2])*N1/5)*65535)),N.push(2),B.push(0),V.push(Q[N1]),F.push(6,T,1)}),S)for(let V1=0;V1<5;V1++){let h=J1-6+V1,N1=J1+V1;P.push(h,N1,h+1,h+1,N1,N1+1)}}}let L=new U2.BufferGeometry;L.setAttribute("position",new U2.BufferAttribute(new Float32Array(I),3)),L.setAttribute("normal",new U2.BufferAttribute(new Int8Array(_),3,!0)),L.setAttribute("uv",new U2.BufferAttribute(new Uint16Array(Z),2,!0)),L.setAttribute("kind",new U2.BufferAttribute(new Uint8Array(N),1)),L.setAttribute("drop",new U2.BufferAttribute(new Uint8Array(B),1)),L.setAttribute("ao",new U2.BufferAttribute(new Uint8Array(V),1)),L.setAttribute("treeInfo",new U2.BufferAttribute(new Float32Array(F),3)),L.setIndex(new U2.BufferAttribute(new Uint32Array(P),1)),L.computeBoundingSphere();let O=new U2.Mesh(L,X);return O.renderOrder=n3,O.layers.enable(3),O}function k0($,J,X,U,D,Y,H=new Set,Q=[]){let W=new U2.Group;$.add(W);let I=new Set(R7.map(([Y1,M1])=>Y1+","+M1)),_=(Y1)=>L7.some(([M1,K1,j1])=>(Y1[1]-M1)**2+(Y1[2]-K1)**2<j1*j1),Z=[],N=[];J.forEach((Y1,M1)=>{if(!I.has(Y1[1]+","+Y1[2])&&!_(Y1)&&!H.has(Y1))Z.push(Y1),N.push(Number(D[M1])||0)});let B=new Uint8Array(Z.length),V=new Uint8Array(Z.length),F=new U2.ShaderMaterial({uniforms:k8,vertexShader:j0,fragmentShader:z0,side:U2.DoubleSide,defines:{INSTANCED:1,TREE_EQUAL:1},depthFunc:U2.EqualDepth,depthWrite:!1}),P=new U2.ShaderMaterial({uniforms:k8,vertexShader:j0,fragmentShader:z0,side:U2.DoubleSide,defines:{INSTANCED:1,TREE_PREPASS:1},colorWrite:!1}),L=new U2.ShaderMaterial({uniforms:k8,vertexShader:j0,fragmentShader:z0,side:U2.DoubleSide}),O=new U2.Object3D,E=new Map,R=new Map,T=!1,S,A=C3[l2().treeDetail]||C3[2],c=[],w=!1,u=null,i=0,b=null,v=!1,m=()=>!l2().treeDetail;k8.treeClumps.value=m()?0:1;let z=new Set,t=0,B1=0,d=0,G1=0,J1=new Map,V1=new Float32Array(Z.length),h=(Y1)=>Math.abs(Math.round(Y1[1]*7+Y1[2]*13))%2,N1=(Y1)=>Math.abs(Math.sin(Y1[1]*12.9898+Y1[2]*78.233)*43758.5453)%1,I1=(Y1)=>{let[,M1,K1,j1]=Y1;return O.position.set(M1,U(M1,K1),K1),O.rotation.set(0,Math.abs(M1*19+K1*37)%6.28,0),O.scale.setScalar(j1),O.updateMatrix(),O.matrix};function k1(Y1){let M1=N[Y1];return M1===1?5:M1===2?7:M1===3?4:M1===4?2:M1===5?9:0}let v1=O8.then(()=>Promise.all([K4("trees-species.bin.gz"),y2("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((Y1)=>Y1.ok?Y1.json():null).catch(()=>null),j8(()=>M8("art/3d/tree-atlas.webp")),S8()])).then((Y1)=>h8(()=>Y1)).then(([Y1,M1,K1,j1])=>{j1.flipY=!1,j1.anisotropy=4,j1.generateMipmaps=!0,j1.minFilter=U2.LinearMipmapLinearFilter,k8.treeAtlas.value=j1,k8.treeBark.value=M1.barkCells.map((n)=>new U2.Vector4(...n));let e1=new Map;J.forEach((n,p)=>e1.set(n,p)),Z.forEach((n,p)=>{let l=K1?.species?.[e1.get(n)];B[p]=l===void 0?k1(p):parseInt(l,36),V[p]=K1?.paint?.[e1.get(n)]==="1"?16:0;let A1=K1?.scale?.[e1.get(n)];if(A1)Z[p]=[n[0],n[1],n[2],A1]});let a1=Z.map((n)=>n[3]).sort((n,p)=>n-p),V2=a1[a1.length>>1]||1;Z.forEach((n,p)=>{let l=Math.abs(Math.sin(n[1]*39.3468+n[2]*11.135)*24634.6345)%1;V1[p]=Math.min(1.1,Math.max(0.93,Math.sqrt(n[3]/V2)))*(0.97+0.15*l)});let q2=new Map,$2=(n)=>{if(!q2.has(n))q2.set(n,X4(Y1,M1,n));return q2.get(n)},M=(n,p)=>{let l=0,A1=0,E1=0,W1=n.map((P1)=>{let R1=$2(S0[B[P1]]+(p?"-farlow-":"-far-")+h(Z[P1]));return l+=R1.attributes.position.count,A1+=R1.index.count,R1.userData.coarse??=Y4(R1)||Array.from(R1.index.array),E1+=R1.userData.coarse.length,R1}),_1=new Float32Array(l*3),p1=new Int8Array(l*3),O1=new Uint16Array(l*2),K2=new Uint8Array(l),I2=new Uint8Array(l),L1=new Uint8Array(l),G=new Float32Array(l*3),k=new Uint32Array(A1),f=new Uint32Array(E1),g=new Map,r=0,D1=0,z1=0;n.forEach((P1,R1)=>{let f1=W1[R1],m1=f1.attributes.position.count,C1=I1(Z[P1]).elements,X1=f1.attributes.position.array,_2=f1.attributes.normal.array,X2=B[P1],P2=N1(Z[P1]);for(let n1=0,A2=3*r;n1<m1;n1++,A2+=3){let B2=X1[3*n1],z2=X1[3*n1+1],s1=X1[3*n1+2];_1[A2]=C1[0]*B2+C1[4]*z2+C1[8]*s1+C1[12],_1[A2+1]=C1[1]*B2+C1[5]*z2+C1[9]*s1+C1[13],_1[A2+2]=C1[2]*B2+C1[6]*z2+C1[10]*s1+C1[14];let n2=_2[3*n1],x2=_2[3*n1+1],$8=_2[3*n1+2],H8=C1[0]*n2+C1[4]*x2+C1[8]*$8,L2=C1[1]*n2+C1[5]*x2+C1[9]*$8,r2=C1[2]*n2+C1[6]*x2+C1[10]*$8,e=127/(Math.hypot(H8,L2,r2)||1);p1[A2]=Math.round(H8*e),p1[A2+1]=Math.round(L2*e),p1[A2+2]=Math.round(r2*e),G[A2]=X2,G[A2+1]=P2,G[A2+2]=1}O1.set(f1.attributes.uv.array,r*2),K2.set(f1.attributes.kind.array,r),I2.set(f1.attributes.drop.array,r),L1.set(f1.attributes.ao.array,r);for(let n1=0;n1<f1.index.count;n1++)k[D1+n1]=f1.index.array[n1]+r;for(let n1 of f1.userData.coarse)f[z1++]=n1+r;g.set(P1,{start:r,count:m1,template:f1}),r+=m1,D1+=f1.index.count});let Q1=new U2.BufferGeometry;Q1.setAttribute("position",new U2.BufferAttribute(_1,3)),Q1.setAttribute("normal",new U2.BufferAttribute(p1,3,!0)),Q1.setAttribute("uv",new U2.BufferAttribute(O1,2,!0)),Q1.setAttribute("kind",new U2.BufferAttribute(K2,1)),Q1.setAttribute("drop",new U2.BufferAttribute(I2,1)),Q1.setAttribute("ao",new U2.BufferAttribute(L1,1)),Q1.setAttribute("treeInfo",new U2.BufferAttribute(G,3)),Q1.setIndex(new U2.BufferAttribute(k,1));let $1=new U2.Mesh(Q1,L);$1.renderOrder=n3,$1.layers.enable(3),$1.userData.full=Q1.index,$1.userData.coarse=new U2.BufferAttribute(f,1),Q1.computeBoundingSphere();for(let P1 of g.values())P1.mesh=$1;return{mesh:$1,refs:g}},q=()=>{let n=new Map;return Z.forEach((p,l)=>{let A1=[Math.floor(p[1]/S7),Math.floor(p[2]/S7)].join("/");if(!n.has(A1))n.set(A1,[]);n.get(A1).push(l)}),[...n.values()]},s=(n,p)=>{for(let l of c)W.remove(l),l.geometry.dispose();c=[],E.clear(),w=p,u=null;for(let{mesh:l,refs:A1}of n){if(v)l.geometry.setIndex(l.userData.coarse);W.add(l),c.push(l);for(let[E1,W1]of A1)E.set(E1,W1)}for(let l of U1)H2(l,!1);for(let l of z)if(J1.has(l))Z2(l,J1.get(l));else H2(l,!1)};if(b=(n,p=!1)=>{let l=++i,A1=q();if(!p){s(A1.map((_1)=>M(_1,n)),n);return}let E1=[];u=n;let W1=()=>{if(l!==i){for(let _1 of E1)_1.mesh.geometry.dispose();return}if(E1.push(M(A1[E1.length],n)),E1.length<A1.length){j7(W1);return}s(E1,n),X()};j7(W1)},b(m()),Q.length)W.add(Q4(Q,U,L));for(let n of S0)for(let p of[0,1]){let l=n+"-near-"+p,A1=$2(l).clone();A1.setAttribute("treeInfo",new U2.InstancedBufferAttribute(new Float32Array(Math.max(3*C3[2].count,A.count)*3),3));let E1=new U2.InstancedMesh(A1,F,Math.max(3*C3[2].count,A.count));E1.renderOrder=n3,E1.layers.enable(3),E1.count=0,E1.frustumCulled=!1;let W1=new U2.InstancedMesh(A1,P,E1.instanceMatrix.count);W1.instanceMatrix=E1.instanceMatrix,W1.renderOrder=n3-0.01,W1.layers.enable(3),W1.count=0,W1.visible=!1,W1.frustumCulled=!1,E1.userData.pre=W1,W.add(W1,E1),R.set(l,E1)}if(T=!0,X(),Y?.(),d1)y1(d1);if(S)G2(...S)}).catch((Y1)=>console.warn("Trees",Y1));function H2(Y1,M1){let{mesh:K1,start:j1,count:e1}=E.get(Y1),a1=K1.geometry.attributes.kind,V2=E.get(Y1).kinds??=a1.array.slice(j1,j1+e1);if(M1)a1.array.set(V2,j1);else a1.array.fill(9,j1,j1+e1);a1.addUpdateRange(j1,e1),a1.needsUpdate=!0}let d1=null,U1=new Set,x=(Y1)=>{let M1=Y1[1]-d1.x,K1=Y1[2]-d1.z,j1=M1*d1.dx+K1*d1.dz;return j1>-(d1.back??d1.r)&&j1<d1.length&&Math.abs(M1*d1.dz-K1*d1.dx)<d1.r+3.4*Y1[3]};function y1(Y1){if(d1=Y1,!T)return;for(let M1 of U1)if(!z.has(M1))H2(M1,!0);if(U1=new Set,d1)Z.forEach((M1,K1)=>{if(x(M1)){if(U1.add(K1),!z.has(K1))H2(K1,!1)}});if(t=0,S)G2(...S);X()}let h1=(Y1)=>Math.max(1,Math.round(A.span*V1[Y1])),w1=1.24;function Z2(Y1,M1){let{mesh:K1,start:j1,count:e1}=E.get(Y1),a1=K1.geometry.attributes.treeInfo,V2=M1?-M1:1;for(let q2=j1;q2<j1+e1;q2++)a1.array[3*q2+2]=V2;a1.addUpdateRange(3*j1,3*e1),a1.needsUpdate=!0}function G2(Y1,M1,K1=S?.[2]){if(S=[Y1.clone(),M1,K1],!T)return;let{flat:j1,radius:e1}=A,a1=K1?Math.sin(K1.azimuth):0,V2=K1?Math.cos(K1.azimuth):0,q2=K1?Math.sin(K1.pitch):1,$2=K1?Math.cos(K1.pitch):0,M=K1&&!j1?(L1)=>{let G=L1[1]-Y1.x,k=L1[2]-Y1.z;return Math.hypot(G*V2-k*a1,(G*a1+k*V2)*q2-5.5*L1[3]*$2)}:(L1)=>Math.hypot(L1[1]-Y1.x,L1[2]-Y1.z),q=12+0.2*M1,s=M1*(K1?.aspect||1)/2,n=M1/2,p=K1&&!j1?(L1)=>{let G=L1[1]-Y1.x,k=L1[2]-Y1.z;return Math.max(0,Math.abs(G*V2-k*a1)-s,Math.abs((G*a1+k*V2)*q2-5.5*L1[3]*$2)-n)}:()=>0,l=A.span*w1*i3,A1=j1?()=>M1<=A.span:(L1)=>M1<l*(z.has(L1)?1.5:1.25),E1=K1?.aspect||1,W1=K1&&!j1?(L1)=>{let G=L1[1]-Y1.x,k=L1[2]-Y1.z;return Math.max(Math.abs(G*V2-k*a1)/E1,Math.abs((G*a1+k*V2)*q2-5.5*L1[3]*$2))}:M,_1=Z.map((L1,G)=>[j1?M(L1):W1(L1),G,p(L1)]).filter(([L1,G,k])=>!U1.has(G)&&A1(G)&&(!j1||L1<e1)&&k<(z.has(G)?2*q:q)).sort((L1,G)=>z.has(G[1])-z.has(L1[1])||L1[0]-G[0]),p1=_1.filter((L1)=>L1[2]===0);d=p1.length,_1.length=Math.min(_1.length,3*A.count);let O1=(L1)=>(L1[1]-Y1.x)*a1+(L1[2]-Y1.z)*V2;_1.sort(K1&&!j1?(L1,G)=>O1(Z[G[1]])-O1(Z[L1[1]]):(L1,G)=>L1[0]-G[0]);let K2=new Set(_1.map(([,L1])=>L1));if(!j1){let L1=Math.exp(Math.round(Math.log(M1)/z7)*z7),G=k8.treeShadowSpan.value;if(L1!==G){let k=(f)=>[...J1.values()].some((g)=>f>g&&f<g*i3);if(k8.treeShadowSpan.value=L1,k(G)||k(L1))B1++,X()}}if(Math.abs(M1-t)<t*0.12&&K2.size===z.size&&[...K2].every((L1)=>z.has(L1)))return;for(let L1 of z)if(!K2.has(L1)){if(J1.has(L1))Z2(L1,0),J1.delete(L1);H2(L1,!U1.has(L1))}for(let L1 of R.values())L1.count=0,L1.visible=!1;let I2=new Set;for(let[L1,G]of _1){let k=Z[G],f=R.get(S0[B[G]]+"-near-"+h(k)),g=f.geometry.attributes.treeInfo;if(f.count>=f.instanceMatrix.count)continue;let r=A.detail;if(j1){if(!z.has(G))H2(G,!1)}else{let D1=h1(G),z1=z.has(G)?J1.get(G):void 0,Q1=Math.max(1,Math.floor(M1/i3)),$1=z1??D1;if(z1===void 0&&Q1<D1&&t>0)$1=Q1,D2.add(G);if(J1.get(G)!==$1)Z2(G,$1),J1.set(G,$1);r+=2+$1,W2.set(G,[f,f.count])}f.visible=!0,I2.add(G),g.setXYZ(f.count,B[G]+V[G],N1(k),r),g.needsUpdate=!0,f.setMatrixAt(f.count++,I1(k)),f.instanceMatrix.needsUpdate=!0}for(let L1 of z)if(!I2.has(L1)&&K2.has(L1)){if(J1.has(L1))Z2(L1,0),J1.delete(L1);H2(L1,!0)}for(let L1 of R.values())L1.userData.pre.count=L1.count,L1.userData.pre.visible=L1.visible;if(G1=p1.filter((L1)=>!I2.has(L1[1])).length,z=I2,t=M1,B1++,X(),D2.size&&!Y2)Y2=setTimeout(Q2,J2)}let D2=new Set,W2=new Map,J2=60,Y2=0;function Q2(){Y2=0;let Y1=S?.[1];for(let M1 of D2){let K1=W2.get(M1);if(!z.has(M1)||!K1||!Y1){D2.delete(M1);continue}let j1=h1(M1),e1=J1.get(M1)??j1,a1=e1>=Y1?j1:Math.min(j1,Math.max(e1+1,Math.round(e1*1.04)));if(a1>=j1)a1=j1,D2.delete(M1);Z2(M1,a1),J1.set(M1,a1);let[V2,q2]=K1,$2=V2.geometry.attributes.treeInfo;$2.setZ(q2,A.detail+2+a1),$2.needsUpdate=!0}if(D2.size)Y2=setTimeout(Q2,J2);else B1++;X()}if(G8((Y1,M1)=>{A=C3[M1.treeDetail]||C3[2],t=0,k8.treeClumps.value=M1.treeDetail>0?1:0;let K1=!M1.treeDetail;if(b){if(K1===w)i++,u=null;else if(K1!==u)b(K1,!0)}if(S)G2(...S)}),/(?:^|[#&?])debug\b/.test(location.hash+location.search))globalThis.__trees={uniforms:k8,stats:()=>({kept:Z.length,shown:z.size,wanted:d,hullIn:G1,rising:D2.size,fading:J1.size,shadowSpan:k8.treeShadowSpan.value,c:[...J1.values()].sort((Y1,M1)=>Y1-M1)})};return{group:W,update:G2,get version(){return B1},loaded:v1.then(()=>{},()=>{}),coarse(Y1){if(Y1===v)return;v=Y1;for(let M1 of c)M1.geometry.setIndex(Y1?M1.userData.coarse:M1.userData.full)},cut(Y1){if(Y1!==d1&&(Y1||d1))y1(Y1)},season(Y1,M1){if(M1!==void 0)k8.treeDay.value=M1},renderShadow(Y1,M1,K1){if(!T)return;let j1=K1.layers.mask,e1=M1.background,a1=Y1.autoClear;k8.treeDepth.value=1,K1.layers.set(3),M1.background=null,Y1.autoClear=!1,Y1.render(M1,K1),k8.treeDepth.value=0,K1.layers.mask=j1,M1.background=e1,Y1.autoClear=a1}}}var k7=()=>Q8.tier!=="low",H4="2",s3=new Map;function V4($,J){if(!s3.has($))s3.set($,y2($+"facade-layout.json"+w7(J),{tries:3}).catch((X)=>{throw s3.delete($),X}));return s3.get($)}var w7=($)=>($?$+"&":"?")+"atlas="+H4;async function w0($,J,X,U){let D=["colour"+X,"mask"+X,...$.includes("tsinghua")?[]:["sky"]],[Y,...H]=await Promise.all([V4($,J),...D.map((Q)=>j8(()=>M8($+"facade-"+Q+".webp"+w7(J),{priority:U}),{tries:3}))]);for(let Q of H)Q.anisotropy=4;return{textures:H,layout:Y}}var g7="orbit-worker.js?v=overview11";async function g0($,J){let X=globalThis.campusWorkers?.pop()||null;if(!X&&typeof Worker==="function")X=new Worker(g7),X.onerror=(Z)=>{Z.preventDefault?.(),X.failed=!0};let U=await J,D=U.geometryRevision?"?v="+encodeURIComponent(U.geometryRevision):"",Y=$+"campus.bin.gz"+D,H=()=>y2(Y,{read:"blob",options:{cache:"reload"},tries:3}),Q=_3($+"campus-first.bin.gz"),W=y2(Q||Y,{read:"blob",fetcher:_8}).then((Z)=>({blob:Z}),(Z)=>({error:Z}));return{catalog:U,geometry:W,appearance:()=>w0($,D,"-preview").then((Z)=>({atlas:Z,full:!1}),()=>w0($,D,"").then((Z)=>({atlas:Z,full:!0}))).catch((Z)=>{return console.warn("Building appearance",$,Z),null}),revision:D,reload:H,full:Q?()=>y2(Y,{read:"blob",tries:3}):null,worker:X}}function W4($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function v0($,J,X,U,D,Y,H,Q,W=()=>""){let{catalog:I,revision:_}=J,Z=I.models,N=W7($,I,H,Y,X),B=new Uint8Array(Z.length),V=new q1.DataTexture(B,Z.length,1,q1.RedFormat,q1.UnsignedByteType);V.needsUpdate=!0;let F=new q1.TextureLoader,P=()=>Q8.tier==="low"?1:4,L=F.load("art/3d/materials-preview.webp",X);L.anisotropy=P();let O=new q1.DataTexture(Uint8Array.from(Z.flatMap((C)=>[G0[C.id]||0,Math.round(255*W4(W(C.id))),Math.round(255*(C.wallLum??0.5)),255])),Z.length,1,q1.RGBAFormat);O.needsUpdate=!0;let E=(C)=>Z.flatMap((y)=>y[C]?[...y[C].map((o)=>Math.min(255,Math.round(o*128))),255]:[0,0,0,0]),R=Z.flatMap((C)=>C.roofSw!==void 0?[C.roofSw,0,0,255]:[0,0,0,0]),T=new q1.DataTexture(Uint8Array.from([...E("tone"),...E("roofTone"),...R]),Z.length,3,q1.RGBAFormat);T.needsUpdate=!0;let S=!1,A=!1,c=Z.some((C)=>G0[C.id]),w={...Y,...i5,...U7(Z,H),finishes:{value:O},tones:{value:T},masonry:{value:L},masonryReady:{value:0},palette:{value:L},paletteNormal:{value:L},paletteDetail:{value:0},visibility:{value:V},count:{value:Z.length},clipLo:{value:Array.from({length:8},()=>new q1.Vector3)},clipHi:{value:Array.from({length:8},()=>new q1.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},u=new Float32Array(Z.length*8),i=new Set($3.flatMap((C)=>C.replaces||[]));for(let[C,y]of Z.entries())u.set(y.bounds.slice(0,3),C*8),u[C*8+3]=i.has(y.id)?1:0,u.set(y.bounds.slice(3).map((o,Z1)=>Math.max(0.01,o-y.bounds[Z1])),C*8+4);let b=new q1.DataTexture(u,2,Z.length,q1.RGBAFormat,q1.FloatType);b.needsUpdate=!0,Object.assign(w,{boxTexture:{value:b},facadeCrisp:{value:k7()},faceColour:{value:L},faceMask:{value:L},faceSky:{value:L},faceColourPrev:{value:L},faceMaskPrev:{value:L},faceSwap:{value:1},faceSkyWeight:{value:new q1.Vector2(0,0)},faceReady:{value:0},faceRects:{value:L},faceGutter:{value:2},faceAtlas:{value:new q1.Vector2(1,1)}});let v=new Map;G8(()=>{w.facadeCrisp.value=k7(),v.clear(),L.anisotropy=P(),L.needsUpdate=!0,X()});function m(C,y,o){if(Date.now()<(v.get(C)||0))return;v.set(C,1/0),M8(y,{priority:"low",flipY:!0}).then((Z1)=>{if(W1){Z1.dispose();return}Z1.anisotropy=P(),o(Z1),X()},()=>v.set(C,Date.now()+30000))}let z=!1,t=0;function B1(C){if(C.value>0)return;let y=performance.now();C.value=0.001;let o=(Z1)=>{if(W1)return;let u1=Math.min(1,Math.max(0,(Z1-y)/450));if(C.value=Math.max(0.001,1-(1-u1)*(1-u1)*(1-u1)),X(),u1<1)requestAnimationFrame(o)};requestAnimationFrame(o)}function d({textures:[C,y,o],layout:Z1}){if(w.faceReady.value){if(w.faceColourPrev.value!==L)w.faceColourPrev.value.dispose(),w.faceMaskPrev.value.dispose();if(w.faceColourPrev.value=w.faceColour.value,w.faceMaskPrev.value=w.faceMask.value,w.faceSky.value!==L)w.faceSky.value.dispose();let u1=performance.now(),x1=[w.faceColour.value,w.faceMask.value];w.faceSwap.value=0;let o1=(N2)=>{if(W1)return;let r1=Math.min(1,Math.max(0,(N2-u1)/450));if(w.faceSwap.value=1-(1-r1)*(1-r1)*(1-r1),X(),r1<1)return requestAnimationFrame(o1);if(w.faceColourPrev.value===x1[0]){for(let R2 of x1)R2.dispose();w.faceColourPrev.value=w.faceMaskPrev.value=L}};requestAnimationFrame(o1)}if(w.faceRects.value===L){let u1=new Map(Z1.ids.map((N2,r1)=>[N2,r1])),x1=new Float32Array(Z.length*20);for(let[N2,r1]of Z.entries()){let R2=u1.get(r1.id);if(R2!==void 0)x1.set(Z1.rects.slice(R2*20,R2*20+20),N2*20)}let o1=new q1.DataTexture(x1,5,Z.length,q1.RGBAFormat,q1.FloatType);o1.needsUpdate=!0,w.faceRects.value=o1,w.faceAtlas.value.set(...Z1.size),w.faceGutter.value=Z1.gutter}w.faceColour.value=C,w.faceMask.value=y,w.faceSky.value=o||L,B1(w.faceReady)}function G1(C,y=!1){let o=C?H.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(y)o.SOLID=1;return new q1.ShaderMaterial({side:q1.DoubleSide,uniforms:w,defines:o,vertexShader:`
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
        ${G7}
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
        ${s5}
        #ifdef FACADES
        ${D7}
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
          float distant=smoothstep(180.,850.,envSpan);
          float paneShare=max(glass,distant*.34*smoothstep(1.,3.,aboveBase));
          if(envPhysical>.5 && envDark>.0 && paneShare>.001 && abs(n.y)<.4){
            vec2 room=floor(vec2(dot(world.xz,vec2(.73,.68))/3.5,world.y/3.2));
            float occupied=step(1.-occupancy,fract(sin(dot(room,vec2(17.13,87.31)))*17319.7));
            float warmth=fract(sin(dot(room,vec2(4.31,29.73)))*1457.);
            vec3 windowLight=mix(vec3(.63,.39,.19),vec3(.52,.46,.33),warmth);
            // Rooms stay a speckle while one spans ≥ 3 px (well into the overview), then blur to the mean.
            float blur=1.-smoothstep(1.5,3.,3.2/max(footprint,1e-3));
            outColor+=paneShare*envDark*mix(occupied,occupancy,blur)*(1.+1.2*distant)*windowLight;
          }
          if(fadeCut || clipCut)discard;
          gl_FragColor=vec4(outColor,frameAlpha(world.y));
        }`})}let J1=G1(!0),V1=G1(!1),h=G1(!0,!0),N1=G1(!1,!0);L0(V1),L0(N1);let I1=!1,k1=!1,v1=null;function H2(){if(k1||W1)return;k1=!0;let C=new q1.BufferGeometry;C.setAttribute("position",new q1.Float32BufferAttribute(new Float32Array(9),3)),C.setAttribute("tint",new q1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),C.setAttribute("owner",new q1.Float32BufferAttribute(new Float32Array(3),1)),C.setAttribute("roofNormal",new q1.Int8BufferAttribute(new Int8Array(12),4,!0));let y=new q1.Group;y.add(new q1.Mesh(C,N1),new q1.Mesh(C,h));for(let o of y.children)o.frustumCulled=!1;r8(y,()=>{if(C.dispose(),W1)return;I1=!0,U1(),X()})}let d1=()=>new Set(K2.map((C)=>C.owner));function U1(){if(!I1)return;let C=d1(),y=new Set;for(let x1 of C1.keys())y.add(x1);let o=(x1,o1)=>{let N2=!y.has(x1)&&B[x1]===255,r1=N2&&!C.has(x1)?N1:N2?h1(x1,o1):V1;if(!Array.isArray(r1)&&o1.geometry.groups.length)o1.geometry.clearGroups(),o1.geometry.userData.splitKey=null;if(o1.material!==r1){o1.material=r1;let R2=Array.isArray(r1)?V1:r1;for(let o2 of o1.children)if(o2.material===V1||o2.material===N1)o2.material=R2}};for(let[x1,o1]of Y2)o(x1,o1);let Z1=n1?.requested();if(Z1!=null&&n1.showing(Z1))for(let x1 of n1.meshes())o(Z1,x1);let u1=(x1)=>y.has(x1)||C.has(x1);if(v1)for(let[x1,o1]of J2.entries())y1(o1,v1[x1],u1);if(G)y1(G,null,u1,y.size+C.size)}let x=[h,J1];function y1(C,y,o,Z1){let u1=C.geometry,x1=h,o1=null,N2=y?y.some(o):Z1>0;if(N2&&!r.size)x1=J1;else if(N2){x1=x,o1=[];let r1=(R2,o2)=>{let c2=r.get(R2);if(!c2||!c2[1])return;let f2=o1.at(-1);if(f2&&f2[2]===o2&&f2[0]+f2[1]===c2[0])f2[1]+=c2[1];else o1.push([c2[0],c2[1],o2])};if(y)for(let R2 of y)r1(R2,o(R2)?1:0);else for(let R2 of r.keys())r1(R2,o(R2)?1:0)}if(!o1&&!u1.groups.length){C.material=x1;return}if(u1.clearGroups(),o1)for(let[r1,R2,o2]of o1)u1.addGroup(r1,R2,o2);C.material=x1}function h1(C,y){let o=K2.slice(0,8).filter((o1)=>o1.owner===C).map((o1)=>o1.box),Z1=o.map((o1)=>o1.join(",")).join(";"),u1=y.geometry,x1=y.userData.split;if(x1?.key!==Z1){let o1=u1.getAttribute("position").array,N2=u1.index?.array,r1=N2?N2.length:u1.getAttribute("position").count,o2=[],c2=-1,f2=0,w8=(t2)=>{if(c2>=0&&c2<2&&t2>f2)o2.push([f2,t2-f2,c2])};for(let t2=0;t2<r1/3;t2++){let T8=N2?N2[t2*3]*3:t2*9,A8=N2?N2[t2*3+1]*3:t2*9+3,N3=N2?N2[t2*3+2]*3:t2*9+6,X3=!0,n8=!1;for(let u2 of o){let V8=!1,y8=!0;for(let Y8=0;Y8<3;Y8++){let g8=o1[T8+Y8],c8=o1[A8+Y8],W8=o1[N3+Y8];if(g8<u2[Y8]-0.01&&c8<u2[Y8]-0.01&&W8<u2[Y8]-0.01||g8>u2[Y8+3]+0.01&&c8>u2[Y8+3]+0.01&&W8>u2[Y8+3]+0.01)V8=!0;if(!(Math.min(g8,c8,W8)>u2[Y8]+0.01&&Math.max(g8,c8,W8)<u2[Y8+3]-0.01))y8=!1}if(y8){n8=!0;break}if(!V8)X3=!1}let i1=n8?c2===1?1:2:X3?0:1;if(i1!==c2)w8(t2*3),c2=i1,f2=t2*3}w8(r1);let i2=[];for(let t2 of o2){let T8=t2[2]===0&&t2[1]<3000?[t2[0],t2[1],1]:t2,A8=i2.at(-1);if(A8&&A8[2]===T8[2]&&T8[0]-A8[0]-A8[1]<=(T8[2]===1?3000:0))A8[1]=T8[0]+T8[1]-A8[0];else i2.push([...T8])}x1=y.userData.split={key:Z1,groups:i2,materials:x1?.materials||[N1,V1]}}if(u1.userData.splitKey!==Z1||!u1.groups.length){u1.clearGroups();for(let[o1,N2,r1]of x1.groups)u1.addGroup(o1,N2,r1);u1.userData.splitKey=Z1}return x1.materials}let w1=new q1.BufferGeometry;w1.setAttribute("position",new q1.Float32BufferAttribute(new Float32Array(9),3)),w1.setAttribute("tint",new q1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),w1.setAttribute("owner",new q1.Float32BufferAttribute(new Float32Array(3),1));let Z2=new q1.Mesh(w1,J1);Z2.frustumCulled=!1,$.add(Z2);let G2,D2=null,W2=0,J2=[],Y2=new Map,Q2=new Map,Y1=new q1.Vector3,M1=new q1.Matrix4,K1=new q1.Frustum,j1=new q1.Frustum,e1=new q1.Frustum,a1=new q1.Matrix4,V2=new q1.Vector3,q2=new q1.Vector2,$2=Z.map((C)=>new q1.Box3(new q1.Vector3(...C.bounds.slice(0,3)),new q1.Vector3(...C.bounds.slice(3)))),M=$2.map((C)=>C.getSize(new q1.Vector3).length()),q=new Map,s=3,n=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),p=new Set,l=[],A1=[],E1=new Set,W1=!1,_1=!1,p1=new Float64Array(Z.length),O1=new Set,K2=[],I2=new Set;for(let C=0;C<Z.length;C++){let y=Z[C],o=Math.floor(y.origin[0]/180)+","+Math.floor(y.origin[2]/180);if(!Q2.has(o))Q2.set(o,[]);Q2.get(o).push({index:C,origin:y.origin,count:y.count,offset:y.offset,retint:y.retint,bounds:y.bounds})}function L1(C,y){let o=new q1.BufferGeometry;if(o.setAttribute("position",new q1.BufferAttribute(C.position,3)),o.setAttribute("tint",new q1.BufferAttribute(C.tint,4,!0)),o.setAttribute("owner",new q1.BufferAttribute(C.owner,1)),C.roof)o.setAttribute("roofNormal",new q1.BufferAttribute(C.roof,4,!0));if(C.index)o.setIndex(new q1.BufferAttribute(C.index,1));if(C.box&&C.box[0]<=C.box[3]){let u1=C.box;o.boundingBox=new q1.Box3(new q1.Vector3(u1[0],u1[1],u1[2]),new q1.Vector3(u1[3],u1[4],u1[5])),o.boundingSphere=o.boundingBox.getBoundingSphere(new q1.Sphere)}else _7(o,C.position);let Z1=new q1.Mesh(o,y);if(Z1.renderOrder=b8,y===J1)Z1.layers.enable(2),$.add(Z1);else r8(Z1,()=>{if(!Z1.userData.gone)$.add(Z1),X()});return Z1}let G=null,k=!1;function f(C,y,o){let Z1=new q1.BufferGeometry;Z1.setAttribute("position",new q1.BufferAttribute(C.position,3)),Z1.setAttribute("tint",new q1.BufferAttribute(C.tint,4,!0)),Z1.setAttribute("owner",new q1.BufferAttribute(C.owner,1));let u1=C.position;for(let[o1,[N2,r1]]of y.entries()){let R2=new q1.BufferGeometry;for(let f2 of["position","tint","owner"])R2.setAttribute(f2,Z1.getAttribute(f2));R2.setDrawRange(N2,r1);let o2=R2.boundingBox=new q1.Box3;if(o&&r1)o2.min.fromArray(o,o1*6),o2.max.fromArray(o,o1*6+3);else for(let f2=N2;f2<N2+r1;f2++)o2.expandByPoint(Y1.set(u1[f2*3],u1[f2*3+1],u1[f2*3+2]));R2.boundingSphere=o2.getBoundingSphere(new q1.Sphere);let c2=new q1.Mesh(R2,J1);c2.renderOrder=b8,c2.layers.enable(2),$.add(c2),J2.push(c2)}let x1=[...Q2.values()];if(x1.length===y.length)v1=x1.map((o1)=>o1.map((N2)=>N2.index));if(o){Z1.boundingBox=new q1.Box3;for(let o1 of J2)Z1.boundingBox.union(o1.geometry.boundingBox);Z1.boundingSphere=Z1.boundingBox.getBoundingSphere(new q1.Sphere)}else Z1.computeBoundingBox(),Z1.computeBoundingSphere();G=new q1.Mesh(Z1,J1),G.renderOrder=b8,G.visible=!1,$.add(G);for(let o1 of O1)Q1(o1,!0);for(let o1 of new Set(K2.map((N2)=>N2.owner)))P1(o1)}let g=new Map,r=new Map;function D1(C=(y)=>Z[y].count){r.clear();let y=0;for(let o of Q2.values())for(let Z1 of o){let u1=C(Z1.index);r.set(Z1.index,[y,u1*3]),y+=u1*3}}D1();function z1(C,y){let[o,Z1]=r.get(y);C.addUpdateRange(o*3,Z1*3),C.needsUpdate=!0}function Q1(C,y){if(!G)return;let o=G.geometry.getAttribute("position"),Z1=o.array,[u1,x1]=r.get(C);if(y&&!g.has(C)){if(!x1)return;g.set(C,Z1.slice(u1*3,(u1+x1)*3));for(let o1=u1+1;o1<u1+x1;o1++)Z1.copyWithin(o1*3,u1*3,u1*3+3);z1(o,C)}else if(!y&&g.has(C))Z1.set(g.get(C),u1*3),g.delete(C),z1(o,C)}let $1=new Map;function P1(C){if(!G)return;let y=G.geometry.getAttribute("position"),o=y.array,Z1=$1.get(C);if(Z1)Z1.idx.forEach((r1,R2)=>o.set(Z1.keep.subarray(R2*3,R2*3+3),r1*3)),$1.delete(C);let u1=K2.filter((r1)=>r1.owner===C).map((r1)=>r1.box),x1=[],[o1,N2]=r.get(C);if(u1.length)for(let r1=o1;r1<o1+N2;r1+=3){let R2=(o[r1*3]+o[r1*3+3]+o[r1*3+6])/3,o2=(o[r1*3+1]+o[r1*3+4]+o[r1*3+7])/3,c2=(o[r1*3+2]+o[r1*3+5]+o[r1*3+8])/3;if(u1.some((f2)=>R2>f2[0]&&R2<f2[3]&&o2>f2[1]&&o2<f2[4]&&c2>f2[2]&&c2<f2[5]))x1.push(r1,r1+1,r1+2)}if(x1.length){let r1=new Float32Array(x1.length*3);x1.forEach((R2,o2)=>r1.set(o.subarray(R2*3,R2*3+3),o2*3));for(let R2=0;R2<x1.length;R2+=3){let o2=x1[R2]*3;for(let c2 of[x1[R2+1],x1[R2+2]])o.set(o.subarray(o2,o2+3),c2*3)}$1.set(C,{idx:x1,keep:r1})}z1(y,C)}let R1=new Set,f1=0,m1=null,C1=new Map,X1=[];function _2(C){f1=0,X1.length=0,$.updateMatrixWorld();for(let[y,o]of C1){X1.push($2[y].clone().applyMatrix4($.matrixWorld));let Z1=Math.min(1,I3(o,C,o.duration||200)/(o.duration||200));if(B[y]=Math.round(o.from+(o.to-o.from)*Z1),Z1===1){if(C1.delete(y),!o.to&&Y2.has(y))Y2.get(y).visible=!1;o.done?.()}}if(V.needsUpdate=!0,U1(),X.damage)X.damage(X1);else X();if(C1.size)f1=requestAnimationFrame(_2)}function X2(C,y,o=0){if(O1.has(C))return;let Z1=y?255:0;if(C1.get(C)?.to===Z1||!C1.has(C)&&B[C]===Z1)return;if(o&&!Z1){if(C1.delete(C),B[C]=0,V.needsUpdate=!0,U1(),o>1)X();return}if(C1.set(C,{from:B[C],to:Z1,start:performance.now(),duration:200}),U1(),!f1)f1=requestAnimationFrame(_2)}function P2(){U1();for(let C of R1){let y=Y2.get(C);if(y)y.visible=!n1.showing(C);let o=y||n1.showing(C)?255:0;X2(C,o!==0)}X()}let n1=B7(Z,_,(C)=>L1(C,V1),(C)=>{C.userData.gone=!0,$.remove(C),C.geometry.dispose()},P2);function A2(C){let y=Y2.get(C);if(!y)return;y.userData.gone=!0,$.remove(y),y.geometry.dispose();for(let o of y.children)o.geometry.dispose();Y2.delete(C),B[C]=0,V.needsUpdate=!0}function B2(){if(!Q()||!_1||W1)return;while(p.size<s){let C=(Z1)=>!Y2.has(Z1)&&!E1.has(Z1)&&!p.has(Z1),y=l.find(C)??A1.find(C);if(y===void 0)return;p.add(y);let o=Z[y];G2.postMessage({key:y,url:H+"models/"+o.file+".bin.gz"+_,roofs:!0,glazing:!0,groups:[[{index:y,origin:o.origin,offset:0,count:o.detail,retint:o.retint}]]})}}function z2(C){if(W1||_1)return;if(++W2>=3){console.error(H+"campus.bin.gz",C),D();return}J.full=null,console.warn("Retrying overview",H,C),setTimeout(()=>{if(W1)return;J.reload().then((y)=>{D2={...D2,compressed:y},G2.postMessage(D2)},(y)=>{console.error(H+"campus.bin.gz",y),D()})},r3(W2))}function s1(){if(J.worker?.failed)J.worker.terminate();G2=J.worker&&!J.worker.failed?J.worker:new Worker(g7),J.worker=null,G2.onmessage=x2,G2.onerror=(C)=>{if(C.preventDefault?.(),G2.terminate(),W1)return;if(++n2>=3){console.error("Geometry worker",H,C.message),D();return}setTimeout(()=>{if(W1)return;if(s1(),p.clear(),!_1&&D2)G2.postMessage(D2);else B2();if($8&&!H8)H3.then(r2)},r3(n2))}}let n2=0;function x2({data:C}){if(W1)return;if(C.error){if(C.key==="base"){z2(C.error);return}if(C.key==="full"){e(C.error);return}let y=C.key,o=(q.get(y)||0)+1;if(q.set(y,o),E1.add(y),p.delete(y),o<3)setTimeout(()=>{E1.delete(y),B2()},o*1200);B2();return}if(C.batch){if(C.key==="base")$.remove(Z2),w1.dispose();if(C.key==="full"){F1(C);return}if(C.key==="base"&&C.counts)D1((y)=>C.counts[y]);if(C.key==="base"&&C.ranges)f(C.batch,C.ranges,C.boxes);else if(C.key==="base"){let y=L1(C.batch,J1);J2.push(y)}else if(l.includes(C.key)||A1.includes(C.key)){let y=l.includes(C.key),o=L1(C.batch,V1);if(Y2.set(C.key,o),o.visible=y&&!n1.showing(C.key),y)X2(C.key,!0);let Z1=I7(Z[C.key],C.key,H);if(Z1){let u1=new q1.Mesh(Z1,V1);u1.renderOrder=b8,o.add(u1)}U1()}X()}if(C.done){if(C.key==="full")return;if(C.key==="base"){if(!_1)_1=!0,U(),H2();if(J.full&&!$8)$8=!0,H3.then(r2)}else p.delete(C.key);B2()}}let $8=!1,H8=!1,L2=0;function r2(){if(W1)return;J.full().then((C)=>{if(!W1)G2.postMessage({key:"full",compressed:C,groups:[...Q2.values()],merged:!0})},e)}function e(C){if(W1)return;if(++L2<3)setTimeout(r2,r3(L2));else console.warn("Full overview",H,C?.message||C)}function F1({batch:C,ranges:y,boxes:o}){if(W1||!C||H8)return;H8=!0;for(let Z1 of J2)$.remove(Z1),Z1.geometry.dispose();if(J2.length=0,G)$.remove(G),G.geometry.dispose(),G=null;g.clear(),$1.clear(),D1(),f(C,y,o),G.visible=k;for(let Z1 of J2)Z1.visible=!k;U1(),X()}s1(),J.geometry.then(({blob:C,error:y})=>{if(y){console.error("Overview geometry",H,y),D();return}D2={key:"base",compressed:C,groups:[...Q2.values()],merged:!0},G2.postMessage(D2)});let F2=$2.reduce((C,y)=>C.union(y),new q1.Box3),E2=null;function T2(){return E2??=J.appearance().then((C)=>{if(!C||W1)return;if(z){for(let y of C.atlas.textures)y.dispose();return}d(C.atlas),z=C.full,X()}),E2}J.geometry=null;let k2=!1;function b2(){if(k2||!m1||W1)return;k2=!0,queueMicrotask(()=>{if(k2=!1,!W1)a2.update(...m1)})}let a2={inView(C){return C.updateMatrixWorld(),K1.setFromProjectionMatrix(M1.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse)),K1.intersectsBox(F2)},requestAppearance:T2,surfaces(){return G?{position:G.geometry.getAttribute("position").array,owner:G.geometry.getAttribute("owner").array,models:Z}:null},setWide(C){if(k=C,!G||G.visible===C)return;G.visible=C;for(let y of J2)y.visible=!C},shadowPass(C){if(!G)return;if(k){if(C)G.layers.enable(2);else G.layers.disable(2);return}G.visible=C;for(let y of J2)y.visible=!C;if(C)G.layers.enable(2);else G.layers.disable(2)},update(C,y,o,Z1){if(m1=[C,y,o,Z1],M1.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),K1.setFromProjectionMatrix(M1),!E2&&K1.intersectsBox(F2))y3.then(T2);let u1=o/Math.max(1,y.clientHeight);if(_1&&u1<1.5)N(K1);if(Y1.copy(V2).project(C),V2.copy(C.position),Math.hypot(Y1.x,Y1.y)<2)q2.set(-Y1.x,-Y1.y);else q2.set(0,0);if(q2.lengthSq()>0.000001)q2.normalize();a1.makeScale(0.5555555555555556,0.5555555555555556,1),a1.elements[12]=-q2.x*0.35,a1.elements[13]=-q2.y*0.35,j1.setFromProjectionMatrix(a1.multiply(M1));let x1=[],o1=[];for(let i1=0;i1<Z.length;i1++){let u2=Z[i1];if(O1.has(i1)||I2.has(i1)||!j1.intersectsBox($2[i1]))continue;let V8=M[i1]*y.clientHeight/o,y8=R1.has(i1),Y8=u2.id===Z1;if(V8<(y8?58:62)&&!Y8)continue;Y1.fromArray(u2.origin).project(C);let g8=Math.hypot(Y1.x,Y1.y);if(!K1.intersectsBox($2[i1])){o1.push([V8/(1+0.8*g8)*(1+0.6*Math.max(0,(Y1.x*q2.x+Y1.y*q2.y)/Math.max(g8,0.001))),i1]);continue}x1.push([Y8?1/0:V8,i1,y8])}x1.sort((i1,u2)=>u2[0]-i1[0]),o1.sort((i1,u2)=>u2[0]-i1[0]);let{triangleBudget:N2,nearModels:r1,textureSize:R2}=l2(),o2=R2>=1024;l=[];let c2=0;if(n)x1.length=o1.length=0;for(let[,i1]of x1){if(l.length&&(c2+Z[i1].detail>N2||l.length>=r1))continue;l.push(i1),c2+=Z[i1].detail}A1=[];let f2=0;for(let[,i1]of o1){if(A1.length>=r1/2||f2+Z[i1].detail>N2*0.5)break;A1.push(i1),f2+=Z[i1].detail}let w8=new Set(l);if(R1=w8,o2&&_1&&!z&&Date.now()>=t)t=1/0,O3.then(()=>w0(H,_,"","low")).then((i1)=>{if(W1)return;d(i1),z=!0,X()}).catch(()=>{t=Date.now()+30000});if(_1&&!A)A=!0,O3.then(()=>{if(W1)return;let i1=n5();if(i1.albedo!=="materials-preview")m(i1.albedo,"art/3d/"+i1.albedo+".webp",(u2)=>{w.palette.value=u2});if(i1.normal)m(i1.normal,"art/3d/"+i1.normal+".webp",(u2)=>{w.paletteNormal.value=u2,B1(w.paletteDetail)})});if(_1&&c&&!w.masonryReady.value&&!S)S=!0,O3.then(()=>m3("campus-masonry")).then((i1)=>{if(W1)return;w.masonry.value=i1,B1(w.masonryReady),X()}).catch(()=>{}).finally(()=>{S=!1});let i2=null,t2=1/0;if(u1<0.125)for(let i1 of l){if(!Z[i1].parts)continue;Y1.fromArray(Z[i1].origin).project(C);let u2=Z[i1].id===Z1?0:Math.hypot(Y1.x,Y1.y)*(n1.showing(i1)?0.8:1);if(u2<0.9&&u2<t2)t2=u2,i2=i1}n1.update(i2);let T8=performance.now(),A8=new Set(A1);for(let i1 of l)p1[i1]=T8;let N3=[...Y2.keys()].filter((i1)=>!w8.has(i1)&&!C1.has(i1)).sort((i1,u2)=>A8.has(u2)-A8.has(i1)||p1[u2]-p1[i1]),X3=0,n8=N2*(Q8.tier==="low"?0.6:1);for(let i1 of N3)if((X3+=Z[i1].detail)>n8)A2(i1);a1.makeScale(0.7407407407407407,0.7407407407407407,1),e1.setFromProjectionMatrix(a1.multiply(M1));for(let[i1,u2]of Y2){let V8=w8.has(i1)||K1.intersectsBox($2[i1])?0:e1.intersectsBox($2[i1])?2:1;X2(i1,w8.has(i1),V8),u2.visible=(w8.has(i1)||B[i1]>0)&&!n1.showing(i1)}B2()},inspect(C){let y=Z.findIndex((o)=>o.id===C);return{index:y,replaced:O1.has(y),mask:B[y],near:Y2.has(y),nearVisible:Y2.get(y)?.visible,parts:n1.showing(y),partMeshes:n1.meshes().length,desired:l.includes(y),ahead:A1.includes(y),pending:[...p]}},debugLevel(C){for(let[y,o]of Y2)B[y]=C===null?R1.has(y)?255:0:C,o.visible=B[y]>0&&!n1.showing(y);C1.clear(),V.needsUpdate=!0,U1(),X()},streaming(){let C=(y)=>[...y].map((o)=>Z[o].id);return{atlas:z?"full":w.faceReady.value>0?"preview":"none",desired:C(l),ahead:C(A1),near:C(Y2.keys()),pending:C(p),failed:C(E1),triangles:l.reduce((y,o)=>y+Z[o].detail,0),inView:Z.map((y,o)=>[y.id,j1.intersectsBox($2[o]),K1.intersectsBox($2[o]),Math.round(M[o]*m1[1].clientHeight/m1[2]),y.detail,B[o],O1.has(o),y.file,y.bounds.map((Z1)=>Math.round(Z1))]).filter((y)=>y[2]).map((y)=>y.join("|"))}},level(C){let y=Z.findIndex((o)=>o.id===C);if(y<0||O1.has(y)||C1.has(y)||n1.showing(y)||n1.requested()===y)return null;return B[y]===255&&Y2.get(y)?.visible?"near":B[y]===0?"far":null},yieldTo(C){let y=Z.findIndex((o)=>o.id===C);if(y<0||I2.has(y))return;I2.add(y),b2()},replace(C,y,o=0){let Z1=Z.findIndex((x1)=>x1.id===C);if(Z1<0)return!1;I2.delete(Z1);let u1=y&&o?a2.level(C):null;if(u1){if(O1.add(Z1),l=l.filter((x1)=>x1!==Z1),R1.delete(Z1),u1==="far")A2(Z1);if(u1==="near")Q1(Z1,!0),C1.set(Z1,{from:255,to:0,start:performance.now(),duration:o,done:()=>{if(O1.has(Z1))A2(Z1),B[Z1]=255,V.needsUpdate=!0,U1()}});else C1.set(Z1,{from:0,to:255,start:performance.now(),duration:o,done:()=>{if(O1.has(Z1))Q1(Z1,!0),U1()}});if(U1(),!f1)f1=requestAnimationFrame(_2);return X(),b2(),!0}if(y){if(O1.add(Z1),C1.delete(Z1),l=l.filter((x1)=>x1!==Z1),R1.delete(Z1),A2(Z1),B[Z1]=255,n1.showing(Z1)||n1.requested()===Z1)n1.update(null);Q1(Z1,!0)}else O1.delete(Z1),C1.delete(Z1),B[Z1]=0,Q1(Z1,!1);return V.needsUpdate=!0,U1(),X(),b2(),!0},clip(C,y,o){let Z1=Z.findIndex((u1)=>u1.id===C);if(Z1<0)return!1;if(K2=K2.filter((u1)=>u1.owner!==Z1||!y.includes(u1.box)),o)for(let u1 of y)K2.push({owner:Z1,box:u1});if(K2.length>8)console.warn("Too many clip boxes",K2.length);return K2.slice(0,8).forEach((u1,x1)=>{w.clipLo.value[x1].fromArray(u1.box,0),w.clipHi.value[x1].fromArray(u1.box,3),w.clipOwner.value[x1]=u1.owner}),w.clipCount.value=Math.min(8,K2.length),P1(Z1),U1(),X(),!0},pick(C){let y=C.intersectObjects([...Y2.values()].filter((o)=>o.visible).concat(n1.meshes(),J2),!1);for(let o of y){let Z1=o.object.geometry.getAttribute("owner").getX(o.face.a);if((o.object===G||J2.includes(o.object))&&B[Z1])continue;return{id:Z[Z1].id,distance:o.distance}}}};return a2}function v7($,J,X,U,D){let Y=Math.ceil(2*U/1.5),H=J-U,Q=X-U,W=new Float32Array(Y*Y).fill(-1e4),I=new Float32Array(Y*Y).fill(-1e4),_=new Float32Array(Y*Y).fill(1e4),Z=(B,V)=>[Math.floor((B-H)/1.5),Math.floor((V-Q)/1.5)],N=(B,V,F,P,L,O)=>{let[E,R]=Z(B,V),[T,S]=Z(F,P);for(let A=Math.max(0,R);A<=Math.min(Y-1,S);A++)for(let c=Math.max(0,E);c<=Math.min(Y-1,T);c++){if(O&&!O(H+(c+0.5)*1.5,Q+(A+0.5)*1.5))continue;let w=A*Y+c;if(L>W[w])W[w]=L}};for(let{position:B,owner:V,models:F}of $.meshes){let P=new Uint8Array(F.length);F.forEach((L,O)=>{if(D.has(L.id))P[O]=1});for(let L=0;L+8<B.length;L+=9){let O=B[L],E=B[L+2],R=B[L+3],T=B[L+5],S=B[L+6],A=B[L+8],c=Math.min(O,R,S),w=Math.max(O,R,S),u=Math.min(E,T,A),i=Math.max(E,T,A);if(w<H||c>H+Y*1.5||i<Q||u>Q+Y*1.5)continue;if(P[V[L/3]])continue;let b=(R-O)*(A-E)-(S-O)*(T-E);if(Math.abs(b)<0.0001)continue;let v=Math.max(B[L+1],B[L+4],B[L+7]);if(w-c<1.5&&i-u<1.5){N(c,u,w,i,v);continue}let m=Math.sign(b);N(c,u,w,i,v,(z,t)=>m*((R-O)*(t-E)-(z-O)*(T-E))>=-0.6&&m*((S-R)*(t-T)-(z-R)*(A-T))>=-0.6&&m*((O-S)*(t-A)-(z-S)*(E-A))>=-0.6)}}for(let{id:B,bounds:V}of $.boxes||[]){if(D.has(B))continue;let F=(V[3]-V[0])*0.08,P=(V[5]-V[2])*0.08;N(V[0]+F,V[2]+P,V[3]-F,V[5]-P,V[4])}for(let[B,V,F,P,L]of $.trees||[]){if(Math.abs(B-J)>U+L||Math.abs(V-X)>U+L)continue;let[O,E]=Z(B-L,V-L),[R,T]=Z(B+L,V+L);for(let S=Math.max(0,E);S<=Math.min(Y-1,T);S++)for(let A=Math.max(0,O);A<=Math.min(Y-1,R);A++){let c=H+(A+0.5)*1.5-B,w=Q+(S+0.5)*1.5-V;if(c*c+w*w>L*L)continue;let u=S*Y+A;I[u]=Math.max(I[u],F),_[u]=Math.min(_[u],P)}}return{n:Y,x0:H,z0:Q,solid:W,crown:I,crownLow:_}}function T3($,J,X,U,D=!0,Y=null){let H=Math.PI/180,Q=Math.cos(U*H),W=[Math.sin(X*H)*Q,Math.sin(U*H),Math.cos(X*H)*Q],[I,_,Z,N,B,V]=J,F=Math.max(1,B-_),P=[],L=(b,v,m,z,t,B1)=>{let d=b*W[0]+v*W[2];if(d<0.12)return;for(let G1=0;G1<5;G1++)for(let[J1,V1]of[[0,2],[0.3,1.2],[0.65,0.7]]){let h=(G1+0.5)/5,N1=Math.min(1.5,F*0.3);P.push([m+(t-m)*h+b*0.6,_+N1+(F-N1)*J1*0.9,z+(B1-z)*h+v*0.6,d*V1])}};L(0,1,I,V,N,V),L(0,-1,I,Z,N,Z),L(1,0,N,Z,N,V),L(-1,0,I,Z,I,V);for(let b=0;b<3;b++)for(let v=0;v<3;v++)P.push([I+(N-I)*(b+0.5)/3,B+0.3,Z+(V-Z)*(v+0.5)/3,0.35]);if(Y)for(let b of[-3,0,3])for(let v of[1.2,3.5,Math.min(F,8)]){let m=Y[0]+W[2]*b+W[0]*0.8,z=Y[1]-W[0]*b+W[2]*0.8;P.push([m,_+v,z,3])}let{n:O,x0:E,z0:R,solid:T,crown:S,crownLow:A}=$,c=-1e4;for(let b=0;b<T.length;b++){if(T[b]>c)c=T[b];if(S[b]>c)c=S[b]}let w=1.0499999999999998/Math.max(0.2,Math.hypot(W[0],W[2])),u=0,i=0;for(let[b,v,m,z]of P){let t=0;for(let B1=w;;B1+=w){let d=b+W[0]*B1,G1=v+W[1]*B1,J1=m+W[2]*B1;if(G1>c)break;let V1=Math.floor((d-E)/1.5),h=Math.floor((J1-R)/1.5);if(V1<0||h<0||V1>=O||h>=O)break;let N1=h*O+V1;if(G1<T[N1]+2){t=1;break}if(D&&G1<S[N1]&&G1>A[N1]){if(t+=0.3,t>=1){t=1;break}}}u+=t*z,i+=z}return i?u/i:0}var a3=35,t3=20,x0=14,f0=24;function x7($,J,X,U,{turn:D=!0,maxPitch:Y=a3,turnLimit:H=45,trees:Q=!0,entrance:W=null}={}){let I=D?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((N)=>Math.abs(N)<=H):[0],_=[U];for(let N=Math.ceil((U+1)/5)*5;N<=Y;N+=5)_.push(N);let Z={azimuth:X,pitch:U,hidden:T3($,J,X,U,Q,W),cost:0};if(Z.cost=Z.hidden,Z.hidden<0.08)return Z;for(let N of I)for(let B of _){if(!N&&B===U)continue;let V=T3($,J,X+N,B,Q,W),F=V+0.0045*Math.abs(N)+0.006*(B-U);if(F<Z.cost)Z={azimuth:X+N,pitch:B,hidden:V,cost:F}}return Z}function f7($,J,X,{entrance:U=null,aspect:D=1,free:Y=1,shift:H=0,low:Q=0.22,extent:W=0,least:I=22,wall:_=0,roof:Z=1,over:N=Z}={}){let B=J*Math.PI/180,V=X*Math.PI/180,F=Math.sin(B),P=Math.cos(B),L=Math.cos(B),O=-Math.sin(B),E=($[0]+$[3])/2,R=($[2]+$[5])/2,T=($[3]-$[0])/2,S=($[5]-$[2])/2,A=E,c=R;if(U)[A,c]=U;else if(Math.max(T,S)>10.5){let k1=0.92*Math.min(Math.abs(F)>0.001?T/Math.abs(F):1e9,Math.abs(P)>0.001?S/Math.abs(P):1e9);A=E+F*k1,c=R+P*k1}let w=0,u=0,i=0;for(let k1 of[$[0],$[3]])for(let v1 of[$[2],$[5]])for(let H2 of[$[1],$[4]]){let d1=k1-A,U1=v1-c,x=d1*L+U1*O;w=Math.min(w,x),u=Math.max(u,x),i=Math.max(i,-(d1*F+U1*P)*Math.sin(V)+(H2-$[1])*Math.cos(V))}let v=1.08*Math.min(u-w,U?90:1e9)/Math.max(D,0.8),m=i/((0.47+Q)*Y),z=W||Math.max(I,v,Math.min(m,1.5*Math.max(v,40)*Math.max(1,0.75/Y))),t=(_||$[4]-$[1])*Math.cos(V),B1=Math.max(0,i-t),d=H-Q*Y,G1=(k1)=>Math.max(0,(0.5-d)*k1-t)/k1,V1=[((k1)=>Math.min(B1/k1,G1(k1)))(z),G1(z)];if(V1[0]>N){if(z=Math.max(I,Math.min(z,t/Math.max(0.05,0.5-d-Z))),G1(z)>Z)d=Math.min(H+0.08,0.5-Z-t/z)}let h=z*D,N1=Math.max(-h/6,Math.min(h/6,(w+u)/2)),I1=-d*z/Math.max(0.2,Math.sin(V));return{target:[A-F*I1+L*N1,$[1],c-P*I1+O*N1],extent:z,entrance:[A,c],width:u-w,roof:[...V1,G1(z)]}}import*as s2 from"three";function b7([$,J,X,U,D,Y],H){let Q=-U,W=X,I=H($,J),_=D/2,Z=Math.max(2,Math.round(D/3.6)),N=[];for(let B=0;B<=Z;B++){let V=-_+0.15+(D-0.3)*B/Z;for(let F of[-1,1]){let P=F*(Y/2-0.25),L=$+X*V+Q*P,O=J+U*V+W*P;N.push([L,Math.min(I,H(L,O)-0.03),O,V,P])}}return N}var y7={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},q3=48,K3=0.9,e3=1.12,B4=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],u7=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],N4=[0.25,0.2,0.06,0.24,0.28,0.1],b0={...S1,bikeExtras:{value:1},bikeScale:{value:0.05}},M4=`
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
}`;function G4(){let $=[],J=[],X=[],U=[];function D(B,V,F,P,L,O,E){let R=[B,V,F,P];for(let T of[0,1,2,0,2,3])$.push(...R[T]),J.push(...L),U.push(O),X.push(...E?E[T]:[0,0])}D([-K3,0,0],[K3,0,0],[K3,e3,0],[-K3,e3,0],[0,0,1],0,[[-K3,0],[K3,0],[K3,e3],[-K3,e3]]);let Y=0.31,H=1.01;D([Y-0.02,H,-0.28],[Y+0.02,H,-0.28],[Y+0.02,H,0.28],[Y-0.02,H,0.28],[0,1,0],1),D([Y+0.02,H-0.025,-0.28],[Y+0.02,H-0.025,0.28],[Y+0.02,H+0.005,0.28],[Y+0.02,H+0.005,-0.28],[1,0,0],1),D([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let Q=0.47,W=0.79,I=0.8,_=0.99,Z=0.17;D([Q,I,-Z],[W,I,-Z],[W,_,-Z],[Q,_,-Z],[0,0,-1],3),D([W,I,Z],[Q,I,Z],[Q,_,Z],[W,_,Z],[0,0,1],3),D([W,I,-Z],[W,I,Z],[W,_,Z],[W,_,-Z],[1,0,0],3),D([Q,I,Z],[Q,I,-Z],[Q,_,-Z],[Q,_,Z],[-1,0,0],3),D([Q,I,-Z],[Q,I,Z],[W,I,Z],[W,I,-Z],[0,1,0],3);let N=new s2.InstancedBufferGeometry;return N.setAttribute("position",new s2.Float32BufferAttribute($,3)),N.setAttribute("normal",new s2.Float32BufferAttribute(J,3)),N.setAttribute("uv",new s2.Float32BufferAttribute(X,2)),N.setAttribute("part",new s2.Float32BufferAttribute(U,1)),N}function D4($,J){let X=[],U=[],D=[],Y=[0.3,0.72,0.74],H=[0.17,0.55,0.47];for(let[W,I,_,Z,N,B]of $){let V=-Z,F=_,P=J(W,I),E=(b,v,m)=>[W+_*b+V*v,P+m,I+Z*b+F*v],R=(b)=>2.3+0.55*Math.cos(Math.PI*b/B),T=(b,v,m,z)=>{let t=[v[0]-b[0],v[1]-b[1],v[2]-b[2]],B1=[m[0]-b[0],m[1]-b[1],m[2]-b[2]],d=[t[1]*B1[2]-t[2]*B1[1],t[2]*B1[0]-t[0]*B1[2],t[0]*B1[1]-t[1]*B1[0]],G1=Math.hypot(...d)||1;if(d[1]<0)d.forEach((J1,V1)=>d[V1]=-d[V1]);for(let J1 of[b,v,m])X.push(...J1),U.push(...z),D.push(d[0]/G1,d[1]/G1,d[2]/G1)},S=(b,v,m,z,t)=>{T(b,v,m,t),T(b,m,z,t)},A=N/2,c=6,w=[...Array(7)].map((b,v)=>-B/2+B*v/6);for(let b=0;b<6;b++){let[v,m]=[w[b],w[b+1]];S(E(-A,v,R(v)),E(A,v,R(v)),E(A,m,R(m)),E(-A,m,R(m)),Y)}let u=Math.max(2,Math.round(N/3.6)),i=b7([W,I,_,Z,N,B],J);for(let b=0;b<=u;b++){let v=-A+0.15+(N-0.3)*b/u;for(let m of[0,1]){let[,z,,,t]=i[2*b+m],B1=z-P;S(E(v-0.045,t,B1),E(v+0.045,t,B1),E(v+0.045,t,R(t)),E(v-0.045,t,R(t)),H),S(E(v,t-0.045,B1),E(v,t+0.045,B1),E(v,t+0.045,R(t)),E(v,t-0.045,R(t)),H)}for(let m=0;m<6;m++){let[z,t]=[w[m],w[m+1]];S(E(v-0.04,z,R(z)-0.12),E(v+0.04,z,R(z)-0.12),E(v+0.04,t,R(t)-0.12),E(v-0.04,t,R(t)-0.12),H)}}for(let b of[-1,1]){let v=b*(B/2-0.25);S(E(-A,v,R(v)-0.2),E(A,v,R(v)-0.2),E(A,v,R(v)-0.02),E(-A,v,R(v)-0.02),H)}}let Q=new s2.BufferGeometry;return Q.setAttribute("position",new s2.Float32BufferAttribute(X,3)),Q.setAttribute("color",new s2.Float32BufferAttribute(U,3)),Q.setAttribute("normal",new s2.Float32BufferAttribute(D,3)),Q.computeBoundingSphere(),Q}var I4=()=>new s2.ShaderMaterial({uniforms:S1,vertexColors:!0,side:s2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${Z8}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function $0($){let J=Math.sin($*12.9898)*43758.5453;return J-Math.floor(J)}function h7($,J,X,U){let D=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",Y=new s2.Group;Y.name="street-life",$.add(Y);let H=null,Q=!1,W=null,I=null,_=null,Z=null,N=!1,B=null,V="",F=()=>D?null:y7[Q8.tier];function P(){if(Q||H||!F())return;Q=!0,fetch("art/environment/street-life.json").then((T)=>{if(!T.ok)throw Error("street-life");return T.json()}).then((T)=>{if(H=T,L(),B)R(...B)}).catch((T)=>{Q=!1,console.warn("Street life",T)})}function L(){let T=[],S=[],A=[],c=[],w=[];for(let[m,z,t,B1,d,G1,J1,V1,h]of H.rows){let N1=N4[G1]??0.25;for(let I1=0;I1<d;I1++){let k1=$0(V1*31.7+I1*7.13+m*0.01);if(k1>J1)continue;let v1=$0(k1*91.3+I1),H2=$0(v1*57.1+V1),d1=m+t*I1*H.pitch+(H2-0.5)*0.08,U1=z+B1*I1*H.pitch,x=h+(v1-0.5)*0.32+(H2<0.08?Math.PI:0),y1=(v1-0.5)*0.24,h1=d1+Math.cos(h)*y1,w1=U1+Math.sin(h)*y1;T.push(h1),S.push(w1),A.push(X(h1,w1)),c.push(x);let Z2=$0(V1*3.1+Math.floor(I1/6)*17.7),G2=Z2<N1,D2=G2?B4[Math.floor(Z2/N1*3)%3]:u7[Math.floor(v1*u7.length*0.999)];w.push(Math.round(D2[0]*255),Math.round(D2[1]*255),Math.round(D2[2]*255),G2||v1>0.62?255:0)}}W={px:Float32Array.from(T),pz:Float32Array.from(S),py:Float32Array.from(A),yaw:Float32Array.from(c),colour:Uint8Array.from(w),count:T.length},I=new Map;for(let m=0;m<W.count;m++){let z=Math.floor(W.px[m]/q3)+","+Math.floor(W.pz[m]/q3);if(!I.has(z))I.set(z,[]);I.get(z).push(m)}let u=G4(),i=y7.high.count,b=new s2.InstancedBufferAttribute(new Float32Array(i*4),4),v=new s2.InstancedBufferAttribute(new Uint8Array(i*4),4,!0);if(b.setUsage(s2.DynamicDrawUsage),v.setUsage(s2.DynamicDrawUsage),u.setAttribute("iPose",b),u.setAttribute("iColor",v),u.instanceCount=0,_=new s2.Mesh(u,new s2.ShaderMaterial({uniforms:b0,vertexShader:M4,fragmentShader:U4,side:s2.DoubleSide})),_.frustumCulled=!1,_.visible=!1,Y.add(_),H.sheds.length)Z=new s2.Mesh(D4(H.sheds,X),I4()),Z.layers.enable(2),Y.add(Z);E()}function O(T){if(!H||N===T)return;N=T;for(let S of H.hide)for(let A of J)if(A.architecture?.replace(S,T))break}function E(){let T=F();if(Z)Z.visible=!!T;if(O(!!T),!T&&_)_.visible=!1;V="",U()}function R(T,S){B=[T.clone(),S];let A=F();if(!A){if(_?.visible)_.visible=!1,U();return}if(!H){P();return}let c=S/Math.max(320,innerHeight);if(b0.bikeScale.value=c,S>A.span||c>0.12){if(_.visible)_.visible=!1,U();return}b0.bikeExtras.value=A.extras&&S<260?1:0;let w=S*1.35+20,u=w*0.2,i=[Math.round(T.x/u),Math.round(T.z/u),Math.round(Math.log2(S)*4),A.count].join("/");if(i===V){if(!_.visible)_.visible=!0,U();return}V=i;let b=[],v=Math.floor((T.x-w)/q3),m=Math.floor((T.x+w)/q3),z=Math.floor((T.z-w)/q3),t=Math.floor((T.z+w)/q3);for(let V1=v;V1<=m;V1++)for(let h=z;h<=t;h++){let N1=I.get(V1+","+h);if(!N1)continue;for(let I1 of N1){let k1=Math.hypot(W.px[I1]-T.x,W.pz[I1]-T.z);if(k1<w)b.push(k1,I1)}}let B1=[];for(let V1=0;V1<b.length;V1+=2)B1.push(V1);if(B1.length>A.count)B1=B1.sort((V1,h)=>b[V1]-b[h]).slice(0,A.count);let d=_.geometry,G1=d.attributes.iPose,J1=d.attributes.iColor;B1.forEach((V1,h)=>{let N1=b[V1+1];G1.array.set([W.px[N1],W.py[N1],W.pz[N1],W.yaw[N1]],h*4),J1.array.set(W.colour.subarray(N1*4,N1*4+4),h*4)}),d.instanceCount=B1.length,G1.clearUpdateRanges(),J1.clearUpdateRanges(),G1.addUpdateRange(0,B1.length*4),J1.addUpdateRange(0,B1.length*4),G1.needsUpdate=J1.needsUpdate=!0,_.visible=B1.length>0,U()}return G8(()=>{if(H)E();else P();if(B)R(...B)}),P(),{group:Y,update:R,stats:()=>({loaded:!!H,bikes:W?.count||0,shown:_?.visible?_.geometry.instanceCount:0,sheds:H?.sheds.length||0})}}async function YJ($,J,X,U){let D=()=>$.isConnected,Y=(K)=>$.querySelector("#"+K),H=Y("orbit-status"),Q=Y("view"),W=Y("view")?.querySelector(".sky-wash"),I=Y("orbit-canvas"),_=Y("place"),Z=O2.MathUtils.clamp,N=O2.MathUtils.degToRad,B=O2.MathUtils.radToDeg,V={clientWidth:0,clientHeight:0};function F(){V.clientWidth=Q.clientWidth,V.clientHeight=Q.clientHeight}F();let P=new URLSearchParams(location.search).get("pixel")==="1",L=window.CAMPUS,O=new Map([...window.PKU_BUILDINGS,...L.landscapes,...L.places].map((K)=>[K.id,K])),E=new O2.Raycaster,R=new O2.Vector2,T;function S(K){X?.(!1,K)}let A=(K)=>j8(K,{tries:2,onRetry:(j,a)=>console.warn("Retrying map data",a,j?.message||j)}),c=y2("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:_8}),w=[g0("art/3d/",c),A(()=>D0()),y2("data/heritage-trees.json",{fetcher:_8}),y2("data/map-names.json",{fetcher:_8}),A(()=>D0("art/tsinghua/")),g0("art/tsinghua/",k3("catalog")),k3("places"),y2("art/environment/scene.json?v=20261203s",{fetcher:_8}),y2("art/environment/water-tiles.json",{fetcher:_8}),A(()=>J7())],u=0,[i,b,v,m,z,t,B1,d,G1,J1]=await Promise.all(w.map((K)=>K.then((j)=>{return U?.(30+Math.round(36*++u/w.length),"正在载入地形与道路"),j})));Promise.all([i.geometry,t.geometry]).then(P5);let V1=i.catalog,h=t.catalog,N1=(K,j)=>K>=b.info.bounds[0]&&j>=b.info.bounds[1]&&K<=b.info.bounds[2]&&j<=b.info.bounds[3],I1={...b,info:{...b.info,labels:[...b.info.labels,...z.info.labels]},height:(K,j)=>N1(K,j)?b.height(K,j):z.height(K,j),set:(K,j)=>{b.set(K,j),z.set(K,j)}};for(let K of B1)if(!O.has(K.id))O.set(K.id,{...K,campus:"thu"});for(let K of m){let j=O.get(K.id);O.set(K.id,{...j,...K,name:K.guide?K.name:j?.name||K.name,aliases:[...new Set([...K.aliases||[],K.name,j?.name].filter(Boolean))]})}n7(O),O.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let k1={...o7,...l7(V1)};V1.models=V1.models.filter((K)=>!k1[K.id]);for(let K of Object.keys(k1))O.delete(K);for(let[K,j]of[[V1,b],[h,z]])for(let a of K.models){let T1=r0(a,j);a.origin[1]+=T1,a.bounds[1]+=T1,a.bounds[4]+=T1}try{T=await j8(()=>new O2.WebGLRenderer({canvas:I,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(K){throw Object.assign(Error("WebGL initialization failed",{cause:K}),{code:"graphics"})}c7(T.getContext());let v1=P&&new URLSearchParams(location.search).get("bake")==="1";if(v1)for(let K of F3)Object.assign(l2(K),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(v1)J0("high","override");T.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let H2=new O2.WebGLRenderTarget(1,1);C5((K)=>{let j=T.getRenderTarget();T.setRenderTarget(H2);try{return T.compileAsync(K,U1,d1)}finally{T.setRenderTarget(j)}});let d1=new O2.Scene;d1.background=new O2.Color(15197654);let U1=new O2.OrthographicCamera(-100,100,100,-100,0.1,1e4),x=new A0(U1,I);function y1(K){x.mouseButtons.LEFT=K?O2.MOUSE.ROTATE:O2.MOUSE.PAN,x.mouseButtons.RIGHT=O2.MOUSE.ROTATE,Y("pan-mode").setAttribute("aria-pressed",String(!K)),Y("rotate-mode").setAttribute("aria-pressed",String(K));let j=P?"拖动平移":K?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",a=P?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";Q.setAttribute("aria-label",(P?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?a:j+"。滚轮缩放。")),$.querySelector(".hint").textContent=j+"　/　滚轮缩放　/　点击建筑定位"}Y("pan-mode").onclick=()=>y1(!1),Y("rotate-mode").onclick=()=>y1(!0),y1(!1),x.minPolarAngle=N(25),x.maxPolarAngle=N(70),x.screenSpacePanning=!1,x.enableDamping=!1,x.rotateSpeed=0.65,x.zoomSpeed=1.05,x.zoomToCursor=!0;let h1=new Map([...V1.models,...h.models].map((K)=>[K.id,K]));for(let K of O.values()){let j=K.members?.map((a)=>h1.get(a)).filter(Boolean);if(j?.length)K.bounds=[0,1,2].map((a)=>Math.min(...j.map((T1)=>T1.bounds[a]))).concat([3,4,5].map((a)=>Math.max(...j.map((T1)=>T1.bounds[a]))))}for(let K of V1.models)if(!O.has(K.id))O.set(K.id,{id:K.id,name:"未命名建筑 "+K.id.split("/").pop(),district:"未命名建筑"});let w1=new Intl.Collator("zh-CN",{numeric:!0}),Z2=new Set(L.places.map((K)=>K.id)),G2=new Map;for(let K of[...O.values()].sort((j,a)=>w1.compare(j.name,a.name))){let j=Z2.has(K.id)?"校园地标":K.district||"建筑";if(!G2.has(j)){let a=document.createElement("optgroup");a.label=j,G2.set(j,a)}G2.get(j).append(new Option(K.name,K.id))}if(G2.has("校园地标"))_.append(G2.get("校园地标"));for(let[K,j]of G2)if(K!=="校园地标")_.append(j);let D2=!1,W2=null,J2=0,Y2=0,Q2,Y1,M1="",K1=!1,j1,e1,a1,V2,q2,$2,M=Y("place-card"),q=(K,j)=>[39.992-j/111034.48,116.304+K/85403.82];function s(K){let j=O.get(K),a=h1.get(K);if(a)return[a.origin[0],a.origin[2]];if(j?.bounds)return[(j.bounds[0]+j.bounds[3])/2,(j.bounds[2]+j.bounds[5])/2];if(j?.point)return j.point;let T1=K2.anchor(j);return[T1.x,T1.z]}function n(K){let j=O.get(K);if(!j){M.hidden=!0;return}let a=j.campus==="thu"||(j.district||"").startsWith("清华")?"清华大学":"北京大学",T1=Z2.has(j.id)?"校园地标":j.district||"建筑";Y("place-kicker").textContent=T1.includes("清华")||T1.includes("北大")||T1==="校园地标"?T1+" · "+a:a+" · "+T1,Y("place-name").textContent=j.name;let g1=s7(j.name,j.aliases),c1=j.heightNote?"高度 "+j.heightNote:g1.length?"又称 "+g1.join(" · "):"",b1=Y("place-note");b1.textContent=c1,b1.hidden=!c1;let[h2,p2]=q(...s(K));M.dataset.coords=h2.toFixed(5)+", "+p2.toFixed(5);let w2=Y("place-copy");w2.lastChild.textContent="复制坐标",w2.title=M.dataset.coords,M.hidden=!1}function p(K){if(K===M1&&M.hidden===!K)return;if(M1=K,_.value=K,n(K),K)A1(K)}function l(){try{let K=JSON.parse(localStorage.getItem("campus-recent-places-v1")||"[]");return Array.isArray(K)?K.filter((j)=>typeof j==="string"):[]}catch{return[]}}function A1(K){try{localStorage.setItem("campus-recent-places-v1",JSON.stringify([K,...l().filter((j)=>j!==K)].slice(0,5)))}catch{}}Y("place-close").onclick=()=>{p(""),B2(),X1(),clearTimeout(Y1),Y1=setTimeout(A2,100)},Y("place-locate").onclick=()=>{if(M1)T2(M1)},Y("place-sun").onclick=()=>{let K=Y("env-button");if(K.getAttribute("aria-expanded")!=="true")K.click()},Y("place-copy").onclick=async()=>{let K=Y("place-copy"),j=K.lastChild;try{await navigator.clipboard.writeText(M.dataset.coords),j.textContent="已复制"}catch{j.textContent=M.dataset.coords}clearTimeout(K._reset),K._reset=setTimeout(()=>{j.textContent="复制坐标"},1800)},new ResizeObserver(()=>{$.style.setProperty("--place-card-h",(M.hidden?0:M.offsetHeight)+"px")}).observe(M);let E1=new O2.Group;d1.add(E1);let W1=Q5(T),_1=k0(d1,[...b.info.trees,...z.info.trees,...d.extraTrees||[],...d.streetTrees||[],...d.avenueTrees||[]],X1,I1.height,d.forms,()=>p1.invalidate(),Q8.tier==="low"?new Set(d.streetTrees||[]):new Set,d.hedges||[]),p1=c5(d1,T,_1,d,I1.height,X1,()=>{clearTimeout(Y1),Y1=setTimeout(A2,180)},Y,D),O1={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(K)=>V2?.top(K)},K2=K7(O,h1,Z2,I1,T2,Y("pins"),I,[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")]),I2=()=>200/U1.zoom,L1=Z5(T,G1,X1),G=d7({onLost(){if(delete I.dataset.ready,cancelAnimationFrame(J2),J2=0,L1.stop(),Q8.source!=="override"){let K=F3.indexOf(Q8.tier);if(K>0)J0(F3[K-1],"recovery")}S("context")},onRestored(){delete I.dataset.ready,W1.invalidate(),p1.invalidate(),X1()},onGiveUp:()=>S("graphics")});if(v1)window.__bake={look:(K,j,a)=>s1(new O2.Vector3(K,0,j),45,30,a),ready:()=>K1&&Boolean(I.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:T,scene:d1,camera:U1,controls:x,env:p1,frames:W1,drawScene:(K)=>k(K),render:()=>_2(),motion:(K)=>{X2=K}};for(let K of["input","change"])$.addEventListener(K,()=>W1.invalidate(),!0);function k(K){let j=I2(),a=j>900,{farDetail:T1}=l2(),g1=a&&(T1===0||j>1500&&T1<2),c1=!g1?1:T1===0&&j>1500?4:2;b.merge(a,c1),z.merge(a,c1),_1.coarse(g1),a1?.setWide(a),$2?.setWide(a),j1?.setWide(a),e1?.setWide(a),p1.focus(x.target,U1);let b1=j>=350;if(b1)j1?.shadowPass(!0),e1?.shadowPass(!0);try{p1.renderShadow(W1.damageDraw)}finally{if(b1)j1?.shadowPass(!1),e1?.shadowPass(!1)}T.render(d1,K)}function f(){if(K1&&D2&&D()&&!J2)Y2=performance.now(),J2=requestAnimationFrame(_2)}let g=0,r=null,D1=null,z1=0,Q1=0,$1=[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")],P1=new Uint8Array(4096),R1=new Map,f1=0;function m1(){let K=T.getContext();if(!K||T.getRenderTarget()||r||typeof K.fenceSync!=="function"||K.isContextLost())return;if(Q3()){if(!f1)f1=setTimeout(function c1(){if(f1=Q3()?setTimeout(c1,1000):0,!f1)f()},1000);return}if(D1!==K)D1=K,R1.clear();let j=I.getBoundingClientRect(),a=T.getPixelRatio(),T1=[];try{for(let c1 of $1){let b1=c1.getBoundingClientRect();if(!b1.width||b1.bottom<j.top||b1.top>j.bottom||b1.right<j.left||b1.left>j.right)continue;let h2=Math.min(32,Math.max(1,Math.round(b1.width*a))),p2=Math.min(32,Math.max(1,Math.round(b1.height*a))),w2=Math.round((b1.left-j.left+b1.width/2)*a-h2/2),g2=Math.round((j.bottom-b1.bottom+b1.height/2)*a-p2/2),S2=R1.get(c1);if(!S2)S2=K.createBuffer(),R1.set(c1,S2),K.bindBuffer(K.PIXEL_PACK_BUFFER,S2),K.bufferData(K.PIXEL_PACK_BUFFER,P1.byteLength,K.STREAM_READ);else K.bindBuffer(K.PIXEL_PACK_BUFFER,S2);K.readPixels(Math.max(0,w2),Math.max(0,g2),h2,p2,K.RGBA,K.UNSIGNED_BYTE,0),T1.push({surface:c1,buffer:S2,w:h2,h:p2})}}catch{return}finally{K.bindBuffer(K.PIXEL_PACK_BUFFER,null)}if(!T1.length)return;let g1=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);K.flush(),r={gl:K,sync:g1,jobs:T1,at:performance.now()},setTimeout(C1,40)}function C1(){let{gl:K,sync:j,jobs:a,at:T1}=r,g1=performance.now();if(K.isContextLost()||K!==T.getContext()){r=null;return}if(K.getSyncParameter(j,K.SYNC_STATUS)!==K.SIGNALED){if(g1-T1>V5)z1=g1+8000,V0(8000);setTimeout(C1,100);return}if((g1<z1||Q3())&&g1-Q1<500){setTimeout(C1,250);return}K.deleteSync(j),r=null;let c1=performance.now();try{for(let{surface:b1,buffer:h2,w:p2,h:w2}of a){K.bindBuffer(K.PIXEL_PACK_BUFFER,h2),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,P1,0,p2*w2*4);let g2=0,S2=0,D8=0;for(let v8=0;v8<p2*w2*4;v8+=16){let N8=(P1[v8]*0.299+P1[v8+1]*0.587+P1[v8+2]*0.114)/255;g2+=N8,S2+=N8*N8,D8++}let X8=g2/D8,B8=Math.sqrt(Math.max(0,S2/D8-X8*X8)),q8=X8<0.64&&(X8>0.1||B8>0.06);if(window.__orbit)(window.__orbit.chrome??={})[b1.className.split(" ")[0]]={mean:+X8.toFixed(3),sd:+B8.toFixed(3),dense:q8};if(b1.dataset.backdrop==="dense"!==q8)if(q8)b1.dataset.backdrop="dense";else delete b1.dataset.backdrop}}catch{}finally{K.bindBuffer(K.PIXEL_PACK_BUFFER,null)}if(performance.now()-c1>50)z1=performance.now()+8000,V0(8000)}function X1(){W1.invalidate(),f()}X1.damage=(K)=>{W1.damage(K),f()};function _2(){if(J2)U5(performance.now()-Y2);if(J2=0,!D())return;if(!G.canDraw(T.getContext()))return;let K=b.thematic,j=l2(),a=K1&&!v1&&Q8.tier!=="low"&&K.envPhysical.value&&K.water.value&&K.envIce.value<0.5&&I2()<850&&L1.eligible(U1)?1-O2.MathUtils.smoothstep(I2(),600,850):0,T1=W1.capture(U1,(w2)=>{I1.set("waterMask",!0),S1.envHeightMask.value=1;try{k(w2)}finally{I1.set("waterMask",!1),S1.envHeightMask.value=0}},1,j.msaa,a>0?L1.reach(U1):0),g1=performance.now();if(Q1=g1,L1.present(U1,T1,a),O1.center=x.target,K2.render(U1,Q,I2(),M1,O1),!X2&&g1-g>280)g=g1,m1();if(!I.dataset.ready)I.dataset.ready="true",H.textContent="",X?.(!0),L5();if(O1.coordinates){let{x:w2,z:g2}=x.target,[S2,D8,X8,B8]=z.info.bounds,q8=w2>=S2&&w2<=X8&&g2>=D8&&g2<=B8;Y("ground-readout").textContent=(116.304+w2/85403.82).toFixed(5)+"° E　"+(39.992-g2/111034.48).toFixed(5)+"° N"+(q8?"　地形约 "+(I1.height(w2,g2)+I1.info.datum).toFixed(1)+" m":"")}let c1=B(x.getAzimuthalAngle()),b1=90-B(x.getPolarAngle()),h2=B(Math.atan2(Math.sin(N(c1)),Math.sin(N(b1))*Math.cos(N(c1))));Y("north").style.transform="rotate("+h2+"deg)";{let w2=Y("angle"),g2=Math.round(b1)+"°";if(w2.value!==g2)w2.value=g2,w2.setAttribute("aria-label","俯角 "+g2),w2.title="俯角 "+g2+"（视线与地面的夹角）"}let p2=P?"":(0.12+0.88*O2.MathUtils.smoothstep(I2(),220,1500)).toFixed(2);if(W&&W.style.opacity!==p2)W.style.opacity=p2;I.dataset.azimuth=c1.toFixed(2),I.dataset.pitch=b1.toFixed(2),I.dataset.span=I2().toFixed(2)}let X2=!1,P2;function n1(){if(!K1||!D2||!D()||Q2)return;Q2=setTimeout(()=>{if(Q2=0,!D())return;U1.updateMatrixWorld();let K=I2()/Math.max(1,V.clientHeight),j=(V.clientWidth+V.clientHeight)*K;for(let a of[b,z])a.detail(K,x.target,j);a1?.detail(K),j1?.update(U1,V,I2(),M1),e1?.update(U1,V,I2(),M1),V2?.update(U1,V,I2()),_1.update(x.target,I2(),{azimuth:x.getAzimuthalAngle(),pitch:Math.PI/2-x.getPolarAngle(),aspect:U1.right/U1.top}),q2?.update(x.target,I2())},X2?150:85)}function A2(){if(!D())return;let K=new URLSearchParams;if(p1.write(K),M1)K.set("place",M1);if(Q8.source==="override")K.set("quality",Q8.tier);K.set("at",[x.target.x,x.target.y,x.target.z].map((a)=>a.toFixed(1)).join(",")),K.set("orbit",[B(x.getAzimuthalAngle()),90-B(x.getPolarAngle()),I2()].map((a)=>a.toFixed(1)).join(",")),history.replaceState(null,"","#"+K),J?.();let j=Y("pixel-link");if(j.setAttribute("data-camera-link",""),j.href="index.html?pixel=1#"+K,Y("atlas-link").href="pixel.html#"+K,P)$.querySelector("nav [data-resume=orbit]").href="index.html#"+K}function B2(){if(W2)W2=null,_1.cut(null)}function z2(){if(W2&&(M1!==W2.id||I2()>320||Math.hypot(x.target.x-W2.tx,x.target.z-W2.tz)>45))B2();Y5(U1,x,z.info.bounds),f(),n1(),clearTimeout(Y1),Y1=setTimeout(A2,220)}x.addEventListener("change",z2);function s1(K,j,a,T1,g1=20){x.maxPolarAngle=N(90-g1);let c1=N(P?45:j),b1=N(P?30:Z(a,g1,65)),h2=3600;x.target.copy(K),U1.position.set(K.x+h2*Math.sin(c1)*Math.cos(b1),K.y+h2*Math.sin(b1),K.z+h2*Math.cos(c1)*Math.cos(b1)),U1.zoom=Z(200/T1,x.minZoom,x.maxZoom),U1.updateProjectionMatrix(),x.update(),z2()}let n2=new O2.Vector2;function x2(){if(!D())return;let{clientWidth:K,clientHeight:j}=V,a=K/j;U1.left=-100*a,U1.right=100*a,U1.top=100,U1.bottom=-100,x.minZoom=200/Math.max(5700,6000/a),x.maxZoom=50;let T1=l2(),g1=P?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,T1.maxDpr,Math.sqrt(T1.pixelBudget/(K*j)));I.style.imageRendering=P?"pixelated":"auto";let c1=T.getSize(n2);if(T.getPixelRatio()!==g1||c1.x!==K||c1.y!==j)T.setPixelRatio(g1),T.setSize(K,j,!1);W1.invalidate(),U1.updateProjectionMatrix(),z2()}x.addEventListener("start",()=>{if(clearTimeout(P2),X2)return;X2=!0,$.classList.add("manipulating"),V2?.motion(!0),p1.motion(!0)}),x.addEventListener("end",()=>{clearTimeout(P2),P2=setTimeout(()=>{if(X2=!1,$.classList.remove("manipulating"),V2?.motion(!1),p1.motion(!1),!D())return;n1(),f()},360)});let $8=null,H8=null,L2=null,r2=()=>{return $8??=[...b.info.trees,...z.info.trees,...d.extraTrees||[],...d.streetTrees||[],...d.avenueTrees||[]].map(([,K,j,a])=>{let T1=I1.height(K,j);return[K,j,T1+8.3*a,T1+2.6*a,3.4*a]}),H8??=$3.flatMap((K)=>K.replaces.map((j)=>h1.get(j)).filter(Boolean).map((j)=>({id:j.id,bounds:j.bounds}))),{boxes:H8,trees:$8}},e=null,F1=null;function F2(K){if(e)return e[K]||null;F1??=y2("data/building-fronts.json").then((j)=>{if(e=j,L2&&M1===L2.id&&L2.view?.equals(U1.position)&&U1.zoom===L2.zoom)T2(L2.id)},()=>{e={}});return}function E2(K,j,a){if(!j||Q.clientWidth>=Q.clientHeight)return{};if(K)return K.roof?{roof:K.roof,over:0,...K.near?{least:K.near}:{}}:{};return a<=f0+1?{roof:0.25,over:0.2}:{}}function T2(K){if(K==="thu/avenue"){x1("avenue");return}let j=O.get(K),a=j?.bounds?j.members.map((N8)=>h1.get(N8)).filter(Boolean):null,T1=h1.get(K)||(a?{bounds:j.bounds}:null);if(!j)return;p(K),L2=null,B2();let g1=$3.find((N8)=>N8.place===K&&N8.at),c1,b1;if(T1)b1=T1.bounds,c1=a?new O2.Vector3((b1[0]+b1[3])/2,b1[1],(b1[2]+b1[5])/2):new O2.Vector3(...T1.origin);else if(g1){let[N8,u8]=g1.at,i8=I1.height(N8,u8),R8=g1.radius;c1=new O2.Vector3(N8,i8+1,u8),b1=[N8-R8*0.7,i8,u8-R8*0.7,N8+R8*0.7,i8+Math.max(3,Math.min(10,R8*0.6)),u8+R8*0.7]}else c1=K2.anchor(j),b1=[c1.x-3,c1.y-0.5,c1.z-3,c1.x+3,c1.y+3,c1.z+3];let h2=Math.max(0.95,Q.clientWidth/Q.clientHeight),p2=Math.hypot(b1[3]-b1[0],b1[5]-b1[2]),w2=b1[4]-b1[1],g2=Math.max(22,1.24*p2/h2,1.2*(p2*0.48+w2*0.85));if(!T1&&!g1)g2=K==="relation/21716245"?320:135;let S2=R0(K)||(a?.length?R0(a[0].id):null);if(S2?.phone&&Q.clientWidth<Q.clientHeight)S2={...S2,...S2.phone};let D8=!S2&&T1&&!a?F2(K):null,X8=S2?S2.azimuth:D8?D8[2]:T1||g1?0:B(x.getAzimuthalAngle()),B8=S2?S2.tilt:T1||g1?f0:Math.min(45,90-B(x.getPolarAngle())),q8=S2?.look||S2?.front||(D8?D8.slice(0,2):null);if(S2)g2=Math.max(g2,30);if(S2?.extent)g2=S2.extent;let v8=c1;if((T1||g1)&&!P){let N8=[j1?.surfaces(),e1?.surfaces()].filter(Boolean);L2=N8.length<2||D8===void 0?{id:K}:null;let u8=v7({meshes:N8,...r2()},(b1[0]+b1[3])/2,(b1[2]+b1[5])/2,Math.min(260,Math.max(90,g2*1.6)),new Set([K,...(a||[]).map((s8)=>s8.id)])),i8=!!(S2||D8);if(!i8&&T1)X8=(b1[3]-b1[0]>=b1[5]-b1[2]?[0,180]:[-90,90]).map((d8)=>[d8,T3(u8,b1,d8,B8,!1)+(d8===0||d8===-90?0:0.04)]).sort((d8,D3)=>d8[1]-D3[1])[0][0];let R8=S2?.tilt<t3,t8=R8?{azimuth:X8,pitch:Math.max(x0,B8)}:x7(u8,b1,X8,Z(B8,t3,a3),{turn:!0,maxPitch:a3,turnLimit:S2?30:i8?45:90,trees:!i8,entrance:q8});if(Math.abs(t8.azimuth-X8)>20)q8=null;X8=t8.azimuth,B8=t8.pitch;let x8=y(),I8=f7(b1,X8,B8,{entrance:q8,aspect:Q.clientWidth/Q.clientHeight,free:x8.free,shift:(x8.bottom-x8.top)/2/x8.height,extent:S2?.extent||0,least:S2?30:22,low:S2?.low,wall:S2?.wall,...E2(S2,T1&&!a,B8)});if(window.__orbit)window.__orbit.focus={id:K,azimuth:X8,pitch:B8,...I8};g2=I8.extent,v8=new O2.Vector3(...I8.target);let G3=S2?.look?S2.front:I8.entrance;O1.focusPin=S2?.front?{id:K,pt:new O2.Vector3(G3[0],b1[4]+1.3,G3[1])}:null;let S3=T3(u8,b1,X8,B8,!0,I8.entrance);if(R8||S3-T3(u8,b1,X8,B8,!1,I8.entrance)>0.05){let s8=N(X8);W2={id:K,x:I8.entrance[0],z:I8.entrance[1],dx:Math.sin(s8),dz:Math.cos(s8),r:R8?Z(0.45*I8.extent*Q.clientWidth/Q.clientHeight,4,40):Z(0.3*I8.width,4,14),tx:I8.target[0],tz:I8.target[2],...R8?{back:6}:{},length:Z((R8?20:16)/Math.tan(N(B8)),25,R8?80:60)},_1.cut(W2)}}if(s1(v8,X8,B8,g2,Math.min(t3,B8)),L2)L2.view=U1.position.clone(),L2.zoom=U1.zoom}let k2=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],b2=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],a2=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],C=()=>Q.clientWidth<Q.clientHeight||Q.clientHeight<600;function y(){let K=Q.getBoundingClientRect(),j=0,a=0;for(let T1 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let g1=T1.getBoundingClientRect();if(!g1.height||g1.bottom<K.top||g1.top>K.bottom)continue;if((g1.top+g1.bottom)/2-K.top<K.height/2){if(!T1.matches(".location")||C()&&g1.width>0.35*K.width)j=Math.max(j,g1.bottom-K.top)}else a=Math.max(a,K.bottom-g1.top)}if(!M.hidden){let T1=M.getBoundingClientRect(),g1=parseFloat(getComputedStyle(M).translate.split(" ")[1])||0;if(T1.height&&T1.width>0.5*K.width)a=Math.max(a,K.bottom-(T1.top-g1)+10)}return{height:K.height,top:j,bottom:a,free:Z((K.height-j-a)/K.height,0.45,1)}}function o(K,{pitch:j,from:a,to:T1,prefer:g1,side:c1,cost:b1,depth:h2=1.06}){let p2=Q.clientWidth/Q.clientHeight,w2=N(j),g2=null,{height:S2,top:D8,bottom:X8,free:B8}=y();for(let t8=a;t8<=T1;t8+=5){let x8=N(t8),I8=[Math.sin(x8)*Math.cos(w2),Math.sin(w2),Math.cos(x8)*Math.cos(w2)],G3=[Math.cos(x8),-Math.sin(x8)],S3=[I8[1]*-Math.sin(x8),I8[2]*Math.cos(x8)-I8[0]*-Math.sin(x8),-I8[1]*Math.cos(x8)],s8=1/0,d8=-1/0,D3=1/0,x3=-1/0;for(let[o0,n0]of K){let i0=o0*G3[0]+n0*G3[1],s0=o0*S3[0]+n0*S3[2];s8=Math.min(s8,i0),d8=Math.max(d8,i0),D3=Math.min(D3,s0),x3=Math.max(x3,s0)}let d0=Math.max((x3-D3)*h2/B8,(d8-s8)*c1/p2),l0=d0*(1+b1*Math.abs(t8-g1));if(!g2||l0<g2.cost)g2={a:t8,cost:l0,extent:d0,cx:(s8+d8)/2,cy:(D3+x3)/2,xs:G3,up:S3}}let{xs:q8,up:v8,cx:N8}=g2,u8=g2.cy+(D8-X8)/2/S2*g2.extent,i8=q8[0]*v8[2]-q8[1]*v8[0],R8=new O2.Vector3((N8*v8[2]-q8[1]*u8)/i8,0,(q8[0]*u8-N8*v8[0])/i8);s1(R8,g2.a,j,g2.extent)}function Z1(){if(p(""),C()){o([...b2,...a2],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let K=Q.clientWidth/Q.clientHeight;o(k2,{pitch:59,from:-40,to:50,prefer:10,side:K<1?1.1:1.04,cost:K<1?0.001:0.003})}function u1(){let K=new URLSearchParams(location.hash.slice(1)),j=k1[K.get("place")]||K.get("place"),a=m7(location.hash);if(a)J0(a,"override"),Q8.source="override";if(K.get("detail")==="lean"||K.get("detail")==="full")p7(K.get("detail")==="lean");p1.restore(K);let T1=K.get("at")?.split(",").map(Number),g1=K.get("orbit")?.split(",").map(Number);if(T1?.length===3&&g1?.length===3&&[...T1,...g1].every(Number.isFinite)&&g1[2]>0){p(O.has(j)?j:""),s1(new O2.Vector3(Z(T1[0],z.info.bounds[0],z.info.bounds[2]),Z(T1[1],-10,100),Z(T1[2],z.info.bounds[1],z.info.bounds[3])),g1[0],g1[1],g1[2],Z(g1[1],x0,20));return}if(K.get("view")==="avenue"){x1("avenue");return}if(K.get("view")==="thu"){x1("thu");return}if(K.get("view")==="pku"){x1("pku");return}if(K.get("view")==="all"){Z1();return}if(O.has(j)){T2(j);return}Z1()}function x1(K){if(p(""),K==="all"){Z1();return}if(K==="avenue"){s1(new O2.Vector3(575,0,-950),0,64,Math.max(3470,850*Q.clientHeight/Q.clientWidth));return}if(C()){let j=Q.clientWidth<Q.clientHeight;if(K==="thu")o(a2,{pitch:55,from:-25,to:25,prefer:10,side:j?0.92:1.06,cost:0.002});else o(b2,{pitch:j?60:55,from:-10,to:40,prefer:20,side:j?0.8:1.1,cost:0.002});return}if(K==="thu")s1(new O2.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*Q.clientHeight/Q.clientWidth));else s1(new O2.Vector3(-130,0,0),38,53,Math.max(1680,2540*Q.clientHeight/Q.clientWidth))}Y("campus-view").onchange=(K)=>{x1(K.target.value),K.target.value=""},b.onChange(X1),z.onChange(X1),d1.add(b.mesh,z.mesh);let o1=0;function N2(){if(o1++,U?.(o1===2?96:85,o1===2?"正在绘制首帧":"正在组装校园建筑"),o1===2){if(p1.invalidate(),K1=!0,L2&&M1===L2.id&&L2.view?.equals(U1.position)&&U1.zoom===L2.zoom)T2(L2.id)}n1(),X1()}if(j1=v0(E1,i,X1,N2,S,b.thematic,"art/3d/",D,(K)=>O.get(K)?.name),e1=v0(E1,t,X1,N2,S,z.thematic,"art/tsinghua/",D,(K)=>O.get(K)?.name),V2=q7(E1,[{campus:"pku",models:V1.models,architecture:j1},{campus:"thu",models:h.models,architecture:e1}],I1.height,X1,()=>p1.recast()),q2=h7(d1,[{campus:"pku",architecture:j1},{campus:"thu",architecture:e1}],I1.height,X1),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:j1,thuArchitecture:e1,landmarks:V2,streetLife:q2,scene:d1,camera:U1,terrain:I1.height,catalogs:[V1,h]};a1=Z7(d1,b,X1,I1.height,J1,z.thematic);let r1=R5();$2=S5(d1,z,r1,X1),k5(a1.roads,I1.height,z.info.bounds,z,z5(),X1);let R2=g5(d1,I1.height,w5(),X1),o2=x5(d1,I1.height,v5(),X1),c2=b5(a1.roads,I1.height,z,f5(),X1);if(window.__iso)Object.assign(window.__iso,{cityBlocks:R2,cityTrees:o2,cityPaths:c2});Promise.allSettled([J1.heavy,r1,_1.loaded]).then(A5);let f2,w8=new Promise((K)=>{f2=K});Promise.all([y3,w8]).then(()=>{let K=[j1,e1].filter((j)=>j.inView(U1)).map((j)=>j.requestAppearance());return Promise.allSettled(K)}).then(E5),U?.(74,"正在组装校园建筑");{let K=new O2.WebGLRenderTarget(1,1);T.setRenderTarget(K),T.compileAsync(d1,U1).catch(()=>{}).finally(()=>K.dispose()),T.setRenderTarget(null)}let i2=Y("zone-legend"),t2=Y("zone-list"),T8=[[b,a1.data.districts],[z,z.info.districts]].flatMap(([K,j])=>j.map((a,T1)=>{let g1=[1,3,5].map((b1)=>parseInt(a.color.slice(b1,b1+2),16)/255);K.thematic.zoneColors.value[T1].set(...g1);let c1=document.createElement("button");return c1.type="button",c1.textContent=a.name,c1.style.setProperty("--zone",a.color),t2.append(c1),c1.setAttribute("aria-pressed","false"),c1.onclick=()=>{t2.querySelectorAll("button").forEach((S2)=>S2.setAttribute("aria-pressed",String(S2===c1))),b.set("activeZone",-1),z.set("activeZone",-1),K.set("activeZone",T1+1),p("");let[b1,h2,p2,w2]=a.bounds,g2=new O2.Vector3((b1+p2)/2,I1.height(...a.center),(h2+w2)/2);s1(g2,0,64,Math.max((p2-b1)*Q.clientHeight/Q.clientWidth,w2-h2)*1.28+35)},{name:a.name,pt:new O2.Vector3(a.center[0],I1.height(...a.center)+2,a.center[1])}}));function A8(){I1.set("activeZone",0),t2.querySelectorAll("button").forEach((K)=>K.setAttribute("aria-pressed","false")),Z1()}Y("drive-arrows").onchange=(K)=>{a1.guide.visible=K.target.checked,$2.guide.visible=K.target.checked,X1()},Y("zone-all").onclick=A8,Y("districts").onchange=(K)=>{let j=K.target.checked;if(i2.hidden=!j,I1.set("districtView",j),O1.zones=j?T8:null,j)A8();c8(),X1()};let N3=new O2.BufferGeometry,X3=[];for(let[K,j]of v.points)X3.push(K,I1.height(K,j)+0.15,j);N3.setAttribute("position",new O2.Float32BufferAttribute(X3,3));let n8=new O2.Points(N3,new O2.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));n8.visible=!1,n8.renderOrder=3,d1.add(n8),new ResizeObserver(()=>{F(),x2()}).observe(Q),G8(()=>{x2(),n1(),X1()});function i1(K,j=0){s1(x.target.clone(),B(x.getAzimuthalAngle())+K,90-B(x.getPolarAngle())+j,I2(),90-B(x.maxPolarAngle))}function u2(K){U1.zoom=Z(U1.zoom*K,x.minZoom,x.maxZoom),U1.updateProjectionMatrix(),x.update(),z2()}_.onchange=()=>{let K=_.value;if(Y("find-place").value)Y("find-place").value="",U3();K?T2(K):Z1()},Y("fit").onclick=Z1,Y("north").onclick=()=>i1(-B(x.getAzimuthalAngle())),Y("plus").onclick=()=>u2(1.35),Y("minus").onclick=()=>u2(0.7407407407407407),Y("turn-left").onclick=()=>i1(-45),Y("turn-right").onclick=()=>i1(45);let V8=Y("map-layers"),y8=Y("layers-button"),Y8;function g8(K){if(p3(V8,y8,K),!K)return;let j=O.get(M1),a=Y("place-evidence");if(a.replaceChildren(),!j?.source)return;Y8??=fetch("data/appearance-references.json").then((T1)=>{if(!T1.ok)throw Error(T1.status);return T1.json()}).catch(()=>{return Y8=null,{}}),Y8.then((T1)=>{let g1=T1[j.id];if(!g1||M1!==j.id||V8.hidden||!a.isConnected)return;let c1=document.createElement("p");if(c1.textContent=g1.note+" ",g1.url){let b1=document.createElement("a");b1.href=g1.url,b1.target="_blank",b1.rel="noreferrer",b1.textContent="复核资料",c1.append(b1)}a.querySelector("[data-appearance]")?.remove(),c1.dataset.appearance="",a.append(c1)}),a.append(document.createTextNode(j.name+(j.heightNote?" · "+j.heightNote:"")+"。"+(j.formNote||"")+" "));for(let[T1,g1]of[[j.source,"位置来源"],[j.guide,j.heightNote?"标高依据":"校方导览"],[j.formSource,"立面资料"]]){if(!T1||!/^https?:/.test(T1))continue;let c1=document.createElement("a");c1.href=T1,c1.target="_blank",c1.rel="noreferrer",c1.textContent=g1,a.append(c1," ")}}y8.onclick=()=>g8(y8.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(K)=>{if(!V8.hidden&&!V8.contains(K.target)&&!y8.contains(K.target)&&!(h3()&&K.target.closest("#orbit-canvas,#pins"))&&!K.target.closest(".zoom,.orientation"))g8(!1)}),y8.addEventListener("keydown",(K)=>{if(K.key==="Escape")g8(!1)}),V8.addEventListener("keydown",(K)=>{if(K.key==="Escape")g8(!1),y8.focus()});function c8(){let K=Number(Y("basemap").value),j=K===0,a=j&&!O1.contours;Y("terrain-note").hidden=!O1.contours,O1.flat=!a,p1.physical(a&&!Y("districts").checked&&!V8.querySelector("[data-layer=canopyHeights]").checked&&!V8.querySelector("[data-layer=compareWater]").checked),I1.set("baseline",K),E1.visible=a;let T1=V8.querySelector("[data-layer=roads]").checked;if(a1.roads.visible=j&&T1,$2.roads.visible=a&&T1,a1.sports.visible=j,$2.sports.visible=a,_1.group.visible=a&&Y("trees").checked,Y("trees").disabled=!a,Y("outline-control").hidden=j,Y("baseline-credit").hidden=j,Y("raster-credit").hidden=j,Y("raster-credit").textContent=K===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",K===3)Y("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(K===1)Y("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(K===2)Y("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";X1()}Y("source-photo").addEventListener("click",()=>{let{x:K,z:j}=x.target,a=Math.max(55,Math.min(650,I2()*0.54)),T1=[116.304+(K-a)/85403.82,39.992-(j+a)/111034.48,116.304+(K+a)/85403.82,39.992-(j-a)/111034.48],g1=new URLSearchParams({bbox:T1.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});Y("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+g1}),Y("imagery-link").addEventListener("click",()=>{let{x:K,z:j}=x.target,a=new URL("https://www.arcgis.com/apps/mapviewer/index.html");a.search=new URLSearchParams({basemap:"satellite",center:[116.304+K/85403.82,39.992-j/111034.48].map((T1)=>T1.toFixed(6)).join(","),level:"18"}),Y("imagery-link").href=a.href}),Y("basemap").onchange=c8,Y("outlines").onchange=(K)=>{I1.set("outlines",K.target.checked),X1()},Y("trees").onchange=c8,Y("name-density").onchange=(K)=>{O1.density=K.target.value,X1()},Y("history-trees").onchange=(K)=>{n8.visible=K.target.checked,Y("history-legend").hidden=!n8.visible,X1()},Y("coordinates").onchange=(K)=>{O1.coordinates=K.target.checked,Y("ground-readout").hidden=!K.target.checked,Y("map-centre").hidden=!K.target.checked,X1()},Y("laser-points").onchange=(K)=>{O1.laser=K.target.checked,X1()};for(let K of V8.querySelectorAll("[data-layer]"))K.onchange=()=>{let j=K.dataset.layer;if(I1.set(j,K.checked),j==="roads")a1.roads.visible=K.checked&&Number(Y("basemap").value)===0,$2.roads.visible=a1.roads.visible&&!O1.contours;if(j==="contours")O1.contours=K.checked,Y("height-legend").hidden=!K.checked,c8();if(j==="canopyHeights"||j==="compareWater")c8();if(j==="canopyHeights")Y("canopy-legend").hidden=!K.checked;if(j==="compareWater")Y("water-legend").hidden=!K.checked;X1()};Y("contour-step").onchange=(K)=>{O1.interval=Number(K.target.value),I1.set("interval",O1.interval),V8.querySelector("[data-layer=contours]").checked=!0,I1.set("contours",!0),O1.contours=!0,Y("height-legend").hidden=!1,c8(),X1()};let W8=Y("find-place"),R3=[..._.options].filter((K)=>K.value),y0=new Map(R3.map((K)=>[K.value,K])),r7=(K)=>!!$3.find((j)=>j.place===K||j.replaces.includes(K)||j.clip?.model===K)||!!O.get(K)?.members?.some((j)=>$3.some((a)=>a.replaces.includes(j))),a7=i7(R3.map((K)=>O.get(K.value)||{id:K.value,name:K.textContent}),{landmark:r7,featured:(K)=>Z2.has(K.id)||!!K.major,locate:(K)=>{let j=h1.get(K.id),a=j?j.origin:K2.anchor(K);return j?[a[0],a[2]]:[a.x,a.z]}}),t7=(K,j,a)=>{let T1=!1;for(let g1=0,c1=K.length-1;g1<K.length;c1=g1++){let[b1,h2]=K[g1],[p2,w2]=K[c1];if(h2>a!==w2>a&&j<(p2-b1)*(a-h2)/(w2-h2)+b1)T1=!T1}return T1},e7=()=>{let{x:K,z:j}=x.target;return{campus:t7(a2,K,j)?"thu":"pku",at:[K,j]}},u0={thu:"清华",pku:"北大"},M3=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),K8=Y("place-matches"),Z0=new Map(R3.map((K)=>[K,K.parentElement])),v3=!1;function h0(K){if(!K)return;if(W8.value="",K8.hidden=!0,U3(),T2(K.value),W8.blur(),K8.contains(document.activeElement))Q.focus({preventScroll:!0})}function U3(){let K=W8.value.trim().toLowerCase(),j=e7(),a=K?a7(K,j).map((g1)=>y0.get(g1.id)):R3,T1=K?[]:l().map((g1)=>y0.get(g1)).filter(Boolean);if(!K8.hidden)K8.hidden=!K&&!T1.length;if((K||T1.length)&&document.activeElement===W8){K8.replaceChildren();let g1=new Map;if(!K)g1.set("最近",T1);for(let c1 of K?a.slice(0,8):[]){let b1=O.get(c1.value)?.campus==="thu"?"thu":"pku",h2=Z0.get(c1).label,p2=b1===j.campus||h2.includes(u0[b1])?h2:h2+" · "+u0[b1];if(!g1.has(p2))g1.set(p2,[]);g1.get(p2).push(c1)}for(let[c1,b1]of g1){let h2=document.createElement("div");h2.className="match-section",h2.setAttribute("role","presentation"),h2.textContent=c1,K8.append(h2);for(let p2 of b1){let w2=document.createElement("button");w2.type="button",w2.title=p2.textContent,w2.setAttribute("aria-label",p2.textContent+"，"+c1);let g2=document.createElement("i"),S2=document.createElement("span"),D8=document.createElement("b");g2.className="match-glyph",g2.setAttribute("aria-hidden","true"),g2.innerHTML=K5(p2.textContent,Z0.get(p2).label),D8.textContent=p2.textContent,S2.append(D8),w2.append(g2,S2),w2.onclick=()=>h0(p2),K8.append(w2)}}if(K&&!a.length){let c1=document.createElement("p");c1.textContent="没有匹配的地点",K8.append(c1)}if(!M3.matches){let c1=W8.closest(".location");K8.style.top=c1.offsetTop+c1.offsetHeight+8+"px",K8.style.left=c1.offsetLeft+"px",K8.style.width=Math.max(c1.offsetWidth,340)+"px"}K8.hidden=!1}if(!M3.matches||v3){if(K||v3){for(let g1 of G2.values())g1.replaceChildren();for(let g1 of M3.matches?R3:a)Z0.get(g1).append(g1)}v3=!!K&&!M3.matches,_.options[0].textContent=K&&!a.length?"没有匹配的地点":"浏览校园",_.value=v3?"":M1}return a[0]}function p0(){if(M3.matches&&document.activeElement===W8)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",p0),W8.onfocus=()=>{p0(),U3()},W8.oninput=U3,W8.onkeydown=(K)=>{if(K.isComposing)return;if(K.key==="Enter")h0(U3()),K.preventDefault();if(K.key==="ArrowDown"&&!K8.hidden)K.preventDefault(),K8.querySelector("button")?.focus();if(K.key==="Escape")K8.hidden=!0,W8.blur()};let m0=(K)=>{if(!K8.contains(K.relatedTarget)&&K.relatedTarget!==W8)K8.hidden=!0};W8.addEventListener("focusout",m0),K8.addEventListener("focusout",m0),K8.onkeydown=(K)=>{if(K.key==="Escape"){W8.focus(),K8.hidden=!0;return}if(K.key==="ArrowDown"||K.key==="ArrowUp"){K.preventDefault();let j=[...K8.querySelectorAll("button")],a=j.indexOf(K.target);(K.key==="ArrowDown"?j[a+1]:j[a-1]||W8)?.focus()}},M3.addEventListener("change",()=>{K8.hidden=!0,U3()});let J3=null;I.addEventListener("pointerdown",(K)=>{J3=K.isPrimary&&K.button===0&&!K.shiftKey?[K.clientX,K.clientY]:null}),I.addEventListener("pointercancel",()=>J3=null),I.addEventListener("pointermove",(K)=>{if(J3&&Math.hypot(J3[0]-K.clientX,J3[1]-K.clientY)>4)J3=null});function c0(K,j){if(!K1||!E1.visible)return;let a=I.getBoundingClientRect();R.set((K-a.left)/a.width*2-1,1-(j-a.top)/a.height*2),E.setFromCamera(R,U1);let T1=[j1.pick(E),e1.pick(E),V2.pick(E)].filter(Boolean).sort((g1,c1)=>g1.distance-c1.distance)[0];if(T1)T2(T1.id)}I.addEventListener("pointerup",(K)=>{if(J3)c0(K.clientX,K.clientY);J3=null});let $6=e0(I,{read:()=>({x:x.target.x,z:x.target.z,heading:B(x.getAzimuthalAngle()),pitch:90-B(x.getPolarAngle()),span:I2()}),apply:(K)=>s1(new O2.Vector3(K.x,x.target.y,K.z),K.heading,K.pitch,K.span),limits:()=>({min:200/x.maxZoom,max:200/x.minZoom}),fixed:()=>P,start:()=>x.dispatchEvent({type:"start"}),end:()=>x.dispatchEvent({type:"end"}),pick:c0});return window.addEventListener("keydown",(K)=>{if(!D()||K.target.closest?.("select,input,a,button")||K.ctrlKey||K.metaKey)return;switch(K.key){case"ArrowLeft":i1(-10);break;case"ArrowRight":i1(10);break;case"ArrowUp":i1(0,5);break;case"ArrowDown":i1(0,-5);break;case"+":case"=":u2(1.25);break;case"-":u2(0.8);break;case"Home":Z1();break;default:return}K.preventDefault()}),I.addEventListener("webglcontextlost",(K)=>{K.preventDefault(),G.lose()}),I.addEventListener("webglcontextrestored",()=>G.restore()),{resume(K){let j=new URLSearchParams(location.search).get("pixel")==="1",a=j&&new URLSearchParams(location.search).get("panel")==="weather"&&(!D2||K);P=j,x.enableRotate=!P,$.classList.toggle("fixed-projection",P),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",P);for(let g1 of $.querySelectorAll("nav a"))if(g1.dataset.resume===(P?"pixel":"orbit"))g1.setAttribute("aria-current","page");else g1.removeAttribute("aria-current");if(P)y1(!1);else y1(Y("rotate-mode").getAttribute("aria-pressed")==="true");if(Y("north").disabled=P,P)document.title="云上校园 · 等距模式";if(p1.resume(),F(),x2(),!D2)s1(new O2.Vector3,40,34,320),D2=!0,K=!0;if(K)u1();if(f2(),a&&Y("env-panel").hidden)Y("env-button").click();A2(),n1(),X1()},suspend(){if($6.cancel(),p1.suspend(),W1.release(),L1.release(),clearTimeout(P2),X2=!1,$.classList.remove("manipulating"),V2?.motion(!1),p1.motion(!1),clearTimeout(Y1),clearTimeout(Q2),Q2=0,cancelAnimationFrame(J2),J2=0,g8(!1),Y("env-button").getAttribute("aria-expanded")==="true")Y("env-button").click()},flush:A2}}export{YJ as mountOrbit};
