import{a as c8,b as v0,c as X6,d as Q6,e as K6,f as Y6,g as B6}from"./app-mnbkwz3q.js";import{ja as x3,ka as E8,la as S2,ma as Z6}from"./app-50n7113s.js";import{na as i3,oa as X5,pa as _3,qa as $3,sa as e8,ta as s3}from"./app-9gjb1bpk.js";import{Ha as T3,Ia as N3,Ja as y2,Ka as A2,La as e5,Ma as p3,Na as o2,Oa as $6,Pa as J6,Ra as S3}from"./app-0ak5y1gc.js";import{pc as o}from"./app-rm4gx6y2.js";function S0($,X,K,H,G){let J=K.heading*Math.PI/180,E=K.span/G,B=($-H/2)*E,D=(X-G/2)*E/Math.sin(K.pitch*Math.PI/180);return[B*Math.cos(J)+D*Math.sin(J),D*Math.cos(J)-B*Math.sin(J)]}function j0([$,X]){let K=X.x-$.x,H=X.y-$.y;return{x:($.x+X.x)/2,y:($.y+X.y)/2,distance:Math.max(1,Math.hypot(K,H)),angle:Math.atan2(H,K)}}function H6($,X,K){if(K)return"transform";let[H,G]=X.map((B,D)=>({x:B.x-$[D].x,y:B.y-$[D].y})),J=Math.hypot(H.x+G.x,H.y+G.y)/2,E=Math.hypot(H.x-G.x,H.y-G.y)/2;if(J>=5&&J>E*1.4&&H.x*G.x+H.y*G.y>0)return"orbit";if(E>=5)return"transform";return null}function N6($,X,K,H,G,J,E,B){let D={...$},N=X[0],V=K[0];if(K.length===2){if(N=j0(X),V=j0(K),H==="orbit")return D.heading-=(V.x-N.x)*0.3,D.pitch=Math.max(20,Math.min(65,$.pitch-(V.y-N.y)*0.22)),D;D.span=Math.min(B.max,Math.max(B.min,$.span*N.distance/V.distance));let W=V.angle-N.angle;if(!G)D.heading+=Math.atan2(Math.sin(W),Math.cos(W))*180/Math.PI}let Y=S0(N.x,N.y,$,J,E),M=S0(V.x,V.y,D,J,E);return D.x+=Y[0]-M[0],D.z+=Y[1]-M[1],D}function z0($,{read:X,apply:K,limits:H,fixed:G,start:J,end:E,pick:B}){let D=new Map,N=[],V=[],Y=null,M=null,W=0,U=()=>Array.from(D.values());function O(){if(cancelAnimationFrame(W),W=0,!D.size||D.size>2)return;let j=U();if(j.every((w,x)=>w.x===N[x].x&&w.y===N[x].y))return;if(j.length===2){let w=H6(V,j,G());if(w)Y=w,V=j;if(!Y)return}if(j.length===1&&M)return;K(N6(X(),N,j,Y,G(),$.clientWidth,$.clientHeight,H())),N=j}function L(){N=U(),V=N,Y=null}function k(j){let w=$.getBoundingClientRect();return{x:j.clientX-w.left,y:j.clientY-w.top}}function _(j){if(j.pointerType!=="touch")return;j.stopImmediatePropagation(),O();let w=k(j);if(M=D.size===0?w:null,!D.size)J();D.set(j.pointerId,w),$.setPointerCapture(j.pointerId),L()}function A(j){if(!D.has(j.pointerId))return;j.stopImmediatePropagation();let w=k(j);if(M&&Math.hypot(M.x-w.x,M.y-w.y)>4)M=null;if(D.set(j.pointerId,w),!W)W=requestAnimationFrame(O)}function S(j){if(!D.has(j.pointerId))return;if(j.stopImmediatePropagation(),j.type==="pointerup")A(j);else M=null;if(O(),D.delete(j.pointerId),L(),!D.size){if(E(),M)B(j.clientX,j.clientY)}M=null}function F(){cancelAnimationFrame(W),W=0,M=null;let j=[...D.keys()];D.clear(),L();for(let w of j)if($.hasPointerCapture(w))$.releasePointerCapture(w);if(j.length)E()}for(let[j,w]of Object.entries({pointerdown:_,pointermove:A,pointerup:S,pointercancel:S,lostpointercapture:S}))$.addEventListener(j,w,!0);return window.addEventListener("blur",F),{cancel:F}}import*as T2 from"three";import*as D2 from"three";var G1={envSun:{value:new D2.Vector3(0,1,0)},envBeam:{value:new D2.Vector3(1,1,1)},envSky:{value:new D2.Vector3(0.7,0.7,0.7)},envGround:{value:new D2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new D2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new D2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new D2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new D2.Vector4},envPhenology:{value:new D2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new D2.Vector3},envGlow:{value:new D2.Vector3},envFocus:{value:new D2.Vector3},envEye:{value:new D2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envShadowNear:{value:null},envNearMatrix:{value:new D2.Matrix4},envNearInfo:{value:new D2.Vector4(1,0,0,0)},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new D2.Matrix4},envTopInfo:{value:new D2.Vector4(640,200,0,0)},envHeightMask:{value:0}},V6=[0.085,0.16,0.33],W6=[0.05,0.06,0.07];function c3($,X){let K=Math.max($,-3),H=1/(Math.sin(K*Math.PI/180)+0.15*Math.pow(K+3.885,-1.253));return V6.map((G,J)=>Math.exp(-(G+W6[J]*(1+4*X))*H))}var k0=($,X,K)=>{return $=Math.min(1,Math.max(0,($-X)/(K-X))),$*$*(3-2*$)},d3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function l3({alt:$,cloud:X,rain:K,snow:H,haze:G,day:J,twilight:E,daylight:B}){let D=(i,v)=>Math.exp(-(((J-i)/v)**2)),N=D(205,60),V=D(15,50)+D(365,50),Y=0.08+0.1*N-0.03*V+0.6*G+0.15*K,M=c3(60,Y),W=c3(Math.max($,-1),Y).map((i,v)=>(i/M[v])**0.6),U=c3(Math.max($,6),Y).map((i,v)=>(i/M[v])**0.6),O=d3(U),L=[1.42,0.88,0.47],k=1-k0($,-1,7),_=U.map((i,v)=>i/O*(1-k)+L[v]*k),A=k0($,-1,0.6),S=Math.max(d3(W),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),F=0.92+0.06*B,j=_.map((i)=>F*i*S*A*(1-X*0.94)),w=X*E*(0.3+0.08*B-0.07*K+0.06*H),x=(0.72-0.14*B*(1-X))*(1-X)+X,l=[(0.46+0.1*E+0.3*B)*x+w,(0.55+0.09*E+0.255*B)*x+w*0.97,(0.69+0.03*E+0.22*B)*x+w*0.9],t=d3(l),a=Math.min(1,Y*0.9+G*0.6);l=l.map((i,v)=>i*(1-a)+t*[1.03,1,0.96][v]*a);let c=l.map((i,v)=>i*[0.7,0.66,0.56][v]+j[v]*0.16*[1,0.96,0.88][v]);return{beam:j,sky:l,ground:c}}function w0($,X,K){let H=null,G=0,J=new D2.OrthographicCamera;J.layers.set(2);let E=new D2.Color(16777215);return{render(B,D,N){if(G!==N)H?.dispose(),H=new D2.WebGLRenderTarget(N,N,{minFilter:D2.NearestFilter,magFilter:D2.NearestFilter,generateMipmaps:!1}),G=N;let V=new D2.Box3().setFromPoints(D),Y=V.getCenter(new D2.Vector3);J.position.set(Y.x,V.max.y+10,Y.z),J.up.set(0,0,-1),J.lookAt(Y.x,V.min.y,Y.z),J.updateMatrixWorld();let M=Math.max(V.max.x-V.min.x,V.max.z-V.min.z);Object.assign(J,{left:-M/2,right:M/2,top:M/2,bottom:-M/2,near:1,far:V.max.y-V.min.y+20}),J.updateProjectionMatrix(),X.envTopMatrix.value.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),X.envTopInfo.value.set(M,J.far-J.near,0,0);let{background:W,overrideMaterial:U}=B,O=$.getRenderTarget();B.background=E,B.overrideMaterial=K,$.setRenderTarget(H),$.render(B,J),$.setRenderTarget(O),B.overrideMaterial=U,B.background=W,X.envTop.value=H.texture},dispose(){H?.dispose(),X.envTop.value=null}}}var l2=`
#include <packing>
uniform sampler2D envShadow,envLampMap,envCityMap,envTop;
vec3 citySample(vec3 p){return texture2D(envCityMap,(p.xz-vec2(${c8[0]}.0,${c8[1]}.0))/vec2(${c8[2]-c8[0]}.0,${c8[3]-c8[1]}.0)).rgb;}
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
  float w=max(.008,px*.8),e=min(min(f.x,.6-f.x),min(f.y,.6-f.y));
  float joint=(1.-smoothstep(w*.5,w*1.6,e))*min(1.,.012*1.6/w);
  slab*=1.+(grainNoise(floor(q*45.))-.5)*.05*fine;
  return slab*(1.-.24*joint*fine);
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
  vec3 illumination=envSky*(.80+.20*slope)+warmSky(normal)+envBeam*max(0.,dot(normal,envSun))*lightAt(p+shadowLift(normal));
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
  float shadow=shadowTaps(p+shadowLift(normal),rich),ao=rich?skyOcclusion(p,normal):1.;
  vec3 view=-envEye;
  float nDotL=dot(normal,envSun),nDotV=clamp(dot(normal,view),0.,1.);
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
`;function g0($,X,K){let H=new T2.Scene,G=new T2.Camera,J=new T2.Frustum,E=new T2.Matrix4,B=X.map(([A,S])=>new T2.Box3(new T2.Vector3(A,-12,S),new T2.Vector3(A+64,20,S+64))),D=matchMedia("(prefers-reduced-motion: reduce)"),N={...G1,frame:{value:null},crop:{value:new T2.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new T2.Matrix4},upUV:{value:new T2.Vector2}},V=new T2.Vector4,Y=new T2.ShaderMaterial({uniforms:N,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
      void main(){uvMap=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`uniform sampler2D frame;
      uniform mat4 toWorld;uniform vec4 crop;uniform float waves;
      uniform float seconds,envDark,envTier;uniform vec2 upUV;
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
          // Height above this water of the surface in frame pixel a (frameAlpha encoding);
          // water (≤ .64), ground (.97) and unmarked pixels (1) decode below the lake.
          #define STANDS(a) ((a)>.655?(.96-(a))/.30*80.-12.-level:-1e3)
          float lo=0.,hi=0.;
          for(int i=1;i<=12;i++){
            float h=float(i)*float(i)*.36;
            if(STANDS(texture2D(frame,frameUV+stepUV*2.*h).a)>=h){hi=h;break;}
            lo=h;
          }
          if(hi>0.){
            for(int i=0;i<4;i++){
              float mid=(lo+hi)*.5;
              if(STANDS(texture2D(frame,frameUV+stepUV*2.*mid).a)>=mid)hi=mid;else lo=mid;
            }
            // Ripples shear the image more the taller the reflection; it dims with height
            // (chop breaks a tower's image up, a bank of willows stays solid) and at night
            // gives way to the lamp-lit water.
            vec2 shear=vec2(dot(normal.xz,vec2(1.,0.))*4.+.04*rough*sin(v.y*.9-t*1.3),0.)*length(stepUV)*min(2.2,.25+hi*.12);
            vec4 mirrored=texture2D(frame,frameUV+stepUV*2.*hi+shear);
            if(STANDS(mirrored.a)>-11.){
              // Calm water mirrors a tall tower almost as clearly as the bank (pku_lake_ref.jpg:
              // 博雅塔's image is dark and whole); the old fall-off left it faint at 未名湖's frame.
              float strength=(.76-.12*smoothstep(10.,50.,hi))*(1.-smoothstep(.45,.85,envDark));
              vec3 seen=mirrored.rgb*vec3(.82,.88,.92);
              color=mix(color,seen,strength);
            }
          }
        }
        // Warm shore reflections pulse across travelling wave faces at night.
        color+=vec3(.20,.12,.05)*envDark*crest*clamp((base.r-base.b+.14)*5.,0.,1.);
        gl_FragColor=vec4(mix(base.rgb,color,waves),1.);
      }`}),M=new T2.Mesh(new T2.PlaneGeometry(2,2),Y);M.frustumCulled=!1,H.add(M);let W,U;function O(){clearTimeout(W),cancelAnimationFrame(U)}function L(){if(document.hidden||!N.frame.value)return;if(N.seconds.value=performance.now()/1000,$.render(H,G),N.waves.value>0&&!D.matches)W=setTimeout(()=>{U=requestAnimationFrame(L)},40)}function k(A){return A.updateMatrixWorld(),J.setFromProjectionMatrix(E.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse)),B.some((S)=>J.intersectsBox(S))}function _(){if(O(),!document.hidden)K()}return D.addEventListener("change",_),document.addEventListener("visibilitychange",_),{eligible(A){return!D.matches&&!document.hidden&&k(A)},present(A,S,F){O(),N.frame.value=S.texture,N.crop.value.copy(S.crop),N.waves.value=F,N.toWorld.value.multiplyMatrices(A.matrixWorld,A.projectionMatrixInverse),V.set(0,1,0,0).applyMatrix4(A.matrixWorldInverse).applyMatrix4(A.projectionMatrix),N.upUV.value.set(V.x*0.5,V.y*0.5),L()},stop:O,release(){O(),N.frame.value=null}}}var I8=($)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+$+"</svg>",D6={gate:I8('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6a3 3 0 0 1 6 0v6"/><path d="M3 20h18"/>'),library:I8('<path d="M5 4.5h4.5a2.5 2.5 0 0 1 2.5 2.5v13a2 2 0 0 0-2-2H5z"/><path d="M19 4.5h-4.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h5z"/>'),water:I8('<path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),food:I8('<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.2 1.3-3.5 3.7-3.5 7v3H17"/>'),sport:I8('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/><path d="M6 6c3 2.5 3 9.5 0 12M18 6c-3 2.5-3 9.5 0 12"/>'),home:I8('<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'),monument:I8('<path d="M10 3h4l1 13H9z"/><path d="M7 16h10v4H7z"/><path d="M5 20h14"/>'),garden:I8('<path d="M12 21v-7"/><path d="M12 14c-4 0-6.5-2.8-6.5-6.5C9.5 7.5 12 10 12 14Z"/><path d="M12 14c4 0 6.5-2.8 6.5-6.5-4 0-6.5 2.5-6.5 6.5Z"/>'),hall:I8('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>'),station:I8('<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9.5 14h.01M14.5 14h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4"/>'),building:I8('<path d="M5 20.5V5.5l7-2v17M12 7.5l7 2v11"/><path d="M8 8h1M8 11h1M8 14h1M15 12h1M15 15h1"/><path d="M3 20.5h18"/>'),road:I8('<path d="M8 3.5 5 20.5M16 3.5l3 17"/><path d="M12 4v2.5M12 10.5v3M12 17.5v3"/>'),pin:I8('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>')},G6=[["station",/站|地铁|出口/],["road",/路$|街$|大道|道路|胡同/],["gate",/[东西南北]门|校门|门$/],["library",/图书馆|书馆|档案馆|书店/],["water",/湖|池|河|塘|泉|溪|水/],["food",/食堂|餐厅|饭|咖啡|面包|超市|小吃|美食/],["sport",/体育|运动|球场|操场|游泳|田径|健身|网球|篮球|足球/],["home",/宿舍|公寓|斋|学生.*楼|家属|住宅|楼群|园区|里$/],["monument",/像$|碑|塔|钟|亭|雕|石舫|华表|日晷/],["garden",/园$|花园|林|山|岛|草坪/],["hall",/讲堂|礼堂|剧院|博物馆|纪念馆|艺术馆|展览|音乐厅/],["building",/楼|馆|院|中心|所|厅|堂|室|部|系/]];function U6($="",X=""){for(let K of[$,X])for(let[H,G]of G6)if(G.test(K))return H;return"pin"}function b0($,X){return D6[U6($,X)]}function x0($,X,K){let[H,G,J,E]=v0.bounds,B=360,D=X.getAzimuthalAngle(),N=X.getPolarAngle(),V=Math.sin(D),Y=Math.cos(D),M=Math.max(0.1,Math.cos(N)),W=Math.sin(N)/M,U=($.right-$.left)/($.top-$.bottom),O=U*Math.abs(Y)+Math.abs(V)/M,L=U*Math.abs(V)+Math.abs(Y)/M,k=Math.min((J-H-720)/O,(E-G-720)/L),_=Math.min(($.top-$.bottom)/$.zoom,k),A=X.target,S=(i,v,T)=>Math.max(v,Math.min(T,i));A.y=S(A.y,-10,100);let F=_*O/2,j=_*L/2,w=A.y*W*V,x=A.y*W*Y;A.x=S(A.x,Math.max(K[0],H+360+F+w),Math.min(K[2],J-360-F+w)),A.z=S(A.z,Math.max(K[1],G+360+j+x),Math.min(K[3],E-360-j+x));let l=_*0.65*W+500,t=Math.max(3600,l+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(t).add(A);let a=($.top-$.bottom)/_,c=t+l+400;if(Math.abs($.zoom-a)>0.0000000001||Math.abs($.far-c)>0.001)$.zoom=a,$.far=c,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as J8 from"three";function f0($){let X=new J8.OrthographicCamera,K=new J8.Matrix4,H=new J8.Matrix4,G=new J8.Vector2,J=new J8.Vector4,E={texture:null,crop:J,drawn:!1},B=new Map,D=null,N="",V=!1,Y=!1,M=[0,0,0,0],W=[],U=new J8.Vector3;function O(k,_){let A=1/0,S=1/0,F=-1/0,j=-1/0;for(let w of W)for(let x=0;x<8;x++){U.set(x&1?w.max.x:w.min.x,x&2?w.max.y:w.min.y,x&4?w.max.z:w.min.z).applyMatrix4(H);let l=(U.x+1)/2*k,t=(U.y+1)/2*_;A=Math.min(A,l),S=Math.min(S,t),F=Math.max(F,l),j=Math.max(j,t)}return A=Math.max(M[0],Math.floor(A)-2),S=Math.max(M[1],Math.floor(S)-2),F=Math.min(M[2],Math.ceil(F)+2),j=Math.min(M[3],Math.ceil(j)+2),F>A&&j>S?[A,S,F-A,j-S]:null}function L(k){K.copy(H).multiply(k.matrixWorld).multiply(k.projectionMatrixInverse);let _=K.elements;J.set(_[0],_[5],(1+_[12]-_[0])/2,(1+_[13]-_[5])/2)}return{invalidate(){V=!1,W.length=0},damage(k){if(!V)return;for(let _ of k)W.push(_.clone())},get scissored(){return M[2]-M[0]<(D?.width||0)||M[3]-M[1]<(D?.height||0)},release(){for(let k of B.values())k.dispose();B.clear(),D=null,N="",E.texture=null,V=!1},capture(k,_,A=1,S=4,F=!1){if(k.updateMatrixWorld(),$.getDrawingBufferSize(G),A<1)G.set(Math.max(1,Math.round(G.x*A)),Math.max(1,Math.round(G.y*A)));S=Math.min(S,$.capabilities.maxSamples);let j=A+"/"+S;if(j!==N)N=j,V=!1,D=B.get(N)||null;E.drawn=!1;let w=0.87,x=G.x+2*Math.ceil(G.x*(1/w-1)/2),l=G.y+2*Math.ceil(G.y*(1/w-1)/2);if(!D){D=new J8.WebGLRenderTarget(x,l,{minFilter:J8.LinearFilter,magFilter:J8.LinearFilter,generateMipmaps:!1,samples:S}),B.set(N,D);for(let[J1,s]of B)if(B.size>2&&s!==D)s.dispose(),B.delete(J1)}else if(D.width!==x||D.height!==l)D.setSize(x,l),V=!1;if(V)L(k);if(V)J.z=Math.round(J.z*x)/x,J.w=Math.round(J.w*l)/l;let t=J.z*x,a=J.w*l,c=t+J.x*x,i=F?l:a+J.y*l,v=16,T=!V||X.quaternion.angleTo(k.quaternion)>0.000001||Math.abs(J.x*x/G.x-1)>0.00001||Math.abs(J.y*l/G.y-1)>0.00001;if(T||t<M[0]+(F&&M[0]>0?v:0)-0.001||a<M[1]-0.001||c>M[2]-(F&&M[2]<x?v:0)+0.001||i>M[3]+0.001){X.copy(k),X.left*=x/G.x,X.right*=x/G.x,X.top*=l/G.y,X.bottom*=l/G.y,X.updateProjectionMatrix(),X.updateMatrixWorld(),H.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse);let J1=(x-G.x)/2,s=(l-G.y)/2,X1=Y&&T;if(X1)M.splice(0,4,Math.max(0,J1-(F?v:0)),s,Math.min(x,J1+G.x+(F?v:0)),F?l:s+G.y);else M.splice(0,4,0,0,x,l);let V1=$.getRenderTarget();D.scissor.set(M[0],M[1],M[2]-M[0],M[3]-M[1]),D.scissorTest=X1,$.setRenderTarget(D);try{_(X)}finally{D.scissorTest=!1,D.scissor.set(0,0,x,l),$.setRenderTarget(V1)}V=!0,E.drawn=!0,W.length=0,L(k),Y=!0}else if(W.length){let J1=O(x,l);if(W.length=0,J1){let s=$.getRenderTarget();D.scissor.set(...J1),D.scissorTest=!0,$.setRenderTarget(D);try{_(X)}finally{D.scissorTest=!1,D.scissor.set(0,0,x,l),$.setRenderTarget(s)}E.drawn=!0}Y=!1}else Y=!1;return E.texture=D.texture,E}}}import*as b2 from"three";import*as u0 from"three";var y0={"art/3d/campus-first.bin.gz":{revision:"fef7eb6003a85723",scale:0.06,sha:"3f1eba0f8886b699",source:"art/3d/catalog.json",triangles:29177},"art/3d/geography-first.webp":{revision:"196b61d0c6010a53",sha:"5616a4f74312468a",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"eea088df6dbe413e",sha:"0cc3fa6020fd0118",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"728b6ab0cd5db4f4",sha:"aa4312e76a170ebc",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"333e2278e7405dc2",sha:"0cb1b29662bbbfe5",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"efbaf5ba8fd248d2",sha:"f39c41cf124ed50b",source:"art/tsinghua/terrain.dat"}};function a2($,X){let K=globalThis.campusEarly,H=K?.get($);if(H)return K.delete($),H;return fetch($,X)}function n3($){let X=y0[$]?.revision;return X?$+"?v="+X:$}function B3($){let X=n3($);return globalThis.campusEarly?.has(X)?X:null}function O3(){let $;return{promise:new Promise((K)=>{$=K}),open:$}}var h0=O3(),p0=O3(),m0=O3(),C3=h0.promise,k8=p0.promise,E6=m0.promise;function c0(){p0.open()}var t8=k8.then(()=>n8()),d0=O3(),M3=d0.promise.then(()=>n8());function l0(){d0.open()}function n0(){h0.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function o0(){m0.open()}var n8=()=>E6.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)}));async function A6($,X=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...X&&{imageOrientation:"flipY"}})}catch{}let K=URL.createObjectURL($);try{let H=new Image;return H.src=K,await H.decode(),H}finally{URL.revokeObjectURL(K)}}async function n2($,{priority:X,cache:K,flipY:H=!1}={}){let G={...X&&{priority:X},...K&&{cache:K}},J=await(X||K?fetch($,G):a2($));if(!J.ok)throw Error($+" "+J.status);let E=await A6(await J.blob(),H),B=new u0.Texture(E);return B.flipY=H&&!(globalThis.ImageBitmap&&E instanceof ImageBitmap),B.needsUpdate=!0,B}import*as H8 from"three";function R3($,X,K,H){let G=K.reduce((U,O)=>U+O.position.length/3,0),J=Object.fromEntries(Object.entries(H).map(([U,O])=>[U,new Float32Array(G*O)])),E=Object.fromEntries(Object.entries(J).map(([U,O])=>[U,new H8.BufferAttribute(O,H[U])])),B=()=>{let U=new H8.BufferGeometry;for(let[O,L]of Object.entries(E))U.setAttribute(O,L);return U},D=[],N=J.position,V=new H8.Vector3,Y=0;for(let U of K){let O=U.position.length/3;for(let[A,S]of Object.entries(J))S.set(U[A],Y*H[A]);let L=B();L.setDrawRange(Y,O);let k=L.boundingBox=new H8.Box3;for(let A=Y;A<Y+O;A++)k.expandByPoint(V.fromArray(N,A*3));L.boundingSphere=k.getBoundingSphere(new H8.Sphere);let _=new H8.Mesh(L,X);$.add(_),D.push(_),Y+=O}let M=B();M.boundingBox=D.reduce((U,O)=>U.union(O.geometry.boundingBox),new H8.Box3),M.boundingSphere=M.boundingBox.getBoundingSphere(new H8.Sphere);let W=new H8.Mesh(M,X);return W.visible=!1,$.add(W),{setWide(U){if(W.visible===U)return;W.visible=U;for(let O of D)O.visible=!U}}}var o3=null;function i0($){o3=$}function x8($,X){if(!o3){X();return}let K=!1,H=()=>{if(!K)K=!0,X()};o3($).then(H,H)}var P8=-1,q3=-0.5,s0=2.5;var r0="art/tsinghua/";async function A3($){return S2(r0+$+".json",{options:{cache:"no-cache"},fetcher:a2})}async function a0(){await k8;let[$,X,K]=await Promise.all([S2(r0+"street-mesh.bin.gz",{read:"blob"}),A3("field-lines"),A3("oneway")]),H=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(H.length%7)throw Error("Incomplete regional pavement mesh");return{packed:H,lines:X,directions:K}}function t0($,X,K,H){let G=new b2.Group,J=new Map,E=null,B=!1,D=()=>new b2.BufferGeometry().setAttribute("position",new b2.Float32BufferAttribute([],3)),N=new b2.Mesh(D(),new b2.MeshBasicMaterial({color:14737102,side:b2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1})),V=new b2.Mesh(D(),new b2.MeshBasicMaterial({color:16772013,side:b2.DoubleSide}));V.visible=!1,G.add(V),$.add(G,N),Promise.all([K,n8()]).then(([M])=>Y(M)).catch((M)=>console.error("Regional streets",M));function Y({packed:M,lines:W,directions:U}){let O=new b2.ShaderMaterial({uniforms:X.thematic,side:b2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${l2}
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
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});for(let _=0;_<M.length;_+=7){let A=M[_+6],S=Math.floor(M[_]/24000)+","+Math.floor(M[_+1]/24000);if(!J.has(S))J.set(S,{pos:[],kind:[]});let F=J.get(S);for(let j=0;j<3;j++){let w=M[_+j*2]/100,x=M[_+j*2+1]/100,l=A===1?0.19:A===2?0.11:A===3?0.13:0.23+(A-4)*0.035;F.pos.push(w,X.height(w,x)+l,x),F.kind.push(A)}}if(J.size)E=R3(G,O,[...J.values()].map((_)=>({position:_.pos,roadType:_.kind})),{position:3,roadType:1}),E.setWide(B),G.traverse((_)=>{if(_.isMesh)_.renderOrder=q3});let L=[];for(let _ of W)for(let A=1;A<_.length;A++){let t=function(a,c){let i=S[0]+(F[0]-S[0])*a+w*c,v=S[1]+(F[1]-S[1])*a+x*c;return[i,X.height(i,v)+0.06,v]},S=_[A-1],F=_[A],j=Math.hypot(F[0]-S[0],F[1]-S[1]);if(j<0.01)continue;let w=(F[1]-S[1])*0.09/j,x=(S[0]-F[0])*0.09/j,l=Math.ceil(j/3);for(let a=0;a<l;a++){let c=a/l,i=(a+1)/l;for(let v of[t(c,-1),t(i,-1),t(i,1),t(c,-1),t(i,1),t(c,1)])L.push(...v)}}N.geometry.dispose(),N.geometry=new b2.BufferGeometry,N.geometry.setAttribute("position",new b2.Float32BufferAttribute(L,3));let k=[];for(let[_,A,S,F]of U)for(let[j,w]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let x=_+j*S-w*F,l=A+j*F+w*S;k.push(x,X.height(x,l)+0.53,l)}V.geometry.dispose(),V.geometry=new b2.BufferGeometry,V.geometry.setAttribute("position",new b2.Float32BufferAttribute(k,3)),H()}return{roads:G,sports:N,guide:V,setWide(M){B=M,E?.setWide(M)}}}import*as x1 from"three";function _6($,X,K,H,G){let J=document.createElement("canvas");J.width=J.height=$*2;let E=J.getContext("2d");if(!E)return"none";E.scale(2,2),E.lineCap="round";let B=K==="rain"||K==="mixed"||K==="hail",D=B?X?14800:10500:X?22500:16500,N=Math.round($*$*H/D),V=Math.ceil(Math.sqrt(N)),Y=Math.ceil(N/V);for(let M=0;M<N;M++){let W=(M%V+0.09+Math.random()*0.82)*$/V,U=(Math.floor(M/V)+0.12+Math.random()*0.7)*$/Y,O=0.65+Math.random()*0.35;if(E.globalAlpha=O,E.beginPath(),K==="rain"||B&&M%3!==0){let L=(X?10:6)*O;E.moveTo(W,U),E.lineTo(W+L*0.16,U+L),E.lineWidth=X?1.1:0.9,E.strokeStyle=X?"#eaf3f986":G?"#bdd6e85c":"#cbdce672",E.stroke()}else E.arc(W,U,(K==="grains"||K==="hail"?1.1:X?1.9:1.25)*O,0,2*Math.PI),E.fillStyle=X?"#fffef0ec":"#dfecf5bb",E.fill()}return"url("+J.toDataURL()+")"}function e0($,X){let K=$.querySelector(".sky-wash"),H=matchMedia("(prefers-reduced-motion: reduce)"),G=new Map,J="clear",E=!1,B=!1,D=!0;function N(){let{particles:V,rain:Y,snow:M}=e8[J],W=D&&!E&&!document.hidden&&!H.matches&&V&&$.isConnected;if(W){let U=J+(B?"-night":"");if(X.dataset.tile!==U){if(!G.has(U))G.set(U,[331,463].map((k,_)=>_6(k,_===1,V,(V==="rain"?0.75:0.45)+3.6*Math.max(Y*Y,M*M),B)));let[O,L]=G.get(U);X.style.setProperty("--far-particles",O),X.style.setProperty("--near-particles",L),X.dataset.tile=U,X.dataset.weather=["rain","hail"].includes(V)?"rain":"snow",X.dataset.heavy=String(M>0.8)}}X.hidden=!W}return document.addEventListener("visibilitychange",N),H.addEventListener("change",N),{update(V,Y,M,W){J=V,B=Y<0.35,D=W,K.hidden=!W;let U=e8[V],O=U.cloud>0.3||U.haze>0.7||U.snow>0.15||U.rain>0.25,L=(S,F,j)=>{return S=Math.min(1,Math.max(0,(S-F)/(j-F))),S*S*(3-2*S)},k=1-L(M,4,16),_=1-L(M,-4,0.5),A=1-L(M,-9,-4);K.dataset.tone=O&&!B?U.snow>0.15?"snow":U.haze>0.7?"fog":U.rain>0.25?"rain":"cloud":"sky";for(let[S,F]of[["--golden",k],["--blue",_],["--night",O?1:A]])K.style.setProperty(S,F.toFixed(3));N()},suspend(){E=!0,N()},resume(){E=!1,N()}}}var G2=x1.MathUtils.smoothstep,L6={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},P6=new x1.Vector3;function $5($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let X=Date.parse($+"T12:00:00Z");return Number.isFinite(X)&&new Date(X).toISOString().slice(0,10)===$}function J5($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var J3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function F6($){let X=l3($),{alt:K}=$,H=1+0.6*(1-G2(K,2,12))*(1-G2(-K,1.5,7));if(H>1){for(let M of["sky","ground"])X[M]=X[M].map((W)=>W*H);X.beam=X.beam.map((M)=>M*(1+(H-1)*0.5))}let G=G2(K,3,14);if(G<=0)return Z5(X,$);let J=l3({...$,alt:Math.max(K,55),daylight:1}),E=J3(X.beam),B=J3(J.beam);if(E>0.0001&&B>0.0001)X.beam=X.beam.map((M,W)=>M+(J.beam[W]*E/B-M)*0.85*G);let D=(M)=>J3(M.beam)*Math.max(0,Math.sin(K*Math.PI/180))+J3(M.sky),N=Math.max(0,Math.sin(55*Math.PI/180)),V=J3(J.beam)*N+J3(J.sky),Y=1+(Math.min(1.25,Math.max(1,Math.sqrt(V/Math.max(0.05,D(X)))))-1)*G;for(let M of["beam","sky","ground"])X[M]=X[M].map((W)=>W*Y);return Z5(X,$)}var H3=($,X,K)=>$.map((H,G)=>H+(X[G]-H)*K);function Z5($,{alt:X,cloud:K,rain:H,snow:G,haze:J}){let E=Math.max(0,1-K*1.6)*Math.max(0,1-H*2)*Math.max(0,1-G*2)*(1-0.5*J),B=G2(X,-8,-3.5)*(1-G2(X,9,22))*E;if(B<=0)return $;let D=Math.min(1,Math.max(0,(X-0.5)/14)),N=[1,0.56+0.35*D,0.27+0.5*D**1.3],V=J3(N),Y=(1+0.32*G2(X,0,8))*G2(X,-1,3)*(1-K*0.94),M=N.map((O)=>O/V*Y),W=H3(H3([0.32,0.42,0.64],[0.44,0.46,0.55],G2(X,-2.5,0.5)),[0.36,0.41,0.52],G2(X,1,6)),U=W.map((O,L)=>O*[0.66,0.63,0.55][L]+M[L]*0.2*[1,0.93,0.8][L]);return{beam:H3($.beam,M,B),sky:H3($.sky,W,B),ground:H3($.ground,U,B)}}function O6({alt:$,cloud:X,rain:K,snow:H,haze:G}){let J=Math.max(0,1-X*1.6)*Math.max(0,1-K*2)*Math.max(0,1-H*2),E=G2($,-3.5,0.5)*(1-G2($,7,18))*J*(1+0.6*G);return H3([1,0.55,0.3],[1,0.78,0.52],G2($,-2,10)).map((B)=>B*E*(0.1+0.06*(1-G2($,2,9))))}function Q5($,X,K,H,G,J,E,B,D){let N=e0(B("view"),B("precipitation")),V=_3(),Y=V.date,M=V.minutes,W="clear",U=!0,O=!0,L=!0,k=null,_,A=null,S=0,F=!0,j=0,w=null,x=!1,l="campus-weather-beijing-v2";try{let e=JSON.parse(localStorage.getItem(l));if(e)w=s3(e)}catch{}let t=39.992,a=116.304,c="",i,v,T="",J1=-1,s=new x1.Color,X1=new x1.Color(2898514),V1=new x1.Color(15197654),A1=new x1.Color(11197178),N1=new x1.Color(14411241),g1=new x1.Color(13547952),P1=new x1.Color(14861988),I1=new x1.Color(4874902),i1=new x1.Color,Z2=()=>Math.min(A2().shadowSize,X.capabilities.maxTextureSize),s1=Z2(),R=new x1.WebGLRenderTarget(s1,s1,{minFilter:x1.NearestFilter,magFilter:x1.NearestFilter,generateMipmaps:!1}),z=new x1.OrthographicCamera;z.layers.set(2);let Q=new x1.MeshDepthMaterial({depthPacking:x1.RGBADepthPacking,side:x1.DoubleSide}),P=w0(X,G1,Q);o2(()=>{L=!0,J()});let f=new x1.Color(16777215),n=new x1.Vector3(760,0,-900),r=new x1.DataTexture(new Uint8Array([255,255,255,255]),1,1);r.needsUpdate=!0;let $1=B("view").querySelector(".sky-wash"),u,Z1=[],Q1=[],K1=0,E1=1,_1=!1,F1="",q,g=new x1.Vector3;for(let e of[H.bounds[0],H.bounds[2]])for(let D1 of[H.bounds[1],H.bounds[3]])for(let l1 of[-20,150])Z1.push(new x1.Vector3(e,l1,D1));G1.envShadow.value=R.texture,G1.envMapSize.value=s1,G1.envShadowNear.value=r;let b=new x1.OrthographicCamera;b.layers.set(2);let h=()=>A2().shadowSize>=2048?Math.min(A2().shadowSize,X.capabilities.maxTextureSize):0,d=null,W1="",L1=0,S1=!1,h1=[];if(location.hash.includes("debug=1"))globalThis.__shadow=()=>({near:W1,region:F1,texel:G1.envShadowTexel.value,fade:G1.envNearInfo.value.w});let O1=new x1.Vector3,U1=new x1.Vector3,R1=new x1.Vector3,y1=new x1.Vector3;o2(()=>{let e=h();if(d&&d.width!==e)d.dispose(),d=null,W1="",G1.envNearInfo.value.z=0,G1.envShadowNear.value=r,J();let D1=Z2();if(D1===R.width)return;R.setSize(D1,D1),G1.envMapSize.value=D1,L=!0,J()});let j1=null;function k1(){j1??=k8.then(()=>n2("art/environment/lamps.webp")).then((e)=>{e.format=x1.RedFormat,G1.envLampMap.value=e,J()},(e)=>{j1=null,console.warn("Lamp map",e)})}let[N2,n1,d1,B2]=H.bounds;G1.envLampBounds.value.set(N2,n1,d1-N2,B2-n1);let w1=new x1.BufferGeometry;w1.setAttribute("position",new x1.Float32BufferAttribute(H.lamps.flatMap(([e,D1])=>[e,G(e,D1)+5.2,D1]),3));let r1=new x1.Points(w1,new x1.ShaderMaterial({uniforms:G1,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.5+projectionMatrix[1][1]*220.,2.5,9.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.72,.44),vec3(1.,.94,.79),core),envDark*(1.-.72*smoothstep(350.,1800.,envSpan))*(.70*core+.26*glow));}"}));$.add(r1);function F2(){v=i3(Y,M,t,a);let e=Y+" "+t.toFixed(3)+" "+a.toFixed(3);if(e!==c)c=e,i=X5(Y,t,a),B("env-transit").textContent="太阳正午 "+$3(i[2])+"　高度 "+i3(Y,i[2],t,a).apparent.toFixed(1)+"°";let D1=v.apparent,l1=G2(D1,-8,5),o1=1-G2(D1,1,29),V2=e8[W],X2=A??V2.cloud,W2=V2.rain,t1=V2.snow,w2=V2.haze;if(k){let I=G2(performance.now()-k.start,0,6000);if(X2=x1.MathUtils.lerp(k.from.x,X2,I),W2=x1.MathUtils.lerp(k.from.y,W2,I),t1=x1.MathUtils.lerp(k.from.z,t1,I),w2=x1.MathUtils.lerp(k.from.w,w2,I),clearTimeout(_),I<1&&D()&&!document.hidden)_=setTimeout(F2,450);else k=null}if(F&&Number.isFinite(w?.bearing)&&Number.isFinite(w.wind)){let I=w.bearing*Math.PI/180;G1.envWind.value.set(-Math.sin(I),Math.cos(I),w.wind)}else G1.envWind.value.set(0.86,0.51,2.5);let Q8=G2(D1,4,35),K8=(Date.parse(Y+"T12:00Z")-Date.parse(Y.slice(0,4)+"-01-01T12:00Z"))/86400000+1,_8=K8>=355||K8<=46;G1.envIce.value=Number(_8||!F&&W==="heavySnow");let C8=F6({alt:D1,cloud:X2,rain:W2,snow:t1,haze:w2,day:K8,twilight:l1,daylight:Q8});G1.envSun.value.fromArray(v.direction),G1.envBeam.value.fromArray(C8.beam),G1.envSky.value.fromArray(C8.sky),G1.envGround.value.fromArray(C8.ground),G1.envGlow.value.fromArray(O6({alt:D1,cloud:X2,rain:W2,snow:t1,haze:w2}));let q2=G2(D1,-6,-1.5)*(1-G2(D1,2,9))*(1-X2*0.82)*(1-w2*0.6);if(G1.envSky.value.x+=0.045*q2,G1.envSky.value.y+=0.012*q2,G1.envDark.value=1-G2(D1,-6,-0.5),G1.envDark.value>0.01)k1();let D8=1-G2(D1,-9,-2);if(D8>0)for(let[I,y]of[["envSky",[0.6,0.62,0.66]],["envGround",[0.58,0.58,0.6]]])G1[I].value.set(...G1[I].value.toArray().map((m,Y1)=>m*(1-(1-y[Y1])*D8)));N.update(W,l1,D1,O),B("view").parentElement.classList.toggle("night-ui",O&&D1<-1.5),G1.envWeather.value.set(X2,W2,t1,w2);let x2=(Date.parse(Y+"T12:00Z")-Date.parse(Y.slice(0,4)+"-01-01T12:00Z"))/86400000+1,N8=G2(x2,68,114)*(1-G2(x2,285,325)),y8=G2(x2,64,90)*(1-G2(x2,99,135)),s8=G2(x2,245,295)*(1-G2(x2,306,331));G1.envPhenology.value.set(N8,y8,s8,1-N8),K.season(N8,x2),s.copy(X1).lerp(A1,l1).lerp(g1,q2*0.53).lerp(N1,X2*0.8*l1);let R8=Math.max(0,1-X2*1.6)*Math.max(0,1-W2*2)*Math.max(0,1-t1*2)*(1-0.5*w2);if(R8>0)i1.copy(X1).lerp(I1,G2(D1,-9,-4)).lerp(P1,G2(D1,-4,0.5)).lerp(A1,G2(D1,8,22)).lerp(N1,X2*0.8*l1),s.lerp(i1,R8);$.background=O?s:V1,G1.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),r1.visible=O&&G1.envDark.value>0.04,B("env-date-value").textContent=Y,B("env-time-value").textContent=$3(M),B("env-date").value=Y,B("env-time").value=$3(M),B("env-slider").value=M,B("env-weather").value=F?"auto":W;for(let I of document.querySelectorAll("#env-weather-chips button"))I.setAttribute("aria-pressed",String(I.dataset.value===(F?"auto":W)));B("env-slider").style.setProperty("--progress",M/1439*100+"%"),B("env-live").setAttribute("aria-pressed",String(U)),B("env-sun").textContent="太阳高度 "+v.apparent.toFixed(1)+"°　方位 "+v.azimuth.toFixed(1)+"°",B("env-events").textContent="日出 "+$3(i[0])+"　日落 "+$3(i[1]),B("env-shadow-length").textContent=D1>0?"平地上 10 米立杆影长约 "+(10/Math.tan(D1*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let G8=O?Math.min(1,0.6+0.4*l1):1;if(J1!==G8)J1=G8,$.traverse((I)=>{if(I.material?.isMeshBasicMaterial)I.material.userData.dayColor??=I.material.color.clone(),I.material.color.copy(I.material.userData.dayColor).multiplyScalar(G8**2)});let r8=[Y,M,Math.round(a*10),Math.round(t*10),N8,O].join("/");L=L||r8!==T,T=r8,J()}function C2(){let e=O&&v.apparent>0;G1.envShadowOn.value=e?1:0;let D1=O&&A2().ambientOcclusion&&Q1.length>0&&K1<=1280;if(G1.envAO.value=D1&&_1?E1:0,e&&K.version!==L1)if(L1=K.version,G1.envNearInfo.value.z>0)W1="";else S1=!0;if((L||S1)&&(e||D1)){let l1=L;if(L=!1,S1=!1,D1&&l1)P.render($,Q1,1024),_1=!0,G1.envAO.value=E1;if(e)j2(),W1=""}if(e)g8();else G1.envNearInfo.value.z=0}function v2(e,D1){let{background:l1,overrideMaterial:o1}=$,V2=X.getRenderTarget();$.background=f,$.overrideMaterial=Q;let X2=K.group;if(X2)X2.visible=!1;if(X.setRenderTarget(e),X.render($,D1),X2)X2.visible=!0;$.overrideMaterial=o1;let W2=G1.envShadow.value,t1=G1.envShadowNear.value;G1.envShadow.value=r,G1.envShadowNear.value=r,K.renderShadow?.(X,$,D1),G1.envShadow.value=W2,G1.envShadowNear.value=t1,X.setRenderTarget(V2),$.background=l1}function g8(){let e=h(),D1=1/0,l1=-1/0,o1=1/0,V2=-1/0;for(let _8 of h1)O1.copy(_8).applyMatrix4(z.matrixWorldInverse),D1=Math.min(D1,O1.x),l1=Math.max(l1,O1.x),o1=Math.min(o1,O1.y),V2=Math.max(V2,O1.y);let X2=h1.length?Math.max(192,Math.SQRT2**Math.ceil(2*Math.log2(1.8*Math.max(l1-D1,V2-o1)))):1/0,W2=e>0?X2/e/G1.envShadowTexel.value:1;if(W2>=0.75){G1.envNearInfo.value.z=0;return}G1.envNearInfo.value.w=G2(Math.log(0.75/W2),0,Math.log(1.875));let t1=X2/8,w2=Math.round((D1+l1)/2/t1)*t1,Q8=Math.round((o1+V2)/2/t1)*t1,K8=X2+"/"+w2+"/"+Q8;if(K8!==W1||!d){if(!d)d=new x1.WebGLRenderTarget(e,e,{minFilter:x1.NearestFilter,magFilter:x1.NearestFilter,generateMipmaps:!1});W1=K8,b.position.copy(z.position),b.quaternion.copy(z.quaternion),b.updateMatrixWorld(),Object.assign(b,{left:w2-X2/2,right:w2+X2/2,bottom:Q8-X2/2,top:Q8+X2/2,near:z.near,far:z.far}),b.updateProjectionMatrix(),G1.envNearMatrix.value.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),G1.envShadowNear.value=r,G1.envNearInfo.value.z=0,v2(d,b),G1.envShadowNear.value=d.texture,G1.envNearInfo.value.x=e}G1.envNearInfo.value.z=1}function j2(){g.copy(G1.envSun.value),z.position.copy(n).addScaledVector(G1.envSun.value,6200),z.lookAt(n),z.updateMatrixWorld();let e=new x1.Box3().setFromPoints((Q1.length?Q1:Z1).map((V2)=>V2.clone().applyMatrix4(z.matrixWorldInverse))),D1=Math.max(e.max.x-e.min.x,e.max.y-e.min.y,1)*1.01/R.width+4/R.width,l1=Math.floor((e.min.x-2)/D1)*D1,o1=Math.floor((e.min.y-2)/D1)*D1;Object.assign(z,{left:l1,right:l1+D1*R.width,bottom:o1,top:o1+D1*R.height,near:Math.max(0.1,-e.max.z-5),far:-e.min.z+5}),z.updateProjectionMatrix(),G1.envShadowMatrix.value.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),G1.envShadowTexel.value=(z.right-z.left)/R.width,v2(R,z)}function z2(){clearTimeout(_),k=null,S++,x=!1,A=null,B("env-report").replaceChildren(),B("weather-details").hidden=!0}function i2(){U=!1,F2(),E()}B("env-date").onchange=(e)=>{if($5(e.target.value))Y=e.target.value;i2()},B("env-time").onchange=(e)=>{let D1=J5(e.target.value);if(D1!==null)M=D1;i2()},B("env-slider").oninput=(e)=>{M=Number(e.target.value),i2()},B("env-weather").onchange=(e)=>{if(z2(),F=e.target.value==="auto",F)j=0,t2();else W=e.target.value;F2(),E()},B("env-presets").onchange=(e)=>{if(e.target.value)Y=Y.slice(0,4)+"-"+L6[e.target.value],e.target.value="",i2()},B("env-live").onclick=()=>{if(U=!U,U)({date:Y,minutes:M}=_3());F2(),E()},B("env-noon").onclick=()=>{M=i[2],i2()},B("env-night").onclick=()=>{M=1260,i2()};function a1(e=""){let D1=B("env-report");if(!w){D1.textContent=e;return}W=w.key,A=w.cloud,B("weather-readings").replaceChildren(...w.measurements.flatMap(([V2,X2,W2])=>{let t1=document.createElement("dt"),w2=document.createElement("dd");return t1.textContent=V2,w2.textContent=X2+W2,[t1,w2]})),B("weather-details").hidden=!1;let o1=document.createElement("a");o1.href="https://open-meteo.com/en/docs",o1.target="_blank",o1.rel="noreferrer",o1.textContent="Open-Meteo",D1.replaceChildren(o1," · 校园网格 "+w.time.replace("T"," ")+" · "+w.label+" · "+w.temperature+" °C"+(e?" · "+e:""))}async function t2(){if(!F||!D()||document.hidden||x||Date.now()<j)return;x=!0;let e=++S;a1(w?"更新中":"正在读取校园网格天气…");try{let D1=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),l1=await fetch("https://api.open-meteo.com/v1/forecast?"+D1,{signal:AbortSignal.timeout(9000)});if(!l1.ok)throw Error("weather");let{current:o1}=await l1.json();if(e!==S)return;let V2=s3(o1);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(V2.key!==W||Math.abs(V2.cloud-(A??e8[W].cloud))>0.03))k={from:G1.envWeather.value.clone(),start:performance.now()};w=V2;try{localStorage.setItem(l,JSON.stringify(o1))}catch{}j=Date.now()+900000,a1(),F2()}catch{if(e!==S)return;j=Date.now()+120000,a1(w?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(e===S)x=!1}}B("env-grid").onclick=()=>{z2(),F=!0,j=0,t2(),F2(),E()};let k2=B("env-button"),u2=B("env-panel");function R2(e){S3(u2,k2,e)}k2.onclick=()=>R2(k2.getAttribute("aria-expanded")!=="true"),k2.addEventListener("keydown",(e)=>{if(e.key==="Escape")R2(!1)}),B("view").parentElement.addEventListener("pointerdown",(e)=>{if(!u2.hidden&&!u2.contains(e.target)&&!k2.contains(e.target)&&!(T3()&&e.target.closest("#orbit-canvas,#pins"))&&!e.target.closest(".zoom,.orientation"))R2(!1)}),u2.addEventListener("keydown",(e)=>{if(e.key==="Escape")R2(!1),k2.focus()});let X8=()=>{if(!D()||document.hidden)return;if(t2(),!U)return;let e=_3();if(e.date!==Y||e.minutes!==M)({date:Y,minutes:M}=e),F2()};return setInterval(X8,1e4),document.addEventListener("visibilitychange",X8),F2(),{renderShadow:C2,suspend(){N.suspend(),clearTimeout(_),k=null},resume(){N.resume()},invalidate(){L=!0,J1=-1,F2()},focus(e,D1){if($1.dataset.tone==="sky"&&v.apparent<16&&v.apparent>-9){let q2=Math.atan2(D1.position.x-e.x,D1.position.z-e.z),D8=Math.cos(q2)*G1.envSun.value.x-Math.sin(q2)*G1.envSun.value.z,x2=Math.round(50+D8*64);if(x2!==u)u=x2,$1.style.setProperty("--sun-side",x2+"%")}let l1=(D1.right-D1.left)/D1.zoom,o1=(D1.top-D1.bottom)/D1.zoom;if(G1.envSpan.value=o1,h1.length=0,D1.matrixWorld.extractBasis(U1,R1,y1),y1.negate(),y1.y<-0.05)for(let q2 of[D1.left,D1.right])for(let D8 of[D1.top,D1.bottom])for(let x2 of[-4,30]){let N8=O1.copy(D1.position).addScaledVector(U1,q2/D1.zoom).addScaledVector(R1,D8/D1.zoom);h1.push(N8.clone().addScaledVector(y1,(e.y+x2-N8.y)/y1.y))}let V2=1/Math.max(0.33,(D1.position.y-e.y)/D1.position.distanceTo(e)),X2=Math.max(l1,o1*V2)+Math.min(1100,150/Math.max(0.07,G1.envSun.value.y)),W2=[320,640,1280,2560].find((q2)=>q2>=X2),t1=Math.min(1,Math.max(0,Math.log(X2/400)/Math.log(3.2)));E1=1-t1*t1*(3-2*t1);let w2=W2?Math.round(e.x/(W2*0.75))*W2*0.75:0,Q8=W2?Math.round(e.z/(W2*0.75))*W2*0.75:0,K8=[W2,w2,Q8].join("/");if(K8!==F1){if(F1=K8,L=!0,_1=!1,Q1.length=0,K1=W2||0,W2)for(let q2 of[-W2,W2])for(let D8 of[-W2,W2])for(let x2 of[-20,150])Q1.push(new x1.Vector3(w2+q2,x2,Q8+D8))}G1.envFocus.value.copy(e),G1.envEye.value.copy(P6.subVectors(e,D1.position).normalize());let _8=39.992-e.z/111034.48,C8=116.304+e.x/85403.82;if(Math.max(Math.abs(_8-t),Math.abs(C8-a))>=0.0001)t=_8,a=C8,F2(),clearTimeout(q),q=setTimeout(()=>{if(O&&v.apparent>0&&g.angleTo(G1.envSun.value)>0.0004)L=!0,J()},180)},physical(e){O=e,G1.envPhysical.value=Number(e),L=!0,F2()},write(e){if(!U)e.set("date",Y),e.set("time",$3(M));if(!F)e.set("weather",W);if(!F&&A!==null)e.set("cloud",A)},restore(e){let D1=F;z2();let l1=Number(e.get("cloud"));if(e.has("cloud")&&Number.isFinite(l1)&&l1>=0&&l1<=1)A=l1;let o1=J5(e.get("time")),V2=$5(e.get("date"))?e.get("date"):null;if(U=o1===null&&!V2,{date:Y,minutes:M}=_3(),V2)Y=V2;if(o1!==null)M=o1;if(F=!Object.hasOwn(e8,e.get("weather")),W=F?w?.key||"clear":e.get("weather"),F){if(A=w?.cloud??null,!D1)j=0;a1(w?"":Date.now()<j?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),t2()}F2()}}}import*as m1 from"three";import*as r3 from"three";var K5=new Map;function j3($){let X=K5.get($);if(!X||X.retryAt&&Date.now()>=X.retryAt)X={retryAt:0},X.promise=n2("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((K)=>{return K.anisotropy=8,K}).catch((K)=>{throw X.retryAt=Date.now()+30000,K}),K5.set($,X);return X.promise}var a3={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function Y5(){G1.envTier.value=A2().surfaceDetail?N3.indexOf(y2.tier):0}Y5();o2(Y5);function B5($=A2()){let X=$.textureSize>=1024;return{albedo:X?"materials-1k":"materials-preview",normal:X?"materials-normal-1k":null}}var C6=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],R6=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],M5={materialInfo:{value:C6.map(($)=>new r3.Vector4(...$))},materialMean:{value:R6.map(($)=>new r3.Vector4(...$))}},H5=`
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
`;import*as u1 from"three";async function t3($="art/3d/"){let X=(R,z)=>S2($+R,{read:z,fetcher:a2}),K=new u1.TextureLoader,H=["geography","sinolc"].map((R)=>B3($+R+"-first.webp")||$+R+".webp"),G=(R)=>E8((z)=>n2(R,z?{cache:"reload"}:void 0)),[J,E,B,D,N,V,Y]=await Promise.all([X("geography.json","json"),S2(n3($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:a2}),...H.map(G),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((R)=>G($+R))]),M=new u1.DataTexture(new Uint8Array([0,0,0,255]),1,1);M.needsUpdate=!0;let W=()=>{},U=new Set;function O(R,z,Q=!1){if(U.has(R))return;U.add(R),K.load($+z,(P)=>{if(P.flipY=!1,P.generateMipmaps=!1,P.minFilter=u1.NearestFilter,P.magFilter=u1.NearestFilter,Q)P.format=u1.RedFormat;P.needsUpdate=!0,i[R].value=P,W()},void 0,()=>U.delete(R))}let L=new Int16Array(E);if(L.length!==J.cols*J.rows)throw Error("Terrain dimensions");for(let R=1;R<J.cols;R++)L[R]+=L[R-1];for(let R=1,z=J.cols;R<J.rows;R++)for(let Q=0;Q<J.cols;Q++,z++)L[z]+=L[z-J.cols]+(Q?L[z-1]-L[z-J.cols-1]:0);let[k,_,A,S]=J.bounds,F=J.step;function j(R,z){let Q=u1.MathUtils.clamp((R-k)/F,0,J.cols-1.00001),P=u1.MathUtils.clamp((z-_)/F,0,J.rows-1.00001),f=Math.floor(Q),n=Math.floor(P),r=n*J.cols+f,$1=Q-f,u=P-n;if($1+u<=1)return(L[r]+(L[r+1]-L[r])*$1+(L[r+J.cols]-L[r])*u)/100;let Z1=r+J.cols+1;return(L[Z1]+(L[Z1-1]-L[Z1])*(1-$1)+(L[Z1-J.cols]-L[Z1])*(1-u))/100}let w=new Float32Array(L.length*3);for(let R=0;R<J.rows;R++)for(let z=0;z<J.cols;z++){let Q=R*J.cols+z;w[3*Q]=k+F*z,w[3*Q+1]=L[Q]/100,w[3*Q+2]=_+F*R}let x=new u1.BufferAttribute(w,3),l=new Int16Array(L.length*3);for(let R=0;R<J.rows;R++)for(let z=0;z<J.cols;z++){let Q=R*J.cols+z,P=z>0?Q-1:Q,f=z<J.cols-1?Q+1:Q,n=R>0?Q-J.cols:Q,r=R<J.rows-1?Q+J.cols:Q,$1=(L[P]-L[f])/(100*F*(f-P||1)),u=(L[n]-L[r])/(100*F*((r-n)/J.cols||1)),Z1=Math.hypot($1,1,u);l[3*Q]=Math.round($1/Z1*32767),l[3*Q+1]=Math.round(32767/Z1),l[3*Q+2]=Math.round(u/Z1*32767)}let t=new u1.BufferAttribute(l,3,!0);for(let R of[D,N,V,Y])R.format=u1.RedFormat;for(let R of[B,D,N,V,Y])R.flipY=!1,R.generateMipmaps=!1,R.minFilter=u1.NearestFilter,R.magFilter=u1.NearestFilter,R.needsUpdate=!0;if(H.some((R)=>R.includes("-first.webp")))t8.then(()=>Promise.all(["geography","sinolc"].map((R)=>G($+R+".webp")))).then(([R,z])=>{z.format=u1.RedFormat;for(let Q of[R,z])Q.flipY=!1,Q.generateMipmaps=!1,Q.minFilter=u1.NearestFilter,Q.magFilter=u1.NearestFilter,Q.needsUpdate=!0;i.cover.value.dispose(),i.sino.value.dispose(),i.cover.value=R,i.sino.value=z,W()},(R)=>console.warn("Full class rasters",$,R));let a=!1,c=!1,i={...G1,lawnField:{value:M},lawnReady:{value:0},sportCover:{value:Y},sportGrain:{value:M},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:M},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new u1.Vector3(1,1,1))},sceneClass:{value:V},sino:{value:D},evidence:{value:N},compareWater:{value:!1},satellite:{value:M},baseline:{value:0},outlines:{value:!0},cover:{value:B},chm:{value:M},bounds:{value:new u1.Vector4(k,_,A-k,S-_)},base:{value:J.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1}},v=$==="art/tsinghua/"?{REGIONAL:1}:{},T=new u1.ShaderMaterial({uniforms:i,defines:v,vertexShader:`
    uniform vec4 bounds;varying vec3 ground,smoothNormal;varying vec2 mapUV;
    void main(){ground=position;smoothNormal=normal;mapUV=(position.xz-bounds.xy)/bounds.zw;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    ${l2}
    uniform float sportReady,lawnReady;uniform sampler2D sportCover,sportGrain,lawnField;uniform vec4 bounds;uniform sampler2D cover,chm,satellite,sino,evidence,sceneClass;uniform bool compareWater;uniform float base,interval;uniform int baseline;uniform bool outlines;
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
      float lc=floor(texture2D(sino,mapUV).r*255.+.5);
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
      if(green && (g>0. && g<4. || (lc==2. || lc==3.) && lawnScl) && w==0. && r==0.)tint=grassDetail(tint,ground.xz,pixel);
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
    }`}),J1=new u1.Group,s=72,X1=[],V1=new Uint32Array((J.cols-1)*(J.rows-1)*6),A1=0,N1=new u1.BufferAttribute(V1,1);for(let R=0;R<J.rows-1;R+=s)for(let z=0;z<J.cols-1;z+=s){let Q=Math.min(z+s,J.cols-1),P=Math.min(R+s,J.rows-1),f=A1,n=1/0,r=-1/0;for(let Z1=R;Z1<=P;Z1++)for(let Q1=z;Q1<=Q;Q1++){let K1=Z1*J.cols+Q1;if(n=Math.min(n,L[K1]),r=Math.max(r,L[K1]),Z1===P||Q1===Q)continue;V1[A1++]=K1,V1[A1++]=K1+J.cols,V1[A1++]=K1+1,V1[A1++]=K1+J.cols,V1[A1++]=K1+J.cols+1,V1[A1++]=K1+1}let $1=new u1.BufferGeometry;$1.setAttribute("position",x),$1.setAttribute("normal",t),$1.setIndex(N1),$1.setDrawRange(f,A1-f),$1.boundingBox=new u1.Box3(new u1.Vector3(k+z*F,n/100,_+R*F),new u1.Vector3(k+Q*F,r/100,_+P*F)),$1.boundingSphere=$1.boundingBox.getBoundingSphere(new u1.Sphere);let u=new u1.Mesh($1,T);X1.push(u),J1.add(u)}let g1=new u1.ShaderMaterial({uniforms:i,defines:{...v,SOLID:1},vertexShader:T.vertexShader,fragmentShader:T.fragmentShader}),P1=[];for(let R=0;R<J.rows-1;R+=s)for(let z=0;z<J.cols-1;z+=s)P1.push([z,R,Math.min(z+s,J.cols-1),Math.min(R+s,J.rows-1)]);k8.then(()=>q6(B.image)).then((R)=>{if(!R)return;let z=P1.map(([P,f,n,r])=>{let $1=Math.max(0,Math.floor(P/(J.cols-1)*R.width)-1),u=Math.min(R.width-1,Math.ceil(n/(J.cols-1)*R.width)+1),Z1=Math.max(0,Math.floor(f/(J.rows-1)*R.height)-1),Q1=Math.min(R.height-1,Math.ceil(r/(J.rows-1)*R.height)+1);for(let K1=Z1>>4;K1<=Q1>>4;K1++)for(let E1=$1>>4;E1<=u>>4;E1++)if(!R.full[K1*R.cols+E1])return!1;return!0});if(!z.some(Boolean))return;let Q=new u1.Mesh(new u1.BufferGeometry,g1);Q.geometry.setAttribute("position",new u1.Float32BufferAttribute(new Float32Array(9),3)),Q.geometry.setAttribute("normal",new u1.Float32BufferAttribute(new Float32Array(9),3)),Q.frustumCulled=!1,x8(Q,()=>{Q.geometry.dispose(),X1.forEach((P,f)=>{if(z[f])P.material=g1}),W()})}).catch((R)=>console.warn("Ground coverage",R));let I1=new u1.BufferGeometry;I1.setAttribute("position",x),I1.setAttribute("normal",t),I1.setIndex(N1),I1.boundingBox=X1.reduce((R,z)=>R.union(z.geometry.boundingBox),new u1.Box3),I1.boundingSphere=I1.boundingBox.getBoundingSphere(new u1.Sphere);let i1=new u1.Mesh(I1,T);i1.visible=!1,J1.add(i1);let Z2=new Map;function s1(R){if(Z2.has(R))return Z2.get(R);let z=Math.ceil((J.cols-1)/R),Q=Math.ceil((J.rows-1)/R),P=new Uint32Array(z*Q*6),f=0;for(let r=0;r<J.rows-1;r+=R)for(let $1=0;$1<J.cols-1;$1+=R){let u=Math.min($1+R,J.cols-1),Z1=Math.min(r+R,J.rows-1),Q1=r*J.cols+$1,K1=r*J.cols+u,E1=Z1*J.cols+$1,_1=Z1*J.cols+u;P[f++]=Q1,P[f++]=E1,P[f++]=K1,P[f++]=E1,P[f++]=_1,P[f++]=K1}let n=new u1.BufferAttribute(P.subarray(0,f),1);return Z2.set(R,n),n}return{mesh:J1,height:j,info:J,thematic:i,merge(R,z=1){let Q=z===!0?2:z||1,P=Q>1?s1(Q):N1;if(I1.index!==P)I1.setIndex(P);if(i1.visible===R)return;i1.visible=R;for(let f of X1)f.visible=!R},detail(R,z,Q){if(R<0.6&&!c)c=!0,E8(()=>n2($+"lawn-field.webp",{priority:"low"})).then((P)=>{P.format=u1.RedFormat,P.generateMipmaps=!1,P.minFilter=u1.LinearFilter,P.magFilter=u1.LinearFilter,P.needsUpdate=!0,i.lawnField.value=P,i.lawnReady.value=1,W()}).catch(()=>{c=!1});if(R>=0.16||i.sportReady.value||a)return;if(!J.sportsBounds?.some(([P,f,n,r])=>z.x+Q>=P&&z.x-Q<=n&&z.z+Q>=f&&z.z-Q<=r))return;a=!0,j3("athletics-grain").then((P)=>{i.sportGrain.value=P,i.sportReady.value=1,W()}).catch(()=>{}).finally(()=>{a=!1})},onChange(R){W=R},set(R,z){if(R==="baseline"&&z===1)O("satellite","sentinel-rgb.webp");if(R==="canopyHeights"&&z)O("chm","canopy.png",!0);if((R==="contours"||R==="districtView")&&z)O("districtTex","districts.png");i[R].value=z}}}async function q6($){let X=$?.width,K=$?.height;if(!X||!K||typeof OffscreenCanvas!=="function")return null;let H=Math.ceil(X/16),G=Math.ceil(K/16),J=new Uint8Array(H*G).fill(1),E=128,B=new OffscreenCanvas(X,E),D=B.getContext("2d",{willReadFrequently:!0});if(!D)return null;for(let N=0;N<K;N+=E){let V=Math.min(E,K-N);D.clearRect(0,0,X,E),D.drawImage($,0,N,X,V,0,0,X,V);let Y=D.getImageData(0,0,X,V).data;for(let M=0;M<V;M++){let W=(N+M>>4)*H,U=M*X*4;for(let O=0;O<X;O++)if(Y[U+O*4+3]<1)J[W+(O>>4)]=0}await new Promise((M)=>setTimeout(M,0))}return{width:X,height:K,cols:H,full:J}}import*as L2 from"three";function N5($,X){let{band:K,stroke:H,crossing:G,polygon:J,guideArrow:E}=X;for(let B of $){let L=function(_,A,S){if(!O.has(_))O.set(_,{type:A,points:[]});O.get(_).points.push(S)},k=function(_=new Set){for(let[A,S]of O)if(!_.has(A)){if(S.points.length>=2)H(S.type,S.points);O.delete(A)}},D=B.sections,N=B.axis==="x",V=B.name==="成府路",Y=(_,A)=>N?[_,A]:[A,_],M=(_)=>B.openings.some(([A,S])=>_>=A&&_<=S),W=(_,A,S)=>{let[F,j,w,x,l]=_;return Y(F,A<0?j+(w-j)*S:x+(l-x)*S)};for(let _ of B.links){let A=_.kind==="footway",S=_.kind==="cycleway";X.link(_.points,A?2.2:S?3.3:_.kind==="service"?4.2:6,A?"#b9b2a2":S?"#93958d":"#777a76",A?2:1)}let U=(_,A)=>B.shoulderOpenings[_].some(([S,F])=>A>=S&&A<=F),O=new Map;for(let _=0;_<D.length;_++){let l=function(t,a,c){x.add(t),L(t,a,c)},[A,S,F,j,w]=D[_];if(_){let[t,a,c,i,v]=D[_-1],T=(A+t)/2,J1=(s,X1,V1,A1,N1,g1,P1)=>K(Y(t,s),Y(t,X1),Y(A,V1),Y(A,A1),N1,g1,P1);J1(a,v,w,S,"#757775",0.09,1);{if(!M(T)&&(i-c>0.45||j-F>0.45))J1(c,i,j,F,V?"#b5b2a5":"#9caa82",0.115,V?2:1);if(!N&&!U(1,T)){let s=(X1)=>X1<135?1.15+0.8*Math.max(0,(X1+460)/595):2.1;J1(v,v+s(t),w+s(A),w,"#b8ad9c",0.074,2)}else if(V)for(let s of[-1,1]){if(U(s<0?0:1,T))continue;let X1=s<0?a:v,V1=s<0?S:w;J1(X1,X1+s*1.5,V1+s*1.5,V1,"#a4a58a",0.092,1),J1(X1+s*1.5,X1+s*4.7,V1+s*4.7,V1+s*1.5,"#999a93",0.087,1)}}}if(M(A)){k();continue}let x=new Set;if(j-F<0.45)l("center","opposing",Y(A,(j+F)/2));for(let t of[-1,1]){let a=t<0?S:w;if(!U(t<0?0:1,A))l("edge"+t,"edge",Y(A,a-t*0.28));if(B.dividedRuns.some(([i,v,T])=>i===t&&A>=v&&A<=T)){let i=B.dividedLanes;for(let v=1;v<i;v++)l(t+"lane"+v,"lane",W(D[_],t,v/i))}else if(N)l("cycle"+t,"edge",Y(A,a-t*2.65));if(_%22===12){let i=(N?1:-1)*t;E(W(D[_],t,0.5),N?[i,0]:[0,i])}}k(x)}k();for(let _ of B.crossingStations){let A=D.findIndex((l)=>l[0]>=_);if(A<=0)continue;let S=D[A-1],F=D[A],j=(_-S[0])/(F[0]-S[0]),w=(l)=>S[l]+j*(F[l]-S[l]),x=w(3)-w(2)>1?[[w(1),w(2)],[w(3),w(4)]]:[[w(1),w(4)]];for(let[l,t]of x)G([Y(_,l+0.25),Y(_,t-0.25)],4);for(let l of[-1,1]){let t=(N?1:-1)*l,a=_-t*4.1,c=l<0?w(1):w(3),i=l<0?w(2):w(4);H("stop",[Y(a,c+0.25),Y(a,i-0.25)])}}if(!N){let _=D.find((w)=>w[0]>=144),A=D.find((w)=>w[0]>=168),S=(_[2]+_[3])/2,F=(A[2]+A[3])/2,j=(w)=>Y(_[0]+(A[0]-_[0])*w,S+(F-S)*w);for(let w=1;w<11;w++){let x=w/11,[l,t]=j(x),a=x*1.75;J([[l-a,t+0.85],[l+a,t-0.85],[l+a,t-0.55],[l-a,t+1.15]],"#e2decd",0.158)}}}}function V5($,X){let{stroke:K,polygon:H,profile:G,atDistance:J,flat:E,quad:B,beam:D}=X;for(let N of $.edges)K("seam",N);for(let N of $.observedEdges)K("curbJoint",N);for(let N of $.parking)H(N.ring,"#96948b",0.074);for(let N of $.bikes)H(N.ring,"#b2aa9b",0.074);for(let N of $.parking)for(let V of N.rows)K("parking",V);for(let N of $.bikes)for(let[V,Y]of N.rows){let M=E(...V,0.73),W=E(...Y,0.73);D(E(...V,0.07),M,0.052,"#827e72"),D(M,W,0.052,"#a29e92"),D(W,E(...Y,0.07),0.052,"#827e72")}for(let N of $.stairs){let V=G(N.points,1.25),Y=V.at(-1).d,M=N.count||Math.max(2,Math.round(Y/0.43)),W=(L,k)=>[-1,1].map((_)=>E(L.x+_*L.nx*N.width/2,L.z+_*L.nz*N.width/2,k)),U=W(V[0],0.085),O;for(let L=1;L<=M;L++){let k=W(J(V,L*Y/M),0.085),_=Math.max(...[...U,...k].map((S)=>S[1])),A=([S,,F],j)=>[S,j,F];if(B(A(U[0],_),A(U[1],_),A(k[1],_),A(k[0],_),L%2?"#b1aa97":"#b9b19e"),O!==void 0)B(A(U[0],O),A(U[1],O),A(U[1],_),A(U[0],_),"#948d7c");O=_,U=k}}for(let N of $.fixtures){let[V,Y]=N.p;if(N.type==="bollard"){D(E(V,Y,0.04),E(V,Y,0.85),0.18,"#787971");continue}let[M,W]=N.dir,U=(O,L,k)=>E(V+O*M-L*W,Y+O*W+L*M,k);if(D(U(-1.4,0,0),U(-1.4,0,2.4),0.08,"#827f73"),D(U(-1.4,0,1.8),U(-1.4,0,2.35),0.34,"#78968c"),N.bench)D(U(-0.8,0,0.48),U(0.8,0,0.48),0.31,"#928978");if(N.shelter){for(let O of[-1.6,1.6])D(U(O,0.5,0),U(O,0.5,2.35),0.09,"#83887f");B(U(-2,-0.8,2.38),U(2,-0.8,2.38),U(2,0.8,2.48),U(-2,0.8,2.48),"#9caca6")}}}var z3={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function W5($,X,K=z3.crosswalk.depth,H){let{bar:G,gap:J}=z3.crosswalk,E=$.at(-1).d,B=Math.floor((E+J)/(G+J)),D=(E-(B-1)*(G+J))/2,N=[];for(let V=0;V<B;V++){let Y=X($,D+V*(G+J)),[M,W]=H||[Y.nx,Y.nz],U=K/(2*Math.hypot(M,W));N.push([[-1,1].map((O)=>[Y.x+O*M*U,Y.z+O*W*U]),G])}return N}var T6={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function e3({center:$,direction:X,length:K,movement:H}){let G=Math.hypot(...X),J=X[0]/G,E=X[1]/G;return T6[H].map(([B,D])=>[$[0]+K*(D*J+B*E),$[1]+K*(D*E-B*J)])}var o8="#eee9d9",k3="#c7c6b6",$0=new Map;function A8($){if(!$0.has($))$0.set($,[1,3,5].map((X)=>parseInt($.slice(X,X+2),16)/255));return $0.get($)}var D5="#6b6d6a",S6="#999791";async function G5(){let $=B3("art/environment/city-first.webp"),[X,K,H]=await Promise.all([S2("art/3d/surfaces.json",{fetcher:a2}),S2("data/zhongguancun-avenue.json",{fetcher:a2}),E8((E)=>n2($||"art/environment/city-preview.webp?v=16200",E?{cache:"reload"}:void 0))]);H.anisotropy=4,G1.envCityMap.value=H,H.userData.standIn=Boolean($);let G=(E)=>S2(E,{read:"blob"}).then((B)=>new Response(B.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),J=k8.then(()=>Promise.all([G("art/3d/paving.bin.gz"),G("art/3d/bridge-decks.bin.gz")])).then(([E,B])=>({packed:E,deckBuffer:B}));return{data:X,avenue:K,context:H,heavy:J}}function U5($,X,K,H,{data:G,avenue:J,context:E,heavy:B}){let D=E,{height:N}=X,V=new L2.Group,Y=new L2.Group,M=new L2.Group,W=new Map;$.add(V,Y),M.visible=!1,V.add(M);let[U,O,L,k]=c8,_=new L2.PlaneGeometry(L-U,k-O,180,150);_.rotateX(-Math.PI/2),_.translate((L+U)/2,0,(O+k)/2);let A=_.attributes.position;for(let v=0;v<A.count;v++)A.setY(v,H(A.getX(v),A.getZ(v))-0.7);let S=new L2.ShaderMaterial({uniforms:X.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}",fragmentShader:`${l2}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`}),F=new L2.Mesh(_,S);F.renderOrder=s0,$.add(F);let j=!1,w=0;if(D.userData.standIn)t8.then(()=>E8(()=>n2("art/environment/city-preview.webp?v=16200"))).then((v)=>{if(v.anisotropy=4,G1.envCityMap.value===D)G1.envCityMap.value=v,K();D.dispose(),D=v},(v)=>console.warn("City map",v));function x(v){let T=A2().textureSize>=1024?6:3;if(j||v>T||Date.now()<w)return;j=!0,M3.then(()=>n2("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((J1)=>{J1.anisotropy=4,G1.envCityMap.value=J1,D.dispose(),K()},()=>{j=!1,w=Date.now()+30000})}let l=[],t=!1,c={data:G,roads:V,sports:Y,outer:F,guide:M,detail:x,setWide:(v)=>{t=v;for(let T of l)T.setWide(v)}};Promise.all([B,n8()]).then(([v])=>i(v)).catch((v)=>console.error("Campus surfaces",v));function i({packed:v,deckBuffer:T}){function J1(q,g,b,h,d,W1=0){let L1=q.id+":"+Math.floor(g[0]/175)+","+Math.floor(g[2]/175),S1=W.get(L1);if(!S1)S1={group:q,p:[],c:[],k:[]},W.set(L1,S1);S1.p.push(...g,...b,...h),S1.c.push(...d,...d,...d),S1.k.push(W1,W1,W1)}function s(q,g,b){return[q,N(q,g)+b,g]}function X1(q,g,b,h,d,W1,L1=0){J1(q,g,b,h,W1,L1),J1(q,g,h,d,W1,L1)}let V1=new L2.ShaderMaterial({side:L2.DoubleSide,uniforms:X.thematic,vertexShader:`
    attribute vec3 tint;attribute float surface;varying vec3 ink,p;varying float k;
    void main(){p=position;ink=tint;k=surface;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`
    ${l2}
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
    }`});function A1(q,g=2.4){let b=[],h=0;for(let d=1;d<q.length;d++){let[W1,L1]=q[d-1],[S1,h1]=q[d],O1=S1-W1,U1=h1-L1,R1=Math.hypot(O1,U1);if(R1<0.003)continue;let y1=Math.ceil(R1/g);for(let j1=0;j1<y1;j1++)b.push([W1+O1*j1/y1,L1+U1*j1/y1,h+R1*j1/y1]);h+=R1}if(h)b.push([...q.at(-1),h]);return b.map(([d,W1,L1],S1)=>{let h1=b[Math.max(0,S1-1)],O1=b[Math.min(b.length-1,S1+1)],U1=O1[0]-h1[0],R1=O1[1]-h1[1],y1=Math.hypot(U1,R1)||1;return{x:d,z:W1,d:L1,nx:-R1/y1,nz:U1/y1}})}function N1(q,g,b){let h=q.x+g*q.nx,d=q.z+g*q.nz;return[h,b===null?N(h,d):b,d]}function g1(q,g,b){let h={};for(let d of["x","z","nx","nz","d"])h[d]=q[d]+(g[d]-q[d])*b;return h}function P1(q,g,b,h,d,W1,L1=0,S1=null){let h1=A8(d);for(let O1=1;O1<g.length;O1++){let U1=g[O1-1],R1=g[O1];if(R1.d<=U1.d)continue;for(let y1=U1.d;y1<R1.d-0.00001;){let j1=S1?S1[0]+S1[1]:1,k1=y1-Math.floor((y1+0.0000001)/j1)*j1,N2=!S1||k1<S1[0]-0.0000001,n1=S1?Math.min(R1.d,y1-k1+(N2?S1[0]:j1)):R1.d;if(N2){let d1=g1(U1,R1,(y1-U1.d)/(R1.d-U1.d)),B2=g1(U1,R1,(n1-U1.d)/(R1.d-U1.d)),w1=[[d1,-1],[d1,1],[B2,1],[B2,-1]].map(([r1,F2])=>{let C2=N1(r1,b+F2*h/2,null);return C2[1]+=W1,C2});X1(q,...w1,h1,L1)}y1=n1}}}function I1(q,g,b,h,d){let W1=new L2.Vector3(...g),L1=new L2.Vector3(...b),S1=L1.clone().sub(W1).normalize(),h1=new L2.Vector3().crossVectors(S1,Math.abs(S1.y)>0.9?new L2.Vector3(1,0,0):new L2.Vector3(0,1,0)).normalize().multiplyScalar(h/2),O1=new L2.Vector3().crossVectors(S1,h1).normalize().multiplyScalar(h/2),U1=(k1)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([N2,n1])=>k1.clone().addScaledVector(h1,N2).addScaledVector(O1,n1).toArray()),R1=U1(W1),y1=U1(L1),j1=A8(d);for(let k1=0;k1<4;k1++)X1(q,R1[k1],R1[(k1+1)%4],y1[(k1+1)%4],y1[k1],j1);X1(q,...y1,j1)}let i1=new DataView(v);for(let q=0;q<i1.byteLength;q+=14){let g=i1.getUint16(q+12,!0),b=[0,4,8].map((h)=>s(i1.getInt16(q+h,!0)/16,i1.getInt16(q+h+2,!0)/16,0.032));J1(V,...b,A8(g===1?D5:g===4?"#a09b90":S6),g)}let Z2=new DataView(T);for(let q=0;q<Z2.byteLength;q+=40){if(Z2.getUint8(q+39))continue;let g=[0,12,24].map((b)=>[0,4,8].map((h)=>Z2.getFloat32(q+b+h,!0)));J1(V,...g,[36,37,38].map((b)=>Z2.getUint8(q+b)/255))}function s1(q,g){let b=1;while(b<q.length-1&&q[b].d<g)b++;let h=q[b-1],d=q[b];return g1(h,d,L2.MathUtils.clamp((g-h.d)/(d.d-h.d),0,1))}function R(q,g,b=0){let h=z3[q];P1(V,g,b,h.width,h.color||o8,h.lift??0.158,0,h.pattern)}function z(q,g,b){for(let[h,d]of W5(A1(q,1),s1,g,b))P1(V,A1(h,1),0,d,"#dedbcc",0.162)}function Q(q,g,b){let h=L2.ShapeUtils.triangulateShape(q.map(([d,W1])=>new L2.Vector2(d,W1)),[]);for(let d of h)J1(V,...d.map((W1)=>s(...q[W1],b)),A8(g))}let P=J.sections,f=(q)=>J.openings.some(([g,b])=>q>=g&&q<=b);function n(q,g,b){return s(q,g,b)}function r(q,g){if(g<P[0][0]||g>P.at(-1)[0])return!1;let b=Math.min(P.length-1,Math.round((g-P[0][0])/2));return q>=P[b][1]-0.45&&q<=P[b][3]+0.45}function $1(q,g){let b=q.findIndex((L1)=>L1[0]>=g);if(b<=0)return b===0?q[0]:q.at(-1);let h=q[b-1],d=q[b],W1=(g-h[0])/(d[0]-h[0]);return h.map((L1,S1)=>L1+(d[S1]-L1)*W1)}let u=J.junction.verges;for(let q=1;q<P.length;q++){let[g,b,,h]=P[q-1],[d,W1,,L1]=P[q];if(g<u[0][0]||d>u.at(-1)[0]||f((g+d)/2))continue;let[,S1,h1]=$1(u,g),[,O1,U1]=$1(u,d);for(let[R1,y1,j1,k1]of[[S1,b,W1,O1],[h,h1,U1,L1]])X1(V,s(R1,g,0.052),s(y1,g,0.052),s(j1,d,0.052),s(k1,d,0.052),A8("#9a958b"),2)}for(let q of J.sides){let g=A1(q.points,1.7),b=q.kind==="footway",h=q.kind==="cycleway";P1(V,g,0,b?2.45:h?3.1:4.4,b?"#9c968c":h?"#878883":D5,0.067,b?2:1)}for(let q=1;q<P.length;q++){let[g,b,h,d]=P[q-1],[W1,L1,S1,h1]=P[q],O1=(U1,R1,y1,j1,k1,N2,n1)=>{let d1=Math.max(1,Math.ceil(Math.max(Math.abs(R1-U1),Math.abs(y1-j1))/2));for(let B2=0;B2<d1;B2++){let w1=B2/d1,r1=(B2+1)/d1;X1(V,n(U1+(R1-U1)*w1,g,k1),n(U1+(R1-U1)*r1,g,k1),n(j1+(y1-j1)*r1,W1,k1),n(j1+(y1-j1)*w1,W1,k1),A8(N2),n1)}};if(O1(b,h,S1,L1,0.09,"#767875",1),O1(h,d,h1,S1,0.09,"#777975",1),!f((g+W1)/2))O1(h-0.22,h+0.22,S1+0.22,S1-0.22,0.16,"#c2baa1",0),O1(b-0.16,b+0.1,L1+0.1,L1-0.16,0.12,"#a8a596",0),O1(d-0.1,d+0.16,h1+0.16,h1-0.1,0.12,"#a8a596",0);if(q%28===0&&!f(g))for(let[U1,R1]of[[(b+h)/2,1],[(h+d)/2,-1]]){let y1=(k1,N2)=>s(U1+N2,g+R1*k1,0.18),j1=A8("#afd6d9");X1(M,y1(-1.9,-0.18),y1(-1.9,0.18),y1(0.3,0.18),y1(0.3,-0.18),j1),J1(M,y1(0.3,-0.72),y1(0.3,0.72),y1(2,0),j1)}}for(let q of J.markings)if(q.type==="crosswalk")z(q.points,q.depth,q.axis);else if(q.type==="arrow")Q(e3(q),o8,0.16);else R(q.type,A1(q.points,1.4));let Z1={profile:A1,atDistance:s1,flat:s,crossing:z,polygon:Q,link:(q,g,b,h)=>P1(V,A1(q,1.8),0,g,b,0.068,h),stroke:(q,g)=>R(q,A1(g,1.4)),beam:(q,g,b,h)=>I1(V,q,g,b,h),quad:(q,g,b,h,d)=>X1(V,q,g,b,h,A8(d)),band:(q,g,b,h,d,W1,L1)=>{let S1=Math.max(1,Math.ceil(Math.max(Math.hypot(g[0]-q[0],g[1]-q[1]),Math.hypot(b[0]-h[0],b[1]-h[1]))/2)),h1=(O1,U1,R1)=>s(O1[0]+(U1[0]-O1[0])*R1/S1,O1[1]+(U1[1]-O1[1])*R1/S1,W1);for(let O1=0;O1<S1;O1++)X1(V,h1(q,g,O1),h1(q,g,O1+1),h1(h,b,O1+1),h1(h,b,O1),A8(d),L1)},guideArrow:(q,g)=>{let b=e3({center:q,direction:g,length:3.6,movement:"through"}),h=L2.ShapeUtils.triangulateShape(b.map(([d,W1])=>new L2.Vector2(d,W1)),[]);for(let d of h)J1(M,...d.map((W1)=>s(...b[W1],0.18)),A8("#afd6d9"))}};N5(G.citySections,Z1),V5(G.campusStreets,Z1);function Q1(q,g){return G.citySections.some((b)=>{let[h,d]=b.axis==="x"?[q,g]:[g,q];if(h<b.sections[0][0]||h>b.sections.at(-1)[0])return!1;let[,W1,,,L1]=$1(b.sections,h);return d>=W1-1&&d<=L1+1&&b.crossingStations.some((S1)=>Math.abs(S1-h)<9)})}for(let{p:q,axis:g,width:b}of G.crossings){let[h,d]=q,[W1,L1]=g,S1=-L1,h1=W1;if(r(h,d)||Q1(h,d))continue;z([[h-S1*b/2,d-h1*b/2],[h+S1*b/2,d+h1*b/2]],3.3)}for(let q of G.imagePaint.filter((g)=>!r(...g.points[0])))P1(V,A1(q.points),0,q.width,q.color,0.121);for(let[,q]of G.curbs){let g=A1(q,1);for(let b=1;b<g.length;b++){let h=g[b-1],d=g[b];I1(V,[h.x,N(h.x,h.z)+0.12,h.z],[d.x,N(d.x,d.z)+0.12,d.z],0.145,"#bab6a6")}}let K1=[];for(let{p:q,axis:g,width:b}of G.signals){if(K1.some((O1)=>Math.hypot(O1[0]-q[0],O1[1]-q[1])<9))continue;K1.push(q);let[h,d]=g,W1=q[1]+h*(b/2+0.8),L1=q[0]-d*(b/2+0.8);if(r(...q)){let[,O1,,U1]=$1(P,W1);L1=d>0?O1-0.7:U1+0.7}let S1=N(L1,W1);I1(V,[L1,S1,W1],[L1,S1+4.5,W1],0.14,k3);let h1=[L1+d*2.8,S1+4.35,W1-h*2.8];I1(V,[L1,S1+4.35,W1],h1,0.13,k3),I1(V,[h1[0],h1[1]-0.72,h1[2]],h1,0.3,"#404845");for(let O1=0;O1<3;O1++){let U1=[h1[0]-h*0.17,h1[1]-0.13-0.23*O1,h1[2]-d*0.17];I1(V,U1,[U1[0]-h*0.05,U1[1],U1[2]-d*0.05],0.13,["#ad7465","#a79764","#688b75"][O1])}}let E1=new Map,_1=(q)=>q.join(",");for(let q of G.bridges.filter((g)=>g.part==="span")){let g=Math.max(...q.points.map(([b,h])=>N(b,h)))+5.15;for(let b of q.points)E1.set(_1(b),g)}for(let q of G.bridges){let g=q.part==="stairs",b=q.points,h=A1(b,g?0.38:1.4);if(!h.length)continue;let d=h.at(-1).d,W1=E1.get(_1(b[0]))??N(...b[0])+5.15,L1=N(...b.at(-1))+0.1,S1=Math.max(1,Math.round((W1-L1)/0.155)),h1=(U1)=>g?W1+(L1-W1)*Math.round(U1/d*S1)/S1:W1,O1=-10;for(let U1=0;U1<h.length;U1++){let R1=h[U1],y1=h1(R1.d);if(U1){let j1=h[U1-1],k1=h1(j1.d),N2=A8("#aea99b"),n1=q.width/2,d1=N1(j1,-n1,k1),B2=N1(j1,n1,k1),w1=N1(R1,n1,k1),r1=N1(R1,-n1,k1);if(X1(V,d1,B2,w1,r1,N2),g&&k1!==y1)X1(V,r1,w1,N1(R1,n1,y1),N1(R1,-n1,y1),A8("#877f70"));for(let F2 of[-1,1]){let C2=F2*n1;X1(V,N1(j1,C2,k1),N1(R1,C2,k1),N1(R1,C2,y1-0.38),N1(j1,C2,k1-0.38),A8("#837d70"));for(let v2 of[0.52,1.08])I1(V,N1(j1,C2,k1+v2),N1(R1,C2,y1+v2),0.078,k3)}}if(R1.d-O1>=2.05||U1===h.length-1){for(let j1 of[-1,1])I1(V,N1(R1,j1*q.width/2,y1),N1(R1,j1*q.width/2,y1+1.08),0.086,k3);O1=R1.d}}if(!g)for(let U1 of[h[0],h.at(-1)])I1(V,[U1.x,N(U1.x,U1.z),U1.z],[U1.x,W1-0.38,U1.z],0.6,"#959184")}for(let[q,g]of G.sportsPaint)P1(Y,A1(g,1.65),0,q,o8,0.082);for(let[q,g,b,h]of G.goals){let d=N((q[0]+g[0])/2,(q[1]+g[1])/2)+0.055,W1=(L1,S1,h1=0)=>[L1[0]-b[0]*h1,d+S1,L1[1]-b[1]*h1];for(let L1 of[q,g])I1(Y,W1(L1,0),W1(L1,h),0.1,o8),I1(Y,W1(L1,h),W1(L1,h*0.77,1.1),0.07,o8),I1(Y,W1(L1,h*0.77,1.1),W1(L1,0,1.5),0.07,o8);I1(Y,W1(q,h),W1(g,h),0.1,o8),I1(Y,W1(q,h*0.77,1.1),W1(g,h*0.77,1.1),0.07,o8)}let F1=new Map;for(let q of W.values()){if(!F1.has(q.group))F1.set(q.group,[]);F1.get(q.group).push({position:q.p,tint:q.c,surface:q.k})}for(let[q,g]of F1)l.push(R3(q,V1,g,{position:3,tint:3,surface:1}));for(let q of l)q.setWide(t);for(let q of[V,Y])q.traverse((g)=>{if(g.isMesh)g.renderOrder=q3});W.clear(),K()}return c}import*as V3 from"three";function I5($,X,K,H,G,J,E){let B=window.CAMPUS,D=[],N=new V3.Vector3,V=null;function Y(T){if(!E||T.button>0)return;V={id:T.currentTarget.dataset.id,x:T.clientX,y:T.clientY,pointer:T.pointerId},E.dispatchEvent(new PointerEvent("pointerdown",T)),T.preventDefault()}addEventListener("pointerup",(T)=>{if(!V||T.pointerId!==V.pointer)return;let{id:J1,x:s,y:X1}=V;if(V=null,J1&&Math.hypot(T.clientX-s,T.clientY-X1)<6)setTimeout(()=>G(J1))},!0),addEventListener("pointercancel",()=>{V=null});let M=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function W(T){let J1=X.get(T.id);if(J1){let X1=T.campus==="thu"&&T.point;return new V3.Vector3(X1?X1[0]:J1.origin[0],J1.bounds[4]+1.3,X1?X1[1]:J1.origin[2])}let s=T.point;if(!s){let X1=(T.x-B.screenOrigin[0])/2.1213203436,V1=(T.y-B.screenOrigin[1])/1.0606601718;s=[(X1+V1)/2,(V1-X1)/2]}return new V3.Vector3(s[0],H.height(...s)+0.5,s[1])}let U={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},O=Object.fromEntries(Object.entries(U).filter(([,T])=>T)),L=new Map;for(let T of $.values()){let J1=W(T);if(!Number.isFinite(J1.x)||!Number.isFinite(J1.z))continue;let s=M.indexOf(T.district);L.set(T.id,{id:T.id,name:T.name,short:O[T.id],district:T.district,pt:J1,rank:K.has(T.id)||T.major?-1:s<0?6:s,known:!["未命名","待核","未核名","地图单体"].some((X1)=>T.name.includes(X1)),source:T.source,title:[T.name,...T.aliases||[]].join(" · ")})}let k=new Map,_=new Map,A=(T,J1)=>Math.floor(T/30)+","+Math.floor(J1/30);for(let T of L.values()){let J1=A(T.pt.x,T.pt.z);if(!_.has(J1))_.set(J1,[]);_.get(J1).push(T)}for(let T of L.values()){let J1=Math.floor(T.pt.x/30),s=Math.floor(T.pt.z/30);for(let X1=-1;X1<=1;X1++)for(let V1=-1;V1<=1;V1++)for(let A1 of _.get(J1+X1+","+(s+V1))||[]){if(A1===T||T.name.length<2||A1.name.length<2||!(T.name.includes(A1.name)||A1.name.includes(T.name)))continue;if((T.pt.x-A1.pt.x)**2+(T.pt.z-A1.pt.z)**2>900)continue;if(!k.has(T.id))k.set(T.id,[]);k.get(T.id).push(A1.id)}}let S=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],F=[...L.values()].sort((T,J1)=>T.rank-J1.rank),j=S.map(([T,J1])=>L.has(T)?{...L.get(T),name:J1||L.get(T).name,priority:!0}:null).filter(Boolean),w=new Set(j.map((T)=>T.id)),x=F.filter((T)=>$.get(T.id)?.major&&!w.has(T.id)),l=420,t={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},a=[...L.values()].filter((T)=>T.known&&((T.id in U)||(T.district in t))&&!w.has(T.id)&&T.name.length>=2&&T.name.length<=12).map((T)=>({...T,weight:T.id in U?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(T.name)?0.8:t[T.district]})),c=H.info.labels.map(([T,J1,s])=>({pt:new V3.Vector3(T,s-H.info.datum+0.12,J1),n:s,name:s+" m"})),i=H.info.laser.map(([T,J1,s,X1,V1,A1,N1])=>({pt:new V3.Vector3(T,H.height(T,J1)+0.3,J1),name:s.toFixed(2)+" m · "+X1,title:V1+" · "+A1+" · "+N1}));function v(T,J1,s,X1,V1){let{clientWidth:A1,clientHeight:N1}=J1,g1=V1.density==="major",P1=[],I1=new Set,i1=new Set,Z2=0,s1=A1<600,R=A1<600?12:28,z=A1<600?42:55;function Q(u,Z1,Q1=!1){if(!u)return;if(N.copy(u.pt),V1.flat&&Z1==="name")N.y=H.height(N.x,N.z)+0.5;if(N.project(T),N.z<-1||N.z>1||Math.abs(N.x)>1||N.y<-1||!Q1&&N.y>1)return;let K1=Z1==="minor";if(K1)Z1="name";let E1=K1?s1?10:12:Z1==="name"?s1?10.5:13:Z1==="zone"?12:6.5,_1=Z1==="name"?Q1?18:6:16,F1=(N.x+1)*A1/2,q=Q1?Math.max(40,(1-N.y)*N1/2):(1-N.y)*N1/2,g=(u.name.length*E1+_1)/2;if(F1<g||F1>A1-g||q<23||q>N1-8)return;if(!Q1&&g1&&Z1==="name"&&(q<Math.min(80,N1*0.16)||q>N1-Math.min(95,N1*0.12)))return;let b=K1?6:g1?R:4,h=K1?26:g1?z:25;if(!Q1&&(I1.has(u.name)||k.get(u.id)?.some((O1)=>i1.has(O1))||P1.some(([O1,U1,R1])=>Math.abs(O1-F1)<R1+g+b&&Math.abs(U1-q)<h)))return;let d=D[Z2];if(!d)d=document.createElement("button"),d.type="button",d.onpointerdown=Y,d.onclick=(O1)=>{if((!E||O1.detail===0)&&d.dataset.id)G(d.dataset.id)},D.push(d),J.append(d);if(Z2++,d.hidden)d.hidden=!1;let W1=Z1==="name"?"marker"+(u.id===X1?" selected":K1?" minor":""):"height-label "+Z1;if(d.className!==W1)d.className=W1;if(d.textContent!==u.name)d.textContent=u.name;let L1=u.title||u.name,S1=u.id||"",h1=Z1==="name"?0:-1;if(d.title!==L1)d.title=L1;if(d.dataset.id!==S1)d.dataset.id=S1;if(d.tabIndex!==h1)d.tabIndex=h1;if(d.style.translate=Math.round(F1)+"px "+Math.round(q)+"px",P1.push([F1,q,g]),Z1==="name"){if(I1.add(u.name),u.id)i1.add(u.id)}}let P=V1.density!=="none";if(P&&V1.zones)for(let u of V1.zones)Q(u,"zone");if(P){let u=L.get(X1),Z1=V1.focusPin?.id===X1?V1.focusPin.pt:null,Q1=u&&V1.top?.(X1);Q(u&&Z1?{...u,pt:Z1}:u&&Q1>u.pt.y-1.3?{...u,pt:u.pt.clone().setY(Q1+1.3)}:u,"name",!0)}if(V1.laser)for(let u of i)Q(u,"laser");if(V1.contours){for(let u of c)if(u.n%V1.interval===0)Q(u,"contour")}let f=X.get(X1)?.bounds||$.get(X1)?.bounds,n=f?(u)=>u.x>f[0]-4&&u.x<f[3]+4&&u.z>f[2]-4&&u.z<f[5]+4:()=>!1,r=F;if(V1.density==="major"){for(let u of x)N.copy(u.pt).project(T),u.distance=N.x**2+N.y**2;r=[...j,...x.sort((u,Z1)=>u.distance-Z1.distance)]}let $1=Math.max(4,Math.min(10,Math.round(A1*N1/60000)+1));if(P)for(let u of r){if(V1.density==="major"&&I1.size>=$1)break;if(!u.known||u.id===X1||n(u.pt)||!u.priority&&(s>680&&u.rank>4||s>350&&u.rank>7))continue;Q(u,"name")}if(P&&V1.density==="major"&&s<l){let u=s*1.3,Z1=V1.center?.x??0,Q1=V1.center?.z??0,K1=[];for(let F1 of a){if(s>260&&F1.weight>0.3||Math.abs(F1.pt.x-Z1)>u||Math.abs(F1.pt.z-Q1)>u||i1.has(F1.id)||F1.id===X1||n(F1.pt))continue;if(N.copy(F1.pt).project(T),Math.abs(N.x)>0.92||Math.abs(N.y)>0.92)continue;K1.push([F1.weight+Math.hypot(N.x,N.y*0.8),F1])}K1.sort((F1,q)=>F1[0]-q[0]);let E1=A1<600?5:9,_1=0;for(let[,F1]of K1){if(_1>=E1)break;let q=Z2;if(Q(F1.short?{...F1,name:F1.short}:F1,"minor"),Z2>q)_1++}}for(let u=Z2;u<D.length;u++)if(!D[u].hidden)D[u].hidden=!0}return{render:v,anchor:W}}import{Controls as j6,MOUSE as D3,Quaternion as E5,Spherical as A5,TOUCH as W3,Vector2 as w8,Vector3 as f8,Plane as z6,Ray as k6,MathUtils as w6}from"three";var _5={type:"change"},Z0={type:"start"},P5={type:"end"},w3=new k6,L5=new z6,g6=Math.cos(70*w6.DEG2RAD),m2=new f8,W8=2*Math.PI,P2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},J0=0.000001;class X0 extends j6{constructor($,X=null){super($,X);if(this.state=P2.NONE,this.enabled=!0,this.target=new f8,this.cursor=new f8,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:D3.ROTATE,MIDDLE:D3.DOLLY,RIGHT:D3.PAN},this.touches={ONE:W3.ROTATE,TWO:W3.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new f8,this._lastQuaternion=new E5,this._lastTargetPosition=new f8,this._quat=new E5().setFromUnitVectors($.up,new f8(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new A5,this._sphericalDelta=new A5,this._scale=1,this._panOffset=new f8,this._rotateStart=new w8,this._rotateEnd=new w8,this._rotateDelta=new w8,this._panStart=new w8,this._panEnd=new w8,this._panDelta=new w8,this._dollyStart=new w8,this._dollyEnd=new w8,this._dollyDelta=new w8,this._dollyDirection=new f8,this._mouse=new w8,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=v6.bind(this),this._onPointerDown=b6.bind(this),this._onPointerUp=x6.bind(this),this._onContextMenu=c6.bind(this),this._onMouseWheel=u6.bind(this),this._onKeyDown=h6.bind(this),this._onTouchStart=p6.bind(this),this._onTouchMove=m6.bind(this),this._onMouseDown=f6.bind(this),this._onMouseMove=y6.bind(this),this._interceptControlDown=d6.bind(this),this._interceptControlUp=l6.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(_5),this.update(),this.state=P2.NONE}update($=null){let X=this.object.position;if(m2.copy(X).sub(this.target),m2.applyQuaternion(this._quat),this._spherical.setFromVector3(m2),this.autoRotate&&this.state===P2.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let K=this.minAzimuthAngle,H=this.maxAzimuthAngle;if(isFinite(K)&&isFinite(H)){if(K<-Math.PI)K+=W8;else if(K>Math.PI)K-=W8;if(H<-Math.PI)H+=W8;else if(H>Math.PI)H-=W8;if(K<=H)this._spherical.theta=Math.max(K,Math.min(H,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(K+H)/2?Math.max(K,this._spherical.theta):Math.min(H,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let G=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let J=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),G=J!=this._spherical.radius}if(m2.setFromSpherical(this._spherical),m2.applyQuaternion(this._quatInverse),X.copy(this.target).add(m2),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let J=null;if(this.object.isPerspectiveCamera){let E=m2.length();J=this._clampDistance(E*this._scale);let B=E-J;this.object.position.addScaledVector(this._dollyDirection,B),this.object.updateMatrixWorld(),G=!!B}else if(this.object.isOrthographicCamera){let E=new f8(this._mouse.x,this._mouse.y,0);E.unproject(this.object);let B=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),G=B!==this.object.zoom;let D=new f8(this._mouse.x,this._mouse.y,0);D.unproject(this.object),this.object.position.sub(D).add(E),this.object.updateMatrixWorld(),J=m2.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(J!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(J).add(this.object.position);else if(w3.origin.copy(this.object.position),w3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(w3.direction))<g6)this.object.lookAt(this.target);else L5.setFromNormalAndCoplanarPoint(this.object.up,this.target),w3.intersectPlane(L5,this.target)}else if(this.object.isOrthographicCamera){let J=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),J!==this.object.zoom)this.object.updateProjectionMatrix(),G=!0}if(this._scale=1,this._performCursorZoom=!1,G||this._lastPosition.distanceToSquared(this.object.position)>J0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>J0||this._lastTargetPosition.distanceToSquared(this.target)>J0)return this.dispatchEvent(_5),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return W8/60*this.autoRotateSpeed*$;else return W8/60/60*this.autoRotateSpeed}_getZoomScale($){let X=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*X)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,X){m2.setFromMatrixColumn(X,0),m2.multiplyScalar(-$),this._panOffset.add(m2)}_panUp($,X){if(this.screenSpacePanning===!0)m2.setFromMatrixColumn(X,1);else m2.setFromMatrixColumn(X,0),m2.crossVectors(this.object.up,m2);m2.multiplyScalar($),this._panOffset.add(m2)}_pan($,X){let K=this.domElement;if(this.object.isPerspectiveCamera){let H=this.object.position;m2.copy(H).sub(this.target);let G=m2.length();G*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*G/K.clientHeight,this.object.matrix),this._panUp(2*X*G/K.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/K.clientWidth,this.object.matrix),this._panUp(X*(this.object.top-this.object.bottom)/this.object.zoom/K.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,X){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let K=this.domElement.getBoundingClientRect(),H=$-K.left,G=X-K.top,J=K.width,E=K.height;this._mouse.x=H/J*2-1,this._mouse.y=-(G/E)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let X=this.domElement;this._rotateLeft(W8*this._rotateDelta.x/X.clientHeight),this._rotateUp(W8*this._rotateDelta.y/X.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let X=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(W8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);X=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-W8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);X=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(W8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);X=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-W8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);X=!0;break}if(X)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let X=this._getSecondPointerPosition($),K=0.5*($.pageX+X.x),H=0.5*($.pageY+X.y);this._rotateStart.set(K,H)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let X=this._getSecondPointerPosition($),K=0.5*($.pageX+X.x),H=0.5*($.pageY+X.y);this._panStart.set(K,H)}}_handleTouchStartDolly($){let X=this._getSecondPointerPosition($),K=$.pageX-X.x,H=$.pageY-X.y,G=Math.sqrt(K*K+H*H);this._dollyStart.set(0,G)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let K=this._getSecondPointerPosition($),H=0.5*($.pageX+K.x),G=0.5*($.pageY+K.y);this._rotateEnd.set(H,G)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let X=this.domElement;this._rotateLeft(W8*this._rotateDelta.x/X.clientHeight),this._rotateUp(W8*this._rotateDelta.y/X.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let X=this._getSecondPointerPosition($),K=0.5*($.pageX+X.x),H=0.5*($.pageY+X.y);this._panEnd.set(K,H)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let X=this._getSecondPointerPosition($),K=$.pageX-X.x,H=$.pageY-X.y,G=Math.sqrt(K*K+H*H);this._dollyEnd.set(0,G),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let J=($.pageX+X.x)*0.5,E=($.pageY+X.y)*0.5;this._updateZoomParameters(J,E)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let X=0;X<this._pointers.length;X++)if(this._pointers[X]==$.pointerId){this._pointers.splice(X,1);return}}_isTrackingPointer($){for(let X=0;X<this._pointers.length;X++)if(this._pointers[X]==$.pointerId)return!0;return!1}_trackPointer($){let X=this._pointerPositions[$.pointerId];if(X===void 0)X=new w8,this._pointerPositions[$.pointerId]=X;X.set($.pageX,$.pageY)}_getSecondPointerPosition($){let X=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[X]}_customWheelEvent($){let X=$.deltaMode,K={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(X){case 1:K.deltaY*=16;break;case 2:K.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)K.deltaY*=10;return K}}function b6($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function v6($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function x6($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(P5),this.state=P2.NONE;break;case 1:let X=this._pointers[0],K=this._pointerPositions[X];this._onTouchStart({pointerId:X,pageX:K.x,pageY:K.y});break}}function f6($){let X;switch($.button){case 0:X=this.mouseButtons.LEFT;break;case 1:X=this.mouseButtons.MIDDLE;break;case 2:X=this.mouseButtons.RIGHT;break;default:X=-1}switch(X){case D3.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=P2.DOLLY;break;case D3.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=P2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=P2.ROTATE}break;case D3.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=P2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=P2.PAN}break;default:this.state=P2.NONE}if(this.state!==P2.NONE)this.dispatchEvent(Z0)}function y6($){switch(this.state){case P2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case P2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case P2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function u6($){if(this.enabled===!1||this.enableZoom===!1||this.state!==P2.NONE)return;$.preventDefault(),this.dispatchEvent(Z0),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(P5)}function h6($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function p6($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case W3.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=P2.TOUCH_ROTATE;break;case W3.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=P2.TOUCH_PAN;break;default:this.state=P2.NONE}break;case 2:switch(this.touches.TWO){case W3.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=P2.TOUCH_DOLLY_PAN;break;case W3.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=P2.TOUCH_DOLLY_ROTATE;break;default:this.state=P2.NONE}break;default:this.state=P2.NONE}if(this.state!==P2.NONE)this.dispatchEvent(Z0)}function m6($){switch(this._trackPointer($),this.state){case P2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case P2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case P2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case P2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=P2.NONE}}function c6($){if(this.enabled===!1)return;$.preventDefault()}function d6($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function l6($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as M1 from"three";import*as Z8 from"three";function F5($,X,K,H,G){let J=!1,E=null,B=0,D=new Z8.Box3;for(let N of X.models)if(N.signs)D.expandByPoint(new Z8.Vector3(...N.bounds.slice(0,3))),D.expandByPoint(new Z8.Vector3(...N.bounds.slice(3)));return function(V){let Y=X.signTexture;if(!Y||E||J||Date.now()<B||!V.intersectsBox(D))return;J=!0,n2(K+Y.file+"?v="+X.geometryRevision,{priority:"low"}).then((M)=>{M.anisotropy=8;let W=[],U=[];for(let k of X.models){let _=k.signs;if(!_)continue;for(let A=0;A<_.length;A+=5){for(let S=0;S<3;S++)W.push(k.origin[S]+_[A+S]/64);U.push(_[A+3]/(16*Y.size[0]),_[A+4]/(16*Y.size[1]))}}let O=new Z8.BufferGeometry;O.setAttribute("position",new Z8.Float32BufferAttribute(W,3)),O.setAttribute("uv",new Z8.Float32BufferAttribute(U,2));let L=new Z8.ShaderMaterial({uniforms:{...H,lettering:{value:M}},side:Z8.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
          varying vec2 coord; varying vec3 world;
          void main(){coord=uv;world=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
        `,fragmentShader:`
          ${l2}
          varying vec2 coord; varying vec3 world; uniform sampler2D lettering;
          void main(){
            vec4 ink=texture2D(lettering,coord);
            if(ink.a<.38)discard;
            vec3 normal=normalize(cross(dFdx(world),dFdy(world)));
            gl_FragColor=vec4(sceneLight(ink.rgb,world,normal,.0,.55,.12),1.);
          }
        `});E=new Z8.Mesh(O,L),x8(E,()=>{$.add(E),G()})},()=>{J=!1,B=Date.now()+5000})}}function O5($,X,K,H,G){let J=null,E=null,B=null,D,N=[],V=new Map;function Y(U){for(let O of U)H(O)}function M(){clearTimeout(D),B?.terminate(),B=null,Y(N),N=[]}function W(U){if(U!==null&&Date.now()<(V.get(U)||0))U=null;if(U===E)return;if(M(),E=U,J)Y(J.meshes),J=null;if(U===null)return;D=setTimeout(()=>{let O=$[U],L=O.parts,k=0;B=new Worker("orbit-worker.js");let _=()=>{V.set(U,Date.now()+30000),M(),E=null,G()};function A(){let[S,F]=L[k];B.postMessage({key:U,url:"art/3d/parts/"+O.file+"-"+S+".bin.gz"+X,roofs:!0,groups:[[{index:U,origin:O.origin,offset:0,count:F,retint:O.retint}]]})}B.onerror=_,B.onmessage=({data:S})=>{if(S.error){_();return}if(S.batch){let F=K(S.batch);F.visible=!1,N.push(F)}if(S.done&&++k===L.length){J={index:U,meshes:N},N=[],B.terminate(),B=null;for(let F of J.meshes)F.visible=!0;G()}else if(S.done)A()},A()},180)}return{update:W,showing:(U)=>J?.index===U,requested:()=>E,meshes:()=>J?.meshes||[]}}import*as F8 from"three";var C5={},Q0=6,R5=14;function g3(){return 0}function K0($){let X=(K)=>{let H=g3(K)>0;if(H==="FACADES"in $.defines)return;if(H)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};X(y2.tier),o2(X)}function n6($,X){let K=C5[X.includes("tsinghua")?"thu":"pku"]||{},H=new Float32Array($.length*Q0*4);for(let[J,E]of $.entries()){let B=K[E.id];if(!B)continue;let D=J*Q0*4,N=B.ent||[],V=N[0]||[0,0,-1,0],Y=N[1]||[0,0,-1,0];H.set([E.bounds[1],B.fh,B.g,B.st],D),H.set([B.wall[0]/255,B.wall[1]/255,B.wall[2]/255,B.sty+16*(B.flat||0)],D+4),H.set([B.w[0],B.w[1],B.w[2],B.w[3]],D+8),H.set([B.frame[0]/255,B.frame[1]/255,B.frame[2]/255,B.px],D+12),H.set([B.pz,V[0],V[1],V[2]*8+V[3]],D+16);let M=B.base?(B.base[0]>>3<<10|B.base[1]>>3<<5|B.base[2]>>3)*4+(B.bs||1):0;H.set([Y[0],Y[1],Y[2]*8+Y[3],M],D+20)}let G=new F8.DataTexture(H,Q0,$.length,F8.RGBAFormat,F8.FloatType);return G.needsUpdate=!0,G}function q5($,X){let K={facadeTex:{value:n6($,X)},facadeLevel:{value:g3(y2.tier)}};return o2((H)=>{K.facadeLevel.value=g3(H)}),K}var T5=`
flat varying float fOwner;
void facadeFetch(float owner,float count){fOwner=owner;}`,S5=`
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
  if(facadeLevel<.5 || abs(n.y)>.5 || sw==${R5}.)return f;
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
}`;function j5($,X,K){let G=(C5[K.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!G||!G.ent||g3(y2.tier)===0)return null;let J=[],E=[],B=[0.8,0.79,0.76],D=[0.7,0.69,0.66];function N(Y,M,W,U,O,L,k){let _=[[Y,M,W],[U,M,W],[U,O,W],[Y,O,W],[Y,M,L],[U,M,L],[U,O,L],[Y,O,L]],A=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[S,F,j,w]of A)for(let x of[S,F,j,S,j,w])J.push(..._[x]),E.push(k[0]*255,k[1]*255,k[2]*255,R5)}for(let[Y,M,W,U]of G.ent){let w=function(x,l,t,a,c,i,v){let T=[Y+k*x+O*t,Y+k*l+O*t,Y+k*l+O*a,Y+k*x+O*a],J1=[M+_*x+L*t,M+_*l+L*t,M+_*l+L*a,M+_*x+L*a];N(Math.min(...T),c,Math.min(...J1),Math.max(...T),i,Math.max(...J1),v)},O=W===0?1:W===1?-1:0,L=W===3?1:W===4?-1:0,k=L,_=-O,A=$.bounds[1],S=U/2+0.7,F=U>3?2.2:1.6,j=Math.min(G.g-0.25,3.05);if(w(-S,S,-0.4,F,A+j-0.22,A+j,B),U>3)w(-S+0.15,-S+0.4,F-0.35,F-0.1,A,A+j-0.22,D),w(S-0.4,S-0.15,F-0.35,F-0.1,A,A+j-0.22,D);for(let x=0;x<3;x++)w(-S+0.2-x*0.12,S-0.2+x*0.12,-0.3,0.5+(x+1)*0.32,A-0.02,A+0.38-x*0.12,D)}let V=new F8.BufferGeometry;return V.setAttribute("position",new F8.BufferAttribute(new Float32Array(J),3)),V.setAttribute("tint",new F8.BufferAttribute(new Uint8Array(E),4,!0)),V.setAttribute("owner",new F8.BufferAttribute(new Uint16Array(J.length/3).fill(X),1)),V.computeBoundingSphere(),V.computeBoundingBox(),V}import*as O8 from"three";function z5($,X){let K=1/0,H=1/0,G=1/0,J=-1/0,E=-1/0,B=-1/0;for(let D=0;D<X.length;D+=3){let N=X[D],V=X[D+1],Y=X[D+2];if(N<K)K=N;if(N>J)J=N;if(V<H)H=V;if(V>E)E=V;if(Y<G)G=Y;if(Y>B)B=Y}if(!(K<=J)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new O8.Box3(new O8.Vector3(K,H,G),new O8.Vector3(J,E,B)),$.boundingSphere=new O8.Sphere(new O8.Vector3((K+J)/2,(H+E)/2,(G+B)/2),Math.hypot(J-K,E-H,B-G)/2)}function k5($){let X=1/0,K=1/0,H=1/0,G=-1/0,J=-1/0,E=-1/0;for(let B=0;B<$.length;B+=3){let D=$[B],N=$[B+1],V=$[B+2];if(D<X)X=D;if(D>G)G=D;if(N<K)K=N;if(N>J)J=N;if(V<H)H=V;if(V>E)E=V}return X<=G?new O8.Box3(new O8.Vector3(X,K,H),new O8.Vector3(G,J,E)):new O8.Box3}import*as c1 from"three";var w5=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1208.2,-705.8],[1209.8,-488.2],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];import*as v1 from"three";var i6=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],s6=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],r6=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],a6=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class Y0 extends Error{}var L3=null;function t6(){if(L3)return L3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};L3=class{constructor(K){this.real=K,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let X=L3.prototype;for(let K of r6)if(K in $)X[K]=function(...H){this.ops.push(1,K,H)};for(let K of i6)if(K in $)X[K]=function(...H){if(this.ops.push(1,K,H),this.mirror[K](...H),K==="save")this.stack.push({...this.state});else if(K==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let K of s6)if(K in $)X[K]=function(...H){return this.real[K](...H)};for(let K of a6)if(K in $)Object.defineProperty(X,K,{get(){return K in this.state?this.state[K]:this.real[K]},set(H){this.state[K]=H,this.ops.push(0,K,H)}});for(let K of Object.getOwnPropertyNames($))if(!(K in X)&&typeof Object.getOwnPropertyDescriptor($,K).value==="function")X[K]=()=>{throw new Y0(K)};return L3}var b3=null;function g5($,X,K){let H=t6();if(!b3){let J=document.createElement("canvas");J.width=J.height=1,b3=J.getContext("2d")}b3.setTransform($.getTransform());let G=new H($);G.mirror=b3;try{X(G,...K)}catch(J){if(J instanceof Y0)return null;throw J}return G.ops}function b5($,X,K,H){let G=K;while(G<X.length){let J=Math.min(X.length,G+1536);for(;G<J;G+=3)if(X[G]===0)$[X[G+1]]=X[G+2];else $[X[G+1]](...X[G+2]);if(performance.now()>=H)break}return G}var X3=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62,phone:{extent:50,low:0.3}},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-4wxth3c9.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-kyb17t4c.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:0.04,phone:{extent:124}},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-5ymxe2f6.js")},{id:"pku-wusi",view:{azimuth:40,tilt:30,extent:135,look:[264.4,632.3],phone:{azimuth:0,tilt:40,extent:215,low:0,look:[262,630]}},campus:"pku",replaces:[],place:"relation/20442151",at:[264.4,632.3],radius:60},{id:"pku-weiming-lake",view:{azimuth:-111,tilt:28,extent:220},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0,extent:36,low:0.32,phone:{extent:36,low:0.08}},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-ztnwgpy2.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-73gwdc7a.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:118,tilt:21,extent:44,low:0.18,look:[454.3,136],phone:{azimuth:118,extent:38,low:0.35,look:[454.3,127]}},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-1nt3sfvv.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-p555kete.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-evdc107r.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-66t7zype.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-qwkkkz2h.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-wbyvxpac.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-m4rmxs1k.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-wwq0svtq.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-tn4vmzcx.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-3c6nc30a.js")},{id:"pku-sanjiaodi",view:{azimuth:-30,extent:32,phone:{extent:36,low:0.32}},campus:"pku",replaces:[],place:"way/1100981978",at:[30.2,444.6],radius:16,load:()=>import("./sanjiaodi-2k092mh3.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-sp31x5de.js")},{id:"pku-jingyuan-lawn",view:{azimuth:40,tilt:34,extent:135,phone:{azimuth:70,tilt:36,extent:150,low:0,look:[-200,180]}},campus:"pku",replaces:[],place:"way/226703004",at:[-163.6,176],radius:60},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-z9nzan6p.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-z9nzan6p.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-z9nzan6p.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-z9nzan6p.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-z9nzan6p.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-z9nzan6p.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-100,tilt:14,low:0.05,phone:{azimuth:-90,tilt:20,extent:80,low:0.3,roof:0},extent:46,front:[228,178],wall:22.5,roof:0.25},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-82a270r5.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-4twrs462.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-x9psqqn6.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-egmasp92.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-s2x7ajmt.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-3tt1vf9h.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-3tt1vf9h.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-3tt1vf9h.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-3tt1vf9h.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-900vw9y4.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-900vw9y4.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-ba8hmd97.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-prgfkmys.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-qvhmszxb.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-a33pmrj1.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-3gsxhnw8.js")},{id:"pku-nongyuan",view:{azimuth:135,tilt:16,extent:30,low:0.3,front:[212,457],phone:{tilt:22,extent:75,low:0.35}},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-nk0axrzs.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-0dtb1n92.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-s9ak1qw4.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-r9j82zt7.js")},{id:"pku-dorms28",view:{azimuth:90,tilt:16,extent:50,low:0.3,phone:{azimuth:65,tilt:24,extent:66,low:0.28,look:[19.7,542.4]}},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-vzjbyfz1.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-jngpzv85.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-d4zfeffr.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-6e3wnyvz.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-ka6zkz9k.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-j4hd9fnd.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-j4hd9fnd.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-j4hd9fnd.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-canteen",view:{azimuth:90,tilt:18,extent:30,low:0.3,front:[29.2,310.5],phone:{tilt:24,extent:80,low:0.35}},campus:"pku",replaces:[],at:[11.6,307.2],radius:24,clip:{model:"way/446944417",boxes:[[26.7,0,304.8,31,9,317]]},load:()=>import("./yannan-canteen-zc83gnes.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-jhae9qkb.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-jhae9qkb.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-jhae9qkb.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-jhae9qkb.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-jhae9qkb.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-jhae9qkb.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-jhae9qkb.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-jhae9qkb.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-jhae9qkb.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-jhae9qkb.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-276d9sgg.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-276d9sgg.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-276d9sgg.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-276d9sgg.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-276d9sgg.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-276d9sgg.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-r3m13jrk.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-r3m13jrk.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-r3m13jrk.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-r3m13jrk.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-guanghua",view:{azimuth:50,tilt:28,extent:45,low:0.3,front:[281.5,-306.3],look:[288,-311],phone:{extent:100,low:0.1,look:[276,-314]}},campus:"pku",replaces:["way/240825567"],at:[300,-300],radius:60,load:()=>import("./guanghua-dy4xgs95.js")},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-dxnjn2w0.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0,look:[1218.5,-866.3],extent:24,low:0,phone:{look:[1218.5,-866.3]}},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-gg7yavhs.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-wsn2zwqg.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997],phone:{extent:140,low:0.32}},campus:"thu",replaces:["way/83805067","way/1337329588"],load:()=>import("./xuetang-h45xkb1x.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-8qhpag3q.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-w7gx8gm8.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-v3vezmyg.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90,phone:{extent:60,low:0.2}},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-55zrk6ty.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-x4ap4gg8.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-7jtsjhhf.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-7rd0gnnm.js")},{id:"thu-old-library",view:{azimuth:-35,tilt:14,extent:60,low:0.3,front:[1280,-1274],phone:{tilt:20,extent:80,low:0.25}},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-gcxr3gtv.js")},{id:"thu-new-xuetang",view:{azimuth:-90,tilt:14,extent:64,low:0.35,front:[1613.5,-926],wall:17,roof:0.3,near:45,phone:{azimuth:-65,tilt:26,extent:160,low:0.12,roof:0}},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-2y39kzqf.js")},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-8wfnm9zn.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-x9a7882e.js")},{id:"thu-zijing",view:{azimuth:20,phone:{azimuth:15,tilt:28,extent:140,low:0.35,look:[1515.6,-1935.8]}},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-v4gajwwe.js")},{id:"thu-guanchou",view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:0.25,phone:{azimuth:45,extent:58,low:0.2}},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-8hy0yn1p.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-z21ew8e0.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-bmstndp1.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-6fkr20kx.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-hhanscdd.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-d99tarvh.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-9wdaq7ts.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-d14mep7r.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-pvz5893s.js")},{id:"thu-qingfenyuan",view:{azimuth:-90,tilt:25,extent:36,low:0.08,front:[1518.6,-1410],wall:15.4,roof:0.25,phone:{extent:85,low:0.25,roof:0}},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-phkjd1jg.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-bm2r9r53.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-bm2r9r53.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-bm2r9r53.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:-40,tilt:22,extent:75,low:0.3,front:[1650.8,-1015.4],phone:{tilt:26,extent:120,low:0.35}},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-ynpxak5h.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-kxa9vbw2.js")},{id:"thu-zijing-field",view:{azimuth:15,tilt:28,extent:150,look:[1640,-1880],phone:{tilt:26,extent:150,low:0.3,look:[1640,-1940]}},campus:"thu",replaces:[],place:"way/32954864",at:[1651.4,-1851.1],radius:60},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-bq3kqmma.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-6rghx7ny.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-8cddnxgr.js")},{id:"thu-lingling-pavilion",view:{azimuth:0},campus:"thu",replaces:["way/1070554929"],load:()=>import("./lingling-pavilion-hyg683nk.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-r5y5jepd.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-r5y5jepd.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-sq110sf7.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-kpmp61eg.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-8g4zb1sh.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-01qh8j3p.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-9pbs3n3k.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:0.36,phone:{extent:60,low:0.3}},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-1r97zkf8.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-xjtkvzhj.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-fsa654t0.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-5mqe8v23.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-5k64et90.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-a10fd40z.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-g2vfrcv6.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-0h70bewt.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-g56q4687.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-1s1xw8qf.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-e3fzphgx.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-5sysdw4e.js")}],B0=[8000,20000,40000],x5=[[453.4,134.8,7]];function H0($){let X=X3.find((K)=>K.view&&(K.replaces.includes($)||K.place===$||K.clip?.model===$));return X?{tilt:25,...X.view}:null}function v5($={}){let X={...G1,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new v1.Vector3(...y5($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},landmarkFade:$.fade||{value:new v1.Vector2(0,1)},flood:{value:new v1.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)},groundLevel:{value:$.ground??-1e4},planSide:{value:$.planSide??0}},K={};if($.flat)K.FLAT=1;if($.batch)K.BATCH=1;if($.vine)K.VINE=1;if($.lawn)K.LAWN=1;if($.roofTiles)K.ROOF_TILES=1;return new v1.ShaderMaterial({uniforms:X,vertexColors:!0,side:$.side??v1.FrontSide,defines:K,vertexShader:`
      varying vec3 world,vNormal,vColor,vLocal;varying vec2 vUv;varying float vGlow;
      #ifdef BATCH
      attribute float glowAmount,slot;uniform sampler2D hiddenTex;uniform float hiddenCount;
      varying float vHide;
      #endif
      void main(){
        #ifdef BATCH
        // 1: the entry is shown up close (culled); between 0 and 1 it is cross-fading (dither).
        vHide=texture2D(hiddenTex,vec2((slot+.5)/hiddenCount,.5)).r;
        if(vHide>.998){gl_Position=vec4(3.,3.,3.,1.);return;}
        vGlow=glowAmount;
        #else
        vGlow=0.;
        #endif
        vec4 w=modelMatrix*vec4(position,1.);world=w.xyz;vLocal=position;
        vNormal=normalize(mat3(modelMatrix)*normal);vColor=color;vUv=uv;
        gl_Position=projectionMatrix*viewMatrix*w;
      }`,fragmentShader:`
      ${l2}
      uniform sampler2D map;uniform float hasMap,snowCover,wetness,alphaCut,glow,fillAmount,groundLevel,planSide;uniform vec3 tintColor;uniform vec3 flood;
      varying vec3 world,vNormal,vColor,vLocal;varying vec2 vUv;varying float vGlow;
      uniform vec2 landmarkFade;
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
        bool fadeCut=vHide>.002 && fadeRank()<vHide;
        #else
        bool fadeCut=(landmarkFade.x>0. || landmarkFade.y<1.) && (fadeRank()<landmarkFade.x || fadeRank()>=landmarkFade.y);
        #endif
        vec3 ink=vColor*tintColor;float lit=0.;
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
            float k=1.-smoothstep(.30,.55,fu),kv=1.-smoothstep(.25,.5,fv);
            float x=fract(vUv.x),course=rows-.5,rowf=fract(course);
            bool barrel=x<.72;
            float s=clamp(x/.72*2.-1.,-1.,1.),t=(x-.72)/.28*2.-1.;
            float tilt=barrel?s*.85:-t*.35;
            float ao=barrel?1.-.30*s*s*s*s:.70+.10*(1.-t*t);
            float lap=barrel?smoothstep(.84,.97,rowf)*.24*kv:0.;
            float relief=mix(1.,(barrel?1.12:.76)*ao*(1.-lap),k);
            float kTile=1.-smoothstep(.45,.9,max(fu,fv*.6));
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
      }`})}var M0=new WeakMap;function f5($){if(M0.has($))return M0.get($);let X=$.image,K=Math.max(8,Math.min(256,X?.width||0,X?.height||0)),H=()=>[1,1,1,1];try{let G=document.createElement("canvas");G.width=G.height=K;let J=G.getContext("2d",{willReadFrequently:!0});J.drawImage(X,0,0,K,K);let E=J.getImageData(0,0,K,K).data,B=new Float64Array((K+1)*(K+1)*4);for(let V=0;V<K;V++)for(let Y=0;Y<K;Y++)for(let M=0;M<4;M++){let W=((V+1)*(K+1)+Y+1)*4+M;B[W]=E[(V*K+Y)*4+M]/255+B[W-4]+B[W-(K+1)*4]-B[W-(K+1)*4-4]}let D=(V,Y,M,W,U)=>{let O=(M-V)*(W-Y);for(let L=0;L<4;L++)U[L]+=B[(W*(K+1)+M)*4+L]-B[(Y*(K+1)+M)*4+L]-B[(W*(K+1)+V)*4+L]+B[(Y*(K+1)+V)*4+L];return O},N=(V,Y)=>{if(Y-V>=1)return[[0,K]];let M=V-Math.floor(V),W=M+(Y-V),U=Math.floor(M*K),O=Math.max(U+1,Math.ceil(W*K));return O<=K?[[U,O]]:[[U,K],[0,O-K]]};H=(V,Y,M,W)=>{let U=[0,0,0,0],O=0;if($.flipY){let L=1-W;W=1-Y,Y=L}for(let[L,k]of N(V,M))for(let[_,A]of N(Y,W))O+=D(L,_,k,A,U);return U.map((L)=>L/Math.max(1,O))}}catch{}return M0.set($,H),H}function e6($,X){let K=[],H=[],G=[],J=[];$.updateMatrixWorld(!0);let E=new v1.Vector3;return $.traverse((B)=>{if(!B.isMesh)return;let D=B.geometry.index?B.geometry.toNonIndexed():B.geometry,N=B.material.uniforms||{},V=D.attributes.position,Y=D.attributes.color,M=D.attributes.uv,W=N.hasMap?.value>0.5?N.map.value:null,U=W?f5(W):null,O=N.tintColor?.value||{x:1,y:1,z:1},L=N.glow?.value||0,k=N.flood?.value;for(let _=0;_+2<V.count;_+=3){let A=[1,1,1,1];if(U&&M){let S=[M.getX(_),M.getX(_+1),M.getX(_+2)],F=[M.getY(_),M.getY(_+1),M.getY(_+2)];A=U(Math.min(...S),Math.min(...F),Math.max(...S)+0.0001,Math.max(...F)+0.0001)}for(let S=_;S<_+3;S++){E.fromBufferAttribute(V,S).applyMatrix4(B.matrixWorld),K.push(E.x,E.y,E.z);let F=Y?Y.getX(S):1,j=Y?Y.getY(S):1,w=Y?Y.getZ(S):1;H.push(F*O.x*A[0],j*O.y*A[1],w*O.z*A[2]);let x=k?.x>0?k.x*Math.exp(-Math.max(0,E.y-k.y)/k.z)*(0.3*F*O.x*A[0]+0.59*j*O.y*A[1]+0.11*w*O.z*A[2])*1.1:0;G.push(L*(1-A[3])+x),J.push(X)}}}),{pos:K,col:H,glow:G,slots:J}}function y5($){let X=typeof $==="string"?parseInt($.slice(1),16):$;return[(X>>16&255)/255,(X>>8&255)/255,(X&255)/255]}function $7($,X){let K=[],H=0;for(let Y of $){let M=Y.geometry;if(M.index)M=M.toNonIndexed();if(Y.matrix)M=M.clone().applyMatrix4(Y.matrix);if(!M.attributes.normal)M.computeVertexNormals();let W=M.attributes.position.array,U=M.attributes.normal.array,O=M.attributes.uv?.array,L=W.length/3;if(Y.uv){let[k,_,A,S]=Y.uv,F=new Float32Array(L*2);for(let j=0;j<L;j++){let w=O?Math.min(1,Math.max(0,O[2*j])):0.5,x=O?Math.min(1,Math.max(0,O[2*j+1])):0.5;F[2*j]=k+w*A,F[2*j+1]=_+(1-x)*S}O=F}K.push({part:Y,p:W,n:U,uv:O,count:L}),H+=L}let G=new Float32Array(H*3),J=new Float32Array(H*3),E=new Float32Array(H*3),B=new Float32Array(H*2),D=0;for(let{part:Y,p:M,n:W,uv:U,count:O}of K){if(G.set(M,D*3),J.set(W.length===M.length?W:W.subarray(0,M.length),D*3),Y.colors)E.set(Y.colors.length>O*3?Y.colors.slice(0,O*3):Y.colors,D*3);else{let[L,k,_]=y5(Y.color??16777215);for(let A=D*3,S=(D+O)*3;A<S;A+=3)E[A]=L,E[A+1]=k,E[A+2]=_}if(U)B.set(U.length>O*2?U.subarray(0,O*2):U,D*2);D+=O}let N=new v1.BufferGeometry;N.setAttribute("position",new v1.BufferAttribute(G,3)),N.setAttribute("normal",new v1.BufferAttribute(J,3)),N.setAttribute("color",new v1.BufferAttribute(E,3)),N.setAttribute("uv",new v1.BufferAttribute(B,2)),N.computeBoundingSphere(),N.computeBoundingBox();let V=new v1.Mesh(N,X);return V.layers.enable(2),V}function J7($){let X=0;return $.traverse((K)=>{if(K.isMesh){let H=K.geometry;X+=(H.index?H.index.count:H.attributes.position.count)/3}}),X}function Z3($){$.traverse((X)=>{if(X.geometry)X.geometry.dispose();let K=Array.isArray(X.material)?X.material:X.material?[X.material]:[];for(let H of K){for(let G of Object.keys(H.uniforms||{}))if(G==="map"&&H.uniforms.map.value)H.uniforms.map.value.dispose();H.dispose()}})}function u5($,X,K,H,G=()=>{}){let J=0,E=()=>{clearTimeout(J),J=setTimeout(G,700)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},motion(){},pick(){},top(){return null},dispose(){}};let B=new v1.Group;B.name="landmarks",$.add(B);let D=new v1.Frustum,N=new v1.Matrix4,V=[];for(let Q of X3){if(!Q.load)continue;let P=X.find((Z1)=>Z1.campus===Q.campus);if(!P)continue;let f=Q.replaces.map((Z1)=>P.models.find((Q1)=>Q1.id===Z1)).filter(Boolean);if(Q.replaces.length&&!f.length)continue;let n=Q.clip&&P.models.find((Z1)=>Z1.id===Q.clip.model);if(Q.clip&&!n)continue;if(n&&!f.length)f.push(n);let r=new v1.Box3;if(f.length&&!Q.at)for(let Z1 of f)r.expandByPoint(new v1.Vector3(...Z1.bounds.slice(0,3))),r.expandByPoint(new v1.Vector3(...Z1.bounds.slice(3)));else{let[Z1,Q1]=Q.at,K1=K(Z1,Q1),E1=Q.radius;r.set(new v1.Vector3(Z1-E1,K1-1,Q1-E1),new v1.Vector3(Z1+E1,K1+E1*1.5,Q1+E1))}let $1=f[0],u=$1?{origin:$1.origin,bounds:$1.bounds,ground:$1.bounds[1],center:{x:($1.bounds[0]+$1.bounds[3])/2,z:($1.bounds[2]+$1.bounds[5])/2},size:{x:$1.bounds[3]-$1.bounds[0],y:$1.bounds[4]-$1.bounds[1],z:$1.bounds[5]-$1.bounds[2]}}:{origin:[Q.at[0],K(...Q.at),Q.at[1]],bounds:r.min.toArray().concat(r.max.toArray()),ground:K(...Q.at),center:{x:Q.at[0],z:Q.at[1]},size:{x:Q.radius*2,y:Q.radius*1.5,z:Q.radius*2}};V.push({spec:Q,region:P,anchor:u,box:r,size:r.getSize(new v1.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:V.length,baked:null})}let Y=Math.max(1,V.length),M=new Uint8Array(Y).fill(255),W=new v1.DataTexture(M,Y,1,v1.RedFormat,v1.UnsignedByteType);W.needsUpdate=!0;let U=v5({batch:!0,flat:!0,side:v1.DoubleSide,snow:0.8,wet:0.4,hidden:W,hiddenCount:Y}),O=new Map,L=!1;function k(Q,P){return _(Q,P?1:0)}function _(Q,P){let f=Math.round(P*255);if(M[Q.slot]===f)return!1;return M[Q.slot]=f,W.needsUpdate=!0,!0}function A(){for(let Q of V)if(Q.target==="far"&&Q.shown!=="far"&&Q.shown!==null&&w(Q))t(Q,"far")}let S=260,F=new Set,j=0,w=(Q)=>{let P=O.get(Q.spec.campus);return Boolean(Q.baked&&P?.mesh&&!P.dirty&&P.mesh.parent)};function x(Q){let P=F.delete(Q);Q.fade=null;for(let[f,n]of Q.built){let r=f===Q.shown,$1=n.userData.fade?.value;if(n.visible!==r||$1&&($1.x!==0||$1.y!==1))P=!0;n.visible=r,$1?.set(0,1)}return k(Q,Q.shown!=="far")||P}function l(Q){j=0;for(let P of F){let f=P.fade,n=Math.min(1,(Q-f.start)/S);if(n>=1){x(P);continue}let r=f.to==="far"?1-n:n;for(let[$1,u]of P.built){let Z1=$1===f.to?!0:$1===f.from?!1:null;if(u.visible=Z1!==null,Z1!==null)u.userData.fade?.value.set(...Z1===(f.to!=="far")?[0,r]:[r,1])}if(f.to==="far"||f.from==="far")_(P,r);else k(P,!0)}if(H(),F.size)j=requestAnimationFrame(l)}function t(Q,P){let f=Q.fade?Q.fade.to:Q.shown,n=Q.fade?x(Q):!1,r=P==="far"?w(Q):Q.built.has(P),$1=f!==null&&(f==="far"?w(Q):Q.built.has(f));if(P==="far"&&!r&&$1){if(n)H();return}if(Q.shown=P,f===P||!r||!$1){if(x(Q)||n)H();return}if(Q.fade={from:f,to:P,start:performance.now()},F.add(Q),!j)j=requestAnimationFrame(l)}function a(){L=!1;for(let[Q,P]of O){if(!P.dirty)continue;P.dirty=!1;let f=V.filter((_1)=>_1.spec.campus===Q&&_1.baked),n=f.reduce((_1,F1)=>_1+F1.baked.slots.length,0),r=new Float32Array(n*3),$1=new Float32Array(n*3),u=new Float32Array(n),Z1=new Float32Array(n),Q1=0;for(let _1 of f)r.set(_1.baked.pos,Q1*3),$1.set(_1.baked.col,Q1*3),u.set(_1.baked.glow,Q1),Z1.set(_1.baked.slots,Q1),Q1+=_1.baked.slots.length;let K1=new v1.BufferGeometry;K1.setAttribute("position",new v1.BufferAttribute(r,3)),K1.setAttribute("color",new v1.BufferAttribute($1,3)),K1.setAttribute("glowAmount",new v1.BufferAttribute(u,1)),K1.setAttribute("slot",new v1.BufferAttribute(Z1,1)),K1.setAttribute("normal",new v1.BufferAttribute(new Float32Array(n*3),3)),K1.setAttribute("uv",new v1.BufferAttribute(new Float32Array(n*2),2));let E1=new v1.Box3;for(let _1 of f)E1.union(_1.baked.box);if(K1.boundingBox=E1,K1.boundingSphere=E1.isEmpty()?new v1.Sphere:E1.getBoundingSphere(new v1.Sphere),P.mesh)P.mesh.geometry.dispose(),P.mesh.geometry=K1;else{P.mesh=new v1.Mesh(K1,U),P.mesh.renderOrder=P8,P.mesh.layers.enable(2),P.mesh.userData.batch=Q,P.mesh.frustumCulled=!0;let _1=P.mesh;x8(_1,()=>{B.add(_1),A(),E(),H()})}}A(),E(),H()}function c(Q,P){Q.baked=e6(P,Q.slot),Q.baked.box=k5(Q.baked.pos),Q.baked.textureSize=A2().textureSize,Z3(P);let f=O.get(Q.spec.campus)||{mesh:null,dirty:!1};if(O.set(Q.spec.campus,f),f.dirty=!0,!L)L=!0,setTimeout(a,120)}function i(Q,P,f=!1){let r=A2().textureSize,$1=[];return $1.fade={value:new v1.Vector2(0,1)},{THREE:v1,detail:P,budget:B0[P],anchor:Q.anchor,ground:K,textureSize:r,paints:$1,material:(u)=>v5({fade:$1.fade,ground:Q.anchor.ground,planSide:Math.min(Q.anchor.size.x,Q.anchor.size.z),...Q.spec.floodlit?{flood:{strength:Q.spec.floodlit,base:Q.anchor.ground,reach:Q.spec.floodReach}}:{},...u}),merge:$7,dispose:Z3,canvas(u,Z1,Q1){let K1=Math.min(1,r/Math.max(u,Z1)),E1=document.createElement("canvas");E1.width=Math.max(1,Math.round(u*K1)),E1.height=Math.max(1,Math.round(Z1*K1));let _1=E1.getContext("2d",f?{willReadFrequently:!0}:void 0);_1.scale(K1,K1);for(let q of[Q1].flat())$1.push({c:_1,draw:q,args:[u,Z1]});let F1=new v1.CanvasTexture(E1);return $1.textures=[...$1.textures||[],F1],F1.flipY=!1,F1.anisotropy=4,F1.wrapS=F1.wrapT=v1.RepeatWrapping,F1}}}let v=null;function T(Q,P,f=!1){let n=f?"far":P,r=A2().textureSize,$1=Q.prebuilt.get(n);if($1){if(Q.prebuilt.delete(n),$1.textureSize===r)return $1.object;Z3($1.object)}if(v)return null;try{let u=i(Q,P,f),Z1=Q.module.build(u);Z1.userData.fade=u.paints.fade;let Q1=J7(Z1);if(Q1>B0[P])console.warn("Landmark",Q.spec.id,"detail",P,"uses",Q1,"triangles (budget",B0[P]+")");let K1=[...u.paints];if(f)for(let E1 of u.paints.textures||[])K1.push(()=>f5(E1));if(!K1.length)return Z1;return v={entry:Q,key:n,object:Z1,steps:K1,textures:u.paints.textures||[],textureSize:r,bake:f},null}catch(u){return console.error("Landmark",Q.spec.id,u),Q.failed=Date.now()+60000,null}}function J1(){let Q=v,P=performance.now(),f=P+8;try{do{if(Q.ops){if(Q.at=b5(Q.ops.c,Q.ops.list,Q.at,f),Q.at<Q.ops.list.length)break;Q.ops=null;continue}if(performance.now()>P+3)break;let n=Q.steps.shift();if(typeof n==="function"){n();continue}let r=g5(n.c,n.draw,n.args);if(r)Q.ops={c:n.c,list:r},Q.at=0;else n.draw(n.c,...n.args)}while((Q.steps.length||Q.ops)&&performance.now()<f)}catch(n){return console.error("Landmark",Q.entry.spec.id,n),Q.entry.failed=Date.now()+60000,v=null,Z3(Q.object),!0}if(Q.steps.length||Q.ops)return!1;for(let n of Q.textures)n.needsUpdate=!0;return v=null,Q.entry.prebuilt.set(Q.key,{object:Q.object,textureSize:Q.textureSize}),!0}let s=(Q,P,f)=>{let n=A2().textureSize;if(f)return Q.baked?.textureSize===n;return(Q.pending.get(P)||Q.built.get(P))?.userData.textureSize===n};function X1(Q,P,f){let n=f?"far":P;if(Q.target=n,Q.shown===n&&s(Q,P,f))return;if(f){if(!s(Q,0,!0)){let r=T(Q,0,!0);if(!r)return;c(Q,r)}t(Q,"far")}else if(!s(Q,P,!1)){let r=A2().textureSize,$1=T(Q,P);if(!$1)return;if($1.userData.textureSize=r,$1.name=Q.spec.id,$1.traverse((u)=>{if(u.isMesh){if(!u.userData.noShadow)u.layers.enable(2);if(u.userData.landmark=Q,!u.material.transparent)u.renderOrder=P8}}),Q.pending.set(P,$1),x8($1,()=>{if(Q.pending.get(P)!==$1){Z3($1);return}Q.pending.delete(P);let u=Q.built.get(P);if(u){if(Q.fade)x(Q);B.remove(u),Z3(u)}if(Q.built.set(P,$1),$1.visible=!1,B.add($1),Q.target===P){if(u&&Q.shown===P)Q.shown=null;t(Q,P),V1(Q)}E(),H()}),Q.shown===null&&!Q.baked)return;if(Q.shown===null)t(Q,"far")}else t(Q,P);V1(Q)}function V1(Q){if(Q.hidden||Q.shown===null)return;Q.hidden=!0;for(let P of Q.spec.replaces)Q.region.architecture.replace(P,!0);if(Q.spec.clip){let P=Q.anchor.ground;Q.clipBoxes??=Q.spec.clip.boxes.map(([f,n,r,$1,u,Z1])=>[f,n+P,r,$1,u+P,Z1]),Q.region.architecture.clip(Q.spec.clip.model,Q.clipBoxes,!0)}E()}let A1=new Map,N1=0,g1=!1,P1=globalThis.requestIdleCallback?(Q)=>requestIdleCallback(Q,{timeout:250}):(Q)=>setTimeout(Q,30);function I1(){if(N1=0,v){if(J1()){if(s1)R(...s1)}if(v||A1.size)N1=P1(I1);return}let Q=null;for(let[P,f]of A1)if(!Q||f.priority>Q[1].priority)Q=[P,f];if(!Q)return;if(g1&&!Q[0].prebuilt.has(Q[1].far?"far":Q[1].detail)&&!s(Q[0],Q[1].detail,Q[1].far)){N1=setTimeout(I1,200);return}if(A1.delete(Q[0]),X1(Q[0],Q[1].detail,Q[1].far),A1.size||v)N1=P1(I1)}function i1(Q,P,f,n){if(s(Q,P,f)){A1.delete(Q),X1(Q,P,f);return}if(A1.set(Q,{detail:P,far:f,priority:n}),!N1)N1=P1(I1)}function Z2(Q){if(Q.shown===null)return;Q.target=null;let P=F.delete(Q);Q.fade=null;for(let f of Q.built.values())P||=f.visible,f.visible=!1,f.userData.fade?.value.set(0,1);if(Q.baked)P=k(Q,!1)||P;if(Q.shown=null,P)H()}let s1=null;function R(Q,P,f){s1=[Q,P,f],N.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),D.setFromProjectionMatrix(N);let n=A2();for(let r of V){if(!D.intersectsBox(r.box)){A1.delete(r),Z2(r);continue}let $1=r.size*P.clientHeight/f,u=r.target??r.shown,Z1=u!==null&&u!=="far",Q1=$1<=(Z1?110:140),K1=Math.min(n.landmarkDetail,$1>(u===2?440:520)?2:$1>(Z1?110:140)?1:0);if(r.module){i1(r,K1,Q1,$1);continue}if(r.loading||Date.now()<r.failed)continue;r.loading=!0,r.spec.load().then((E1)=>{if(r.module=E1.default,r.loading=!1,s1)R(...s1)}).catch((E1)=>{r.loading=!1,r.failed=Date.now()+30000,console.warn("Landmark module",r.spec.id,E1)})}}o2(()=>{let Q=A2();for(let P of V){for(let[f,n]of P.built)if(f>Q.landmarkDetail){if(B.remove(n),Z3(n),P.built.delete(f),P.shown===f)P.shown=null}for(let f of P.pending.keys())if(f>Q.landmarkDetail)P.pending.delete(f)}if(s1)R(...s1)});let z=new WeakMap;return{update:R,motion(Q){g1=Q},state(){let Q=s1;if(!Q)return[];return V.filter((P)=>D.intersectsBox(P.box)).map((P)=>({id:P.spec.id,shown:P.shown,pixels:Math.round(P.size*Q[1].clientHeight/Q[2]),queued:A1.has(P),built:[...P.built.keys()],painting:v?.entry===P}))},top(Q){let P=V.find((n)=>n.spec.place===Q||n.spec.replaces.includes(Q)||n.spec.clip?.model===Q),f=P&&[...P.built.values()].find((n)=>n.visible);if(!f)return null;if(!z.has(f))z.set(f,new v1.Box3().setFromObject(f).max.y);return z.get(f)},pick(Q){let P=Q.intersectObjects(B.children.filter((f)=>f.visible),!0);for(let f of P){let n=f.object.userData.landmark;if(f.object.userData.batch){if(n=V[f.object.geometry.attributes.slot.getX(f.face.a)],!n||M[n.slot])continue}if(!n)continue;let r=n.spec.place||n.spec.replaces[0]||n.spec.clip?.model;if(r)return{id:r,distance:f.distance}}},group:B}}var N0=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],G3=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],h5=800,p5=globalThis.requestIdleCallback?($)=>requestIdleCallback($,{timeout:200}):($)=>setTimeout($,16),d8={...G1,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1}},m5=`
attribute float kind,drop,ao;attribute vec3 treeInfo;
#ifdef INSTANCED
#define TREE_MATRIX (modelMatrix*instanceMatrix)
#else
#define TREE_MATRIX modelMatrix
#endif
uniform float treeDay,treeDepth;uniform vec4 treeBark[7];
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
  float species=mod(treeInfo.x,16.),detail=treeInfo.z;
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
}`,c5=`
${l2}
uniform sampler2D treeAtlas;uniform float treeDepth,treeClumps;
varying vec3 vWorld,vNormal;varying vec2 vUv;varying float vKind,vAo,vSeed,vSpecies,vSpring,vAutumn,vLeaf,vBase,vBud;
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
void main(){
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
  if(vKind>.5&&vKind!=2.&&t.a<cut)discard;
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
  if(treeDepth>.5){gl_FragColor=packDepthToRGBA(gl_FragCoord.z);return;}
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
    float lit=lightAt(vWorld),back=max(0.,-dot(n,envSun))*lit;
    // Sun behind the crowns (looking toward the sun across the map; envEye = camera → focus,
    // compared on the ground plane since the camera looks down): the thin outer leaves glow along
    // each silhouette as in back-lit photos; nothing when the sun is behind the viewer.
    float facing=max(0.,dot(normalize(envEye.xz+1e-4),normalize(envSun.xz+1e-4)))*smoothstep(0.,.15,envSun.y);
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
  gl_FragColor=vec4(color,frameAlpha(vWorld.y));
}`;async function Z7($){let X=await S2("art/3d/"+$,{read:"blob"});return new Response(X.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function X7($,X,K){let H=X.templates[K],J=H.vertexCount,E=H.vertexOffset*16,B=new DataView($),D=new Float32Array(J*3),N=new Int8Array(J*3),V=new Uint16Array(J*2),Y=new Uint8Array(J),M=new Uint8Array(J),W=new Uint8Array(J);for(let O=0;O<J;O++){let L=E+O*16;for(let k=0;k<3;k++)D[3*O+k]=B.getInt16(L+2*k,!0)/64,N[3*O+k]=B.getInt8(L+6+k);Y[O]=B.getUint8(L+9),V[2*O]=B.getUint16(L+10,!0),V[2*O+1]=B.getUint16(L+12,!0),M[O]=B.getUint8(L+14),W[O]=B.getUint8(L+15)}let U=new c1.BufferGeometry;return U.setAttribute("position",new c1.BufferAttribute(D,3)),U.setAttribute("normal",new c1.BufferAttribute(N,3,!0)),U.setAttribute("uv",new c1.BufferAttribute(V,2,!0)),U.setAttribute("kind",new c1.BufferAttribute(Y,1)),U.setAttribute("drop",new c1.BufferAttribute(M,1)),U.setAttribute("ao",new c1.BufferAttribute(W,1)),U.setIndex(new c1.BufferAttribute(new Uint16Array($,X.vertexBytes+H.indexOffset*2,H.indexCount),1)),U}function Q7($){let X=$.attributes.kind.array,K=$.attributes.position.array,H=$.index.array,G=[],J=[];for(let W=0;W<X.length;W++)if(X[W]===2)J.push(W);for(let W=0;W<H.length;W+=3)if(X[H[W]]===4)G.push(H[W],H[W+1],H[W+2]);if(J.length<8)return null;let E=0,B=0,D=J[0],N=J[0];for(let W of J){if(E+=K[W*3],B+=K[W*3+2],K[W*3+1]>K[D*3+1])D=W;if(K[W*3+1]<K[N*3+1])N=W}E/=J.length,B/=J.length;let V=[,,,,,,].fill(-1),Y=[,,,,,,].fill(-1);for(let W of J){if(W===D||W===N)continue;let U=K[W*3]-E,O=K[W*3+2]-B,L=U*U+O*O,k=Math.floor((Math.atan2(O,U)/Math.PI+1)*3)%6;if(L>Y[k])Y[k]=L,V[k]=W}let M=V.filter((W)=>W>=0);if(M.length<3)return null;for(let W=0;W<M.length;W++){let U=M[W],O=M[(W+1)%M.length];G.push(D,U,O,N,O,U)}return G}function K7($,X,K){let J=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],E=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],B=[150,170,230,230,170,150],D=[0.5,0.75,0.5,0.6666666666666666],N=[],V=[],Y=[],M=[],W=[],U=[],O=[],L=[];for(let A of $){let S=0,F=Math.abs(Math.sin(A[0][0]*12.9898+A[0][1]*78.233)*43758.5453)%1;for(let j=0;j<A.length;j++){let[w,x]=A[j],[l,t]=A[Math.max(0,j-1)],[a,c]=A[Math.min(A.length-1,j+1)],i=a-l,v=c-t,T=Math.hypot(i,v)||1;if(i/=T,v/=T,j)S+=Math.hypot(w-l,x-t);let J1=v,s=-i,X1=X(w,x),V1=D[0]+(D[1]-D[0])*Math.abs(S/4%2-1),A1=N.length/3;if(J.forEach(([N1,g1],P1)=>{N.push(w+J1*N1,X1+g1,x+s*N1),V.push(Math.round(J1*E[P1][0]*127),Math.round(E[P1][1]*127),Math.round(s*E[P1][0]*127)),Y.push(Math.round(V1*65535),Math.round((D[2]+(D[3]-D[2])*P1/5)*65535)),M.push(2),W.push(0),U.push(B[P1]),O.push(6,F,1)}),j)for(let N1=0;N1<5;N1++){let g1=A1-6+N1,P1=A1+N1;L.push(g1,P1,g1+1,g1+1,P1,P1+1)}}}let k=new c1.BufferGeometry;k.setAttribute("position",new c1.BufferAttribute(new Float32Array(N),3)),k.setAttribute("normal",new c1.BufferAttribute(new Int8Array(V),3,!0)),k.setAttribute("uv",new c1.BufferAttribute(new Uint16Array(Y),2,!0)),k.setAttribute("kind",new c1.BufferAttribute(new Uint8Array(M),1)),k.setAttribute("drop",new c1.BufferAttribute(new Uint8Array(W),1)),k.setAttribute("ao",new c1.BufferAttribute(new Uint8Array(U),1)),k.setAttribute("treeInfo",new c1.BufferAttribute(new Float32Array(O),3)),k.setIndex(new c1.BufferAttribute(new Uint32Array(L),1)),k.computeBoundingSphere();let _=new c1.Mesh(k,K);return _.renderOrder=P8,_.layers.enable(3),_}function V0($,X,K,H,G,J,E=new Set,B=[]){let D=new c1.Group;$.add(D);let N=new Set(w5.map(([R,z])=>R+","+z)),V=(R)=>x5.some(([z,Q,P])=>(R[1]-z)**2+(R[2]-Q)**2<P*P),Y=[],M=[];X.forEach((R,z)=>{if(!N.has(R[1]+","+R[2])&&!V(R)&&!E.has(R))Y.push(R),M.push(Number(G[z])||0)});let W=new Uint8Array(Y.length),U=new Uint8Array(Y.length),O=new c1.ShaderMaterial({uniforms:d8,vertexShader:m5,fragmentShader:c5,side:c1.DoubleSide,defines:{INSTANCED:1}}),L=new c1.ShaderMaterial({uniforms:d8,vertexShader:m5,fragmentShader:c5,side:c1.DoubleSide}),k=new c1.Object3D,_=new Map,A=new Map,S=!1,F,j=G3[A2().treeDetail]||G3[2],w=[],x=!1,l=null,t=0,a=null,c=!1,i=()=>!A2().treeDetail;d8.treeClumps.value=i()?0:1;let v=new Set,T=0,J1=0,s=(R)=>Math.abs(Math.round(R[1]*7+R[2]*13))%2,X1=(R)=>Math.abs(Math.sin(R[1]*12.9898+R[2]*78.233)*43758.5453)%1,V1=(R)=>{let[,z,Q,P]=R;return k.position.set(z,H(z,Q),Q),k.rotation.set(0,Math.abs(z*19+Q*37)%6.28,0),k.scale.setScalar(P),k.updateMatrix(),k.matrix};function A1(R){let z=M[R];return z===1?5:z===2?7:z===3?4:z===4?2:z===5?9:0}let N1=k8.then(()=>Promise.all([Z7("trees-species.bin.gz"),S2("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((R)=>R.ok?R.json():null).catch(()=>null),E8(()=>n2("art/3d/tree-atlas.webp")),n8()])).then(([R,z,Q,P])=>{P.flipY=!1,P.anisotropy=4,P.generateMipmaps=!0,P.minFilter=c1.LinearMipmapLinearFilter,d8.treeAtlas.value=P,d8.treeBark.value=z.barkCells.map((Q1)=>new c1.Vector4(...Q1));let f=new Map;X.forEach((Q1,K1)=>f.set(Q1,K1)),Y.forEach((Q1,K1)=>{let E1=Q?.species?.[f.get(Q1)];W[K1]=E1===void 0?A1(K1):parseInt(E1,36),U[K1]=Q?.paint?.[f.get(Q1)]==="1"?16:0;let _1=Q?.scale?.[f.get(Q1)];if(_1)Y[K1]=[Q1[0],Q1[1],Q1[2],_1]});let n=new Map,r=(Q1)=>{if(!n.has(Q1))n.set(Q1,X7(R,z,Q1));return n.get(Q1)},$1=(Q1,K1)=>{let E1=0,_1=0,F1=0,q=Q1.map((n1)=>{let d1=r(N0[W[n1]]+(K1?"-farlow-":"-far-")+s(Y[n1]));return E1+=d1.attributes.position.count,_1+=d1.index.count,d1.userData.coarse??=Q7(d1)||Array.from(d1.index.array),F1+=d1.userData.coarse.length,d1}),g=new Float32Array(E1*3),b=new Int8Array(E1*3),h=new Uint16Array(E1*2),d=new Uint8Array(E1),W1=new Uint8Array(E1),L1=new Uint8Array(E1),S1=new Float32Array(E1*3),h1=new Uint32Array(_1),O1=new Uint32Array(F1),U1=new Map,R1=0,y1=0,j1=0;Q1.forEach((n1,d1)=>{let B2=q[d1],w1=B2.attributes.position.count,r1=V1(Y[n1]).elements,F2=B2.attributes.position.array,C2=B2.attributes.normal.array,v2=W[n1],g8=X1(Y[n1]);for(let j2=0,z2=3*R1;j2<w1;j2++,z2+=3){let i2=F2[3*j2],a1=F2[3*j2+1],t2=F2[3*j2+2];g[z2]=r1[0]*i2+r1[4]*a1+r1[8]*t2+r1[12],g[z2+1]=r1[1]*i2+r1[5]*a1+r1[9]*t2+r1[13],g[z2+2]=r1[2]*i2+r1[6]*a1+r1[10]*t2+r1[14];let k2=C2[3*j2],u2=C2[3*j2+1],R2=C2[3*j2+2],X8=r1[0]*k2+r1[4]*u2+r1[8]*R2,e=r1[1]*k2+r1[5]*u2+r1[9]*R2,D1=r1[2]*k2+r1[6]*u2+r1[10]*R2,l1=127/(Math.hypot(X8,e,D1)||1);b[z2]=Math.round(X8*l1),b[z2+1]=Math.round(e*l1),b[z2+2]=Math.round(D1*l1),S1[z2]=v2,S1[z2+1]=g8,S1[z2+2]=1}h.set(B2.attributes.uv.array,R1*2),d.set(B2.attributes.kind.array,R1),W1.set(B2.attributes.drop.array,R1),L1.set(B2.attributes.ao.array,R1);for(let j2=0;j2<B2.index.count;j2++)h1[y1+j2]=B2.index.array[j2]+R1;for(let j2 of B2.userData.coarse)O1[j1++]=j2+R1;U1.set(n1,{start:R1,count:w1,template:B2}),R1+=w1,y1+=B2.index.count});let k1=new c1.BufferGeometry;k1.setAttribute("position",new c1.BufferAttribute(g,3)),k1.setAttribute("normal",new c1.BufferAttribute(b,3,!0)),k1.setAttribute("uv",new c1.BufferAttribute(h,2,!0)),k1.setAttribute("kind",new c1.BufferAttribute(d,1)),k1.setAttribute("drop",new c1.BufferAttribute(W1,1)),k1.setAttribute("ao",new c1.BufferAttribute(L1,1)),k1.setAttribute("treeInfo",new c1.BufferAttribute(S1,3)),k1.setIndex(new c1.BufferAttribute(h1,1));let N2=new c1.Mesh(k1,L);N2.renderOrder=P8,N2.layers.enable(3),N2.userData.full=k1.index,N2.userData.coarse=new c1.BufferAttribute(O1,1),k1.computeBoundingSphere();for(let n1 of U1.values())n1.mesh=N2;return{mesh:N2,refs:U1}},u=()=>{let Q1=new Map;return Y.forEach((K1,E1)=>{let _1=[Math.floor(K1[1]/h5),Math.floor(K1[2]/h5)].join("/");if(!Q1.has(_1))Q1.set(_1,[]);Q1.get(_1).push(E1)}),[...Q1.values()]},Z1=(Q1,K1)=>{for(let E1 of w)D.remove(E1),E1.geometry.dispose();w=[],_.clear(),x=K1,l=null;for(let{mesh:E1,refs:_1}of Q1){if(c)E1.geometry.setIndex(E1.userData.coarse);D.add(E1),w.push(E1);for(let[F1,q]of _1)_.set(F1,q)}for(let E1 of new Set([...v,...I1]))g1(E1,!1)};if(a=(Q1,K1=!1)=>{let E1=++t,_1=u();if(!K1){Z1(_1.map((g)=>$1(g,Q1)),Q1);return}let F1=[];l=Q1;let q=()=>{if(E1!==t){for(let g of F1)g.mesh.geometry.dispose();return}if(F1.push($1(_1[F1.length],Q1)),F1.length<_1.length){p5(q);return}Z1(F1,Q1),K()};p5(q)},a(i()),B.length)D.add(K7(B,H,L));for(let Q1 of N0)for(let K1 of[0,1]){let E1=Q1+"-near-"+K1,_1=r(E1).clone();_1.setAttribute("treeInfo",new c1.InstancedBufferAttribute(new Float32Array(Math.max(3*G3[2].count,j.count)*3),3));let F1=new c1.InstancedMesh(_1,O,Math.max(3*G3[2].count,j.count));F1.renderOrder=P8,F1.layers.enable(3),F1.count=0,F1.frustumCulled=!1,D.add(F1),A.set(E1,F1)}if(S=!0,K(),J?.(),P1)Z2(P1);if(F)s1(...F)}).catch((R)=>console.warn("Trees",R));function g1(R,z){let{mesh:Q,start:P,count:f}=_.get(R),n=Q.geometry.attributes.kind,r=_.get(R).kinds??=n.array.slice(P,P+f);if(z)n.array.set(r,P);else n.array.fill(9,P,P+f);n.addUpdateRange(P,f),n.needsUpdate=!0}let P1=null,I1=new Set,i1=(R)=>{let z=R[1]-P1.x,Q=R[2]-P1.z,P=z*P1.dx+Q*P1.dz;return P>-(P1.back??P1.r)&&P<P1.length&&Math.abs(z*P1.dz-Q*P1.dx)<P1.r+3.4*R[3]};function Z2(R){if(P1=R,!S)return;for(let z of I1)if(!v.has(z))g1(z,!0);if(I1=new Set,P1)Y.forEach((z,Q)=>{if(i1(z)){if(I1.add(Q),!v.has(Q))g1(Q,!1)}});if(T=0,F)s1(...F);K()}function s1(R,z,Q=F?.[2]){if(F=[R.clone(),z,Q],!S)return;let P=j.flat?j.radius:Math.min(j.radius,z*1.1+26),f=Q?Math.sin(Q.azimuth):0,n=Q?Math.cos(Q.azimuth):0,r=Q?Math.sin(Q.pitch):1,$1=Q?Math.cos(Q.pitch):0,u=Q&&!j.flat?(g)=>{let b=g[1]-R.x,h=g[2]-R.z;return Math.hypot(b*n-h*f,(b*f+h*n)*r-5.5*g[3]*$1)}:(g)=>Math.hypot(g[1]-R.x,g[2]-R.z),Z1=z<=j.span*(v.size?1.15:1),Q1=12+0.2*z,K1=z*(Q?.aspect||1)/2,E1=z/2,_1=Q&&!j.flat?(g)=>{let b=g[1]-R.x,h=g[2]-R.z;return Math.max(0,Math.abs(b*n-h*f)-K1,Math.abs((b*f+h*n)*r-5.5*g[3]*$1)-E1)}:()=>0,F1=Z1?Y.map((g,b)=>[u(g),b,_1(g)]).filter(([g,b,h])=>!I1.has(b)&&g<(j.flat?P:P*1.3)&&h<(v.has(b)?2*Q1:Q1)).sort((g,b)=>v.has(b[1])-v.has(g[1])||g[0]-b[0]).slice(0,3*j.count).sort((g,b)=>g[0]-b[0]):[],q=new Set(F1.map(([,g])=>g));if(Math.abs(z-T)<T*0.12&&q.size===v.size&&[...q].every((g)=>v.has(g)))return;for(let g of v)if(!q.has(g))g1(g,!I1.has(g));for(let g of A.values())g.count=0,g.visible=!1;for(let[g,b]of F1){let h=Y[b],d=A.get(N0[W[b]]+"-near-"+s(h)),W1=d.geometry.attributes.treeInfo;if(d.count>=d.instanceMatrix.count)continue;if(!v.has(b))g1(b,!1);d.visible=!0,W1.setXYZ(d.count,W[b]+U[b],X1(h),j.detail),W1.needsUpdate=!0,d.setMatrixAt(d.count++,V1(h)),d.instanceMatrix.needsUpdate=!0}v=q,T=z,J1++,K()}return o2((R,z)=>{j=G3[z.treeDetail]||G3[2],T=0,d8.treeClumps.value=z.treeDetail>0?1:0;let Q=!z.treeDetail;if(a){if(Q===x)t++,l=null;else if(Q!==l)a(Q,!0)}if(F)s1(...F)}),{group:D,update:s1,get version(){return J1},loaded:N1.then(()=>{},()=>{}),coarse(R){if(R===c)return;c=R;for(let z of w)z.geometry.setIndex(R?z.userData.coarse:z.userData.full)},cut(R){if(R!==P1&&(R||P1))Z2(R)},season(R,z){if(z!==void 0)d8.treeDay.value=z},renderShadow(R,z,Q){if(!S)return;let P=Q.layers.mask,f=z.background,n=R.autoClear;d8.treeDepth.value=1,Q.layers.set(3),z.background=null,R.autoClear=!1,R.render(z,Q),d8.treeDepth.value=0,Q.layers.mask=P,z.background=f,R.autoClear=n}}}var d5=()=>y2.tier!=="low",Y7="2",v3=new Map;function B7($,X){if(!v3.has($))v3.set($,S2($+"facade-layout.json"+l5(X),{tries:3}).catch((K)=>{throw v3.delete($),K}));return v3.get($)}var l5=($)=>($?$+"&":"?")+"atlas="+Y7;async function W0($,X,K,H){let[G,...J]=await Promise.all([B7($,X),...["colour","mask"].map((E)=>E8(()=>n2($+"facade-"+E+K+".webp"+l5(X),{priority:H}),{tries:3}))]);for(let E of J)E.anisotropy=4;return{textures:J,layout:G}}var n5="orbit-worker.js?v=overview11";async function D0($,X){let K=globalThis.campusWorkers?.pop()||null;if(!K&&typeof Worker==="function")K=new Worker(n5),K.onerror=(Y)=>{Y.preventDefault?.(),K.failed=!0};let H=await X,G=H.geometryRevision?"?v="+encodeURIComponent(H.geometryRevision):"",J=$+"campus.bin.gz"+G,E=()=>S2(J,{read:"blob",options:{cache:"reload"},tries:3}),B=B3($+"campus-first.bin.gz"),D=S2(B||J,{read:"blob",fetcher:a2}).then((Y)=>({blob:Y}),(Y)=>({error:Y}));return{catalog:H,geometry:D,appearance:()=>W0($,G,"-preview").then((Y)=>({atlas:Y,full:!1}),()=>W0($,G,"").then((Y)=>({atlas:Y,full:!0}))).catch((Y)=>{return console.warn("Building appearance",$,Y),null}),revision:G,reload:E,full:B?()=>S2(J,{read:"blob",tries:3}):null,worker:K}}function M7($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function G0($,X,K,H,G,J,E,B,D=()=>""){let{catalog:N,revision:V}=X,Y=N.models,M=F5($,N,E,J,K),W=new Uint8Array(Y.length),U=new M1.DataTexture(W,Y.length,1,M1.RedFormat,M1.UnsignedByteType);U.needsUpdate=!0;let O=new M1.TextureLoader,L=()=>y2.tier==="low"?1:4,k=O.load("art/3d/materials-preview.webp",K);k.anisotropy=L();let _=new M1.DataTexture(Uint8Array.from(Y.flatMap((I)=>[a3[I.id]||0,Math.round(255*M7(D(I.id)))])),Y.length,1,M1.RGFormat);_.needsUpdate=!0;let A=(I)=>Y.flatMap((y)=>y[I]?[...y[I].map((m)=>Math.min(255,Math.round(m*128))),255]:[0,0,0,0]),S=new M1.DataTexture(Uint8Array.from([...A("tone"),...A("roofTone")]),Y.length,2,M1.RGBAFormat);S.needsUpdate=!0;let F=!1,j=!1,w=Y.some((I)=>a3[I.id]),x={...J,...M5,...q5(Y,E),finishes:{value:_},tones:{value:S},masonry:{value:k},masonryReady:{value:0},palette:{value:k},paletteNormal:{value:k},paletteDetail:{value:0},visibility:{value:U},count:{value:Y.length},clipLo:{value:Array.from({length:8},()=>new M1.Vector3)},clipHi:{value:Array.from({length:8},()=>new M1.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},l=new Float32Array(Y.length*8);for(let[I,y]of Y.entries())l.set(y.bounds.slice(0,3),I*8),l.set(y.bounds.slice(3).map((m,Y1)=>Math.max(0.01,m-y.bounds[Y1])),I*8+4);let t=new M1.DataTexture(l,2,Y.length,M1.RGBAFormat,M1.FloatType);t.needsUpdate=!0,Object.assign(x,{boxTexture:{value:t},facadeCrisp:{value:d5()},faceColour:{value:k},faceMask:{value:k},faceReady:{value:0},faceRects:{value:k},faceGutter:{value:2},faceAtlas:{value:new M1.Vector2(1,1)}});let a=new Map;o2(()=>{x.facadeCrisp.value=d5(),a.clear(),k.anisotropy=L(),k.needsUpdate=!0,K()});function c(I,y,m){if(Date.now()<(a.get(I)||0))return;a.set(I,1/0),n2(y,{priority:"low",flipY:!0}).then((Y1)=>{if(j1){Y1.dispose();return}Y1.anisotropy=L(),m(Y1),K()},()=>a.set(I,Date.now()+30000))}let i=!1,v=0;function T(I){if(I.value>0)return;let y=performance.now();I.value=0.001;let m=(Y1)=>{if(j1)return;let T1=Math.min(1,(Y1-y)/450);if(I.value=Math.max(0.001,1-(1-T1)*(1-T1)*(1-T1)),K(),T1<1)requestAnimationFrame(m)};requestAnimationFrame(m)}function J1({textures:[I,y],layout:m}){if(x.faceReady.value)x.faceColour.value.dispose(),x.faceMask.value.dispose();if(x.faceRects.value===k){let Y1=new Map(m.ids.map((b1,$2)=>[b1,$2])),T1=new Float32Array(Y.length*20);for(let[b1,$2]of Y.entries()){let p1=Y1.get($2.id);if(p1!==void 0)T1.set(m.rects.slice(p1*20,p1*20+20),b1*20)}let f1=new M1.DataTexture(T1,5,Y.length,M1.RGBAFormat,M1.FloatType);f1.needsUpdate=!0,x.faceRects.value=f1,x.faceAtlas.value.set(...m.size),x.faceGutter.value=m.gutter}x.faceColour.value=I,x.faceMask.value=y,T(x.faceReady)}function s(I,y=!1){let m=I?E.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(y)m.SOLID=1;return new M1.ShaderMaterial({side:M1.DoubleSide,uniforms:x,defines:m,vertexShader:`
        attribute vec4 tint; attribute float owner;
        uniform sampler2D visibility,finishes,boxTexture,tones; varying float nearWeight; uniform float count; varying float finish,aboveBase,occupancy;
        varying vec4 wallTone,roofTone;
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;
        #else
        attribute vec4 roofNormal;varying vec4 vRoof;
        #endif
        varying vec3 world; varying vec4 paint; varying float vOwner;
        #ifdef FACADES
        ${T5}
        #endif
        void main(){
          world=position; paint=tint; vOwner=owner;
          #ifdef FACADES
          facadeFetch(owner,count);
          #endif
          nearWeight=texture2D(visibility,vec2((owner+.5)/count,.5)).r;
          vec2 finishRow=texture2D(finishes,vec2((owner+.5)/count,.5)).rg;
          finish=finishRow.r*255.;occupancy=finishRow.g;
          wallTone=texture2D(tones,vec2((owner+.5)/count,.25))*vec4(vec3(255./128.),1.);
          roofTone=texture2D(tones,vec2((owner+.5)/count,.75))*vec4(vec3(255./128.),1.);
          aboveBase=position.y-texture2D(boxTexture,vec2(.25,(owner+.5)/count)).y;
          #ifdef OVERVIEW
            if(nearWeight>=1.){gl_Position=vec4(3.,3.,3.,1.);return;}
            vec3 low=texture2D(boxTexture,vec2(.25,(owner+.5)/count)).xyz;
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
        ${l2}
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;
        uniform float facadeCrisp;
        #else
        varying vec4 vRoof;
        #endif
        ${H5}
        #ifdef FACADES
        ${S5}
        #endif
        varying vec3 world; varying vec4 paint;varying float finish,aboveBase,occupancy; uniform sampler2D districtTex,masonry;uniform float masonryReady;
        varying float nearWeight,vOwner;varying vec4 wallTone,roofTone;
        uniform vec3 clipLo[8],clipHi[8];uniform float clipOwner[8];uniform int clipCount;
        #ifdef OVERVIEW
        uniform sampler2D faceColour,faceMask,faceRects;uniform float faceReady,faceGutter;uniform vec2 faceAtlas;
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
          if(sw>3.5 && sw<6.5 && n.y>.25 && n.y<.95)rgb*=.72;
          float atlasGlass=0.,atlasMatch=0.;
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
            float gap=(mask.r-depth)*reach,tolerance=max(gap>0.?3.5:1.6,reach*.07);
            float match=mask.b*(1.-smoothstep(tolerance,tolerance*2.,abs(gap)))*step(.5,rect.z);
            // Walls hidden behind another part of the building in this side's projection (a
            // courtyard's far wing, a set-back storey) have no texels of their own, and the
            // decimated paint there is a patchwork of merged triangles (red and white wedges on
            // 老生物楼) that turned into windowed walls when the detailed model took over. They
            // borrow the front wall's texels instead: same storeys, same window rows.
            if(gap>0. && a.y<.3)match=max(match,mask.b*smoothstep(tolerance,tolerance*2.,gap)*step(.5,rect.z));
            vec3 face=textureGrad(faceColour,sampleUV,dx,dy).rgb;
            float pane=mask.g;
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
        }`})}let X1=s(!0),V1=s(!1),A1=s(!0,!0),N1=s(!1,!0);K0(V1),K0(N1);let g1=!1,P1=!1,I1=null;function i1(){if(P1||j1)return;P1=!0;let I=new M1.BufferGeometry;I.setAttribute("position",new M1.Float32BufferAttribute(new Float32Array(9),3)),I.setAttribute("tint",new M1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),I.setAttribute("owner",new M1.Float32BufferAttribute(new Float32Array(3),1)),I.setAttribute("roofNormal",new M1.Int8BufferAttribute(new Int8Array(12),4,!0));let y=new M1.Group;y.add(new M1.Mesh(I,N1),new M1.Mesh(I,A1));for(let m of y.children)m.frustumCulled=!1;x8(y,()=>{if(I.dispose(),j1)return;g1=!0,s1(),K()})}let Z2=()=>new Set(d1.map((I)=>I.owner));function s1(){if(!g1)return;let I=Z2(),y=new Set;for(let f1 of R2.keys())y.add(f1);let m=(f1,b1)=>{let $2=!y.has(f1)&&W[f1]===255,p1=$2&&!I.has(f1)?N1:$2?Q(f1,b1):V1;if(!Array.isArray(p1)&&b1.geometry.groups.length)b1.geometry.clearGroups(),b1.geometry.userData.splitKey=null;if(b1.material!==p1){b1.material=p1;let J2=Array.isArray(p1)?V1:p1;for(let U2 of b1.children)if(U2.material===V1||U2.material===N1)U2.material=J2}};for(let[f1,b1]of Z1)m(f1,b1);let Y1=o1?.requested();if(Y1!=null&&o1.showing(Y1))for(let f1 of o1.meshes())m(Y1,f1);let T1=(f1)=>y.has(f1)||I.has(f1);if(I1)for(let[f1,b1]of u.entries())z(b1,I1[f1],T1);if(w1)z(w1,null,T1,y.size+I.size)}let R=[A1,X1];function z(I,y,m,Y1){let T1=I.geometry,f1=A1,b1=null,$2=y?y.some(m):Y1>0;if($2&&!v2.size)f1=X1;else if($2){f1=R,b1=[];let p1=(J2,U2)=>{let I2=v2.get(J2);if(!I2||!I2[1])return;let Y2=b1.at(-1);if(Y2&&Y2[2]===U2&&Y2[0]+Y2[1]===I2[0])Y2[1]+=I2[1];else b1.push([I2[0],I2[1],U2])};if(y)for(let J2 of y)p1(J2,m(J2)?1:0);else for(let J2 of v2.keys())p1(J2,m(J2)?1:0)}if(!b1&&!T1.groups.length){I.material=f1;return}if(T1.clearGroups(),b1)for(let[p1,J2,U2]of b1)T1.addGroup(p1,J2,U2);I.material=f1}function Q(I,y){let m=d1.slice(0,8).filter((b1)=>b1.owner===I).map((b1)=>b1.box),Y1=m.map((b1)=>b1.join(",")).join(";"),T1=y.geometry,f1=y.userData.split;if(f1?.key!==Y1){let b1=T1.getAttribute("position").array,$2=T1.index?.array,p1=$2?$2.length:T1.getAttribute("position").count,U2=[],I2=-1,Y2=0,e2=(M2)=>{if(I2>=0&&I2<2&&M2>Y2)U2.push([Y2,M2-Y2,I2])};for(let M2=0;M2<p1/3;M2++){let s2=$2?$2[M2*3]*3:M2*9,Y8=$2?$2[M2*3+1]*3:M2*9+3,u8=$2?$2[M2*3+2]*3:M2*9+6,T8=!0,h2=!1;for(let H2 of m){let B8=!1,h8=!0;for(let c2=0;c2<3;c2++){let p8=b1[s2+c2],a8=b1[Y8+c2],S8=b1[u8+c2];if(p8<H2[c2]-0.01&&a8<H2[c2]-0.01&&S8<H2[c2]-0.01||p8>H2[c2+3]+0.01&&a8>H2[c2+3]+0.01&&S8>H2[c2+3]+0.01)B8=!0;if(!(Math.min(p8,a8,S8)>H2[c2]+0.01&&Math.max(p8,a8,S8)<H2[c2+3]-0.01))h8=!1}if(h8){h2=!0;break}if(!B8)T8=!1}let z1=h2?I2===1?1:2:T8?0:1;if(z1!==I2)e2(M2*3),I2=z1,Y2=M2*3}e2(p1);let q8=[];for(let M2 of U2){let s2=M2[2]===0&&M2[1]<3000?[M2[0],M2[1],1]:M2,Y8=q8.at(-1);if(Y8&&Y8[2]===s2[2]&&s2[0]-Y8[0]-Y8[1]<=(s2[2]===1?3000:0))Y8[1]=s2[0]+s2[1]-Y8[0];else q8.push([...s2])}f1=y.userData.split={key:Y1,groups:q8,materials:f1?.materials||[N1,V1]}}if(T1.userData.splitKey!==Y1||!T1.groups.length){T1.clearGroups();for(let[b1,$2,p1]of f1.groups)T1.addGroup(b1,$2,p1);T1.userData.splitKey=Y1}return f1.materials}let P=new M1.BufferGeometry;P.setAttribute("position",new M1.Float32BufferAttribute(new Float32Array(9),3)),P.setAttribute("tint",new M1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),P.setAttribute("owner",new M1.Float32BufferAttribute(new Float32Array(3),1));let f=new M1.Mesh(P,X1);f.frustumCulled=!1,$.add(f);let n,r=null,$1=0,u=[],Z1=new Map,Q1=new Map,K1=new M1.Vector3,E1=new M1.Matrix4,_1=new M1.Frustum,F1=new M1.Frustum,q=new M1.Frustum,g=new M1.Matrix4,b=new M1.Vector3,h=new M1.Vector2,d=Y.map((I)=>new M1.Box3(new M1.Vector3(...I.bounds.slice(0,3)),new M1.Vector3(...I.bounds.slice(3)))),W1=d.map((I)=>I.getSize(new M1.Vector3).length()),L1=new Map,S1=3,h1=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),O1=new Set,U1=[],R1=[],y1=new Set,j1=!1,k1=!1,N2=new Float64Array(Y.length),n1=new Set,d1=[];for(let I=0;I<Y.length;I++){let y=Y[I],m=Math.floor(y.origin[0]/180)+","+Math.floor(y.origin[2]/180);if(!Q1.has(m))Q1.set(m,[]);Q1.get(m).push({index:I,origin:y.origin,count:y.count,offset:y.offset,retint:y.retint,bounds:y.bounds})}function B2(I,y){let m=new M1.BufferGeometry;if(m.setAttribute("position",new M1.BufferAttribute(I.position,3)),m.setAttribute("tint",new M1.BufferAttribute(I.tint,4,!0)),m.setAttribute("owner",new M1.BufferAttribute(I.owner,1)),I.roof)m.setAttribute("roofNormal",new M1.BufferAttribute(I.roof,4,!0));if(I.index)m.setIndex(new M1.BufferAttribute(I.index,1));if(I.box&&I.box[0]<=I.box[3]){let T1=I.box;m.boundingBox=new M1.Box3(new M1.Vector3(T1[0],T1[1],T1[2]),new M1.Vector3(T1[3],T1[4],T1[5])),m.boundingSphere=m.boundingBox.getBoundingSphere(new M1.Sphere)}else z5(m,I.position);let Y1=new M1.Mesh(m,y);if(Y1.renderOrder=P8,y===X1)Y1.layers.enable(2),$.add(Y1);else x8(Y1,()=>{if(!Y1.userData.gone)$.add(Y1),K()});return Y1}let w1=null,r1=!1;function F2(I,y,m){let Y1=new M1.BufferGeometry;Y1.setAttribute("position",new M1.BufferAttribute(I.position,3)),Y1.setAttribute("tint",new M1.BufferAttribute(I.tint,4,!0)),Y1.setAttribute("owner",new M1.BufferAttribute(I.owner,1));let T1=I.position;for(let[b1,[$2,p1]]of y.entries()){let J2=new M1.BufferGeometry;for(let Y2 of["position","tint","owner"])J2.setAttribute(Y2,Y1.getAttribute(Y2));J2.setDrawRange($2,p1);let U2=J2.boundingBox=new M1.Box3;if(m&&p1)U2.min.fromArray(m,b1*6),U2.max.fromArray(m,b1*6+3);else for(let Y2=$2;Y2<$2+p1;Y2++)U2.expandByPoint(K1.set(T1[Y2*3],T1[Y2*3+1],T1[Y2*3+2]));J2.boundingSphere=U2.getBoundingSphere(new M1.Sphere);let I2=new M1.Mesh(J2,X1);I2.renderOrder=P8,I2.layers.enable(2),$.add(I2),u.push(I2)}let f1=[...Q1.values()];if(f1.length===y.length)I1=f1.map((b1)=>b1.map(($2)=>$2.index));if(m){Y1.boundingBox=new M1.Box3;for(let b1 of u)Y1.boundingBox.union(b1.geometry.boundingBox);Y1.boundingSphere=Y1.boundingBox.getBoundingSphere(new M1.Sphere)}else Y1.computeBoundingBox(),Y1.computeBoundingSphere();w1=new M1.Mesh(Y1,X1),w1.renderOrder=P8,w1.visible=!1,$.add(w1);for(let b1 of n1)z2(b1,!0);for(let b1 of new Set(d1.map(($2)=>$2.owner)))a1(b1)}let C2=new Map,v2=new Map;function g8(I=(y)=>Y[y].count){v2.clear();let y=0;for(let m of Q1.values())for(let Y1 of m){let T1=I(Y1.index);v2.set(Y1.index,[y,T1*3]),y+=T1*3}}g8();function j2(I,y){let[m,Y1]=v2.get(y);I.addUpdateRange(m*3,Y1*3),I.needsUpdate=!0}function z2(I,y){if(!w1)return;let m=w1.geometry.getAttribute("position"),Y1=m.array,[T1,f1]=v2.get(I);if(y&&!C2.has(I)){if(!f1)return;C2.set(I,Y1.slice(T1*3,(T1+f1)*3));for(let b1=T1+1;b1<T1+f1;b1++)Y1.copyWithin(b1*3,T1*3,T1*3+3);j2(m,I)}else if(!y&&C2.has(I))Y1.set(C2.get(I),T1*3),C2.delete(I),j2(m,I)}let i2=new Map;function a1(I){if(!w1)return;let y=w1.geometry.getAttribute("position"),m=y.array,Y1=i2.get(I);if(Y1)Y1.idx.forEach((p1,J2)=>m.set(Y1.keep.subarray(J2*3,J2*3+3),p1*3)),i2.delete(I);let T1=d1.filter((p1)=>p1.owner===I).map((p1)=>p1.box),f1=[],[b1,$2]=v2.get(I);if(T1.length)for(let p1=b1;p1<b1+$2;p1+=3){let J2=(m[p1*3]+m[p1*3+3]+m[p1*3+6])/3,U2=(m[p1*3+1]+m[p1*3+4]+m[p1*3+7])/3,I2=(m[p1*3+2]+m[p1*3+5]+m[p1*3+8])/3;if(T1.some((Y2)=>J2>Y2[0]&&J2<Y2[3]&&U2>Y2[1]&&U2<Y2[4]&&I2>Y2[2]&&I2<Y2[5]))f1.push(p1,p1+1,p1+2)}if(f1.length){let p1=new Float32Array(f1.length*3);f1.forEach((J2,U2)=>p1.set(m.subarray(J2*3,J2*3+3),U2*3));for(let J2=0;J2<f1.length;J2+=3){let U2=f1[J2]*3;for(let I2 of[f1[J2+1],f1[J2+2]])m.set(m.subarray(U2,U2+3),I2*3)}i2.set(I,{idx:f1,keep:p1})}j2(y,I)}let t2=new Set,k2=0,u2=null,R2=new Map,X8=[];function e(I){k2=0,X8.length=0,$.updateMatrixWorld();for(let[y,m]of R2){X8.push(d[y].clone().applyMatrix4($.matrixWorld));let Y1=Math.min(1,(I-m.start)/200);if(W[y]=Math.round(m.from+(m.to-m.from)*Y1),Y1===1){if(R2.delete(y),!m.to&&Z1.has(y))Z1.get(y).visible=!1}}if(U.needsUpdate=!0,s1(),K.damage)K.damage(X8);else K();if(R2.size)k2=requestAnimationFrame(e)}function D1(I,y,m=0){let Y1=y?255:0;if(R2.get(I)?.to===Y1||!R2.has(I)&&W[I]===Y1)return;if(m&&!Y1){if(R2.delete(I),W[I]=0,U.needsUpdate=!0,s1(),m>1)K();return}if(R2.set(I,{from:W[I],to:Y1,start:performance.now()}),s1(),!k2)k2=requestAnimationFrame(e)}function l1(){s1();for(let I of t2){let y=Z1.get(I);if(y)y.visible=!o1.showing(I);let m=y||o1.showing(I)?255:0;D1(I,m!==0)}K()}let o1=O5(Y,V,(I)=>B2(I,V1),(I)=>{I.userData.gone=!0,$.remove(I),I.geometry.dispose()},l1);function V2(I){let y=Z1.get(I);if(!y)return;y.userData.gone=!0,$.remove(y),y.geometry.dispose();for(let m of y.children)m.geometry.dispose();Z1.delete(I),W[I]=0,U.needsUpdate=!0}function X2(){if(!B()||!k1||j1)return;while(O1.size<S1){let I=(Y1)=>!Z1.has(Y1)&&!y1.has(Y1)&&!O1.has(Y1),y=U1.find(I)??R1.find(I);if(y===void 0)return;O1.add(y);let m=Y[y];n.postMessage({key:y,url:E+"models/"+m.file+".bin.gz"+V,roofs:!0,glazing:!0,groups:[[{index:y,origin:m.origin,offset:0,count:m.detail,retint:m.retint}]]})}}function W2(I){if(j1||k1)return;if(++$1>=3){console.error(E+"campus.bin.gz",I),G();return}X.full=null,console.warn("Retrying overview",E,I),setTimeout(()=>{if(j1)return;X.reload().then((y)=>{r={...r,compressed:y},n.postMessage(r)},(y)=>{console.error(E+"campus.bin.gz",y),G()})},x3($1))}function t1(){if(X.worker?.failed)X.worker.terminate();n=X.worker&&!X.worker.failed?X.worker:new Worker(n5),X.worker=null,n.onmessage=Q8,n.onerror=(I)=>{if(I.preventDefault?.(),n.terminate(),j1)return;if(++w2>=3){console.error("Geometry worker",E,I.message),G();return}setTimeout(()=>{if(j1)return;if(t1(),O1.clear(),!k1&&r)n.postMessage(r);else X2();if(K8&&!_8)t8.then(q2)},x3(w2))}}let w2=0;function Q8({data:I}){if(j1)return;if(I.error){if(I.key==="base"){W2(I.error);return}if(I.key==="full"){D8(I.error);return}let y=I.key,m=(L1.get(y)||0)+1;if(L1.set(y,m),y1.add(y),O1.delete(y),m<3)setTimeout(()=>{y1.delete(y),X2()},m*1200);X2();return}if(I.batch){if(I.key==="base")$.remove(f),P.dispose();if(I.key==="full"){x2(I);return}if(I.key==="base"&&I.counts)g8((y)=>I.counts[y]);if(I.key==="base"&&I.ranges)F2(I.batch,I.ranges,I.boxes);else if(I.key==="base"){let y=B2(I.batch,X1);u.push(y)}else if(U1.includes(I.key)||R1.includes(I.key)){let y=U1.includes(I.key),m=B2(I.batch,V1);if(Z1.set(I.key,m),m.visible=y&&!o1.showing(I.key),y)D1(I.key,!0);let Y1=j5(Y[I.key],I.key,E);if(Y1){let T1=new M1.Mesh(Y1,V1);T1.renderOrder=P8,m.add(T1)}s1()}K()}if(I.done){if(I.key==="full")return;if(I.key==="base"){if(!k1)k1=!0,H(),i1();if(X.full&&!K8)K8=!0,t8.then(q2)}else O1.delete(I.key);X2()}}let K8=!1,_8=!1,C8=0;function q2(){if(j1)return;X.full().then((I)=>{if(!j1)n.postMessage({key:"full",compressed:I,groups:[...Q1.values()],merged:!0})},D8)}function D8(I){if(j1)return;if(++C8<3)setTimeout(q2,x3(C8));else console.warn("Full overview",E,I?.message||I)}function x2({batch:I,ranges:y,boxes:m}){if(j1||!I||_8)return;_8=!0;for(let Y1 of u)$.remove(Y1),Y1.geometry.dispose();if(u.length=0,w1)$.remove(w1),w1.geometry.dispose(),w1=null;C2.clear(),i2.clear(),g8(),F2(I,y,m),w1.visible=r1;for(let Y1 of u)Y1.visible=!r1;s1(),K()}t1(),X.geometry.then(({blob:I,error:y})=>{if(y){console.error("Overview geometry",E,y),G();return}r={key:"base",compressed:I,groups:[...Q1.values()],merged:!0},n.postMessage(r)});let N8=d.reduce((I,y)=>I.union(y),new M1.Box3),y8=null;function s8(){return y8??=X.appearance().then((I)=>{if(!I||j1)return;if(i){for(let y of I.atlas.textures)y.dispose();return}J1(I.atlas),i=I.full,K()}),y8}X.geometry=null;let R8=!1;function G8(){if(R8||!u2||j1)return;R8=!0,queueMicrotask(()=>{if(R8=!1,!j1)r8.update(...u2)})}let r8={inView(I){return I.updateMatrixWorld(),_1.setFromProjectionMatrix(E1.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse)),_1.intersectsBox(N8)},requestAppearance:s8,surfaces(){return w1?{position:w1.geometry.getAttribute("position").array,owner:w1.geometry.getAttribute("owner").array,models:Y}:null},setWide(I){if(r1=I,!w1||w1.visible===I)return;w1.visible=I;for(let y of u)y.visible=!I},shadowPass(I){if(!w1)return;if(r1){if(I)w1.layers.enable(2);else w1.layers.disable(2);return}w1.visible=I;for(let y of u)y.visible=!I;if(I)w1.layers.enable(2);else w1.layers.disable(2)},update(I,y,m,Y1){if(u2=[I,y,m,Y1],E1.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),_1.setFromProjectionMatrix(E1),!y8&&_1.intersectsBox(N8))C3.then(s8);let T1=m/Math.max(1,y.clientHeight);if(k1&&T1<1.5)M(_1);if(K1.copy(b).project(I),b.copy(I.position),Math.hypot(K1.x,K1.y)<2)h.set(-K1.x,-K1.y);else h.set(0,0);if(h.lengthSq()>0.000001)h.normalize();g.makeScale(0.5555555555555556,0.5555555555555556,1),g.elements[12]=-h.x*0.35,g.elements[13]=-h.y*0.35,F1.setFromProjectionMatrix(g.multiply(E1));let f1=[],b1=[];for(let z1=0;z1<Y.length;z1++){let H2=Y[z1];if(n1.has(z1)||!F1.intersectsBox(d[z1]))continue;let B8=W1[z1]*y.clientHeight/m,h8=t2.has(z1),c2=H2.id===Y1;if(B8<(h8?41:62)&&!c2)continue;K1.fromArray(H2.origin).project(I);let p8=Math.hypot(K1.x,K1.y);if(!_1.intersectsBox(d[z1])){b1.push([B8/(1+0.8*p8)*(1+0.6*Math.max(0,(K1.x*h.x+K1.y*h.y)/Math.max(p8,0.001))),z1]);continue}f1.push([c2?1/0:B8,z1,h8])}f1.sort((z1,H2)=>H2[0]-z1[0]),b1.sort((z1,H2)=>H2[0]-z1[0]);let{triangleBudget:$2,nearModels:p1,textureSize:J2}=A2(),U2=J2>=1024;U1=[];let I2=0;if(h1)f1.length=b1.length=0;for(let z1 of[!0,!1])for(let[H2,B8,h8]of f1){if(h8!==z1&&H2!==1/0||U1.includes(B8))continue;if(U1.length&&(I2+Y[B8].detail>$2||U1.length>=p1))continue;U1.push(B8),I2+=Y[B8].detail}R1=[];let Y2=0;for(let[,z1]of b1){if(R1.length>=p1/2||Y2+Y[z1].detail>$2*0.5)break;R1.push(z1),Y2+=Y[z1].detail}let e2=new Set(U1);if(t2=e2,U2&&k1&&!i&&Date.now()>=v)v=1/0,M3.then(()=>W0(E,V,"","low")).then((z1)=>{if(j1)return;J1(z1),i=!0,K()}).catch(()=>{v=Date.now()+30000});if(k1&&!j)j=!0,M3.then(()=>{if(j1)return;let z1=B5();if(z1.albedo!=="materials-preview")c(z1.albedo,"art/3d/"+z1.albedo+".webp",(H2)=>{x.palette.value=H2});if(z1.normal)c(z1.normal,"art/3d/"+z1.normal+".webp",(H2)=>{x.paletteNormal.value=H2,T(x.paletteDetail)})});if(k1&&w&&!x.masonryReady.value&&!F)F=!0,M3.then(()=>j3("campus-masonry")).then((z1)=>{if(j1)return;x.masonry.value=z1,T(x.masonryReady),K()}).catch(()=>{}).finally(()=>{F=!1});let q8=null,M2=1/0;if(T1<0.125)for(let z1 of U1){if(!Y[z1].parts)continue;K1.fromArray(Y[z1].origin).project(I);let H2=Y[z1].id===Y1?0:Math.hypot(K1.x,K1.y)*(o1.showing(z1)?0.8:1);if(H2<0.9&&H2<M2)M2=H2,q8=z1}o1.update(q8);let s2=performance.now(),Y8=new Set(R1);for(let z1 of U1)N2[z1]=s2;let u8=[...Z1.keys()].filter((z1)=>!e2.has(z1)&&!R2.has(z1)).sort((z1,H2)=>Y8.has(H2)-Y8.has(z1)||N2[H2]-N2[z1]),T8=0,h2=$2*(y2.tier==="low"?0.6:1);for(let z1 of u8)if((T8+=Y[z1].detail)>h2)V2(z1);g.makeScale(0.7407407407407407,0.7407407407407407,1),q.setFromProjectionMatrix(g.multiply(E1));for(let[z1,H2]of Z1){let B8=e2.has(z1)||_1.intersectsBox(d[z1])?0:q.intersectsBox(d[z1])?2:1;D1(z1,e2.has(z1),B8),H2.visible=(e2.has(z1)||W[z1]>0)&&!o1.showing(z1)}X2()},inspect(I){let y=Y.findIndex((m)=>m.id===I);return{index:y,replaced:n1.has(y),mask:W[y],near:Z1.has(y),nearVisible:Z1.get(y)?.visible,parts:o1.showing(y),partMeshes:o1.meshes().length,desired:U1.includes(y),ahead:R1.includes(y),pending:[...O1]}},streaming(){let I=(y)=>[...y].map((m)=>Y[m].id);return{desired:I(U1),ahead:I(R1),near:I(Z1.keys()),pending:I(O1),failed:I(y1),triangles:U1.reduce((y,m)=>y+Y[m].detail,0),inView:Y.map((y,m)=>[y.id,F1.intersectsBox(d[m]),_1.intersectsBox(d[m]),Math.round(W1[m]*u2[1].clientHeight/u2[2]),y.detail,W[m],n1.has(m),y.file,y.bounds.map((Y1)=>Math.round(Y1))]).filter((y)=>y[2]).map((y)=>y.join("|"))}},replace(I,y){let m=Y.findIndex((Y1)=>Y1.id===I);if(m<0)return!1;if(y){if(n1.add(m),R2.delete(m),U1=U1.filter((Y1)=>Y1!==m),t2.delete(m),V2(m),W[m]=255,o1.showing(m)||o1.requested()===m)o1.update(null);z2(m,!0)}else n1.delete(m),W[m]=0,z2(m,!1);return U.needsUpdate=!0,s1(),K(),G8(),!0},clip(I,y,m){let Y1=Y.findIndex((T1)=>T1.id===I);if(Y1<0)return!1;if(d1=d1.filter((T1)=>T1.owner!==Y1||!y.includes(T1.box)),m)for(let T1 of y)d1.push({owner:Y1,box:T1});if(d1.length>8)console.warn("Too many clip boxes",d1.length);return d1.slice(0,8).forEach((T1,f1)=>{x.clipLo.value[f1].fromArray(T1.box,0),x.clipHi.value[f1].fromArray(T1.box,3),x.clipOwner.value[f1]=T1.owner}),x.clipCount.value=Math.min(8,d1.length),a1(Y1),s1(),K(),!0},pick(I){let y=I.intersectObjects([...Z1.values()].filter((m)=>m.visible).concat(o1.meshes(),u),!1);for(let m of y){let Y1=m.object.geometry.getAttribute("owner").getX(m.face.a);if((m.object===w1||u.includes(m.object))&&W[Y1])continue;return{id:Y[Y1].id,distance:m.distance}}}};return r8}function o5($,X,K,H,G){let J=Math.ceil(2*H/1.5),E=X-H,B=K-H,D=new Float32Array(J*J).fill(-1e4),N=new Float32Array(J*J).fill(-1e4),V=new Float32Array(J*J).fill(1e4),Y=(W,U)=>[Math.floor((W-E)/1.5),Math.floor((U-B)/1.5)],M=(W,U,O,L,k,_)=>{let[A,S]=Y(W,U),[F,j]=Y(O,L);for(let w=Math.max(0,S);w<=Math.min(J-1,j);w++)for(let x=Math.max(0,A);x<=Math.min(J-1,F);x++){if(_&&!_(E+(x+0.5)*1.5,B+(w+0.5)*1.5))continue;let l=w*J+x;if(k>D[l])D[l]=k}};for(let{position:W,owner:U,models:O}of $.meshes){let L=new Uint8Array(O.length);O.forEach((k,_)=>{if(G.has(k.id))L[_]=1});for(let k=0;k+8<W.length;k+=9){let _=W[k],A=W[k+2],S=W[k+3],F=W[k+5],j=W[k+6],w=W[k+8],x=Math.min(_,S,j),l=Math.max(_,S,j),t=Math.min(A,F,w),a=Math.max(A,F,w);if(l<E||x>E+J*1.5||a<B||t>B+J*1.5)continue;if(L[U[k/3]])continue;let c=(S-_)*(w-A)-(j-_)*(F-A);if(Math.abs(c)<0.0001)continue;let i=Math.max(W[k+1],W[k+4],W[k+7]);if(l-x<1.5&&a-t<1.5){M(x,t,l,a,i);continue}let v=Math.sign(c);M(x,t,l,a,i,(T,J1)=>v*((S-_)*(J1-A)-(T-_)*(F-A))>=-0.6&&v*((j-S)*(J1-F)-(T-S)*(w-F))>=-0.6&&v*((_-j)*(J1-w)-(T-j)*(A-w))>=-0.6)}}for(let{id:W,bounds:U}of $.boxes||[]){if(G.has(W))continue;let O=(U[3]-U[0])*0.08,L=(U[5]-U[2])*0.08;M(U[0]+O,U[2]+L,U[3]-O,U[5]-L,U[4])}for(let[W,U,O,L,k]of $.trees||[]){if(Math.abs(W-X)>H+k||Math.abs(U-K)>H+k)continue;let[_,A]=Y(W-k,U-k),[S,F]=Y(W+k,U+k);for(let j=Math.max(0,A);j<=Math.min(J-1,F);j++)for(let w=Math.max(0,_);w<=Math.min(J-1,S);w++){let x=E+(w+0.5)*1.5-W,l=B+(j+0.5)*1.5-U;if(x*x+l*l>k*k)continue;let t=j*J+w;N[t]=Math.max(N[t],O),V[t]=Math.min(V[t],L)}}return{n:J,x0:E,z0:B,solid:D,crown:N,crownLow:V}}function U3($,X,K,H,G=!0,J=null){let E=Math.PI/180,B=Math.cos(H*E),D=[Math.sin(K*E)*B,Math.sin(H*E),Math.cos(K*E)*B],[N,V,Y,M,W,U]=X,O=Math.max(1,W-V),L=[],k=(c,i,v,T,J1,s)=>{let X1=c*D[0]+i*D[2];if(X1<0.12)return;for(let V1=0;V1<5;V1++)for(let[A1,N1]of[[0,2],[0.3,1.2],[0.65,0.7]]){let g1=(V1+0.5)/5,P1=Math.min(1.5,O*0.3);L.push([v+(J1-v)*g1+c*0.6,V+P1+(O-P1)*A1*0.9,T+(s-T)*g1+i*0.6,X1*N1])}};k(0,1,N,U,M,U),k(0,-1,N,Y,M,Y),k(1,0,M,Y,M,U),k(-1,0,N,Y,N,U);for(let c=0;c<3;c++)for(let i=0;i<3;i++)L.push([N+(M-N)*(c+0.5)/3,W+0.3,Y+(U-Y)*(i+0.5)/3,0.35]);if(J)for(let c of[-3,0,3])for(let i of[1.2,3.5,Math.min(O,8)]){let v=J[0]+D[2]*c+D[0]*0.8,T=J[1]-D[0]*c+D[2]*0.8;L.push([v,V+i,T,3])}let{n:_,x0:A,z0:S,solid:F,crown:j,crownLow:w}=$,x=-1e4;for(let c=0;c<F.length;c++){if(F[c]>x)x=F[c];if(j[c]>x)x=j[c]}let l=1.0499999999999998/Math.max(0.2,Math.hypot(D[0],D[2])),t=0,a=0;for(let[c,i,v,T]of L){let J1=0;for(let s=l;;s+=l){let X1=c+D[0]*s,V1=i+D[1]*s,A1=v+D[2]*s;if(V1>x)break;let N1=Math.floor((X1-A)/1.5),g1=Math.floor((A1-S)/1.5);if(N1<0||g1<0||N1>=_||g1>=_)break;let P1=g1*_+N1;if(V1<F[P1]+2){J1=1;break}if(G&&V1<j[P1]&&V1>w[P1]){if(J1+=0.3,J1>=1){J1=1;break}}}t+=J1*T,a+=T}return a?t/a:0}var f3=35,y3=20,U0=14,I0=24;function i5($,X,K,H,{turn:G=!0,maxPitch:J=f3,turnLimit:E=45,trees:B=!0,entrance:D=null}={}){let N=G?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((M)=>Math.abs(M)<=E):[0],V=[H];for(let M=Math.ceil((H+1)/5)*5;M<=J;M+=5)V.push(M);let Y={azimuth:K,pitch:H,hidden:U3($,X,K,H,B,D),cost:0};if(Y.cost=Y.hidden,Y.hidden<0.08)return Y;for(let M of N)for(let W of V){if(!M&&W===H)continue;let U=U3($,X,K+M,W,B,D),O=U+0.0045*Math.abs(M)+0.006*(W-H);if(O<Y.cost)Y={azimuth:K+M,pitch:W,hidden:U,cost:O}}return Y}function s5($,X,K,{entrance:H=null,aspect:G=1,free:J=1,shift:E=0,low:B=0.22,extent:D=0,least:N=22,wall:V=0,roof:Y=1,over:M=Y}={}){let W=X*Math.PI/180,U=K*Math.PI/180,O=Math.sin(W),L=Math.cos(W),k=Math.cos(W),_=-Math.sin(W),A=($[0]+$[3])/2,S=($[2]+$[5])/2,F=($[3]-$[0])/2,j=($[5]-$[2])/2,w=A,x=S;if(H)[w,x]=H;else if(Math.max(F,j)>10.5){let i1=0.92*Math.min(Math.abs(O)>0.001?F/Math.abs(O):1e9,Math.abs(L)>0.001?j/Math.abs(L):1e9);w=A+O*i1,x=S+L*i1}let l=0,t=0,a=0;for(let i1 of[$[0],$[3]])for(let Z2 of[$[2],$[5]])for(let s1 of[$[1],$[4]]){let R=i1-w,z=Z2-x,Q=R*k+z*_;l=Math.min(l,Q),t=Math.max(t,Q),a=Math.max(a,-(R*O+z*L)*Math.sin(U)+(s1-$[1])*Math.cos(U))}let i=1.08*Math.min(t-l,H?90:1e9)/Math.max(G,0.8),v=a/((0.47+B)*J),T=D||Math.max(N,i,Math.min(v,1.5*Math.max(i,40)*Math.max(1,0.75/J))),J1=(V||$[4]-$[1])*Math.cos(U),s=Math.max(0,a-J1),X1=E-B*J,V1=(i1)=>Math.max(0,(0.5-X1)*i1-J1)/i1,N1=[((i1)=>Math.min(s/i1,V1(i1)))(T),V1(T)];if(N1[0]>M){if(T=Math.max(N,Math.min(T,J1/Math.max(0.05,0.5-X1-Y))),V1(T)>Y)X1=Math.min(E+0.08,0.5-Y-J1/T)}let g1=T*G,P1=Math.max(-g1/6,Math.min(g1/6,(l+t)/2)),I1=-X1*T/Math.max(0.2,Math.sin(U));return{target:[w-O*I1+k*P1,$[1],x-L*I1+_*P1],extent:T,entrance:[w,x],width:t-l,roof:[...N1,V1(T)]}}import*as _2 from"three";var r5={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},I3=48,i8=0.9,u3=1.12,H7=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],a5=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],N7=[0.25,0.2,0.06,0.24,0.28,0.1],E0={...G1,bikeExtras:{value:1},bikeScale:{value:0.05}},V7=`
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
}`,W7=`
${l2}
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
}`;function D7(){let $=[],X=[],K=[],H=[];function G(W,U,O,L,k,_,A){let S=[W,U,O,L];for(let F of[0,1,2,0,2,3])$.push(...S[F]),X.push(...k),H.push(_),K.push(...A?A[F]:[0,0])}G([-i8,0,0],[i8,0,0],[i8,u3,0],[-i8,u3,0],[0,0,1],0,[[-i8,0],[i8,0],[i8,u3],[-i8,u3]]);let J=0.31,E=1.01;G([J-0.02,E,-0.28],[J+0.02,E,-0.28],[J+0.02,E,0.28],[J-0.02,E,0.28],[0,1,0],1),G([J+0.02,E-0.025,-0.28],[J+0.02,E-0.025,0.28],[J+0.02,E+0.005,0.28],[J+0.02,E+0.005,-0.28],[1,0,0],1),G([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let B=0.47,D=0.79,N=0.8,V=0.99,Y=0.17;G([B,N,-Y],[D,N,-Y],[D,V,-Y],[B,V,-Y],[0,0,-1],3),G([D,N,Y],[B,N,Y],[B,V,Y],[D,V,Y],[0,0,1],3),G([D,N,-Y],[D,N,Y],[D,V,Y],[D,V,-Y],[1,0,0],3),G([B,N,Y],[B,N,-Y],[B,V,-Y],[B,V,Y],[-1,0,0],3),G([B,N,-Y],[B,N,Y],[D,N,Y],[D,N,-Y],[0,1,0],3);let M=new _2.InstancedBufferGeometry;return M.setAttribute("position",new _2.Float32BufferAttribute($,3)),M.setAttribute("normal",new _2.Float32BufferAttribute(X,3)),M.setAttribute("uv",new _2.Float32BufferAttribute(K,2)),M.setAttribute("part",new _2.Float32BufferAttribute(H,1)),M}function G7($,X){let K=[],H=[],G=[],J=[0.3,0.72,0.74],E=[0.17,0.55,0.47];for(let[D,N,V,Y,M,W]of $){let U=-Y,O=V,L=X(D,N),A=(a,c,i)=>[D+V*a+U*c,L+i,N+Y*a+O*c],S=(a)=>2.3+0.55*Math.cos(Math.PI*a/W),F=(a,c,i,v)=>{let T=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],J1=[i[0]-a[0],i[1]-a[1],i[2]-a[2]],s=[T[1]*J1[2]-T[2]*J1[1],T[2]*J1[0]-T[0]*J1[2],T[0]*J1[1]-T[1]*J1[0]],X1=Math.hypot(...s)||1;if(s[1]<0)s.forEach((V1,A1)=>s[A1]=-s[A1]);for(let V1 of[a,c,i])K.push(...V1),H.push(...v),G.push(s[0]/X1,s[1]/X1,s[2]/X1)},j=(a,c,i,v,T)=>{F(a,c,i,T),F(a,i,v,T)},w=M/2,x=6,l=[...Array(7)].map((a,c)=>-W/2+W*c/6);for(let a=0;a<6;a++){let[c,i]=[l[a],l[a+1]];j(A(-w,c,S(c)),A(w,c,S(c)),A(w,i,S(i)),A(-w,i,S(i)),J)}let t=Math.max(2,Math.round(M/3.6));for(let a=0;a<=t;a++){let c=-w+0.15+(M-0.3)*a/t;for(let i of[-1,1]){let v=i*(W/2-0.25);j(A(c-0.045,v,0),A(c+0.045,v,0),A(c+0.045,v,S(v)),A(c-0.045,v,S(v)),E),j(A(c,v-0.045,0),A(c,v+0.045,0),A(c,v+0.045,S(v)),A(c,v-0.045,S(v)),E)}for(let i=0;i<6;i++){let[v,T]=[l[i],l[i+1]];j(A(c-0.04,v,S(v)-0.12),A(c+0.04,v,S(v)-0.12),A(c+0.04,T,S(T)-0.12),A(c-0.04,T,S(T)-0.12),E)}}for(let a of[-1,1]){let c=a*(W/2-0.25);j(A(-w,c,S(c)-0.2),A(w,c,S(c)-0.2),A(w,c,S(c)-0.02),A(-w,c,S(c)-0.02),E)}}let B=new _2.BufferGeometry;return B.setAttribute("position",new _2.Float32BufferAttribute(K,3)),B.setAttribute("color",new _2.Float32BufferAttribute(H,3)),B.setAttribute("normal",new _2.Float32BufferAttribute(G,3)),B.computeBoundingSphere(),B}var U7=()=>new _2.ShaderMaterial({uniforms:G1,vertexColors:!0,side:_2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${l2}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function h3($){let X=Math.sin($*12.9898)*43758.5453;return X-Math.floor(X)}function t5($,X,K,H){let G=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",J=new _2.Group;J.name="street-life",$.add(J);let E=null,B=!1,D=null,N=null,V=null,Y=null,M=!1,W=null,U="",O=()=>G?null:r5[y2.tier];function L(){if(B||E||!O())return;B=!0,fetch("art/environment/street-life.json").then((F)=>{if(!F.ok)throw Error("street-life");return F.json()}).then((F)=>{if(E=F,k(),W)S(...W)}).catch((F)=>{B=!1,console.warn("Street life",F)})}function k(){let F=[],j=[],w=[],x=[],l=[];for(let[v,T,J1,s,X1,V1,A1,N1,g1]of E.rows){let P1=N7[V1]??0.25;for(let I1=0;I1<X1;I1++){let i1=h3(N1*31.7+I1*7.13+v*0.01);if(i1>A1)continue;let Z2=h3(i1*91.3+I1),s1=h3(Z2*57.1+N1),R=v+J1*I1*E.pitch+(s1-0.5)*0.08,z=T+s*I1*E.pitch,Q=g1+(Z2-0.5)*0.32+(s1<0.08?Math.PI:0),P=(Z2-0.5)*0.24,f=R+Math.cos(g1)*P,n=z+Math.sin(g1)*P;F.push(f),j.push(n),w.push(K(f,n)),x.push(Q);let r=h3(N1*3.1+Math.floor(I1/6)*17.7),$1=r<P1,u=$1?H7[Math.floor(r/P1*3)%3]:a5[Math.floor(Z2*a5.length*0.999)];l.push(Math.round(u[0]*255),Math.round(u[1]*255),Math.round(u[2]*255),$1||Z2>0.62?255:0)}}D={px:Float32Array.from(F),pz:Float32Array.from(j),py:Float32Array.from(w),yaw:Float32Array.from(x),colour:Uint8Array.from(l),count:F.length},N=new Map;for(let v=0;v<D.count;v++){let T=Math.floor(D.px[v]/I3)+","+Math.floor(D.pz[v]/I3);if(!N.has(T))N.set(T,[]);N.get(T).push(v)}let t=D7(),a=r5.high.count,c=new _2.InstancedBufferAttribute(new Float32Array(a*4),4),i=new _2.InstancedBufferAttribute(new Uint8Array(a*4),4,!0);if(c.setUsage(_2.DynamicDrawUsage),i.setUsage(_2.DynamicDrawUsage),t.setAttribute("iPose",c),t.setAttribute("iColor",i),t.instanceCount=0,V=new _2.Mesh(t,new _2.ShaderMaterial({uniforms:E0,vertexShader:V7,fragmentShader:W7,side:_2.DoubleSide})),V.frustumCulled=!1,V.visible=!1,J.add(V),E.sheds.length)Y=new _2.Mesh(G7(E.sheds,K),U7()),Y.layers.enable(2),J.add(Y);A()}function _(F){if(!E||M===F)return;M=F;for(let j of E.hide)for(let w of X)if(w.architecture?.replace(j,F))break}function A(){let F=O();if(Y)Y.visible=!!F;if(_(!!F),!F&&V)V.visible=!1;U="",H()}function S(F,j){W=[F.clone(),j];let w=O();if(!w){if(V?.visible)V.visible=!1,H();return}if(!E){L();return}let x=j/Math.max(320,innerHeight);if(E0.bikeScale.value=x,j>w.span||x>0.12){if(V.visible)V.visible=!1,H();return}E0.bikeExtras.value=w.extras&&j<260?1:0;let l=j*1.35+20,t=l*0.2,a=[Math.round(F.x/t),Math.round(F.z/t),Math.round(Math.log2(j)*4),w.count].join("/");if(a===U){if(!V.visible)V.visible=!0,H();return}U=a;let c=[],i=Math.floor((F.x-l)/I3),v=Math.floor((F.x+l)/I3),T=Math.floor((F.z-l)/I3),J1=Math.floor((F.z+l)/I3);for(let N1=i;N1<=v;N1++)for(let g1=T;g1<=J1;g1++){let P1=N.get(N1+","+g1);if(!P1)continue;for(let I1 of P1){let i1=Math.hypot(D.px[I1]-F.x,D.pz[I1]-F.z);if(i1<l)c.push(i1,I1)}}let s=[];for(let N1=0;N1<c.length;N1+=2)s.push(N1);if(s.length>w.count)s=s.sort((N1,g1)=>c[N1]-c[g1]).slice(0,w.count);let X1=V.geometry,V1=X1.attributes.iPose,A1=X1.attributes.iColor;s.forEach((N1,g1)=>{let P1=c[N1+1];V1.array.set([D.px[P1],D.py[P1],D.pz[P1],D.yaw[P1]],g1*4),A1.array.set(D.colour.subarray(P1*4,P1*4+4),g1*4)}),X1.instanceCount=s.length,V1.clearUpdateRanges(),A1.clearUpdateRanges(),V1.addUpdateRange(0,s.length*4),A1.addUpdateRange(0,s.length*4),V1.needsUpdate=A1.needsUpdate=!0,V.visible=s.length>0,H()}return o2(()=>{if(E)A();else L();if(W)S(...W)}),L(),{group:J,update:S,stats:()=>({loaded:!!E,bikes:D?.count||0,shown:V?.visible?V.geometry.instanceCount:0,sheds:E?.sheds.length||0})}}async function j9($,X,K,H){let G=()=>$.isConnected,J=(Z)=>$.querySelector("#"+Z),E=J("orbit-status"),B=J("view"),D=J("view")?.querySelector(".sky-wash"),N=J("orbit-canvas"),V=J("place"),Y=m1.MathUtils.clamp,M=m1.MathUtils.degToRad,W=m1.MathUtils.radToDeg,U={clientWidth:0,clientHeight:0};function O(){U.clientWidth=B.clientWidth,U.clientHeight=B.clientHeight}O();let L=new URLSearchParams(location.search).get("pixel")==="1",k=window.CAMPUS,_=new Map([...window.PKU_BUILDINGS,...k.landscapes,...k.places].map((Z)=>[Z.id,Z])),A=new m1.Raycaster,S=new m1.Vector2,F;function j(Z){K?.(!1,Z)}let w=(Z)=>E8(Z,{tries:2,onRetry:(C,p)=>console.warn("Retrying map data",p,C?.message||C)}),x=S2("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:a2}),l=[D0("art/3d/",x),w(()=>t3()),S2("data/heritage-trees.json",{fetcher:a2}),S2("data/map-names.json",{fetcher:a2}),w(()=>t3("art/tsinghua/")),D0("art/tsinghua/",A3("catalog")),A3("places"),S2("art/environment/scene.json?v=20261203s",{fetcher:a2}),S2("art/environment/water-tiles.json",{fetcher:a2}),w(()=>G5())],t=0,[a,c,i,v,T,J1,s,X1,V1,A1]=await Promise.all(l.map((Z)=>Z.then((C)=>{return H?.(30+Math.round(36*++t/l.length),"正在载入地形与道路"),C})));Promise.all([a.geometry,J1.geometry]).then(n0);let N1=a.catalog,g1=J1.catalog,P1=(Z,C)=>Z>=c.info.bounds[0]&&C>=c.info.bounds[1]&&Z<=c.info.bounds[2]&&C<=c.info.bounds[3],I1={...c,info:{...c.info,labels:[...c.info.labels,...T.info.labels]},height:(Z,C)=>P1(Z,C)?c.height(Z,C):T.height(Z,C),set:(Z,C)=>{c.set(Z,C),T.set(Z,C)}};for(let Z of s)if(!_.has(Z.id))_.set(Z.id,{...Z,campus:"thu"});for(let Z of v){let C=_.get(Z.id);_.set(Z.id,{...C,...Z,name:Z.guide?Z.name:C?.name||Z.name,aliases:[...new Set([...Z.aliases||[],Z.name,C?.name].filter(Boolean))]})}K6(_),_.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let i1={...Q6,...X6(N1)};N1.models=N1.models.filter((Z)=>!i1[Z.id]);for(let Z of Object.keys(i1))_.delete(Z);for(let[Z,C]of[[N1,c],[g1,T]])for(let p of Z.models){let B1=C.info.offsets[p.id]??C.height(p.origin[0],p.origin[2]);p.origin[1]+=B1,p.bounds[1]+=B1,p.bounds[4]+=B1}try{F=await E8(()=>new m1.WebGLRenderer({canvas:N,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(Z){throw Object.assign(Error("WebGL initialization failed",{cause:Z}),{code:"graphics"})}J6(F.getContext());let Z2=L&&new URLSearchParams(location.search).get("bake")==="1";if(Z2)for(let Z of N3)Object.assign(A2(Z),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(Z2)p3("high","override");F.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let s1=new m1.WebGLRenderTarget(1,1);i0((Z)=>{let C=F.getRenderTarget();F.setRenderTarget(s1);try{return F.compileAsync(Z,z,R)}finally{F.setRenderTarget(C)}});let R=new m1.Scene;R.background=new m1.Color(15197654);let z=new m1.OrthographicCamera(-100,100,100,-100,0.1,1e4),Q=new X0(z,N);function P(Z){Q.mouseButtons.LEFT=Z?m1.MOUSE.ROTATE:m1.MOUSE.PAN,Q.mouseButtons.RIGHT=m1.MOUSE.ROTATE,J("pan-mode").setAttribute("aria-pressed",String(!Z)),J("rotate-mode").setAttribute("aria-pressed",String(Z));let C=L?"拖动平移":Z?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",p=L?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";B.setAttribute("aria-label",(L?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?p:C+"。滚轮缩放。")),$.querySelector(".hint").textContent=C+"　/　滚轮缩放　/　点击建筑定位"}J("pan-mode").onclick=()=>P(!1),J("rotate-mode").onclick=()=>P(!0),P(!1),Q.minPolarAngle=M(25),Q.maxPolarAngle=M(70),Q.screenSpacePanning=!1,Q.enableDamping=!1,Q.rotateSpeed=0.65,Q.zoomSpeed=1.05,Q.zoomToCursor=!0;let f=new Map([...N1.models,...g1.models].map((Z)=>[Z.id,Z]));for(let Z of _.values()){let C=Z.members?.map((p)=>f.get(p)).filter(Boolean);if(C?.length)Z.bounds=[0,1,2].map((p)=>Math.min(...C.map((B1)=>B1.bounds[p]))).concat([3,4,5].map((p)=>Math.max(...C.map((B1)=>B1.bounds[p]))))}for(let Z of N1.models)if(!_.has(Z.id))_.set(Z.id,{id:Z.id,name:"未命名建筑 "+Z.id.split("/").pop(),district:"未命名建筑"});let n=new Intl.Collator("zh-CN",{numeric:!0}),r=new Set(k.places.map((Z)=>Z.id)),$1=new Map;for(let Z of[..._.values()].sort((C,p)=>n.compare(C.name,p.name))){let C=r.has(Z.id)?"校园地标":Z.district||"建筑";if(!$1.has(C)){let p=document.createElement("optgroup");p.label=C,$1.set(C,p)}$1.get(C).append(new Option(Z.name,Z.id))}if($1.has("校园地标"))V.append($1.get("校园地标"));for(let[Z,C]of $1)if(Z!=="校园地标")V.append(C);let u=!1,Z1=null,Q1=0,K1,E1,_1="",F1=!1,q,g,b,h,d,W1,L1=J("place-card"),S1=(Z,C)=>[39.992-C/111034.48,116.304+Z/85403.82];function h1(Z){let C=_.get(Z),p=f.get(Z);if(p)return[p.origin[0],p.origin[2]];if(C?.bounds)return[(C.bounds[0]+C.bounds[3])/2,(C.bounds[2]+C.bounds[5])/2];if(C?.point)return C.point;let B1=B2.anchor(C);return[B1.x,B1.z]}function O1(Z){let C=_.get(Z);if(!C){L1.hidden=!0;return}let p=C.campus==="thu"||(C.district||"").startsWith("清华")?"清华大学":"北京大学",B1=r.has(C.id)?"校园地标":C.district||"建筑";J("place-kicker").textContent=B1.includes("清华")||B1.includes("北大")||B1==="校园地标"?B1+" · "+p:p+" · "+B1,J("place-name").textContent=C.name;let H1=B6(C.name,C.aliases),C1=C.heightNote?"高度 "+C.heightNote:H1.length?"又称 "+H1.join(" · "):"",q1=J("place-note");q1.textContent=C1,q1.hidden=!C1;let[E2,O2]=S1(...h1(Z));L1.dataset.coords=E2.toFixed(5)+", "+O2.toFixed(5);let Q2=J("place-copy");Q2.lastChild.textContent="复制坐标",Q2.title=L1.dataset.coords,L1.hidden=!1}function U1(Z){if(Z===_1&&L1.hidden===!Z)return;if(_1=Z,V.value=Z,O1(Z),Z)y1(Z)}function R1(){try{let Z=JSON.parse(localStorage.getItem("campus-recent-places-v1")||"[]");return Array.isArray(Z)?Z.filter((C)=>typeof C==="string"):[]}catch{return[]}}function y1(Z){try{localStorage.setItem("campus-recent-places-v1",JSON.stringify([Z,...R1().filter((C)=>C!==Z)].slice(0,5)))}catch{}}J("place-close").onclick=()=>{U1(""),e(),a1(),clearTimeout(E1),E1=setTimeout(X8,100)},J("place-locate").onclick=()=>{if(_1)q2(_1)},J("place-sun").onclick=()=>{let Z=J("env-button");if(Z.getAttribute("aria-expanded")!=="true")Z.click()},J("place-copy").onclick=async()=>{let Z=J("place-copy"),C=Z.lastChild;try{await navigator.clipboard.writeText(L1.dataset.coords),C.textContent="已复制"}catch{C.textContent=L1.dataset.coords}clearTimeout(Z._reset),Z._reset=setTimeout(()=>{C.textContent="复制坐标"},1800)},new ResizeObserver(()=>{$.style.setProperty("--place-card-h",(L1.hidden?0:L1.offsetHeight)+"px")}).observe(L1);let j1=new m1.Group;R.add(j1);let k1=f0(F),N2=V0(R,[...c.info.trees,...T.info.trees,...X1.extraTrees||[],...X1.streetTrees||[],...X1.avenueTrees||[]],a1,I1.height,X1.forms,()=>n1.invalidate(),y2.tier==="low"?new Set(X1.streetTrees||[]):new Set,X1.hedges||[]),n1=Q5(R,F,N2,X1,I1.height,a1,()=>{clearTimeout(E1),E1=setTimeout(X8,180)},J,G),d1={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(Z)=>h?.top(Z)},B2=I5(_,f,r,I1,q2,J("pins"),N),w1=()=>200/z.zoom,r1=g0(F,V1,a1),F2=Z6({onLost(){if(delete N.dataset.ready,cancelAnimationFrame(Q1),Q1=0,r1.stop(),y2.source!=="override"){let Z=N3.indexOf(y2.tier);if(Z>0)p3(N3[Z-1],"recovery")}j("context")},onRestored(){delete N.dataset.ready,k1.invalidate(),n1.invalidate(),a1()},onGiveUp:()=>j("graphics")});if(Z2)window.__bake={look:(Z,C,p)=>l1(new m1.Vector3(Z,0,C),45,30,p),ready:()=>F1&&Boolean(N.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:F,scene:R,camera:z,controls:Q,env:n1,frames:k1,drawScene:(Z)=>C2(Z),render:()=>t2(),motion:(Z)=>{k2=Z}};for(let Z of["input","change"])$.addEventListener(Z,()=>k1.invalidate(),!0);function C2(Z){let C=w1(),p=C>900,{farDetail:B1}=A2(),H1=p&&(B1===0||C>1500&&B1<2),C1=!H1?1:B1===0&&C>1500?4:2;c.merge(p,C1),T.merge(p,C1),N2.coarse(H1),b?.setWide(p),W1?.setWide(p),q?.setWide(p),g?.setWide(p),n1.focus(Q.target,z);let q1=C>=350;if(q1)q?.shadowPass(!0),g?.shadowPass(!0);try{n1.renderShadow()}finally{if(q1)q?.shadowPass(!1),g?.shadowPass(!1)}F.render(R,Z)}function v2(){if(F1&&u&&G()&&!Q1)Q1=requestAnimationFrame(t2)}let g8=0,j2=[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")],z2=new Uint8Array(4096);function i2(){let Z=F.getContext();if(!Z||F.getRenderTarget())return;let C=N.getBoundingClientRect(),p=F.getPixelRatio();for(let B1 of j2){let H1=B1.getBoundingClientRect();if(!H1.width||H1.bottom<C.top||H1.top>C.bottom||H1.right<C.left||H1.left>C.right)continue;let C1=Math.min(32,Math.max(1,Math.round(H1.width*p))),q1=Math.min(32,Math.max(1,Math.round(H1.height*p))),E2=Math.round((H1.left-C.left+H1.width/2)*p-C1/2),O2=Math.round((C.bottom-H1.bottom+H1.height/2)*p-q1/2);try{Z.readPixels(Math.max(0,E2),Math.max(0,O2),C1,q1,Z.RGBA,Z.UNSIGNED_BYTE,z2)}catch{return}let Q2=0,K2=0,e1=0;for(let $8=0;$8<C1*q1*4;$8+=16){let j8=(z2[$8]*0.299+z2[$8+1]*0.587+z2[$8+2]*0.114)/255;Q2+=j8,K2+=j8*j8,e1++}let p2=Q2/e1,d2=Math.sqrt(Math.max(0,K2/e1-p2*p2)),f2=p2<0.64&&(p2>0.1||d2>0.06);if(window.__orbit)(window.__orbit.chrome??={})[B1.className.split(" ")[0]]={mean:+p2.toFixed(3),sd:+d2.toFixed(3),dense:f2};if(B1.dataset.backdrop==="dense"!==f2)if(f2)B1.dataset.backdrop="dense";else delete B1.dataset.backdrop}}function a1(){k1.invalidate(),v2()}a1.damage=(Z)=>{k1.damage(Z),v2()};function t2(){if(Q1=0,!G())return;if(!F2.canDraw(F.getContext()))return;let Z=c.thematic,C=A2(),p=F1&&!Z2&&y2.tier!=="low"&&Z.envPhysical.value&&Z.water.value&&Z.envIce.value<0.5&&w1()<850&&r1.eligible(z)?1-m1.MathUtils.smoothstep(w1(),600,850):0,B1=k1.capture(z,(Q2)=>{I1.set("waterMask",!0),G1.envHeightMask.value=1;try{C2(Q2)}finally{I1.set("waterMask",!1),G1.envHeightMask.value=0}},1,C.msaa,p>0),H1=performance.now();if(r1.present(z,B1,p),d1.center=Q.target,B2.render(z,B,w1(),_1,d1),!k2&&H1-g8>280)g8=H1,i2();if(!N.dataset.ready)N.dataset.ready="true",E.textContent="",K?.(!0),o0();if(d1.coordinates){let{x:Q2,z:K2}=Q.target,[e1,p2,d2,f2]=T.info.bounds,$8=Q2>=e1&&Q2<=d2&&K2>=p2&&K2<=f2;J("ground-readout").textContent=(116.304+Q2/85403.82).toFixed(5)+"° E　"+(39.992-K2/111034.48).toFixed(5)+"° N"+($8?"　地形约 "+(I1.height(Q2,K2)+I1.info.datum).toFixed(1)+" m":"")}let C1=W(Q.getAzimuthalAngle()),q1=90-W(Q.getPolarAngle()),E2=W(Math.atan2(Math.sin(M(C1)),Math.sin(M(q1))*Math.cos(M(C1))));J("north").style.transform="rotate("+E2+"deg)";{let Q2=J("angle"),K2=Math.round(q1)+"°";if(Q2.value!==K2)Q2.value=K2,Q2.setAttribute("aria-label","俯角 "+K2),Q2.title="俯角 "+K2+"（视线与地面的夹角）"}let O2=L?"":(0.12+0.88*m1.MathUtils.smoothstep(w1(),220,1500)).toFixed(2);if(D&&D.style.opacity!==O2)D.style.opacity=O2;N.dataset.azimuth=C1.toFixed(2),N.dataset.pitch=q1.toFixed(2),N.dataset.span=w1().toFixed(2)}let k2=!1,u2;function R2(){if(!F1||!u||!G()||K1)return;K1=setTimeout(()=>{if(K1=0,!G())return;z.updateMatrixWorld();let Z=w1()/Math.max(1,U.clientHeight),C=(U.clientWidth+U.clientHeight)*Z;for(let p of[c,T])p.detail(Z,Q.target,C);b?.detail(Z),q?.update(z,U,w1(),_1),g?.update(z,U,w1(),_1),h?.update(z,U,w1()),N2.update(Q.target,w1(),{azimuth:Q.getAzimuthalAngle(),pitch:Math.PI/2-Q.getPolarAngle(),aspect:z.right/z.top}),d?.update(Q.target,w1())},k2?150:85)}function X8(){if(!G())return;let Z=new URLSearchParams;if(n1.write(Z),_1)Z.set("place",_1);if(y2.source==="override")Z.set("quality",y2.tier);Z.set("at",[Q.target.x,Q.target.y,Q.target.z].map((p)=>p.toFixed(1)).join(",")),Z.set("orbit",[W(Q.getAzimuthalAngle()),90-W(Q.getPolarAngle()),w1()].map((p)=>p.toFixed(1)).join(",")),history.replaceState(null,"","#"+Z),X?.();let C=J("pixel-link");if(C.setAttribute("data-camera-link",""),C.href="index.html?pixel=1#"+Z,J("atlas-link").href="pixel.html#"+Z,L)$.querySelector("nav [data-resume=orbit]").href="index.html#"+Z}function e(){if(Z1)Z1=null,N2.cut(null)}function D1(){if(Z1&&(_1!==Z1.id||w1()>320||Math.hypot(Q.target.x-Z1.tx,Q.target.z-Z1.tz)>45))e();x0(z,Q,T.info.bounds),v2(),R2(),clearTimeout(E1),E1=setTimeout(X8,220)}Q.addEventListener("change",D1);function l1(Z,C,p,B1,H1=20){Q.maxPolarAngle=M(90-H1);let C1=M(L?45:C),q1=M(L?30:Y(p,H1,65)),E2=3600;Q.target.copy(Z),z.position.set(Z.x+E2*Math.sin(C1)*Math.cos(q1),Z.y+E2*Math.sin(q1),Z.z+E2*Math.cos(C1)*Math.cos(q1)),z.zoom=Y(200/B1,Q.minZoom,Q.maxZoom),z.updateProjectionMatrix(),Q.update(),D1()}let o1=new m1.Vector2;function V2(){if(!G())return;let{clientWidth:Z,clientHeight:C}=U,p=Z/C;z.left=-100*p,z.right=100*p,z.top=100,z.bottom=-100,Q.minZoom=200/Math.max(5700,6000/p),Q.maxZoom=50;let B1=A2(),H1=L?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,B1.maxDpr,Math.sqrt(B1.pixelBudget/(Z*C)));N.style.imageRendering=L?"pixelated":"auto";let C1=F.getSize(o1);if(F.getPixelRatio()!==H1||C1.x!==Z||C1.y!==C)F.setPixelRatio(H1),F.setSize(Z,C,!1);k1.invalidate(),z.updateProjectionMatrix(),D1()}Q.addEventListener("start",()=>{if(clearTimeout(u2),k2)return;k2=!0,$.classList.add("manipulating"),h?.motion(!0)}),Q.addEventListener("end",()=>{clearTimeout(u2),u2=setTimeout(()=>{if(k2=!1,$.classList.remove("manipulating"),h?.motion(!1),!G())return;R2(),v2()},360)});let X2=null,W2=null,t1=null,w2=()=>{return X2??=[...c.info.trees,...T.info.trees,...X1.extraTrees||[],...X1.streetTrees||[],...X1.avenueTrees||[]].map(([,Z,C,p])=>{let B1=I1.height(Z,C);return[Z,C,B1+8.3*p,B1+2.6*p,3.4*p]}),W2??=X3.flatMap((Z)=>Z.replaces.map((C)=>f.get(C)).filter(Boolean).map((C)=>({id:C.id,bounds:C.bounds}))),{boxes:W2,trees:X2}},Q8=null,K8=null;function _8(Z){if(Q8)return Q8[Z]||null;K8??=S2("data/building-fronts.json").then((C)=>{if(Q8=C,t1&&_1===t1.id&&t1.view?.equals(z.position)&&z.zoom===t1.zoom)q2(t1.id)},()=>{Q8={}});return}function C8(Z,C,p){if(!C||B.clientWidth>=B.clientHeight)return{};if(Z)return Z.roof?{roof:Z.roof,over:0,...Z.near?{least:Z.near}:{}}:{};return p<=I0+1?{roof:0.25,over:0.2}:{}}function q2(Z){if(Z==="thu/avenue"){I("avenue");return}let C=_.get(Z),p=C?.bounds?C.members.map((M8)=>f.get(M8)).filter(Boolean):null,B1=f.get(Z)||(p?{bounds:C.bounds}:null);if(!C)return;U1(Z),t1=null,e();let H1=X3.find((M8)=>M8.place===Z&&M8.at),C1,q1;if(B1)q1=B1.bounds,C1=p?new m1.Vector3((q1[0]+q1[3])/2,q1[1],(q1[2]+q1[5])/2):new m1.Vector3(...B1.origin);else if(H1){let[M8,L8]=H1.at,b8=I1.height(M8,L8),V8=H1.radius;C1=new m1.Vector3(M8,b8+1,L8),q1=[M8-V8*0.7,b8,L8-V8*0.7,M8+V8*0.7,b8+Math.max(3,Math.min(10,V8*0.6)),L8+V8*0.7]}else C1=B2.anchor(C),q1=[C1.x-3,C1.y-0.5,C1.z-3,C1.x+3,C1.y+3,C1.z+3];let E2=Math.max(0.95,B.clientWidth/B.clientHeight),O2=Math.hypot(q1[3]-q1[0],q1[5]-q1[2]),Q2=q1[4]-q1[1],K2=Math.max(22,1.24*O2/E2,1.2*(O2*0.48+Q2*0.85));if(!B1&&!H1)K2=Z==="relation/21716245"?320:135;let e1=H0(Z)||(p?.length?H0(p[0].id):null);if(e1?.phone&&B.clientWidth<B.clientHeight)e1={...e1,...e1.phone};let p2=!e1&&B1&&!p?_8(Z):null,d2=e1?e1.azimuth:p2?p2[2]:B1||H1?0:W(Q.getAzimuthalAngle()),f2=e1?e1.tilt:B1||H1?I0:Math.min(45,90-W(Q.getPolarAngle())),$8=e1?.look||e1?.front||(p2?p2.slice(0,2):null);if(e1)K2=Math.max(K2,30);if(e1?.extent)K2=e1.extent;let j8=C1;if((B1||H1)&&!L){let M8=[q?.surfaces(),g?.surfaces()].filter(Boolean);t1=M8.length<2||p2===void 0?{id:Z}:null;let L8=o5({meshes:M8,...w2()},(q1[0]+q1[3])/2,(q1[2]+q1[5])/2,Math.min(260,Math.max(90,K2*1.6)),new Set([Z,...(p||[]).map((v8)=>v8.id)])),b8=!!(e1||p2);if(!b8&&B1)d2=(q1[3]-q1[0]>=q1[5]-q1[2]?[0,180]:[-90,90]).map((z8)=>[z8,U3(L8,q1,z8,f2,!1)+(z8===0||z8===-90?0:0.04)]).sort((z8,Y3)=>z8[1]-Y3[1])[0][0];let V8=e1?.tilt<y3,m8=V8?{azimuth:d2,pitch:Math.max(U0,f2)}:i5(L8,q1,d2,Y(f2,y3,f3),{turn:!0,maxPitch:f3,turnLimit:e1?30:b8?45:90,trees:!b8,entrance:$8});if(Math.abs(m8.azimuth-d2)>20)$8=null;d2=m8.azimuth,f2=m8.pitch;let U8=s8(),r2=s5(q1,d2,f2,{entrance:$8,aspect:B.clientWidth/B.clientHeight,free:U8.free,shift:(U8.bottom-U8.top)/2/U8.height,extent:e1?.extent||0,least:e1?30:22,low:e1?.low,wall:e1?.wall,...C8(e1,B1&&!p,f2)});if(window.__orbit)window.__orbit.focus={id:Z,azimuth:d2,pitch:f2,...r2};K2=r2.extent,j8=new m1.Vector3(...r2.target);let K3=e1?.look?e1.front:r2.entrance;d1.focusPin=e1?.front?{id:Z,pt:new m1.Vector3(K3[0],q1[4]+1.3,K3[1])}:null;let E3=U3(L8,q1,d2,f2,!0,r2.entrance);if(V8||E3-U3(L8,q1,d2,f2,!1,r2.entrance)>0.05){let v8=M(d2);Z1={id:Z,x:r2.entrance[0],z:r2.entrance[1],dx:Math.sin(v8),dz:Math.cos(v8),r:V8?Y(0.45*r2.extent*B.clientWidth/B.clientHeight,4,40):Y(0.3*r2.width,4,14),tx:r2.target[0],tz:r2.target[2],...V8?{back:6}:{},length:Y((V8?20:16)/Math.tan(M(f2)),25,V8?80:60)},N2.cut(Z1)}}if(l1(j8,d2,f2,K2,Math.min(y3,f2)),t1)t1.view=z.position.clone(),t1.zoom=z.zoom}let D8=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],x2=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],N8=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],y8=()=>B.clientWidth<B.clientHeight||B.clientHeight<600;function s8(){let Z=B.getBoundingClientRect(),C=0,p=0;for(let B1 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let H1=B1.getBoundingClientRect();if(!H1.height||H1.bottom<Z.top||H1.top>Z.bottom)continue;if((H1.top+H1.bottom)/2-Z.top<Z.height/2){if(!B1.matches(".location")||y8()&&H1.width>0.35*Z.width)C=Math.max(C,H1.bottom-Z.top)}else p=Math.max(p,Z.bottom-H1.top)}if(!L1.hidden){let B1=L1.getBoundingClientRect(),H1=parseFloat(getComputedStyle(L1).translate.split(" ")[1])||0;if(B1.height&&B1.width>0.5*Z.width)p=Math.max(p,Z.bottom-(B1.top-H1)+10)}return{height:Z.height,top:C,bottom:p,free:Y((Z.height-C-p)/Z.height,0.45,1)}}function R8(Z,{pitch:C,from:p,to:B1,prefer:H1,side:C1,cost:q1,depth:E2=1.06}){let O2=B.clientWidth/B.clientHeight,Q2=M(C),K2=null,{height:e1,top:p2,bottom:d2,free:f2}=s8();for(let m8=p;m8<=B1;m8+=5){let U8=M(m8),r2=[Math.sin(U8)*Math.cos(Q2),Math.sin(Q2),Math.cos(U8)*Math.cos(Q2)],K3=[Math.cos(U8),-Math.sin(U8)],E3=[r2[1]*-Math.sin(U8),r2[2]*Math.cos(U8)-r2[0]*-Math.sin(U8),-r2[1]*Math.cos(U8)],v8=1/0,z8=-1/0,Y3=1/0,F3=-1/0;for(let[C0,R0]of Z){let q0=C0*K3[0]+R0*K3[1],T0=C0*E3[0]+R0*E3[2];v8=Math.min(v8,q0),z8=Math.max(z8,q0),Y3=Math.min(Y3,T0),F3=Math.max(F3,T0)}let F0=Math.max((F3-Y3)*E2/f2,(z8-v8)*C1/O2),O0=F0*(1+q1*Math.abs(m8-H1));if(!K2||O0<K2.cost)K2={a:m8,cost:O0,extent:F0,cx:(v8+z8)/2,cy:(Y3+F3)/2,xs:K3,up:E3}}let{xs:$8,up:j8,cx:M8}=K2,L8=K2.cy+(p2-d2)/2/e1*K2.extent,b8=$8[0]*j8[2]-$8[1]*j8[0],V8=new m1.Vector3((M8*j8[2]-$8[1]*L8)/b8,0,($8[0]*L8-M8*j8[0])/b8);l1(V8,K2.a,C,K2.extent)}function G8(){if(U1(""),y8()){R8([...x2,...N8],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let Z=B.clientWidth/B.clientHeight;R8(D8,{pitch:59,from:-40,to:50,prefer:10,side:Z<1?1.1:1.04,cost:Z<1?0.001:0.003})}function r8(){let Z=new URLSearchParams(location.hash.slice(1)),C=i1[Z.get("place")]||Z.get("place"),p=$6(location.hash);if(p)p3(p,"override"),y2.source="override";if(Z.get("detail")==="lean"||Z.get("detail")==="full")e5(Z.get("detail")==="lean");n1.restore(Z);let B1=Z.get("at")?.split(",").map(Number),H1=Z.get("orbit")?.split(",").map(Number);if(B1?.length===3&&H1?.length===3&&[...B1,...H1].every(Number.isFinite)&&H1[2]>0){U1(_.has(C)?C:""),l1(new m1.Vector3(Y(B1[0],T.info.bounds[0],T.info.bounds[2]),Y(B1[1],-10,100),Y(B1[2],T.info.bounds[1],T.info.bounds[3])),H1[0],H1[1],H1[2],Y(H1[1],U0,20));return}if(Z.get("view")==="avenue"){I("avenue");return}if(Z.get("view")==="thu"){I("thu");return}if(Z.get("view")==="pku"){I("pku");return}if(Z.get("view")==="all"){G8();return}if(_.has(C)){q2(C);return}G8()}function I(Z){if(U1(""),Z==="all"){G8();return}if(Z==="avenue"){l1(new m1.Vector3(575,0,-950),0,64,Math.max(3470,850*B.clientHeight/B.clientWidth));return}if(y8()){let C=B.clientWidth<B.clientHeight;if(Z==="thu")R8(N8,{pitch:55,from:-25,to:25,prefer:10,side:C?0.92:1.06,cost:0.002});else R8(x2,{pitch:C?60:55,from:-10,to:40,prefer:20,side:C?0.8:1.1,cost:0.002});return}if(Z==="thu")l1(new m1.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*B.clientHeight/B.clientWidth));else l1(new m1.Vector3(-130,0,0),38,53,Math.max(1680,2540*B.clientHeight/B.clientWidth))}J("campus-view").onchange=(Z)=>{I(Z.target.value),Z.target.value=""},c.onChange(a1),T.onChange(a1),R.add(c.mesh,T.mesh);let y=0;function m(){if(y++,H?.(y===2?96:85,y===2?"正在绘制首帧":"正在组装校园建筑"),y===2){if(n1.invalidate(),F1=!0,t1&&_1===t1.id&&t1.view?.equals(z.position)&&z.zoom===t1.zoom)q2(t1.id)}R2(),a1()}if(q=G0(j1,a,a1,m,j,c.thematic,"art/3d/",G,(Z)=>_.get(Z)?.name),g=G0(j1,J1,a1,m,j,T.thematic,"art/tsinghua/",G,(Z)=>_.get(Z)?.name),h=u5(j1,[{campus:"pku",models:N1.models,architecture:q},{campus:"thu",models:g1.models,architecture:g}],I1.height,a1,()=>n1.invalidate()),d=t5(R,[{campus:"pku",architecture:q},{campus:"thu",architecture:g}],I1.height,a1),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:q,thuArchitecture:g,landmarks:h,streetLife:d,scene:R,camera:z};b=U5(R,c,a1,I1.height,A1);let Y1=a0();W1=t0(R,T,Y1,a1),Promise.allSettled([A1.heavy,Y1,N2.loaded]).then(l0);let T1,f1=new Promise((Z)=>{T1=Z});Promise.all([C3,f1]).then(()=>{let Z=[q,g].filter((C)=>C.inView(z)).map((C)=>C.requestAppearance());return Promise.allSettled(Z)}).then(c0),H?.(74,"正在组装校园建筑");{let Z=new m1.WebGLRenderTarget(1,1);F.setRenderTarget(Z),F.compileAsync(R,z).catch(()=>{}).finally(()=>Z.dispose()),F.setRenderTarget(null)}let b1=J("zone-legend"),$2=J("zone-list"),p1=[[c,b.data.districts],[T,T.info.districts]].flatMap(([Z,C])=>C.map((p,B1)=>{let H1=[1,3,5].map((q1)=>parseInt(p.color.slice(q1,q1+2),16)/255);Z.thematic.zoneColors.value[B1].set(...H1);let C1=document.createElement("button");return C1.type="button",C1.textContent=p.name,C1.style.setProperty("--zone",p.color),$2.append(C1),C1.setAttribute("aria-pressed","false"),C1.onclick=()=>{$2.querySelectorAll("button").forEach((e1)=>e1.setAttribute("aria-pressed",String(e1===C1))),c.set("activeZone",-1),T.set("activeZone",-1),Z.set("activeZone",B1+1),U1("");let[q1,E2,O2,Q2]=p.bounds,K2=new m1.Vector3((q1+O2)/2,I1.height(...p.center),(E2+Q2)/2);l1(K2,0,64,Math.max((O2-q1)*B.clientHeight/B.clientWidth,Q2-E2)*1.28+35)},{name:p.name,pt:new m1.Vector3(p.center[0],I1.height(...p.center)+2,p.center[1])}}));function J2(){I1.set("activeZone",0),$2.querySelectorAll("button").forEach((Z)=>Z.setAttribute("aria-pressed","false")),G8()}J("drive-arrows").onchange=(Z)=>{b.guide.visible=Z.target.checked,W1.guide.visible=Z.target.checked,a1()},J("zone-all").onclick=J2,J("districts").onchange=(Z)=>{let C=Z.target.checked;if(b1.hidden=!C,I1.set("districtView",C),d1.zones=C?p1:null,C)J2();T8(),a1()};let U2=new m1.BufferGeometry,I2=[];for(let[Z,C]of i.points)I2.push(Z,I1.height(Z,C)+0.15,C);U2.setAttribute("position",new m1.Float32BufferAttribute(I2,3));let Y2=new m1.Points(U2,new m1.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));Y2.visible=!1,Y2.renderOrder=3,R.add(Y2),new ResizeObserver(()=>{O(),V2()}).observe(B),o2(()=>{V2(),R2(),a1()});function e2(Z,C=0){l1(Q.target.clone(),W(Q.getAzimuthalAngle())+Z,90-W(Q.getPolarAngle())+C,w1(),90-W(Q.maxPolarAngle))}function q8(Z){z.zoom=Y(z.zoom*Z,Q.minZoom,Q.maxZoom),z.updateProjectionMatrix(),Q.update(),D1()}V.onchange=()=>{let Z=V.value;if(J("find-place").value)J("find-place").value="",Q3();Z?q2(Z):G8()},J("fit").onclick=G8,J("north").onclick=()=>e2(-W(Q.getAzimuthalAngle())),J("plus").onclick=()=>q8(1.35),J("minus").onclick=()=>q8(0.7407407407407407),J("turn-left").onclick=()=>e2(-45),J("turn-right").onclick=()=>e2(45);let M2=J("map-layers"),s2=J("layers-button"),Y8;function u8(Z){if(S3(M2,s2,Z),!Z)return;let C=_.get(_1),p=J("place-evidence");if(p.replaceChildren(),!C?.source)return;Y8??=fetch("data/appearance-references.json").then((B1)=>{if(!B1.ok)throw Error(B1.status);return B1.json()}).catch(()=>{return Y8=null,{}}),Y8.then((B1)=>{let H1=B1[C.id];if(!H1||_1!==C.id||M2.hidden||!p.isConnected)return;let C1=document.createElement("p");if(C1.textContent=H1.note+" ",H1.url){let q1=document.createElement("a");q1.href=H1.url,q1.target="_blank",q1.rel="noreferrer",q1.textContent="复核资料",C1.append(q1)}p.querySelector("[data-appearance]")?.remove(),C1.dataset.appearance="",p.append(C1)}),p.append(document.createTextNode(C.name+(C.heightNote?" · "+C.heightNote:"")+"。"+(C.formNote||"")+" "));for(let[B1,H1]of[[C.source,"位置来源"],[C.guide,C.heightNote?"标高依据":"校方导览"],[C.formSource,"立面资料"]]){if(!B1||!/^https?:/.test(B1))continue;let C1=document.createElement("a");C1.href=B1,C1.target="_blank",C1.rel="noreferrer",C1.textContent=H1,p.append(C1," ")}}s2.onclick=()=>u8(s2.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(Z)=>{if(!M2.hidden&&!M2.contains(Z.target)&&!s2.contains(Z.target)&&!(T3()&&Z.target.closest("#orbit-canvas,#pins"))&&!Z.target.closest(".zoom,.orientation"))u8(!1)}),s2.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")u8(!1)}),M2.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")u8(!1),s2.focus()});function T8(){let Z=Number(J("basemap").value),C=Z===0,p=C&&!d1.contours;J("terrain-note").hidden=!d1.contours,d1.flat=!p,n1.physical(p&&!J("districts").checked&&!M2.querySelector("[data-layer=canopyHeights]").checked&&!M2.querySelector("[data-layer=compareWater]").checked),I1.set("baseline",Z),j1.visible=p;let B1=M2.querySelector("[data-layer=roads]").checked;if(b.roads.visible=C&&B1,W1.roads.visible=p&&B1,b.sports.visible=C,W1.sports.visible=p,N2.group.visible=p&&J("trees").checked,J("trees").disabled=!p,J("outline-control").hidden=C,J("baseline-credit").hidden=C,J("raster-credit").hidden=C,J("raster-credit").textContent=Z===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",Z===3)J("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(Z===1)J("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(Z===2)J("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";a1()}J("source-photo").addEventListener("click",()=>{let{x:Z,z:C}=Q.target,p=Math.max(55,Math.min(650,w1()*0.54)),B1=[116.304+(Z-p)/85403.82,39.992-(C+p)/111034.48,116.304+(Z+p)/85403.82,39.992-(C-p)/111034.48],H1=new URLSearchParams({bbox:B1.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});J("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+H1}),J("imagery-link").addEventListener("click",()=>{let{x:Z,z:C}=Q.target,p=new URL("https://www.arcgis.com/apps/mapviewer/index.html");p.search=new URLSearchParams({basemap:"satellite",center:[116.304+Z/85403.82,39.992-C/111034.48].map((B1)=>B1.toFixed(6)).join(","),level:"18"}),J("imagery-link").href=p.href}),J("basemap").onchange=T8,J("outlines").onchange=(Z)=>{I1.set("outlines",Z.target.checked),a1()},J("trees").onchange=T8,J("name-density").onchange=(Z)=>{d1.density=Z.target.value,a1()},J("history-trees").onchange=(Z)=>{Y2.visible=Z.target.checked,J("history-legend").hidden=!Y2.visible,a1()},J("coordinates").onchange=(Z)=>{d1.coordinates=Z.target.checked,J("ground-readout").hidden=!Z.target.checked,J("map-centre").hidden=!Z.target.checked,a1()},J("laser-points").onchange=(Z)=>{d1.laser=Z.target.checked,a1()};for(let Z of M2.querySelectorAll("[data-layer]"))Z.onchange=()=>{let C=Z.dataset.layer;if(I1.set(C,Z.checked),C==="roads")b.roads.visible=Z.checked&&Number(J("basemap").value)===0,W1.roads.visible=b.roads.visible&&!d1.contours;if(C==="contours")d1.contours=Z.checked,J("height-legend").hidden=!Z.checked,T8();if(C==="canopyHeights"||C==="compareWater")T8();if(C==="canopyHeights")J("canopy-legend").hidden=!Z.checked;if(C==="compareWater")J("water-legend").hidden=!Z.checked;a1()};J("contour-step").onchange=(Z)=>{d1.interval=Number(Z.target.value),I1.set("interval",d1.interval),M2.querySelector("[data-layer=contours]").checked=!0,I1.set("contours",!0),d1.contours=!0,J("height-legend").hidden=!1,T8(),a1()};let h2=J("find-place"),z1=[...V.options].filter((Z)=>Z.value),H2=new Map(z1.map((Z)=>[Z.value,Z])),B8=(Z)=>!!X3.find((C)=>C.place===Z||C.replaces.includes(Z)||C.clip?.model===Z)||!!_.get(Z)?.members?.some((C)=>X3.some((p)=>p.replaces.includes(C))),h8=Y6(z1.map((Z)=>_.get(Z.value)||{id:Z.value,name:Z.textContent}),{landmark:B8,featured:(Z)=>r.has(Z.id)||!!Z.major,locate:(Z)=>{let C=f.get(Z.id),p=C?C.origin:B2.anchor(Z);return C?[p[0],p[2]]:[p.x,p.z]}}),c2=(Z,C,p)=>{let B1=!1;for(let H1=0,C1=Z.length-1;H1<Z.length;C1=H1++){let[q1,E2]=Z[H1],[O2,Q2]=Z[C1];if(E2>p!==Q2>p&&C<(O2-q1)*(p-E2)/(Q2-E2)+q1)B1=!B1}return B1},p8=()=>{let{x:Z,z:C}=Q.target;return{campus:c2(N8,Z,C)?"thu":"pku",at:[Z,C]}},a8={thu:"清华",pku:"北大"},S8=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),g2=J("place-matches"),m3=new Map(z1.map((Z)=>[Z,Z.parentElement])),P3=!1;function A0(Z){if(!Z)return;if(h2.value="",g2.hidden=!0,Q3(),q2(Z.value),h2.blur(),g2.contains(document.activeElement))B.focus({preventScroll:!0})}function Q3(){let Z=h2.value.trim().toLowerCase(),C=p8(),p=Z?h8(Z,C).map((H1)=>H2.get(H1.id)):z1,B1=Z?[]:R1().map((H1)=>H2.get(H1)).filter(Boolean);if(!g2.hidden)g2.hidden=!Z&&!B1.length;if((Z||B1.length)&&document.activeElement===h2){g2.replaceChildren();let H1=new Map;if(!Z)H1.set("最近",B1);for(let C1 of Z?p.slice(0,8):[]){let q1=_.get(C1.value)?.campus==="thu"?"thu":"pku",E2=m3.get(C1).label,O2=q1===C.campus||E2.includes(a8[q1])?E2:E2+" · "+a8[q1];if(!H1.has(O2))H1.set(O2,[]);H1.get(O2).push(C1)}for(let[C1,q1]of H1){let E2=document.createElement("div");E2.className="match-section",E2.setAttribute("role","presentation"),E2.textContent=C1,g2.append(E2);for(let O2 of q1){let Q2=document.createElement("button");Q2.type="button",Q2.title=O2.textContent,Q2.setAttribute("aria-label",O2.textContent+"，"+C1);let K2=document.createElement("i"),e1=document.createElement("span"),p2=document.createElement("b");K2.className="match-glyph",K2.setAttribute("aria-hidden","true"),K2.innerHTML=b0(O2.textContent,m3.get(O2).label),p2.textContent=O2.textContent,e1.append(p2),Q2.append(K2,e1),Q2.onclick=()=>A0(O2),g2.append(Q2)}}if(Z&&!p.length){let C1=document.createElement("p");C1.textContent="没有匹配的地点",g2.append(C1)}if(!S8.matches){let C1=h2.closest(".location");g2.style.top=C1.offsetTop+C1.offsetHeight+8+"px",g2.style.left=C1.offsetLeft+"px",g2.style.width=Math.max(C1.offsetWidth,340)+"px"}g2.hidden=!1}if(!S8.matches||P3){if(Z||P3){for(let H1 of $1.values())H1.replaceChildren();for(let H1 of S8.matches?z1:p)m3.get(H1).append(H1)}P3=!!Z&&!S8.matches,V.options[0].textContent=Z&&!p.length?"没有匹配的地点":"浏览校园",V.value=P3?"":_1}return p[0]}function _0(){if(S8.matches&&document.activeElement===h2)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",_0),h2.onfocus=()=>{_0(),Q3()},h2.oninput=Q3,h2.onkeydown=(Z)=>{if(Z.isComposing)return;if(Z.key==="Enter")A0(Q3()),Z.preventDefault();if(Z.key==="ArrowDown"&&!g2.hidden)Z.preventDefault(),g2.querySelector("button")?.focus();if(Z.key==="Escape")g2.hidden=!0,h2.blur()};let L0=(Z)=>{if(!g2.contains(Z.relatedTarget)&&Z.relatedTarget!==h2)g2.hidden=!0};h2.addEventListener("focusout",L0),g2.addEventListener("focusout",L0),g2.onkeydown=(Z)=>{if(Z.key==="Escape"){h2.focus(),g2.hidden=!0;return}if(Z.key==="ArrowDown"||Z.key==="ArrowUp"){Z.preventDefault();let C=[...g2.querySelectorAll("button")],p=C.indexOf(Z.target);(Z.key==="ArrowDown"?C[p+1]:C[p-1]||h2)?.focus()}},S8.addEventListener("change",()=>{g2.hidden=!0,Q3()});let l8=null;N.addEventListener("pointerdown",(Z)=>{l8=Z.isPrimary&&Z.button===0&&!Z.shiftKey?[Z.clientX,Z.clientY]:null}),N.addEventListener("pointercancel",()=>l8=null),N.addEventListener("pointermove",(Z)=>{if(l8&&Math.hypot(l8[0]-Z.clientX,l8[1]-Z.clientY)>4)l8=null});function P0(Z,C){if(!F1||!j1.visible)return;let p=N.getBoundingClientRect();S.set((Z-p.left)/p.width*2-1,1-(C-p.top)/p.height*2),A.setFromCamera(S,z);let B1=[q.pick(A),g.pick(A),h.pick(A)].filter(Boolean).sort((H1,C1)=>H1.distance-C1.distance)[0];if(B1)q2(B1.id)}N.addEventListener("pointerup",(Z)=>{if(l8)P0(Z.clientX,Z.clientY);l8=null});let M6=z0(N,{read:()=>({x:Q.target.x,z:Q.target.z,heading:W(Q.getAzimuthalAngle()),pitch:90-W(Q.getPolarAngle()),span:w1()}),apply:(Z)=>l1(new m1.Vector3(Z.x,Q.target.y,Z.z),Z.heading,Z.pitch,Z.span),limits:()=>({min:200/Q.maxZoom,max:200/Q.minZoom}),fixed:()=>L,start:()=>Q.dispatchEvent({type:"start"}),end:()=>Q.dispatchEvent({type:"end"}),pick:P0});return window.addEventListener("keydown",(Z)=>{if(!G()||Z.target.closest?.("select,input,a,button")||Z.ctrlKey||Z.metaKey)return;switch(Z.key){case"ArrowLeft":e2(-10);break;case"ArrowRight":e2(10);break;case"ArrowUp":e2(0,5);break;case"ArrowDown":e2(0,-5);break;case"+":case"=":q8(1.25);break;case"-":q8(0.8);break;case"Home":G8();break;default:return}Z.preventDefault()}),N.addEventListener("webglcontextlost",(Z)=>{Z.preventDefault(),F2.lose()}),N.addEventListener("webglcontextrestored",()=>F2.restore()),{resume(Z){let C=new URLSearchParams(location.search).get("pixel")==="1",p=C&&new URLSearchParams(location.search).get("panel")==="weather"&&(!u||Z);L=C,Q.enableRotate=!L,$.classList.toggle("fixed-projection",L),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",L);for(let H1 of $.querySelectorAll("nav a"))if(H1.dataset.resume===(L?"pixel":"orbit"))H1.setAttribute("aria-current","page");else H1.removeAttribute("aria-current");if(L)P(!1);else P(J("rotate-mode").getAttribute("aria-pressed")==="true");if(J("north").disabled=L,L)document.title="云上校园 · 等距模式";if(n1.resume(),O(),V2(),!u)l1(new m1.Vector3,40,34,320),u=!0,Z=!0;if(Z)r8();if(T1(),p&&J("env-panel").hidden)J("env-button").click();X8(),R2(),a1()},suspend(){if(M6.cancel(),n1.suspend(),k1.release(),r1.release(),clearTimeout(u2),k2=!1,$.classList.remove("manipulating"),h?.motion(!1),clearTimeout(E1),clearTimeout(K1),K1=0,cancelAnimationFrame(Q1),Q1=0,u8(!1),J("env-button").getAttribute("aria-expanded")==="true")J("env-button").click()},flush:X8}}export{j9 as mountOrbit};
