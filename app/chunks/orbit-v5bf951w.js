import{a as n8,b as u0,c as Q6,d as B6,e as H6,f as N6,g as W6}from"./app-mnbkwz3q.js";import{la as h3,ma as F8,na as u2,oa as Y6}from"./app-hfxnr8w7.js";import{pa as a3,qa as B5,ra as O3,sa as Z3,ua as J3,va as t3}from"./app-3k7vrh9e.js";import{Ja as j3,Ka as G3,La as o2,Ma as E2,Na as Z6,Oa as l3,Pa as $8,Qa as X6,Ra as K6,Ta as z3}from"./app-4c34shaw.js";import{rc as o}from"./app-ch9kdhag.js";function w0($,Z,Y,M,E){let B=Y.heading*Math.PI/180,W=Y.span/E,H=($-M/2)*W,I=(Z-E/2)*W/Math.sin(Y.pitch*Math.PI/180);return[H*Math.cos(B)+I*Math.sin(B),I*Math.cos(B)-H*Math.sin(B)]}function g0([$,Z]){let Y=Z.x-$.x,M=Z.y-$.y;return{x:($.x+Z.x)/2,y:($.y+Z.y)/2,distance:Math.max(1,Math.hypot(Y,M)),angle:Math.atan2(M,Y)}}function M6($,Z,Y){if(Y)return"transform";let[M,E]=Z.map((H,I)=>({x:H.x-$[I].x,y:H.y-$[I].y})),B=Math.hypot(M.x+E.x,M.y+E.y)/2,W=Math.hypot(M.x-E.x,M.y-E.y)/2;if(B>=5&&B>W*1.4&&M.x*E.x+M.y*E.y>0)return"orbit";if(W>=5)return"transform";return null}function G6($,Z,Y,M,E,B,W,H){let I={...$},U=Z[0],D=Y[0];if(Y.length===2){if(U=g0(Z),D=g0(Y),M==="orbit")return I.heading-=(D.x-U.x)*0.3,I.pitch=Math.max(20,Math.min(65,$.pitch-(D.y-U.y)*0.22)),I;I.span=Math.min(H.max,Math.max(H.min,$.span*U.distance/D.distance));let G=D.angle-U.angle;if(!E)I.heading+=Math.atan2(Math.sin(G),Math.cos(G))*180/Math.PI}let Q=w0(U.x,U.y,$,B,W),V=w0(D.x,D.y,I,B,W);return I.x+=Q[0]-V[0],I.z+=Q[1]-V[1],I}function x0($,{read:Z,apply:Y,limits:M,fixed:E,start:B,end:W,pick:H}){let I=new Map,U=[],D=[],Q=null,V=null,G=0,L=()=>Array.from(I.values());function q(){if(cancelAnimationFrame(G),G=0,!I.size||I.size>2)return;let g=L();if(g.every((S,n)=>S.x===U[n].x&&S.y===U[n].y))return;if(g.length===2){let S=M6(D,g,E());if(S)Q=S,D=g;if(!Q)return}if(g.length===1&&V)return;Y(G6(Z(),U,g,Q,E(),$.clientWidth,$.clientHeight,M())),U=g}function k(){U=L(),D=U,Q=null}function j(g){let S=$.getBoundingClientRect();return{x:g.clientX-S.left,y:g.clientY-S.top}}function A(g){if(g.pointerType!=="touch")return;g.stopImmediatePropagation(),q();let S=j(g);if(V=I.size===0?S:null,!I.size)B();I.set(g.pointerId,S),$.setPointerCapture(g.pointerId),k()}function P(g){if(!I.has(g.pointerId))return;g.stopImmediatePropagation();let S=j(g);if(V&&Math.hypot(V.x-S.x,V.y-S.y)>4)V=null;if(I.set(g.pointerId,S),!G)G=requestAnimationFrame(q)}function z(g){if(!I.has(g.pointerId))return;if(g.stopImmediatePropagation(),g.type==="pointerup")P(g);else V=null;if(q(),I.delete(g.pointerId),k(),!I.size){if(W(),V)H(g.clientX,g.clientY)}V=null}function w(){cancelAnimationFrame(G),G=0,V=null;let g=[...I.keys()];I.clear(),k();for(let S of g)if($.hasPointerCapture(S))$.releasePointerCapture(S);if(g.length)W()}for(let[g,S]of Object.entries({pointerdown:A,pointermove:P,pointerup:z,pointercancel:z,lostpointercapture:z}))$.addEventListener(g,S,!0);return window.addEventListener("blur",w),{cancel:w}}import*as x2 from"three";import*as L2 from"three";var I1={envSun:{value:new L2.Vector3(0,1,0)},envBeam:{value:new L2.Vector3(1,1,1)},envSky:{value:new L2.Vector3(0.7,0.7,0.7)},envGround:{value:new L2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new L2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new L2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new L2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new L2.Vector4},envPhenology:{value:new L2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new L2.Vector3},envGlow:{value:new L2.Vector3},envFocus:{value:new L2.Vector3},envEye:{value:new L2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envShadowNear:{value:null},envNearMatrix:{value:new L2.Matrix4},envNearInfo:{value:new L2.Vector4(1,0,0,0)},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new L2.Matrix4},envTopInfo:{value:new L2.Vector4(640,200,0,0)},envHeightMask:{value:0}},U6=[0.085,0.16,0.33],D6=[0.05,0.06,0.07];function o3($,Z){let Y=Math.max($,-3),M=1/(Math.sin(Y*Math.PI/180)+0.15*Math.pow(Y+3.885,-1.253));return U6.map((E,B)=>Math.exp(-(E+D6[B]*(1+4*Z))*M))}var v0=($,Z,Y)=>{return $=Math.min(1,Math.max(0,($-Z)/(Y-Z))),$*$*(3-2*$)},n3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function i3({alt:$,cloud:Z,rain:Y,snow:M,haze:E,day:B,twilight:W,daylight:H}){let I=(l,m)=>Math.exp(-(((B-l)/m)**2)),U=I(205,60),D=I(15,50)+I(365,50),Q=0.08+0.1*U-0.03*D+0.6*E+0.15*Y,V=o3(60,Q),G=o3(Math.max($,-1),Q).map((l,m)=>(l/V[m])**0.6),L=o3(Math.max($,6),Q).map((l,m)=>(l/V[m])**0.6),q=n3(L),k=[1.42,0.88,0.47],j=1-v0($,-1,7),A=L.map((l,m)=>l/q*(1-j)+k[m]*j),P=v0($,-1,0.6),z=Math.max(n3(G),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),w=0.92+0.06*H,g=A.map((l)=>w*l*z*P*(1-Z*0.94)),S=Z*W*(0.3+0.08*H-0.07*Y+0.06*M),n=(0.72-0.14*H*(1-Z))*(1-Z)+Z,y=[(0.46+0.1*W+0.3*H)*n+S,(0.55+0.09*W+0.255*H)*n+S*0.97,(0.69+0.03*W+0.22*H)*n+S*0.9],r=n3(y),a=Math.min(1,Q*0.9+E*0.6);y=y.map((l,m)=>l*(1-a)+r*[1.03,1,0.96][m]*a);let f=y.map((l,m)=>l*[0.7,0.66,0.56][m]+g[m]*0.16*[1,0.96,0.88][m]);return{beam:g,sky:y,ground:f}}function b0($,Z,Y){let M=null,E=0,B=new L2.OrthographicCamera;B.layers.set(2);let W=new L2.Color(16777215);return{render(H,I,U,D){if(E!==U)M?.dispose(),M=new L2.WebGLRenderTarget(U,U,{minFilter:L2.NearestFilter,magFilter:L2.NearestFilter,generateMipmaps:!1}),E=U;let Q=new L2.Box3().setFromPoints(I),V=Q.getCenter(new L2.Vector3);B.position.set(V.x,Q.max.y+10,V.z),B.up.set(0,0,-1),B.lookAt(V.x,Q.min.y,V.z),B.updateMatrixWorld();let G=Math.max(Q.max.x-Q.min.x,Q.max.z-Q.min.z);Object.assign(B,{left:-G/2,right:G/2,top:G/2,bottom:-G/2,near:1,far:Q.max.y-Q.min.y+20}),B.updateProjectionMatrix(),Z.envTopMatrix.value.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Z.envTopInfo.value.set(G,B.far-B.near,0,0);let{background:L,overrideMaterial:q}=H,k=$.getRenderTarget();H.background=W,H.overrideMaterial=Y;let j=(A)=>{$.setRenderTarget(A),$.render(H,B)};if(D)D(M,j);else j(M);$.setRenderTarget(k),H.overrideMaterial=q,H.background=L,Z.envTop.value=M.texture},dispose(){M?.dispose(),Z.envTop.value=null}}}var t2=`
#include <packing>
uniform sampler2D envShadow,envLampMap,envCityMap,envTop;
// City map (4 m texels close up): cubic B-spline in four bilinear taps. Read bilinearly, its road,
// campus and land masks drew 45° chamfered stair steps one texel wide wherever a mask edge runs
// across the grid (燕东园 at 60 m and 315 m, r60); the B-spline gives smooth, round contours.
// Mip selection keeps the plain derivatives of uv, so far views read the same.
vec3 citySample(vec3 p){
  vec2 uv=(p.xz-vec2(${n8[0]}.0,${n8[1]}.0))/vec2(${n8[2]-n8[0]}.0,${n8[3]-n8[1]}.0);
  vec2 size=vec2(textureSize(envCityMap,0)),st=uv*size-.5,i=floor(st),f=st-i,f2=f*f,f3=f2*f;
  vec2 w0=(1.-3.*f+3.*f2-f3)/6.,w1=(4.-6.*f2+3.*f3)/6.,w2=(1.+3.*f+3.*f2-3.*f3)/6.,w3=f3/6.;
  vec2 g0=w0+w1,g1=w2+w3,h0=(i-.5+w1/g0)/size,h1=(i+1.5+w3/g1)/size;
  vec2 dx=dFdx(uv),dy=dFdy(uv);
  return g0.y*(g0.x*textureGrad(envCityMap,vec2(h0.x,h0.y),dx,dy).rgb+g1.x*textureGrad(envCityMap,vec2(h1.x,h0.y),dx,dy).rgb)
        +g1.y*(g0.x*textureGrad(envCityMap,vec2(h0.x,h1.y),dx,dy).rgb+g1.x*textureGrad(envCityMap,vec2(h1.x,h1.y),dx,dy).rgb);
}
uniform float envSpan;
// Neutral pale grey: the city around the campuses is concrete and asphalt, not sand.
// Same ink at every zoom (no lighter far roads): nothing may change colour with the view span.
vec3 cityInk(vec3 c,bool roads){return vec3(.90,.90,.885)-vec3(.48,.455,.396)*(roads?c.r:0.)*(.50+.50*c.g);}
// Inside the campus the city map's open ground is paving, not the cream city plane: road ink
// over a warm granite grey (lit ≈ #A29E96; photographed paving #9C9A94, dry asphalt #8E8B84).
// The granite tone holds at every view span: the overview used to blend the campus ground back
// to the map's light cream between 250 m and 700 m extent, so the far view read pale and the
// ground changed colour while zooming. groundNear() stays for its callers and is now constant.
float groundNear(){return 1.;}
vec3 campusInk(vec3 c,bool roads){
  return mix(cityInk(c,roads),mix(vec3(.475,.47,.455),vec3(.40,.41,.39),roads?c.r*(.50+.50*c.g):0.),groundNear());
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
  vec3 ink=cityInk(c,roads),lit=sceneLight(ink,p,vec3(0.,1.,0.),.35,.65,0.);
  // The plane stands in for blocks it does not model. Under a low sun the street canyons fall
  // into shade (less open sky) and the walls turned to the sun catch the warm beam: a flat
  // plane under that light came out a neutral mauve-grey at 17:16 where photos of the city
  // read warm. Zero from ~33° up (noon unchanged) and once the disc is down (blue hour, night).
  float low=(1.-smoothstep(.15,.55,envSun.y))*smoothstep(-.02,.04,envSun.y)*(1.-envDark);
  if(low>0.)lit+=ink*low*(envBeam*.15-envSky*.17*(1.-envWeather.x));
  // Streets outside the campus lamp map: a sodium-white glow along the road ink at night.
  if(envDark>.01 && envPhysical>.5)lit+=envDark*(roads?c.r:0.)*(.50+.50*c.g)*vec3(.30,.21,.12)*(.55+.45*smoothstep(400.,1600.,envSpan));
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
`;var I6=40;function f0($,Z,Y){let M=new x2.Scene,E=new x2.Camera,B=new x2.Frustum,W=new x2.Matrix4,H=Z.map(([P,z])=>new x2.Box3(new x2.Vector3(P,-12,z),new x2.Vector3(P+64,20,z+64))),I=matchMedia("(prefers-reduced-motion: reduce)"),U={...I1,frame:{value:null},crop:{value:new x2.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new x2.Matrix4},upUV:{value:new x2.Vector2},ceiling:{value:1},texel:{value:new x2.Vector2(1,1)}},D=new x2.Vector4,Q=new x2.ShaderMaterial({uniforms:U,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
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
      }`}),V=new x2.Mesh(new x2.PlaneGeometry(2,2),Q);V.frustumCulled=!1,M.add(V);let G,L;function q(){clearTimeout(G),cancelAnimationFrame(L)}function k(){if(document.hidden||!U.frame.value)return;if(U.seconds.value=performance.now()/1000,$.render(M,E),U.waves.value>0&&!I.matches)G=setTimeout(()=>{L=requestAnimationFrame(k)},40)}function j(P){return P.updateMatrixWorld(),B.setFromProjectionMatrix(W.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse)),H.some((z)=>B.intersectsBox(z))}function A(){if(q(),!document.hidden)Y()}return I.addEventListener("change",A),document.addEventListener("visibilitychange",A),{reach(P){return P.updateMatrixWorld(),D.set(0,1,0,0).applyMatrix4(P.matrixWorldInverse),2*I6*Math.abs(D.y)},eligible(P){return!I.matches&&!document.hidden&&j(P)},present(P,z,w){q(),U.frame.value=z.texture,U.crop.value.copy(z.crop),U.ceiling.value=z.ceiling??1;let g=z.texture.image;if(g?.width)U.texel.value.set(1/g.width,1/g.height);U.waves.value=w,U.toWorld.value.multiplyMatrices(P.matrixWorld,P.projectionMatrixInverse),D.set(0,1,0,0).applyMatrix4(P.matrixWorldInverse).applyMatrix4(P.projectionMatrix),U.upUV.value.set(D.x*0.5,D.y*0.5),k()},stop:q,release(){q(),U.frame.value=null}}}var O8=($)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+$+"</svg>",A6={gate:O8('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6a3 3 0 0 1 6 0v6"/><path d="M3 20h18"/>'),library:O8('<path d="M5 4.5h4.5a2.5 2.5 0 0 1 2.5 2.5v13a2 2 0 0 0-2-2H5z"/><path d="M19 4.5h-4.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h5z"/>'),water:O8('<path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),food:O8('<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.2 1.3-3.5 3.7-3.5 7v3H17"/>'),sport:O8('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/><path d="M6 6c3 2.5 3 9.5 0 12M18 6c-3 2.5-3 9.5 0 12"/>'),home:O8('<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'),monument:O8('<path d="M10 3h4l1 13H9z"/><path d="M7 16h10v4H7z"/><path d="M5 20h14"/>'),garden:O8('<path d="M12 21v-7"/><path d="M12 14c-4 0-6.5-2.8-6.5-6.5C9.5 7.5 12 10 12 14Z"/><path d="M12 14c4 0 6.5-2.8 6.5-6.5-4 0-6.5 2.5-6.5 6.5Z"/>'),hall:O8('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>'),station:O8('<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9.5 14h.01M14.5 14h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4"/>'),building:O8('<path d="M5 20.5V5.5l7-2v17M12 7.5l7 2v11"/><path d="M8 8h1M8 11h1M8 14h1M15 12h1M15 15h1"/><path d="M3 20.5h18"/>'),road:O8('<path d="M8 3.5 5 20.5M16 3.5l3 17"/><path d="M12 4v2.5M12 10.5v3M12 17.5v3"/>'),pin:O8('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>')},L6=[["station",/站|地铁|出口/],["road",/路$|街$|大道|道路|胡同/],["gate",/[东西南北]门|校门|门$/],["library",/图书馆|书馆|档案馆|书店/],["water",/湖|池|河|塘|泉|溪|水/],["food",/食堂|餐厅|饭|咖啡|面包|超市|小吃|美食/],["sport",/体育|运动|球场|操场|游泳|田径|健身|网球|篮球|足球/],["home",/宿舍|公寓|斋|学生.*楼|家属|住宅|楼群|园区|里$/],["monument",/像$|碑|塔|钟|亭|雕|石舫|华表|日晷/],["garden",/园$|花园|林|山|岛|草坪/],["hall",/讲堂|礼堂|剧院|博物馆|纪念馆|艺术馆|展览|音乐厅/],["building",/楼|馆|院|中心|所|厅|堂|室|部|系/]];function _6($="",Z=""){for(let Y of[$,Z])for(let[M,E]of L6)if(E.test(Y))return M;return"pin"}function y0($,Z){return A6[_6($,Z)]}function h0($,Z,Y){let[M,E,B,W]=u0.bounds,H=360,I=Z.getAzimuthalAngle(),U=Z.getPolarAngle(),D=Math.sin(I),Q=Math.cos(I),V=Math.max(0.1,Math.cos(U)),G=Math.sin(U)/V,L=($.right-$.left)/($.top-$.bottom),q=L*Math.abs(Q)+Math.abs(D)/V,k=L*Math.abs(D)+Math.abs(Q)/V,j=Math.min((B-M-720)/q,(W-E-720)/k),A=Math.min(($.top-$.bottom)/$.zoom,j),P=Z.target,z=(l,m,C)=>Math.max(m,Math.min(C,l));P.y=z(P.y,-10,100);let w=A*q/2,g=A*k/2,S=P.y*G*D,n=P.y*G*Q;P.x=z(P.x,Math.max(Y[0],M+360+w+S),Math.min(Y[2],B-360-w+S)),P.z=z(P.z,Math.max(Y[1],E+360+g+n),Math.min(Y[3],W-360-g+n));let y=A*0.65*G+500,r=Math.max(3600,y+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(r).add(P);let a=($.top-$.bottom)/A,f=r+y+400;if(Math.abs($.zoom-a)>0.0000000001||Math.abs($.far-f)>0.001)$.zoom=a,$.far=f,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as B8 from"three";function p0($){let Z=new B8.OrthographicCamera,Y=new B8.Matrix4,M=new B8.Matrix4,E=new B8.Vector2,B=new B8.Vector4,W={texture:null,crop:B,drawn:!1,ceiling:1},H=new Map,I=null,U="",D=!1,Q=!1,V=[0,0,0,0],G=[],L=new B8.Vector3;function q(j,A){let P=1/0,z=1/0,w=-1/0,g=-1/0;for(let S of G)for(let n=0;n<8;n++){L.set(n&1?S.max.x:S.min.x,n&2?S.max.y:S.min.y,n&4?S.max.z:S.min.z).applyMatrix4(M);let y=(L.x+1)/2*j,r=(L.y+1)/2*A;P=Math.min(P,y),z=Math.min(z,r),w=Math.max(w,y),g=Math.max(g,r)}return P=Math.max(V[0],Math.floor(P)-2),z=Math.max(V[1],Math.floor(z)-2),w=Math.min(V[2],Math.ceil(w)+2),g=Math.min(V[3],Math.ceil(g)+2),w>P&&g>z?[P,z,w-P,g-z]:null}function k(j){Y.copy(M).multiply(j.matrixWorld).multiply(j.projectionMatrixInverse);let A=Y.elements;B.set(A[0],A[5],(1+A[12]-A[0])/2,(1+A[13]-A[5])/2)}return{get damageDraw(){return Boolean(W.damageDraw)},invalidate(){D=!1,G.length=0},damage(j){if(!D)return;for(let A of j)G.push(A.clone())},get scissored(){return V[2]-V[0]<(I?.width||0)||V[3]-V[1]<(I?.height||0)},release(){for(let j of H.values())j.dispose();H.clear(),I=null,U="",W.texture=null,D=!1},capture(j,A,P=1,z=4,w=0){if(j.updateMatrixWorld(),$.getDrawingBufferSize(E),P<1)E.set(Math.max(1,Math.round(E.x*P)),Math.max(1,Math.round(E.y*P)));z=Math.min(z,$.capabilities.maxSamples);let g=P+"/"+z;if(g!==U)U=g,D=!1,I=H.get(U)||null;W.drawn=!1;let S=0.87,n=Math.ceil(E.y*(1/S-1)/2),y=w?Math.ceil(E.y*0.75):0,r=(j.top-j.bottom)/j.zoom/E.y,a=w?Math.min(n+y,Math.max(n,Math.ceil(w/r))):0,f=E.x+2*Math.ceil(E.x*(1/S-1)/2),l=E.y+2*n+y;if(!I){I=new B8.WebGLRenderTarget(f,l,{minFilter:B8.LinearFilter,magFilter:B8.LinearFilter,generateMipmaps:!1,samples:z}),H.set(U,I);for(let[N1,X1]of H)if(H.size>2&&X1!==I)X1.dispose(),H.delete(N1)}else if(I.width!==f||I.height!==l)I.setSize(f,l),D=!1;if(D)k(j);if(D)B.z=Math.round(B.z*f)/f,B.w=Math.round(B.w*l)/l;let m=B.z*f,C=B.w*l,e=m+B.x*f,J1=Math.min(l,C+B.y*l+a),$1=16,D1=!D||Z.quaternion.angleTo(j.quaternion)>0.000001||Math.abs(B.x*f/E.x-1)>0.00001||Math.abs(B.y*l/E.y-1)>0.00001;if(D1||m<V[0]+(w&&V[0]>0?$1:0)-0.001||C<V[1]-0.001||e>V[2]-(w&&V[2]<f?$1:0)+0.001||J1>V[3]+0.001||C+B.y*l>V[3]+0.001){Z.copy(j),Z.left*=f/E.x,Z.right*=f/E.x;let N1=j.top+j.bottom+y*(j.top-j.bottom)/E.y/j.zoom,X1=(j.top-j.bottom)*(E.y+2*n+y)/E.y/2;Z.top=N1/2+X1,Z.bottom=N1/2-X1,Z.updateProjectionMatrix(),Z.updateMatrixWorld(),M.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse);let j1=(f-E.x)/2,w1=Q&&D1,F1=w?Math.min(l,2*n+E.y+a):l;if(w1)V.splice(0,4,Math.max(0,j1-(w?$1:0)),n,Math.min(f,j1+E.x+(w?$1:0)),w?F1:n+E.y);else V.splice(0,4,0,0,f,F1);let o1=$.getRenderTarget();I.scissor.set(V[0],V[1],V[2]-V[0],V[3]-V[1]),I.scissorTest=w1,$.setRenderTarget(I);try{A(Z)}finally{I.scissorTest=!1,I.scissor.set(0,0,f,l),$.setRenderTarget(o1)}D=!0,W.drawn=!0,G.length=0,k(j),Q=!0}else if(G.length){let N1=q(f,l);if(G.length=0,N1){let X1=$.getRenderTarget();I.scissor.set(...N1),I.scissorTest=!0,$.setRenderTarget(I),W.damageDraw=!0;try{A(Z)}finally{W.damageDraw=!1,I.scissorTest=!1,I.scissor.set(0,0,f,l),$.setRenderTarget(X1)}W.drawn=!0}Q=!1}else Q=!1;return W.texture=I.texture,W.ceiling=V[3]/l,W}}}import*as h2 from"three";import*as c0 from"three";var m0={"art/3d/campus-first.bin.gz":{revision:"fef7eb6003a85723",scale:0.06,sha:"cb7c6726fcf81b6b",source:"art/3d/catalog.json",triangles:29177},"art/3d/geography-first.webp":{revision:"196b61d0c6010a53",sha:"5616a4f74312468a",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"eea088df6dbe413e",sha:"0cc3fa6020fd0118",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"728b6ab0cd5db4f4",sha:"aa4312e76a170ebc",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"333e2278e7405dc2",sha:"0cb1b29662bbbfe5",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"efbaf5ba8fd248d2",sha:"f39c41cf124ed50b",source:"art/tsinghua/terrain.dat"}};function Y8($,Z){let Y=globalThis.campusEarly,M=Y?.get($);if(M)return Y.delete($),M;return fetch($,Z)}function s3($){let Z=m0[$]?.revision;return Z?$+"?v="+Z:$}function W3($){let Z=s3($);return globalThis.campusEarly?.has(Z)?Z:null}function R3(){let $;return{promise:new Promise((Y)=>{$=Y}),open:$}}var d0=R3(),l0=R3(),o0=R3(),q3=d0.promise,b8=l0.promise,P6=o0.promise;function n0(){l0.open()}var $3=b8.then(()=>r8()),i0=R3(),V3=i0.promise.then(()=>r8());function s0(){i0.open()}function r0(){d0.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function a0(){o0.open()}var r8=()=>P6.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)}));async function O6($,Z=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...Z&&{imageOrientation:"flipY"}})}catch{}let Y=URL.createObjectURL($);try{let M=new Image;return M.src=Y,await M.decode(),M}finally{URL.revokeObjectURL(Y)}}async function e2($,{priority:Z,cache:Y,flipY:M=!1}={}){let E={...Z&&{priority:Z},...Y&&{cache:Y}},B=await(Z||Y?fetch($,E):Y8($));if(!B.ok)throw Error($+" "+B.status);let W=await O6(await B.blob(),M),H=new c0.Texture(W);return H.flipY=M&&!(globalThis.ImageBitmap&&W instanceof ImageBitmap),H.needsUpdate=!0,H}import*as G8 from"three";function T3($,Z,Y,M){let E=Y.reduce((L,q)=>L+q.position.length/3,0),B=Object.fromEntries(Object.entries(M).map(([L,q])=>[L,new Float32Array(E*q)])),W=Object.fromEntries(Object.entries(B).map(([L,q])=>[L,new G8.BufferAttribute(q,M[L])])),H=()=>{let L=new G8.BufferGeometry;for(let[q,k]of Object.entries(W))L.setAttribute(q,k);return L},I=[],U=B.position,D=new G8.Vector3,Q=0;for(let L of Y){let q=L.position.length/3;for(let[P,z]of Object.entries(B))z.set(L[P],Q*M[P]);let k=H();k.setDrawRange(Q,q);let j=k.boundingBox=new G8.Box3;for(let P=Q;P<Q+q;P++)j.expandByPoint(D.fromArray(U,P*3));k.boundingSphere=j.getBoundingSphere(new G8.Sphere);let A=new G8.Mesh(k,Z);$.add(A),I.push(A),Q+=q}let V=H();V.boundingBox=I.reduce((L,q)=>L.union(q.geometry.boundingBox),new G8.Box3),V.boundingSphere=V.boundingBox.getBoundingSphere(new G8.Sphere);let G=new G8.Mesh(V,Z);return G.visible=!1,$.add(G),{setWide(L){if(G.visible===L)return;G.visible=L;for(let q of I)q.visible=!L}}}var r3=null;function t0($){r3=$}function h8($,Z){if(!r3){Z();return}let Y=!1,M=()=>{if(!Y)Y=!0,Z()};r3($).then(M,M)}var p8=-1,S3=-0.5,e0=2.5;var $5="art/tsinghua/";async function P3($){return u2($5+$+".json",{options:{cache:"no-cache"},fetcher:Y8})}async function J5(){await b8;let[$,Z,Y]=await Promise.all([u2($5+"street-mesh.bin.gz",{read:"blob"}),P3("field-lines"),P3("oneway")]),M=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(M.length%7)throw Error("Incomplete regional pavement mesh");return{packed:M,lines:Z,directions:Y}}function Z5($,Z,Y,M){let E=new h2.Group,B=new Map,W=null,H=!1,I=()=>new h2.BufferGeometry().setAttribute("position",new h2.Float32BufferAttribute([],3)),U=new h2.Mesh(I(),new h2.MeshBasicMaterial({color:14737102,side:h2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1})),D=new h2.Mesh(I(),new h2.MeshBasicMaterial({color:16772013,side:h2.DoubleSide}));D.visible=!1,E.add(D),$.add(E,U),Promise.all([Y,r8()]).then(([V])=>Q(V)).catch((V)=>console.error("Regional streets",V));function Q({packed:V,lines:G,directions:L}){let q=new h2.ShaderMaterial({uniforms:Z.thematic,side:h2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${t2}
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
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});for(let A=0;A<V.length;A+=7){let P=V[A+6],z=Math.floor(V[A]/24000)+","+Math.floor(V[A+1]/24000);if(!B.has(z))B.set(z,{pos:[],kind:[]});let w=B.get(z);for(let g=0;g<3;g++){let S=V[A+g*2]/100,n=V[A+g*2+1]/100,y=P===1?0.19:P===2?0.11:P===3?0.13:0.23+(P-4)*0.035;w.pos.push(S,Z.height(S,n)+y,n),w.kind.push(P)}}if(B.size)W=T3(E,q,[...B.values()].map((A)=>({position:A.pos,roadType:A.kind})),{position:3,roadType:1}),W.setWide(H),E.traverse((A)=>{if(A.isMesh)A.renderOrder=S3});let k=[];for(let A of G)for(let P=1;P<A.length;P++){let r=function(a,f){let l=z[0]+(w[0]-z[0])*a+S*f,m=z[1]+(w[1]-z[1])*a+n*f;return[l,Z.height(l,m)+0.06,m]},z=A[P-1],w=A[P],g=Math.hypot(w[0]-z[0],w[1]-z[1]);if(g<0.01)continue;let S=(w[1]-z[1])*0.09/g,n=(z[0]-w[0])*0.09/g,y=Math.ceil(g/3);for(let a=0;a<y;a++){let f=a/y,l=(a+1)/y;for(let m of[r(f,-1),r(l,-1),r(l,1),r(f,-1),r(l,1),r(f,1)])k.push(...m)}}U.geometry.dispose(),U.geometry=new h2.BufferGeometry,U.geometry.setAttribute("position",new h2.Float32BufferAttribute(k,3));let j=[];for(let[A,P,z,w]of L)for(let[g,S]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let n=A+g*z-S*w,y=P+g*w+S*z;j.push(n,Z.height(n,y)+0.53,y)}D.geometry.dispose(),D.geometry=new h2.BufferGeometry,D.geometry.setAttribute("position",new h2.Float32BufferAttribute(j,3)),M()}return{roads:E,sports:U,guide:D,setWide(V){H=V,W?.setWide(V)}}}import*as k1 from"three";function F6($,Z,Y,M,E){let B=document.createElement("canvas");B.width=B.height=$*2;let W=B.getContext("2d");if(!W)return"none";W.scale(2,2),W.lineCap="round";let H=Y==="rain"||Y==="mixed"||Y==="hail",I=H?Z?14800:10500:Z?22500:16500,U=Math.round($*$*M/I),D=Math.ceil(Math.sqrt(U)),Q=Math.ceil(U/D);for(let V=0;V<U;V++){let G=(V%D+0.09+Math.random()*0.82)*$/D,L=(Math.floor(V/D)+0.12+Math.random()*0.7)*$/Q,q=0.65+Math.random()*0.35;if(W.globalAlpha=q,W.beginPath(),Y==="rain"||H&&V%3!==0){let k=(Z?10:6)*q;W.moveTo(G,L),W.lineTo(G+k*0.16,L+k),W.lineWidth=Z?1.1:0.9,W.strokeStyle=Z?"#eaf3f986":E?"#bdd6e85c":"#cbdce672",W.stroke()}else W.arc(G,L,(Y==="grains"||Y==="hail"?1.1:Z?1.9:1.25)*q,0,2*Math.PI),W.fillStyle=Z?"#fffef0ec":"#dfecf5bb",W.fill()}return"url("+B.toDataURL()+")"}function X5($,Z){let Y=$.querySelector(".sky-wash"),M=matchMedia("(prefers-reduced-motion: reduce)"),E=new Map,B="clear",W=!1,H=!1,I=!0;function U(){let{particles:D,rain:Q,snow:V}=J3[B],G=I&&!W&&!document.hidden&&!M.matches&&D&&$.isConnected;if(G){let L=B+(H?"-night":"");if(Z.dataset.tile!==L){if(!E.has(L))E.set(L,[331,463].map((j,A)=>F6(j,A===1,D,(D==="rain"?0.75:0.45)+3.6*Math.max(Q*Q,V*V),H)));let[q,k]=E.get(L);Z.style.setProperty("--far-particles",q),Z.style.setProperty("--near-particles",k),Z.dataset.tile=L,Z.dataset.weather=["rain","hail"].includes(D)?"rain":"snow",Z.dataset.heavy=String(V>0.8)}}Z.hidden=!G}return document.addEventListener("visibilitychange",U),M.addEventListener("change",U),{update(D,Q,V,G){B=D,H=Q<0.35,I=G,Y.hidden=!G;let L=J3[D],q=L.cloud>0.3||L.haze>0.7||L.snow>0.15||L.rain>0.25,k=(z,w,g)=>{return z=Math.min(1,Math.max(0,(z-w)/(g-w))),z*z*(3-2*z)},j=1-k(V,4,16),A=1-k(V,-4,0.5),P=1-k(V,-9,-4);Y.dataset.tone=q&&!H?L.snow>0.15?"snow":L.haze>0.7?"fog":L.rain>0.25?"rain":"cloud":"sky";for(let[z,w]of[["--golden",j],["--blue",A],["--night",q?1:P]])Y.style.setProperty(z,w.toFixed(3));U()},suspend(){W=!0,U()},resume(){W=!1,U()}}}var _2=k1.MathUtils.smoothstep,C6={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},R6=new k1.Vector3;function K5($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let Z=Date.parse($+"T12:00:00Z");return Number.isFinite(Z)&&new Date(Z).toISOString().slice(0,10)===$}function Y5($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var X3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function q6($){let Z=i3($),{alt:Y}=$,M=1+0.6*(1-_2(Y,2,12))*(1-_2(-Y,1.5,7));if(M>1){for(let V of["sky","ground"])Z[V]=Z[V].map((G)=>G*M);Z.beam=Z.beam.map((V)=>V*(1+(M-1)*0.5))}let E=_2(Y,3,14);if(E<=0)return Q5(Z,$);let B=i3({...$,alt:Math.max(Y,55),daylight:1}),W=X3(Z.beam),H=X3(B.beam);if(W>0.0001&&H>0.0001)Z.beam=Z.beam.map((V,G)=>V+(B.beam[G]*W/H-V)*0.85*E);let I=(V)=>X3(V.beam)*Math.max(0,Math.sin(Y*Math.PI/180))+X3(V.sky),U=Math.max(0,Math.sin(55*Math.PI/180)),D=X3(B.beam)*U+X3(B.sky),Q=1+(Math.min(1.25,Math.max(1,Math.sqrt(D/Math.max(0.05,I(Z)))))-1)*E;for(let V of["beam","sky","ground"])Z[V]=Z[V].map((G)=>G*Q);return Q5(Z,$)}var M3=($,Z,Y)=>$.map((M,E)=>M+(Z[E]-M)*Y);function Q5($,{alt:Z,cloud:Y,rain:M,snow:E,haze:B}){let W=Math.max(0,1-Y*1.6)*Math.max(0,1-M*2)*Math.max(0,1-E*2)*(1-0.5*B),H=_2(Z,-8,-3.5)*(1-_2(Z,9,22))*W;if(H<=0)return $;let I=Math.min(1,Math.max(0,(Z-0.5)/14)),U=[1,0.56+0.35*I,0.27+0.5*I**1.3],D=X3(U),Q=(1+0.32*_2(Z,0,8))*_2(Z,-1,3)*(1-Y*0.94),V=U.map((q)=>q/D*Q),G=M3(M3([0.32,0.42,0.64],[0.44,0.46,0.55],_2(Z,-2.5,0.5)),[0.36,0.41,0.52],_2(Z,1,6)),L=G.map((q,k)=>q*[0.66,0.63,0.55][k]+V[k]*0.2*[1,0.93,0.8][k]);return{beam:M3($.beam,V,H),sky:M3($.sky,G,H),ground:M3($.ground,L,H)}}function T6({alt:$,cloud:Z,rain:Y,snow:M,haze:E}){let B=Math.max(0,1-Z*1.6)*Math.max(0,1-Y*2)*Math.max(0,1-M*2),W=_2($,-3.5,0.5)*(1-_2($,7,18))*B*(1+0.6*E);return M3([1,0.55,0.3],[1,0.78,0.52],_2($,-2,10)).map((H)=>H*W*(0.1+0.06*(1-_2($,2,9))))}function H5($,Z,Y,M,E,B,W,H,I){let U=X5(H("view"),H("precipitation")),D=O3(),Q=D.date,V=D.minutes,G="clear",L=!0,q=!0,k=!0,j=null,A,P=null,z=0,w=!0,g=0,S=null,n=!1,y="campus-weather-beijing-v2";try{let s=JSON.parse(localStorage.getItem(y));if(s)S=t3(s)}catch{}let r=39.992,a=116.304,f="",l,m,C="",e=-1,J1=new k1.Color,$1=new k1.Color(2898514),D1=new k1.Color(15197654),N1=new k1.Color(11197178),X1=new k1.Color(14411241),j1=new k1.Color(13547952),w1=new k1.Color(14861988),F1=new k1.Color(4874902),o1=new k1.Color,d1=()=>Math.min(E2().shadowSize,Z.capabilities.maxTextureSize),W2=d1(),y1=new k1.WebGLRenderTarget(W2,W2,{minFilter:k1.NearestFilter,magFilter:k1.NearestFilter,generateMipmaps:!1}),W1=new k1.OrthographicCamera;W1.layers.set(2);let x=new k1.MeshDepthMaterial({depthPacking:k1.RGBADepthPacking,side:k1.DoubleSide}),Y1=b0(Z,I1,x);$8(()=>{k=!0,B()});let L1=new k1.Color(16777215),P1=new k1.Vector3(760,0,-900),x1=new k1.DataTexture(new Uint8Array([255,255,255,255]),1,1);x1.needsUpdate=!0;let u1=H("view").querySelector(".sky-wash"),t,v1=[],m1=[],C1=0,J2=1,c=!1,K="",J,N=new k1.Vector3;for(let s of[M.bounds[0],M.bounds[2]])for(let Q1 of[M.bounds[1],M.bounds[3]])for(let i1 of[-20,150])v1.push(new k1.Vector3(s,i1,Q1));I1.envShadow.value=y1.texture,I1.envMapSize.value=W2,I1.envShadowNear.value=x1;let F=new k1.OrthographicCamera;F.layers.set(2);let O=()=>E2().shadowSize>=2048?Math.min(E2().shadowSize,Z.capabilities.maxTextureSize):0,R=null,b="",d=0,M1=!1,E1=[],A1=250,p=[],K1=!1,Z1=!1,O1=!1,q1=0,h1="",p1=new k1.Scene,K2=new k1.OrthographicCamera(-1,1,1,-1,0,1),V2=new k1.ShaderMaterial({uniforms:{source:{value:null},level:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D source;uniform float level;
      const float bayer[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
      void main(){ivec2 at=ivec2(gl_FragCoord.xy);if((bayer[(at.y&3)*4+(at.x&3)]+.5)/16.>level)discard;gl_FragColor=texelFetch(source,at,0);}`});p1.add(new k1.Mesh(new k1.PlaneGeometry(2,2),V2)),p1.children[0].frustumCulled=!1;function t1(s,Q1){if(!K1){for(let s1=p.length-1;s1>=0;s1--)if(p[s1].into===s)p[s1].staging.dispose(),p.splice(s1,1);Q1(s);return}let i1=p.find((s1)=>s1.into===s);if(!i1)i1={into:s,staging:new k1.WebGLRenderTarget(s.width,s.height,{minFilter:k1.NearestFilter,magFilter:k1.NearestFilter,generateMipmaps:!1})},p.push(i1);i1.elapsed=0,i1.last=void 0,Q1(i1.staging)}function R2(){if(!p.length)return;let s=performance.now(),Q1=Z.getRenderTarget(),i1=Z.autoClear;Z.autoClear=!1;for(let s1=p.length-1;s1>=0;s1--){let e1=p[s1];e1.elapsed=(e1.elapsed||0)+(e1.last===void 0?0:Math.min(50,Math.max(0,s-e1.last))),e1.last=s;let Z2=Math.min(1,e1.elapsed/A1);if(V2.uniforms.source.value=e1.staging.texture,V2.uniforms.level.value=Z2,Z.setRenderTarget(e1.into),Z.render(p1,K2),Z2>=1)e1.staging.dispose(),p.splice(s1,1)}if(Z.setRenderTarget(Q1),Z.autoClear=i1,p.length&&!q1)q1=requestAnimationFrame(()=>{q1=0,B()})}if(location.hash.includes("debug=1"))globalThis.__shadow=()=>({soft:p.length,near:b,region:K,texel:I1.envShadowTexel.value,fade:I1.envNearInfo.value.w});let U1=new k1.Vector3,G1=new k1.Vector3,M2=new k1.Vector3,q2=new k1.Vector3;$8(()=>{let s=O();if(R&&R.width!==s)R.dispose(),R=null,b="",I1.envNearInfo.value.z=0,I1.envShadowNear.value=x1,B();let Q1=d1();if(Q1===y1.width)return;y1.setSize(Q1,Q1),I1.envMapSize.value=Q1,k=!0,B()});let p2=null;function T2(){p2??=b8.then(()=>e2("art/environment/lamps.webp")).then((s)=>{s.format=k1.RedFormat,I1.envLampMap.value=s,B()},(s)=>{p2=null,console.warn("Lamp map",s)})}let[U8,Y2,v2,k2]=M.bounds;I1.envLampBounds.value.set(U8,Y2,v2-U8,k2-Y2);let d2=new k1.BufferGeometry;d2.setAttribute("position",new k1.Float32BufferAttribute(M.lamps.flatMap(([s,Q1])=>[s,E(s,Q1)+5.2,Q1]),3));let b2=new k1.Points(d2,new k1.ShaderMaterial({uniforms:I1,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.5+projectionMatrix[1][1]*220.,2.5,9.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.72,.44),vec3(1.,.94,.79),core),envDark*(1.-.72*smoothstep(350.,1800.,envSpan))*(.70*core+.26*glow));}"}));$.add(b2);function Q2(){m=a3(Q,V,r,a);let s=Q+" "+r.toFixed(3)+" "+a.toFixed(3);if(s!==f)f=s,l=B5(Q,r,a),H("env-transit").textContent="太阳正午 "+Z3(l[2])+"　高度 "+a3(Q,l[2],r,a).apparent.toFixed(1)+"°";let Q1=m.apparent,i1=_2(Q1,-8,5),s1=1-_2(Q1,1,29),e1=J3[G],Z2=P??e1.cloud,I2=e1.rain,w2=e1.snow,S2=e1.haze;if(j){let _1=_2(performance.now()-j.start,0,6000);if(Z2=k1.MathUtils.lerp(j.from.x,Z2,_1),I2=k1.MathUtils.lerp(j.from.y,I2,_1),w2=k1.MathUtils.lerp(j.from.z,w2,_1),S2=k1.MathUtils.lerp(j.from.w,S2,_1),clearTimeout(A),_1<1&&I()&&!document.hidden)A=setTimeout(Q2,450);else j=null}if(w&&Number.isFinite(S?.bearing)&&Number.isFinite(S.wind)){let _1=S.bearing*Math.PI/180;I1.envWind.value.set(-Math.sin(_1),Math.cos(_1),S.wind)}else I1.envWind.value.set(0.86,0.51,2.5);let D8=_2(Q1,4,35),i2=(Date.parse(Q+"T12:00Z")-Date.parse(Q.slice(0,4)+"-01-01T12:00Z"))/86400000+1,Z8=i2>=355||i2<=46;I1.envIce.value=Number(Z8||!w&&G==="heavySnow");let V8=q6({alt:Q1,cloud:Z2,rain:I2,snow:w2,haze:S2,day:i2,twilight:i1,daylight:D8});I1.envSun.value.fromArray(m.direction),I1.envBeam.value.fromArray(V8.beam),I1.envSky.value.fromArray(V8.sky),I1.envGround.value.fromArray(V8.ground),I1.envGlow.value.fromArray(T6({alt:Q1,cloud:Z2,rain:I2,snow:w2,haze:S2}));let c2=_2(Q1,-6,-1.5)*(1-_2(Q1,2,9))*(1-Z2*0.82)*(1-S2*0.6);if(I1.envSky.value.x+=0.045*c2,I1.envSky.value.y+=0.012*c2,I1.envDark.value=1-_2(Q1,-6,-0.5),I1.envDark.value>0.01)T2();let _=1-_2(Q1,-9,-2);if(_>0)for(let[_1,r1]of[["envSky",[0.6,0.62,0.66]],["envGround",[0.58,0.58,0.6]]])I1[_1].value.set(...I1[_1].value.toArray().map((A2,B2)=>A2*(1-(1-r1[B2])*_)));U.update(G,i1,Q1,q),H("view").parentElement.classList.toggle("night-ui",q&&Q1<-1.5),I1.envWeather.value.set(Z2,I2,w2,S2);let v=(Date.parse(Q+"T12:00Z")-Date.parse(Q.slice(0,4)+"-01-01T12:00Z"))/86400000+1,h=_2(v,68,114)*(1-_2(v,285,325)),i=_2(v,64,90)*(1-_2(v,99,135)),R1=_2(v,245,295)*(1-_2(v,306,331));I1.envPhenology.value.set(h,i,R1,1-h),Y.season(h,v),J1.copy($1).lerp(N1,i1).lerp(j1,c2*0.53).lerp(X1,Z2*0.8*i1);let S1=Math.max(0,1-Z2*1.6)*Math.max(0,1-I2*2)*Math.max(0,1-w2*2)*(1-0.5*S2);if(S1>0)o1.copy($1).lerp(F1,_2(Q1,-9,-4)).lerp(w1,_2(Q1,-4,0.5)).lerp(N1,_2(Q1,8,22)).lerp(X1,Z2*0.8*i1),J1.lerp(o1,S1);$.background=q?J1:D1,I1.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),b2.visible=q&&I1.envDark.value>0.04,H("env-date-value").textContent=Q,H("env-time-value").textContent=Z3(V),H("env-date").value=Q,H("env-time").value=Z3(V),H("env-slider").value=V,H("env-weather").value=w?"auto":G;for(let _1 of document.querySelectorAll("#env-weather-chips button"))_1.setAttribute("aria-pressed",String(_1.dataset.value===(w?"auto":G)));H("env-slider").style.setProperty("--progress",V/1439*100+"%"),H("env-live").setAttribute("aria-pressed",String(L)),H("env-sun").textContent="太阳高度 "+m.apparent.toFixed(1)+"°　方位 "+m.azimuth.toFixed(1)+"°",H("env-events").textContent="日出 "+Z3(l[0])+"　日落 "+Z3(l[1]),H("env-shadow-length").textContent=Q1>0?"平地上 10 米立杆影长约 "+(10/Math.tan(Q1*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let g1=q?Math.min(1,0.6+0.4*i1):1;if(e!==g1)e=g1,$.traverse((_1)=>{if(_1.material?.isMeshBasicMaterial)_1.material.userData.dayColor??=_1.material.color.clone(),_1.material.color.copy(_1.material.userData.dayColor).multiplyScalar(g1**2)});let X2=[Q,V,Math.round(a*10),Math.round(r*10),h,q].join("/");k=k||X2!==C,C=X2,B()}function N8(s=!1){let Q1=q&&m.apparent>0;if(s){if(k||M1||Z1||p.length||Q1&&Y.version!==d)B();return}I1.envShadowOn.value=Q1?1:0;let i1=q&&E2().ambientOcclusion&&m1.length>0&&C1<=1280;if(I1.envAO.value=i1&&c?J2:0,K1=!1,Q1&&Y.version!==d)if(d=Y.version,K1=!O1,I1.envNearInfo.value.z>0)b="";else M1=!0;if(Z1&&!k)Z1=!1,K1=!O1,k=M1=!0;else if(k)Z1=!1;if((k||M1)&&(Q1||i1)){let s1=k;if(k=!1,M1=!1,i1&&s1){let e1=K1&&c;Y1.render($,m1,1024,e1?t1:void 0),c=!0,I1.envAO.value=J2}if(Q1)d8(),b=""}if(Q1)m2();else I1.envNearInfo.value.z=0;K1=!1,R2()}function $2(s,Q1){let{background:i1,overrideMaterial:s1}=$,e1=Z.getRenderTarget();$.background=L1,$.overrideMaterial=x;let Z2=Y.group;if(Z2)Z2.visible=!1;if(Z.setRenderTarget(s),Z.render($,Q1),Z2)Z2.visible=!0;$.overrideMaterial=s1;let I2=I1.envShadow.value,w2=I1.envShadowNear.value;I1.envShadow.value=x1,I1.envShadowNear.value=x1,Y.renderShadow?.(Z,$,Q1),I1.envShadow.value=I2,I1.envShadowNear.value=w2,Z.setRenderTarget(e1),$.background=i1}function m2(){let s=O(),Q1=1/0,i1=-1/0,s1=1/0,e1=-1/0;for(let Z8 of E1)U1.copy(Z8).applyMatrix4(W1.matrixWorldInverse),Q1=Math.min(Q1,U1.x),i1=Math.max(i1,U1.x),s1=Math.min(s1,U1.y),e1=Math.max(e1,U1.y);let Z2=E1.length?Math.max(192,Math.SQRT2**Math.ceil(2*Math.log2(1.8*Math.max(i1-Q1,e1-s1)))):1/0,I2=s>0?Z2/s/I1.envShadowTexel.value:1;if(I2>=0.75){I1.envNearInfo.value.z=0;return}I1.envNearInfo.value.w=_2(Math.log(0.75/I2),0,Math.log(1.875));let w2=Z2/8,S2=Math.round((Q1+i1)/2/w2)*w2,D8=Math.round((s1+e1)/2/w2)*w2,i2=Z2+"/"+S2+"/"+D8;if(i2!==b||!R){let Z8=i2===h1&&R;if(!R)R=new k1.WebGLRenderTarget(s,s,{minFilter:k1.NearestFilter,magFilter:k1.NearestFilter,generateMipmaps:!1});b=h1=i2,F.position.copy(W1.position),F.quaternion.copy(W1.quaternion),F.updateMatrixWorld(),Object.assign(F,{left:S2-Z2/2,right:S2+Z2/2,bottom:D8-Z2/2,top:D8+Z2/2,near:W1.near,far:W1.far}),F.updateProjectionMatrix(),I1.envNearMatrix.value.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),I1.envShadowNear.value=x1,I1.envNearInfo.value.z=0;let V8=K1;K1=K1&&Boolean(Z8),t1(R,(c2)=>$2(c2,F)),K1=V8,I1.envShadowNear.value=R.texture,I1.envNearInfo.value.x=s}I1.envNearInfo.value.z=1}function d8(){N.copy(I1.envSun.value),W1.position.copy(P1).addScaledVector(I1.envSun.value,6200),W1.lookAt(P1),W1.updateMatrixWorld();let s=new k1.Box3().setFromPoints((m1.length?m1:v1).map((e1)=>e1.clone().applyMatrix4(W1.matrixWorldInverse))),Q1=Math.max(s.max.x-s.min.x,s.max.y-s.min.y,1)*1.01/y1.width+4/y1.width,i1=Math.floor((s.min.x-2)/Q1)*Q1,s1=Math.floor((s.min.y-2)/Q1)*Q1;Object.assign(W1,{left:i1,right:i1+Q1*y1.width,bottom:s1,top:s1+Q1*y1.height,near:Math.max(0.1,-s.max.z-5),far:-s.min.z+5}),W1.updateProjectionMatrix(),I1.envShadowMatrix.value.multiplyMatrices(W1.projectionMatrix,W1.matrixWorldInverse),I1.envShadowTexel.value=(W1.right-W1.left)/y1.width,t1(y1,(e1)=>$2(e1,W1))}function _8(){clearTimeout(A),j=null,z++,n=!1,P=null,H("env-report").replaceChildren(),H("weather-details").hidden=!0}function W8(){L=!1,Q2(),W()}H("env-date").onchange=(s)=>{if(K5(s.target.value))Q=s.target.value;W8()},H("env-time").onchange=(s)=>{let Q1=Y5(s.target.value);if(Q1!==null)V=Q1;W8()},H("env-slider").oninput=(s)=>{V=Number(s.target.value),W8()},H("env-weather").onchange=(s)=>{if(_8(),w=s.target.value==="auto",w)g=0,a1();else G=s.target.value;Q2(),W()},H("env-presets").onchange=(s)=>{if(s.target.value)Q=Q.slice(0,4)+"-"+C6[s.target.value],s.target.value="",W8()},H("env-live").onclick=()=>{if(L=!L,L)({date:Q,minutes:V}=O3());Q2(),W()},H("env-noon").onclick=()=>{V=l[2],W8()},H("env-night").onclick=()=>{V=1260,W8()};function f2(s=""){let Q1=H("env-report");if(!S){Q1.textContent=s;return}G=S.key,P=S.cloud,H("weather-readings").replaceChildren(...S.measurements.flatMap(([e1,Z2,I2])=>{let w2=document.createElement("dt"),S2=document.createElement("dd");return w2.textContent=e1,S2.textContent=Z2+I2,[w2,S2]})),H("weather-details").hidden=!1;let s1=document.createElement("a");s1.href="https://open-meteo.com/en/docs",s1.target="_blank",s1.rel="noreferrer",s1.textContent="Open-Meteo",Q1.replaceChildren(s1," · 校园网格 "+S.time.replace("T"," ")+" · "+S.label+" · "+S.temperature+" °C"+(s?" · "+s:""))}async function a1(){if(!w||!I()||document.hidden||n||Date.now()<g)return;n=!0;let s=++z;f2(S?"更新中":"正在读取校园网格天气…");try{let Q1=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),i1=await fetch("https://api.open-meteo.com/v1/forecast?"+Q1,{signal:AbortSignal.timeout(9000)});if(!i1.ok)throw Error("weather");let{current:s1}=await i1.json();if(s!==z)return;let e1=t3(s1);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(e1.key!==G||Math.abs(e1.cloud-(P??J3[G].cloud))>0.03))j={from:I1.envWeather.value.clone(),start:performance.now()};S=e1;try{localStorage.setItem(y,JSON.stringify(s1))}catch{}g=Date.now()+900000,f2(),Q2()}catch{if(s!==z)return;g=Date.now()+120000,f2(S?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(s===z)n=!1}}H("env-grid").onclick=()=>{_8(),w=!0,g=0,a1(),Q2(),W()};let J8=H("env-button"),n2=H("env-panel");function R8(s){z3(n2,J8,s)}J8.onclick=()=>R8(J8.getAttribute("aria-expanded")!=="true"),J8.addEventListener("keydown",(s)=>{if(s.key==="Escape")R8(!1)}),H("view").parentElement.addEventListener("pointerdown",(s)=>{if(!n2.hidden&&!n2.contains(s.target)&&!J8.contains(s.target)&&!(j3()&&s.target.closest("#orbit-canvas,#pins"))&&!s.target.closest(".zoom,.orientation"))R8(!1)}),n2.addEventListener("keydown",(s)=>{if(s.key==="Escape")R8(!1),J8.focus()});let k8=()=>{if(!I()||document.hidden)return;if(a1(),!L)return;let s=O3();if(s.date!==Q||s.minutes!==V)({date:Q,minutes:V}=s),Q2()};return setInterval(k8,1e4),document.addEventListener("visibilitychange",k8),Q2(),{renderShadow:N8,suspend(){U.suspend(),clearTimeout(A),j=null},resume(){U.resume()},invalidate(){k=!0,e=-1,Q2()},recast(){Z1=!0,e=-1,Q2()},motion(s){O1=s},focus(s,Q1){if(u1.dataset.tone==="sky"&&m.apparent<16&&m.apparent>-9){let c2=Math.atan2(Q1.position.x-s.x,Q1.position.z-s.z),_=Math.cos(c2)*I1.envSun.value.x-Math.sin(c2)*I1.envSun.value.z,v=Math.round(50+_*64);if(v!==t)t=v,u1.style.setProperty("--sun-side",v+"%")}let i1=(Q1.right-Q1.left)/Q1.zoom,s1=(Q1.top-Q1.bottom)/Q1.zoom;if(I1.envSpan.value=s1,E1.length=0,Q1.matrixWorld.extractBasis(G1,M2,q2),q2.negate(),q2.y<-0.05)for(let c2 of[Q1.left,Q1.right])for(let _ of[Q1.top,Q1.bottom])for(let v of[-4,30]){let h=U1.copy(Q1.position).addScaledVector(G1,c2/Q1.zoom).addScaledVector(M2,_/Q1.zoom);E1.push(h.clone().addScaledVector(q2,(s.y+v-h.y)/q2.y))}let e1=1/Math.max(0.33,(Q1.position.y-s.y)/Q1.position.distanceTo(s)),Z2=Math.max(i1,s1*e1)+Math.min(1100,150/Math.max(0.07,I1.envSun.value.y)),I2=[320,640,1280,2560].find((c2)=>c2>=Z2),w2=Math.min(1,Math.max(0,Math.log(Z2/400)/Math.log(3.2)));J2=1-w2*w2*(3-2*w2);let S2=I2?Math.round(s.x/(I2*0.75))*I2*0.75:0,D8=I2?Math.round(s.z/(I2*0.75))*I2*0.75:0,i2=[I2,S2,D8].join("/");if(i2!==K){if(K=i2,k=!0,c=!1,m1.length=0,C1=I2||0,I2)for(let c2 of[-I2,I2])for(let _ of[-I2,I2])for(let v of[-20,150])m1.push(new k1.Vector3(S2+c2,v,D8+_))}I1.envFocus.value.copy(s),I1.envEye.value.copy(R6.subVectors(s,Q1.position).normalize());let Z8=39.992-s.z/111034.48,V8=116.304+s.x/85403.82;if(Math.max(Math.abs(Z8-r),Math.abs(V8-a))>=0.0001)r=Z8,a=V8,Q2(),clearTimeout(J),J=setTimeout(()=>{if(q&&m.apparent>0&&N.angleTo(I1.envSun.value)>0.0004)k=!0,B()},180)},physical(s){q=s,I1.envPhysical.value=Number(s),k=!0,Q2()},write(s){if(!L)s.set("date",Q),s.set("time",Z3(V));if(!w)s.set("weather",G);if(!w&&P!==null)s.set("cloud",P)},restore(s){let Q1=w;_8();let i1=Number(s.get("cloud"));if(s.has("cloud")&&Number.isFinite(i1)&&i1>=0&&i1<=1)P=i1;let s1=Y5(s.get("time")),e1=K5(s.get("date"))?s.get("date"):null;if(L=s1===null&&!e1,{date:Q,minutes:V}=O3(),e1)Q=e1;if(s1!==null)V=s1;if(w=!Object.hasOwn(J3,s.get("weather")),G=w?S?.key||"clear":s.get("weather"),w){if(P=S?.cloud??null,!Q1)g=0;f2(S?"":Date.now()<g?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),a1()}Q2()}}}import*as n1 from"three";import*as e3 from"three";var N5=new Map;function k3($){let Z=N5.get($);if(!Z||Z.retryAt&&Date.now()>=Z.retryAt)Z={retryAt:0},Z.promise=e2("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((Y)=>{return Y.anisotropy=8,Y}).catch((Y)=>{throw Z.retryAt=Date.now()+30000,Y}),N5.set($,Z);return Z.promise}var $0={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function W5(){I1.envTier.value=E2().surfaceDetail?G3.indexOf(o2.tier):0}W5();$8(W5);function V5($=E2()){let Z=$.textureSize>=1024;return{albedo:Z?"materials-1k":"materials-preview",normal:Z?"materials-normal-1k":null}}var S6=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],j6=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],M5={materialInfo:{value:S6.map(($)=>new e3.Vector4(...$))},materialMean:{value:j6.map(($)=>new e3.Vector4(...$))}},G5=`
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
`;import*as c1 from"three";async function J0($="art/3d/"){let Z=(x,Y1)=>u2($+x,{read:Y1,fetcher:Y8}),Y=new c1.TextureLoader,M=["geography","sinolc"].map((x)=>W3($+x+"-first.webp")||$+x+".webp"),E=(x)=>F8((Y1)=>e2(x,Y1?{cache:"reload"}:void 0)),B=$==="art/tsinghua/",[W,H,I,U,D,Q,V,G]=await Promise.all([Z("geography.json","json"),u2(s3($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:Y8}),...M.map(E),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((x)=>E($+x)),B?E($+"ground-extent.png"):null]),L=new c1.DataTexture(new Uint8Array([0,0,0,255]),1,1);if(L.needsUpdate=!0,G)G.format=c1.RedFormat,G.flipY=!1,G.generateMipmaps=!1,G.minFilter=c1.LinearFilter,G.magFilter=c1.LinearFilter,G.needsUpdate=!0;let q=()=>{},k=new Set;function j(x,Y1,L1=!1){if(k.has(x))return;k.add(x),Y.load($+Y1,(P1)=>{if(P1.flipY=!1,P1.generateMipmaps=!1,P1.minFilter=c1.NearestFilter,P1.magFilter=c1.NearestFilter,L1)P1.format=c1.RedFormat;P1.needsUpdate=!0,C[x].value=P1,q()},void 0,()=>k.delete(x))}let A=new Int16Array(H);if(A.length!==W.cols*W.rows)throw Error("Terrain dimensions");for(let x=1;x<W.cols;x++)A[x]+=A[x-1];for(let x=1,Y1=W.cols;x<W.rows;x++)for(let L1=0;L1<W.cols;L1++,Y1++)A[Y1]+=A[Y1-W.cols]+(L1?A[Y1-1]-A[Y1-W.cols-1]:0);let[P,z,w,g]=W.bounds,S=W.step;function n(x,Y1){let L1=c1.MathUtils.clamp((x-P)/S,0,W.cols-1.00001),P1=c1.MathUtils.clamp((Y1-z)/S,0,W.rows-1.00001),x1=Math.floor(L1),u1=Math.floor(P1),t=u1*W.cols+x1,v1=L1-x1,m1=P1-u1;if(v1+m1<=1)return(A[t]+(A[t+1]-A[t])*v1+(A[t+W.cols]-A[t])*m1)/100;let C1=t+W.cols+1;return(A[C1]+(A[C1-1]-A[C1])*(1-v1)+(A[C1-W.cols]-A[C1])*(1-m1))/100}let y=new Float32Array(A.length*3);for(let x=0;x<W.rows;x++)for(let Y1=0;Y1<W.cols;Y1++){let L1=x*W.cols+Y1;y[3*L1]=P+S*Y1,y[3*L1+1]=A[L1]/100,y[3*L1+2]=z+S*x}let r=new c1.BufferAttribute(y,3),a=new Int16Array(A.length*3);for(let x=0;x<W.rows;x++)for(let Y1=0;Y1<W.cols;Y1++){let L1=x*W.cols+Y1,P1=Y1>0?L1-1:L1,x1=Y1<W.cols-1?L1+1:L1,u1=x>0?L1-W.cols:L1,t=x<W.rows-1?L1+W.cols:L1,v1=(A[P1]-A[x1])/(100*S*(x1-P1||1)),m1=(A[u1]-A[t])/(100*S*((t-u1)/W.cols||1)),C1=Math.hypot(v1,1,m1);a[3*L1]=Math.round(v1/C1*32767),a[3*L1+1]=Math.round(32767/C1),a[3*L1+2]=Math.round(m1/C1*32767)}let f=new c1.BufferAttribute(a,3,!0);for(let x of[U,D,Q,V])x.format=c1.RedFormat;for(let x of[I,U,D,Q,V])x.flipY=!1,x.generateMipmaps=!1,x.minFilter=c1.NearestFilter,x.magFilter=c1.NearestFilter,x.needsUpdate=!0;if(M.some((x)=>x.includes("-first.webp")))$3.then(()=>Promise.all(["geography","sinolc"].map((x)=>E($+x+".webp")))).then(([x,Y1])=>{Y1.format=c1.RedFormat;for(let L1 of[x,Y1])L1.flipY=!1,L1.generateMipmaps=!1,L1.minFilter=c1.NearestFilter,L1.magFilter=c1.NearestFilter,L1.needsUpdate=!0;C.cover.value.dispose(),C.sino.value.dispose(),C.cover.value=x,C.sino.value=Y1,q()},(x)=>console.warn("Full class rasters",$,x));let l=!1,m=!1,C={...I1,lawnField:{value:L},lawnReady:{value:0},sportCover:{value:V},sportGrain:{value:L},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:L},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new c1.Vector3(1,1,1))},sceneClass:{value:Q},sino:{value:U},evidence:{value:D},compareWater:{value:!1},satellite:{value:L},baseline:{value:0},outlines:{value:!0},cover:{value:I},chm:{value:L},bounds:{value:new c1.Vector4(P,z,w-P,g-z)},base:{value:W.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1},groundExtent:{value:G||L}},e=$==="art/tsinghua/"?{REGIONAL:1}:{},J1=new c1.ShaderMaterial({uniforms:C,defines:e,vertexShader:`
    uniform vec4 bounds;varying vec3 ground,smoothNormal;varying vec2 mapUV;
    void main(){ground=position;smoothNormal=normal;mapUV=(position.xz-bounds.xy)/bounds.zw;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    ${t2}
    uniform float sportReady,lawnReady;uniform sampler2D sportCover,sportGrain,lawnField;uniform vec4 bounds;uniform sampler2D cover,chm,satellite,sino,evidence,sceneClass,groundExtent;uniform bool compareWater;uniform float base,interval;uniform int baseline;uniform bool outlines;
    uniform float envIce;uniform bool roads,water,green,canopyHeights,contours,waterMask;
    varying vec3 ground,smoothNormal;varying vec2 mapUV;
    uniform bool districtView;uniform int activeZone;uniform vec3 zoneColors[12];uniform sampler2D districtTex;
    float noise(vec2 xy){vec3 q=fract(vec3(xy.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
    void main(){
      vec4 layers=floor(texture2D(cover,mapUV)*255.+.5);
      #ifndef SOLID
      if(layers.a<1.)discard;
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
      bool naturalPitch=false;
      if(baseline==0 && w==0. && r==0. && g>=4.){
        int sport=int(texture2D(sportCover,mapUV).r*255.+.5);
        if(envTier>.5 && pixel<.9){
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
            float top=-1.;
            for(int a=0;a<9;a++){
              float share=0.;
              for(int b=0;b<9;b++)share+=cls[b]==cls[a]?wt[b]:0.;
              if(share>top){top=share;sport=int(cls[a]);}
            }
          }else sport=int(cls[0]);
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
        if(sport>0 && sport<=11)tint=colors[sport-1]/255.;
        if(sport==11)tint=asphaltDetail(tint,ground.xz,pixel);
        // Green sports land with no painted surface (school grounds, 紫荆学生区 between the
        // courts) is grass and lawn in the aerial: it takes the lawns' seasons below.
        naturalPitch=sport==0 && (g==4. || g==6.);
        // …in the mapped lawns' tone and grain: the sports-land swatch (a pale mint, lit) framed
        // 紫荆's courts and pitches as hard-edged rectangles beside the lawns.
        if(naturalPitch && green)tint=vec3(.62,.68,.48);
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
        detail=smoothstep(.05,.98,city.g)*survey;
        #ifdef REGIONAL
        // Where buildings and the edge streets stand, the ground is campus ground even past the
        // survey's full alpha (燕东园 between the surveys) and the city map's soft 13.5 m campus
        // mask (紫荆's fields read washed out): ground-extent.png, a signed distance to that
        // built-up edge (4 units per metre around 128), ends it over the last 10 m outside.
        float built=smoothstep(-10.,0.,(texture2D(groundExtent,mapUV).r*255.-128.)*.25);
        survey=max(survey,built);detail=max(detail,built);
        #endif
        vec3 ink=mix(cityInk(city,roads),campusInk(city,roads),survey);
        tint=mix(ink,tint,detail);
      }
      bool openWater=water && r!=5. && (w>0. || (hydro==4. && r==0.));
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
    }`}),$1=new c1.Group,D1=72,N1=[],X1=new Uint32Array((W.cols-1)*(W.rows-1)*6),j1=0,w1=new c1.BufferAttribute(X1,1);for(let x=0;x<W.rows-1;x+=D1)for(let Y1=0;Y1<W.cols-1;Y1+=D1){let L1=Math.min(Y1+D1,W.cols-1),P1=Math.min(x+D1,W.rows-1),x1=j1,u1=1/0,t=-1/0;for(let C1=x;C1<=P1;C1++)for(let J2=Y1;J2<=L1;J2++){let c=C1*W.cols+J2;if(u1=Math.min(u1,A[c]),t=Math.max(t,A[c]),C1===P1||J2===L1)continue;X1[j1++]=c,X1[j1++]=c+W.cols,X1[j1++]=c+1,X1[j1++]=c+W.cols,X1[j1++]=c+W.cols+1,X1[j1++]=c+1}let v1=new c1.BufferGeometry;v1.setAttribute("position",r),v1.setAttribute("normal",f),v1.setIndex(w1),v1.setDrawRange(x1,j1-x1),v1.boundingBox=new c1.Box3(new c1.Vector3(P+Y1*S,u1/100,z+x*S),new c1.Vector3(P+L1*S,t/100,z+P1*S)),v1.boundingSphere=v1.boundingBox.getBoundingSphere(new c1.Sphere);let m1=new c1.Mesh(v1,J1);N1.push(m1),$1.add(m1)}let F1=new c1.ShaderMaterial({uniforms:C,defines:{...e,SOLID:1},vertexShader:J1.vertexShader,fragmentShader:J1.fragmentShader}),o1=[];for(let x=0;x<W.rows-1;x+=D1)for(let Y1=0;Y1<W.cols-1;Y1+=D1)o1.push([Y1,x,Math.min(Y1+D1,W.cols-1),Math.min(x+D1,W.rows-1)]);b8.then(()=>z6(I.image)).then((x)=>{if(!x)return;let Y1=o1.map(([P1,x1,u1,t])=>{let v1=Math.max(0,Math.floor(P1/(W.cols-1)*x.width)-1),m1=Math.min(x.width-1,Math.ceil(u1/(W.cols-1)*x.width)+1),C1=Math.max(0,Math.floor(x1/(W.rows-1)*x.height)-1),J2=Math.min(x.height-1,Math.ceil(t/(W.rows-1)*x.height)+1);for(let c=C1>>4;c<=J2>>4;c++)for(let K=v1>>4;K<=m1>>4;K++)if(!x.full[c*x.cols+K])return!1;return!0});if(!Y1.some(Boolean))return;let L1=new c1.Mesh(new c1.BufferGeometry,F1);L1.geometry.setAttribute("position",new c1.Float32BufferAttribute(new Float32Array(9),3)),L1.geometry.setAttribute("normal",new c1.Float32BufferAttribute(new Float32Array(9),3)),L1.frustumCulled=!1,h8(L1,()=>{L1.geometry.dispose(),N1.forEach((P1,x1)=>{if(Y1[x1])P1.material=F1}),q()})}).catch((x)=>console.warn("Ground coverage",x));let d1=new c1.BufferGeometry;d1.setAttribute("position",r),d1.setAttribute("normal",f),d1.setIndex(w1),d1.boundingBox=N1.reduce((x,Y1)=>x.union(Y1.geometry.boundingBox),new c1.Box3),d1.boundingSphere=d1.boundingBox.getBoundingSphere(new c1.Sphere);let W2=new c1.Mesh(d1,J1);W2.visible=!1,$1.add(W2);let y1=new Map;function W1(x){if(y1.has(x))return y1.get(x);let Y1=Math.ceil((W.cols-1)/x),L1=Math.ceil((W.rows-1)/x),P1=new Uint32Array(Y1*L1*6),x1=0;for(let t=0;t<W.rows-1;t+=x)for(let v1=0;v1<W.cols-1;v1+=x){let m1=Math.min(v1+x,W.cols-1),C1=Math.min(t+x,W.rows-1),J2=t*W.cols+v1,c=t*W.cols+m1,K=C1*W.cols+v1,J=C1*W.cols+m1;P1[x1++]=J2,P1[x1++]=K,P1[x1++]=c,P1[x1++]=K,P1[x1++]=J,P1[x1++]=c}let u1=new c1.BufferAttribute(P1.subarray(0,x1),1);return y1.set(x,u1),u1}return{mesh:$1,height:n,info:W,thematic:C,merge(x,Y1=1){let L1=Y1===!0?2:Y1||1,P1=L1>1?W1(L1):w1;if(d1.index!==P1)d1.setIndex(P1);if(W2.visible===x)return;W2.visible=x;for(let x1 of N1)x1.visible=!x},detail(x,Y1,L1){if(x<0.6&&!m)m=!0,F8(()=>e2($+"lawn-field.webp",{priority:"low"})).then((P1)=>{P1.format=c1.RedFormat,P1.generateMipmaps=!1,P1.minFilter=c1.LinearFilter,P1.magFilter=c1.LinearFilter,P1.needsUpdate=!0,C.lawnField.value=P1,C.lawnReady.value=1,q()}).catch(()=>{m=!1});if(x>=0.16||C.sportReady.value||l)return;if(!W.sportsBounds?.some(([P1,x1,u1,t])=>Y1.x+L1>=P1&&Y1.x-L1<=u1&&Y1.z+L1>=x1&&Y1.z-L1<=t))return;l=!0,k3("athletics-grain").then((P1)=>{C.sportGrain.value=P1,C.sportReady.value=1,q()}).catch(()=>{}).finally(()=>{l=!1})},onChange(x){q=x},set(x,Y1){if(x==="baseline"&&Y1===1)j("satellite","sentinel-rgb.webp");if(x==="canopyHeights"&&Y1)j("chm","canopy.png",!0);if((x==="contours"||x==="districtView")&&Y1)j("districtTex","districts.png");C[x].value=Y1}}}async function z6($){let Z=$?.width,Y=$?.height;if(!Z||!Y||typeof OffscreenCanvas!=="function")return null;let M=Math.ceil(Z/16),E=Math.ceil(Y/16),B=new Uint8Array(M*E).fill(1),W=128,H=new OffscreenCanvas(Z,W),I=H.getContext("2d",{willReadFrequently:!0});if(!I)return null;for(let U=0;U<Y;U+=W){let D=Math.min(W,Y-U);I.clearRect(0,0,Z,W),I.drawImage($,0,U,Z,D,0,0,Z,D);let Q=I.getImageData(0,0,Z,D).data;for(let V=0;V<D;V++){let G=(U+V>>4)*M,L=V*Z*4;for(let q=0;q<Z;q++)if(Q[L+q*4+3]<1)B[G+(q>>4)]=0}await new Promise((V)=>setTimeout(V,0))}return{width:Z,height:Y,cols:M,full:B}}import*as j2 from"three";function U5($,Z){let{band:Y,stroke:M,crossing:E,polygon:B,guideArrow:W}=Z;for(let H of $){let k=function(A,P,z){if(!q.has(A))q.set(A,{type:P,points:[]});q.get(A).points.push(z)},j=function(A=new Set){for(let[P,z]of q)if(!A.has(P)){if(z.points.length>=2)M(z.type,z.points);q.delete(P)}},I=H.sections,U=H.axis==="x",D=H.name==="成府路",Q=(A,P)=>U?[A,P]:[P,A],V=(A)=>H.openings.some(([P,z])=>A>=P&&A<=z),G=(A,P,z)=>{let[w,g,S,n,y]=A;return Q(w,P<0?g+(S-g)*z:n+(y-n)*z)};for(let A of H.links){let P=A.kind==="footway",z=A.kind==="cycleway";Z.link(A.points,P?2.2:z?3.3:A.kind==="service"?4.2:6,P?"#b9b2a2":z?"#93958d":"#777a76",P?2:1)}let L=(A,P)=>H.shoulderOpenings[A].some(([z,w])=>P>=z&&P<=w),q=new Map;for(let A=0;A<I.length;A++){let y=function(r,a,f){n.add(r),k(r,a,f)},[P,z,w,g,S]=I[A];if(A){let[r,a,f,l,m]=I[A-1],C=(P+r)/2,e=(J1,$1,D1,N1,X1,j1,w1)=>Y(Q(r,J1),Q(r,$1),Q(P,D1),Q(P,N1),X1,j1,w1);e(a,m,S,z,"#757775",0.09,1);{if(!V(C)&&(l-f>0.45||g-w>0.45))e(f,l,g,w,D?"#b5b2a5":"#9caa82",0.115,D?2:1);if(!U&&!L(1,C)){let J1=($1)=>$1<135?1.15+0.8*Math.max(0,($1+460)/595):2.1;e(m,m+J1(r),S+J1(P),S,"#b8ad9c",0.074,2)}else if(D)for(let J1 of[-1,1]){if(L(J1<0?0:1,C))continue;let $1=J1<0?a:m,D1=J1<0?z:S;e($1,$1+J1*1.5,D1+J1*1.5,D1,"#a4a58a",0.092,1),e($1+J1*1.5,$1+J1*4.7,D1+J1*4.7,D1+J1*1.5,"#999a93",0.087,1)}}}if(V(P)){j();continue}let n=new Set;if(g-w<0.45)y("center","opposing",Q(P,(g+w)/2));for(let r of[-1,1]){let a=r<0?z:S;if(!L(r<0?0:1,P))y("edge"+r,"edge",Q(P,a-r*0.28));if(H.dividedRuns.some(([l,m,C])=>l===r&&P>=m&&P<=C)){let l=H.dividedLanes;for(let m=1;m<l;m++)y(r+"lane"+m,"lane",G(I[A],r,m/l))}else if(U)y("cycle"+r,"edge",Q(P,a-r*2.65));if(A%22===12){let l=(U?1:-1)*r;W(G(I[A],r,0.5),U?[l,0]:[0,l])}}j(n)}j();for(let A of H.crossingStations){let P=I.findIndex((y)=>y[0]>=A);if(P<=0)continue;let z=I[P-1],w=I[P],g=(A-z[0])/(w[0]-z[0]),S=(y)=>z[y]+g*(w[y]-z[y]),n=S(3)-S(2)>1?[[S(1),S(2)],[S(3),S(4)]]:[[S(1),S(4)]];for(let[y,r]of n)E([Q(A,y+0.25),Q(A,r-0.25)],4);for(let y of[-1,1]){let r=(U?1:-1)*y,a=A-r*4.1,f=y<0?S(1):S(3),l=y<0?S(2):S(4);M("stop",[Q(a,f+0.25),Q(a,l-0.25)])}}if(!U){let A=I.find((S)=>S[0]>=144),P=I.find((S)=>S[0]>=168),z=(A[2]+A[3])/2,w=(P[2]+P[3])/2,g=(S)=>Q(A[0]+(P[0]-A[0])*S,z+(w-z)*S);for(let S=1;S<11;S++){let n=S/11,[y,r]=g(n),a=n*1.75;B([[y-a,r+0.85],[y+a,r-0.85],[y+a,r-0.55],[y-a,r+1.15]],"#e2decd",0.158)}}}}function D5($,Z){let{stroke:Y,polygon:M,profile:E,atDistance:B,flat:W,quad:H,beam:I}=Z;for(let U of $.edges)Y("seam",U);for(let U of $.observedEdges)Y("curbJoint",U);for(let U of $.parking)M(U.ring,"#96948b",0.074);for(let U of $.bikes)M(U.ring,"#b2aa9b",0.074);for(let U of $.parking)for(let D of U.rows)Y("parking",D);for(let U of $.bikes)for(let[D,Q]of U.rows){let V=W(...D,0.73),G=W(...Q,0.73);I(W(...D,0.07),V,0.052,"#827e72"),I(V,G,0.052,"#a29e92"),I(G,W(...Q,0.07),0.052,"#827e72")}for(let U of $.stairs){let D=E(U.points,1.25),Q=D.at(-1).d,V=U.count||Math.max(2,Math.round(Q/0.43)),G=(k,j)=>[-1,1].map((A)=>W(k.x+A*k.nx*U.width/2,k.z+A*k.nz*U.width/2,j)),L=G(D[0],0.085),q;for(let k=1;k<=V;k++){let j=G(B(D,k*Q/V),0.085),A=Math.max(...[...L,...j].map((z)=>z[1])),P=([z,,w],g)=>[z,g,w];if(H(P(L[0],A),P(L[1],A),P(j[1],A),P(j[0],A),k%2?"#b1aa97":"#b9b19e"),q!==void 0)H(P(L[0],q),P(L[1],q),P(L[1],A),P(L[0],A),"#948d7c");q=A,L=j}}for(let U of $.fixtures){let[D,Q]=U.p;if(U.type==="bollard"){I(W(D,Q,0.04),W(D,Q,0.85),0.18,"#787971");continue}let[V,G]=U.dir,L=(q,k,j)=>W(D+q*V-k*G,Q+q*G+k*V,j);if(I(L(-1.4,0,0),L(-1.4,0,2.4),0.08,"#827f73"),I(L(-1.4,0,1.8),L(-1.4,0,2.35),0.34,"#78968c"),U.bench)I(L(-0.8,0,0.48),L(0.8,0,0.48),0.31,"#928978");if(U.shelter){for(let q of[-1.6,1.6])I(L(q,0.5,0),L(q,0.5,2.35),0.09,"#83887f");H(L(-2,-0.8,2.38),L(2,-0.8,2.38),L(2,0.8,2.48),L(-2,0.8,2.48),"#9caca6")}}}var w3={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function I5($,Z,Y=w3.crosswalk.depth,M){let{bar:E,gap:B}=w3.crosswalk,W=$.at(-1).d,H=Math.floor((W+B)/(E+B)),I=(W-(H-1)*(E+B))/2,U=[];for(let D=0;D<H;D++){let Q=Z($,I+D*(E+B)),[V,G]=M||[Q.nx,Q.nz],L=Y/(2*Math.hypot(V,G));U.push([[-1,1].map((q)=>[Q.x+q*V*L,Q.z+q*G*L]),E])}return U}var k6={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function Z0({center:$,direction:Z,length:Y,movement:M}){let E=Math.hypot(...Z),B=Z[0]/E,W=Z[1]/E;return k6[M].map(([H,I])=>[$[0]+Y*(I*B+H*W),$[1]+Y*(I*W-H*B)])}var a8="#eee9d9",g3="#c7c6b6",X0=new Map;function C8($){if(!X0.has($))X0.set($,[1,3,5].map((Z)=>parseInt($.slice(Z,Z+2),16)/255));return X0.get($)}var A5="#6b6d6a",w6="#999791";async function L5(){let $=W3("art/environment/city-first.webp"),[Z,Y,M]=await Promise.all([u2("art/3d/surfaces.json",{fetcher:Y8}),u2("data/zhongguancun-avenue.json",{fetcher:Y8}),F8((W)=>e2($||"art/environment/city-preview.webp?v=16200",W?{cache:"reload"}:void 0))]);M.anisotropy=4,I1.envCityMap.value=M,M.userData.standIn=Boolean($);let E=(W)=>u2(W,{read:"blob"}).then((H)=>new Response(H.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),B=b8.then(()=>Promise.all([E("art/3d/paving.bin.gz"),E("art/3d/bridge-decks.bin.gz")])).then(([W,H])=>({packed:W,deckBuffer:H}));return{data:Z,avenue:Y,context:M,heavy:B}}function _5($,Z,Y,M,{data:E,avenue:B,context:W,heavy:H}){let I=W,{height:U}=Z,D=new j2.Group,Q=new j2.Group,V=new j2.Group,G=new Map;$.add(D,Q),V.visible=!1,D.add(V);let[L,q,k,j]=n8,A=new j2.PlaneGeometry(k-L,j-q,180,150);A.rotateX(-Math.PI/2),A.translate((k+L)/2,0,(q+j)/2);let P=A.attributes.position;for(let m=0;m<P.count;m++)P.setY(m,M(P.getX(m),P.getZ(m))-0.7);let z=new j2.ShaderMaterial({uniforms:Z.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}",fragmentShader:`${t2}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`}),w=new j2.Mesh(A,z);w.renderOrder=e0,$.add(w);let g=!1,S=0;if(I.userData.standIn)$3.then(()=>F8(()=>e2("art/environment/city-preview.webp?v=16200"))).then((m)=>{if(m.anisotropy=4,I1.envCityMap.value===I)I1.envCityMap.value=m,Y();I.dispose(),I=m},(m)=>console.warn("City map",m));function n(m){let C=E2().textureSize>=1024?6:3;if(g||m>C||Date.now()<S)return;g=!0,V3.then(()=>e2("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((e)=>{e.anisotropy=4,I1.envCityMap.value=e,I.dispose(),Y()},()=>{g=!1,S=Date.now()+30000})}let y=[],r=!1,f={data:E,roads:D,sports:Q,outer:w,guide:V,detail:n,setWide:(m)=>{r=m;for(let C of y)C.setWide(m)}};Promise.all([H,r8()]).then(([m])=>l(m)).catch((m)=>console.error("Campus surfaces",m));function l({packed:m,deckBuffer:C}){function e(J,N,F,O,R,b=0){let d=J.id+":"+Math.floor(N[0]/175)+","+Math.floor(N[2]/175),M1=G.get(d);if(!M1)M1={group:J,p:[],c:[],k:[]},G.set(d,M1);M1.p.push(...N,...F,...O),M1.c.push(...R,...R,...R),M1.k.push(b,b,b)}function J1(J,N,F){return[J,U(J,N)+F,N]}function $1(J,N,F,O,R,b,d=0){e(J,N,F,O,b,d),e(J,N,O,R,b,d)}let D1=new j2.ShaderMaterial({side:j2.DoubleSide,uniforms:Z.thematic,vertexShader:`
    attribute vec3 tint;attribute float surface;varying vec3 ink,p;varying float k;
    void main(){p=position;ink=tint;k=surface;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`
    ${t2}
    varying vec3 ink,p;varying float k;
    uniform bool contours,districtView,waterMask;uniform sampler2D districtTex;uniform vec4 bounds;uniform vec3 zoneColors[12];uniform int activeZone;
    float noise(vec2 xy){vec3 q=fract(vec3(xy.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
    void main(){
      vec3 color=ink;
      float px=max(length(dFdx(p.xz)),length(dFdy(p.xz)));
      bool asphalt=k>.5 && k<1.5;
      // Granite/asphalt tones are close-range; overviews keep the former light map swatches.
      if(k>.5 && k<4.5)color*=mix(asphalt?vec3(1.11):vec3(1.20,1.17,1.10),vec3(1.),groundNear());
      if(asphalt)color=asphaltDetail(color,p.xz,px);
      else if(k>1.5 && k<4.5)color=slabDetail(color,p.xz,vec2(.60,.30),.012,px,.5);
      if(contours && k>.5)discard;
      if(districtView){vec2 uv=(p.xz-bounds.xy)/bounds.zw;
        if(all(greaterThanEqual(uv,vec2(0.))) && all(lessThanEqual(uv,vec2(1.)))){
          int i=int(texture2D(districtTex,uv).r*255.+.5);
          if(i>0 && k>.5)color=mix(color,zoneColors[i-1],activeZone==0 || activeZone==i?.5:.15);
        }}
      vec3 city=citySample(p);
      float inCampus=smoothstep(.05,.98,city.g);
      if(envPhysical>.5)color=mix(campusInk(city,true),color,inCampus);
      vec3 n=normalize(cross(dFdx(p),dFdy(p)));if(n.y<0.)n=-n;
      vec3 lit=surfaceLight(color,p,n,.42,.82,1.,asphalt?.90:.78,.02);
      // Streets running out of the campus fade into the city plane's own shading (cityGround).
      if(envPhysical>.5 && inCampus<1.)lit=mix(cityGround(city,p,n,true),lit,inCampus);
      // Flat paving is marked .97 in the water capture: water must not mirror it (orbit-water).
      gl_FragColor=vec4(lit,waterMask && k>.5 && k<4.5?.97:1.);
    }`});function N1(J,N=2.4){let F=[],O=0;for(let R=1;R<J.length;R++){let[b,d]=J[R-1],[M1,E1]=J[R],A1=M1-b,p=E1-d,K1=Math.hypot(A1,p);if(K1<0.003)continue;let Z1=Math.ceil(K1/N);for(let O1=0;O1<Z1;O1++)F.push([b+A1*O1/Z1,d+p*O1/Z1,O+K1*O1/Z1]);O+=K1}if(O)F.push([...J.at(-1),O]);return F.map(([R,b,d],M1)=>{let E1=F[Math.max(0,M1-1)],A1=F[Math.min(F.length-1,M1+1)],p=A1[0]-E1[0],K1=A1[1]-E1[1],Z1=Math.hypot(p,K1)||1;return{x:R,z:b,d,nx:-K1/Z1,nz:p/Z1}})}function X1(J,N,F){let O=J.x+N*J.nx,R=J.z+N*J.nz;return[O,F===null?U(O,R):F,R]}function j1(J,N,F){let O={};for(let R of["x","z","nx","nz","d"])O[R]=J[R]+(N[R]-J[R])*F;return O}function w1(J,N,F,O,R,b,d=0,M1=null){let E1=C8(R);for(let A1=1;A1<N.length;A1++){let p=N[A1-1],K1=N[A1];if(K1.d<=p.d)continue;for(let Z1=p.d;Z1<K1.d-0.00001;){let O1=M1?M1[0]+M1[1]:1,q1=Z1-Math.floor((Z1+0.0000001)/O1)*O1,h1=!M1||q1<M1[0]-0.0000001,p1=M1?Math.min(K1.d,Z1-q1+(h1?M1[0]:O1)):K1.d;if(h1){let K2=j1(p,K1,(Z1-p.d)/(K1.d-p.d)),V2=j1(p,K1,(p1-p.d)/(K1.d-p.d)),t1=[[K2,-1],[K2,1],[V2,1],[V2,-1]].map(([R2,U1])=>{let G1=X1(R2,F+U1*O/2,null);return G1[1]+=b,G1});$1(J,...t1,E1,d)}Z1=p1}}}function F1(J,N,F,O,R){let b=new j2.Vector3(...N),d=new j2.Vector3(...F),M1=d.clone().sub(b).normalize(),E1=new j2.Vector3().crossVectors(M1,Math.abs(M1.y)>0.9?new j2.Vector3(1,0,0):new j2.Vector3(0,1,0)).normalize().multiplyScalar(O/2),A1=new j2.Vector3().crossVectors(M1,E1).normalize().multiplyScalar(O/2),p=(q1)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([h1,p1])=>q1.clone().addScaledVector(E1,h1).addScaledVector(A1,p1).toArray()),K1=p(b),Z1=p(d),O1=C8(R);for(let q1=0;q1<4;q1++)$1(J,K1[q1],K1[(q1+1)%4],Z1[(q1+1)%4],Z1[q1],O1);$1(J,...Z1,O1)}let o1=new DataView(m);for(let J=0;J<o1.byteLength;J+=14){let N=o1.getUint16(J+12,!0),F=[0,4,8].map((O)=>J1(o1.getInt16(J+O,!0)/16,o1.getInt16(J+O+2,!0)/16,0.032));e(D,...F,C8(N===1?A5:N===4?"#a09b90":w6),N)}let d1=new DataView(C);for(let J=0;J<d1.byteLength;J+=40){if(d1.getUint8(J+39))continue;let N=[0,12,24].map((F)=>[0,4,8].map((O)=>d1.getFloat32(J+F+O,!0)));e(D,...N,[36,37,38].map((F)=>d1.getUint8(J+F)/255))}function W2(J,N){let F=1;while(F<J.length-1&&J[F].d<N)F++;let O=J[F-1],R=J[F];return j1(O,R,j2.MathUtils.clamp((N-O.d)/(R.d-O.d),0,1))}function y1(J,N,F=0){let O=w3[J];w1(D,N,F,O.width,O.color||a8,O.lift??0.158,0,O.pattern)}function W1(J,N,F){for(let[O,R]of I5(N1(J,1),W2,N,F))w1(D,N1(O,1),0,R,"#dedbcc",0.162)}function x(J,N,F){let O=j2.ShapeUtils.triangulateShape(J.map(([R,b])=>new j2.Vector2(R,b)),[]);for(let R of O)e(D,...R.map((b)=>J1(...J[b],F)),C8(N))}let Y1=B.sections,L1=(J)=>B.openings.some(([N,F])=>J>=N&&J<=F);function P1(J,N,F){return J1(J,N,F)}function x1(J,N){if(N<Y1[0][0]||N>Y1.at(-1)[0])return!1;let F=Math.min(Y1.length-1,Math.round((N-Y1[0][0])/2));return J>=Y1[F][1]-0.45&&J<=Y1[F][3]+0.45}function u1(J,N){let F=J.findIndex((d)=>d[0]>=N);if(F<=0)return F===0?J[0]:J.at(-1);let O=J[F-1],R=J[F],b=(N-O[0])/(R[0]-O[0]);return O.map((d,M1)=>d+(R[M1]-d)*b)}let t=B.junction.verges;for(let J=1;J<Y1.length;J++){let[N,F,,O]=Y1[J-1],[R,b,,d]=Y1[J];if(N<t[0][0]||R>t.at(-1)[0]||L1((N+R)/2))continue;let[,M1,E1]=u1(t,N),[,A1,p]=u1(t,R);for(let[K1,Z1,O1,q1]of[[M1,F,b,A1],[O,E1,p,d]])$1(D,J1(K1,N,0.052),J1(Z1,N,0.052),J1(O1,R,0.052),J1(q1,R,0.052),C8("#9a958b"),2)}for(let J of B.sides){let N=N1(J.points,1.7),F=J.kind==="footway",O=J.kind==="cycleway";w1(D,N,0,F?2.45:O?3.1:4.4,F?"#9c968c":O?"#878883":A5,0.067,F?2:1)}for(let J=1;J<Y1.length;J++){let[N,F,O,R]=Y1[J-1],[b,d,M1,E1]=Y1[J],A1=(p,K1,Z1,O1,q1,h1,p1)=>{let K2=Math.max(1,Math.ceil(Math.max(Math.abs(K1-p),Math.abs(Z1-O1))/2));for(let V2=0;V2<K2;V2++){let t1=V2/K2,R2=(V2+1)/K2;$1(D,P1(p+(K1-p)*t1,N,q1),P1(p+(K1-p)*R2,N,q1),P1(O1+(Z1-O1)*R2,b,q1),P1(O1+(Z1-O1)*t1,b,q1),C8(h1),p1)}};if(A1(F,O,M1,d,0.09,"#767875",1),A1(O,R,E1,M1,0.09,"#777975",1),!L1((N+b)/2))A1(O-0.22,O+0.22,M1+0.22,M1-0.22,0.16,"#c2baa1",0),A1(F-0.16,F+0.1,d+0.1,d-0.16,0.12,"#a8a596",0),A1(R-0.1,R+0.16,E1+0.16,E1-0.1,0.12,"#a8a596",0);if(J%28===0&&!L1(N))for(let[p,K1]of[[(F+O)/2,1],[(O+R)/2,-1]]){let Z1=(q1,h1)=>J1(p+h1,N+K1*q1,0.18),O1=C8("#afd6d9");$1(V,Z1(-1.9,-0.18),Z1(-1.9,0.18),Z1(0.3,0.18),Z1(0.3,-0.18),O1),e(V,Z1(0.3,-0.72),Z1(0.3,0.72),Z1(2,0),O1)}}for(let J of B.markings)if(J.type==="crosswalk")W1(J.points,J.depth,J.axis);else if(J.type==="arrow")x(Z0(J),a8,0.16);else y1(J.type,N1(J.points,1.4));let v1={profile:N1,atDistance:W2,flat:J1,crossing:W1,polygon:x,link:(J,N,F,O)=>w1(D,N1(J,1.8),0,N,F,0.068,O),stroke:(J,N)=>y1(J,N1(N,1.4)),beam:(J,N,F,O)=>F1(D,J,N,F,O),quad:(J,N,F,O,R)=>$1(D,J,N,F,O,C8(R)),band:(J,N,F,O,R,b,d)=>{let M1=Math.max(1,Math.ceil(Math.max(Math.hypot(N[0]-J[0],N[1]-J[1]),Math.hypot(F[0]-O[0],F[1]-O[1]))/2)),E1=(A1,p,K1)=>J1(A1[0]+(p[0]-A1[0])*K1/M1,A1[1]+(p[1]-A1[1])*K1/M1,b);for(let A1=0;A1<M1;A1++)$1(D,E1(J,N,A1),E1(J,N,A1+1),E1(O,F,A1+1),E1(O,F,A1),C8(R),d)},guideArrow:(J,N)=>{let F=Z0({center:J,direction:N,length:3.6,movement:"through"}),O=j2.ShapeUtils.triangulateShape(F.map(([R,b])=>new j2.Vector2(R,b)),[]);for(let R of O)e(V,...R.map((b)=>J1(...F[b],0.18)),C8("#afd6d9"))}};U5(E.citySections,v1),D5(E.campusStreets,v1);function m1(J,N){return E.citySections.some((F)=>{let[O,R]=F.axis==="x"?[J,N]:[N,J];if(O<F.sections[0][0]||O>F.sections.at(-1)[0])return!1;let[,b,,,d]=u1(F.sections,O);return R>=b-1&&R<=d+1&&F.crossingStations.some((M1)=>Math.abs(M1-O)<9)})}for(let{p:J,axis:N,width:F}of E.crossings){let[O,R]=J,[b,d]=N,M1=-d,E1=b;if(x1(O,R)||m1(O,R))continue;W1([[O-M1*F/2,R-E1*F/2],[O+M1*F/2,R+E1*F/2]],3.3)}for(let J of E.imagePaint.filter((N)=>!x1(...N.points[0])))w1(D,N1(J.points),0,J.width,J.color,0.121);for(let[,J]of E.curbs){let N=N1(J,1);for(let F=1;F<N.length;F++){let O=N[F-1],R=N[F];F1(D,[O.x,U(O.x,O.z)+0.12,O.z],[R.x,U(R.x,R.z)+0.12,R.z],0.145,"#bab6a6")}}let C1=[];for(let{p:J,axis:N,width:F}of E.signals){if(C1.some((A1)=>Math.hypot(A1[0]-J[0],A1[1]-J[1])<9))continue;C1.push(J);let[O,R]=N,b=J[1]+O*(F/2+0.8),d=J[0]-R*(F/2+0.8);if(x1(...J)){let[,A1,,p]=u1(Y1,b);d=R>0?A1-0.7:p+0.7}let M1=U(d,b);F1(D,[d,M1,b],[d,M1+4.5,b],0.14,g3);let E1=[d+R*2.8,M1+4.35,b-O*2.8];F1(D,[d,M1+4.35,b],E1,0.13,g3),F1(D,[E1[0],E1[1]-0.72,E1[2]],E1,0.3,"#404845");for(let A1=0;A1<3;A1++){let p=[E1[0]-O*0.17,E1[1]-0.13-0.23*A1,E1[2]-R*0.17];F1(D,p,[p[0]-O*0.05,p[1],p[2]-R*0.05],0.13,["#ad7465","#a79764","#688b75"][A1])}}let J2=new Map,c=(J)=>J.join(",");for(let J of E.bridges.filter((N)=>N.part==="span")){let N=Math.max(...J.points.map(([F,O])=>U(F,O)))+5.15;for(let F of J.points)J2.set(c(F),N)}for(let J of E.bridges){let N=J.part==="stairs",F=J.points,O=N1(F,N?0.38:1.4);if(!O.length)continue;let R=O.at(-1).d,b=J2.get(c(F[0]))??U(...F[0])+5.15,d=U(...F.at(-1))+0.1,M1=Math.max(1,Math.round((b-d)/0.155)),E1=(p)=>N?b+(d-b)*Math.round(p/R*M1)/M1:b,A1=-10;for(let p=0;p<O.length;p++){let K1=O[p],Z1=E1(K1.d);if(p){let O1=O[p-1],q1=E1(O1.d),h1=C8("#aea99b"),p1=J.width/2,K2=X1(O1,-p1,q1),V2=X1(O1,p1,q1),t1=X1(K1,p1,q1),R2=X1(K1,-p1,q1);if($1(D,K2,V2,t1,R2,h1),N&&q1!==Z1)$1(D,R2,t1,X1(K1,p1,Z1),X1(K1,-p1,Z1),C8("#877f70"));for(let U1 of[-1,1]){let G1=U1*p1;$1(D,X1(O1,G1,q1),X1(K1,G1,q1),X1(K1,G1,Z1-0.38),X1(O1,G1,q1-0.38),C8("#837d70"));for(let M2 of[0.52,1.08])F1(D,X1(O1,G1,q1+M2),X1(K1,G1,Z1+M2),0.078,g3)}}if(K1.d-A1>=2.05||p===O.length-1){for(let O1 of[-1,1])F1(D,X1(K1,O1*J.width/2,Z1),X1(K1,O1*J.width/2,Z1+1.08),0.086,g3);A1=K1.d}}if(!N)for(let p of[O[0],O.at(-1)])F1(D,[p.x,U(p.x,p.z),p.z],[p.x,b-0.38,p.z],0.6,"#959184")}for(let[J,N]of E.sportsPaint)w1(Q,N1(N,1.65),0,J,a8,0.082);for(let[J,N,F,O]of E.goals){let R=U((J[0]+N[0])/2,(J[1]+N[1])/2)+0.055,b=(d,M1,E1=0)=>[d[0]-F[0]*E1,R+M1,d[1]-F[1]*E1];for(let d of[J,N])F1(Q,b(d,0),b(d,O),0.1,a8),F1(Q,b(d,O),b(d,O*0.77,1.1),0.07,a8),F1(Q,b(d,O*0.77,1.1),b(d,0,1.5),0.07,a8);F1(Q,b(J,O),b(N,O),0.1,a8),F1(Q,b(J,O*0.77,1.1),b(N,O*0.77,1.1),0.07,a8)}let K=new Map;for(let J of G.values()){if(!K.has(J.group))K.set(J.group,[]);K.get(J.group).push({position:J.p,tint:J.c,surface:J.k})}for(let[J,N]of K)y.push(T3(J,D1,N,{position:3,tint:3,surface:1}));for(let J of y)J.setWide(r);for(let J of[D,Q])J.traverse((N)=>{if(N.isMesh)N.renderOrder=S3});G.clear(),Y()}return f}import*as U3 from"three";function E5($,Z,Y,M,E,B,W){let H=window.CAMPUS,I=[],U=new U3.Vector3,D=null;function Q(C){if(!W||C.button>0)return;D={id:C.currentTarget.dataset.id,x:C.clientX,y:C.clientY,pointer:C.pointerId},W.dispatchEvent(new PointerEvent("pointerdown",C)),C.preventDefault()}addEventListener("pointerup",(C)=>{if(!D||C.pointerId!==D.pointer)return;let{id:e,x:J1,y:$1}=D;if(D=null,e&&Math.hypot(C.clientX-J1,C.clientY-$1)<6)setTimeout(()=>E(e))},!0),addEventListener("pointercancel",()=>{D=null});let V=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function G(C){let e=Z.get(C.id);if(e){let $1=C.campus==="thu"&&C.point;return new U3.Vector3($1?$1[0]:e.origin[0],e.bounds[4]+1.3,$1?$1[1]:e.origin[2])}let J1=C.point;if(!J1){let $1=(C.x-H.screenOrigin[0])/2.1213203436,D1=(C.y-H.screenOrigin[1])/1.0606601718;J1=[($1+D1)/2,(D1-$1)/2]}return new U3.Vector3(J1[0],M.height(...J1)+0.5,J1[1])}let L={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},q=Object.fromEntries(Object.entries(L).filter(([,C])=>C)),k=new Map;for(let C of $.values()){let e=G(C);if(!Number.isFinite(e.x)||!Number.isFinite(e.z))continue;let J1=V.indexOf(C.district);k.set(C.id,{id:C.id,name:C.name,short:q[C.id],district:C.district,pt:e,rank:Y.has(C.id)||C.major?-1:J1<0?6:J1,known:!["未命名","待核","未核名","地图单体"].some(($1)=>C.name.includes($1)),source:C.source,title:[C.name,...C.aliases||[]].join(" · ")})}let j=new Map,A=new Map,P=(C,e)=>Math.floor(C/30)+","+Math.floor(e/30);for(let C of k.values()){let e=P(C.pt.x,C.pt.z);if(!A.has(e))A.set(e,[]);A.get(e).push(C)}for(let C of k.values()){let e=Math.floor(C.pt.x/30),J1=Math.floor(C.pt.z/30);for(let $1=-1;$1<=1;$1++)for(let D1=-1;D1<=1;D1++)for(let N1 of A.get(e+$1+","+(J1+D1))||[]){if(N1===C||C.name.length<2||N1.name.length<2||!(C.name.includes(N1.name)||N1.name.includes(C.name)))continue;if((C.pt.x-N1.pt.x)**2+(C.pt.z-N1.pt.z)**2>900)continue;if(!j.has(C.id))j.set(C.id,[]);j.get(C.id).push(N1.id)}}let z=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],w=[...k.values()].sort((C,e)=>C.rank-e.rank),g=z.map(([C,e])=>k.has(C)?{...k.get(C),name:e||k.get(C).name,priority:!0}:null).filter(Boolean),S=new Set(g.map((C)=>C.id)),n=w.filter((C)=>$.get(C.id)?.major&&!S.has(C.id)),y=420,r={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},a=[...k.values()].filter((C)=>C.known&&((C.id in L)||(C.district in r))&&!S.has(C.id)&&C.name.length>=2&&C.name.length<=12).map((C)=>({...C,weight:C.id in L?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(C.name)?0.8:r[C.district]})),f=M.info.labels.map(([C,e,J1])=>({pt:new U3.Vector3(C,J1-M.info.datum+0.12,e),n:J1,name:J1+" m"})),l=M.info.laser.map(([C,e,J1,$1,D1,N1,X1])=>({pt:new U3.Vector3(C,M.height(C,e)+0.3,e),name:J1.toFixed(2)+" m · "+$1,title:D1+" · "+N1+" · "+X1}));function m(C,e,J1,$1,D1){let{clientWidth:N1,clientHeight:X1}=e,j1=D1.density==="major",w1=[],F1=new Set,o1=new Set,d1=0,W2=N1<600,y1=N1<600?12:28,W1=N1<600?42:55;function x(t,v1,m1=!1){if(!t)return;if(U.copy(t.pt),D1.flat&&v1==="name")U.y=M.height(U.x,U.z)+0.5;if(U.project(C),U.z<-1||U.z>1||Math.abs(U.x)>1||U.y<-1||!m1&&U.y>1)return;let C1=v1==="minor";if(C1)v1="name";let J2=C1?W2?10:12:v1==="name"?W2?10.5:13:v1==="zone"?12:6.5,c=v1==="name"?m1?18:6:16,K=(U.x+1)*N1/2,J=m1?Math.max(40,(1-U.y)*X1/2):(1-U.y)*X1/2,N=(t.name.length*J2+c)/2;if(K<N||K>N1-N||J<23||J>X1-8)return;if(!m1&&j1&&v1==="name"&&(J<Math.min(80,X1*0.16)||J>X1-Math.min(95,X1*0.12)))return;let F=C1?6:j1?y1:4,O=C1?26:j1?W1:25;if(!m1&&(F1.has(t.name)||j.get(t.id)?.some((A1)=>o1.has(A1))||w1.some(([A1,p,K1])=>Math.abs(A1-K)<K1+N+F&&Math.abs(p-J)<O)))return;let R=I[d1];if(!R)R=document.createElement("button"),R.type="button",R.onpointerdown=Q,R.onclick=(A1)=>{if((!W||A1.detail===0)&&R.dataset.id)E(R.dataset.id)},I.push(R),B.append(R);if(d1++,R.hidden)R.hidden=!1;let b=v1==="name"?"marker"+(t.id===$1?" selected":C1?" minor":""):"height-label "+v1;if(R.className!==b)R.className=b;if(R.textContent!==t.name)R.textContent=t.name;let d=t.title||t.name,M1=t.id||"",E1=v1==="name"?0:-1;if(R.title!==d)R.title=d;if(R.dataset.id!==M1)R.dataset.id=M1;if(R.tabIndex!==E1)R.tabIndex=E1;if(R.style.translate=Math.round(K)+"px "+Math.round(J)+"px",w1.push([K,J,N]),v1==="name"){if(F1.add(t.name),t.id)o1.add(t.id)}}let Y1=D1.density!=="none";if(Y1&&D1.zones)for(let t of D1.zones)x(t,"zone");if(Y1){let t=k.get($1),v1=D1.focusPin?.id===$1?D1.focusPin.pt:null,m1=t&&D1.top?.($1);x(t&&v1?{...t,pt:v1}:t&&m1>t.pt.y-1.3?{...t,pt:t.pt.clone().setY(m1+1.3)}:t,"name",!0)}if(D1.laser)for(let t of l)x(t,"laser");if(D1.contours){for(let t of f)if(t.n%D1.interval===0)x(t,"contour")}let L1=Z.get($1)?.bounds||$.get($1)?.bounds,P1=L1?(t)=>t.x>L1[0]-4&&t.x<L1[3]+4&&t.z>L1[2]-4&&t.z<L1[5]+4:()=>!1,x1=w;if(D1.density==="major"){for(let t of n)U.copy(t.pt).project(C),t.distance=U.x**2+U.y**2;x1=[...g,...n.sort((t,v1)=>t.distance-v1.distance)]}let u1=Math.max(4,Math.min(10,Math.round(N1*X1/60000)+1));if(Y1)for(let t of x1){if(D1.density==="major"&&F1.size>=u1)break;if(!t.known||t.id===$1||P1(t.pt)||!t.priority&&(J1>680&&t.rank>4||J1>350&&t.rank>7))continue;x(t,"name")}if(Y1&&D1.density==="major"&&J1<y){let t=J1*1.3,v1=D1.center?.x??0,m1=D1.center?.z??0,C1=[];for(let K of a){if(J1>260&&K.weight>0.3||Math.abs(K.pt.x-v1)>t||Math.abs(K.pt.z-m1)>t||o1.has(K.id)||K.id===$1||P1(K.pt))continue;if(U.copy(K.pt).project(C),Math.abs(U.x)>0.92||Math.abs(U.y)>0.92)continue;C1.push([K.weight+Math.hypot(U.x,U.y*0.8),K])}C1.sort((K,J)=>K[0]-J[0]);let J2=N1<600?5:9,c=0;for(let[,K]of C1){if(c>=J2)break;let J=d1;if(x(K.short?{...K,name:K.short}:K,"minor"),d1>J)c++}}for(let t=d1;t<I.length;t++)if(!I[t].hidden)I[t].hidden=!0}return{render:m,anchor:G}}import{Controls as g6,MOUSE as I3,Quaternion as P5,Spherical as O5,TOUCH as D3,Vector2 as f8,Vector3 as m8,Plane as x6,Ray as v6,MathUtils as b6}from"three";var F5={type:"change"},Y0={type:"start"},R5={type:"end"},x3=new v6,C5=new x6,f6=Math.cos(70*b6.DEG2RAD),r2=new m8,A8=2*Math.PI,z2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},K0=0.000001;class Q0 extends g6{constructor($,Z=null){super($,Z);if(this.state=z2.NONE,this.enabled=!0,this.target=new m8,this.cursor=new m8,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:I3.ROTATE,MIDDLE:I3.DOLLY,RIGHT:I3.PAN},this.touches={ONE:D3.ROTATE,TWO:D3.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new m8,this._lastQuaternion=new P5,this._lastTargetPosition=new m8,this._quat=new P5().setFromUnitVectors($.up,new m8(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new O5,this._sphericalDelta=new O5,this._scale=1,this._panOffset=new m8,this._rotateStart=new f8,this._rotateEnd=new f8,this._rotateDelta=new f8,this._panStart=new f8,this._panEnd=new f8,this._panDelta=new f8,this._dollyStart=new f8,this._dollyEnd=new f8,this._dollyDelta=new f8,this._dollyDirection=new m8,this._mouse=new f8,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=u6.bind(this),this._onPointerDown=y6.bind(this),this._onPointerUp=h6.bind(this),this._onContextMenu=n6.bind(this),this._onMouseWheel=c6.bind(this),this._onKeyDown=d6.bind(this),this._onTouchStart=l6.bind(this),this._onTouchMove=o6.bind(this),this._onMouseDown=p6.bind(this),this._onMouseMove=m6.bind(this),this._interceptControlDown=i6.bind(this),this._interceptControlUp=s6.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(F5),this.update(),this.state=z2.NONE}update($=null){let Z=this.object.position;if(r2.copy(Z).sub(this.target),r2.applyQuaternion(this._quat),this._spherical.setFromVector3(r2),this.autoRotate&&this.state===z2.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let Y=this.minAzimuthAngle,M=this.maxAzimuthAngle;if(isFinite(Y)&&isFinite(M)){if(Y<-Math.PI)Y+=A8;else if(Y>Math.PI)Y-=A8;if(M<-Math.PI)M+=A8;else if(M>Math.PI)M-=A8;if(Y<=M)this._spherical.theta=Math.max(Y,Math.min(M,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(Y+M)/2?Math.max(Y,this._spherical.theta):Math.min(M,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let E=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let B=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),E=B!=this._spherical.radius}if(r2.setFromSpherical(this._spherical),r2.applyQuaternion(this._quatInverse),Z.copy(this.target).add(r2),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let B=null;if(this.object.isPerspectiveCamera){let W=r2.length();B=this._clampDistance(W*this._scale);let H=W-B;this.object.position.addScaledVector(this._dollyDirection,H),this.object.updateMatrixWorld(),E=!!H}else if(this.object.isOrthographicCamera){let W=new m8(this._mouse.x,this._mouse.y,0);W.unproject(this.object);let H=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),E=H!==this.object.zoom;let I=new m8(this._mouse.x,this._mouse.y,0);I.unproject(this.object),this.object.position.sub(I).add(W),this.object.updateMatrixWorld(),B=r2.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(B!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(B).add(this.object.position);else if(x3.origin.copy(this.object.position),x3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(x3.direction))<f6)this.object.lookAt(this.target);else C5.setFromNormalAndCoplanarPoint(this.object.up,this.target),x3.intersectPlane(C5,this.target)}else if(this.object.isOrthographicCamera){let B=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),B!==this.object.zoom)this.object.updateProjectionMatrix(),E=!0}if(this._scale=1,this._performCursorZoom=!1,E||this._lastPosition.distanceToSquared(this.object.position)>K0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>K0||this._lastTargetPosition.distanceToSquared(this.target)>K0)return this.dispatchEvent(F5),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return A8/60*this.autoRotateSpeed*$;else return A8/60/60*this.autoRotateSpeed}_getZoomScale($){let Z=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*Z)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,Z){r2.setFromMatrixColumn(Z,0),r2.multiplyScalar(-$),this._panOffset.add(r2)}_panUp($,Z){if(this.screenSpacePanning===!0)r2.setFromMatrixColumn(Z,1);else r2.setFromMatrixColumn(Z,0),r2.crossVectors(this.object.up,r2);r2.multiplyScalar($),this._panOffset.add(r2)}_pan($,Z){let Y=this.domElement;if(this.object.isPerspectiveCamera){let M=this.object.position;r2.copy(M).sub(this.target);let E=r2.length();E*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*E/Y.clientHeight,this.object.matrix),this._panUp(2*Z*E/Y.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/Y.clientWidth,this.object.matrix),this._panUp(Z*(this.object.top-this.object.bottom)/this.object.zoom/Y.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,Z){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let Y=this.domElement.getBoundingClientRect(),M=$-Y.left,E=Z-Y.top,B=Y.width,W=Y.height;this._mouse.x=M/B*2-1,this._mouse.y=-(E/W)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Z=this.domElement;this._rotateLeft(A8*this._rotateDelta.x/Z.clientHeight),this._rotateUp(A8*this._rotateDelta.y/Z.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let Z=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(A8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);Z=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-A8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);Z=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(A8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);Z=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-A8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);Z=!0;break}if(Z)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let Z=this._getSecondPointerPosition($),Y=0.5*($.pageX+Z.x),M=0.5*($.pageY+Z.y);this._rotateStart.set(Y,M)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let Z=this._getSecondPointerPosition($),Y=0.5*($.pageX+Z.x),M=0.5*($.pageY+Z.y);this._panStart.set(Y,M)}}_handleTouchStartDolly($){let Z=this._getSecondPointerPosition($),Y=$.pageX-Z.x,M=$.pageY-Z.y,E=Math.sqrt(Y*Y+M*M);this._dollyStart.set(0,E)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let Y=this._getSecondPointerPosition($),M=0.5*($.pageX+Y.x),E=0.5*($.pageY+Y.y);this._rotateEnd.set(M,E)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Z=this.domElement;this._rotateLeft(A8*this._rotateDelta.x/Z.clientHeight),this._rotateUp(A8*this._rotateDelta.y/Z.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let Z=this._getSecondPointerPosition($),Y=0.5*($.pageX+Z.x),M=0.5*($.pageY+Z.y);this._panEnd.set(Y,M)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let Z=this._getSecondPointerPosition($),Y=$.pageX-Z.x,M=$.pageY-Z.y,E=Math.sqrt(Y*Y+M*M);this._dollyEnd.set(0,E),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let B=($.pageX+Z.x)*0.5,W=($.pageY+Z.y)*0.5;this._updateZoomParameters(B,W)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let Z=0;Z<this._pointers.length;Z++)if(this._pointers[Z]==$.pointerId){this._pointers.splice(Z,1);return}}_isTrackingPointer($){for(let Z=0;Z<this._pointers.length;Z++)if(this._pointers[Z]==$.pointerId)return!0;return!1}_trackPointer($){let Z=this._pointerPositions[$.pointerId];if(Z===void 0)Z=new f8,this._pointerPositions[$.pointerId]=Z;Z.set($.pageX,$.pageY)}_getSecondPointerPosition($){let Z=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[Z]}_customWheelEvent($){let Z=$.deltaMode,Y={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(Z){case 1:Y.deltaY*=16;break;case 2:Y.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)Y.deltaY*=10;return Y}}function y6($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function u6($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function h6($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(R5),this.state=z2.NONE;break;case 1:let Z=this._pointers[0],Y=this._pointerPositions[Z];this._onTouchStart({pointerId:Z,pageX:Y.x,pageY:Y.y});break}}function p6($){let Z;switch($.button){case 0:Z=this.mouseButtons.LEFT;break;case 1:Z=this.mouseButtons.MIDDLE;break;case 2:Z=this.mouseButtons.RIGHT;break;default:Z=-1}switch(Z){case I3.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=z2.DOLLY;break;case I3.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=z2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=z2.ROTATE}break;case I3.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=z2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=z2.PAN}break;default:this.state=z2.NONE}if(this.state!==z2.NONE)this.dispatchEvent(Y0)}function m6($){switch(this.state){case z2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case z2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case z2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function c6($){if(this.enabled===!1||this.enableZoom===!1||this.state!==z2.NONE)return;$.preventDefault(),this.dispatchEvent(Y0),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(R5)}function d6($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function l6($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case D3.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=z2.TOUCH_ROTATE;break;case D3.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=z2.TOUCH_PAN;break;default:this.state=z2.NONE}break;case 2:switch(this.touches.TWO){case D3.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=z2.TOUCH_DOLLY_PAN;break;case D3.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=z2.TOUCH_DOLLY_ROTATE;break;default:this.state=z2.NONE}break;default:this.state=z2.NONE}if(this.state!==z2.NONE)this.dispatchEvent(Y0)}function o6($){switch(this._trackPointer($),this.state){case z2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case z2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case z2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case z2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=z2.NONE}}function n6($){if(this.enabled===!1)return;$.preventDefault()}function i6($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function s6($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as H1 from"three";import*as H8 from"three";function q5($,Z,Y,M,E){let B=!1,W=null,H=0,I=new H8.Box3;for(let U of Z.models)if(U.signs)I.expandByPoint(new H8.Vector3(...U.bounds.slice(0,3))),I.expandByPoint(new H8.Vector3(...U.bounds.slice(3)));return function(D){let Q=Z.signTexture;if(!Q||W||B||Date.now()<H||!D.intersectsBox(I))return;B=!0,e2(Y+Q.file+"?v="+Z.geometryRevision,{priority:"low"}).then((V)=>{V.anisotropy=8;let G=[],L=[];for(let j of Z.models){let A=j.signs;if(!A)continue;for(let P=0;P<A.length;P+=5){for(let z=0;z<3;z++)G.push(j.origin[z]+A[P+z]/64);L.push(A[P+3]/(16*Q.size[0]),A[P+4]/(16*Q.size[1]))}}let q=new H8.BufferGeometry;q.setAttribute("position",new H8.Float32BufferAttribute(G,3)),q.setAttribute("uv",new H8.Float32BufferAttribute(L,2));let k=new H8.ShaderMaterial({uniforms:{...M,lettering:{value:V}},side:H8.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
          varying vec2 coord; varying vec3 world;
          void main(){coord=uv;world=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
        `,fragmentShader:`
          ${t2}
          varying vec2 coord; varying vec3 world; uniform sampler2D lettering;
          void main(){
            vec4 ink=texture2D(lettering,coord);
            if(ink.a<.38)discard;
            vec3 normal=normalize(cross(dFdx(world),dFdy(world)));
            gl_FragColor=vec4(sceneLight(ink.rgb,world,normal,.0,.55,.12),1.);
          }
        `});W=new H8.Mesh(q,k),h8(W,()=>{$.add(W),E()})},()=>{B=!1,H=Date.now()+5000})}}function T5($,Z,Y,M,E){let B=null,W=null,H=null,I,U=[],D=new Map;function Q(L){for(let q of L)M(q)}function V(){clearTimeout(I),H?.terminate(),H=null,Q(U),U=[]}function G(L){if(L!==null&&Date.now()<(D.get(L)||0))L=null;if(L===W)return;if(V(),W=L,B)Q(B.meshes),B=null;if(L===null)return;I=setTimeout(()=>{let q=$[L],k=q.parts,j=0;H=new Worker("orbit-worker.js");let A=()=>{D.set(L,Date.now()+30000),V(),W=null,E()};function P(){let[z,w]=k[j];H.postMessage({key:L,url:"art/3d/parts/"+q.file+"-"+z+".bin.gz"+Z,roofs:!0,groups:[[{index:L,origin:q.origin,offset:0,count:w,retint:q.retint}]]})}H.onerror=A,H.onmessage=({data:z})=>{if(z.error){A();return}if(z.batch){let w=Y(z.batch);w.visible=!1,U.push(w)}if(z.done&&++j===k.length){B={index:L,meshes:U},U=[],H.terminate(),H=null;for(let w of B.meshes)w.visible=!0;E()}else if(z.done)P()},P()},180)}return{update:G,showing:(L)=>B?.index===L,requested:()=>W,meshes:()=>B?.meshes||[]}}import*as j8 from"three";var S5={},B0=6,j5=14;function v3(){return 0}function H0($){let Z=(Y)=>{let M=v3(Y)>0;if(M==="FACADES"in $.defines)return;if(M)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};Z(o2.tier),$8(Z)}function r6($,Z){let Y=S5[Z.includes("tsinghua")?"thu":"pku"]||{},M=new Float32Array($.length*B0*4);for(let[B,W]of $.entries()){let H=Y[W.id];if(!H)continue;let I=B*B0*4,U=H.ent||[],D=U[0]||[0,0,-1,0],Q=U[1]||[0,0,-1,0];M.set([W.bounds[1],H.fh,H.g,H.st],I),M.set([H.wall[0]/255,H.wall[1]/255,H.wall[2]/255,H.sty+16*(H.flat||0)],I+4),M.set([H.w[0],H.w[1],H.w[2],H.w[3]],I+8),M.set([H.frame[0]/255,H.frame[1]/255,H.frame[2]/255,H.px],I+12),M.set([H.pz,D[0],D[1],D[2]*8+D[3]],I+16);let V=H.base?(H.base[0]>>3<<10|H.base[1]>>3<<5|H.base[2]>>3)*4+(H.bs||1):0;M.set([Q[0],Q[1],Q[2]*8+Q[3],V],I+20)}let E=new j8.DataTexture(M,B0,$.length,j8.RGBAFormat,j8.FloatType);return E.needsUpdate=!0,E}function z5($,Z){let Y={facadeTex:{value:r6($,Z)},facadeLevel:{value:v3(o2.tier)}};return $8((M)=>{Y.facadeLevel.value=v3(M)}),Y}var k5=`
flat varying float fOwner;
void facadeFetch(float owner,float count){fOwner=owner;}`,w5=`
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
  if(facadeLevel<.5 || abs(n.y)>.5 || sw==${j5}.)return f;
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
}`;function g5($,Z,Y){let E=(S5[Y.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!E||!E.ent||v3(o2.tier)===0)return null;let B=[],W=[],H=[0.8,0.79,0.76],I=[0.7,0.69,0.66];function U(Q,V,G,L,q,k,j){let A=[[Q,V,G],[L,V,G],[L,q,G],[Q,q,G],[Q,V,k],[L,V,k],[L,q,k],[Q,q,k]],P=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[z,w,g,S]of P)for(let n of[z,w,g,z,g,S])B.push(...A[n]),W.push(j[0]*255,j[1]*255,j[2]*255,j5)}for(let[Q,V,G,L]of E.ent){let S=function(n,y,r,a,f,l,m){let C=[Q+j*n+q*r,Q+j*y+q*r,Q+j*y+q*a,Q+j*n+q*a],e=[V+A*n+k*r,V+A*y+k*r,V+A*y+k*a,V+A*n+k*a];U(Math.min(...C),f,Math.min(...e),Math.max(...C),l,Math.max(...e),m)},q=G===0?1:G===1?-1:0,k=G===3?1:G===4?-1:0,j=k,A=-q,P=$.bounds[1],z=L/2+0.7,w=L>3?2.2:1.6,g=Math.min(E.g-0.25,3.05);if(S(-z,z,-0.4,w,P+g-0.22,P+g,H),L>3)S(-z+0.15,-z+0.4,w-0.35,w-0.1,P,P+g-0.22,I),S(z-0.4,z-0.15,w-0.35,w-0.1,P,P+g-0.22,I);for(let n=0;n<3;n++)S(-z+0.2-n*0.12,z-0.2+n*0.12,-0.3,0.5+(n+1)*0.32,P-0.02,P+0.38-n*0.12,I)}let D=new j8.BufferGeometry;return D.setAttribute("position",new j8.BufferAttribute(new Float32Array(B),3)),D.setAttribute("tint",new j8.BufferAttribute(new Uint8Array(W),4,!0)),D.setAttribute("owner",new j8.BufferAttribute(new Uint16Array(B.length/3).fill(Z),1)),D.computeBoundingSphere(),D.computeBoundingBox(),D}import*as z8 from"three";function x5($,Z){let Y=1/0,M=1/0,E=1/0,B=-1/0,W=-1/0,H=-1/0;for(let I=0;I<Z.length;I+=3){let U=Z[I],D=Z[I+1],Q=Z[I+2];if(U<Y)Y=U;if(U>B)B=U;if(D<M)M=D;if(D>W)W=D;if(Q<E)E=Q;if(Q>H)H=Q}if(!(Y<=B)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new z8.Box3(new z8.Vector3(Y,M,E),new z8.Vector3(B,W,H)),$.boundingSphere=new z8.Sphere(new z8.Vector3((Y+B)/2,(M+W)/2,(E+H)/2),Math.hypot(B-Y,W-M,H-E)/2)}function v5($){let Z=1/0,Y=1/0,M=1/0,E=-1/0,B=-1/0,W=-1/0;for(let H=0;H<$.length;H+=3){let I=$[H],U=$[H+1],D=$[H+2];if(I<Z)Z=I;if(I>E)E=I;if(U<Y)Y=U;if(U>B)B=U;if(D<M)M=D;if(D>W)W=D}return Z<=E?new z8.Box3(new z8.Vector3(Z,Y,M),new z8.Vector3(E,B,W)):new z8.Box3}import*as f1 from"three";var a6=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],t6=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],e6=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],$7=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class N0 extends Error{}var F3=null;function J7(){if(F3)return F3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};F3=class{constructor(Y){this.real=Y,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let Z=F3.prototype;for(let Y of e6)if(Y in $)Z[Y]=function(...M){this.ops.push(1,Y,M)};for(let Y of a6)if(Y in $)Z[Y]=function(...M){if(this.ops.push(1,Y,M),this.mirror[Y](...M),Y==="save")this.stack.push({...this.state});else if(Y==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let Y of t6)if(Y in $)Z[Y]=function(...M){return this.real[Y](...M)};for(let Y of $7)if(Y in $)Object.defineProperty(Z,Y,{get(){return Y in this.state?this.state[Y]:this.real[Y]},set(M){this.state[Y]=M,this.ops.push(0,Y,M)}});for(let Y of Object.getOwnPropertyNames($))if(!(Y in Z)&&typeof Object.getOwnPropertyDescriptor($,Y).value==="function")Z[Y]=()=>{throw new N0(Y)};return F3}var b3=null;function b5($,Z,Y){let M=J7();if(!b3){let B=document.createElement("canvas");B.width=B.height=1,b3=B.getContext("2d")}b3.setTransform($.getTransform());let E=new M($);E.mirror=b3;try{Z(E,...Y)}catch(B){if(B instanceof N0)return null;throw B}return E.ops}function f5($,Z,Y,M){let E=Y;while(E<Z.length){let B=Math.min(Z.length,E+1536);for(;E<B;E+=3)if(Z[E]===0)$[Z[E+1]]=Z[E+2];else $[Z[E+1]](...Z[E+2]);if(performance.now()>=M)break}return E}var i8=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62,phone:{extent:50,low:0.3}},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-xkxmn6vg.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-yqvtsezy.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:0.04,phone:{extent:124}},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-n3nmqw6z.js")},{id:"pku-wusi",view:{azimuth:40,tilt:30,extent:135,look:[264.4,632.3],phone:{azimuth:0,tilt:40,extent:215,low:0,look:[262,630]}},campus:"pku",replaces:[],place:"relation/20442151",at:[264.4,632.3],radius:60},{id:"pku-weiming-lake",view:{azimuth:-111,tilt:28,extent:220},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0,extent:36,low:0.32,phone:{extent:36,low:0.08}},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-96fvzf35.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-caa3r8m7.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:118,tilt:21,extent:44,low:0.18,look:[454.3,136],phone:{azimuth:118,extent:38,low:0.35,look:[454.3,127]}},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-aywcmeym.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-vgafjnt2.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-wmbs6ta9.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-h0dv8c0q.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-xmecfg8x.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-91j68rg2.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-nfzdcb74.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-8w7vhk6h.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-f8k38kna.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-r6sdncex.js")},{id:"pku-sanjiaodi",view:{azimuth:-30,extent:32,phone:{extent:36,low:0.32}},campus:"pku",replaces:[],place:"way/1100981978",at:[30.2,444.6],radius:16,load:()=>import("./sanjiaodi-k3dbsty2.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-f46ce4aj.js")},{id:"pku-jingyuan-lawn",view:{azimuth:40,tilt:34,extent:135,phone:{azimuth:70,tilt:36,extent:150,low:0,look:[-200,180]}},campus:"pku",replaces:[],place:"way/226703004",at:[-163.6,176],radius:60},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-wq5rz6a6.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-wq5rz6a6.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-wq5rz6a6.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-wq5rz6a6.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-wq5rz6a6.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-wq5rz6a6.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-100,tilt:14,low:0.05,phone:{azimuth:-90,tilt:20,extent:80,low:0.3,roof:0},extent:46,front:[228,178],wall:22.5,roof:0.25},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-1sfsxtzx.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-qv4jg5dm.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-q62m398r.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-2f2mg2hy.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-9t66bk9m.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-477p3jf6.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-477p3jf6.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-477p3jf6.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-477p3jf6.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-kk7gs9ga.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-kk7gs9ga.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-cyz8heq9.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-rt7a526d.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-k5qhh3nz.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-xwyye3vp.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-07hdebnt.js")},{id:"pku-nongyuan",view:{azimuth:135,tilt:16,extent:30,low:0.3,front:[212,457],phone:{tilt:22,extent:75,low:0.35}},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-0h32y2es.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-zyb54d4k.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-xg5djzz0.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-9c1gbsd7.js")},{id:"pku-dorms28",view:{azimuth:90,tilt:16,extent:50,low:0.3,phone:{azimuth:65,tilt:24,extent:66,low:0.28,look:[19.7,542.4]}},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-606ycfty.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-42f7y8za.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-qda7ztdz.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-sh5tcp8w.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-4bxag0ph.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-s2qh4e53.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-s2qh4e53.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-s2qh4e53.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-canteen",view:{azimuth:90,tilt:18,extent:30,low:0.3,front:[29.2,310.5],phone:{tilt:24,extent:80,low:0.35}},campus:"pku",replaces:[],at:[11.6,307.2],radius:24,clip:{model:"way/446944417",boxes:[[26.7,0,304.8,31,9,317]]},load:()=>import("./yannan-canteen-4q84cq81.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-23wvsb9h.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-23wvsb9h.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-23wvsb9h.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-23wvsb9h.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-23wvsb9h.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-23wvsb9h.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-n9a3hx1f.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-n9a3hx1f.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-n9a3hx1f.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-n9a3hx1f.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-guanghua",view:{azimuth:50,tilt:28,extent:45,low:0.3,front:[281.5,-306.3],look:[288,-311],phone:{extent:100,low:0.1,look:[276,-314]}},campus:"pku",replaces:["way/240825567"],at:[300,-300],radius:60,load:()=>import("./guanghua-bmqt16f4.js")},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-mxtjmtbg.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0,look:[1218.5,-866.3],extent:24,low:0,phone:{look:[1218.5,-866.3]}},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-2mmmh2bh.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-mqcq13h6.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997],phone:{extent:140,low:0.32}},campus:"thu",replaces:["way/83805067","way/1337329588"],load:()=>import("./xuetang-18zc65mp.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-bc6pbftk.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-xqfha6jf.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-zmafgw3c.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90,phone:{extent:60,low:0.2}},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-zzm8yn7f.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-vy8ddsrz.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-p8vrp0g3.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-dh1h2brj.js")},{id:"thu-old-library",view:{azimuth:-35,tilt:14,extent:60,low:0.3,front:[1280,-1274],phone:{tilt:20,extent:80,low:0.25}},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-db3nwr8d.js")},{id:"thu-new-xuetang",view:{azimuth:-90,tilt:14,extent:64,low:0.35,front:[1613.5,-926],wall:17,roof:0.3,near:45,phone:{azimuth:-65,tilt:26,extent:160,low:0.12,roof:0}},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-xvezrqp5.js")},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-kws5vkpm.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-jwf7zdv9.js")},{id:"thu-zijing",view:{azimuth:20,phone:{azimuth:15,tilt:28,extent:140,low:0.35,look:[1515.6,-1935.8]}},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-9qffk8x8.js")},{id:"thu-guanchou",view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:0.25,phone:{azimuth:45,extent:58,low:0.2}},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-6jac0qyg.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-99yr7vtw.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-3r96gy1d.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-92yrr9h5.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-ypjbwrfn.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-w0qdfpad.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-vg4yfbk1.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-agcz4fnm.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-87zbvdrf.js")},{id:"thu-qingfenyuan",view:{azimuth:-90,tilt:25,extent:36,low:0.08,front:[1518.6,-1410],wall:15.4,roof:0.25,phone:{extent:85,low:0.25,roof:0}},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-eg5gwkrk.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-bnzceayh.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-bnzceayh.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-bnzceayh.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:-40,tilt:22,extent:75,low:0.3,front:[1650.8,-1015.4],phone:{tilt:26,extent:120,low:0.35}},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-53h5k58y.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-dz290sbv.js")},{id:"thu-zijing-field",view:{azimuth:15,tilt:28,extent:150,look:[1640,-1880],phone:{tilt:26,extent:150,low:0.3,look:[1640,-1940]}},campus:"thu",replaces:[],place:"way/32954864",at:[1651.4,-1851.1],radius:60},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-zrr5xvae.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-4rqhfppk.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-s6kg9239.js")},{id:"thu-lingling-pavilion",view:{azimuth:0},campus:"thu",replaces:["way/1070554929"],load:()=>import("./lingling-pavilion-d4e1yhq0.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-erc9cscn.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-erc9cscn.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-cqma8dta.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-2gasf9kj.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-xeg6xrbh.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-zfn6dsp0.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-qdmetapp.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:0.36,phone:{extent:60,low:0.3}},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-535sbghx.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-p9r8gy4e.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-sn3ba42k.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-1veb9ypk.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-g6pwczhn.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-jkwn9dqq.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-depsps8v.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-7ddr9y68.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-8vct54f8.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-x5gw9qh9.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-15x2dq89.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-kaprnsea.js")}],W0=[8000,20000,40000],u5=[[453.4,134.8,7]];function M0($){let Z=i8.find((Y)=>Y.view&&(Y.replaces.includes($)||Y.place===$||Y.clip?.model===$));return Z?{tilt:25,...Z.view}:null}function y5($={}){let Z={...I1,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new f1.Vector3(...p5($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},landmarkFade:$.fade||{value:new f1.Vector2(0,1)},flood:{value:new f1.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)},groundLevel:{value:$.ground??-1e4},planSide:{value:$.planSide??0},fineTo:{value:new f1.Vector4(...$.fine?.to||[1,1,1],$.fine?.width||0.1)}},Y={};if($.fine)Y.FINE=1;if($.flat)Y.FLAT=1;if($.batch)Y.BATCH=1;if($.vine)Y.VINE=1;if($.lawn)Y.LAWN=1;if($.roofTiles)Y.ROOF_TILES=1;return new f1.ShaderMaterial({uniforms:Z,vertexColors:!0,side:$.side??f1.FrontSide,defines:Y,vertexShader:`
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
      ${t2}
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
      }`})}var V0=new WeakMap;function h5($){if(V0.has($))return V0.get($);let Z=$.image,Y=Math.max(8,Math.min(256,Z?.width||0,Z?.height||0)),M=()=>[1,1,1,1];try{let E=document.createElement("canvas");E.width=E.height=Y;let B=E.getContext("2d",{willReadFrequently:!0});B.drawImage(Z,0,0,Y,Y);let W=B.getImageData(0,0,Y,Y).data,H=new Float64Array((Y+1)*(Y+1)*4);for(let D=0;D<Y;D++)for(let Q=0;Q<Y;Q++)for(let V=0;V<4;V++){let G=((D+1)*(Y+1)+Q+1)*4+V;H[G]=W[(D*Y+Q)*4+V]/255+H[G-4]+H[G-(Y+1)*4]-H[G-(Y+1)*4-4]}let I=(D,Q,V,G,L)=>{let q=(V-D)*(G-Q);for(let k=0;k<4;k++)L[k]+=H[(G*(Y+1)+V)*4+k]-H[(Q*(Y+1)+V)*4+k]-H[(G*(Y+1)+D)*4+k]+H[(Q*(Y+1)+D)*4+k];return q},U=(D,Q)=>{if(Q-D>=1)return[[0,Y]];let V=D-Math.floor(D),G=V+(Q-D),L=Math.floor(V*Y),q=Math.max(L+1,Math.ceil(G*Y));return q<=Y?[[L,q]]:[[L,Y],[0,q-Y]]};M=(D,Q,V,G)=>{let L=[0,0,0,0],q=0;if($.flipY){let k=1-G;G=1-Q,Q=k}for(let[k,j]of U(D,V))for(let[A,P]of U(Q,G))q+=I(k,A,j,P,L);return L.map((k)=>k/Math.max(1,q))}}catch{}return V0.set($,M),M}function Z7($,Z){let Y=[],M=[],E=[],B=[];$.updateMatrixWorld(!0);let W=new f1.Vector3;return $.traverse((H)=>{if(!H.isMesh)return;let I=H.geometry.index?H.geometry.toNonIndexed():H.geometry,U=H.material.uniforms||{},D=I.attributes.position,Q=I.attributes.color,V=I.attributes.uv,G=U.hasMap?.value>0.5?U.map.value:null,L=G?h5(G):null,q=U.tintColor?.value||{x:1,y:1,z:1},k=U.glow?.value||0,j=U.flood?.value;for(let A=0;A+2<D.count;A+=3){let P=[1,1,1,1];if(L&&V){let z=[V.getX(A),V.getX(A+1),V.getX(A+2)],w=[V.getY(A),V.getY(A+1),V.getY(A+2)];P=L(Math.min(...z),Math.min(...w),Math.max(...z)+0.0001,Math.max(...w)+0.0001)}for(let z=A;z<A+3;z++){W.fromBufferAttribute(D,z).applyMatrix4(H.matrixWorld),Y.push(W.x,W.y,W.z);let w=Q?Q.getX(z):1,g=Q?Q.getY(z):1,S=Q?Q.getZ(z):1;M.push(w*q.x*P[0],g*q.y*P[1],S*q.z*P[2]);let n=j?.x>0?j.x*Math.exp(-Math.max(0,W.y-j.y)/j.z)*(0.3*w*q.x*P[0]+0.59*g*q.y*P[1]+0.11*S*q.z*P[2])*1.1:0;E.push(k*(1-P[3])+n),B.push(Z)}}}),{pos:Y,col:M,glow:E,slots:B}}function p5($){let Z=typeof $==="string"?parseInt($.slice(1),16):$;return[(Z>>16&255)/255,(Z>>8&255)/255,(Z&255)/255]}function X7($,Z){let Y=[],M=0;for(let Q of $){let V=Q.geometry;if(V.index)V=V.toNonIndexed();if(Q.matrix)V=V.clone().applyMatrix4(Q.matrix);if(!V.attributes.normal)V.computeVertexNormals();let G=V.attributes.position.array,L=V.attributes.normal.array,q=V.attributes.uv?.array,k=G.length/3;if(Q.uv){let[j,A,P,z]=Q.uv,w=new Float32Array(k*2);for(let g=0;g<k;g++){let S=q?Math.min(1,Math.max(0,q[2*g])):0.5,n=q?Math.min(1,Math.max(0,q[2*g+1])):0.5;w[2*g]=j+S*P,w[2*g+1]=A+(1-n)*z}q=w}Y.push({part:Q,p:G,n:L,uv:q,count:k}),M+=k}let E=new Float32Array(M*3),B=new Float32Array(M*3),W=new Float32Array(M*3),H=new Float32Array(M*2),I=0;for(let{part:Q,p:V,n:G,uv:L,count:q}of Y){if(E.set(V,I*3),B.set(G.length===V.length?G:G.subarray(0,V.length),I*3),Q.colors)W.set(Q.colors.length>q*3?Q.colors.slice(0,q*3):Q.colors,I*3);else{let[k,j,A]=p5(Q.color??16777215);for(let P=I*3,z=(I+q)*3;P<z;P+=3)W[P]=k,W[P+1]=j,W[P+2]=A}if(L)H.set(L.length>q*2?L.subarray(0,q*2):L,I*2);I+=q}let U=new f1.BufferGeometry;U.setAttribute("position",new f1.BufferAttribute(E,3)),U.setAttribute("normal",new f1.BufferAttribute(B,3)),U.setAttribute("color",new f1.BufferAttribute(W,3)),U.setAttribute("uv",new f1.BufferAttribute(H,2)),U.computeBoundingSphere(),U.computeBoundingBox();let D=new f1.Mesh(U,Z);return D.layers.enable(2),D}function K7($){let Z=0;return $.traverse((Y)=>{if(Y.isMesh){let M=Y.geometry;Z+=(M.index?M.index.count:M.attributes.position.count)/3}}),Z}function c8($){$.traverse((Z)=>{if(Z.geometry)Z.geometry.dispose();let Y=Array.isArray(Z.material)?Z.material:Z.material?[Z.material]:[];for(let M of Y){for(let E of Object.keys(M.uniforms||{}))if(E==="map"&&M.uniforms.map.value)M.uniforms.map.value.dispose();M.dispose()}})}function m5($,Z,Y,M,E=()=>{}){let B=0,W=()=>{clearTimeout(B),B=setTimeout(E,300)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},motion(){},pick(){},top(){return null},dispose(){}};let H=new f1.Group;H.name="landmarks",$.add(H);let I=new f1.Frustum,U=new f1.Matrix4,D=[];for(let K of i8){if(!K.load)continue;let J=Z.find((d)=>d.campus===K.campus);if(!J)continue;let N=K.replaces.map((d)=>J.models.find((M1)=>M1.id===d)).filter(Boolean);if(K.replaces.length&&!N.length)continue;let F=K.clip&&J.models.find((d)=>d.id===K.clip.model);if(K.clip&&!F)continue;if(F&&!N.length)N.push(F);let O=new f1.Box3;if(N.length&&!K.at)for(let d of N)O.expandByPoint(new f1.Vector3(...d.bounds.slice(0,3))),O.expandByPoint(new f1.Vector3(...d.bounds.slice(3)));else{let[d,M1]=K.at,E1=Y(d,M1),A1=K.radius;O.set(new f1.Vector3(d-A1,E1-1,M1-A1),new f1.Vector3(d+A1,E1+A1*1.5,M1+A1))}let R=N[0],b=R?{origin:R.origin,bounds:R.bounds,ground:R.bounds[1],center:{x:(R.bounds[0]+R.bounds[3])/2,z:(R.bounds[2]+R.bounds[5])/2},size:{x:R.bounds[3]-R.bounds[0],y:R.bounds[4]-R.bounds[1],z:R.bounds[5]-R.bounds[2]}}:{origin:[K.at[0],Y(...K.at),K.at[1]],bounds:O.min.toArray().concat(O.max.toArray()),ground:Y(...K.at),center:{x:K.at[0],z:K.at[1]},size:{x:K.radius*2,y:K.radius*1.5,z:K.radius*2}};D.push({spec:K,region:J,anchor:b,box:O,size:O.getSize(new f1.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:D.length,baked:null})}let Q=Math.max(1,D.length),V=new Uint8Array(Q).fill(255),G=new f1.DataTexture(V,Q,1,f1.RedFormat,f1.UnsignedByteType);G.needsUpdate=!0;let L=y5({batch:!0,flat:!0,side:f1.DoubleSide,snow:0.8,wet:0.4,hidden:G,hiddenCount:Q}),q=new Map,k=!1;function j(K,J){return A(K,J?1:0)}function A(K,J){return z(K,J>=1?255:Math.round(Math.max(0,J)*127))}function P(K,J){return z(K,J<=0?255:J>=1?0:128+Math.round(J*126))}function z(K,J){if(V[K.slot]===J)return!1;return V[K.slot]=J,G.needsUpdate=!0,!0}function w(){for(let K of D)if(K.target==="far"&&K.shown!=="far"&&(K.shown!==null||!K.hidden)&&y(K))f(K,"far")}let g=260,S=new Set,n=0,y=(K)=>{let J=q.get(K.spec.campus);return Boolean(K.baked&&J?.mesh&&!J.dirty&&J.mesh.parent)};function r(K){let J=S.delete(K);K.fade=null;let N=K.built.get("prev");if(N&&K.shown!=="prev")K.built.delete("prev"),H.remove(N),c8(N),J=!0;for(let[F,O]of K.built){let R=F===K.shown,b=O.userData.fade?.value;if(O.visible!==R||b&&(b.x!==0||b.y!==1))J=!0;O.visible=R,b?.set(0,1)}return j(K,K.shown!=="far")||J}function a(K){n=0;for(let J of S){let N=J.fade;N.elapsed=(N.elapsed||0)+(N.last===void 0?0:Math.min(50,Math.max(0,K-N.last))),N.last=K;let F=Math.min(1,N.elapsed/N.duration);if(F>=1){if(r(J),J.clipAfter)J.clipAfter=!1,F1(J);if(N.voxels)W();continue}if(N.voxels){let R=N.voxels!=="near";for(let[b,d]of J.built)if(d.visible=b===N.to,b===N.to)d.userData.fade?.value.set(...R?[0,F]:[1-F,1]);if(N.to!=="far")j(J,!0);else if(R)P(J,F);else A(J,1-F);continue}let O=N.to==="far"?1-F:F;for(let[R,b]of J.built){let d=R===N.to?!0:R===N.from?!1:null;if(b.visible=d!==null,d!==null)b.userData.fade?.value.set(...d===(N.to!=="far")?[0,O]:[O,1])}if(N.to==="far"||N.from==="far")A(J,O);else j(J,!0)}if(M(),S.size)n=requestAnimationFrame(a)}function f(K,J){if(K.fade?.to===J)return;let N=K.fade?K.fade.to:K.shown;if(N===null&&K.hidden&&V[K.slot]===0&&y(K))N="far";let F=K.fade?r(K):!1,O=J==="far"?y(K):K.built.has(J),R=N!==null&&(N==="far"?y(K):K.built.has(N));if(J==="far"&&!O&&R){if(F)M();return}if(J==="far"&&!O&&N===null&&!K.hidden){if(F)M();return}if(N===null&&O&&l(K,J))return;if(K.shown=J,N===J||!O||!R){if(r(K)||F)M();return}if(K.fade={from:N,to:J,start:performance.now(),duration:g},S.add(K),!n)n=requestAnimationFrame(a)}function l(K,J){if(K.hidden&&(K.spec.replaces.length||K.spec.clip))return!1;let N=K.region.architecture,F=new Set(K.spec.replaces.map((b)=>N.level(b))),O=!K.spec.replaces.length||K.spec.clip?"none":F.size===1?[...F][0]:null;if(!O){if(K.voxelTries=(K.voxelTries||0)+1,K.voxelTries>4)return!1;for(let b of K.spec.replaces)if(N.level(b)==="near")N.yieldTo(b);return clearTimeout(K.voxelTimer),K.voxelTimer=setTimeout(()=>{if(K.shown===null&&K.target===J&&!K.fade)f(K,J)},g+80),!0}K.voxelTries=0;let R=g;if(K.spec.clip)K.clipAfter=!0;else{for(let b of K.spec.replaces)N.replace(b,!0,R);K.hidden=!0}if(K.shown=J,K.fade={from:null,to:J,start:performance.now(),duration:R,voxels:O},S.add(K),!n)n=requestAnimationFrame(a);return W(),!0}function m(){k=!1;for(let[K,J]of q){if(!J.dirty)continue;J.dirty=!1;let N=D.filter((p)=>p.spec.campus===K&&p.baked),F=N.reduce((p,K1)=>p+K1.baked.slots.length,0),O=new Float32Array(F*3),R=new Float32Array(F*3),b=new Float32Array(F),d=new Float32Array(F),M1=0;for(let p of N)O.set(p.baked.pos,M1*3),R.set(p.baked.col,M1*3),b.set(p.baked.glow,M1),d.set(p.baked.slots,M1),M1+=p.baked.slots.length;let E1=new f1.BufferGeometry;E1.setAttribute("position",new f1.BufferAttribute(O,3)),E1.setAttribute("color",new f1.BufferAttribute(R,3)),E1.setAttribute("glowAmount",new f1.BufferAttribute(b,1)),E1.setAttribute("slot",new f1.BufferAttribute(d,1)),E1.setAttribute("normal",new f1.BufferAttribute(new Float32Array(F*3),3)),E1.setAttribute("uv",new f1.BufferAttribute(new Float32Array(F*2),2));let A1=new f1.Box3;for(let p of N)A1.union(p.baked.box);if(E1.boundingBox=A1,E1.boundingSphere=A1.isEmpty()?new f1.Sphere:A1.getBoundingSphere(new f1.Sphere),J.mesh)J.mesh.geometry.dispose(),J.mesh.geometry=E1;else{J.mesh=new f1.Mesh(E1,L),J.mesh.renderOrder=p8,J.mesh.layers.enable(2),J.mesh.userData.batch=K,J.mesh.frustumCulled=!0;let p=J.mesh;h8(p,()=>{H.add(p),w(),W(),M()})}}w(),W(),M()}function C(K,J){let N=Z7(J,K.slot);return N.box=v5(N.pos),N.textureSize=E2().textureSize,c8(J),N}function e(K,J){K.baked=J?C(K,J):K.prebaked,K.prebaked=null;let N=q.get(K.spec.campus)||{mesh:null,dirty:!1};if(q.set(K.spec.campus,N),N.dirty=!0,!k)k=!0,setTimeout(m,120)}function J1(K,J,N=!1){let O=E2().textureSize,R=[];return R.fade={value:new f1.Vector2(0,1)},{THREE:f1,detail:J,budget:W0[J],anchor:K.anchor,ground:Y,textureSize:O,paints:R,material:(b)=>y5({fade:R.fade,ground:K.anchor.ground,planSide:Math.min(K.anchor.size.x,K.anchor.size.z),...K.spec.floodlit?{flood:{strength:K.spec.floodlit,base:K.anchor.ground,reach:K.spec.floodReach}}:{},...b}),merge:X7,dispose:c8,canvas(b,d,M1){let E1=Math.min(1,O/Math.max(b,d)),A1=document.createElement("canvas");A1.width=Math.max(1,Math.round(b*E1)),A1.height=Math.max(1,Math.round(d*E1));let p=A1.getContext("2d",N?{willReadFrequently:!0}:void 0);p.scale(E1,E1);for(let Z1 of[M1].flat())R.push({c:p,draw:Z1,args:[b,d]});let K1=new f1.CanvasTexture(A1);return R.textures=[...R.textures||[],K1],K1.flipY=!1,K1.anisotropy=4,K1.wrapS=K1.wrapT=f1.RepeatWrapping,K1}}}let $1=null;function D1(K,J,N=!1){let F=N?"far":J,O=E2().textureSize,R=K.prebuilt.get(F);if(R){if(K.prebuilt.delete(F),R.textureSize===O)return R.object;c8(R.object)}if($1)return null;try{let b=J1(K,J,N),d=K.module.build(b);d.userData.fade=b.paints.fade;let M1=K7(d);if(M1>W0[J])console.warn("Landmark",K.spec.id,"detail",J,"uses",M1,"triangles (budget",W0[J]+")");let E1=[...b.paints];if(N)for(let A1 of b.paints.textures||[])E1.push(()=>h5(A1));if(!E1.length)return d;return $1={entry:K,key:F,object:d,steps:E1,textures:b.paints.textures||[],textureSize:O,bake:N},null}catch(b){return console.error("Landmark",K.spec.id,b),K.failed=Date.now()+60000,null}}function N1(K=8){let J=$1,N=performance.now(),F=N+K;try{do{if(J.ops){if(J.at=f5(J.ops.c,J.ops.list,J.at,F),J.at<J.ops.list.length)break;J.ops=null;continue}if(performance.now()>Math.max(N+3,F-5))break;let O=J.steps.shift();if(typeof O==="function"){O();continue}let R=b5(O.c,O.draw,O.args);if(R)J.ops={c:O.c,list:R},J.at=0;else O.draw(O.c,...O.args)}while((J.steps.length||J.ops)&&performance.now()<F)}catch(O){return console.error("Landmark",J.entry.spec.id,O),J.entry.failed=Date.now()+60000,$1=null,c8(J.object),!0}if(J.steps.length||J.ops)return!1;for(let O of J.textures)O.needsUpdate=!0;return $1=null,J.entry.prebuilt.set(J.key,{object:J.object,textureSize:J.textureSize}),!0}let X1=(K)=>K.prebaked?.textureSize===E2().textureSize,j1=(K,J,N)=>{let F=E2().textureSize;if(N)return K.baked?.textureSize===F;return(K.pending.get(J)||K.built.get(J))?.userData.textureSize===F};function w1(K,J,N){let F=N?"far":J;if(K.target=F,K.shown===F&&j1(K,J,N))return;if(N){if(!j1(K,0,!0))if(X1(K))e(K,null);else{let O=D1(K,0,!0);if(!O)return;e(K,O)}f(K,"far")}else if(!j1(K,J,!1)){let O=E2().textureSize,R=D1(K,J);if(!R)return;if(R.userData.textureSize=O,R.name=K.spec.id,R.traverse((b)=>{if(b.isMesh){if(!b.userData.noShadow)b.layers.enable(2);if(b.userData.landmark=K,!b.material.transparent)b.renderOrder=p8}}),K.pending.set(J,R),h8(R,()=>{if(K.pending.get(J)!==R){c8(R);return}K.pending.delete(J);let b=K.built.get(J);if(b&&K.target!==J&&(K.shown===J||K.fade?.from===J||K.fade?.to===J)){c8(R);return}if(b){if(K.fade)r(K);if(K.shown===J&&K.target===J){let d=K.built.get("prev");if(d)H.remove(d),c8(d);K.built.set("prev",b),K.shown="prev"}else H.remove(b),c8(b)}if(K.built.set(J,R),R.visible=!1,H.add(R),K.target===J){if(b&&K.shown===J)K.shown=null;f(K,J),F1(K)}W(),M()}),K.shown===null&&!K.baked)return;if(K.shown===null)f(K,"far")}else f(K,J);F1(K)}function F1(K){if(K.hidden||K.shown===null||K.clipAfter)return;K.hidden=!0;for(let J of K.spec.replaces)K.region.architecture.replace(J,!0);if(K.spec.clip){let J=K.anchor.ground;K.clipBoxes??=K.spec.clip.boxes.map(([N,F,O,R,b,d])=>[N,F+J,O,R,b+J,d]),K.region.architecture.clip(K.spec.clip.model,K.clipBoxes,!0)}W()}let o1=new Map,d1=0,W2=!1,y1=0,W1=250,x=new f1.Matrix4,Y1=0,L1=()=>W2&&performance.now()-y1<W1,P1=globalThis.requestIdleCallback?(K)=>requestIdleCallback(K,{timeout:250}):(K)=>setTimeout(K,30);function x1(K){if(d1=0,$1){let N=!L1()&&K?.timeRemaining?Math.min(40,Math.max(8,K.timeRemaining())):8;if(N1(N)){if(C1)J2(...C1)}if(!d1&&($1||o1.size||!u1))d1=P1(x1);return}let J=null;for(let[N,F]of o1)if(!J||F.priority>J[1].priority)J=[N,F];if(!J){if(!W2&&t())d1=P1(x1);return}if(L1()&&!J[0].prebuilt.has(J[1].far?"far":J[1].detail)&&!j1(J[0],J[1].detail,J[1].far)&&!(J[1].far&&X1(J[0]))){d1=setTimeout(x1,Math.max(40,W1-(performance.now()-y1)));return}if(o1.delete(J[0]),w1(J[0],J[1].detail,J[1].far),o1.size||$1||!u1)d1=P1(x1)}let u1=!1;function t(){if(u1||!C1)return!1;let K=E2().textureSize,J=C1[0].position,N=null,F=1/0;for(let R of D){if(R.loading||Date.now()<R.failed||R.baked?.textureSize===K||R.prebaked?.textureSize===K)continue;let b=R.box.distanceToPoint(J);if(b<F)F=b,N=R}if(!N)return u1=!0,!1;if(!N.module)return N.loading=!0,N.spec.load().then((R)=>{if(N.module=R.default,N.loading=!1,!d1)d1=P1(x1)}).catch((R)=>{N.loading=!1,N.failed=Date.now()+30000,console.warn("Landmark module",N.spec.id,R)}),!0;let O=D1(N,0,!0);if(O)N.prebaked=C(N,O);return!0}function v1(K,J,N,F){if(j1(K,J,N)||N&&X1(K)){o1.delete(K),w1(K,J,N);return}if(K.shown===null&&K.hidden&&!K.fade){let O=[...K.built.keys()].filter((b)=>b!=="prev").sort((b,d)=>Math.abs(b-J)-Math.abs(d-J)),R=N&&y(K)?"far":O.length?O[0]:y(K)?"far":null;if(R!==null)K.target=R,f(K,R)}if(o1.set(K,{detail:J,far:N,priority:F}),!d1)d1=P1(x1)}function m1(K){if(K.shown===null)return;K.target=null;let J=S.delete(K);K.fade=null;for(let N of K.built.values())J||=N.visible,N.visible=!1,N.userData.fade?.value.set(0,1);if(K.baked)J=j(K,!1)||J;if(K.shown=null,J)M()}let C1=null;function J2(K,J,N){if(C1=[K,J,N],!x.equals(K.matrixWorld)||K.zoom!==Y1)x.copy(K.matrixWorld),Y1=K.zoom,y1=performance.now();U.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),I.setFromProjectionMatrix(U);let F=E2();for(let O of D){if(!I.intersectsBox(O.box)){o1.delete(O),m1(O);continue}let R=O.size*J.clientHeight/N,b=O.target??O.shown,d=b!==null&&b!=="far",M1=R<=(d?132:140),E1=Math.min(F.landmarkDetail,R>(b===2?496:520)?2:R>(d?132:140)?1:0);if(O.module){v1(O,E1,M1,R);continue}if(O.loading||Date.now()<O.failed)continue;O.loading=!0,O.spec.load().then((A1)=>{if(O.module=A1.default,O.loading=!1,C1)J2(...C1)}).catch((A1)=>{O.loading=!1,O.failed=Date.now()+30000,console.warn("Landmark module",O.spec.id,A1)})}if(!d1&&!W2&&!u1)d1=P1(x1)}$8(()=>{let K=E2();u1=!1;for(let J of D){for(let[N,F]of J.built)if(N>K.landmarkDetail){if(H.remove(F),c8(F),J.built.delete(N),J.shown===N)J.shown=null}for(let N of J.pending.keys())if(N>K.landmarkDetail)J.pending.delete(N)}if(C1)J2(...C1)});let c=new WeakMap;return{update:J2,motion(K){if(W2=K,!K&&!d1&&(o1.size||$1||!u1))d1=P1(x1)},bakes(){return{done:u1,prebaked:D.filter((K)=>K.prebaked).length,baked:D.filter((K)=>K.baked).length,total:D.length,queued:o1.size,painting:Boolean($1)}},state(){let K=C1;if(!K)return[];return D.filter((J)=>I.intersectsBox(J.box)).map((J)=>({id:J.spec.id,shown:J.shown,pixels:Math.round(J.size*K[1].clientHeight/K[2]),queued:o1.has(J),built:[...J.built.keys()],painting:$1?.entry===J,hidden:J.hidden,batch:V[J.slot],fade:J.fade&&[J.fade.from,J.fade.to,J.fade.voxels||""].join(">"),levels:J.spec.replaces.map((N)=>J.region.architecture.level?.(N)).join(","),target:J.target,prebaked:Boolean(J.prebaked)}))},top(K){let J=D.find((F)=>F.spec.place===K||F.spec.replaces.includes(K)||F.spec.clip?.model===K),N=J&&[...J.built.values()].find((F)=>F.visible);if(!N)return null;if(!c.has(N))c.set(N,new f1.Box3().setFromObject(N).max.y);return c.get(N)},pick(K){let J=K.intersectObjects(H.children.filter((N)=>N.visible),!0);for(let N of J){let F=N.object.userData.landmark;if(N.object.userData.batch){if(F=D[N.object.geometry.attributes.slot.getX(N.face.a)],!F||V[F.slot])continue}if(!F)continue;let O=F.spec.place||F.spec.replaces[0]||F.spec.clip?.model;if(O)return{id:O,distance:N.distance}}},group:H}}import*as l1 from"three";var c5=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1208.2,-705.8],[1209.8,-488.2],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];var G0=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],A3=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],d5=800,f3=p8+0.25,l5=globalThis.requestIdleCallback?($)=>requestIdleCallback($,{timeout:200}):($)=>setTimeout($,16),L8={...I1,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1},treeShadowSpan:{value:320},treeForce:{value:-1}},y3=1.3,o5=Math.log(1.15),U0=`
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
    float cards=treeForce<0.?1.-smoothstep(c,c*${y3},span):treeForce;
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
}`,D0=`
${t2}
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
}`;async function Q7($){let Z=await u2("art/3d/"+$,{read:"blob"});return new Response(Z.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function B7($,Z,Y){let M=Z.templates[Y],B=M.vertexCount,W=M.vertexOffset*16,H=new DataView($),I=new Float32Array(B*3),U=new Int8Array(B*3),D=new Uint16Array(B*2),Q=new Uint8Array(B),V=new Uint8Array(B),G=new Uint8Array(B);for(let q=0;q<B;q++){let k=W+q*16;for(let j=0;j<3;j++)I[3*q+j]=H.getInt16(k+2*j,!0)/64,U[3*q+j]=H.getInt8(k+6+j);Q[q]=H.getUint8(k+9),D[2*q]=H.getUint16(k+10,!0),D[2*q+1]=H.getUint16(k+12,!0),V[q]=H.getUint8(k+14),G[q]=H.getUint8(k+15)}let L=new l1.BufferGeometry;return L.setAttribute("position",new l1.BufferAttribute(I,3)),L.setAttribute("normal",new l1.BufferAttribute(U,3,!0)),L.setAttribute("uv",new l1.BufferAttribute(D,2,!0)),L.setAttribute("kind",new l1.BufferAttribute(Q,1)),L.setAttribute("drop",new l1.BufferAttribute(V,1)),L.setAttribute("ao",new l1.BufferAttribute(G,1)),L.setIndex(new l1.BufferAttribute(new Uint16Array($,Z.vertexBytes+M.indexOffset*2,M.indexCount),1)),L}function H7($){let Z=$.attributes.kind.array,Y=$.attributes.position.array,M=$.index.array,E=[],B=[];for(let G=0;G<Z.length;G++)if(Z[G]===2)B.push(G);for(let G=0;G<M.length;G+=3)if(Z[M[G]]===4)E.push(M[G],M[G+1],M[G+2]);if(B.length<8)return null;let W=0,H=0,I=B[0],U=B[0];for(let G of B){if(W+=Y[G*3],H+=Y[G*3+2],Y[G*3+1]>Y[I*3+1])I=G;if(Y[G*3+1]<Y[U*3+1])U=G}W/=B.length,H/=B.length;let D=[,,,,,,].fill(-1),Q=[,,,,,,].fill(-1);for(let G of B){if(G===I||G===U)continue;let L=Y[G*3]-W,q=Y[G*3+2]-H,k=L*L+q*q,j=Math.floor((Math.atan2(q,L)/Math.PI+1)*3)%6;if(k>Q[j])Q[j]=k,D[j]=G}let V=D.filter((G)=>G>=0);if(V.length<3)return null;for(let G=0;G<V.length;G++){let L=V[G],q=V[(G+1)%V.length];E.push(I,L,q,U,q,L)}return E}function N7($,Z,Y){let B=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],W=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],H=[150,170,230,230,170,150],I=[0.5,0.75,0.5,0.6666666666666666],U=[],D=[],Q=[],V=[],G=[],L=[],q=[],k=[];for(let P of $){let z=0,w=Math.abs(Math.sin(P[0][0]*12.9898+P[0][1]*78.233)*43758.5453)%1;for(let g=0;g<P.length;g++){let[S,n]=P[g],[y,r]=P[Math.max(0,g-1)],[a,f]=P[Math.min(P.length-1,g+1)],l=a-y,m=f-r,C=Math.hypot(l,m)||1;if(l/=C,m/=C,g)z+=Math.hypot(S-y,n-r);let e=m,J1=-l,$1=Z(S,n),D1=I[0]+(I[1]-I[0])*Math.abs(z/4%2-1),N1=U.length/3;if(B.forEach(([X1,j1],w1)=>{U.push(S+e*X1,$1+j1,n+J1*X1),D.push(Math.round(e*W[w1][0]*127),Math.round(W[w1][1]*127),Math.round(J1*W[w1][0]*127)),Q.push(Math.round(D1*65535),Math.round((I[2]+(I[3]-I[2])*w1/5)*65535)),V.push(2),G.push(0),L.push(H[w1]),q.push(6,w,1)}),g)for(let X1=0;X1<5;X1++){let j1=N1-6+X1,w1=N1+X1;k.push(j1,w1,j1+1,j1+1,w1,w1+1)}}}let j=new l1.BufferGeometry;j.setAttribute("position",new l1.BufferAttribute(new Float32Array(U),3)),j.setAttribute("normal",new l1.BufferAttribute(new Int8Array(D),3,!0)),j.setAttribute("uv",new l1.BufferAttribute(new Uint16Array(Q),2,!0)),j.setAttribute("kind",new l1.BufferAttribute(new Uint8Array(V),1)),j.setAttribute("drop",new l1.BufferAttribute(new Uint8Array(G),1)),j.setAttribute("ao",new l1.BufferAttribute(new Uint8Array(L),1)),j.setAttribute("treeInfo",new l1.BufferAttribute(new Float32Array(q),3)),j.setIndex(new l1.BufferAttribute(new Uint32Array(k),1)),j.computeBoundingSphere();let A=new l1.Mesh(j,Y);return A.renderOrder=f3,A.layers.enable(3),A}function I0($,Z,Y,M,E,B,W=new Set,H=[]){let I=new l1.Group;$.add(I);let U=new Set(c5.map(([c,K])=>c+","+K)),D=(c)=>u5.some(([K,J,N])=>(c[1]-K)**2+(c[2]-J)**2<N*N),Q=[],V=[];Z.forEach((c,K)=>{if(!U.has(c[1]+","+c[2])&&!D(c)&&!W.has(c))Q.push(c),V.push(Number(E[K])||0)});let G=new Uint8Array(Q.length),L=new Uint8Array(Q.length),q=new l1.ShaderMaterial({uniforms:L8,vertexShader:U0,fragmentShader:D0,side:l1.DoubleSide,defines:{INSTANCED:1,TREE_EQUAL:1},depthFunc:l1.EqualDepth,depthWrite:!1}),k=new l1.ShaderMaterial({uniforms:L8,vertexShader:U0,fragmentShader:D0,side:l1.DoubleSide,defines:{INSTANCED:1,TREE_PREPASS:1},colorWrite:!1}),j=new l1.ShaderMaterial({uniforms:L8,vertexShader:U0,fragmentShader:D0,side:l1.DoubleSide}),A=new l1.Object3D,P=new Map,z=new Map,w=!1,g,S=A3[E2().treeDetail]||A3[2],n=[],y=!1,r=null,a=0,f=null,l=!1,m=()=>!E2().treeDetail;L8.treeClumps.value=m()?0:1;let C=new Set,e=0,J1=0,$1=0,D1=0,N1=new Map,X1=new Float32Array(Q.length),j1=(c)=>Math.abs(Math.round(c[1]*7+c[2]*13))%2,w1=(c)=>Math.abs(Math.sin(c[1]*12.9898+c[2]*78.233)*43758.5453)%1,F1=(c)=>{let[,K,J,N]=c;return A.position.set(K,M(K,J),J),A.rotation.set(0,Math.abs(K*19+J*37)%6.28,0),A.scale.setScalar(N),A.updateMatrix(),A.matrix};function o1(c){let K=V[c];return K===1?5:K===2?7:K===3?4:K===4?2:K===5?9:0}let d1=b8.then(()=>Promise.all([Q7("trees-species.bin.gz"),u2("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((c)=>c.ok?c.json():null).catch(()=>null),F8(()=>e2("art/3d/tree-atlas.webp")),r8()])).then(([c,K,J,N])=>{N.flipY=!1,N.anisotropy=4,N.generateMipmaps=!0,N.minFilter=l1.LinearMipmapLinearFilter,L8.treeAtlas.value=N,L8.treeBark.value=K.barkCells.map((p)=>new l1.Vector4(...p));let F=new Map;Z.forEach((p,K1)=>F.set(p,K1)),Q.forEach((p,K1)=>{let Z1=J?.species?.[F.get(p)];G[K1]=Z1===void 0?o1(K1):parseInt(Z1,36),L[K1]=J?.paint?.[F.get(p)]==="1"?16:0;let O1=J?.scale?.[F.get(p)];if(O1)Q[K1]=[p[0],p[1],p[2],O1]});let O=Q.map((p)=>p[3]).sort((p,K1)=>p-K1),R=O[O.length>>1]||1;Q.forEach((p,K1)=>{let Z1=Math.abs(Math.sin(p[1]*39.3468+p[2]*11.135)*24634.6345)%1;X1[K1]=Math.min(1.1,Math.max(0.93,Math.sqrt(p[3]/R)))*(0.97+0.15*Z1)});let b=new Map,d=(p)=>{if(!b.has(p))b.set(p,B7(c,K,p));return b.get(p)},M1=(p,K1)=>{let Z1=0,O1=0,q1=0,h1=p.map((d2)=>{let b2=d(G0[G[d2]]+(K1?"-farlow-":"-far-")+j1(Q[d2]));return Z1+=b2.attributes.position.count,O1+=b2.index.count,b2.userData.coarse??=H7(b2)||Array.from(b2.index.array),q1+=b2.userData.coarse.length,b2}),p1=new Float32Array(Z1*3),K2=new Int8Array(Z1*3),V2=new Uint16Array(Z1*2),t1=new Uint8Array(Z1),R2=new Uint8Array(Z1),U1=new Uint8Array(Z1),G1=new Float32Array(Z1*3),M2=new Uint32Array(O1),q2=new Uint32Array(q1),p2=new Map,T2=0,U8=0,Y2=0;p.forEach((d2,b2)=>{let Q2=h1[b2],N8=Q2.attributes.position.count,$2=F1(Q[d2]).elements,m2=Q2.attributes.position.array,d8=Q2.attributes.normal.array,_8=G[d2],W8=w1(Q[d2]);for(let f2=0,a1=3*T2;f2<N8;f2++,a1+=3){let J8=m2[3*f2],n2=m2[3*f2+1],R8=m2[3*f2+2];p1[a1]=$2[0]*J8+$2[4]*n2+$2[8]*R8+$2[12],p1[a1+1]=$2[1]*J8+$2[5]*n2+$2[9]*R8+$2[13],p1[a1+2]=$2[2]*J8+$2[6]*n2+$2[10]*R8+$2[14];let k8=d8[3*f2],s=d8[3*f2+1],Q1=d8[3*f2+2],i1=$2[0]*k8+$2[4]*s+$2[8]*Q1,s1=$2[1]*k8+$2[5]*s+$2[9]*Q1,e1=$2[2]*k8+$2[6]*s+$2[10]*Q1,Z2=127/(Math.hypot(i1,s1,e1)||1);K2[a1]=Math.round(i1*Z2),K2[a1+1]=Math.round(s1*Z2),K2[a1+2]=Math.round(e1*Z2),G1[a1]=_8,G1[a1+1]=W8,G1[a1+2]=1}V2.set(Q2.attributes.uv.array,T2*2),t1.set(Q2.attributes.kind.array,T2),R2.set(Q2.attributes.drop.array,T2),U1.set(Q2.attributes.ao.array,T2);for(let f2=0;f2<Q2.index.count;f2++)M2[U8+f2]=Q2.index.array[f2]+T2;for(let f2 of Q2.userData.coarse)q2[Y2++]=f2+T2;p2.set(d2,{start:T2,count:N8,template:Q2}),T2+=N8,U8+=Q2.index.count});let v2=new l1.BufferGeometry;v2.setAttribute("position",new l1.BufferAttribute(p1,3)),v2.setAttribute("normal",new l1.BufferAttribute(K2,3,!0)),v2.setAttribute("uv",new l1.BufferAttribute(V2,2,!0)),v2.setAttribute("kind",new l1.BufferAttribute(t1,1)),v2.setAttribute("drop",new l1.BufferAttribute(R2,1)),v2.setAttribute("ao",new l1.BufferAttribute(U1,1)),v2.setAttribute("treeInfo",new l1.BufferAttribute(G1,3)),v2.setIndex(new l1.BufferAttribute(M2,1));let k2=new l1.Mesh(v2,j);k2.renderOrder=f3,k2.layers.enable(3),k2.userData.full=v2.index,k2.userData.coarse=new l1.BufferAttribute(q2,1),v2.computeBoundingSphere();for(let d2 of p2.values())d2.mesh=k2;return{mesh:k2,refs:p2}},E1=()=>{let p=new Map;return Q.forEach((K1,Z1)=>{let O1=[Math.floor(K1[1]/d5),Math.floor(K1[2]/d5)].join("/");if(!p.has(O1))p.set(O1,[]);p.get(O1).push(Z1)}),[...p.values()]},A1=(p,K1)=>{for(let Z1 of n)I.remove(Z1),Z1.geometry.dispose();n=[],P.clear(),y=K1,r=null;for(let{mesh:Z1,refs:O1}of p){if(l)Z1.geometry.setIndex(Z1.userData.coarse);I.add(Z1),n.push(Z1);for(let[q1,h1]of O1)P.set(q1,h1)}for(let Z1 of W1)W2(Z1,!1);for(let Z1 of C)if(N1.has(Z1))x1(Z1,N1.get(Z1));else W2(Z1,!1)};if(f=(p,K1=!1)=>{let Z1=++a,O1=E1();if(!K1){A1(O1.map((p1)=>M1(p1,p)),p);return}let q1=[];r=p;let h1=()=>{if(Z1!==a){for(let p1 of q1)p1.mesh.geometry.dispose();return}if(q1.push(M1(O1[q1.length],p)),q1.length<O1.length){l5(h1);return}A1(q1,p),Y()};l5(h1)},f(m()),H.length)I.add(N7(H,M,j));for(let p of G0)for(let K1 of[0,1]){let Z1=p+"-near-"+K1,O1=d(Z1).clone();O1.setAttribute("treeInfo",new l1.InstancedBufferAttribute(new Float32Array(Math.max(3*A3[2].count,S.count)*3),3));let q1=new l1.InstancedMesh(O1,q,Math.max(3*A3[2].count,S.count));q1.renderOrder=f3,q1.layers.enable(3),q1.count=0,q1.frustumCulled=!1;let h1=new l1.InstancedMesh(O1,k,q1.instanceMatrix.count);h1.instanceMatrix=q1.instanceMatrix,h1.renderOrder=f3-0.01,h1.layers.enable(3),h1.count=0,h1.visible=!1,h1.frustumCulled=!1,q1.userData.pre=h1,I.add(h1,q1),z.set(Z1,q1)}if(w=!0,Y(),B?.(),y1)Y1(y1);if(g)u1(...g)}).catch((c)=>console.warn("Trees",c));function W2(c,K){let{mesh:J,start:N,count:F}=P.get(c),O=J.geometry.attributes.kind,R=P.get(c).kinds??=O.array.slice(N,N+F);if(K)O.array.set(R,N);else O.array.fill(9,N,N+F);O.addUpdateRange(N,F),O.needsUpdate=!0}let y1=null,W1=new Set,x=(c)=>{let K=c[1]-y1.x,J=c[2]-y1.z,N=K*y1.dx+J*y1.dz;return N>-(y1.back??y1.r)&&N<y1.length&&Math.abs(K*y1.dz-J*y1.dx)<y1.r+3.4*c[3]};function Y1(c){if(y1=c,!w)return;for(let K of W1)if(!C.has(K))W2(K,!0);if(W1=new Set,y1)Q.forEach((K,J)=>{if(x(K)){if(W1.add(J),!C.has(J))W2(J,!1)}});if(e=0,g)u1(...g);Y()}let L1=(c)=>Math.max(1,Math.round(S.span*X1[c])),P1=1.24;function x1(c,K){let{mesh:J,start:N,count:F}=P.get(c),O=J.geometry.attributes.treeInfo,R=K?-K:1;for(let b=N;b<N+F;b++)O.array[3*b+2]=R;O.addUpdateRange(3*N,3*F),O.needsUpdate=!0}function u1(c,K,J=g?.[2]){if(g=[c.clone(),K,J],!w)return;let{flat:N,radius:F}=S,O=J?Math.sin(J.azimuth):0,R=J?Math.cos(J.azimuth):0,b=J?Math.sin(J.pitch):1,d=J?Math.cos(J.pitch):0,M1=J&&!N?(U1)=>{let G1=U1[1]-c.x,M2=U1[2]-c.z;return Math.hypot(G1*R-M2*O,(G1*O+M2*R)*b-5.5*U1[3]*d)}:(U1)=>Math.hypot(U1[1]-c.x,U1[2]-c.z),E1=12+0.2*K,A1=K*(J?.aspect||1)/2,p=K/2,K1=J&&!N?(U1)=>{let G1=U1[1]-c.x,M2=U1[2]-c.z;return Math.max(0,Math.abs(G1*R-M2*O)-A1,Math.abs((G1*O+M2*R)*b-5.5*U1[3]*d)-p)}:()=>0,Z1=S.span*P1*y3,O1=N?()=>K<=S.span:(U1)=>K<Z1*(C.has(U1)?1.5:1.25),q1=J?.aspect||1,h1=J&&!N?(U1)=>{let G1=U1[1]-c.x,M2=U1[2]-c.z;return Math.max(Math.abs(G1*R-M2*O)/q1,Math.abs((G1*O+M2*R)*b-5.5*U1[3]*d))}:M1,p1=Q.map((U1,G1)=>[N?M1(U1):h1(U1),G1,K1(U1)]).filter(([U1,G1,M2])=>!W1.has(G1)&&O1(G1)&&(!N||U1<F)&&M2<(C.has(G1)?2*E1:E1)).sort((U1,G1)=>C.has(G1[1])-C.has(U1[1])||U1[0]-G1[0]),K2=p1.filter((U1)=>U1[2]===0);$1=K2.length,p1.length=Math.min(p1.length,3*S.count);let V2=(U1)=>(U1[1]-c.x)*O+(U1[2]-c.z)*R;p1.sort(J&&!N?(U1,G1)=>V2(Q[G1[1]])-V2(Q[U1[1]]):(U1,G1)=>U1[0]-G1[0]);let t1=new Set(p1.map(([,U1])=>U1));if(!N){let U1=Math.exp(Math.round(Math.log(K)/o5)*o5),G1=L8.treeShadowSpan.value;if(U1!==G1){let M2=(q2)=>[...N1.values()].some((p2)=>q2>p2&&q2<p2*y3);if(L8.treeShadowSpan.value=U1,M2(G1)||M2(U1))J1++,Y()}}if(Math.abs(K-e)<e*0.12&&t1.size===C.size&&[...t1].every((U1)=>C.has(U1)))return;for(let U1 of C)if(!t1.has(U1)){if(N1.has(U1))x1(U1,0),N1.delete(U1);W2(U1,!W1.has(U1))}for(let U1 of z.values())U1.count=0,U1.visible=!1;let R2=new Set;for(let[U1,G1]of p1){let M2=Q[G1],q2=z.get(G0[G[G1]]+"-near-"+j1(M2)),p2=q2.geometry.attributes.treeInfo;if(q2.count>=q2.instanceMatrix.count)continue;let T2=S.detail;if(N){if(!C.has(G1))W2(G1,!1)}else{let U8=L1(G1),Y2=C.has(G1)?N1.get(G1):void 0,v2=Math.max(1,Math.floor(K/y3)),k2=Y2??U8;if(Y2===void 0&&v2<U8&&e>0)k2=v2,t.add(G1);if(N1.get(G1)!==k2)x1(G1,k2),N1.set(G1,k2);T2+=2+k2,v1.set(G1,[q2,q2.count])}q2.visible=!0,R2.add(G1),p2.setXYZ(q2.count,G[G1]+L[G1],w1(M2),T2),p2.needsUpdate=!0,q2.setMatrixAt(q2.count++,F1(M2)),q2.instanceMatrix.needsUpdate=!0}for(let U1 of C)if(!R2.has(U1)&&t1.has(U1)){if(N1.has(U1))x1(U1,0),N1.delete(U1);W2(U1,!0)}for(let U1 of z.values())U1.userData.pre.count=U1.count,U1.userData.pre.visible=U1.visible;if(D1=K2.filter((U1)=>!R2.has(U1[1])).length,C=R2,e=K,J1++,Y(),t.size&&!C1)C1=setTimeout(J2,m1)}let t=new Set,v1=new Map,m1=60,C1=0;function J2(){C1=0;let c=g?.[1];for(let K of t){let J=v1.get(K);if(!C.has(K)||!J||!c){t.delete(K);continue}let N=L1(K),F=N1.get(K)??N,O=F>=c?N:Math.min(N,Math.max(F+1,Math.round(F*1.04)));if(O>=N)O=N,t.delete(K);x1(K,O),N1.set(K,O);let[R,b]=J,d=R.geometry.attributes.treeInfo;d.setZ(b,S.detail+2+O),d.needsUpdate=!0}if(t.size)C1=setTimeout(J2,m1);else J1++;Y()}if($8((c,K)=>{S=A3[K.treeDetail]||A3[2],e=0,L8.treeClumps.value=K.treeDetail>0?1:0;let J=!K.treeDetail;if(f){if(J===y)a++,r=null;else if(J!==r)f(J,!0)}if(g)u1(...g)}),/(?:^|[#&?])debug\b/.test(location.hash+location.search))globalThis.__trees={uniforms:L8,stats:()=>({kept:Q.length,shown:C.size,wanted:$1,hullIn:D1,rising:t.size,fading:N1.size,shadowSpan:L8.treeShadowSpan.value,c:[...N1.values()].sort((c,K)=>c-K)})};return{group:I,update:u1,get version(){return J1},loaded:d1.then(()=>{},()=>{}),coarse(c){if(c===l)return;l=c;for(let K of n)K.geometry.setIndex(c?K.userData.coarse:K.userData.full)},cut(c){if(c!==y1&&(c||y1))Y1(c)},season(c,K){if(K!==void 0)L8.treeDay.value=K},renderShadow(c,K,J){if(!w)return;let N=J.layers.mask,F=K.background,O=c.autoClear;L8.treeDepth.value=1,J.layers.set(3),K.background=null,c.autoClear=!1,c.render(K,J),L8.treeDepth.value=0,J.layers.mask=N,K.background=F,c.autoClear=O}}}var n5=()=>o2.tier!=="low",W7="2",u3=new Map;function V7($,Z){if(!u3.has($))u3.set($,u2($+"facade-layout.json"+i5(Z),{tries:3}).catch((Y)=>{throw u3.delete($),Y}));return u3.get($)}var i5=($)=>($?$+"&":"?")+"atlas="+W7;async function A0($,Z,Y,M){let E=["colour"+Y,"mask"+Y,...$.includes("tsinghua")?[]:["sky"]],[B,...W]=await Promise.all([V7($,Z),...E.map((H)=>F8(()=>e2($+"facade-"+H+".webp"+i5(Z),{priority:M}),{tries:3}))]);for(let H of W)H.anisotropy=4;return{textures:W,layout:B}}var s5="orbit-worker.js?v=overview11";async function L0($,Z){let Y=globalThis.campusWorkers?.pop()||null;if(!Y&&typeof Worker==="function")Y=new Worker(s5),Y.onerror=(Q)=>{Q.preventDefault?.(),Y.failed=!0};let M=await Z,E=M.geometryRevision?"?v="+encodeURIComponent(M.geometryRevision):"",B=$+"campus.bin.gz"+E,W=()=>u2(B,{read:"blob",options:{cache:"reload"},tries:3}),H=W3($+"campus-first.bin.gz"),I=u2(H||B,{read:"blob",fetcher:Y8}).then((Q)=>({blob:Q}),(Q)=>({error:Q}));return{catalog:M,geometry:I,appearance:()=>A0($,E,"-preview").then((Q)=>({atlas:Q,full:!1}),()=>A0($,E,"").then((Q)=>({atlas:Q,full:!0}))).catch((Q)=>{return console.warn("Building appearance",$,Q),null}),revision:E,reload:W,full:H?()=>u2(B,{read:"blob",tries:3}):null,worker:Y}}function M7($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function _0($,Z,Y,M,E,B,W,H,I=()=>""){let{catalog:U,revision:D}=Z,Q=U.models,V=q5($,U,W,B,Y),G=new Uint8Array(Q.length),L=new H1.DataTexture(G,Q.length,1,H1.RedFormat,H1.UnsignedByteType);L.needsUpdate=!0;let q=new H1.TextureLoader,k=()=>o2.tier==="low"?1:4,j=q.load("art/3d/materials-preview.webp",Y);j.anisotropy=k();let A=new H1.DataTexture(Uint8Array.from(Q.flatMap((_)=>[$0[_.id]||0,Math.round(255*M7(I(_.id)))])),Q.length,1,H1.RGFormat);A.needsUpdate=!0;let P=(_)=>Q.flatMap((v)=>v[_]?[...v[_].map((h)=>Math.min(255,Math.round(h*128))),255]:[0,0,0,0]),z=Q.flatMap((_)=>_.roofSw!==void 0?[_.roofSw,0,0,255]:[0,0,0,0]),w=new H1.DataTexture(Uint8Array.from([...P("tone"),...P("roofTone"),...z]),Q.length,3,H1.RGBAFormat);w.needsUpdate=!0;let g=!1,S=!1,n=Q.some((_)=>$0[_.id]),y={...B,...M5,...z5(Q,W),finishes:{value:A},tones:{value:w},masonry:{value:j},masonryReady:{value:0},palette:{value:j},paletteNormal:{value:j},paletteDetail:{value:0},visibility:{value:L},count:{value:Q.length},clipLo:{value:Array.from({length:8},()=>new H1.Vector3)},clipHi:{value:Array.from({length:8},()=>new H1.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},r=new Float32Array(Q.length*8),a=new Set(i8.flatMap((_)=>_.replaces||[]));for(let[_,v]of Q.entries())r.set(v.bounds.slice(0,3),_*8),r[_*8+3]=a.has(v.id)?1:0,r.set(v.bounds.slice(3).map((h,i)=>Math.max(0.01,h-v.bounds[i])),_*8+4);let f=new H1.DataTexture(r,2,Q.length,H1.RGBAFormat,H1.FloatType);f.needsUpdate=!0,Object.assign(y,{boxTexture:{value:f},facadeCrisp:{value:n5()},faceColour:{value:j},faceMask:{value:j},faceSky:{value:j},faceColourPrev:{value:j},faceMaskPrev:{value:j},faceSwap:{value:1},faceSkyWeight:{value:new H1.Vector2(0,0)},faceReady:{value:0},faceRects:{value:j},faceGutter:{value:2},faceAtlas:{value:new H1.Vector2(1,1)}});let l=new Map;$8(()=>{y.facadeCrisp.value=n5(),l.clear(),j.anisotropy=k(),j.needsUpdate=!0,Y()});function m(_,v,h){if(Date.now()<(l.get(_)||0))return;l.set(_,1/0),e2(v,{priority:"low",flipY:!0}).then((i)=>{if(h1){i.dispose();return}i.anisotropy=k(),h(i),Y()},()=>l.set(_,Date.now()+30000))}let C=!1,e=0;function J1(_){if(_.value>0)return;let v=performance.now();_.value=0.001;let h=(i)=>{if(h1)return;let R1=Math.min(1,Math.max(0,(i-v)/450));if(_.value=Math.max(0.001,1-(1-R1)*(1-R1)*(1-R1)),Y(),R1<1)requestAnimationFrame(h)};requestAnimationFrame(h)}function $1({textures:[_,v,h],layout:i}){if(y.faceReady.value){if(y.faceColourPrev.value!==j)y.faceColourPrev.value.dispose(),y.faceMaskPrev.value.dispose();if(y.faceColourPrev.value=y.faceColour.value,y.faceMaskPrev.value=y.faceMask.value,y.faceSky.value!==j)y.faceSky.value.dispose();let R1=performance.now(),S1=[y.faceColour.value,y.faceMask.value];y.faceSwap.value=0;let g1=(X2)=>{if(h1)return;let _1=Math.min(1,Math.max(0,(X2-R1)/450));if(y.faceSwap.value=1-(1-_1)*(1-_1)*(1-_1),Y(),_1<1)return requestAnimationFrame(g1);if(y.faceColourPrev.value===S1[0]){for(let r1 of S1)r1.dispose();y.faceColourPrev.value=y.faceMaskPrev.value=j}};requestAnimationFrame(g1)}if(y.faceRects.value===j){let R1=new Map(i.ids.map((X2,_1)=>[X2,_1])),S1=new Float32Array(Q.length*20);for(let[X2,_1]of Q.entries()){let r1=R1.get(_1.id);if(r1!==void 0)S1.set(i.rects.slice(r1*20,r1*20+20),X2*20)}let g1=new H1.DataTexture(S1,5,Q.length,H1.RGBAFormat,H1.FloatType);g1.needsUpdate=!0,y.faceRects.value=g1,y.faceAtlas.value.set(...i.size),y.faceGutter.value=i.gutter}y.faceColour.value=_,y.faceMask.value=v,y.faceSky.value=h||j,J1(y.faceReady)}function D1(_,v=!1){let h=_?W.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(v)h.SOLID=1;return new H1.ShaderMaterial({side:H1.DoubleSide,uniforms:y,defines:h,vertexShader:`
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
        ${k5}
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
        ${t2}
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;varying float roofSw,landmarked;
        uniform float facadeCrisp;
        #else
        varying vec4 vRoof;
        #endif
        ${G5}
        #ifdef FACADES
        ${w5}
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
        }`})}let N1=D1(!0),X1=D1(!1),j1=D1(!0,!0),w1=D1(!1,!0);H0(X1),H0(w1);let F1=!1,o1=!1,d1=null;function W2(){if(o1||h1)return;o1=!0;let _=new H1.BufferGeometry;_.setAttribute("position",new H1.Float32BufferAttribute(new Float32Array(9),3)),_.setAttribute("tint",new H1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),_.setAttribute("owner",new H1.Float32BufferAttribute(new Float32Array(3),1)),_.setAttribute("roofNormal",new H1.Int8BufferAttribute(new Int8Array(12),4,!0));let v=new H1.Group;v.add(new H1.Mesh(_,w1),new H1.Mesh(_,j1));for(let h of v.children)h.frustumCulled=!1;h8(v,()=>{if(_.dispose(),h1)return;F1=!0,W1(),Y()})}let y1=()=>new Set(t1.map((_)=>_.owner));function W1(){if(!F1)return;let _=y1(),v=new Set;for(let S1 of $2.keys())v.add(S1);let h=(S1,g1)=>{let X2=!v.has(S1)&&G[S1]===255,_1=X2&&!_.has(S1)?w1:X2?L1(S1,g1):X1;if(!Array.isArray(_1)&&g1.geometry.groups.length)g1.geometry.clearGroups(),g1.geometry.userData.splitKey=null;if(g1.material!==_1){g1.material=_1;let r1=Array.isArray(_1)?X1:_1;for(let A2 of g1.children)if(A2.material===X1||A2.material===w1)A2.material=r1}};for(let[S1,g1]of C1)h(S1,g1);let i=a1?.requested();if(i!=null&&a1.showing(i))for(let S1 of a1.meshes())h(i,S1);let R1=(S1)=>v.has(S1)||_.has(S1);if(d1)for(let[S1,g1]of m1.entries())Y1(g1,d1[S1],R1);if(G1)Y1(G1,null,R1,v.size+_.size)}let x=[j1,N1];function Y1(_,v,h,i){let R1=_.geometry,S1=j1,g1=null,X2=v?v.some(h):i>0;if(X2&&!T2.size)S1=N1;else if(X2){S1=x,g1=[];let _1=(r1,A2)=>{let B2=T2.get(r1);if(!B2||!B2[1])return;let G2=g1.at(-1);if(G2&&G2[2]===A2&&G2[0]+G2[1]===B2[0])G2[1]+=B2[1];else g1.push([B2[0],B2[1],A2])};if(v)for(let r1 of v)_1(r1,h(r1)?1:0);else for(let r1 of T2.keys())_1(r1,h(r1)?1:0)}if(!g1&&!R1.groups.length){_.material=S1;return}if(R1.clearGroups(),g1)for(let[_1,r1,A2]of g1)R1.addGroup(_1,r1,A2);_.material=S1}function L1(_,v){let h=t1.slice(0,8).filter((g1)=>g1.owner===_).map((g1)=>g1.box),i=h.map((g1)=>g1.join(",")).join(";"),R1=v.geometry,S1=v.userData.split;if(S1?.key!==i){let g1=R1.getAttribute("position").array,X2=R1.index?.array,_1=X2?X2.length:R1.getAttribute("position").count,A2=[],B2=-1,G2=0,q8=(O2)=>{if(B2>=0&&B2<2&&O2>G2)A2.push([G2,O2-G2,B2])};for(let O2=0;O2<_1/3;O2++){let y2=X2?X2[O2*3]*3:O2*9,X8=X2?X2[O2*3+1]*3:O2*9+3,K3=X2?X2[O2*3+2]*3:O2*9+6,Y3=!0,Q3=!1;for(let P2 of h){let w8=!1,E8=!0;for(let H2=0;H2<3;H2++){let g8=g1[y2+H2],l8=g1[X8+H2],e8=g1[K3+H2];if(g8<P2[H2]-0.01&&l8<P2[H2]-0.01&&e8<P2[H2]-0.01||g8>P2[H2+3]+0.01&&l8>P2[H2+3]+0.01&&e8>P2[H2+3]+0.01)w8=!0;if(!(Math.min(g8,l8,e8)>P2[H2]+0.01&&Math.max(g8,l8,e8)<P2[H2+3]-0.01))E8=!1}if(E8){Q3=!0;break}if(!w8)Y3=!1}let b1=Q3?B2===1?1:2:Y3?0:1;if(b1!==B2)q8(O2*3),B2=b1,G2=O2*3}q8(_1);let T8=[];for(let O2 of A2){let y2=O2[2]===0&&O2[1]<3000?[O2[0],O2[1],1]:O2,X8=T8.at(-1);if(X8&&X8[2]===y2[2]&&y2[0]-X8[0]-X8[1]<=(y2[2]===1?3000:0))X8[1]=y2[0]+y2[1]-X8[0];else T8.push([...y2])}S1=v.userData.split={key:i,groups:T8,materials:S1?.materials||[w1,X1]}}if(R1.userData.splitKey!==i||!R1.groups.length){R1.clearGroups();for(let[g1,X2,_1]of S1.groups)R1.addGroup(g1,X2,_1);R1.userData.splitKey=i}return S1.materials}let P1=new H1.BufferGeometry;P1.setAttribute("position",new H1.Float32BufferAttribute(new Float32Array(9),3)),P1.setAttribute("tint",new H1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),P1.setAttribute("owner",new H1.Float32BufferAttribute(new Float32Array(3),1));let x1=new H1.Mesh(P1,N1);x1.frustumCulled=!1,$.add(x1);let u1,t=null,v1=0,m1=[],C1=new Map,J2=new Map,c=new H1.Vector3,K=new H1.Matrix4,J=new H1.Frustum,N=new H1.Frustum,F=new H1.Frustum,O=new H1.Matrix4,R=new H1.Vector3,b=new H1.Vector2,d=Q.map((_)=>new H1.Box3(new H1.Vector3(..._.bounds.slice(0,3)),new H1.Vector3(..._.bounds.slice(3)))),M1=d.map((_)=>_.getSize(new H1.Vector3).length()),E1=new Map,A1=3,p=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),K1=new Set,Z1=[],O1=[],q1=new Set,h1=!1,p1=!1,K2=new Float64Array(Q.length),V2=new Set,t1=[],R2=new Set;for(let _=0;_<Q.length;_++){let v=Q[_],h=Math.floor(v.origin[0]/180)+","+Math.floor(v.origin[2]/180);if(!J2.has(h))J2.set(h,[]);J2.get(h).push({index:_,origin:v.origin,count:v.count,offset:v.offset,retint:v.retint,bounds:v.bounds})}function U1(_,v){let h=new H1.BufferGeometry;if(h.setAttribute("position",new H1.BufferAttribute(_.position,3)),h.setAttribute("tint",new H1.BufferAttribute(_.tint,4,!0)),h.setAttribute("owner",new H1.BufferAttribute(_.owner,1)),_.roof)h.setAttribute("roofNormal",new H1.BufferAttribute(_.roof,4,!0));if(_.index)h.setIndex(new H1.BufferAttribute(_.index,1));if(_.box&&_.box[0]<=_.box[3]){let R1=_.box;h.boundingBox=new H1.Box3(new H1.Vector3(R1[0],R1[1],R1[2]),new H1.Vector3(R1[3],R1[4],R1[5])),h.boundingSphere=h.boundingBox.getBoundingSphere(new H1.Sphere)}else x5(h,_.position);let i=new H1.Mesh(h,v);if(i.renderOrder=p8,v===N1)i.layers.enable(2),$.add(i);else h8(i,()=>{if(!i.userData.gone)$.add(i),Y()});return i}let G1=null,M2=!1;function q2(_,v,h){let i=new H1.BufferGeometry;i.setAttribute("position",new H1.BufferAttribute(_.position,3)),i.setAttribute("tint",new H1.BufferAttribute(_.tint,4,!0)),i.setAttribute("owner",new H1.BufferAttribute(_.owner,1));let R1=_.position;for(let[g1,[X2,_1]]of v.entries()){let r1=new H1.BufferGeometry;for(let G2 of["position","tint","owner"])r1.setAttribute(G2,i.getAttribute(G2));r1.setDrawRange(X2,_1);let A2=r1.boundingBox=new H1.Box3;if(h&&_1)A2.min.fromArray(h,g1*6),A2.max.fromArray(h,g1*6+3);else for(let G2=X2;G2<X2+_1;G2++)A2.expandByPoint(c.set(R1[G2*3],R1[G2*3+1],R1[G2*3+2]));r1.boundingSphere=A2.getBoundingSphere(new H1.Sphere);let B2=new H1.Mesh(r1,N1);B2.renderOrder=p8,B2.layers.enable(2),$.add(B2),m1.push(B2)}let S1=[...J2.values()];if(S1.length===v.length)d1=S1.map((g1)=>g1.map((X2)=>X2.index));if(h){i.boundingBox=new H1.Box3;for(let g1 of m1)i.boundingBox.union(g1.geometry.boundingBox);i.boundingSphere=i.boundingBox.getBoundingSphere(new H1.Sphere)}else i.computeBoundingBox(),i.computeBoundingSphere();G1=new H1.Mesh(i,N1),G1.renderOrder=p8,G1.visible=!1,$.add(G1);for(let g1 of V2)v2(g1,!0);for(let g1 of new Set(t1.map((X2)=>X2.owner)))d2(g1)}let p2=new Map,T2=new Map;function U8(_=(v)=>Q[v].count){T2.clear();let v=0;for(let h of J2.values())for(let i of h){let R1=_(i.index);T2.set(i.index,[v,R1*3]),v+=R1*3}}U8();function Y2(_,v){let[h,i]=T2.get(v);_.addUpdateRange(h*3,i*3),_.needsUpdate=!0}function v2(_,v){if(!G1)return;let h=G1.geometry.getAttribute("position"),i=h.array,[R1,S1]=T2.get(_);if(v&&!p2.has(_)){if(!S1)return;p2.set(_,i.slice(R1*3,(R1+S1)*3));for(let g1=R1+1;g1<R1+S1;g1++)i.copyWithin(g1*3,R1*3,R1*3+3);Y2(h,_)}else if(!v&&p2.has(_))i.set(p2.get(_),R1*3),p2.delete(_),Y2(h,_)}let k2=new Map;function d2(_){if(!G1)return;let v=G1.geometry.getAttribute("position"),h=v.array,i=k2.get(_);if(i)i.idx.forEach((_1,r1)=>h.set(i.keep.subarray(r1*3,r1*3+3),_1*3)),k2.delete(_);let R1=t1.filter((_1)=>_1.owner===_).map((_1)=>_1.box),S1=[],[g1,X2]=T2.get(_);if(R1.length)for(let _1=g1;_1<g1+X2;_1+=3){let r1=(h[_1*3]+h[_1*3+3]+h[_1*3+6])/3,A2=(h[_1*3+1]+h[_1*3+4]+h[_1*3+7])/3,B2=(h[_1*3+2]+h[_1*3+5]+h[_1*3+8])/3;if(R1.some((G2)=>r1>G2[0]&&r1<G2[3]&&A2>G2[1]&&A2<G2[4]&&B2>G2[2]&&B2<G2[5]))S1.push(_1,_1+1,_1+2)}if(S1.length){let _1=new Float32Array(S1.length*3);S1.forEach((r1,A2)=>_1.set(h.subarray(r1*3,r1*3+3),A2*3));for(let r1=0;r1<S1.length;r1+=3){let A2=S1[r1]*3;for(let B2 of[S1[r1+1],S1[r1+2]])h.set(h.subarray(A2,A2+3),B2*3)}k2.set(_,{idx:S1,keep:_1})}Y2(v,_)}let b2=new Set,Q2=0,N8=null,$2=new Map,m2=[];function d8(_,v){return _.elapsed=(_.elapsed||0)+(_.last===void 0?0:Math.min(50,Math.max(0,v-_.last))),_.last=v,_.elapsed}function _8(_){Q2=0,m2.length=0,$.updateMatrixWorld();for(let[v,h]of $2){m2.push(d[v].clone().applyMatrix4($.matrixWorld));let i=Math.min(1,d8(h,_)/(h.duration||200));if(G[v]=Math.round(h.from+(h.to-h.from)*i),i===1){if($2.delete(v),!h.to&&C1.has(v))C1.get(v).visible=!1;h.done?.()}}if(L.needsUpdate=!0,W1(),Y.damage)Y.damage(m2);else Y();if($2.size)Q2=requestAnimationFrame(_8)}function W8(_,v,h=0){if(V2.has(_))return;let i=v?255:0;if($2.get(_)?.to===i||!$2.has(_)&&G[_]===i)return;if(h&&!i){if($2.delete(_),G[_]=0,L.needsUpdate=!0,W1(),h>1)Y();return}if($2.set(_,{from:G[_],to:i,start:performance.now(),duration:200}),W1(),!Q2)Q2=requestAnimationFrame(_8)}function f2(){W1();for(let _ of b2){let v=C1.get(_);if(v)v.visible=!a1.showing(_);let h=v||a1.showing(_)?255:0;W8(_,h!==0)}Y()}let a1=T5(Q,D,(_)=>U1(_,X1),(_)=>{_.userData.gone=!0,$.remove(_),_.geometry.dispose()},f2);function J8(_){let v=C1.get(_);if(!v)return;v.userData.gone=!0,$.remove(v),v.geometry.dispose();for(let h of v.children)h.geometry.dispose();C1.delete(_),G[_]=0,L.needsUpdate=!0}function n2(){if(!H()||!p1||h1)return;while(K1.size<A1){let _=(i)=>!C1.has(i)&&!q1.has(i)&&!K1.has(i),v=Z1.find(_)??O1.find(_);if(v===void 0)return;K1.add(v);let h=Q[v];u1.postMessage({key:v,url:W+"models/"+h.file+".bin.gz"+D,roofs:!0,glazing:!0,groups:[[{index:v,origin:h.origin,offset:0,count:h.detail,retint:h.retint}]]})}}function R8(_){if(h1||p1)return;if(++v1>=3){console.error(W+"campus.bin.gz",_),E();return}Z.full=null,console.warn("Retrying overview",W,_),setTimeout(()=>{if(h1)return;Z.reload().then((v)=>{t={...t,compressed:v},u1.postMessage(t)},(v)=>{console.error(W+"campus.bin.gz",v),E()})},h3(v1))}function k8(){if(Z.worker?.failed)Z.worker.terminate();u1=Z.worker&&!Z.worker.failed?Z.worker:new Worker(s5),Z.worker=null,u1.onmessage=Q1,u1.onerror=(_)=>{if(_.preventDefault?.(),u1.terminate(),h1)return;if(++s>=3){console.error("Geometry worker",W,_.message),E();return}setTimeout(()=>{if(h1)return;if(k8(),K1.clear(),!p1&&t)u1.postMessage(t);else n2();if(i1&&!s1)$3.then(Z2)},h3(s))}}let s=0;function Q1({data:_}){if(h1)return;if(_.error){if(_.key==="base"){R8(_.error);return}if(_.key==="full"){I2(_.error);return}let v=_.key,h=(E1.get(v)||0)+1;if(E1.set(v,h),q1.add(v),K1.delete(v),h<3)setTimeout(()=>{q1.delete(v),n2()},h*1200);n2();return}if(_.batch){if(_.key==="base")$.remove(x1),P1.dispose();if(_.key==="full"){w2(_);return}if(_.key==="base"&&_.counts)U8((v)=>_.counts[v]);if(_.key==="base"&&_.ranges)q2(_.batch,_.ranges,_.boxes);else if(_.key==="base"){let v=U1(_.batch,N1);m1.push(v)}else if(Z1.includes(_.key)||O1.includes(_.key)){let v=Z1.includes(_.key),h=U1(_.batch,X1);if(C1.set(_.key,h),h.visible=v&&!a1.showing(_.key),v)W8(_.key,!0);let i=g5(Q[_.key],_.key,W);if(i){let R1=new H1.Mesh(i,X1);R1.renderOrder=p8,h.add(R1)}W1()}Y()}if(_.done){if(_.key==="full")return;if(_.key==="base"){if(!p1)p1=!0,M(),W2();if(Z.full&&!i1)i1=!0,$3.then(Z2)}else K1.delete(_.key);n2()}}let i1=!1,s1=!1,e1=0;function Z2(){if(h1)return;Z.full().then((_)=>{if(!h1)u1.postMessage({key:"full",compressed:_,groups:[...J2.values()],merged:!0})},I2)}function I2(_){if(h1)return;if(++e1<3)setTimeout(Z2,h3(e1));else console.warn("Full overview",W,_?.message||_)}function w2({batch:_,ranges:v,boxes:h}){if(h1||!_||s1)return;s1=!0;for(let i of m1)$.remove(i),i.geometry.dispose();if(m1.length=0,G1)$.remove(G1),G1.geometry.dispose(),G1=null;p2.clear(),k2.clear(),U8(),q2(_,v,h),G1.visible=M2;for(let i of m1)i.visible=!M2;W1(),Y()}k8(),Z.geometry.then(({blob:_,error:v})=>{if(v){console.error("Overview geometry",W,v),E();return}t={key:"base",compressed:_,groups:[...J2.values()],merged:!0},u1.postMessage(t)});let S2=d.reduce((_,v)=>_.union(v),new H1.Box3),D8=null;function i2(){return D8??=Z.appearance().then((_)=>{if(!_||h1)return;if(C){for(let v of _.atlas.textures)v.dispose();return}$1(_.atlas),C=_.full,Y()}),D8}Z.geometry=null;let Z8=!1;function V8(){if(Z8||!N8||h1)return;Z8=!0,queueMicrotask(()=>{if(Z8=!1,!h1)c2.update(...N8)})}let c2={inView(_){return _.updateMatrixWorld(),J.setFromProjectionMatrix(K.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse)),J.intersectsBox(S2)},requestAppearance:i2,surfaces(){return G1?{position:G1.geometry.getAttribute("position").array,owner:G1.geometry.getAttribute("owner").array,models:Q}:null},setWide(_){if(M2=_,!G1||G1.visible===_)return;G1.visible=_;for(let v of m1)v.visible=!_},shadowPass(_){if(!G1)return;if(M2){if(_)G1.layers.enable(2);else G1.layers.disable(2);return}G1.visible=_;for(let v of m1)v.visible=!_;if(_)G1.layers.enable(2);else G1.layers.disable(2)},update(_,v,h,i){if(N8=[_,v,h,i],K.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse),J.setFromProjectionMatrix(K),!D8&&J.intersectsBox(S2))q3.then(i2);let R1=h/Math.max(1,v.clientHeight);if(p1&&R1<1.5)V(J);if(c.copy(R).project(_),R.copy(_.position),Math.hypot(c.x,c.y)<2)b.set(-c.x,-c.y);else b.set(0,0);if(b.lengthSq()>0.000001)b.normalize();O.makeScale(0.5555555555555556,0.5555555555555556,1),O.elements[12]=-b.x*0.35,O.elements[13]=-b.y*0.35,N.setFromProjectionMatrix(O.multiply(K));let S1=[],g1=[];for(let b1=0;b1<Q.length;b1++){let P2=Q[b1];if(V2.has(b1)||R2.has(b1)||!N.intersectsBox(d[b1]))continue;let w8=M1[b1]*v.clientHeight/h,E8=b2.has(b1),H2=P2.id===i;if(w8<(E8?58:62)&&!H2)continue;c.fromArray(P2.origin).project(_);let g8=Math.hypot(c.x,c.y);if(!J.intersectsBox(d[b1])){g1.push([w8/(1+0.8*g8)*(1+0.6*Math.max(0,(c.x*b.x+c.y*b.y)/Math.max(g8,0.001))),b1]);continue}S1.push([H2?1/0:w8*(E8?1.04:1),b1,E8])}S1.sort((b1,P2)=>P2[0]-b1[0]),g1.sort((b1,P2)=>P2[0]-b1[0]);let{triangleBudget:X2,nearModels:_1,textureSize:r1}=E2(),A2=r1>=1024;Z1=[];let B2=0;if(p)S1.length=g1.length=0;for(let[,b1]of S1){if(Z1.length&&(B2+Q[b1].detail>X2||Z1.length>=_1))continue;Z1.push(b1),B2+=Q[b1].detail}O1=[];let G2=0;for(let[,b1]of g1){if(O1.length>=_1/2||G2+Q[b1].detail>X2*0.5)break;O1.push(b1),G2+=Q[b1].detail}let q8=new Set(Z1);if(b2=q8,A2&&p1&&!C&&Date.now()>=e)e=1/0,V3.then(()=>A0(W,D,"","low")).then((b1)=>{if(h1)return;$1(b1),C=!0,Y()}).catch(()=>{e=Date.now()+30000});if(p1&&!S)S=!0,V3.then(()=>{if(h1)return;let b1=V5();if(b1.albedo!=="materials-preview")m(b1.albedo,"art/3d/"+b1.albedo+".webp",(P2)=>{y.palette.value=P2});if(b1.normal)m(b1.normal,"art/3d/"+b1.normal+".webp",(P2)=>{y.paletteNormal.value=P2,J1(y.paletteDetail)})});if(p1&&n&&!y.masonryReady.value&&!g)g=!0,V3.then(()=>k3("campus-masonry")).then((b1)=>{if(h1)return;y.masonry.value=b1,J1(y.masonryReady),Y()}).catch(()=>{}).finally(()=>{g=!1});let T8=null,O2=1/0;if(R1<0.125)for(let b1 of Z1){if(!Q[b1].parts)continue;c.fromArray(Q[b1].origin).project(_);let P2=Q[b1].id===i?0:Math.hypot(c.x,c.y)*(a1.showing(b1)?0.8:1);if(P2<0.9&&P2<O2)O2=P2,T8=b1}a1.update(T8);let y2=performance.now(),X8=new Set(O1);for(let b1 of Z1)K2[b1]=y2;let K3=[...C1.keys()].filter((b1)=>!q8.has(b1)&&!$2.has(b1)).sort((b1,P2)=>X8.has(P2)-X8.has(b1)||K2[P2]-K2[b1]),Y3=0,Q3=X2*(o2.tier==="low"?0.6:1);for(let b1 of K3)if((Y3+=Q[b1].detail)>Q3)J8(b1);O.makeScale(0.7407407407407407,0.7407407407407407,1),F.setFromProjectionMatrix(O.multiply(K));for(let[b1,P2]of C1){let w8=q8.has(b1)||J.intersectsBox(d[b1])?0:F.intersectsBox(d[b1])?2:1;W8(b1,q8.has(b1),w8),P2.visible=(q8.has(b1)||G[b1]>0)&&!a1.showing(b1)}n2()},inspect(_){let v=Q.findIndex((h)=>h.id===_);return{index:v,replaced:V2.has(v),mask:G[v],near:C1.has(v),nearVisible:C1.get(v)?.visible,parts:a1.showing(v),partMeshes:a1.meshes().length,desired:Z1.includes(v),ahead:O1.includes(v),pending:[...K1]}},debugLevel(_){for(let[v,h]of C1)G[v]=_===null?b2.has(v)?255:0:_,h.visible=G[v]>0&&!a1.showing(v);$2.clear(),L.needsUpdate=!0,W1(),Y()},streaming(){let _=(v)=>[...v].map((h)=>Q[h].id);return{atlas:C?"full":y.faceReady.value>0?"preview":"none",desired:_(Z1),ahead:_(O1),near:_(C1.keys()),pending:_(K1),failed:_(q1),triangles:Z1.reduce((v,h)=>v+Q[h].detail,0),inView:Q.map((v,h)=>[v.id,N.intersectsBox(d[h]),J.intersectsBox(d[h]),Math.round(M1[h]*N8[1].clientHeight/N8[2]),v.detail,G[h],V2.has(h),v.file,v.bounds.map((i)=>Math.round(i))]).filter((v)=>v[2]).map((v)=>v.join("|"))}},level(_){let v=Q.findIndex((h)=>h.id===_);if(v<0||V2.has(v)||$2.has(v)||a1.showing(v)||a1.requested()===v)return null;return G[v]===255&&C1.get(v)?.visible?"near":G[v]===0?"far":null},yieldTo(_){let v=Q.findIndex((h)=>h.id===_);if(v<0||R2.has(v))return;R2.add(v),V8()},replace(_,v,h=0){let i=Q.findIndex((S1)=>S1.id===_);if(i<0)return!1;R2.delete(i);let R1=v&&h?c2.level(_):null;if(R1){if(V2.add(i),Z1=Z1.filter((S1)=>S1!==i),b2.delete(i),R1==="far")J8(i);if(R1==="near")v2(i,!0),$2.set(i,{from:255,to:0,start:performance.now(),duration:h,done:()=>{if(V2.has(i))J8(i),G[i]=255,L.needsUpdate=!0,W1()}});else $2.set(i,{from:0,to:255,start:performance.now(),duration:h,done:()=>{if(V2.has(i))v2(i,!0),W1()}});if(W1(),!Q2)Q2=requestAnimationFrame(_8);return Y(),V8(),!0}if(v){if(V2.add(i),$2.delete(i),Z1=Z1.filter((S1)=>S1!==i),b2.delete(i),J8(i),G[i]=255,a1.showing(i)||a1.requested()===i)a1.update(null);v2(i,!0)}else V2.delete(i),$2.delete(i),G[i]=0,v2(i,!1);return L.needsUpdate=!0,W1(),Y(),V8(),!0},clip(_,v,h){let i=Q.findIndex((R1)=>R1.id===_);if(i<0)return!1;if(t1=t1.filter((R1)=>R1.owner!==i||!v.includes(R1.box)),h)for(let R1 of v)t1.push({owner:i,box:R1});if(t1.length>8)console.warn("Too many clip boxes",t1.length);return t1.slice(0,8).forEach((R1,S1)=>{y.clipLo.value[S1].fromArray(R1.box,0),y.clipHi.value[S1].fromArray(R1.box,3),y.clipOwner.value[S1]=R1.owner}),y.clipCount.value=Math.min(8,t1.length),d2(i),W1(),Y(),!0},pick(_){let v=_.intersectObjects([...C1.values()].filter((h)=>h.visible).concat(a1.meshes(),m1),!1);for(let h of v){let i=h.object.geometry.getAttribute("owner").getX(h.face.a);if((h.object===G1||m1.includes(h.object))&&G[i])continue;return{id:Q[i].id,distance:h.distance}}}};return c2}function r5($,Z,Y,M,E){let B=Math.ceil(2*M/1.5),W=Z-M,H=Y-M,I=new Float32Array(B*B).fill(-1e4),U=new Float32Array(B*B).fill(-1e4),D=new Float32Array(B*B).fill(1e4),Q=(G,L)=>[Math.floor((G-W)/1.5),Math.floor((L-H)/1.5)],V=(G,L,q,k,j,A)=>{let[P,z]=Q(G,L),[w,g]=Q(q,k);for(let S=Math.max(0,z);S<=Math.min(B-1,g);S++)for(let n=Math.max(0,P);n<=Math.min(B-1,w);n++){if(A&&!A(W+(n+0.5)*1.5,H+(S+0.5)*1.5))continue;let y=S*B+n;if(j>I[y])I[y]=j}};for(let{position:G,owner:L,models:q}of $.meshes){let k=new Uint8Array(q.length);q.forEach((j,A)=>{if(E.has(j.id))k[A]=1});for(let j=0;j+8<G.length;j+=9){let A=G[j],P=G[j+2],z=G[j+3],w=G[j+5],g=G[j+6],S=G[j+8],n=Math.min(A,z,g),y=Math.max(A,z,g),r=Math.min(P,w,S),a=Math.max(P,w,S);if(y<W||n>W+B*1.5||a<H||r>H+B*1.5)continue;if(k[L[j/3]])continue;let f=(z-A)*(S-P)-(g-A)*(w-P);if(Math.abs(f)<0.0001)continue;let l=Math.max(G[j+1],G[j+4],G[j+7]);if(y-n<1.5&&a-r<1.5){V(n,r,y,a,l);continue}let m=Math.sign(f);V(n,r,y,a,l,(C,e)=>m*((z-A)*(e-P)-(C-A)*(w-P))>=-0.6&&m*((g-z)*(e-w)-(C-z)*(S-w))>=-0.6&&m*((A-g)*(e-S)-(C-g)*(P-S))>=-0.6)}}for(let{id:G,bounds:L}of $.boxes||[]){if(E.has(G))continue;let q=(L[3]-L[0])*0.08,k=(L[5]-L[2])*0.08;V(L[0]+q,L[2]+k,L[3]-q,L[5]-k,L[4])}for(let[G,L,q,k,j]of $.trees||[]){if(Math.abs(G-Z)>M+j||Math.abs(L-Y)>M+j)continue;let[A,P]=Q(G-j,L-j),[z,w]=Q(G+j,L+j);for(let g=Math.max(0,P);g<=Math.min(B-1,w);g++)for(let S=Math.max(0,A);S<=Math.min(B-1,z);S++){let n=W+(S+0.5)*1.5-G,y=H+(g+0.5)*1.5-L;if(n*n+y*y>j*j)continue;let r=g*B+S;U[r]=Math.max(U[r],q),D[r]=Math.min(D[r],k)}}return{n:B,x0:W,z0:H,solid:I,crown:U,crownLow:D}}function L3($,Z,Y,M,E=!0,B=null){let W=Math.PI/180,H=Math.cos(M*W),I=[Math.sin(Y*W)*H,Math.sin(M*W),Math.cos(Y*W)*H],[U,D,Q,V,G,L]=Z,q=Math.max(1,G-D),k=[],j=(f,l,m,C,e,J1)=>{let $1=f*I[0]+l*I[2];if($1<0.12)return;for(let D1=0;D1<5;D1++)for(let[N1,X1]of[[0,2],[0.3,1.2],[0.65,0.7]]){let j1=(D1+0.5)/5,w1=Math.min(1.5,q*0.3);k.push([m+(e-m)*j1+f*0.6,D+w1+(q-w1)*N1*0.9,C+(J1-C)*j1+l*0.6,$1*X1])}};j(0,1,U,L,V,L),j(0,-1,U,Q,V,Q),j(1,0,V,Q,V,L),j(-1,0,U,Q,U,L);for(let f=0;f<3;f++)for(let l=0;l<3;l++)k.push([U+(V-U)*(f+0.5)/3,G+0.3,Q+(L-Q)*(l+0.5)/3,0.35]);if(B)for(let f of[-3,0,3])for(let l of[1.2,3.5,Math.min(q,8)]){let m=B[0]+I[2]*f+I[0]*0.8,C=B[1]-I[0]*f+I[2]*0.8;k.push([m,D+l,C,3])}let{n:A,x0:P,z0:z,solid:w,crown:g,crownLow:S}=$,n=-1e4;for(let f=0;f<w.length;f++){if(w[f]>n)n=w[f];if(g[f]>n)n=g[f]}let y=1.0499999999999998/Math.max(0.2,Math.hypot(I[0],I[2])),r=0,a=0;for(let[f,l,m,C]of k){let e=0;for(let J1=y;;J1+=y){let $1=f+I[0]*J1,D1=l+I[1]*J1,N1=m+I[2]*J1;if(D1>n)break;let X1=Math.floor(($1-P)/1.5),j1=Math.floor((N1-z)/1.5);if(X1<0||j1<0||X1>=A||j1>=A)break;let w1=j1*A+X1;if(D1<w[w1]+2){e=1;break}if(E&&D1<g[w1]&&D1>S[w1]){if(e+=0.3,e>=1){e=1;break}}}r+=e*C,a+=C}return a?r/a:0}var p3=35,m3=20,E0=14,P0=24;function a5($,Z,Y,M,{turn:E=!0,maxPitch:B=p3,turnLimit:W=45,trees:H=!0,entrance:I=null}={}){let U=E?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((V)=>Math.abs(V)<=W):[0],D=[M];for(let V=Math.ceil((M+1)/5)*5;V<=B;V+=5)D.push(V);let Q={azimuth:Y,pitch:M,hidden:L3($,Z,Y,M,H,I),cost:0};if(Q.cost=Q.hidden,Q.hidden<0.08)return Q;for(let V of U)for(let G of D){if(!V&&G===M)continue;let L=L3($,Z,Y+V,G,H,I),q=L+0.0045*Math.abs(V)+0.006*(G-M);if(q<Q.cost)Q={azimuth:Y+V,pitch:G,hidden:L,cost:q}}return Q}function t5($,Z,Y,{entrance:M=null,aspect:E=1,free:B=1,shift:W=0,low:H=0.22,extent:I=0,least:U=22,wall:D=0,roof:Q=1,over:V=Q}={}){let G=Z*Math.PI/180,L=Y*Math.PI/180,q=Math.sin(G),k=Math.cos(G),j=Math.cos(G),A=-Math.sin(G),P=($[0]+$[3])/2,z=($[2]+$[5])/2,w=($[3]-$[0])/2,g=($[5]-$[2])/2,S=P,n=z;if(M)[S,n]=M;else if(Math.max(w,g)>10.5){let o1=0.92*Math.min(Math.abs(q)>0.001?w/Math.abs(q):1e9,Math.abs(k)>0.001?g/Math.abs(k):1e9);S=P+q*o1,n=z+k*o1}let y=0,r=0,a=0;for(let o1 of[$[0],$[3]])for(let d1 of[$[2],$[5]])for(let W2 of[$[1],$[4]]){let y1=o1-S,W1=d1-n,x=y1*j+W1*A;y=Math.min(y,x),r=Math.max(r,x),a=Math.max(a,-(y1*q+W1*k)*Math.sin(L)+(W2-$[1])*Math.cos(L))}let l=1.08*Math.min(r-y,M?90:1e9)/Math.max(E,0.8),m=a/((0.47+H)*B),C=I||Math.max(U,l,Math.min(m,1.5*Math.max(l,40)*Math.max(1,0.75/B))),e=(D||$[4]-$[1])*Math.cos(L),J1=Math.max(0,a-e),$1=W-H*B,D1=(o1)=>Math.max(0,(0.5-$1)*o1-e)/o1,X1=[((o1)=>Math.min(J1/o1,D1(o1)))(C),D1(C)];if(X1[0]>V){if(C=Math.max(U,Math.min(C,e/Math.max(0.05,0.5-$1-Q))),D1(C)>Q)$1=Math.min(W+0.08,0.5-Q-e/C)}let j1=C*E,w1=Math.max(-j1/6,Math.min(j1/6,(y+r)/2)),F1=-$1*C/Math.max(0.2,Math.sin(L));return{target:[S-q*F1+j*w1,$[1],n-k*F1+A*w1],extent:C,entrance:[S,n],width:r-y,roof:[...X1,D1(C)]}}import*as C2 from"three";var e5={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},_3=48,t8=0.9,c3=1.12,G7=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],$6=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],U7=[0.25,0.2,0.06,0.24,0.28,0.1],O0={...I1,bikeExtras:{value:1},bikeScale:{value:0.05}},D7=`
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
}`,I7=`
${t2}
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
}`;function A7(){let $=[],Z=[],Y=[],M=[];function E(G,L,q,k,j,A,P){let z=[G,L,q,k];for(let w of[0,1,2,0,2,3])$.push(...z[w]),Z.push(...j),M.push(A),Y.push(...P?P[w]:[0,0])}E([-t8,0,0],[t8,0,0],[t8,c3,0],[-t8,c3,0],[0,0,1],0,[[-t8,0],[t8,0],[t8,c3],[-t8,c3]]);let B=0.31,W=1.01;E([B-0.02,W,-0.28],[B+0.02,W,-0.28],[B+0.02,W,0.28],[B-0.02,W,0.28],[0,1,0],1),E([B+0.02,W-0.025,-0.28],[B+0.02,W-0.025,0.28],[B+0.02,W+0.005,0.28],[B+0.02,W+0.005,-0.28],[1,0,0],1),E([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let H=0.47,I=0.79,U=0.8,D=0.99,Q=0.17;E([H,U,-Q],[I,U,-Q],[I,D,-Q],[H,D,-Q],[0,0,-1],3),E([I,U,Q],[H,U,Q],[H,D,Q],[I,D,Q],[0,0,1],3),E([I,U,-Q],[I,U,Q],[I,D,Q],[I,D,-Q],[1,0,0],3),E([H,U,Q],[H,U,-Q],[H,D,-Q],[H,D,Q],[-1,0,0],3),E([H,U,-Q],[H,U,Q],[I,U,Q],[I,U,-Q],[0,1,0],3);let V=new C2.InstancedBufferGeometry;return V.setAttribute("position",new C2.Float32BufferAttribute($,3)),V.setAttribute("normal",new C2.Float32BufferAttribute(Z,3)),V.setAttribute("uv",new C2.Float32BufferAttribute(Y,2)),V.setAttribute("part",new C2.Float32BufferAttribute(M,1)),V}function L7($,Z){let Y=[],M=[],E=[],B=[0.3,0.72,0.74],W=[0.17,0.55,0.47];for(let[I,U,D,Q,V,G]of $){let L=-Q,q=D,k=Z(I,U),P=(a,f,l)=>[I+D*a+L*f,k+l,U+Q*a+q*f],z=(a)=>2.3+0.55*Math.cos(Math.PI*a/G),w=(a,f,l,m)=>{let C=[f[0]-a[0],f[1]-a[1],f[2]-a[2]],e=[l[0]-a[0],l[1]-a[1],l[2]-a[2]],J1=[C[1]*e[2]-C[2]*e[1],C[2]*e[0]-C[0]*e[2],C[0]*e[1]-C[1]*e[0]],$1=Math.hypot(...J1)||1;if(J1[1]<0)J1.forEach((D1,N1)=>J1[N1]=-J1[N1]);for(let D1 of[a,f,l])Y.push(...D1),M.push(...m),E.push(J1[0]/$1,J1[1]/$1,J1[2]/$1)},g=(a,f,l,m,C)=>{w(a,f,l,C),w(a,l,m,C)},S=V/2,n=6,y=[...Array(7)].map((a,f)=>-G/2+G*f/6);for(let a=0;a<6;a++){let[f,l]=[y[a],y[a+1]];g(P(-S,f,z(f)),P(S,f,z(f)),P(S,l,z(l)),P(-S,l,z(l)),B)}let r=Math.max(2,Math.round(V/3.6));for(let a=0;a<=r;a++){let f=-S+0.15+(V-0.3)*a/r;for(let l of[-1,1]){let m=l*(G/2-0.25);g(P(f-0.045,m,0),P(f+0.045,m,0),P(f+0.045,m,z(m)),P(f-0.045,m,z(m)),W),g(P(f,m-0.045,0),P(f,m+0.045,0),P(f,m+0.045,z(m)),P(f,m-0.045,z(m)),W)}for(let l=0;l<6;l++){let[m,C]=[y[l],y[l+1]];g(P(f-0.04,m,z(m)-0.12),P(f+0.04,m,z(m)-0.12),P(f+0.04,C,z(C)-0.12),P(f-0.04,C,z(C)-0.12),W)}}for(let a of[-1,1]){let f=a*(G/2-0.25);g(P(-S,f,z(f)-0.2),P(S,f,z(f)-0.2),P(S,f,z(f)-0.02),P(-S,f,z(f)-0.02),W)}}let H=new C2.BufferGeometry;return H.setAttribute("position",new C2.Float32BufferAttribute(Y,3)),H.setAttribute("color",new C2.Float32BufferAttribute(M,3)),H.setAttribute("normal",new C2.Float32BufferAttribute(E,3)),H.computeBoundingSphere(),H}var _7=()=>new C2.ShaderMaterial({uniforms:I1,vertexColors:!0,side:C2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${t2}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function d3($){let Z=Math.sin($*12.9898)*43758.5453;return Z-Math.floor(Z)}function J6($,Z,Y,M){let E=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",B=new C2.Group;B.name="street-life",$.add(B);let W=null,H=!1,I=null,U=null,D=null,Q=null,V=!1,G=null,L="",q=()=>E?null:e5[o2.tier];function k(){if(H||W||!q())return;H=!0,fetch("art/environment/street-life.json").then((w)=>{if(!w.ok)throw Error("street-life");return w.json()}).then((w)=>{if(W=w,j(),G)z(...G)}).catch((w)=>{H=!1,console.warn("Street life",w)})}function j(){let w=[],g=[],S=[],n=[],y=[];for(let[m,C,e,J1,$1,D1,N1,X1,j1]of W.rows){let w1=U7[D1]??0.25;for(let F1=0;F1<$1;F1++){let o1=d3(X1*31.7+F1*7.13+m*0.01);if(o1>N1)continue;let d1=d3(o1*91.3+F1),W2=d3(d1*57.1+X1),y1=m+e*F1*W.pitch+(W2-0.5)*0.08,W1=C+J1*F1*W.pitch,x=j1+(d1-0.5)*0.32+(W2<0.08?Math.PI:0),Y1=(d1-0.5)*0.24,L1=y1+Math.cos(j1)*Y1,P1=W1+Math.sin(j1)*Y1;w.push(L1),g.push(P1),S.push(Y(L1,P1)),n.push(x);let x1=d3(X1*3.1+Math.floor(F1/6)*17.7),u1=x1<w1,t=u1?G7[Math.floor(x1/w1*3)%3]:$6[Math.floor(d1*$6.length*0.999)];y.push(Math.round(t[0]*255),Math.round(t[1]*255),Math.round(t[2]*255),u1||d1>0.62?255:0)}}I={px:Float32Array.from(w),pz:Float32Array.from(g),py:Float32Array.from(S),yaw:Float32Array.from(n),colour:Uint8Array.from(y),count:w.length},U=new Map;for(let m=0;m<I.count;m++){let C=Math.floor(I.px[m]/_3)+","+Math.floor(I.pz[m]/_3);if(!U.has(C))U.set(C,[]);U.get(C).push(m)}let r=A7(),a=e5.high.count,f=new C2.InstancedBufferAttribute(new Float32Array(a*4),4),l=new C2.InstancedBufferAttribute(new Uint8Array(a*4),4,!0);if(f.setUsage(C2.DynamicDrawUsage),l.setUsage(C2.DynamicDrawUsage),r.setAttribute("iPose",f),r.setAttribute("iColor",l),r.instanceCount=0,D=new C2.Mesh(r,new C2.ShaderMaterial({uniforms:O0,vertexShader:D7,fragmentShader:I7,side:C2.DoubleSide})),D.frustumCulled=!1,D.visible=!1,B.add(D),W.sheds.length)Q=new C2.Mesh(L7(W.sheds,Y),_7()),Q.layers.enable(2),B.add(Q);P()}function A(w){if(!W||V===w)return;V=w;for(let g of W.hide)for(let S of Z)if(S.architecture?.replace(g,w))break}function P(){let w=q();if(Q)Q.visible=!!w;if(A(!!w),!w&&D)D.visible=!1;L="",M()}function z(w,g){G=[w.clone(),g];let S=q();if(!S){if(D?.visible)D.visible=!1,M();return}if(!W){k();return}let n=g/Math.max(320,innerHeight);if(O0.bikeScale.value=n,g>S.span||n>0.12){if(D.visible)D.visible=!1,M();return}O0.bikeExtras.value=S.extras&&g<260?1:0;let y=g*1.35+20,r=y*0.2,a=[Math.round(w.x/r),Math.round(w.z/r),Math.round(Math.log2(g)*4),S.count].join("/");if(a===L){if(!D.visible)D.visible=!0,M();return}L=a;let f=[],l=Math.floor((w.x-y)/_3),m=Math.floor((w.x+y)/_3),C=Math.floor((w.z-y)/_3),e=Math.floor((w.z+y)/_3);for(let X1=l;X1<=m;X1++)for(let j1=C;j1<=e;j1++){let w1=U.get(X1+","+j1);if(!w1)continue;for(let F1 of w1){let o1=Math.hypot(I.px[F1]-w.x,I.pz[F1]-w.z);if(o1<y)f.push(o1,F1)}}let J1=[];for(let X1=0;X1<f.length;X1+=2)J1.push(X1);if(J1.length>S.count)J1=J1.sort((X1,j1)=>f[X1]-f[j1]).slice(0,S.count);let $1=D.geometry,D1=$1.attributes.iPose,N1=$1.attributes.iColor;J1.forEach((X1,j1)=>{let w1=f[X1+1];D1.array.set([I.px[w1],I.py[w1],I.pz[w1],I.yaw[w1]],j1*4),N1.array.set(I.colour.subarray(w1*4,w1*4+4),j1*4)}),$1.instanceCount=J1.length,D1.clearUpdateRanges(),N1.clearUpdateRanges(),D1.addUpdateRange(0,J1.length*4),N1.addUpdateRange(0,J1.length*4),D1.needsUpdate=N1.needsUpdate=!0,D.visible=J1.length>0,M()}return $8(()=>{if(W)P();else k();if(G)z(...G)}),k(),{group:B,update:z,stats:()=>({loaded:!!W,bikes:I?.count||0,shown:D?.visible?D.geometry.instanceCount:0,sheds:W?.sheds.length||0})}}async function x9($,Z,Y,M){let E=()=>$.isConnected,B=(X)=>$.querySelector("#"+X),W=B("orbit-status"),H=B("view"),I=B("view")?.querySelector(".sky-wash"),U=B("orbit-canvas"),D=B("place"),Q=n1.MathUtils.clamp,V=n1.MathUtils.degToRad,G=n1.MathUtils.radToDeg,L={clientWidth:0,clientHeight:0};function q(){L.clientWidth=H.clientWidth,L.clientHeight=H.clientHeight}q();let k=new URLSearchParams(location.search).get("pixel")==="1",j=window.CAMPUS,A=new Map([...window.PKU_BUILDINGS,...j.landscapes,...j.places].map((X)=>[X.id,X])),P=new n1.Raycaster,z=new n1.Vector2,w;function g(X){Y?.(!1,X)}let S=(X)=>F8(X,{tries:2,onRetry:(T,u)=>console.warn("Retrying map data",u,T?.message||T)}),n=u2("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:Y8}),y=[L0("art/3d/",n),S(()=>J0()),u2("data/heritage-trees.json",{fetcher:Y8}),u2("data/map-names.json",{fetcher:Y8}),S(()=>J0("art/tsinghua/")),L0("art/tsinghua/",P3("catalog")),P3("places"),u2("art/environment/scene.json?v=20261203s",{fetcher:Y8}),u2("art/environment/water-tiles.json",{fetcher:Y8}),S(()=>L5())],r=0,[a,f,l,m,C,e,J1,$1,D1,N1]=await Promise.all(y.map((X)=>X.then((T)=>{return M?.(30+Math.round(36*++r/y.length),"正在载入地形与道路"),T})));Promise.all([a.geometry,e.geometry]).then(r0);let X1=a.catalog,j1=e.catalog,w1=(X,T)=>X>=f.info.bounds[0]&&T>=f.info.bounds[1]&&X<=f.info.bounds[2]&&T<=f.info.bounds[3],F1={...f,info:{...f.info,labels:[...f.info.labels,...C.info.labels]},height:(X,T)=>w1(X,T)?f.height(X,T):C.height(X,T),set:(X,T)=>{f.set(X,T),C.set(X,T)}};for(let X of J1)if(!A.has(X.id))A.set(X.id,{...X,campus:"thu"});for(let X of m){let T=A.get(X.id);A.set(X.id,{...T,...X,name:X.guide?X.name:T?.name||X.name,aliases:[...new Set([...X.aliases||[],X.name,T?.name].filter(Boolean))]})}H6(A),A.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let o1={...B6,...Q6(X1)};X1.models=X1.models.filter((X)=>!o1[X.id]);for(let X of Object.keys(o1))A.delete(X);for(let[X,T]of[[X1,f],[j1,C]])for(let u of X.models){let B1=T.info.offsets[u.id]??T.height(u.origin[0],u.origin[2]);u.origin[1]+=B1,u.bounds[1]+=B1,u.bounds[4]+=B1}try{w=await F8(()=>new n1.WebGLRenderer({canvas:U,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(X){throw Object.assign(Error("WebGL initialization failed",{cause:X}),{code:"graphics"})}K6(w.getContext());let d1=k&&new URLSearchParams(location.search).get("bake")==="1";if(d1)for(let X of G3)Object.assign(E2(X),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(d1)l3("high","override");w.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let W2=new n1.WebGLRenderTarget(1,1);t0((X)=>{let T=w.getRenderTarget();w.setRenderTarget(W2);try{return w.compileAsync(X,W1,y1)}finally{w.setRenderTarget(T)}});let y1=new n1.Scene;y1.background=new n1.Color(15197654);let W1=new n1.OrthographicCamera(-100,100,100,-100,0.1,1e4),x=new Q0(W1,U);function Y1(X){x.mouseButtons.LEFT=X?n1.MOUSE.ROTATE:n1.MOUSE.PAN,x.mouseButtons.RIGHT=n1.MOUSE.ROTATE,B("pan-mode").setAttribute("aria-pressed",String(!X)),B("rotate-mode").setAttribute("aria-pressed",String(X));let T=k?"拖动平移":X?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",u=k?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";H.setAttribute("aria-label",(k?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?u:T+"。滚轮缩放。")),$.querySelector(".hint").textContent=T+"　/　滚轮缩放　/　点击建筑定位"}B("pan-mode").onclick=()=>Y1(!1),B("rotate-mode").onclick=()=>Y1(!0),Y1(!1),x.minPolarAngle=V(25),x.maxPolarAngle=V(70),x.screenSpacePanning=!1,x.enableDamping=!1,x.rotateSpeed=0.65,x.zoomSpeed=1.05,x.zoomToCursor=!0;let L1=new Map([...X1.models,...j1.models].map((X)=>[X.id,X]));for(let X of A.values()){let T=X.members?.map((u)=>L1.get(u)).filter(Boolean);if(T?.length)X.bounds=[0,1,2].map((u)=>Math.min(...T.map((B1)=>B1.bounds[u]))).concat([3,4,5].map((u)=>Math.max(...T.map((B1)=>B1.bounds[u]))))}for(let X of X1.models)if(!A.has(X.id))A.set(X.id,{id:X.id,name:"未命名建筑 "+X.id.split("/").pop(),district:"未命名建筑"});let P1=new Intl.Collator("zh-CN",{numeric:!0}),x1=new Set(j.places.map((X)=>X.id)),u1=new Map;for(let X of[...A.values()].sort((T,u)=>P1.compare(T.name,u.name))){let T=x1.has(X.id)?"校园地标":X.district||"建筑";if(!u1.has(T)){let u=document.createElement("optgroup");u.label=T,u1.set(T,u)}u1.get(T).append(new Option(X.name,X.id))}if(u1.has("校园地标"))D.append(u1.get("校园地标"));for(let[X,T]of u1)if(X!=="校园地标")D.append(T);let t=!1,v1=null,m1=0,C1,J2,c="",K=!1,J,N,F,O,R,b,d=B("place-card"),M1=(X,T)=>[39.992-T/111034.48,116.304+X/85403.82];function E1(X){let T=A.get(X),u=L1.get(X);if(u)return[u.origin[0],u.origin[2]];if(T?.bounds)return[(T.bounds[0]+T.bounds[3])/2,(T.bounds[2]+T.bounds[5])/2];if(T?.point)return T.point;let B1=V2.anchor(T);return[B1.x,B1.z]}function A1(X){let T=A.get(X);if(!T){d.hidden=!0;return}let u=T.campus==="thu"||(T.district||"").startsWith("清华")?"清华大学":"北京大学",B1=x1.has(T.id)?"校园地标":T.district||"建筑";B("place-kicker").textContent=B1.includes("清华")||B1.includes("北大")||B1==="校园地标"?B1+" · "+u:u+" · "+B1,B("place-name").textContent=T.name;let V1=W6(T.name,T.aliases),T1=T.heightNote?"高度 "+T.heightNote:V1.length?"又称 "+V1.join(" · "):"",z1=B("place-note");z1.textContent=T1,z1.hidden=!T1;let[F2,g2]=M1(...E1(X));d.dataset.coords=F2.toFixed(5)+", "+g2.toFixed(5);let U2=B("place-copy");U2.lastChild.textContent="复制坐标",U2.title=d.dataset.coords,d.hidden=!1}function p(X){if(X===c&&d.hidden===!X)return;if(c=X,D.value=X,A1(X),X)Z1(X)}function K1(){try{let X=JSON.parse(localStorage.getItem("campus-recent-places-v1")||"[]");return Array.isArray(X)?X.filter((T)=>typeof T==="string"):[]}catch{return[]}}function Z1(X){try{localStorage.setItem("campus-recent-places-v1",JSON.stringify([X,...K1().filter((T)=>T!==X)].slice(0,5)))}catch{}}B("place-close").onclick=()=>{p(""),N8(),Y2(),clearTimeout(J2),J2=setTimeout(Q2,100)},B("place-locate").onclick=()=>{if(c)Q1(c)},B("place-sun").onclick=()=>{let X=B("env-button");if(X.getAttribute("aria-expanded")!=="true")X.click()},B("place-copy").onclick=async()=>{let X=B("place-copy"),T=X.lastChild;try{await navigator.clipboard.writeText(d.dataset.coords),T.textContent="已复制"}catch{T.textContent=d.dataset.coords}clearTimeout(X._reset),X._reset=setTimeout(()=>{T.textContent="复制坐标"},1800)},new ResizeObserver(()=>{$.style.setProperty("--place-card-h",(d.hidden?0:d.offsetHeight)+"px")}).observe(d);let O1=new n1.Group;y1.add(O1);let q1=p0(w),h1=I0(y1,[...f.info.trees,...C.info.trees,...$1.extraTrees||[],...$1.streetTrees||[],...$1.avenueTrees||[]],Y2,F1.height,$1.forms,()=>p1.invalidate(),o2.tier==="low"?new Set($1.streetTrees||[]):new Set,$1.hedges||[]),p1=H5(y1,w,h1,$1,F1.height,Y2,()=>{clearTimeout(J2),J2=setTimeout(Q2,180)},B,E),K2={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(X)=>O?.top(X)},V2=E5(A,L1,x1,F1,Q1,B("pins"),U),t1=()=>200/W1.zoom,R2=f0(w,D1,Y2),U1=Y6({onLost(){if(delete U.dataset.ready,cancelAnimationFrame(m1),m1=0,R2.stop(),o2.source!=="override"){let X=G3.indexOf(o2.tier);if(X>0)l3(G3[X-1],"recovery")}g("context")},onRestored(){delete U.dataset.ready,q1.invalidate(),p1.invalidate(),Y2()},onGiveUp:()=>g("graphics")});if(d1)window.__bake={look:(X,T,u)=>m2(new n1.Vector3(X,0,T),45,30,u),ready:()=>K&&Boolean(U.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:w,scene:y1,camera:W1,controls:x,env:p1,frames:q1,drawScene:(X)=>G1(X),render:()=>v2(),motion:(X)=>{k2=X}};for(let X of["input","change"])$.addEventListener(X,()=>q1.invalidate(),!0);function G1(X){let T=t1(),u=T>900,{farDetail:B1}=E2(),V1=u&&(B1===0||T>1500&&B1<2),T1=!V1?1:B1===0&&T>1500?4:2;f.merge(u,T1),C.merge(u,T1),h1.coarse(V1),F?.setWide(u),b?.setWide(u),J?.setWide(u),N?.setWide(u),p1.focus(x.target,W1);let z1=T>=350;if(z1)J?.shadowPass(!0),N?.shadowPass(!0);try{p1.renderShadow(q1.damageDraw)}finally{if(z1)J?.shadowPass(!1),N?.shadowPass(!1)}w.render(y1,X)}function M2(){if(K&&t&&E()&&!m1)m1=requestAnimationFrame(v2)}let q2=0,p2=[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")],T2=new Uint8Array(4096);function U8(){let X=w.getContext();if(!X||w.getRenderTarget())return;let T=U.getBoundingClientRect(),u=w.getPixelRatio();for(let B1 of p2){let V1=B1.getBoundingClientRect();if(!V1.width||V1.bottom<T.top||V1.top>T.bottom||V1.right<T.left||V1.left>T.right)continue;let T1=Math.min(32,Math.max(1,Math.round(V1.width*u))),z1=Math.min(32,Math.max(1,Math.round(V1.height*u))),F2=Math.round((V1.left-T.left+V1.width/2)*u-T1/2),g2=Math.round((T.bottom-V1.bottom+V1.height/2)*u-z1/2);try{X.readPixels(Math.max(0,F2),Math.max(0,g2),T1,z1,X.RGBA,X.UNSIGNED_BYTE,T2)}catch{return}let U2=0,D2=0,N2=0;for(let Q8=0;Q8<T1*z1*4;Q8+=16){let x8=(T2[Q8]*0.299+T2[Q8+1]*0.587+T2[Q8+2]*0.114)/255;U2+=x8,D2+=x8*x8,N2++}let s2=U2/N2,a2=Math.sqrt(Math.max(0,D2/N2-s2*s2)),l2=s2<0.64&&(s2>0.1||a2>0.06);if(window.__orbit)(window.__orbit.chrome??={})[B1.className.split(" ")[0]]={mean:+s2.toFixed(3),sd:+a2.toFixed(3),dense:l2};if(B1.dataset.backdrop==="dense"!==l2)if(l2)B1.dataset.backdrop="dense";else delete B1.dataset.backdrop}}function Y2(){q1.invalidate(),M2()}Y2.damage=(X)=>{q1.damage(X),M2()};function v2(){if(m1=0,!E())return;if(!U1.canDraw(w.getContext()))return;let X=f.thematic,T=E2(),u=K&&!d1&&o2.tier!=="low"&&X.envPhysical.value&&X.water.value&&X.envIce.value<0.5&&t1()<850&&R2.eligible(W1)?1-n1.MathUtils.smoothstep(t1(),600,850):0,B1=q1.capture(W1,(U2)=>{F1.set("waterMask",!0),I1.envHeightMask.value=1;try{G1(U2)}finally{F1.set("waterMask",!1),I1.envHeightMask.value=0}},1,T.msaa,u>0?R2.reach(W1):0),V1=performance.now();if(R2.present(W1,B1,u),K2.center=x.target,V2.render(W1,H,t1(),c,K2),!k2&&V1-q2>280)q2=V1,U8();if(!U.dataset.ready)U.dataset.ready="true",W.textContent="",Y?.(!0),a0();if(K2.coordinates){let{x:U2,z:D2}=x.target,[N2,s2,a2,l2]=C.info.bounds,Q8=U2>=N2&&U2<=a2&&D2>=s2&&D2<=l2;B("ground-readout").textContent=(116.304+U2/85403.82).toFixed(5)+"° E　"+(39.992-D2/111034.48).toFixed(5)+"° N"+(Q8?"　地形约 "+(F1.height(U2,D2)+F1.info.datum).toFixed(1)+" m":"")}let T1=G(x.getAzimuthalAngle()),z1=90-G(x.getPolarAngle()),F2=G(Math.atan2(Math.sin(V(T1)),Math.sin(V(z1))*Math.cos(V(T1))));B("north").style.transform="rotate("+F2+"deg)";{let U2=B("angle"),D2=Math.round(z1)+"°";if(U2.value!==D2)U2.value=D2,U2.setAttribute("aria-label","俯角 "+D2),U2.title="俯角 "+D2+"（视线与地面的夹角）"}let g2=k?"":(0.12+0.88*n1.MathUtils.smoothstep(t1(),220,1500)).toFixed(2);if(I&&I.style.opacity!==g2)I.style.opacity=g2;U.dataset.azimuth=T1.toFixed(2),U.dataset.pitch=z1.toFixed(2),U.dataset.span=t1().toFixed(2)}let k2=!1,d2;function b2(){if(!K||!t||!E()||C1)return;C1=setTimeout(()=>{if(C1=0,!E())return;W1.updateMatrixWorld();let X=t1()/Math.max(1,L.clientHeight),T=(L.clientWidth+L.clientHeight)*X;for(let u of[f,C])u.detail(X,x.target,T);F?.detail(X),J?.update(W1,L,t1(),c),N?.update(W1,L,t1(),c),O?.update(W1,L,t1()),h1.update(x.target,t1(),{azimuth:x.getAzimuthalAngle(),pitch:Math.PI/2-x.getPolarAngle(),aspect:W1.right/W1.top}),R?.update(x.target,t1())},k2?150:85)}function Q2(){if(!E())return;let X=new URLSearchParams;if(p1.write(X),c)X.set("place",c);if(o2.source==="override")X.set("quality",o2.tier);X.set("at",[x.target.x,x.target.y,x.target.z].map((u)=>u.toFixed(1)).join(",")),X.set("orbit",[G(x.getAzimuthalAngle()),90-G(x.getPolarAngle()),t1()].map((u)=>u.toFixed(1)).join(",")),history.replaceState(null,"","#"+X),Z?.();let T=B("pixel-link");if(T.setAttribute("data-camera-link",""),T.href="index.html?pixel=1#"+X,B("atlas-link").href="pixel.html#"+X,k)$.querySelector("nav [data-resume=orbit]").href="index.html#"+X}function N8(){if(v1)v1=null,h1.cut(null)}function $2(){if(v1&&(c!==v1.id||t1()>320||Math.hypot(x.target.x-v1.tx,x.target.z-v1.tz)>45))N8();h0(W1,x,C.info.bounds),M2(),b2(),clearTimeout(J2),J2=setTimeout(Q2,220)}x.addEventListener("change",$2);function m2(X,T,u,B1,V1=20){x.maxPolarAngle=V(90-V1);let T1=V(k?45:T),z1=V(k?30:Q(u,V1,65)),F2=3600;x.target.copy(X),W1.position.set(X.x+F2*Math.sin(T1)*Math.cos(z1),X.y+F2*Math.sin(z1),X.z+F2*Math.cos(T1)*Math.cos(z1)),W1.zoom=Q(200/B1,x.minZoom,x.maxZoom),W1.updateProjectionMatrix(),x.update(),$2()}let d8=new n1.Vector2;function _8(){if(!E())return;let{clientWidth:X,clientHeight:T}=L,u=X/T;W1.left=-100*u,W1.right=100*u,W1.top=100,W1.bottom=-100,x.minZoom=200/Math.max(5700,6000/u),x.maxZoom=50;let B1=E2(),V1=k?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,B1.maxDpr,Math.sqrt(B1.pixelBudget/(X*T)));U.style.imageRendering=k?"pixelated":"auto";let T1=w.getSize(d8);if(w.getPixelRatio()!==V1||T1.x!==X||T1.y!==T)w.setPixelRatio(V1),w.setSize(X,T,!1);q1.invalidate(),W1.updateProjectionMatrix(),$2()}x.addEventListener("start",()=>{if(clearTimeout(d2),k2)return;k2=!0,$.classList.add("manipulating"),O?.motion(!0),p1.motion(!0)}),x.addEventListener("end",()=>{clearTimeout(d2),d2=setTimeout(()=>{if(k2=!1,$.classList.remove("manipulating"),O?.motion(!1),p1.motion(!1),!E())return;b2(),M2()},360)});let W8=null,f2=null,a1=null,J8=()=>{return W8??=[...f.info.trees,...C.info.trees,...$1.extraTrees||[],...$1.streetTrees||[],...$1.avenueTrees||[]].map(([,X,T,u])=>{let B1=F1.height(X,T);return[X,T,B1+8.3*u,B1+2.6*u,3.4*u]}),f2??=i8.flatMap((X)=>X.replaces.map((T)=>L1.get(T)).filter(Boolean).map((T)=>({id:T.id,bounds:T.bounds}))),{boxes:f2,trees:W8}},n2=null,R8=null;function k8(X){if(n2)return n2[X]||null;R8??=u2("data/building-fronts.json").then((T)=>{if(n2=T,a1&&c===a1.id&&a1.view?.equals(W1.position)&&W1.zoom===a1.zoom)Q1(a1.id)},()=>{n2={}});return}function s(X,T,u){if(!T||H.clientWidth>=H.clientHeight)return{};if(X)return X.roof?{roof:X.roof,over:0,...X.near?{least:X.near}:{}}:{};return u<=P0+1?{roof:0.25,over:0.2}:{}}function Q1(X){if(X==="thu/avenue"){i2("avenue");return}let T=A.get(X),u=T?.bounds?T.members.map((M8)=>L1.get(M8)).filter(Boolean):null,B1=L1.get(X)||(u?{bounds:T.bounds}:null);if(!T)return;p(X),a1=null,N8();let V1=i8.find((M8)=>M8.place===X&&M8.at),T1,z1;if(B1)z1=B1.bounds,T1=u?new n1.Vector3((z1[0]+z1[3])/2,z1[1],(z1[2]+z1[5])/2):new n1.Vector3(...B1.origin);else if(V1){let[M8,S8]=V1.at,y8=F1.height(M8,S8),I8=V1.radius;T1=new n1.Vector3(M8,y8+1,S8),z1=[M8-I8*0.7,y8,S8-I8*0.7,M8+I8*0.7,y8+Math.max(3,Math.min(10,I8*0.6)),S8+I8*0.7]}else T1=V2.anchor(T),z1=[T1.x-3,T1.y-0.5,T1.z-3,T1.x+3,T1.y+3,T1.z+3];let F2=Math.max(0.95,H.clientWidth/H.clientHeight),g2=Math.hypot(z1[3]-z1[0],z1[5]-z1[2]),U2=z1[4]-z1[1],D2=Math.max(22,1.24*g2/F2,1.2*(g2*0.48+U2*0.85));if(!B1&&!V1)D2=X==="relation/21716245"?320:135;let N2=M0(X)||(u?.length?M0(u[0].id):null);if(N2?.phone&&H.clientWidth<H.clientHeight)N2={...N2,...N2.phone};let s2=!N2&&B1&&!u?k8(X):null,a2=N2?N2.azimuth:s2?s2[2]:B1||V1?0:G(x.getAzimuthalAngle()),l2=N2?N2.tilt:B1||V1?P0:Math.min(45,90-G(x.getPolarAngle())),Q8=N2?.look||N2?.front||(s2?s2.slice(0,2):null);if(N2)D2=Math.max(D2,30);if(N2?.extent)D2=N2.extent;let x8=T1;if((B1||V1)&&!k){let M8=[J?.surfaces(),N?.surfaces()].filter(Boolean);a1=M8.length<2||s2===void 0?{id:X}:null;let S8=r5({meshes:M8,...J8()},(z1[0]+z1[3])/2,(z1[2]+z1[5])/2,Math.min(260,Math.max(90,D2*1.6)),new Set([X,...(u||[]).map((u8)=>u8.id)])),y8=!!(N2||s2);if(!y8&&B1)a2=(z1[3]-z1[0]>=z1[5]-z1[2]?[0,180]:[-90,90]).map((v8)=>[v8,L3(S8,z1,v8,l2,!1)+(v8===0||v8===-90?0:0.04)]).sort((v8,N3)=>v8[1]-N3[1])[0][0];let I8=N2?.tilt<m3,o8=I8?{azimuth:a2,pitch:Math.max(E0,l2)}:a5(S8,z1,a2,Q(l2,m3,p3),{turn:!0,maxPitch:p3,turnLimit:N2?30:y8?45:90,trees:!y8,entrance:Q8});if(Math.abs(o8.azimuth-a2)>20)Q8=null;a2=o8.azimuth,l2=o8.pitch;let P8=I2(),K8=t5(z1,a2,l2,{entrance:Q8,aspect:H.clientWidth/H.clientHeight,free:P8.free,shift:(P8.bottom-P8.top)/2/P8.height,extent:N2?.extent||0,least:N2?30:22,low:N2?.low,wall:N2?.wall,...s(N2,B1&&!u,l2)});if(window.__orbit)window.__orbit.focus={id:X,azimuth:a2,pitch:l2,...K8};D2=K8.extent,x8=new n1.Vector3(...K8.target);let H3=N2?.look?N2.front:K8.entrance;K2.focusPin=N2?.front?{id:X,pt:new n1.Vector3(H3[0],z1[4]+1.3,H3[1])}:null;let E3=L3(S8,z1,a2,l2,!0,K8.entrance);if(I8||E3-L3(S8,z1,a2,l2,!1,K8.entrance)>0.05){let u8=V(a2);v1={id:X,x:K8.entrance[0],z:K8.entrance[1],dx:Math.sin(u8),dz:Math.cos(u8),r:I8?Q(0.45*K8.extent*H.clientWidth/H.clientHeight,4,40):Q(0.3*K8.width,4,14),tx:K8.target[0],tz:K8.target[2],...I8?{back:6}:{},length:Q((I8?20:16)/Math.tan(V(l2)),25,I8?80:60)},h1.cut(v1)}}if(m2(x8,a2,l2,D2,Math.min(m3,l2)),a1)a1.view=W1.position.clone(),a1.zoom=W1.zoom}let i1=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],s1=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],e1=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],Z2=()=>H.clientWidth<H.clientHeight||H.clientHeight<600;function I2(){let X=H.getBoundingClientRect(),T=0,u=0;for(let B1 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let V1=B1.getBoundingClientRect();if(!V1.height||V1.bottom<X.top||V1.top>X.bottom)continue;if((V1.top+V1.bottom)/2-X.top<X.height/2){if(!B1.matches(".location")||Z2()&&V1.width>0.35*X.width)T=Math.max(T,V1.bottom-X.top)}else u=Math.max(u,X.bottom-V1.top)}if(!d.hidden){let B1=d.getBoundingClientRect(),V1=parseFloat(getComputedStyle(d).translate.split(" ")[1])||0;if(B1.height&&B1.width>0.5*X.width)u=Math.max(u,X.bottom-(B1.top-V1)+10)}return{height:X.height,top:T,bottom:u,free:Q((X.height-T-u)/X.height,0.45,1)}}function w2(X,{pitch:T,from:u,to:B1,prefer:V1,side:T1,cost:z1,depth:F2=1.06}){let g2=H.clientWidth/H.clientHeight,U2=V(T),D2=null,{height:N2,top:s2,bottom:a2,free:l2}=I2();for(let o8=u;o8<=B1;o8+=5){let P8=V(o8),K8=[Math.sin(P8)*Math.cos(U2),Math.sin(U2),Math.cos(P8)*Math.cos(U2)],H3=[Math.cos(P8),-Math.sin(P8)],E3=[K8[1]*-Math.sin(P8),K8[2]*Math.cos(P8)-K8[0]*-Math.sin(P8),-K8[1]*Math.cos(P8)],u8=1/0,v8=-1/0,N3=1/0,C3=-1/0;for(let[S0,j0]of X){let z0=S0*H3[0]+j0*H3[1],k0=S0*E3[0]+j0*E3[2];u8=Math.min(u8,z0),v8=Math.max(v8,z0),N3=Math.min(N3,k0),C3=Math.max(C3,k0)}let q0=Math.max((C3-N3)*F2/l2,(v8-u8)*T1/g2),T0=q0*(1+z1*Math.abs(o8-V1));if(!D2||T0<D2.cost)D2={a:o8,cost:T0,extent:q0,cx:(u8+v8)/2,cy:(N3+C3)/2,xs:H3,up:E3}}let{xs:Q8,up:x8,cx:M8}=D2,S8=D2.cy+(s2-a2)/2/N2*D2.extent,y8=Q8[0]*x8[2]-Q8[1]*x8[0],I8=new n1.Vector3((M8*x8[2]-Q8[1]*S8)/y8,0,(Q8[0]*S8-M8*x8[0])/y8);m2(I8,D2.a,T,D2.extent)}function S2(){if(p(""),Z2()){w2([...s1,...e1],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let X=H.clientWidth/H.clientHeight;w2(i1,{pitch:59,from:-40,to:50,prefer:10,side:X<1?1.1:1.04,cost:X<1?0.001:0.003})}function D8(){let X=new URLSearchParams(location.hash.slice(1)),T=o1[X.get("place")]||X.get("place"),u=X6(location.hash);if(u)l3(u,"override"),o2.source="override";if(X.get("detail")==="lean"||X.get("detail")==="full")Z6(X.get("detail")==="lean");p1.restore(X);let B1=X.get("at")?.split(",").map(Number),V1=X.get("orbit")?.split(",").map(Number);if(B1?.length===3&&V1?.length===3&&[...B1,...V1].every(Number.isFinite)&&V1[2]>0){p(A.has(T)?T:""),m2(new n1.Vector3(Q(B1[0],C.info.bounds[0],C.info.bounds[2]),Q(B1[1],-10,100),Q(B1[2],C.info.bounds[1],C.info.bounds[3])),V1[0],V1[1],V1[2],Q(V1[1],E0,20));return}if(X.get("view")==="avenue"){i2("avenue");return}if(X.get("view")==="thu"){i2("thu");return}if(X.get("view")==="pku"){i2("pku");return}if(X.get("view")==="all"){S2();return}if(A.has(T)){Q1(T);return}S2()}function i2(X){if(p(""),X==="all"){S2();return}if(X==="avenue"){m2(new n1.Vector3(575,0,-950),0,64,Math.max(3470,850*H.clientHeight/H.clientWidth));return}if(Z2()){let T=H.clientWidth<H.clientHeight;if(X==="thu")w2(e1,{pitch:55,from:-25,to:25,prefer:10,side:T?0.92:1.06,cost:0.002});else w2(s1,{pitch:T?60:55,from:-10,to:40,prefer:20,side:T?0.8:1.1,cost:0.002});return}if(X==="thu")m2(new n1.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*H.clientHeight/H.clientWidth));else m2(new n1.Vector3(-130,0,0),38,53,Math.max(1680,2540*H.clientHeight/H.clientWidth))}B("campus-view").onchange=(X)=>{i2(X.target.value),X.target.value=""},f.onChange(Y2),C.onChange(Y2),y1.add(f.mesh,C.mesh);let Z8=0;function V8(){if(Z8++,M?.(Z8===2?96:85,Z8===2?"正在绘制首帧":"正在组装校园建筑"),Z8===2){if(p1.invalidate(),K=!0,a1&&c===a1.id&&a1.view?.equals(W1.position)&&W1.zoom===a1.zoom)Q1(a1.id)}b2(),Y2()}if(J=_0(O1,a,Y2,V8,g,f.thematic,"art/3d/",E,(X)=>A.get(X)?.name),N=_0(O1,e,Y2,V8,g,C.thematic,"art/tsinghua/",E,(X)=>A.get(X)?.name),O=m5(O1,[{campus:"pku",models:X1.models,architecture:J},{campus:"thu",models:j1.models,architecture:N}],F1.height,Y2,()=>p1.recast()),R=J6(y1,[{campus:"pku",architecture:J},{campus:"thu",architecture:N}],F1.height,Y2),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:J,thuArchitecture:N,landmarks:O,streetLife:R,scene:y1,camera:W1};F=_5(y1,f,Y2,F1.height,N1);let c2=J5();b=Z5(y1,C,c2,Y2),Promise.allSettled([N1.heavy,c2,h1.loaded]).then(s0);let _,v=new Promise((X)=>{_=X});Promise.all([q3,v]).then(()=>{let X=[J,N].filter((T)=>T.inView(W1)).map((T)=>T.requestAppearance());return Promise.allSettled(X)}).then(n0),M?.(74,"正在组装校园建筑");{let X=new n1.WebGLRenderTarget(1,1);w.setRenderTarget(X),w.compileAsync(y1,W1).catch(()=>{}).finally(()=>X.dispose()),w.setRenderTarget(null)}let h=B("zone-legend"),i=B("zone-list"),R1=[[f,F.data.districts],[C,C.info.districts]].flatMap(([X,T])=>T.map((u,B1)=>{let V1=[1,3,5].map((z1)=>parseInt(u.color.slice(z1,z1+2),16)/255);X.thematic.zoneColors.value[B1].set(...V1);let T1=document.createElement("button");return T1.type="button",T1.textContent=u.name,T1.style.setProperty("--zone",u.color),i.append(T1),T1.setAttribute("aria-pressed","false"),T1.onclick=()=>{i.querySelectorAll("button").forEach((N2)=>N2.setAttribute("aria-pressed",String(N2===T1))),f.set("activeZone",-1),C.set("activeZone",-1),X.set("activeZone",B1+1),p("");let[z1,F2,g2,U2]=u.bounds,D2=new n1.Vector3((z1+g2)/2,F1.height(...u.center),(F2+U2)/2);m2(D2,0,64,Math.max((g2-z1)*H.clientHeight/H.clientWidth,U2-F2)*1.28+35)},{name:u.name,pt:new n1.Vector3(u.center[0],F1.height(...u.center)+2,u.center[1])}}));function S1(){F1.set("activeZone",0),i.querySelectorAll("button").forEach((X)=>X.setAttribute("aria-pressed","false")),S2()}B("drive-arrows").onchange=(X)=>{F.guide.visible=X.target.checked,b.guide.visible=X.target.checked,Y2()},B("zone-all").onclick=S1,B("districts").onchange=(X)=>{let T=X.target.checked;if(h.hidden=!T,F1.set("districtView",T),K2.zones=T?R1:null,T)S1();O2(),Y2()};let g1=new n1.BufferGeometry,X2=[];for(let[X,T]of l.points)X2.push(X,F1.height(X,T)+0.15,T);g1.setAttribute("position",new n1.Float32BufferAttribute(X2,3));let _1=new n1.Points(g1,new n1.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));_1.visible=!1,_1.renderOrder=3,y1.add(_1),new ResizeObserver(()=>{q(),_8()}).observe(H),$8(()=>{_8(),b2(),Y2()});function r1(X,T=0){m2(x.target.clone(),G(x.getAzimuthalAngle())+X,90-G(x.getPolarAngle())+T,t1(),90-G(x.maxPolarAngle))}function A2(X){W1.zoom=Q(W1.zoom*X,x.minZoom,x.maxZoom),W1.updateProjectionMatrix(),x.update(),$2()}D.onchange=()=>{let X=D.value;if(B("find-place").value)B("find-place").value="",B3();X?Q1(X):S2()},B("fit").onclick=S2,B("north").onclick=()=>r1(-G(x.getAzimuthalAngle())),B("plus").onclick=()=>A2(1.35),B("minus").onclick=()=>A2(0.7407407407407407),B("turn-left").onclick=()=>r1(-45),B("turn-right").onclick=()=>r1(45);let B2=B("map-layers"),G2=B("layers-button"),q8;function T8(X){if(z3(B2,G2,X),!X)return;let T=A.get(c),u=B("place-evidence");if(u.replaceChildren(),!T?.source)return;q8??=fetch("data/appearance-references.json").then((B1)=>{if(!B1.ok)throw Error(B1.status);return B1.json()}).catch(()=>{return q8=null,{}}),q8.then((B1)=>{let V1=B1[T.id];if(!V1||c!==T.id||B2.hidden||!u.isConnected)return;let T1=document.createElement("p");if(T1.textContent=V1.note+" ",V1.url){let z1=document.createElement("a");z1.href=V1.url,z1.target="_blank",z1.rel="noreferrer",z1.textContent="复核资料",T1.append(z1)}u.querySelector("[data-appearance]")?.remove(),T1.dataset.appearance="",u.append(T1)}),u.append(document.createTextNode(T.name+(T.heightNote?" · "+T.heightNote:"")+"。"+(T.formNote||"")+" "));for(let[B1,V1]of[[T.source,"位置来源"],[T.guide,T.heightNote?"标高依据":"校方导览"],[T.formSource,"立面资料"]]){if(!B1||!/^https?:/.test(B1))continue;let T1=document.createElement("a");T1.href=B1,T1.target="_blank",T1.rel="noreferrer",T1.textContent=V1,u.append(T1," ")}}G2.onclick=()=>T8(G2.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(X)=>{if(!B2.hidden&&!B2.contains(X.target)&&!G2.contains(X.target)&&!(j3()&&X.target.closest("#orbit-canvas,#pins"))&&!X.target.closest(".zoom,.orientation"))T8(!1)}),G2.addEventListener("keydown",(X)=>{if(X.key==="Escape")T8(!1)}),B2.addEventListener("keydown",(X)=>{if(X.key==="Escape")T8(!1),G2.focus()});function O2(){let X=Number(B("basemap").value),T=X===0,u=T&&!K2.contours;B("terrain-note").hidden=!K2.contours,K2.flat=!u,p1.physical(u&&!B("districts").checked&&!B2.querySelector("[data-layer=canopyHeights]").checked&&!B2.querySelector("[data-layer=compareWater]").checked),F1.set("baseline",X),O1.visible=u;let B1=B2.querySelector("[data-layer=roads]").checked;if(F.roads.visible=T&&B1,b.roads.visible=u&&B1,F.sports.visible=T,b.sports.visible=u,h1.group.visible=u&&B("trees").checked,B("trees").disabled=!u,B("outline-control").hidden=T,B("baseline-credit").hidden=T,B("raster-credit").hidden=T,B("raster-credit").textContent=X===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",X===3)B("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(X===1)B("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(X===2)B("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";Y2()}B("source-photo").addEventListener("click",()=>{let{x:X,z:T}=x.target,u=Math.max(55,Math.min(650,t1()*0.54)),B1=[116.304+(X-u)/85403.82,39.992-(T+u)/111034.48,116.304+(X+u)/85403.82,39.992-(T-u)/111034.48],V1=new URLSearchParams({bbox:B1.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});B("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+V1}),B("imagery-link").addEventListener("click",()=>{let{x:X,z:T}=x.target,u=new URL("https://www.arcgis.com/apps/mapviewer/index.html");u.search=new URLSearchParams({basemap:"satellite",center:[116.304+X/85403.82,39.992-T/111034.48].map((B1)=>B1.toFixed(6)).join(","),level:"18"}),B("imagery-link").href=u.href}),B("basemap").onchange=O2,B("outlines").onchange=(X)=>{F1.set("outlines",X.target.checked),Y2()},B("trees").onchange=O2,B("name-density").onchange=(X)=>{K2.density=X.target.value,Y2()},B("history-trees").onchange=(X)=>{_1.visible=X.target.checked,B("history-legend").hidden=!_1.visible,Y2()},B("coordinates").onchange=(X)=>{K2.coordinates=X.target.checked,B("ground-readout").hidden=!X.target.checked,B("map-centre").hidden=!X.target.checked,Y2()},B("laser-points").onchange=(X)=>{K2.laser=X.target.checked,Y2()};for(let X of B2.querySelectorAll("[data-layer]"))X.onchange=()=>{let T=X.dataset.layer;if(F1.set(T,X.checked),T==="roads")F.roads.visible=X.checked&&Number(B("basemap").value)===0,b.roads.visible=F.roads.visible&&!K2.contours;if(T==="contours")K2.contours=X.checked,B("height-legend").hidden=!X.checked,O2();if(T==="canopyHeights"||T==="compareWater")O2();if(T==="canopyHeights")B("canopy-legend").hidden=!X.checked;if(T==="compareWater")B("water-legend").hidden=!X.checked;Y2()};B("contour-step").onchange=(X)=>{K2.interval=Number(X.target.value),F1.set("interval",K2.interval),B2.querySelector("[data-layer=contours]").checked=!0,F1.set("contours",!0),K2.contours=!0,B("height-legend").hidden=!1,O2(),Y2()};let y2=B("find-place"),X8=[...D.options].filter((X)=>X.value),K3=new Map(X8.map((X)=>[X.value,X])),Y3=(X)=>!!i8.find((T)=>T.place===X||T.replaces.includes(X)||T.clip?.model===X)||!!A.get(X)?.members?.some((T)=>i8.some((u)=>u.replaces.includes(T))),Q3=N6(X8.map((X)=>A.get(X.value)||{id:X.value,name:X.textContent}),{landmark:Y3,featured:(X)=>x1.has(X.id)||!!X.major,locate:(X)=>{let T=L1.get(X.id),u=T?T.origin:V2.anchor(X);return T?[u[0],u[2]]:[u.x,u.z]}}),b1=(X,T,u)=>{let B1=!1;for(let V1=0,T1=X.length-1;V1<X.length;T1=V1++){let[z1,F2]=X[V1],[g2,U2]=X[T1];if(F2>u!==U2>u&&T<(g2-z1)*(u-F2)/(U2-F2)+z1)B1=!B1}return B1},P2=()=>{let{x:X,z:T}=x.target;return{campus:b1(e1,X,T)?"thu":"pku",at:[X,T]}},w8={thu:"清华",pku:"北大"},E8=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),H2=B("place-matches"),g8=new Map(X8.map((X)=>[X,X.parentElement])),l8=!1;function e8(X){if(!X)return;if(y2.value="",H2.hidden=!0,B3(),Q1(X.value),y2.blur(),H2.contains(document.activeElement))H.focus({preventScroll:!0})}function B3(){let X=y2.value.trim().toLowerCase(),T=P2(),u=X?Q3(X,T).map((V1)=>K3.get(V1.id)):X8,B1=X?[]:K1().map((V1)=>K3.get(V1)).filter(Boolean);if(!H2.hidden)H2.hidden=!X&&!B1.length;if((X||B1.length)&&document.activeElement===y2){H2.replaceChildren();let V1=new Map;if(!X)V1.set("最近",B1);for(let T1 of X?u.slice(0,8):[]){let z1=A.get(T1.value)?.campus==="thu"?"thu":"pku",F2=g8.get(T1).label,g2=z1===T.campus||F2.includes(w8[z1])?F2:F2+" · "+w8[z1];if(!V1.has(g2))V1.set(g2,[]);V1.get(g2).push(T1)}for(let[T1,z1]of V1){let F2=document.createElement("div");F2.className="match-section",F2.setAttribute("role","presentation"),F2.textContent=T1,H2.append(F2);for(let g2 of z1){let U2=document.createElement("button");U2.type="button",U2.title=g2.textContent,U2.setAttribute("aria-label",g2.textContent+"，"+T1);let D2=document.createElement("i"),N2=document.createElement("span"),s2=document.createElement("b");D2.className="match-glyph",D2.setAttribute("aria-hidden","true"),D2.innerHTML=y0(g2.textContent,g8.get(g2).label),s2.textContent=g2.textContent,N2.append(s2),U2.append(D2,N2),U2.onclick=()=>e8(g2),H2.append(U2)}}if(X&&!u.length){let T1=document.createElement("p");T1.textContent="没有匹配的地点",H2.append(T1)}if(!E8.matches){let T1=y2.closest(".location");H2.style.top=T1.offsetTop+T1.offsetHeight+8+"px",H2.style.left=T1.offsetLeft+"px",H2.style.width=Math.max(T1.offsetWidth,340)+"px"}H2.hidden=!1}if(!E8.matches||l8){if(X||l8){for(let V1 of u1.values())V1.replaceChildren();for(let V1 of E8.matches?X8:u)g8.get(V1).append(V1)}l8=!!X&&!E8.matches,D.options[0].textContent=X&&!u.length?"没有匹配的地点":"浏览校园",D.value=l8?"":c}return u[0]}function F0(){if(E8.matches&&document.activeElement===y2)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",F0),y2.onfocus=()=>{F0(),B3()},y2.oninput=B3,y2.onkeydown=(X)=>{if(X.isComposing)return;if(X.key==="Enter")e8(B3()),X.preventDefault();if(X.key==="ArrowDown"&&!H2.hidden)X.preventDefault(),H2.querySelector("button")?.focus();if(X.key==="Escape")H2.hidden=!0,y2.blur()};let C0=(X)=>{if(!H2.contains(X.relatedTarget)&&X.relatedTarget!==y2)H2.hidden=!0};y2.addEventListener("focusout",C0),H2.addEventListener("focusout",C0),H2.onkeydown=(X)=>{if(X.key==="Escape"){y2.focus(),H2.hidden=!0;return}if(X.key==="ArrowDown"||X.key==="ArrowUp"){X.preventDefault();let T=[...H2.querySelectorAll("button")],u=T.indexOf(X.target);(X.key==="ArrowDown"?T[u+1]:T[u-1]||y2)?.focus()}},E8.addEventListener("change",()=>{H2.hidden=!0,B3()});let s8=null;U.addEventListener("pointerdown",(X)=>{s8=X.isPrimary&&X.button===0&&!X.shiftKey?[X.clientX,X.clientY]:null}),U.addEventListener("pointercancel",()=>s8=null),U.addEventListener("pointermove",(X)=>{if(s8&&Math.hypot(s8[0]-X.clientX,s8[1]-X.clientY)>4)s8=null});function R0(X,T){if(!K||!O1.visible)return;let u=U.getBoundingClientRect();z.set((X-u.left)/u.width*2-1,1-(T-u.top)/u.height*2),P.setFromCamera(z,W1);let B1=[J.pick(P),N.pick(P),O.pick(P)].filter(Boolean).sort((V1,T1)=>V1.distance-T1.distance)[0];if(B1)Q1(B1.id)}U.addEventListener("pointerup",(X)=>{if(s8)R0(X.clientX,X.clientY);s8=null});let V6=x0(U,{read:()=>({x:x.target.x,z:x.target.z,heading:G(x.getAzimuthalAngle()),pitch:90-G(x.getPolarAngle()),span:t1()}),apply:(X)=>m2(new n1.Vector3(X.x,x.target.y,X.z),X.heading,X.pitch,X.span),limits:()=>({min:200/x.maxZoom,max:200/x.minZoom}),fixed:()=>k,start:()=>x.dispatchEvent({type:"start"}),end:()=>x.dispatchEvent({type:"end"}),pick:R0});return window.addEventListener("keydown",(X)=>{if(!E()||X.target.closest?.("select,input,a,button")||X.ctrlKey||X.metaKey)return;switch(X.key){case"ArrowLeft":r1(-10);break;case"ArrowRight":r1(10);break;case"ArrowUp":r1(0,5);break;case"ArrowDown":r1(0,-5);break;case"+":case"=":A2(1.25);break;case"-":A2(0.8);break;case"Home":S2();break;default:return}X.preventDefault()}),U.addEventListener("webglcontextlost",(X)=>{X.preventDefault(),U1.lose()}),U.addEventListener("webglcontextrestored",()=>U1.restore()),{resume(X){let T=new URLSearchParams(location.search).get("pixel")==="1",u=T&&new URLSearchParams(location.search).get("panel")==="weather"&&(!t||X);k=T,x.enableRotate=!k,$.classList.toggle("fixed-projection",k),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",k);for(let V1 of $.querySelectorAll("nav a"))if(V1.dataset.resume===(k?"pixel":"orbit"))V1.setAttribute("aria-current","page");else V1.removeAttribute("aria-current");if(k)Y1(!1);else Y1(B("rotate-mode").getAttribute("aria-pressed")==="true");if(B("north").disabled=k,k)document.title="云上校园 · 等距模式";if(p1.resume(),q(),_8(),!t)m2(new n1.Vector3,40,34,320),t=!0,X=!0;if(X)D8();if(_(),u&&B("env-panel").hidden)B("env-button").click();Q2(),b2(),Y2()},suspend(){if(V6.cancel(),p1.suspend(),q1.release(),R2.release(),clearTimeout(d2),k2=!1,$.classList.remove("manipulating"),O?.motion(!1),p1.motion(!1),clearTimeout(J2),clearTimeout(C1),C1=0,cancelAnimationFrame(m1),m1=0,T8(!1),B("env-button").getAttribute("aria-expanded")==="true")B("env-button").click()},flush:Q2}}export{x9 as mountOrbit};
