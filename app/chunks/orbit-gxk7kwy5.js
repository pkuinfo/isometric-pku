import{a as a8,b as d0,c as P7,d as L7,e as C7,f as T7,g as R7}from"./app-mnbkwz3q.js";import{la as c3,ma as j8,na as u2,oa as F7}from"./app-hfxnr8w7.js";import{pa as $0,qa as E5,ra as R3,sa as B3,ua as H3,va as J0}from"./app-3k7vrh9e.js";import{Ja as g3,Ka as I3,La as X8,Ma as p2,Na as O7,Oa as i3,Pa as N8,Qa as E7,Ra as A7,Ta as v3}from"./app-kmnrtnd8.js";import{rc as Q1}from"./app-ch9kdhag.js";function b0($,J){let Y=J.info.offsets[$.id]??J.height($.origin[0],$.origin[2]),[U,D,X,B,K,V]=$.bounds;if((B-U)*(V-X)<30&&K-D<8){let M=[0,0.5,1].flatMap((Z)=>[0,0.5,1].map((N)=>J.height(U+(B-U)*Z,X+(V-X)*N))),O=D+Y-Math.max(...M);if(O>0.15)Y-=O}return Y}function f0($,J,Y,U,D){let X=Y.heading*Math.PI/180,B=Y.span/D,K=($-U/2)*B,V=(J-D/2)*B/Math.sin(Y.pitch*Math.PI/180);return[K*Math.cos(X)+V*Math.sin(X),V*Math.cos(X)-K*Math.sin(X)]}function y0([$,J]){let Y=J.x-$.x,U=J.y-$.y;return{x:($.x+J.x)/2,y:($.y+J.y)/2,distance:Math.max(1,Math.hypot(Y,U)),angle:Math.atan2(U,Y)}}function S7($,J,Y){if(Y)return"transform";let[U,D]=J.map((K,V)=>({x:K.x-$[V].x,y:K.y-$[V].y})),X=Math.hypot(U.x+D.x,U.y+D.y)/2,B=Math.hypot(U.x-D.x,U.y-D.y)/2;if(X>=5&&X>B*1.4&&U.x*D.x+U.y*D.y>0)return"orbit";if(B>=5)return"transform";return null}function j7($,J,Y,U,D,X,B,K){let V={...$},M=J[0],O=Y[0];if(Y.length===2){if(M=y0(J),O=y0(Y),U==="orbit")return V.heading-=(O.x-M.x)*0.3,V.pitch=Math.max(20,Math.min(65,$.pitch-(O.y-M.y)*0.22)),V;V.span=Math.min(K.max,Math.max(K.min,$.span*M.distance/O.distance));let H=O.angle-M.angle;if(!D)V.heading+=Math.atan2(Math.sin(H),Math.cos(H))*180/Math.PI}let Z=f0(M.x,M.y,$,X,B),N=f0(O.x,O.y,V,X,B);return V.x+=Z[0]-N[0],V.z+=Z[1]-N[1],V}function u0($,{read:J,apply:Y,limits:U,fixed:D,start:X,end:B,pick:K}){let V=new Map,M=[],O=[],Z=null,N=null,H=0,G=()=>Array.from(V.values());function S(){if(cancelAnimationFrame(H),H=0,!V.size||V.size>2)return;let z=G();if(z.every((I,p)=>I.x===M[p].x&&I.y===M[p].y))return;if(z.length===2){let I=S7(O,z,D());if(I)Z=I,O=z;if(!Z)return}if(z.length===1&&N)return;Y(j7(J(),M,z,Z,D(),$.clientWidth,$.clientHeight,U())),M=z}function F(){M=G(),O=M,Z=null}function j(z){let I=$.getBoundingClientRect();return{x:z.clientX-I.left,y:z.clientY-I.top}}function P(z){if(z.pointerType!=="touch")return;z.stopImmediatePropagation(),S();let I=j(z);if(N=V.size===0?I:null,!V.size)X();V.set(z.pointerId,I),$.setPointerCapture(z.pointerId),F()}function E(z){if(!V.has(z.pointerId))return;z.stopImmediatePropagation();let I=j(z);if(N&&Math.hypot(N.x-I.x,N.y-I.y)>4)N=null;if(V.set(z.pointerId,I),!H)H=requestAnimationFrame(S)}function q(z){if(!V.has(z.pointerId))return;if(z.stopImmediatePropagation(),z.type==="pointerup")E(z);else N=null;if(S(),V.delete(z.pointerId),F(),!V.size){if(B(),N)K(z.clientX,z.clientY)}N=null}function R(){cancelAnimationFrame(H),H=0,N=null;let z=[...V.keys()];V.clear(),F();for(let I of z)if($.hasPointerCapture(I))$.releasePointerCapture(I);if(z.length)B()}for(let[z,I]of Object.entries({pointerdown:P,pointermove:E,pointerup:q,pointercancel:q,lostpointercapture:q}))$.addEventListener(z,I,!0);return window.addEventListener("blur",R),{cancel:R}}import*as t2 from"three";var Q3=[-2700,-4200,4400,2400];import*as y2 from"three";var T1={envSun:{value:new y2.Vector3(0,1,0)},envBeam:{value:new y2.Vector3(1,1,1)},envSky:{value:new y2.Vector3(0.7,0.7,0.7)},envGround:{value:new y2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new y2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLandMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new y2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new y2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new y2.Vector4},envPhenology:{value:new y2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new y2.Vector3},envGlow:{value:new y2.Vector3},envFocus:{value:new y2.Vector3},envEye:{value:new y2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envShadowNear:{value:null},envNearMatrix:{value:new y2.Matrix4},envNearInfo:{value:new y2.Vector4(1,0,0,0)},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new y2.Matrix4},envTopInfo:{value:new y2.Vector4(640,200,0,0)},envHeightMask:{value:0}},k7=[0.085,0.16,0.33],w7=[0.05,0.06,0.07];function s3($,J){let Y=Math.max($,-3),U=1/(Math.sin(Y*Math.PI/180)+0.15*Math.pow(Y+3.885,-1.253));return k7.map((D,X)=>Math.exp(-(D+w7[X]*(1+4*J))*U))}var h0=($,J,Y)=>{return $=Math.min(1,Math.max(0,($-J)/(Y-J))),$*$*(3-2*$)},r3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function a3({alt:$,cloud:J,rain:Y,snow:U,haze:D,day:X,twilight:B,daylight:K}){let V=(v,o)=>Math.exp(-(((X-v)/o)**2)),M=V(205,60),O=V(15,50)+V(365,50),Z=0.08+0.1*M-0.03*O+0.6*D+0.15*Y,N=s3(60,Z),H=s3(Math.max($,-1),Z).map((v,o)=>(v/N[o])**0.6),G=s3(Math.max($,6),Z).map((v,o)=>(v/N[o])**0.6),S=r3(G),F=[1.42,0.88,0.47],j=1-h0($,-1,7),P=G.map((v,o)=>v/S*(1-j)+F[o]*j),E=h0($,-1,0.6),q=Math.max(r3(H),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),R=0.92+0.06*K,z=P.map((v)=>R*v*q*E*(1-J*0.94)),I=J*B*(0.3+0.08*K-0.07*Y+0.06*U),p=(0.72-0.14*K*(1-J))*(1-J)+J,g=[(0.46+0.1*B+0.3*K)*p+I,(0.55+0.09*B+0.255*K)*p+I*0.97,(0.69+0.03*B+0.22*K)*p+I*0.9],c=r3(g),Z1=Math.min(1,Z*0.9+D*0.6);g=g.map((v,o)=>v*(1-Z1)+c*[1.03,1,0.96][o]*Z1);let h=g.map((v,o)=>v*[0.7,0.66,0.56][o]+z[o]*0.16*[1,0.96,0.88][o]);return{beam:z,sky:g,ground:h}}function p0($,J,Y){let U=null,D=0,X=new y2.OrthographicCamera;X.layers.set(2);let B=new y2.Color(16777215);return{render(K,V,M,O){if(D!==M)U?.dispose(),U=new y2.WebGLRenderTarget(M,M,{minFilter:y2.NearestFilter,magFilter:y2.NearestFilter,generateMipmaps:!1}),D=M;let Z=new y2.Box3().setFromPoints(V),N=Z.getCenter(new y2.Vector3);X.position.set(N.x,Z.max.y+10,N.z),X.up.set(0,0,-1),X.lookAt(N.x,Z.min.y,N.z),X.updateMatrixWorld();let H=Math.max(Z.max.x-Z.min.x,Z.max.z-Z.min.z);Object.assign(X,{left:-H/2,right:H/2,top:H/2,bottom:-H/2,near:1,far:Z.max.y-Z.min.y+20}),X.updateProjectionMatrix(),J.envTopMatrix.value.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),J.envTopInfo.value.set(H,X.far-X.near,0,0);let{background:G,overrideMaterial:S}=K,F=$.getRenderTarget();K.background=B,K.overrideMaterial=Y;let j=(P)=>{$.setRenderTarget(P),$.render(K,X)};if(O)O(U,j);else j(U);$.setRenderTarget(F),K.overrideMaterial=S,K.background=G,J.envTop.value=U.texture},dispose(){U?.dispose(),J.envTop.value=null}}}var $8=`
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
`;var g7=40;function m0($,J,Y){let U=new t2.Scene,D=new t2.Camera,X=new t2.Frustum,B=new t2.Matrix4,K=J.map(([E,q])=>new t2.Box3(new t2.Vector3(E,-12,q),new t2.Vector3(E+64,20,q+64))),V=matchMedia("(prefers-reduced-motion: reduce)"),M={...T1,frame:{value:null},crop:{value:new t2.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new t2.Matrix4},upUV:{value:new t2.Vector2},ceiling:{value:1},texel:{value:new t2.Vector2(1,1)}},O=new t2.Vector4,Z=new t2.ShaderMaterial({uniforms:M,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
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
      }`}),N=new t2.Mesh(new t2.PlaneGeometry(2,2),Z);N.frustumCulled=!1,U.add(N);let H,G;function S(){clearTimeout(H),cancelAnimationFrame(G)}function F(){if(document.hidden||!M.frame.value)return;if(M.seconds.value=performance.now()/1000,$.render(U,D),M.waves.value>0&&!V.matches)H=setTimeout(()=>{G=requestAnimationFrame(F)},40)}function j(E){return E.updateMatrixWorld(),X.setFromProjectionMatrix(B.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse)),K.some((q)=>X.intersectsBox(q))}function P(){if(S(),!document.hidden)Y()}return V.addEventListener("change",P),document.addEventListener("visibilitychange",P),{reach(E){return E.updateMatrixWorld(),O.set(0,1,0,0).applyMatrix4(E.matrixWorldInverse),2*g7*Math.abs(O.y)},eligible(E){return!V.matches&&!document.hidden&&j(E)},present(E,q,R){S(),M.frame.value=q.texture,M.crop.value.copy(q.crop),M.ceiling.value=q.ceiling??1;let z=q.texture.image;if(z?.width)M.texel.value.set(1/z.width,1/z.height);M.waves.value=R,M.toWorld.value.multiplyMatrices(E.matrixWorld,E.projectionMatrixInverse),O.set(0,1,0,0).applyMatrix4(E.matrixWorldInverse).applyMatrix4(E.projectionMatrix),M.upUV.value.set(O.x*0.5,O.y*0.5),F()},stop:S,release(){S(),M.frame.value=null}}}var g8=($)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+$+"</svg>",v7={gate:g8('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6a3 3 0 0 1 6 0v6"/><path d="M3 20h18"/>'),library:g8('<path d="M5 4.5h4.5a2.5 2.5 0 0 1 2.5 2.5v13a2 2 0 0 0-2-2H5z"/><path d="M19 4.5h-4.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h5z"/>'),water:g8('<path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),food:g8('<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.2 1.3-3.5 3.7-3.5 7v3H17"/>'),sport:g8('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/><path d="M6 6c3 2.5 3 9.5 0 12M18 6c-3 2.5-3 9.5 0 12"/>'),home:g8('<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'),monument:g8('<path d="M10 3h4l1 13H9z"/><path d="M7 16h10v4H7z"/><path d="M5 20h14"/>'),garden:g8('<path d="M12 21v-7"/><path d="M12 14c-4 0-6.5-2.8-6.5-6.5C9.5 7.5 12 10 12 14Z"/><path d="M12 14c4 0 6.5-2.8 6.5-6.5-4 0-6.5 2.5-6.5 6.5Z"/>'),hall:g8('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>'),station:g8('<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9.5 14h.01M14.5 14h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4"/>'),building:g8('<path d="M5 20.5V5.5l7-2v17M12 7.5l7 2v11"/><path d="M8 8h1M8 11h1M8 14h1M15 12h1M15 15h1"/><path d="M3 20.5h18"/>'),road:g8('<path d="M8 3.5 5 20.5M16 3.5l3 17"/><path d="M12 4v2.5M12 10.5v3M12 17.5v3"/>'),pin:g8('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>')},x7=[["station",/站|地铁|出口/],["road",/路$|街$|大道|道路|胡同/],["gate",/[东西南北]门|校门|门$/],["library",/图书馆|书馆|档案馆|书店/],["water",/湖|池|河|塘|泉|溪|水/],["food",/食堂|餐厅|饭|咖啡|面包|超市|小吃|美食/],["sport",/体育|运动|球场|操场|游泳|田径|健身|网球|篮球|足球/],["home",/宿舍|公寓|斋|学生.*楼|家属|住宅|楼群|园区|里$/],["monument",/像$|碑|塔|钟|亭|雕|石舫|华表|日晷/],["garden",/园$|花园|林|山|岛|草坪/],["hall",/讲堂|礼堂|剧院|博物馆|纪念馆|艺术馆|展览|音乐厅/],["building",/楼|馆|院|中心|所|厅|堂|室|部|系/]];function b7($="",J=""){for(let Y of[$,J])for(let[U,D]of x7)if(D.test(Y))return U;return"pin"}function c0($,J){return v7[b7($,J)]}function l0($,J,Y){let[U,D,X,B]=d0.bounds,K=360,V=J.getAzimuthalAngle(),M=J.getPolarAngle(),O=Math.sin(V),Z=Math.cos(V),N=Math.max(0.1,Math.cos(M)),H=Math.sin(M)/N,G=($.right-$.left)/($.top-$.bottom),S=G*Math.abs(Z)+Math.abs(O)/N,F=G*Math.abs(O)+Math.abs(Z)/N,j=Math.min((X-U-720)/S,(B-D-720)/F),P=Math.min(($.top-$.bottom)/$.zoom,j),E=J.target,q=(v,o,_)=>Math.max(o,Math.min(_,v));E.y=q(E.y,-10,100);let R=P*S/2,z=P*F/2,I=E.y*H*O,p=E.y*H*Z;E.x=q(E.x,Math.max(Y[0],U+360+R+I),Math.min(Y[2],X-360-R+I)),E.z=q(E.z,Math.max(Y[1],D+360+z+p),Math.min(Y[3],B-360-z+p));let g=P*0.65*H+500,c=Math.max(3600,g+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(c).add(E);let Z1=($.top-$.bottom)/P,h=c+g+400;if(Math.abs($.zoom-Z1)>0.0000000001||Math.abs($.far-h)>0.001)$.zoom=Z1,$.far=h,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as A8 from"three";function o0($){let J=new A8.OrthographicCamera,Y=new A8.Matrix4,U=new A8.Matrix4,D=new A8.Vector2,X=new A8.Vector4,B={texture:null,crop:X,drawn:!1,ceiling:1},K=new Map,V=null,M="",O=!1,Z=!1,N=[0,0,0,0],H=[],G=new A8.Vector3;function S(j,P){let E=1/0,q=1/0,R=-1/0,z=-1/0;for(let I of H)for(let p=0;p<8;p++){G.set(p&1?I.max.x:I.min.x,p&2?I.max.y:I.min.y,p&4?I.max.z:I.min.z).applyMatrix4(U);let g=(G.x+1)/2*j,c=(G.y+1)/2*P;E=Math.min(E,g),q=Math.min(q,c),R=Math.max(R,g),z=Math.max(z,c)}return E=Math.max(N[0],Math.floor(E)-2),q=Math.max(N[1],Math.floor(q)-2),R=Math.min(N[2],Math.ceil(R)+2),z=Math.min(N[3],Math.ceil(z)+2),R>E&&z>q?[E,q,R-E,z-q]:null}function F(j){Y.copy(U).multiply(j.matrixWorld).multiply(j.projectionMatrixInverse);let P=Y.elements;X.set(P[0],P[5],(1+P[12]-P[0])/2,(1+P[13]-P[5])/2)}return{get damageDraw(){return Boolean(B.damageDraw)},invalidate(){O=!1,H.length=0},damage(j){if(!O)return;for(let P of j)H.push(P.clone())},get scissored(){return N[2]-N[0]<(V?.width||0)||N[3]-N[1]<(V?.height||0)},release(){for(let j of K.values())j.dispose();K.clear(),V=null,M="",B.texture=null,O=!1},capture(j,P,E=1,q=4,R=0){if(j.updateMatrixWorld(),$.getDrawingBufferSize(D),E<1)D.set(Math.max(1,Math.round(D.x*E)),Math.max(1,Math.round(D.y*E)));q=Math.min(q,$.capabilities.maxSamples);let z=E+"/"+q;if(z!==M)M=z,O=!1,V=K.get(M)||null;B.drawn=!1;let I=0.87,p=Math.ceil(D.y*(1/I-1)/2),g=R?Math.ceil(D.y*0.75):0,c=(j.top-j.bottom)/j.zoom/D.y,Z1=R?Math.min(p+g,Math.max(p,Math.ceil(R/c))):0,h=D.x+2*Math.ceil(D.x*(1/I-1)/2),v=D.y+2*p+g;if(!V){V=new A8.WebGLRenderTarget(h,v,{minFilter:A8.LinearFilter,magFilter:A8.LinearFilter,generateMipmaps:!1,samples:q}),K.set(M,V);for(let[l,X1]of K)if(K.size>2&&X1!==V)X1.dispose(),K.delete(l)}else if(V.width!==h||V.height!==v)V.setSize(h,v),O=!1;if(O)F(j);if(O)X.z=Math.round(X.z*h)/h,X.w=Math.round(X.w*v)/v;let o=X.z*h,_=X.w*v,d=o+X.x*h,t=Math.min(v,_+X.y*v+Z1),f=16,n=!O||J.quaternion.angleTo(j.quaternion)>0.000001||Math.abs(X.x*h/D.x-1)>0.00001||Math.abs(X.y*v/D.y-1)>0.00001;if(n||o<N[0]+(R&&N[0]>0?f:0)-0.001||_<N[1]-0.001||d>N[2]-(R&&N[2]<h?f:0)+0.001||t>N[3]+0.001||_+X.y*v>N[3]+0.001){J.copy(j),J.left*=h/D.x,J.right*=h/D.x;let l=j.top+j.bottom+g*(j.top-j.bottom)/D.y/j.zoom,X1=(j.top-j.bottom)*(D.y+2*p+g)/D.y/2;J.top=l/2+X1,J.bottom=l/2-X1,J.updateProjectionMatrix(),J.updateMatrixWorld(),U.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse);let F1=(h-D.x)/2,S1=Z&&n,x1=R?Math.min(v,2*p+D.y+Z1):v;if(S1)N.splice(0,4,Math.max(0,F1-(R?f:0)),p,Math.min(h,F1+D.x+(R?f:0)),R?x1:p+D.y);else N.splice(0,4,0,0,h,x1);let $2=$.getRenderTarget();V.scissor.set(N[0],N[1],N[2]-N[0],N[3]-N[1]),V.scissorTest=S1,$.setRenderTarget(V);try{P(J)}finally{V.scissorTest=!1,V.scissor.set(0,0,h,v),$.setRenderTarget($2)}O=!0,B.drawn=!0,H.length=0,F(j),Z=!0}else if(H.length){let l=S(h,v);if(H.length=0,l){let X1=$.getRenderTarget();V.scissor.set(...l),V.scissorTest=!0,$.setRenderTarget(V),B.damageDraw=!0;try{P(J)}finally{B.damageDraw=!1,V.scissorTest=!1,V.scissor.set(0,0,h,v),$.setRenderTarget(X1)}B.drawn=!0}Z=!1}else Z=!1;return B.texture=V.texture,B.ceiling=N[3]/v,B}}}import*as j2 from"three";import*as i0 from"three";var n0={"art/3d/campus-first.bin.gz":{revision:"dd8c861ceaca632f",scale:0.06,sha:"5e47340f0577ab2c",source:"art/3d/catalog.json",triangles:29011},"art/3d/geography-first.webp":{revision:"07bd14759bd7e4b4",sha:"542c60bfadc7cb0a",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"eea088df6dbe413e",sha:"0cc3fa6020fd0118",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"85965cd9deb3eecf",sha:"381e8d171cccb149",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"bee6e7e158998b73",sha:"70f83fba4e348ffc",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"0e355544d0266bf1",sha:"3848968e363a1bb8",source:"art/tsinghua/terrain.dat"}};function G8($,J){let Y=globalThis.campusEarly,U=Y?.get($);if(U)return Y.delete($),U;return fetch($,J)}function t3($){let J=n0[$]?.revision;return J?$+"?v="+J:$}function U3($){let J=t3($);return globalThis.campusEarly?.has(J)?J:null}function z3(){let $;return{promise:new Promise((Y)=>{$=Y}),open:$}}var s0=z3(),r0=z3(),a0=z3(),k3=s0.promise,F8=r0.promise,y7=a0.promise;function t0(){r0.open()}var K3=F8.then(()=>v8()),e0=z3(),G3=e0.promise.then(()=>v8());function $5(){e0.open()}function J5(){s0.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function Z5(){a0.open()}var v8=()=>y7.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)}));async function u7($,J=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...J&&{imageOrientation:"flipY"}})}catch{}let Y=URL.createObjectURL($);try{let U=new Image;return U.src=Y,await U.decode(),U}finally{URL.revokeObjectURL(Y)}}async function K8($,{priority:J,cache:Y,flipY:U=!1}={}){let D={...J&&{priority:J},...Y&&{cache:Y}},X=await(J||Y?fetch($,D):G8($));if(!X.ok)throw Error($+" "+X.status);let B=await u7(await X.blob(),U),K=new i0.Texture(B);return K.flipY=U&&!(globalThis.ImageBitmap&&B instanceof ImageBitmap),K.needsUpdate=!0,K}import*as R8 from"three";function C3($,J,Y,U){let D=Y.reduce((G,S)=>G+S.position.length/3,0),X=Object.fromEntries(Object.entries(U).map(([G,S])=>[G,new Float32Array(D*S)])),B=Object.fromEntries(Object.entries(X).map(([G,S])=>[G,new R8.BufferAttribute(S,U[G])])),K=()=>{let G=new R8.BufferGeometry;for(let[S,F]of Object.entries(B))G.setAttribute(S,F);return G},V=[],M=X.position,O=new R8.Vector3,Z=0;for(let G of Y){let S=G.position.length/3;for(let[E,q]of Object.entries(X))q.set(G[E],Z*U[E]);let F=K();F.setDrawRange(Z,S);let j=F.boundingBox=new R8.Box3;for(let E=Z;E<Z+S;E++)j.expandByPoint(O.fromArray(M,E*3));F.boundingSphere=j.getBoundingSphere(new R8.Sphere);let P=new R8.Mesh(F,J);$.add(P),V.push(P),Z+=S}let N=K();N.boundingBox=V.reduce((G,S)=>G.union(S.geometry.boundingBox),new R8.Box3),N.boundingSphere=N.boundingBox.getBoundingSphere(new R8.Sphere);let H=new R8.Mesh(N,J);return H.visible=!1,$.add(H),{setWide(G){if(H.visible===G)return;H.visible=G;for(let S of V)S.visible=!G}}}var e3=null;function X5($){e3=$}function i8($,J){if(!e3){J();return}let Y=!1,U=()=>{if(!Y)Y=!0,J()};e3($).then(U,U)}var x8=-1,w3=-0.5,Y5=2.5;var Q5="art/tsinghua/";async function T3($){return u2(Q5+$+".json",{options:{cache:"no-cache"},fetcher:G8})}async function K5(){await F8;let[$,J,Y]=await Promise.all([u2(Q5+"street-mesh.bin.gz",{read:"blob"}),T3("field-lines"),T3("oneway")]),U=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(U.length%7)throw Error("Incomplete regional pavement mesh");return{packed:U,lines:J,directions:Y}}function H5($,J,Y,U){let D=new j2.Group,X=new Map,B=null,K=!1,V=()=>new j2.BufferGeometry().setAttribute("position",new j2.Float32BufferAttribute([],3)),M=2,O={value:0},Z=new j2.Vector2,N=new j2.MeshBasicMaterial({color:14737102,side:j2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,transparent:!0,depthWrite:!1,blending:j2.CustomBlending,blendEquation:j2.AddEquation,blendSrc:j2.SrcAlphaFactor,blendDst:j2.OneMinusSrcAlphaFactor,blendSrcAlpha:j2.ZeroFactor,blendDstAlpha:j2.OneFactor});N.onBeforeCompile=(F)=>{F.uniforms.linePixel=O,F.vertexShader=F.vertexShader.replace("void main() {",`attribute vec3 across;uniform float linePixel;varying float vCover;
void main() {`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float hw=length(across),need=.5*${M.toFixed(2)}*linePixel;vCover=1.;
        if(hw>0. && hw<need){transformed+=across*(need/hw-1.);vCover=hw/need;}`),F.fragmentShader=F.fragmentShader.replace("void main() {",`varying float vCover;
void main() {`).replace("vec4 diffuseColor = vec4( diffuse, opacity );","vec4 diffuseColor = vec4( diffuse, opacity*vCover );")};let H=new j2.Mesh(V(),N);H.onBeforeRender=(F,j,P)=>{if(!P.isOrthographicCamera){O.value=0;return}let E=F.getRenderTarget(),q=E?E.height:F.getDrawingBufferSize(Z).y;O.value=(P.top-P.bottom)/P.zoom/Math.max(1,q)};let G=new j2.Mesh(V(),new j2.MeshBasicMaterial({color:16772013,side:j2.DoubleSide}));G.visible=!1,D.add(G),$.add(D,H),Promise.all([Y,v8()]).then(([F])=>S(F)).catch((F)=>console.error("Regional streets",F));function S({packed:F,lines:j,directions:P}){let E=new j2.ShaderMaterial({uniforms:J.thematic,side:j2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${$8}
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
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});for(let I=0;I<F.length;I+=7){let p=F[I+6],g=Math.floor(F[I]/24000)+","+Math.floor(F[I+1]/24000);if(!X.has(g))X.set(g,{pos:[],kind:[]});let c=X.get(g);for(let Z1=0;Z1<3;Z1++){let h=F[I+Z1*2]/100,v=F[I+Z1*2+1]/100,o=p===1?0.19:p===2?0.11:p===3?0.13:0.23+(p-4)*0.035;c.pos.push(h,J.height(h,v)+o,v),c.kind.push(p)}}if(X.size)B=C3(D,E,[...X.values()].map((I)=>({position:I.pos,roadType:I.kind})),{position:3,roadType:1}),B.setWide(K),D.traverse((I)=>{if(I.isMesh)I.renderOrder=w3});let q=[],R=[];for(let I of j)for(let p=1;p<I.length;p++){let _=function(d,t){let f=g[0]+(c[0]-g[0])*d+h*t,n=g[1]+(c[1]-g[1])*d+v*t;return[f,J.height(f,n)+0.06,n]},g=I[p-1],c=I[p],Z1=Math.hypot(c[0]-g[0],c[1]-g[1]);if(Z1<0.01)continue;let h=(c[1]-g[1])*0.09/Z1,v=(g[0]-c[0])*0.09/Z1,o=Math.ceil(Z1/3);for(let d=0;d<o;d++){let t=d/o,f=(d+1)/o;for(let n of[_(t,-1),_(f,-1),_(f,1),_(t,-1),_(f,1),_(t,1)])q.push(...n);for(let n of[-1,-1,1,-1,1,1])R.push(h*n,0,v*n)}}H.geometry.dispose(),H.geometry=new j2.BufferGeometry,H.geometry.setAttribute("position",new j2.Float32BufferAttribute(q,3)),H.geometry.setAttribute("across",new j2.Float32BufferAttribute(R,3));let z=[];for(let[I,p,g,c]of P)for(let[Z1,h]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let v=I+Z1*g-h*c,o=p+Z1*c+h*g;z.push(v,J.height(v,o)+0.53,o)}G.geometry.dispose(),G.geometry=new j2.BufferGeometry,G.geometry.setAttribute("position",new j2.Float32BufferAttribute(z,3)),U()}return{roads:D,sports:H,guide:G,setWide(F){K=F,B?.setWide(F)}}}import*as P8 from"three";var B5=1.5;function h7($){let J=new DataView($),Y=J.getInt32(0,!0),U=[],D=4;for(let X=0;X<Y;X++){let B=J.getUint16(D,!0),K=J.getUint8(D+2),V=J.getUint8(D+3),M=J.getUint8(D+4),O=J.getUint8(D+5)/8;D+=6;let Z=J.getInt32(D,!0),N=J.getInt32(D+4,!0);D+=8;let H=[[Z/4,N/4]];for(let S=1;S<B;S++)Z+=J.getInt16(D,!0),N+=J.getInt16(D+2,!0),D+=4,H.push([Z/4,N/4]);let G=new Uint8Array($,D,B-1).slice();D+=B-1,U.push({points:H,cls:K,lanes:V,oneway:M&1,layer:M>>1&7,over:M>>4&1,half:O,marks:G})}return U}async function V5(){await F8;let $=await u2("art/environment/city-streets.bin.gz",{read:"blob"});return h7(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function W5($,J,Y,U,D,X){let B={...U.thematic,viewport:{value:new P8.Vector2(1,1)},depthScale:{value:0.0001}},K=new P8.ShaderMaterial({uniforms:B,side:P8.DoubleSide,vertexShader:`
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
    }`}),V=new P8.Mesh(new P8.BufferGeometry,K);V.frustumCulled=!1,V.visible=!1;let M=new P8.Vector2;V.onBeforeRender=(Z,N,H)=>{Z.getDrawingBufferSize(M);let G=Z.getRenderTarget();if(G)M.set(G.width,G.height);B.viewport.value.copy(M),B.depthScale.value=0.2/Math.max(1,H.far-H.near)},$.add(V),Promise.all([D,v8()]).then(([Z])=>O(Z)).catch((Z)=>console.error("City streets",Z));function O(Z){let[N,H,G,S]=Y,F=[],j=[],P=[],E=[],q=[];for(let z of Z){let I=[],p=[];for(let f=1;f<z.points.length;f++){let[n,l]=z.points[f-1],[X1,F1]=z.points[f],S1=Math.hypot(X1-n,F1-l),x1=Math.max(n,X1)>N-50&&Math.min(n,X1)<G+50&&Math.max(l,F1)>H-50&&Math.min(l,F1)<S+50,$2=Math.max(1,Math.ceil(S1/(x1?12:400)));for(let J2=f===1?0:1;J2<=$2;J2++)if(I.push([n+(X1-n)*J2/$2,l+(F1-l)*J2/$2]),J2>0)p.push(z.marks[f-1])}if(I.length<2)continue;let g=[0];for(let f=1;f<I.length;f++)g.push(g[f-1]+Math.hypot(I[f][0]-I[f-1][0],I[f][1]-I[f-1][1]));let c=I.map(([f,n])=>J(f,n)),Z1=new Float32Array(I.length);for(let f=1;f<I.length;f++){let[n,l]=I[f-1],[X1,F1]=I[f],S1=g[f]-g[f-1],x1=Math.ceil(S1/3),$2=0;if(S1<60)for(let J2=1;J2<x1;J2++){let E2=J2/x1;$2=Math.max($2,J(n+(X1-n)*E2,l+(F1-l)*E2)-(c[f-1]+(c[f]-c[f-1])*E2))}Z1[f-1]=Math.max(Z1[f-1],$2),Z1[f]=Math.max(Z1[f],$2)}let h=z.half,v=(f,n)=>{let l=n[0]-f[0],X1=n[1]-f[1],F1=Math.hypot(l,X1)||1;return[l/F1,X1/F1]},o=v(I[0],I[1]),_=v(I.at(-2),I.at(-1)),d=[],t=I.length-1;d.push([I[0][0]-o[0]*h,I[0][1]-o[1]*h,c[0]+Z1[0],-o[1],o[0],-h]);for(let f=0;f<=t;f++){let n=v(I[Math.max(0,f-1)],I[f===0?1:f]),l=v(I[f===t?f-1:f],I[Math.min(t,f+1)]),X1=-(n[1]+l[1]),F1=n[0]+l[0],S1=Math.hypot(X1,F1);if(S1<0.001)X1=-n[1],F1=n[0];else X1/=S1,F1/=S1;let x1=Math.max(0.5,X1*-n[1]+F1*n[0]);d.push([I[f][0],I[f][1],c[f]+Z1[f],X1/x1,F1/x1,g[f]])}d.push([I[t][0]+_[0]*h,I[t][1]+_[1]*h,c[t]+Z1[t],-_[1],_[0],g[t]+h]);for(let f=1;f<d.length;f++){let n=f===1||f===d.length-1?0:p[f-2],l=F.length/3;for(let[X1,F1,S1,x1,$2,J2]of[d[f-1],d[f]])for(let E2 of[-1,1])F.push(X1,S1,F1),j.push(x1,$2),P.push(z.half,E2,J2,n),E.push(z.lanes,z.oneway,z.cls+4*z.layer+32*z.over);q.push(l,l+1,l+2,l+1,l+3,l+2)}}let R=V.geometry;R.setAttribute("position",new P8.Float32BufferAttribute(F,3)),R.setAttribute("miter",new P8.Float32BufferAttribute(j,2)),R.setAttribute("road",new P8.Float32BufferAttribute(P,4)),R.setAttribute("meta",new P8.Float32BufferAttribute(E,3)),R.setIndex(q),V.visible=!0,X()}return{mesh:V}}import*as a2 from"three";function p7($){let J=new DataView($),Y=J.getInt32(0,!0),U=[],D=4;for(let X=0;X<Y;X++){let B=J.getUint16(D,!0),K=J.getUint16(D+2,!0)/10,V=[J.getUint8(D+4),J.getUint8(D+5),J.getUint8(D+6)],M=J.getUint8(D+7)/10,O=J.getInt32(D+8,!0),Z=J.getInt32(D+12,!0);D+=16;let N=[[O/4,Z/4]];for(let H=1;H<B;H++)O+=J.getInt16(D,!0),Z+=J.getInt16(D+2,!0),D+=4,N.push([O/4,Z/4]);U.push({points:N,height:K,rgb:V,lift:M})}return U}async function N5(){await F8;let $=await u2("art/environment/city-blocks.bin.gz",{read:"blob"});return p7(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function M5($,J,Y,U){let D=new a2.ShaderMaterial({uniforms:T1,side:a2.DoubleSide,vertexShader:`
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
    }`}),X=new a2.Mesh(new a2.BufferGeometry,D);X.renderOrder=x8,X.visible=!1,X.layers.enable(2),$.add(X),Promise.all([Y,v8()]).then(([K])=>B(K)).catch((K)=>console.error("City blocks",K));function B(K){let V=0,M=0,O=[];for(let q of K){let R=q.points,z=0;for(let o=0;o<R.length;o++){let[_,d]=R[o],[t,f]=R[(o+1)%R.length];z+=_*f-t*d}let I=z<0?R.slice().reverse():R,p=I.map(([o,_])=>new a2.Vector2(o,_)),g=a2.ShapeUtils.triangulateShape(p,[]),c=I.map(([o,_])=>J(o,_)),Z1=Math.min(...c),h=q.lift>0?Z1+q.lift:Z1-0.6,v=Z1+q.height;O.push({ring:I,faces:g,bottom:h,top:v,rgb:q.rgb,under:q.lift>0}),V+=I.length*4+I.length*(q.lift>0?2:1),M+=I.length*2+g.length*(q.lift>0?2:1)}let Z=new Float32Array(V*3),N=new Float32Array(V*3),H=new Uint8Array(V*4),G=new Float32Array(V),S=new Uint32Array(M*3),F=0,j=0,P=(q,R,z,I,p,g,c,Z1)=>{return Z.set([q,R,z],F*3),N.set([I,p,g],F*3),H.set([c[0],c[1],c[2],255],F*4),G[F]=Z1,F++};for(let q of O){let{ring:R,faces:z,bottom:I,top:p,rgb:g,under:c}=q,Z1=R.length;for(let v=0;v<Z1;v++){let[o,_]=R[v],[d,t]=R[(v+1)%Z1],f=d-o,n=t-_,l=Math.hypot(f,n)||1,X1=n/l,F1=-f/l,S1=P(o,I,_,X1,0,F1,g,I),x1=P(d,I,t,X1,0,F1,g,I),$2=P(d,p,t,X1,0,F1,g,I),J2=P(o,p,_,X1,0,F1,g,I);S.set([S1,$2,x1,S1,J2,$2],j),j+=6}let h=F;for(let[v,o]of R)P(v,p,o,0,1,0,g,I);for(let[v,o,_]of z)S.set([h+v,h+_,h+o],j),j+=3;if(c){let v=F;for(let[o,_]of R)P(o,I,_,0,-1,0,g,I-8);for(let[o,_,d]of z)S.set([v+o,v+_,v+d],j),j+=3}}let E=X.geometry;E.setAttribute("position",new a2.BufferAttribute(Z,3)),E.setAttribute("normal",new a2.BufferAttribute(N,3)),E.setAttribute("tint",new a2.BufferAttribute(H,4,!0)),E.setAttribute("base",new a2.BufferAttribute(G,1)),E.setIndex(new a2.BufferAttribute(S,1)),E.computeBoundingSphere(),X.userData.stats={blocks:K.length,vertices:V,triangles:M},X.visible=!0,U()}return{mesh:X}}function m7($){let J=new DataView($),Y=J.getInt32(0,!0),U=[];for(let D=0,X=4;D<Y;D++,X+=6)U.push([J.getInt16(X,!0)/4,J.getInt16(X+2,!0)/4,J.getUint8(X+4,!0)/10,J.getUint8(X+5)]);return U}async function U5(){await F8;let $=await u2("art/environment/city-trees.bin.gz",{read:"blob"});return m7(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function G5($,J,Y,U){let D=new a2.ShaderMaterial({uniforms:T1,vertexShader:`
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
    }`}),X=new a2.Mesh(new a2.BufferGeometry,D);X.renderOrder=x8,X.visible=!1,X.layers.enable(2),$.add(X),Promise.all([Y,v8()]).then(([K])=>B(K)).catch((K)=>console.error("City trees",K));function B(K){let V=[[0.62,0.8,0.5],[0,1,0],[-0.52,0.74,0.5]],M=[[0,1,0]];for(let[I,p,g]of V)for(let c=0;c<8;c++){let Z1=(c+g)/8*Math.PI*2;M.push([Math.cos(Z1)*p,I,Math.sin(Z1)*p])}M.push([0,-0.8,0]);let O=[],Z=M.length-1;for(let I=0;I<8;I++){let p=(I+1)%8;O.push(0,1+p,1+I);for(let g=0;g<2;g++){let c=1+g*8,Z1=c+8;if(g===0)O.push(c+I,c+p,Z1+p,c+I,Z1+p,Z1+I);else O.push(c+I,c+p,Z1+I,c+p,Z1+p,Z1+I)}O.push(Z,17+I,17+p)}let N=new a2.CylinderGeometry(0.16,0.22,1,4,1,!0),H={pos:[...N.getAttribute("position").array],nor:[...N.getAttribute("normal").array],idx:[...N.index.array]};N.dispose();let G=M.length+H.pos.length/3,S=O.length+H.idx.length,F=new Float32Array(K.length*G*3),j=new Int8Array(K.length*G*3),P=new Uint8Array(K.length*G*2),E=new Uint32Array(K.length*S),q=0,R=0;for(let[I,[p,g,c]]of K.entries()){let Z1=J(p,g),h=c*0.86,v=2.6+c*0.6,o=Math.abs(Math.sin(I*12.9898)*43758.5453)%1,_=0.92+0.16*(o*7.3%1),d=o*Math.PI/4,t=Math.cos(d),f=Math.sin(d),n=q;for(let[X1,F1,S1]of M){let x1=X1*t-S1*f,$2=X1*f+S1*t;F.set([p+x1*c,Z1+v+F1*h,g+$2*c],q*3);let J2=Math.hypot(x1,F1*c/h,$2)||1;j.set([x1/J2*127,F1*c/h/J2*127,$2/J2*127].map(Math.round),q*3),P.set([Math.round(o*255),Math.round(_/1.2*255)],q*2),q++}for(let X1 of O)E[R++]=n+X1;let l=q;for(let X1=0;X1<H.pos.length;X1+=3)F.set([p+H.pos[X1],Z1-0.3+(H.pos[X1+1]+0.5)*(v-h*0.4+0.3),g+H.pos[X1+2]],q*3),j.set([H.nor[X1]*127,H.nor[X1+1]*127,H.nor[X1+2]*127].map(Math.round),q*3),P.set([0,0],q*2),q++;for(let X1 of H.idx)E[R++]=l+X1}let z=X.geometry;z.setAttribute("position",new a2.BufferAttribute(F,3)),z.setAttribute("normal",new a2.BufferAttribute(j,3,!0)),z.setAttribute("tint",new a2.BufferAttribute(P,2,!0)),z.setIndex(new a2.BufferAttribute(E,1)),z.computeBoundingSphere(),X.userData.stats={trees:K.length,vertices:q,triangles:R/3},X.visible=!0,U()}return{mesh:X}}import*as p1 from"three";function c7($,J,Y,U,D){let X=document.createElement("canvas");X.width=X.height=$*2;let B=X.getContext("2d");if(!B)return"none";B.scale(2,2),B.lineCap="round";let K=Y==="rain"||Y==="mixed"||Y==="hail",V=K?J?14800:10500:J?22500:16500,M=Math.round($*$*U/V),O=Math.ceil(Math.sqrt(M)),Z=Math.ceil(M/O);for(let N=0;N<M;N++){let H=(N%O+0.09+Math.random()*0.82)*$/O,G=(Math.floor(N/O)+0.12+Math.random()*0.7)*$/Z,S=0.65+Math.random()*0.35;if(B.globalAlpha=S,B.beginPath(),Y==="rain"||K&&N%3!==0){let F=(J?10:6)*S;B.moveTo(H,G),B.lineTo(H+F*0.16,G+F),B.lineWidth=J?1.1:0.9,B.strokeStyle=J?"#eaf3f986":D?"#bdd6e85c":"#cbdce672",B.stroke()}else B.arc(H,G,(Y==="grains"||Y==="hail"?1.1:J?1.9:1.25)*S,0,2*Math.PI),B.fillStyle=J?"#fffef0ec":"#dfecf5bb",B.fill()}return"url("+X.toDataURL()+")"}function D5($,J){let Y=$.querySelector(".sky-wash"),U=matchMedia("(prefers-reduced-motion: reduce)"),D=new Map,X="clear",B=!1,K=!1,V=!0;function M(){let{particles:O,rain:Z,snow:N}=H3[X],H=V&&!B&&!document.hidden&&!U.matches&&O&&$.isConnected;if(H){let G=X+(K?"-night":"");if(J.dataset.tile!==G){if(!D.has(G))D.set(G,[331,463].map((j,P)=>c7(j,P===1,O,(O==="rain"?0.75:0.45)+3.6*Math.max(Z*Z,N*N),K)));let[S,F]=D.get(G);J.style.setProperty("--far-particles",S),J.style.setProperty("--near-particles",F),J.dataset.tile=G,J.dataset.weather=["rain","hail"].includes(O)?"rain":"snow",J.dataset.heavy=String(N>0.8)}}J.hidden=!H}return document.addEventListener("visibilitychange",M),U.addEventListener("change",M),{update(O,Z,N,H){X=O,K=Z<0.35,V=H,Y.hidden=!H;let G=H3[O],S=G.cloud>0.3||G.haze>0.7||G.snow>0.15||G.rain>0.25,F=(q,R,z)=>{return q=Math.min(1,Math.max(0,(q-R)/(z-R))),q*q*(3-2*q)},j=1-F(N,4,16),P=1-F(N,-4,0.5),E=1-F(N,-9,-4);Y.dataset.tone=S&&!K?G.snow>0.15?"snow":G.haze>0.7?"fog":G.rain>0.25?"rain":"cloud":"sky";for(let[q,R]of[["--golden",j],["--blue",P],["--night",S?1:E]])Y.style.setProperty(q,R.toFixed(3));M()},suspend(){B=!0,M()},resume(){B=!1,M()}}}var h2=p1.MathUtils.smoothstep,d7={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},l7=new p1.Vector3;function I5($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let J=Date.parse($+"T12:00:00Z");return Number.isFinite(J)&&new Date(J).toISOString().slice(0,10)===$}function _5($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var V3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function o7($){let J=a3($),{alt:Y}=$,U=1+0.6*(1-h2(Y,2,12))*(1-h2(-Y,1.5,7));if(U>1){for(let N of["sky","ground"])J[N]=J[N].map((H)=>H*U);J.beam=J.beam.map((N)=>N*(1+(U-1)*0.5))}let D=h2(Y,3,14);if(D<=0)return O5(J,$);let X=a3({...$,alt:Math.max(Y,55),daylight:1}),B=V3(J.beam),K=V3(X.beam);if(B>0.0001&&K>0.0001)J.beam=J.beam.map((N,H)=>N+(X.beam[H]*B/K-N)*0.85*D);let V=(N)=>V3(N.beam)*Math.max(0,Math.sin(Y*Math.PI/180))+V3(N.sky),M=Math.max(0,Math.sin(55*Math.PI/180)),O=V3(X.beam)*M+V3(X.sky),Z=1+(Math.min(1.25,Math.max(1,Math.sqrt(O/Math.max(0.05,V(J)))))-1)*D;for(let N of["beam","sky","ground"])J[N]=J[N].map((H)=>H*Z);return O5(J,$)}var D3=($,J,Y)=>$.map((U,D)=>U+(J[D]-U)*Y);function O5($,{alt:J,cloud:Y,rain:U,snow:D,haze:X}){let B=Math.max(0,1-Y*1.6)*Math.max(0,1-U*2)*Math.max(0,1-D*2)*(1-0.5*X),K=h2(J,-8,-3.5)*(1-h2(J,9,22))*B;if(K<=0)return $;let V=Math.min(1,Math.max(0,(J-0.5)/14)),M=[1,0.56+0.35*V,0.27+0.5*V**1.3],O=V3(M),Z=(1+0.32*h2(J,0,8))*h2(J,-1,3)*(1-Y*0.94),N=M.map((S)=>S/O*Z),H=D3(D3([0.32,0.42,0.64],[0.44,0.46,0.55],h2(J,-2.5,0.5)),[0.36,0.41,0.52],h2(J,1,6)),G=H.map((S,F)=>S*[0.66,0.63,0.55][F]+N[F]*0.2*[1,0.93,0.8][F]);return{beam:D3($.beam,N,K),sky:D3($.sky,H,K),ground:D3($.ground,G,K)}}function n7({alt:$,cloud:J,rain:Y,snow:U,haze:D}){let X=Math.max(0,1-J*1.6)*Math.max(0,1-Y*2)*Math.max(0,1-U*2),B=h2($,-3.5,0.5)*(1-h2($,7,18))*X*(1+0.6*D);return D3([1,0.55,0.3],[1,0.78,0.52],h2($,-2,10)).map((K)=>K*B*(0.1+0.06*(1-h2($,2,9))))}function A5($,J,Y,U,D,X,B,K,V){let M=D5(K("view"),K("precipitation")),O=R3(),Z=O.date,N=O.minutes,H="clear",G=!0,S=!0,F=!0,j=null,P,E=null,q=0,R=!0,z=0,I=null,p=!1,g="campus-weather-beijing-v2";try{let H1=JSON.parse(localStorage.getItem(g));if(H1)I=J0(H1)}catch{}let c=39.992,Z1=116.304,h="",v,o,_="",d=-1,t=new p1.Color,f=new p1.Color(2898514),n=new p1.Color(15197654),l=new p1.Color(11197178),X1=new p1.Color(14411241),F1=new p1.Color(13547952),S1=new p1.Color(14861988),x1=new p1.Color(4874902),$2=new p1.Color,J2=()=>Math.min(p2().shadowSize,J.capabilities.maxTextureSize),E2=J2(),y1=new p1.WebGLRenderTarget(E2,E2,{minFilter:p1.NearestFilter,magFilter:p1.NearestFilter,generateMipmaps:!1}),I1=new p1.OrthographicCamera;I1.layers.set(2);let y=new p1.MeshDepthMaterial({depthPacking:p1.RGBADepthPacking,side:p1.DoubleSide}),g1=p0(J,T1,y);N8(()=>{F=!0,X()});let f1=new p1.Color(16777215),b1=new p1.Vector3(760,0,-900),Q2=new p1.DataTexture(new Uint8Array([255,255,255,255]),1,1);Q2.needsUpdate=!0;let K2=K("view").querySelector(".sky-wash"),V1,l1=[],i1=[],Z2=0,M2=1,$1=!1,K1="",P1,u1=new p1.Vector3;for(let H1 of[U.bounds[0],U.bounds[2]])for(let _1 of[U.bounds[1],U.bounds[3]])for(let O2 of[-20,150])l1.push(new p1.Vector3(H1,O2,_1));T1.envShadow.value=y1.texture,T1.envMapSize.value=E2,T1.envShadowNear.value=Q2;let X2=new p1.OrthographicCamera;X2.layers.set(2);let H2=()=>p2().shadowSize>=2048?Math.min(p2().shadowSize,J.capabilities.maxTextureSize):0,e1=null,W="",A=0,u=!1,W1=[],B1=200,e=new p1.Matrix4,D1=0,a=0,o1=250,z1=[],O1=!1,G1=!1,B2=!1,L=0,w="",m=new p1.Scene,T=new p1.OrthographicCamera(-1,1,1,-1,0,1),x=new p1.ShaderMaterial({uniforms:{source:{value:null},level:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D source;uniform float level;
      const float bayer[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
      void main(){ivec2 at=ivec2(gl_FragCoord.xy);if((bayer[(at.y&3)*4+(at.x&3)]+.5)/16.>level)discard;gl_FragColor=texelFetch(source,at,0);}`});m.add(new p1.Mesh(new p1.PlaneGeometry(2,2),x)),m.children[0].frustumCulled=!1;function N1(H1,_1){if(!O1){for(let _2=z1.length-1;_2>=0;_2--)if(z1[_2].into===H1)z1[_2].staging.dispose(),z1.splice(_2,1);_1(H1);return}let O2=z1.find((_2)=>_2.into===H1);if(!O2)O2={into:H1,staging:new p1.WebGLRenderTarget(H1.width,H1.height,{minFilter:p1.NearestFilter,magFilter:p1.NearestFilter,generateMipmaps:!1})},z1.push(O2);O2.elapsed=0,O2.last=void 0,_1(O2.staging)}function L1(){if(!z1.length)return;let H1=performance.now(),_1=J.getRenderTarget(),O2=J.autoClear;J.autoClear=!1;for(let _2=z1.length-1;_2>=0;_2--){let I2=z1[_2];I2.elapsed=(I2.elapsed||0)+(I2.last===void 0?0:Math.min(50,Math.max(0,H1-I2.last))),I2.last=H1;let R2=Math.min(1,I2.elapsed/o1);if(x.uniforms.source.value=I2.staging.texture,x.uniforms.level.value=R2,J.setRenderTarget(I2.into),J.render(m,T),R2>=1)I2.staging.dispose(),z1.splice(_2,1)}if(J.setRenderTarget(_1),J.autoClear=O2,z1.length&&!L)L=requestAnimationFrame(()=>{L=0,X()})}if(location.hash.includes("debug=1"))globalThis.__shadow=()=>({soft:z1.length,near:W,region:K1,texel:T1.envShadowTexel.value,fade:T1.envNearInfo.value.w});let Y1=new p1.Vector3,s=new p1.Vector3,q1=new p1.Vector3,M1=new p1.Vector3;N8(()=>{let H1=H2();if(e1&&e1.width!==H1)e1.dispose(),e1=null,W="",T1.envNearInfo.value.z=0,T1.envShadowNear.value=Q2,X();let _1=J2();if(_1===y1.width)return;y1.setSize(_1,_1),T1.envMapSize.value=_1,F=!0,X()});let k1=null;function R1(){k1??=F8.then(()=>K8("art/environment/lamps.webp")).then((H1)=>{H1.format=p1.RedFormat,T1.envLampMap.value=H1,X()},(H1)=>{k1=null,console.warn("Lamp map",H1)})}let[m1,U1,n1,A2]=U.bounds;T1.envLampBounds.value.set(m1,U1,n1-m1,A2-U1);let w1=new p1.BufferGeometry;w1.setAttribute("position",new p1.Float32BufferAttribute(U.lamps.flatMap(([H1,_1])=>[H1,D(H1,_1)+5.2,_1]),3));let D2=new p1.Points(w1,new p1.ShaderMaterial({uniforms:T1,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.5+projectionMatrix[1][1]*220.,2.5,9.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.72,.44),vec3(1.,.94,.79),core),envDark*(1.-.72*smoothstep(350.,1800.,envSpan))*(.70*core+.26*glow));}"}));$.add(D2);function F2(){o=$0(Z,N,c,Z1);let H1=Z+" "+c.toFixed(3)+" "+Z1.toFixed(3);if(H1!==h)h=H1,v=E5(Z,c,Z1),K("env-transit").textContent="太阳正午 "+B3(v[2])+"　高度 "+$0(Z,v[2],c,Z1).apparent.toFixed(1)+"°";let _1=o.apparent,O2=h2(_1,-8,5),_2=1-h2(_1,1,29),I2=H3[H],R2=E??I2.cloud,k2=I2.rain,d2=I2.snow,e2=I2.haze;if(j){let V2=h2(performance.now()-j.start,0,6000);if(R2=p1.MathUtils.lerp(j.from.x,R2,V2),k2=p1.MathUtils.lerp(j.from.y,k2,V2),d2=p1.MathUtils.lerp(j.from.z,d2,V2),e2=p1.MathUtils.lerp(j.from.w,e2,V2),clearTimeout(P),V2<1&&V()&&!document.hidden)P=setTimeout(F2,450);else j=null}if(R&&Number.isFinite(I?.bearing)&&Number.isFinite(I.wind)){let V2=I.bearing*Math.PI/180;T1.envWind.value.set(-Math.sin(V2),Math.cos(V2),I.wind)}else T1.envWind.value.set(0.86,0.51,2.5);let L8=h2(_1,4,35),C=(Date.parse(Z+"T12:00Z")-Date.parse(Z.slice(0,4)+"-01-01T12:00Z"))/86400000+1,b=C>=355||C<=46;T1.envIce.value=Number(b||!R&&H==="heavySnow");let i=o7({alt:_1,cloud:R2,rain:k2,snow:d2,haze:e2,day:C,twilight:O2,daylight:L8});T1.envSun.value.fromArray(o.direction),T1.envBeam.value.fromArray(i.beam),T1.envSky.value.fromArray(i.sky),T1.envGround.value.fromArray(i.ground),T1.envGlow.value.fromArray(n7({alt:_1,cloud:R2,rain:k2,snow:d2,haze:e2}));let J1=h2(_1,-6,-1.5)*(1-h2(_1,2,9))*(1-R2*0.82)*(1-e2*0.6);if(T1.envSky.value.x+=0.045*J1,T1.envSky.value.y+=0.012*J1,T1.envDark.value=1-h2(_1,-6,-0.5),T1.envDark.value>0.01)R1();let v1=1-h2(_1,-9,-2);if(v1>0)for(let[V2,J8]of[["envSky",[0.6,0.62,0.66]],["envGround",[0.58,0.58,0.6]]])T1[V2].value.set(...T1[V2].value.toArray().map((C8,n2)=>C8*(1-(1-J8[n2])*v1)));M.update(H,O2,_1,S),K("view").parentElement.classList.toggle("night-ui",S&&_1<-1.5),T1.envWeather.value.set(R2,k2,d2,e2);let j1=(Date.parse(Z+"T12:00Z")-Date.parse(Z.slice(0,4)+"-01-01T12:00Z"))/86400000+1,c1=h2(j1,68,114)*(1-h2(j1,285,325)),C2=h2(j1,64,90)*(1-h2(j1,99,135)),Y2=h2(j1,245,295)*(1-h2(j1,306,331));T1.envPhenology.value.set(c1,C2,Y2,1-c1),Y.season(c1,j1),t.copy(f).lerp(l,O2).lerp(F1,J1*0.53).lerp(X1,R2*0.8*O2);let P2=Math.max(0,1-R2*1.6)*Math.max(0,1-k2*2)*Math.max(0,1-d2*2)*(1-0.5*e2);if(P2>0)$2.copy(f).lerp(x1,h2(_1,-9,-4)).lerp(S1,h2(_1,-4,0.5)).lerp(l,h2(_1,8,22)).lerp(X1,R2*0.8*O2),t.lerp($2,P2);$.background=S?t:n,T1.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),D2.visible=S&&T1.envDark.value>0.04,K("env-date-value").textContent=Z,K("env-time-value").textContent=B3(N),K("env-date").value=Z,K("env-time").value=B3(N),K("env-slider").value=N,K("env-weather").value=R?"auto":H;for(let V2 of document.querySelectorAll("#env-weather-chips button"))V2.setAttribute("aria-pressed",String(V2.dataset.value===(R?"auto":H)));K("env-slider").style.setProperty("--progress",N/1439*100+"%"),K("env-live").setAttribute("aria-pressed",String(G)),K("env-sun").textContent="太阳高度 "+o.apparent.toFixed(1)+"°　方位 "+o.azimuth.toFixed(1)+"°",K("env-events").textContent="日出 "+B3(v[0])+"　日落 "+B3(v[1]),K("env-shadow-length").textContent=_1>0?"平地上 10 米立杆影长约 "+(10/Math.tan(_1*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let w2=S?Math.min(1,0.6+0.4*O2):1;if(d!==w2)d=w2,$.traverse((V2)=>{if(V2.material?.isMeshBasicMaterial)V2.material.userData.dayColor??=V2.material.color.clone(),V2.material.color.copy(V2.material.userData.dayColor).multiplyScalar(w2**2)});let S2=[Z,N,Math.round(Z1*10),Math.round(c*10),c1,S].join("/");F=F||S2!==_,_=S2,X()}function G2(H1=!1){let _1=S&&o.apparent>0;if(H1){if(F||u||G1||z1.length||_1&&Y.version!==A)X();return}T1.envShadowOn.value=_1?1:0;let O2=S&&p2().ambientOcclusion&&i1.length>0&&Z2<=1280;T1.envAO.value=O2&&$1?M2:0,O1=!1;let _2=!B2||performance.now()-D1>B1&&!F;if(_1&&Y.version!==A)if(A=Y.version,O1=_2,T1.envNearInfo.value.z>0)W="";else u=!0;if(G1&&!F)G1=!1,O1=_2,F=u=!0;else if(F)G1=!1;if((F||u)&&(_1||O2)){let I2=F;if(F=!1,u=!1,O2&&I2){let R2=O1&&$1;g1.render($,i1,1024,R2?N1:void 0),$1=!0,T1.envAO.value=M2}if(_1)t1(),W=""}if(_1)s1();else T1.envNearInfo.value.z=0;O1=!1,L1()}function q2(H1,_1){let{background:O2,overrideMaterial:_2}=$,I2=J.getRenderTarget();$.background=f1,$.overrideMaterial=y;let R2=Y.group;if(R2)R2.visible=!1;if(J.setRenderTarget(H1),J.render($,_1),R2)R2.visible=!0;$.overrideMaterial=_2;let k2=T1.envShadow.value,d2=T1.envShadowNear.value;T1.envShadow.value=Q2,T1.envShadowNear.value=Q2,Y.renderShadow?.(J,$,_1),T1.envShadow.value=k2,T1.envShadowNear.value=d2,J.setRenderTarget(I2),$.background=O2}function s1(){let H1=H2(),_1=1/0,O2=-1/0,_2=1/0,I2=-1/0;for(let b of W1)Y1.copy(b).applyMatrix4(I1.matrixWorldInverse),_1=Math.min(_1,Y1.x),O2=Math.max(O2,Y1.x),_2=Math.min(_2,Y1.y),I2=Math.max(I2,Y1.y);let R2=W1.length?Math.max(192,Math.SQRT2**Math.ceil(2*Math.log2(1.8*Math.max(O2-_1,I2-_2)))):1/0,k2=H1>0?R2/H1/T1.envShadowTexel.value:1;if(k2>=0.75){T1.envNearInfo.value.z=0;return}T1.envNearInfo.value.w=h2(Math.log(0.75/k2),0,Math.log(1.875));let d2=R2/8,e2=Math.round((_1+O2)/2/d2)*d2,L8=Math.round((_2+I2)/2/d2)*d2,C=R2+"/"+e2+"/"+L8;if(C!==W||!e1){let b=C===w&&e1;if(!e1)e1=new p1.WebGLRenderTarget(H1,H1,{minFilter:p1.NearestFilter,magFilter:p1.NearestFilter,generateMipmaps:!1});W=w=C,X2.position.copy(I1.position),X2.quaternion.copy(I1.quaternion),X2.updateMatrixWorld(),Object.assign(X2,{left:e2-R2/2,right:e2+R2/2,bottom:L8-R2/2,top:L8+R2/2,near:I1.near,far:I1.far}),X2.updateProjectionMatrix(),T1.envNearMatrix.value.multiplyMatrices(X2.projectionMatrix,X2.matrixWorldInverse),T1.envShadowNear.value=Q2,T1.envNearInfo.value.z=0;let i=O1;O1=O1&&Boolean(b),N1(e1,(J1)=>q2(J1,X2)),O1=i,T1.envShadowNear.value=e1.texture,T1.envNearInfo.value.x=H1}T1.envNearInfo.value.z=1}function t1(){u1.copy(T1.envSun.value),I1.position.copy(b1).addScaledVector(T1.envSun.value,6200),I1.lookAt(b1),I1.updateMatrixWorld();let H1=new p1.Box3().setFromPoints((i1.length?i1:l1).map((I2)=>I2.clone().applyMatrix4(I1.matrixWorldInverse))),_1=Math.max(H1.max.x-H1.min.x,H1.max.y-H1.min.y,1)*1.01/y1.width+4/y1.width,O2=Math.floor((H1.min.x-2)/_1)*_1,_2=Math.floor((H1.min.y-2)/_1)*_1;Object.assign(I1,{left:O2,right:O2+_1*y1.width,bottom:_2,top:_2+_1*y1.height,near:Math.max(0.1,-H1.max.z-5),far:-H1.min.z+5}),I1.updateProjectionMatrix(),T1.envShadowMatrix.value.multiplyMatrices(I1.projectionMatrix,I1.matrixWorldInverse),T1.envShadowTexel.value=(I1.right-I1.left)/y1.width,N1(y1,(I2)=>q2(I2,I1))}function z2(){clearTimeout(P),j=null,q++,p=!1,E=null,K("env-report").replaceChildren(),K("weather-details").hidden=!0}function m2(){G=!1,F2(),B()}K("env-date").onchange=(H1)=>{if(I5(H1.target.value))Z=H1.target.value;m2()},K("env-time").onchange=(H1)=>{let _1=_5(H1.target.value);if(_1!==null)N=_1;m2()},K("env-slider").oninput=(H1)=>{N=Number(H1.target.value),m2()},K("env-weather").onchange=(H1)=>{if(z2(),R=H1.target.value==="auto",R)z=0,x2();else H=H1.target.value;F2(),B()},K("env-presets").onchange=(H1)=>{if(H1.target.value)Z=Z.slice(0,4)+"-"+d7[H1.target.value],H1.target.value="",m2()},K("env-live").onclick=()=>{if(G=!G,G)({date:Z,minutes:N}=R3());F2(),B()},K("env-noon").onclick=()=>{N=v[2],m2()},K("env-night").onclick=()=>{N=1260,m2()};function M8(H1=""){let _1=K("env-report");if(!I){_1.textContent=H1;return}H=I.key,E=I.cloud,K("weather-readings").replaceChildren(...I.measurements.flatMap(([I2,R2,k2])=>{let d2=document.createElement("dt"),e2=document.createElement("dd");return d2.textContent=I2,e2.textContent=R2+k2,[d2,e2]})),K("weather-details").hidden=!1;let _2=document.createElement("a");_2.href="https://open-meteo.com/en/docs",_2.target="_blank",_2.rel="noreferrer",_2.textContent="Open-Meteo",_1.replaceChildren(_2," · 校园网格 "+I.time.replace("T"," ")+" · "+I.label+" · "+I.temperature+" °C"+(H1?" · "+H1:""))}async function x2(){if(!R||!V()||document.hidden||p||Date.now()<z)return;p=!0;let H1=++q;M8(I?"更新中":"正在读取校园网格天气…");try{let _1=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),O2=await fetch("https://api.open-meteo.com/v1/forecast?"+_1,{signal:AbortSignal.timeout(9000)});if(!O2.ok)throw Error("weather");let{current:_2}=await O2.json();if(H1!==q)return;let I2=J0(_2);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(I2.key!==H||Math.abs(I2.cloud-(E??H3[H].cloud))>0.03))j={from:T1.envWeather.value.clone(),start:performance.now()};I=I2;try{localStorage.setItem(g,JSON.stringify(_2))}catch{}z=Date.now()+900000,M8(),F2()}catch{if(H1!==q)return;z=Date.now()+120000,M8(I?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(H1===q)p=!1}}K("env-grid").onclick=()=>{z2(),R=!0,z=0,x2(),F2(),B()};let f2=K("env-button"),b2=K("env-panel");function _8(H1){v3(b2,f2,H1)}f2.onclick=()=>_8(f2.getAttribute("aria-expanded")!=="true"),f2.addEventListener("keydown",(H1)=>{if(H1.key==="Escape")_8(!1)}),K("view").parentElement.addEventListener("pointerdown",(H1)=>{if(!b2.hidden&&!b2.contains(H1.target)&&!f2.contains(H1.target)&&!(g3()&&H1.target.closest("#orbit-canvas,#pins"))&&!H1.target.closest(".zoom,.orientation"))_8(!1)}),b2.addEventListener("keydown",(H1)=>{if(H1.key==="Escape")_8(!1),f2.focus()});let b8=()=>{if(!V()||document.hidden)return;if(x2(),!G)return;let H1=R3();if(H1.date!==Z||H1.minutes!==N)({date:Z,minutes:N}=H1),F2()};return setInterval(b8,1e4),document.addEventListener("visibilitychange",b8),F2(),{renderShadow:G2,suspend(){M.suspend(),clearTimeout(P),j=null},resume(){M.resume()},invalidate(){F=!0,d=-1,F2()},recast(){G1=!0,d=-1,F2()},motion(H1){B2=H1},focus(H1,_1){if(!e.equals(_1.matrixWorld)||_1.zoom!==a)e.copy(_1.matrixWorld),a=_1.zoom,D1=performance.now();if(K2.dataset.tone==="sky"&&o.apparent<16&&o.apparent>-9){let J1=Math.atan2(_1.position.x-H1.x,_1.position.z-H1.z),v1=Math.cos(J1)*T1.envSun.value.x-Math.sin(J1)*T1.envSun.value.z,j1=Math.round(50+v1*64);if(j1!==V1)V1=j1,K2.style.setProperty("--sun-side",j1+"%")}let O2=(_1.right-_1.left)/_1.zoom,_2=(_1.top-_1.bottom)/_1.zoom;if(T1.envSpan.value=_2,W1.length=0,_1.matrixWorld.extractBasis(s,q1,M1),M1.negate(),M1.y<-0.05)for(let J1 of[_1.left,_1.right])for(let v1 of[_1.top,_1.bottom])for(let j1 of[-4,30]){let c1=Y1.copy(_1.position).addScaledVector(s,J1/_1.zoom).addScaledVector(q1,v1/_1.zoom);W1.push(c1.clone().addScaledVector(M1,(H1.y+j1-c1.y)/M1.y))}let I2=1/Math.max(0.33,(_1.position.y-H1.y)/_1.position.distanceTo(H1)),R2=Math.max(O2,_2*I2)+Math.min(1100,150/Math.max(0.07,T1.envSun.value.y)),k2=[320,640,1280,2560].find((J1)=>J1>=R2),d2=Math.min(1,Math.max(0,Math.log(R2/400)/Math.log(3.2)));M2=1-d2*d2*(3-2*d2);let e2=k2?Math.round(H1.x/(k2*0.75))*k2*0.75:0,L8=k2?Math.round(H1.z/(k2*0.75))*k2*0.75:0,C=[k2,e2,L8].join("/");if(C!==K1){if(K1=C,F=!0,$1=!1,i1.length=0,Z2=k2||0,k2)for(let J1 of[-k2,k2])for(let v1 of[-k2,k2])for(let j1 of[-20,150])i1.push(new p1.Vector3(e2+J1,j1,L8+v1))}T1.envFocus.value.copy(H1),T1.envEye.value.copy(l7.subVectors(H1,_1.position).normalize());let b=39.992-H1.z/111034.48,i=116.304+H1.x/85403.82;if(Math.max(Math.abs(b-c),Math.abs(i-Z1))>=0.0001)c=b,Z1=i,F2(),clearTimeout(P1),P1=setTimeout(()=>{if(S&&o.apparent>0&&u1.angleTo(T1.envSun.value)>0.0004)F=!0,X()},180)},physical(H1){S=H1,T1.envPhysical.value=Number(H1),F=!0,F2()},write(H1){if(!G)H1.set("date",Z),H1.set("time",B3(N));if(!R)H1.set("weather",H);if(!R&&E!==null)H1.set("cloud",E)},restore(H1){let _1=R;z2();let O2=Number(H1.get("cloud"));if(H1.has("cloud")&&Number.isFinite(O2)&&O2>=0&&O2<=1)E=O2;let _2=_5(H1.get("time")),I2=I5(H1.get("date"))?H1.get("date"):null;if(G=_2===null&&!I2,{date:Z,minutes:N}=R3(),I2)Z=I2;if(_2!==null)N=_2;if(R=!Object.hasOwn(H3,H1.get("weather")),H=R?I?.key||"clear":H1.get("weather"),R){if(E=I?.cloud??null,!_1)z=0;M8(I?"":Date.now()<z?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),x2()}F2()}}}import*as U2 from"three";function F5($,J){let Y=new Int16Array(J);if(Y.length!==$.cols*$.rows)throw Error("Terrain dimensions");for(let V=1;V<$.cols;V++)Y[V]+=Y[V-1];for(let V=1,M=$.cols;V<$.rows;V++)for(let O=0;O<$.cols;O++,M++)Y[M]+=Y[M-$.cols]+(O?Y[M-1]-Y[M-$.cols-1]:0);let[U,D]=$.bounds,X=$.step,B=(V,M,O)=>Math.max(M,Math.min(O,V));function K(V,M){let O=B((V-U)/X,0,$.cols-1.00001),Z=B((M-D)/X,0,$.rows-1.00001),N=Math.floor(O),H=Math.floor(Z),G=H*$.cols+N,S=O-N,F=Z-H;if(S+F<=1)return(Y[G]+(Y[G+1]-Y[G])*S+(Y[G+$.cols]-Y[G])*F)/100;let j=G+$.cols+1;return(Y[j]+(Y[j-1]-Y[j])*(1-S)+(Y[j-$.cols]-Y[j])*(1-F))/100}return{h:Y,height:K}}import*as Z0 from"three";var P5=new Map;function x3($){let J=P5.get($);if(!J||J.retryAt&&Date.now()>=J.retryAt)J={retryAt:0},J.promise=K8("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((Y)=>{return Y.anisotropy=8,Y}).catch((Y)=>{throw J.retryAt=Date.now()+30000,Y}),P5.set($,J);return J.promise}var X0={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function L5(){T1.envTier.value=p2().surfaceDetail?I3.indexOf(X8.tier):0}L5();N8(L5);function C5($=p2()){let J=$.textureSize>=1024;return{albedo:J?"materials-1k":"materials-preview",normal:J?"materials-normal-1k":null}}var i7=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],s7=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],T5={materialInfo:{value:i7.map(($)=>new Z0.Vector4(...$))},materialMean:{value:s7.map(($)=>new Z0.Vector4(...$))}},R5=`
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
`;import*as W2 from"three";async function Y0($="art/3d/"){let J=(y,g1)=>u2($+y,{read:g1,fetcher:G8}),Y=new W2.TextureLoader,U=["geography","sinolc"].map((y)=>U3($+y+"-first.webp")||$+y+".webp"),D=(y)=>j8((g1)=>K8(y,g1?{cache:"reload"}:void 0)),X=$==="art/tsinghua/",[B,K,V,M,O,Z,N,H]=await Promise.all([J("geography.json","json"),u2(t3($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:G8}),...U.map(D),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((y)=>D($+y)),X?D($+"ground-extent.png"):null]),G=new W2.DataTexture(new Uint8Array([0,0,0,255]),1,1);if(G.needsUpdate=!0,H)H.format=W2.RedFormat,H.flipY=!1,H.generateMipmaps=!1,H.minFilter=W2.LinearFilter,H.magFilter=W2.LinearFilter,H.needsUpdate=!0;let S=()=>{},F=new Set;function j(y,g1,f1=!1){if(F.has(y))return;F.add(y),Y.load($+g1,(b1)=>{if(b1.flipY=!1,b1.generateMipmaps=!1,b1.minFilter=W2.NearestFilter,b1.magFilter=W2.NearestFilter,f1)b1.format=W2.RedFormat;b1.needsUpdate=!0,_[y].value=b1,S()},void 0,()=>F.delete(y))}let{h:P,height:E}=F5(B,K),[q,R,z,I]=B.bounds,p=B.step,g=new Float32Array(P.length*3);for(let y=0;y<B.rows;y++)for(let g1=0;g1<B.cols;g1++){let f1=y*B.cols+g1;g[3*f1]=q+p*g1,g[3*f1+1]=P[f1]/100,g[3*f1+2]=R+p*y}let c=new W2.BufferAttribute(g,3),Z1=new Int16Array(P.length*3);for(let y=0;y<B.rows;y++)for(let g1=0;g1<B.cols;g1++){let f1=y*B.cols+g1,b1=g1>0?f1-1:f1,Q2=g1<B.cols-1?f1+1:f1,K2=y>0?f1-B.cols:f1,V1=y<B.rows-1?f1+B.cols:f1,l1=(P[b1]-P[Q2])/(100*p*(Q2-b1||1)),i1=(P[K2]-P[V1])/(100*p*((V1-K2)/B.cols||1)),Z2=Math.hypot(l1,1,i1);Z1[3*f1]=Math.round(l1/Z2*32767),Z1[3*f1+1]=Math.round(32767/Z2),Z1[3*f1+2]=Math.round(i1/Z2*32767)}let h=new W2.BufferAttribute(Z1,3,!0);for(let y of[M,O,Z,N])y.format=W2.RedFormat;for(let y of[V,M,O,Z,N])y.flipY=!1,y.generateMipmaps=!1,y.minFilter=W2.NearestFilter,y.magFilter=W2.NearestFilter,y.needsUpdate=!0;if(U.some((y)=>y.includes("-first.webp")))K3.then(()=>Promise.all(["geography","sinolc"].map((y)=>D($+y+".webp")))).then(([y,g1])=>{g1.format=W2.RedFormat;for(let f1 of[y,g1])f1.flipY=!1,f1.generateMipmaps=!1,f1.minFilter=W2.NearestFilter,f1.magFilter=W2.NearestFilter,f1.needsUpdate=!0;_.cover.value.dispose(),_.sino.value.dispose(),_.cover.value=y,_.sino.value=g1,S()},(y)=>console.warn("Full class rasters",$,y));let v=!1,o=!1,_={...T1,lawnField:{value:G},lawnReady:{value:0},sportCover:{value:N},sportGrain:{value:G},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:G},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new W2.Vector3(1,1,1))},sceneClass:{value:Z},sino:{value:M},evidence:{value:O},compareWater:{value:!1},satellite:{value:G},baseline:{value:0},outlines:{value:!0},cover:{value:V},chm:{value:G},bounds:{value:new W2.Vector4(q,R,z-q,I-R)},base:{value:B.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1},groundExtent:{value:H||G}},d=$==="art/tsinghua/"?{REGIONAL:1}:{},t=new W2.ShaderMaterial({uniforms:_,defines:d,vertexShader:`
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
    }`}),f=new W2.Group,n=72,l=[],X1=new Uint32Array((B.cols-1)*(B.rows-1)*6),F1=0,S1=new W2.BufferAttribute(X1,1);for(let y=0;y<B.rows-1;y+=n)for(let g1=0;g1<B.cols-1;g1+=n){let f1=Math.min(g1+n,B.cols-1),b1=Math.min(y+n,B.rows-1),Q2=F1,K2=1/0,V1=-1/0;for(let Z2=y;Z2<=b1;Z2++)for(let M2=g1;M2<=f1;M2++){let $1=Z2*B.cols+M2;if(K2=Math.min(K2,P[$1]),V1=Math.max(V1,P[$1]),Z2===b1||M2===f1)continue;X1[F1++]=$1,X1[F1++]=$1+B.cols,X1[F1++]=$1+1,X1[F1++]=$1+B.cols,X1[F1++]=$1+B.cols+1,X1[F1++]=$1+1}let l1=new W2.BufferGeometry;l1.setAttribute("position",c),l1.setAttribute("normal",h),l1.setIndex(S1),l1.setDrawRange(Q2,F1-Q2),l1.boundingBox=new W2.Box3(new W2.Vector3(q+g1*p,K2/100,R+y*p),new W2.Vector3(q+f1*p,V1/100,R+b1*p)),l1.boundingSphere=l1.boundingBox.getBoundingSphere(new W2.Sphere);let i1=new W2.Mesh(l1,t);l.push(i1),f.add(i1)}let x1=new W2.ShaderMaterial({uniforms:_,defines:{...d,SOLID:1},vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),$2=[];for(let y=0;y<B.rows-1;y+=n)for(let g1=0;g1<B.cols-1;g1+=n)$2.push([g1,y,Math.min(g1+n,B.cols-1),Math.min(y+n,B.rows-1)]);F8.then(()=>r7(V.image)).then((y)=>{if(!y)return;let g1=$2.map(([b1,Q2,K2,V1])=>{let l1=Math.max(0,Math.floor(b1/(B.cols-1)*y.width)-1),i1=Math.min(y.width-1,Math.ceil(K2/(B.cols-1)*y.width)+1),Z2=Math.max(0,Math.floor(Q2/(B.rows-1)*y.height)-1),M2=Math.min(y.height-1,Math.ceil(V1/(B.rows-1)*y.height)+1);for(let $1=Z2>>4;$1<=M2>>4;$1++)for(let K1=l1>>4;K1<=i1>>4;K1++)if(!y.full[$1*y.cols+K1])return!1;return!0});if(!g1.some(Boolean))return;let f1=new W2.Mesh(new W2.BufferGeometry,x1);f1.geometry.setAttribute("position",new W2.Float32BufferAttribute(new Float32Array(9),3)),f1.geometry.setAttribute("normal",new W2.Float32BufferAttribute(new Float32Array(9),3)),f1.frustumCulled=!1,i8(f1,()=>{f1.geometry.dispose(),l.forEach((b1,Q2)=>{if(g1[Q2])b1.material=x1}),S()})}).catch((y)=>console.warn("Ground coverage",y));let J2=new W2.BufferGeometry;J2.setAttribute("position",c),J2.setAttribute("normal",h),J2.setIndex(S1),J2.boundingBox=l.reduce((y,g1)=>y.union(g1.geometry.boundingBox),new W2.Box3),J2.boundingSphere=J2.boundingBox.getBoundingSphere(new W2.Sphere);let E2=new W2.Mesh(J2,t);E2.visible=!1,f.add(E2);let y1=new Map;function I1(y){if(y1.has(y))return y1.get(y);let g1=Math.ceil((B.cols-1)/y),f1=Math.ceil((B.rows-1)/y),b1=new Uint32Array(g1*f1*6),Q2=0;for(let V1=0;V1<B.rows-1;V1+=y)for(let l1=0;l1<B.cols-1;l1+=y){let i1=Math.min(l1+y,B.cols-1),Z2=Math.min(V1+y,B.rows-1),M2=V1*B.cols+l1,$1=V1*B.cols+i1,K1=Z2*B.cols+l1,P1=Z2*B.cols+i1;b1[Q2++]=M2,b1[Q2++]=K1,b1[Q2++]=$1,b1[Q2++]=K1,b1[Q2++]=P1,b1[Q2++]=$1}let K2=new W2.BufferAttribute(b1.subarray(0,Q2),1);return y1.set(y,K2),K2}return{mesh:f,height:E,info:B,thematic:_,merge(y,g1=1){let f1=g1===!0?2:g1||1,b1=f1>1?I1(f1):S1;if(J2.index!==b1)J2.setIndex(b1);if(E2.visible===y)return;E2.visible=y;for(let Q2 of l)Q2.visible=!y},detail(y,g1,f1){if(y<0.6&&!o)o=!0,j8(()=>K8($+"lawn-field.webp",{priority:"low"})).then((b1)=>{b1.format=W2.RedFormat,b1.generateMipmaps=!1,b1.minFilter=W2.LinearFilter,b1.magFilter=W2.LinearFilter,b1.needsUpdate=!0,_.lawnField.value=b1,_.lawnReady.value=1,S()}).catch(()=>{o=!1});if(y>=0.16||_.sportReady.value||v)return;if(!B.sportsBounds?.some(([b1,Q2,K2,V1])=>g1.x+f1>=b1&&g1.x-f1<=K2&&g1.z+f1>=Q2&&g1.z-f1<=V1))return;v=!0,x3("athletics-grain").then((b1)=>{_.sportGrain.value=b1,_.sportReady.value=1,S()}).catch(()=>{}).finally(()=>{v=!1})},onChange(y){S=y},set(y,g1){if(y==="baseline"&&g1===1)j("satellite","sentinel-rgb.webp");if(y==="canopyHeights"&&g1)j("chm","canopy.png",!0);if((y==="contours"||y==="districtView")&&g1)j("districtTex","districts.png");_[y].value=g1}}}async function r7($){let J=$?.width,Y=$?.height;if(!J||!Y||typeof OffscreenCanvas!=="function")return null;let U=Math.ceil(J/16),D=Math.ceil(Y/16),X=new Uint8Array(U*D).fill(1),B=128,K=new OffscreenCanvas(J,B),V=K.getContext("2d",{willReadFrequently:!0});if(!V)return null;for(let M=0;M<Y;M+=B){let O=Math.min(B,Y-M);V.clearRect(0,0,J,B),V.drawImage($,0,M,J,O,0,0,J,O);let Z=V.getImageData(0,0,J,O).data;for(let N=0;N<O;N++){let H=(M+N>>4)*U,G=N*J*4;for(let S=0;S<J;S++)if(Z[G+S*4+3]<1)X[H+(S>>4)]=0}await new Promise((N)=>setTimeout(N,0))}return{width:J,height:Y,cols:U,full:X}}import*as L2 from"three";function q5($,J){let{band:Y,stroke:U,crossing:D,polygon:X,guideArrow:B}=J;for(let K of $){let F=function(P,E,q){if(!S.has(P))S.set(P,{type:E,points:[]});S.get(P).points.push(q)},j=function(P=new Set){for(let[E,q]of S)if(!P.has(E)){if(q.points.length>=2)U(q.type,q.points);S.delete(E)}},V=K.sections,M=K.axis==="x",O=K.name==="成府路",Z=(P,E)=>M?[P,E]:[E,P],N=(P)=>K.openings.some(([E,q])=>P>=E&&P<=q),H=(P,E,q)=>{let[R,z,I,p,g]=P;return Z(R,E<0?z+(I-z)*q:p+(g-p)*q)};for(let P of K.links){let E=P.kind==="footway",q=P.kind==="cycleway";J.link(P.points,E?2.2:q?3.3:P.kind==="service"?4.2:6,E?"#b9b2a2":q?"#93958d":"#777a76",E?2:1)}let G=(P,E)=>K.shoulderOpenings[P].some(([q,R])=>E>=q&&E<=R),S=new Map;for(let P=0;P<V.length;P++){let g=function(c,Z1,h){p.add(c),F(c,Z1,h)},[E,q,R,z,I]=V[P];if(P){let[c,Z1,h,v,o]=V[P-1],_=(E+c)/2,d=(t,f,n,l,X1,F1,S1)=>Y(Z(c,t),Z(c,f),Z(E,n),Z(E,l),X1,F1,S1);d(Z1,o,I,q,"#757775",0.09,1);{if(!N(_)&&(v-h>0.45||z-R>0.45)){if(d(h,v,z,R,O?"#b5b2a5":"#7b9055",0.115,O?2:5),!O&&v-h>1.2&&z-R>1.2)d(h,h+0.2,R+0.2,R,"#b7b2a3",0.125,0),d(v-0.2,v,z,z-0.2,"#b7b2a3",0.125,0)}if(!M&&!G(1,_)){let t=(f)=>f<135?1.15+0.8*Math.max(0,(f+460)/595):2.1;d(o,o+t(c),I+t(E),I,"#b8ad9c",0.074,2)}else if(O)for(let t of[-1,1]){if(G(t<0?0:1,_))continue;let f=t<0?Z1:o,n=t<0?q:I;d(f,f+t*1.5,n+t*1.5,n,"#a4a58a",0.092,1),d(f+t*1.5,f+t*4.7,n+t*4.7,n+t*1.5,"#999a93",0.087,1)}}}if(N(E)){j();continue}let p=new Set;if(z-R<0.45)g("center","opposing",Z(E,(z+R)/2));for(let c of[-1,1]){let Z1=c<0?q:I;if(!G(c<0?0:1,E))g("edge"+c,"edge",Z(E,Z1-c*0.28));if(K.dividedRuns.some(([v,o,_])=>v===c&&E>=o&&E<=_)){let v=K.dividedLanes;for(let o=1;o<v;o++)g(c+"lane"+o,"lane",H(V[P],c,o/v))}else if(M)g("cycle"+c,"edge",Z(E,Z1-c*2.65));if(P%22===12){let v=(M?1:-1)*c;B(H(V[P],c,0.5),M?[v,0]:[0,v])}}j(p)}j();for(let P of K.crossingStations){let E=V.findIndex((g)=>g[0]>=P);if(E<=0)continue;let q=V[E-1],R=V[E],z=(P-q[0])/(R[0]-q[0]),I=(g)=>q[g]+z*(R[g]-q[g]),p=I(3)-I(2)>1?[[I(1),I(2)],[I(3),I(4)]]:[[I(1),I(4)]];for(let[g,c]of p)D([Z(P,g+0.25),Z(P,c-0.25)],4);for(let g of[-1,1]){let c=(M?1:-1)*g,Z1=P-c*4.1,h=g<0?I(1):I(3),v=g<0?I(2):I(4);U("stop",[Z(Z1,h+0.25),Z(Z1,v-0.25)])}}if(!M){let P=V.find((I)=>I[0]>=144),E=V.find((I)=>I[0]>=168),q=(P[2]+P[3])/2,R=(E[2]+E[3])/2,z=(I)=>Z(P[0]+(E[0]-P[0])*I,q+(R-q)*I);for(let I=1;I<11;I++){let p=I/11,[g,c]=z(p),Z1=p*1.75;X([[g-Z1,c+0.85],[g+Z1,c-0.85],[g+Z1,c-0.55],[g-Z1,c+1.15]],"#e2decd",0.158)}}}}function S5($,J){let{stroke:Y,polygon:U,profile:D,atDistance:X,flat:B,quad:K,beam:V}=J;for(let M of $.edges)Y("seam",M);for(let M of $.observedEdges)Y("curbJoint",M);for(let M of $.parking)U(M.ring,"#96948b",0.074);for(let M of $.bikes)U(M.ring,"#b2aa9b",0.074);for(let M of $.parking)for(let O of M.rows)Y("parking",O);for(let M of $.bikes)for(let[O,Z]of M.rows){let N=B(...O,0.73),H=B(...Z,0.73);V(B(...O,0.07),N,0.052,"#827e72"),V(N,H,0.052,"#a29e92"),V(H,B(...Z,0.07),0.052,"#827e72")}for(let M of $.stairs){let O=D(M.points,1.25),Z=O.at(-1).d,N=M.count||Math.max(2,Math.round(Z/0.43)),H=(F,j)=>[-1,1].map((P)=>B(F.x+P*F.nx*M.width/2,F.z+P*F.nz*M.width/2,j)),G=H(O[0],0.085),S;for(let F=1;F<=N;F++){let j=H(X(O,F*Z/N),0.085),P=Math.max(...[...G,...j].map((q)=>q[1])),E=([q,,R],z)=>[q,z,R];if(K(E(G[0],P),E(G[1],P),E(j[1],P),E(j[0],P),F%2?"#b1aa97":"#b9b19e"),S!==void 0)K(E(G[0],S),E(G[1],S),E(G[1],P),E(G[0],P),"#948d7c");S=P,G=j}}for(let M of $.fixtures){let[O,Z]=M.p;if(M.type==="bollard"){V(B(O,Z,0.04),B(O,Z,0.85),0.18,"#787971");continue}let[N,H]=M.dir,G=(S,F,j)=>B(O+S*N-F*H,Z+S*H+F*N,j);if(V(G(-3.4,0,0),G(-3.4,0,2.9),0.12,"#6f777a"),K(G(-3.4,-0.05,1.7),G(-3.4,0.55,1.7),G(-3.4,0.55,2.85),G(-3.4,-0.05,2.85),"#c9cfd2"),V(G(-3.4,0.25,2.86),G(-3.4,0.25,2.98),0.62,"#3f6f9a"),M.shelter){for(let E of[-2.8,0,2.8])V(G(E,0.95,0),G(E,0.95,2.55),0.1,"#737a7d"),V(G(E,-0.19999999999999998,0),G(E,-0.19999999999999998,2.55),0.08,"#737a7d");let P=(E,q,R)=>G(E,q,R);K(P(-3.1,-0.6,2.75),P(3.1,-0.6,2.75),P(3.1,1.2,2.75),P(-3.1,1.2,2.75),"#c8cbca"),K(P(-3.1,-0.6,2.55),P(3.1,-0.6,2.55),P(3.1,1.2,2.55),P(-3.1,1.2,2.55),"#8e9394");for(let[E,q,R,z]of[[-3.1,-0.6,3.1,-0.6],[-3.1,1.2,3.1,1.2],[-3.1,-0.6,-3.1,1.2],[3.1,-0.6,3.1,1.2]])K(P(E,q,2.55),P(R,z,2.55),P(R,z,2.75),P(E,q,2.75),"#aeb2b2");K(G(-2.8,0.95,0.25),G(2.8,0.95,0.25),G(2.8,0.95,2.2),G(-2.8,0.95,2.2),"#93a3a6");for(let E of[0.83,1.0699999999999998])K(G(2.15,E,0.1),G(2.8,E,0.1),G(2.8,E,2.1),G(2.15,E,2.1),"#d9dcd4");K(G(2.15,0.83,2.1),G(2.8,0.83,2.1),G(2.8,1.0699999999999998,2.1),G(2.15,1.0699999999999998,2.1),"#9ea3a3")}if(M.bench||M.shelter)V(G(-1.6,0.55,0.46),G(1.6,0.55,0.46),0.38,"#8a8f90")}}var b3={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function j5($,J,Y=b3.crosswalk.depth,U){let{bar:D,gap:X}=b3.crosswalk,B=$.at(-1).d,K=Math.floor((B+X)/(D+X)),V=(B-(K-1)*(D+X))/2,M=[];for(let O=0;O<K;O++){let Z=J($,V+O*(D+X)),[N,H]=U||[Z.nx,Z.nz],G=Y/(2*Math.hypot(N,H));M.push([[-1,1].map((S)=>[Z.x+S*N*G,Z.z+S*H*G]),D])}return M}var a7={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function Q0({center:$,direction:J,length:Y,movement:U}){let D=Math.hypot(...J),X=J[0]/D,B=J[1]/D;return a7[U].map(([K,V])=>[$[0]+Y*(V*X+K*B),$[1]+Y*(V*B-K*X)])}var J3="#eee9d9",z5="#c7c6b6",K0=new Map;function D8($){if(!K0.has($))K0.set($,[1,3,5].map((J)=>parseInt($.slice(J,J+2),16)/255));return K0.get($)}var k5="#6b6d6a",t7="#999791";async function w5(){let $=U3("art/environment/city-first.webp"),[J,Y,U,D]=await Promise.all([u2("art/3d/surfaces.json",{fetcher:G8}),u2("data/zhongguancun-avenue.json",{fetcher:G8}),j8((K)=>K8($||"art/environment/city-preview.webp?v=16200",K?{cache:"reload"}:void 0)),j8((K)=>K8("art/environment/city-land.webp?v=1",K?{cache:"reload"}:void 0))]);U.anisotropy=4,T1.envCityMap.value=U,U.userData.standIn=Boolean($),T1.envLandMap.value=D;let X=(K)=>u2(K,{read:"blob"}).then((V)=>new Response(V.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),B=F8.then(()=>Promise.all([X("art/3d/paving.bin.gz"),X("art/3d/bridge-decks.bin.gz"),u2("art/3d/footbridges.json")])).then(([K,V,M])=>({packed:K,deckBuffer:V,footbridges:M}));return{data:J,avenue:Y,context:U,heavy:B}}function g5($,J,Y,U,{data:D,avenue:X,context:B,heavy:K},V){let M=B,{height:O}=J,Z=new L2.Group,N=new L2.Group,H=new L2.Group,G=new Map;$.add(Z,N),H.visible=!1,Z.add(H);let[S,F,j,P]=a8,E=new L2.PlaneGeometry(j-S,P-F,180,150);E.rotateX(-Math.PI/2),E.translate((j+S)/2,0,(F+P)/2);let q=E.attributes.position;for(let _=0;_<q.count;_++)q.setY(_,U(q.getX(_),q.getZ(_))-0.7);let R=new L2.ShaderMaterial({uniforms:J.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}",fragmentShader:`${$8}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`}),z=new L2.Mesh(E,R);z.renderOrder=Y5,$.add(z);let I=!1,p=0;if(M.userData.standIn)K3.then(()=>j8(()=>K8("art/environment/city-preview.webp?v=16200"))).then((_)=>{if(_.anisotropy=4,T1.envCityMap.value===M)T1.envCityMap.value=_,Y();M.dispose(),M=_},(_)=>console.warn("City map",_));function g(_){let d=p2().textureSize>=1024?6:3;if(I||_>d||Date.now()<p)return;I=!0,G3.then(()=>K8("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((t)=>{t.anisotropy=4,T1.envCityMap.value=t,M.dispose(),Y()},()=>{I=!1,p=Date.now()+30000})}let c=[],Z1=!1,v={data:D,roads:Z,sports:N,outer:z,guide:H,detail:g,setWide:(_)=>{Z1=_;for(let d of c)d.setWide(_)}};Promise.all([K,v8()]).then(([_])=>o(_)).catch((_)=>console.error("Campus surfaces",_));function o({packed:_,deckBuffer:d,footbridges:t}){function f(L,w,m,T,x,N1=0,L1=null){let Y1=L.id+":"+Math.floor(w[0]/175)+","+Math.floor(w[2]/175),s=G.get(Y1);if(!s)s={group:L,p:[],c:[],k:[],a:[]},G.set(Y1,s);if(s.p.push(...w,...m,...T),s.c.push(...x,...x,...x),s.k.push(N1,N1,N1),L===N)s.a.push(...L1?L1.flat():[0,0,0,0,0,0,0,0,0])}function n(L,w,m){return[L,O(L,w)+m,w]}function l(L,w,m,T,x,N1,L1=0,Y1=null){f(L,w,m,T,N1,L1,Y1&&[Y1[0],Y1[1],Y1[2]]),f(L,w,T,x,N1,L1,Y1&&[Y1[0],Y1[2],Y1[3]])}let X1={groundExtent:V?.groundExtent??{value:null},extentBounds:V?.bounds??{value:new L2.Vector4(0,0,1,1)}},F1=2,S1={value:0},x1=new L2.Vector2,$2=(L)=>new L2.ShaderMaterial({side:L2.DoubleSide,uniforms:{...J.thematic,...X1,...L?{linePixel:S1}:{}},defines:{...V?.groundExtent?{GROUND_EXTENT:1}:{},...L?{LINES:1}:{}},...L?{transparent:!0,depthWrite:!1,blending:L2.CustomBlending,blendEquation:L2.AddEquation,blendSrc:L2.SrcAlphaFactor,blendDst:L2.OneMinusSrcAlphaFactor,blendSrcAlpha:L2.ZeroFactor,blendDstAlpha:L2.OneFactor}:{},vertexShader:`
    attribute vec3 tint;attribute float surface;varying vec3 ink,p;varying float k;
    #ifdef LINES
    attribute vec3 across;uniform float linePixel;varying float cover;
    #endif
    void main(){
      p=position;ink=tint;k=surface;
      #ifdef LINES
      // Half width in metres against the half width LINE_PX pixels need here (linePixel: metres
      // per pixel of the orthographic view, 0 when unknown).
      float hw=length(across),need=.5*${F1.toFixed(2)}*linePixel;cover=1.;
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
    }`}),J2=$2(!1),E2=$2(!0);function y1(L,w,m){if(!m.isOrthographicCamera){S1.value=0;return}let T=L.getRenderTarget(),x=T?T.height:L.getDrawingBufferSize(x1).y;S1.value=(m.top-m.bottom)/m.zoom/Math.max(1,x)}function I1(L,w=2.4){let m=[],T=0;for(let x=1;x<L.length;x++){let[N1,L1]=L[x-1],[Y1,s]=L[x],q1=Y1-N1,M1=s-L1,k1=Math.hypot(q1,M1);if(k1<0.003)continue;let R1=Math.ceil(k1/w);for(let m1=0;m1<R1;m1++)m.push([N1+q1*m1/R1,L1+M1*m1/R1,T+k1*m1/R1]);T+=k1}if(T)m.push([...L.at(-1),T]);return m.map(([x,N1,L1],Y1)=>{let s=m[Math.max(0,Y1-1)],q1=m[Math.min(m.length-1,Y1+1)],M1=q1[0]-s[0],k1=q1[1]-s[1],R1=Math.hypot(M1,k1)||1;return{x,z:N1,d:L1,nx:-k1/R1,nz:M1/R1}})}function y(L,w,m){let T=L.x+w*L.nx,x=L.z+w*L.nz;return[T,m===null?O(T,x):m,x]}function g1(L,w,m){let T={};for(let x of["x","z","nx","nz","d"])T[x]=L[x]+(w[x]-L[x])*m;return T}function f1(L,w,m,T,x,N1,L1=0,Y1=null){let s=D8(x);for(let q1=1;q1<w.length;q1++){let M1=w[q1-1],k1=w[q1];if(k1.d<=M1.d)continue;for(let R1=M1.d;R1<k1.d-0.00001;){let m1=Y1?Y1[0]+Y1[1]:1,U1=R1-Math.floor((R1+0.0000001)/m1)*m1,n1=!Y1||U1<Y1[0]-0.0000001,A2=Y1?Math.min(k1.d,R1-U1+(n1?Y1[0]:m1)):k1.d;if(n1){let w1=g1(M1,k1,(R1-M1.d)/(k1.d-M1.d)),D2=g1(M1,k1,(A2-M1.d)/(k1.d-M1.d)),F2=[[w1,-1],[w1,1],[D2,1],[D2,-1]],G2=F2.map(([q2,s1])=>{let t1=y(q2,m+s1*T/2,null);return t1[1]+=N1,t1});l(L,...G2,s,L1,L===N?F2.map(([q2,s1])=>[q2.nx*s1*T/2,0,q2.nz*s1*T/2]):null)}R1=A2}}}function b1(L,w,m,T,x){let N1=new L2.Vector3(...w),L1=new L2.Vector3(...m),Y1=L1.clone().sub(N1).normalize(),s=new L2.Vector3().crossVectors(Y1,Math.abs(Y1.y)>0.9?new L2.Vector3(1,0,0):new L2.Vector3(0,1,0)).normalize().multiplyScalar(T/2),q1=new L2.Vector3().crossVectors(Y1,s).normalize().multiplyScalar(T/2),M1=(U1)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([n1,A2])=>U1.clone().addScaledVector(s,n1).addScaledVector(q1,A2).toArray()),k1=M1(N1),R1=M1(L1),m1=D8(x);for(let U1=0;U1<4;U1++)l(L,k1[U1],k1[(U1+1)%4],R1[(U1+1)%4],R1[U1],m1);l(L,...R1,m1)}let Q2=new DataView(_);for(let L=0;L<Q2.byteLength;L+=14){let w=Q2.getUint16(L+12,!0),m=[0,4,8].map((T)=>n(Q2.getInt16(L+T,!0)/16,Q2.getInt16(L+T+2,!0)/16,0.032));f(Z,...m,D8(w===1?k5:w===4?"#a09b90":t7),w)}let K2=new DataView(d);for(let L=0;L<K2.byteLength;L+=40){if(K2.getUint8(L+39))continue;let w=[0,12,24].map((m)=>[0,4,8].map((T)=>K2.getFloat32(L+m+T,!0)));f(Z,...w,[36,37,38].map((m)=>K2.getUint8(L+m)/255))}function V1(L,w){let m=1;while(m<L.length-1&&L[m].d<w)m++;let T=L[m-1],x=L[m];return g1(T,x,L2.MathUtils.clamp((w-T.d)/(x.d-T.d),0,1))}function l1(L,w,m=0){let T=b3[L];f1(Z,w,m,T.width,T.color||J3,T.lift??0.158,0,T.pattern)}function i1(L,w,m){for(let[T,x]of j5(I1(L,1),V1,w,m))f1(Z,I1(T,1),0,x,"#dedbcc",0.162)}function Z2(L,w,m){let T=L2.ShapeUtils.triangulateShape(L.map(([x,N1])=>new L2.Vector2(x,N1)),[]);for(let x of T)f(Z,...x.map((N1)=>n(...L[N1],m)),D8(w))}let M2=X.sections,$1=(L)=>X.openings.some(([w,m])=>L>=w&&L<=m);function K1(L,w,m){return n(L,w,m)}function P1(L,w){if(w<M2[0][0]||w>M2.at(-1)[0])return!1;let m=Math.min(M2.length-1,Math.round((w-M2[0][0])/2));return L>=M2[m][1]-0.45&&L<=M2[m][3]+0.45}function u1(L,w){let m=L.findIndex((L1)=>L1[0]>=w);if(m<=0)return m===0?L[0]:L.at(-1);let T=L[m-1],x=L[m],N1=(w-T[0])/(x[0]-T[0]);return T.map((L1,Y1)=>L1+(x[Y1]-L1)*N1)}let X2=X.junction.verges;for(let L=1;L<M2.length;L++){let[w,m,,T]=M2[L-1],[x,N1,,L1]=M2[L];if(w<X2[0][0]||x>X2.at(-1)[0]||$1((w+x)/2))continue;let[,Y1,s]=u1(X2,w),[,q1,M1]=u1(X2,x);for(let[k1,R1,m1,U1]of[[Y1,m,N1,q1],[T,s,M1,L1]])l(Z,n(k1,w,0.052),n(R1,w,0.052),n(m1,x,0.052),n(U1,x,0.052),D8("#9a958b"),2)}for(let L of X.sides){let w=I1(L.points,1.7),m=L.kind==="footway",T=L.kind==="cycleway";f1(Z,w,0,m?2.45:T?3.1:4.4,m?"#9c968c":T?"#878883":k5,0.067,m?2:1)}for(let L=1;L<M2.length;L++){let[w,m,T,x]=M2[L-1],[N1,L1,Y1,s]=M2[L],q1=(M1,k1,R1,m1,U1,n1,A2)=>{let w1=Math.max(1,Math.ceil(Math.max(Math.abs(k1-M1),Math.abs(R1-m1))/2));for(let D2=0;D2<w1;D2++){let F2=D2/w1,G2=(D2+1)/w1;l(Z,K1(M1+(k1-M1)*F2,w,U1),K1(M1+(k1-M1)*G2,w,U1),K1(m1+(R1-m1)*G2,N1,U1),K1(m1+(R1-m1)*F2,N1,U1),D8(n1),A2)}};if(q1(m,T,Y1,L1,0.09,"#767875",1),q1(T,x,s,Y1,0.09,"#777975",1),!$1((w+N1)/2))q1(T-0.22,T+0.22,Y1+0.22,Y1-0.22,0.16,"#c2baa1",0),q1(m-0.16,m+0.1,L1+0.1,L1-0.16,0.12,"#a8a596",0),q1(x-0.1,x+0.16,s+0.16,s-0.1,0.12,"#a8a596",0);if(L%28===0&&!$1(w))for(let[M1,k1]of[[(m+T)/2,1],[(T+x)/2,-1]]){let R1=(U1,n1)=>n(M1+n1,w+k1*U1,0.18),m1=D8("#afd6d9");l(H,R1(-1.9,-0.18),R1(-1.9,0.18),R1(0.3,0.18),R1(0.3,-0.18),m1),f(H,R1(0.3,-0.72),R1(0.3,0.72),R1(2,0),m1)}}for(let L of X.markings)if(L.type==="crosswalk")i1(L.points,L.depth,L.axis);else if(L.type==="arrow")Z2(Q0(L),J3,0.16);else l1(L.type,I1(L.points,1.4));let H2={profile:I1,atDistance:V1,flat:n,crossing:i1,polygon:Z2,link:(L,w,m,T)=>f1(Z,I1(L,1.8),0,w,m,0.068,T),stroke:(L,w)=>l1(L,I1(w,1.4)),beam:(L,w,m,T)=>b1(Z,L,w,m,T),quad:(L,w,m,T,x)=>l(Z,L,w,m,T,D8(x)),band:(L,w,m,T,x,N1,L1)=>{let Y1=Math.max(1,Math.ceil(Math.max(Math.hypot(w[0]-L[0],w[1]-L[1]),Math.hypot(m[0]-T[0],m[1]-T[1]))/2)),s=(q1,M1,k1)=>n(q1[0]+(M1[0]-q1[0])*k1/Y1,q1[1]+(M1[1]-q1[1])*k1/Y1,N1);for(let q1=0;q1<Y1;q1++)l(Z,s(L,w,q1),s(L,w,q1+1),s(T,m,q1+1),s(T,m,q1),D8(x),L1)},guideArrow:(L,w)=>{let m=Q0({center:L,direction:w,length:3.6,movement:"through"}),T=L2.ShapeUtils.triangulateShape(m.map(([x,N1])=>new L2.Vector2(x,N1)),[]);for(let x of T)f(H,...x.map((N1)=>n(...m[N1],0.18)),D8("#afd6d9"))}};q5(D.citySections,H2),S5(D.campusStreets,H2);function e1(L,w){return D.citySections.some((m)=>{let[T,x]=m.axis==="x"?[L,w]:[w,L];if(T<m.sections[0][0]||T>m.sections.at(-1)[0])return!1;let[,N1,,,L1]=u1(m.sections,T);return x>=N1-1&&x<=L1+1&&m.crossingStations.some((Y1)=>Math.abs(Y1-T)<9)})}for(let{p:L,axis:w,width:m}of D.crossings){let[T,x]=L,[N1,L1]=w,Y1=-L1,s=N1;if(P1(T,x)||e1(T,x))continue;i1([[T-Y1*m/2,x-s*m/2],[T+Y1*m/2,x+s*m/2]],3.3)}for(let L of D.imagePaint.filter((w)=>!P1(...w.points[0])))f1(Z,I1(L.points),0,L.width,L.color,0.121);for(let[,L]of D.curbs){let w=I1(L,1);for(let m=1;m<w.length;m++){let T=w[m-1],x=w[m];b1(Z,[T.x,O(T.x,T.z)+0.12,T.z],[x.x,O(x.x,x.z)+0.12,x.z],0.145,"#bab6a6")}}let W=[];for(let{p:L,axis:w,width:m}of D.signals){if(W.some((q1)=>Math.hypot(q1[0]-L[0],q1[1]-L[1])<9))continue;W.push(L);let[T,x]=w,N1=L[1]+T*(m/2+0.8),L1=L[0]-x*(m/2+0.8);if(P1(...L)){let[,q1,,M1]=u1(M2,N1);L1=x>0?q1-0.7:M1+0.7}let Y1=O(L1,N1);b1(Z,[L1,Y1,N1],[L1,Y1+4.5,N1],0.14,z5);let s=[L1+x*2.8,Y1+4.35,N1-T*2.8];b1(Z,[L1,Y1+4.35,N1],s,0.13,z5),b1(Z,[s[0],s[1]-0.72,s[2]],s,0.3,"#404845");for(let q1=0;q1<3;q1++){let M1=[s[0]-T*0.17,s[1]-0.13-0.23*q1,s[2]-x*0.17];b1(Z,M1,[M1[0]-T*0.05,M1[1],M1[2]-x*0.05],0.13,["#ad7465","#a79764","#688b75"][q1])}}let A=U,u={walk:D8("#8f928e"),fascia:D8("#bec1c0"),soffit:D8("#959a9a"),panel:D8("#c9cbc8"),inner:D8("#b3b5b2"),rail:"#7d878b",pier:"#c2bfb7",tread:D8("#aaa79e"),riser:D8("#8e8b83")},W1=0.9,B1=1.15,e=(L,w,m)=>[L[0]+w[0]*m,L[1]+w[1]*m],D1=(L,w)=>{let m=w[0]-L[0],T=w[1]-L[1],x=Math.hypot(m,T)||1;return[m/x,T/x]},a=(L,w)=>[L[0],w,L[1]];function o1(L,w,m,T,x){let N1=[x[0]*0.08,x[1]*0.08],Y1=[L[0]-N1[0],L[1]-N1[1]],s=[w[0]-N1[0],w[1]-N1[1]],q1=[L[0]+N1[0],L[1]+N1[1]],M1=[w[0]+N1[0],w[1]+N1[1]];l(Z,a(q1,m-W1*0.5),a(M1,T-W1*0.5),a(M1,T+0.3),a(q1,m+0.3),u.panel),l(Z,a(Y1,m),a(s,T),a(s,T+0.3),a(Y1,m+0.3),u.inner),l(Z,a(q1,m+0.3),a(M1,T+0.3),a(s,T+0.3),a(Y1,m+0.3),u.panel);let k1=Math.hypot(w[0]-L[0],w[1]-L[1]),R1=Math.max(1,Math.round(k1/1.5));for(let m1=0;m1<=R1;m1++){let U1=m1/R1,n1=m+(T-m)*U1,A2=L[0]+(w[0]-L[0])*U1,w1=L[1]+(w[1]-L[1])*U1;b1(Z,[A2,n1+0.3,w1],[A2,n1+B1,w1],0.06,u.rail)}for(let m1 of[0.7,B1])b1(Z,[L[0],m+m1,L[1]],[w[0],T+m1,w[1]],m1===B1?0.07:0.045,u.rail)}function z1(L,w,m,T,x,N1=[!0,!0],L1=W1){let Y1=D1(L,w),s=[-Y1[1],Y1[0]],q1=x/2,M1=[L[0]+s[0]*q1,L[1]+s[1]*q1],k1=[L[0]-s[0]*q1,L[1]-s[1]*q1],R1=[w[0]+s[0]*q1,w[1]+s[1]*q1],m1=[w[0]-s[0]*q1,w[1]-s[1]*q1];l(Z,a(M1,m),a(R1,T),a(m1,T),a(k1,m),u.walk),l(Z,a(M1,m-L1),a(R1,T-L1),a(m1,T-L1),a(k1,m-L1),u.soffit);for(let[U1,n1]of[[M1,R1],[k1,m1]])l(Z,a(U1,m),a(n1,T),a(n1,T-L1),a(U1,m-L1),u.fascia);if(N1[0])o1(M1,R1,m,T,s);if(N1[1])o1(k1,m1,m,T,[-s[0],-s[1]])}function O1(L,w,m,T,x=W1){let N1=[-w[1],w[0]],L1=T/2,Y1=[L[0]+N1[0]*L1,L[1]+N1[1]*L1],s=[L[0]-N1[0]*L1,L[1]-N1[1]*L1];return l(Z,a(Y1,m),a(s,m),a(s,m-x),a(Y1,m-x),u.fascia),[Y1,s]}function G1(L,w,m=0.7){let T=A(L[0],L[1]);if(w-T<0.3)return;b1(Z,[L[0],T,L[1]],[L[0],w,L[1]],m,u.pier)}for(let L of t?.bridges||[]){let w=L.width,m=-1/0;for(let Y1 of L.decks)for(let s=1;s<Y1.length;s++)for(let q1=0;q1<=1;q1+=0.05){let M1=Y1[s-1][0]+(Y1[s][0]-Y1[s-1][0])*q1,k1=Y1[s-1][1]+(Y1[s][1]-Y1[s-1][1])*q1;m=Math.max(m,A(M1,k1))}let T=m+5+W1,x=(Y1)=>Y1[0].toFixed(1)+","+Y1[1].toFixed(1),N1=new Map;for(let Y1 of L.flights){if(!N1.has(x(Y1.at)))N1.set(x(Y1.at),[]);N1.get(x(Y1.at)).push(Y1)}let L1=new Map;for(let Y1 of L.decks)for(let s of[Y1[0],Y1.at(-1)])L1.set(x(s),(L1.get(x(s))||0)+1);for(let Y1 of L.decks)for(let s=1;s<Y1.length;s++){let q1=Y1[s-1],M1=Y1[s],k1=D1(q1,M1),R1=[-k1[1],k1[0]],m1=[!1,!1];for(let[U1,n1,A2]of[[q1,-1,!0],[M1,1,!1]]){if(A2?s!==1:s!==Y1.length-1)continue;let w1=N1.get(x(U1))||[],D2=L1.get(x(U1))>1,F2=w1.length?Math.max(...w1.map((s1)=>s1.width))+0.3:D2?w/2:0.4,G2=e(U1,k1,n1*F2);if(z1(A2?G2:U1,A2?U1:G2,T,T,w,[!w1.some((s1)=>s1.dir[0]*R1[0]+s1.dir[1]*R1[1]>0.5),!w1.some((s1)=>s1.dir[0]*R1[0]+s1.dir[1]*R1[1]<-0.5)]),!D2){let[s1,t1]=O1(G2,k1,T,w);if(!w1.some((z2)=>z2.dir[0]*k1[0]*n1+z2.dir[1]*k1[1]*n1>0.5))o1(s1,t1,T,T,[k1[0]*n1,k1[1]*n1])}let q2=A(U1[0],U1[1]);b1(Z,[U1[0]-R1[0]*w*0.25,q2,U1[1]-R1[1]*w*0.25],[U1[0]-R1[0]*w*0.25,T-W1,U1[1]-R1[1]*w*0.25],0.8,u.pier),b1(Z,[U1[0]+R1[0]*w*0.25,q2,U1[1]+R1[1]*w*0.25],[U1[0]+R1[0]*w*0.25,T-W1,U1[1]+R1[1]*w*0.25],0.8,u.pier),b1(Z,[U1[0]-R1[0]*w*0.42,T-W1-0.35,U1[1]-R1[1]*w*0.42],[U1[0]+R1[0]*w*0.42,T-W1-0.35,U1[1]+R1[1]*w*0.42],0.7,u.pier)}if(z1(q1,M1,T,T,w),s<Y1.length-1){let U1=w/2,n1=M1,A2=[[-U1,-U1],[U1,-U1],[U1,U1],[-U1,U1]].map(([w1,D2])=>[n1[0]+k1[0]*w1+R1[0]*D2,n1[1]+k1[1]*w1+R1[1]*D2]);l(Z,...A2.map((w1)=>a(w1,T+0.004)),u.walk),l(Z,...A2.map((w1)=>a(w1,T-W1)),u.soffit)}}for(let Y1 of L.flights){let{dir:s,width:q1}=Y1,M1=L.decks.find((x2)=>x(x2[0])===x(Y1.at)||x(x2.at(-1))===x(Y1.at)),k1=M1?x(M1[0])===x(Y1.at)?D1(M1[1],M1[0]):D1(M1.at(-2),M1.at(-1)):s,m1=Math.abs(s[0]*-k1[1]+s[1]*k1[0])>0.5?e(e(Y1.at,k1,q1/2+0.15),s,w/2):e(Y1.at,s,q1+0.3),U1=e(m1,s,14),n1=T-A(U1[0],U1[1]),A2=Math.max(4,Math.round(n1/0.155)),w1=n1/A2,D2=0.3,F2=Math.floor(A2/2),G2=1.6,q2=(x2)=>x2*D2+(x2>F2?G2-D2:0),s1=[-s[1],s[0]],t1=q1/2,z2=(x2,f2,b2)=>[m1[0]+s[0]*x2+s1[0]*t1*b2,f2,m1[1]+s[1]*x2+s1[1]*t1*b2];for(let x2=0;x2<A2;x2++){let f2=T-(x2+1)*w1,b2=q2(x2),_8=x2===F2-1?q2(x2)+G2:q2(x2)+D2;l(Z,z2(b2,f2+w1,-1),z2(b2,f2+w1,1),z2(b2,f2,1),z2(b2,f2,-1),u.riser),l(Z,z2(b2,f2,-1),z2(b2,f2,1),z2(_8,f2,1),z2(_8,f2,-1),u.tread)}let m2=q2(A2-1)+D2;for(let x2 of[-1,1]){let f2=[m1[0]+s1[0]*t1*x2,m1[1]+s1[1]*t1*x2],b2=[f2[0]+s[0]*m2,f2[1]+s[1]*m2];l(Z,a(f2,T),a(b2,T-n1+w1),a(b2,T-n1-0.35),a(f2,T-0.75),u.fascia),o1(f2,b2,T,T-n1+w1,[s1[0]*x2,s1[1]*x2])}l(Z,z2(0,T-0.75,-1),z2(0,T-0.75,1),z2(m2,T-n1-0.35,1),z2(m2,T-n1-0.35,-1),u.soffit);let M8=e(m1,s,q2(F2)+G2/2);G1(M8,T-n1/2-0.3,0.5)}for(let Y1 of L.ramps){let{points:s,width:q1}=Y1,M1=[0];for(let U1=1;U1<s.length;U1++)M1.push(M1[U1-1]+Math.hypot(s[U1][0]-s[U1-1][0],s[U1][1]-s[U1-1][1]));let k1=A(...s.at(-1))+0.05,R1=M1.at(-1),m1=(U1)=>T+(k1-T)*U1/R1;for(let U1=1;U1<s.length;U1++){let n1=s[U1-1],A2=s[U1],w1=m1(M1[U1-1]),D2=m1(M1[U1]),F2=Math.max(0.45,Math.min(W1,Math.min(w1,D2)-A(...A2)));if(z1(n1,A2,w1,D2,q1,[!0,!0],Math.min(w1,D2)-Math.max(A(...n1),A(...A2))<1.6?Math.max(w1,D2)-Math.min(A(...n1),A(...A2)):F2),U1<s.length-1){let G2=D1(n1,A2),q2=A2,s1=q1/2,t1=[[q2[0]-G2[0]*s1-G2[1]*s1,q2[1]-G2[1]*s1+G2[0]*s1],[q2[0]+G2[0]*s1-G2[1]*s1,q2[1]+G2[1]*s1+G2[0]*s1],[q2[0]+G2[0]*s1+G2[1]*s1,q2[1]+G2[1]*s1-G2[0]*s1],[q2[0]-G2[0]*s1+G2[1]*s1,q2[1]-G2[1]*s1-G2[0]*s1]];l(Z,...t1.map((z2)=>a(z2,D2+0.005)),u.walk)}}for(let U1 of Y1.columns||[]){let n1=0,A2=1/0;for(let F2=0;F2<s.length;F2++){let G2=Math.hypot(s[F2][0]-U1[0],s[F2][1]-U1[1]);if(G2<A2)A2=G2,n1=F2}let w1=0,D2=1/0;for(let F2=1;F2<s.length;F2++){let G2=s[F2-1],q2=s[F2],s1=q2[0]-G2[0],t1=q2[1]-G2[1],z2=Math.hypot(s1,t1)||1,m2=Math.max(0,Math.min(1,((U1[0]-G2[0])*s1+(U1[1]-G2[1])*t1)/(z2*z2))),M8=Math.hypot(G2[0]+s1*m2-U1[0],G2[1]+t1*m2-U1[1]);if(M8<D2)D2=M8,w1=M1[F2-1]+z2*m2}if(m1(w1)-A(U1[0],U1[1])>1.8)G1(U1,m1(w1)-W1,0.55)}}}for(let[L,w]of D.sportsPaint)f1(N,I1(w,1.65),0,L,J3,0.082);for(let[L,w,m,T]of D.goals){let x=O((L[0]+w[0])/2,(L[1]+w[1])/2)+0.055,N1=(L1,Y1,s=0)=>[L1[0]-m[0]*s,x+Y1,L1[1]-m[1]*s];for(let L1 of[L,w])b1(N,N1(L1,0),N1(L1,T),0.1,J3),b1(N,N1(L1,T),N1(L1,T*0.77,1.1),0.07,J3),b1(N,N1(L1,T*0.77,1.1),N1(L1,0,1.5),0.07,J3);b1(N,N1(L,T),N1(w,T),0.1,J3),b1(N,N1(L,T*0.77,1.1),N1(w,T*0.77,1.1),0.07,J3)}let B2=new Map;for(let L of G.values()){if(!B2.has(L.group))B2.set(L.group,[]);B2.get(L.group).push({position:L.p,tint:L.c,surface:L.k,...L.group===N?{across:L.a}:{}})}for(let[L,w]of B2)c.push(L===N?C3(L,E2,w,{position:3,tint:3,surface:1,across:3}):C3(L,J2,w,{position:3,tint:3,surface:1}));N.traverse((L)=>{if(L.isMesh)L.onBeforeRender=y1});for(let L of c)L.setWide(Z1);for(let L of[Z,N])L.traverse((w)=>{if(w.isMesh)w.renderOrder=w3});G.clear(),Y()}return v}import*as _3 from"three";function v5($,J,Y,U,D,X,B){let K=window.CAMPUS,V=[],M=new _3.Vector3,O=null;function Z(_){if(!B||_.button>0)return;O={id:_.currentTarget.dataset.id,x:_.clientX,y:_.clientY,pointer:_.pointerId},B.dispatchEvent(new PointerEvent("pointerdown",_)),_.preventDefault()}addEventListener("pointerup",(_)=>{if(!O||_.pointerId!==O.pointer)return;let{id:d,x:t,y:f}=O;if(O=null,d&&Math.hypot(_.clientX-t,_.clientY-f)<6)setTimeout(()=>D(d))},!0),addEventListener("pointercancel",()=>{O=null});let N=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function H(_){let d=J.get(_.id);if(d){let f=_.campus==="thu"&&_.point;return new _3.Vector3(f?f[0]:d.origin[0],d.bounds[4]+1.3,f?f[1]:d.origin[2])}let t=_.point;if(!t){let f=(_.x-K.screenOrigin[0])/2.1213203436,n=(_.y-K.screenOrigin[1])/1.0606601718;t=[(f+n)/2,(n-f)/2]}return new _3.Vector3(t[0],U.height(...t)+0.5,t[1])}let G={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},S=Object.fromEntries(Object.entries(G).filter(([,_])=>_)),F=new Map;for(let _ of $.values()){let d=H(_);if(!Number.isFinite(d.x)||!Number.isFinite(d.z))continue;let t=N.indexOf(_.district);F.set(_.id,{id:_.id,name:_.name,short:S[_.id],district:_.district,pt:d,rank:Y.has(_.id)||_.major?-1:t<0?6:t,known:!["未命名","待核","未核名","地图单体"].some((f)=>_.name.includes(f)),source:_.source,title:[_.name,..._.aliases||[]].join(" · ")})}let j=new Map,P=new Map,E=(_,d)=>Math.floor(_/30)+","+Math.floor(d/30);for(let _ of F.values()){let d=E(_.pt.x,_.pt.z);if(!P.has(d))P.set(d,[]);P.get(d).push(_)}for(let _ of F.values()){let d=Math.floor(_.pt.x/30),t=Math.floor(_.pt.z/30);for(let f=-1;f<=1;f++)for(let n=-1;n<=1;n++)for(let l of P.get(d+f+","+(t+n))||[]){if(l===_||_.name.length<2||l.name.length<2||!(_.name.includes(l.name)||l.name.includes(_.name)))continue;if((_.pt.x-l.pt.x)**2+(_.pt.z-l.pt.z)**2>900)continue;if(!j.has(_.id))j.set(_.id,[]);j.get(_.id).push(l.id)}}let q=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],R=[...F.values()].sort((_,d)=>_.rank-d.rank),z=q.map(([_,d])=>F.has(_)?{...F.get(_),name:d||F.get(_).name,priority:!0}:null).filter(Boolean),I=new Set(z.map((_)=>_.id)),p=R.filter((_)=>$.get(_.id)?.major&&!I.has(_.id)),g=420,c={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},Z1=[...F.values()].filter((_)=>_.known&&((_.id in G)||(_.district in c))&&!I.has(_.id)&&_.name.length>=2&&_.name.length<=12).map((_)=>({..._,weight:_.id in G?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(_.name)?0.8:c[_.district]})),h=U.info.labels.map(([_,d,t])=>({pt:new _3.Vector3(_,t-U.info.datum+0.12,d),n:t,name:t+" m"})),v=U.info.laser.map(([_,d,t,f,n,l,X1])=>({pt:new _3.Vector3(_,U.height(_,d)+0.3,d),name:t.toFixed(2)+" m · "+f,title:n+" · "+l+" · "+X1}));function o(_,d,t,f,n){let{clientWidth:l,clientHeight:X1}=d,F1=n.density==="major",S1=[],x1=new Set,$2=new Set,J2=0,E2=l<600,y1=l<600?12:28,I1=l<600?42:55;function y(V1,l1,i1=!1){if(!V1)return;if(M.copy(V1.pt),n.flat&&l1==="name")M.y=U.height(M.x,M.z)+0.5;if(M.project(_),M.z<-1||M.z>1||Math.abs(M.x)>1||M.y<-1||!i1&&M.y>1)return;let Z2=l1==="minor";if(Z2)l1="name";let M2=Z2?E2?10:12:l1==="name"?E2?10.5:13:l1==="zone"?12:6.5,$1=l1==="name"?i1?18:6:16,K1=(M.x+1)*l/2,P1=i1?Math.max(40,(1-M.y)*X1/2):(1-M.y)*X1/2,u1=(V1.name.length*M2+$1)/2;if(K1<u1||K1>l-u1||P1<23||P1>X1-8)return;if(!i1&&F1&&l1==="name"&&(P1<Math.min(80,X1*0.16)||P1>X1-Math.min(95,X1*0.12)))return;let X2=Z2?6:F1?y1:4,H2=Z2?26:F1?I1:25;if(!i1&&(x1.has(V1.name)||j.get(V1.id)?.some((B1)=>$2.has(B1))||S1.some(([B1,e,D1])=>Math.abs(B1-K1)<D1+u1+X2&&Math.abs(e-P1)<H2)))return;let e1=V[J2];if(!e1)e1=document.createElement("button"),e1.type="button",e1.onpointerdown=Z,e1.onclick=(B1)=>{if((!B||B1.detail===0)&&e1.dataset.id)D(e1.dataset.id)},V.push(e1),X.append(e1);if(J2++,e1.hidden)e1.hidden=!1;let W=l1==="name"?"marker"+(V1.id===f?" selected":Z2?" minor":""):"height-label "+l1;if(e1.className!==W)e1.className=W;if(e1.textContent!==V1.name)e1.textContent=V1.name;let A=V1.title||V1.name,u=V1.id||"",W1=l1==="name"?0:-1;if(e1.title!==A)e1.title=A;if(e1.dataset.id!==u)e1.dataset.id=u;if(e1.tabIndex!==W1)e1.tabIndex=W1;if(e1.style.translate=Math.round(K1)+"px "+Math.round(P1)+"px",S1.push([K1,P1,u1]),l1==="name"){if(x1.add(V1.name),V1.id)$2.add(V1.id)}}let g1=n.density!=="none";if(g1&&n.zones)for(let V1 of n.zones)y(V1,"zone");if(g1){let V1=F.get(f),l1=n.focusPin?.id===f?n.focusPin.pt:null,i1=V1&&n.top?.(f);y(V1&&l1?{...V1,pt:l1}:V1&&i1>V1.pt.y-1.3?{...V1,pt:V1.pt.clone().setY(i1+1.3)}:V1,"name",!0)}if(n.laser)for(let V1 of v)y(V1,"laser");if(n.contours){for(let V1 of h)if(V1.n%n.interval===0)y(V1,"contour")}let f1=J.get(f)?.bounds||$.get(f)?.bounds,b1=f1?(V1)=>V1.x>f1[0]-4&&V1.x<f1[3]+4&&V1.z>f1[2]-4&&V1.z<f1[5]+4:()=>!1,Q2=R;if(n.density==="major"){for(let V1 of p)M.copy(V1.pt).project(_),V1.distance=M.x**2+M.y**2;Q2=[...z,...p.sort((V1,l1)=>V1.distance-l1.distance)]}let K2=Math.max(4,Math.min(10,Math.round(l*X1/60000)+1));if(g1)for(let V1 of Q2){if(n.density==="major"&&x1.size>=K2)break;if(!V1.known||V1.id===f||b1(V1.pt)||!V1.priority&&(t>680&&V1.rank>4||t>350&&V1.rank>7))continue;y(V1,"name")}if(g1&&n.density==="major"&&t<g){let V1=t*1.3,l1=n.center?.x??0,i1=n.center?.z??0,Z2=[];for(let K1 of Z1){if(t>260&&K1.weight>0.3||Math.abs(K1.pt.x-l1)>V1||Math.abs(K1.pt.z-i1)>V1||$2.has(K1.id)||K1.id===f||b1(K1.pt))continue;if(M.copy(K1.pt).project(_),Math.abs(M.x)>0.92||Math.abs(M.y)>0.92)continue;Z2.push([K1.weight+Math.hypot(M.x,M.y*0.8),K1])}Z2.sort((K1,P1)=>K1[0]-P1[0]);let M2=l<600?5:9,$1=0;for(let[,K1]of Z2){if($1>=M2)break;let P1=J2;if(y(K1.short?{...K1,name:K1.short}:K1,"minor"),J2>P1)$1++}}for(let V1=J2;V1<V.length;V1++)if(!V[V1].hidden)V[V1].hidden=!0}return{render:o,anchor:H}}import{Controls as e7,MOUSE as E3,Quaternion as x5,Spherical as b5,TOUCH as O3,Vector2 as m8,Vector3 as s8,Plane as $6,Ray as J6,MathUtils as Z6}from"three";var f5={type:"change"},B0={type:"start"},u5={type:"end"},f3=new J6,y5=new $6,X6=Math.cos(70*Z6.DEG2RAD),H8=new s8,z8=2*Math.PI,i2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},H0=0.000001;class V0 extends e7{constructor($,J=null){super($,J);if(this.state=i2.NONE,this.enabled=!0,this.target=new s8,this.cursor=new s8,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:E3.ROTATE,MIDDLE:E3.DOLLY,RIGHT:E3.PAN},this.touches={ONE:O3.ROTATE,TWO:O3.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new s8,this._lastQuaternion=new x5,this._lastTargetPosition=new s8,this._quat=new x5().setFromUnitVectors($.up,new s8(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new b5,this._sphericalDelta=new b5,this._scale=1,this._panOffset=new s8,this._rotateStart=new m8,this._rotateEnd=new m8,this._rotateDelta=new m8,this._panStart=new m8,this._panEnd=new m8,this._panDelta=new m8,this._dollyStart=new m8,this._dollyEnd=new m8,this._dollyDelta=new m8,this._dollyDirection=new s8,this._mouse=new m8,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Q6.bind(this),this._onPointerDown=Y6.bind(this),this._onPointerUp=K6.bind(this),this._onContextMenu=U6.bind(this),this._onMouseWheel=V6.bind(this),this._onKeyDown=W6.bind(this),this._onTouchStart=N6.bind(this),this._onTouchMove=M6.bind(this),this._onMouseDown=H6.bind(this),this._onMouseMove=B6.bind(this),this._interceptControlDown=G6.bind(this),this._interceptControlUp=D6.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(f5),this.update(),this.state=i2.NONE}update($=null){let J=this.object.position;if(H8.copy(J).sub(this.target),H8.applyQuaternion(this._quat),this._spherical.setFromVector3(H8),this.autoRotate&&this.state===i2.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let Y=this.minAzimuthAngle,U=this.maxAzimuthAngle;if(isFinite(Y)&&isFinite(U)){if(Y<-Math.PI)Y+=z8;else if(Y>Math.PI)Y-=z8;if(U<-Math.PI)U+=z8;else if(U>Math.PI)U-=z8;if(Y<=U)this._spherical.theta=Math.max(Y,Math.min(U,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(Y+U)/2?Math.max(Y,this._spherical.theta):Math.min(U,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let D=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let X=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),D=X!=this._spherical.radius}if(H8.setFromSpherical(this._spherical),H8.applyQuaternion(this._quatInverse),J.copy(this.target).add(H8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let X=null;if(this.object.isPerspectiveCamera){let B=H8.length();X=this._clampDistance(B*this._scale);let K=B-X;this.object.position.addScaledVector(this._dollyDirection,K),this.object.updateMatrixWorld(),D=!!K}else if(this.object.isOrthographicCamera){let B=new s8(this._mouse.x,this._mouse.y,0);B.unproject(this.object);let K=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),D=K!==this.object.zoom;let V=new s8(this._mouse.x,this._mouse.y,0);V.unproject(this.object),this.object.position.sub(V).add(B),this.object.updateMatrixWorld(),X=H8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(X!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(X).add(this.object.position);else if(f3.origin.copy(this.object.position),f3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(f3.direction))<X6)this.object.lookAt(this.target);else y5.setFromNormalAndCoplanarPoint(this.object.up,this.target),f3.intersectPlane(y5,this.target)}else if(this.object.isOrthographicCamera){let X=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),X!==this.object.zoom)this.object.updateProjectionMatrix(),D=!0}if(this._scale=1,this._performCursorZoom=!1,D||this._lastPosition.distanceToSquared(this.object.position)>H0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>H0||this._lastTargetPosition.distanceToSquared(this.target)>H0)return this.dispatchEvent(f5),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return z8/60*this.autoRotateSpeed*$;else return z8/60/60*this.autoRotateSpeed}_getZoomScale($){let J=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*J)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,J){H8.setFromMatrixColumn(J,0),H8.multiplyScalar(-$),this._panOffset.add(H8)}_panUp($,J){if(this.screenSpacePanning===!0)H8.setFromMatrixColumn(J,1);else H8.setFromMatrixColumn(J,0),H8.crossVectors(this.object.up,H8);H8.multiplyScalar($),this._panOffset.add(H8)}_pan($,J){let Y=this.domElement;if(this.object.isPerspectiveCamera){let U=this.object.position;H8.copy(U).sub(this.target);let D=H8.length();D*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*D/Y.clientHeight,this.object.matrix),this._panUp(2*J*D/Y.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/Y.clientWidth,this.object.matrix),this._panUp(J*(this.object.top-this.object.bottom)/this.object.zoom/Y.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,J){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let Y=this.domElement.getBoundingClientRect(),U=$-Y.left,D=J-Y.top,X=Y.width,B=Y.height;this._mouse.x=U/X*2-1,this._mouse.y=-(D/B)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(z8*this._rotateDelta.x/J.clientHeight),this._rotateUp(z8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let J=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);J=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);J=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);J=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-z8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);J=!0;break}if(J)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),Y=0.5*($.pageX+J.x),U=0.5*($.pageY+J.y);this._rotateStart.set(Y,U)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),Y=0.5*($.pageX+J.x),U=0.5*($.pageY+J.y);this._panStart.set(Y,U)}}_handleTouchStartDolly($){let J=this._getSecondPointerPosition($),Y=$.pageX-J.x,U=$.pageY-J.y,D=Math.sqrt(Y*Y+U*U);this._dollyStart.set(0,D)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let Y=this._getSecondPointerPosition($),U=0.5*($.pageX+Y.x),D=0.5*($.pageY+Y.y);this._rotateEnd.set(U,D)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(z8*this._rotateDelta.x/J.clientHeight),this._rotateUp(z8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),Y=0.5*($.pageX+J.x),U=0.5*($.pageY+J.y);this._panEnd.set(Y,U)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let J=this._getSecondPointerPosition($),Y=$.pageX-J.x,U=$.pageY-J.y,D=Math.sqrt(Y*Y+U*U);this._dollyEnd.set(0,D),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let X=($.pageX+J.x)*0.5,B=($.pageY+J.y)*0.5;this._updateZoomParameters(X,B)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId){this._pointers.splice(J,1);return}}_isTrackingPointer($){for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId)return!0;return!1}_trackPointer($){let J=this._pointerPositions[$.pointerId];if(J===void 0)J=new m8,this._pointerPositions[$.pointerId]=J;J.set($.pageX,$.pageY)}_getSecondPointerPosition($){let J=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[J]}_customWheelEvent($){let J=$.deltaMode,Y={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(J){case 1:Y.deltaY*=16;break;case 2:Y.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)Y.deltaY*=10;return Y}}function Y6($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function Q6($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function K6($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(u5),this.state=i2.NONE;break;case 1:let J=this._pointers[0],Y=this._pointerPositions[J];this._onTouchStart({pointerId:J,pageX:Y.x,pageY:Y.y});break}}function H6($){let J;switch($.button){case 0:J=this.mouseButtons.LEFT;break;case 1:J=this.mouseButtons.MIDDLE;break;case 2:J=this.mouseButtons.RIGHT;break;default:J=-1}switch(J){case E3.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=i2.DOLLY;break;case E3.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=i2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=i2.ROTATE}break;case E3.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=i2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=i2.PAN}break;default:this.state=i2.NONE}if(this.state!==i2.NONE)this.dispatchEvent(B0)}function B6($){switch(this.state){case i2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case i2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case i2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function V6($){if(this.enabled===!1||this.enableZoom===!1||this.state!==i2.NONE)return;$.preventDefault(),this.dispatchEvent(B0),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(u5)}function W6($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function N6($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case O3.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=i2.TOUCH_ROTATE;break;case O3.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=i2.TOUCH_PAN;break;default:this.state=i2.NONE}break;case 2:switch(this.touches.TWO){case O3.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=i2.TOUCH_DOLLY_PAN;break;case O3.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=i2.TOUCH_DOLLY_ROTATE;break;default:this.state=i2.NONE}break;default:this.state=i2.NONE}if(this.state!==i2.NONE)this.dispatchEvent(B0)}function M6($){switch(this._trackPointer($),this.state){case i2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case i2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case i2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case i2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=i2.NONE}}function U6($){if(this.enabled===!1)return;$.preventDefault()}function G6($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function D6($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as A1 from"three";import*as I8 from"three";function h5($,J,Y,U,D){let X=!1,B=null,K=0,V=new I8.Box3;for(let M of J.models)if(M.signs)V.expandByPoint(new I8.Vector3(...M.bounds.slice(0,3))),V.expandByPoint(new I8.Vector3(...M.bounds.slice(3)));return function(O){let Z=J.signTexture;if(!Z||B||X||Date.now()<K||!O.intersectsBox(V))return;X=!0,K8(Y+Z.file+"?v="+J.geometryRevision,{priority:"low"}).then((N)=>{N.anisotropy=8;let H=[],G=[],S=[];for(let P of J.models){let E=P.signs;if(!E)continue;for(let q=0;q<E.length;q+=5){for(let R=0;R<3;R++)H.push(P.origin[R]+E[q+R]/64);G.push(E[q+3]/(16*Z.size[0]),E[q+4]/(16*Z.size[1]))}}for(let P=0;P<H.length/9;P++){let E=(l)=>H.slice(P*9+l*3,P*9+l*3+3),q=(l)=>G.slice(P*6+l*2,P*6+l*2+2),[R,z,I]=[E(0),E(1),E(2)],[p,g,c]=[q(0),q(1),q(2)],Z1=[0,1,2].map((l)=>z[l]-R[l]),h=[0,1,2].map((l)=>I[l]-R[l]),v=[g[0]-p[0],g[1]-p[1]],o=[c[0]-p[0],c[1]-p[1]],_=v[0]*o[1]-v[1]*o[0]||0.000000000001,d=[0,1,2].map((l)=>(Z1[l]*o[1]-h[l]*v[1])/_),t=[0,1,2].map((l)=>(h[l]*v[0]-Z1[l]*o[0])/_),f=[-(d[1]*t[2]-d[2]*t[1]),-(d[2]*t[0]-d[0]*t[2]),-(d[0]*t[1]-d[1]*t[0])],n=Math.hypot(...f)||1;for(let l=0;l<3;l++)S.push(f[0]/n,f[1]/n,f[2]/n)}let F=new I8.BufferGeometry;F.setAttribute("position",new I8.Float32BufferAttribute(H,3)),F.setAttribute("uv",new I8.Float32BufferAttribute(G,2)),F.setAttribute("facing",new I8.Float32BufferAttribute(S,3));let j=new I8.ShaderMaterial({uniforms:{...U,lettering:{value:N}},side:I8.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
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
        `});B=new I8.Mesh(F,j),i8(B,()=>{$.add(B),D()})},()=>{X=!1,K=Date.now()+5000})}}function p5($,J,Y,U,D){let X=null,B=null,K=null,V,M=[],O=new Map;function Z(G){for(let S of G)U(S)}function N(){clearTimeout(V),K?.terminate(),K=null,Z(M),M=[]}function H(G){if(G!==null&&Date.now()<(O.get(G)||0))G=null;if(G===B)return;if(N(),B=G,X)Z(X.meshes),X=null;if(G===null)return;V=setTimeout(()=>{let S=$[G],F=S.parts,j=0;K=new Worker("orbit-worker.js");let P=()=>{O.set(G,Date.now()+30000),N(),B=null,D()};function E(){let[q,R]=F[j];K.postMessage({key:G,url:"art/3d/parts/"+S.file+"-"+q+".bin.gz"+J,roofs:!0,groups:[[{index:G,origin:S.origin,offset:0,count:R,retint:S.retint}]]})}K.onerror=P,K.onmessage=({data:q})=>{if(q.error){P();return}if(q.batch){let R=Y(q.batch);R.visible=!1,M.push(R)}if(q.done&&++j===F.length){X={index:G,meshes:M},M=[],K.terminate(),K=null;for(let R of X.meshes)R.visible=!0;D()}else if(q.done)E()},E()},180)}return{update:H,showing:(G)=>X?.index===G,requested:()=>B,meshes:()=>X?.meshes||[]}}import*as y8 from"three";var m5={},W0=6,c5=14;function y3(){return 0}function N0($){let J=(Y)=>{let U=y3(Y)>0;if(U==="FACADES"in $.defines)return;if(U)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};J(X8.tier),N8(J)}function I6($,J){let Y=m5[J.includes("tsinghua")?"thu":"pku"]||{},U=new Float32Array($.length*W0*4);for(let[X,B]of $.entries()){let K=Y[B.id];if(!K)continue;let V=X*W0*4,M=K.ent||[],O=M[0]||[0,0,-1,0],Z=M[1]||[0,0,-1,0];U.set([B.bounds[1],K.fh,K.g,K.st],V),U.set([K.wall[0]/255,K.wall[1]/255,K.wall[2]/255,K.sty+16*(K.flat||0)],V+4),U.set([K.w[0],K.w[1],K.w[2],K.w[3]],V+8),U.set([K.frame[0]/255,K.frame[1]/255,K.frame[2]/255,K.px],V+12),U.set([K.pz,O[0],O[1],O[2]*8+O[3]],V+16);let N=K.base?(K.base[0]>>3<<10|K.base[1]>>3<<5|K.base[2]>>3)*4+(K.bs||1):0;U.set([Z[0],Z[1],Z[2]*8+Z[3],N],V+20)}let D=new y8.DataTexture(U,W0,$.length,y8.RGBAFormat,y8.FloatType);return D.needsUpdate=!0,D}function d5($,J){let Y={facadeTex:{value:I6($,J)},facadeLevel:{value:y3(X8.tier)}};return N8((U)=>{Y.facadeLevel.value=y3(U)}),Y}var l5=`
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
}`;function n5($,J,Y){let D=(m5[Y.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!D||!D.ent||y3(X8.tier)===0)return null;let X=[],B=[],K=[0.8,0.79,0.76],V=[0.7,0.69,0.66];function M(Z,N,H,G,S,F,j){let P=[[Z,N,H],[G,N,H],[G,S,H],[Z,S,H],[Z,N,F],[G,N,F],[G,S,F],[Z,S,F]],E=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[q,R,z,I]of E)for(let p of[q,R,z,q,z,I])X.push(...P[p]),B.push(j[0]*255,j[1]*255,j[2]*255,c5)}for(let[Z,N,H,G]of D.ent){let I=function(p,g,c,Z1,h,v,o){let _=[Z+j*p+S*c,Z+j*g+S*c,Z+j*g+S*Z1,Z+j*p+S*Z1],d=[N+P*p+F*c,N+P*g+F*c,N+P*g+F*Z1,N+P*p+F*Z1];M(Math.min(..._),h,Math.min(...d),Math.max(..._),v,Math.max(...d),o)},S=H===0?1:H===1?-1:0,F=H===3?1:H===4?-1:0,j=F,P=-S,E=$.bounds[1],q=G/2+0.7,R=G>3?2.2:1.6,z=Math.min(D.g-0.25,3.05);if(I(-q,q,-0.4,R,E+z-0.22,E+z,K),G>3)I(-q+0.15,-q+0.4,R-0.35,R-0.1,E,E+z-0.22,V),I(q-0.4,q-0.15,R-0.35,R-0.1,E,E+z-0.22,V);for(let p=0;p<3;p++)I(-q+0.2-p*0.12,q-0.2+p*0.12,-0.3,0.5+(p+1)*0.32,E-0.02,E+0.38-p*0.12,V)}let O=new y8.BufferGeometry;return O.setAttribute("position",new y8.BufferAttribute(new Float32Array(X),3)),O.setAttribute("tint",new y8.BufferAttribute(new Uint8Array(B),4,!0)),O.setAttribute("owner",new y8.BufferAttribute(new Uint16Array(X.length/3).fill(J),1)),O.computeBoundingSphere(),O.computeBoundingBox(),O}import*as u8 from"three";function i5($,J){let Y=1/0,U=1/0,D=1/0,X=-1/0,B=-1/0,K=-1/0;for(let V=0;V<J.length;V+=3){let M=J[V],O=J[V+1],Z=J[V+2];if(M<Y)Y=M;if(M>X)X=M;if(O<U)U=O;if(O>B)B=O;if(Z<D)D=Z;if(Z>K)K=Z}if(!(Y<=X)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new u8.Box3(new u8.Vector3(Y,U,D),new u8.Vector3(X,B,K)),$.boundingSphere=new u8.Sphere(new u8.Vector3((Y+X)/2,(U+B)/2,(D+K)/2),Math.hypot(X-Y,B-U,K-D)/2)}function s5($){let J=1/0,Y=1/0,U=1/0,D=-1/0,X=-1/0,B=-1/0;for(let K=0;K<$.length;K+=3){let V=$[K],M=$[K+1],O=$[K+2];if(V<J)J=V;if(V>D)D=V;if(M<Y)Y=M;if(M>X)X=M;if(O<U)U=O;if(O>B)B=O}return J<=D?new u8.Box3(new u8.Vector3(J,Y,U),new u8.Vector3(D,X,B)):new u8.Box3}import*as a1 from"three";var _6=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],O6=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],E6=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],A6=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class M0 extends Error{}var q3=null;function F6(){if(q3)return q3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};q3=class{constructor(Y){this.real=Y,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let J=q3.prototype;for(let Y of E6)if(Y in $)J[Y]=function(...U){this.ops.push(1,Y,U)};for(let Y of _6)if(Y in $)J[Y]=function(...U){if(this.ops.push(1,Y,U),this.mirror[Y](...U),Y==="save")this.stack.push({...this.state});else if(Y==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let Y of O6)if(Y in $)J[Y]=function(...U){return this.real[Y](...U)};for(let Y of A6)if(Y in $)Object.defineProperty(J,Y,{get(){return Y in this.state?this.state[Y]:this.real[Y]},set(U){this.state[Y]=U,this.ops.push(0,Y,U)}});for(let Y of Object.getOwnPropertyNames($))if(!(Y in J)&&typeof Object.getOwnPropertyDescriptor($,Y).value==="function")J[Y]=()=>{throw new M0(Y)};return q3}var u3=null;function r5($,J,Y){let U=F6();if(!u3){let X=document.createElement("canvas");X.width=X.height=1,u3=X.getContext("2d")}u3.setTransform($.getTransform());let D=new U($);D.mirror=u3;try{J(D,...Y)}catch(X){if(X instanceof M0)return null;throw X}return D.ops}function a5($,J,Y,U){let D=Y;while(D<J.length){let X=Math.min(J.length,D+1536);for(;D<X;D+=3)if(J[D]===0)$[J[D+1]]=J[D+2];else $[J[D+1]](...J[D+2]);if(performance.now()>=U)break}return D}function t5($,J,Y){$.updateMatrixWorld(!0);let U=new Map;$.traverse((X)=>{if(X.isMesh&&X.geometry?.attributes.position)U.set(X.geometry,(U.get(X.geometry)||0)+1)});let D=0;return $.traverse((X)=>{if(!X.isMesh||X.isInstancedMesh||!X.geometry?.attributes.position)return;let B=X.matrixWorld.elements,K=X.geometry.attributes.position;if(Math.abs(B[1])>0.000001||Math.abs(B[9])>0.000001||Math.abs(B[4])>0.000001||Math.abs(B[6])>0.000001||!(B[5]>0))return;let V=K,M=!1;for(let O=0;O<K.count;O++){let Z=K.getX(O),N=K.getY(O),H=K.getZ(O),G=B[1]*Z+B[5]*N+B[9]*H+B[13];if(G>Y+0.12)continue;let S=B[0]*Z+B[4]*N+B[8]*H+B[12],F=B[2]*Z+B[6]*N+B[10]*H+B[14],j=J(S,F);if(!(G-j>0.1))continue;if(!M){if(U.get(X.geometry)>1)X.geometry=X.geometry.clone(),U.set(X.geometry,1);V=X.geometry.attributes.position,M=!0}V.setY(O,N+(j-0.05-G)/B[5]),D++}if(M)V.needsUpdate=!0,X.geometry.computeBoundingBox(),X.geometry.computeBoundingSphere()}),D}var t8=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62,phone:{extent:50,low:0.3}},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-mj3s179s.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-yqvtsezy.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:0.04,phone:{extent:124}},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-n3nmqw6z.js")},{id:"pku-wusi",view:{azimuth:40,tilt:30,extent:135,look:[264.4,632.3],phone:{azimuth:0,tilt:40,extent:215,low:0,look:[262,630]}},campus:"pku",replaces:[],place:"relation/20442151",at:[264.4,632.3],radius:60},{id:"pku-weiming-lake",view:{azimuth:-111,tilt:28,extent:220},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0,extent:36,low:0.32,phone:{extent:36,low:0.08}},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-tn3k17jd.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-2v3wesbz.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:118,tilt:21,extent:44,low:0.18,look:[454.3,136],phone:{azimuth:118,extent:38,low:0.35,look:[454.3,127]}},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-aywcmeym.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-vgafjnt2.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-wmbs6ta9.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-e7bdcc5w.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-dps41tf0.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-3228yvqz.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-8tx77br9.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-2tf5t2zg.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-f8k38kna.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-p79pgmmw.js")},{id:"pku-sanjiaodi",view:{azimuth:-30,extent:32,phone:{extent:36,low:0.32}},campus:"pku",replaces:[],place:"way/1100981978",at:[30.2,444.6],radius:16,load:()=>import("./sanjiaodi-cd735cts.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-f46ce4aj.js")},{id:"pku-jingyuan-lawn",view:{azimuth:40,tilt:34,extent:135,phone:{azimuth:70,tilt:36,extent:150,low:0,look:[-200,180]}},campus:"pku",replaces:[],place:"way/226703004",at:[-163.6,176],radius:60},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-100,tilt:14,low:0.05,phone:{azimuth:-90,tilt:20,extent:80,low:0.3,roof:0},extent:46,front:[228,178],wall:22.5,roof:0.25},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-m2nw1aqx.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-t5ctf9ja.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-5x0qfngt.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-fywehm4j.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-sb1x2ad7.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-ksraay78.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-ksraay78.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-ksraay78.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-ksraay78.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-s2q8jmeq.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-s2q8jmeq.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-e3w4g6j6.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-nvp0bfqc.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-maa2czcg.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-6nnaqx0z.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-tpdazgf7.js")},{id:"pku-nongyuan",view:{azimuth:135,tilt:16,extent:30,low:0.3,front:[212,457],phone:{tilt:22,extent:75,low:0.35}},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-77by9mq8.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-0h8emj4x.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-507b9f2z.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-31tf2xsz.js")},{id:"pku-dorms28",view:{azimuth:90,tilt:16,extent:50,low:0.3,phone:{azimuth:65,tilt:24,extent:66,low:0.28,look:[19.7,542.4]}},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-9gsg9m6k.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-42f7y8za.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-3da0r9g5.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-5hpz7d2e.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-7jav9ykh.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-3ceqj1wc.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-3ceqj1wc.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-3ceqj1wc.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-canteen",view:{azimuth:90,tilt:18,extent:30,low:0.3,front:[29.2,310.5],phone:{tilt:24,extent:80,low:0.35}},campus:"pku",replaces:[],at:[11.6,307.2],radius:24,clip:{model:"way/446944417",boxes:[[26.7,0,304.8,31,9,317]]},load:()=>import("./yannan-canteen-sxrgne9m.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-fc9ez2rg.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-fc9ez2rg.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-fc9ez2rg.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-fc9ez2rg.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-guanghua",view:{azimuth:50,tilt:28,extent:45,low:0.3,front:[281.5,-306.3],look:[288,-311],phone:{extent:100,low:0.1,look:[276,-314]}},campus:"pku",replaces:["way/240825567"],at:[300,-300],radius:60,load:()=>import("./guanghua-f8s1rktw.js")},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-t6j4z6r8.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0,look:[1218.5,-866.3],extent:24,low:0,phone:{look:[1218.5,-866.3]}},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-tg7m16ee.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-tdtr9jn3.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997],phone:{extent:140,low:0.32}},campus:"thu",replaces:["way/83805067","way/1337329588"],load:()=>import("./xuetang-540w3pze.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-bc6pbftk.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-xqfha6jf.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-v91zzg13.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90,phone:{extent:60,low:0.2}},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-hdmjsbyg.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-0tr75qeg.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-chh4h4d8.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-f9850rza.js")},{id:"thu-old-library",view:{azimuth:-35,tilt:14,extent:60,low:0.3,front:[1280,-1274],phone:{tilt:20,extent:80,low:0.25}},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-6z3j7nb9.js")},{id:"thu-new-xuetang",view:{azimuth:-90,tilt:14,extent:64,low:0.35,front:[1613.5,-926],wall:17,roof:0.3,near:45,phone:{azimuth:-65,tilt:26,extent:160,low:0.12,roof:0}},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-h1krzmv8.js")},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-x4ydn30k.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-yr35ykfs.js")},{id:"thu-zijing",view:{azimuth:20,phone:{azimuth:15,tilt:28,extent:140,low:0.35,look:[1515.6,-1935.8]}},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-btjkf6xp.js")},{id:"thu-guanchou",view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:0.25,phone:{azimuth:45,extent:58,low:0.2}},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-mdqp21gn.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-e221nnrj.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-17ezxexh.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-rmmnvb3d.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-nd9cjrdq.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-zfsw53dp.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-nwwad7n7.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-hh7vmzff.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-wp2ygjdd.js")},{id:"thu-qingfenyuan",view:{azimuth:-90,tilt:25,extent:36,low:0.08,front:[1518.6,-1410],wall:15.4,roof:0.25,phone:{extent:85,low:0.25,roof:0}},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-r6e85m4y.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-kh9yjwjt.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-kh9yjwjt.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-kh9yjwjt.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:-40,tilt:22,extent:75,low:0.3,front:[1650.8,-1015.4],phone:{tilt:26,extent:120,low:0.35}},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-9hebftbs.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-zva0peht.js")},{id:"thu-zijing-field",view:{azimuth:15,tilt:28,extent:150,look:[1640,-1880],phone:{tilt:26,extent:150,low:0.3,look:[1640,-1940]}},campus:"thu",replaces:[],place:"way/32954864",at:[1651.4,-1851.1],radius:60},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-495m9s22.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-4s4yx262.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-68t230nr.js")},{id:"thu-lingling-pavilion",view:{azimuth:0},campus:"thu",replaces:["way/1070554929"],load:()=>import("./lingling-pavilion-r3javsb5.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-ptweedbd.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-ptweedbd.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-cqma8dta.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-2gasf9kj.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-jm6yshgq.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-9j463ca6.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-cmn7jnmb.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:0.36,phone:{extent:60,low:0.3}},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-mmqtfy1b.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-xe4pvjkr.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-5n12dkwm.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-q1m25q42.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-73djea4c.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-fepdq399.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-mbacz5dr.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-h07dv7aw.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-d6qd5cmf.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-rcndt88z.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-0wsa9pb9.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-tn12kz63.js")}],U0=[8000,20000,40000],$7=[[453.4,134.8,7]];function D0($){let J=t8.find((Y)=>Y.view&&(Y.replaces.includes($)||Y.place===$||Y.clip?.model===$));return J?{tilt:25,...J.view}:null}function e5($={}){let J={...T1,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new a1.Vector3(...Z7($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},landmarkFade:$.fade||{value:new a1.Vector2(0,1)},flood:{value:new a1.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)},groundLevel:{value:$.ground??-1e4},planSide:{value:$.planSide??0},fineTo:{value:new a1.Vector4(...$.fine?.to||[1,1,1],$.fine?.width||0.1)}},Y={};if($.fine)Y.FINE=1;if($.flat)Y.FLAT=1;if($.batch)Y.BATCH=1;if($.vine)Y.VINE=1;if($.lawn)Y.LAWN=1;if($.roofTiles)Y.ROOF_TILES=1;return new a1.ShaderMaterial({uniforms:J,vertexColors:!0,side:$.side??a1.FrontSide,defines:Y,vertexShader:`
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
      }`})}var G0=new WeakMap;function J7($){if(G0.has($))return G0.get($);let J=$.image,Y=Math.max(8,Math.min(256,J?.width||0,J?.height||0)),U=()=>[1,1,1,1];try{let D=document.createElement("canvas");D.width=D.height=Y;let X=D.getContext("2d",{willReadFrequently:!0});X.drawImage(J,0,0,Y,Y);let B=X.getImageData(0,0,Y,Y).data,K=new Float64Array((Y+1)*(Y+1)*4);for(let O=0;O<Y;O++)for(let Z=0;Z<Y;Z++)for(let N=0;N<4;N++){let H=((O+1)*(Y+1)+Z+1)*4+N;K[H]=B[(O*Y+Z)*4+N]/255+K[H-4]+K[H-(Y+1)*4]-K[H-(Y+1)*4-4]}let V=(O,Z,N,H,G)=>{let S=(N-O)*(H-Z);for(let F=0;F<4;F++)G[F]+=K[(H*(Y+1)+N)*4+F]-K[(Z*(Y+1)+N)*4+F]-K[(H*(Y+1)+O)*4+F]+K[(Z*(Y+1)+O)*4+F];return S},M=(O,Z)=>{if(Z-O>=1)return[[0,Y]];let N=O-Math.floor(O),H=N+(Z-O),G=Math.floor(N*Y),S=Math.max(G+1,Math.ceil(H*Y));return S<=Y?[[G,S]]:[[G,Y],[0,S-Y]]};U=(O,Z,N,H)=>{let G=[0,0,0,0],S=0;if($.flipY){let F=1-H;H=1-Z,Z=F}for(let[F,j]of M(O,N))for(let[P,E]of M(Z,H))S+=V(F,P,j,E,G);return G.map((F)=>F/Math.max(1,S))}}catch{}return G0.set($,U),U}function P6($,J){let Y=[],U=[],D=[],X=[];$.updateMatrixWorld(!0);let B=new a1.Vector3;return $.traverse((K)=>{if(!K.isMesh)return;let V=K.geometry.index?K.geometry.toNonIndexed():K.geometry,M=K.material.uniforms||{},O=V.attributes.position,Z=V.attributes.color,N=V.attributes.uv,H=M.hasMap?.value>0.5?M.map.value:null,G=H?J7(H):null,S=M.tintColor?.value||{x:1,y:1,z:1},F=M.glow?.value||0,j=M.flood?.value;for(let P=0;P+2<O.count;P+=3){let E=[1,1,1,1];if(G&&N){let q=[N.getX(P),N.getX(P+1),N.getX(P+2)],R=[N.getY(P),N.getY(P+1),N.getY(P+2)];E=G(Math.min(...q),Math.min(...R),Math.max(...q)+0.0001,Math.max(...R)+0.0001)}for(let q=P;q<P+3;q++){B.fromBufferAttribute(O,q).applyMatrix4(K.matrixWorld),Y.push(B.x,B.y,B.z);let R=Z?Z.getX(q):1,z=Z?Z.getY(q):1,I=Z?Z.getZ(q):1;U.push(R*S.x*E[0],z*S.y*E[1],I*S.z*E[2]);let p=j?.x>0?j.x*Math.exp(-Math.max(0,B.y-j.y)/j.z)*(0.3*R*S.x*E[0]+0.59*z*S.y*E[1]+0.11*I*S.z*E[2])*1.1:0;D.push(F*(1-E[3])+p),X.push(J)}}}),{pos:Y,col:U,glow:D,slots:X}}function Z7($){let J=typeof $==="string"?parseInt($.slice(1),16):$;return[(J>>16&255)/255,(J>>8&255)/255,(J&255)/255]}function L6($,J){let Y=[],U=0;for(let Z of $){let N=Z.geometry;if(N.index)N=N.toNonIndexed();if(Z.matrix)N=N.clone().applyMatrix4(Z.matrix);if(!N.attributes.normal)N.computeVertexNormals();let H=N.attributes.position.array,G=N.attributes.normal.array,S=N.attributes.uv?.array,F=H.length/3;if(Z.uv){let[j,P,E,q]=Z.uv,R=new Float32Array(F*2);for(let z=0;z<F;z++){let I=S?Math.min(1,Math.max(0,S[2*z])):0.5,p=S?Math.min(1,Math.max(0,S[2*z+1])):0.5;R[2*z]=j+I*E,R[2*z+1]=P+(1-p)*q}S=R}Y.push({part:Z,p:H,n:G,uv:S,count:F}),U+=F}let D=new Float32Array(U*3),X=new Float32Array(U*3),B=new Float32Array(U*3),K=new Float32Array(U*2),V=0;for(let{part:Z,p:N,n:H,uv:G,count:S}of Y){if(D.set(N,V*3),X.set(H.length===N.length?H:H.subarray(0,N.length),V*3),Z.colors)B.set(Z.colors.length>S*3?Z.colors.slice(0,S*3):Z.colors,V*3);else{let[F,j,P]=Z7(Z.color??16777215);for(let E=V*3,q=(V+S)*3;E<q;E+=3)B[E]=F,B[E+1]=j,B[E+2]=P}if(G)K.set(G.length>S*2?G.subarray(0,S*2):G,V*2);V+=S}let M=new a1.BufferGeometry;M.setAttribute("position",new a1.BufferAttribute(D,3)),M.setAttribute("normal",new a1.BufferAttribute(X,3)),M.setAttribute("color",new a1.BufferAttribute(B,3)),M.setAttribute("uv",new a1.BufferAttribute(K,2)),M.computeBoundingSphere(),M.computeBoundingBox();let O=new a1.Mesh(M,J);return O.layers.enable(2),O}function C6($){let J=0;return $.traverse((Y)=>{if(Y.isMesh){let U=Y.geometry;J+=(U.index?U.index.count:U.attributes.position.count)/3}}),J}function c8($){$.traverse((J)=>{if(J.geometry)J.geometry.dispose();let Y=Array.isArray(J.material)?J.material:J.material?[J.material]:[];for(let U of Y){for(let D of Object.keys(U.uniforms||{}))if(D==="map"&&U.uniforms.map.value)U.uniforms.map.value.dispose();U.dispose()}})}function X7($,J,Y,U,D=()=>{}){let X=0,B=120,K=()=>{if(!X)X=setTimeout(()=>{X=0,D()},B)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},motion(){},pick(){},top(){return null},dispose(){}};let V=new a1.Group;V.name="landmarks",$.add(V);let M=new a1.Frustum,O=new a1.Matrix4,Z=[];for(let W of t8){if(!W.load)continue;let A=J.find((a)=>a.campus===W.campus);if(!A)continue;let u=W.replaces.map((a)=>A.models.find((o1)=>o1.id===a)).filter(Boolean);if(W.replaces.length&&!u.length)continue;let W1=W.clip&&A.models.find((a)=>a.id===W.clip.model);if(W.clip&&!W1)continue;if(W1&&!u.length)u.push(W1);let B1=new a1.Box3;if(u.length&&!W.at)for(let a of u)B1.expandByPoint(new a1.Vector3(...a.bounds.slice(0,3))),B1.expandByPoint(new a1.Vector3(...a.bounds.slice(3)));else{let[a,o1]=W.at,z1=Y(a,o1),O1=W.radius;B1.set(new a1.Vector3(a-O1,z1-1,o1-O1),new a1.Vector3(a+O1,z1+O1*1.5,o1+O1))}let e=u[0],D1=e?{origin:e.origin,bounds:e.bounds,ground:e.bounds[1],center:{x:(e.bounds[0]+e.bounds[3])/2,z:(e.bounds[2]+e.bounds[5])/2},size:{x:e.bounds[3]-e.bounds[0],y:e.bounds[4]-e.bounds[1],z:e.bounds[5]-e.bounds[2]}}:{origin:[W.at[0],Y(...W.at),W.at[1]],bounds:B1.min.toArray().concat(B1.max.toArray()),ground:Y(...W.at),center:{x:W.at[0],z:W.at[1]},size:{x:W.radius*2,y:W.radius*1.5,z:W.radius*2}};Z.push({spec:W,region:A,anchor:D1,box:B1,size:B1.getSize(new a1.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:Z.length,baked:null})}let N=Math.max(1,Z.length),H=new Uint8Array(N).fill(255),G=new a1.DataTexture(H,N,1,a1.RedFormat,a1.UnsignedByteType);G.needsUpdate=!0;let S=e5({batch:!0,flat:!0,side:a1.DoubleSide,snow:0.8,wet:0.4,hidden:G,hiddenCount:N}),F=new Map,j=!1;function P(W,A){return E(W,A?1:0)}function E(W,A){return R(W,A>=1?255:Math.round(Math.max(0,A)*127))}function q(W,A){return R(W,A<=0?255:A>=1?0:128+Math.round(A*126))}function R(W,A){if(H[W.slot]===A)return!1;return H[W.slot]=A,G.needsUpdate=!0,!0}function z(){for(let W of Z)if(W.target==="far"&&W.shown!=="far"&&(W.shown!==null||!W.hidden)&&c(W))v(W,"far")}let I=260,p=new Set,g=0,c=(W)=>{let A=F.get(W.spec.campus);return Boolean(W.baked&&A?.mesh&&!A.dirty&&A.mesh.parent)};function Z1(W){let A=p.delete(W);W.fade=null;let u=W.built.get("prev");if(u&&W.shown!=="prev")W.built.delete("prev"),V.remove(u),c8(u),A=!0;for(let[W1,B1]of W.built){let e=W1===W.shown,D1=B1.userData.fade?.value;if(B1.visible!==e||D1&&(D1.x!==0||D1.y!==1))A=!0;B1.visible=e,D1?.set(0,1)}return P(W,W.shown!=="far")||A}function h(W){g=0;for(let A of p){let u=A.fade;u.elapsed=(u.elapsed||0)+(u.last===void 0?0:Math.min(50,Math.max(0,W-u.last))),u.last=W;let W1=Math.min(1,u.elapsed/u.duration);if(W1>=1){if(Z1(A),A.clipAfter)A.clipAfter=!1,J2(A);if(u.voxels||u.from!=="far"&&u.from!==null)K();continue}if(u.voxels){let e=u.voxels!=="near";for(let[D1,a]of A.built)if(a.visible=D1===u.to,D1===u.to)a.userData.fade?.value.set(...e?[0,W1]:[1-W1,1]);if(u.to!=="far")P(A,!0);else if(e)q(A,W1);else E(A,1-W1);continue}let B1=u.to==="far"?1-W1:W1;for(let[e,D1]of A.built){let a=e===u.to?!0:e===u.from?!1:null;if(D1.visible=a!==null,a!==null)D1.userData.fade?.value.set(...a===(u.to!=="far")?[0,B1]:[B1,1])}if(u.to==="far"||u.from==="far")E(A,B1);else P(A,!0)}if(U(),p.size)g=requestAnimationFrame(h)}function v(W,A){if(W.fade?.to===A)return;if(W.ahead===A)W.ahead=void 0,l1.delete(W);let u=W.fade?W.fade.to:W.shown;if(u===null&&W.hidden&&H[W.slot]===0&&c(W))u="far";let W1=W.fade?Z1(W):!1,B1=A==="far"?c(W):W.built.has(A),e=u!==null&&(u==="far"?c(W):W.built.has(u));if(A==="far"&&!B1&&e){if(W1)U();return}if(A==="far"&&!B1&&u===null&&!W.hidden){if(W1)U();return}if(u===null&&B1&&o(W,A))return;if(W.shown=A,u===A||!B1||!e){if(Z1(W)||W1)U();return}if(W.fade={from:u,to:A,start:performance.now(),duration:I},p.add(W),!g)g=requestAnimationFrame(h);if(A!=="far")K()}function o(W,A){if(W.hidden&&(W.spec.replaces.length||W.spec.clip))return!1;let u=W.region.architecture,W1=new Set(W.spec.replaces.map((D1)=>u.level(D1))),B1=!W.spec.replaces.length||W.spec.clip?"none":W1.size===1?[...W1][0]:null;if(!B1){if(W.voxelTries=(W.voxelTries||0)+1,W.voxelTries>4)return!1;for(let D1 of W.spec.replaces)if(u.level(D1)==="near")u.yieldTo(D1);return clearTimeout(W.voxelTimer),W.voxelTimer=setTimeout(()=>{if(W.shown===null&&W.target===A&&!W.fade)v(W,A)},I+80),!0}W.voxelTries=0;let e=I;if(W.spec.clip)W.clipAfter=!0;else{for(let D1 of W.spec.replaces)u.replace(D1,!0,e);W.hidden=!0}if(W.shown=A,W.fade={from:null,to:A,start:performance.now(),duration:e,voxels:B1},p.add(W),!g)g=requestAnimationFrame(h);return K(),!0}function _(){j=!1;for(let[W,A]of F){if(!A.dirty)continue;A.dirty=!1;let u=Z.filter((G1)=>G1.spec.campus===W&&G1.baked),W1=u.reduce((G1,B2)=>G1+B2.baked.slots.length,0),B1=new Float32Array(W1*3),e=new Float32Array(W1*3),D1=new Float32Array(W1),a=new Float32Array(W1),o1=0;for(let G1 of u)B1.set(G1.baked.pos,o1*3),e.set(G1.baked.col,o1*3),D1.set(G1.baked.glow,o1),a.set(G1.baked.slots,o1),o1+=G1.baked.slots.length;let z1=new a1.BufferGeometry;z1.setAttribute("position",new a1.BufferAttribute(B1,3)),z1.setAttribute("color",new a1.BufferAttribute(e,3)),z1.setAttribute("glowAmount",new a1.BufferAttribute(D1,1)),z1.setAttribute("slot",new a1.BufferAttribute(a,1)),z1.setAttribute("normal",new a1.BufferAttribute(new Float32Array(W1*3),3)),z1.setAttribute("uv",new a1.BufferAttribute(new Float32Array(W1*2),2));let O1=new a1.Box3;for(let G1 of u)O1.union(G1.baked.box);if(z1.boundingBox=O1,z1.boundingSphere=O1.isEmpty()?new a1.Sphere:O1.getBoundingSphere(new a1.Sphere),A.mesh)A.mesh.geometry.dispose(),A.mesh.geometry=z1;else{A.mesh=new a1.Mesh(z1,S),A.mesh.renderOrder=x8,A.mesh.layers.enable(2),A.mesh.userData.batch=W,A.mesh.frustumCulled=!0;let G1=A.mesh;i8(G1,()=>{V.add(G1),z(),K(),U()})}}z(),K(),U()}function d(W,A){let u=P6(A,W.slot);return u.box=s5(u.pos),u.textureSize=p2().textureSize,c8(A),u}function t(W,A){W.baked=A?d(W,A):W.prebaked,W.prebaked=null;let u=F.get(W.spec.campus)||{mesh:null,dirty:!1};if(F.set(W.spec.campus,u),u.dirty=!0,!j)j=!0,setTimeout(_,120)}function f(W,A,u=!1){let B1=p2().textureSize,e=[];return e.fade={value:new a1.Vector2(0,1)},{THREE:a1,detail:A,budget:U0[A],anchor:W.anchor,ground:Y,textureSize:B1,paints:e,material:(D1)=>e5({fade:e.fade,ground:W.anchor.ground,planSide:Math.min(W.anchor.size.x,W.anchor.size.z),...W.spec.floodlit?{flood:{strength:W.spec.floodlit,base:W.anchor.ground,reach:W.spec.floodReach}}:{},...D1}),merge:L6,dispose:c8,canvas(D1,a,o1){let z1=Math.min(1,B1/Math.max(D1,a)),O1=document.createElement("canvas");O1.width=Math.max(1,Math.round(D1*z1)),O1.height=Math.max(1,Math.round(a*z1));let G1=O1.getContext("2d",u?{willReadFrequently:!0}:void 0);G1.scale(z1,z1);for(let L of[o1].flat())e.push({c:G1,draw:L,args:[D1,a]});let B2=new a1.CanvasTexture(O1);return e.textures=[...e.textures||[],B2],B2.flipY=!1,B2.anisotropy=4,B2.wrapS=B2.wrapT=a1.RepeatWrapping,B2}}}let n=null;function l(W,A,u=!1){let W1=u?"far":A,B1=p2().textureSize,e=W.prebuilt.get(W1);if(e){if(W.prebuilt.delete(W1),e.textureSize===B1)return e.object;c8(e.object)}if(n)return null;try{let D1=f(W,A,u),a=W.module.build(D1);if(W.module.footing!==!1)t5(a,Y,W.anchor.ground);a.userData.fade=D1.paints.fade;let o1=C6(a);if(o1>U0[A])console.warn("Landmark",W.spec.id,"detail",A,"uses",o1,"triangles (budget",U0[A]+")");let z1=[...D1.paints];if(u)for(let O1 of D1.paints.textures||[])z1.push(()=>J7(O1));if(!z1.length)return a;return n={entry:W,key:W1,object:a,steps:z1,textures:D1.paints.textures||[],textureSize:B1,bake:u},null}catch(D1){return console.error("Landmark",W.spec.id,D1),W.failed=Date.now()+60000,null}}function X1(W=8){let A=n,u=performance.now(),W1=u+W;try{do{if(A.ops){if(A.at=a5(A.ops.c,A.ops.list,A.at,W1),A.at<A.ops.list.length)break;A.ops=null;continue}if(performance.now()>Math.max(u+3,W1-5))break;let B1=A.steps.shift();if(typeof B1==="function"){B1();continue}let e=r5(B1.c,B1.draw,B1.args);if(e)A.ops={c:B1.c,list:e},A.at=0;else B1.draw(B1.c,...B1.args)}while((A.steps.length||A.ops)&&performance.now()<W1)}catch(B1){return console.error("Landmark",A.entry.spec.id,B1),A.entry.failed=Date.now()+60000,n=null,c8(A.object),!0}if(A.steps.length||A.ops)return!1;for(let B1 of A.textures)B1.needsUpdate=!0;return n=null,A.entry.prebuilt.set(A.key,{object:A.object,textureSize:A.textureSize}),!0}let F1=(W)=>W.prebaked?.textureSize===p2().textureSize,S1=(W,A,u)=>{let W1=p2().textureSize;if(u)return W.baked?.textureSize===W1;return(W.pending.get(A)||W.built.get(A))?.userData.textureSize===W1};function x1(W,A,u){let W1=u?"far":A;if(W.target=W1,W.shown===W1&&S1(W,A,u))return;if(u){if(!S1(W,0,!0))if(F1(W))t(W,null);else{let B1=l(W,0,!0);if(!B1)return;t(W,B1)}v(W,"far")}else if(!S1(W,A,!1)){let B1=l(W,A);if(!B1)return;if($2(W,A,B1),W.shown===null&&!W.baked)return;if(W.shown===null)v(W,"far")}else if(W.built.has(A))v(W,A);J2(W)}function $2(W,A,u,W1=!1){u.userData.textureSize=p2().textureSize,u.name=W.spec.id,u.traverse((B1)=>{if(B1.isMesh){if(!B1.userData.noShadow)B1.layers.enable(2);if(B1.userData.landmark=W,!B1.material.transparent)B1.renderOrder=x8}}),W.pending.set(A,u),i8(u,()=>{if(W.pending.get(A)!==u){c8(u);return}W.pending.delete(A);let B1=W.built.get(A);if(B1&&W.target!==A&&(W.shown===A||W.fade?.from===A||W.fade?.to===A)){c8(u);return}if(B1){if(W.fade)Z1(W);if(W.shown===A&&W.target===A){let e=W.built.get("prev");if(e)V.remove(e),c8(e);W.built.set("prev",B1),W.shown="prev"}else V.remove(B1),c8(B1)}if(W.built.set(A,u),u.visible=!1,V.add(u),W1&&W.target!==A){W.ahead=A,l1.add(W);return}if(W.target===A){if(B1&&W.shown===A)W.shown=null;v(W,A),J2(W)}K(),U()})}function J2(W){if(W.hidden||W.shown===null||W.clipAfter)return;W.hidden=!0;for(let A of W.spec.replaces)W.region.architecture.replace(A,!0);if(W.spec.clip){let A=W.anchor.ground;W.clipBoxes??=W.spec.clip.boxes.map(([u,W1,B1,e,D1,a])=>[u,W1+A,B1,e,D1+A,a]),W.region.architecture.clip(W.spec.clip.model,W.clipBoxes,!0)}K()}let E2=new Map,y1=0,I1=!1,y=0,g1=250,f1=new a1.Matrix4,b1=0,Q2=()=>I1&&performance.now()-y<g1,K2=globalThis.requestIdleCallback?(W)=>requestIdleCallback(W,{timeout:250}):(W)=>setTimeout(W,30);function V1(W){if(y1=0,n){let u=!Q2()&&W?.timeRemaining?Math.min(40,Math.max(8,W.timeRemaining())):8;if(X1(u)){if(X2)H2(...X2)}if(!y1&&(n||E2.size||!i1))y1=K2(V1);return}let A=null;for(let[u,W1]of E2)if(!A||W1.priority>A[1].priority)A=[u,W1];if(!A){if(Q2()){y1=setTimeout(V1,Math.max(40,g1-(performance.now()-y)));return}if(K1())y1=K2(V1);return}if(Q2()&&!A[0].prebuilt.has(A[1].far?"far":A[1].detail)&&!S1(A[0],A[1].detail,A[1].far)&&!(A[1].far&&F1(A[0]))){y1=setTimeout(V1,Math.max(40,g1-(performance.now()-y)));return}if(E2.delete(A[0]),x1(A[0],A[1].detail,A[1].far),E2.size||n||!i1)y1=K2(V1)}let l1=new Set,i1=!1,Z2=!1,M2=new a1.Ray,$1=new a1.Vector3;function K1(){if(i1||!X2||n)return!1;let W=p2(),A=W.textureSize,u=W.landmarkAhead??0,W1=Math.min(W.landmarkDetail,1),B1=X2[0];M2.origin.setFromMatrixPosition(B1.matrixWorld),B1.getWorldDirection(M2.direction);let e=Z.filter((G1)=>!(Date.now()<G1.failed)&&!G1.loading).map((G1)=>[Math.sqrt(M2.distanceSqToPoint(G1.box.getCenter($1))),G1]),D1=e.sort((G1,B2)=>G1[0]-B2[0]).map((G1)=>G1[1]),a=e.map(([G1,B2])=>[G1/Math.max(B2.size,1),B2]).sort((G1,B2)=>G1[0]-B2[0]).slice(0,u).map((G1)=>G1[1]);if(l1.size>u){let G1=null,B2=-1;for(let L of l1){let w=L.ahead;if(a.includes(L)||L.target===w||L.shown===w||L.fade?.to===w||L.fade?.from===w)continue;let m=M2.distanceSqToPoint(L.box.getCenter($1));if(m>B2)B2=m,G1=L}if(G1){let L=G1.built.get(G1.ahead);if(L)V.remove(L),c8(L),G1.built.delete(G1.ahead);G1.ahead=void 0,l1.delete(G1)}}let o1=D1.find((G1)=>G1.baked?.textureSize!==A&&G1.prebaked?.textureSize!==A),z1=a.find((G1)=>!G1.built.has(W1)&&!G1.pending.has(W1));Z2=!Z2;let O1=z1&&(Z2||!o1)?z1:o1;if(O1){if(!O1.module)return O1.loading=!0,O1.spec.load().then((G1)=>{if(O1.module=G1.default,O1.loading=!1,!y1)y1=K2(V1)}).catch((G1)=>{O1.loading=!1,O1.failed=Date.now()+30000,console.warn("Landmark module",O1.spec.id,G1)}),!0;if(O1===o1){let G1=l(O1,0,!0);if(G1)O1.prebaked=d(O1,G1)}else{let G1=l(O1,W1);if(G1)$2(O1,W1,G1,!0)}return!0}return i1=!0,!1}function P1(W,A,u,W1){if(S1(W,A,u)||u&&F1(W)){E2.delete(W),x1(W,A,u);return}if(W.shown===null&&W.hidden&&!W.fade){let B1=[...W.built.keys()].filter((D1)=>D1!=="prev").sort((D1,a)=>Math.abs(D1-A)-Math.abs(a-A)),e=u&&c(W)?"far":B1.length?B1[0]:c(W)?"far":null;if(e!==null)W.target=e,v(W,e)}if(E2.set(W,{detail:A,far:u,priority:W1}),!y1)y1=K2(V1)}function u1(W){if(W.shown===null)return;W.target=null;let A=p.delete(W);W.fade=null;for(let u of W.built.values())A||=u.visible,u.visible=!1,u.userData.fade?.value.set(0,1);if(W.baked)A=P(W,!1)||A;if(W.shown=null,A)U()}let X2=null;function H2(W,A,u){if(X2=[W,A,u],!f1.equals(W.matrixWorld)||W.zoom!==b1)f1.copy(W.matrixWorld),b1=W.zoom,y=performance.now(),i1=!1;O.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),M.setFromProjectionMatrix(O);let W1=p2();for(let B1 of Z){if(!M.intersectsBox(B1.box)){E2.delete(B1),u1(B1);continue}let e=B1.size*A.clientHeight/u,D1=B1.target??B1.shown,a=D1!==null&&D1!=="far",o1=e<=(a?138.5:140),z1=Math.min(W1.landmarkDetail,e>(D1===2?515:520)?2:e>(a?138.5:140)?1:0);if(B1.module){P1(B1,z1,o1,e);continue}if(B1.loading||Date.now()<B1.failed)continue;B1.loading=!0,B1.spec.load().then((O1)=>{if(B1.module=O1.default,B1.loading=!1,X2)H2(...X2)}).catch((O1)=>{B1.loading=!1,B1.failed=Date.now()+30000,console.warn("Landmark module",B1.spec.id,O1)})}if(!y1&&!i1)y1=K2(V1)}N8(()=>{let W=p2();i1=!1;for(let A of Z){for(let[u,W1]of A.built)if(u>W.landmarkDetail){if(V.remove(W1),c8(W1),A.built.delete(u),A.shown===u)A.shown=null}for(let u of A.pending.keys())if(u>W.landmarkDetail)A.pending.delete(u)}if(X2)H2(...X2)});let e1=new WeakMap;return{update:H2,motion(W){if(I1=W,!W&&!y1&&(E2.size||n||!i1))y1=K2(V1)},bakes(){let W=0,A=new Set,u=[];for(let W1 of l1){let B1=W;W1.built.get(W1.ahead)?.traverse((e)=>{if(!e.isMesh)return;if(!A.has(e.geometry)){A.add(e.geometry);for(let a of Object.values(e.geometry.attributes))W+=a.array.byteLength;W+=e.geometry.index?.array.byteLength||0}let D1=e.material.uniforms?.map?.value;if(D1?.image&&!A.has(D1))A.add(D1),W+=D1.image.width*D1.image.height*4}),u.push(W1.spec.id+":"+((W-B1)/1e6).toFixed(1))}return{done:i1,ahead:l1.size,aheadMB:+(W/1e6).toFixed(1),list:u.join(" "),prebaked:Z.filter((W1)=>W1.prebaked).length,baked:Z.filter((W1)=>W1.baked).length,total:Z.length,queued:E2.size,painting:Boolean(n)}},state(){let W=X2;if(!W)return[];return Z.filter((A)=>M.intersectsBox(A.box)).map((A)=>({id:A.spec.id,shown:A.shown,pixels:Math.round(A.size*W[1].clientHeight/W[2]),queued:E2.has(A),built:[...A.built.keys()],painting:n?.entry===A,hidden:A.hidden,batch:H[A.slot],fade:A.fade&&[A.fade.from,A.fade.to,A.fade.voxels||""].join(">"),levels:A.spec.replaces.map((u)=>A.region.architecture.level?.(u)).join(","),target:A.target,prebaked:Boolean(A.prebaked)}))},top(W){let A=Z.find((W1)=>W1.spec.place===W||W1.spec.replaces.includes(W)||W1.spec.clip?.model===W),u=A&&[...A.built.values()].find((W1)=>W1.visible);if(!u)return null;if(!e1.has(u))e1.set(u,new a1.Box3().setFromObject(u).max.y);return e1.get(u)},pick(W){let A=W.intersectObjects(V.children.filter((u)=>u.visible),!0);for(let u of A){let W1=u.object.userData.landmark;if(u.object.userData.batch){if(W1=Z[u.object.geometry.attributes.slot.getX(u.face.a)],!W1||H[W1.slot])continue}if(!W1)continue;let B1=W1.spec.place||W1.spec.replaces[0]||W1.spec.clip?.model;if(B1)return{id:B1,distance:u.distance}}},group:V}}import*as N2 from"three";var Y7=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1208.2,-705.8],[1209.8,-488.2],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];var I0=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],A3=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],Q7=800,h3=x8+0.25,K7=globalThis.requestIdleCallback?($)=>requestIdleCallback($,{timeout:200}):($)=>setTimeout($,16),k8={...T1,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1},treeShadowSpan:{value:320},treeForce:{value:-1}},p3=1.3,H7=Math.log(1.15),_0=`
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
}`;async function R6($){let J=await u2("art/3d/"+$,{read:"blob"});return new Response(J.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function q6($,J,Y){let U=J.templates[Y],X=U.vertexCount,B=U.vertexOffset*16,K=new DataView($),V=new Float32Array(X*3),M=new Int8Array(X*3),O=new Uint16Array(X*2),Z=new Uint8Array(X),N=new Uint8Array(X),H=new Uint8Array(X);for(let S=0;S<X;S++){let F=B+S*16;for(let j=0;j<3;j++)V[3*S+j]=K.getInt16(F+2*j,!0)/64,M[3*S+j]=K.getInt8(F+6+j);Z[S]=K.getUint8(F+9),O[2*S]=K.getUint16(F+10,!0),O[2*S+1]=K.getUint16(F+12,!0),N[S]=K.getUint8(F+14),H[S]=K.getUint8(F+15)}let G=new N2.BufferGeometry;return G.setAttribute("position",new N2.BufferAttribute(V,3)),G.setAttribute("normal",new N2.BufferAttribute(M,3,!0)),G.setAttribute("uv",new N2.BufferAttribute(O,2,!0)),G.setAttribute("kind",new N2.BufferAttribute(Z,1)),G.setAttribute("drop",new N2.BufferAttribute(N,1)),G.setAttribute("ao",new N2.BufferAttribute(H,1)),G.setIndex(new N2.BufferAttribute(new Uint16Array($,J.vertexBytes+U.indexOffset*2,U.indexCount),1)),G}function S6($){let J=$.attributes.kind.array,Y=$.attributes.position.array,U=$.index.array,D=[],X=[];for(let H=0;H<J.length;H++)if(J[H]===2)X.push(H);for(let H=0;H<U.length;H+=3)if(J[U[H]]===4)D.push(U[H],U[H+1],U[H+2]);if(X.length<8)return null;let B=0,K=0,V=X[0],M=X[0];for(let H of X){if(B+=Y[H*3],K+=Y[H*3+2],Y[H*3+1]>Y[V*3+1])V=H;if(Y[H*3+1]<Y[M*3+1])M=H}B/=X.length,K/=X.length;let O=[,,,,,,].fill(-1),Z=[,,,,,,].fill(-1);for(let H of X){if(H===V||H===M)continue;let G=Y[H*3]-B,S=Y[H*3+2]-K,F=G*G+S*S,j=Math.floor((Math.atan2(S,G)/Math.PI+1)*3)%6;if(F>Z[j])Z[j]=F,O[j]=H}let N=O.filter((H)=>H>=0);if(N.length<3)return null;for(let H=0;H<N.length;H++){let G=N[H],S=N[(H+1)%N.length];D.push(V,G,S,M,S,G)}return D}function j6($,J,Y){let X=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],B=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],K=[150,170,230,230,170,150],V=[0.5,0.75,0.5,0.6666666666666666],M=[],O=[],Z=[],N=[],H=[],G=[],S=[],F=[];for(let E of $){let q=0,R=Math.abs(Math.sin(E[0][0]*12.9898+E[0][1]*78.233)*43758.5453)%1;for(let z=0;z<E.length;z++){let[I,p]=E[z],[g,c]=E[Math.max(0,z-1)],[Z1,h]=E[Math.min(E.length-1,z+1)],v=Z1-g,o=h-c,_=Math.hypot(v,o)||1;if(v/=_,o/=_,z)q+=Math.hypot(I-g,p-c);let d=o,t=-v,f=J(I,p),n=V[0]+(V[1]-V[0])*Math.abs(q/4%2-1),l=M.length/3;if(X.forEach(([X1,F1],S1)=>{M.push(I+d*X1,f+F1,p+t*X1),O.push(Math.round(d*B[S1][0]*127),Math.round(B[S1][1]*127),Math.round(t*B[S1][0]*127)),Z.push(Math.round(n*65535),Math.round((V[2]+(V[3]-V[2])*S1/5)*65535)),N.push(2),H.push(0),G.push(K[S1]),S.push(6,R,1)}),z)for(let X1=0;X1<5;X1++){let F1=l-6+X1,S1=l+X1;F.push(F1,S1,F1+1,F1+1,S1,S1+1)}}}let j=new N2.BufferGeometry;j.setAttribute("position",new N2.BufferAttribute(new Float32Array(M),3)),j.setAttribute("normal",new N2.BufferAttribute(new Int8Array(O),3,!0)),j.setAttribute("uv",new N2.BufferAttribute(new Uint16Array(Z),2,!0)),j.setAttribute("kind",new N2.BufferAttribute(new Uint8Array(N),1)),j.setAttribute("drop",new N2.BufferAttribute(new Uint8Array(H),1)),j.setAttribute("ao",new N2.BufferAttribute(new Uint8Array(G),1)),j.setAttribute("treeInfo",new N2.BufferAttribute(new Float32Array(S),3)),j.setIndex(new N2.BufferAttribute(new Uint32Array(F),1)),j.computeBoundingSphere();let P=new N2.Mesh(j,Y);return P.renderOrder=h3,P.layers.enable(3),P}function E0($,J,Y,U,D,X,B=new Set,K=[]){let V=new N2.Group;$.add(V);let M=new Set(Y7.map(([$1,K1])=>$1+","+K1)),O=($1)=>$7.some(([K1,P1,u1])=>($1[1]-K1)**2+($1[2]-P1)**2<u1*u1),Z=[],N=[];J.forEach(($1,K1)=>{if(!M.has($1[1]+","+$1[2])&&!O($1)&&!B.has($1))Z.push($1),N.push(Number(D[K1])||0)});let H=new Uint8Array(Z.length),G=new Uint8Array(Z.length),S=new N2.ShaderMaterial({uniforms:k8,vertexShader:_0,fragmentShader:O0,side:N2.DoubleSide,defines:{INSTANCED:1,TREE_EQUAL:1},depthFunc:N2.EqualDepth,depthWrite:!1}),F=new N2.ShaderMaterial({uniforms:k8,vertexShader:_0,fragmentShader:O0,side:N2.DoubleSide,defines:{INSTANCED:1,TREE_PREPASS:1},colorWrite:!1}),j=new N2.ShaderMaterial({uniforms:k8,vertexShader:_0,fragmentShader:O0,side:N2.DoubleSide}),P=new N2.Object3D,E=new Map,q=new Map,R=!1,z,I=A3[p2().treeDetail]||A3[2],p=[],g=!1,c=null,Z1=0,h=null,v=!1,o=()=>!p2().treeDetail;k8.treeClumps.value=o()?0:1;let _=new Set,d=0,t=0,f=0,n=0,l=new Map,X1=new Float32Array(Z.length),F1=($1)=>Math.abs(Math.round($1[1]*7+$1[2]*13))%2,S1=($1)=>Math.abs(Math.sin($1[1]*12.9898+$1[2]*78.233)*43758.5453)%1,x1=($1)=>{let[,K1,P1,u1]=$1;return P.position.set(K1,U(K1,P1),P1),P.rotation.set(0,Math.abs(K1*19+P1*37)%6.28,0),P.scale.setScalar(u1),P.updateMatrix(),P.matrix};function $2($1){let K1=N[$1];return K1===1?5:K1===2?7:K1===3?4:K1===4?2:K1===5?9:0}let J2=F8.then(()=>Promise.all([R6("trees-species.bin.gz"),u2("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then(($1)=>$1.ok?$1.json():null).catch(()=>null),j8(()=>K8("art/3d/tree-atlas.webp")),v8()])).then(([$1,K1,P1,u1])=>{u1.flipY=!1,u1.anisotropy=4,u1.generateMipmaps=!0,u1.minFilter=N2.LinearMipmapLinearFilter,k8.treeAtlas.value=u1,k8.treeBark.value=K1.barkCells.map((e)=>new N2.Vector4(...e));let X2=new Map;J.forEach((e,D1)=>X2.set(e,D1)),Z.forEach((e,D1)=>{let a=P1?.species?.[X2.get(e)];H[D1]=a===void 0?$2(D1):parseInt(a,36),G[D1]=P1?.paint?.[X2.get(e)]==="1"?16:0;let o1=P1?.scale?.[X2.get(e)];if(o1)Z[D1]=[e[0],e[1],e[2],o1]});let H2=Z.map((e)=>e[3]).sort((e,D1)=>e-D1),e1=H2[H2.length>>1]||1;Z.forEach((e,D1)=>{let a=Math.abs(Math.sin(e[1]*39.3468+e[2]*11.135)*24634.6345)%1;X1[D1]=Math.min(1.1,Math.max(0.93,Math.sqrt(e[3]/e1)))*(0.97+0.15*a)});let W=new Map,A=(e)=>{if(!W.has(e))W.set(e,q6($1,K1,e));return W.get(e)},u=(e,D1)=>{let a=0,o1=0,z1=0,O1=e.map((m1)=>{let U1=A(I0[H[m1]]+(D1?"-farlow-":"-far-")+F1(Z[m1]));return a+=U1.attributes.position.count,o1+=U1.index.count,U1.userData.coarse??=S6(U1)||Array.from(U1.index.array),z1+=U1.userData.coarse.length,U1}),G1=new Float32Array(a*3),B2=new Int8Array(a*3),L=new Uint16Array(a*2),w=new Uint8Array(a),m=new Uint8Array(a),T=new Uint8Array(a),x=new Float32Array(a*3),N1=new Uint32Array(o1),L1=new Uint32Array(z1),Y1=new Map,s=0,q1=0,M1=0;e.forEach((m1,U1)=>{let n1=O1[U1],A2=n1.attributes.position.count,w1=x1(Z[m1]).elements,D2=n1.attributes.position.array,F2=n1.attributes.normal.array,G2=H[m1],q2=S1(Z[m1]);for(let s1=0,t1=3*s;s1<A2;s1++,t1+=3){let z2=D2[3*s1],m2=D2[3*s1+1],M8=D2[3*s1+2];G1[t1]=w1[0]*z2+w1[4]*m2+w1[8]*M8+w1[12],G1[t1+1]=w1[1]*z2+w1[5]*m2+w1[9]*M8+w1[13],G1[t1+2]=w1[2]*z2+w1[6]*m2+w1[10]*M8+w1[14];let x2=F2[3*s1],f2=F2[3*s1+1],b2=F2[3*s1+2],_8=w1[0]*x2+w1[4]*f2+w1[8]*b2,b8=w1[1]*x2+w1[5]*f2+w1[9]*b2,H1=w1[2]*x2+w1[6]*f2+w1[10]*b2,_1=127/(Math.hypot(_8,b8,H1)||1);B2[t1]=Math.round(_8*_1),B2[t1+1]=Math.round(b8*_1),B2[t1+2]=Math.round(H1*_1),x[t1]=G2,x[t1+1]=q2,x[t1+2]=1}L.set(n1.attributes.uv.array,s*2),w.set(n1.attributes.kind.array,s),m.set(n1.attributes.drop.array,s),T.set(n1.attributes.ao.array,s);for(let s1=0;s1<n1.index.count;s1++)N1[q1+s1]=n1.index.array[s1]+s;for(let s1 of n1.userData.coarse)L1[M1++]=s1+s;Y1.set(m1,{start:s,count:A2,template:n1}),s+=A2,q1+=n1.index.count});let k1=new N2.BufferGeometry;k1.setAttribute("position",new N2.BufferAttribute(G1,3)),k1.setAttribute("normal",new N2.BufferAttribute(B2,3,!0)),k1.setAttribute("uv",new N2.BufferAttribute(L,2,!0)),k1.setAttribute("kind",new N2.BufferAttribute(w,1)),k1.setAttribute("drop",new N2.BufferAttribute(m,1)),k1.setAttribute("ao",new N2.BufferAttribute(T,1)),k1.setAttribute("treeInfo",new N2.BufferAttribute(x,3)),k1.setIndex(new N2.BufferAttribute(N1,1));let R1=new N2.Mesh(k1,j);R1.renderOrder=h3,R1.layers.enable(3),R1.userData.full=k1.index,R1.userData.coarse=new N2.BufferAttribute(L1,1),k1.computeBoundingSphere();for(let m1 of Y1.values())m1.mesh=R1;return{mesh:R1,refs:Y1}},W1=()=>{let e=new Map;return Z.forEach((D1,a)=>{let o1=[Math.floor(D1[1]/Q7),Math.floor(D1[2]/Q7)].join("/");if(!e.has(o1))e.set(o1,[]);e.get(o1).push(a)}),[...e.values()]},B1=(e,D1)=>{for(let a of p)V.remove(a),a.geometry.dispose();p=[],E.clear(),g=D1,c=null;for(let{mesh:a,refs:o1}of e){if(v)a.geometry.setIndex(a.userData.coarse);V.add(a),p.push(a);for(let[z1,O1]of o1)E.set(z1,O1)}for(let a of I1)E2(a,!1);for(let a of _)if(l.has(a))Q2(a,l.get(a));else E2(a,!1)};if(h=(e,D1=!1)=>{let a=++Z1,o1=W1();if(!D1){B1(o1.map((G1)=>u(G1,e)),e);return}let z1=[];c=e;let O1=()=>{if(a!==Z1){for(let G1 of z1)G1.mesh.geometry.dispose();return}if(z1.push(u(o1[z1.length],e)),z1.length<o1.length){K7(O1);return}B1(z1,e),Y()};K7(O1)},h(o()),K.length)V.add(j6(K,U,j));for(let e of I0)for(let D1 of[0,1]){let a=e+"-near-"+D1,o1=A(a).clone();o1.setAttribute("treeInfo",new N2.InstancedBufferAttribute(new Float32Array(Math.max(3*A3[2].count,I.count)*3),3));let z1=new N2.InstancedMesh(o1,S,Math.max(3*A3[2].count,I.count));z1.renderOrder=h3,z1.layers.enable(3),z1.count=0,z1.frustumCulled=!1;let O1=new N2.InstancedMesh(o1,F,z1.instanceMatrix.count);O1.instanceMatrix=z1.instanceMatrix,O1.renderOrder=h3-0.01,O1.layers.enable(3),O1.count=0,O1.visible=!1,O1.frustumCulled=!1,z1.userData.pre=O1,V.add(O1,z1),q.set(a,z1)}if(R=!0,Y(),X?.(),y1)g1(y1);if(z)K2(...z)}).catch(($1)=>console.warn("Trees",$1));function E2($1,K1){let{mesh:P1,start:u1,count:X2}=E.get($1),H2=P1.geometry.attributes.kind,e1=E.get($1).kinds??=H2.array.slice(u1,u1+X2);if(K1)H2.array.set(e1,u1);else H2.array.fill(9,u1,u1+X2);H2.addUpdateRange(u1,X2),H2.needsUpdate=!0}let y1=null,I1=new Set,y=($1)=>{let K1=$1[1]-y1.x,P1=$1[2]-y1.z,u1=K1*y1.dx+P1*y1.dz;return u1>-(y1.back??y1.r)&&u1<y1.length&&Math.abs(K1*y1.dz-P1*y1.dx)<y1.r+3.4*$1[3]};function g1($1){if(y1=$1,!R)return;for(let K1 of I1)if(!_.has(K1))E2(K1,!0);if(I1=new Set,y1)Z.forEach((K1,P1)=>{if(y(K1)){if(I1.add(P1),!_.has(P1))E2(P1,!1)}});if(d=0,z)K2(...z);Y()}let f1=($1)=>Math.max(1,Math.round(I.span*X1[$1])),b1=1.24;function Q2($1,K1){let{mesh:P1,start:u1,count:X2}=E.get($1),H2=P1.geometry.attributes.treeInfo,e1=K1?-K1:1;for(let W=u1;W<u1+X2;W++)H2.array[3*W+2]=e1;H2.addUpdateRange(3*u1,3*X2),H2.needsUpdate=!0}function K2($1,K1,P1=z?.[2]){if(z=[$1.clone(),K1,P1],!R)return;let{flat:u1,radius:X2}=I,H2=P1?Math.sin(P1.azimuth):0,e1=P1?Math.cos(P1.azimuth):0,W=P1?Math.sin(P1.pitch):1,A=P1?Math.cos(P1.pitch):0,u=P1&&!u1?(T)=>{let x=T[1]-$1.x,N1=T[2]-$1.z;return Math.hypot(x*e1-N1*H2,(x*H2+N1*e1)*W-5.5*T[3]*A)}:(T)=>Math.hypot(T[1]-$1.x,T[2]-$1.z),W1=12+0.2*K1,B1=K1*(P1?.aspect||1)/2,e=K1/2,D1=P1&&!u1?(T)=>{let x=T[1]-$1.x,N1=T[2]-$1.z;return Math.max(0,Math.abs(x*e1-N1*H2)-B1,Math.abs((x*H2+N1*e1)*W-5.5*T[3]*A)-e)}:()=>0,a=I.span*b1*p3,o1=u1?()=>K1<=I.span:(T)=>K1<a*(_.has(T)?1.5:1.25),z1=P1?.aspect||1,O1=P1&&!u1?(T)=>{let x=T[1]-$1.x,N1=T[2]-$1.z;return Math.max(Math.abs(x*e1-N1*H2)/z1,Math.abs((x*H2+N1*e1)*W-5.5*T[3]*A))}:u,G1=Z.map((T,x)=>[u1?u(T):O1(T),x,D1(T)]).filter(([T,x,N1])=>!I1.has(x)&&o1(x)&&(!u1||T<X2)&&N1<(_.has(x)?2*W1:W1)).sort((T,x)=>_.has(x[1])-_.has(T[1])||T[0]-x[0]),B2=G1.filter((T)=>T[2]===0);f=B2.length,G1.length=Math.min(G1.length,3*I.count);let L=(T)=>(T[1]-$1.x)*H2+(T[2]-$1.z)*e1;G1.sort(P1&&!u1?(T,x)=>L(Z[x[1]])-L(Z[T[1]]):(T,x)=>T[0]-x[0]);let w=new Set(G1.map(([,T])=>T));if(!u1){let T=Math.exp(Math.round(Math.log(K1)/H7)*H7),x=k8.treeShadowSpan.value;if(T!==x){let N1=(L1)=>[...l.values()].some((Y1)=>L1>Y1&&L1<Y1*p3);if(k8.treeShadowSpan.value=T,N1(x)||N1(T))t++,Y()}}if(Math.abs(K1-d)<d*0.12&&w.size===_.size&&[...w].every((T)=>_.has(T)))return;for(let T of _)if(!w.has(T)){if(l.has(T))Q2(T,0),l.delete(T);E2(T,!I1.has(T))}for(let T of q.values())T.count=0,T.visible=!1;let m=new Set;for(let[T,x]of G1){let N1=Z[x],L1=q.get(I0[H[x]]+"-near-"+F1(N1)),Y1=L1.geometry.attributes.treeInfo;if(L1.count>=L1.instanceMatrix.count)continue;let s=I.detail;if(u1){if(!_.has(x))E2(x,!1)}else{let q1=f1(x),M1=_.has(x)?l.get(x):void 0,k1=Math.max(1,Math.floor(K1/p3)),R1=M1??q1;if(M1===void 0&&k1<q1&&d>0)R1=k1,V1.add(x);if(l.get(x)!==R1)Q2(x,R1),l.set(x,R1);s+=2+R1,l1.set(x,[L1,L1.count])}L1.visible=!0,m.add(x),Y1.setXYZ(L1.count,H[x]+G[x],S1(N1),s),Y1.needsUpdate=!0,L1.setMatrixAt(L1.count++,x1(N1)),L1.instanceMatrix.needsUpdate=!0}for(let T of _)if(!m.has(T)&&w.has(T)){if(l.has(T))Q2(T,0),l.delete(T);E2(T,!0)}for(let T of q.values())T.userData.pre.count=T.count,T.userData.pre.visible=T.visible;if(n=B2.filter((T)=>!m.has(T[1])).length,_=m,d=K1,t++,Y(),V1.size&&!Z2)Z2=setTimeout(M2,i1)}let V1=new Set,l1=new Map,i1=60,Z2=0;function M2(){Z2=0;let $1=z?.[1];for(let K1 of V1){let P1=l1.get(K1);if(!_.has(K1)||!P1||!$1){V1.delete(K1);continue}let u1=f1(K1),X2=l.get(K1)??u1,H2=X2>=$1?u1:Math.min(u1,Math.max(X2+1,Math.round(X2*1.04)));if(H2>=u1)H2=u1,V1.delete(K1);Q2(K1,H2),l.set(K1,H2);let[e1,W]=P1,A=e1.geometry.attributes.treeInfo;A.setZ(W,I.detail+2+H2),A.needsUpdate=!0}if(V1.size)Z2=setTimeout(M2,i1);else t++;Y()}if(N8(($1,K1)=>{I=A3[K1.treeDetail]||A3[2],d=0,k8.treeClumps.value=K1.treeDetail>0?1:0;let P1=!K1.treeDetail;if(h){if(P1===g)Z1++,c=null;else if(P1!==c)h(P1,!0)}if(z)K2(...z)}),/(?:^|[#&?])debug\b/.test(location.hash+location.search))globalThis.__trees={uniforms:k8,stats:()=>({kept:Z.length,shown:_.size,wanted:f,hullIn:n,rising:V1.size,fading:l.size,shadowSpan:k8.treeShadowSpan.value,c:[...l.values()].sort(($1,K1)=>$1-K1)})};return{group:V,update:K2,get version(){return t},loaded:J2.then(()=>{},()=>{}),coarse($1){if($1===v)return;v=$1;for(let K1 of p)K1.geometry.setIndex($1?K1.userData.coarse:K1.userData.full)},cut($1){if($1!==y1&&($1||y1))g1($1)},season($1,K1){if(K1!==void 0)k8.treeDay.value=K1},renderShadow($1,K1,P1){if(!R)return;let u1=P1.layers.mask,X2=K1.background,H2=$1.autoClear;k8.treeDepth.value=1,P1.layers.set(3),K1.background=null,$1.autoClear=!1,$1.render(K1,P1),k8.treeDepth.value=0,P1.layers.mask=u1,K1.background=X2,$1.autoClear=H2}}}var B7=()=>X8.tier!=="low",z6="2",m3=new Map;function k6($,J){if(!m3.has($))m3.set($,u2($+"facade-layout.json"+V7(J),{tries:3}).catch((Y)=>{throw m3.delete($),Y}));return m3.get($)}var V7=($)=>($?$+"&":"?")+"atlas="+z6;async function A0($,J,Y,U){let D=["colour"+Y,"mask"+Y,...$.includes("tsinghua")?[]:["sky"]],[X,...B]=await Promise.all([k6($,J),...D.map((K)=>j8(()=>K8($+"facade-"+K+".webp"+V7(J),{priority:U}),{tries:3}))]);for(let K of B)K.anisotropy=4;return{textures:B,layout:X}}var W7="orbit-worker.js?v=overview11";async function F0($,J){let Y=globalThis.campusWorkers?.pop()||null;if(!Y&&typeof Worker==="function")Y=new Worker(W7),Y.onerror=(Z)=>{Z.preventDefault?.(),Y.failed=!0};let U=await J,D=U.geometryRevision?"?v="+encodeURIComponent(U.geometryRevision):"",X=$+"campus.bin.gz"+D,B=()=>u2(X,{read:"blob",options:{cache:"reload"},tries:3}),K=U3($+"campus-first.bin.gz"),V=u2(K||X,{read:"blob",fetcher:G8}).then((Z)=>({blob:Z}),(Z)=>({error:Z}));return{catalog:U,geometry:V,appearance:()=>A0($,D,"-preview").then((Z)=>({atlas:Z,full:!1}),()=>A0($,D,"").then((Z)=>({atlas:Z,full:!0}))).catch((Z)=>{return console.warn("Building appearance",$,Z),null}),revision:D,reload:B,full:K?()=>u2(X,{read:"blob",tries:3}):null,worker:Y}}function w6($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function P0($,J,Y,U,D,X,B,K,V=()=>""){let{catalog:M,revision:O}=J,Z=M.models,N=h5($,M,B,X,Y),H=new Uint8Array(Z.length),G=new A1.DataTexture(H,Z.length,1,A1.RedFormat,A1.UnsignedByteType);G.needsUpdate=!0;let S=new A1.TextureLoader,F=()=>X8.tier==="low"?1:4,j=S.load("art/3d/materials-preview.webp",Y);j.anisotropy=F();let P=new A1.DataTexture(Uint8Array.from(Z.flatMap((C)=>[X0[C.id]||0,Math.round(255*w6(V(C.id)))])),Z.length,1,A1.RGFormat);P.needsUpdate=!0;let E=(C)=>Z.flatMap((b)=>b[C]?[...b[C].map((i)=>Math.min(255,Math.round(i*128))),255]:[0,0,0,0]),q=Z.flatMap((C)=>C.roofSw!==void 0?[C.roofSw,0,0,255]:[0,0,0,0]),R=new A1.DataTexture(Uint8Array.from([...E("tone"),...E("roofTone"),...q]),Z.length,3,A1.RGBAFormat);R.needsUpdate=!0;let z=!1,I=!1,p=Z.some((C)=>X0[C.id]),g={...X,...T5,...d5(Z,B),finishes:{value:P},tones:{value:R},masonry:{value:j},masonryReady:{value:0},palette:{value:j},paletteNormal:{value:j},paletteDetail:{value:0},visibility:{value:G},count:{value:Z.length},clipLo:{value:Array.from({length:8},()=>new A1.Vector3)},clipHi:{value:Array.from({length:8},()=>new A1.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},c=new Float32Array(Z.length*8),Z1=new Set(t8.flatMap((C)=>C.replaces||[]));for(let[C,b]of Z.entries())c.set(b.bounds.slice(0,3),C*8),c[C*8+3]=Z1.has(b.id)?1:0,c.set(b.bounds.slice(3).map((i,J1)=>Math.max(0.01,i-b.bounds[J1])),C*8+4);let h=new A1.DataTexture(c,2,Z.length,A1.RGBAFormat,A1.FloatType);h.needsUpdate=!0,Object.assign(g,{boxTexture:{value:h},facadeCrisp:{value:B7()},faceColour:{value:j},faceMask:{value:j},faceSky:{value:j},faceColourPrev:{value:j},faceMaskPrev:{value:j},faceSwap:{value:1},faceSkyWeight:{value:new A1.Vector2(0,0)},faceReady:{value:0},faceRects:{value:j},faceGutter:{value:2},faceAtlas:{value:new A1.Vector2(1,1)}});let v=new Map;N8(()=>{g.facadeCrisp.value=B7(),v.clear(),j.anisotropy=F(),j.needsUpdate=!0,Y()});function o(C,b,i){if(Date.now()<(v.get(C)||0))return;v.set(C,1/0),K8(b,{priority:"low",flipY:!0}).then((J1)=>{if(O1){J1.dispose();return}J1.anisotropy=F(),i(J1),Y()},()=>v.set(C,Date.now()+30000))}let _=!1,d=0;function t(C){if(C.value>0)return;let b=performance.now();C.value=0.001;let i=(J1)=>{if(O1)return;let v1=Math.min(1,Math.max(0,(J1-b)/450));if(C.value=Math.max(0.001,1-(1-v1)*(1-v1)*(1-v1)),Y(),v1<1)requestAnimationFrame(i)};requestAnimationFrame(i)}function f({textures:[C,b,i],layout:J1}){if(g.faceReady.value){if(g.faceColourPrev.value!==j)g.faceColourPrev.value.dispose(),g.faceMaskPrev.value.dispose();if(g.faceColourPrev.value=g.faceColour.value,g.faceMaskPrev.value=g.faceMask.value,g.faceSky.value!==j)g.faceSky.value.dispose();let v1=performance.now(),j1=[g.faceColour.value,g.faceMask.value];g.faceSwap.value=0;let c1=(C2)=>{if(O1)return;let Y2=Math.min(1,Math.max(0,(C2-v1)/450));if(g.faceSwap.value=1-(1-Y2)*(1-Y2)*(1-Y2),Y(),Y2<1)return requestAnimationFrame(c1);if(g.faceColourPrev.value===j1[0]){for(let P2 of j1)P2.dispose();g.faceColourPrev.value=g.faceMaskPrev.value=j}};requestAnimationFrame(c1)}if(g.faceRects.value===j){let v1=new Map(J1.ids.map((C2,Y2)=>[C2,Y2])),j1=new Float32Array(Z.length*20);for(let[C2,Y2]of Z.entries()){let P2=v1.get(Y2.id);if(P2!==void 0)j1.set(J1.rects.slice(P2*20,P2*20+20),C2*20)}let c1=new A1.DataTexture(j1,5,Z.length,A1.RGBAFormat,A1.FloatType);c1.needsUpdate=!0,g.faceRects.value=c1,g.faceAtlas.value.set(...J1.size),g.faceGutter.value=J1.gutter}g.faceColour.value=C,g.faceMask.value=b,g.faceSky.value=i||j,t(g.faceReady)}function n(C,b=!1){let i=C?B.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(b)i.SOLID=1;return new A1.ShaderMaterial({side:A1.DoubleSide,uniforms:g,defines:i,vertexShader:`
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
        }`})}let l=n(!0),X1=n(!1),F1=n(!0,!0),S1=n(!1,!0);N0(X1),N0(S1);let x1=!1,$2=!1,J2=null;function E2(){if($2||O1)return;$2=!0;let C=new A1.BufferGeometry;C.setAttribute("position",new A1.Float32BufferAttribute(new Float32Array(9),3)),C.setAttribute("tint",new A1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),C.setAttribute("owner",new A1.Float32BufferAttribute(new Float32Array(3),1)),C.setAttribute("roofNormal",new A1.Int8BufferAttribute(new Int8Array(12),4,!0));let b=new A1.Group;b.add(new A1.Mesh(C,S1),new A1.Mesh(C,F1));for(let i of b.children)i.frustumCulled=!1;i8(b,()=>{if(C.dispose(),O1)return;x1=!0,I1(),Y()})}let y1=()=>new Set(w.map((C)=>C.owner));function I1(){if(!x1)return;let C=y1(),b=new Set;for(let j1 of w1.keys())b.add(j1);let i=(j1,c1)=>{let C2=!b.has(j1)&&H[j1]===255,Y2=C2&&!C.has(j1)?S1:C2?f1(j1,c1):X1;if(!Array.isArray(Y2)&&c1.geometry.groups.length)c1.geometry.clearGroups(),c1.geometry.userData.splitKey=null;if(c1.material!==Y2){c1.material=Y2;let P2=Array.isArray(Y2)?X1:Y2;for(let w2 of c1.children)if(w2.material===X1||w2.material===S1)w2.material=P2}};for(let[j1,c1]of Z2)i(j1,c1);let J1=t1?.requested();if(J1!=null&&t1.showing(J1))for(let j1 of t1.meshes())i(J1,j1);let v1=(j1)=>b.has(j1)||C.has(j1);if(J2)for(let[j1,c1]of i1.entries())g1(c1,J2[j1],v1);if(x)g1(x,null,v1,b.size+C.size)}let y=[F1,l];function g1(C,b,i,J1){let v1=C.geometry,j1=F1,c1=null,C2=b?b.some(i):J1>0;if(C2&&!s.size)j1=l;else if(C2){j1=y,c1=[];let Y2=(P2,w2)=>{let S2=s.get(P2);if(!S2||!S2[1])return;let V2=c1.at(-1);if(V2&&V2[2]===w2&&V2[0]+V2[1]===S2[0])V2[1]+=S2[1];else c1.push([S2[0],S2[1],w2])};if(b)for(let P2 of b)Y2(P2,i(P2)?1:0);else for(let P2 of s.keys())Y2(P2,i(P2)?1:0)}if(!c1&&!v1.groups.length){C.material=j1;return}if(v1.clearGroups(),c1)for(let[Y2,P2,w2]of c1)v1.addGroup(Y2,P2,w2);C.material=j1}function f1(C,b){let i=w.slice(0,8).filter((c1)=>c1.owner===C).map((c1)=>c1.box),J1=i.map((c1)=>c1.join(",")).join(";"),v1=b.geometry,j1=b.userData.split;if(j1?.key!==J1){let c1=v1.getAttribute("position").array,C2=v1.index?.array,Y2=C2?C2.length:v1.getAttribute("position").count,w2=[],S2=-1,V2=0,J8=(n2)=>{if(S2>=0&&S2<2&&n2>V2)w2.push([V2,n2-V2,S2])};for(let n2=0;n2<Y2/3;n2++){let O8=C2?C2[n2*3]*3:n2*9,B8=C2?C2[n2*3+1]*3:n2*9+3,V8=C2?C2[n2*3+2]*3:n2*9+6,d8=!0,X3=!1;for(let c2 of i){let l8=!1,Y3=!0;for(let Y8=0;Y8<3;Y8++){let q8=c1[O8+Y8],s2=c1[B8+Y8],e8=c1[V8+Y8];if(q8<c2[Y8]-0.01&&s2<c2[Y8]-0.01&&e8<c2[Y8]-0.01||q8>c2[Y8+3]+0.01&&s2>c2[Y8+3]+0.01&&e8>c2[Y8+3]+0.01)l8=!0;if(!(Math.min(q8,s2,e8)>c2[Y8]+0.01&&Math.max(q8,s2,e8)<c2[Y8+3]-0.01))Y3=!1}if(Y3){X3=!0;break}if(!l8)d8=!1}let r1=X3?S2===1?1:2:d8?0:1;if(r1!==S2)J8(n2*3),S2=r1,V2=n2*3}J8(Y2);let C8=[];for(let n2 of w2){let O8=n2[2]===0&&n2[1]<3000?[n2[0],n2[1],1]:n2,B8=C8.at(-1);if(B8&&B8[2]===O8[2]&&O8[0]-B8[0]-B8[1]<=(O8[2]===1?3000:0))B8[1]=O8[0]+O8[1]-B8[0];else C8.push([...O8])}j1=b.userData.split={key:J1,groups:C8,materials:j1?.materials||[S1,X1]}}if(v1.userData.splitKey!==J1||!v1.groups.length){v1.clearGroups();for(let[c1,C2,Y2]of j1.groups)v1.addGroup(c1,C2,Y2);v1.userData.splitKey=J1}return j1.materials}let b1=new A1.BufferGeometry;b1.setAttribute("position",new A1.Float32BufferAttribute(new Float32Array(9),3)),b1.setAttribute("tint",new A1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),b1.setAttribute("owner",new A1.Float32BufferAttribute(new Float32Array(3),1));let Q2=new A1.Mesh(b1,l);Q2.frustumCulled=!1,$.add(Q2);let K2,V1=null,l1=0,i1=[],Z2=new Map,M2=new Map,$1=new A1.Vector3,K1=new A1.Matrix4,P1=new A1.Frustum,u1=new A1.Frustum,X2=new A1.Frustum,H2=new A1.Matrix4,e1=new A1.Vector3,W=new A1.Vector2,A=Z.map((C)=>new A1.Box3(new A1.Vector3(...C.bounds.slice(0,3)),new A1.Vector3(...C.bounds.slice(3)))),u=A.map((C)=>C.getSize(new A1.Vector3).length()),W1=new Map,B1=3,e=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),D1=new Set,a=[],o1=[],z1=new Set,O1=!1,G1=!1,B2=new Float64Array(Z.length),L=new Set,w=[],m=new Set;for(let C=0;C<Z.length;C++){let b=Z[C],i=Math.floor(b.origin[0]/180)+","+Math.floor(b.origin[2]/180);if(!M2.has(i))M2.set(i,[]);M2.get(i).push({index:C,origin:b.origin,count:b.count,offset:b.offset,retint:b.retint,bounds:b.bounds})}function T(C,b){let i=new A1.BufferGeometry;if(i.setAttribute("position",new A1.BufferAttribute(C.position,3)),i.setAttribute("tint",new A1.BufferAttribute(C.tint,4,!0)),i.setAttribute("owner",new A1.BufferAttribute(C.owner,1)),C.roof)i.setAttribute("roofNormal",new A1.BufferAttribute(C.roof,4,!0));if(C.index)i.setIndex(new A1.BufferAttribute(C.index,1));if(C.box&&C.box[0]<=C.box[3]){let v1=C.box;i.boundingBox=new A1.Box3(new A1.Vector3(v1[0],v1[1],v1[2]),new A1.Vector3(v1[3],v1[4],v1[5])),i.boundingSphere=i.boundingBox.getBoundingSphere(new A1.Sphere)}else i5(i,C.position);let J1=new A1.Mesh(i,b);if(J1.renderOrder=x8,b===l)J1.layers.enable(2),$.add(J1);else i8(J1,()=>{if(!J1.userData.gone)$.add(J1),Y()});return J1}let x=null,N1=!1;function L1(C,b,i){let J1=new A1.BufferGeometry;J1.setAttribute("position",new A1.BufferAttribute(C.position,3)),J1.setAttribute("tint",new A1.BufferAttribute(C.tint,4,!0)),J1.setAttribute("owner",new A1.BufferAttribute(C.owner,1));let v1=C.position;for(let[c1,[C2,Y2]]of b.entries()){let P2=new A1.BufferGeometry;for(let V2 of["position","tint","owner"])P2.setAttribute(V2,J1.getAttribute(V2));P2.setDrawRange(C2,Y2);let w2=P2.boundingBox=new A1.Box3;if(i&&Y2)w2.min.fromArray(i,c1*6),w2.max.fromArray(i,c1*6+3);else for(let V2=C2;V2<C2+Y2;V2++)w2.expandByPoint($1.set(v1[V2*3],v1[V2*3+1],v1[V2*3+2]));P2.boundingSphere=w2.getBoundingSphere(new A1.Sphere);let S2=new A1.Mesh(P2,l);S2.renderOrder=x8,S2.layers.enable(2),$.add(S2),i1.push(S2)}let j1=[...M2.values()];if(j1.length===b.length)J2=j1.map((c1)=>c1.map((C2)=>C2.index));if(i){J1.boundingBox=new A1.Box3;for(let c1 of i1)J1.boundingBox.union(c1.geometry.boundingBox);J1.boundingSphere=J1.boundingBox.getBoundingSphere(new A1.Sphere)}else J1.computeBoundingBox(),J1.computeBoundingSphere();x=new A1.Mesh(J1,l),x.renderOrder=x8,x.visible=!1,$.add(x);for(let c1 of L)k1(c1,!0);for(let c1 of new Set(w.map((C2)=>C2.owner)))m1(c1)}let Y1=new Map,s=new Map;function q1(C=(b)=>Z[b].count){s.clear();let b=0;for(let i of M2.values())for(let J1 of i){let v1=C(J1.index);s.set(J1.index,[b,v1*3]),b+=v1*3}}q1();function M1(C,b){let[i,J1]=s.get(b);C.addUpdateRange(i*3,J1*3),C.needsUpdate=!0}function k1(C,b){if(!x)return;let i=x.geometry.getAttribute("position"),J1=i.array,[v1,j1]=s.get(C);if(b&&!Y1.has(C)){if(!j1)return;Y1.set(C,J1.slice(v1*3,(v1+j1)*3));for(let c1=v1+1;c1<v1+j1;c1++)J1.copyWithin(c1*3,v1*3,v1*3+3);M1(i,C)}else if(!b&&Y1.has(C))J1.set(Y1.get(C),v1*3),Y1.delete(C),M1(i,C)}let R1=new Map;function m1(C){if(!x)return;let b=x.geometry.getAttribute("position"),i=b.array,J1=R1.get(C);if(J1)J1.idx.forEach((Y2,P2)=>i.set(J1.keep.subarray(P2*3,P2*3+3),Y2*3)),R1.delete(C);let v1=w.filter((Y2)=>Y2.owner===C).map((Y2)=>Y2.box),j1=[],[c1,C2]=s.get(C);if(v1.length)for(let Y2=c1;Y2<c1+C2;Y2+=3){let P2=(i[Y2*3]+i[Y2*3+3]+i[Y2*3+6])/3,w2=(i[Y2*3+1]+i[Y2*3+4]+i[Y2*3+7])/3,S2=(i[Y2*3+2]+i[Y2*3+5]+i[Y2*3+8])/3;if(v1.some((V2)=>P2>V2[0]&&P2<V2[3]&&w2>V2[1]&&w2<V2[4]&&S2>V2[2]&&S2<V2[5]))j1.push(Y2,Y2+1,Y2+2)}if(j1.length){let Y2=new Float32Array(j1.length*3);j1.forEach((P2,w2)=>Y2.set(i.subarray(P2*3,P2*3+3),w2*3));for(let P2=0;P2<j1.length;P2+=3){let w2=j1[P2]*3;for(let S2 of[j1[P2+1],j1[P2+2]])i.set(i.subarray(w2,w2+3),S2*3)}R1.set(C,{idx:j1,keep:Y2})}M1(b,C)}let U1=new Set,n1=0,A2=null,w1=new Map,D2=[];function F2(C,b){return C.elapsed=(C.elapsed||0)+(C.last===void 0?0:Math.min(50,Math.max(0,b-C.last))),C.last=b,C.elapsed}function G2(C){n1=0,D2.length=0,$.updateMatrixWorld();for(let[b,i]of w1){D2.push(A[b].clone().applyMatrix4($.matrixWorld));let J1=Math.min(1,F2(i,C)/(i.duration||200));if(H[b]=Math.round(i.from+(i.to-i.from)*J1),J1===1){if(w1.delete(b),!i.to&&Z2.has(b))Z2.get(b).visible=!1;i.done?.()}}if(G.needsUpdate=!0,I1(),Y.damage)Y.damage(D2);else Y();if(w1.size)n1=requestAnimationFrame(G2)}function q2(C,b,i=0){if(L.has(C))return;let J1=b?255:0;if(w1.get(C)?.to===J1||!w1.has(C)&&H[C]===J1)return;if(i&&!J1){if(w1.delete(C),H[C]=0,G.needsUpdate=!0,I1(),i>1)Y();return}if(w1.set(C,{from:H[C],to:J1,start:performance.now(),duration:200}),I1(),!n1)n1=requestAnimationFrame(G2)}function s1(){I1();for(let C of U1){let b=Z2.get(C);if(b)b.visible=!t1.showing(C);let i=b||t1.showing(C)?255:0;q2(C,i!==0)}Y()}let t1=p5(Z,O,(C)=>T(C,X1),(C)=>{C.userData.gone=!0,$.remove(C),C.geometry.dispose()},s1);function z2(C){let b=Z2.get(C);if(!b)return;b.userData.gone=!0,$.remove(b),b.geometry.dispose();for(let i of b.children)i.geometry.dispose();Z2.delete(C),H[C]=0,G.needsUpdate=!0}function m2(){if(!K()||!G1||O1)return;while(D1.size<B1){let C=(J1)=>!Z2.has(J1)&&!z1.has(J1)&&!D1.has(J1),b=a.find(C)??o1.find(C);if(b===void 0)return;D1.add(b);let i=Z[b];K2.postMessage({key:b,url:B+"models/"+i.file+".bin.gz"+O,roofs:!0,glazing:!0,groups:[[{index:b,origin:i.origin,offset:0,count:i.detail,retint:i.retint}]]})}}function M8(C){if(O1||G1)return;if(++l1>=3){console.error(B+"campus.bin.gz",C),D();return}J.full=null,console.warn("Retrying overview",B,C),setTimeout(()=>{if(O1)return;J.reload().then((b)=>{V1={...V1,compressed:b},K2.postMessage(V1)},(b)=>{console.error(B+"campus.bin.gz",b),D()})},c3(l1))}function x2(){if(J.worker?.failed)J.worker.terminate();K2=J.worker&&!J.worker.failed?J.worker:new Worker(W7),J.worker=null,K2.onmessage=b2,K2.onerror=(C)=>{if(C.preventDefault?.(),K2.terminate(),O1)return;if(++f2>=3){console.error("Geometry worker",B,C.message),D();return}setTimeout(()=>{if(O1)return;if(x2(),D1.clear(),!G1&&V1)K2.postMessage(V1);else m2();if(_8&&!b8)K3.then(_1)},c3(f2))}}let f2=0;function b2({data:C}){if(O1)return;if(C.error){if(C.key==="base"){M8(C.error);return}if(C.key==="full"){O2(C.error);return}let b=C.key,i=(W1.get(b)||0)+1;if(W1.set(b,i),z1.add(b),D1.delete(b),i<3)setTimeout(()=>{z1.delete(b),m2()},i*1200);m2();return}if(C.batch){if(C.key==="base")$.remove(Q2),b1.dispose();if(C.key==="full"){_2(C);return}if(C.key==="base"&&C.counts)q1((b)=>C.counts[b]);if(C.key==="base"&&C.ranges)L1(C.batch,C.ranges,C.boxes);else if(C.key==="base"){let b=T(C.batch,l);i1.push(b)}else if(a.includes(C.key)||o1.includes(C.key)){let b=a.includes(C.key),i=T(C.batch,X1);if(Z2.set(C.key,i),i.visible=b&&!t1.showing(C.key),b)q2(C.key,!0);let J1=n5(Z[C.key],C.key,B);if(J1){let v1=new A1.Mesh(J1,X1);v1.renderOrder=x8,i.add(v1)}I1()}Y()}if(C.done){if(C.key==="full")return;if(C.key==="base"){if(!G1)G1=!0,U(),E2();if(J.full&&!_8)_8=!0,K3.then(_1)}else D1.delete(C.key);m2()}}let _8=!1,b8=!1,H1=0;function _1(){if(O1)return;J.full().then((C)=>{if(!O1)K2.postMessage({key:"full",compressed:C,groups:[...M2.values()],merged:!0})},O2)}function O2(C){if(O1)return;if(++H1<3)setTimeout(_1,c3(H1));else console.warn("Full overview",B,C?.message||C)}function _2({batch:C,ranges:b,boxes:i}){if(O1||!C||b8)return;b8=!0;for(let J1 of i1)$.remove(J1),J1.geometry.dispose();if(i1.length=0,x)$.remove(x),x.geometry.dispose(),x=null;Y1.clear(),R1.clear(),q1(),L1(C,b,i),x.visible=N1;for(let J1 of i1)J1.visible=!N1;I1(),Y()}x2(),J.geometry.then(({blob:C,error:b})=>{if(b){console.error("Overview geometry",B,b),D();return}V1={key:"base",compressed:C,groups:[...M2.values()],merged:!0},K2.postMessage(V1)});let I2=A.reduce((C,b)=>C.union(b),new A1.Box3),R2=null;function k2(){return R2??=J.appearance().then((C)=>{if(!C||O1)return;if(_){for(let b of C.atlas.textures)b.dispose();return}f(C.atlas),_=C.full,Y()}),R2}J.geometry=null;let d2=!1;function e2(){if(d2||!A2||O1)return;d2=!0,queueMicrotask(()=>{if(d2=!1,!O1)L8.update(...A2)})}let L8={inView(C){return C.updateMatrixWorld(),P1.setFromProjectionMatrix(K1.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse)),P1.intersectsBox(I2)},requestAppearance:k2,surfaces(){return x?{position:x.geometry.getAttribute("position").array,owner:x.geometry.getAttribute("owner").array,models:Z}:null},setWide(C){if(N1=C,!x||x.visible===C)return;x.visible=C;for(let b of i1)b.visible=!C},shadowPass(C){if(!x)return;if(N1){if(C)x.layers.enable(2);else x.layers.disable(2);return}x.visible=C;for(let b of i1)b.visible=!C;if(C)x.layers.enable(2);else x.layers.disable(2)},update(C,b,i,J1){if(A2=[C,b,i,J1],K1.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),P1.setFromProjectionMatrix(K1),!R2&&P1.intersectsBox(I2))k3.then(k2);let v1=i/Math.max(1,b.clientHeight);if(G1&&v1<1.5)N(P1);if($1.copy(e1).project(C),e1.copy(C.position),Math.hypot($1.x,$1.y)<2)W.set(-$1.x,-$1.y);else W.set(0,0);if(W.lengthSq()>0.000001)W.normalize();H2.makeScale(0.5555555555555556,0.5555555555555556,1),H2.elements[12]=-W.x*0.35,H2.elements[13]=-W.y*0.35,u1.setFromProjectionMatrix(H2.multiply(K1));let j1=[],c1=[];for(let r1=0;r1<Z.length;r1++){let c2=Z[r1];if(L.has(r1)||m.has(r1)||!u1.intersectsBox(A[r1]))continue;let l8=u[r1]*b.clientHeight/i,Y3=U1.has(r1),Y8=c2.id===J1;if(l8<(Y3?58:62)&&!Y8)continue;$1.fromArray(c2.origin).project(C);let q8=Math.hypot($1.x,$1.y);if(!P1.intersectsBox(A[r1])){c1.push([l8/(1+0.8*q8)*(1+0.6*Math.max(0,($1.x*W.x+$1.y*W.y)/Math.max(q8,0.001))),r1]);continue}j1.push([Y8?1/0:l8,r1,Y3])}j1.sort((r1,c2)=>c2[0]-r1[0]),c1.sort((r1,c2)=>c2[0]-r1[0]);let{triangleBudget:C2,nearModels:Y2,textureSize:P2}=p2(),w2=P2>=1024;a=[];let S2=0;if(e)j1.length=c1.length=0;for(let[,r1]of j1){if(a.length&&(S2+Z[r1].detail>C2||a.length>=Y2))continue;a.push(r1),S2+=Z[r1].detail}o1=[];let V2=0;for(let[,r1]of c1){if(o1.length>=Y2/2||V2+Z[r1].detail>C2*0.5)break;o1.push(r1),V2+=Z[r1].detail}let J8=new Set(a);if(U1=J8,w2&&G1&&!_&&Date.now()>=d)d=1/0,G3.then(()=>A0(B,O,"","low")).then((r1)=>{if(O1)return;f(r1),_=!0,Y()}).catch(()=>{d=Date.now()+30000});if(G1&&!I)I=!0,G3.then(()=>{if(O1)return;let r1=C5();if(r1.albedo!=="materials-preview")o(r1.albedo,"art/3d/"+r1.albedo+".webp",(c2)=>{g.palette.value=c2});if(r1.normal)o(r1.normal,"art/3d/"+r1.normal+".webp",(c2)=>{g.paletteNormal.value=c2,t(g.paletteDetail)})});if(G1&&p&&!g.masonryReady.value&&!z)z=!0,G3.then(()=>x3("campus-masonry")).then((r1)=>{if(O1)return;g.masonry.value=r1,t(g.masonryReady),Y()}).catch(()=>{}).finally(()=>{z=!1});let C8=null,n2=1/0;if(v1<0.125)for(let r1 of a){if(!Z[r1].parts)continue;$1.fromArray(Z[r1].origin).project(C);let c2=Z[r1].id===J1?0:Math.hypot($1.x,$1.y)*(t1.showing(r1)?0.8:1);if(c2<0.9&&c2<n2)n2=c2,C8=r1}t1.update(C8);let O8=performance.now(),B8=new Set(o1);for(let r1 of a)B2[r1]=O8;let V8=[...Z2.keys()].filter((r1)=>!J8.has(r1)&&!w1.has(r1)).sort((r1,c2)=>B8.has(c2)-B8.has(r1)||B2[c2]-B2[r1]),d8=0,X3=C2*(X8.tier==="low"?0.6:1);for(let r1 of V8)if((d8+=Z[r1].detail)>X3)z2(r1);H2.makeScale(0.7407407407407407,0.7407407407407407,1),X2.setFromProjectionMatrix(H2.multiply(K1));for(let[r1,c2]of Z2){let l8=J8.has(r1)||P1.intersectsBox(A[r1])?0:X2.intersectsBox(A[r1])?2:1;q2(r1,J8.has(r1),l8),c2.visible=(J8.has(r1)||H[r1]>0)&&!t1.showing(r1)}m2()},inspect(C){let b=Z.findIndex((i)=>i.id===C);return{index:b,replaced:L.has(b),mask:H[b],near:Z2.has(b),nearVisible:Z2.get(b)?.visible,parts:t1.showing(b),partMeshes:t1.meshes().length,desired:a.includes(b),ahead:o1.includes(b),pending:[...D1]}},debugLevel(C){for(let[b,i]of Z2)H[b]=C===null?U1.has(b)?255:0:C,i.visible=H[b]>0&&!t1.showing(b);w1.clear(),G.needsUpdate=!0,I1(),Y()},streaming(){let C=(b)=>[...b].map((i)=>Z[i].id);return{atlas:_?"full":g.faceReady.value>0?"preview":"none",desired:C(a),ahead:C(o1),near:C(Z2.keys()),pending:C(D1),failed:C(z1),triangles:a.reduce((b,i)=>b+Z[i].detail,0),inView:Z.map((b,i)=>[b.id,u1.intersectsBox(A[i]),P1.intersectsBox(A[i]),Math.round(u[i]*A2[1].clientHeight/A2[2]),b.detail,H[i],L.has(i),b.file,b.bounds.map((J1)=>Math.round(J1))]).filter((b)=>b[2]).map((b)=>b.join("|"))}},level(C){let b=Z.findIndex((i)=>i.id===C);if(b<0||L.has(b)||w1.has(b)||t1.showing(b)||t1.requested()===b)return null;return H[b]===255&&Z2.get(b)?.visible?"near":H[b]===0?"far":null},yieldTo(C){let b=Z.findIndex((i)=>i.id===C);if(b<0||m.has(b))return;m.add(b),e2()},replace(C,b,i=0){let J1=Z.findIndex((j1)=>j1.id===C);if(J1<0)return!1;m.delete(J1);let v1=b&&i?L8.level(C):null;if(v1){if(L.add(J1),a=a.filter((j1)=>j1!==J1),U1.delete(J1),v1==="far")z2(J1);if(v1==="near")k1(J1,!0),w1.set(J1,{from:255,to:0,start:performance.now(),duration:i,done:()=>{if(L.has(J1))z2(J1),H[J1]=255,G.needsUpdate=!0,I1()}});else w1.set(J1,{from:0,to:255,start:performance.now(),duration:i,done:()=>{if(L.has(J1))k1(J1,!0),I1()}});if(I1(),!n1)n1=requestAnimationFrame(G2);return Y(),e2(),!0}if(b){if(L.add(J1),w1.delete(J1),a=a.filter((j1)=>j1!==J1),U1.delete(J1),z2(J1),H[J1]=255,t1.showing(J1)||t1.requested()===J1)t1.update(null);k1(J1,!0)}else L.delete(J1),w1.delete(J1),H[J1]=0,k1(J1,!1);return G.needsUpdate=!0,I1(),Y(),e2(),!0},clip(C,b,i){let J1=Z.findIndex((v1)=>v1.id===C);if(J1<0)return!1;if(w=w.filter((v1)=>v1.owner!==J1||!b.includes(v1.box)),i)for(let v1 of b)w.push({owner:J1,box:v1});if(w.length>8)console.warn("Too many clip boxes",w.length);return w.slice(0,8).forEach((v1,j1)=>{g.clipLo.value[j1].fromArray(v1.box,0),g.clipHi.value[j1].fromArray(v1.box,3),g.clipOwner.value[j1]=v1.owner}),g.clipCount.value=Math.min(8,w.length),m1(J1),I1(),Y(),!0},pick(C){let b=C.intersectObjects([...Z2.values()].filter((i)=>i.visible).concat(t1.meshes(),i1),!1);for(let i of b){let J1=i.object.geometry.getAttribute("owner").getX(i.face.a);if((i.object===x||i1.includes(i.object))&&H[J1])continue;return{id:Z[J1].id,distance:i.distance}}}};return L8}function N7($,J,Y,U,D){let X=Math.ceil(2*U/1.5),B=J-U,K=Y-U,V=new Float32Array(X*X).fill(-1e4),M=new Float32Array(X*X).fill(-1e4),O=new Float32Array(X*X).fill(1e4),Z=(H,G)=>[Math.floor((H-B)/1.5),Math.floor((G-K)/1.5)],N=(H,G,S,F,j,P)=>{let[E,q]=Z(H,G),[R,z]=Z(S,F);for(let I=Math.max(0,q);I<=Math.min(X-1,z);I++)for(let p=Math.max(0,E);p<=Math.min(X-1,R);p++){if(P&&!P(B+(p+0.5)*1.5,K+(I+0.5)*1.5))continue;let g=I*X+p;if(j>V[g])V[g]=j}};for(let{position:H,owner:G,models:S}of $.meshes){let F=new Uint8Array(S.length);S.forEach((j,P)=>{if(D.has(j.id))F[P]=1});for(let j=0;j+8<H.length;j+=9){let P=H[j],E=H[j+2],q=H[j+3],R=H[j+5],z=H[j+6],I=H[j+8],p=Math.min(P,q,z),g=Math.max(P,q,z),c=Math.min(E,R,I),Z1=Math.max(E,R,I);if(g<B||p>B+X*1.5||Z1<K||c>K+X*1.5)continue;if(F[G[j/3]])continue;let h=(q-P)*(I-E)-(z-P)*(R-E);if(Math.abs(h)<0.0001)continue;let v=Math.max(H[j+1],H[j+4],H[j+7]);if(g-p<1.5&&Z1-c<1.5){N(p,c,g,Z1,v);continue}let o=Math.sign(h);N(p,c,g,Z1,v,(_,d)=>o*((q-P)*(d-E)-(_-P)*(R-E))>=-0.6&&o*((z-q)*(d-R)-(_-q)*(I-R))>=-0.6&&o*((P-z)*(d-I)-(_-z)*(E-I))>=-0.6)}}for(let{id:H,bounds:G}of $.boxes||[]){if(D.has(H))continue;let S=(G[3]-G[0])*0.08,F=(G[5]-G[2])*0.08;N(G[0]+S,G[2]+F,G[3]-S,G[5]-F,G[4])}for(let[H,G,S,F,j]of $.trees||[]){if(Math.abs(H-J)>U+j||Math.abs(G-Y)>U+j)continue;let[P,E]=Z(H-j,G-j),[q,R]=Z(H+j,G+j);for(let z=Math.max(0,E);z<=Math.min(X-1,R);z++)for(let I=Math.max(0,P);I<=Math.min(X-1,q);I++){let p=B+(I+0.5)*1.5-H,g=K+(z+0.5)*1.5-G;if(p*p+g*g>j*j)continue;let c=z*X+I;M[c]=Math.max(M[c],S),O[c]=Math.min(O[c],F)}}return{n:X,x0:B,z0:K,solid:V,crown:M,crownLow:O}}function F3($,J,Y,U,D=!0,X=null){let B=Math.PI/180,K=Math.cos(U*B),V=[Math.sin(Y*B)*K,Math.sin(U*B),Math.cos(Y*B)*K],[M,O,Z,N,H,G]=J,S=Math.max(1,H-O),F=[],j=(h,v,o,_,d,t)=>{let f=h*V[0]+v*V[2];if(f<0.12)return;for(let n=0;n<5;n++)for(let[l,X1]of[[0,2],[0.3,1.2],[0.65,0.7]]){let F1=(n+0.5)/5,S1=Math.min(1.5,S*0.3);F.push([o+(d-o)*F1+h*0.6,O+S1+(S-S1)*l*0.9,_+(t-_)*F1+v*0.6,f*X1])}};j(0,1,M,G,N,G),j(0,-1,M,Z,N,Z),j(1,0,N,Z,N,G),j(-1,0,M,Z,M,G);for(let h=0;h<3;h++)for(let v=0;v<3;v++)F.push([M+(N-M)*(h+0.5)/3,H+0.3,Z+(G-Z)*(v+0.5)/3,0.35]);if(X)for(let h of[-3,0,3])for(let v of[1.2,3.5,Math.min(S,8)]){let o=X[0]+V[2]*h+V[0]*0.8,_=X[1]-V[0]*h+V[2]*0.8;F.push([o,O+v,_,3])}let{n:P,x0:E,z0:q,solid:R,crown:z,crownLow:I}=$,p=-1e4;for(let h=0;h<R.length;h++){if(R[h]>p)p=R[h];if(z[h]>p)p=z[h]}let g=1.0499999999999998/Math.max(0.2,Math.hypot(V[0],V[2])),c=0,Z1=0;for(let[h,v,o,_]of F){let d=0;for(let t=g;;t+=g){let f=h+V[0]*t,n=v+V[1]*t,l=o+V[2]*t;if(n>p)break;let X1=Math.floor((f-E)/1.5),F1=Math.floor((l-q)/1.5);if(X1<0||F1<0||X1>=P||F1>=P)break;let S1=F1*P+X1;if(n<R[S1]+2){d=1;break}if(D&&n<z[S1]&&n>I[S1]){if(d+=0.3,d>=1){d=1;break}}}c+=d*_,Z1+=_}return Z1?c/Z1:0}var d3=35,l3=20,L0=14,C0=24;function M7($,J,Y,U,{turn:D=!0,maxPitch:X=d3,turnLimit:B=45,trees:K=!0,entrance:V=null}={}){let M=D?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((N)=>Math.abs(N)<=B):[0],O=[U];for(let N=Math.ceil((U+1)/5)*5;N<=X;N+=5)O.push(N);let Z={azimuth:Y,pitch:U,hidden:F3($,J,Y,U,K,V),cost:0};if(Z.cost=Z.hidden,Z.hidden<0.08)return Z;for(let N of M)for(let H of O){if(!N&&H===U)continue;let G=F3($,J,Y+N,H,K,V),S=G+0.0045*Math.abs(N)+0.006*(H-U);if(S<Z.cost)Z={azimuth:Y+N,pitch:H,hidden:G,cost:S}}return Z}function U7($,J,Y,{entrance:U=null,aspect:D=1,free:X=1,shift:B=0,low:K=0.22,extent:V=0,least:M=22,wall:O=0,roof:Z=1,over:N=Z}={}){let H=J*Math.PI/180,G=Y*Math.PI/180,S=Math.sin(H),F=Math.cos(H),j=Math.cos(H),P=-Math.sin(H),E=($[0]+$[3])/2,q=($[2]+$[5])/2,R=($[3]-$[0])/2,z=($[5]-$[2])/2,I=E,p=q;if(U)[I,p]=U;else if(Math.max(R,z)>10.5){let $2=0.92*Math.min(Math.abs(S)>0.001?R/Math.abs(S):1e9,Math.abs(F)>0.001?z/Math.abs(F):1e9);I=E+S*$2,p=q+F*$2}let g=0,c=0,Z1=0;for(let $2 of[$[0],$[3]])for(let J2 of[$[2],$[5]])for(let E2 of[$[1],$[4]]){let y1=$2-I,I1=J2-p,y=y1*j+I1*P;g=Math.min(g,y),c=Math.max(c,y),Z1=Math.max(Z1,-(y1*S+I1*F)*Math.sin(G)+(E2-$[1])*Math.cos(G))}let v=1.08*Math.min(c-g,U?90:1e9)/Math.max(D,0.8),o=Z1/((0.47+K)*X),_=V||Math.max(M,v,Math.min(o,1.5*Math.max(v,40)*Math.max(1,0.75/X))),d=(O||$[4]-$[1])*Math.cos(G),t=Math.max(0,Z1-d),f=B-K*X,n=($2)=>Math.max(0,(0.5-f)*$2-d)/$2,X1=[(($2)=>Math.min(t/$2,n($2)))(_),n(_)];if(X1[0]>N){if(_=Math.max(M,Math.min(_,d/Math.max(0.05,0.5-f-Z))),n(_)>Z)f=Math.min(B+0.08,0.5-Z-d/_)}let F1=_*D,S1=Math.max(-F1/6,Math.min(F1/6,(g+c)/2)),x1=-f*_/Math.max(0.2,Math.sin(G));return{target:[I-S*x1+j*S1,$[1],p-F*x1+P*S1],extent:_,entrance:[I,p],width:c-g,roof:[...X1,n(_)]}}import*as o2 from"three";function G7([$,J,Y,U,D,X],B){let K=-U,V=Y,M=B($,J),O=D/2,Z=Math.max(2,Math.round(D/3.6)),N=[];for(let H=0;H<=Z;H++){let G=-O+0.15+(D-0.3)*H/Z;for(let S of[-1,1]){let F=S*(X/2-0.25),j=$+Y*G+K*F,P=J+U*G+V*F;N.push([j,Math.min(M,B(j,P)-0.03),P,G,F])}}return N}var D7={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},P3=48,Z3=0.9,o3=1.12,g6=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],I7=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],v6=[0.25,0.2,0.06,0.24,0.28,0.1],T0={...T1,bikeExtras:{value:1},bikeScale:{value:0.05}},x6=`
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
}`;function f6(){let $=[],J=[],Y=[],U=[];function D(H,G,S,F,j,P,E){let q=[H,G,S,F];for(let R of[0,1,2,0,2,3])$.push(...q[R]),J.push(...j),U.push(P),Y.push(...E?E[R]:[0,0])}D([-Z3,0,0],[Z3,0,0],[Z3,o3,0],[-Z3,o3,0],[0,0,1],0,[[-Z3,0],[Z3,0],[Z3,o3],[-Z3,o3]]);let X=0.31,B=1.01;D([X-0.02,B,-0.28],[X+0.02,B,-0.28],[X+0.02,B,0.28],[X-0.02,B,0.28],[0,1,0],1),D([X+0.02,B-0.025,-0.28],[X+0.02,B-0.025,0.28],[X+0.02,B+0.005,0.28],[X+0.02,B+0.005,-0.28],[1,0,0],1),D([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let K=0.47,V=0.79,M=0.8,O=0.99,Z=0.17;D([K,M,-Z],[V,M,-Z],[V,O,-Z],[K,O,-Z],[0,0,-1],3),D([V,M,Z],[K,M,Z],[K,O,Z],[V,O,Z],[0,0,1],3),D([V,M,-Z],[V,M,Z],[V,O,Z],[V,O,-Z],[1,0,0],3),D([K,M,Z],[K,M,-Z],[K,O,-Z],[K,O,Z],[-1,0,0],3),D([K,M,-Z],[K,M,Z],[V,M,Z],[V,M,-Z],[0,1,0],3);let N=new o2.InstancedBufferGeometry;return N.setAttribute("position",new o2.Float32BufferAttribute($,3)),N.setAttribute("normal",new o2.Float32BufferAttribute(J,3)),N.setAttribute("uv",new o2.Float32BufferAttribute(Y,2)),N.setAttribute("part",new o2.Float32BufferAttribute(U,1)),N}function y6($,J){let Y=[],U=[],D=[],X=[0.3,0.72,0.74],B=[0.17,0.55,0.47];for(let[V,M,O,Z,N,H]of $){let G=-Z,S=O,F=J(V,M),E=(h,v,o)=>[V+O*h+G*v,F+o,M+Z*h+S*v],q=(h)=>2.3+0.55*Math.cos(Math.PI*h/H),R=(h,v,o,_)=>{let d=[v[0]-h[0],v[1]-h[1],v[2]-h[2]],t=[o[0]-h[0],o[1]-h[1],o[2]-h[2]],f=[d[1]*t[2]-d[2]*t[1],d[2]*t[0]-d[0]*t[2],d[0]*t[1]-d[1]*t[0]],n=Math.hypot(...f)||1;if(f[1]<0)f.forEach((l,X1)=>f[X1]=-f[X1]);for(let l of[h,v,o])Y.push(...l),U.push(..._),D.push(f[0]/n,f[1]/n,f[2]/n)},z=(h,v,o,_,d)=>{R(h,v,o,d),R(h,o,_,d)},I=N/2,p=6,g=[...Array(7)].map((h,v)=>-H/2+H*v/6);for(let h=0;h<6;h++){let[v,o]=[g[h],g[h+1]];z(E(-I,v,q(v)),E(I,v,q(v)),E(I,o,q(o)),E(-I,o,q(o)),X)}let c=Math.max(2,Math.round(N/3.6)),Z1=G7([V,M,O,Z,N,H],J);for(let h=0;h<=c;h++){let v=-I+0.15+(N-0.3)*h/c;for(let o of[0,1]){let[,_,,,d]=Z1[2*h+o],t=_-F;z(E(v-0.045,d,t),E(v+0.045,d,t),E(v+0.045,d,q(d)),E(v-0.045,d,q(d)),B),z(E(v,d-0.045,t),E(v,d+0.045,t),E(v,d+0.045,q(d)),E(v,d-0.045,q(d)),B)}for(let o=0;o<6;o++){let[_,d]=[g[o],g[o+1]];z(E(v-0.04,_,q(_)-0.12),E(v+0.04,_,q(_)-0.12),E(v+0.04,d,q(d)-0.12),E(v-0.04,d,q(d)-0.12),B)}}for(let h of[-1,1]){let v=h*(H/2-0.25);z(E(-I,v,q(v)-0.2),E(I,v,q(v)-0.2),E(I,v,q(v)-0.02),E(-I,v,q(v)-0.02),B)}}let K=new o2.BufferGeometry;return K.setAttribute("position",new o2.Float32BufferAttribute(Y,3)),K.setAttribute("color",new o2.Float32BufferAttribute(U,3)),K.setAttribute("normal",new o2.Float32BufferAttribute(D,3)),K.computeBoundingSphere(),K}var u6=()=>new o2.ShaderMaterial({uniforms:T1,vertexColors:!0,side:o2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${$8}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function n3($){let J=Math.sin($*12.9898)*43758.5453;return J-Math.floor(J)}function _7($,J,Y,U){let D=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",X=new o2.Group;X.name="street-life",$.add(X);let B=null,K=!1,V=null,M=null,O=null,Z=null,N=!1,H=null,G="",S=()=>D?null:D7[X8.tier];function F(){if(K||B||!S())return;K=!0,fetch("art/environment/street-life.json").then((R)=>{if(!R.ok)throw Error("street-life");return R.json()}).then((R)=>{if(B=R,j(),H)q(...H)}).catch((R)=>{K=!1,console.warn("Street life",R)})}function j(){let R=[],z=[],I=[],p=[],g=[];for(let[o,_,d,t,f,n,l,X1,F1]of B.rows){let S1=v6[n]??0.25;for(let x1=0;x1<f;x1++){let $2=n3(X1*31.7+x1*7.13+o*0.01);if($2>l)continue;let J2=n3($2*91.3+x1),E2=n3(J2*57.1+X1),y1=o+d*x1*B.pitch+(E2-0.5)*0.08,I1=_+t*x1*B.pitch,y=F1+(J2-0.5)*0.32+(E2<0.08?Math.PI:0),g1=(J2-0.5)*0.24,f1=y1+Math.cos(F1)*g1,b1=I1+Math.sin(F1)*g1;R.push(f1),z.push(b1),I.push(Y(f1,b1)),p.push(y);let Q2=n3(X1*3.1+Math.floor(x1/6)*17.7),K2=Q2<S1,V1=K2?g6[Math.floor(Q2/S1*3)%3]:I7[Math.floor(J2*I7.length*0.999)];g.push(Math.round(V1[0]*255),Math.round(V1[1]*255),Math.round(V1[2]*255),K2||J2>0.62?255:0)}}V={px:Float32Array.from(R),pz:Float32Array.from(z),py:Float32Array.from(I),yaw:Float32Array.from(p),colour:Uint8Array.from(g),count:R.length},M=new Map;for(let o=0;o<V.count;o++){let _=Math.floor(V.px[o]/P3)+","+Math.floor(V.pz[o]/P3);if(!M.has(_))M.set(_,[]);M.get(_).push(o)}let c=f6(),Z1=D7.high.count,h=new o2.InstancedBufferAttribute(new Float32Array(Z1*4),4),v=new o2.InstancedBufferAttribute(new Uint8Array(Z1*4),4,!0);if(h.setUsage(o2.DynamicDrawUsage),v.setUsage(o2.DynamicDrawUsage),c.setAttribute("iPose",h),c.setAttribute("iColor",v),c.instanceCount=0,O=new o2.Mesh(c,new o2.ShaderMaterial({uniforms:T0,vertexShader:x6,fragmentShader:b6,side:o2.DoubleSide})),O.frustumCulled=!1,O.visible=!1,X.add(O),B.sheds.length)Z=new o2.Mesh(y6(B.sheds,Y),u6()),Z.layers.enable(2),X.add(Z);E()}function P(R){if(!B||N===R)return;N=R;for(let z of B.hide)for(let I of J)if(I.architecture?.replace(z,R))break}function E(){let R=S();if(Z)Z.visible=!!R;if(P(!!R),!R&&O)O.visible=!1;G="",U()}function q(R,z){H=[R.clone(),z];let I=S();if(!I){if(O?.visible)O.visible=!1,U();return}if(!B){F();return}let p=z/Math.max(320,innerHeight);if(T0.bikeScale.value=p,z>I.span||p>0.12){if(O.visible)O.visible=!1,U();return}T0.bikeExtras.value=I.extras&&z<260?1:0;let g=z*1.35+20,c=g*0.2,Z1=[Math.round(R.x/c),Math.round(R.z/c),Math.round(Math.log2(z)*4),I.count].join("/");if(Z1===G){if(!O.visible)O.visible=!0,U();return}G=Z1;let h=[],v=Math.floor((R.x-g)/P3),o=Math.floor((R.x+g)/P3),_=Math.floor((R.z-g)/P3),d=Math.floor((R.z+g)/P3);for(let X1=v;X1<=o;X1++)for(let F1=_;F1<=d;F1++){let S1=M.get(X1+","+F1);if(!S1)continue;for(let x1 of S1){let $2=Math.hypot(V.px[x1]-R.x,V.pz[x1]-R.z);if($2<g)h.push($2,x1)}}let t=[];for(let X1=0;X1<h.length;X1+=2)t.push(X1);if(t.length>I.count)t=t.sort((X1,F1)=>h[X1]-h[F1]).slice(0,I.count);let f=O.geometry,n=f.attributes.iPose,l=f.attributes.iColor;t.forEach((X1,F1)=>{let S1=h[X1+1];n.array.set([V.px[S1],V.py[S1],V.pz[S1],V.yaw[S1]],F1*4),l.array.set(V.colour.subarray(S1*4,S1*4+4),F1*4)}),f.instanceCount=t.length,n.clearUpdateRanges(),l.clearUpdateRanges(),n.addUpdateRange(0,t.length*4),l.addUpdateRange(0,t.length*4),n.needsUpdate=l.needsUpdate=!0,O.visible=t.length>0,U()}return N8(()=>{if(B)E();else F();if(H)q(...H)}),F(),{group:X,update:q,stats:()=>({loaded:!!B,bikes:V?.count||0,shown:O?.visible?O.geometry.instanceCount:0,sheds:B?.sheds.length||0})}}async function F$($,J,Y,U){let D=()=>$.isConnected,X=(Q)=>$.querySelector("#"+Q),B=X("orbit-status"),K=X("view"),V=X("view")?.querySelector(".sky-wash"),M=X("orbit-canvas"),O=X("place"),Z=U2.MathUtils.clamp,N=U2.MathUtils.degToRad,H=U2.MathUtils.radToDeg,G={clientWidth:0,clientHeight:0};function S(){G.clientWidth=K.clientWidth,G.clientHeight=K.clientHeight}S();let F=new URLSearchParams(location.search).get("pixel")==="1",j=window.CAMPUS,P=new Map([...window.PKU_BUILDINGS,...j.landscapes,...j.places].map((Q)=>[Q.id,Q])),E=new U2.Raycaster,q=new U2.Vector2,R;function z(Q){Y?.(!1,Q)}let I=(Q)=>j8(Q,{tries:2,onRetry:(k,r)=>console.warn("Retrying map data",r,k?.message||k)}),p=u2("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:G8}),g=[F0("art/3d/",p),I(()=>Y0()),u2("data/heritage-trees.json",{fetcher:G8}),u2("data/map-names.json",{fetcher:G8}),I(()=>Y0("art/tsinghua/")),F0("art/tsinghua/",T3("catalog")),T3("places"),u2("art/environment/scene.json?v=20261203s",{fetcher:G8}),u2("art/environment/water-tiles.json",{fetcher:G8}),I(()=>w5())],c=0,[Z1,h,v,o,_,d,t,f,n,l]=await Promise.all(g.map((Q)=>Q.then((k)=>{return U?.(30+Math.round(36*++c/g.length),"正在载入地形与道路"),k})));Promise.all([Z1.geometry,d.geometry]).then(J5);let X1=Z1.catalog,F1=d.catalog,S1=(Q,k)=>Q>=h.info.bounds[0]&&k>=h.info.bounds[1]&&Q<=h.info.bounds[2]&&k<=h.info.bounds[3],x1={...h,info:{...h.info,labels:[...h.info.labels,..._.info.labels]},height:(Q,k)=>S1(Q,k)?h.height(Q,k):_.height(Q,k),set:(Q,k)=>{h.set(Q,k),_.set(Q,k)}};for(let Q of t)if(!P.has(Q.id))P.set(Q.id,{...Q,campus:"thu"});for(let Q of o){let k=P.get(Q.id);P.set(Q.id,{...k,...Q,name:Q.guide?Q.name:k?.name||Q.name,aliases:[...new Set([...Q.aliases||[],Q.name,k?.name].filter(Boolean))]})}C7(P),P.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let $2={...L7,...P7(X1)};X1.models=X1.models.filter((Q)=>!$2[Q.id]);for(let Q of Object.keys($2))P.delete(Q);for(let[Q,k]of[[X1,h],[F1,_]])for(let r of Q.models){let E1=b0(r,k);r.origin[1]+=E1,r.bounds[1]+=E1,r.bounds[4]+=E1}try{R=await j8(()=>new U2.WebGLRenderer({canvas:M,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(Q){throw Object.assign(Error("WebGL initialization failed",{cause:Q}),{code:"graphics"})}A7(R.getContext());let J2=F&&new URLSearchParams(location.search).get("bake")==="1";if(J2)for(let Q of I3)Object.assign(p2(Q),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(J2)i3("high","override");R.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let E2=new U2.WebGLRenderTarget(1,1);X5((Q)=>{let k=R.getRenderTarget();R.setRenderTarget(E2);try{return R.compileAsync(Q,I1,y1)}finally{R.setRenderTarget(k)}});let y1=new U2.Scene;y1.background=new U2.Color(15197654);let I1=new U2.OrthographicCamera(-100,100,100,-100,0.1,1e4),y=new V0(I1,M);function g1(Q){y.mouseButtons.LEFT=Q?U2.MOUSE.ROTATE:U2.MOUSE.PAN,y.mouseButtons.RIGHT=U2.MOUSE.ROTATE,X("pan-mode").setAttribute("aria-pressed",String(!Q)),X("rotate-mode").setAttribute("aria-pressed",String(Q));let k=F?"拖动平移":Q?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",r=F?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";K.setAttribute("aria-label",(F?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?r:k+"。滚轮缩放。")),$.querySelector(".hint").textContent=k+"　/　滚轮缩放　/　点击建筑定位"}X("pan-mode").onclick=()=>g1(!1),X("rotate-mode").onclick=()=>g1(!0),g1(!1),y.minPolarAngle=N(25),y.maxPolarAngle=N(70),y.screenSpacePanning=!1,y.enableDamping=!1,y.rotateSpeed=0.65,y.zoomSpeed=1.05,y.zoomToCursor=!0;let f1=new Map([...X1.models,...F1.models].map((Q)=>[Q.id,Q]));for(let Q of P.values()){let k=Q.members?.map((r)=>f1.get(r)).filter(Boolean);if(k?.length)Q.bounds=[0,1,2].map((r)=>Math.min(...k.map((E1)=>E1.bounds[r]))).concat([3,4,5].map((r)=>Math.max(...k.map((E1)=>E1.bounds[r]))))}for(let Q of X1.models)if(!P.has(Q.id))P.set(Q.id,{id:Q.id,name:"未命名建筑 "+Q.id.split("/").pop(),district:"未命名建筑"});let b1=new Intl.Collator("zh-CN",{numeric:!0}),Q2=new Set(j.places.map((Q)=>Q.id)),K2=new Map;for(let Q of[...P.values()].sort((k,r)=>b1.compare(k.name,r.name))){let k=Q2.has(Q.id)?"校园地标":Q.district||"建筑";if(!K2.has(k)){let r=document.createElement("optgroup");r.label=k,K2.set(k,r)}K2.get(k).append(new Option(Q.name,Q.id))}if(K2.has("校园地标"))O.append(K2.get("校园地标"));for(let[Q,k]of K2)if(Q!=="校园地标")O.append(k);let V1=!1,l1=null,i1=0,Z2,M2,$1="",K1=!1,P1,u1,X2,H2,e1,W,A=X("place-card"),u=(Q,k)=>[39.992-k/111034.48,116.304+Q/85403.82];function W1(Q){let k=P.get(Q),r=f1.get(Q);if(r)return[r.origin[0],r.origin[2]];if(k?.bounds)return[(k.bounds[0]+k.bounds[3])/2,(k.bounds[2]+k.bounds[5])/2];if(k?.point)return k.point;let E1=L.anchor(k);return[E1.x,E1.z]}function B1(Q){let k=P.get(Q);if(!k){A.hidden=!0;return}let r=k.campus==="thu"||(k.district||"").startsWith("清华")?"清华大学":"北京大学",E1=Q2.has(k.id)?"校园地标":k.district||"建筑";X("place-kicker").textContent=E1.includes("清华")||E1.includes("北大")||E1==="校园地标"?E1+" · "+r:r+" · "+E1,X("place-name").textContent=k.name;let C1=R7(k.name,k.aliases),h1=k.heightNote?"高度 "+k.heightNote:C1.length?"又称 "+C1.join(" · "):"",d1=X("place-note");d1.textContent=h1,d1.hidden=!h1;let[l2,r2]=u(...W1(Q));A.dataset.coords=l2.toFixed(5)+", "+r2.toFixed(5);let g2=X("place-copy");g2.lastChild.textContent="复制坐标",g2.title=A.dataset.coords,A.hidden=!1}function e(Q){if(Q===$1&&A.hidden===!Q)return;if($1=Q,O.value=Q,B1(Q),Q)a(Q)}function D1(){try{let Q=JSON.parse(localStorage.getItem("campus-recent-places-v1")||"[]");return Array.isArray(Q)?Q.filter((k)=>typeof k==="string"):[]}catch{return[]}}function a(Q){try{localStorage.setItem("campus-recent-places-v1",JSON.stringify([Q,...D1().filter((k)=>k!==Q)].slice(0,5)))}catch{}}X("place-close").onclick=()=>{e(""),A2(),M1(),clearTimeout(M2),M2=setTimeout(n1,100)},X("place-locate").onclick=()=>{if($1)b2($1)},X("place-sun").onclick=()=>{let Q=X("env-button");if(Q.getAttribute("aria-expanded")!=="true")Q.click()},X("place-copy").onclick=async()=>{let Q=X("place-copy"),k=Q.lastChild;try{await navigator.clipboard.writeText(A.dataset.coords),k.textContent="已复制"}catch{k.textContent=A.dataset.coords}clearTimeout(Q._reset),Q._reset=setTimeout(()=>{k.textContent="复制坐标"},1800)},new ResizeObserver(()=>{$.style.setProperty("--place-card-h",(A.hidden?0:A.offsetHeight)+"px")}).observe(A);let o1=new U2.Group;y1.add(o1);let z1=o0(R),O1=E0(y1,[...h.info.trees,..._.info.trees,...f.extraTrees||[],...f.streetTrees||[],...f.avenueTrees||[]],M1,x1.height,f.forms,()=>G1.invalidate(),X8.tier==="low"?new Set(f.streetTrees||[]):new Set,f.hedges||[]),G1=A5(y1,R,O1,f,x1.height,M1,()=>{clearTimeout(M2),M2=setTimeout(n1,180)},X,D),B2={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(Q)=>H2?.top(Q)},L=v5(P,f1,Q2,x1,b2,X("pins"),M),w=()=>200/I1.zoom,m=m0(R,n,M1),T=F7({onLost(){if(delete M.dataset.ready,cancelAnimationFrame(i1),i1=0,m.stop(),X8.source!=="override"){let Q=I3.indexOf(X8.tier);if(Q>0)i3(I3[Q-1],"recovery")}z("context")},onRestored(){delete M.dataset.ready,z1.invalidate(),G1.invalidate(),M1()},onGiveUp:()=>z("graphics")});if(J2)window.__bake={look:(Q,k,r)=>D2(new U2.Vector3(Q,0,k),45,30,r),ready:()=>K1&&Boolean(M.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:R,scene:y1,camera:I1,controls:y,env:G1,frames:z1,drawScene:(Q)=>x(Q),render:()=>k1(),motion:(Q)=>{R1=Q}};for(let Q of["input","change"])$.addEventListener(Q,()=>z1.invalidate(),!0);function x(Q){let k=w(),r=k>900,{farDetail:E1}=p2(),C1=r&&(E1===0||k>1500&&E1<2),h1=!C1?1:E1===0&&k>1500?4:2;h.merge(r,h1),_.merge(r,h1),O1.coarse(C1),X2?.setWide(r),W?.setWide(r),P1?.setWide(r),u1?.setWide(r),G1.focus(y.target,I1);let d1=k>=350;if(d1)P1?.shadowPass(!0),u1?.shadowPass(!0);try{G1.renderShadow(z1.damageDraw)}finally{if(d1)P1?.shadowPass(!1),u1?.shadowPass(!1)}R.render(y1,Q)}function N1(){if(K1&&V1&&D()&&!i1)i1=requestAnimationFrame(k1)}let L1=0,Y1=[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")],s=new Uint8Array(4096);function q1(){let Q=R.getContext();if(!Q||R.getRenderTarget())return;let k=M.getBoundingClientRect(),r=R.getPixelRatio();for(let E1 of Y1){let C1=E1.getBoundingClientRect();if(!C1.width||C1.bottom<k.top||C1.top>k.bottom||C1.right<k.left||C1.left>k.right)continue;let h1=Math.min(32,Math.max(1,Math.round(C1.width*r))),d1=Math.min(32,Math.max(1,Math.round(C1.height*r))),l2=Math.round((C1.left-k.left+C1.width/2)*r-h1/2),r2=Math.round((k.bottom-C1.bottom+C1.height/2)*r-d1/2);try{Q.readPixels(Math.max(0,l2),Math.max(0,r2),h1,d1,Q.RGBA,Q.UNSIGNED_BYTE,s)}catch{return}let g2=0,v2=0,T2=0;for(let E8=0;E8<h1*d1*4;E8+=16){let h8=(s[E8]*0.299+s[E8+1]*0.587+s[E8+2]*0.114)/255;g2+=h8,v2+=h8*h8,T2++}let Q8=g2/T2,W8=Math.sqrt(Math.max(0,v2/T2-Q8*Q8)),Z8=Q8<0.64&&(Q8>0.1||W8>0.06);if(window.__orbit)(window.__orbit.chrome??={})[E1.className.split(" ")[0]]={mean:+Q8.toFixed(3),sd:+W8.toFixed(3),dense:Z8};if(E1.dataset.backdrop==="dense"!==Z8)if(Z8)E1.dataset.backdrop="dense";else delete E1.dataset.backdrop}}function M1(){z1.invalidate(),N1()}M1.damage=(Q)=>{z1.damage(Q),N1()};function k1(){if(i1=0,!D())return;if(!T.canDraw(R.getContext()))return;let Q=h.thematic,k=p2(),r=K1&&!J2&&X8.tier!=="low"&&Q.envPhysical.value&&Q.water.value&&Q.envIce.value<0.5&&w()<850&&m.eligible(I1)?1-U2.MathUtils.smoothstep(w(),600,850):0,E1=z1.capture(I1,(g2)=>{x1.set("waterMask",!0),T1.envHeightMask.value=1;try{x(g2)}finally{x1.set("waterMask",!1),T1.envHeightMask.value=0}},1,k.msaa,r>0?m.reach(I1):0),C1=performance.now();if(m.present(I1,E1,r),B2.center=y.target,L.render(I1,K,w(),$1,B2),!R1&&C1-L1>280)L1=C1,q1();if(!M.dataset.ready)M.dataset.ready="true",B.textContent="",Y?.(!0),Z5();if(B2.coordinates){let{x:g2,z:v2}=y.target,[T2,Q8,W8,Z8]=_.info.bounds,E8=g2>=T2&&g2<=W8&&v2>=Q8&&v2<=Z8;X("ground-readout").textContent=(116.304+g2/85403.82).toFixed(5)+"° E　"+(39.992-v2/111034.48).toFixed(5)+"° N"+(E8?"　地形约 "+(x1.height(g2,v2)+x1.info.datum).toFixed(1)+" m":"")}let h1=H(y.getAzimuthalAngle()),d1=90-H(y.getPolarAngle()),l2=H(Math.atan2(Math.sin(N(h1)),Math.sin(N(d1))*Math.cos(N(h1))));X("north").style.transform="rotate("+l2+"deg)";{let g2=X("angle"),v2=Math.round(d1)+"°";if(g2.value!==v2)g2.value=v2,g2.setAttribute("aria-label","俯角 "+v2),g2.title="俯角 "+v2+"（视线与地面的夹角）"}let r2=F?"":(0.12+0.88*U2.MathUtils.smoothstep(w(),220,1500)).toFixed(2);if(V&&V.style.opacity!==r2)V.style.opacity=r2;M.dataset.azimuth=h1.toFixed(2),M.dataset.pitch=d1.toFixed(2),M.dataset.span=w().toFixed(2)}let R1=!1,m1;function U1(){if(!K1||!V1||!D()||Z2)return;Z2=setTimeout(()=>{if(Z2=0,!D())return;I1.updateMatrixWorld();let Q=w()/Math.max(1,G.clientHeight),k=(G.clientWidth+G.clientHeight)*Q;for(let r of[h,_])r.detail(Q,y.target,k);X2?.detail(Q),P1?.update(I1,G,w(),$1),u1?.update(I1,G,w(),$1),H2?.update(I1,G,w()),O1.update(y.target,w(),{azimuth:y.getAzimuthalAngle(),pitch:Math.PI/2-y.getPolarAngle(),aspect:I1.right/I1.top}),e1?.update(y.target,w())},R1?150:85)}function n1(){if(!D())return;let Q=new URLSearchParams;if(G1.write(Q),$1)Q.set("place",$1);if(X8.source==="override")Q.set("quality",X8.tier);Q.set("at",[y.target.x,y.target.y,y.target.z].map((r)=>r.toFixed(1)).join(",")),Q.set("orbit",[H(y.getAzimuthalAngle()),90-H(y.getPolarAngle()),w()].map((r)=>r.toFixed(1)).join(",")),history.replaceState(null,"","#"+Q),J?.();let k=X("pixel-link");if(k.setAttribute("data-camera-link",""),k.href="index.html?pixel=1#"+Q,X("atlas-link").href="pixel.html#"+Q,F)$.querySelector("nav [data-resume=orbit]").href="index.html#"+Q}function A2(){if(l1)l1=null,O1.cut(null)}function w1(){if(l1&&($1!==l1.id||w()>320||Math.hypot(y.target.x-l1.tx,y.target.z-l1.tz)>45))A2();l0(I1,y,_.info.bounds),N1(),U1(),clearTimeout(M2),M2=setTimeout(n1,220)}y.addEventListener("change",w1);function D2(Q,k,r,E1,C1=20){y.maxPolarAngle=N(90-C1);let h1=N(F?45:k),d1=N(F?30:Z(r,C1,65)),l2=3600;y.target.copy(Q),I1.position.set(Q.x+l2*Math.sin(h1)*Math.cos(d1),Q.y+l2*Math.sin(d1),Q.z+l2*Math.cos(h1)*Math.cos(d1)),I1.zoom=Z(200/E1,y.minZoom,y.maxZoom),I1.updateProjectionMatrix(),y.update(),w1()}let F2=new U2.Vector2;function G2(){if(!D())return;let{clientWidth:Q,clientHeight:k}=G,r=Q/k;I1.left=-100*r,I1.right=100*r,I1.top=100,I1.bottom=-100,y.minZoom=200/Math.max(5700,6000/r),y.maxZoom=50;let E1=p2(),C1=F?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,E1.maxDpr,Math.sqrt(E1.pixelBudget/(Q*k)));M.style.imageRendering=F?"pixelated":"auto";let h1=R.getSize(F2);if(R.getPixelRatio()!==C1||h1.x!==Q||h1.y!==k)R.setPixelRatio(C1),R.setSize(Q,k,!1);z1.invalidate(),I1.updateProjectionMatrix(),w1()}y.addEventListener("start",()=>{if(clearTimeout(m1),R1)return;R1=!0,$.classList.add("manipulating"),H2?.motion(!0),G1.motion(!0)}),y.addEventListener("end",()=>{clearTimeout(m1),m1=setTimeout(()=>{if(R1=!1,$.classList.remove("manipulating"),H2?.motion(!1),G1.motion(!1),!D())return;U1(),N1()},360)});let q2=null,s1=null,t1=null,z2=()=>{return q2??=[...h.info.trees,..._.info.trees,...f.extraTrees||[],...f.streetTrees||[],...f.avenueTrees||[]].map(([,Q,k,r])=>{let E1=x1.height(Q,k);return[Q,k,E1+8.3*r,E1+2.6*r,3.4*r]}),s1??=t8.flatMap((Q)=>Q.replaces.map((k)=>f1.get(k)).filter(Boolean).map((k)=>({id:k.id,bounds:k.bounds}))),{boxes:s1,trees:q2}},m2=null,M8=null;function x2(Q){if(m2)return m2[Q]||null;M8??=u2("data/building-fronts.json").then((k)=>{if(m2=k,t1&&$1===t1.id&&t1.view?.equals(I1.position)&&I1.zoom===t1.zoom)b2(t1.id)},()=>{m2={}});return}function f2(Q,k,r){if(!k||K.clientWidth>=K.clientHeight)return{};if(Q)return Q.roof?{roof:Q.roof,over:0,...Q.near?{least:Q.near}:{}}:{};return r<=C0+1?{roof:0.25,over:0.2}:{}}function b2(Q){if(Q==="thu/avenue"){k2("avenue");return}let k=P.get(Q),r=k?.bounds?k.members.map((T8)=>f1.get(T8)).filter(Boolean):null,E1=f1.get(Q)||(r?{bounds:k.bounds}:null);if(!k)return;e(Q),t1=null,A2();let C1=t8.find((T8)=>T8.place===Q&&T8.at),h1,d1;if(E1)d1=E1.bounds,h1=r?new U2.Vector3((d1[0]+d1[3])/2,d1[1],(d1[2]+d1[5])/2):new U2.Vector3(...E1.origin);else if(C1){let[T8,f8]=C1.at,o8=x1.height(T8,f8),S8=C1.radius;h1=new U2.Vector3(T8,o8+1,f8),d1=[T8-S8*0.7,o8,f8-S8*0.7,T8+S8*0.7,o8+Math.max(3,Math.min(10,S8*0.6)),f8+S8*0.7]}else h1=L.anchor(k),d1=[h1.x-3,h1.y-0.5,h1.z-3,h1.x+3,h1.y+3,h1.z+3];let l2=Math.max(0.95,K.clientWidth/K.clientHeight),r2=Math.hypot(d1[3]-d1[0],d1[5]-d1[2]),g2=d1[4]-d1[1],v2=Math.max(22,1.24*r2/l2,1.2*(r2*0.48+g2*0.85));if(!E1&&!C1)v2=Q==="relation/21716245"?320:135;let T2=D0(Q)||(r?.length?D0(r[0].id):null);if(T2?.phone&&K.clientWidth<K.clientHeight)T2={...T2,...T2.phone};let Q8=!T2&&E1&&!r?x2(Q):null,W8=T2?T2.azimuth:Q8?Q8[2]:E1||C1?0:H(y.getAzimuthalAngle()),Z8=T2?T2.tilt:E1||C1?C0:Math.min(45,90-H(y.getPolarAngle())),E8=T2?.look||T2?.front||(Q8?Q8.slice(0,2):null);if(T2)v2=Math.max(v2,30);if(T2?.extent)v2=T2.extent;let h8=h1;if((E1||C1)&&!F){let T8=[P1?.surfaces(),u1?.surfaces()].filter(Boolean);t1=T8.length<2||Q8===void 0?{id:Q}:null;let f8=N7({meshes:T8,...z2()},(d1[0]+d1[3])/2,(d1[2]+d1[5])/2,Math.min(260,Math.max(90,v2*1.6)),new Set([Q,...(r||[]).map((n8)=>n8.id)])),o8=!!(T2||Q8);if(!o8&&E1)W8=(d1[3]-d1[0]>=d1[5]-d1[2]?[0,180]:[-90,90]).map((p8)=>[p8,F3(f8,d1,p8,Z8,!1)+(p8===0||p8===-90?0:0.04)]).sort((p8,M3)=>p8[1]-M3[1])[0][0];let S8=T2?.tilt<l3,r8=S8?{azimuth:W8,pitch:Math.max(L0,Z8)}:M7(f8,d1,W8,Z(Z8,l3,d3),{turn:!0,maxPitch:d3,turnLimit:T2?30:o8?45:90,trees:!o8,entrance:E8});if(Math.abs(r8.azimuth-W8)>20)E8=null;W8=r8.azimuth,Z8=r8.pitch;let w8=O2(),U8=U7(d1,W8,Z8,{entrance:E8,aspect:K.clientWidth/K.clientHeight,free:w8.free,shift:(w8.bottom-w8.top)/2/w8.height,extent:T2?.extent||0,least:T2?30:22,low:T2?.low,wall:T2?.wall,...f2(T2,E1&&!r,Z8)});if(window.__orbit)window.__orbit.focus={id:Q,azimuth:W8,pitch:Z8,...U8};v2=U8.extent,h8=new U2.Vector3(...U8.target);let N3=T2?.look?T2.front:U8.entrance;B2.focusPin=T2?.front?{id:Q,pt:new U2.Vector3(N3[0],d1[4]+1.3,N3[1])}:null;let L3=F3(f8,d1,W8,Z8,!0,U8.entrance);if(S8||L3-F3(f8,d1,W8,Z8,!1,U8.entrance)>0.05){let n8=N(W8);l1={id:Q,x:U8.entrance[0],z:U8.entrance[1],dx:Math.sin(n8),dz:Math.cos(n8),r:S8?Z(0.45*U8.extent*K.clientWidth/K.clientHeight,4,40):Z(0.3*U8.width,4,14),tx:U8.target[0],tz:U8.target[2],...S8?{back:6}:{},length:Z((S8?20:16)/Math.tan(N(Z8)),25,S8?80:60)},O1.cut(l1)}}if(D2(h8,W8,Z8,v2,Math.min(l3,Z8)),t1)t1.view=I1.position.clone(),t1.zoom=I1.zoom}let _8=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],b8=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],H1=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],_1=()=>K.clientWidth<K.clientHeight||K.clientHeight<600;function O2(){let Q=K.getBoundingClientRect(),k=0,r=0;for(let E1 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let C1=E1.getBoundingClientRect();if(!C1.height||C1.bottom<Q.top||C1.top>Q.bottom)continue;if((C1.top+C1.bottom)/2-Q.top<Q.height/2){if(!E1.matches(".location")||_1()&&C1.width>0.35*Q.width)k=Math.max(k,C1.bottom-Q.top)}else r=Math.max(r,Q.bottom-C1.top)}if(!A.hidden){let E1=A.getBoundingClientRect(),C1=parseFloat(getComputedStyle(A).translate.split(" ")[1])||0;if(E1.height&&E1.width>0.5*Q.width)r=Math.max(r,Q.bottom-(E1.top-C1)+10)}return{height:Q.height,top:k,bottom:r,free:Z((Q.height-k-r)/Q.height,0.45,1)}}function _2(Q,{pitch:k,from:r,to:E1,prefer:C1,side:h1,cost:d1,depth:l2=1.06}){let r2=K.clientWidth/K.clientHeight,g2=N(k),v2=null,{height:T2,top:Q8,bottom:W8,free:Z8}=O2();for(let r8=r;r8<=E1;r8+=5){let w8=N(r8),U8=[Math.sin(w8)*Math.cos(g2),Math.sin(g2),Math.cos(w8)*Math.cos(g2)],N3=[Math.cos(w8),-Math.sin(w8)],L3=[U8[1]*-Math.sin(w8),U8[2]*Math.cos(w8)-U8[0]*-Math.sin(w8),-U8[1]*Math.cos(w8)],n8=1/0,p8=-1/0,M3=1/0,j3=-1/0;for(let[w0,g0]of Q){let v0=w0*N3[0]+g0*N3[1],x0=w0*L3[0]+g0*L3[2];n8=Math.min(n8,v0),p8=Math.max(p8,v0),M3=Math.min(M3,x0),j3=Math.max(j3,x0)}let z0=Math.max((j3-M3)*l2/Z8,(p8-n8)*h1/r2),k0=z0*(1+d1*Math.abs(r8-C1));if(!v2||k0<v2.cost)v2={a:r8,cost:k0,extent:z0,cx:(n8+p8)/2,cy:(M3+j3)/2,xs:N3,up:L3}}let{xs:E8,up:h8,cx:T8}=v2,f8=v2.cy+(Q8-W8)/2/T2*v2.extent,o8=E8[0]*h8[2]-E8[1]*h8[0],S8=new U2.Vector3((T8*h8[2]-E8[1]*f8)/o8,0,(E8[0]*f8-T8*h8[0])/o8);D2(S8,v2.a,k,v2.extent)}function I2(){if(e(""),_1()){_2([...b8,...H1],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let Q=K.clientWidth/K.clientHeight;_2(_8,{pitch:59,from:-40,to:50,prefer:10,side:Q<1?1.1:1.04,cost:Q<1?0.001:0.003})}function R2(){let Q=new URLSearchParams(location.hash.slice(1)),k=$2[Q.get("place")]||Q.get("place"),r=E7(location.hash);if(r)i3(r,"override"),X8.source="override";if(Q.get("detail")==="lean"||Q.get("detail")==="full")O7(Q.get("detail")==="lean");G1.restore(Q);let E1=Q.get("at")?.split(",").map(Number),C1=Q.get("orbit")?.split(",").map(Number);if(E1?.length===3&&C1?.length===3&&[...E1,...C1].every(Number.isFinite)&&C1[2]>0){e(P.has(k)?k:""),D2(new U2.Vector3(Z(E1[0],_.info.bounds[0],_.info.bounds[2]),Z(E1[1],-10,100),Z(E1[2],_.info.bounds[1],_.info.bounds[3])),C1[0],C1[1],C1[2],Z(C1[1],L0,20));return}if(Q.get("view")==="avenue"){k2("avenue");return}if(Q.get("view")==="thu"){k2("thu");return}if(Q.get("view")==="pku"){k2("pku");return}if(Q.get("view")==="all"){I2();return}if(P.has(k)){b2(k);return}I2()}function k2(Q){if(e(""),Q==="all"){I2();return}if(Q==="avenue"){D2(new U2.Vector3(575,0,-950),0,64,Math.max(3470,850*K.clientHeight/K.clientWidth));return}if(_1()){let k=K.clientWidth<K.clientHeight;if(Q==="thu")_2(H1,{pitch:55,from:-25,to:25,prefer:10,side:k?0.92:1.06,cost:0.002});else _2(b8,{pitch:k?60:55,from:-10,to:40,prefer:20,side:k?0.8:1.1,cost:0.002});return}if(Q==="thu")D2(new U2.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*K.clientHeight/K.clientWidth));else D2(new U2.Vector3(-130,0,0),38,53,Math.max(1680,2540*K.clientHeight/K.clientWidth))}X("campus-view").onchange=(Q)=>{k2(Q.target.value),Q.target.value=""},h.onChange(M1),_.onChange(M1),y1.add(h.mesh,_.mesh);let d2=0;function e2(){if(d2++,U?.(d2===2?96:85,d2===2?"正在绘制首帧":"正在组装校园建筑"),d2===2){if(G1.invalidate(),K1=!0,t1&&$1===t1.id&&t1.view?.equals(I1.position)&&I1.zoom===t1.zoom)b2(t1.id)}U1(),M1()}if(P1=P0(o1,Z1,M1,e2,z,h.thematic,"art/3d/",D,(Q)=>P.get(Q)?.name),u1=P0(o1,d,M1,e2,z,_.thematic,"art/tsinghua/",D,(Q)=>P.get(Q)?.name),H2=X7(o1,[{campus:"pku",models:X1.models,architecture:P1},{campus:"thu",models:F1.models,architecture:u1}],x1.height,M1,()=>G1.recast()),e1=_7(y1,[{campus:"pku",architecture:P1},{campus:"thu",architecture:u1}],x1.height,M1),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:P1,thuArchitecture:u1,landmarks:H2,streetLife:e1,scene:y1,camera:I1,terrain:x1.height,catalogs:[X1,F1]};X2=g5(y1,h,M1,x1.height,l,_.thematic);let L8=K5();W=H5(y1,_,L8,M1),W5(X2.roads,x1.height,_.info.bounds,_,V5(),M1);let C=M5(y1,x1.height,N5(),M1),b=G5(y1,x1.height,U5(),M1);if(window.__iso)Object.assign(window.__iso,{cityBlocks:C,cityTrees:b});Promise.allSettled([l.heavy,L8,O1.loaded]).then($5);let i,J1=new Promise((Q)=>{i=Q});Promise.all([k3,J1]).then(()=>{let Q=[P1,u1].filter((k)=>k.inView(I1)).map((k)=>k.requestAppearance());return Promise.allSettled(Q)}).then(t0),U?.(74,"正在组装校园建筑");{let Q=new U2.WebGLRenderTarget(1,1);R.setRenderTarget(Q),R.compileAsync(y1,I1).catch(()=>{}).finally(()=>Q.dispose()),R.setRenderTarget(null)}let v1=X("zone-legend"),j1=X("zone-list"),c1=[[h,X2.data.districts],[_,_.info.districts]].flatMap(([Q,k])=>k.map((r,E1)=>{let C1=[1,3,5].map((d1)=>parseInt(r.color.slice(d1,d1+2),16)/255);Q.thematic.zoneColors.value[E1].set(...C1);let h1=document.createElement("button");return h1.type="button",h1.textContent=r.name,h1.style.setProperty("--zone",r.color),j1.append(h1),h1.setAttribute("aria-pressed","false"),h1.onclick=()=>{j1.querySelectorAll("button").forEach((T2)=>T2.setAttribute("aria-pressed",String(T2===h1))),h.set("activeZone",-1),_.set("activeZone",-1),Q.set("activeZone",E1+1),e("");let[d1,l2,r2,g2]=r.bounds,v2=new U2.Vector3((d1+r2)/2,x1.height(...r.center),(l2+g2)/2);D2(v2,0,64,Math.max((r2-d1)*K.clientHeight/K.clientWidth,g2-l2)*1.28+35)},{name:r.name,pt:new U2.Vector3(r.center[0],x1.height(...r.center)+2,r.center[1])}}));function C2(){x1.set("activeZone",0),j1.querySelectorAll("button").forEach((Q)=>Q.setAttribute("aria-pressed","false")),I2()}X("drive-arrows").onchange=(Q)=>{X2.guide.visible=Q.target.checked,W.guide.visible=Q.target.checked,M1()},X("zone-all").onclick=C2,X("districts").onchange=(Q)=>{let k=Q.target.checked;if(v1.hidden=!k,x1.set("districtView",k),B2.zones=k?c1:null,k)C2();B8(),M1()};let Y2=new U2.BufferGeometry,P2=[];for(let[Q,k]of v.points)P2.push(Q,x1.height(Q,k)+0.15,k);Y2.setAttribute("position",new U2.Float32BufferAttribute(P2,3));let w2=new U2.Points(Y2,new U2.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));w2.visible=!1,w2.renderOrder=3,y1.add(w2),new ResizeObserver(()=>{S(),G2()}).observe(K),N8(()=>{G2(),U1(),M1()});function S2(Q,k=0){D2(y.target.clone(),H(y.getAzimuthalAngle())+Q,90-H(y.getPolarAngle())+k,w(),90-H(y.maxPolarAngle))}function V2(Q){I1.zoom=Z(I1.zoom*Q,y.minZoom,y.maxZoom),I1.updateProjectionMatrix(),y.update(),w1()}O.onchange=()=>{let Q=O.value;if(X("find-place").value)X("find-place").value="",W3();Q?b2(Q):I2()},X("fit").onclick=I2,X("north").onclick=()=>S2(-H(y.getAzimuthalAngle())),X("plus").onclick=()=>V2(1.35),X("minus").onclick=()=>V2(0.7407407407407407),X("turn-left").onclick=()=>S2(-45),X("turn-right").onclick=()=>S2(45);let J8=X("map-layers"),C8=X("layers-button"),n2;function O8(Q){if(v3(J8,C8,Q),!Q)return;let k=P.get($1),r=X("place-evidence");if(r.replaceChildren(),!k?.source)return;n2??=fetch("data/appearance-references.json").then((E1)=>{if(!E1.ok)throw Error(E1.status);return E1.json()}).catch(()=>{return n2=null,{}}),n2.then((E1)=>{let C1=E1[k.id];if(!C1||$1!==k.id||J8.hidden||!r.isConnected)return;let h1=document.createElement("p");if(h1.textContent=C1.note+" ",C1.url){let d1=document.createElement("a");d1.href=C1.url,d1.target="_blank",d1.rel="noreferrer",d1.textContent="复核资料",h1.append(d1)}r.querySelector("[data-appearance]")?.remove(),h1.dataset.appearance="",r.append(h1)}),r.append(document.createTextNode(k.name+(k.heightNote?" · "+k.heightNote:"")+"。"+(k.formNote||"")+" "));for(let[E1,C1]of[[k.source,"位置来源"],[k.guide,k.heightNote?"标高依据":"校方导览"],[k.formSource,"立面资料"]]){if(!E1||!/^https?:/.test(E1))continue;let h1=document.createElement("a");h1.href=E1,h1.target="_blank",h1.rel="noreferrer",h1.textContent=C1,r.append(h1," ")}}C8.onclick=()=>O8(C8.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(Q)=>{if(!J8.hidden&&!J8.contains(Q.target)&&!C8.contains(Q.target)&&!(g3()&&Q.target.closest("#orbit-canvas,#pins"))&&!Q.target.closest(".zoom,.orientation"))O8(!1)}),C8.addEventListener("keydown",(Q)=>{if(Q.key==="Escape")O8(!1)}),J8.addEventListener("keydown",(Q)=>{if(Q.key==="Escape")O8(!1),C8.focus()});function B8(){let Q=Number(X("basemap").value),k=Q===0,r=k&&!B2.contours;X("terrain-note").hidden=!B2.contours,B2.flat=!r,G1.physical(r&&!X("districts").checked&&!J8.querySelector("[data-layer=canopyHeights]").checked&&!J8.querySelector("[data-layer=compareWater]").checked),x1.set("baseline",Q),o1.visible=r;let E1=J8.querySelector("[data-layer=roads]").checked;if(X2.roads.visible=k&&E1,W.roads.visible=r&&E1,X2.sports.visible=k,W.sports.visible=r,O1.group.visible=r&&X("trees").checked,X("trees").disabled=!r,X("outline-control").hidden=k,X("baseline-credit").hidden=k,X("raster-credit").hidden=k,X("raster-credit").textContent=Q===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",Q===3)X("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(Q===1)X("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(Q===2)X("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";M1()}X("source-photo").addEventListener("click",()=>{let{x:Q,z:k}=y.target,r=Math.max(55,Math.min(650,w()*0.54)),E1=[116.304+(Q-r)/85403.82,39.992-(k+r)/111034.48,116.304+(Q+r)/85403.82,39.992-(k-r)/111034.48],C1=new URLSearchParams({bbox:E1.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});X("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+C1}),X("imagery-link").addEventListener("click",()=>{let{x:Q,z:k}=y.target,r=new URL("https://www.arcgis.com/apps/mapviewer/index.html");r.search=new URLSearchParams({basemap:"satellite",center:[116.304+Q/85403.82,39.992-k/111034.48].map((E1)=>E1.toFixed(6)).join(","),level:"18"}),X("imagery-link").href=r.href}),X("basemap").onchange=B8,X("outlines").onchange=(Q)=>{x1.set("outlines",Q.target.checked),M1()},X("trees").onchange=B8,X("name-density").onchange=(Q)=>{B2.density=Q.target.value,M1()},X("history-trees").onchange=(Q)=>{w2.visible=Q.target.checked,X("history-legend").hidden=!w2.visible,M1()},X("coordinates").onchange=(Q)=>{B2.coordinates=Q.target.checked,X("ground-readout").hidden=!Q.target.checked,X("map-centre").hidden=!Q.target.checked,M1()},X("laser-points").onchange=(Q)=>{B2.laser=Q.target.checked,M1()};for(let Q of J8.querySelectorAll("[data-layer]"))Q.onchange=()=>{let k=Q.dataset.layer;if(x1.set(k,Q.checked),k==="roads")X2.roads.visible=Q.checked&&Number(X("basemap").value)===0,W.roads.visible=X2.roads.visible&&!B2.contours;if(k==="contours")B2.contours=Q.checked,X("height-legend").hidden=!Q.checked,B8();if(k==="canopyHeights"||k==="compareWater")B8();if(k==="canopyHeights")X("canopy-legend").hidden=!Q.checked;if(k==="compareWater")X("water-legend").hidden=!Q.checked;M1()};X("contour-step").onchange=(Q)=>{B2.interval=Number(Q.target.value),x1.set("interval",B2.interval),J8.querySelector("[data-layer=contours]").checked=!0,x1.set("contours",!0),B2.contours=!0,X("height-legend").hidden=!1,B8(),M1()};let V8=X("find-place"),d8=[...O.options].filter((Q)=>Q.value),X3=new Map(d8.map((Q)=>[Q.value,Q])),r1=(Q)=>!!t8.find((k)=>k.place===Q||k.replaces.includes(Q)||k.clip?.model===Q)||!!P.get(Q)?.members?.some((k)=>t8.some((r)=>r.replaces.includes(k))),c2=T7(d8.map((Q)=>P.get(Q.value)||{id:Q.value,name:Q.textContent}),{landmark:r1,featured:(Q)=>Q2.has(Q.id)||!!Q.major,locate:(Q)=>{let k=f1.get(Q.id),r=k?k.origin:L.anchor(Q);return k?[r[0],r[2]]:[r.x,r.z]}}),l8=(Q,k,r)=>{let E1=!1;for(let C1=0,h1=Q.length-1;C1<Q.length;h1=C1++){let[d1,l2]=Q[C1],[r2,g2]=Q[h1];if(l2>r!==g2>r&&k<(r2-d1)*(r-l2)/(g2-l2)+d1)E1=!E1}return E1},Y3=()=>{let{x:Q,z:k}=y.target;return{campus:l8(H1,Q,k)?"thu":"pku",at:[Q,k]}},Y8={thu:"清华",pku:"北大"},q8=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),s2=X("place-matches"),e8=new Map(d8.map((Q)=>[Q,Q.parentElement])),S3=!1;function R0(Q){if(!Q)return;if(V8.value="",s2.hidden=!0,W3(),b2(Q.value),V8.blur(),s2.contains(document.activeElement))K.focus({preventScroll:!0})}function W3(){let Q=V8.value.trim().toLowerCase(),k=Y3(),r=Q?c2(Q,k).map((C1)=>X3.get(C1.id)):d8,E1=Q?[]:D1().map((C1)=>X3.get(C1)).filter(Boolean);if(!s2.hidden)s2.hidden=!Q&&!E1.length;if((Q||E1.length)&&document.activeElement===V8){s2.replaceChildren();let C1=new Map;if(!Q)C1.set("最近",E1);for(let h1 of Q?r.slice(0,8):[]){let d1=P.get(h1.value)?.campus==="thu"?"thu":"pku",l2=e8.get(h1).label,r2=d1===k.campus||l2.includes(Y8[d1])?l2:l2+" · "+Y8[d1];if(!C1.has(r2))C1.set(r2,[]);C1.get(r2).push(h1)}for(let[h1,d1]of C1){let l2=document.createElement("div");l2.className="match-section",l2.setAttribute("role","presentation"),l2.textContent=h1,s2.append(l2);for(let r2 of d1){let g2=document.createElement("button");g2.type="button",g2.title=r2.textContent,g2.setAttribute("aria-label",r2.textContent+"，"+h1);let v2=document.createElement("i"),T2=document.createElement("span"),Q8=document.createElement("b");v2.className="match-glyph",v2.setAttribute("aria-hidden","true"),v2.innerHTML=c0(r2.textContent,e8.get(r2).label),Q8.textContent=r2.textContent,T2.append(Q8),g2.append(v2,T2),g2.onclick=()=>R0(r2),s2.append(g2)}}if(Q&&!r.length){let h1=document.createElement("p");h1.textContent="没有匹配的地点",s2.append(h1)}if(!q8.matches){let h1=V8.closest(".location");s2.style.top=h1.offsetTop+h1.offsetHeight+8+"px",s2.style.left=h1.offsetLeft+"px",s2.style.width=Math.max(h1.offsetWidth,340)+"px"}s2.hidden=!1}if(!q8.matches||S3){if(Q||S3){for(let C1 of K2.values())C1.replaceChildren();for(let C1 of q8.matches?d8:r)e8.get(C1).append(C1)}S3=!!Q&&!q8.matches,O.options[0].textContent=Q&&!r.length?"没有匹配的地点":"浏览校园",O.value=S3?"":$1}return r[0]}function q0(){if(q8.matches&&document.activeElement===V8)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",q0),V8.onfocus=()=>{q0(),W3()},V8.oninput=W3,V8.onkeydown=(Q)=>{if(Q.isComposing)return;if(Q.key==="Enter")R0(W3()),Q.preventDefault();if(Q.key==="ArrowDown"&&!s2.hidden)Q.preventDefault(),s2.querySelector("button")?.focus();if(Q.key==="Escape")s2.hidden=!0,V8.blur()};let S0=(Q)=>{if(!s2.contains(Q.relatedTarget)&&Q.relatedTarget!==V8)s2.hidden=!0};V8.addEventListener("focusout",S0),s2.addEventListener("focusout",S0),s2.onkeydown=(Q)=>{if(Q.key==="Escape"){V8.focus(),s2.hidden=!0;return}if(Q.key==="ArrowDown"||Q.key==="ArrowUp"){Q.preventDefault();let k=[...s2.querySelectorAll("button")],r=k.indexOf(Q.target);(Q.key==="ArrowDown"?k[r+1]:k[r-1]||V8)?.focus()}},q8.addEventListener("change",()=>{s2.hidden=!0,W3()});let $3=null;M.addEventListener("pointerdown",(Q)=>{$3=Q.isPrimary&&Q.button===0&&!Q.shiftKey?[Q.clientX,Q.clientY]:null}),M.addEventListener("pointercancel",()=>$3=null),M.addEventListener("pointermove",(Q)=>{if($3&&Math.hypot($3[0]-Q.clientX,$3[1]-Q.clientY)>4)$3=null});function j0(Q,k){if(!K1||!o1.visible)return;let r=M.getBoundingClientRect();q.set((Q-r.left)/r.width*2-1,1-(k-r.top)/r.height*2),E.setFromCamera(q,I1);let E1=[P1.pick(E),u1.pick(E),H2.pick(E)].filter(Boolean).sort((C1,h1)=>C1.distance-h1.distance)[0];if(E1)b2(E1.id)}M.addEventListener("pointerup",(Q)=>{if($3)j0(Q.clientX,Q.clientY);$3=null});let q7=u0(M,{read:()=>({x:y.target.x,z:y.target.z,heading:H(y.getAzimuthalAngle()),pitch:90-H(y.getPolarAngle()),span:w()}),apply:(Q)=>D2(new U2.Vector3(Q.x,y.target.y,Q.z),Q.heading,Q.pitch,Q.span),limits:()=>({min:200/y.maxZoom,max:200/y.minZoom}),fixed:()=>F,start:()=>y.dispatchEvent({type:"start"}),end:()=>y.dispatchEvent({type:"end"}),pick:j0});return window.addEventListener("keydown",(Q)=>{if(!D()||Q.target.closest?.("select,input,a,button")||Q.ctrlKey||Q.metaKey)return;switch(Q.key){case"ArrowLeft":S2(-10);break;case"ArrowRight":S2(10);break;case"ArrowUp":S2(0,5);break;case"ArrowDown":S2(0,-5);break;case"+":case"=":V2(1.25);break;case"-":V2(0.8);break;case"Home":I2();break;default:return}Q.preventDefault()}),M.addEventListener("webglcontextlost",(Q)=>{Q.preventDefault(),T.lose()}),M.addEventListener("webglcontextrestored",()=>T.restore()),{resume(Q){let k=new URLSearchParams(location.search).get("pixel")==="1",r=k&&new URLSearchParams(location.search).get("panel")==="weather"&&(!V1||Q);F=k,y.enableRotate=!F,$.classList.toggle("fixed-projection",F),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",F);for(let C1 of $.querySelectorAll("nav a"))if(C1.dataset.resume===(F?"pixel":"orbit"))C1.setAttribute("aria-current","page");else C1.removeAttribute("aria-current");if(F)g1(!1);else g1(X("rotate-mode").getAttribute("aria-pressed")==="true");if(X("north").disabled=F,F)document.title="云上校园 · 等距模式";if(G1.resume(),S(),G2(),!V1)D2(new U2.Vector3,40,34,320),V1=!0,Q=!0;if(Q)R2();if(i(),r&&X("env-panel").hidden)X("env-button").click();n1(),U1(),M1()},suspend(){if(q7.cancel(),G1.suspend(),z1.release(),m.release(),clearTimeout(m1),R1=!1,$.classList.remove("manipulating"),H2?.motion(!1),G1.motion(!1),clearTimeout(M2),clearTimeout(Z2),Z2=0,cancelAnimationFrame(i1),i1=0,O8(!1),X("env-button").getAttribute("aria-expanded")==="true")X("env-button").click()},flush:n1}}export{F$ as mountOrbit};
