import{a as t8,b as n0,c as q6,d as S6,e as j6,f as z6,g as k6}from"./app-mnbkwz3q.js";import{la as d3,ma as j8,na as y2,oa as R6}from"./app-hfxnr8w7.js";import{pa as Z0,qa as C5,ra as q3,sa as W3,ua as H3,va as K0}from"./app-3k7vrh9e.js";import{Ja as v3,Ka as _3,La as Y8,Ma as o2,Na as L6,Oa as s3,Pa as D8,Qa as C6,Ra as T6,Ta as x3}from"./app-kmnrtnd8.js";import{oc as Q1}from"./app-0339bg10.js";function u0($,J){let X=J.info.offsets[$.id]??J.height($.origin[0],$.origin[2]),[N,G,K,H,Q,B]=$.bounds;if((H-N)*(B-K)<30&&Q-G<8){let I=[0,0.5,1].flatMap((Z)=>[0,0.5,1].map((M)=>J.height(N+(H-N)*Z,K+(B-K)*M))),_=G+X-Math.max(...I);if(_>0.15)X-=_}return X}function h0($,J,X,N,G){let K=X.heading*Math.PI/180,H=X.span/G,Q=($-N/2)*H,B=(J-G/2)*H/Math.sin(X.pitch*Math.PI/180);return[Q*Math.cos(K)+B*Math.sin(K),B*Math.cos(K)-Q*Math.sin(K)]}function p0([$,J]){let X=J.x-$.x,N=J.y-$.y;return{x:($.x+J.x)/2,y:($.y+J.y)/2,distance:Math.max(1,Math.hypot(X,N)),angle:Math.atan2(N,X)}}function g6($,J,X){if(X)return"transform";let[N,G]=J.map((Q,B)=>({x:Q.x-$[B].x,y:Q.y-$[B].y})),K=Math.hypot(N.x+G.x,N.y+G.y)/2,H=Math.hypot(N.x-G.x,N.y-G.y)/2;if(K>=5&&K>H*1.4&&N.x*G.x+N.y*G.y>0)return"orbit";if(H>=5)return"transform";return null}function v6($,J,X,N,G,K,H,Q){let B={...$},I=J[0],_=X[0];if(X.length===2){if(I=p0(J),_=p0(X),N==="orbit")return B.heading-=(_.x-I.x)*0.3,B.pitch=Math.max(20,Math.min(65,$.pitch-(_.y-I.y)*0.22)),B;B.span=Math.min(Q.max,Math.max(Q.min,$.span*I.distance/_.distance));let V=_.angle-I.angle;if(!G)B.heading+=Math.atan2(Math.sin(V),Math.cos(V))*180/Math.PI}let Z=h0(I.x,I.y,$,K,H),M=h0(_.x,_.y,B,K,H);return B.x+=Z[0]-M[0],B.z+=Z[1]-M[1],B}function m0($,{read:J,apply:X,limits:N,fixed:G,start:K,end:H,pick:Q}){let B=new Map,I=[],_=[],Z=null,M=null,V=0,W=()=>Array.from(B.values());function E(){if(cancelAnimationFrame(V),V=0,!B.size||B.size>2)return;let S=W();if(S.every((P,c)=>P.x===I[c].x&&P.y===I[c].y))return;if(S.length===2){let P=g6(_,S,G());if(P)Z=P,_=S;if(!Z)return}if(S.length===1&&M)return;X(v6(J(),I,S,Z,G(),$.clientWidth,$.clientHeight,N())),I=S}function L(){I=W(),_=I,Z=null}function C(S){let P=$.getBoundingClientRect();return{x:S.clientX-P.left,y:S.clientY-P.top}}function O(S){if(S.pointerType!=="touch")return;S.stopImmediatePropagation(),E();let P=C(S);if(M=B.size===0?P:null,!B.size)K();B.set(S.pointerId,P),$.setPointerCapture(S.pointerId),L()}function A(S){if(!B.has(S.pointerId))return;S.stopImmediatePropagation();let P=C(S);if(M&&Math.hypot(M.x-P.x,M.y-P.y)>4)M=null;if(B.set(S.pointerId,P),!V)V=requestAnimationFrame(E)}function q(S){if(!B.has(S.pointerId))return;if(S.stopImmediatePropagation(),S.type==="pointerup")A(S);else M=null;if(E(),B.delete(S.pointerId),L(),!B.size){if(H(),M)Q(S.clientX,S.clientY)}M=null}function R(){cancelAnimationFrame(V),V=0,M=null;let S=[...B.keys()];B.clear(),L();for(let P of S)if($.hasPointerCapture(P))$.releasePointerCapture(P);if(S.length)H()}for(let[S,P]of Object.entries({pointerdown:O,pointermove:A,pointerup:q,pointercancel:q,lostpointercapture:q}))$.addEventListener(S,P,!0);return window.addEventListener("blur",R),{cancel:R}}import*as J8 from"three";var Y3=[-2700,-4200,4400,2400];import*as m2 from"three";var S1={envSun:{value:new m2.Vector3(0,1,0)},envBeam:{value:new m2.Vector3(1,1,1)},envSky:{value:new m2.Vector3(0.7,0.7,0.7)},envGround:{value:new m2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new m2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLandMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new m2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new m2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new m2.Vector4},envPhenology:{value:new m2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new m2.Vector3},envGlow:{value:new m2.Vector3},envFocus:{value:new m2.Vector3},envEye:{value:new m2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envShadowNear:{value:null},envNearMatrix:{value:new m2.Matrix4},envNearInfo:{value:new m2.Vector4(1,0,0,0)},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new m2.Matrix4},envTopInfo:{value:new m2.Vector4(640,200,0,0)},envHeightMask:{value:0}},f6=[0.085,0.16,0.33],b6=[0.05,0.06,0.07];function a3($,J){let X=Math.max($,-3),N=1/(Math.sin(X*Math.PI/180)+0.15*Math.pow(X+3.885,-1.253));return f6.map((G,K)=>Math.exp(-(G+b6[K]*(1+4*J))*N))}var c0=($,J,X)=>{return $=Math.min(1,Math.max(0,($-J)/(X-J))),$*$*(3-2*$)},t3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function e3({alt:$,cloud:J,rain:X,snow:N,haze:G,day:K,twilight:H,daylight:Q}){let B=(g,m)=>Math.exp(-(((K-g)/m)**2)),I=B(205,60),_=B(15,50)+B(365,50),Z=0.08+0.1*I-0.03*_+0.6*G+0.15*X,M=a3(60,Z),V=a3(Math.max($,-1),Z).map((g,m)=>(g/M[m])**0.6),W=a3(Math.max($,6),Z).map((g,m)=>(g/M[m])**0.6),E=t3(W),L=[1.42,0.88,0.47],C=1-c0($,-1,7),O=W.map((g,m)=>g/E*(1-C)+L[m]*C),A=c0($,-1,0.6),q=Math.max(t3(V),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),R=0.92+0.06*Q,S=O.map((g)=>R*g*q*A*(1-J*0.94)),P=J*H*(0.3+0.08*Q-0.07*X+0.06*N),c=(0.72-0.14*Q*(1-J))*(1-J)+J,k=[(0.46+0.1*H+0.3*Q)*c+P,(0.55+0.09*H+0.255*Q)*c+P*0.97,(0.69+0.03*H+0.22*Q)*c+P*0.9],u=t3(k),l=Math.min(1,Z*0.9+G*0.6);k=k.map((g,m)=>g*(1-l)+u*[1.03,1,0.96][m]*l);let f=k.map((g,m)=>g*[0.7,0.66,0.56][m]+S[m]*0.16*[1,0.96,0.88][m]);return{beam:S,sky:k,ground:f}}function d0($,J,X){let N=null,G=0,K=new m2.OrthographicCamera;K.layers.set(2);let H=new m2.Color(16777215);return{render(Q,B,I,_){if(G!==I)N?.dispose(),N=new m2.WebGLRenderTarget(I,I,{minFilter:m2.NearestFilter,magFilter:m2.NearestFilter,generateMipmaps:!1}),G=I;let Z=new m2.Box3().setFromPoints(B),M=Z.getCenter(new m2.Vector3);K.position.set(M.x,Z.max.y+10,M.z),K.up.set(0,0,-1),K.lookAt(M.x,Z.min.y,M.z),K.updateMatrixWorld();let V=Math.max(Z.max.x-Z.min.x,Z.max.z-Z.min.z);Object.assign(K,{left:-V/2,right:V/2,top:V/2,bottom:-V/2,near:1,far:Z.max.y-Z.min.y+20}),K.updateProjectionMatrix(),J.envTopMatrix.value.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),J.envTopInfo.value.set(V,K.far-K.near,0,0);let{background:W,overrideMaterial:E}=Q,L=$.getRenderTarget();Q.background=H,Q.overrideMaterial=X;let C=(O)=>{$.setRenderTarget(O),$.render(Q,K)};if(_)_(N,C);else C(N);$.setRenderTarget(L),Q.overrideMaterial=E,Q.background=W,J.envTop.value=N.texture},dispose(){N?.dispose(),J.envTop.value=null}}}var Z8=`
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
`;var y6=40;function l0($,J,X){let N=new J8.Scene,G=new J8.Camera,K=new J8.Frustum,H=new J8.Matrix4,Q=J.map(([A,q])=>new J8.Box3(new J8.Vector3(A,-12,q),new J8.Vector3(A+64,20,q+64))),B=matchMedia("(prefers-reduced-motion: reduce)"),I={...S1,frame:{value:null},crop:{value:new J8.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new J8.Matrix4},upUV:{value:new J8.Vector2},ceiling:{value:1},texel:{value:new J8.Vector2(1,1)}},_=new J8.Vector4,Z=new J8.ShaderMaterial({uniforms:I,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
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
      }`}),M=new J8.Mesh(new J8.PlaneGeometry(2,2),Z);M.frustumCulled=!1,N.add(M);let V,W;function E(){clearTimeout(V),cancelAnimationFrame(W)}function L(){if(document.hidden||!I.frame.value)return;if(I.seconds.value=performance.now()/1000,$.render(N,G),I.waves.value>0&&!B.matches)V=setTimeout(()=>{W=requestAnimationFrame(L)},40)}function C(A){return A.updateMatrixWorld(),K.setFromProjectionMatrix(H.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse)),Q.some((q)=>K.intersectsBox(q))}function O(){if(E(),!document.hidden)X()}return B.addEventListener("change",O),document.addEventListener("visibilitychange",O),{reach(A){return A.updateMatrixWorld(),_.set(0,1,0,0).applyMatrix4(A.matrixWorldInverse),2*y6*Math.abs(_.y)},eligible(A){return!B.matches&&!document.hidden&&C(A)},present(A,q,R){E(),I.frame.value=q.texture,I.crop.value.copy(q.crop),I.ceiling.value=q.ceiling??1;let S=q.texture.image;if(S?.width)I.texel.value.set(1/S.width,1/S.height);I.waves.value=R,I.toWorld.value.multiplyMatrices(A.matrixWorld,A.projectionMatrixInverse),_.set(0,1,0,0).applyMatrix4(A.matrixWorldInverse).applyMatrix4(A.projectionMatrix),I.upUV.value.set(_.x*0.5,_.y*0.5),L()},stop:E,release(){E(),I.frame.value=null}}}var g8=($)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+$+"</svg>",u6={gate:g8('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6a3 3 0 0 1 6 0v6"/><path d="M3 20h18"/>'),library:g8('<path d="M5 4.5h4.5a2.5 2.5 0 0 1 2.5 2.5v13a2 2 0 0 0-2-2H5z"/><path d="M19 4.5h-4.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h5z"/>'),water:g8('<path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),food:g8('<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.2 1.3-3.5 3.7-3.5 7v3H17"/>'),sport:g8('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/><path d="M6 6c3 2.5 3 9.5 0 12M18 6c-3 2.5-3 9.5 0 12"/>'),home:g8('<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'),monument:g8('<path d="M10 3h4l1 13H9z"/><path d="M7 16h10v4H7z"/><path d="M5 20h14"/>'),garden:g8('<path d="M12 21v-7"/><path d="M12 14c-4 0-6.5-2.8-6.5-6.5C9.5 7.5 12 10 12 14Z"/><path d="M12 14c4 0 6.5-2.8 6.5-6.5-4 0-6.5 2.5-6.5 6.5Z"/>'),hall:g8('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>'),station:g8('<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9.5 14h.01M14.5 14h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4"/>'),building:g8('<path d="M5 20.5V5.5l7-2v17M12 7.5l7 2v11"/><path d="M8 8h1M8 11h1M8 14h1M15 12h1M15 15h1"/><path d="M3 20.5h18"/>'),road:g8('<path d="M8 3.5 5 20.5M16 3.5l3 17"/><path d="M12 4v2.5M12 10.5v3M12 17.5v3"/>'),pin:g8('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>')},h6=[["station",/站|地铁|出口/],["road",/路$|街$|大道|道路|胡同/],["gate",/[东西南北]门|校门|门$/],["library",/图书馆|书馆|档案馆|书店/],["water",/湖|池|河|塘|泉|溪|水/],["food",/食堂|餐厅|饭|咖啡|面包|超市|小吃|美食/],["sport",/体育|运动|球场|操场|游泳|田径|健身|网球|篮球|足球/],["home",/宿舍|公寓|斋|学生.*楼|家属|住宅|楼群|园区|里$/],["monument",/像$|碑|塔|钟|亭|雕|石舫|华表|日晷/],["garden",/园$|花园|林|山|岛|草坪/],["hall",/讲堂|礼堂|剧院|博物馆|纪念馆|艺术馆|展览|音乐厅/],["building",/楼|馆|院|中心|所|厅|堂|室|部|系/]];function p6($="",J=""){for(let X of[$,J])for(let[N,G]of h6)if(G.test(X))return N;return"pin"}function o0($,J){return u6[p6($,J)]}function i0($,J,X){let[N,G,K,H]=n0.bounds,Q=360,B=J.getAzimuthalAngle(),I=J.getPolarAngle(),_=Math.sin(B),Z=Math.cos(B),M=Math.max(0.1,Math.cos(I)),V=Math.sin(I)/M,W=($.right-$.left)/($.top-$.bottom),E=W*Math.abs(Z)+Math.abs(_)/M,L=W*Math.abs(_)+Math.abs(Z)/M,C=Math.min((K-N-720)/E,(H-G-720)/L),O=Math.min(($.top-$.bottom)/$.zoom,C),A=J.target,q=(g,m,w)=>Math.max(m,Math.min(w,g));A.y=q(A.y,-10,100);let R=O*E/2,S=O*L/2,P=A.y*V*_,c=A.y*V*Z;A.x=q(A.x,Math.max(X[0],N+360+R+P),Math.min(X[2],K-360-R+P)),A.z=q(A.z,Math.max(X[1],G+360+S+c),Math.min(X[3],H-360-S+c));let k=O*0.65*V+500,u=Math.max(3600,k+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(u).add(A);let l=($.top-$.bottom)/O,f=u+k+400;if(Math.abs($.zoom-l)>0.0000000001||Math.abs($.far-f)>0.001)$.zoom=l,$.far=f,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as L8 from"three";function s0($){let J=new L8.OrthographicCamera,X=new L8.Matrix4,N=new L8.Matrix4,G=new L8.Vector2,K=new L8.Vector4,H={texture:null,crop:K,drawn:!1,ceiling:1},Q=new Map,B=null,I="",_=!1,Z=!1,M=[0,0,0,0],V=[],W=new L8.Vector3;function E(C,O){let A=1/0,q=1/0,R=-1/0,S=-1/0;for(let P of V)for(let c=0;c<8;c++){W.set(c&1?P.max.x:P.min.x,c&2?P.max.y:P.min.y,c&4?P.max.z:P.min.z).applyMatrix4(N);let k=(W.x+1)/2*C,u=(W.y+1)/2*O;A=Math.min(A,k),q=Math.min(q,u),R=Math.max(R,k),S=Math.max(S,u)}return A=Math.max(M[0],Math.floor(A)-2),q=Math.max(M[1],Math.floor(q)-2),R=Math.min(M[2],Math.ceil(R)+2),S=Math.min(M[3],Math.ceil(S)+2),R>A&&S>q?[A,q,R-A,S-q]:null}function L(C){X.copy(N).multiply(C.matrixWorld).multiply(C.projectionMatrixInverse);let O=X.elements;K.set(O[0],O[5],(1+O[12]-O[0])/2,(1+O[13]-O[5])/2)}return{get damageDraw(){return Boolean(H.damageDraw)},invalidate(){_=!1,V.length=0},damage(C){if(!_)return;for(let O of C)V.push(O.clone())},get scissored(){return M[2]-M[0]<(B?.width||0)||M[3]-M[1]<(B?.height||0)},release(){for(let C of Q.values())C.dispose();Q.clear(),B=null,I="",H.texture=null,_=!1},capture(C,O,A=1,q=4,R=0){if(C.updateMatrixWorld(),$.getDrawingBufferSize(G),A<1)G.set(Math.max(1,Math.round(G.x*A)),Math.max(1,Math.round(G.y*A)));q=Math.min(q,$.capabilities.maxSamples);let S=A+"/"+q;if(S!==I)I=S,_=!1,B=Q.get(I)||null;H.drawn=!1;let P=0.87,c=Math.ceil(G.y*(1/P-1)/2),k=R?Math.ceil(G.y*0.75):0,u=(C.top-C.bottom)/C.zoom/G.y,l=R?Math.min(c+k,Math.max(c,Math.ceil(R/u))):0,f=G.x+2*Math.ceil(G.x*(1/P-1)/2),g=G.y+2*c+k;if(!B){B=new L8.WebGLRenderTarget(f,g,{minFilter:L8.LinearFilter,magFilter:L8.LinearFilter,generateMipmaps:!1,samples:q}),Q.set(I,B);for(let[$1,I1]of Q)if(Q.size>2&&I1!==B)I1.dispose(),Q.delete($1)}else if(B.width!==f||B.height!==g)B.setSize(f,g),_=!1;if(_)L(C);if(_)K.z=Math.round(K.z*f)/f,K.w=Math.round(K.w*g)/g;let m=K.z*f,w=K.w*g,s=m+K.x*f,N1=Math.min(g,w+K.y*g+l),d=16,W1=!_||J.quaternion.angleTo(C.quaternion)>0.000001||Math.abs(K.x*f/G.x-1)>0.00001||Math.abs(K.y*g/G.y-1)>0.00001;if(W1||m<M[0]+(R&&M[0]>0?d:0)-0.001||w<M[1]-0.001||s>M[2]-(R&&M[2]<f?d:0)+0.001||N1>M[3]+0.001||w+K.y*g>M[3]+0.001){J.copy(C),J.left*=f/G.x,J.right*=f/G.x;let $1=C.top+C.bottom+k*(C.top-C.bottom)/G.y/C.zoom,I1=(C.top-C.bottom)*(G.y+2*c+k)/G.y/2;J.top=$1/2+I1,J.bottom=$1/2-I1,J.updateProjectionMatrix(),J.updateMatrixWorld(),N.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse);let h=(f-G.x)/2,V1=Z&&W1,_1=R?Math.min(g,2*c+G.y+l):g;if(V1)M.splice(0,4,Math.max(0,h-(R?d:0)),c,Math.min(f,h+G.x+(R?d:0)),R?_1:c+G.y);else M.splice(0,4,0,0,f,_1);let x1=$.getRenderTarget();B.scissor.set(M[0],M[1],M[2]-M[0],M[3]-M[1]),B.scissorTest=V1,$.setRenderTarget(B);try{O(J)}finally{B.scissorTest=!1,B.scissor.set(0,0,f,g),$.setRenderTarget(x1)}_=!0,H.drawn=!0,V.length=0,L(C),Z=!0}else if(V.length){let $1=E(f,g);if(V.length=0,$1){let I1=$.getRenderTarget();B.scissor.set(...$1),B.scissorTest=!0,$.setRenderTarget(B),H.damageDraw=!0;try{O(J)}finally{H.damageDraw=!1,B.scissorTest=!1,B.scissor.set(0,0,f,g),$.setRenderTarget(I1)}H.drawn=!0}Z=!1}else Z=!1;return H.texture=B.texture,H.ceiling=M[3]/g,H}}}import*as k2 from"three";import*as a0 from"three";var r0={"art/3d/campus-first.bin.gz":{revision:"aa456e02c2ac358e",scale:0.06,sha:"73342bfb022f9df9",source:"art/3d/catalog.json",triangles:29545},"art/3d/geography-first.webp":{revision:"07bd14759bd7e4b4",sha:"542c60bfadc7cb0a",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"eea088df6dbe413e",sha:"0cc3fa6020fd0118",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"85965cd9deb3eecf",sha:"381e8d171cccb149",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"ab573e79ba56f412",sha:"bb3e98119291ddaf",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"0e355544d0266bf1",sha:"3848968e363a1bb8",source:"art/tsinghua/terrain.dat"}};function O8($,J){let X=globalThis.campusEarly,N=X?.get($);if(N)return X.delete($),N;return fetch($,J)}function $0($){let J=r0[$]?.revision;return J?$+"?v="+J:$}function U3($){let J=$0($);return globalThis.campusEarly?.has(J)?J:null}function k3(){let $;return{promise:new Promise((X)=>{$=X}),open:$}}var t0=k3(),e0=k3(),$5=k3(),w3=t0.promise,A8=e0.promise,c6=$5.promise;function J5(){e0.open()}var Q3=A8.then(()=>S8()),Z5=k3(),G3=Z5.promise.then(()=>S8());function K5(){Z5.open()}function X5(){t0.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function Y5(){$5.open()}var S8=()=>c6.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)}));async function d6($,J=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...J&&{imageOrientation:"flipY"}})}catch{}let X=URL.createObjectURL($);try{let N=new Image;return N.src=X,await N.decode(),N}finally{URL.revokeObjectURL(X)}}async function V8($,{priority:J,cache:X,flipY:N=!1}={}){let G={...J&&{priority:J},...X&&{cache:X}},K=await(J||X?fetch($,G):O8($));if(!K.ok)throw Error($+" "+K.status);let H=await d6(await K.blob(),N),Q=new a0.Texture(H);return Q.flipY=N&&!(globalThis.ImageBitmap&&H instanceof ImageBitmap),Q.needsUpdate=!0,Q}import*as R8 from"three";function T3($,J,X,N){let G=X.reduce((W,E)=>W+E.position.length/3,0),K=Object.fromEntries(Object.entries(N).map(([W,E])=>[W,new Float32Array(G*E)])),H=Object.fromEntries(Object.entries(K).map(([W,E])=>[W,new R8.BufferAttribute(E,N[W])])),Q=()=>{let W=new R8.BufferGeometry;for(let[E,L]of Object.entries(H))W.setAttribute(E,L);return W},B=[],I=K.position,_=new R8.Vector3,Z=0;for(let W of X){let E=W.position.length/3;for(let[A,q]of Object.entries(K))q.set(W[A],Z*N[A]);let L=Q();L.setDrawRange(Z,E);let C=L.boundingBox=new R8.Box3;for(let A=Z;A<Z+E;A++)C.expandByPoint(_.fromArray(I,A*3));L.boundingSphere=C.getBoundingSphere(new R8.Sphere);let O=new R8.Mesh(L,J);$.add(O),B.push(O),Z+=E}let M=Q();M.boundingBox=B.reduce((W,E)=>W.union(E.geometry.boundingBox),new R8.Box3),M.boundingSphere=M.boundingBox.getBoundingSphere(new R8.Sphere);let V=new R8.Mesh(M,J);return V.visible=!1,$.add(V),{setWide(W){if(V.visible===W)return;V.visible=W;for(let E of B)E.visible=!W}}}var J0=null;function Q5($){J0=$}function n8($,J){if(!J0){J();return}let X=!1,N=()=>{if(!X)X=!0,J()};J0($).then(N,N)}var v8=-1,g3=-0.5,H5=2.5;var W5="art/tsinghua/";async function R3($){return y2(W5+$+".json",{options:{cache:"no-cache"},fetcher:O8})}async function B5(){await A8;let[$,J,X]=await Promise.all([y2(W5+"street-mesh.bin.gz",{read:"blob"}),R3("field-lines"),R3("oneway")]),N=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(N.length%7)throw Error("Incomplete regional pavement mesh");return{packed:N,lines:J,directions:X}}function V5($,J,X,N){let G=new k2.Group,K=new Map,H=null,Q=!1,B=()=>new k2.BufferGeometry().setAttribute("position",new k2.Float32BufferAttribute([],3)),I=2,_={value:0},Z=new k2.Vector2,M=new k2.MeshBasicMaterial({color:14737102,side:k2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,transparent:!0,depthWrite:!1,blending:k2.CustomBlending,blendEquation:k2.AddEquation,blendSrc:k2.SrcAlphaFactor,blendDst:k2.OneMinusSrcAlphaFactor,blendSrcAlpha:k2.ZeroFactor,blendDstAlpha:k2.OneFactor});M.onBeforeCompile=(L)=>{L.uniforms.linePixel=_,L.vertexShader=L.vertexShader.replace("void main() {",`attribute vec3 across;uniform float linePixel;varying float vCover;
void main() {`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float hw=length(across),need=.5*${I.toFixed(2)}*linePixel;vCover=1.;
        if(hw>0. && hw<need){transformed+=across*(need/hw-1.);vCover=hw/need;}`),L.fragmentShader=L.fragmentShader.replace("void main() {",`varying float vCover;
void main() {`).replace("vec4 diffuseColor = vec4( diffuse, opacity );","vec4 diffuseColor = vec4( diffuse, opacity*vCover );")};let V=new k2.Mesh(B(),M);V.onBeforeRender=(L,C,O)=>{if(!O.isOrthographicCamera){_.value=0;return}let A=L.getRenderTarget(),q=A?A.height:L.getDrawingBufferSize(Z).y;_.value=(O.top-O.bottom)/O.zoom/Math.max(1,q)};let W=new k2.Mesh(B(),new k2.MeshBasicMaterial({color:16772013,side:k2.DoubleSide}));W.visible=!1,G.add(W),$.add(G,V),Promise.all([X,S8()]).then(([L])=>E(L)).catch((L)=>console.error("Regional streets",L));function E({packed:L,lines:C,directions:O}){let A=new k2.ShaderMaterial({uniforms:J.thematic,side:k2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${Z8}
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
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});for(let P=0;P<L.length;P+=7){let c=L[P+6],k=Math.floor(L[P]/24000)+","+Math.floor(L[P+1]/24000);if(!K.has(k))K.set(k,{pos:[],kind:[]});let u=K.get(k);for(let l=0;l<3;l++){let f=L[P+l*2]/100,g=L[P+l*2+1]/100,m=c===1?0.19:c===2?0.11:c===3?0.13:0.23+(c-4)*0.035;u.pos.push(f,J.height(f,g)+m,g),u.kind.push(c)}}if(K.size)H=T3(G,A,[...K.values()].map((P)=>({position:P.pos,roadType:P.kind})),{position:3,roadType:1}),H.setWide(Q),G.traverse((P)=>{if(P.isMesh)P.renderOrder=g3});let q=[],R=[];for(let P of C)for(let c=1;c<P.length;c++){let w=function(s,N1){let d=k[0]+(u[0]-k[0])*s+f*N1,W1=k[1]+(u[1]-k[1])*s+g*N1;return[d,J.height(d,W1)+0.06,W1]},k=P[c-1],u=P[c],l=Math.hypot(u[0]-k[0],u[1]-k[1]);if(l<0.01)continue;let f=(u[1]-k[1])*0.09/l,g=(k[0]-u[0])*0.09/l,m=Math.ceil(l/3);for(let s=0;s<m;s++){let N1=s/m,d=(s+1)/m;for(let W1 of[w(N1,-1),w(d,-1),w(d,1),w(N1,-1),w(d,1),w(N1,1)])q.push(...W1);for(let W1 of[-1,-1,1,-1,1,1])R.push(f*W1,0,g*W1)}}V.geometry.dispose(),V.geometry=new k2.BufferGeometry,V.geometry.setAttribute("position",new k2.Float32BufferAttribute(q,3)),V.geometry.setAttribute("across",new k2.Float32BufferAttribute(R,3));let S=[];for(let[P,c,k,u]of O)for(let[l,f]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let g=P+l*k-f*u,m=c+l*u+f*k;S.push(g,J.height(g,m)+0.53,m)}W.geometry.dispose(),W.geometry=new k2.BufferGeometry,W.geometry.setAttribute("position",new k2.Float32BufferAttribute(S,3)),N()}return{roads:G,sports:V,guide:W,setWide(L){Q=L,H?.setWide(L)}}}import*as C8 from"three";var M5=1.5;function l6($){let J=new DataView($),X=J.getInt32(0,!0),N=[],G=4;for(let K=0;K<X;K++){let H=J.getUint16(G,!0),Q=J.getUint8(G+2),B=J.getUint8(G+3),I=J.getUint8(G+4),_=J.getUint8(G+5)/8;G+=6;let Z=J.getInt32(G,!0),M=J.getInt32(G+4,!0);G+=8;let V=[[Z/4,M/4]];for(let E=1;E<H;E++)Z+=J.getInt16(G,!0),M+=J.getInt16(G+2,!0),G+=4,V.push([Z/4,M/4]);let W=new Uint8Array($,G,H-1).slice();G+=H-1,N.push({points:V,cls:Q,lanes:B,oneway:I&1,layer:I>>1&7,over:I>>4&1,inner:I>>5&1,link:I>>6&1,half:_,marks:W})}return N}async function N5(){await A8;let $=await y2("art/environment/city-streets.bin.gz",{read:"blob"});return l6(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function U5($,J,X,N,G,K){let H={...N.thematic,viewport:{value:new C8.Vector2(1,1)},depthScale:{value:0.0001}},Q=new C8.ShaderMaterial({uniforms:H,side:C8.DoubleSide,vertexShader:`
    uniform vec2 viewport;
    attribute vec2 miter;attribute vec4 road;attribute vec3 meta;
    varying vec3 p;varying vec2 lateral;varying vec3 info;varying float along,mark;
    void main(){
      float hw=road.x,side=road.y;
      vec3 m=vec3(miter.x,0.,miter.y);
      vec4 a=projectionMatrix*modelViewMatrix*vec4(position,1.),b=projectionMatrix*modelViewMatrix*vec4(position+m,1.);
      // Pixels per metre across the road (the miter vector is ≥ 1 m long): the ribbon is the
      // carriageway plus a margin of ${M5} px for the fragment shader's box filter.
      float ppm=max(length((b.xy/b.w-a.xy/a.w)*viewport*.5),1e-4);
      float reach=hw+${M5}/ppm;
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
    }`}),B=new C8.Mesh(new C8.BufferGeometry,Q);B.frustumCulled=!1,B.visible=!1;let I=new C8.Vector2;B.onBeforeRender=(Z,M,V)=>{Z.getDrawingBufferSize(I);let W=Z.getRenderTarget();if(W)I.set(W.width,W.height);H.viewport.value.copy(I),H.depthScale.value=0.2/Math.max(1,V.far-V.near)},$.add(B),Promise.all([G,S8()]).then(([Z])=>_(Z)).catch((Z)=>console.error("City streets",Z));function _(Z){let[M,V,W,E]=X,L=[],C=[],O=[],A=[],q=[];for(let S of Z){let P=[],c=[];for(let d=1;d<S.points.length;d++){let[W1,$1]=S.points[d-1],[I1,h]=S.points[d],V1=Math.hypot(I1-W1,h-$1),_1=Math.max(W1,I1)>M-50&&Math.min(W1,I1)<W+50&&Math.max($1,h)>V-50&&Math.min($1,h)<E+50,x1=Math.max(1,Math.ceil(V1/(_1?12:400)));for(let g1=d===1?0:1;g1<=x1;g1++)if(P.push([W1+(I1-W1)*g1/x1,$1+(h-$1)*g1/x1]),g1>0)c.push(S.marks[d-1])}if(P.length<2)continue;let k=[0];for(let d=1;d<P.length;d++)k.push(k[d-1]+Math.hypot(P[d][0]-P[d-1][0],P[d][1]-P[d-1][1]));let u=P.map(([d,W1])=>J(d,W1)),l=new Float32Array(P.length);for(let d=1;d<P.length;d++){let[W1,$1]=P[d-1],[I1,h]=P[d],V1=k[d]-k[d-1],_1=Math.ceil(V1/3),x1=0;if(V1<60)for(let g1=1;g1<_1;g1++){let r1=g1/_1;x1=Math.max(x1,J(W1+(I1-W1)*r1,$1+(h-$1)*r1)-(u[d-1]+(u[d]-u[d-1])*r1))}l[d-1]=Math.max(l[d-1],x1),l[d]=Math.max(l[d],x1)}let f=S.half,g=(d,W1)=>{let $1=W1[0]-d[0],I1=W1[1]-d[1],h=Math.hypot($1,I1)||1;return[$1/h,I1/h]},m=g(P[0],P[1]),w=g(P.at(-2),P.at(-1)),s=[],N1=P.length-1;s.push([P[0][0]-m[0]*f,P[0][1]-m[1]*f,u[0]+l[0],-m[1],m[0],-f]);for(let d=0;d<=N1;d++){let W1=g(P[Math.max(0,d-1)],P[d===0?1:d]),$1=g(P[d===N1?d-1:d],P[Math.min(N1,d+1)]),I1=-(W1[1]+$1[1]),h=W1[0]+$1[0],V1=Math.hypot(I1,h);if(V1<0.001)I1=-W1[1],h=W1[0];else I1/=V1,h/=V1;let _1=Math.max(0.5,I1*-W1[1]+h*W1[0]);s.push([P[d][0],P[d][1],u[d]+l[d],I1/_1,h/_1,k[d]])}s.push([P[N1][0]+w[0]*f,P[N1][1]+w[1]*f,u[N1]+l[N1],-w[1],w[0],k[N1]+f]);for(let d=1;d<s.length;d++){let W1=d===1||d===s.length-1?0:c[d-2],$1=L.length/3;for(let[I1,h,V1,_1,x1,g1]of[s[d-1],s[d]])for(let r1 of[-1,1])L.push(I1,V1,h),C.push(_1,x1),O.push(S.half,r1,g1,W1),A.push(S.lanes,S.oneway,S.cls+4*S.layer+32*(S.over||S.inner)+64*S.link);q.push($1,$1+1,$1+2,$1+1,$1+3,$1+2)}}let R=B.geometry;R.setAttribute("position",new C8.Float32BufferAttribute(L,3)),R.setAttribute("miter",new C8.Float32BufferAttribute(C,2)),R.setAttribute("road",new C8.Float32BufferAttribute(O,4)),R.setAttribute("meta",new C8.Float32BufferAttribute(A,3)),R.setIndex(q),B.visible=!0,K()}return{mesh:B}}import*as E2 from"three";function o6($){let J=new DataView($),X=J.getInt32(0,!0),N=[],G=4;for(let K=0;K<X;K++){let H=J.getUint16(G,!0),Q=J.getUint16(G+2,!0)/10,B=[J.getUint8(G+4),J.getUint8(G+5),J.getUint8(G+6)],I=J.getUint8(G+7)/10,_=J.getInt32(G+8,!0),Z=J.getInt32(G+12,!0);G+=16;let M=[[_/4,Z/4]];for(let V=1;V<H;V++)_+=J.getInt16(G,!0),Z+=J.getInt16(G+2,!0),G+=4,M.push([_/4,Z/4]);N.push({points:M,height:Q,rgb:B,lift:I})}return N}async function G5(){await A8;let $=await y2("art/environment/city-blocks.bin.gz",{read:"blob"});return o6(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function D5($,J,X,N){let G=new E2.ShaderMaterial({uniforms:S1,side:E2.DoubleSide,vertexShader:`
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
    }`}),K=new E2.Mesh(new E2.BufferGeometry,G);K.renderOrder=v8,K.visible=!1,K.layers.enable(2),$.add(K),Promise.all([X,S8()]).then(([Q])=>H(Q)).catch((Q)=>console.error("City blocks",Q));function H(Q){let B=0,I=0,_=[];for(let q of Q){let R=q.points,S=0;for(let m=0;m<R.length;m++){let[w,s]=R[m],[N1,d]=R[(m+1)%R.length];S+=w*d-N1*s}let P=S<0?R.slice().reverse():R,c=P.map(([m,w])=>new E2.Vector2(m,w)),k=E2.ShapeUtils.triangulateShape(c,[]),u=P.map(([m,w])=>J(m,w)),l=Math.min(...u),f=q.lift>0?l+q.lift:l-0.6,g=l+q.height;_.push({ring:P,faces:k,bottom:f,top:g,rgb:q.rgb,under:q.lift>0}),B+=P.length*4+P.length*(q.lift>0?2:1),I+=P.length*2+k.length*(q.lift>0?2:1)}let Z=new Float32Array(B*3),M=new Float32Array(B*3),V=new Uint8Array(B*4),W=new Float32Array(B),E=new Uint32Array(I*3),L=0,C=0,O=(q,R,S,P,c,k,u,l)=>{return Z.set([q,R,S],L*3),M.set([P,c,k],L*3),V.set([u[0],u[1],u[2],255],L*4),W[L]=l,L++};for(let q of _){let{ring:R,faces:S,bottom:P,top:c,rgb:k,under:u}=q,l=R.length;for(let g=0;g<l;g++){let[m,w]=R[g],[s,N1]=R[(g+1)%l],d=s-m,W1=N1-w,$1=Math.hypot(d,W1)||1,I1=W1/$1,h=-d/$1,V1=O(m,P,w,I1,0,h,k,P),_1=O(s,P,N1,I1,0,h,k,P),x1=O(s,c,N1,I1,0,h,k,P),g1=O(m,c,w,I1,0,h,k,P);E.set([V1,x1,_1,V1,g1,x1],C),C+=6}let f=L;for(let[g,m]of R)O(g,c,m,0,1,0,k,P);for(let[g,m,w]of S)E.set([f+g,f+w,f+m],C),C+=3;if(u){let g=L;for(let[m,w]of R)O(m,P,w,0,-1,0,k,P-8);for(let[m,w,s]of S)E.set([g+m,g+w,g+s],C),C+=3}}let A=K.geometry;A.setAttribute("position",new E2.BufferAttribute(Z,3)),A.setAttribute("normal",new E2.BufferAttribute(M,3)),A.setAttribute("tint",new E2.BufferAttribute(V,4,!0)),A.setAttribute("base",new E2.BufferAttribute(W,1)),A.setIndex(new E2.BufferAttribute(E,1)),A.computeBoundingSphere(),K.userData.stats={blocks:Q.length,vertices:B,triangles:I},K.visible=!0,N()}return{mesh:K}}function n6($){let J=new DataView($),X=J.getInt32(0,!0),N=[];for(let G=0,K=4;G<X;G++,K+=6)N.push([J.getInt16(K,!0)/4,J.getInt16(K+2,!0)/4,J.getUint8(K+4,!0)/10,J.getUint8(K+5)]);return N}async function I5(){await A8;let $=await y2("art/environment/city-trees.bin.gz",{read:"blob"});return n6(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function _5($,J,X,N){let G=new E2.ShaderMaterial({uniforms:S1,vertexShader:`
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
    }`}),K=[[0.62,0.8,0.5],[0,1,0],[-0.52,0.74,0.5]],H=[[0,1,0]];for(let[W,E,L]of K)for(let C=0;C<8;C++){let O=(C+L)/8*Math.PI*2;H.push([Math.cos(O)*E,W,Math.sin(O)*E])}H.push([0,-0.8,0]);let Q=[],B=H.length-1;for(let W=0;W<8;W++){let E=(W+1)%8;Q.push(0,1+E,1+W);for(let L=0;L<2;L++){let C=1+L*8,O=C+8;if(L===0)Q.push(C+W,C+E,O+E,C+W,O+E,O+W);else Q.push(C+W,C+E,O+W,C+E,O+E,O+W)}Q.push(B,17+W,17+E)}let I=new E2.BufferGeometry;I.setAttribute("position",new E2.Float32BufferAttribute(H.flat(),3)),I.setAttribute("normal",new E2.Float32BufferAttribute(H.flat(),3)),I.setIndex(Q);let _=new E2.CylinderGeometry(0.16,0.22,1,4,1,!0),Z=[[I,"crowns"],[_,"trunks"]].map(([W])=>{let E=new E2.InstancedMesh(W,G,1);return E.count=0,E.renderOrder=v8,E.visible=!1,E.frustumCulled=!1,E.layers.enable(2),$.add(E),E}),M=Z[0];Promise.all([X,S8()]).then(([W])=>V(W)).catch((W)=>console.error("City trees",W));function V(W){let E=W.length,L=new Float32Array(E*16),C=new Float32Array(E*16),O=new Uint8Array(E*2),A=new E2.Matrix4,q=new E2.Quaternion,R=new E2.Vector3,S=new E2.Vector3,P=new E2.Vector3(0,1,0);for(let[k,[u,l,f]]of W.entries()){let g=J(u,l),m=f*0.86,w=2.6+f*0.6,s=Math.abs(Math.sin(k*12.9898)*43758.5453)%1,N1=0.92+0.16*(s*7.3%1);A.compose(R.set(u,g+w,l),q.setFromAxisAngle(P,-s*Math.PI/4),S.set(f,m,f)),A.toArray(L,k*16),O.set([Math.round(s*255),Math.round(N1/1.2*255)],k*2);let d=w-m*0.4+0.3;A.compose(R.set(u,g-0.3+d/2,l),q.identity(),S.set(1,d,1)),A.toArray(C,k*16)}for(let[k,u,l]of[[Z[0],L,O],[Z[1],C,new Uint8Array(E*2)]])k.instanceMatrix=new E2.InstancedBufferAttribute(u,16),k.geometry.setAttribute("tint",new E2.InstancedBufferAttribute(l,2,!0)),k.count=E,k.visible=!0;let c=(Q.length+_.index.count)/3;M.userData.stats={trees:E,park:W.filter((k)=>k[3]===3).length,trianglesPerTree:c,triangles:E*c,instanceBytes:E*132},N()}return{mesh:M,meshes:Z}}function i6($){let J=new DataView($),X=J.getInt32(0,!0),N=[],G=4;for(let K=0;K<X;K++){let H=J.getUint16(G,!0),Q=J.getUint8(G+2)/8,B=J.getInt32(G+3,!0),I=J.getInt32(G+7,!0);G+=11;let _=[[B/4,I/4]];for(let Z=1;Z<H;Z++)B+=J.getInt16(G,!0),I+=J.getInt16(G+2,!0),G+=4,_.push([B/4,I/4]);N.push({points:_,half:Q})}return N}async function O5(){await A8;let $=await y2("art/environment/city-paths.bin.gz",{read:"blob"});return i6(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function A5($,J,X,N,G){let K={...X.thematic,viewport:{value:new E2.Vector2(1,1)}},H=new E2.ShaderMaterial({uniforms:K,side:E2.DoubleSide,vertexShader:`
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
    }`}),Q=new E2.Mesh(new E2.BufferGeometry,H);Q.frustumCulled=!1,Q.visible=!1;let B=new E2.Vector2;Q.onBeforeRender=(_)=>{_.getDrawingBufferSize(B);let Z=_.getRenderTarget();if(Z)B.set(Z.width,Z.height);K.viewport.value.copy(B)},$.add(Q),Promise.all([N,S8()]).then(([_])=>I(_)).catch((_)=>console.error("City paths",_));function I(_){let Z=[],M=[],V=[],W=[],E=(C,O)=>{let A=O[0]-C[0],q=O[1]-C[1],R=Math.hypot(A,q)||1;return[A/R,q/R]};for(let C of _){let O=[];for(let u=1;u<C.points.length;u++){let[l,f]=C.points[u-1],[g,m]=C.points[u],w=Math.max(1,Math.ceil(Math.hypot(g-l,m-f)/6));for(let s=u===1?0:1;s<=w;s++)O.push([l+(g-l)*s/w,f+(m-f)*s/w])}if(O.length<2)continue;let A=O.length-1,q=O.map(([u,l])=>J(u,l)+0.05),R=E(O[0],O[1]),S=E(O[A-1],O[A]),P=C.half,c=[[O[0][0]-R[0]*P,O[0][1]-R[1]*P,q[0],-R[1],R[0]]];for(let u=0;u<=A;u++){let l=E(O[Math.max(0,u-1)],O[u===0?1:u]),f=E(O[u===A?u-1:u],O[Math.min(A,u+1)]),g=-(l[1]+f[1]),m=l[0]+f[0],w=Math.hypot(g,m);if(w<0.001)g=-l[1],m=l[0];else g/=w,m/=w;let s=Math.max(0.5,g*-l[1]+m*l[0]);c.push([O[u][0],O[u][1],q[u],g/s,m/s])}c.push([O[A][0]+S[0]*P,O[A][1]+S[1]*P,q[A],-S[1],S[0]]);let k=Z.length/3;for(let[u,l,f,g,m]of c)for(let w of[-1,1])Z.push(u,f,l),M.push(g,m),V.push(C.half,w);for(let u=1;u<c.length;u++){let l=k+(u-1)*2;W.push(l,l+1,l+2,l+1,l+3,l+2)}}let L=Q.geometry;L.setAttribute("position",new E2.Float32BufferAttribute(Z,3)),L.setAttribute("miter",new E2.Float32BufferAttribute(M,2)),L.setAttribute("road",new E2.Float32BufferAttribute(V,2)),L.setIndex(W),Q.userData.stats={paths:_.length,vertices:Z.length/3,triangles:W.length/3},Q.visible=!0,G()}return{mesh:Q}}import*as m1 from"three";function D3($,J,X){if($.last===void 0)return $.first=J,$.last=J,$.elapsed=0,0;return $.elapsed=($.elapsed||0)+Math.min(50,Math.max(0,J-$.last)),$.last=J,Math.max($.elapsed,Math.max(0,J-$.first)*X/Math.max(1000,X))}function s6($,J,X,N,G){let K=document.createElement("canvas");K.width=K.height=$*2;let H=K.getContext("2d");if(!H)return"none";H.scale(2,2),H.lineCap="round";let Q=X==="rain"||X==="mixed"||X==="hail",B=Q?J?14800:10500:J?22500:16500,I=Math.round($*$*N/B),_=Math.ceil(Math.sqrt(I)),Z=Math.ceil(I/_);for(let M=0;M<I;M++){let V=(M%_+0.09+Math.random()*0.82)*$/_,W=(Math.floor(M/_)+0.12+Math.random()*0.7)*$/Z,E=0.65+Math.random()*0.35;if(H.globalAlpha=E,H.beginPath(),X==="rain"||Q&&M%3!==0){let L=(J?10:6)*E;H.moveTo(V,W),H.lineTo(V+L*0.16,W+L),H.lineWidth=J?1.1:0.9,H.strokeStyle=J?"#eaf3f986":G?"#bdd6e85c":"#cbdce672",H.stroke()}else H.arc(V,W,(X==="grains"||X==="hail"?1.1:J?1.9:1.25)*E,0,2*Math.PI),H.fillStyle=J?"#fffef0ec":"#dfecf5bb",H.fill()}return"url("+K.toDataURL()+")"}function F5($,J){let X=$.querySelector(".sky-wash"),N=matchMedia("(prefers-reduced-motion: reduce)"),G=new Map,K="clear",H=!1,Q=!1,B=!0;function I(){let{particles:_,rain:Z,snow:M}=H3[K],V=B&&!H&&!document.hidden&&!N.matches&&_&&$.isConnected;if(V){let W=K+(Q?"-night":"");if(J.dataset.tile!==W){if(!G.has(W))G.set(W,[331,463].map((C,O)=>s6(C,O===1,_,(_==="rain"?0.75:0.45)+3.6*Math.max(Z*Z,M*M),Q)));let[E,L]=G.get(W);J.style.setProperty("--far-particles",E),J.style.setProperty("--near-particles",L),J.dataset.tile=W,J.dataset.weather=["rain","hail"].includes(_)?"rain":"snow",J.dataset.heavy=String(M>0.8)}}J.hidden=!V}return document.addEventListener("visibilitychange",I),N.addEventListener("change",I),{update(_,Z,M,V){K=_,Q=Z<0.35,B=V,X.hidden=!V;let W=H3[_],E=W.cloud>0.3||W.haze>0.7||W.snow>0.15||W.rain>0.25,L=(q,R,S)=>{return q=Math.min(1,Math.max(0,(q-R)/(S-R))),q*q*(3-2*q)},C=1-L(M,4,16),O=1-L(M,-4,0.5),A=1-L(M,-9,-4);X.dataset.tone=E&&!Q?W.snow>0.15?"snow":W.haze>0.7?"fog":W.rain>0.25?"rain":"cloud":"sky";for(let[q,R]of[["--golden",C],["--blue",O],["--night",E?1:A]])X.style.setProperty(q,R.toFixed(3));I()},suspend(){H=!0,I()},resume(){H=!1,I()}}}var l2=m1.MathUtils.smoothstep,r6=[0.96,0.97,1.04],a6=[0.9,0.9,0.92],t6={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},e6=new m1.Vector3;function E5($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let J=Date.parse($+"T12:00:00Z");return Number.isFinite(J)&&new Date(J).toISOString().slice(0,10)===$}function P5($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var B3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function $7($){let J=e3($),{alt:X}=$,N=1+0.6*(1-l2(X,2,12))*(1-l2(-X,1.5,7));if(N>1){for(let M of["sky","ground"])J[M]=J[M].map((V)=>V*N);J.beam=J.beam.map((M)=>M*(1+(N-1)*0.5))}let G=l2(X,3,14);if(G<=0)return L5(J,$);let K=e3({...$,alt:Math.max(X,55),daylight:1}),H=B3(J.beam),Q=B3(K.beam);if(H>0.0001&&Q>0.0001)J.beam=J.beam.map((M,V)=>M+(K.beam[V]*H/Q-M)*0.85*G);let B=(M)=>B3(M.beam)*Math.max(0,Math.sin(X*Math.PI/180))+B3(M.sky),I=Math.max(0,Math.sin(55*Math.PI/180)),_=B3(K.beam)*I+B3(K.sky),Z=1+(Math.min(1.25,Math.max(1,Math.sqrt(_/Math.max(0.05,B(J)))))-1)*G;for(let M of["beam","sky","ground"])J[M]=J[M].map((V)=>V*Z);return L5(J,$)}var I3=($,J,X)=>$.map((N,G)=>N+(J[G]-N)*X);function L5($,{alt:J,cloud:X,rain:N,snow:G,haze:K}){let H=Math.max(0,1-X*1.6)*Math.max(0,1-N*2)*Math.max(0,1-G*2)*(1-0.5*K),Q=l2(J,-8,-3.5)*(1-l2(J,9,22))*H;if(Q<=0)return $;let B=Math.min(1,Math.max(0,(J-0.5)/14)),I=[1,0.56+0.35*B,0.27+0.5*B**1.3],_=B3(I),Z=(1+0.32*l2(J,0,8))*l2(J,-1,3)*(1-X*0.94),M=I.map((E)=>E/_*Z),V=I3(I3([0.38,0.46,0.64],[0.44,0.46,0.55],l2(J,-2.5,0.5)),[0.36,0.41,0.52],l2(J,1,6)),W=V.map((E,L)=>E*[0.66,0.63,0.55][L]+M[L]*0.2*[1,0.93,0.8][L]);return{beam:I3($.beam,M,Q),sky:I3($.sky,V,Q),ground:I3($.ground,W,Q)}}function J7({alt:$,cloud:J,rain:X,snow:N,haze:G}){let K=Math.max(0,1-J*1.6)*Math.max(0,1-X*2)*Math.max(0,1-N*2),H=l2($,-3.5,0.5)*(1-l2($,7,18))*K*(1+0.6*G);return I3([1,0.55,0.3],[1,0.78,0.52],l2($,-2,10)).map((Q)=>Q*H*(0.1+0.06*(1-l2($,2,9))))}function T5($,J,X,N,G,K,H,Q,B){let I=F5(Q("view"),Q("precipitation")),_=q3(),Z=_.date,M=_.minutes,V="clear",W=!0,E=!0,L=!0,C=null,O,A=null,q=0,R=!0,S=0,P=null,c=!1,k="campus-weather-beijing-v2";try{let e=JSON.parse(localStorage.getItem(k));if(e)P=K0(e)}catch{}let u=39.992,l=116.304,f="",g,m,w="",s=-1,N1=new m1.Color,d=new m1.Color(2898514),W1=new m1.Color(15197654),$1=new m1.Color(11197178),I1=new m1.Color(14411241),h=new m1.Color(13547952),V1=new m1.Color(14861988),_1=new m1.Color(4874902),x1=new m1.Color,g1=()=>Math.min(o2().shadowSize,J.capabilities.maxTextureSize),r1=g1(),k1=new m1.WebGLRenderTarget(r1,r1,{minFilter:m1.NearestFilter,magFilter:m1.NearestFilter,generateMipmaps:!1}),O1=new m1.OrthographicCamera;O1.layers.set(2);let b=new m1.MeshDepthMaterial({depthPacking:m1.RGBADepthPacking,side:m1.DoubleSide}),b1=d0(J,S1,b);D8(()=>{L=!0,K()});let h1=new m1.Color(16777215),v1=new m1.Vector3(760,0,-900),$2=new m1.DataTexture(new Uint8Array([255,255,255,255]),1,1);$2.needsUpdate=!0;let Z2=Q("view").querySelector(".sky-wash"),J2,M2=[],K2=[],W2=0,N2=1,Z1=!1,F1="",J1,j1=new m1.Vector3;for(let e of[N.bounds[0],N.bounds[2]])for(let E1 of[N.bounds[1],N.bounds[3]])for(let _2 of[-20,150])M2.push(new m1.Vector3(e,_2,E1));S1.envShadow.value=k1.texture,S1.envMapSize.value=r1,S1.envShadowNear.value=$2;let c1=new m1.OrthographicCamera;c1.layers.set(2);let a1=()=>o2().shadowSize>=2048?Math.min(o2().shadowSize,J.capabilities.maxTextureSize):0,C2=null,U="",F=0,p=!1,A1=[],U1=200,r=new m1.Matrix4,H1=0,B1=0,o1=250,z1=[],X1=!1,n=!1,Y2=!1,F2=0,Q2="",n2=new m1.Scene,w1=new m1.OrthographicCamera(-1,1,1,-1,0,1),D=new m1.ShaderMaterial({uniforms:{source:{value:null},level:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D source;uniform float level;
      const float bayer[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
      void main(){ivec2 at=ivec2(gl_FragCoord.xy);if((bayer[(at.y&3)*4+(at.x&3)]+.5)/16.>level)discard;gl_FragColor=texelFetch(source,at,0);}`});n2.add(new m1.Mesh(new m1.PlaneGeometry(2,2),D)),n2.children[0].frustumCulled=!1;function z(e,E1){if(!X1){for(let B2=z1.length-1;B2>=0;B2--)if(z1[B2].into===e)z1[B2].staging.dispose(),z1.splice(B2,1);E1(e);return}let _2=z1.find((B2)=>B2.into===e);if(!_2)_2={into:e,staging:new m1.WebGLRenderTarget(e.width,e.height,{minFilter:m1.NearestFilter,magFilter:m1.NearestFilter,generateMipmaps:!1})},z1.push(_2);_2.elapsed=0,_2.last=void 0,E1(_2.staging)}function x(){if(!z1.length)return;let e=performance.now(),E1=J.getRenderTarget(),_2=J.autoClear;J.autoClear=!1;for(let B2=z1.length-1;B2>=0;B2--){let S2=z1[B2],R2=Math.min(1,D3(S2,e,o1)/o1);if(D.uniforms.source.value=S2.staging.texture,D.uniforms.level.value=R2,J.setRenderTarget(S2.into),J.render(n2,w1),R2>=1)S2.staging.dispose(),z1.splice(B2,1)}if(J.setRenderTarget(E1),J.autoClear=_2,z1.length&&!F2)F2=requestAnimationFrame(()=>{F2=0,K()})}if(location.hash.includes("debug=1"))globalThis.__shadow=()=>({soft:z1.length,near:U,region:F1,texel:S1.envShadowTexel.value,fade:S1.envNearInfo.value.w});let v=new m1.Vector3,i=new m1.Vector3,D1=new m1.Vector3,M1=new m1.Vector3;D8(()=>{let e=a1();if(C2&&C2.width!==e)C2.dispose(),C2=null,U="",S1.envNearInfo.value.z=0,S1.envShadowNear.value=$2,K();let E1=g1();if(E1===k1.width)return;k1.setSize(E1,E1),S1.envMapSize.value=E1,L=!0,K()});let Y1=null;function a(){Y1??=A8.then(()=>Promise.all([V8("art/environment/lamps.webp?v=2"),A2()])).then(([e])=>{e.format=m1.RedFormat,S1.envLampMap.value=e,K()},(e)=>{Y1=null,console.warn("Lamp map",e)})}let[P1,T1,f1,p1]=N.bounds;S1.envLampBounds.value.set(P1,T1,f1-P1,p1-T1);let L1=new m1.BufferGeometry;L1.setAttribute("position",new m1.Float32BufferAttribute(N.lamps.flatMap(([e,E1])=>[e,G(e,E1)+5.2,E1]),3));let G1=new m1.Points(L1,new m1.ShaderMaterial({uniforms:S1,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.+projectionMatrix[1][1]*200.,2.,8.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.70,.42),vec3(1.,.88,.68),core),envDark*(.60-.545*smoothstep(300.,1500.,envSpan))*(.70*core+.26*glow));}"}));$.add(G1);function A2(){return y2("art/environment/city-lamps.json").then(({lamps:e})=>{let E1=new m1.BufferGeometry;E1.setAttribute("position",new m1.Float32BufferAttribute(e.flatMap(([_2,B2])=>[_2,G(_2,B2)+5.2,B2]),3)),$.add(new m1.Points(E1,G1.material)),K()})}function U2(){m=Z0(Z,M,u,l);let e=Z+" "+u.toFixed(3)+" "+l.toFixed(3);if(e!==f)f=e,g=C5(Z,u,l),Q("env-transit").textContent="太阳正午 "+W3(g[2])+"　高度 "+Z0(Z,g[2],u,l).apparent.toFixed(1)+"°";let E1=m.apparent,_2=l2(E1,-8,5),B2=1-l2(E1,1,29),S2=H3[V],R2=A??S2.cloud,w2=S2.rain,e2=S2.snow,T=S2.haze;if(C){let p2=l2(performance.now()-C.start,0,6000);if(R2=m1.MathUtils.lerp(C.from.x,R2,p2),w2=m1.MathUtils.lerp(C.from.y,w2,p2),e2=m1.MathUtils.lerp(C.from.z,e2,p2),T=m1.MathUtils.lerp(C.from.w,T,p2),clearTimeout(O),p2<1&&B()&&!document.hidden)O=setTimeout(U2,450);else C=null}if(R&&Number.isFinite(P?.bearing)&&Number.isFinite(P.wind)){let p2=P.bearing*Math.PI/180;S1.envWind.value.set(-Math.sin(p2),Math.cos(p2),P.wind)}else S1.envWind.value.set(0.86,0.51,2.5);let y=l2(E1,4,35),o=(Date.parse(Z+"T12:00Z")-Date.parse(Z.slice(0,4)+"-01-01T12:00Z"))/86400000+1,K1=o>=355||o<=46;S1.envIce.value=Number(K1||!R&&V==="heavySnow");let y1=$7({alt:E1,cloud:R2,rain:w2,snow:e2,haze:T,day:o,twilight:_2,daylight:y});S1.envSun.value.fromArray(m.direction),S1.envBeam.value.fromArray(y1.beam),S1.envSky.value.fromArray(y1.sky),S1.envGround.value.fromArray(y1.ground),S1.envGlow.value.fromArray(J7({alt:E1,cloud:R2,rain:w2,snow:e2,haze:T}));let u1=l2(E1,-6,-1.5)*(1-l2(E1,2,9))*(1-R2*0.82)*(1-T*0.6);if(S1.envSky.value.x+=0.045*u1,S1.envSky.value.y+=0.012*u1,S1.envDark.value=1-l2(E1,-6,-0.5),S1.envDark.value>0.01)a();let l1=1-l2(E1,-9,-2);if(l1>0)for(let[p2,f2]of[["envSky",r6],["envGround",a6]])S1[p2].value.set(...S1[p2].value.toArray().map((H8,I8)=>H8*(1-(1-f2[I8])*l1)));I.update(V,_2,E1,E),Q("view").parentElement.classList.toggle("night-ui",E&&E1<-1.5),S1.envWeather.value.set(R2,w2,e2,T);let V2=(Date.parse(Z+"T12:00Z")-Date.parse(Z.slice(0,4)+"-01-01T12:00Z"))/86400000+1,t1=l2(V2,68,114)*(1-l2(V2,285,325)),L2=l2(V2,64,90)*(1-l2(V2,99,135)),c2=l2(V2,245,295)*(1-l2(V2,306,331));S1.envPhenology.value.set(t1,L2,c2,1-t1),X.season(t1,V2),N1.copy(d).lerp($1,_2).lerp(h,u1*0.53).lerp(I1,R2*0.8*_2);let h2=Math.max(0,1-R2*1.6)*Math.max(0,1-w2*2)*Math.max(0,1-e2*2)*(1-0.5*T);if(h2>0)x1.copy(d).lerp(_1,l2(E1,-9,-4)).lerp(V1,l2(E1,-4,0.5)).lerp($1,l2(E1,8,22)).lerp(I1,R2*0.8*_2),N1.lerp(x1,h2);$.background=E?N1:W1,S1.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),G1.visible=E&&S1.envDark.value>0.04,Q("env-date-value").textContent=Z,Q("env-time-value").textContent=W3(M),Q("env-date").value=Z,Q("env-time").value=W3(M),Q("env-slider").value=M,Q("env-weather").value=R?"auto":V;for(let p2 of document.querySelectorAll("#env-weather-chips button"))p2.setAttribute("aria-pressed",String(p2.dataset.value===(R?"auto":V)));Q("env-slider").style.setProperty("--progress",M/1439*100+"%"),Q("env-live").setAttribute("aria-pressed",String(W)),Q("env-sun").textContent="太阳高度 "+m.apparent.toFixed(1)+"°　方位 "+m.azimuth.toFixed(1)+"°",Q("env-events").textContent="日出 "+W3(g[0])+"　日落 "+W3(g[1]),Q("env-shadow-length").textContent=E1>0?"平地上 10 米立杆影长约 "+(10/Math.tan(E1*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let j2=E?Math.min(1,0.6+0.4*_2):1;if(s!==j2)s=j2,$.traverse((p2)=>{if(p2.material?.isMeshBasicMaterial)p2.material.userData.dayColor??=p2.material.color.clone(),p2.material.color.copy(p2.material.userData.dayColor).multiplyScalar(j2**2)});let Q8=[Z,M,Math.round(l*10),Math.round(u*10),t1,E].join("/");L=L||Q8!==w,w=Q8,K()}function P2(e=!1){let E1=E&&m.apparent>0;if(e){if(L||p||n||z1.length||E1&&X.version!==F)K();return}S1.envShadowOn.value=E1?1:0;let _2=E&&o2().ambientOcclusion&&K2.length>0&&W2<=1280;S1.envAO.value=_2&&Z1?N2:0,X1=!1;let B2=!Y2||performance.now()-H1>U1&&!L;if(E1&&X.version!==F)if(F=X.version,X1=B2,S1.envNearInfo.value.z>0)U="";else p=!0;if(n&&!L)n=!1,X1=B2,L=p=!0;else if(L)n=!1;if((L||p)&&(E1||_2)){let S2=L;if(L=!1,p=!1,_2&&S2){let R2=X1&&Z1;b1.render($,K2,1024,R2?z:void 0),Z1=!0,S1.envAO.value=N2}if(E1)I2(),U=""}if(E1)X2();else S1.envNearInfo.value.z=0;X1=!1,x()}function s1(e,E1){let{background:_2,overrideMaterial:B2}=$,S2=J.getRenderTarget();$.background=h1,$.overrideMaterial=b;let R2=X.group;if(R2)R2.visible=!1;if(J.setRenderTarget(e),J.render($,E1),R2)R2.visible=!0;$.overrideMaterial=B2;let w2=S1.envShadow.value,e2=S1.envShadowNear.value;S1.envShadow.value=$2,S1.envShadowNear.value=$2,X.renderShadow?.(J,$,E1),S1.envShadow.value=w2,S1.envShadowNear.value=e2,J.setRenderTarget(S2),$.background=_2}function X2(){let e=a1(),E1=1/0,_2=-1/0,B2=1/0,S2=-1/0;for(let K1 of A1)v.copy(K1).applyMatrix4(O1.matrixWorldInverse),E1=Math.min(E1,v.x),_2=Math.max(_2,v.x),B2=Math.min(B2,v.y),S2=Math.max(S2,v.y);let R2=A1.length?Math.max(192,Math.SQRT2**Math.ceil(2*Math.log2(1.8*Math.max(_2-E1,S2-B2)))):1/0,w2=e>0?R2/e/S1.envShadowTexel.value:1;if(w2>=0.75){S1.envNearInfo.value.z=0;return}S1.envNearInfo.value.w=l2(Math.log(0.75/w2),0,Math.log(1.875));let e2=R2/8,T=Math.round((E1+_2)/2/e2)*e2,y=Math.round((B2+S2)/2/e2)*e2,o=R2+"/"+T+"/"+y;if(o!==U||!C2){let K1=o===Q2&&C2;if(!C2)C2=new m1.WebGLRenderTarget(e,e,{minFilter:m1.NearestFilter,magFilter:m1.NearestFilter,generateMipmaps:!1});U=Q2=o,c1.position.copy(O1.position),c1.quaternion.copy(O1.quaternion),c1.updateMatrixWorld(),Object.assign(c1,{left:T-R2/2,right:T+R2/2,bottom:y-R2/2,top:y+R2/2,near:O1.near,far:O1.far}),c1.updateProjectionMatrix(),S1.envNearMatrix.value.multiplyMatrices(c1.projectionMatrix,c1.matrixWorldInverse),S1.envShadowNear.value=$2,S1.envNearInfo.value.z=0;let y1=X1;X1=X1&&Boolean(K1),z(C2,(u1)=>s1(u1,c1)),X1=y1,S1.envShadowNear.value=C2.texture,S1.envNearInfo.value.x=e}S1.envNearInfo.value.z=1}function I2(){j1.copy(S1.envSun.value),O1.position.copy(v1).addScaledVector(S1.envSun.value,6200),O1.lookAt(v1),O1.updateMatrixWorld();let e=new m1.Box3().setFromPoints((K2.length?K2:M2).map((S2)=>S2.clone().applyMatrix4(O1.matrixWorldInverse))),E1=Math.max(e.max.x-e.min.x,e.max.y-e.min.y,1)*1.01/k1.width+4/k1.width,_2=Math.floor((e.min.x-2)/E1)*E1,B2=Math.floor((e.min.y-2)/E1)*E1;Object.assign(O1,{left:_2,right:_2+E1*k1.width,bottom:B2,top:B2+E1*k1.height,near:Math.max(0.1,-e.max.z-5),far:-e.min.z+5}),O1.updateProjectionMatrix(),S1.envShadowMatrix.value.multiplyMatrices(O1.projectionMatrix,O1.matrixWorldInverse),S1.envShadowTexel.value=(O1.right-O1.left)/k1.width,z(k1,(S2)=>s1(S2,O1))}function q2(){clearTimeout(O),C=null,q++,c=!1,A=null,Q("env-report").replaceChildren(),Q("weather-details").hidden=!0}function H2(){W=!1,U2(),H()}Q("env-date").onchange=(e)=>{if(E5(e.target.value))Z=e.target.value;H2()},Q("env-time").onchange=(e)=>{let E1=P5(e.target.value);if(E1!==null)M=E1;H2()},Q("env-slider").oninput=(e)=>{M=Number(e.target.value),H2()},Q("env-weather").onchange=(e)=>{if(q2(),R=e.target.value==="auto",R)S=0,b2();else V=e.target.value;U2(),H()},Q("env-presets").onchange=(e)=>{if(e.target.value)Z=Z.slice(0,4)+"-"+t6[e.target.value],e.target.value="",H2()},Q("env-live").onclick=()=>{if(W=!W,W)({date:Z,minutes:M}=q3());U2(),H()},Q("env-noon").onclick=()=>{M=g[2],H2()},Q("env-night").onclick=()=>{M=1260,H2()};function s2(e=""){let E1=Q("env-report");if(!P){E1.textContent=e;return}V=P.key,A=P.cloud,Q("weather-readings").replaceChildren(...P.measurements.flatMap(([S2,R2,w2])=>{let e2=document.createElement("dt"),T=document.createElement("dd");return e2.textContent=S2,T.textContent=R2+w2,[e2,T]})),Q("weather-details").hidden=!1;let B2=document.createElement("a");B2.href="https://open-meteo.com/en/docs",B2.target="_blank",B2.rel="noreferrer",B2.textContent="Open-Meteo",E1.replaceChildren(B2," · 校园网格 "+P.time.replace("T"," ")+" · "+P.label+" · "+P.temperature+" °C"+(e?" · "+e:""))}async function b2(){if(!R||!B()||document.hidden||c||Date.now()<S)return;c=!0;let e=++q;s2(P?"更新中":"正在读取校园网格天气…");try{let E1=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),_2=await fetch("https://api.open-meteo.com/v1/forecast?"+E1,{signal:AbortSignal.timeout(9000)});if(!_2.ok)throw Error("weather");let{current:B2}=await _2.json();if(e!==q)return;let S2=K0(B2);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(S2.key!==V||Math.abs(S2.cloud-(A??H3[V].cloud))>0.03))C={from:S1.envWeather.value.clone(),start:performance.now()};P=S2;try{localStorage.setItem(k,JSON.stringify(B2))}catch{}S=Date.now()+900000,s2(),U2()}catch{if(e!==q)return;S=Date.now()+120000,s2(P?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(e===q)c=!1}}Q("env-grid").onclick=()=>{q2(),R=!0,S=0,b2(),U2(),H()};let u2=Q("env-button"),N8=Q("env-panel");function x2(e){x3(N8,u2,e)}u2.onclick=()=>x2(u2.getAttribute("aria-expanded")!=="true"),u2.addEventListener("keydown",(e)=>{if(e.key==="Escape")x2(!1)}),Q("view").parentElement.addEventListener("pointerdown",(e)=>{if(!N8.hidden&&!N8.contains(e.target)&&!u2.contains(e.target)&&!(v3()&&e.target.closest("#orbit-canvas,#pins"))&&!e.target.closest(".zoom,.orientation"))x2(!1)}),N8.addEventListener("keydown",(e)=>{if(e.key==="Escape")x2(!1),u2.focus()});let i2=()=>{if(!B()||document.hidden)return;if(b2(),!W)return;let e=q3();if(e.date!==Z||e.minutes!==M)({date:Z,minutes:M}=e),U2()};return setInterval(i2,1e4),document.addEventListener("visibilitychange",i2),U2(),{renderShadow:P2,suspend(){I.suspend(),clearTimeout(O),C=null},resume(){I.resume()},invalidate(){L=!0,s=-1,U2()},recast(){n=!0,s=-1,U2()},motion(e){Y2=e},focus(e,E1){if(!r.equals(E1.matrixWorld)||E1.zoom!==B1)r.copy(E1.matrixWorld),B1=E1.zoom,H1=performance.now();if(Z2.dataset.tone==="sky"&&m.apparent<16&&m.apparent>-9){let u1=Math.atan2(E1.position.x-e.x,E1.position.z-e.z),l1=Math.cos(u1)*S1.envSun.value.x-Math.sin(u1)*S1.envSun.value.z,V2=Math.round(50+l1*64);if(V2!==J2)J2=V2,Z2.style.setProperty("--sun-side",V2+"%")}let _2=(E1.right-E1.left)/E1.zoom,B2=(E1.top-E1.bottom)/E1.zoom;if(S1.envSpan.value=B2,A1.length=0,E1.matrixWorld.extractBasis(i,D1,M1),M1.negate(),M1.y<-0.05)for(let u1 of[E1.left,E1.right])for(let l1 of[E1.top,E1.bottom])for(let V2 of[-4,30]){let t1=v.copy(E1.position).addScaledVector(i,u1/E1.zoom).addScaledVector(D1,l1/E1.zoom);A1.push(t1.clone().addScaledVector(M1,(e.y+V2-t1.y)/M1.y))}let S2=1/Math.max(0.33,(E1.position.y-e.y)/E1.position.distanceTo(e)),R2=Math.max(_2,B2*S2)+Math.min(1100,150/Math.max(0.07,S1.envSun.value.y)),w2=[320,640,1280,2560].find((u1)=>u1>=R2),e2=Math.min(1,Math.max(0,Math.log(R2/400)/Math.log(3.2)));N2=1-e2*e2*(3-2*e2);let T=w2?Math.round(e.x/(w2*0.75))*w2*0.75:0,y=w2?Math.round(e.z/(w2*0.75))*w2*0.75:0,o=[w2,T,y].join("/");if(o!==F1){if(F1=o,L=!0,Z1=!1,K2.length=0,W2=w2||0,w2)for(let u1 of[-w2,w2])for(let l1 of[-w2,w2])for(let V2 of[-20,150])K2.push(new m1.Vector3(T+u1,V2,y+l1))}S1.envFocus.value.copy(e),S1.envEye.value.copy(e6.subVectors(e,E1.position).normalize());let K1=39.992-e.z/111034.48,y1=116.304+e.x/85403.82;if(Math.max(Math.abs(K1-u),Math.abs(y1-l))>=0.0001)u=K1,l=y1,U2(),clearTimeout(J1),J1=setTimeout(()=>{if(E&&m.apparent>0&&j1.angleTo(S1.envSun.value)>0.0004)L=!0,K()},180)},physical(e){E=e,S1.envPhysical.value=Number(e),L=!0,U2()},write(e){if(!W)e.set("date",Z),e.set("time",W3(M));if(!R)e.set("weather",V);if(!R&&A!==null)e.set("cloud",A)},restore(e){let E1=R;q2();let _2=Number(e.get("cloud"));if(e.has("cloud")&&Number.isFinite(_2)&&_2>=0&&_2<=1)A=_2;let B2=P5(e.get("time")),S2=E5(e.get("date"))?e.get("date"):null;if(W=B2===null&&!S2,{date:Z,minutes:M}=q3(),S2)Z=S2;if(B2!==null)M=B2;if(R=!Object.hasOwn(H3,e.get("weather")),V=R?P?.key||"clear":e.get("weather"),R){if(A=P?.cloud??null,!E1)S=0;s2(P?"":Date.now()<S?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),b2()}U2()}}}import*as O2 from"three";function R5($,J){let X=new Int16Array(J);if(X.length!==$.cols*$.rows)throw Error("Terrain dimensions");for(let B=1;B<$.cols;B++)X[B]+=X[B-1];for(let B=1,I=$.cols;B<$.rows;B++)for(let _=0;_<$.cols;_++,I++)X[I]+=X[I-$.cols]+(_?X[I-1]-X[I-$.cols-1]:0);let[N,G]=$.bounds,K=$.step,H=(B,I,_)=>Math.max(I,Math.min(_,B));function Q(B,I){let _=H((B-N)/K,0,$.cols-1.00001),Z=H((I-G)/K,0,$.rows-1.00001),M=Math.floor(_),V=Math.floor(Z),W=V*$.cols+M,E=_-M,L=Z-V;if(E+L<=1)return(X[W]+(X[W+1]-X[W])*E+(X[W+$.cols]-X[W])*L)/100;let C=W+$.cols+1;return(X[C]+(X[C-1]-X[C])*(1-E)+(X[C-$.cols]-X[C])*(1-L))/100}return{h:X,height:Q}}import*as X0 from"three";var q5=new Map;function f3($){let J=q5.get($);if(!J||J.retryAt&&Date.now()>=J.retryAt)J={retryAt:0},J.promise=V8("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((X)=>{return X.anisotropy=8,X}).catch((X)=>{throw J.retryAt=Date.now()+30000,X}),q5.set($,J);return J.promise}var Y0={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function S5(){S1.envTier.value=o2().surfaceDetail?_3.indexOf(Y8.tier):0}S5();D8(S5);function j5($=o2()){let J=$.textureSize>=1024;return{albedo:J?"materials-1k":"materials-preview",normal:J?"materials-normal-1k":null}}var Z7=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],K7=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],z5={materialInfo:{value:Z7.map(($)=>new X0.Vector4(...$))},materialMean:{value:K7.map(($)=>new X0.Vector4(...$))}},k5=`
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
`;import*as G2 from"three";async function Q0($="art/3d/"){let J=(b,b1)=>y2($+b,{read:b1,fetcher:O8}),X=new G2.TextureLoader,N=["geography","sinolc"].map((b)=>U3($+b+"-first.webp")||$+b+".webp"),G=(b)=>j8((b1)=>V8(b,b1?{cache:"reload"}:void 0)),K=$==="art/tsinghua/",[H,Q,B,I,_,Z,M,V]=await Promise.all([J("geography.json","json"),y2($0($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:O8}),...N.map(G),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((b)=>G($+b)),K?G($+"ground-extent.png"):null]),W=new G2.DataTexture(new Uint8Array([0,0,0,255]),1,1);if(W.needsUpdate=!0,V)V.format=G2.RedFormat,V.flipY=!1,V.generateMipmaps=!1,V.minFilter=G2.LinearFilter,V.magFilter=G2.LinearFilter,V.needsUpdate=!0;let E=()=>{},L=new Set;function C(b,b1,h1=!1){if(L.has(b))return;L.add(b),X.load($+b1,(v1)=>{if(v1.flipY=!1,v1.generateMipmaps=!1,v1.minFilter=G2.NearestFilter,v1.magFilter=G2.NearestFilter,h1)v1.format=G2.RedFormat;v1.needsUpdate=!0,w[b].value=v1,E()},void 0,()=>L.delete(b))}let{h:O,height:A}=R5(H,Q),[q,R,S,P]=H.bounds,c=H.step,k=new Float32Array(O.length*3);for(let b=0;b<H.rows;b++)for(let b1=0;b1<H.cols;b1++){let h1=b*H.cols+b1;k[3*h1]=q+c*b1,k[3*h1+1]=O[h1]/100,k[3*h1+2]=R+c*b}let u=new G2.BufferAttribute(k,3),l=new Int16Array(O.length*3);for(let b=0;b<H.rows;b++)for(let b1=0;b1<H.cols;b1++){let h1=b*H.cols+b1,v1=b1>0?h1-1:h1,$2=b1<H.cols-1?h1+1:h1,Z2=b>0?h1-H.cols:h1,J2=b<H.rows-1?h1+H.cols:h1,M2=(O[v1]-O[$2])/(100*c*($2-v1||1)),K2=(O[Z2]-O[J2])/(100*c*((J2-Z2)/H.cols||1)),W2=Math.hypot(M2,1,K2);l[3*h1]=Math.round(M2/W2*32767),l[3*h1+1]=Math.round(32767/W2),l[3*h1+2]=Math.round(K2/W2*32767)}let f=new G2.BufferAttribute(l,3,!0);for(let b of[I,_,Z,M])b.format=G2.RedFormat;for(let b of[B,I,_,Z,M])b.flipY=!1,b.generateMipmaps=!1,b.minFilter=G2.NearestFilter,b.magFilter=G2.NearestFilter,b.needsUpdate=!0;if(N.some((b)=>b.includes("-first.webp")))Q3.then(()=>Promise.all(["geography","sinolc"].map((b)=>G($+b+".webp")))).then(([b,b1])=>{b1.format=G2.RedFormat;for(let h1 of[b,b1])h1.flipY=!1,h1.generateMipmaps=!1,h1.minFilter=G2.NearestFilter,h1.magFilter=G2.NearestFilter,h1.needsUpdate=!0;w.cover.value.dispose(),w.sino.value.dispose(),w.cover.value=b,w.sino.value=b1,E()},(b)=>console.warn("Full class rasters",$,b));let g=!1,m=!1,w={...S1,lawnField:{value:W},lawnReady:{value:0},sportCover:{value:M},sportGrain:{value:W},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:W},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new G2.Vector3(1,1,1))},sceneClass:{value:Z},sino:{value:I},evidence:{value:_},compareWater:{value:!1},satellite:{value:W},baseline:{value:0},outlines:{value:!0},cover:{value:B},chm:{value:W},bounds:{value:new G2.Vector4(q,R,S-q,P-R)},base:{value:H.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1},groundExtent:{value:V||W}},s=$==="art/tsinghua/"?{REGIONAL:1}:{},N1=new G2.ShaderMaterial({uniforms:w,defines:s,vertexShader:`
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
    }`}),d=new G2.Group,W1=72,$1=[],I1=new Uint32Array((H.cols-1)*(H.rows-1)*6),h=0,V1=new G2.BufferAttribute(I1,1);for(let b=0;b<H.rows-1;b+=W1)for(let b1=0;b1<H.cols-1;b1+=W1){let h1=Math.min(b1+W1,H.cols-1),v1=Math.min(b+W1,H.rows-1),$2=h,Z2=1/0,J2=-1/0;for(let W2=b;W2<=v1;W2++)for(let N2=b1;N2<=h1;N2++){let Z1=W2*H.cols+N2;if(Z2=Math.min(Z2,O[Z1]),J2=Math.max(J2,O[Z1]),W2===v1||N2===h1)continue;I1[h++]=Z1,I1[h++]=Z1+H.cols,I1[h++]=Z1+1,I1[h++]=Z1+H.cols,I1[h++]=Z1+H.cols+1,I1[h++]=Z1+1}let M2=new G2.BufferGeometry;M2.setAttribute("position",u),M2.setAttribute("normal",f),M2.setIndex(V1),M2.setDrawRange($2,h-$2),M2.boundingBox=new G2.Box3(new G2.Vector3(q+b1*c,Z2/100,R+b*c),new G2.Vector3(q+h1*c,J2/100,R+v1*c)),M2.boundingSphere=M2.boundingBox.getBoundingSphere(new G2.Sphere);let K2=new G2.Mesh(M2,N1);$1.push(K2),d.add(K2)}let _1=new G2.ShaderMaterial({uniforms:w,defines:{...s,SOLID:1},vertexShader:N1.vertexShader,fragmentShader:N1.fragmentShader}),x1=[];for(let b=0;b<H.rows-1;b+=W1)for(let b1=0;b1<H.cols-1;b1+=W1)x1.push([b1,b,Math.min(b1+W1,H.cols-1),Math.min(b+W1,H.rows-1)]);A8.then(()=>X7(B.image)).then((b)=>{if(!b)return;let b1=x1.map(([v1,$2,Z2,J2])=>{let M2=Math.max(0,Math.floor(v1/(H.cols-1)*b.width)-1),K2=Math.min(b.width-1,Math.ceil(Z2/(H.cols-1)*b.width)+1),W2=Math.max(0,Math.floor($2/(H.rows-1)*b.height)-1),N2=Math.min(b.height-1,Math.ceil(J2/(H.rows-1)*b.height)+1);for(let Z1=W2>>4;Z1<=N2>>4;Z1++)for(let F1=M2>>4;F1<=K2>>4;F1++)if(!b.full[Z1*b.cols+F1])return!1;return!0});if(!b1.some(Boolean))return;let h1=new G2.Mesh(new G2.BufferGeometry,_1);h1.geometry.setAttribute("position",new G2.Float32BufferAttribute(new Float32Array(9),3)),h1.geometry.setAttribute("normal",new G2.Float32BufferAttribute(new Float32Array(9),3)),h1.frustumCulled=!1,n8(h1,()=>{h1.geometry.dispose(),$1.forEach((v1,$2)=>{if(b1[$2])v1.material=_1}),E()})}).catch((b)=>console.warn("Ground coverage",b));let g1=new G2.BufferGeometry;g1.setAttribute("position",u),g1.setAttribute("normal",f),g1.setIndex(V1),g1.boundingBox=$1.reduce((b,b1)=>b.union(b1.geometry.boundingBox),new G2.Box3),g1.boundingSphere=g1.boundingBox.getBoundingSphere(new G2.Sphere);let r1=new G2.Mesh(g1,N1);r1.visible=!1,d.add(r1);let k1=new Map;function O1(b){if(k1.has(b))return k1.get(b);let b1=Math.ceil((H.cols-1)/b),h1=Math.ceil((H.rows-1)/b),v1=new Uint32Array(b1*h1*6),$2=0;for(let J2=0;J2<H.rows-1;J2+=b)for(let M2=0;M2<H.cols-1;M2+=b){let K2=Math.min(M2+b,H.cols-1),W2=Math.min(J2+b,H.rows-1),N2=J2*H.cols+M2,Z1=J2*H.cols+K2,F1=W2*H.cols+M2,J1=W2*H.cols+K2;v1[$2++]=N2,v1[$2++]=F1,v1[$2++]=Z1,v1[$2++]=F1,v1[$2++]=J1,v1[$2++]=Z1}let Z2=new G2.BufferAttribute(v1.subarray(0,$2),1);return k1.set(b,Z2),Z2}return{mesh:d,height:A,info:H,thematic:w,merge(b,b1=1){let h1=b1===!0?2:b1||1,v1=h1>1?O1(h1):V1;if(g1.index!==v1)g1.setIndex(v1);if(r1.visible===b)return;r1.visible=b;for(let $2 of $1)$2.visible=!b},detail(b,b1,h1){if(b<0.6&&!m)m=!0,j8(()=>V8($+"lawn-field.webp",{priority:"low"})).then((v1)=>{v1.format=G2.RedFormat,v1.generateMipmaps=!1,v1.minFilter=G2.LinearFilter,v1.magFilter=G2.LinearFilter,v1.needsUpdate=!0,w.lawnField.value=v1,w.lawnReady.value=1,E()}).catch(()=>{m=!1});if(b>=0.16||w.sportReady.value||g)return;if(!H.sportsBounds?.some(([v1,$2,Z2,J2])=>b1.x+h1>=v1&&b1.x-h1<=Z2&&b1.z+h1>=$2&&b1.z-h1<=J2))return;g=!0,f3("athletics-grain").then((v1)=>{w.sportGrain.value=v1,w.sportReady.value=1,E()}).catch(()=>{}).finally(()=>{g=!1})},onChange(b){E=b},set(b,b1){if(b==="baseline"&&b1===1)C("satellite","sentinel-rgb.webp");if(b==="canopyHeights"&&b1)C("chm","canopy.png",!0);if((b==="contours"||b==="districtView")&&b1)C("districtTex","districts.png");w[b].value=b1}}}async function X7($){let J=$?.width,X=$?.height;if(!J||!X||typeof OffscreenCanvas!=="function")return null;let N=Math.ceil(J/16),G=Math.ceil(X/16),K=new Uint8Array(N*G).fill(1),H=128,Q=new OffscreenCanvas(J,H),B=Q.getContext("2d",{willReadFrequently:!0});if(!B)return null;for(let I=0;I<X;I+=H){let _=Math.min(H,X-I);B.clearRect(0,0,J,H),B.drawImage($,0,I,J,_,0,0,J,_);let Z=B.getImageData(0,0,J,_).data;for(let M=0;M<_;M++){let V=(I+M>>4)*N,W=M*J*4;for(let E=0;E<J;E++)if(Z[W+E*4+3]<1)K[V+(E>>4)]=0}await new Promise((M)=>setTimeout(M,0))}return{width:J,height:X,cols:N,full:K}}import*as T2 from"three";function w5($,J){let{band:X,stroke:N,crossing:G,polygon:K,guideArrow:H}=J;for(let Q of $){let L=function(O,A,q){if(!E.has(O))E.set(O,{type:A,points:[]});E.get(O).points.push(q)},C=function(O=new Set){for(let[A,q]of E)if(!O.has(A)){if(q.points.length>=2)N(q.type,q.points);E.delete(A)}},B=Q.sections,I=Q.axis==="x",_=Q.name==="成府路",Z=(O,A)=>I?[O,A]:[A,O],M=(O)=>Q.openings.some(([A,q])=>O>=A&&O<=q),V=(O,A,q)=>{let[R,S,P,c,k]=O;return Z(R,A<0?S+(P-S)*q:c+(k-c)*q)};for(let O of Q.links){let A=O.kind==="footway",q=O.kind==="cycleway";J.link(O.points,A?2.2:q?3.3:O.kind==="service"?4.2:6,A?"#b9b2a2":q?"#93958d":"#777a76",A?2:1)}let W=(O,A)=>Q.shoulderOpenings[O].some(([q,R])=>A>=q&&A<=R),E=new Map;for(let O=0;O<B.length;O++){let k=function(u,l,f){c.add(u),L(u,l,f)},[A,q,R,S,P]=B[O];if(O){let[u,l,f,g,m]=B[O-1],w=(A+u)/2,s=(N1,d,W1,$1,I1,h,V1)=>X(Z(u,N1),Z(u,d),Z(A,W1),Z(A,$1),I1,h,V1);s(l,m,P,q,"#757775",0.09,1);{if(!M(w)&&(g-f>0.45||S-R>0.45)){if(s(f,g,S,R,_?"#b5b2a5":"#7b9055",0.115,_?2:5),!_&&g-f>1.2&&S-R>1.2)s(f,f+0.2,R+0.2,R,"#b7b2a3",0.125,0),s(g-0.2,g,S,S-0.2,"#b7b2a3",0.125,0)}if(!I&&!W(1,w)){let N1=(d)=>d<135?1.15+0.8*Math.max(0,(d+460)/595):2.1;s(m,m+N1(u),P+N1(A),P,"#b8ad9c",0.074,2)}else if(_)for(let N1 of[-1,1]){if(W(N1<0?0:1,w))continue;let d=N1<0?l:m,W1=N1<0?q:P;s(d,d+N1*1.5,W1+N1*1.5,W1,"#a4a58a",0.092,1),s(d+N1*1.5,d+N1*4.7,W1+N1*4.7,W1+N1*1.5,"#999a93",0.087,1)}}}if(M(A)){C();continue}let c=new Set;if(S-R<0.45)k("center","opposing",Z(A,(S+R)/2));for(let u of[-1,1]){let l=u<0?q:P;if(!W(u<0?0:1,A))k("edge"+u,"edge",Z(A,l-u*0.28));if(Q.dividedRuns.some(([g,m,w])=>g===u&&A>=m&&A<=w)){let g=Q.dividedLanes;for(let m=1;m<g;m++)k(u+"lane"+m,"lane",V(B[O],u,m/g))}else if(I)k("cycle"+u,"edge",Z(A,l-u*2.65));if(O%22===12){let g=(I?1:-1)*u;H(V(B[O],u,0.5),I?[g,0]:[0,g])}}C(c)}C();for(let O of Q.crossingStations){let A=B.findIndex((k)=>k[0]>=O);if(A<=0)continue;let q=B[A-1],R=B[A],S=(O-q[0])/(R[0]-q[0]),P=(k)=>q[k]+S*(R[k]-q[k]),c=P(3)-P(2)>1?[[P(1),P(2)],[P(3),P(4)]]:[[P(1),P(4)]];for(let[k,u]of c)G([Z(O,k+0.25),Z(O,u-0.25)],4);for(let k of[-1,1]){let u=(I?1:-1)*k,l=O-u*4.1,f=k<0?P(1):P(3),g=k<0?P(2):P(4);N("stop",[Z(l,f+0.25),Z(l,g-0.25)])}}if(!I){let O=B.find((P)=>P[0]>=144),A=B.find((P)=>P[0]>=168),q=(O[2]+O[3])/2,R=(A[2]+A[3])/2,S=(P)=>Z(O[0]+(A[0]-O[0])*P,q+(R-q)*P);for(let P=1;P<11;P++){let c=P/11,[k,u]=S(c),l=c*1.75;K([[k-l,u+0.85],[k+l,u-0.85],[k+l,u-0.55],[k-l,u+1.15]],"#e2decd",0.158)}}}}function g5($,J){let{stroke:X,polygon:N,profile:G,atDistance:K,flat:H,quad:Q,beam:B}=J;for(let I of $.edges)X("seam",I);for(let I of $.observedEdges)X("curbJoint",I);for(let I of $.parking)N(I.ring,"#96948b",0.074);for(let I of $.bikes)N(I.ring,"#b2aa9b",0.074);for(let I of $.parking)for(let _ of I.rows)X("parking",_);for(let I of $.bikes)for(let[_,Z]of I.rows){let M=H(..._,0.73),V=H(...Z,0.73);B(H(..._,0.07),M,0.052,"#827e72"),B(M,V,0.052,"#a29e92"),B(V,H(...Z,0.07),0.052,"#827e72")}for(let I of $.stairs){let _=G(I.points,1.25),Z=_.at(-1).d,M=I.count||Math.max(2,Math.round(Z/0.43)),V=(L,C)=>[-1,1].map((O)=>H(L.x+O*L.nx*I.width/2,L.z+O*L.nz*I.width/2,C)),W=V(_[0],0.085),E;for(let L=1;L<=M;L++){let C=V(K(_,L*Z/M),0.085),O=Math.max(...[...W,...C].map((q)=>q[1])),A=([q,,R],S)=>[q,S,R];if(Q(A(W[0],O),A(W[1],O),A(C[1],O),A(C[0],O),L%2?"#b1aa97":"#b9b19e"),E!==void 0)Q(A(W[0],E),A(W[1],E),A(W[1],O),A(W[0],O),"#948d7c");E=O,W=C}}for(let I of $.fixtures){let[_,Z]=I.p;if(I.type==="bollard"){B(H(_,Z,0.04),H(_,Z,0.85),0.18,"#787971");continue}let[M,V]=I.dir,W=(E,L,C)=>H(_+E*M-L*V,Z+E*V+L*M,C);if(B(W(-3.4,0,0),W(-3.4,0,2.9),0.12,"#6f777a"),Q(W(-3.4,-0.05,1.7),W(-3.4,0.55,1.7),W(-3.4,0.55,2.85),W(-3.4,-0.05,2.85),"#c9cfd2"),B(W(-3.4,0.25,2.86),W(-3.4,0.25,2.98),0.62,"#3f6f9a"),I.shelter){for(let A of[-2.8,0,2.8])B(W(A,0.95,0),W(A,0.95,2.55),0.1,"#737a7d"),B(W(A,-0.19999999999999998,0),W(A,-0.19999999999999998,2.55),0.08,"#737a7d");let O=(A,q,R)=>W(A,q,R);Q(O(-3.1,-0.6,2.75),O(3.1,-0.6,2.75),O(3.1,1.2,2.75),O(-3.1,1.2,2.75),"#c8cbca"),Q(O(-3.1,-0.6,2.55),O(3.1,-0.6,2.55),O(3.1,1.2,2.55),O(-3.1,1.2,2.55),"#8e9394");for(let[A,q,R,S]of[[-3.1,-0.6,3.1,-0.6],[-3.1,1.2,3.1,1.2],[-3.1,-0.6,-3.1,1.2],[3.1,-0.6,3.1,1.2]])Q(O(A,q,2.55),O(R,S,2.55),O(R,S,2.75),O(A,q,2.75),"#aeb2b2");Q(W(-2.8,0.95,0.25),W(2.8,0.95,0.25),W(2.8,0.95,2.2),W(-2.8,0.95,2.2),"#93a3a6");for(let A of[0.83,1.0699999999999998])Q(W(2.15,A,0.1),W(2.8,A,0.1),W(2.8,A,2.1),W(2.15,A,2.1),"#d9dcd4");Q(W(2.15,0.83,2.1),W(2.8,0.83,2.1),W(2.8,1.0699999999999998,2.1),W(2.15,1.0699999999999998,2.1),"#9ea3a3")}if(I.bench||I.shelter)B(W(-1.6,0.55,0.46),W(1.6,0.55,0.46),0.38,"#8a8f90")}}var b3={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function H0($,J){if($.length<2)return $;let[X,N]=J||(([M,V])=>[V[1]-M[1],M[0]-V[0]])([$[0],$.at(-1)]),G=Math.hypot(X,N),K=X/G,H=N/G,Q=-H,B=K,I=0;for(let[M,V]of $)I+=M*K+V*H;I/=$.length;let _=$.map(([M,V])=>M*Q+V*B),Z=[Math.min(..._),Math.max(..._)];if($[0][0]*Q+$[0][1]*B>$.at(-1)[0]*Q+$.at(-1)[1]*B)Z.reverse();return Z.map((M)=>[I*K+M*Q,I*H+M*B])}function v5($,J,X=b3.crosswalk.depth,N){let{bar:G,gap:K}=b3.crosswalk,H=$.at(-1).d,Q=Math.floor((H+K)/(G+K)),B=(H-(Q-1)*(G+K))/2,I=[];for(let _=0;_<Q;_++){let Z=J($,B+_*(G+K)),[M,V]=N||[Z.nx,Z.nz],W=X/(2*Math.hypot(M,V));I.push([[-1,1].map((E)=>[Z.x+E*M*W,Z.z+E*V*W]),G])}return I}var Y7={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function W0({center:$,direction:J,length:X,movement:N}){let G=Math.hypot(...J),K=J[0]/G,H=J[1]/G;return Y7[N].map(([Q,B])=>[$[0]+X*(B*K+Q*H),$[1]+X*(B*H-Q*K)])}var J3="#eee9d9",x5="#c7c6b6",B0=new Map;function F8($){if(!B0.has($))B0.set($,[1,3,5].map((J)=>parseInt($.slice(J,J+2),16)/255));return B0.get($)}var f5="#6b6d6a",Q7="#999791";async function b5(){let $=U3("art/environment/city-first.webp"),[J,X,N,G]=await Promise.all([y2("art/3d/surfaces.json",{fetcher:O8}),y2("data/zhongguancun-avenue.json",{fetcher:O8}),j8((Q)=>V8($||"art/environment/city-preview.webp?v=16200",Q?{cache:"reload"}:void 0)),j8((Q)=>V8("art/environment/city-land.webp?v=2",Q?{cache:"reload"}:void 0))]);N.anisotropy=4,S1.envCityMap.value=N,N.userData.standIn=Boolean($),S1.envLandMap.value=G;let K=(Q)=>y2(Q,{read:"blob"}).then((B)=>new Response(B.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),H=A8.then(()=>Promise.all([K("art/3d/paving.bin.gz"),K("art/3d/bridge-decks.bin.gz"),y2("art/3d/footbridges.json")])).then(([Q,B,I])=>({packed:Q,deckBuffer:B,footbridges:I}));return{data:J,avenue:X,context:N,heavy:H}}function y5($,J,X,N,{data:G,avenue:K,context:H,heavy:Q},B){let I=H,{height:_}=J,Z=new T2.Group,M=new T2.Group,V=new T2.Group,W=new Map;$.add(Z,M),V.visible=!1,Z.add(V);let[E,L,C,O]=t8,A=new T2.PlaneGeometry(C-E,O-L,180,150);A.rotateX(-Math.PI/2),A.translate((C+E)/2,0,(L+O)/2);let q=A.attributes.position;for(let w=0;w<q.count;w++)q.setY(w,N(q.getX(w),q.getZ(w))-0.7);let R=new T2.ShaderMaterial({uniforms:J.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}",fragmentShader:`${Z8}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`}),S=new T2.Mesh(A,R);S.renderOrder=H5,$.add(S);let P=!1,c=0;if(I.userData.standIn)Q3.then(()=>j8(()=>V8("art/environment/city-preview.webp?v=16200"))).then((w)=>{if(w.anisotropy=4,S1.envCityMap.value===I)S1.envCityMap.value=w,X();I.dispose(),I=w},(w)=>console.warn("City map",w));function k(w){let s=o2().textureSize>=1024?6:3;if(P||w>s||Date.now()<c)return;P=!0,G3.then(()=>V8("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((N1)=>{N1.anisotropy=4,S1.envCityMap.value=N1,I.dispose(),X()},()=>{P=!1,c=Date.now()+30000})}let u=[],l=!1,g={data:G,roads:Z,sports:M,outer:S,guide:V,detail:k,setWide:(w)=>{l=w;for(let s of u)s.setWide(w)}};Promise.all([Q,S8()]).then(([w])=>m(w)).catch((w)=>console.error("Campus surfaces",w));function m({packed:w,deckBuffer:s,footbridges:N1}){function d(D,z,x,v,i,D1=0,M1=null){let Y1=D.id+":"+Math.floor(z[0]/175)+","+Math.floor(z[2]/175),a=W.get(Y1);if(!a)a={group:D,p:[],c:[],k:[],a:[]},W.set(Y1,a);if(a.p.push(...z,...x,...v),a.c.push(...i,...i,...i),a.k.push(D1,D1,D1),D===M)a.a.push(...M1?M1.flat():[0,0,0,0,0,0,0,0,0])}function W1(D,z,x){return[D,_(D,z)+x,z]}function $1(D,z,x,v,i,D1,M1=0,Y1=null){d(D,z,x,v,D1,M1,Y1&&[Y1[0],Y1[1],Y1[2]]),d(D,z,v,i,D1,M1,Y1&&[Y1[0],Y1[2],Y1[3]])}let I1={groundExtent:B?.groundExtent??{value:null},extentBounds:B?.bounds??{value:new T2.Vector4(0,0,1,1)}},h=2,V1={value:0},_1=new T2.Vector2,x1=(D)=>new T2.ShaderMaterial({side:T2.DoubleSide,uniforms:{...J.thematic,...I1,...D?{linePixel:V1}:{}},defines:{...B?.groundExtent?{GROUND_EXTENT:1}:{},...D?{LINES:1}:{}},...D?{transparent:!0,depthWrite:!1,blending:T2.CustomBlending,blendEquation:T2.AddEquation,blendSrc:T2.SrcAlphaFactor,blendDst:T2.OneMinusSrcAlphaFactor,blendSrcAlpha:T2.ZeroFactor,blendDstAlpha:T2.OneFactor}:{},vertexShader:`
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
    }`}),g1=x1(!1),r1=x1(!0);function k1(D,z,x){if(!x.isOrthographicCamera){V1.value=0;return}let v=D.getRenderTarget(),i=v?v.height:D.getDrawingBufferSize(_1).y;V1.value=(x.top-x.bottom)/x.zoom/Math.max(1,i)}function O1(D,z=2.4){let x=[],v=0;for(let i=1;i<D.length;i++){let[D1,M1]=D[i-1],[Y1,a]=D[i],P1=Y1-D1,T1=a-M1,f1=Math.hypot(P1,T1);if(f1<0.003)continue;let p1=Math.ceil(f1/z);for(let L1=0;L1<p1;L1++)x.push([D1+P1*L1/p1,M1+T1*L1/p1,v+f1*L1/p1]);v+=f1}if(v)x.push([...D.at(-1),v]);return x.map(([i,D1,M1],Y1)=>{let a=x[Math.max(0,Y1-1)],P1=x[Math.min(x.length-1,Y1+1)],T1=P1[0]-a[0],f1=P1[1]-a[1],p1=Math.hypot(T1,f1)||1;return{x:i,z:D1,d:M1,nx:-f1/p1,nz:T1/p1}})}function b(D,z,x){let v=D.x+z*D.nx,i=D.z+z*D.nz;return[v,x===null?_(v,i):x,i]}function b1(D,z,x){let v={};for(let i of["x","z","nx","nz","d"])v[i]=D[i]+(z[i]-D[i])*x;return v}function h1(D,z,x,v,i,D1,M1=0,Y1=null){let a=F8(i);for(let P1=1;P1<z.length;P1++){let T1=z[P1-1],f1=z[P1];if(f1.d<=T1.d)continue;for(let p1=T1.d;p1<f1.d-0.00001;){let L1=Y1?Y1[0]+Y1[1]:1,G1=p1-Math.floor((p1+0.0000001)/L1)*L1,A2=!Y1||G1<Y1[0]-0.0000001,U2=Y1?Math.min(f1.d,p1-G1+(A2?Y1[0]:L1)):f1.d;if(A2){let P2=b1(T1,f1,(p1-T1.d)/(f1.d-T1.d)),s1=b1(T1,f1,(U2-T1.d)/(f1.d-T1.d)),X2=[[P2,-1],[P2,1],[s1,1],[s1,-1]],I2=X2.map(([q2,H2])=>{let s2=b(q2,x+H2*v/2,null);return s2[1]+=D1,s2});$1(D,...I2,a,M1,D===M?X2.map(([q2,H2])=>[q2.nx*H2*v/2,0,q2.nz*H2*v/2]):null)}p1=U2}}}function v1(D,z,x,v,i){let D1=new T2.Vector3(...z),M1=new T2.Vector3(...x),Y1=M1.clone().sub(D1).normalize(),a=new T2.Vector3().crossVectors(Y1,Math.abs(Y1.y)>0.9?new T2.Vector3(1,0,0):new T2.Vector3(0,1,0)).normalize().multiplyScalar(v/2),P1=new T2.Vector3().crossVectors(Y1,a).normalize().multiplyScalar(v/2),T1=(G1)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([A2,U2])=>G1.clone().addScaledVector(a,A2).addScaledVector(P1,U2).toArray()),f1=T1(D1),p1=T1(M1),L1=F8(i);for(let G1=0;G1<4;G1++)$1(D,f1[G1],f1[(G1+1)%4],p1[(G1+1)%4],p1[G1],L1);$1(D,...p1,L1)}let $2=new DataView(w);for(let D=0;D<$2.byteLength;D+=14){let z=$2.getUint16(D+12,!0),x=[0,4,8].map((v)=>W1($2.getInt16(D+v,!0)/16,$2.getInt16(D+v+2,!0)/16,0.032));d(Z,...x,F8(z===1?f5:z===4?"#a09b90":Q7),z)}let Z2=new DataView(s);for(let D=0;D<Z2.byteLength;D+=40){if(Z2.getUint8(D+39))continue;let z=[0,12,24].map((x)=>[0,4,8].map((v)=>Z2.getFloat32(D+x+v,!0)));d(Z,...z,[36,37,38].map((x)=>Z2.getUint8(D+x)/255))}function J2(D,z){let x=1;while(x<D.length-1&&D[x].d<z)x++;let v=D[x-1],i=D[x];return b1(v,i,T2.MathUtils.clamp((z-v.d)/(i.d-v.d),0,1))}function M2(D,z,x=0){let v=b3[D];h1(Z,z,x,v.width,v.color||J3,v.lift??0.158,0,v.pattern)}function K2(D,z,x){for(let[v,i]of v5(O1(H0(D,x),1),J2,z,x))h1(Z,O1(v,1),0,i,"#dedbcc",0.162)}function W2(D,z,x){let v=T2.ShapeUtils.triangulateShape(D.map(([i,D1])=>new T2.Vector2(i,D1)),[]);for(let i of v)d(Z,...i.map((D1)=>W1(...D[D1],x)),F8(z))}let N2=K.sections,Z1=(D)=>K.openings.some(([z,x])=>D>=z&&D<=x);function F1(D,z,x){return W1(D,z,x)}function J1(D,z){if(z<N2[0][0]||z>N2.at(-1)[0])return!1;let x=Math.min(N2.length-1,Math.round((z-N2[0][0])/2));return D>=N2[x][1]-0.45&&D<=N2[x][3]+0.45}function j1(D,z){let x=D.findIndex((M1)=>M1[0]>=z);if(x<=0)return x===0?D[0]:D.at(-1);let v=D[x-1],i=D[x],D1=(z-v[0])/(i[0]-v[0]);return v.map((M1,Y1)=>M1+(i[Y1]-M1)*D1)}let c1=K.junction.verges;for(let D=1;D<N2.length;D++){let[z,x,,v]=N2[D-1],[i,D1,,M1]=N2[D];if(z<c1[0][0]||i>c1.at(-1)[0]||Z1((z+i)/2))continue;let[,Y1,a]=j1(c1,z),[,P1,T1]=j1(c1,i);for(let[f1,p1,L1,G1]of[[Y1,x,D1,P1],[v,a,T1,M1]])$1(Z,W1(f1,z,0.052),W1(p1,z,0.052),W1(L1,i,0.052),W1(G1,i,0.052),F8("#9a958b"),2)}for(let D of K.sides){let z=O1(D.points,1.7),x=D.kind==="footway",v=D.kind==="cycleway";h1(Z,z,0,x?2.45:v?3.1:4.4,x?"#9c968c":v?"#878883":f5,0.067,x?2:1)}for(let D=1;D<N2.length;D++){let[z,x,v,i]=N2[D-1],[D1,M1,Y1,a]=N2[D],P1=(T1,f1,p1,L1,G1,A2,U2)=>{let P2=Math.max(1,Math.ceil(Math.max(Math.abs(f1-T1),Math.abs(p1-L1))/2));for(let s1=0;s1<P2;s1++){let X2=s1/P2,I2=(s1+1)/P2;$1(Z,F1(T1+(f1-T1)*X2,z,G1),F1(T1+(f1-T1)*I2,z,G1),F1(L1+(p1-L1)*I2,D1,G1),F1(L1+(p1-L1)*X2,D1,G1),F8(A2),U2)}};if(P1(x,v,Y1,M1,0.09,"#767875",1),P1(v,i,a,Y1,0.09,"#777975",1),!Z1((z+D1)/2))P1(v-0.22,v+0.22,Y1+0.22,Y1-0.22,0.16,"#c2baa1",0),P1(x-0.16,x+0.1,M1+0.1,M1-0.16,0.12,"#a8a596",0),P1(i-0.1,i+0.16,a+0.16,a-0.1,0.12,"#a8a596",0);if(D%28===0&&!Z1(z))for(let[T1,f1]of[[(x+v)/2,1],[(v+i)/2,-1]]){let p1=(G1,A2)=>W1(T1+A2,z+f1*G1,0.18),L1=F8("#afd6d9");$1(V,p1(-1.9,-0.18),p1(-1.9,0.18),p1(0.3,0.18),p1(0.3,-0.18),L1),d(V,p1(0.3,-0.72),p1(0.3,0.72),p1(2,0),L1)}}function a1(D){let z=K.openings.find(([i,D1])=>D>=i&&D<=D1),[x,v]=z?[z[0]-20,z[1]+20]:[D-12,D+12];return[j1(N2,v)[2]-j1(N2,x)[2],v-x]}for(let D of K.markings)if(D.type==="crosswalk"){let z=D.points.reduce((x,v)=>x+v[1],0)/D.points.length;K2(D.points,D.depth,a1(z))}else if(D.type==="arrow")W2(W0(D),J3,0.16);else M2(D.type,O1(D.points,1.4));let C2={profile:O1,atDistance:J2,flat:W1,crossing:K2,polygon:W2,link:(D,z,x,v)=>h1(Z,O1(D,1.8),0,z,x,0.068,v),stroke:(D,z)=>M2(D,O1(z,1.4)),beam:(D,z,x,v)=>v1(Z,D,z,x,v),quad:(D,z,x,v,i)=>$1(Z,D,z,x,v,F8(i)),band:(D,z,x,v,i,D1,M1)=>{let Y1=Math.max(1,Math.ceil(Math.max(Math.hypot(z[0]-D[0],z[1]-D[1]),Math.hypot(x[0]-v[0],x[1]-v[1]))/2)),a=(P1,T1,f1)=>W1(P1[0]+(T1[0]-P1[0])*f1/Y1,P1[1]+(T1[1]-P1[1])*f1/Y1,D1);for(let P1=0;P1<Y1;P1++)$1(Z,a(D,z,P1),a(D,z,P1+1),a(v,x,P1+1),a(v,x,P1),F8(i),M1)},guideArrow:(D,z)=>{let x=W0({center:D,direction:z,length:3.6,movement:"through"}),v=T2.ShapeUtils.triangulateShape(x.map(([i,D1])=>new T2.Vector2(i,D1)),[]);for(let i of v)d(V,...i.map((D1)=>W1(...x[D1],0.18)),F8("#afd6d9"))}};w5(G.citySections,C2),g5(G.campusStreets,C2);function U(D,z){return G.citySections.some((x)=>{let[v,i]=x.axis==="x"?[D,z]:[z,D];if(v<x.sections[0][0]||v>x.sections.at(-1)[0])return!1;let[,D1,,,M1]=j1(x.sections,v);return i>=D1-1&&i<=M1+1&&x.crossingStations.some((Y1)=>Math.abs(Y1-v)<9)})}function F(D,z){return G.citySections.some((x)=>{let[v,i]=x.axis==="x"?[D,z]:[z,D];if(v<x.sections[0][0]||v>x.sections.at(-1)[0])return!1;let[,D1,,,M1]=j1(x.sections,v);return i>=D1-6&&i<=M1+6})}let p=K.markings.filter((D)=>D.type==="crosswalk").map((D)=>{let z=D.points.reduce((x,v)=>x+v[1],0)/D.points.length;return H0(D.points,a1(z))}),A1=(D,z)=>p.some(([x,v])=>{let i=v[0]-x[0],D1=v[1]-x[1],M1=Math.max(0,Math.min(1,((D-x[0])*i+(z-x[1])*D1)/(i*i+D1*D1)));return Math.hypot(x[0]+i*M1-D,x[1]+D1*M1-z)<5});for(let{p:D,axis:z,width:x,marked:v}of G.crossings){let[i,D1]=D,[M1,Y1]=z,a=-Y1,P1=M1;if(J1(i,D1)||A1(i,D1)||U(i,D1)||v==="location only"&&F(i,D1))continue;K2([[i-a*x/2,D1-P1*x/2],[i+a*x/2,D1+P1*x/2]],3.3)}for(let D of G.imagePaint.filter((z)=>!J1(...z.points[0])))h1(Z,O1(D.points),0,D.width,D.color,0.121);for(let[,D]of G.curbs){let z=O1(D,1);for(let x=1;x<z.length;x++){let v=z[x-1],i=z[x];v1(Z,[v.x,_(v.x,v.z)+0.12,v.z],[i.x,_(i.x,i.z)+0.12,i.z],0.145,"#bab6a6")}}let U1=[];for(let{p:D,axis:z,width:x}of G.signals){if(U1.some((P1)=>Math.hypot(P1[0]-D[0],P1[1]-D[1])<9))continue;U1.push(D);let[v,i]=z,D1=D[1]+v*(x/2+0.8),M1=D[0]-i*(x/2+0.8);if(J1(...D)){let[,P1,,T1]=j1(N2,D1);M1=i>0?P1-0.7:T1+0.7}let Y1=_(M1,D1);v1(Z,[M1,Y1,D1],[M1,Y1+4.5,D1],0.14,x5);let a=[M1+i*2.8,Y1+4.35,D1-v*2.8];v1(Z,[M1,Y1+4.35,D1],a,0.13,x5),v1(Z,[a[0],a[1]-0.72,a[2]],a,0.3,"#404845");for(let P1=0;P1<3;P1++){let T1=[a[0]-v*0.17,a[1]-0.13-0.23*P1,a[2]-i*0.17];v1(Z,T1,[T1[0]-v*0.05,T1[1],T1[2]-i*0.05],0.13,["#ad7465","#a79764","#688b75"][P1])}}let r=N,H1={walk:F8("#8f928e"),fascia:F8("#bec1c0"),soffit:F8("#959a9a"),panel:F8("#c9cbc8"),inner:F8("#b3b5b2"),rail:"#7d878b",pier:"#c2bfb7",tread:F8("#aaa79e"),riser:F8("#8e8b83")},B1=0.9,o1=1.15,z1=(D,z,x)=>[D[0]+z[0]*x,D[1]+z[1]*x],X1=(D,z)=>{let x=z[0]-D[0],v=z[1]-D[1],i=Math.hypot(x,v)||1;return[x/i,v/i]},n=(D,z)=>[D[0],z,D[1]];function Y2(D,z,x,v,i){let D1=[i[0]*0.08,i[1]*0.08],Y1=[D[0]-D1[0],D[1]-D1[1]],a=[z[0]-D1[0],z[1]-D1[1]],P1=[D[0]+D1[0],D[1]+D1[1]],T1=[z[0]+D1[0],z[1]+D1[1]];$1(Z,n(P1,x-B1*0.5),n(T1,v-B1*0.5),n(T1,v+0.3),n(P1,x+0.3),H1.panel),$1(Z,n(Y1,x),n(a,v),n(a,v+0.3),n(Y1,x+0.3),H1.inner),$1(Z,n(P1,x+0.3),n(T1,v+0.3),n(a,v+0.3),n(Y1,x+0.3),H1.panel);let f1=Math.hypot(z[0]-D[0],z[1]-D[1]),p1=Math.max(1,Math.round(f1/1.5));for(let L1=0;L1<=p1;L1++){let G1=L1/p1,A2=x+(v-x)*G1,U2=D[0]+(z[0]-D[0])*G1,P2=D[1]+(z[1]-D[1])*G1;v1(Z,[U2,A2+0.3,P2],[U2,A2+o1,P2],0.06,H1.rail)}for(let L1 of[0.7,o1])v1(Z,[D[0],x+L1,D[1]],[z[0],v+L1,z[1]],L1===o1?0.07:0.045,H1.rail)}function F2(D,z,x,v,i,D1=[!0,!0],M1=B1){let Y1=X1(D,z),a=[-Y1[1],Y1[0]],P1=i/2,T1=[D[0]+a[0]*P1,D[1]+a[1]*P1],f1=[D[0]-a[0]*P1,D[1]-a[1]*P1],p1=[z[0]+a[0]*P1,z[1]+a[1]*P1],L1=[z[0]-a[0]*P1,z[1]-a[1]*P1];$1(Z,n(T1,x),n(p1,v),n(L1,v),n(f1,x),H1.walk),$1(Z,n(T1,x-M1),n(p1,v-M1),n(L1,v-M1),n(f1,x-M1),H1.soffit);for(let[G1,A2]of[[T1,p1],[f1,L1]])$1(Z,n(G1,x),n(A2,v),n(A2,v-M1),n(G1,x-M1),H1.fascia);if(D1[0])Y2(T1,p1,x,v,a);if(D1[1])Y2(f1,L1,x,v,[-a[0],-a[1]])}function Q2(D,z,x,v,i=B1){let D1=[-z[1],z[0]],M1=v/2,Y1=[D[0]+D1[0]*M1,D[1]+D1[1]*M1],a=[D[0]-D1[0]*M1,D[1]-D1[1]*M1];return $1(Z,n(Y1,x),n(a,x),n(a,x-i),n(Y1,x-i),H1.fascia),[Y1,a]}function n2(D,z,x=0.7){let v=r(D[0],D[1]);if(z-v<0.3)return;v1(Z,[D[0],v,D[1]],[D[0],z,D[1]],x,H1.pier)}for(let D of N1?.bridges||[]){let z=D.width,x=-1/0;for(let Y1 of D.decks)for(let a=1;a<Y1.length;a++)for(let P1=0;P1<=1;P1+=0.05){let T1=Y1[a-1][0]+(Y1[a][0]-Y1[a-1][0])*P1,f1=Y1[a-1][1]+(Y1[a][1]-Y1[a-1][1])*P1;x=Math.max(x,r(T1,f1))}let v=x+5+B1,i=(Y1)=>Y1[0].toFixed(1)+","+Y1[1].toFixed(1),D1=new Map;for(let Y1 of D.flights){if(!D1.has(i(Y1.at)))D1.set(i(Y1.at),[]);D1.get(i(Y1.at)).push(Y1)}let M1=new Map;for(let Y1 of D.decks)for(let a of[Y1[0],Y1.at(-1)])M1.set(i(a),(M1.get(i(a))||0)+1);for(let Y1 of D.decks)for(let a=1;a<Y1.length;a++){let P1=Y1[a-1],T1=Y1[a],f1=X1(P1,T1),p1=[-f1[1],f1[0]],L1=[!1,!1];for(let[G1,A2,U2]of[[P1,-1,!0],[T1,1,!1]]){if(U2?a!==1:a!==Y1.length-1)continue;let P2=D1.get(i(G1))||[],s1=M1.get(i(G1))>1,X2=P2.length?Math.max(...P2.map((H2)=>H2.width))+0.3:s1?z/2:0.4,I2=z1(G1,f1,A2*X2);if(F2(U2?I2:G1,U2?G1:I2,v,v,z,[!P2.some((H2)=>H2.dir[0]*p1[0]+H2.dir[1]*p1[1]>0.5),!P2.some((H2)=>H2.dir[0]*p1[0]+H2.dir[1]*p1[1]<-0.5)]),!s1){let[H2,s2]=Q2(I2,f1,v,z);if(!P2.some((b2)=>b2.dir[0]*f1[0]*A2+b2.dir[1]*f1[1]*A2>0.5))Y2(H2,s2,v,v,[f1[0]*A2,f1[1]*A2])}let q2=r(G1[0],G1[1]);v1(Z,[G1[0]-p1[0]*z*0.25,q2,G1[1]-p1[1]*z*0.25],[G1[0]-p1[0]*z*0.25,v-B1,G1[1]-p1[1]*z*0.25],0.8,H1.pier),v1(Z,[G1[0]+p1[0]*z*0.25,q2,G1[1]+p1[1]*z*0.25],[G1[0]+p1[0]*z*0.25,v-B1,G1[1]+p1[1]*z*0.25],0.8,H1.pier),v1(Z,[G1[0]-p1[0]*z*0.42,v-B1-0.35,G1[1]-p1[1]*z*0.42],[G1[0]+p1[0]*z*0.42,v-B1-0.35,G1[1]+p1[1]*z*0.42],0.7,H1.pier)}if(F2(P1,T1,v,v,z),a<Y1.length-1){let G1=z/2,A2=T1,U2=[[-G1,-G1],[G1,-G1],[G1,G1],[-G1,G1]].map(([P2,s1])=>[A2[0]+f1[0]*P2+p1[0]*s1,A2[1]+f1[1]*P2+p1[1]*s1]);$1(Z,...U2.map((P2)=>n(P2,v+0.004)),H1.walk),$1(Z,...U2.map((P2)=>n(P2,v-B1)),H1.soffit)}}for(let Y1 of D.flights){let{dir:a,width:P1}=Y1,T1=D.decks.find((x2)=>i(x2[0])===i(Y1.at)||i(x2.at(-1))===i(Y1.at)),f1=T1?i(T1[0])===i(Y1.at)?X1(T1[1],T1[0]):X1(T1.at(-2),T1.at(-1)):a,L1=Math.abs(a[0]*-f1[1]+a[1]*f1[0])>0.5?z1(z1(Y1.at,f1,P1/2+0.15),a,z/2):z1(Y1.at,a,P1+0.3),G1=z1(L1,a,14),A2=v-r(G1[0],G1[1]),U2=Math.max(4,Math.round(A2/0.155)),P2=A2/U2,s1=0.3,X2=Math.floor(U2/2),I2=1.6,q2=(x2)=>x2*s1+(x2>X2?I2-s1:0),H2=[-a[1],a[0]],s2=P1/2,b2=(x2,i2,e)=>[L1[0]+a[0]*x2+H2[0]*s2*e,i2,L1[1]+a[1]*x2+H2[1]*s2*e];for(let x2=0;x2<U2;x2++){let i2=v-(x2+1)*P2,e=q2(x2),E1=x2===X2-1?q2(x2)+I2:q2(x2)+s1;$1(Z,b2(e,i2+P2,-1),b2(e,i2+P2,1),b2(e,i2,1),b2(e,i2,-1),H1.riser),$1(Z,b2(e,i2,-1),b2(e,i2,1),b2(E1,i2,1),b2(E1,i2,-1),H1.tread)}let u2=q2(U2-1)+s1;for(let x2 of[-1,1]){let i2=[L1[0]+H2[0]*s2*x2,L1[1]+H2[1]*s2*x2],e=[i2[0]+a[0]*u2,i2[1]+a[1]*u2];$1(Z,n(i2,v),n(e,v-A2+P2),n(e,v-A2-0.35),n(i2,v-0.75),H1.fascia),Y2(i2,e,v,v-A2+P2,[H2[0]*x2,H2[1]*x2])}$1(Z,b2(0,v-0.75,-1),b2(0,v-0.75,1),b2(u2,v-A2-0.35,1),b2(u2,v-A2-0.35,-1),H1.soffit);let N8=z1(L1,a,q2(X2)+I2/2);n2(N8,v-A2/2-0.3,0.5)}for(let Y1 of D.ramps){let{points:a,width:P1}=Y1,T1=[0];for(let G1=1;G1<a.length;G1++)T1.push(T1[G1-1]+Math.hypot(a[G1][0]-a[G1-1][0],a[G1][1]-a[G1-1][1]));let f1=r(...a.at(-1))+0.05,p1=T1.at(-1),L1=(G1)=>v+(f1-v)*G1/p1;for(let G1=1;G1<a.length;G1++){let A2=a[G1-1],U2=a[G1],P2=L1(T1[G1-1]),s1=L1(T1[G1]),X2=Math.max(0.45,Math.min(B1,Math.min(P2,s1)-r(...U2)));if(F2(A2,U2,P2,s1,P1,[!0,!0],Math.min(P2,s1)-Math.max(r(...A2),r(...U2))<1.6?Math.max(P2,s1)-Math.min(r(...A2),r(...U2)):X2),G1<a.length-1){let I2=X1(A2,U2),q2=U2,H2=P1/2,s2=[[q2[0]-I2[0]*H2-I2[1]*H2,q2[1]-I2[1]*H2+I2[0]*H2],[q2[0]+I2[0]*H2-I2[1]*H2,q2[1]+I2[1]*H2+I2[0]*H2],[q2[0]+I2[0]*H2+I2[1]*H2,q2[1]+I2[1]*H2-I2[0]*H2],[q2[0]-I2[0]*H2+I2[1]*H2,q2[1]-I2[1]*H2-I2[0]*H2]];$1(Z,...s2.map((b2)=>n(b2,s1+0.005)),H1.walk)}}for(let G1 of Y1.columns||[]){let A2=0,U2=1/0;for(let X2=0;X2<a.length;X2++){let I2=Math.hypot(a[X2][0]-G1[0],a[X2][1]-G1[1]);if(I2<U2)U2=I2,A2=X2}let P2=0,s1=1/0;for(let X2=1;X2<a.length;X2++){let I2=a[X2-1],q2=a[X2],H2=q2[0]-I2[0],s2=q2[1]-I2[1],b2=Math.hypot(H2,s2)||1,u2=Math.max(0,Math.min(1,((G1[0]-I2[0])*H2+(G1[1]-I2[1])*s2)/(b2*b2))),N8=Math.hypot(I2[0]+H2*u2-G1[0],I2[1]+s2*u2-G1[1]);if(N8<s1)s1=N8,P2=T1[X2-1]+b2*u2}if(L1(P2)-r(G1[0],G1[1])>1.8)n2(G1,L1(P2)-B1,0.55)}}}for(let[D,z]of G.sportsPaint)h1(M,O1(z,1.65),0,D,J3,0.082);for(let[D,z,x,v]of G.goals){let i=_((D[0]+z[0])/2,(D[1]+z[1])/2)+0.055,D1=(M1,Y1,a=0)=>[M1[0]-x[0]*a,i+Y1,M1[1]-x[1]*a];for(let M1 of[D,z])v1(M,D1(M1,0),D1(M1,v),0.1,J3),v1(M,D1(M1,v),D1(M1,v*0.77,1.1),0.07,J3),v1(M,D1(M1,v*0.77,1.1),D1(M1,0,1.5),0.07,J3);v1(M,D1(D,v),D1(z,v),0.1,J3),v1(M,D1(D,v*0.77,1.1),D1(z,v*0.77,1.1),0.07,J3)}let w1=new Map;for(let D of W.values()){if(!w1.has(D.group))w1.set(D.group,[]);w1.get(D.group).push({position:D.p,tint:D.c,surface:D.k,...D.group===M?{across:D.a}:{}})}for(let[D,z]of w1)u.push(D===M?T3(D,r1,z,{position:3,tint:3,surface:1,across:3}):T3(D,g1,z,{position:3,tint:3,surface:1}));M.traverse((D)=>{if(D.isMesh)D.onBeforeRender=k1});for(let D of u)D.setWide(l);for(let D of[Z,M])D.traverse((z)=>{if(z.isMesh)z.renderOrder=g3});W.clear(),X()}return g}import*as O3 from"three";function u5($,J,X,N,G,K,H,Q=[]){let B=window.CAMPUS,I=[],_=new O3.Vector3,Z=null;function M(h){if(!H||h.button>0)return;Z={id:h.currentTarget.dataset.id,x:h.clientX,y:h.clientY,pointer:h.pointerId},H.dispatchEvent(new PointerEvent("pointerdown",h)),h.preventDefault()}addEventListener("pointerup",(h)=>{if(!Z||h.pointerId!==Z.pointer)return;let{id:V1,x:_1,y:x1}=Z;if(Z=null,V1&&Math.hypot(h.clientX-_1,h.clientY-x1)<6)setTimeout(()=>G(V1))},!0),addEventListener("pointercancel",()=>{Z=null});let V=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function W(h){let V1=J.get(h.id);if(V1){let x1=h.campus==="thu"&&h.point;return new O3.Vector3(x1?x1[0]:V1.origin[0],V1.bounds[4]+1.3,x1?x1[1]:V1.origin[2])}let _1=h.point;if(!_1){let x1=(h.x-B.screenOrigin[0])/2.1213203436,g1=(h.y-B.screenOrigin[1])/1.0606601718;_1=[(x1+g1)/2,(g1-x1)/2]}return new O3.Vector3(_1[0],N.height(..._1)+0.5,_1[1])}let E={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},L=Object.fromEntries(Object.entries(E).filter(([,h])=>h)),C=new Map;for(let h of $.values()){let V1=W(h);if(!Number.isFinite(V1.x)||!Number.isFinite(V1.z))continue;let _1=V.indexOf(h.district);C.set(h.id,{id:h.id,name:h.name,short:L[h.id],district:h.district,pt:V1,rank:X.has(h.id)||h.major?-1:_1<0?6:_1,known:!["未命名","待核","未核名","地图单体"].some((x1)=>h.name.includes(x1)),source:h.source,title:[h.name,...h.aliases||[]].join(" · ")})}let O=new Map,A=new Map,q=(h,V1)=>Math.floor(h/30)+","+Math.floor(V1/30);for(let h of C.values()){let V1=q(h.pt.x,h.pt.z);if(!A.has(V1))A.set(V1,[]);A.get(V1).push(h)}for(let h of C.values()){let V1=Math.floor(h.pt.x/30),_1=Math.floor(h.pt.z/30);for(let x1=-1;x1<=1;x1++)for(let g1=-1;g1<=1;g1++)for(let r1 of A.get(V1+x1+","+(_1+g1))||[]){if(r1===h||h.name.length<2||r1.name.length<2||!(h.name.includes(r1.name)||r1.name.includes(h.name)))continue;if((h.pt.x-r1.pt.x)**2+(h.pt.z-r1.pt.z)**2>900)continue;if(!O.has(h.id))O.set(h.id,[]);O.get(h.id).push(r1.id)}}let R=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],S=[...C.values()].sort((h,V1)=>h.rank-V1.rank),P=R.map(([h,V1])=>C.has(h)?{...C.get(h),name:V1||C.get(h).name,priority:!0}:null).filter(Boolean),c=new Set(P.map((h)=>h.id)),k=S.filter((h)=>$.get(h.id)?.major&&!c.has(h.id)),u=420,l={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},f=[...C.values()].filter((h)=>h.known&&((h.id in E)||(h.district in l))&&!c.has(h.id)&&h.name.length>=2&&h.name.length<=12).map((h)=>({...h,weight:h.id in E?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(h.name)?0.8:l[h.district]})),g=N.info.labels.map(([h,V1,_1])=>({pt:new O3.Vector3(h,_1-N.info.datum+0.12,V1),n:_1,name:_1+" m"})),m=N.info.laser.map(([h,V1,_1,x1,g1,r1,k1])=>({pt:new O3.Vector3(h,N.height(h,V1)+0.3,V1),name:_1.toFixed(2)+" m · "+x1,title:g1+" · "+r1+" · "+k1})),w=new Map,s=4,N1=[],d=0;function W1(h){let V1=performance.now();if(V1-d<300)return;d=V1;let _1=h.getBoundingClientRect();N1=[];for(let x1 of Q){let g1=x1.getBoundingClientRect();if(g1.width&&g1.height&&!x1.closest("[hidden]"))N1.push([g1.left-_1.left,g1.top-_1.top,g1.right-_1.left,g1.bottom-_1.top])}}function $1(h,V1,_1,x1,g1,r1){let k1=h-_1/2-s,O1=h+_1/2+s,b=V1-x1-2,b1=V1+2;if(k1<0||O1>g1||b<0)return!1;return!N1.some(([h1,v1,$2,Z2])=>k1<$2&&O1>h1&&b<Z2&&b1>v1)}function I1(h,V1,_1,x1,g1){W1(V1);let{clientWidth:r1,clientHeight:k1}=V1,O1=g1.density==="major",b=[],b1=new Set,h1=new Set,v1=0,$2=r1<600,Z2=r1<600?12:28,J2=r1<600?42:55;function M2(J1,j1,c1=!1){if(!J1)return;if(_.copy(J1.pt),g1.flat&&j1==="name")_.y=N.height(_.x,_.z)+0.5;if(_.project(h),_.z<-1||_.z>1||Math.abs(_.x)>1||_.y<-1||!c1&&_.y>1)return;let a1=j1==="minor";if(a1)j1="name";let C2=a1?$2?10:12:j1==="name"?$2?10.5:13:j1==="zone"?12:6.5,U=j1==="name"?c1?18:6:16,F=(_.x+1)*r1/2,p=c1?Math.max(40,(1-_.y)*k1/2):(1-_.y)*k1/2,A1=(J1.name.length*C2+U)/2,U1=j1==="name"?"marker"+(J1.id===x1?" selected":a1?" minor":""):"height-label "+j1,r=U1+(innerWidth>730?"|w|":"|n|")+J1.name,H1=w.get(r),B1=H1?H1[0]/2+s:A1;if(F<B1||F>r1-B1||p<(H1?H1[1]+2:23)||p<23||p>k1-8||H1&&!$1(F,p,H1[0],H1[1],r1,k1))return;if(!c1&&O1&&j1==="name"&&(p<Math.min(80,k1*0.16)||p>k1-Math.min(95,k1*0.12)))return;let o1=a1?6:O1?Z2:4,z1=a1?26:O1?J2:25;if(!c1&&(b1.has(J1.name)||O.get(J1.id)?.some((Q2)=>h1.has(Q2))||b.some(([Q2,n2,w1])=>Math.abs(Q2-F)<w1+A1+o1&&Math.abs(n2-p)<z1)))return;let X1=I[v1];if(!X1)X1=document.createElement("button"),X1.type="button",X1.onpointerdown=M,X1.onclick=(Q2)=>{if((!H||Q2.detail===0)&&X1.dataset.id)G(X1.dataset.id)},I.push(X1),K.append(X1);if(v1++,X1.hidden)X1.hidden=!1;if(X1.className!==U1)X1.className=U1;if(X1.textContent!==J1.name)X1.textContent=J1.name;if(!H1){let Q2=[X1.offsetWidth,X1.offsetHeight];if(Q2[0]>0){if(w.set(r,Q2),!$1(F,p,Q2[0],Q2[1],r1,k1)){X1.hidden=!0,v1--;return}}}let n=J1.title||J1.name,Y2=J1.id||"",F2=j1==="name"?0:-1;if(X1.title!==n)X1.title=n;if(X1.dataset.id!==Y2)X1.dataset.id=Y2;if(X1.tabIndex!==F2)X1.tabIndex=F2;if(X1.style.translate=Math.round(F)+"px "+Math.round(p)+"px",b.push([F,p,A1]),j1==="name"){if(b1.add(J1.name),J1.id)h1.add(J1.id)}}let K2=g1.density!=="none";if(K2&&g1.zones)for(let J1 of g1.zones)M2(J1,"zone");if(K2){let J1=C.get(x1),j1=g1.focusPin?.id===x1?g1.focusPin.pt:null,c1=J1&&g1.top?.(x1);M2(J1&&j1?{...J1,pt:j1}:J1&&c1>J1.pt.y-1.3?{...J1,pt:J1.pt.clone().setY(c1+1.3)}:J1,"name",!0)}if(g1.laser)for(let J1 of m)M2(J1,"laser");if(g1.contours){for(let J1 of g)if(J1.n%g1.interval===0)M2(J1,"contour")}let W2=J.get(x1)?.bounds||$.get(x1)?.bounds,N2=W2?(J1)=>J1.x>W2[0]-4&&J1.x<W2[3]+4&&J1.z>W2[2]-4&&J1.z<W2[5]+4:()=>!1,Z1=S;if(g1.density==="major"){for(let J1 of k)_.copy(J1.pt).project(h),J1.distance=_.x**2+_.y**2;Z1=[...P,...k.sort((J1,j1)=>J1.distance-j1.distance)]}let F1=Math.max(4,Math.min(10,Math.round(r1*k1/60000)+1));if(K2)for(let J1 of Z1){if(g1.density==="major"&&b1.size>=F1)break;if(!J1.known||J1.id===x1||N2(J1.pt)||!J1.priority&&(_1>680&&J1.rank>4||_1>350&&J1.rank>7))continue;M2(J1,"name")}if(K2&&g1.density==="major"&&_1<u){let J1=_1*1.3,j1=g1.center?.x??0,c1=g1.center?.z??0,a1=[];for(let F of f){if(_1>260&&F.weight>0.3||Math.abs(F.pt.x-j1)>J1||Math.abs(F.pt.z-c1)>J1||h1.has(F.id)||F.id===x1||N2(F.pt))continue;if(_.copy(F.pt).project(h),Math.abs(_.x)>0.92||Math.abs(_.y)>0.92)continue;a1.push([F.weight+Math.hypot(_.x,_.y*0.8),F])}a1.sort((F,p)=>F[0]-p[0]);let C2=r1<600?5:9,U=0;for(let[,F]of a1){if(U>=C2)break;let p=v1;if(M2(F.short?{...F,name:F.short}:F,"minor"),v1>p)U++}}for(let J1=v1;J1<I.length;J1++)if(!I[J1].hidden)I[J1].hidden=!0}return{render:I1,anchor:W}}import{Controls as H7,MOUSE as F3,Quaternion as h5,Spherical as p5,TOUCH as A3,Vector2 as m8,Vector3 as i8,Plane as W7,Ray as B7,MathUtils as V7}from"three";var m5={type:"change"},M0={type:"start"},d5={type:"end"},y3=new B7,c5=new W7,M7=Math.cos(70*V7.DEG2RAD),M8=new i8,z8=2*Math.PI,t2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},V0=0.000001;class N0 extends H7{constructor($,J=null){super($,J);if(this.state=t2.NONE,this.enabled=!0,this.target=new i8,this.cursor=new i8,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:F3.ROTATE,MIDDLE:F3.DOLLY,RIGHT:F3.PAN},this.touches={ONE:A3.ROTATE,TWO:A3.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new i8,this._lastQuaternion=new h5,this._lastTargetPosition=new i8,this._quat=new h5().setFromUnitVectors($.up,new i8(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new p5,this._sphericalDelta=new p5,this._scale=1,this._panOffset=new i8,this._rotateStart=new m8,this._rotateEnd=new m8,this._rotateDelta=new m8,this._panStart=new m8,this._panEnd=new m8,this._panDelta=new m8,this._dollyStart=new m8,this._dollyEnd=new m8,this._dollyDelta=new m8,this._dollyDirection=new i8,this._mouse=new m8,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=U7.bind(this),this._onPointerDown=N7.bind(this),this._onPointerUp=G7.bind(this),this._onContextMenu=E7.bind(this),this._onMouseWheel=_7.bind(this),this._onKeyDown=O7.bind(this),this._onTouchStart=A7.bind(this),this._onTouchMove=F7.bind(this),this._onMouseDown=D7.bind(this),this._onMouseMove=I7.bind(this),this._interceptControlDown=P7.bind(this),this._interceptControlUp=L7.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(m5),this.update(),this.state=t2.NONE}update($=null){let J=this.object.position;if(M8.copy(J).sub(this.target),M8.applyQuaternion(this._quat),this._spherical.setFromVector3(M8),this.autoRotate&&this.state===t2.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let X=this.minAzimuthAngle,N=this.maxAzimuthAngle;if(isFinite(X)&&isFinite(N)){if(X<-Math.PI)X+=z8;else if(X>Math.PI)X-=z8;if(N<-Math.PI)N+=z8;else if(N>Math.PI)N-=z8;if(X<=N)this._spherical.theta=Math.max(X,Math.min(N,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(X+N)/2?Math.max(X,this._spherical.theta):Math.min(N,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let G=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let K=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),G=K!=this._spherical.radius}if(M8.setFromSpherical(this._spherical),M8.applyQuaternion(this._quatInverse),J.copy(this.target).add(M8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let K=null;if(this.object.isPerspectiveCamera){let H=M8.length();K=this._clampDistance(H*this._scale);let Q=H-K;this.object.position.addScaledVector(this._dollyDirection,Q),this.object.updateMatrixWorld(),G=!!Q}else if(this.object.isOrthographicCamera){let H=new i8(this._mouse.x,this._mouse.y,0);H.unproject(this.object);let Q=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),G=Q!==this.object.zoom;let B=new i8(this._mouse.x,this._mouse.y,0);B.unproject(this.object),this.object.position.sub(B).add(H),this.object.updateMatrixWorld(),K=M8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(K!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(K).add(this.object.position);else if(y3.origin.copy(this.object.position),y3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(y3.direction))<M7)this.object.lookAt(this.target);else c5.setFromNormalAndCoplanarPoint(this.object.up,this.target),y3.intersectPlane(c5,this.target)}else if(this.object.isOrthographicCamera){let K=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),K!==this.object.zoom)this.object.updateProjectionMatrix(),G=!0}if(this._scale=1,this._performCursorZoom=!1,G||this._lastPosition.distanceToSquared(this.object.position)>V0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>V0||this._lastTargetPosition.distanceToSquared(this.target)>V0)return this.dispatchEvent(m5),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return z8/60*this.autoRotateSpeed*$;else return z8/60/60*this.autoRotateSpeed}_getZoomScale($){let J=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*J)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,J){M8.setFromMatrixColumn(J,0),M8.multiplyScalar(-$),this._panOffset.add(M8)}_panUp($,J){if(this.screenSpacePanning===!0)M8.setFromMatrixColumn(J,1);else M8.setFromMatrixColumn(J,0),M8.crossVectors(this.object.up,M8);M8.multiplyScalar($),this._panOffset.add(M8)}_pan($,J){let X=this.domElement;if(this.object.isPerspectiveCamera){let N=this.object.position;M8.copy(N).sub(this.target);let G=M8.length();G*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*G/X.clientHeight,this.object.matrix),this._panUp(2*J*G/X.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/X.clientWidth,this.object.matrix),this._panUp(J*(this.object.top-this.object.bottom)/this.object.zoom/X.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,J){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let X=this.domElement.getBoundingClientRect(),N=$-X.left,G=J-X.top,K=X.width,H=X.height;this._mouse.x=N/K*2-1,this._mouse.y=-(G/H)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(z8*this._rotateDelta.x/J.clientHeight),this._rotateUp(z8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let J=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);J=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);J=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);J=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);J=!0;break}if(J)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),N=0.5*($.pageY+J.y);this._rotateStart.set(X,N)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),N=0.5*($.pageY+J.y);this._panStart.set(X,N)}}_handleTouchStartDolly($){let J=this._getSecondPointerPosition($),X=$.pageX-J.x,N=$.pageY-J.y,G=Math.sqrt(X*X+N*N);this._dollyStart.set(0,G)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let X=this._getSecondPointerPosition($),N=0.5*($.pageX+X.x),G=0.5*($.pageY+X.y);this._rotateEnd.set(N,G)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(z8*this._rotateDelta.x/J.clientHeight),this._rotateUp(z8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),N=0.5*($.pageY+J.y);this._panEnd.set(X,N)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let J=this._getSecondPointerPosition($),X=$.pageX-J.x,N=$.pageY-J.y,G=Math.sqrt(X*X+N*N);this._dollyEnd.set(0,G),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let K=($.pageX+J.x)*0.5,H=($.pageY+J.y)*0.5;this._updateZoomParameters(K,H)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId){this._pointers.splice(J,1);return}}_isTrackingPointer($){for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId)return!0;return!1}_trackPointer($){let J=this._pointerPositions[$.pointerId];if(J===void 0)J=new m8,this._pointerPositions[$.pointerId]=J;J.set($.pageX,$.pageY)}_getSecondPointerPosition($){let J=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[J]}_customWheelEvent($){let J=$.deltaMode,X={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(J){case 1:X.deltaY*=16;break;case 2:X.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)X.deltaY*=10;return X}}function N7($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function U7($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function G7($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(d5),this.state=t2.NONE;break;case 1:let J=this._pointers[0],X=this._pointerPositions[J];this._onTouchStart({pointerId:J,pageX:X.x,pageY:X.y});break}}function D7($){let J;switch($.button){case 0:J=this.mouseButtons.LEFT;break;case 1:J=this.mouseButtons.MIDDLE;break;case 2:J=this.mouseButtons.RIGHT;break;default:J=-1}switch(J){case F3.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=t2.DOLLY;break;case F3.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=t2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=t2.ROTATE}break;case F3.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=t2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=t2.PAN}break;default:this.state=t2.NONE}if(this.state!==t2.NONE)this.dispatchEvent(M0)}function I7($){switch(this.state){case t2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case t2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case t2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function _7($){if(this.enabled===!1||this.enableZoom===!1||this.state!==t2.NONE)return;$.preventDefault(),this.dispatchEvent(M0),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(d5)}function O7($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function A7($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case A3.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=t2.TOUCH_ROTATE;break;case A3.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=t2.TOUCH_PAN;break;default:this.state=t2.NONE}break;case 2:switch(this.touches.TWO){case A3.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=t2.TOUCH_DOLLY_PAN;break;case A3.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=t2.TOUCH_DOLLY_ROTATE;break;default:this.state=t2.NONE}break;default:this.state=t2.NONE}if(this.state!==t2.NONE)this.dispatchEvent(M0)}function F7($){switch(this._trackPointer($),this.state){case t2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case t2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case t2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case t2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=t2.NONE}}function E7($){if(this.enabled===!1)return;$.preventDefault()}function P7($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function L7($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as R1 from"three";import*as E8 from"three";function l5($,J,X,N,G){let K=!1,H=null,Q=0,B=new E8.Box3;for(let I of J.models)if(I.signs)B.expandByPoint(new E8.Vector3(...I.bounds.slice(0,3))),B.expandByPoint(new E8.Vector3(...I.bounds.slice(3)));return function(_){let Z=J.signTexture;if(!Z||H||K||Date.now()<Q||!_.intersectsBox(B))return;K=!0,V8(X+Z.file+"?v="+J.geometryRevision,{priority:"low"}).then((M)=>{M.anisotropy=8;let V=[],W=[],E=[];for(let O of J.models){let A=O.signs;if(!A)continue;for(let q=0;q<A.length;q+=5){for(let R=0;R<3;R++)V.push(O.origin[R]+A[q+R]/64);W.push(A[q+3]/(16*Z.size[0]),A[q+4]/(16*Z.size[1]))}}for(let O=0;O<V.length/9;O++){let A=($1)=>V.slice(O*9+$1*3,O*9+$1*3+3),q=($1)=>W.slice(O*6+$1*2,O*6+$1*2+2),[R,S,P]=[A(0),A(1),A(2)],[c,k,u]=[q(0),q(1),q(2)],l=[0,1,2].map(($1)=>S[$1]-R[$1]),f=[0,1,2].map(($1)=>P[$1]-R[$1]),g=[k[0]-c[0],k[1]-c[1]],m=[u[0]-c[0],u[1]-c[1]],w=g[0]*m[1]-g[1]*m[0]||0.000000000001,s=[0,1,2].map(($1)=>(l[$1]*m[1]-f[$1]*g[1])/w),N1=[0,1,2].map(($1)=>(f[$1]*g[0]-l[$1]*m[0])/w),d=[-(s[1]*N1[2]-s[2]*N1[1]),-(s[2]*N1[0]-s[0]*N1[2]),-(s[0]*N1[1]-s[1]*N1[0])],W1=Math.hypot(...d)||1;for(let $1=0;$1<3;$1++)E.push(d[0]/W1,d[1]/W1,d[2]/W1)}let L=new E8.BufferGeometry;L.setAttribute("position",new E8.Float32BufferAttribute(V,3)),L.setAttribute("uv",new E8.Float32BufferAttribute(W,2)),L.setAttribute("facing",new E8.Float32BufferAttribute(E,3));let C=new E8.ShaderMaterial({uniforms:{...N,lettering:{value:M}},side:E8.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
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
        `});H=new E8.Mesh(L,C),n8(H,()=>{$.add(H),G()})},()=>{K=!1,Q=Date.now()+5000})}}function o5($,J,X,N,G){let K=null,H=null,Q=null,B,I=[],_=new Map;function Z(W){for(let E of W)N(E)}function M(){clearTimeout(B),Q?.terminate(),Q=null,Z(I),I=[]}function V(W){if(W!==null&&Date.now()<(_.get(W)||0))W=null;if(W===H)return;if(M(),H=W,K)Z(K.meshes),K=null;if(W===null)return;B=setTimeout(()=>{let E=$[W],L=E.parts,C=0;Q=new Worker("orbit-worker.js");let O=()=>{_.set(W,Date.now()+30000),M(),H=null,G()};function A(){let[q,R]=L[C];Q.postMessage({key:W,url:"art/3d/parts/"+E.file+"-"+q+".bin.gz"+J,roofs:!0,groups:[[{index:W,origin:E.origin,offset:0,count:R,retint:E.retint}]]})}Q.onerror=O,Q.onmessage=({data:q})=>{if(q.error){O();return}if(q.batch){let R=X(q.batch);R.visible=!1,I.push(R)}if(q.done&&++C===L.length){K={index:W,meshes:I},I=[],Q.terminate(),Q=null;for(let R of K.meshes)R.visible=!0;G()}else if(q.done)A()},A()},180)}return{update:V,showing:(W)=>K?.index===W,requested:()=>H,meshes:()=>K?.meshes||[]}}import*as f8 from"three";var n5={},U0=6,i5=14;function u3(){return 0}function G0($){let J=(X)=>{let N=u3(X)>0;if(N==="FACADES"in $.defines)return;if(N)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};J(Y8.tier),D8(J)}function C7($,J){let X=n5[J.includes("tsinghua")?"thu":"pku"]||{},N=new Float32Array($.length*U0*4);for(let[K,H]of $.entries()){let Q=X[H.id];if(!Q)continue;let B=K*U0*4,I=Q.ent||[],_=I[0]||[0,0,-1,0],Z=I[1]||[0,0,-1,0];N.set([H.bounds[1],Q.fh,Q.g,Q.st],B),N.set([Q.wall[0]/255,Q.wall[1]/255,Q.wall[2]/255,Q.sty+16*(Q.flat||0)],B+4),N.set([Q.w[0],Q.w[1],Q.w[2],Q.w[3]],B+8),N.set([Q.frame[0]/255,Q.frame[1]/255,Q.frame[2]/255,Q.px],B+12),N.set([Q.pz,_[0],_[1],_[2]*8+_[3]],B+16);let M=Q.base?(Q.base[0]>>3<<10|Q.base[1]>>3<<5|Q.base[2]>>3)*4+(Q.bs||1):0;N.set([Z[0],Z[1],Z[2]*8+Z[3],M],B+20)}let G=new f8.DataTexture(N,U0,$.length,f8.RGBAFormat,f8.FloatType);return G.needsUpdate=!0,G}function s5($,J){let X={facadeTex:{value:C7($,J)},facadeLevel:{value:u3(Y8.tier)}};return D8((N)=>{X.facadeLevel.value=u3(N)}),X}var r5=`
flat varying float fOwner;
void facadeFetch(float owner,float count){fOwner=owner;}`,a5=`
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
  if(facadeLevel<.5 || abs(n.y)>.5 || sw==${i5}.)return f;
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
}`;function t5($,J,X){let G=(n5[X.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!G||!G.ent||u3(Y8.tier)===0)return null;let K=[],H=[],Q=[0.8,0.79,0.76],B=[0.7,0.69,0.66];function I(Z,M,V,W,E,L,C){let O=[[Z,M,V],[W,M,V],[W,E,V],[Z,E,V],[Z,M,L],[W,M,L],[W,E,L],[Z,E,L]],A=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[q,R,S,P]of A)for(let c of[q,R,S,q,S,P])K.push(...O[c]),H.push(C[0]*255,C[1]*255,C[2]*255,i5)}for(let[Z,M,V,W]of G.ent){let P=function(c,k,u,l,f,g,m){let w=[Z+C*c+E*u,Z+C*k+E*u,Z+C*k+E*l,Z+C*c+E*l],s=[M+O*c+L*u,M+O*k+L*u,M+O*k+L*l,M+O*c+L*l];I(Math.min(...w),f,Math.min(...s),Math.max(...w),g,Math.max(...s),m)},E=V===0?1:V===1?-1:0,L=V===3?1:V===4?-1:0,C=L,O=-E,A=$.bounds[1],q=W/2+0.7,R=W>3?2.2:1.6,S=Math.min(G.g-0.25,3.05);if(P(-q,q,-0.4,R,A+S-0.22,A+S,Q),W>3)P(-q+0.15,-q+0.4,R-0.35,R-0.1,A,A+S-0.22,B),P(q-0.4,q-0.15,R-0.35,R-0.1,A,A+S-0.22,B);for(let c=0;c<3;c++)P(-q+0.2-c*0.12,q-0.2+c*0.12,-0.3,0.5+(c+1)*0.32,A-0.02,A+0.38-c*0.12,B)}let _=new f8.BufferGeometry;return _.setAttribute("position",new f8.BufferAttribute(new Float32Array(K),3)),_.setAttribute("tint",new f8.BufferAttribute(new Uint8Array(H),4,!0)),_.setAttribute("owner",new f8.BufferAttribute(new Uint16Array(K.length/3).fill(J),1)),_.computeBoundingSphere(),_.computeBoundingBox(),_}import*as b8 from"three";function e5($,J){let X=1/0,N=1/0,G=1/0,K=-1/0,H=-1/0,Q=-1/0;for(let B=0;B<J.length;B+=3){let I=J[B],_=J[B+1],Z=J[B+2];if(I<X)X=I;if(I>K)K=I;if(_<N)N=_;if(_>H)H=_;if(Z<G)G=Z;if(Z>Q)Q=Z}if(!(X<=K)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new b8.Box3(new b8.Vector3(X,N,G),new b8.Vector3(K,H,Q)),$.boundingSphere=new b8.Sphere(new b8.Vector3((X+K)/2,(N+H)/2,(G+Q)/2),Math.hypot(K-X,H-N,Q-G)/2)}function $6($){let J=1/0,X=1/0,N=1/0,G=-1/0,K=-1/0,H=-1/0;for(let Q=0;Q<$.length;Q+=3){let B=$[Q],I=$[Q+1],_=$[Q+2];if(B<J)J=B;if(B>G)G=B;if(I<X)X=I;if(I>K)K=I;if(_<N)N=_;if(_>H)H=_}return J<=G?new b8.Box3(new b8.Vector3(J,X,N),new b8.Vector3(G,K,H)):new b8.Box3}import*as e1 from"three";var T7=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],R7=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],q7=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],S7=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class D0 extends Error{}var S3=null;function j7(){if(S3)return S3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};S3=class{constructor(X){this.real=X,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let J=S3.prototype;for(let X of q7)if(X in $)J[X]=function(...N){this.ops.push(1,X,N)};for(let X of T7)if(X in $)J[X]=function(...N){if(this.ops.push(1,X,N),this.mirror[X](...N),X==="save")this.stack.push({...this.state});else if(X==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let X of R7)if(X in $)J[X]=function(...N){return this.real[X](...N)};for(let X of S7)if(X in $)Object.defineProperty(J,X,{get(){return X in this.state?this.state[X]:this.real[X]},set(N){this.state[X]=N,this.ops.push(0,X,N)}});for(let X of Object.getOwnPropertyNames($))if(!(X in J)&&typeof Object.getOwnPropertyDescriptor($,X).value==="function")J[X]=()=>{throw new D0(X)};return S3}var h3=null;function J6($,J,X){let N=j7();if(!h3){let K=document.createElement("canvas");K.width=K.height=1,h3=K.getContext("2d")}h3.setTransform($.getTransform());let G=new N($);G.mirror=h3;try{J(G,...X)}catch(K){if(K instanceof D0)return null;throw K}return G.ops}function Z6($,J,X,N){let G=X;while(G<J.length){let K=Math.min(J.length,G+1536);for(;G<K;G+=3)if(J[G]===0)$[J[G+1]]=J[G+2];else $[J[G+1]](...J[G+2]);if(performance.now()>=N)break}return G}function K6($,J,X){$.updateMatrixWorld(!0);let N=new Map;$.traverse((K)=>{if(K.isMesh&&K.geometry?.attributes.position)N.set(K.geometry,(N.get(K.geometry)||0)+1)});let G=0;return $.traverse((K)=>{if(!K.isMesh||K.isInstancedMesh||!K.geometry?.attributes.position)return;let H=K.matrixWorld.elements,Q=K.geometry.attributes.position;if(Math.abs(H[1])>0.000001||Math.abs(H[9])>0.000001||Math.abs(H[4])>0.000001||Math.abs(H[6])>0.000001||!(H[5]>0))return;let B=Q,I=!1;for(let _=0;_<Q.count;_++){let Z=Q.getX(_),M=Q.getY(_),V=Q.getZ(_),W=H[1]*Z+H[5]*M+H[9]*V+H[13];if(W>X+0.12)continue;let E=H[0]*Z+H[4]*M+H[8]*V+H[12],L=H[2]*Z+H[6]*M+H[10]*V+H[14],C=J(E,L);if(!(W-C>0.1))continue;if(!I){if(N.get(K.geometry)>1)K.geometry=K.geometry.clone(),N.set(K.geometry,1);B=K.geometry.attributes.position,I=!0}B.setY(_,M+(C-0.05-W)/H[5]),G++}if(I)B.needsUpdate=!0,K.geometry.computeBoundingBox(),K.geometry.computeBoundingSphere()}),G}var e8=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62,phone:{extent:50,low:0.3}},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-5w99ta4d.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-sjvj8zqr.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:0.04,phone:{extent:124}},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-ap8tc0qn.js")},{id:"pku-wusi",view:{azimuth:40,tilt:30,extent:135,look:[264.4,632.3],phone:{azimuth:0,tilt:40,extent:215,low:0,look:[262,630]}},campus:"pku",replaces:[],place:"relation/20442151",at:[264.4,632.3],radius:60},{id:"pku-weiming-lake",view:{azimuth:-111,tilt:28,extent:220},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0,extent:36,low:0.32,phone:{extent:36,low:0.08}},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-0ne22syy.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-bknkcngb.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:118,tilt:21,extent:44,low:0.18,look:[454.3,136],phone:{azimuth:118,extent:38,low:0.35,look:[454.3,127]}},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-ccd06r02.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-esazc7g1.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-33p516fw.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-sw928b4q.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-nb5yfq1g.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-shrh1ngn.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-5100yp8q.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-4xe15d7y.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-xd71c4f7.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-mr6zybkt.js")},{id:"pku-sanjiaodi",view:{azimuth:-30,extent:32,phone:{extent:36,low:0.32}},campus:"pku",replaces:[],place:"way/1100981978",at:[30.2,444.6],radius:16,load:()=>import("./sanjiaodi-x67q33s5.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-g4r7aeyq.js")},{id:"pku-jingyuan-lawn",view:{azimuth:40,tilt:34,extent:135,phone:{azimuth:70,tilt:36,extent:150,low:0,look:[-200,180]}},campus:"pku",replaces:[],place:"way/226703004",at:[-163.6,176],radius:60},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-3cqtz9x9.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-3cqtz9x9.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-3cqtz9x9.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-3cqtz9x9.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-3cqtz9x9.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-3cqtz9x9.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-100,tilt:14,low:0.05,phone:{azimuth:-90,tilt:20,extent:80,low:0.3,roof:0},extent:46,front:[228,178],wall:22.5,roof:0.25},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-q3nr3aag.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-rsj62e5v.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-21hwgsy9.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-4dbdk2yz.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-wsxj74d8.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-4g5x4d6q.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-4g5x4d6q.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-4g5x4d6q.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-4g5x4d6q.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-1v8ss1sw.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-1v8ss1sw.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-8n7xwh2g.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-742w9a92.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-akrbnr7d.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-zbmrae5k.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-4sa20pen.js")},{id:"pku-nongyuan",view:{azimuth:135,tilt:16,extent:30,low:0.3,front:[212,457],phone:{tilt:22,extent:75,low:0.35}},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-dxnfnex5.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-z8ttb16a.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-nzqdshvn.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-phakz6qr.js")},{id:"pku-dorms28",view:{azimuth:90,tilt:16,extent:50,low:0.3,phone:{azimuth:65,tilt:24,extent:66,low:0.28,look:[19.7,542.4]}},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-7q55q433.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-w92bs36z.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-2fcw5v5g.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-mfmj52x6.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-vtbmvw89.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-p7qfp3k3.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-p7qfp3k3.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-p7qfp3k3.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-canteen",view:{azimuth:90,tilt:18,extent:30,low:0.3,front:[29.2,310.5],phone:{tilt:24,extent:80,low:0.35}},campus:"pku",replaces:[],at:[11.6,307.2],radius:24,clip:{model:"way/446944417",boxes:[[26.7,0,304.8,31,9,317]]},load:()=>import("./yannan-canteen-0z4m12pk.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-t6ktxdz9.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-82gqcgyv.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-82gqcgyv.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-82gqcgyv.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-82gqcgyv.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-82gqcgyv.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-82gqcgyv.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-jvfh7qpv.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-jvfh7qpv.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-jvfh7qpv.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-jvfh7qpv.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-guanghua",view:{azimuth:50,tilt:28,extent:45,low:0.3,front:[281.5,-306.3],look:[288,-311],phone:{extent:100,low:0.1,look:[276,-314]}},campus:"pku",replaces:["way/240825567"],at:[300,-300],radius:60,load:()=>import("./guanghua-5tf33h6s.js")},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-j6gxftr1.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0,look:[1218.5,-866.3],extent:24,low:0,phone:{look:[1218.5,-866.3]}},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-yefmrmg2.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-98qnxs6j.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997],phone:{extent:140,low:0.32}},campus:"thu",replaces:["way/83805067","way/1337329588"],load:()=>import("./xuetang-8n998qgh.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-w45c512e.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-n99tvc71.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-bym5z0kc.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90,phone:{extent:60,low:0.2}},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-sdvd2nmx.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-svcmcwbt.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-0544j4t3.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-6e0m8fam.js")},{id:"thu-old-library",view:{azimuth:-35,tilt:14,extent:60,low:0.3,front:[1280,-1274],phone:{tilt:20,extent:80,low:0.25}},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-2zy1d0qc.js")},{id:"thu-new-xuetang",view:{azimuth:-90,tilt:14,extent:64,low:0.35,front:[1613.5,-926],wall:17,roof:0.3,near:45,phone:{azimuth:-65,tilt:26,extent:160,low:0.12,roof:0}},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-1mz4hzmb.js")},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-am09s0tp.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-sk4h9s71.js")},{id:"thu-zijing",view:{azimuth:20,phone:{azimuth:15,tilt:28,extent:140,low:0.35,look:[1515.6,-1935.8]}},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-a3fd44pm.js")},{id:"thu-guanchou",view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:0.25,phone:{azimuth:45,extent:58,low:0.2}},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-dj0ctaqd.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-mmh4e8wr.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-1bdrhvv1.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-4pb5pgz8.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-ab953t2h.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-sfdeyx5e.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-mng4mwge.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-p9y47332.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-62xdhpxr.js")},{id:"thu-qingfenyuan",view:{azimuth:-90,tilt:25,extent:36,low:0.08,front:[1518.6,-1410],wall:15.4,roof:0.25,phone:{extent:85,low:0.25,roof:0}},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-432fc6wr.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-ayk55324.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-ayk55324.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-ayk55324.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:-40,tilt:22,extent:75,low:0.3,front:[1650.8,-1015.4],phone:{tilt:26,extent:120,low:0.35}},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-vd2412bx.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-1nztjr9d.js")},{id:"thu-zijing-field",view:{azimuth:15,tilt:28,extent:150,look:[1640,-1880],phone:{tilt:26,extent:150,low:0.3,look:[1640,-1940]}},campus:"thu",replaces:[],place:"way/32954864",at:[1651.4,-1851.1],radius:60},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-nf5eqz7h.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-1xskm1jg.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-bwhqmrg9.js")},{id:"thu-lingling-pavilion",view:{azimuth:0},campus:"thu",replaces:["way/1070554929"],load:()=>import("./lingling-pavilion-b42dc99q.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-xe9xdtmf.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-xe9xdtmf.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-b3qsfga3.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-j7f38b05.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-5ypmp74j.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-8bberr6b.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-1m2ds7z8.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:0.36,phone:{extent:60,low:0.3}},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-z5r8cq24.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-aerknzxz.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-ebmh0y0d.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-kzpp457j.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-hrsvmgrr.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-x7zrema5.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-xf06twwk.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-f7a85pt1.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-ntsjmazy.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-3n96k9gf.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-p6cabagf.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-3jndq8kj.js")}],I0=[8000,20000,40000],Y6=[[453.4,134.8,7]];function O0($){let J=e8.find((X)=>X.view&&(X.replaces.includes($)||X.place===$||X.clip?.model===$));return J?{tilt:25,...J.view}:null}function X6($={}){let J={...S1,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new e1.Vector3(...H6($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},landmarkFade:$.fade||{value:new e1.Vector2(0,1)},flood:{value:new e1.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)},groundLevel:{value:$.ground??-1e4},planSide:{value:$.planSide??0},fineTo:{value:new e1.Vector4(...$.fine?.to||[1,1,1],$.fine?.width||0.1)}},X={};if($.fine)X.FINE=1;if($.flat)X.FLAT=1;if($.batch)X.BATCH=1;if($.vine)X.VINE=1;if($.lawn)X.LAWN=1;if($.roofTiles)X.ROOF_TILES=1;return new e1.ShaderMaterial({uniforms:J,vertexColors:!0,side:$.side??e1.FrontSide,defines:X,vertexShader:`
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
      }`})}var _0=new WeakMap;function Q6($){if(_0.has($))return _0.get($);let J=$.image,X=Math.max(8,Math.min(256,J?.width||0,J?.height||0)),N=()=>[1,1,1,1];try{let G=document.createElement("canvas");G.width=G.height=X;let K=G.getContext("2d",{willReadFrequently:!0});K.drawImage(J,0,0,X,X);let H=K.getImageData(0,0,X,X).data,Q=new Float64Array((X+1)*(X+1)*4);for(let _=0;_<X;_++)for(let Z=0;Z<X;Z++)for(let M=0;M<4;M++){let V=((_+1)*(X+1)+Z+1)*4+M;Q[V]=H[(_*X+Z)*4+M]/255+Q[V-4]+Q[V-(X+1)*4]-Q[V-(X+1)*4-4]}let B=(_,Z,M,V,W)=>{let E=(M-_)*(V-Z);for(let L=0;L<4;L++)W[L]+=Q[(V*(X+1)+M)*4+L]-Q[(Z*(X+1)+M)*4+L]-Q[(V*(X+1)+_)*4+L]+Q[(Z*(X+1)+_)*4+L];return E},I=(_,Z)=>{if(Z-_>=1)return[[0,X]];let M=_-Math.floor(_),V=M+(Z-_),W=Math.floor(M*X),E=Math.max(W+1,Math.ceil(V*X));return E<=X?[[W,E]]:[[W,X],[0,E-X]]};N=(_,Z,M,V)=>{let W=[0,0,0,0],E=0;if($.flipY){let L=1-V;V=1-Z,Z=L}for(let[L,C]of I(_,M))for(let[O,A]of I(Z,V))E+=B(L,O,C,A,W);return W.map((L)=>L/Math.max(1,E))}}catch{}return _0.set($,N),N}function z7($,J){let X=[],N=[],G=[],K=[];$.updateMatrixWorld(!0);let H=new e1.Vector3;return $.traverse((Q)=>{if(!Q.isMesh)return;let B=Q.geometry.index?Q.geometry.toNonIndexed():Q.geometry,I=Q.material.uniforms||{},_=B.attributes.position,Z=B.attributes.color,M=B.attributes.uv,V=I.hasMap?.value>0.5?I.map.value:null,W=V?Q6(V):null,E=I.tintColor?.value||{x:1,y:1,z:1},L=I.glow?.value||0,C=I.flood?.value;for(let O=0;O+2<_.count;O+=3){let A=[1,1,1,1];if(W&&M){let q=[M.getX(O),M.getX(O+1),M.getX(O+2)],R=[M.getY(O),M.getY(O+1),M.getY(O+2)];A=W(Math.min(...q),Math.min(...R),Math.max(...q)+0.0001,Math.max(...R)+0.0001)}for(let q=O;q<O+3;q++){H.fromBufferAttribute(_,q).applyMatrix4(Q.matrixWorld),X.push(H.x,H.y,H.z);let R=Z?Z.getX(q):1,S=Z?Z.getY(q):1,P=Z?Z.getZ(q):1;N.push(R*E.x*A[0],S*E.y*A[1],P*E.z*A[2]);let c=C?.x>0?C.x*Math.exp(-Math.max(0,H.y-C.y)/C.z)*(0.3*R*E.x*A[0]+0.59*S*E.y*A[1]+0.11*P*E.z*A[2])*1.1:0;G.push(L*(1-A[3])+c),K.push(J)}}}),{pos:X,col:N,glow:G,slots:K}}function H6($){let J=typeof $==="string"?parseInt($.slice(1),16):$;return[(J>>16&255)/255,(J>>8&255)/255,(J&255)/255]}function k7($,J){let X=[],N=0;for(let Z of $){let M=Z.geometry;if(M.index)M=M.toNonIndexed();if(Z.matrix)M=M.clone().applyMatrix4(Z.matrix);if(!M.attributes.normal)M.computeVertexNormals();let V=M.attributes.position.array,W=M.attributes.normal.array,E=M.attributes.uv?.array,L=V.length/3;if(Z.uv){let[C,O,A,q]=Z.uv,R=new Float32Array(L*2);for(let S=0;S<L;S++){let P=E?Math.min(1,Math.max(0,E[2*S])):0.5,c=E?Math.min(1,Math.max(0,E[2*S+1])):0.5;R[2*S]=C+P*A,R[2*S+1]=O+(1-c)*q}E=R}X.push({part:Z,p:V,n:W,uv:E,count:L}),N+=L}let G=new Float32Array(N*3),K=new Float32Array(N*3),H=new Float32Array(N*3),Q=new Float32Array(N*2),B=0;for(let{part:Z,p:M,n:V,uv:W,count:E}of X){if(G.set(M,B*3),K.set(V.length===M.length?V:V.subarray(0,M.length),B*3),Z.colors)H.set(Z.colors.length>E*3?Z.colors.slice(0,E*3):Z.colors,B*3);else{let[L,C,O]=H6(Z.color??16777215);for(let A=B*3,q=(B+E)*3;A<q;A+=3)H[A]=L,H[A+1]=C,H[A+2]=O}if(W)Q.set(W.length>E*2?W.subarray(0,E*2):W,B*2);B+=E}let I=new e1.BufferGeometry;I.setAttribute("position",new e1.BufferAttribute(G,3)),I.setAttribute("normal",new e1.BufferAttribute(K,3)),I.setAttribute("color",new e1.BufferAttribute(H,3)),I.setAttribute("uv",new e1.BufferAttribute(Q,2)),I.computeBoundingSphere(),I.computeBoundingBox();let _=new e1.Mesh(I,J);return _.layers.enable(2),_}function w7($){let J=0;return $.traverse((X)=>{if(X.isMesh){let N=X.geometry;J+=(N.index?N.index.count:N.attributes.position.count)/3}}),J}function c8($){$.traverse((J)=>{if(J.geometry)J.geometry.dispose();let X=Array.isArray(J.material)?J.material:J.material?[J.material]:[];for(let N of X){for(let G of Object.keys(N.uniforms||{}))if(G==="map"&&N.uniforms.map.value)N.uniforms.map.value.dispose();N.dispose()}})}function W6($,J,X,N,G=()=>{}){let K=0,H=120,Q=()=>{if(!K)K=setTimeout(()=>{K=0,G()},H)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},motion(){},pick(){},top(){return null},dispose(){}};let B=new e1.Group;B.name="landmarks",$.add(B);let I=new e1.Frustum,_=new e1.Matrix4,Z=[];for(let U of e8){if(!U.load)continue;let F=J.find((B1)=>B1.campus===U.campus);if(!F)continue;let p=U.replaces.map((B1)=>F.models.find((o1)=>o1.id===B1)).filter(Boolean);if(U.replaces.length&&!p.length)continue;let A1=U.clip&&F.models.find((B1)=>B1.id===U.clip.model);if(U.clip&&!A1)continue;if(A1&&!p.length)p.push(A1);let U1=new e1.Box3;if(p.length&&!U.at)for(let B1 of p)U1.expandByPoint(new e1.Vector3(...B1.bounds.slice(0,3))),U1.expandByPoint(new e1.Vector3(...B1.bounds.slice(3)));else{let[B1,o1]=U.at,z1=X(B1,o1),X1=U.radius;U1.set(new e1.Vector3(B1-X1,z1-1,o1-X1),new e1.Vector3(B1+X1,z1+X1*1.5,o1+X1))}let r=p[0],H1=r?{origin:r.origin,bounds:r.bounds,ground:r.bounds[1],center:{x:(r.bounds[0]+r.bounds[3])/2,z:(r.bounds[2]+r.bounds[5])/2},size:{x:r.bounds[3]-r.bounds[0],y:r.bounds[4]-r.bounds[1],z:r.bounds[5]-r.bounds[2]}}:{origin:[U.at[0],X(...U.at),U.at[1]],bounds:U1.min.toArray().concat(U1.max.toArray()),ground:X(...U.at),center:{x:U.at[0],z:U.at[1]},size:{x:U.radius*2,y:U.radius*1.5,z:U.radius*2}};Z.push({spec:U,region:F,anchor:H1,box:U1,size:U1.getSize(new e1.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:Z.length,baked:null})}let M=Math.max(1,Z.length),V=new Uint8Array(M).fill(255),W=new e1.DataTexture(V,M,1,e1.RedFormat,e1.UnsignedByteType);W.needsUpdate=!0;let E=X6({batch:!0,flat:!0,side:e1.DoubleSide,snow:0.8,wet:0.4,hidden:W,hiddenCount:M}),L=new Map,C=!1;function O(U,F){return A(U,F?1:0)}function A(U,F){return R(U,F>=1?255:Math.round(Math.max(0,F)*127))}function q(U,F){return R(U,F<=0?255:F>=1?0:128+Math.round(F*126))}function R(U,F){if(V[U.slot]===F)return!1;return V[U.slot]=F,W.needsUpdate=!0,!0}function S(){for(let U of Z)if(U.target==="far"&&U.shown!=="far"&&(U.shown!==null||!U.hidden)&&u(U))g(U,"far")}let P=260,c=new Set,k=0,u=(U)=>{let F=L.get(U.spec.campus);return Boolean(U.baked&&F?.mesh&&!F.dirty&&F.mesh.parent)};function l(U){let F=c.delete(U);U.fade=null;let p=U.built.get("prev");if(p&&U.shown!=="prev")U.built.delete("prev"),B.remove(p),c8(p),F=!0;for(let[A1,U1]of U.built){let r=A1===U.shown,H1=U1.userData.fade?.value;if(U1.visible!==r||H1&&(H1.x!==0||H1.y!==1))F=!0;U1.visible=r,H1?.set(0,1)}return O(U,U.shown!=="far")||F}function f(U){k=0;for(let F of c){let p=F.fade,A1=Math.min(1,D3(p,U,p.duration)/p.duration);if(A1>=1){if(l(F),F.clipAfter)F.clipAfter=!1,g1(F);if(p.voxels||p.from!=="far"&&p.from!==null)Q();continue}if(p.voxels){let r=p.voxels!=="near";for(let[H1,B1]of F.built)if(B1.visible=H1===p.to,H1===p.to)B1.userData.fade?.value.set(...r?[0,A1]:[1-A1,1]);if(p.to!=="far")O(F,!0);else if(r)q(F,A1);else A(F,1-A1);continue}let U1=p.to==="far"?1-A1:A1;for(let[r,H1]of F.built){let B1=r===p.to?!0:r===p.from?!1:null;if(H1.visible=B1!==null,B1!==null)H1.userData.fade?.value.set(...B1===(p.to!=="far")?[0,U1]:[U1,1])}if(p.to==="far"||p.from==="far")A(F,U1);else O(F,!0)}if(N(),c.size)k=requestAnimationFrame(f)}function g(U,F){if(U.fade?.to===F)return;if(U.ahead===F)U.ahead=void 0,M2.delete(U);let p=U.fade?U.fade.to:U.shown;if(p===null&&U.hidden&&V[U.slot]===0&&u(U))p="far";let A1=U.fade?l(U):!1,U1=F==="far"?u(U):U.built.has(F),r=p!==null&&(p==="far"?u(U):U.built.has(p));if(F==="far"&&!U1&&r){if(A1)N();return}if(F==="far"&&!U1&&p===null&&!U.hidden){if(A1)N();return}if(p===null&&U1&&m(U,F))return;if(U.shown=F,p===F||!U1||!r){if(l(U)||A1)N();return}if(U.fade={from:p,to:F,start:performance.now(),duration:P},c.add(U),!k)k=requestAnimationFrame(f);if(F!=="far")Q()}function m(U,F){if(U.hidden&&(U.spec.replaces.length||U.spec.clip))return!1;let p=U.region.architecture,A1=new Set(U.spec.replaces.map((H1)=>p.level(H1))),U1=!U.spec.replaces.length||U.spec.clip?"none":A1.size===1?[...A1][0]:null;if(!U1){if(U.voxelTries=(U.voxelTries||0)+1,U.voxelTries>4)return!1;for(let H1 of U.spec.replaces)if(p.level(H1)==="near")p.yieldTo(H1);return clearTimeout(U.voxelTimer),U.voxelTimer=setTimeout(()=>{if(U.shown===null&&U.target===F&&!U.fade)g(U,F)},P+80),!0}U.voxelTries=0;let r=P;if(U.spec.clip)U.clipAfter=!0;else{for(let H1 of U.spec.replaces)p.replace(H1,!0,r);U.hidden=!0}if(U.shown=F,U.fade={from:null,to:F,start:performance.now(),duration:r,voxels:U1},c.add(U),!k)k=requestAnimationFrame(f);return Q(),!0}function w(){C=!1;for(let[U,F]of L){if(!F.dirty)continue;F.dirty=!1;let p=Z.filter((n)=>n.spec.campus===U&&n.baked),A1=p.reduce((n,Y2)=>n+Y2.baked.slots.length,0),U1=new Float32Array(A1*3),r=new Float32Array(A1*3),H1=new Float32Array(A1),B1=new Float32Array(A1),o1=0;for(let n of p)U1.set(n.baked.pos,o1*3),r.set(n.baked.col,o1*3),H1.set(n.baked.glow,o1),B1.set(n.baked.slots,o1),o1+=n.baked.slots.length;let z1=new e1.BufferGeometry;z1.setAttribute("position",new e1.BufferAttribute(U1,3)),z1.setAttribute("color",new e1.BufferAttribute(r,3)),z1.setAttribute("glowAmount",new e1.BufferAttribute(H1,1)),z1.setAttribute("slot",new e1.BufferAttribute(B1,1)),z1.setAttribute("normal",new e1.BufferAttribute(new Float32Array(A1*3),3)),z1.setAttribute("uv",new e1.BufferAttribute(new Float32Array(A1*2),2));let X1=new e1.Box3;for(let n of p)X1.union(n.baked.box);if(z1.boundingBox=X1,z1.boundingSphere=X1.isEmpty()?new e1.Sphere:X1.getBoundingSphere(new e1.Sphere),F.mesh)F.mesh.geometry.dispose(),F.mesh.geometry=z1;else{F.mesh=new e1.Mesh(z1,E),F.mesh.renderOrder=v8,F.mesh.layers.enable(2),F.mesh.userData.batch=U,F.mesh.frustumCulled=!0;let n=F.mesh;n8(n,()=>{B.add(n),S(),Q(),N()})}}S(),Q(),N()}function s(U,F){let p=z7(F,U.slot);return p.box=$6(p.pos),p.textureSize=o2().textureSize,c8(F),p}function N1(U,F){U.baked=F?s(U,F):U.prebaked,U.prebaked=null;let p=L.get(U.spec.campus)||{mesh:null,dirty:!1};if(L.set(U.spec.campus,p),p.dirty=!0,!C)C=!0,setTimeout(w,120)}function d(U,F,p=!1){let U1=o2().textureSize,r=[];return r.fade={value:new e1.Vector2(0,1)},{THREE:e1,detail:F,budget:I0[F],anchor:U.anchor,ground:X,textureSize:U1,paints:r,material:(H1)=>X6({fade:r.fade,ground:U.anchor.ground,planSide:Math.min(U.anchor.size.x,U.anchor.size.z),...U.spec.floodlit?{flood:{strength:U.spec.floodlit,base:U.anchor.ground,reach:U.spec.floodReach}}:{},...H1}),merge:k7,dispose:c8,canvas(H1,B1,o1){let z1=Math.min(1,U1/Math.max(H1,B1)),X1=document.createElement("canvas");X1.width=Math.max(1,Math.round(H1*z1)),X1.height=Math.max(1,Math.round(B1*z1));let n=X1.getContext("2d",p?{willReadFrequently:!0}:void 0);n.scale(z1,z1);for(let F2 of[o1].flat())r.push({c:n,draw:F2,args:[H1,B1]});let Y2=new e1.CanvasTexture(X1);return r.textures=[...r.textures||[],Y2],Y2.flipY=!1,Y2.anisotropy=4,Y2.wrapS=Y2.wrapT=e1.RepeatWrapping,Y2}}}let W1=null;function $1(U,F,p=!1){let A1=p?"far":F,U1=o2().textureSize,r=U.prebuilt.get(A1);if(r){if(U.prebuilt.delete(A1),r.textureSize===U1)return r.object;c8(r.object)}if(W1)return null;try{let H1=d(U,F,p),B1=U.module.build(H1);if(U.module.footing!==!1)K6(B1,X,U.anchor.ground);B1.userData.fade=H1.paints.fade;let o1=w7(B1);if(o1>I0[F])console.warn("Landmark",U.spec.id,"detail",F,"uses",o1,"triangles (budget",I0[F]+")");let z1=[...H1.paints];if(p)for(let X1 of H1.paints.textures||[])z1.push(()=>Q6(X1));if(!z1.length)return B1;return W1={entry:U,key:A1,object:B1,steps:z1,textures:H1.paints.textures||[],textureSize:U1,bake:p},null}catch(H1){return console.error("Landmark",U.spec.id,H1),U.failed=Date.now()+60000,null}}function I1(U=8){let F=W1,p=performance.now(),A1=p+U;try{do{if(F.ops){if(F.at=Z6(F.ops.c,F.ops.list,F.at,A1),F.at<F.ops.list.length)break;F.ops=null;continue}if(performance.now()>Math.max(p+3,A1-5))break;let U1=F.steps.shift();if(typeof U1==="function"){U1();continue}let r=J6(U1.c,U1.draw,U1.args);if(r)F.ops={c:U1.c,list:r},F.at=0;else U1.draw(U1.c,...U1.args)}while((F.steps.length||F.ops)&&performance.now()<A1)}catch(U1){return console.error("Landmark",F.entry.spec.id,U1),F.entry.failed=Date.now()+60000,W1=null,c8(F.object),!0}if(F.steps.length||F.ops)return!1;for(let U1 of F.textures)U1.needsUpdate=!0;return W1=null,F.entry.prebuilt.set(F.key,{object:F.object,textureSize:F.textureSize}),!0}let h=(U)=>U.prebaked?.textureSize===o2().textureSize,V1=(U,F,p)=>{let A1=o2().textureSize;if(p)return U.baked?.textureSize===A1;return(U.pending.get(F)||U.built.get(F))?.userData.textureSize===A1};function _1(U,F,p){let A1=p?"far":F;if(U.target=A1,U.shown===A1&&V1(U,F,p))return;if(p){if(!V1(U,0,!0))if(h(U))N1(U,null);else{let U1=$1(U,0,!0);if(!U1)return;N1(U,U1)}g(U,"far")}else if(!V1(U,F,!1)){let U1=$1(U,F);if(!U1)return;if(x1(U,F,U1),U.shown===null&&!U.baked)return;if(U.shown===null)g(U,"far")}else if(U.built.has(F))g(U,F);g1(U)}function x1(U,F,p,A1=!1){p.userData.textureSize=o2().textureSize,p.name=U.spec.id,p.traverse((U1)=>{if(U1.isMesh){if(!U1.userData.noShadow)U1.layers.enable(2);if(U1.userData.landmark=U,!U1.material.transparent)U1.renderOrder=v8}}),U.pending.set(F,p),n8(p,()=>{if(U.pending.get(F)!==p){c8(p);return}U.pending.delete(F);let U1=U.built.get(F);if(U1&&U.target!==F&&(U.shown===F||U.fade?.from===F||U.fade?.to===F)){c8(p);return}if(U1){if(U.fade)l(U);if(U.shown===F&&U.target===F){let r=U.built.get("prev");if(r)B.remove(r),c8(r);U.built.set("prev",U1),U.shown="prev"}else B.remove(U1),c8(U1)}if(U.built.set(F,p),p.visible=!1,B.add(p),A1&&U.target!==F){U.ahead=F,M2.add(U);return}if(U.target===F){if(U1&&U.shown===F)U.shown=null;g(U,F),g1(U)}Q(),N()})}function g1(U){if(U.hidden||U.shown===null||U.clipAfter)return;U.hidden=!0;for(let F of U.spec.replaces)U.region.architecture.replace(F,!0);if(U.spec.clip){let F=U.anchor.ground;U.clipBoxes??=U.spec.clip.boxes.map(([p,A1,U1,r,H1,B1])=>[p,A1+F,U1,r,H1+F,B1]),U.region.architecture.clip(U.spec.clip.model,U.clipBoxes,!0)}Q()}let r1=new Map,k1=0,O1=!1,b=0,b1=250,h1=new e1.Matrix4,v1=0,$2=()=>O1&&performance.now()-b<b1,Z2=globalThis.requestIdleCallback?(U)=>requestIdleCallback(U,{timeout:250}):(U)=>setTimeout(U,30);function J2(U){if(k1=0,W1){let p=!$2()&&U?.timeRemaining?Math.min(40,Math.max(8,U.timeRemaining())):8;if(I1(p)){if(c1)a1(...c1)}if(!k1&&(W1||r1.size||!K2))k1=Z2(J2);return}let F=null;for(let[p,A1]of r1)if(!F||A1.priority>F[1].priority)F=[p,A1];if(!F){if($2()){k1=setTimeout(J2,Math.max(40,b1-(performance.now()-b)));return}if(F1())k1=Z2(J2);return}if($2()&&!F[0].prebuilt.has(F[1].far?"far":F[1].detail)&&!V1(F[0],F[1].detail,F[1].far)&&!(F[1].far&&h(F[0]))){k1=setTimeout(J2,Math.max(40,b1-(performance.now()-b)));return}if(r1.delete(F[0]),_1(F[0],F[1].detail,F[1].far),r1.size||W1||!K2)k1=Z2(J2)}let M2=new Set,K2=!1,W2=!1,N2=new e1.Ray,Z1=new e1.Vector3;function F1(){if(K2||!c1||W1)return!1;let U=o2(),F=U.textureSize,p=U.landmarkAhead??0,A1=Math.min(U.landmarkDetail,1),U1=c1[0];N2.origin.setFromMatrixPosition(U1.matrixWorld),U1.getWorldDirection(N2.direction);let r=Z.filter((n)=>!(Date.now()<n.failed)&&!n.loading).map((n)=>[Math.sqrt(N2.distanceSqToPoint(n.box.getCenter(Z1))),n]),H1=r.sort((n,Y2)=>n[0]-Y2[0]).map((n)=>n[1]),B1=r.map(([n,Y2])=>[n/Math.max(Y2.size,1),Y2]).sort((n,Y2)=>n[0]-Y2[0]).slice(0,p).map((n)=>n[1]);if(M2.size>p){let n=null,Y2=-1;for(let F2 of M2){let Q2=F2.ahead;if(B1.includes(F2)||F2.target===Q2||F2.shown===Q2||F2.fade?.to===Q2||F2.fade?.from===Q2)continue;let n2=N2.distanceSqToPoint(F2.box.getCenter(Z1));if(n2>Y2)Y2=n2,n=F2}if(n){let F2=n.built.get(n.ahead);if(F2)B.remove(F2),c8(F2),n.built.delete(n.ahead);n.ahead=void 0,M2.delete(n)}}let o1=H1.find((n)=>n.baked?.textureSize!==F&&n.prebaked?.textureSize!==F),z1=B1.find((n)=>!n.built.has(A1)&&!n.pending.has(A1));W2=!W2;let X1=z1&&(W2||!o1)?z1:o1;if(X1){if(!X1.module)return X1.loading=!0,X1.spec.load().then((n)=>{if(X1.module=n.default,X1.loading=!1,!k1)k1=Z2(J2)}).catch((n)=>{X1.loading=!1,X1.failed=Date.now()+30000,console.warn("Landmark module",X1.spec.id,n)}),!0;if(X1===o1){let n=$1(X1,0,!0);if(n)X1.prebaked=s(X1,n)}else{let n=$1(X1,A1);if(n)x1(X1,A1,n,!0)}return!0}return K2=!0,!1}function J1(U,F,p,A1){if(V1(U,F,p)||p&&h(U)){r1.delete(U),_1(U,F,p);return}if(U.shown===null&&U.hidden&&!U.fade){let U1=[...U.built.keys()].filter((H1)=>H1!=="prev").sort((H1,B1)=>Math.abs(H1-F)-Math.abs(B1-F)),r=p&&u(U)?"far":U1.length?U1[0]:u(U)?"far":null;if(r!==null)U.target=r,g(U,r)}if(r1.set(U,{detail:F,far:p,priority:A1}),!k1)k1=Z2(J2)}function j1(U){if(U.shown===null)return;U.target=null;let F=c.delete(U);U.fade=null;for(let p of U.built.values())F||=p.visible,p.visible=!1,p.userData.fade?.value.set(0,1);if(U.baked)F=O(U,!1)||F;if(U.shown=null,F)N()}let c1=null;function a1(U,F,p){if(c1=[U,F,p],!h1.equals(U.matrixWorld)||U.zoom!==v1)h1.copy(U.matrixWorld),v1=U.zoom,b=performance.now(),K2=!1;_.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),I.setFromProjectionMatrix(_);let A1=o2();for(let U1 of Z){if(!I.intersectsBox(U1.box)){r1.delete(U1),j1(U1);continue}let r=U1.size*F.clientHeight/p,H1=U1.target??U1.shown,B1=H1!==null&&H1!=="far",o1=r<=(B1?138.5:140),z1=Math.min(A1.landmarkDetail,r>(H1===2?515:520)?2:r>(B1?138.5:140)?1:0);if(U1.module){J1(U1,z1,o1,r);continue}if(U1.loading||Date.now()<U1.failed)continue;U1.loading=!0,U1.spec.load().then((X1)=>{if(U1.module=X1.default,U1.loading=!1,c1)a1(...c1)}).catch((X1)=>{U1.loading=!1,U1.failed=Date.now()+30000,console.warn("Landmark module",U1.spec.id,X1)})}if(!k1&&!K2)k1=Z2(J2)}D8(()=>{let U=o2();K2=!1;for(let F of Z){for(let[p,A1]of F.built)if(p>U.landmarkDetail){if(B.remove(A1),c8(A1),F.built.delete(p),F.shown===p)F.shown=null}for(let p of F.pending.keys())if(p>U.landmarkDetail)F.pending.delete(p)}if(c1)a1(...c1)});let C2=new WeakMap;return{update:a1,motion(U){if(O1=U,!U&&!k1&&(r1.size||W1||!K2))k1=Z2(J2)},bakes(){let U=0,F=new Set,p=[];for(let A1 of M2){let U1=U;A1.built.get(A1.ahead)?.traverse((r)=>{if(!r.isMesh)return;if(!F.has(r.geometry)){F.add(r.geometry);for(let B1 of Object.values(r.geometry.attributes))U+=B1.array.byteLength;U+=r.geometry.index?.array.byteLength||0}let H1=r.material.uniforms?.map?.value;if(H1?.image&&!F.has(H1))F.add(H1),U+=H1.image.width*H1.image.height*4}),p.push(A1.spec.id+":"+((U-U1)/1e6).toFixed(1))}return{done:K2,ahead:M2.size,aheadMB:+(U/1e6).toFixed(1),list:p.join(" "),prebaked:Z.filter((A1)=>A1.prebaked).length,baked:Z.filter((A1)=>A1.baked).length,total:Z.length,queued:r1.size,painting:Boolean(W1)}},state(){let U=c1;if(!U)return[];return Z.filter((F)=>I.intersectsBox(F.box)).map((F)=>({id:F.spec.id,shown:F.shown,pixels:Math.round(F.size*U[1].clientHeight/U[2]),queued:r1.has(F),built:[...F.built.keys()],painting:W1?.entry===F,hidden:F.hidden,batch:V[F.slot],fade:F.fade&&[F.fade.from,F.fade.to,F.fade.voxels||""].join(">"),levels:F.spec.replaces.map((p)=>F.region.architecture.level?.(p)).join(","),target:F.target,prebaked:Boolean(F.prebaked)}))},top(U){let F=Z.find((A1)=>A1.spec.place===U||A1.spec.replaces.includes(U)||A1.spec.clip?.model===U),p=F&&[...F.built.values()].find((A1)=>A1.visible);if(!p)return null;if(!C2.has(p))C2.set(p,new e1.Box3().setFromObject(p).max.y);return C2.get(p)},pick(U){let F=U.intersectObjects(B.children.filter((p)=>p.visible),!0);for(let p of F){let A1=p.object.userData.landmark;if(p.object.userData.batch){if(A1=Z[p.object.geometry.attributes.slot.getX(p.face.a)],!A1||V[A1.slot])continue}if(!A1)continue;let U1=A1.spec.place||A1.spec.replaces[0]||A1.spec.clip?.model;if(U1)return{id:U1,distance:p.distance}}},group:B}}import*as D2 from"three";var B6=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1208.2,-705.8],[1209.8,-488.2],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];var A0=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],E3=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],V6=800,p3=v8+0.25,M6=globalThis.requestIdleCallback?($)=>requestIdleCallback($,{timeout:200}):($)=>setTimeout($,16),k8={...S1,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1},treeShadowSpan:{value:320},treeForce:{value:-1}},m3=1.3,N6=Math.log(1.15),F0=`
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
    float cards=treeForce<0.?1.-smoothstep(c,c*${m3},span):treeForce;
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
}`,E0=`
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
}`;async function v7($){let J=await y2("art/3d/"+$,{read:"blob"});return new Response(J.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function x7($,J,X){let N=J.templates[X],K=N.vertexCount,H=N.vertexOffset*16,Q=new DataView($),B=new Float32Array(K*3),I=new Int8Array(K*3),_=new Uint16Array(K*2),Z=new Uint8Array(K),M=new Uint8Array(K),V=new Uint8Array(K);for(let E=0;E<K;E++){let L=H+E*16;for(let C=0;C<3;C++)B[3*E+C]=Q.getInt16(L+2*C,!0)/64,I[3*E+C]=Q.getInt8(L+6+C);Z[E]=Q.getUint8(L+9),_[2*E]=Q.getUint16(L+10,!0),_[2*E+1]=Q.getUint16(L+12,!0),M[E]=Q.getUint8(L+14),V[E]=Q.getUint8(L+15)}let W=new D2.BufferGeometry;return W.setAttribute("position",new D2.BufferAttribute(B,3)),W.setAttribute("normal",new D2.BufferAttribute(I,3,!0)),W.setAttribute("uv",new D2.BufferAttribute(_,2,!0)),W.setAttribute("kind",new D2.BufferAttribute(Z,1)),W.setAttribute("drop",new D2.BufferAttribute(M,1)),W.setAttribute("ao",new D2.BufferAttribute(V,1)),W.setIndex(new D2.BufferAttribute(new Uint16Array($,J.vertexBytes+N.indexOffset*2,N.indexCount),1)),W}function f7($){let J=$.attributes.kind.array,X=$.attributes.position.array,N=$.index.array,G=[],K=[];for(let V=0;V<J.length;V++)if(J[V]===2)K.push(V);for(let V=0;V<N.length;V+=3)if(J[N[V]]===4)G.push(N[V],N[V+1],N[V+2]);if(K.length<8)return null;let H=0,Q=0,B=K[0],I=K[0];for(let V of K){if(H+=X[V*3],Q+=X[V*3+2],X[V*3+1]>X[B*3+1])B=V;if(X[V*3+1]<X[I*3+1])I=V}H/=K.length,Q/=K.length;let _=[,,,,,,].fill(-1),Z=[,,,,,,].fill(-1);for(let V of K){if(V===B||V===I)continue;let W=X[V*3]-H,E=X[V*3+2]-Q,L=W*W+E*E,C=Math.floor((Math.atan2(E,W)/Math.PI+1)*3)%6;if(L>Z[C])Z[C]=L,_[C]=V}let M=_.filter((V)=>V>=0);if(M.length<3)return null;for(let V=0;V<M.length;V++){let W=M[V],E=M[(V+1)%M.length];G.push(B,W,E,I,E,W)}return G}function b7($,J,X){let K=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],H=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],Q=[150,170,230,230,170,150],B=[0.5,0.75,0.5,0.6666666666666666],I=[],_=[],Z=[],M=[],V=[],W=[],E=[],L=[];for(let A of $){let q=0,R=Math.abs(Math.sin(A[0][0]*12.9898+A[0][1]*78.233)*43758.5453)%1;for(let S=0;S<A.length;S++){let[P,c]=A[S],[k,u]=A[Math.max(0,S-1)],[l,f]=A[Math.min(A.length-1,S+1)],g=l-k,m=f-u,w=Math.hypot(g,m)||1;if(g/=w,m/=w,S)q+=Math.hypot(P-k,c-u);let s=m,N1=-g,d=J(P,c),W1=B[0]+(B[1]-B[0])*Math.abs(q/4%2-1),$1=I.length/3;if(K.forEach(([I1,h],V1)=>{I.push(P+s*I1,d+h,c+N1*I1),_.push(Math.round(s*H[V1][0]*127),Math.round(H[V1][1]*127),Math.round(N1*H[V1][0]*127)),Z.push(Math.round(W1*65535),Math.round((B[2]+(B[3]-B[2])*V1/5)*65535)),M.push(2),V.push(0),W.push(Q[V1]),E.push(6,R,1)}),S)for(let I1=0;I1<5;I1++){let h=$1-6+I1,V1=$1+I1;L.push(h,V1,h+1,h+1,V1,V1+1)}}}let C=new D2.BufferGeometry;C.setAttribute("position",new D2.BufferAttribute(new Float32Array(I),3)),C.setAttribute("normal",new D2.BufferAttribute(new Int8Array(_),3,!0)),C.setAttribute("uv",new D2.BufferAttribute(new Uint16Array(Z),2,!0)),C.setAttribute("kind",new D2.BufferAttribute(new Uint8Array(M),1)),C.setAttribute("drop",new D2.BufferAttribute(new Uint8Array(V),1)),C.setAttribute("ao",new D2.BufferAttribute(new Uint8Array(W),1)),C.setAttribute("treeInfo",new D2.BufferAttribute(new Float32Array(E),3)),C.setIndex(new D2.BufferAttribute(new Uint32Array(L),1)),C.computeBoundingSphere();let O=new D2.Mesh(C,X);return O.renderOrder=p3,O.layers.enable(3),O}function P0($,J,X,N,G,K,H=new Set,Q=[]){let B=new D2.Group;$.add(B);let I=new Set(B6.map(([Z1,F1])=>Z1+","+F1)),_=(Z1)=>Y6.some(([F1,J1,j1])=>(Z1[1]-F1)**2+(Z1[2]-J1)**2<j1*j1),Z=[],M=[];J.forEach((Z1,F1)=>{if(!I.has(Z1[1]+","+Z1[2])&&!_(Z1)&&!H.has(Z1))Z.push(Z1),M.push(Number(G[F1])||0)});let V=new Uint8Array(Z.length),W=new Uint8Array(Z.length),E=new D2.ShaderMaterial({uniforms:k8,vertexShader:F0,fragmentShader:E0,side:D2.DoubleSide,defines:{INSTANCED:1,TREE_EQUAL:1},depthFunc:D2.EqualDepth,depthWrite:!1}),L=new D2.ShaderMaterial({uniforms:k8,vertexShader:F0,fragmentShader:E0,side:D2.DoubleSide,defines:{INSTANCED:1,TREE_PREPASS:1},colorWrite:!1}),C=new D2.ShaderMaterial({uniforms:k8,vertexShader:F0,fragmentShader:E0,side:D2.DoubleSide}),O=new D2.Object3D,A=new Map,q=new Map,R=!1,S,P=E3[o2().treeDetail]||E3[2],c=[],k=!1,u=null,l=0,f=null,g=!1,m=()=>!o2().treeDetail;k8.treeClumps.value=m()?0:1;let w=new Set,s=0,N1=0,d=0,W1=0,$1=new Map,I1=new Float32Array(Z.length),h=(Z1)=>Math.abs(Math.round(Z1[1]*7+Z1[2]*13))%2,V1=(Z1)=>Math.abs(Math.sin(Z1[1]*12.9898+Z1[2]*78.233)*43758.5453)%1,_1=(Z1)=>{let[,F1,J1,j1]=Z1;return O.position.set(F1,N(F1,J1),J1),O.rotation.set(0,Math.abs(F1*19+J1*37)%6.28,0),O.scale.setScalar(j1),O.updateMatrix(),O.matrix};function x1(Z1){let F1=M[Z1];return F1===1?5:F1===2?7:F1===3?4:F1===4?2:F1===5?9:0}let g1=A8.then(()=>Promise.all([v7("trees-species.bin.gz"),y2("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((Z1)=>Z1.ok?Z1.json():null).catch(()=>null),j8(()=>V8("art/3d/tree-atlas.webp")),S8()])).then(([Z1,F1,J1,j1])=>{j1.flipY=!1,j1.anisotropy=4,j1.generateMipmaps=!0,j1.minFilter=D2.LinearMipmapLinearFilter,k8.treeAtlas.value=j1,k8.treeBark.value=F1.barkCells.map((r)=>new D2.Vector4(...r));let c1=new Map;J.forEach((r,H1)=>c1.set(r,H1)),Z.forEach((r,H1)=>{let B1=J1?.species?.[c1.get(r)];V[H1]=B1===void 0?x1(H1):parseInt(B1,36),W[H1]=J1?.paint?.[c1.get(r)]==="1"?16:0;let o1=J1?.scale?.[c1.get(r)];if(o1)Z[H1]=[r[0],r[1],r[2],o1]});let a1=Z.map((r)=>r[3]).sort((r,H1)=>r-H1),C2=a1[a1.length>>1]||1;Z.forEach((r,H1)=>{let B1=Math.abs(Math.sin(r[1]*39.3468+r[2]*11.135)*24634.6345)%1;I1[H1]=Math.min(1.1,Math.max(0.93,Math.sqrt(r[3]/C2)))*(0.97+0.15*B1)});let U=new Map,F=(r)=>{if(!U.has(r))U.set(r,x7(Z1,F1,r));return U.get(r)},p=(r,H1)=>{let B1=0,o1=0,z1=0,X1=r.map((P1)=>{let T1=F(A0[V[P1]]+(H1?"-farlow-":"-far-")+h(Z[P1]));return B1+=T1.attributes.position.count,o1+=T1.index.count,T1.userData.coarse??=f7(T1)||Array.from(T1.index.array),z1+=T1.userData.coarse.length,T1}),n=new Float32Array(B1*3),Y2=new Int8Array(B1*3),F2=new Uint16Array(B1*2),Q2=new Uint8Array(B1),n2=new Uint8Array(B1),w1=new Uint8Array(B1),D=new Float32Array(B1*3),z=new Uint32Array(o1),x=new Uint32Array(z1),v=new Map,i=0,D1=0,M1=0;r.forEach((P1,T1)=>{let f1=X1[T1],p1=f1.attributes.position.count,L1=_1(Z[P1]).elements,G1=f1.attributes.position.array,A2=f1.attributes.normal.array,U2=V[P1],P2=V1(Z[P1]);for(let s1=0,X2=3*i;s1<p1;s1++,X2+=3){let I2=G1[3*s1],q2=G1[3*s1+1],H2=G1[3*s1+2];n[X2]=L1[0]*I2+L1[4]*q2+L1[8]*H2+L1[12],n[X2+1]=L1[1]*I2+L1[5]*q2+L1[9]*H2+L1[13],n[X2+2]=L1[2]*I2+L1[6]*q2+L1[10]*H2+L1[14];let s2=A2[3*s1],b2=A2[3*s1+1],u2=A2[3*s1+2],N8=L1[0]*s2+L1[4]*b2+L1[8]*u2,x2=L1[1]*s2+L1[5]*b2+L1[9]*u2,i2=L1[2]*s2+L1[6]*b2+L1[10]*u2,e=127/(Math.hypot(N8,x2,i2)||1);Y2[X2]=Math.round(N8*e),Y2[X2+1]=Math.round(x2*e),Y2[X2+2]=Math.round(i2*e),D[X2]=U2,D[X2+1]=P2,D[X2+2]=1}F2.set(f1.attributes.uv.array,i*2),Q2.set(f1.attributes.kind.array,i),n2.set(f1.attributes.drop.array,i),w1.set(f1.attributes.ao.array,i);for(let s1=0;s1<f1.index.count;s1++)z[D1+s1]=f1.index.array[s1]+i;for(let s1 of f1.userData.coarse)x[M1++]=s1+i;v.set(P1,{start:i,count:p1,template:f1}),i+=p1,D1+=f1.index.count});let Y1=new D2.BufferGeometry;Y1.setAttribute("position",new D2.BufferAttribute(n,3)),Y1.setAttribute("normal",new D2.BufferAttribute(Y2,3,!0)),Y1.setAttribute("uv",new D2.BufferAttribute(F2,2,!0)),Y1.setAttribute("kind",new D2.BufferAttribute(Q2,1)),Y1.setAttribute("drop",new D2.BufferAttribute(n2,1)),Y1.setAttribute("ao",new D2.BufferAttribute(w1,1)),Y1.setAttribute("treeInfo",new D2.BufferAttribute(D,3)),Y1.setIndex(new D2.BufferAttribute(z,1));let a=new D2.Mesh(Y1,C);a.renderOrder=p3,a.layers.enable(3),a.userData.full=Y1.index,a.userData.coarse=new D2.BufferAttribute(x,1),Y1.computeBoundingSphere();for(let P1 of v.values())P1.mesh=a;return{mesh:a,refs:v}},A1=()=>{let r=new Map;return Z.forEach((H1,B1)=>{let o1=[Math.floor(H1[1]/V6),Math.floor(H1[2]/V6)].join("/");if(!r.has(o1))r.set(o1,[]);r.get(o1).push(B1)}),[...r.values()]},U1=(r,H1)=>{for(let B1 of c)B.remove(B1),B1.geometry.dispose();c=[],A.clear(),k=H1,u=null;for(let{mesh:B1,refs:o1}of r){if(g)B1.geometry.setIndex(B1.userData.coarse);B.add(B1),c.push(B1);for(let[z1,X1]of o1)A.set(z1,X1)}for(let B1 of O1)r1(B1,!1);for(let B1 of w)if($1.has(B1))$2(B1,$1.get(B1));else r1(B1,!1)};if(f=(r,H1=!1)=>{let B1=++l,o1=A1();if(!H1){U1(o1.map((n)=>p(n,r)),r);return}let z1=[];u=r;let X1=()=>{if(B1!==l){for(let n of z1)n.mesh.geometry.dispose();return}if(z1.push(p(o1[z1.length],r)),z1.length<o1.length){M6(X1);return}U1(z1,r),X()};M6(X1)},f(m()),Q.length)B.add(b7(Q,N,C));for(let r of A0)for(let H1 of[0,1]){let B1=r+"-near-"+H1,o1=F(B1).clone();o1.setAttribute("treeInfo",new D2.InstancedBufferAttribute(new Float32Array(Math.max(3*E3[2].count,P.count)*3),3));let z1=new D2.InstancedMesh(o1,E,Math.max(3*E3[2].count,P.count));z1.renderOrder=p3,z1.layers.enable(3),z1.count=0,z1.frustumCulled=!1;let X1=new D2.InstancedMesh(o1,L,z1.instanceMatrix.count);X1.instanceMatrix=z1.instanceMatrix,X1.renderOrder=p3-0.01,X1.layers.enable(3),X1.count=0,X1.visible=!1,X1.frustumCulled=!1,z1.userData.pre=X1,B.add(X1,z1),q.set(B1,z1)}if(R=!0,X(),K?.(),k1)b1(k1);if(S)Z2(...S)}).catch((Z1)=>console.warn("Trees",Z1));function r1(Z1,F1){let{mesh:J1,start:j1,count:c1}=A.get(Z1),a1=J1.geometry.attributes.kind,C2=A.get(Z1).kinds??=a1.array.slice(j1,j1+c1);if(F1)a1.array.set(C2,j1);else a1.array.fill(9,j1,j1+c1);a1.addUpdateRange(j1,c1),a1.needsUpdate=!0}let k1=null,O1=new Set,b=(Z1)=>{let F1=Z1[1]-k1.x,J1=Z1[2]-k1.z,j1=F1*k1.dx+J1*k1.dz;return j1>-(k1.back??k1.r)&&j1<k1.length&&Math.abs(F1*k1.dz-J1*k1.dx)<k1.r+3.4*Z1[3]};function b1(Z1){if(k1=Z1,!R)return;for(let F1 of O1)if(!w.has(F1))r1(F1,!0);if(O1=new Set,k1)Z.forEach((F1,J1)=>{if(b(F1)){if(O1.add(J1),!w.has(J1))r1(J1,!1)}});if(s=0,S)Z2(...S);X()}let h1=(Z1)=>Math.max(1,Math.round(P.span*I1[Z1])),v1=1.24;function $2(Z1,F1){let{mesh:J1,start:j1,count:c1}=A.get(Z1),a1=J1.geometry.attributes.treeInfo,C2=F1?-F1:1;for(let U=j1;U<j1+c1;U++)a1.array[3*U+2]=C2;a1.addUpdateRange(3*j1,3*c1),a1.needsUpdate=!0}function Z2(Z1,F1,J1=S?.[2]){if(S=[Z1.clone(),F1,J1],!R)return;let{flat:j1,radius:c1}=P,a1=J1?Math.sin(J1.azimuth):0,C2=J1?Math.cos(J1.azimuth):0,U=J1?Math.sin(J1.pitch):1,F=J1?Math.cos(J1.pitch):0,p=J1&&!j1?(w1)=>{let D=w1[1]-Z1.x,z=w1[2]-Z1.z;return Math.hypot(D*C2-z*a1,(D*a1+z*C2)*U-5.5*w1[3]*F)}:(w1)=>Math.hypot(w1[1]-Z1.x,w1[2]-Z1.z),A1=12+0.2*F1,U1=F1*(J1?.aspect||1)/2,r=F1/2,H1=J1&&!j1?(w1)=>{let D=w1[1]-Z1.x,z=w1[2]-Z1.z;return Math.max(0,Math.abs(D*C2-z*a1)-U1,Math.abs((D*a1+z*C2)*U-5.5*w1[3]*F)-r)}:()=>0,B1=P.span*v1*m3,o1=j1?()=>F1<=P.span:(w1)=>F1<B1*(w.has(w1)?1.5:1.25),z1=J1?.aspect||1,X1=J1&&!j1?(w1)=>{let D=w1[1]-Z1.x,z=w1[2]-Z1.z;return Math.max(Math.abs(D*C2-z*a1)/z1,Math.abs((D*a1+z*C2)*U-5.5*w1[3]*F))}:p,n=Z.map((w1,D)=>[j1?p(w1):X1(w1),D,H1(w1)]).filter(([w1,D,z])=>!O1.has(D)&&o1(D)&&(!j1||w1<c1)&&z<(w.has(D)?2*A1:A1)).sort((w1,D)=>w.has(D[1])-w.has(w1[1])||w1[0]-D[0]),Y2=n.filter((w1)=>w1[2]===0);d=Y2.length,n.length=Math.min(n.length,3*P.count);let F2=(w1)=>(w1[1]-Z1.x)*a1+(w1[2]-Z1.z)*C2;n.sort(J1&&!j1?(w1,D)=>F2(Z[D[1]])-F2(Z[w1[1]]):(w1,D)=>w1[0]-D[0]);let Q2=new Set(n.map(([,w1])=>w1));if(!j1){let w1=Math.exp(Math.round(Math.log(F1)/N6)*N6),D=k8.treeShadowSpan.value;if(w1!==D){let z=(x)=>[...$1.values()].some((v)=>x>v&&x<v*m3);if(k8.treeShadowSpan.value=w1,z(D)||z(w1))N1++,X()}}if(Math.abs(F1-s)<s*0.12&&Q2.size===w.size&&[...Q2].every((w1)=>w.has(w1)))return;for(let w1 of w)if(!Q2.has(w1)){if($1.has(w1))$2(w1,0),$1.delete(w1);r1(w1,!O1.has(w1))}for(let w1 of q.values())w1.count=0,w1.visible=!1;let n2=new Set;for(let[w1,D]of n){let z=Z[D],x=q.get(A0[V[D]]+"-near-"+h(z)),v=x.geometry.attributes.treeInfo;if(x.count>=x.instanceMatrix.count)continue;let i=P.detail;if(j1){if(!w.has(D))r1(D,!1)}else{let D1=h1(D),M1=w.has(D)?$1.get(D):void 0,Y1=Math.max(1,Math.floor(F1/m3)),a=M1??D1;if(M1===void 0&&Y1<D1&&s>0)a=Y1,J2.add(D);if($1.get(D)!==a)$2(D,a),$1.set(D,a);i+=2+a,M2.set(D,[x,x.count])}x.visible=!0,n2.add(D),v.setXYZ(x.count,V[D]+W[D],V1(z),i),v.needsUpdate=!0,x.setMatrixAt(x.count++,_1(z)),x.instanceMatrix.needsUpdate=!0}for(let w1 of w)if(!n2.has(w1)&&Q2.has(w1)){if($1.has(w1))$2(w1,0),$1.delete(w1);r1(w1,!0)}for(let w1 of q.values())w1.userData.pre.count=w1.count,w1.userData.pre.visible=w1.visible;if(W1=Y2.filter((w1)=>!n2.has(w1[1])).length,w=n2,s=F1,N1++,X(),J2.size&&!W2)W2=setTimeout(N2,K2)}let J2=new Set,M2=new Map,K2=60,W2=0;function N2(){W2=0;let Z1=S?.[1];for(let F1 of J2){let J1=M2.get(F1);if(!w.has(F1)||!J1||!Z1){J2.delete(F1);continue}let j1=h1(F1),c1=$1.get(F1)??j1,a1=c1>=Z1?j1:Math.min(j1,Math.max(c1+1,Math.round(c1*1.04)));if(a1>=j1)a1=j1,J2.delete(F1);$2(F1,a1),$1.set(F1,a1);let[C2,U]=J1,F=C2.geometry.attributes.treeInfo;F.setZ(U,P.detail+2+a1),F.needsUpdate=!0}if(J2.size)W2=setTimeout(N2,K2);else N1++;X()}if(D8((Z1,F1)=>{P=E3[F1.treeDetail]||E3[2],s=0,k8.treeClumps.value=F1.treeDetail>0?1:0;let J1=!F1.treeDetail;if(f){if(J1===k)l++,u=null;else if(J1!==u)f(J1,!0)}if(S)Z2(...S)}),/(?:^|[#&?])debug\b/.test(location.hash+location.search))globalThis.__trees={uniforms:k8,stats:()=>({kept:Z.length,shown:w.size,wanted:d,hullIn:W1,rising:J2.size,fading:$1.size,shadowSpan:k8.treeShadowSpan.value,c:[...$1.values()].sort((Z1,F1)=>Z1-F1)})};return{group:B,update:Z2,get version(){return N1},loaded:g1.then(()=>{},()=>{}),coarse(Z1){if(Z1===g)return;g=Z1;for(let F1 of c)F1.geometry.setIndex(Z1?F1.userData.coarse:F1.userData.full)},cut(Z1){if(Z1!==k1&&(Z1||k1))b1(Z1)},season(Z1,F1){if(F1!==void 0)k8.treeDay.value=F1},renderShadow(Z1,F1,J1){if(!R)return;let j1=J1.layers.mask,c1=F1.background,a1=Z1.autoClear;k8.treeDepth.value=1,J1.layers.set(3),F1.background=null,Z1.autoClear=!1,Z1.render(F1,J1),k8.treeDepth.value=0,J1.layers.mask=j1,F1.background=c1,Z1.autoClear=a1}}}var U6=()=>Y8.tier!=="low",y7="2",c3=new Map;function u7($,J){if(!c3.has($))c3.set($,y2($+"facade-layout.json"+G6(J),{tries:3}).catch((X)=>{throw c3.delete($),X}));return c3.get($)}var G6=($)=>($?$+"&":"?")+"atlas="+y7;async function L0($,J,X,N){let G=["colour"+X,"mask"+X,...$.includes("tsinghua")?[]:["sky"]],[K,...H]=await Promise.all([u7($,J),...G.map((Q)=>j8(()=>V8($+"facade-"+Q+".webp"+G6(J),{priority:N}),{tries:3}))]);for(let Q of H)Q.anisotropy=4;return{textures:H,layout:K}}var D6="orbit-worker.js?v=overview11";async function C0($,J){let X=globalThis.campusWorkers?.pop()||null;if(!X&&typeof Worker==="function")X=new Worker(D6),X.onerror=(Z)=>{Z.preventDefault?.(),X.failed=!0};let N=await J,G=N.geometryRevision?"?v="+encodeURIComponent(N.geometryRevision):"",K=$+"campus.bin.gz"+G,H=()=>y2(K,{read:"blob",options:{cache:"reload"},tries:3}),Q=U3($+"campus-first.bin.gz"),B=y2(Q||K,{read:"blob",fetcher:O8}).then((Z)=>({blob:Z}),(Z)=>({error:Z}));return{catalog:N,geometry:B,appearance:()=>L0($,G,"-preview").then((Z)=>({atlas:Z,full:!1}),()=>L0($,G,"").then((Z)=>({atlas:Z,full:!0}))).catch((Z)=>{return console.warn("Building appearance",$,Z),null}),revision:G,reload:H,full:Q?()=>y2(K,{read:"blob",tries:3}):null,worker:X}}function h7($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function T0($,J,X,N,G,K,H,Q,B=()=>""){let{catalog:I,revision:_}=J,Z=I.models,M=l5($,I,H,K,X),V=new Uint8Array(Z.length),W=new R1.DataTexture(V,Z.length,1,R1.RedFormat,R1.UnsignedByteType);W.needsUpdate=!0;let E=new R1.TextureLoader,L=()=>Y8.tier==="low"?1:4,C=E.load("art/3d/materials-preview.webp",X);C.anisotropy=L();let O=new R1.DataTexture(Uint8Array.from(Z.flatMap((T)=>[Y0[T.id]||0,Math.round(255*h7(B(T.id))),Math.round(255*(T.wallLum??0.5)),255])),Z.length,1,R1.RGBAFormat);O.needsUpdate=!0;let A=(T)=>Z.flatMap((y)=>y[T]?[...y[T].map((o)=>Math.min(255,Math.round(o*128))),255]:[0,0,0,0]),q=Z.flatMap((T)=>T.roofSw!==void 0?[T.roofSw,0,0,255]:[0,0,0,0]),R=new R1.DataTexture(Uint8Array.from([...A("tone"),...A("roofTone"),...q]),Z.length,3,R1.RGBAFormat);R.needsUpdate=!0;let S=!1,P=!1,c=Z.some((T)=>Y0[T.id]),k={...K,...z5,...s5(Z,H),finishes:{value:O},tones:{value:R},masonry:{value:C},masonryReady:{value:0},palette:{value:C},paletteNormal:{value:C},paletteDetail:{value:0},visibility:{value:W},count:{value:Z.length},clipLo:{value:Array.from({length:8},()=>new R1.Vector3)},clipHi:{value:Array.from({length:8},()=>new R1.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},u=new Float32Array(Z.length*8),l=new Set(e8.flatMap((T)=>T.replaces||[]));for(let[T,y]of Z.entries())u.set(y.bounds.slice(0,3),T*8),u[T*8+3]=l.has(y.id)?1:0,u.set(y.bounds.slice(3).map((o,K1)=>Math.max(0.01,o-y.bounds[K1])),T*8+4);let f=new R1.DataTexture(u,2,Z.length,R1.RGBAFormat,R1.FloatType);f.needsUpdate=!0,Object.assign(k,{boxTexture:{value:f},facadeCrisp:{value:U6()},faceColour:{value:C},faceMask:{value:C},faceSky:{value:C},faceColourPrev:{value:C},faceMaskPrev:{value:C},faceSwap:{value:1},faceSkyWeight:{value:new R1.Vector2(0,0)},faceReady:{value:0},faceRects:{value:C},faceGutter:{value:2},faceAtlas:{value:new R1.Vector2(1,1)}});let g=new Map;D8(()=>{k.facadeCrisp.value=U6(),g.clear(),C.anisotropy=L(),C.needsUpdate=!0,X()});function m(T,y,o){if(Date.now()<(g.get(T)||0))return;g.set(T,1/0),V8(y,{priority:"low",flipY:!0}).then((K1)=>{if(X1){K1.dispose();return}K1.anisotropy=L(),o(K1),X()},()=>g.set(T,Date.now()+30000))}let w=!1,s=0;function N1(T){if(T.value>0)return;let y=performance.now();T.value=0.001;let o=(K1)=>{if(X1)return;let y1=Math.min(1,Math.max(0,(K1-y)/450));if(T.value=Math.max(0.001,1-(1-y1)*(1-y1)*(1-y1)),X(),y1<1)requestAnimationFrame(o)};requestAnimationFrame(o)}function d({textures:[T,y,o],layout:K1}){if(k.faceReady.value){if(k.faceColourPrev.value!==C)k.faceColourPrev.value.dispose(),k.faceMaskPrev.value.dispose();if(k.faceColourPrev.value=k.faceColour.value,k.faceMaskPrev.value=k.faceMask.value,k.faceSky.value!==C)k.faceSky.value.dispose();let y1=performance.now(),u1=[k.faceColour.value,k.faceMask.value];k.faceSwap.value=0;let l1=(V2)=>{if(X1)return;let t1=Math.min(1,Math.max(0,(V2-y1)/450));if(k.faceSwap.value=1-(1-t1)*(1-t1)*(1-t1),X(),t1<1)return requestAnimationFrame(l1);if(k.faceColourPrev.value===u1[0]){for(let L2 of u1)L2.dispose();k.faceColourPrev.value=k.faceMaskPrev.value=C}};requestAnimationFrame(l1)}if(k.faceRects.value===C){let y1=new Map(K1.ids.map((V2,t1)=>[V2,t1])),u1=new Float32Array(Z.length*20);for(let[V2,t1]of Z.entries()){let L2=y1.get(t1.id);if(L2!==void 0)u1.set(K1.rects.slice(L2*20,L2*20+20),V2*20)}let l1=new R1.DataTexture(u1,5,Z.length,R1.RGBAFormat,R1.FloatType);l1.needsUpdate=!0,k.faceRects.value=l1,k.faceAtlas.value.set(...K1.size),k.faceGutter.value=K1.gutter}k.faceColour.value=T,k.faceMask.value=y,k.faceSky.value=o||C,N1(k.faceReady)}function W1(T,y=!1){let o=T?H.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(y)o.SOLID=1;return new R1.ShaderMaterial({side:R1.DoubleSide,uniforms:k,defines:o,vertexShader:`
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
        ${r5}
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
        ${k5}
        #ifdef FACADES
        ${a5}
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
        }`})}let $1=W1(!0),I1=W1(!1),h=W1(!0,!0),V1=W1(!1,!0);G0(I1),G0(V1);let _1=!1,x1=!1,g1=null;function r1(){if(x1||X1)return;x1=!0;let T=new R1.BufferGeometry;T.setAttribute("position",new R1.Float32BufferAttribute(new Float32Array(9),3)),T.setAttribute("tint",new R1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),T.setAttribute("owner",new R1.Float32BufferAttribute(new Float32Array(3),1)),T.setAttribute("roofNormal",new R1.Int8BufferAttribute(new Int8Array(12),4,!0));let y=new R1.Group;y.add(new R1.Mesh(T,V1),new R1.Mesh(T,h));for(let o of y.children)o.frustumCulled=!1;n8(y,()=>{if(T.dispose(),X1)return;_1=!0,O1(),X()})}let k1=()=>new Set(Q2.map((T)=>T.owner));function O1(){if(!_1)return;let T=k1(),y=new Set;for(let u1 of L1.keys())y.add(u1);let o=(u1,l1)=>{let V2=!y.has(u1)&&V[u1]===255,t1=V2&&!T.has(u1)?V1:V2?h1(u1,l1):I1;if(!Array.isArray(t1)&&l1.geometry.groups.length)l1.geometry.clearGroups(),l1.geometry.userData.splitKey=null;if(l1.material!==t1){l1.material=t1;let L2=Array.isArray(t1)?I1:t1;for(let c2 of l1.children)if(c2.material===I1||c2.material===V1)c2.material=L2}};for(let[u1,l1]of W2)o(u1,l1);let K1=s1?.requested();if(K1!=null&&s1.showing(K1))for(let u1 of s1.meshes())o(K1,u1);let y1=(u1)=>y.has(u1)||T.has(u1);if(g1)for(let[u1,l1]of K2.entries())b1(l1,g1[u1],y1);if(D)b1(D,null,y1,y.size+T.size)}let b=[h,$1];function b1(T,y,o,K1){let y1=T.geometry,u1=h,l1=null,V2=y?y.some(o):K1>0;if(V2&&!i.size)u1=$1;else if(V2){u1=b,l1=[];let t1=(L2,c2)=>{let h2=i.get(L2);if(!h2||!h2[1])return;let j2=l1.at(-1);if(j2&&j2[2]===c2&&j2[0]+j2[1]===h2[0])j2[1]+=h2[1];else l1.push([h2[0],h2[1],c2])};if(y)for(let L2 of y)t1(L2,o(L2)?1:0);else for(let L2 of i.keys())t1(L2,o(L2)?1:0)}if(!l1&&!y1.groups.length){T.material=u1;return}if(y1.clearGroups(),l1)for(let[t1,L2,c2]of l1)y1.addGroup(t1,L2,c2);T.material=u1}function h1(T,y){let o=Q2.slice(0,8).filter((l1)=>l1.owner===T).map((l1)=>l1.box),K1=o.map((l1)=>l1.join(",")).join(";"),y1=y.geometry,u1=y.userData.split;if(u1?.key!==K1){let l1=y1.getAttribute("position").array,V2=y1.index?.array,t1=V2?V2.length:y1.getAttribute("position").count,c2=[],h2=-1,j2=0,Q8=(f2)=>{if(h2>=0&&h2<2&&f2>j2)c2.push([j2,f2-j2,h2])};for(let f2=0;f2<t1/3;f2++){let H8=V2?V2[f2*3]*3:f2*9,I8=V2?V2[f2*3+1]*3:f2*9+3,s8=V2?V2[f2*3+2]*3:f2*9+6,y8=!0,W8=!1;for(let d2 of o){let d8=!1,K3=!0;for(let U8=0;U8<3;U8++){let r8=l1[H8+U8],X3=l1[I8+U8],u8=l1[s8+U8];if(r8<d2[U8]-0.01&&X3<d2[U8]-0.01&&u8<d2[U8]-0.01||r8>d2[U8+3]+0.01&&X3>d2[U8+3]+0.01&&u8>d2[U8+3]+0.01)d8=!0;if(!(Math.min(r8,X3,u8)>d2[U8]+0.01&&Math.max(r8,X3,u8)<d2[U8+3]-0.01))K3=!1}if(K3){W8=!0;break}if(!d8)y8=!1}let n1=W8?h2===1?1:2:y8?0:1;if(n1!==h2)Q8(f2*3),h2=n1,j2=f2*3}Q8(t1);let p2=[];for(let f2 of c2){let H8=f2[2]===0&&f2[1]<3000?[f2[0],f2[1],1]:f2,I8=p2.at(-1);if(I8&&I8[2]===H8[2]&&H8[0]-I8[0]-I8[1]<=(H8[2]===1?3000:0))I8[1]=H8[0]+H8[1]-I8[0];else p2.push([...H8])}u1=y.userData.split={key:K1,groups:p2,materials:u1?.materials||[V1,I1]}}if(y1.userData.splitKey!==K1||!y1.groups.length){y1.clearGroups();for(let[l1,V2,t1]of u1.groups)y1.addGroup(l1,V2,t1);y1.userData.splitKey=K1}return u1.materials}let v1=new R1.BufferGeometry;v1.setAttribute("position",new R1.Float32BufferAttribute(new Float32Array(9),3)),v1.setAttribute("tint",new R1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),v1.setAttribute("owner",new R1.Float32BufferAttribute(new Float32Array(3),1));let $2=new R1.Mesh(v1,$1);$2.frustumCulled=!1,$.add($2);let Z2,J2=null,M2=0,K2=[],W2=new Map,N2=new Map,Z1=new R1.Vector3,F1=new R1.Matrix4,J1=new R1.Frustum,j1=new R1.Frustum,c1=new R1.Frustum,a1=new R1.Matrix4,C2=new R1.Vector3,U=new R1.Vector2,F=Z.map((T)=>new R1.Box3(new R1.Vector3(...T.bounds.slice(0,3)),new R1.Vector3(...T.bounds.slice(3)))),p=F.map((T)=>T.getSize(new R1.Vector3).length()),A1=new Map,U1=3,r=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),H1=new Set,B1=[],o1=[],z1=new Set,X1=!1,n=!1,Y2=new Float64Array(Z.length),F2=new Set,Q2=[],n2=new Set;for(let T=0;T<Z.length;T++){let y=Z[T],o=Math.floor(y.origin[0]/180)+","+Math.floor(y.origin[2]/180);if(!N2.has(o))N2.set(o,[]);N2.get(o).push({index:T,origin:y.origin,count:y.count,offset:y.offset,retint:y.retint,bounds:y.bounds})}function w1(T,y){let o=new R1.BufferGeometry;if(o.setAttribute("position",new R1.BufferAttribute(T.position,3)),o.setAttribute("tint",new R1.BufferAttribute(T.tint,4,!0)),o.setAttribute("owner",new R1.BufferAttribute(T.owner,1)),T.roof)o.setAttribute("roofNormal",new R1.BufferAttribute(T.roof,4,!0));if(T.index)o.setIndex(new R1.BufferAttribute(T.index,1));if(T.box&&T.box[0]<=T.box[3]){let y1=T.box;o.boundingBox=new R1.Box3(new R1.Vector3(y1[0],y1[1],y1[2]),new R1.Vector3(y1[3],y1[4],y1[5])),o.boundingSphere=o.boundingBox.getBoundingSphere(new R1.Sphere)}else e5(o,T.position);let K1=new R1.Mesh(o,y);if(K1.renderOrder=v8,y===$1)K1.layers.enable(2),$.add(K1);else n8(K1,()=>{if(!K1.userData.gone)$.add(K1),X()});return K1}let D=null,z=!1;function x(T,y,o){let K1=new R1.BufferGeometry;K1.setAttribute("position",new R1.BufferAttribute(T.position,3)),K1.setAttribute("tint",new R1.BufferAttribute(T.tint,4,!0)),K1.setAttribute("owner",new R1.BufferAttribute(T.owner,1));let y1=T.position;for(let[l1,[V2,t1]]of y.entries()){let L2=new R1.BufferGeometry;for(let j2 of["position","tint","owner"])L2.setAttribute(j2,K1.getAttribute(j2));L2.setDrawRange(V2,t1);let c2=L2.boundingBox=new R1.Box3;if(o&&t1)c2.min.fromArray(o,l1*6),c2.max.fromArray(o,l1*6+3);else for(let j2=V2;j2<V2+t1;j2++)c2.expandByPoint(Z1.set(y1[j2*3],y1[j2*3+1],y1[j2*3+2]));L2.boundingSphere=c2.getBoundingSphere(new R1.Sphere);let h2=new R1.Mesh(L2,$1);h2.renderOrder=v8,h2.layers.enable(2),$.add(h2),K2.push(h2)}let u1=[...N2.values()];if(u1.length===y.length)g1=u1.map((l1)=>l1.map((V2)=>V2.index));if(o){K1.boundingBox=new R1.Box3;for(let l1 of K2)K1.boundingBox.union(l1.geometry.boundingBox);K1.boundingSphere=K1.boundingBox.getBoundingSphere(new R1.Sphere)}else K1.computeBoundingBox(),K1.computeBoundingSphere();D=new R1.Mesh(K1,$1),D.renderOrder=v8,D.visible=!1,$.add(D);for(let l1 of F2)Y1(l1,!0);for(let l1 of new Set(Q2.map((V2)=>V2.owner)))P1(l1)}let v=new Map,i=new Map;function D1(T=(y)=>Z[y].count){i.clear();let y=0;for(let o of N2.values())for(let K1 of o){let y1=T(K1.index);i.set(K1.index,[y,y1*3]),y+=y1*3}}D1();function M1(T,y){let[o,K1]=i.get(y);T.addUpdateRange(o*3,K1*3),T.needsUpdate=!0}function Y1(T,y){if(!D)return;let o=D.geometry.getAttribute("position"),K1=o.array,[y1,u1]=i.get(T);if(y&&!v.has(T)){if(!u1)return;v.set(T,K1.slice(y1*3,(y1+u1)*3));for(let l1=y1+1;l1<y1+u1;l1++)K1.copyWithin(l1*3,y1*3,y1*3+3);M1(o,T)}else if(!y&&v.has(T))K1.set(v.get(T),y1*3),v.delete(T),M1(o,T)}let a=new Map;function P1(T){if(!D)return;let y=D.geometry.getAttribute("position"),o=y.array,K1=a.get(T);if(K1)K1.idx.forEach((t1,L2)=>o.set(K1.keep.subarray(L2*3,L2*3+3),t1*3)),a.delete(T);let y1=Q2.filter((t1)=>t1.owner===T).map((t1)=>t1.box),u1=[],[l1,V2]=i.get(T);if(y1.length)for(let t1=l1;t1<l1+V2;t1+=3){let L2=(o[t1*3]+o[t1*3+3]+o[t1*3+6])/3,c2=(o[t1*3+1]+o[t1*3+4]+o[t1*3+7])/3,h2=(o[t1*3+2]+o[t1*3+5]+o[t1*3+8])/3;if(y1.some((j2)=>L2>j2[0]&&L2<j2[3]&&c2>j2[1]&&c2<j2[4]&&h2>j2[2]&&h2<j2[5]))u1.push(t1,t1+1,t1+2)}if(u1.length){let t1=new Float32Array(u1.length*3);u1.forEach((L2,c2)=>t1.set(o.subarray(L2*3,L2*3+3),c2*3));for(let L2=0;L2<u1.length;L2+=3){let c2=u1[L2]*3;for(let h2 of[u1[L2+1],u1[L2+2]])o.set(o.subarray(c2,c2+3),h2*3)}a.set(T,{idx:u1,keep:t1})}M1(y,T)}let T1=new Set,f1=0,p1=null,L1=new Map,G1=[];function A2(T){f1=0,G1.length=0,$.updateMatrixWorld();for(let[y,o]of L1){G1.push(F[y].clone().applyMatrix4($.matrixWorld));let K1=Math.min(1,D3(o,T,o.duration||200)/(o.duration||200));if(V[y]=Math.round(o.from+(o.to-o.from)*K1),K1===1){if(L1.delete(y),!o.to&&W2.has(y))W2.get(y).visible=!1;o.done?.()}}if(W.needsUpdate=!0,O1(),X.damage)X.damage(G1);else X();if(L1.size)f1=requestAnimationFrame(A2)}function U2(T,y,o=0){if(F2.has(T))return;let K1=y?255:0;if(L1.get(T)?.to===K1||!L1.has(T)&&V[T]===K1)return;if(o&&!K1){if(L1.delete(T),V[T]=0,W.needsUpdate=!0,O1(),o>1)X();return}if(L1.set(T,{from:V[T],to:K1,start:performance.now(),duration:200}),O1(),!f1)f1=requestAnimationFrame(A2)}function P2(){O1();for(let T of T1){let y=W2.get(T);if(y)y.visible=!s1.showing(T);let o=y||s1.showing(T)?255:0;U2(T,o!==0)}X()}let s1=o5(Z,_,(T)=>w1(T,I1),(T)=>{T.userData.gone=!0,$.remove(T),T.geometry.dispose()},P2);function X2(T){let y=W2.get(T);if(!y)return;y.userData.gone=!0,$.remove(y),y.geometry.dispose();for(let o of y.children)o.geometry.dispose();W2.delete(T),V[T]=0,W.needsUpdate=!0}function I2(){if(!Q()||!n||X1)return;while(H1.size<U1){let T=(K1)=>!W2.has(K1)&&!z1.has(K1)&&!H1.has(K1),y=B1.find(T)??o1.find(T);if(y===void 0)return;H1.add(y);let o=Z[y];Z2.postMessage({key:y,url:H+"models/"+o.file+".bin.gz"+_,roofs:!0,glazing:!0,groups:[[{index:y,origin:o.origin,offset:0,count:o.detail,retint:o.retint}]]})}}function q2(T){if(X1||n)return;if(++M2>=3){console.error(H+"campus.bin.gz",T),G();return}J.full=null,console.warn("Retrying overview",H,T),setTimeout(()=>{if(X1)return;J.reload().then((y)=>{J2={...J2,compressed:y},Z2.postMessage(J2)},(y)=>{console.error(H+"campus.bin.gz",y),G()})},d3(M2))}function H2(){if(J.worker?.failed)J.worker.terminate();Z2=J.worker&&!J.worker.failed?J.worker:new Worker(D6),J.worker=null,Z2.onmessage=b2,Z2.onerror=(T)=>{if(T.preventDefault?.(),Z2.terminate(),X1)return;if(++s2>=3){console.error("Geometry worker",H,T.message),G();return}setTimeout(()=>{if(X1)return;if(H2(),H1.clear(),!n&&J2)Z2.postMessage(J2);else I2();if(u2&&!N8)Q3.then(i2)},d3(s2))}}let s2=0;function b2({data:T}){if(X1)return;if(T.error){if(T.key==="base"){q2(T.error);return}if(T.key==="full"){e(T.error);return}let y=T.key,o=(A1.get(y)||0)+1;if(A1.set(y,o),z1.add(y),H1.delete(y),o<3)setTimeout(()=>{z1.delete(y),I2()},o*1200);I2();return}if(T.batch){if(T.key==="base")$.remove($2),v1.dispose();if(T.key==="full"){E1(T);return}if(T.key==="base"&&T.counts)D1((y)=>T.counts[y]);if(T.key==="base"&&T.ranges)x(T.batch,T.ranges,T.boxes);else if(T.key==="base"){let y=w1(T.batch,$1);K2.push(y)}else if(B1.includes(T.key)||o1.includes(T.key)){let y=B1.includes(T.key),o=w1(T.batch,I1);if(W2.set(T.key,o),o.visible=y&&!s1.showing(T.key),y)U2(T.key,!0);let K1=t5(Z[T.key],T.key,H);if(K1){let y1=new R1.Mesh(K1,I1);y1.renderOrder=v8,o.add(y1)}O1()}X()}if(T.done){if(T.key==="full")return;if(T.key==="base"){if(!n)n=!0,N(),r1();if(J.full&&!u2)u2=!0,Q3.then(i2)}else H1.delete(T.key);I2()}}let u2=!1,N8=!1,x2=0;function i2(){if(X1)return;J.full().then((T)=>{if(!X1)Z2.postMessage({key:"full",compressed:T,groups:[...N2.values()],merged:!0})},e)}function e(T){if(X1)return;if(++x2<3)setTimeout(i2,d3(x2));else console.warn("Full overview",H,T?.message||T)}function E1({batch:T,ranges:y,boxes:o}){if(X1||!T||N8)return;N8=!0;for(let K1 of K2)$.remove(K1),K1.geometry.dispose();if(K2.length=0,D)$.remove(D),D.geometry.dispose(),D=null;v.clear(),a.clear(),D1(),x(T,y,o),D.visible=z;for(let K1 of K2)K1.visible=!z;O1(),X()}H2(),J.geometry.then(({blob:T,error:y})=>{if(y){console.error("Overview geometry",H,y),G();return}J2={key:"base",compressed:T,groups:[...N2.values()],merged:!0},Z2.postMessage(J2)});let _2=F.reduce((T,y)=>T.union(y),new R1.Box3),B2=null;function S2(){return B2??=J.appearance().then((T)=>{if(!T||X1)return;if(w){for(let y of T.atlas.textures)y.dispose();return}d(T.atlas),w=T.full,X()}),B2}J.geometry=null;let R2=!1;function w2(){if(R2||!p1||X1)return;R2=!0,queueMicrotask(()=>{if(R2=!1,!X1)e2.update(...p1)})}let e2={inView(T){return T.updateMatrixWorld(),J1.setFromProjectionMatrix(F1.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse)),J1.intersectsBox(_2)},requestAppearance:S2,surfaces(){return D?{position:D.geometry.getAttribute("position").array,owner:D.geometry.getAttribute("owner").array,models:Z}:null},setWide(T){if(z=T,!D||D.visible===T)return;D.visible=T;for(let y of K2)y.visible=!T},shadowPass(T){if(!D)return;if(z){if(T)D.layers.enable(2);else D.layers.disable(2);return}D.visible=T;for(let y of K2)y.visible=!T;if(T)D.layers.enable(2);else D.layers.disable(2)},update(T,y,o,K1){if(p1=[T,y,o,K1],F1.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),J1.setFromProjectionMatrix(F1),!B2&&J1.intersectsBox(_2))w3.then(S2);let y1=o/Math.max(1,y.clientHeight);if(n&&y1<1.5)M(J1);if(Z1.copy(C2).project(T),C2.copy(T.position),Math.hypot(Z1.x,Z1.y)<2)U.set(-Z1.x,-Z1.y);else U.set(0,0);if(U.lengthSq()>0.000001)U.normalize();a1.makeScale(0.5555555555555556,0.5555555555555556,1),a1.elements[12]=-U.x*0.35,a1.elements[13]=-U.y*0.35,j1.setFromProjectionMatrix(a1.multiply(F1));let u1=[],l1=[];for(let n1=0;n1<Z.length;n1++){let d2=Z[n1];if(F2.has(n1)||n2.has(n1)||!j1.intersectsBox(F[n1]))continue;let d8=p[n1]*y.clientHeight/o,K3=T1.has(n1),U8=d2.id===K1;if(d8<(K3?58:62)&&!U8)continue;Z1.fromArray(d2.origin).project(T);let r8=Math.hypot(Z1.x,Z1.y);if(!J1.intersectsBox(F[n1])){l1.push([d8/(1+0.8*r8)*(1+0.6*Math.max(0,(Z1.x*U.x+Z1.y*U.y)/Math.max(r8,0.001))),n1]);continue}u1.push([U8?1/0:d8,n1,K3])}u1.sort((n1,d2)=>d2[0]-n1[0]),l1.sort((n1,d2)=>d2[0]-n1[0]);let{triangleBudget:V2,nearModels:t1,textureSize:L2}=o2(),c2=L2>=1024;B1=[];let h2=0;if(r)u1.length=l1.length=0;for(let[,n1]of u1){if(B1.length&&(h2+Z[n1].detail>V2||B1.length>=t1))continue;B1.push(n1),h2+=Z[n1].detail}o1=[];let j2=0;for(let[,n1]of l1){if(o1.length>=t1/2||j2+Z[n1].detail>V2*0.5)break;o1.push(n1),j2+=Z[n1].detail}let Q8=new Set(B1);if(T1=Q8,c2&&n&&!w&&Date.now()>=s)s=1/0,G3.then(()=>L0(H,_,"","low")).then((n1)=>{if(X1)return;d(n1),w=!0,X()}).catch(()=>{s=Date.now()+30000});if(n&&!P)P=!0,G3.then(()=>{if(X1)return;let n1=j5();if(n1.albedo!=="materials-preview")m(n1.albedo,"art/3d/"+n1.albedo+".webp",(d2)=>{k.palette.value=d2});if(n1.normal)m(n1.normal,"art/3d/"+n1.normal+".webp",(d2)=>{k.paletteNormal.value=d2,N1(k.paletteDetail)})});if(n&&c&&!k.masonryReady.value&&!S)S=!0,G3.then(()=>f3("campus-masonry")).then((n1)=>{if(X1)return;k.masonry.value=n1,N1(k.masonryReady),X()}).catch(()=>{}).finally(()=>{S=!1});let p2=null,f2=1/0;if(y1<0.125)for(let n1 of B1){if(!Z[n1].parts)continue;Z1.fromArray(Z[n1].origin).project(T);let d2=Z[n1].id===K1?0:Math.hypot(Z1.x,Z1.y)*(s1.showing(n1)?0.8:1);if(d2<0.9&&d2<f2)f2=d2,p2=n1}s1.update(p2);let H8=performance.now(),I8=new Set(o1);for(let n1 of B1)Y2[n1]=H8;let s8=[...W2.keys()].filter((n1)=>!Q8.has(n1)&&!L1.has(n1)).sort((n1,d2)=>I8.has(d2)-I8.has(n1)||Y2[d2]-Y2[n1]),y8=0,W8=V2*(Y8.tier==="low"?0.6:1);for(let n1 of s8)if((y8+=Z[n1].detail)>W8)X2(n1);a1.makeScale(0.7407407407407407,0.7407407407407407,1),c1.setFromProjectionMatrix(a1.multiply(F1));for(let[n1,d2]of W2){let d8=Q8.has(n1)||J1.intersectsBox(F[n1])?0:c1.intersectsBox(F[n1])?2:1;U2(n1,Q8.has(n1),d8),d2.visible=(Q8.has(n1)||V[n1]>0)&&!s1.showing(n1)}I2()},inspect(T){let y=Z.findIndex((o)=>o.id===T);return{index:y,replaced:F2.has(y),mask:V[y],near:W2.has(y),nearVisible:W2.get(y)?.visible,parts:s1.showing(y),partMeshes:s1.meshes().length,desired:B1.includes(y),ahead:o1.includes(y),pending:[...H1]}},debugLevel(T){for(let[y,o]of W2)V[y]=T===null?T1.has(y)?255:0:T,o.visible=V[y]>0&&!s1.showing(y);L1.clear(),W.needsUpdate=!0,O1(),X()},streaming(){let T=(y)=>[...y].map((o)=>Z[o].id);return{atlas:w?"full":k.faceReady.value>0?"preview":"none",desired:T(B1),ahead:T(o1),near:T(W2.keys()),pending:T(H1),failed:T(z1),triangles:B1.reduce((y,o)=>y+Z[o].detail,0),inView:Z.map((y,o)=>[y.id,j1.intersectsBox(F[o]),J1.intersectsBox(F[o]),Math.round(p[o]*p1[1].clientHeight/p1[2]),y.detail,V[o],F2.has(o),y.file,y.bounds.map((K1)=>Math.round(K1))]).filter((y)=>y[2]).map((y)=>y.join("|"))}},level(T){let y=Z.findIndex((o)=>o.id===T);if(y<0||F2.has(y)||L1.has(y)||s1.showing(y)||s1.requested()===y)return null;return V[y]===255&&W2.get(y)?.visible?"near":V[y]===0?"far":null},yieldTo(T){let y=Z.findIndex((o)=>o.id===T);if(y<0||n2.has(y))return;n2.add(y),w2()},replace(T,y,o=0){let K1=Z.findIndex((u1)=>u1.id===T);if(K1<0)return!1;n2.delete(K1);let y1=y&&o?e2.level(T):null;if(y1){if(F2.add(K1),B1=B1.filter((u1)=>u1!==K1),T1.delete(K1),y1==="far")X2(K1);if(y1==="near")Y1(K1,!0),L1.set(K1,{from:255,to:0,start:performance.now(),duration:o,done:()=>{if(F2.has(K1))X2(K1),V[K1]=255,W.needsUpdate=!0,O1()}});else L1.set(K1,{from:0,to:255,start:performance.now(),duration:o,done:()=>{if(F2.has(K1))Y1(K1,!0),O1()}});if(O1(),!f1)f1=requestAnimationFrame(A2);return X(),w2(),!0}if(y){if(F2.add(K1),L1.delete(K1),B1=B1.filter((u1)=>u1!==K1),T1.delete(K1),X2(K1),V[K1]=255,s1.showing(K1)||s1.requested()===K1)s1.update(null);Y1(K1,!0)}else F2.delete(K1),L1.delete(K1),V[K1]=0,Y1(K1,!1);return W.needsUpdate=!0,O1(),X(),w2(),!0},clip(T,y,o){let K1=Z.findIndex((y1)=>y1.id===T);if(K1<0)return!1;if(Q2=Q2.filter((y1)=>y1.owner!==K1||!y.includes(y1.box)),o)for(let y1 of y)Q2.push({owner:K1,box:y1});if(Q2.length>8)console.warn("Too many clip boxes",Q2.length);return Q2.slice(0,8).forEach((y1,u1)=>{k.clipLo.value[u1].fromArray(y1.box,0),k.clipHi.value[u1].fromArray(y1.box,3),k.clipOwner.value[u1]=y1.owner}),k.clipCount.value=Math.min(8,Q2.length),P1(K1),O1(),X(),!0},pick(T){let y=T.intersectObjects([...W2.values()].filter((o)=>o.visible).concat(s1.meshes(),K2),!1);for(let o of y){let K1=o.object.geometry.getAttribute("owner").getX(o.face.a);if((o.object===D||K2.includes(o.object))&&V[K1])continue;return{id:Z[K1].id,distance:o.distance}}}};return e2}function I6($,J,X,N,G){let K=Math.ceil(2*N/1.5),H=J-N,Q=X-N,B=new Float32Array(K*K).fill(-1e4),I=new Float32Array(K*K).fill(-1e4),_=new Float32Array(K*K).fill(1e4),Z=(V,W)=>[Math.floor((V-H)/1.5),Math.floor((W-Q)/1.5)],M=(V,W,E,L,C,O)=>{let[A,q]=Z(V,W),[R,S]=Z(E,L);for(let P=Math.max(0,q);P<=Math.min(K-1,S);P++)for(let c=Math.max(0,A);c<=Math.min(K-1,R);c++){if(O&&!O(H+(c+0.5)*1.5,Q+(P+0.5)*1.5))continue;let k=P*K+c;if(C>B[k])B[k]=C}};for(let{position:V,owner:W,models:E}of $.meshes){let L=new Uint8Array(E.length);E.forEach((C,O)=>{if(G.has(C.id))L[O]=1});for(let C=0;C+8<V.length;C+=9){let O=V[C],A=V[C+2],q=V[C+3],R=V[C+5],S=V[C+6],P=V[C+8],c=Math.min(O,q,S),k=Math.max(O,q,S),u=Math.min(A,R,P),l=Math.max(A,R,P);if(k<H||c>H+K*1.5||l<Q||u>Q+K*1.5)continue;if(L[W[C/3]])continue;let f=(q-O)*(P-A)-(S-O)*(R-A);if(Math.abs(f)<0.0001)continue;let g=Math.max(V[C+1],V[C+4],V[C+7]);if(k-c<1.5&&l-u<1.5){M(c,u,k,l,g);continue}let m=Math.sign(f);M(c,u,k,l,g,(w,s)=>m*((q-O)*(s-A)-(w-O)*(R-A))>=-0.6&&m*((S-q)*(s-R)-(w-q)*(P-R))>=-0.6&&m*((O-S)*(s-P)-(w-S)*(A-P))>=-0.6)}}for(let{id:V,bounds:W}of $.boxes||[]){if(G.has(V))continue;let E=(W[3]-W[0])*0.08,L=(W[5]-W[2])*0.08;M(W[0]+E,W[2]+L,W[3]-E,W[5]-L,W[4])}for(let[V,W,E,L,C]of $.trees||[]){if(Math.abs(V-J)>N+C||Math.abs(W-X)>N+C)continue;let[O,A]=Z(V-C,W-C),[q,R]=Z(V+C,W+C);for(let S=Math.max(0,A);S<=Math.min(K-1,R);S++)for(let P=Math.max(0,O);P<=Math.min(K-1,q);P++){let c=H+(P+0.5)*1.5-V,k=Q+(S+0.5)*1.5-W;if(c*c+k*k>C*C)continue;let u=S*K+P;I[u]=Math.max(I[u],E),_[u]=Math.min(_[u],L)}}return{n:K,x0:H,z0:Q,solid:B,crown:I,crownLow:_}}function P3($,J,X,N,G=!0,K=null){let H=Math.PI/180,Q=Math.cos(N*H),B=[Math.sin(X*H)*Q,Math.sin(N*H),Math.cos(X*H)*Q],[I,_,Z,M,V,W]=J,E=Math.max(1,V-_),L=[],C=(f,g,m,w,s,N1)=>{let d=f*B[0]+g*B[2];if(d<0.12)return;for(let W1=0;W1<5;W1++)for(let[$1,I1]of[[0,2],[0.3,1.2],[0.65,0.7]]){let h=(W1+0.5)/5,V1=Math.min(1.5,E*0.3);L.push([m+(s-m)*h+f*0.6,_+V1+(E-V1)*$1*0.9,w+(N1-w)*h+g*0.6,d*I1])}};C(0,1,I,W,M,W),C(0,-1,I,Z,M,Z),C(1,0,M,Z,M,W),C(-1,0,I,Z,I,W);for(let f=0;f<3;f++)for(let g=0;g<3;g++)L.push([I+(M-I)*(f+0.5)/3,V+0.3,Z+(W-Z)*(g+0.5)/3,0.35]);if(K)for(let f of[-3,0,3])for(let g of[1.2,3.5,Math.min(E,8)]){let m=K[0]+B[2]*f+B[0]*0.8,w=K[1]-B[0]*f+B[2]*0.8;L.push([m,_+g,w,3])}let{n:O,x0:A,z0:q,solid:R,crown:S,crownLow:P}=$,c=-1e4;for(let f=0;f<R.length;f++){if(R[f]>c)c=R[f];if(S[f]>c)c=S[f]}let k=1.0499999999999998/Math.max(0.2,Math.hypot(B[0],B[2])),u=0,l=0;for(let[f,g,m,w]of L){let s=0;for(let N1=k;;N1+=k){let d=f+B[0]*N1,W1=g+B[1]*N1,$1=m+B[2]*N1;if(W1>c)break;let I1=Math.floor((d-A)/1.5),h=Math.floor(($1-q)/1.5);if(I1<0||h<0||I1>=O||h>=O)break;let V1=h*O+I1;if(W1<R[V1]+2){s=1;break}if(G&&W1<S[V1]&&W1>P[V1]){if(s+=0.3,s>=1){s=1;break}}}u+=s*w,l+=w}return l?u/l:0}var l3=35,o3=20,R0=14,q0=24;function _6($,J,X,N,{turn:G=!0,maxPitch:K=l3,turnLimit:H=45,trees:Q=!0,entrance:B=null}={}){let I=G?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((M)=>Math.abs(M)<=H):[0],_=[N];for(let M=Math.ceil((N+1)/5)*5;M<=K;M+=5)_.push(M);let Z={azimuth:X,pitch:N,hidden:P3($,J,X,N,Q,B),cost:0};if(Z.cost=Z.hidden,Z.hidden<0.08)return Z;for(let M of I)for(let V of _){if(!M&&V===N)continue;let W=P3($,J,X+M,V,Q,B),E=W+0.0045*Math.abs(M)+0.006*(V-N);if(E<Z.cost)Z={azimuth:X+M,pitch:V,hidden:W,cost:E}}return Z}function O6($,J,X,{entrance:N=null,aspect:G=1,free:K=1,shift:H=0,low:Q=0.22,extent:B=0,least:I=22,wall:_=0,roof:Z=1,over:M=Z}={}){let V=J*Math.PI/180,W=X*Math.PI/180,E=Math.sin(V),L=Math.cos(V),C=Math.cos(V),O=-Math.sin(V),A=($[0]+$[3])/2,q=($[2]+$[5])/2,R=($[3]-$[0])/2,S=($[5]-$[2])/2,P=A,c=q;if(N)[P,c]=N;else if(Math.max(R,S)>10.5){let x1=0.92*Math.min(Math.abs(E)>0.001?R/Math.abs(E):1e9,Math.abs(L)>0.001?S/Math.abs(L):1e9);P=A+E*x1,c=q+L*x1}let k=0,u=0,l=0;for(let x1 of[$[0],$[3]])for(let g1 of[$[2],$[5]])for(let r1 of[$[1],$[4]]){let k1=x1-P,O1=g1-c,b=k1*C+O1*O;k=Math.min(k,b),u=Math.max(u,b),l=Math.max(l,-(k1*E+O1*L)*Math.sin(W)+(r1-$[1])*Math.cos(W))}let g=1.08*Math.min(u-k,N?90:1e9)/Math.max(G,0.8),m=l/((0.47+Q)*K),w=B||Math.max(I,g,Math.min(m,1.5*Math.max(g,40)*Math.max(1,0.75/K))),s=(_||$[4]-$[1])*Math.cos(W),N1=Math.max(0,l-s),d=H-Q*K,W1=(x1)=>Math.max(0,(0.5-d)*x1-s)/x1,I1=[((x1)=>Math.min(N1/x1,W1(x1)))(w),W1(w)];if(I1[0]>M){if(w=Math.max(I,Math.min(w,s/Math.max(0.05,0.5-d-Z))),W1(w)>Z)d=Math.min(H+0.08,0.5-Z-s/w)}let h=w*G,V1=Math.max(-h/6,Math.min(h/6,(k+u)/2)),_1=-d*w/Math.max(0.2,Math.sin(W));return{target:[P-E*_1+C*V1,$[1],c-L*_1+O*V1],extent:w,entrance:[P,c],width:u-k,roof:[...I1,W1(w)]}}import*as a2 from"three";function A6([$,J,X,N,G,K],H){let Q=-N,B=X,I=H($,J),_=G/2,Z=Math.max(2,Math.round(G/3.6)),M=[];for(let V=0;V<=Z;V++){let W=-_+0.15+(G-0.3)*V/Z;for(let E of[-1,1]){let L=E*(K/2-0.25),C=$+X*W+Q*L,O=J+N*W+B*L;M.push([C,Math.min(I,H(C,O)-0.03),O,W,L])}}return M}var F6={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},L3=48,Z3=0.9,n3=1.12,p7=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],E6=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],m7=[0.25,0.2,0.06,0.24,0.28,0.1],S0={...S1,bikeExtras:{value:1},bikeScale:{value:0.05}},c7=`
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
}`,d7=`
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
}`;function l7(){let $=[],J=[],X=[],N=[];function G(V,W,E,L,C,O,A){let q=[V,W,E,L];for(let R of[0,1,2,0,2,3])$.push(...q[R]),J.push(...C),N.push(O),X.push(...A?A[R]:[0,0])}G([-Z3,0,0],[Z3,0,0],[Z3,n3,0],[-Z3,n3,0],[0,0,1],0,[[-Z3,0],[Z3,0],[Z3,n3],[-Z3,n3]]);let K=0.31,H=1.01;G([K-0.02,H,-0.28],[K+0.02,H,-0.28],[K+0.02,H,0.28],[K-0.02,H,0.28],[0,1,0],1),G([K+0.02,H-0.025,-0.28],[K+0.02,H-0.025,0.28],[K+0.02,H+0.005,0.28],[K+0.02,H+0.005,-0.28],[1,0,0],1),G([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let Q=0.47,B=0.79,I=0.8,_=0.99,Z=0.17;G([Q,I,-Z],[B,I,-Z],[B,_,-Z],[Q,_,-Z],[0,0,-1],3),G([B,I,Z],[Q,I,Z],[Q,_,Z],[B,_,Z],[0,0,1],3),G([B,I,-Z],[B,I,Z],[B,_,Z],[B,_,-Z],[1,0,0],3),G([Q,I,Z],[Q,I,-Z],[Q,_,-Z],[Q,_,Z],[-1,0,0],3),G([Q,I,-Z],[Q,I,Z],[B,I,Z],[B,I,-Z],[0,1,0],3);let M=new a2.InstancedBufferGeometry;return M.setAttribute("position",new a2.Float32BufferAttribute($,3)),M.setAttribute("normal",new a2.Float32BufferAttribute(J,3)),M.setAttribute("uv",new a2.Float32BufferAttribute(X,2)),M.setAttribute("part",new a2.Float32BufferAttribute(N,1)),M}function o7($,J){let X=[],N=[],G=[],K=[0.3,0.72,0.74],H=[0.17,0.55,0.47];for(let[B,I,_,Z,M,V]of $){let W=-Z,E=_,L=J(B,I),A=(f,g,m)=>[B+_*f+W*g,L+m,I+Z*f+E*g],q=(f)=>2.3+0.55*Math.cos(Math.PI*f/V),R=(f,g,m,w)=>{let s=[g[0]-f[0],g[1]-f[1],g[2]-f[2]],N1=[m[0]-f[0],m[1]-f[1],m[2]-f[2]],d=[s[1]*N1[2]-s[2]*N1[1],s[2]*N1[0]-s[0]*N1[2],s[0]*N1[1]-s[1]*N1[0]],W1=Math.hypot(...d)||1;if(d[1]<0)d.forEach(($1,I1)=>d[I1]=-d[I1]);for(let $1 of[f,g,m])X.push(...$1),N.push(...w),G.push(d[0]/W1,d[1]/W1,d[2]/W1)},S=(f,g,m,w,s)=>{R(f,g,m,s),R(f,m,w,s)},P=M/2,c=6,k=[...Array(7)].map((f,g)=>-V/2+V*g/6);for(let f=0;f<6;f++){let[g,m]=[k[f],k[f+1]];S(A(-P,g,q(g)),A(P,g,q(g)),A(P,m,q(m)),A(-P,m,q(m)),K)}let u=Math.max(2,Math.round(M/3.6)),l=A6([B,I,_,Z,M,V],J);for(let f=0;f<=u;f++){let g=-P+0.15+(M-0.3)*f/u;for(let m of[0,1]){let[,w,,,s]=l[2*f+m],N1=w-L;S(A(g-0.045,s,N1),A(g+0.045,s,N1),A(g+0.045,s,q(s)),A(g-0.045,s,q(s)),H),S(A(g,s-0.045,N1),A(g,s+0.045,N1),A(g,s+0.045,q(s)),A(g,s-0.045,q(s)),H)}for(let m=0;m<6;m++){let[w,s]=[k[m],k[m+1]];S(A(g-0.04,w,q(w)-0.12),A(g+0.04,w,q(w)-0.12),A(g+0.04,s,q(s)-0.12),A(g-0.04,s,q(s)-0.12),H)}}for(let f of[-1,1]){let g=f*(V/2-0.25);S(A(-P,g,q(g)-0.2),A(P,g,q(g)-0.2),A(P,g,q(g)-0.02),A(-P,g,q(g)-0.02),H)}}let Q=new a2.BufferGeometry;return Q.setAttribute("position",new a2.Float32BufferAttribute(X,3)),Q.setAttribute("color",new a2.Float32BufferAttribute(N,3)),Q.setAttribute("normal",new a2.Float32BufferAttribute(G,3)),Q.computeBoundingSphere(),Q}var n7=()=>new a2.ShaderMaterial({uniforms:S1,vertexColors:!0,side:a2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${Z8}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function i3($){let J=Math.sin($*12.9898)*43758.5453;return J-Math.floor(J)}function P6($,J,X,N){let G=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",K=new a2.Group;K.name="street-life",$.add(K);let H=null,Q=!1,B=null,I=null,_=null,Z=null,M=!1,V=null,W="",E=()=>G?null:F6[Y8.tier];function L(){if(Q||H||!E())return;Q=!0,fetch("art/environment/street-life.json").then((R)=>{if(!R.ok)throw Error("street-life");return R.json()}).then((R)=>{if(H=R,C(),V)q(...V)}).catch((R)=>{Q=!1,console.warn("Street life",R)})}function C(){let R=[],S=[],P=[],c=[],k=[];for(let[m,w,s,N1,d,W1,$1,I1,h]of H.rows){let V1=m7[W1]??0.25;for(let _1=0;_1<d;_1++){let x1=i3(I1*31.7+_1*7.13+m*0.01);if(x1>$1)continue;let g1=i3(x1*91.3+_1),r1=i3(g1*57.1+I1),k1=m+s*_1*H.pitch+(r1-0.5)*0.08,O1=w+N1*_1*H.pitch,b=h+(g1-0.5)*0.32+(r1<0.08?Math.PI:0),b1=(g1-0.5)*0.24,h1=k1+Math.cos(h)*b1,v1=O1+Math.sin(h)*b1;R.push(h1),S.push(v1),P.push(X(h1,v1)),c.push(b);let $2=i3(I1*3.1+Math.floor(_1/6)*17.7),Z2=$2<V1,J2=Z2?p7[Math.floor($2/V1*3)%3]:E6[Math.floor(g1*E6.length*0.999)];k.push(Math.round(J2[0]*255),Math.round(J2[1]*255),Math.round(J2[2]*255),Z2||g1>0.62?255:0)}}B={px:Float32Array.from(R),pz:Float32Array.from(S),py:Float32Array.from(P),yaw:Float32Array.from(c),colour:Uint8Array.from(k),count:R.length},I=new Map;for(let m=0;m<B.count;m++){let w=Math.floor(B.px[m]/L3)+","+Math.floor(B.pz[m]/L3);if(!I.has(w))I.set(w,[]);I.get(w).push(m)}let u=l7(),l=F6.high.count,f=new a2.InstancedBufferAttribute(new Float32Array(l*4),4),g=new a2.InstancedBufferAttribute(new Uint8Array(l*4),4,!0);if(f.setUsage(a2.DynamicDrawUsage),g.setUsage(a2.DynamicDrawUsage),u.setAttribute("iPose",f),u.setAttribute("iColor",g),u.instanceCount=0,_=new a2.Mesh(u,new a2.ShaderMaterial({uniforms:S0,vertexShader:c7,fragmentShader:d7,side:a2.DoubleSide})),_.frustumCulled=!1,_.visible=!1,K.add(_),H.sheds.length)Z=new a2.Mesh(o7(H.sheds,X),n7()),Z.layers.enable(2),K.add(Z);A()}function O(R){if(!H||M===R)return;M=R;for(let S of H.hide)for(let P of J)if(P.architecture?.replace(S,R))break}function A(){let R=E();if(Z)Z.visible=!!R;if(O(!!R),!R&&_)_.visible=!1;W="",N()}function q(R,S){V=[R.clone(),S];let P=E();if(!P){if(_?.visible)_.visible=!1,N();return}if(!H){L();return}let c=S/Math.max(320,innerHeight);if(S0.bikeScale.value=c,S>P.span||c>0.12){if(_.visible)_.visible=!1,N();return}S0.bikeExtras.value=P.extras&&S<260?1:0;let k=S*1.35+20,u=k*0.2,l=[Math.round(R.x/u),Math.round(R.z/u),Math.round(Math.log2(S)*4),P.count].join("/");if(l===W){if(!_.visible)_.visible=!0,N();return}W=l;let f=[],g=Math.floor((R.x-k)/L3),m=Math.floor((R.x+k)/L3),w=Math.floor((R.z-k)/L3),s=Math.floor((R.z+k)/L3);for(let I1=g;I1<=m;I1++)for(let h=w;h<=s;h++){let V1=I.get(I1+","+h);if(!V1)continue;for(let _1 of V1){let x1=Math.hypot(B.px[_1]-R.x,B.pz[_1]-R.z);if(x1<k)f.push(x1,_1)}}let N1=[];for(let I1=0;I1<f.length;I1+=2)N1.push(I1);if(N1.length>P.count)N1=N1.sort((I1,h)=>f[I1]-f[h]).slice(0,P.count);let d=_.geometry,W1=d.attributes.iPose,$1=d.attributes.iColor;N1.forEach((I1,h)=>{let V1=f[I1+1];W1.array.set([B.px[V1],B.py[V1],B.pz[V1],B.yaw[V1]],h*4),$1.array.set(B.colour.subarray(V1*4,V1*4+4),h*4)}),d.instanceCount=N1.length,W1.clearUpdateRanges(),$1.clearUpdateRanges(),W1.addUpdateRange(0,N1.length*4),$1.addUpdateRange(0,N1.length*4),W1.needsUpdate=$1.needsUpdate=!0,_.visible=N1.length>0,N()}return D8(()=>{if(H)A();else L();if(V)q(...V)}),L(),{group:K,update:q,stats:()=>({loaded:!!H,bikes:B?.count||0,shown:_?.visible?_.geometry.instanceCount:0,sheds:H?.sheds.length||0})}}async function v$($,J,X,N){let G=()=>$.isConnected,K=(Y)=>$.querySelector("#"+Y),H=K("orbit-status"),Q=K("view"),B=K("view")?.querySelector(".sky-wash"),I=K("orbit-canvas"),_=K("place"),Z=O2.MathUtils.clamp,M=O2.MathUtils.degToRad,V=O2.MathUtils.radToDeg,W={clientWidth:0,clientHeight:0};function E(){W.clientWidth=Q.clientWidth,W.clientHeight=Q.clientHeight}E();let L=new URLSearchParams(location.search).get("pixel")==="1",C=window.CAMPUS,O=new Map([...window.PKU_BUILDINGS,...C.landscapes,...C.places].map((Y)=>[Y.id,Y])),A=new O2.Raycaster,q=new O2.Vector2,R;function S(Y){X?.(!1,Y)}let P=(Y)=>j8(Y,{tries:2,onRetry:(j,t)=>console.warn("Retrying map data",t,j?.message||j)}),c=y2("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:O8}),k=[C0("art/3d/",c),P(()=>Q0()),y2("data/heritage-trees.json",{fetcher:O8}),y2("data/map-names.json",{fetcher:O8}),P(()=>Q0("art/tsinghua/")),C0("art/tsinghua/",R3("catalog")),R3("places"),y2("art/environment/scene.json?v=20261203s",{fetcher:O8}),y2("art/environment/water-tiles.json",{fetcher:O8}),P(()=>b5())],u=0,[l,f,g,m,w,s,N1,d,W1,$1]=await Promise.all(k.map((Y)=>Y.then((j)=>{return N?.(30+Math.round(36*++u/k.length),"正在载入地形与道路"),j})));Promise.all([l.geometry,s.geometry]).then(X5);let I1=l.catalog,h=s.catalog,V1=(Y,j)=>Y>=f.info.bounds[0]&&j>=f.info.bounds[1]&&Y<=f.info.bounds[2]&&j<=f.info.bounds[3],_1={...f,info:{...f.info,labels:[...f.info.labels,...w.info.labels]},height:(Y,j)=>V1(Y,j)?f.height(Y,j):w.height(Y,j),set:(Y,j)=>{f.set(Y,j),w.set(Y,j)}};for(let Y of N1)if(!O.has(Y.id))O.set(Y.id,{...Y,campus:"thu"});for(let Y of m){let j=O.get(Y.id);O.set(Y.id,{...j,...Y,name:Y.guide?Y.name:j?.name||Y.name,aliases:[...new Set([...Y.aliases||[],Y.name,j?.name].filter(Boolean))]})}j6(O),O.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let x1={...S6,...q6(I1)};I1.models=I1.models.filter((Y)=>!x1[Y.id]);for(let Y of Object.keys(x1))O.delete(Y);for(let[Y,j]of[[I1,f],[h,w]])for(let t of Y.models){let C1=u0(t,j);t.origin[1]+=C1,t.bounds[1]+=C1,t.bounds[4]+=C1}try{R=await j8(()=>new O2.WebGLRenderer({canvas:I,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(Y){throw Object.assign(Error("WebGL initialization failed",{cause:Y}),{code:"graphics"})}T6(R.getContext());let g1=L&&new URLSearchParams(location.search).get("bake")==="1";if(g1)for(let Y of _3)Object.assign(o2(Y),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(g1)s3("high","override");R.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let r1=new O2.WebGLRenderTarget(1,1);Q5((Y)=>{let j=R.getRenderTarget();R.setRenderTarget(r1);try{return R.compileAsync(Y,O1,k1)}finally{R.setRenderTarget(j)}});let k1=new O2.Scene;k1.background=new O2.Color(15197654);let O1=new O2.OrthographicCamera(-100,100,100,-100,0.1,1e4),b=new N0(O1,I);function b1(Y){b.mouseButtons.LEFT=Y?O2.MOUSE.ROTATE:O2.MOUSE.PAN,b.mouseButtons.RIGHT=O2.MOUSE.ROTATE,K("pan-mode").setAttribute("aria-pressed",String(!Y)),K("rotate-mode").setAttribute("aria-pressed",String(Y));let j=L?"拖动平移":Y?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",t=L?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";Q.setAttribute("aria-label",(L?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?t:j+"。滚轮缩放。")),$.querySelector(".hint").textContent=j+"　/　滚轮缩放　/　点击建筑定位"}K("pan-mode").onclick=()=>b1(!1),K("rotate-mode").onclick=()=>b1(!0),b1(!1),b.minPolarAngle=M(25),b.maxPolarAngle=M(70),b.screenSpacePanning=!1,b.enableDamping=!1,b.rotateSpeed=0.65,b.zoomSpeed=1.05,b.zoomToCursor=!0;let h1=new Map([...I1.models,...h.models].map((Y)=>[Y.id,Y]));for(let Y of O.values()){let j=Y.members?.map((t)=>h1.get(t)).filter(Boolean);if(j?.length)Y.bounds=[0,1,2].map((t)=>Math.min(...j.map((C1)=>C1.bounds[t]))).concat([3,4,5].map((t)=>Math.max(...j.map((C1)=>C1.bounds[t]))))}for(let Y of I1.models)if(!O.has(Y.id))O.set(Y.id,{id:Y.id,name:"未命名建筑 "+Y.id.split("/").pop(),district:"未命名建筑"});let v1=new Intl.Collator("zh-CN",{numeric:!0}),$2=new Set(C.places.map((Y)=>Y.id)),Z2=new Map;for(let Y of[...O.values()].sort((j,t)=>v1.compare(j.name,t.name))){let j=$2.has(Y.id)?"校园地标":Y.district||"建筑";if(!Z2.has(j)){let t=document.createElement("optgroup");t.label=j,Z2.set(j,t)}Z2.get(j).append(new Option(Y.name,Y.id))}if(Z2.has("校园地标"))_.append(Z2.get("校园地标"));for(let[Y,j]of Z2)if(Y!=="校园地标")_.append(j);let J2=!1,M2=null,K2=0,W2,N2,Z1="",F1=!1,J1,j1,c1,a1,C2,U,F=K("place-card"),p=(Y,j)=>[39.992-j/111034.48,116.304+Y/85403.82];function A1(Y){let j=O.get(Y),t=h1.get(Y);if(t)return[t.origin[0],t.origin[2]];if(j?.bounds)return[(j.bounds[0]+j.bounds[3])/2,(j.bounds[2]+j.bounds[5])/2];if(j?.point)return j.point;let C1=F2.anchor(j);return[C1.x,C1.z]}function U1(Y){let j=O.get(Y);if(!j){F.hidden=!0;return}let t=j.campus==="thu"||(j.district||"").startsWith("清华")?"清华大学":"北京大学",C1=$2.has(j.id)?"校园地标":j.district||"建筑";K("place-kicker").textContent=C1.includes("清华")||C1.includes("北大")||C1==="校园地标"?C1+" · "+t:t+" · "+C1,K("place-name").textContent=j.name;let q1=k6(j.name,j.aliases),d1=j.heightNote?"高度 "+j.heightNote:q1.length?"又称 "+q1.join(" · "):"",i1=K("place-note");i1.textContent=d1,i1.hidden=!d1;let[r2,$8]=p(...A1(Y));F.dataset.coords=r2.toFixed(5)+", "+$8.toFixed(5);let g2=K("place-copy");g2.lastChild.textContent="复制坐标",g2.title=F.dataset.coords,F.hidden=!1}function r(Y){if(Y===Z1&&F.hidden===!Y)return;if(Z1=Y,_.value=Y,U1(Y),Y)B1(Y)}function H1(){try{let Y=JSON.parse(localStorage.getItem("campus-recent-places-v1")||"[]");return Array.isArray(Y)?Y.filter((j)=>typeof j==="string"):[]}catch{return[]}}function B1(Y){try{localStorage.setItem("campus-recent-places-v1",JSON.stringify([Y,...H1().filter((j)=>j!==Y)].slice(0,5)))}catch{}}K("place-close").onclick=()=>{r(""),p1(),M1(),clearTimeout(N2),N2=setTimeout(f1,100)},K("place-locate").onclick=()=>{if(Z1)u2(Z1)},K("place-sun").onclick=()=>{let Y=K("env-button");if(Y.getAttribute("aria-expanded")!=="true")Y.click()},K("place-copy").onclick=async()=>{let Y=K("place-copy"),j=Y.lastChild;try{await navigator.clipboard.writeText(F.dataset.coords),j.textContent="已复制"}catch{j.textContent=F.dataset.coords}clearTimeout(Y._reset),Y._reset=setTimeout(()=>{j.textContent="复制坐标"},1800)},new ResizeObserver(()=>{$.style.setProperty("--place-card-h",(F.hidden?0:F.offsetHeight)+"px")}).observe(F);let o1=new O2.Group;k1.add(o1);let z1=s0(R),X1=P0(k1,[...f.info.trees,...w.info.trees,...d.extraTrees||[],...d.streetTrees||[],...d.avenueTrees||[]],M1,_1.height,d.forms,()=>n.invalidate(),Y8.tier==="low"?new Set(d.streetTrees||[]):new Set,d.hedges||[]),n=T5(k1,R,X1,d,_1.height,M1,()=>{clearTimeout(N2),N2=setTimeout(f1,180)},K,G),Y2={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(Y)=>a1?.top(Y)},F2=u5(O,h1,$2,_1,u2,K("pins"),I,[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")]),Q2=()=>200/O1.zoom,n2=l0(R,W1,M1),w1=R6({onLost(){if(delete I.dataset.ready,cancelAnimationFrame(K2),K2=0,n2.stop(),Y8.source!=="override"){let Y=_3.indexOf(Y8.tier);if(Y>0)s3(_3[Y-1],"recovery")}S("context")},onRestored(){delete I.dataset.ready,z1.invalidate(),n.invalidate(),M1()},onGiveUp:()=>S("graphics")});if(g1)window.__bake={look:(Y,j,t)=>G1(new O2.Vector3(Y,0,j),45,30,t),ready:()=>F1&&Boolean(I.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:R,scene:k1,camera:O1,controls:b,env:n,frames:z1,drawScene:(Y)=>D(Y),render:()=>Y1(),motion:(Y)=>{a=Y}};for(let Y of["input","change"])$.addEventListener(Y,()=>z1.invalidate(),!0);function D(Y){let j=Q2(),t=j>900,{farDetail:C1}=o2(),q1=t&&(C1===0||j>1500&&C1<2),d1=!q1?1:C1===0&&j>1500?4:2;f.merge(t,d1),w.merge(t,d1),X1.coarse(q1),c1?.setWide(t),U?.setWide(t),J1?.setWide(t),j1?.setWide(t),n.focus(b.target,O1);let i1=j>=350;if(i1)J1?.shadowPass(!0),j1?.shadowPass(!0);try{n.renderShadow(z1.damageDraw)}finally{if(i1)J1?.shadowPass(!1),j1?.shadowPass(!1)}R.render(k1,Y)}function z(){if(F1&&J2&&G()&&!K2)K2=requestAnimationFrame(Y1)}let x=0,v=[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")],i=new Uint8Array(4096);function D1(){let Y=R.getContext();if(!Y||R.getRenderTarget())return;let j=I.getBoundingClientRect(),t=R.getPixelRatio();for(let C1 of v){let q1=C1.getBoundingClientRect();if(!q1.width||q1.bottom<j.top||q1.top>j.bottom||q1.right<j.left||q1.left>j.right)continue;let d1=Math.min(32,Math.max(1,Math.round(q1.width*t))),i1=Math.min(32,Math.max(1,Math.round(q1.height*t))),r2=Math.round((q1.left-j.left+q1.width/2)*t-d1/2),$8=Math.round((j.bottom-q1.bottom+q1.height/2)*t-i1/2);try{Y.readPixels(Math.max(0,r2),Math.max(0,$8),d1,i1,Y.RGBA,Y.UNSIGNED_BYTE,i)}catch{return}let g2=0,v2=0,z2=0;for(let P8=0;P8<d1*i1*4;P8+=16){let h8=(i[P8]*0.299+i[P8+1]*0.587+i[P8+2]*0.114)/255;g2+=h8,v2+=h8*h8,z2++}let B8=g2/z2,G8=Math.sqrt(Math.max(0,v2/z2-B8*B8)),X8=B8<0.64&&(B8>0.1||G8>0.06);if(window.__orbit)(window.__orbit.chrome??={})[C1.className.split(" ")[0]]={mean:+B8.toFixed(3),sd:+G8.toFixed(3),dense:X8};if(C1.dataset.backdrop==="dense"!==X8)if(X8)C1.dataset.backdrop="dense";else delete C1.dataset.backdrop}}function M1(){z1.invalidate(),z()}M1.damage=(Y)=>{z1.damage(Y),z()};function Y1(){if(K2=0,!G())return;if(!w1.canDraw(R.getContext()))return;let Y=f.thematic,j=o2(),t=F1&&!g1&&Y8.tier!=="low"&&Y.envPhysical.value&&Y.water.value&&Y.envIce.value<0.5&&Q2()<850&&n2.eligible(O1)?1-O2.MathUtils.smoothstep(Q2(),600,850):0,C1=z1.capture(O1,(g2)=>{_1.set("waterMask",!0),S1.envHeightMask.value=1;try{D(g2)}finally{_1.set("waterMask",!1),S1.envHeightMask.value=0}},1,j.msaa,t>0?n2.reach(O1):0),q1=performance.now();if(n2.present(O1,C1,t),Y2.center=b.target,F2.render(O1,Q,Q2(),Z1,Y2),!a&&q1-x>280)x=q1,D1();if(!I.dataset.ready)I.dataset.ready="true",H.textContent="",X?.(!0),Y5();if(Y2.coordinates){let{x:g2,z:v2}=b.target,[z2,B8,G8,X8]=w.info.bounds,P8=g2>=z2&&g2<=G8&&v2>=B8&&v2<=X8;K("ground-readout").textContent=(116.304+g2/85403.82).toFixed(5)+"° E　"+(39.992-v2/111034.48).toFixed(5)+"° N"+(P8?"　地形约 "+(_1.height(g2,v2)+_1.info.datum).toFixed(1)+" m":"")}let d1=V(b.getAzimuthalAngle()),i1=90-V(b.getPolarAngle()),r2=V(Math.atan2(Math.sin(M(d1)),Math.sin(M(i1))*Math.cos(M(d1))));K("north").style.transform="rotate("+r2+"deg)";{let g2=K("angle"),v2=Math.round(i1)+"°";if(g2.value!==v2)g2.value=v2,g2.setAttribute("aria-label","俯角 "+v2),g2.title="俯角 "+v2+"（视线与地面的夹角）"}let $8=L?"":(0.12+0.88*O2.MathUtils.smoothstep(Q2(),220,1500)).toFixed(2);if(B&&B.style.opacity!==$8)B.style.opacity=$8;I.dataset.azimuth=d1.toFixed(2),I.dataset.pitch=i1.toFixed(2),I.dataset.span=Q2().toFixed(2)}let a=!1,P1;function T1(){if(!F1||!J2||!G()||W2)return;W2=setTimeout(()=>{if(W2=0,!G())return;O1.updateMatrixWorld();let Y=Q2()/Math.max(1,W.clientHeight),j=(W.clientWidth+W.clientHeight)*Y;for(let t of[f,w])t.detail(Y,b.target,j);c1?.detail(Y),J1?.update(O1,W,Q2(),Z1),j1?.update(O1,W,Q2(),Z1),a1?.update(O1,W,Q2()),X1.update(b.target,Q2(),{azimuth:b.getAzimuthalAngle(),pitch:Math.PI/2-b.getPolarAngle(),aspect:O1.right/O1.top}),C2?.update(b.target,Q2())},a?150:85)}function f1(){if(!G())return;let Y=new URLSearchParams;if(n.write(Y),Z1)Y.set("place",Z1);if(Y8.source==="override")Y.set("quality",Y8.tier);Y.set("at",[b.target.x,b.target.y,b.target.z].map((t)=>t.toFixed(1)).join(",")),Y.set("orbit",[V(b.getAzimuthalAngle()),90-V(b.getPolarAngle()),Q2()].map((t)=>t.toFixed(1)).join(",")),history.replaceState(null,"","#"+Y),J?.();let j=K("pixel-link");if(j.setAttribute("data-camera-link",""),j.href="index.html?pixel=1#"+Y,K("atlas-link").href="pixel.html#"+Y,L)$.querySelector("nav [data-resume=orbit]").href="index.html#"+Y}function p1(){if(M2)M2=null,X1.cut(null)}function L1(){if(M2&&(Z1!==M2.id||Q2()>320||Math.hypot(b.target.x-M2.tx,b.target.z-M2.tz)>45))p1();i0(O1,b,w.info.bounds),z(),T1(),clearTimeout(N2),N2=setTimeout(f1,220)}b.addEventListener("change",L1);function G1(Y,j,t,C1,q1=20){b.maxPolarAngle=M(90-q1);let d1=M(L?45:j),i1=M(L?30:Z(t,q1,65)),r2=3600;b.target.copy(Y),O1.position.set(Y.x+r2*Math.sin(d1)*Math.cos(i1),Y.y+r2*Math.sin(i1),Y.z+r2*Math.cos(d1)*Math.cos(i1)),O1.zoom=Z(200/C1,b.minZoom,b.maxZoom),O1.updateProjectionMatrix(),b.update(),L1()}let A2=new O2.Vector2;function U2(){if(!G())return;let{clientWidth:Y,clientHeight:j}=W,t=Y/j;O1.left=-100*t,O1.right=100*t,O1.top=100,O1.bottom=-100,b.minZoom=200/Math.max(5700,6000/t),b.maxZoom=50;let C1=o2(),q1=L?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,C1.maxDpr,Math.sqrt(C1.pixelBudget/(Y*j)));I.style.imageRendering=L?"pixelated":"auto";let d1=R.getSize(A2);if(R.getPixelRatio()!==q1||d1.x!==Y||d1.y!==j)R.setPixelRatio(q1),R.setSize(Y,j,!1);z1.invalidate(),O1.updateProjectionMatrix(),L1()}b.addEventListener("start",()=>{if(clearTimeout(P1),a)return;a=!0,$.classList.add("manipulating"),a1?.motion(!0),n.motion(!0)}),b.addEventListener("end",()=>{clearTimeout(P1),P1=setTimeout(()=>{if(a=!1,$.classList.remove("manipulating"),a1?.motion(!1),n.motion(!1),!G())return;T1(),z()},360)});let P2=null,s1=null,X2=null,I2=()=>{return P2??=[...f.info.trees,...w.info.trees,...d.extraTrees||[],...d.streetTrees||[],...d.avenueTrees||[]].map(([,Y,j,t])=>{let C1=_1.height(Y,j);return[Y,j,C1+8.3*t,C1+2.6*t,3.4*t]}),s1??=e8.flatMap((Y)=>Y.replaces.map((j)=>h1.get(j)).filter(Boolean).map((j)=>({id:j.id,bounds:j.bounds}))),{boxes:s1,trees:P2}},q2=null,H2=null;function s2(Y){if(q2)return q2[Y]||null;H2??=y2("data/building-fronts.json").then((j)=>{if(q2=j,X2&&Z1===X2.id&&X2.view?.equals(O1.position)&&O1.zoom===X2.zoom)u2(X2.id)},()=>{q2={}});return}function b2(Y,j,t){if(!j||Q.clientWidth>=Q.clientHeight)return{};if(Y)return Y.roof?{roof:Y.roof,over:0,...Y.near?{least:Y.near}:{}}:{};return t<=q0+1?{roof:0.25,over:0.2}:{}}function u2(Y){if(Y==="thu/avenue"){R2("avenue");return}let j=O.get(Y),t=j?.bounds?j.members.map((T8)=>h1.get(T8)).filter(Boolean):null,C1=h1.get(Y)||(t?{bounds:j.bounds}:null);if(!j)return;r(Y),X2=null,p1();let q1=e8.find((T8)=>T8.place===Y&&T8.at),d1,i1;if(C1)i1=C1.bounds,d1=t?new O2.Vector3((i1[0]+i1[3])/2,i1[1],(i1[2]+i1[5])/2):new O2.Vector3(...C1.origin);else if(q1){let[T8,x8]=q1.at,l8=_1.height(T8,x8),q8=q1.radius;d1=new O2.Vector3(T8,l8+1,x8),i1=[T8-q8*0.7,l8,x8-q8*0.7,T8+q8*0.7,l8+Math.max(3,Math.min(10,q8*0.6)),x8+q8*0.7]}else d1=F2.anchor(j),i1=[d1.x-3,d1.y-0.5,d1.z-3,d1.x+3,d1.y+3,d1.z+3];let r2=Math.max(0.95,Q.clientWidth/Q.clientHeight),$8=Math.hypot(i1[3]-i1[0],i1[5]-i1[2]),g2=i1[4]-i1[1],v2=Math.max(22,1.24*$8/r2,1.2*($8*0.48+g2*0.85));if(!C1&&!q1)v2=Y==="relation/21716245"?320:135;let z2=O0(Y)||(t?.length?O0(t[0].id):null);if(z2?.phone&&Q.clientWidth<Q.clientHeight)z2={...z2,...z2.phone};let B8=!z2&&C1&&!t?s2(Y):null,G8=z2?z2.azimuth:B8?B8[2]:C1||q1?0:V(b.getAzimuthalAngle()),X8=z2?z2.tilt:C1||q1?q0:Math.min(45,90-V(b.getPolarAngle())),P8=z2?.look||z2?.front||(B8?B8.slice(0,2):null);if(z2)v2=Math.max(v2,30);if(z2?.extent)v2=z2.extent;let h8=d1;if((C1||q1)&&!L){let T8=[J1?.surfaces(),j1?.surfaces()].filter(Boolean);X2=T8.length<2||B8===void 0?{id:Y}:null;let x8=I6({meshes:T8,...I2()},(i1[0]+i1[3])/2,(i1[2]+i1[5])/2,Math.min(260,Math.max(90,v2*1.6)),new Set([Y,...(t||[]).map((o8)=>o8.id)])),l8=!!(z2||B8);if(!l8&&C1)G8=(i1[3]-i1[0]>=i1[5]-i1[2]?[0,180]:[-90,90]).map((p8)=>[p8,P3(x8,i1,p8,X8,!1)+(p8===0||p8===-90?0:0.04)]).sort((p8,N3)=>p8[1]-N3[1])[0][0];let q8=z2?.tilt<o3,a8=q8?{azimuth:G8,pitch:Math.max(R0,X8)}:_6(x8,i1,G8,Z(X8,o3,l3),{turn:!0,maxPitch:l3,turnLimit:z2?30:l8?45:90,trees:!l8,entrance:P8});if(Math.abs(a8.azimuth-G8)>20)P8=null;G8=a8.azimuth,X8=a8.pitch;let w8=E1(),_8=O6(i1,G8,X8,{entrance:P8,aspect:Q.clientWidth/Q.clientHeight,free:w8.free,shift:(w8.bottom-w8.top)/2/w8.height,extent:z2?.extent||0,least:z2?30:22,low:z2?.low,wall:z2?.wall,...b2(z2,C1&&!t,X8)});if(window.__orbit)window.__orbit.focus={id:Y,azimuth:G8,pitch:X8,..._8};v2=_8.extent,h8=new O2.Vector3(..._8.target);let M3=z2?.look?z2.front:_8.entrance;Y2.focusPin=z2?.front?{id:Y,pt:new O2.Vector3(M3[0],i1[4]+1.3,M3[1])}:null;let C3=P3(x8,i1,G8,X8,!0,_8.entrance);if(q8||C3-P3(x8,i1,G8,X8,!1,_8.entrance)>0.05){let o8=M(G8);M2={id:Y,x:_8.entrance[0],z:_8.entrance[1],dx:Math.sin(o8),dz:Math.cos(o8),r:q8?Z(0.45*_8.extent*Q.clientWidth/Q.clientHeight,4,40):Z(0.3*_8.width,4,14),tx:_8.target[0],tz:_8.target[2],...q8?{back:6}:{},length:Z((q8?20:16)/Math.tan(M(X8)),25,q8?80:60)},X1.cut(M2)}}if(G1(h8,G8,X8,v2,Math.min(o3,X8)),X2)X2.view=O1.position.clone(),X2.zoom=O1.zoom}let N8=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],x2=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],i2=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],e=()=>Q.clientWidth<Q.clientHeight||Q.clientHeight<600;function E1(){let Y=Q.getBoundingClientRect(),j=0,t=0;for(let C1 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let q1=C1.getBoundingClientRect();if(!q1.height||q1.bottom<Y.top||q1.top>Y.bottom)continue;if((q1.top+q1.bottom)/2-Y.top<Y.height/2){if(!C1.matches(".location")||e()&&q1.width>0.35*Y.width)j=Math.max(j,q1.bottom-Y.top)}else t=Math.max(t,Y.bottom-q1.top)}if(!F.hidden){let C1=F.getBoundingClientRect(),q1=parseFloat(getComputedStyle(F).translate.split(" ")[1])||0;if(C1.height&&C1.width>0.5*Y.width)t=Math.max(t,Y.bottom-(C1.top-q1)+10)}return{height:Y.height,top:j,bottom:t,free:Z((Y.height-j-t)/Y.height,0.45,1)}}function _2(Y,{pitch:j,from:t,to:C1,prefer:q1,side:d1,cost:i1,depth:r2=1.06}){let $8=Q.clientWidth/Q.clientHeight,g2=M(j),v2=null,{height:z2,top:B8,bottom:G8,free:X8}=E1();for(let a8=t;a8<=C1;a8+=5){let w8=M(a8),_8=[Math.sin(w8)*Math.cos(g2),Math.sin(g2),Math.cos(w8)*Math.cos(g2)],M3=[Math.cos(w8),-Math.sin(w8)],C3=[_8[1]*-Math.sin(w8),_8[2]*Math.cos(w8)-_8[0]*-Math.sin(w8),-_8[1]*Math.cos(w8)],o8=1/0,p8=-1/0,N3=1/0,z3=-1/0;for(let[x0,f0]of Y){let b0=x0*M3[0]+f0*M3[1],y0=x0*C3[0]+f0*C3[2];o8=Math.min(o8,b0),p8=Math.max(p8,b0),N3=Math.min(N3,y0),z3=Math.max(z3,y0)}let g0=Math.max((z3-N3)*r2/X8,(p8-o8)*d1/$8),v0=g0*(1+i1*Math.abs(a8-q1));if(!v2||v0<v2.cost)v2={a:a8,cost:v0,extent:g0,cx:(o8+p8)/2,cy:(N3+z3)/2,xs:M3,up:C3}}let{xs:P8,up:h8,cx:T8}=v2,x8=v2.cy+(B8-G8)/2/z2*v2.extent,l8=P8[0]*h8[2]-P8[1]*h8[0],q8=new O2.Vector3((T8*h8[2]-P8[1]*x8)/l8,0,(P8[0]*x8-T8*h8[0])/l8);G1(q8,v2.a,j,v2.extent)}function B2(){if(r(""),e()){_2([...x2,...i2],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let Y=Q.clientWidth/Q.clientHeight;_2(N8,{pitch:59,from:-40,to:50,prefer:10,side:Y<1?1.1:1.04,cost:Y<1?0.001:0.003})}function S2(){let Y=new URLSearchParams(location.hash.slice(1)),j=x1[Y.get("place")]||Y.get("place"),t=C6(location.hash);if(t)s3(t,"override"),Y8.source="override";if(Y.get("detail")==="lean"||Y.get("detail")==="full")L6(Y.get("detail")==="lean");n.restore(Y);let C1=Y.get("at")?.split(",").map(Number),q1=Y.get("orbit")?.split(",").map(Number);if(C1?.length===3&&q1?.length===3&&[...C1,...q1].every(Number.isFinite)&&q1[2]>0){r(O.has(j)?j:""),G1(new O2.Vector3(Z(C1[0],w.info.bounds[0],w.info.bounds[2]),Z(C1[1],-10,100),Z(C1[2],w.info.bounds[1],w.info.bounds[3])),q1[0],q1[1],q1[2],Z(q1[1],R0,20));return}if(Y.get("view")==="avenue"){R2("avenue");return}if(Y.get("view")==="thu"){R2("thu");return}if(Y.get("view")==="pku"){R2("pku");return}if(Y.get("view")==="all"){B2();return}if(O.has(j)){u2(j);return}B2()}function R2(Y){if(r(""),Y==="all"){B2();return}if(Y==="avenue"){G1(new O2.Vector3(575,0,-950),0,64,Math.max(3470,850*Q.clientHeight/Q.clientWidth));return}if(e()){let j=Q.clientWidth<Q.clientHeight;if(Y==="thu")_2(i2,{pitch:55,from:-25,to:25,prefer:10,side:j?0.92:1.06,cost:0.002});else _2(x2,{pitch:j?60:55,from:-10,to:40,prefer:20,side:j?0.8:1.1,cost:0.002});return}if(Y==="thu")G1(new O2.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*Q.clientHeight/Q.clientWidth));else G1(new O2.Vector3(-130,0,0),38,53,Math.max(1680,2540*Q.clientHeight/Q.clientWidth))}K("campus-view").onchange=(Y)=>{R2(Y.target.value),Y.target.value=""},f.onChange(M1),w.onChange(M1),k1.add(f.mesh,w.mesh);let w2=0;function e2(){if(w2++,N?.(w2===2?96:85,w2===2?"正在绘制首帧":"正在组装校园建筑"),w2===2){if(n.invalidate(),F1=!0,X2&&Z1===X2.id&&X2.view?.equals(O1.position)&&O1.zoom===X2.zoom)u2(X2.id)}T1(),M1()}if(J1=T0(o1,l,M1,e2,S,f.thematic,"art/3d/",G,(Y)=>O.get(Y)?.name),j1=T0(o1,s,M1,e2,S,w.thematic,"art/tsinghua/",G,(Y)=>O.get(Y)?.name),a1=W6(o1,[{campus:"pku",models:I1.models,architecture:J1},{campus:"thu",models:h.models,architecture:j1}],_1.height,M1,()=>n.recast()),C2=P6(k1,[{campus:"pku",architecture:J1},{campus:"thu",architecture:j1}],_1.height,M1),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:J1,thuArchitecture:j1,landmarks:a1,streetLife:C2,scene:k1,camera:O1,terrain:_1.height,catalogs:[I1,h]};c1=y5(k1,f,M1,_1.height,$1,w.thematic);let T=B5();U=V5(k1,w,T,M1),U5(c1.roads,_1.height,w.info.bounds,w,N5(),M1);let y=D5(k1,_1.height,G5(),M1),o=_5(k1,_1.height,I5(),M1),K1=A5(c1.roads,_1.height,w,O5(),M1);if(window.__iso)Object.assign(window.__iso,{cityBlocks:y,cityTrees:o,cityPaths:K1});Promise.allSettled([$1.heavy,T,X1.loaded]).then(K5);let y1,u1=new Promise((Y)=>{y1=Y});Promise.all([w3,u1]).then(()=>{let Y=[J1,j1].filter((j)=>j.inView(O1)).map((j)=>j.requestAppearance());return Promise.allSettled(Y)}).then(J5),N?.(74,"正在组装校园建筑");{let Y=new O2.WebGLRenderTarget(1,1);R.setRenderTarget(Y),R.compileAsync(k1,O1).catch(()=>{}).finally(()=>Y.dispose()),R.setRenderTarget(null)}let l1=K("zone-legend"),V2=K("zone-list"),t1=[[f,c1.data.districts],[w,w.info.districts]].flatMap(([Y,j])=>j.map((t,C1)=>{let q1=[1,3,5].map((i1)=>parseInt(t.color.slice(i1,i1+2),16)/255);Y.thematic.zoneColors.value[C1].set(...q1);let d1=document.createElement("button");return d1.type="button",d1.textContent=t.name,d1.style.setProperty("--zone",t.color),V2.append(d1),d1.setAttribute("aria-pressed","false"),d1.onclick=()=>{V2.querySelectorAll("button").forEach((z2)=>z2.setAttribute("aria-pressed",String(z2===d1))),f.set("activeZone",-1),w.set("activeZone",-1),Y.set("activeZone",C1+1),r("");let[i1,r2,$8,g2]=t.bounds,v2=new O2.Vector3((i1+$8)/2,_1.height(...t.center),(r2+g2)/2);G1(v2,0,64,Math.max(($8-i1)*Q.clientHeight/Q.clientWidth,g2-r2)*1.28+35)},{name:t.name,pt:new O2.Vector3(t.center[0],_1.height(...t.center)+2,t.center[1])}}));function L2(){_1.set("activeZone",0),V2.querySelectorAll("button").forEach((Y)=>Y.setAttribute("aria-pressed","false")),B2()}K("drive-arrows").onchange=(Y)=>{c1.guide.visible=Y.target.checked,U.guide.visible=Y.target.checked,M1()},K("zone-all").onclick=L2,K("districts").onchange=(Y)=>{let j=Y.target.checked;if(l1.hidden=!j,_1.set("districtView",j),Y2.zones=j?t1:null,j)L2();y8(),M1()};let c2=new O2.BufferGeometry,h2=[];for(let[Y,j]of g.points)h2.push(Y,_1.height(Y,j)+0.15,j);c2.setAttribute("position",new O2.Float32BufferAttribute(h2,3));let j2=new O2.Points(c2,new O2.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));j2.visible=!1,j2.renderOrder=3,k1.add(j2),new ResizeObserver(()=>{E(),U2()}).observe(Q),D8(()=>{U2(),T1(),M1()});function Q8(Y,j=0){G1(b.target.clone(),V(b.getAzimuthalAngle())+Y,90-V(b.getPolarAngle())+j,Q2(),90-V(b.maxPolarAngle))}function p2(Y){O1.zoom=Z(O1.zoom*Y,b.minZoom,b.maxZoom),O1.updateProjectionMatrix(),b.update(),L1()}_.onchange=()=>{let Y=_.value;if(K("find-place").value)K("find-place").value="",V3();Y?u2(Y):B2()},K("fit").onclick=B2,K("north").onclick=()=>Q8(-V(b.getAzimuthalAngle())),K("plus").onclick=()=>p2(1.35),K("minus").onclick=()=>p2(0.7407407407407407),K("turn-left").onclick=()=>Q8(-45),K("turn-right").onclick=()=>Q8(45);let f2=K("map-layers"),H8=K("layers-button"),I8;function s8(Y){if(x3(f2,H8,Y),!Y)return;let j=O.get(Z1),t=K("place-evidence");if(t.replaceChildren(),!j?.source)return;I8??=fetch("data/appearance-references.json").then((C1)=>{if(!C1.ok)throw Error(C1.status);return C1.json()}).catch(()=>{return I8=null,{}}),I8.then((C1)=>{let q1=C1[j.id];if(!q1||Z1!==j.id||f2.hidden||!t.isConnected)return;let d1=document.createElement("p");if(d1.textContent=q1.note+" ",q1.url){let i1=document.createElement("a");i1.href=q1.url,i1.target="_blank",i1.rel="noreferrer",i1.textContent="复核资料",d1.append(i1)}t.querySelector("[data-appearance]")?.remove(),d1.dataset.appearance="",t.append(d1)}),t.append(document.createTextNode(j.name+(j.heightNote?" · "+j.heightNote:"")+"。"+(j.formNote||"")+" "));for(let[C1,q1]of[[j.source,"位置来源"],[j.guide,j.heightNote?"标高依据":"校方导览"],[j.formSource,"立面资料"]]){if(!C1||!/^https?:/.test(C1))continue;let d1=document.createElement("a");d1.href=C1,d1.target="_blank",d1.rel="noreferrer",d1.textContent=q1,t.append(d1," ")}}H8.onclick=()=>s8(H8.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(Y)=>{if(!f2.hidden&&!f2.contains(Y.target)&&!H8.contains(Y.target)&&!(v3()&&Y.target.closest("#orbit-canvas,#pins"))&&!Y.target.closest(".zoom,.orientation"))s8(!1)}),H8.addEventListener("keydown",(Y)=>{if(Y.key==="Escape")s8(!1)}),f2.addEventListener("keydown",(Y)=>{if(Y.key==="Escape")s8(!1),H8.focus()});function y8(){let Y=Number(K("basemap").value),j=Y===0,t=j&&!Y2.contours;K("terrain-note").hidden=!Y2.contours,Y2.flat=!t,n.physical(t&&!K("districts").checked&&!f2.querySelector("[data-layer=canopyHeights]").checked&&!f2.querySelector("[data-layer=compareWater]").checked),_1.set("baseline",Y),o1.visible=t;let C1=f2.querySelector("[data-layer=roads]").checked;if(c1.roads.visible=j&&C1,U.roads.visible=t&&C1,c1.sports.visible=j,U.sports.visible=t,X1.group.visible=t&&K("trees").checked,K("trees").disabled=!t,K("outline-control").hidden=j,K("baseline-credit").hidden=j,K("raster-credit").hidden=j,K("raster-credit").textContent=Y===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",Y===3)K("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(Y===1)K("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(Y===2)K("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";M1()}K("source-photo").addEventListener("click",()=>{let{x:Y,z:j}=b.target,t=Math.max(55,Math.min(650,Q2()*0.54)),C1=[116.304+(Y-t)/85403.82,39.992-(j+t)/111034.48,116.304+(Y+t)/85403.82,39.992-(j-t)/111034.48],q1=new URLSearchParams({bbox:C1.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});K("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+q1}),K("imagery-link").addEventListener("click",()=>{let{x:Y,z:j}=b.target,t=new URL("https://www.arcgis.com/apps/mapviewer/index.html");t.search=new URLSearchParams({basemap:"satellite",center:[116.304+Y/85403.82,39.992-j/111034.48].map((C1)=>C1.toFixed(6)).join(","),level:"18"}),K("imagery-link").href=t.href}),K("basemap").onchange=y8,K("outlines").onchange=(Y)=>{_1.set("outlines",Y.target.checked),M1()},K("trees").onchange=y8,K("name-density").onchange=(Y)=>{Y2.density=Y.target.value,M1()},K("history-trees").onchange=(Y)=>{j2.visible=Y.target.checked,K("history-legend").hidden=!j2.visible,M1()},K("coordinates").onchange=(Y)=>{Y2.coordinates=Y.target.checked,K("ground-readout").hidden=!Y.target.checked,K("map-centre").hidden=!Y.target.checked,M1()},K("laser-points").onchange=(Y)=>{Y2.laser=Y.target.checked,M1()};for(let Y of f2.querySelectorAll("[data-layer]"))Y.onchange=()=>{let j=Y.dataset.layer;if(_1.set(j,Y.checked),j==="roads")c1.roads.visible=Y.checked&&Number(K("basemap").value)===0,U.roads.visible=c1.roads.visible&&!Y2.contours;if(j==="contours")Y2.contours=Y.checked,K("height-legend").hidden=!Y.checked,y8();if(j==="canopyHeights"||j==="compareWater")y8();if(j==="canopyHeights")K("canopy-legend").hidden=!Y.checked;if(j==="compareWater")K("water-legend").hidden=!Y.checked;M1()};K("contour-step").onchange=(Y)=>{Y2.interval=Number(Y.target.value),_1.set("interval",Y2.interval),f2.querySelector("[data-layer=contours]").checked=!0,_1.set("contours",!0),Y2.contours=!0,K("height-legend").hidden=!1,y8(),M1()};let W8=K("find-place"),n1=[..._.options].filter((Y)=>Y.value),d2=new Map(n1.map((Y)=>[Y.value,Y])),d8=(Y)=>!!e8.find((j)=>j.place===Y||j.replaces.includes(Y)||j.clip?.model===Y)||!!O.get(Y)?.members?.some((j)=>e8.some((t)=>t.replaces.includes(j))),K3=z6(n1.map((Y)=>O.get(Y.value)||{id:Y.value,name:Y.textContent}),{landmark:d8,featured:(Y)=>$2.has(Y.id)||!!Y.major,locate:(Y)=>{let j=h1.get(Y.id),t=j?j.origin:F2.anchor(Y);return j?[t[0],t[2]]:[t.x,t.z]}}),U8=(Y,j,t)=>{let C1=!1;for(let q1=0,d1=Y.length-1;q1<Y.length;d1=q1++){let[i1,r2]=Y[q1],[$8,g2]=Y[d1];if(r2>t!==g2>t&&j<($8-i1)*(t-r2)/(g2-r2)+i1)C1=!C1}return C1},r8=()=>{let{x:Y,z:j}=b.target;return{campus:U8(i2,Y,j)?"thu":"pku",at:[Y,j]}},X3={thu:"清华",pku:"北大"},u8=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),K8=K("place-matches"),r3=new Map(n1.map((Y)=>[Y,Y.parentElement])),j3=!1;function j0(Y){if(!Y)return;if(W8.value="",K8.hidden=!0,V3(),u2(Y.value),W8.blur(),K8.contains(document.activeElement))Q.focus({preventScroll:!0})}function V3(){let Y=W8.value.trim().toLowerCase(),j=r8(),t=Y?K3(Y,j).map((q1)=>d2.get(q1.id)):n1,C1=Y?[]:H1().map((q1)=>d2.get(q1)).filter(Boolean);if(!K8.hidden)K8.hidden=!Y&&!C1.length;if((Y||C1.length)&&document.activeElement===W8){K8.replaceChildren();let q1=new Map;if(!Y)q1.set("最近",C1);for(let d1 of Y?t.slice(0,8):[]){let i1=O.get(d1.value)?.campus==="thu"?"thu":"pku",r2=r3.get(d1).label,$8=i1===j.campus||r2.includes(X3[i1])?r2:r2+" · "+X3[i1];if(!q1.has($8))q1.set($8,[]);q1.get($8).push(d1)}for(let[d1,i1]of q1){let r2=document.createElement("div");r2.className="match-section",r2.setAttribute("role","presentation"),r2.textContent=d1,K8.append(r2);for(let $8 of i1){let g2=document.createElement("button");g2.type="button",g2.title=$8.textContent,g2.setAttribute("aria-label",$8.textContent+"，"+d1);let v2=document.createElement("i"),z2=document.createElement("span"),B8=document.createElement("b");v2.className="match-glyph",v2.setAttribute("aria-hidden","true"),v2.innerHTML=o0($8.textContent,r3.get($8).label),B8.textContent=$8.textContent,z2.append(B8),g2.append(v2,z2),g2.onclick=()=>j0($8),K8.append(g2)}}if(Y&&!t.length){let d1=document.createElement("p");d1.textContent="没有匹配的地点",K8.append(d1)}if(!u8.matches){let d1=W8.closest(".location");K8.style.top=d1.offsetTop+d1.offsetHeight+8+"px",K8.style.left=d1.offsetLeft+"px",K8.style.width=Math.max(d1.offsetWidth,340)+"px"}K8.hidden=!1}if(!u8.matches||j3){if(Y||j3){for(let q1 of Z2.values())q1.replaceChildren();for(let q1 of u8.matches?n1:t)r3.get(q1).append(q1)}j3=!!Y&&!u8.matches,_.options[0].textContent=Y&&!t.length?"没有匹配的地点":"浏览校园",_.value=j3?"":Z1}return t[0]}function z0(){if(u8.matches&&document.activeElement===W8)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",z0),W8.onfocus=()=>{z0(),V3()},W8.oninput=V3,W8.onkeydown=(Y)=>{if(Y.isComposing)return;if(Y.key==="Enter")j0(V3()),Y.preventDefault();if(Y.key==="ArrowDown"&&!K8.hidden)Y.preventDefault(),K8.querySelector("button")?.focus();if(Y.key==="Escape")K8.hidden=!0,W8.blur()};let k0=(Y)=>{if(!K8.contains(Y.relatedTarget)&&Y.relatedTarget!==W8)K8.hidden=!0};W8.addEventListener("focusout",k0),K8.addEventListener("focusout",k0),K8.onkeydown=(Y)=>{if(Y.key==="Escape"){W8.focus(),K8.hidden=!0;return}if(Y.key==="ArrowDown"||Y.key==="ArrowUp"){Y.preventDefault();let j=[...K8.querySelectorAll("button")],t=j.indexOf(Y.target);(Y.key==="ArrowDown"?j[t+1]:j[t-1]||W8)?.focus()}},u8.addEventListener("change",()=>{K8.hidden=!0,V3()});let $3=null;I.addEventListener("pointerdown",(Y)=>{$3=Y.isPrimary&&Y.button===0&&!Y.shiftKey?[Y.clientX,Y.clientY]:null}),I.addEventListener("pointercancel",()=>$3=null),I.addEventListener("pointermove",(Y)=>{if($3&&Math.hypot($3[0]-Y.clientX,$3[1]-Y.clientY)>4)$3=null});function w0(Y,j){if(!F1||!o1.visible)return;let t=I.getBoundingClientRect();q.set((Y-t.left)/t.width*2-1,1-(j-t.top)/t.height*2),A.setFromCamera(q,O1);let C1=[J1.pick(A),j1.pick(A),a1.pick(A)].filter(Boolean).sort((q1,d1)=>q1.distance-d1.distance)[0];if(C1)u2(C1.id)}I.addEventListener("pointerup",(Y)=>{if($3)w0(Y.clientX,Y.clientY);$3=null});let w6=m0(I,{read:()=>({x:b.target.x,z:b.target.z,heading:V(b.getAzimuthalAngle()),pitch:90-V(b.getPolarAngle()),span:Q2()}),apply:(Y)=>G1(new O2.Vector3(Y.x,b.target.y,Y.z),Y.heading,Y.pitch,Y.span),limits:()=>({min:200/b.maxZoom,max:200/b.minZoom}),fixed:()=>L,start:()=>b.dispatchEvent({type:"start"}),end:()=>b.dispatchEvent({type:"end"}),pick:w0});return window.addEventListener("keydown",(Y)=>{if(!G()||Y.target.closest?.("select,input,a,button")||Y.ctrlKey||Y.metaKey)return;switch(Y.key){case"ArrowLeft":Q8(-10);break;case"ArrowRight":Q8(10);break;case"ArrowUp":Q8(0,5);break;case"ArrowDown":Q8(0,-5);break;case"+":case"=":p2(1.25);break;case"-":p2(0.8);break;case"Home":B2();break;default:return}Y.preventDefault()}),I.addEventListener("webglcontextlost",(Y)=>{Y.preventDefault(),w1.lose()}),I.addEventListener("webglcontextrestored",()=>w1.restore()),{resume(Y){let j=new URLSearchParams(location.search).get("pixel")==="1",t=j&&new URLSearchParams(location.search).get("panel")==="weather"&&(!J2||Y);L=j,b.enableRotate=!L,$.classList.toggle("fixed-projection",L),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",L);for(let q1 of $.querySelectorAll("nav a"))if(q1.dataset.resume===(L?"pixel":"orbit"))q1.setAttribute("aria-current","page");else q1.removeAttribute("aria-current");if(L)b1(!1);else b1(K("rotate-mode").getAttribute("aria-pressed")==="true");if(K("north").disabled=L,L)document.title="云上校园 · 等距模式";if(n.resume(),E(),U2(),!J2)G1(new O2.Vector3,40,34,320),J2=!0,Y=!0;if(Y)S2();if(y1(),t&&K("env-panel").hidden)K("env-button").click();f1(),T1(),M1()},suspend(){if(w6.cancel(),n.suspend(),z1.release(),n2.release(),clearTimeout(P1),a=!1,$.classList.remove("manipulating"),a1?.motion(!1),n.motion(!1),clearTimeout(N2),clearTimeout(W2),W2=0,cancelAnimationFrame(K2),K2=0,s8(!1),K("env-button").getAttribute("aria-expanded")==="true")K("env-button").click()},flush:f1}}export{v$ as mountOrbit};
