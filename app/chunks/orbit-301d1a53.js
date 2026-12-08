import{a as T8,b as w0,c as $6,d as J6,e as Z6,f as K6,g as X6}from"./app-mnbkwz3q.js";import{ja as k3,ka as B8,la as T2,ma as e5}from"./app-50n7113s.js";import{na as d3,oa as $5,pa as D3,qa as p8,sa as h8,ta as l3}from"./app-9gjb1bpk.js";import{Ha as F3,Ia as e8,Ja as x2,Ka as P2,La as r5,Ma as v3,Na as d2,Oa as a5,Pa as t5,Ra as O3}from"./app-0ak5y1gc.js";import{pc as d}from"./app-rm4gx6y2.js";function R0($,K,Q,H,U){let J=Q.heading*Math.PI/180,I=Q.span/U,B=($-H/2)*I,D=(K-U/2)*I/Math.sin(Q.pitch*Math.PI/180);return[B*Math.cos(J)+D*Math.sin(J),D*Math.cos(J)-B*Math.sin(J)]}function q0([$,K]){let Q=K.x-$.x,H=K.y-$.y;return{x:($.x+K.x)/2,y:($.y+K.y)/2,distance:Math.max(1,Math.hypot(Q,H)),angle:Math.atan2(H,Q)}}function H6($,K,Q){if(Q)return"transform";let[H,U]=K.map((B,D)=>({x:B.x-$[D].x,y:B.y-$[D].y})),J=Math.hypot(H.x+U.x,H.y+U.y)/2,I=Math.hypot(H.x-U.x,H.y-U.y)/2;if(J>=5&&J>I*1.4&&H.x*U.x+H.y*U.y>0)return"orbit";if(I>=5)return"transform";return null}function V6($,K,Q,H,U,J,I,B){let D={...$},V=K[0],N=Q[0];if(Q.length===2){if(V=q0(K),N=q0(Q),H==="orbit")return D.heading-=(N.x-V.x)*0.3,D.pitch=Math.max(20,Math.min(65,$.pitch-(N.y-V.y)*0.22)),D;D.span=Math.min(B.max,Math.max(B.min,$.span*V.distance/N.distance));let W=N.angle-V.angle;if(!U)D.heading+=Math.atan2(Math.sin(W),Math.cos(W))*180/Math.PI}let Y=R0(V.x,V.y,$,J,I),M=R0(N.x,N.y,D,J,I);return D.x+=Y[0]-M[0],D.z+=Y[1]-M[1],D}function T0($,{read:K,apply:Q,limits:H,fixed:U,start:J,end:I,pick:B}){let D=new Map,V=[],N=[],Y=null,M=null,W=0,G=()=>Array.from(D.values());function L(){if(cancelAnimationFrame(W),W=0,!D.size||D.size>2)return;let j=G();if(j.every((R,$1)=>R.x===V[$1].x&&R.y===V[$1].y))return;if(j.length===2){let R=H6(N,j,U());if(R)Y=R,N=j;if(!Y)return}if(j.length===1&&M)return;Q(V6(K(),V,j,Y,U(),$.clientWidth,$.clientHeight,H())),V=j}function A(){V=G(),N=V,Y=null}function k(j){let R=$.getBoundingClientRect();return{x:j.clientX-R.left,y:j.clientY-R.top}}function _(j){if(j.pointerType!=="touch")return;j.stopImmediatePropagation(),L();let R=k(j);if(M=D.size===0?R:null,!D.size)J();D.set(j.pointerId,R),$.setPointerCapture(j.pointerId),A()}function E(j){if(!D.has(j.pointerId))return;j.stopImmediatePropagation();let R=k(j);if(M&&Math.hypot(M.x-R.x,M.y-R.y)>4)M=null;if(D.set(j.pointerId,R),!W)W=requestAnimationFrame(L)}function z(j){if(!D.has(j.pointerId))return;if(j.stopImmediatePropagation(),j.type==="pointerup")E(j);else M=null;if(L(),D.delete(j.pointerId),A(),!D.size){if(I(),M)B(j.clientX,j.clientY)}M=null}function P(){cancelAnimationFrame(W),W=0,M=null;let j=[...D.keys()];D.clear(),A();for(let R of j)if($.hasPointerCapture(R))$.releasePointerCapture(R);if(j.length)I()}for(let[j,R]of Object.entries({pointerdown:_,pointermove:E,pointerup:z,pointercancel:z,lostpointercapture:z}))$.addEventListener(j,R,!0);return window.addEventListener("blur",P),{cancel:P}}import*as q2 from"three";import*as V2 from"three";var j1={envSun:{value:new V2.Vector3(0,1,0)},envBeam:{value:new V2.Vector3(1,1,1)},envSky:{value:new V2.Vector3(0.7,0.7,0.7)},envGround:{value:new V2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new V2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new V2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new V2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new V2.Vector4},envPhenology:{value:new V2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new V2.Vector3},envGlow:{value:new V2.Vector3},envFocus:{value:new V2.Vector3},envEye:{value:new V2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new V2.Matrix4},envTopInfo:{value:new V2.Vector4(640,200,0,0)},envHeightMask:{value:0}},N6=[0.085,0.16,0.33],W6=[0.05,0.06,0.07];function u3($,K){let Q=Math.max($,-3),H=1/(Math.sin(Q*Math.PI/180)+0.15*Math.pow(Q+3.885,-1.253));return N6.map((U,J)=>Math.exp(-(U+W6[J]*(1+4*K))*H))}var S0=($,K,Q)=>{return $=Math.min(1,Math.max(0,($-K)/(Q-K))),$*$*(3-2*$)},h3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function p3({alt:$,cloud:K,rain:Q,snow:H,haze:U,day:J,twilight:I,daylight:B}){let D=(c,x)=>Math.exp(-(((J-c)/x)**2)),V=D(205,60),N=D(15,50)+D(365,50),Y=0.08+0.1*V-0.03*N+0.6*U+0.15*Q,M=u3(60,Y),W=u3(Math.max($,-1),Y).map((c,x)=>(c/M[x])**0.6),G=u3(Math.max($,6),Y).map((c,x)=>(c/M[x])**0.6),L=h3(G),A=[1.42,0.88,0.47],k=1-S0($,-1,7),_=G.map((c,x)=>c/L*(1-k)+A[x]*k),E=S0($,-1,0.6),z=Math.max(h3(W),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),P=0.92+0.06*B,j=_.map((c)=>P*c*z*E*(1-K*0.94)),R=K*I*(0.3+0.08*B-0.07*Q+0.06*H),$1=(0.72-0.14*B*(1-K))*(1-K)+K,r=[(0.46+0.1*I+0.3*B)*$1+R,(0.55+0.09*I+0.255*B)*$1+R*0.97,(0.69+0.03*I+0.22*B)*$1+R*0.9],a=h3(r),o=Math.min(1,Y*0.9+U*0.6);r=r.map((c,x)=>c*(1-o)+a*[1.03,1,0.96][x]*o);let u=r.map((c,x)=>c*[0.7,0.66,0.56][x]+j[x]*0.16*[1,0.96,0.88][x]);return{beam:j,sky:r,ground:u}}function j0($,K,Q){let H=null,U=0,J=new V2.OrthographicCamera;J.layers.set(2);let I=new V2.Color(16777215);return{render(B,D,V){if(U!==V)H?.dispose(),H=new V2.WebGLRenderTarget(V,V,{minFilter:V2.NearestFilter,magFilter:V2.NearestFilter,generateMipmaps:!1}),U=V;let N=new V2.Box3().setFromPoints(D),Y=N.getCenter(new V2.Vector3);J.position.set(Y.x,N.max.y+10,Y.z),J.up.set(0,0,-1),J.lookAt(Y.x,N.min.y,Y.z),J.updateMatrixWorld();let M=Math.max(N.max.x-N.min.x,N.max.z-N.min.z);Object.assign(J,{left:-M/2,right:M/2,top:M/2,bottom:-M/2,near:1,far:N.max.y-N.min.y+20}),J.updateProjectionMatrix(),K.envTopMatrix.value.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),K.envTopInfo.value.set(M,J.far-J.near,0,0);let{background:W,overrideMaterial:G}=B,L=$.getRenderTarget();B.background=I,B.overrideMaterial=Q,$.setRenderTarget(H),$.render(B,J),$.setRenderTarget(L),B.overrideMaterial=G,B.background=W,K.envTop.value=H.texture},dispose(){H?.dispose(),K.envTop.value=null}}}var m2=`
#include <packing>
uniform sampler2D envShadow,envLampMap,envCityMap,envTop;
vec3 citySample(vec3 p){return texture2D(envCityMap,(p.xz-vec2(${T8[0]}.0,${T8[1]}.0))/vec2(${T8[2]-T8[0]}.0,${T8[3]-T8[1]}.0)).rgb;}
uniform float envSpan;
// Neutral pale grey: the city around the campuses is concrete and asphalt, not sand.
vec3 cityInk(vec3 c,bool roads){return vec3(.90,.90,.885)-vec3(.48,.455,.396)*(roads?c.r:0.)*(.50+.50*c.g)*(1.-.25*smoothstep(550.,2200.,envSpan));}
// Inside the campus the city map's open ground is paving, not the cream city plane: road ink
// over a warm granite grey (lit ≈ #A29E96; photographed paving #9C9A94, dry asphalt #8E8B84).
// The granite tone belongs to close views: from ~250 m extent out to the overview the campus
// returns to the map's light ground (groundNear() → 0), so it never reads darker than the city.
float groundNear(){return 1.-smoothstep(250.,700.,envSpan);}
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
float shadowDepthTest(ivec2 at,float z){
  return step(unpackRGBAToDepth(texelFetch(envShadow,clamp(at,ivec2(0),textureSize(envShadow,0)-1),0))+.00015,z);
}
float shadowTaps(vec3 p,bool soft){
  if(envShadowOn<.5)return 1.;
  vec4 q=envShadowMatrix*vec4(p+vec3(0.,.22,0.),1.);
  vec3 uv=q.xyz*.5+.5;
  if(any(lessThan(uv,vec3(0.)))||any(greaterThan(uv,vec3(1.))))return 1.;
  // Filtered depth tests weighted by where the point falls between texel centres. Unweighted
  // taps (four box taps, or eight Poisson taps on the high tier) gave every edge the texel
  // staircase of the map (0.3–1.5 m on the ground) in four or eight grey steps: the stepped,
  // dithered blotches along tree and wall shadows in every close view. Weighted taps run the
  // edge as a smooth line through the texels instead.
  vec2 st=uv.xy*envMapSize-.5;
  float occlusion;
  if(!soft || envTier<1.5){
    // Bilinear: the four nearest texels (same fetch count as the old box taps), a one-texel ramp.
    ivec2 i0=ivec2(floor(st));vec2 f=st-floor(st);
    float a=shadowDepthTest(i0,uv.z),b=shadowDepthTest(i0+ivec2(1,0),uv.z),
          c=shadowDepthTest(i0+ivec2(0,1),uv.z),d=shadowDepthTest(i0+ivec2(1,1),uv.z);
    occlusion=mix(mix(a,b,f.x),mix(c,d,f.x),f.y);
  }else{
    // High tier: quadratic B-spline over 3 × 3 texels, a smooth (C1) two-texel penumbra.
    vec2 c0=floor(st+.5),t=st-c0;
    vec3 wx=vec3(.5*(.5-t.x)*(.5-t.x),.75-t.x*t.x,.5*(.5+t.x)*(.5+t.x)),
         wy=vec3(.5*(.5-t.y)*(.5-t.y),.75-t.y*t.y,.5*(.5+t.y)*(.5+t.y));
    occlusion=0.;
    for(int j=0;j<3;j++)for(int i=0;i<3;i++)occlusion+=wx[i]*wy[j]*shadowDepthTest(ivec2(c0)+ivec2(i-1,j-1),uv.z);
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
  float aerial=away*away*smoothstep(150.,1450.,envSpan)*(.13+.10*envWeather.w);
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
`;function z0($,K,Q){let H=new q2.Scene,U=new q2.Camera,J=new q2.Frustum,I=new q2.Matrix4,B=K.map(([E,z])=>new q2.Box3(new q2.Vector3(E,-12,z),new q2.Vector3(E+64,20,z+64))),D=matchMedia("(prefers-reduced-motion: reduce)"),V={...j1,frame:{value:null},crop:{value:new q2.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new q2.Matrix4},upUV:{value:new q2.Vector2}},N=new q2.Vector4,Y=new q2.ShaderMaterial({uniforms:V,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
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
      }`}),M=new q2.Mesh(new q2.PlaneGeometry(2,2),Y);M.frustumCulled=!1,H.add(M);let W,G;function L(){clearTimeout(W),cancelAnimationFrame(G)}function A(){if(document.hidden||!V.frame.value)return;if(V.seconds.value=performance.now()/1000,$.render(H,U),V.waves.value>0&&!D.matches)W=setTimeout(()=>{G=requestAnimationFrame(A)},40)}function k(E){return E.updateMatrixWorld(),J.setFromProjectionMatrix(I.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse)),B.some((z)=>J.intersectsBox(z))}function _(){if(L(),!document.hidden)Q()}return D.addEventListener("change",_),document.addEventListener("visibilitychange",_),{eligible(E){return!D.matches&&!document.hidden&&k(E)},present(E,z,P){L(),V.frame.value=z.texture,V.crop.value.copy(z.crop),V.waves.value=P,V.toWorld.value.multiplyMatrices(E.matrixWorld,E.projectionMatrixInverse),N.set(0,1,0,0).applyMatrix4(E.matrixWorldInverse).applyMatrix4(E.projectionMatrix),V.upUV.value.set(N.x*0.5,N.y*0.5),A()},stop:L,release(){L(),V.frame.value=null}}}var Y8=($)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+$+"</svg>",D6={gate:Y8('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6a3 3 0 0 1 6 0v6"/><path d="M3 20h18"/>'),library:Y8('<path d="M5 4.5h4.5a2.5 2.5 0 0 1 2.5 2.5v13a2 2 0 0 0-2-2H5z"/><path d="M19 4.5h-4.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h5z"/>'),water:Y8('<path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),food:Y8('<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.2 1.3-3.5 3.7-3.5 7v3H17"/>'),sport:Y8('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/><path d="M6 6c3 2.5 3 9.5 0 12M18 6c-3 2.5-3 9.5 0 12"/>'),home:Y8('<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'),monument:Y8('<path d="M10 3h4l1 13H9z"/><path d="M7 16h10v4H7z"/><path d="M5 20h14"/>'),garden:Y8('<path d="M12 21v-7"/><path d="M12 14c-4 0-6.5-2.8-6.5-6.5C9.5 7.5 12 10 12 14Z"/><path d="M12 14c4 0 6.5-2.8 6.5-6.5-4 0-6.5 2.5-6.5 6.5Z"/>'),hall:Y8('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>'),station:Y8('<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9.5 14h.01M14.5 14h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4"/>'),building:Y8('<path d="M5 20.5V5.5l7-2v17M12 7.5l7 2v11"/><path d="M8 8h1M8 11h1M8 14h1M15 12h1M15 15h1"/><path d="M3 20.5h18"/>'),road:Y8('<path d="M8 3.5 5 20.5M16 3.5l3 17"/><path d="M12 4v2.5M12 10.5v3M12 17.5v3"/>'),pin:Y8('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>')},G6=[["station",/站|地铁|出口/],["road",/路$|街$|大道|道路|胡同/],["gate",/[东西南北]门|校门|门$/],["library",/图书馆|书馆|档案馆|书店/],["water",/湖|池|河|塘|泉|溪|水/],["food",/食堂|餐厅|饭|咖啡|面包|超市|小吃|美食/],["sport",/体育|运动|球场|操场|游泳|田径|健身|网球|篮球|足球/],["home",/宿舍|公寓|斋|学生.*楼|家属|住宅|楼群|园区|里$/],["monument",/像$|碑|塔|钟|亭|雕|石舫|华表|日晷/],["garden",/园$|花园|林|山|岛|草坪/],["hall",/讲堂|礼堂|剧院|博物馆|纪念馆|艺术馆|展览|音乐厅/],["building",/楼|馆|院|中心|所|厅|堂|室|部|系/]];function U6($="",K=""){for(let Q of[$,K])for(let[H,U]of G6)if(U.test(Q))return H;return"pin"}function k0($,K){return D6[U6($,K)]}function g0($,K,Q){let[H,U,J,I]=w0.bounds,B=360,D=K.getAzimuthalAngle(),V=K.getPolarAngle(),N=Math.sin(D),Y=Math.cos(D),M=Math.max(0.1,Math.cos(V)),W=Math.sin(V)/M,G=($.right-$.left)/($.top-$.bottom),L=G*Math.abs(Y)+Math.abs(N)/M,A=G*Math.abs(N)+Math.abs(Y)/M,k=Math.min((J-H-720)/L,(I-U-720)/A),_=Math.min(($.top-$.bottom)/$.zoom,k),E=K.target,z=(c,x,T)=>Math.max(x,Math.min(T,c));E.y=z(E.y,-10,100);let P=_*L/2,j=_*A/2,R=E.y*W*N,$1=E.y*W*Y;E.x=z(E.x,Math.max(Q[0],H+360+P+R),Math.min(Q[2],J-360-P+R)),E.z=z(E.z,Math.max(Q[1],U+360+j+$1),Math.min(Q[3],I-360-j+$1));let r=_*0.65*W+500,a=Math.max(3600,r+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(a).add(E);let o=($.top-$.bottom)/_,u=a+r+400;if(Math.abs($.zoom-o)>0.0000000001||Math.abs($.far-u)>0.001)$.zoom=o,$.far=u,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as K8 from"three";function b0($){let K=new K8.OrthographicCamera,Q=new K8.Matrix4,H=new K8.Matrix4,U=new K8.Vector2,J=new K8.Vector4,I={texture:null,crop:J,drawn:!1},B=new Map,D=null,V="",N=!1,Y=!1,M=[0,0,0,0];function W(G){Q.copy(H).multiply(G.matrixWorld).multiply(G.projectionMatrixInverse);let L=Q.elements;J.set(L[0],L[5],(1+L[12]-L[0])/2,(1+L[13]-L[5])/2)}return{invalidate(){N=!1},get scissored(){return M[2]-M[0]<(D?.width||0)||M[3]-M[1]<(D?.height||0)},release(){for(let G of B.values())G.dispose();B.clear(),D=null,V="",I.texture=null,N=!1},capture(G,L,A=1,k=4,_=!1){if(G.updateMatrixWorld(),$.getDrawingBufferSize(U),A<1)U.set(Math.max(1,Math.round(U.x*A)),Math.max(1,Math.round(U.y*A)));k=Math.min(k,$.capabilities.maxSamples);let E=A+"/"+k;if(E!==V)V=E,N=!1,D=B.get(V)||null;I.drawn=!1;let z=0.87,P=U.x+2*Math.ceil(U.x*(1/z-1)/2),j=U.y+2*Math.ceil(U.y*(1/z-1)/2);if(!D){D=new K8.WebGLRenderTarget(P,j,{minFilter:K8.LinearFilter,magFilter:K8.LinearFilter,generateMipmaps:!1,samples:k}),B.set(V,D);for(let[u,c]of B)if(B.size>2&&c!==D)c.dispose(),B.delete(u)}else if(D.width!==P||D.height!==j)D.setSize(P,j),N=!1;if(N)W(G);if(N)J.z=Math.round(J.z*P)/P,J.w=Math.round(J.w*j)/j;let R=J.z*P,$1=J.w*j,r=R+J.x*P,a=_?j:$1+J.y*j,o=16;if(!N||K.quaternion.angleTo(G.quaternion)>0.000001||Math.abs(J.x*P/U.x-1)>0.00001||Math.abs(J.y*j/U.y-1)>0.00001||R<M[0]+(_&&M[0]>0?o:0)-0.001||$1<M[1]-0.001||r>M[2]-(_&&M[2]<P?o:0)+0.001||a>M[3]+0.001){K.copy(G),K.left*=P/U.x,K.right*=P/U.x,K.top*=j/U.y,K.bottom*=j/U.y,K.updateProjectionMatrix(),K.updateMatrixWorld(),H.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse);let u=(P-U.x)/2,c=(j-U.y)/2,x=Y;if(x)M.splice(0,4,Math.max(0,u-(_?o:0)),c,Math.min(P,u+U.x+(_?o:0)),_?j:c+U.y);else M.splice(0,4,0,0,P,j);let T=$.getRenderTarget();D.scissor.set(M[0],M[1],M[2]-M[0],M[3]-M[1]),D.scissorTest=x,$.setRenderTarget(D);try{L(K)}finally{D.scissorTest=!1,D.scissor.set(0,0,P,j),$.setRenderTarget(T)}N=!0,I.drawn=!0,W(G)}return Y=I.drawn,I.texture=D.texture,I}}}import*as k2 from"three";import*as v0 from"three";var x0={"art/3d/campus-first.bin.gz":{revision:"fef7eb6003a85723",scale:0.06,sha:"9f21abe41a916452",source:"art/3d/catalog.json",triangles:29177},"art/3d/geography-first.webp":{revision:"196b61d0c6010a53",sha:"5616a4f74312468a",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"eea088df6dbe413e",sha:"0cc3fa6020fd0118",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"728b6ab0cd5db4f4",sha:"aa4312e76a170ebc",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"333e2278e7405dc2",sha:"0cb1b29662bbbfe5",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"efbaf5ba8fd248d2",sha:"f39c41cf124ed50b",source:"art/tsinghua/terrain.dat"}};function s2($,K){let Q=globalThis.campusEarly,H=Q?.get($);if(H)return Q.delete($),H;return fetch($,K)}function m3($){let K=x0[$]?.revision;return K?$+"?v="+K:$}function r8($){let K=m3($);return globalThis.campusEarly?.has(K)?K:null}function A3(){let $;return{promise:new Promise((Q)=>{$=Q}),open:$}}var f0=A3(),y0=A3(),u0=A3(),_3=f0.promise,E8=y0.promise,E6=u0.promise;function h0(){y0.open()}var u8=E8.then(()=>b8()),p0=A3(),a8=p0.promise.then(()=>b8());function m0(){p0.open()}function c0(){f0.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function d0(){u0.open()}var b8=()=>E6.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)}));async function A6($,K=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...K&&{imageOrientation:"flipY"}})}catch{}let Q=URL.createObjectURL($);try{let H=new Image;return H.src=Q,await H.decode(),H}finally{URL.revokeObjectURL(Q)}}async function c2($,{priority:K,cache:Q,flipY:H=!1}={}){let U={...K&&{priority:K},...Q&&{cache:Q}},J=await(K||Q?fetch($,U):s2($));if(!J.ok)throw Error($+" "+J.status);let I=await A6(await J.blob(),H),B=new v0.Texture(I);return B.flipY=H&&!(globalThis.ImageBitmap&&I instanceof ImageBitmap),B.needsUpdate=!0,B}import*as J8 from"three";function L3($,K,Q,H){let U=Q.reduce((G,L)=>G+L.position.length/3,0),J=Object.fromEntries(Object.entries(H).map(([G,L])=>[G,new Float32Array(U*L)])),I=Object.fromEntries(Object.entries(J).map(([G,L])=>[G,new J8.BufferAttribute(L,H[G])])),B=()=>{let G=new J8.BufferGeometry;for(let[L,A]of Object.entries(I))G.setAttribute(L,A);return G},D=[],V=J.position,N=new J8.Vector3,Y=0;for(let G of Q){let L=G.position.length/3;for(let[E,z]of Object.entries(J))z.set(G[E],Y*H[E]);let A=B();A.setDrawRange(Y,L);let k=A.boundingBox=new J8.Box3;for(let E=Y;E<Y+L;E++)k.expandByPoint(N.fromArray(V,E*3));A.boundingSphere=k.getBoundingSphere(new J8.Sphere);let _=new J8.Mesh(A,K);$.add(_),D.push(_),Y+=L}let M=B();M.boundingBox=D.reduce((G,L)=>G.union(L.geometry.boundingBox),new J8.Box3),M.boundingSphere=M.boundingBox.getBoundingSphere(new J8.Sphere);let W=new J8.Mesh(M,K);return W.visible=!1,$.add(W),{setWide(G){if(W.visible===G)return;W.visible=G;for(let L of D)L.visible=!G}}}var c3=null;function l0($){c3=$}function O8($,K){if(!c3){K();return}let Q=!1,H=()=>{if(!Q)Q=!0,K()};c3($).then(H,H)}var V8=-1,P3=-0.5,n0=2.5;var o0="art/tsinghua/";async function W3($){return T2(o0+$+".json",{options:{cache:"no-cache"},fetcher:s2})}async function s0(){await E8;let[$,K,Q]=await Promise.all([T2(o0+"street-mesh.bin.gz",{read:"blob"}),W3("field-lines"),W3("oneway")]),H=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(H.length%7)throw Error("Incomplete regional pavement mesh");return{packed:H,lines:K,directions:Q}}function i0($,K,Q,H){let U=new k2.Group,J=new Map,I=null,B=!1,D=()=>new k2.BufferGeometry().setAttribute("position",new k2.Float32BufferAttribute([],3)),V=new k2.Mesh(D(),new k2.MeshBasicMaterial({color:14737102,side:k2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1})),N=new k2.Mesh(D(),new k2.MeshBasicMaterial({color:16772013,side:k2.DoubleSide}));N.visible=!1,U.add(N),$.add(U,V),Promise.all([Q,b8()]).then(([M])=>Y(M)).catch((M)=>console.error("Regional streets",M));function Y({packed:M,lines:W,directions:G}){let L=new k2.ShaderMaterial({uniforms:K.thematic,side:k2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${m2}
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
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});for(let _=0;_<M.length;_+=7){let E=M[_+6],z=Math.floor(M[_]/24000)+","+Math.floor(M[_+1]/24000);if(!J.has(z))J.set(z,{pos:[],kind:[]});let P=J.get(z);for(let j=0;j<3;j++){let R=M[_+j*2]/100,$1=M[_+j*2+1]/100,r=E===1?0.19:E===2?0.11:E===3?0.13:0.23+(E-4)*0.035;P.pos.push(R,K.height(R,$1)+r,$1),P.kind.push(E)}}if(J.size)I=L3(U,L,[...J.values()].map((_)=>({position:_.pos,roadType:_.kind})),{position:3,roadType:1}),I.setWide(B),U.traverse((_)=>{if(_.isMesh)_.renderOrder=P3});let A=[];for(let _ of W)for(let E=1;E<_.length;E++){let a=function(o,u){let c=z[0]+(P[0]-z[0])*o+R*u,x=z[1]+(P[1]-z[1])*o+$1*u;return[c,K.height(c,x)+0.06,x]},z=_[E-1],P=_[E],j=Math.hypot(P[0]-z[0],P[1]-z[1]);if(j<0.01)continue;let R=(P[1]-z[1])*0.09/j,$1=(z[0]-P[0])*0.09/j,r=Math.ceil(j/3);for(let o=0;o<r;o++){let u=o/r,c=(o+1)/r;for(let x of[a(u,-1),a(c,-1),a(c,1),a(u,-1),a(c,1),a(u,1)])A.push(...x)}}V.geometry.dispose(),V.geometry=new k2.BufferGeometry,V.geometry.setAttribute("position",new k2.Float32BufferAttribute(A,3));let k=[];for(let[_,E,z,P]of G)for(let[j,R]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let $1=_+j*z-R*P,r=E+j*P+R*z;k.push($1,K.height($1,r)+0.53,r)}N.geometry.dispose(),N.geometry=new k2.BufferGeometry,N.geometry.setAttribute("position",new k2.Float32BufferAttribute(k,3)),H()}return{roads:U,sports:V,guide:N,setWide(M){B=M,I?.setWide(M)}}}import*as l1 from"three";function _6($,K,Q,H,U){let J=document.createElement("canvas");J.width=J.height=$*2;let I=J.getContext("2d");if(!I)return"none";I.scale(2,2),I.lineCap="round";let B=Q==="rain"||Q==="mixed"||Q==="hail",D=B?K?14800:10500:K?22500:16500,V=Math.round($*$*H/D),N=Math.ceil(Math.sqrt(V)),Y=Math.ceil(V/N);for(let M=0;M<V;M++){let W=(M%N+0.09+Math.random()*0.82)*$/N,G=(Math.floor(M/N)+0.12+Math.random()*0.7)*$/Y,L=0.65+Math.random()*0.35;if(I.globalAlpha=L,I.beginPath(),Q==="rain"||B&&M%3!==0){let A=(K?10:6)*L;I.moveTo(W,G),I.lineTo(W+A*0.16,G+A),I.lineWidth=K?1.1:0.9,I.strokeStyle=K?"#eaf3f986":U?"#bdd6e85c":"#cbdce672",I.stroke()}else I.arc(W,G,(Q==="grains"||Q==="hail"?1.1:K?1.9:1.25)*L,0,2*Math.PI),I.fillStyle=K?"#fffef0ec":"#dfecf5bb",I.fill()}return"url("+J.toDataURL()+")"}function r0($,K){let Q=$.querySelector(".sky-wash"),H=matchMedia("(prefers-reduced-motion: reduce)"),U=new Map,J="clear",I=!1,B=!1,D=!0;function V(){let{particles:N,rain:Y,snow:M}=h8[J],W=D&&!I&&!document.hidden&&!H.matches&&N&&$.isConnected;if(W){let G=J+(B?"-night":"");if(K.dataset.tile!==G){if(!U.has(G))U.set(G,[331,463].map((k,_)=>_6(k,_===1,N,(N==="rain"?0.75:0.45)+3.6*Math.max(Y*Y,M*M),B)));let[L,A]=U.get(G);K.style.setProperty("--far-particles",L),K.style.setProperty("--near-particles",A),K.dataset.tile=G,K.dataset.weather=["rain","hail"].includes(N)?"rain":"snow",K.dataset.heavy=String(M>0.8)}}K.hidden=!W}return document.addEventListener("visibilitychange",V),H.addEventListener("change",V),{update(N,Y,M,W){J=N,B=Y<0.35,D=W,Q.hidden=!W;let G=h8[N],L=G.cloud>0.3||G.haze>0.7||G.snow>0.15||G.rain>0.25,A=(z,P,j)=>{return z=Math.min(1,Math.max(0,(z-P)/(j-P))),z*z*(3-2*z)},k=1-A(M,4,16),_=1-A(M,-4,0.5),E=1-A(M,-9,-4);Q.dataset.tone=L&&!B?G.snow>0.15?"snow":G.haze>0.7?"fog":G.rain>0.25?"rain":"cloud":"sky";for(let[z,P]of[["--golden",k],["--blue",_],["--night",L?1:E]])Q.style.setProperty(z,P.toFixed(3));V()},suspend(){I=!0,V()},resume(){I=!1,V()}}}var N2=l1.MathUtils.smoothstep,L6={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},P6=new l1.Vector3;function a0($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let K=Date.parse($+"T12:00:00Z");return Number.isFinite(K)&&new Date(K).toISOString().slice(0,10)===$}function t0($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var m8=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function F6($){let K=p3($),{alt:Q}=$,H=1+0.6*(1-N2(Q,2,12))*(1-N2(-Q,1.5,7));if(H>1){for(let M of["sky","ground"])K[M]=K[M].map((W)=>W*H);K.beam=K.beam.map((M)=>M*(1+(H-1)*0.5))}let U=N2(Q,3,14);if(U<=0)return e0(K,$);let J=p3({...$,alt:Math.max(Q,55),daylight:1}),I=m8(K.beam),B=m8(J.beam);if(I>0.0001&&B>0.0001)K.beam=K.beam.map((M,W)=>M+(J.beam[W]*I/B-M)*0.85*U);let D=(M)=>m8(M.beam)*Math.max(0,Math.sin(Q*Math.PI/180))+m8(M.sky),V=Math.max(0,Math.sin(55*Math.PI/180)),N=m8(J.beam)*V+m8(J.sky),Y=1+(Math.min(1.25,Math.max(1,Math.sqrt(N/Math.max(0.05,D(K)))))-1)*U;for(let M of["beam","sky","ground"])K[M]=K[M].map((W)=>W*Y);return e0(K,$)}var t8=($,K,Q)=>$.map((H,U)=>H+(K[U]-H)*Q);function e0($,{alt:K,cloud:Q,rain:H,snow:U,haze:J}){let I=Math.max(0,1-Q*1.6)*Math.max(0,1-H*2)*Math.max(0,1-U*2)*(1-0.5*J),B=N2(K,-8,-3.5)*(1-N2(K,9,22))*I;if(B<=0)return $;let D=Math.min(1,Math.max(0,(K-0.5)/14)),V=[1,0.56+0.35*D,0.27+0.5*D**1.3],N=m8(V),Y=(1+0.32*N2(K,0,8))*N2(K,-1,3)*(1-Q*0.94),M=V.map((L)=>L/N*Y),W=t8(t8([0.32,0.42,0.64],[0.44,0.46,0.55],N2(K,-2.5,0.5)),[0.36,0.41,0.52],N2(K,1,6)),G=W.map((L,A)=>L*[0.66,0.63,0.55][A]+M[A]*0.2*[1,0.93,0.8][A]);return{beam:t8($.beam,M,B),sky:t8($.sky,W,B),ground:t8($.ground,G,B)}}function O6({alt:$,cloud:K,rain:Q,snow:H,haze:U}){let J=Math.max(0,1-K*1.6)*Math.max(0,1-Q*2)*Math.max(0,1-H*2),I=N2($,-3.5,0.5)*(1-N2($,7,18))*J*(1+0.6*U);return t8([1,0.55,0.3],[1,0.78,0.52],N2($,-2,10)).map((B)=>B*I*(0.1+0.06*(1-N2($,2,9))))}function J5($,K,Q,H,U,J,I,B,D){let V=r0(B("view"),B("precipitation")),N=D3(),Y=N.date,M=N.minutes,W="clear",G=!0,L=!0,A=!0,k=null,_,E=null,z=0,P=!0,j=0,R=null,$1=!1,r="campus-weather-beijing-v2";try{let Z1=JSON.parse(localStorage.getItem(r));if(Z1)R=l3(Z1)}catch{}let a=39.992,o=116.304,u="",c,x,T="",X1=-1,i=new l1.Color,Q1=new l1.Color(2898514),D1=new l1.Color(15197654),G1=new l1.Color(11197178),M1=new l1.Color(14411241),O1=new l1.Color(13547952),z1=new l1.Color(14861988),_1=new l1.Color(4874902),a1=new l1.Color,s1=()=>Math.min(P2().shadowSize,K.capabilities.maxTextureSize),W1=s1(),S=new l1.WebGLRenderTarget(W1,W1,{minFilter:l1.NearestFilter,magFilter:l1.NearestFilter,generateMipmaps:!1}),w=new l1.OrthographicCamera;w.layers.set(2);let X=new l1.MeshDepthMaterial({depthPacking:l1.RGBADepthPacking,side:l1.DoubleSide}),C=j0(K,j1,X);d2(()=>{A=!0,J()});let g=new l1.Color(16777215),s=new l1.Vector3(760,0,-900),K1=new l1.DataTexture(new Uint8Array([255,255,255,255]),1,1);K1.needsUpdate=!0;let n=B("view").querySelector(".sky-wash"),v,p=[],t=[],J1=0,U1=1,E1=!1,b1="",q,f=new l1.Vector3;for(let Z1 of[H.bounds[0],H.bounds[2]])for(let S1 of[H.bounds[1],H.bounds[3]])for(let r1 of[-20,150])p.push(new l1.Vector3(Z1,r1,S1));j1.envShadow.value=S.texture,j1.envMapSize.value=W1,d2(()=>{let Z1=s1();if(Z1===S.width)return;S.setSize(Z1,Z1),j1.envMapSize.value=Z1,A=!0,J()});let m=null;function l(){m??=E8.then(()=>c2("art/environment/lamps.webp")).then((Z1)=>{Z1.format=l1.RedFormat,j1.envLampMap.value=Z1,J()},(Z1)=>{m=null,console.warn("Lamp map",Z1)})}let[e,I1,A1,C1]=H.bounds;j1.envLampBounds.value.set(e,I1,A1-e,C1-I1);let k1=new l1.BufferGeometry;k1.setAttribute("position",new l1.Float32BufferAttribute(H.lamps.flatMap(([Z1,S1])=>[Z1,U(Z1,S1)+5.2,S1]),3));let R1=new l1.Points(k1,new l1.ShaderMaterial({uniforms:j1,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.5+projectionMatrix[1][1]*220.,2.5,9.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.72,.44),vec3(1.,.94,.79),core),envDark*(1.-.72*smoothstep(350.,1800.,envSpan))*(.70*core+.26*glow));}"}));$.add(R1);function N1(){x=d3(Y,M,a,o);let Z1=Y+" "+a.toFixed(3)+" "+o.toFixed(3);if(Z1!==u)u=Z1,c=$5(Y,a,o),B("env-transit").textContent="太阳正午 "+p8(c[2])+"　高度 "+d3(Y,c[2],a,o).apparent.toFixed(1)+"°";let S1=x.apparent,r1=N2(S1,-8,5),B2=1-N2(S1,1,29),e1=h8[W],Q2=E??e1.cloud,$2=e1.rain,F2=e1.snow,n1=e1.haze;if(k){let O2=N2(performance.now()-k.start,0,6000);if(Q2=l1.MathUtils.lerp(k.from.x,Q2,O2),$2=l1.MathUtils.lerp(k.from.y,$2,O2),F2=l1.MathUtils.lerp(k.from.z,F2,O2),n1=l1.MathUtils.lerp(k.from.w,n1,O2),clearTimeout(_),O2<1&&D()&&!document.hidden)_=setTimeout(N1,450);else k=null}if(P&&Number.isFinite(R?.bearing)&&Number.isFinite(R.wind)){let O2=R.bearing*Math.PI/180;j1.envWind.value.set(-Math.sin(O2),Math.cos(O2),R.wind)}else j1.envWind.value.set(0.86,0.51,2.5);let l2=N2(S1,4,35),I2=(Date.parse(Y+"T12:00Z")-Date.parse(Y.slice(0,4)+"-01-01T12:00Z"))/86400000+1,i2=I2>=355||I2<=46;j1.envIce.value=Number(i2||!P&&W==="heavySnow");let v2=F6({alt:S1,cloud:Q2,rain:$2,snow:F2,haze:n1,day:I2,twilight:r1,daylight:l2});j1.envSun.value.fromArray(x.direction),j1.envBeam.value.fromArray(v2.beam),j1.envSky.value.fromArray(v2.sky),j1.envGround.value.fromArray(v2.ground),j1.envGlow.value.fromArray(O6({alt:S1,cloud:Q2,rain:$2,snow:F2,haze:n1}));let w2=N2(S1,-6,-1.5)*(1-N2(S1,2,9))*(1-Q2*0.82)*(1-n1*0.6);if(j1.envSky.value.x+=0.045*w2,j1.envSky.value.y+=0.012*w2,j1.envDark.value=1-N2(S1,-6,-0.5),j1.envDark.value>0.01)l();let W2=1-N2(S1,-9,-2);if(W2>0)for(let[O2,R8]of[["envSky",[0.6,0.62,0.66]],["envGround",[0.58,0.58,0.6]]])j1[O2].value.set(...j1[O2].value.toArray().map((f8,l8)=>f8*(1-(1-R8[l8])*W2)));V.update(W,r1,S1,L),B("view").parentElement.classList.toggle("night-ui",L&&S1<-1.5),j1.envWeather.value.set(Q2,$2,F2,n1);let R2=(Date.parse(Y+"T12:00Z")-Date.parse(Y.slice(0,4)+"-01-01T12:00Z"))/86400000+1,S2=N2(R2,68,114)*(1-N2(R2,285,325)),Y3=N2(R2,64,90)*(1-N2(R2,99,135)),j8=N2(R2,245,295)*(1-N2(R2,306,331));j1.envPhenology.value.set(S2,Y3,j8,1-S2),Q.season(S2,R2),i.copy(Q1).lerp(G1,r1).lerp(O1,w2*0.53).lerp(M1,Q2*0.8*r1);let z8=Math.max(0,1-Q2*1.6)*Math.max(0,1-$2*2)*Math.max(0,1-F2*2)*(1-0.5*n1);if(z8>0)a1.copy(Q1).lerp(_1,N2(S1,-9,-4)).lerp(z1,N2(S1,-4,0.5)).lerp(G1,N2(S1,8,22)).lerp(M1,Q2*0.8*r1),i.lerp(a1,z8);$.background=L?i:D1,j1.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),R1.visible=L&&j1.envDark.value>0.04,B("env-date-value").textContent=Y,B("env-time-value").textContent=p8(M),B("env-date").value=Y,B("env-time").value=p8(M),B("env-slider").value=M,B("env-weather").value=P?"auto":W;for(let O2 of document.querySelectorAll("#env-weather-chips button"))O2.setAttribute("aria-pressed",String(O2.dataset.value===(P?"auto":W)));B("env-slider").style.setProperty("--progress",M/1439*100+"%"),B("env-live").setAttribute("aria-pressed",String(G)),B("env-sun").textContent="太阳高度 "+x.apparent.toFixed(1)+"°　方位 "+x.azimuth.toFixed(1)+"°",B("env-events").textContent="日出 "+p8(c[0])+"　日落 "+p8(c[1]),B("env-shadow-length").textContent=S1>0?"平地上 10 米立杆影长约 "+(10/Math.tan(S1*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let k8=L?Math.min(1,0.6+0.4*r1):1;if(X1!==k8)X1=k8,$.traverse((O2)=>{if(O2.material?.isMeshBasicMaterial)O2.material.userData.dayColor??=O2.material.color.clone(),O2.material.color.copy(O2.material.userData.dayColor).multiplyScalar(k8**2)});let j2=[Y,M,Math.round(o*10),Math.round(a*10),S2,L].join("/");A=A||j2!==T,T=j2,J()}function L1(){let Z1=L&&x.apparent>0;j1.envShadowOn.value=Z1?1:0;let S1=L&&P2().ambientOcclusion&&t.length>0&&J1<=1280;if(j1.envAO.value=S1&&E1?U1:0,!A||!Z1&&!S1)return;if(A=!1,S1)C.render($,t,1024),E1=!0,j1.envAO.value=U1;if(!Z1)return;f.copy(j1.envSun.value),w.position.copy(s).addScaledVector(j1.envSun.value,6200),w.lookAt(s),w.updateMatrixWorld();let r1=new l1.Box3().setFromPoints((t.length?t:p).map((F2)=>F2.clone().applyMatrix4(w.matrixWorldInverse)));Object.assign(w,{left:r1.min.x-2,right:r1.max.x+2,top:r1.max.y+2,bottom:r1.min.y-2,near:Math.max(0.1,-r1.max.z-5),far:-r1.min.z+5}),w.updateProjectionMatrix(),j1.envShadowMatrix.value.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),j1.envShadowTexel.value=(w.right-w.left)/S.width;let{background:B2,overrideMaterial:e1}=$,Q2=K.getRenderTarget();$.background=g,$.overrideMaterial=X;let $2=Q.group;if($2)$2.visible=!1;if(K.setRenderTarget(S),K.render($,w),$2)$2.visible=!0;$.overrideMaterial=e1,j1.envShadow.value=K1,Q.renderShadow?.(K,$,w),j1.envShadow.value=S.texture,K.setRenderTarget(Q2),$.background=B2}function f1(){clearTimeout(_),k=null,z++,$1=!1,E=null,B("env-report").replaceChildren(),B("weather-details").hidden=!0}function w1(){G=!1,N1(),I()}B("env-date").onchange=(Z1)=>{if(a0(Z1.target.value))Y=Z1.target.value;w1()},B("env-time").onchange=(Z1)=>{let S1=t0(Z1.target.value);if(S1!==null)M=S1;w1()},B("env-slider").oninput=(Z1)=>{M=Number(Z1.target.value),w1()},B("env-weather").onchange=(Z1)=>{if(f1(),P=Z1.target.value==="auto",P)j=0,i1();else W=Z1.target.value;N1(),I()},B("env-presets").onchange=(Z1)=>{if(Z1.target.value)Y=Y.slice(0,4)+"-"+L6[Z1.target.value],Z1.target.value="",w1()},B("env-live").onclick=()=>{if(G=!G,G)({date:Y,minutes:M}=D3());N1(),I()},B("env-noon").onclick=()=>{M=c[2],w1()},B("env-night").onclick=()=>{M=1260,w1()};function u1(Z1=""){let S1=B("env-report");if(!R){S1.textContent=Z1;return}W=R.key,E=R.cloud,B("weather-readings").replaceChildren(...R.measurements.flatMap(([e1,Q2,$2])=>{let F2=document.createElement("dt"),n1=document.createElement("dd");return F2.textContent=e1,n1.textContent=Q2+$2,[F2,n1]})),B("weather-details").hidden=!1;let B2=document.createElement("a");B2.href="https://open-meteo.com/en/docs",B2.target="_blank",B2.rel="noreferrer",B2.textContent="Open-Meteo",S1.replaceChildren(B2," · 校园网格 "+R.time.replace("T"," ")+" · "+R.label+" · "+R.temperature+" °C"+(Z1?" · "+Z1:""))}async function i1(){if(!P||!D()||document.hidden||$1||Date.now()<j)return;$1=!0;let Z1=++z;u1(R?"更新中":"正在读取校园网格天气…");try{let S1=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),r1=await fetch("https://api.open-meteo.com/v1/forecast?"+S1,{signal:AbortSignal.timeout(9000)});if(!r1.ok)throw Error("weather");let{current:B2}=await r1.json();if(Z1!==z)return;let e1=l3(B2);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(e1.key!==W||Math.abs(e1.cloud-(E??h8[W].cloud))>0.03))k={from:j1.envWeather.value.clone(),start:performance.now()};R=e1;try{localStorage.setItem(r,JSON.stringify(B2))}catch{}j=Date.now()+900000,u1(),N1()}catch{if(Z1!==z)return;j=Date.now()+120000,u1(R?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(Z1===z)$1=!1}}B("env-grid").onclick=()=>{f1(),P=!0,j=0,i1(),N1(),I()};let o1=B("env-button"),P1=B("env-panel");function U2(Z1){O3(P1,o1,Z1)}o1.onclick=()=>U2(o1.getAttribute("aria-expanded")!=="true"),o1.addEventListener("keydown",(Z1)=>{if(Z1.key==="Escape")U2(!1)}),B("view").parentElement.addEventListener("pointerdown",(Z1)=>{if(!P1.hidden&&!P1.contains(Z1.target)&&!o1.contains(Z1.target)&&!(F3()&&Z1.target.closest("#orbit-canvas,#pins"))&&!Z1.target.closest(".zoom,.orientation"))U2(!1)}),P1.addEventListener("keydown",(Z1)=>{if(Z1.key==="Escape")U2(!1),o1.focus()});let p1=()=>{if(!D()||document.hidden)return;if(i1(),!G)return;let Z1=D3();if(Z1.date!==Y||Z1.minutes!==M)({date:Y,minutes:M}=Z1),N1()};return setInterval(p1,1e4),document.addEventListener("visibilitychange",p1),N1(),{renderShadow:L1,suspend(){V.suspend(),clearTimeout(_),k=null},resume(){V.resume()},invalidate(){A=!0,X1=-1,N1()},focus(Z1,S1){if(n.dataset.tone==="sky"&&x.apparent<16&&x.apparent>-9){let w2=Math.atan2(S1.position.x-Z1.x,S1.position.z-Z1.z),W2=Math.cos(w2)*j1.envSun.value.x-Math.sin(w2)*j1.envSun.value.z,R2=Math.round(50+W2*64);if(R2!==v)v=R2,n.style.setProperty("--sun-side",R2+"%")}let r1=(S1.right-S1.left)/S1.zoom,B2=(S1.top-S1.bottom)/S1.zoom;j1.envSpan.value=B2;let e1=1/Math.max(0.33,(S1.position.y-Z1.y)/S1.position.distanceTo(Z1)),Q2=Math.max(r1,B2*e1)+Math.min(1100,150/Math.max(0.07,j1.envSun.value.y)),$2=[320,640,1280,2560].find((w2)=>w2>=Q2),F2=Math.min(1,Math.max(0,(Q2-640)/640));U1=1-F2*F2*(3-2*F2);let n1=$2?Math.round(Z1.x/($2*0.75))*$2*0.75:0,l2=$2?Math.round(Z1.z/($2*0.75))*$2*0.75:0,I2=[$2,n1,l2].join("/");if(I2!==b1){if(b1=I2,A=!0,E1=!1,t.length=0,J1=$2||0,$2)for(let w2 of[-$2,$2])for(let W2 of[-$2,$2])for(let R2 of[-20,150])t.push(new l1.Vector3(n1+w2,R2,l2+W2))}j1.envFocus.value.copy(Z1),j1.envEye.value.copy(P6.subVectors(Z1,S1.position).normalize());let i2=39.992-Z1.z/111034.48,v2=116.304+Z1.x/85403.82;if(Math.max(Math.abs(i2-a),Math.abs(v2-o))>=0.0001)a=i2,o=v2,N1(),clearTimeout(q),q=setTimeout(()=>{if(L&&x.apparent>0&&f.angleTo(j1.envSun.value)>0.0004)A=!0,J()},180)},physical(Z1){L=Z1,j1.envPhysical.value=Number(Z1),A=!0,N1()},write(Z1){if(!G)Z1.set("date",Y),Z1.set("time",p8(M));if(!P)Z1.set("weather",W);if(!P&&E!==null)Z1.set("cloud",E)},restore(Z1){let S1=P;f1();let r1=Number(Z1.get("cloud"));if(Z1.has("cloud")&&Number.isFinite(r1)&&r1>=0&&r1<=1)E=r1;let B2=t0(Z1.get("time")),e1=a0(Z1.get("date"))?Z1.get("date"):null;if(G=B2===null&&!e1,{date:Y,minutes:M}=D3(),e1)Y=e1;if(B2!==null)M=B2;if(P=!Object.hasOwn(h8,Z1.get("weather")),W=P?R?.key||"clear":Z1.get("weather"),P){if(E=R?.cloud??null,!S1)j=0;u1(R?"":Date.now()<j?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),i1()}N1()}}}import*as c1 from"three";import*as n3 from"three";var Z5=new Map;function C3($){let K=Z5.get($);if(!K||K.retryAt&&Date.now()>=K.retryAt)K={retryAt:0},K.promise=c2("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((Q)=>{return Q.anisotropy=8,Q}).catch((Q)=>{throw K.retryAt=Date.now()+30000,Q}),Z5.set($,K);return K.promise}var o3={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function K5(){j1.envTier.value=P2().surfaceDetail?e8.indexOf(x2.tier):0}K5();d2(K5);function X5($=P2()){let K=$.textureSize>=1024;return{albedo:K?"materials-1k":"materials-preview",normal:K?"materials-normal-1k":null}}var C6=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],R6=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],Q5={materialInfo:{value:C6.map(($)=>new n3.Vector4(...$))},materialMean:{value:R6.map(($)=>new n3.Vector4(...$))}},Y5=`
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
`;import*as h1 from"three";async function s3($="art/3d/"){let K=(S,w)=>T2($+S,{read:w,fetcher:s2}),Q=new h1.TextureLoader,H=["geography","sinolc"].map((S)=>r8($+S+"-first.webp")||$+S+".webp"),U=(S)=>B8((w)=>c2(S,w?{cache:"reload"}:void 0)),[J,I,B,D,V,N,Y]=await Promise.all([K("geography.json","json"),T2(m3($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:s2}),...H.map(U),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((S)=>U($+S))]),M=new h1.DataTexture(new Uint8Array([0,0,0,255]),1,1);M.needsUpdate=!0;let W=()=>{},G=new Set;function L(S,w,X=!1){if(G.has(S))return;G.add(S),Q.load($+w,(C)=>{if(C.flipY=!1,C.generateMipmaps=!1,C.minFilter=h1.NearestFilter,C.magFilter=h1.NearestFilter,X)C.format=h1.RedFormat;C.needsUpdate=!0,c[S].value=C,W()},void 0,()=>G.delete(S))}let A=new Int16Array(I);if(A.length!==J.cols*J.rows)throw Error("Terrain dimensions");for(let S=1;S<J.cols;S++)A[S]+=A[S-1];for(let S=1,w=J.cols;S<J.rows;S++)for(let X=0;X<J.cols;X++,w++)A[w]+=A[w-J.cols]+(X?A[w-1]-A[w-J.cols-1]:0);let[k,_,E,z]=J.bounds,P=J.step;function j(S,w){let X=h1.MathUtils.clamp((S-k)/P,0,J.cols-1.00001),C=h1.MathUtils.clamp((w-_)/P,0,J.rows-1.00001),g=Math.floor(X),s=Math.floor(C),K1=s*J.cols+g,n=X-g,v=C-s;if(n+v<=1)return(A[K1]+(A[K1+1]-A[K1])*n+(A[K1+J.cols]-A[K1])*v)/100;let p=K1+J.cols+1;return(A[p]+(A[p-1]-A[p])*(1-n)+(A[p-J.cols]-A[p])*(1-v))/100}let R=new Float32Array(A.length*3);for(let S=0;S<J.rows;S++)for(let w=0;w<J.cols;w++){let X=S*J.cols+w;R[3*X]=k+P*w,R[3*X+1]=A[X]/100,R[3*X+2]=_+P*S}let $1=new h1.BufferAttribute(R,3),r=new Int16Array(A.length*3);for(let S=0;S<J.rows;S++)for(let w=0;w<J.cols;w++){let X=S*J.cols+w,C=w>0?X-1:X,g=w<J.cols-1?X+1:X,s=S>0?X-J.cols:X,K1=S<J.rows-1?X+J.cols:X,n=(A[C]-A[g])/(100*P*(g-C||1)),v=(A[s]-A[K1])/(100*P*((K1-s)/J.cols||1)),p=Math.hypot(n,1,v);r[3*X]=Math.round(n/p*32767),r[3*X+1]=Math.round(32767/p),r[3*X+2]=Math.round(v/p*32767)}let a=new h1.BufferAttribute(r,3,!0);for(let S of[D,V,N,Y])S.format=h1.RedFormat;for(let S of[B,D,V,N,Y])S.flipY=!1,S.generateMipmaps=!1,S.minFilter=h1.NearestFilter,S.magFilter=h1.NearestFilter,S.needsUpdate=!0;if(H.some((S)=>S.includes("-first.webp")))u8.then(()=>Promise.all(["geography","sinolc"].map((S)=>U($+S+".webp")))).then(([S,w])=>{w.format=h1.RedFormat;for(let X of[S,w])X.flipY=!1,X.generateMipmaps=!1,X.minFilter=h1.NearestFilter,X.magFilter=h1.NearestFilter,X.needsUpdate=!0;c.cover.value.dispose(),c.sino.value.dispose(),c.cover.value=S,c.sino.value=w,W()},(S)=>console.warn("Full class rasters",$,S));let o=!1,u=!1,c={...j1,lawnField:{value:M},lawnReady:{value:0},sportCover:{value:Y},sportGrain:{value:M},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:M},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new h1.Vector3(1,1,1))},sceneClass:{value:N},sino:{value:D},evidence:{value:V},compareWater:{value:!1},satellite:{value:M},baseline:{value:0},outlines:{value:!0},cover:{value:B},chm:{value:M},bounds:{value:new h1.Vector4(k,_,E-k,z-_)},base:{value:J.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1}},x=$==="art/tsinghua/"?{REGIONAL:1}:{},T=new h1.ShaderMaterial({uniforms:c,defines:x,vertexShader:`
    uniform vec4 bounds;varying vec3 ground,smoothNormal;varying vec2 mapUV;
    void main(){ground=position;smoothNormal=normal;mapUV=(position.xz-bounds.xy)/bounds.zw;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    ${m2}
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
        detail=smoothstep(.05,.98,city.g)*smoothstep(0.,.85,layers.a/255.);
        vec3 ink=mix(cityInk(city,roads),campusInk(city,roads),smoothstep(.35,.95,layers.a/255.));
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
    }`}),X1=new h1.Group,i=72,Q1=[],D1=new Uint32Array((J.cols-1)*(J.rows-1)*6),G1=0,M1=new h1.BufferAttribute(D1,1);for(let S=0;S<J.rows-1;S+=i)for(let w=0;w<J.cols-1;w+=i){let X=Math.min(w+i,J.cols-1),C=Math.min(S+i,J.rows-1),g=G1,s=1/0,K1=-1/0;for(let p=S;p<=C;p++)for(let t=w;t<=X;t++){let J1=p*J.cols+t;if(s=Math.min(s,A[J1]),K1=Math.max(K1,A[J1]),p===C||t===X)continue;D1[G1++]=J1,D1[G1++]=J1+J.cols,D1[G1++]=J1+1,D1[G1++]=J1+J.cols,D1[G1++]=J1+J.cols+1,D1[G1++]=J1+1}let n=new h1.BufferGeometry;n.setAttribute("position",$1),n.setAttribute("normal",a),n.setIndex(M1),n.setDrawRange(g,G1-g),n.boundingBox=new h1.Box3(new h1.Vector3(k+w*P,s/100,_+S*P),new h1.Vector3(k+X*P,K1/100,_+C*P)),n.boundingSphere=n.boundingBox.getBoundingSphere(new h1.Sphere);let v=new h1.Mesh(n,T);Q1.push(v),X1.add(v)}let O1=new h1.ShaderMaterial({uniforms:c,defines:{...x,SOLID:1},vertexShader:T.vertexShader,fragmentShader:T.fragmentShader}),z1=[];for(let S=0;S<J.rows-1;S+=i)for(let w=0;w<J.cols-1;w+=i)z1.push([w,S,Math.min(w+i,J.cols-1),Math.min(S+i,J.rows-1)]);E8.then(()=>q6(B.image)).then((S)=>{if(!S)return;let w=z1.map(([C,g,s,K1])=>{let n=Math.max(0,Math.floor(C/(J.cols-1)*S.width)-1),v=Math.min(S.width-1,Math.ceil(s/(J.cols-1)*S.width)+1),p=Math.max(0,Math.floor(g/(J.rows-1)*S.height)-1),t=Math.min(S.height-1,Math.ceil(K1/(J.rows-1)*S.height)+1);for(let J1=p>>4;J1<=t>>4;J1++)for(let U1=n>>4;U1<=v>>4;U1++)if(!S.full[J1*S.cols+U1])return!1;return!0});if(!w.some(Boolean))return;let X=new h1.Mesh(new h1.BufferGeometry,O1);X.geometry.setAttribute("position",new h1.Float32BufferAttribute(new Float32Array(9),3)),X.geometry.setAttribute("normal",new h1.Float32BufferAttribute(new Float32Array(9),3)),X.frustumCulled=!1,O8(X,()=>{X.geometry.dispose(),Q1.forEach((C,g)=>{if(w[g])C.material=O1}),W()})}).catch((S)=>console.warn("Ground coverage",S));let _1=new h1.BufferGeometry;_1.setAttribute("position",$1),_1.setAttribute("normal",a),_1.setIndex(M1),_1.boundingBox=Q1.reduce((S,w)=>S.union(w.geometry.boundingBox),new h1.Box3),_1.boundingSphere=_1.boundingBox.getBoundingSphere(new h1.Sphere);let a1=new h1.Mesh(_1,T);a1.visible=!1,X1.add(a1);let s1=new Map;function W1(S){if(s1.has(S))return s1.get(S);let w=Math.ceil((J.cols-1)/S),X=Math.ceil((J.rows-1)/S),C=new Uint32Array(w*X*6),g=0;for(let K1=0;K1<J.rows-1;K1+=S)for(let n=0;n<J.cols-1;n+=S){let v=Math.min(n+S,J.cols-1),p=Math.min(K1+S,J.rows-1),t=K1*J.cols+n,J1=K1*J.cols+v,U1=p*J.cols+n,E1=p*J.cols+v;C[g++]=t,C[g++]=U1,C[g++]=J1,C[g++]=U1,C[g++]=E1,C[g++]=J1}let s=new h1.BufferAttribute(C.subarray(0,g),1);return s1.set(S,s),s}return{mesh:X1,height:j,info:J,thematic:c,merge(S,w=1){let X=w===!0?2:w||1,C=X>1?W1(X):M1;if(_1.index!==C)_1.setIndex(C);if(a1.visible===S)return;a1.visible=S;for(let g of Q1)g.visible=!S},detail(S,w,X){if(S<0.6&&!u)u=!0,B8(()=>c2($+"lawn-field.webp",{priority:"low"})).then((C)=>{C.format=h1.RedFormat,C.generateMipmaps=!1,C.minFilter=h1.LinearFilter,C.magFilter=h1.LinearFilter,C.needsUpdate=!0,c.lawnField.value=C,c.lawnReady.value=1,W()}).catch(()=>{u=!1});if(S>=0.16||c.sportReady.value||o)return;if(!J.sportsBounds?.some(([C,g,s,K1])=>w.x+X>=C&&w.x-X<=s&&w.z+X>=g&&w.z-X<=K1))return;o=!0,C3("athletics-grain").then((C)=>{c.sportGrain.value=C,c.sportReady.value=1,W()}).catch(()=>{}).finally(()=>{o=!1})},onChange(S){W=S},set(S,w){if(S==="baseline"&&w===1)L("satellite","sentinel-rgb.webp");if(S==="canopyHeights"&&w)L("chm","canopy.png",!0);if((S==="contours"||S==="districtView")&&w)L("districtTex","districts.png");c[S].value=w}}}async function q6($){let K=$?.width,Q=$?.height;if(!K||!Q||typeof OffscreenCanvas!=="function")return null;let H=Math.ceil(K/16),U=Math.ceil(Q/16),J=new Uint8Array(H*U).fill(1),I=128,B=new OffscreenCanvas(K,I),D=B.getContext("2d",{willReadFrequently:!0});if(!D)return null;for(let V=0;V<Q;V+=I){let N=Math.min(I,Q-V);D.clearRect(0,0,K,I),D.drawImage($,0,V,K,N,0,0,K,N);let Y=D.getImageData(0,0,K,N).data;for(let M=0;M<N;M++){let W=(V+M>>4)*H,G=M*K*4;for(let L=0;L<K;L++)if(Y[G+L*4+3]<1)J[W+(L>>4)]=0}await new Promise((M)=>setTimeout(M,0))}return{width:K,height:Q,cols:H,full:J}}import*as A2 from"three";function B5($,K){let{band:Q,stroke:H,crossing:U,polygon:J,guideArrow:I}=K;for(let B of $){let A=function(_,E,z){if(!L.has(_))L.set(_,{type:E,points:[]});L.get(_).points.push(z)},k=function(_=new Set){for(let[E,z]of L)if(!_.has(E)){if(z.points.length>=2)H(z.type,z.points);L.delete(E)}},D=B.sections,V=B.axis==="x",N=B.name==="成府路",Y=(_,E)=>V?[_,E]:[E,_],M=(_)=>B.openings.some(([E,z])=>_>=E&&_<=z),W=(_,E,z)=>{let[P,j,R,$1,r]=_;return Y(P,E<0?j+(R-j)*z:$1+(r-$1)*z)};for(let _ of B.links){let E=_.kind==="footway",z=_.kind==="cycleway";K.link(_.points,E?2.2:z?3.3:_.kind==="service"?4.2:6,E?"#b9b2a2":z?"#93958d":"#777a76",E?2:1)}let G=(_,E)=>B.shoulderOpenings[_].some(([z,P])=>E>=z&&E<=P),L=new Map;for(let _=0;_<D.length;_++){let r=function(a,o,u){$1.add(a),A(a,o,u)},[E,z,P,j,R]=D[_];if(_){let[a,o,u,c,x]=D[_-1],T=(E+a)/2,X1=(i,Q1,D1,G1,M1,O1,z1)=>Q(Y(a,i),Y(a,Q1),Y(E,D1),Y(E,G1),M1,O1,z1);X1(o,x,R,z,"#757775",0.09,1);{if(!M(T)&&(c-u>0.45||j-P>0.45))X1(u,c,j,P,N?"#b5b2a5":"#9caa82",0.115,N?2:1);if(!V&&!G(1,T)){let i=(Q1)=>Q1<135?1.15+0.8*Math.max(0,(Q1+460)/595):2.1;X1(x,x+i(a),R+i(E),R,"#b8ad9c",0.074,2)}else if(N)for(let i of[-1,1]){if(G(i<0?0:1,T))continue;let Q1=i<0?o:x,D1=i<0?z:R;X1(Q1,Q1+i*1.5,D1+i*1.5,D1,"#a4a58a",0.092,1),X1(Q1+i*1.5,Q1+i*4.7,D1+i*4.7,D1+i*1.5,"#999a93",0.087,1)}}}if(M(E)){k();continue}let $1=new Set;if(j-P<0.45)r("center","opposing",Y(E,(j+P)/2));for(let a of[-1,1]){let o=a<0?z:R;if(!G(a<0?0:1,E))r("edge"+a,"edge",Y(E,o-a*0.28));if(B.dividedRuns.some(([c,x,T])=>c===a&&E>=x&&E<=T)){let c=B.dividedLanes;for(let x=1;x<c;x++)r(a+"lane"+x,"lane",W(D[_],a,x/c))}else if(V)r("cycle"+a,"edge",Y(E,o-a*2.65));if(_%22===12){let c=(V?1:-1)*a;I(W(D[_],a,0.5),V?[c,0]:[0,c])}}k($1)}k();for(let _ of B.crossingStations){let E=D.findIndex((r)=>r[0]>=_);if(E<=0)continue;let z=D[E-1],P=D[E],j=(_-z[0])/(P[0]-z[0]),R=(r)=>z[r]+j*(P[r]-z[r]),$1=R(3)-R(2)>1?[[R(1),R(2)],[R(3),R(4)]]:[[R(1),R(4)]];for(let[r,a]of $1)U([Y(_,r+0.25),Y(_,a-0.25)],4);for(let r of[-1,1]){let a=(V?1:-1)*r,o=_-a*4.1,u=r<0?R(1):R(3),c=r<0?R(2):R(4);H("stop",[Y(o,u+0.25),Y(o,c-0.25)])}}if(!V){let _=D.find((R)=>R[0]>=144),E=D.find((R)=>R[0]>=168),z=(_[2]+_[3])/2,P=(E[2]+E[3])/2,j=(R)=>Y(_[0]+(E[0]-_[0])*R,z+(P-z)*R);for(let R=1;R<11;R++){let $1=R/11,[r,a]=j($1),o=$1*1.75;J([[r-o,a+0.85],[r+o,a-0.85],[r+o,a-0.55],[r-o,a+1.15]],"#e2decd",0.158)}}}}function M5($,K){let{stroke:Q,polygon:H,profile:U,atDistance:J,flat:I,quad:B,beam:D}=K;for(let V of $.edges)Q("seam",V);for(let V of $.observedEdges)Q("curbJoint",V);for(let V of $.parking)H(V.ring,"#96948b",0.074);for(let V of $.bikes)H(V.ring,"#b2aa9b",0.074);for(let V of $.parking)for(let N of V.rows)Q("parking",N);for(let V of $.bikes)for(let[N,Y]of V.rows){let M=I(...N,0.73),W=I(...Y,0.73);D(I(...N,0.07),M,0.052,"#827e72"),D(M,W,0.052,"#a29e92"),D(W,I(...Y,0.07),0.052,"#827e72")}for(let V of $.stairs){let N=U(V.points,1.25),Y=N.at(-1).d,M=V.count||Math.max(2,Math.round(Y/0.43)),W=(A,k)=>[-1,1].map((_)=>I(A.x+_*A.nx*V.width/2,A.z+_*A.nz*V.width/2,k)),G=W(N[0],0.085),L;for(let A=1;A<=M;A++){let k=W(J(N,A*Y/M),0.085),_=Math.max(...[...G,...k].map((z)=>z[1])),E=([z,,P],j)=>[z,j,P];if(B(E(G[0],_),E(G[1],_),E(k[1],_),E(k[0],_),A%2?"#b1aa97":"#b9b19e"),L!==void 0)B(E(G[0],L),E(G[1],L),E(G[1],_),E(G[0],_),"#948d7c");L=_,G=k}}for(let V of $.fixtures){let[N,Y]=V.p;if(V.type==="bollard"){D(I(N,Y,0.04),I(N,Y,0.85),0.18,"#787971");continue}let[M,W]=V.dir,G=(L,A,k)=>I(N+L*M-A*W,Y+L*W+A*M,k);if(D(G(-1.4,0,0),G(-1.4,0,2.4),0.08,"#827f73"),D(G(-1.4,0,1.8),G(-1.4,0,2.35),0.34,"#78968c"),V.bench)D(G(-0.8,0,0.48),G(0.8,0,0.48),0.31,"#928978");if(V.shelter){for(let L of[-1.6,1.6])D(G(L,0.5,0),G(L,0.5,2.35),0.09,"#83887f");B(G(-2,-0.8,2.38),G(2,-0.8,2.38),G(2,0.8,2.48),G(-2,0.8,2.48),"#9caca6")}}}var R3={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function H5($,K,Q=R3.crosswalk.depth,H){let{bar:U,gap:J}=R3.crosswalk,I=$.at(-1).d,B=Math.floor((I+J)/(U+J)),D=(I-(B-1)*(U+J))/2,V=[];for(let N=0;N<B;N++){let Y=K($,D+N*(U+J)),[M,W]=H||[Y.nx,Y.nz],G=Q/(2*Math.hypot(M,W));V.push([[-1,1].map((L)=>[Y.x+L*M*G,Y.z+L*W*G]),U])}return V}var T6={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function i3({center:$,direction:K,length:Q,movement:H}){let U=Math.hypot(...K),J=K[0]/U,I=K[1]/U;return T6[H].map(([B,D])=>[$[0]+Q*(D*J+B*I),$[1]+Q*(D*I-B*J)])}var x8="#eee9d9",q3="#c7c6b6",r3=new Map;function M8($){if(!r3.has($))r3.set($,[1,3,5].map((K)=>parseInt($.slice(K,K+2),16)/255));return r3.get($)}var V5="#6b6d6a",S6="#999791";async function N5(){let $=r8("art/environment/city-first.webp"),[K,Q,H]=await Promise.all([T2("art/3d/surfaces.json",{fetcher:s2}),T2("data/zhongguancun-avenue.json",{fetcher:s2}),B8((I)=>c2($||"art/environment/city-preview.webp?v=16200",I?{cache:"reload"}:void 0))]);H.anisotropy=4,j1.envCityMap.value=H,H.userData.standIn=Boolean($);let U=(I)=>T2(I,{read:"blob"}).then((B)=>new Response(B.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),J=E8.then(()=>Promise.all([U("art/3d/paving.bin.gz"),U("art/3d/bridge-decks.bin.gz")])).then(([I,B])=>({packed:I,deckBuffer:B}));return{data:K,avenue:Q,context:H,heavy:J}}function W5($,K,Q,H,{data:U,avenue:J,context:I,heavy:B}){let D=I,{height:V}=K,N=new A2.Group,Y=new A2.Group,M=new A2.Group,W=new Map;$.add(N,Y),M.visible=!1,N.add(M);let[G,L,A,k]=T8,_=new A2.PlaneGeometry(A-G,k-L,180,150);_.rotateX(-Math.PI/2),_.translate((A+G)/2,0,(L+k)/2);let E=_.attributes.position;for(let x=0;x<E.count;x++)E.setY(x,H(E.getX(x),E.getZ(x))-0.7);let z=new A2.ShaderMaterial({uniforms:K.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}",fragmentShader:`${m2}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`}),P=new A2.Mesh(_,z);P.renderOrder=n0,$.add(P);let j=!1,R=0;if(D.userData.standIn)u8.then(()=>B8(()=>c2("art/environment/city-preview.webp?v=16200"))).then((x)=>{if(x.anisotropy=4,j1.envCityMap.value===D)j1.envCityMap.value=x,Q();D.dispose(),D=x},(x)=>console.warn("City map",x));function $1(x){let T=P2().textureSize>=1024?6:3;if(j||x>T||Date.now()<R)return;j=!0,a8.then(()=>c2("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((X1)=>{X1.anisotropy=4,j1.envCityMap.value=X1,D.dispose(),Q()},()=>{j=!1,R=Date.now()+30000})}let r=[],a=!1,u={data:U,roads:N,sports:Y,outer:P,guide:M,detail:$1,setWide:(x)=>{a=x;for(let T of r)T.setWide(x)}};Promise.all([B,b8()]).then(([x])=>c(x)).catch((x)=>console.error("Campus surfaces",x));function c({packed:x,deckBuffer:T}){function X1(q,f,m,l,e,I1=0){let A1=q.id+":"+Math.floor(f[0]/175)+","+Math.floor(f[2]/175),C1=W.get(A1);if(!C1)C1={group:q,p:[],c:[],k:[]},W.set(A1,C1);C1.p.push(...f,...m,...l),C1.c.push(...e,...e,...e),C1.k.push(I1,I1,I1)}function i(q,f,m){return[q,V(q,f)+m,f]}function Q1(q,f,m,l,e,I1,A1=0){X1(q,f,m,l,I1,A1),X1(q,f,l,e,I1,A1)}let D1=new A2.ShaderMaterial({side:A2.DoubleSide,uniforms:K.thematic,vertexShader:`
    attribute vec3 tint;attribute float surface;varying vec3 ink,p;varying float k;
    void main(){p=position;ink=tint;k=surface;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`
    ${m2}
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
    }`});function G1(q,f=2.4){let m=[],l=0;for(let e=1;e<q.length;e++){let[I1,A1]=q[e-1],[C1,k1]=q[e],R1=C1-I1,N1=k1-A1,L1=Math.hypot(R1,N1);if(L1<0.003)continue;let f1=Math.ceil(L1/f);for(let w1=0;w1<f1;w1++)m.push([I1+R1*w1/f1,A1+N1*w1/f1,l+L1*w1/f1]);l+=L1}if(l)m.push([...q.at(-1),l]);return m.map(([e,I1,A1],C1)=>{let k1=m[Math.max(0,C1-1)],R1=m[Math.min(m.length-1,C1+1)],N1=R1[0]-k1[0],L1=R1[1]-k1[1],f1=Math.hypot(N1,L1)||1;return{x:e,z:I1,d:A1,nx:-L1/f1,nz:N1/f1}})}function M1(q,f,m){let l=q.x+f*q.nx,e=q.z+f*q.nz;return[l,m===null?V(l,e):m,e]}function O1(q,f,m){let l={};for(let e of["x","z","nx","nz","d"])l[e]=q[e]+(f[e]-q[e])*m;return l}function z1(q,f,m,l,e,I1,A1=0,C1=null){let k1=M8(e);for(let R1=1;R1<f.length;R1++){let N1=f[R1-1],L1=f[R1];if(L1.d<=N1.d)continue;for(let f1=N1.d;f1<L1.d-0.00001;){let w1=C1?C1[0]+C1[1]:1,u1=f1-Math.floor((f1+0.0000001)/w1)*w1,i1=!C1||u1<C1[0]-0.0000001,o1=C1?Math.min(L1.d,f1-u1+(i1?C1[0]:w1)):L1.d;if(i1){let P1=O1(N1,L1,(f1-N1.d)/(L1.d-N1.d)),U2=O1(N1,L1,(o1-N1.d)/(L1.d-N1.d)),p1=[[P1,-1],[P1,1],[U2,1],[U2,-1]].map(([Z1,S1])=>{let r1=M1(Z1,m+S1*l/2,null);return r1[1]+=I1,r1});Q1(q,...p1,k1,A1)}f1=o1}}}function _1(q,f,m,l,e){let I1=new A2.Vector3(...f),A1=new A2.Vector3(...m),C1=A1.clone().sub(I1).normalize(),k1=new A2.Vector3().crossVectors(C1,Math.abs(C1.y)>0.9?new A2.Vector3(1,0,0):new A2.Vector3(0,1,0)).normalize().multiplyScalar(l/2),R1=new A2.Vector3().crossVectors(C1,k1).normalize().multiplyScalar(l/2),N1=(u1)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i1,o1])=>u1.clone().addScaledVector(k1,i1).addScaledVector(R1,o1).toArray()),L1=N1(I1),f1=N1(A1),w1=M8(e);for(let u1=0;u1<4;u1++)Q1(q,L1[u1],L1[(u1+1)%4],f1[(u1+1)%4],f1[u1],w1);Q1(q,...f1,w1)}let a1=new DataView(x);for(let q=0;q<a1.byteLength;q+=14){let f=a1.getUint16(q+12,!0),m=[0,4,8].map((l)=>i(a1.getInt16(q+l,!0)/16,a1.getInt16(q+l+2,!0)/16,0.032));X1(N,...m,M8(f===1?V5:f===4?"#a09b90":S6),f)}let s1=new DataView(T);for(let q=0;q<s1.byteLength;q+=40){if(s1.getUint8(q+39))continue;let f=[0,12,24].map((m)=>[0,4,8].map((l)=>s1.getFloat32(q+m+l,!0)));X1(N,...f,[36,37,38].map((m)=>s1.getUint8(q+m)/255))}function W1(q,f){let m=1;while(m<q.length-1&&q[m].d<f)m++;let l=q[m-1],e=q[m];return O1(l,e,A2.MathUtils.clamp((f-l.d)/(e.d-l.d),0,1))}function S(q,f,m=0){let l=R3[q];z1(N,f,m,l.width,l.color||x8,l.lift??0.158,0,l.pattern)}function w(q,f,m){for(let[l,e]of H5(G1(q,1),W1,f,m))z1(N,G1(l,1),0,e,"#dedbcc",0.162)}function X(q,f,m){let l=A2.ShapeUtils.triangulateShape(q.map(([e,I1])=>new A2.Vector2(e,I1)),[]);for(let e of l)X1(N,...e.map((I1)=>i(...q[I1],m)),M8(f))}let C=J.sections,g=(q)=>J.openings.some(([f,m])=>q>=f&&q<=m);function s(q,f,m){return i(q,f,m)}function K1(q,f){if(f<C[0][0]||f>C.at(-1)[0])return!1;let m=Math.min(C.length-1,Math.round((f-C[0][0])/2));return q>=C[m][1]-0.45&&q<=C[m][3]+0.45}function n(q,f){let m=q.findIndex((A1)=>A1[0]>=f);if(m<=0)return m===0?q[0]:q.at(-1);let l=q[m-1],e=q[m],I1=(f-l[0])/(e[0]-l[0]);return l.map((A1,C1)=>A1+(e[C1]-A1)*I1)}let v=J.junction.verges;for(let q=1;q<C.length;q++){let[f,m,,l]=C[q-1],[e,I1,,A1]=C[q];if(f<v[0][0]||e>v.at(-1)[0]||g((f+e)/2))continue;let[,C1,k1]=n(v,f),[,R1,N1]=n(v,e);for(let[L1,f1,w1,u1]of[[C1,m,I1,R1],[l,k1,N1,A1]])Q1(N,i(L1,f,0.052),i(f1,f,0.052),i(w1,e,0.052),i(u1,e,0.052),M8("#9a958b"),2)}for(let q of J.sides){let f=G1(q.points,1.7),m=q.kind==="footway",l=q.kind==="cycleway";z1(N,f,0,m?2.45:l?3.1:4.4,m?"#9c968c":l?"#878883":V5,0.067,m?2:1)}for(let q=1;q<C.length;q++){let[f,m,l,e]=C[q-1],[I1,A1,C1,k1]=C[q],R1=(N1,L1,f1,w1,u1,i1,o1)=>{let P1=Math.max(1,Math.ceil(Math.max(Math.abs(L1-N1),Math.abs(f1-w1))/2));for(let U2=0;U2<P1;U2++){let p1=U2/P1,Z1=(U2+1)/P1;Q1(N,s(N1+(L1-N1)*p1,f,u1),s(N1+(L1-N1)*Z1,f,u1),s(w1+(f1-w1)*Z1,I1,u1),s(w1+(f1-w1)*p1,I1,u1),M8(i1),o1)}};if(R1(m,l,C1,A1,0.09,"#767875",1),R1(l,e,k1,C1,0.09,"#777975",1),!g((f+I1)/2))R1(l-0.22,l+0.22,C1+0.22,C1-0.22,0.16,"#c2baa1",0),R1(m-0.16,m+0.1,A1+0.1,A1-0.16,0.12,"#a8a596",0),R1(e-0.1,e+0.16,k1+0.16,k1-0.1,0.12,"#a8a596",0);if(q%28===0&&!g(f))for(let[N1,L1]of[[(m+l)/2,1],[(l+e)/2,-1]]){let f1=(u1,i1)=>i(N1+i1,f+L1*u1,0.18),w1=M8("#afd6d9");Q1(M,f1(-1.9,-0.18),f1(-1.9,0.18),f1(0.3,0.18),f1(0.3,-0.18),w1),X1(M,f1(0.3,-0.72),f1(0.3,0.72),f1(2,0),w1)}}for(let q of J.markings)if(q.type==="crosswalk")w(q.points,q.depth,q.axis);else if(q.type==="arrow")X(i3(q),x8,0.16);else S(q.type,G1(q.points,1.4));let p={profile:G1,atDistance:W1,flat:i,crossing:w,polygon:X,link:(q,f,m,l)=>z1(N,G1(q,1.8),0,f,m,0.068,l),stroke:(q,f)=>S(q,G1(f,1.4)),beam:(q,f,m,l)=>_1(N,q,f,m,l),quad:(q,f,m,l,e)=>Q1(N,q,f,m,l,M8(e)),band:(q,f,m,l,e,I1,A1)=>{let C1=Math.max(1,Math.ceil(Math.max(Math.hypot(f[0]-q[0],f[1]-q[1]),Math.hypot(m[0]-l[0],m[1]-l[1]))/2)),k1=(R1,N1,L1)=>i(R1[0]+(N1[0]-R1[0])*L1/C1,R1[1]+(N1[1]-R1[1])*L1/C1,I1);for(let R1=0;R1<C1;R1++)Q1(N,k1(q,f,R1),k1(q,f,R1+1),k1(l,m,R1+1),k1(l,m,R1),M8(e),A1)},guideArrow:(q,f)=>{let m=i3({center:q,direction:f,length:3.6,movement:"through"}),l=A2.ShapeUtils.triangulateShape(m.map(([e,I1])=>new A2.Vector2(e,I1)),[]);for(let e of l)X1(M,...e.map((I1)=>i(...m[I1],0.18)),M8("#afd6d9"))}};B5(U.citySections,p),M5(U.campusStreets,p);function t(q,f){return U.citySections.some((m)=>{let[l,e]=m.axis==="x"?[q,f]:[f,q];if(l<m.sections[0][0]||l>m.sections.at(-1)[0])return!1;let[,I1,,,A1]=n(m.sections,l);return e>=I1-1&&e<=A1+1&&m.crossingStations.some((C1)=>Math.abs(C1-l)<9)})}for(let{p:q,axis:f,width:m}of U.crossings){let[l,e]=q,[I1,A1]=f,C1=-A1,k1=I1;if(K1(l,e)||t(l,e))continue;w([[l-C1*m/2,e-k1*m/2],[l+C1*m/2,e+k1*m/2]],3.3)}for(let q of U.imagePaint.filter((f)=>!K1(...f.points[0])))z1(N,G1(q.points),0,q.width,q.color,0.121);for(let[,q]of U.curbs){let f=G1(q,1);for(let m=1;m<f.length;m++){let l=f[m-1],e=f[m];_1(N,[l.x,V(l.x,l.z)+0.12,l.z],[e.x,V(e.x,e.z)+0.12,e.z],0.145,"#bab6a6")}}let J1=[];for(let{p:q,axis:f,width:m}of U.signals){if(J1.some((R1)=>Math.hypot(R1[0]-q[0],R1[1]-q[1])<9))continue;J1.push(q);let[l,e]=f,I1=q[1]+l*(m/2+0.8),A1=q[0]-e*(m/2+0.8);if(K1(...q)){let[,R1,,N1]=n(C,I1);A1=e>0?R1-0.7:N1+0.7}let C1=V(A1,I1);_1(N,[A1,C1,I1],[A1,C1+4.5,I1],0.14,q3);let k1=[A1+e*2.8,C1+4.35,I1-l*2.8];_1(N,[A1,C1+4.35,I1],k1,0.13,q3),_1(N,[k1[0],k1[1]-0.72,k1[2]],k1,0.3,"#404845");for(let R1=0;R1<3;R1++){let N1=[k1[0]-l*0.17,k1[1]-0.13-0.23*R1,k1[2]-e*0.17];_1(N,N1,[N1[0]-l*0.05,N1[1],N1[2]-e*0.05],0.13,["#ad7465","#a79764","#688b75"][R1])}}let U1=new Map,E1=(q)=>q.join(",");for(let q of U.bridges.filter((f)=>f.part==="span")){let f=Math.max(...q.points.map(([m,l])=>V(m,l)))+5.15;for(let m of q.points)U1.set(E1(m),f)}for(let q of U.bridges){let f=q.part==="stairs",m=q.points,l=G1(m,f?0.38:1.4);if(!l.length)continue;let e=l.at(-1).d,I1=U1.get(E1(m[0]))??V(...m[0])+5.15,A1=V(...m.at(-1))+0.1,C1=Math.max(1,Math.round((I1-A1)/0.155)),k1=(N1)=>f?I1+(A1-I1)*Math.round(N1/e*C1)/C1:I1,R1=-10;for(let N1=0;N1<l.length;N1++){let L1=l[N1],f1=k1(L1.d);if(N1){let w1=l[N1-1],u1=k1(w1.d),i1=M8("#aea99b"),o1=q.width/2,P1=M1(w1,-o1,u1),U2=M1(w1,o1,u1),p1=M1(L1,o1,u1),Z1=M1(L1,-o1,u1);if(Q1(N,P1,U2,p1,Z1,i1),f&&u1!==f1)Q1(N,Z1,p1,M1(L1,o1,f1),M1(L1,-o1,f1),M8("#877f70"));for(let S1 of[-1,1]){let r1=S1*o1;Q1(N,M1(w1,r1,u1),M1(L1,r1,u1),M1(L1,r1,f1-0.38),M1(w1,r1,u1-0.38),M8("#837d70"));for(let B2 of[0.52,1.08])_1(N,M1(w1,r1,u1+B2),M1(L1,r1,f1+B2),0.078,q3)}}if(L1.d-R1>=2.05||N1===l.length-1){for(let w1 of[-1,1])_1(N,M1(L1,w1*q.width/2,f1),M1(L1,w1*q.width/2,f1+1.08),0.086,q3);R1=L1.d}}if(!f)for(let N1 of[l[0],l.at(-1)])_1(N,[N1.x,V(N1.x,N1.z),N1.z],[N1.x,I1-0.38,N1.z],0.6,"#959184")}for(let[q,f]of U.sportsPaint)z1(Y,G1(f,1.65),0,q,x8,0.082);for(let[q,f,m,l]of U.goals){let e=V((q[0]+f[0])/2,(q[1]+f[1])/2)+0.055,I1=(A1,C1,k1=0)=>[A1[0]-m[0]*k1,e+C1,A1[1]-m[1]*k1];for(let A1 of[q,f])_1(Y,I1(A1,0),I1(A1,l),0.1,x8),_1(Y,I1(A1,l),I1(A1,l*0.77,1.1),0.07,x8),_1(Y,I1(A1,l*0.77,1.1),I1(A1,0,1.5),0.07,x8);_1(Y,I1(q,l),I1(f,l),0.1,x8),_1(Y,I1(q,l*0.77,1.1),I1(f,l*0.77,1.1),0.07,x8)}let b1=new Map;for(let q of W.values()){if(!b1.has(q.group))b1.set(q.group,[]);b1.get(q.group).push({position:q.p,tint:q.c,surface:q.k})}for(let[q,f]of b1)r.push(L3(q,D1,f,{position:3,tint:3,surface:1}));for(let q of r)q.setWide(a);for(let q of[N,Y])q.traverse((f)=>{if(f.isMesh)f.renderOrder=P3});W.clear(),Q()}return u}import*as $3 from"three";function D5($,K,Q,H,U,J,I){let B=window.CAMPUS,D=[],V=new $3.Vector3,N=null;function Y(T){if(!I||T.button>0)return;N={id:T.currentTarget.dataset.id,x:T.clientX,y:T.clientY,pointer:T.pointerId},I.dispatchEvent(new PointerEvent("pointerdown",T)),T.preventDefault()}addEventListener("pointerup",(T)=>{if(!N||T.pointerId!==N.pointer)return;let{id:X1,x:i,y:Q1}=N;if(N=null,X1&&Math.hypot(T.clientX-i,T.clientY-Q1)<6)setTimeout(()=>U(X1))},!0),addEventListener("pointercancel",()=>{N=null});let M=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function W(T){let X1=K.get(T.id);if(X1){let Q1=T.campus==="thu"&&T.point;return new $3.Vector3(Q1?Q1[0]:X1.origin[0],X1.bounds[4]+1.3,Q1?Q1[1]:X1.origin[2])}let i=T.point;if(!i){let Q1=(T.x-B.screenOrigin[0])/2.1213203436,D1=(T.y-B.screenOrigin[1])/1.0606601718;i=[(Q1+D1)/2,(D1-Q1)/2]}return new $3.Vector3(i[0],H.height(...i)+0.5,i[1])}let G={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},L=Object.fromEntries(Object.entries(G).filter(([,T])=>T)),A=new Map;for(let T of $.values()){let X1=W(T);if(!Number.isFinite(X1.x)||!Number.isFinite(X1.z))continue;let i=M.indexOf(T.district);A.set(T.id,{id:T.id,name:T.name,short:L[T.id],district:T.district,pt:X1,rank:Q.has(T.id)||T.major?-1:i<0?6:i,known:!["未命名","待核","未核名","地图单体"].some((Q1)=>T.name.includes(Q1)),source:T.source,title:[T.name,...T.aliases||[]].join(" · ")})}let k=new Map,_=new Map,E=(T,X1)=>Math.floor(T/30)+","+Math.floor(X1/30);for(let T of A.values()){let X1=E(T.pt.x,T.pt.z);if(!_.has(X1))_.set(X1,[]);_.get(X1).push(T)}for(let T of A.values()){let X1=Math.floor(T.pt.x/30),i=Math.floor(T.pt.z/30);for(let Q1=-1;Q1<=1;Q1++)for(let D1=-1;D1<=1;D1++)for(let G1 of _.get(X1+Q1+","+(i+D1))||[]){if(G1===T||T.name.length<2||G1.name.length<2||!(T.name.includes(G1.name)||G1.name.includes(T.name)))continue;if((T.pt.x-G1.pt.x)**2+(T.pt.z-G1.pt.z)**2>900)continue;if(!k.has(T.id))k.set(T.id,[]);k.get(T.id).push(G1.id)}}let z=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],P=[...A.values()].sort((T,X1)=>T.rank-X1.rank),j=z.map(([T,X1])=>A.has(T)?{...A.get(T),name:X1||A.get(T).name,priority:!0}:null).filter(Boolean),R=new Set(j.map((T)=>T.id)),$1=P.filter((T)=>$.get(T.id)?.major&&!R.has(T.id)),r=420,a={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},o=[...A.values()].filter((T)=>T.known&&((T.id in G)||(T.district in a))&&!R.has(T.id)&&T.name.length>=2&&T.name.length<=12).map((T)=>({...T,weight:T.id in G?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(T.name)?0.8:a[T.district]})),u=H.info.labels.map(([T,X1,i])=>({pt:new $3.Vector3(T,i-H.info.datum+0.12,X1),n:i,name:i+" m"})),c=H.info.laser.map(([T,X1,i,Q1,D1,G1,M1])=>({pt:new $3.Vector3(T,H.height(T,X1)+0.3,X1),name:i.toFixed(2)+" m · "+Q1,title:D1+" · "+G1+" · "+M1}));function x(T,X1,i,Q1,D1){let{clientWidth:G1,clientHeight:M1}=X1,O1=D1.density==="major",z1=[],_1=new Set,a1=new Set,s1=0,W1=G1<600,S=G1<600?12:28,w=G1<600?42:55;function X(v,p,t=!1){if(!v)return;if(V.copy(v.pt),D1.flat&&p==="name")V.y=H.height(V.x,V.z)+0.5;if(V.project(T),V.z<-1||V.z>1||Math.abs(V.x)>1||V.y<-1||!t&&V.y>1)return;let J1=p==="minor";if(J1)p="name";let U1=J1?W1?10:12:p==="name"?W1?10.5:13:p==="zone"?12:6.5,E1=p==="name"?t?18:6:16,b1=(V.x+1)*G1/2,q=t?Math.max(40,(1-V.y)*M1/2):(1-V.y)*M1/2,f=(v.name.length*U1+E1)/2;if(b1<f||b1>G1-f||q<23||q>M1-8)return;if(!t&&O1&&p==="name"&&(q<Math.min(80,M1*0.16)||q>M1-Math.min(95,M1*0.12)))return;let m=J1?6:O1?S:4,l=J1?26:O1?w:25;if(!t&&(_1.has(v.name)||k.get(v.id)?.some((R1)=>a1.has(R1))||z1.some(([R1,N1,L1])=>Math.abs(R1-b1)<L1+f+m&&Math.abs(N1-q)<l)))return;let e=D[s1];if(!e)e=document.createElement("button"),e.type="button",e.onpointerdown=Y,e.onclick=(R1)=>{if((!I||R1.detail===0)&&e.dataset.id)U(e.dataset.id)},D.push(e),J.append(e);if(s1++,e.hidden)e.hidden=!1;let I1=p==="name"?"marker"+(v.id===Q1?" selected":J1?" minor":""):"height-label "+p;if(e.className!==I1)e.className=I1;if(e.textContent!==v.name)e.textContent=v.name;let A1=v.title||v.name,C1=v.id||"",k1=p==="name"?0:-1;if(e.title!==A1)e.title=A1;if(e.dataset.id!==C1)e.dataset.id=C1;if(e.tabIndex!==k1)e.tabIndex=k1;if(e.style.translate=Math.round(b1)+"px "+Math.round(q)+"px",z1.push([b1,q,f]),p==="name"){if(_1.add(v.name),v.id)a1.add(v.id)}}let C=D1.density!=="none";if(C&&D1.zones)for(let v of D1.zones)X(v,"zone");if(C){let v=A.get(Q1),p=D1.focusPin?.id===Q1?D1.focusPin.pt:null,t=v&&D1.top?.(Q1);X(v&&p?{...v,pt:p}:v&&t>v.pt.y-1.3?{...v,pt:v.pt.clone().setY(t+1.3)}:v,"name",!0)}if(D1.laser)for(let v of c)X(v,"laser");if(D1.contours){for(let v of u)if(v.n%D1.interval===0)X(v,"contour")}let g=K.get(Q1)?.bounds||$.get(Q1)?.bounds,s=g?(v)=>v.x>g[0]-4&&v.x<g[3]+4&&v.z>g[2]-4&&v.z<g[5]+4:()=>!1,K1=P;if(D1.density==="major"){for(let v of $1)V.copy(v.pt).project(T),v.distance=V.x**2+V.y**2;K1=[...j,...$1.sort((v,p)=>v.distance-p.distance)]}let n=Math.max(4,Math.min(10,Math.round(G1*M1/60000)+1));if(C)for(let v of K1){if(D1.density==="major"&&_1.size>=n)break;if(!v.known||v.id===Q1||s(v.pt)||!v.priority&&(i>680&&v.rank>4||i>350&&v.rank>7))continue;X(v,"name")}if(C&&D1.density==="major"&&i<r){let v=i*1.3,p=D1.center?.x??0,t=D1.center?.z??0,J1=[];for(let b1 of o){if(i>260&&b1.weight>0.3||Math.abs(b1.pt.x-p)>v||Math.abs(b1.pt.z-t)>v||a1.has(b1.id)||b1.id===Q1||s(b1.pt))continue;if(V.copy(b1.pt).project(T),Math.abs(V.x)>0.92||Math.abs(V.y)>0.92)continue;J1.push([b1.weight+Math.hypot(V.x,V.y*0.8),b1])}J1.sort((b1,q)=>b1[0]-q[0]);let U1=G1<600?5:9,E1=0;for(let[,b1]of J1){if(E1>=U1)break;let q=s1;if(X(b1.short?{...b1,name:b1.short}:b1,"minor"),s1>q)E1++}}for(let v=s1;v<D.length;v++)if(!D[v].hidden)D[v].hidden=!0}return{render:x,anchor:W}}import{Controls as j6,MOUSE as Z3,Quaternion as G5,Spherical as U5,TOUCH as J3,Vector2 as A8,Vector3 as C8,Plane as z6,Ray as k6,MathUtils as w6}from"three";var I5={type:"change"},t3={type:"start"},A5={type:"end"},T3=new k6,E5=new z6,g6=Math.cos(70*w6.DEG2RAD),h2=new C8,X8=2*Math.PI,_2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},a3=0.000001;class e3 extends j6{constructor($,K=null){super($,K);if(this.state=_2.NONE,this.enabled=!0,this.target=new C8,this.cursor=new C8,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Z3.ROTATE,MIDDLE:Z3.DOLLY,RIGHT:Z3.PAN},this.touches={ONE:J3.ROTATE,TWO:J3.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new C8,this._lastQuaternion=new G5,this._lastTargetPosition=new C8,this._quat=new G5().setFromUnitVectors($.up,new C8(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new U5,this._sphericalDelta=new U5,this._scale=1,this._panOffset=new C8,this._rotateStart=new A8,this._rotateEnd=new A8,this._rotateDelta=new A8,this._panStart=new A8,this._panEnd=new A8,this._panDelta=new A8,this._dollyStart=new A8,this._dollyEnd=new A8,this._dollyDelta=new A8,this._dollyDirection=new C8,this._mouse=new A8,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=x6.bind(this),this._onPointerDown=b6.bind(this),this._onPointerUp=v6.bind(this),this._onContextMenu=c6.bind(this),this._onMouseWheel=u6.bind(this),this._onKeyDown=h6.bind(this),this._onTouchStart=p6.bind(this),this._onTouchMove=m6.bind(this),this._onMouseDown=f6.bind(this),this._onMouseMove=y6.bind(this),this._interceptControlDown=d6.bind(this),this._interceptControlUp=l6.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(I5),this.update(),this.state=_2.NONE}update($=null){let K=this.object.position;if(h2.copy(K).sub(this.target),h2.applyQuaternion(this._quat),this._spherical.setFromVector3(h2),this.autoRotate&&this.state===_2.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let Q=this.minAzimuthAngle,H=this.maxAzimuthAngle;if(isFinite(Q)&&isFinite(H)){if(Q<-Math.PI)Q+=X8;else if(Q>Math.PI)Q-=X8;if(H<-Math.PI)H+=X8;else if(H>Math.PI)H-=X8;if(Q<=H)this._spherical.theta=Math.max(Q,Math.min(H,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(Q+H)/2?Math.max(Q,this._spherical.theta):Math.min(H,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let U=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let J=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),U=J!=this._spherical.radius}if(h2.setFromSpherical(this._spherical),h2.applyQuaternion(this._quatInverse),K.copy(this.target).add(h2),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let J=null;if(this.object.isPerspectiveCamera){let I=h2.length();J=this._clampDistance(I*this._scale);let B=I-J;this.object.position.addScaledVector(this._dollyDirection,B),this.object.updateMatrixWorld(),U=!!B}else if(this.object.isOrthographicCamera){let I=new C8(this._mouse.x,this._mouse.y,0);I.unproject(this.object);let B=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),U=B!==this.object.zoom;let D=new C8(this._mouse.x,this._mouse.y,0);D.unproject(this.object),this.object.position.sub(D).add(I),this.object.updateMatrixWorld(),J=h2.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(J!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(J).add(this.object.position);else if(T3.origin.copy(this.object.position),T3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(T3.direction))<g6)this.object.lookAt(this.target);else E5.setFromNormalAndCoplanarPoint(this.object.up,this.target),T3.intersectPlane(E5,this.target)}else if(this.object.isOrthographicCamera){let J=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),J!==this.object.zoom)this.object.updateProjectionMatrix(),U=!0}if(this._scale=1,this._performCursorZoom=!1,U||this._lastPosition.distanceToSquared(this.object.position)>a3||8*(1-this._lastQuaternion.dot(this.object.quaternion))>a3||this._lastTargetPosition.distanceToSquared(this.target)>a3)return this.dispatchEvent(I5),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return X8/60*this.autoRotateSpeed*$;else return X8/60/60*this.autoRotateSpeed}_getZoomScale($){let K=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*K)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,K){h2.setFromMatrixColumn(K,0),h2.multiplyScalar(-$),this._panOffset.add(h2)}_panUp($,K){if(this.screenSpacePanning===!0)h2.setFromMatrixColumn(K,1);else h2.setFromMatrixColumn(K,0),h2.crossVectors(this.object.up,h2);h2.multiplyScalar($),this._panOffset.add(h2)}_pan($,K){let Q=this.domElement;if(this.object.isPerspectiveCamera){let H=this.object.position;h2.copy(H).sub(this.target);let U=h2.length();U*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*U/Q.clientHeight,this.object.matrix),this._panUp(2*K*U/Q.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/Q.clientWidth,this.object.matrix),this._panUp(K*(this.object.top-this.object.bottom)/this.object.zoom/Q.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,K){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let Q=this.domElement.getBoundingClientRect(),H=$-Q.left,U=K-Q.top,J=Q.width,I=Q.height;this._mouse.x=H/J*2-1,this._mouse.y=-(U/I)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let K=this.domElement;this._rotateLeft(X8*this._rotateDelta.x/K.clientHeight),this._rotateUp(X8*this._rotateDelta.y/K.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let K=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(X8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);K=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-X8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);K=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(X8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);K=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-X8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);K=!0;break}if(K)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let K=this._getSecondPointerPosition($),Q=0.5*($.pageX+K.x),H=0.5*($.pageY+K.y);this._rotateStart.set(Q,H)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let K=this._getSecondPointerPosition($),Q=0.5*($.pageX+K.x),H=0.5*($.pageY+K.y);this._panStart.set(Q,H)}}_handleTouchStartDolly($){let K=this._getSecondPointerPosition($),Q=$.pageX-K.x,H=$.pageY-K.y,U=Math.sqrt(Q*Q+H*H);this._dollyStart.set(0,U)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let Q=this._getSecondPointerPosition($),H=0.5*($.pageX+Q.x),U=0.5*($.pageY+Q.y);this._rotateEnd.set(H,U)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let K=this.domElement;this._rotateLeft(X8*this._rotateDelta.x/K.clientHeight),this._rotateUp(X8*this._rotateDelta.y/K.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let K=this._getSecondPointerPosition($),Q=0.5*($.pageX+K.x),H=0.5*($.pageY+K.y);this._panEnd.set(Q,H)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let K=this._getSecondPointerPosition($),Q=$.pageX-K.x,H=$.pageY-K.y,U=Math.sqrt(Q*Q+H*H);this._dollyEnd.set(0,U),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let J=($.pageX+K.x)*0.5,I=($.pageY+K.y)*0.5;this._updateZoomParameters(J,I)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let K=0;K<this._pointers.length;K++)if(this._pointers[K]==$.pointerId){this._pointers.splice(K,1);return}}_isTrackingPointer($){for(let K=0;K<this._pointers.length;K++)if(this._pointers[K]==$.pointerId)return!0;return!1}_trackPointer($){let K=this._pointerPositions[$.pointerId];if(K===void 0)K=new A8,this._pointerPositions[$.pointerId]=K;K.set($.pageX,$.pageY)}_getSecondPointerPosition($){let K=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[K]}_customWheelEvent($){let K=$.deltaMode,Q={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(K){case 1:Q.deltaY*=16;break;case 2:Q.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)Q.deltaY*=10;return Q}}function b6($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function x6($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function v6($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(A5),this.state=_2.NONE;break;case 1:let K=this._pointers[0],Q=this._pointerPositions[K];this._onTouchStart({pointerId:K,pageX:Q.x,pageY:Q.y});break}}function f6($){let K;switch($.button){case 0:K=this.mouseButtons.LEFT;break;case 1:K=this.mouseButtons.MIDDLE;break;case 2:K=this.mouseButtons.RIGHT;break;default:K=-1}switch(K){case Z3.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=_2.DOLLY;break;case Z3.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=_2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=_2.ROTATE}break;case Z3.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=_2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=_2.PAN}break;default:this.state=_2.NONE}if(this.state!==_2.NONE)this.dispatchEvent(t3)}function y6($){switch(this.state){case _2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case _2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case _2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function u6($){if(this.enabled===!1||this.enableZoom===!1||this.state!==_2.NONE)return;$.preventDefault(),this.dispatchEvent(t3),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(A5)}function h6($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function p6($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case J3.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=_2.TOUCH_ROTATE;break;case J3.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=_2.TOUCH_PAN;break;default:this.state=_2.NONE}break;case 2:switch(this.touches.TWO){case J3.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=_2.TOUCH_DOLLY_PAN;break;case J3.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=_2.TOUCH_DOLLY_ROTATE;break;default:this.state=_2.NONE}break;default:this.state=_2.NONE}if(this.state!==_2.NONE)this.dispatchEvent(t3)}function m6($){switch(this._trackPointer($),this.state){case _2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case _2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case _2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case _2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=_2.NONE}}function c6($){if(this.enabled===!1)return;$.preventDefault()}function d6($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function l6($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as V1 from"three";import*as a2 from"three";function _5($,K,Q,H,U){let J=!1,I=null,B=0,D=new a2.Box3;for(let V of K.models)if(V.signs)D.expandByPoint(new a2.Vector3(...V.bounds.slice(0,3))),D.expandByPoint(new a2.Vector3(...V.bounds.slice(3)));return function(N){let Y=K.signTexture;if(!Y||I||J||Date.now()<B||!N.intersectsBox(D))return;J=!0,c2(Q+Y.file+"?v="+K.geometryRevision,{priority:"low"}).then((M)=>{M.anisotropy=8;let W=[],G=[];for(let k of K.models){let _=k.signs;if(!_)continue;for(let E=0;E<_.length;E+=5){for(let z=0;z<3;z++)W.push(k.origin[z]+_[E+z]/64);G.push(_[E+3]/(16*Y.size[0]),_[E+4]/(16*Y.size[1]))}}let L=new a2.BufferGeometry;L.setAttribute("position",new a2.Float32BufferAttribute(W,3)),L.setAttribute("uv",new a2.Float32BufferAttribute(G,2));let A=new a2.ShaderMaterial({uniforms:{...H,lettering:{value:M}},side:a2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
          varying vec2 coord; varying vec3 world;
          void main(){coord=uv;world=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
        `,fragmentShader:`
          ${m2}
          varying vec2 coord; varying vec3 world; uniform sampler2D lettering;
          void main(){
            vec4 ink=texture2D(lettering,coord);
            if(ink.a<.38)discard;
            vec3 normal=normalize(cross(dFdx(world),dFdy(world)));
            gl_FragColor=vec4(sceneLight(ink.rgb,world,normal,.0,.55,.12),1.);
          }
        `});I=new a2.Mesh(L,A),O8(I,()=>{$.add(I),U()})},()=>{J=!1,B=Date.now()+5000})}}function L5($,K,Q,H,U){let J=null,I=null,B=null,D,V=[],N=new Map;function Y(G){for(let L of G)H(L)}function M(){clearTimeout(D),B?.terminate(),B=null,Y(V),V=[]}function W(G){if(G!==null&&Date.now()<(N.get(G)||0))G=null;if(G===I)return;if(M(),I=G,J)Y(J.meshes),J=null;if(G===null)return;D=setTimeout(()=>{let L=$[G],A=L.parts,k=0;B=new Worker("orbit-worker.js");let _=()=>{N.set(G,Date.now()+30000),M(),I=null,U()};function E(){let[z,P]=A[k];B.postMessage({key:G,url:"art/3d/parts/"+L.file+"-"+z+".bin.gz"+K,groups:[[{index:G,origin:L.origin,offset:0,count:P,retint:L.retint}]]})}B.onerror=_,B.onmessage=({data:z})=>{if(z.error){_();return}if(z.batch){let P=Q(z.batch);P.visible=!1,V.push(P)}if(z.done&&++k===A.length){J={index:G,meshes:V},V=[],B.terminate(),B=null;for(let P of J.meshes)P.visible=!0;U()}else if(z.done)E()},E()},180)}return{update:W,showing:(G)=>J?.index===G,requested:()=>I,meshes:()=>J?.meshes||[]}}import*as N8 from"three";var P5={},$0=6,F5=14;function S3(){return 0}function J0($){let K=(Q)=>{let H=S3(Q)>0;if(H==="FACADES"in $.defines)return;if(H)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};K(x2.tier),d2(K)}function n6($,K){let Q=P5[K.includes("tsinghua")?"thu":"pku"]||{},H=new Float32Array($.length*$0*4);for(let[J,I]of $.entries()){let B=Q[I.id];if(!B)continue;let D=J*$0*4,V=B.ent||[],N=V[0]||[0,0,-1,0],Y=V[1]||[0,0,-1,0];H.set([I.bounds[1],B.fh,B.g,B.st],D),H.set([B.wall[0]/255,B.wall[1]/255,B.wall[2]/255,B.sty+16*(B.flat||0)],D+4),H.set([B.w[0],B.w[1],B.w[2],B.w[3]],D+8),H.set([B.frame[0]/255,B.frame[1]/255,B.frame[2]/255,B.px],D+12),H.set([B.pz,N[0],N[1],N[2]*8+N[3]],D+16);let M=B.base?(B.base[0]>>3<<10|B.base[1]>>3<<5|B.base[2]>>3)*4+(B.bs||1):0;H.set([Y[0],Y[1],Y[2]*8+Y[3],M],D+20)}let U=new N8.DataTexture(H,$0,$.length,N8.RGBAFormat,N8.FloatType);return U.needsUpdate=!0,U}function O5($,K){let Q={facadeTex:{value:n6($,K)},facadeLevel:{value:S3(x2.tier)}};return d2((H)=>{Q.facadeLevel.value=S3(H)}),Q}var C5=`
flat varying float fOwner;
void facadeFetch(float owner,float count){fOwner=owner;}`,R5=`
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
  if(facadeLevel<.5 || abs(n.y)>.5 || sw==${F5}.)return f;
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
}`;function q5($,K,Q){let U=(P5[Q.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!U||!U.ent||S3(x2.tier)===0)return null;let J=[],I=[],B=[0.8,0.79,0.76],D=[0.7,0.69,0.66];function V(Y,M,W,G,L,A,k){let _=[[Y,M,W],[G,M,W],[G,L,W],[Y,L,W],[Y,M,A],[G,M,A],[G,L,A],[Y,L,A]],E=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[z,P,j,R]of E)for(let $1 of[z,P,j,z,j,R])J.push(..._[$1]),I.push(k[0]*255,k[1]*255,k[2]*255,F5)}for(let[Y,M,W,G]of U.ent){let R=function($1,r,a,o,u,c,x){let T=[Y+k*$1+L*a,Y+k*r+L*a,Y+k*r+L*o,Y+k*$1+L*o],X1=[M+_*$1+A*a,M+_*r+A*a,M+_*r+A*o,M+_*$1+A*o];V(Math.min(...T),u,Math.min(...X1),Math.max(...T),c,Math.max(...X1),x)},L=W===0?1:W===1?-1:0,A=W===3?1:W===4?-1:0,k=A,_=-L,E=$.bounds[1],z=G/2+0.7,P=G>3?2.2:1.6,j=Math.min(U.g-0.25,3.05);if(R(-z,z,-0.4,P,E+j-0.22,E+j,B),G>3)R(-z+0.15,-z+0.4,P-0.35,P-0.1,E,E+j-0.22,D),R(z-0.4,z-0.15,P-0.35,P-0.1,E,E+j-0.22,D);for(let $1=0;$1<3;$1++)R(-z+0.2-$1*0.12,z-0.2+$1*0.12,-0.3,0.5+($1+1)*0.32,E-0.02,E+0.38-$1*0.12,D)}let N=new N8.BufferGeometry;return N.setAttribute("position",new N8.BufferAttribute(new Float32Array(J),3)),N.setAttribute("tint",new N8.BufferAttribute(new Uint8Array(I),4,!0)),N.setAttribute("owner",new N8.BufferAttribute(new Uint16Array(J.length/3).fill(K),1)),N.computeBoundingSphere(),N.computeBoundingBox(),N}import*as W8 from"three";function T5($,K){let Q=1/0,H=1/0,U=1/0,J=-1/0,I=-1/0,B=-1/0;for(let D=0;D<K.length;D+=3){let V=K[D],N=K[D+1],Y=K[D+2];if(V<Q)Q=V;if(V>J)J=V;if(N<H)H=N;if(N>I)I=N;if(Y<U)U=Y;if(Y>B)B=Y}if(!(Q<=J)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new W8.Box3(new W8.Vector3(Q,H,U),new W8.Vector3(J,I,B)),$.boundingSphere=new W8.Sphere(new W8.Vector3((Q+J)/2,(H+I)/2,(U+B)/2),Math.hypot(J-Q,I-H,B-U)/2)}function S5($){let K=1/0,Q=1/0,H=1/0,U=-1/0,J=-1/0,I=-1/0;for(let B=0;B<$.length;B+=3){let D=$[B],V=$[B+1],N=$[B+2];if(D<K)K=D;if(D>U)U=D;if(V<Q)Q=V;if(V>J)J=V;if(N<H)H=N;if(N>I)I=N}return K<=U?new W8.Box3(new W8.Vector3(K,Q,H),new W8.Vector3(U,J,I)):new W8.Box3}import*as m1 from"three";var j5=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1208.2,-705.8],[1209.8,-488.2],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];import*as v1 from"three";var s6=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],i6=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],r6=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],a6=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class Z0 extends Error{}var G3=null;function t6(){if(G3)return G3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};G3=class{constructor(Q){this.real=Q,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let K=G3.prototype;for(let Q of r6)if(Q in $)K[Q]=function(...H){this.ops.push(1,Q,H)};for(let Q of s6)if(Q in $)K[Q]=function(...H){if(this.ops.push(1,Q,H),this.mirror[Q](...H),Q==="save")this.stack.push({...this.state});else if(Q==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let Q of i6)if(Q in $)K[Q]=function(...H){return this.real[Q](...H)};for(let Q of a6)if(Q in $)Object.defineProperty(K,Q,{get(){return Q in this.state?this.state[Q]:this.real[Q]},set(H){this.state[Q]=H,this.ops.push(0,Q,H)}});for(let Q of Object.getOwnPropertyNames($))if(!(Q in K)&&typeof Object.getOwnPropertyDescriptor($,Q).value==="function")K[Q]=()=>{throw new Z0(Q)};return G3}var j3=null;function z5($,K,Q){let H=t6();if(!j3){let J=document.createElement("canvas");J.width=J.height=1,j3=J.getContext("2d")}j3.setTransform($.getTransform());let U=new H($);U.mirror=j3;try{K(U,...Q)}catch(J){if(J instanceof Z0)return null;throw J}return U.ops}function k5($,K,Q,H){let U=Q;while(U<K.length){let J=Math.min(K.length,U+1536);for(;U<J;U+=3)if(K[U]===0)$[K[U+1]]=K[U+2];else $[K[U+1]](...K[U+2]);if(performance.now()>=H)break}return U}var d8=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62,phone:{extent:50,low:0.3}},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-4wxth3c9.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-kyb17t4c.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:0.04,phone:{extent:124}},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-5ymxe2f6.js")},{id:"pku-wusi",view:{azimuth:40,tilt:30,extent:135,look:[264.4,632.3],phone:{azimuth:0,tilt:40,extent:215,low:0,look:[262,630]}},campus:"pku",replaces:[],place:"relation/20442151",at:[264.4,632.3],radius:60},{id:"pku-weiming-lake",view:{azimuth:-111,tilt:28,extent:220},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0,extent:36,low:0.32,phone:{extent:36,low:0.08}},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-ztnwgpy2.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-73gwdc7a.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:118,tilt:21,extent:44,low:0.18,look:[454.3,136],phone:{azimuth:118,extent:38,low:0.35,look:[454.3,127]}},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-1nt3sfvv.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-p555kete.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-evdc107r.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-66t7zype.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-qwkkkz2h.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-wbyvxpac.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-m4rmxs1k.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-wwq0svtq.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-tn4vmzcx.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-3c6nc30a.js")},{id:"pku-sanjiaodi",view:{azimuth:-30,extent:32,phone:{extent:36,low:0.32}},campus:"pku",replaces:[],place:"way/1100981978",at:[30.2,444.6],radius:16,load:()=>import("./sanjiaodi-2k092mh3.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-sp31x5de.js")},{id:"pku-jingyuan-lawn",view:{azimuth:40,tilt:34,extent:135,phone:{azimuth:70,tilt:36,extent:150,low:0,look:[-200,180]}},campus:"pku",replaces:[],place:"way/226703004",at:[-163.6,176],radius:60},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-z9nzan6p.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-z9nzan6p.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-z9nzan6p.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-z9nzan6p.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-z9nzan6p.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-z9nzan6p.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-100,tilt:14,low:0.05,phone:{azimuth:-90,tilt:20,extent:80,low:0.3,roof:0},extent:46,front:[228,178],wall:22.5,roof:0.25},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-82a270r5.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-4twrs462.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-x9psqqn6.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-egmasp92.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-s2x7ajmt.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-3tt1vf9h.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-3tt1vf9h.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-3tt1vf9h.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-3tt1vf9h.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-900vw9y4.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-900vw9y4.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-ba8hmd97.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-prgfkmys.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-qvhmszxb.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-a33pmrj1.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-3gsxhnw8.js")},{id:"pku-nongyuan",view:{azimuth:135,tilt:16,extent:30,low:0.3,front:[212,457],phone:{tilt:22,extent:75,low:0.35}},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-nk0axrzs.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-0dtb1n92.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-s9ak1qw4.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-r9j82zt7.js")},{id:"pku-dorms28",view:{azimuth:90,tilt:16,extent:50,low:0.3,phone:{azimuth:65,tilt:24,extent:66,low:0.28,look:[19.7,542.4]}},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-vzjbyfz1.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-jngpzv85.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-d4zfeffr.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-6e3wnyvz.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-ka6zkz9k.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-j4hd9fnd.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-j4hd9fnd.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-j4hd9fnd.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-canteen",view:{azimuth:90,tilt:18,extent:30,low:0.3,front:[29.2,310.5],phone:{tilt:24,extent:80,low:0.35}},campus:"pku",replaces:[],at:[11.6,307.2],radius:24,clip:{model:"way/446944417",boxes:[[26.7,0,304.8,31,9,317]]},load:()=>import("./yannan-canteen-zc83gnes.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-jhae9qkb.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-jhae9qkb.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-jhae9qkb.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-jhae9qkb.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-jhae9qkb.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-jhae9qkb.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-jhae9qkb.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-jhae9qkb.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-jhae9qkb.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-jhae9qkb.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-276d9sgg.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-276d9sgg.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-276d9sgg.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-276d9sgg.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-276d9sgg.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-276d9sgg.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-r3m13jrk.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-r3m13jrk.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-r3m13jrk.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-r3m13jrk.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-guanghua",view:{azimuth:50,tilt:28,extent:45,low:0.3,front:[281.5,-306.3],look:[288,-311],phone:{extent:100,low:0.1,look:[276,-314]}},campus:"pku",replaces:["way/240825567"],at:[300,-300],radius:60,load:()=>import("./guanghua-dy4xgs95.js")},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-dxnjn2w0.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0,look:[1218.5,-866.3],extent:24,low:0,phone:{look:[1218.5,-866.3]}},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-gg7yavhs.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-wsn2zwqg.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997],phone:{extent:140,low:0.32}},campus:"thu",replaces:["way/83805067","way/1337329588"],load:()=>import("./xuetang-h45xkb1x.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-8qhpag3q.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-w7gx8gm8.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-v3vezmyg.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90,phone:{extent:60,low:0.2}},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-55zrk6ty.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-x4ap4gg8.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-7jtsjhhf.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-7rd0gnnm.js")},{id:"thu-old-library",view:{azimuth:-35,tilt:14,extent:60,low:0.3,front:[1280,-1274],phone:{tilt:20,extent:80,low:0.25}},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-gcxr3gtv.js")},{id:"thu-new-xuetang",view:{azimuth:-90,tilt:14,extent:64,low:0.35,front:[1613.5,-926],wall:17,roof:0.3,near:45,phone:{azimuth:-65,tilt:26,extent:160,low:0.12,roof:0}},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-2y39kzqf.js")},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-8wfnm9zn.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-x9a7882e.js")},{id:"thu-zijing",view:{azimuth:20,phone:{azimuth:15,tilt:28,extent:140,low:0.35,look:[1515.6,-1935.8]}},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-v4gajwwe.js")},{id:"thu-guanchou",view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:0.25,phone:{azimuth:45,extent:58,low:0.2}},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-8hy0yn1p.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-z21ew8e0.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-bmstndp1.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-6fkr20kx.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-hhanscdd.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-d99tarvh.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-9wdaq7ts.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-d14mep7r.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-pvz5893s.js")},{id:"thu-qingfenyuan",view:{azimuth:-90,tilt:25,extent:36,low:0.08,front:[1518.6,-1410],wall:15.4,roof:0.25,phone:{extent:85,low:0.25,roof:0}},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-phkjd1jg.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-bm2r9r53.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-bm2r9r53.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-bm2r9r53.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:-40,tilt:22,extent:75,low:0.3,front:[1650.8,-1015.4],phone:{tilt:26,extent:120,low:0.35}},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-ynpxak5h.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-kxa9vbw2.js")},{id:"thu-zijing-field",view:{azimuth:15,tilt:28,extent:150,look:[1640,-1880],phone:{tilt:26,extent:150,low:0.3,look:[1640,-1940]}},campus:"thu",replaces:[],place:"way/32954864",at:[1651.4,-1851.1],radius:60},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-bq3kqmma.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-6rghx7ny.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-8cddnxgr.js")},{id:"thu-lingling-pavilion",view:{azimuth:0},campus:"thu",replaces:["way/1070554929"],load:()=>import("./lingling-pavilion-hyg683nk.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-r5y5jepd.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-r5y5jepd.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-sq110sf7.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-kpmp61eg.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-8g4zb1sh.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-01qh8j3p.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-9pbs3n3k.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:0.36,phone:{extent:60,low:0.3}},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-1r97zkf8.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-xjtkvzhj.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-fsa654t0.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-5mqe8v23.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-5k64et90.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-a10fd40z.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-g2vfrcv6.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-0h70bewt.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-g56q4687.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-1s1xw8qf.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-e3fzphgx.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-5sysdw4e.js")}],K0=[8000,20000,40000],g5=[[453.4,134.8,7]];function Q0($){let K=d8.find((Q)=>Q.view&&(Q.replaces.includes($)||Q.place===$||Q.clip?.model===$));return K?{tilt:25,...K.view}:null}function w5($={}){let K={...j1,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new v1.Vector3(...x5($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},landmarkFade:$.fade||{value:new v1.Vector2(0,1)},flood:{value:new v1.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)},groundLevel:{value:$.ground??-1e4},planSide:{value:$.planSide??0}},Q={};if($.flat)Q.FLAT=1;if($.batch)Q.BATCH=1;if($.vine)Q.VINE=1;if($.lawn)Q.LAWN=1;if($.roofTiles)Q.ROOF_TILES=1;return new v1.ShaderMaterial({uniforms:K,vertexColors:!0,side:$.side??v1.FrontSide,defines:Q,vertexShader:`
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
      ${m2}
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
      }`})}var X0=new WeakMap;function b5($){if(X0.has($))return X0.get($);let K=$.image,Q=Math.max(8,Math.min(256,K?.width||0,K?.height||0)),H=()=>[1,1,1,1];try{let U=document.createElement("canvas");U.width=U.height=Q;let J=U.getContext("2d",{willReadFrequently:!0});J.drawImage(K,0,0,Q,Q);let I=J.getImageData(0,0,Q,Q).data,B=new Float64Array((Q+1)*(Q+1)*4);for(let N=0;N<Q;N++)for(let Y=0;Y<Q;Y++)for(let M=0;M<4;M++){let W=((N+1)*(Q+1)+Y+1)*4+M;B[W]=I[(N*Q+Y)*4+M]/255+B[W-4]+B[W-(Q+1)*4]-B[W-(Q+1)*4-4]}let D=(N,Y,M,W,G)=>{let L=(M-N)*(W-Y);for(let A=0;A<4;A++)G[A]+=B[(W*(Q+1)+M)*4+A]-B[(Y*(Q+1)+M)*4+A]-B[(W*(Q+1)+N)*4+A]+B[(Y*(Q+1)+N)*4+A];return L},V=(N,Y)=>{if(Y-N>=1)return[[0,Q]];let M=N-Math.floor(N),W=M+(Y-N),G=Math.floor(M*Q),L=Math.max(G+1,Math.ceil(W*Q));return L<=Q?[[G,L]]:[[G,Q],[0,L-Q]]};H=(N,Y,M,W)=>{let G=[0,0,0,0],L=0;if($.flipY){let A=1-W;W=1-Y,Y=A}for(let[A,k]of V(N,M))for(let[_,E]of V(Y,W))L+=D(A,_,k,E,G);return G.map((A)=>A/Math.max(1,L))}}catch{}return X0.set($,H),H}function e6($,K){let Q=[],H=[],U=[],J=[];$.updateMatrixWorld(!0);let I=new v1.Vector3;return $.traverse((B)=>{if(!B.isMesh)return;let D=B.geometry.index?B.geometry.toNonIndexed():B.geometry,V=B.material.uniforms||{},N=D.attributes.position,Y=D.attributes.color,M=D.attributes.uv,W=V.hasMap?.value>0.5?V.map.value:null,G=W?b5(W):null,L=V.tintColor?.value||{x:1,y:1,z:1},A=V.glow?.value||0,k=V.flood?.value;for(let _=0;_+2<N.count;_+=3){let E=[1,1,1,1];if(G&&M){let z=[M.getX(_),M.getX(_+1),M.getX(_+2)],P=[M.getY(_),M.getY(_+1),M.getY(_+2)];E=G(Math.min(...z),Math.min(...P),Math.max(...z)+0.0001,Math.max(...P)+0.0001)}for(let z=_;z<_+3;z++){I.fromBufferAttribute(N,z).applyMatrix4(B.matrixWorld),Q.push(I.x,I.y,I.z);let P=Y?Y.getX(z):1,j=Y?Y.getY(z):1,R=Y?Y.getZ(z):1;H.push(P*L.x*E[0],j*L.y*E[1],R*L.z*E[2]);let $1=k?.x>0?k.x*Math.exp(-Math.max(0,I.y-k.y)/k.z)*(0.3*P*L.x*E[0]+0.59*j*L.y*E[1]+0.11*R*L.z*E[2])*1.1:0;U.push(A*(1-E[3])+$1),J.push(K)}}}),{pos:Q,col:H,glow:U,slots:J}}function x5($){let K=typeof $==="string"?parseInt($.slice(1),16):$;return[(K>>16&255)/255,(K>>8&255)/255,(K&255)/255]}function $7($,K){let Q=[],H=0;for(let Y of $){let M=Y.geometry;if(M.index)M=M.toNonIndexed();if(Y.matrix)M=M.clone().applyMatrix4(Y.matrix);if(!M.attributes.normal)M.computeVertexNormals();let W=M.attributes.position.array,G=M.attributes.normal.array,L=M.attributes.uv?.array,A=W.length/3;if(Y.uv){let[k,_,E,z]=Y.uv,P=new Float32Array(A*2);for(let j=0;j<A;j++){let R=L?Math.min(1,Math.max(0,L[2*j])):0.5,$1=L?Math.min(1,Math.max(0,L[2*j+1])):0.5;P[2*j]=k+R*E,P[2*j+1]=_+(1-$1)*z}L=P}Q.push({part:Y,p:W,n:G,uv:L,count:A}),H+=A}let U=new Float32Array(H*3),J=new Float32Array(H*3),I=new Float32Array(H*3),B=new Float32Array(H*2),D=0;for(let{part:Y,p:M,n:W,uv:G,count:L}of Q){if(U.set(M,D*3),J.set(W.length===M.length?W:W.subarray(0,M.length),D*3),Y.colors)I.set(Y.colors.length>L*3?Y.colors.slice(0,L*3):Y.colors,D*3);else{let[A,k,_]=x5(Y.color??16777215);for(let E=D*3,z=(D+L)*3;E<z;E+=3)I[E]=A,I[E+1]=k,I[E+2]=_}if(G)B.set(G.length>L*2?G.subarray(0,L*2):G,D*2);D+=L}let V=new v1.BufferGeometry;V.setAttribute("position",new v1.BufferAttribute(U,3)),V.setAttribute("normal",new v1.BufferAttribute(J,3)),V.setAttribute("color",new v1.BufferAttribute(I,3)),V.setAttribute("uv",new v1.BufferAttribute(B,2)),V.computeBoundingSphere(),V.computeBoundingBox();let N=new v1.Mesh(V,K);return N.layers.enable(2),N}function J7($){let K=0;return $.traverse((Q)=>{if(Q.isMesh){let H=Q.geometry;K+=(H.index?H.index.count:H.attributes.position.count)/3}}),K}function c8($){$.traverse((K)=>{if(K.geometry)K.geometry.dispose();let Q=Array.isArray(K.material)?K.material:K.material?[K.material]:[];for(let H of Q){for(let U of Object.keys(H.uniforms||{}))if(U==="map"&&H.uniforms.map.value)H.uniforms.map.value.dispose();H.dispose()}})}function v5($,K,Q,H,U=()=>{}){let J=0,I=()=>{clearTimeout(J),J=setTimeout(U,700)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},motion(){},pick(){},top(){return null},dispose(){}};let B=new v1.Group;B.name="landmarks",$.add(B);let D=new v1.Frustum,V=new v1.Matrix4,N=[];for(let X of d8){if(!X.load)continue;let C=K.find((p)=>p.campus===X.campus);if(!C)continue;let g=X.replaces.map((p)=>C.models.find((t)=>t.id===p)).filter(Boolean);if(X.replaces.length&&!g.length)continue;let s=X.clip&&C.models.find((p)=>p.id===X.clip.model);if(X.clip&&!s)continue;if(s&&!g.length)g.push(s);let K1=new v1.Box3;if(g.length&&!X.at)for(let p of g)K1.expandByPoint(new v1.Vector3(...p.bounds.slice(0,3))),K1.expandByPoint(new v1.Vector3(...p.bounds.slice(3)));else{let[p,t]=X.at,J1=Q(p,t),U1=X.radius;K1.set(new v1.Vector3(p-U1,J1-1,t-U1),new v1.Vector3(p+U1,J1+U1*1.5,t+U1))}let n=g[0],v=n?{origin:n.origin,bounds:n.bounds,ground:n.bounds[1],center:{x:(n.bounds[0]+n.bounds[3])/2,z:(n.bounds[2]+n.bounds[5])/2},size:{x:n.bounds[3]-n.bounds[0],y:n.bounds[4]-n.bounds[1],z:n.bounds[5]-n.bounds[2]}}:{origin:[X.at[0],Q(...X.at),X.at[1]],bounds:K1.min.toArray().concat(K1.max.toArray()),ground:Q(...X.at),center:{x:X.at[0],z:X.at[1]},size:{x:X.radius*2,y:X.radius*1.5,z:X.radius*2}};N.push({spec:X,region:C,anchor:v,box:K1,size:K1.getSize(new v1.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:N.length,baked:null})}let Y=Math.max(1,N.length),M=new Uint8Array(Y).fill(255),W=new v1.DataTexture(M,Y,1,v1.RedFormat,v1.UnsignedByteType);W.needsUpdate=!0;let G=w5({batch:!0,flat:!0,side:v1.DoubleSide,snow:0.8,wet:0.4,hidden:W,hiddenCount:Y}),L=new Map,A=!1;function k(X,C){return _(X,C?1:0)}function _(X,C){let g=Math.round(C*255);if(M[X.slot]===g)return!1;return M[X.slot]=g,W.needsUpdate=!0,!0}function E(){for(let X of N)if(X.target==="far"&&X.shown!=="far"&&X.shown!==null&&R(X))a(X,"far")}let z=260,P=new Set,j=0,R=(X)=>{let C=L.get(X.spec.campus);return Boolean(X.baked&&C?.mesh&&!C.dirty&&C.mesh.parent)};function $1(X){let C=P.delete(X);X.fade=null;for(let[g,s]of X.built){let K1=g===X.shown,n=s.userData.fade?.value;if(s.visible!==K1||n&&(n.x!==0||n.y!==1))C=!0;s.visible=K1,n?.set(0,1)}return k(X,X.shown!=="far")||C}function r(X){j=0;for(let C of P){let g=C.fade,s=Math.min(1,(X-g.start)/z);if(s>=1){$1(C);continue}let K1=g.to==="far"?1-s:s;for(let[n,v]of C.built){let p=n===g.to?!0:n===g.from?!1:null;if(v.visible=p!==null,p!==null)v.userData.fade?.value.set(...p===(g.to!=="far")?[0,K1]:[K1,1])}if(g.to==="far"||g.from==="far")_(C,K1);else k(C,!0)}if(H(),P.size)j=requestAnimationFrame(r)}function a(X,C){let g=X.fade?X.fade.to:X.shown,s=X.fade?$1(X):!1,K1=C==="far"?R(X):X.built.has(C),n=g!==null&&(g==="far"?R(X):X.built.has(g));if(C==="far"&&!K1&&n){if(s)H();return}if(X.shown=C,g===C||!K1||!n){if($1(X)||s)H();return}if(X.fade={from:g,to:C,start:performance.now()},P.add(X),!j)j=requestAnimationFrame(r)}function o(){A=!1;for(let[X,C]of L){if(!C.dirty)continue;C.dirty=!1;let g=N.filter((E1)=>E1.spec.campus===X&&E1.baked),s=g.reduce((E1,b1)=>E1+b1.baked.slots.length,0),K1=new Float32Array(s*3),n=new Float32Array(s*3),v=new Float32Array(s),p=new Float32Array(s),t=0;for(let E1 of g)K1.set(E1.baked.pos,t*3),n.set(E1.baked.col,t*3),v.set(E1.baked.glow,t),p.set(E1.baked.slots,t),t+=E1.baked.slots.length;let J1=new v1.BufferGeometry;J1.setAttribute("position",new v1.BufferAttribute(K1,3)),J1.setAttribute("color",new v1.BufferAttribute(n,3)),J1.setAttribute("glowAmount",new v1.BufferAttribute(v,1)),J1.setAttribute("slot",new v1.BufferAttribute(p,1)),J1.setAttribute("normal",new v1.BufferAttribute(new Float32Array(s*3),3)),J1.setAttribute("uv",new v1.BufferAttribute(new Float32Array(s*2),2));let U1=new v1.Box3;for(let E1 of g)U1.union(E1.baked.box);if(J1.boundingBox=U1,J1.boundingSphere=U1.isEmpty()?new v1.Sphere:U1.getBoundingSphere(new v1.Sphere),C.mesh)C.mesh.geometry.dispose(),C.mesh.geometry=J1;else{C.mesh=new v1.Mesh(J1,G),C.mesh.renderOrder=V8,C.mesh.layers.enable(2),C.mesh.userData.batch=X,C.mesh.frustumCulled=!0;let E1=C.mesh;O8(E1,()=>{B.add(E1),E(),I(),H()})}}E(),I(),H()}function u(X,C){X.baked=e6(C,X.slot),X.baked.box=S5(X.baked.pos),X.baked.textureSize=P2().textureSize,c8(C);let g=L.get(X.spec.campus)||{mesh:null,dirty:!1};if(L.set(X.spec.campus,g),g.dirty=!0,!A)A=!0,setTimeout(o,120)}function c(X,C,g=!1){let K1=P2().textureSize,n=[];return n.fade={value:new v1.Vector2(0,1)},{THREE:v1,detail:C,budget:K0[C],anchor:X.anchor,ground:Q,textureSize:K1,paints:n,material:(v)=>w5({fade:n.fade,ground:X.anchor.ground,planSide:Math.min(X.anchor.size.x,X.anchor.size.z),...X.spec.floodlit?{flood:{strength:X.spec.floodlit,base:X.anchor.ground,reach:X.spec.floodReach}}:{},...v}),merge:$7,dispose:c8,canvas(v,p,t){let J1=Math.min(1,K1/Math.max(v,p)),U1=document.createElement("canvas");U1.width=Math.max(1,Math.round(v*J1)),U1.height=Math.max(1,Math.round(p*J1));let E1=U1.getContext("2d",g?{willReadFrequently:!0}:void 0);E1.scale(J1,J1);for(let q of[t].flat())n.push({c:E1,draw:q,args:[v,p]});let b1=new v1.CanvasTexture(U1);return n.textures=[...n.textures||[],b1],b1.flipY=!1,b1.anisotropy=4,b1.wrapS=b1.wrapT=v1.RepeatWrapping,b1}}}let x=null;function T(X,C,g=!1){let s=g?"far":C,K1=P2().textureSize,n=X.prebuilt.get(s);if(n){if(X.prebuilt.delete(s),n.textureSize===K1)return n.object;c8(n.object)}if(x)return null;try{let v=c(X,C,g),p=X.module.build(v);p.userData.fade=v.paints.fade;let t=J7(p);if(t>K0[C])console.warn("Landmark",X.spec.id,"detail",C,"uses",t,"triangles (budget",K0[C]+")");let J1=[...v.paints];if(g)for(let U1 of v.paints.textures||[])J1.push(()=>b5(U1));if(!J1.length)return p;return x={entry:X,key:s,object:p,steps:J1,textures:v.paints.textures||[],textureSize:K1,bake:g},null}catch(v){return console.error("Landmark",X.spec.id,v),X.failed=Date.now()+60000,null}}function X1(){let X=x,C=performance.now(),g=C+8;try{do{if(X.ops){if(X.at=k5(X.ops.c,X.ops.list,X.at,g),X.at<X.ops.list.length)break;X.ops=null;continue}if(performance.now()>C+3)break;let s=X.steps.shift();if(typeof s==="function"){s();continue}let K1=z5(s.c,s.draw,s.args);if(K1)X.ops={c:s.c,list:K1},X.at=0;else s.draw(s.c,...s.args)}while((X.steps.length||X.ops)&&performance.now()<g)}catch(s){return console.error("Landmark",X.entry.spec.id,s),X.entry.failed=Date.now()+60000,x=null,c8(X.object),!0}if(X.steps.length||X.ops)return!1;for(let s of X.textures)s.needsUpdate=!0;return x=null,X.entry.prebuilt.set(X.key,{object:X.object,textureSize:X.textureSize}),!0}let i=(X,C,g)=>{let s=P2().textureSize;if(g)return X.baked?.textureSize===s;return(X.pending.get(C)||X.built.get(C))?.userData.textureSize===s};function Q1(X,C,g){let s=g?"far":C;if(X.target=s,X.shown===s&&i(X,C,g))return;if(g){if(!i(X,0,!0)){let K1=T(X,0,!0);if(!K1)return;u(X,K1)}a(X,"far")}else if(!i(X,C,!1)){let K1=P2().textureSize,n=T(X,C);if(!n)return;if(n.userData.textureSize=K1,n.name=X.spec.id,n.traverse((v)=>{if(v.isMesh){if(!v.userData.noShadow)v.layers.enable(2);if(v.userData.landmark=X,!v.material.transparent)v.renderOrder=V8}}),X.pending.set(C,n),O8(n,()=>{if(X.pending.get(C)!==n){c8(n);return}X.pending.delete(C);let v=X.built.get(C);if(v){if(X.fade)$1(X);B.remove(v),c8(v)}if(X.built.set(C,n),n.visible=!1,B.add(n),X.target===C){if(v&&X.shown===C)X.shown=null;a(X,C),D1(X)}I(),H()}),X.shown===null&&!X.baked)return;if(X.shown===null)a(X,"far")}else a(X,C);D1(X)}function D1(X){if(X.hidden||X.shown===null)return;X.hidden=!0;for(let C of X.spec.replaces)X.region.architecture.replace(C,!0);if(X.spec.clip){let C=X.anchor.ground;X.clipBoxes??=X.spec.clip.boxes.map(([g,s,K1,n,v,p])=>[g,s+C,K1,n,v+C,p]),X.region.architecture.clip(X.spec.clip.model,X.clipBoxes,!0)}I()}let G1=new Map,M1=0,O1=!1,z1=globalThis.requestIdleCallback?(X)=>requestIdleCallback(X,{timeout:250}):(X)=>setTimeout(X,30);function _1(){if(M1=0,x){if(X1()){if(W1)S(...W1)}if(x||G1.size)M1=z1(_1);return}let X=null;for(let[C,g]of G1)if(!X||g.priority>X[1].priority)X=[C,g];if(!X)return;if(O1&&!X[0].prebuilt.has(X[1].far?"far":X[1].detail)&&!i(X[0],X[1].detail,X[1].far)){M1=setTimeout(_1,200);return}if(G1.delete(X[0]),Q1(X[0],X[1].detail,X[1].far),G1.size||x)M1=z1(_1)}function a1(X,C,g,s){if(i(X,C,g)){G1.delete(X),Q1(X,C,g);return}if(G1.set(X,{detail:C,far:g,priority:s}),!M1)M1=z1(_1)}function s1(X){if(X.shown===null)return;X.target=null;let C=P.delete(X);X.fade=null;for(let g of X.built.values())C||=g.visible,g.visible=!1,g.userData.fade?.value.set(0,1);if(X.baked)C=k(X,!1)||C;if(X.shown=null,C)H()}let W1=null;function S(X,C,g){W1=[X,C,g],V.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),D.setFromProjectionMatrix(V);let s=P2();for(let K1 of N){if(!D.intersectsBox(K1.box)){G1.delete(K1),s1(K1);continue}let n=K1.size*C.clientHeight/g,v=K1.target??K1.shown,p=v!==null&&v!=="far",t=n<=(p?110:140),J1=Math.min(s.landmarkDetail,n>(v===2?440:520)?2:n>(p?110:140)?1:0);if(K1.module){a1(K1,J1,t,n);continue}if(K1.loading||Date.now()<K1.failed)continue;K1.loading=!0,K1.spec.load().then((U1)=>{if(K1.module=U1.default,K1.loading=!1,W1)S(...W1)}).catch((U1)=>{K1.loading=!1,K1.failed=Date.now()+30000,console.warn("Landmark module",K1.spec.id,U1)})}}d2(()=>{let X=P2();for(let C of N){for(let[g,s]of C.built)if(g>X.landmarkDetail){if(B.remove(s),c8(s),C.built.delete(g),C.shown===g)C.shown=null}for(let g of C.pending.keys())if(g>X.landmarkDetail)C.pending.delete(g)}if(W1)S(...W1)});let w=new WeakMap;return{update:S,motion(X){O1=X},state(){let X=W1;if(!X)return[];return N.filter((C)=>D.intersectsBox(C.box)).map((C)=>({id:C.spec.id,shown:C.shown,pixels:Math.round(C.size*X[1].clientHeight/X[2]),queued:G1.has(C),built:[...C.built.keys()],painting:x?.entry===C}))},top(X){let C=N.find((s)=>s.spec.place===X||s.spec.replaces.includes(X)||s.spec.clip?.model===X),g=C&&[...C.built.values()].find((s)=>s.visible);if(!g)return null;if(!w.has(g))w.set(g,new v1.Box3().setFromObject(g).max.y);return w.get(g)},pick(X){let C=X.intersectObjects(B.children.filter((g)=>g.visible),!0);for(let g of C){let s=g.object.userData.landmark;if(g.object.userData.batch){if(s=N[g.object.geometry.attributes.slot.getX(g.face.a)],!s||M[s.slot])continue}if(!s)continue;let K1=s.spec.place||s.spec.replaces[0]||s.spec.clip?.model;if(K1)return{id:K1,distance:g.distance}}},group:B}}var Y0=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],K3=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],f5=800,y5=globalThis.requestIdleCallback?($)=>requestIdleCallback($,{timeout:200}):($)=>setTimeout($,16),S8={...j1,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1}},u5=`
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
}`,h5=`
${m2}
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
}`;async function Z7($){let K=await T2("art/3d/"+$,{read:"blob"});return new Response(K.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function K7($,K,Q){let H=K.templates[Q],J=H.vertexCount,I=H.vertexOffset*16,B=new DataView($),D=new Float32Array(J*3),V=new Int8Array(J*3),N=new Uint16Array(J*2),Y=new Uint8Array(J),M=new Uint8Array(J),W=new Uint8Array(J);for(let L=0;L<J;L++){let A=I+L*16;for(let k=0;k<3;k++)D[3*L+k]=B.getInt16(A+2*k,!0)/64,V[3*L+k]=B.getInt8(A+6+k);Y[L]=B.getUint8(A+9),N[2*L]=B.getUint16(A+10,!0),N[2*L+1]=B.getUint16(A+12,!0),M[L]=B.getUint8(A+14),W[L]=B.getUint8(A+15)}let G=new m1.BufferGeometry;return G.setAttribute("position",new m1.BufferAttribute(D,3)),G.setAttribute("normal",new m1.BufferAttribute(V,3,!0)),G.setAttribute("uv",new m1.BufferAttribute(N,2,!0)),G.setAttribute("kind",new m1.BufferAttribute(Y,1)),G.setAttribute("drop",new m1.BufferAttribute(M,1)),G.setAttribute("ao",new m1.BufferAttribute(W,1)),G.setIndex(new m1.BufferAttribute(new Uint16Array($,K.vertexBytes+H.indexOffset*2,H.indexCount),1)),G}function X7($){let K=$.attributes.kind.array,Q=$.attributes.position.array,H=$.index.array,U=[],J=[];for(let W=0;W<K.length;W++)if(K[W]===2)J.push(W);for(let W=0;W<H.length;W+=3)if(K[H[W]]===4)U.push(H[W],H[W+1],H[W+2]);if(J.length<8)return null;let I=0,B=0,D=J[0],V=J[0];for(let W of J){if(I+=Q[W*3],B+=Q[W*3+2],Q[W*3+1]>Q[D*3+1])D=W;if(Q[W*3+1]<Q[V*3+1])V=W}I/=J.length,B/=J.length;let N=[,,,,,,].fill(-1),Y=[,,,,,,].fill(-1);for(let W of J){if(W===D||W===V)continue;let G=Q[W*3]-I,L=Q[W*3+2]-B,A=G*G+L*L,k=Math.floor((Math.atan2(L,G)/Math.PI+1)*3)%6;if(A>Y[k])Y[k]=A,N[k]=W}let M=N.filter((W)=>W>=0);if(M.length<3)return null;for(let W=0;W<M.length;W++){let G=M[W],L=M[(W+1)%M.length];U.push(D,G,L,V,L,G)}return U}function Q7($,K,Q){let J=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],I=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],B=[150,170,230,230,170,150],D=[0.5,0.75,0.5,0.6666666666666666],V=[],N=[],Y=[],M=[],W=[],G=[],L=[],A=[];for(let E of $){let z=0,P=Math.abs(Math.sin(E[0][0]*12.9898+E[0][1]*78.233)*43758.5453)%1;for(let j=0;j<E.length;j++){let[R,$1]=E[j],[r,a]=E[Math.max(0,j-1)],[o,u]=E[Math.min(E.length-1,j+1)],c=o-r,x=u-a,T=Math.hypot(c,x)||1;if(c/=T,x/=T,j)z+=Math.hypot(R-r,$1-a);let X1=x,i=-c,Q1=K(R,$1),D1=D[0]+(D[1]-D[0])*Math.abs(z/4%2-1),G1=V.length/3;if(J.forEach(([M1,O1],z1)=>{V.push(R+X1*M1,Q1+O1,$1+i*M1),N.push(Math.round(X1*I[z1][0]*127),Math.round(I[z1][1]*127),Math.round(i*I[z1][0]*127)),Y.push(Math.round(D1*65535),Math.round((D[2]+(D[3]-D[2])*z1/5)*65535)),M.push(2),W.push(0),G.push(B[z1]),L.push(6,P,1)}),j)for(let M1=0;M1<5;M1++){let O1=G1-6+M1,z1=G1+M1;A.push(O1,z1,O1+1,O1+1,z1,z1+1)}}}let k=new m1.BufferGeometry;k.setAttribute("position",new m1.BufferAttribute(new Float32Array(V),3)),k.setAttribute("normal",new m1.BufferAttribute(new Int8Array(N),3,!0)),k.setAttribute("uv",new m1.BufferAttribute(new Uint16Array(Y),2,!0)),k.setAttribute("kind",new m1.BufferAttribute(new Uint8Array(M),1)),k.setAttribute("drop",new m1.BufferAttribute(new Uint8Array(W),1)),k.setAttribute("ao",new m1.BufferAttribute(new Uint8Array(G),1)),k.setAttribute("treeInfo",new m1.BufferAttribute(new Float32Array(L),3)),k.setIndex(new m1.BufferAttribute(new Uint32Array(A),1)),k.computeBoundingSphere();let _=new m1.Mesh(k,Q);return _.renderOrder=V8,_.layers.enable(3),_}function B0($,K,Q,H,U,J,I=new Set,B=[]){let D=new m1.Group;$.add(D);let V=new Set(j5.map(([W1,S])=>W1+","+S)),N=(W1)=>g5.some(([S,w,X])=>(W1[1]-S)**2+(W1[2]-w)**2<X*X),Y=[],M=[];K.forEach((W1,S)=>{if(!V.has(W1[1]+","+W1[2])&&!N(W1)&&!I.has(W1))Y.push(W1),M.push(Number(U[S])||0)});let W=new Uint8Array(Y.length),G=new Uint8Array(Y.length),L=new m1.ShaderMaterial({uniforms:S8,vertexShader:u5,fragmentShader:h5,side:m1.DoubleSide,defines:{INSTANCED:1}}),A=new m1.ShaderMaterial({uniforms:S8,vertexShader:u5,fragmentShader:h5,side:m1.DoubleSide}),k=new m1.Object3D,_=new Map,E=new Map,z=!1,P,j=K3[P2().treeDetail]||K3[2],R=[],$1=!1,r=null,a=0,o=null,u=!1,c=()=>!P2().treeDetail;S8.treeClumps.value=c()?0:1;let x=new Set,T=0,X1=(W1)=>Math.abs(Math.round(W1[1]*7+W1[2]*13))%2,i=(W1)=>Math.abs(Math.sin(W1[1]*12.9898+W1[2]*78.233)*43758.5453)%1,Q1=(W1)=>{let[,S,w,X]=W1;return k.position.set(S,H(S,w),w),k.rotation.set(0,Math.abs(S*19+w*37)%6.28,0),k.scale.setScalar(X),k.updateMatrix(),k.matrix};function D1(W1){let S=M[W1];return S===1?5:S===2?7:S===3?4:S===4?2:S===5?9:0}let G1=E8.then(()=>Promise.all([Z7("trees-species.bin.gz"),T2("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((W1)=>W1.ok?W1.json():null).catch(()=>null),B8(()=>c2("art/3d/tree-atlas.webp")),b8()])).then(([W1,S,w,X])=>{X.flipY=!1,X.anisotropy=4,X.generateMipmaps=!0,X.minFilter=m1.LinearMipmapLinearFilter,S8.treeAtlas.value=X,S8.treeBark.value=S.barkCells.map((p)=>new m1.Vector4(...p));let C=new Map;K.forEach((p,t)=>C.set(p,t)),Y.forEach((p,t)=>{let J1=w?.species?.[C.get(p)];W[t]=J1===void 0?D1(t):parseInt(J1,36),G[t]=w?.paint?.[C.get(p)]==="1"?16:0;let U1=w?.scale?.[C.get(p)];if(U1)Y[t]=[p[0],p[1],p[2],U1]});let g=new Map,s=(p)=>{if(!g.has(p))g.set(p,K7(W1,S,p));return g.get(p)},K1=(p,t)=>{let J1=0,U1=0,E1=0,b1=p.map((i1)=>{let o1=s(Y0[W[i1]]+(t?"-farlow-":"-far-")+X1(Y[i1]));return J1+=o1.attributes.position.count,U1+=o1.index.count,o1.userData.coarse??=X7(o1)||Array.from(o1.index.array),E1+=o1.userData.coarse.length,o1}),q=new Float32Array(J1*3),f=new Int8Array(J1*3),m=new Uint16Array(J1*2),l=new Uint8Array(J1),e=new Uint8Array(J1),I1=new Uint8Array(J1),A1=new Float32Array(J1*3),C1=new Uint32Array(U1),k1=new Uint32Array(E1),R1=new Map,N1=0,L1=0,f1=0;p.forEach((i1,o1)=>{let P1=b1[o1],U2=P1.attributes.position.count,p1=Q1(Y[i1]).elements,Z1=P1.attributes.position.array,S1=P1.attributes.normal.array,r1=W[i1],B2=i(Y[i1]);for(let e1=0,Q2=3*N1;e1<U2;e1++,Q2+=3){let $2=Z1[3*e1],F2=Z1[3*e1+1],n1=Z1[3*e1+2];q[Q2]=p1[0]*$2+p1[4]*F2+p1[8]*n1+p1[12],q[Q2+1]=p1[1]*$2+p1[5]*F2+p1[9]*n1+p1[13],q[Q2+2]=p1[2]*$2+p1[6]*F2+p1[10]*n1+p1[14];let l2=S1[3*e1],I2=S1[3*e1+1],i2=S1[3*e1+2],v2=p1[0]*l2+p1[4]*I2+p1[8]*i2,w2=p1[1]*l2+p1[5]*I2+p1[9]*i2,W2=p1[2]*l2+p1[6]*I2+p1[10]*i2,R2=127/(Math.hypot(v2,w2,W2)||1);f[Q2]=Math.round(v2*R2),f[Q2+1]=Math.round(w2*R2),f[Q2+2]=Math.round(W2*R2),A1[Q2]=r1,A1[Q2+1]=B2,A1[Q2+2]=1}m.set(P1.attributes.uv.array,N1*2),l.set(P1.attributes.kind.array,N1),e.set(P1.attributes.drop.array,N1),I1.set(P1.attributes.ao.array,N1);for(let e1=0;e1<P1.index.count;e1++)C1[L1+e1]=P1.index.array[e1]+N1;for(let e1 of P1.userData.coarse)k1[f1++]=e1+N1;R1.set(i1,{start:N1,count:U2,template:P1}),N1+=U2,L1+=P1.index.count});let w1=new m1.BufferGeometry;w1.setAttribute("position",new m1.BufferAttribute(q,3)),w1.setAttribute("normal",new m1.BufferAttribute(f,3,!0)),w1.setAttribute("uv",new m1.BufferAttribute(m,2,!0)),w1.setAttribute("kind",new m1.BufferAttribute(l,1)),w1.setAttribute("drop",new m1.BufferAttribute(e,1)),w1.setAttribute("ao",new m1.BufferAttribute(I1,1)),w1.setAttribute("treeInfo",new m1.BufferAttribute(A1,3)),w1.setIndex(new m1.BufferAttribute(C1,1));let u1=new m1.Mesh(w1,A);u1.renderOrder=V8,u1.layers.enable(3),u1.userData.full=w1.index,u1.userData.coarse=new m1.BufferAttribute(k1,1),w1.computeBoundingSphere();for(let i1 of R1.values())i1.mesh=u1;return{mesh:u1,refs:R1}},n=()=>{let p=new Map;return Y.forEach((t,J1)=>{let U1=[Math.floor(t[1]/f5),Math.floor(t[2]/f5)].join("/");if(!p.has(U1))p.set(U1,[]);p.get(U1).push(J1)}),[...p.values()]},v=(p,t)=>{for(let J1 of R)D.remove(J1),J1.geometry.dispose();R=[],_.clear(),$1=t,r=null;for(let{mesh:J1,refs:U1}of p){if(u)J1.geometry.setIndex(J1.userData.coarse);D.add(J1),R.push(J1);for(let[E1,b1]of U1)_.set(E1,b1)}for(let J1 of new Set([...x,...z1]))M1(J1,!1)};if(o=(p,t=!1)=>{let J1=++a,U1=n();if(!t){v(U1.map((q)=>K1(q,p)),p);return}let E1=[];r=p;let b1=()=>{if(J1!==a){for(let q of E1)q.mesh.geometry.dispose();return}if(E1.push(K1(U1[E1.length],p)),E1.length<U1.length){y5(b1);return}v(E1,p),Q()};y5(b1)},o(c()),B.length)D.add(Q7(B,H,A));for(let p of Y0)for(let t of[0,1]){let J1=p+"-near-"+t,U1=s(J1).clone();U1.setAttribute("treeInfo",new m1.InstancedBufferAttribute(new Float32Array(Math.max(K3[2].count,j.count)*3),3));let E1=new m1.InstancedMesh(U1,L,Math.max(K3[2].count,j.count));E1.renderOrder=V8,E1.layers.enable(3),E1.count=0,E1.frustumCulled=!1,D.add(E1),E.set(J1,E1)}if(z=!0,Q(),J?.(),O1)a1(O1);if(P)s1(...P)}).catch((W1)=>console.warn("Trees",W1));function M1(W1,S){let{mesh:w,start:X,count:C}=_.get(W1),g=w.geometry.attributes.kind,s=_.get(W1).kinds??=g.array.slice(X,X+C);if(S)g.array.set(s,X);else g.array.fill(9,X,X+C);g.addUpdateRange(X,C),g.needsUpdate=!0}let O1=null,z1=new Set,_1=(W1)=>{let S=W1[1]-O1.x,w=W1[2]-O1.z,X=S*O1.dx+w*O1.dz;return X>-(O1.back??O1.r)&&X<O1.length&&Math.abs(S*O1.dz-w*O1.dx)<O1.r+3.4*W1[3]};function a1(W1){if(O1=W1,!z)return;for(let S of z1)if(!x.has(S))M1(S,!0);if(z1=new Set,O1)Y.forEach((S,w)=>{if(_1(S)){if(z1.add(w),!x.has(w))M1(w,!1)}});if(T=0,P)s1(...P);Q()}function s1(W1,S,w=P?.[2]){if(P=[W1.clone(),S,w],!z)return;let X=j.flat?j.radius:Math.min(j.radius,S*1.1+26),C=w?Math.sin(w.azimuth):0,g=w?Math.cos(w.azimuth):0,s=w?Math.sin(w.pitch):1,K1=w?Math.cos(w.pitch):0,n=w&&!j.flat?(t)=>{let J1=t[1]-W1.x,U1=t[2]-W1.z;return Math.hypot(J1*g-U1*C,(J1*C+U1*g)*s-5.5*t[3]*K1)}:(t)=>Math.hypot(t[1]-W1.x,t[2]-W1.z),v=S<=j.span*(x.size?1.15:1)?Y.map((t,J1)=>[n(t),J1]).filter(([t,J1])=>t<X&&!z1.has(J1)).sort((t,J1)=>t[0]-J1[0]).slice(0,j.count):[],p=new Set(v.map(([,t])=>t));if(Math.abs(S-T)<T*0.12&&p.size===x.size&&[...p].every((t)=>x.has(t)))return;for(let t of x)if(!p.has(t))M1(t,!z1.has(t));for(let t of E.values())t.count=0,t.visible=!1;for(let[t,J1]of v){let U1=Y[J1],E1=E.get(Y0[W[J1]]+"-near-"+X1(U1)),b1=E1.geometry.attributes.treeInfo;if(E1.count>=E1.instanceMatrix.count)continue;if(!x.has(J1))M1(J1,!1);E1.visible=!0;let q=j.flat?0:m1.MathUtils.smoothstep(t,X*0.35,X);b1.setXYZ(E1.count,W[J1]+G[J1],i(U1),j.detail*(1-0.7*q)),b1.needsUpdate=!0,E1.setMatrixAt(E1.count++,Q1(U1)),E1.instanceMatrix.needsUpdate=!0}x=p,T=S,Q()}return d2((W1,S)=>{j=K3[S.treeDetail]||K3[2],T=0,S8.treeClumps.value=S.treeDetail>0?1:0;let w=!S.treeDetail;if(o){if(w===$1)a++,r=null;else if(w!==r)o(w,!0)}if(P)s1(...P)}),{group:D,update:s1,loaded:G1.then(()=>{},()=>{}),coarse(W1){if(W1===u)return;u=W1;for(let S of R)S.geometry.setIndex(W1?S.userData.coarse:S.userData.full)},cut(W1){if(W1!==O1&&(W1||O1))a1(W1)},season(W1,S){if(S!==void 0)S8.treeDay.value=S},renderShadow(W1,S,w){if(!z)return;let X=w.layers.mask,C=S.background,g=W1.autoClear;S8.treeDepth.value=1,w.layers.set(3),S.background=null,W1.autoClear=!1,W1.render(S,w),S8.treeDepth.value=0,w.layers.mask=X,S.background=C,W1.autoClear=g}}}var p5=()=>x2.tier!=="low",Y7="2",z3=new Map;function B7($,K){if(!z3.has($))z3.set($,T2($+"facade-layout.json"+m5(K),{tries:3}).catch((Q)=>{throw z3.delete($),Q}));return z3.get($)}var m5=($)=>($?$+"&":"?")+"atlas="+Y7;async function M0($,K,Q,H){let[U,...J]=await Promise.all([B7($,K),...["colour","mask"].map((I)=>B8(()=>c2($+"facade-"+I+Q+".webp"+m5(K),{priority:H}),{tries:3}))]);for(let I of J)I.anisotropy=4;return{textures:J,layout:U}}var c5="orbit-worker.js?v=overview10";async function H0($,K){let Q=globalThis.campusWorkers?.pop()||null;if(!Q&&typeof Worker==="function")Q=new Worker(c5),Q.onerror=(Y)=>{Y.preventDefault?.(),Q.failed=!0};let H=await K,U=H.geometryRevision?"?v="+encodeURIComponent(H.geometryRevision):"",J=$+"campus.bin.gz"+U,I=()=>T2(J,{read:"blob",options:{cache:"reload"},tries:3}),B=r8($+"campus-first.bin.gz"),D=T2(B||J,{read:"blob",fetcher:s2}).then((Y)=>({blob:Y}),(Y)=>({error:Y}));return{catalog:H,geometry:D,appearance:()=>M0($,U,"-preview").then((Y)=>({atlas:Y,full:!1}),()=>M0($,U,"").then((Y)=>({atlas:Y,full:!0}))).catch((Y)=>{return console.warn("Building appearance",$,Y),null}),revision:U,reload:I,full:B?()=>T2(J,{read:"blob",tries:3}):null,worker:Q}}function M7($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function V0($,K,Q,H,U,J,I,B,D=()=>""){let{catalog:V,revision:N}=K,Y=V.models,M=_5($,V,I,J,Q),W=new Uint8Array(Y.length),G=new V1.DataTexture(W,Y.length,1,V1.RedFormat,V1.UnsignedByteType);G.needsUpdate=!0;let L=new V1.TextureLoader,A=()=>x2.tier==="low"?1:4,k=L.load("art/3d/materials-preview.webp",Q);k.anisotropy=A();let _=new V1.DataTexture(Uint8Array.from(Y.flatMap((F)=>[o3[F.id]||0,Math.round(255*M7(D(F.id)))])),Y.length,1,V1.RGFormat);_.needsUpdate=!0;let E=new V1.DataTexture(Uint8Array.from(Y.flatMap((F)=>F.tone?[...F.tone.map((b)=>Math.min(255,Math.round(b*128))),255]:[0,0,0,0])),Y.length,1,V1.RGBAFormat);E.needsUpdate=!0;let z=!1,P=!1,j=Y.some((F)=>o3[F.id]),R={...J,...Q5,...O5(Y,I),finishes:{value:_},tones:{value:E},masonry:{value:k},masonryReady:{value:0},palette:{value:k},paletteNormal:{value:k},paletteDetail:{value:0},visibility:{value:G},count:{value:Y.length},clipLo:{value:Array.from({length:8},()=>new V1.Vector3)},clipHi:{value:Array.from({length:8},()=>new V1.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},$1=new Float32Array(Y.length*8);for(let[F,b]of Y.entries())$1.set(b.bounds.slice(0,3),F*8),$1.set(b.bounds.slice(3).map((h,B1)=>Math.max(0.01,h-b.bounds[B1])),F*8+4);let r=new V1.DataTexture($1,2,Y.length,V1.RGBAFormat,V1.FloatType);r.needsUpdate=!0,Object.assign(R,{boxTexture:{value:r},facadeCrisp:{value:p5()},faceColour:{value:k},faceMask:{value:k},faceReady:{value:0},faceRects:{value:k},faceGutter:{value:2},faceAtlas:{value:new V1.Vector2(1,1)}});let a=new Map;d2(()=>{R.facadeCrisp.value=p5(),a.clear(),k.anisotropy=A(),k.needsUpdate=!0,Q()});function o(F,b,h){if(Date.now()<(a.get(F)||0))return;a.set(F,1/0),c2(b,{priority:"low",flipY:!0}).then((B1)=>{if(L1){B1.dispose();return}B1.anisotropy=A(),h(B1),Q()},()=>a.set(F,Date.now()+30000))}let u=!1,c=0;function x(F){if(F.value>0)return;let b=performance.now();F.value=0.001;let h=(B1)=>{if(L1)return;let q1=Math.min(1,(B1-b)/450);if(F.value=Math.max(0.001,1-(1-q1)*(1-q1)*(1-q1)),Q(),q1<1)requestAnimationFrame(h)};requestAnimationFrame(h)}function T({textures:[F,b],layout:h}){if(R.faceReady.value)R.faceColour.value.dispose(),R.faceMask.value.dispose();if(R.faceRects.value===k){let B1=new Map(h.ids.map((x1,M2)=>[x1,M2])),q1=new Float32Array(Y.length*20);for(let[x1,M2]of Y.entries()){let d1=B1.get(M2.id);if(d1!==void 0)q1.set(h.rects.slice(d1*20,d1*20+20),x1*20)}let y1=new V1.DataTexture(q1,5,Y.length,V1.RGBAFormat,V1.FloatType);y1.needsUpdate=!0,R.faceRects.value=y1,R.faceAtlas.value.set(...h.size),R.faceGutter.value=h.gutter}R.faceColour.value=F,R.faceMask.value=b,x(R.faceReady)}function X1(F,b=!1){let h=F?I.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(b)h.SOLID=1;return new V1.ShaderMaterial({side:V1.DoubleSide,uniforms:R,defines:h,vertexShader:`
        attribute vec4 tint; attribute float owner;
        uniform sampler2D visibility,finishes,boxTexture,tones; varying float nearWeight; uniform float count; varying float finish,aboveBase,occupancy;
        varying vec4 wallTone;
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;
        #else
        attribute vec4 roofNormal;varying vec4 vRoof;
        #endif
        varying vec3 world; varying vec4 paint; varying float vOwner;
        #ifdef FACADES
        ${C5}
        #endif
        void main(){
          world=position; paint=tint; vOwner=owner;
          #ifdef FACADES
          facadeFetch(owner,count);
          #endif
          nearWeight=texture2D(visibility,vec2((owner+.5)/count,.5)).r;
          vec2 finishRow=texture2D(finishes,vec2((owner+.5)/count,.5)).rg;
          finish=finishRow.r*255.;occupancy=finishRow.g;
          wallTone=texture2D(tones,vec2((owner+.5)/count,.5))*vec4(vec3(255./128.),1.);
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
        }`,fragmentShader:`
        ${m2}
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;
        uniform float facadeCrisp;
        #else
        varying vec4 vRoof;
        #endif
        ${Y5}
        #ifdef FACADES
        ${R5}
        #endif
        varying vec3 world; varying vec4 paint;varying float finish,aboveBase,occupancy; uniform sampler2D districtTex,masonry;uniform float masonryReady;
        varying float nearWeight,vOwner;varying vec4 wallTone;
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
            if(facadeCrisp>.5 && envSpan<260.){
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
          bool plain=sw==11.||sw==7.||sw==2.||sw==13.||sw==15. && paintChroma<.13||(sw==3.||sw==12.) && roofChroma<.2 && paintChroma<.22;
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
        }`})}let i=X1(!0),Q1=X1(!1),D1=X1(!0,!0),G1=X1(!1,!0);J0(Q1),J0(G1);let M1=!1,O1=!1,z1=null;function _1(){if(O1||L1)return;O1=!0;let F=new V1.BufferGeometry;F.setAttribute("position",new V1.Float32BufferAttribute(new Float32Array(9),3)),F.setAttribute("tint",new V1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),F.setAttribute("owner",new V1.Float32BufferAttribute(new Float32Array(3),1)),F.setAttribute("roofNormal",new V1.Int8BufferAttribute(new Int8Array(12),4,!0));let b=new V1.Group;b.add(new V1.Mesh(F,G1),new V1.Mesh(F,D1));for(let h of b.children)h.frustumCulled=!1;O8(b,()=>{if(F.dispose(),L1)return;M1=!0,s1(),Q()})}let a1=()=>new Set(i1.map((F)=>F.owner));function s1(){if(!M1)return;let F=a1(),b=new Set;for(let y1 of I2.keys())b.add(y1);let h=(y1,x1)=>{let M2=!b.has(y1)&&W[y1]===255,d1=M2&&!F.has(y1)?G1:M2?w(y1,x1):Q1;if(!Array.isArray(d1)&&x1.geometry.groups.length)x1.geometry.clearGroups(),x1.geometry.userData.splitKey=null;if(x1.material!==d1){x1.material=d1;let J2=Array.isArray(d1)?Q1:d1;for(let Y2 of x1.children)if(Y2.material===Q1||Y2.material===G1)Y2.material=J2}};for(let[y1,x1]of v)h(y1,x1);let B1=W2?.requested();if(B1!=null&&W2.showing(B1))for(let y1 of W2.meshes())h(B1,y1);let q1=(y1)=>b.has(y1)||F.has(y1);if(z1)for(let[y1,x1]of n.entries())S(x1,z1[y1],q1);if(P1)S(P1,null,q1,b.size+F.size)}let W1=[D1,i];function S(F,b,h,B1){let q1=F.geometry,y1=D1,x1=null,M2=b?b.some(h):B1>0;if(M2&&!S1.size)y1=i;else if(M2){y1=W1,x1=[];let d1=(J2,Y2)=>{let C2=S1.get(J2);if(!C2||!C2[1])return;let H2=x1.at(-1);if(H2&&H2[2]===Y2&&H2[0]+H2[1]===C2[0])H2[1]+=C2[1];else x1.push([C2[0],C2[1],Y2])};if(b)for(let J2 of b)d1(J2,h(J2)?1:0);else for(let J2 of S1.keys())d1(J2,h(J2)?1:0)}if(!x1&&!q1.groups.length){F.material=y1;return}if(q1.clearGroups(),x1)for(let[d1,J2,Y2]of x1)q1.addGroup(d1,J2,Y2);F.material=y1}function w(F,b){let h=i1.slice(0,8).filter((x1)=>x1.owner===F).map((x1)=>x1.box),B1=h.map((x1)=>x1.join(",")).join(";"),q1=b.geometry,y1=b.userData.split;if(y1?.key!==B1){let x1=q1.getAttribute("position").array,M2=q1.getAttribute("position").count,J2=[],Y2=-1,C2=0,H2=(g2)=>{if(Y2>=0&&Y2<2&&g2>C2)J2.push([C2,g2-C2,Y2])};for(let g2=0;g2<M2/3;g2++){let f2=g2*9,y2=!0,_8=!1;for(let n2 of h){let w8=!1,g1=!0;for(let t1=0;t1<3;t1++){let E2=x1[f2+t1],e2=x1[f2+3+t1],L8=x1[f2+6+t1];if(E2<n2[t1]-0.01&&e2<n2[t1]-0.01&&L8<n2[t1]-0.01||E2>n2[t1+3]+0.01&&e2>n2[t1+3]+0.01&&L8>n2[t1+3]+0.01)w8=!0;if(!(Math.min(E2,e2,L8)>n2[t1]+0.01&&Math.max(E2,e2,L8)<n2[t1+3]-0.01))g1=!1}if(g1){_8=!0;break}if(!w8)y2=!1}let t2=_8?Y2===1?1:2:y2?0:1;if(t2!==Y2)H2(g2*3),Y2=t2,C2=g2*3}H2(M2);let G8=[];for(let g2 of J2){let f2=g2[2]===0&&g2[1]<3000?[g2[0],g2[1],1]:g2,y2=G8.at(-1);if(y2&&y2[2]===f2[2]&&f2[0]-y2[0]-y2[1]<=(f2[2]===1?3000:0))y2[1]=f2[0]+f2[1]-y2[0];else G8.push([...f2])}y1=b.userData.split={key:B1,groups:G8,materials:y1?.materials||[G1,Q1]}}if(q1.userData.splitKey!==B1||!q1.groups.length){q1.clearGroups();for(let[x1,M2,d1]of y1.groups)q1.addGroup(x1,M2,d1);q1.userData.splitKey=B1}return y1.materials}let X=new V1.BufferGeometry;X.setAttribute("position",new V1.Float32BufferAttribute(new Float32Array(9),3)),X.setAttribute("tint",new V1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),X.setAttribute("owner",new V1.Float32BufferAttribute(new Float32Array(3),1));let C=new V1.Mesh(X,i);C.frustumCulled=!1,$.add(C);let g,s=null,K1=0,n=[],v=new Map,p=new Map,t=new V1.Vector3,J1=new V1.Matrix4,U1=new V1.Frustum,E1=new V1.Frustum,b1=new V1.Matrix4,q=new V1.Vector3,f=new V1.Vector2,m=Y.map((F)=>new V1.Box3(new V1.Vector3(...F.bounds.slice(0,3)),new V1.Vector3(...F.bounds.slice(3)))),l=m.map((F)=>F.getSize(new V1.Vector3).length()),e=new Map,I1=3,A1=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),C1=new Set,k1=[],R1=[],N1=new Set,L1=!1,f1=!1,w1=new Float64Array(Y.length),u1=new Set,i1=[];for(let F=0;F<Y.length;F++){let b=Y[F],h=Math.floor(b.origin[0]/180)+","+Math.floor(b.origin[2]/180);if(!p.has(h))p.set(h,[]);p.get(h).push({index:F,origin:b.origin,count:b.count,offset:b.offset,retint:b.retint,bounds:b.bounds})}function o1(F,b){let h=new V1.BufferGeometry;if(h.setAttribute("position",new V1.BufferAttribute(F.position,3)),h.setAttribute("tint",new V1.BufferAttribute(F.tint,4,!0)),h.setAttribute("owner",new V1.BufferAttribute(F.owner,1)),F.roof)h.setAttribute("roofNormal",new V1.BufferAttribute(F.roof,4,!0));if(F.box&&F.box[0]<=F.box[3]){let q1=F.box;h.boundingBox=new V1.Box3(new V1.Vector3(q1[0],q1[1],q1[2]),new V1.Vector3(q1[3],q1[4],q1[5])),h.boundingSphere=h.boundingBox.getBoundingSphere(new V1.Sphere)}else T5(h,F.position);let B1=new V1.Mesh(h,b);if(B1.renderOrder=V8,b===i)B1.layers.enable(2),$.add(B1);else O8(B1,()=>{if(!B1.userData.gone)$.add(B1),Q()});return B1}let P1=null,U2=!1;function p1(F,b,h){let B1=new V1.BufferGeometry;B1.setAttribute("position",new V1.BufferAttribute(F.position,3)),B1.setAttribute("tint",new V1.BufferAttribute(F.tint,4,!0)),B1.setAttribute("owner",new V1.BufferAttribute(F.owner,1));let q1=F.position;for(let[x1,[M2,d1]]of b.entries()){let J2=new V1.BufferGeometry;for(let H2 of["position","tint","owner"])J2.setAttribute(H2,B1.getAttribute(H2));J2.setDrawRange(M2,d1);let Y2=J2.boundingBox=new V1.Box3;if(h&&d1)Y2.min.fromArray(h,x1*6),Y2.max.fromArray(h,x1*6+3);else for(let H2=M2;H2<M2+d1;H2++)Y2.expandByPoint(t.set(q1[H2*3],q1[H2*3+1],q1[H2*3+2]));J2.boundingSphere=Y2.getBoundingSphere(new V1.Sphere);let C2=new V1.Mesh(J2,i);C2.renderOrder=V8,C2.layers.enable(2),$.add(C2),n.push(C2)}let y1=[...p.values()];if(y1.length===b.length)z1=y1.map((x1)=>x1.map((M2)=>M2.index));if(h){B1.boundingBox=new V1.Box3;for(let x1 of n)B1.boundingBox.union(x1.geometry.boundingBox);B1.boundingSphere=B1.boundingBox.getBoundingSphere(new V1.Sphere)}else B1.computeBoundingBox(),B1.computeBoundingSphere();P1=new V1.Mesh(B1,i),P1.renderOrder=V8,P1.visible=!1,$.add(P1);for(let x1 of u1)e1(x1,!0);for(let x1 of new Set(i1.map((M2)=>M2.owner)))$2(x1)}let Z1=new Map,S1=new Map;function r1(F=(b)=>Y[b].count){S1.clear();let b=0;for(let h of p.values())for(let B1 of h){let q1=F(B1.index);S1.set(B1.index,[b,q1*3]),b+=q1*3}}r1();function B2(F,b){let[h,B1]=S1.get(b);F.addUpdateRange(h*3,B1*3),F.needsUpdate=!0}function e1(F,b){if(!P1)return;let h=P1.geometry.getAttribute("position"),B1=h.array,[q1,y1]=S1.get(F);if(b&&!Z1.has(F)){if(!y1)return;Z1.set(F,B1.slice(q1*3,(q1+y1)*3));for(let x1=q1+1;x1<q1+y1;x1++)B1.copyWithin(x1*3,q1*3,q1*3+3);B2(h,F)}else if(!b&&Z1.has(F))B1.set(Z1.get(F),q1*3),Z1.delete(F),B2(h,F)}let Q2=new Map;function $2(F){if(!P1)return;let b=P1.geometry.getAttribute("position"),h=b.array,B1=Q2.get(F);if(B1)B1.idx.forEach((d1,J2)=>h.set(B1.keep.subarray(J2*3,J2*3+3),d1*3)),Q2.delete(F);let q1=i1.filter((d1)=>d1.owner===F).map((d1)=>d1.box),y1=[],[x1,M2]=S1.get(F);if(q1.length)for(let d1=x1;d1<x1+M2;d1+=3){let J2=(h[d1*3]+h[d1*3+3]+h[d1*3+6])/3,Y2=(h[d1*3+1]+h[d1*3+4]+h[d1*3+7])/3,C2=(h[d1*3+2]+h[d1*3+5]+h[d1*3+8])/3;if(q1.some((H2)=>J2>H2[0]&&J2<H2[3]&&Y2>H2[1]&&Y2<H2[4]&&C2>H2[2]&&C2<H2[5]))y1.push(d1,d1+1,d1+2)}if(y1.length){let d1=new Float32Array(y1.length*3);y1.forEach((J2,Y2)=>d1.set(h.subarray(J2*3,J2*3+3),Y2*3));for(let J2=0;J2<y1.length;J2+=3){let Y2=y1[J2]*3;for(let C2 of[y1[J2+1],y1[J2+2]])h.set(h.subarray(Y2,Y2+3),C2*3)}Q2.set(F,{idx:y1,keep:d1})}B2(b,F)}let F2=new Set,n1=0,l2=null,I2=new Map;function i2(F){n1=0;for(let[b,h]of I2){let B1=Math.min(1,(F-h.start)/200);if(W[b]=Math.round(h.from+(h.to-h.from)*B1),B1===1){if(I2.delete(b),!h.to&&v.has(b))v.get(b).visible=!1}}if(G.needsUpdate=!0,s1(),Q(),I2.size)n1=requestAnimationFrame(i2)}function v2(F,b){let h=b?255:0;if(I2.get(F)?.to===h||!I2.has(F)&&W[F]===h)return;if(I2.set(F,{from:W[F],to:h,start:performance.now()}),s1(),!n1)n1=requestAnimationFrame(i2)}function w2(){s1();for(let F of F2){let b=v.get(F);if(b)b.visible=!W2.showing(F);let h=b||W2.showing(F)?255:0;v2(F,h!==0)}Q()}let W2=L5(Y,N,(F)=>o1(F,Q1),(F)=>{F.userData.gone=!0,$.remove(F),F.geometry.dispose()},w2);function R2(F){let b=v.get(F);if(!b)return;b.userData.gone=!0,$.remove(b),b.geometry.dispose();for(let h of b.children)h.geometry.dispose();v.delete(F),W[F]=0,G.needsUpdate=!0}function S2(){if(!B()||!f1||L1)return;while(C1.size<I1){let F=(B1)=>!v.has(B1)&&!N1.has(B1)&&!C1.has(B1),b=k1.find(F)??R1.find(F);if(b===void 0)return;C1.add(b);let h=Y[b];g.postMessage({key:b,url:I+"models/"+h.file+".bin.gz"+N,roofs:!0,groups:[[{index:b,origin:h.origin,offset:0,count:h.detail,retint:h.retint}]]})}}function Y3(F){if(L1||f1)return;if(++K1>=3){console.error(I+"campus.bin.gz",F),U();return}K.full=null,console.warn("Retrying overview",I,F),setTimeout(()=>{if(L1)return;K.reload().then((b)=>{s={...s,compressed:b},g.postMessage(s)},(b)=>{console.error(I+"campus.bin.gz",b),U()})},k3(K1))}function j8(){if(K.worker?.failed)K.worker.terminate();g=K.worker&&!K.worker.failed?K.worker:new Worker(c5),K.worker=null,g.onmessage=k8,g.onerror=(F)=>{if(F.preventDefault?.(),g.terminate(),L1)return;if(++z8>=3){console.error("Geometry worker",I,F.message),U();return}setTimeout(()=>{if(L1)return;if(j8(),C1.clear(),!f1&&s)g.postMessage(s);else S2();if(j2&&!O2)u8.then(f8)},k3(z8))}}let z8=0;function k8({data:F}){if(L1)return;if(F.error){if(F.key==="base"){Y3(F.error);return}if(F.key==="full"){l8(F.error);return}let b=F.key,h=(e.get(b)||0)+1;if(e.set(b,h),N1.add(b),C1.delete(b),h<3)setTimeout(()=>{N1.delete(b),S2()},h*1200);S2();return}if(F.batch){if(F.key==="base")$.remove(C),X.dispose();if(F.key==="full"){f3(F);return}if(F.key==="base"&&F.counts)r1((b)=>F.counts[b]);if(F.key==="base"&&F.ranges)p1(F.batch,F.ranges,F.boxes);else if(F.key==="base"){let b=o1(F.batch,i);n.push(b)}else if(k1.includes(F.key)||R1.includes(F.key)){let b=k1.includes(F.key),h=o1(F.batch,Q1);if(v.set(F.key,h),h.visible=b&&!W2.showing(F.key),b)v2(F.key,!0);let B1=q5(Y[F.key],F.key,I);if(B1){let q1=new V1.Mesh(B1,Q1);q1.renderOrder=V8,h.add(q1)}s1()}Q()}if(F.done){if(F.key==="full")return;if(F.key==="base"){if(!f1)f1=!0,H(),_1();if(K.full&&!j2)j2=!0,u8.then(f8)}else C1.delete(F.key);S2()}}let j2=!1,O2=!1,R8=0;function f8(){if(L1)return;K.full().then((F)=>{if(!L1)g.postMessage({key:"full",compressed:F,groups:[...p.values()],merged:!0})},l8)}function l8(F){if(L1)return;if(++R8<3)setTimeout(f8,k3(R8));else console.warn("Full overview",I,F?.message||F)}function f3({batch:F,ranges:b,boxes:h}){if(L1||!F||O2)return;O2=!0;for(let B1 of n)$.remove(B1),B1.geometry.dispose();if(n.length=0,P1)$.remove(P1),P1.geometry.dispose(),P1=null;Z1.clear(),Q2.clear(),r1(),p1(F,b,h),P1.visible=U2;for(let B1 of n)B1.visible=!U2;s1(),Q()}j8(),K.geometry.then(({blob:F,error:b})=>{if(b){console.error("Overview geometry",I,b),U();return}s={key:"base",compressed:F,groups:[...p.values()],merged:!0},g.postMessage(s)});let D8=m.reduce((F,b)=>F.union(b),new V1.Box3),B3=null;function M3(){return B3??=K.appearance().then((F)=>{if(!F||L1)return;if(u){for(let b of F.atlas.textures)b.dispose();return}T(F.atlas),u=F.full,Q()}),B3}K.geometry=null;let y8=!1;function H3(){if(y8||!l2||L1)return;y8=!0,queueMicrotask(()=>{if(y8=!1,!L1)V3.update(...l2)})}let V3={inView(F){return F.updateMatrixWorld(),U1.setFromProjectionMatrix(J1.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse)),U1.intersectsBox(D8)},requestAppearance:M3,surfaces(){return P1?{position:P1.geometry.getAttribute("position").array,owner:P1.geometry.getAttribute("owner").array,models:Y}:null},setWide(F){if(U2=F,!P1||P1.visible===F)return;P1.visible=F;for(let b of n)b.visible=!F},shadowPass(F){if(!P1)return;if(U2){if(F)P1.layers.enable(2);else P1.layers.disable(2);return}P1.visible=F;for(let b of n)b.visible=!F;if(F)P1.layers.enable(2);else P1.layers.disable(2)},update(F,b,h,B1){if(l2=[F,b,h,B1],J1.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),U1.setFromProjectionMatrix(J1),!B3&&U1.intersectsBox(D8))_3.then(M3);let q1=h/Math.max(1,b.clientHeight);if(f1&&q1<1.5)M(U1);if(t.copy(q).project(F),q.copy(F.position),Math.hypot(t.x,t.y)<2)f.set(-t.x,-t.y);else f.set(0,0);if(f.lengthSq()>0.000001)f.normalize();b1.makeScale(0.5555555555555556,0.5555555555555556,1),b1.elements[12]=-f.x*0.35,b1.elements[13]=-f.y*0.35,E1.setFromProjectionMatrix(b1.multiply(J1));let y1=[],x1=[];for(let g1=0;g1<Y.length;g1++){let t1=Y[g1];if(u1.has(g1)||!E1.intersectsBox(m[g1]))continue;let E2=l[g1]*b.clientHeight/h,e2=F2.has(g1),L8=t1.id===B1;if(E2<(e2?41:62)&&!L8)continue;t.fromArray(t1.origin).project(F);let U3=Math.hypot(t.x,t.y);if(!U1.intersectsBox(m[g1])){x1.push([E2/(1+0.8*U3)*(1+0.6*Math.max(0,(t.x*f.x+t.y*f.y)/Math.max(U3,0.001))),g1]);continue}y1.push([L8?1/0:E2,g1,e2])}y1.sort((g1,t1)=>t1[0]-g1[0]),x1.sort((g1,t1)=>t1[0]-g1[0]);let{triangleBudget:M2,nearModels:d1,textureSize:J2}=P2(),Y2=J2>=1024;k1=[];let C2=0;if(A1)y1.length=x1.length=0;for(let g1 of[!0,!1])for(let[t1,E2,e2]of y1){if(e2!==g1&&t1!==1/0||k1.includes(E2))continue;if(k1.length&&(C2+Y[E2].detail>M2||k1.length>=d1))continue;k1.push(E2),C2+=Y[E2].detail}R1=[];let H2=0;for(let[,g1]of x1){if(R1.length>=d1/2||H2+Y[g1].detail>M2*0.5)break;R1.push(g1),H2+=Y[g1].detail}let G8=new Set(k1);if(F2=G8,Y2&&f1&&!u&&Date.now()>=c)c=1/0,a8.then(()=>M0(I,N,"","low")).then((g1)=>{if(L1)return;T(g1),u=!0,Q()}).catch(()=>{c=Date.now()+30000});if(f1&&!P)P=!0,a8.then(()=>{if(L1)return;let g1=X5();if(g1.albedo!=="materials-preview")o(g1.albedo,"art/3d/"+g1.albedo+".webp",(t1)=>{R.palette.value=t1});if(g1.normal)o(g1.normal,"art/3d/"+g1.normal+".webp",(t1)=>{R.paletteNormal.value=t1,x(R.paletteDetail)})});if(f1&&j&&!R.masonryReady.value&&!z)z=!0,a8.then(()=>C3("campus-masonry")).then((g1)=>{if(L1)return;R.masonry.value=g1,x(R.masonryReady),Q()}).catch(()=>{}).finally(()=>{z=!1});let g2=null,f2=1/0;if(q1<0.125)for(let g1 of k1){if(!Y[g1].parts)continue;t.fromArray(Y[g1].origin).project(F);let t1=Y[g1].id===B1?0:Math.hypot(t.x,t.y)*(W2.showing(g1)?0.8:1);if(t1<0.9&&t1<f2)f2=t1,g2=g1}W2.update(g2);let y2=performance.now(),_8=new Set(R1);for(let g1 of k1)w1[g1]=y2;let t2=[...v.keys()].filter((g1)=>!G8.has(g1)&&!I2.has(g1)).sort((g1,t1)=>_8.has(t1)-_8.has(g1)||w1[t1]-w1[g1]),n2=0,w8=M2*(x2.tier==="low"?0.6:1);for(let g1 of t2)if((n2+=Y[g1].detail)>w8)R2(g1);for(let[g1,t1]of v)v2(g1,G8.has(g1)),t1.visible=(G8.has(g1)||W[g1]>0)&&!W2.showing(g1);S2()},inspect(F){let b=Y.findIndex((h)=>h.id===F);return{index:b,replaced:u1.has(b),mask:W[b],near:v.has(b),nearVisible:v.get(b)?.visible,parts:W2.showing(b),partMeshes:W2.meshes().length,desired:k1.includes(b),ahead:R1.includes(b),pending:[...C1]}},streaming(){let F=(b)=>[...b].map((h)=>Y[h].id);return{desired:F(k1),ahead:F(R1),near:F(v.keys()),pending:F(C1),failed:F(N1),triangles:k1.reduce((b,h)=>b+Y[h].detail,0),inView:Y.map((b,h)=>[b.id,E1.intersectsBox(m[h]),U1.intersectsBox(m[h]),Math.round(l[h]*l2[1].clientHeight/l2[2]),b.detail,W[h],u1.has(h),b.file,b.bounds.map((B1)=>Math.round(B1))]).filter((b)=>b[2]).map((b)=>b.join("|"))}},replace(F,b){let h=Y.findIndex((B1)=>B1.id===F);if(h<0)return!1;if(b){if(u1.add(h),I2.delete(h),k1=k1.filter((B1)=>B1!==h),F2.delete(h),R2(h),W[h]=255,W2.showing(h)||W2.requested()===h)W2.update(null);e1(h,!0)}else u1.delete(h),W[h]=0,e1(h,!1);return G.needsUpdate=!0,s1(),Q(),H3(),!0},clip(F,b,h){let B1=Y.findIndex((q1)=>q1.id===F);if(B1<0)return!1;if(i1=i1.filter((q1)=>q1.owner!==B1||!b.includes(q1.box)),h)for(let q1 of b)i1.push({owner:B1,box:q1});if(i1.length>8)console.warn("Too many clip boxes",i1.length);return i1.slice(0,8).forEach((q1,y1)=>{R.clipLo.value[y1].fromArray(q1.box,0),R.clipHi.value[y1].fromArray(q1.box,3),R.clipOwner.value[y1]=q1.owner}),R.clipCount.value=Math.min(8,i1.length),$2(B1),s1(),Q(),!0},pick(F){let b=F.intersectObjects([...v.values()].filter((h)=>h.visible).concat(W2.meshes(),n),!1);for(let h of b){let B1=h.object.geometry.getAttribute("owner").getX(h.face.a);if((h.object===P1||n.includes(h.object))&&W[B1])continue;return{id:Y[B1].id,distance:h.distance}}}};return V3}function d5($,K,Q,H,U){let J=Math.ceil(2*H/1.5),I=K-H,B=Q-H,D=new Float32Array(J*J).fill(-1e4),V=new Float32Array(J*J).fill(-1e4),N=new Float32Array(J*J).fill(1e4),Y=(W,G)=>[Math.floor((W-I)/1.5),Math.floor((G-B)/1.5)],M=(W,G,L,A,k,_)=>{let[E,z]=Y(W,G),[P,j]=Y(L,A);for(let R=Math.max(0,z);R<=Math.min(J-1,j);R++)for(let $1=Math.max(0,E);$1<=Math.min(J-1,P);$1++){if(_&&!_(I+($1+0.5)*1.5,B+(R+0.5)*1.5))continue;let r=R*J+$1;if(k>D[r])D[r]=k}};for(let{position:W,owner:G,models:L}of $.meshes){let A=new Uint8Array(L.length);L.forEach((k,_)=>{if(U.has(k.id))A[_]=1});for(let k=0;k+8<W.length;k+=9){let _=W[k],E=W[k+2],z=W[k+3],P=W[k+5],j=W[k+6],R=W[k+8],$1=Math.min(_,z,j),r=Math.max(_,z,j),a=Math.min(E,P,R),o=Math.max(E,P,R);if(r<I||$1>I+J*1.5||o<B||a>B+J*1.5)continue;if(A[G[k/3]])continue;let u=(z-_)*(R-E)-(j-_)*(P-E);if(Math.abs(u)<0.0001)continue;let c=Math.max(W[k+1],W[k+4],W[k+7]);if(r-$1<1.5&&o-a<1.5){M($1,a,r,o,c);continue}let x=Math.sign(u);M($1,a,r,o,c,(T,X1)=>x*((z-_)*(X1-E)-(T-_)*(P-E))>=-0.6&&x*((j-z)*(X1-P)-(T-z)*(R-P))>=-0.6&&x*((_-j)*(X1-R)-(T-j)*(E-R))>=-0.6)}}for(let{id:W,bounds:G}of $.boxes||[]){if(U.has(W))continue;let L=(G[3]-G[0])*0.08,A=(G[5]-G[2])*0.08;M(G[0]+L,G[2]+A,G[3]-L,G[5]-A,G[4])}for(let[W,G,L,A,k]of $.trees||[]){if(Math.abs(W-K)>H+k||Math.abs(G-Q)>H+k)continue;let[_,E]=Y(W-k,G-k),[z,P]=Y(W+k,G+k);for(let j=Math.max(0,E);j<=Math.min(J-1,P);j++)for(let R=Math.max(0,_);R<=Math.min(J-1,z);R++){let $1=I+(R+0.5)*1.5-W,r=B+(j+0.5)*1.5-G;if($1*$1+r*r>k*k)continue;let a=j*J+R;V[a]=Math.max(V[a],L),N[a]=Math.min(N[a],A)}}return{n:J,x0:I,z0:B,solid:D,crown:V,crownLow:N}}function X3($,K,Q,H,U=!0,J=null){let I=Math.PI/180,B=Math.cos(H*I),D=[Math.sin(Q*I)*B,Math.sin(H*I),Math.cos(Q*I)*B],[V,N,Y,M,W,G]=K,L=Math.max(1,W-N),A=[],k=(u,c,x,T,X1,i)=>{let Q1=u*D[0]+c*D[2];if(Q1<0.12)return;for(let D1=0;D1<5;D1++)for(let[G1,M1]of[[0,2],[0.3,1.2],[0.65,0.7]]){let O1=(D1+0.5)/5,z1=Math.min(1.5,L*0.3);A.push([x+(X1-x)*O1+u*0.6,N+z1+(L-z1)*G1*0.9,T+(i-T)*O1+c*0.6,Q1*M1])}};k(0,1,V,G,M,G),k(0,-1,V,Y,M,Y),k(1,0,M,Y,M,G),k(-1,0,V,Y,V,G);for(let u=0;u<3;u++)for(let c=0;c<3;c++)A.push([V+(M-V)*(u+0.5)/3,W+0.3,Y+(G-Y)*(c+0.5)/3,0.35]);if(J)for(let u of[-3,0,3])for(let c of[1.2,3.5,Math.min(L,8)]){let x=J[0]+D[2]*u+D[0]*0.8,T=J[1]-D[0]*u+D[2]*0.8;A.push([x,N+c,T,3])}let{n:_,x0:E,z0:z,solid:P,crown:j,crownLow:R}=$,$1=-1e4;for(let u=0;u<P.length;u++){if(P[u]>$1)$1=P[u];if(j[u]>$1)$1=j[u]}let r=1.0499999999999998/Math.max(0.2,Math.hypot(D[0],D[2])),a=0,o=0;for(let[u,c,x,T]of A){let X1=0;for(let i=r;;i+=r){let Q1=u+D[0]*i,D1=c+D[1]*i,G1=x+D[2]*i;if(D1>$1)break;let M1=Math.floor((Q1-E)/1.5),O1=Math.floor((G1-z)/1.5);if(M1<0||O1<0||M1>=_||O1>=_)break;let z1=O1*_+M1;if(D1<P[z1]+2){X1=1;break}if(U&&D1<j[z1]&&D1>R[z1]){if(X1+=0.3,X1>=1){X1=1;break}}}a+=X1*T,o+=T}return o?a/o:0}var w3=35,g3=20,N0=14,W0=24;function l5($,K,Q,H,{turn:U=!0,maxPitch:J=w3,turnLimit:I=45,trees:B=!0,entrance:D=null}={}){let V=U?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((M)=>Math.abs(M)<=I):[0],N=[H];for(let M=Math.ceil((H+1)/5)*5;M<=J;M+=5)N.push(M);let Y={azimuth:Q,pitch:H,hidden:X3($,K,Q,H,B,D),cost:0};if(Y.cost=Y.hidden,Y.hidden<0.08)return Y;for(let M of V)for(let W of N){if(!M&&W===H)continue;let G=X3($,K,Q+M,W,B,D),L=G+0.0045*Math.abs(M)+0.006*(W-H);if(L<Y.cost)Y={azimuth:Q+M,pitch:W,hidden:G,cost:L}}return Y}function n5($,K,Q,{entrance:H=null,aspect:U=1,free:J=1,shift:I=0,low:B=0.22,extent:D=0,least:V=22,wall:N=0,roof:Y=1,over:M=Y}={}){let W=K*Math.PI/180,G=Q*Math.PI/180,L=Math.sin(W),A=Math.cos(W),k=Math.cos(W),_=-Math.sin(W),E=($[0]+$[3])/2,z=($[2]+$[5])/2,P=($[3]-$[0])/2,j=($[5]-$[2])/2,R=E,$1=z;if(H)[R,$1]=H;else if(Math.max(P,j)>10.5){let a1=0.92*Math.min(Math.abs(L)>0.001?P/Math.abs(L):1e9,Math.abs(A)>0.001?j/Math.abs(A):1e9);R=E+L*a1,$1=z+A*a1}let r=0,a=0,o=0;for(let a1 of[$[0],$[3]])for(let s1 of[$[2],$[5]])for(let W1 of[$[1],$[4]]){let S=a1-R,w=s1-$1,X=S*k+w*_;r=Math.min(r,X),a=Math.max(a,X),o=Math.max(o,-(S*L+w*A)*Math.sin(G)+(W1-$[1])*Math.cos(G))}let c=1.08*Math.min(a-r,H?90:1e9)/Math.max(U,0.8),x=o/((0.47+B)*J),T=D||Math.max(V,c,Math.min(x,1.5*Math.max(c,40)*Math.max(1,0.75/J))),X1=(N||$[4]-$[1])*Math.cos(G),i=Math.max(0,o-X1),Q1=I-B*J,D1=(a1)=>Math.max(0,(0.5-Q1)*a1-X1)/a1,M1=[((a1)=>Math.min(i/a1,D1(a1)))(T),D1(T)];if(M1[0]>M){if(T=Math.max(V,Math.min(T,X1/Math.max(0.05,0.5-Q1-Y))),D1(T)>Y)Q1=Math.min(I+0.08,0.5-Y-X1/T)}let O1=T*U,z1=Math.max(-O1/6,Math.min(O1/6,(r+a)/2)),_1=-Q1*T/Math.max(0.2,Math.sin(G));return{target:[R-L*_1+k*z1,$[1],$1-A*_1+_*z1],extent:T,entrance:[R,$1],width:a-r,roof:[...M1,D1(T)]}}import*as G2 from"three";var o5={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},Q3=48,v8=0.9,b3=1.12,H7=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],s5=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],V7=[0.25,0.2,0.06,0.24,0.28,0.1],D0={...j1,bikeExtras:{value:1},bikeScale:{value:0.05}},N7=`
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
${m2}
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
}`;function D7(){let $=[],K=[],Q=[],H=[];function U(W,G,L,A,k,_,E){let z=[W,G,L,A];for(let P of[0,1,2,0,2,3])$.push(...z[P]),K.push(...k),H.push(_),Q.push(...E?E[P]:[0,0])}U([-v8,0,0],[v8,0,0],[v8,b3,0],[-v8,b3,0],[0,0,1],0,[[-v8,0],[v8,0],[v8,b3],[-v8,b3]]);let J=0.31,I=1.01;U([J-0.02,I,-0.28],[J+0.02,I,-0.28],[J+0.02,I,0.28],[J-0.02,I,0.28],[0,1,0],1),U([J+0.02,I-0.025,-0.28],[J+0.02,I-0.025,0.28],[J+0.02,I+0.005,0.28],[J+0.02,I+0.005,-0.28],[1,0,0],1),U([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let B=0.47,D=0.79,V=0.8,N=0.99,Y=0.17;U([B,V,-Y],[D,V,-Y],[D,N,-Y],[B,N,-Y],[0,0,-1],3),U([D,V,Y],[B,V,Y],[B,N,Y],[D,N,Y],[0,0,1],3),U([D,V,-Y],[D,V,Y],[D,N,Y],[D,N,-Y],[1,0,0],3),U([B,V,Y],[B,V,-Y],[B,N,-Y],[B,N,Y],[-1,0,0],3),U([B,V,-Y],[B,V,Y],[D,V,Y],[D,V,-Y],[0,1,0],3);let M=new G2.InstancedBufferGeometry;return M.setAttribute("position",new G2.Float32BufferAttribute($,3)),M.setAttribute("normal",new G2.Float32BufferAttribute(K,3)),M.setAttribute("uv",new G2.Float32BufferAttribute(Q,2)),M.setAttribute("part",new G2.Float32BufferAttribute(H,1)),M}function G7($,K){let Q=[],H=[],U=[],J=[0.3,0.72,0.74],I=[0.17,0.55,0.47];for(let[D,V,N,Y,M,W]of $){let G=-Y,L=N,A=K(D,V),E=(o,u,c)=>[D+N*o+G*u,A+c,V+Y*o+L*u],z=(o)=>2.3+0.55*Math.cos(Math.PI*o/W),P=(o,u,c,x)=>{let T=[u[0]-o[0],u[1]-o[1],u[2]-o[2]],X1=[c[0]-o[0],c[1]-o[1],c[2]-o[2]],i=[T[1]*X1[2]-T[2]*X1[1],T[2]*X1[0]-T[0]*X1[2],T[0]*X1[1]-T[1]*X1[0]],Q1=Math.hypot(...i)||1;if(i[1]<0)i.forEach((D1,G1)=>i[G1]=-i[G1]);for(let D1 of[o,u,c])Q.push(...D1),H.push(...x),U.push(i[0]/Q1,i[1]/Q1,i[2]/Q1)},j=(o,u,c,x,T)=>{P(o,u,c,T),P(o,c,x,T)},R=M/2,$1=6,r=[...Array(7)].map((o,u)=>-W/2+W*u/6);for(let o=0;o<6;o++){let[u,c]=[r[o],r[o+1]];j(E(-R,u,z(u)),E(R,u,z(u)),E(R,c,z(c)),E(-R,c,z(c)),J)}let a=Math.max(2,Math.round(M/3.6));for(let o=0;o<=a;o++){let u=-R+0.15+(M-0.3)*o/a;for(let c of[-1,1]){let x=c*(W/2-0.25);j(E(u-0.045,x,0),E(u+0.045,x,0),E(u+0.045,x,z(x)),E(u-0.045,x,z(x)),I),j(E(u,x-0.045,0),E(u,x+0.045,0),E(u,x+0.045,z(x)),E(u,x-0.045,z(x)),I)}for(let c=0;c<6;c++){let[x,T]=[r[c],r[c+1]];j(E(u-0.04,x,z(x)-0.12),E(u+0.04,x,z(x)-0.12),E(u+0.04,T,z(T)-0.12),E(u-0.04,T,z(T)-0.12),I)}}for(let o of[-1,1]){let u=o*(W/2-0.25);j(E(-R,u,z(u)-0.2),E(R,u,z(u)-0.2),E(R,u,z(u)-0.02),E(-R,u,z(u)-0.02),I)}}let B=new G2.BufferGeometry;return B.setAttribute("position",new G2.Float32BufferAttribute(Q,3)),B.setAttribute("color",new G2.Float32BufferAttribute(H,3)),B.setAttribute("normal",new G2.Float32BufferAttribute(U,3)),B.computeBoundingSphere(),B}var U7=()=>new G2.ShaderMaterial({uniforms:j1,vertexColors:!0,side:G2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${m2}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function x3($){let K=Math.sin($*12.9898)*43758.5453;return K-Math.floor(K)}function i5($,K,Q,H){let U=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",J=new G2.Group;J.name="street-life",$.add(J);let I=null,B=!1,D=null,V=null,N=null,Y=null,M=!1,W=null,G="",L=()=>U?null:o5[x2.tier];function A(){if(B||I||!L())return;B=!0,fetch("art/environment/street-life.json").then((P)=>{if(!P.ok)throw Error("street-life");return P.json()}).then((P)=>{if(I=P,k(),W)z(...W)}).catch((P)=>{B=!1,console.warn("Street life",P)})}function k(){let P=[],j=[],R=[],$1=[],r=[];for(let[x,T,X1,i,Q1,D1,G1,M1,O1]of I.rows){let z1=V7[D1]??0.25;for(let _1=0;_1<Q1;_1++){let a1=x3(M1*31.7+_1*7.13+x*0.01);if(a1>G1)continue;let s1=x3(a1*91.3+_1),W1=x3(s1*57.1+M1),S=x+X1*_1*I.pitch+(W1-0.5)*0.08,w=T+i*_1*I.pitch,X=O1+(s1-0.5)*0.32+(W1<0.08?Math.PI:0),C=(s1-0.5)*0.24,g=S+Math.cos(O1)*C,s=w+Math.sin(O1)*C;P.push(g),j.push(s),R.push(Q(g,s)),$1.push(X);let K1=x3(M1*3.1+Math.floor(_1/6)*17.7),n=K1<z1,v=n?H7[Math.floor(K1/z1*3)%3]:s5[Math.floor(s1*s5.length*0.999)];r.push(Math.round(v[0]*255),Math.round(v[1]*255),Math.round(v[2]*255),n||s1>0.62?255:0)}}D={px:Float32Array.from(P),pz:Float32Array.from(j),py:Float32Array.from(R),yaw:Float32Array.from($1),colour:Uint8Array.from(r),count:P.length},V=new Map;for(let x=0;x<D.count;x++){let T=Math.floor(D.px[x]/Q3)+","+Math.floor(D.pz[x]/Q3);if(!V.has(T))V.set(T,[]);V.get(T).push(x)}let a=D7(),o=o5.high.count,u=new G2.InstancedBufferAttribute(new Float32Array(o*4),4),c=new G2.InstancedBufferAttribute(new Uint8Array(o*4),4,!0);if(u.setUsage(G2.DynamicDrawUsage),c.setUsage(G2.DynamicDrawUsage),a.setAttribute("iPose",u),a.setAttribute("iColor",c),a.instanceCount=0,N=new G2.Mesh(a,new G2.ShaderMaterial({uniforms:D0,vertexShader:N7,fragmentShader:W7,side:G2.DoubleSide})),N.frustumCulled=!1,N.visible=!1,J.add(N),I.sheds.length)Y=new G2.Mesh(G7(I.sheds,Q),U7()),Y.layers.enable(2),J.add(Y);E()}function _(P){if(!I||M===P)return;M=P;for(let j of I.hide)for(let R of K)if(R.architecture?.replace(j,P))break}function E(){let P=L();if(Y)Y.visible=!!P;if(_(!!P),!P&&N)N.visible=!1;G="",H()}function z(P,j){W=[P.clone(),j];let R=L();if(!R){if(N?.visible)N.visible=!1,H();return}if(!I){A();return}let $1=j/Math.max(320,innerHeight);if(D0.bikeScale.value=$1,j>R.span||$1>0.12){if(N.visible)N.visible=!1,H();return}D0.bikeExtras.value=R.extras&&j<260?1:0;let r=j*1.35+20,a=r*0.2,o=[Math.round(P.x/a),Math.round(P.z/a),Math.round(Math.log2(j)*4),R.count].join("/");if(o===G){if(!N.visible)N.visible=!0,H();return}G=o;let u=[],c=Math.floor((P.x-r)/Q3),x=Math.floor((P.x+r)/Q3),T=Math.floor((P.z-r)/Q3),X1=Math.floor((P.z+r)/Q3);for(let M1=c;M1<=x;M1++)for(let O1=T;O1<=X1;O1++){let z1=V.get(M1+","+O1);if(!z1)continue;for(let _1 of z1){let a1=Math.hypot(D.px[_1]-P.x,D.pz[_1]-P.z);if(a1<r)u.push(a1,_1)}}let i=[];for(let M1=0;M1<u.length;M1+=2)i.push(M1);if(i.length>R.count)i=i.sort((M1,O1)=>u[M1]-u[O1]).slice(0,R.count);let Q1=N.geometry,D1=Q1.attributes.iPose,G1=Q1.attributes.iColor;i.forEach((M1,O1)=>{let z1=u[M1+1];D1.array.set([D.px[z1],D.py[z1],D.pz[z1],D.yaw[z1]],O1*4),G1.array.set(D.colour.subarray(z1*4,z1*4+4),O1*4)}),Q1.instanceCount=i.length,D1.clearUpdateRanges(),G1.clearUpdateRanges(),D1.addUpdateRange(0,i.length*4),G1.addUpdateRange(0,i.length*4),D1.needsUpdate=G1.needsUpdate=!0,N.visible=i.length>0,H()}return d2(()=>{if(I)E();else A();if(W)z(...W)}),A(),{group:J,update:z,stats:()=>({loaded:!!I,bikes:D?.count||0,shown:N?.visible?N.geometry.instanceCount:0,sheds:I?.sheds.length||0})}}async function j9($,K,Q,H){let U=()=>$.isConnected,J=(Z)=>$.querySelector("#"+Z),I=J("orbit-status"),B=J("view"),D=J("view")?.querySelector(".sky-wash"),V=J("orbit-canvas"),N=J("place"),Y=c1.MathUtils.clamp,M=c1.MathUtils.degToRad,W=c1.MathUtils.radToDeg,G={clientWidth:0,clientHeight:0};function L(){G.clientWidth=B.clientWidth,G.clientHeight=B.clientHeight}L();let A=new URLSearchParams(location.search).get("pixel")==="1",k=window.CAMPUS,_=new Map([...window.PKU_BUILDINGS,...k.landscapes,...k.places].map((Z)=>[Z.id,Z])),E=new c1.Raycaster,z=new c1.Vector2,P;function j(Z){Q?.(!1,Z)}let R=(Z)=>B8(Z,{tries:2,onRetry:(O,y)=>console.warn("Retrying map data",y,O?.message||O)}),$1=T2("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:s2}),r=[H0("art/3d/",$1),R(()=>s3()),T2("data/heritage-trees.json",{fetcher:s2}),T2("data/map-names.json",{fetcher:s2}),R(()=>s3("art/tsinghua/")),H0("art/tsinghua/",W3("catalog")),W3("places"),T2("art/environment/scene.json?v=20261203s",{fetcher:s2}),T2("art/environment/water-tiles.json",{fetcher:s2}),R(()=>N5())],a=0,[o,u,c,x,T,X1,i,Q1,D1,G1]=await Promise.all(r.map((Z)=>Z.then((O)=>{return H?.(30+Math.round(36*++a/r.length),"正在载入地形与道路"),O})));Promise.all([o.geometry,X1.geometry]).then(c0);let M1=o.catalog,O1=X1.catalog,z1=(Z,O)=>Z>=u.info.bounds[0]&&O>=u.info.bounds[1]&&Z<=u.info.bounds[2]&&O<=u.info.bounds[3],_1={...u,info:{...u.info,labels:[...u.info.labels,...T.info.labels]},height:(Z,O)=>z1(Z,O)?u.height(Z,O):T.height(Z,O),set:(Z,O)=>{u.set(Z,O),T.set(Z,O)}};for(let Z of i)if(!_.has(Z.id))_.set(Z.id,{...Z,campus:"thu"});for(let Z of x){let O=_.get(Z.id);_.set(Z.id,{...O,...Z,name:Z.guide?Z.name:O?.name||Z.name,aliases:[...new Set([...Z.aliases||[],Z.name,O?.name].filter(Boolean))]})}Z6(_),_.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let a1={...J6,...$6(M1)};M1.models=M1.models.filter((Z)=>!a1[Z.id]);for(let Z of Object.keys(a1))_.delete(Z);for(let[Z,O]of[[M1,u],[O1,T]])for(let y of Z.models){let Y1=O.info.offsets[y.id]??O.height(y.origin[0],y.origin[2]);y.origin[1]+=Y1,y.bounds[1]+=Y1,y.bounds[4]+=Y1}try{P=await B8(()=>new c1.WebGLRenderer({canvas:V,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(Z){throw Object.assign(Error("WebGL initialization failed",{cause:Z}),{code:"graphics"})}t5(P.getContext());let s1=A&&new URLSearchParams(location.search).get("bake")==="1";if(s1)for(let Z of e8)Object.assign(P2(Z),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(s1)v3("high","override");P.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let W1=new c1.WebGLRenderTarget(1,1);l0((Z)=>{let O=P.getRenderTarget();P.setRenderTarget(W1);try{return P.compileAsync(Z,w,S)}finally{P.setRenderTarget(O)}});let S=new c1.Scene;S.background=new c1.Color(15197654);let w=new c1.OrthographicCamera(-100,100,100,-100,0.1,1e4),X=new e3(w,V);function C(Z){X.mouseButtons.LEFT=Z?c1.MOUSE.ROTATE:c1.MOUSE.PAN,X.mouseButtons.RIGHT=c1.MOUSE.ROTATE,J("pan-mode").setAttribute("aria-pressed",String(!Z)),J("rotate-mode").setAttribute("aria-pressed",String(Z));let O=A?"拖动平移":Z?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",y=A?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";B.setAttribute("aria-label",(A?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?y:O+"。滚轮缩放。")),$.querySelector(".hint").textContent=O+"　/　滚轮缩放　/　点击建筑定位"}J("pan-mode").onclick=()=>C(!1),J("rotate-mode").onclick=()=>C(!0),C(!1),X.minPolarAngle=M(25),X.maxPolarAngle=M(70),X.screenSpacePanning=!1,X.enableDamping=!1,X.rotateSpeed=0.65,X.zoomSpeed=1.05,X.zoomToCursor=!0;let g=new Map([...M1.models,...O1.models].map((Z)=>[Z.id,Z]));for(let Z of _.values()){let O=Z.members?.map((y)=>g.get(y)).filter(Boolean);if(O?.length)Z.bounds=[0,1,2].map((y)=>Math.min(...O.map((Y1)=>Y1.bounds[y]))).concat([3,4,5].map((y)=>Math.max(...O.map((Y1)=>Y1.bounds[y]))))}for(let Z of M1.models)if(!_.has(Z.id))_.set(Z.id,{id:Z.id,name:"未命名建筑 "+Z.id.split("/").pop(),district:"未命名建筑"});let s=new Intl.Collator("zh-CN",{numeric:!0}),K1=new Set(k.places.map((Z)=>Z.id)),n=new Map;for(let Z of[..._.values()].sort((O,y)=>s.compare(O.name,y.name))){let O=K1.has(Z.id)?"校园地标":Z.district||"建筑";if(!n.has(O)){let y=document.createElement("optgroup");y.label=O,n.set(O,y)}n.get(O).append(new Option(Z.name,Z.id))}if(n.has("校园地标"))N.append(n.get("校园地标"));for(let[Z,O]of n)if(Z!=="校园地标")N.append(O);let v=!1,p=null,t=0,J1,U1,E1="",b1=!1,q,f,m,l,e,I1,A1=J("place-card"),C1=(Z,O)=>[39.992-O/111034.48,116.304+Z/85403.82];function k1(Z){let O=_.get(Z),y=g.get(Z);if(y)return[y.origin[0],y.origin[2]];if(O?.bounds)return[(O.bounds[0]+O.bounds[3])/2,(O.bounds[2]+O.bounds[5])/2];if(O?.point)return O.point;let Y1=U2.anchor(O);return[Y1.x,Y1.z]}function R1(Z){let O=_.get(Z);if(!O){A1.hidden=!0;return}let y=O.campus==="thu"||(O.district||"").startsWith("清华")?"清华大学":"北京大学",Y1=K1.has(O.id)?"校园地标":O.district||"建筑";J("place-kicker").textContent=Y1.includes("清华")||Y1.includes("北大")||Y1==="校园地标"?Y1+" · "+y:y+" · "+Y1,J("place-name").textContent=O.name;let H1=X6(O.name,O.aliases),F1=O.heightNote?"高度 "+O.heightNote:H1.length?"又称 "+H1.join(" · "):"",T1=J("place-note");T1.textContent=F1,T1.hidden=!F1;let[D2,L2]=C1(...k1(Z));A1.dataset.coords=D2.toFixed(5)+", "+L2.toFixed(5);let K2=J("place-copy");K2.lastChild.textContent="复制坐标",K2.title=A1.dataset.coords,A1.hidden=!1}function N1(Z){if(Z===E1&&A1.hidden===!Z)return;if(E1=Z,N.value=Z,R1(Z),Z)f1(Z)}function L1(){try{let Z=JSON.parse(localStorage.getItem("campus-recent-places-v1")||"[]");return Array.isArray(Z)?Z.filter((O)=>typeof O==="string"):[]}catch{return[]}}function f1(Z){try{localStorage.setItem("campus-recent-places-v1",JSON.stringify([Z,...L1().filter((O)=>O!==Z)].slice(0,5)))}catch{}}J("place-close").onclick=()=>{N1(""),W2(),n1(),clearTimeout(U1),U1=setTimeout(w2,100)},J("place-locate").onclick=()=>{if(E1)D8(E1)},J("place-sun").onclick=()=>{let Z=J("env-button");if(Z.getAttribute("aria-expanded")!=="true")Z.click()},J("place-copy").onclick=async()=>{let Z=J("place-copy"),O=Z.lastChild;try{await navigator.clipboard.writeText(A1.dataset.coords),O.textContent="已复制"}catch{O.textContent=A1.dataset.coords}clearTimeout(Z._reset),Z._reset=setTimeout(()=>{O.textContent="复制坐标"},1800)},new ResizeObserver(()=>{$.style.setProperty("--place-card-h",(A1.hidden?0:A1.offsetHeight)+"px")}).observe(A1);let w1=new c1.Group;S.add(w1);let u1=b0(P),i1=B0(S,[...u.info.trees,...T.info.trees,...Q1.extraTrees||[],...Q1.streetTrees||[],...Q1.avenueTrees||[]],n1,_1.height,Q1.forms,()=>o1.invalidate(),x2.tier==="low"?new Set(Q1.streetTrees||[]):new Set,Q1.hedges||[]),o1=J5(S,P,i1,Q1,_1.height,n1,()=>{clearTimeout(U1),U1=setTimeout(w2,180)},J,U),P1={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(Z)=>l?.top(Z)},U2=D5(_,g,K1,_1,D8,J("pins"),V),p1=()=>200/w.zoom,Z1=z0(P,D1,n1),S1=e5({onLost(){if(delete V.dataset.ready,cancelAnimationFrame(t),t=0,Z1.stop(),x2.source!=="override"){let Z=e8.indexOf(x2.tier);if(Z>0)v3(e8[Z-1],"recovery")}j("context")},onRestored(){delete V.dataset.ready,u1.invalidate(),o1.invalidate(),n1()},onGiveUp:()=>j("graphics")});if(s1)window.__bake={look:(Z,O,y)=>S2(new c1.Vector3(Z,0,O),45,30,y),ready:()=>b1&&Boolean(V.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:P,scene:S,camera:w,controls:X,env:o1,frames:u1,drawScene:(Z)=>r1(Z),render:()=>l2(),motion:(Z)=>{I2=Z}};for(let Z of["input","change"])$.addEventListener(Z,()=>u1.invalidate(),!0);function r1(Z){let O=p1(),y=O>900,{farDetail:Y1}=P2(),H1=y&&(Y1===0||O>1500&&Y1<2),F1=!H1?1:Y1===0&&O>1500?4:2;u.merge(y,F1),T.merge(y,F1),i1.coarse(H1),m?.setWide(y),I1?.setWide(y),q?.setWide(y),f?.setWide(y),o1.focus(X.target,w);let T1=O>=350;if(T1)q?.shadowPass(!0),f?.shadowPass(!0);try{o1.renderShadow()}finally{if(T1)q?.shadowPass(!1),f?.shadowPass(!1)}P.render(S,Z)}function B2(){if(b1&&v&&U()&&!t)t=requestAnimationFrame(l2)}let e1=0,Q2=[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")],$2=new Uint8Array(4096);function F2(){let Z=P.getContext();if(!Z||P.getRenderTarget())return;let O=V.getBoundingClientRect(),y=P.getPixelRatio();for(let Y1 of Q2){let H1=Y1.getBoundingClientRect();if(!H1.width||H1.bottom<O.top||H1.top>O.bottom||H1.right<O.left||H1.left>O.right)continue;let F1=Math.min(32,Math.max(1,Math.round(H1.width*y))),T1=Math.min(32,Math.max(1,Math.round(H1.height*y))),D2=Math.round((H1.left-O.left+H1.width/2)*y-F1/2),L2=Math.round((O.bottom-H1.bottom+H1.height/2)*y-T1/2);try{Z.readPixels(Math.max(0,D2),Math.max(0,L2),F1,T1,Z.RGBA,Z.UNSIGNED_BYTE,$2)}catch{return}let K2=0,X2=0,Z2=0;for(let r2=0;r2<F1*T1*4;r2+=16){let U8=($2[r2]*0.299+$2[r2+1]*0.587+$2[r2+2]*0.114)/255;K2+=U8,X2+=U8*U8,Z2++}let u2=K2/Z2,p2=Math.sqrt(Math.max(0,X2/Z2-u2*u2)),b2=u2<0.64&&(u2>0.1||p2>0.06);if(window.__orbit)(window.__orbit.chrome??={})[Y1.className.split(" ")[0]]={mean:+u2.toFixed(3),sd:+p2.toFixed(3),dense:b2};if(Y1.dataset.backdrop==="dense"!==b2)if(b2)Y1.dataset.backdrop="dense";else delete Y1.dataset.backdrop}}function n1(){u1.invalidate(),B2()}function l2(){if(t=0,!U())return;if(!S1.canDraw(P.getContext()))return;let Z=u.thematic,O=P2(),y=b1&&!s1&&x2.tier!=="low"&&Z.envPhysical.value&&Z.water.value&&Z.envIce.value<0.5&&p1()<850&&Z1.eligible(w)?1-c1.MathUtils.smoothstep(p1(),600,850):0,Y1=u1.capture(w,(K2)=>{_1.set("waterMask",!0),j1.envHeightMask.value=1;try{r1(K2)}finally{_1.set("waterMask",!1),j1.envHeightMask.value=0}},1,O.msaa,y>0),H1=performance.now();if(Z1.present(w,Y1,y),P1.center=X.target,U2.render(w,B,p1(),E1,P1),!I2&&H1-e1>280)e1=H1,F2();if(!V.dataset.ready)V.dataset.ready="true",I.textContent="",Q?.(!0),d0();if(P1.coordinates){let{x:K2,z:X2}=X.target,[Z2,u2,p2,b2]=T.info.bounds,r2=K2>=Z2&&K2<=p2&&X2>=u2&&X2<=b2;J("ground-readout").textContent=(116.304+K2/85403.82).toFixed(5)+"° E　"+(39.992-X2/111034.48).toFixed(5)+"° N"+(r2?"　地形约 "+(_1.height(K2,X2)+_1.info.datum).toFixed(1)+" m":"")}let F1=W(X.getAzimuthalAngle()),T1=90-W(X.getPolarAngle()),D2=W(Math.atan2(Math.sin(M(F1)),Math.sin(M(T1))*Math.cos(M(F1))));J("north").style.transform="rotate("+D2+"deg)";{let K2=J("angle"),X2=Math.round(T1)+"°";if(K2.value!==X2)K2.value=X2,K2.setAttribute("aria-label","俯角 "+X2),K2.title="俯角 "+X2+"（视线与地面的夹角）"}let L2=A?"":(0.12+0.88*c1.MathUtils.smoothstep(p1(),220,1500)).toFixed(2);if(D&&D.style.opacity!==L2)D.style.opacity=L2;V.dataset.azimuth=F1.toFixed(2),V.dataset.pitch=T1.toFixed(2),V.dataset.span=p1().toFixed(2)}let I2=!1,i2;function v2(){if(!b1||!v||!U()||J1)return;J1=setTimeout(()=>{if(J1=0,!U())return;w.updateMatrixWorld();let Z=p1()/Math.max(1,G.clientHeight),O=(G.clientWidth+G.clientHeight)*Z;for(let y of[u,T])y.detail(Z,X.target,O);m?.detail(Z),q?.update(w,G,p1(),E1),f?.update(w,G,p1(),E1),l?.update(w,G,p1()),i1.update(X.target,p1(),{azimuth:X.getAzimuthalAngle(),pitch:Math.PI/2-X.getPolarAngle()}),e?.update(X.target,p1())},I2?150:85)}function w2(){if(!U())return;let Z=new URLSearchParams;if(o1.write(Z),E1)Z.set("place",E1);if(x2.source==="override")Z.set("quality",x2.tier);Z.set("at",[X.target.x,X.target.y,X.target.z].map((y)=>y.toFixed(1)).join(",")),Z.set("orbit",[W(X.getAzimuthalAngle()),90-W(X.getPolarAngle()),p1()].map((y)=>y.toFixed(1)).join(",")),history.replaceState(null,"","#"+Z),K?.();let O=J("pixel-link");if(O.setAttribute("data-camera-link",""),O.href="index.html?pixel=1#"+Z,J("atlas-link").href="pixel.html#"+Z,A)$.querySelector("nav [data-resume=orbit]").href="index.html#"+Z}function W2(){if(p)p=null,i1.cut(null)}function R2(){if(p&&(E1!==p.id||p1()>320||Math.hypot(X.target.x-p.tx,X.target.z-p.tz)>45))W2();g0(w,X,T.info.bounds),B2(),v2(),clearTimeout(U1),U1=setTimeout(w2,220)}X.addEventListener("change",R2);function S2(Z,O,y,Y1,H1=20){X.maxPolarAngle=M(90-H1);let F1=M(A?45:O),T1=M(A?30:Y(y,H1,65)),D2=3600;X.target.copy(Z),w.position.set(Z.x+D2*Math.sin(F1)*Math.cos(T1),Z.y+D2*Math.sin(T1),Z.z+D2*Math.cos(F1)*Math.cos(T1)),w.zoom=Y(200/Y1,X.minZoom,X.maxZoom),w.updateProjectionMatrix(),X.update(),R2()}let Y3=new c1.Vector2;function j8(){if(!U())return;let{clientWidth:Z,clientHeight:O}=G,y=Z/O;w.left=-100*y,w.right=100*y,w.top=100,w.bottom=-100,X.minZoom=200/Math.max(5700,6000/y),X.maxZoom=50;let Y1=P2(),H1=A?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,Y1.maxDpr,Math.sqrt(Y1.pixelBudget/(Z*O)));V.style.imageRendering=A?"pixelated":"auto";let F1=P.getSize(Y3);if(P.getPixelRatio()!==H1||F1.x!==Z||F1.y!==O)P.setPixelRatio(H1),P.setSize(Z,O,!1);u1.invalidate(),w.updateProjectionMatrix(),R2()}X.addEventListener("start",()=>{if(clearTimeout(i2),I2)return;I2=!0,$.classList.add("manipulating"),l?.motion(!0)}),X.addEventListener("end",()=>{clearTimeout(i2),i2=setTimeout(()=>{if(I2=!1,$.classList.remove("manipulating"),l?.motion(!1),!U())return;v2(),B2()},360)});let z8=null,k8=null,j2=null,O2=()=>{return z8??=[...u.info.trees,...T.info.trees,...Q1.extraTrees||[],...Q1.streetTrees||[],...Q1.avenueTrees||[]].map(([,Z,O,y])=>{let Y1=_1.height(Z,O);return[Z,O,Y1+8.3*y,Y1+2.6*y,3.4*y]}),k8??=d8.flatMap((Z)=>Z.replaces.map((O)=>g.get(O)).filter(Boolean).map((O)=>({id:O.id,bounds:O.bounds}))),{boxes:k8,trees:z8}},R8=null,f8=null;function l8(Z){if(R8)return R8[Z]||null;f8??=T2("data/building-fronts.json").then((O)=>{if(R8=O,j2&&E1===j2.id&&j2.view?.equals(w.position)&&w.zoom===j2.zoom)D8(j2.id)},()=>{R8={}});return}function f3(Z,O,y){if(!O||B.clientWidth>=B.clientHeight)return{};if(Z)return Z.roof?{roof:Z.roof,over:0,...Z.near?{least:Z.near}:{}}:{};return y<=W0+1?{roof:0.25,over:0.2}:{}}function D8(Z){if(Z==="thu/avenue"){B1("avenue");return}let O=_.get(Z),y=O?.bounds?O.members.map(($8)=>g.get($8)).filter(Boolean):null,Y1=g.get(Z)||(y?{bounds:O.bounds}:null);if(!O)return;N1(Z),j2=null,W2();let H1=d8.find(($8)=>$8.place===Z&&$8.at),F1,T1;if(Y1)T1=Y1.bounds,F1=y?new c1.Vector3((T1[0]+T1[3])/2,T1[1],(T1[2]+T1[5])/2):new c1.Vector3(...Y1.origin);else if(H1){let[$8,H8]=H1.at,P8=_1.height($8,H8),Z8=H1.radius;F1=new c1.Vector3($8,P8+1,H8),T1=[$8-Z8*0.7,P8,H8-Z8*0.7,$8+Z8*0.7,P8+Math.max(3,Math.min(10,Z8*0.6)),H8+Z8*0.7]}else F1=U2.anchor(O),T1=[F1.x-3,F1.y-0.5,F1.z-3,F1.x+3,F1.y+3,F1.z+3];let D2=Math.max(0.95,B.clientWidth/B.clientHeight),L2=Math.hypot(T1[3]-T1[0],T1[5]-T1[2]),K2=T1[4]-T1[1],X2=Math.max(22,1.24*L2/D2,1.2*(L2*0.48+K2*0.85));if(!Y1&&!H1)X2=Z==="relation/21716245"?320:135;let Z2=Q0(Z)||(y?.length?Q0(y[0].id):null);if(Z2?.phone&&B.clientWidth<B.clientHeight)Z2={...Z2,...Z2.phone};let u2=!Z2&&Y1&&!y?l8(Z):null,p2=Z2?Z2.azimuth:u2?u2[2]:Y1||H1?0:W(X.getAzimuthalAngle()),b2=Z2?Z2.tilt:Y1||H1?W0:Math.min(45,90-W(X.getPolarAngle())),r2=Z2?.look||Z2?.front||(u2?u2.slice(0,2):null);if(Z2)X2=Math.max(X2,30);if(Z2?.extent)X2=Z2.extent;let U8=F1;if((Y1||H1)&&!A){let $8=[q?.surfaces(),f?.surfaces()].filter(Boolean);j2=$8.length<2||u2===void 0?{id:Z}:null;let H8=d5({meshes:$8,...O2()},(T1[0]+T1[3])/2,(T1[2]+T1[5])/2,Math.min(260,Math.max(90,X2*1.6)),new Set([Z,...(y||[]).map((F8)=>F8.id)])),P8=!!(Z2||u2);if(!P8&&Y1)p2=(T1[3]-T1[0]>=T1[5]-T1[2]?[0,180]:[-90,90]).map((I8)=>[I8,X3(H8,T1,I8,b2,!1)+(I8===0||I8===-90?0:0.04)]).sort((I8,i8)=>I8[1]-i8[1])[0][0];let Z8=Z2?.tilt<g3,q8=Z8?{azimuth:p2,pitch:Math.max(N0,b2)}:l5(H8,T1,p2,Y(b2,g3,w3),{turn:!0,maxPitch:w3,turnLimit:Z2?30:P8?45:90,trees:!P8,entrance:r2});if(Math.abs(q8.azimuth-p2)>20)r2=null;p2=q8.azimuth,b2=q8.pitch;let Q8=V3(),o2=n5(T1,p2,b2,{entrance:r2,aspect:B.clientWidth/B.clientHeight,free:Q8.free,shift:(Q8.bottom-Q8.top)/2/Q8.height,extent:Z2?.extent||0,least:Z2?30:22,low:Z2?.low,wall:Z2?.wall,...f3(Z2,Y1&&!y,b2)});if(window.__orbit)window.__orbit.focus={id:Z,azimuth:p2,pitch:b2,...o2};X2=o2.extent,U8=new c1.Vector3(...o2.target);let s8=Z2?.look?Z2.front:o2.entrance;P1.focusPin=Z2?.front?{id:Z,pt:new c1.Vector3(s8[0],T1[4]+1.3,s8[1])}:null;let N3=X3(H8,T1,p2,b2,!0,o2.entrance);if(Z8||N3-X3(H8,T1,p2,b2,!1,o2.entrance)>0.05){let F8=M(p2);p={id:Z,x:o2.entrance[0],z:o2.entrance[1],dx:Math.sin(F8),dz:Math.cos(F8),r:Z8?Y(0.45*o2.extent*B.clientWidth/B.clientHeight,4,40):Y(0.3*o2.width,4,14),tx:o2.target[0],tz:o2.target[2],...Z8?{back:6}:{},length:Y((Z8?20:16)/Math.tan(M(b2)),25,Z8?80:60)},i1.cut(p)}}if(S2(U8,p2,b2,X2,Math.min(g3,b2)),j2)j2.view=w.position.clone(),j2.zoom=w.zoom}let B3=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],M3=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],y8=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],H3=()=>B.clientWidth<B.clientHeight||B.clientHeight<600;function V3(){let Z=B.getBoundingClientRect(),O=0,y=0;for(let Y1 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let H1=Y1.getBoundingClientRect();if(!H1.height||H1.bottom<Z.top||H1.top>Z.bottom)continue;if((H1.top+H1.bottom)/2-Z.top<Z.height/2){if(!Y1.matches(".location")||H3()&&H1.width>0.35*Z.width)O=Math.max(O,H1.bottom-Z.top)}else y=Math.max(y,Z.bottom-H1.top)}if(!A1.hidden){let Y1=A1.getBoundingClientRect(),H1=parseFloat(getComputedStyle(A1).translate.split(" ")[1])||0;if(Y1.height&&Y1.width>0.5*Z.width)y=Math.max(y,Z.bottom-(Y1.top-H1)+10)}return{height:Z.height,top:O,bottom:y,free:Y((Z.height-O-y)/Z.height,0.45,1)}}function F(Z,{pitch:O,from:y,to:Y1,prefer:H1,side:F1,cost:T1,depth:D2=1.06}){let L2=B.clientWidth/B.clientHeight,K2=M(O),X2=null,{height:Z2,top:u2,bottom:p2,free:b2}=V3();for(let q8=y;q8<=Y1;q8+=5){let Q8=M(q8),o2=[Math.sin(Q8)*Math.cos(K2),Math.sin(K2),Math.cos(Q8)*Math.cos(K2)],s8=[Math.cos(Q8),-Math.sin(Q8)],N3=[o2[1]*-Math.sin(Q8),o2[2]*Math.cos(Q8)-o2[0]*-Math.sin(Q8),-o2[1]*Math.cos(Q8)],F8=1/0,I8=-1/0,i8=1/0,E3=-1/0;for(let[P0,F0]of Z){let O0=P0*s8[0]+F0*s8[1],C0=P0*N3[0]+F0*N3[2];F8=Math.min(F8,O0),I8=Math.max(I8,O0),i8=Math.min(i8,C0),E3=Math.max(E3,C0)}let _0=Math.max((E3-i8)*D2/b2,(I8-F8)*F1/L2),L0=_0*(1+T1*Math.abs(q8-H1));if(!X2||L0<X2.cost)X2={a:q8,cost:L0,extent:_0,cx:(F8+I8)/2,cy:(i8+E3)/2,xs:s8,up:N3}}let{xs:r2,up:U8,cx:$8}=X2,H8=X2.cy+(u2-p2)/2/Z2*X2.extent,P8=r2[0]*U8[2]-r2[1]*U8[0],Z8=new c1.Vector3(($8*U8[2]-r2[1]*H8)/P8,0,(r2[0]*H8-$8*U8[0])/P8);S2(Z8,X2.a,O,X2.extent)}function b(){if(N1(""),H3()){F([...M3,...y8],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let Z=B.clientWidth/B.clientHeight;F(B3,{pitch:59,from:-40,to:50,prefer:10,side:Z<1?1.1:1.04,cost:Z<1?0.001:0.003})}function h(){let Z=new URLSearchParams(location.hash.slice(1)),O=a1[Z.get("place")]||Z.get("place"),y=a5(location.hash);if(y)v3(y,"override"),x2.source="override";if(Z.get("detail")==="lean"||Z.get("detail")==="full")r5(Z.get("detail")==="lean");o1.restore(Z);let Y1=Z.get("at")?.split(",").map(Number),H1=Z.get("orbit")?.split(",").map(Number);if(Y1?.length===3&&H1?.length===3&&[...Y1,...H1].every(Number.isFinite)&&H1[2]>0){N1(_.has(O)?O:""),S2(new c1.Vector3(Y(Y1[0],T.info.bounds[0],T.info.bounds[2]),Y(Y1[1],-10,100),Y(Y1[2],T.info.bounds[1],T.info.bounds[3])),H1[0],H1[1],H1[2],Y(H1[1],N0,20));return}if(Z.get("view")==="avenue"){B1("avenue");return}if(Z.get("view")==="thu"){B1("thu");return}if(Z.get("view")==="pku"){B1("pku");return}if(Z.get("view")==="all"){b();return}if(_.has(O)){D8(O);return}b()}function B1(Z){if(N1(""),Z==="all"){b();return}if(Z==="avenue"){S2(new c1.Vector3(575,0,-950),0,64,Math.max(3470,850*B.clientHeight/B.clientWidth));return}if(H3()){let O=B.clientWidth<B.clientHeight;if(Z==="thu")F(y8,{pitch:55,from:-25,to:25,prefer:10,side:O?0.92:1.06,cost:0.002});else F(M3,{pitch:O?60:55,from:-10,to:40,prefer:20,side:O?0.8:1.1,cost:0.002});return}if(Z==="thu")S2(new c1.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*B.clientHeight/B.clientWidth));else S2(new c1.Vector3(-130,0,0),38,53,Math.max(1680,2540*B.clientHeight/B.clientWidth))}J("campus-view").onchange=(Z)=>{B1(Z.target.value),Z.target.value=""},u.onChange(n1),T.onChange(n1),S.add(u.mesh,T.mesh);let q1=0;function y1(){if(q1++,H?.(q1===2?96:85,q1===2?"正在绘制首帧":"正在组装校园建筑"),q1===2){if(o1.invalidate(),b1=!0,j2&&E1===j2.id&&j2.view?.equals(w.position)&&w.zoom===j2.zoom)D8(j2.id)}v2(),n1()}if(q=V0(w1,o,n1,y1,j,u.thematic,"art/3d/",U,(Z)=>_.get(Z)?.name),f=V0(w1,X1,n1,y1,j,T.thematic,"art/tsinghua/",U,(Z)=>_.get(Z)?.name),l=v5(w1,[{campus:"pku",models:M1.models,architecture:q},{campus:"thu",models:O1.models,architecture:f}],_1.height,n1,()=>o1.invalidate()),e=i5(S,[{campus:"pku",architecture:q},{campus:"thu",architecture:f}],_1.height,n1),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:q,thuArchitecture:f,landmarks:l,streetLife:e,scene:S,camera:w};m=W5(S,u,n1,_1.height,G1);let x1=s0();I1=i0(S,T,x1,n1),Promise.allSettled([G1.heavy,x1,i1.loaded]).then(m0);let M2,d1=new Promise((Z)=>{M2=Z});Promise.all([_3,d1]).then(()=>{let Z=[q,f].filter((O)=>O.inView(w)).map((O)=>O.requestAppearance());return Promise.allSettled(Z)}).then(h0),H?.(74,"正在组装校园建筑");{let Z=new c1.WebGLRenderTarget(1,1);P.setRenderTarget(Z),P.compileAsync(S,w).catch(()=>{}).finally(()=>Z.dispose()),P.setRenderTarget(null)}let J2=J("zone-legend"),Y2=J("zone-list"),C2=[[u,m.data.districts],[T,T.info.districts]].flatMap(([Z,O])=>O.map((y,Y1)=>{let H1=[1,3,5].map((T1)=>parseInt(y.color.slice(T1,T1+2),16)/255);Z.thematic.zoneColors.value[Y1].set(...H1);let F1=document.createElement("button");return F1.type="button",F1.textContent=y.name,F1.style.setProperty("--zone",y.color),Y2.append(F1),F1.setAttribute("aria-pressed","false"),F1.onclick=()=>{Y2.querySelectorAll("button").forEach((Z2)=>Z2.setAttribute("aria-pressed",String(Z2===F1))),u.set("activeZone",-1),T.set("activeZone",-1),Z.set("activeZone",Y1+1),N1("");let[T1,D2,L2,K2]=y.bounds,X2=new c1.Vector3((T1+L2)/2,_1.height(...y.center),(D2+K2)/2);S2(X2,0,64,Math.max((L2-T1)*B.clientHeight/B.clientWidth,K2-D2)*1.28+35)},{name:y.name,pt:new c1.Vector3(y.center[0],_1.height(...y.center)+2,y.center[1])}}));function H2(){_1.set("activeZone",0),Y2.querySelectorAll("button").forEach((Z)=>Z.setAttribute("aria-pressed","false")),b()}J("drive-arrows").onchange=(Z)=>{m.guide.visible=Z.target.checked,I1.guide.visible=Z.target.checked,n1()},J("zone-all").onclick=H2,J("districts").onchange=(Z)=>{let O=Z.target.checked;if(J2.hidden=!O,_1.set("districtView",O),P1.zones=O?C2:null,O)H2();t1(),n1()};let G8=new c1.BufferGeometry,g2=[];for(let[Z,O]of c.points)g2.push(Z,_1.height(Z,O)+0.15,O);G8.setAttribute("position",new c1.Float32BufferAttribute(g2,3));let f2=new c1.Points(G8,new c1.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));f2.visible=!1,f2.renderOrder=3,S.add(f2),new ResizeObserver(()=>{L(),j8()}).observe(B),d2(()=>{j8(),v2(),n1()});function y2(Z,O=0){S2(X.target.clone(),W(X.getAzimuthalAngle())+Z,90-W(X.getPolarAngle())+O,p1(),90-W(X.maxPolarAngle))}function _8(Z){w.zoom=Y(w.zoom*Z,X.minZoom,X.maxZoom),w.updateProjectionMatrix(),X.update(),R2()}N.onchange=()=>{let Z=N.value;if(J("find-place").value)J("find-place").value="",o8();Z?D8(Z):b()},J("fit").onclick=b,J("north").onclick=()=>y2(-W(X.getAzimuthalAngle())),J("plus").onclick=()=>_8(1.35),J("minus").onclick=()=>_8(0.7407407407407407),J("turn-left").onclick=()=>y2(-45),J("turn-right").onclick=()=>y2(45);let t2=J("map-layers"),n2=J("layers-button"),w8;function g1(Z){if(O3(t2,n2,Z),!Z)return;let O=_.get(E1),y=J("place-evidence");if(y.replaceChildren(),!O?.source)return;w8??=fetch("data/appearance-references.json").then((Y1)=>{if(!Y1.ok)throw Error(Y1.status);return Y1.json()}).catch(()=>{return w8=null,{}}),w8.then((Y1)=>{let H1=Y1[O.id];if(!H1||E1!==O.id||t2.hidden||!y.isConnected)return;let F1=document.createElement("p");if(F1.textContent=H1.note+" ",H1.url){let T1=document.createElement("a");T1.href=H1.url,T1.target="_blank",T1.rel="noreferrer",T1.textContent="复核资料",F1.append(T1)}y.querySelector("[data-appearance]")?.remove(),F1.dataset.appearance="",y.append(F1)}),y.append(document.createTextNode(O.name+(O.heightNote?" · "+O.heightNote:"")+"。"+(O.formNote||"")+" "));for(let[Y1,H1]of[[O.source,"位置来源"],[O.guide,O.heightNote?"标高依据":"校方导览"],[O.formSource,"立面资料"]]){if(!Y1||!/^https?:/.test(Y1))continue;let F1=document.createElement("a");F1.href=Y1,F1.target="_blank",F1.rel="noreferrer",F1.textContent=H1,y.append(F1," ")}}n2.onclick=()=>g1(n2.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(Z)=>{if(!t2.hidden&&!t2.contains(Z.target)&&!n2.contains(Z.target)&&!(F3()&&Z.target.closest("#orbit-canvas,#pins"))&&!Z.target.closest(".zoom,.orientation"))g1(!1)}),n2.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")g1(!1)}),t2.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")g1(!1),n2.focus()});function t1(){let Z=Number(J("basemap").value),O=Z===0,y=O&&!P1.contours;J("terrain-note").hidden=!P1.contours,P1.flat=!y,o1.physical(y&&!J("districts").checked&&!t2.querySelector("[data-layer=canopyHeights]").checked&&!t2.querySelector("[data-layer=compareWater]").checked),_1.set("baseline",Z),w1.visible=y;let Y1=t2.querySelector("[data-layer=roads]").checked;if(m.roads.visible=O&&Y1,I1.roads.visible=y&&Y1,m.sports.visible=O,I1.sports.visible=y,i1.group.visible=y&&J("trees").checked,J("trees").disabled=!y,J("outline-control").hidden=O,J("baseline-credit").hidden=O,J("raster-credit").hidden=O,J("raster-credit").textContent=Z===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",Z===3)J("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(Z===1)J("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(Z===2)J("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";n1()}J("source-photo").addEventListener("click",()=>{let{x:Z,z:O}=X.target,y=Math.max(55,Math.min(650,p1()*0.54)),Y1=[116.304+(Z-y)/85403.82,39.992-(O+y)/111034.48,116.304+(Z+y)/85403.82,39.992-(O-y)/111034.48],H1=new URLSearchParams({bbox:Y1.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});J("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+H1}),J("imagery-link").addEventListener("click",()=>{let{x:Z,z:O}=X.target,y=new URL("https://www.arcgis.com/apps/mapviewer/index.html");y.search=new URLSearchParams({basemap:"satellite",center:[116.304+Z/85403.82,39.992-O/111034.48].map((Y1)=>Y1.toFixed(6)).join(","),level:"18"}),J("imagery-link").href=y.href}),J("basemap").onchange=t1,J("outlines").onchange=(Z)=>{_1.set("outlines",Z.target.checked),n1()},J("trees").onchange=t1,J("name-density").onchange=(Z)=>{P1.density=Z.target.value,n1()},J("history-trees").onchange=(Z)=>{f2.visible=Z.target.checked,J("history-legend").hidden=!f2.visible,n1()},J("coordinates").onchange=(Z)=>{P1.coordinates=Z.target.checked,J("ground-readout").hidden=!Z.target.checked,J("map-centre").hidden=!Z.target.checked,n1()},J("laser-points").onchange=(Z)=>{P1.laser=Z.target.checked,n1()};for(let Z of t2.querySelectorAll("[data-layer]"))Z.onchange=()=>{let O=Z.dataset.layer;if(_1.set(O,Z.checked),O==="roads")m.roads.visible=Z.checked&&Number(J("basemap").value)===0,I1.roads.visible=m.roads.visible&&!P1.contours;if(O==="contours")P1.contours=Z.checked,J("height-legend").hidden=!Z.checked,t1();if(O==="canopyHeights"||O==="compareWater")t1();if(O==="canopyHeights")J("canopy-legend").hidden=!Z.checked;if(O==="compareWater")J("water-legend").hidden=!Z.checked;n1()};J("contour-step").onchange=(Z)=>{P1.interval=Number(Z.target.value),_1.set("interval",P1.interval),t2.querySelector("[data-layer=contours]").checked=!0,_1.set("contours",!0),P1.contours=!0,J("height-legend").hidden=!1,t1(),n1()};let E2=J("find-place"),e2=[...N.options].filter((Z)=>Z.value),L8=new Map(e2.map((Z)=>[Z.value,Z])),U3=(Z)=>!!d8.find((O)=>O.place===Z||O.replaces.includes(Z)||O.clip?.model===Z)||!!_.get(Z)?.members?.some((O)=>d8.some((y)=>y.replaces.includes(O))),Q6=K6(e2.map((Z)=>_.get(Z.value)||{id:Z.value,name:Z.textContent}),{landmark:U3,featured:(Z)=>K1.has(Z.id)||!!Z.major,locate:(Z)=>{let O=g.get(Z.id),y=O?O.origin:U2.anchor(Z);return O?[y[0],y[2]]:[y.x,y.z]}}),Y6=(Z,O,y)=>{let Y1=!1;for(let H1=0,F1=Z.length-1;H1<Z.length;F1=H1++){let[T1,D2]=Z[H1],[L2,K2]=Z[F1];if(D2>y!==K2>y&&O<(L2-T1)*(y-D2)/(K2-D2)+T1)Y1=!Y1}return Y1},B6=()=>{let{x:Z,z:O}=X.target;return{campus:Y6(y8,Z,O)?"thu":"pku",at:[Z,O]}},G0={thu:"清华",pku:"北大"},n8=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),z2=J("place-matches"),y3=new Map(e2.map((Z)=>[Z,Z.parentElement])),I3=!1;function U0(Z){if(!Z)return;if(E2.value="",z2.hidden=!0,o8(),D8(Z.value),E2.blur(),z2.contains(document.activeElement))B.focus({preventScroll:!0})}function o8(){let Z=E2.value.trim().toLowerCase(),O=B6(),y=Z?Q6(Z,O).map((H1)=>L8.get(H1.id)):e2,Y1=Z?[]:L1().map((H1)=>L8.get(H1)).filter(Boolean);if(!z2.hidden)z2.hidden=!Z&&!Y1.length;if((Z||Y1.length)&&document.activeElement===E2){z2.replaceChildren();let H1=new Map;if(!Z)H1.set("最近",Y1);for(let F1 of Z?y.slice(0,8):[]){let T1=_.get(F1.value)?.campus==="thu"?"thu":"pku",D2=y3.get(F1).label,L2=T1===O.campus||D2.includes(G0[T1])?D2:D2+" · "+G0[T1];if(!H1.has(L2))H1.set(L2,[]);H1.get(L2).push(F1)}for(let[F1,T1]of H1){let D2=document.createElement("div");D2.className="match-section",D2.setAttribute("role","presentation"),D2.textContent=F1,z2.append(D2);for(let L2 of T1){let K2=document.createElement("button");K2.type="button",K2.title=L2.textContent,K2.setAttribute("aria-label",L2.textContent+"，"+F1);let X2=document.createElement("i"),Z2=document.createElement("span"),u2=document.createElement("b");X2.className="match-glyph",X2.setAttribute("aria-hidden","true"),X2.innerHTML=k0(L2.textContent,y3.get(L2).label),u2.textContent=L2.textContent,Z2.append(u2),K2.append(X2,Z2),K2.onclick=()=>U0(L2),z2.append(K2)}}if(Z&&!y.length){let F1=document.createElement("p");F1.textContent="没有匹配的地点",z2.append(F1)}if(!n8.matches){let F1=E2.closest(".location");z2.style.top=F1.offsetTop+F1.offsetHeight+8+"px",z2.style.left=F1.offsetLeft+"px",z2.style.width=Math.max(F1.offsetWidth,340)+"px"}z2.hidden=!1}if(!n8.matches||I3){if(Z||I3){for(let H1 of n.values())H1.replaceChildren();for(let H1 of n8.matches?e2:y)y3.get(H1).append(H1)}I3=!!Z&&!n8.matches,N.options[0].textContent=Z&&!y.length?"没有匹配的地点":"浏览校园",N.value=I3?"":E1}return y[0]}function I0(){if(n8.matches&&document.activeElement===E2)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",I0),E2.onfocus=()=>{I0(),o8()},E2.oninput=o8,E2.onkeydown=(Z)=>{if(Z.isComposing)return;if(Z.key==="Enter")U0(o8()),Z.preventDefault();if(Z.key==="ArrowDown"&&!z2.hidden)Z.preventDefault(),z2.querySelector("button")?.focus();if(Z.key==="Escape")z2.hidden=!0,E2.blur()};let E0=(Z)=>{if(!z2.contains(Z.relatedTarget)&&Z.relatedTarget!==E2)z2.hidden=!0};E2.addEventListener("focusout",E0),z2.addEventListener("focusout",E0),z2.onkeydown=(Z)=>{if(Z.key==="Escape"){E2.focus(),z2.hidden=!0;return}if(Z.key==="ArrowDown"||Z.key==="ArrowUp"){Z.preventDefault();let O=[...z2.querySelectorAll("button")],y=O.indexOf(Z.target);(Z.key==="ArrowDown"?O[y+1]:O[y-1]||E2)?.focus()}},n8.addEventListener("change",()=>{z2.hidden=!0,o8()});let g8=null;V.addEventListener("pointerdown",(Z)=>{g8=Z.isPrimary&&Z.button===0&&!Z.shiftKey?[Z.clientX,Z.clientY]:null}),V.addEventListener("pointercancel",()=>g8=null),V.addEventListener("pointermove",(Z)=>{if(g8&&Math.hypot(g8[0]-Z.clientX,g8[1]-Z.clientY)>4)g8=null});function A0(Z,O){if(!b1||!w1.visible)return;let y=V.getBoundingClientRect();z.set((Z-y.left)/y.width*2-1,1-(O-y.top)/y.height*2),E.setFromCamera(z,w);let Y1=[q.pick(E),f.pick(E),l.pick(E)].filter(Boolean).sort((H1,F1)=>H1.distance-F1.distance)[0];if(Y1)D8(Y1.id)}V.addEventListener("pointerup",(Z)=>{if(g8)A0(Z.clientX,Z.clientY);g8=null});let M6=T0(V,{read:()=>({x:X.target.x,z:X.target.z,heading:W(X.getAzimuthalAngle()),pitch:90-W(X.getPolarAngle()),span:p1()}),apply:(Z)=>S2(new c1.Vector3(Z.x,X.target.y,Z.z),Z.heading,Z.pitch,Z.span),limits:()=>({min:200/X.maxZoom,max:200/X.minZoom}),fixed:()=>A,start:()=>X.dispatchEvent({type:"start"}),end:()=>X.dispatchEvent({type:"end"}),pick:A0});return window.addEventListener("keydown",(Z)=>{if(!U()||Z.target.closest?.("select,input,a,button")||Z.ctrlKey||Z.metaKey)return;switch(Z.key){case"ArrowLeft":y2(-10);break;case"ArrowRight":y2(10);break;case"ArrowUp":y2(0,5);break;case"ArrowDown":y2(0,-5);break;case"+":case"=":_8(1.25);break;case"-":_8(0.8);break;case"Home":b();break;default:return}Z.preventDefault()}),V.addEventListener("webglcontextlost",(Z)=>{Z.preventDefault(),S1.lose()}),V.addEventListener("webglcontextrestored",()=>S1.restore()),{resume(Z){let O=new URLSearchParams(location.search).get("pixel")==="1",y=O&&new URLSearchParams(location.search).get("panel")==="weather"&&(!v||Z);A=O,X.enableRotate=!A,$.classList.toggle("fixed-projection",A),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",A);for(let H1 of $.querySelectorAll("nav a"))if(H1.dataset.resume===(A?"pixel":"orbit"))H1.setAttribute("aria-current","page");else H1.removeAttribute("aria-current");if(A)C(!1);else C(J("rotate-mode").getAttribute("aria-pressed")==="true");if(J("north").disabled=A,A)document.title="云上校园 · 等距模式";if(o1.resume(),L(),j8(),!v)S2(new c1.Vector3,40,34,320),v=!0,Z=!0;if(Z)h();if(M2(),y&&J("env-panel").hidden)J("env-button").click();w2(),v2(),n1()},suspend(){if(M6.cancel(),o1.suspend(),u1.release(),Z1.release(),clearTimeout(i2),I2=!1,$.classList.remove("manipulating"),l?.motion(!1),clearTimeout(U1),clearTimeout(J1),J1=0,cancelAnimationFrame(t),t=0,g1(!1),J("env-button").getAttribute("aria-expanded")==="true")J("env-button").click()},flush:w2}}export{j9 as mountOrbit};
