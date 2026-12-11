import{a as a8,b as d0,c as P7,d as L7,e as C7,f as T7,g as R7}from"./app-mnbkwz3q.js";import{la as c3,ma as z8,na as y2,oa as F7}from"./app-hfxnr8w7.js";import{pa as $0,qa as E5,ra as R3,sa as B3,ua as H3,va as J0}from"./app-3k7vrh9e.js";import{Ja as g3,Ka as I3,La as Y8,Ma as h2,Na as O7,Oa as i3,Pa as U8,Qa as E7,Ra as A7,Ta as v3}from"./app-kmnrtnd8.js";import{rc as Q1}from"./app-ch9kdhag.js";function f0($,J){let Y=J.info.offsets[$.id]??J.height($.origin[0],$.origin[2]),[U,D,X,B,K,V]=$.bounds;if((B-U)*(V-X)<30&&K-D<8){let M=[0,0.5,1].flatMap((Z)=>[0,0.5,1].map((W)=>J.height(U+(B-U)*Z,X+(V-X)*W))),O=D+Y-Math.max(...M);if(O>0.15)Y-=O}return Y}function b0($,J,Y,U,D){let X=Y.heading*Math.PI/180,B=Y.span/D,K=($-U/2)*B,V=(J-D/2)*B/Math.sin(Y.pitch*Math.PI/180);return[K*Math.cos(X)+V*Math.sin(X),V*Math.cos(X)-K*Math.sin(X)]}function y0([$,J]){let Y=J.x-$.x,U=J.y-$.y;return{x:($.x+J.x)/2,y:($.y+J.y)/2,distance:Math.max(1,Math.hypot(Y,U)),angle:Math.atan2(U,Y)}}function S7($,J,Y){if(Y)return"transform";let[U,D]=J.map((K,V)=>({x:K.x-$[V].x,y:K.y-$[V].y})),X=Math.hypot(U.x+D.x,U.y+D.y)/2,B=Math.hypot(U.x-D.x,U.y-D.y)/2;if(X>=5&&X>B*1.4&&U.x*D.x+U.y*D.y>0)return"orbit";if(B>=5)return"transform";return null}function j7($,J,Y,U,D,X,B,K){let V={...$},M=J[0],O=Y[0];if(Y.length===2){if(M=y0(J),O=y0(Y),U==="orbit")return V.heading-=(O.x-M.x)*0.3,V.pitch=Math.max(20,Math.min(65,$.pitch-(O.y-M.y)*0.22)),V;V.span=Math.min(K.max,Math.max(K.min,$.span*M.distance/O.distance));let H=O.angle-M.angle;if(!D)V.heading+=Math.atan2(Math.sin(H),Math.cos(H))*180/Math.PI}let Z=b0(M.x,M.y,$,X,B),W=b0(O.x,O.y,V,X,B);return V.x+=Z[0]-W[0],V.z+=Z[1]-W[1],V}function u0($,{read:J,apply:Y,limits:U,fixed:D,start:X,end:B,pick:K}){let V=new Map,M=[],O=[],Z=null,W=null,H=0,G=()=>Array.from(V.values());function S(){if(cancelAnimationFrame(H),H=0,!V.size||V.size>2)return;let k=G();if(k.every((I,h)=>I.x===M[h].x&&I.y===M[h].y))return;if(k.length===2){let I=S7(O,k,D());if(I)Z=I,O=k;if(!Z)return}if(k.length===1&&W)return;Y(j7(J(),M,k,Z,D(),$.clientWidth,$.clientHeight,U())),M=k}function F(){M=G(),O=M,Z=null}function j(k){let I=$.getBoundingClientRect();return{x:k.clientX-I.left,y:k.clientY-I.top}}function P(k){if(k.pointerType!=="touch")return;k.stopImmediatePropagation(),S();let I=j(k);if(W=V.size===0?I:null,!V.size)X();V.set(k.pointerId,I),$.setPointerCapture(k.pointerId),F()}function E(k){if(!V.has(k.pointerId))return;k.stopImmediatePropagation();let I=j(k);if(W&&Math.hypot(W.x-I.x,W.y-I.y)>4)W=null;if(V.set(k.pointerId,I),!H)H=requestAnimationFrame(S)}function q(k){if(!V.has(k.pointerId))return;if(k.stopImmediatePropagation(),k.type==="pointerup")E(k);else W=null;if(S(),V.delete(k.pointerId),F(),!V.size){if(B(),W)K(k.clientX,k.clientY)}W=null}function R(){cancelAnimationFrame(H),H=0,W=null;let k=[...V.keys()];V.clear(),F();for(let I of k)if($.hasPointerCapture(I))$.releasePointerCapture(I);if(k.length)B()}for(let[k,I]of Object.entries({pointerdown:P,pointermove:E,pointerup:q,pointercancel:q,lostpointercapture:q}))$.addEventListener(k,I,!0);return window.addEventListener("blur",R),{cancel:R}}import*as t2 from"three";var Q3=[-2700,-4200,4400,2400];import*as b2 from"three";var q1={envSun:{value:new b2.Vector3(0,1,0)},envBeam:{value:new b2.Vector3(1,1,1)},envSky:{value:new b2.Vector3(0.7,0.7,0.7)},envGround:{value:new b2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new b2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLandMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new b2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new b2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new b2.Vector4},envPhenology:{value:new b2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new b2.Vector3},envGlow:{value:new b2.Vector3},envFocus:{value:new b2.Vector3},envEye:{value:new b2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envShadowNear:{value:null},envNearMatrix:{value:new b2.Matrix4},envNearInfo:{value:new b2.Vector4(1,0,0,0)},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new b2.Matrix4},envTopInfo:{value:new b2.Vector4(640,200,0,0)},envHeightMask:{value:0}},k7=[0.085,0.16,0.33],w7=[0.05,0.06,0.07];function s3($,J){let Y=Math.max($,-3),U=1/(Math.sin(Y*Math.PI/180)+0.15*Math.pow(Y+3.885,-1.253));return k7.map((D,X)=>Math.exp(-(D+w7[X]*(1+4*J))*U))}var h0=($,J,Y)=>{return $=Math.min(1,Math.max(0,($-J)/(Y-J))),$*$*(3-2*$)},r3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function a3({alt:$,cloud:J,rain:Y,snow:U,haze:D,day:X,twilight:B,daylight:K}){let V=(v,l)=>Math.exp(-(((X-v)/l)**2)),M=V(205,60),O=V(15,50)+V(365,50),Z=0.08+0.1*M-0.03*O+0.6*D+0.15*Y,W=s3(60,Z),H=s3(Math.max($,-1),Z).map((v,l)=>(v/W[l])**0.6),G=s3(Math.max($,6),Z).map((v,l)=>(v/W[l])**0.6),S=r3(G),F=[1.42,0.88,0.47],j=1-h0($,-1,7),P=G.map((v,l)=>v/S*(1-j)+F[l]*j),E=h0($,-1,0.6),q=Math.max(r3(H),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),R=0.92+0.06*K,k=P.map((v)=>R*v*q*E*(1-J*0.94)),I=J*B*(0.3+0.08*K-0.07*Y+0.06*U),h=(0.72-0.14*K*(1-J))*(1-J)+J,g=[(0.46+0.1*B+0.3*K)*h+I,(0.55+0.09*B+0.255*K)*h+I*0.97,(0.69+0.03*B+0.22*K)*h+I*0.9],m=r3(g),$1=Math.min(1,Z*0.9+D*0.6);g=g.map((v,l)=>v*(1-$1)+m*[1.03,1,0.96][l]*$1);let u=g.map((v,l)=>v*[0.7,0.66,0.56][l]+k[l]*0.16*[1,0.96,0.88][l]);return{beam:k,sky:g,ground:u}}function p0($,J,Y){let U=null,D=0,X=new b2.OrthographicCamera;X.layers.set(2);let B=new b2.Color(16777215);return{render(K,V,M,O){if(D!==M)U?.dispose(),U=new b2.WebGLRenderTarget(M,M,{minFilter:b2.NearestFilter,magFilter:b2.NearestFilter,generateMipmaps:!1}),D=M;let Z=new b2.Box3().setFromPoints(V),W=Z.getCenter(new b2.Vector3);X.position.set(W.x,Z.max.y+10,W.z),X.up.set(0,0,-1),X.lookAt(W.x,Z.min.y,W.z),X.updateMatrixWorld();let H=Math.max(Z.max.x-Z.min.x,Z.max.z-Z.min.z);Object.assign(X,{left:-H/2,right:H/2,top:H/2,bottom:-H/2,near:1,far:Z.max.y-Z.min.y+20}),X.updateProjectionMatrix(),J.envTopMatrix.value.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),J.envTopInfo.value.set(H,X.far-X.near,0,0);let{background:G,overrideMaterial:S}=K,F=$.getRenderTarget();K.background=B,K.overrideMaterial=Y;let j=(P)=>{$.setRenderTarget(P),$.render(K,X)};if(O)O(U,j);else j(U);$.setRenderTarget(F),K.overrideMaterial=S,K.background=G,J.envTop.value=U.texture},dispose(){U?.dispose(),J.envTop.value=null}}}var $8=`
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
uniform float envSpan;
// Neutral pale grey: the city around the campuses is concrete and asphalt, not sand.
// Same ink at every zoom: nothing may change colour with the view span. The city's streets are no
// longer inked from the soft road raster (a pale ghost that dissolved away from the campus): they
// are drawn as asphalt from their centrelines (orbit-city-streets.js), so the plane is plain.
// Off the campus ground the city is simplified, not erased (tools/detail/city_blocks.py): its
// ground is a calm neutral pavement grey a little lighter than the campus granite, parks and wood
// a muted grey-green, water a grey blue, and the buildings stand as plain masses on it
// (orbit-city-blocks.js). city-land.webp (4 m, read with the same B-spline as the city map, so its
// edges are smooth curves at any zoom) holds park land (r), water (g) and the region's soft outer
// edge (b); a kilometre past the campuses the plane fades back to the old pale ink. Same ink at
// every zoom: nothing may change colour with the view span.
const vec3 CITY_PALE=vec3(.90,.90,.885),CITY_GROUND=vec3(.535,.53,.515),CITY_PARK=vec3(.47,.52,.43),CITY_WATER=vec3(.50,.58,.61);
vec3 landSample(vec3 p){
  vec2 uv=(p.xz-vec2(${Q3[0]}.0,${Q3[1]}.0))/vec2(${Q3[2]-Q3[0]}.0,${Q3[3]-Q3[1]}.0);
  if(any(lessThan(uv,vec2(0.))) || any(greaterThan(uv,vec2(1.))))return vec3(0.);
  vec2 size=vec2(textureSize(envLandMap,0)),st=uv*size-.5,i=floor(st),f=st-i,f2=f*f,f3=f2*f;
  vec2 w0=(1.-3.*f+3.*f2-f3)/6.,w1=(4.-6.*f2+3.*f3)/6.,w2=(1.+3.*f+3.*f2-3.*f3)/6.,w3=f3/6.;
  vec2 g0=w0+w1,g1=w2+w3,h0=(i-.5+w1/g0)/size,h1=(i+1.5+w3/g1)/size;
  return g0.y*(g0.x*texture2D(envLandMap,vec2(h0.x,h0.y)).rgb+g1.x*texture2D(envLandMap,vec2(h1.x,h0.y)).rgb)
        +g1.y*(g0.x*texture2D(envLandMap,vec2(h0.x,h1.y)).rgb+g1.x*texture2D(envLandMap,vec2(h1.x,h1.y)).rgb);
}
vec3 cityInk(vec3 c,vec3 p,bool roads){
  vec3 land=landSample(p);
  // Park and water edges at the half-coverage contour of the smooth field, anti-aliased over a
  // pixel: a crisp curved edge close up instead of a 20 m blur, the same coverage far away.
  vec2 aa=max(fwidth(land.rg)*.7,vec2(.04));
  land.rg=smoothstep(.5-aa,.5+aa,land.rg);
  vec3 ground=mix(mix(CITY_GROUND,CITY_PARK,land.r*.92),CITY_WATER,land.g*.92);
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
  float patches=(softNoise(p*.21)-.5)*.10+(grainNoise(floor(p*.047))-.5)*.05;
  return base*(1.+aggregate+patches*broad);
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
  illumination+=envSky*(skyFace-.45)*(.10*envWeather.x+.28*envDark);
  vec3 color=ink*illumination+envDark*(.22+.78*skyFace)*vec3(.074,.093,.122);
  color+=vec3(.042,.055,.066)*envWeather.y*wet*(.25+.75*slope);
  if(envDark>.01 && pools>0.){
    float light=lampPool(p),spread=1.+1.3*smoothstep(250.,1200.,envSpan);
    color+=(vec3(.44,.29,.14)*light*spread+vec3(.39,.34,.22)*light*light)*envDark*pools*(.72+.28*wet);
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
  illumination+=envSky*(skyFace-.45)*(.10*envWeather.x+.28*envDark);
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
    float light=lampPool(p),spread=1.+1.3*smoothstep(250.,1200.,envSpan);
    vec3 artificial=vec3(.44,.29,.14)*light*spread+vec3(.39,.34,.22)*light*light;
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
  vec3 ink=cityInk(c,p,roads),lit=sceneLight(ink,p,vec3(0.,1.,0.),.35,.65,0.);
  // The plane stands in for blocks it does not model. Under a low sun the street canyons fall
  // into shade (less open sky) and the walls turned to the sun catch the warm beam: a flat
  // plane under that light came out a neutral mauve-grey at 17:16 where photos of the city
  // read warm. Zero from ~33° up (noon unchanged) and once the disc is down (blue hour, night).
  float low=(1.-smoothstep(.15,.55,envSun.y))*smoothstep(-.02,.04,envSun.y)*(1.-envDark);
  if(low>0.)lit+=ink*low*(envBeam*.15-envSky*.17*(1.-envWeather.x));
  // Streets outside the campus lamp map glow at night on their own ribbons (orbit-city-streets.js).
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
`;var g7=40;function m0($,J,Y){let U=new t2.Scene,D=new t2.Camera,X=new t2.Frustum,B=new t2.Matrix4,K=J.map(([E,q])=>new t2.Box3(new t2.Vector3(E,-12,q),new t2.Vector3(E+64,20,q+64))),V=matchMedia("(prefers-reduced-motion: reduce)"),M={...q1,frame:{value:null},crop:{value:new t2.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new t2.Matrix4},upUV:{value:new t2.Vector2},ceiling:{value:1},texel:{value:new t2.Vector2(1,1)}},O=new t2.Vector4,Z=new t2.ShaderMaterial({uniforms:M,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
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
      }`}),W=new t2.Mesh(new t2.PlaneGeometry(2,2),Z);W.frustumCulled=!1,U.add(W);let H,G;function S(){clearTimeout(H),cancelAnimationFrame(G)}function F(){if(document.hidden||!M.frame.value)return;if(M.seconds.value=performance.now()/1000,$.render(U,D),M.waves.value>0&&!V.matches)H=setTimeout(()=>{G=requestAnimationFrame(F)},40)}function j(E){return E.updateMatrixWorld(),X.setFromProjectionMatrix(B.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse)),K.some((q)=>X.intersectsBox(q))}function P(){if(S(),!document.hidden)Y()}return V.addEventListener("change",P),document.addEventListener("visibilitychange",P),{reach(E){return E.updateMatrixWorld(),O.set(0,1,0,0).applyMatrix4(E.matrixWorldInverse),2*g7*Math.abs(O.y)},eligible(E){return!V.matches&&!document.hidden&&j(E)},present(E,q,R){S(),M.frame.value=q.texture,M.crop.value.copy(q.crop),M.ceiling.value=q.ceiling??1;let k=q.texture.image;if(k?.width)M.texel.value.set(1/k.width,1/k.height);M.waves.value=R,M.toWorld.value.multiplyMatrices(E.matrixWorld,E.projectionMatrixInverse),O.set(0,1,0,0).applyMatrix4(E.matrixWorldInverse).applyMatrix4(E.projectionMatrix),M.upUV.value.set(O.x*0.5,O.y*0.5),F()},stop:S,release(){S(),M.frame.value=null}}}var v8=($)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+$+"</svg>",v7={gate:v8('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6a3 3 0 0 1 6 0v6"/><path d="M3 20h18"/>'),library:v8('<path d="M5 4.5h4.5a2.5 2.5 0 0 1 2.5 2.5v13a2 2 0 0 0-2-2H5z"/><path d="M19 4.5h-4.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h5z"/>'),water:v8('<path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),food:v8('<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.2 1.3-3.5 3.7-3.5 7v3H17"/>'),sport:v8('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/><path d="M6 6c3 2.5 3 9.5 0 12M18 6c-3 2.5-3 9.5 0 12"/>'),home:v8('<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'),monument:v8('<path d="M10 3h4l1 13H9z"/><path d="M7 16h10v4H7z"/><path d="M5 20h14"/>'),garden:v8('<path d="M12 21v-7"/><path d="M12 14c-4 0-6.5-2.8-6.5-6.5C9.5 7.5 12 10 12 14Z"/><path d="M12 14c4 0 6.5-2.8 6.5-6.5-4 0-6.5 2.5-6.5 6.5Z"/>'),hall:v8('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>'),station:v8('<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9.5 14h.01M14.5 14h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4"/>'),building:v8('<path d="M5 20.5V5.5l7-2v17M12 7.5l7 2v11"/><path d="M8 8h1M8 11h1M8 14h1M15 12h1M15 15h1"/><path d="M3 20.5h18"/>'),road:v8('<path d="M8 3.5 5 20.5M16 3.5l3 17"/><path d="M12 4v2.5M12 10.5v3M12 17.5v3"/>'),pin:v8('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>')},x7=[["station",/站|地铁|出口/],["road",/路$|街$|大道|道路|胡同/],["gate",/[东西南北]门|校门|门$/],["library",/图书馆|书馆|档案馆|书店/],["water",/湖|池|河|塘|泉|溪|水/],["food",/食堂|餐厅|饭|咖啡|面包|超市|小吃|美食/],["sport",/体育|运动|球场|操场|游泳|田径|健身|网球|篮球|足球/],["home",/宿舍|公寓|斋|学生.*楼|家属|住宅|楼群|园区|里$/],["monument",/像$|碑|塔|钟|亭|雕|石舫|华表|日晷/],["garden",/园$|花园|林|山|岛|草坪/],["hall",/讲堂|礼堂|剧院|博物馆|纪念馆|艺术馆|展览|音乐厅/],["building",/楼|馆|院|中心|所|厅|堂|室|部|系/]];function f7($="",J=""){for(let Y of[$,J])for(let[U,D]of x7)if(D.test(Y))return U;return"pin"}function c0($,J){return v7[f7($,J)]}function l0($,J,Y){let[U,D,X,B]=d0.bounds,K=360,V=J.getAzimuthalAngle(),M=J.getPolarAngle(),O=Math.sin(V),Z=Math.cos(V),W=Math.max(0.1,Math.cos(M)),H=Math.sin(M)/W,G=($.right-$.left)/($.top-$.bottom),S=G*Math.abs(Z)+Math.abs(O)/W,F=G*Math.abs(O)+Math.abs(Z)/W,j=Math.min((X-U-720)/S,(B-D-720)/F),P=Math.min(($.top-$.bottom)/$.zoom,j),E=J.target,q=(v,l,_)=>Math.max(l,Math.min(_,v));E.y=q(E.y,-10,100);let R=P*S/2,k=P*F/2,I=E.y*H*O,h=E.y*H*Z;E.x=q(E.x,Math.max(Y[0],U+360+R+I),Math.min(Y[2],X-360-R+I)),E.z=q(E.z,Math.max(Y[1],D+360+k+h),Math.min(Y[3],B-360-k+h));let g=P*0.65*H+500,m=Math.max(3600,g+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(m).add(E);let $1=($.top-$.bottom)/P,u=m+g+400;if(Math.abs($.zoom-$1)>0.0000000001||Math.abs($.far-u)>0.001)$.zoom=$1,$.far=u,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as A8 from"three";function o0($){let J=new A8.OrthographicCamera,Y=new A8.Matrix4,U=new A8.Matrix4,D=new A8.Vector2,X=new A8.Vector4,B={texture:null,crop:X,drawn:!1,ceiling:1},K=new Map,V=null,M="",O=!1,Z=!1,W=[0,0,0,0],H=[],G=new A8.Vector3;function S(j,P){let E=1/0,q=1/0,R=-1/0,k=-1/0;for(let I of H)for(let h=0;h<8;h++){G.set(h&1?I.max.x:I.min.x,h&2?I.max.y:I.min.y,h&4?I.max.z:I.min.z).applyMatrix4(U);let g=(G.x+1)/2*j,m=(G.y+1)/2*P;E=Math.min(E,g),q=Math.min(q,m),R=Math.max(R,g),k=Math.max(k,m)}return E=Math.max(W[0],Math.floor(E)-2),q=Math.max(W[1],Math.floor(q)-2),R=Math.min(W[2],Math.ceil(R)+2),k=Math.min(W[3],Math.ceil(k)+2),R>E&&k>q?[E,q,R-E,k-q]:null}function F(j){Y.copy(U).multiply(j.matrixWorld).multiply(j.projectionMatrixInverse);let P=Y.elements;X.set(P[0],P[5],(1+P[12]-P[0])/2,(1+P[13]-P[5])/2)}return{get damageDraw(){return Boolean(B.damageDraw)},invalidate(){O=!1,H.length=0},damage(j){if(!O)return;for(let P of j)H.push(P.clone())},get scissored(){return W[2]-W[0]<(V?.width||0)||W[3]-W[1]<(V?.height||0)},release(){for(let j of K.values())j.dispose();K.clear(),V=null,M="",B.texture=null,O=!1},capture(j,P,E=1,q=4,R=0){if(j.updateMatrixWorld(),$.getDrawingBufferSize(D),E<1)D.set(Math.max(1,Math.round(D.x*E)),Math.max(1,Math.round(D.y*E)));q=Math.min(q,$.capabilities.maxSamples);let k=E+"/"+q;if(k!==M)M=k,O=!1,V=K.get(M)||null;B.drawn=!1;let I=0.87,h=Math.ceil(D.y*(1/I-1)/2),g=R?Math.ceil(D.y*0.75):0,m=(j.top-j.bottom)/j.zoom/D.y,$1=R?Math.min(h+g,Math.max(h,Math.ceil(R/m))):0,u=D.x+2*Math.ceil(D.x*(1/I-1)/2),v=D.y+2*h+g;if(!V){V=new A8.WebGLRenderTarget(u,v,{minFilter:A8.LinearFilter,magFilter:A8.LinearFilter,generateMipmaps:!1,samples:q}),K.set(M,V);for(let[d,J1]of K)if(K.size>2&&J1!==V)J1.dispose(),K.delete(d)}else if(V.width!==u||V.height!==v)V.setSize(u,v),O=!1;if(O)F(j);if(O)X.z=Math.round(X.z*u)/u,X.w=Math.round(X.w*v)/v;let l=X.z*u,_=X.w*v,c=l+X.x*u,r=Math.min(v,_+X.y*v+$1),b=16,o=!O||J.quaternion.angleTo(j.quaternion)>0.000001||Math.abs(X.x*u/D.x-1)>0.00001||Math.abs(X.y*v/D.y-1)>0.00001;if(o||l<W[0]+(R&&W[0]>0?b:0)-0.001||_<W[1]-0.001||c>W[2]-(R&&W[2]<u?b:0)+0.001||r>W[3]+0.001||_+X.y*v>W[3]+0.001){J.copy(j),J.left*=u/D.x,J.right*=u/D.x;let d=j.top+j.bottom+g*(j.top-j.bottom)/D.y/j.zoom,J1=(j.top-j.bottom)*(D.y+2*h+g)/D.y/2;J.top=d/2+J1,J.bottom=d/2-J1,J.updateProjectionMatrix(),J.updateMatrixWorld(),U.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse);let C1=(u-D.x)/2,j1=Z&&o,f1=R?Math.min(v,2*h+D.y+$1):v;if(j1)W.splice(0,4,Math.max(0,C1-(R?b:0)),h,Math.min(u,C1+D.x+(R?b:0)),R?f1:h+D.y);else W.splice(0,4,0,0,u,f1);let t1=$.getRenderTarget();V.scissor.set(W[0],W[1],W[2]-W[0],W[3]-W[1]),V.scissorTest=j1,$.setRenderTarget(V);try{P(J)}finally{V.scissorTest=!1,V.scissor.set(0,0,u,v),$.setRenderTarget(t1)}O=!0,B.drawn=!0,H.length=0,F(j),Z=!0}else if(H.length){let d=S(u,v);if(H.length=0,d){let J1=$.getRenderTarget();V.scissor.set(...d),V.scissorTest=!0,$.setRenderTarget(V),B.damageDraw=!0;try{P(J)}finally{B.damageDraw=!1,V.scissorTest=!1,V.scissor.set(0,0,u,v),$.setRenderTarget(J1)}B.drawn=!0}Z=!1}else Z=!1;return B.texture=V.texture,B.ceiling=W[3]/v,B}}}import*as k2 from"three";import*as i0 from"three";var n0={"art/3d/campus-first.bin.gz":{revision:"dd8c861ceaca632f",scale:0.06,sha:"de3782fe8f0dcae5",source:"art/3d/catalog.json",triangles:29011},"art/3d/geography-first.webp":{revision:"07bd14759bd7e4b4",sha:"542c60bfadc7cb0a",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"eea088df6dbe413e",sha:"0cc3fa6020fd0118",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"85965cd9deb3eecf",sha:"381e8d171cccb149",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"bee6e7e158998b73",sha:"70f83fba4e348ffc",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"0e355544d0266bf1",sha:"3848968e363a1bb8",source:"art/tsinghua/terrain.dat"}};function D8($,J){let Y=globalThis.campusEarly,U=Y?.get($);if(U)return Y.delete($),U;return fetch($,J)}function t3($){let J=n0[$]?.revision;return J?$+"?v="+J:$}function U3($){let J=t3($);return globalThis.campusEarly?.has(J)?J:null}function z3(){let $;return{promise:new Promise((Y)=>{$=Y}),open:$}}var s0=z3(),r0=z3(),a0=z3(),k3=s0.promise,F8=r0.promise,y7=a0.promise;function t0(){r0.open()}var K3=F8.then(()=>x8()),e0=z3(),G3=e0.promise.then(()=>x8());function $5(){e0.open()}function J5(){s0.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function Z5(){a0.open()}var x8=()=>y7.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)}));async function u7($,J=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...J&&{imageOrientation:"flipY"}})}catch{}let Y=URL.createObjectURL($);try{let U=new Image;return U.src=Y,await U.decode(),U}finally{URL.revokeObjectURL(Y)}}async function H8($,{priority:J,cache:Y,flipY:U=!1}={}){let D={...J&&{priority:J},...Y&&{cache:Y}},X=await(J||Y?fetch($,D):D8($));if(!X.ok)throw Error($+" "+X.status);let B=await u7(await X.blob(),U),K=new i0.Texture(B);return K.flipY=U&&!(globalThis.ImageBitmap&&B instanceof ImageBitmap),K.needsUpdate=!0,K}import*as q8 from"three";function C3($,J,Y,U){let D=Y.reduce((G,S)=>G+S.position.length/3,0),X=Object.fromEntries(Object.entries(U).map(([G,S])=>[G,new Float32Array(D*S)])),B=Object.fromEntries(Object.entries(X).map(([G,S])=>[G,new q8.BufferAttribute(S,U[G])])),K=()=>{let G=new q8.BufferGeometry;for(let[S,F]of Object.entries(B))G.setAttribute(S,F);return G},V=[],M=X.position,O=new q8.Vector3,Z=0;for(let G of Y){let S=G.position.length/3;for(let[E,q]of Object.entries(X))q.set(G[E],Z*U[E]);let F=K();F.setDrawRange(Z,S);let j=F.boundingBox=new q8.Box3;for(let E=Z;E<Z+S;E++)j.expandByPoint(O.fromArray(M,E*3));F.boundingSphere=j.getBoundingSphere(new q8.Sphere);let P=new q8.Mesh(F,J);$.add(P),V.push(P),Z+=S}let W=K();W.boundingBox=V.reduce((G,S)=>G.union(S.geometry.boundingBox),new q8.Box3),W.boundingSphere=W.boundingBox.getBoundingSphere(new q8.Sphere);let H=new q8.Mesh(W,J);return H.visible=!1,$.add(H),{setWide(G){if(H.visible===G)return;H.visible=G;for(let S of V)S.visible=!G}}}var e3=null;function X5($){e3=$}function i8($,J){if(!e3){J();return}let Y=!1,U=()=>{if(!Y)Y=!0,J()};e3($).then(U,U)}var f8=-1,w3=-0.5,Y5=2.5;var Q5="art/tsinghua/";async function T3($){return y2(Q5+$+".json",{options:{cache:"no-cache"},fetcher:D8})}async function K5(){await F8;let[$,J,Y]=await Promise.all([y2(Q5+"street-mesh.bin.gz",{read:"blob"}),T3("field-lines"),T3("oneway")]),U=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(U.length%7)throw Error("Incomplete regional pavement mesh");return{packed:U,lines:J,directions:Y}}function H5($,J,Y,U){let D=new k2.Group,X=new Map,B=null,K=!1,V=()=>new k2.BufferGeometry().setAttribute("position",new k2.Float32BufferAttribute([],3)),M=2,O={value:0},Z=new k2.Vector2,W=new k2.MeshBasicMaterial({color:14737102,side:k2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,transparent:!0,depthWrite:!1,blending:k2.CustomBlending,blendEquation:k2.AddEquation,blendSrc:k2.SrcAlphaFactor,blendDst:k2.OneMinusSrcAlphaFactor,blendSrcAlpha:k2.ZeroFactor,blendDstAlpha:k2.OneFactor});W.onBeforeCompile=(F)=>{F.uniforms.linePixel=O,F.vertexShader=F.vertexShader.replace("void main() {",`attribute vec3 across;uniform float linePixel;varying float vCover;
void main() {`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float hw=length(across),need=.5*${M.toFixed(2)}*linePixel;vCover=1.;
        if(hw>0. && hw<need){transformed+=across*(need/hw-1.);vCover=hw/need;}`),F.fragmentShader=F.fragmentShader.replace("void main() {",`varying float vCover;
void main() {`).replace("vec4 diffuseColor = vec4( diffuse, opacity );","vec4 diffuseColor = vec4( diffuse, opacity*vCover );")};let H=new k2.Mesh(V(),W);H.onBeforeRender=(F,j,P)=>{if(!P.isOrthographicCamera){O.value=0;return}let E=F.getRenderTarget(),q=E?E.height:F.getDrawingBufferSize(Z).y;O.value=(P.top-P.bottom)/P.zoom/Math.max(1,q)};let G=new k2.Mesh(V(),new k2.MeshBasicMaterial({color:16772013,side:k2.DoubleSide}));G.visible=!1,D.add(G),$.add(D,H),Promise.all([Y,x8()]).then(([F])=>S(F)).catch((F)=>console.error("Regional streets",F));function S({packed:F,lines:j,directions:P}){let E=new k2.ShaderMaterial({uniforms:J.thematic,side:k2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${$8}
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
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});for(let I=0;I<F.length;I+=7){let h=F[I+6],g=Math.floor(F[I]/24000)+","+Math.floor(F[I+1]/24000);if(!X.has(g))X.set(g,{pos:[],kind:[]});let m=X.get(g);for(let $1=0;$1<3;$1++){let u=F[I+$1*2]/100,v=F[I+$1*2+1]/100,l=h===1?0.19:h===2?0.11:h===3?0.13:0.23+(h-4)*0.035;m.pos.push(u,J.height(u,v)+l,v),m.kind.push(h)}}if(X.size)B=C3(D,E,[...X.values()].map((I)=>({position:I.pos,roadType:I.kind})),{position:3,roadType:1}),B.setWide(K),D.traverse((I)=>{if(I.isMesh)I.renderOrder=w3});let q=[],R=[];for(let I of j)for(let h=1;h<I.length;h++){let _=function(c,r){let b=g[0]+(m[0]-g[0])*c+u*r,o=g[1]+(m[1]-g[1])*c+v*r;return[b,J.height(b,o)+0.06,o]},g=I[h-1],m=I[h],$1=Math.hypot(m[0]-g[0],m[1]-g[1]);if($1<0.01)continue;let u=(m[1]-g[1])*0.09/$1,v=(g[0]-m[0])*0.09/$1,l=Math.ceil($1/3);for(let c=0;c<l;c++){let r=c/l,b=(c+1)/l;for(let o of[_(r,-1),_(b,-1),_(b,1),_(r,-1),_(b,1),_(r,1)])q.push(...o);for(let o of[-1,-1,1,-1,1,1])R.push(u*o,0,v*o)}}H.geometry.dispose(),H.geometry=new k2.BufferGeometry,H.geometry.setAttribute("position",new k2.Float32BufferAttribute(q,3)),H.geometry.setAttribute("across",new k2.Float32BufferAttribute(R,3));let k=[];for(let[I,h,g,m]of P)for(let[$1,u]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let v=I+$1*g-u*m,l=h+$1*m+u*g;k.push(v,J.height(v,l)+0.53,l)}G.geometry.dispose(),G.geometry=new k2.BufferGeometry,G.geometry.setAttribute("position",new k2.Float32BufferAttribute(k,3)),U()}return{roads:D,sports:H,guide:G,setWide(F){K=F,B?.setWide(F)}}}import*as P8 from"three";var B5=1.5;function h7($){let J=new DataView($),Y=J.getInt32(0,!0),U=[],D=4;for(let X=0;X<Y;X++){let B=J.getUint16(D,!0),K=J.getUint8(D+2),V=J.getUint8(D+3),M=J.getUint8(D+4),O=J.getUint8(D+5)/8;D+=6;let Z=J.getInt32(D,!0),W=J.getInt32(D+4,!0);D+=8;let H=[[Z/4,W/4]];for(let S=1;S<B;S++)Z+=J.getInt16(D,!0),W+=J.getInt16(D+2,!0),D+=4,H.push([Z/4,W/4]);let G=new Uint8Array($,D,B-1).slice();D+=B-1,U.push({points:H,cls:K,lanes:V,oneway:M&1,layer:M>>1&7,over:M>>4&1,inner:M>>5&1,half:O,marks:G})}return U}async function V5(){await F8;let $=await y2("art/environment/city-streets.bin.gz",{read:"blob"});return h7(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function W5($,J,Y,U,D,X){let B={...U.thematic,viewport:{value:new P8.Vector2(1,1)},depthScale:{value:0.0001}},K=new P8.ShaderMaterial({uniforms:B,side:P8.DoubleSide,vertexShader:`
    uniform vec2 viewport;
    attribute vec2 miter;attribute vec4 road;attribute vec3 meta;
    varying vec3 p;varying vec2 lateral;varying vec3 info;varying float along,mark;
    void main(){
      float hw=road.x,side=road.y;
      vec3 m=vec3(miter.x,0.,miter.y);
      vec4 a=projectionMatrix*modelViewMatrix*vec4(position,1.),b=projectionMatrix*modelViewMatrix*vec4(position+m,1.);
      // Pixels per metre across the road (the miter vector is ≥ 1 m long): the ribbon is the
      // carriageway plus a margin of ${B5} px for the fragment shader's box filter.
      float ppm=max(length((b.xy/b.w-a.xy/a.w)*viewport*.5),1e-4);
      float reach=hw+${B5}/ppm;
      p=position+m*side*reach;
      lateral=vec2(side*reach,hw);along=road.z;mark=road.w;info=meta;
      vec4 v=modelViewMatrix*vec4(p,1.);
      // Drawn over the city plane (and its surface-model humps between the 12 m samples): pulled
      // toward the eye in depth only, which leaves the orthographic image where it is.
      // Higher road classes, then bridges (OSM layer) over the roads they cross: an overpass is drawn
      // at grade but whole, its carriageway and paint running on over the road beneath.
      float cls=mod(meta.z,4.),layer=floor(mod(meta.z,32.)/4.);
      v.z+=.35+.04*(2.-cls)+.15*layer;
      gl_Position=projectionMatrix*v;
    }`,fragmentShader:`
    ${$8}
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
      if(sd>0. && info.z<32.)discard;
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
      if(mark>.5 && cls<1.5 && hw>2.6){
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
      if(envDark>.01 && envPhysical>.5)lit+=envDark*vec3(.30,.21,.12)*(cls<.5?1.:cls<1.5?.75:.5)*(.55+.45*smoothstep(400.,1600.,envSpan));
      vec3 c=citySample(p);
      vec3 plane=envPhysical>.5?cityGround(c,p,up,false):vec3(.90,.90,.885);
      vec3 colourOut=mix(envHaze,mix(plane,lit,cover),c.b);
      gl_FragColor=vec4(colourOut,waterMask?.97:1.);
      // Margin pixels sit a little behind the carriageway: where ribbons overlap at junctions the
      // solid road wins over a neighbour's soft edge, whatever the draw order.
      gl_FragDepth=gl_FragCoord.z+(1.-cover)*depthScale;
    }`}),V=new P8.Mesh(new P8.BufferGeometry,K);V.frustumCulled=!1,V.visible=!1;let M=new P8.Vector2;V.onBeforeRender=(Z,W,H)=>{Z.getDrawingBufferSize(M);let G=Z.getRenderTarget();if(G)M.set(G.width,G.height);B.viewport.value.copy(M),B.depthScale.value=0.2/Math.max(1,H.far-H.near)},$.add(V),Promise.all([D,x8()]).then(([Z])=>O(Z)).catch((Z)=>console.error("City streets",Z));function O(Z){let[W,H,G,S]=Y,F=[],j=[],P=[],E=[],q=[];for(let k of Z){let I=[],h=[];for(let b=1;b<k.points.length;b++){let[o,d]=k.points[b-1],[J1,C1]=k.points[b],j1=Math.hypot(J1-o,C1-d),f1=Math.max(o,J1)>W-50&&Math.min(o,J1)<G+50&&Math.max(d,C1)>H-50&&Math.min(d,C1)<S+50,t1=Math.max(1,Math.ceil(j1/(f1?12:400)));for(let e1=b===1?0:1;e1<=t1;e1++)if(I.push([o+(J1-o)*e1/t1,d+(C1-d)*e1/t1]),e1>0)h.push(k.marks[b-1])}if(I.length<2)continue;let g=[0];for(let b=1;b<I.length;b++)g.push(g[b-1]+Math.hypot(I[b][0]-I[b-1][0],I[b][1]-I[b-1][1]));let m=I.map(([b,o])=>J(b,o)),$1=new Float32Array(I.length);for(let b=1;b<I.length;b++){let[o,d]=I[b-1],[J1,C1]=I[b],j1=g[b]-g[b-1],f1=Math.ceil(j1/3),t1=0;if(j1<60)for(let e1=1;e1<f1;e1++){let A2=e1/f1;t1=Math.max(t1,J(o+(J1-o)*A2,d+(C1-d)*A2)-(m[b-1]+(m[b]-m[b-1])*A2))}$1[b-1]=Math.max($1[b-1],t1),$1[b]=Math.max($1[b],t1)}let u=k.half,v=(b,o)=>{let d=o[0]-b[0],J1=o[1]-b[1],C1=Math.hypot(d,J1)||1;return[d/C1,J1/C1]},l=v(I[0],I[1]),_=v(I.at(-2),I.at(-1)),c=[],r=I.length-1;c.push([I[0][0]-l[0]*u,I[0][1]-l[1]*u,m[0]+$1[0],-l[1],l[0],-u]);for(let b=0;b<=r;b++){let o=v(I[Math.max(0,b-1)],I[b===0?1:b]),d=v(I[b===r?b-1:b],I[Math.min(r,b+1)]),J1=-(o[1]+d[1]),C1=o[0]+d[0],j1=Math.hypot(J1,C1);if(j1<0.001)J1=-o[1],C1=o[0];else J1/=j1,C1/=j1;let f1=Math.max(0.5,J1*-o[1]+C1*o[0]);c.push([I[b][0],I[b][1],m[b]+$1[b],J1/f1,C1/f1,g[b]])}c.push([I[r][0]+_[0]*u,I[r][1]+_[1]*u,m[r]+$1[r],-_[1],_[0],g[r]+u]);for(let b=1;b<c.length;b++){let o=b===1||b===c.length-1?0:h[b-2],d=F.length/3;for(let[J1,C1,j1,f1,t1,e1]of[c[b-1],c[b]])for(let A2 of[-1,1])F.push(J1,j1,C1),j.push(f1,t1),P.push(k.half,A2,e1,o),E.push(k.lanes,k.oneway,k.cls+4*k.layer+32*(k.over||k.inner));q.push(d,d+1,d+2,d+1,d+3,d+2)}}let R=V.geometry;R.setAttribute("position",new P8.Float32BufferAttribute(F,3)),R.setAttribute("miter",new P8.Float32BufferAttribute(j,2)),R.setAttribute("road",new P8.Float32BufferAttribute(P,4)),R.setAttribute("meta",new P8.Float32BufferAttribute(E,3)),R.setIndex(q),V.visible=!0,X()}return{mesh:V}}import*as a2 from"three";function p7($){let J=new DataView($),Y=J.getInt32(0,!0),U=[],D=4;for(let X=0;X<Y;X++){let B=J.getUint16(D,!0),K=J.getUint16(D+2,!0)/10,V=[J.getUint8(D+4),J.getUint8(D+5),J.getUint8(D+6)],M=J.getUint8(D+7)/10,O=J.getInt32(D+8,!0),Z=J.getInt32(D+12,!0);D+=16;let W=[[O/4,Z/4]];for(let H=1;H<B;H++)O+=J.getInt16(D,!0),Z+=J.getInt16(D+2,!0),D+=4,W.push([O/4,Z/4]);U.push({points:W,height:K,rgb:V,lift:M})}return U}async function N5(){await F8;let $=await y2("art/environment/city-blocks.bin.gz",{read:"blob"});return p7(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function M5($,J,Y,U){let D=new a2.ShaderMaterial({uniforms:q1,side:a2.DoubleSide,vertexShader:`
    attribute vec4 tint;attribute float base;
    varying vec3 world,vn;varying vec4 vTint;varying float above;
    void main(){world=position;vn=normal;vTint=tint;above=position.y-base;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    ${$8}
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
        // Night: the mean glow of lit rooms, no window pattern.
        if(!roof && envDark>0.)lit+=envDark*.05*smoothstep(1.,3.,above)*vec3(.63,.45,.25);
        lit=mix(cityGround(vec3(0.),world,vec3(0.,1.,0.),false),lit,land.b);
      }
      gl_FragColor=vec4(lit,frameAlpha(world.y));
    }`}),X=new a2.Mesh(new a2.BufferGeometry,D);X.renderOrder=f8,X.visible=!1,X.layers.enable(2),$.add(X),Promise.all([Y,x8()]).then(([K])=>B(K)).catch((K)=>console.error("City blocks",K));function B(K){let V=0,M=0,O=[];for(let q of K){let R=q.points,k=0;for(let l=0;l<R.length;l++){let[_,c]=R[l],[r,b]=R[(l+1)%R.length];k+=_*b-r*c}let I=k<0?R.slice().reverse():R,h=I.map(([l,_])=>new a2.Vector2(l,_)),g=a2.ShapeUtils.triangulateShape(h,[]),m=I.map(([l,_])=>J(l,_)),$1=Math.min(...m),u=q.lift>0?$1+q.lift:$1-0.6,v=$1+q.height;O.push({ring:I,faces:g,bottom:u,top:v,rgb:q.rgb,under:q.lift>0}),V+=I.length*4+I.length*(q.lift>0?2:1),M+=I.length*2+g.length*(q.lift>0?2:1)}let Z=new Float32Array(V*3),W=new Float32Array(V*3),H=new Uint8Array(V*4),G=new Float32Array(V),S=new Uint32Array(M*3),F=0,j=0,P=(q,R,k,I,h,g,m,$1)=>{return Z.set([q,R,k],F*3),W.set([I,h,g],F*3),H.set([m[0],m[1],m[2],255],F*4),G[F]=$1,F++};for(let q of O){let{ring:R,faces:k,bottom:I,top:h,rgb:g,under:m}=q,$1=R.length;for(let v=0;v<$1;v++){let[l,_]=R[v],[c,r]=R[(v+1)%$1],b=c-l,o=r-_,d=Math.hypot(b,o)||1,J1=o/d,C1=-b/d,j1=P(l,I,_,J1,0,C1,g,I),f1=P(c,I,r,J1,0,C1,g,I),t1=P(c,h,r,J1,0,C1,g,I),e1=P(l,h,_,J1,0,C1,g,I);S.set([j1,t1,f1,j1,e1,t1],j),j+=6}let u=F;for(let[v,l]of R)P(v,h,l,0,1,0,g,I);for(let[v,l,_]of k)S.set([u+v,u+_,u+l],j),j+=3;if(m){let v=F;for(let[l,_]of R)P(l,I,_,0,-1,0,g,I-8);for(let[l,_,c]of k)S.set([v+l,v+_,v+c],j),j+=3}}let E=X.geometry;E.setAttribute("position",new a2.BufferAttribute(Z,3)),E.setAttribute("normal",new a2.BufferAttribute(W,3)),E.setAttribute("tint",new a2.BufferAttribute(H,4,!0)),E.setAttribute("base",new a2.BufferAttribute(G,1)),E.setIndex(new a2.BufferAttribute(S,1)),E.computeBoundingSphere(),X.userData.stats={blocks:K.length,vertices:V,triangles:M},X.visible=!0,U()}return{mesh:X}}function m7($){let J=new DataView($),Y=J.getInt32(0,!0),U=[];for(let D=0,X=4;D<Y;D++,X+=6)U.push([J.getInt16(X,!0)/4,J.getInt16(X+2,!0)/4,J.getUint8(X+4,!0)/10,J.getUint8(X+5)]);return U}async function U5(){await F8;let $=await y2("art/environment/city-trees.bin.gz",{read:"blob"});return m7(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function G5($,J,Y,U){let D=new a2.ShaderMaterial({uniforms:q1,vertexShader:`
    attribute vec2 tint;
    varying vec3 world,vn;varying vec2 vTint;
    void main(){world=position;vn=normal;vTint=tint;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    ${$8}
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
    }`}),X=new a2.Mesh(new a2.BufferGeometry,D);X.renderOrder=f8,X.visible=!1,X.layers.enable(2),$.add(X),Promise.all([Y,x8()]).then(([K])=>B(K)).catch((K)=>console.error("City trees",K));function B(K){let V=[[0.62,0.8,0.5],[0,1,0],[-0.52,0.74,0.5]],M=[[0,1,0]];for(let[I,h,g]of V)for(let m=0;m<8;m++){let $1=(m+g)/8*Math.PI*2;M.push([Math.cos($1)*h,I,Math.sin($1)*h])}M.push([0,-0.8,0]);let O=[],Z=M.length-1;for(let I=0;I<8;I++){let h=(I+1)%8;O.push(0,1+h,1+I);for(let g=0;g<2;g++){let m=1+g*8,$1=m+8;if(g===0)O.push(m+I,m+h,$1+h,m+I,$1+h,$1+I);else O.push(m+I,m+h,$1+I,m+h,$1+h,$1+I)}O.push(Z,17+I,17+h)}let W=new a2.CylinderGeometry(0.16,0.22,1,4,1,!0),H={pos:[...W.getAttribute("position").array],nor:[...W.getAttribute("normal").array],idx:[...W.index.array]};W.dispose();let G=M.length+H.pos.length/3,S=O.length+H.idx.length,F=new Float32Array(K.length*G*3),j=new Int8Array(K.length*G*3),P=new Uint8Array(K.length*G*2),E=new Uint32Array(K.length*S),q=0,R=0;for(let[I,[h,g,m]]of K.entries()){let $1=J(h,g),u=m*0.86,v=2.6+m*0.6,l=Math.abs(Math.sin(I*12.9898)*43758.5453)%1,_=0.92+0.16*(l*7.3%1),c=l*Math.PI/4,r=Math.cos(c),b=Math.sin(c),o=q;for(let[J1,C1,j1]of M){let f1=J1*r-j1*b,t1=J1*b+j1*r;F.set([h+f1*m,$1+v+C1*u,g+t1*m],q*3);let e1=Math.hypot(f1,C1*m/u,t1)||1;j.set([f1/e1*127,C1*m/u/e1*127,t1/e1*127].map(Math.round),q*3),P.set([Math.round(l*255),Math.round(_/1.2*255)],q*2),q++}for(let J1 of O)E[R++]=o+J1;let d=q;for(let J1=0;J1<H.pos.length;J1+=3)F.set([h+H.pos[J1],$1-0.3+(H.pos[J1+1]+0.5)*(v-u*0.4+0.3),g+H.pos[J1+2]],q*3),j.set([H.nor[J1]*127,H.nor[J1+1]*127,H.nor[J1+2]*127].map(Math.round),q*3),P.set([0,0],q*2),q++;for(let J1 of H.idx)E[R++]=d+J1}let k=X.geometry;k.setAttribute("position",new a2.BufferAttribute(F,3)),k.setAttribute("normal",new a2.BufferAttribute(j,3,!0)),k.setAttribute("tint",new a2.BufferAttribute(P,2,!0)),k.setIndex(new a2.BufferAttribute(E,1)),k.computeBoundingSphere(),X.userData.stats={trees:K.length,vertices:q,triangles:R/3},X.visible=!0,U()}return{mesh:X}}import*as d1 from"three";function c7($,J,Y,U,D){let X=document.createElement("canvas");X.width=X.height=$*2;let B=X.getContext("2d");if(!B)return"none";B.scale(2,2),B.lineCap="round";let K=Y==="rain"||Y==="mixed"||Y==="hail",V=K?J?14800:10500:J?22500:16500,M=Math.round($*$*U/V),O=Math.ceil(Math.sqrt(M)),Z=Math.ceil(M/O);for(let W=0;W<M;W++){let H=(W%O+0.09+Math.random()*0.82)*$/O,G=(Math.floor(W/O)+0.12+Math.random()*0.7)*$/Z,S=0.65+Math.random()*0.35;if(B.globalAlpha=S,B.beginPath(),Y==="rain"||K&&W%3!==0){let F=(J?10:6)*S;B.moveTo(H,G),B.lineTo(H+F*0.16,G+F),B.lineWidth=J?1.1:0.9,B.strokeStyle=J?"#eaf3f986":D?"#bdd6e85c":"#cbdce672",B.stroke()}else B.arc(H,G,(Y==="grains"||Y==="hail"?1.1:J?1.9:1.25)*S,0,2*Math.PI),B.fillStyle=J?"#fffef0ec":"#dfecf5bb",B.fill()}return"url("+X.toDataURL()+")"}function D5($,J){let Y=$.querySelector(".sky-wash"),U=matchMedia("(prefers-reduced-motion: reduce)"),D=new Map,X="clear",B=!1,K=!1,V=!0;function M(){let{particles:O,rain:Z,snow:W}=H3[X],H=V&&!B&&!document.hidden&&!U.matches&&O&&$.isConnected;if(H){let G=X+(K?"-night":"");if(J.dataset.tile!==G){if(!D.has(G))D.set(G,[331,463].map((j,P)=>c7(j,P===1,O,(O==="rain"?0.75:0.45)+3.6*Math.max(Z*Z,W*W),K)));let[S,F]=D.get(G);J.style.setProperty("--far-particles",S),J.style.setProperty("--near-particles",F),J.dataset.tile=G,J.dataset.weather=["rain","hail"].includes(O)?"rain":"snow",J.dataset.heavy=String(W>0.8)}}J.hidden=!H}return document.addEventListener("visibilitychange",M),U.addEventListener("change",M),{update(O,Z,W,H){X=O,K=Z<0.35,V=H,Y.hidden=!H;let G=H3[O],S=G.cloud>0.3||G.haze>0.7||G.snow>0.15||G.rain>0.25,F=(q,R,k)=>{return q=Math.min(1,Math.max(0,(q-R)/(k-R))),q*q*(3-2*q)},j=1-F(W,4,16),P=1-F(W,-4,0.5),E=1-F(W,-9,-4);Y.dataset.tone=S&&!K?G.snow>0.15?"snow":G.haze>0.7?"fog":G.rain>0.25?"rain":"cloud":"sky";for(let[q,R]of[["--golden",j],["--blue",P],["--night",S?1:E]])Y.style.setProperty(q,R.toFixed(3));M()},suspend(){B=!0,M()},resume(){B=!1,M()}}}var u2=d1.MathUtils.smoothstep,d7={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},l7=new d1.Vector3;function I5($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let J=Date.parse($+"T12:00:00Z");return Number.isFinite(J)&&new Date(J).toISOString().slice(0,10)===$}function _5($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var V3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function o7($){let J=a3($),{alt:Y}=$,U=1+0.6*(1-u2(Y,2,12))*(1-u2(-Y,1.5,7));if(U>1){for(let W of["sky","ground"])J[W]=J[W].map((H)=>H*U);J.beam=J.beam.map((W)=>W*(1+(U-1)*0.5))}let D=u2(Y,3,14);if(D<=0)return O5(J,$);let X=a3({...$,alt:Math.max(Y,55),daylight:1}),B=V3(J.beam),K=V3(X.beam);if(B>0.0001&&K>0.0001)J.beam=J.beam.map((W,H)=>W+(X.beam[H]*B/K-W)*0.85*D);let V=(W)=>V3(W.beam)*Math.max(0,Math.sin(Y*Math.PI/180))+V3(W.sky),M=Math.max(0,Math.sin(55*Math.PI/180)),O=V3(X.beam)*M+V3(X.sky),Z=1+(Math.min(1.25,Math.max(1,Math.sqrt(O/Math.max(0.05,V(J)))))-1)*D;for(let W of["beam","sky","ground"])J[W]=J[W].map((H)=>H*Z);return O5(J,$)}var D3=($,J,Y)=>$.map((U,D)=>U+(J[D]-U)*Y);function O5($,{alt:J,cloud:Y,rain:U,snow:D,haze:X}){let B=Math.max(0,1-Y*1.6)*Math.max(0,1-U*2)*Math.max(0,1-D*2)*(1-0.5*X),K=u2(J,-8,-3.5)*(1-u2(J,9,22))*B;if(K<=0)return $;let V=Math.min(1,Math.max(0,(J-0.5)/14)),M=[1,0.56+0.35*V,0.27+0.5*V**1.3],O=V3(M),Z=(1+0.32*u2(J,0,8))*u2(J,-1,3)*(1-Y*0.94),W=M.map((S)=>S/O*Z),H=D3(D3([0.32,0.42,0.64],[0.44,0.46,0.55],u2(J,-2.5,0.5)),[0.36,0.41,0.52],u2(J,1,6)),G=H.map((S,F)=>S*[0.66,0.63,0.55][F]+W[F]*0.2*[1,0.93,0.8][F]);return{beam:D3($.beam,W,K),sky:D3($.sky,H,K),ground:D3($.ground,G,K)}}function n7({alt:$,cloud:J,rain:Y,snow:U,haze:D}){let X=Math.max(0,1-J*1.6)*Math.max(0,1-Y*2)*Math.max(0,1-U*2),B=u2($,-3.5,0.5)*(1-u2($,7,18))*X*(1+0.6*D);return D3([1,0.55,0.3],[1,0.78,0.52],u2($,-2,10)).map((K)=>K*B*(0.1+0.06*(1-u2($,2,9))))}function A5($,J,Y,U,D,X,B,K,V){let M=D5(K("view"),K("precipitation")),O=R3(),Z=O.date,W=O.minutes,H="clear",G=!0,S=!0,F=!0,j=null,P,E=null,q=0,R=!0,k=0,I=null,h=!1,g="campus-weather-beijing-v2";try{let H1=JSON.parse(localStorage.getItem(g));if(H1)I=J0(H1)}catch{}let m=39.992,$1=116.304,u="",v,l,_="",c=-1,r=new d1.Color,b=new d1.Color(2898514),o=new d1.Color(15197654),d=new d1.Color(11197178),J1=new d1.Color(14411241),C1=new d1.Color(13547952),j1=new d1.Color(14861988),f1=new d1.Color(4874902),t1=new d1.Color,e1=()=>Math.min(h2().shadowSize,J.capabilities.maxTextureSize),A2=e1(),p1=new d1.WebGLRenderTarget(A2,A2,{minFilter:d1.NearestFilter,magFilter:d1.NearestFilter,generateMipmaps:!1}),I1=new d1.OrthographicCamera;I1.layers.set(2);let y=new d1.MeshDepthMaterial({depthPacking:d1.RGBADepthPacking,side:d1.DoubleSide}),v1=p0(J,q1,y);U8(()=>{F=!0,X()});let y1=new d1.Color(16777215),b1=new d1.Vector3(760,0,-900),Y2=new d1.DataTexture(new Uint8Array([255,255,255,255]),1,1);Y2.needsUpdate=!0;let Q2=K("view").querySelector(".sky-wash"),W1,n1=[],i1=[],$2=0,N2=1,a=!1,K1="",T1,m1=new d1.Vector3;for(let H1 of[U.bounds[0],U.bounds[2]])for(let O1 of[U.bounds[1],U.bounds[3]])for(let E2 of[-20,150])n1.push(new d1.Vector3(H1,E2,O1));q1.envShadow.value=p1.texture,q1.envMapSize.value=A2,q1.envShadowNear.value=Y2;let J2=new d1.OrthographicCamera;J2.layers.set(2);let K2=()=>h2().shadowSize>=2048?Math.min(h2().shadowSize,J.capabilities.maxTextureSize):0,a1=null,N="",L=0,p=!1,B1=[],Y1=200,e=new d1.Matrix4,D1=0,M1=0,E1=250,z1=[],_1=!1,U1=!1,M2=!1,P2=0,A="",x=new d1.Scene,z=new d1.OrthographicCamera(-1,1,1,-1,0,1),T=new d1.ShaderMaterial({uniforms:{source:{value:null},level:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D source;uniform float level;
      const float bayer[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
      void main(){ivec2 at=ivec2(gl_FragCoord.xy);if((bayer[(at.y&3)*4+(at.x&3)]+.5)/16.>level)discard;gl_FragColor=texelFetch(source,at,0);}`});x.add(new d1.Mesh(new d1.PlaneGeometry(2,2),T)),x.children[0].frustumCulled=!1;function i(H1,O1){if(!_1){for(let _2=z1.length-1;_2>=0;_2--)if(z1[_2].into===H1)z1[_2].staging.dispose(),z1.splice(_2,1);O1(H1);return}let E2=z1.find((_2)=>_2.into===H1);if(!E2)E2={into:H1,staging:new d1.WebGLRenderTarget(H1.width,H1.height,{minFilter:d1.NearestFilter,magFilter:d1.NearestFilter,generateMipmaps:!1})},z1.push(E2);E2.elapsed=0,E2.last=void 0,O1(E2.staging)}function G1(){if(!z1.length)return;let H1=performance.now(),O1=J.getRenderTarget(),E2=J.autoClear;J.autoClear=!1;for(let _2=z1.length-1;_2>=0;_2--){let D2=z1[_2];D2.elapsed=(D2.elapsed||0)+(D2.last===void 0?0:Math.min(50,Math.max(0,H1-D2.last))),D2.last=H1;let q2=Math.min(1,D2.elapsed/E1);if(T.uniforms.source.value=D2.staging.texture,T.uniforms.level.value=q2,J.setRenderTarget(D2.into),J.render(x,z),q2>=1)D2.staging.dispose(),z1.splice(_2,1)}if(J.setRenderTarget(O1),J.autoClear=E2,z1.length&&!P2)P2=requestAnimationFrame(()=>{P2=0,X()})}if(location.hash.includes("debug=1"))globalThis.__shadow=()=>({soft:z1.length,near:N,region:K1,texel:q1.envShadowTexel.value,fade:q1.envNearInfo.value.w});let A1=new d1.Vector3,Z1=new d1.Vector3,X1=new d1.Vector3,V1=new d1.Vector3;U8(()=>{let H1=K2();if(a1&&a1.width!==H1)a1.dispose(),a1=null,N="",q1.envNearInfo.value.z=0,q1.envShadowNear.value=Y2,X();let O1=e1();if(O1===p1.width)return;p1.setSize(O1,O1),q1.envMapSize.value=O1,F=!0,X()});let F1=null;function k1(){F1??=F8.then(()=>H8("art/environment/lamps.webp")).then((H1)=>{H1.format=d1.RedFormat,q1.envLampMap.value=H1,X()},(H1)=>{F1=null,console.warn("Lamp map",H1)})}let[g1,h1,N1,H2]=U.bounds;q1.envLampBounds.value.set(g1,h1,N1-g1,H2-h1);let u1=new d1.BufferGeometry;u1.setAttribute("position",new d1.Float32BufferAttribute(U.lamps.flatMap(([H1,O1])=>[H1,D(H1,O1)+5.2,O1]),3));let Z2=new d1.Points(u1,new d1.ShaderMaterial({uniforms:q1,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.5+projectionMatrix[1][1]*220.,2.5,9.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.72,.44),vec3(1.,.94,.79),core),envDark*(1.-.72*smoothstep(350.,1800.,envSpan))*(.70*core+.26*glow));}"}));$.add(Z2);function I2(){l=$0(Z,W,m,$1);let H1=Z+" "+m.toFixed(3)+" "+$1.toFixed(3);if(H1!==u)u=H1,v=E5(Z,m,$1),K("env-transit").textContent="太阳正午 "+B3(v[2])+"　高度 "+$0(Z,v[2],m,$1).apparent.toFixed(1)+"°";let O1=l.apparent,E2=u2(O1,-8,5),_2=1-u2(O1,1,29),D2=H3[H],q2=E??D2.cloud,g2=D2.rain,c2=D2.snow,e2=D2.haze;if(j){let B2=u2(performance.now()-j.start,0,6000);if(q2=d1.MathUtils.lerp(j.from.x,q2,B2),g2=d1.MathUtils.lerp(j.from.y,g2,B2),c2=d1.MathUtils.lerp(j.from.z,c2,B2),e2=d1.MathUtils.lerp(j.from.w,e2,B2),clearTimeout(P),B2<1&&V()&&!document.hidden)P=setTimeout(I2,450);else j=null}if(R&&Number.isFinite(I?.bearing)&&Number.isFinite(I.wind)){let B2=I.bearing*Math.PI/180;q1.envWind.value.set(-Math.sin(B2),Math.cos(B2),I.wind)}else q1.envWind.value.set(0.86,0.51,2.5);let C8=u2(O1,4,35),C=(Date.parse(Z+"T12:00Z")-Date.parse(Z.slice(0,4)+"-01-01T12:00Z"))/86400000+1,f=C>=355||C<=46;q1.envIce.value=Number(f||!R&&H==="heavySnow");let n=o7({alt:O1,cloud:q2,rain:g2,snow:c2,haze:e2,day:C,twilight:E2,daylight:C8});q1.envSun.value.fromArray(l.direction),q1.envBeam.value.fromArray(n.beam),q1.envSky.value.fromArray(n.sky),q1.envGround.value.fromArray(n.ground),q1.envGlow.value.fromArray(n7({alt:O1,cloud:q2,rain:g2,snow:c2,haze:e2}));let t=u2(O1,-6,-1.5)*(1-u2(O1,2,9))*(1-q2*0.82)*(1-e2*0.6);if(q1.envSky.value.x+=0.045*t,q1.envSky.value.y+=0.012*t,q1.envDark.value=1-u2(O1,-6,-0.5),q1.envDark.value>0.01)k1();let x1=1-u2(O1,-9,-2);if(x1>0)for(let[B2,Z8]of[["envSky",[0.6,0.62,0.66]],["envGround",[0.58,0.58,0.6]]])q1[B2].value.set(...q1[B2].value.toArray().map((T8,o2)=>T8*(1-(1-Z8[o2])*x1)));M.update(H,E2,O1,S),K("view").parentElement.classList.toggle("night-ui",S&&O1<-1.5),q1.envWeather.value.set(q2,g2,c2,e2);let w1=(Date.parse(Z+"T12:00Z")-Date.parse(Z.slice(0,4)+"-01-01T12:00Z"))/86400000+1,l1=u2(w1,68,114)*(1-u2(w1,285,325)),T2=u2(w1,64,90)*(1-u2(w1,99,135)),X2=u2(w1,245,295)*(1-u2(w1,306,331));q1.envPhenology.value.set(l1,T2,X2,1-l1),Y.season(l1,w1),r.copy(b).lerp(d,E2).lerp(C1,t*0.53).lerp(J1,q2*0.8*E2);let F2=Math.max(0,1-q2*1.6)*Math.max(0,1-g2*2)*Math.max(0,1-c2*2)*(1-0.5*e2);if(F2>0)t1.copy(b).lerp(f1,u2(O1,-9,-4)).lerp(j1,u2(O1,-4,0.5)).lerp(d,u2(O1,8,22)).lerp(J1,q2*0.8*E2),r.lerp(t1,F2);$.background=S?r:o,q1.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),Z2.visible=S&&q1.envDark.value>0.04,K("env-date-value").textContent=Z,K("env-time-value").textContent=B3(W),K("env-date").value=Z,K("env-time").value=B3(W),K("env-slider").value=W,K("env-weather").value=R?"auto":H;for(let B2 of document.querySelectorAll("#env-weather-chips button"))B2.setAttribute("aria-pressed",String(B2.dataset.value===(R?"auto":H)));K("env-slider").style.setProperty("--progress",W/1439*100+"%"),K("env-live").setAttribute("aria-pressed",String(G)),K("env-sun").textContent="太阳高度 "+l.apparent.toFixed(1)+"°　方位 "+l.azimuth.toFixed(1)+"°",K("env-events").textContent="日出 "+B3(v[0])+"　日落 "+B3(v[1]),K("env-shadow-length").textContent=O1>0?"平地上 10 米立杆影长约 "+(10/Math.tan(O1*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let v2=S?Math.min(1,0.6+0.4*E2):1;if(c!==v2)c=v2,$.traverse((B2)=>{if(B2.material?.isMeshBasicMaterial)B2.material.userData.dayColor??=B2.material.color.clone(),B2.material.color.copy(B2.material.userData.dayColor).multiplyScalar(v2**2)});let z2=[Z,W,Math.round($1*10),Math.round(m*10),l1,S].join("/");F=F||z2!==_,_=z2,X()}function S2(H1=!1){let O1=S&&l.apparent>0;if(H1){if(F||p||U1||z1.length||O1&&Y.version!==L)X();return}q1.envShadowOn.value=O1?1:0;let E2=S&&h2().ambientOcclusion&&i1.length>0&&$2<=1280;q1.envAO.value=E2&&a?N2:0,_1=!1;let _2=!M2||performance.now()-D1>Y1&&!F;if(O1&&Y.version!==L)if(L=Y.version,_1=_2,q1.envNearInfo.value.z>0)N="";else p=!0;if(U1&&!F)U1=!1,_1=_2,F=p=!0;else if(F)U1=!1;if((F||p)&&(O1||E2)){let D2=F;if(F=!1,p=!1,E2&&D2){let q2=_1&&a;v1.render($,i1,1024,q2?i:void 0),a=!0,q1.envAO.value=N2}if(O1)S1(),N=""}if(O1)O2();else q1.envNearInfo.value.z=0;_1=!1,G1()}function G2(H1,O1){let{background:E2,overrideMaterial:_2}=$,D2=J.getRenderTarget();$.background=y1,$.overrideMaterial=y;let q2=Y.group;if(q2)q2.visible=!1;if(J.setRenderTarget(H1),J.render($,O1),q2)q2.visible=!0;$.overrideMaterial=_2;let g2=q1.envShadow.value,c2=q1.envShadowNear.value;q1.envShadow.value=Y2,q1.envShadowNear.value=Y2,Y.renderShadow?.(J,$,O1),q1.envShadow.value=g2,q1.envShadowNear.value=c2,J.setRenderTarget(D2),$.background=E2}function O2(){let H1=K2(),O1=1/0,E2=-1/0,_2=1/0,D2=-1/0;for(let f of B1)A1.copy(f).applyMatrix4(I1.matrixWorldInverse),O1=Math.min(O1,A1.x),E2=Math.max(E2,A1.x),_2=Math.min(_2,A1.y),D2=Math.max(D2,A1.y);let q2=B1.length?Math.max(192,Math.SQRT2**Math.ceil(2*Math.log2(1.8*Math.max(E2-O1,D2-_2)))):1/0,g2=H1>0?q2/H1/q1.envShadowTexel.value:1;if(g2>=0.75){q1.envNearInfo.value.z=0;return}q1.envNearInfo.value.w=u2(Math.log(0.75/g2),0,Math.log(1.875));let c2=q2/8,e2=Math.round((O1+E2)/2/c2)*c2,C8=Math.round((_2+D2)/2/c2)*c2,C=q2+"/"+e2+"/"+C8;if(C!==N||!a1){let f=C===A&&a1;if(!a1)a1=new d1.WebGLRenderTarget(H1,H1,{minFilter:d1.NearestFilter,magFilter:d1.NearestFilter,generateMipmaps:!1});N=A=C,J2.position.copy(I1.position),J2.quaternion.copy(I1.quaternion),J2.updateMatrixWorld(),Object.assign(J2,{left:e2-q2/2,right:e2+q2/2,bottom:C8-q2/2,top:C8+q2/2,near:I1.near,far:I1.far}),J2.updateProjectionMatrix(),q1.envNearMatrix.value.multiplyMatrices(J2.projectionMatrix,J2.matrixWorldInverse),q1.envShadowNear.value=Y2,q1.envNearInfo.value.z=0;let n=_1;_1=_1&&Boolean(f),i(a1,(t)=>G2(t,J2)),_1=n,q1.envShadowNear.value=a1.texture,q1.envNearInfo.value.x=H1}q1.envNearInfo.value.z=1}function S1(){m1.copy(q1.envSun.value),I1.position.copy(b1).addScaledVector(q1.envSun.value,6200),I1.lookAt(b1),I1.updateMatrixWorld();let H1=new d1.Box3().setFromPoints((i1.length?i1:n1).map((D2)=>D2.clone().applyMatrix4(I1.matrixWorldInverse))),O1=Math.max(H1.max.x-H1.min.x,H1.max.y-H1.min.y,1)*1.01/p1.width+4/p1.width,E2=Math.floor((H1.min.x-2)/O1)*O1,_2=Math.floor((H1.min.y-2)/O1)*O1;Object.assign(I1,{left:E2,right:E2+O1*p1.width,bottom:_2,top:_2+O1*p1.height,near:Math.max(0.1,-H1.max.z-5),far:-H1.min.z+5}),I1.updateProjectionMatrix(),q1.envShadowMatrix.value.multiplyMatrices(I1.projectionMatrix,I1.matrixWorldInverse),q1.envShadowTexel.value=(I1.right-I1.left)/p1.width,i(p1,(D2)=>G2(D2,I1))}function p2(){clearTimeout(P),j=null,q++,h=!1,E=null,K("env-report").replaceChildren(),K("weather-details").hidden=!0}function L2(){G=!1,I2(),B()}K("env-date").onchange=(H1)=>{if(I5(H1.target.value))Z=H1.target.value;L2()},K("env-time").onchange=(H1)=>{let O1=_5(H1.target.value);if(O1!==null)W=O1;L2()},K("env-slider").oninput=(H1)=>{W=Number(H1.target.value),L2()},K("env-weather").onchange=(H1)=>{if(p2(),R=H1.target.value==="auto",R)k=0,V8();else H=H1.target.value;I2(),B()},K("env-presets").onchange=(H1)=>{if(H1.target.value)Z=Z.slice(0,4)+"-"+d7[H1.target.value],H1.target.value="",L2()},K("env-live").onclick=()=>{if(G=!G,G)({date:Z,minutes:W}=R3());I2(),B()},K("env-noon").onclick=()=>{W=v[2],L2()},K("env-night").onclick=()=>{W=1260,L2()};function J8(H1=""){let O1=K("env-report");if(!I){O1.textContent=H1;return}H=I.key,E=I.cloud,K("weather-readings").replaceChildren(...I.measurements.flatMap(([D2,q2,g2])=>{let c2=document.createElement("dt"),e2=document.createElement("dd");return c2.textContent=D2,e2.textContent=q2+g2,[c2,e2]})),K("weather-details").hidden=!1;let _2=document.createElement("a");_2.href="https://open-meteo.com/en/docs",_2.target="_blank",_2.rel="noreferrer",_2.textContent="Open-Meteo",O1.replaceChildren(_2," · 校园网格 "+I.time.replace("T"," ")+" · "+I.label+" · "+I.temperature+" °C"+(H1?" · "+H1:""))}async function V8(){if(!R||!V()||document.hidden||h||Date.now()<k)return;h=!0;let H1=++q;J8(I?"更新中":"正在读取校园网格天气…");try{let O1=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),E2=await fetch("https://api.open-meteo.com/v1/forecast?"+O1,{signal:AbortSignal.timeout(9000)});if(!E2.ok)throw Error("weather");let{current:_2}=await E2.json();if(H1!==q)return;let D2=J0(_2);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(D2.key!==H||Math.abs(D2.cloud-(E??H3[H].cloud))>0.03))j={from:q1.envWeather.value.clone(),start:performance.now()};I=D2;try{localStorage.setItem(g,JSON.stringify(_2))}catch{}k=Date.now()+900000,J8(),I2()}catch{if(H1!==q)return;k=Date.now()+120000,J8(I?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(H1===q)h=!1}}K("env-grid").onclick=()=>{p2(),R=!0,k=0,V8(),I2(),B()};let j2=K("env-button"),w2=K("env-panel");function i2(H1){v3(w2,j2,H1)}j2.onclick=()=>i2(j2.getAttribute("aria-expanded")!=="true"),j2.addEventListener("keydown",(H1)=>{if(H1.key==="Escape")i2(!1)}),K("view").parentElement.addEventListener("pointerdown",(H1)=>{if(!w2.hidden&&!w2.contains(H1.target)&&!j2.contains(H1.target)&&!(g3()&&H1.target.closest("#orbit-canvas,#pins"))&&!H1.target.closest(".zoom,.orientation"))i2(!1)}),w2.addEventListener("keydown",(H1)=>{if(H1.key==="Escape")i2(!1),j2.focus()});let L8=()=>{if(!V()||document.hidden)return;if(V8(),!G)return;let H1=R3();if(H1.date!==Z||H1.minutes!==W)({date:Z,minutes:W}=H1),I2()};return setInterval(L8,1e4),document.addEventListener("visibilitychange",L8),I2(),{renderShadow:S2,suspend(){M.suspend(),clearTimeout(P),j=null},resume(){M.resume()},invalidate(){F=!0,c=-1,I2()},recast(){U1=!0,c=-1,I2()},motion(H1){M2=H1},focus(H1,O1){if(!e.equals(O1.matrixWorld)||O1.zoom!==M1)e.copy(O1.matrixWorld),M1=O1.zoom,D1=performance.now();if(Q2.dataset.tone==="sky"&&l.apparent<16&&l.apparent>-9){let t=Math.atan2(O1.position.x-H1.x,O1.position.z-H1.z),x1=Math.cos(t)*q1.envSun.value.x-Math.sin(t)*q1.envSun.value.z,w1=Math.round(50+x1*64);if(w1!==W1)W1=w1,Q2.style.setProperty("--sun-side",w1+"%")}let E2=(O1.right-O1.left)/O1.zoom,_2=(O1.top-O1.bottom)/O1.zoom;if(q1.envSpan.value=_2,B1.length=0,O1.matrixWorld.extractBasis(Z1,X1,V1),V1.negate(),V1.y<-0.05)for(let t of[O1.left,O1.right])for(let x1 of[O1.top,O1.bottom])for(let w1 of[-4,30]){let l1=A1.copy(O1.position).addScaledVector(Z1,t/O1.zoom).addScaledVector(X1,x1/O1.zoom);B1.push(l1.clone().addScaledVector(V1,(H1.y+w1-l1.y)/V1.y))}let D2=1/Math.max(0.33,(O1.position.y-H1.y)/O1.position.distanceTo(H1)),q2=Math.max(E2,_2*D2)+Math.min(1100,150/Math.max(0.07,q1.envSun.value.y)),g2=[320,640,1280,2560].find((t)=>t>=q2),c2=Math.min(1,Math.max(0,Math.log(q2/400)/Math.log(3.2)));N2=1-c2*c2*(3-2*c2);let e2=g2?Math.round(H1.x/(g2*0.75))*g2*0.75:0,C8=g2?Math.round(H1.z/(g2*0.75))*g2*0.75:0,C=[g2,e2,C8].join("/");if(C!==K1){if(K1=C,F=!0,a=!1,i1.length=0,$2=g2||0,g2)for(let t of[-g2,g2])for(let x1 of[-g2,g2])for(let w1 of[-20,150])i1.push(new d1.Vector3(e2+t,w1,C8+x1))}q1.envFocus.value.copy(H1),q1.envEye.value.copy(l7.subVectors(H1,O1.position).normalize());let f=39.992-H1.z/111034.48,n=116.304+H1.x/85403.82;if(Math.max(Math.abs(f-m),Math.abs(n-$1))>=0.0001)m=f,$1=n,I2(),clearTimeout(T1),T1=setTimeout(()=>{if(S&&l.apparent>0&&m1.angleTo(q1.envSun.value)>0.0004)F=!0,X()},180)},physical(H1){S=H1,q1.envPhysical.value=Number(H1),F=!0,I2()},write(H1){if(!G)H1.set("date",Z),H1.set("time",B3(W));if(!R)H1.set("weather",H);if(!R&&E!==null)H1.set("cloud",E)},restore(H1){let O1=R;p2();let E2=Number(H1.get("cloud"));if(H1.has("cloud")&&Number.isFinite(E2)&&E2>=0&&E2<=1)E=E2;let _2=_5(H1.get("time")),D2=I5(H1.get("date"))?H1.get("date"):null;if(G=_2===null&&!D2,{date:Z,minutes:W}=R3(),D2)Z=D2;if(_2!==null)W=_2;if(R=!Object.hasOwn(H3,H1.get("weather")),H=R?I?.key||"clear":H1.get("weather"),R){if(E=I?.cloud??null,!O1)k=0;J8(I?"":Date.now()<k?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),V8()}I2()}}}import*as U2 from"three";function F5($,J){let Y=new Int16Array(J);if(Y.length!==$.cols*$.rows)throw Error("Terrain dimensions");for(let V=1;V<$.cols;V++)Y[V]+=Y[V-1];for(let V=1,M=$.cols;V<$.rows;V++)for(let O=0;O<$.cols;O++,M++)Y[M]+=Y[M-$.cols]+(O?Y[M-1]-Y[M-$.cols-1]:0);let[U,D]=$.bounds,X=$.step,B=(V,M,O)=>Math.max(M,Math.min(O,V));function K(V,M){let O=B((V-U)/X,0,$.cols-1.00001),Z=B((M-D)/X,0,$.rows-1.00001),W=Math.floor(O),H=Math.floor(Z),G=H*$.cols+W,S=O-W,F=Z-H;if(S+F<=1)return(Y[G]+(Y[G+1]-Y[G])*S+(Y[G+$.cols]-Y[G])*F)/100;let j=G+$.cols+1;return(Y[j]+(Y[j-1]-Y[j])*(1-S)+(Y[j-$.cols]-Y[j])*(1-F))/100}return{h:Y,height:K}}import*as Z0 from"three";var P5=new Map;function x3($){let J=P5.get($);if(!J||J.retryAt&&Date.now()>=J.retryAt)J={retryAt:0},J.promise=H8("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((Y)=>{return Y.anisotropy=8,Y}).catch((Y)=>{throw J.retryAt=Date.now()+30000,Y}),P5.set($,J);return J.promise}var X0={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function L5(){q1.envTier.value=h2().surfaceDetail?I3.indexOf(Y8.tier):0}L5();U8(L5);function C5($=h2()){let J=$.textureSize>=1024;return{albedo:J?"materials-1k":"materials-preview",normal:J?"materials-normal-1k":null}}var i7=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],s7=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],T5={materialInfo:{value:i7.map(($)=>new Z0.Vector4(...$))},materialMean:{value:s7.map(($)=>new Z0.Vector4(...$))}},R5=`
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
`;import*as V2 from"three";async function Y0($="art/3d/"){let J=(y,v1)=>y2($+y,{read:v1,fetcher:D8}),Y=new V2.TextureLoader,U=["geography","sinolc"].map((y)=>U3($+y+"-first.webp")||$+y+".webp"),D=(y)=>z8((v1)=>H8(y,v1?{cache:"reload"}:void 0)),X=$==="art/tsinghua/",[B,K,V,M,O,Z,W,H]=await Promise.all([J("geography.json","json"),y2(t3($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:D8}),...U.map(D),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((y)=>D($+y)),X?D($+"ground-extent.png"):null]),G=new V2.DataTexture(new Uint8Array([0,0,0,255]),1,1);if(G.needsUpdate=!0,H)H.format=V2.RedFormat,H.flipY=!1,H.generateMipmaps=!1,H.minFilter=V2.LinearFilter,H.magFilter=V2.LinearFilter,H.needsUpdate=!0;let S=()=>{},F=new Set;function j(y,v1,y1=!1){if(F.has(y))return;F.add(y),Y.load($+v1,(b1)=>{if(b1.flipY=!1,b1.generateMipmaps=!1,b1.minFilter=V2.NearestFilter,b1.magFilter=V2.NearestFilter,y1)b1.format=V2.RedFormat;b1.needsUpdate=!0,_[y].value=b1,S()},void 0,()=>F.delete(y))}let{h:P,height:E}=F5(B,K),[q,R,k,I]=B.bounds,h=B.step,g=new Float32Array(P.length*3);for(let y=0;y<B.rows;y++)for(let v1=0;v1<B.cols;v1++){let y1=y*B.cols+v1;g[3*y1]=q+h*v1,g[3*y1+1]=P[y1]/100,g[3*y1+2]=R+h*y}let m=new V2.BufferAttribute(g,3),$1=new Int16Array(P.length*3);for(let y=0;y<B.rows;y++)for(let v1=0;v1<B.cols;v1++){let y1=y*B.cols+v1,b1=v1>0?y1-1:y1,Y2=v1<B.cols-1?y1+1:y1,Q2=y>0?y1-B.cols:y1,W1=y<B.rows-1?y1+B.cols:y1,n1=(P[b1]-P[Y2])/(100*h*(Y2-b1||1)),i1=(P[Q2]-P[W1])/(100*h*((W1-Q2)/B.cols||1)),$2=Math.hypot(n1,1,i1);$1[3*y1]=Math.round(n1/$2*32767),$1[3*y1+1]=Math.round(32767/$2),$1[3*y1+2]=Math.round(i1/$2*32767)}let u=new V2.BufferAttribute($1,3,!0);for(let y of[M,O,Z,W])y.format=V2.RedFormat;for(let y of[V,M,O,Z,W])y.flipY=!1,y.generateMipmaps=!1,y.minFilter=V2.NearestFilter,y.magFilter=V2.NearestFilter,y.needsUpdate=!0;if(U.some((y)=>y.includes("-first.webp")))K3.then(()=>Promise.all(["geography","sinolc"].map((y)=>D($+y+".webp")))).then(([y,v1])=>{v1.format=V2.RedFormat;for(let y1 of[y,v1])y1.flipY=!1,y1.generateMipmaps=!1,y1.minFilter=V2.NearestFilter,y1.magFilter=V2.NearestFilter,y1.needsUpdate=!0;_.cover.value.dispose(),_.sino.value.dispose(),_.cover.value=y,_.sino.value=v1,S()},(y)=>console.warn("Full class rasters",$,y));let v=!1,l=!1,_={...q1,lawnField:{value:G},lawnReady:{value:0},sportCover:{value:W},sportGrain:{value:G},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:G},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new V2.Vector3(1,1,1))},sceneClass:{value:Z},sino:{value:M},evidence:{value:O},compareWater:{value:!1},satellite:{value:G},baseline:{value:0},outlines:{value:!0},cover:{value:V},chm:{value:G},bounds:{value:new V2.Vector4(q,R,k-q,I-R)},base:{value:B.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1},groundExtent:{value:H||G}},c=$==="art/tsinghua/"?{REGIONAL:1}:{},r=new V2.ShaderMaterial({uniforms:_,defines:c,vertexShader:`
    uniform vec4 bounds;varying vec3 ground,smoothNormal;varying vec2 mapUV;
    void main(){ground=position;smoothNormal=normal;mapUV=(position.xz-bounds.xy)/bounds.zw;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    ${$8}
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
        float built=smoothstep(-10.,0.,(texture2D(groundExtent,mapUV).r*255.-128.)*.25);
        survey=max(survey,built);detail=max(detail,built);
        #endif
        vec3 ink=mix(cityInk(city,ground,roads),campusInk(city,roads),survey);
        tint=mix(ink,tint,detail);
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
    }`}),b=new V2.Group,o=72,d=[],J1=new Uint32Array((B.cols-1)*(B.rows-1)*6),C1=0,j1=new V2.BufferAttribute(J1,1);for(let y=0;y<B.rows-1;y+=o)for(let v1=0;v1<B.cols-1;v1+=o){let y1=Math.min(v1+o,B.cols-1),b1=Math.min(y+o,B.rows-1),Y2=C1,Q2=1/0,W1=-1/0;for(let $2=y;$2<=b1;$2++)for(let N2=v1;N2<=y1;N2++){let a=$2*B.cols+N2;if(Q2=Math.min(Q2,P[a]),W1=Math.max(W1,P[a]),$2===b1||N2===y1)continue;J1[C1++]=a,J1[C1++]=a+B.cols,J1[C1++]=a+1,J1[C1++]=a+B.cols,J1[C1++]=a+B.cols+1,J1[C1++]=a+1}let n1=new V2.BufferGeometry;n1.setAttribute("position",m),n1.setAttribute("normal",u),n1.setIndex(j1),n1.setDrawRange(Y2,C1-Y2),n1.boundingBox=new V2.Box3(new V2.Vector3(q+v1*h,Q2/100,R+y*h),new V2.Vector3(q+y1*h,W1/100,R+b1*h)),n1.boundingSphere=n1.boundingBox.getBoundingSphere(new V2.Sphere);let i1=new V2.Mesh(n1,r);d.push(i1),b.add(i1)}let f1=new V2.ShaderMaterial({uniforms:_,defines:{...c,SOLID:1},vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),t1=[];for(let y=0;y<B.rows-1;y+=o)for(let v1=0;v1<B.cols-1;v1+=o)t1.push([v1,y,Math.min(v1+o,B.cols-1),Math.min(y+o,B.rows-1)]);F8.then(()=>r7(V.image)).then((y)=>{if(!y)return;let v1=t1.map(([b1,Y2,Q2,W1])=>{let n1=Math.max(0,Math.floor(b1/(B.cols-1)*y.width)-1),i1=Math.min(y.width-1,Math.ceil(Q2/(B.cols-1)*y.width)+1),$2=Math.max(0,Math.floor(Y2/(B.rows-1)*y.height)-1),N2=Math.min(y.height-1,Math.ceil(W1/(B.rows-1)*y.height)+1);for(let a=$2>>4;a<=N2>>4;a++)for(let K1=n1>>4;K1<=i1>>4;K1++)if(!y.full[a*y.cols+K1])return!1;return!0});if(!v1.some(Boolean))return;let y1=new V2.Mesh(new V2.BufferGeometry,f1);y1.geometry.setAttribute("position",new V2.Float32BufferAttribute(new Float32Array(9),3)),y1.geometry.setAttribute("normal",new V2.Float32BufferAttribute(new Float32Array(9),3)),y1.frustumCulled=!1,i8(y1,()=>{y1.geometry.dispose(),d.forEach((b1,Y2)=>{if(v1[Y2])b1.material=f1}),S()})}).catch((y)=>console.warn("Ground coverage",y));let e1=new V2.BufferGeometry;e1.setAttribute("position",m),e1.setAttribute("normal",u),e1.setIndex(j1),e1.boundingBox=d.reduce((y,v1)=>y.union(v1.geometry.boundingBox),new V2.Box3),e1.boundingSphere=e1.boundingBox.getBoundingSphere(new V2.Sphere);let A2=new V2.Mesh(e1,r);A2.visible=!1,b.add(A2);let p1=new Map;function I1(y){if(p1.has(y))return p1.get(y);let v1=Math.ceil((B.cols-1)/y),y1=Math.ceil((B.rows-1)/y),b1=new Uint32Array(v1*y1*6),Y2=0;for(let W1=0;W1<B.rows-1;W1+=y)for(let n1=0;n1<B.cols-1;n1+=y){let i1=Math.min(n1+y,B.cols-1),$2=Math.min(W1+y,B.rows-1),N2=W1*B.cols+n1,a=W1*B.cols+i1,K1=$2*B.cols+n1,T1=$2*B.cols+i1;b1[Y2++]=N2,b1[Y2++]=K1,b1[Y2++]=a,b1[Y2++]=K1,b1[Y2++]=T1,b1[Y2++]=a}let Q2=new V2.BufferAttribute(b1.subarray(0,Y2),1);return p1.set(y,Q2),Q2}return{mesh:b,height:E,info:B,thematic:_,merge(y,v1=1){let y1=v1===!0?2:v1||1,b1=y1>1?I1(y1):j1;if(e1.index!==b1)e1.setIndex(b1);if(A2.visible===y)return;A2.visible=y;for(let Y2 of d)Y2.visible=!y},detail(y,v1,y1){if(y<0.6&&!l)l=!0,z8(()=>H8($+"lawn-field.webp",{priority:"low"})).then((b1)=>{b1.format=V2.RedFormat,b1.generateMipmaps=!1,b1.minFilter=V2.LinearFilter,b1.magFilter=V2.LinearFilter,b1.needsUpdate=!0,_.lawnField.value=b1,_.lawnReady.value=1,S()}).catch(()=>{l=!1});if(y>=0.16||_.sportReady.value||v)return;if(!B.sportsBounds?.some(([b1,Y2,Q2,W1])=>v1.x+y1>=b1&&v1.x-y1<=Q2&&v1.z+y1>=Y2&&v1.z-y1<=W1))return;v=!0,x3("athletics-grain").then((b1)=>{_.sportGrain.value=b1,_.sportReady.value=1,S()}).catch(()=>{}).finally(()=>{v=!1})},onChange(y){S=y},set(y,v1){if(y==="baseline"&&v1===1)j("satellite","sentinel-rgb.webp");if(y==="canopyHeights"&&v1)j("chm","canopy.png",!0);if((y==="contours"||y==="districtView")&&v1)j("districtTex","districts.png");_[y].value=v1}}}async function r7($){let J=$?.width,Y=$?.height;if(!J||!Y||typeof OffscreenCanvas!=="function")return null;let U=Math.ceil(J/16),D=Math.ceil(Y/16),X=new Uint8Array(U*D).fill(1),B=128,K=new OffscreenCanvas(J,B),V=K.getContext("2d",{willReadFrequently:!0});if(!V)return null;for(let M=0;M<Y;M+=B){let O=Math.min(B,Y-M);V.clearRect(0,0,J,B),V.drawImage($,0,M,J,O,0,0,J,O);let Z=V.getImageData(0,0,J,O).data;for(let W=0;W<O;W++){let H=(M+W>>4)*U,G=W*J*4;for(let S=0;S<J;S++)if(Z[G+S*4+3]<1)X[H+(S>>4)]=0}await new Promise((W)=>setTimeout(W,0))}return{width:J,height:Y,cols:U,full:X}}import*as C2 from"three";function q5($,J){let{band:Y,stroke:U,crossing:D,polygon:X,guideArrow:B}=J;for(let K of $){let F=function(P,E,q){if(!S.has(P))S.set(P,{type:E,points:[]});S.get(P).points.push(q)},j=function(P=new Set){for(let[E,q]of S)if(!P.has(E)){if(q.points.length>=2)U(q.type,q.points);S.delete(E)}},V=K.sections,M=K.axis==="x",O=K.name==="成府路",Z=(P,E)=>M?[P,E]:[E,P],W=(P)=>K.openings.some(([E,q])=>P>=E&&P<=q),H=(P,E,q)=>{let[R,k,I,h,g]=P;return Z(R,E<0?k+(I-k)*q:h+(g-h)*q)};for(let P of K.links){let E=P.kind==="footway",q=P.kind==="cycleway";J.link(P.points,E?2.2:q?3.3:P.kind==="service"?4.2:6,E?"#b9b2a2":q?"#93958d":"#777a76",E?2:1)}let G=(P,E)=>K.shoulderOpenings[P].some(([q,R])=>E>=q&&E<=R),S=new Map;for(let P=0;P<V.length;P++){let g=function(m,$1,u){h.add(m),F(m,$1,u)},[E,q,R,k,I]=V[P];if(P){let[m,$1,u,v,l]=V[P-1],_=(E+m)/2,c=(r,b,o,d,J1,C1,j1)=>Y(Z(m,r),Z(m,b),Z(E,o),Z(E,d),J1,C1,j1);c($1,l,I,q,"#757775",0.09,1);{if(!W(_)&&(v-u>0.45||k-R>0.45)){if(c(u,v,k,R,O?"#b5b2a5":"#7b9055",0.115,O?2:5),!O&&v-u>1.2&&k-R>1.2)c(u,u+0.2,R+0.2,R,"#b7b2a3",0.125,0),c(v-0.2,v,k,k-0.2,"#b7b2a3",0.125,0)}if(!M&&!G(1,_)){let r=(b)=>b<135?1.15+0.8*Math.max(0,(b+460)/595):2.1;c(l,l+r(m),I+r(E),I,"#b8ad9c",0.074,2)}else if(O)for(let r of[-1,1]){if(G(r<0?0:1,_))continue;let b=r<0?$1:l,o=r<0?q:I;c(b,b+r*1.5,o+r*1.5,o,"#a4a58a",0.092,1),c(b+r*1.5,b+r*4.7,o+r*4.7,o+r*1.5,"#999a93",0.087,1)}}}if(W(E)){j();continue}let h=new Set;if(k-R<0.45)g("center","opposing",Z(E,(k+R)/2));for(let m of[-1,1]){let $1=m<0?q:I;if(!G(m<0?0:1,E))g("edge"+m,"edge",Z(E,$1-m*0.28));if(K.dividedRuns.some(([v,l,_])=>v===m&&E>=l&&E<=_)){let v=K.dividedLanes;for(let l=1;l<v;l++)g(m+"lane"+l,"lane",H(V[P],m,l/v))}else if(M)g("cycle"+m,"edge",Z(E,$1-m*2.65));if(P%22===12){let v=(M?1:-1)*m;B(H(V[P],m,0.5),M?[v,0]:[0,v])}}j(h)}j();for(let P of K.crossingStations){let E=V.findIndex((g)=>g[0]>=P);if(E<=0)continue;let q=V[E-1],R=V[E],k=(P-q[0])/(R[0]-q[0]),I=(g)=>q[g]+k*(R[g]-q[g]),h=I(3)-I(2)>1?[[I(1),I(2)],[I(3),I(4)]]:[[I(1),I(4)]];for(let[g,m]of h)D([Z(P,g+0.25),Z(P,m-0.25)],4);for(let g of[-1,1]){let m=(M?1:-1)*g,$1=P-m*4.1,u=g<0?I(1):I(3),v=g<0?I(2):I(4);U("stop",[Z($1,u+0.25),Z($1,v-0.25)])}}if(!M){let P=V.find((I)=>I[0]>=144),E=V.find((I)=>I[0]>=168),q=(P[2]+P[3])/2,R=(E[2]+E[3])/2,k=(I)=>Z(P[0]+(E[0]-P[0])*I,q+(R-q)*I);for(let I=1;I<11;I++){let h=I/11,[g,m]=k(h),$1=h*1.75;X([[g-$1,m+0.85],[g+$1,m-0.85],[g+$1,m-0.55],[g-$1,m+1.15]],"#e2decd",0.158)}}}}function S5($,J){let{stroke:Y,polygon:U,profile:D,atDistance:X,flat:B,quad:K,beam:V}=J;for(let M of $.edges)Y("seam",M);for(let M of $.observedEdges)Y("curbJoint",M);for(let M of $.parking)U(M.ring,"#96948b",0.074);for(let M of $.bikes)U(M.ring,"#b2aa9b",0.074);for(let M of $.parking)for(let O of M.rows)Y("parking",O);for(let M of $.bikes)for(let[O,Z]of M.rows){let W=B(...O,0.73),H=B(...Z,0.73);V(B(...O,0.07),W,0.052,"#827e72"),V(W,H,0.052,"#a29e92"),V(H,B(...Z,0.07),0.052,"#827e72")}for(let M of $.stairs){let O=D(M.points,1.25),Z=O.at(-1).d,W=M.count||Math.max(2,Math.round(Z/0.43)),H=(F,j)=>[-1,1].map((P)=>B(F.x+P*F.nx*M.width/2,F.z+P*F.nz*M.width/2,j)),G=H(O[0],0.085),S;for(let F=1;F<=W;F++){let j=H(X(O,F*Z/W),0.085),P=Math.max(...[...G,...j].map((q)=>q[1])),E=([q,,R],k)=>[q,k,R];if(K(E(G[0],P),E(G[1],P),E(j[1],P),E(j[0],P),F%2?"#b1aa97":"#b9b19e"),S!==void 0)K(E(G[0],S),E(G[1],S),E(G[1],P),E(G[0],P),"#948d7c");S=P,G=j}}for(let M of $.fixtures){let[O,Z]=M.p;if(M.type==="bollard"){V(B(O,Z,0.04),B(O,Z,0.85),0.18,"#787971");continue}let[W,H]=M.dir,G=(S,F,j)=>B(O+S*W-F*H,Z+S*H+F*W,j);if(V(G(-3.4,0,0),G(-3.4,0,2.9),0.12,"#6f777a"),K(G(-3.4,-0.05,1.7),G(-3.4,0.55,1.7),G(-3.4,0.55,2.85),G(-3.4,-0.05,2.85),"#c9cfd2"),V(G(-3.4,0.25,2.86),G(-3.4,0.25,2.98),0.62,"#3f6f9a"),M.shelter){for(let E of[-2.8,0,2.8])V(G(E,0.95,0),G(E,0.95,2.55),0.1,"#737a7d"),V(G(E,-0.19999999999999998,0),G(E,-0.19999999999999998,2.55),0.08,"#737a7d");let P=(E,q,R)=>G(E,q,R);K(P(-3.1,-0.6,2.75),P(3.1,-0.6,2.75),P(3.1,1.2,2.75),P(-3.1,1.2,2.75),"#c8cbca"),K(P(-3.1,-0.6,2.55),P(3.1,-0.6,2.55),P(3.1,1.2,2.55),P(-3.1,1.2,2.55),"#8e9394");for(let[E,q,R,k]of[[-3.1,-0.6,3.1,-0.6],[-3.1,1.2,3.1,1.2],[-3.1,-0.6,-3.1,1.2],[3.1,-0.6,3.1,1.2]])K(P(E,q,2.55),P(R,k,2.55),P(R,k,2.75),P(E,q,2.75),"#aeb2b2");K(G(-2.8,0.95,0.25),G(2.8,0.95,0.25),G(2.8,0.95,2.2),G(-2.8,0.95,2.2),"#93a3a6");for(let E of[0.83,1.0699999999999998])K(G(2.15,E,0.1),G(2.8,E,0.1),G(2.8,E,2.1),G(2.15,E,2.1),"#d9dcd4");K(G(2.15,0.83,2.1),G(2.8,0.83,2.1),G(2.8,1.0699999999999998,2.1),G(2.15,1.0699999999999998,2.1),"#9ea3a3")}if(M.bench||M.shelter)V(G(-1.6,0.55,0.46),G(1.6,0.55,0.46),0.38,"#8a8f90")}}var f3={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function j5($,J,Y=f3.crosswalk.depth,U){let{bar:D,gap:X}=f3.crosswalk,B=$.at(-1).d,K=Math.floor((B+X)/(D+X)),V=(B-(K-1)*(D+X))/2,M=[];for(let O=0;O<K;O++){let Z=J($,V+O*(D+X)),[W,H]=U||[Z.nx,Z.nz],G=Y/(2*Math.hypot(W,H));M.push([[-1,1].map((S)=>[Z.x+S*W*G,Z.z+S*H*G]),D])}return M}var a7={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function Q0({center:$,direction:J,length:Y,movement:U}){let D=Math.hypot(...J),X=J[0]/D,B=J[1]/D;return a7[U].map(([K,V])=>[$[0]+Y*(V*X+K*B),$[1]+Y*(V*B-K*X)])}var J3="#eee9d9",z5="#c7c6b6",K0=new Map;function I8($){if(!K0.has($))K0.set($,[1,3,5].map((J)=>parseInt($.slice(J,J+2),16)/255));return K0.get($)}var k5="#6b6d6a",t7="#999791";async function w5(){let $=U3("art/environment/city-first.webp"),[J,Y,U,D]=await Promise.all([y2("art/3d/surfaces.json",{fetcher:D8}),y2("data/zhongguancun-avenue.json",{fetcher:D8}),z8((K)=>H8($||"art/environment/city-preview.webp?v=16200",K?{cache:"reload"}:void 0)),z8((K)=>H8("art/environment/city-land.webp?v=1",K?{cache:"reload"}:void 0))]);U.anisotropy=4,q1.envCityMap.value=U,U.userData.standIn=Boolean($),q1.envLandMap.value=D;let X=(K)=>y2(K,{read:"blob"}).then((V)=>new Response(V.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),B=F8.then(()=>Promise.all([X("art/3d/paving.bin.gz"),X("art/3d/bridge-decks.bin.gz"),y2("art/3d/footbridges.json")])).then(([K,V,M])=>({packed:K,deckBuffer:V,footbridges:M}));return{data:J,avenue:Y,context:U,heavy:B}}function g5($,J,Y,U,{data:D,avenue:X,context:B,heavy:K},V){let M=B,{height:O}=J,Z=new C2.Group,W=new C2.Group,H=new C2.Group,G=new Map;$.add(Z,W),H.visible=!1,Z.add(H);let[S,F,j,P]=a8,E=new C2.PlaneGeometry(j-S,P-F,180,150);E.rotateX(-Math.PI/2),E.translate((j+S)/2,0,(F+P)/2);let q=E.attributes.position;for(let _=0;_<q.count;_++)q.setY(_,U(q.getX(_),q.getZ(_))-0.7);let R=new C2.ShaderMaterial({uniforms:J.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}",fragmentShader:`${$8}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`}),k=new C2.Mesh(E,R);k.renderOrder=Y5,$.add(k);let I=!1,h=0;if(M.userData.standIn)K3.then(()=>z8(()=>H8("art/environment/city-preview.webp?v=16200"))).then((_)=>{if(_.anisotropy=4,q1.envCityMap.value===M)q1.envCityMap.value=_,Y();M.dispose(),M=_},(_)=>console.warn("City map",_));function g(_){let c=h2().textureSize>=1024?6:3;if(I||_>c||Date.now()<h)return;I=!0,G3.then(()=>H8("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((r)=>{r.anisotropy=4,q1.envCityMap.value=r,M.dispose(),Y()},()=>{I=!1,h=Date.now()+30000})}let m=[],$1=!1,v={data:D,roads:Z,sports:W,outer:k,guide:H,detail:g,setWide:(_)=>{$1=_;for(let c of m)c.setWide(_)}};Promise.all([K,x8()]).then(([_])=>l(_)).catch((_)=>console.error("Campus surfaces",_));function l({packed:_,deckBuffer:c,footbridges:r}){function b(A,x,z,T,i,G1=0,A1=null){let Z1=A.id+":"+Math.floor(x[0]/175)+","+Math.floor(x[2]/175),X1=G.get(Z1);if(!X1)X1={group:A,p:[],c:[],k:[],a:[]},G.set(Z1,X1);if(X1.p.push(...x,...z,...T),X1.c.push(...i,...i,...i),X1.k.push(G1,G1,G1),A===W)X1.a.push(...A1?A1.flat():[0,0,0,0,0,0,0,0,0])}function o(A,x,z){return[A,O(A,x)+z,x]}function d(A,x,z,T,i,G1,A1=0,Z1=null){b(A,x,z,T,G1,A1,Z1&&[Z1[0],Z1[1],Z1[2]]),b(A,x,T,i,G1,A1,Z1&&[Z1[0],Z1[2],Z1[3]])}let J1={groundExtent:V?.groundExtent??{value:null},extentBounds:V?.bounds??{value:new C2.Vector4(0,0,1,1)}},C1=2,j1={value:0},f1=new C2.Vector2,t1=(A)=>new C2.ShaderMaterial({side:C2.DoubleSide,uniforms:{...J.thematic,...J1,...A?{linePixel:j1}:{}},defines:{...V?.groundExtent?{GROUND_EXTENT:1}:{},...A?{LINES:1}:{}},...A?{transparent:!0,depthWrite:!1,blending:C2.CustomBlending,blendEquation:C2.AddEquation,blendSrc:C2.SrcAlphaFactor,blendDst:C2.OneMinusSrcAlphaFactor,blendSrcAlpha:C2.ZeroFactor,blendDstAlpha:C2.OneFactor}:{},vertexShader:`
    attribute vec3 tint;attribute float surface;varying vec3 ink,p;varying float k;
    #ifdef LINES
    attribute vec3 across;uniform float linePixel;varying float cover;
    #endif
    void main(){
      p=position;ink=tint;k=surface;
      #ifdef LINES
      // Half width in metres against the half width LINE_PX pixels need here (linePixel: metres
      // per pixel of the orthographic view, 0 when unknown).
      float hw=length(across),need=.5*${C1.toFixed(2)}*linePixel;cover=1.;
      if(hw>0. && hw<need){p+=across*(need/hw-1.);cover=hw/need;}
      #endif
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`
    ${$8}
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
      // Same ramp as the terrain's own edge (orbit-geography.js, built): the last 10 m outside.
      vec2 extentUV=(p.xz-extentBounds.xy)/extentBounds.zw;
      inCampus=min(inCampus,smoothstep(-10.,0.,(texture2D(groundExtent,extentUV).r*255.-128.)*.25));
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
    }`}),e1=t1(!1),A2=t1(!0);function p1(A,x,z){if(!z.isOrthographicCamera){j1.value=0;return}let T=A.getRenderTarget(),i=T?T.height:A.getDrawingBufferSize(f1).y;j1.value=(z.top-z.bottom)/z.zoom/Math.max(1,i)}function I1(A,x=2.4){let z=[],T=0;for(let i=1;i<A.length;i++){let[G1,A1]=A[i-1],[Z1,X1]=A[i],V1=Z1-G1,F1=X1-A1,k1=Math.hypot(V1,F1);if(k1<0.003)continue;let g1=Math.ceil(k1/x);for(let h1=0;h1<g1;h1++)z.push([G1+V1*h1/g1,A1+F1*h1/g1,T+k1*h1/g1]);T+=k1}if(T)z.push([...A.at(-1),T]);return z.map(([i,G1,A1],Z1)=>{let X1=z[Math.max(0,Z1-1)],V1=z[Math.min(z.length-1,Z1+1)],F1=V1[0]-X1[0],k1=V1[1]-X1[1],g1=Math.hypot(F1,k1)||1;return{x:i,z:G1,d:A1,nx:-k1/g1,nz:F1/g1}})}function y(A,x,z){let T=A.x+x*A.nx,i=A.z+x*A.nz;return[T,z===null?O(T,i):z,i]}function v1(A,x,z){let T={};for(let i of["x","z","nx","nz","d"])T[i]=A[i]+(x[i]-A[i])*z;return T}function y1(A,x,z,T,i,G1,A1=0,Z1=null){let X1=I8(i);for(let V1=1;V1<x.length;V1++){let F1=x[V1-1],k1=x[V1];if(k1.d<=F1.d)continue;for(let g1=F1.d;g1<k1.d-0.00001;){let h1=Z1?Z1[0]+Z1[1]:1,N1=g1-Math.floor((g1+0.0000001)/h1)*h1,H2=!Z1||N1<Z1[0]-0.0000001,u1=Z1?Math.min(k1.d,g1-N1+(H2?Z1[0]:h1)):k1.d;if(H2){let Z2=v1(F1,k1,(g1-F1.d)/(k1.d-F1.d)),I2=v1(F1,k1,(u1-F1.d)/(k1.d-F1.d)),S2=[[Z2,-1],[Z2,1],[I2,1],[I2,-1]],G2=S2.map(([O2,S1])=>{let p2=y(O2,z+S1*T/2,null);return p2[1]+=G1,p2});d(A,...G2,X1,A1,A===W?S2.map(([O2,S1])=>[O2.nx*S1*T/2,0,O2.nz*S1*T/2]):null)}g1=u1}}}function b1(A,x,z,T,i){let G1=new C2.Vector3(...x),A1=new C2.Vector3(...z),Z1=A1.clone().sub(G1).normalize(),X1=new C2.Vector3().crossVectors(Z1,Math.abs(Z1.y)>0.9?new C2.Vector3(1,0,0):new C2.Vector3(0,1,0)).normalize().multiplyScalar(T/2),V1=new C2.Vector3().crossVectors(Z1,X1).normalize().multiplyScalar(T/2),F1=(N1)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([H2,u1])=>N1.clone().addScaledVector(X1,H2).addScaledVector(V1,u1).toArray()),k1=F1(G1),g1=F1(A1),h1=I8(i);for(let N1=0;N1<4;N1++)d(A,k1[N1],k1[(N1+1)%4],g1[(N1+1)%4],g1[N1],h1);d(A,...g1,h1)}let Y2=new DataView(_);for(let A=0;A<Y2.byteLength;A+=14){let x=Y2.getUint16(A+12,!0),z=[0,4,8].map((T)=>o(Y2.getInt16(A+T,!0)/16,Y2.getInt16(A+T+2,!0)/16,0.032));b(Z,...z,I8(x===1?k5:x===4?"#a09b90":t7),x)}let Q2=new DataView(c);for(let A=0;A<Q2.byteLength;A+=40){if(Q2.getUint8(A+39))continue;let x=[0,12,24].map((z)=>[0,4,8].map((T)=>Q2.getFloat32(A+z+T,!0)));b(Z,...x,[36,37,38].map((z)=>Q2.getUint8(A+z)/255))}function W1(A,x){let z=1;while(z<A.length-1&&A[z].d<x)z++;let T=A[z-1],i=A[z];return v1(T,i,C2.MathUtils.clamp((x-T.d)/(i.d-T.d),0,1))}function n1(A,x,z=0){let T=f3[A];y1(Z,x,z,T.width,T.color||J3,T.lift??0.158,0,T.pattern)}function i1(A,x,z){for(let[T,i]of j5(I1(A,1),W1,x,z))y1(Z,I1(T,1),0,i,"#dedbcc",0.162)}function $2(A,x,z){let T=C2.ShapeUtils.triangulateShape(A.map(([i,G1])=>new C2.Vector2(i,G1)),[]);for(let i of T)b(Z,...i.map((G1)=>o(...A[G1],z)),I8(x))}let N2=X.sections,a=(A)=>X.openings.some(([x,z])=>A>=x&&A<=z);function K1(A,x,z){return o(A,x,z)}function T1(A,x){if(x<N2[0][0]||x>N2.at(-1)[0])return!1;let z=Math.min(N2.length-1,Math.round((x-N2[0][0])/2));return A>=N2[z][1]-0.45&&A<=N2[z][3]+0.45}function m1(A,x){let z=A.findIndex((A1)=>A1[0]>=x);if(z<=0)return z===0?A[0]:A.at(-1);let T=A[z-1],i=A[z],G1=(x-T[0])/(i[0]-T[0]);return T.map((A1,Z1)=>A1+(i[Z1]-A1)*G1)}let J2=X.junction.verges;for(let A=1;A<N2.length;A++){let[x,z,,T]=N2[A-1],[i,G1,,A1]=N2[A];if(x<J2[0][0]||i>J2.at(-1)[0]||a((x+i)/2))continue;let[,Z1,X1]=m1(J2,x),[,V1,F1]=m1(J2,i);for(let[k1,g1,h1,N1]of[[Z1,z,G1,V1],[T,X1,F1,A1]])d(Z,o(k1,x,0.052),o(g1,x,0.052),o(h1,i,0.052),o(N1,i,0.052),I8("#9a958b"),2)}for(let A of X.sides){let x=I1(A.points,1.7),z=A.kind==="footway",T=A.kind==="cycleway";y1(Z,x,0,z?2.45:T?3.1:4.4,z?"#9c968c":T?"#878883":k5,0.067,z?2:1)}for(let A=1;A<N2.length;A++){let[x,z,T,i]=N2[A-1],[G1,A1,Z1,X1]=N2[A],V1=(F1,k1,g1,h1,N1,H2,u1)=>{let Z2=Math.max(1,Math.ceil(Math.max(Math.abs(k1-F1),Math.abs(g1-h1))/2));for(let I2=0;I2<Z2;I2++){let S2=I2/Z2,G2=(I2+1)/Z2;d(Z,K1(F1+(k1-F1)*S2,x,N1),K1(F1+(k1-F1)*G2,x,N1),K1(h1+(g1-h1)*G2,G1,N1),K1(h1+(g1-h1)*S2,G1,N1),I8(H2),u1)}};if(V1(z,T,Z1,A1,0.09,"#767875",1),V1(T,i,X1,Z1,0.09,"#777975",1),!a((x+G1)/2))V1(T-0.22,T+0.22,Z1+0.22,Z1-0.22,0.16,"#c2baa1",0),V1(z-0.16,z+0.1,A1+0.1,A1-0.16,0.12,"#a8a596",0),V1(i-0.1,i+0.16,X1+0.16,X1-0.1,0.12,"#a8a596",0);if(A%28===0&&!a(x))for(let[F1,k1]of[[(z+T)/2,1],[(T+i)/2,-1]]){let g1=(N1,H2)=>o(F1+H2,x+k1*N1,0.18),h1=I8("#afd6d9");d(H,g1(-1.9,-0.18),g1(-1.9,0.18),g1(0.3,0.18),g1(0.3,-0.18),h1),b(H,g1(0.3,-0.72),g1(0.3,0.72),g1(2,0),h1)}}for(let A of X.markings)if(A.type==="crosswalk")i1(A.points,A.depth,A.axis);else if(A.type==="arrow")$2(Q0(A),J3,0.16);else n1(A.type,I1(A.points,1.4));let K2={profile:I1,atDistance:W1,flat:o,crossing:i1,polygon:$2,link:(A,x,z,T)=>y1(Z,I1(A,1.8),0,x,z,0.068,T),stroke:(A,x)=>n1(A,I1(x,1.4)),beam:(A,x,z,T)=>b1(Z,A,x,z,T),quad:(A,x,z,T,i)=>d(Z,A,x,z,T,I8(i)),band:(A,x,z,T,i,G1,A1)=>{let Z1=Math.max(1,Math.ceil(Math.max(Math.hypot(x[0]-A[0],x[1]-A[1]),Math.hypot(z[0]-T[0],z[1]-T[1]))/2)),X1=(V1,F1,k1)=>o(V1[0]+(F1[0]-V1[0])*k1/Z1,V1[1]+(F1[1]-V1[1])*k1/Z1,G1);for(let V1=0;V1<Z1;V1++)d(Z,X1(A,x,V1),X1(A,x,V1+1),X1(T,z,V1+1),X1(T,z,V1),I8(i),A1)},guideArrow:(A,x)=>{let z=Q0({center:A,direction:x,length:3.6,movement:"through"}),T=C2.ShapeUtils.triangulateShape(z.map(([i,G1])=>new C2.Vector2(i,G1)),[]);for(let i of T)b(H,...i.map((G1)=>o(...z[G1],0.18)),I8("#afd6d9"))}};q5(D.citySections,K2),S5(D.campusStreets,K2);function a1(A,x){return D.citySections.some((z)=>{let[T,i]=z.axis==="x"?[A,x]:[x,A];if(T<z.sections[0][0]||T>z.sections.at(-1)[0])return!1;let[,G1,,,A1]=m1(z.sections,T);return i>=G1-1&&i<=A1+1&&z.crossingStations.some((Z1)=>Math.abs(Z1-T)<9)})}function N(A,x){return D.citySections.some((z)=>{let[T,i]=z.axis==="x"?[A,x]:[x,A];if(T<z.sections[0][0]||T>z.sections.at(-1)[0])return!1;let[,G1,,,A1]=m1(z.sections,T);return i>=G1-6&&i<=A1+6})}for(let{p:A,axis:x,width:z,marked:T}of D.crossings){let[i,G1]=A,[A1,Z1]=x,X1=-Z1,V1=A1;if(T1(i,G1)||a1(i,G1)||T==="location only"&&N(i,G1))continue;i1([[i-X1*z/2,G1-V1*z/2],[i+X1*z/2,G1+V1*z/2]],3.3)}for(let A of D.imagePaint.filter((x)=>!T1(...x.points[0])))y1(Z,I1(A.points),0,A.width,A.color,0.121);for(let[,A]of D.curbs){let x=I1(A,1);for(let z=1;z<x.length;z++){let T=x[z-1],i=x[z];b1(Z,[T.x,O(T.x,T.z)+0.12,T.z],[i.x,O(i.x,i.z)+0.12,i.z],0.145,"#bab6a6")}}let L=[];for(let{p:A,axis:x,width:z}of D.signals){if(L.some((V1)=>Math.hypot(V1[0]-A[0],V1[1]-A[1])<9))continue;L.push(A);let[T,i]=x,G1=A[1]+T*(z/2+0.8),A1=A[0]-i*(z/2+0.8);if(T1(...A)){let[,V1,,F1]=m1(N2,G1);A1=i>0?V1-0.7:F1+0.7}let Z1=O(A1,G1);b1(Z,[A1,Z1,G1],[A1,Z1+4.5,G1],0.14,z5);let X1=[A1+i*2.8,Z1+4.35,G1-T*2.8];b1(Z,[A1,Z1+4.35,G1],X1,0.13,z5),b1(Z,[X1[0],X1[1]-0.72,X1[2]],X1,0.3,"#404845");for(let V1=0;V1<3;V1++){let F1=[X1[0]-T*0.17,X1[1]-0.13-0.23*V1,X1[2]-i*0.17];b1(Z,F1,[F1[0]-T*0.05,F1[1],F1[2]-i*0.05],0.13,["#ad7465","#a79764","#688b75"][V1])}}let p=U,B1={walk:I8("#8f928e"),fascia:I8("#bec1c0"),soffit:I8("#959a9a"),panel:I8("#c9cbc8"),inner:I8("#b3b5b2"),rail:"#7d878b",pier:"#c2bfb7",tread:I8("#aaa79e"),riser:I8("#8e8b83")},Y1=0.9,e=1.15,D1=(A,x,z)=>[A[0]+x[0]*z,A[1]+x[1]*z],M1=(A,x)=>{let z=x[0]-A[0],T=x[1]-A[1],i=Math.hypot(z,T)||1;return[z/i,T/i]},E1=(A,x)=>[A[0],x,A[1]];function z1(A,x,z,T,i){let G1=[i[0]*0.08,i[1]*0.08],Z1=[A[0]-G1[0],A[1]-G1[1]],X1=[x[0]-G1[0],x[1]-G1[1]],V1=[A[0]+G1[0],A[1]+G1[1]],F1=[x[0]+G1[0],x[1]+G1[1]];d(Z,E1(V1,z-Y1*0.5),E1(F1,T-Y1*0.5),E1(F1,T+0.3),E1(V1,z+0.3),B1.panel),d(Z,E1(Z1,z),E1(X1,T),E1(X1,T+0.3),E1(Z1,z+0.3),B1.inner),d(Z,E1(V1,z+0.3),E1(F1,T+0.3),E1(X1,T+0.3),E1(Z1,z+0.3),B1.panel);let k1=Math.hypot(x[0]-A[0],x[1]-A[1]),g1=Math.max(1,Math.round(k1/1.5));for(let h1=0;h1<=g1;h1++){let N1=h1/g1,H2=z+(T-z)*N1,u1=A[0]+(x[0]-A[0])*N1,Z2=A[1]+(x[1]-A[1])*N1;b1(Z,[u1,H2+0.3,Z2],[u1,H2+e,Z2],0.06,B1.rail)}for(let h1 of[0.7,e])b1(Z,[A[0],z+h1,A[1]],[x[0],T+h1,x[1]],h1===e?0.07:0.045,B1.rail)}function _1(A,x,z,T,i,G1=[!0,!0],A1=Y1){let Z1=M1(A,x),X1=[-Z1[1],Z1[0]],V1=i/2,F1=[A[0]+X1[0]*V1,A[1]+X1[1]*V1],k1=[A[0]-X1[0]*V1,A[1]-X1[1]*V1],g1=[x[0]+X1[0]*V1,x[1]+X1[1]*V1],h1=[x[0]-X1[0]*V1,x[1]-X1[1]*V1];d(Z,E1(F1,z),E1(g1,T),E1(h1,T),E1(k1,z),B1.walk),d(Z,E1(F1,z-A1),E1(g1,T-A1),E1(h1,T-A1),E1(k1,z-A1),B1.soffit);for(let[N1,H2]of[[F1,g1],[k1,h1]])d(Z,E1(N1,z),E1(H2,T),E1(H2,T-A1),E1(N1,z-A1),B1.fascia);if(G1[0])z1(F1,g1,z,T,X1);if(G1[1])z1(k1,h1,z,T,[-X1[0],-X1[1]])}function U1(A,x,z,T,i=Y1){let G1=[-x[1],x[0]],A1=T/2,Z1=[A[0]+G1[0]*A1,A[1]+G1[1]*A1],X1=[A[0]-G1[0]*A1,A[1]-G1[1]*A1];return d(Z,E1(Z1,z),E1(X1,z),E1(X1,z-i),E1(Z1,z-i),B1.fascia),[Z1,X1]}function M2(A,x,z=0.7){let T=p(A[0],A[1]);if(x-T<0.3)return;b1(Z,[A[0],T,A[1]],[A[0],x,A[1]],z,B1.pier)}for(let A of r?.bridges||[]){let x=A.width,z=-1/0;for(let Z1 of A.decks)for(let X1=1;X1<Z1.length;X1++)for(let V1=0;V1<=1;V1+=0.05){let F1=Z1[X1-1][0]+(Z1[X1][0]-Z1[X1-1][0])*V1,k1=Z1[X1-1][1]+(Z1[X1][1]-Z1[X1-1][1])*V1;z=Math.max(z,p(F1,k1))}let T=z+5+Y1,i=(Z1)=>Z1[0].toFixed(1)+","+Z1[1].toFixed(1),G1=new Map;for(let Z1 of A.flights){if(!G1.has(i(Z1.at)))G1.set(i(Z1.at),[]);G1.get(i(Z1.at)).push(Z1)}let A1=new Map;for(let Z1 of A.decks)for(let X1 of[Z1[0],Z1.at(-1)])A1.set(i(X1),(A1.get(i(X1))||0)+1);for(let Z1 of A.decks)for(let X1=1;X1<Z1.length;X1++){let V1=Z1[X1-1],F1=Z1[X1],k1=M1(V1,F1),g1=[-k1[1],k1[0]],h1=[!1,!1];for(let[N1,H2,u1]of[[V1,-1,!0],[F1,1,!1]]){if(u1?X1!==1:X1!==Z1.length-1)continue;let Z2=G1.get(i(N1))||[],I2=A1.get(i(N1))>1,S2=Z2.length?Math.max(...Z2.map((S1)=>S1.width))+0.3:I2?x/2:0.4,G2=D1(N1,k1,H2*S2);if(_1(u1?G2:N1,u1?N1:G2,T,T,x,[!Z2.some((S1)=>S1.dir[0]*g1[0]+S1.dir[1]*g1[1]>0.5),!Z2.some((S1)=>S1.dir[0]*g1[0]+S1.dir[1]*g1[1]<-0.5)]),!I2){let[S1,p2]=U1(G2,k1,T,x);if(!Z2.some((L2)=>L2.dir[0]*k1[0]*H2+L2.dir[1]*k1[1]*H2>0.5))z1(S1,p2,T,T,[k1[0]*H2,k1[1]*H2])}let O2=p(N1[0],N1[1]);b1(Z,[N1[0]-g1[0]*x*0.25,O2,N1[1]-g1[1]*x*0.25],[N1[0]-g1[0]*x*0.25,T-Y1,N1[1]-g1[1]*x*0.25],0.8,B1.pier),b1(Z,[N1[0]+g1[0]*x*0.25,O2,N1[1]+g1[1]*x*0.25],[N1[0]+g1[0]*x*0.25,T-Y1,N1[1]+g1[1]*x*0.25],0.8,B1.pier),b1(Z,[N1[0]-g1[0]*x*0.42,T-Y1-0.35,N1[1]-g1[1]*x*0.42],[N1[0]+g1[0]*x*0.42,T-Y1-0.35,N1[1]+g1[1]*x*0.42],0.7,B1.pier)}if(_1(V1,F1,T,T,x),X1<Z1.length-1){let N1=x/2,H2=F1,u1=[[-N1,-N1],[N1,-N1],[N1,N1],[-N1,N1]].map(([Z2,I2])=>[H2[0]+k1[0]*Z2+g1[0]*I2,H2[1]+k1[1]*Z2+g1[1]*I2]);d(Z,...u1.map((Z2)=>E1(Z2,T+0.004)),B1.walk),d(Z,...u1.map((Z2)=>E1(Z2,T-Y1)),B1.soffit)}}for(let Z1 of A.flights){let{dir:X1,width:V1}=Z1,F1=A.decks.find((j2)=>i(j2[0])===i(Z1.at)||i(j2.at(-1))===i(Z1.at)),k1=F1?i(F1[0])===i(Z1.at)?M1(F1[1],F1[0]):M1(F1.at(-2),F1.at(-1)):X1,h1=Math.abs(X1[0]*-k1[1]+X1[1]*k1[0])>0.5?D1(D1(Z1.at,k1,V1/2+0.15),X1,x/2):D1(Z1.at,X1,V1+0.3),N1=D1(h1,X1,14),H2=T-p(N1[0],N1[1]),u1=Math.max(4,Math.round(H2/0.155)),Z2=H2/u1,I2=0.3,S2=Math.floor(u1/2),G2=1.6,O2=(j2)=>j2*I2+(j2>S2?G2-I2:0),S1=[-X1[1],X1[0]],p2=V1/2,L2=(j2,w2,i2)=>[h1[0]+X1[0]*j2+S1[0]*p2*i2,w2,h1[1]+X1[1]*j2+S1[1]*p2*i2];for(let j2=0;j2<u1;j2++){let w2=T-(j2+1)*Z2,i2=O2(j2),L8=j2===S2-1?O2(j2)+G2:O2(j2)+I2;d(Z,L2(i2,w2+Z2,-1),L2(i2,w2+Z2,1),L2(i2,w2,1),L2(i2,w2,-1),B1.riser),d(Z,L2(i2,w2,-1),L2(i2,w2,1),L2(L8,w2,1),L2(L8,w2,-1),B1.tread)}let J8=O2(u1-1)+I2;for(let j2 of[-1,1]){let w2=[h1[0]+S1[0]*p2*j2,h1[1]+S1[1]*p2*j2],i2=[w2[0]+X1[0]*J8,w2[1]+X1[1]*J8];d(Z,E1(w2,T),E1(i2,T-H2+Z2),E1(i2,T-H2-0.35),E1(w2,T-0.75),B1.fascia),z1(w2,i2,T,T-H2+Z2,[S1[0]*j2,S1[1]*j2])}d(Z,L2(0,T-0.75,-1),L2(0,T-0.75,1),L2(J8,T-H2-0.35,1),L2(J8,T-H2-0.35,-1),B1.soffit);let V8=D1(h1,X1,O2(S2)+G2/2);M2(V8,T-H2/2-0.3,0.5)}for(let Z1 of A.ramps){let{points:X1,width:V1}=Z1,F1=[0];for(let N1=1;N1<X1.length;N1++)F1.push(F1[N1-1]+Math.hypot(X1[N1][0]-X1[N1-1][0],X1[N1][1]-X1[N1-1][1]));let k1=p(...X1.at(-1))+0.05,g1=F1.at(-1),h1=(N1)=>T+(k1-T)*N1/g1;for(let N1=1;N1<X1.length;N1++){let H2=X1[N1-1],u1=X1[N1],Z2=h1(F1[N1-1]),I2=h1(F1[N1]),S2=Math.max(0.45,Math.min(Y1,Math.min(Z2,I2)-p(...u1)));if(_1(H2,u1,Z2,I2,V1,[!0,!0],Math.min(Z2,I2)-Math.max(p(...H2),p(...u1))<1.6?Math.max(Z2,I2)-Math.min(p(...H2),p(...u1)):S2),N1<X1.length-1){let G2=M1(H2,u1),O2=u1,S1=V1/2,p2=[[O2[0]-G2[0]*S1-G2[1]*S1,O2[1]-G2[1]*S1+G2[0]*S1],[O2[0]+G2[0]*S1-G2[1]*S1,O2[1]+G2[1]*S1+G2[0]*S1],[O2[0]+G2[0]*S1+G2[1]*S1,O2[1]+G2[1]*S1-G2[0]*S1],[O2[0]-G2[0]*S1+G2[1]*S1,O2[1]-G2[1]*S1-G2[0]*S1]];d(Z,...p2.map((L2)=>E1(L2,I2+0.005)),B1.walk)}}for(let N1 of Z1.columns||[]){let H2=0,u1=1/0;for(let S2=0;S2<X1.length;S2++){let G2=Math.hypot(X1[S2][0]-N1[0],X1[S2][1]-N1[1]);if(G2<u1)u1=G2,H2=S2}let Z2=0,I2=1/0;for(let S2=1;S2<X1.length;S2++){let G2=X1[S2-1],O2=X1[S2],S1=O2[0]-G2[0],p2=O2[1]-G2[1],L2=Math.hypot(S1,p2)||1,J8=Math.max(0,Math.min(1,((N1[0]-G2[0])*S1+(N1[1]-G2[1])*p2)/(L2*L2))),V8=Math.hypot(G2[0]+S1*J8-N1[0],G2[1]+p2*J8-N1[1]);if(V8<I2)I2=V8,Z2=F1[S2-1]+L2*J8}if(h1(Z2)-p(N1[0],N1[1])>1.8)M2(N1,h1(Z2)-Y1,0.55)}}}for(let[A,x]of D.sportsPaint)y1(W,I1(x,1.65),0,A,J3,0.082);for(let[A,x,z,T]of D.goals){let i=O((A[0]+x[0])/2,(A[1]+x[1])/2)+0.055,G1=(A1,Z1,X1=0)=>[A1[0]-z[0]*X1,i+Z1,A1[1]-z[1]*X1];for(let A1 of[A,x])b1(W,G1(A1,0),G1(A1,T),0.1,J3),b1(W,G1(A1,T),G1(A1,T*0.77,1.1),0.07,J3),b1(W,G1(A1,T*0.77,1.1),G1(A1,0,1.5),0.07,J3);b1(W,G1(A,T),G1(x,T),0.1,J3),b1(W,G1(A,T*0.77,1.1),G1(x,T*0.77,1.1),0.07,J3)}let P2=new Map;for(let A of G.values()){if(!P2.has(A.group))P2.set(A.group,[]);P2.get(A.group).push({position:A.p,tint:A.c,surface:A.k,...A.group===W?{across:A.a}:{}})}for(let[A,x]of P2)m.push(A===W?C3(A,A2,x,{position:3,tint:3,surface:1,across:3}):C3(A,e1,x,{position:3,tint:3,surface:1}));W.traverse((A)=>{if(A.isMesh)A.onBeforeRender=p1});for(let A of m)A.setWide($1);for(let A of[Z,W])A.traverse((x)=>{if(x.isMesh)x.renderOrder=w3});G.clear(),Y()}return v}import*as _3 from"three";function v5($,J,Y,U,D,X,B){let K=window.CAMPUS,V=[],M=new _3.Vector3,O=null;function Z(_){if(!B||_.button>0)return;O={id:_.currentTarget.dataset.id,x:_.clientX,y:_.clientY,pointer:_.pointerId},B.dispatchEvent(new PointerEvent("pointerdown",_)),_.preventDefault()}addEventListener("pointerup",(_)=>{if(!O||_.pointerId!==O.pointer)return;let{id:c,x:r,y:b}=O;if(O=null,c&&Math.hypot(_.clientX-r,_.clientY-b)<6)setTimeout(()=>D(c))},!0),addEventListener("pointercancel",()=>{O=null});let W=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function H(_){let c=J.get(_.id);if(c){let b=_.campus==="thu"&&_.point;return new _3.Vector3(b?b[0]:c.origin[0],c.bounds[4]+1.3,b?b[1]:c.origin[2])}let r=_.point;if(!r){let b=(_.x-K.screenOrigin[0])/2.1213203436,o=(_.y-K.screenOrigin[1])/1.0606601718;r=[(b+o)/2,(o-b)/2]}return new _3.Vector3(r[0],U.height(...r)+0.5,r[1])}let G={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},S=Object.fromEntries(Object.entries(G).filter(([,_])=>_)),F=new Map;for(let _ of $.values()){let c=H(_);if(!Number.isFinite(c.x)||!Number.isFinite(c.z))continue;let r=W.indexOf(_.district);F.set(_.id,{id:_.id,name:_.name,short:S[_.id],district:_.district,pt:c,rank:Y.has(_.id)||_.major?-1:r<0?6:r,known:!["未命名","待核","未核名","地图单体"].some((b)=>_.name.includes(b)),source:_.source,title:[_.name,..._.aliases||[]].join(" · ")})}let j=new Map,P=new Map,E=(_,c)=>Math.floor(_/30)+","+Math.floor(c/30);for(let _ of F.values()){let c=E(_.pt.x,_.pt.z);if(!P.has(c))P.set(c,[]);P.get(c).push(_)}for(let _ of F.values()){let c=Math.floor(_.pt.x/30),r=Math.floor(_.pt.z/30);for(let b=-1;b<=1;b++)for(let o=-1;o<=1;o++)for(let d of P.get(c+b+","+(r+o))||[]){if(d===_||_.name.length<2||d.name.length<2||!(_.name.includes(d.name)||d.name.includes(_.name)))continue;if((_.pt.x-d.pt.x)**2+(_.pt.z-d.pt.z)**2>900)continue;if(!j.has(_.id))j.set(_.id,[]);j.get(_.id).push(d.id)}}let q=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],R=[...F.values()].sort((_,c)=>_.rank-c.rank),k=q.map(([_,c])=>F.has(_)?{...F.get(_),name:c||F.get(_).name,priority:!0}:null).filter(Boolean),I=new Set(k.map((_)=>_.id)),h=R.filter((_)=>$.get(_.id)?.major&&!I.has(_.id)),g=420,m={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},$1=[...F.values()].filter((_)=>_.known&&((_.id in G)||(_.district in m))&&!I.has(_.id)&&_.name.length>=2&&_.name.length<=12).map((_)=>({..._,weight:_.id in G?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(_.name)?0.8:m[_.district]})),u=U.info.labels.map(([_,c,r])=>({pt:new _3.Vector3(_,r-U.info.datum+0.12,c),n:r,name:r+" m"})),v=U.info.laser.map(([_,c,r,b,o,d,J1])=>({pt:new _3.Vector3(_,U.height(_,c)+0.3,c),name:r.toFixed(2)+" m · "+b,title:o+" · "+d+" · "+J1}));function l(_,c,r,b,o){let{clientWidth:d,clientHeight:J1}=c,C1=o.density==="major",j1=[],f1=new Set,t1=new Set,e1=0,A2=d<600,p1=d<600?12:28,I1=d<600?42:55;function y(W1,n1,i1=!1){if(!W1)return;if(M.copy(W1.pt),o.flat&&n1==="name")M.y=U.height(M.x,M.z)+0.5;if(M.project(_),M.z<-1||M.z>1||Math.abs(M.x)>1||M.y<-1||!i1&&M.y>1)return;let $2=n1==="minor";if($2)n1="name";let N2=$2?A2?10:12:n1==="name"?A2?10.5:13:n1==="zone"?12:6.5,a=n1==="name"?i1?18:6:16,K1=(M.x+1)*d/2,T1=i1?Math.max(40,(1-M.y)*J1/2):(1-M.y)*J1/2,m1=(W1.name.length*N2+a)/2;if(K1<m1||K1>d-m1||T1<23||T1>J1-8)return;if(!i1&&C1&&n1==="name"&&(T1<Math.min(80,J1*0.16)||T1>J1-Math.min(95,J1*0.12)))return;let J2=$2?6:C1?p1:4,K2=$2?26:C1?I1:25;if(!i1&&(f1.has(W1.name)||j.get(W1.id)?.some((Y1)=>t1.has(Y1))||j1.some(([Y1,e,D1])=>Math.abs(Y1-K1)<D1+m1+J2&&Math.abs(e-T1)<K2)))return;let a1=V[e1];if(!a1)a1=document.createElement("button"),a1.type="button",a1.onpointerdown=Z,a1.onclick=(Y1)=>{if((!B||Y1.detail===0)&&a1.dataset.id)D(a1.dataset.id)},V.push(a1),X.append(a1);if(e1++,a1.hidden)a1.hidden=!1;let N=n1==="name"?"marker"+(W1.id===b?" selected":$2?" minor":""):"height-label "+n1;if(a1.className!==N)a1.className=N;if(a1.textContent!==W1.name)a1.textContent=W1.name;let L=W1.title||W1.name,p=W1.id||"",B1=n1==="name"?0:-1;if(a1.title!==L)a1.title=L;if(a1.dataset.id!==p)a1.dataset.id=p;if(a1.tabIndex!==B1)a1.tabIndex=B1;if(a1.style.translate=Math.round(K1)+"px "+Math.round(T1)+"px",j1.push([K1,T1,m1]),n1==="name"){if(f1.add(W1.name),W1.id)t1.add(W1.id)}}let v1=o.density!=="none";if(v1&&o.zones)for(let W1 of o.zones)y(W1,"zone");if(v1){let W1=F.get(b),n1=o.focusPin?.id===b?o.focusPin.pt:null,i1=W1&&o.top?.(b);y(W1&&n1?{...W1,pt:n1}:W1&&i1>W1.pt.y-1.3?{...W1,pt:W1.pt.clone().setY(i1+1.3)}:W1,"name",!0)}if(o.laser)for(let W1 of v)y(W1,"laser");if(o.contours){for(let W1 of u)if(W1.n%o.interval===0)y(W1,"contour")}let y1=J.get(b)?.bounds||$.get(b)?.bounds,b1=y1?(W1)=>W1.x>y1[0]-4&&W1.x<y1[3]+4&&W1.z>y1[2]-4&&W1.z<y1[5]+4:()=>!1,Y2=R;if(o.density==="major"){for(let W1 of h)M.copy(W1.pt).project(_),W1.distance=M.x**2+M.y**2;Y2=[...k,...h.sort((W1,n1)=>W1.distance-n1.distance)]}let Q2=Math.max(4,Math.min(10,Math.round(d*J1/60000)+1));if(v1)for(let W1 of Y2){if(o.density==="major"&&f1.size>=Q2)break;if(!W1.known||W1.id===b||b1(W1.pt)||!W1.priority&&(r>680&&W1.rank>4||r>350&&W1.rank>7))continue;y(W1,"name")}if(v1&&o.density==="major"&&r<g){let W1=r*1.3,n1=o.center?.x??0,i1=o.center?.z??0,$2=[];for(let K1 of $1){if(r>260&&K1.weight>0.3||Math.abs(K1.pt.x-n1)>W1||Math.abs(K1.pt.z-i1)>W1||t1.has(K1.id)||K1.id===b||b1(K1.pt))continue;if(M.copy(K1.pt).project(_),Math.abs(M.x)>0.92||Math.abs(M.y)>0.92)continue;$2.push([K1.weight+Math.hypot(M.x,M.y*0.8),K1])}$2.sort((K1,T1)=>K1[0]-T1[0]);let N2=d<600?5:9,a=0;for(let[,K1]of $2){if(a>=N2)break;let T1=e1;if(y(K1.short?{...K1,name:K1.short}:K1,"minor"),e1>T1)a++}}for(let W1=e1;W1<V.length;W1++)if(!V[W1].hidden)V[W1].hidden=!0}return{render:l,anchor:H}}import{Controls as e7,MOUSE as E3,Quaternion as x5,Spherical as f5,TOUCH as O3,Vector2 as m8,Vector3 as s8,Plane as $6,Ray as J6,MathUtils as Z6}from"three";var b5={type:"change"},B0={type:"start"},u5={type:"end"},b3=new J6,y5=new $6,X6=Math.cos(70*Z6.DEG2RAD),B8=new s8,k8=2*Math.PI,n2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},H0=0.000001;class V0 extends e7{constructor($,J=null){super($,J);if(this.state=n2.NONE,this.enabled=!0,this.target=new s8,this.cursor=new s8,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:E3.ROTATE,MIDDLE:E3.DOLLY,RIGHT:E3.PAN},this.touches={ONE:O3.ROTATE,TWO:O3.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new s8,this._lastQuaternion=new x5,this._lastTargetPosition=new s8,this._quat=new x5().setFromUnitVectors($.up,new s8(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new f5,this._sphericalDelta=new f5,this._scale=1,this._panOffset=new s8,this._rotateStart=new m8,this._rotateEnd=new m8,this._rotateDelta=new m8,this._panStart=new m8,this._panEnd=new m8,this._panDelta=new m8,this._dollyStart=new m8,this._dollyEnd=new m8,this._dollyDelta=new m8,this._dollyDirection=new s8,this._mouse=new m8,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Q6.bind(this),this._onPointerDown=Y6.bind(this),this._onPointerUp=K6.bind(this),this._onContextMenu=U6.bind(this),this._onMouseWheel=V6.bind(this),this._onKeyDown=W6.bind(this),this._onTouchStart=N6.bind(this),this._onTouchMove=M6.bind(this),this._onMouseDown=H6.bind(this),this._onMouseMove=B6.bind(this),this._interceptControlDown=G6.bind(this),this._interceptControlUp=D6.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(b5),this.update(),this.state=n2.NONE}update($=null){let J=this.object.position;if(B8.copy(J).sub(this.target),B8.applyQuaternion(this._quat),this._spherical.setFromVector3(B8),this.autoRotate&&this.state===n2.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let Y=this.minAzimuthAngle,U=this.maxAzimuthAngle;if(isFinite(Y)&&isFinite(U)){if(Y<-Math.PI)Y+=k8;else if(Y>Math.PI)Y-=k8;if(U<-Math.PI)U+=k8;else if(U>Math.PI)U-=k8;if(Y<=U)this._spherical.theta=Math.max(Y,Math.min(U,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(Y+U)/2?Math.max(Y,this._spherical.theta):Math.min(U,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let D=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let X=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),D=X!=this._spherical.radius}if(B8.setFromSpherical(this._spherical),B8.applyQuaternion(this._quatInverse),J.copy(this.target).add(B8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let X=null;if(this.object.isPerspectiveCamera){let B=B8.length();X=this._clampDistance(B*this._scale);let K=B-X;this.object.position.addScaledVector(this._dollyDirection,K),this.object.updateMatrixWorld(),D=!!K}else if(this.object.isOrthographicCamera){let B=new s8(this._mouse.x,this._mouse.y,0);B.unproject(this.object);let K=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),D=K!==this.object.zoom;let V=new s8(this._mouse.x,this._mouse.y,0);V.unproject(this.object),this.object.position.sub(V).add(B),this.object.updateMatrixWorld(),X=B8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(X!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(X).add(this.object.position);else if(b3.origin.copy(this.object.position),b3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(b3.direction))<X6)this.object.lookAt(this.target);else y5.setFromNormalAndCoplanarPoint(this.object.up,this.target),b3.intersectPlane(y5,this.target)}else if(this.object.isOrthographicCamera){let X=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),X!==this.object.zoom)this.object.updateProjectionMatrix(),D=!0}if(this._scale=1,this._performCursorZoom=!1,D||this._lastPosition.distanceToSquared(this.object.position)>H0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>H0||this._lastTargetPosition.distanceToSquared(this.target)>H0)return this.dispatchEvent(b5),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return k8/60*this.autoRotateSpeed*$;else return k8/60/60*this.autoRotateSpeed}_getZoomScale($){let J=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*J)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,J){B8.setFromMatrixColumn(J,0),B8.multiplyScalar(-$),this._panOffset.add(B8)}_panUp($,J){if(this.screenSpacePanning===!0)B8.setFromMatrixColumn(J,1);else B8.setFromMatrixColumn(J,0),B8.crossVectors(this.object.up,B8);B8.multiplyScalar($),this._panOffset.add(B8)}_pan($,J){let Y=this.domElement;if(this.object.isPerspectiveCamera){let U=this.object.position;B8.copy(U).sub(this.target);let D=B8.length();D*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*D/Y.clientHeight,this.object.matrix),this._panUp(2*J*D/Y.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/Y.clientWidth,this.object.matrix),this._panUp(J*(this.object.top-this.object.bottom)/this.object.zoom/Y.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,J){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let Y=this.domElement.getBoundingClientRect(),U=$-Y.left,D=J-Y.top,X=Y.width,B=Y.height;this._mouse.x=U/X*2-1,this._mouse.y=-(D/B)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(k8*this._rotateDelta.x/J.clientHeight),this._rotateUp(k8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let J=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(k8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);J=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-k8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);J=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(k8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);J=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-k8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);J=!0;break}if(J)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),Y=0.5*($.pageX+J.x),U=0.5*($.pageY+J.y);this._rotateStart.set(Y,U)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),Y=0.5*($.pageX+J.x),U=0.5*($.pageY+J.y);this._panStart.set(Y,U)}}_handleTouchStartDolly($){let J=this._getSecondPointerPosition($),Y=$.pageX-J.x,U=$.pageY-J.y,D=Math.sqrt(Y*Y+U*U);this._dollyStart.set(0,D)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let Y=this._getSecondPointerPosition($),U=0.5*($.pageX+Y.x),D=0.5*($.pageY+Y.y);this._rotateEnd.set(U,D)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(k8*this._rotateDelta.x/J.clientHeight),this._rotateUp(k8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),Y=0.5*($.pageX+J.x),U=0.5*($.pageY+J.y);this._panEnd.set(Y,U)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let J=this._getSecondPointerPosition($),Y=$.pageX-J.x,U=$.pageY-J.y,D=Math.sqrt(Y*Y+U*U);this._dollyEnd.set(0,D),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let X=($.pageX+J.x)*0.5,B=($.pageY+J.y)*0.5;this._updateZoomParameters(X,B)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId){this._pointers.splice(J,1);return}}_isTrackingPointer($){for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId)return!0;return!1}_trackPointer($){let J=this._pointerPositions[$.pointerId];if(J===void 0)J=new m8,this._pointerPositions[$.pointerId]=J;J.set($.pageX,$.pageY)}_getSecondPointerPosition($){let J=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[J]}_customWheelEvent($){let J=$.deltaMode,Y={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(J){case 1:Y.deltaY*=16;break;case 2:Y.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)Y.deltaY*=10;return Y}}function Y6($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function Q6($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function K6($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(u5),this.state=n2.NONE;break;case 1:let J=this._pointers[0],Y=this._pointerPositions[J];this._onTouchStart({pointerId:J,pageX:Y.x,pageY:Y.y});break}}function H6($){let J;switch($.button){case 0:J=this.mouseButtons.LEFT;break;case 1:J=this.mouseButtons.MIDDLE;break;case 2:J=this.mouseButtons.RIGHT;break;default:J=-1}switch(J){case E3.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=n2.DOLLY;break;case E3.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=n2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=n2.ROTATE}break;case E3.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=n2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=n2.PAN}break;default:this.state=n2.NONE}if(this.state!==n2.NONE)this.dispatchEvent(B0)}function B6($){switch(this.state){case n2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case n2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case n2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function V6($){if(this.enabled===!1||this.enableZoom===!1||this.state!==n2.NONE)return;$.preventDefault(),this.dispatchEvent(B0),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(u5)}function W6($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function N6($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case O3.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=n2.TOUCH_ROTATE;break;case O3.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=n2.TOUCH_PAN;break;default:this.state=n2.NONE}break;case 2:switch(this.touches.TWO){case O3.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=n2.TOUCH_DOLLY_PAN;break;case O3.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=n2.TOUCH_DOLLY_ROTATE;break;default:this.state=n2.NONE}break;default:this.state=n2.NONE}if(this.state!==n2.NONE)this.dispatchEvent(B0)}function M6($){switch(this._trackPointer($),this.state){case n2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case n2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case n2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case n2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=n2.NONE}}function U6($){if(this.enabled===!1)return;$.preventDefault()}function G6($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function D6($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as L1 from"three";import*as _8 from"three";function h5($,J,Y,U,D){let X=!1,B=null,K=0,V=new _8.Box3;for(let M of J.models)if(M.signs)V.expandByPoint(new _8.Vector3(...M.bounds.slice(0,3))),V.expandByPoint(new _8.Vector3(...M.bounds.slice(3)));return function(O){let Z=J.signTexture;if(!Z||B||X||Date.now()<K||!O.intersectsBox(V))return;X=!0,H8(Y+Z.file+"?v="+J.geometryRevision,{priority:"low"}).then((W)=>{W.anisotropy=8;let H=[],G=[],S=[];for(let P of J.models){let E=P.signs;if(!E)continue;for(let q=0;q<E.length;q+=5){for(let R=0;R<3;R++)H.push(P.origin[R]+E[q+R]/64);G.push(E[q+3]/(16*Z.size[0]),E[q+4]/(16*Z.size[1]))}}for(let P=0;P<H.length/9;P++){let E=(d)=>H.slice(P*9+d*3,P*9+d*3+3),q=(d)=>G.slice(P*6+d*2,P*6+d*2+2),[R,k,I]=[E(0),E(1),E(2)],[h,g,m]=[q(0),q(1),q(2)],$1=[0,1,2].map((d)=>k[d]-R[d]),u=[0,1,2].map((d)=>I[d]-R[d]),v=[g[0]-h[0],g[1]-h[1]],l=[m[0]-h[0],m[1]-h[1]],_=v[0]*l[1]-v[1]*l[0]||0.000000000001,c=[0,1,2].map((d)=>($1[d]*l[1]-u[d]*v[1])/_),r=[0,1,2].map((d)=>(u[d]*v[0]-$1[d]*l[0])/_),b=[-(c[1]*r[2]-c[2]*r[1]),-(c[2]*r[0]-c[0]*r[2]),-(c[0]*r[1]-c[1]*r[0])],o=Math.hypot(...b)||1;for(let d=0;d<3;d++)S.push(b[0]/o,b[1]/o,b[2]/o)}let F=new _8.BufferGeometry;F.setAttribute("position",new _8.Float32BufferAttribute(H,3)),F.setAttribute("uv",new _8.Float32BufferAttribute(G,2)),F.setAttribute("facing",new _8.Float32BufferAttribute(S,3));let j=new _8.ShaderMaterial({uniforms:{...U,lettering:{value:W}},side:_8.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
          attribute vec3 facing;
          varying vec2 coord; varying vec3 world; varying vec3 side;
          void main(){coord=uv;world=position;side=facing;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
        `,fragmentShader:`
          ${$8}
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
        `});B=new _8.Mesh(F,j),i8(B,()=>{$.add(B),D()})},()=>{X=!1,K=Date.now()+5000})}}function p5($,J,Y,U,D){let X=null,B=null,K=null,V,M=[],O=new Map;function Z(G){for(let S of G)U(S)}function W(){clearTimeout(V),K?.terminate(),K=null,Z(M),M=[]}function H(G){if(G!==null&&Date.now()<(O.get(G)||0))G=null;if(G===B)return;if(W(),B=G,X)Z(X.meshes),X=null;if(G===null)return;V=setTimeout(()=>{let S=$[G],F=S.parts,j=0;K=new Worker("orbit-worker.js");let P=()=>{O.set(G,Date.now()+30000),W(),B=null,D()};function E(){let[q,R]=F[j];K.postMessage({key:G,url:"art/3d/parts/"+S.file+"-"+q+".bin.gz"+J,roofs:!0,groups:[[{index:G,origin:S.origin,offset:0,count:R,retint:S.retint}]]})}K.onerror=P,K.onmessage=({data:q})=>{if(q.error){P();return}if(q.batch){let R=Y(q.batch);R.visible=!1,M.push(R)}if(q.done&&++j===F.length){X={index:G,meshes:M},M=[],K.terminate(),K=null;for(let R of X.meshes)R.visible=!0;D()}else if(q.done)E()},E()},180)}return{update:H,showing:(G)=>X?.index===G,requested:()=>B,meshes:()=>X?.meshes||[]}}import*as y8 from"three";var m5={},W0=6,c5=14;function y3(){return 0}function N0($){let J=(Y)=>{let U=y3(Y)>0;if(U==="FACADES"in $.defines)return;if(U)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};J(Y8.tier),U8(J)}function I6($,J){let Y=m5[J.includes("tsinghua")?"thu":"pku"]||{},U=new Float32Array($.length*W0*4);for(let[X,B]of $.entries()){let K=Y[B.id];if(!K)continue;let V=X*W0*4,M=K.ent||[],O=M[0]||[0,0,-1,0],Z=M[1]||[0,0,-1,0];U.set([B.bounds[1],K.fh,K.g,K.st],V),U.set([K.wall[0]/255,K.wall[1]/255,K.wall[2]/255,K.sty+16*(K.flat||0)],V+4),U.set([K.w[0],K.w[1],K.w[2],K.w[3]],V+8),U.set([K.frame[0]/255,K.frame[1]/255,K.frame[2]/255,K.px],V+12),U.set([K.pz,O[0],O[1],O[2]*8+O[3]],V+16);let W=K.base?(K.base[0]>>3<<10|K.base[1]>>3<<5|K.base[2]>>3)*4+(K.bs||1):0;U.set([Z[0],Z[1],Z[2]*8+Z[3],W],V+20)}let D=new y8.DataTexture(U,W0,$.length,y8.RGBAFormat,y8.FloatType);return D.needsUpdate=!0,D}function d5($,J){let Y={facadeTex:{value:I6($,J)},facadeLevel:{value:y3(Y8.tier)}};return U8((U)=>{Y.facadeLevel.value=y3(U)}),Y}var l5=`
flat varying float fOwner;
void facadeFetch(float owner,float count){fOwner=owner;}`,o5=`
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
  if(facadeLevel<.5 || abs(n.y)>.5 || sw==${c5}.)return f;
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
}`;function n5($,J,Y){let D=(m5[Y.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!D||!D.ent||y3(Y8.tier)===0)return null;let X=[],B=[],K=[0.8,0.79,0.76],V=[0.7,0.69,0.66];function M(Z,W,H,G,S,F,j){let P=[[Z,W,H],[G,W,H],[G,S,H],[Z,S,H],[Z,W,F],[G,W,F],[G,S,F],[Z,S,F]],E=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[q,R,k,I]of E)for(let h of[q,R,k,q,k,I])X.push(...P[h]),B.push(j[0]*255,j[1]*255,j[2]*255,c5)}for(let[Z,W,H,G]of D.ent){let I=function(h,g,m,$1,u,v,l){let _=[Z+j*h+S*m,Z+j*g+S*m,Z+j*g+S*$1,Z+j*h+S*$1],c=[W+P*h+F*m,W+P*g+F*m,W+P*g+F*$1,W+P*h+F*$1];M(Math.min(..._),u,Math.min(...c),Math.max(..._),v,Math.max(...c),l)},S=H===0?1:H===1?-1:0,F=H===3?1:H===4?-1:0,j=F,P=-S,E=$.bounds[1],q=G/2+0.7,R=G>3?2.2:1.6,k=Math.min(D.g-0.25,3.05);if(I(-q,q,-0.4,R,E+k-0.22,E+k,K),G>3)I(-q+0.15,-q+0.4,R-0.35,R-0.1,E,E+k-0.22,V),I(q-0.4,q-0.15,R-0.35,R-0.1,E,E+k-0.22,V);for(let h=0;h<3;h++)I(-q+0.2-h*0.12,q-0.2+h*0.12,-0.3,0.5+(h+1)*0.32,E-0.02,E+0.38-h*0.12,V)}let O=new y8.BufferGeometry;return O.setAttribute("position",new y8.BufferAttribute(new Float32Array(X),3)),O.setAttribute("tint",new y8.BufferAttribute(new Uint8Array(B),4,!0)),O.setAttribute("owner",new y8.BufferAttribute(new Uint16Array(X.length/3).fill(J),1)),O.computeBoundingSphere(),O.computeBoundingBox(),O}import*as u8 from"three";function i5($,J){let Y=1/0,U=1/0,D=1/0,X=-1/0,B=-1/0,K=-1/0;for(let V=0;V<J.length;V+=3){let M=J[V],O=J[V+1],Z=J[V+2];if(M<Y)Y=M;if(M>X)X=M;if(O<U)U=O;if(O>B)B=O;if(Z<D)D=Z;if(Z>K)K=Z}if(!(Y<=X)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new u8.Box3(new u8.Vector3(Y,U,D),new u8.Vector3(X,B,K)),$.boundingSphere=new u8.Sphere(new u8.Vector3((Y+X)/2,(U+B)/2,(D+K)/2),Math.hypot(X-Y,B-U,K-D)/2)}function s5($){let J=1/0,Y=1/0,U=1/0,D=-1/0,X=-1/0,B=-1/0;for(let K=0;K<$.length;K+=3){let V=$[K],M=$[K+1],O=$[K+2];if(V<J)J=V;if(V>D)D=V;if(M<Y)Y=M;if(M>X)X=M;if(O<U)U=O;if(O>B)B=O}return J<=D?new u8.Box3(new u8.Vector3(J,Y,U),new u8.Vector3(D,X,B)):new u8.Box3}import*as r1 from"three";var _6=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],O6=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],E6=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],A6=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class M0 extends Error{}var q3=null;function F6(){if(q3)return q3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};q3=class{constructor(Y){this.real=Y,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let J=q3.prototype;for(let Y of E6)if(Y in $)J[Y]=function(...U){this.ops.push(1,Y,U)};for(let Y of _6)if(Y in $)J[Y]=function(...U){if(this.ops.push(1,Y,U),this.mirror[Y](...U),Y==="save")this.stack.push({...this.state});else if(Y==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let Y of O6)if(Y in $)J[Y]=function(...U){return this.real[Y](...U)};for(let Y of A6)if(Y in $)Object.defineProperty(J,Y,{get(){return Y in this.state?this.state[Y]:this.real[Y]},set(U){this.state[Y]=U,this.ops.push(0,Y,U)}});for(let Y of Object.getOwnPropertyNames($))if(!(Y in J)&&typeof Object.getOwnPropertyDescriptor($,Y).value==="function")J[Y]=()=>{throw new M0(Y)};return q3}var u3=null;function r5($,J,Y){let U=F6();if(!u3){let X=document.createElement("canvas");X.width=X.height=1,u3=X.getContext("2d")}u3.setTransform($.getTransform());let D=new U($);D.mirror=u3;try{J(D,...Y)}catch(X){if(X instanceof M0)return null;throw X}return D.ops}function a5($,J,Y,U){let D=Y;while(D<J.length){let X=Math.min(J.length,D+1536);for(;D<X;D+=3)if(J[D]===0)$[J[D+1]]=J[D+2];else $[J[D+1]](...J[D+2]);if(performance.now()>=U)break}return D}function t5($,J,Y){$.updateMatrixWorld(!0);let U=new Map;$.traverse((X)=>{if(X.isMesh&&X.geometry?.attributes.position)U.set(X.geometry,(U.get(X.geometry)||0)+1)});let D=0;return $.traverse((X)=>{if(!X.isMesh||X.isInstancedMesh||!X.geometry?.attributes.position)return;let B=X.matrixWorld.elements,K=X.geometry.attributes.position;if(Math.abs(B[1])>0.000001||Math.abs(B[9])>0.000001||Math.abs(B[4])>0.000001||Math.abs(B[6])>0.000001||!(B[5]>0))return;let V=K,M=!1;for(let O=0;O<K.count;O++){let Z=K.getX(O),W=K.getY(O),H=K.getZ(O),G=B[1]*Z+B[5]*W+B[9]*H+B[13];if(G>Y+0.12)continue;let S=B[0]*Z+B[4]*W+B[8]*H+B[12],F=B[2]*Z+B[6]*W+B[10]*H+B[14],j=J(S,F);if(!(G-j>0.1))continue;if(!M){if(U.get(X.geometry)>1)X.geometry=X.geometry.clone(),U.set(X.geometry,1);V=X.geometry.attributes.position,M=!0}V.setY(O,W+(j-0.05-G)/B[5]),D++}if(M)V.needsUpdate=!0,X.geometry.computeBoundingBox(),X.geometry.computeBoundingSphere()}),D}var t8=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62,phone:{extent:50,low:0.3}},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-mj3s179s.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-yqvtsezy.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:0.04,phone:{extent:124}},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-n3nmqw6z.js")},{id:"pku-wusi",view:{azimuth:40,tilt:30,extent:135,look:[264.4,632.3],phone:{azimuth:0,tilt:40,extent:215,low:0,look:[262,630]}},campus:"pku",replaces:[],place:"relation/20442151",at:[264.4,632.3],radius:60},{id:"pku-weiming-lake",view:{azimuth:-111,tilt:28,extent:220},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0,extent:36,low:0.32,phone:{extent:36,low:0.08}},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-tn3k17jd.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-2v3wesbz.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:118,tilt:21,extent:44,low:0.18,look:[454.3,136],phone:{azimuth:118,extent:38,low:0.35,look:[454.3,127]}},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-aywcmeym.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-vgafjnt2.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-wmbs6ta9.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-e7bdcc5w.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-dps41tf0.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-dyk8bh68.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-8tx77br9.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-2tf5t2zg.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-f8k38kna.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-p79pgmmw.js")},{id:"pku-sanjiaodi",view:{azimuth:-30,extent:32,phone:{extent:36,low:0.32}},campus:"pku",replaces:[],place:"way/1100981978",at:[30.2,444.6],radius:16,load:()=>import("./sanjiaodi-cd735cts.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-f46ce4aj.js")},{id:"pku-jingyuan-lawn",view:{azimuth:40,tilt:34,extent:135,phone:{azimuth:70,tilt:36,extent:150,low:0,look:[-200,180]}},campus:"pku",replaces:[],place:"way/226703004",at:[-163.6,176],radius:60},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-100,tilt:14,low:0.05,phone:{azimuth:-90,tilt:20,extent:80,low:0.3,roof:0},extent:46,front:[228,178],wall:22.5,roof:0.25},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-m2nw1aqx.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-t5ctf9ja.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-5x0qfngt.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-fywehm4j.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-sb1x2ad7.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-ksraay78.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-ksraay78.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-ksraay78.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-ksraay78.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-s2q8jmeq.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-s2q8jmeq.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-e3w4g6j6.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-nvp0bfqc.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-maa2czcg.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-6nnaqx0z.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-tpdazgf7.js")},{id:"pku-nongyuan",view:{azimuth:135,tilt:16,extent:30,low:0.3,front:[212,457],phone:{tilt:22,extent:75,low:0.35}},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-77by9mq8.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-0h8emj4x.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-507b9f2z.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-31tf2xsz.js")},{id:"pku-dorms28",view:{azimuth:90,tilt:16,extent:50,low:0.3,phone:{azimuth:65,tilt:24,extent:66,low:0.28,look:[19.7,542.4]}},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-9gsg9m6k.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-42f7y8za.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-3da0r9g5.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-5hpz7d2e.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-7jav9ykh.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-3ceqj1wc.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-3ceqj1wc.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-3ceqj1wc.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-canteen",view:{azimuth:90,tilt:18,extent:30,low:0.3,front:[29.2,310.5],phone:{tilt:24,extent:80,low:0.35}},campus:"pku",replaces:[],at:[11.6,307.2],radius:24,clip:{model:"way/446944417",boxes:[[26.7,0,304.8,31,9,317]]},load:()=>import("./yannan-canteen-sxrgne9m.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-0qyh9b69.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-0qyh9b69.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-0qyh9b69.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-0qyh9b69.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-guanghua",view:{azimuth:50,tilt:28,extent:45,low:0.3,front:[281.5,-306.3],look:[288,-311],phone:{extent:100,low:0.1,look:[276,-314]}},campus:"pku",replaces:["way/240825567"],at:[300,-300],radius:60,load:()=>import("./guanghua-f8s1rktw.js")},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-t6j4z6r8.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0,look:[1218.5,-866.3],extent:24,low:0,phone:{look:[1218.5,-866.3]}},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-tg7m16ee.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-tdtr9jn3.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997],phone:{extent:140,low:0.32}},campus:"thu",replaces:["way/83805067","way/1337329588"],load:()=>import("./xuetang-540w3pze.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-bc6pbftk.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-xqfha6jf.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-v91zzg13.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90,phone:{extent:60,low:0.2}},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-hdmjsbyg.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-0tr75qeg.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-chh4h4d8.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-f9850rza.js")},{id:"thu-old-library",view:{azimuth:-35,tilt:14,extent:60,low:0.3,front:[1280,-1274],phone:{tilt:20,extent:80,low:0.25}},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-6z3j7nb9.js")},{id:"thu-new-xuetang",view:{azimuth:-90,tilt:14,extent:64,low:0.35,front:[1613.5,-926],wall:17,roof:0.3,near:45,phone:{azimuth:-65,tilt:26,extent:160,low:0.12,roof:0}},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-h1krzmv8.js")},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-x4ydn30k.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-yr35ykfs.js")},{id:"thu-zijing",view:{azimuth:20,phone:{azimuth:15,tilt:28,extent:140,low:0.35,look:[1515.6,-1935.8]}},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-btjkf6xp.js")},{id:"thu-guanchou",view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:0.25,phone:{azimuth:45,extent:58,low:0.2}},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-mdqp21gn.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-e221nnrj.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-17ezxexh.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-rmmnvb3d.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-nd9cjrdq.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-zfsw53dp.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-nwwad7n7.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-hh7vmzff.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-wp2ygjdd.js")},{id:"thu-qingfenyuan",view:{azimuth:-90,tilt:25,extent:36,low:0.08,front:[1518.6,-1410],wall:15.4,roof:0.25,phone:{extent:85,low:0.25,roof:0}},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-r6e85m4y.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-kh9yjwjt.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-kh9yjwjt.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-kh9yjwjt.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:-40,tilt:22,extent:75,low:0.3,front:[1650.8,-1015.4],phone:{tilt:26,extent:120,low:0.35}},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-9hebftbs.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-zva0peht.js")},{id:"thu-zijing-field",view:{azimuth:15,tilt:28,extent:150,look:[1640,-1880],phone:{tilt:26,extent:150,low:0.3,look:[1640,-1940]}},campus:"thu",replaces:[],place:"way/32954864",at:[1651.4,-1851.1],radius:60},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-495m9s22.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-4s4yx262.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-68t230nr.js")},{id:"thu-lingling-pavilion",view:{azimuth:0},campus:"thu",replaces:["way/1070554929"],load:()=>import("./lingling-pavilion-r3javsb5.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-ptweedbd.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-ptweedbd.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-cqma8dta.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-2gasf9kj.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-jm6yshgq.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-9j463ca6.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-cmn7jnmb.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:0.36,phone:{extent:60,low:0.3}},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-mmqtfy1b.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-xe4pvjkr.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-5n12dkwm.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-q1m25q42.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-73djea4c.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-fepdq399.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-mbacz5dr.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-h07dv7aw.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-d6qd5cmf.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-rcndt88z.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-0wsa9pb9.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-tn12kz63.js")}],U0=[8000,20000,40000],$7=[[453.4,134.8,7]];function D0($){let J=t8.find((Y)=>Y.view&&(Y.replaces.includes($)||Y.place===$||Y.clip?.model===$));return J?{tilt:25,...J.view}:null}function e5($={}){let J={...q1,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new r1.Vector3(...Z7($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},landmarkFade:$.fade||{value:new r1.Vector2(0,1)},flood:{value:new r1.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)},groundLevel:{value:$.ground??-1e4},planSide:{value:$.planSide??0},fineTo:{value:new r1.Vector4(...$.fine?.to||[1,1,1],$.fine?.width||0.1)}},Y={};if($.fine)Y.FINE=1;if($.flat)Y.FLAT=1;if($.batch)Y.BATCH=1;if($.vine)Y.VINE=1;if($.lawn)Y.LAWN=1;if($.roofTiles)Y.ROOF_TILES=1;return new r1.ShaderMaterial({uniforms:J,vertexColors:!0,side:$.side??r1.FrontSide,defines:Y,vertexShader:`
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
      ${$8}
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
      }`})}var G0=new WeakMap;function J7($){if(G0.has($))return G0.get($);let J=$.image,Y=Math.max(8,Math.min(256,J?.width||0,J?.height||0)),U=()=>[1,1,1,1];try{let D=document.createElement("canvas");D.width=D.height=Y;let X=D.getContext("2d",{willReadFrequently:!0});X.drawImage(J,0,0,Y,Y);let B=X.getImageData(0,0,Y,Y).data,K=new Float64Array((Y+1)*(Y+1)*4);for(let O=0;O<Y;O++)for(let Z=0;Z<Y;Z++)for(let W=0;W<4;W++){let H=((O+1)*(Y+1)+Z+1)*4+W;K[H]=B[(O*Y+Z)*4+W]/255+K[H-4]+K[H-(Y+1)*4]-K[H-(Y+1)*4-4]}let V=(O,Z,W,H,G)=>{let S=(W-O)*(H-Z);for(let F=0;F<4;F++)G[F]+=K[(H*(Y+1)+W)*4+F]-K[(Z*(Y+1)+W)*4+F]-K[(H*(Y+1)+O)*4+F]+K[(Z*(Y+1)+O)*4+F];return S},M=(O,Z)=>{if(Z-O>=1)return[[0,Y]];let W=O-Math.floor(O),H=W+(Z-O),G=Math.floor(W*Y),S=Math.max(G+1,Math.ceil(H*Y));return S<=Y?[[G,S]]:[[G,Y],[0,S-Y]]};U=(O,Z,W,H)=>{let G=[0,0,0,0],S=0;if($.flipY){let F=1-H;H=1-Z,Z=F}for(let[F,j]of M(O,W))for(let[P,E]of M(Z,H))S+=V(F,P,j,E,G);return G.map((F)=>F/Math.max(1,S))}}catch{}return G0.set($,U),U}function P6($,J){let Y=[],U=[],D=[],X=[];$.updateMatrixWorld(!0);let B=new r1.Vector3;return $.traverse((K)=>{if(!K.isMesh)return;let V=K.geometry.index?K.geometry.toNonIndexed():K.geometry,M=K.material.uniforms||{},O=V.attributes.position,Z=V.attributes.color,W=V.attributes.uv,H=M.hasMap?.value>0.5?M.map.value:null,G=H?J7(H):null,S=M.tintColor?.value||{x:1,y:1,z:1},F=M.glow?.value||0,j=M.flood?.value;for(let P=0;P+2<O.count;P+=3){let E=[1,1,1,1];if(G&&W){let q=[W.getX(P),W.getX(P+1),W.getX(P+2)],R=[W.getY(P),W.getY(P+1),W.getY(P+2)];E=G(Math.min(...q),Math.min(...R),Math.max(...q)+0.0001,Math.max(...R)+0.0001)}for(let q=P;q<P+3;q++){B.fromBufferAttribute(O,q).applyMatrix4(K.matrixWorld),Y.push(B.x,B.y,B.z);let R=Z?Z.getX(q):1,k=Z?Z.getY(q):1,I=Z?Z.getZ(q):1;U.push(R*S.x*E[0],k*S.y*E[1],I*S.z*E[2]);let h=j?.x>0?j.x*Math.exp(-Math.max(0,B.y-j.y)/j.z)*(0.3*R*S.x*E[0]+0.59*k*S.y*E[1]+0.11*I*S.z*E[2])*1.1:0;D.push(F*(1-E[3])+h),X.push(J)}}}),{pos:Y,col:U,glow:D,slots:X}}function Z7($){let J=typeof $==="string"?parseInt($.slice(1),16):$;return[(J>>16&255)/255,(J>>8&255)/255,(J&255)/255]}function L6($,J){let Y=[],U=0;for(let Z of $){let W=Z.geometry;if(W.index)W=W.toNonIndexed();if(Z.matrix)W=W.clone().applyMatrix4(Z.matrix);if(!W.attributes.normal)W.computeVertexNormals();let H=W.attributes.position.array,G=W.attributes.normal.array,S=W.attributes.uv?.array,F=H.length/3;if(Z.uv){let[j,P,E,q]=Z.uv,R=new Float32Array(F*2);for(let k=0;k<F;k++){let I=S?Math.min(1,Math.max(0,S[2*k])):0.5,h=S?Math.min(1,Math.max(0,S[2*k+1])):0.5;R[2*k]=j+I*E,R[2*k+1]=P+(1-h)*q}S=R}Y.push({part:Z,p:H,n:G,uv:S,count:F}),U+=F}let D=new Float32Array(U*3),X=new Float32Array(U*3),B=new Float32Array(U*3),K=new Float32Array(U*2),V=0;for(let{part:Z,p:W,n:H,uv:G,count:S}of Y){if(D.set(W,V*3),X.set(H.length===W.length?H:H.subarray(0,W.length),V*3),Z.colors)B.set(Z.colors.length>S*3?Z.colors.slice(0,S*3):Z.colors,V*3);else{let[F,j,P]=Z7(Z.color??16777215);for(let E=V*3,q=(V+S)*3;E<q;E+=3)B[E]=F,B[E+1]=j,B[E+2]=P}if(G)K.set(G.length>S*2?G.subarray(0,S*2):G,V*2);V+=S}let M=new r1.BufferGeometry;M.setAttribute("position",new r1.BufferAttribute(D,3)),M.setAttribute("normal",new r1.BufferAttribute(X,3)),M.setAttribute("color",new r1.BufferAttribute(B,3)),M.setAttribute("uv",new r1.BufferAttribute(K,2)),M.computeBoundingSphere(),M.computeBoundingBox();let O=new r1.Mesh(M,J);return O.layers.enable(2),O}function C6($){let J=0;return $.traverse((Y)=>{if(Y.isMesh){let U=Y.geometry;J+=(U.index?U.index.count:U.attributes.position.count)/3}}),J}function c8($){$.traverse((J)=>{if(J.geometry)J.geometry.dispose();let Y=Array.isArray(J.material)?J.material:J.material?[J.material]:[];for(let U of Y){for(let D of Object.keys(U.uniforms||{}))if(D==="map"&&U.uniforms.map.value)U.uniforms.map.value.dispose();U.dispose()}})}function X7($,J,Y,U,D=()=>{}){let X=0,B=120,K=()=>{if(!X)X=setTimeout(()=>{X=0,D()},B)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},motion(){},pick(){},top(){return null},dispose(){}};let V=new r1.Group;V.name="landmarks",$.add(V);let M=new r1.Frustum,O=new r1.Matrix4,Z=[];for(let N of t8){if(!N.load)continue;let L=J.find((M1)=>M1.campus===N.campus);if(!L)continue;let p=N.replaces.map((M1)=>L.models.find((E1)=>E1.id===M1)).filter(Boolean);if(N.replaces.length&&!p.length)continue;let B1=N.clip&&L.models.find((M1)=>M1.id===N.clip.model);if(N.clip&&!B1)continue;if(B1&&!p.length)p.push(B1);let Y1=new r1.Box3;if(p.length&&!N.at)for(let M1 of p)Y1.expandByPoint(new r1.Vector3(...M1.bounds.slice(0,3))),Y1.expandByPoint(new r1.Vector3(...M1.bounds.slice(3)));else{let[M1,E1]=N.at,z1=Y(M1,E1),_1=N.radius;Y1.set(new r1.Vector3(M1-_1,z1-1,E1-_1),new r1.Vector3(M1+_1,z1+_1*1.5,E1+_1))}let e=p[0],D1=e?{origin:e.origin,bounds:e.bounds,ground:e.bounds[1],center:{x:(e.bounds[0]+e.bounds[3])/2,z:(e.bounds[2]+e.bounds[5])/2},size:{x:e.bounds[3]-e.bounds[0],y:e.bounds[4]-e.bounds[1],z:e.bounds[5]-e.bounds[2]}}:{origin:[N.at[0],Y(...N.at),N.at[1]],bounds:Y1.min.toArray().concat(Y1.max.toArray()),ground:Y(...N.at),center:{x:N.at[0],z:N.at[1]},size:{x:N.radius*2,y:N.radius*1.5,z:N.radius*2}};Z.push({spec:N,region:L,anchor:D1,box:Y1,size:Y1.getSize(new r1.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:Z.length,baked:null})}let W=Math.max(1,Z.length),H=new Uint8Array(W).fill(255),G=new r1.DataTexture(H,W,1,r1.RedFormat,r1.UnsignedByteType);G.needsUpdate=!0;let S=e5({batch:!0,flat:!0,side:r1.DoubleSide,snow:0.8,wet:0.4,hidden:G,hiddenCount:W}),F=new Map,j=!1;function P(N,L){return E(N,L?1:0)}function E(N,L){return R(N,L>=1?255:Math.round(Math.max(0,L)*127))}function q(N,L){return R(N,L<=0?255:L>=1?0:128+Math.round(L*126))}function R(N,L){if(H[N.slot]===L)return!1;return H[N.slot]=L,G.needsUpdate=!0,!0}function k(){for(let N of Z)if(N.target==="far"&&N.shown!=="far"&&(N.shown!==null||!N.hidden)&&m(N))v(N,"far")}let I=260,h=new Set,g=0,m=(N)=>{let L=F.get(N.spec.campus);return Boolean(N.baked&&L?.mesh&&!L.dirty&&L.mesh.parent)};function $1(N){let L=h.delete(N);N.fade=null;let p=N.built.get("prev");if(p&&N.shown!=="prev")N.built.delete("prev"),V.remove(p),c8(p),L=!0;for(let[B1,Y1]of N.built){let e=B1===N.shown,D1=Y1.userData.fade?.value;if(Y1.visible!==e||D1&&(D1.x!==0||D1.y!==1))L=!0;Y1.visible=e,D1?.set(0,1)}return P(N,N.shown!=="far")||L}function u(N){g=0;for(let L of h){let p=L.fade;p.elapsed=(p.elapsed||0)+(p.last===void 0?0:Math.min(50,Math.max(0,N-p.last))),p.last=N;let B1=Math.min(1,p.elapsed/p.duration);if(B1>=1){if($1(L),L.clipAfter)L.clipAfter=!1,e1(L);if(p.voxels||p.from!=="far"&&p.from!==null)K();continue}if(p.voxels){let e=p.voxels!=="near";for(let[D1,M1]of L.built)if(M1.visible=D1===p.to,D1===p.to)M1.userData.fade?.value.set(...e?[0,B1]:[1-B1,1]);if(p.to!=="far")P(L,!0);else if(e)q(L,B1);else E(L,1-B1);continue}let Y1=p.to==="far"?1-B1:B1;for(let[e,D1]of L.built){let M1=e===p.to?!0:e===p.from?!1:null;if(D1.visible=M1!==null,M1!==null)D1.userData.fade?.value.set(...M1===(p.to!=="far")?[0,Y1]:[Y1,1])}if(p.to==="far"||p.from==="far")E(L,Y1);else P(L,!0)}if(U(),h.size)g=requestAnimationFrame(u)}function v(N,L){if(N.fade?.to===L)return;if(N.ahead===L)N.ahead=void 0,n1.delete(N);let p=N.fade?N.fade.to:N.shown;if(p===null&&N.hidden&&H[N.slot]===0&&m(N))p="far";let B1=N.fade?$1(N):!1,Y1=L==="far"?m(N):N.built.has(L),e=p!==null&&(p==="far"?m(N):N.built.has(p));if(L==="far"&&!Y1&&e){if(B1)U();return}if(L==="far"&&!Y1&&p===null&&!N.hidden){if(B1)U();return}if(p===null&&Y1&&l(N,L))return;if(N.shown=L,p===L||!Y1||!e){if($1(N)||B1)U();return}if(N.fade={from:p,to:L,start:performance.now(),duration:I},h.add(N),!g)g=requestAnimationFrame(u);if(L!=="far")K()}function l(N,L){if(N.hidden&&(N.spec.replaces.length||N.spec.clip))return!1;let p=N.region.architecture,B1=new Set(N.spec.replaces.map((D1)=>p.level(D1))),Y1=!N.spec.replaces.length||N.spec.clip?"none":B1.size===1?[...B1][0]:null;if(!Y1){if(N.voxelTries=(N.voxelTries||0)+1,N.voxelTries>4)return!1;for(let D1 of N.spec.replaces)if(p.level(D1)==="near")p.yieldTo(D1);return clearTimeout(N.voxelTimer),N.voxelTimer=setTimeout(()=>{if(N.shown===null&&N.target===L&&!N.fade)v(N,L)},I+80),!0}N.voxelTries=0;let e=I;if(N.spec.clip)N.clipAfter=!0;else{for(let D1 of N.spec.replaces)p.replace(D1,!0,e);N.hidden=!0}if(N.shown=L,N.fade={from:null,to:L,start:performance.now(),duration:e,voxels:Y1},h.add(N),!g)g=requestAnimationFrame(u);return K(),!0}function _(){j=!1;for(let[N,L]of F){if(!L.dirty)continue;L.dirty=!1;let p=Z.filter((U1)=>U1.spec.campus===N&&U1.baked),B1=p.reduce((U1,M2)=>U1+M2.baked.slots.length,0),Y1=new Float32Array(B1*3),e=new Float32Array(B1*3),D1=new Float32Array(B1),M1=new Float32Array(B1),E1=0;for(let U1 of p)Y1.set(U1.baked.pos,E1*3),e.set(U1.baked.col,E1*3),D1.set(U1.baked.glow,E1),M1.set(U1.baked.slots,E1),E1+=U1.baked.slots.length;let z1=new r1.BufferGeometry;z1.setAttribute("position",new r1.BufferAttribute(Y1,3)),z1.setAttribute("color",new r1.BufferAttribute(e,3)),z1.setAttribute("glowAmount",new r1.BufferAttribute(D1,1)),z1.setAttribute("slot",new r1.BufferAttribute(M1,1)),z1.setAttribute("normal",new r1.BufferAttribute(new Float32Array(B1*3),3)),z1.setAttribute("uv",new r1.BufferAttribute(new Float32Array(B1*2),2));let _1=new r1.Box3;for(let U1 of p)_1.union(U1.baked.box);if(z1.boundingBox=_1,z1.boundingSphere=_1.isEmpty()?new r1.Sphere:_1.getBoundingSphere(new r1.Sphere),L.mesh)L.mesh.geometry.dispose(),L.mesh.geometry=z1;else{L.mesh=new r1.Mesh(z1,S),L.mesh.renderOrder=f8,L.mesh.layers.enable(2),L.mesh.userData.batch=N,L.mesh.frustumCulled=!0;let U1=L.mesh;i8(U1,()=>{V.add(U1),k(),K(),U()})}}k(),K(),U()}function c(N,L){let p=P6(L,N.slot);return p.box=s5(p.pos),p.textureSize=h2().textureSize,c8(L),p}function r(N,L){N.baked=L?c(N,L):N.prebaked,N.prebaked=null;let p=F.get(N.spec.campus)||{mesh:null,dirty:!1};if(F.set(N.spec.campus,p),p.dirty=!0,!j)j=!0,setTimeout(_,120)}function b(N,L,p=!1){let Y1=h2().textureSize,e=[];return e.fade={value:new r1.Vector2(0,1)},{THREE:r1,detail:L,budget:U0[L],anchor:N.anchor,ground:Y,textureSize:Y1,paints:e,material:(D1)=>e5({fade:e.fade,ground:N.anchor.ground,planSide:Math.min(N.anchor.size.x,N.anchor.size.z),...N.spec.floodlit?{flood:{strength:N.spec.floodlit,base:N.anchor.ground,reach:N.spec.floodReach}}:{},...D1}),merge:L6,dispose:c8,canvas(D1,M1,E1){let z1=Math.min(1,Y1/Math.max(D1,M1)),_1=document.createElement("canvas");_1.width=Math.max(1,Math.round(D1*z1)),_1.height=Math.max(1,Math.round(M1*z1));let U1=_1.getContext("2d",p?{willReadFrequently:!0}:void 0);U1.scale(z1,z1);for(let P2 of[E1].flat())e.push({c:U1,draw:P2,args:[D1,M1]});let M2=new r1.CanvasTexture(_1);return e.textures=[...e.textures||[],M2],M2.flipY=!1,M2.anisotropy=4,M2.wrapS=M2.wrapT=r1.RepeatWrapping,M2}}}let o=null;function d(N,L,p=!1){let B1=p?"far":L,Y1=h2().textureSize,e=N.prebuilt.get(B1);if(e){if(N.prebuilt.delete(B1),e.textureSize===Y1)return e.object;c8(e.object)}if(o)return null;try{let D1=b(N,L,p),M1=N.module.build(D1);if(N.module.footing!==!1)t5(M1,Y,N.anchor.ground);M1.userData.fade=D1.paints.fade;let E1=C6(M1);if(E1>U0[L])console.warn("Landmark",N.spec.id,"detail",L,"uses",E1,"triangles (budget",U0[L]+")");let z1=[...D1.paints];if(p)for(let _1 of D1.paints.textures||[])z1.push(()=>J7(_1));if(!z1.length)return M1;return o={entry:N,key:B1,object:M1,steps:z1,textures:D1.paints.textures||[],textureSize:Y1,bake:p},null}catch(D1){return console.error("Landmark",N.spec.id,D1),N.failed=Date.now()+60000,null}}function J1(N=8){let L=o,p=performance.now(),B1=p+N;try{do{if(L.ops){if(L.at=a5(L.ops.c,L.ops.list,L.at,B1),L.at<L.ops.list.length)break;L.ops=null;continue}if(performance.now()>Math.max(p+3,B1-5))break;let Y1=L.steps.shift();if(typeof Y1==="function"){Y1();continue}let e=r5(Y1.c,Y1.draw,Y1.args);if(e)L.ops={c:Y1.c,list:e},L.at=0;else Y1.draw(Y1.c,...Y1.args)}while((L.steps.length||L.ops)&&performance.now()<B1)}catch(Y1){return console.error("Landmark",L.entry.spec.id,Y1),L.entry.failed=Date.now()+60000,o=null,c8(L.object),!0}if(L.steps.length||L.ops)return!1;for(let Y1 of L.textures)Y1.needsUpdate=!0;return o=null,L.entry.prebuilt.set(L.key,{object:L.object,textureSize:L.textureSize}),!0}let C1=(N)=>N.prebaked?.textureSize===h2().textureSize,j1=(N,L,p)=>{let B1=h2().textureSize;if(p)return N.baked?.textureSize===B1;return(N.pending.get(L)||N.built.get(L))?.userData.textureSize===B1};function f1(N,L,p){let B1=p?"far":L;if(N.target=B1,N.shown===B1&&j1(N,L,p))return;if(p){if(!j1(N,0,!0))if(C1(N))r(N,null);else{let Y1=d(N,0,!0);if(!Y1)return;r(N,Y1)}v(N,"far")}else if(!j1(N,L,!1)){let Y1=d(N,L);if(!Y1)return;if(t1(N,L,Y1),N.shown===null&&!N.baked)return;if(N.shown===null)v(N,"far")}else if(N.built.has(L))v(N,L);e1(N)}function t1(N,L,p,B1=!1){p.userData.textureSize=h2().textureSize,p.name=N.spec.id,p.traverse((Y1)=>{if(Y1.isMesh){if(!Y1.userData.noShadow)Y1.layers.enable(2);if(Y1.userData.landmark=N,!Y1.material.transparent)Y1.renderOrder=f8}}),N.pending.set(L,p),i8(p,()=>{if(N.pending.get(L)!==p){c8(p);return}N.pending.delete(L);let Y1=N.built.get(L);if(Y1&&N.target!==L&&(N.shown===L||N.fade?.from===L||N.fade?.to===L)){c8(p);return}if(Y1){if(N.fade)$1(N);if(N.shown===L&&N.target===L){let e=N.built.get("prev");if(e)V.remove(e),c8(e);N.built.set("prev",Y1),N.shown="prev"}else V.remove(Y1),c8(Y1)}if(N.built.set(L,p),p.visible=!1,V.add(p),B1&&N.target!==L){N.ahead=L,n1.add(N);return}if(N.target===L){if(Y1&&N.shown===L)N.shown=null;v(N,L),e1(N)}K(),U()})}function e1(N){if(N.hidden||N.shown===null||N.clipAfter)return;N.hidden=!0;for(let L of N.spec.replaces)N.region.architecture.replace(L,!0);if(N.spec.clip){let L=N.anchor.ground;N.clipBoxes??=N.spec.clip.boxes.map(([p,B1,Y1,e,D1,M1])=>[p,B1+L,Y1,e,D1+L,M1]),N.region.architecture.clip(N.spec.clip.model,N.clipBoxes,!0)}K()}let A2=new Map,p1=0,I1=!1,y=0,v1=250,y1=new r1.Matrix4,b1=0,Y2=()=>I1&&performance.now()-y<v1,Q2=globalThis.requestIdleCallback?(N)=>requestIdleCallback(N,{timeout:250}):(N)=>setTimeout(N,30);function W1(N){if(p1=0,o){let p=!Y2()&&N?.timeRemaining?Math.min(40,Math.max(8,N.timeRemaining())):8;if(J1(p)){if(J2)K2(...J2)}if(!p1&&(o||A2.size||!i1))p1=Q2(W1);return}let L=null;for(let[p,B1]of A2)if(!L||B1.priority>L[1].priority)L=[p,B1];if(!L){if(Y2()){p1=setTimeout(W1,Math.max(40,v1-(performance.now()-y)));return}if(K1())p1=Q2(W1);return}if(Y2()&&!L[0].prebuilt.has(L[1].far?"far":L[1].detail)&&!j1(L[0],L[1].detail,L[1].far)&&!(L[1].far&&C1(L[0]))){p1=setTimeout(W1,Math.max(40,v1-(performance.now()-y)));return}if(A2.delete(L[0]),f1(L[0],L[1].detail,L[1].far),A2.size||o||!i1)p1=Q2(W1)}let n1=new Set,i1=!1,$2=!1,N2=new r1.Ray,a=new r1.Vector3;function K1(){if(i1||!J2||o)return!1;let N=h2(),L=N.textureSize,p=N.landmarkAhead??0,B1=Math.min(N.landmarkDetail,1),Y1=J2[0];N2.origin.setFromMatrixPosition(Y1.matrixWorld),Y1.getWorldDirection(N2.direction);let e=Z.filter((U1)=>!(Date.now()<U1.failed)&&!U1.loading).map((U1)=>[Math.sqrt(N2.distanceSqToPoint(U1.box.getCenter(a))),U1]),D1=e.sort((U1,M2)=>U1[0]-M2[0]).map((U1)=>U1[1]),M1=e.map(([U1,M2])=>[U1/Math.max(M2.size,1),M2]).sort((U1,M2)=>U1[0]-M2[0]).slice(0,p).map((U1)=>U1[1]);if(n1.size>p){let U1=null,M2=-1;for(let P2 of n1){let A=P2.ahead;if(M1.includes(P2)||P2.target===A||P2.shown===A||P2.fade?.to===A||P2.fade?.from===A)continue;let x=N2.distanceSqToPoint(P2.box.getCenter(a));if(x>M2)M2=x,U1=P2}if(U1){let P2=U1.built.get(U1.ahead);if(P2)V.remove(P2),c8(P2),U1.built.delete(U1.ahead);U1.ahead=void 0,n1.delete(U1)}}let E1=D1.find((U1)=>U1.baked?.textureSize!==L&&U1.prebaked?.textureSize!==L),z1=M1.find((U1)=>!U1.built.has(B1)&&!U1.pending.has(B1));$2=!$2;let _1=z1&&($2||!E1)?z1:E1;if(_1){if(!_1.module)return _1.loading=!0,_1.spec.load().then((U1)=>{if(_1.module=U1.default,_1.loading=!1,!p1)p1=Q2(W1)}).catch((U1)=>{_1.loading=!1,_1.failed=Date.now()+30000,console.warn("Landmark module",_1.spec.id,U1)}),!0;if(_1===E1){let U1=d(_1,0,!0);if(U1)_1.prebaked=c(_1,U1)}else{let U1=d(_1,B1);if(U1)t1(_1,B1,U1,!0)}return!0}return i1=!0,!1}function T1(N,L,p,B1){if(j1(N,L,p)||p&&C1(N)){A2.delete(N),f1(N,L,p);return}if(N.shown===null&&N.hidden&&!N.fade){let Y1=[...N.built.keys()].filter((D1)=>D1!=="prev").sort((D1,M1)=>Math.abs(D1-L)-Math.abs(M1-L)),e=p&&m(N)?"far":Y1.length?Y1[0]:m(N)?"far":null;if(e!==null)N.target=e,v(N,e)}if(A2.set(N,{detail:L,far:p,priority:B1}),!p1)p1=Q2(W1)}function m1(N){if(N.shown===null)return;N.target=null;let L=h.delete(N);N.fade=null;for(let p of N.built.values())L||=p.visible,p.visible=!1,p.userData.fade?.value.set(0,1);if(N.baked)L=P(N,!1)||L;if(N.shown=null,L)U()}let J2=null;function K2(N,L,p){if(J2=[N,L,p],!y1.equals(N.matrixWorld)||N.zoom!==b1)y1.copy(N.matrixWorld),b1=N.zoom,y=performance.now(),i1=!1;O.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),M.setFromProjectionMatrix(O);let B1=h2();for(let Y1 of Z){if(!M.intersectsBox(Y1.box)){A2.delete(Y1),m1(Y1);continue}let e=Y1.size*L.clientHeight/p,D1=Y1.target??Y1.shown,M1=D1!==null&&D1!=="far",E1=e<=(M1?138.5:140),z1=Math.min(B1.landmarkDetail,e>(D1===2?515:520)?2:e>(M1?138.5:140)?1:0);if(Y1.module){T1(Y1,z1,E1,e);continue}if(Y1.loading||Date.now()<Y1.failed)continue;Y1.loading=!0,Y1.spec.load().then((_1)=>{if(Y1.module=_1.default,Y1.loading=!1,J2)K2(...J2)}).catch((_1)=>{Y1.loading=!1,Y1.failed=Date.now()+30000,console.warn("Landmark module",Y1.spec.id,_1)})}if(!p1&&!i1)p1=Q2(W1)}U8(()=>{let N=h2();i1=!1;for(let L of Z){for(let[p,B1]of L.built)if(p>N.landmarkDetail){if(V.remove(B1),c8(B1),L.built.delete(p),L.shown===p)L.shown=null}for(let p of L.pending.keys())if(p>N.landmarkDetail)L.pending.delete(p)}if(J2)K2(...J2)});let a1=new WeakMap;return{update:K2,motion(N){if(I1=N,!N&&!p1&&(A2.size||o||!i1))p1=Q2(W1)},bakes(){let N=0,L=new Set,p=[];for(let B1 of n1){let Y1=N;B1.built.get(B1.ahead)?.traverse((e)=>{if(!e.isMesh)return;if(!L.has(e.geometry)){L.add(e.geometry);for(let M1 of Object.values(e.geometry.attributes))N+=M1.array.byteLength;N+=e.geometry.index?.array.byteLength||0}let D1=e.material.uniforms?.map?.value;if(D1?.image&&!L.has(D1))L.add(D1),N+=D1.image.width*D1.image.height*4}),p.push(B1.spec.id+":"+((N-Y1)/1e6).toFixed(1))}return{done:i1,ahead:n1.size,aheadMB:+(N/1e6).toFixed(1),list:p.join(" "),prebaked:Z.filter((B1)=>B1.prebaked).length,baked:Z.filter((B1)=>B1.baked).length,total:Z.length,queued:A2.size,painting:Boolean(o)}},state(){let N=J2;if(!N)return[];return Z.filter((L)=>M.intersectsBox(L.box)).map((L)=>({id:L.spec.id,shown:L.shown,pixels:Math.round(L.size*N[1].clientHeight/N[2]),queued:A2.has(L),built:[...L.built.keys()],painting:o?.entry===L,hidden:L.hidden,batch:H[L.slot],fade:L.fade&&[L.fade.from,L.fade.to,L.fade.voxels||""].join(">"),levels:L.spec.replaces.map((p)=>L.region.architecture.level?.(p)).join(","),target:L.target,prebaked:Boolean(L.prebaked)}))},top(N){let L=Z.find((B1)=>B1.spec.place===N||B1.spec.replaces.includes(N)||B1.spec.clip?.model===N),p=L&&[...L.built.values()].find((B1)=>B1.visible);if(!p)return null;if(!a1.has(p))a1.set(p,new r1.Box3().setFromObject(p).max.y);return a1.get(p)},pick(N){let L=N.intersectObjects(V.children.filter((p)=>p.visible),!0);for(let p of L){let B1=p.object.userData.landmark;if(p.object.userData.batch){if(B1=Z[p.object.geometry.attributes.slot.getX(p.face.a)],!B1||H[B1.slot])continue}if(!B1)continue;let Y1=B1.spec.place||B1.spec.replaces[0]||B1.spec.clip?.model;if(Y1)return{id:Y1,distance:p.distance}}},group:V}}import*as W2 from"three";var Y7=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1208.2,-705.8],[1209.8,-488.2],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];var I0=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],A3=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],Q7=800,h3=f8+0.25,K7=globalThis.requestIdleCallback?($)=>requestIdleCallback($,{timeout:200}):($)=>setTimeout($,16),w8={...q1,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1},treeShadowSpan:{value:320},treeForce:{value:-1}},p3=1.3,H7=Math.log(1.15),_0=`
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
    float cards=treeForce<0.?1.-smoothstep(c,c*${p3},span):treeForce;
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
}`,O0=`
${$8}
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
}`;async function R6($){let J=await y2("art/3d/"+$,{read:"blob"});return new Response(J.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function q6($,J,Y){let U=J.templates[Y],X=U.vertexCount,B=U.vertexOffset*16,K=new DataView($),V=new Float32Array(X*3),M=new Int8Array(X*3),O=new Uint16Array(X*2),Z=new Uint8Array(X),W=new Uint8Array(X),H=new Uint8Array(X);for(let S=0;S<X;S++){let F=B+S*16;for(let j=0;j<3;j++)V[3*S+j]=K.getInt16(F+2*j,!0)/64,M[3*S+j]=K.getInt8(F+6+j);Z[S]=K.getUint8(F+9),O[2*S]=K.getUint16(F+10,!0),O[2*S+1]=K.getUint16(F+12,!0),W[S]=K.getUint8(F+14),H[S]=K.getUint8(F+15)}let G=new W2.BufferGeometry;return G.setAttribute("position",new W2.BufferAttribute(V,3)),G.setAttribute("normal",new W2.BufferAttribute(M,3,!0)),G.setAttribute("uv",new W2.BufferAttribute(O,2,!0)),G.setAttribute("kind",new W2.BufferAttribute(Z,1)),G.setAttribute("drop",new W2.BufferAttribute(W,1)),G.setAttribute("ao",new W2.BufferAttribute(H,1)),G.setIndex(new W2.BufferAttribute(new Uint16Array($,J.vertexBytes+U.indexOffset*2,U.indexCount),1)),G}function S6($){let J=$.attributes.kind.array,Y=$.attributes.position.array,U=$.index.array,D=[],X=[];for(let H=0;H<J.length;H++)if(J[H]===2)X.push(H);for(let H=0;H<U.length;H+=3)if(J[U[H]]===4)D.push(U[H],U[H+1],U[H+2]);if(X.length<8)return null;let B=0,K=0,V=X[0],M=X[0];for(let H of X){if(B+=Y[H*3],K+=Y[H*3+2],Y[H*3+1]>Y[V*3+1])V=H;if(Y[H*3+1]<Y[M*3+1])M=H}B/=X.length,K/=X.length;let O=[,,,,,,].fill(-1),Z=[,,,,,,].fill(-1);for(let H of X){if(H===V||H===M)continue;let G=Y[H*3]-B,S=Y[H*3+2]-K,F=G*G+S*S,j=Math.floor((Math.atan2(S,G)/Math.PI+1)*3)%6;if(F>Z[j])Z[j]=F,O[j]=H}let W=O.filter((H)=>H>=0);if(W.length<3)return null;for(let H=0;H<W.length;H++){let G=W[H],S=W[(H+1)%W.length];D.push(V,G,S,M,S,G)}return D}function j6($,J,Y){let X=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],B=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],K=[150,170,230,230,170,150],V=[0.5,0.75,0.5,0.6666666666666666],M=[],O=[],Z=[],W=[],H=[],G=[],S=[],F=[];for(let E of $){let q=0,R=Math.abs(Math.sin(E[0][0]*12.9898+E[0][1]*78.233)*43758.5453)%1;for(let k=0;k<E.length;k++){let[I,h]=E[k],[g,m]=E[Math.max(0,k-1)],[$1,u]=E[Math.min(E.length-1,k+1)],v=$1-g,l=u-m,_=Math.hypot(v,l)||1;if(v/=_,l/=_,k)q+=Math.hypot(I-g,h-m);let c=l,r=-v,b=J(I,h),o=V[0]+(V[1]-V[0])*Math.abs(q/4%2-1),d=M.length/3;if(X.forEach(([J1,C1],j1)=>{M.push(I+c*J1,b+C1,h+r*J1),O.push(Math.round(c*B[j1][0]*127),Math.round(B[j1][1]*127),Math.round(r*B[j1][0]*127)),Z.push(Math.round(o*65535),Math.round((V[2]+(V[3]-V[2])*j1/5)*65535)),W.push(2),H.push(0),G.push(K[j1]),S.push(6,R,1)}),k)for(let J1=0;J1<5;J1++){let C1=d-6+J1,j1=d+J1;F.push(C1,j1,C1+1,C1+1,j1,j1+1)}}}let j=new W2.BufferGeometry;j.setAttribute("position",new W2.BufferAttribute(new Float32Array(M),3)),j.setAttribute("normal",new W2.BufferAttribute(new Int8Array(O),3,!0)),j.setAttribute("uv",new W2.BufferAttribute(new Uint16Array(Z),2,!0)),j.setAttribute("kind",new W2.BufferAttribute(new Uint8Array(W),1)),j.setAttribute("drop",new W2.BufferAttribute(new Uint8Array(H),1)),j.setAttribute("ao",new W2.BufferAttribute(new Uint8Array(G),1)),j.setAttribute("treeInfo",new W2.BufferAttribute(new Float32Array(S),3)),j.setIndex(new W2.BufferAttribute(new Uint32Array(F),1)),j.computeBoundingSphere();let P=new W2.Mesh(j,Y);return P.renderOrder=h3,P.layers.enable(3),P}function E0($,J,Y,U,D,X,B=new Set,K=[]){let V=new W2.Group;$.add(V);let M=new Set(Y7.map(([a,K1])=>a+","+K1)),O=(a)=>$7.some(([K1,T1,m1])=>(a[1]-K1)**2+(a[2]-T1)**2<m1*m1),Z=[],W=[];J.forEach((a,K1)=>{if(!M.has(a[1]+","+a[2])&&!O(a)&&!B.has(a))Z.push(a),W.push(Number(D[K1])||0)});let H=new Uint8Array(Z.length),G=new Uint8Array(Z.length),S=new W2.ShaderMaterial({uniforms:w8,vertexShader:_0,fragmentShader:O0,side:W2.DoubleSide,defines:{INSTANCED:1,TREE_EQUAL:1},depthFunc:W2.EqualDepth,depthWrite:!1}),F=new W2.ShaderMaterial({uniforms:w8,vertexShader:_0,fragmentShader:O0,side:W2.DoubleSide,defines:{INSTANCED:1,TREE_PREPASS:1},colorWrite:!1}),j=new W2.ShaderMaterial({uniforms:w8,vertexShader:_0,fragmentShader:O0,side:W2.DoubleSide}),P=new W2.Object3D,E=new Map,q=new Map,R=!1,k,I=A3[h2().treeDetail]||A3[2],h=[],g=!1,m=null,$1=0,u=null,v=!1,l=()=>!h2().treeDetail;w8.treeClumps.value=l()?0:1;let _=new Set,c=0,r=0,b=0,o=0,d=new Map,J1=new Float32Array(Z.length),C1=(a)=>Math.abs(Math.round(a[1]*7+a[2]*13))%2,j1=(a)=>Math.abs(Math.sin(a[1]*12.9898+a[2]*78.233)*43758.5453)%1,f1=(a)=>{let[,K1,T1,m1]=a;return P.position.set(K1,U(K1,T1),T1),P.rotation.set(0,Math.abs(K1*19+T1*37)%6.28,0),P.scale.setScalar(m1),P.updateMatrix(),P.matrix};function t1(a){let K1=W[a];return K1===1?5:K1===2?7:K1===3?4:K1===4?2:K1===5?9:0}let e1=F8.then(()=>Promise.all([R6("trees-species.bin.gz"),y2("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((a)=>a.ok?a.json():null).catch(()=>null),z8(()=>H8("art/3d/tree-atlas.webp")),x8()])).then(([a,K1,T1,m1])=>{m1.flipY=!1,m1.anisotropy=4,m1.generateMipmaps=!0,m1.minFilter=W2.LinearMipmapLinearFilter,w8.treeAtlas.value=m1,w8.treeBark.value=K1.barkCells.map((e)=>new W2.Vector4(...e));let J2=new Map;J.forEach((e,D1)=>J2.set(e,D1)),Z.forEach((e,D1)=>{let M1=T1?.species?.[J2.get(e)];H[D1]=M1===void 0?t1(D1):parseInt(M1,36),G[D1]=T1?.paint?.[J2.get(e)]==="1"?16:0;let E1=T1?.scale?.[J2.get(e)];if(E1)Z[D1]=[e[0],e[1],e[2],E1]});let K2=Z.map((e)=>e[3]).sort((e,D1)=>e-D1),a1=K2[K2.length>>1]||1;Z.forEach((e,D1)=>{let M1=Math.abs(Math.sin(e[1]*39.3468+e[2]*11.135)*24634.6345)%1;J1[D1]=Math.min(1.1,Math.max(0.93,Math.sqrt(e[3]/a1)))*(0.97+0.15*M1)});let N=new Map,L=(e)=>{if(!N.has(e))N.set(e,q6(a,K1,e));return N.get(e)},p=(e,D1)=>{let M1=0,E1=0,z1=0,_1=e.map((g1)=>{let h1=L(I0[H[g1]]+(D1?"-farlow-":"-far-")+C1(Z[g1]));return M1+=h1.attributes.position.count,E1+=h1.index.count,h1.userData.coarse??=S6(h1)||Array.from(h1.index.array),z1+=h1.userData.coarse.length,h1}),U1=new Float32Array(M1*3),M2=new Int8Array(M1*3),P2=new Uint16Array(M1*2),A=new Uint8Array(M1),x=new Uint8Array(M1),z=new Uint8Array(M1),T=new Float32Array(M1*3),i=new Uint32Array(E1),G1=new Uint32Array(z1),A1=new Map,Z1=0,X1=0,V1=0;e.forEach((g1,h1)=>{let N1=_1[h1],H2=N1.attributes.position.count,u1=f1(Z[g1]).elements,Z2=N1.attributes.position.array,I2=N1.attributes.normal.array,S2=H[g1],G2=j1(Z[g1]);for(let O2=0,S1=3*Z1;O2<H2;O2++,S1+=3){let p2=Z2[3*O2],L2=Z2[3*O2+1],J8=Z2[3*O2+2];U1[S1]=u1[0]*p2+u1[4]*L2+u1[8]*J8+u1[12],U1[S1+1]=u1[1]*p2+u1[5]*L2+u1[9]*J8+u1[13],U1[S1+2]=u1[2]*p2+u1[6]*L2+u1[10]*J8+u1[14];let V8=I2[3*O2],j2=I2[3*O2+1],w2=I2[3*O2+2],i2=u1[0]*V8+u1[4]*j2+u1[8]*w2,L8=u1[1]*V8+u1[5]*j2+u1[9]*w2,H1=u1[2]*V8+u1[6]*j2+u1[10]*w2,O1=127/(Math.hypot(i2,L8,H1)||1);M2[S1]=Math.round(i2*O1),M2[S1+1]=Math.round(L8*O1),M2[S1+2]=Math.round(H1*O1),T[S1]=S2,T[S1+1]=G2,T[S1+2]=1}P2.set(N1.attributes.uv.array,Z1*2),A.set(N1.attributes.kind.array,Z1),x.set(N1.attributes.drop.array,Z1),z.set(N1.attributes.ao.array,Z1);for(let O2=0;O2<N1.index.count;O2++)i[X1+O2]=N1.index.array[O2]+Z1;for(let O2 of N1.userData.coarse)G1[V1++]=O2+Z1;A1.set(g1,{start:Z1,count:H2,template:N1}),Z1+=H2,X1+=N1.index.count});let F1=new W2.BufferGeometry;F1.setAttribute("position",new W2.BufferAttribute(U1,3)),F1.setAttribute("normal",new W2.BufferAttribute(M2,3,!0)),F1.setAttribute("uv",new W2.BufferAttribute(P2,2,!0)),F1.setAttribute("kind",new W2.BufferAttribute(A,1)),F1.setAttribute("drop",new W2.BufferAttribute(x,1)),F1.setAttribute("ao",new W2.BufferAttribute(z,1)),F1.setAttribute("treeInfo",new W2.BufferAttribute(T,3)),F1.setIndex(new W2.BufferAttribute(i,1));let k1=new W2.Mesh(F1,j);k1.renderOrder=h3,k1.layers.enable(3),k1.userData.full=F1.index,k1.userData.coarse=new W2.BufferAttribute(G1,1),F1.computeBoundingSphere();for(let g1 of A1.values())g1.mesh=k1;return{mesh:k1,refs:A1}},B1=()=>{let e=new Map;return Z.forEach((D1,M1)=>{let E1=[Math.floor(D1[1]/Q7),Math.floor(D1[2]/Q7)].join("/");if(!e.has(E1))e.set(E1,[]);e.get(E1).push(M1)}),[...e.values()]},Y1=(e,D1)=>{for(let M1 of h)V.remove(M1),M1.geometry.dispose();h=[],E.clear(),g=D1,m=null;for(let{mesh:M1,refs:E1}of e){if(v)M1.geometry.setIndex(M1.userData.coarse);V.add(M1),h.push(M1);for(let[z1,_1]of E1)E.set(z1,_1)}for(let M1 of I1)A2(M1,!1);for(let M1 of _)if(d.has(M1))Y2(M1,d.get(M1));else A2(M1,!1)};if(u=(e,D1=!1)=>{let M1=++$1,E1=B1();if(!D1){Y1(E1.map((U1)=>p(U1,e)),e);return}let z1=[];m=e;let _1=()=>{if(M1!==$1){for(let U1 of z1)U1.mesh.geometry.dispose();return}if(z1.push(p(E1[z1.length],e)),z1.length<E1.length){K7(_1);return}Y1(z1,e),Y()};K7(_1)},u(l()),K.length)V.add(j6(K,U,j));for(let e of I0)for(let D1 of[0,1]){let M1=e+"-near-"+D1,E1=L(M1).clone();E1.setAttribute("treeInfo",new W2.InstancedBufferAttribute(new Float32Array(Math.max(3*A3[2].count,I.count)*3),3));let z1=new W2.InstancedMesh(E1,S,Math.max(3*A3[2].count,I.count));z1.renderOrder=h3,z1.layers.enable(3),z1.count=0,z1.frustumCulled=!1;let _1=new W2.InstancedMesh(E1,F,z1.instanceMatrix.count);_1.instanceMatrix=z1.instanceMatrix,_1.renderOrder=h3-0.01,_1.layers.enable(3),_1.count=0,_1.visible=!1,_1.frustumCulled=!1,z1.userData.pre=_1,V.add(_1,z1),q.set(M1,z1)}if(R=!0,Y(),X?.(),p1)v1(p1);if(k)Q2(...k)}).catch((a)=>console.warn("Trees",a));function A2(a,K1){let{mesh:T1,start:m1,count:J2}=E.get(a),K2=T1.geometry.attributes.kind,a1=E.get(a).kinds??=K2.array.slice(m1,m1+J2);if(K1)K2.array.set(a1,m1);else K2.array.fill(9,m1,m1+J2);K2.addUpdateRange(m1,J2),K2.needsUpdate=!0}let p1=null,I1=new Set,y=(a)=>{let K1=a[1]-p1.x,T1=a[2]-p1.z,m1=K1*p1.dx+T1*p1.dz;return m1>-(p1.back??p1.r)&&m1<p1.length&&Math.abs(K1*p1.dz-T1*p1.dx)<p1.r+3.4*a[3]};function v1(a){if(p1=a,!R)return;for(let K1 of I1)if(!_.has(K1))A2(K1,!0);if(I1=new Set,p1)Z.forEach((K1,T1)=>{if(y(K1)){if(I1.add(T1),!_.has(T1))A2(T1,!1)}});if(c=0,k)Q2(...k);Y()}let y1=(a)=>Math.max(1,Math.round(I.span*J1[a])),b1=1.24;function Y2(a,K1){let{mesh:T1,start:m1,count:J2}=E.get(a),K2=T1.geometry.attributes.treeInfo,a1=K1?-K1:1;for(let N=m1;N<m1+J2;N++)K2.array[3*N+2]=a1;K2.addUpdateRange(3*m1,3*J2),K2.needsUpdate=!0}function Q2(a,K1,T1=k?.[2]){if(k=[a.clone(),K1,T1],!R)return;let{flat:m1,radius:J2}=I,K2=T1?Math.sin(T1.azimuth):0,a1=T1?Math.cos(T1.azimuth):0,N=T1?Math.sin(T1.pitch):1,L=T1?Math.cos(T1.pitch):0,p=T1&&!m1?(z)=>{let T=z[1]-a.x,i=z[2]-a.z;return Math.hypot(T*a1-i*K2,(T*K2+i*a1)*N-5.5*z[3]*L)}:(z)=>Math.hypot(z[1]-a.x,z[2]-a.z),B1=12+0.2*K1,Y1=K1*(T1?.aspect||1)/2,e=K1/2,D1=T1&&!m1?(z)=>{let T=z[1]-a.x,i=z[2]-a.z;return Math.max(0,Math.abs(T*a1-i*K2)-Y1,Math.abs((T*K2+i*a1)*N-5.5*z[3]*L)-e)}:()=>0,M1=I.span*b1*p3,E1=m1?()=>K1<=I.span:(z)=>K1<M1*(_.has(z)?1.5:1.25),z1=T1?.aspect||1,_1=T1&&!m1?(z)=>{let T=z[1]-a.x,i=z[2]-a.z;return Math.max(Math.abs(T*a1-i*K2)/z1,Math.abs((T*K2+i*a1)*N-5.5*z[3]*L))}:p,U1=Z.map((z,T)=>[m1?p(z):_1(z),T,D1(z)]).filter(([z,T,i])=>!I1.has(T)&&E1(T)&&(!m1||z<J2)&&i<(_.has(T)?2*B1:B1)).sort((z,T)=>_.has(T[1])-_.has(z[1])||z[0]-T[0]),M2=U1.filter((z)=>z[2]===0);b=M2.length,U1.length=Math.min(U1.length,3*I.count);let P2=(z)=>(z[1]-a.x)*K2+(z[2]-a.z)*a1;U1.sort(T1&&!m1?(z,T)=>P2(Z[T[1]])-P2(Z[z[1]]):(z,T)=>z[0]-T[0]);let A=new Set(U1.map(([,z])=>z));if(!m1){let z=Math.exp(Math.round(Math.log(K1)/H7)*H7),T=w8.treeShadowSpan.value;if(z!==T){let i=(G1)=>[...d.values()].some((A1)=>G1>A1&&G1<A1*p3);if(w8.treeShadowSpan.value=z,i(T)||i(z))r++,Y()}}if(Math.abs(K1-c)<c*0.12&&A.size===_.size&&[...A].every((z)=>_.has(z)))return;for(let z of _)if(!A.has(z)){if(d.has(z))Y2(z,0),d.delete(z);A2(z,!I1.has(z))}for(let z of q.values())z.count=0,z.visible=!1;let x=new Set;for(let[z,T]of U1){let i=Z[T],G1=q.get(I0[H[T]]+"-near-"+C1(i)),A1=G1.geometry.attributes.treeInfo;if(G1.count>=G1.instanceMatrix.count)continue;let Z1=I.detail;if(m1){if(!_.has(T))A2(T,!1)}else{let X1=y1(T),V1=_.has(T)?d.get(T):void 0,F1=Math.max(1,Math.floor(K1/p3)),k1=V1??X1;if(V1===void 0&&F1<X1&&c>0)k1=F1,W1.add(T);if(d.get(T)!==k1)Y2(T,k1),d.set(T,k1);Z1+=2+k1,n1.set(T,[G1,G1.count])}G1.visible=!0,x.add(T),A1.setXYZ(G1.count,H[T]+G[T],j1(i),Z1),A1.needsUpdate=!0,G1.setMatrixAt(G1.count++,f1(i)),G1.instanceMatrix.needsUpdate=!0}for(let z of _)if(!x.has(z)&&A.has(z)){if(d.has(z))Y2(z,0),d.delete(z);A2(z,!0)}for(let z of q.values())z.userData.pre.count=z.count,z.userData.pre.visible=z.visible;if(o=M2.filter((z)=>!x.has(z[1])).length,_=x,c=K1,r++,Y(),W1.size&&!$2)$2=setTimeout(N2,i1)}let W1=new Set,n1=new Map,i1=60,$2=0;function N2(){$2=0;let a=k?.[1];for(let K1 of W1){let T1=n1.get(K1);if(!_.has(K1)||!T1||!a){W1.delete(K1);continue}let m1=y1(K1),J2=d.get(K1)??m1,K2=J2>=a?m1:Math.min(m1,Math.max(J2+1,Math.round(J2*1.04)));if(K2>=m1)K2=m1,W1.delete(K1);Y2(K1,K2),d.set(K1,K2);let[a1,N]=T1,L=a1.geometry.attributes.treeInfo;L.setZ(N,I.detail+2+K2),L.needsUpdate=!0}if(W1.size)$2=setTimeout(N2,i1);else r++;Y()}if(U8((a,K1)=>{I=A3[K1.treeDetail]||A3[2],c=0,w8.treeClumps.value=K1.treeDetail>0?1:0;let T1=!K1.treeDetail;if(u){if(T1===g)$1++,m=null;else if(T1!==m)u(T1,!0)}if(k)Q2(...k)}),/(?:^|[#&?])debug\b/.test(location.hash+location.search))globalThis.__trees={uniforms:w8,stats:()=>({kept:Z.length,shown:_.size,wanted:b,hullIn:o,rising:W1.size,fading:d.size,shadowSpan:w8.treeShadowSpan.value,c:[...d.values()].sort((a,K1)=>a-K1)})};return{group:V,update:Q2,get version(){return r},loaded:e1.then(()=>{},()=>{}),coarse(a){if(a===v)return;v=a;for(let K1 of h)K1.geometry.setIndex(a?K1.userData.coarse:K1.userData.full)},cut(a){if(a!==p1&&(a||p1))v1(a)},season(a,K1){if(K1!==void 0)w8.treeDay.value=K1},renderShadow(a,K1,T1){if(!R)return;let m1=T1.layers.mask,J2=K1.background,K2=a.autoClear;w8.treeDepth.value=1,T1.layers.set(3),K1.background=null,a.autoClear=!1,a.render(K1,T1),w8.treeDepth.value=0,T1.layers.mask=m1,K1.background=J2,a.autoClear=K2}}}var B7=()=>Y8.tier!=="low",z6="2",m3=new Map;function k6($,J){if(!m3.has($))m3.set($,y2($+"facade-layout.json"+V7(J),{tries:3}).catch((Y)=>{throw m3.delete($),Y}));return m3.get($)}var V7=($)=>($?$+"&":"?")+"atlas="+z6;async function A0($,J,Y,U){let D=["colour"+Y,"mask"+Y,...$.includes("tsinghua")?[]:["sky"]],[X,...B]=await Promise.all([k6($,J),...D.map((K)=>z8(()=>H8($+"facade-"+K+".webp"+V7(J),{priority:U}),{tries:3}))]);for(let K of B)K.anisotropy=4;return{textures:B,layout:X}}var W7="orbit-worker.js?v=overview11";async function F0($,J){let Y=globalThis.campusWorkers?.pop()||null;if(!Y&&typeof Worker==="function")Y=new Worker(W7),Y.onerror=(Z)=>{Z.preventDefault?.(),Y.failed=!0};let U=await J,D=U.geometryRevision?"?v="+encodeURIComponent(U.geometryRevision):"",X=$+"campus.bin.gz"+D,B=()=>y2(X,{read:"blob",options:{cache:"reload"},tries:3}),K=U3($+"campus-first.bin.gz"),V=y2(K||X,{read:"blob",fetcher:D8}).then((Z)=>({blob:Z}),(Z)=>({error:Z}));return{catalog:U,geometry:V,appearance:()=>A0($,D,"-preview").then((Z)=>({atlas:Z,full:!1}),()=>A0($,D,"").then((Z)=>({atlas:Z,full:!0}))).catch((Z)=>{return console.warn("Building appearance",$,Z),null}),revision:D,reload:B,full:K?()=>y2(X,{read:"blob",tries:3}):null,worker:Y}}function w6($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function P0($,J,Y,U,D,X,B,K,V=()=>""){let{catalog:M,revision:O}=J,Z=M.models,W=h5($,M,B,X,Y),H=new Uint8Array(Z.length),G=new L1.DataTexture(H,Z.length,1,L1.RedFormat,L1.UnsignedByteType);G.needsUpdate=!0;let S=new L1.TextureLoader,F=()=>Y8.tier==="low"?1:4,j=S.load("art/3d/materials-preview.webp",Y);j.anisotropy=F();let P=new L1.DataTexture(Uint8Array.from(Z.flatMap((C)=>[X0[C.id]||0,Math.round(255*w6(V(C.id)))])),Z.length,1,L1.RGFormat);P.needsUpdate=!0;let E=(C)=>Z.flatMap((f)=>f[C]?[...f[C].map((n)=>Math.min(255,Math.round(n*128))),255]:[0,0,0,0]),q=Z.flatMap((C)=>C.roofSw!==void 0?[C.roofSw,0,0,255]:[0,0,0,0]),R=new L1.DataTexture(Uint8Array.from([...E("tone"),...E("roofTone"),...q]),Z.length,3,L1.RGBAFormat);R.needsUpdate=!0;let k=!1,I=!1,h=Z.some((C)=>X0[C.id]),g={...X,...T5,...d5(Z,B),finishes:{value:P},tones:{value:R},masonry:{value:j},masonryReady:{value:0},palette:{value:j},paletteNormal:{value:j},paletteDetail:{value:0},visibility:{value:G},count:{value:Z.length},clipLo:{value:Array.from({length:8},()=>new L1.Vector3)},clipHi:{value:Array.from({length:8},()=>new L1.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},m=new Float32Array(Z.length*8),$1=new Set(t8.flatMap((C)=>C.replaces||[]));for(let[C,f]of Z.entries())m.set(f.bounds.slice(0,3),C*8),m[C*8+3]=$1.has(f.id)?1:0,m.set(f.bounds.slice(3).map((n,t)=>Math.max(0.01,n-f.bounds[t])),C*8+4);let u=new L1.DataTexture(m,2,Z.length,L1.RGBAFormat,L1.FloatType);u.needsUpdate=!0,Object.assign(g,{boxTexture:{value:u},facadeCrisp:{value:B7()},faceColour:{value:j},faceMask:{value:j},faceSky:{value:j},faceColourPrev:{value:j},faceMaskPrev:{value:j},faceSwap:{value:1},faceSkyWeight:{value:new L1.Vector2(0,0)},faceReady:{value:0},faceRects:{value:j},faceGutter:{value:2},faceAtlas:{value:new L1.Vector2(1,1)}});let v=new Map;U8(()=>{g.facadeCrisp.value=B7(),v.clear(),j.anisotropy=F(),j.needsUpdate=!0,Y()});function l(C,f,n){if(Date.now()<(v.get(C)||0))return;v.set(C,1/0),H8(f,{priority:"low",flipY:!0}).then((t)=>{if(_1){t.dispose();return}t.anisotropy=F(),n(t),Y()},()=>v.set(C,Date.now()+30000))}let _=!1,c=0;function r(C){if(C.value>0)return;let f=performance.now();C.value=0.001;let n=(t)=>{if(_1)return;let x1=Math.min(1,Math.max(0,(t-f)/450));if(C.value=Math.max(0.001,1-(1-x1)*(1-x1)*(1-x1)),Y(),x1<1)requestAnimationFrame(n)};requestAnimationFrame(n)}function b({textures:[C,f,n],layout:t}){if(g.faceReady.value){if(g.faceColourPrev.value!==j)g.faceColourPrev.value.dispose(),g.faceMaskPrev.value.dispose();if(g.faceColourPrev.value=g.faceColour.value,g.faceMaskPrev.value=g.faceMask.value,g.faceSky.value!==j)g.faceSky.value.dispose();let x1=performance.now(),w1=[g.faceColour.value,g.faceMask.value];g.faceSwap.value=0;let l1=(T2)=>{if(_1)return;let X2=Math.min(1,Math.max(0,(T2-x1)/450));if(g.faceSwap.value=1-(1-X2)*(1-X2)*(1-X2),Y(),X2<1)return requestAnimationFrame(l1);if(g.faceColourPrev.value===w1[0]){for(let F2 of w1)F2.dispose();g.faceColourPrev.value=g.faceMaskPrev.value=j}};requestAnimationFrame(l1)}if(g.faceRects.value===j){let x1=new Map(t.ids.map((T2,X2)=>[T2,X2])),w1=new Float32Array(Z.length*20);for(let[T2,X2]of Z.entries()){let F2=x1.get(X2.id);if(F2!==void 0)w1.set(t.rects.slice(F2*20,F2*20+20),T2*20)}let l1=new L1.DataTexture(w1,5,Z.length,L1.RGBAFormat,L1.FloatType);l1.needsUpdate=!0,g.faceRects.value=l1,g.faceAtlas.value.set(...t.size),g.faceGutter.value=t.gutter}g.faceColour.value=C,g.faceMask.value=f,g.faceSky.value=n||j,r(g.faceReady)}function o(C,f=!1){let n=C?B.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(f)n.SOLID=1;return new L1.ShaderMaterial({side:L1.DoubleSide,uniforms:g,defines:n,vertexShader:`
        attribute vec4 tint; attribute float owner;
        uniform sampler2D visibility,finishes,boxTexture,tones; varying float nearWeight; uniform float count; varying float finish,aboveBase,occupancy;
        varying vec4 wallTone,roofTone;
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;varying float roofSw,landmarked;
        #else
        attribute vec4 roofNormal;varying vec4 vRoof;
        #endif
        varying vec3 world; varying vec4 paint; varying float vOwner;
        #ifdef FACADES
        ${l5}
        #endif
        void main(){
          world=position; paint=tint; vOwner=owner;
          #ifdef FACADES
          facadeFetch(owner,count);
          #endif
          nearWeight=texture2D(visibility,vec2((owner+.5)/count,.5)).r;
          vec2 finishRow=texture2D(finishes,vec2((owner+.5)/count,.5)).rg;
          finish=finishRow.r*255.;occupancy=finishRow.g;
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
        ${$8}
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;varying float roofSw,landmarked;
        uniform float facadeCrisp;
        #else
        varying vec4 vRoof;
        #endif
        ${R5}
        #ifdef FACADES
        ${o5}
        #endif
        varying vec3 world; varying vec4 paint;varying float finish,aboveBase,occupancy; uniform sampler2D districtTex,masonry;uniform float masonryReady;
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
            outColor+=paneShare*envDark*mix(occupied,occupancy,blur)*(1.+2.3*distant)*windowLight;
          }
          if(fadeCut || clipCut)discard;
          gl_FragColor=vec4(outColor,frameAlpha(world.y));
        }`})}let d=o(!0),J1=o(!1),C1=o(!0,!0),j1=o(!1,!0);N0(J1),N0(j1);let f1=!1,t1=!1,e1=null;function A2(){if(t1||_1)return;t1=!0;let C=new L1.BufferGeometry;C.setAttribute("position",new L1.Float32BufferAttribute(new Float32Array(9),3)),C.setAttribute("tint",new L1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),C.setAttribute("owner",new L1.Float32BufferAttribute(new Float32Array(3),1)),C.setAttribute("roofNormal",new L1.Int8BufferAttribute(new Int8Array(12),4,!0));let f=new L1.Group;f.add(new L1.Mesh(C,j1),new L1.Mesh(C,C1));for(let n of f.children)n.frustumCulled=!1;i8(f,()=>{if(C.dispose(),_1)return;f1=!0,I1(),Y()})}let p1=()=>new Set(A.map((C)=>C.owner));function I1(){if(!f1)return;let C=p1(),f=new Set;for(let w1 of u1.keys())f.add(w1);let n=(w1,l1)=>{let T2=!f.has(w1)&&H[w1]===255,X2=T2&&!C.has(w1)?j1:T2?y1(w1,l1):J1;if(!Array.isArray(X2)&&l1.geometry.groups.length)l1.geometry.clearGroups(),l1.geometry.userData.splitKey=null;if(l1.material!==X2){l1.material=X2;let F2=Array.isArray(X2)?J1:X2;for(let v2 of l1.children)if(v2.material===J1||v2.material===j1)v2.material=F2}};for(let[w1,l1]of $2)n(w1,l1);let t=S1?.requested();if(t!=null&&S1.showing(t))for(let w1 of S1.meshes())n(t,w1);let x1=(w1)=>f.has(w1)||C.has(w1);if(e1)for(let[w1,l1]of i1.entries())v1(l1,e1[w1],x1);if(T)v1(T,null,x1,f.size+C.size)}let y=[C1,d];function v1(C,f,n,t){let x1=C.geometry,w1=C1,l1=null,T2=f?f.some(n):t>0;if(T2&&!Z1.size)w1=d;else if(T2){w1=y,l1=[];let X2=(F2,v2)=>{let z2=Z1.get(F2);if(!z2||!z2[1])return;let B2=l1.at(-1);if(B2&&B2[2]===v2&&B2[0]+B2[1]===z2[0])B2[1]+=z2[1];else l1.push([z2[0],z2[1],v2])};if(f)for(let F2 of f)X2(F2,n(F2)?1:0);else for(let F2 of Z1.keys())X2(F2,n(F2)?1:0)}if(!l1&&!x1.groups.length){C.material=w1;return}if(x1.clearGroups(),l1)for(let[X2,F2,v2]of l1)x1.addGroup(X2,F2,v2);C.material=w1}function y1(C,f){let n=A.slice(0,8).filter((l1)=>l1.owner===C).map((l1)=>l1.box),t=n.map((l1)=>l1.join(",")).join(";"),x1=f.geometry,w1=f.userData.split;if(w1?.key!==t){let l1=x1.getAttribute("position").array,T2=x1.index?.array,X2=T2?T2.length:x1.getAttribute("position").count,v2=[],z2=-1,B2=0,Z8=(o2)=>{if(z2>=0&&z2<2&&o2>B2)v2.push([B2,o2-B2,z2])};for(let o2=0;o2<X2/3;o2++){let O8=T2?T2[o2*3]*3:o2*9,W8=T2?T2[o2*3+1]*3:o2*9+3,N8=T2?T2[o2*3+2]*3:o2*9+6,d8=!0,X3=!1;for(let m2 of n){let l8=!1,Y3=!0;for(let Q8=0;Q8<3;Q8++){let S8=l1[O8+Q8],s2=l1[W8+Q8],e8=l1[N8+Q8];if(S8<m2[Q8]-0.01&&s2<m2[Q8]-0.01&&e8<m2[Q8]-0.01||S8>m2[Q8+3]+0.01&&s2>m2[Q8+3]+0.01&&e8>m2[Q8+3]+0.01)l8=!0;if(!(Math.min(S8,s2,e8)>m2[Q8]+0.01&&Math.max(S8,s2,e8)<m2[Q8+3]-0.01))Y3=!1}if(Y3){X3=!0;break}if(!l8)d8=!1}let s1=X3?z2===1?1:2:d8?0:1;if(s1!==z2)Z8(o2*3),z2=s1,B2=o2*3}Z8(X2);let T8=[];for(let o2 of v2){let O8=o2[2]===0&&o2[1]<3000?[o2[0],o2[1],1]:o2,W8=T8.at(-1);if(W8&&W8[2]===O8[2]&&O8[0]-W8[0]-W8[1]<=(O8[2]===1?3000:0))W8[1]=O8[0]+O8[1]-W8[0];else T8.push([...O8])}w1=f.userData.split={key:t,groups:T8,materials:w1?.materials||[j1,J1]}}if(x1.userData.splitKey!==t||!x1.groups.length){x1.clearGroups();for(let[l1,T2,X2]of w1.groups)x1.addGroup(l1,T2,X2);x1.userData.splitKey=t}return w1.materials}let b1=new L1.BufferGeometry;b1.setAttribute("position",new L1.Float32BufferAttribute(new Float32Array(9),3)),b1.setAttribute("tint",new L1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),b1.setAttribute("owner",new L1.Float32BufferAttribute(new Float32Array(3),1));let Y2=new L1.Mesh(b1,d);Y2.frustumCulled=!1,$.add(Y2);let Q2,W1=null,n1=0,i1=[],$2=new Map,N2=new Map,a=new L1.Vector3,K1=new L1.Matrix4,T1=new L1.Frustum,m1=new L1.Frustum,J2=new L1.Frustum,K2=new L1.Matrix4,a1=new L1.Vector3,N=new L1.Vector2,L=Z.map((C)=>new L1.Box3(new L1.Vector3(...C.bounds.slice(0,3)),new L1.Vector3(...C.bounds.slice(3)))),p=L.map((C)=>C.getSize(new L1.Vector3).length()),B1=new Map,Y1=3,e=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),D1=new Set,M1=[],E1=[],z1=new Set,_1=!1,U1=!1,M2=new Float64Array(Z.length),P2=new Set,A=[],x=new Set;for(let C=0;C<Z.length;C++){let f=Z[C],n=Math.floor(f.origin[0]/180)+","+Math.floor(f.origin[2]/180);if(!N2.has(n))N2.set(n,[]);N2.get(n).push({index:C,origin:f.origin,count:f.count,offset:f.offset,retint:f.retint,bounds:f.bounds})}function z(C,f){let n=new L1.BufferGeometry;if(n.setAttribute("position",new L1.BufferAttribute(C.position,3)),n.setAttribute("tint",new L1.BufferAttribute(C.tint,4,!0)),n.setAttribute("owner",new L1.BufferAttribute(C.owner,1)),C.roof)n.setAttribute("roofNormal",new L1.BufferAttribute(C.roof,4,!0));if(C.index)n.setIndex(new L1.BufferAttribute(C.index,1));if(C.box&&C.box[0]<=C.box[3]){let x1=C.box;n.boundingBox=new L1.Box3(new L1.Vector3(x1[0],x1[1],x1[2]),new L1.Vector3(x1[3],x1[4],x1[5])),n.boundingSphere=n.boundingBox.getBoundingSphere(new L1.Sphere)}else i5(n,C.position);let t=new L1.Mesh(n,f);if(t.renderOrder=f8,f===d)t.layers.enable(2),$.add(t);else i8(t,()=>{if(!t.userData.gone)$.add(t),Y()});return t}let T=null,i=!1;function G1(C,f,n){let t=new L1.BufferGeometry;t.setAttribute("position",new L1.BufferAttribute(C.position,3)),t.setAttribute("tint",new L1.BufferAttribute(C.tint,4,!0)),t.setAttribute("owner",new L1.BufferAttribute(C.owner,1));let x1=C.position;for(let[l1,[T2,X2]]of f.entries()){let F2=new L1.BufferGeometry;for(let B2 of["position","tint","owner"])F2.setAttribute(B2,t.getAttribute(B2));F2.setDrawRange(T2,X2);let v2=F2.boundingBox=new L1.Box3;if(n&&X2)v2.min.fromArray(n,l1*6),v2.max.fromArray(n,l1*6+3);else for(let B2=T2;B2<T2+X2;B2++)v2.expandByPoint(a.set(x1[B2*3],x1[B2*3+1],x1[B2*3+2]));F2.boundingSphere=v2.getBoundingSphere(new L1.Sphere);let z2=new L1.Mesh(F2,d);z2.renderOrder=f8,z2.layers.enable(2),$.add(z2),i1.push(z2)}let w1=[...N2.values()];if(w1.length===f.length)e1=w1.map((l1)=>l1.map((T2)=>T2.index));if(n){t.boundingBox=new L1.Box3;for(let l1 of i1)t.boundingBox.union(l1.geometry.boundingBox);t.boundingSphere=t.boundingBox.getBoundingSphere(new L1.Sphere)}else t.computeBoundingBox(),t.computeBoundingSphere();T=new L1.Mesh(t,d),T.renderOrder=f8,T.visible=!1,$.add(T);for(let l1 of P2)F1(l1,!0);for(let l1 of new Set(A.map((T2)=>T2.owner)))g1(l1)}let A1=new Map,Z1=new Map;function X1(C=(f)=>Z[f].count){Z1.clear();let f=0;for(let n of N2.values())for(let t of n){let x1=C(t.index);Z1.set(t.index,[f,x1*3]),f+=x1*3}}X1();function V1(C,f){let[n,t]=Z1.get(f);C.addUpdateRange(n*3,t*3),C.needsUpdate=!0}function F1(C,f){if(!T)return;let n=T.geometry.getAttribute("position"),t=n.array,[x1,w1]=Z1.get(C);if(f&&!A1.has(C)){if(!w1)return;A1.set(C,t.slice(x1*3,(x1+w1)*3));for(let l1=x1+1;l1<x1+w1;l1++)t.copyWithin(l1*3,x1*3,x1*3+3);V1(n,C)}else if(!f&&A1.has(C))t.set(A1.get(C),x1*3),A1.delete(C),V1(n,C)}let k1=new Map;function g1(C){if(!T)return;let f=T.geometry.getAttribute("position"),n=f.array,t=k1.get(C);if(t)t.idx.forEach((X2,F2)=>n.set(t.keep.subarray(F2*3,F2*3+3),X2*3)),k1.delete(C);let x1=A.filter((X2)=>X2.owner===C).map((X2)=>X2.box),w1=[],[l1,T2]=Z1.get(C);if(x1.length)for(let X2=l1;X2<l1+T2;X2+=3){let F2=(n[X2*3]+n[X2*3+3]+n[X2*3+6])/3,v2=(n[X2*3+1]+n[X2*3+4]+n[X2*3+7])/3,z2=(n[X2*3+2]+n[X2*3+5]+n[X2*3+8])/3;if(x1.some((B2)=>F2>B2[0]&&F2<B2[3]&&v2>B2[1]&&v2<B2[4]&&z2>B2[2]&&z2<B2[5]))w1.push(X2,X2+1,X2+2)}if(w1.length){let X2=new Float32Array(w1.length*3);w1.forEach((F2,v2)=>X2.set(n.subarray(F2*3,F2*3+3),v2*3));for(let F2=0;F2<w1.length;F2+=3){let v2=w1[F2]*3;for(let z2 of[w1[F2+1],w1[F2+2]])n.set(n.subarray(v2,v2+3),z2*3)}k1.set(C,{idx:w1,keep:X2})}V1(f,C)}let h1=new Set,N1=0,H2=null,u1=new Map,Z2=[];function I2(C,f){return C.elapsed=(C.elapsed||0)+(C.last===void 0?0:Math.min(50,Math.max(0,f-C.last))),C.last=f,C.elapsed}function S2(C){N1=0,Z2.length=0,$.updateMatrixWorld();for(let[f,n]of u1){Z2.push(L[f].clone().applyMatrix4($.matrixWorld));let t=Math.min(1,I2(n,C)/(n.duration||200));if(H[f]=Math.round(n.from+(n.to-n.from)*t),t===1){if(u1.delete(f),!n.to&&$2.has(f))$2.get(f).visible=!1;n.done?.()}}if(G.needsUpdate=!0,I1(),Y.damage)Y.damage(Z2);else Y();if(u1.size)N1=requestAnimationFrame(S2)}function G2(C,f,n=0){if(P2.has(C))return;let t=f?255:0;if(u1.get(C)?.to===t||!u1.has(C)&&H[C]===t)return;if(n&&!t){if(u1.delete(C),H[C]=0,G.needsUpdate=!0,I1(),n>1)Y();return}if(u1.set(C,{from:H[C],to:t,start:performance.now(),duration:200}),I1(),!N1)N1=requestAnimationFrame(S2)}function O2(){I1();for(let C of h1){let f=$2.get(C);if(f)f.visible=!S1.showing(C);let n=f||S1.showing(C)?255:0;G2(C,n!==0)}Y()}let S1=p5(Z,O,(C)=>z(C,J1),(C)=>{C.userData.gone=!0,$.remove(C),C.geometry.dispose()},O2);function p2(C){let f=$2.get(C);if(!f)return;f.userData.gone=!0,$.remove(f),f.geometry.dispose();for(let n of f.children)n.geometry.dispose();$2.delete(C),H[C]=0,G.needsUpdate=!0}function L2(){if(!K()||!U1||_1)return;while(D1.size<Y1){let C=(t)=>!$2.has(t)&&!z1.has(t)&&!D1.has(t),f=M1.find(C)??E1.find(C);if(f===void 0)return;D1.add(f);let n=Z[f];Q2.postMessage({key:f,url:B+"models/"+n.file+".bin.gz"+O,roofs:!0,glazing:!0,groups:[[{index:f,origin:n.origin,offset:0,count:n.detail,retint:n.retint}]]})}}function J8(C){if(_1||U1)return;if(++n1>=3){console.error(B+"campus.bin.gz",C),D();return}J.full=null,console.warn("Retrying overview",B,C),setTimeout(()=>{if(_1)return;J.reload().then((f)=>{W1={...W1,compressed:f},Q2.postMessage(W1)},(f)=>{console.error(B+"campus.bin.gz",f),D()})},c3(n1))}function V8(){if(J.worker?.failed)J.worker.terminate();Q2=J.worker&&!J.worker.failed?J.worker:new Worker(W7),J.worker=null,Q2.onmessage=w2,Q2.onerror=(C)=>{if(C.preventDefault?.(),Q2.terminate(),_1)return;if(++j2>=3){console.error("Geometry worker",B,C.message),D();return}setTimeout(()=>{if(_1)return;if(V8(),D1.clear(),!U1&&W1)Q2.postMessage(W1);else L2();if(i2&&!L8)K3.then(O1)},c3(j2))}}let j2=0;function w2({data:C}){if(_1)return;if(C.error){if(C.key==="base"){J8(C.error);return}if(C.key==="full"){E2(C.error);return}let f=C.key,n=(B1.get(f)||0)+1;if(B1.set(f,n),z1.add(f),D1.delete(f),n<3)setTimeout(()=>{z1.delete(f),L2()},n*1200);L2();return}if(C.batch){if(C.key==="base")$.remove(Y2),b1.dispose();if(C.key==="full"){_2(C);return}if(C.key==="base"&&C.counts)X1((f)=>C.counts[f]);if(C.key==="base"&&C.ranges)G1(C.batch,C.ranges,C.boxes);else if(C.key==="base"){let f=z(C.batch,d);i1.push(f)}else if(M1.includes(C.key)||E1.includes(C.key)){let f=M1.includes(C.key),n=z(C.batch,J1);if($2.set(C.key,n),n.visible=f&&!S1.showing(C.key),f)G2(C.key,!0);let t=n5(Z[C.key],C.key,B);if(t){let x1=new L1.Mesh(t,J1);x1.renderOrder=f8,n.add(x1)}I1()}Y()}if(C.done){if(C.key==="full")return;if(C.key==="base"){if(!U1)U1=!0,U(),A2();if(J.full&&!i2)i2=!0,K3.then(O1)}else D1.delete(C.key);L2()}}let i2=!1,L8=!1,H1=0;function O1(){if(_1)return;J.full().then((C)=>{if(!_1)Q2.postMessage({key:"full",compressed:C,groups:[...N2.values()],merged:!0})},E2)}function E2(C){if(_1)return;if(++H1<3)setTimeout(O1,c3(H1));else console.warn("Full overview",B,C?.message||C)}function _2({batch:C,ranges:f,boxes:n}){if(_1||!C||L8)return;L8=!0;for(let t of i1)$.remove(t),t.geometry.dispose();if(i1.length=0,T)$.remove(T),T.geometry.dispose(),T=null;A1.clear(),k1.clear(),X1(),G1(C,f,n),T.visible=i;for(let t of i1)t.visible=!i;I1(),Y()}V8(),J.geometry.then(({blob:C,error:f})=>{if(f){console.error("Overview geometry",B,f),D();return}W1={key:"base",compressed:C,groups:[...N2.values()],merged:!0},Q2.postMessage(W1)});let D2=L.reduce((C,f)=>C.union(f),new L1.Box3),q2=null;function g2(){return q2??=J.appearance().then((C)=>{if(!C||_1)return;if(_){for(let f of C.atlas.textures)f.dispose();return}b(C.atlas),_=C.full,Y()}),q2}J.geometry=null;let c2=!1;function e2(){if(c2||!H2||_1)return;c2=!0,queueMicrotask(()=>{if(c2=!1,!_1)C8.update(...H2)})}let C8={inView(C){return C.updateMatrixWorld(),T1.setFromProjectionMatrix(K1.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse)),T1.intersectsBox(D2)},requestAppearance:g2,surfaces(){return T?{position:T.geometry.getAttribute("position").array,owner:T.geometry.getAttribute("owner").array,models:Z}:null},setWide(C){if(i=C,!T||T.visible===C)return;T.visible=C;for(let f of i1)f.visible=!C},shadowPass(C){if(!T)return;if(i){if(C)T.layers.enable(2);else T.layers.disable(2);return}T.visible=C;for(let f of i1)f.visible=!C;if(C)T.layers.enable(2);else T.layers.disable(2)},update(C,f,n,t){if(H2=[C,f,n,t],K1.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),T1.setFromProjectionMatrix(K1),!q2&&T1.intersectsBox(D2))k3.then(g2);let x1=n/Math.max(1,f.clientHeight);if(U1&&x1<1.5)W(T1);if(a.copy(a1).project(C),a1.copy(C.position),Math.hypot(a.x,a.y)<2)N.set(-a.x,-a.y);else N.set(0,0);if(N.lengthSq()>0.000001)N.normalize();K2.makeScale(0.5555555555555556,0.5555555555555556,1),K2.elements[12]=-N.x*0.35,K2.elements[13]=-N.y*0.35,m1.setFromProjectionMatrix(K2.multiply(K1));let w1=[],l1=[];for(let s1=0;s1<Z.length;s1++){let m2=Z[s1];if(P2.has(s1)||x.has(s1)||!m1.intersectsBox(L[s1]))continue;let l8=p[s1]*f.clientHeight/n,Y3=h1.has(s1),Q8=m2.id===t;if(l8<(Y3?58:62)&&!Q8)continue;a.fromArray(m2.origin).project(C);let S8=Math.hypot(a.x,a.y);if(!T1.intersectsBox(L[s1])){l1.push([l8/(1+0.8*S8)*(1+0.6*Math.max(0,(a.x*N.x+a.y*N.y)/Math.max(S8,0.001))),s1]);continue}w1.push([Q8?1/0:l8,s1,Y3])}w1.sort((s1,m2)=>m2[0]-s1[0]),l1.sort((s1,m2)=>m2[0]-s1[0]);let{triangleBudget:T2,nearModels:X2,textureSize:F2}=h2(),v2=F2>=1024;M1=[];let z2=0;if(e)w1.length=l1.length=0;for(let[,s1]of w1){if(M1.length&&(z2+Z[s1].detail>T2||M1.length>=X2))continue;M1.push(s1),z2+=Z[s1].detail}E1=[];let B2=0;for(let[,s1]of l1){if(E1.length>=X2/2||B2+Z[s1].detail>T2*0.5)break;E1.push(s1),B2+=Z[s1].detail}let Z8=new Set(M1);if(h1=Z8,v2&&U1&&!_&&Date.now()>=c)c=1/0,G3.then(()=>A0(B,O,"","low")).then((s1)=>{if(_1)return;b(s1),_=!0,Y()}).catch(()=>{c=Date.now()+30000});if(U1&&!I)I=!0,G3.then(()=>{if(_1)return;let s1=C5();if(s1.albedo!=="materials-preview")l(s1.albedo,"art/3d/"+s1.albedo+".webp",(m2)=>{g.palette.value=m2});if(s1.normal)l(s1.normal,"art/3d/"+s1.normal+".webp",(m2)=>{g.paletteNormal.value=m2,r(g.paletteDetail)})});if(U1&&h&&!g.masonryReady.value&&!k)k=!0,G3.then(()=>x3("campus-masonry")).then((s1)=>{if(_1)return;g.masonry.value=s1,r(g.masonryReady),Y()}).catch(()=>{}).finally(()=>{k=!1});let T8=null,o2=1/0;if(x1<0.125)for(let s1 of M1){if(!Z[s1].parts)continue;a.fromArray(Z[s1].origin).project(C);let m2=Z[s1].id===t?0:Math.hypot(a.x,a.y)*(S1.showing(s1)?0.8:1);if(m2<0.9&&m2<o2)o2=m2,T8=s1}S1.update(T8);let O8=performance.now(),W8=new Set(E1);for(let s1 of M1)M2[s1]=O8;let N8=[...$2.keys()].filter((s1)=>!Z8.has(s1)&&!u1.has(s1)).sort((s1,m2)=>W8.has(m2)-W8.has(s1)||M2[m2]-M2[s1]),d8=0,X3=T2*(Y8.tier==="low"?0.6:1);for(let s1 of N8)if((d8+=Z[s1].detail)>X3)p2(s1);K2.makeScale(0.7407407407407407,0.7407407407407407,1),J2.setFromProjectionMatrix(K2.multiply(K1));for(let[s1,m2]of $2){let l8=Z8.has(s1)||T1.intersectsBox(L[s1])?0:J2.intersectsBox(L[s1])?2:1;G2(s1,Z8.has(s1),l8),m2.visible=(Z8.has(s1)||H[s1]>0)&&!S1.showing(s1)}L2()},inspect(C){let f=Z.findIndex((n)=>n.id===C);return{index:f,replaced:P2.has(f),mask:H[f],near:$2.has(f),nearVisible:$2.get(f)?.visible,parts:S1.showing(f),partMeshes:S1.meshes().length,desired:M1.includes(f),ahead:E1.includes(f),pending:[...D1]}},debugLevel(C){for(let[f,n]of $2)H[f]=C===null?h1.has(f)?255:0:C,n.visible=H[f]>0&&!S1.showing(f);u1.clear(),G.needsUpdate=!0,I1(),Y()},streaming(){let C=(f)=>[...f].map((n)=>Z[n].id);return{atlas:_?"full":g.faceReady.value>0?"preview":"none",desired:C(M1),ahead:C(E1),near:C($2.keys()),pending:C(D1),failed:C(z1),triangles:M1.reduce((f,n)=>f+Z[n].detail,0),inView:Z.map((f,n)=>[f.id,m1.intersectsBox(L[n]),T1.intersectsBox(L[n]),Math.round(p[n]*H2[1].clientHeight/H2[2]),f.detail,H[n],P2.has(n),f.file,f.bounds.map((t)=>Math.round(t))]).filter((f)=>f[2]).map((f)=>f.join("|"))}},level(C){let f=Z.findIndex((n)=>n.id===C);if(f<0||P2.has(f)||u1.has(f)||S1.showing(f)||S1.requested()===f)return null;return H[f]===255&&$2.get(f)?.visible?"near":H[f]===0?"far":null},yieldTo(C){let f=Z.findIndex((n)=>n.id===C);if(f<0||x.has(f))return;x.add(f),e2()},replace(C,f,n=0){let t=Z.findIndex((w1)=>w1.id===C);if(t<0)return!1;x.delete(t);let x1=f&&n?C8.level(C):null;if(x1){if(P2.add(t),M1=M1.filter((w1)=>w1!==t),h1.delete(t),x1==="far")p2(t);if(x1==="near")F1(t,!0),u1.set(t,{from:255,to:0,start:performance.now(),duration:n,done:()=>{if(P2.has(t))p2(t),H[t]=255,G.needsUpdate=!0,I1()}});else u1.set(t,{from:0,to:255,start:performance.now(),duration:n,done:()=>{if(P2.has(t))F1(t,!0),I1()}});if(I1(),!N1)N1=requestAnimationFrame(S2);return Y(),e2(),!0}if(f){if(P2.add(t),u1.delete(t),M1=M1.filter((w1)=>w1!==t),h1.delete(t),p2(t),H[t]=255,S1.showing(t)||S1.requested()===t)S1.update(null);F1(t,!0)}else P2.delete(t),u1.delete(t),H[t]=0,F1(t,!1);return G.needsUpdate=!0,I1(),Y(),e2(),!0},clip(C,f,n){let t=Z.findIndex((x1)=>x1.id===C);if(t<0)return!1;if(A=A.filter((x1)=>x1.owner!==t||!f.includes(x1.box)),n)for(let x1 of f)A.push({owner:t,box:x1});if(A.length>8)console.warn("Too many clip boxes",A.length);return A.slice(0,8).forEach((x1,w1)=>{g.clipLo.value[w1].fromArray(x1.box,0),g.clipHi.value[w1].fromArray(x1.box,3),g.clipOwner.value[w1]=x1.owner}),g.clipCount.value=Math.min(8,A.length),g1(t),I1(),Y(),!0},pick(C){let f=C.intersectObjects([...$2.values()].filter((n)=>n.visible).concat(S1.meshes(),i1),!1);for(let n of f){let t=n.object.geometry.getAttribute("owner").getX(n.face.a);if((n.object===T||i1.includes(n.object))&&H[t])continue;return{id:Z[t].id,distance:n.distance}}}};return C8}function N7($,J,Y,U,D){let X=Math.ceil(2*U/1.5),B=J-U,K=Y-U,V=new Float32Array(X*X).fill(-1e4),M=new Float32Array(X*X).fill(-1e4),O=new Float32Array(X*X).fill(1e4),Z=(H,G)=>[Math.floor((H-B)/1.5),Math.floor((G-K)/1.5)],W=(H,G,S,F,j,P)=>{let[E,q]=Z(H,G),[R,k]=Z(S,F);for(let I=Math.max(0,q);I<=Math.min(X-1,k);I++)for(let h=Math.max(0,E);h<=Math.min(X-1,R);h++){if(P&&!P(B+(h+0.5)*1.5,K+(I+0.5)*1.5))continue;let g=I*X+h;if(j>V[g])V[g]=j}};for(let{position:H,owner:G,models:S}of $.meshes){let F=new Uint8Array(S.length);S.forEach((j,P)=>{if(D.has(j.id))F[P]=1});for(let j=0;j+8<H.length;j+=9){let P=H[j],E=H[j+2],q=H[j+3],R=H[j+5],k=H[j+6],I=H[j+8],h=Math.min(P,q,k),g=Math.max(P,q,k),m=Math.min(E,R,I),$1=Math.max(E,R,I);if(g<B||h>B+X*1.5||$1<K||m>K+X*1.5)continue;if(F[G[j/3]])continue;let u=(q-P)*(I-E)-(k-P)*(R-E);if(Math.abs(u)<0.0001)continue;let v=Math.max(H[j+1],H[j+4],H[j+7]);if(g-h<1.5&&$1-m<1.5){W(h,m,g,$1,v);continue}let l=Math.sign(u);W(h,m,g,$1,v,(_,c)=>l*((q-P)*(c-E)-(_-P)*(R-E))>=-0.6&&l*((k-q)*(c-R)-(_-q)*(I-R))>=-0.6&&l*((P-k)*(c-I)-(_-k)*(E-I))>=-0.6)}}for(let{id:H,bounds:G}of $.boxes||[]){if(D.has(H))continue;let S=(G[3]-G[0])*0.08,F=(G[5]-G[2])*0.08;W(G[0]+S,G[2]+F,G[3]-S,G[5]-F,G[4])}for(let[H,G,S,F,j]of $.trees||[]){if(Math.abs(H-J)>U+j||Math.abs(G-Y)>U+j)continue;let[P,E]=Z(H-j,G-j),[q,R]=Z(H+j,G+j);for(let k=Math.max(0,E);k<=Math.min(X-1,R);k++)for(let I=Math.max(0,P);I<=Math.min(X-1,q);I++){let h=B+(I+0.5)*1.5-H,g=K+(k+0.5)*1.5-G;if(h*h+g*g>j*j)continue;let m=k*X+I;M[m]=Math.max(M[m],S),O[m]=Math.min(O[m],F)}}return{n:X,x0:B,z0:K,solid:V,crown:M,crownLow:O}}function F3($,J,Y,U,D=!0,X=null){let B=Math.PI/180,K=Math.cos(U*B),V=[Math.sin(Y*B)*K,Math.sin(U*B),Math.cos(Y*B)*K],[M,O,Z,W,H,G]=J,S=Math.max(1,H-O),F=[],j=(u,v,l,_,c,r)=>{let b=u*V[0]+v*V[2];if(b<0.12)return;for(let o=0;o<5;o++)for(let[d,J1]of[[0,2],[0.3,1.2],[0.65,0.7]]){let C1=(o+0.5)/5,j1=Math.min(1.5,S*0.3);F.push([l+(c-l)*C1+u*0.6,O+j1+(S-j1)*d*0.9,_+(r-_)*C1+v*0.6,b*J1])}};j(0,1,M,G,W,G),j(0,-1,M,Z,W,Z),j(1,0,W,Z,W,G),j(-1,0,M,Z,M,G);for(let u=0;u<3;u++)for(let v=0;v<3;v++)F.push([M+(W-M)*(u+0.5)/3,H+0.3,Z+(G-Z)*(v+0.5)/3,0.35]);if(X)for(let u of[-3,0,3])for(let v of[1.2,3.5,Math.min(S,8)]){let l=X[0]+V[2]*u+V[0]*0.8,_=X[1]-V[0]*u+V[2]*0.8;F.push([l,O+v,_,3])}let{n:P,x0:E,z0:q,solid:R,crown:k,crownLow:I}=$,h=-1e4;for(let u=0;u<R.length;u++){if(R[u]>h)h=R[u];if(k[u]>h)h=k[u]}let g=1.0499999999999998/Math.max(0.2,Math.hypot(V[0],V[2])),m=0,$1=0;for(let[u,v,l,_]of F){let c=0;for(let r=g;;r+=g){let b=u+V[0]*r,o=v+V[1]*r,d=l+V[2]*r;if(o>h)break;let J1=Math.floor((b-E)/1.5),C1=Math.floor((d-q)/1.5);if(J1<0||C1<0||J1>=P||C1>=P)break;let j1=C1*P+J1;if(o<R[j1]+2){c=1;break}if(D&&o<k[j1]&&o>I[j1]){if(c+=0.3,c>=1){c=1;break}}}m+=c*_,$1+=_}return $1?m/$1:0}var d3=35,l3=20,L0=14,C0=24;function M7($,J,Y,U,{turn:D=!0,maxPitch:X=d3,turnLimit:B=45,trees:K=!0,entrance:V=null}={}){let M=D?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((W)=>Math.abs(W)<=B):[0],O=[U];for(let W=Math.ceil((U+1)/5)*5;W<=X;W+=5)O.push(W);let Z={azimuth:Y,pitch:U,hidden:F3($,J,Y,U,K,V),cost:0};if(Z.cost=Z.hidden,Z.hidden<0.08)return Z;for(let W of M)for(let H of O){if(!W&&H===U)continue;let G=F3($,J,Y+W,H,K,V),S=G+0.0045*Math.abs(W)+0.006*(H-U);if(S<Z.cost)Z={azimuth:Y+W,pitch:H,hidden:G,cost:S}}return Z}function U7($,J,Y,{entrance:U=null,aspect:D=1,free:X=1,shift:B=0,low:K=0.22,extent:V=0,least:M=22,wall:O=0,roof:Z=1,over:W=Z}={}){let H=J*Math.PI/180,G=Y*Math.PI/180,S=Math.sin(H),F=Math.cos(H),j=Math.cos(H),P=-Math.sin(H),E=($[0]+$[3])/2,q=($[2]+$[5])/2,R=($[3]-$[0])/2,k=($[5]-$[2])/2,I=E,h=q;if(U)[I,h]=U;else if(Math.max(R,k)>10.5){let t1=0.92*Math.min(Math.abs(S)>0.001?R/Math.abs(S):1e9,Math.abs(F)>0.001?k/Math.abs(F):1e9);I=E+S*t1,h=q+F*t1}let g=0,m=0,$1=0;for(let t1 of[$[0],$[3]])for(let e1 of[$[2],$[5]])for(let A2 of[$[1],$[4]]){let p1=t1-I,I1=e1-h,y=p1*j+I1*P;g=Math.min(g,y),m=Math.max(m,y),$1=Math.max($1,-(p1*S+I1*F)*Math.sin(G)+(A2-$[1])*Math.cos(G))}let v=1.08*Math.min(m-g,U?90:1e9)/Math.max(D,0.8),l=$1/((0.47+K)*X),_=V||Math.max(M,v,Math.min(l,1.5*Math.max(v,40)*Math.max(1,0.75/X))),c=(O||$[4]-$[1])*Math.cos(G),r=Math.max(0,$1-c),b=B-K*X,o=(t1)=>Math.max(0,(0.5-b)*t1-c)/t1,J1=[((t1)=>Math.min(r/t1,o(t1)))(_),o(_)];if(J1[0]>W){if(_=Math.max(M,Math.min(_,c/Math.max(0.05,0.5-b-Z))),o(_)>Z)b=Math.min(B+0.08,0.5-Z-c/_)}let C1=_*D,j1=Math.max(-C1/6,Math.min(C1/6,(g+m)/2)),f1=-b*_/Math.max(0.2,Math.sin(G));return{target:[I-S*f1+j*j1,$[1],h-F*f1+P*j1],extent:_,entrance:[I,h],width:m-g,roof:[...J1,o(_)]}}import*as l2 from"three";function G7([$,J,Y,U,D,X],B){let K=-U,V=Y,M=B($,J),O=D/2,Z=Math.max(2,Math.round(D/3.6)),W=[];for(let H=0;H<=Z;H++){let G=-O+0.15+(D-0.3)*H/Z;for(let S of[-1,1]){let F=S*(X/2-0.25),j=$+Y*G+K*F,P=J+U*G+V*F;W.push([j,Math.min(M,B(j,P)-0.03),P,G,F])}}return W}var D7={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},P3=48,Z3=0.9,o3=1.12,g6=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],I7=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],v6=[0.25,0.2,0.06,0.24,0.28,0.1],T0={...q1,bikeExtras:{value:1},bikeScale:{value:0.05}},x6=`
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
}`,f6=`
${$8}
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
}`;function b6(){let $=[],J=[],Y=[],U=[];function D(H,G,S,F,j,P,E){let q=[H,G,S,F];for(let R of[0,1,2,0,2,3])$.push(...q[R]),J.push(...j),U.push(P),Y.push(...E?E[R]:[0,0])}D([-Z3,0,0],[Z3,0,0],[Z3,o3,0],[-Z3,o3,0],[0,0,1],0,[[-Z3,0],[Z3,0],[Z3,o3],[-Z3,o3]]);let X=0.31,B=1.01;D([X-0.02,B,-0.28],[X+0.02,B,-0.28],[X+0.02,B,0.28],[X-0.02,B,0.28],[0,1,0],1),D([X+0.02,B-0.025,-0.28],[X+0.02,B-0.025,0.28],[X+0.02,B+0.005,0.28],[X+0.02,B+0.005,-0.28],[1,0,0],1),D([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let K=0.47,V=0.79,M=0.8,O=0.99,Z=0.17;D([K,M,-Z],[V,M,-Z],[V,O,-Z],[K,O,-Z],[0,0,-1],3),D([V,M,Z],[K,M,Z],[K,O,Z],[V,O,Z],[0,0,1],3),D([V,M,-Z],[V,M,Z],[V,O,Z],[V,O,-Z],[1,0,0],3),D([K,M,Z],[K,M,-Z],[K,O,-Z],[K,O,Z],[-1,0,0],3),D([K,M,-Z],[K,M,Z],[V,M,Z],[V,M,-Z],[0,1,0],3);let W=new l2.InstancedBufferGeometry;return W.setAttribute("position",new l2.Float32BufferAttribute($,3)),W.setAttribute("normal",new l2.Float32BufferAttribute(J,3)),W.setAttribute("uv",new l2.Float32BufferAttribute(Y,2)),W.setAttribute("part",new l2.Float32BufferAttribute(U,1)),W}function y6($,J){let Y=[],U=[],D=[],X=[0.3,0.72,0.74],B=[0.17,0.55,0.47];for(let[V,M,O,Z,W,H]of $){let G=-Z,S=O,F=J(V,M),E=(u,v,l)=>[V+O*u+G*v,F+l,M+Z*u+S*v],q=(u)=>2.3+0.55*Math.cos(Math.PI*u/H),R=(u,v,l,_)=>{let c=[v[0]-u[0],v[1]-u[1],v[2]-u[2]],r=[l[0]-u[0],l[1]-u[1],l[2]-u[2]],b=[c[1]*r[2]-c[2]*r[1],c[2]*r[0]-c[0]*r[2],c[0]*r[1]-c[1]*r[0]],o=Math.hypot(...b)||1;if(b[1]<0)b.forEach((d,J1)=>b[J1]=-b[J1]);for(let d of[u,v,l])Y.push(...d),U.push(..._),D.push(b[0]/o,b[1]/o,b[2]/o)},k=(u,v,l,_,c)=>{R(u,v,l,c),R(u,l,_,c)},I=W/2,h=6,g=[...Array(7)].map((u,v)=>-H/2+H*v/6);for(let u=0;u<6;u++){let[v,l]=[g[u],g[u+1]];k(E(-I,v,q(v)),E(I,v,q(v)),E(I,l,q(l)),E(-I,l,q(l)),X)}let m=Math.max(2,Math.round(W/3.6)),$1=G7([V,M,O,Z,W,H],J);for(let u=0;u<=m;u++){let v=-I+0.15+(W-0.3)*u/m;for(let l of[0,1]){let[,_,,,c]=$1[2*u+l],r=_-F;k(E(v-0.045,c,r),E(v+0.045,c,r),E(v+0.045,c,q(c)),E(v-0.045,c,q(c)),B),k(E(v,c-0.045,r),E(v,c+0.045,r),E(v,c+0.045,q(c)),E(v,c-0.045,q(c)),B)}for(let l=0;l<6;l++){let[_,c]=[g[l],g[l+1]];k(E(v-0.04,_,q(_)-0.12),E(v+0.04,_,q(_)-0.12),E(v+0.04,c,q(c)-0.12),E(v-0.04,c,q(c)-0.12),B)}}for(let u of[-1,1]){let v=u*(H/2-0.25);k(E(-I,v,q(v)-0.2),E(I,v,q(v)-0.2),E(I,v,q(v)-0.02),E(-I,v,q(v)-0.02),B)}}let K=new l2.BufferGeometry;return K.setAttribute("position",new l2.Float32BufferAttribute(Y,3)),K.setAttribute("color",new l2.Float32BufferAttribute(U,3)),K.setAttribute("normal",new l2.Float32BufferAttribute(D,3)),K.computeBoundingSphere(),K}var u6=()=>new l2.ShaderMaterial({uniforms:q1,vertexColors:!0,side:l2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${$8}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function n3($){let J=Math.sin($*12.9898)*43758.5453;return J-Math.floor(J)}function _7($,J,Y,U){let D=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",X=new l2.Group;X.name="street-life",$.add(X);let B=null,K=!1,V=null,M=null,O=null,Z=null,W=!1,H=null,G="",S=()=>D?null:D7[Y8.tier];function F(){if(K||B||!S())return;K=!0,fetch("art/environment/street-life.json").then((R)=>{if(!R.ok)throw Error("street-life");return R.json()}).then((R)=>{if(B=R,j(),H)q(...H)}).catch((R)=>{K=!1,console.warn("Street life",R)})}function j(){let R=[],k=[],I=[],h=[],g=[];for(let[l,_,c,r,b,o,d,J1,C1]of B.rows){let j1=v6[o]??0.25;for(let f1=0;f1<b;f1++){let t1=n3(J1*31.7+f1*7.13+l*0.01);if(t1>d)continue;let e1=n3(t1*91.3+f1),A2=n3(e1*57.1+J1),p1=l+c*f1*B.pitch+(A2-0.5)*0.08,I1=_+r*f1*B.pitch,y=C1+(e1-0.5)*0.32+(A2<0.08?Math.PI:0),v1=(e1-0.5)*0.24,y1=p1+Math.cos(C1)*v1,b1=I1+Math.sin(C1)*v1;R.push(y1),k.push(b1),I.push(Y(y1,b1)),h.push(y);let Y2=n3(J1*3.1+Math.floor(f1/6)*17.7),Q2=Y2<j1,W1=Q2?g6[Math.floor(Y2/j1*3)%3]:I7[Math.floor(e1*I7.length*0.999)];g.push(Math.round(W1[0]*255),Math.round(W1[1]*255),Math.round(W1[2]*255),Q2||e1>0.62?255:0)}}V={px:Float32Array.from(R),pz:Float32Array.from(k),py:Float32Array.from(I),yaw:Float32Array.from(h),colour:Uint8Array.from(g),count:R.length},M=new Map;for(let l=0;l<V.count;l++){let _=Math.floor(V.px[l]/P3)+","+Math.floor(V.pz[l]/P3);if(!M.has(_))M.set(_,[]);M.get(_).push(l)}let m=b6(),$1=D7.high.count,u=new l2.InstancedBufferAttribute(new Float32Array($1*4),4),v=new l2.InstancedBufferAttribute(new Uint8Array($1*4),4,!0);if(u.setUsage(l2.DynamicDrawUsage),v.setUsage(l2.DynamicDrawUsage),m.setAttribute("iPose",u),m.setAttribute("iColor",v),m.instanceCount=0,O=new l2.Mesh(m,new l2.ShaderMaterial({uniforms:T0,vertexShader:x6,fragmentShader:f6,side:l2.DoubleSide})),O.frustumCulled=!1,O.visible=!1,X.add(O),B.sheds.length)Z=new l2.Mesh(y6(B.sheds,Y),u6()),Z.layers.enable(2),X.add(Z);E()}function P(R){if(!B||W===R)return;W=R;for(let k of B.hide)for(let I of J)if(I.architecture?.replace(k,R))break}function E(){let R=S();if(Z)Z.visible=!!R;if(P(!!R),!R&&O)O.visible=!1;G="",U()}function q(R,k){H=[R.clone(),k];let I=S();if(!I){if(O?.visible)O.visible=!1,U();return}if(!B){F();return}let h=k/Math.max(320,innerHeight);if(T0.bikeScale.value=h,k>I.span||h>0.12){if(O.visible)O.visible=!1,U();return}T0.bikeExtras.value=I.extras&&k<260?1:0;let g=k*1.35+20,m=g*0.2,$1=[Math.round(R.x/m),Math.round(R.z/m),Math.round(Math.log2(k)*4),I.count].join("/");if($1===G){if(!O.visible)O.visible=!0,U();return}G=$1;let u=[],v=Math.floor((R.x-g)/P3),l=Math.floor((R.x+g)/P3),_=Math.floor((R.z-g)/P3),c=Math.floor((R.z+g)/P3);for(let J1=v;J1<=l;J1++)for(let C1=_;C1<=c;C1++){let j1=M.get(J1+","+C1);if(!j1)continue;for(let f1 of j1){let t1=Math.hypot(V.px[f1]-R.x,V.pz[f1]-R.z);if(t1<g)u.push(t1,f1)}}let r=[];for(let J1=0;J1<u.length;J1+=2)r.push(J1);if(r.length>I.count)r=r.sort((J1,C1)=>u[J1]-u[C1]).slice(0,I.count);let b=O.geometry,o=b.attributes.iPose,d=b.attributes.iColor;r.forEach((J1,C1)=>{let j1=u[J1+1];o.array.set([V.px[j1],V.py[j1],V.pz[j1],V.yaw[j1]],C1*4),d.array.set(V.colour.subarray(j1*4,j1*4+4),C1*4)}),b.instanceCount=r.length,o.clearUpdateRanges(),d.clearUpdateRanges(),o.addUpdateRange(0,r.length*4),d.addUpdateRange(0,r.length*4),o.needsUpdate=d.needsUpdate=!0,O.visible=r.length>0,U()}return U8(()=>{if(B)E();else F();if(H)q(...H)}),F(),{group:X,update:q,stats:()=>({loaded:!!B,bikes:V?.count||0,shown:O?.visible?O.geometry.instanceCount:0,sheds:B?.sheds.length||0})}}async function F$($,J,Y,U){let D=()=>$.isConnected,X=(Q)=>$.querySelector("#"+Q),B=X("orbit-status"),K=X("view"),V=X("view")?.querySelector(".sky-wash"),M=X("orbit-canvas"),O=X("place"),Z=U2.MathUtils.clamp,W=U2.MathUtils.degToRad,H=U2.MathUtils.radToDeg,G={clientWidth:0,clientHeight:0};function S(){G.clientWidth=K.clientWidth,G.clientHeight=K.clientHeight}S();let F=new URLSearchParams(location.search).get("pixel")==="1",j=window.CAMPUS,P=new Map([...window.PKU_BUILDINGS,...j.landscapes,...j.places].map((Q)=>[Q.id,Q])),E=new U2.Raycaster,q=new U2.Vector2,R;function k(Q){Y?.(!1,Q)}let I=(Q)=>z8(Q,{tries:2,onRetry:(w,s)=>console.warn("Retrying map data",s,w?.message||w)}),h=y2("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:D8}),g=[F0("art/3d/",h),I(()=>Y0()),y2("data/heritage-trees.json",{fetcher:D8}),y2("data/map-names.json",{fetcher:D8}),I(()=>Y0("art/tsinghua/")),F0("art/tsinghua/",T3("catalog")),T3("places"),y2("art/environment/scene.json?v=20261203s",{fetcher:D8}),y2("art/environment/water-tiles.json",{fetcher:D8}),I(()=>w5())],m=0,[$1,u,v,l,_,c,r,b,o,d]=await Promise.all(g.map((Q)=>Q.then((w)=>{return U?.(30+Math.round(36*++m/g.length),"正在载入地形与道路"),w})));Promise.all([$1.geometry,c.geometry]).then(J5);let J1=$1.catalog,C1=c.catalog,j1=(Q,w)=>Q>=u.info.bounds[0]&&w>=u.info.bounds[1]&&Q<=u.info.bounds[2]&&w<=u.info.bounds[3],f1={...u,info:{...u.info,labels:[...u.info.labels,..._.info.labels]},height:(Q,w)=>j1(Q,w)?u.height(Q,w):_.height(Q,w),set:(Q,w)=>{u.set(Q,w),_.set(Q,w)}};for(let Q of r)if(!P.has(Q.id))P.set(Q.id,{...Q,campus:"thu"});for(let Q of l){let w=P.get(Q.id);P.set(Q.id,{...w,...Q,name:Q.guide?Q.name:w?.name||Q.name,aliases:[...new Set([...Q.aliases||[],Q.name,w?.name].filter(Boolean))]})}C7(P),P.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let t1={...L7,...P7(J1)};J1.models=J1.models.filter((Q)=>!t1[Q.id]);for(let Q of Object.keys(t1))P.delete(Q);for(let[Q,w]of[[J1,u],[C1,_]])for(let s of Q.models){let P1=f0(s,w);s.origin[1]+=P1,s.bounds[1]+=P1,s.bounds[4]+=P1}try{R=await z8(()=>new U2.WebGLRenderer({canvas:M,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(Q){throw Object.assign(Error("WebGL initialization failed",{cause:Q}),{code:"graphics"})}A7(R.getContext());let e1=F&&new URLSearchParams(location.search).get("bake")==="1";if(e1)for(let Q of I3)Object.assign(h2(Q),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(e1)i3("high","override");R.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let A2=new U2.WebGLRenderTarget(1,1);X5((Q)=>{let w=R.getRenderTarget();R.setRenderTarget(A2);try{return R.compileAsync(Q,I1,p1)}finally{R.setRenderTarget(w)}});let p1=new U2.Scene;p1.background=new U2.Color(15197654);let I1=new U2.OrthographicCamera(-100,100,100,-100,0.1,1e4),y=new V0(I1,M);function v1(Q){y.mouseButtons.LEFT=Q?U2.MOUSE.ROTATE:U2.MOUSE.PAN,y.mouseButtons.RIGHT=U2.MOUSE.ROTATE,X("pan-mode").setAttribute("aria-pressed",String(!Q)),X("rotate-mode").setAttribute("aria-pressed",String(Q));let w=F?"拖动平移":Q?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",s=F?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";K.setAttribute("aria-label",(F?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?s:w+"。滚轮缩放。")),$.querySelector(".hint").textContent=w+"　/　滚轮缩放　/　点击建筑定位"}X("pan-mode").onclick=()=>v1(!1),X("rotate-mode").onclick=()=>v1(!0),v1(!1),y.minPolarAngle=W(25),y.maxPolarAngle=W(70),y.screenSpacePanning=!1,y.enableDamping=!1,y.rotateSpeed=0.65,y.zoomSpeed=1.05,y.zoomToCursor=!0;let y1=new Map([...J1.models,...C1.models].map((Q)=>[Q.id,Q]));for(let Q of P.values()){let w=Q.members?.map((s)=>y1.get(s)).filter(Boolean);if(w?.length)Q.bounds=[0,1,2].map((s)=>Math.min(...w.map((P1)=>P1.bounds[s]))).concat([3,4,5].map((s)=>Math.max(...w.map((P1)=>P1.bounds[s]))))}for(let Q of J1.models)if(!P.has(Q.id))P.set(Q.id,{id:Q.id,name:"未命名建筑 "+Q.id.split("/").pop(),district:"未命名建筑"});let b1=new Intl.Collator("zh-CN",{numeric:!0}),Y2=new Set(j.places.map((Q)=>Q.id)),Q2=new Map;for(let Q of[...P.values()].sort((w,s)=>b1.compare(w.name,s.name))){let w=Y2.has(Q.id)?"校园地标":Q.district||"建筑";if(!Q2.has(w)){let s=document.createElement("optgroup");s.label=w,Q2.set(w,s)}Q2.get(w).append(new Option(Q.name,Q.id))}if(Q2.has("校园地标"))O.append(Q2.get("校园地标"));for(let[Q,w]of Q2)if(Q!=="校园地标")O.append(w);let W1=!1,n1=null,i1=0,$2,N2,a="",K1=!1,T1,m1,J2,K2,a1,N,L=X("place-card"),p=(Q,w)=>[39.992-w/111034.48,116.304+Q/85403.82];function B1(Q){let w=P.get(Q),s=y1.get(Q);if(s)return[s.origin[0],s.origin[2]];if(w?.bounds)return[(w.bounds[0]+w.bounds[3])/2,(w.bounds[2]+w.bounds[5])/2];if(w?.point)return w.point;let P1=P2.anchor(w);return[P1.x,P1.z]}function Y1(Q){let w=P.get(Q);if(!w){L.hidden=!0;return}let s=w.campus==="thu"||(w.district||"").startsWith("清华")?"清华大学":"北京大学",P1=Y2.has(w.id)?"校园地标":w.district||"建筑";X("place-kicker").textContent=P1.includes("清华")||P1.includes("北大")||P1==="校园地标"?P1+" · "+s:s+" · "+P1,X("place-name").textContent=w.name;let R1=R7(w.name,w.aliases),c1=w.heightNote?"高度 "+w.heightNote:R1.length?"又称 "+R1.join(" · "):"",o1=X("place-note");o1.textContent=c1,o1.hidden=!c1;let[d2,r2]=p(...B1(Q));L.dataset.coords=d2.toFixed(5)+", "+r2.toFixed(5);let x2=X("place-copy");x2.lastChild.textContent="复制坐标",x2.title=L.dataset.coords,L.hidden=!1}function e(Q){if(Q===a&&L.hidden===!Q)return;if(a=Q,O.value=Q,Y1(Q),Q)M1(Q)}function D1(){try{let Q=JSON.parse(localStorage.getItem("campus-recent-places-v1")||"[]");return Array.isArray(Q)?Q.filter((w)=>typeof w==="string"):[]}catch{return[]}}function M1(Q){try{localStorage.setItem("campus-recent-places-v1",JSON.stringify([Q,...D1().filter((w)=>w!==Q)].slice(0,5)))}catch{}}X("place-close").onclick=()=>{e(""),H2(),V1(),clearTimeout(N2),N2=setTimeout(N1,100)},X("place-locate").onclick=()=>{if(a)w2(a)},X("place-sun").onclick=()=>{let Q=X("env-button");if(Q.getAttribute("aria-expanded")!=="true")Q.click()},X("place-copy").onclick=async()=>{let Q=X("place-copy"),w=Q.lastChild;try{await navigator.clipboard.writeText(L.dataset.coords),w.textContent="已复制"}catch{w.textContent=L.dataset.coords}clearTimeout(Q._reset),Q._reset=setTimeout(()=>{w.textContent="复制坐标"},1800)},new ResizeObserver(()=>{$.style.setProperty("--place-card-h",(L.hidden?0:L.offsetHeight)+"px")}).observe(L);let E1=new U2.Group;p1.add(E1);let z1=o0(R),_1=E0(p1,[...u.info.trees,..._.info.trees,...b.extraTrees||[],...b.streetTrees||[],...b.avenueTrees||[]],V1,f1.height,b.forms,()=>U1.invalidate(),Y8.tier==="low"?new Set(b.streetTrees||[]):new Set,b.hedges||[]),U1=A5(p1,R,_1,b,f1.height,V1,()=>{clearTimeout(N2),N2=setTimeout(N1,180)},X,D),M2={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(Q)=>K2?.top(Q)},P2=v5(P,y1,Y2,f1,w2,X("pins"),M),A=()=>200/I1.zoom,x=m0(R,o,V1),z=F7({onLost(){if(delete M.dataset.ready,cancelAnimationFrame(i1),i1=0,x.stop(),Y8.source!=="override"){let Q=I3.indexOf(Y8.tier);if(Q>0)i3(I3[Q-1],"recovery")}k("context")},onRestored(){delete M.dataset.ready,z1.invalidate(),U1.invalidate(),V1()},onGiveUp:()=>k("graphics")});if(e1)window.__bake={look:(Q,w,s)=>Z2(new U2.Vector3(Q,0,w),45,30,s),ready:()=>K1&&Boolean(M.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:R,scene:p1,camera:I1,controls:y,env:U1,frames:z1,drawScene:(Q)=>T(Q),render:()=>F1(),motion:(Q)=>{k1=Q}};for(let Q of["input","change"])$.addEventListener(Q,()=>z1.invalidate(),!0);function T(Q){let w=A(),s=w>900,{farDetail:P1}=h2(),R1=s&&(P1===0||w>1500&&P1<2),c1=!R1?1:P1===0&&w>1500?4:2;u.merge(s,c1),_.merge(s,c1),_1.coarse(R1),J2?.setWide(s),N?.setWide(s),T1?.setWide(s),m1?.setWide(s),U1.focus(y.target,I1);let o1=w>=350;if(o1)T1?.shadowPass(!0),m1?.shadowPass(!0);try{U1.renderShadow(z1.damageDraw)}finally{if(o1)T1?.shadowPass(!1),m1?.shadowPass(!1)}R.render(p1,Q)}function i(){if(K1&&W1&&D()&&!i1)i1=requestAnimationFrame(F1)}let G1=0,A1=[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")],Z1=new Uint8Array(4096);function X1(){let Q=R.getContext();if(!Q||R.getRenderTarget())return;let w=M.getBoundingClientRect(),s=R.getPixelRatio();for(let P1 of A1){let R1=P1.getBoundingClientRect();if(!R1.width||R1.bottom<w.top||R1.top>w.bottom||R1.right<w.left||R1.left>w.right)continue;let c1=Math.min(32,Math.max(1,Math.round(R1.width*s))),o1=Math.min(32,Math.max(1,Math.round(R1.height*s))),d2=Math.round((R1.left-w.left+R1.width/2)*s-c1/2),r2=Math.round((w.bottom-R1.bottom+R1.height/2)*s-o1/2);try{Q.readPixels(Math.max(0,d2),Math.max(0,r2),c1,o1,Q.RGBA,Q.UNSIGNED_BYTE,Z1)}catch{return}let x2=0,f2=0,R2=0;for(let E8=0;E8<c1*o1*4;E8+=16){let h8=(Z1[E8]*0.299+Z1[E8+1]*0.587+Z1[E8+2]*0.114)/255;x2+=h8,f2+=h8*h8,R2++}let K8=x2/R2,M8=Math.sqrt(Math.max(0,f2/R2-K8*K8)),X8=K8<0.64&&(K8>0.1||M8>0.06);if(window.__orbit)(window.__orbit.chrome??={})[P1.className.split(" ")[0]]={mean:+K8.toFixed(3),sd:+M8.toFixed(3),dense:X8};if(P1.dataset.backdrop==="dense"!==X8)if(X8)P1.dataset.backdrop="dense";else delete P1.dataset.backdrop}}function V1(){z1.invalidate(),i()}V1.damage=(Q)=>{z1.damage(Q),i()};function F1(){if(i1=0,!D())return;if(!z.canDraw(R.getContext()))return;let Q=u.thematic,w=h2(),s=K1&&!e1&&Y8.tier!=="low"&&Q.envPhysical.value&&Q.water.value&&Q.envIce.value<0.5&&A()<850&&x.eligible(I1)?1-U2.MathUtils.smoothstep(A(),600,850):0,P1=z1.capture(I1,(x2)=>{f1.set("waterMask",!0),q1.envHeightMask.value=1;try{T(x2)}finally{f1.set("waterMask",!1),q1.envHeightMask.value=0}},1,w.msaa,s>0?x.reach(I1):0),R1=performance.now();if(x.present(I1,P1,s),M2.center=y.target,P2.render(I1,K,A(),a,M2),!k1&&R1-G1>280)G1=R1,X1();if(!M.dataset.ready)M.dataset.ready="true",B.textContent="",Y?.(!0),Z5();if(M2.coordinates){let{x:x2,z:f2}=y.target,[R2,K8,M8,X8]=_.info.bounds,E8=x2>=R2&&x2<=M8&&f2>=K8&&f2<=X8;X("ground-readout").textContent=(116.304+x2/85403.82).toFixed(5)+"° E　"+(39.992-f2/111034.48).toFixed(5)+"° N"+(E8?"　地形约 "+(f1.height(x2,f2)+f1.info.datum).toFixed(1)+" m":"")}let c1=H(y.getAzimuthalAngle()),o1=90-H(y.getPolarAngle()),d2=H(Math.atan2(Math.sin(W(c1)),Math.sin(W(o1))*Math.cos(W(c1))));X("north").style.transform="rotate("+d2+"deg)";{let x2=X("angle"),f2=Math.round(o1)+"°";if(x2.value!==f2)x2.value=f2,x2.setAttribute("aria-label","俯角 "+f2),x2.title="俯角 "+f2+"（视线与地面的夹角）"}let r2=F?"":(0.12+0.88*U2.MathUtils.smoothstep(A(),220,1500)).toFixed(2);if(V&&V.style.opacity!==r2)V.style.opacity=r2;M.dataset.azimuth=c1.toFixed(2),M.dataset.pitch=o1.toFixed(2),M.dataset.span=A().toFixed(2)}let k1=!1,g1;function h1(){if(!K1||!W1||!D()||$2)return;$2=setTimeout(()=>{if($2=0,!D())return;I1.updateMatrixWorld();let Q=A()/Math.max(1,G.clientHeight),w=(G.clientWidth+G.clientHeight)*Q;for(let s of[u,_])s.detail(Q,y.target,w);J2?.detail(Q),T1?.update(I1,G,A(),a),m1?.update(I1,G,A(),a),K2?.update(I1,G,A()),_1.update(y.target,A(),{azimuth:y.getAzimuthalAngle(),pitch:Math.PI/2-y.getPolarAngle(),aspect:I1.right/I1.top}),a1?.update(y.target,A())},k1?150:85)}function N1(){if(!D())return;let Q=new URLSearchParams;if(U1.write(Q),a)Q.set("place",a);if(Y8.source==="override")Q.set("quality",Y8.tier);Q.set("at",[y.target.x,y.target.y,y.target.z].map((s)=>s.toFixed(1)).join(",")),Q.set("orbit",[H(y.getAzimuthalAngle()),90-H(y.getPolarAngle()),A()].map((s)=>s.toFixed(1)).join(",")),history.replaceState(null,"","#"+Q),J?.();let w=X("pixel-link");if(w.setAttribute("data-camera-link",""),w.href="index.html?pixel=1#"+Q,X("atlas-link").href="pixel.html#"+Q,F)$.querySelector("nav [data-resume=orbit]").href="index.html#"+Q}function H2(){if(n1)n1=null,_1.cut(null)}function u1(){if(n1&&(a!==n1.id||A()>320||Math.hypot(y.target.x-n1.tx,y.target.z-n1.tz)>45))H2();l0(I1,y,_.info.bounds),i(),h1(),clearTimeout(N2),N2=setTimeout(N1,220)}y.addEventListener("change",u1);function Z2(Q,w,s,P1,R1=20){y.maxPolarAngle=W(90-R1);let c1=W(F?45:w),o1=W(F?30:Z(s,R1,65)),d2=3600;y.target.copy(Q),I1.position.set(Q.x+d2*Math.sin(c1)*Math.cos(o1),Q.y+d2*Math.sin(o1),Q.z+d2*Math.cos(c1)*Math.cos(o1)),I1.zoom=Z(200/P1,y.minZoom,y.maxZoom),I1.updateProjectionMatrix(),y.update(),u1()}let I2=new U2.Vector2;function S2(){if(!D())return;let{clientWidth:Q,clientHeight:w}=G,s=Q/w;I1.left=-100*s,I1.right=100*s,I1.top=100,I1.bottom=-100,y.minZoom=200/Math.max(5700,6000/s),y.maxZoom=50;let P1=h2(),R1=F?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,P1.maxDpr,Math.sqrt(P1.pixelBudget/(Q*w)));M.style.imageRendering=F?"pixelated":"auto";let c1=R.getSize(I2);if(R.getPixelRatio()!==R1||c1.x!==Q||c1.y!==w)R.setPixelRatio(R1),R.setSize(Q,w,!1);z1.invalidate(),I1.updateProjectionMatrix(),u1()}y.addEventListener("start",()=>{if(clearTimeout(g1),k1)return;k1=!0,$.classList.add("manipulating"),K2?.motion(!0),U1.motion(!0)}),y.addEventListener("end",()=>{clearTimeout(g1),g1=setTimeout(()=>{if(k1=!1,$.classList.remove("manipulating"),K2?.motion(!1),U1.motion(!1),!D())return;h1(),i()},360)});let G2=null,O2=null,S1=null,p2=()=>{return G2??=[...u.info.trees,..._.info.trees,...b.extraTrees||[],...b.streetTrees||[],...b.avenueTrees||[]].map(([,Q,w,s])=>{let P1=f1.height(Q,w);return[Q,w,P1+8.3*s,P1+2.6*s,3.4*s]}),O2??=t8.flatMap((Q)=>Q.replaces.map((w)=>y1.get(w)).filter(Boolean).map((w)=>({id:w.id,bounds:w.bounds}))),{boxes:O2,trees:G2}},L2=null,J8=null;function V8(Q){if(L2)return L2[Q]||null;J8??=y2("data/building-fronts.json").then((w)=>{if(L2=w,S1&&a===S1.id&&S1.view?.equals(I1.position)&&I1.zoom===S1.zoom)w2(S1.id)},()=>{L2={}});return}function j2(Q,w,s){if(!w||K.clientWidth>=K.clientHeight)return{};if(Q)return Q.roof?{roof:Q.roof,over:0,...Q.near?{least:Q.near}:{}}:{};return s<=C0+1?{roof:0.25,over:0.2}:{}}function w2(Q){if(Q==="thu/avenue"){g2("avenue");return}let w=P.get(Q),s=w?.bounds?w.members.map((R8)=>y1.get(R8)).filter(Boolean):null,P1=y1.get(Q)||(s?{bounds:w.bounds}:null);if(!w)return;e(Q),S1=null,H2();let R1=t8.find((R8)=>R8.place===Q&&R8.at),c1,o1;if(P1)o1=P1.bounds,c1=s?new U2.Vector3((o1[0]+o1[3])/2,o1[1],(o1[2]+o1[5])/2):new U2.Vector3(...P1.origin);else if(R1){let[R8,b8]=R1.at,o8=f1.height(R8,b8),j8=R1.radius;c1=new U2.Vector3(R8,o8+1,b8),o1=[R8-j8*0.7,o8,b8-j8*0.7,R8+j8*0.7,o8+Math.max(3,Math.min(10,j8*0.6)),b8+j8*0.7]}else c1=P2.anchor(w),o1=[c1.x-3,c1.y-0.5,c1.z-3,c1.x+3,c1.y+3,c1.z+3];let d2=Math.max(0.95,K.clientWidth/K.clientHeight),r2=Math.hypot(o1[3]-o1[0],o1[5]-o1[2]),x2=o1[4]-o1[1],f2=Math.max(22,1.24*r2/d2,1.2*(r2*0.48+x2*0.85));if(!P1&&!R1)f2=Q==="relation/21716245"?320:135;let R2=D0(Q)||(s?.length?D0(s[0].id):null);if(R2?.phone&&K.clientWidth<K.clientHeight)R2={...R2,...R2.phone};let K8=!R2&&P1&&!s?V8(Q):null,M8=R2?R2.azimuth:K8?K8[2]:P1||R1?0:H(y.getAzimuthalAngle()),X8=R2?R2.tilt:P1||R1?C0:Math.min(45,90-H(y.getPolarAngle())),E8=R2?.look||R2?.front||(K8?K8.slice(0,2):null);if(R2)f2=Math.max(f2,30);if(R2?.extent)f2=R2.extent;let h8=c1;if((P1||R1)&&!F){let R8=[T1?.surfaces(),m1?.surfaces()].filter(Boolean);S1=R8.length<2||K8===void 0?{id:Q}:null;let b8=N7({meshes:R8,...p2()},(o1[0]+o1[3])/2,(o1[2]+o1[5])/2,Math.min(260,Math.max(90,f2*1.6)),new Set([Q,...(s||[]).map((n8)=>n8.id)])),o8=!!(R2||K8);if(!o8&&P1)M8=(o1[3]-o1[0]>=o1[5]-o1[2]?[0,180]:[-90,90]).map((p8)=>[p8,F3(b8,o1,p8,X8,!1)+(p8===0||p8===-90?0:0.04)]).sort((p8,M3)=>p8[1]-M3[1])[0][0];let j8=R2?.tilt<l3,r8=j8?{azimuth:M8,pitch:Math.max(L0,X8)}:M7(b8,o1,M8,Z(X8,l3,d3),{turn:!0,maxPitch:d3,turnLimit:R2?30:o8?45:90,trees:!o8,entrance:E8});if(Math.abs(r8.azimuth-M8)>20)E8=null;M8=r8.azimuth,X8=r8.pitch;let g8=E2(),G8=U7(o1,M8,X8,{entrance:E8,aspect:K.clientWidth/K.clientHeight,free:g8.free,shift:(g8.bottom-g8.top)/2/g8.height,extent:R2?.extent||0,least:R2?30:22,low:R2?.low,wall:R2?.wall,...j2(R2,P1&&!s,X8)});if(window.__orbit)window.__orbit.focus={id:Q,azimuth:M8,pitch:X8,...G8};f2=G8.extent,h8=new U2.Vector3(...G8.target);let N3=R2?.look?R2.front:G8.entrance;M2.focusPin=R2?.front?{id:Q,pt:new U2.Vector3(N3[0],o1[4]+1.3,N3[1])}:null;let L3=F3(b8,o1,M8,X8,!0,G8.entrance);if(j8||L3-F3(b8,o1,M8,X8,!1,G8.entrance)>0.05){let n8=W(M8);n1={id:Q,x:G8.entrance[0],z:G8.entrance[1],dx:Math.sin(n8),dz:Math.cos(n8),r:j8?Z(0.45*G8.extent*K.clientWidth/K.clientHeight,4,40):Z(0.3*G8.width,4,14),tx:G8.target[0],tz:G8.target[2],...j8?{back:6}:{},length:Z((j8?20:16)/Math.tan(W(X8)),25,j8?80:60)},_1.cut(n1)}}if(Z2(h8,M8,X8,f2,Math.min(l3,X8)),S1)S1.view=I1.position.clone(),S1.zoom=I1.zoom}let i2=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],L8=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],H1=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],O1=()=>K.clientWidth<K.clientHeight||K.clientHeight<600;function E2(){let Q=K.getBoundingClientRect(),w=0,s=0;for(let P1 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let R1=P1.getBoundingClientRect();if(!R1.height||R1.bottom<Q.top||R1.top>Q.bottom)continue;if((R1.top+R1.bottom)/2-Q.top<Q.height/2){if(!P1.matches(".location")||O1()&&R1.width>0.35*Q.width)w=Math.max(w,R1.bottom-Q.top)}else s=Math.max(s,Q.bottom-R1.top)}if(!L.hidden){let P1=L.getBoundingClientRect(),R1=parseFloat(getComputedStyle(L).translate.split(" ")[1])||0;if(P1.height&&P1.width>0.5*Q.width)s=Math.max(s,Q.bottom-(P1.top-R1)+10)}return{height:Q.height,top:w,bottom:s,free:Z((Q.height-w-s)/Q.height,0.45,1)}}function _2(Q,{pitch:w,from:s,to:P1,prefer:R1,side:c1,cost:o1,depth:d2=1.06}){let r2=K.clientWidth/K.clientHeight,x2=W(w),f2=null,{height:R2,top:K8,bottom:M8,free:X8}=E2();for(let r8=s;r8<=P1;r8+=5){let g8=W(r8),G8=[Math.sin(g8)*Math.cos(x2),Math.sin(x2),Math.cos(g8)*Math.cos(x2)],N3=[Math.cos(g8),-Math.sin(g8)],L3=[G8[1]*-Math.sin(g8),G8[2]*Math.cos(g8)-G8[0]*-Math.sin(g8),-G8[1]*Math.cos(g8)],n8=1/0,p8=-1/0,M3=1/0,j3=-1/0;for(let[w0,g0]of Q){let v0=w0*N3[0]+g0*N3[1],x0=w0*L3[0]+g0*L3[2];n8=Math.min(n8,v0),p8=Math.max(p8,v0),M3=Math.min(M3,x0),j3=Math.max(j3,x0)}let z0=Math.max((j3-M3)*d2/X8,(p8-n8)*c1/r2),k0=z0*(1+o1*Math.abs(r8-R1));if(!f2||k0<f2.cost)f2={a:r8,cost:k0,extent:z0,cx:(n8+p8)/2,cy:(M3+j3)/2,xs:N3,up:L3}}let{xs:E8,up:h8,cx:R8}=f2,b8=f2.cy+(K8-M8)/2/R2*f2.extent,o8=E8[0]*h8[2]-E8[1]*h8[0],j8=new U2.Vector3((R8*h8[2]-E8[1]*b8)/o8,0,(E8[0]*b8-R8*h8[0])/o8);Z2(j8,f2.a,w,f2.extent)}function D2(){if(e(""),O1()){_2([...L8,...H1],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let Q=K.clientWidth/K.clientHeight;_2(i2,{pitch:59,from:-40,to:50,prefer:10,side:Q<1?1.1:1.04,cost:Q<1?0.001:0.003})}function q2(){let Q=new URLSearchParams(location.hash.slice(1)),w=t1[Q.get("place")]||Q.get("place"),s=E7(location.hash);if(s)i3(s,"override"),Y8.source="override";if(Q.get("detail")==="lean"||Q.get("detail")==="full")O7(Q.get("detail")==="lean");U1.restore(Q);let P1=Q.get("at")?.split(",").map(Number),R1=Q.get("orbit")?.split(",").map(Number);if(P1?.length===3&&R1?.length===3&&[...P1,...R1].every(Number.isFinite)&&R1[2]>0){e(P.has(w)?w:""),Z2(new U2.Vector3(Z(P1[0],_.info.bounds[0],_.info.bounds[2]),Z(P1[1],-10,100),Z(P1[2],_.info.bounds[1],_.info.bounds[3])),R1[0],R1[1],R1[2],Z(R1[1],L0,20));return}if(Q.get("view")==="avenue"){g2("avenue");return}if(Q.get("view")==="thu"){g2("thu");return}if(Q.get("view")==="pku"){g2("pku");return}if(Q.get("view")==="all"){D2();return}if(P.has(w)){w2(w);return}D2()}function g2(Q){if(e(""),Q==="all"){D2();return}if(Q==="avenue"){Z2(new U2.Vector3(575,0,-950),0,64,Math.max(3470,850*K.clientHeight/K.clientWidth));return}if(O1()){let w=K.clientWidth<K.clientHeight;if(Q==="thu")_2(H1,{pitch:55,from:-25,to:25,prefer:10,side:w?0.92:1.06,cost:0.002});else _2(L8,{pitch:w?60:55,from:-10,to:40,prefer:20,side:w?0.8:1.1,cost:0.002});return}if(Q==="thu")Z2(new U2.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*K.clientHeight/K.clientWidth));else Z2(new U2.Vector3(-130,0,0),38,53,Math.max(1680,2540*K.clientHeight/K.clientWidth))}X("campus-view").onchange=(Q)=>{g2(Q.target.value),Q.target.value=""},u.onChange(V1),_.onChange(V1),p1.add(u.mesh,_.mesh);let c2=0;function e2(){if(c2++,U?.(c2===2?96:85,c2===2?"正在绘制首帧":"正在组装校园建筑"),c2===2){if(U1.invalidate(),K1=!0,S1&&a===S1.id&&S1.view?.equals(I1.position)&&I1.zoom===S1.zoom)w2(S1.id)}h1(),V1()}if(T1=P0(E1,$1,V1,e2,k,u.thematic,"art/3d/",D,(Q)=>P.get(Q)?.name),m1=P0(E1,c,V1,e2,k,_.thematic,"art/tsinghua/",D,(Q)=>P.get(Q)?.name),K2=X7(E1,[{campus:"pku",models:J1.models,architecture:T1},{campus:"thu",models:C1.models,architecture:m1}],f1.height,V1,()=>U1.recast()),a1=_7(p1,[{campus:"pku",architecture:T1},{campus:"thu",architecture:m1}],f1.height,V1),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:T1,thuArchitecture:m1,landmarks:K2,streetLife:a1,scene:p1,camera:I1,terrain:f1.height,catalogs:[J1,C1]};J2=g5(p1,u,V1,f1.height,d,_.thematic);let C8=K5();N=H5(p1,_,C8,V1),W5(J2.roads,f1.height,_.info.bounds,_,V5(),V1);let C=M5(p1,f1.height,N5(),V1),f=G5(p1,f1.height,U5(),V1);if(window.__iso)Object.assign(window.__iso,{cityBlocks:C,cityTrees:f});Promise.allSettled([d.heavy,C8,_1.loaded]).then($5);let n,t=new Promise((Q)=>{n=Q});Promise.all([k3,t]).then(()=>{let Q=[T1,m1].filter((w)=>w.inView(I1)).map((w)=>w.requestAppearance());return Promise.allSettled(Q)}).then(t0),U?.(74,"正在组装校园建筑");{let Q=new U2.WebGLRenderTarget(1,1);R.setRenderTarget(Q),R.compileAsync(p1,I1).catch(()=>{}).finally(()=>Q.dispose()),R.setRenderTarget(null)}let x1=X("zone-legend"),w1=X("zone-list"),l1=[[u,J2.data.districts],[_,_.info.districts]].flatMap(([Q,w])=>w.map((s,P1)=>{let R1=[1,3,5].map((o1)=>parseInt(s.color.slice(o1,o1+2),16)/255);Q.thematic.zoneColors.value[P1].set(...R1);let c1=document.createElement("button");return c1.type="button",c1.textContent=s.name,c1.style.setProperty("--zone",s.color),w1.append(c1),c1.setAttribute("aria-pressed","false"),c1.onclick=()=>{w1.querySelectorAll("button").forEach((R2)=>R2.setAttribute("aria-pressed",String(R2===c1))),u.set("activeZone",-1),_.set("activeZone",-1),Q.set("activeZone",P1+1),e("");let[o1,d2,r2,x2]=s.bounds,f2=new U2.Vector3((o1+r2)/2,f1.height(...s.center),(d2+x2)/2);Z2(f2,0,64,Math.max((r2-o1)*K.clientHeight/K.clientWidth,x2-d2)*1.28+35)},{name:s.name,pt:new U2.Vector3(s.center[0],f1.height(...s.center)+2,s.center[1])}}));function T2(){f1.set("activeZone",0),w1.querySelectorAll("button").forEach((Q)=>Q.setAttribute("aria-pressed","false")),D2()}X("drive-arrows").onchange=(Q)=>{J2.guide.visible=Q.target.checked,N.guide.visible=Q.target.checked,V1()},X("zone-all").onclick=T2,X("districts").onchange=(Q)=>{let w=Q.target.checked;if(x1.hidden=!w,f1.set("districtView",w),M2.zones=w?l1:null,w)T2();W8(),V1()};let X2=new U2.BufferGeometry,F2=[];for(let[Q,w]of v.points)F2.push(Q,f1.height(Q,w)+0.15,w);X2.setAttribute("position",new U2.Float32BufferAttribute(F2,3));let v2=new U2.Points(X2,new U2.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));v2.visible=!1,v2.renderOrder=3,p1.add(v2),new ResizeObserver(()=>{S(),S2()}).observe(K),U8(()=>{S2(),h1(),V1()});function z2(Q,w=0){Z2(y.target.clone(),H(y.getAzimuthalAngle())+Q,90-H(y.getPolarAngle())+w,A(),90-H(y.maxPolarAngle))}function B2(Q){I1.zoom=Z(I1.zoom*Q,y.minZoom,y.maxZoom),I1.updateProjectionMatrix(),y.update(),u1()}O.onchange=()=>{let Q=O.value;if(X("find-place").value)X("find-place").value="",W3();Q?w2(Q):D2()},X("fit").onclick=D2,X("north").onclick=()=>z2(-H(y.getAzimuthalAngle())),X("plus").onclick=()=>B2(1.35),X("minus").onclick=()=>B2(0.7407407407407407),X("turn-left").onclick=()=>z2(-45),X("turn-right").onclick=()=>z2(45);let Z8=X("map-layers"),T8=X("layers-button"),o2;function O8(Q){if(v3(Z8,T8,Q),!Q)return;let w=P.get(a),s=X("place-evidence");if(s.replaceChildren(),!w?.source)return;o2??=fetch("data/appearance-references.json").then((P1)=>{if(!P1.ok)throw Error(P1.status);return P1.json()}).catch(()=>{return o2=null,{}}),o2.then((P1)=>{let R1=P1[w.id];if(!R1||a!==w.id||Z8.hidden||!s.isConnected)return;let c1=document.createElement("p");if(c1.textContent=R1.note+" ",R1.url){let o1=document.createElement("a");o1.href=R1.url,o1.target="_blank",o1.rel="noreferrer",o1.textContent="复核资料",c1.append(o1)}s.querySelector("[data-appearance]")?.remove(),c1.dataset.appearance="",s.append(c1)}),s.append(document.createTextNode(w.name+(w.heightNote?" · "+w.heightNote:"")+"。"+(w.formNote||"")+" "));for(let[P1,R1]of[[w.source,"位置来源"],[w.guide,w.heightNote?"标高依据":"校方导览"],[w.formSource,"立面资料"]]){if(!P1||!/^https?:/.test(P1))continue;let c1=document.createElement("a");c1.href=P1,c1.target="_blank",c1.rel="noreferrer",c1.textContent=R1,s.append(c1," ")}}T8.onclick=()=>O8(T8.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(Q)=>{if(!Z8.hidden&&!Z8.contains(Q.target)&&!T8.contains(Q.target)&&!(g3()&&Q.target.closest("#orbit-canvas,#pins"))&&!Q.target.closest(".zoom,.orientation"))O8(!1)}),T8.addEventListener("keydown",(Q)=>{if(Q.key==="Escape")O8(!1)}),Z8.addEventListener("keydown",(Q)=>{if(Q.key==="Escape")O8(!1),T8.focus()});function W8(){let Q=Number(X("basemap").value),w=Q===0,s=w&&!M2.contours;X("terrain-note").hidden=!M2.contours,M2.flat=!s,U1.physical(s&&!X("districts").checked&&!Z8.querySelector("[data-layer=canopyHeights]").checked&&!Z8.querySelector("[data-layer=compareWater]").checked),f1.set("baseline",Q),E1.visible=s;let P1=Z8.querySelector("[data-layer=roads]").checked;if(J2.roads.visible=w&&P1,N.roads.visible=s&&P1,J2.sports.visible=w,N.sports.visible=s,_1.group.visible=s&&X("trees").checked,X("trees").disabled=!s,X("outline-control").hidden=w,X("baseline-credit").hidden=w,X("raster-credit").hidden=w,X("raster-credit").textContent=Q===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",Q===3)X("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(Q===1)X("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(Q===2)X("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";V1()}X("source-photo").addEventListener("click",()=>{let{x:Q,z:w}=y.target,s=Math.max(55,Math.min(650,A()*0.54)),P1=[116.304+(Q-s)/85403.82,39.992-(w+s)/111034.48,116.304+(Q+s)/85403.82,39.992-(w-s)/111034.48],R1=new URLSearchParams({bbox:P1.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});X("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+R1}),X("imagery-link").addEventListener("click",()=>{let{x:Q,z:w}=y.target,s=new URL("https://www.arcgis.com/apps/mapviewer/index.html");s.search=new URLSearchParams({basemap:"satellite",center:[116.304+Q/85403.82,39.992-w/111034.48].map((P1)=>P1.toFixed(6)).join(","),level:"18"}),X("imagery-link").href=s.href}),X("basemap").onchange=W8,X("outlines").onchange=(Q)=>{f1.set("outlines",Q.target.checked),V1()},X("trees").onchange=W8,X("name-density").onchange=(Q)=>{M2.density=Q.target.value,V1()},X("history-trees").onchange=(Q)=>{v2.visible=Q.target.checked,X("history-legend").hidden=!v2.visible,V1()},X("coordinates").onchange=(Q)=>{M2.coordinates=Q.target.checked,X("ground-readout").hidden=!Q.target.checked,X("map-centre").hidden=!Q.target.checked,V1()},X("laser-points").onchange=(Q)=>{M2.laser=Q.target.checked,V1()};for(let Q of Z8.querySelectorAll("[data-layer]"))Q.onchange=()=>{let w=Q.dataset.layer;if(f1.set(w,Q.checked),w==="roads")J2.roads.visible=Q.checked&&Number(X("basemap").value)===0,N.roads.visible=J2.roads.visible&&!M2.contours;if(w==="contours")M2.contours=Q.checked,X("height-legend").hidden=!Q.checked,W8();if(w==="canopyHeights"||w==="compareWater")W8();if(w==="canopyHeights")X("canopy-legend").hidden=!Q.checked;if(w==="compareWater")X("water-legend").hidden=!Q.checked;V1()};X("contour-step").onchange=(Q)=>{M2.interval=Number(Q.target.value),f1.set("interval",M2.interval),Z8.querySelector("[data-layer=contours]").checked=!0,f1.set("contours",!0),M2.contours=!0,X("height-legend").hidden=!1,W8(),V1()};let N8=X("find-place"),d8=[...O.options].filter((Q)=>Q.value),X3=new Map(d8.map((Q)=>[Q.value,Q])),s1=(Q)=>!!t8.find((w)=>w.place===Q||w.replaces.includes(Q)||w.clip?.model===Q)||!!P.get(Q)?.members?.some((w)=>t8.some((s)=>s.replaces.includes(w))),m2=T7(d8.map((Q)=>P.get(Q.value)||{id:Q.value,name:Q.textContent}),{landmark:s1,featured:(Q)=>Y2.has(Q.id)||!!Q.major,locate:(Q)=>{let w=y1.get(Q.id),s=w?w.origin:P2.anchor(Q);return w?[s[0],s[2]]:[s.x,s.z]}}),l8=(Q,w,s)=>{let P1=!1;for(let R1=0,c1=Q.length-1;R1<Q.length;c1=R1++){let[o1,d2]=Q[R1],[r2,x2]=Q[c1];if(d2>s!==x2>s&&w<(r2-o1)*(s-d2)/(x2-d2)+o1)P1=!P1}return P1},Y3=()=>{let{x:Q,z:w}=y.target;return{campus:l8(H1,Q,w)?"thu":"pku",at:[Q,w]}},Q8={thu:"清华",pku:"北大"},S8=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),s2=X("place-matches"),e8=new Map(d8.map((Q)=>[Q,Q.parentElement])),S3=!1;function R0(Q){if(!Q)return;if(N8.value="",s2.hidden=!0,W3(),w2(Q.value),N8.blur(),s2.contains(document.activeElement))K.focus({preventScroll:!0})}function W3(){let Q=N8.value.trim().toLowerCase(),w=Y3(),s=Q?m2(Q,w).map((R1)=>X3.get(R1.id)):d8,P1=Q?[]:D1().map((R1)=>X3.get(R1)).filter(Boolean);if(!s2.hidden)s2.hidden=!Q&&!P1.length;if((Q||P1.length)&&document.activeElement===N8){s2.replaceChildren();let R1=new Map;if(!Q)R1.set("最近",P1);for(let c1 of Q?s.slice(0,8):[]){let o1=P.get(c1.value)?.campus==="thu"?"thu":"pku",d2=e8.get(c1).label,r2=o1===w.campus||d2.includes(Q8[o1])?d2:d2+" · "+Q8[o1];if(!R1.has(r2))R1.set(r2,[]);R1.get(r2).push(c1)}for(let[c1,o1]of R1){let d2=document.createElement("div");d2.className="match-section",d2.setAttribute("role","presentation"),d2.textContent=c1,s2.append(d2);for(let r2 of o1){let x2=document.createElement("button");x2.type="button",x2.title=r2.textContent,x2.setAttribute("aria-label",r2.textContent+"，"+c1);let f2=document.createElement("i"),R2=document.createElement("span"),K8=document.createElement("b");f2.className="match-glyph",f2.setAttribute("aria-hidden","true"),f2.innerHTML=c0(r2.textContent,e8.get(r2).label),K8.textContent=r2.textContent,R2.append(K8),x2.append(f2,R2),x2.onclick=()=>R0(r2),s2.append(x2)}}if(Q&&!s.length){let c1=document.createElement("p");c1.textContent="没有匹配的地点",s2.append(c1)}if(!S8.matches){let c1=N8.closest(".location");s2.style.top=c1.offsetTop+c1.offsetHeight+8+"px",s2.style.left=c1.offsetLeft+"px",s2.style.width=Math.max(c1.offsetWidth,340)+"px"}s2.hidden=!1}if(!S8.matches||S3){if(Q||S3){for(let R1 of Q2.values())R1.replaceChildren();for(let R1 of S8.matches?d8:s)e8.get(R1).append(R1)}S3=!!Q&&!S8.matches,O.options[0].textContent=Q&&!s.length?"没有匹配的地点":"浏览校园",O.value=S3?"":a}return s[0]}function q0(){if(S8.matches&&document.activeElement===N8)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",q0),N8.onfocus=()=>{q0(),W3()},N8.oninput=W3,N8.onkeydown=(Q)=>{if(Q.isComposing)return;if(Q.key==="Enter")R0(W3()),Q.preventDefault();if(Q.key==="ArrowDown"&&!s2.hidden)Q.preventDefault(),s2.querySelector("button")?.focus();if(Q.key==="Escape")s2.hidden=!0,N8.blur()};let S0=(Q)=>{if(!s2.contains(Q.relatedTarget)&&Q.relatedTarget!==N8)s2.hidden=!0};N8.addEventListener("focusout",S0),s2.addEventListener("focusout",S0),s2.onkeydown=(Q)=>{if(Q.key==="Escape"){N8.focus(),s2.hidden=!0;return}if(Q.key==="ArrowDown"||Q.key==="ArrowUp"){Q.preventDefault();let w=[...s2.querySelectorAll("button")],s=w.indexOf(Q.target);(Q.key==="ArrowDown"?w[s+1]:w[s-1]||N8)?.focus()}},S8.addEventListener("change",()=>{s2.hidden=!0,W3()});let $3=null;M.addEventListener("pointerdown",(Q)=>{$3=Q.isPrimary&&Q.button===0&&!Q.shiftKey?[Q.clientX,Q.clientY]:null}),M.addEventListener("pointercancel",()=>$3=null),M.addEventListener("pointermove",(Q)=>{if($3&&Math.hypot($3[0]-Q.clientX,$3[1]-Q.clientY)>4)$3=null});function j0(Q,w){if(!K1||!E1.visible)return;let s=M.getBoundingClientRect();q.set((Q-s.left)/s.width*2-1,1-(w-s.top)/s.height*2),E.setFromCamera(q,I1);let P1=[T1.pick(E),m1.pick(E),K2.pick(E)].filter(Boolean).sort((R1,c1)=>R1.distance-c1.distance)[0];if(P1)w2(P1.id)}M.addEventListener("pointerup",(Q)=>{if($3)j0(Q.clientX,Q.clientY);$3=null});let q7=u0(M,{read:()=>({x:y.target.x,z:y.target.z,heading:H(y.getAzimuthalAngle()),pitch:90-H(y.getPolarAngle()),span:A()}),apply:(Q)=>Z2(new U2.Vector3(Q.x,y.target.y,Q.z),Q.heading,Q.pitch,Q.span),limits:()=>({min:200/y.maxZoom,max:200/y.minZoom}),fixed:()=>F,start:()=>y.dispatchEvent({type:"start"}),end:()=>y.dispatchEvent({type:"end"}),pick:j0});return window.addEventListener("keydown",(Q)=>{if(!D()||Q.target.closest?.("select,input,a,button")||Q.ctrlKey||Q.metaKey)return;switch(Q.key){case"ArrowLeft":z2(-10);break;case"ArrowRight":z2(10);break;case"ArrowUp":z2(0,5);break;case"ArrowDown":z2(0,-5);break;case"+":case"=":B2(1.25);break;case"-":B2(0.8);break;case"Home":D2();break;default:return}Q.preventDefault()}),M.addEventListener("webglcontextlost",(Q)=>{Q.preventDefault(),z.lose()}),M.addEventListener("webglcontextrestored",()=>z.restore()),{resume(Q){let w=new URLSearchParams(location.search).get("pixel")==="1",s=w&&new URLSearchParams(location.search).get("panel")==="weather"&&(!W1||Q);F=w,y.enableRotate=!F,$.classList.toggle("fixed-projection",F),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",F);for(let R1 of $.querySelectorAll("nav a"))if(R1.dataset.resume===(F?"pixel":"orbit"))R1.setAttribute("aria-current","page");else R1.removeAttribute("aria-current");if(F)v1(!1);else v1(X("rotate-mode").getAttribute("aria-pressed")==="true");if(X("north").disabled=F,F)document.title="云上校园 · 等距模式";if(U1.resume(),S(),S2(),!W1)Z2(new U2.Vector3,40,34,320),W1=!0,Q=!0;if(Q)q2();if(n(),s&&X("env-panel").hidden)X("env-button").click();N1(),h1(),V1()},suspend(){if(q7.cancel(),U1.suspend(),z1.release(),x.release(),clearTimeout(g1),k1=!1,$.classList.remove("manipulating"),K2?.motion(!1),U1.motion(!1),clearTimeout(N2),clearTimeout($2),$2=0,cancelAnimationFrame(i1),i1=0,O8(!1),X("env-button").getAttribute("aria-expanded")==="true")X("env-button").click()},flush:N1}}export{F$ as mountOrbit};
