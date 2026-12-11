import{a as a8,b as d0,c as P7,d as L7,e as C7,f as T7,g as q7}from"./app-mnbkwz3q.js";import{la as c3,ma as j8,na as u2,oa as F7}from"./app-hfxnr8w7.js";import{pa as $0,qa as O5,ra as q3,sa as H3,ua as B3,va as J0}from"./app-3k7vrh9e.js";import{Ja as g3,Ka as I3,La as X8,Ma as p2,Na as A7,Oa as i3,Pa as N8,Qa as O7,Ra as E7,Ta as v3}from"./app-kmnrtnd8.js";import{rc as Y1}from"./app-ch9kdhag.js";function b0($,J){let Y=J.info.offsets[$.id]??J.height($.origin[0],$.origin[2]),[U,D,X,B,K,H]=$.bounds;if((B-U)*(H-X)<30&&K-D<8){let M=[0,0.5,1].flatMap((Z)=>[0,0.5,1].map((V)=>J.height(U+(B-U)*Z,X+(H-X)*V))),A=D+Y-Math.max(...M);if(A>0.15)Y-=A}return Y}function f0($,J,Y,U,D){let X=Y.heading*Math.PI/180,B=Y.span/D,K=($-U/2)*B,H=(J-D/2)*B/Math.sin(Y.pitch*Math.PI/180);return[K*Math.cos(X)+H*Math.sin(X),H*Math.cos(X)-K*Math.sin(X)]}function y0([$,J]){let Y=J.x-$.x,U=J.y-$.y;return{x:($.x+J.x)/2,y:($.y+J.y)/2,distance:Math.max(1,Math.hypot(Y,U)),angle:Math.atan2(U,Y)}}function S7($,J,Y){if(Y)return"transform";let[U,D]=J.map((K,H)=>({x:K.x-$[H].x,y:K.y-$[H].y})),X=Math.hypot(U.x+D.x,U.y+D.y)/2,B=Math.hypot(U.x-D.x,U.y-D.y)/2;if(X>=5&&X>B*1.4&&U.x*D.x+U.y*D.y>0)return"orbit";if(B>=5)return"transform";return null}function j7($,J,Y,U,D,X,B,K){let H={...$},M=J[0],A=Y[0];if(Y.length===2){if(M=y0(J),A=y0(Y),U==="orbit")return H.heading-=(A.x-M.x)*0.3,H.pitch=Math.max(20,Math.min(65,$.pitch-(A.y-M.y)*0.22)),H;H.span=Math.min(K.max,Math.max(K.min,$.span*M.distance/A.distance));let W=A.angle-M.angle;if(!D)H.heading+=Math.atan2(Math.sin(W),Math.cos(W))*180/Math.PI}let Z=f0(M.x,M.y,$,X,B),V=f0(A.x,A.y,H,X,B);return H.x+=Z[0]-V[0],H.z+=Z[1]-V[1],H}function u0($,{read:J,apply:Y,limits:U,fixed:D,start:X,end:B,pick:K}){let H=new Map,M=[],A=[],Z=null,V=null,W=0,G=()=>Array.from(H.values());function R(){if(cancelAnimationFrame(W),W=0,!H.size||H.size>2)return;let z=G();if(z.every((O,m)=>O.x===M[m].x&&O.y===M[m].y))return;if(z.length===2){let O=S7(A,z,D());if(O)Z=O,A=z;if(!Z)return}if(z.length===1&&V)return;Y(j7(J(),M,z,Z,D(),$.clientWidth,$.clientHeight,U())),M=z}function F(){M=G(),A=M,Z=null}function S(z){let O=$.getBoundingClientRect();return{x:z.clientX-O.left,y:z.clientY-O.top}}function P(z){if(z.pointerType!=="touch")return;z.stopImmediatePropagation(),R();let O=S(z);if(V=H.size===0?O:null,!H.size)X();H.set(z.pointerId,O),$.setPointerCapture(z.pointerId),F()}function I(z){if(!H.has(z.pointerId))return;z.stopImmediatePropagation();let O=S(z);if(V&&Math.hypot(V.x-O.x,V.y-O.y)>4)V=null;if(H.set(z.pointerId,O),!W)W=requestAnimationFrame(R)}function j(z){if(!H.has(z.pointerId))return;if(z.stopImmediatePropagation(),z.type==="pointerup")I(z);else V=null;if(R(),H.delete(z.pointerId),F(),!H.size){if(B(),V)K(z.clientX,z.clientY)}V=null}function q(){cancelAnimationFrame(W),W=0,V=null;let z=[...H.keys()];H.clear(),F();for(let O of z)if($.hasPointerCapture(O))$.releasePointerCapture(O);if(z.length)B()}for(let[z,O]of Object.entries({pointerdown:P,pointermove:I,pointerup:j,pointercancel:j,lostpointercapture:j}))$.addEventListener(z,O,!0);return window.addEventListener("blur",q),{cancel:q}}import*as t2 from"three";var Q3=[-2700,-4200,4400,2400];import*as y2 from"three";var C1={envSun:{value:new y2.Vector3(0,1,0)},envBeam:{value:new y2.Vector3(1,1,1)},envSky:{value:new y2.Vector3(0.7,0.7,0.7)},envGround:{value:new y2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new y2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLandMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new y2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new y2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new y2.Vector4},envPhenology:{value:new y2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new y2.Vector3},envGlow:{value:new y2.Vector3},envFocus:{value:new y2.Vector3},envEye:{value:new y2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envShadowNear:{value:null},envNearMatrix:{value:new y2.Matrix4},envNearInfo:{value:new y2.Vector4(1,0,0,0)},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new y2.Matrix4},envTopInfo:{value:new y2.Vector4(640,200,0,0)},envHeightMask:{value:0}},k7=[0.085,0.16,0.33],w7=[0.05,0.06,0.07];function s3($,J){let Y=Math.max($,-3),U=1/(Math.sin(Y*Math.PI/180)+0.15*Math.pow(Y+3.885,-1.253));return k7.map((D,X)=>Math.exp(-(D+w7[X]*(1+4*J))*U))}var h0=($,J,Y)=>{return $=Math.min(1,Math.max(0,($-J)/(Y-J))),$*$*(3-2*$)},r3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function a3({alt:$,cloud:J,rain:Y,snow:U,haze:D,day:X,twilight:B,daylight:K}){let H=(x,l)=>Math.exp(-(((X-x)/l)**2)),M=H(205,60),A=H(15,50)+H(365,50),Z=0.08+0.1*M-0.03*A+0.6*D+0.15*Y,V=s3(60,Z),W=s3(Math.max($,-1),Z).map((x,l)=>(x/V[l])**0.6),G=s3(Math.max($,6),Z).map((x,l)=>(x/V[l])**0.6),R=r3(G),F=[1.42,0.88,0.47],S=1-h0($,-1,7),P=G.map((x,l)=>x/R*(1-S)+F[l]*S),I=h0($,-1,0.6),j=Math.max(r3(W),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),q=0.92+0.06*K,z=P.map((x)=>q*x*j*I*(1-J*0.94)),O=J*B*(0.3+0.08*K-0.07*Y+0.06*U),m=(0.72-0.14*K*(1-J))*(1-J)+J,g=[(0.46+0.1*B+0.3*K)*m+O,(0.55+0.09*B+0.255*K)*m+O*0.97,(0.69+0.03*B+0.22*K)*m+O*0.9],n=r3(g),Z1=Math.min(1,Z*0.9+D*0.6);g=g.map((x,l)=>x*(1-Z1)+n*[1.03,1,0.96][l]*Z1);let b=g.map((x,l)=>x*[0.7,0.66,0.56][l]+z[l]*0.16*[1,0.96,0.88][l]);return{beam:z,sky:g,ground:b}}function p0($,J,Y){let U=null,D=0,X=new y2.OrthographicCamera;X.layers.set(2);let B=new y2.Color(16777215);return{render(K,H,M,A){if(D!==M)U?.dispose(),U=new y2.WebGLRenderTarget(M,M,{minFilter:y2.NearestFilter,magFilter:y2.NearestFilter,generateMipmaps:!1}),D=M;let Z=new y2.Box3().setFromPoints(H),V=Z.getCenter(new y2.Vector3);X.position.set(V.x,Z.max.y+10,V.z),X.up.set(0,0,-1),X.lookAt(V.x,Z.min.y,V.z),X.updateMatrixWorld();let W=Math.max(Z.max.x-Z.min.x,Z.max.z-Z.min.z);Object.assign(X,{left:-W/2,right:W/2,top:W/2,bottom:-W/2,near:1,far:Z.max.y-Z.min.y+20}),X.updateProjectionMatrix(),J.envTopMatrix.value.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),J.envTopInfo.value.set(W,X.far-X.near,0,0);let{background:G,overrideMaterial:R}=K,F=$.getRenderTarget();K.background=B,K.overrideMaterial=Y;let S=(P)=>{$.setRenderTarget(P),$.render(K,X)};if(A)A(U,S);else S(U);$.setRenderTarget(F),K.overrideMaterial=R,K.background=G,J.envTop.value=U.texture},dispose(){U?.dispose(),J.envTop.value=null}}}var $8=`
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
`;var g7=40;function m0($,J,Y){let U=new t2.Scene,D=new t2.Camera,X=new t2.Frustum,B=new t2.Matrix4,K=J.map(([I,j])=>new t2.Box3(new t2.Vector3(I,-12,j),new t2.Vector3(I+64,20,j+64))),H=matchMedia("(prefers-reduced-motion: reduce)"),M={...C1,frame:{value:null},crop:{value:new t2.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new t2.Matrix4},upUV:{value:new t2.Vector2},ceiling:{value:1},texel:{value:new t2.Vector2(1,1)}},A=new t2.Vector4,Z=new t2.ShaderMaterial({uniforms:M,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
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
      }`}),V=new t2.Mesh(new t2.PlaneGeometry(2,2),Z);V.frustumCulled=!1,U.add(V);let W,G;function R(){clearTimeout(W),cancelAnimationFrame(G)}function F(){if(document.hidden||!M.frame.value)return;if(M.seconds.value=performance.now()/1000,$.render(U,D),M.waves.value>0&&!H.matches)W=setTimeout(()=>{G=requestAnimationFrame(F)},40)}function S(I){return I.updateMatrixWorld(),X.setFromProjectionMatrix(B.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse)),K.some((j)=>X.intersectsBox(j))}function P(){if(R(),!document.hidden)Y()}return H.addEventListener("change",P),document.addEventListener("visibilitychange",P),{reach(I){return I.updateMatrixWorld(),A.set(0,1,0,0).applyMatrix4(I.matrixWorldInverse),2*g7*Math.abs(A.y)},eligible(I){return!H.matches&&!document.hidden&&S(I)},present(I,j,q){R(),M.frame.value=j.texture,M.crop.value.copy(j.crop),M.ceiling.value=j.ceiling??1;let z=j.texture.image;if(z?.width)M.texel.value.set(1/z.width,1/z.height);M.waves.value=q,M.toWorld.value.multiplyMatrices(I.matrixWorld,I.projectionMatrixInverse),A.set(0,1,0,0).applyMatrix4(I.matrixWorldInverse).applyMatrix4(I.projectionMatrix),M.upUV.value.set(A.x*0.5,A.y*0.5),F()},stop:R,release(){R(),M.frame.value=null}}}var g8=($)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+$+"</svg>",v7={gate:g8('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6a3 3 0 0 1 6 0v6"/><path d="M3 20h18"/>'),library:g8('<path d="M5 4.5h4.5a2.5 2.5 0 0 1 2.5 2.5v13a2 2 0 0 0-2-2H5z"/><path d="M19 4.5h-4.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h5z"/>'),water:g8('<path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),food:g8('<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.2 1.3-3.5 3.7-3.5 7v3H17"/>'),sport:g8('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/><path d="M6 6c3 2.5 3 9.5 0 12M18 6c-3 2.5-3 9.5 0 12"/>'),home:g8('<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'),monument:g8('<path d="M10 3h4l1 13H9z"/><path d="M7 16h10v4H7z"/><path d="M5 20h14"/>'),garden:g8('<path d="M12 21v-7"/><path d="M12 14c-4 0-6.5-2.8-6.5-6.5C9.5 7.5 12 10 12 14Z"/><path d="M12 14c4 0 6.5-2.8 6.5-6.5-4 0-6.5 2.5-6.5 6.5Z"/>'),hall:g8('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>'),station:g8('<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9.5 14h.01M14.5 14h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4"/>'),building:g8('<path d="M5 20.5V5.5l7-2v17M12 7.5l7 2v11"/><path d="M8 8h1M8 11h1M8 14h1M15 12h1M15 15h1"/><path d="M3 20.5h18"/>'),road:g8('<path d="M8 3.5 5 20.5M16 3.5l3 17"/><path d="M12 4v2.5M12 10.5v3M12 17.5v3"/>'),pin:g8('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>')},x7=[["station",/站|地铁|出口/],["road",/路$|街$|大道|道路|胡同/],["gate",/[东西南北]门|校门|门$/],["library",/图书馆|书馆|档案馆|书店/],["water",/湖|池|河|塘|泉|溪|水/],["food",/食堂|餐厅|饭|咖啡|面包|超市|小吃|美食/],["sport",/体育|运动|球场|操场|游泳|田径|健身|网球|篮球|足球/],["home",/宿舍|公寓|斋|学生.*楼|家属|住宅|楼群|园区|里$/],["monument",/像$|碑|塔|钟|亭|雕|石舫|华表|日晷/],["garden",/园$|花园|林|山|岛|草坪/],["hall",/讲堂|礼堂|剧院|博物馆|纪念馆|艺术馆|展览|音乐厅/],["building",/楼|馆|院|中心|所|厅|堂|室|部|系/]];function b7($="",J=""){for(let Y of[$,J])for(let[U,D]of x7)if(D.test(Y))return U;return"pin"}function c0($,J){return v7[b7($,J)]}function l0($,J,Y){let[U,D,X,B]=d0.bounds,K=360,H=J.getAzimuthalAngle(),M=J.getPolarAngle(),A=Math.sin(H),Z=Math.cos(H),V=Math.max(0.1,Math.cos(M)),W=Math.sin(M)/V,G=($.right-$.left)/($.top-$.bottom),R=G*Math.abs(Z)+Math.abs(A)/V,F=G*Math.abs(A)+Math.abs(Z)/V,S=Math.min((X-U-720)/R,(B-D-720)/F),P=Math.min(($.top-$.bottom)/$.zoom,S),I=J.target,j=(x,l,_)=>Math.max(l,Math.min(_,x));I.y=j(I.y,-10,100);let q=P*R/2,z=P*F/2,O=I.y*W*A,m=I.y*W*Z;I.x=j(I.x,Math.max(Y[0],U+360+q+O),Math.min(Y[2],X-360-q+O)),I.z=j(I.z,Math.max(Y[1],D+360+z+m),Math.min(Y[3],B-360-z+m));let g=P*0.65*W+500,n=Math.max(3600,g+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(n).add(I);let Z1=($.top-$.bottom)/P,b=n+g+400;if(Math.abs($.zoom-Z1)>0.0000000001||Math.abs($.far-b)>0.001)$.zoom=Z1,$.far=b,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as E8 from"three";function o0($){let J=new E8.OrthographicCamera,Y=new E8.Matrix4,U=new E8.Matrix4,D=new E8.Vector2,X=new E8.Vector4,B={texture:null,crop:X,drawn:!1,ceiling:1},K=new Map,H=null,M="",A=!1,Z=!1,V=[0,0,0,0],W=[],G=new E8.Vector3;function R(S,P){let I=1/0,j=1/0,q=-1/0,z=-1/0;for(let O of W)for(let m=0;m<8;m++){G.set(m&1?O.max.x:O.min.x,m&2?O.max.y:O.min.y,m&4?O.max.z:O.min.z).applyMatrix4(U);let g=(G.x+1)/2*S,n=(G.y+1)/2*P;I=Math.min(I,g),j=Math.min(j,n),q=Math.max(q,g),z=Math.max(z,n)}return I=Math.max(V[0],Math.floor(I)-2),j=Math.max(V[1],Math.floor(j)-2),q=Math.min(V[2],Math.ceil(q)+2),z=Math.min(V[3],Math.ceil(z)+2),q>I&&z>j?[I,j,q-I,z-j]:null}function F(S){Y.copy(U).multiply(S.matrixWorld).multiply(S.projectionMatrixInverse);let P=Y.elements;X.set(P[0],P[5],(1+P[12]-P[0])/2,(1+P[13]-P[5])/2)}return{get damageDraw(){return Boolean(B.damageDraw)},invalidate(){A=!1,W.length=0},damage(S){if(!A)return;for(let P of S)W.push(P.clone())},get scissored(){return V[2]-V[0]<(H?.width||0)||V[3]-V[1]<(H?.height||0)},release(){for(let S of K.values())S.dispose();K.clear(),H=null,M="",B.texture=null,A=!1},capture(S,P,I=1,j=4,q=0){if(S.updateMatrixWorld(),$.getDrawingBufferSize(D),I<1)D.set(Math.max(1,Math.round(D.x*I)),Math.max(1,Math.round(D.y*I)));j=Math.min(j,$.capabilities.maxSamples);let z=I+"/"+j;if(z!==M)M=z,A=!1,H=K.get(M)||null;B.drawn=!1;let O=0.87,m=Math.ceil(D.y*(1/O-1)/2),g=q?Math.ceil(D.y*0.75):0,n=(S.top-S.bottom)/S.zoom/D.y,Z1=q?Math.min(m+g,Math.max(m,Math.ceil(q/n))):0,b=D.x+2*Math.ceil(D.x*(1/O-1)/2),x=D.y+2*m+g;if(!H){H=new E8.WebGLRenderTarget(b,x,{minFilter:E8.LinearFilter,magFilter:E8.LinearFilter,generateMipmaps:!1,samples:j}),K.set(M,H);for(let[d,B1]of K)if(K.size>2&&B1!==H)B1.dispose(),K.delete(d)}else if(H.width!==b||H.height!==x)H.setSize(b,x),A=!1;if(A)F(S);if(A)X.z=Math.round(X.z*b)/b,X.w=Math.round(X.w*x)/x;let l=X.z*b,_=X.w*x,c=l+X.x*b,o=Math.min(x,_+X.y*x+Z1),f=16,i=!A||J.quaternion.angleTo(S.quaternion)>0.000001||Math.abs(X.x*b/D.x-1)>0.00001||Math.abs(X.y*x/D.y-1)>0.00001;if(i||l<V[0]+(q&&V[0]>0?f:0)-0.001||_<V[1]-0.001||c>V[2]-(q&&V[2]<b?f:0)+0.001||o>V[3]+0.001||_+X.y*x>V[3]+0.001){J.copy(S),J.left*=b/D.x,J.right*=b/D.x;let d=S.top+S.bottom+g*(S.top-S.bottom)/D.y/S.zoom,B1=(S.top-S.bottom)*(D.y+2*m+g)/D.y/2;J.top=d/2+B1,J.bottom=d/2-B1,J.updateProjectionMatrix(),J.updateMatrixWorld(),U.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse);let q1=(b-D.x)/2,v1=Z&&i,f1=q?Math.min(x,2*m+D.y+Z1):x;if(v1)V.splice(0,4,Math.max(0,q1-(q?f:0)),m,Math.min(b,q1+D.x+(q?f:0)),q?f1:m+D.y);else V.splice(0,4,0,0,b,f1);let K2=$.getRenderTarget();H.scissor.set(V[0],V[1],V[2]-V[0],V[3]-V[1]),H.scissorTest=v1,$.setRenderTarget(H);try{P(J)}finally{H.scissorTest=!1,H.scissor.set(0,0,b,x),$.setRenderTarget(K2)}A=!0,B.drawn=!0,W.length=0,F(S),Z=!0}else if(W.length){let d=R(b,x);if(W.length=0,d){let B1=$.getRenderTarget();H.scissor.set(...d),H.scissorTest=!0,$.setRenderTarget(H),B.damageDraw=!0;try{P(J)}finally{B.damageDraw=!1,H.scissorTest=!1,H.scissor.set(0,0,b,x),$.setRenderTarget(B1)}B.drawn=!0}Z=!1}else Z=!1;return B.texture=H.texture,B.ceiling=V[3]/x,B}}}import*as j2 from"three";import*as i0 from"three";var n0={"art/3d/campus-first.bin.gz":{revision:"dd8c861ceaca632f",scale:0.06,sha:"5e47340f0577ab2c",source:"art/3d/catalog.json",triangles:29011},"art/3d/geography-first.webp":{revision:"07bd14759bd7e4b4",sha:"542c60bfadc7cb0a",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"eea088df6dbe413e",sha:"0cc3fa6020fd0118",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"85965cd9deb3eecf",sha:"381e8d171cccb149",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"bee6e7e158998b73",sha:"70f83fba4e348ffc",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"0e355544d0266bf1",sha:"3848968e363a1bb8",source:"art/tsinghua/terrain.dat"}};function G8($,J){let Y=globalThis.campusEarly,U=Y?.get($);if(U)return Y.delete($),U;return fetch($,J)}function t3($){let J=n0[$]?.revision;return J?$+"?v="+J:$}function U3($){let J=t3($);return globalThis.campusEarly?.has(J)?J:null}function z3(){let $;return{promise:new Promise((Y)=>{$=Y}),open:$}}var s0=z3(),r0=z3(),a0=z3(),k3=s0.promise,F8=r0.promise,y7=a0.promise;function t0(){r0.open()}var K3=F8.then(()=>v8()),e0=z3(),G3=e0.promise.then(()=>v8());function $5(){e0.open()}function J5(){s0.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function Z5(){a0.open()}var v8=()=>y7.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)}));async function u7($,J=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...J&&{imageOrientation:"flipY"}})}catch{}let Y=URL.createObjectURL($);try{let U=new Image;return U.src=Y,await U.decode(),U}finally{URL.revokeObjectURL(Y)}}async function K8($,{priority:J,cache:Y,flipY:U=!1}={}){let D={...J&&{priority:J},...Y&&{cache:Y}},X=await(J||Y?fetch($,D):G8($));if(!X.ok)throw Error($+" "+X.status);let B=await u7(await X.blob(),U),K=new i0.Texture(B);return K.flipY=U&&!(globalThis.ImageBitmap&&B instanceof ImageBitmap),K.needsUpdate=!0,K}import*as q8 from"three";function C3($,J,Y,U){let D=Y.reduce((G,R)=>G+R.position.length/3,0),X=Object.fromEntries(Object.entries(U).map(([G,R])=>[G,new Float32Array(D*R)])),B=Object.fromEntries(Object.entries(X).map(([G,R])=>[G,new q8.BufferAttribute(R,U[G])])),K=()=>{let G=new q8.BufferGeometry;for(let[R,F]of Object.entries(B))G.setAttribute(R,F);return G},H=[],M=X.position,A=new q8.Vector3,Z=0;for(let G of Y){let R=G.position.length/3;for(let[I,j]of Object.entries(X))j.set(G[I],Z*U[I]);let F=K();F.setDrawRange(Z,R);let S=F.boundingBox=new q8.Box3;for(let I=Z;I<Z+R;I++)S.expandByPoint(A.fromArray(M,I*3));F.boundingSphere=S.getBoundingSphere(new q8.Sphere);let P=new q8.Mesh(F,J);$.add(P),H.push(P),Z+=R}let V=K();V.boundingBox=H.reduce((G,R)=>G.union(R.geometry.boundingBox),new q8.Box3),V.boundingSphere=V.boundingBox.getBoundingSphere(new q8.Sphere);let W=new q8.Mesh(V,J);return W.visible=!1,$.add(W),{setWide(G){if(W.visible===G)return;W.visible=G;for(let R of H)R.visible=!G}}}var e3=null;function X5($){e3=$}function i8($,J){if(!e3){J();return}let Y=!1,U=()=>{if(!Y)Y=!0,J()};e3($).then(U,U)}var x8=-1,w3=-0.5,Y5=2.5;var Q5="art/tsinghua/";async function T3($){return u2(Q5+$+".json",{options:{cache:"no-cache"},fetcher:G8})}async function K5(){await F8;let[$,J,Y]=await Promise.all([u2(Q5+"street-mesh.bin.gz",{read:"blob"}),T3("field-lines"),T3("oneway")]),U=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(U.length%7)throw Error("Incomplete regional pavement mesh");return{packed:U,lines:J,directions:Y}}function B5($,J,Y,U){let D=new j2.Group,X=new Map,B=null,K=!1,H=()=>new j2.BufferGeometry().setAttribute("position",new j2.Float32BufferAttribute([],3)),M=2,A={value:0},Z=new j2.Vector2,V=new j2.MeshBasicMaterial({color:14737102,side:j2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,transparent:!0,depthWrite:!1,blending:j2.CustomBlending,blendEquation:j2.AddEquation,blendSrc:j2.SrcAlphaFactor,blendDst:j2.OneMinusSrcAlphaFactor,blendSrcAlpha:j2.ZeroFactor,blendDstAlpha:j2.OneFactor});V.onBeforeCompile=(F)=>{F.uniforms.linePixel=A,F.vertexShader=F.vertexShader.replace("void main() {",`attribute vec3 across;uniform float linePixel;varying float vCover;
void main() {`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float hw=length(across),need=.5*${M.toFixed(2)}*linePixel;vCover=1.;
        if(hw>0. && hw<need){transformed+=across*(need/hw-1.);vCover=hw/need;}`),F.fragmentShader=F.fragmentShader.replace("void main() {",`varying float vCover;
void main() {`).replace("vec4 diffuseColor = vec4( diffuse, opacity );","vec4 diffuseColor = vec4( diffuse, opacity*vCover );")};let W=new j2.Mesh(H(),V);W.onBeforeRender=(F,S,P)=>{if(!P.isOrthographicCamera){A.value=0;return}let I=F.getRenderTarget(),j=I?I.height:F.getDrawingBufferSize(Z).y;A.value=(P.top-P.bottom)/P.zoom/Math.max(1,j)};let G=new j2.Mesh(H(),new j2.MeshBasicMaterial({color:16772013,side:j2.DoubleSide}));G.visible=!1,D.add(G),$.add(D,W),Promise.all([Y,v8()]).then(([F])=>R(F)).catch((F)=>console.error("Regional streets",F));function R({packed:F,lines:S,directions:P}){let I=new j2.ShaderMaterial({uniforms:J.thematic,side:j2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${$8}
      varying float kind;varying vec3 p;uniform bool waterMask;
      void main(){float near=groundNear();vec3 c=mix(vec3(.48,.49,.46),vec3(.42,.43,.41),near);
        // Paths and plazas: granite grey slabs (lit ≈ #A29E96), steps a shade darker.
        float px=max(length(dFdx(p.xz)),length(dFdy(p.xz)));
        if(kind==2.)c=near>0.?mix(vec3(.69,.66,.59),slabDetail(vec3(.595,.59,.57),p.xz,vec2(.60,.30),.012,px,.5),near):vec3(.69,.66,.59);
        if(kind==3.)c=mix(vec3(.62,.60,.54),vec3(.50,.49,.47),near);
        if(kind==4.)c=vec3(.45,.46,.44);if(kind==5.)c=vec3(.69,.68,.60);
        if(kind==6.)c=vec3(.89,.88,.81);if(kind==7.)c=vec3(.83,.75,.51);
        vec3 city=citySample(p);float inCampus=smoothstep(.05,.98,city.g);
        if(envPhysical>.5)c=mix(campusInk(city,true),c,inCampus);
        vec3 lit=sceneLight(c,p,vec3(0.,1.,0.),.42,.82,1.);
        // Streets leaving the campus fade into the city plane's own shading (cityGround).
        if(envPhysical>.5 && inCampus<1.)lit=mix(cityGround(city,p,vec3(0.,1.,0.),true),lit,inCampus);
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});for(let O=0;O<F.length;O+=7){let m=F[O+6],g=Math.floor(F[O]/24000)+","+Math.floor(F[O+1]/24000);if(!X.has(g))X.set(g,{pos:[],kind:[]});let n=X.get(g);for(let Z1=0;Z1<3;Z1++){let b=F[O+Z1*2]/100,x=F[O+Z1*2+1]/100,l=m===1?0.19:m===2?0.11:m===3?0.13:0.23+(m-4)*0.035;n.pos.push(b,J.height(b,x)+l,x),n.kind.push(m)}}if(X.size)B=C3(D,I,[...X.values()].map((O)=>({position:O.pos,roadType:O.kind})),{position:3,roadType:1}),B.setWide(K),D.traverse((O)=>{if(O.isMesh)O.renderOrder=w3});let j=[],q=[];for(let O of S)for(let m=1;m<O.length;m++){let _=function(c,o){let f=g[0]+(n[0]-g[0])*c+b*o,i=g[1]+(n[1]-g[1])*c+x*o;return[f,J.height(f,i)+0.06,i]},g=O[m-1],n=O[m],Z1=Math.hypot(n[0]-g[0],n[1]-g[1]);if(Z1<0.01)continue;let b=(n[1]-g[1])*0.09/Z1,x=(g[0]-n[0])*0.09/Z1,l=Math.ceil(Z1/3);for(let c=0;c<l;c++){let o=c/l,f=(c+1)/l;for(let i of[_(o,-1),_(f,-1),_(f,1),_(o,-1),_(f,1),_(o,1)])j.push(...i);for(let i of[-1,-1,1,-1,1,1])q.push(b*i,0,x*i)}}W.geometry.dispose(),W.geometry=new j2.BufferGeometry,W.geometry.setAttribute("position",new j2.Float32BufferAttribute(j,3)),W.geometry.setAttribute("across",new j2.Float32BufferAttribute(q,3));let z=[];for(let[O,m,g,n]of P)for(let[Z1,b]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let x=O+Z1*g-b*n,l=m+Z1*n+b*g;z.push(x,J.height(x,l)+0.53,l)}G.geometry.dispose(),G.geometry=new j2.BufferGeometry,G.geometry.setAttribute("position",new j2.Float32BufferAttribute(z,3)),U()}return{roads:D,sports:W,guide:G,setWide(F){K=F,B?.setWide(F)}}}import*as P8 from"three";var H5=1.5;function h7($){let J=new DataView($),Y=J.getInt32(0,!0),U=[],D=4;for(let X=0;X<Y;X++){let B=J.getUint16(D,!0),K=J.getUint8(D+2),H=J.getUint8(D+3),M=J.getUint8(D+4),A=J.getUint8(D+5)/8;D+=6;let Z=J.getInt32(D,!0),V=J.getInt32(D+4,!0);D+=8;let W=[[Z/4,V/4]];for(let R=1;R<B;R++)Z+=J.getInt16(D,!0),V+=J.getInt16(D+2,!0),D+=4,W.push([Z/4,V/4]);let G=new Uint8Array($,D,B-1).slice();D+=B-1,U.push({points:W,cls:K,lanes:H,oneway:M&1,layer:M>>1&7,over:M>>4&1,half:A,marks:G})}return U}async function V5(){await F8;let $=await u2("art/environment/city-streets.bin.gz",{read:"blob"});return h7(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function W5($,J,Y,U,D,X){let B={...U.thematic,viewport:{value:new P8.Vector2(1,1)},depthScale:{value:0.0001}},K=new P8.ShaderMaterial({uniforms:B,side:P8.DoubleSide,vertexShader:`
    uniform vec2 viewport;
    attribute vec2 miter;attribute vec4 road;attribute vec3 meta;
    varying vec3 p;varying vec2 lateral;varying vec3 info;varying float along,mark;
    void main(){
      float hw=road.x,side=road.y;
      vec3 m=vec3(miter.x,0.,miter.y);
      vec4 a=projectionMatrix*modelViewMatrix*vec4(position,1.),b=projectionMatrix*modelViewMatrix*vec4(position+m,1.);
      // Pixels per metre across the road (the miter vector is ≥ 1 m long): the ribbon is the
      // carriageway plus a margin of ${H5} px for the fragment shader's box filter.
      float ppm=max(length((b.xy/b.w-a.xy/a.w)*viewport*.5),1e-4);
      float reach=hw+${H5}/ppm;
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
      // Overpasses drawn at grade (city_streets.py) run on over the ground, which has no street there.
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
    }`}),H=new P8.Mesh(new P8.BufferGeometry,K);H.frustumCulled=!1,H.visible=!1;let M=new P8.Vector2;H.onBeforeRender=(Z,V,W)=>{Z.getDrawingBufferSize(M);let G=Z.getRenderTarget();if(G)M.set(G.width,G.height);B.viewport.value.copy(M),B.depthScale.value=0.2/Math.max(1,W.far-W.near)},$.add(H),Promise.all([D,v8()]).then(([Z])=>A(Z)).catch((Z)=>console.error("City streets",Z));function A(Z){let[V,W,G,R]=Y,F=[],S=[],P=[],I=[],j=[];for(let z of Z){let O=[],m=[];for(let f=1;f<z.points.length;f++){let[i,d]=z.points[f-1],[B1,q1]=z.points[f],v1=Math.hypot(B1-i,q1-d),f1=Math.max(i,B1)>V-50&&Math.min(i,B1)<G+50&&Math.max(d,q1)>W-50&&Math.min(d,q1)<R+50,K2=Math.max(1,Math.ceil(v1/(f1?12:400)));for(let B2=f===1?0:1;B2<=K2;B2++)if(O.push([i+(B1-i)*B2/K2,d+(q1-d)*B2/K2]),B2>0)m.push(z.marks[f-1])}if(O.length<2)continue;let g=[0];for(let f=1;f<O.length;f++)g.push(g[f-1]+Math.hypot(O[f][0]-O[f-1][0],O[f][1]-O[f-1][1]));let n=O.map(([f,i])=>J(f,i)),Z1=new Float32Array(O.length);for(let f=1;f<O.length;f++){let[i,d]=O[f-1],[B1,q1]=O[f],v1=g[f]-g[f-1],f1=Math.ceil(v1/3),K2=0;if(v1<60)for(let B2=1;B2<f1;B2++){let O2=B2/f1;K2=Math.max(K2,J(i+(B1-i)*O2,d+(q1-d)*O2)-(n[f-1]+(n[f]-n[f-1])*O2))}Z1[f-1]=Math.max(Z1[f-1],K2),Z1[f]=Math.max(Z1[f],K2)}let b=z.half,x=(f,i)=>{let d=i[0]-f[0],B1=i[1]-f[1],q1=Math.hypot(d,B1)||1;return[d/q1,B1/q1]},l=x(O[0],O[1]),_=x(O.at(-2),O.at(-1)),c=[],o=O.length-1;c.push([O[0][0]-l[0]*b,O[0][1]-l[1]*b,n[0]+Z1[0],-l[1],l[0],-b]);for(let f=0;f<=o;f++){let i=x(O[Math.max(0,f-1)],O[f===0?1:f]),d=x(O[f===o?f-1:f],O[Math.min(o,f+1)]),B1=-(i[1]+d[1]),q1=i[0]+d[0],v1=Math.hypot(B1,q1);if(v1<0.001)B1=-i[1],q1=i[0];else B1/=v1,q1/=v1;let f1=Math.max(0.5,B1*-i[1]+q1*i[0]);c.push([O[f][0],O[f][1],n[f]+Z1[f],B1/f1,q1/f1,g[f]])}c.push([O[o][0]+_[0]*b,O[o][1]+_[1]*b,n[o]+Z1[o],-_[1],_[0],g[o]+b]);for(let f=1;f<c.length;f++){let i=f===1||f===c.length-1?0:m[f-2],d=F.length/3;for(let[B1,q1,v1,f1,K2,B2]of[c[f-1],c[f]])for(let O2 of[-1,1])F.push(B1,v1,q1),S.push(f1,K2),P.push(z.half,O2,B2,i),I.push(z.lanes,z.oneway,z.cls+4*z.layer+32*z.over);j.push(d,d+1,d+2,d+1,d+3,d+2)}}let q=H.geometry;q.setAttribute("position",new P8.Float32BufferAttribute(F,3)),q.setAttribute("miter",new P8.Float32BufferAttribute(S,2)),q.setAttribute("road",new P8.Float32BufferAttribute(P,4)),q.setAttribute("meta",new P8.Float32BufferAttribute(I,3)),q.setIndex(j),H.visible=!0,X()}return{mesh:H}}import*as o2 from"three";function p7($){let J=new DataView($),Y=J.getInt32(0,!0),U=[],D=4;for(let X=0;X<Y;X++){let B=J.getUint16(D,!0),K=J.getUint16(D+2,!0)/10,H=[J.getUint8(D+4),J.getUint8(D+5),J.getUint8(D+6)],M=J.getInt32(D+7,!0),A=J.getInt32(D+11,!0);D+=15;let Z=[[M/4,A/4]];for(let V=1;V<B;V++)M+=J.getInt16(D,!0),A+=J.getInt16(D+2,!0),D+=4,Z.push([M/4,A/4]);U.push({points:Z,height:K,rgb:H})}return U}async function N5(){await F8;let $=await u2("art/environment/city-blocks.bin.gz",{read:"blob"});return p7(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function M5($,J,Y,U){let D=new o2.ShaderMaterial({uniforms:C1,side:o2.DoubleSide,vertexShader:`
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
    }`}),X=new o2.Mesh(new o2.BufferGeometry,D);X.renderOrder=x8,X.visible=!1,X.layers.enable(2),$.add(X),Promise.all([Y,v8()]).then(([K])=>B(K)).catch((K)=>console.error("City blocks",K));function B(K){let H=0,M=0,A=[];for(let j of K){let q=j.points,z=0;for(let l=0;l<q.length;l++){let[_,c]=q[l],[o,f]=q[(l+1)%q.length];z+=_*f-o*c}let O=z<0?q.slice().reverse():q,m=O.map(([l,_])=>new o2.Vector2(l,_)),g=o2.ShapeUtils.triangulateShape(m,[]),n=O.map(([l,_])=>J(l,_)),Z1=Math.min(...n),b=Z1-0.6,x=Z1+j.height;A.push({ring:O,faces:g,bottom:b,top:x,rgb:j.rgb}),H+=O.length*4+O.length,M+=O.length*2+g.length}let Z=new Float32Array(H*3),V=new Float32Array(H*3),W=new Uint8Array(H*4),G=new Float32Array(H),R=new Uint32Array(M*3),F=0,S=0,P=(j,q,z,O,m,g,n,Z1)=>{return Z.set([j,q,z],F*3),V.set([O,m,g],F*3),W.set([n[0],n[1],n[2],255],F*4),G[F]=Z1,F++};for(let j of A){let{ring:q,faces:z,bottom:O,top:m,rgb:g}=j,n=q.length;for(let b=0;b<n;b++){let[x,l]=q[b],[_,c]=q[(b+1)%n],o=_-x,f=c-l,i=Math.hypot(o,f)||1,d=f/i,B1=-o/i,q1=P(x,O,l,d,0,B1,g,O),v1=P(_,O,c,d,0,B1,g,O),f1=P(_,m,c,d,0,B1,g,O),K2=P(x,m,l,d,0,B1,g,O);R.set([q1,f1,v1,q1,K2,f1],S),S+=6}let Z1=F;for(let[b,x]of q)P(b,m,x,0,1,0,g,O);for(let[b,x,l]of z)R.set([Z1+b,Z1+l,Z1+x],S),S+=3}let I=X.geometry;I.setAttribute("position",new o2.BufferAttribute(Z,3)),I.setAttribute("normal",new o2.BufferAttribute(V,3)),I.setAttribute("tint",new o2.BufferAttribute(W,4,!0)),I.setAttribute("base",new o2.BufferAttribute(G,1)),I.setIndex(new o2.BufferAttribute(R,1)),I.computeBoundingSphere(),X.userData.stats={blocks:K.length,vertices:H,triangles:M},X.visible=!0,U()}return{mesh:X}}function m7($){let J=new DataView($),Y=J.getInt32(0,!0),U=[];for(let D=0,X=4;D<Y;D++,X+=6)U.push([J.getInt16(X,!0)/4,J.getInt16(X+2,!0)/4,J.getUint8(X+4,!0)/10,J.getUint8(X+5)]);return U}async function U5(){await F8;let $=await u2("art/environment/city-trees.bin.gz",{read:"blob"});return m7(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function G5($,J,Y,U){let D=new o2.ShaderMaterial({uniforms:C1,vertexShader:`
    attribute vec2 tint;
    varying vec3 world,vn;varying vec2 vTint;
    void main(){world=position;vn=normal;vTint=tint;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    ${$8}
    varying vec3 world,vn;varying vec2 vTint;
    void main(){
      vec3 n=normalize(vn);
      // vTint: (variant, shade / 1.2) for the crown; shade 0 marks the trunk.
      vec3 rgb=vTint.y<.01?vec3(.33,.30,.26):leafColor(vec3(.22,.34,.21)*vTint.y*1.2,0.,vTint.x);
      vec3 lit=sceneLight(rgb,world+shadowLift(n),n,.30,.45,0.);
      if(envPhysical>.5)lit=mix(cityGround(vec3(0.),world,vec3(0.,1.,0.),false),lit,landSample(world).b);
      gl_FragColor=vec4(lit,frameAlpha(world.y));
    }`}),X=new o2.Mesh(new o2.BufferGeometry,D);X.renderOrder=x8,X.visible=!1,X.layers.enable(2),$.add(X),Promise.all([Y,v8()]).then(([K])=>B(K)).catch((K)=>console.error("City trees",K));function B(K){let H=new o2.IcosahedronGeometry(1,0),M=new o2.CylinderGeometry(0.16,0.22,1,4,1,!0),A=[H,M].map((z)=>{let O=z.getAttribute("position").array,m=new Map,g=[],n=[],Z1=[],b=z.getAttribute("normal")?.array,x=z.index?z.index.array:[...Array(O.length/3).keys()];for(let l of x){let _=O[l*3].toFixed(4)+","+O[l*3+1].toFixed(4)+","+O[l*3+2].toFixed(4)+(z===M?","+b[l*3].toFixed(3)+","+b[l*3+2].toFixed(3):"");if(!m.has(_))m.set(_,g.length/3),g.push(O[l*3],O[l*3+1],O[l*3+2]),n.push(b[l*3],b[l*3+1],b[l*3+2]);Z1.push(m.get(_))}return{pos:g,nor:n,idx:Z1}}),[Z,V]=A,W=Z.pos.length/3+V.pos.length/3,G=Z.idx.length+V.idx.length,R=new Float32Array(K.length*W*3),F=new Int8Array(K.length*W*3),S=new Uint8Array(K.length*W*2),P=new Uint32Array(K.length*G),I=0,j=0;for(let[z,[O,m,g]]of K.entries()){let n=J(O,m),Z1=g*0.92,b=2.6+g*0.6,x=Math.abs(Math.sin(z*12.9898)*43758.5453)%1,l=0.92+0.16*(x*7.3%1),_=I;for(let o=0;o<Z.pos.length;o+=3){let f=Z.pos[o],i=Z.pos[o+1],d=Z.pos[o+2];R.set([O+f*g,n+b+i*Z1,m+d*g],I*3);let B1=Math.hypot(f,i*g/Z1,d)||1;F.set([f/B1*127,i*g/Z1/B1*127,d/B1*127].map(Math.round),I*3),S.set([Math.round(x*255),Math.round(l/1.2*255)],I*2),I++}for(let o of Z.idx)P[j++]=_+o;let c=I;for(let o=0;o<V.pos.length;o+=3)R.set([O+V.pos[o],n-0.3+(V.pos[o+1]+0.5)*(b-Z1*0.4+0.3),m+V.pos[o+2]],I*3),F.set([V.nor[o]*127,V.nor[o+1]*127,V.nor[o+2]*127].map(Math.round),I*3),S.set([0,0],I*2),I++;for(let o of V.idx)P[j++]=c+o}let q=X.geometry;q.setAttribute("position",new o2.BufferAttribute(R,3)),q.setAttribute("normal",new o2.BufferAttribute(F,3,!0)),q.setAttribute("tint",new o2.BufferAttribute(S,2,!0)),q.setIndex(new o2.BufferAttribute(P,1)),q.computeBoundingSphere(),H.dispose(),M.dispose(),X.userData.stats={trees:K.length,vertices:I,triangles:j/3},X.visible=!0,U()}return{mesh:X}}import*as p1 from"three";function c7($,J,Y,U,D){let X=document.createElement("canvas");X.width=X.height=$*2;let B=X.getContext("2d");if(!B)return"none";B.scale(2,2),B.lineCap="round";let K=Y==="rain"||Y==="mixed"||Y==="hail",H=K?J?14800:10500:J?22500:16500,M=Math.round($*$*U/H),A=Math.ceil(Math.sqrt(M)),Z=Math.ceil(M/A);for(let V=0;V<M;V++){let W=(V%A+0.09+Math.random()*0.82)*$/A,G=(Math.floor(V/A)+0.12+Math.random()*0.7)*$/Z,R=0.65+Math.random()*0.35;if(B.globalAlpha=R,B.beginPath(),Y==="rain"||K&&V%3!==0){let F=(J?10:6)*R;B.moveTo(W,G),B.lineTo(W+F*0.16,G+F),B.lineWidth=J?1.1:0.9,B.strokeStyle=J?"#eaf3f986":D?"#bdd6e85c":"#cbdce672",B.stroke()}else B.arc(W,G,(Y==="grains"||Y==="hail"?1.1:J?1.9:1.25)*R,0,2*Math.PI),B.fillStyle=J?"#fffef0ec":"#dfecf5bb",B.fill()}return"url("+X.toDataURL()+")"}function D5($,J){let Y=$.querySelector(".sky-wash"),U=matchMedia("(prefers-reduced-motion: reduce)"),D=new Map,X="clear",B=!1,K=!1,H=!0;function M(){let{particles:A,rain:Z,snow:V}=B3[X],W=H&&!B&&!document.hidden&&!U.matches&&A&&$.isConnected;if(W){let G=X+(K?"-night":"");if(J.dataset.tile!==G){if(!D.has(G))D.set(G,[331,463].map((S,P)=>c7(S,P===1,A,(A==="rain"?0.75:0.45)+3.6*Math.max(Z*Z,V*V),K)));let[R,F]=D.get(G);J.style.setProperty("--far-particles",R),J.style.setProperty("--near-particles",F),J.dataset.tile=G,J.dataset.weather=["rain","hail"].includes(A)?"rain":"snow",J.dataset.heavy=String(V>0.8)}}J.hidden=!W}return document.addEventListener("visibilitychange",M),U.addEventListener("change",M),{update(A,Z,V,W){X=A,K=Z<0.35,H=W,Y.hidden=!W;let G=B3[A],R=G.cloud>0.3||G.haze>0.7||G.snow>0.15||G.rain>0.25,F=(j,q,z)=>{return j=Math.min(1,Math.max(0,(j-q)/(z-q))),j*j*(3-2*j)},S=1-F(V,4,16),P=1-F(V,-4,0.5),I=1-F(V,-9,-4);Y.dataset.tone=R&&!K?G.snow>0.15?"snow":G.haze>0.7?"fog":G.rain>0.25?"rain":"cloud":"sky";for(let[j,q]of[["--golden",S],["--blue",P],["--night",R?1:I]])Y.style.setProperty(j,q.toFixed(3));M()},suspend(){B=!0,M()},resume(){B=!1,M()}}}var h2=p1.MathUtils.smoothstep,d7={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},l7=new p1.Vector3;function I5($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let J=Date.parse($+"T12:00:00Z");return Number.isFinite(J)&&new Date(J).toISOString().slice(0,10)===$}function _5($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var V3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function o7($){let J=a3($),{alt:Y}=$,U=1+0.6*(1-h2(Y,2,12))*(1-h2(-Y,1.5,7));if(U>1){for(let V of["sky","ground"])J[V]=J[V].map((W)=>W*U);J.beam=J.beam.map((V)=>V*(1+(U-1)*0.5))}let D=h2(Y,3,14);if(D<=0)return A5(J,$);let X=a3({...$,alt:Math.max(Y,55),daylight:1}),B=V3(J.beam),K=V3(X.beam);if(B>0.0001&&K>0.0001)J.beam=J.beam.map((V,W)=>V+(X.beam[W]*B/K-V)*0.85*D);let H=(V)=>V3(V.beam)*Math.max(0,Math.sin(Y*Math.PI/180))+V3(V.sky),M=Math.max(0,Math.sin(55*Math.PI/180)),A=V3(X.beam)*M+V3(X.sky),Z=1+(Math.min(1.25,Math.max(1,Math.sqrt(A/Math.max(0.05,H(J)))))-1)*D;for(let V of["beam","sky","ground"])J[V]=J[V].map((W)=>W*Z);return A5(J,$)}var D3=($,J,Y)=>$.map((U,D)=>U+(J[D]-U)*Y);function A5($,{alt:J,cloud:Y,rain:U,snow:D,haze:X}){let B=Math.max(0,1-Y*1.6)*Math.max(0,1-U*2)*Math.max(0,1-D*2)*(1-0.5*X),K=h2(J,-8,-3.5)*(1-h2(J,9,22))*B;if(K<=0)return $;let H=Math.min(1,Math.max(0,(J-0.5)/14)),M=[1,0.56+0.35*H,0.27+0.5*H**1.3],A=V3(M),Z=(1+0.32*h2(J,0,8))*h2(J,-1,3)*(1-Y*0.94),V=M.map((R)=>R/A*Z),W=D3(D3([0.32,0.42,0.64],[0.44,0.46,0.55],h2(J,-2.5,0.5)),[0.36,0.41,0.52],h2(J,1,6)),G=W.map((R,F)=>R*[0.66,0.63,0.55][F]+V[F]*0.2*[1,0.93,0.8][F]);return{beam:D3($.beam,V,K),sky:D3($.sky,W,K),ground:D3($.ground,G,K)}}function n7({alt:$,cloud:J,rain:Y,snow:U,haze:D}){let X=Math.max(0,1-J*1.6)*Math.max(0,1-Y*2)*Math.max(0,1-U*2),B=h2($,-3.5,0.5)*(1-h2($,7,18))*X*(1+0.6*D);return D3([1,0.55,0.3],[1,0.78,0.52],h2($,-2,10)).map((K)=>K*B*(0.1+0.06*(1-h2($,2,9))))}function E5($,J,Y,U,D,X,B,K,H){let M=D5(K("view"),K("precipitation")),A=q3(),Z=A.date,V=A.minutes,W="clear",G=!0,R=!0,F=!0,S=null,P,I=null,j=0,q=!0,z=0,O=null,m=!1,g="campus-weather-beijing-v2";try{let K1=JSON.parse(localStorage.getItem(g));if(K1)O=J0(K1)}catch{}let n=39.992,Z1=116.304,b="",x,l,_="",c=-1,o=new p1.Color,f=new p1.Color(2898514),i=new p1.Color(15197654),d=new p1.Color(11197178),B1=new p1.Color(14411241),q1=new p1.Color(13547952),v1=new p1.Color(14861988),f1=new p1.Color(4874902),K2=new p1.Color,B2=()=>Math.min(p2().shadowSize,J.capabilities.maxTextureSize),O2=B2(),y1=new p1.WebGLRenderTarget(O2,O2,{minFilter:p1.NearestFilter,magFilter:p1.NearestFilter,generateMipmaps:!1}),I1=new p1.OrthographicCamera;I1.layers.set(2);let u=new p1.MeshDepthMaterial({depthPacking:p1.RGBADepthPacking,side:p1.DoubleSide}),w1=p0(J,C1,u);N8(()=>{F=!0,X()});let b1=new p1.Color(16777215),x1=new p1.Vector3(760,0,-900),X2=new p1.DataTexture(new Uint8Array([255,255,255,255]),1,1);X2.needsUpdate=!0;let Y2=K("view").querySelector(".sky-wash"),V1,l1=[],i1=[],$2=0,M2=1,$1=!1,Q1="",F1,u1=new p1.Vector3;for(let K1 of[U.bounds[0],U.bounds[2]])for(let _1 of[U.bounds[1],U.bounds[3]])for(let A2 of[-20,150])l1.push(new p1.Vector3(K1,A2,_1));C1.envShadow.value=y1.texture,C1.envMapSize.value=O2,C1.envShadowNear.value=X2;let J2=new p1.OrthographicCamera;J2.layers.set(2);let Q2=()=>p2().shadowSize>=2048?Math.min(p2().shadowSize,J.capabilities.maxTextureSize):0,e1=null,N="",E=0,h=!1,W1=[],H1=200,e=new p1.Matrix4,D1=0,t=0,o1=250,j1=[],A1=!1,G1=!1,H2=!1,L=0,w="",p=new p1.Scene,T=new p1.OrthographicCamera(-1,1,1,-1,0,1),v=new p1.ShaderMaterial({uniforms:{source:{value:null},level:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D source;uniform float level;
      const float bayer[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
      void main(){ivec2 at=ivec2(gl_FragCoord.xy);if((bayer[(at.y&3)*4+(at.x&3)]+.5)/16.>level)discard;gl_FragColor=texelFetch(source,at,0);}`});p.add(new p1.Mesh(new p1.PlaneGeometry(2,2),v)),p.children[0].frustumCulled=!1;function N1(K1,_1){if(!A1){for(let _2=j1.length-1;_2>=0;_2--)if(j1[_2].into===K1)j1[_2].staging.dispose(),j1.splice(_2,1);_1(K1);return}let A2=j1.find((_2)=>_2.into===K1);if(!A2)A2={into:K1,staging:new p1.WebGLRenderTarget(K1.width,K1.height,{minFilter:p1.NearestFilter,magFilter:p1.NearestFilter,generateMipmaps:!1})},j1.push(A2);A2.elapsed=0,A2.last=void 0,_1(A2.staging)}function P1(){if(!j1.length)return;let K1=performance.now(),_1=J.getRenderTarget(),A2=J.autoClear;J.autoClear=!1;for(let _2=j1.length-1;_2>=0;_2--){let I2=j1[_2];I2.elapsed=(I2.elapsed||0)+(I2.last===void 0?0:Math.min(50,Math.max(0,K1-I2.last))),I2.last=K1;let q2=Math.min(1,I2.elapsed/o1);if(v.uniforms.source.value=I2.staging.texture,v.uniforms.level.value=q2,J.setRenderTarget(I2.into),J.render(p,T),q2>=1)I2.staging.dispose(),j1.splice(_2,1)}if(J.setRenderTarget(_1),J.autoClear=A2,j1.length&&!L)L=requestAnimationFrame(()=>{L=0,X()})}if(location.hash.includes("debug=1"))globalThis.__shadow=()=>({soft:j1.length,near:N,region:Q1,texel:C1.envShadowTexel.value,fade:C1.envNearInfo.value.w});let X1=new p1.Vector3,r=new p1.Vector3,R1=new p1.Vector3,M1=new p1.Vector3;N8(()=>{let K1=Q2();if(e1&&e1.width!==K1)e1.dispose(),e1=null,N="",C1.envNearInfo.value.z=0,C1.envShadowNear.value=X2,X();let _1=B2();if(_1===y1.width)return;y1.setSize(_1,_1),C1.envMapSize.value=_1,F=!0,X()});let z1=null;function T1(){z1??=F8.then(()=>K8("art/environment/lamps.webp")).then((K1)=>{K1.format=p1.RedFormat,C1.envLampMap.value=K1,X()},(K1)=>{z1=null,console.warn("Lamp map",K1)})}let[m1,U1,n1,E2]=U.bounds;C1.envLampBounds.value.set(m1,U1,n1-m1,E2-U1);let k1=new p1.BufferGeometry;k1.setAttribute("position",new p1.Float32BufferAttribute(U.lamps.flatMap(([K1,_1])=>[K1,D(K1,_1)+5.2,_1]),3));let D2=new p1.Points(k1,new p1.ShaderMaterial({uniforms:C1,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.5+projectionMatrix[1][1]*220.,2.5,9.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.72,.44),vec3(1.,.94,.79),core),envDark*(1.-.72*smoothstep(350.,1800.,envSpan))*(.70*core+.26*glow));}"}));$.add(D2);function F2(){l=$0(Z,V,n,Z1);let K1=Z+" "+n.toFixed(3)+" "+Z1.toFixed(3);if(K1!==b)b=K1,x=O5(Z,n,Z1),K("env-transit").textContent="太阳正午 "+H3(x[2])+"　高度 "+$0(Z,x[2],n,Z1).apparent.toFixed(1)+"°";let _1=l.apparent,A2=h2(_1,-8,5),_2=1-h2(_1,1,29),I2=B3[W],q2=I??I2.cloud,k2=I2.rain,d2=I2.snow,e2=I2.haze;if(S){let V2=h2(performance.now()-S.start,0,6000);if(q2=p1.MathUtils.lerp(S.from.x,q2,V2),k2=p1.MathUtils.lerp(S.from.y,k2,V2),d2=p1.MathUtils.lerp(S.from.z,d2,V2),e2=p1.MathUtils.lerp(S.from.w,e2,V2),clearTimeout(P),V2<1&&H()&&!document.hidden)P=setTimeout(F2,450);else S=null}if(q&&Number.isFinite(O?.bearing)&&Number.isFinite(O.wind)){let V2=O.bearing*Math.PI/180;C1.envWind.value.set(-Math.sin(V2),Math.cos(V2),O.wind)}else C1.envWind.value.set(0.86,0.51,2.5);let L8=h2(_1,4,35),C=(Date.parse(Z+"T12:00Z")-Date.parse(Z.slice(0,4)+"-01-01T12:00Z"))/86400000+1,y=C>=355||C<=46;C1.envIce.value=Number(y||!q&&W==="heavySnow");let s=o7({alt:_1,cloud:q2,rain:k2,snow:d2,haze:e2,day:C,twilight:A2,daylight:L8});C1.envSun.value.fromArray(l.direction),C1.envBeam.value.fromArray(s.beam),C1.envSky.value.fromArray(s.sky),C1.envGround.value.fromArray(s.ground),C1.envGlow.value.fromArray(n7({alt:_1,cloud:q2,rain:k2,snow:d2,haze:e2}));let J1=h2(_1,-6,-1.5)*(1-h2(_1,2,9))*(1-q2*0.82)*(1-e2*0.6);if(C1.envSky.value.x+=0.045*J1,C1.envSky.value.y+=0.012*J1,C1.envDark.value=1-h2(_1,-6,-0.5),C1.envDark.value>0.01)T1();let g1=1-h2(_1,-9,-2);if(g1>0)for(let[V2,J8]of[["envSky",[0.6,0.62,0.66]],["envGround",[0.58,0.58,0.6]]])C1[V2].value.set(...C1[V2].value.toArray().map((C8,i2)=>C8*(1-(1-J8[i2])*g1)));M.update(W,A2,_1,R),K("view").parentElement.classList.toggle("night-ui",R&&_1<-1.5),C1.envWeather.value.set(q2,k2,d2,e2);let S1=(Date.parse(Z+"T12:00Z")-Date.parse(Z.slice(0,4)+"-01-01T12:00Z"))/86400000+1,c1=h2(S1,68,114)*(1-h2(S1,285,325)),C2=h2(S1,64,90)*(1-h2(S1,99,135)),Z2=h2(S1,245,295)*(1-h2(S1,306,331));C1.envPhenology.value.set(c1,C2,Z2,1-c1),Y.season(c1,S1),o.copy(f).lerp(d,A2).lerp(q1,J1*0.53).lerp(B1,q2*0.8*A2);let P2=Math.max(0,1-q2*1.6)*Math.max(0,1-k2*2)*Math.max(0,1-d2*2)*(1-0.5*e2);if(P2>0)K2.copy(f).lerp(f1,h2(_1,-9,-4)).lerp(v1,h2(_1,-4,0.5)).lerp(d,h2(_1,8,22)).lerp(B1,q2*0.8*A2),o.lerp(K2,P2);$.background=R?o:i,C1.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),D2.visible=R&&C1.envDark.value>0.04,K("env-date-value").textContent=Z,K("env-time-value").textContent=H3(V),K("env-date").value=Z,K("env-time").value=H3(V),K("env-slider").value=V,K("env-weather").value=q?"auto":W;for(let V2 of document.querySelectorAll("#env-weather-chips button"))V2.setAttribute("aria-pressed",String(V2.dataset.value===(q?"auto":W)));K("env-slider").style.setProperty("--progress",V/1439*100+"%"),K("env-live").setAttribute("aria-pressed",String(G)),K("env-sun").textContent="太阳高度 "+l.apparent.toFixed(1)+"°　方位 "+l.azimuth.toFixed(1)+"°",K("env-events").textContent="日出 "+H3(x[0])+"　日落 "+H3(x[1]),K("env-shadow-length").textContent=_1>0?"平地上 10 米立杆影长约 "+(10/Math.tan(_1*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let w2=R?Math.min(1,0.6+0.4*A2):1;if(c!==w2)c=w2,$.traverse((V2)=>{if(V2.material?.isMeshBasicMaterial)V2.material.userData.dayColor??=V2.material.color.clone(),V2.material.color.copy(V2.material.userData.dayColor).multiplyScalar(w2**2)});let S2=[Z,V,Math.round(Z1*10),Math.round(n*10),c1,R].join("/");F=F||S2!==_,_=S2,X()}function G2(K1=!1){let _1=R&&l.apparent>0;if(K1){if(F||h||G1||j1.length||_1&&Y.version!==E)X();return}C1.envShadowOn.value=_1?1:0;let A2=R&&p2().ambientOcclusion&&i1.length>0&&$2<=1280;C1.envAO.value=A2&&$1?M2:0,A1=!1;let _2=!H2||performance.now()-D1>H1&&!F;if(_1&&Y.version!==E)if(E=Y.version,A1=_2,C1.envNearInfo.value.z>0)N="";else h=!0;if(G1&&!F)G1=!1,A1=_2,F=h=!0;else if(F)G1=!1;if((F||h)&&(_1||A2)){let I2=F;if(F=!1,h=!1,A2&&I2){let q2=A1&&$1;w1.render($,i1,1024,q2?N1:void 0),$1=!0,C1.envAO.value=M2}if(_1)t1(),N=""}if(_1)s1();else C1.envNearInfo.value.z=0;A1=!1,P1()}function R2(K1,_1){let{background:A2,overrideMaterial:_2}=$,I2=J.getRenderTarget();$.background=b1,$.overrideMaterial=u;let q2=Y.group;if(q2)q2.visible=!1;if(J.setRenderTarget(K1),J.render($,_1),q2)q2.visible=!0;$.overrideMaterial=_2;let k2=C1.envShadow.value,d2=C1.envShadowNear.value;C1.envShadow.value=X2,C1.envShadowNear.value=X2,Y.renderShadow?.(J,$,_1),C1.envShadow.value=k2,C1.envShadowNear.value=d2,J.setRenderTarget(I2),$.background=A2}function s1(){let K1=Q2(),_1=1/0,A2=-1/0,_2=1/0,I2=-1/0;for(let y of W1)X1.copy(y).applyMatrix4(I1.matrixWorldInverse),_1=Math.min(_1,X1.x),A2=Math.max(A2,X1.x),_2=Math.min(_2,X1.y),I2=Math.max(I2,X1.y);let q2=W1.length?Math.max(192,Math.SQRT2**Math.ceil(2*Math.log2(1.8*Math.max(A2-_1,I2-_2)))):1/0,k2=K1>0?q2/K1/C1.envShadowTexel.value:1;if(k2>=0.75){C1.envNearInfo.value.z=0;return}C1.envNearInfo.value.w=h2(Math.log(0.75/k2),0,Math.log(1.875));let d2=q2/8,e2=Math.round((_1+A2)/2/d2)*d2,L8=Math.round((_2+I2)/2/d2)*d2,C=q2+"/"+e2+"/"+L8;if(C!==N||!e1){let y=C===w&&e1;if(!e1)e1=new p1.WebGLRenderTarget(K1,K1,{minFilter:p1.NearestFilter,magFilter:p1.NearestFilter,generateMipmaps:!1});N=w=C,J2.position.copy(I1.position),J2.quaternion.copy(I1.quaternion),J2.updateMatrixWorld(),Object.assign(J2,{left:e2-q2/2,right:e2+q2/2,bottom:L8-q2/2,top:L8+q2/2,near:I1.near,far:I1.far}),J2.updateProjectionMatrix(),C1.envNearMatrix.value.multiplyMatrices(J2.projectionMatrix,J2.matrixWorldInverse),C1.envShadowNear.value=X2,C1.envNearInfo.value.z=0;let s=A1;A1=A1&&Boolean(y),N1(e1,(J1)=>R2(J1,J2)),A1=s,C1.envShadowNear.value=e1.texture,C1.envNearInfo.value.x=K1}C1.envNearInfo.value.z=1}function t1(){u1.copy(C1.envSun.value),I1.position.copy(x1).addScaledVector(C1.envSun.value,6200),I1.lookAt(x1),I1.updateMatrixWorld();let K1=new p1.Box3().setFromPoints((i1.length?i1:l1).map((I2)=>I2.clone().applyMatrix4(I1.matrixWorldInverse))),_1=Math.max(K1.max.x-K1.min.x,K1.max.y-K1.min.y,1)*1.01/y1.width+4/y1.width,A2=Math.floor((K1.min.x-2)/_1)*_1,_2=Math.floor((K1.min.y-2)/_1)*_1;Object.assign(I1,{left:A2,right:A2+_1*y1.width,bottom:_2,top:_2+_1*y1.height,near:Math.max(0.1,-K1.max.z-5),far:-K1.min.z+5}),I1.updateProjectionMatrix(),C1.envShadowMatrix.value.multiplyMatrices(I1.projectionMatrix,I1.matrixWorldInverse),C1.envShadowTexel.value=(I1.right-I1.left)/y1.width,N1(y1,(I2)=>R2(I2,I1))}function z2(){clearTimeout(P),S=null,j++,m=!1,I=null,K("env-report").replaceChildren(),K("weather-details").hidden=!0}function m2(){G=!1,F2(),B()}K("env-date").onchange=(K1)=>{if(I5(K1.target.value))Z=K1.target.value;m2()},K("env-time").onchange=(K1)=>{let _1=_5(K1.target.value);if(_1!==null)V=_1;m2()},K("env-slider").oninput=(K1)=>{V=Number(K1.target.value),m2()},K("env-weather").onchange=(K1)=>{if(z2(),q=K1.target.value==="auto",q)z=0,x2();else W=K1.target.value;F2(),B()},K("env-presets").onchange=(K1)=>{if(K1.target.value)Z=Z.slice(0,4)+"-"+d7[K1.target.value],K1.target.value="",m2()},K("env-live").onclick=()=>{if(G=!G,G)({date:Z,minutes:V}=q3());F2(),B()},K("env-noon").onclick=()=>{V=x[2],m2()},K("env-night").onclick=()=>{V=1260,m2()};function M8(K1=""){let _1=K("env-report");if(!O){_1.textContent=K1;return}W=O.key,I=O.cloud,K("weather-readings").replaceChildren(...O.measurements.flatMap(([I2,q2,k2])=>{let d2=document.createElement("dt"),e2=document.createElement("dd");return d2.textContent=I2,e2.textContent=q2+k2,[d2,e2]})),K("weather-details").hidden=!1;let _2=document.createElement("a");_2.href="https://open-meteo.com/en/docs",_2.target="_blank",_2.rel="noreferrer",_2.textContent="Open-Meteo",_1.replaceChildren(_2," · 校园网格 "+O.time.replace("T"," ")+" · "+O.label+" · "+O.temperature+" °C"+(K1?" · "+K1:""))}async function x2(){if(!q||!H()||document.hidden||m||Date.now()<z)return;m=!0;let K1=++j;M8(O?"更新中":"正在读取校园网格天气…");try{let _1=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),A2=await fetch("https://api.open-meteo.com/v1/forecast?"+_1,{signal:AbortSignal.timeout(9000)});if(!A2.ok)throw Error("weather");let{current:_2}=await A2.json();if(K1!==j)return;let I2=J0(_2);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(I2.key!==W||Math.abs(I2.cloud-(I??B3[W].cloud))>0.03))S={from:C1.envWeather.value.clone(),start:performance.now()};O=I2;try{localStorage.setItem(g,JSON.stringify(_2))}catch{}z=Date.now()+900000,M8(),F2()}catch{if(K1!==j)return;z=Date.now()+120000,M8(O?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(K1===j)m=!1}}K("env-grid").onclick=()=>{z2(),q=!0,z=0,x2(),F2(),B()};let f2=K("env-button"),b2=K("env-panel");function _8(K1){v3(b2,f2,K1)}f2.onclick=()=>_8(f2.getAttribute("aria-expanded")!=="true"),f2.addEventListener("keydown",(K1)=>{if(K1.key==="Escape")_8(!1)}),K("view").parentElement.addEventListener("pointerdown",(K1)=>{if(!b2.hidden&&!b2.contains(K1.target)&&!f2.contains(K1.target)&&!(g3()&&K1.target.closest("#orbit-canvas,#pins"))&&!K1.target.closest(".zoom,.orientation"))_8(!1)}),b2.addEventListener("keydown",(K1)=>{if(K1.key==="Escape")_8(!1),f2.focus()});let b8=()=>{if(!H()||document.hidden)return;if(x2(),!G)return;let K1=q3();if(K1.date!==Z||K1.minutes!==V)({date:Z,minutes:V}=K1),F2()};return setInterval(b8,1e4),document.addEventListener("visibilitychange",b8),F2(),{renderShadow:G2,suspend(){M.suspend(),clearTimeout(P),S=null},resume(){M.resume()},invalidate(){F=!0,c=-1,F2()},recast(){G1=!0,c=-1,F2()},motion(K1){H2=K1},focus(K1,_1){if(!e.equals(_1.matrixWorld)||_1.zoom!==t)e.copy(_1.matrixWorld),t=_1.zoom,D1=performance.now();if(Y2.dataset.tone==="sky"&&l.apparent<16&&l.apparent>-9){let J1=Math.atan2(_1.position.x-K1.x,_1.position.z-K1.z),g1=Math.cos(J1)*C1.envSun.value.x-Math.sin(J1)*C1.envSun.value.z,S1=Math.round(50+g1*64);if(S1!==V1)V1=S1,Y2.style.setProperty("--sun-side",S1+"%")}let A2=(_1.right-_1.left)/_1.zoom,_2=(_1.top-_1.bottom)/_1.zoom;if(C1.envSpan.value=_2,W1.length=0,_1.matrixWorld.extractBasis(r,R1,M1),M1.negate(),M1.y<-0.05)for(let J1 of[_1.left,_1.right])for(let g1 of[_1.top,_1.bottom])for(let S1 of[-4,30]){let c1=X1.copy(_1.position).addScaledVector(r,J1/_1.zoom).addScaledVector(R1,g1/_1.zoom);W1.push(c1.clone().addScaledVector(M1,(K1.y+S1-c1.y)/M1.y))}let I2=1/Math.max(0.33,(_1.position.y-K1.y)/_1.position.distanceTo(K1)),q2=Math.max(A2,_2*I2)+Math.min(1100,150/Math.max(0.07,C1.envSun.value.y)),k2=[320,640,1280,2560].find((J1)=>J1>=q2),d2=Math.min(1,Math.max(0,Math.log(q2/400)/Math.log(3.2)));M2=1-d2*d2*(3-2*d2);let e2=k2?Math.round(K1.x/(k2*0.75))*k2*0.75:0,L8=k2?Math.round(K1.z/(k2*0.75))*k2*0.75:0,C=[k2,e2,L8].join("/");if(C!==Q1){if(Q1=C,F=!0,$1=!1,i1.length=0,$2=k2||0,k2)for(let J1 of[-k2,k2])for(let g1 of[-k2,k2])for(let S1 of[-20,150])i1.push(new p1.Vector3(e2+J1,S1,L8+g1))}C1.envFocus.value.copy(K1),C1.envEye.value.copy(l7.subVectors(K1,_1.position).normalize());let y=39.992-K1.z/111034.48,s=116.304+K1.x/85403.82;if(Math.max(Math.abs(y-n),Math.abs(s-Z1))>=0.0001)n=y,Z1=s,F2(),clearTimeout(F1),F1=setTimeout(()=>{if(R&&l.apparent>0&&u1.angleTo(C1.envSun.value)>0.0004)F=!0,X()},180)},physical(K1){R=K1,C1.envPhysical.value=Number(K1),F=!0,F2()},write(K1){if(!G)K1.set("date",Z),K1.set("time",H3(V));if(!q)K1.set("weather",W);if(!q&&I!==null)K1.set("cloud",I)},restore(K1){let _1=q;z2();let A2=Number(K1.get("cloud"));if(K1.has("cloud")&&Number.isFinite(A2)&&A2>=0&&A2<=1)I=A2;let _2=_5(K1.get("time")),I2=I5(K1.get("date"))?K1.get("date"):null;if(G=_2===null&&!I2,{date:Z,minutes:V}=q3(),I2)Z=I2;if(_2!==null)V=_2;if(q=!Object.hasOwn(B3,K1.get("weather")),W=q?O?.key||"clear":K1.get("weather"),q){if(I=O?.cloud??null,!_1)z=0;M8(O?"":Date.now()<z?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),x2()}F2()}}}import*as U2 from"three";function F5($,J){let Y=new Int16Array(J);if(Y.length!==$.cols*$.rows)throw Error("Terrain dimensions");for(let H=1;H<$.cols;H++)Y[H]+=Y[H-1];for(let H=1,M=$.cols;H<$.rows;H++)for(let A=0;A<$.cols;A++,M++)Y[M]+=Y[M-$.cols]+(A?Y[M-1]-Y[M-$.cols-1]:0);let[U,D]=$.bounds,X=$.step,B=(H,M,A)=>Math.max(M,Math.min(A,H));function K(H,M){let A=B((H-U)/X,0,$.cols-1.00001),Z=B((M-D)/X,0,$.rows-1.00001),V=Math.floor(A),W=Math.floor(Z),G=W*$.cols+V,R=A-V,F=Z-W;if(R+F<=1)return(Y[G]+(Y[G+1]-Y[G])*R+(Y[G+$.cols]-Y[G])*F)/100;let S=G+$.cols+1;return(Y[S]+(Y[S-1]-Y[S])*(1-R)+(Y[S-$.cols]-Y[S])*(1-F))/100}return{h:Y,height:K}}import*as Z0 from"three";var P5=new Map;function x3($){let J=P5.get($);if(!J||J.retryAt&&Date.now()>=J.retryAt)J={retryAt:0},J.promise=K8("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((Y)=>{return Y.anisotropy=8,Y}).catch((Y)=>{throw J.retryAt=Date.now()+30000,Y}),P5.set($,J);return J.promise}var X0={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function L5(){C1.envTier.value=p2().surfaceDetail?I3.indexOf(X8.tier):0}L5();N8(L5);function C5($=p2()){let J=$.textureSize>=1024;return{albedo:J?"materials-1k":"materials-preview",normal:J?"materials-normal-1k":null}}var i7=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],s7=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],T5={materialInfo:{value:i7.map(($)=>new Z0.Vector4(...$))},materialMean:{value:s7.map(($)=>new Z0.Vector4(...$))}},q5=`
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
`;import*as W2 from"three";async function Y0($="art/3d/"){let J=(u,w1)=>u2($+u,{read:w1,fetcher:G8}),Y=new W2.TextureLoader,U=["geography","sinolc"].map((u)=>U3($+u+"-first.webp")||$+u+".webp"),D=(u)=>j8((w1)=>K8(u,w1?{cache:"reload"}:void 0)),X=$==="art/tsinghua/",[B,K,H,M,A,Z,V,W]=await Promise.all([J("geography.json","json"),u2(t3($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:G8}),...U.map(D),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((u)=>D($+u)),X?D($+"ground-extent.png"):null]),G=new W2.DataTexture(new Uint8Array([0,0,0,255]),1,1);if(G.needsUpdate=!0,W)W.format=W2.RedFormat,W.flipY=!1,W.generateMipmaps=!1,W.minFilter=W2.LinearFilter,W.magFilter=W2.LinearFilter,W.needsUpdate=!0;let R=()=>{},F=new Set;function S(u,w1,b1=!1){if(F.has(u))return;F.add(u),Y.load($+w1,(x1)=>{if(x1.flipY=!1,x1.generateMipmaps=!1,x1.minFilter=W2.NearestFilter,x1.magFilter=W2.NearestFilter,b1)x1.format=W2.RedFormat;x1.needsUpdate=!0,_[u].value=x1,R()},void 0,()=>F.delete(u))}let{h:P,height:I}=F5(B,K),[j,q,z,O]=B.bounds,m=B.step,g=new Float32Array(P.length*3);for(let u=0;u<B.rows;u++)for(let w1=0;w1<B.cols;w1++){let b1=u*B.cols+w1;g[3*b1]=j+m*w1,g[3*b1+1]=P[b1]/100,g[3*b1+2]=q+m*u}let n=new W2.BufferAttribute(g,3),Z1=new Int16Array(P.length*3);for(let u=0;u<B.rows;u++)for(let w1=0;w1<B.cols;w1++){let b1=u*B.cols+w1,x1=w1>0?b1-1:b1,X2=w1<B.cols-1?b1+1:b1,Y2=u>0?b1-B.cols:b1,V1=u<B.rows-1?b1+B.cols:b1,l1=(P[x1]-P[X2])/(100*m*(X2-x1||1)),i1=(P[Y2]-P[V1])/(100*m*((V1-Y2)/B.cols||1)),$2=Math.hypot(l1,1,i1);Z1[3*b1]=Math.round(l1/$2*32767),Z1[3*b1+1]=Math.round(32767/$2),Z1[3*b1+2]=Math.round(i1/$2*32767)}let b=new W2.BufferAttribute(Z1,3,!0);for(let u of[M,A,Z,V])u.format=W2.RedFormat;for(let u of[H,M,A,Z,V])u.flipY=!1,u.generateMipmaps=!1,u.minFilter=W2.NearestFilter,u.magFilter=W2.NearestFilter,u.needsUpdate=!0;if(U.some((u)=>u.includes("-first.webp")))K3.then(()=>Promise.all(["geography","sinolc"].map((u)=>D($+u+".webp")))).then(([u,w1])=>{w1.format=W2.RedFormat;for(let b1 of[u,w1])b1.flipY=!1,b1.generateMipmaps=!1,b1.minFilter=W2.NearestFilter,b1.magFilter=W2.NearestFilter,b1.needsUpdate=!0;_.cover.value.dispose(),_.sino.value.dispose(),_.cover.value=u,_.sino.value=w1,R()},(u)=>console.warn("Full class rasters",$,u));let x=!1,l=!1,_={...C1,lawnField:{value:G},lawnReady:{value:0},sportCover:{value:V},sportGrain:{value:G},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:G},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new W2.Vector3(1,1,1))},sceneClass:{value:Z},sino:{value:M},evidence:{value:A},compareWater:{value:!1},satellite:{value:G},baseline:{value:0},outlines:{value:!0},cover:{value:H},chm:{value:G},bounds:{value:new W2.Vector4(j,q,z-j,O-q)},base:{value:B.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1},groundExtent:{value:W||G}},c=$==="art/tsinghua/"?{REGIONAL:1}:{},o=new W2.ShaderMaterial({uniforms:_,defines:c,vertexShader:`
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
    }`}),f=new W2.Group,i=72,d=[],B1=new Uint32Array((B.cols-1)*(B.rows-1)*6),q1=0,v1=new W2.BufferAttribute(B1,1);for(let u=0;u<B.rows-1;u+=i)for(let w1=0;w1<B.cols-1;w1+=i){let b1=Math.min(w1+i,B.cols-1),x1=Math.min(u+i,B.rows-1),X2=q1,Y2=1/0,V1=-1/0;for(let $2=u;$2<=x1;$2++)for(let M2=w1;M2<=b1;M2++){let $1=$2*B.cols+M2;if(Y2=Math.min(Y2,P[$1]),V1=Math.max(V1,P[$1]),$2===x1||M2===b1)continue;B1[q1++]=$1,B1[q1++]=$1+B.cols,B1[q1++]=$1+1,B1[q1++]=$1+B.cols,B1[q1++]=$1+B.cols+1,B1[q1++]=$1+1}let l1=new W2.BufferGeometry;l1.setAttribute("position",n),l1.setAttribute("normal",b),l1.setIndex(v1),l1.setDrawRange(X2,q1-X2),l1.boundingBox=new W2.Box3(new W2.Vector3(j+w1*m,Y2/100,q+u*m),new W2.Vector3(j+b1*m,V1/100,q+x1*m)),l1.boundingSphere=l1.boundingBox.getBoundingSphere(new W2.Sphere);let i1=new W2.Mesh(l1,o);d.push(i1),f.add(i1)}let f1=new W2.ShaderMaterial({uniforms:_,defines:{...c,SOLID:1},vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),K2=[];for(let u=0;u<B.rows-1;u+=i)for(let w1=0;w1<B.cols-1;w1+=i)K2.push([w1,u,Math.min(w1+i,B.cols-1),Math.min(u+i,B.rows-1)]);F8.then(()=>r7(H.image)).then((u)=>{if(!u)return;let w1=K2.map(([x1,X2,Y2,V1])=>{let l1=Math.max(0,Math.floor(x1/(B.cols-1)*u.width)-1),i1=Math.min(u.width-1,Math.ceil(Y2/(B.cols-1)*u.width)+1),$2=Math.max(0,Math.floor(X2/(B.rows-1)*u.height)-1),M2=Math.min(u.height-1,Math.ceil(V1/(B.rows-1)*u.height)+1);for(let $1=$2>>4;$1<=M2>>4;$1++)for(let Q1=l1>>4;Q1<=i1>>4;Q1++)if(!u.full[$1*u.cols+Q1])return!1;return!0});if(!w1.some(Boolean))return;let b1=new W2.Mesh(new W2.BufferGeometry,f1);b1.geometry.setAttribute("position",new W2.Float32BufferAttribute(new Float32Array(9),3)),b1.geometry.setAttribute("normal",new W2.Float32BufferAttribute(new Float32Array(9),3)),b1.frustumCulled=!1,i8(b1,()=>{b1.geometry.dispose(),d.forEach((x1,X2)=>{if(w1[X2])x1.material=f1}),R()})}).catch((u)=>console.warn("Ground coverage",u));let B2=new W2.BufferGeometry;B2.setAttribute("position",n),B2.setAttribute("normal",b),B2.setIndex(v1),B2.boundingBox=d.reduce((u,w1)=>u.union(w1.geometry.boundingBox),new W2.Box3),B2.boundingSphere=B2.boundingBox.getBoundingSphere(new W2.Sphere);let O2=new W2.Mesh(B2,o);O2.visible=!1,f.add(O2);let y1=new Map;function I1(u){if(y1.has(u))return y1.get(u);let w1=Math.ceil((B.cols-1)/u),b1=Math.ceil((B.rows-1)/u),x1=new Uint32Array(w1*b1*6),X2=0;for(let V1=0;V1<B.rows-1;V1+=u)for(let l1=0;l1<B.cols-1;l1+=u){let i1=Math.min(l1+u,B.cols-1),$2=Math.min(V1+u,B.rows-1),M2=V1*B.cols+l1,$1=V1*B.cols+i1,Q1=$2*B.cols+l1,F1=$2*B.cols+i1;x1[X2++]=M2,x1[X2++]=Q1,x1[X2++]=$1,x1[X2++]=Q1,x1[X2++]=F1,x1[X2++]=$1}let Y2=new W2.BufferAttribute(x1.subarray(0,X2),1);return y1.set(u,Y2),Y2}return{mesh:f,height:I,info:B,thematic:_,merge(u,w1=1){let b1=w1===!0?2:w1||1,x1=b1>1?I1(b1):v1;if(B2.index!==x1)B2.setIndex(x1);if(O2.visible===u)return;O2.visible=u;for(let X2 of d)X2.visible=!u},detail(u,w1,b1){if(u<0.6&&!l)l=!0,j8(()=>K8($+"lawn-field.webp",{priority:"low"})).then((x1)=>{x1.format=W2.RedFormat,x1.generateMipmaps=!1,x1.minFilter=W2.LinearFilter,x1.magFilter=W2.LinearFilter,x1.needsUpdate=!0,_.lawnField.value=x1,_.lawnReady.value=1,R()}).catch(()=>{l=!1});if(u>=0.16||_.sportReady.value||x)return;if(!B.sportsBounds?.some(([x1,X2,Y2,V1])=>w1.x+b1>=x1&&w1.x-b1<=Y2&&w1.z+b1>=X2&&w1.z-b1<=V1))return;x=!0,x3("athletics-grain").then((x1)=>{_.sportGrain.value=x1,_.sportReady.value=1,R()}).catch(()=>{}).finally(()=>{x=!1})},onChange(u){R=u},set(u,w1){if(u==="baseline"&&w1===1)S("satellite","sentinel-rgb.webp");if(u==="canopyHeights"&&w1)S("chm","canopy.png",!0);if((u==="contours"||u==="districtView")&&w1)S("districtTex","districts.png");_[u].value=w1}}}async function r7($){let J=$?.width,Y=$?.height;if(!J||!Y||typeof OffscreenCanvas!=="function")return null;let U=Math.ceil(J/16),D=Math.ceil(Y/16),X=new Uint8Array(U*D).fill(1),B=128,K=new OffscreenCanvas(J,B),H=K.getContext("2d",{willReadFrequently:!0});if(!H)return null;for(let M=0;M<Y;M+=B){let A=Math.min(B,Y-M);H.clearRect(0,0,J,B),H.drawImage($,0,M,J,A,0,0,J,A);let Z=H.getImageData(0,0,J,A).data;for(let V=0;V<A;V++){let W=(M+V>>4)*U,G=V*J*4;for(let R=0;R<J;R++)if(Z[G+R*4+3]<1)X[W+(R>>4)]=0}await new Promise((V)=>setTimeout(V,0))}return{width:J,height:Y,cols:U,full:X}}import*as L2 from"three";function R5($,J){let{band:Y,stroke:U,crossing:D,polygon:X,guideArrow:B}=J;for(let K of $){let F=function(P,I,j){if(!R.has(P))R.set(P,{type:I,points:[]});R.get(P).points.push(j)},S=function(P=new Set){for(let[I,j]of R)if(!P.has(I)){if(j.points.length>=2)U(j.type,j.points);R.delete(I)}},H=K.sections,M=K.axis==="x",A=K.name==="成府路",Z=(P,I)=>M?[P,I]:[I,P],V=(P)=>K.openings.some(([I,j])=>P>=I&&P<=j),W=(P,I,j)=>{let[q,z,O,m,g]=P;return Z(q,I<0?z+(O-z)*j:m+(g-m)*j)};for(let P of K.links){let I=P.kind==="footway",j=P.kind==="cycleway";J.link(P.points,I?2.2:j?3.3:P.kind==="service"?4.2:6,I?"#b9b2a2":j?"#93958d":"#777a76",I?2:1)}let G=(P,I)=>K.shoulderOpenings[P].some(([j,q])=>I>=j&&I<=q),R=new Map;for(let P=0;P<H.length;P++){let g=function(n,Z1,b){m.add(n),F(n,Z1,b)},[I,j,q,z,O]=H[P];if(P){let[n,Z1,b,x,l]=H[P-1],_=(I+n)/2,c=(o,f,i,d,B1,q1,v1)=>Y(Z(n,o),Z(n,f),Z(I,i),Z(I,d),B1,q1,v1);c(Z1,l,O,j,"#757775",0.09,1);{if(!V(_)&&(x-b>0.45||z-q>0.45)){if(c(b,x,z,q,A?"#b5b2a5":"#7b9055",0.115,A?2:5),!A&&x-b>1.2&&z-q>1.2)c(b,b+0.2,q+0.2,q,"#b7b2a3",0.125,0),c(x-0.2,x,z,z-0.2,"#b7b2a3",0.125,0)}if(!M&&!G(1,_)){let o=(f)=>f<135?1.15+0.8*Math.max(0,(f+460)/595):2.1;c(l,l+o(n),O+o(I),O,"#b8ad9c",0.074,2)}else if(A)for(let o of[-1,1]){if(G(o<0?0:1,_))continue;let f=o<0?Z1:l,i=o<0?j:O;c(f,f+o*1.5,i+o*1.5,i,"#a4a58a",0.092,1),c(f+o*1.5,f+o*4.7,i+o*4.7,i+o*1.5,"#999a93",0.087,1)}}}if(V(I)){S();continue}let m=new Set;if(z-q<0.45)g("center","opposing",Z(I,(z+q)/2));for(let n of[-1,1]){let Z1=n<0?j:O;if(!G(n<0?0:1,I))g("edge"+n,"edge",Z(I,Z1-n*0.28));if(K.dividedRuns.some(([x,l,_])=>x===n&&I>=l&&I<=_)){let x=K.dividedLanes;for(let l=1;l<x;l++)g(n+"lane"+l,"lane",W(H[P],n,l/x))}else if(M)g("cycle"+n,"edge",Z(I,Z1-n*2.65));if(P%22===12){let x=(M?1:-1)*n;B(W(H[P],n,0.5),M?[x,0]:[0,x])}}S(m)}S();for(let P of K.crossingStations){let I=H.findIndex((g)=>g[0]>=P);if(I<=0)continue;let j=H[I-1],q=H[I],z=(P-j[0])/(q[0]-j[0]),O=(g)=>j[g]+z*(q[g]-j[g]),m=O(3)-O(2)>1?[[O(1),O(2)],[O(3),O(4)]]:[[O(1),O(4)]];for(let[g,n]of m)D([Z(P,g+0.25),Z(P,n-0.25)],4);for(let g of[-1,1]){let n=(M?1:-1)*g,Z1=P-n*4.1,b=g<0?O(1):O(3),x=g<0?O(2):O(4);U("stop",[Z(Z1,b+0.25),Z(Z1,x-0.25)])}}if(!M){let P=H.find((O)=>O[0]>=144),I=H.find((O)=>O[0]>=168),j=(P[2]+P[3])/2,q=(I[2]+I[3])/2,z=(O)=>Z(P[0]+(I[0]-P[0])*O,j+(q-j)*O);for(let O=1;O<11;O++){let m=O/11,[g,n]=z(m),Z1=m*1.75;X([[g-Z1,n+0.85],[g+Z1,n-0.85],[g+Z1,n-0.55],[g-Z1,n+1.15]],"#e2decd",0.158)}}}}function S5($,J){let{stroke:Y,polygon:U,profile:D,atDistance:X,flat:B,quad:K,beam:H}=J;for(let M of $.edges)Y("seam",M);for(let M of $.observedEdges)Y("curbJoint",M);for(let M of $.parking)U(M.ring,"#96948b",0.074);for(let M of $.bikes)U(M.ring,"#b2aa9b",0.074);for(let M of $.parking)for(let A of M.rows)Y("parking",A);for(let M of $.bikes)for(let[A,Z]of M.rows){let V=B(...A,0.73),W=B(...Z,0.73);H(B(...A,0.07),V,0.052,"#827e72"),H(V,W,0.052,"#a29e92"),H(W,B(...Z,0.07),0.052,"#827e72")}for(let M of $.stairs){let A=D(M.points,1.25),Z=A.at(-1).d,V=M.count||Math.max(2,Math.round(Z/0.43)),W=(F,S)=>[-1,1].map((P)=>B(F.x+P*F.nx*M.width/2,F.z+P*F.nz*M.width/2,S)),G=W(A[0],0.085),R;for(let F=1;F<=V;F++){let S=W(X(A,F*Z/V),0.085),P=Math.max(...[...G,...S].map((j)=>j[1])),I=([j,,q],z)=>[j,z,q];if(K(I(G[0],P),I(G[1],P),I(S[1],P),I(S[0],P),F%2?"#b1aa97":"#b9b19e"),R!==void 0)K(I(G[0],R),I(G[1],R),I(G[1],P),I(G[0],P),"#948d7c");R=P,G=S}}for(let M of $.fixtures){let[A,Z]=M.p;if(M.type==="bollard"){H(B(A,Z,0.04),B(A,Z,0.85),0.18,"#787971");continue}let[V,W]=M.dir,G=(R,F,S)=>B(A+R*V-F*W,Z+R*W+F*V,S);if(H(G(-3.4,0,0),G(-3.4,0,2.9),0.12,"#6f777a"),K(G(-3.4,-0.05,1.7),G(-3.4,0.55,1.7),G(-3.4,0.55,2.85),G(-3.4,-0.05,2.85),"#c9cfd2"),H(G(-3.4,0.25,2.86),G(-3.4,0.25,2.98),0.62,"#3f6f9a"),M.shelter){for(let I of[-2.8,0,2.8])H(G(I,0.95,0),G(I,0.95,2.55),0.1,"#737a7d"),H(G(I,-0.19999999999999998,0),G(I,-0.19999999999999998,2.55),0.08,"#737a7d");let P=(I,j,q)=>G(I,j,q);K(P(-3.1,-0.6,2.75),P(3.1,-0.6,2.75),P(3.1,1.2,2.75),P(-3.1,1.2,2.75),"#c8cbca"),K(P(-3.1,-0.6,2.55),P(3.1,-0.6,2.55),P(3.1,1.2,2.55),P(-3.1,1.2,2.55),"#8e9394");for(let[I,j,q,z]of[[-3.1,-0.6,3.1,-0.6],[-3.1,1.2,3.1,1.2],[-3.1,-0.6,-3.1,1.2],[3.1,-0.6,3.1,1.2]])K(P(I,j,2.55),P(q,z,2.55),P(q,z,2.75),P(I,j,2.75),"#aeb2b2");K(G(-2.8,0.95,0.25),G(2.8,0.95,0.25),G(2.8,0.95,2.2),G(-2.8,0.95,2.2),"#93a3a6");for(let I of[0.83,1.0699999999999998])K(G(2.15,I,0.1),G(2.8,I,0.1),G(2.8,I,2.1),G(2.15,I,2.1),"#d9dcd4");K(G(2.15,0.83,2.1),G(2.8,0.83,2.1),G(2.8,1.0699999999999998,2.1),G(2.15,1.0699999999999998,2.1),"#9ea3a3")}if(M.bench||M.shelter)H(G(-1.6,0.55,0.46),G(1.6,0.55,0.46),0.38,"#8a8f90")}}var b3={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function j5($,J,Y=b3.crosswalk.depth,U){let{bar:D,gap:X}=b3.crosswalk,B=$.at(-1).d,K=Math.floor((B+X)/(D+X)),H=(B-(K-1)*(D+X))/2,M=[];for(let A=0;A<K;A++){let Z=J($,H+A*(D+X)),[V,W]=U||[Z.nx,Z.nz],G=Y/(2*Math.hypot(V,W));M.push([[-1,1].map((R)=>[Z.x+R*V*G,Z.z+R*W*G]),D])}return M}var a7={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function Q0({center:$,direction:J,length:Y,movement:U}){let D=Math.hypot(...J),X=J[0]/D,B=J[1]/D;return a7[U].map(([K,H])=>[$[0]+Y*(H*X+K*B),$[1]+Y*(H*B-K*X)])}var J3="#eee9d9",z5="#c7c6b6",K0=new Map;function D8($){if(!K0.has($))K0.set($,[1,3,5].map((J)=>parseInt($.slice(J,J+2),16)/255));return K0.get($)}var k5="#6b6d6a",t7="#999791";async function w5(){let $=U3("art/environment/city-first.webp"),[J,Y,U,D]=await Promise.all([u2("art/3d/surfaces.json",{fetcher:G8}),u2("data/zhongguancun-avenue.json",{fetcher:G8}),j8((K)=>K8($||"art/environment/city-preview.webp?v=16200",K?{cache:"reload"}:void 0)),j8((K)=>K8("art/environment/city-land.webp?v=1",K?{cache:"reload"}:void 0))]);U.anisotropy=4,C1.envCityMap.value=U,U.userData.standIn=Boolean($),C1.envLandMap.value=D;let X=(K)=>u2(K,{read:"blob"}).then((H)=>new Response(H.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),B=F8.then(()=>Promise.all([X("art/3d/paving.bin.gz"),X("art/3d/bridge-decks.bin.gz"),u2("art/3d/footbridges.json")])).then(([K,H,M])=>({packed:K,deckBuffer:H,footbridges:M}));return{data:J,avenue:Y,context:U,heavy:B}}function g5($,J,Y,U,{data:D,avenue:X,context:B,heavy:K},H){let M=B,{height:A}=J,Z=new L2.Group,V=new L2.Group,W=new L2.Group,G=new Map;$.add(Z,V),W.visible=!1,Z.add(W);let[R,F,S,P]=a8,I=new L2.PlaneGeometry(S-R,P-F,180,150);I.rotateX(-Math.PI/2),I.translate((S+R)/2,0,(F+P)/2);let j=I.attributes.position;for(let _=0;_<j.count;_++)j.setY(_,U(j.getX(_),j.getZ(_))-0.7);let q=new L2.ShaderMaterial({uniforms:J.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}",fragmentShader:`${$8}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`}),z=new L2.Mesh(I,q);z.renderOrder=Y5,$.add(z);let O=!1,m=0;if(M.userData.standIn)K3.then(()=>j8(()=>K8("art/environment/city-preview.webp?v=16200"))).then((_)=>{if(_.anisotropy=4,C1.envCityMap.value===M)C1.envCityMap.value=_,Y();M.dispose(),M=_},(_)=>console.warn("City map",_));function g(_){let c=p2().textureSize>=1024?6:3;if(O||_>c||Date.now()<m)return;O=!0,G3.then(()=>K8("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((o)=>{o.anisotropy=4,C1.envCityMap.value=o,M.dispose(),Y()},()=>{O=!1,m=Date.now()+30000})}let n=[],Z1=!1,x={data:D,roads:Z,sports:V,outer:z,guide:W,detail:g,setWide:(_)=>{Z1=_;for(let c of n)c.setWide(_)}};Promise.all([K,v8()]).then(([_])=>l(_)).catch((_)=>console.error("Campus surfaces",_));function l({packed:_,deckBuffer:c,footbridges:o}){function f(L,w,p,T,v,N1=0,P1=null){let X1=L.id+":"+Math.floor(w[0]/175)+","+Math.floor(w[2]/175),r=G.get(X1);if(!r)r={group:L,p:[],c:[],k:[],a:[]},G.set(X1,r);if(r.p.push(...w,...p,...T),r.c.push(...v,...v,...v),r.k.push(N1,N1,N1),L===V)r.a.push(...P1?P1.flat():[0,0,0,0,0,0,0,0,0])}function i(L,w,p){return[L,A(L,w)+p,w]}function d(L,w,p,T,v,N1,P1=0,X1=null){f(L,w,p,T,N1,P1,X1&&[X1[0],X1[1],X1[2]]),f(L,w,T,v,N1,P1,X1&&[X1[0],X1[2],X1[3]])}let B1={groundExtent:H?.groundExtent??{value:null},extentBounds:H?.bounds??{value:new L2.Vector4(0,0,1,1)}},q1=2,v1={value:0},f1=new L2.Vector2,K2=(L)=>new L2.ShaderMaterial({side:L2.DoubleSide,uniforms:{...J.thematic,...B1,...L?{linePixel:v1}:{}},defines:{...H?.groundExtent?{GROUND_EXTENT:1}:{},...L?{LINES:1}:{}},...L?{transparent:!0,depthWrite:!1,blending:L2.CustomBlending,blendEquation:L2.AddEquation,blendSrc:L2.SrcAlphaFactor,blendDst:L2.OneMinusSrcAlphaFactor,blendSrcAlpha:L2.ZeroFactor,blendDstAlpha:L2.OneFactor}:{},vertexShader:`
    attribute vec3 tint;attribute float surface;varying vec3 ink,p;varying float k;
    #ifdef LINES
    attribute vec3 across;uniform float linePixel;varying float cover;
    #endif
    void main(){
      p=position;ink=tint;k=surface;
      #ifdef LINES
      // Half width in metres against the half width LINE_PX pixels need here (linePixel: metres
      // per pixel of the orthographic view, 0 when unknown).
      float hw=length(across),need=.5*${q1.toFixed(2)}*linePixel;cover=1.;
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
    }`}),B2=K2(!1),O2=K2(!0);function y1(L,w,p){if(!p.isOrthographicCamera){v1.value=0;return}let T=L.getRenderTarget(),v=T?T.height:L.getDrawingBufferSize(f1).y;v1.value=(p.top-p.bottom)/p.zoom/Math.max(1,v)}function I1(L,w=2.4){let p=[],T=0;for(let v=1;v<L.length;v++){let[N1,P1]=L[v-1],[X1,r]=L[v],R1=X1-N1,M1=r-P1,z1=Math.hypot(R1,M1);if(z1<0.003)continue;let T1=Math.ceil(z1/w);for(let m1=0;m1<T1;m1++)p.push([N1+R1*m1/T1,P1+M1*m1/T1,T+z1*m1/T1]);T+=z1}if(T)p.push([...L.at(-1),T]);return p.map(([v,N1,P1],X1)=>{let r=p[Math.max(0,X1-1)],R1=p[Math.min(p.length-1,X1+1)],M1=R1[0]-r[0],z1=R1[1]-r[1],T1=Math.hypot(M1,z1)||1;return{x:v,z:N1,d:P1,nx:-z1/T1,nz:M1/T1}})}function u(L,w,p){let T=L.x+w*L.nx,v=L.z+w*L.nz;return[T,p===null?A(T,v):p,v]}function w1(L,w,p){let T={};for(let v of["x","z","nx","nz","d"])T[v]=L[v]+(w[v]-L[v])*p;return T}function b1(L,w,p,T,v,N1,P1=0,X1=null){let r=D8(v);for(let R1=1;R1<w.length;R1++){let M1=w[R1-1],z1=w[R1];if(z1.d<=M1.d)continue;for(let T1=M1.d;T1<z1.d-0.00001;){let m1=X1?X1[0]+X1[1]:1,U1=T1-Math.floor((T1+0.0000001)/m1)*m1,n1=!X1||U1<X1[0]-0.0000001,E2=X1?Math.min(z1.d,T1-U1+(n1?X1[0]:m1)):z1.d;if(n1){let k1=w1(M1,z1,(T1-M1.d)/(z1.d-M1.d)),D2=w1(M1,z1,(E2-M1.d)/(z1.d-M1.d)),F2=[[k1,-1],[k1,1],[D2,1],[D2,-1]],G2=F2.map(([R2,s1])=>{let t1=u(R2,p+s1*T/2,null);return t1[1]+=N1,t1});d(L,...G2,r,P1,L===V?F2.map(([R2,s1])=>[R2.nx*s1*T/2,0,R2.nz*s1*T/2]):null)}T1=E2}}}function x1(L,w,p,T,v){let N1=new L2.Vector3(...w),P1=new L2.Vector3(...p),X1=P1.clone().sub(N1).normalize(),r=new L2.Vector3().crossVectors(X1,Math.abs(X1.y)>0.9?new L2.Vector3(1,0,0):new L2.Vector3(0,1,0)).normalize().multiplyScalar(T/2),R1=new L2.Vector3().crossVectors(X1,r).normalize().multiplyScalar(T/2),M1=(U1)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([n1,E2])=>U1.clone().addScaledVector(r,n1).addScaledVector(R1,E2).toArray()),z1=M1(N1),T1=M1(P1),m1=D8(v);for(let U1=0;U1<4;U1++)d(L,z1[U1],z1[(U1+1)%4],T1[(U1+1)%4],T1[U1],m1);d(L,...T1,m1)}let X2=new DataView(_);for(let L=0;L<X2.byteLength;L+=14){let w=X2.getUint16(L+12,!0),p=[0,4,8].map((T)=>i(X2.getInt16(L+T,!0)/16,X2.getInt16(L+T+2,!0)/16,0.032));f(Z,...p,D8(w===1?k5:w===4?"#a09b90":t7),w)}let Y2=new DataView(c);for(let L=0;L<Y2.byteLength;L+=40){if(Y2.getUint8(L+39))continue;let w=[0,12,24].map((p)=>[0,4,8].map((T)=>Y2.getFloat32(L+p+T,!0)));f(Z,...w,[36,37,38].map((p)=>Y2.getUint8(L+p)/255))}function V1(L,w){let p=1;while(p<L.length-1&&L[p].d<w)p++;let T=L[p-1],v=L[p];return w1(T,v,L2.MathUtils.clamp((w-T.d)/(v.d-T.d),0,1))}function l1(L,w,p=0){let T=b3[L];b1(Z,w,p,T.width,T.color||J3,T.lift??0.158,0,T.pattern)}function i1(L,w,p){for(let[T,v]of j5(I1(L,1),V1,w,p))b1(Z,I1(T,1),0,v,"#dedbcc",0.162)}function $2(L,w,p){let T=L2.ShapeUtils.triangulateShape(L.map(([v,N1])=>new L2.Vector2(v,N1)),[]);for(let v of T)f(Z,...v.map((N1)=>i(...L[N1],p)),D8(w))}let M2=X.sections,$1=(L)=>X.openings.some(([w,p])=>L>=w&&L<=p);function Q1(L,w,p){return i(L,w,p)}function F1(L,w){if(w<M2[0][0]||w>M2.at(-1)[0])return!1;let p=Math.min(M2.length-1,Math.round((w-M2[0][0])/2));return L>=M2[p][1]-0.45&&L<=M2[p][3]+0.45}function u1(L,w){let p=L.findIndex((P1)=>P1[0]>=w);if(p<=0)return p===0?L[0]:L.at(-1);let T=L[p-1],v=L[p],N1=(w-T[0])/(v[0]-T[0]);return T.map((P1,X1)=>P1+(v[X1]-P1)*N1)}let J2=X.junction.verges;for(let L=1;L<M2.length;L++){let[w,p,,T]=M2[L-1],[v,N1,,P1]=M2[L];if(w<J2[0][0]||v>J2.at(-1)[0]||$1((w+v)/2))continue;let[,X1,r]=u1(J2,w),[,R1,M1]=u1(J2,v);for(let[z1,T1,m1,U1]of[[X1,p,N1,R1],[T,r,M1,P1]])d(Z,i(z1,w,0.052),i(T1,w,0.052),i(m1,v,0.052),i(U1,v,0.052),D8("#9a958b"),2)}for(let L of X.sides){let w=I1(L.points,1.7),p=L.kind==="footway",T=L.kind==="cycleway";b1(Z,w,0,p?2.45:T?3.1:4.4,p?"#9c968c":T?"#878883":k5,0.067,p?2:1)}for(let L=1;L<M2.length;L++){let[w,p,T,v]=M2[L-1],[N1,P1,X1,r]=M2[L],R1=(M1,z1,T1,m1,U1,n1,E2)=>{let k1=Math.max(1,Math.ceil(Math.max(Math.abs(z1-M1),Math.abs(T1-m1))/2));for(let D2=0;D2<k1;D2++){let F2=D2/k1,G2=(D2+1)/k1;d(Z,Q1(M1+(z1-M1)*F2,w,U1),Q1(M1+(z1-M1)*G2,w,U1),Q1(m1+(T1-m1)*G2,N1,U1),Q1(m1+(T1-m1)*F2,N1,U1),D8(n1),E2)}};if(R1(p,T,X1,P1,0.09,"#767875",1),R1(T,v,r,X1,0.09,"#777975",1),!$1((w+N1)/2))R1(T-0.22,T+0.22,X1+0.22,X1-0.22,0.16,"#c2baa1",0),R1(p-0.16,p+0.1,P1+0.1,P1-0.16,0.12,"#a8a596",0),R1(v-0.1,v+0.16,r+0.16,r-0.1,0.12,"#a8a596",0);if(L%28===0&&!$1(w))for(let[M1,z1]of[[(p+T)/2,1],[(T+v)/2,-1]]){let T1=(U1,n1)=>i(M1+n1,w+z1*U1,0.18),m1=D8("#afd6d9");d(W,T1(-1.9,-0.18),T1(-1.9,0.18),T1(0.3,0.18),T1(0.3,-0.18),m1),f(W,T1(0.3,-0.72),T1(0.3,0.72),T1(2,0),m1)}}for(let L of X.markings)if(L.type==="crosswalk")i1(L.points,L.depth,L.axis);else if(L.type==="arrow")$2(Q0(L),J3,0.16);else l1(L.type,I1(L.points,1.4));let Q2={profile:I1,atDistance:V1,flat:i,crossing:i1,polygon:$2,link:(L,w,p,T)=>b1(Z,I1(L,1.8),0,w,p,0.068,T),stroke:(L,w)=>l1(L,I1(w,1.4)),beam:(L,w,p,T)=>x1(Z,L,w,p,T),quad:(L,w,p,T,v)=>d(Z,L,w,p,T,D8(v)),band:(L,w,p,T,v,N1,P1)=>{let X1=Math.max(1,Math.ceil(Math.max(Math.hypot(w[0]-L[0],w[1]-L[1]),Math.hypot(p[0]-T[0],p[1]-T[1]))/2)),r=(R1,M1,z1)=>i(R1[0]+(M1[0]-R1[0])*z1/X1,R1[1]+(M1[1]-R1[1])*z1/X1,N1);for(let R1=0;R1<X1;R1++)d(Z,r(L,w,R1),r(L,w,R1+1),r(T,p,R1+1),r(T,p,R1),D8(v),P1)},guideArrow:(L,w)=>{let p=Q0({center:L,direction:w,length:3.6,movement:"through"}),T=L2.ShapeUtils.triangulateShape(p.map(([v,N1])=>new L2.Vector2(v,N1)),[]);for(let v of T)f(W,...v.map((N1)=>i(...p[N1],0.18)),D8("#afd6d9"))}};R5(D.citySections,Q2),S5(D.campusStreets,Q2);function e1(L,w){return D.citySections.some((p)=>{let[T,v]=p.axis==="x"?[L,w]:[w,L];if(T<p.sections[0][0]||T>p.sections.at(-1)[0])return!1;let[,N1,,,P1]=u1(p.sections,T);return v>=N1-1&&v<=P1+1&&p.crossingStations.some((X1)=>Math.abs(X1-T)<9)})}for(let{p:L,axis:w,width:p}of D.crossings){let[T,v]=L,[N1,P1]=w,X1=-P1,r=N1;if(F1(T,v)||e1(T,v))continue;i1([[T-X1*p/2,v-r*p/2],[T+X1*p/2,v+r*p/2]],3.3)}for(let L of D.imagePaint.filter((w)=>!F1(...w.points[0])))b1(Z,I1(L.points),0,L.width,L.color,0.121);for(let[,L]of D.curbs){let w=I1(L,1);for(let p=1;p<w.length;p++){let T=w[p-1],v=w[p];x1(Z,[T.x,A(T.x,T.z)+0.12,T.z],[v.x,A(v.x,v.z)+0.12,v.z],0.145,"#bab6a6")}}let N=[];for(let{p:L,axis:w,width:p}of D.signals){if(N.some((R1)=>Math.hypot(R1[0]-L[0],R1[1]-L[1])<9))continue;N.push(L);let[T,v]=w,N1=L[1]+T*(p/2+0.8),P1=L[0]-v*(p/2+0.8);if(F1(...L)){let[,R1,,M1]=u1(M2,N1);P1=v>0?R1-0.7:M1+0.7}let X1=A(P1,N1);x1(Z,[P1,X1,N1],[P1,X1+4.5,N1],0.14,z5);let r=[P1+v*2.8,X1+4.35,N1-T*2.8];x1(Z,[P1,X1+4.35,N1],r,0.13,z5),x1(Z,[r[0],r[1]-0.72,r[2]],r,0.3,"#404845");for(let R1=0;R1<3;R1++){let M1=[r[0]-T*0.17,r[1]-0.13-0.23*R1,r[2]-v*0.17];x1(Z,M1,[M1[0]-T*0.05,M1[1],M1[2]-v*0.05],0.13,["#ad7465","#a79764","#688b75"][R1])}}let E=U,h={walk:D8("#8f928e"),fascia:D8("#bec1c0"),soffit:D8("#959a9a"),panel:D8("#c9cbc8"),inner:D8("#b3b5b2"),rail:"#7d878b",pier:"#c2bfb7",tread:D8("#aaa79e"),riser:D8("#8e8b83")},W1=0.9,H1=1.15,e=(L,w,p)=>[L[0]+w[0]*p,L[1]+w[1]*p],D1=(L,w)=>{let p=w[0]-L[0],T=w[1]-L[1],v=Math.hypot(p,T)||1;return[p/v,T/v]},t=(L,w)=>[L[0],w,L[1]];function o1(L,w,p,T,v){let N1=[v[0]*0.08,v[1]*0.08],X1=[L[0]-N1[0],L[1]-N1[1]],r=[w[0]-N1[0],w[1]-N1[1]],R1=[L[0]+N1[0],L[1]+N1[1]],M1=[w[0]+N1[0],w[1]+N1[1]];d(Z,t(R1,p-W1*0.5),t(M1,T-W1*0.5),t(M1,T+0.3),t(R1,p+0.3),h.panel),d(Z,t(X1,p),t(r,T),t(r,T+0.3),t(X1,p+0.3),h.inner),d(Z,t(R1,p+0.3),t(M1,T+0.3),t(r,T+0.3),t(X1,p+0.3),h.panel);let z1=Math.hypot(w[0]-L[0],w[1]-L[1]),T1=Math.max(1,Math.round(z1/1.5));for(let m1=0;m1<=T1;m1++){let U1=m1/T1,n1=p+(T-p)*U1,E2=L[0]+(w[0]-L[0])*U1,k1=L[1]+(w[1]-L[1])*U1;x1(Z,[E2,n1+0.3,k1],[E2,n1+H1,k1],0.06,h.rail)}for(let m1 of[0.7,H1])x1(Z,[L[0],p+m1,L[1]],[w[0],T+m1,w[1]],m1===H1?0.07:0.045,h.rail)}function j1(L,w,p,T,v,N1=[!0,!0],P1=W1){let X1=D1(L,w),r=[-X1[1],X1[0]],R1=v/2,M1=[L[0]+r[0]*R1,L[1]+r[1]*R1],z1=[L[0]-r[0]*R1,L[1]-r[1]*R1],T1=[w[0]+r[0]*R1,w[1]+r[1]*R1],m1=[w[0]-r[0]*R1,w[1]-r[1]*R1];d(Z,t(M1,p),t(T1,T),t(m1,T),t(z1,p),h.walk),d(Z,t(M1,p-P1),t(T1,T-P1),t(m1,T-P1),t(z1,p-P1),h.soffit);for(let[U1,n1]of[[M1,T1],[z1,m1]])d(Z,t(U1,p),t(n1,T),t(n1,T-P1),t(U1,p-P1),h.fascia);if(N1[0])o1(M1,T1,p,T,r);if(N1[1])o1(z1,m1,p,T,[-r[0],-r[1]])}function A1(L,w,p,T,v=W1){let N1=[-w[1],w[0]],P1=T/2,X1=[L[0]+N1[0]*P1,L[1]+N1[1]*P1],r=[L[0]-N1[0]*P1,L[1]-N1[1]*P1];return d(Z,t(X1,p),t(r,p),t(r,p-v),t(X1,p-v),h.fascia),[X1,r]}function G1(L,w,p=0.7){let T=E(L[0],L[1]);if(w-T<0.3)return;x1(Z,[L[0],T,L[1]],[L[0],w,L[1]],p,h.pier)}for(let L of o?.bridges||[]){let w=L.width,p=-1/0;for(let X1 of L.decks)for(let r=1;r<X1.length;r++)for(let R1=0;R1<=1;R1+=0.05){let M1=X1[r-1][0]+(X1[r][0]-X1[r-1][0])*R1,z1=X1[r-1][1]+(X1[r][1]-X1[r-1][1])*R1;p=Math.max(p,E(M1,z1))}let T=p+5+W1,v=(X1)=>X1[0].toFixed(1)+","+X1[1].toFixed(1),N1=new Map;for(let X1 of L.flights){if(!N1.has(v(X1.at)))N1.set(v(X1.at),[]);N1.get(v(X1.at)).push(X1)}let P1=new Map;for(let X1 of L.decks)for(let r of[X1[0],X1.at(-1)])P1.set(v(r),(P1.get(v(r))||0)+1);for(let X1 of L.decks)for(let r=1;r<X1.length;r++){let R1=X1[r-1],M1=X1[r],z1=D1(R1,M1),T1=[-z1[1],z1[0]],m1=[!1,!1];for(let[U1,n1,E2]of[[R1,-1,!0],[M1,1,!1]]){if(E2?r!==1:r!==X1.length-1)continue;let k1=N1.get(v(U1))||[],D2=P1.get(v(U1))>1,F2=k1.length?Math.max(...k1.map((s1)=>s1.width))+0.3:D2?w/2:0.4,G2=e(U1,z1,n1*F2);if(j1(E2?G2:U1,E2?U1:G2,T,T,w,[!k1.some((s1)=>s1.dir[0]*T1[0]+s1.dir[1]*T1[1]>0.5),!k1.some((s1)=>s1.dir[0]*T1[0]+s1.dir[1]*T1[1]<-0.5)]),!D2){let[s1,t1]=A1(G2,z1,T,w);if(!k1.some((z2)=>z2.dir[0]*z1[0]*n1+z2.dir[1]*z1[1]*n1>0.5))o1(s1,t1,T,T,[z1[0]*n1,z1[1]*n1])}let R2=E(U1[0],U1[1]);x1(Z,[U1[0]-T1[0]*w*0.25,R2,U1[1]-T1[1]*w*0.25],[U1[0]-T1[0]*w*0.25,T-W1,U1[1]-T1[1]*w*0.25],0.8,h.pier),x1(Z,[U1[0]+T1[0]*w*0.25,R2,U1[1]+T1[1]*w*0.25],[U1[0]+T1[0]*w*0.25,T-W1,U1[1]+T1[1]*w*0.25],0.8,h.pier),x1(Z,[U1[0]-T1[0]*w*0.42,T-W1-0.35,U1[1]-T1[1]*w*0.42],[U1[0]+T1[0]*w*0.42,T-W1-0.35,U1[1]+T1[1]*w*0.42],0.7,h.pier)}if(j1(R1,M1,T,T,w),r<X1.length-1){let U1=w/2,n1=M1,E2=[[-U1,-U1],[U1,-U1],[U1,U1],[-U1,U1]].map(([k1,D2])=>[n1[0]+z1[0]*k1+T1[0]*D2,n1[1]+z1[1]*k1+T1[1]*D2]);d(Z,...E2.map((k1)=>t(k1,T+0.004)),h.walk),d(Z,...E2.map((k1)=>t(k1,T-W1)),h.soffit)}}for(let X1 of L.flights){let{dir:r,width:R1}=X1,M1=L.decks.find((x2)=>v(x2[0])===v(X1.at)||v(x2.at(-1))===v(X1.at)),z1=M1?v(M1[0])===v(X1.at)?D1(M1[1],M1[0]):D1(M1.at(-2),M1.at(-1)):r,m1=Math.abs(r[0]*-z1[1]+r[1]*z1[0])>0.5?e(e(X1.at,z1,R1/2+0.15),r,w/2):e(X1.at,r,R1+0.3),U1=e(m1,r,14),n1=T-E(U1[0],U1[1]),E2=Math.max(4,Math.round(n1/0.155)),k1=n1/E2,D2=0.3,F2=Math.floor(E2/2),G2=1.6,R2=(x2)=>x2*D2+(x2>F2?G2-D2:0),s1=[-r[1],r[0]],t1=R1/2,z2=(x2,f2,b2)=>[m1[0]+r[0]*x2+s1[0]*t1*b2,f2,m1[1]+r[1]*x2+s1[1]*t1*b2];for(let x2=0;x2<E2;x2++){let f2=T-(x2+1)*k1,b2=R2(x2),_8=x2===F2-1?R2(x2)+G2:R2(x2)+D2;d(Z,z2(b2,f2+k1,-1),z2(b2,f2+k1,1),z2(b2,f2,1),z2(b2,f2,-1),h.riser),d(Z,z2(b2,f2,-1),z2(b2,f2,1),z2(_8,f2,1),z2(_8,f2,-1),h.tread)}let m2=R2(E2-1)+D2;for(let x2 of[-1,1]){let f2=[m1[0]+s1[0]*t1*x2,m1[1]+s1[1]*t1*x2],b2=[f2[0]+r[0]*m2,f2[1]+r[1]*m2];d(Z,t(f2,T),t(b2,T-n1+k1),t(b2,T-n1-0.35),t(f2,T-0.75),h.fascia),o1(f2,b2,T,T-n1+k1,[s1[0]*x2,s1[1]*x2])}d(Z,z2(0,T-0.75,-1),z2(0,T-0.75,1),z2(m2,T-n1-0.35,1),z2(m2,T-n1-0.35,-1),h.soffit);let M8=e(m1,r,R2(F2)+G2/2);G1(M8,T-n1/2-0.3,0.5)}for(let X1 of L.ramps){let{points:r,width:R1}=X1,M1=[0];for(let U1=1;U1<r.length;U1++)M1.push(M1[U1-1]+Math.hypot(r[U1][0]-r[U1-1][0],r[U1][1]-r[U1-1][1]));let z1=E(...r.at(-1))+0.05,T1=M1.at(-1),m1=(U1)=>T+(z1-T)*U1/T1;for(let U1=1;U1<r.length;U1++){let n1=r[U1-1],E2=r[U1],k1=m1(M1[U1-1]),D2=m1(M1[U1]),F2=Math.max(0.45,Math.min(W1,Math.min(k1,D2)-E(...E2)));if(j1(n1,E2,k1,D2,R1,[!0,!0],Math.min(k1,D2)-Math.max(E(...n1),E(...E2))<1.6?Math.max(k1,D2)-Math.min(E(...n1),E(...E2)):F2),U1<r.length-1){let G2=D1(n1,E2),R2=E2,s1=R1/2,t1=[[R2[0]-G2[0]*s1-G2[1]*s1,R2[1]-G2[1]*s1+G2[0]*s1],[R2[0]+G2[0]*s1-G2[1]*s1,R2[1]+G2[1]*s1+G2[0]*s1],[R2[0]+G2[0]*s1+G2[1]*s1,R2[1]+G2[1]*s1-G2[0]*s1],[R2[0]-G2[0]*s1+G2[1]*s1,R2[1]-G2[1]*s1-G2[0]*s1]];d(Z,...t1.map((z2)=>t(z2,D2+0.005)),h.walk)}}for(let U1 of X1.columns||[]){let n1=0,E2=1/0;for(let F2=0;F2<r.length;F2++){let G2=Math.hypot(r[F2][0]-U1[0],r[F2][1]-U1[1]);if(G2<E2)E2=G2,n1=F2}let k1=0,D2=1/0;for(let F2=1;F2<r.length;F2++){let G2=r[F2-1],R2=r[F2],s1=R2[0]-G2[0],t1=R2[1]-G2[1],z2=Math.hypot(s1,t1)||1,m2=Math.max(0,Math.min(1,((U1[0]-G2[0])*s1+(U1[1]-G2[1])*t1)/(z2*z2))),M8=Math.hypot(G2[0]+s1*m2-U1[0],G2[1]+t1*m2-U1[1]);if(M8<D2)D2=M8,k1=M1[F2-1]+z2*m2}if(m1(k1)-E(U1[0],U1[1])>1.8)G1(U1,m1(k1)-W1,0.55)}}}for(let[L,w]of D.sportsPaint)b1(V,I1(w,1.65),0,L,J3,0.082);for(let[L,w,p,T]of D.goals){let v=A((L[0]+w[0])/2,(L[1]+w[1])/2)+0.055,N1=(P1,X1,r=0)=>[P1[0]-p[0]*r,v+X1,P1[1]-p[1]*r];for(let P1 of[L,w])x1(V,N1(P1,0),N1(P1,T),0.1,J3),x1(V,N1(P1,T),N1(P1,T*0.77,1.1),0.07,J3),x1(V,N1(P1,T*0.77,1.1),N1(P1,0,1.5),0.07,J3);x1(V,N1(L,T),N1(w,T),0.1,J3),x1(V,N1(L,T*0.77,1.1),N1(w,T*0.77,1.1),0.07,J3)}let H2=new Map;for(let L of G.values()){if(!H2.has(L.group))H2.set(L.group,[]);H2.get(L.group).push({position:L.p,tint:L.c,surface:L.k,...L.group===V?{across:L.a}:{}})}for(let[L,w]of H2)n.push(L===V?C3(L,O2,w,{position:3,tint:3,surface:1,across:3}):C3(L,B2,w,{position:3,tint:3,surface:1}));V.traverse((L)=>{if(L.isMesh)L.onBeforeRender=y1});for(let L of n)L.setWide(Z1);for(let L of[Z,V])L.traverse((w)=>{if(w.isMesh)w.renderOrder=w3});G.clear(),Y()}return x}import*as _3 from"three";function v5($,J,Y,U,D,X,B){let K=window.CAMPUS,H=[],M=new _3.Vector3,A=null;function Z(_){if(!B||_.button>0)return;A={id:_.currentTarget.dataset.id,x:_.clientX,y:_.clientY,pointer:_.pointerId},B.dispatchEvent(new PointerEvent("pointerdown",_)),_.preventDefault()}addEventListener("pointerup",(_)=>{if(!A||_.pointerId!==A.pointer)return;let{id:c,x:o,y:f}=A;if(A=null,c&&Math.hypot(_.clientX-o,_.clientY-f)<6)setTimeout(()=>D(c))},!0),addEventListener("pointercancel",()=>{A=null});let V=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function W(_){let c=J.get(_.id);if(c){let f=_.campus==="thu"&&_.point;return new _3.Vector3(f?f[0]:c.origin[0],c.bounds[4]+1.3,f?f[1]:c.origin[2])}let o=_.point;if(!o){let f=(_.x-K.screenOrigin[0])/2.1213203436,i=(_.y-K.screenOrigin[1])/1.0606601718;o=[(f+i)/2,(i-f)/2]}return new _3.Vector3(o[0],U.height(...o)+0.5,o[1])}let G={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},R=Object.fromEntries(Object.entries(G).filter(([,_])=>_)),F=new Map;for(let _ of $.values()){let c=W(_);if(!Number.isFinite(c.x)||!Number.isFinite(c.z))continue;let o=V.indexOf(_.district);F.set(_.id,{id:_.id,name:_.name,short:R[_.id],district:_.district,pt:c,rank:Y.has(_.id)||_.major?-1:o<0?6:o,known:!["未命名","待核","未核名","地图单体"].some((f)=>_.name.includes(f)),source:_.source,title:[_.name,..._.aliases||[]].join(" · ")})}let S=new Map,P=new Map,I=(_,c)=>Math.floor(_/30)+","+Math.floor(c/30);for(let _ of F.values()){let c=I(_.pt.x,_.pt.z);if(!P.has(c))P.set(c,[]);P.get(c).push(_)}for(let _ of F.values()){let c=Math.floor(_.pt.x/30),o=Math.floor(_.pt.z/30);for(let f=-1;f<=1;f++)for(let i=-1;i<=1;i++)for(let d of P.get(c+f+","+(o+i))||[]){if(d===_||_.name.length<2||d.name.length<2||!(_.name.includes(d.name)||d.name.includes(_.name)))continue;if((_.pt.x-d.pt.x)**2+(_.pt.z-d.pt.z)**2>900)continue;if(!S.has(_.id))S.set(_.id,[]);S.get(_.id).push(d.id)}}let j=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],q=[...F.values()].sort((_,c)=>_.rank-c.rank),z=j.map(([_,c])=>F.has(_)?{...F.get(_),name:c||F.get(_).name,priority:!0}:null).filter(Boolean),O=new Set(z.map((_)=>_.id)),m=q.filter((_)=>$.get(_.id)?.major&&!O.has(_.id)),g=420,n={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},Z1=[...F.values()].filter((_)=>_.known&&((_.id in G)||(_.district in n))&&!O.has(_.id)&&_.name.length>=2&&_.name.length<=12).map((_)=>({..._,weight:_.id in G?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(_.name)?0.8:n[_.district]})),b=U.info.labels.map(([_,c,o])=>({pt:new _3.Vector3(_,o-U.info.datum+0.12,c),n:o,name:o+" m"})),x=U.info.laser.map(([_,c,o,f,i,d,B1])=>({pt:new _3.Vector3(_,U.height(_,c)+0.3,c),name:o.toFixed(2)+" m · "+f,title:i+" · "+d+" · "+B1}));function l(_,c,o,f,i){let{clientWidth:d,clientHeight:B1}=c,q1=i.density==="major",v1=[],f1=new Set,K2=new Set,B2=0,O2=d<600,y1=d<600?12:28,I1=d<600?42:55;function u(V1,l1,i1=!1){if(!V1)return;if(M.copy(V1.pt),i.flat&&l1==="name")M.y=U.height(M.x,M.z)+0.5;if(M.project(_),M.z<-1||M.z>1||Math.abs(M.x)>1||M.y<-1||!i1&&M.y>1)return;let $2=l1==="minor";if($2)l1="name";let M2=$2?O2?10:12:l1==="name"?O2?10.5:13:l1==="zone"?12:6.5,$1=l1==="name"?i1?18:6:16,Q1=(M.x+1)*d/2,F1=i1?Math.max(40,(1-M.y)*B1/2):(1-M.y)*B1/2,u1=(V1.name.length*M2+$1)/2;if(Q1<u1||Q1>d-u1||F1<23||F1>B1-8)return;if(!i1&&q1&&l1==="name"&&(F1<Math.min(80,B1*0.16)||F1>B1-Math.min(95,B1*0.12)))return;let J2=$2?6:q1?y1:4,Q2=$2?26:q1?I1:25;if(!i1&&(f1.has(V1.name)||S.get(V1.id)?.some((H1)=>K2.has(H1))||v1.some(([H1,e,D1])=>Math.abs(H1-Q1)<D1+u1+J2&&Math.abs(e-F1)<Q2)))return;let e1=H[B2];if(!e1)e1=document.createElement("button"),e1.type="button",e1.onpointerdown=Z,e1.onclick=(H1)=>{if((!B||H1.detail===0)&&e1.dataset.id)D(e1.dataset.id)},H.push(e1),X.append(e1);if(B2++,e1.hidden)e1.hidden=!1;let N=l1==="name"?"marker"+(V1.id===f?" selected":$2?" minor":""):"height-label "+l1;if(e1.className!==N)e1.className=N;if(e1.textContent!==V1.name)e1.textContent=V1.name;let E=V1.title||V1.name,h=V1.id||"",W1=l1==="name"?0:-1;if(e1.title!==E)e1.title=E;if(e1.dataset.id!==h)e1.dataset.id=h;if(e1.tabIndex!==W1)e1.tabIndex=W1;if(e1.style.translate=Math.round(Q1)+"px "+Math.round(F1)+"px",v1.push([Q1,F1,u1]),l1==="name"){if(f1.add(V1.name),V1.id)K2.add(V1.id)}}let w1=i.density!=="none";if(w1&&i.zones)for(let V1 of i.zones)u(V1,"zone");if(w1){let V1=F.get(f),l1=i.focusPin?.id===f?i.focusPin.pt:null,i1=V1&&i.top?.(f);u(V1&&l1?{...V1,pt:l1}:V1&&i1>V1.pt.y-1.3?{...V1,pt:V1.pt.clone().setY(i1+1.3)}:V1,"name",!0)}if(i.laser)for(let V1 of x)u(V1,"laser");if(i.contours){for(let V1 of b)if(V1.n%i.interval===0)u(V1,"contour")}let b1=J.get(f)?.bounds||$.get(f)?.bounds,x1=b1?(V1)=>V1.x>b1[0]-4&&V1.x<b1[3]+4&&V1.z>b1[2]-4&&V1.z<b1[5]+4:()=>!1,X2=q;if(i.density==="major"){for(let V1 of m)M.copy(V1.pt).project(_),V1.distance=M.x**2+M.y**2;X2=[...z,...m.sort((V1,l1)=>V1.distance-l1.distance)]}let Y2=Math.max(4,Math.min(10,Math.round(d*B1/60000)+1));if(w1)for(let V1 of X2){if(i.density==="major"&&f1.size>=Y2)break;if(!V1.known||V1.id===f||x1(V1.pt)||!V1.priority&&(o>680&&V1.rank>4||o>350&&V1.rank>7))continue;u(V1,"name")}if(w1&&i.density==="major"&&o<g){let V1=o*1.3,l1=i.center?.x??0,i1=i.center?.z??0,$2=[];for(let Q1 of Z1){if(o>260&&Q1.weight>0.3||Math.abs(Q1.pt.x-l1)>V1||Math.abs(Q1.pt.z-i1)>V1||K2.has(Q1.id)||Q1.id===f||x1(Q1.pt))continue;if(M.copy(Q1.pt).project(_),Math.abs(M.x)>0.92||Math.abs(M.y)>0.92)continue;$2.push([Q1.weight+Math.hypot(M.x,M.y*0.8),Q1])}$2.sort((Q1,F1)=>Q1[0]-F1[0]);let M2=d<600?5:9,$1=0;for(let[,Q1]of $2){if($1>=M2)break;let F1=B2;if(u(Q1.short?{...Q1,name:Q1.short}:Q1,"minor"),B2>F1)$1++}}for(let V1=B2;V1<H.length;V1++)if(!H[V1].hidden)H[V1].hidden=!0}return{render:l,anchor:W}}import{Controls as e7,MOUSE as O3,Quaternion as x5,Spherical as b5,TOUCH as A3,Vector2 as m8,Vector3 as s8,Plane as $6,Ray as J6,MathUtils as Z6}from"three";var f5={type:"change"},H0={type:"start"},u5={type:"end"},f3=new J6,y5=new $6,X6=Math.cos(70*Z6.DEG2RAD),B8=new s8,z8=2*Math.PI,s2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},B0=0.000001;class V0 extends e7{constructor($,J=null){super($,J);if(this.state=s2.NONE,this.enabled=!0,this.target=new s8,this.cursor=new s8,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:O3.ROTATE,MIDDLE:O3.DOLLY,RIGHT:O3.PAN},this.touches={ONE:A3.ROTATE,TWO:A3.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new s8,this._lastQuaternion=new x5,this._lastTargetPosition=new s8,this._quat=new x5().setFromUnitVectors($.up,new s8(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new b5,this._sphericalDelta=new b5,this._scale=1,this._panOffset=new s8,this._rotateStart=new m8,this._rotateEnd=new m8,this._rotateDelta=new m8,this._panStart=new m8,this._panEnd=new m8,this._panDelta=new m8,this._dollyStart=new m8,this._dollyEnd=new m8,this._dollyDelta=new m8,this._dollyDirection=new s8,this._mouse=new m8,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Q6.bind(this),this._onPointerDown=Y6.bind(this),this._onPointerUp=K6.bind(this),this._onContextMenu=U6.bind(this),this._onMouseWheel=V6.bind(this),this._onKeyDown=W6.bind(this),this._onTouchStart=N6.bind(this),this._onTouchMove=M6.bind(this),this._onMouseDown=B6.bind(this),this._onMouseMove=H6.bind(this),this._interceptControlDown=G6.bind(this),this._interceptControlUp=D6.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(f5),this.update(),this.state=s2.NONE}update($=null){let J=this.object.position;if(B8.copy(J).sub(this.target),B8.applyQuaternion(this._quat),this._spherical.setFromVector3(B8),this.autoRotate&&this.state===s2.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let Y=this.minAzimuthAngle,U=this.maxAzimuthAngle;if(isFinite(Y)&&isFinite(U)){if(Y<-Math.PI)Y+=z8;else if(Y>Math.PI)Y-=z8;if(U<-Math.PI)U+=z8;else if(U>Math.PI)U-=z8;if(Y<=U)this._spherical.theta=Math.max(Y,Math.min(U,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(Y+U)/2?Math.max(Y,this._spherical.theta):Math.min(U,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let D=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let X=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),D=X!=this._spherical.radius}if(B8.setFromSpherical(this._spherical),B8.applyQuaternion(this._quatInverse),J.copy(this.target).add(B8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let X=null;if(this.object.isPerspectiveCamera){let B=B8.length();X=this._clampDistance(B*this._scale);let K=B-X;this.object.position.addScaledVector(this._dollyDirection,K),this.object.updateMatrixWorld(),D=!!K}else if(this.object.isOrthographicCamera){let B=new s8(this._mouse.x,this._mouse.y,0);B.unproject(this.object);let K=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),D=K!==this.object.zoom;let H=new s8(this._mouse.x,this._mouse.y,0);H.unproject(this.object),this.object.position.sub(H).add(B),this.object.updateMatrixWorld(),X=B8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(X!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(X).add(this.object.position);else if(f3.origin.copy(this.object.position),f3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(f3.direction))<X6)this.object.lookAt(this.target);else y5.setFromNormalAndCoplanarPoint(this.object.up,this.target),f3.intersectPlane(y5,this.target)}else if(this.object.isOrthographicCamera){let X=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),X!==this.object.zoom)this.object.updateProjectionMatrix(),D=!0}if(this._scale=1,this._performCursorZoom=!1,D||this._lastPosition.distanceToSquared(this.object.position)>B0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>B0||this._lastTargetPosition.distanceToSquared(this.target)>B0)return this.dispatchEvent(f5),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return z8/60*this.autoRotateSpeed*$;else return z8/60/60*this.autoRotateSpeed}_getZoomScale($){let J=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*J)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,J){B8.setFromMatrixColumn(J,0),B8.multiplyScalar(-$),this._panOffset.add(B8)}_panUp($,J){if(this.screenSpacePanning===!0)B8.setFromMatrixColumn(J,1);else B8.setFromMatrixColumn(J,0),B8.crossVectors(this.object.up,B8);B8.multiplyScalar($),this._panOffset.add(B8)}_pan($,J){let Y=this.domElement;if(this.object.isPerspectiveCamera){let U=this.object.position;B8.copy(U).sub(this.target);let D=B8.length();D*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*D/Y.clientHeight,this.object.matrix),this._panUp(2*J*D/Y.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/Y.clientWidth,this.object.matrix),this._panUp(J*(this.object.top-this.object.bottom)/this.object.zoom/Y.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,J){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let Y=this.domElement.getBoundingClientRect(),U=$-Y.left,D=J-Y.top,X=Y.width,B=Y.height;this._mouse.x=U/X*2-1,this._mouse.y=-(D/B)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(z8*this._rotateDelta.x/J.clientHeight),this._rotateUp(z8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let J=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);J=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);J=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);J=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);J=!0;break}if(J)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),Y=0.5*($.pageX+J.x),U=0.5*($.pageY+J.y);this._rotateStart.set(Y,U)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),Y=0.5*($.pageX+J.x),U=0.5*($.pageY+J.y);this._panStart.set(Y,U)}}_handleTouchStartDolly($){let J=this._getSecondPointerPosition($),Y=$.pageX-J.x,U=$.pageY-J.y,D=Math.sqrt(Y*Y+U*U);this._dollyStart.set(0,D)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let Y=this._getSecondPointerPosition($),U=0.5*($.pageX+Y.x),D=0.5*($.pageY+Y.y);this._rotateEnd.set(U,D)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(z8*this._rotateDelta.x/J.clientHeight),this._rotateUp(z8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),Y=0.5*($.pageX+J.x),U=0.5*($.pageY+J.y);this._panEnd.set(Y,U)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let J=this._getSecondPointerPosition($),Y=$.pageX-J.x,U=$.pageY-J.y,D=Math.sqrt(Y*Y+U*U);this._dollyEnd.set(0,D),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let X=($.pageX+J.x)*0.5,B=($.pageY+J.y)*0.5;this._updateZoomParameters(X,B)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId){this._pointers.splice(J,1);return}}_isTrackingPointer($){for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId)return!0;return!1}_trackPointer($){let J=this._pointerPositions[$.pointerId];if(J===void 0)J=new m8,this._pointerPositions[$.pointerId]=J;J.set($.pageX,$.pageY)}_getSecondPointerPosition($){let J=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[J]}_customWheelEvent($){let J=$.deltaMode,Y={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(J){case 1:Y.deltaY*=16;break;case 2:Y.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)Y.deltaY*=10;return Y}}function Y6($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function Q6($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function K6($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(u5),this.state=s2.NONE;break;case 1:let J=this._pointers[0],Y=this._pointerPositions[J];this._onTouchStart({pointerId:J,pageX:Y.x,pageY:Y.y});break}}function B6($){let J;switch($.button){case 0:J=this.mouseButtons.LEFT;break;case 1:J=this.mouseButtons.MIDDLE;break;case 2:J=this.mouseButtons.RIGHT;break;default:J=-1}switch(J){case O3.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=s2.DOLLY;break;case O3.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=s2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=s2.ROTATE}break;case O3.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=s2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=s2.PAN}break;default:this.state=s2.NONE}if(this.state!==s2.NONE)this.dispatchEvent(H0)}function H6($){switch(this.state){case s2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case s2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case s2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function V6($){if(this.enabled===!1||this.enableZoom===!1||this.state!==s2.NONE)return;$.preventDefault(),this.dispatchEvent(H0),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(u5)}function W6($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function N6($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case A3.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=s2.TOUCH_ROTATE;break;case A3.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=s2.TOUCH_PAN;break;default:this.state=s2.NONE}break;case 2:switch(this.touches.TWO){case A3.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=s2.TOUCH_DOLLY_PAN;break;case A3.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=s2.TOUCH_DOLLY_ROTATE;break;default:this.state=s2.NONE}break;default:this.state=s2.NONE}if(this.state!==s2.NONE)this.dispatchEvent(H0)}function M6($){switch(this._trackPointer($),this.state){case s2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case s2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case s2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case s2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=s2.NONE}}function U6($){if(this.enabled===!1)return;$.preventDefault()}function G6($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function D6($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as E1 from"three";import*as I8 from"three";function h5($,J,Y,U,D){let X=!1,B=null,K=0,H=new I8.Box3;for(let M of J.models)if(M.signs)H.expandByPoint(new I8.Vector3(...M.bounds.slice(0,3))),H.expandByPoint(new I8.Vector3(...M.bounds.slice(3)));return function(A){let Z=J.signTexture;if(!Z||B||X||Date.now()<K||!A.intersectsBox(H))return;X=!0,K8(Y+Z.file+"?v="+J.geometryRevision,{priority:"low"}).then((V)=>{V.anisotropy=8;let W=[],G=[],R=[];for(let P of J.models){let I=P.signs;if(!I)continue;for(let j=0;j<I.length;j+=5){for(let q=0;q<3;q++)W.push(P.origin[q]+I[j+q]/64);G.push(I[j+3]/(16*Z.size[0]),I[j+4]/(16*Z.size[1]))}}for(let P=0;P<W.length/9;P++){let I=(d)=>W.slice(P*9+d*3,P*9+d*3+3),j=(d)=>G.slice(P*6+d*2,P*6+d*2+2),[q,z,O]=[I(0),I(1),I(2)],[m,g,n]=[j(0),j(1),j(2)],Z1=[0,1,2].map((d)=>z[d]-q[d]),b=[0,1,2].map((d)=>O[d]-q[d]),x=[g[0]-m[0],g[1]-m[1]],l=[n[0]-m[0],n[1]-m[1]],_=x[0]*l[1]-x[1]*l[0]||0.000000000001,c=[0,1,2].map((d)=>(Z1[d]*l[1]-b[d]*x[1])/_),o=[0,1,2].map((d)=>(b[d]*x[0]-Z1[d]*l[0])/_),f=[-(c[1]*o[2]-c[2]*o[1]),-(c[2]*o[0]-c[0]*o[2]),-(c[0]*o[1]-c[1]*o[0])],i=Math.hypot(...f)||1;for(let d=0;d<3;d++)R.push(f[0]/i,f[1]/i,f[2]/i)}let F=new I8.BufferGeometry;F.setAttribute("position",new I8.Float32BufferAttribute(W,3)),F.setAttribute("uv",new I8.Float32BufferAttribute(G,2)),F.setAttribute("facing",new I8.Float32BufferAttribute(R,3));let S=new I8.ShaderMaterial({uniforms:{...U,lettering:{value:V}},side:I8.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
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
        `});B=new I8.Mesh(F,S),i8(B,()=>{$.add(B),D()})},()=>{X=!1,K=Date.now()+5000})}}function p5($,J,Y,U,D){let X=null,B=null,K=null,H,M=[],A=new Map;function Z(G){for(let R of G)U(R)}function V(){clearTimeout(H),K?.terminate(),K=null,Z(M),M=[]}function W(G){if(G!==null&&Date.now()<(A.get(G)||0))G=null;if(G===B)return;if(V(),B=G,X)Z(X.meshes),X=null;if(G===null)return;H=setTimeout(()=>{let R=$[G],F=R.parts,S=0;K=new Worker("orbit-worker.js");let P=()=>{A.set(G,Date.now()+30000),V(),B=null,D()};function I(){let[j,q]=F[S];K.postMessage({key:G,url:"art/3d/parts/"+R.file+"-"+j+".bin.gz"+J,roofs:!0,groups:[[{index:G,origin:R.origin,offset:0,count:q,retint:R.retint}]]})}K.onerror=P,K.onmessage=({data:j})=>{if(j.error){P();return}if(j.batch){let q=Y(j.batch);q.visible=!1,M.push(q)}if(j.done&&++S===F.length){X={index:G,meshes:M},M=[],K.terminate(),K=null;for(let q of X.meshes)q.visible=!0;D()}else if(j.done)I()},I()},180)}return{update:W,showing:(G)=>X?.index===G,requested:()=>B,meshes:()=>X?.meshes||[]}}import*as y8 from"three";var m5={},W0=6,c5=14;function y3(){return 0}function N0($){let J=(Y)=>{let U=y3(Y)>0;if(U==="FACADES"in $.defines)return;if(U)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};J(X8.tier),N8(J)}function I6($,J){let Y=m5[J.includes("tsinghua")?"thu":"pku"]||{},U=new Float32Array($.length*W0*4);for(let[X,B]of $.entries()){let K=Y[B.id];if(!K)continue;let H=X*W0*4,M=K.ent||[],A=M[0]||[0,0,-1,0],Z=M[1]||[0,0,-1,0];U.set([B.bounds[1],K.fh,K.g,K.st],H),U.set([K.wall[0]/255,K.wall[1]/255,K.wall[2]/255,K.sty+16*(K.flat||0)],H+4),U.set([K.w[0],K.w[1],K.w[2],K.w[3]],H+8),U.set([K.frame[0]/255,K.frame[1]/255,K.frame[2]/255,K.px],H+12),U.set([K.pz,A[0],A[1],A[2]*8+A[3]],H+16);let V=K.base?(K.base[0]>>3<<10|K.base[1]>>3<<5|K.base[2]>>3)*4+(K.bs||1):0;U.set([Z[0],Z[1],Z[2]*8+Z[3],V],H+20)}let D=new y8.DataTexture(U,W0,$.length,y8.RGBAFormat,y8.FloatType);return D.needsUpdate=!0,D}function d5($,J){let Y={facadeTex:{value:I6($,J)},facadeLevel:{value:y3(X8.tier)}};return N8((U)=>{Y.facadeLevel.value=y3(U)}),Y}var l5=`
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
}`;function n5($,J,Y){let D=(m5[Y.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!D||!D.ent||y3(X8.tier)===0)return null;let X=[],B=[],K=[0.8,0.79,0.76],H=[0.7,0.69,0.66];function M(Z,V,W,G,R,F,S){let P=[[Z,V,W],[G,V,W],[G,R,W],[Z,R,W],[Z,V,F],[G,V,F],[G,R,F],[Z,R,F]],I=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[j,q,z,O]of I)for(let m of[j,q,z,j,z,O])X.push(...P[m]),B.push(S[0]*255,S[1]*255,S[2]*255,c5)}for(let[Z,V,W,G]of D.ent){let O=function(m,g,n,Z1,b,x,l){let _=[Z+S*m+R*n,Z+S*g+R*n,Z+S*g+R*Z1,Z+S*m+R*Z1],c=[V+P*m+F*n,V+P*g+F*n,V+P*g+F*Z1,V+P*m+F*Z1];M(Math.min(..._),b,Math.min(...c),Math.max(..._),x,Math.max(...c),l)},R=W===0?1:W===1?-1:0,F=W===3?1:W===4?-1:0,S=F,P=-R,I=$.bounds[1],j=G/2+0.7,q=G>3?2.2:1.6,z=Math.min(D.g-0.25,3.05);if(O(-j,j,-0.4,q,I+z-0.22,I+z,K),G>3)O(-j+0.15,-j+0.4,q-0.35,q-0.1,I,I+z-0.22,H),O(j-0.4,j-0.15,q-0.35,q-0.1,I,I+z-0.22,H);for(let m=0;m<3;m++)O(-j+0.2-m*0.12,j-0.2+m*0.12,-0.3,0.5+(m+1)*0.32,I-0.02,I+0.38-m*0.12,H)}let A=new y8.BufferGeometry;return A.setAttribute("position",new y8.BufferAttribute(new Float32Array(X),3)),A.setAttribute("tint",new y8.BufferAttribute(new Uint8Array(B),4,!0)),A.setAttribute("owner",new y8.BufferAttribute(new Uint16Array(X.length/3).fill(J),1)),A.computeBoundingSphere(),A.computeBoundingBox(),A}import*as u8 from"three";function i5($,J){let Y=1/0,U=1/0,D=1/0,X=-1/0,B=-1/0,K=-1/0;for(let H=0;H<J.length;H+=3){let M=J[H],A=J[H+1],Z=J[H+2];if(M<Y)Y=M;if(M>X)X=M;if(A<U)U=A;if(A>B)B=A;if(Z<D)D=Z;if(Z>K)K=Z}if(!(Y<=X)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new u8.Box3(new u8.Vector3(Y,U,D),new u8.Vector3(X,B,K)),$.boundingSphere=new u8.Sphere(new u8.Vector3((Y+X)/2,(U+B)/2,(D+K)/2),Math.hypot(X-Y,B-U,K-D)/2)}function s5($){let J=1/0,Y=1/0,U=1/0,D=-1/0,X=-1/0,B=-1/0;for(let K=0;K<$.length;K+=3){let H=$[K],M=$[K+1],A=$[K+2];if(H<J)J=H;if(H>D)D=H;if(M<Y)Y=M;if(M>X)X=M;if(A<U)U=A;if(A>B)B=A}return J<=D?new u8.Box3(new u8.Vector3(J,Y,U),new u8.Vector3(D,X,B)):new u8.Box3}import*as a1 from"three";var _6=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],A6=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],O6=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],E6=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class M0 extends Error{}var R3=null;function F6(){if(R3)return R3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};R3=class{constructor(Y){this.real=Y,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let J=R3.prototype;for(let Y of O6)if(Y in $)J[Y]=function(...U){this.ops.push(1,Y,U)};for(let Y of _6)if(Y in $)J[Y]=function(...U){if(this.ops.push(1,Y,U),this.mirror[Y](...U),Y==="save")this.stack.push({...this.state});else if(Y==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let Y of A6)if(Y in $)J[Y]=function(...U){return this.real[Y](...U)};for(let Y of E6)if(Y in $)Object.defineProperty(J,Y,{get(){return Y in this.state?this.state[Y]:this.real[Y]},set(U){this.state[Y]=U,this.ops.push(0,Y,U)}});for(let Y of Object.getOwnPropertyNames($))if(!(Y in J)&&typeof Object.getOwnPropertyDescriptor($,Y).value==="function")J[Y]=()=>{throw new M0(Y)};return R3}var u3=null;function r5($,J,Y){let U=F6();if(!u3){let X=document.createElement("canvas");X.width=X.height=1,u3=X.getContext("2d")}u3.setTransform($.getTransform());let D=new U($);D.mirror=u3;try{J(D,...Y)}catch(X){if(X instanceof M0)return null;throw X}return D.ops}function a5($,J,Y,U){let D=Y;while(D<J.length){let X=Math.min(J.length,D+1536);for(;D<X;D+=3)if(J[D]===0)$[J[D+1]]=J[D+2];else $[J[D+1]](...J[D+2]);if(performance.now()>=U)break}return D}function t5($,J,Y){$.updateMatrixWorld(!0);let U=new Map;$.traverse((X)=>{if(X.isMesh&&X.geometry?.attributes.position)U.set(X.geometry,(U.get(X.geometry)||0)+1)});let D=0;return $.traverse((X)=>{if(!X.isMesh||X.isInstancedMesh||!X.geometry?.attributes.position)return;let B=X.matrixWorld.elements,K=X.geometry.attributes.position;if(Math.abs(B[1])>0.000001||Math.abs(B[9])>0.000001||Math.abs(B[4])>0.000001||Math.abs(B[6])>0.000001||!(B[5]>0))return;let H=K,M=!1;for(let A=0;A<K.count;A++){let Z=K.getX(A),V=K.getY(A),W=K.getZ(A),G=B[1]*Z+B[5]*V+B[9]*W+B[13];if(G>Y+0.12)continue;let R=B[0]*Z+B[4]*V+B[8]*W+B[12],F=B[2]*Z+B[6]*V+B[10]*W+B[14],S=J(R,F);if(!(G-S>0.1))continue;if(!M){if(U.get(X.geometry)>1)X.geometry=X.geometry.clone(),U.set(X.geometry,1);H=X.geometry.attributes.position,M=!0}H.setY(A,V+(S-0.05-G)/B[5]),D++}if(M)H.needsUpdate=!0,X.geometry.computeBoundingBox(),X.geometry.computeBoundingSphere()}),D}var t8=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62,phone:{extent:50,low:0.3}},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-xkxmn6vg.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-yqvtsezy.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:0.04,phone:{extent:124}},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-n3nmqw6z.js")},{id:"pku-wusi",view:{azimuth:40,tilt:30,extent:135,look:[264.4,632.3],phone:{azimuth:0,tilt:40,extent:215,low:0,look:[262,630]}},campus:"pku",replaces:[],place:"relation/20442151",at:[264.4,632.3],radius:60},{id:"pku-weiming-lake",view:{azimuth:-111,tilt:28,extent:220},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0,extent:36,low:0.32,phone:{extent:36,low:0.08}},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-96fvzf35.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-2v3wesbz.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:118,tilt:21,extent:44,low:0.18,look:[454.3,136],phone:{azimuth:118,extent:38,low:0.35,look:[454.3,127]}},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-aywcmeym.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-vgafjnt2.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-wmbs6ta9.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-e7bdcc5w.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-dps41tf0.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-3228yvqz.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-8tx77br9.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-2tf5t2zg.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-f8k38kna.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-p79pgmmw.js")},{id:"pku-sanjiaodi",view:{azimuth:-30,extent:32,phone:{extent:36,low:0.32}},campus:"pku",replaces:[],place:"way/1100981978",at:[30.2,444.6],radius:16,load:()=>import("./sanjiaodi-cd735cts.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-f46ce4aj.js")},{id:"pku-jingyuan-lawn",view:{azimuth:40,tilt:34,extent:135,phone:{azimuth:70,tilt:36,extent:150,low:0,look:[-200,180]}},campus:"pku",replaces:[],place:"way/226703004",at:[-163.6,176],radius:60},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-100,tilt:14,low:0.05,phone:{azimuth:-90,tilt:20,extent:80,low:0.3,roof:0},extent:46,front:[228,178],wall:22.5,roof:0.25},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-85kats1s.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-t5ctf9ja.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-5x0qfngt.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-fywehm4j.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-sb1x2ad7.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-ksraay78.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-ksraay78.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-ksraay78.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-ksraay78.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-s2q8jmeq.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-s2q8jmeq.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-e3w4g6j6.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-nvp0bfqc.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-maa2czcg.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-6nnaqx0z.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-tpdazgf7.js")},{id:"pku-nongyuan",view:{azimuth:135,tilt:16,extent:30,low:0.3,front:[212,457],phone:{tilt:22,extent:75,low:0.35}},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-77by9mq8.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-bwk546ed.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-507b9f2z.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-31tf2xsz.js")},{id:"pku-dorms28",view:{azimuth:90,tilt:16,extent:50,low:0.3,phone:{azimuth:65,tilt:24,extent:66,low:0.28,look:[19.7,542.4]}},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-9gsg9m6k.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-42f7y8za.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-3da0r9g5.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-5hpz7d2e.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-7jav9ykh.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-3ceqj1wc.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-3ceqj1wc.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-3ceqj1wc.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-canteen",view:{azimuth:90,tilt:18,extent:30,low:0.3,front:[29.2,310.5],phone:{tilt:24,extent:80,low:0.35}},campus:"pku",replaces:[],at:[11.6,307.2],radius:24,clip:{model:"way/446944417",boxes:[[26.7,0,304.8,31,9,317]]},load:()=>import("./yannan-canteen-sxrgne9m.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-fc9ez2rg.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-fc9ez2rg.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-fc9ez2rg.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-fc9ez2rg.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-guanghua",view:{azimuth:50,tilt:28,extent:45,low:0.3,front:[281.5,-306.3],look:[288,-311],phone:{extent:100,low:0.1,look:[276,-314]}},campus:"pku",replaces:["way/240825567"],at:[300,-300],radius:60,load:()=>import("./guanghua-f8s1rktw.js")},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-t6j4z6r8.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0,look:[1218.5,-866.3],extent:24,low:0,phone:{look:[1218.5,-866.3]}},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-tg7m16ee.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-tdtr9jn3.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997],phone:{extent:140,low:0.32}},campus:"thu",replaces:["way/83805067","way/1337329588"],load:()=>import("./xuetang-540w3pze.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-bc6pbftk.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-xqfha6jf.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-v91zzg13.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90,phone:{extent:60,low:0.2}},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-hdmjsbyg.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-0tr75qeg.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-chh4h4d8.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-797jhp9p.js")},{id:"thu-old-library",view:{azimuth:-35,tilt:14,extent:60,low:0.3,front:[1280,-1274],phone:{tilt:20,extent:80,low:0.25}},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-6z3j7nb9.js")},{id:"thu-new-xuetang",view:{azimuth:-90,tilt:14,extent:64,low:0.35,front:[1613.5,-926],wall:17,roof:0.3,near:45,phone:{azimuth:-65,tilt:26,extent:160,low:0.12,roof:0}},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-h1krzmv8.js")},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-x4ydn30k.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-yr35ykfs.js")},{id:"thu-zijing",view:{azimuth:20,phone:{azimuth:15,tilt:28,extent:140,low:0.35,look:[1515.6,-1935.8]}},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-btjkf6xp.js")},{id:"thu-guanchou",view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:0.25,phone:{azimuth:45,extent:58,low:0.2}},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-mdqp21gn.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-e221nnrj.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-17ezxexh.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-rmmnvb3d.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-nd9cjrdq.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-zfsw53dp.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-nwwad7n7.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-jt2xtkw7.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-qa8jx2fz.js")},{id:"thu-qingfenyuan",view:{azimuth:-90,tilt:25,extent:36,low:0.08,front:[1518.6,-1410],wall:15.4,roof:0.25,phone:{extent:85,low:0.25,roof:0}},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-e4rwmgnx.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-bnzceayh.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-bnzceayh.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-bnzceayh.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:-40,tilt:22,extent:75,low:0.3,front:[1650.8,-1015.4],phone:{tilt:26,extent:120,low:0.35}},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-9hebftbs.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-zva0peht.js")},{id:"thu-zijing-field",view:{azimuth:15,tilt:28,extent:150,look:[1640,-1880],phone:{tilt:26,extent:150,low:0.3,look:[1640,-1940]}},campus:"thu",replaces:[],place:"way/32954864",at:[1651.4,-1851.1],radius:60},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-495m9s22.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-4s4yx262.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-68t230nr.js")},{id:"thu-lingling-pavilion",view:{azimuth:0},campus:"thu",replaces:["way/1070554929"],load:()=>import("./lingling-pavilion-r3javsb5.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-ptweedbd.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-ptweedbd.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-cqma8dta.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-2gasf9kj.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-jm6yshgq.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-9j463ca6.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-cmn7jnmb.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:0.36,phone:{extent:60,low:0.3}},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-mmqtfy1b.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-xe4pvjkr.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-5n12dkwm.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-q1m25q42.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-73djea4c.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-fepdq399.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-mbacz5dr.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-h07dv7aw.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-d6qd5cmf.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-rcndt88z.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-0wsa9pb9.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-tn12kz63.js")}],U0=[8000,20000,40000],$7=[[453.4,134.8,7]];function D0($){let J=t8.find((Y)=>Y.view&&(Y.replaces.includes($)||Y.place===$||Y.clip?.model===$));return J?{tilt:25,...J.view}:null}function e5($={}){let J={...C1,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new a1.Vector3(...Z7($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},landmarkFade:$.fade||{value:new a1.Vector2(0,1)},flood:{value:new a1.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)},groundLevel:{value:$.ground??-1e4},planSide:{value:$.planSide??0},fineTo:{value:new a1.Vector4(...$.fine?.to||[1,1,1],$.fine?.width||0.1)}},Y={};if($.fine)Y.FINE=1;if($.flat)Y.FLAT=1;if($.batch)Y.BATCH=1;if($.vine)Y.VINE=1;if($.lawn)Y.LAWN=1;if($.roofTiles)Y.ROOF_TILES=1;return new a1.ShaderMaterial({uniforms:J,vertexColors:!0,side:$.side??a1.FrontSide,defines:Y,vertexShader:`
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
      }`})}var G0=new WeakMap;function J7($){if(G0.has($))return G0.get($);let J=$.image,Y=Math.max(8,Math.min(256,J?.width||0,J?.height||0)),U=()=>[1,1,1,1];try{let D=document.createElement("canvas");D.width=D.height=Y;let X=D.getContext("2d",{willReadFrequently:!0});X.drawImage(J,0,0,Y,Y);let B=X.getImageData(0,0,Y,Y).data,K=new Float64Array((Y+1)*(Y+1)*4);for(let A=0;A<Y;A++)for(let Z=0;Z<Y;Z++)for(let V=0;V<4;V++){let W=((A+1)*(Y+1)+Z+1)*4+V;K[W]=B[(A*Y+Z)*4+V]/255+K[W-4]+K[W-(Y+1)*4]-K[W-(Y+1)*4-4]}let H=(A,Z,V,W,G)=>{let R=(V-A)*(W-Z);for(let F=0;F<4;F++)G[F]+=K[(W*(Y+1)+V)*4+F]-K[(Z*(Y+1)+V)*4+F]-K[(W*(Y+1)+A)*4+F]+K[(Z*(Y+1)+A)*4+F];return R},M=(A,Z)=>{if(Z-A>=1)return[[0,Y]];let V=A-Math.floor(A),W=V+(Z-A),G=Math.floor(V*Y),R=Math.max(G+1,Math.ceil(W*Y));return R<=Y?[[G,R]]:[[G,Y],[0,R-Y]]};U=(A,Z,V,W)=>{let G=[0,0,0,0],R=0;if($.flipY){let F=1-W;W=1-Z,Z=F}for(let[F,S]of M(A,V))for(let[P,I]of M(Z,W))R+=H(F,P,S,I,G);return G.map((F)=>F/Math.max(1,R))}}catch{}return G0.set($,U),U}function P6($,J){let Y=[],U=[],D=[],X=[];$.updateMatrixWorld(!0);let B=new a1.Vector3;return $.traverse((K)=>{if(!K.isMesh)return;let H=K.geometry.index?K.geometry.toNonIndexed():K.geometry,M=K.material.uniforms||{},A=H.attributes.position,Z=H.attributes.color,V=H.attributes.uv,W=M.hasMap?.value>0.5?M.map.value:null,G=W?J7(W):null,R=M.tintColor?.value||{x:1,y:1,z:1},F=M.glow?.value||0,S=M.flood?.value;for(let P=0;P+2<A.count;P+=3){let I=[1,1,1,1];if(G&&V){let j=[V.getX(P),V.getX(P+1),V.getX(P+2)],q=[V.getY(P),V.getY(P+1),V.getY(P+2)];I=G(Math.min(...j),Math.min(...q),Math.max(...j)+0.0001,Math.max(...q)+0.0001)}for(let j=P;j<P+3;j++){B.fromBufferAttribute(A,j).applyMatrix4(K.matrixWorld),Y.push(B.x,B.y,B.z);let q=Z?Z.getX(j):1,z=Z?Z.getY(j):1,O=Z?Z.getZ(j):1;U.push(q*R.x*I[0],z*R.y*I[1],O*R.z*I[2]);let m=S?.x>0?S.x*Math.exp(-Math.max(0,B.y-S.y)/S.z)*(0.3*q*R.x*I[0]+0.59*z*R.y*I[1]+0.11*O*R.z*I[2])*1.1:0;D.push(F*(1-I[3])+m),X.push(J)}}}),{pos:Y,col:U,glow:D,slots:X}}function Z7($){let J=typeof $==="string"?parseInt($.slice(1),16):$;return[(J>>16&255)/255,(J>>8&255)/255,(J&255)/255]}function L6($,J){let Y=[],U=0;for(let Z of $){let V=Z.geometry;if(V.index)V=V.toNonIndexed();if(Z.matrix)V=V.clone().applyMatrix4(Z.matrix);if(!V.attributes.normal)V.computeVertexNormals();let W=V.attributes.position.array,G=V.attributes.normal.array,R=V.attributes.uv?.array,F=W.length/3;if(Z.uv){let[S,P,I,j]=Z.uv,q=new Float32Array(F*2);for(let z=0;z<F;z++){let O=R?Math.min(1,Math.max(0,R[2*z])):0.5,m=R?Math.min(1,Math.max(0,R[2*z+1])):0.5;q[2*z]=S+O*I,q[2*z+1]=P+(1-m)*j}R=q}Y.push({part:Z,p:W,n:G,uv:R,count:F}),U+=F}let D=new Float32Array(U*3),X=new Float32Array(U*3),B=new Float32Array(U*3),K=new Float32Array(U*2),H=0;for(let{part:Z,p:V,n:W,uv:G,count:R}of Y){if(D.set(V,H*3),X.set(W.length===V.length?W:W.subarray(0,V.length),H*3),Z.colors)B.set(Z.colors.length>R*3?Z.colors.slice(0,R*3):Z.colors,H*3);else{let[F,S,P]=Z7(Z.color??16777215);for(let I=H*3,j=(H+R)*3;I<j;I+=3)B[I]=F,B[I+1]=S,B[I+2]=P}if(G)K.set(G.length>R*2?G.subarray(0,R*2):G,H*2);H+=R}let M=new a1.BufferGeometry;M.setAttribute("position",new a1.BufferAttribute(D,3)),M.setAttribute("normal",new a1.BufferAttribute(X,3)),M.setAttribute("color",new a1.BufferAttribute(B,3)),M.setAttribute("uv",new a1.BufferAttribute(K,2)),M.computeBoundingSphere(),M.computeBoundingBox();let A=new a1.Mesh(M,J);return A.layers.enable(2),A}function C6($){let J=0;return $.traverse((Y)=>{if(Y.isMesh){let U=Y.geometry;J+=(U.index?U.index.count:U.attributes.position.count)/3}}),J}function c8($){$.traverse((J)=>{if(J.geometry)J.geometry.dispose();let Y=Array.isArray(J.material)?J.material:J.material?[J.material]:[];for(let U of Y){for(let D of Object.keys(U.uniforms||{}))if(D==="map"&&U.uniforms.map.value)U.uniforms.map.value.dispose();U.dispose()}})}function X7($,J,Y,U,D=()=>{}){let X=0,B=120,K=()=>{if(!X)X=setTimeout(()=>{X=0,D()},B)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},motion(){},pick(){},top(){return null},dispose(){}};let H=new a1.Group;H.name="landmarks",$.add(H);let M=new a1.Frustum,A=new a1.Matrix4,Z=[];for(let N of t8){if(!N.load)continue;let E=J.find((t)=>t.campus===N.campus);if(!E)continue;let h=N.replaces.map((t)=>E.models.find((o1)=>o1.id===t)).filter(Boolean);if(N.replaces.length&&!h.length)continue;let W1=N.clip&&E.models.find((t)=>t.id===N.clip.model);if(N.clip&&!W1)continue;if(W1&&!h.length)h.push(W1);let H1=new a1.Box3;if(h.length&&!N.at)for(let t of h)H1.expandByPoint(new a1.Vector3(...t.bounds.slice(0,3))),H1.expandByPoint(new a1.Vector3(...t.bounds.slice(3)));else{let[t,o1]=N.at,j1=Y(t,o1),A1=N.radius;H1.set(new a1.Vector3(t-A1,j1-1,o1-A1),new a1.Vector3(t+A1,j1+A1*1.5,o1+A1))}let e=h[0],D1=e?{origin:e.origin,bounds:e.bounds,ground:e.bounds[1],center:{x:(e.bounds[0]+e.bounds[3])/2,z:(e.bounds[2]+e.bounds[5])/2},size:{x:e.bounds[3]-e.bounds[0],y:e.bounds[4]-e.bounds[1],z:e.bounds[5]-e.bounds[2]}}:{origin:[N.at[0],Y(...N.at),N.at[1]],bounds:H1.min.toArray().concat(H1.max.toArray()),ground:Y(...N.at),center:{x:N.at[0],z:N.at[1]},size:{x:N.radius*2,y:N.radius*1.5,z:N.radius*2}};Z.push({spec:N,region:E,anchor:D1,box:H1,size:H1.getSize(new a1.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:Z.length,baked:null})}let V=Math.max(1,Z.length),W=new Uint8Array(V).fill(255),G=new a1.DataTexture(W,V,1,a1.RedFormat,a1.UnsignedByteType);G.needsUpdate=!0;let R=e5({batch:!0,flat:!0,side:a1.DoubleSide,snow:0.8,wet:0.4,hidden:G,hiddenCount:V}),F=new Map,S=!1;function P(N,E){return I(N,E?1:0)}function I(N,E){return q(N,E>=1?255:Math.round(Math.max(0,E)*127))}function j(N,E){return q(N,E<=0?255:E>=1?0:128+Math.round(E*126))}function q(N,E){if(W[N.slot]===E)return!1;return W[N.slot]=E,G.needsUpdate=!0,!0}function z(){for(let N of Z)if(N.target==="far"&&N.shown!=="far"&&(N.shown!==null||!N.hidden)&&n(N))x(N,"far")}let O=260,m=new Set,g=0,n=(N)=>{let E=F.get(N.spec.campus);return Boolean(N.baked&&E?.mesh&&!E.dirty&&E.mesh.parent)};function Z1(N){let E=m.delete(N);N.fade=null;let h=N.built.get("prev");if(h&&N.shown!=="prev")N.built.delete("prev"),H.remove(h),c8(h),E=!0;for(let[W1,H1]of N.built){let e=W1===N.shown,D1=H1.userData.fade?.value;if(H1.visible!==e||D1&&(D1.x!==0||D1.y!==1))E=!0;H1.visible=e,D1?.set(0,1)}return P(N,N.shown!=="far")||E}function b(N){g=0;for(let E of m){let h=E.fade;h.elapsed=(h.elapsed||0)+(h.last===void 0?0:Math.min(50,Math.max(0,N-h.last))),h.last=N;let W1=Math.min(1,h.elapsed/h.duration);if(W1>=1){if(Z1(E),E.clipAfter)E.clipAfter=!1,B2(E);if(h.voxels||h.from!=="far"&&h.from!==null)K();continue}if(h.voxels){let e=h.voxels!=="near";for(let[D1,t]of E.built)if(t.visible=D1===h.to,D1===h.to)t.userData.fade?.value.set(...e?[0,W1]:[1-W1,1]);if(h.to!=="far")P(E,!0);else if(e)j(E,W1);else I(E,1-W1);continue}let H1=h.to==="far"?1-W1:W1;for(let[e,D1]of E.built){let t=e===h.to?!0:e===h.from?!1:null;if(D1.visible=t!==null,t!==null)D1.userData.fade?.value.set(...t===(h.to!=="far")?[0,H1]:[H1,1])}if(h.to==="far"||h.from==="far")I(E,H1);else P(E,!0)}if(U(),m.size)g=requestAnimationFrame(b)}function x(N,E){if(N.fade?.to===E)return;if(N.ahead===E)N.ahead=void 0,l1.delete(N);let h=N.fade?N.fade.to:N.shown;if(h===null&&N.hidden&&W[N.slot]===0&&n(N))h="far";let W1=N.fade?Z1(N):!1,H1=E==="far"?n(N):N.built.has(E),e=h!==null&&(h==="far"?n(N):N.built.has(h));if(E==="far"&&!H1&&e){if(W1)U();return}if(E==="far"&&!H1&&h===null&&!N.hidden){if(W1)U();return}if(h===null&&H1&&l(N,E))return;if(N.shown=E,h===E||!H1||!e){if(Z1(N)||W1)U();return}if(N.fade={from:h,to:E,start:performance.now(),duration:O},m.add(N),!g)g=requestAnimationFrame(b);if(E!=="far")K()}function l(N,E){if(N.hidden&&(N.spec.replaces.length||N.spec.clip))return!1;let h=N.region.architecture,W1=new Set(N.spec.replaces.map((D1)=>h.level(D1))),H1=!N.spec.replaces.length||N.spec.clip?"none":W1.size===1?[...W1][0]:null;if(!H1){if(N.voxelTries=(N.voxelTries||0)+1,N.voxelTries>4)return!1;for(let D1 of N.spec.replaces)if(h.level(D1)==="near")h.yieldTo(D1);return clearTimeout(N.voxelTimer),N.voxelTimer=setTimeout(()=>{if(N.shown===null&&N.target===E&&!N.fade)x(N,E)},O+80),!0}N.voxelTries=0;let e=O;if(N.spec.clip)N.clipAfter=!0;else{for(let D1 of N.spec.replaces)h.replace(D1,!0,e);N.hidden=!0}if(N.shown=E,N.fade={from:null,to:E,start:performance.now(),duration:e,voxels:H1},m.add(N),!g)g=requestAnimationFrame(b);return K(),!0}function _(){S=!1;for(let[N,E]of F){if(!E.dirty)continue;E.dirty=!1;let h=Z.filter((G1)=>G1.spec.campus===N&&G1.baked),W1=h.reduce((G1,H2)=>G1+H2.baked.slots.length,0),H1=new Float32Array(W1*3),e=new Float32Array(W1*3),D1=new Float32Array(W1),t=new Float32Array(W1),o1=0;for(let G1 of h)H1.set(G1.baked.pos,o1*3),e.set(G1.baked.col,o1*3),D1.set(G1.baked.glow,o1),t.set(G1.baked.slots,o1),o1+=G1.baked.slots.length;let j1=new a1.BufferGeometry;j1.setAttribute("position",new a1.BufferAttribute(H1,3)),j1.setAttribute("color",new a1.BufferAttribute(e,3)),j1.setAttribute("glowAmount",new a1.BufferAttribute(D1,1)),j1.setAttribute("slot",new a1.BufferAttribute(t,1)),j1.setAttribute("normal",new a1.BufferAttribute(new Float32Array(W1*3),3)),j1.setAttribute("uv",new a1.BufferAttribute(new Float32Array(W1*2),2));let A1=new a1.Box3;for(let G1 of h)A1.union(G1.baked.box);if(j1.boundingBox=A1,j1.boundingSphere=A1.isEmpty()?new a1.Sphere:A1.getBoundingSphere(new a1.Sphere),E.mesh)E.mesh.geometry.dispose(),E.mesh.geometry=j1;else{E.mesh=new a1.Mesh(j1,R),E.mesh.renderOrder=x8,E.mesh.layers.enable(2),E.mesh.userData.batch=N,E.mesh.frustumCulled=!0;let G1=E.mesh;i8(G1,()=>{H.add(G1),z(),K(),U()})}}z(),K(),U()}function c(N,E){let h=P6(E,N.slot);return h.box=s5(h.pos),h.textureSize=p2().textureSize,c8(E),h}function o(N,E){N.baked=E?c(N,E):N.prebaked,N.prebaked=null;let h=F.get(N.spec.campus)||{mesh:null,dirty:!1};if(F.set(N.spec.campus,h),h.dirty=!0,!S)S=!0,setTimeout(_,120)}function f(N,E,h=!1){let H1=p2().textureSize,e=[];return e.fade={value:new a1.Vector2(0,1)},{THREE:a1,detail:E,budget:U0[E],anchor:N.anchor,ground:Y,textureSize:H1,paints:e,material:(D1)=>e5({fade:e.fade,ground:N.anchor.ground,planSide:Math.min(N.anchor.size.x,N.anchor.size.z),...N.spec.floodlit?{flood:{strength:N.spec.floodlit,base:N.anchor.ground,reach:N.spec.floodReach}}:{},...D1}),merge:L6,dispose:c8,canvas(D1,t,o1){let j1=Math.min(1,H1/Math.max(D1,t)),A1=document.createElement("canvas");A1.width=Math.max(1,Math.round(D1*j1)),A1.height=Math.max(1,Math.round(t*j1));let G1=A1.getContext("2d",h?{willReadFrequently:!0}:void 0);G1.scale(j1,j1);for(let L of[o1].flat())e.push({c:G1,draw:L,args:[D1,t]});let H2=new a1.CanvasTexture(A1);return e.textures=[...e.textures||[],H2],H2.flipY=!1,H2.anisotropy=4,H2.wrapS=H2.wrapT=a1.RepeatWrapping,H2}}}let i=null;function d(N,E,h=!1){let W1=h?"far":E,H1=p2().textureSize,e=N.prebuilt.get(W1);if(e){if(N.prebuilt.delete(W1),e.textureSize===H1)return e.object;c8(e.object)}if(i)return null;try{let D1=f(N,E,h),t=N.module.build(D1);if(N.module.footing!==!1)t5(t,Y,N.anchor.ground);t.userData.fade=D1.paints.fade;let o1=C6(t);if(o1>U0[E])console.warn("Landmark",N.spec.id,"detail",E,"uses",o1,"triangles (budget",U0[E]+")");let j1=[...D1.paints];if(h)for(let A1 of D1.paints.textures||[])j1.push(()=>J7(A1));if(!j1.length)return t;return i={entry:N,key:W1,object:t,steps:j1,textures:D1.paints.textures||[],textureSize:H1,bake:h},null}catch(D1){return console.error("Landmark",N.spec.id,D1),N.failed=Date.now()+60000,null}}function B1(N=8){let E=i,h=performance.now(),W1=h+N;try{do{if(E.ops){if(E.at=a5(E.ops.c,E.ops.list,E.at,W1),E.at<E.ops.list.length)break;E.ops=null;continue}if(performance.now()>Math.max(h+3,W1-5))break;let H1=E.steps.shift();if(typeof H1==="function"){H1();continue}let e=r5(H1.c,H1.draw,H1.args);if(e)E.ops={c:H1.c,list:e},E.at=0;else H1.draw(H1.c,...H1.args)}while((E.steps.length||E.ops)&&performance.now()<W1)}catch(H1){return console.error("Landmark",E.entry.spec.id,H1),E.entry.failed=Date.now()+60000,i=null,c8(E.object),!0}if(E.steps.length||E.ops)return!1;for(let H1 of E.textures)H1.needsUpdate=!0;return i=null,E.entry.prebuilt.set(E.key,{object:E.object,textureSize:E.textureSize}),!0}let q1=(N)=>N.prebaked?.textureSize===p2().textureSize,v1=(N,E,h)=>{let W1=p2().textureSize;if(h)return N.baked?.textureSize===W1;return(N.pending.get(E)||N.built.get(E))?.userData.textureSize===W1};function f1(N,E,h){let W1=h?"far":E;if(N.target=W1,N.shown===W1&&v1(N,E,h))return;if(h){if(!v1(N,0,!0))if(q1(N))o(N,null);else{let H1=d(N,0,!0);if(!H1)return;o(N,H1)}x(N,"far")}else if(!v1(N,E,!1)){let H1=d(N,E);if(!H1)return;if(K2(N,E,H1),N.shown===null&&!N.baked)return;if(N.shown===null)x(N,"far")}else if(N.built.has(E))x(N,E);B2(N)}function K2(N,E,h,W1=!1){h.userData.textureSize=p2().textureSize,h.name=N.spec.id,h.traverse((H1)=>{if(H1.isMesh){if(!H1.userData.noShadow)H1.layers.enable(2);if(H1.userData.landmark=N,!H1.material.transparent)H1.renderOrder=x8}}),N.pending.set(E,h),i8(h,()=>{if(N.pending.get(E)!==h){c8(h);return}N.pending.delete(E);let H1=N.built.get(E);if(H1&&N.target!==E&&(N.shown===E||N.fade?.from===E||N.fade?.to===E)){c8(h);return}if(H1){if(N.fade)Z1(N);if(N.shown===E&&N.target===E){let e=N.built.get("prev");if(e)H.remove(e),c8(e);N.built.set("prev",H1),N.shown="prev"}else H.remove(H1),c8(H1)}if(N.built.set(E,h),h.visible=!1,H.add(h),W1&&N.target!==E){N.ahead=E,l1.add(N);return}if(N.target===E){if(H1&&N.shown===E)N.shown=null;x(N,E),B2(N)}K(),U()})}function B2(N){if(N.hidden||N.shown===null||N.clipAfter)return;N.hidden=!0;for(let E of N.spec.replaces)N.region.architecture.replace(E,!0);if(N.spec.clip){let E=N.anchor.ground;N.clipBoxes??=N.spec.clip.boxes.map(([h,W1,H1,e,D1,t])=>[h,W1+E,H1,e,D1+E,t]),N.region.architecture.clip(N.spec.clip.model,N.clipBoxes,!0)}K()}let O2=new Map,y1=0,I1=!1,u=0,w1=250,b1=new a1.Matrix4,x1=0,X2=()=>I1&&performance.now()-u<w1,Y2=globalThis.requestIdleCallback?(N)=>requestIdleCallback(N,{timeout:250}):(N)=>setTimeout(N,30);function V1(N){if(y1=0,i){let h=!X2()&&N?.timeRemaining?Math.min(40,Math.max(8,N.timeRemaining())):8;if(B1(h)){if(J2)Q2(...J2)}if(!y1&&(i||O2.size||!i1))y1=Y2(V1);return}let E=null;for(let[h,W1]of O2)if(!E||W1.priority>E[1].priority)E=[h,W1];if(!E){if(X2()){y1=setTimeout(V1,Math.max(40,w1-(performance.now()-u)));return}if(Q1())y1=Y2(V1);return}if(X2()&&!E[0].prebuilt.has(E[1].far?"far":E[1].detail)&&!v1(E[0],E[1].detail,E[1].far)&&!(E[1].far&&q1(E[0]))){y1=setTimeout(V1,Math.max(40,w1-(performance.now()-u)));return}if(O2.delete(E[0]),f1(E[0],E[1].detail,E[1].far),O2.size||i||!i1)y1=Y2(V1)}let l1=new Set,i1=!1,$2=!1,M2=new a1.Ray,$1=new a1.Vector3;function Q1(){if(i1||!J2||i)return!1;let N=p2(),E=N.textureSize,h=N.landmarkAhead??0,W1=Math.min(N.landmarkDetail,1),H1=J2[0];M2.origin.setFromMatrixPosition(H1.matrixWorld),H1.getWorldDirection(M2.direction);let e=Z.filter((G1)=>!(Date.now()<G1.failed)&&!G1.loading).map((G1)=>[Math.sqrt(M2.distanceSqToPoint(G1.box.getCenter($1))),G1]),D1=e.sort((G1,H2)=>G1[0]-H2[0]).map((G1)=>G1[1]),t=e.map(([G1,H2])=>[G1/Math.max(H2.size,1),H2]).sort((G1,H2)=>G1[0]-H2[0]).slice(0,h).map((G1)=>G1[1]);if(l1.size>h){let G1=null,H2=-1;for(let L of l1){let w=L.ahead;if(t.includes(L)||L.target===w||L.shown===w||L.fade?.to===w||L.fade?.from===w)continue;let p=M2.distanceSqToPoint(L.box.getCenter($1));if(p>H2)H2=p,G1=L}if(G1){let L=G1.built.get(G1.ahead);if(L)H.remove(L),c8(L),G1.built.delete(G1.ahead);G1.ahead=void 0,l1.delete(G1)}}let o1=D1.find((G1)=>G1.baked?.textureSize!==E&&G1.prebaked?.textureSize!==E),j1=t.find((G1)=>!G1.built.has(W1)&&!G1.pending.has(W1));$2=!$2;let A1=j1&&($2||!o1)?j1:o1;if(A1){if(!A1.module)return A1.loading=!0,A1.spec.load().then((G1)=>{if(A1.module=G1.default,A1.loading=!1,!y1)y1=Y2(V1)}).catch((G1)=>{A1.loading=!1,A1.failed=Date.now()+30000,console.warn("Landmark module",A1.spec.id,G1)}),!0;if(A1===o1){let G1=d(A1,0,!0);if(G1)A1.prebaked=c(A1,G1)}else{let G1=d(A1,W1);if(G1)K2(A1,W1,G1,!0)}return!0}return i1=!0,!1}function F1(N,E,h,W1){if(v1(N,E,h)||h&&q1(N)){O2.delete(N),f1(N,E,h);return}if(N.shown===null&&N.hidden&&!N.fade){let H1=[...N.built.keys()].filter((D1)=>D1!=="prev").sort((D1,t)=>Math.abs(D1-E)-Math.abs(t-E)),e=h&&n(N)?"far":H1.length?H1[0]:n(N)?"far":null;if(e!==null)N.target=e,x(N,e)}if(O2.set(N,{detail:E,far:h,priority:W1}),!y1)y1=Y2(V1)}function u1(N){if(N.shown===null)return;N.target=null;let E=m.delete(N);N.fade=null;for(let h of N.built.values())E||=h.visible,h.visible=!1,h.userData.fade?.value.set(0,1);if(N.baked)E=P(N,!1)||E;if(N.shown=null,E)U()}let J2=null;function Q2(N,E,h){if(J2=[N,E,h],!b1.equals(N.matrixWorld)||N.zoom!==x1)b1.copy(N.matrixWorld),x1=N.zoom,u=performance.now(),i1=!1;A.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),M.setFromProjectionMatrix(A);let W1=p2();for(let H1 of Z){if(!M.intersectsBox(H1.box)){O2.delete(H1),u1(H1);continue}let e=H1.size*E.clientHeight/h,D1=H1.target??H1.shown,t=D1!==null&&D1!=="far",o1=e<=(t?138.5:140),j1=Math.min(W1.landmarkDetail,e>(D1===2?515:520)?2:e>(t?138.5:140)?1:0);if(H1.module){F1(H1,j1,o1,e);continue}if(H1.loading||Date.now()<H1.failed)continue;H1.loading=!0,H1.spec.load().then((A1)=>{if(H1.module=A1.default,H1.loading=!1,J2)Q2(...J2)}).catch((A1)=>{H1.loading=!1,H1.failed=Date.now()+30000,console.warn("Landmark module",H1.spec.id,A1)})}if(!y1&&!i1)y1=Y2(V1)}N8(()=>{let N=p2();i1=!1;for(let E of Z){for(let[h,W1]of E.built)if(h>N.landmarkDetail){if(H.remove(W1),c8(W1),E.built.delete(h),E.shown===h)E.shown=null}for(let h of E.pending.keys())if(h>N.landmarkDetail)E.pending.delete(h)}if(J2)Q2(...J2)});let e1=new WeakMap;return{update:Q2,motion(N){if(I1=N,!N&&!y1&&(O2.size||i||!i1))y1=Y2(V1)},bakes(){let N=0,E=new Set,h=[];for(let W1 of l1){let H1=N;W1.built.get(W1.ahead)?.traverse((e)=>{if(!e.isMesh)return;if(!E.has(e.geometry)){E.add(e.geometry);for(let t of Object.values(e.geometry.attributes))N+=t.array.byteLength;N+=e.geometry.index?.array.byteLength||0}let D1=e.material.uniforms?.map?.value;if(D1?.image&&!E.has(D1))E.add(D1),N+=D1.image.width*D1.image.height*4}),h.push(W1.spec.id+":"+((N-H1)/1e6).toFixed(1))}return{done:i1,ahead:l1.size,aheadMB:+(N/1e6).toFixed(1),list:h.join(" "),prebaked:Z.filter((W1)=>W1.prebaked).length,baked:Z.filter((W1)=>W1.baked).length,total:Z.length,queued:O2.size,painting:Boolean(i)}},state(){let N=J2;if(!N)return[];return Z.filter((E)=>M.intersectsBox(E.box)).map((E)=>({id:E.spec.id,shown:E.shown,pixels:Math.round(E.size*N[1].clientHeight/N[2]),queued:O2.has(E),built:[...E.built.keys()],painting:i?.entry===E,hidden:E.hidden,batch:W[E.slot],fade:E.fade&&[E.fade.from,E.fade.to,E.fade.voxels||""].join(">"),levels:E.spec.replaces.map((h)=>E.region.architecture.level?.(h)).join(","),target:E.target,prebaked:Boolean(E.prebaked)}))},top(N){let E=Z.find((W1)=>W1.spec.place===N||W1.spec.replaces.includes(N)||W1.spec.clip?.model===N),h=E&&[...E.built.values()].find((W1)=>W1.visible);if(!h)return null;if(!e1.has(h))e1.set(h,new a1.Box3().setFromObject(h).max.y);return e1.get(h)},pick(N){let E=N.intersectObjects(H.children.filter((h)=>h.visible),!0);for(let h of E){let W1=h.object.userData.landmark;if(h.object.userData.batch){if(W1=Z[h.object.geometry.attributes.slot.getX(h.face.a)],!W1||W[W1.slot])continue}if(!W1)continue;let H1=W1.spec.place||W1.spec.replaces[0]||W1.spec.clip?.model;if(H1)return{id:H1,distance:h.distance}}},group:H}}import*as N2 from"three";var Y7=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1208.2,-705.8],[1209.8,-488.2],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];var I0=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],E3=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],Q7=800,h3=x8+0.25,K7=globalThis.requestIdleCallback?($)=>requestIdleCallback($,{timeout:200}):($)=>setTimeout($,16),k8={...C1,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1},treeShadowSpan:{value:320},treeForce:{value:-1}},p3=1.3,B7=Math.log(1.15),_0=`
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
}`,A0=`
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
}`;async function q6($){let J=await u2("art/3d/"+$,{read:"blob"});return new Response(J.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function R6($,J,Y){let U=J.templates[Y],X=U.vertexCount,B=U.vertexOffset*16,K=new DataView($),H=new Float32Array(X*3),M=new Int8Array(X*3),A=new Uint16Array(X*2),Z=new Uint8Array(X),V=new Uint8Array(X),W=new Uint8Array(X);for(let R=0;R<X;R++){let F=B+R*16;for(let S=0;S<3;S++)H[3*R+S]=K.getInt16(F+2*S,!0)/64,M[3*R+S]=K.getInt8(F+6+S);Z[R]=K.getUint8(F+9),A[2*R]=K.getUint16(F+10,!0),A[2*R+1]=K.getUint16(F+12,!0),V[R]=K.getUint8(F+14),W[R]=K.getUint8(F+15)}let G=new N2.BufferGeometry;return G.setAttribute("position",new N2.BufferAttribute(H,3)),G.setAttribute("normal",new N2.BufferAttribute(M,3,!0)),G.setAttribute("uv",new N2.BufferAttribute(A,2,!0)),G.setAttribute("kind",new N2.BufferAttribute(Z,1)),G.setAttribute("drop",new N2.BufferAttribute(V,1)),G.setAttribute("ao",new N2.BufferAttribute(W,1)),G.setIndex(new N2.BufferAttribute(new Uint16Array($,J.vertexBytes+U.indexOffset*2,U.indexCount),1)),G}function S6($){let J=$.attributes.kind.array,Y=$.attributes.position.array,U=$.index.array,D=[],X=[];for(let W=0;W<J.length;W++)if(J[W]===2)X.push(W);for(let W=0;W<U.length;W+=3)if(J[U[W]]===4)D.push(U[W],U[W+1],U[W+2]);if(X.length<8)return null;let B=0,K=0,H=X[0],M=X[0];for(let W of X){if(B+=Y[W*3],K+=Y[W*3+2],Y[W*3+1]>Y[H*3+1])H=W;if(Y[W*3+1]<Y[M*3+1])M=W}B/=X.length,K/=X.length;let A=[,,,,,,].fill(-1),Z=[,,,,,,].fill(-1);for(let W of X){if(W===H||W===M)continue;let G=Y[W*3]-B,R=Y[W*3+2]-K,F=G*G+R*R,S=Math.floor((Math.atan2(R,G)/Math.PI+1)*3)%6;if(F>Z[S])Z[S]=F,A[S]=W}let V=A.filter((W)=>W>=0);if(V.length<3)return null;for(let W=0;W<V.length;W++){let G=V[W],R=V[(W+1)%V.length];D.push(H,G,R,M,R,G)}return D}function j6($,J,Y){let X=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],B=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],K=[150,170,230,230,170,150],H=[0.5,0.75,0.5,0.6666666666666666],M=[],A=[],Z=[],V=[],W=[],G=[],R=[],F=[];for(let I of $){let j=0,q=Math.abs(Math.sin(I[0][0]*12.9898+I[0][1]*78.233)*43758.5453)%1;for(let z=0;z<I.length;z++){let[O,m]=I[z],[g,n]=I[Math.max(0,z-1)],[Z1,b]=I[Math.min(I.length-1,z+1)],x=Z1-g,l=b-n,_=Math.hypot(x,l)||1;if(x/=_,l/=_,z)j+=Math.hypot(O-g,m-n);let c=l,o=-x,f=J(O,m),i=H[0]+(H[1]-H[0])*Math.abs(j/4%2-1),d=M.length/3;if(X.forEach(([B1,q1],v1)=>{M.push(O+c*B1,f+q1,m+o*B1),A.push(Math.round(c*B[v1][0]*127),Math.round(B[v1][1]*127),Math.round(o*B[v1][0]*127)),Z.push(Math.round(i*65535),Math.round((H[2]+(H[3]-H[2])*v1/5)*65535)),V.push(2),W.push(0),G.push(K[v1]),R.push(6,q,1)}),z)for(let B1=0;B1<5;B1++){let q1=d-6+B1,v1=d+B1;F.push(q1,v1,q1+1,q1+1,v1,v1+1)}}}let S=new N2.BufferGeometry;S.setAttribute("position",new N2.BufferAttribute(new Float32Array(M),3)),S.setAttribute("normal",new N2.BufferAttribute(new Int8Array(A),3,!0)),S.setAttribute("uv",new N2.BufferAttribute(new Uint16Array(Z),2,!0)),S.setAttribute("kind",new N2.BufferAttribute(new Uint8Array(V),1)),S.setAttribute("drop",new N2.BufferAttribute(new Uint8Array(W),1)),S.setAttribute("ao",new N2.BufferAttribute(new Uint8Array(G),1)),S.setAttribute("treeInfo",new N2.BufferAttribute(new Float32Array(R),3)),S.setIndex(new N2.BufferAttribute(new Uint32Array(F),1)),S.computeBoundingSphere();let P=new N2.Mesh(S,Y);return P.renderOrder=h3,P.layers.enable(3),P}function O0($,J,Y,U,D,X,B=new Set,K=[]){let H=new N2.Group;$.add(H);let M=new Set(Y7.map(([$1,Q1])=>$1+","+Q1)),A=($1)=>$7.some(([Q1,F1,u1])=>($1[1]-Q1)**2+($1[2]-F1)**2<u1*u1),Z=[],V=[];J.forEach(($1,Q1)=>{if(!M.has($1[1]+","+$1[2])&&!A($1)&&!B.has($1))Z.push($1),V.push(Number(D[Q1])||0)});let W=new Uint8Array(Z.length),G=new Uint8Array(Z.length),R=new N2.ShaderMaterial({uniforms:k8,vertexShader:_0,fragmentShader:A0,side:N2.DoubleSide,defines:{INSTANCED:1,TREE_EQUAL:1},depthFunc:N2.EqualDepth,depthWrite:!1}),F=new N2.ShaderMaterial({uniforms:k8,vertexShader:_0,fragmentShader:A0,side:N2.DoubleSide,defines:{INSTANCED:1,TREE_PREPASS:1},colorWrite:!1}),S=new N2.ShaderMaterial({uniforms:k8,vertexShader:_0,fragmentShader:A0,side:N2.DoubleSide}),P=new N2.Object3D,I=new Map,j=new Map,q=!1,z,O=E3[p2().treeDetail]||E3[2],m=[],g=!1,n=null,Z1=0,b=null,x=!1,l=()=>!p2().treeDetail;k8.treeClumps.value=l()?0:1;let _=new Set,c=0,o=0,f=0,i=0,d=new Map,B1=new Float32Array(Z.length),q1=($1)=>Math.abs(Math.round($1[1]*7+$1[2]*13))%2,v1=($1)=>Math.abs(Math.sin($1[1]*12.9898+$1[2]*78.233)*43758.5453)%1,f1=($1)=>{let[,Q1,F1,u1]=$1;return P.position.set(Q1,U(Q1,F1),F1),P.rotation.set(0,Math.abs(Q1*19+F1*37)%6.28,0),P.scale.setScalar(u1),P.updateMatrix(),P.matrix};function K2($1){let Q1=V[$1];return Q1===1?5:Q1===2?7:Q1===3?4:Q1===4?2:Q1===5?9:0}let B2=F8.then(()=>Promise.all([q6("trees-species.bin.gz"),u2("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then(($1)=>$1.ok?$1.json():null).catch(()=>null),j8(()=>K8("art/3d/tree-atlas.webp")),v8()])).then(([$1,Q1,F1,u1])=>{u1.flipY=!1,u1.anisotropy=4,u1.generateMipmaps=!0,u1.minFilter=N2.LinearMipmapLinearFilter,k8.treeAtlas.value=u1,k8.treeBark.value=Q1.barkCells.map((e)=>new N2.Vector4(...e));let J2=new Map;J.forEach((e,D1)=>J2.set(e,D1)),Z.forEach((e,D1)=>{let t=F1?.species?.[J2.get(e)];W[D1]=t===void 0?K2(D1):parseInt(t,36),G[D1]=F1?.paint?.[J2.get(e)]==="1"?16:0;let o1=F1?.scale?.[J2.get(e)];if(o1)Z[D1]=[e[0],e[1],e[2],o1]});let Q2=Z.map((e)=>e[3]).sort((e,D1)=>e-D1),e1=Q2[Q2.length>>1]||1;Z.forEach((e,D1)=>{let t=Math.abs(Math.sin(e[1]*39.3468+e[2]*11.135)*24634.6345)%1;B1[D1]=Math.min(1.1,Math.max(0.93,Math.sqrt(e[3]/e1)))*(0.97+0.15*t)});let N=new Map,E=(e)=>{if(!N.has(e))N.set(e,R6($1,Q1,e));return N.get(e)},h=(e,D1)=>{let t=0,o1=0,j1=0,A1=e.map((m1)=>{let U1=E(I0[W[m1]]+(D1?"-farlow-":"-far-")+q1(Z[m1]));return t+=U1.attributes.position.count,o1+=U1.index.count,U1.userData.coarse??=S6(U1)||Array.from(U1.index.array),j1+=U1.userData.coarse.length,U1}),G1=new Float32Array(t*3),H2=new Int8Array(t*3),L=new Uint16Array(t*2),w=new Uint8Array(t),p=new Uint8Array(t),T=new Uint8Array(t),v=new Float32Array(t*3),N1=new Uint32Array(o1),P1=new Uint32Array(j1),X1=new Map,r=0,R1=0,M1=0;e.forEach((m1,U1)=>{let n1=A1[U1],E2=n1.attributes.position.count,k1=f1(Z[m1]).elements,D2=n1.attributes.position.array,F2=n1.attributes.normal.array,G2=W[m1],R2=v1(Z[m1]);for(let s1=0,t1=3*r;s1<E2;s1++,t1+=3){let z2=D2[3*s1],m2=D2[3*s1+1],M8=D2[3*s1+2];G1[t1]=k1[0]*z2+k1[4]*m2+k1[8]*M8+k1[12],G1[t1+1]=k1[1]*z2+k1[5]*m2+k1[9]*M8+k1[13],G1[t1+2]=k1[2]*z2+k1[6]*m2+k1[10]*M8+k1[14];let x2=F2[3*s1],f2=F2[3*s1+1],b2=F2[3*s1+2],_8=k1[0]*x2+k1[4]*f2+k1[8]*b2,b8=k1[1]*x2+k1[5]*f2+k1[9]*b2,K1=k1[2]*x2+k1[6]*f2+k1[10]*b2,_1=127/(Math.hypot(_8,b8,K1)||1);H2[t1]=Math.round(_8*_1),H2[t1+1]=Math.round(b8*_1),H2[t1+2]=Math.round(K1*_1),v[t1]=G2,v[t1+1]=R2,v[t1+2]=1}L.set(n1.attributes.uv.array,r*2),w.set(n1.attributes.kind.array,r),p.set(n1.attributes.drop.array,r),T.set(n1.attributes.ao.array,r);for(let s1=0;s1<n1.index.count;s1++)N1[R1+s1]=n1.index.array[s1]+r;for(let s1 of n1.userData.coarse)P1[M1++]=s1+r;X1.set(m1,{start:r,count:E2,template:n1}),r+=E2,R1+=n1.index.count});let z1=new N2.BufferGeometry;z1.setAttribute("position",new N2.BufferAttribute(G1,3)),z1.setAttribute("normal",new N2.BufferAttribute(H2,3,!0)),z1.setAttribute("uv",new N2.BufferAttribute(L,2,!0)),z1.setAttribute("kind",new N2.BufferAttribute(w,1)),z1.setAttribute("drop",new N2.BufferAttribute(p,1)),z1.setAttribute("ao",new N2.BufferAttribute(T,1)),z1.setAttribute("treeInfo",new N2.BufferAttribute(v,3)),z1.setIndex(new N2.BufferAttribute(N1,1));let T1=new N2.Mesh(z1,S);T1.renderOrder=h3,T1.layers.enable(3),T1.userData.full=z1.index,T1.userData.coarse=new N2.BufferAttribute(P1,1),z1.computeBoundingSphere();for(let m1 of X1.values())m1.mesh=T1;return{mesh:T1,refs:X1}},W1=()=>{let e=new Map;return Z.forEach((D1,t)=>{let o1=[Math.floor(D1[1]/Q7),Math.floor(D1[2]/Q7)].join("/");if(!e.has(o1))e.set(o1,[]);e.get(o1).push(t)}),[...e.values()]},H1=(e,D1)=>{for(let t of m)H.remove(t),t.geometry.dispose();m=[],I.clear(),g=D1,n=null;for(let{mesh:t,refs:o1}of e){if(x)t.geometry.setIndex(t.userData.coarse);H.add(t),m.push(t);for(let[j1,A1]of o1)I.set(j1,A1)}for(let t of I1)O2(t,!1);for(let t of _)if(d.has(t))X2(t,d.get(t));else O2(t,!1)};if(b=(e,D1=!1)=>{let t=++Z1,o1=W1();if(!D1){H1(o1.map((G1)=>h(G1,e)),e);return}let j1=[];n=e;let A1=()=>{if(t!==Z1){for(let G1 of j1)G1.mesh.geometry.dispose();return}if(j1.push(h(o1[j1.length],e)),j1.length<o1.length){K7(A1);return}H1(j1,e),Y()};K7(A1)},b(l()),K.length)H.add(j6(K,U,S));for(let e of I0)for(let D1 of[0,1]){let t=e+"-near-"+D1,o1=E(t).clone();o1.setAttribute("treeInfo",new N2.InstancedBufferAttribute(new Float32Array(Math.max(3*E3[2].count,O.count)*3),3));let j1=new N2.InstancedMesh(o1,R,Math.max(3*E3[2].count,O.count));j1.renderOrder=h3,j1.layers.enable(3),j1.count=0,j1.frustumCulled=!1;let A1=new N2.InstancedMesh(o1,F,j1.instanceMatrix.count);A1.instanceMatrix=j1.instanceMatrix,A1.renderOrder=h3-0.01,A1.layers.enable(3),A1.count=0,A1.visible=!1,A1.frustumCulled=!1,j1.userData.pre=A1,H.add(A1,j1),j.set(t,j1)}if(q=!0,Y(),X?.(),y1)w1(y1);if(z)Y2(...z)}).catch(($1)=>console.warn("Trees",$1));function O2($1,Q1){let{mesh:F1,start:u1,count:J2}=I.get($1),Q2=F1.geometry.attributes.kind,e1=I.get($1).kinds??=Q2.array.slice(u1,u1+J2);if(Q1)Q2.array.set(e1,u1);else Q2.array.fill(9,u1,u1+J2);Q2.addUpdateRange(u1,J2),Q2.needsUpdate=!0}let y1=null,I1=new Set,u=($1)=>{let Q1=$1[1]-y1.x,F1=$1[2]-y1.z,u1=Q1*y1.dx+F1*y1.dz;return u1>-(y1.back??y1.r)&&u1<y1.length&&Math.abs(Q1*y1.dz-F1*y1.dx)<y1.r+3.4*$1[3]};function w1($1){if(y1=$1,!q)return;for(let Q1 of I1)if(!_.has(Q1))O2(Q1,!0);if(I1=new Set,y1)Z.forEach((Q1,F1)=>{if(u(Q1)){if(I1.add(F1),!_.has(F1))O2(F1,!1)}});if(c=0,z)Y2(...z);Y()}let b1=($1)=>Math.max(1,Math.round(O.span*B1[$1])),x1=1.24;function X2($1,Q1){let{mesh:F1,start:u1,count:J2}=I.get($1),Q2=F1.geometry.attributes.treeInfo,e1=Q1?-Q1:1;for(let N=u1;N<u1+J2;N++)Q2.array[3*N+2]=e1;Q2.addUpdateRange(3*u1,3*J2),Q2.needsUpdate=!0}function Y2($1,Q1,F1=z?.[2]){if(z=[$1.clone(),Q1,F1],!q)return;let{flat:u1,radius:J2}=O,Q2=F1?Math.sin(F1.azimuth):0,e1=F1?Math.cos(F1.azimuth):0,N=F1?Math.sin(F1.pitch):1,E=F1?Math.cos(F1.pitch):0,h=F1&&!u1?(T)=>{let v=T[1]-$1.x,N1=T[2]-$1.z;return Math.hypot(v*e1-N1*Q2,(v*Q2+N1*e1)*N-5.5*T[3]*E)}:(T)=>Math.hypot(T[1]-$1.x,T[2]-$1.z),W1=12+0.2*Q1,H1=Q1*(F1?.aspect||1)/2,e=Q1/2,D1=F1&&!u1?(T)=>{let v=T[1]-$1.x,N1=T[2]-$1.z;return Math.max(0,Math.abs(v*e1-N1*Q2)-H1,Math.abs((v*Q2+N1*e1)*N-5.5*T[3]*E)-e)}:()=>0,t=O.span*x1*p3,o1=u1?()=>Q1<=O.span:(T)=>Q1<t*(_.has(T)?1.5:1.25),j1=F1?.aspect||1,A1=F1&&!u1?(T)=>{let v=T[1]-$1.x,N1=T[2]-$1.z;return Math.max(Math.abs(v*e1-N1*Q2)/j1,Math.abs((v*Q2+N1*e1)*N-5.5*T[3]*E))}:h,G1=Z.map((T,v)=>[u1?h(T):A1(T),v,D1(T)]).filter(([T,v,N1])=>!I1.has(v)&&o1(v)&&(!u1||T<J2)&&N1<(_.has(v)?2*W1:W1)).sort((T,v)=>_.has(v[1])-_.has(T[1])||T[0]-v[0]),H2=G1.filter((T)=>T[2]===0);f=H2.length,G1.length=Math.min(G1.length,3*O.count);let L=(T)=>(T[1]-$1.x)*Q2+(T[2]-$1.z)*e1;G1.sort(F1&&!u1?(T,v)=>L(Z[v[1]])-L(Z[T[1]]):(T,v)=>T[0]-v[0]);let w=new Set(G1.map(([,T])=>T));if(!u1){let T=Math.exp(Math.round(Math.log(Q1)/B7)*B7),v=k8.treeShadowSpan.value;if(T!==v){let N1=(P1)=>[...d.values()].some((X1)=>P1>X1&&P1<X1*p3);if(k8.treeShadowSpan.value=T,N1(v)||N1(T))o++,Y()}}if(Math.abs(Q1-c)<c*0.12&&w.size===_.size&&[...w].every((T)=>_.has(T)))return;for(let T of _)if(!w.has(T)){if(d.has(T))X2(T,0),d.delete(T);O2(T,!I1.has(T))}for(let T of j.values())T.count=0,T.visible=!1;let p=new Set;for(let[T,v]of G1){let N1=Z[v],P1=j.get(I0[W[v]]+"-near-"+q1(N1)),X1=P1.geometry.attributes.treeInfo;if(P1.count>=P1.instanceMatrix.count)continue;let r=O.detail;if(u1){if(!_.has(v))O2(v,!1)}else{let R1=b1(v),M1=_.has(v)?d.get(v):void 0,z1=Math.max(1,Math.floor(Q1/p3)),T1=M1??R1;if(M1===void 0&&z1<R1&&c>0)T1=z1,V1.add(v);if(d.get(v)!==T1)X2(v,T1),d.set(v,T1);r+=2+T1,l1.set(v,[P1,P1.count])}P1.visible=!0,p.add(v),X1.setXYZ(P1.count,W[v]+G[v],v1(N1),r),X1.needsUpdate=!0,P1.setMatrixAt(P1.count++,f1(N1)),P1.instanceMatrix.needsUpdate=!0}for(let T of _)if(!p.has(T)&&w.has(T)){if(d.has(T))X2(T,0),d.delete(T);O2(T,!0)}for(let T of j.values())T.userData.pre.count=T.count,T.userData.pre.visible=T.visible;if(i=H2.filter((T)=>!p.has(T[1])).length,_=p,c=Q1,o++,Y(),V1.size&&!$2)$2=setTimeout(M2,i1)}let V1=new Set,l1=new Map,i1=60,$2=0;function M2(){$2=0;let $1=z?.[1];for(let Q1 of V1){let F1=l1.get(Q1);if(!_.has(Q1)||!F1||!$1){V1.delete(Q1);continue}let u1=b1(Q1),J2=d.get(Q1)??u1,Q2=J2>=$1?u1:Math.min(u1,Math.max(J2+1,Math.round(J2*1.04)));if(Q2>=u1)Q2=u1,V1.delete(Q1);X2(Q1,Q2),d.set(Q1,Q2);let[e1,N]=F1,E=e1.geometry.attributes.treeInfo;E.setZ(N,O.detail+2+Q2),E.needsUpdate=!0}if(V1.size)$2=setTimeout(M2,i1);else o++;Y()}if(N8(($1,Q1)=>{O=E3[Q1.treeDetail]||E3[2],c=0,k8.treeClumps.value=Q1.treeDetail>0?1:0;let F1=!Q1.treeDetail;if(b){if(F1===g)Z1++,n=null;else if(F1!==n)b(F1,!0)}if(z)Y2(...z)}),/(?:^|[#&?])debug\b/.test(location.hash+location.search))globalThis.__trees={uniforms:k8,stats:()=>({kept:Z.length,shown:_.size,wanted:f,hullIn:i,rising:V1.size,fading:d.size,shadowSpan:k8.treeShadowSpan.value,c:[...d.values()].sort(($1,Q1)=>$1-Q1)})};return{group:H,update:Y2,get version(){return o},loaded:B2.then(()=>{},()=>{}),coarse($1){if($1===x)return;x=$1;for(let Q1 of m)Q1.geometry.setIndex($1?Q1.userData.coarse:Q1.userData.full)},cut($1){if($1!==y1&&($1||y1))w1($1)},season($1,Q1){if(Q1!==void 0)k8.treeDay.value=Q1},renderShadow($1,Q1,F1){if(!q)return;let u1=F1.layers.mask,J2=Q1.background,Q2=$1.autoClear;k8.treeDepth.value=1,F1.layers.set(3),Q1.background=null,$1.autoClear=!1,$1.render(Q1,F1),k8.treeDepth.value=0,F1.layers.mask=u1,Q1.background=J2,$1.autoClear=Q2}}}var H7=()=>X8.tier!=="low",z6="2",m3=new Map;function k6($,J){if(!m3.has($))m3.set($,u2($+"facade-layout.json"+V7(J),{tries:3}).catch((Y)=>{throw m3.delete($),Y}));return m3.get($)}var V7=($)=>($?$+"&":"?")+"atlas="+z6;async function E0($,J,Y,U){let D=["colour"+Y,"mask"+Y,...$.includes("tsinghua")?[]:["sky"]],[X,...B]=await Promise.all([k6($,J),...D.map((K)=>j8(()=>K8($+"facade-"+K+".webp"+V7(J),{priority:U}),{tries:3}))]);for(let K of B)K.anisotropy=4;return{textures:B,layout:X}}var W7="orbit-worker.js?v=overview11";async function F0($,J){let Y=globalThis.campusWorkers?.pop()||null;if(!Y&&typeof Worker==="function")Y=new Worker(W7),Y.onerror=(Z)=>{Z.preventDefault?.(),Y.failed=!0};let U=await J,D=U.geometryRevision?"?v="+encodeURIComponent(U.geometryRevision):"",X=$+"campus.bin.gz"+D,B=()=>u2(X,{read:"blob",options:{cache:"reload"},tries:3}),K=U3($+"campus-first.bin.gz"),H=u2(K||X,{read:"blob",fetcher:G8}).then((Z)=>({blob:Z}),(Z)=>({error:Z}));return{catalog:U,geometry:H,appearance:()=>E0($,D,"-preview").then((Z)=>({atlas:Z,full:!1}),()=>E0($,D,"").then((Z)=>({atlas:Z,full:!0}))).catch((Z)=>{return console.warn("Building appearance",$,Z),null}),revision:D,reload:B,full:K?()=>u2(X,{read:"blob",tries:3}):null,worker:Y}}function w6($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function P0($,J,Y,U,D,X,B,K,H=()=>""){let{catalog:M,revision:A}=J,Z=M.models,V=h5($,M,B,X,Y),W=new Uint8Array(Z.length),G=new E1.DataTexture(W,Z.length,1,E1.RedFormat,E1.UnsignedByteType);G.needsUpdate=!0;let R=new E1.TextureLoader,F=()=>X8.tier==="low"?1:4,S=R.load("art/3d/materials-preview.webp",Y);S.anisotropy=F();let P=new E1.DataTexture(Uint8Array.from(Z.flatMap((C)=>[X0[C.id]||0,Math.round(255*w6(H(C.id)))])),Z.length,1,E1.RGFormat);P.needsUpdate=!0;let I=(C)=>Z.flatMap((y)=>y[C]?[...y[C].map((s)=>Math.min(255,Math.round(s*128))),255]:[0,0,0,0]),j=Z.flatMap((C)=>C.roofSw!==void 0?[C.roofSw,0,0,255]:[0,0,0,0]),q=new E1.DataTexture(Uint8Array.from([...I("tone"),...I("roofTone"),...j]),Z.length,3,E1.RGBAFormat);q.needsUpdate=!0;let z=!1,O=!1,m=Z.some((C)=>X0[C.id]),g={...X,...T5,...d5(Z,B),finishes:{value:P},tones:{value:q},masonry:{value:S},masonryReady:{value:0},palette:{value:S},paletteNormal:{value:S},paletteDetail:{value:0},visibility:{value:G},count:{value:Z.length},clipLo:{value:Array.from({length:8},()=>new E1.Vector3)},clipHi:{value:Array.from({length:8},()=>new E1.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},n=new Float32Array(Z.length*8),Z1=new Set(t8.flatMap((C)=>C.replaces||[]));for(let[C,y]of Z.entries())n.set(y.bounds.slice(0,3),C*8),n[C*8+3]=Z1.has(y.id)?1:0,n.set(y.bounds.slice(3).map((s,J1)=>Math.max(0.01,s-y.bounds[J1])),C*8+4);let b=new E1.DataTexture(n,2,Z.length,E1.RGBAFormat,E1.FloatType);b.needsUpdate=!0,Object.assign(g,{boxTexture:{value:b},facadeCrisp:{value:H7()},faceColour:{value:S},faceMask:{value:S},faceSky:{value:S},faceColourPrev:{value:S},faceMaskPrev:{value:S},faceSwap:{value:1},faceSkyWeight:{value:new E1.Vector2(0,0)},faceReady:{value:0},faceRects:{value:S},faceGutter:{value:2},faceAtlas:{value:new E1.Vector2(1,1)}});let x=new Map;N8(()=>{g.facadeCrisp.value=H7(),x.clear(),S.anisotropy=F(),S.needsUpdate=!0,Y()});function l(C,y,s){if(Date.now()<(x.get(C)||0))return;x.set(C,1/0),K8(y,{priority:"low",flipY:!0}).then((J1)=>{if(A1){J1.dispose();return}J1.anisotropy=F(),s(J1),Y()},()=>x.set(C,Date.now()+30000))}let _=!1,c=0;function o(C){if(C.value>0)return;let y=performance.now();C.value=0.001;let s=(J1)=>{if(A1)return;let g1=Math.min(1,Math.max(0,(J1-y)/450));if(C.value=Math.max(0.001,1-(1-g1)*(1-g1)*(1-g1)),Y(),g1<1)requestAnimationFrame(s)};requestAnimationFrame(s)}function f({textures:[C,y,s],layout:J1}){if(g.faceReady.value){if(g.faceColourPrev.value!==S)g.faceColourPrev.value.dispose(),g.faceMaskPrev.value.dispose();if(g.faceColourPrev.value=g.faceColour.value,g.faceMaskPrev.value=g.faceMask.value,g.faceSky.value!==S)g.faceSky.value.dispose();let g1=performance.now(),S1=[g.faceColour.value,g.faceMask.value];g.faceSwap.value=0;let c1=(C2)=>{if(A1)return;let Z2=Math.min(1,Math.max(0,(C2-g1)/450));if(g.faceSwap.value=1-(1-Z2)*(1-Z2)*(1-Z2),Y(),Z2<1)return requestAnimationFrame(c1);if(g.faceColourPrev.value===S1[0]){for(let P2 of S1)P2.dispose();g.faceColourPrev.value=g.faceMaskPrev.value=S}};requestAnimationFrame(c1)}if(g.faceRects.value===S){let g1=new Map(J1.ids.map((C2,Z2)=>[C2,Z2])),S1=new Float32Array(Z.length*20);for(let[C2,Z2]of Z.entries()){let P2=g1.get(Z2.id);if(P2!==void 0)S1.set(J1.rects.slice(P2*20,P2*20+20),C2*20)}let c1=new E1.DataTexture(S1,5,Z.length,E1.RGBAFormat,E1.FloatType);c1.needsUpdate=!0,g.faceRects.value=c1,g.faceAtlas.value.set(...J1.size),g.faceGutter.value=J1.gutter}g.faceColour.value=C,g.faceMask.value=y,g.faceSky.value=s||S,o(g.faceReady)}function i(C,y=!1){let s=C?B.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(y)s.SOLID=1;return new E1.ShaderMaterial({side:E1.DoubleSide,uniforms:g,defines:s,vertexShader:`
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
        ${q5}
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
        }`})}let d=i(!0),B1=i(!1),q1=i(!0,!0),v1=i(!1,!0);N0(B1),N0(v1);let f1=!1,K2=!1,B2=null;function O2(){if(K2||A1)return;K2=!0;let C=new E1.BufferGeometry;C.setAttribute("position",new E1.Float32BufferAttribute(new Float32Array(9),3)),C.setAttribute("tint",new E1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),C.setAttribute("owner",new E1.Float32BufferAttribute(new Float32Array(3),1)),C.setAttribute("roofNormal",new E1.Int8BufferAttribute(new Int8Array(12),4,!0));let y=new E1.Group;y.add(new E1.Mesh(C,v1),new E1.Mesh(C,q1));for(let s of y.children)s.frustumCulled=!1;i8(y,()=>{if(C.dispose(),A1)return;f1=!0,I1(),Y()})}let y1=()=>new Set(w.map((C)=>C.owner));function I1(){if(!f1)return;let C=y1(),y=new Set;for(let S1 of k1.keys())y.add(S1);let s=(S1,c1)=>{let C2=!y.has(S1)&&W[S1]===255,Z2=C2&&!C.has(S1)?v1:C2?b1(S1,c1):B1;if(!Array.isArray(Z2)&&c1.geometry.groups.length)c1.geometry.clearGroups(),c1.geometry.userData.splitKey=null;if(c1.material!==Z2){c1.material=Z2;let P2=Array.isArray(Z2)?B1:Z2;for(let w2 of c1.children)if(w2.material===B1||w2.material===v1)w2.material=P2}};for(let[S1,c1]of $2)s(S1,c1);let J1=t1?.requested();if(J1!=null&&t1.showing(J1))for(let S1 of t1.meshes())s(J1,S1);let g1=(S1)=>y.has(S1)||C.has(S1);if(B2)for(let[S1,c1]of i1.entries())w1(c1,B2[S1],g1);if(v)w1(v,null,g1,y.size+C.size)}let u=[q1,d];function w1(C,y,s,J1){let g1=C.geometry,S1=q1,c1=null,C2=y?y.some(s):J1>0;if(C2&&!r.size)S1=d;else if(C2){S1=u,c1=[];let Z2=(P2,w2)=>{let S2=r.get(P2);if(!S2||!S2[1])return;let V2=c1.at(-1);if(V2&&V2[2]===w2&&V2[0]+V2[1]===S2[0])V2[1]+=S2[1];else c1.push([S2[0],S2[1],w2])};if(y)for(let P2 of y)Z2(P2,s(P2)?1:0);else for(let P2 of r.keys())Z2(P2,s(P2)?1:0)}if(!c1&&!g1.groups.length){C.material=S1;return}if(g1.clearGroups(),c1)for(let[Z2,P2,w2]of c1)g1.addGroup(Z2,P2,w2);C.material=S1}function b1(C,y){let s=w.slice(0,8).filter((c1)=>c1.owner===C).map((c1)=>c1.box),J1=s.map((c1)=>c1.join(",")).join(";"),g1=y.geometry,S1=y.userData.split;if(S1?.key!==J1){let c1=g1.getAttribute("position").array,C2=g1.index?.array,Z2=C2?C2.length:g1.getAttribute("position").count,w2=[],S2=-1,V2=0,J8=(i2)=>{if(S2>=0&&S2<2&&i2>V2)w2.push([V2,i2-V2,S2])};for(let i2=0;i2<Z2/3;i2++){let A8=C2?C2[i2*3]*3:i2*9,H8=C2?C2[i2*3+1]*3:i2*9+3,V8=C2?C2[i2*3+2]*3:i2*9+6,d8=!0,X3=!1;for(let c2 of s){let l8=!1,Y3=!0;for(let Y8=0;Y8<3;Y8++){let R8=c1[A8+Y8],r2=c1[H8+Y8],e8=c1[V8+Y8];if(R8<c2[Y8]-0.01&&r2<c2[Y8]-0.01&&e8<c2[Y8]-0.01||R8>c2[Y8+3]+0.01&&r2>c2[Y8+3]+0.01&&e8>c2[Y8+3]+0.01)l8=!0;if(!(Math.min(R8,r2,e8)>c2[Y8]+0.01&&Math.max(R8,r2,e8)<c2[Y8+3]-0.01))Y3=!1}if(Y3){X3=!0;break}if(!l8)d8=!1}let r1=X3?S2===1?1:2:d8?0:1;if(r1!==S2)J8(i2*3),S2=r1,V2=i2*3}J8(Z2);let C8=[];for(let i2 of w2){let A8=i2[2]===0&&i2[1]<3000?[i2[0],i2[1],1]:i2,H8=C8.at(-1);if(H8&&H8[2]===A8[2]&&A8[0]-H8[0]-H8[1]<=(A8[2]===1?3000:0))H8[1]=A8[0]+A8[1]-H8[0];else C8.push([...A8])}S1=y.userData.split={key:J1,groups:C8,materials:S1?.materials||[v1,B1]}}if(g1.userData.splitKey!==J1||!g1.groups.length){g1.clearGroups();for(let[c1,C2,Z2]of S1.groups)g1.addGroup(c1,C2,Z2);g1.userData.splitKey=J1}return S1.materials}let x1=new E1.BufferGeometry;x1.setAttribute("position",new E1.Float32BufferAttribute(new Float32Array(9),3)),x1.setAttribute("tint",new E1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),x1.setAttribute("owner",new E1.Float32BufferAttribute(new Float32Array(3),1));let X2=new E1.Mesh(x1,d);X2.frustumCulled=!1,$.add(X2);let Y2,V1=null,l1=0,i1=[],$2=new Map,M2=new Map,$1=new E1.Vector3,Q1=new E1.Matrix4,F1=new E1.Frustum,u1=new E1.Frustum,J2=new E1.Frustum,Q2=new E1.Matrix4,e1=new E1.Vector3,N=new E1.Vector2,E=Z.map((C)=>new E1.Box3(new E1.Vector3(...C.bounds.slice(0,3)),new E1.Vector3(...C.bounds.slice(3)))),h=E.map((C)=>C.getSize(new E1.Vector3).length()),W1=new Map,H1=3,e=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),D1=new Set,t=[],o1=[],j1=new Set,A1=!1,G1=!1,H2=new Float64Array(Z.length),L=new Set,w=[],p=new Set;for(let C=0;C<Z.length;C++){let y=Z[C],s=Math.floor(y.origin[0]/180)+","+Math.floor(y.origin[2]/180);if(!M2.has(s))M2.set(s,[]);M2.get(s).push({index:C,origin:y.origin,count:y.count,offset:y.offset,retint:y.retint,bounds:y.bounds})}function T(C,y){let s=new E1.BufferGeometry;if(s.setAttribute("position",new E1.BufferAttribute(C.position,3)),s.setAttribute("tint",new E1.BufferAttribute(C.tint,4,!0)),s.setAttribute("owner",new E1.BufferAttribute(C.owner,1)),C.roof)s.setAttribute("roofNormal",new E1.BufferAttribute(C.roof,4,!0));if(C.index)s.setIndex(new E1.BufferAttribute(C.index,1));if(C.box&&C.box[0]<=C.box[3]){let g1=C.box;s.boundingBox=new E1.Box3(new E1.Vector3(g1[0],g1[1],g1[2]),new E1.Vector3(g1[3],g1[4],g1[5])),s.boundingSphere=s.boundingBox.getBoundingSphere(new E1.Sphere)}else i5(s,C.position);let J1=new E1.Mesh(s,y);if(J1.renderOrder=x8,y===d)J1.layers.enable(2),$.add(J1);else i8(J1,()=>{if(!J1.userData.gone)$.add(J1),Y()});return J1}let v=null,N1=!1;function P1(C,y,s){let J1=new E1.BufferGeometry;J1.setAttribute("position",new E1.BufferAttribute(C.position,3)),J1.setAttribute("tint",new E1.BufferAttribute(C.tint,4,!0)),J1.setAttribute("owner",new E1.BufferAttribute(C.owner,1));let g1=C.position;for(let[c1,[C2,Z2]]of y.entries()){let P2=new E1.BufferGeometry;for(let V2 of["position","tint","owner"])P2.setAttribute(V2,J1.getAttribute(V2));P2.setDrawRange(C2,Z2);let w2=P2.boundingBox=new E1.Box3;if(s&&Z2)w2.min.fromArray(s,c1*6),w2.max.fromArray(s,c1*6+3);else for(let V2=C2;V2<C2+Z2;V2++)w2.expandByPoint($1.set(g1[V2*3],g1[V2*3+1],g1[V2*3+2]));P2.boundingSphere=w2.getBoundingSphere(new E1.Sphere);let S2=new E1.Mesh(P2,d);S2.renderOrder=x8,S2.layers.enable(2),$.add(S2),i1.push(S2)}let S1=[...M2.values()];if(S1.length===y.length)B2=S1.map((c1)=>c1.map((C2)=>C2.index));if(s){J1.boundingBox=new E1.Box3;for(let c1 of i1)J1.boundingBox.union(c1.geometry.boundingBox);J1.boundingSphere=J1.boundingBox.getBoundingSphere(new E1.Sphere)}else J1.computeBoundingBox(),J1.computeBoundingSphere();v=new E1.Mesh(J1,d),v.renderOrder=x8,v.visible=!1,$.add(v);for(let c1 of L)z1(c1,!0);for(let c1 of new Set(w.map((C2)=>C2.owner)))m1(c1)}let X1=new Map,r=new Map;function R1(C=(y)=>Z[y].count){r.clear();let y=0;for(let s of M2.values())for(let J1 of s){let g1=C(J1.index);r.set(J1.index,[y,g1*3]),y+=g1*3}}R1();function M1(C,y){let[s,J1]=r.get(y);C.addUpdateRange(s*3,J1*3),C.needsUpdate=!0}function z1(C,y){if(!v)return;let s=v.geometry.getAttribute("position"),J1=s.array,[g1,S1]=r.get(C);if(y&&!X1.has(C)){if(!S1)return;X1.set(C,J1.slice(g1*3,(g1+S1)*3));for(let c1=g1+1;c1<g1+S1;c1++)J1.copyWithin(c1*3,g1*3,g1*3+3);M1(s,C)}else if(!y&&X1.has(C))J1.set(X1.get(C),g1*3),X1.delete(C),M1(s,C)}let T1=new Map;function m1(C){if(!v)return;let y=v.geometry.getAttribute("position"),s=y.array,J1=T1.get(C);if(J1)J1.idx.forEach((Z2,P2)=>s.set(J1.keep.subarray(P2*3,P2*3+3),Z2*3)),T1.delete(C);let g1=w.filter((Z2)=>Z2.owner===C).map((Z2)=>Z2.box),S1=[],[c1,C2]=r.get(C);if(g1.length)for(let Z2=c1;Z2<c1+C2;Z2+=3){let P2=(s[Z2*3]+s[Z2*3+3]+s[Z2*3+6])/3,w2=(s[Z2*3+1]+s[Z2*3+4]+s[Z2*3+7])/3,S2=(s[Z2*3+2]+s[Z2*3+5]+s[Z2*3+8])/3;if(g1.some((V2)=>P2>V2[0]&&P2<V2[3]&&w2>V2[1]&&w2<V2[4]&&S2>V2[2]&&S2<V2[5]))S1.push(Z2,Z2+1,Z2+2)}if(S1.length){let Z2=new Float32Array(S1.length*3);S1.forEach((P2,w2)=>Z2.set(s.subarray(P2*3,P2*3+3),w2*3));for(let P2=0;P2<S1.length;P2+=3){let w2=S1[P2]*3;for(let S2 of[S1[P2+1],S1[P2+2]])s.set(s.subarray(w2,w2+3),S2*3)}T1.set(C,{idx:S1,keep:Z2})}M1(y,C)}let U1=new Set,n1=0,E2=null,k1=new Map,D2=[];function F2(C,y){return C.elapsed=(C.elapsed||0)+(C.last===void 0?0:Math.min(50,Math.max(0,y-C.last))),C.last=y,C.elapsed}function G2(C){n1=0,D2.length=0,$.updateMatrixWorld();for(let[y,s]of k1){D2.push(E[y].clone().applyMatrix4($.matrixWorld));let J1=Math.min(1,F2(s,C)/(s.duration||200));if(W[y]=Math.round(s.from+(s.to-s.from)*J1),J1===1){if(k1.delete(y),!s.to&&$2.has(y))$2.get(y).visible=!1;s.done?.()}}if(G.needsUpdate=!0,I1(),Y.damage)Y.damage(D2);else Y();if(k1.size)n1=requestAnimationFrame(G2)}function R2(C,y,s=0){if(L.has(C))return;let J1=y?255:0;if(k1.get(C)?.to===J1||!k1.has(C)&&W[C]===J1)return;if(s&&!J1){if(k1.delete(C),W[C]=0,G.needsUpdate=!0,I1(),s>1)Y();return}if(k1.set(C,{from:W[C],to:J1,start:performance.now(),duration:200}),I1(),!n1)n1=requestAnimationFrame(G2)}function s1(){I1();for(let C of U1){let y=$2.get(C);if(y)y.visible=!t1.showing(C);let s=y||t1.showing(C)?255:0;R2(C,s!==0)}Y()}let t1=p5(Z,A,(C)=>T(C,B1),(C)=>{C.userData.gone=!0,$.remove(C),C.geometry.dispose()},s1);function z2(C){let y=$2.get(C);if(!y)return;y.userData.gone=!0,$.remove(y),y.geometry.dispose();for(let s of y.children)s.geometry.dispose();$2.delete(C),W[C]=0,G.needsUpdate=!0}function m2(){if(!K()||!G1||A1)return;while(D1.size<H1){let C=(J1)=>!$2.has(J1)&&!j1.has(J1)&&!D1.has(J1),y=t.find(C)??o1.find(C);if(y===void 0)return;D1.add(y);let s=Z[y];Y2.postMessage({key:y,url:B+"models/"+s.file+".bin.gz"+A,roofs:!0,glazing:!0,groups:[[{index:y,origin:s.origin,offset:0,count:s.detail,retint:s.retint}]]})}}function M8(C){if(A1||G1)return;if(++l1>=3){console.error(B+"campus.bin.gz",C),D();return}J.full=null,console.warn("Retrying overview",B,C),setTimeout(()=>{if(A1)return;J.reload().then((y)=>{V1={...V1,compressed:y},Y2.postMessage(V1)},(y)=>{console.error(B+"campus.bin.gz",y),D()})},c3(l1))}function x2(){if(J.worker?.failed)J.worker.terminate();Y2=J.worker&&!J.worker.failed?J.worker:new Worker(W7),J.worker=null,Y2.onmessage=b2,Y2.onerror=(C)=>{if(C.preventDefault?.(),Y2.terminate(),A1)return;if(++f2>=3){console.error("Geometry worker",B,C.message),D();return}setTimeout(()=>{if(A1)return;if(x2(),D1.clear(),!G1&&V1)Y2.postMessage(V1);else m2();if(_8&&!b8)K3.then(_1)},c3(f2))}}let f2=0;function b2({data:C}){if(A1)return;if(C.error){if(C.key==="base"){M8(C.error);return}if(C.key==="full"){A2(C.error);return}let y=C.key,s=(W1.get(y)||0)+1;if(W1.set(y,s),j1.add(y),D1.delete(y),s<3)setTimeout(()=>{j1.delete(y),m2()},s*1200);m2();return}if(C.batch){if(C.key==="base")$.remove(X2),x1.dispose();if(C.key==="full"){_2(C);return}if(C.key==="base"&&C.counts)R1((y)=>C.counts[y]);if(C.key==="base"&&C.ranges)P1(C.batch,C.ranges,C.boxes);else if(C.key==="base"){let y=T(C.batch,d);i1.push(y)}else if(t.includes(C.key)||o1.includes(C.key)){let y=t.includes(C.key),s=T(C.batch,B1);if($2.set(C.key,s),s.visible=y&&!t1.showing(C.key),y)R2(C.key,!0);let J1=n5(Z[C.key],C.key,B);if(J1){let g1=new E1.Mesh(J1,B1);g1.renderOrder=x8,s.add(g1)}I1()}Y()}if(C.done){if(C.key==="full")return;if(C.key==="base"){if(!G1)G1=!0,U(),O2();if(J.full&&!_8)_8=!0,K3.then(_1)}else D1.delete(C.key);m2()}}let _8=!1,b8=!1,K1=0;function _1(){if(A1)return;J.full().then((C)=>{if(!A1)Y2.postMessage({key:"full",compressed:C,groups:[...M2.values()],merged:!0})},A2)}function A2(C){if(A1)return;if(++K1<3)setTimeout(_1,c3(K1));else console.warn("Full overview",B,C?.message||C)}function _2({batch:C,ranges:y,boxes:s}){if(A1||!C||b8)return;b8=!0;for(let J1 of i1)$.remove(J1),J1.geometry.dispose();if(i1.length=0,v)$.remove(v),v.geometry.dispose(),v=null;X1.clear(),T1.clear(),R1(),P1(C,y,s),v.visible=N1;for(let J1 of i1)J1.visible=!N1;I1(),Y()}x2(),J.geometry.then(({blob:C,error:y})=>{if(y){console.error("Overview geometry",B,y),D();return}V1={key:"base",compressed:C,groups:[...M2.values()],merged:!0},Y2.postMessage(V1)});let I2=E.reduce((C,y)=>C.union(y),new E1.Box3),q2=null;function k2(){return q2??=J.appearance().then((C)=>{if(!C||A1)return;if(_){for(let y of C.atlas.textures)y.dispose();return}f(C.atlas),_=C.full,Y()}),q2}J.geometry=null;let d2=!1;function e2(){if(d2||!E2||A1)return;d2=!0,queueMicrotask(()=>{if(d2=!1,!A1)L8.update(...E2)})}let L8={inView(C){return C.updateMatrixWorld(),F1.setFromProjectionMatrix(Q1.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse)),F1.intersectsBox(I2)},requestAppearance:k2,surfaces(){return v?{position:v.geometry.getAttribute("position").array,owner:v.geometry.getAttribute("owner").array,models:Z}:null},setWide(C){if(N1=C,!v||v.visible===C)return;v.visible=C;for(let y of i1)y.visible=!C},shadowPass(C){if(!v)return;if(N1){if(C)v.layers.enable(2);else v.layers.disable(2);return}v.visible=C;for(let y of i1)y.visible=!C;if(C)v.layers.enable(2);else v.layers.disable(2)},update(C,y,s,J1){if(E2=[C,y,s,J1],Q1.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),F1.setFromProjectionMatrix(Q1),!q2&&F1.intersectsBox(I2))k3.then(k2);let g1=s/Math.max(1,y.clientHeight);if(G1&&g1<1.5)V(F1);if($1.copy(e1).project(C),e1.copy(C.position),Math.hypot($1.x,$1.y)<2)N.set(-$1.x,-$1.y);else N.set(0,0);if(N.lengthSq()>0.000001)N.normalize();Q2.makeScale(0.5555555555555556,0.5555555555555556,1),Q2.elements[12]=-N.x*0.35,Q2.elements[13]=-N.y*0.35,u1.setFromProjectionMatrix(Q2.multiply(Q1));let S1=[],c1=[];for(let r1=0;r1<Z.length;r1++){let c2=Z[r1];if(L.has(r1)||p.has(r1)||!u1.intersectsBox(E[r1]))continue;let l8=h[r1]*y.clientHeight/s,Y3=U1.has(r1),Y8=c2.id===J1;if(l8<(Y3?58:62)&&!Y8)continue;$1.fromArray(c2.origin).project(C);let R8=Math.hypot($1.x,$1.y);if(!F1.intersectsBox(E[r1])){c1.push([l8/(1+0.8*R8)*(1+0.6*Math.max(0,($1.x*N.x+$1.y*N.y)/Math.max(R8,0.001))),r1]);continue}S1.push([Y8?1/0:l8,r1,Y3])}S1.sort((r1,c2)=>c2[0]-r1[0]),c1.sort((r1,c2)=>c2[0]-r1[0]);let{triangleBudget:C2,nearModels:Z2,textureSize:P2}=p2(),w2=P2>=1024;t=[];let S2=0;if(e)S1.length=c1.length=0;for(let[,r1]of S1){if(t.length&&(S2+Z[r1].detail>C2||t.length>=Z2))continue;t.push(r1),S2+=Z[r1].detail}o1=[];let V2=0;for(let[,r1]of c1){if(o1.length>=Z2/2||V2+Z[r1].detail>C2*0.5)break;o1.push(r1),V2+=Z[r1].detail}let J8=new Set(t);if(U1=J8,w2&&G1&&!_&&Date.now()>=c)c=1/0,G3.then(()=>E0(B,A,"","low")).then((r1)=>{if(A1)return;f(r1),_=!0,Y()}).catch(()=>{c=Date.now()+30000});if(G1&&!O)O=!0,G3.then(()=>{if(A1)return;let r1=C5();if(r1.albedo!=="materials-preview")l(r1.albedo,"art/3d/"+r1.albedo+".webp",(c2)=>{g.palette.value=c2});if(r1.normal)l(r1.normal,"art/3d/"+r1.normal+".webp",(c2)=>{g.paletteNormal.value=c2,o(g.paletteDetail)})});if(G1&&m&&!g.masonryReady.value&&!z)z=!0,G3.then(()=>x3("campus-masonry")).then((r1)=>{if(A1)return;g.masonry.value=r1,o(g.masonryReady),Y()}).catch(()=>{}).finally(()=>{z=!1});let C8=null,i2=1/0;if(g1<0.125)for(let r1 of t){if(!Z[r1].parts)continue;$1.fromArray(Z[r1].origin).project(C);let c2=Z[r1].id===J1?0:Math.hypot($1.x,$1.y)*(t1.showing(r1)?0.8:1);if(c2<0.9&&c2<i2)i2=c2,C8=r1}t1.update(C8);let A8=performance.now(),H8=new Set(o1);for(let r1 of t)H2[r1]=A8;let V8=[...$2.keys()].filter((r1)=>!J8.has(r1)&&!k1.has(r1)).sort((r1,c2)=>H8.has(c2)-H8.has(r1)||H2[c2]-H2[r1]),d8=0,X3=C2*(X8.tier==="low"?0.6:1);for(let r1 of V8)if((d8+=Z[r1].detail)>X3)z2(r1);Q2.makeScale(0.7407407407407407,0.7407407407407407,1),J2.setFromProjectionMatrix(Q2.multiply(Q1));for(let[r1,c2]of $2){let l8=J8.has(r1)||F1.intersectsBox(E[r1])?0:J2.intersectsBox(E[r1])?2:1;R2(r1,J8.has(r1),l8),c2.visible=(J8.has(r1)||W[r1]>0)&&!t1.showing(r1)}m2()},inspect(C){let y=Z.findIndex((s)=>s.id===C);return{index:y,replaced:L.has(y),mask:W[y],near:$2.has(y),nearVisible:$2.get(y)?.visible,parts:t1.showing(y),partMeshes:t1.meshes().length,desired:t.includes(y),ahead:o1.includes(y),pending:[...D1]}},debugLevel(C){for(let[y,s]of $2)W[y]=C===null?U1.has(y)?255:0:C,s.visible=W[y]>0&&!t1.showing(y);k1.clear(),G.needsUpdate=!0,I1(),Y()},streaming(){let C=(y)=>[...y].map((s)=>Z[s].id);return{atlas:_?"full":g.faceReady.value>0?"preview":"none",desired:C(t),ahead:C(o1),near:C($2.keys()),pending:C(D1),failed:C(j1),triangles:t.reduce((y,s)=>y+Z[s].detail,0),inView:Z.map((y,s)=>[y.id,u1.intersectsBox(E[s]),F1.intersectsBox(E[s]),Math.round(h[s]*E2[1].clientHeight/E2[2]),y.detail,W[s],L.has(s),y.file,y.bounds.map((J1)=>Math.round(J1))]).filter((y)=>y[2]).map((y)=>y.join("|"))}},level(C){let y=Z.findIndex((s)=>s.id===C);if(y<0||L.has(y)||k1.has(y)||t1.showing(y)||t1.requested()===y)return null;return W[y]===255&&$2.get(y)?.visible?"near":W[y]===0?"far":null},yieldTo(C){let y=Z.findIndex((s)=>s.id===C);if(y<0||p.has(y))return;p.add(y),e2()},replace(C,y,s=0){let J1=Z.findIndex((S1)=>S1.id===C);if(J1<0)return!1;p.delete(J1);let g1=y&&s?L8.level(C):null;if(g1){if(L.add(J1),t=t.filter((S1)=>S1!==J1),U1.delete(J1),g1==="far")z2(J1);if(g1==="near")z1(J1,!0),k1.set(J1,{from:255,to:0,start:performance.now(),duration:s,done:()=>{if(L.has(J1))z2(J1),W[J1]=255,G.needsUpdate=!0,I1()}});else k1.set(J1,{from:0,to:255,start:performance.now(),duration:s,done:()=>{if(L.has(J1))z1(J1,!0),I1()}});if(I1(),!n1)n1=requestAnimationFrame(G2);return Y(),e2(),!0}if(y){if(L.add(J1),k1.delete(J1),t=t.filter((S1)=>S1!==J1),U1.delete(J1),z2(J1),W[J1]=255,t1.showing(J1)||t1.requested()===J1)t1.update(null);z1(J1,!0)}else L.delete(J1),k1.delete(J1),W[J1]=0,z1(J1,!1);return G.needsUpdate=!0,I1(),Y(),e2(),!0},clip(C,y,s){let J1=Z.findIndex((g1)=>g1.id===C);if(J1<0)return!1;if(w=w.filter((g1)=>g1.owner!==J1||!y.includes(g1.box)),s)for(let g1 of y)w.push({owner:J1,box:g1});if(w.length>8)console.warn("Too many clip boxes",w.length);return w.slice(0,8).forEach((g1,S1)=>{g.clipLo.value[S1].fromArray(g1.box,0),g.clipHi.value[S1].fromArray(g1.box,3),g.clipOwner.value[S1]=g1.owner}),g.clipCount.value=Math.min(8,w.length),m1(J1),I1(),Y(),!0},pick(C){let y=C.intersectObjects([...$2.values()].filter((s)=>s.visible).concat(t1.meshes(),i1),!1);for(let s of y){let J1=s.object.geometry.getAttribute("owner").getX(s.face.a);if((s.object===v||i1.includes(s.object))&&W[J1])continue;return{id:Z[J1].id,distance:s.distance}}}};return L8}function N7($,J,Y,U,D){let X=Math.ceil(2*U/1.5),B=J-U,K=Y-U,H=new Float32Array(X*X).fill(-1e4),M=new Float32Array(X*X).fill(-1e4),A=new Float32Array(X*X).fill(1e4),Z=(W,G)=>[Math.floor((W-B)/1.5),Math.floor((G-K)/1.5)],V=(W,G,R,F,S,P)=>{let[I,j]=Z(W,G),[q,z]=Z(R,F);for(let O=Math.max(0,j);O<=Math.min(X-1,z);O++)for(let m=Math.max(0,I);m<=Math.min(X-1,q);m++){if(P&&!P(B+(m+0.5)*1.5,K+(O+0.5)*1.5))continue;let g=O*X+m;if(S>H[g])H[g]=S}};for(let{position:W,owner:G,models:R}of $.meshes){let F=new Uint8Array(R.length);R.forEach((S,P)=>{if(D.has(S.id))F[P]=1});for(let S=0;S+8<W.length;S+=9){let P=W[S],I=W[S+2],j=W[S+3],q=W[S+5],z=W[S+6],O=W[S+8],m=Math.min(P,j,z),g=Math.max(P,j,z),n=Math.min(I,q,O),Z1=Math.max(I,q,O);if(g<B||m>B+X*1.5||Z1<K||n>K+X*1.5)continue;if(F[G[S/3]])continue;let b=(j-P)*(O-I)-(z-P)*(q-I);if(Math.abs(b)<0.0001)continue;let x=Math.max(W[S+1],W[S+4],W[S+7]);if(g-m<1.5&&Z1-n<1.5){V(m,n,g,Z1,x);continue}let l=Math.sign(b);V(m,n,g,Z1,x,(_,c)=>l*((j-P)*(c-I)-(_-P)*(q-I))>=-0.6&&l*((z-j)*(c-q)-(_-j)*(O-q))>=-0.6&&l*((P-z)*(c-O)-(_-z)*(I-O))>=-0.6)}}for(let{id:W,bounds:G}of $.boxes||[]){if(D.has(W))continue;let R=(G[3]-G[0])*0.08,F=(G[5]-G[2])*0.08;V(G[0]+R,G[2]+F,G[3]-R,G[5]-F,G[4])}for(let[W,G,R,F,S]of $.trees||[]){if(Math.abs(W-J)>U+S||Math.abs(G-Y)>U+S)continue;let[P,I]=Z(W-S,G-S),[j,q]=Z(W+S,G+S);for(let z=Math.max(0,I);z<=Math.min(X-1,q);z++)for(let O=Math.max(0,P);O<=Math.min(X-1,j);O++){let m=B+(O+0.5)*1.5-W,g=K+(z+0.5)*1.5-G;if(m*m+g*g>S*S)continue;let n=z*X+O;M[n]=Math.max(M[n],R),A[n]=Math.min(A[n],F)}}return{n:X,x0:B,z0:K,solid:H,crown:M,crownLow:A}}function F3($,J,Y,U,D=!0,X=null){let B=Math.PI/180,K=Math.cos(U*B),H=[Math.sin(Y*B)*K,Math.sin(U*B),Math.cos(Y*B)*K],[M,A,Z,V,W,G]=J,R=Math.max(1,W-A),F=[],S=(b,x,l,_,c,o)=>{let f=b*H[0]+x*H[2];if(f<0.12)return;for(let i=0;i<5;i++)for(let[d,B1]of[[0,2],[0.3,1.2],[0.65,0.7]]){let q1=(i+0.5)/5,v1=Math.min(1.5,R*0.3);F.push([l+(c-l)*q1+b*0.6,A+v1+(R-v1)*d*0.9,_+(o-_)*q1+x*0.6,f*B1])}};S(0,1,M,G,V,G),S(0,-1,M,Z,V,Z),S(1,0,V,Z,V,G),S(-1,0,M,Z,M,G);for(let b=0;b<3;b++)for(let x=0;x<3;x++)F.push([M+(V-M)*(b+0.5)/3,W+0.3,Z+(G-Z)*(x+0.5)/3,0.35]);if(X)for(let b of[-3,0,3])for(let x of[1.2,3.5,Math.min(R,8)]){let l=X[0]+H[2]*b+H[0]*0.8,_=X[1]-H[0]*b+H[2]*0.8;F.push([l,A+x,_,3])}let{n:P,x0:I,z0:j,solid:q,crown:z,crownLow:O}=$,m=-1e4;for(let b=0;b<q.length;b++){if(q[b]>m)m=q[b];if(z[b]>m)m=z[b]}let g=1.0499999999999998/Math.max(0.2,Math.hypot(H[0],H[2])),n=0,Z1=0;for(let[b,x,l,_]of F){let c=0;for(let o=g;;o+=g){let f=b+H[0]*o,i=x+H[1]*o,d=l+H[2]*o;if(i>m)break;let B1=Math.floor((f-I)/1.5),q1=Math.floor((d-j)/1.5);if(B1<0||q1<0||B1>=P||q1>=P)break;let v1=q1*P+B1;if(i<q[v1]+2){c=1;break}if(D&&i<z[v1]&&i>O[v1]){if(c+=0.3,c>=1){c=1;break}}}n+=c*_,Z1+=_}return Z1?n/Z1:0}var d3=35,l3=20,L0=14,C0=24;function M7($,J,Y,U,{turn:D=!0,maxPitch:X=d3,turnLimit:B=45,trees:K=!0,entrance:H=null}={}){let M=D?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((V)=>Math.abs(V)<=B):[0],A=[U];for(let V=Math.ceil((U+1)/5)*5;V<=X;V+=5)A.push(V);let Z={azimuth:Y,pitch:U,hidden:F3($,J,Y,U,K,H),cost:0};if(Z.cost=Z.hidden,Z.hidden<0.08)return Z;for(let V of M)for(let W of A){if(!V&&W===U)continue;let G=F3($,J,Y+V,W,K,H),R=G+0.0045*Math.abs(V)+0.006*(W-U);if(R<Z.cost)Z={azimuth:Y+V,pitch:W,hidden:G,cost:R}}return Z}function U7($,J,Y,{entrance:U=null,aspect:D=1,free:X=1,shift:B=0,low:K=0.22,extent:H=0,least:M=22,wall:A=0,roof:Z=1,over:V=Z}={}){let W=J*Math.PI/180,G=Y*Math.PI/180,R=Math.sin(W),F=Math.cos(W),S=Math.cos(W),P=-Math.sin(W),I=($[0]+$[3])/2,j=($[2]+$[5])/2,q=($[3]-$[0])/2,z=($[5]-$[2])/2,O=I,m=j;if(U)[O,m]=U;else if(Math.max(q,z)>10.5){let K2=0.92*Math.min(Math.abs(R)>0.001?q/Math.abs(R):1e9,Math.abs(F)>0.001?z/Math.abs(F):1e9);O=I+R*K2,m=j+F*K2}let g=0,n=0,Z1=0;for(let K2 of[$[0],$[3]])for(let B2 of[$[2],$[5]])for(let O2 of[$[1],$[4]]){let y1=K2-O,I1=B2-m,u=y1*S+I1*P;g=Math.min(g,u),n=Math.max(n,u),Z1=Math.max(Z1,-(y1*R+I1*F)*Math.sin(G)+(O2-$[1])*Math.cos(G))}let x=1.08*Math.min(n-g,U?90:1e9)/Math.max(D,0.8),l=Z1/((0.47+K)*X),_=H||Math.max(M,x,Math.min(l,1.5*Math.max(x,40)*Math.max(1,0.75/X))),c=(A||$[4]-$[1])*Math.cos(G),o=Math.max(0,Z1-c),f=B-K*X,i=(K2)=>Math.max(0,(0.5-f)*K2-c)/K2,B1=[((K2)=>Math.min(o/K2,i(K2)))(_),i(_)];if(B1[0]>V){if(_=Math.max(M,Math.min(_,c/Math.max(0.05,0.5-f-Z))),i(_)>Z)f=Math.min(B+0.08,0.5-Z-c/_)}let q1=_*D,v1=Math.max(-q1/6,Math.min(q1/6,(g+n)/2)),f1=-f*_/Math.max(0.2,Math.sin(G));return{target:[O-R*f1+S*v1,$[1],m-F*f1+P*v1],extent:_,entrance:[O,m],width:n-g,roof:[...B1,i(_)]}}import*as n2 from"three";function G7([$,J,Y,U,D,X],B){let K=-U,H=Y,M=B($,J),A=D/2,Z=Math.max(2,Math.round(D/3.6)),V=[];for(let W=0;W<=Z;W++){let G=-A+0.15+(D-0.3)*W/Z;for(let R of[-1,1]){let F=R*(X/2-0.25),S=$+Y*G+K*F,P=J+U*G+H*F;V.push([S,Math.min(M,B(S,P)-0.03),P,G,F])}}return V}var D7={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},P3=48,Z3=0.9,o3=1.12,g6=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],I7=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],v6=[0.25,0.2,0.06,0.24,0.28,0.1],T0={...C1,bikeExtras:{value:1},bikeScale:{value:0.05}},x6=`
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
}`,b6=`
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
}`;function f6(){let $=[],J=[],Y=[],U=[];function D(W,G,R,F,S,P,I){let j=[W,G,R,F];for(let q of[0,1,2,0,2,3])$.push(...j[q]),J.push(...S),U.push(P),Y.push(...I?I[q]:[0,0])}D([-Z3,0,0],[Z3,0,0],[Z3,o3,0],[-Z3,o3,0],[0,0,1],0,[[-Z3,0],[Z3,0],[Z3,o3],[-Z3,o3]]);let X=0.31,B=1.01;D([X-0.02,B,-0.28],[X+0.02,B,-0.28],[X+0.02,B,0.28],[X-0.02,B,0.28],[0,1,0],1),D([X+0.02,B-0.025,-0.28],[X+0.02,B-0.025,0.28],[X+0.02,B+0.005,0.28],[X+0.02,B+0.005,-0.28],[1,0,0],1),D([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let K=0.47,H=0.79,M=0.8,A=0.99,Z=0.17;D([K,M,-Z],[H,M,-Z],[H,A,-Z],[K,A,-Z],[0,0,-1],3),D([H,M,Z],[K,M,Z],[K,A,Z],[H,A,Z],[0,0,1],3),D([H,M,-Z],[H,M,Z],[H,A,Z],[H,A,-Z],[1,0,0],3),D([K,M,Z],[K,M,-Z],[K,A,-Z],[K,A,Z],[-1,0,0],3),D([K,M,-Z],[K,M,Z],[H,M,Z],[H,M,-Z],[0,1,0],3);let V=new n2.InstancedBufferGeometry;return V.setAttribute("position",new n2.Float32BufferAttribute($,3)),V.setAttribute("normal",new n2.Float32BufferAttribute(J,3)),V.setAttribute("uv",new n2.Float32BufferAttribute(Y,2)),V.setAttribute("part",new n2.Float32BufferAttribute(U,1)),V}function y6($,J){let Y=[],U=[],D=[],X=[0.3,0.72,0.74],B=[0.17,0.55,0.47];for(let[H,M,A,Z,V,W]of $){let G=-Z,R=A,F=J(H,M),I=(b,x,l)=>[H+A*b+G*x,F+l,M+Z*b+R*x],j=(b)=>2.3+0.55*Math.cos(Math.PI*b/W),q=(b,x,l,_)=>{let c=[x[0]-b[0],x[1]-b[1],x[2]-b[2]],o=[l[0]-b[0],l[1]-b[1],l[2]-b[2]],f=[c[1]*o[2]-c[2]*o[1],c[2]*o[0]-c[0]*o[2],c[0]*o[1]-c[1]*o[0]],i=Math.hypot(...f)||1;if(f[1]<0)f.forEach((d,B1)=>f[B1]=-f[B1]);for(let d of[b,x,l])Y.push(...d),U.push(..._),D.push(f[0]/i,f[1]/i,f[2]/i)},z=(b,x,l,_,c)=>{q(b,x,l,c),q(b,l,_,c)},O=V/2,m=6,g=[...Array(7)].map((b,x)=>-W/2+W*x/6);for(let b=0;b<6;b++){let[x,l]=[g[b],g[b+1]];z(I(-O,x,j(x)),I(O,x,j(x)),I(O,l,j(l)),I(-O,l,j(l)),X)}let n=Math.max(2,Math.round(V/3.6)),Z1=G7([H,M,A,Z,V,W],J);for(let b=0;b<=n;b++){let x=-O+0.15+(V-0.3)*b/n;for(let l of[0,1]){let[,_,,,c]=Z1[2*b+l],o=_-F;z(I(x-0.045,c,o),I(x+0.045,c,o),I(x+0.045,c,j(c)),I(x-0.045,c,j(c)),B),z(I(x,c-0.045,o),I(x,c+0.045,o),I(x,c+0.045,j(c)),I(x,c-0.045,j(c)),B)}for(let l=0;l<6;l++){let[_,c]=[g[l],g[l+1]];z(I(x-0.04,_,j(_)-0.12),I(x+0.04,_,j(_)-0.12),I(x+0.04,c,j(c)-0.12),I(x-0.04,c,j(c)-0.12),B)}}for(let b of[-1,1]){let x=b*(W/2-0.25);z(I(-O,x,j(x)-0.2),I(O,x,j(x)-0.2),I(O,x,j(x)-0.02),I(-O,x,j(x)-0.02),B)}}let K=new n2.BufferGeometry;return K.setAttribute("position",new n2.Float32BufferAttribute(Y,3)),K.setAttribute("color",new n2.Float32BufferAttribute(U,3)),K.setAttribute("normal",new n2.Float32BufferAttribute(D,3)),K.computeBoundingSphere(),K}var u6=()=>new n2.ShaderMaterial({uniforms:C1,vertexColors:!0,side:n2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${$8}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function n3($){let J=Math.sin($*12.9898)*43758.5453;return J-Math.floor(J)}function _7($,J,Y,U){let D=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",X=new n2.Group;X.name="street-life",$.add(X);let B=null,K=!1,H=null,M=null,A=null,Z=null,V=!1,W=null,G="",R=()=>D?null:D7[X8.tier];function F(){if(K||B||!R())return;K=!0,fetch("art/environment/street-life.json").then((q)=>{if(!q.ok)throw Error("street-life");return q.json()}).then((q)=>{if(B=q,S(),W)j(...W)}).catch((q)=>{K=!1,console.warn("Street life",q)})}function S(){let q=[],z=[],O=[],m=[],g=[];for(let[l,_,c,o,f,i,d,B1,q1]of B.rows){let v1=v6[i]??0.25;for(let f1=0;f1<f;f1++){let K2=n3(B1*31.7+f1*7.13+l*0.01);if(K2>d)continue;let B2=n3(K2*91.3+f1),O2=n3(B2*57.1+B1),y1=l+c*f1*B.pitch+(O2-0.5)*0.08,I1=_+o*f1*B.pitch,u=q1+(B2-0.5)*0.32+(O2<0.08?Math.PI:0),w1=(B2-0.5)*0.24,b1=y1+Math.cos(q1)*w1,x1=I1+Math.sin(q1)*w1;q.push(b1),z.push(x1),O.push(Y(b1,x1)),m.push(u);let X2=n3(B1*3.1+Math.floor(f1/6)*17.7),Y2=X2<v1,V1=Y2?g6[Math.floor(X2/v1*3)%3]:I7[Math.floor(B2*I7.length*0.999)];g.push(Math.round(V1[0]*255),Math.round(V1[1]*255),Math.round(V1[2]*255),Y2||B2>0.62?255:0)}}H={px:Float32Array.from(q),pz:Float32Array.from(z),py:Float32Array.from(O),yaw:Float32Array.from(m),colour:Uint8Array.from(g),count:q.length},M=new Map;for(let l=0;l<H.count;l++){let _=Math.floor(H.px[l]/P3)+","+Math.floor(H.pz[l]/P3);if(!M.has(_))M.set(_,[]);M.get(_).push(l)}let n=f6(),Z1=D7.high.count,b=new n2.InstancedBufferAttribute(new Float32Array(Z1*4),4),x=new n2.InstancedBufferAttribute(new Uint8Array(Z1*4),4,!0);if(b.setUsage(n2.DynamicDrawUsage),x.setUsage(n2.DynamicDrawUsage),n.setAttribute("iPose",b),n.setAttribute("iColor",x),n.instanceCount=0,A=new n2.Mesh(n,new n2.ShaderMaterial({uniforms:T0,vertexShader:x6,fragmentShader:b6,side:n2.DoubleSide})),A.frustumCulled=!1,A.visible=!1,X.add(A),B.sheds.length)Z=new n2.Mesh(y6(B.sheds,Y),u6()),Z.layers.enable(2),X.add(Z);I()}function P(q){if(!B||V===q)return;V=q;for(let z of B.hide)for(let O of J)if(O.architecture?.replace(z,q))break}function I(){let q=R();if(Z)Z.visible=!!q;if(P(!!q),!q&&A)A.visible=!1;G="",U()}function j(q,z){W=[q.clone(),z];let O=R();if(!O){if(A?.visible)A.visible=!1,U();return}if(!B){F();return}let m=z/Math.max(320,innerHeight);if(T0.bikeScale.value=m,z>O.span||m>0.12){if(A.visible)A.visible=!1,U();return}T0.bikeExtras.value=O.extras&&z<260?1:0;let g=z*1.35+20,n=g*0.2,Z1=[Math.round(q.x/n),Math.round(q.z/n),Math.round(Math.log2(z)*4),O.count].join("/");if(Z1===G){if(!A.visible)A.visible=!0,U();return}G=Z1;let b=[],x=Math.floor((q.x-g)/P3),l=Math.floor((q.x+g)/P3),_=Math.floor((q.z-g)/P3),c=Math.floor((q.z+g)/P3);for(let B1=x;B1<=l;B1++)for(let q1=_;q1<=c;q1++){let v1=M.get(B1+","+q1);if(!v1)continue;for(let f1 of v1){let K2=Math.hypot(H.px[f1]-q.x,H.pz[f1]-q.z);if(K2<g)b.push(K2,f1)}}let o=[];for(let B1=0;B1<b.length;B1+=2)o.push(B1);if(o.length>O.count)o=o.sort((B1,q1)=>b[B1]-b[q1]).slice(0,O.count);let f=A.geometry,i=f.attributes.iPose,d=f.attributes.iColor;o.forEach((B1,q1)=>{let v1=b[B1+1];i.array.set([H.px[v1],H.py[v1],H.pz[v1],H.yaw[v1]],q1*4),d.array.set(H.colour.subarray(v1*4,v1*4+4),q1*4)}),f.instanceCount=o.length,i.clearUpdateRanges(),d.clearUpdateRanges(),i.addUpdateRange(0,o.length*4),d.addUpdateRange(0,o.length*4),i.needsUpdate=d.needsUpdate=!0,A.visible=o.length>0,U()}return N8(()=>{if(B)I();else F();if(W)j(...W)}),F(),{group:X,update:j,stats:()=>({loaded:!!B,bikes:H?.count||0,shown:A?.visible?A.geometry.instanceCount:0,sheds:B?.sheds.length||0})}}async function F$($,J,Y,U){let D=()=>$.isConnected,X=(Q)=>$.querySelector("#"+Q),B=X("orbit-status"),K=X("view"),H=X("view")?.querySelector(".sky-wash"),M=X("orbit-canvas"),A=X("place"),Z=U2.MathUtils.clamp,V=U2.MathUtils.degToRad,W=U2.MathUtils.radToDeg,G={clientWidth:0,clientHeight:0};function R(){G.clientWidth=K.clientWidth,G.clientHeight=K.clientHeight}R();let F=new URLSearchParams(location.search).get("pixel")==="1",S=window.CAMPUS,P=new Map([...window.PKU_BUILDINGS,...S.landscapes,...S.places].map((Q)=>[Q.id,Q])),I=new U2.Raycaster,j=new U2.Vector2,q;function z(Q){Y?.(!1,Q)}let O=(Q)=>j8(Q,{tries:2,onRetry:(k,a)=>console.warn("Retrying map data",a,k?.message||k)}),m=u2("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:G8}),g=[F0("art/3d/",m),O(()=>Y0()),u2("data/heritage-trees.json",{fetcher:G8}),u2("data/map-names.json",{fetcher:G8}),O(()=>Y0("art/tsinghua/")),F0("art/tsinghua/",T3("catalog")),T3("places"),u2("art/environment/scene.json?v=20261203s",{fetcher:G8}),u2("art/environment/water-tiles.json",{fetcher:G8}),O(()=>w5())],n=0,[Z1,b,x,l,_,c,o,f,i,d]=await Promise.all(g.map((Q)=>Q.then((k)=>{return U?.(30+Math.round(36*++n/g.length),"正在载入地形与道路"),k})));Promise.all([Z1.geometry,c.geometry]).then(J5);let B1=Z1.catalog,q1=c.catalog,v1=(Q,k)=>Q>=b.info.bounds[0]&&k>=b.info.bounds[1]&&Q<=b.info.bounds[2]&&k<=b.info.bounds[3],f1={...b,info:{...b.info,labels:[...b.info.labels,..._.info.labels]},height:(Q,k)=>v1(Q,k)?b.height(Q,k):_.height(Q,k),set:(Q,k)=>{b.set(Q,k),_.set(Q,k)}};for(let Q of o)if(!P.has(Q.id))P.set(Q.id,{...Q,campus:"thu"});for(let Q of l){let k=P.get(Q.id);P.set(Q.id,{...k,...Q,name:Q.guide?Q.name:k?.name||Q.name,aliases:[...new Set([...Q.aliases||[],Q.name,k?.name].filter(Boolean))]})}C7(P),P.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let K2={...L7,...P7(B1)};B1.models=B1.models.filter((Q)=>!K2[Q.id]);for(let Q of Object.keys(K2))P.delete(Q);for(let[Q,k]of[[B1,b],[q1,_]])for(let a of Q.models){let O1=b0(a,k);a.origin[1]+=O1,a.bounds[1]+=O1,a.bounds[4]+=O1}try{q=await j8(()=>new U2.WebGLRenderer({canvas:M,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(Q){throw Object.assign(Error("WebGL initialization failed",{cause:Q}),{code:"graphics"})}E7(q.getContext());let B2=F&&new URLSearchParams(location.search).get("bake")==="1";if(B2)for(let Q of I3)Object.assign(p2(Q),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(B2)i3("high","override");q.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let O2=new U2.WebGLRenderTarget(1,1);X5((Q)=>{let k=q.getRenderTarget();q.setRenderTarget(O2);try{return q.compileAsync(Q,I1,y1)}finally{q.setRenderTarget(k)}});let y1=new U2.Scene;y1.background=new U2.Color(15197654);let I1=new U2.OrthographicCamera(-100,100,100,-100,0.1,1e4),u=new V0(I1,M);function w1(Q){u.mouseButtons.LEFT=Q?U2.MOUSE.ROTATE:U2.MOUSE.PAN,u.mouseButtons.RIGHT=U2.MOUSE.ROTATE,X("pan-mode").setAttribute("aria-pressed",String(!Q)),X("rotate-mode").setAttribute("aria-pressed",String(Q));let k=F?"拖动平移":Q?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",a=F?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";K.setAttribute("aria-label",(F?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?a:k+"。滚轮缩放。")),$.querySelector(".hint").textContent=k+"　/　滚轮缩放　/　点击建筑定位"}X("pan-mode").onclick=()=>w1(!1),X("rotate-mode").onclick=()=>w1(!0),w1(!1),u.minPolarAngle=V(25),u.maxPolarAngle=V(70),u.screenSpacePanning=!1,u.enableDamping=!1,u.rotateSpeed=0.65,u.zoomSpeed=1.05,u.zoomToCursor=!0;let b1=new Map([...B1.models,...q1.models].map((Q)=>[Q.id,Q]));for(let Q of P.values()){let k=Q.members?.map((a)=>b1.get(a)).filter(Boolean);if(k?.length)Q.bounds=[0,1,2].map((a)=>Math.min(...k.map((O1)=>O1.bounds[a]))).concat([3,4,5].map((a)=>Math.max(...k.map((O1)=>O1.bounds[a]))))}for(let Q of B1.models)if(!P.has(Q.id))P.set(Q.id,{id:Q.id,name:"未命名建筑 "+Q.id.split("/").pop(),district:"未命名建筑"});let x1=new Intl.Collator("zh-CN",{numeric:!0}),X2=new Set(S.places.map((Q)=>Q.id)),Y2=new Map;for(let Q of[...P.values()].sort((k,a)=>x1.compare(k.name,a.name))){let k=X2.has(Q.id)?"校园地标":Q.district||"建筑";if(!Y2.has(k)){let a=document.createElement("optgroup");a.label=k,Y2.set(k,a)}Y2.get(k).append(new Option(Q.name,Q.id))}if(Y2.has("校园地标"))A.append(Y2.get("校园地标"));for(let[Q,k]of Y2)if(Q!=="校园地标")A.append(k);let V1=!1,l1=null,i1=0,$2,M2,$1="",Q1=!1,F1,u1,J2,Q2,e1,N,E=X("place-card"),h=(Q,k)=>[39.992-k/111034.48,116.304+Q/85403.82];function W1(Q){let k=P.get(Q),a=b1.get(Q);if(a)return[a.origin[0],a.origin[2]];if(k?.bounds)return[(k.bounds[0]+k.bounds[3])/2,(k.bounds[2]+k.bounds[5])/2];if(k?.point)return k.point;let O1=L.anchor(k);return[O1.x,O1.z]}function H1(Q){let k=P.get(Q);if(!k){E.hidden=!0;return}let a=k.campus==="thu"||(k.district||"").startsWith("清华")?"清华大学":"北京大学",O1=X2.has(k.id)?"校园地标":k.district||"建筑";X("place-kicker").textContent=O1.includes("清华")||O1.includes("北大")||O1==="校园地标"?O1+" · "+a:a+" · "+O1,X("place-name").textContent=k.name;let L1=q7(k.name,k.aliases),h1=k.heightNote?"高度 "+k.heightNote:L1.length?"又称 "+L1.join(" · "):"",d1=X("place-note");d1.textContent=h1,d1.hidden=!h1;let[l2,a2]=h(...W1(Q));E.dataset.coords=l2.toFixed(5)+", "+a2.toFixed(5);let g2=X("place-copy");g2.lastChild.textContent="复制坐标",g2.title=E.dataset.coords,E.hidden=!1}function e(Q){if(Q===$1&&E.hidden===!Q)return;if($1=Q,A.value=Q,H1(Q),Q)t(Q)}function D1(){try{let Q=JSON.parse(localStorage.getItem("campus-recent-places-v1")||"[]");return Array.isArray(Q)?Q.filter((k)=>typeof k==="string"):[]}catch{return[]}}function t(Q){try{localStorage.setItem("campus-recent-places-v1",JSON.stringify([Q,...D1().filter((k)=>k!==Q)].slice(0,5)))}catch{}}X("place-close").onclick=()=>{e(""),E2(),M1(),clearTimeout(M2),M2=setTimeout(n1,100)},X("place-locate").onclick=()=>{if($1)b2($1)},X("place-sun").onclick=()=>{let Q=X("env-button");if(Q.getAttribute("aria-expanded")!=="true")Q.click()},X("place-copy").onclick=async()=>{let Q=X("place-copy"),k=Q.lastChild;try{await navigator.clipboard.writeText(E.dataset.coords),k.textContent="已复制"}catch{k.textContent=E.dataset.coords}clearTimeout(Q._reset),Q._reset=setTimeout(()=>{k.textContent="复制坐标"},1800)},new ResizeObserver(()=>{$.style.setProperty("--place-card-h",(E.hidden?0:E.offsetHeight)+"px")}).observe(E);let o1=new U2.Group;y1.add(o1);let j1=o0(q),A1=O0(y1,[...b.info.trees,..._.info.trees,...f.extraTrees||[],...f.streetTrees||[],...f.avenueTrees||[]],M1,f1.height,f.forms,()=>G1.invalidate(),X8.tier==="low"?new Set(f.streetTrees||[]):new Set,f.hedges||[]),G1=E5(y1,q,A1,f,f1.height,M1,()=>{clearTimeout(M2),M2=setTimeout(n1,180)},X,D),H2={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(Q)=>Q2?.top(Q)},L=v5(P,b1,X2,f1,b2,X("pins"),M),w=()=>200/I1.zoom,p=m0(q,i,M1),T=F7({onLost(){if(delete M.dataset.ready,cancelAnimationFrame(i1),i1=0,p.stop(),X8.source!=="override"){let Q=I3.indexOf(X8.tier);if(Q>0)i3(I3[Q-1],"recovery")}z("context")},onRestored(){delete M.dataset.ready,j1.invalidate(),G1.invalidate(),M1()},onGiveUp:()=>z("graphics")});if(B2)window.__bake={look:(Q,k,a)=>D2(new U2.Vector3(Q,0,k),45,30,a),ready:()=>Q1&&Boolean(M.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:q,scene:y1,camera:I1,controls:u,env:G1,frames:j1,drawScene:(Q)=>v(Q),render:()=>z1(),motion:(Q)=>{T1=Q}};for(let Q of["input","change"])$.addEventListener(Q,()=>j1.invalidate(),!0);function v(Q){let k=w(),a=k>900,{farDetail:O1}=p2(),L1=a&&(O1===0||k>1500&&O1<2),h1=!L1?1:O1===0&&k>1500?4:2;b.merge(a,h1),_.merge(a,h1),A1.coarse(L1),J2?.setWide(a),N?.setWide(a),F1?.setWide(a),u1?.setWide(a),G1.focus(u.target,I1);let d1=k>=350;if(d1)F1?.shadowPass(!0),u1?.shadowPass(!0);try{G1.renderShadow(j1.damageDraw)}finally{if(d1)F1?.shadowPass(!1),u1?.shadowPass(!1)}q.render(y1,Q)}function N1(){if(Q1&&V1&&D()&&!i1)i1=requestAnimationFrame(z1)}let P1=0,X1=[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")],r=new Uint8Array(4096);function R1(){let Q=q.getContext();if(!Q||q.getRenderTarget())return;let k=M.getBoundingClientRect(),a=q.getPixelRatio();for(let O1 of X1){let L1=O1.getBoundingClientRect();if(!L1.width||L1.bottom<k.top||L1.top>k.bottom||L1.right<k.left||L1.left>k.right)continue;let h1=Math.min(32,Math.max(1,Math.round(L1.width*a))),d1=Math.min(32,Math.max(1,Math.round(L1.height*a))),l2=Math.round((L1.left-k.left+L1.width/2)*a-h1/2),a2=Math.round((k.bottom-L1.bottom+L1.height/2)*a-d1/2);try{Q.readPixels(Math.max(0,l2),Math.max(0,a2),h1,d1,Q.RGBA,Q.UNSIGNED_BYTE,r)}catch{return}let g2=0,v2=0,T2=0;for(let O8=0;O8<h1*d1*4;O8+=16){let h8=(r[O8]*0.299+r[O8+1]*0.587+r[O8+2]*0.114)/255;g2+=h8,v2+=h8*h8,T2++}let Q8=g2/T2,W8=Math.sqrt(Math.max(0,v2/T2-Q8*Q8)),Z8=Q8<0.64&&(Q8>0.1||W8>0.06);if(window.__orbit)(window.__orbit.chrome??={})[O1.className.split(" ")[0]]={mean:+Q8.toFixed(3),sd:+W8.toFixed(3),dense:Z8};if(O1.dataset.backdrop==="dense"!==Z8)if(Z8)O1.dataset.backdrop="dense";else delete O1.dataset.backdrop}}function M1(){j1.invalidate(),N1()}M1.damage=(Q)=>{j1.damage(Q),N1()};function z1(){if(i1=0,!D())return;if(!T.canDraw(q.getContext()))return;let Q=b.thematic,k=p2(),a=Q1&&!B2&&X8.tier!=="low"&&Q.envPhysical.value&&Q.water.value&&Q.envIce.value<0.5&&w()<850&&p.eligible(I1)?1-U2.MathUtils.smoothstep(w(),600,850):0,O1=j1.capture(I1,(g2)=>{f1.set("waterMask",!0),C1.envHeightMask.value=1;try{v(g2)}finally{f1.set("waterMask",!1),C1.envHeightMask.value=0}},1,k.msaa,a>0?p.reach(I1):0),L1=performance.now();if(p.present(I1,O1,a),H2.center=u.target,L.render(I1,K,w(),$1,H2),!T1&&L1-P1>280)P1=L1,R1();if(!M.dataset.ready)M.dataset.ready="true",B.textContent="",Y?.(!0),Z5();if(H2.coordinates){let{x:g2,z:v2}=u.target,[T2,Q8,W8,Z8]=_.info.bounds,O8=g2>=T2&&g2<=W8&&v2>=Q8&&v2<=Z8;X("ground-readout").textContent=(116.304+g2/85403.82).toFixed(5)+"° E　"+(39.992-v2/111034.48).toFixed(5)+"° N"+(O8?"　地形约 "+(f1.height(g2,v2)+f1.info.datum).toFixed(1)+" m":"")}let h1=W(u.getAzimuthalAngle()),d1=90-W(u.getPolarAngle()),l2=W(Math.atan2(Math.sin(V(h1)),Math.sin(V(d1))*Math.cos(V(h1))));X("north").style.transform="rotate("+l2+"deg)";{let g2=X("angle"),v2=Math.round(d1)+"°";if(g2.value!==v2)g2.value=v2,g2.setAttribute("aria-label","俯角 "+v2),g2.title="俯角 "+v2+"（视线与地面的夹角）"}let a2=F?"":(0.12+0.88*U2.MathUtils.smoothstep(w(),220,1500)).toFixed(2);if(H&&H.style.opacity!==a2)H.style.opacity=a2;M.dataset.azimuth=h1.toFixed(2),M.dataset.pitch=d1.toFixed(2),M.dataset.span=w().toFixed(2)}let T1=!1,m1;function U1(){if(!Q1||!V1||!D()||$2)return;$2=setTimeout(()=>{if($2=0,!D())return;I1.updateMatrixWorld();let Q=w()/Math.max(1,G.clientHeight),k=(G.clientWidth+G.clientHeight)*Q;for(let a of[b,_])a.detail(Q,u.target,k);J2?.detail(Q),F1?.update(I1,G,w(),$1),u1?.update(I1,G,w(),$1),Q2?.update(I1,G,w()),A1.update(u.target,w(),{azimuth:u.getAzimuthalAngle(),pitch:Math.PI/2-u.getPolarAngle(),aspect:I1.right/I1.top}),e1?.update(u.target,w())},T1?150:85)}function n1(){if(!D())return;let Q=new URLSearchParams;if(G1.write(Q),$1)Q.set("place",$1);if(X8.source==="override")Q.set("quality",X8.tier);Q.set("at",[u.target.x,u.target.y,u.target.z].map((a)=>a.toFixed(1)).join(",")),Q.set("orbit",[W(u.getAzimuthalAngle()),90-W(u.getPolarAngle()),w()].map((a)=>a.toFixed(1)).join(",")),history.replaceState(null,"","#"+Q),J?.();let k=X("pixel-link");if(k.setAttribute("data-camera-link",""),k.href="index.html?pixel=1#"+Q,X("atlas-link").href="pixel.html#"+Q,F)$.querySelector("nav [data-resume=orbit]").href="index.html#"+Q}function E2(){if(l1)l1=null,A1.cut(null)}function k1(){if(l1&&($1!==l1.id||w()>320||Math.hypot(u.target.x-l1.tx,u.target.z-l1.tz)>45))E2();l0(I1,u,_.info.bounds),N1(),U1(),clearTimeout(M2),M2=setTimeout(n1,220)}u.addEventListener("change",k1);function D2(Q,k,a,O1,L1=20){u.maxPolarAngle=V(90-L1);let h1=V(F?45:k),d1=V(F?30:Z(a,L1,65)),l2=3600;u.target.copy(Q),I1.position.set(Q.x+l2*Math.sin(h1)*Math.cos(d1),Q.y+l2*Math.sin(d1),Q.z+l2*Math.cos(h1)*Math.cos(d1)),I1.zoom=Z(200/O1,u.minZoom,u.maxZoom),I1.updateProjectionMatrix(),u.update(),k1()}let F2=new U2.Vector2;function G2(){if(!D())return;let{clientWidth:Q,clientHeight:k}=G,a=Q/k;I1.left=-100*a,I1.right=100*a,I1.top=100,I1.bottom=-100,u.minZoom=200/Math.max(5700,6000/a),u.maxZoom=50;let O1=p2(),L1=F?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,O1.maxDpr,Math.sqrt(O1.pixelBudget/(Q*k)));M.style.imageRendering=F?"pixelated":"auto";let h1=q.getSize(F2);if(q.getPixelRatio()!==L1||h1.x!==Q||h1.y!==k)q.setPixelRatio(L1),q.setSize(Q,k,!1);j1.invalidate(),I1.updateProjectionMatrix(),k1()}u.addEventListener("start",()=>{if(clearTimeout(m1),T1)return;T1=!0,$.classList.add("manipulating"),Q2?.motion(!0),G1.motion(!0)}),u.addEventListener("end",()=>{clearTimeout(m1),m1=setTimeout(()=>{if(T1=!1,$.classList.remove("manipulating"),Q2?.motion(!1),G1.motion(!1),!D())return;U1(),N1()},360)});let R2=null,s1=null,t1=null,z2=()=>{return R2??=[...b.info.trees,..._.info.trees,...f.extraTrees||[],...f.streetTrees||[],...f.avenueTrees||[]].map(([,Q,k,a])=>{let O1=f1.height(Q,k);return[Q,k,O1+8.3*a,O1+2.6*a,3.4*a]}),s1??=t8.flatMap((Q)=>Q.replaces.map((k)=>b1.get(k)).filter(Boolean).map((k)=>({id:k.id,bounds:k.bounds}))),{boxes:s1,trees:R2}},m2=null,M8=null;function x2(Q){if(m2)return m2[Q]||null;M8??=u2("data/building-fronts.json").then((k)=>{if(m2=k,t1&&$1===t1.id&&t1.view?.equals(I1.position)&&I1.zoom===t1.zoom)b2(t1.id)},()=>{m2={}});return}function f2(Q,k,a){if(!k||K.clientWidth>=K.clientHeight)return{};if(Q)return Q.roof?{roof:Q.roof,over:0,...Q.near?{least:Q.near}:{}}:{};return a<=C0+1?{roof:0.25,over:0.2}:{}}function b2(Q){if(Q==="thu/avenue"){k2("avenue");return}let k=P.get(Q),a=k?.bounds?k.members.map((T8)=>b1.get(T8)).filter(Boolean):null,O1=b1.get(Q)||(a?{bounds:k.bounds}:null);if(!k)return;e(Q),t1=null,E2();let L1=t8.find((T8)=>T8.place===Q&&T8.at),h1,d1;if(O1)d1=O1.bounds,h1=a?new U2.Vector3((d1[0]+d1[3])/2,d1[1],(d1[2]+d1[5])/2):new U2.Vector3(...O1.origin);else if(L1){let[T8,f8]=L1.at,o8=f1.height(T8,f8),S8=L1.radius;h1=new U2.Vector3(T8,o8+1,f8),d1=[T8-S8*0.7,o8,f8-S8*0.7,T8+S8*0.7,o8+Math.max(3,Math.min(10,S8*0.6)),f8+S8*0.7]}else h1=L.anchor(k),d1=[h1.x-3,h1.y-0.5,h1.z-3,h1.x+3,h1.y+3,h1.z+3];let l2=Math.max(0.95,K.clientWidth/K.clientHeight),a2=Math.hypot(d1[3]-d1[0],d1[5]-d1[2]),g2=d1[4]-d1[1],v2=Math.max(22,1.24*a2/l2,1.2*(a2*0.48+g2*0.85));if(!O1&&!L1)v2=Q==="relation/21716245"?320:135;let T2=D0(Q)||(a?.length?D0(a[0].id):null);if(T2?.phone&&K.clientWidth<K.clientHeight)T2={...T2,...T2.phone};let Q8=!T2&&O1&&!a?x2(Q):null,W8=T2?T2.azimuth:Q8?Q8[2]:O1||L1?0:W(u.getAzimuthalAngle()),Z8=T2?T2.tilt:O1||L1?C0:Math.min(45,90-W(u.getPolarAngle())),O8=T2?.look||T2?.front||(Q8?Q8.slice(0,2):null);if(T2)v2=Math.max(v2,30);if(T2?.extent)v2=T2.extent;let h8=h1;if((O1||L1)&&!F){let T8=[F1?.surfaces(),u1?.surfaces()].filter(Boolean);t1=T8.length<2||Q8===void 0?{id:Q}:null;let f8=N7({meshes:T8,...z2()},(d1[0]+d1[3])/2,(d1[2]+d1[5])/2,Math.min(260,Math.max(90,v2*1.6)),new Set([Q,...(a||[]).map((n8)=>n8.id)])),o8=!!(T2||Q8);if(!o8&&O1)W8=(d1[3]-d1[0]>=d1[5]-d1[2]?[0,180]:[-90,90]).map((p8)=>[p8,F3(f8,d1,p8,Z8,!1)+(p8===0||p8===-90?0:0.04)]).sort((p8,M3)=>p8[1]-M3[1])[0][0];let S8=T2?.tilt<l3,r8=S8?{azimuth:W8,pitch:Math.max(L0,Z8)}:M7(f8,d1,W8,Z(Z8,l3,d3),{turn:!0,maxPitch:d3,turnLimit:T2?30:o8?45:90,trees:!o8,entrance:O8});if(Math.abs(r8.azimuth-W8)>20)O8=null;W8=r8.azimuth,Z8=r8.pitch;let w8=A2(),U8=U7(d1,W8,Z8,{entrance:O8,aspect:K.clientWidth/K.clientHeight,free:w8.free,shift:(w8.bottom-w8.top)/2/w8.height,extent:T2?.extent||0,least:T2?30:22,low:T2?.low,wall:T2?.wall,...f2(T2,O1&&!a,Z8)});if(window.__orbit)window.__orbit.focus={id:Q,azimuth:W8,pitch:Z8,...U8};v2=U8.extent,h8=new U2.Vector3(...U8.target);let N3=T2?.look?T2.front:U8.entrance;H2.focusPin=T2?.front?{id:Q,pt:new U2.Vector3(N3[0],d1[4]+1.3,N3[1])}:null;let L3=F3(f8,d1,W8,Z8,!0,U8.entrance);if(S8||L3-F3(f8,d1,W8,Z8,!1,U8.entrance)>0.05){let n8=V(W8);l1={id:Q,x:U8.entrance[0],z:U8.entrance[1],dx:Math.sin(n8),dz:Math.cos(n8),r:S8?Z(0.45*U8.extent*K.clientWidth/K.clientHeight,4,40):Z(0.3*U8.width,4,14),tx:U8.target[0],tz:U8.target[2],...S8?{back:6}:{},length:Z((S8?20:16)/Math.tan(V(Z8)),25,S8?80:60)},A1.cut(l1)}}if(D2(h8,W8,Z8,v2,Math.min(l3,Z8)),t1)t1.view=I1.position.clone(),t1.zoom=I1.zoom}let _8=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],b8=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],K1=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],_1=()=>K.clientWidth<K.clientHeight||K.clientHeight<600;function A2(){let Q=K.getBoundingClientRect(),k=0,a=0;for(let O1 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let L1=O1.getBoundingClientRect();if(!L1.height||L1.bottom<Q.top||L1.top>Q.bottom)continue;if((L1.top+L1.bottom)/2-Q.top<Q.height/2){if(!O1.matches(".location")||_1()&&L1.width>0.35*Q.width)k=Math.max(k,L1.bottom-Q.top)}else a=Math.max(a,Q.bottom-L1.top)}if(!E.hidden){let O1=E.getBoundingClientRect(),L1=parseFloat(getComputedStyle(E).translate.split(" ")[1])||0;if(O1.height&&O1.width>0.5*Q.width)a=Math.max(a,Q.bottom-(O1.top-L1)+10)}return{height:Q.height,top:k,bottom:a,free:Z((Q.height-k-a)/Q.height,0.45,1)}}function _2(Q,{pitch:k,from:a,to:O1,prefer:L1,side:h1,cost:d1,depth:l2=1.06}){let a2=K.clientWidth/K.clientHeight,g2=V(k),v2=null,{height:T2,top:Q8,bottom:W8,free:Z8}=A2();for(let r8=a;r8<=O1;r8+=5){let w8=V(r8),U8=[Math.sin(w8)*Math.cos(g2),Math.sin(g2),Math.cos(w8)*Math.cos(g2)],N3=[Math.cos(w8),-Math.sin(w8)],L3=[U8[1]*-Math.sin(w8),U8[2]*Math.cos(w8)-U8[0]*-Math.sin(w8),-U8[1]*Math.cos(w8)],n8=1/0,p8=-1/0,M3=1/0,j3=-1/0;for(let[w0,g0]of Q){let v0=w0*N3[0]+g0*N3[1],x0=w0*L3[0]+g0*L3[2];n8=Math.min(n8,v0),p8=Math.max(p8,v0),M3=Math.min(M3,x0),j3=Math.max(j3,x0)}let z0=Math.max((j3-M3)*l2/Z8,(p8-n8)*h1/a2),k0=z0*(1+d1*Math.abs(r8-L1));if(!v2||k0<v2.cost)v2={a:r8,cost:k0,extent:z0,cx:(n8+p8)/2,cy:(M3+j3)/2,xs:N3,up:L3}}let{xs:O8,up:h8,cx:T8}=v2,f8=v2.cy+(Q8-W8)/2/T2*v2.extent,o8=O8[0]*h8[2]-O8[1]*h8[0],S8=new U2.Vector3((T8*h8[2]-O8[1]*f8)/o8,0,(O8[0]*f8-T8*h8[0])/o8);D2(S8,v2.a,k,v2.extent)}function I2(){if(e(""),_1()){_2([...b8,...K1],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let Q=K.clientWidth/K.clientHeight;_2(_8,{pitch:59,from:-40,to:50,prefer:10,side:Q<1?1.1:1.04,cost:Q<1?0.001:0.003})}function q2(){let Q=new URLSearchParams(location.hash.slice(1)),k=K2[Q.get("place")]||Q.get("place"),a=O7(location.hash);if(a)i3(a,"override"),X8.source="override";if(Q.get("detail")==="lean"||Q.get("detail")==="full")A7(Q.get("detail")==="lean");G1.restore(Q);let O1=Q.get("at")?.split(",").map(Number),L1=Q.get("orbit")?.split(",").map(Number);if(O1?.length===3&&L1?.length===3&&[...O1,...L1].every(Number.isFinite)&&L1[2]>0){e(P.has(k)?k:""),D2(new U2.Vector3(Z(O1[0],_.info.bounds[0],_.info.bounds[2]),Z(O1[1],-10,100),Z(O1[2],_.info.bounds[1],_.info.bounds[3])),L1[0],L1[1],L1[2],Z(L1[1],L0,20));return}if(Q.get("view")==="avenue"){k2("avenue");return}if(Q.get("view")==="thu"){k2("thu");return}if(Q.get("view")==="pku"){k2("pku");return}if(Q.get("view")==="all"){I2();return}if(P.has(k)){b2(k);return}I2()}function k2(Q){if(e(""),Q==="all"){I2();return}if(Q==="avenue"){D2(new U2.Vector3(575,0,-950),0,64,Math.max(3470,850*K.clientHeight/K.clientWidth));return}if(_1()){let k=K.clientWidth<K.clientHeight;if(Q==="thu")_2(K1,{pitch:55,from:-25,to:25,prefer:10,side:k?0.92:1.06,cost:0.002});else _2(b8,{pitch:k?60:55,from:-10,to:40,prefer:20,side:k?0.8:1.1,cost:0.002});return}if(Q==="thu")D2(new U2.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*K.clientHeight/K.clientWidth));else D2(new U2.Vector3(-130,0,0),38,53,Math.max(1680,2540*K.clientHeight/K.clientWidth))}X("campus-view").onchange=(Q)=>{k2(Q.target.value),Q.target.value=""},b.onChange(M1),_.onChange(M1),y1.add(b.mesh,_.mesh);let d2=0;function e2(){if(d2++,U?.(d2===2?96:85,d2===2?"正在绘制首帧":"正在组装校园建筑"),d2===2){if(G1.invalidate(),Q1=!0,t1&&$1===t1.id&&t1.view?.equals(I1.position)&&I1.zoom===t1.zoom)b2(t1.id)}U1(),M1()}if(F1=P0(o1,Z1,M1,e2,z,b.thematic,"art/3d/",D,(Q)=>P.get(Q)?.name),u1=P0(o1,c,M1,e2,z,_.thematic,"art/tsinghua/",D,(Q)=>P.get(Q)?.name),Q2=X7(o1,[{campus:"pku",models:B1.models,architecture:F1},{campus:"thu",models:q1.models,architecture:u1}],f1.height,M1,()=>G1.recast()),e1=_7(y1,[{campus:"pku",architecture:F1},{campus:"thu",architecture:u1}],f1.height,M1),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:F1,thuArchitecture:u1,landmarks:Q2,streetLife:e1,scene:y1,camera:I1,terrain:f1.height,catalogs:[B1,q1]};J2=g5(y1,b,M1,f1.height,d,_.thematic);let L8=K5();N=B5(y1,_,L8,M1),W5(J2.roads,f1.height,_.info.bounds,_,V5(),M1);let C=M5(y1,f1.height,N5(),M1),y=G5(y1,f1.height,U5(),M1);if(window.__iso)Object.assign(window.__iso,{cityBlocks:C,cityTrees:y});Promise.allSettled([d.heavy,L8,A1.loaded]).then($5);let s,J1=new Promise((Q)=>{s=Q});Promise.all([k3,J1]).then(()=>{let Q=[F1,u1].filter((k)=>k.inView(I1)).map((k)=>k.requestAppearance());return Promise.allSettled(Q)}).then(t0),U?.(74,"正在组装校园建筑");{let Q=new U2.WebGLRenderTarget(1,1);q.setRenderTarget(Q),q.compileAsync(y1,I1).catch(()=>{}).finally(()=>Q.dispose()),q.setRenderTarget(null)}let g1=X("zone-legend"),S1=X("zone-list"),c1=[[b,J2.data.districts],[_,_.info.districts]].flatMap(([Q,k])=>k.map((a,O1)=>{let L1=[1,3,5].map((d1)=>parseInt(a.color.slice(d1,d1+2),16)/255);Q.thematic.zoneColors.value[O1].set(...L1);let h1=document.createElement("button");return h1.type="button",h1.textContent=a.name,h1.style.setProperty("--zone",a.color),S1.append(h1),h1.setAttribute("aria-pressed","false"),h1.onclick=()=>{S1.querySelectorAll("button").forEach((T2)=>T2.setAttribute("aria-pressed",String(T2===h1))),b.set("activeZone",-1),_.set("activeZone",-1),Q.set("activeZone",O1+1),e("");let[d1,l2,a2,g2]=a.bounds,v2=new U2.Vector3((d1+a2)/2,f1.height(...a.center),(l2+g2)/2);D2(v2,0,64,Math.max((a2-d1)*K.clientHeight/K.clientWidth,g2-l2)*1.28+35)},{name:a.name,pt:new U2.Vector3(a.center[0],f1.height(...a.center)+2,a.center[1])}}));function C2(){f1.set("activeZone",0),S1.querySelectorAll("button").forEach((Q)=>Q.setAttribute("aria-pressed","false")),I2()}X("drive-arrows").onchange=(Q)=>{J2.guide.visible=Q.target.checked,N.guide.visible=Q.target.checked,M1()},X("zone-all").onclick=C2,X("districts").onchange=(Q)=>{let k=Q.target.checked;if(g1.hidden=!k,f1.set("districtView",k),H2.zones=k?c1:null,k)C2();H8(),M1()};let Z2=new U2.BufferGeometry,P2=[];for(let[Q,k]of x.points)P2.push(Q,f1.height(Q,k)+0.15,k);Z2.setAttribute("position",new U2.Float32BufferAttribute(P2,3));let w2=new U2.Points(Z2,new U2.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));w2.visible=!1,w2.renderOrder=3,y1.add(w2),new ResizeObserver(()=>{R(),G2()}).observe(K),N8(()=>{G2(),U1(),M1()});function S2(Q,k=0){D2(u.target.clone(),W(u.getAzimuthalAngle())+Q,90-W(u.getPolarAngle())+k,w(),90-W(u.maxPolarAngle))}function V2(Q){I1.zoom=Z(I1.zoom*Q,u.minZoom,u.maxZoom),I1.updateProjectionMatrix(),u.update(),k1()}A.onchange=()=>{let Q=A.value;if(X("find-place").value)X("find-place").value="",W3();Q?b2(Q):I2()},X("fit").onclick=I2,X("north").onclick=()=>S2(-W(u.getAzimuthalAngle())),X("plus").onclick=()=>V2(1.35),X("minus").onclick=()=>V2(0.7407407407407407),X("turn-left").onclick=()=>S2(-45),X("turn-right").onclick=()=>S2(45);let J8=X("map-layers"),C8=X("layers-button"),i2;function A8(Q){if(v3(J8,C8,Q),!Q)return;let k=P.get($1),a=X("place-evidence");if(a.replaceChildren(),!k?.source)return;i2??=fetch("data/appearance-references.json").then((O1)=>{if(!O1.ok)throw Error(O1.status);return O1.json()}).catch(()=>{return i2=null,{}}),i2.then((O1)=>{let L1=O1[k.id];if(!L1||$1!==k.id||J8.hidden||!a.isConnected)return;let h1=document.createElement("p");if(h1.textContent=L1.note+" ",L1.url){let d1=document.createElement("a");d1.href=L1.url,d1.target="_blank",d1.rel="noreferrer",d1.textContent="复核资料",h1.append(d1)}a.querySelector("[data-appearance]")?.remove(),h1.dataset.appearance="",a.append(h1)}),a.append(document.createTextNode(k.name+(k.heightNote?" · "+k.heightNote:"")+"。"+(k.formNote||"")+" "));for(let[O1,L1]of[[k.source,"位置来源"],[k.guide,k.heightNote?"标高依据":"校方导览"],[k.formSource,"立面资料"]]){if(!O1||!/^https?:/.test(O1))continue;let h1=document.createElement("a");h1.href=O1,h1.target="_blank",h1.rel="noreferrer",h1.textContent=L1,a.append(h1," ")}}C8.onclick=()=>A8(C8.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(Q)=>{if(!J8.hidden&&!J8.contains(Q.target)&&!C8.contains(Q.target)&&!(g3()&&Q.target.closest("#orbit-canvas,#pins"))&&!Q.target.closest(".zoom,.orientation"))A8(!1)}),C8.addEventListener("keydown",(Q)=>{if(Q.key==="Escape")A8(!1)}),J8.addEventListener("keydown",(Q)=>{if(Q.key==="Escape")A8(!1),C8.focus()});function H8(){let Q=Number(X("basemap").value),k=Q===0,a=k&&!H2.contours;X("terrain-note").hidden=!H2.contours,H2.flat=!a,G1.physical(a&&!X("districts").checked&&!J8.querySelector("[data-layer=canopyHeights]").checked&&!J8.querySelector("[data-layer=compareWater]").checked),f1.set("baseline",Q),o1.visible=a;let O1=J8.querySelector("[data-layer=roads]").checked;if(J2.roads.visible=k&&O1,N.roads.visible=a&&O1,J2.sports.visible=k,N.sports.visible=a,A1.group.visible=a&&X("trees").checked,X("trees").disabled=!a,X("outline-control").hidden=k,X("baseline-credit").hidden=k,X("raster-credit").hidden=k,X("raster-credit").textContent=Q===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",Q===3)X("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(Q===1)X("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(Q===2)X("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";M1()}X("source-photo").addEventListener("click",()=>{let{x:Q,z:k}=u.target,a=Math.max(55,Math.min(650,w()*0.54)),O1=[116.304+(Q-a)/85403.82,39.992-(k+a)/111034.48,116.304+(Q+a)/85403.82,39.992-(k-a)/111034.48],L1=new URLSearchParams({bbox:O1.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});X("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+L1}),X("imagery-link").addEventListener("click",()=>{let{x:Q,z:k}=u.target,a=new URL("https://www.arcgis.com/apps/mapviewer/index.html");a.search=new URLSearchParams({basemap:"satellite",center:[116.304+Q/85403.82,39.992-k/111034.48].map((O1)=>O1.toFixed(6)).join(","),level:"18"}),X("imagery-link").href=a.href}),X("basemap").onchange=H8,X("outlines").onchange=(Q)=>{f1.set("outlines",Q.target.checked),M1()},X("trees").onchange=H8,X("name-density").onchange=(Q)=>{H2.density=Q.target.value,M1()},X("history-trees").onchange=(Q)=>{w2.visible=Q.target.checked,X("history-legend").hidden=!w2.visible,M1()},X("coordinates").onchange=(Q)=>{H2.coordinates=Q.target.checked,X("ground-readout").hidden=!Q.target.checked,X("map-centre").hidden=!Q.target.checked,M1()},X("laser-points").onchange=(Q)=>{H2.laser=Q.target.checked,M1()};for(let Q of J8.querySelectorAll("[data-layer]"))Q.onchange=()=>{let k=Q.dataset.layer;if(f1.set(k,Q.checked),k==="roads")J2.roads.visible=Q.checked&&Number(X("basemap").value)===0,N.roads.visible=J2.roads.visible&&!H2.contours;if(k==="contours")H2.contours=Q.checked,X("height-legend").hidden=!Q.checked,H8();if(k==="canopyHeights"||k==="compareWater")H8();if(k==="canopyHeights")X("canopy-legend").hidden=!Q.checked;if(k==="compareWater")X("water-legend").hidden=!Q.checked;M1()};X("contour-step").onchange=(Q)=>{H2.interval=Number(Q.target.value),f1.set("interval",H2.interval),J8.querySelector("[data-layer=contours]").checked=!0,f1.set("contours",!0),H2.contours=!0,X("height-legend").hidden=!1,H8(),M1()};let V8=X("find-place"),d8=[...A.options].filter((Q)=>Q.value),X3=new Map(d8.map((Q)=>[Q.value,Q])),r1=(Q)=>!!t8.find((k)=>k.place===Q||k.replaces.includes(Q)||k.clip?.model===Q)||!!P.get(Q)?.members?.some((k)=>t8.some((a)=>a.replaces.includes(k))),c2=T7(d8.map((Q)=>P.get(Q.value)||{id:Q.value,name:Q.textContent}),{landmark:r1,featured:(Q)=>X2.has(Q.id)||!!Q.major,locate:(Q)=>{let k=b1.get(Q.id),a=k?k.origin:L.anchor(Q);return k?[a[0],a[2]]:[a.x,a.z]}}),l8=(Q,k,a)=>{let O1=!1;for(let L1=0,h1=Q.length-1;L1<Q.length;h1=L1++){let[d1,l2]=Q[L1],[a2,g2]=Q[h1];if(l2>a!==g2>a&&k<(a2-d1)*(a-l2)/(g2-l2)+d1)O1=!O1}return O1},Y3=()=>{let{x:Q,z:k}=u.target;return{campus:l8(K1,Q,k)?"thu":"pku",at:[Q,k]}},Y8={thu:"清华",pku:"北大"},R8=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),r2=X("place-matches"),e8=new Map(d8.map((Q)=>[Q,Q.parentElement])),S3=!1;function q0(Q){if(!Q)return;if(V8.value="",r2.hidden=!0,W3(),b2(Q.value),V8.blur(),r2.contains(document.activeElement))K.focus({preventScroll:!0})}function W3(){let Q=V8.value.trim().toLowerCase(),k=Y3(),a=Q?c2(Q,k).map((L1)=>X3.get(L1.id)):d8,O1=Q?[]:D1().map((L1)=>X3.get(L1)).filter(Boolean);if(!r2.hidden)r2.hidden=!Q&&!O1.length;if((Q||O1.length)&&document.activeElement===V8){r2.replaceChildren();let L1=new Map;if(!Q)L1.set("最近",O1);for(let h1 of Q?a.slice(0,8):[]){let d1=P.get(h1.value)?.campus==="thu"?"thu":"pku",l2=e8.get(h1).label,a2=d1===k.campus||l2.includes(Y8[d1])?l2:l2+" · "+Y8[d1];if(!L1.has(a2))L1.set(a2,[]);L1.get(a2).push(h1)}for(let[h1,d1]of L1){let l2=document.createElement("div");l2.className="match-section",l2.setAttribute("role","presentation"),l2.textContent=h1,r2.append(l2);for(let a2 of d1){let g2=document.createElement("button");g2.type="button",g2.title=a2.textContent,g2.setAttribute("aria-label",a2.textContent+"，"+h1);let v2=document.createElement("i"),T2=document.createElement("span"),Q8=document.createElement("b");v2.className="match-glyph",v2.setAttribute("aria-hidden","true"),v2.innerHTML=c0(a2.textContent,e8.get(a2).label),Q8.textContent=a2.textContent,T2.append(Q8),g2.append(v2,T2),g2.onclick=()=>q0(a2),r2.append(g2)}}if(Q&&!a.length){let h1=document.createElement("p");h1.textContent="没有匹配的地点",r2.append(h1)}if(!R8.matches){let h1=V8.closest(".location");r2.style.top=h1.offsetTop+h1.offsetHeight+8+"px",r2.style.left=h1.offsetLeft+"px",r2.style.width=Math.max(h1.offsetWidth,340)+"px"}r2.hidden=!1}if(!R8.matches||S3){if(Q||S3){for(let L1 of Y2.values())L1.replaceChildren();for(let L1 of R8.matches?d8:a)e8.get(L1).append(L1)}S3=!!Q&&!R8.matches,A.options[0].textContent=Q&&!a.length?"没有匹配的地点":"浏览校园",A.value=S3?"":$1}return a[0]}function R0(){if(R8.matches&&document.activeElement===V8)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",R0),V8.onfocus=()=>{R0(),W3()},V8.oninput=W3,V8.onkeydown=(Q)=>{if(Q.isComposing)return;if(Q.key==="Enter")q0(W3()),Q.preventDefault();if(Q.key==="ArrowDown"&&!r2.hidden)Q.preventDefault(),r2.querySelector("button")?.focus();if(Q.key==="Escape")r2.hidden=!0,V8.blur()};let S0=(Q)=>{if(!r2.contains(Q.relatedTarget)&&Q.relatedTarget!==V8)r2.hidden=!0};V8.addEventListener("focusout",S0),r2.addEventListener("focusout",S0),r2.onkeydown=(Q)=>{if(Q.key==="Escape"){V8.focus(),r2.hidden=!0;return}if(Q.key==="ArrowDown"||Q.key==="ArrowUp"){Q.preventDefault();let k=[...r2.querySelectorAll("button")],a=k.indexOf(Q.target);(Q.key==="ArrowDown"?k[a+1]:k[a-1]||V8)?.focus()}},R8.addEventListener("change",()=>{r2.hidden=!0,W3()});let $3=null;M.addEventListener("pointerdown",(Q)=>{$3=Q.isPrimary&&Q.button===0&&!Q.shiftKey?[Q.clientX,Q.clientY]:null}),M.addEventListener("pointercancel",()=>$3=null),M.addEventListener("pointermove",(Q)=>{if($3&&Math.hypot($3[0]-Q.clientX,$3[1]-Q.clientY)>4)$3=null});function j0(Q,k){if(!Q1||!o1.visible)return;let a=M.getBoundingClientRect();j.set((Q-a.left)/a.width*2-1,1-(k-a.top)/a.height*2),I.setFromCamera(j,I1);let O1=[F1.pick(I),u1.pick(I),Q2.pick(I)].filter(Boolean).sort((L1,h1)=>L1.distance-h1.distance)[0];if(O1)b2(O1.id)}M.addEventListener("pointerup",(Q)=>{if($3)j0(Q.clientX,Q.clientY);$3=null});let R7=u0(M,{read:()=>({x:u.target.x,z:u.target.z,heading:W(u.getAzimuthalAngle()),pitch:90-W(u.getPolarAngle()),span:w()}),apply:(Q)=>D2(new U2.Vector3(Q.x,u.target.y,Q.z),Q.heading,Q.pitch,Q.span),limits:()=>({min:200/u.maxZoom,max:200/u.minZoom}),fixed:()=>F,start:()=>u.dispatchEvent({type:"start"}),end:()=>u.dispatchEvent({type:"end"}),pick:j0});return window.addEventListener("keydown",(Q)=>{if(!D()||Q.target.closest?.("select,input,a,button")||Q.ctrlKey||Q.metaKey)return;switch(Q.key){case"ArrowLeft":S2(-10);break;case"ArrowRight":S2(10);break;case"ArrowUp":S2(0,5);break;case"ArrowDown":S2(0,-5);break;case"+":case"=":V2(1.25);break;case"-":V2(0.8);break;case"Home":I2();break;default:return}Q.preventDefault()}),M.addEventListener("webglcontextlost",(Q)=>{Q.preventDefault(),T.lose()}),M.addEventListener("webglcontextrestored",()=>T.restore()),{resume(Q){let k=new URLSearchParams(location.search).get("pixel")==="1",a=k&&new URLSearchParams(location.search).get("panel")==="weather"&&(!V1||Q);F=k,u.enableRotate=!F,$.classList.toggle("fixed-projection",F),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",F);for(let L1 of $.querySelectorAll("nav a"))if(L1.dataset.resume===(F?"pixel":"orbit"))L1.setAttribute("aria-current","page");else L1.removeAttribute("aria-current");if(F)w1(!1);else w1(X("rotate-mode").getAttribute("aria-pressed")==="true");if(X("north").disabled=F,F)document.title="云上校园 · 等距模式";if(G1.resume(),R(),G2(),!V1)D2(new U2.Vector3,40,34,320),V1=!0,Q=!0;if(Q)q2();if(s(),a&&X("env-panel").hidden)X("env-button").click();n1(),U1(),M1()},suspend(){if(R7.cancel(),G1.suspend(),j1.release(),p.release(),clearTimeout(m1),T1=!1,$.classList.remove("manipulating"),Q2?.motion(!1),G1.motion(!1),clearTimeout(M2),clearTimeout($2),$2=0,cancelAnimationFrame(i1),i1=0,A8(!1),X("env-button").getAttribute("aria-expanded")==="true")X("env-button").click()},flush:n1}}export{F$ as mountOrbit};
