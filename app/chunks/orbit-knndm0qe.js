import{a as t8,b as l0,c as L6,d as C6,e as T6,f as R6,g as q6}from"./app-mnbkwz3q.js";import{la as c3,ma as S8,na as p2,oa as P6}from"./app-hfxnr8w7.js";import{pa as J0,qa as F5,ra as R3,sa as H3,ua as K3,va as Z0}from"./app-3k7vrh9e.js";import{Ja as g3,Ka as I3,La as Y8,Ma as c2,Na as A6,Oa as i3,Pa as U8,Qa as F6,Ra as E6,Ta as v3}from"./app-kmnrtnd8.js";import{rc as X1}from"./app-ch9kdhag.js";function b0($,J){let Y=J.info.offsets[$.id]??J.height($.origin[0],$.origin[2]),[M,G,X,W,K,B]=$.bounds;if((W-M)*(B-X)<30&&K-G<8){let D=[0,0.5,1].flatMap((Z)=>[0,0.5,1].map((N)=>J.height(M+(W-M)*Z,X+(B-X)*N))),I=G+Y-Math.max(...D);if(I>0.15)Y-=I}return Y}function y0($,J,Y,M,G){let X=Y.heading*Math.PI/180,W=Y.span/G,K=($-M/2)*W,B=(J-G/2)*W/Math.sin(Y.pitch*Math.PI/180);return[K*Math.cos(X)+B*Math.sin(X),B*Math.cos(X)-K*Math.sin(X)]}function u0([$,J]){let Y=J.x-$.x,M=J.y-$.y;return{x:($.x+J.x)/2,y:($.y+J.y)/2,distance:Math.max(1,Math.hypot(Y,M)),angle:Math.atan2(M,Y)}}function j6($,J,Y){if(Y)return"transform";let[M,G]=J.map((K,B)=>({x:K.x-$[B].x,y:K.y-$[B].y})),X=Math.hypot(M.x+G.x,M.y+G.y)/2,W=Math.hypot(M.x-G.x,M.y-G.y)/2;if(X>=5&&X>W*1.4&&M.x*G.x+M.y*G.y>0)return"orbit";if(W>=5)return"transform";return null}function z6($,J,Y,M,G,X,W,K){let B={...$},D=J[0],I=Y[0];if(Y.length===2){if(D=u0(J),I=u0(Y),M==="orbit")return B.heading-=(I.x-D.x)*0.3,B.pitch=Math.max(20,Math.min(65,$.pitch-(I.y-D.y)*0.22)),B;B.span=Math.min(K.max,Math.max(K.min,$.span*D.distance/I.distance));let H=I.angle-D.angle;if(!G)B.heading+=Math.atan2(Math.sin(H),Math.cos(H))*180/Math.PI}let Z=y0(D.x,D.y,$,X,W),N=y0(I.x,I.y,B,X,W);return B.x+=Z[0]-N[0],B.z+=Z[1]-N[1],B}function h0($,{read:J,apply:Y,limits:M,fixed:G,start:X,end:W,pick:K}){let B=new Map,D=[],I=[],Z=null,N=null,H=0,U=()=>Array.from(B.values());function q(){if(cancelAnimationFrame(H),H=0,!B.size||B.size>2)return;let z=U();if(z.every((A,p)=>A.x===D[p].x&&A.y===D[p].y))return;if(z.length===2){let A=j6(I,z,G());if(A)Z=A,I=z;if(!Z)return}if(z.length===1&&N)return;Y(z6(J(),D,z,Z,G(),$.clientWidth,$.clientHeight,M())),D=z}function P(){D=U(),I=D,Z=null}function R(z){let A=$.getBoundingClientRect();return{x:z.clientX-A.left,y:z.clientY-A.top}}function E(z){if(z.pointerType!=="touch")return;z.stopImmediatePropagation(),q();let A=R(z);if(N=B.size===0?A:null,!B.size)X();B.set(z.pointerId,A),$.setPointerCapture(z.pointerId),P()}function O(z){if(!B.has(z.pointerId))return;z.stopImmediatePropagation();let A=R(z);if(N&&Math.hypot(N.x-A.x,N.y-A.y)>4)N=null;if(B.set(z.pointerId,A),!H)H=requestAnimationFrame(q)}function S(z){if(!B.has(z.pointerId))return;if(z.stopImmediatePropagation(),z.type==="pointerup")O(z);else N=null;if(q(),B.delete(z.pointerId),P(),!B.size){if(W(),N)K(z.clientX,z.clientY)}N=null}function T(){cancelAnimationFrame(H),H=0,N=null;let z=[...B.keys()];B.clear(),P();for(let A of z)if($.hasPointerCapture(A))$.releasePointerCapture(A);if(z.length)W()}for(let[z,A]of Object.entries({pointerdown:E,pointermove:O,pointerup:S,pointercancel:S,lostpointercapture:S}))$.addEventListener(z,A,!0);return window.addEventListener("blur",T),{cancel:T}}import*as e2 from"three";var Y3=[-2700,-4200,4400,2400];import*as y2 from"three";var S1={envSun:{value:new y2.Vector3(0,1,0)},envBeam:{value:new y2.Vector3(1,1,1)},envSky:{value:new y2.Vector3(0.7,0.7,0.7)},envGround:{value:new y2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new y2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLandMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new y2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new y2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new y2.Vector4},envPhenology:{value:new y2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new y2.Vector3},envGlow:{value:new y2.Vector3},envFocus:{value:new y2.Vector3},envEye:{value:new y2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envShadowNear:{value:null},envNearMatrix:{value:new y2.Matrix4},envNearInfo:{value:new y2.Vector4(1,0,0,0)},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new y2.Matrix4},envTopInfo:{value:new y2.Vector4(640,200,0,0)},envHeightMask:{value:0}},w6=[0.085,0.16,0.33],g6=[0.05,0.06,0.07];function r3($,J){let Y=Math.max($,-3),M=1/(Math.sin(Y*Math.PI/180)+0.15*Math.pow(Y+3.885,-1.253));return w6.map((G,X)=>Math.exp(-(G+g6[X]*(1+4*J))*M))}var p0=($,J,Y)=>{return $=Math.min(1,Math.max(0,($-J)/(Y-J))),$*$*(3-2*$)},a3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function t3({alt:$,cloud:J,rain:Y,snow:M,haze:G,day:X,twilight:W,daylight:K}){let B=(g,d)=>Math.exp(-(((X-g)/d)**2)),D=B(205,60),I=B(15,50)+B(365,50),Z=0.08+0.1*D-0.03*I+0.6*G+0.15*Y,N=r3(60,Z),H=r3(Math.max($,-1),Z).map((g,d)=>(g/N[d])**0.6),U=r3(Math.max($,6),Z).map((g,d)=>(g/N[d])**0.6),q=a3(U),P=[1.42,0.88,0.47],R=1-p0($,-1,7),E=U.map((g,d)=>g/q*(1-R)+P[d]*R),O=p0($,-1,0.6),S=Math.max(a3(H),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),T=0.92+0.06*K,z=E.map((g)=>T*g*S*O*(1-J*0.94)),A=J*W*(0.3+0.08*K-0.07*Y+0.06*M),p=(0.72-0.14*K*(1-J))*(1-J)+J,w=[(0.46+0.1*W+0.3*K)*p+A,(0.55+0.09*W+0.255*K)*p+A*0.97,(0.69+0.03*W+0.22*K)*p+A*0.9],m=a3(w),e=Math.min(1,Z*0.9+G*0.6);w=w.map((g,d)=>g*(1-e)+m*[1.03,1,0.96][d]*e);let h=w.map((g,d)=>g*[0.7,0.66,0.56][d]+z[d]*0.16*[1,0.96,0.88][d]);return{beam:z,sky:w,ground:h}}function m0($,J,Y){let M=null,G=0,X=new y2.OrthographicCamera;X.layers.set(2);let W=new y2.Color(16777215);return{render(K,B,D,I){if(G!==D)M?.dispose(),M=new y2.WebGLRenderTarget(D,D,{minFilter:y2.NearestFilter,magFilter:y2.NearestFilter,generateMipmaps:!1}),G=D;let Z=new y2.Box3().setFromPoints(B),N=Z.getCenter(new y2.Vector3);X.position.set(N.x,Z.max.y+10,N.z),X.up.set(0,0,-1),X.lookAt(N.x,Z.min.y,N.z),X.updateMatrixWorld();let H=Math.max(Z.max.x-Z.min.x,Z.max.z-Z.min.z);Object.assign(X,{left:-H/2,right:H/2,top:H/2,bottom:-H/2,near:1,far:Z.max.y-Z.min.y+20}),X.updateProjectionMatrix(),J.envTopMatrix.value.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),J.envTopInfo.value.set(H,X.far-X.near,0,0);let{background:U,overrideMaterial:q}=K,P=$.getRenderTarget();K.background=W,K.overrideMaterial=Y;let R=(E)=>{$.setRenderTarget(E),$.render(K,X)};if(I)I(M,R);else R(M);$.setRenderTarget(P),K.overrideMaterial=q,K.background=U,J.envTop.value=M.texture},dispose(){M?.dispose(),J.envTop.value=null}}}var J8=`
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
vec3 landSample(vec3 p){
  vec2 uv=(p.xz-vec2(${Y3[0]}.0,${Y3[1]}.0))/vec2(${Y3[2]-Y3[0]}.0,${Y3[3]-Y3[1]}.0);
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
`;var v6=40;function c0($,J,Y){let M=new e2.Scene,G=new e2.Camera,X=new e2.Frustum,W=new e2.Matrix4,K=J.map(([O,S])=>new e2.Box3(new e2.Vector3(O,-12,S),new e2.Vector3(O+64,20,S+64))),B=matchMedia("(prefers-reduced-motion: reduce)"),D={...S1,frame:{value:null},crop:{value:new e2.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new e2.Matrix4},upUV:{value:new e2.Vector2},ceiling:{value:1},texel:{value:new e2.Vector2(1,1)}},I=new e2.Vector4,Z=new e2.ShaderMaterial({uniforms:D,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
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
      }`}),N=new e2.Mesh(new e2.PlaneGeometry(2,2),Z);N.frustumCulled=!1,M.add(N);let H,U;function q(){clearTimeout(H),cancelAnimationFrame(U)}function P(){if(document.hidden||!D.frame.value)return;if(D.seconds.value=performance.now()/1000,$.render(M,G),D.waves.value>0&&!B.matches)H=setTimeout(()=>{U=requestAnimationFrame(P)},40)}function R(O){return O.updateMatrixWorld(),X.setFromProjectionMatrix(W.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse)),K.some((S)=>X.intersectsBox(S))}function E(){if(q(),!document.hidden)Y()}return B.addEventListener("change",E),document.addEventListener("visibilitychange",E),{reach(O){return O.updateMatrixWorld(),I.set(0,1,0,0).applyMatrix4(O.matrixWorldInverse),2*v6*Math.abs(I.y)},eligible(O){return!B.matches&&!document.hidden&&R(O)},present(O,S,T){q(),D.frame.value=S.texture,D.crop.value.copy(S.crop),D.ceiling.value=S.ceiling??1;let z=S.texture.image;if(z?.width)D.texel.value.set(1/z.width,1/z.height);D.waves.value=T,D.toWorld.value.multiplyMatrices(O.matrixWorld,O.projectionMatrixInverse),I.set(0,1,0,0).applyMatrix4(O.matrixWorldInverse).applyMatrix4(O.projectionMatrix),D.upUV.value.set(I.x*0.5,I.y*0.5),P()},stop:q,release(){q(),D.frame.value=null}}}var w8=($)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+$+"</svg>",x6={gate:w8('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6a3 3 0 0 1 6 0v6"/><path d="M3 20h18"/>'),library:w8('<path d="M5 4.5h4.5a2.5 2.5 0 0 1 2.5 2.5v13a2 2 0 0 0-2-2H5z"/><path d="M19 4.5h-4.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h5z"/>'),water:w8('<path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),food:w8('<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.2 1.3-3.5 3.7-3.5 7v3H17"/>'),sport:w8('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/><path d="M6 6c3 2.5 3 9.5 0 12M18 6c-3 2.5-3 9.5 0 12"/>'),home:w8('<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'),monument:w8('<path d="M10 3h4l1 13H9z"/><path d="M7 16h10v4H7z"/><path d="M5 20h14"/>'),garden:w8('<path d="M12 21v-7"/><path d="M12 14c-4 0-6.5-2.8-6.5-6.5C9.5 7.5 12 10 12 14Z"/><path d="M12 14c4 0 6.5-2.8 6.5-6.5-4 0-6.5 2.5-6.5 6.5Z"/>'),hall:w8('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>'),station:w8('<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9.5 14h.01M14.5 14h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4"/>'),building:w8('<path d="M5 20.5V5.5l7-2v17M12 7.5l7 2v11"/><path d="M8 8h1M8 11h1M8 14h1M15 12h1M15 15h1"/><path d="M3 20.5h18"/>'),road:w8('<path d="M8 3.5 5 20.5M16 3.5l3 17"/><path d="M12 4v2.5M12 10.5v3M12 17.5v3"/>'),pin:w8('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>')},f6=[["station",/站|地铁|出口/],["road",/路$|街$|大道|道路|胡同/],["gate",/[东西南北]门|校门|门$/],["library",/图书馆|书馆|档案馆|书店/],["water",/湖|池|河|塘|泉|溪|水/],["food",/食堂|餐厅|饭|咖啡|面包|超市|小吃|美食/],["sport",/体育|运动|球场|操场|游泳|田径|健身|网球|篮球|足球/],["home",/宿舍|公寓|斋|学生.*楼|家属|住宅|楼群|园区|里$/],["monument",/像$|碑|塔|钟|亭|雕|石舫|华表|日晷/],["garden",/园$|花园|林|山|岛|草坪/],["hall",/讲堂|礼堂|剧院|博物馆|纪念馆|艺术馆|展览|音乐厅/],["building",/楼|馆|院|中心|所|厅|堂|室|部|系/]];function b6($="",J=""){for(let Y of[$,J])for(let[M,G]of f6)if(G.test(Y))return M;return"pin"}function d0($,J){return x6[b6($,J)]}function o0($,J,Y){let[M,G,X,W]=l0.bounds,K=360,B=J.getAzimuthalAngle(),D=J.getPolarAngle(),I=Math.sin(B),Z=Math.cos(B),N=Math.max(0.1,Math.cos(D)),H=Math.sin(D)/N,U=($.right-$.left)/($.top-$.bottom),q=U*Math.abs(Z)+Math.abs(I)/N,P=U*Math.abs(I)+Math.abs(Z)/N,R=Math.min((X-M-720)/q,(W-G-720)/P),E=Math.min(($.top-$.bottom)/$.zoom,R),O=J.target,S=(g,d,v)=>Math.max(d,Math.min(v,g));O.y=S(O.y,-10,100);let T=E*q/2,z=E*P/2,A=O.y*H*I,p=O.y*H*Z;O.x=S(O.x,Math.max(Y[0],M+360+T+A),Math.min(Y[2],X-360-T+A)),O.z=S(O.z,Math.max(Y[1],G+360+z+p),Math.min(Y[3],W-360-z+p));let w=E*0.65*H+500,m=Math.max(3600,w+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(m).add(O);let e=($.top-$.bottom)/E,h=m+w+400;if(Math.abs($.zoom-e)>0.0000000001||Math.abs($.far-h)>0.001)$.zoom=e,$.far=h,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as E8 from"three";function n0($){let J=new E8.OrthographicCamera,Y=new E8.Matrix4,M=new E8.Matrix4,G=new E8.Vector2,X=new E8.Vector4,W={texture:null,crop:X,drawn:!1,ceiling:1},K=new Map,B=null,D="",I=!1,Z=!1,N=[0,0,0,0],H=[],U=new E8.Vector3;function q(R,E){let O=1/0,S=1/0,T=-1/0,z=-1/0;for(let A of H)for(let p=0;p<8;p++){U.set(p&1?A.max.x:A.min.x,p&2?A.max.y:A.min.y,p&4?A.max.z:A.min.z).applyMatrix4(M);let w=(U.x+1)/2*R,m=(U.y+1)/2*E;O=Math.min(O,w),S=Math.min(S,m),T=Math.max(T,w),z=Math.max(z,m)}return O=Math.max(N[0],Math.floor(O)-2),S=Math.max(N[1],Math.floor(S)-2),T=Math.min(N[2],Math.ceil(T)+2),z=Math.min(N[3],Math.ceil(z)+2),T>O&&z>S?[O,S,T-O,z-S]:null}function P(R){Y.copy(M).multiply(R.matrixWorld).multiply(R.projectionMatrixInverse);let E=Y.elements;X.set(E[0],E[5],(1+E[12]-E[0])/2,(1+E[13]-E[5])/2)}return{get damageDraw(){return Boolean(W.damageDraw)},invalidate(){I=!1,H.length=0},damage(R){if(!I)return;for(let E of R)H.push(E.clone())},get scissored(){return N[2]-N[0]<(B?.width||0)||N[3]-N[1]<(B?.height||0)},release(){for(let R of K.values())R.dispose();K.clear(),B=null,D="",W.texture=null,I=!1},capture(R,E,O=1,S=4,T=0){if(R.updateMatrixWorld(),$.getDrawingBufferSize(G),O<1)G.set(Math.max(1,Math.round(G.x*O)),Math.max(1,Math.round(G.y*O)));S=Math.min(S,$.capabilities.maxSamples);let z=O+"/"+S;if(z!==D)D=z,I=!1,B=K.get(D)||null;W.drawn=!1;let A=0.87,p=Math.ceil(G.y*(1/A-1)/2),w=T?Math.ceil(G.y*0.75):0,m=(R.top-R.bottom)/R.zoom/G.y,e=T?Math.min(p+w,Math.max(p,Math.ceil(T/m))):0,h=G.x+2*Math.ceil(G.x*(1/A-1)/2),g=G.y+2*p+w;if(!B){B=new E8.WebGLRenderTarget(h,g,{minFilter:E8.LinearFilter,magFilter:E8.LinearFilter,generateMipmaps:!1,samples:S}),K.set(D,B);for(let[i,B1]of K)if(K.size>2&&B1!==B)B1.dispose(),K.delete(i)}else if(B.width!==h||B.height!==g)B.setSize(h,g),I=!1;if(I)P(R);if(I)X.z=Math.round(X.z*h)/h,X.w=Math.round(X.w*g)/g;let d=X.z*h,v=X.w*g,a=d+X.x*h,M1=Math.min(g,v+X.y*g+e),c=16,K1=!I||J.quaternion.angleTo(R.quaternion)>0.000001||Math.abs(X.x*h/G.x-1)>0.00001||Math.abs(X.y*g/G.y-1)>0.00001;if(K1||d<N[0]+(T&&N[0]>0?c:0)-0.001||v<N[1]-0.001||a>N[2]-(T&&N[2]<h?c:0)+0.001||M1>N[3]+0.001||v+X.y*g>N[3]+0.001){J.copy(R),J.left*=h/G.x,J.right*=h/G.x;let i=R.top+R.bottom+w*(R.top-R.bottom)/G.y/R.zoom,B1=(R.top-R.bottom)*(G.y+2*p+w)/G.y/2;J.top=i/2+B1,J.bottom=i/2-B1,J.updateProjectionMatrix(),J.updateMatrixWorld(),M.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse);let f=(h-G.x)/2,V1=Z&&K1,I1=T?Math.min(g,2*p+G.y+e):g;if(V1)N.splice(0,4,Math.max(0,f-(T?c:0)),p,Math.min(h,f+G.x+(T?c:0)),T?I1:p+G.y);else N.splice(0,4,0,0,h,I1);let z1=$.getRenderTarget();B.scissor.set(N[0],N[1],N[2]-N[0],N[3]-N[1]),B.scissorTest=V1,$.setRenderTarget(B);try{E(J)}finally{B.scissorTest=!1,B.scissor.set(0,0,h,g),$.setRenderTarget(z1)}I=!0,W.drawn=!0,H.length=0,P(R),Z=!0}else if(H.length){let i=q(h,g);if(H.length=0,i){let B1=$.getRenderTarget();B.scissor.set(...i),B.scissorTest=!0,$.setRenderTarget(B),W.damageDraw=!0;try{E(J)}finally{W.damageDraw=!1,B.scissorTest=!1,B.scissor.set(0,0,h,g),$.setRenderTarget(B1)}W.drawn=!0}Z=!1}else Z=!1;return W.texture=B.texture,W.ceiling=N[3]/g,W}}}import*as k2 from"three";import*as s0 from"three";var i0={"art/3d/campus-first.bin.gz":{revision:"aa456e02c2ac358e",scale:0.06,sha:"73342bfb022f9df9",source:"art/3d/catalog.json",triangles:29545},"art/3d/geography-first.webp":{revision:"07bd14759bd7e4b4",sha:"542c60bfadc7cb0a",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"eea088df6dbe413e",sha:"0cc3fa6020fd0118",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"85965cd9deb3eecf",sha:"381e8d171cccb149",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"bee6e7e158998b73",sha:"70f83fba4e348ffc",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"0e355544d0266bf1",sha:"3848968e363a1bb8",source:"art/tsinghua/terrain.dat"}};function I8($,J){let Y=globalThis.campusEarly,M=Y?.get($);if(M)return Y.delete($),M;return fetch($,J)}function e3($){let J=i0[$]?.revision;return J?$+"?v="+J:$}function M3($){let J=e3($);return globalThis.campusEarly?.has(J)?J:null}function z3(){let $;return{promise:new Promise((Y)=>{$=Y}),open:$}}var r0=z3(),a0=z3(),t0=z3(),k3=r0.promise,P8=a0.promise,u6=t0.promise;function e0(){a0.open()}var Q3=P8.then(()=>g8()),$5=z3(),U3=$5.promise.then(()=>g8());function J5(){$5.open()}function Z5(){r0.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function X5(){t0.open()}var g8=()=>u6.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)}));async function h6($,J=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...J&&{imageOrientation:"flipY"}})}catch{}let Y=URL.createObjectURL($);try{let M=new Image;return M.src=Y,await M.decode(),M}finally{URL.revokeObjectURL(Y)}}async function W8($,{priority:J,cache:Y,flipY:M=!1}={}){let G={...J&&{priority:J},...Y&&{cache:Y}},X=await(J||Y?fetch($,G):I8($));if(!X.ok)throw Error($+" "+X.status);let W=await h6(await X.blob(),M),K=new s0.Texture(W);return K.flipY=M&&!(globalThis.ImageBitmap&&W instanceof ImageBitmap),K.needsUpdate=!0,K}import*as T8 from"three";function C3($,J,Y,M){let G=Y.reduce((U,q)=>U+q.position.length/3,0),X=Object.fromEntries(Object.entries(M).map(([U,q])=>[U,new Float32Array(G*q)])),W=Object.fromEntries(Object.entries(X).map(([U,q])=>[U,new T8.BufferAttribute(q,M[U])])),K=()=>{let U=new T8.BufferGeometry;for(let[q,P]of Object.entries(W))U.setAttribute(q,P);return U},B=[],D=X.position,I=new T8.Vector3,Z=0;for(let U of Y){let q=U.position.length/3;for(let[O,S]of Object.entries(X))S.set(U[O],Z*M[O]);let P=K();P.setDrawRange(Z,q);let R=P.boundingBox=new T8.Box3;for(let O=Z;O<Z+q;O++)R.expandByPoint(I.fromArray(D,O*3));P.boundingSphere=R.getBoundingSphere(new T8.Sphere);let E=new T8.Mesh(P,J);$.add(E),B.push(E),Z+=q}let N=K();N.boundingBox=B.reduce((U,q)=>U.union(q.geometry.boundingBox),new T8.Box3),N.boundingSphere=N.boundingBox.getBoundingSphere(new T8.Sphere);let H=new T8.Mesh(N,J);return H.visible=!1,$.add(H),{setWide(U){if(H.visible===U)return;H.visible=U;for(let q of B)q.visible=!U}}}var $0=null;function Y5($){$0=$}function s8($,J){if(!$0){J();return}let Y=!1,M=()=>{if(!Y)Y=!0,J()};$0($).then(M,M)}var v8=-1,w3=-0.5,Q5=2.5;var K5="art/tsinghua/";async function T3($){return p2(K5+$+".json",{options:{cache:"no-cache"},fetcher:I8})}async function H5(){await P8;let[$,J,Y]=await Promise.all([p2(K5+"street-mesh.bin.gz",{read:"blob"}),T3("field-lines"),T3("oneway")]),M=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(M.length%7)throw Error("Incomplete regional pavement mesh");return{packed:M,lines:J,directions:Y}}function W5($,J,Y,M){let G=new k2.Group,X=new Map,W=null,K=!1,B=()=>new k2.BufferGeometry().setAttribute("position",new k2.Float32BufferAttribute([],3)),D=2,I={value:0},Z=new k2.Vector2,N=new k2.MeshBasicMaterial({color:14737102,side:k2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,transparent:!0,depthWrite:!1,blending:k2.CustomBlending,blendEquation:k2.AddEquation,blendSrc:k2.SrcAlphaFactor,blendDst:k2.OneMinusSrcAlphaFactor,blendSrcAlpha:k2.ZeroFactor,blendDstAlpha:k2.OneFactor});N.onBeforeCompile=(P)=>{P.uniforms.linePixel=I,P.vertexShader=P.vertexShader.replace("void main() {",`attribute vec3 across;uniform float linePixel;varying float vCover;
void main() {`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float hw=length(across),need=.5*${D.toFixed(2)}*linePixel;vCover=1.;
        if(hw>0. && hw<need){transformed+=across*(need/hw-1.);vCover=hw/need;}`),P.fragmentShader=P.fragmentShader.replace("void main() {",`varying float vCover;
void main() {`).replace("vec4 diffuseColor = vec4( diffuse, opacity );","vec4 diffuseColor = vec4( diffuse, opacity*vCover );")};let H=new k2.Mesh(B(),N);H.onBeforeRender=(P,R,E)=>{if(!E.isOrthographicCamera){I.value=0;return}let O=P.getRenderTarget(),S=O?O.height:P.getDrawingBufferSize(Z).y;I.value=(E.top-E.bottom)/E.zoom/Math.max(1,S)};let U=new k2.Mesh(B(),new k2.MeshBasicMaterial({color:16772013,side:k2.DoubleSide}));U.visible=!1,G.add(U),$.add(G,H),Promise.all([Y,g8()]).then(([P])=>q(P)).catch((P)=>console.error("Regional streets",P));function q({packed:P,lines:R,directions:E}){let O=new k2.ShaderMaterial({uniforms:J.thematic,side:k2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${J8}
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
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});for(let A=0;A<P.length;A+=7){let p=P[A+6],w=Math.floor(P[A]/24000)+","+Math.floor(P[A+1]/24000);if(!X.has(w))X.set(w,{pos:[],kind:[]});let m=X.get(w);for(let e=0;e<3;e++){let h=P[A+e*2]/100,g=P[A+e*2+1]/100,d=p===1?0.19:p===2?0.11:p===3?0.13:0.23+(p-4)*0.035;m.pos.push(h,J.height(h,g)+d,g),m.kind.push(p)}}if(X.size)W=C3(G,O,[...X.values()].map((A)=>({position:A.pos,roadType:A.kind})),{position:3,roadType:1}),W.setWide(K),G.traverse((A)=>{if(A.isMesh)A.renderOrder=w3});let S=[],T=[];for(let A of R)for(let p=1;p<A.length;p++){let v=function(a,M1){let c=w[0]+(m[0]-w[0])*a+h*M1,K1=w[1]+(m[1]-w[1])*a+g*M1;return[c,J.height(c,K1)+0.06,K1]},w=A[p-1],m=A[p],e=Math.hypot(m[0]-w[0],m[1]-w[1]);if(e<0.01)continue;let h=(m[1]-w[1])*0.09/e,g=(w[0]-m[0])*0.09/e,d=Math.ceil(e/3);for(let a=0;a<d;a++){let M1=a/d,c=(a+1)/d;for(let K1 of[v(M1,-1),v(c,-1),v(c,1),v(M1,-1),v(c,1),v(M1,1)])S.push(...K1);for(let K1 of[-1,-1,1,-1,1,1])T.push(h*K1,0,g*K1)}}H.geometry.dispose(),H.geometry=new k2.BufferGeometry,H.geometry.setAttribute("position",new k2.Float32BufferAttribute(S,3)),H.geometry.setAttribute("across",new k2.Float32BufferAttribute(T,3));let z=[];for(let[A,p,w,m]of E)for(let[e,h]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let g=A+e*w-h*m,d=p+e*m+h*w;z.push(g,J.height(g,d)+0.53,d)}U.geometry.dispose(),U.geometry=new k2.BufferGeometry,U.geometry.setAttribute("position",new k2.Float32BufferAttribute(z,3)),M()}return{roads:G,sports:H,guide:U,setWide(P){K=P,W?.setWide(P)}}}import*as L8 from"three";var B5=1.5;function p6($){let J=new DataView($),Y=J.getInt32(0,!0),M=[],G=4;for(let X=0;X<Y;X++){let W=J.getUint16(G,!0),K=J.getUint8(G+2),B=J.getUint8(G+3),D=J.getUint8(G+4),I=J.getUint8(G+5)/8;G+=6;let Z=J.getInt32(G,!0),N=J.getInt32(G+4,!0);G+=8;let H=[[Z/4,N/4]];for(let q=1;q<W;q++)Z+=J.getInt16(G,!0),N+=J.getInt16(G+2,!0),G+=4,H.push([Z/4,N/4]);let U=new Uint8Array($,G,W-1).slice();G+=W-1,M.push({points:H,cls:K,lanes:B,oneway:D&1,layer:D>>1&7,over:D>>4&1,inner:D>>5&1,link:D>>6&1,half:I,marks:U})}return M}async function V5(){await P8;let $=await p2("art/environment/city-streets.bin.gz",{read:"blob"});return p6(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function N5($,J,Y,M,G,X){let W={...M.thematic,viewport:{value:new L8.Vector2(1,1)},depthScale:{value:0.0001}},K=new L8.ShaderMaterial({uniforms:W,side:L8.DoubleSide,vertexShader:`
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
      // Slip roads (flag 64) rank just under tertiary roads whatever their class, and within a rank
      // the wider carriageway wins (≤ 2.4 cm, under the 4 cm step). A ramp starts on the main road's
      // centreline (OSM) and merges into the side road (tertiary) at grade: drawn over them, the
      // ramp's asphalt hid their lane lines for ~40 m at every merge on 北四环 (reviewer V15). Under
      // them it comes out at their edge line, as at the gore in an aerial photo.
      float cls=mod(meta.z,4.),layer=floor(mod(meta.z,32.)/4.),rank=meta.z>=64.?1.5:cls;
      v.z+=.35+.04*(2.-rank)+.15*layer+.002*min(hw,12.);
      gl_Position=projectionMatrix*v;
    }`,fragmentShader:`
    ${J8}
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
      if(envDark>.01 && envPhysical>.5)lit+=envDark*vec3(.30,.21,.12)*(cls<.5?1.:cls<1.5?.75:.5)*(.55+.45*smoothstep(400.,1600.,envSpan));
      vec3 c=citySample(p);
      vec3 plane=envPhysical>.5?cityGround(c,p,up,false):vec3(.90,.90,.885);
      vec3 colourOut=mix(envHaze,mix(plane,lit,cover),c.b);
      gl_FragColor=vec4(colourOut,waterMask?.97:1.);
      // Margin pixels sit a little behind the carriageway: where ribbons overlap at junctions the
      // solid road wins over a neighbour's soft edge, whatever the draw order.
      gl_FragDepth=gl_FragCoord.z+(1.-cover)*depthScale;
    }`}),B=new L8.Mesh(new L8.BufferGeometry,K);B.frustumCulled=!1,B.visible=!1;let D=new L8.Vector2;B.onBeforeRender=(Z,N,H)=>{Z.getDrawingBufferSize(D);let U=Z.getRenderTarget();if(U)D.set(U.width,U.height);W.viewport.value.copy(D),W.depthScale.value=0.2/Math.max(1,H.far-H.near)},$.add(B),Promise.all([G,g8()]).then(([Z])=>I(Z)).catch((Z)=>console.error("City streets",Z));function I(Z){let[N,H,U,q]=Y,P=[],R=[],E=[],O=[],S=[];for(let z of Z){let A=[],p=[];for(let c=1;c<z.points.length;c++){let[K1,i]=z.points[c-1],[B1,f]=z.points[c],V1=Math.hypot(B1-K1,f-i),I1=Math.max(K1,B1)>N-50&&Math.min(K1,B1)<U+50&&Math.max(i,f)>H-50&&Math.min(i,f)<q+50,z1=Math.max(1,Math.ceil(V1/(I1?12:400)));for(let j1=c===1?0:1;j1<=z1;j1++)if(A.push([K1+(B1-K1)*j1/z1,i+(f-i)*j1/z1]),j1>0)p.push(z.marks[c-1])}if(A.length<2)continue;let w=[0];for(let c=1;c<A.length;c++)w.push(w[c-1]+Math.hypot(A[c][0]-A[c-1][0],A[c][1]-A[c-1][1]));let m=A.map(([c,K1])=>J(c,K1)),e=new Float32Array(A.length);for(let c=1;c<A.length;c++){let[K1,i]=A[c-1],[B1,f]=A[c],V1=w[c]-w[c-1],I1=Math.ceil(V1/3),z1=0;if(V1<60)for(let j1=1;j1<I1;j1++){let r1=j1/I1;z1=Math.max(z1,J(K1+(B1-K1)*r1,i+(f-i)*r1)-(m[c-1]+(m[c]-m[c-1])*r1))}e[c-1]=Math.max(e[c-1],z1),e[c]=Math.max(e[c],z1)}let h=z.half,g=(c,K1)=>{let i=K1[0]-c[0],B1=K1[1]-c[1],f=Math.hypot(i,B1)||1;return[i/f,B1/f]},d=g(A[0],A[1]),v=g(A.at(-2),A.at(-1)),a=[],M1=A.length-1;a.push([A[0][0]-d[0]*h,A[0][1]-d[1]*h,m[0]+e[0],-d[1],d[0],-h]);for(let c=0;c<=M1;c++){let K1=g(A[Math.max(0,c-1)],A[c===0?1:c]),i=g(A[c===M1?c-1:c],A[Math.min(M1,c+1)]),B1=-(K1[1]+i[1]),f=K1[0]+i[0],V1=Math.hypot(B1,f);if(V1<0.001)B1=-K1[1],f=K1[0];else B1/=V1,f/=V1;let I1=Math.max(0.5,B1*-K1[1]+f*K1[0]);a.push([A[c][0],A[c][1],m[c]+e[c],B1/I1,f/I1,w[c]])}a.push([A[M1][0]+v[0]*h,A[M1][1]+v[1]*h,m[M1]+e[M1],-v[1],v[0],w[M1]+h]);for(let c=1;c<a.length;c++){let K1=c===1||c===a.length-1?0:p[c-2],i=P.length/3;for(let[B1,f,V1,I1,z1,j1]of[a[c-1],a[c]])for(let r1 of[-1,1])P.push(B1,V1,f),R.push(I1,z1),E.push(z.half,r1,j1,K1),O.push(z.lanes,z.oneway,z.cls+4*z.layer+32*(z.over||z.inner)+64*z.link);S.push(i,i+1,i+2,i+1,i+3,i+2)}}let T=B.geometry;T.setAttribute("position",new L8.Float32BufferAttribute(P,3)),T.setAttribute("miter",new L8.Float32BufferAttribute(R,2)),T.setAttribute("road",new L8.Float32BufferAttribute(E,4)),T.setAttribute("meta",new L8.Float32BufferAttribute(O,3)),T.setIndex(S),B.visible=!0,X()}return{mesh:B}}import*as t2 from"three";function m6($){let J=new DataView($),Y=J.getInt32(0,!0),M=[],G=4;for(let X=0;X<Y;X++){let W=J.getUint16(G,!0),K=J.getUint16(G+2,!0)/10,B=[J.getUint8(G+4),J.getUint8(G+5),J.getUint8(G+6)],D=J.getUint8(G+7)/10,I=J.getInt32(G+8,!0),Z=J.getInt32(G+12,!0);G+=16;let N=[[I/4,Z/4]];for(let H=1;H<W;H++)I+=J.getInt16(G,!0),Z+=J.getInt16(G+2,!0),G+=4,N.push([I/4,Z/4]);M.push({points:N,height:K,rgb:B,lift:D})}return M}async function M5(){await P8;let $=await p2("art/environment/city-blocks.bin.gz",{read:"blob"});return m6(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function U5($,J,Y,M){let G=new t2.ShaderMaterial({uniforms:S1,side:t2.DoubleSide,vertexShader:`
    attribute vec4 tint;attribute float base;
    varying vec3 world,vn;varying vec4 vTint;varying float above;
    void main(){world=position;vn=normal;vTint=tint;above=position.y-base;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    ${J8}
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
    }`}),X=new t2.Mesh(new t2.BufferGeometry,G);X.renderOrder=v8,X.visible=!1,X.layers.enable(2),$.add(X),Promise.all([Y,g8()]).then(([K])=>W(K)).catch((K)=>console.error("City blocks",K));function W(K){let B=0,D=0,I=[];for(let S of K){let T=S.points,z=0;for(let d=0;d<T.length;d++){let[v,a]=T[d],[M1,c]=T[(d+1)%T.length];z+=v*c-M1*a}let A=z<0?T.slice().reverse():T,p=A.map(([d,v])=>new t2.Vector2(d,v)),w=t2.ShapeUtils.triangulateShape(p,[]),m=A.map(([d,v])=>J(d,v)),e=Math.min(...m),h=S.lift>0?e+S.lift:e-0.6,g=e+S.height;I.push({ring:A,faces:w,bottom:h,top:g,rgb:S.rgb,under:S.lift>0}),B+=A.length*4+A.length*(S.lift>0?2:1),D+=A.length*2+w.length*(S.lift>0?2:1)}let Z=new Float32Array(B*3),N=new Float32Array(B*3),H=new Uint8Array(B*4),U=new Float32Array(B),q=new Uint32Array(D*3),P=0,R=0,E=(S,T,z,A,p,w,m,e)=>{return Z.set([S,T,z],P*3),N.set([A,p,w],P*3),H.set([m[0],m[1],m[2],255],P*4),U[P]=e,P++};for(let S of I){let{ring:T,faces:z,bottom:A,top:p,rgb:w,under:m}=S,e=T.length;for(let g=0;g<e;g++){let[d,v]=T[g],[a,M1]=T[(g+1)%e],c=a-d,K1=M1-v,i=Math.hypot(c,K1)||1,B1=K1/i,f=-c/i,V1=E(d,A,v,B1,0,f,w,A),I1=E(a,A,M1,B1,0,f,w,A),z1=E(a,p,M1,B1,0,f,w,A),j1=E(d,p,v,B1,0,f,w,A);q.set([V1,z1,I1,V1,j1,z1],R),R+=6}let h=P;for(let[g,d]of T)E(g,p,d,0,1,0,w,A);for(let[g,d,v]of z)q.set([h+g,h+v,h+d],R),R+=3;if(m){let g=P;for(let[d,v]of T)E(d,A,v,0,-1,0,w,A-8);for(let[d,v,a]of z)q.set([g+d,g+v,g+a],R),R+=3}}let O=X.geometry;O.setAttribute("position",new t2.BufferAttribute(Z,3)),O.setAttribute("normal",new t2.BufferAttribute(N,3)),O.setAttribute("tint",new t2.BufferAttribute(H,4,!0)),O.setAttribute("base",new t2.BufferAttribute(U,1)),O.setIndex(new t2.BufferAttribute(q,1)),O.computeBoundingSphere(),X.userData.stats={blocks:K.length,vertices:B,triangles:D},X.visible=!0,M()}return{mesh:X}}function c6($){let J=new DataView($),Y=J.getInt32(0,!0),M=[];for(let G=0,X=4;G<Y;G++,X+=6)M.push([J.getInt16(X,!0)/4,J.getInt16(X+2,!0)/4,J.getUint8(X+4,!0)/10,J.getUint8(X+5)]);return M}async function G5(){await P8;let $=await p2("art/environment/city-trees.bin.gz",{read:"blob"});return c6(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function D5($,J,Y,M){let G=new t2.ShaderMaterial({uniforms:S1,vertexShader:`
    attribute vec2 tint;
    varying vec3 world,vn;varying vec2 vTint;
    void main(){world=position;vn=normal;vTint=tint;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    ${J8}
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
    }`}),X=new t2.Mesh(new t2.BufferGeometry,G);X.renderOrder=v8,X.visible=!1,X.layers.enable(2),$.add(X),Promise.all([Y,g8()]).then(([K])=>W(K)).catch((K)=>console.error("City trees",K));function W(K){let B=[[0.62,0.8,0.5],[0,1,0],[-0.52,0.74,0.5]],D=[[0,1,0]];for(let[A,p,w]of B)for(let m=0;m<8;m++){let e=(m+w)/8*Math.PI*2;D.push([Math.cos(e)*p,A,Math.sin(e)*p])}D.push([0,-0.8,0]);let I=[],Z=D.length-1;for(let A=0;A<8;A++){let p=(A+1)%8;I.push(0,1+p,1+A);for(let w=0;w<2;w++){let m=1+w*8,e=m+8;if(w===0)I.push(m+A,m+p,e+p,m+A,e+p,e+A);else I.push(m+A,m+p,e+A,m+p,e+p,e+A)}I.push(Z,17+A,17+p)}let N=new t2.CylinderGeometry(0.16,0.22,1,4,1,!0),H={pos:[...N.getAttribute("position").array],nor:[...N.getAttribute("normal").array],idx:[...N.index.array]};N.dispose();let U=D.length+H.pos.length/3,q=I.length+H.idx.length,P=new Float32Array(K.length*U*3),R=new Int8Array(K.length*U*3),E=new Uint8Array(K.length*U*2),O=new Uint32Array(K.length*q),S=0,T=0;for(let[A,[p,w,m]]of K.entries()){let e=J(p,w),h=m*0.86,g=2.6+m*0.6,d=Math.abs(Math.sin(A*12.9898)*43758.5453)%1,v=0.92+0.16*(d*7.3%1),a=d*Math.PI/4,M1=Math.cos(a),c=Math.sin(a),K1=S;for(let[B1,f,V1]of D){let I1=B1*M1-V1*c,z1=B1*c+V1*M1;P.set([p+I1*m,e+g+f*h,w+z1*m],S*3);let j1=Math.hypot(I1,f*m/h,z1)||1;R.set([I1/j1*127,f*m/h/j1*127,z1/j1*127].map(Math.round),S*3),E.set([Math.round(d*255),Math.round(v/1.2*255)],S*2),S++}for(let B1 of I)O[T++]=K1+B1;let i=S;for(let B1=0;B1<H.pos.length;B1+=3)P.set([p+H.pos[B1],e-0.3+(H.pos[B1+1]+0.5)*(g-h*0.4+0.3),w+H.pos[B1+2]],S*3),R.set([H.nor[B1]*127,H.nor[B1+1]*127,H.nor[B1+2]*127].map(Math.round),S*3),E.set([0,0],S*2),S++;for(let B1 of H.idx)O[T++]=i+B1}let z=X.geometry;z.setAttribute("position",new t2.BufferAttribute(P,3)),z.setAttribute("normal",new t2.BufferAttribute(R,3,!0)),z.setAttribute("tint",new t2.BufferAttribute(E,2,!0)),z.setIndex(new t2.BufferAttribute(O,1)),z.computeBoundingSphere(),X.userData.stats={trees:K.length,vertices:S,triangles:T/3},X.visible=!0,M()}return{mesh:X}}import*as o1 from"three";function G3($,J,Y){if($.last===void 0)return $.first=J,$.last=J,$.elapsed=0,0;return $.elapsed=($.elapsed||0)+Math.min(50,Math.max(0,J-$.last)),$.last=J,Math.max($.elapsed,Math.max(0,J-$.first)*Y/Math.max(1000,Y))}function d6($,J,Y,M,G){let X=document.createElement("canvas");X.width=X.height=$*2;let W=X.getContext("2d");if(!W)return"none";W.scale(2,2),W.lineCap="round";let K=Y==="rain"||Y==="mixed"||Y==="hail",B=K?J?14800:10500:J?22500:16500,D=Math.round($*$*M/B),I=Math.ceil(Math.sqrt(D)),Z=Math.ceil(D/I);for(let N=0;N<D;N++){let H=(N%I+0.09+Math.random()*0.82)*$/I,U=(Math.floor(N/I)+0.12+Math.random()*0.7)*$/Z,q=0.65+Math.random()*0.35;if(W.globalAlpha=q,W.beginPath(),Y==="rain"||K&&N%3!==0){let P=(J?10:6)*q;W.moveTo(H,U),W.lineTo(H+P*0.16,U+P),W.lineWidth=J?1.1:0.9,W.strokeStyle=J?"#eaf3f986":G?"#bdd6e85c":"#cbdce672",W.stroke()}else W.arc(H,U,(Y==="grains"||Y==="hail"?1.1:J?1.9:1.25)*q,0,2*Math.PI),W.fillStyle=J?"#fffef0ec":"#dfecf5bb",W.fill()}return"url("+X.toDataURL()+")"}function I5($,J){let Y=$.querySelector(".sky-wash"),M=matchMedia("(prefers-reduced-motion: reduce)"),G=new Map,X="clear",W=!1,K=!1,B=!0;function D(){let{particles:I,rain:Z,snow:N}=K3[X],H=B&&!W&&!document.hidden&&!M.matches&&I&&$.isConnected;if(H){let U=X+(K?"-night":"");if(J.dataset.tile!==U){if(!G.has(U))G.set(U,[331,463].map((R,E)=>d6(R,E===1,I,(I==="rain"?0.75:0.45)+3.6*Math.max(Z*Z,N*N),K)));let[q,P]=G.get(U);J.style.setProperty("--far-particles",q),J.style.setProperty("--near-particles",P),J.dataset.tile=U,J.dataset.weather=["rain","hail"].includes(I)?"rain":"snow",J.dataset.heavy=String(N>0.8)}}J.hidden=!H}return document.addEventListener("visibilitychange",D),M.addEventListener("change",D),{update(I,Z,N,H){X=I,K=Z<0.35,B=H,Y.hidden=!H;let U=K3[I],q=U.cloud>0.3||U.haze>0.7||U.snow>0.15||U.rain>0.25,P=(S,T,z)=>{return S=Math.min(1,Math.max(0,(S-T)/(z-T))),S*S*(3-2*S)},R=1-P(N,4,16),E=1-P(N,-4,0.5),O=1-P(N,-9,-4);Y.dataset.tone=q&&!K?U.snow>0.15?"snow":U.haze>0.7?"fog":U.rain>0.25?"rain":"cloud":"sky";for(let[S,T]of[["--golden",R],["--blue",E],["--night",q?1:O]])Y.style.setProperty(S,T.toFixed(3));D()},suspend(){W=!0,D()},resume(){W=!1,D()}}}var m2=o1.MathUtils.smoothstep,l6={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},o6=new o1.Vector3;function _5($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let J=Date.parse($+"T12:00:00Z");return Number.isFinite(J)&&new Date(J).toISOString().slice(0,10)===$}function O5($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var W3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function n6($){let J=t3($),{alt:Y}=$,M=1+0.6*(1-m2(Y,2,12))*(1-m2(-Y,1.5,7));if(M>1){for(let N of["sky","ground"])J[N]=J[N].map((H)=>H*M);J.beam=J.beam.map((N)=>N*(1+(M-1)*0.5))}let G=m2(Y,3,14);if(G<=0)return A5(J,$);let X=t3({...$,alt:Math.max(Y,55),daylight:1}),W=W3(J.beam),K=W3(X.beam);if(W>0.0001&&K>0.0001)J.beam=J.beam.map((N,H)=>N+(X.beam[H]*W/K-N)*0.85*G);let B=(N)=>W3(N.beam)*Math.max(0,Math.sin(Y*Math.PI/180))+W3(N.sky),D=Math.max(0,Math.sin(55*Math.PI/180)),I=W3(X.beam)*D+W3(X.sky),Z=1+(Math.min(1.25,Math.max(1,Math.sqrt(I/Math.max(0.05,B(J)))))-1)*G;for(let N of["beam","sky","ground"])J[N]=J[N].map((H)=>H*Z);return A5(J,$)}var D3=($,J,Y)=>$.map((M,G)=>M+(J[G]-M)*Y);function A5($,{alt:J,cloud:Y,rain:M,snow:G,haze:X}){let W=Math.max(0,1-Y*1.6)*Math.max(0,1-M*2)*Math.max(0,1-G*2)*(1-0.5*X),K=m2(J,-8,-3.5)*(1-m2(J,9,22))*W;if(K<=0)return $;let B=Math.min(1,Math.max(0,(J-0.5)/14)),D=[1,0.56+0.35*B,0.27+0.5*B**1.3],I=W3(D),Z=(1+0.32*m2(J,0,8))*m2(J,-1,3)*(1-Y*0.94),N=D.map((q)=>q/I*Z),H=D3(D3([0.32,0.42,0.64],[0.44,0.46,0.55],m2(J,-2.5,0.5)),[0.36,0.41,0.52],m2(J,1,6)),U=H.map((q,P)=>q*[0.66,0.63,0.55][P]+N[P]*0.2*[1,0.93,0.8][P]);return{beam:D3($.beam,N,K),sky:D3($.sky,H,K),ground:D3($.ground,U,K)}}function i6({alt:$,cloud:J,rain:Y,snow:M,haze:G}){let X=Math.max(0,1-J*1.6)*Math.max(0,1-Y*2)*Math.max(0,1-M*2),W=m2($,-3.5,0.5)*(1-m2($,7,18))*X*(1+0.6*G);return D3([1,0.55,0.3],[1,0.78,0.52],m2($,-2,10)).map((K)=>K*W*(0.1+0.06*(1-m2($,2,9))))}function E5($,J,Y,M,G,X,W,K,B){let D=I5(K("view"),K("precipitation")),I=R3(),Z=I.date,N=I.minutes,H="clear",U=!0,q=!0,P=!0,R=null,E,O=null,S=0,T=!0,z=0,A=null,p=!1,w="campus-weather-beijing-v2";try{let W1=JSON.parse(localStorage.getItem(w));if(W1)A=Z0(W1)}catch{}let m=39.992,e=116.304,h="",g,d,v="",a=-1,M1=new o1.Color,c=new o1.Color(2898514),K1=new o1.Color(15197654),i=new o1.Color(11197178),B1=new o1.Color(14411241),f=new o1.Color(13547952),V1=new o1.Color(14861988),I1=new o1.Color(4874902),z1=new o1.Color,j1=()=>Math.min(c2().shadowSize,J.capabilities.maxTextureSize),r1=j1(),w1=new o1.WebGLRenderTarget(r1,r1,{minFilter:o1.NearestFilter,magFilter:o1.NearestFilter,generateMipmaps:!1}),A1=new o1.OrthographicCamera;A1.layers.set(2);let y=new o1.MeshDepthMaterial({depthPacking:o1.RGBADepthPacking,side:o1.DoubleSide}),y1=m0(J,S1,y);U8(()=>{P=!0,X()});let h1=new o1.Color(16777215),v1=new o1.Vector3(760,0,-900),$2=new o1.DataTexture(new Uint8Array([255,255,255,255]),1,1);$2.needsUpdate=!0;let Y2=K("view").querySelector(".sky-wash"),J2,W2=[],Q2=[],K2=0,M2=1,t=!1,F1="",s,k1=new o1.Vector3;for(let W1 of[M.bounds[0],M.bounds[2]])for(let P1 of[M.bounds[1],M.bounds[3]])for(let O2 of[-20,150])W2.push(new o1.Vector3(W1,O2,P1));S1.envShadow.value=w1.texture,S1.envMapSize.value=r1,S1.envShadowNear.value=$2;let n1=new o1.OrthographicCamera;n1.layers.set(2);let a1=()=>c2().shadowSize>=2048?Math.min(c2().shadowSize,J.capabilities.maxTextureSize):0,P2=null,V="",_=0,u=!1,H1=[],Q1=200,r=new o1.Matrix4,_1=0,G1=0,E1=250,x1=[],Y1=!1,D1=!1,H2=!1,I2=0,F="",x=new o1.Scene,j=new o1.OrthographicCamera(-1,1,1,-1,0,1),C=new o1.ShaderMaterial({uniforms:{source:{value:null},level:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D source;uniform float level;
      const float bayer[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
      void main(){ivec2 at=ivec2(gl_FragCoord.xy);if((bayer[(at.y&3)*4+(at.x&3)]+.5)/16.>level)discard;gl_FragColor=texelFetch(source,at,0);}`});x.add(new o1.Mesh(new o1.PlaneGeometry(2,2),C)),x.children[0].frustumCulled=!1;function o(W1,P1){if(!Y1){for(let D2=x1.length-1;D2>=0;D2--)if(x1[D2].into===W1)x1[D2].staging.dispose(),x1.splice(D2,1);P1(W1);return}let O2=x1.find((D2)=>D2.into===W1);if(!O2)O2={into:W1,staging:new o1.WebGLRenderTarget(W1.width,W1.height,{minFilter:o1.NearestFilter,magFilter:o1.NearestFilter,generateMipmaps:!1})},x1.push(O2);O2.elapsed=0,O2.last=void 0,P1(O2.staging)}function O1(){if(!x1.length)return;let W1=performance.now(),P1=J.getRenderTarget(),O2=J.autoClear;J.autoClear=!1;for(let D2=x1.length-1;D2>=0;D2--){let A2=x1[D2],j2=Math.min(1,G3(A2,W1,E1)/E1);if(C.uniforms.source.value=A2.staging.texture,C.uniforms.level.value=j2,J.setRenderTarget(A2.into),J.render(x,j),j2>=1)A2.staging.dispose(),x1.splice(D2,1)}if(J.setRenderTarget(P1),J.autoClear=O2,x1.length&&!I2)I2=requestAnimationFrame(()=>{I2=0,X()})}if(location.hash.includes("debug=1"))globalThis.__shadow=()=>({soft:x1.length,near:V,region:F1,texel:S1.envShadowTexel.value,fade:S1.envNearInfo.value.w});let L1=new o1.Vector3,$1=new o1.Vector3,Z1=new o1.Vector3,N1=new o1.Vector3;U8(()=>{let W1=a1();if(P2&&P2.width!==W1)P2.dispose(),P2=null,V="",S1.envNearInfo.value.z=0,S1.envShadowNear.value=$2,X();let P1=j1();if(P1===w1.width)return;w1.setSize(P1,P1),S1.envMapSize.value=P1,P=!0,X()});let C1=null;function f1(){C1??=P8.then(()=>W8("art/environment/lamps.webp")).then((W1)=>{W1.format=o1.RedFormat,S1.envLampMap.value=W1,X()},(W1)=>{C1=null,console.warn("Lamp map",W1)})}let[b1,c1,U1,B2]=M.bounds;S1.envLampBounds.value.set(b1,c1,U1-b1,B2-c1);let p1=new o1.BufferGeometry;p1.setAttribute("position",new o1.Float32BufferAttribute(M.lamps.flatMap(([W1,P1])=>[W1,G(W1,P1)+5.2,P1]),3));let Z2=new o1.Points(p1,new o1.ShaderMaterial({uniforms:S1,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.5+projectionMatrix[1][1]*220.,2.5,9.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.72,.44),vec3(1.,.94,.79),core),envDark*(1.-.72*smoothstep(350.,1800.,envSpan))*(.70*core+.26*glow));}"}));$.add(Z2);function G2(){d=J0(Z,N,m,e);let W1=Z+" "+m.toFixed(3)+" "+e.toFixed(3);if(W1!==h)h=W1,g=F5(Z,m,e),K("env-transit").textContent="太阳正午 "+H3(g[2])+"　高度 "+J0(Z,g[2],m,e).apparent.toFixed(1)+"°";let P1=d.apparent,O2=m2(P1,-8,5),D2=1-m2(P1,1,29),A2=K3[H],j2=O??A2.cloud,z2=A2.rain,l2=A2.snow,$8=A2.haze;if(R){let f2=m2(performance.now()-R.start,0,6000);if(j2=o1.MathUtils.lerp(R.from.x,j2,f2),z2=o1.MathUtils.lerp(R.from.y,z2,f2),l2=o1.MathUtils.lerp(R.from.z,l2,f2),$8=o1.MathUtils.lerp(R.from.w,$8,f2),clearTimeout(E),f2<1&&B()&&!document.hidden)E=setTimeout(G2,450);else R=null}if(T&&Number.isFinite(A?.bearing)&&Number.isFinite(A.wind)){let f2=A.bearing*Math.PI/180;S1.envWind.value.set(-Math.sin(f2),Math.cos(f2),A.wind)}else S1.envWind.value.set(0.86,0.51,2.5);let L=m2(P1,4,35),b=(Date.parse(Z+"T12:00Z")-Date.parse(Z.slice(0,4)+"-01-01T12:00Z"))/86400000+1,l=b>=355||b<=46;S1.envIce.value=Number(l||!T&&H==="heavySnow");let J1=n6({alt:P1,cloud:j2,rain:z2,snow:l2,haze:$8,day:b,twilight:O2,daylight:L});S1.envSun.value.fromArray(d.direction),S1.envBeam.value.fromArray(J1.beam),S1.envSky.value.fromArray(J1.sky),S1.envGround.value.fromArray(J1.ground),S1.envGlow.value.fromArray(i6({alt:P1,cloud:j2,rain:z2,snow:l2,haze:$8}));let g1=m2(P1,-6,-1.5)*(1-m2(P1,2,9))*(1-j2*0.82)*(1-$8*0.6);if(S1.envSky.value.x+=0.045*g1,S1.envSky.value.y+=0.012*g1,S1.envDark.value=1-m2(P1,-6,-0.5),S1.envDark.value>0.01)f1();let d1=1-m2(P1,-9,-2);if(d1>0)for(let[f2,Q8]of[["envSky",[0.6,0.62,0.66]],["envGround",[0.58,0.58,0.6]]])S1[f2].value.set(...S1[f2].value.toArray().map((h2,A8)=>h2*(1-(1-Q8[A8])*d1)));D.update(H,O2,P1,q),K("view").parentElement.classList.toggle("night-ui",q&&P1<-1.5),S1.envWeather.value.set(j2,z2,l2,$8);let u1=(Date.parse(Z+"T12:00Z")-Date.parse(Z.slice(0,4)+"-01-01T12:00Z"))/86400000+1,F2=m2(u1,68,114)*(1-m2(u1,285,325)),X2=m2(u1,64,90)*(1-m2(u1,99,135)),E2=m2(u1,245,295)*(1-m2(u1,306,331));S1.envPhenology.value.set(F2,X2,E2,1-F2),Y.season(F2,u1),M1.copy(c).lerp(i,O2).lerp(f,g1*0.53).lerp(B1,j2*0.8*O2);let b2=Math.max(0,1-j2*1.6)*Math.max(0,1-z2*2)*Math.max(0,1-l2*2)*(1-0.5*$8);if(b2>0)z1.copy(c).lerp(I1,m2(P1,-9,-4)).lerp(V1,m2(P1,-4,0.5)).lerp(i,m2(P1,8,22)).lerp(B1,j2*0.8*O2),M1.lerp(z1,b2);$.background=q?M1:K1,S1.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),Z2.visible=q&&S1.envDark.value>0.04,K("env-date-value").textContent=Z,K("env-time-value").textContent=H3(N),K("env-date").value=Z,K("env-time").value=H3(N),K("env-slider").value=N,K("env-weather").value=T?"auto":H;for(let f2 of document.querySelectorAll("#env-weather-chips button"))f2.setAttribute("aria-pressed",String(f2.dataset.value===(T?"auto":H)));K("env-slider").style.setProperty("--progress",N/1439*100+"%"),K("env-live").setAttribute("aria-pressed",String(U)),K("env-sun").textContent="太阳高度 "+d.apparent.toFixed(1)+"°　方位 "+d.azimuth.toFixed(1)+"°",K("env-events").textContent="日出 "+H3(g[0])+"　日落 "+H3(g[1]),K("env-shadow-length").textContent=P1>0?"平地上 10 米立杆影长约 "+(10/Math.tan(P1*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let g2=q?Math.min(1,0.6+0.4*O2):1;if(a!==g2)a=g2,$.traverse((f2)=>{if(f2.material?.isMeshBasicMaterial)f2.material.userData.dayColor??=f2.material.color.clone(),f2.material.color.copy(f2.material.userData.dayColor).multiplyScalar(g2**2)});let C2=[Z,N,Math.round(e*10),Math.round(m*10),F2,q].join("/");P=P||C2!==v,v=C2,X()}function S2(W1=!1){let P1=q&&d.apparent>0;if(W1){if(P||u||D1||x1.length||P1&&Y.version!==_)X();return}S1.envShadowOn.value=P1?1:0;let O2=q&&c2().ambientOcclusion&&Q2.length>0&&K2<=1280;S1.envAO.value=O2&&t?M2:0,Y1=!1;let D2=!H2||performance.now()-_1>Q1&&!P;if(P1&&Y.version!==_)if(_=Y.version,Y1=D2,S1.envNearInfo.value.z>0)V="";else u=!0;if(D1&&!P)D1=!1,Y1=D2,P=u=!0;else if(P)D1=!1;if((P||u)&&(P1||O2)){let A2=P;if(P=!1,u=!1,O2&&A2){let j2=Y1&&t;y1.render($,Q2,1024,j2?o:void 0),t=!0,S1.envAO.value=M2}if(P1)m1(),V=""}if(P1)t1();else S1.envNearInfo.value.z=0;Y1=!1,O1()}function _2(W1,P1){let{background:O2,overrideMaterial:D2}=$,A2=J.getRenderTarget();$.background=h1,$.overrideMaterial=y;let j2=Y.group;if(j2)j2.visible=!1;if(J.setRenderTarget(W1),J.render($,P1),j2)j2.visible=!0;$.overrideMaterial=D2;let z2=S1.envShadow.value,l2=S1.envShadowNear.value;S1.envShadow.value=$2,S1.envShadowNear.value=$2,Y.renderShadow?.(J,$,P1),S1.envShadow.value=z2,S1.envShadowNear.value=l2,J.setRenderTarget(A2),$.background=O2}function t1(){let W1=a1(),P1=1/0,O2=-1/0,D2=1/0,A2=-1/0;for(let l of H1)L1.copy(l).applyMatrix4(A1.matrixWorldInverse),P1=Math.min(P1,L1.x),O2=Math.max(O2,L1.x),D2=Math.min(D2,L1.y),A2=Math.max(A2,L1.y);let j2=H1.length?Math.max(192,Math.SQRT2**Math.ceil(2*Math.log2(1.8*Math.max(O2-P1,A2-D2)))):1/0,z2=W1>0?j2/W1/S1.envShadowTexel.value:1;if(z2>=0.75){S1.envNearInfo.value.z=0;return}S1.envNearInfo.value.w=m2(Math.log(0.75/z2),0,Math.log(1.875));let l2=j2/8,$8=Math.round((P1+O2)/2/l2)*l2,L=Math.round((D2+A2)/2/l2)*l2,b=j2+"/"+$8+"/"+L;if(b!==V||!P2){let l=b===F&&P2;if(!P2)P2=new o1.WebGLRenderTarget(W1,W1,{minFilter:o1.NearestFilter,magFilter:o1.NearestFilter,generateMipmaps:!1});V=F=b,n1.position.copy(A1.position),n1.quaternion.copy(A1.quaternion),n1.updateMatrixWorld(),Object.assign(n1,{left:$8-j2/2,right:$8+j2/2,bottom:L-j2/2,top:L+j2/2,near:A1.near,far:A1.far}),n1.updateProjectionMatrix(),S1.envNearMatrix.value.multiplyMatrices(n1.projectionMatrix,n1.matrixWorldInverse),S1.envShadowNear.value=$2,S1.envNearInfo.value.z=0;let J1=Y1;Y1=Y1&&Boolean(l),o(P2,(g1)=>_2(g1,n1)),Y1=J1,S1.envShadowNear.value=P2.texture,S1.envNearInfo.value.x=W1}S1.envNearInfo.value.z=1}function m1(){k1.copy(S1.envSun.value),A1.position.copy(v1).addScaledVector(S1.envSun.value,6200),A1.lookAt(v1),A1.updateMatrixWorld();let W1=new o1.Box3().setFromPoints((Q2.length?Q2:W2).map((A2)=>A2.clone().applyMatrix4(A1.matrixWorldInverse))),P1=Math.max(W1.max.x-W1.min.x,W1.max.y-W1.min.y,1)*1.01/w1.width+4/w1.width,O2=Math.floor((W1.min.x-2)/P1)*P1,D2=Math.floor((W1.min.y-2)/P1)*P1;Object.assign(A1,{left:O2,right:O2+P1*w1.width,bottom:D2,top:D2+P1*w1.height,near:Math.max(0.1,-W1.max.z-5),far:-W1.min.z+5}),A1.updateProjectionMatrix(),S1.envShadowMatrix.value.multiplyMatrices(A1.projectionMatrix,A1.matrixWorldInverse),S1.envShadowTexel.value=(A1.right-A1.left)/w1.width,o(w1,(A2)=>_2(A2,A1))}function u2(){clearTimeout(E),R=null,S++,p=!1,O=null,K("env-report").replaceChildren(),K("weather-details").hidden=!0}function T2(){U=!1,G2(),W()}K("env-date").onchange=(W1)=>{if(_5(W1.target.value))Z=W1.target.value;T2()},K("env-time").onchange=(W1)=>{let P1=O5(W1.target.value);if(P1!==null)N=P1;T2()},K("env-slider").oninput=(W1)=>{N=Number(W1.target.value),T2()},K("env-weather").onchange=(W1)=>{if(u2(),T=W1.target.value==="auto",T)z=0,V8();else H=W1.target.value;G2(),W()},K("env-presets").onchange=(W1)=>{if(W1.target.value)Z=Z.slice(0,4)+"-"+l6[W1.target.value],W1.target.value="",T2()},K("env-live").onclick=()=>{if(U=!U,U)({date:Z,minutes:N}=R3());G2(),W()},K("env-noon").onclick=()=>{N=g[2],T2()},K("env-night").onclick=()=>{N=1260,T2()};function Z8(W1=""){let P1=K("env-report");if(!A){P1.textContent=W1;return}H=A.key,O=A.cloud,K("weather-readings").replaceChildren(...A.measurements.flatMap(([A2,j2,z2])=>{let l2=document.createElement("dt"),$8=document.createElement("dd");return l2.textContent=A2,$8.textContent=j2+z2,[l2,$8]})),K("weather-details").hidden=!1;let D2=document.createElement("a");D2.href="https://open-meteo.com/en/docs",D2.target="_blank",D2.rel="noreferrer",D2.textContent="Open-Meteo",P1.replaceChildren(D2," · 校园网格 "+A.time.replace("T"," ")+" · "+A.label+" · "+A.temperature+" °C"+(W1?" · "+W1:""))}async function V8(){if(!T||!B()||document.hidden||p||Date.now()<z)return;p=!0;let W1=++S;Z8(A?"更新中":"正在读取校园网格天气…");try{let P1=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),O2=await fetch("https://api.open-meteo.com/v1/forecast?"+P1,{signal:AbortSignal.timeout(9000)});if(!O2.ok)throw Error("weather");let{current:D2}=await O2.json();if(W1!==S)return;let A2=Z0(D2);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(A2.key!==H||Math.abs(A2.cloud-(O??K3[H].cloud))>0.03))R={from:S1.envWeather.value.clone(),start:performance.now()};A=A2;try{localStorage.setItem(w,JSON.stringify(D2))}catch{}z=Date.now()+900000,Z8(),G2()}catch{if(W1!==S)return;z=Date.now()+120000,Z8(A?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(W1===S)p=!1}}K("env-grid").onclick=()=>{u2(),T=!0,z=0,V8(),G2(),W()};let w2=K("env-button"),q2=K("env-panel");function s2(W1){v3(q2,w2,W1)}w2.onclick=()=>s2(w2.getAttribute("aria-expanded")!=="true"),w2.addEventListener("keydown",(W1)=>{if(W1.key==="Escape")s2(!1)}),K("view").parentElement.addEventListener("pointerdown",(W1)=>{if(!q2.hidden&&!q2.contains(W1.target)&&!w2.contains(W1.target)&&!(g3()&&W1.target.closest("#orbit-canvas,#pins"))&&!W1.target.closest(".zoom,.orientation"))s2(!1)}),q2.addEventListener("keydown",(W1)=>{if(W1.key==="Escape")s2(!1),w2.focus()});let R8=()=>{if(!B()||document.hidden)return;if(V8(),!U)return;let W1=R3();if(W1.date!==Z||W1.minutes!==N)({date:Z,minutes:N}=W1),G2()};return setInterval(R8,1e4),document.addEventListener("visibilitychange",R8),G2(),{renderShadow:S2,suspend(){D.suspend(),clearTimeout(E),R=null},resume(){D.resume()},invalidate(){P=!0,a=-1,G2()},recast(){D1=!0,a=-1,G2()},motion(W1){H2=W1},focus(W1,P1){if(!r.equals(P1.matrixWorld)||P1.zoom!==G1)r.copy(P1.matrixWorld),G1=P1.zoom,_1=performance.now();if(Y2.dataset.tone==="sky"&&d.apparent<16&&d.apparent>-9){let g1=Math.atan2(P1.position.x-W1.x,P1.position.z-W1.z),d1=Math.cos(g1)*S1.envSun.value.x-Math.sin(g1)*S1.envSun.value.z,u1=Math.round(50+d1*64);if(u1!==J2)J2=u1,Y2.style.setProperty("--sun-side",u1+"%")}let O2=(P1.right-P1.left)/P1.zoom,D2=(P1.top-P1.bottom)/P1.zoom;if(S1.envSpan.value=D2,H1.length=0,P1.matrixWorld.extractBasis($1,Z1,N1),N1.negate(),N1.y<-0.05)for(let g1 of[P1.left,P1.right])for(let d1 of[P1.top,P1.bottom])for(let u1 of[-4,30]){let F2=L1.copy(P1.position).addScaledVector($1,g1/P1.zoom).addScaledVector(Z1,d1/P1.zoom);H1.push(F2.clone().addScaledVector(N1,(W1.y+u1-F2.y)/N1.y))}let A2=1/Math.max(0.33,(P1.position.y-W1.y)/P1.position.distanceTo(W1)),j2=Math.max(O2,D2*A2)+Math.min(1100,150/Math.max(0.07,S1.envSun.value.y)),z2=[320,640,1280,2560].find((g1)=>g1>=j2),l2=Math.min(1,Math.max(0,Math.log(j2/400)/Math.log(3.2)));M2=1-l2*l2*(3-2*l2);let $8=z2?Math.round(W1.x/(z2*0.75))*z2*0.75:0,L=z2?Math.round(W1.z/(z2*0.75))*z2*0.75:0,b=[z2,$8,L].join("/");if(b!==F1){if(F1=b,P=!0,t=!1,Q2.length=0,K2=z2||0,z2)for(let g1 of[-z2,z2])for(let d1 of[-z2,z2])for(let u1 of[-20,150])Q2.push(new o1.Vector3($8+g1,u1,L+d1))}S1.envFocus.value.copy(W1),S1.envEye.value.copy(o6.subVectors(W1,P1.position).normalize());let l=39.992-W1.z/111034.48,J1=116.304+W1.x/85403.82;if(Math.max(Math.abs(l-m),Math.abs(J1-e))>=0.0001)m=l,e=J1,G2(),clearTimeout(s),s=setTimeout(()=>{if(q&&d.apparent>0&&k1.angleTo(S1.envSun.value)>0.0004)P=!0,X()},180)},physical(W1){q=W1,S1.envPhysical.value=Number(W1),P=!0,G2()},write(W1){if(!U)W1.set("date",Z),W1.set("time",H3(N));if(!T)W1.set("weather",H);if(!T&&O!==null)W1.set("cloud",O)},restore(W1){let P1=T;u2();let O2=Number(W1.get("cloud"));if(W1.has("cloud")&&Number.isFinite(O2)&&O2>=0&&O2<=1)O=O2;let D2=O5(W1.get("time")),A2=_5(W1.get("date"))?W1.get("date"):null;if(U=D2===null&&!A2,{date:Z,minutes:N}=R3(),A2)Z=A2;if(D2!==null)N=D2;if(T=!Object.hasOwn(K3,W1.get("weather")),H=T?A?.key||"clear":W1.get("weather"),T){if(O=A?.cloud??null,!P1)z=0;Z8(A?"":Date.now()<z?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),V8()}G2()}}}import*as U2 from"three";function P5($,J){let Y=new Int16Array(J);if(Y.length!==$.cols*$.rows)throw Error("Terrain dimensions");for(let B=1;B<$.cols;B++)Y[B]+=Y[B-1];for(let B=1,D=$.cols;B<$.rows;B++)for(let I=0;I<$.cols;I++,D++)Y[D]+=Y[D-$.cols]+(I?Y[D-1]-Y[D-$.cols-1]:0);let[M,G]=$.bounds,X=$.step,W=(B,D,I)=>Math.max(D,Math.min(I,B));function K(B,D){let I=W((B-M)/X,0,$.cols-1.00001),Z=W((D-G)/X,0,$.rows-1.00001),N=Math.floor(I),H=Math.floor(Z),U=H*$.cols+N,q=I-N,P=Z-H;if(q+P<=1)return(Y[U]+(Y[U+1]-Y[U])*q+(Y[U+$.cols]-Y[U])*P)/100;let R=U+$.cols+1;return(Y[R]+(Y[R-1]-Y[R])*(1-q)+(Y[R-$.cols]-Y[R])*(1-P))/100}return{h:Y,height:K}}import*as X0 from"three";var L5=new Map;function x3($){let J=L5.get($);if(!J||J.retryAt&&Date.now()>=J.retryAt)J={retryAt:0},J.promise=W8("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((Y)=>{return Y.anisotropy=8,Y}).catch((Y)=>{throw J.retryAt=Date.now()+30000,Y}),L5.set($,J);return J.promise}var Y0={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function C5(){S1.envTier.value=c2().surfaceDetail?I3.indexOf(Y8.tier):0}C5();U8(C5);function T5($=c2()){let J=$.textureSize>=1024;return{albedo:J?"materials-1k":"materials-preview",normal:J?"materials-normal-1k":null}}var s6=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],r6=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],R5={materialInfo:{value:s6.map(($)=>new X0.Vector4(...$))},materialMean:{value:r6.map(($)=>new X0.Vector4(...$))}},q5=`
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
`;import*as V2 from"three";async function Q0($="art/3d/"){let J=(y,y1)=>p2($+y,{read:y1,fetcher:I8}),Y=new V2.TextureLoader,M=["geography","sinolc"].map((y)=>M3($+y+"-first.webp")||$+y+".webp"),G=(y)=>S8((y1)=>W8(y,y1?{cache:"reload"}:void 0)),X=$==="art/tsinghua/",[W,K,B,D,I,Z,N,H]=await Promise.all([J("geography.json","json"),p2(e3($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:I8}),...M.map(G),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((y)=>G($+y)),X?G($+"ground-extent.png"):null]),U=new V2.DataTexture(new Uint8Array([0,0,0,255]),1,1);if(U.needsUpdate=!0,H)H.format=V2.RedFormat,H.flipY=!1,H.generateMipmaps=!1,H.minFilter=V2.LinearFilter,H.magFilter=V2.LinearFilter,H.needsUpdate=!0;let q=()=>{},P=new Set;function R(y,y1,h1=!1){if(P.has(y))return;P.add(y),Y.load($+y1,(v1)=>{if(v1.flipY=!1,v1.generateMipmaps=!1,v1.minFilter=V2.NearestFilter,v1.magFilter=V2.NearestFilter,h1)v1.format=V2.RedFormat;v1.needsUpdate=!0,v[y].value=v1,q()},void 0,()=>P.delete(y))}let{h:E,height:O}=P5(W,K),[S,T,z,A]=W.bounds,p=W.step,w=new Float32Array(E.length*3);for(let y=0;y<W.rows;y++)for(let y1=0;y1<W.cols;y1++){let h1=y*W.cols+y1;w[3*h1]=S+p*y1,w[3*h1+1]=E[h1]/100,w[3*h1+2]=T+p*y}let m=new V2.BufferAttribute(w,3),e=new Int16Array(E.length*3);for(let y=0;y<W.rows;y++)for(let y1=0;y1<W.cols;y1++){let h1=y*W.cols+y1,v1=y1>0?h1-1:h1,$2=y1<W.cols-1?h1+1:h1,Y2=y>0?h1-W.cols:h1,J2=y<W.rows-1?h1+W.cols:h1,W2=(E[v1]-E[$2])/(100*p*($2-v1||1)),Q2=(E[Y2]-E[J2])/(100*p*((J2-Y2)/W.cols||1)),K2=Math.hypot(W2,1,Q2);e[3*h1]=Math.round(W2/K2*32767),e[3*h1+1]=Math.round(32767/K2),e[3*h1+2]=Math.round(Q2/K2*32767)}let h=new V2.BufferAttribute(e,3,!0);for(let y of[D,I,Z,N])y.format=V2.RedFormat;for(let y of[B,D,I,Z,N])y.flipY=!1,y.generateMipmaps=!1,y.minFilter=V2.NearestFilter,y.magFilter=V2.NearestFilter,y.needsUpdate=!0;if(M.some((y)=>y.includes("-first.webp")))Q3.then(()=>Promise.all(["geography","sinolc"].map((y)=>G($+y+".webp")))).then(([y,y1])=>{y1.format=V2.RedFormat;for(let h1 of[y,y1])h1.flipY=!1,h1.generateMipmaps=!1,h1.minFilter=V2.NearestFilter,h1.magFilter=V2.NearestFilter,h1.needsUpdate=!0;v.cover.value.dispose(),v.sino.value.dispose(),v.cover.value=y,v.sino.value=y1,q()},(y)=>console.warn("Full class rasters",$,y));let g=!1,d=!1,v={...S1,lawnField:{value:U},lawnReady:{value:0},sportCover:{value:N},sportGrain:{value:U},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:U},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new V2.Vector3(1,1,1))},sceneClass:{value:Z},sino:{value:D},evidence:{value:I},compareWater:{value:!1},satellite:{value:U},baseline:{value:0},outlines:{value:!0},cover:{value:B},chm:{value:U},bounds:{value:new V2.Vector4(S,T,z-S,A-T)},base:{value:W.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1},groundExtent:{value:H||U}},a=$==="art/tsinghua/"?{REGIONAL:1}:{},M1=new V2.ShaderMaterial({uniforms:v,defines:a,vertexShader:`
    uniform vec4 bounds;varying vec3 ground,smoothNormal;varying vec2 mapUV;
    void main(){ground=position;smoothNormal=normal;mapUV=(position.xz-bounds.xy)/bounds.zw;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    ${J8}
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
    }`}),c=new V2.Group,K1=72,i=[],B1=new Uint32Array((W.cols-1)*(W.rows-1)*6),f=0,V1=new V2.BufferAttribute(B1,1);for(let y=0;y<W.rows-1;y+=K1)for(let y1=0;y1<W.cols-1;y1+=K1){let h1=Math.min(y1+K1,W.cols-1),v1=Math.min(y+K1,W.rows-1),$2=f,Y2=1/0,J2=-1/0;for(let K2=y;K2<=v1;K2++)for(let M2=y1;M2<=h1;M2++){let t=K2*W.cols+M2;if(Y2=Math.min(Y2,E[t]),J2=Math.max(J2,E[t]),K2===v1||M2===h1)continue;B1[f++]=t,B1[f++]=t+W.cols,B1[f++]=t+1,B1[f++]=t+W.cols,B1[f++]=t+W.cols+1,B1[f++]=t+1}let W2=new V2.BufferGeometry;W2.setAttribute("position",m),W2.setAttribute("normal",h),W2.setIndex(V1),W2.setDrawRange($2,f-$2),W2.boundingBox=new V2.Box3(new V2.Vector3(S+y1*p,Y2/100,T+y*p),new V2.Vector3(S+h1*p,J2/100,T+v1*p)),W2.boundingSphere=W2.boundingBox.getBoundingSphere(new V2.Sphere);let Q2=new V2.Mesh(W2,M1);i.push(Q2),c.add(Q2)}let I1=new V2.ShaderMaterial({uniforms:v,defines:{...a,SOLID:1},vertexShader:M1.vertexShader,fragmentShader:M1.fragmentShader}),z1=[];for(let y=0;y<W.rows-1;y+=K1)for(let y1=0;y1<W.cols-1;y1+=K1)z1.push([y1,y,Math.min(y1+K1,W.cols-1),Math.min(y+K1,W.rows-1)]);P8.then(()=>a6(B.image)).then((y)=>{if(!y)return;let y1=z1.map(([v1,$2,Y2,J2])=>{let W2=Math.max(0,Math.floor(v1/(W.cols-1)*y.width)-1),Q2=Math.min(y.width-1,Math.ceil(Y2/(W.cols-1)*y.width)+1),K2=Math.max(0,Math.floor($2/(W.rows-1)*y.height)-1),M2=Math.min(y.height-1,Math.ceil(J2/(W.rows-1)*y.height)+1);for(let t=K2>>4;t<=M2>>4;t++)for(let F1=W2>>4;F1<=Q2>>4;F1++)if(!y.full[t*y.cols+F1])return!1;return!0});if(!y1.some(Boolean))return;let h1=new V2.Mesh(new V2.BufferGeometry,I1);h1.geometry.setAttribute("position",new V2.Float32BufferAttribute(new Float32Array(9),3)),h1.geometry.setAttribute("normal",new V2.Float32BufferAttribute(new Float32Array(9),3)),h1.frustumCulled=!1,s8(h1,()=>{h1.geometry.dispose(),i.forEach((v1,$2)=>{if(y1[$2])v1.material=I1}),q()})}).catch((y)=>console.warn("Ground coverage",y));let j1=new V2.BufferGeometry;j1.setAttribute("position",m),j1.setAttribute("normal",h),j1.setIndex(V1),j1.boundingBox=i.reduce((y,y1)=>y.union(y1.geometry.boundingBox),new V2.Box3),j1.boundingSphere=j1.boundingBox.getBoundingSphere(new V2.Sphere);let r1=new V2.Mesh(j1,M1);r1.visible=!1,c.add(r1);let w1=new Map;function A1(y){if(w1.has(y))return w1.get(y);let y1=Math.ceil((W.cols-1)/y),h1=Math.ceil((W.rows-1)/y),v1=new Uint32Array(y1*h1*6),$2=0;for(let J2=0;J2<W.rows-1;J2+=y)for(let W2=0;W2<W.cols-1;W2+=y){let Q2=Math.min(W2+y,W.cols-1),K2=Math.min(J2+y,W.rows-1),M2=J2*W.cols+W2,t=J2*W.cols+Q2,F1=K2*W.cols+W2,s=K2*W.cols+Q2;v1[$2++]=M2,v1[$2++]=F1,v1[$2++]=t,v1[$2++]=F1,v1[$2++]=s,v1[$2++]=t}let Y2=new V2.BufferAttribute(v1.subarray(0,$2),1);return w1.set(y,Y2),Y2}return{mesh:c,height:O,info:W,thematic:v,merge(y,y1=1){let h1=y1===!0?2:y1||1,v1=h1>1?A1(h1):V1;if(j1.index!==v1)j1.setIndex(v1);if(r1.visible===y)return;r1.visible=y;for(let $2 of i)$2.visible=!y},detail(y,y1,h1){if(y<0.6&&!d)d=!0,S8(()=>W8($+"lawn-field.webp",{priority:"low"})).then((v1)=>{v1.format=V2.RedFormat,v1.generateMipmaps=!1,v1.minFilter=V2.LinearFilter,v1.magFilter=V2.LinearFilter,v1.needsUpdate=!0,v.lawnField.value=v1,v.lawnReady.value=1,q()}).catch(()=>{d=!1});if(y>=0.16||v.sportReady.value||g)return;if(!W.sportsBounds?.some(([v1,$2,Y2,J2])=>y1.x+h1>=v1&&y1.x-h1<=Y2&&y1.z+h1>=$2&&y1.z-h1<=J2))return;g=!0,x3("athletics-grain").then((v1)=>{v.sportGrain.value=v1,v.sportReady.value=1,q()}).catch(()=>{}).finally(()=>{g=!1})},onChange(y){q=y},set(y,y1){if(y==="baseline"&&y1===1)R("satellite","sentinel-rgb.webp");if(y==="canopyHeights"&&y1)R("chm","canopy.png",!0);if((y==="contours"||y==="districtView")&&y1)R("districtTex","districts.png");v[y].value=y1}}}async function a6($){let J=$?.width,Y=$?.height;if(!J||!Y||typeof OffscreenCanvas!=="function")return null;let M=Math.ceil(J/16),G=Math.ceil(Y/16),X=new Uint8Array(M*G).fill(1),W=128,K=new OffscreenCanvas(J,W),B=K.getContext("2d",{willReadFrequently:!0});if(!B)return null;for(let D=0;D<Y;D+=W){let I=Math.min(W,Y-D);B.clearRect(0,0,J,W),B.drawImage($,0,D,J,I,0,0,J,I);let Z=B.getImageData(0,0,J,I).data;for(let N=0;N<I;N++){let H=(D+N>>4)*M,U=N*J*4;for(let q=0;q<J;q++)if(Z[U+q*4+3]<1)X[H+(q>>4)]=0}await new Promise((N)=>setTimeout(N,0))}return{width:J,height:Y,cols:M,full:X}}import*as L2 from"three";function S5($,J){let{band:Y,stroke:M,crossing:G,polygon:X,guideArrow:W}=J;for(let K of $){let P=function(E,O,S){if(!q.has(E))q.set(E,{type:O,points:[]});q.get(E).points.push(S)},R=function(E=new Set){for(let[O,S]of q)if(!E.has(O)){if(S.points.length>=2)M(S.type,S.points);q.delete(O)}},B=K.sections,D=K.axis==="x",I=K.name==="成府路",Z=(E,O)=>D?[E,O]:[O,E],N=(E)=>K.openings.some(([O,S])=>E>=O&&E<=S),H=(E,O,S)=>{let[T,z,A,p,w]=E;return Z(T,O<0?z+(A-z)*S:p+(w-p)*S)};for(let E of K.links){let O=E.kind==="footway",S=E.kind==="cycleway";J.link(E.points,O?2.2:S?3.3:E.kind==="service"?4.2:6,O?"#b9b2a2":S?"#93958d":"#777a76",O?2:1)}let U=(E,O)=>K.shoulderOpenings[E].some(([S,T])=>O>=S&&O<=T),q=new Map;for(let E=0;E<B.length;E++){let w=function(m,e,h){p.add(m),P(m,e,h)},[O,S,T,z,A]=B[E];if(E){let[m,e,h,g,d]=B[E-1],v=(O+m)/2,a=(M1,c,K1,i,B1,f,V1)=>Y(Z(m,M1),Z(m,c),Z(O,K1),Z(O,i),B1,f,V1);a(e,d,A,S,"#757775",0.09,1);{if(!N(v)&&(g-h>0.45||z-T>0.45)){if(a(h,g,z,T,I?"#b5b2a5":"#7b9055",0.115,I?2:5),!I&&g-h>1.2&&z-T>1.2)a(h,h+0.2,T+0.2,T,"#b7b2a3",0.125,0),a(g-0.2,g,z,z-0.2,"#b7b2a3",0.125,0)}if(!D&&!U(1,v)){let M1=(c)=>c<135?1.15+0.8*Math.max(0,(c+460)/595):2.1;a(d,d+M1(m),A+M1(O),A,"#b8ad9c",0.074,2)}else if(I)for(let M1 of[-1,1]){if(U(M1<0?0:1,v))continue;let c=M1<0?e:d,K1=M1<0?S:A;a(c,c+M1*1.5,K1+M1*1.5,K1,"#a4a58a",0.092,1),a(c+M1*1.5,c+M1*4.7,K1+M1*4.7,K1+M1*1.5,"#999a93",0.087,1)}}}if(N(O)){R();continue}let p=new Set;if(z-T<0.45)w("center","opposing",Z(O,(z+T)/2));for(let m of[-1,1]){let e=m<0?S:A;if(!U(m<0?0:1,O))w("edge"+m,"edge",Z(O,e-m*0.28));if(K.dividedRuns.some(([g,d,v])=>g===m&&O>=d&&O<=v)){let g=K.dividedLanes;for(let d=1;d<g;d++)w(m+"lane"+d,"lane",H(B[E],m,d/g))}else if(D)w("cycle"+m,"edge",Z(O,e-m*2.65));if(E%22===12){let g=(D?1:-1)*m;W(H(B[E],m,0.5),D?[g,0]:[0,g])}}R(p)}R();for(let E of K.crossingStations){let O=B.findIndex((w)=>w[0]>=E);if(O<=0)continue;let S=B[O-1],T=B[O],z=(E-S[0])/(T[0]-S[0]),A=(w)=>S[w]+z*(T[w]-S[w]),p=A(3)-A(2)>1?[[A(1),A(2)],[A(3),A(4)]]:[[A(1),A(4)]];for(let[w,m]of p)G([Z(E,w+0.25),Z(E,m-0.25)],4);for(let w of[-1,1]){let m=(D?1:-1)*w,e=E-m*4.1,h=w<0?A(1):A(3),g=w<0?A(2):A(4);M("stop",[Z(e,h+0.25),Z(e,g-0.25)])}}if(!D){let E=B.find((A)=>A[0]>=144),O=B.find((A)=>A[0]>=168),S=(E[2]+E[3])/2,T=(O[2]+O[3])/2,z=(A)=>Z(E[0]+(O[0]-E[0])*A,S+(T-S)*A);for(let A=1;A<11;A++){let p=A/11,[w,m]=z(p),e=p*1.75;X([[w-e,m+0.85],[w+e,m-0.85],[w+e,m-0.55],[w-e,m+1.15]],"#e2decd",0.158)}}}}function j5($,J){let{stroke:Y,polygon:M,profile:G,atDistance:X,flat:W,quad:K,beam:B}=J;for(let D of $.edges)Y("seam",D);for(let D of $.observedEdges)Y("curbJoint",D);for(let D of $.parking)M(D.ring,"#96948b",0.074);for(let D of $.bikes)M(D.ring,"#b2aa9b",0.074);for(let D of $.parking)for(let I of D.rows)Y("parking",I);for(let D of $.bikes)for(let[I,Z]of D.rows){let N=W(...I,0.73),H=W(...Z,0.73);B(W(...I,0.07),N,0.052,"#827e72"),B(N,H,0.052,"#a29e92"),B(H,W(...Z,0.07),0.052,"#827e72")}for(let D of $.stairs){let I=G(D.points,1.25),Z=I.at(-1).d,N=D.count||Math.max(2,Math.round(Z/0.43)),H=(P,R)=>[-1,1].map((E)=>W(P.x+E*P.nx*D.width/2,P.z+E*P.nz*D.width/2,R)),U=H(I[0],0.085),q;for(let P=1;P<=N;P++){let R=H(X(I,P*Z/N),0.085),E=Math.max(...[...U,...R].map((S)=>S[1])),O=([S,,T],z)=>[S,z,T];if(K(O(U[0],E),O(U[1],E),O(R[1],E),O(R[0],E),P%2?"#b1aa97":"#b9b19e"),q!==void 0)K(O(U[0],q),O(U[1],q),O(U[1],E),O(U[0],E),"#948d7c");q=E,U=R}}for(let D of $.fixtures){let[I,Z]=D.p;if(D.type==="bollard"){B(W(I,Z,0.04),W(I,Z,0.85),0.18,"#787971");continue}let[N,H]=D.dir,U=(q,P,R)=>W(I+q*N-P*H,Z+q*H+P*N,R);if(B(U(-3.4,0,0),U(-3.4,0,2.9),0.12,"#6f777a"),K(U(-3.4,-0.05,1.7),U(-3.4,0.55,1.7),U(-3.4,0.55,2.85),U(-3.4,-0.05,2.85),"#c9cfd2"),B(U(-3.4,0.25,2.86),U(-3.4,0.25,2.98),0.62,"#3f6f9a"),D.shelter){for(let O of[-2.8,0,2.8])B(U(O,0.95,0),U(O,0.95,2.55),0.1,"#737a7d"),B(U(O,-0.19999999999999998,0),U(O,-0.19999999999999998,2.55),0.08,"#737a7d");let E=(O,S,T)=>U(O,S,T);K(E(-3.1,-0.6,2.75),E(3.1,-0.6,2.75),E(3.1,1.2,2.75),E(-3.1,1.2,2.75),"#c8cbca"),K(E(-3.1,-0.6,2.55),E(3.1,-0.6,2.55),E(3.1,1.2,2.55),E(-3.1,1.2,2.55),"#8e9394");for(let[O,S,T,z]of[[-3.1,-0.6,3.1,-0.6],[-3.1,1.2,3.1,1.2],[-3.1,-0.6,-3.1,1.2],[3.1,-0.6,3.1,1.2]])K(E(O,S,2.55),E(T,z,2.55),E(T,z,2.75),E(O,S,2.75),"#aeb2b2");K(U(-2.8,0.95,0.25),U(2.8,0.95,0.25),U(2.8,0.95,2.2),U(-2.8,0.95,2.2),"#93a3a6");for(let O of[0.83,1.0699999999999998])K(U(2.15,O,0.1),U(2.8,O,0.1),U(2.8,O,2.1),U(2.15,O,2.1),"#d9dcd4");K(U(2.15,0.83,2.1),U(2.8,0.83,2.1),U(2.8,1.0699999999999998,2.1),U(2.15,1.0699999999999998,2.1),"#9ea3a3")}if(D.bench||D.shelter)B(U(-1.6,0.55,0.46),U(1.6,0.55,0.46),0.38,"#8a8f90")}}var f3={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function z5($,J,Y=f3.crosswalk.depth,M){let{bar:G,gap:X}=f3.crosswalk,W=$.at(-1).d,K=Math.floor((W+X)/(G+X)),B=(W-(K-1)*(G+X))/2,D=[];for(let I=0;I<K;I++){let Z=J($,B+I*(G+X)),[N,H]=M||[Z.nx,Z.nz],U=Y/(2*Math.hypot(N,H));D.push([[-1,1].map((q)=>[Z.x+q*N*U,Z.z+q*H*U]),G])}return D}var t6={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function K0({center:$,direction:J,length:Y,movement:M}){let G=Math.hypot(...J),X=J[0]/G,W=J[1]/G;return t6[M].map(([K,B])=>[$[0]+Y*(B*X+K*W),$[1]+Y*(B*W-K*X)])}var J3="#eee9d9",k5="#c7c6b6",H0=new Map;function _8($){if(!H0.has($))H0.set($,[1,3,5].map((J)=>parseInt($.slice(J,J+2),16)/255));return H0.get($)}var w5="#6b6d6a",e6="#999791";async function g5(){let $=M3("art/environment/city-first.webp"),[J,Y,M,G]=await Promise.all([p2("art/3d/surfaces.json",{fetcher:I8}),p2("data/zhongguancun-avenue.json",{fetcher:I8}),S8((K)=>W8($||"art/environment/city-preview.webp?v=16200",K?{cache:"reload"}:void 0)),S8((K)=>W8("art/environment/city-land.webp?v=1",K?{cache:"reload"}:void 0))]);M.anisotropy=4,S1.envCityMap.value=M,M.userData.standIn=Boolean($),S1.envLandMap.value=G;let X=(K)=>p2(K,{read:"blob"}).then((B)=>new Response(B.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),W=P8.then(()=>Promise.all([X("art/3d/paving.bin.gz"),X("art/3d/bridge-decks.bin.gz"),p2("art/3d/footbridges.json")])).then(([K,B,D])=>({packed:K,deckBuffer:B,footbridges:D}));return{data:J,avenue:Y,context:M,heavy:W}}function v5($,J,Y,M,{data:G,avenue:X,context:W,heavy:K},B){let D=W,{height:I}=J,Z=new L2.Group,N=new L2.Group,H=new L2.Group,U=new Map;$.add(Z,N),H.visible=!1,Z.add(H);let[q,P,R,E]=t8,O=new L2.PlaneGeometry(R-q,E-P,180,150);O.rotateX(-Math.PI/2),O.translate((R+q)/2,0,(P+E)/2);let S=O.attributes.position;for(let v=0;v<S.count;v++)S.setY(v,M(S.getX(v),S.getZ(v))-0.7);let T=new L2.ShaderMaterial({uniforms:J.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}",fragmentShader:`${J8}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`}),z=new L2.Mesh(O,T);z.renderOrder=Q5,$.add(z);let A=!1,p=0;if(D.userData.standIn)Q3.then(()=>S8(()=>W8("art/environment/city-preview.webp?v=16200"))).then((v)=>{if(v.anisotropy=4,S1.envCityMap.value===D)S1.envCityMap.value=v,Y();D.dispose(),D=v},(v)=>console.warn("City map",v));function w(v){let a=c2().textureSize>=1024?6:3;if(A||v>a||Date.now()<p)return;A=!0,U3.then(()=>W8("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((M1)=>{M1.anisotropy=4,S1.envCityMap.value=M1,D.dispose(),Y()},()=>{A=!1,p=Date.now()+30000})}let m=[],e=!1,g={data:G,roads:Z,sports:N,outer:z,guide:H,detail:w,setWide:(v)=>{e=v;for(let a of m)a.setWide(v)}};Promise.all([K,g8()]).then(([v])=>d(v)).catch((v)=>console.error("Campus surfaces",v));function d({packed:v,deckBuffer:a,footbridges:M1}){function c(F,x,j,C,o,O1=0,L1=null){let $1=F.id+":"+Math.floor(x[0]/175)+","+Math.floor(x[2]/175),Z1=U.get($1);if(!Z1)Z1={group:F,p:[],c:[],k:[],a:[]},U.set($1,Z1);if(Z1.p.push(...x,...j,...C),Z1.c.push(...o,...o,...o),Z1.k.push(O1,O1,O1),F===N)Z1.a.push(...L1?L1.flat():[0,0,0,0,0,0,0,0,0])}function K1(F,x,j){return[F,I(F,x)+j,x]}function i(F,x,j,C,o,O1,L1=0,$1=null){c(F,x,j,C,O1,L1,$1&&[$1[0],$1[1],$1[2]]),c(F,x,C,o,O1,L1,$1&&[$1[0],$1[2],$1[3]])}let B1={groundExtent:B?.groundExtent??{value:null},extentBounds:B?.bounds??{value:new L2.Vector4(0,0,1,1)}},f=2,V1={value:0},I1=new L2.Vector2,z1=(F)=>new L2.ShaderMaterial({side:L2.DoubleSide,uniforms:{...J.thematic,...B1,...F?{linePixel:V1}:{}},defines:{...B?.groundExtent?{GROUND_EXTENT:1}:{},...F?{LINES:1}:{}},...F?{transparent:!0,depthWrite:!1,blending:L2.CustomBlending,blendEquation:L2.AddEquation,blendSrc:L2.SrcAlphaFactor,blendDst:L2.OneMinusSrcAlphaFactor,blendSrcAlpha:L2.ZeroFactor,blendDstAlpha:L2.OneFactor}:{},vertexShader:`
    attribute vec3 tint;attribute float surface;varying vec3 ink,p;varying float k;
    #ifdef LINES
    attribute vec3 across;uniform float linePixel;varying float cover;
    #endif
    void main(){
      p=position;ink=tint;k=surface;
      #ifdef LINES
      // Half width in metres against the half width LINE_PX pixels need here (linePixel: metres
      // per pixel of the orthographic view, 0 when unknown).
      float hw=length(across),need=.5*${f.toFixed(2)}*linePixel;cover=1.;
      if(hw>0. && hw<need){p+=across*(need/hw-1.);cover=hw/need;}
      #endif
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`
    ${J8}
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
    }`}),j1=z1(!1),r1=z1(!0);function w1(F,x,j){if(!j.isOrthographicCamera){V1.value=0;return}let C=F.getRenderTarget(),o=C?C.height:F.getDrawingBufferSize(I1).y;V1.value=(j.top-j.bottom)/j.zoom/Math.max(1,o)}function A1(F,x=2.4){let j=[],C=0;for(let o=1;o<F.length;o++){let[O1,L1]=F[o-1],[$1,Z1]=F[o],N1=$1-O1,C1=Z1-L1,f1=Math.hypot(N1,C1);if(f1<0.003)continue;let b1=Math.ceil(f1/x);for(let c1=0;c1<b1;c1++)j.push([O1+N1*c1/b1,L1+C1*c1/b1,C+f1*c1/b1]);C+=f1}if(C)j.push([...F.at(-1),C]);return j.map(([o,O1,L1],$1)=>{let Z1=j[Math.max(0,$1-1)],N1=j[Math.min(j.length-1,$1+1)],C1=N1[0]-Z1[0],f1=N1[1]-Z1[1],b1=Math.hypot(C1,f1)||1;return{x:o,z:O1,d:L1,nx:-f1/b1,nz:C1/b1}})}function y(F,x,j){let C=F.x+x*F.nx,o=F.z+x*F.nz;return[C,j===null?I(C,o):j,o]}function y1(F,x,j){let C={};for(let o of["x","z","nx","nz","d"])C[o]=F[o]+(x[o]-F[o])*j;return C}function h1(F,x,j,C,o,O1,L1=0,$1=null){let Z1=_8(o);for(let N1=1;N1<x.length;N1++){let C1=x[N1-1],f1=x[N1];if(f1.d<=C1.d)continue;for(let b1=C1.d;b1<f1.d-0.00001;){let c1=$1?$1[0]+$1[1]:1,U1=b1-Math.floor((b1+0.0000001)/c1)*c1,B2=!$1||U1<$1[0]-0.0000001,p1=$1?Math.min(f1.d,b1-U1+(B2?$1[0]:c1)):f1.d;if(B2){let Z2=y1(C1,f1,(b1-C1.d)/(f1.d-C1.d)),G2=y1(C1,f1,(p1-C1.d)/(f1.d-C1.d)),S2=[[Z2,-1],[Z2,1],[G2,1],[G2,-1]],_2=S2.map(([t1,m1])=>{let u2=y(t1,j+m1*C/2,null);return u2[1]+=O1,u2});i(F,..._2,Z1,L1,F===N?S2.map(([t1,m1])=>[t1.nx*m1*C/2,0,t1.nz*m1*C/2]):null)}b1=p1}}}function v1(F,x,j,C,o){let O1=new L2.Vector3(...x),L1=new L2.Vector3(...j),$1=L1.clone().sub(O1).normalize(),Z1=new L2.Vector3().crossVectors($1,Math.abs($1.y)>0.9?new L2.Vector3(1,0,0):new L2.Vector3(0,1,0)).normalize().multiplyScalar(C/2),N1=new L2.Vector3().crossVectors($1,Z1).normalize().multiplyScalar(C/2),C1=(U1)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([B2,p1])=>U1.clone().addScaledVector(Z1,B2).addScaledVector(N1,p1).toArray()),f1=C1(O1),b1=C1(L1),c1=_8(o);for(let U1=0;U1<4;U1++)i(F,f1[U1],f1[(U1+1)%4],b1[(U1+1)%4],b1[U1],c1);i(F,...b1,c1)}let $2=new DataView(v);for(let F=0;F<$2.byteLength;F+=14){let x=$2.getUint16(F+12,!0),j=[0,4,8].map((C)=>K1($2.getInt16(F+C,!0)/16,$2.getInt16(F+C+2,!0)/16,0.032));c(Z,...j,_8(x===1?w5:x===4?"#a09b90":e6),x)}let Y2=new DataView(a);for(let F=0;F<Y2.byteLength;F+=40){if(Y2.getUint8(F+39))continue;let x=[0,12,24].map((j)=>[0,4,8].map((C)=>Y2.getFloat32(F+j+C,!0)));c(Z,...x,[36,37,38].map((j)=>Y2.getUint8(F+j)/255))}function J2(F,x){let j=1;while(j<F.length-1&&F[j].d<x)j++;let C=F[j-1],o=F[j];return y1(C,o,L2.MathUtils.clamp((x-C.d)/(o.d-C.d),0,1))}function W2(F,x,j=0){let C=f3[F];h1(Z,x,j,C.width,C.color||J3,C.lift??0.158,0,C.pattern)}function Q2(F,x,j){for(let[C,o]of z5(A1(F,1),J2,x,j))h1(Z,A1(C,1),0,o,"#dedbcc",0.162)}function K2(F,x,j){let C=L2.ShapeUtils.triangulateShape(F.map(([o,O1])=>new L2.Vector2(o,O1)),[]);for(let o of C)c(Z,...o.map((O1)=>K1(...F[O1],j)),_8(x))}let M2=X.sections,t=(F)=>X.openings.some(([x,j])=>F>=x&&F<=j);function F1(F,x,j){return K1(F,x,j)}function s(F,x){if(x<M2[0][0]||x>M2.at(-1)[0])return!1;let j=Math.min(M2.length-1,Math.round((x-M2[0][0])/2));return F>=M2[j][1]-0.45&&F<=M2[j][3]+0.45}function k1(F,x){let j=F.findIndex((L1)=>L1[0]>=x);if(j<=0)return j===0?F[0]:F.at(-1);let C=F[j-1],o=F[j],O1=(x-C[0])/(o[0]-C[0]);return C.map((L1,$1)=>L1+(o[$1]-L1)*O1)}let n1=X.junction.verges;for(let F=1;F<M2.length;F++){let[x,j,,C]=M2[F-1],[o,O1,,L1]=M2[F];if(x<n1[0][0]||o>n1.at(-1)[0]||t((x+o)/2))continue;let[,$1,Z1]=k1(n1,x),[,N1,C1]=k1(n1,o);for(let[f1,b1,c1,U1]of[[$1,j,O1,N1],[C,Z1,C1,L1]])i(Z,K1(f1,x,0.052),K1(b1,x,0.052),K1(c1,o,0.052),K1(U1,o,0.052),_8("#9a958b"),2)}for(let F of X.sides){let x=A1(F.points,1.7),j=F.kind==="footway",C=F.kind==="cycleway";h1(Z,x,0,j?2.45:C?3.1:4.4,j?"#9c968c":C?"#878883":w5,0.067,j?2:1)}for(let F=1;F<M2.length;F++){let[x,j,C,o]=M2[F-1],[O1,L1,$1,Z1]=M2[F],N1=(C1,f1,b1,c1,U1,B2,p1)=>{let Z2=Math.max(1,Math.ceil(Math.max(Math.abs(f1-C1),Math.abs(b1-c1))/2));for(let G2=0;G2<Z2;G2++){let S2=G2/Z2,_2=(G2+1)/Z2;i(Z,F1(C1+(f1-C1)*S2,x,U1),F1(C1+(f1-C1)*_2,x,U1),F1(c1+(b1-c1)*_2,O1,U1),F1(c1+(b1-c1)*S2,O1,U1),_8(B2),p1)}};if(N1(j,C,$1,L1,0.09,"#767875",1),N1(C,o,Z1,$1,0.09,"#777975",1),!t((x+O1)/2))N1(C-0.22,C+0.22,$1+0.22,$1-0.22,0.16,"#c2baa1",0),N1(j-0.16,j+0.1,L1+0.1,L1-0.16,0.12,"#a8a596",0),N1(o-0.1,o+0.16,Z1+0.16,Z1-0.1,0.12,"#a8a596",0);if(F%28===0&&!t(x))for(let[C1,f1]of[[(j+C)/2,1],[(C+o)/2,-1]]){let b1=(U1,B2)=>K1(C1+B2,x+f1*U1,0.18),c1=_8("#afd6d9");i(H,b1(-1.9,-0.18),b1(-1.9,0.18),b1(0.3,0.18),b1(0.3,-0.18),c1),c(H,b1(0.3,-0.72),b1(0.3,0.72),b1(2,0),c1)}}for(let F of X.markings)if(F.type==="crosswalk")Q2(F.points,F.depth,F.axis);else if(F.type==="arrow")K2(K0(F),J3,0.16);else W2(F.type,A1(F.points,1.4));let a1={profile:A1,atDistance:J2,flat:K1,crossing:Q2,polygon:K2,link:(F,x,j,C)=>h1(Z,A1(F,1.8),0,x,j,0.068,C),stroke:(F,x)=>W2(F,A1(x,1.4)),beam:(F,x,j,C)=>v1(Z,F,x,j,C),quad:(F,x,j,C,o)=>i(Z,F,x,j,C,_8(o)),band:(F,x,j,C,o,O1,L1)=>{let $1=Math.max(1,Math.ceil(Math.max(Math.hypot(x[0]-F[0],x[1]-F[1]),Math.hypot(j[0]-C[0],j[1]-C[1]))/2)),Z1=(N1,C1,f1)=>K1(N1[0]+(C1[0]-N1[0])*f1/$1,N1[1]+(C1[1]-N1[1])*f1/$1,O1);for(let N1=0;N1<$1;N1++)i(Z,Z1(F,x,N1),Z1(F,x,N1+1),Z1(C,j,N1+1),Z1(C,j,N1),_8(o),L1)},guideArrow:(F,x)=>{let j=K0({center:F,direction:x,length:3.6,movement:"through"}),C=L2.ShapeUtils.triangulateShape(j.map(([o,O1])=>new L2.Vector2(o,O1)),[]);for(let o of C)c(H,...o.map((O1)=>K1(...j[O1],0.18)),_8("#afd6d9"))}};S5(G.citySections,a1),j5(G.campusStreets,a1);function P2(F,x){return G.citySections.some((j)=>{let[C,o]=j.axis==="x"?[F,x]:[x,F];if(C<j.sections[0][0]||C>j.sections.at(-1)[0])return!1;let[,O1,,,L1]=k1(j.sections,C);return o>=O1-1&&o<=L1+1&&j.crossingStations.some(($1)=>Math.abs($1-C)<9)})}function V(F,x){return G.citySections.some((j)=>{let[C,o]=j.axis==="x"?[F,x]:[x,F];if(C<j.sections[0][0]||C>j.sections.at(-1)[0])return!1;let[,O1,,,L1]=k1(j.sections,C);return o>=O1-6&&o<=L1+6})}for(let{p:F,axis:x,width:j,marked:C}of G.crossings){let[o,O1]=F,[L1,$1]=x,Z1=-$1,N1=L1;if(s(o,O1)||P2(o,O1)||C==="location only"&&V(o,O1))continue;Q2([[o-Z1*j/2,O1-N1*j/2],[o+Z1*j/2,O1+N1*j/2]],3.3)}for(let F of G.imagePaint.filter((x)=>!s(...x.points[0])))h1(Z,A1(F.points),0,F.width,F.color,0.121);for(let[,F]of G.curbs){let x=A1(F,1);for(let j=1;j<x.length;j++){let C=x[j-1],o=x[j];v1(Z,[C.x,I(C.x,C.z)+0.12,C.z],[o.x,I(o.x,o.z)+0.12,o.z],0.145,"#bab6a6")}}let _=[];for(let{p:F,axis:x,width:j}of G.signals){if(_.some((N1)=>Math.hypot(N1[0]-F[0],N1[1]-F[1])<9))continue;_.push(F);let[C,o]=x,O1=F[1]+C*(j/2+0.8),L1=F[0]-o*(j/2+0.8);if(s(...F)){let[,N1,,C1]=k1(M2,O1);L1=o>0?N1-0.7:C1+0.7}let $1=I(L1,O1);v1(Z,[L1,$1,O1],[L1,$1+4.5,O1],0.14,k5);let Z1=[L1+o*2.8,$1+4.35,O1-C*2.8];v1(Z,[L1,$1+4.35,O1],Z1,0.13,k5),v1(Z,[Z1[0],Z1[1]-0.72,Z1[2]],Z1,0.3,"#404845");for(let N1=0;N1<3;N1++){let C1=[Z1[0]-C*0.17,Z1[1]-0.13-0.23*N1,Z1[2]-o*0.17];v1(Z,C1,[C1[0]-C*0.05,C1[1],C1[2]-o*0.05],0.13,["#ad7465","#a79764","#688b75"][N1])}}let u=M,H1={walk:_8("#8f928e"),fascia:_8("#bec1c0"),soffit:_8("#959a9a"),panel:_8("#c9cbc8"),inner:_8("#b3b5b2"),rail:"#7d878b",pier:"#c2bfb7",tread:_8("#aaa79e"),riser:_8("#8e8b83")},Q1=0.9,r=1.15,_1=(F,x,j)=>[F[0]+x[0]*j,F[1]+x[1]*j],G1=(F,x)=>{let j=x[0]-F[0],C=x[1]-F[1],o=Math.hypot(j,C)||1;return[j/o,C/o]},E1=(F,x)=>[F[0],x,F[1]];function x1(F,x,j,C,o){let O1=[o[0]*0.08,o[1]*0.08],$1=[F[0]-O1[0],F[1]-O1[1]],Z1=[x[0]-O1[0],x[1]-O1[1]],N1=[F[0]+O1[0],F[1]+O1[1]],C1=[x[0]+O1[0],x[1]+O1[1]];i(Z,E1(N1,j-Q1*0.5),E1(C1,C-Q1*0.5),E1(C1,C+0.3),E1(N1,j+0.3),H1.panel),i(Z,E1($1,j),E1(Z1,C),E1(Z1,C+0.3),E1($1,j+0.3),H1.inner),i(Z,E1(N1,j+0.3),E1(C1,C+0.3),E1(Z1,C+0.3),E1($1,j+0.3),H1.panel);let f1=Math.hypot(x[0]-F[0],x[1]-F[1]),b1=Math.max(1,Math.round(f1/1.5));for(let c1=0;c1<=b1;c1++){let U1=c1/b1,B2=j+(C-j)*U1,p1=F[0]+(x[0]-F[0])*U1,Z2=F[1]+(x[1]-F[1])*U1;v1(Z,[p1,B2+0.3,Z2],[p1,B2+r,Z2],0.06,H1.rail)}for(let c1 of[0.7,r])v1(Z,[F[0],j+c1,F[1]],[x[0],C+c1,x[1]],c1===r?0.07:0.045,H1.rail)}function Y1(F,x,j,C,o,O1=[!0,!0],L1=Q1){let $1=G1(F,x),Z1=[-$1[1],$1[0]],N1=o/2,C1=[F[0]+Z1[0]*N1,F[1]+Z1[1]*N1],f1=[F[0]-Z1[0]*N1,F[1]-Z1[1]*N1],b1=[x[0]+Z1[0]*N1,x[1]+Z1[1]*N1],c1=[x[0]-Z1[0]*N1,x[1]-Z1[1]*N1];i(Z,E1(C1,j),E1(b1,C),E1(c1,C),E1(f1,j),H1.walk),i(Z,E1(C1,j-L1),E1(b1,C-L1),E1(c1,C-L1),E1(f1,j-L1),H1.soffit);for(let[U1,B2]of[[C1,b1],[f1,c1]])i(Z,E1(U1,j),E1(B2,C),E1(B2,C-L1),E1(U1,j-L1),H1.fascia);if(O1[0])x1(C1,b1,j,C,Z1);if(O1[1])x1(f1,c1,j,C,[-Z1[0],-Z1[1]])}function D1(F,x,j,C,o=Q1){let O1=[-x[1],x[0]],L1=C/2,$1=[F[0]+O1[0]*L1,F[1]+O1[1]*L1],Z1=[F[0]-O1[0]*L1,F[1]-O1[1]*L1];return i(Z,E1($1,j),E1(Z1,j),E1(Z1,j-o),E1($1,j-o),H1.fascia),[$1,Z1]}function H2(F,x,j=0.7){let C=u(F[0],F[1]);if(x-C<0.3)return;v1(Z,[F[0],C,F[1]],[F[0],x,F[1]],j,H1.pier)}for(let F of M1?.bridges||[]){let x=F.width,j=-1/0;for(let $1 of F.decks)for(let Z1=1;Z1<$1.length;Z1++)for(let N1=0;N1<=1;N1+=0.05){let C1=$1[Z1-1][0]+($1[Z1][0]-$1[Z1-1][0])*N1,f1=$1[Z1-1][1]+($1[Z1][1]-$1[Z1-1][1])*N1;j=Math.max(j,u(C1,f1))}let C=j+5+Q1,o=($1)=>$1[0].toFixed(1)+","+$1[1].toFixed(1),O1=new Map;for(let $1 of F.flights){if(!O1.has(o($1.at)))O1.set(o($1.at),[]);O1.get(o($1.at)).push($1)}let L1=new Map;for(let $1 of F.decks)for(let Z1 of[$1[0],$1.at(-1)])L1.set(o(Z1),(L1.get(o(Z1))||0)+1);for(let $1 of F.decks)for(let Z1=1;Z1<$1.length;Z1++){let N1=$1[Z1-1],C1=$1[Z1],f1=G1(N1,C1),b1=[-f1[1],f1[0]],c1=[!1,!1];for(let[U1,B2,p1]of[[N1,-1,!0],[C1,1,!1]]){if(p1?Z1!==1:Z1!==$1.length-1)continue;let Z2=O1.get(o(U1))||[],G2=L1.get(o(U1))>1,S2=Z2.length?Math.max(...Z2.map((m1)=>m1.width))+0.3:G2?x/2:0.4,_2=_1(U1,f1,B2*S2);if(Y1(p1?_2:U1,p1?U1:_2,C,C,x,[!Z2.some((m1)=>m1.dir[0]*b1[0]+m1.dir[1]*b1[1]>0.5),!Z2.some((m1)=>m1.dir[0]*b1[0]+m1.dir[1]*b1[1]<-0.5)]),!G2){let[m1,u2]=D1(_2,f1,C,x);if(!Z2.some((T2)=>T2.dir[0]*f1[0]*B2+T2.dir[1]*f1[1]*B2>0.5))x1(m1,u2,C,C,[f1[0]*B2,f1[1]*B2])}let t1=u(U1[0],U1[1]);v1(Z,[U1[0]-b1[0]*x*0.25,t1,U1[1]-b1[1]*x*0.25],[U1[0]-b1[0]*x*0.25,C-Q1,U1[1]-b1[1]*x*0.25],0.8,H1.pier),v1(Z,[U1[0]+b1[0]*x*0.25,t1,U1[1]+b1[1]*x*0.25],[U1[0]+b1[0]*x*0.25,C-Q1,U1[1]+b1[1]*x*0.25],0.8,H1.pier),v1(Z,[U1[0]-b1[0]*x*0.42,C-Q1-0.35,U1[1]-b1[1]*x*0.42],[U1[0]+b1[0]*x*0.42,C-Q1-0.35,U1[1]+b1[1]*x*0.42],0.7,H1.pier)}if(Y1(N1,C1,C,C,x),Z1<$1.length-1){let U1=x/2,B2=C1,p1=[[-U1,-U1],[U1,-U1],[U1,U1],[-U1,U1]].map(([Z2,G2])=>[B2[0]+f1[0]*Z2+b1[0]*G2,B2[1]+f1[1]*Z2+b1[1]*G2]);i(Z,...p1.map((Z2)=>E1(Z2,C+0.004)),H1.walk),i(Z,...p1.map((Z2)=>E1(Z2,C-Q1)),H1.soffit)}}for(let $1 of F.flights){let{dir:Z1,width:N1}=$1,C1=F.decks.find((w2)=>o(w2[0])===o($1.at)||o(w2.at(-1))===o($1.at)),f1=C1?o(C1[0])===o($1.at)?G1(C1[1],C1[0]):G1(C1.at(-2),C1.at(-1)):Z1,c1=Math.abs(Z1[0]*-f1[1]+Z1[1]*f1[0])>0.5?_1(_1($1.at,f1,N1/2+0.15),Z1,x/2):_1($1.at,Z1,N1+0.3),U1=_1(c1,Z1,14),B2=C-u(U1[0],U1[1]),p1=Math.max(4,Math.round(B2/0.155)),Z2=B2/p1,G2=0.3,S2=Math.floor(p1/2),_2=1.6,t1=(w2)=>w2*G2+(w2>S2?_2-G2:0),m1=[-Z1[1],Z1[0]],u2=N1/2,T2=(w2,q2,s2)=>[c1[0]+Z1[0]*w2+m1[0]*u2*s2,q2,c1[1]+Z1[1]*w2+m1[1]*u2*s2];for(let w2=0;w2<p1;w2++){let q2=C-(w2+1)*Z2,s2=t1(w2),R8=w2===S2-1?t1(w2)+_2:t1(w2)+G2;i(Z,T2(s2,q2+Z2,-1),T2(s2,q2+Z2,1),T2(s2,q2,1),T2(s2,q2,-1),H1.riser),i(Z,T2(s2,q2,-1),T2(s2,q2,1),T2(R8,q2,1),T2(R8,q2,-1),H1.tread)}let Z8=t1(p1-1)+G2;for(let w2 of[-1,1]){let q2=[c1[0]+m1[0]*u2*w2,c1[1]+m1[1]*u2*w2],s2=[q2[0]+Z1[0]*Z8,q2[1]+Z1[1]*Z8];i(Z,E1(q2,C),E1(s2,C-B2+Z2),E1(s2,C-B2-0.35),E1(q2,C-0.75),H1.fascia),x1(q2,s2,C,C-B2+Z2,[m1[0]*w2,m1[1]*w2])}i(Z,T2(0,C-0.75,-1),T2(0,C-0.75,1),T2(Z8,C-B2-0.35,1),T2(Z8,C-B2-0.35,-1),H1.soffit);let V8=_1(c1,Z1,t1(S2)+_2/2);H2(V8,C-B2/2-0.3,0.5)}for(let $1 of F.ramps){let{points:Z1,width:N1}=$1,C1=[0];for(let U1=1;U1<Z1.length;U1++)C1.push(C1[U1-1]+Math.hypot(Z1[U1][0]-Z1[U1-1][0],Z1[U1][1]-Z1[U1-1][1]));let f1=u(...Z1.at(-1))+0.05,b1=C1.at(-1),c1=(U1)=>C+(f1-C)*U1/b1;for(let U1=1;U1<Z1.length;U1++){let B2=Z1[U1-1],p1=Z1[U1],Z2=c1(C1[U1-1]),G2=c1(C1[U1]),S2=Math.max(0.45,Math.min(Q1,Math.min(Z2,G2)-u(...p1)));if(Y1(B2,p1,Z2,G2,N1,[!0,!0],Math.min(Z2,G2)-Math.max(u(...B2),u(...p1))<1.6?Math.max(Z2,G2)-Math.min(u(...B2),u(...p1)):S2),U1<Z1.length-1){let _2=G1(B2,p1),t1=p1,m1=N1/2,u2=[[t1[0]-_2[0]*m1-_2[1]*m1,t1[1]-_2[1]*m1+_2[0]*m1],[t1[0]+_2[0]*m1-_2[1]*m1,t1[1]+_2[1]*m1+_2[0]*m1],[t1[0]+_2[0]*m1+_2[1]*m1,t1[1]+_2[1]*m1-_2[0]*m1],[t1[0]-_2[0]*m1+_2[1]*m1,t1[1]-_2[1]*m1-_2[0]*m1]];i(Z,...u2.map((T2)=>E1(T2,G2+0.005)),H1.walk)}}for(let U1 of $1.columns||[]){let B2=0,p1=1/0;for(let S2=0;S2<Z1.length;S2++){let _2=Math.hypot(Z1[S2][0]-U1[0],Z1[S2][1]-U1[1]);if(_2<p1)p1=_2,B2=S2}let Z2=0,G2=1/0;for(let S2=1;S2<Z1.length;S2++){let _2=Z1[S2-1],t1=Z1[S2],m1=t1[0]-_2[0],u2=t1[1]-_2[1],T2=Math.hypot(m1,u2)||1,Z8=Math.max(0,Math.min(1,((U1[0]-_2[0])*m1+(U1[1]-_2[1])*u2)/(T2*T2))),V8=Math.hypot(_2[0]+m1*Z8-U1[0],_2[1]+u2*Z8-U1[1]);if(V8<G2)G2=V8,Z2=C1[S2-1]+T2*Z8}if(c1(Z2)-u(U1[0],U1[1])>1.8)H2(U1,c1(Z2)-Q1,0.55)}}}for(let[F,x]of G.sportsPaint)h1(N,A1(x,1.65),0,F,J3,0.082);for(let[F,x,j,C]of G.goals){let o=I((F[0]+x[0])/2,(F[1]+x[1])/2)+0.055,O1=(L1,$1,Z1=0)=>[L1[0]-j[0]*Z1,o+$1,L1[1]-j[1]*Z1];for(let L1 of[F,x])v1(N,O1(L1,0),O1(L1,C),0.1,J3),v1(N,O1(L1,C),O1(L1,C*0.77,1.1),0.07,J3),v1(N,O1(L1,C*0.77,1.1),O1(L1,0,1.5),0.07,J3);v1(N,O1(F,C),O1(x,C),0.1,J3),v1(N,O1(F,C*0.77,1.1),O1(x,C*0.77,1.1),0.07,J3)}let I2=new Map;for(let F of U.values()){if(!I2.has(F.group))I2.set(F.group,[]);I2.get(F.group).push({position:F.p,tint:F.c,surface:F.k,...F.group===N?{across:F.a}:{}})}for(let[F,x]of I2)m.push(F===N?C3(F,r1,x,{position:3,tint:3,surface:1,across:3}):C3(F,j1,x,{position:3,tint:3,surface:1}));N.traverse((F)=>{if(F.isMesh)F.onBeforeRender=w1});for(let F of m)F.setWide(e);for(let F of[Z,N])F.traverse((x)=>{if(x.isMesh)x.renderOrder=w3});U.clear(),Y()}return g}import*as _3 from"three";function x5($,J,Y,M,G,X,W,K=[]){let B=window.CAMPUS,D=[],I=new _3.Vector3,Z=null;function N(f){if(!W||f.button>0)return;Z={id:f.currentTarget.dataset.id,x:f.clientX,y:f.clientY,pointer:f.pointerId},W.dispatchEvent(new PointerEvent("pointerdown",f)),f.preventDefault()}addEventListener("pointerup",(f)=>{if(!Z||f.pointerId!==Z.pointer)return;let{id:V1,x:I1,y:z1}=Z;if(Z=null,V1&&Math.hypot(f.clientX-I1,f.clientY-z1)<6)setTimeout(()=>G(V1))},!0),addEventListener("pointercancel",()=>{Z=null});let H=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function U(f){let V1=J.get(f.id);if(V1){let z1=f.campus==="thu"&&f.point;return new _3.Vector3(z1?z1[0]:V1.origin[0],V1.bounds[4]+1.3,z1?z1[1]:V1.origin[2])}let I1=f.point;if(!I1){let z1=(f.x-B.screenOrigin[0])/2.1213203436,j1=(f.y-B.screenOrigin[1])/1.0606601718;I1=[(z1+j1)/2,(j1-z1)/2]}return new _3.Vector3(I1[0],M.height(...I1)+0.5,I1[1])}let q={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},P=Object.fromEntries(Object.entries(q).filter(([,f])=>f)),R=new Map;for(let f of $.values()){let V1=U(f);if(!Number.isFinite(V1.x)||!Number.isFinite(V1.z))continue;let I1=H.indexOf(f.district);R.set(f.id,{id:f.id,name:f.name,short:P[f.id],district:f.district,pt:V1,rank:Y.has(f.id)||f.major?-1:I1<0?6:I1,known:!["未命名","待核","未核名","地图单体"].some((z1)=>f.name.includes(z1)),source:f.source,title:[f.name,...f.aliases||[]].join(" · ")})}let E=new Map,O=new Map,S=(f,V1)=>Math.floor(f/30)+","+Math.floor(V1/30);for(let f of R.values()){let V1=S(f.pt.x,f.pt.z);if(!O.has(V1))O.set(V1,[]);O.get(V1).push(f)}for(let f of R.values()){let V1=Math.floor(f.pt.x/30),I1=Math.floor(f.pt.z/30);for(let z1=-1;z1<=1;z1++)for(let j1=-1;j1<=1;j1++)for(let r1 of O.get(V1+z1+","+(I1+j1))||[]){if(r1===f||f.name.length<2||r1.name.length<2||!(f.name.includes(r1.name)||r1.name.includes(f.name)))continue;if((f.pt.x-r1.pt.x)**2+(f.pt.z-r1.pt.z)**2>900)continue;if(!E.has(f.id))E.set(f.id,[]);E.get(f.id).push(r1.id)}}let T=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],z=[...R.values()].sort((f,V1)=>f.rank-V1.rank),A=T.map(([f,V1])=>R.has(f)?{...R.get(f),name:V1||R.get(f).name,priority:!0}:null).filter(Boolean),p=new Set(A.map((f)=>f.id)),w=z.filter((f)=>$.get(f.id)?.major&&!p.has(f.id)),m=420,e={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},h=[...R.values()].filter((f)=>f.known&&((f.id in q)||(f.district in e))&&!p.has(f.id)&&f.name.length>=2&&f.name.length<=12).map((f)=>({...f,weight:f.id in q?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(f.name)?0.8:e[f.district]})),g=M.info.labels.map(([f,V1,I1])=>({pt:new _3.Vector3(f,I1-M.info.datum+0.12,V1),n:I1,name:I1+" m"})),d=M.info.laser.map(([f,V1,I1,z1,j1,r1,w1])=>({pt:new _3.Vector3(f,M.height(f,V1)+0.3,V1),name:I1.toFixed(2)+" m · "+z1,title:j1+" · "+r1+" · "+w1})),v=new Map,a=4,M1=[],c=0;function K1(f){let V1=performance.now();if(V1-c<300)return;c=V1;let I1=f.getBoundingClientRect();M1=[];for(let z1 of K){let j1=z1.getBoundingClientRect();if(j1.width&&j1.height&&!z1.closest("[hidden]"))M1.push([j1.left-I1.left,j1.top-I1.top,j1.right-I1.left,j1.bottom-I1.top])}}function i(f,V1,I1,z1,j1,r1){let w1=f-I1/2-a,A1=f+I1/2+a,y=V1-z1-2,y1=V1+2;if(w1<0||A1>j1||y<0)return!1;return!M1.some(([h1,v1,$2,Y2])=>w1<$2&&A1>h1&&y<Y2&&y1>v1)}function B1(f,V1,I1,z1,j1){K1(V1);let{clientWidth:r1,clientHeight:w1}=V1,A1=j1.density==="major",y=[],y1=new Set,h1=new Set,v1=0,$2=r1<600,Y2=r1<600?12:28,J2=r1<600?42:55;function W2(s,k1,n1=!1){if(!s)return;if(I.copy(s.pt),j1.flat&&k1==="name")I.y=M.height(I.x,I.z)+0.5;if(I.project(f),I.z<-1||I.z>1||Math.abs(I.x)>1||I.y<-1||!n1&&I.y>1)return;let a1=k1==="minor";if(a1)k1="name";let P2=a1?$2?10:12:k1==="name"?$2?10.5:13:k1==="zone"?12:6.5,V=k1==="name"?n1?18:6:16,_=(I.x+1)*r1/2,u=n1?Math.max(40,(1-I.y)*w1/2):(1-I.y)*w1/2,H1=(s.name.length*P2+V)/2,Q1=k1==="name"?"marker"+(s.id===z1?" selected":a1?" minor":""):"height-label "+k1,r=Q1+(innerWidth>730?"|w|":"|n|")+s.name,_1=v.get(r),G1=_1?_1[0]/2+a:H1;if(_<G1||_>r1-G1||u<(_1?_1[1]+2:23)||u<23||u>w1-8||_1&&!i(_,u,_1[0],_1[1],r1,w1))return;if(!n1&&A1&&k1==="name"&&(u<Math.min(80,w1*0.16)||u>w1-Math.min(95,w1*0.12)))return;let E1=a1?6:A1?Y2:4,x1=a1?26:A1?J2:25;if(!n1&&(y1.has(s.name)||E.get(s.id)?.some((F)=>h1.has(F))||y.some(([F,x,j])=>Math.abs(F-_)<j+H1+E1&&Math.abs(x-u)<x1)))return;let Y1=D[v1];if(!Y1)Y1=document.createElement("button"),Y1.type="button",Y1.onpointerdown=N,Y1.onclick=(F)=>{if((!W||F.detail===0)&&Y1.dataset.id)G(Y1.dataset.id)},D.push(Y1),X.append(Y1);if(v1++,Y1.hidden)Y1.hidden=!1;if(Y1.className!==Q1)Y1.className=Q1;if(Y1.textContent!==s.name)Y1.textContent=s.name;if(!_1){let F=[Y1.offsetWidth,Y1.offsetHeight];if(F[0]>0){if(v.set(r,F),!i(_,u,F[0],F[1],r1,w1)){Y1.hidden=!0,v1--;return}}}let D1=s.title||s.name,H2=s.id||"",I2=k1==="name"?0:-1;if(Y1.title!==D1)Y1.title=D1;if(Y1.dataset.id!==H2)Y1.dataset.id=H2;if(Y1.tabIndex!==I2)Y1.tabIndex=I2;if(Y1.style.translate=Math.round(_)+"px "+Math.round(u)+"px",y.push([_,u,H1]),k1==="name"){if(y1.add(s.name),s.id)h1.add(s.id)}}let Q2=j1.density!=="none";if(Q2&&j1.zones)for(let s of j1.zones)W2(s,"zone");if(Q2){let s=R.get(z1),k1=j1.focusPin?.id===z1?j1.focusPin.pt:null,n1=s&&j1.top?.(z1);W2(s&&k1?{...s,pt:k1}:s&&n1>s.pt.y-1.3?{...s,pt:s.pt.clone().setY(n1+1.3)}:s,"name",!0)}if(j1.laser)for(let s of d)W2(s,"laser");if(j1.contours){for(let s of g)if(s.n%j1.interval===0)W2(s,"contour")}let K2=J.get(z1)?.bounds||$.get(z1)?.bounds,M2=K2?(s)=>s.x>K2[0]-4&&s.x<K2[3]+4&&s.z>K2[2]-4&&s.z<K2[5]+4:()=>!1,t=z;if(j1.density==="major"){for(let s of w)I.copy(s.pt).project(f),s.distance=I.x**2+I.y**2;t=[...A,...w.sort((s,k1)=>s.distance-k1.distance)]}let F1=Math.max(4,Math.min(10,Math.round(r1*w1/60000)+1));if(Q2)for(let s of t){if(j1.density==="major"&&y1.size>=F1)break;if(!s.known||s.id===z1||M2(s.pt)||!s.priority&&(I1>680&&s.rank>4||I1>350&&s.rank>7))continue;W2(s,"name")}if(Q2&&j1.density==="major"&&I1<m){let s=I1*1.3,k1=j1.center?.x??0,n1=j1.center?.z??0,a1=[];for(let _ of h){if(I1>260&&_.weight>0.3||Math.abs(_.pt.x-k1)>s||Math.abs(_.pt.z-n1)>s||h1.has(_.id)||_.id===z1||M2(_.pt))continue;if(I.copy(_.pt).project(f),Math.abs(I.x)>0.92||Math.abs(I.y)>0.92)continue;a1.push([_.weight+Math.hypot(I.x,I.y*0.8),_])}a1.sort((_,u)=>_[0]-u[0]);let P2=r1<600?5:9,V=0;for(let[,_]of a1){if(V>=P2)break;let u=v1;if(W2(_.short?{..._,name:_.short}:_,"minor"),v1>u)V++}}for(let s=v1;s<D.length;s++)if(!D[s].hidden)D[s].hidden=!0}return{render:B1,anchor:U}}import{Controls as $7,MOUSE as A3,Quaternion as f5,Spherical as b5,TOUCH as O3,Vector2 as p8,Vector3 as r8,Plane as J7,Ray as Z7,MathUtils as X7}from"three";var y5={type:"change"},B0={type:"start"},h5={type:"end"},b3=new Z7,u5=new J7,Y7=Math.cos(70*X7.DEG2RAD),B8=new r8,j8=2*Math.PI,i2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},W0=0.000001;class V0 extends $7{constructor($,J=null){super($,J);if(this.state=i2.NONE,this.enabled=!0,this.target=new r8,this.cursor=new r8,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:A3.ROTATE,MIDDLE:A3.DOLLY,RIGHT:A3.PAN},this.touches={ONE:O3.ROTATE,TWO:O3.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new r8,this._lastQuaternion=new f5,this._lastTargetPosition=new r8,this._quat=new f5().setFromUnitVectors($.up,new r8(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new b5,this._sphericalDelta=new b5,this._scale=1,this._panOffset=new r8,this._rotateStart=new p8,this._rotateEnd=new p8,this._rotateDelta=new p8,this._panStart=new p8,this._panEnd=new p8,this._panDelta=new p8,this._dollyStart=new p8,this._dollyEnd=new p8,this._dollyDelta=new p8,this._dollyDirection=new r8,this._mouse=new p8,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=K7.bind(this),this._onPointerDown=Q7.bind(this),this._onPointerUp=H7.bind(this),this._onContextMenu=G7.bind(this),this._onMouseWheel=V7.bind(this),this._onKeyDown=N7.bind(this),this._onTouchStart=M7.bind(this),this._onTouchMove=U7.bind(this),this._onMouseDown=W7.bind(this),this._onMouseMove=B7.bind(this),this._interceptControlDown=D7.bind(this),this._interceptControlUp=I7.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(y5),this.update(),this.state=i2.NONE}update($=null){let J=this.object.position;if(B8.copy(J).sub(this.target),B8.applyQuaternion(this._quat),this._spherical.setFromVector3(B8),this.autoRotate&&this.state===i2.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let Y=this.minAzimuthAngle,M=this.maxAzimuthAngle;if(isFinite(Y)&&isFinite(M)){if(Y<-Math.PI)Y+=j8;else if(Y>Math.PI)Y-=j8;if(M<-Math.PI)M+=j8;else if(M>Math.PI)M-=j8;if(Y<=M)this._spherical.theta=Math.max(Y,Math.min(M,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(Y+M)/2?Math.max(Y,this._spherical.theta):Math.min(M,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let G=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let X=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),G=X!=this._spherical.radius}if(B8.setFromSpherical(this._spherical),B8.applyQuaternion(this._quatInverse),J.copy(this.target).add(B8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let X=null;if(this.object.isPerspectiveCamera){let W=B8.length();X=this._clampDistance(W*this._scale);let K=W-X;this.object.position.addScaledVector(this._dollyDirection,K),this.object.updateMatrixWorld(),G=!!K}else if(this.object.isOrthographicCamera){let W=new r8(this._mouse.x,this._mouse.y,0);W.unproject(this.object);let K=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),G=K!==this.object.zoom;let B=new r8(this._mouse.x,this._mouse.y,0);B.unproject(this.object),this.object.position.sub(B).add(W),this.object.updateMatrixWorld(),X=B8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(X!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(X).add(this.object.position);else if(b3.origin.copy(this.object.position),b3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(b3.direction))<Y7)this.object.lookAt(this.target);else u5.setFromNormalAndCoplanarPoint(this.object.up,this.target),b3.intersectPlane(u5,this.target)}else if(this.object.isOrthographicCamera){let X=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),X!==this.object.zoom)this.object.updateProjectionMatrix(),G=!0}if(this._scale=1,this._performCursorZoom=!1,G||this._lastPosition.distanceToSquared(this.object.position)>W0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>W0||this._lastTargetPosition.distanceToSquared(this.target)>W0)return this.dispatchEvent(y5),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return j8/60*this.autoRotateSpeed*$;else return j8/60/60*this.autoRotateSpeed}_getZoomScale($){let J=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*J)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,J){B8.setFromMatrixColumn(J,0),B8.multiplyScalar(-$),this._panOffset.add(B8)}_panUp($,J){if(this.screenSpacePanning===!0)B8.setFromMatrixColumn(J,1);else B8.setFromMatrixColumn(J,0),B8.crossVectors(this.object.up,B8);B8.multiplyScalar($),this._panOffset.add(B8)}_pan($,J){let Y=this.domElement;if(this.object.isPerspectiveCamera){let M=this.object.position;B8.copy(M).sub(this.target);let G=B8.length();G*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*G/Y.clientHeight,this.object.matrix),this._panUp(2*J*G/Y.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/Y.clientWidth,this.object.matrix),this._panUp(J*(this.object.top-this.object.bottom)/this.object.zoom/Y.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,J){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let Y=this.domElement.getBoundingClientRect(),M=$-Y.left,G=J-Y.top,X=Y.width,W=Y.height;this._mouse.x=M/X*2-1,this._mouse.y=-(G/W)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(j8*this._rotateDelta.x/J.clientHeight),this._rotateUp(j8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let J=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(j8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);J=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-j8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);J=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(j8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);J=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-j8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);J=!0;break}if(J)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),Y=0.5*($.pageX+J.x),M=0.5*($.pageY+J.y);this._rotateStart.set(Y,M)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),Y=0.5*($.pageX+J.x),M=0.5*($.pageY+J.y);this._panStart.set(Y,M)}}_handleTouchStartDolly($){let J=this._getSecondPointerPosition($),Y=$.pageX-J.x,M=$.pageY-J.y,G=Math.sqrt(Y*Y+M*M);this._dollyStart.set(0,G)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let Y=this._getSecondPointerPosition($),M=0.5*($.pageX+Y.x),G=0.5*($.pageY+Y.y);this._rotateEnd.set(M,G)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(j8*this._rotateDelta.x/J.clientHeight),this._rotateUp(j8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),Y=0.5*($.pageX+J.x),M=0.5*($.pageY+J.y);this._panEnd.set(Y,M)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let J=this._getSecondPointerPosition($),Y=$.pageX-J.x,M=$.pageY-J.y,G=Math.sqrt(Y*Y+M*M);this._dollyEnd.set(0,G),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let X=($.pageX+J.x)*0.5,W=($.pageY+J.y)*0.5;this._updateZoomParameters(X,W)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId){this._pointers.splice(J,1);return}}_isTrackingPointer($){for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId)return!0;return!1}_trackPointer($){let J=this._pointerPositions[$.pointerId];if(J===void 0)J=new p8,this._pointerPositions[$.pointerId]=J;J.set($.pageX,$.pageY)}_getSecondPointerPosition($){let J=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[J]}_customWheelEvent($){let J=$.deltaMode,Y={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(J){case 1:Y.deltaY*=16;break;case 2:Y.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)Y.deltaY*=10;return Y}}function Q7($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function K7($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function H7($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(h5),this.state=i2.NONE;break;case 1:let J=this._pointers[0],Y=this._pointerPositions[J];this._onTouchStart({pointerId:J,pageX:Y.x,pageY:Y.y});break}}function W7($){let J;switch($.button){case 0:J=this.mouseButtons.LEFT;break;case 1:J=this.mouseButtons.MIDDLE;break;case 2:J=this.mouseButtons.RIGHT;break;default:J=-1}switch(J){case A3.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=i2.DOLLY;break;case A3.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=i2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=i2.ROTATE}break;case A3.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=i2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=i2.PAN}break;default:this.state=i2.NONE}if(this.state!==i2.NONE)this.dispatchEvent(B0)}function B7($){switch(this.state){case i2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case i2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case i2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function V7($){if(this.enabled===!1||this.enableZoom===!1||this.state!==i2.NONE)return;$.preventDefault(),this.dispatchEvent(B0),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(h5)}function N7($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function M7($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case O3.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=i2.TOUCH_ROTATE;break;case O3.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=i2.TOUCH_PAN;break;default:this.state=i2.NONE}break;case 2:switch(this.touches.TWO){case O3.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=i2.TOUCH_DOLLY_PAN;break;case O3.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=i2.TOUCH_DOLLY_ROTATE;break;default:this.state=i2.NONE}break;default:this.state=i2.NONE}if(this.state!==i2.NONE)this.dispatchEvent(B0)}function U7($){switch(this._trackPointer($),this.state){case i2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case i2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case i2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case i2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=i2.NONE}}function G7($){if(this.enabled===!1)return;$.preventDefault()}function D7($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function I7($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as R1 from"three";import*as O8 from"three";function p5($,J,Y,M,G){let X=!1,W=null,K=0,B=new O8.Box3;for(let D of J.models)if(D.signs)B.expandByPoint(new O8.Vector3(...D.bounds.slice(0,3))),B.expandByPoint(new O8.Vector3(...D.bounds.slice(3)));return function(I){let Z=J.signTexture;if(!Z||W||X||Date.now()<K||!I.intersectsBox(B))return;X=!0,W8(Y+Z.file+"?v="+J.geometryRevision,{priority:"low"}).then((N)=>{N.anisotropy=8;let H=[],U=[],q=[];for(let E of J.models){let O=E.signs;if(!O)continue;for(let S=0;S<O.length;S+=5){for(let T=0;T<3;T++)H.push(E.origin[T]+O[S+T]/64);U.push(O[S+3]/(16*Z.size[0]),O[S+4]/(16*Z.size[1]))}}for(let E=0;E<H.length/9;E++){let O=(i)=>H.slice(E*9+i*3,E*9+i*3+3),S=(i)=>U.slice(E*6+i*2,E*6+i*2+2),[T,z,A]=[O(0),O(1),O(2)],[p,w,m]=[S(0),S(1),S(2)],e=[0,1,2].map((i)=>z[i]-T[i]),h=[0,1,2].map((i)=>A[i]-T[i]),g=[w[0]-p[0],w[1]-p[1]],d=[m[0]-p[0],m[1]-p[1]],v=g[0]*d[1]-g[1]*d[0]||0.000000000001,a=[0,1,2].map((i)=>(e[i]*d[1]-h[i]*g[1])/v),M1=[0,1,2].map((i)=>(h[i]*g[0]-e[i]*d[0])/v),c=[-(a[1]*M1[2]-a[2]*M1[1]),-(a[2]*M1[0]-a[0]*M1[2]),-(a[0]*M1[1]-a[1]*M1[0])],K1=Math.hypot(...c)||1;for(let i=0;i<3;i++)q.push(c[0]/K1,c[1]/K1,c[2]/K1)}let P=new O8.BufferGeometry;P.setAttribute("position",new O8.Float32BufferAttribute(H,3)),P.setAttribute("uv",new O8.Float32BufferAttribute(U,2)),P.setAttribute("facing",new O8.Float32BufferAttribute(q,3));let R=new O8.ShaderMaterial({uniforms:{...M,lettering:{value:N}},side:O8.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
          attribute vec3 facing;
          varying vec2 coord; varying vec3 world; varying vec3 side;
          void main(){coord=uv;world=position;side=facing;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
        `,fragmentShader:`
          ${J8}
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
        `});W=new O8.Mesh(P,R),s8(W,()=>{$.add(W),G()})},()=>{X=!1,K=Date.now()+5000})}}function m5($,J,Y,M,G){let X=null,W=null,K=null,B,D=[],I=new Map;function Z(U){for(let q of U)M(q)}function N(){clearTimeout(B),K?.terminate(),K=null,Z(D),D=[]}function H(U){if(U!==null&&Date.now()<(I.get(U)||0))U=null;if(U===W)return;if(N(),W=U,X)Z(X.meshes),X=null;if(U===null)return;B=setTimeout(()=>{let q=$[U],P=q.parts,R=0;K=new Worker("orbit-worker.js");let E=()=>{I.set(U,Date.now()+30000),N(),W=null,G()};function O(){let[S,T]=P[R];K.postMessage({key:U,url:"art/3d/parts/"+q.file+"-"+S+".bin.gz"+J,roofs:!0,groups:[[{index:U,origin:q.origin,offset:0,count:T,retint:q.retint}]]})}K.onerror=E,K.onmessage=({data:S})=>{if(S.error){E();return}if(S.batch){let T=Y(S.batch);T.visible=!1,D.push(T)}if(S.done&&++R===P.length){X={index:U,meshes:D},D=[],K.terminate(),K=null;for(let T of X.meshes)T.visible=!0;G()}else if(S.done)O()},O()},180)}return{update:H,showing:(U)=>X?.index===U,requested:()=>W,meshes:()=>X?.meshes||[]}}import*as f8 from"three";var c5={},N0=6,d5=14;function y3(){return 0}function M0($){let J=(Y)=>{let M=y3(Y)>0;if(M==="FACADES"in $.defines)return;if(M)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};J(Y8.tier),U8(J)}function _7($,J){let Y=c5[J.includes("tsinghua")?"thu":"pku"]||{},M=new Float32Array($.length*N0*4);for(let[X,W]of $.entries()){let K=Y[W.id];if(!K)continue;let B=X*N0*4,D=K.ent||[],I=D[0]||[0,0,-1,0],Z=D[1]||[0,0,-1,0];M.set([W.bounds[1],K.fh,K.g,K.st],B),M.set([K.wall[0]/255,K.wall[1]/255,K.wall[2]/255,K.sty+16*(K.flat||0)],B+4),M.set([K.w[0],K.w[1],K.w[2],K.w[3]],B+8),M.set([K.frame[0]/255,K.frame[1]/255,K.frame[2]/255,K.px],B+12),M.set([K.pz,I[0],I[1],I[2]*8+I[3]],B+16);let N=K.base?(K.base[0]>>3<<10|K.base[1]>>3<<5|K.base[2]>>3)*4+(K.bs||1):0;M.set([Z[0],Z[1],Z[2]*8+Z[3],N],B+20)}let G=new f8.DataTexture(M,N0,$.length,f8.RGBAFormat,f8.FloatType);return G.needsUpdate=!0,G}function l5($,J){let Y={facadeTex:{value:_7($,J)},facadeLevel:{value:y3(Y8.tier)}};return U8((M)=>{Y.facadeLevel.value=y3(M)}),Y}var o5=`
flat varying float fOwner;
void facadeFetch(float owner,float count){fOwner=owner;}`,n5=`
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
  if(facadeLevel<.5 || abs(n.y)>.5 || sw==${d5}.)return f;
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
}`;function i5($,J,Y){let G=(c5[Y.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!G||!G.ent||y3(Y8.tier)===0)return null;let X=[],W=[],K=[0.8,0.79,0.76],B=[0.7,0.69,0.66];function D(Z,N,H,U,q,P,R){let E=[[Z,N,H],[U,N,H],[U,q,H],[Z,q,H],[Z,N,P],[U,N,P],[U,q,P],[Z,q,P]],O=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[S,T,z,A]of O)for(let p of[S,T,z,S,z,A])X.push(...E[p]),W.push(R[0]*255,R[1]*255,R[2]*255,d5)}for(let[Z,N,H,U]of G.ent){let A=function(p,w,m,e,h,g,d){let v=[Z+R*p+q*m,Z+R*w+q*m,Z+R*w+q*e,Z+R*p+q*e],a=[N+E*p+P*m,N+E*w+P*m,N+E*w+P*e,N+E*p+P*e];D(Math.min(...v),h,Math.min(...a),Math.max(...v),g,Math.max(...a),d)},q=H===0?1:H===1?-1:0,P=H===3?1:H===4?-1:0,R=P,E=-q,O=$.bounds[1],S=U/2+0.7,T=U>3?2.2:1.6,z=Math.min(G.g-0.25,3.05);if(A(-S,S,-0.4,T,O+z-0.22,O+z,K),U>3)A(-S+0.15,-S+0.4,T-0.35,T-0.1,O,O+z-0.22,B),A(S-0.4,S-0.15,T-0.35,T-0.1,O,O+z-0.22,B);for(let p=0;p<3;p++)A(-S+0.2-p*0.12,S-0.2+p*0.12,-0.3,0.5+(p+1)*0.32,O-0.02,O+0.38-p*0.12,B)}let I=new f8.BufferGeometry;return I.setAttribute("position",new f8.BufferAttribute(new Float32Array(X),3)),I.setAttribute("tint",new f8.BufferAttribute(new Uint8Array(W),4,!0)),I.setAttribute("owner",new f8.BufferAttribute(new Uint16Array(X.length/3).fill(J),1)),I.computeBoundingSphere(),I.computeBoundingBox(),I}import*as b8 from"three";function s5($,J){let Y=1/0,M=1/0,G=1/0,X=-1/0,W=-1/0,K=-1/0;for(let B=0;B<J.length;B+=3){let D=J[B],I=J[B+1],Z=J[B+2];if(D<Y)Y=D;if(D>X)X=D;if(I<M)M=I;if(I>W)W=I;if(Z<G)G=Z;if(Z>K)K=Z}if(!(Y<=X)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new b8.Box3(new b8.Vector3(Y,M,G),new b8.Vector3(X,W,K)),$.boundingSphere=new b8.Sphere(new b8.Vector3((Y+X)/2,(M+W)/2,(G+K)/2),Math.hypot(X-Y,W-M,K-G)/2)}function r5($){let J=1/0,Y=1/0,M=1/0,G=-1/0,X=-1/0,W=-1/0;for(let K=0;K<$.length;K+=3){let B=$[K],D=$[K+1],I=$[K+2];if(B<J)J=B;if(B>G)G=B;if(D<Y)Y=D;if(D>X)X=D;if(I<M)M=I;if(I>W)W=I}return J<=G?new b8.Box3(new b8.Vector3(J,Y,M),new b8.Vector3(G,X,W)):new b8.Box3}import*as e1 from"three";var O7=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],A7=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],F7=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],E7=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class U0 extends Error{}var q3=null;function P7(){if(q3)return q3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};q3=class{constructor(Y){this.real=Y,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let J=q3.prototype;for(let Y of F7)if(Y in $)J[Y]=function(...M){this.ops.push(1,Y,M)};for(let Y of O7)if(Y in $)J[Y]=function(...M){if(this.ops.push(1,Y,M),this.mirror[Y](...M),Y==="save")this.stack.push({...this.state});else if(Y==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let Y of A7)if(Y in $)J[Y]=function(...M){return this.real[Y](...M)};for(let Y of E7)if(Y in $)Object.defineProperty(J,Y,{get(){return Y in this.state?this.state[Y]:this.real[Y]},set(M){this.state[Y]=M,this.ops.push(0,Y,M)}});for(let Y of Object.getOwnPropertyNames($))if(!(Y in J)&&typeof Object.getOwnPropertyDescriptor($,Y).value==="function")J[Y]=()=>{throw new U0(Y)};return q3}var u3=null;function a5($,J,Y){let M=P7();if(!u3){let X=document.createElement("canvas");X.width=X.height=1,u3=X.getContext("2d")}u3.setTransform($.getTransform());let G=new M($);G.mirror=u3;try{J(G,...Y)}catch(X){if(X instanceof U0)return null;throw X}return G.ops}function t5($,J,Y,M){let G=Y;while(G<J.length){let X=Math.min(J.length,G+1536);for(;G<X;G+=3)if(J[G]===0)$[J[G+1]]=J[G+2];else $[J[G+1]](...J[G+2]);if(performance.now()>=M)break}return G}function e5($,J,Y){$.updateMatrixWorld(!0);let M=new Map;$.traverse((X)=>{if(X.isMesh&&X.geometry?.attributes.position)M.set(X.geometry,(M.get(X.geometry)||0)+1)});let G=0;return $.traverse((X)=>{if(!X.isMesh||X.isInstancedMesh||!X.geometry?.attributes.position)return;let W=X.matrixWorld.elements,K=X.geometry.attributes.position;if(Math.abs(W[1])>0.000001||Math.abs(W[9])>0.000001||Math.abs(W[4])>0.000001||Math.abs(W[6])>0.000001||!(W[5]>0))return;let B=K,D=!1;for(let I=0;I<K.count;I++){let Z=K.getX(I),N=K.getY(I),H=K.getZ(I),U=W[1]*Z+W[5]*N+W[9]*H+W[13];if(U>Y+0.12)continue;let q=W[0]*Z+W[4]*N+W[8]*H+W[12],P=W[2]*Z+W[6]*N+W[10]*H+W[14],R=J(q,P);if(!(U-R>0.1))continue;if(!D){if(M.get(X.geometry)>1)X.geometry=X.geometry.clone(),M.set(X.geometry,1);B=X.geometry.attributes.position,D=!0}B.setY(I,N+(R-0.05-U)/W[5]),G++}if(D)B.needsUpdate=!0,X.geometry.computeBoundingBox(),X.geometry.computeBoundingSphere()}),G}var e8=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62,phone:{extent:50,low:0.3}},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-mj3s179s.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-yqvtsezy.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:0.04,phone:{extent:124}},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-n3nmqw6z.js")},{id:"pku-wusi",view:{azimuth:40,tilt:30,extent:135,look:[264.4,632.3],phone:{azimuth:0,tilt:40,extent:215,low:0,look:[262,630]}},campus:"pku",replaces:[],place:"relation/20442151",at:[264.4,632.3],radius:60},{id:"pku-weiming-lake",view:{azimuth:-111,tilt:28,extent:220},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0,extent:36,low:0.32,phone:{extent:36,low:0.08}},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-tn3k17jd.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-2v3wesbz.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:118,tilt:21,extent:44,low:0.18,look:[454.3,136],phone:{azimuth:118,extent:38,low:0.35,look:[454.3,127]}},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-aywcmeym.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-vgafjnt2.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-wmbs6ta9.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-e7bdcc5w.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-dps41tf0.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-dyk8bh68.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-8tx77br9.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-2tf5t2zg.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-f8k38kna.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-p79pgmmw.js")},{id:"pku-sanjiaodi",view:{azimuth:-30,extent:32,phone:{extent:36,low:0.32}},campus:"pku",replaces:[],place:"way/1100981978",at:[30.2,444.6],radius:16,load:()=>import("./sanjiaodi-cd735cts.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-f46ce4aj.js")},{id:"pku-jingyuan-lawn",view:{azimuth:40,tilt:34,extent:135,phone:{azimuth:70,tilt:36,extent:150,low:0,look:[-200,180]}},campus:"pku",replaces:[],place:"way/226703004",at:[-163.6,176],radius:60},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-tb79w37x.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-100,tilt:14,low:0.05,phone:{azimuth:-90,tilt:20,extent:80,low:0.3,roof:0},extent:46,front:[228,178],wall:22.5,roof:0.25},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-m2nw1aqx.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-t5ctf9ja.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-5x0qfngt.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-fywehm4j.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-sb1x2ad7.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-ksraay78.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-ksraay78.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-ksraay78.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-ksraay78.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-s2q8jmeq.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-s2q8jmeq.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-e3w4g6j6.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-nvp0bfqc.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-maa2czcg.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-6nnaqx0z.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-tpdazgf7.js")},{id:"pku-nongyuan",view:{azimuth:135,tilt:16,extent:30,low:0.3,front:[212,457],phone:{tilt:22,extent:75,low:0.35}},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-77by9mq8.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-0h8emj4x.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-507b9f2z.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-31tf2xsz.js")},{id:"pku-dorms28",view:{azimuth:90,tilt:16,extent:50,low:0.3,phone:{azimuth:65,tilt:24,extent:66,low:0.28,look:[19.7,542.4]}},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-9gsg9m6k.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-42f7y8za.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-3da0r9g5.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-5hpz7d2e.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-7jav9ykh.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-3ceqj1wc.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-3ceqj1wc.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-3ceqj1wc.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-canteen",view:{azimuth:90,tilt:18,extent:30,low:0.3,front:[29.2,310.5],phone:{tilt:24,extent:80,low:0.35}},campus:"pku",replaces:[],at:[11.6,307.2],radius:24,clip:{model:"way/446944417",boxes:[[26.7,0,304.8,31,9,317]]},load:()=>import("./yannan-canteen-sxrgne9m.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-rdm9ptpr.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-9910z386.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-0qyh9b69.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-0qyh9b69.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-0qyh9b69.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-0qyh9b69.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-guanghua",view:{azimuth:50,tilt:28,extent:45,low:0.3,front:[281.5,-306.3],look:[288,-311],phone:{extent:100,low:0.1,look:[276,-314]}},campus:"pku",replaces:["way/240825567"],at:[300,-300],radius:60,load:()=>import("./guanghua-f8s1rktw.js")},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-t6j4z6r8.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0,look:[1218.5,-866.3],extent:24,low:0,phone:{look:[1218.5,-866.3]}},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-tg7m16ee.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-tdtr9jn3.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997],phone:{extent:140,low:0.32}},campus:"thu",replaces:["way/83805067","way/1337329588"],load:()=>import("./xuetang-540w3pze.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-bc6pbftk.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-xqfha6jf.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-v91zzg13.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90,phone:{extent:60,low:0.2}},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-hdmjsbyg.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-0tr75qeg.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-chh4h4d8.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-f9850rza.js")},{id:"thu-old-library",view:{azimuth:-35,tilt:14,extent:60,low:0.3,front:[1280,-1274],phone:{tilt:20,extent:80,low:0.25}},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-6z3j7nb9.js")},{id:"thu-new-xuetang",view:{azimuth:-90,tilt:14,extent:64,low:0.35,front:[1613.5,-926],wall:17,roof:0.3,near:45,phone:{azimuth:-65,tilt:26,extent:160,low:0.12,roof:0}},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-h1krzmv8.js")},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-x4ydn30k.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-yr35ykfs.js")},{id:"thu-zijing",view:{azimuth:20,phone:{azimuth:15,tilt:28,extent:140,low:0.35,look:[1515.6,-1935.8]}},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-btjkf6xp.js")},{id:"thu-guanchou",view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:0.25,phone:{azimuth:45,extent:58,low:0.2}},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-mdqp21gn.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-e221nnrj.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-17ezxexh.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-rmmnvb3d.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-nd9cjrdq.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-zfsw53dp.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-nwwad7n7.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-hh7vmzff.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-wp2ygjdd.js")},{id:"thu-qingfenyuan",view:{azimuth:-90,tilt:25,extent:36,low:0.08,front:[1518.6,-1410],wall:15.4,roof:0.25,phone:{extent:85,low:0.25,roof:0}},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-r6e85m4y.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-kh9yjwjt.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-kh9yjwjt.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-kh9yjwjt.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:-40,tilt:22,extent:75,low:0.3,front:[1650.8,-1015.4],phone:{tilt:26,extent:120,low:0.35}},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-9hebftbs.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-zva0peht.js")},{id:"thu-zijing-field",view:{azimuth:15,tilt:28,extent:150,look:[1640,-1880],phone:{tilt:26,extent:150,low:0.3,look:[1640,-1940]}},campus:"thu",replaces:[],place:"way/32954864",at:[1651.4,-1851.1],radius:60},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-495m9s22.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-4s4yx262.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-68t230nr.js")},{id:"thu-lingling-pavilion",view:{azimuth:0},campus:"thu",replaces:["way/1070554929"],load:()=>import("./lingling-pavilion-r3javsb5.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-ptweedbd.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-ptweedbd.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-cqma8dta.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-2gasf9kj.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-jm6yshgq.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-9j463ca6.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-cmn7jnmb.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:0.36,phone:{extent:60,low:0.3}},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-mmqtfy1b.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-xe4pvjkr.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-5n12dkwm.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-q1m25q42.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-73djea4c.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-fepdq399.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-mbacz5dr.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-h07dv7aw.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-d6qd5cmf.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-rcndt88z.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-0wsa9pb9.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-tn12kz63.js")}],G0=[8000,20000,40000],J6=[[453.4,134.8,7]];function I0($){let J=e8.find((Y)=>Y.view&&(Y.replaces.includes($)||Y.place===$||Y.clip?.model===$));return J?{tilt:25,...J.view}:null}function $6($={}){let J={...S1,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new e1.Vector3(...X6($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},landmarkFade:$.fade||{value:new e1.Vector2(0,1)},flood:{value:new e1.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)},groundLevel:{value:$.ground??-1e4},planSide:{value:$.planSide??0},fineTo:{value:new e1.Vector4(...$.fine?.to||[1,1,1],$.fine?.width||0.1)}},Y={};if($.fine)Y.FINE=1;if($.flat)Y.FLAT=1;if($.batch)Y.BATCH=1;if($.vine)Y.VINE=1;if($.lawn)Y.LAWN=1;if($.roofTiles)Y.ROOF_TILES=1;return new e1.ShaderMaterial({uniforms:J,vertexColors:!0,side:$.side??e1.FrontSide,defines:Y,vertexShader:`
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
      ${J8}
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
      }`})}var D0=new WeakMap;function Z6($){if(D0.has($))return D0.get($);let J=$.image,Y=Math.max(8,Math.min(256,J?.width||0,J?.height||0)),M=()=>[1,1,1,1];try{let G=document.createElement("canvas");G.width=G.height=Y;let X=G.getContext("2d",{willReadFrequently:!0});X.drawImage(J,0,0,Y,Y);let W=X.getImageData(0,0,Y,Y).data,K=new Float64Array((Y+1)*(Y+1)*4);for(let I=0;I<Y;I++)for(let Z=0;Z<Y;Z++)for(let N=0;N<4;N++){let H=((I+1)*(Y+1)+Z+1)*4+N;K[H]=W[(I*Y+Z)*4+N]/255+K[H-4]+K[H-(Y+1)*4]-K[H-(Y+1)*4-4]}let B=(I,Z,N,H,U)=>{let q=(N-I)*(H-Z);for(let P=0;P<4;P++)U[P]+=K[(H*(Y+1)+N)*4+P]-K[(Z*(Y+1)+N)*4+P]-K[(H*(Y+1)+I)*4+P]+K[(Z*(Y+1)+I)*4+P];return q},D=(I,Z)=>{if(Z-I>=1)return[[0,Y]];let N=I-Math.floor(I),H=N+(Z-I),U=Math.floor(N*Y),q=Math.max(U+1,Math.ceil(H*Y));return q<=Y?[[U,q]]:[[U,Y],[0,q-Y]]};M=(I,Z,N,H)=>{let U=[0,0,0,0],q=0;if($.flipY){let P=1-H;H=1-Z,Z=P}for(let[P,R]of D(I,N))for(let[E,O]of D(Z,H))q+=B(P,E,R,O,U);return U.map((P)=>P/Math.max(1,q))}}catch{}return D0.set($,M),M}function L7($,J){let Y=[],M=[],G=[],X=[];$.updateMatrixWorld(!0);let W=new e1.Vector3;return $.traverse((K)=>{if(!K.isMesh)return;let B=K.geometry.index?K.geometry.toNonIndexed():K.geometry,D=K.material.uniforms||{},I=B.attributes.position,Z=B.attributes.color,N=B.attributes.uv,H=D.hasMap?.value>0.5?D.map.value:null,U=H?Z6(H):null,q=D.tintColor?.value||{x:1,y:1,z:1},P=D.glow?.value||0,R=D.flood?.value;for(let E=0;E+2<I.count;E+=3){let O=[1,1,1,1];if(U&&N){let S=[N.getX(E),N.getX(E+1),N.getX(E+2)],T=[N.getY(E),N.getY(E+1),N.getY(E+2)];O=U(Math.min(...S),Math.min(...T),Math.max(...S)+0.0001,Math.max(...T)+0.0001)}for(let S=E;S<E+3;S++){W.fromBufferAttribute(I,S).applyMatrix4(K.matrixWorld),Y.push(W.x,W.y,W.z);let T=Z?Z.getX(S):1,z=Z?Z.getY(S):1,A=Z?Z.getZ(S):1;M.push(T*q.x*O[0],z*q.y*O[1],A*q.z*O[2]);let p=R?.x>0?R.x*Math.exp(-Math.max(0,W.y-R.y)/R.z)*(0.3*T*q.x*O[0]+0.59*z*q.y*O[1]+0.11*A*q.z*O[2])*1.1:0;G.push(P*(1-O[3])+p),X.push(J)}}}),{pos:Y,col:M,glow:G,slots:X}}function X6($){let J=typeof $==="string"?parseInt($.slice(1),16):$;return[(J>>16&255)/255,(J>>8&255)/255,(J&255)/255]}function C7($,J){let Y=[],M=0;for(let Z of $){let N=Z.geometry;if(N.index)N=N.toNonIndexed();if(Z.matrix)N=N.clone().applyMatrix4(Z.matrix);if(!N.attributes.normal)N.computeVertexNormals();let H=N.attributes.position.array,U=N.attributes.normal.array,q=N.attributes.uv?.array,P=H.length/3;if(Z.uv){let[R,E,O,S]=Z.uv,T=new Float32Array(P*2);for(let z=0;z<P;z++){let A=q?Math.min(1,Math.max(0,q[2*z])):0.5,p=q?Math.min(1,Math.max(0,q[2*z+1])):0.5;T[2*z]=R+A*O,T[2*z+1]=E+(1-p)*S}q=T}Y.push({part:Z,p:H,n:U,uv:q,count:P}),M+=P}let G=new Float32Array(M*3),X=new Float32Array(M*3),W=new Float32Array(M*3),K=new Float32Array(M*2),B=0;for(let{part:Z,p:N,n:H,uv:U,count:q}of Y){if(G.set(N,B*3),X.set(H.length===N.length?H:H.subarray(0,N.length),B*3),Z.colors)W.set(Z.colors.length>q*3?Z.colors.slice(0,q*3):Z.colors,B*3);else{let[P,R,E]=X6(Z.color??16777215);for(let O=B*3,S=(B+q)*3;O<S;O+=3)W[O]=P,W[O+1]=R,W[O+2]=E}if(U)K.set(U.length>q*2?U.subarray(0,q*2):U,B*2);B+=q}let D=new e1.BufferGeometry;D.setAttribute("position",new e1.BufferAttribute(G,3)),D.setAttribute("normal",new e1.BufferAttribute(X,3)),D.setAttribute("color",new e1.BufferAttribute(W,3)),D.setAttribute("uv",new e1.BufferAttribute(K,2)),D.computeBoundingSphere(),D.computeBoundingBox();let I=new e1.Mesh(D,J);return I.layers.enable(2),I}function T7($){let J=0;return $.traverse((Y)=>{if(Y.isMesh){let M=Y.geometry;J+=(M.index?M.index.count:M.attributes.position.count)/3}}),J}function m8($){$.traverse((J)=>{if(J.geometry)J.geometry.dispose();let Y=Array.isArray(J.material)?J.material:J.material?[J.material]:[];for(let M of Y){for(let G of Object.keys(M.uniforms||{}))if(G==="map"&&M.uniforms.map.value)M.uniforms.map.value.dispose();M.dispose()}})}function Y6($,J,Y,M,G=()=>{}){let X=0,W=120,K=()=>{if(!X)X=setTimeout(()=>{X=0,G()},W)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},motion(){},pick(){},top(){return null},dispose(){}};let B=new e1.Group;B.name="landmarks",$.add(B);let D=new e1.Frustum,I=new e1.Matrix4,Z=[];for(let V of e8){if(!V.load)continue;let _=J.find((G1)=>G1.campus===V.campus);if(!_)continue;let u=V.replaces.map((G1)=>_.models.find((E1)=>E1.id===G1)).filter(Boolean);if(V.replaces.length&&!u.length)continue;let H1=V.clip&&_.models.find((G1)=>G1.id===V.clip.model);if(V.clip&&!H1)continue;if(H1&&!u.length)u.push(H1);let Q1=new e1.Box3;if(u.length&&!V.at)for(let G1 of u)Q1.expandByPoint(new e1.Vector3(...G1.bounds.slice(0,3))),Q1.expandByPoint(new e1.Vector3(...G1.bounds.slice(3)));else{let[G1,E1]=V.at,x1=Y(G1,E1),Y1=V.radius;Q1.set(new e1.Vector3(G1-Y1,x1-1,E1-Y1),new e1.Vector3(G1+Y1,x1+Y1*1.5,E1+Y1))}let r=u[0],_1=r?{origin:r.origin,bounds:r.bounds,ground:r.bounds[1],center:{x:(r.bounds[0]+r.bounds[3])/2,z:(r.bounds[2]+r.bounds[5])/2},size:{x:r.bounds[3]-r.bounds[0],y:r.bounds[4]-r.bounds[1],z:r.bounds[5]-r.bounds[2]}}:{origin:[V.at[0],Y(...V.at),V.at[1]],bounds:Q1.min.toArray().concat(Q1.max.toArray()),ground:Y(...V.at),center:{x:V.at[0],z:V.at[1]},size:{x:V.radius*2,y:V.radius*1.5,z:V.radius*2}};Z.push({spec:V,region:_,anchor:_1,box:Q1,size:Q1.getSize(new e1.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:Z.length,baked:null})}let N=Math.max(1,Z.length),H=new Uint8Array(N).fill(255),U=new e1.DataTexture(H,N,1,e1.RedFormat,e1.UnsignedByteType);U.needsUpdate=!0;let q=$6({batch:!0,flat:!0,side:e1.DoubleSide,snow:0.8,wet:0.4,hidden:U,hiddenCount:N}),P=new Map,R=!1;function E(V,_){return O(V,_?1:0)}function O(V,_){return T(V,_>=1?255:Math.round(Math.max(0,_)*127))}function S(V,_){return T(V,_<=0?255:_>=1?0:128+Math.round(_*126))}function T(V,_){if(H[V.slot]===_)return!1;return H[V.slot]=_,U.needsUpdate=!0,!0}function z(){for(let V of Z)if(V.target==="far"&&V.shown!=="far"&&(V.shown!==null||!V.hidden)&&m(V))g(V,"far")}let A=260,p=new Set,w=0,m=(V)=>{let _=P.get(V.spec.campus);return Boolean(V.baked&&_?.mesh&&!_.dirty&&_.mesh.parent)};function e(V){let _=p.delete(V);V.fade=null;let u=V.built.get("prev");if(u&&V.shown!=="prev")V.built.delete("prev"),B.remove(u),m8(u),_=!0;for(let[H1,Q1]of V.built){let r=H1===V.shown,_1=Q1.userData.fade?.value;if(Q1.visible!==r||_1&&(_1.x!==0||_1.y!==1))_=!0;Q1.visible=r,_1?.set(0,1)}return E(V,V.shown!=="far")||_}function h(V){w=0;for(let _ of p){let u=_.fade,H1=Math.min(1,G3(u,V,u.duration)/u.duration);if(H1>=1){if(e(_),_.clipAfter)_.clipAfter=!1,j1(_);if(u.voxels||u.from!=="far"&&u.from!==null)K();continue}if(u.voxels){let r=u.voxels!=="near";for(let[_1,G1]of _.built)if(G1.visible=_1===u.to,_1===u.to)G1.userData.fade?.value.set(...r?[0,H1]:[1-H1,1]);if(u.to!=="far")E(_,!0);else if(r)S(_,H1);else O(_,1-H1);continue}let Q1=u.to==="far"?1-H1:H1;for(let[r,_1]of _.built){let G1=r===u.to?!0:r===u.from?!1:null;if(_1.visible=G1!==null,G1!==null)_1.userData.fade?.value.set(...G1===(u.to!=="far")?[0,Q1]:[Q1,1])}if(u.to==="far"||u.from==="far")O(_,Q1);else E(_,!0)}if(M(),p.size)w=requestAnimationFrame(h)}function g(V,_){if(V.fade?.to===_)return;if(V.ahead===_)V.ahead=void 0,W2.delete(V);let u=V.fade?V.fade.to:V.shown;if(u===null&&V.hidden&&H[V.slot]===0&&m(V))u="far";let H1=V.fade?e(V):!1,Q1=_==="far"?m(V):V.built.has(_),r=u!==null&&(u==="far"?m(V):V.built.has(u));if(_==="far"&&!Q1&&r){if(H1)M();return}if(_==="far"&&!Q1&&u===null&&!V.hidden){if(H1)M();return}if(u===null&&Q1&&d(V,_))return;if(V.shown=_,u===_||!Q1||!r){if(e(V)||H1)M();return}if(V.fade={from:u,to:_,start:performance.now(),duration:A},p.add(V),!w)w=requestAnimationFrame(h);if(_!=="far")K()}function d(V,_){if(V.hidden&&(V.spec.replaces.length||V.spec.clip))return!1;let u=V.region.architecture,H1=new Set(V.spec.replaces.map((_1)=>u.level(_1))),Q1=!V.spec.replaces.length||V.spec.clip?"none":H1.size===1?[...H1][0]:null;if(!Q1){if(V.voxelTries=(V.voxelTries||0)+1,V.voxelTries>4)return!1;for(let _1 of V.spec.replaces)if(u.level(_1)==="near")u.yieldTo(_1);return clearTimeout(V.voxelTimer),V.voxelTimer=setTimeout(()=>{if(V.shown===null&&V.target===_&&!V.fade)g(V,_)},A+80),!0}V.voxelTries=0;let r=A;if(V.spec.clip)V.clipAfter=!0;else{for(let _1 of V.spec.replaces)u.replace(_1,!0,r);V.hidden=!0}if(V.shown=_,V.fade={from:null,to:_,start:performance.now(),duration:r,voxels:Q1},p.add(V),!w)w=requestAnimationFrame(h);return K(),!0}function v(){R=!1;for(let[V,_]of P){if(!_.dirty)continue;_.dirty=!1;let u=Z.filter((D1)=>D1.spec.campus===V&&D1.baked),H1=u.reduce((D1,H2)=>D1+H2.baked.slots.length,0),Q1=new Float32Array(H1*3),r=new Float32Array(H1*3),_1=new Float32Array(H1),G1=new Float32Array(H1),E1=0;for(let D1 of u)Q1.set(D1.baked.pos,E1*3),r.set(D1.baked.col,E1*3),_1.set(D1.baked.glow,E1),G1.set(D1.baked.slots,E1),E1+=D1.baked.slots.length;let x1=new e1.BufferGeometry;x1.setAttribute("position",new e1.BufferAttribute(Q1,3)),x1.setAttribute("color",new e1.BufferAttribute(r,3)),x1.setAttribute("glowAmount",new e1.BufferAttribute(_1,1)),x1.setAttribute("slot",new e1.BufferAttribute(G1,1)),x1.setAttribute("normal",new e1.BufferAttribute(new Float32Array(H1*3),3)),x1.setAttribute("uv",new e1.BufferAttribute(new Float32Array(H1*2),2));let Y1=new e1.Box3;for(let D1 of u)Y1.union(D1.baked.box);if(x1.boundingBox=Y1,x1.boundingSphere=Y1.isEmpty()?new e1.Sphere:Y1.getBoundingSphere(new e1.Sphere),_.mesh)_.mesh.geometry.dispose(),_.mesh.geometry=x1;else{_.mesh=new e1.Mesh(x1,q),_.mesh.renderOrder=v8,_.mesh.layers.enable(2),_.mesh.userData.batch=V,_.mesh.frustumCulled=!0;let D1=_.mesh;s8(D1,()=>{B.add(D1),z(),K(),M()})}}z(),K(),M()}function a(V,_){let u=L7(_,V.slot);return u.box=r5(u.pos),u.textureSize=c2().textureSize,m8(_),u}function M1(V,_){V.baked=_?a(V,_):V.prebaked,V.prebaked=null;let u=P.get(V.spec.campus)||{mesh:null,dirty:!1};if(P.set(V.spec.campus,u),u.dirty=!0,!R)R=!0,setTimeout(v,120)}function c(V,_,u=!1){let Q1=c2().textureSize,r=[];return r.fade={value:new e1.Vector2(0,1)},{THREE:e1,detail:_,budget:G0[_],anchor:V.anchor,ground:Y,textureSize:Q1,paints:r,material:(_1)=>$6({fade:r.fade,ground:V.anchor.ground,planSide:Math.min(V.anchor.size.x,V.anchor.size.z),...V.spec.floodlit?{flood:{strength:V.spec.floodlit,base:V.anchor.ground,reach:V.spec.floodReach}}:{},..._1}),merge:C7,dispose:m8,canvas(_1,G1,E1){let x1=Math.min(1,Q1/Math.max(_1,G1)),Y1=document.createElement("canvas");Y1.width=Math.max(1,Math.round(_1*x1)),Y1.height=Math.max(1,Math.round(G1*x1));let D1=Y1.getContext("2d",u?{willReadFrequently:!0}:void 0);D1.scale(x1,x1);for(let I2 of[E1].flat())r.push({c:D1,draw:I2,args:[_1,G1]});let H2=new e1.CanvasTexture(Y1);return r.textures=[...r.textures||[],H2],H2.flipY=!1,H2.anisotropy=4,H2.wrapS=H2.wrapT=e1.RepeatWrapping,H2}}}let K1=null;function i(V,_,u=!1){let H1=u?"far":_,Q1=c2().textureSize,r=V.prebuilt.get(H1);if(r){if(V.prebuilt.delete(H1),r.textureSize===Q1)return r.object;m8(r.object)}if(K1)return null;try{let _1=c(V,_,u),G1=V.module.build(_1);if(V.module.footing!==!1)e5(G1,Y,V.anchor.ground);G1.userData.fade=_1.paints.fade;let E1=T7(G1);if(E1>G0[_])console.warn("Landmark",V.spec.id,"detail",_,"uses",E1,"triangles (budget",G0[_]+")");let x1=[..._1.paints];if(u)for(let Y1 of _1.paints.textures||[])x1.push(()=>Z6(Y1));if(!x1.length)return G1;return K1={entry:V,key:H1,object:G1,steps:x1,textures:_1.paints.textures||[],textureSize:Q1,bake:u},null}catch(_1){return console.error("Landmark",V.spec.id,_1),V.failed=Date.now()+60000,null}}function B1(V=8){let _=K1,u=performance.now(),H1=u+V;try{do{if(_.ops){if(_.at=t5(_.ops.c,_.ops.list,_.at,H1),_.at<_.ops.list.length)break;_.ops=null;continue}if(performance.now()>Math.max(u+3,H1-5))break;let Q1=_.steps.shift();if(typeof Q1==="function"){Q1();continue}let r=a5(Q1.c,Q1.draw,Q1.args);if(r)_.ops={c:Q1.c,list:r},_.at=0;else Q1.draw(Q1.c,...Q1.args)}while((_.steps.length||_.ops)&&performance.now()<H1)}catch(Q1){return console.error("Landmark",_.entry.spec.id,Q1),_.entry.failed=Date.now()+60000,K1=null,m8(_.object),!0}if(_.steps.length||_.ops)return!1;for(let Q1 of _.textures)Q1.needsUpdate=!0;return K1=null,_.entry.prebuilt.set(_.key,{object:_.object,textureSize:_.textureSize}),!0}let f=(V)=>V.prebaked?.textureSize===c2().textureSize,V1=(V,_,u)=>{let H1=c2().textureSize;if(u)return V.baked?.textureSize===H1;return(V.pending.get(_)||V.built.get(_))?.userData.textureSize===H1};function I1(V,_,u){let H1=u?"far":_;if(V.target=H1,V.shown===H1&&V1(V,_,u))return;if(u){if(!V1(V,0,!0))if(f(V))M1(V,null);else{let Q1=i(V,0,!0);if(!Q1)return;M1(V,Q1)}g(V,"far")}else if(!V1(V,_,!1)){let Q1=i(V,_);if(!Q1)return;if(z1(V,_,Q1),V.shown===null&&!V.baked)return;if(V.shown===null)g(V,"far")}else if(V.built.has(_))g(V,_);j1(V)}function z1(V,_,u,H1=!1){u.userData.textureSize=c2().textureSize,u.name=V.spec.id,u.traverse((Q1)=>{if(Q1.isMesh){if(!Q1.userData.noShadow)Q1.layers.enable(2);if(Q1.userData.landmark=V,!Q1.material.transparent)Q1.renderOrder=v8}}),V.pending.set(_,u),s8(u,()=>{if(V.pending.get(_)!==u){m8(u);return}V.pending.delete(_);let Q1=V.built.get(_);if(Q1&&V.target!==_&&(V.shown===_||V.fade?.from===_||V.fade?.to===_)){m8(u);return}if(Q1){if(V.fade)e(V);if(V.shown===_&&V.target===_){let r=V.built.get("prev");if(r)B.remove(r),m8(r);V.built.set("prev",Q1),V.shown="prev"}else B.remove(Q1),m8(Q1)}if(V.built.set(_,u),u.visible=!1,B.add(u),H1&&V.target!==_){V.ahead=_,W2.add(V);return}if(V.target===_){if(Q1&&V.shown===_)V.shown=null;g(V,_),j1(V)}K(),M()})}function j1(V){if(V.hidden||V.shown===null||V.clipAfter)return;V.hidden=!0;for(let _ of V.spec.replaces)V.region.architecture.replace(_,!0);if(V.spec.clip){let _=V.anchor.ground;V.clipBoxes??=V.spec.clip.boxes.map(([u,H1,Q1,r,_1,G1])=>[u,H1+_,Q1,r,_1+_,G1]),V.region.architecture.clip(V.spec.clip.model,V.clipBoxes,!0)}K()}let r1=new Map,w1=0,A1=!1,y=0,y1=250,h1=new e1.Matrix4,v1=0,$2=()=>A1&&performance.now()-y<y1,Y2=globalThis.requestIdleCallback?(V)=>requestIdleCallback(V,{timeout:250}):(V)=>setTimeout(V,30);function J2(V){if(w1=0,K1){let u=!$2()&&V?.timeRemaining?Math.min(40,Math.max(8,V.timeRemaining())):8;if(B1(u)){if(n1)a1(...n1)}if(!w1&&(K1||r1.size||!Q2))w1=Y2(J2);return}let _=null;for(let[u,H1]of r1)if(!_||H1.priority>_[1].priority)_=[u,H1];if(!_){if($2()){w1=setTimeout(J2,Math.max(40,y1-(performance.now()-y)));return}if(F1())w1=Y2(J2);return}if($2()&&!_[0].prebuilt.has(_[1].far?"far":_[1].detail)&&!V1(_[0],_[1].detail,_[1].far)&&!(_[1].far&&f(_[0]))){w1=setTimeout(J2,Math.max(40,y1-(performance.now()-y)));return}if(r1.delete(_[0]),I1(_[0],_[1].detail,_[1].far),r1.size||K1||!Q2)w1=Y2(J2)}let W2=new Set,Q2=!1,K2=!1,M2=new e1.Ray,t=new e1.Vector3;function F1(){if(Q2||!n1||K1)return!1;let V=c2(),_=V.textureSize,u=V.landmarkAhead??0,H1=Math.min(V.landmarkDetail,1),Q1=n1[0];M2.origin.setFromMatrixPosition(Q1.matrixWorld),Q1.getWorldDirection(M2.direction);let r=Z.filter((D1)=>!(Date.now()<D1.failed)&&!D1.loading).map((D1)=>[Math.sqrt(M2.distanceSqToPoint(D1.box.getCenter(t))),D1]),_1=r.sort((D1,H2)=>D1[0]-H2[0]).map((D1)=>D1[1]),G1=r.map(([D1,H2])=>[D1/Math.max(H2.size,1),H2]).sort((D1,H2)=>D1[0]-H2[0]).slice(0,u).map((D1)=>D1[1]);if(W2.size>u){let D1=null,H2=-1;for(let I2 of W2){let F=I2.ahead;if(G1.includes(I2)||I2.target===F||I2.shown===F||I2.fade?.to===F||I2.fade?.from===F)continue;let x=M2.distanceSqToPoint(I2.box.getCenter(t));if(x>H2)H2=x,D1=I2}if(D1){let I2=D1.built.get(D1.ahead);if(I2)B.remove(I2),m8(I2),D1.built.delete(D1.ahead);D1.ahead=void 0,W2.delete(D1)}}let E1=_1.find((D1)=>D1.baked?.textureSize!==_&&D1.prebaked?.textureSize!==_),x1=G1.find((D1)=>!D1.built.has(H1)&&!D1.pending.has(H1));K2=!K2;let Y1=x1&&(K2||!E1)?x1:E1;if(Y1){if(!Y1.module)return Y1.loading=!0,Y1.spec.load().then((D1)=>{if(Y1.module=D1.default,Y1.loading=!1,!w1)w1=Y2(J2)}).catch((D1)=>{Y1.loading=!1,Y1.failed=Date.now()+30000,console.warn("Landmark module",Y1.spec.id,D1)}),!0;if(Y1===E1){let D1=i(Y1,0,!0);if(D1)Y1.prebaked=a(Y1,D1)}else{let D1=i(Y1,H1);if(D1)z1(Y1,H1,D1,!0)}return!0}return Q2=!0,!1}function s(V,_,u,H1){if(V1(V,_,u)||u&&f(V)){r1.delete(V),I1(V,_,u);return}if(V.shown===null&&V.hidden&&!V.fade){let Q1=[...V.built.keys()].filter((_1)=>_1!=="prev").sort((_1,G1)=>Math.abs(_1-_)-Math.abs(G1-_)),r=u&&m(V)?"far":Q1.length?Q1[0]:m(V)?"far":null;if(r!==null)V.target=r,g(V,r)}if(r1.set(V,{detail:_,far:u,priority:H1}),!w1)w1=Y2(J2)}function k1(V){if(V.shown===null)return;V.target=null;let _=p.delete(V);V.fade=null;for(let u of V.built.values())_||=u.visible,u.visible=!1,u.userData.fade?.value.set(0,1);if(V.baked)_=E(V,!1)||_;if(V.shown=null,_)M()}let n1=null;function a1(V,_,u){if(n1=[V,_,u],!h1.equals(V.matrixWorld)||V.zoom!==v1)h1.copy(V.matrixWorld),v1=V.zoom,y=performance.now(),Q2=!1;I.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),D.setFromProjectionMatrix(I);let H1=c2();for(let Q1 of Z){if(!D.intersectsBox(Q1.box)){r1.delete(Q1),k1(Q1);continue}let r=Q1.size*_.clientHeight/u,_1=Q1.target??Q1.shown,G1=_1!==null&&_1!=="far",E1=r<=(G1?138.5:140),x1=Math.min(H1.landmarkDetail,r>(_1===2?515:520)?2:r>(G1?138.5:140)?1:0);if(Q1.module){s(Q1,x1,E1,r);continue}if(Q1.loading||Date.now()<Q1.failed)continue;Q1.loading=!0,Q1.spec.load().then((Y1)=>{if(Q1.module=Y1.default,Q1.loading=!1,n1)a1(...n1)}).catch((Y1)=>{Q1.loading=!1,Q1.failed=Date.now()+30000,console.warn("Landmark module",Q1.spec.id,Y1)})}if(!w1&&!Q2)w1=Y2(J2)}U8(()=>{let V=c2();Q2=!1;for(let _ of Z){for(let[u,H1]of _.built)if(u>V.landmarkDetail){if(B.remove(H1),m8(H1),_.built.delete(u),_.shown===u)_.shown=null}for(let u of _.pending.keys())if(u>V.landmarkDetail)_.pending.delete(u)}if(n1)a1(...n1)});let P2=new WeakMap;return{update:a1,motion(V){if(A1=V,!V&&!w1&&(r1.size||K1||!Q2))w1=Y2(J2)},bakes(){let V=0,_=new Set,u=[];for(let H1 of W2){let Q1=V;H1.built.get(H1.ahead)?.traverse((r)=>{if(!r.isMesh)return;if(!_.has(r.geometry)){_.add(r.geometry);for(let G1 of Object.values(r.geometry.attributes))V+=G1.array.byteLength;V+=r.geometry.index?.array.byteLength||0}let _1=r.material.uniforms?.map?.value;if(_1?.image&&!_.has(_1))_.add(_1),V+=_1.image.width*_1.image.height*4}),u.push(H1.spec.id+":"+((V-Q1)/1e6).toFixed(1))}return{done:Q2,ahead:W2.size,aheadMB:+(V/1e6).toFixed(1),list:u.join(" "),prebaked:Z.filter((H1)=>H1.prebaked).length,baked:Z.filter((H1)=>H1.baked).length,total:Z.length,queued:r1.size,painting:Boolean(K1)}},state(){let V=n1;if(!V)return[];return Z.filter((_)=>D.intersectsBox(_.box)).map((_)=>({id:_.spec.id,shown:_.shown,pixels:Math.round(_.size*V[1].clientHeight/V[2]),queued:r1.has(_),built:[..._.built.keys()],painting:K1?.entry===_,hidden:_.hidden,batch:H[_.slot],fade:_.fade&&[_.fade.from,_.fade.to,_.fade.voxels||""].join(">"),levels:_.spec.replaces.map((u)=>_.region.architecture.level?.(u)).join(","),target:_.target,prebaked:Boolean(_.prebaked)}))},top(V){let _=Z.find((H1)=>H1.spec.place===V||H1.spec.replaces.includes(V)||H1.spec.clip?.model===V),u=_&&[..._.built.values()].find((H1)=>H1.visible);if(!u)return null;if(!P2.has(u))P2.set(u,new e1.Box3().setFromObject(u).max.y);return P2.get(u)},pick(V){let _=V.intersectObjects(B.children.filter((u)=>u.visible),!0);for(let u of _){let H1=u.object.userData.landmark;if(u.object.userData.batch){if(H1=Z[u.object.geometry.attributes.slot.getX(u.face.a)],!H1||H[H1.slot])continue}if(!H1)continue;let Q1=H1.spec.place||H1.spec.replaces[0]||H1.spec.clip?.model;if(Q1)return{id:Q1,distance:u.distance}}},group:B}}import*as N2 from"three";var Q6=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1208.2,-705.8],[1209.8,-488.2],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];var _0=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],F3=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],K6=800,h3=v8+0.25,H6=globalThis.requestIdleCallback?($)=>requestIdleCallback($,{timeout:200}):($)=>setTimeout($,16),z8={...S1,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1},treeShadowSpan:{value:320},treeForce:{value:-1}},p3=1.3,W6=Math.log(1.15),O0=`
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
${J8}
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
}`;async function q7($){let J=await p2("art/3d/"+$,{read:"blob"});return new Response(J.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function S7($,J,Y){let M=J.templates[Y],X=M.vertexCount,W=M.vertexOffset*16,K=new DataView($),B=new Float32Array(X*3),D=new Int8Array(X*3),I=new Uint16Array(X*2),Z=new Uint8Array(X),N=new Uint8Array(X),H=new Uint8Array(X);for(let q=0;q<X;q++){let P=W+q*16;for(let R=0;R<3;R++)B[3*q+R]=K.getInt16(P+2*R,!0)/64,D[3*q+R]=K.getInt8(P+6+R);Z[q]=K.getUint8(P+9),I[2*q]=K.getUint16(P+10,!0),I[2*q+1]=K.getUint16(P+12,!0),N[q]=K.getUint8(P+14),H[q]=K.getUint8(P+15)}let U=new N2.BufferGeometry;return U.setAttribute("position",new N2.BufferAttribute(B,3)),U.setAttribute("normal",new N2.BufferAttribute(D,3,!0)),U.setAttribute("uv",new N2.BufferAttribute(I,2,!0)),U.setAttribute("kind",new N2.BufferAttribute(Z,1)),U.setAttribute("drop",new N2.BufferAttribute(N,1)),U.setAttribute("ao",new N2.BufferAttribute(H,1)),U.setIndex(new N2.BufferAttribute(new Uint16Array($,J.vertexBytes+M.indexOffset*2,M.indexCount),1)),U}function j7($){let J=$.attributes.kind.array,Y=$.attributes.position.array,M=$.index.array,G=[],X=[];for(let H=0;H<J.length;H++)if(J[H]===2)X.push(H);for(let H=0;H<M.length;H+=3)if(J[M[H]]===4)G.push(M[H],M[H+1],M[H+2]);if(X.length<8)return null;let W=0,K=0,B=X[0],D=X[0];for(let H of X){if(W+=Y[H*3],K+=Y[H*3+2],Y[H*3+1]>Y[B*3+1])B=H;if(Y[H*3+1]<Y[D*3+1])D=H}W/=X.length,K/=X.length;let I=[,,,,,,].fill(-1),Z=[,,,,,,].fill(-1);for(let H of X){if(H===B||H===D)continue;let U=Y[H*3]-W,q=Y[H*3+2]-K,P=U*U+q*q,R=Math.floor((Math.atan2(q,U)/Math.PI+1)*3)%6;if(P>Z[R])Z[R]=P,I[R]=H}let N=I.filter((H)=>H>=0);if(N.length<3)return null;for(let H=0;H<N.length;H++){let U=N[H],q=N[(H+1)%N.length];G.push(B,U,q,D,q,U)}return G}function z7($,J,Y){let X=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],W=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],K=[150,170,230,230,170,150],B=[0.5,0.75,0.5,0.6666666666666666],D=[],I=[],Z=[],N=[],H=[],U=[],q=[],P=[];for(let O of $){let S=0,T=Math.abs(Math.sin(O[0][0]*12.9898+O[0][1]*78.233)*43758.5453)%1;for(let z=0;z<O.length;z++){let[A,p]=O[z],[w,m]=O[Math.max(0,z-1)],[e,h]=O[Math.min(O.length-1,z+1)],g=e-w,d=h-m,v=Math.hypot(g,d)||1;if(g/=v,d/=v,z)S+=Math.hypot(A-w,p-m);let a=d,M1=-g,c=J(A,p),K1=B[0]+(B[1]-B[0])*Math.abs(S/4%2-1),i=D.length/3;if(X.forEach(([B1,f],V1)=>{D.push(A+a*B1,c+f,p+M1*B1),I.push(Math.round(a*W[V1][0]*127),Math.round(W[V1][1]*127),Math.round(M1*W[V1][0]*127)),Z.push(Math.round(K1*65535),Math.round((B[2]+(B[3]-B[2])*V1/5)*65535)),N.push(2),H.push(0),U.push(K[V1]),q.push(6,T,1)}),z)for(let B1=0;B1<5;B1++){let f=i-6+B1,V1=i+B1;P.push(f,V1,f+1,f+1,V1,V1+1)}}}let R=new N2.BufferGeometry;R.setAttribute("position",new N2.BufferAttribute(new Float32Array(D),3)),R.setAttribute("normal",new N2.BufferAttribute(new Int8Array(I),3,!0)),R.setAttribute("uv",new N2.BufferAttribute(new Uint16Array(Z),2,!0)),R.setAttribute("kind",new N2.BufferAttribute(new Uint8Array(N),1)),R.setAttribute("drop",new N2.BufferAttribute(new Uint8Array(H),1)),R.setAttribute("ao",new N2.BufferAttribute(new Uint8Array(U),1)),R.setAttribute("treeInfo",new N2.BufferAttribute(new Float32Array(q),3)),R.setIndex(new N2.BufferAttribute(new Uint32Array(P),1)),R.computeBoundingSphere();let E=new N2.Mesh(R,Y);return E.renderOrder=h3,E.layers.enable(3),E}function F0($,J,Y,M,G,X,W=new Set,K=[]){let B=new N2.Group;$.add(B);let D=new Set(Q6.map(([t,F1])=>t+","+F1)),I=(t)=>J6.some(([F1,s,k1])=>(t[1]-F1)**2+(t[2]-s)**2<k1*k1),Z=[],N=[];J.forEach((t,F1)=>{if(!D.has(t[1]+","+t[2])&&!I(t)&&!W.has(t))Z.push(t),N.push(Number(G[F1])||0)});let H=new Uint8Array(Z.length),U=new Uint8Array(Z.length),q=new N2.ShaderMaterial({uniforms:z8,vertexShader:O0,fragmentShader:A0,side:N2.DoubleSide,defines:{INSTANCED:1,TREE_EQUAL:1},depthFunc:N2.EqualDepth,depthWrite:!1}),P=new N2.ShaderMaterial({uniforms:z8,vertexShader:O0,fragmentShader:A0,side:N2.DoubleSide,defines:{INSTANCED:1,TREE_PREPASS:1},colorWrite:!1}),R=new N2.ShaderMaterial({uniforms:z8,vertexShader:O0,fragmentShader:A0,side:N2.DoubleSide}),E=new N2.Object3D,O=new Map,S=new Map,T=!1,z,A=F3[c2().treeDetail]||F3[2],p=[],w=!1,m=null,e=0,h=null,g=!1,d=()=>!c2().treeDetail;z8.treeClumps.value=d()?0:1;let v=new Set,a=0,M1=0,c=0,K1=0,i=new Map,B1=new Float32Array(Z.length),f=(t)=>Math.abs(Math.round(t[1]*7+t[2]*13))%2,V1=(t)=>Math.abs(Math.sin(t[1]*12.9898+t[2]*78.233)*43758.5453)%1,I1=(t)=>{let[,F1,s,k1]=t;return E.position.set(F1,M(F1,s),s),E.rotation.set(0,Math.abs(F1*19+s*37)%6.28,0),E.scale.setScalar(k1),E.updateMatrix(),E.matrix};function z1(t){let F1=N[t];return F1===1?5:F1===2?7:F1===3?4:F1===4?2:F1===5?9:0}let j1=P8.then(()=>Promise.all([q7("trees-species.bin.gz"),p2("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((t)=>t.ok?t.json():null).catch(()=>null),S8(()=>W8("art/3d/tree-atlas.webp")),g8()])).then(([t,F1,s,k1])=>{k1.flipY=!1,k1.anisotropy=4,k1.generateMipmaps=!0,k1.minFilter=N2.LinearMipmapLinearFilter,z8.treeAtlas.value=k1,z8.treeBark.value=F1.barkCells.map((r)=>new N2.Vector4(...r));let n1=new Map;J.forEach((r,_1)=>n1.set(r,_1)),Z.forEach((r,_1)=>{let G1=s?.species?.[n1.get(r)];H[_1]=G1===void 0?z1(_1):parseInt(G1,36),U[_1]=s?.paint?.[n1.get(r)]==="1"?16:0;let E1=s?.scale?.[n1.get(r)];if(E1)Z[_1]=[r[0],r[1],r[2],E1]});let a1=Z.map((r)=>r[3]).sort((r,_1)=>r-_1),P2=a1[a1.length>>1]||1;Z.forEach((r,_1)=>{let G1=Math.abs(Math.sin(r[1]*39.3468+r[2]*11.135)*24634.6345)%1;B1[_1]=Math.min(1.1,Math.max(0.93,Math.sqrt(r[3]/P2)))*(0.97+0.15*G1)});let V=new Map,_=(r)=>{if(!V.has(r))V.set(r,S7(t,F1,r));return V.get(r)},u=(r,_1)=>{let G1=0,E1=0,x1=0,Y1=r.map((b1)=>{let c1=_(_0[H[b1]]+(_1?"-farlow-":"-far-")+f(Z[b1]));return G1+=c1.attributes.position.count,E1+=c1.index.count,c1.userData.coarse??=j7(c1)||Array.from(c1.index.array),x1+=c1.userData.coarse.length,c1}),D1=new Float32Array(G1*3),H2=new Int8Array(G1*3),I2=new Uint16Array(G1*2),F=new Uint8Array(G1),x=new Uint8Array(G1),j=new Uint8Array(G1),C=new Float32Array(G1*3),o=new Uint32Array(E1),O1=new Uint32Array(x1),L1=new Map,$1=0,Z1=0,N1=0;r.forEach((b1,c1)=>{let U1=Y1[c1],B2=U1.attributes.position.count,p1=I1(Z[b1]).elements,Z2=U1.attributes.position.array,G2=U1.attributes.normal.array,S2=H[b1],_2=V1(Z[b1]);for(let t1=0,m1=3*$1;t1<B2;t1++,m1+=3){let u2=Z2[3*t1],T2=Z2[3*t1+1],Z8=Z2[3*t1+2];D1[m1]=p1[0]*u2+p1[4]*T2+p1[8]*Z8+p1[12],D1[m1+1]=p1[1]*u2+p1[5]*T2+p1[9]*Z8+p1[13],D1[m1+2]=p1[2]*u2+p1[6]*T2+p1[10]*Z8+p1[14];let V8=G2[3*t1],w2=G2[3*t1+1],q2=G2[3*t1+2],s2=p1[0]*V8+p1[4]*w2+p1[8]*q2,R8=p1[1]*V8+p1[5]*w2+p1[9]*q2,W1=p1[2]*V8+p1[6]*w2+p1[10]*q2,P1=127/(Math.hypot(s2,R8,W1)||1);H2[m1]=Math.round(s2*P1),H2[m1+1]=Math.round(R8*P1),H2[m1+2]=Math.round(W1*P1),C[m1]=S2,C[m1+1]=_2,C[m1+2]=1}I2.set(U1.attributes.uv.array,$1*2),F.set(U1.attributes.kind.array,$1),x.set(U1.attributes.drop.array,$1),j.set(U1.attributes.ao.array,$1);for(let t1=0;t1<U1.index.count;t1++)o[Z1+t1]=U1.index.array[t1]+$1;for(let t1 of U1.userData.coarse)O1[N1++]=t1+$1;L1.set(b1,{start:$1,count:B2,template:U1}),$1+=B2,Z1+=U1.index.count});let C1=new N2.BufferGeometry;C1.setAttribute("position",new N2.BufferAttribute(D1,3)),C1.setAttribute("normal",new N2.BufferAttribute(H2,3,!0)),C1.setAttribute("uv",new N2.BufferAttribute(I2,2,!0)),C1.setAttribute("kind",new N2.BufferAttribute(F,1)),C1.setAttribute("drop",new N2.BufferAttribute(x,1)),C1.setAttribute("ao",new N2.BufferAttribute(j,1)),C1.setAttribute("treeInfo",new N2.BufferAttribute(C,3)),C1.setIndex(new N2.BufferAttribute(o,1));let f1=new N2.Mesh(C1,R);f1.renderOrder=h3,f1.layers.enable(3),f1.userData.full=C1.index,f1.userData.coarse=new N2.BufferAttribute(O1,1),C1.computeBoundingSphere();for(let b1 of L1.values())b1.mesh=f1;return{mesh:f1,refs:L1}},H1=()=>{let r=new Map;return Z.forEach((_1,G1)=>{let E1=[Math.floor(_1[1]/K6),Math.floor(_1[2]/K6)].join("/");if(!r.has(E1))r.set(E1,[]);r.get(E1).push(G1)}),[...r.values()]},Q1=(r,_1)=>{for(let G1 of p)B.remove(G1),G1.geometry.dispose();p=[],O.clear(),w=_1,m=null;for(let{mesh:G1,refs:E1}of r){if(g)G1.geometry.setIndex(G1.userData.coarse);B.add(G1),p.push(G1);for(let[x1,Y1]of E1)O.set(x1,Y1)}for(let G1 of A1)r1(G1,!1);for(let G1 of v)if(i.has(G1))$2(G1,i.get(G1));else r1(G1,!1)};if(h=(r,_1=!1)=>{let G1=++e,E1=H1();if(!_1){Q1(E1.map((D1)=>u(D1,r)),r);return}let x1=[];m=r;let Y1=()=>{if(G1!==e){for(let D1 of x1)D1.mesh.geometry.dispose();return}if(x1.push(u(E1[x1.length],r)),x1.length<E1.length){H6(Y1);return}Q1(x1,r),Y()};H6(Y1)},h(d()),K.length)B.add(z7(K,M,R));for(let r of _0)for(let _1 of[0,1]){let G1=r+"-near-"+_1,E1=_(G1).clone();E1.setAttribute("treeInfo",new N2.InstancedBufferAttribute(new Float32Array(Math.max(3*F3[2].count,A.count)*3),3));let x1=new N2.InstancedMesh(E1,q,Math.max(3*F3[2].count,A.count));x1.renderOrder=h3,x1.layers.enable(3),x1.count=0,x1.frustumCulled=!1;let Y1=new N2.InstancedMesh(E1,P,x1.instanceMatrix.count);Y1.instanceMatrix=x1.instanceMatrix,Y1.renderOrder=h3-0.01,Y1.layers.enable(3),Y1.count=0,Y1.visible=!1,Y1.frustumCulled=!1,x1.userData.pre=Y1,B.add(Y1,x1),S.set(G1,x1)}if(T=!0,Y(),X?.(),w1)y1(w1);if(z)Y2(...z)}).catch((t)=>console.warn("Trees",t));function r1(t,F1){let{mesh:s,start:k1,count:n1}=O.get(t),a1=s.geometry.attributes.kind,P2=O.get(t).kinds??=a1.array.slice(k1,k1+n1);if(F1)a1.array.set(P2,k1);else a1.array.fill(9,k1,k1+n1);a1.addUpdateRange(k1,n1),a1.needsUpdate=!0}let w1=null,A1=new Set,y=(t)=>{let F1=t[1]-w1.x,s=t[2]-w1.z,k1=F1*w1.dx+s*w1.dz;return k1>-(w1.back??w1.r)&&k1<w1.length&&Math.abs(F1*w1.dz-s*w1.dx)<w1.r+3.4*t[3]};function y1(t){if(w1=t,!T)return;for(let F1 of A1)if(!v.has(F1))r1(F1,!0);if(A1=new Set,w1)Z.forEach((F1,s)=>{if(y(F1)){if(A1.add(s),!v.has(s))r1(s,!1)}});if(a=0,z)Y2(...z);Y()}let h1=(t)=>Math.max(1,Math.round(A.span*B1[t])),v1=1.24;function $2(t,F1){let{mesh:s,start:k1,count:n1}=O.get(t),a1=s.geometry.attributes.treeInfo,P2=F1?-F1:1;for(let V=k1;V<k1+n1;V++)a1.array[3*V+2]=P2;a1.addUpdateRange(3*k1,3*n1),a1.needsUpdate=!0}function Y2(t,F1,s=z?.[2]){if(z=[t.clone(),F1,s],!T)return;let{flat:k1,radius:n1}=A,a1=s?Math.sin(s.azimuth):0,P2=s?Math.cos(s.azimuth):0,V=s?Math.sin(s.pitch):1,_=s?Math.cos(s.pitch):0,u=s&&!k1?(j)=>{let C=j[1]-t.x,o=j[2]-t.z;return Math.hypot(C*P2-o*a1,(C*a1+o*P2)*V-5.5*j[3]*_)}:(j)=>Math.hypot(j[1]-t.x,j[2]-t.z),H1=12+0.2*F1,Q1=F1*(s?.aspect||1)/2,r=F1/2,_1=s&&!k1?(j)=>{let C=j[1]-t.x,o=j[2]-t.z;return Math.max(0,Math.abs(C*P2-o*a1)-Q1,Math.abs((C*a1+o*P2)*V-5.5*j[3]*_)-r)}:()=>0,G1=A.span*v1*p3,E1=k1?()=>F1<=A.span:(j)=>F1<G1*(v.has(j)?1.5:1.25),x1=s?.aspect||1,Y1=s&&!k1?(j)=>{let C=j[1]-t.x,o=j[2]-t.z;return Math.max(Math.abs(C*P2-o*a1)/x1,Math.abs((C*a1+o*P2)*V-5.5*j[3]*_))}:u,D1=Z.map((j,C)=>[k1?u(j):Y1(j),C,_1(j)]).filter(([j,C,o])=>!A1.has(C)&&E1(C)&&(!k1||j<n1)&&o<(v.has(C)?2*H1:H1)).sort((j,C)=>v.has(C[1])-v.has(j[1])||j[0]-C[0]),H2=D1.filter((j)=>j[2]===0);c=H2.length,D1.length=Math.min(D1.length,3*A.count);let I2=(j)=>(j[1]-t.x)*a1+(j[2]-t.z)*P2;D1.sort(s&&!k1?(j,C)=>I2(Z[C[1]])-I2(Z[j[1]]):(j,C)=>j[0]-C[0]);let F=new Set(D1.map(([,j])=>j));if(!k1){let j=Math.exp(Math.round(Math.log(F1)/W6)*W6),C=z8.treeShadowSpan.value;if(j!==C){let o=(O1)=>[...i.values()].some((L1)=>O1>L1&&O1<L1*p3);if(z8.treeShadowSpan.value=j,o(C)||o(j))M1++,Y()}}if(Math.abs(F1-a)<a*0.12&&F.size===v.size&&[...F].every((j)=>v.has(j)))return;for(let j of v)if(!F.has(j)){if(i.has(j))$2(j,0),i.delete(j);r1(j,!A1.has(j))}for(let j of S.values())j.count=0,j.visible=!1;let x=new Set;for(let[j,C]of D1){let o=Z[C],O1=S.get(_0[H[C]]+"-near-"+f(o)),L1=O1.geometry.attributes.treeInfo;if(O1.count>=O1.instanceMatrix.count)continue;let $1=A.detail;if(k1){if(!v.has(C))r1(C,!1)}else{let Z1=h1(C),N1=v.has(C)?i.get(C):void 0,C1=Math.max(1,Math.floor(F1/p3)),f1=N1??Z1;if(N1===void 0&&C1<Z1&&a>0)f1=C1,J2.add(C);if(i.get(C)!==f1)$2(C,f1),i.set(C,f1);$1+=2+f1,W2.set(C,[O1,O1.count])}O1.visible=!0,x.add(C),L1.setXYZ(O1.count,H[C]+U[C],V1(o),$1),L1.needsUpdate=!0,O1.setMatrixAt(O1.count++,I1(o)),O1.instanceMatrix.needsUpdate=!0}for(let j of v)if(!x.has(j)&&F.has(j)){if(i.has(j))$2(j,0),i.delete(j);r1(j,!0)}for(let j of S.values())j.userData.pre.count=j.count,j.userData.pre.visible=j.visible;if(K1=H2.filter((j)=>!x.has(j[1])).length,v=x,a=F1,M1++,Y(),J2.size&&!K2)K2=setTimeout(M2,Q2)}let J2=new Set,W2=new Map,Q2=60,K2=0;function M2(){K2=0;let t=z?.[1];for(let F1 of J2){let s=W2.get(F1);if(!v.has(F1)||!s||!t){J2.delete(F1);continue}let k1=h1(F1),n1=i.get(F1)??k1,a1=n1>=t?k1:Math.min(k1,Math.max(n1+1,Math.round(n1*1.04)));if(a1>=k1)a1=k1,J2.delete(F1);$2(F1,a1),i.set(F1,a1);let[P2,V]=s,_=P2.geometry.attributes.treeInfo;_.setZ(V,A.detail+2+a1),_.needsUpdate=!0}if(J2.size)K2=setTimeout(M2,Q2);else M1++;Y()}if(U8((t,F1)=>{A=F3[F1.treeDetail]||F3[2],a=0,z8.treeClumps.value=F1.treeDetail>0?1:0;let s=!F1.treeDetail;if(h){if(s===w)e++,m=null;else if(s!==m)h(s,!0)}if(z)Y2(...z)}),/(?:^|[#&?])debug\b/.test(location.hash+location.search))globalThis.__trees={uniforms:z8,stats:()=>({kept:Z.length,shown:v.size,wanted:c,hullIn:K1,rising:J2.size,fading:i.size,shadowSpan:z8.treeShadowSpan.value,c:[...i.values()].sort((t,F1)=>t-F1)})};return{group:B,update:Y2,get version(){return M1},loaded:j1.then(()=>{},()=>{}),coarse(t){if(t===g)return;g=t;for(let F1 of p)F1.geometry.setIndex(t?F1.userData.coarse:F1.userData.full)},cut(t){if(t!==w1&&(t||w1))y1(t)},season(t,F1){if(F1!==void 0)z8.treeDay.value=F1},renderShadow(t,F1,s){if(!T)return;let k1=s.layers.mask,n1=F1.background,a1=t.autoClear;z8.treeDepth.value=1,s.layers.set(3),F1.background=null,t.autoClear=!1,t.render(F1,s),z8.treeDepth.value=0,s.layers.mask=k1,F1.background=n1,t.autoClear=a1}}}var B6=()=>Y8.tier!=="low",k7="2",m3=new Map;function w7($,J){if(!m3.has($))m3.set($,p2($+"facade-layout.json"+V6(J),{tries:3}).catch((Y)=>{throw m3.delete($),Y}));return m3.get($)}var V6=($)=>($?$+"&":"?")+"atlas="+k7;async function E0($,J,Y,M){let G=["colour"+Y,"mask"+Y,...$.includes("tsinghua")?[]:["sky"]],[X,...W]=await Promise.all([w7($,J),...G.map((K)=>S8(()=>W8($+"facade-"+K+".webp"+V6(J),{priority:M}),{tries:3}))]);for(let K of W)K.anisotropy=4;return{textures:W,layout:X}}var N6="orbit-worker.js?v=overview11";async function P0($,J){let Y=globalThis.campusWorkers?.pop()||null;if(!Y&&typeof Worker==="function")Y=new Worker(N6),Y.onerror=(Z)=>{Z.preventDefault?.(),Y.failed=!0};let M=await J,G=M.geometryRevision?"?v="+encodeURIComponent(M.geometryRevision):"",X=$+"campus.bin.gz"+G,W=()=>p2(X,{read:"blob",options:{cache:"reload"},tries:3}),K=M3($+"campus-first.bin.gz"),B=p2(K||X,{read:"blob",fetcher:I8}).then((Z)=>({blob:Z}),(Z)=>({error:Z}));return{catalog:M,geometry:B,appearance:()=>E0($,G,"-preview").then((Z)=>({atlas:Z,full:!1}),()=>E0($,G,"").then((Z)=>({atlas:Z,full:!0}))).catch((Z)=>{return console.warn("Building appearance",$,Z),null}),revision:G,reload:W,full:K?()=>p2(X,{read:"blob",tries:3}):null,worker:Y}}function g7($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function L0($,J,Y,M,G,X,W,K,B=()=>""){let{catalog:D,revision:I}=J,Z=D.models,N=p5($,D,W,X,Y),H=new Uint8Array(Z.length),U=new R1.DataTexture(H,Z.length,1,R1.RedFormat,R1.UnsignedByteType);U.needsUpdate=!0;let q=new R1.TextureLoader,P=()=>Y8.tier==="low"?1:4,R=q.load("art/3d/materials-preview.webp",Y);R.anisotropy=P();let E=new R1.DataTexture(Uint8Array.from(Z.flatMap((L)=>[Y0[L.id]||0,Math.round(255*g7(B(L.id))),Math.round(255*(L.wallLum??0.5)),255])),Z.length,1,R1.RGBAFormat);E.needsUpdate=!0;let O=(L)=>Z.flatMap((b)=>b[L]?[...b[L].map((l)=>Math.min(255,Math.round(l*128))),255]:[0,0,0,0]),S=Z.flatMap((L)=>L.roofSw!==void 0?[L.roofSw,0,0,255]:[0,0,0,0]),T=new R1.DataTexture(Uint8Array.from([...O("tone"),...O("roofTone"),...S]),Z.length,3,R1.RGBAFormat);T.needsUpdate=!0;let z=!1,A=!1,p=Z.some((L)=>Y0[L.id]),w={...X,...R5,...l5(Z,W),finishes:{value:E},tones:{value:T},masonry:{value:R},masonryReady:{value:0},palette:{value:R},paletteNormal:{value:R},paletteDetail:{value:0},visibility:{value:U},count:{value:Z.length},clipLo:{value:Array.from({length:8},()=>new R1.Vector3)},clipHi:{value:Array.from({length:8},()=>new R1.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},m=new Float32Array(Z.length*8),e=new Set(e8.flatMap((L)=>L.replaces||[]));for(let[L,b]of Z.entries())m.set(b.bounds.slice(0,3),L*8),m[L*8+3]=e.has(b.id)?1:0,m.set(b.bounds.slice(3).map((l,J1)=>Math.max(0.01,l-b.bounds[J1])),L*8+4);let h=new R1.DataTexture(m,2,Z.length,R1.RGBAFormat,R1.FloatType);h.needsUpdate=!0,Object.assign(w,{boxTexture:{value:h},facadeCrisp:{value:B6()},faceColour:{value:R},faceMask:{value:R},faceSky:{value:R},faceColourPrev:{value:R},faceMaskPrev:{value:R},faceSwap:{value:1},faceSkyWeight:{value:new R1.Vector2(0,0)},faceReady:{value:0},faceRects:{value:R},faceGutter:{value:2},faceAtlas:{value:new R1.Vector2(1,1)}});let g=new Map;U8(()=>{w.facadeCrisp.value=B6(),g.clear(),R.anisotropy=P(),R.needsUpdate=!0,Y()});function d(L,b,l){if(Date.now()<(g.get(L)||0))return;g.set(L,1/0),W8(b,{priority:"low",flipY:!0}).then((J1)=>{if(Y1){J1.dispose();return}J1.anisotropy=P(),l(J1),Y()},()=>g.set(L,Date.now()+30000))}let v=!1,a=0;function M1(L){if(L.value>0)return;let b=performance.now();L.value=0.001;let l=(J1)=>{if(Y1)return;let g1=Math.min(1,Math.max(0,(J1-b)/450));if(L.value=Math.max(0.001,1-(1-g1)*(1-g1)*(1-g1)),Y(),g1<1)requestAnimationFrame(l)};requestAnimationFrame(l)}function c({textures:[L,b,l],layout:J1}){if(w.faceReady.value){if(w.faceColourPrev.value!==R)w.faceColourPrev.value.dispose(),w.faceMaskPrev.value.dispose();if(w.faceColourPrev.value=w.faceColour.value,w.faceMaskPrev.value=w.faceMask.value,w.faceSky.value!==R)w.faceSky.value.dispose();let g1=performance.now(),d1=[w.faceColour.value,w.faceMask.value];w.faceSwap.value=0;let u1=(F2)=>{if(Y1)return;let X2=Math.min(1,Math.max(0,(F2-g1)/450));if(w.faceSwap.value=1-(1-X2)*(1-X2)*(1-X2),Y(),X2<1)return requestAnimationFrame(u1);if(w.faceColourPrev.value===d1[0]){for(let E2 of d1)E2.dispose();w.faceColourPrev.value=w.faceMaskPrev.value=R}};requestAnimationFrame(u1)}if(w.faceRects.value===R){let g1=new Map(J1.ids.map((F2,X2)=>[F2,X2])),d1=new Float32Array(Z.length*20);for(let[F2,X2]of Z.entries()){let E2=g1.get(X2.id);if(E2!==void 0)d1.set(J1.rects.slice(E2*20,E2*20+20),F2*20)}let u1=new R1.DataTexture(d1,5,Z.length,R1.RGBAFormat,R1.FloatType);u1.needsUpdate=!0,w.faceRects.value=u1,w.faceAtlas.value.set(...J1.size),w.faceGutter.value=J1.gutter}w.faceColour.value=L,w.faceMask.value=b,w.faceSky.value=l||R,M1(w.faceReady)}function K1(L,b=!1){let l=L?W.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(b)l.SOLID=1;return new R1.ShaderMaterial({side:R1.DoubleSide,uniforms:w,defines:l,vertexShader:`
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
        ${o5}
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
        ${J8}
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;varying float roofSw,landmarked;
        uniform float facadeCrisp;
        #else
        varying vec4 vRoof;
        #endif
        ${q5}
        #ifdef FACADES
        ${n5}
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
            outColor+=paneShare*envDark*mix(occupied,occupancy,blur)*(1.+2.3*distant)*windowLight;
          }
          if(fadeCut || clipCut)discard;
          gl_FragColor=vec4(outColor,frameAlpha(world.y));
        }`})}let i=K1(!0),B1=K1(!1),f=K1(!0,!0),V1=K1(!1,!0);M0(B1),M0(V1);let I1=!1,z1=!1,j1=null;function r1(){if(z1||Y1)return;z1=!0;let L=new R1.BufferGeometry;L.setAttribute("position",new R1.Float32BufferAttribute(new Float32Array(9),3)),L.setAttribute("tint",new R1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),L.setAttribute("owner",new R1.Float32BufferAttribute(new Float32Array(3),1)),L.setAttribute("roofNormal",new R1.Int8BufferAttribute(new Int8Array(12),4,!0));let b=new R1.Group;b.add(new R1.Mesh(L,V1),new R1.Mesh(L,f));for(let l of b.children)l.frustumCulled=!1;s8(b,()=>{if(L.dispose(),Y1)return;I1=!0,A1(),Y()})}let w1=()=>new Set(F.map((L)=>L.owner));function A1(){if(!I1)return;let L=w1(),b=new Set;for(let d1 of p1.keys())b.add(d1);let l=(d1,u1)=>{let F2=!b.has(d1)&&H[d1]===255,X2=F2&&!L.has(d1)?V1:F2?h1(d1,u1):B1;if(!Array.isArray(X2)&&u1.geometry.groups.length)u1.geometry.clearGroups(),u1.geometry.userData.splitKey=null;if(u1.material!==X2){u1.material=X2;let E2=Array.isArray(X2)?B1:X2;for(let b2 of u1.children)if(b2.material===B1||b2.material===V1)b2.material=E2}};for(let[d1,u1]of K2)l(d1,u1);let J1=t1?.requested();if(J1!=null&&t1.showing(J1))for(let d1 of t1.meshes())l(J1,d1);let g1=(d1)=>b.has(d1)||L.has(d1);if(j1)for(let[d1,u1]of Q2.entries())y1(u1,j1[d1],g1);if(C)y1(C,null,g1,b.size+L.size)}let y=[f,i];function y1(L,b,l,J1){let g1=L.geometry,d1=f,u1=null,F2=b?b.some(l):J1>0;if(F2&&!$1.size)d1=i;else if(F2){d1=y,u1=[];let X2=(E2,b2)=>{let g2=$1.get(E2);if(!g2||!g2[1])return;let C2=u1.at(-1);if(C2&&C2[2]===b2&&C2[0]+C2[1]===g2[0])C2[1]+=g2[1];else u1.push([g2[0],g2[1],b2])};if(b)for(let E2 of b)X2(E2,l(E2)?1:0);else for(let E2 of $1.keys())X2(E2,l(E2)?1:0)}if(!u1&&!g1.groups.length){L.material=d1;return}if(g1.clearGroups(),u1)for(let[X2,E2,b2]of u1)g1.addGroup(X2,E2,b2);L.material=d1}function h1(L,b){let l=F.slice(0,8).filter((u1)=>u1.owner===L).map((u1)=>u1.box),J1=l.map((u1)=>u1.join(",")).join(";"),g1=b.geometry,d1=b.userData.split;if(d1?.key!==J1){let u1=g1.getAttribute("position").array,F2=g1.index?.array,X2=F2?F2.length:g1.getAttribute("position").count,b2=[],g2=-1,C2=0,f2=(h2)=>{if(g2>=0&&g2<2&&h2>C2)b2.push([C2,h2-C2,g2])};for(let h2=0;h2<X2/3;h2++){let A8=F2?F2[h2*3]*3:h2*9,G8=F2?F2[h2*3+1]*3:h2*9+3,c8=F2?F2[h2*3+2]*3:h2*9+6,K8=!0,d8=!1;for(let d2 of l){let l8=!1,X3=!0;for(let N8=0;N8<3;N8++){let o8=u1[A8+N8],y8=u1[G8+N8],r2=u1[c8+N8];if(o8<d2[N8]-0.01&&y8<d2[N8]-0.01&&r2<d2[N8]-0.01||o8>d2[N8+3]+0.01&&y8>d2[N8+3]+0.01&&r2>d2[N8+3]+0.01)l8=!0;if(!(Math.min(o8,y8,r2)>d2[N8]+0.01&&Math.max(o8,y8,r2)<d2[N8+3]-0.01))X3=!1}if(X3){d8=!0;break}if(!l8)K8=!1}let s1=d8?g2===1?1:2:K8?0:1;if(s1!==g2)f2(h2*3),g2=s1,C2=h2*3}f2(X2);let Q8=[];for(let h2 of b2){let A8=h2[2]===0&&h2[1]<3000?[h2[0],h2[1],1]:h2,G8=Q8.at(-1);if(G8&&G8[2]===A8[2]&&A8[0]-G8[0]-G8[1]<=(A8[2]===1?3000:0))G8[1]=A8[0]+A8[1]-G8[0];else Q8.push([...A8])}d1=b.userData.split={key:J1,groups:Q8,materials:d1?.materials||[V1,B1]}}if(g1.userData.splitKey!==J1||!g1.groups.length){g1.clearGroups();for(let[u1,F2,X2]of d1.groups)g1.addGroup(u1,F2,X2);g1.userData.splitKey=J1}return d1.materials}let v1=new R1.BufferGeometry;v1.setAttribute("position",new R1.Float32BufferAttribute(new Float32Array(9),3)),v1.setAttribute("tint",new R1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),v1.setAttribute("owner",new R1.Float32BufferAttribute(new Float32Array(3),1));let $2=new R1.Mesh(v1,i);$2.frustumCulled=!1,$.add($2);let Y2,J2=null,W2=0,Q2=[],K2=new Map,M2=new Map,t=new R1.Vector3,F1=new R1.Matrix4,s=new R1.Frustum,k1=new R1.Frustum,n1=new R1.Frustum,a1=new R1.Matrix4,P2=new R1.Vector3,V=new R1.Vector2,_=Z.map((L)=>new R1.Box3(new R1.Vector3(...L.bounds.slice(0,3)),new R1.Vector3(...L.bounds.slice(3)))),u=_.map((L)=>L.getSize(new R1.Vector3).length()),H1=new Map,Q1=3,r=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),_1=new Set,G1=[],E1=[],x1=new Set,Y1=!1,D1=!1,H2=new Float64Array(Z.length),I2=new Set,F=[],x=new Set;for(let L=0;L<Z.length;L++){let b=Z[L],l=Math.floor(b.origin[0]/180)+","+Math.floor(b.origin[2]/180);if(!M2.has(l))M2.set(l,[]);M2.get(l).push({index:L,origin:b.origin,count:b.count,offset:b.offset,retint:b.retint,bounds:b.bounds})}function j(L,b){let l=new R1.BufferGeometry;if(l.setAttribute("position",new R1.BufferAttribute(L.position,3)),l.setAttribute("tint",new R1.BufferAttribute(L.tint,4,!0)),l.setAttribute("owner",new R1.BufferAttribute(L.owner,1)),L.roof)l.setAttribute("roofNormal",new R1.BufferAttribute(L.roof,4,!0));if(L.index)l.setIndex(new R1.BufferAttribute(L.index,1));if(L.box&&L.box[0]<=L.box[3]){let g1=L.box;l.boundingBox=new R1.Box3(new R1.Vector3(g1[0],g1[1],g1[2]),new R1.Vector3(g1[3],g1[4],g1[5])),l.boundingSphere=l.boundingBox.getBoundingSphere(new R1.Sphere)}else s5(l,L.position);let J1=new R1.Mesh(l,b);if(J1.renderOrder=v8,b===i)J1.layers.enable(2),$.add(J1);else s8(J1,()=>{if(!J1.userData.gone)$.add(J1),Y()});return J1}let C=null,o=!1;function O1(L,b,l){let J1=new R1.BufferGeometry;J1.setAttribute("position",new R1.BufferAttribute(L.position,3)),J1.setAttribute("tint",new R1.BufferAttribute(L.tint,4,!0)),J1.setAttribute("owner",new R1.BufferAttribute(L.owner,1));let g1=L.position;for(let[u1,[F2,X2]]of b.entries()){let E2=new R1.BufferGeometry;for(let C2 of["position","tint","owner"])E2.setAttribute(C2,J1.getAttribute(C2));E2.setDrawRange(F2,X2);let b2=E2.boundingBox=new R1.Box3;if(l&&X2)b2.min.fromArray(l,u1*6),b2.max.fromArray(l,u1*6+3);else for(let C2=F2;C2<F2+X2;C2++)b2.expandByPoint(t.set(g1[C2*3],g1[C2*3+1],g1[C2*3+2]));E2.boundingSphere=b2.getBoundingSphere(new R1.Sphere);let g2=new R1.Mesh(E2,i);g2.renderOrder=v8,g2.layers.enable(2),$.add(g2),Q2.push(g2)}let d1=[...M2.values()];if(d1.length===b.length)j1=d1.map((u1)=>u1.map((F2)=>F2.index));if(l){J1.boundingBox=new R1.Box3;for(let u1 of Q2)J1.boundingBox.union(u1.geometry.boundingBox);J1.boundingSphere=J1.boundingBox.getBoundingSphere(new R1.Sphere)}else J1.computeBoundingBox(),J1.computeBoundingSphere();C=new R1.Mesh(J1,i),C.renderOrder=v8,C.visible=!1,$.add(C);for(let u1 of I2)C1(u1,!0);for(let u1 of new Set(F.map((F2)=>F2.owner)))b1(u1)}let L1=new Map,$1=new Map;function Z1(L=(b)=>Z[b].count){$1.clear();let b=0;for(let l of M2.values())for(let J1 of l){let g1=L(J1.index);$1.set(J1.index,[b,g1*3]),b+=g1*3}}Z1();function N1(L,b){let[l,J1]=$1.get(b);L.addUpdateRange(l*3,J1*3),L.needsUpdate=!0}function C1(L,b){if(!C)return;let l=C.geometry.getAttribute("position"),J1=l.array,[g1,d1]=$1.get(L);if(b&&!L1.has(L)){if(!d1)return;L1.set(L,J1.slice(g1*3,(g1+d1)*3));for(let u1=g1+1;u1<g1+d1;u1++)J1.copyWithin(u1*3,g1*3,g1*3+3);N1(l,L)}else if(!b&&L1.has(L))J1.set(L1.get(L),g1*3),L1.delete(L),N1(l,L)}let f1=new Map;function b1(L){if(!C)return;let b=C.geometry.getAttribute("position"),l=b.array,J1=f1.get(L);if(J1)J1.idx.forEach((X2,E2)=>l.set(J1.keep.subarray(E2*3,E2*3+3),X2*3)),f1.delete(L);let g1=F.filter((X2)=>X2.owner===L).map((X2)=>X2.box),d1=[],[u1,F2]=$1.get(L);if(g1.length)for(let X2=u1;X2<u1+F2;X2+=3){let E2=(l[X2*3]+l[X2*3+3]+l[X2*3+6])/3,b2=(l[X2*3+1]+l[X2*3+4]+l[X2*3+7])/3,g2=(l[X2*3+2]+l[X2*3+5]+l[X2*3+8])/3;if(g1.some((C2)=>E2>C2[0]&&E2<C2[3]&&b2>C2[1]&&b2<C2[4]&&g2>C2[2]&&g2<C2[5]))d1.push(X2,X2+1,X2+2)}if(d1.length){let X2=new Float32Array(d1.length*3);d1.forEach((E2,b2)=>X2.set(l.subarray(E2*3,E2*3+3),b2*3));for(let E2=0;E2<d1.length;E2+=3){let b2=d1[E2]*3;for(let g2 of[d1[E2+1],d1[E2+2]])l.set(l.subarray(b2,b2+3),g2*3)}f1.set(L,{idx:d1,keep:X2})}N1(b,L)}let c1=new Set,U1=0,B2=null,p1=new Map,Z2=[];function G2(L){U1=0,Z2.length=0,$.updateMatrixWorld();for(let[b,l]of p1){Z2.push(_[b].clone().applyMatrix4($.matrixWorld));let J1=Math.min(1,G3(l,L,l.duration||200)/(l.duration||200));if(H[b]=Math.round(l.from+(l.to-l.from)*J1),J1===1){if(p1.delete(b),!l.to&&K2.has(b))K2.get(b).visible=!1;l.done?.()}}if(U.needsUpdate=!0,A1(),Y.damage)Y.damage(Z2);else Y();if(p1.size)U1=requestAnimationFrame(G2)}function S2(L,b,l=0){if(I2.has(L))return;let J1=b?255:0;if(p1.get(L)?.to===J1||!p1.has(L)&&H[L]===J1)return;if(l&&!J1){if(p1.delete(L),H[L]=0,U.needsUpdate=!0,A1(),l>1)Y();return}if(p1.set(L,{from:H[L],to:J1,start:performance.now(),duration:200}),A1(),!U1)U1=requestAnimationFrame(G2)}function _2(){A1();for(let L of c1){let b=K2.get(L);if(b)b.visible=!t1.showing(L);let l=b||t1.showing(L)?255:0;S2(L,l!==0)}Y()}let t1=m5(Z,I,(L)=>j(L,B1),(L)=>{L.userData.gone=!0,$.remove(L),L.geometry.dispose()},_2);function m1(L){let b=K2.get(L);if(!b)return;b.userData.gone=!0,$.remove(b),b.geometry.dispose();for(let l of b.children)l.geometry.dispose();K2.delete(L),H[L]=0,U.needsUpdate=!0}function u2(){if(!K()||!D1||Y1)return;while(_1.size<Q1){let L=(J1)=>!K2.has(J1)&&!x1.has(J1)&&!_1.has(J1),b=G1.find(L)??E1.find(L);if(b===void 0)return;_1.add(b);let l=Z[b];Y2.postMessage({key:b,url:W+"models/"+l.file+".bin.gz"+I,roofs:!0,glazing:!0,groups:[[{index:b,origin:l.origin,offset:0,count:l.detail,retint:l.retint}]]})}}function T2(L){if(Y1||D1)return;if(++W2>=3){console.error(W+"campus.bin.gz",L),G();return}J.full=null,console.warn("Retrying overview",W,L),setTimeout(()=>{if(Y1)return;J.reload().then((b)=>{J2={...J2,compressed:b},Y2.postMessage(J2)},(b)=>{console.error(W+"campus.bin.gz",b),G()})},c3(W2))}function Z8(){if(J.worker?.failed)J.worker.terminate();Y2=J.worker&&!J.worker.failed?J.worker:new Worker(N6),J.worker=null,Y2.onmessage=w2,Y2.onerror=(L)=>{if(L.preventDefault?.(),Y2.terminate(),Y1)return;if(++V8>=3){console.error("Geometry worker",W,L.message),G();return}setTimeout(()=>{if(Y1)return;if(Z8(),_1.clear(),!D1&&J2)Y2.postMessage(J2);else u2();if(q2&&!s2)Q3.then(W1)},c3(V8))}}let V8=0;function w2({data:L}){if(Y1)return;if(L.error){if(L.key==="base"){T2(L.error);return}if(L.key==="full"){P1(L.error);return}let b=L.key,l=(H1.get(b)||0)+1;if(H1.set(b,l),x1.add(b),_1.delete(b),l<3)setTimeout(()=>{x1.delete(b),u2()},l*1200);u2();return}if(L.batch){if(L.key==="base")$.remove($2),v1.dispose();if(L.key==="full"){O2(L);return}if(L.key==="base"&&L.counts)Z1((b)=>L.counts[b]);if(L.key==="base"&&L.ranges)O1(L.batch,L.ranges,L.boxes);else if(L.key==="base"){let b=j(L.batch,i);Q2.push(b)}else if(G1.includes(L.key)||E1.includes(L.key)){let b=G1.includes(L.key),l=j(L.batch,B1);if(K2.set(L.key,l),l.visible=b&&!t1.showing(L.key),b)S2(L.key,!0);let J1=i5(Z[L.key],L.key,W);if(J1){let g1=new R1.Mesh(J1,B1);g1.renderOrder=v8,l.add(g1)}A1()}Y()}if(L.done){if(L.key==="full")return;if(L.key==="base"){if(!D1)D1=!0,M(),r1();if(J.full&&!q2)q2=!0,Q3.then(W1)}else _1.delete(L.key);u2()}}let q2=!1,s2=!1,R8=0;function W1(){if(Y1)return;J.full().then((L)=>{if(!Y1)Y2.postMessage({key:"full",compressed:L,groups:[...M2.values()],merged:!0})},P1)}function P1(L){if(Y1)return;if(++R8<3)setTimeout(W1,c3(R8));else console.warn("Full overview",W,L?.message||L)}function O2({batch:L,ranges:b,boxes:l}){if(Y1||!L||s2)return;s2=!0;for(let J1 of Q2)$.remove(J1),J1.geometry.dispose();if(Q2.length=0,C)$.remove(C),C.geometry.dispose(),C=null;L1.clear(),f1.clear(),Z1(),O1(L,b,l),C.visible=o;for(let J1 of Q2)J1.visible=!o;A1(),Y()}Z8(),J.geometry.then(({blob:L,error:b})=>{if(b){console.error("Overview geometry",W,b),G();return}J2={key:"base",compressed:L,groups:[...M2.values()],merged:!0},Y2.postMessage(J2)});let D2=_.reduce((L,b)=>L.union(b),new R1.Box3),A2=null;function j2(){return A2??=J.appearance().then((L)=>{if(!L||Y1)return;if(v){for(let b of L.atlas.textures)b.dispose();return}c(L.atlas),v=L.full,Y()}),A2}J.geometry=null;let z2=!1;function l2(){if(z2||!B2||Y1)return;z2=!0,queueMicrotask(()=>{if(z2=!1,!Y1)$8.update(...B2)})}let $8={inView(L){return L.updateMatrixWorld(),s.setFromProjectionMatrix(F1.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse)),s.intersectsBox(D2)},requestAppearance:j2,surfaces(){return C?{position:C.geometry.getAttribute("position").array,owner:C.geometry.getAttribute("owner").array,models:Z}:null},setWide(L){if(o=L,!C||C.visible===L)return;C.visible=L;for(let b of Q2)b.visible=!L},shadowPass(L){if(!C)return;if(o){if(L)C.layers.enable(2);else C.layers.disable(2);return}C.visible=L;for(let b of Q2)b.visible=!L;if(L)C.layers.enable(2);else C.layers.disable(2)},update(L,b,l,J1){if(B2=[L,b,l,J1],F1.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),s.setFromProjectionMatrix(F1),!A2&&s.intersectsBox(D2))k3.then(j2);let g1=l/Math.max(1,b.clientHeight);if(D1&&g1<1.5)N(s);if(t.copy(P2).project(L),P2.copy(L.position),Math.hypot(t.x,t.y)<2)V.set(-t.x,-t.y);else V.set(0,0);if(V.lengthSq()>0.000001)V.normalize();a1.makeScale(0.5555555555555556,0.5555555555555556,1),a1.elements[12]=-V.x*0.35,a1.elements[13]=-V.y*0.35,k1.setFromProjectionMatrix(a1.multiply(F1));let d1=[],u1=[];for(let s1=0;s1<Z.length;s1++){let d2=Z[s1];if(I2.has(s1)||x.has(s1)||!k1.intersectsBox(_[s1]))continue;let l8=u[s1]*b.clientHeight/l,X3=c1.has(s1),N8=d2.id===J1;if(l8<(X3?58:62)&&!N8)continue;t.fromArray(d2.origin).project(L);let o8=Math.hypot(t.x,t.y);if(!s.intersectsBox(_[s1])){u1.push([l8/(1+0.8*o8)*(1+0.6*Math.max(0,(t.x*V.x+t.y*V.y)/Math.max(o8,0.001))),s1]);continue}d1.push([N8?1/0:l8,s1,X3])}d1.sort((s1,d2)=>d2[0]-s1[0]),u1.sort((s1,d2)=>d2[0]-s1[0]);let{triangleBudget:F2,nearModels:X2,textureSize:E2}=c2(),b2=E2>=1024;G1=[];let g2=0;if(r)d1.length=u1.length=0;for(let[,s1]of d1){if(G1.length&&(g2+Z[s1].detail>F2||G1.length>=X2))continue;G1.push(s1),g2+=Z[s1].detail}E1=[];let C2=0;for(let[,s1]of u1){if(E1.length>=X2/2||C2+Z[s1].detail>F2*0.5)break;E1.push(s1),C2+=Z[s1].detail}let f2=new Set(G1);if(c1=f2,b2&&D1&&!v&&Date.now()>=a)a=1/0,U3.then(()=>E0(W,I,"","low")).then((s1)=>{if(Y1)return;c(s1),v=!0,Y()}).catch(()=>{a=Date.now()+30000});if(D1&&!A)A=!0,U3.then(()=>{if(Y1)return;let s1=T5();if(s1.albedo!=="materials-preview")d(s1.albedo,"art/3d/"+s1.albedo+".webp",(d2)=>{w.palette.value=d2});if(s1.normal)d(s1.normal,"art/3d/"+s1.normal+".webp",(d2)=>{w.paletteNormal.value=d2,M1(w.paletteDetail)})});if(D1&&p&&!w.masonryReady.value&&!z)z=!0,U3.then(()=>x3("campus-masonry")).then((s1)=>{if(Y1)return;w.masonry.value=s1,M1(w.masonryReady),Y()}).catch(()=>{}).finally(()=>{z=!1});let Q8=null,h2=1/0;if(g1<0.125)for(let s1 of G1){if(!Z[s1].parts)continue;t.fromArray(Z[s1].origin).project(L);let d2=Z[s1].id===J1?0:Math.hypot(t.x,t.y)*(t1.showing(s1)?0.8:1);if(d2<0.9&&d2<h2)h2=d2,Q8=s1}t1.update(Q8);let A8=performance.now(),G8=new Set(E1);for(let s1 of G1)H2[s1]=A8;let c8=[...K2.keys()].filter((s1)=>!f2.has(s1)&&!p1.has(s1)).sort((s1,d2)=>G8.has(d2)-G8.has(s1)||H2[d2]-H2[s1]),K8=0,d8=F2*(Y8.tier==="low"?0.6:1);for(let s1 of c8)if((K8+=Z[s1].detail)>d8)m1(s1);a1.makeScale(0.7407407407407407,0.7407407407407407,1),n1.setFromProjectionMatrix(a1.multiply(F1));for(let[s1,d2]of K2){let l8=f2.has(s1)||s.intersectsBox(_[s1])?0:n1.intersectsBox(_[s1])?2:1;S2(s1,f2.has(s1),l8),d2.visible=(f2.has(s1)||H[s1]>0)&&!t1.showing(s1)}u2()},inspect(L){let b=Z.findIndex((l)=>l.id===L);return{index:b,replaced:I2.has(b),mask:H[b],near:K2.has(b),nearVisible:K2.get(b)?.visible,parts:t1.showing(b),partMeshes:t1.meshes().length,desired:G1.includes(b),ahead:E1.includes(b),pending:[..._1]}},debugLevel(L){for(let[b,l]of K2)H[b]=L===null?c1.has(b)?255:0:L,l.visible=H[b]>0&&!t1.showing(b);p1.clear(),U.needsUpdate=!0,A1(),Y()},streaming(){let L=(b)=>[...b].map((l)=>Z[l].id);return{atlas:v?"full":w.faceReady.value>0?"preview":"none",desired:L(G1),ahead:L(E1),near:L(K2.keys()),pending:L(_1),failed:L(x1),triangles:G1.reduce((b,l)=>b+Z[l].detail,0),inView:Z.map((b,l)=>[b.id,k1.intersectsBox(_[l]),s.intersectsBox(_[l]),Math.round(u[l]*B2[1].clientHeight/B2[2]),b.detail,H[l],I2.has(l),b.file,b.bounds.map((J1)=>Math.round(J1))]).filter((b)=>b[2]).map((b)=>b.join("|"))}},level(L){let b=Z.findIndex((l)=>l.id===L);if(b<0||I2.has(b)||p1.has(b)||t1.showing(b)||t1.requested()===b)return null;return H[b]===255&&K2.get(b)?.visible?"near":H[b]===0?"far":null},yieldTo(L){let b=Z.findIndex((l)=>l.id===L);if(b<0||x.has(b))return;x.add(b),l2()},replace(L,b,l=0){let J1=Z.findIndex((d1)=>d1.id===L);if(J1<0)return!1;x.delete(J1);let g1=b&&l?$8.level(L):null;if(g1){if(I2.add(J1),G1=G1.filter((d1)=>d1!==J1),c1.delete(J1),g1==="far")m1(J1);if(g1==="near")C1(J1,!0),p1.set(J1,{from:255,to:0,start:performance.now(),duration:l,done:()=>{if(I2.has(J1))m1(J1),H[J1]=255,U.needsUpdate=!0,A1()}});else p1.set(J1,{from:0,to:255,start:performance.now(),duration:l,done:()=>{if(I2.has(J1))C1(J1,!0),A1()}});if(A1(),!U1)U1=requestAnimationFrame(G2);return Y(),l2(),!0}if(b){if(I2.add(J1),p1.delete(J1),G1=G1.filter((d1)=>d1!==J1),c1.delete(J1),m1(J1),H[J1]=255,t1.showing(J1)||t1.requested()===J1)t1.update(null);C1(J1,!0)}else I2.delete(J1),p1.delete(J1),H[J1]=0,C1(J1,!1);return U.needsUpdate=!0,A1(),Y(),l2(),!0},clip(L,b,l){let J1=Z.findIndex((g1)=>g1.id===L);if(J1<0)return!1;if(F=F.filter((g1)=>g1.owner!==J1||!b.includes(g1.box)),l)for(let g1 of b)F.push({owner:J1,box:g1});if(F.length>8)console.warn("Too many clip boxes",F.length);return F.slice(0,8).forEach((g1,d1)=>{w.clipLo.value[d1].fromArray(g1.box,0),w.clipHi.value[d1].fromArray(g1.box,3),w.clipOwner.value[d1]=g1.owner}),w.clipCount.value=Math.min(8,F.length),b1(J1),A1(),Y(),!0},pick(L){let b=L.intersectObjects([...K2.values()].filter((l)=>l.visible).concat(t1.meshes(),Q2),!1);for(let l of b){let J1=l.object.geometry.getAttribute("owner").getX(l.face.a);if((l.object===C||Q2.includes(l.object))&&H[J1])continue;return{id:Z[J1].id,distance:l.distance}}}};return $8}function M6($,J,Y,M,G){let X=Math.ceil(2*M/1.5),W=J-M,K=Y-M,B=new Float32Array(X*X).fill(-1e4),D=new Float32Array(X*X).fill(-1e4),I=new Float32Array(X*X).fill(1e4),Z=(H,U)=>[Math.floor((H-W)/1.5),Math.floor((U-K)/1.5)],N=(H,U,q,P,R,E)=>{let[O,S]=Z(H,U),[T,z]=Z(q,P);for(let A=Math.max(0,S);A<=Math.min(X-1,z);A++)for(let p=Math.max(0,O);p<=Math.min(X-1,T);p++){if(E&&!E(W+(p+0.5)*1.5,K+(A+0.5)*1.5))continue;let w=A*X+p;if(R>B[w])B[w]=R}};for(let{position:H,owner:U,models:q}of $.meshes){let P=new Uint8Array(q.length);q.forEach((R,E)=>{if(G.has(R.id))P[E]=1});for(let R=0;R+8<H.length;R+=9){let E=H[R],O=H[R+2],S=H[R+3],T=H[R+5],z=H[R+6],A=H[R+8],p=Math.min(E,S,z),w=Math.max(E,S,z),m=Math.min(O,T,A),e=Math.max(O,T,A);if(w<W||p>W+X*1.5||e<K||m>K+X*1.5)continue;if(P[U[R/3]])continue;let h=(S-E)*(A-O)-(z-E)*(T-O);if(Math.abs(h)<0.0001)continue;let g=Math.max(H[R+1],H[R+4],H[R+7]);if(w-p<1.5&&e-m<1.5){N(p,m,w,e,g);continue}let d=Math.sign(h);N(p,m,w,e,g,(v,a)=>d*((S-E)*(a-O)-(v-E)*(T-O))>=-0.6&&d*((z-S)*(a-T)-(v-S)*(A-T))>=-0.6&&d*((E-z)*(a-A)-(v-z)*(O-A))>=-0.6)}}for(let{id:H,bounds:U}of $.boxes||[]){if(G.has(H))continue;let q=(U[3]-U[0])*0.08,P=(U[5]-U[2])*0.08;N(U[0]+q,U[2]+P,U[3]-q,U[5]-P,U[4])}for(let[H,U,q,P,R]of $.trees||[]){if(Math.abs(H-J)>M+R||Math.abs(U-Y)>M+R)continue;let[E,O]=Z(H-R,U-R),[S,T]=Z(H+R,U+R);for(let z=Math.max(0,O);z<=Math.min(X-1,T);z++)for(let A=Math.max(0,E);A<=Math.min(X-1,S);A++){let p=W+(A+0.5)*1.5-H,w=K+(z+0.5)*1.5-U;if(p*p+w*w>R*R)continue;let m=z*X+A;D[m]=Math.max(D[m],q),I[m]=Math.min(I[m],P)}}return{n:X,x0:W,z0:K,solid:B,crown:D,crownLow:I}}function E3($,J,Y,M,G=!0,X=null){let W=Math.PI/180,K=Math.cos(M*W),B=[Math.sin(Y*W)*K,Math.sin(M*W),Math.cos(Y*W)*K],[D,I,Z,N,H,U]=J,q=Math.max(1,H-I),P=[],R=(h,g,d,v,a,M1)=>{let c=h*B[0]+g*B[2];if(c<0.12)return;for(let K1=0;K1<5;K1++)for(let[i,B1]of[[0,2],[0.3,1.2],[0.65,0.7]]){let f=(K1+0.5)/5,V1=Math.min(1.5,q*0.3);P.push([d+(a-d)*f+h*0.6,I+V1+(q-V1)*i*0.9,v+(M1-v)*f+g*0.6,c*B1])}};R(0,1,D,U,N,U),R(0,-1,D,Z,N,Z),R(1,0,N,Z,N,U),R(-1,0,D,Z,D,U);for(let h=0;h<3;h++)for(let g=0;g<3;g++)P.push([D+(N-D)*(h+0.5)/3,H+0.3,Z+(U-Z)*(g+0.5)/3,0.35]);if(X)for(let h of[-3,0,3])for(let g of[1.2,3.5,Math.min(q,8)]){let d=X[0]+B[2]*h+B[0]*0.8,v=X[1]-B[0]*h+B[2]*0.8;P.push([d,I+g,v,3])}let{n:E,x0:O,z0:S,solid:T,crown:z,crownLow:A}=$,p=-1e4;for(let h=0;h<T.length;h++){if(T[h]>p)p=T[h];if(z[h]>p)p=z[h]}let w=1.0499999999999998/Math.max(0.2,Math.hypot(B[0],B[2])),m=0,e=0;for(let[h,g,d,v]of P){let a=0;for(let M1=w;;M1+=w){let c=h+B[0]*M1,K1=g+B[1]*M1,i=d+B[2]*M1;if(K1>p)break;let B1=Math.floor((c-O)/1.5),f=Math.floor((i-S)/1.5);if(B1<0||f<0||B1>=E||f>=E)break;let V1=f*E+B1;if(K1<T[V1]+2){a=1;break}if(G&&K1<z[V1]&&K1>A[V1]){if(a+=0.3,a>=1){a=1;break}}}m+=a*v,e+=v}return e?m/e:0}var d3=35,l3=20,C0=14,T0=24;function U6($,J,Y,M,{turn:G=!0,maxPitch:X=d3,turnLimit:W=45,trees:K=!0,entrance:B=null}={}){let D=G?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((N)=>Math.abs(N)<=W):[0],I=[M];for(let N=Math.ceil((M+1)/5)*5;N<=X;N+=5)I.push(N);let Z={azimuth:Y,pitch:M,hidden:E3($,J,Y,M,K,B),cost:0};if(Z.cost=Z.hidden,Z.hidden<0.08)return Z;for(let N of D)for(let H of I){if(!N&&H===M)continue;let U=E3($,J,Y+N,H,K,B),q=U+0.0045*Math.abs(N)+0.006*(H-M);if(q<Z.cost)Z={azimuth:Y+N,pitch:H,hidden:U,cost:q}}return Z}function G6($,J,Y,{entrance:M=null,aspect:G=1,free:X=1,shift:W=0,low:K=0.22,extent:B=0,least:D=22,wall:I=0,roof:Z=1,over:N=Z}={}){let H=J*Math.PI/180,U=Y*Math.PI/180,q=Math.sin(H),P=Math.cos(H),R=Math.cos(H),E=-Math.sin(H),O=($[0]+$[3])/2,S=($[2]+$[5])/2,T=($[3]-$[0])/2,z=($[5]-$[2])/2,A=O,p=S;if(M)[A,p]=M;else if(Math.max(T,z)>10.5){let z1=0.92*Math.min(Math.abs(q)>0.001?T/Math.abs(q):1e9,Math.abs(P)>0.001?z/Math.abs(P):1e9);A=O+q*z1,p=S+P*z1}let w=0,m=0,e=0;for(let z1 of[$[0],$[3]])for(let j1 of[$[2],$[5]])for(let r1 of[$[1],$[4]]){let w1=z1-A,A1=j1-p,y=w1*R+A1*E;w=Math.min(w,y),m=Math.max(m,y),e=Math.max(e,-(w1*q+A1*P)*Math.sin(U)+(r1-$[1])*Math.cos(U))}let g=1.08*Math.min(m-w,M?90:1e9)/Math.max(G,0.8),d=e/((0.47+K)*X),v=B||Math.max(D,g,Math.min(d,1.5*Math.max(g,40)*Math.max(1,0.75/X))),a=(I||$[4]-$[1])*Math.cos(U),M1=Math.max(0,e-a),c=W-K*X,K1=(z1)=>Math.max(0,(0.5-c)*z1-a)/z1,B1=[((z1)=>Math.min(M1/z1,K1(z1)))(v),K1(v)];if(B1[0]>N){if(v=Math.max(D,Math.min(v,a/Math.max(0.05,0.5-c-Z))),K1(v)>Z)c=Math.min(W+0.08,0.5-Z-a/v)}let f=v*G,V1=Math.max(-f/6,Math.min(f/6,(w+m)/2)),I1=-c*v/Math.max(0.2,Math.sin(U));return{target:[A-q*I1+R*V1,$[1],p-P*I1+E*V1],extent:v,entrance:[A,p],width:m-w,roof:[...B1,K1(v)]}}import*as n2 from"three";function D6([$,J,Y,M,G,X],W){let K=-M,B=Y,D=W($,J),I=G/2,Z=Math.max(2,Math.round(G/3.6)),N=[];for(let H=0;H<=Z;H++){let U=-I+0.15+(G-0.3)*H/Z;for(let q of[-1,1]){let P=q*(X/2-0.25),R=$+Y*U+K*P,E=J+M*U+B*P;N.push([R,Math.min(D,W(R,E)-0.03),E,U,P])}}return N}var I6={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},P3=48,Z3=0.9,o3=1.12,v7=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],_6=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],x7=[0.25,0.2,0.06,0.24,0.28,0.1],R0={...S1,bikeExtras:{value:1},bikeScale:{value:0.05}},f7=`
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
}`,b7=`
${J8}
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
}`;function y7(){let $=[],J=[],Y=[],M=[];function G(H,U,q,P,R,E,O){let S=[H,U,q,P];for(let T of[0,1,2,0,2,3])$.push(...S[T]),J.push(...R),M.push(E),Y.push(...O?O[T]:[0,0])}G([-Z3,0,0],[Z3,0,0],[Z3,o3,0],[-Z3,o3,0],[0,0,1],0,[[-Z3,0],[Z3,0],[Z3,o3],[-Z3,o3]]);let X=0.31,W=1.01;G([X-0.02,W,-0.28],[X+0.02,W,-0.28],[X+0.02,W,0.28],[X-0.02,W,0.28],[0,1,0],1),G([X+0.02,W-0.025,-0.28],[X+0.02,W-0.025,0.28],[X+0.02,W+0.005,0.28],[X+0.02,W+0.005,-0.28],[1,0,0],1),G([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let K=0.47,B=0.79,D=0.8,I=0.99,Z=0.17;G([K,D,-Z],[B,D,-Z],[B,I,-Z],[K,I,-Z],[0,0,-1],3),G([B,D,Z],[K,D,Z],[K,I,Z],[B,I,Z],[0,0,1],3),G([B,D,-Z],[B,D,Z],[B,I,Z],[B,I,-Z],[1,0,0],3),G([K,D,Z],[K,D,-Z],[K,I,-Z],[K,I,Z],[-1,0,0],3),G([K,D,-Z],[K,D,Z],[B,D,Z],[B,D,-Z],[0,1,0],3);let N=new n2.InstancedBufferGeometry;return N.setAttribute("position",new n2.Float32BufferAttribute($,3)),N.setAttribute("normal",new n2.Float32BufferAttribute(J,3)),N.setAttribute("uv",new n2.Float32BufferAttribute(Y,2)),N.setAttribute("part",new n2.Float32BufferAttribute(M,1)),N}function u7($,J){let Y=[],M=[],G=[],X=[0.3,0.72,0.74],W=[0.17,0.55,0.47];for(let[B,D,I,Z,N,H]of $){let U=-Z,q=I,P=J(B,D),O=(h,g,d)=>[B+I*h+U*g,P+d,D+Z*h+q*g],S=(h)=>2.3+0.55*Math.cos(Math.PI*h/H),T=(h,g,d,v)=>{let a=[g[0]-h[0],g[1]-h[1],g[2]-h[2]],M1=[d[0]-h[0],d[1]-h[1],d[2]-h[2]],c=[a[1]*M1[2]-a[2]*M1[1],a[2]*M1[0]-a[0]*M1[2],a[0]*M1[1]-a[1]*M1[0]],K1=Math.hypot(...c)||1;if(c[1]<0)c.forEach((i,B1)=>c[B1]=-c[B1]);for(let i of[h,g,d])Y.push(...i),M.push(...v),G.push(c[0]/K1,c[1]/K1,c[2]/K1)},z=(h,g,d,v,a)=>{T(h,g,d,a),T(h,d,v,a)},A=N/2,p=6,w=[...Array(7)].map((h,g)=>-H/2+H*g/6);for(let h=0;h<6;h++){let[g,d]=[w[h],w[h+1]];z(O(-A,g,S(g)),O(A,g,S(g)),O(A,d,S(d)),O(-A,d,S(d)),X)}let m=Math.max(2,Math.round(N/3.6)),e=D6([B,D,I,Z,N,H],J);for(let h=0;h<=m;h++){let g=-A+0.15+(N-0.3)*h/m;for(let d of[0,1]){let[,v,,,a]=e[2*h+d],M1=v-P;z(O(g-0.045,a,M1),O(g+0.045,a,M1),O(g+0.045,a,S(a)),O(g-0.045,a,S(a)),W),z(O(g,a-0.045,M1),O(g,a+0.045,M1),O(g,a+0.045,S(a)),O(g,a-0.045,S(a)),W)}for(let d=0;d<6;d++){let[v,a]=[w[d],w[d+1]];z(O(g-0.04,v,S(v)-0.12),O(g+0.04,v,S(v)-0.12),O(g+0.04,a,S(a)-0.12),O(g-0.04,a,S(a)-0.12),W)}}for(let h of[-1,1]){let g=h*(H/2-0.25);z(O(-A,g,S(g)-0.2),O(A,g,S(g)-0.2),O(A,g,S(g)-0.02),O(-A,g,S(g)-0.02),W)}}let K=new n2.BufferGeometry;return K.setAttribute("position",new n2.Float32BufferAttribute(Y,3)),K.setAttribute("color",new n2.Float32BufferAttribute(M,3)),K.setAttribute("normal",new n2.Float32BufferAttribute(G,3)),K.computeBoundingSphere(),K}var h7=()=>new n2.ShaderMaterial({uniforms:S1,vertexColors:!0,side:n2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${J8}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function n3($){let J=Math.sin($*12.9898)*43758.5453;return J-Math.floor(J)}function O6($,J,Y,M){let G=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",X=new n2.Group;X.name="street-life",$.add(X);let W=null,K=!1,B=null,D=null,I=null,Z=null,N=!1,H=null,U="",q=()=>G?null:I6[Y8.tier];function P(){if(K||W||!q())return;K=!0,fetch("art/environment/street-life.json").then((T)=>{if(!T.ok)throw Error("street-life");return T.json()}).then((T)=>{if(W=T,R(),H)S(...H)}).catch((T)=>{K=!1,console.warn("Street life",T)})}function R(){let T=[],z=[],A=[],p=[],w=[];for(let[d,v,a,M1,c,K1,i,B1,f]of W.rows){let V1=x7[K1]??0.25;for(let I1=0;I1<c;I1++){let z1=n3(B1*31.7+I1*7.13+d*0.01);if(z1>i)continue;let j1=n3(z1*91.3+I1),r1=n3(j1*57.1+B1),w1=d+a*I1*W.pitch+(r1-0.5)*0.08,A1=v+M1*I1*W.pitch,y=f+(j1-0.5)*0.32+(r1<0.08?Math.PI:0),y1=(j1-0.5)*0.24,h1=w1+Math.cos(f)*y1,v1=A1+Math.sin(f)*y1;T.push(h1),z.push(v1),A.push(Y(h1,v1)),p.push(y);let $2=n3(B1*3.1+Math.floor(I1/6)*17.7),Y2=$2<V1,J2=Y2?v7[Math.floor($2/V1*3)%3]:_6[Math.floor(j1*_6.length*0.999)];w.push(Math.round(J2[0]*255),Math.round(J2[1]*255),Math.round(J2[2]*255),Y2||j1>0.62?255:0)}}B={px:Float32Array.from(T),pz:Float32Array.from(z),py:Float32Array.from(A),yaw:Float32Array.from(p),colour:Uint8Array.from(w),count:T.length},D=new Map;for(let d=0;d<B.count;d++){let v=Math.floor(B.px[d]/P3)+","+Math.floor(B.pz[d]/P3);if(!D.has(v))D.set(v,[]);D.get(v).push(d)}let m=y7(),e=I6.high.count,h=new n2.InstancedBufferAttribute(new Float32Array(e*4),4),g=new n2.InstancedBufferAttribute(new Uint8Array(e*4),4,!0);if(h.setUsage(n2.DynamicDrawUsage),g.setUsage(n2.DynamicDrawUsage),m.setAttribute("iPose",h),m.setAttribute("iColor",g),m.instanceCount=0,I=new n2.Mesh(m,new n2.ShaderMaterial({uniforms:R0,vertexShader:f7,fragmentShader:b7,side:n2.DoubleSide})),I.frustumCulled=!1,I.visible=!1,X.add(I),W.sheds.length)Z=new n2.Mesh(u7(W.sheds,Y),h7()),Z.layers.enable(2),X.add(Z);O()}function E(T){if(!W||N===T)return;N=T;for(let z of W.hide)for(let A of J)if(A.architecture?.replace(z,T))break}function O(){let T=q();if(Z)Z.visible=!!T;if(E(!!T),!T&&I)I.visible=!1;U="",M()}function S(T,z){H=[T.clone(),z];let A=q();if(!A){if(I?.visible)I.visible=!1,M();return}if(!W){P();return}let p=z/Math.max(320,innerHeight);if(R0.bikeScale.value=p,z>A.span||p>0.12){if(I.visible)I.visible=!1,M();return}R0.bikeExtras.value=A.extras&&z<260?1:0;let w=z*1.35+20,m=w*0.2,e=[Math.round(T.x/m),Math.round(T.z/m),Math.round(Math.log2(z)*4),A.count].join("/");if(e===U){if(!I.visible)I.visible=!0,M();return}U=e;let h=[],g=Math.floor((T.x-w)/P3),d=Math.floor((T.x+w)/P3),v=Math.floor((T.z-w)/P3),a=Math.floor((T.z+w)/P3);for(let B1=g;B1<=d;B1++)for(let f=v;f<=a;f++){let V1=D.get(B1+","+f);if(!V1)continue;for(let I1 of V1){let z1=Math.hypot(B.px[I1]-T.x,B.pz[I1]-T.z);if(z1<w)h.push(z1,I1)}}let M1=[];for(let B1=0;B1<h.length;B1+=2)M1.push(B1);if(M1.length>A.count)M1=M1.sort((B1,f)=>h[B1]-h[f]).slice(0,A.count);let c=I.geometry,K1=c.attributes.iPose,i=c.attributes.iColor;M1.forEach((B1,f)=>{let V1=h[B1+1];K1.array.set([B.px[V1],B.py[V1],B.pz[V1],B.yaw[V1]],f*4),i.array.set(B.colour.subarray(V1*4,V1*4+4),f*4)}),c.instanceCount=M1.length,K1.clearUpdateRanges(),i.clearUpdateRanges(),K1.addUpdateRange(0,M1.length*4),i.addUpdateRange(0,M1.length*4),K1.needsUpdate=i.needsUpdate=!0,I.visible=M1.length>0,M()}return U8(()=>{if(W)O();else P();if(H)S(...H)}),P(),{group:X,update:S,stats:()=>({loaded:!!W,bikes:B?.count||0,shown:I?.visible?I.geometry.instanceCount:0,sheds:W?.sheds.length||0})}}async function R$($,J,Y,M){let G=()=>$.isConnected,X=(Q)=>$.querySelector("#"+Q),W=X("orbit-status"),K=X("view"),B=X("view")?.querySelector(".sky-wash"),D=X("orbit-canvas"),I=X("place"),Z=U2.MathUtils.clamp,N=U2.MathUtils.degToRad,H=U2.MathUtils.radToDeg,U={clientWidth:0,clientHeight:0};function q(){U.clientWidth=K.clientWidth,U.clientHeight=K.clientHeight}q();let P=new URLSearchParams(location.search).get("pixel")==="1",R=window.CAMPUS,E=new Map([...window.PKU_BUILDINGS,...R.landscapes,...R.places].map((Q)=>[Q.id,Q])),O=new U2.Raycaster,S=new U2.Vector2,T;function z(Q){Y?.(!1,Q)}let A=(Q)=>S8(Q,{tries:2,onRetry:(k,n)=>console.warn("Retrying map data",n,k?.message||k)}),p=p2("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:I8}),w=[P0("art/3d/",p),A(()=>Q0()),p2("data/heritage-trees.json",{fetcher:I8}),p2("data/map-names.json",{fetcher:I8}),A(()=>Q0("art/tsinghua/")),P0("art/tsinghua/",T3("catalog")),T3("places"),p2("art/environment/scene.json?v=20261203s",{fetcher:I8}),p2("art/environment/water-tiles.json",{fetcher:I8}),A(()=>g5())],m=0,[e,h,g,d,v,a,M1,c,K1,i]=await Promise.all(w.map((Q)=>Q.then((k)=>{return M?.(30+Math.round(36*++m/w.length),"正在载入地形与道路"),k})));Promise.all([e.geometry,a.geometry]).then(Z5);let B1=e.catalog,f=a.catalog,V1=(Q,k)=>Q>=h.info.bounds[0]&&k>=h.info.bounds[1]&&Q<=h.info.bounds[2]&&k<=h.info.bounds[3],I1={...h,info:{...h.info,labels:[...h.info.labels,...v.info.labels]},height:(Q,k)=>V1(Q,k)?h.height(Q,k):v.height(Q,k),set:(Q,k)=>{h.set(Q,k),v.set(Q,k)}};for(let Q of M1)if(!E.has(Q.id))E.set(Q.id,{...Q,campus:"thu"});for(let Q of d){let k=E.get(Q.id);E.set(Q.id,{...k,...Q,name:Q.guide?Q.name:k?.name||Q.name,aliases:[...new Set([...Q.aliases||[],Q.name,k?.name].filter(Boolean))]})}T6(E),E.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let z1={...C6,...L6(B1)};B1.models=B1.models.filter((Q)=>!z1[Q.id]);for(let Q of Object.keys(z1))E.delete(Q);for(let[Q,k]of[[B1,h],[f,v]])for(let n of Q.models){let T1=b0(n,k);n.origin[1]+=T1,n.bounds[1]+=T1,n.bounds[4]+=T1}try{T=await S8(()=>new U2.WebGLRenderer({canvas:D,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(Q){throw Object.assign(Error("WebGL initialization failed",{cause:Q}),{code:"graphics"})}E6(T.getContext());let j1=P&&new URLSearchParams(location.search).get("bake")==="1";if(j1)for(let Q of I3)Object.assign(c2(Q),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(j1)i3("high","override");T.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let r1=new U2.WebGLRenderTarget(1,1);Y5((Q)=>{let k=T.getRenderTarget();T.setRenderTarget(r1);try{return T.compileAsync(Q,A1,w1)}finally{T.setRenderTarget(k)}});let w1=new U2.Scene;w1.background=new U2.Color(15197654);let A1=new U2.OrthographicCamera(-100,100,100,-100,0.1,1e4),y=new V0(A1,D);function y1(Q){y.mouseButtons.LEFT=Q?U2.MOUSE.ROTATE:U2.MOUSE.PAN,y.mouseButtons.RIGHT=U2.MOUSE.ROTATE,X("pan-mode").setAttribute("aria-pressed",String(!Q)),X("rotate-mode").setAttribute("aria-pressed",String(Q));let k=P?"拖动平移":Q?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",n=P?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";K.setAttribute("aria-label",(P?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?n:k+"。滚轮缩放。")),$.querySelector(".hint").textContent=k+"　/　滚轮缩放　/　点击建筑定位"}X("pan-mode").onclick=()=>y1(!1),X("rotate-mode").onclick=()=>y1(!0),y1(!1),y.minPolarAngle=N(25),y.maxPolarAngle=N(70),y.screenSpacePanning=!1,y.enableDamping=!1,y.rotateSpeed=0.65,y.zoomSpeed=1.05,y.zoomToCursor=!0;let h1=new Map([...B1.models,...f.models].map((Q)=>[Q.id,Q]));for(let Q of E.values()){let k=Q.members?.map((n)=>h1.get(n)).filter(Boolean);if(k?.length)Q.bounds=[0,1,2].map((n)=>Math.min(...k.map((T1)=>T1.bounds[n]))).concat([3,4,5].map((n)=>Math.max(...k.map((T1)=>T1.bounds[n]))))}for(let Q of B1.models)if(!E.has(Q.id))E.set(Q.id,{id:Q.id,name:"未命名建筑 "+Q.id.split("/").pop(),district:"未命名建筑"});let v1=new Intl.Collator("zh-CN",{numeric:!0}),$2=new Set(R.places.map((Q)=>Q.id)),Y2=new Map;for(let Q of[...E.values()].sort((k,n)=>v1.compare(k.name,n.name))){let k=$2.has(Q.id)?"校园地标":Q.district||"建筑";if(!Y2.has(k)){let n=document.createElement("optgroup");n.label=k,Y2.set(k,n)}Y2.get(k).append(new Option(Q.name,Q.id))}if(Y2.has("校园地标"))I.append(Y2.get("校园地标"));for(let[Q,k]of Y2)if(Q!=="校园地标")I.append(k);let J2=!1,W2=null,Q2=0,K2,M2,t="",F1=!1,s,k1,n1,a1,P2,V,_=X("place-card"),u=(Q,k)=>[39.992-k/111034.48,116.304+Q/85403.82];function H1(Q){let k=E.get(Q),n=h1.get(Q);if(n)return[n.origin[0],n.origin[2]];if(k?.bounds)return[(k.bounds[0]+k.bounds[3])/2,(k.bounds[2]+k.bounds[5])/2];if(k?.point)return k.point;let T1=I2.anchor(k);return[T1.x,T1.z]}function Q1(Q){let k=E.get(Q);if(!k){_.hidden=!0;return}let n=k.campus==="thu"||(k.district||"").startsWith("清华")?"清华大学":"北京大学",T1=$2.has(k.id)?"校园地标":k.district||"建筑";X("place-kicker").textContent=T1.includes("清华")||T1.includes("北大")||T1==="校园地标"?T1+" · "+n:n+" · "+T1,X("place-name").textContent=k.name;let q1=q6(k.name,k.aliases),l1=k.heightNote?"高度 "+k.heightNote:q1.length?"又称 "+q1.join(" · "):"",i1=X("place-note");i1.textContent=l1,i1.hidden=!l1;let[o2,a2]=u(...H1(Q));_.dataset.coords=o2.toFixed(5)+", "+a2.toFixed(5);let v2=X("place-copy");v2.lastChild.textContent="复制坐标",v2.title=_.dataset.coords,_.hidden=!1}function r(Q){if(Q===t&&_.hidden===!Q)return;if(t=Q,I.value=Q,Q1(Q),Q)G1(Q)}function _1(){try{let Q=JSON.parse(localStorage.getItem("campus-recent-places-v1")||"[]");return Array.isArray(Q)?Q.filter((k)=>typeof k==="string"):[]}catch{return[]}}function G1(Q){try{localStorage.setItem("campus-recent-places-v1",JSON.stringify([Q,..._1().filter((k)=>k!==Q)].slice(0,5)))}catch{}}X("place-close").onclick=()=>{r(""),B2(),N1(),clearTimeout(M2),M2=setTimeout(U1,100)},X("place-locate").onclick=()=>{if(t)q2(t)},X("place-sun").onclick=()=>{let Q=X("env-button");if(Q.getAttribute("aria-expanded")!=="true")Q.click()},X("place-copy").onclick=async()=>{let Q=X("place-copy"),k=Q.lastChild;try{await navigator.clipboard.writeText(_.dataset.coords),k.textContent="已复制"}catch{k.textContent=_.dataset.coords}clearTimeout(Q._reset),Q._reset=setTimeout(()=>{k.textContent="复制坐标"},1800)},new ResizeObserver(()=>{$.style.setProperty("--place-card-h",(_.hidden?0:_.offsetHeight)+"px")}).observe(_);let E1=new U2.Group;w1.add(E1);let x1=n0(T),Y1=F0(w1,[...h.info.trees,...v.info.trees,...c.extraTrees||[],...c.streetTrees||[],...c.avenueTrees||[]],N1,I1.height,c.forms,()=>D1.invalidate(),Y8.tier==="low"?new Set(c.streetTrees||[]):new Set,c.hedges||[]),D1=E5(w1,T,Y1,c,I1.height,N1,()=>{clearTimeout(M2),M2=setTimeout(U1,180)},X,G),H2={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(Q)=>a1?.top(Q)},I2=x5(E,h1,$2,I1,q2,X("pins"),D,[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")]),F=()=>200/A1.zoom,x=c0(T,K1,N1),j=P6({onLost(){if(delete D.dataset.ready,cancelAnimationFrame(Q2),Q2=0,x.stop(),Y8.source!=="override"){let Q=I3.indexOf(Y8.tier);if(Q>0)i3(I3[Q-1],"recovery")}z("context")},onRestored(){delete D.dataset.ready,x1.invalidate(),D1.invalidate(),N1()},onGiveUp:()=>z("graphics")});if(j1)window.__bake={look:(Q,k,n)=>Z2(new U2.Vector3(Q,0,k),45,30,n),ready:()=>F1&&Boolean(D.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:T,scene:w1,camera:A1,controls:y,env:D1,frames:x1,drawScene:(Q)=>C(Q),render:()=>C1(),motion:(Q)=>{f1=Q}};for(let Q of["input","change"])$.addEventListener(Q,()=>x1.invalidate(),!0);function C(Q){let k=F(),n=k>900,{farDetail:T1}=c2(),q1=n&&(T1===0||k>1500&&T1<2),l1=!q1?1:T1===0&&k>1500?4:2;h.merge(n,l1),v.merge(n,l1),Y1.coarse(q1),n1?.setWide(n),V?.setWide(n),s?.setWide(n),k1?.setWide(n),D1.focus(y.target,A1);let i1=k>=350;if(i1)s?.shadowPass(!0),k1?.shadowPass(!0);try{D1.renderShadow(x1.damageDraw)}finally{if(i1)s?.shadowPass(!1),k1?.shadowPass(!1)}T.render(w1,Q)}function o(){if(F1&&J2&&G()&&!Q2)Q2=requestAnimationFrame(C1)}let O1=0,L1=[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")],$1=new Uint8Array(4096);function Z1(){let Q=T.getContext();if(!Q||T.getRenderTarget())return;let k=D.getBoundingClientRect(),n=T.getPixelRatio();for(let T1 of L1){let q1=T1.getBoundingClientRect();if(!q1.width||q1.bottom<k.top||q1.top>k.bottom||q1.right<k.left||q1.left>k.right)continue;let l1=Math.min(32,Math.max(1,Math.round(q1.width*n))),i1=Math.min(32,Math.max(1,Math.round(q1.height*n))),o2=Math.round((q1.left-k.left+q1.width/2)*n-l1/2),a2=Math.round((k.bottom-q1.bottom+q1.height/2)*n-i1/2);try{Q.readPixels(Math.max(0,o2),Math.max(0,a2),l1,i1,Q.RGBA,Q.UNSIGNED_BYTE,$1)}catch{return}let v2=0,x2=0,R2=0;for(let F8=0;F8<l1*i1*4;F8+=16){let u8=($1[F8]*0.299+$1[F8+1]*0.587+$1[F8+2]*0.114)/255;v2+=u8,x2+=u8*u8,R2++}let H8=v2/R2,M8=Math.sqrt(Math.max(0,x2/R2-H8*H8)),X8=H8<0.64&&(H8>0.1||M8>0.06);if(window.__orbit)(window.__orbit.chrome??={})[T1.className.split(" ")[0]]={mean:+H8.toFixed(3),sd:+M8.toFixed(3),dense:X8};if(T1.dataset.backdrop==="dense"!==X8)if(X8)T1.dataset.backdrop="dense";else delete T1.dataset.backdrop}}function N1(){x1.invalidate(),o()}N1.damage=(Q)=>{x1.damage(Q),o()};function C1(){if(Q2=0,!G())return;if(!j.canDraw(T.getContext()))return;let Q=h.thematic,k=c2(),n=F1&&!j1&&Y8.tier!=="low"&&Q.envPhysical.value&&Q.water.value&&Q.envIce.value<0.5&&F()<850&&x.eligible(A1)?1-U2.MathUtils.smoothstep(F(),600,850):0,T1=x1.capture(A1,(v2)=>{I1.set("waterMask",!0),S1.envHeightMask.value=1;try{C(v2)}finally{I1.set("waterMask",!1),S1.envHeightMask.value=0}},1,k.msaa,n>0?x.reach(A1):0),q1=performance.now();if(x.present(A1,T1,n),H2.center=y.target,I2.render(A1,K,F(),t,H2),!f1&&q1-O1>280)O1=q1,Z1();if(!D.dataset.ready)D.dataset.ready="true",W.textContent="",Y?.(!0),X5();if(H2.coordinates){let{x:v2,z:x2}=y.target,[R2,H8,M8,X8]=v.info.bounds,F8=v2>=R2&&v2<=M8&&x2>=H8&&x2<=X8;X("ground-readout").textContent=(116.304+v2/85403.82).toFixed(5)+"° E　"+(39.992-x2/111034.48).toFixed(5)+"° N"+(F8?"　地形约 "+(I1.height(v2,x2)+I1.info.datum).toFixed(1)+" m":"")}let l1=H(y.getAzimuthalAngle()),i1=90-H(y.getPolarAngle()),o2=H(Math.atan2(Math.sin(N(l1)),Math.sin(N(i1))*Math.cos(N(l1))));X("north").style.transform="rotate("+o2+"deg)";{let v2=X("angle"),x2=Math.round(i1)+"°";if(v2.value!==x2)v2.value=x2,v2.setAttribute("aria-label","俯角 "+x2),v2.title="俯角 "+x2+"（视线与地面的夹角）"}let a2=P?"":(0.12+0.88*U2.MathUtils.smoothstep(F(),220,1500)).toFixed(2);if(B&&B.style.opacity!==a2)B.style.opacity=a2;D.dataset.azimuth=l1.toFixed(2),D.dataset.pitch=i1.toFixed(2),D.dataset.span=F().toFixed(2)}let f1=!1,b1;function c1(){if(!F1||!J2||!G()||K2)return;K2=setTimeout(()=>{if(K2=0,!G())return;A1.updateMatrixWorld();let Q=F()/Math.max(1,U.clientHeight),k=(U.clientWidth+U.clientHeight)*Q;for(let n of[h,v])n.detail(Q,y.target,k);n1?.detail(Q),s?.update(A1,U,F(),t),k1?.update(A1,U,F(),t),a1?.update(A1,U,F()),Y1.update(y.target,F(),{azimuth:y.getAzimuthalAngle(),pitch:Math.PI/2-y.getPolarAngle(),aspect:A1.right/A1.top}),P2?.update(y.target,F())},f1?150:85)}function U1(){if(!G())return;let Q=new URLSearchParams;if(D1.write(Q),t)Q.set("place",t);if(Y8.source==="override")Q.set("quality",Y8.tier);Q.set("at",[y.target.x,y.target.y,y.target.z].map((n)=>n.toFixed(1)).join(",")),Q.set("orbit",[H(y.getAzimuthalAngle()),90-H(y.getPolarAngle()),F()].map((n)=>n.toFixed(1)).join(",")),history.replaceState(null,"","#"+Q),J?.();let k=X("pixel-link");if(k.setAttribute("data-camera-link",""),k.href="index.html?pixel=1#"+Q,X("atlas-link").href="pixel.html#"+Q,P)$.querySelector("nav [data-resume=orbit]").href="index.html#"+Q}function B2(){if(W2)W2=null,Y1.cut(null)}function p1(){if(W2&&(t!==W2.id||F()>320||Math.hypot(y.target.x-W2.tx,y.target.z-W2.tz)>45))B2();o0(A1,y,v.info.bounds),o(),c1(),clearTimeout(M2),M2=setTimeout(U1,220)}y.addEventListener("change",p1);function Z2(Q,k,n,T1,q1=20){y.maxPolarAngle=N(90-q1);let l1=N(P?45:k),i1=N(P?30:Z(n,q1,65)),o2=3600;y.target.copy(Q),A1.position.set(Q.x+o2*Math.sin(l1)*Math.cos(i1),Q.y+o2*Math.sin(i1),Q.z+o2*Math.cos(l1)*Math.cos(i1)),A1.zoom=Z(200/T1,y.minZoom,y.maxZoom),A1.updateProjectionMatrix(),y.update(),p1()}let G2=new U2.Vector2;function S2(){if(!G())return;let{clientWidth:Q,clientHeight:k}=U,n=Q/k;A1.left=-100*n,A1.right=100*n,A1.top=100,A1.bottom=-100,y.minZoom=200/Math.max(5700,6000/n),y.maxZoom=50;let T1=c2(),q1=P?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,T1.maxDpr,Math.sqrt(T1.pixelBudget/(Q*k)));D.style.imageRendering=P?"pixelated":"auto";let l1=T.getSize(G2);if(T.getPixelRatio()!==q1||l1.x!==Q||l1.y!==k)T.setPixelRatio(q1),T.setSize(Q,k,!1);x1.invalidate(),A1.updateProjectionMatrix(),p1()}y.addEventListener("start",()=>{if(clearTimeout(b1),f1)return;f1=!0,$.classList.add("manipulating"),a1?.motion(!0),D1.motion(!0)}),y.addEventListener("end",()=>{clearTimeout(b1),b1=setTimeout(()=>{if(f1=!1,$.classList.remove("manipulating"),a1?.motion(!1),D1.motion(!1),!G())return;c1(),o()},360)});let _2=null,t1=null,m1=null,u2=()=>{return _2??=[...h.info.trees,...v.info.trees,...c.extraTrees||[],...c.streetTrees||[],...c.avenueTrees||[]].map(([,Q,k,n])=>{let T1=I1.height(Q,k);return[Q,k,T1+8.3*n,T1+2.6*n,3.4*n]}),t1??=e8.flatMap((Q)=>Q.replaces.map((k)=>h1.get(k)).filter(Boolean).map((k)=>({id:k.id,bounds:k.bounds}))),{boxes:t1,trees:_2}},T2=null,Z8=null;function V8(Q){if(T2)return T2[Q]||null;Z8??=p2("data/building-fronts.json").then((k)=>{if(T2=k,m1&&t===m1.id&&m1.view?.equals(A1.position)&&A1.zoom===m1.zoom)q2(m1.id)},()=>{T2={}});return}function w2(Q,k,n){if(!k||K.clientWidth>=K.clientHeight)return{};if(Q)return Q.roof?{roof:Q.roof,over:0,...Q.near?{least:Q.near}:{}}:{};return n<=T0+1?{roof:0.25,over:0.2}:{}}function q2(Q){if(Q==="thu/avenue"){z2("avenue");return}let k=E.get(Q),n=k?.bounds?k.members.map((C8)=>h1.get(C8)).filter(Boolean):null,T1=h1.get(Q)||(n?{bounds:k.bounds}:null);if(!k)return;r(Q),m1=null,B2();let q1=e8.find((C8)=>C8.place===Q&&C8.at),l1,i1;if(T1)i1=T1.bounds,l1=n?new U2.Vector3((i1[0]+i1[3])/2,i1[1],(i1[2]+i1[5])/2):new U2.Vector3(...T1.origin);else if(q1){let[C8,x8]=q1.at,n8=I1.height(C8,x8),q8=q1.radius;l1=new U2.Vector3(C8,n8+1,x8),i1=[C8-q8*0.7,n8,x8-q8*0.7,C8+q8*0.7,n8+Math.max(3,Math.min(10,q8*0.6)),x8+q8*0.7]}else l1=I2.anchor(k),i1=[l1.x-3,l1.y-0.5,l1.z-3,l1.x+3,l1.y+3,l1.z+3];let o2=Math.max(0.95,K.clientWidth/K.clientHeight),a2=Math.hypot(i1[3]-i1[0],i1[5]-i1[2]),v2=i1[4]-i1[1],x2=Math.max(22,1.24*a2/o2,1.2*(a2*0.48+v2*0.85));if(!T1&&!q1)x2=Q==="relation/21716245"?320:135;let R2=I0(Q)||(n?.length?I0(n[0].id):null);if(R2?.phone&&K.clientWidth<K.clientHeight)R2={...R2,...R2.phone};let H8=!R2&&T1&&!n?V8(Q):null,M8=R2?R2.azimuth:H8?H8[2]:T1||q1?0:H(y.getAzimuthalAngle()),X8=R2?R2.tilt:T1||q1?T0:Math.min(45,90-H(y.getPolarAngle())),F8=R2?.look||R2?.front||(H8?H8.slice(0,2):null);if(R2)x2=Math.max(x2,30);if(R2?.extent)x2=R2.extent;let u8=l1;if((T1||q1)&&!P){let C8=[s?.surfaces(),k1?.surfaces()].filter(Boolean);m1=C8.length<2||H8===void 0?{id:Q}:null;let x8=M6({meshes:C8,...u2()},(i1[0]+i1[3])/2,(i1[2]+i1[5])/2,Math.min(260,Math.max(90,x2*1.6)),new Set([Q,...(n||[]).map((i8)=>i8.id)])),n8=!!(R2||H8);if(!n8&&T1)M8=(i1[3]-i1[0]>=i1[5]-i1[2]?[0,180]:[-90,90]).map((h8)=>[h8,E3(x8,i1,h8,X8,!1)+(h8===0||h8===-90?0:0.04)]).sort((h8,N3)=>h8[1]-N3[1])[0][0];let q8=R2?.tilt<l3,a8=q8?{azimuth:M8,pitch:Math.max(C0,X8)}:U6(x8,i1,M8,Z(X8,l3,d3),{turn:!0,maxPitch:d3,turnLimit:R2?30:n8?45:90,trees:!n8,entrance:F8});if(Math.abs(a8.azimuth-M8)>20)F8=null;M8=a8.azimuth,X8=a8.pitch;let k8=O2(),D8=G6(i1,M8,X8,{entrance:F8,aspect:K.clientWidth/K.clientHeight,free:k8.free,shift:(k8.bottom-k8.top)/2/k8.height,extent:R2?.extent||0,least:R2?30:22,low:R2?.low,wall:R2?.wall,...w2(R2,T1&&!n,X8)});if(window.__orbit)window.__orbit.focus={id:Q,azimuth:M8,pitch:X8,...D8};x2=D8.extent,u8=new U2.Vector3(...D8.target);let V3=R2?.look?R2.front:D8.entrance;H2.focusPin=R2?.front?{id:Q,pt:new U2.Vector3(V3[0],i1[4]+1.3,V3[1])}:null;let L3=E3(x8,i1,M8,X8,!0,D8.entrance);if(q8||L3-E3(x8,i1,M8,X8,!1,D8.entrance)>0.05){let i8=N(M8);W2={id:Q,x:D8.entrance[0],z:D8.entrance[1],dx:Math.sin(i8),dz:Math.cos(i8),r:q8?Z(0.45*D8.extent*K.clientWidth/K.clientHeight,4,40):Z(0.3*D8.width,4,14),tx:D8.target[0],tz:D8.target[2],...q8?{back:6}:{},length:Z((q8?20:16)/Math.tan(N(X8)),25,q8?80:60)},Y1.cut(W2)}}if(Z2(u8,M8,X8,x2,Math.min(l3,X8)),m1)m1.view=A1.position.clone(),m1.zoom=A1.zoom}let s2=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],R8=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],W1=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],P1=()=>K.clientWidth<K.clientHeight||K.clientHeight<600;function O2(){let Q=K.getBoundingClientRect(),k=0,n=0;for(let T1 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let q1=T1.getBoundingClientRect();if(!q1.height||q1.bottom<Q.top||q1.top>Q.bottom)continue;if((q1.top+q1.bottom)/2-Q.top<Q.height/2){if(!T1.matches(".location")||P1()&&q1.width>0.35*Q.width)k=Math.max(k,q1.bottom-Q.top)}else n=Math.max(n,Q.bottom-q1.top)}if(!_.hidden){let T1=_.getBoundingClientRect(),q1=parseFloat(getComputedStyle(_).translate.split(" ")[1])||0;if(T1.height&&T1.width>0.5*Q.width)n=Math.max(n,Q.bottom-(T1.top-q1)+10)}return{height:Q.height,top:k,bottom:n,free:Z((Q.height-k-n)/Q.height,0.45,1)}}function D2(Q,{pitch:k,from:n,to:T1,prefer:q1,side:l1,cost:i1,depth:o2=1.06}){let a2=K.clientWidth/K.clientHeight,v2=N(k),x2=null,{height:R2,top:H8,bottom:M8,free:X8}=O2();for(let a8=n;a8<=T1;a8+=5){let k8=N(a8),D8=[Math.sin(k8)*Math.cos(v2),Math.sin(v2),Math.cos(k8)*Math.cos(v2)],V3=[Math.cos(k8),-Math.sin(k8)],L3=[D8[1]*-Math.sin(k8),D8[2]*Math.cos(k8)-D8[0]*-Math.sin(k8),-D8[1]*Math.cos(k8)],i8=1/0,h8=-1/0,N3=1/0,j3=-1/0;for(let[g0,v0]of Q){let x0=g0*V3[0]+v0*V3[1],f0=g0*L3[0]+v0*L3[2];i8=Math.min(i8,x0),h8=Math.max(h8,x0),N3=Math.min(N3,f0),j3=Math.max(j3,f0)}let k0=Math.max((j3-N3)*o2/X8,(h8-i8)*l1/a2),w0=k0*(1+i1*Math.abs(a8-q1));if(!x2||w0<x2.cost)x2={a:a8,cost:w0,extent:k0,cx:(i8+h8)/2,cy:(N3+j3)/2,xs:V3,up:L3}}let{xs:F8,up:u8,cx:C8}=x2,x8=x2.cy+(H8-M8)/2/R2*x2.extent,n8=F8[0]*u8[2]-F8[1]*u8[0],q8=new U2.Vector3((C8*u8[2]-F8[1]*x8)/n8,0,(F8[0]*x8-C8*u8[0])/n8);Z2(q8,x2.a,k,x2.extent)}function A2(){if(r(""),P1()){D2([...R8,...W1],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let Q=K.clientWidth/K.clientHeight;D2(s2,{pitch:59,from:-40,to:50,prefer:10,side:Q<1?1.1:1.04,cost:Q<1?0.001:0.003})}function j2(){let Q=new URLSearchParams(location.hash.slice(1)),k=z1[Q.get("place")]||Q.get("place"),n=F6(location.hash);if(n)i3(n,"override"),Y8.source="override";if(Q.get("detail")==="lean"||Q.get("detail")==="full")A6(Q.get("detail")==="lean");D1.restore(Q);let T1=Q.get("at")?.split(",").map(Number),q1=Q.get("orbit")?.split(",").map(Number);if(T1?.length===3&&q1?.length===3&&[...T1,...q1].every(Number.isFinite)&&q1[2]>0){r(E.has(k)?k:""),Z2(new U2.Vector3(Z(T1[0],v.info.bounds[0],v.info.bounds[2]),Z(T1[1],-10,100),Z(T1[2],v.info.bounds[1],v.info.bounds[3])),q1[0],q1[1],q1[2],Z(q1[1],C0,20));return}if(Q.get("view")==="avenue"){z2("avenue");return}if(Q.get("view")==="thu"){z2("thu");return}if(Q.get("view")==="pku"){z2("pku");return}if(Q.get("view")==="all"){A2();return}if(E.has(k)){q2(k);return}A2()}function z2(Q){if(r(""),Q==="all"){A2();return}if(Q==="avenue"){Z2(new U2.Vector3(575,0,-950),0,64,Math.max(3470,850*K.clientHeight/K.clientWidth));return}if(P1()){let k=K.clientWidth<K.clientHeight;if(Q==="thu")D2(W1,{pitch:55,from:-25,to:25,prefer:10,side:k?0.92:1.06,cost:0.002});else D2(R8,{pitch:k?60:55,from:-10,to:40,prefer:20,side:k?0.8:1.1,cost:0.002});return}if(Q==="thu")Z2(new U2.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*K.clientHeight/K.clientWidth));else Z2(new U2.Vector3(-130,0,0),38,53,Math.max(1680,2540*K.clientHeight/K.clientWidth))}X("campus-view").onchange=(Q)=>{z2(Q.target.value),Q.target.value=""},h.onChange(N1),v.onChange(N1),w1.add(h.mesh,v.mesh);let l2=0;function $8(){if(l2++,M?.(l2===2?96:85,l2===2?"正在绘制首帧":"正在组装校园建筑"),l2===2){if(D1.invalidate(),F1=!0,m1&&t===m1.id&&m1.view?.equals(A1.position)&&A1.zoom===m1.zoom)q2(m1.id)}c1(),N1()}if(s=L0(E1,e,N1,$8,z,h.thematic,"art/3d/",G,(Q)=>E.get(Q)?.name),k1=L0(E1,a,N1,$8,z,v.thematic,"art/tsinghua/",G,(Q)=>E.get(Q)?.name),a1=Y6(E1,[{campus:"pku",models:B1.models,architecture:s},{campus:"thu",models:f.models,architecture:k1}],I1.height,N1,()=>D1.recast()),P2=O6(w1,[{campus:"pku",architecture:s},{campus:"thu",architecture:k1}],I1.height,N1),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:s,thuArchitecture:k1,landmarks:a1,streetLife:P2,scene:w1,camera:A1,terrain:I1.height,catalogs:[B1,f]};n1=v5(w1,h,N1,I1.height,i,v.thematic);let L=H5();V=W5(w1,v,L,N1),N5(n1.roads,I1.height,v.info.bounds,v,V5(),N1);let b=U5(w1,I1.height,M5(),N1),l=D5(w1,I1.height,G5(),N1);if(window.__iso)Object.assign(window.__iso,{cityBlocks:b,cityTrees:l});Promise.allSettled([i.heavy,L,Y1.loaded]).then(J5);let J1,g1=new Promise((Q)=>{J1=Q});Promise.all([k3,g1]).then(()=>{let Q=[s,k1].filter((k)=>k.inView(A1)).map((k)=>k.requestAppearance());return Promise.allSettled(Q)}).then(e0),M?.(74,"正在组装校园建筑");{let Q=new U2.WebGLRenderTarget(1,1);T.setRenderTarget(Q),T.compileAsync(w1,A1).catch(()=>{}).finally(()=>Q.dispose()),T.setRenderTarget(null)}let d1=X("zone-legend"),u1=X("zone-list"),F2=[[h,n1.data.districts],[v,v.info.districts]].flatMap(([Q,k])=>k.map((n,T1)=>{let q1=[1,3,5].map((i1)=>parseInt(n.color.slice(i1,i1+2),16)/255);Q.thematic.zoneColors.value[T1].set(...q1);let l1=document.createElement("button");return l1.type="button",l1.textContent=n.name,l1.style.setProperty("--zone",n.color),u1.append(l1),l1.setAttribute("aria-pressed","false"),l1.onclick=()=>{u1.querySelectorAll("button").forEach((R2)=>R2.setAttribute("aria-pressed",String(R2===l1))),h.set("activeZone",-1),v.set("activeZone",-1),Q.set("activeZone",T1+1),r("");let[i1,o2,a2,v2]=n.bounds,x2=new U2.Vector3((i1+a2)/2,I1.height(...n.center),(o2+v2)/2);Z2(x2,0,64,Math.max((a2-i1)*K.clientHeight/K.clientWidth,v2-o2)*1.28+35)},{name:n.name,pt:new U2.Vector3(n.center[0],I1.height(...n.center)+2,n.center[1])}}));function X2(){I1.set("activeZone",0),u1.querySelectorAll("button").forEach((Q)=>Q.setAttribute("aria-pressed","false")),A2()}X("drive-arrows").onchange=(Q)=>{n1.guide.visible=Q.target.checked,V.guide.visible=Q.target.checked,N1()},X("zone-all").onclick=X2,X("districts").onchange=(Q)=>{let k=Q.target.checked;if(d1.hidden=!k,I1.set("districtView",k),H2.zones=k?F2:null,k)X2();c8(),N1()};let E2=new U2.BufferGeometry,b2=[];for(let[Q,k]of g.points)b2.push(Q,I1.height(Q,k)+0.15,k);E2.setAttribute("position",new U2.Float32BufferAttribute(b2,3));let g2=new U2.Points(E2,new U2.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));g2.visible=!1,g2.renderOrder=3,w1.add(g2),new ResizeObserver(()=>{q(),S2()}).observe(K),U8(()=>{S2(),c1(),N1()});function C2(Q,k=0){Z2(y.target.clone(),H(y.getAzimuthalAngle())+Q,90-H(y.getPolarAngle())+k,F(),90-H(y.maxPolarAngle))}function f2(Q){A1.zoom=Z(A1.zoom*Q,y.minZoom,y.maxZoom),A1.updateProjectionMatrix(),y.update(),p1()}I.onchange=()=>{let Q=I.value;if(X("find-place").value)X("find-place").value="",B3();Q?q2(Q):A2()},X("fit").onclick=A2,X("north").onclick=()=>C2(-H(y.getAzimuthalAngle())),X("plus").onclick=()=>f2(1.35),X("minus").onclick=()=>f2(0.7407407407407407),X("turn-left").onclick=()=>C2(-45),X("turn-right").onclick=()=>C2(45);let Q8=X("map-layers"),h2=X("layers-button"),A8;function G8(Q){if(v3(Q8,h2,Q),!Q)return;let k=E.get(t),n=X("place-evidence");if(n.replaceChildren(),!k?.source)return;A8??=fetch("data/appearance-references.json").then((T1)=>{if(!T1.ok)throw Error(T1.status);return T1.json()}).catch(()=>{return A8=null,{}}),A8.then((T1)=>{let q1=T1[k.id];if(!q1||t!==k.id||Q8.hidden||!n.isConnected)return;let l1=document.createElement("p");if(l1.textContent=q1.note+" ",q1.url){let i1=document.createElement("a");i1.href=q1.url,i1.target="_blank",i1.rel="noreferrer",i1.textContent="复核资料",l1.append(i1)}n.querySelector("[data-appearance]")?.remove(),l1.dataset.appearance="",n.append(l1)}),n.append(document.createTextNode(k.name+(k.heightNote?" · "+k.heightNote:"")+"。"+(k.formNote||"")+" "));for(let[T1,q1]of[[k.source,"位置来源"],[k.guide,k.heightNote?"标高依据":"校方导览"],[k.formSource,"立面资料"]]){if(!T1||!/^https?:/.test(T1))continue;let l1=document.createElement("a");l1.href=T1,l1.target="_blank",l1.rel="noreferrer",l1.textContent=q1,n.append(l1," ")}}h2.onclick=()=>G8(h2.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(Q)=>{if(!Q8.hidden&&!Q8.contains(Q.target)&&!h2.contains(Q.target)&&!(g3()&&Q.target.closest("#orbit-canvas,#pins"))&&!Q.target.closest(".zoom,.orientation"))G8(!1)}),h2.addEventListener("keydown",(Q)=>{if(Q.key==="Escape")G8(!1)}),Q8.addEventListener("keydown",(Q)=>{if(Q.key==="Escape")G8(!1),h2.focus()});function c8(){let Q=Number(X("basemap").value),k=Q===0,n=k&&!H2.contours;X("terrain-note").hidden=!H2.contours,H2.flat=!n,D1.physical(n&&!X("districts").checked&&!Q8.querySelector("[data-layer=canopyHeights]").checked&&!Q8.querySelector("[data-layer=compareWater]").checked),I1.set("baseline",Q),E1.visible=n;let T1=Q8.querySelector("[data-layer=roads]").checked;if(n1.roads.visible=k&&T1,V.roads.visible=n&&T1,n1.sports.visible=k,V.sports.visible=n,Y1.group.visible=n&&X("trees").checked,X("trees").disabled=!n,X("outline-control").hidden=k,X("baseline-credit").hidden=k,X("raster-credit").hidden=k,X("raster-credit").textContent=Q===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",Q===3)X("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(Q===1)X("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(Q===2)X("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";N1()}X("source-photo").addEventListener("click",()=>{let{x:Q,z:k}=y.target,n=Math.max(55,Math.min(650,F()*0.54)),T1=[116.304+(Q-n)/85403.82,39.992-(k+n)/111034.48,116.304+(Q+n)/85403.82,39.992-(k-n)/111034.48],q1=new URLSearchParams({bbox:T1.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});X("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+q1}),X("imagery-link").addEventListener("click",()=>{let{x:Q,z:k}=y.target,n=new URL("https://www.arcgis.com/apps/mapviewer/index.html");n.search=new URLSearchParams({basemap:"satellite",center:[116.304+Q/85403.82,39.992-k/111034.48].map((T1)=>T1.toFixed(6)).join(","),level:"18"}),X("imagery-link").href=n.href}),X("basemap").onchange=c8,X("outlines").onchange=(Q)=>{I1.set("outlines",Q.target.checked),N1()},X("trees").onchange=c8,X("name-density").onchange=(Q)=>{H2.density=Q.target.value,N1()},X("history-trees").onchange=(Q)=>{g2.visible=Q.target.checked,X("history-legend").hidden=!g2.visible,N1()},X("coordinates").onchange=(Q)=>{H2.coordinates=Q.target.checked,X("ground-readout").hidden=!Q.target.checked,X("map-centre").hidden=!Q.target.checked,N1()},X("laser-points").onchange=(Q)=>{H2.laser=Q.target.checked,N1()};for(let Q of Q8.querySelectorAll("[data-layer]"))Q.onchange=()=>{let k=Q.dataset.layer;if(I1.set(k,Q.checked),k==="roads")n1.roads.visible=Q.checked&&Number(X("basemap").value)===0,V.roads.visible=n1.roads.visible&&!H2.contours;if(k==="contours")H2.contours=Q.checked,X("height-legend").hidden=!Q.checked,c8();if(k==="canopyHeights"||k==="compareWater")c8();if(k==="canopyHeights")X("canopy-legend").hidden=!Q.checked;if(k==="compareWater")X("water-legend").hidden=!Q.checked;N1()};X("contour-step").onchange=(Q)=>{H2.interval=Number(Q.target.value),I1.set("interval",H2.interval),Q8.querySelector("[data-layer=contours]").checked=!0,I1.set("contours",!0),H2.contours=!0,X("height-legend").hidden=!1,c8(),N1()};let K8=X("find-place"),d8=[...I.options].filter((Q)=>Q.value),s1=new Map(d8.map((Q)=>[Q.value,Q])),d2=(Q)=>!!e8.find((k)=>k.place===Q||k.replaces.includes(Q)||k.clip?.model===Q)||!!E.get(Q)?.members?.some((k)=>e8.some((n)=>n.replaces.includes(k))),l8=R6(d8.map((Q)=>E.get(Q.value)||{id:Q.value,name:Q.textContent}),{landmark:d2,featured:(Q)=>$2.has(Q.id)||!!Q.major,locate:(Q)=>{let k=h1.get(Q.id),n=k?k.origin:I2.anchor(Q);return k?[n[0],n[2]]:[n.x,n.z]}}),X3=(Q,k,n)=>{let T1=!1;for(let q1=0,l1=Q.length-1;q1<Q.length;l1=q1++){let[i1,o2]=Q[q1],[a2,v2]=Q[l1];if(o2>n!==v2>n&&k<(a2-i1)*(n-o2)/(v2-o2)+i1)T1=!T1}return T1},N8=()=>{let{x:Q,z:k}=y.target;return{campus:X3(W1,Q,k)?"thu":"pku",at:[Q,k]}},o8={thu:"清华",pku:"北大"},y8=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),r2=X("place-matches"),s3=new Map(d8.map((Q)=>[Q,Q.parentElement])),S3=!1;function q0(Q){if(!Q)return;if(K8.value="",r2.hidden=!0,B3(),q2(Q.value),K8.blur(),r2.contains(document.activeElement))K.focus({preventScroll:!0})}function B3(){let Q=K8.value.trim().toLowerCase(),k=N8(),n=Q?l8(Q,k).map((q1)=>s1.get(q1.id)):d8,T1=Q?[]:_1().map((q1)=>s1.get(q1)).filter(Boolean);if(!r2.hidden)r2.hidden=!Q&&!T1.length;if((Q||T1.length)&&document.activeElement===K8){r2.replaceChildren();let q1=new Map;if(!Q)q1.set("最近",T1);for(let l1 of Q?n.slice(0,8):[]){let i1=E.get(l1.value)?.campus==="thu"?"thu":"pku",o2=s3.get(l1).label,a2=i1===k.campus||o2.includes(o8[i1])?o2:o2+" · "+o8[i1];if(!q1.has(a2))q1.set(a2,[]);q1.get(a2).push(l1)}for(let[l1,i1]of q1){let o2=document.createElement("div");o2.className="match-section",o2.setAttribute("role","presentation"),o2.textContent=l1,r2.append(o2);for(let a2 of i1){let v2=document.createElement("button");v2.type="button",v2.title=a2.textContent,v2.setAttribute("aria-label",a2.textContent+"，"+l1);let x2=document.createElement("i"),R2=document.createElement("span"),H8=document.createElement("b");x2.className="match-glyph",x2.setAttribute("aria-hidden","true"),x2.innerHTML=d0(a2.textContent,s3.get(a2).label),H8.textContent=a2.textContent,R2.append(H8),v2.append(x2,R2),v2.onclick=()=>q0(a2),r2.append(v2)}}if(Q&&!n.length){let l1=document.createElement("p");l1.textContent="没有匹配的地点",r2.append(l1)}if(!y8.matches){let l1=K8.closest(".location");r2.style.top=l1.offsetTop+l1.offsetHeight+8+"px",r2.style.left=l1.offsetLeft+"px",r2.style.width=Math.max(l1.offsetWidth,340)+"px"}r2.hidden=!1}if(!y8.matches||S3){if(Q||S3){for(let q1 of Y2.values())q1.replaceChildren();for(let q1 of y8.matches?d8:n)s3.get(q1).append(q1)}S3=!!Q&&!y8.matches,I.options[0].textContent=Q&&!n.length?"没有匹配的地点":"浏览校园",I.value=S3?"":t}return n[0]}function S0(){if(y8.matches&&document.activeElement===K8)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",S0),K8.onfocus=()=>{S0(),B3()},K8.oninput=B3,K8.onkeydown=(Q)=>{if(Q.isComposing)return;if(Q.key==="Enter")q0(B3()),Q.preventDefault();if(Q.key==="ArrowDown"&&!r2.hidden)Q.preventDefault(),r2.querySelector("button")?.focus();if(Q.key==="Escape")r2.hidden=!0,K8.blur()};let j0=(Q)=>{if(!r2.contains(Q.relatedTarget)&&Q.relatedTarget!==K8)r2.hidden=!0};K8.addEventListener("focusout",j0),r2.addEventListener("focusout",j0),r2.onkeydown=(Q)=>{if(Q.key==="Escape"){K8.focus(),r2.hidden=!0;return}if(Q.key==="ArrowDown"||Q.key==="ArrowUp"){Q.preventDefault();let k=[...r2.querySelectorAll("button")],n=k.indexOf(Q.target);(Q.key==="ArrowDown"?k[n+1]:k[n-1]||K8)?.focus()}},y8.addEventListener("change",()=>{r2.hidden=!0,B3()});let $3=null;D.addEventListener("pointerdown",(Q)=>{$3=Q.isPrimary&&Q.button===0&&!Q.shiftKey?[Q.clientX,Q.clientY]:null}),D.addEventListener("pointercancel",()=>$3=null),D.addEventListener("pointermove",(Q)=>{if($3&&Math.hypot($3[0]-Q.clientX,$3[1]-Q.clientY)>4)$3=null});function z0(Q,k){if(!F1||!E1.visible)return;let n=D.getBoundingClientRect();S.set((Q-n.left)/n.width*2-1,1-(k-n.top)/n.height*2),O.setFromCamera(S,A1);let T1=[s.pick(O),k1.pick(O),a1.pick(O)].filter(Boolean).sort((q1,l1)=>q1.distance-l1.distance)[0];if(T1)q2(T1.id)}D.addEventListener("pointerup",(Q)=>{if($3)z0(Q.clientX,Q.clientY);$3=null});let S6=h0(D,{read:()=>({x:y.target.x,z:y.target.z,heading:H(y.getAzimuthalAngle()),pitch:90-H(y.getPolarAngle()),span:F()}),apply:(Q)=>Z2(new U2.Vector3(Q.x,y.target.y,Q.z),Q.heading,Q.pitch,Q.span),limits:()=>({min:200/y.maxZoom,max:200/y.minZoom}),fixed:()=>P,start:()=>y.dispatchEvent({type:"start"}),end:()=>y.dispatchEvent({type:"end"}),pick:z0});return window.addEventListener("keydown",(Q)=>{if(!G()||Q.target.closest?.("select,input,a,button")||Q.ctrlKey||Q.metaKey)return;switch(Q.key){case"ArrowLeft":C2(-10);break;case"ArrowRight":C2(10);break;case"ArrowUp":C2(0,5);break;case"ArrowDown":C2(0,-5);break;case"+":case"=":f2(1.25);break;case"-":f2(0.8);break;case"Home":A2();break;default:return}Q.preventDefault()}),D.addEventListener("webglcontextlost",(Q)=>{Q.preventDefault(),j.lose()}),D.addEventListener("webglcontextrestored",()=>j.restore()),{resume(Q){let k=new URLSearchParams(location.search).get("pixel")==="1",n=k&&new URLSearchParams(location.search).get("panel")==="weather"&&(!J2||Q);P=k,y.enableRotate=!P,$.classList.toggle("fixed-projection",P),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",P);for(let q1 of $.querySelectorAll("nav a"))if(q1.dataset.resume===(P?"pixel":"orbit"))q1.setAttribute("aria-current","page");else q1.removeAttribute("aria-current");if(P)y1(!1);else y1(X("rotate-mode").getAttribute("aria-pressed")==="true");if(X("north").disabled=P,P)document.title="云上校园 · 等距模式";if(D1.resume(),q(),S2(),!J2)Z2(new U2.Vector3,40,34,320),J2=!0,Q=!0;if(Q)j2();if(J1(),n&&X("env-panel").hidden)X("env-button").click();U1(),c1(),N1()},suspend(){if(S6.cancel(),D1.suspend(),x1.release(),x.release(),clearTimeout(b1),f1=!1,$.classList.remove("manipulating"),a1?.motion(!1),D1.motion(!1),clearTimeout(M2),clearTimeout(K2),K2=0,cancelAnimationFrame(Q2),Q2=0,G8(!1),X("env-button").getAttribute("aria-expanded")==="true")X("env-button").click()},flush:U1}}export{R$ as mountOrbit};
