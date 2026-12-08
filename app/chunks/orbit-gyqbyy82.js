import{a as z8,b as g0,c as J6,d as Z6,e as K6,f as X6,g as Q6}from"./app-mnbkwz3q.js";import{ja as g3,ka as Y8,la as O2,ma as $6}from"./app-50n7113s.js";import{na as l3,oa as J5,pa as W3,qa as c8,sa as m8,ta as n3}from"./app-9gjb1bpk.js";import{Ha as C3,Ia as K3,Ja as b2,Ka as L2,La as a5,Ma as y3,Na as c2,Oa as t5,Pa as e5,Ra as R3}from"./app-0ak5y1gc.js";import{pc as n}from"./app-rm4gx6y2.js";function q0($,K,Q,H,U){let J=Q.heading*Math.PI/180,I=Q.span/U,B=($-H/2)*I,D=(K-U/2)*I/Math.sin(Q.pitch*Math.PI/180);return[B*Math.cos(J)+D*Math.sin(J),D*Math.cos(J)-B*Math.sin(J)]}function T0([$,K]){let Q=K.x-$.x,H=K.y-$.y;return{x:($.x+K.x)/2,y:($.y+K.y)/2,distance:Math.max(1,Math.hypot(Q,H)),angle:Math.atan2(H,Q)}}function H6($,K,Q){if(Q)return"transform";let[H,U]=K.map((B,D)=>({x:B.x-$[D].x,y:B.y-$[D].y})),J=Math.hypot(H.x+U.x,H.y+U.y)/2,I=Math.hypot(H.x-U.x,H.y-U.y)/2;if(J>=5&&J>I*1.4&&H.x*U.x+H.y*U.y>0)return"orbit";if(I>=5)return"transform";return null}function V6($,K,Q,H,U,J,I,B){let D={...$},V=K[0],N=Q[0];if(Q.length===2){if(V=T0(K),N=T0(Q),H==="orbit")return D.heading-=(N.x-V.x)*0.3,D.pitch=Math.max(20,Math.min(65,$.pitch-(N.y-V.y)*0.22)),D;D.span=Math.min(B.max,Math.max(B.min,$.span*V.distance/N.distance));let W=N.angle-V.angle;if(!U)D.heading+=Math.atan2(Math.sin(W),Math.cos(W))*180/Math.PI}let Y=q0(V.x,V.y,$,J,I),M=q0(N.x,N.y,D,J,I);return D.x+=Y[0]-M[0],D.z+=Y[1]-M[1],D}function S0($,{read:K,apply:Q,limits:H,fixed:U,start:J,end:I,pick:B}){let D=new Map,V=[],N=[],Y=null,M=null,W=0,G=()=>Array.from(D.values());function L(){if(cancelAnimationFrame(W),W=0,!D.size||D.size>2)return;let T=G();if(T.every((z,c)=>z.x===V[c].x&&z.y===V[c].y))return;if(T.length===2){let z=H6(N,T,U());if(z)Y=z,N=T;if(!Y)return}if(T.length===1&&M)return;Q(V6(K(),V,T,Y,U(),$.clientWidth,$.clientHeight,H())),V=T}function A(){V=G(),N=V,Y=null}function k(T){let z=$.getBoundingClientRect();return{x:T.clientX-z.left,y:T.clientY-z.top}}function _(T){if(T.pointerType!=="touch")return;T.stopImmediatePropagation(),L();let z=k(T);if(M=D.size===0?z:null,!D.size)J();D.set(T.pointerId,z),$.setPointerCapture(T.pointerId),A()}function E(T){if(!D.has(T.pointerId))return;T.stopImmediatePropagation();let z=k(T);if(M&&Math.hypot(M.x-z.x,M.y-z.y)>4)M=null;if(D.set(T.pointerId,z),!W)W=requestAnimationFrame(L)}function j(T){if(!D.has(T.pointerId))return;if(T.stopImmediatePropagation(),T.type==="pointerup")E(T);else M=null;if(L(),D.delete(T.pointerId),A(),!D.size){if(I(),M)B(T.clientX,T.clientY)}M=null}function P(){cancelAnimationFrame(W),W=0,M=null;let T=[...D.keys()];D.clear(),A();for(let z of T)if($.hasPointerCapture(z))$.releasePointerCapture(z);if(T.length)I()}for(let[T,z]of Object.entries({pointerdown:_,pointermove:E,pointerup:j,pointercancel:j,lostpointercapture:j}))$.addEventListener(T,z,!0);return window.addEventListener("blur",P),{cancel:P}}import*as F2 from"three";import*as W2 from"three";var T1={envSun:{value:new W2.Vector3(0,1,0)},envBeam:{value:new W2.Vector3(1,1,1)},envSky:{value:new W2.Vector3(0.7,0.7,0.7)},envGround:{value:new W2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new W2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new W2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new W2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new W2.Vector4},envPhenology:{value:new W2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new W2.Vector3},envGlow:{value:new W2.Vector3},envFocus:{value:new W2.Vector3},envEye:{value:new W2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new W2.Matrix4},envTopInfo:{value:new W2.Vector4(640,200,0,0)},envHeightMask:{value:0}},N6=[0.085,0.16,0.33],W6=[0.05,0.06,0.07];function u3($,K){let Q=Math.max($,-3),H=1/(Math.sin(Q*Math.PI/180)+0.15*Math.pow(Q+3.885,-1.253));return N6.map((U,J)=>Math.exp(-(U+W6[J]*(1+4*K))*H))}var j0=($,K,Q)=>{return $=Math.min(1,Math.max(0,($-K)/(Q-K))),$*$*(3-2*$)},p3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function m3({alt:$,cloud:K,rain:Q,snow:H,haze:U,day:J,twilight:I,daylight:B}){let D=(l,b)=>Math.exp(-(((J-l)/b)**2)),V=D(205,60),N=D(15,50)+D(365,50),Y=0.08+0.1*V-0.03*N+0.6*U+0.15*Q,M=u3(60,Y),W=u3(Math.max($,-1),Y).map((l,b)=>(l/M[b])**0.6),G=u3(Math.max($,6),Y).map((l,b)=>(l/M[b])**0.6),L=p3(G),A=[1.42,0.88,0.47],k=1-j0($,-1,7),_=G.map((l,b)=>l/L*(1-k)+A[b]*k),E=j0($,-1,0.6),j=Math.max(p3(W),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),P=0.92+0.06*B,T=_.map((l)=>P*l*j*E*(1-K*0.94)),z=K*I*(0.3+0.08*B-0.07*Q+0.06*H),c=(0.72-0.14*B*(1-K))*(1-K)+K,r=[(0.46+0.1*I+0.3*B)*c+z,(0.55+0.09*I+0.255*B)*c+z*0.97,(0.69+0.03*I+0.22*B)*c+z*0.9],e=p3(r),i=Math.min(1,Y*0.9+U*0.6);r=r.map((l,b)=>l*(1-i)+e*[1.03,1,0.96][b]*i);let h=r.map((l,b)=>l*[0.7,0.66,0.56][b]+T[b]*0.16*[1,0.96,0.88][b]);return{beam:T,sky:r,ground:h}}function z0($,K,Q){let H=null,U=0,J=new W2.OrthographicCamera;J.layers.set(2);let I=new W2.Color(16777215);return{render(B,D,V){if(U!==V)H?.dispose(),H=new W2.WebGLRenderTarget(V,V,{minFilter:W2.NearestFilter,magFilter:W2.NearestFilter,generateMipmaps:!1}),U=V;let N=new W2.Box3().setFromPoints(D),Y=N.getCenter(new W2.Vector3);J.position.set(Y.x,N.max.y+10,Y.z),J.up.set(0,0,-1),J.lookAt(Y.x,N.min.y,Y.z),J.updateMatrixWorld();let M=Math.max(N.max.x-N.min.x,N.max.z-N.min.z);Object.assign(J,{left:-M/2,right:M/2,top:M/2,bottom:-M/2,near:1,far:N.max.y-N.min.y+20}),J.updateProjectionMatrix(),K.envTopMatrix.value.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),K.envTopInfo.value.set(M,J.far-J.near,0,0);let{background:W,overrideMaterial:G}=B,L=$.getRenderTarget();B.background=I,B.overrideMaterial=Q,$.setRenderTarget(H),$.render(B,J),$.setRenderTarget(L),B.overrideMaterial=G,B.background=W,K.envTop.value=H.texture},dispose(){H?.dispose(),K.envTop.value=null}}}var p2=`
#include <packing>
uniform sampler2D envShadow,envLampMap,envCityMap,envTop;
vec3 citySample(vec3 p){return texture2D(envCityMap,(p.xz-vec2(${z8[0]}.0,${z8[1]}.0))/vec2(${z8[2]-z8[0]}.0,${z8[3]-z8[1]}.0)).rgb;}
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
`;function k0($,K,Q){let H=new F2.Scene,U=new F2.Camera,J=new F2.Frustum,I=new F2.Matrix4,B=K.map(([E,j])=>new F2.Box3(new F2.Vector3(E,-12,j),new F2.Vector3(E+64,20,j+64))),D=matchMedia("(prefers-reduced-motion: reduce)"),V={...T1,frame:{value:null},crop:{value:new F2.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new F2.Matrix4},upUV:{value:new F2.Vector2}},N=new F2.Vector4,Y=new F2.ShaderMaterial({uniforms:V,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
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
      }`}),M=new F2.Mesh(new F2.PlaneGeometry(2,2),Y);M.frustumCulled=!1,H.add(M);let W,G;function L(){clearTimeout(W),cancelAnimationFrame(G)}function A(){if(document.hidden||!V.frame.value)return;if(V.seconds.value=performance.now()/1000,$.render(H,U),V.waves.value>0&&!D.matches)W=setTimeout(()=>{G=requestAnimationFrame(A)},40)}function k(E){return E.updateMatrixWorld(),J.setFromProjectionMatrix(I.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse)),B.some((j)=>J.intersectsBox(j))}function _(){if(L(),!document.hidden)Q()}return D.addEventListener("change",_),document.addEventListener("visibilitychange",_),{eligible(E){return!D.matches&&!document.hidden&&k(E)},present(E,j,P){L(),V.frame.value=j.texture,V.crop.value.copy(j.crop),V.waves.value=P,V.toWorld.value.multiplyMatrices(E.matrixWorld,E.projectionMatrixInverse),N.set(0,1,0,0).applyMatrix4(E.matrixWorldInverse).applyMatrix4(E.projectionMatrix),V.upUV.value.set(N.x*0.5,N.y*0.5),A()},stop:L,release(){L(),V.frame.value=null}}}var Q8=($)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+$+"</svg>",D6={gate:Q8('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6a3 3 0 0 1 6 0v6"/><path d="M3 20h18"/>'),library:Q8('<path d="M5 4.5h4.5a2.5 2.5 0 0 1 2.5 2.5v13a2 2 0 0 0-2-2H5z"/><path d="M19 4.5h-4.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h5z"/>'),water:Q8('<path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),food:Q8('<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.2 1.3-3.5 3.7-3.5 7v3H17"/>'),sport:Q8('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/><path d="M6 6c3 2.5 3 9.5 0 12M18 6c-3 2.5-3 9.5 0 12"/>'),home:Q8('<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'),monument:Q8('<path d="M10 3h4l1 13H9z"/><path d="M7 16h10v4H7z"/><path d="M5 20h14"/>'),garden:Q8('<path d="M12 21v-7"/><path d="M12 14c-4 0-6.5-2.8-6.5-6.5C9.5 7.5 12 10 12 14Z"/><path d="M12 14c4 0 6.5-2.8 6.5-6.5-4 0-6.5 2.5-6.5 6.5Z"/>'),hall:Q8('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>'),station:Q8('<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9.5 14h.01M14.5 14h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4"/>'),building:Q8('<path d="M5 20.5V5.5l7-2v17M12 7.5l7 2v11"/><path d="M8 8h1M8 11h1M8 14h1M15 12h1M15 15h1"/><path d="M3 20.5h18"/>'),road:Q8('<path d="M8 3.5 5 20.5M16 3.5l3 17"/><path d="M12 4v2.5M12 10.5v3M12 17.5v3"/>'),pin:Q8('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>')},G6=[["station",/站|地铁|出口/],["road",/路$|街$|大道|道路|胡同/],["gate",/[东西南北]门|校门|门$/],["library",/图书馆|书馆|档案馆|书店/],["water",/湖|池|河|塘|泉|溪|水/],["food",/食堂|餐厅|饭|咖啡|面包|超市|小吃|美食/],["sport",/体育|运动|球场|操场|游泳|田径|健身|网球|篮球|足球/],["home",/宿舍|公寓|斋|学生.*楼|家属|住宅|楼群|园区|里$/],["monument",/像$|碑|塔|钟|亭|雕|石舫|华表|日晷/],["garden",/园$|花园|林|山|岛|草坪/],["hall",/讲堂|礼堂|剧院|博物馆|纪念馆|艺术馆|展览|音乐厅/],["building",/楼|馆|院|中心|所|厅|堂|室|部|系/]];function U6($="",K=""){for(let Q of[$,K])for(let[H,U]of G6)if(U.test(Q))return H;return"pin"}function w0($,K){return D6[U6($,K)]}function b0($,K,Q){let[H,U,J,I]=g0.bounds,B=360,D=K.getAzimuthalAngle(),V=K.getPolarAngle(),N=Math.sin(D),Y=Math.cos(D),M=Math.max(0.1,Math.cos(V)),W=Math.sin(V)/M,G=($.right-$.left)/($.top-$.bottom),L=G*Math.abs(Y)+Math.abs(N)/M,A=G*Math.abs(N)+Math.abs(Y)/M,k=Math.min((J-H-720)/L,(I-U-720)/A),_=Math.min(($.top-$.bottom)/$.zoom,k),E=K.target,j=(l,b,q)=>Math.max(b,Math.min(q,l));E.y=j(E.y,-10,100);let P=_*L/2,T=_*A/2,z=E.y*W*N,c=E.y*W*Y;E.x=j(E.x,Math.max(Q[0],H+360+P+z),Math.min(Q[2],J-360-P+z)),E.z=j(E.z,Math.max(Q[1],U+360+T+c),Math.min(Q[3],I-360-T+c));let r=_*0.65*W+500,e=Math.max(3600,r+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(e).add(E);let i=($.top-$.bottom)/_,h=e+r+400;if(Math.abs($.zoom-i)>0.0000000001||Math.abs($.far-h)>0.001)$.zoom=i,$.far=h,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as Z8 from"three";function x0($){let K=new Z8.OrthographicCamera,Q=new Z8.Matrix4,H=new Z8.Matrix4,U=new Z8.Vector2,J=new Z8.Vector4,I={texture:null,crop:J,drawn:!1},B=new Map,D=null,V="",N=!1,Y=!1,M=[0,0,0,0];function W(G){Q.copy(H).multiply(G.matrixWorld).multiply(G.projectionMatrixInverse);let L=Q.elements;J.set(L[0],L[5],(1+L[12]-L[0])/2,(1+L[13]-L[5])/2)}return{invalidate(){N=!1},get scissored(){return M[2]-M[0]<(D?.width||0)||M[3]-M[1]<(D?.height||0)},release(){for(let G of B.values())G.dispose();B.clear(),D=null,V="",I.texture=null,N=!1},capture(G,L,A=1,k=4,_=!1){if(G.updateMatrixWorld(),$.getDrawingBufferSize(U),A<1)U.set(Math.max(1,Math.round(U.x*A)),Math.max(1,Math.round(U.y*A)));k=Math.min(k,$.capabilities.maxSamples);let E=A+"/"+k;if(E!==V)V=E,N=!1,D=B.get(V)||null;I.drawn=!1;let j=0.87,P=U.x+2*Math.ceil(U.x*(1/j-1)/2),T=U.y+2*Math.ceil(U.y*(1/j-1)/2);if(!D){D=new Z8.WebGLRenderTarget(P,T,{minFilter:Z8.LinearFilter,magFilter:Z8.LinearFilter,generateMipmaps:!1,samples:k}),B.set(V,D);for(let[h,l]of B)if(B.size>2&&l!==D)l.dispose(),B.delete(h)}else if(D.width!==P||D.height!==T)D.setSize(P,T),N=!1;if(N)W(G);if(N)J.z=Math.round(J.z*P)/P,J.w=Math.round(J.w*T)/T;let z=J.z*P,c=J.w*T,r=z+J.x*P,e=_?T:c+J.y*T,i=16;if(!N||K.quaternion.angleTo(G.quaternion)>0.000001||Math.abs(J.x*P/U.x-1)>0.00001||Math.abs(J.y*T/U.y-1)>0.00001||z<M[0]+(_&&M[0]>0?i:0)-0.001||c<M[1]-0.001||r>M[2]-(_&&M[2]<P?i:0)+0.001||e>M[3]+0.001){K.copy(G),K.left*=P/U.x,K.right*=P/U.x,K.top*=T/U.y,K.bottom*=T/U.y,K.updateProjectionMatrix(),K.updateMatrixWorld(),H.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse);let h=(P-U.x)/2,l=(T-U.y)/2,b=Y;if(b)M.splice(0,4,Math.max(0,h-(_?i:0)),l,Math.min(P,h+U.x+(_?i:0)),_?T:l+U.y);else M.splice(0,4,0,0,P,T);let q=$.getRenderTarget();D.scissor.set(M[0],M[1],M[2]-M[0],M[3]-M[1]),D.scissorTest=b,$.setRenderTarget(D);try{L(K)}finally{D.scissorTest=!1,D.scissor.set(0,0,P,T),$.setRenderTarget(q)}N=!0,I.drawn=!0,W(G)}return Y=I.drawn,I.texture=D.texture,I}}}import*as z2 from"three";import*as f0 from"three";var v0={"art/3d/campus-first.bin.gz":{revision:"fef7eb6003a85723",scale:0.06,sha:"3f1eba0f8886b699",source:"art/3d/catalog.json",triangles:29177},"art/3d/geography-first.webp":{revision:"196b61d0c6010a53",sha:"5616a4f74312468a",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"eea088df6dbe413e",sha:"0cc3fa6020fd0118",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"728b6ab0cd5db4f4",sha:"aa4312e76a170ebc",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"333e2278e7405dc2",sha:"0cb1b29662bbbfe5",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"efbaf5ba8fd248d2",sha:"f39c41cf124ed50b",source:"art/tsinghua/terrain.dat"}};function l2($,K){let Q=globalThis.campusEarly,H=Q?.get($);if(H)return Q.delete($),H;return fetch($,K)}function c3($){let K=v0[$]?.revision;return K?$+"?v="+K:$}function $3($){let K=c3($);return globalThis.campusEarly?.has(K)?K:null}function L3(){let $;return{promise:new Promise((Q)=>{$=Q}),open:$}}var y0=L3(),h0=L3(),u0=L3(),P3=y0.promise,E8=h0.promise,E6=u0.promise;function p0(){h0.open()}var p8=E8.then(()=>b8()),m0=L3(),J3=m0.promise.then(()=>b8());function c0(){m0.open()}function d0(){y0.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function l0(){u0.open()}var b8=()=>E6.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)}));async function A6($,K=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...K&&{imageOrientation:"flipY"}})}catch{}let Q=URL.createObjectURL($);try{let H=new Image;return H.src=Q,await H.decode(),H}finally{URL.revokeObjectURL(Q)}}async function m2($,{priority:K,cache:Q,flipY:H=!1}={}){let U={...K&&{priority:K},...Q&&{cache:Q}},J=await(K||Q?fetch($,U):l2($));if(!J.ok)throw Error($+" "+J.status);let I=await A6(await J.blob(),H),B=new f0.Texture(I);return B.flipY=H&&!(globalThis.ImageBitmap&&I instanceof ImageBitmap),B.needsUpdate=!0,B}import*as e2 from"three";function F3($,K,Q,H){let U=Q.reduce((G,L)=>G+L.position.length/3,0),J=Object.fromEntries(Object.entries(H).map(([G,L])=>[G,new Float32Array(U*L)])),I=Object.fromEntries(Object.entries(J).map(([G,L])=>[G,new e2.BufferAttribute(L,H[G])])),B=()=>{let G=new e2.BufferGeometry;for(let[L,A]of Object.entries(I))G.setAttribute(L,A);return G},D=[],V=J.position,N=new e2.Vector3,Y=0;for(let G of Q){let L=G.position.length/3;for(let[E,j]of Object.entries(J))j.set(G[E],Y*H[E]);let A=B();A.setDrawRange(Y,L);let k=A.boundingBox=new e2.Box3;for(let E=Y;E<Y+L;E++)k.expandByPoint(N.fromArray(V,E*3));A.boundingSphere=k.getBoundingSphere(new e2.Sphere);let _=new e2.Mesh(A,K);$.add(_),D.push(_),Y+=L}let M=B();M.boundingBox=D.reduce((G,L)=>G.union(L.geometry.boundingBox),new e2.Box3),M.boundingSphere=M.boundingBox.getBoundingSphere(new e2.Sphere);let W=new e2.Mesh(M,K);return W.visible=!1,$.add(W),{setWide(G){if(W.visible===G)return;W.visible=G;for(let L of D)L.visible=!G}}}var d3=null;function n0($){d3=$}function C8($,K){if(!d3){K();return}let Q=!1,H=()=>{if(!Q)Q=!0,K()};d3($).then(H,H)}var V8=-1,O3=-0.5,o0=2.5;var i0="art/tsinghua/";async function N3($){return O2(i0+$+".json",{options:{cache:"no-cache"},fetcher:l2})}async function s0(){await E8;let[$,K,Q]=await Promise.all([O2(i0+"street-mesh.bin.gz",{read:"blob"}),N3("field-lines"),N3("oneway")]),H=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(H.length%7)throw Error("Incomplete regional pavement mesh");return{packed:H,lines:K,directions:Q}}function r0($,K,Q,H){let U=new z2.Group,J=new Map,I=null,B=!1,D=()=>new z2.BufferGeometry().setAttribute("position",new z2.Float32BufferAttribute([],3)),V=new z2.Mesh(D(),new z2.MeshBasicMaterial({color:14737102,side:z2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1})),N=new z2.Mesh(D(),new z2.MeshBasicMaterial({color:16772013,side:z2.DoubleSide}));N.visible=!1,U.add(N),$.add(U,V),Promise.all([Q,b8()]).then(([M])=>Y(M)).catch((M)=>console.error("Regional streets",M));function Y({packed:M,lines:W,directions:G}){let L=new z2.ShaderMaterial({uniforms:K.thematic,side:z2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${p2}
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
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});for(let _=0;_<M.length;_+=7){let E=M[_+6],j=Math.floor(M[_]/24000)+","+Math.floor(M[_+1]/24000);if(!J.has(j))J.set(j,{pos:[],kind:[]});let P=J.get(j);for(let T=0;T<3;T++){let z=M[_+T*2]/100,c=M[_+T*2+1]/100,r=E===1?0.19:E===2?0.11:E===3?0.13:0.23+(E-4)*0.035;P.pos.push(z,K.height(z,c)+r,c),P.kind.push(E)}}if(J.size)I=F3(U,L,[...J.values()].map((_)=>({position:_.pos,roadType:_.kind})),{position:3,roadType:1}),I.setWide(B),U.traverse((_)=>{if(_.isMesh)_.renderOrder=O3});let A=[];for(let _ of W)for(let E=1;E<_.length;E++){let e=function(i,h){let l=j[0]+(P[0]-j[0])*i+z*h,b=j[1]+(P[1]-j[1])*i+c*h;return[l,K.height(l,b)+0.06,b]},j=_[E-1],P=_[E],T=Math.hypot(P[0]-j[0],P[1]-j[1]);if(T<0.01)continue;let z=(P[1]-j[1])*0.09/T,c=(j[0]-P[0])*0.09/T,r=Math.ceil(T/3);for(let i=0;i<r;i++){let h=i/r,l=(i+1)/r;for(let b of[e(h,-1),e(l,-1),e(l,1),e(h,-1),e(l,1),e(h,1)])A.push(...b)}}V.geometry.dispose(),V.geometry=new z2.BufferGeometry,V.geometry.setAttribute("position",new z2.Float32BufferAttribute(A,3));let k=[];for(let[_,E,j,P]of G)for(let[T,z]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let c=_+T*j-z*P,r=E+T*P+z*j;k.push(c,K.height(c,r)+0.53,r)}N.geometry.dispose(),N.geometry=new z2.BufferGeometry,N.geometry.setAttribute("position",new z2.Float32BufferAttribute(k,3)),H()}return{roads:U,sports:V,guide:N,setWide(M){B=M,I?.setWide(M)}}}import*as i1 from"three";function _6($,K,Q,H,U){let J=document.createElement("canvas");J.width=J.height=$*2;let I=J.getContext("2d");if(!I)return"none";I.scale(2,2),I.lineCap="round";let B=Q==="rain"||Q==="mixed"||Q==="hail",D=B?K?14800:10500:K?22500:16500,V=Math.round($*$*H/D),N=Math.ceil(Math.sqrt(V)),Y=Math.ceil(V/N);for(let M=0;M<V;M++){let W=(M%N+0.09+Math.random()*0.82)*$/N,G=(Math.floor(M/N)+0.12+Math.random()*0.7)*$/Y,L=0.65+Math.random()*0.35;if(I.globalAlpha=L,I.beginPath(),Q==="rain"||B&&M%3!==0){let A=(K?10:6)*L;I.moveTo(W,G),I.lineTo(W+A*0.16,G+A),I.lineWidth=K?1.1:0.9,I.strokeStyle=K?"#eaf3f986":U?"#bdd6e85c":"#cbdce672",I.stroke()}else I.arc(W,G,(Q==="grains"||Q==="hail"?1.1:K?1.9:1.25)*L,0,2*Math.PI),I.fillStyle=K?"#fffef0ec":"#dfecf5bb",I.fill()}return"url("+J.toDataURL()+")"}function a0($,K){let Q=$.querySelector(".sky-wash"),H=matchMedia("(prefers-reduced-motion: reduce)"),U=new Map,J="clear",I=!1,B=!1,D=!0;function V(){let{particles:N,rain:Y,snow:M}=m8[J],W=D&&!I&&!document.hidden&&!H.matches&&N&&$.isConnected;if(W){let G=J+(B?"-night":"");if(K.dataset.tile!==G){if(!U.has(G))U.set(G,[331,463].map((k,_)=>_6(k,_===1,N,(N==="rain"?0.75:0.45)+3.6*Math.max(Y*Y,M*M),B)));let[L,A]=U.get(G);K.style.setProperty("--far-particles",L),K.style.setProperty("--near-particles",A),K.dataset.tile=G,K.dataset.weather=["rain","hail"].includes(N)?"rain":"snow",K.dataset.heavy=String(M>0.8)}}K.hidden=!W}return document.addEventListener("visibilitychange",V),H.addEventListener("change",V),{update(N,Y,M,W){J=N,B=Y<0.35,D=W,Q.hidden=!W;let G=m8[N],L=G.cloud>0.3||G.haze>0.7||G.snow>0.15||G.rain>0.25,A=(j,P,T)=>{return j=Math.min(1,Math.max(0,(j-P)/(T-P))),j*j*(3-2*j)},k=1-A(M,4,16),_=1-A(M,-4,0.5),E=1-A(M,-9,-4);Q.dataset.tone=L&&!B?G.snow>0.15?"snow":G.haze>0.7?"fog":G.rain>0.25?"rain":"cloud":"sky";for(let[j,P]of[["--golden",k],["--blue",_],["--night",L?1:E]])Q.style.setProperty(j,P.toFixed(3));V()},suspend(){I=!0,V()},resume(){I=!1,V()}}}var D2=i1.MathUtils.smoothstep,L6={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},P6=new i1.Vector3;function t0($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let K=Date.parse($+"T12:00:00Z");return Number.isFinite(K)&&new Date(K).toISOString().slice(0,10)===$}function e0($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var d8=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function F6($){let K=m3($),{alt:Q}=$,H=1+0.6*(1-D2(Q,2,12))*(1-D2(-Q,1.5,7));if(H>1){for(let M of["sky","ground"])K[M]=K[M].map((W)=>W*H);K.beam=K.beam.map((M)=>M*(1+(H-1)*0.5))}let U=D2(Q,3,14);if(U<=0)return $5(K,$);let J=m3({...$,alt:Math.max(Q,55),daylight:1}),I=d8(K.beam),B=d8(J.beam);if(I>0.0001&&B>0.0001)K.beam=K.beam.map((M,W)=>M+(J.beam[W]*I/B-M)*0.85*U);let D=(M)=>d8(M.beam)*Math.max(0,Math.sin(Q*Math.PI/180))+d8(M.sky),V=Math.max(0,Math.sin(55*Math.PI/180)),N=d8(J.beam)*V+d8(J.sky),Y=1+(Math.min(1.25,Math.max(1,Math.sqrt(N/Math.max(0.05,D(K)))))-1)*U;for(let M of["beam","sky","ground"])K[M]=K[M].map((W)=>W*Y);return $5(K,$)}var Z3=($,K,Q)=>$.map((H,U)=>H+(K[U]-H)*Q);function $5($,{alt:K,cloud:Q,rain:H,snow:U,haze:J}){let I=Math.max(0,1-Q*1.6)*Math.max(0,1-H*2)*Math.max(0,1-U*2)*(1-0.5*J),B=D2(K,-8,-3.5)*(1-D2(K,9,22))*I;if(B<=0)return $;let D=Math.min(1,Math.max(0,(K-0.5)/14)),V=[1,0.56+0.35*D,0.27+0.5*D**1.3],N=d8(V),Y=(1+0.32*D2(K,0,8))*D2(K,-1,3)*(1-Q*0.94),M=V.map((L)=>L/N*Y),W=Z3(Z3([0.32,0.42,0.64],[0.44,0.46,0.55],D2(K,-2.5,0.5)),[0.36,0.41,0.52],D2(K,1,6)),G=W.map((L,A)=>L*[0.66,0.63,0.55][A]+M[A]*0.2*[1,0.93,0.8][A]);return{beam:Z3($.beam,M,B),sky:Z3($.sky,W,B),ground:Z3($.ground,G,B)}}function O6({alt:$,cloud:K,rain:Q,snow:H,haze:U}){let J=Math.max(0,1-K*1.6)*Math.max(0,1-Q*2)*Math.max(0,1-H*2),I=D2($,-3.5,0.5)*(1-D2($,7,18))*J*(1+0.6*U);return Z3([1,0.55,0.3],[1,0.78,0.52],D2($,-2,10)).map((B)=>B*I*(0.1+0.06*(1-D2($,2,9))))}function Z5($,K,Q,H,U,J,I,B,D){let V=a0(B("view"),B("precipitation")),N=W3(),Y=N.date,M=N.minutes,W="clear",G=!0,L=!0,A=!0,k=null,_,E=null,j=0,P=!0,T=0,z=null,c=!1,r="campus-weather-beijing-v2";try{let Z1=JSON.parse(localStorage.getItem(r));if(Z1)z=n3(Z1)}catch{}let e=39.992,i=116.304,h="",l,b,q="",X1=-1,t=new i1.Color,Q1=new i1.Color(2898514),D1=new i1.Color(15197654),I1=new i1.Color(11197178),Y1=new i1.Color(14411241),F1=new i1.Color(13547952),j1=new i1.Color(14861988),E1=new i1.Color(4874902),a1=new i1.Color,Z2=()=>Math.min(L2().shadowSize,K.capabilities.maxTextureSize),B1=Z2(),S=new i1.WebGLRenderTarget(B1,B1,{minFilter:i1.NearestFilter,magFilter:i1.NearestFilter,generateMipmaps:!1}),w=new i1.OrthographicCamera;w.layers.set(2);let X=new i1.MeshDepthMaterial({depthPacking:i1.RGBADepthPacking,side:i1.DoubleSide}),C=z0(K,T1,X);c2(()=>{A=!0,J()});let g=new i1.Color(16777215),s=new i1.Vector3(760,0,-900),$1=new i1.DataTexture(new Uint8Array([255,255,255,255]),1,1);$1.needsUpdate=!0;let J1=B("view").querySelector(".sky-wash"),x,u=[],K1=[],o=0,A1=1,G1=!1,w1="",R,p=new i1.Vector3;for(let Z1 of[H.bounds[0],H.bounds[2]])for(let S1 of[H.bounds[1],H.bounds[3]])for(let l1 of[-20,150])u.push(new i1.Vector3(Z1,l1,S1));T1.envShadow.value=S.texture,T1.envMapSize.value=B1,c2(()=>{let Z1=Z2();if(Z1===S.width)return;S.setSize(Z1,Z1),T1.envMapSize.value=Z1,A=!0,J()});let m=null;function d(){m??=E8.then(()=>m2("art/environment/lamps.webp")).then((Z1)=>{Z1.format=i1.RedFormat,T1.envLampMap.value=Z1,J()},(Z1)=>{m=null,console.warn("Lamp map",Z1)})}let[a,U1,_1,k1]=H.bounds;T1.envLampBounds.value.set(a,U1,_1-a,k1-U1);let x1=new i1.BufferGeometry;x1.setAttribute("position",new i1.Float32BufferAttribute(H.lamps.flatMap(([Z1,S1])=>[Z1,U(Z1,S1)+5.2,S1]),3));let L1=new i1.Points(x1,new i1.ShaderMaterial({uniforms:T1,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.5+projectionMatrix[1][1]*220.,2.5,9.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.72,.44),vec3(1.,.94,.79),core),envDark*(1.-.72*smoothstep(350.,1800.,envSpan))*(.70*core+.26*glow));}"}));$.add(L1);function M1(){b=l3(Y,M,e,i);let Z1=Y+" "+e.toFixed(3)+" "+i.toFixed(3);if(Z1!==h)h=Z1,l=J5(Y,e,i),B("env-transit").textContent="太阳正午 "+c8(l[2])+"　高度 "+l3(Y,l[2],e,i).apparent.toFixed(1)+"°";let S1=b.apparent,l1=D2(S1,-8,5),H2=1-D2(S1,1,29),t1=m8[W],B2=E??t1.cloud,e1=t1.rain,C2=t1.snow,s1=t1.haze;if(k){let P2=D2(performance.now()-k.start,0,6000);if(B2=i1.MathUtils.lerp(k.from.x,B2,P2),e1=i1.MathUtils.lerp(k.from.y,e1,P2),C2=i1.MathUtils.lerp(k.from.z,C2,P2),s1=i1.MathUtils.lerp(k.from.w,s1,P2),clearTimeout(_),P2<1&&D()&&!document.hidden)_=setTimeout(M1,450);else k=null}if(P&&Number.isFinite(z?.bearing)&&Number.isFinite(z.wind)){let P2=z.bearing*Math.PI/180;T1.envWind.value.set(-Math.sin(P2),Math.cos(P2),z.wind)}else T1.envWind.value.set(0.86,0.51,2.5);let n2=D2(S1,4,35),R2=(Date.parse(Y+"T12:00Z")-Date.parse(Y.slice(0,4)+"-01-01T12:00Z"))/86400000+1,q2=R2>=355||R2<=46;T1.envIce.value=Number(q2||!P&&W==="heavySnow");let h2=F6({alt:S1,cloud:B2,rain:e1,snow:C2,haze:s1,day:R2,twilight:l1,daylight:n2});T1.envSun.value.fromArray(b.direction),T1.envBeam.value.fromArray(h2.beam),T1.envSky.value.fromArray(h2.sky),T1.envGround.value.fromArray(h2.ground),T1.envGlow.value.fromArray(O6({alt:S1,cloud:B2,rain:e1,snow:C2,haze:s1}));let T2=D2(S1,-6,-1.5)*(1-D2(S1,2,9))*(1-B2*0.82)*(1-s1*0.6);if(T1.envSky.value.x+=0.045*T2,T1.envSky.value.y+=0.012*T2,T1.envDark.value=1-D2(S1,-6,-0.5),T1.envDark.value>0.01)d();let a2=1-D2(S1,-9,-2);if(a2>0)for(let[P2,_8]of[["envSky",[0.6,0.62,0.66]],["envGround",[0.58,0.58,0.6]]])T1[P2].value.set(...T1[P2].value.toArray().map((o8,y8)=>o8*(1-(1-_8[y8])*a2)));V.update(W,l1,S1,L),B("view").parentElement.classList.toggle("night-ui",L&&S1<-1.5),T1.envWeather.value.set(B2,e1,C2,s1);let X2=(Date.parse(Y+"T12:00Z")-Date.parse(Y.slice(0,4)+"-01-01T12:00Z"))/86400000+1,x2=D2(X2,68,114)*(1-D2(X2,285,325)),q8=D2(X2,64,90)*(1-D2(X2,99,135)),f8=D2(X2,245,295)*(1-D2(X2,306,331));T1.envPhenology.value.set(x2,q8,f8,1-x2),Q.season(x2,X2),t.copy(Q1).lerp(I1,l1).lerp(F1,T2*0.53).lerp(Y1,B2*0.8*l1);let w8=Math.max(0,1-B2*1.6)*Math.max(0,1-e1*2)*Math.max(0,1-C2*2)*(1-0.5*s1);if(w8>0)a1.copy(Q1).lerp(E1,D2(S1,-9,-4)).lerp(j1,D2(S1,-4,0.5)).lerp(I1,D2(S1,8,22)).lerp(Y1,B2*0.8*l1),t.lerp(a1,w8);$.background=L?t:D1,T1.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),L1.visible=L&&T1.envDark.value>0.04,B("env-date-value").textContent=Y,B("env-time-value").textContent=c8(M),B("env-date").value=Y,B("env-time").value=c8(M),B("env-slider").value=M,B("env-weather").value=P?"auto":W;for(let P2 of document.querySelectorAll("#env-weather-chips button"))P2.setAttribute("aria-pressed",String(P2.dataset.value===(P?"auto":W)));B("env-slider").style.setProperty("--progress",M/1439*100+"%"),B("env-live").setAttribute("aria-pressed",String(G)),B("env-sun").textContent="太阳高度 "+b.apparent.toFixed(1)+"°　方位 "+b.azimuth.toFixed(1)+"°",B("env-events").textContent="日出 "+c8(l[0])+"　日落 "+c8(l[1]),B("env-shadow-length").textContent=S1>0?"平地上 10 米立杆影长约 "+(10/Math.tan(S1*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let T8=L?Math.min(1,0.6+0.4*l1):1;if(X1!==T8)X1=T8,$.traverse((P2)=>{if(P2.material?.isMeshBasicMaterial)P2.material.userData.dayColor??=P2.material.color.clone(),P2.material.color.copy(P2.material.userData.dayColor).multiplyScalar(T8**2)});let w2=[Y,M,Math.round(i*10),Math.round(e*10),x2,L].join("/");A=A||w2!==q,q=w2,J()}function v1(){let Z1=L&&b.apparent>0;T1.envShadowOn.value=Z1?1:0;let S1=L&&L2().ambientOcclusion&&K1.length>0&&o<=1280;if(T1.envAO.value=S1&&G1?A1:0,!A||!Z1&&!S1)return;if(A=!1,S1)C.render($,K1,1024),G1=!0,T1.envAO.value=A1;if(!Z1)return;p.copy(T1.envSun.value),w.position.copy(s).addScaledVector(T1.envSun.value,6200),w.lookAt(s),w.updateMatrixWorld();let l1=new i1.Box3().setFromPoints((K1.length?K1:u).map((C2)=>C2.clone().applyMatrix4(w.matrixWorldInverse)));Object.assign(w,{left:l1.min.x-2,right:l1.max.x+2,top:l1.max.y+2,bottom:l1.min.y-2,near:Math.max(0.1,-l1.max.z-5),far:-l1.min.z+5}),w.updateProjectionMatrix(),T1.envShadowMatrix.value.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),T1.envShadowTexel.value=(w.right-w.left)/S.width;let{background:H2,overrideMaterial:t1}=$,B2=K.getRenderTarget();$.background=g,$.overrideMaterial=X;let e1=Q.group;if(e1)e1.visible=!1;if(K.setRenderTarget(S),K.render($,w),e1)e1.visible=!0;$.overrideMaterial=t1,T1.envShadow.value=$1,Q.renderShadow?.(K,$,w),T1.envShadow.value=S.texture,K.setRenderTarget(B2),$.background=H2}function O1(){clearTimeout(_),k=null,j++,c=!1,E=null,B("env-report").replaceChildren(),B("weather-details").hidden=!0}function C1(){G=!1,M1(),I()}B("env-date").onchange=(Z1)=>{if(t0(Z1.target.value))Y=Z1.target.value;C1()},B("env-time").onchange=(Z1)=>{let S1=e0(Z1.target.value);if(S1!==null)M=S1;C1()},B("env-slider").oninput=(Z1)=>{M=Number(Z1.target.value),C1()},B("env-weather").onchange=(Z1)=>{if(O1(),P=Z1.target.value==="auto",P)T=0,J2();else W=Z1.target.value;M1(),I()},B("env-presets").onchange=(Z1)=>{if(Z1.target.value)Y=Y.slice(0,4)+"-"+L6[Z1.target.value],Z1.target.value="",C1()},B("env-live").onclick=()=>{if(G=!G,G)({date:Y,minutes:M}=W3());M1(),I()},B("env-noon").onclick=()=>{M=l[2],C1()},B("env-night").onclick=()=>{M=1260,C1()};function p1(Z1=""){let S1=B("env-report");if(!z){S1.textContent=Z1;return}W=z.key,E=z.cloud,B("weather-readings").replaceChildren(...z.measurements.flatMap(([t1,B2,e1])=>{let C2=document.createElement("dt"),s1=document.createElement("dd");return C2.textContent=t1,s1.textContent=B2+e1,[C2,s1]})),B("weather-details").hidden=!1;let H2=document.createElement("a");H2.href="https://open-meteo.com/en/docs",H2.target="_blank",H2.rel="noreferrer",H2.textContent="Open-Meteo",S1.replaceChildren(H2," · 校园网格 "+z.time.replace("T"," ")+" · "+z.label+" · "+z.temperature+" °C"+(Z1?" · "+Z1:""))}async function J2(){if(!P||!D()||document.hidden||c||Date.now()<T)return;c=!0;let Z1=++j;p1(z?"更新中":"正在读取校园网格天气…");try{let S1=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),l1=await fetch("https://api.open-meteo.com/v1/forecast?"+S1,{signal:AbortSignal.timeout(9000)});if(!l1.ok)throw Error("weather");let{current:H2}=await l1.json();if(Z1!==j)return;let t1=n3(H2);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(t1.key!==W||Math.abs(t1.cloud-(E??m8[W].cloud))>0.03))k={from:T1.envWeather.value.clone(),start:performance.now()};z=t1;try{localStorage.setItem(r,JSON.stringify(H2))}catch{}T=Date.now()+900000,p1(),M1()}catch{if(Z1!==j)return;T=Date.now()+120000,p1(z?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(Z1===j)c=!1}}B("env-grid").onclick=()=>{O1(),P=!0,T=0,J2(),M1(),I()};let y1=B("env-button"),r1=B("env-panel");function m1(Z1){R3(r1,y1,Z1)}y1.onclick=()=>m1(y1.getAttribute("aria-expanded")!=="true"),y1.addEventListener("keydown",(Z1)=>{if(Z1.key==="Escape")m1(!1)}),B("view").parentElement.addEventListener("pointerdown",(Z1)=>{if(!r1.hidden&&!r1.contains(Z1.target)&&!y1.contains(Z1.target)&&!(C3()&&Z1.target.closest("#orbit-canvas,#pins"))&&!Z1.target.closest(".zoom,.orientation"))m1(!1)}),r1.addEventListener("keydown",(Z1)=>{if(Z1.key==="Escape")m1(!1),y1.focus()});let h1=()=>{if(!D()||document.hidden)return;if(J2(),!G)return;let Z1=W3();if(Z1.date!==Y||Z1.minutes!==M)({date:Y,minutes:M}=Z1),M1()};return setInterval(h1,1e4),document.addEventListener("visibilitychange",h1),M1(),{renderShadow:v1,suspend(){V.suspend(),clearTimeout(_),k=null},resume(){V.resume()},invalidate(){A=!0,X1=-1,M1()},focus(Z1,S1){if(J1.dataset.tone==="sky"&&b.apparent<16&&b.apparent>-9){let T2=Math.atan2(S1.position.x-Z1.x,S1.position.z-Z1.z),a2=Math.cos(T2)*T1.envSun.value.x-Math.sin(T2)*T1.envSun.value.z,X2=Math.round(50+a2*64);if(X2!==x)x=X2,J1.style.setProperty("--sun-side",X2+"%")}let l1=(S1.right-S1.left)/S1.zoom,H2=(S1.top-S1.bottom)/S1.zoom;T1.envSpan.value=H2;let t1=1/Math.max(0.33,(S1.position.y-Z1.y)/S1.position.distanceTo(Z1)),B2=Math.max(l1,H2*t1)+Math.min(1100,150/Math.max(0.07,T1.envSun.value.y)),e1=[320,640,1280,2560].find((T2)=>T2>=B2),C2=Math.min(1,Math.max(0,Math.log(B2/400)/Math.log(3.2)));A1=1-C2*C2*(3-2*C2);let s1=e1?Math.round(Z1.x/(e1*0.75))*e1*0.75:0,n2=e1?Math.round(Z1.z/(e1*0.75))*e1*0.75:0,R2=[e1,s1,n2].join("/");if(R2!==w1){if(w1=R2,A=!0,G1=!1,K1.length=0,o=e1||0,e1)for(let T2 of[-e1,e1])for(let a2 of[-e1,e1])for(let X2 of[-20,150])K1.push(new i1.Vector3(s1+T2,X2,n2+a2))}T1.envFocus.value.copy(Z1),T1.envEye.value.copy(P6.subVectors(Z1,S1.position).normalize());let q2=39.992-Z1.z/111034.48,h2=116.304+Z1.x/85403.82;if(Math.max(Math.abs(q2-e),Math.abs(h2-i))>=0.0001)e=q2,i=h2,M1(),clearTimeout(R),R=setTimeout(()=>{if(L&&b.apparent>0&&p.angleTo(T1.envSun.value)>0.0004)A=!0,J()},180)},physical(Z1){L=Z1,T1.envPhysical.value=Number(Z1),A=!0,M1()},write(Z1){if(!G)Z1.set("date",Y),Z1.set("time",c8(M));if(!P)Z1.set("weather",W);if(!P&&E!==null)Z1.set("cloud",E)},restore(Z1){let S1=P;O1();let l1=Number(Z1.get("cloud"));if(Z1.has("cloud")&&Number.isFinite(l1)&&l1>=0&&l1<=1)E=l1;let H2=e0(Z1.get("time")),t1=t0(Z1.get("date"))?Z1.get("date"):null;if(G=H2===null&&!t1,{date:Y,minutes:M}=W3(),t1)Y=t1;if(H2!==null)M=H2;if(P=!Object.hasOwn(m8,Z1.get("weather")),W=P?z?.key||"clear":Z1.get("weather"),P){if(E=z?.cloud??null,!S1)T=0;p1(z?"":Date.now()<T?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),J2()}M1()}}}import*as d1 from"three";import*as o3 from"three";var K5=new Map;function q3($){let K=K5.get($);if(!K||K.retryAt&&Date.now()>=K.retryAt)K={retryAt:0},K.promise=m2("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((Q)=>{return Q.anisotropy=8,Q}).catch((Q)=>{throw K.retryAt=Date.now()+30000,Q}),K5.set($,K);return K.promise}var i3={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function X5(){T1.envTier.value=L2().surfaceDetail?K3.indexOf(b2.tier):0}X5();c2(X5);function Q5($=L2()){let K=$.textureSize>=1024;return{albedo:K?"materials-1k":"materials-preview",normal:K?"materials-normal-1k":null}}var C6=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],R6=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],Y5={materialInfo:{value:C6.map(($)=>new o3.Vector4(...$))},materialMean:{value:R6.map(($)=>new o3.Vector4(...$))}},B5=`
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
`;import*as u1 from"three";async function s3($="art/3d/"){let K=(S,w)=>O2($+S,{read:w,fetcher:l2}),Q=new u1.TextureLoader,H=["geography","sinolc"].map((S)=>$3($+S+"-first.webp")||$+S+".webp"),U=(S)=>Y8((w)=>m2(S,w?{cache:"reload"}:void 0)),[J,I,B,D,V,N,Y]=await Promise.all([K("geography.json","json"),O2(c3($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:l2}),...H.map(U),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((S)=>U($+S))]),M=new u1.DataTexture(new Uint8Array([0,0,0,255]),1,1);M.needsUpdate=!0;let W=()=>{},G=new Set;function L(S,w,X=!1){if(G.has(S))return;G.add(S),Q.load($+w,(C)=>{if(C.flipY=!1,C.generateMipmaps=!1,C.minFilter=u1.NearestFilter,C.magFilter=u1.NearestFilter,X)C.format=u1.RedFormat;C.needsUpdate=!0,l[S].value=C,W()},void 0,()=>G.delete(S))}let A=new Int16Array(I);if(A.length!==J.cols*J.rows)throw Error("Terrain dimensions");for(let S=1;S<J.cols;S++)A[S]+=A[S-1];for(let S=1,w=J.cols;S<J.rows;S++)for(let X=0;X<J.cols;X++,w++)A[w]+=A[w-J.cols]+(X?A[w-1]-A[w-J.cols-1]:0);let[k,_,E,j]=J.bounds,P=J.step;function T(S,w){let X=u1.MathUtils.clamp((S-k)/P,0,J.cols-1.00001),C=u1.MathUtils.clamp((w-_)/P,0,J.rows-1.00001),g=Math.floor(X),s=Math.floor(C),$1=s*J.cols+g,J1=X-g,x=C-s;if(J1+x<=1)return(A[$1]+(A[$1+1]-A[$1])*J1+(A[$1+J.cols]-A[$1])*x)/100;let u=$1+J.cols+1;return(A[u]+(A[u-1]-A[u])*(1-J1)+(A[u-J.cols]-A[u])*(1-x))/100}let z=new Float32Array(A.length*3);for(let S=0;S<J.rows;S++)for(let w=0;w<J.cols;w++){let X=S*J.cols+w;z[3*X]=k+P*w,z[3*X+1]=A[X]/100,z[3*X+2]=_+P*S}let c=new u1.BufferAttribute(z,3),r=new Int16Array(A.length*3);for(let S=0;S<J.rows;S++)for(let w=0;w<J.cols;w++){let X=S*J.cols+w,C=w>0?X-1:X,g=w<J.cols-1?X+1:X,s=S>0?X-J.cols:X,$1=S<J.rows-1?X+J.cols:X,J1=(A[C]-A[g])/(100*P*(g-C||1)),x=(A[s]-A[$1])/(100*P*(($1-s)/J.cols||1)),u=Math.hypot(J1,1,x);r[3*X]=Math.round(J1/u*32767),r[3*X+1]=Math.round(32767/u),r[3*X+2]=Math.round(x/u*32767)}let e=new u1.BufferAttribute(r,3,!0);for(let S of[D,V,N,Y])S.format=u1.RedFormat;for(let S of[B,D,V,N,Y])S.flipY=!1,S.generateMipmaps=!1,S.minFilter=u1.NearestFilter,S.magFilter=u1.NearestFilter,S.needsUpdate=!0;if(H.some((S)=>S.includes("-first.webp")))p8.then(()=>Promise.all(["geography","sinolc"].map((S)=>U($+S+".webp")))).then(([S,w])=>{w.format=u1.RedFormat;for(let X of[S,w])X.flipY=!1,X.generateMipmaps=!1,X.minFilter=u1.NearestFilter,X.magFilter=u1.NearestFilter,X.needsUpdate=!0;l.cover.value.dispose(),l.sino.value.dispose(),l.cover.value=S,l.sino.value=w,W()},(S)=>console.warn("Full class rasters",$,S));let i=!1,h=!1,l={...T1,lawnField:{value:M},lawnReady:{value:0},sportCover:{value:Y},sportGrain:{value:M},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:M},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new u1.Vector3(1,1,1))},sceneClass:{value:N},sino:{value:D},evidence:{value:V},compareWater:{value:!1},satellite:{value:M},baseline:{value:0},outlines:{value:!0},cover:{value:B},chm:{value:M},bounds:{value:new u1.Vector4(k,_,E-k,j-_)},base:{value:J.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1}},b=$==="art/tsinghua/"?{REGIONAL:1}:{},q=new u1.ShaderMaterial({uniforms:l,defines:b,vertexShader:`
    uniform vec4 bounds;varying vec3 ground,smoothNormal;varying vec2 mapUV;
    void main(){ground=position;smoothNormal=normal;mapUV=(position.xz-bounds.xy)/bounds.zw;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    ${p2}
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
    }`}),X1=new u1.Group,t=72,Q1=[],D1=new Uint32Array((J.cols-1)*(J.rows-1)*6),I1=0,Y1=new u1.BufferAttribute(D1,1);for(let S=0;S<J.rows-1;S+=t)for(let w=0;w<J.cols-1;w+=t){let X=Math.min(w+t,J.cols-1),C=Math.min(S+t,J.rows-1),g=I1,s=1/0,$1=-1/0;for(let u=S;u<=C;u++)for(let K1=w;K1<=X;K1++){let o=u*J.cols+K1;if(s=Math.min(s,A[o]),$1=Math.max($1,A[o]),u===C||K1===X)continue;D1[I1++]=o,D1[I1++]=o+J.cols,D1[I1++]=o+1,D1[I1++]=o+J.cols,D1[I1++]=o+J.cols+1,D1[I1++]=o+1}let J1=new u1.BufferGeometry;J1.setAttribute("position",c),J1.setAttribute("normal",e),J1.setIndex(Y1),J1.setDrawRange(g,I1-g),J1.boundingBox=new u1.Box3(new u1.Vector3(k+w*P,s/100,_+S*P),new u1.Vector3(k+X*P,$1/100,_+C*P)),J1.boundingSphere=J1.boundingBox.getBoundingSphere(new u1.Sphere);let x=new u1.Mesh(J1,q);Q1.push(x),X1.add(x)}let F1=new u1.ShaderMaterial({uniforms:l,defines:{...b,SOLID:1},vertexShader:q.vertexShader,fragmentShader:q.fragmentShader}),j1=[];for(let S=0;S<J.rows-1;S+=t)for(let w=0;w<J.cols-1;w+=t)j1.push([w,S,Math.min(w+t,J.cols-1),Math.min(S+t,J.rows-1)]);E8.then(()=>q6(B.image)).then((S)=>{if(!S)return;let w=j1.map(([C,g,s,$1])=>{let J1=Math.max(0,Math.floor(C/(J.cols-1)*S.width)-1),x=Math.min(S.width-1,Math.ceil(s/(J.cols-1)*S.width)+1),u=Math.max(0,Math.floor(g/(J.rows-1)*S.height)-1),K1=Math.min(S.height-1,Math.ceil($1/(J.rows-1)*S.height)+1);for(let o=u>>4;o<=K1>>4;o++)for(let A1=J1>>4;A1<=x>>4;A1++)if(!S.full[o*S.cols+A1])return!1;return!0});if(!w.some(Boolean))return;let X=new u1.Mesh(new u1.BufferGeometry,F1);X.geometry.setAttribute("position",new u1.Float32BufferAttribute(new Float32Array(9),3)),X.geometry.setAttribute("normal",new u1.Float32BufferAttribute(new Float32Array(9),3)),X.frustumCulled=!1,C8(X,()=>{X.geometry.dispose(),Q1.forEach((C,g)=>{if(w[g])C.material=F1}),W()})}).catch((S)=>console.warn("Ground coverage",S));let E1=new u1.BufferGeometry;E1.setAttribute("position",c),E1.setAttribute("normal",e),E1.setIndex(Y1),E1.boundingBox=Q1.reduce((S,w)=>S.union(w.geometry.boundingBox),new u1.Box3),E1.boundingSphere=E1.boundingBox.getBoundingSphere(new u1.Sphere);let a1=new u1.Mesh(E1,q);a1.visible=!1,X1.add(a1);let Z2=new Map;function B1(S){if(Z2.has(S))return Z2.get(S);let w=Math.ceil((J.cols-1)/S),X=Math.ceil((J.rows-1)/S),C=new Uint32Array(w*X*6),g=0;for(let $1=0;$1<J.rows-1;$1+=S)for(let J1=0;J1<J.cols-1;J1+=S){let x=Math.min(J1+S,J.cols-1),u=Math.min($1+S,J.rows-1),K1=$1*J.cols+J1,o=$1*J.cols+x,A1=u*J.cols+J1,G1=u*J.cols+x;C[g++]=K1,C[g++]=A1,C[g++]=o,C[g++]=A1,C[g++]=G1,C[g++]=o}let s=new u1.BufferAttribute(C.subarray(0,g),1);return Z2.set(S,s),s}return{mesh:X1,height:T,info:J,thematic:l,merge(S,w=1){let X=w===!0?2:w||1,C=X>1?B1(X):Y1;if(E1.index!==C)E1.setIndex(C);if(a1.visible===S)return;a1.visible=S;for(let g of Q1)g.visible=!S},detail(S,w,X){if(S<0.6&&!h)h=!0,Y8(()=>m2($+"lawn-field.webp",{priority:"low"})).then((C)=>{C.format=u1.RedFormat,C.generateMipmaps=!1,C.minFilter=u1.LinearFilter,C.magFilter=u1.LinearFilter,C.needsUpdate=!0,l.lawnField.value=C,l.lawnReady.value=1,W()}).catch(()=>{h=!1});if(S>=0.16||l.sportReady.value||i)return;if(!J.sportsBounds?.some(([C,g,s,$1])=>w.x+X>=C&&w.x-X<=s&&w.z+X>=g&&w.z-X<=$1))return;i=!0,q3("athletics-grain").then((C)=>{l.sportGrain.value=C,l.sportReady.value=1,W()}).catch(()=>{}).finally(()=>{i=!1})},onChange(S){W=S},set(S,w){if(S==="baseline"&&w===1)L("satellite","sentinel-rgb.webp");if(S==="canopyHeights"&&w)L("chm","canopy.png",!0);if((S==="contours"||S==="districtView")&&w)L("districtTex","districts.png");l[S].value=w}}}async function q6($){let K=$?.width,Q=$?.height;if(!K||!Q||typeof OffscreenCanvas!=="function")return null;let H=Math.ceil(K/16),U=Math.ceil(Q/16),J=new Uint8Array(H*U).fill(1),I=128,B=new OffscreenCanvas(K,I),D=B.getContext("2d",{willReadFrequently:!0});if(!D)return null;for(let V=0;V<Q;V+=I){let N=Math.min(I,Q-V);D.clearRect(0,0,K,I),D.drawImage($,0,V,K,N,0,0,K,N);let Y=D.getImageData(0,0,K,N).data;for(let M=0;M<N;M++){let W=(V+M>>4)*H,G=M*K*4;for(let L=0;L<K;L++)if(Y[G+L*4+3]<1)J[W+(L>>4)]=0}await new Promise((M)=>setTimeout(M,0))}return{width:K,height:Q,cols:H,full:J}}import*as I2 from"three";function M5($,K){let{band:Q,stroke:H,crossing:U,polygon:J,guideArrow:I}=K;for(let B of $){let A=function(_,E,j){if(!L.has(_))L.set(_,{type:E,points:[]});L.get(_).points.push(j)},k=function(_=new Set){for(let[E,j]of L)if(!_.has(E)){if(j.points.length>=2)H(j.type,j.points);L.delete(E)}},D=B.sections,V=B.axis==="x",N=B.name==="成府路",Y=(_,E)=>V?[_,E]:[E,_],M=(_)=>B.openings.some(([E,j])=>_>=E&&_<=j),W=(_,E,j)=>{let[P,T,z,c,r]=_;return Y(P,E<0?T+(z-T)*j:c+(r-c)*j)};for(let _ of B.links){let E=_.kind==="footway",j=_.kind==="cycleway";K.link(_.points,E?2.2:j?3.3:_.kind==="service"?4.2:6,E?"#b9b2a2":j?"#93958d":"#777a76",E?2:1)}let G=(_,E)=>B.shoulderOpenings[_].some(([j,P])=>E>=j&&E<=P),L=new Map;for(let _=0;_<D.length;_++){let r=function(e,i,h){c.add(e),A(e,i,h)},[E,j,P,T,z]=D[_];if(_){let[e,i,h,l,b]=D[_-1],q=(E+e)/2,X1=(t,Q1,D1,I1,Y1,F1,j1)=>Q(Y(e,t),Y(e,Q1),Y(E,D1),Y(E,I1),Y1,F1,j1);X1(i,b,z,j,"#757775",0.09,1);{if(!M(q)&&(l-h>0.45||T-P>0.45))X1(h,l,T,P,N?"#b5b2a5":"#9caa82",0.115,N?2:1);if(!V&&!G(1,q)){let t=(Q1)=>Q1<135?1.15+0.8*Math.max(0,(Q1+460)/595):2.1;X1(b,b+t(e),z+t(E),z,"#b8ad9c",0.074,2)}else if(N)for(let t of[-1,1]){if(G(t<0?0:1,q))continue;let Q1=t<0?i:b,D1=t<0?j:z;X1(Q1,Q1+t*1.5,D1+t*1.5,D1,"#a4a58a",0.092,1),X1(Q1+t*1.5,Q1+t*4.7,D1+t*4.7,D1+t*1.5,"#999a93",0.087,1)}}}if(M(E)){k();continue}let c=new Set;if(T-P<0.45)r("center","opposing",Y(E,(T+P)/2));for(let e of[-1,1]){let i=e<0?j:z;if(!G(e<0?0:1,E))r("edge"+e,"edge",Y(E,i-e*0.28));if(B.dividedRuns.some(([l,b,q])=>l===e&&E>=b&&E<=q)){let l=B.dividedLanes;for(let b=1;b<l;b++)r(e+"lane"+b,"lane",W(D[_],e,b/l))}else if(V)r("cycle"+e,"edge",Y(E,i-e*2.65));if(_%22===12){let l=(V?1:-1)*e;I(W(D[_],e,0.5),V?[l,0]:[0,l])}}k(c)}k();for(let _ of B.crossingStations){let E=D.findIndex((r)=>r[0]>=_);if(E<=0)continue;let j=D[E-1],P=D[E],T=(_-j[0])/(P[0]-j[0]),z=(r)=>j[r]+T*(P[r]-j[r]),c=z(3)-z(2)>1?[[z(1),z(2)],[z(3),z(4)]]:[[z(1),z(4)]];for(let[r,e]of c)U([Y(_,r+0.25),Y(_,e-0.25)],4);for(let r of[-1,1]){let e=(V?1:-1)*r,i=_-e*4.1,h=r<0?z(1):z(3),l=r<0?z(2):z(4);H("stop",[Y(i,h+0.25),Y(i,l-0.25)])}}if(!V){let _=D.find((z)=>z[0]>=144),E=D.find((z)=>z[0]>=168),j=(_[2]+_[3])/2,P=(E[2]+E[3])/2,T=(z)=>Y(_[0]+(E[0]-_[0])*z,j+(P-j)*z);for(let z=1;z<11;z++){let c=z/11,[r,e]=T(c),i=c*1.75;J([[r-i,e+0.85],[r+i,e-0.85],[r+i,e-0.55],[r-i,e+1.15]],"#e2decd",0.158)}}}}function H5($,K){let{stroke:Q,polygon:H,profile:U,atDistance:J,flat:I,quad:B,beam:D}=K;for(let V of $.edges)Q("seam",V);for(let V of $.observedEdges)Q("curbJoint",V);for(let V of $.parking)H(V.ring,"#96948b",0.074);for(let V of $.bikes)H(V.ring,"#b2aa9b",0.074);for(let V of $.parking)for(let N of V.rows)Q("parking",N);for(let V of $.bikes)for(let[N,Y]of V.rows){let M=I(...N,0.73),W=I(...Y,0.73);D(I(...N,0.07),M,0.052,"#827e72"),D(M,W,0.052,"#a29e92"),D(W,I(...Y,0.07),0.052,"#827e72")}for(let V of $.stairs){let N=U(V.points,1.25),Y=N.at(-1).d,M=V.count||Math.max(2,Math.round(Y/0.43)),W=(A,k)=>[-1,1].map((_)=>I(A.x+_*A.nx*V.width/2,A.z+_*A.nz*V.width/2,k)),G=W(N[0],0.085),L;for(let A=1;A<=M;A++){let k=W(J(N,A*Y/M),0.085),_=Math.max(...[...G,...k].map((j)=>j[1])),E=([j,,P],T)=>[j,T,P];if(B(E(G[0],_),E(G[1],_),E(k[1],_),E(k[0],_),A%2?"#b1aa97":"#b9b19e"),L!==void 0)B(E(G[0],L),E(G[1],L),E(G[1],_),E(G[0],_),"#948d7c");L=_,G=k}}for(let V of $.fixtures){let[N,Y]=V.p;if(V.type==="bollard"){D(I(N,Y,0.04),I(N,Y,0.85),0.18,"#787971");continue}let[M,W]=V.dir,G=(L,A,k)=>I(N+L*M-A*W,Y+L*W+A*M,k);if(D(G(-1.4,0,0),G(-1.4,0,2.4),0.08,"#827f73"),D(G(-1.4,0,1.8),G(-1.4,0,2.35),0.34,"#78968c"),V.bench)D(G(-0.8,0,0.48),G(0.8,0,0.48),0.31,"#928978");if(V.shelter){for(let L of[-1.6,1.6])D(G(L,0.5,0),G(L,0.5,2.35),0.09,"#83887f");B(G(-2,-0.8,2.38),G(2,-0.8,2.38),G(2,0.8,2.48),G(-2,0.8,2.48),"#9caca6")}}}var T3={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function V5($,K,Q=T3.crosswalk.depth,H){let{bar:U,gap:J}=T3.crosswalk,I=$.at(-1).d,B=Math.floor((I+J)/(U+J)),D=(I-(B-1)*(U+J))/2,V=[];for(let N=0;N<B;N++){let Y=K($,D+N*(U+J)),[M,W]=H||[Y.nx,Y.nz],G=Q/(2*Math.hypot(M,W));V.push([[-1,1].map((L)=>[Y.x+L*M*G,Y.z+L*W*G]),U])}return V}var T6={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function r3({center:$,direction:K,length:Q,movement:H}){let U=Math.hypot(...K),J=K[0]/U,I=K[1]/U;return T6[H].map(([B,D])=>[$[0]+Q*(D*J+B*I),$[1]+Q*(D*I-B*J)])}var x8="#eee9d9",S3="#c7c6b6",a3=new Map;function B8($){if(!a3.has($))a3.set($,[1,3,5].map((K)=>parseInt($.slice(K,K+2),16)/255));return a3.get($)}var N5="#6b6d6a",S6="#999791";async function W5(){let $=$3("art/environment/city-first.webp"),[K,Q,H]=await Promise.all([O2("art/3d/surfaces.json",{fetcher:l2}),O2("data/zhongguancun-avenue.json",{fetcher:l2}),Y8((I)=>m2($||"art/environment/city-preview.webp?v=16200",I?{cache:"reload"}:void 0))]);H.anisotropy=4,T1.envCityMap.value=H,H.userData.standIn=Boolean($);let U=(I)=>O2(I,{read:"blob"}).then((B)=>new Response(B.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),J=E8.then(()=>Promise.all([U("art/3d/paving.bin.gz"),U("art/3d/bridge-decks.bin.gz")])).then(([I,B])=>({packed:I,deckBuffer:B}));return{data:K,avenue:Q,context:H,heavy:J}}function D5($,K,Q,H,{data:U,avenue:J,context:I,heavy:B}){let D=I,{height:V}=K,N=new I2.Group,Y=new I2.Group,M=new I2.Group,W=new Map;$.add(N,Y),M.visible=!1,N.add(M);let[G,L,A,k]=z8,_=new I2.PlaneGeometry(A-G,k-L,180,150);_.rotateX(-Math.PI/2),_.translate((A+G)/2,0,(L+k)/2);let E=_.attributes.position;for(let b=0;b<E.count;b++)E.setY(b,H(E.getX(b),E.getZ(b))-0.7);let j=new I2.ShaderMaterial({uniforms:K.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}",fragmentShader:`${p2}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`}),P=new I2.Mesh(_,j);P.renderOrder=o0,$.add(P);let T=!1,z=0;if(D.userData.standIn)p8.then(()=>Y8(()=>m2("art/environment/city-preview.webp?v=16200"))).then((b)=>{if(b.anisotropy=4,T1.envCityMap.value===D)T1.envCityMap.value=b,Q();D.dispose(),D=b},(b)=>console.warn("City map",b));function c(b){let q=L2().textureSize>=1024?6:3;if(T||b>q||Date.now()<z)return;T=!0,J3.then(()=>m2("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((X1)=>{X1.anisotropy=4,T1.envCityMap.value=X1,D.dispose(),Q()},()=>{T=!1,z=Date.now()+30000})}let r=[],e=!1,h={data:U,roads:N,sports:Y,outer:P,guide:M,detail:c,setWide:(b)=>{e=b;for(let q of r)q.setWide(b)}};Promise.all([B,b8()]).then(([b])=>l(b)).catch((b)=>console.error("Campus surfaces",b));function l({packed:b,deckBuffer:q}){function X1(R,p,m,d,a,U1=0){let _1=R.id+":"+Math.floor(p[0]/175)+","+Math.floor(p[2]/175),k1=W.get(_1);if(!k1)k1={group:R,p:[],c:[],k:[]},W.set(_1,k1);k1.p.push(...p,...m,...d),k1.c.push(...a,...a,...a),k1.k.push(U1,U1,U1)}function t(R,p,m){return[R,V(R,p)+m,p]}function Q1(R,p,m,d,a,U1,_1=0){X1(R,p,m,d,U1,_1),X1(R,p,d,a,U1,_1)}let D1=new I2.ShaderMaterial({side:I2.DoubleSide,uniforms:K.thematic,vertexShader:`
    attribute vec3 tint;attribute float surface;varying vec3 ink,p;varying float k;
    void main(){p=position;ink=tint;k=surface;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`
    ${p2}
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
    }`});function I1(R,p=2.4){let m=[],d=0;for(let a=1;a<R.length;a++){let[U1,_1]=R[a-1],[k1,x1]=R[a],L1=k1-U1,M1=x1-_1,v1=Math.hypot(L1,M1);if(v1<0.003)continue;let O1=Math.ceil(v1/p);for(let C1=0;C1<O1;C1++)m.push([U1+L1*C1/O1,_1+M1*C1/O1,d+v1*C1/O1]);d+=v1}if(d)m.push([...R.at(-1),d]);return m.map(([a,U1,_1],k1)=>{let x1=m[Math.max(0,k1-1)],L1=m[Math.min(m.length-1,k1+1)],M1=L1[0]-x1[0],v1=L1[1]-x1[1],O1=Math.hypot(M1,v1)||1;return{x:a,z:U1,d:_1,nx:-v1/O1,nz:M1/O1}})}function Y1(R,p,m){let d=R.x+p*R.nx,a=R.z+p*R.nz;return[d,m===null?V(d,a):m,a]}function F1(R,p,m){let d={};for(let a of["x","z","nx","nz","d"])d[a]=R[a]+(p[a]-R[a])*m;return d}function j1(R,p,m,d,a,U1,_1=0,k1=null){let x1=B8(a);for(let L1=1;L1<p.length;L1++){let M1=p[L1-1],v1=p[L1];if(v1.d<=M1.d)continue;for(let O1=M1.d;O1<v1.d-0.00001;){let C1=k1?k1[0]+k1[1]:1,p1=O1-Math.floor((O1+0.0000001)/C1)*C1,J2=!k1||p1<k1[0]-0.0000001,y1=k1?Math.min(v1.d,O1-p1+(J2?k1[0]:C1)):v1.d;if(J2){let r1=F1(M1,v1,(O1-M1.d)/(v1.d-M1.d)),m1=F1(M1,v1,(y1-M1.d)/(v1.d-M1.d)),h1=[[r1,-1],[r1,1],[m1,1],[m1,-1]].map(([Z1,S1])=>{let l1=Y1(Z1,m+S1*d/2,null);return l1[1]+=U1,l1});Q1(R,...h1,x1,_1)}O1=y1}}}function E1(R,p,m,d,a){let U1=new I2.Vector3(...p),_1=new I2.Vector3(...m),k1=_1.clone().sub(U1).normalize(),x1=new I2.Vector3().crossVectors(k1,Math.abs(k1.y)>0.9?new I2.Vector3(1,0,0):new I2.Vector3(0,1,0)).normalize().multiplyScalar(d/2),L1=new I2.Vector3().crossVectors(k1,x1).normalize().multiplyScalar(d/2),M1=(p1)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([J2,y1])=>p1.clone().addScaledVector(x1,J2).addScaledVector(L1,y1).toArray()),v1=M1(U1),O1=M1(_1),C1=B8(a);for(let p1=0;p1<4;p1++)Q1(R,v1[p1],v1[(p1+1)%4],O1[(p1+1)%4],O1[p1],C1);Q1(R,...O1,C1)}let a1=new DataView(b);for(let R=0;R<a1.byteLength;R+=14){let p=a1.getUint16(R+12,!0),m=[0,4,8].map((d)=>t(a1.getInt16(R+d,!0)/16,a1.getInt16(R+d+2,!0)/16,0.032));X1(N,...m,B8(p===1?N5:p===4?"#a09b90":S6),p)}let Z2=new DataView(q);for(let R=0;R<Z2.byteLength;R+=40){if(Z2.getUint8(R+39))continue;let p=[0,12,24].map((m)=>[0,4,8].map((d)=>Z2.getFloat32(R+m+d,!0)));X1(N,...p,[36,37,38].map((m)=>Z2.getUint8(R+m)/255))}function B1(R,p){let m=1;while(m<R.length-1&&R[m].d<p)m++;let d=R[m-1],a=R[m];return F1(d,a,I2.MathUtils.clamp((p-d.d)/(a.d-d.d),0,1))}function S(R,p,m=0){let d=T3[R];j1(N,p,m,d.width,d.color||x8,d.lift??0.158,0,d.pattern)}function w(R,p,m){for(let[d,a]of V5(I1(R,1),B1,p,m))j1(N,I1(d,1),0,a,"#dedbcc",0.162)}function X(R,p,m){let d=I2.ShapeUtils.triangulateShape(R.map(([a,U1])=>new I2.Vector2(a,U1)),[]);for(let a of d)X1(N,...a.map((U1)=>t(...R[U1],m)),B8(p))}let C=J.sections,g=(R)=>J.openings.some(([p,m])=>R>=p&&R<=m);function s(R,p,m){return t(R,p,m)}function $1(R,p){if(p<C[0][0]||p>C.at(-1)[0])return!1;let m=Math.min(C.length-1,Math.round((p-C[0][0])/2));return R>=C[m][1]-0.45&&R<=C[m][3]+0.45}function J1(R,p){let m=R.findIndex((_1)=>_1[0]>=p);if(m<=0)return m===0?R[0]:R.at(-1);let d=R[m-1],a=R[m],U1=(p-d[0])/(a[0]-d[0]);return d.map((_1,k1)=>_1+(a[k1]-_1)*U1)}let x=J.junction.verges;for(let R=1;R<C.length;R++){let[p,m,,d]=C[R-1],[a,U1,,_1]=C[R];if(p<x[0][0]||a>x.at(-1)[0]||g((p+a)/2))continue;let[,k1,x1]=J1(x,p),[,L1,M1]=J1(x,a);for(let[v1,O1,C1,p1]of[[k1,m,U1,L1],[d,x1,M1,_1]])Q1(N,t(v1,p,0.052),t(O1,p,0.052),t(C1,a,0.052),t(p1,a,0.052),B8("#9a958b"),2)}for(let R of J.sides){let p=I1(R.points,1.7),m=R.kind==="footway",d=R.kind==="cycleway";j1(N,p,0,m?2.45:d?3.1:4.4,m?"#9c968c":d?"#878883":N5,0.067,m?2:1)}for(let R=1;R<C.length;R++){let[p,m,d,a]=C[R-1],[U1,_1,k1,x1]=C[R],L1=(M1,v1,O1,C1,p1,J2,y1)=>{let r1=Math.max(1,Math.ceil(Math.max(Math.abs(v1-M1),Math.abs(O1-C1))/2));for(let m1=0;m1<r1;m1++){let h1=m1/r1,Z1=(m1+1)/r1;Q1(N,s(M1+(v1-M1)*h1,p,p1),s(M1+(v1-M1)*Z1,p,p1),s(C1+(O1-C1)*Z1,U1,p1),s(C1+(O1-C1)*h1,U1,p1),B8(J2),y1)}};if(L1(m,d,k1,_1,0.09,"#767875",1),L1(d,a,x1,k1,0.09,"#777975",1),!g((p+U1)/2))L1(d-0.22,d+0.22,k1+0.22,k1-0.22,0.16,"#c2baa1",0),L1(m-0.16,m+0.1,_1+0.1,_1-0.16,0.12,"#a8a596",0),L1(a-0.1,a+0.16,x1+0.16,x1-0.1,0.12,"#a8a596",0);if(R%28===0&&!g(p))for(let[M1,v1]of[[(m+d)/2,1],[(d+a)/2,-1]]){let O1=(p1,J2)=>t(M1+J2,p+v1*p1,0.18),C1=B8("#afd6d9");Q1(M,O1(-1.9,-0.18),O1(-1.9,0.18),O1(0.3,0.18),O1(0.3,-0.18),C1),X1(M,O1(0.3,-0.72),O1(0.3,0.72),O1(2,0),C1)}}for(let R of J.markings)if(R.type==="crosswalk")w(R.points,R.depth,R.axis);else if(R.type==="arrow")X(r3(R),x8,0.16);else S(R.type,I1(R.points,1.4));let u={profile:I1,atDistance:B1,flat:t,crossing:w,polygon:X,link:(R,p,m,d)=>j1(N,I1(R,1.8),0,p,m,0.068,d),stroke:(R,p)=>S(R,I1(p,1.4)),beam:(R,p,m,d)=>E1(N,R,p,m,d),quad:(R,p,m,d,a)=>Q1(N,R,p,m,d,B8(a)),band:(R,p,m,d,a,U1,_1)=>{let k1=Math.max(1,Math.ceil(Math.max(Math.hypot(p[0]-R[0],p[1]-R[1]),Math.hypot(m[0]-d[0],m[1]-d[1]))/2)),x1=(L1,M1,v1)=>t(L1[0]+(M1[0]-L1[0])*v1/k1,L1[1]+(M1[1]-L1[1])*v1/k1,U1);for(let L1=0;L1<k1;L1++)Q1(N,x1(R,p,L1),x1(R,p,L1+1),x1(d,m,L1+1),x1(d,m,L1),B8(a),_1)},guideArrow:(R,p)=>{let m=r3({center:R,direction:p,length:3.6,movement:"through"}),d=I2.ShapeUtils.triangulateShape(m.map(([a,U1])=>new I2.Vector2(a,U1)),[]);for(let a of d)X1(M,...a.map((U1)=>t(...m[U1],0.18)),B8("#afd6d9"))}};M5(U.citySections,u),H5(U.campusStreets,u);function K1(R,p){return U.citySections.some((m)=>{let[d,a]=m.axis==="x"?[R,p]:[p,R];if(d<m.sections[0][0]||d>m.sections.at(-1)[0])return!1;let[,U1,,,_1]=J1(m.sections,d);return a>=U1-1&&a<=_1+1&&m.crossingStations.some((k1)=>Math.abs(k1-d)<9)})}for(let{p:R,axis:p,width:m}of U.crossings){let[d,a]=R,[U1,_1]=p,k1=-_1,x1=U1;if($1(d,a)||K1(d,a))continue;w([[d-k1*m/2,a-x1*m/2],[d+k1*m/2,a+x1*m/2]],3.3)}for(let R of U.imagePaint.filter((p)=>!$1(...p.points[0])))j1(N,I1(R.points),0,R.width,R.color,0.121);for(let[,R]of U.curbs){let p=I1(R,1);for(let m=1;m<p.length;m++){let d=p[m-1],a=p[m];E1(N,[d.x,V(d.x,d.z)+0.12,d.z],[a.x,V(a.x,a.z)+0.12,a.z],0.145,"#bab6a6")}}let o=[];for(let{p:R,axis:p,width:m}of U.signals){if(o.some((L1)=>Math.hypot(L1[0]-R[0],L1[1]-R[1])<9))continue;o.push(R);let[d,a]=p,U1=R[1]+d*(m/2+0.8),_1=R[0]-a*(m/2+0.8);if($1(...R)){let[,L1,,M1]=J1(C,U1);_1=a>0?L1-0.7:M1+0.7}let k1=V(_1,U1);E1(N,[_1,k1,U1],[_1,k1+4.5,U1],0.14,S3);let x1=[_1+a*2.8,k1+4.35,U1-d*2.8];E1(N,[_1,k1+4.35,U1],x1,0.13,S3),E1(N,[x1[0],x1[1]-0.72,x1[2]],x1,0.3,"#404845");for(let L1=0;L1<3;L1++){let M1=[x1[0]-d*0.17,x1[1]-0.13-0.23*L1,x1[2]-a*0.17];E1(N,M1,[M1[0]-d*0.05,M1[1],M1[2]-a*0.05],0.13,["#ad7465","#a79764","#688b75"][L1])}}let A1=new Map,G1=(R)=>R.join(",");for(let R of U.bridges.filter((p)=>p.part==="span")){let p=Math.max(...R.points.map(([m,d])=>V(m,d)))+5.15;for(let m of R.points)A1.set(G1(m),p)}for(let R of U.bridges){let p=R.part==="stairs",m=R.points,d=I1(m,p?0.38:1.4);if(!d.length)continue;let a=d.at(-1).d,U1=A1.get(G1(m[0]))??V(...m[0])+5.15,_1=V(...m.at(-1))+0.1,k1=Math.max(1,Math.round((U1-_1)/0.155)),x1=(M1)=>p?U1+(_1-U1)*Math.round(M1/a*k1)/k1:U1,L1=-10;for(let M1=0;M1<d.length;M1++){let v1=d[M1],O1=x1(v1.d);if(M1){let C1=d[M1-1],p1=x1(C1.d),J2=B8("#aea99b"),y1=R.width/2,r1=Y1(C1,-y1,p1),m1=Y1(C1,y1,p1),h1=Y1(v1,y1,p1),Z1=Y1(v1,-y1,p1);if(Q1(N,r1,m1,h1,Z1,J2),p&&p1!==O1)Q1(N,Z1,h1,Y1(v1,y1,O1),Y1(v1,-y1,O1),B8("#877f70"));for(let S1 of[-1,1]){let l1=S1*y1;Q1(N,Y1(C1,l1,p1),Y1(v1,l1,p1),Y1(v1,l1,O1-0.38),Y1(C1,l1,p1-0.38),B8("#837d70"));for(let H2 of[0.52,1.08])E1(N,Y1(C1,l1,p1+H2),Y1(v1,l1,O1+H2),0.078,S3)}}if(v1.d-L1>=2.05||M1===d.length-1){for(let C1 of[-1,1])E1(N,Y1(v1,C1*R.width/2,O1),Y1(v1,C1*R.width/2,O1+1.08),0.086,S3);L1=v1.d}}if(!p)for(let M1 of[d[0],d.at(-1)])E1(N,[M1.x,V(M1.x,M1.z),M1.z],[M1.x,U1-0.38,M1.z],0.6,"#959184")}for(let[R,p]of U.sportsPaint)j1(Y,I1(p,1.65),0,R,x8,0.082);for(let[R,p,m,d]of U.goals){let a=V((R[0]+p[0])/2,(R[1]+p[1])/2)+0.055,U1=(_1,k1,x1=0)=>[_1[0]-m[0]*x1,a+k1,_1[1]-m[1]*x1];for(let _1 of[R,p])E1(Y,U1(_1,0),U1(_1,d),0.1,x8),E1(Y,U1(_1,d),U1(_1,d*0.77,1.1),0.07,x8),E1(Y,U1(_1,d*0.77,1.1),U1(_1,0,1.5),0.07,x8);E1(Y,U1(R,d),U1(p,d),0.1,x8),E1(Y,U1(R,d*0.77,1.1),U1(p,d*0.77,1.1),0.07,x8)}let w1=new Map;for(let R of W.values()){if(!w1.has(R.group))w1.set(R.group,[]);w1.get(R.group).push({position:R.p,tint:R.c,surface:R.k})}for(let[R,p]of w1)r.push(F3(R,D1,p,{position:3,tint:3,surface:1}));for(let R of r)R.setWide(e);for(let R of[N,Y])R.traverse((p)=>{if(p.isMesh)p.renderOrder=O3});W.clear(),Q()}return h}import*as X3 from"three";function G5($,K,Q,H,U,J,I){let B=window.CAMPUS,D=[],V=new X3.Vector3,N=null;function Y(q){if(!I||q.button>0)return;N={id:q.currentTarget.dataset.id,x:q.clientX,y:q.clientY,pointer:q.pointerId},I.dispatchEvent(new PointerEvent("pointerdown",q)),q.preventDefault()}addEventListener("pointerup",(q)=>{if(!N||q.pointerId!==N.pointer)return;let{id:X1,x:t,y:Q1}=N;if(N=null,X1&&Math.hypot(q.clientX-t,q.clientY-Q1)<6)setTimeout(()=>U(X1))},!0),addEventListener("pointercancel",()=>{N=null});let M=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function W(q){let X1=K.get(q.id);if(X1){let Q1=q.campus==="thu"&&q.point;return new X3.Vector3(Q1?Q1[0]:X1.origin[0],X1.bounds[4]+1.3,Q1?Q1[1]:X1.origin[2])}let t=q.point;if(!t){let Q1=(q.x-B.screenOrigin[0])/2.1213203436,D1=(q.y-B.screenOrigin[1])/1.0606601718;t=[(Q1+D1)/2,(D1-Q1)/2]}return new X3.Vector3(t[0],H.height(...t)+0.5,t[1])}let G={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},L=Object.fromEntries(Object.entries(G).filter(([,q])=>q)),A=new Map;for(let q of $.values()){let X1=W(q);if(!Number.isFinite(X1.x)||!Number.isFinite(X1.z))continue;let t=M.indexOf(q.district);A.set(q.id,{id:q.id,name:q.name,short:L[q.id],district:q.district,pt:X1,rank:Q.has(q.id)||q.major?-1:t<0?6:t,known:!["未命名","待核","未核名","地图单体"].some((Q1)=>q.name.includes(Q1)),source:q.source,title:[q.name,...q.aliases||[]].join(" · ")})}let k=new Map,_=new Map,E=(q,X1)=>Math.floor(q/30)+","+Math.floor(X1/30);for(let q of A.values()){let X1=E(q.pt.x,q.pt.z);if(!_.has(X1))_.set(X1,[]);_.get(X1).push(q)}for(let q of A.values()){let X1=Math.floor(q.pt.x/30),t=Math.floor(q.pt.z/30);for(let Q1=-1;Q1<=1;Q1++)for(let D1=-1;D1<=1;D1++)for(let I1 of _.get(X1+Q1+","+(t+D1))||[]){if(I1===q||q.name.length<2||I1.name.length<2||!(q.name.includes(I1.name)||I1.name.includes(q.name)))continue;if((q.pt.x-I1.pt.x)**2+(q.pt.z-I1.pt.z)**2>900)continue;if(!k.has(q.id))k.set(q.id,[]);k.get(q.id).push(I1.id)}}let j=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],P=[...A.values()].sort((q,X1)=>q.rank-X1.rank),T=j.map(([q,X1])=>A.has(q)?{...A.get(q),name:X1||A.get(q).name,priority:!0}:null).filter(Boolean),z=new Set(T.map((q)=>q.id)),c=P.filter((q)=>$.get(q.id)?.major&&!z.has(q.id)),r=420,e={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},i=[...A.values()].filter((q)=>q.known&&((q.id in G)||(q.district in e))&&!z.has(q.id)&&q.name.length>=2&&q.name.length<=12).map((q)=>({...q,weight:q.id in G?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(q.name)?0.8:e[q.district]})),h=H.info.labels.map(([q,X1,t])=>({pt:new X3.Vector3(q,t-H.info.datum+0.12,X1),n:t,name:t+" m"})),l=H.info.laser.map(([q,X1,t,Q1,D1,I1,Y1])=>({pt:new X3.Vector3(q,H.height(q,X1)+0.3,X1),name:t.toFixed(2)+" m · "+Q1,title:D1+" · "+I1+" · "+Y1}));function b(q,X1,t,Q1,D1){let{clientWidth:I1,clientHeight:Y1}=X1,F1=D1.density==="major",j1=[],E1=new Set,a1=new Set,Z2=0,B1=I1<600,S=I1<600?12:28,w=I1<600?42:55;function X(x,u,K1=!1){if(!x)return;if(V.copy(x.pt),D1.flat&&u==="name")V.y=H.height(V.x,V.z)+0.5;if(V.project(q),V.z<-1||V.z>1||Math.abs(V.x)>1||V.y<-1||!K1&&V.y>1)return;let o=u==="minor";if(o)u="name";let A1=o?B1?10:12:u==="name"?B1?10.5:13:u==="zone"?12:6.5,G1=u==="name"?K1?18:6:16,w1=(V.x+1)*I1/2,R=K1?Math.max(40,(1-V.y)*Y1/2):(1-V.y)*Y1/2,p=(x.name.length*A1+G1)/2;if(w1<p||w1>I1-p||R<23||R>Y1-8)return;if(!K1&&F1&&u==="name"&&(R<Math.min(80,Y1*0.16)||R>Y1-Math.min(95,Y1*0.12)))return;let m=o?6:F1?S:4,d=o?26:F1?w:25;if(!K1&&(E1.has(x.name)||k.get(x.id)?.some((L1)=>a1.has(L1))||j1.some(([L1,M1,v1])=>Math.abs(L1-w1)<v1+p+m&&Math.abs(M1-R)<d)))return;let a=D[Z2];if(!a)a=document.createElement("button"),a.type="button",a.onpointerdown=Y,a.onclick=(L1)=>{if((!I||L1.detail===0)&&a.dataset.id)U(a.dataset.id)},D.push(a),J.append(a);if(Z2++,a.hidden)a.hidden=!1;let U1=u==="name"?"marker"+(x.id===Q1?" selected":o?" minor":""):"height-label "+u;if(a.className!==U1)a.className=U1;if(a.textContent!==x.name)a.textContent=x.name;let _1=x.title||x.name,k1=x.id||"",x1=u==="name"?0:-1;if(a.title!==_1)a.title=_1;if(a.dataset.id!==k1)a.dataset.id=k1;if(a.tabIndex!==x1)a.tabIndex=x1;if(a.style.translate=Math.round(w1)+"px "+Math.round(R)+"px",j1.push([w1,R,p]),u==="name"){if(E1.add(x.name),x.id)a1.add(x.id)}}let C=D1.density!=="none";if(C&&D1.zones)for(let x of D1.zones)X(x,"zone");if(C){let x=A.get(Q1),u=D1.focusPin?.id===Q1?D1.focusPin.pt:null,K1=x&&D1.top?.(Q1);X(x&&u?{...x,pt:u}:x&&K1>x.pt.y-1.3?{...x,pt:x.pt.clone().setY(K1+1.3)}:x,"name",!0)}if(D1.laser)for(let x of l)X(x,"laser");if(D1.contours){for(let x of h)if(x.n%D1.interval===0)X(x,"contour")}let g=K.get(Q1)?.bounds||$.get(Q1)?.bounds,s=g?(x)=>x.x>g[0]-4&&x.x<g[3]+4&&x.z>g[2]-4&&x.z<g[5]+4:()=>!1,$1=P;if(D1.density==="major"){for(let x of c)V.copy(x.pt).project(q),x.distance=V.x**2+V.y**2;$1=[...T,...c.sort((x,u)=>x.distance-u.distance)]}let J1=Math.max(4,Math.min(10,Math.round(I1*Y1/60000)+1));if(C)for(let x of $1){if(D1.density==="major"&&E1.size>=J1)break;if(!x.known||x.id===Q1||s(x.pt)||!x.priority&&(t>680&&x.rank>4||t>350&&x.rank>7))continue;X(x,"name")}if(C&&D1.density==="major"&&t<r){let x=t*1.3,u=D1.center?.x??0,K1=D1.center?.z??0,o=[];for(let w1 of i){if(t>260&&w1.weight>0.3||Math.abs(w1.pt.x-u)>x||Math.abs(w1.pt.z-K1)>x||a1.has(w1.id)||w1.id===Q1||s(w1.pt))continue;if(V.copy(w1.pt).project(q),Math.abs(V.x)>0.92||Math.abs(V.y)>0.92)continue;o.push([w1.weight+Math.hypot(V.x,V.y*0.8),w1])}o.sort((w1,R)=>w1[0]-R[0]);let A1=I1<600?5:9,G1=0;for(let[,w1]of o){if(G1>=A1)break;let R=Z2;if(X(w1.short?{...w1,name:w1.short}:w1,"minor"),Z2>R)G1++}}for(let x=Z2;x<D.length;x++)if(!D[x].hidden)D[x].hidden=!0}return{render:b,anchor:W}}import{Controls as j6,MOUSE as Y3,Quaternion as U5,Spherical as I5,TOUCH as Q3,Vector2 as A8,Vector3 as R8,Plane as z6,Ray as k6,MathUtils as w6}from"three";var E5={type:"change"},e3={type:"start"},_5={type:"end"},j3=new k6,A5=new z6,g6=Math.cos(70*w6.DEG2RAD),y2=new R8,K8=2*Math.PI,E2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},t3=0.000001;class $0 extends j6{constructor($,K=null){super($,K);if(this.state=E2.NONE,this.enabled=!0,this.target=new R8,this.cursor=new R8,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Y3.ROTATE,MIDDLE:Y3.DOLLY,RIGHT:Y3.PAN},this.touches={ONE:Q3.ROTATE,TWO:Q3.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new R8,this._lastQuaternion=new U5,this._lastTargetPosition=new R8,this._quat=new U5().setFromUnitVectors($.up,new R8(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new I5,this._sphericalDelta=new I5,this._scale=1,this._panOffset=new R8,this._rotateStart=new A8,this._rotateEnd=new A8,this._rotateDelta=new A8,this._panStart=new A8,this._panEnd=new A8,this._panDelta=new A8,this._dollyStart=new A8,this._dollyEnd=new A8,this._dollyDelta=new A8,this._dollyDirection=new R8,this._mouse=new A8,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=x6.bind(this),this._onPointerDown=b6.bind(this),this._onPointerUp=v6.bind(this),this._onContextMenu=c6.bind(this),this._onMouseWheel=h6.bind(this),this._onKeyDown=u6.bind(this),this._onTouchStart=p6.bind(this),this._onTouchMove=m6.bind(this),this._onMouseDown=f6.bind(this),this._onMouseMove=y6.bind(this),this._interceptControlDown=d6.bind(this),this._interceptControlUp=l6.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(E5),this.update(),this.state=E2.NONE}update($=null){let K=this.object.position;if(y2.copy(K).sub(this.target),y2.applyQuaternion(this._quat),this._spherical.setFromVector3(y2),this.autoRotate&&this.state===E2.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let Q=this.minAzimuthAngle,H=this.maxAzimuthAngle;if(isFinite(Q)&&isFinite(H)){if(Q<-Math.PI)Q+=K8;else if(Q>Math.PI)Q-=K8;if(H<-Math.PI)H+=K8;else if(H>Math.PI)H-=K8;if(Q<=H)this._spherical.theta=Math.max(Q,Math.min(H,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(Q+H)/2?Math.max(Q,this._spherical.theta):Math.min(H,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let U=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let J=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),U=J!=this._spherical.radius}if(y2.setFromSpherical(this._spherical),y2.applyQuaternion(this._quatInverse),K.copy(this.target).add(y2),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let J=null;if(this.object.isPerspectiveCamera){let I=y2.length();J=this._clampDistance(I*this._scale);let B=I-J;this.object.position.addScaledVector(this._dollyDirection,B),this.object.updateMatrixWorld(),U=!!B}else if(this.object.isOrthographicCamera){let I=new R8(this._mouse.x,this._mouse.y,0);I.unproject(this.object);let B=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),U=B!==this.object.zoom;let D=new R8(this._mouse.x,this._mouse.y,0);D.unproject(this.object),this.object.position.sub(D).add(I),this.object.updateMatrixWorld(),J=y2.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(J!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(J).add(this.object.position);else if(j3.origin.copy(this.object.position),j3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(j3.direction))<g6)this.object.lookAt(this.target);else A5.setFromNormalAndCoplanarPoint(this.object.up,this.target),j3.intersectPlane(A5,this.target)}else if(this.object.isOrthographicCamera){let J=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),J!==this.object.zoom)this.object.updateProjectionMatrix(),U=!0}if(this._scale=1,this._performCursorZoom=!1,U||this._lastPosition.distanceToSquared(this.object.position)>t3||8*(1-this._lastQuaternion.dot(this.object.quaternion))>t3||this._lastTargetPosition.distanceToSquared(this.target)>t3)return this.dispatchEvent(E5),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return K8/60*this.autoRotateSpeed*$;else return K8/60/60*this.autoRotateSpeed}_getZoomScale($){let K=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*K)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,K){y2.setFromMatrixColumn(K,0),y2.multiplyScalar(-$),this._panOffset.add(y2)}_panUp($,K){if(this.screenSpacePanning===!0)y2.setFromMatrixColumn(K,1);else y2.setFromMatrixColumn(K,0),y2.crossVectors(this.object.up,y2);y2.multiplyScalar($),this._panOffset.add(y2)}_pan($,K){let Q=this.domElement;if(this.object.isPerspectiveCamera){let H=this.object.position;y2.copy(H).sub(this.target);let U=y2.length();U*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*U/Q.clientHeight,this.object.matrix),this._panUp(2*K*U/Q.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/Q.clientWidth,this.object.matrix),this._panUp(K*(this.object.top-this.object.bottom)/this.object.zoom/Q.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,K){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let Q=this.domElement.getBoundingClientRect(),H=$-Q.left,U=K-Q.top,J=Q.width,I=Q.height;this._mouse.x=H/J*2-1,this._mouse.y=-(U/I)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let K=this.domElement;this._rotateLeft(K8*this._rotateDelta.x/K.clientHeight),this._rotateUp(K8*this._rotateDelta.y/K.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let K=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(K8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);K=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-K8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);K=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(K8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);K=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-K8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);K=!0;break}if(K)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let K=this._getSecondPointerPosition($),Q=0.5*($.pageX+K.x),H=0.5*($.pageY+K.y);this._rotateStart.set(Q,H)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let K=this._getSecondPointerPosition($),Q=0.5*($.pageX+K.x),H=0.5*($.pageY+K.y);this._panStart.set(Q,H)}}_handleTouchStartDolly($){let K=this._getSecondPointerPosition($),Q=$.pageX-K.x,H=$.pageY-K.y,U=Math.sqrt(Q*Q+H*H);this._dollyStart.set(0,U)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let Q=this._getSecondPointerPosition($),H=0.5*($.pageX+Q.x),U=0.5*($.pageY+Q.y);this._rotateEnd.set(H,U)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let K=this.domElement;this._rotateLeft(K8*this._rotateDelta.x/K.clientHeight),this._rotateUp(K8*this._rotateDelta.y/K.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let K=this._getSecondPointerPosition($),Q=0.5*($.pageX+K.x),H=0.5*($.pageY+K.y);this._panEnd.set(Q,H)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let K=this._getSecondPointerPosition($),Q=$.pageX-K.x,H=$.pageY-K.y,U=Math.sqrt(Q*Q+H*H);this._dollyEnd.set(0,U),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let J=($.pageX+K.x)*0.5,I=($.pageY+K.y)*0.5;this._updateZoomParameters(J,I)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let K=0;K<this._pointers.length;K++)if(this._pointers[K]==$.pointerId){this._pointers.splice(K,1);return}}_isTrackingPointer($){for(let K=0;K<this._pointers.length;K++)if(this._pointers[K]==$.pointerId)return!0;return!1}_trackPointer($){let K=this._pointerPositions[$.pointerId];if(K===void 0)K=new A8,this._pointerPositions[$.pointerId]=K;K.set($.pageX,$.pageY)}_getSecondPointerPosition($){let K=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[K]}_customWheelEvent($){let K=$.deltaMode,Q={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(K){case 1:Q.deltaY*=16;break;case 2:Q.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)Q.deltaY*=10;return Q}}function b6($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function x6($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function v6($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(_5),this.state=E2.NONE;break;case 1:let K=this._pointers[0],Q=this._pointerPositions[K];this._onTouchStart({pointerId:K,pageX:Q.x,pageY:Q.y});break}}function f6($){let K;switch($.button){case 0:K=this.mouseButtons.LEFT;break;case 1:K=this.mouseButtons.MIDDLE;break;case 2:K=this.mouseButtons.RIGHT;break;default:K=-1}switch(K){case Y3.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=E2.DOLLY;break;case Y3.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=E2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=E2.ROTATE}break;case Y3.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=E2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=E2.PAN}break;default:this.state=E2.NONE}if(this.state!==E2.NONE)this.dispatchEvent(e3)}function y6($){switch(this.state){case E2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case E2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case E2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function h6($){if(this.enabled===!1||this.enableZoom===!1||this.state!==E2.NONE)return;$.preventDefault(),this.dispatchEvent(e3),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(_5)}function u6($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function p6($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case Q3.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=E2.TOUCH_ROTATE;break;case Q3.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=E2.TOUCH_PAN;break;default:this.state=E2.NONE}break;case 2:switch(this.touches.TWO){case Q3.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=E2.TOUCH_DOLLY_PAN;break;case Q3.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=E2.TOUCH_DOLLY_ROTATE;break;default:this.state=E2.NONE}break;default:this.state=E2.NONE}if(this.state!==E2.NONE)this.dispatchEvent(e3)}function m6($){switch(this._trackPointer($),this.state){case E2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case E2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case E2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case E2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=E2.NONE}}function c6($){if(this.enabled===!1)return;$.preventDefault()}function d6($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function l6($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as W1 from"three";import*as r2 from"three";function L5($,K,Q,H,U){let J=!1,I=null,B=0,D=new r2.Box3;for(let V of K.models)if(V.signs)D.expandByPoint(new r2.Vector3(...V.bounds.slice(0,3))),D.expandByPoint(new r2.Vector3(...V.bounds.slice(3)));return function(N){let Y=K.signTexture;if(!Y||I||J||Date.now()<B||!N.intersectsBox(D))return;J=!0,m2(Q+Y.file+"?v="+K.geometryRevision,{priority:"low"}).then((M)=>{M.anisotropy=8;let W=[],G=[];for(let k of K.models){let _=k.signs;if(!_)continue;for(let E=0;E<_.length;E+=5){for(let j=0;j<3;j++)W.push(k.origin[j]+_[E+j]/64);G.push(_[E+3]/(16*Y.size[0]),_[E+4]/(16*Y.size[1]))}}let L=new r2.BufferGeometry;L.setAttribute("position",new r2.Float32BufferAttribute(W,3)),L.setAttribute("uv",new r2.Float32BufferAttribute(G,2));let A=new r2.ShaderMaterial({uniforms:{...H,lettering:{value:M}},side:r2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
          varying vec2 coord; varying vec3 world;
          void main(){coord=uv;world=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
        `,fragmentShader:`
          ${p2}
          varying vec2 coord; varying vec3 world; uniform sampler2D lettering;
          void main(){
            vec4 ink=texture2D(lettering,coord);
            if(ink.a<.38)discard;
            vec3 normal=normalize(cross(dFdx(world),dFdy(world)));
            gl_FragColor=vec4(sceneLight(ink.rgb,world,normal,.0,.55,.12),1.);
          }
        `});I=new r2.Mesh(L,A),C8(I,()=>{$.add(I),U()})},()=>{J=!1,B=Date.now()+5000})}}function P5($,K,Q,H,U){let J=null,I=null,B=null,D,V=[],N=new Map;function Y(G){for(let L of G)H(L)}function M(){clearTimeout(D),B?.terminate(),B=null,Y(V),V=[]}function W(G){if(G!==null&&Date.now()<(N.get(G)||0))G=null;if(G===I)return;if(M(),I=G,J)Y(J.meshes),J=null;if(G===null)return;D=setTimeout(()=>{let L=$[G],A=L.parts,k=0;B=new Worker("orbit-worker.js");let _=()=>{N.set(G,Date.now()+30000),M(),I=null,U()};function E(){let[j,P]=A[k];B.postMessage({key:G,url:"art/3d/parts/"+L.file+"-"+j+".bin.gz"+K,roofs:!0,groups:[[{index:G,origin:L.origin,offset:0,count:P,retint:L.retint}]]})}B.onerror=_,B.onmessage=({data:j})=>{if(j.error){_();return}if(j.batch){let P=Q(j.batch);P.visible=!1,V.push(P)}if(j.done&&++k===A.length){J={index:G,meshes:V},V=[],B.terminate(),B=null;for(let P of J.meshes)P.visible=!0;U()}else if(j.done)E()},E()},180)}return{update:W,showing:(G)=>J?.index===G,requested:()=>I,meshes:()=>J?.meshes||[]}}import*as N8 from"three";var F5={},J0=6,O5=14;function z3(){return 0}function Z0($){let K=(Q)=>{let H=z3(Q)>0;if(H==="FACADES"in $.defines)return;if(H)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};K(b2.tier),c2(K)}function n6($,K){let Q=F5[K.includes("tsinghua")?"thu":"pku"]||{},H=new Float32Array($.length*J0*4);for(let[J,I]of $.entries()){let B=Q[I.id];if(!B)continue;let D=J*J0*4,V=B.ent||[],N=V[0]||[0,0,-1,0],Y=V[1]||[0,0,-1,0];H.set([I.bounds[1],B.fh,B.g,B.st],D),H.set([B.wall[0]/255,B.wall[1]/255,B.wall[2]/255,B.sty+16*(B.flat||0)],D+4),H.set([B.w[0],B.w[1],B.w[2],B.w[3]],D+8),H.set([B.frame[0]/255,B.frame[1]/255,B.frame[2]/255,B.px],D+12),H.set([B.pz,N[0],N[1],N[2]*8+N[3]],D+16);let M=B.base?(B.base[0]>>3<<10|B.base[1]>>3<<5|B.base[2]>>3)*4+(B.bs||1):0;H.set([Y[0],Y[1],Y[2]*8+Y[3],M],D+20)}let U=new N8.DataTexture(H,J0,$.length,N8.RGBAFormat,N8.FloatType);return U.needsUpdate=!0,U}function C5($,K){let Q={facadeTex:{value:n6($,K)},facadeLevel:{value:z3(b2.tier)}};return c2((H)=>{Q.facadeLevel.value=z3(H)}),Q}var R5=`
flat varying float fOwner;
void facadeFetch(float owner,float count){fOwner=owner;}`,q5=`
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
  if(facadeLevel<.5 || abs(n.y)>.5 || sw==${O5}.)return f;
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
}`;function T5($,K,Q){let U=(F5[Q.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!U||!U.ent||z3(b2.tier)===0)return null;let J=[],I=[],B=[0.8,0.79,0.76],D=[0.7,0.69,0.66];function V(Y,M,W,G,L,A,k){let _=[[Y,M,W],[G,M,W],[G,L,W],[Y,L,W],[Y,M,A],[G,M,A],[G,L,A],[Y,L,A]],E=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[j,P,T,z]of E)for(let c of[j,P,T,j,T,z])J.push(..._[c]),I.push(k[0]*255,k[1]*255,k[2]*255,O5)}for(let[Y,M,W,G]of U.ent){let z=function(c,r,e,i,h,l,b){let q=[Y+k*c+L*e,Y+k*r+L*e,Y+k*r+L*i,Y+k*c+L*i],X1=[M+_*c+A*e,M+_*r+A*e,M+_*r+A*i,M+_*c+A*i];V(Math.min(...q),h,Math.min(...X1),Math.max(...q),l,Math.max(...X1),b)},L=W===0?1:W===1?-1:0,A=W===3?1:W===4?-1:0,k=A,_=-L,E=$.bounds[1],j=G/2+0.7,P=G>3?2.2:1.6,T=Math.min(U.g-0.25,3.05);if(z(-j,j,-0.4,P,E+T-0.22,E+T,B),G>3)z(-j+0.15,-j+0.4,P-0.35,P-0.1,E,E+T-0.22,D),z(j-0.4,j-0.15,P-0.35,P-0.1,E,E+T-0.22,D);for(let c=0;c<3;c++)z(-j+0.2-c*0.12,j-0.2+c*0.12,-0.3,0.5+(c+1)*0.32,E-0.02,E+0.38-c*0.12,D)}let N=new N8.BufferGeometry;return N.setAttribute("position",new N8.BufferAttribute(new Float32Array(J),3)),N.setAttribute("tint",new N8.BufferAttribute(new Uint8Array(I),4,!0)),N.setAttribute("owner",new N8.BufferAttribute(new Uint16Array(J.length/3).fill(K),1)),N.computeBoundingSphere(),N.computeBoundingBox(),N}import*as W8 from"three";function S5($,K){let Q=1/0,H=1/0,U=1/0,J=-1/0,I=-1/0,B=-1/0;for(let D=0;D<K.length;D+=3){let V=K[D],N=K[D+1],Y=K[D+2];if(V<Q)Q=V;if(V>J)J=V;if(N<H)H=N;if(N>I)I=N;if(Y<U)U=Y;if(Y>B)B=Y}if(!(Q<=J)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new W8.Box3(new W8.Vector3(Q,H,U),new W8.Vector3(J,I,B)),$.boundingSphere=new W8.Sphere(new W8.Vector3((Q+J)/2,(H+I)/2,(U+B)/2),Math.hypot(J-Q,I-H,B-U)/2)}function j5($){let K=1/0,Q=1/0,H=1/0,U=-1/0,J=-1/0,I=-1/0;for(let B=0;B<$.length;B+=3){let D=$[B],V=$[B+1],N=$[B+2];if(D<K)K=D;if(D>U)U=D;if(V<Q)Q=V;if(V>J)J=V;if(N<H)H=N;if(N>I)I=N}return K<=U?new W8.Box3(new W8.Vector3(K,Q,H),new W8.Vector3(U,J,I)):new W8.Box3}import*as c1 from"three";var z5=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1208.2,-705.8],[1209.8,-488.2],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];import*as b1 from"three";var i6=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],s6=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],r6=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],a6=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class K0 extends Error{}var D3=null;function t6(){if(D3)return D3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};D3=class{constructor(Q){this.real=Q,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let K=D3.prototype;for(let Q of r6)if(Q in $)K[Q]=function(...H){this.ops.push(1,Q,H)};for(let Q of i6)if(Q in $)K[Q]=function(...H){if(this.ops.push(1,Q,H),this.mirror[Q](...H),Q==="save")this.stack.push({...this.state});else if(Q==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let Q of s6)if(Q in $)K[Q]=function(...H){return this.real[Q](...H)};for(let Q of a6)if(Q in $)Object.defineProperty(K,Q,{get(){return Q in this.state?this.state[Q]:this.real[Q]},set(H){this.state[Q]=H,this.ops.push(0,Q,H)}});for(let Q of Object.getOwnPropertyNames($))if(!(Q in K)&&typeof Object.getOwnPropertyDescriptor($,Q).value==="function")K[Q]=()=>{throw new K0(Q)};return D3}var k3=null;function k5($,K,Q){let H=t6();if(!k3){let J=document.createElement("canvas");J.width=J.height=1,k3=J.getContext("2d")}k3.setTransform($.getTransform());let U=new H($);U.mirror=k3;try{K(U,...Q)}catch(J){if(J instanceof K0)return null;throw J}return U.ops}function w5($,K,Q,H){let U=Q;while(U<K.length){let J=Math.min(K.length,U+1536);for(;U<J;U+=3)if(K[U]===0)$[K[U+1]]=K[U+2];else $[K[U+1]](...K[U+2]);if(performance.now()>=H)break}return U}var n8=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62,phone:{extent:50,low:0.3}},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-4wxth3c9.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-kyb17t4c.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:0.04,phone:{extent:124}},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-5ymxe2f6.js")},{id:"pku-wusi",view:{azimuth:40,tilt:30,extent:135,look:[264.4,632.3],phone:{azimuth:0,tilt:40,extent:215,low:0,look:[262,630]}},campus:"pku",replaces:[],place:"relation/20442151",at:[264.4,632.3],radius:60},{id:"pku-weiming-lake",view:{azimuth:-111,tilt:28,extent:220},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0,extent:36,low:0.32,phone:{extent:36,low:0.08}},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-ztnwgpy2.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-73gwdc7a.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:118,tilt:21,extent:44,low:0.18,look:[454.3,136],phone:{azimuth:118,extent:38,low:0.35,look:[454.3,127]}},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-1nt3sfvv.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-p555kete.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-evdc107r.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-66t7zype.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-qwkkkz2h.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-wbyvxpac.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-m4rmxs1k.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-wwq0svtq.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-tn4vmzcx.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-3c6nc30a.js")},{id:"pku-sanjiaodi",view:{azimuth:-30,extent:32,phone:{extent:36,low:0.32}},campus:"pku",replaces:[],place:"way/1100981978",at:[30.2,444.6],radius:16,load:()=>import("./sanjiaodi-2k092mh3.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-sp31x5de.js")},{id:"pku-jingyuan-lawn",view:{azimuth:40,tilt:34,extent:135,phone:{azimuth:70,tilt:36,extent:150,low:0,look:[-200,180]}},campus:"pku",replaces:[],place:"way/226703004",at:[-163.6,176],radius:60},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-z9nzan6p.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-z9nzan6p.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-z9nzan6p.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-z9nzan6p.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-z9nzan6p.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-z9nzan6p.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-100,tilt:14,low:0.05,phone:{azimuth:-90,tilt:20,extent:80,low:0.3,roof:0},extent:46,front:[228,178],wall:22.5,roof:0.25},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-82a270r5.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-4twrs462.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-x9psqqn6.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-egmasp92.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-s2x7ajmt.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-3tt1vf9h.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-3tt1vf9h.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-3tt1vf9h.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-3tt1vf9h.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-900vw9y4.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-900vw9y4.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-ba8hmd97.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-prgfkmys.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-qvhmszxb.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-a33pmrj1.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-3gsxhnw8.js")},{id:"pku-nongyuan",view:{azimuth:135,tilt:16,extent:30,low:0.3,front:[212,457],phone:{tilt:22,extent:75,low:0.35}},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-nk0axrzs.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-0dtb1n92.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-s9ak1qw4.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-r9j82zt7.js")},{id:"pku-dorms28",view:{azimuth:90,tilt:16,extent:50,low:0.3,phone:{azimuth:65,tilt:24,extent:66,low:0.28,look:[19.7,542.4]}},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-vzjbyfz1.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-jngpzv85.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-d4zfeffr.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-6e3wnyvz.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-ka6zkz9k.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-j4hd9fnd.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-j4hd9fnd.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-j4hd9fnd.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-canteen",view:{azimuth:90,tilt:18,extent:30,low:0.3,front:[29.2,310.5],phone:{tilt:24,extent:80,low:0.35}},campus:"pku",replaces:[],at:[11.6,307.2],radius:24,clip:{model:"way/446944417",boxes:[[26.7,0,304.8,31,9,317]]},load:()=>import("./yannan-canteen-zc83gnes.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-jhae9qkb.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-jhae9qkb.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-jhae9qkb.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-jhae9qkb.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-jhae9qkb.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-jhae9qkb.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-jhae9qkb.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-jhae9qkb.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-jhae9qkb.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-jhae9qkb.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-276d9sgg.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-276d9sgg.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-276d9sgg.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-276d9sgg.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-276d9sgg.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-276d9sgg.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-r3m13jrk.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-r3m13jrk.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-r3m13jrk.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-r3m13jrk.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-guanghua",view:{azimuth:50,tilt:28,extent:45,low:0.3,front:[281.5,-306.3],look:[288,-311],phone:{extent:100,low:0.1,look:[276,-314]}},campus:"pku",replaces:["way/240825567"],at:[300,-300],radius:60,load:()=>import("./guanghua-dy4xgs95.js")},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-dxnjn2w0.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0,look:[1218.5,-866.3],extent:24,low:0,phone:{look:[1218.5,-866.3]}},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-gg7yavhs.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-wsn2zwqg.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997],phone:{extent:140,low:0.32}},campus:"thu",replaces:["way/83805067","way/1337329588"],load:()=>import("./xuetang-h45xkb1x.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-8qhpag3q.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-w7gx8gm8.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-v3vezmyg.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90,phone:{extent:60,low:0.2}},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-55zrk6ty.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-x4ap4gg8.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-7jtsjhhf.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-7rd0gnnm.js")},{id:"thu-old-library",view:{azimuth:-35,tilt:14,extent:60,low:0.3,front:[1280,-1274],phone:{tilt:20,extent:80,low:0.25}},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-gcxr3gtv.js")},{id:"thu-new-xuetang",view:{azimuth:-90,tilt:14,extent:64,low:0.35,front:[1613.5,-926],wall:17,roof:0.3,near:45,phone:{azimuth:-65,tilt:26,extent:160,low:0.12,roof:0}},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-2y39kzqf.js")},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-8wfnm9zn.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-x9a7882e.js")},{id:"thu-zijing",view:{azimuth:20,phone:{azimuth:15,tilt:28,extent:140,low:0.35,look:[1515.6,-1935.8]}},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-v4gajwwe.js")},{id:"thu-guanchou",view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:0.25,phone:{azimuth:45,extent:58,low:0.2}},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-8hy0yn1p.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-z21ew8e0.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-bmstndp1.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-6fkr20kx.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-hhanscdd.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-d99tarvh.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-9wdaq7ts.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-d14mep7r.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-pvz5893s.js")},{id:"thu-qingfenyuan",view:{azimuth:-90,tilt:25,extent:36,low:0.08,front:[1518.6,-1410],wall:15.4,roof:0.25,phone:{extent:85,low:0.25,roof:0}},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-phkjd1jg.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-bm2r9r53.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-bm2r9r53.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-bm2r9r53.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:-40,tilt:22,extent:75,low:0.3,front:[1650.8,-1015.4],phone:{tilt:26,extent:120,low:0.35}},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-ynpxak5h.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-kxa9vbw2.js")},{id:"thu-zijing-field",view:{azimuth:15,tilt:28,extent:150,look:[1640,-1880],phone:{tilt:26,extent:150,low:0.3,look:[1640,-1940]}},campus:"thu",replaces:[],place:"way/32954864",at:[1651.4,-1851.1],radius:60},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-bq3kqmma.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-6rghx7ny.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-8cddnxgr.js")},{id:"thu-lingling-pavilion",view:{azimuth:0},campus:"thu",replaces:["way/1070554929"],load:()=>import("./lingling-pavilion-hyg683nk.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-r5y5jepd.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-r5y5jepd.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-sq110sf7.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-kpmp61eg.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-8g4zb1sh.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-01qh8j3p.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-9pbs3n3k.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:0.36,phone:{extent:60,low:0.3}},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-1r97zkf8.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-xjtkvzhj.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-fsa654t0.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-5mqe8v23.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-5k64et90.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-a10fd40z.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-g2vfrcv6.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-0h70bewt.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-g56q4687.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-1s1xw8qf.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-e3fzphgx.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-5sysdw4e.js")}],X0=[8000,20000,40000],b5=[[453.4,134.8,7]];function Y0($){let K=n8.find((Q)=>Q.view&&(Q.replaces.includes($)||Q.place===$||Q.clip?.model===$));return K?{tilt:25,...K.view}:null}function g5($={}){let K={...T1,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new b1.Vector3(...v5($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},landmarkFade:$.fade||{value:new b1.Vector2(0,1)},flood:{value:new b1.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)},groundLevel:{value:$.ground??-1e4},planSide:{value:$.planSide??0}},Q={};if($.flat)Q.FLAT=1;if($.batch)Q.BATCH=1;if($.vine)Q.VINE=1;if($.lawn)Q.LAWN=1;if($.roofTiles)Q.ROOF_TILES=1;return new b1.ShaderMaterial({uniforms:K,vertexColors:!0,side:$.side??b1.FrontSide,defines:Q,vertexShader:`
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
      ${p2}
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
      }`})}var Q0=new WeakMap;function x5($){if(Q0.has($))return Q0.get($);let K=$.image,Q=Math.max(8,Math.min(256,K?.width||0,K?.height||0)),H=()=>[1,1,1,1];try{let U=document.createElement("canvas");U.width=U.height=Q;let J=U.getContext("2d",{willReadFrequently:!0});J.drawImage(K,0,0,Q,Q);let I=J.getImageData(0,0,Q,Q).data,B=new Float64Array((Q+1)*(Q+1)*4);for(let N=0;N<Q;N++)for(let Y=0;Y<Q;Y++)for(let M=0;M<4;M++){let W=((N+1)*(Q+1)+Y+1)*4+M;B[W]=I[(N*Q+Y)*4+M]/255+B[W-4]+B[W-(Q+1)*4]-B[W-(Q+1)*4-4]}let D=(N,Y,M,W,G)=>{let L=(M-N)*(W-Y);for(let A=0;A<4;A++)G[A]+=B[(W*(Q+1)+M)*4+A]-B[(Y*(Q+1)+M)*4+A]-B[(W*(Q+1)+N)*4+A]+B[(Y*(Q+1)+N)*4+A];return L},V=(N,Y)=>{if(Y-N>=1)return[[0,Q]];let M=N-Math.floor(N),W=M+(Y-N),G=Math.floor(M*Q),L=Math.max(G+1,Math.ceil(W*Q));return L<=Q?[[G,L]]:[[G,Q],[0,L-Q]]};H=(N,Y,M,W)=>{let G=[0,0,0,0],L=0;if($.flipY){let A=1-W;W=1-Y,Y=A}for(let[A,k]of V(N,M))for(let[_,E]of V(Y,W))L+=D(A,_,k,E,G);return G.map((A)=>A/Math.max(1,L))}}catch{}return Q0.set($,H),H}function e6($,K){let Q=[],H=[],U=[],J=[];$.updateMatrixWorld(!0);let I=new b1.Vector3;return $.traverse((B)=>{if(!B.isMesh)return;let D=B.geometry.index?B.geometry.toNonIndexed():B.geometry,V=B.material.uniforms||{},N=D.attributes.position,Y=D.attributes.color,M=D.attributes.uv,W=V.hasMap?.value>0.5?V.map.value:null,G=W?x5(W):null,L=V.tintColor?.value||{x:1,y:1,z:1},A=V.glow?.value||0,k=V.flood?.value;for(let _=0;_+2<N.count;_+=3){let E=[1,1,1,1];if(G&&M){let j=[M.getX(_),M.getX(_+1),M.getX(_+2)],P=[M.getY(_),M.getY(_+1),M.getY(_+2)];E=G(Math.min(...j),Math.min(...P),Math.max(...j)+0.0001,Math.max(...P)+0.0001)}for(let j=_;j<_+3;j++){I.fromBufferAttribute(N,j).applyMatrix4(B.matrixWorld),Q.push(I.x,I.y,I.z);let P=Y?Y.getX(j):1,T=Y?Y.getY(j):1,z=Y?Y.getZ(j):1;H.push(P*L.x*E[0],T*L.y*E[1],z*L.z*E[2]);let c=k?.x>0?k.x*Math.exp(-Math.max(0,I.y-k.y)/k.z)*(0.3*P*L.x*E[0]+0.59*T*L.y*E[1]+0.11*z*L.z*E[2])*1.1:0;U.push(A*(1-E[3])+c),J.push(K)}}}),{pos:Q,col:H,glow:U,slots:J}}function v5($){let K=typeof $==="string"?parseInt($.slice(1),16):$;return[(K>>16&255)/255,(K>>8&255)/255,(K&255)/255]}function $7($,K){let Q=[],H=0;for(let Y of $){let M=Y.geometry;if(M.index)M=M.toNonIndexed();if(Y.matrix)M=M.clone().applyMatrix4(Y.matrix);if(!M.attributes.normal)M.computeVertexNormals();let W=M.attributes.position.array,G=M.attributes.normal.array,L=M.attributes.uv?.array,A=W.length/3;if(Y.uv){let[k,_,E,j]=Y.uv,P=new Float32Array(A*2);for(let T=0;T<A;T++){let z=L?Math.min(1,Math.max(0,L[2*T])):0.5,c=L?Math.min(1,Math.max(0,L[2*T+1])):0.5;P[2*T]=k+z*E,P[2*T+1]=_+(1-c)*j}L=P}Q.push({part:Y,p:W,n:G,uv:L,count:A}),H+=A}let U=new Float32Array(H*3),J=new Float32Array(H*3),I=new Float32Array(H*3),B=new Float32Array(H*2),D=0;for(let{part:Y,p:M,n:W,uv:G,count:L}of Q){if(U.set(M,D*3),J.set(W.length===M.length?W:W.subarray(0,M.length),D*3),Y.colors)I.set(Y.colors.length>L*3?Y.colors.slice(0,L*3):Y.colors,D*3);else{let[A,k,_]=v5(Y.color??16777215);for(let E=D*3,j=(D+L)*3;E<j;E+=3)I[E]=A,I[E+1]=k,I[E+2]=_}if(G)B.set(G.length>L*2?G.subarray(0,L*2):G,D*2);D+=L}let V=new b1.BufferGeometry;V.setAttribute("position",new b1.BufferAttribute(U,3)),V.setAttribute("normal",new b1.BufferAttribute(J,3)),V.setAttribute("color",new b1.BufferAttribute(I,3)),V.setAttribute("uv",new b1.BufferAttribute(B,2)),V.computeBoundingSphere(),V.computeBoundingBox();let N=new b1.Mesh(V,K);return N.layers.enable(2),N}function J7($){let K=0;return $.traverse((Q)=>{if(Q.isMesh){let H=Q.geometry;K+=(H.index?H.index.count:H.attributes.position.count)/3}}),K}function l8($){$.traverse((K)=>{if(K.geometry)K.geometry.dispose();let Q=Array.isArray(K.material)?K.material:K.material?[K.material]:[];for(let H of Q){for(let U of Object.keys(H.uniforms||{}))if(U==="map"&&H.uniforms.map.value)H.uniforms.map.value.dispose();H.dispose()}})}function f5($,K,Q,H,U=()=>{}){let J=0,I=()=>{clearTimeout(J),J=setTimeout(U,700)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},motion(){},pick(){},top(){return null},dispose(){}};let B=new b1.Group;B.name="landmarks",$.add(B);let D=new b1.Frustum,V=new b1.Matrix4,N=[];for(let X of n8){if(!X.load)continue;let C=K.find((u)=>u.campus===X.campus);if(!C)continue;let g=X.replaces.map((u)=>C.models.find((K1)=>K1.id===u)).filter(Boolean);if(X.replaces.length&&!g.length)continue;let s=X.clip&&C.models.find((u)=>u.id===X.clip.model);if(X.clip&&!s)continue;if(s&&!g.length)g.push(s);let $1=new b1.Box3;if(g.length&&!X.at)for(let u of g)$1.expandByPoint(new b1.Vector3(...u.bounds.slice(0,3))),$1.expandByPoint(new b1.Vector3(...u.bounds.slice(3)));else{let[u,K1]=X.at,o=Q(u,K1),A1=X.radius;$1.set(new b1.Vector3(u-A1,o-1,K1-A1),new b1.Vector3(u+A1,o+A1*1.5,K1+A1))}let J1=g[0],x=J1?{origin:J1.origin,bounds:J1.bounds,ground:J1.bounds[1],center:{x:(J1.bounds[0]+J1.bounds[3])/2,z:(J1.bounds[2]+J1.bounds[5])/2},size:{x:J1.bounds[3]-J1.bounds[0],y:J1.bounds[4]-J1.bounds[1],z:J1.bounds[5]-J1.bounds[2]}}:{origin:[X.at[0],Q(...X.at),X.at[1]],bounds:$1.min.toArray().concat($1.max.toArray()),ground:Q(...X.at),center:{x:X.at[0],z:X.at[1]},size:{x:X.radius*2,y:X.radius*1.5,z:X.radius*2}};N.push({spec:X,region:C,anchor:x,box:$1,size:$1.getSize(new b1.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:N.length,baked:null})}let Y=Math.max(1,N.length),M=new Uint8Array(Y).fill(255),W=new b1.DataTexture(M,Y,1,b1.RedFormat,b1.UnsignedByteType);W.needsUpdate=!0;let G=g5({batch:!0,flat:!0,side:b1.DoubleSide,snow:0.8,wet:0.4,hidden:W,hiddenCount:Y}),L=new Map,A=!1;function k(X,C){return _(X,C?1:0)}function _(X,C){let g=Math.round(C*255);if(M[X.slot]===g)return!1;return M[X.slot]=g,W.needsUpdate=!0,!0}function E(){for(let X of N)if(X.target==="far"&&X.shown!=="far"&&X.shown!==null&&z(X))e(X,"far")}let j=260,P=new Set,T=0,z=(X)=>{let C=L.get(X.spec.campus);return Boolean(X.baked&&C?.mesh&&!C.dirty&&C.mesh.parent)};function c(X){let C=P.delete(X);X.fade=null;for(let[g,s]of X.built){let $1=g===X.shown,J1=s.userData.fade?.value;if(s.visible!==$1||J1&&(J1.x!==0||J1.y!==1))C=!0;s.visible=$1,J1?.set(0,1)}return k(X,X.shown!=="far")||C}function r(X){T=0;for(let C of P){let g=C.fade,s=Math.min(1,(X-g.start)/j);if(s>=1){c(C);continue}let $1=g.to==="far"?1-s:s;for(let[J1,x]of C.built){let u=J1===g.to?!0:J1===g.from?!1:null;if(x.visible=u!==null,u!==null)x.userData.fade?.value.set(...u===(g.to!=="far")?[0,$1]:[$1,1])}if(g.to==="far"||g.from==="far")_(C,$1);else k(C,!0)}if(H(),P.size)T=requestAnimationFrame(r)}function e(X,C){let g=X.fade?X.fade.to:X.shown,s=X.fade?c(X):!1,$1=C==="far"?z(X):X.built.has(C),J1=g!==null&&(g==="far"?z(X):X.built.has(g));if(C==="far"&&!$1&&J1){if(s)H();return}if(X.shown=C,g===C||!$1||!J1){if(c(X)||s)H();return}if(X.fade={from:g,to:C,start:performance.now()},P.add(X),!T)T=requestAnimationFrame(r)}function i(){A=!1;for(let[X,C]of L){if(!C.dirty)continue;C.dirty=!1;let g=N.filter((G1)=>G1.spec.campus===X&&G1.baked),s=g.reduce((G1,w1)=>G1+w1.baked.slots.length,0),$1=new Float32Array(s*3),J1=new Float32Array(s*3),x=new Float32Array(s),u=new Float32Array(s),K1=0;for(let G1 of g)$1.set(G1.baked.pos,K1*3),J1.set(G1.baked.col,K1*3),x.set(G1.baked.glow,K1),u.set(G1.baked.slots,K1),K1+=G1.baked.slots.length;let o=new b1.BufferGeometry;o.setAttribute("position",new b1.BufferAttribute($1,3)),o.setAttribute("color",new b1.BufferAttribute(J1,3)),o.setAttribute("glowAmount",new b1.BufferAttribute(x,1)),o.setAttribute("slot",new b1.BufferAttribute(u,1)),o.setAttribute("normal",new b1.BufferAttribute(new Float32Array(s*3),3)),o.setAttribute("uv",new b1.BufferAttribute(new Float32Array(s*2),2));let A1=new b1.Box3;for(let G1 of g)A1.union(G1.baked.box);if(o.boundingBox=A1,o.boundingSphere=A1.isEmpty()?new b1.Sphere:A1.getBoundingSphere(new b1.Sphere),C.mesh)C.mesh.geometry.dispose(),C.mesh.geometry=o;else{C.mesh=new b1.Mesh(o,G),C.mesh.renderOrder=V8,C.mesh.layers.enable(2),C.mesh.userData.batch=X,C.mesh.frustumCulled=!0;let G1=C.mesh;C8(G1,()=>{B.add(G1),E(),I(),H()})}}E(),I(),H()}function h(X,C){X.baked=e6(C,X.slot),X.baked.box=j5(X.baked.pos),X.baked.textureSize=L2().textureSize,l8(C);let g=L.get(X.spec.campus)||{mesh:null,dirty:!1};if(L.set(X.spec.campus,g),g.dirty=!0,!A)A=!0,setTimeout(i,120)}function l(X,C,g=!1){let $1=L2().textureSize,J1=[];return J1.fade={value:new b1.Vector2(0,1)},{THREE:b1,detail:C,budget:X0[C],anchor:X.anchor,ground:Q,textureSize:$1,paints:J1,material:(x)=>g5({fade:J1.fade,ground:X.anchor.ground,planSide:Math.min(X.anchor.size.x,X.anchor.size.z),...X.spec.floodlit?{flood:{strength:X.spec.floodlit,base:X.anchor.ground,reach:X.spec.floodReach}}:{},...x}),merge:$7,dispose:l8,canvas(x,u,K1){let o=Math.min(1,$1/Math.max(x,u)),A1=document.createElement("canvas");A1.width=Math.max(1,Math.round(x*o)),A1.height=Math.max(1,Math.round(u*o));let G1=A1.getContext("2d",g?{willReadFrequently:!0}:void 0);G1.scale(o,o);for(let R of[K1].flat())J1.push({c:G1,draw:R,args:[x,u]});let w1=new b1.CanvasTexture(A1);return J1.textures=[...J1.textures||[],w1],w1.flipY=!1,w1.anisotropy=4,w1.wrapS=w1.wrapT=b1.RepeatWrapping,w1}}}let b=null;function q(X,C,g=!1){let s=g?"far":C,$1=L2().textureSize,J1=X.prebuilt.get(s);if(J1){if(X.prebuilt.delete(s),J1.textureSize===$1)return J1.object;l8(J1.object)}if(b)return null;try{let x=l(X,C,g),u=X.module.build(x);u.userData.fade=x.paints.fade;let K1=J7(u);if(K1>X0[C])console.warn("Landmark",X.spec.id,"detail",C,"uses",K1,"triangles (budget",X0[C]+")");let o=[...x.paints];if(g)for(let A1 of x.paints.textures||[])o.push(()=>x5(A1));if(!o.length)return u;return b={entry:X,key:s,object:u,steps:o,textures:x.paints.textures||[],textureSize:$1,bake:g},null}catch(x){return console.error("Landmark",X.spec.id,x),X.failed=Date.now()+60000,null}}function X1(){let X=b,C=performance.now(),g=C+8;try{do{if(X.ops){if(X.at=w5(X.ops.c,X.ops.list,X.at,g),X.at<X.ops.list.length)break;X.ops=null;continue}if(performance.now()>C+3)break;let s=X.steps.shift();if(typeof s==="function"){s();continue}let $1=k5(s.c,s.draw,s.args);if($1)X.ops={c:s.c,list:$1},X.at=0;else s.draw(s.c,...s.args)}while((X.steps.length||X.ops)&&performance.now()<g)}catch(s){return console.error("Landmark",X.entry.spec.id,s),X.entry.failed=Date.now()+60000,b=null,l8(X.object),!0}if(X.steps.length||X.ops)return!1;for(let s of X.textures)s.needsUpdate=!0;return b=null,X.entry.prebuilt.set(X.key,{object:X.object,textureSize:X.textureSize}),!0}let t=(X,C,g)=>{let s=L2().textureSize;if(g)return X.baked?.textureSize===s;return(X.pending.get(C)||X.built.get(C))?.userData.textureSize===s};function Q1(X,C,g){let s=g?"far":C;if(X.target=s,X.shown===s&&t(X,C,g))return;if(g){if(!t(X,0,!0)){let $1=q(X,0,!0);if(!$1)return;h(X,$1)}e(X,"far")}else if(!t(X,C,!1)){let $1=L2().textureSize,J1=q(X,C);if(!J1)return;if(J1.userData.textureSize=$1,J1.name=X.spec.id,J1.traverse((x)=>{if(x.isMesh){if(!x.userData.noShadow)x.layers.enable(2);if(x.userData.landmark=X,!x.material.transparent)x.renderOrder=V8}}),X.pending.set(C,J1),C8(J1,()=>{if(X.pending.get(C)!==J1){l8(J1);return}X.pending.delete(C);let x=X.built.get(C);if(x){if(X.fade)c(X);B.remove(x),l8(x)}if(X.built.set(C,J1),J1.visible=!1,B.add(J1),X.target===C){if(x&&X.shown===C)X.shown=null;e(X,C),D1(X)}I(),H()}),X.shown===null&&!X.baked)return;if(X.shown===null)e(X,"far")}else e(X,C);D1(X)}function D1(X){if(X.hidden||X.shown===null)return;X.hidden=!0;for(let C of X.spec.replaces)X.region.architecture.replace(C,!0);if(X.spec.clip){let C=X.anchor.ground;X.clipBoxes??=X.spec.clip.boxes.map(([g,s,$1,J1,x,u])=>[g,s+C,$1,J1,x+C,u]),X.region.architecture.clip(X.spec.clip.model,X.clipBoxes,!0)}I()}let I1=new Map,Y1=0,F1=!1,j1=globalThis.requestIdleCallback?(X)=>requestIdleCallback(X,{timeout:250}):(X)=>setTimeout(X,30);function E1(){if(Y1=0,b){if(X1()){if(B1)S(...B1)}if(b||I1.size)Y1=j1(E1);return}let X=null;for(let[C,g]of I1)if(!X||g.priority>X[1].priority)X=[C,g];if(!X)return;if(F1&&!X[0].prebuilt.has(X[1].far?"far":X[1].detail)&&!t(X[0],X[1].detail,X[1].far)){Y1=setTimeout(E1,200);return}if(I1.delete(X[0]),Q1(X[0],X[1].detail,X[1].far),I1.size||b)Y1=j1(E1)}function a1(X,C,g,s){if(t(X,C,g)){I1.delete(X),Q1(X,C,g);return}if(I1.set(X,{detail:C,far:g,priority:s}),!Y1)Y1=j1(E1)}function Z2(X){if(X.shown===null)return;X.target=null;let C=P.delete(X);X.fade=null;for(let g of X.built.values())C||=g.visible,g.visible=!1,g.userData.fade?.value.set(0,1);if(X.baked)C=k(X,!1)||C;if(X.shown=null,C)H()}let B1=null;function S(X,C,g){B1=[X,C,g],V.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),D.setFromProjectionMatrix(V);let s=L2();for(let $1 of N){if(!D.intersectsBox($1.box)){I1.delete($1),Z2($1);continue}let J1=$1.size*C.clientHeight/g,x=$1.target??$1.shown,u=x!==null&&x!=="far",K1=J1<=(u?110:140),o=Math.min(s.landmarkDetail,J1>(x===2?440:520)?2:J1>(u?110:140)?1:0);if($1.module){a1($1,o,K1,J1);continue}if($1.loading||Date.now()<$1.failed)continue;$1.loading=!0,$1.spec.load().then((A1)=>{if($1.module=A1.default,$1.loading=!1,B1)S(...B1)}).catch((A1)=>{$1.loading=!1,$1.failed=Date.now()+30000,console.warn("Landmark module",$1.spec.id,A1)})}}c2(()=>{let X=L2();for(let C of N){for(let[g,s]of C.built)if(g>X.landmarkDetail){if(B.remove(s),l8(s),C.built.delete(g),C.shown===g)C.shown=null}for(let g of C.pending.keys())if(g>X.landmarkDetail)C.pending.delete(g)}if(B1)S(...B1)});let w=new WeakMap;return{update:S,motion(X){F1=X},state(){let X=B1;if(!X)return[];return N.filter((C)=>D.intersectsBox(C.box)).map((C)=>({id:C.spec.id,shown:C.shown,pixels:Math.round(C.size*X[1].clientHeight/X[2]),queued:I1.has(C),built:[...C.built.keys()],painting:b?.entry===C}))},top(X){let C=N.find((s)=>s.spec.place===X||s.spec.replaces.includes(X)||s.spec.clip?.model===X),g=C&&[...C.built.values()].find((s)=>s.visible);if(!g)return null;if(!w.has(g))w.set(g,new b1.Box3().setFromObject(g).max.y);return w.get(g)},pick(X){let C=X.intersectObjects(B.children.filter((g)=>g.visible),!0);for(let g of C){let s=g.object.userData.landmark;if(g.object.userData.batch){if(s=N[g.object.geometry.attributes.slot.getX(g.face.a)],!s||M[s.slot])continue}if(!s)continue;let $1=s.spec.place||s.spec.replaces[0]||s.spec.clip?.model;if($1)return{id:$1,distance:g.distance}}},group:B}}var B0=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],B3=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],y5=800,h5=globalThis.requestIdleCallback?($)=>requestIdleCallback($,{timeout:200}):($)=>setTimeout($,16),k8={...T1,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1}},u5=`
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
}`,p5=`
${p2}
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
}`;async function Z7($){let K=await O2("art/3d/"+$,{read:"blob"});return new Response(K.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function K7($,K,Q){let H=K.templates[Q],J=H.vertexCount,I=H.vertexOffset*16,B=new DataView($),D=new Float32Array(J*3),V=new Int8Array(J*3),N=new Uint16Array(J*2),Y=new Uint8Array(J),M=new Uint8Array(J),W=new Uint8Array(J);for(let L=0;L<J;L++){let A=I+L*16;for(let k=0;k<3;k++)D[3*L+k]=B.getInt16(A+2*k,!0)/64,V[3*L+k]=B.getInt8(A+6+k);Y[L]=B.getUint8(A+9),N[2*L]=B.getUint16(A+10,!0),N[2*L+1]=B.getUint16(A+12,!0),M[L]=B.getUint8(A+14),W[L]=B.getUint8(A+15)}let G=new c1.BufferGeometry;return G.setAttribute("position",new c1.BufferAttribute(D,3)),G.setAttribute("normal",new c1.BufferAttribute(V,3,!0)),G.setAttribute("uv",new c1.BufferAttribute(N,2,!0)),G.setAttribute("kind",new c1.BufferAttribute(Y,1)),G.setAttribute("drop",new c1.BufferAttribute(M,1)),G.setAttribute("ao",new c1.BufferAttribute(W,1)),G.setIndex(new c1.BufferAttribute(new Uint16Array($,K.vertexBytes+H.indexOffset*2,H.indexCount),1)),G}function X7($){let K=$.attributes.kind.array,Q=$.attributes.position.array,H=$.index.array,U=[],J=[];for(let W=0;W<K.length;W++)if(K[W]===2)J.push(W);for(let W=0;W<H.length;W+=3)if(K[H[W]]===4)U.push(H[W],H[W+1],H[W+2]);if(J.length<8)return null;let I=0,B=0,D=J[0],V=J[0];for(let W of J){if(I+=Q[W*3],B+=Q[W*3+2],Q[W*3+1]>Q[D*3+1])D=W;if(Q[W*3+1]<Q[V*3+1])V=W}I/=J.length,B/=J.length;let N=[,,,,,,].fill(-1),Y=[,,,,,,].fill(-1);for(let W of J){if(W===D||W===V)continue;let G=Q[W*3]-I,L=Q[W*3+2]-B,A=G*G+L*L,k=Math.floor((Math.atan2(L,G)/Math.PI+1)*3)%6;if(A>Y[k])Y[k]=A,N[k]=W}let M=N.filter((W)=>W>=0);if(M.length<3)return null;for(let W=0;W<M.length;W++){let G=M[W],L=M[(W+1)%M.length];U.push(D,G,L,V,L,G)}return U}function Q7($,K,Q){let J=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],I=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],B=[150,170,230,230,170,150],D=[0.5,0.75,0.5,0.6666666666666666],V=[],N=[],Y=[],M=[],W=[],G=[],L=[],A=[];for(let E of $){let j=0,P=Math.abs(Math.sin(E[0][0]*12.9898+E[0][1]*78.233)*43758.5453)%1;for(let T=0;T<E.length;T++){let[z,c]=E[T],[r,e]=E[Math.max(0,T-1)],[i,h]=E[Math.min(E.length-1,T+1)],l=i-r,b=h-e,q=Math.hypot(l,b)||1;if(l/=q,b/=q,T)j+=Math.hypot(z-r,c-e);let X1=b,t=-l,Q1=K(z,c),D1=D[0]+(D[1]-D[0])*Math.abs(j/4%2-1),I1=V.length/3;if(J.forEach(([Y1,F1],j1)=>{V.push(z+X1*Y1,Q1+F1,c+t*Y1),N.push(Math.round(X1*I[j1][0]*127),Math.round(I[j1][1]*127),Math.round(t*I[j1][0]*127)),Y.push(Math.round(D1*65535),Math.round((D[2]+(D[3]-D[2])*j1/5)*65535)),M.push(2),W.push(0),G.push(B[j1]),L.push(6,P,1)}),T)for(let Y1=0;Y1<5;Y1++){let F1=I1-6+Y1,j1=I1+Y1;A.push(F1,j1,F1+1,F1+1,j1,j1+1)}}}let k=new c1.BufferGeometry;k.setAttribute("position",new c1.BufferAttribute(new Float32Array(V),3)),k.setAttribute("normal",new c1.BufferAttribute(new Int8Array(N),3,!0)),k.setAttribute("uv",new c1.BufferAttribute(new Uint16Array(Y),2,!0)),k.setAttribute("kind",new c1.BufferAttribute(new Uint8Array(M),1)),k.setAttribute("drop",new c1.BufferAttribute(new Uint8Array(W),1)),k.setAttribute("ao",new c1.BufferAttribute(new Uint8Array(G),1)),k.setAttribute("treeInfo",new c1.BufferAttribute(new Float32Array(L),3)),k.setIndex(new c1.BufferAttribute(new Uint32Array(A),1)),k.computeBoundingSphere();let _=new c1.Mesh(k,Q);return _.renderOrder=V8,_.layers.enable(3),_}function M0($,K,Q,H,U,J,I=new Set,B=[]){let D=new c1.Group;$.add(D);let V=new Set(z5.map(([B1,S])=>B1+","+S)),N=(B1)=>b5.some(([S,w,X])=>(B1[1]-S)**2+(B1[2]-w)**2<X*X),Y=[],M=[];K.forEach((B1,S)=>{if(!V.has(B1[1]+","+B1[2])&&!N(B1)&&!I.has(B1))Y.push(B1),M.push(Number(U[S])||0)});let W=new Uint8Array(Y.length),G=new Uint8Array(Y.length),L=new c1.ShaderMaterial({uniforms:k8,vertexShader:u5,fragmentShader:p5,side:c1.DoubleSide,defines:{INSTANCED:1}}),A=new c1.ShaderMaterial({uniforms:k8,vertexShader:u5,fragmentShader:p5,side:c1.DoubleSide}),k=new c1.Object3D,_=new Map,E=new Map,j=!1,P,T=B3[L2().treeDetail]||B3[2],z=[],c=!1,r=null,e=0,i=null,h=!1,l=()=>!L2().treeDetail;k8.treeClumps.value=l()?0:1;let b=new Set,q=0,X1=(B1)=>Math.abs(Math.round(B1[1]*7+B1[2]*13))%2,t=(B1)=>Math.abs(Math.sin(B1[1]*12.9898+B1[2]*78.233)*43758.5453)%1,Q1=(B1)=>{let[,S,w,X]=B1;return k.position.set(S,H(S,w),w),k.rotation.set(0,Math.abs(S*19+w*37)%6.28,0),k.scale.setScalar(X),k.updateMatrix(),k.matrix};function D1(B1){let S=M[B1];return S===1?5:S===2?7:S===3?4:S===4?2:S===5?9:0}let I1=E8.then(()=>Promise.all([Z7("trees-species.bin.gz"),O2("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((B1)=>B1.ok?B1.json():null).catch(()=>null),Y8(()=>m2("art/3d/tree-atlas.webp")),b8()])).then(([B1,S,w,X])=>{X.flipY=!1,X.anisotropy=4,X.generateMipmaps=!0,X.minFilter=c1.LinearMipmapLinearFilter,k8.treeAtlas.value=X,k8.treeBark.value=S.barkCells.map((u)=>new c1.Vector4(...u));let C=new Map;K.forEach((u,K1)=>C.set(u,K1)),Y.forEach((u,K1)=>{let o=w?.species?.[C.get(u)];W[K1]=o===void 0?D1(K1):parseInt(o,36),G[K1]=w?.paint?.[C.get(u)]==="1"?16:0;let A1=w?.scale?.[C.get(u)];if(A1)Y[K1]=[u[0],u[1],u[2],A1]});let g=new Map,s=(u)=>{if(!g.has(u))g.set(u,K7(B1,S,u));return g.get(u)},$1=(u,K1)=>{let o=0,A1=0,G1=0,w1=u.map((J2)=>{let y1=s(B0[W[J2]]+(K1?"-farlow-":"-far-")+X1(Y[J2]));return o+=y1.attributes.position.count,A1+=y1.index.count,y1.userData.coarse??=X7(y1)||Array.from(y1.index.array),G1+=y1.userData.coarse.length,y1}),R=new Float32Array(o*3),p=new Int8Array(o*3),m=new Uint16Array(o*2),d=new Uint8Array(o),a=new Uint8Array(o),U1=new Uint8Array(o),_1=new Float32Array(o*3),k1=new Uint32Array(A1),x1=new Uint32Array(G1),L1=new Map,M1=0,v1=0,O1=0;u.forEach((J2,y1)=>{let r1=w1[y1],m1=r1.attributes.position.count,h1=Q1(Y[J2]).elements,Z1=r1.attributes.position.array,S1=r1.attributes.normal.array,l1=W[J2],H2=t(Y[J2]);for(let t1=0,B2=3*M1;t1<m1;t1++,B2+=3){let e1=Z1[3*t1],C2=Z1[3*t1+1],s1=Z1[3*t1+2];R[B2]=h1[0]*e1+h1[4]*C2+h1[8]*s1+h1[12],R[B2+1]=h1[1]*e1+h1[5]*C2+h1[9]*s1+h1[13],R[B2+2]=h1[2]*e1+h1[6]*C2+h1[10]*s1+h1[14];let n2=S1[3*t1],R2=S1[3*t1+1],q2=S1[3*t1+2],h2=h1[0]*n2+h1[4]*R2+h1[8]*q2,T2=h1[1]*n2+h1[5]*R2+h1[9]*q2,a2=h1[2]*n2+h1[6]*R2+h1[10]*q2,X2=127/(Math.hypot(h2,T2,a2)||1);p[B2]=Math.round(h2*X2),p[B2+1]=Math.round(T2*X2),p[B2+2]=Math.round(a2*X2),_1[B2]=l1,_1[B2+1]=H2,_1[B2+2]=1}m.set(r1.attributes.uv.array,M1*2),d.set(r1.attributes.kind.array,M1),a.set(r1.attributes.drop.array,M1),U1.set(r1.attributes.ao.array,M1);for(let t1=0;t1<r1.index.count;t1++)k1[v1+t1]=r1.index.array[t1]+M1;for(let t1 of r1.userData.coarse)x1[O1++]=t1+M1;L1.set(J2,{start:M1,count:m1,template:r1}),M1+=m1,v1+=r1.index.count});let C1=new c1.BufferGeometry;C1.setAttribute("position",new c1.BufferAttribute(R,3)),C1.setAttribute("normal",new c1.BufferAttribute(p,3,!0)),C1.setAttribute("uv",new c1.BufferAttribute(m,2,!0)),C1.setAttribute("kind",new c1.BufferAttribute(d,1)),C1.setAttribute("drop",new c1.BufferAttribute(a,1)),C1.setAttribute("ao",new c1.BufferAttribute(U1,1)),C1.setAttribute("treeInfo",new c1.BufferAttribute(_1,3)),C1.setIndex(new c1.BufferAttribute(k1,1));let p1=new c1.Mesh(C1,A);p1.renderOrder=V8,p1.layers.enable(3),p1.userData.full=C1.index,p1.userData.coarse=new c1.BufferAttribute(x1,1),C1.computeBoundingSphere();for(let J2 of L1.values())J2.mesh=p1;return{mesh:p1,refs:L1}},J1=()=>{let u=new Map;return Y.forEach((K1,o)=>{let A1=[Math.floor(K1[1]/y5),Math.floor(K1[2]/y5)].join("/");if(!u.has(A1))u.set(A1,[]);u.get(A1).push(o)}),[...u.values()]},x=(u,K1)=>{for(let o of z)D.remove(o),o.geometry.dispose();z=[],_.clear(),c=K1,r=null;for(let{mesh:o,refs:A1}of u){if(h)o.geometry.setIndex(o.userData.coarse);D.add(o),z.push(o);for(let[G1,w1]of A1)_.set(G1,w1)}for(let o of new Set([...b,...j1]))Y1(o,!1)};if(i=(u,K1=!1)=>{let o=++e,A1=J1();if(!K1){x(A1.map((R)=>$1(R,u)),u);return}let G1=[];r=u;let w1=()=>{if(o!==e){for(let R of G1)R.mesh.geometry.dispose();return}if(G1.push($1(A1[G1.length],u)),G1.length<A1.length){h5(w1);return}x(G1,u),Q()};h5(w1)},i(l()),B.length)D.add(Q7(B,H,A));for(let u of B0)for(let K1 of[0,1]){let o=u+"-near-"+K1,A1=s(o).clone();A1.setAttribute("treeInfo",new c1.InstancedBufferAttribute(new Float32Array(Math.max(B3[2].count,T.count)*3),3));let G1=new c1.InstancedMesh(A1,L,Math.max(B3[2].count,T.count));G1.renderOrder=V8,G1.layers.enable(3),G1.count=0,G1.frustumCulled=!1,D.add(G1),E.set(o,G1)}if(j=!0,Q(),J?.(),F1)a1(F1);if(P)Z2(...P)}).catch((B1)=>console.warn("Trees",B1));function Y1(B1,S){let{mesh:w,start:X,count:C}=_.get(B1),g=w.geometry.attributes.kind,s=_.get(B1).kinds??=g.array.slice(X,X+C);if(S)g.array.set(s,X);else g.array.fill(9,X,X+C);g.addUpdateRange(X,C),g.needsUpdate=!0}let F1=null,j1=new Set,E1=(B1)=>{let S=B1[1]-F1.x,w=B1[2]-F1.z,X=S*F1.dx+w*F1.dz;return X>-(F1.back??F1.r)&&X<F1.length&&Math.abs(S*F1.dz-w*F1.dx)<F1.r+3.4*B1[3]};function a1(B1){if(F1=B1,!j)return;for(let S of j1)if(!b.has(S))Y1(S,!0);if(j1=new Set,F1)Y.forEach((S,w)=>{if(E1(S)){if(j1.add(w),!b.has(w))Y1(w,!1)}});if(q=0,P)Z2(...P);Q()}function Z2(B1,S,w=P?.[2]){if(P=[B1.clone(),S,w],!j)return;let X=T.flat?T.radius:Math.min(T.radius,S*1.1+26),C=w?Math.sin(w.azimuth):0,g=w?Math.cos(w.azimuth):0,s=w?Math.sin(w.pitch):1,$1=w?Math.cos(w.pitch):0,J1=w&&!T.flat?(K1)=>{let o=K1[1]-B1.x,A1=K1[2]-B1.z;return Math.hypot(o*g-A1*C,(o*C+A1*g)*s-5.5*K1[3]*$1)}:(K1)=>Math.hypot(K1[1]-B1.x,K1[2]-B1.z),x=S<=T.span*(b.size?1.15:1)?Y.map((K1,o)=>[J1(K1),o]).filter(([K1,o])=>K1<X&&!j1.has(o)).sort((K1,o)=>K1[0]-o[0]).slice(0,T.count):[],u=new Set(x.map(([,K1])=>K1));if(Math.abs(S-q)<q*0.12&&u.size===b.size&&[...u].every((K1)=>b.has(K1)))return;for(let K1 of b)if(!u.has(K1))Y1(K1,!j1.has(K1));for(let K1 of E.values())K1.count=0,K1.visible=!1;for(let[K1,o]of x){let A1=Y[o],G1=E.get(B0[W[o]]+"-near-"+X1(A1)),w1=G1.geometry.attributes.treeInfo;if(G1.count>=G1.instanceMatrix.count)continue;if(!b.has(o))Y1(o,!1);G1.visible=!0;let R=T.flat?0:c1.MathUtils.smoothstep(K1,X*0.35,X);w1.setXYZ(G1.count,W[o]+G[o],t(A1),T.detail*(1-0.7*R)),w1.needsUpdate=!0,G1.setMatrixAt(G1.count++,Q1(A1)),G1.instanceMatrix.needsUpdate=!0}b=u,q=S,Q()}return c2((B1,S)=>{T=B3[S.treeDetail]||B3[2],q=0,k8.treeClumps.value=S.treeDetail>0?1:0;let w=!S.treeDetail;if(i){if(w===c)e++,r=null;else if(w!==r)i(w,!0)}if(P)Z2(...P)}),{group:D,update:Z2,loaded:I1.then(()=>{},()=>{}),coarse(B1){if(B1===h)return;h=B1;for(let S of z)S.geometry.setIndex(B1?S.userData.coarse:S.userData.full)},cut(B1){if(B1!==F1&&(B1||F1))a1(B1)},season(B1,S){if(S!==void 0)k8.treeDay.value=S},renderShadow(B1,S,w){if(!j)return;let X=w.layers.mask,C=S.background,g=B1.autoClear;k8.treeDepth.value=1,w.layers.set(3),S.background=null,B1.autoClear=!1,B1.render(S,w),k8.treeDepth.value=0,w.layers.mask=X,S.background=C,B1.autoClear=g}}}var m5=()=>b2.tier!=="low",Y7="2",w3=new Map;function B7($,K){if(!w3.has($))w3.set($,O2($+"facade-layout.json"+c5(K),{tries:3}).catch((Q)=>{throw w3.delete($),Q}));return w3.get($)}var c5=($)=>($?$+"&":"?")+"atlas="+Y7;async function H0($,K,Q,H){let[U,...J]=await Promise.all([B7($,K),...["colour","mask"].map((I)=>Y8(()=>m2($+"facade-"+I+Q+".webp"+c5(K),{priority:H}),{tries:3}))]);for(let I of J)I.anisotropy=4;return{textures:J,layout:U}}var d5="orbit-worker.js?v=overview11";async function V0($,K){let Q=globalThis.campusWorkers?.pop()||null;if(!Q&&typeof Worker==="function")Q=new Worker(d5),Q.onerror=(Y)=>{Y.preventDefault?.(),Q.failed=!0};let H=await K,U=H.geometryRevision?"?v="+encodeURIComponent(H.geometryRevision):"",J=$+"campus.bin.gz"+U,I=()=>O2(J,{read:"blob",options:{cache:"reload"},tries:3}),B=$3($+"campus-first.bin.gz"),D=O2(B||J,{read:"blob",fetcher:l2}).then((Y)=>({blob:Y}),(Y)=>({error:Y}));return{catalog:H,geometry:D,appearance:()=>H0($,U,"-preview").then((Y)=>({atlas:Y,full:!1}),()=>H0($,U,"").then((Y)=>({atlas:Y,full:!0}))).catch((Y)=>{return console.warn("Building appearance",$,Y),null}),revision:U,reload:I,full:B?()=>O2(J,{read:"blob",tries:3}):null,worker:Q}}function M7($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function N0($,K,Q,H,U,J,I,B,D=()=>""){let{catalog:V,revision:N}=K,Y=V.models,M=L5($,V,I,J,Q),W=new Uint8Array(Y.length),G=new W1.DataTexture(W,Y.length,1,W1.RedFormat,W1.UnsignedByteType);G.needsUpdate=!0;let L=new W1.TextureLoader,A=()=>b2.tier==="low"?1:4,k=L.load("art/3d/materials-preview.webp",Q);k.anisotropy=A();let _=new W1.DataTexture(Uint8Array.from(Y.flatMap((F)=>[i3[F.id]||0,Math.round(255*M7(D(F.id)))])),Y.length,1,W1.RGFormat);_.needsUpdate=!0;let E=(F)=>Y.flatMap((v)=>v[F]?[...v[F].map((f)=>Math.min(255,Math.round(f*128))),255]:[0,0,0,0]),j=new W1.DataTexture(Uint8Array.from([...E("tone"),...E("roofTone")]),Y.length,2,W1.RGBAFormat);j.needsUpdate=!0;let P=!1,T=!1,z=Y.some((F)=>i3[F.id]),c={...J,...Y5,...C5(Y,I),finishes:{value:_},tones:{value:j},masonry:{value:k},masonryReady:{value:0},palette:{value:k},paletteNormal:{value:k},paletteDetail:{value:0},visibility:{value:G},count:{value:Y.length},clipLo:{value:Array.from({length:8},()=>new W1.Vector3)},clipHi:{value:Array.from({length:8},()=>new W1.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},r=new Float32Array(Y.length*8);for(let[F,v]of Y.entries())r.set(v.bounds.slice(0,3),F*8),r.set(v.bounds.slice(3).map((f,V1)=>Math.max(0.01,f-v.bounds[V1])),F*8+4);let e=new W1.DataTexture(r,2,Y.length,W1.RGBAFormat,W1.FloatType);e.needsUpdate=!0,Object.assign(c,{boxTexture:{value:e},facadeCrisp:{value:m5()},faceColour:{value:k},faceMask:{value:k},faceReady:{value:0},faceRects:{value:k},faceGutter:{value:2},faceAtlas:{value:new W1.Vector2(1,1)}});let i=new Map;c2(()=>{c.facadeCrisp.value=m5(),i.clear(),k.anisotropy=A(),k.needsUpdate=!0,Q()});function h(F,v,f){if(Date.now()<(i.get(F)||0))return;i.set(F,1/0),m2(v,{priority:"low",flipY:!0}).then((V1)=>{if(O1){V1.dispose();return}V1.anisotropy=A(),f(V1),Q()},()=>i.set(F,Date.now()+30000))}let l=!1,b=0;function q(F){if(F.value>0)return;let v=performance.now();F.value=0.001;let f=(V1)=>{if(O1)return;let q1=Math.min(1,(V1-v)/450);if(F.value=Math.max(0.001,1-(1-q1)*(1-q1)*(1-q1)),Q(),q1<1)requestAnimationFrame(f)};requestAnimationFrame(f)}function X1({textures:[F,v],layout:f}){if(c.faceReady.value)c.faceColour.value.dispose(),c.faceMask.value.dispose();if(c.faceRects.value===k){let V1=new Map(f.ids.map((g1,V2)=>[g1,V2])),q1=new Float32Array(Y.length*20);for(let[g1,V2]of Y.entries()){let n1=V1.get(V2.id);if(n1!==void 0)q1.set(f.rects.slice(n1*20,n1*20+20),g1*20)}let f1=new W1.DataTexture(q1,5,Y.length,W1.RGBAFormat,W1.FloatType);f1.needsUpdate=!0,c.faceRects.value=f1,c.faceAtlas.value.set(...f.size),c.faceGutter.value=f.gutter}c.faceColour.value=F,c.faceMask.value=v,q(c.faceReady)}function t(F,v=!1){let f=F?I.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(v)f.SOLID=1;return new W1.ShaderMaterial({side:W1.DoubleSide,uniforms:c,defines:f,vertexShader:`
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
        ${R5}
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
        ${p2}
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;
        uniform float facadeCrisp;
        #else
        varying vec4 vRoof;
        #endif
        ${B5}
        #ifdef FACADES
        ${q5}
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
        }`})}let Q1=t(!0),D1=t(!1),I1=t(!0,!0),Y1=t(!1,!0);Z0(D1),Z0(Y1);let F1=!1,j1=!1,E1=null;function a1(){if(j1||O1)return;j1=!0;let F=new W1.BufferGeometry;F.setAttribute("position",new W1.Float32BufferAttribute(new Float32Array(9),3)),F.setAttribute("tint",new W1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),F.setAttribute("owner",new W1.Float32BufferAttribute(new Float32Array(3),1)),F.setAttribute("roofNormal",new W1.Int8BufferAttribute(new Int8Array(12),4,!0));let v=new W1.Group;v.add(new W1.Mesh(F,Y1),new W1.Mesh(F,I1));for(let f of v.children)f.frustumCulled=!1;C8(v,()=>{if(F.dispose(),O1)return;F1=!0,B1(),Q()})}let Z2=()=>new Set(y1.map((F)=>F.owner));function B1(){if(!F1)return;let F=Z2(),v=new Set;for(let f1 of q2.keys())v.add(f1);let f=(f1,g1)=>{let V2=!v.has(f1)&&W[f1]===255,n1=V2&&!F.has(f1)?Y1:V2?X(f1,g1):D1;if(!Array.isArray(n1)&&g1.geometry.groups.length)g1.geometry.clearGroups(),g1.geometry.userData.splitKey=null;if(g1.material!==n1){g1.material=n1;let $2=Array.isArray(n1)?D1:n1;for(let M2 of g1.children)if(M2.material===D1||M2.material===Y1)M2.material=$2}};for(let[f1,g1]of u)f(f1,g1);let V1=X2?.requested();if(V1!=null&&X2.showing(V1))for(let f1 of X2.meshes())f(V1,f1);let q1=(f1)=>v.has(f1)||F.has(f1);if(E1)for(let[f1,g1]of x.entries())w(g1,E1[f1],q1);if(m1)w(m1,null,q1,v.size+F.size)}let S=[I1,Q1];function w(F,v,f,V1){let q1=F.geometry,f1=I1,g1=null,V2=v?v.some(f):V1>0;if(V2&&!l1.size)f1=Q1;else if(V2){f1=S,g1=[];let n1=($2,M2)=>{let A2=l1.get($2);if(!A2||!A2[1])return;let N2=g1.at(-1);if(N2&&N2[2]===M2&&N2[0]+N2[1]===A2[0])N2[1]+=A2[1];else g1.push([A2[0],A2[1],M2])};if(v)for(let $2 of v)n1($2,f($2)?1:0);else for(let $2 of l1.keys())n1($2,f($2)?1:0)}if(!g1&&!q1.groups.length){F.material=f1;return}if(q1.clearGroups(),g1)for(let[n1,$2,M2]of g1)q1.addGroup(n1,$2,M2);F.material=f1}function X(F,v){let f=y1.slice(0,8).filter((g1)=>g1.owner===F).map((g1)=>g1.box),V1=f.map((g1)=>g1.join(",")).join(";"),q1=v.geometry,f1=v.userData.split;if(f1?.key!==V1){let g1=q1.getAttribute("position").array,V2=q1.getAttribute("position").count,$2=[],M2=-1,A2=0,N2=(S2)=>{if(M2>=0&&M2<2&&S2>A2)$2.push([A2,S2-A2,M2])};for(let S2=0;S2<V2/3;S2++){let k2=S2*9,o2=!0,i2=!1;for(let $8 of f){let P8=!1,z1=!0;for(let o1=0;o1<3;o1++){let v2=g1[k2+o1],M8=g1[k2+3+o1],S8=g1[k2+6+o1];if(v2<$8[o1]-0.01&&M8<$8[o1]-0.01&&S8<$8[o1]-0.01||v2>$8[o1+3]+0.01&&M8>$8[o1+3]+0.01&&S8>$8[o1+3]+0.01)P8=!0;if(!(Math.min(v2,M8,S8)>$8[o1]+0.01&&Math.max(v2,M8,S8)<$8[o1+3]-0.01))z1=!1}if(z1){i2=!0;break}if(!P8)o2=!1}let G8=i2?M2===1?1:2:o2?0:1;if(G8!==M2)N2(S2*3),M2=G8,A2=S2*3}N2(V2);let D8=[];for(let S2 of $2){let k2=S2[2]===0&&S2[1]<3000?[S2[0],S2[1],1]:S2,o2=D8.at(-1);if(o2&&o2[2]===k2[2]&&k2[0]-o2[0]-o2[1]<=(k2[2]===1?3000:0))o2[1]=k2[0]+k2[1]-o2[0];else D8.push([...k2])}f1=v.userData.split={key:V1,groups:D8,materials:f1?.materials||[Y1,D1]}}if(q1.userData.splitKey!==V1||!q1.groups.length){q1.clearGroups();for(let[g1,V2,n1]of f1.groups)q1.addGroup(g1,V2,n1);q1.userData.splitKey=V1}return f1.materials}let C=new W1.BufferGeometry;C.setAttribute("position",new W1.Float32BufferAttribute(new Float32Array(9),3)),C.setAttribute("tint",new W1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),C.setAttribute("owner",new W1.Float32BufferAttribute(new Float32Array(3),1));let g=new W1.Mesh(C,Q1);g.frustumCulled=!1,$.add(g);let s,$1=null,J1=0,x=[],u=new Map,K1=new Map,o=new W1.Vector3,A1=new W1.Matrix4,G1=new W1.Frustum,w1=new W1.Frustum,R=new W1.Matrix4,p=new W1.Vector3,m=new W1.Vector2,d=Y.map((F)=>new W1.Box3(new W1.Vector3(...F.bounds.slice(0,3)),new W1.Vector3(...F.bounds.slice(3)))),a=d.map((F)=>F.getSize(new W1.Vector3).length()),U1=new Map,_1=3,k1=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),x1=new Set,L1=[],M1=[],v1=new Set,O1=!1,C1=!1,p1=new Float64Array(Y.length),J2=new Set,y1=[];for(let F=0;F<Y.length;F++){let v=Y[F],f=Math.floor(v.origin[0]/180)+","+Math.floor(v.origin[2]/180);if(!K1.has(f))K1.set(f,[]);K1.get(f).push({index:F,origin:v.origin,count:v.count,offset:v.offset,retint:v.retint,bounds:v.bounds})}function r1(F,v){let f=new W1.BufferGeometry;if(f.setAttribute("position",new W1.BufferAttribute(F.position,3)),f.setAttribute("tint",new W1.BufferAttribute(F.tint,4,!0)),f.setAttribute("owner",new W1.BufferAttribute(F.owner,1)),F.roof)f.setAttribute("roofNormal",new W1.BufferAttribute(F.roof,4,!0));if(F.box&&F.box[0]<=F.box[3]){let q1=F.box;f.boundingBox=new W1.Box3(new W1.Vector3(q1[0],q1[1],q1[2]),new W1.Vector3(q1[3],q1[4],q1[5])),f.boundingSphere=f.boundingBox.getBoundingSphere(new W1.Sphere)}else S5(f,F.position);let V1=new W1.Mesh(f,v);if(V1.renderOrder=V8,v===Q1)V1.layers.enable(2),$.add(V1);else C8(V1,()=>{if(!V1.userData.gone)$.add(V1),Q()});return V1}let m1=null,h1=!1;function Z1(F,v,f){let V1=new W1.BufferGeometry;V1.setAttribute("position",new W1.BufferAttribute(F.position,3)),V1.setAttribute("tint",new W1.BufferAttribute(F.tint,4,!0)),V1.setAttribute("owner",new W1.BufferAttribute(F.owner,1));let q1=F.position;for(let[g1,[V2,n1]]of v.entries()){let $2=new W1.BufferGeometry;for(let N2 of["position","tint","owner"])$2.setAttribute(N2,V1.getAttribute(N2));$2.setDrawRange(V2,n1);let M2=$2.boundingBox=new W1.Box3;if(f&&n1)M2.min.fromArray(f,g1*6),M2.max.fromArray(f,g1*6+3);else for(let N2=V2;N2<V2+n1;N2++)M2.expandByPoint(o.set(q1[N2*3],q1[N2*3+1],q1[N2*3+2]));$2.boundingSphere=M2.getBoundingSphere(new W1.Sphere);let A2=new W1.Mesh($2,Q1);A2.renderOrder=V8,A2.layers.enable(2),$.add(A2),x.push(A2)}let f1=[...K1.values()];if(f1.length===v.length)E1=f1.map((g1)=>g1.map((V2)=>V2.index));if(f){V1.boundingBox=new W1.Box3;for(let g1 of x)V1.boundingBox.union(g1.geometry.boundingBox);V1.boundingSphere=V1.boundingBox.getBoundingSphere(new W1.Sphere)}else V1.computeBoundingBox(),V1.computeBoundingSphere();m1=new W1.Mesh(V1,Q1),m1.renderOrder=V8,m1.visible=!1,$.add(m1);for(let g1 of J2)B2(g1,!0);for(let g1 of new Set(y1.map((V2)=>V2.owner)))C2(g1)}let S1=new Map,l1=new Map;function H2(F=(v)=>Y[v].count){l1.clear();let v=0;for(let f of K1.values())for(let V1 of f){let q1=F(V1.index);l1.set(V1.index,[v,q1*3]),v+=q1*3}}H2();function t1(F,v){let[f,V1]=l1.get(v);F.addUpdateRange(f*3,V1*3),F.needsUpdate=!0}function B2(F,v){if(!m1)return;let f=m1.geometry.getAttribute("position"),V1=f.array,[q1,f1]=l1.get(F);if(v&&!S1.has(F)){if(!f1)return;S1.set(F,V1.slice(q1*3,(q1+f1)*3));for(let g1=q1+1;g1<q1+f1;g1++)V1.copyWithin(g1*3,q1*3,q1*3+3);t1(f,F)}else if(!v&&S1.has(F))V1.set(S1.get(F),q1*3),S1.delete(F),t1(f,F)}let e1=new Map;function C2(F){if(!m1)return;let v=m1.geometry.getAttribute("position"),f=v.array,V1=e1.get(F);if(V1)V1.idx.forEach((n1,$2)=>f.set(V1.keep.subarray($2*3,$2*3+3),n1*3)),e1.delete(F);let q1=y1.filter((n1)=>n1.owner===F).map((n1)=>n1.box),f1=[],[g1,V2]=l1.get(F);if(q1.length)for(let n1=g1;n1<g1+V2;n1+=3){let $2=(f[n1*3]+f[n1*3+3]+f[n1*3+6])/3,M2=(f[n1*3+1]+f[n1*3+4]+f[n1*3+7])/3,A2=(f[n1*3+2]+f[n1*3+5]+f[n1*3+8])/3;if(q1.some((N2)=>$2>N2[0]&&$2<N2[3]&&M2>N2[1]&&M2<N2[4]&&A2>N2[2]&&A2<N2[5]))f1.push(n1,n1+1,n1+2)}if(f1.length){let n1=new Float32Array(f1.length*3);f1.forEach(($2,M2)=>n1.set(f.subarray($2*3,$2*3+3),M2*3));for(let $2=0;$2<f1.length;$2+=3){let M2=f1[$2]*3;for(let A2 of[f1[$2+1],f1[$2+2]])f.set(f.subarray(M2,M2+3),A2*3)}e1.set(F,{idx:f1,keep:n1})}t1(v,F)}let s1=new Set,n2=0,R2=null,q2=new Map;function h2(F){n2=0;for(let[v,f]of q2){let V1=Math.min(1,(F-f.start)/200);if(W[v]=Math.round(f.from+(f.to-f.from)*V1),V1===1){if(q2.delete(v),!f.to&&u.has(v))u.get(v).visible=!1}}if(G.needsUpdate=!0,B1(),Q(),q2.size)n2=requestAnimationFrame(h2)}function T2(F,v){let f=v?255:0;if(q2.get(F)?.to===f||!q2.has(F)&&W[F]===f)return;if(q2.set(F,{from:W[F],to:f,start:performance.now()}),B1(),!n2)n2=requestAnimationFrame(h2)}function a2(){B1();for(let F of s1){let v=u.get(F);if(v)v.visible=!X2.showing(F);let f=v||X2.showing(F)?255:0;T2(F,f!==0)}Q()}let X2=P5(Y,N,(F)=>r1(F,D1),(F)=>{F.userData.gone=!0,$.remove(F),F.geometry.dispose()},a2);function x2(F){let v=u.get(F);if(!v)return;v.userData.gone=!0,$.remove(v),v.geometry.dispose();for(let f of v.children)f.geometry.dispose();u.delete(F),W[F]=0,G.needsUpdate=!0}function q8(){if(!B()||!C1||O1)return;while(x1.size<_1){let F=(V1)=>!u.has(V1)&&!v1.has(V1)&&!x1.has(V1),v=L1.find(F)??M1.find(F);if(v===void 0)return;x1.add(v);let f=Y[v];s.postMessage({key:v,url:I+"models/"+f.file+".bin.gz"+N,roofs:!0,glazing:!0,groups:[[{index:v,origin:f.origin,offset:0,count:f.detail,retint:f.retint}]]})}}function f8(F){if(O1||C1)return;if(++J1>=3){console.error(I+"campus.bin.gz",F),U();return}K.full=null,console.warn("Retrying overview",I,F),setTimeout(()=>{if(O1)return;K.reload().then((v)=>{$1={...$1,compressed:v},s.postMessage($1)},(v)=>{console.error(I+"campus.bin.gz",v),U()})},g3(J1))}function w8(){if(K.worker?.failed)K.worker.terminate();s=K.worker&&!K.worker.failed?K.worker:new Worker(d5),K.worker=null,s.onmessage=w2,s.onerror=(F)=>{if(F.preventDefault?.(),s.terminate(),O1)return;if(++T8>=3){console.error("Geometry worker",I,F.message),U();return}setTimeout(()=>{if(O1)return;if(w8(),x1.clear(),!C1&&$1)s.postMessage($1);else q8();if(P2&&!_8)p8.then(y8)},g3(T8))}}let T8=0;function w2({data:F}){if(O1)return;if(F.error){if(F.key==="base"){f8(F.error);return}if(F.key==="full"){G3(F.error);return}let v=F.key,f=(U1.get(v)||0)+1;if(U1.set(v,f),v1.add(v),x1.delete(v),f<3)setTimeout(()=>{v1.delete(v),q8()},f*1200);q8();return}if(F.batch){if(F.key==="base")$.remove(g),C.dispose();if(F.key==="full"){L8(F);return}if(F.key==="base"&&F.counts)H2((v)=>F.counts[v]);if(F.key==="base"&&F.ranges)Z1(F.batch,F.ranges,F.boxes);else if(F.key==="base"){let v=r1(F.batch,Q1);x.push(v)}else if(L1.includes(F.key)||M1.includes(F.key)){let v=L1.includes(F.key),f=r1(F.batch,D1);if(u.set(F.key,f),f.visible=v&&!X2.showing(F.key),v)T2(F.key,!0);let V1=T5(Y[F.key],F.key,I);if(V1){let q1=new W1.Mesh(V1,D1);q1.renderOrder=V8,f.add(q1)}B1()}Q()}if(F.done){if(F.key==="full")return;if(F.key==="base"){if(!C1)C1=!0,H(),a1();if(K.full&&!P2)P2=!0,p8.then(y8)}else x1.delete(F.key);q8()}}let P2=!1,_8=!1,o8=0;function y8(){if(O1)return;K.full().then((F)=>{if(!O1)s.postMessage({key:"full",compressed:F,groups:[...K1.values()],merged:!0})},G3)}function G3(F){if(O1)return;if(++o8<3)setTimeout(y8,g3(o8));else console.warn("Full overview",I,F?.message||F)}function L8({batch:F,ranges:v,boxes:f}){if(O1||!F||_8)return;_8=!0;for(let V1 of x)$.remove(V1),V1.geometry.dispose();if(x.length=0,m1)$.remove(m1),m1.geometry.dispose(),m1=null;S1.clear(),e1.clear(),H2(),Z1(F,v,f),m1.visible=h1;for(let V1 of x)V1.visible=!h1;B1(),Q()}w8(),K.geometry.then(({blob:F,error:v})=>{if(v){console.error("Overview geometry",I,v),U();return}$1={key:"base",compressed:F,groups:[...K1.values()],merged:!0},s.postMessage($1)});let U3=d.reduce((F,v)=>F.union(v),new W1.Box3),i8=null;function s8(){return i8??=K.appearance().then((F)=>{if(!F||O1)return;if(l){for(let v of F.atlas.textures)v.dispose();return}X1(F.atlas),l=F.full,Q()}),i8}K.geometry=null;let h8=!1;function I3(){if(h8||!R2||O1)return;h8=!0,queueMicrotask(()=>{if(h8=!1,!O1)u8.update(...R2)})}let u8={inView(F){return F.updateMatrixWorld(),G1.setFromProjectionMatrix(A1.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse)),G1.intersectsBox(U3)},requestAppearance:s8,surfaces(){return m1?{position:m1.geometry.getAttribute("position").array,owner:m1.geometry.getAttribute("owner").array,models:Y}:null},setWide(F){if(h1=F,!m1||m1.visible===F)return;m1.visible=F;for(let v of x)v.visible=!F},shadowPass(F){if(!m1)return;if(h1){if(F)m1.layers.enable(2);else m1.layers.disable(2);return}m1.visible=F;for(let v of x)v.visible=!F;if(F)m1.layers.enable(2);else m1.layers.disable(2)},update(F,v,f,V1){if(R2=[F,v,f,V1],A1.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),G1.setFromProjectionMatrix(A1),!i8&&G1.intersectsBox(U3))P3.then(s8);let q1=f/Math.max(1,v.clientHeight);if(C1&&q1<1.5)M(G1);if(o.copy(p).project(F),p.copy(F.position),Math.hypot(o.x,o.y)<2)m.set(-o.x,-o.y);else m.set(0,0);if(m.lengthSq()>0.000001)m.normalize();R.makeScale(0.5555555555555556,0.5555555555555556,1),R.elements[12]=-m.x*0.35,R.elements[13]=-m.y*0.35,w1.setFromProjectionMatrix(R.multiply(A1));let f1=[],g1=[];for(let z1=0;z1<Y.length;z1++){let o1=Y[z1];if(J2.has(z1)||!w1.intersectsBox(d[z1]))continue;let v2=a[z1]*v.clientHeight/f,M8=s1.has(z1),S8=o1.id===V1;if(v2<(M8?41:62)&&!S8)continue;o.fromArray(o1.origin).project(F);let E3=Math.hypot(o.x,o.y);if(!G1.intersectsBox(d[z1])){g1.push([v2/(1+0.8*E3)*(1+0.6*Math.max(0,(o.x*m.x+o.y*m.y)/Math.max(E3,0.001))),z1]);continue}f1.push([S8?1/0:v2,z1,M8])}f1.sort((z1,o1)=>o1[0]-z1[0]),g1.sort((z1,o1)=>o1[0]-z1[0]);let{triangleBudget:V2,nearModels:n1,textureSize:$2}=L2(),M2=$2>=1024;L1=[];let A2=0;if(k1)f1.length=g1.length=0;for(let z1 of[!0,!1])for(let[o1,v2,M8]of f1){if(M8!==z1&&o1!==1/0||L1.includes(v2))continue;if(L1.length&&(A2+Y[v2].detail>V2||L1.length>=n1))continue;L1.push(v2),A2+=Y[v2].detail}M1=[];let N2=0;for(let[,z1]of g1){if(M1.length>=n1/2||N2+Y[z1].detail>V2*0.5)break;M1.push(z1),N2+=Y[z1].detail}let D8=new Set(L1);if(s1=D8,M2&&C1&&!l&&Date.now()>=b)b=1/0,J3.then(()=>H0(I,N,"","low")).then((z1)=>{if(O1)return;X1(z1),l=!0,Q()}).catch(()=>{b=Date.now()+30000});if(C1&&!T)T=!0,J3.then(()=>{if(O1)return;let z1=Q5();if(z1.albedo!=="materials-preview")h(z1.albedo,"art/3d/"+z1.albedo+".webp",(o1)=>{c.palette.value=o1});if(z1.normal)h(z1.normal,"art/3d/"+z1.normal+".webp",(o1)=>{c.paletteNormal.value=o1,q(c.paletteDetail)})});if(C1&&z&&!c.masonryReady.value&&!P)P=!0,J3.then(()=>q3("campus-masonry")).then((z1)=>{if(O1)return;c.masonry.value=z1,q(c.masonryReady),Q()}).catch(()=>{}).finally(()=>{P=!1});let S2=null,k2=1/0;if(q1<0.125)for(let z1 of L1){if(!Y[z1].parts)continue;o.fromArray(Y[z1].origin).project(F);let o1=Y[z1].id===V1?0:Math.hypot(o.x,o.y)*(X2.showing(z1)?0.8:1);if(o1<0.9&&o1<k2)k2=o1,S2=z1}X2.update(S2);let o2=performance.now(),i2=new Set(M1);for(let z1 of L1)p1[z1]=o2;let G8=[...u.keys()].filter((z1)=>!D8.has(z1)&&!q2.has(z1)).sort((z1,o1)=>i2.has(o1)-i2.has(z1)||p1[o1]-p1[z1]),$8=0,P8=V2*(b2.tier==="low"?0.6:1);for(let z1 of G8)if(($8+=Y[z1].detail)>P8)x2(z1);for(let[z1,o1]of u)T2(z1,D8.has(z1)),o1.visible=(D8.has(z1)||W[z1]>0)&&!X2.showing(z1);q8()},inspect(F){let v=Y.findIndex((f)=>f.id===F);return{index:v,replaced:J2.has(v),mask:W[v],near:u.has(v),nearVisible:u.get(v)?.visible,parts:X2.showing(v),partMeshes:X2.meshes().length,desired:L1.includes(v),ahead:M1.includes(v),pending:[...x1]}},streaming(){let F=(v)=>[...v].map((f)=>Y[f].id);return{desired:F(L1),ahead:F(M1),near:F(u.keys()),pending:F(x1),failed:F(v1),triangles:L1.reduce((v,f)=>v+Y[f].detail,0),inView:Y.map((v,f)=>[v.id,w1.intersectsBox(d[f]),G1.intersectsBox(d[f]),Math.round(a[f]*R2[1].clientHeight/R2[2]),v.detail,W[f],J2.has(f),v.file,v.bounds.map((V1)=>Math.round(V1))]).filter((v)=>v[2]).map((v)=>v.join("|"))}},replace(F,v){let f=Y.findIndex((V1)=>V1.id===F);if(f<0)return!1;if(v){if(J2.add(f),q2.delete(f),L1=L1.filter((V1)=>V1!==f),s1.delete(f),x2(f),W[f]=255,X2.showing(f)||X2.requested()===f)X2.update(null);B2(f,!0)}else J2.delete(f),W[f]=0,B2(f,!1);return G.needsUpdate=!0,B1(),Q(),I3(),!0},clip(F,v,f){let V1=Y.findIndex((q1)=>q1.id===F);if(V1<0)return!1;if(y1=y1.filter((q1)=>q1.owner!==V1||!v.includes(q1.box)),f)for(let q1 of v)y1.push({owner:V1,box:q1});if(y1.length>8)console.warn("Too many clip boxes",y1.length);return y1.slice(0,8).forEach((q1,f1)=>{c.clipLo.value[f1].fromArray(q1.box,0),c.clipHi.value[f1].fromArray(q1.box,3),c.clipOwner.value[f1]=q1.owner}),c.clipCount.value=Math.min(8,y1.length),C2(V1),B1(),Q(),!0},pick(F){let v=F.intersectObjects([...u.values()].filter((f)=>f.visible).concat(X2.meshes(),x),!1);for(let f of v){let V1=f.object.geometry.getAttribute("owner").getX(f.face.a);if((f.object===m1||x.includes(f.object))&&W[V1])continue;return{id:Y[V1].id,distance:f.distance}}}};return u8}function l5($,K,Q,H,U){let J=Math.ceil(2*H/1.5),I=K-H,B=Q-H,D=new Float32Array(J*J).fill(-1e4),V=new Float32Array(J*J).fill(-1e4),N=new Float32Array(J*J).fill(1e4),Y=(W,G)=>[Math.floor((W-I)/1.5),Math.floor((G-B)/1.5)],M=(W,G,L,A,k,_)=>{let[E,j]=Y(W,G),[P,T]=Y(L,A);for(let z=Math.max(0,j);z<=Math.min(J-1,T);z++)for(let c=Math.max(0,E);c<=Math.min(J-1,P);c++){if(_&&!_(I+(c+0.5)*1.5,B+(z+0.5)*1.5))continue;let r=z*J+c;if(k>D[r])D[r]=k}};for(let{position:W,owner:G,models:L}of $.meshes){let A=new Uint8Array(L.length);L.forEach((k,_)=>{if(U.has(k.id))A[_]=1});for(let k=0;k+8<W.length;k+=9){let _=W[k],E=W[k+2],j=W[k+3],P=W[k+5],T=W[k+6],z=W[k+8],c=Math.min(_,j,T),r=Math.max(_,j,T),e=Math.min(E,P,z),i=Math.max(E,P,z);if(r<I||c>I+J*1.5||i<B||e>B+J*1.5)continue;if(A[G[k/3]])continue;let h=(j-_)*(z-E)-(T-_)*(P-E);if(Math.abs(h)<0.0001)continue;let l=Math.max(W[k+1],W[k+4],W[k+7]);if(r-c<1.5&&i-e<1.5){M(c,e,r,i,l);continue}let b=Math.sign(h);M(c,e,r,i,l,(q,X1)=>b*((j-_)*(X1-E)-(q-_)*(P-E))>=-0.6&&b*((T-j)*(X1-P)-(q-j)*(z-P))>=-0.6&&b*((_-T)*(X1-z)-(q-T)*(E-z))>=-0.6)}}for(let{id:W,bounds:G}of $.boxes||[]){if(U.has(W))continue;let L=(G[3]-G[0])*0.08,A=(G[5]-G[2])*0.08;M(G[0]+L,G[2]+A,G[3]-L,G[5]-A,G[4])}for(let[W,G,L,A,k]of $.trees||[]){if(Math.abs(W-K)>H+k||Math.abs(G-Q)>H+k)continue;let[_,E]=Y(W-k,G-k),[j,P]=Y(W+k,G+k);for(let T=Math.max(0,E);T<=Math.min(J-1,P);T++)for(let z=Math.max(0,_);z<=Math.min(J-1,j);z++){let c=I+(z+0.5)*1.5-W,r=B+(T+0.5)*1.5-G;if(c*c+r*r>k*k)continue;let e=T*J+z;V[e]=Math.max(V[e],L),N[e]=Math.min(N[e],A)}}return{n:J,x0:I,z0:B,solid:D,crown:V,crownLow:N}}function M3($,K,Q,H,U=!0,J=null){let I=Math.PI/180,B=Math.cos(H*I),D=[Math.sin(Q*I)*B,Math.sin(H*I),Math.cos(Q*I)*B],[V,N,Y,M,W,G]=K,L=Math.max(1,W-N),A=[],k=(h,l,b,q,X1,t)=>{let Q1=h*D[0]+l*D[2];if(Q1<0.12)return;for(let D1=0;D1<5;D1++)for(let[I1,Y1]of[[0,2],[0.3,1.2],[0.65,0.7]]){let F1=(D1+0.5)/5,j1=Math.min(1.5,L*0.3);A.push([b+(X1-b)*F1+h*0.6,N+j1+(L-j1)*I1*0.9,q+(t-q)*F1+l*0.6,Q1*Y1])}};k(0,1,V,G,M,G),k(0,-1,V,Y,M,Y),k(1,0,M,Y,M,G),k(-1,0,V,Y,V,G);for(let h=0;h<3;h++)for(let l=0;l<3;l++)A.push([V+(M-V)*(h+0.5)/3,W+0.3,Y+(G-Y)*(l+0.5)/3,0.35]);if(J)for(let h of[-3,0,3])for(let l of[1.2,3.5,Math.min(L,8)]){let b=J[0]+D[2]*h+D[0]*0.8,q=J[1]-D[0]*h+D[2]*0.8;A.push([b,N+l,q,3])}let{n:_,x0:E,z0:j,solid:P,crown:T,crownLow:z}=$,c=-1e4;for(let h=0;h<P.length;h++){if(P[h]>c)c=P[h];if(T[h]>c)c=T[h]}let r=1.0499999999999998/Math.max(0.2,Math.hypot(D[0],D[2])),e=0,i=0;for(let[h,l,b,q]of A){let X1=0;for(let t=r;;t+=r){let Q1=h+D[0]*t,D1=l+D[1]*t,I1=b+D[2]*t;if(D1>c)break;let Y1=Math.floor((Q1-E)/1.5),F1=Math.floor((I1-j)/1.5);if(Y1<0||F1<0||Y1>=_||F1>=_)break;let j1=F1*_+Y1;if(D1<P[j1]+2){X1=1;break}if(U&&D1<T[j1]&&D1>z[j1]){if(X1+=0.3,X1>=1){X1=1;break}}}e+=X1*q,i+=q}return i?e/i:0}var b3=35,x3=20,W0=14,D0=24;function n5($,K,Q,H,{turn:U=!0,maxPitch:J=b3,turnLimit:I=45,trees:B=!0,entrance:D=null}={}){let V=U?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((M)=>Math.abs(M)<=I):[0],N=[H];for(let M=Math.ceil((H+1)/5)*5;M<=J;M+=5)N.push(M);let Y={azimuth:Q,pitch:H,hidden:M3($,K,Q,H,B,D),cost:0};if(Y.cost=Y.hidden,Y.hidden<0.08)return Y;for(let M of V)for(let W of N){if(!M&&W===H)continue;let G=M3($,K,Q+M,W,B,D),L=G+0.0045*Math.abs(M)+0.006*(W-H);if(L<Y.cost)Y={azimuth:Q+M,pitch:W,hidden:G,cost:L}}return Y}function o5($,K,Q,{entrance:H=null,aspect:U=1,free:J=1,shift:I=0,low:B=0.22,extent:D=0,least:V=22,wall:N=0,roof:Y=1,over:M=Y}={}){let W=K*Math.PI/180,G=Q*Math.PI/180,L=Math.sin(W),A=Math.cos(W),k=Math.cos(W),_=-Math.sin(W),E=($[0]+$[3])/2,j=($[2]+$[5])/2,P=($[3]-$[0])/2,T=($[5]-$[2])/2,z=E,c=j;if(H)[z,c]=H;else if(Math.max(P,T)>10.5){let a1=0.92*Math.min(Math.abs(L)>0.001?P/Math.abs(L):1e9,Math.abs(A)>0.001?T/Math.abs(A):1e9);z=E+L*a1,c=j+A*a1}let r=0,e=0,i=0;for(let a1 of[$[0],$[3]])for(let Z2 of[$[2],$[5]])for(let B1 of[$[1],$[4]]){let S=a1-z,w=Z2-c,X=S*k+w*_;r=Math.min(r,X),e=Math.max(e,X),i=Math.max(i,-(S*L+w*A)*Math.sin(G)+(B1-$[1])*Math.cos(G))}let l=1.08*Math.min(e-r,H?90:1e9)/Math.max(U,0.8),b=i/((0.47+B)*J),q=D||Math.max(V,l,Math.min(b,1.5*Math.max(l,40)*Math.max(1,0.75/J))),X1=(N||$[4]-$[1])*Math.cos(G),t=Math.max(0,i-X1),Q1=I-B*J,D1=(a1)=>Math.max(0,(0.5-Q1)*a1-X1)/a1,Y1=[((a1)=>Math.min(t/a1,D1(a1)))(q),D1(q)];if(Y1[0]>M){if(q=Math.max(V,Math.min(q,X1/Math.max(0.05,0.5-Q1-Y))),D1(q)>Y)Q1=Math.min(I+0.08,0.5-Y-X1/q)}let F1=q*U,j1=Math.max(-F1/6,Math.min(F1/6,(r+e)/2)),E1=-Q1*q/Math.max(0.2,Math.sin(G));return{target:[z-L*E1+k*j1,$[1],c-A*E1+_*j1],extent:q,entrance:[z,c],width:e-r,roof:[...Y1,D1(q)]}}import*as U2 from"three";var i5={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},H3=48,v8=0.9,v3=1.12,H7=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],s5=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],V7=[0.25,0.2,0.06,0.24,0.28,0.1],G0={...T1,bikeExtras:{value:1},bikeScale:{value:0.05}},N7=`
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
${p2}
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
}`;function D7(){let $=[],K=[],Q=[],H=[];function U(W,G,L,A,k,_,E){let j=[W,G,L,A];for(let P of[0,1,2,0,2,3])$.push(...j[P]),K.push(...k),H.push(_),Q.push(...E?E[P]:[0,0])}U([-v8,0,0],[v8,0,0],[v8,v3,0],[-v8,v3,0],[0,0,1],0,[[-v8,0],[v8,0],[v8,v3],[-v8,v3]]);let J=0.31,I=1.01;U([J-0.02,I,-0.28],[J+0.02,I,-0.28],[J+0.02,I,0.28],[J-0.02,I,0.28],[0,1,0],1),U([J+0.02,I-0.025,-0.28],[J+0.02,I-0.025,0.28],[J+0.02,I+0.005,0.28],[J+0.02,I+0.005,-0.28],[1,0,0],1),U([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let B=0.47,D=0.79,V=0.8,N=0.99,Y=0.17;U([B,V,-Y],[D,V,-Y],[D,N,-Y],[B,N,-Y],[0,0,-1],3),U([D,V,Y],[B,V,Y],[B,N,Y],[D,N,Y],[0,0,1],3),U([D,V,-Y],[D,V,Y],[D,N,Y],[D,N,-Y],[1,0,0],3),U([B,V,Y],[B,V,-Y],[B,N,-Y],[B,N,Y],[-1,0,0],3),U([B,V,-Y],[B,V,Y],[D,V,Y],[D,V,-Y],[0,1,0],3);let M=new U2.InstancedBufferGeometry;return M.setAttribute("position",new U2.Float32BufferAttribute($,3)),M.setAttribute("normal",new U2.Float32BufferAttribute(K,3)),M.setAttribute("uv",new U2.Float32BufferAttribute(Q,2)),M.setAttribute("part",new U2.Float32BufferAttribute(H,1)),M}function G7($,K){let Q=[],H=[],U=[],J=[0.3,0.72,0.74],I=[0.17,0.55,0.47];for(let[D,V,N,Y,M,W]of $){let G=-Y,L=N,A=K(D,V),E=(i,h,l)=>[D+N*i+G*h,A+l,V+Y*i+L*h],j=(i)=>2.3+0.55*Math.cos(Math.PI*i/W),P=(i,h,l,b)=>{let q=[h[0]-i[0],h[1]-i[1],h[2]-i[2]],X1=[l[0]-i[0],l[1]-i[1],l[2]-i[2]],t=[q[1]*X1[2]-q[2]*X1[1],q[2]*X1[0]-q[0]*X1[2],q[0]*X1[1]-q[1]*X1[0]],Q1=Math.hypot(...t)||1;if(t[1]<0)t.forEach((D1,I1)=>t[I1]=-t[I1]);for(let D1 of[i,h,l])Q.push(...D1),H.push(...b),U.push(t[0]/Q1,t[1]/Q1,t[2]/Q1)},T=(i,h,l,b,q)=>{P(i,h,l,q),P(i,l,b,q)},z=M/2,c=6,r=[...Array(7)].map((i,h)=>-W/2+W*h/6);for(let i=0;i<6;i++){let[h,l]=[r[i],r[i+1]];T(E(-z,h,j(h)),E(z,h,j(h)),E(z,l,j(l)),E(-z,l,j(l)),J)}let e=Math.max(2,Math.round(M/3.6));for(let i=0;i<=e;i++){let h=-z+0.15+(M-0.3)*i/e;for(let l of[-1,1]){let b=l*(W/2-0.25);T(E(h-0.045,b,0),E(h+0.045,b,0),E(h+0.045,b,j(b)),E(h-0.045,b,j(b)),I),T(E(h,b-0.045,0),E(h,b+0.045,0),E(h,b+0.045,j(b)),E(h,b-0.045,j(b)),I)}for(let l=0;l<6;l++){let[b,q]=[r[l],r[l+1]];T(E(h-0.04,b,j(b)-0.12),E(h+0.04,b,j(b)-0.12),E(h+0.04,q,j(q)-0.12),E(h-0.04,q,j(q)-0.12),I)}}for(let i of[-1,1]){let h=i*(W/2-0.25);T(E(-z,h,j(h)-0.2),E(z,h,j(h)-0.2),E(z,h,j(h)-0.02),E(-z,h,j(h)-0.02),I)}}let B=new U2.BufferGeometry;return B.setAttribute("position",new U2.Float32BufferAttribute(Q,3)),B.setAttribute("color",new U2.Float32BufferAttribute(H,3)),B.setAttribute("normal",new U2.Float32BufferAttribute(U,3)),B.computeBoundingSphere(),B}var U7=()=>new U2.ShaderMaterial({uniforms:T1,vertexColors:!0,side:U2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${p2}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function f3($){let K=Math.sin($*12.9898)*43758.5453;return K-Math.floor(K)}function r5($,K,Q,H){let U=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",J=new U2.Group;J.name="street-life",$.add(J);let I=null,B=!1,D=null,V=null,N=null,Y=null,M=!1,W=null,G="",L=()=>U?null:i5[b2.tier];function A(){if(B||I||!L())return;B=!0,fetch("art/environment/street-life.json").then((P)=>{if(!P.ok)throw Error("street-life");return P.json()}).then((P)=>{if(I=P,k(),W)j(...W)}).catch((P)=>{B=!1,console.warn("Street life",P)})}function k(){let P=[],T=[],z=[],c=[],r=[];for(let[b,q,X1,t,Q1,D1,I1,Y1,F1]of I.rows){let j1=V7[D1]??0.25;for(let E1=0;E1<Q1;E1++){let a1=f3(Y1*31.7+E1*7.13+b*0.01);if(a1>I1)continue;let Z2=f3(a1*91.3+E1),B1=f3(Z2*57.1+Y1),S=b+X1*E1*I.pitch+(B1-0.5)*0.08,w=q+t*E1*I.pitch,X=F1+(Z2-0.5)*0.32+(B1<0.08?Math.PI:0),C=(Z2-0.5)*0.24,g=S+Math.cos(F1)*C,s=w+Math.sin(F1)*C;P.push(g),T.push(s),z.push(Q(g,s)),c.push(X);let $1=f3(Y1*3.1+Math.floor(E1/6)*17.7),J1=$1<j1,x=J1?H7[Math.floor($1/j1*3)%3]:s5[Math.floor(Z2*s5.length*0.999)];r.push(Math.round(x[0]*255),Math.round(x[1]*255),Math.round(x[2]*255),J1||Z2>0.62?255:0)}}D={px:Float32Array.from(P),pz:Float32Array.from(T),py:Float32Array.from(z),yaw:Float32Array.from(c),colour:Uint8Array.from(r),count:P.length},V=new Map;for(let b=0;b<D.count;b++){let q=Math.floor(D.px[b]/H3)+","+Math.floor(D.pz[b]/H3);if(!V.has(q))V.set(q,[]);V.get(q).push(b)}let e=D7(),i=i5.high.count,h=new U2.InstancedBufferAttribute(new Float32Array(i*4),4),l=new U2.InstancedBufferAttribute(new Uint8Array(i*4),4,!0);if(h.setUsage(U2.DynamicDrawUsage),l.setUsage(U2.DynamicDrawUsage),e.setAttribute("iPose",h),e.setAttribute("iColor",l),e.instanceCount=0,N=new U2.Mesh(e,new U2.ShaderMaterial({uniforms:G0,vertexShader:N7,fragmentShader:W7,side:U2.DoubleSide})),N.frustumCulled=!1,N.visible=!1,J.add(N),I.sheds.length)Y=new U2.Mesh(G7(I.sheds,Q),U7()),Y.layers.enable(2),J.add(Y);E()}function _(P){if(!I||M===P)return;M=P;for(let T of I.hide)for(let z of K)if(z.architecture?.replace(T,P))break}function E(){let P=L();if(Y)Y.visible=!!P;if(_(!!P),!P&&N)N.visible=!1;G="",H()}function j(P,T){W=[P.clone(),T];let z=L();if(!z){if(N?.visible)N.visible=!1,H();return}if(!I){A();return}let c=T/Math.max(320,innerHeight);if(G0.bikeScale.value=c,T>z.span||c>0.12){if(N.visible)N.visible=!1,H();return}G0.bikeExtras.value=z.extras&&T<260?1:0;let r=T*1.35+20,e=r*0.2,i=[Math.round(P.x/e),Math.round(P.z/e),Math.round(Math.log2(T)*4),z.count].join("/");if(i===G){if(!N.visible)N.visible=!0,H();return}G=i;let h=[],l=Math.floor((P.x-r)/H3),b=Math.floor((P.x+r)/H3),q=Math.floor((P.z-r)/H3),X1=Math.floor((P.z+r)/H3);for(let Y1=l;Y1<=b;Y1++)for(let F1=q;F1<=X1;F1++){let j1=V.get(Y1+","+F1);if(!j1)continue;for(let E1 of j1){let a1=Math.hypot(D.px[E1]-P.x,D.pz[E1]-P.z);if(a1<r)h.push(a1,E1)}}let t=[];for(let Y1=0;Y1<h.length;Y1+=2)t.push(Y1);if(t.length>z.count)t=t.sort((Y1,F1)=>h[Y1]-h[F1]).slice(0,z.count);let Q1=N.geometry,D1=Q1.attributes.iPose,I1=Q1.attributes.iColor;t.forEach((Y1,F1)=>{let j1=h[Y1+1];D1.array.set([D.px[j1],D.py[j1],D.pz[j1],D.yaw[j1]],F1*4),I1.array.set(D.colour.subarray(j1*4,j1*4+4),F1*4)}),Q1.instanceCount=t.length,D1.clearUpdateRanges(),I1.clearUpdateRanges(),D1.addUpdateRange(0,t.length*4),I1.addUpdateRange(0,t.length*4),D1.needsUpdate=I1.needsUpdate=!0,N.visible=t.length>0,H()}return c2(()=>{if(I)E();else A();if(W)j(...W)}),A(),{group:J,update:j,stats:()=>({loaded:!!I,bikes:D?.count||0,shown:N?.visible?N.geometry.instanceCount:0,sheds:I?.sheds.length||0})}}async function j9($,K,Q,H){let U=()=>$.isConnected,J=(Z)=>$.querySelector("#"+Z),I=J("orbit-status"),B=J("view"),D=J("view")?.querySelector(".sky-wash"),V=J("orbit-canvas"),N=J("place"),Y=d1.MathUtils.clamp,M=d1.MathUtils.degToRad,W=d1.MathUtils.radToDeg,G={clientWidth:0,clientHeight:0};function L(){G.clientWidth=B.clientWidth,G.clientHeight=B.clientHeight}L();let A=new URLSearchParams(location.search).get("pixel")==="1",k=window.CAMPUS,_=new Map([...window.PKU_BUILDINGS,...k.landscapes,...k.places].map((Z)=>[Z.id,Z])),E=new d1.Raycaster,j=new d1.Vector2,P;function T(Z){Q?.(!1,Z)}let z=(Z)=>Y8(Z,{tries:2,onRetry:(O,y)=>console.warn("Retrying map data",y,O?.message||O)}),c=O2("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:l2}),r=[V0("art/3d/",c),z(()=>s3()),O2("data/heritage-trees.json",{fetcher:l2}),O2("data/map-names.json",{fetcher:l2}),z(()=>s3("art/tsinghua/")),V0("art/tsinghua/",N3("catalog")),N3("places"),O2("art/environment/scene.json?v=20261203s",{fetcher:l2}),O2("art/environment/water-tiles.json",{fetcher:l2}),z(()=>W5())],e=0,[i,h,l,b,q,X1,t,Q1,D1,I1]=await Promise.all(r.map((Z)=>Z.then((O)=>{return H?.(30+Math.round(36*++e/r.length),"正在载入地形与道路"),O})));Promise.all([i.geometry,X1.geometry]).then(d0);let Y1=i.catalog,F1=X1.catalog,j1=(Z,O)=>Z>=h.info.bounds[0]&&O>=h.info.bounds[1]&&Z<=h.info.bounds[2]&&O<=h.info.bounds[3],E1={...h,info:{...h.info,labels:[...h.info.labels,...q.info.labels]},height:(Z,O)=>j1(Z,O)?h.height(Z,O):q.height(Z,O),set:(Z,O)=>{h.set(Z,O),q.set(Z,O)}};for(let Z of t)if(!_.has(Z.id))_.set(Z.id,{...Z,campus:"thu"});for(let Z of b){let O=_.get(Z.id);_.set(Z.id,{...O,...Z,name:Z.guide?Z.name:O?.name||Z.name,aliases:[...new Set([...Z.aliases||[],Z.name,O?.name].filter(Boolean))]})}K6(_),_.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let a1={...Z6,...J6(Y1)};Y1.models=Y1.models.filter((Z)=>!a1[Z.id]);for(let Z of Object.keys(a1))_.delete(Z);for(let[Z,O]of[[Y1,h],[F1,q]])for(let y of Z.models){let H1=O.info.offsets[y.id]??O.height(y.origin[0],y.origin[2]);y.origin[1]+=H1,y.bounds[1]+=H1,y.bounds[4]+=H1}try{P=await Y8(()=>new d1.WebGLRenderer({canvas:V,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(Z){throw Object.assign(Error("WebGL initialization failed",{cause:Z}),{code:"graphics"})}e5(P.getContext());let Z2=A&&new URLSearchParams(location.search).get("bake")==="1";if(Z2)for(let Z of K3)Object.assign(L2(Z),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(Z2)y3("high","override");P.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let B1=new d1.WebGLRenderTarget(1,1);n0((Z)=>{let O=P.getRenderTarget();P.setRenderTarget(B1);try{return P.compileAsync(Z,w,S)}finally{P.setRenderTarget(O)}});let S=new d1.Scene;S.background=new d1.Color(15197654);let w=new d1.OrthographicCamera(-100,100,100,-100,0.1,1e4),X=new $0(w,V);function C(Z){X.mouseButtons.LEFT=Z?d1.MOUSE.ROTATE:d1.MOUSE.PAN,X.mouseButtons.RIGHT=d1.MOUSE.ROTATE,J("pan-mode").setAttribute("aria-pressed",String(!Z)),J("rotate-mode").setAttribute("aria-pressed",String(Z));let O=A?"拖动平移":Z?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",y=A?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";B.setAttribute("aria-label",(A?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?y:O+"。滚轮缩放。")),$.querySelector(".hint").textContent=O+"　/　滚轮缩放　/　点击建筑定位"}J("pan-mode").onclick=()=>C(!1),J("rotate-mode").onclick=()=>C(!0),C(!1),X.minPolarAngle=M(25),X.maxPolarAngle=M(70),X.screenSpacePanning=!1,X.enableDamping=!1,X.rotateSpeed=0.65,X.zoomSpeed=1.05,X.zoomToCursor=!0;let g=new Map([...Y1.models,...F1.models].map((Z)=>[Z.id,Z]));for(let Z of _.values()){let O=Z.members?.map((y)=>g.get(y)).filter(Boolean);if(O?.length)Z.bounds=[0,1,2].map((y)=>Math.min(...O.map((H1)=>H1.bounds[y]))).concat([3,4,5].map((y)=>Math.max(...O.map((H1)=>H1.bounds[y]))))}for(let Z of Y1.models)if(!_.has(Z.id))_.set(Z.id,{id:Z.id,name:"未命名建筑 "+Z.id.split("/").pop(),district:"未命名建筑"});let s=new Intl.Collator("zh-CN",{numeric:!0}),$1=new Set(k.places.map((Z)=>Z.id)),J1=new Map;for(let Z of[..._.values()].sort((O,y)=>s.compare(O.name,y.name))){let O=$1.has(Z.id)?"校园地标":Z.district||"建筑";if(!J1.has(O)){let y=document.createElement("optgroup");y.label=O,J1.set(O,y)}J1.get(O).append(new Option(Z.name,Z.id))}if(J1.has("校园地标"))N.append(J1.get("校园地标"));for(let[Z,O]of J1)if(Z!=="校园地标")N.append(O);let x=!1,u=null,K1=0,o,A1,G1="",w1=!1,R,p,m,d,a,U1,_1=J("place-card"),k1=(Z,O)=>[39.992-O/111034.48,116.304+Z/85403.82];function x1(Z){let O=_.get(Z),y=g.get(Z);if(y)return[y.origin[0],y.origin[2]];if(O?.bounds)return[(O.bounds[0]+O.bounds[3])/2,(O.bounds[2]+O.bounds[5])/2];if(O?.point)return O.point;let H1=m1.anchor(O);return[H1.x,H1.z]}function L1(Z){let O=_.get(Z);if(!O){_1.hidden=!0;return}let y=O.campus==="thu"||(O.district||"").startsWith("清华")?"清华大学":"北京大学",H1=$1.has(O.id)?"校园地标":O.district||"建筑";J("place-kicker").textContent=H1.includes("清华")||H1.includes("北大")||H1==="校园地标"?H1+" · "+y:y+" · "+H1,J("place-name").textContent=O.name;let N1=Q6(O.name,O.aliases),P1=O.heightNote?"高度 "+O.heightNote:N1.length?"又称 "+N1.join(" · "):"",R1=J("place-note");R1.textContent=P1,R1.hidden=!P1;let[G2,_2]=k1(...x1(Z));_1.dataset.coords=G2.toFixed(5)+", "+_2.toFixed(5);let Q2=J("place-copy");Q2.lastChild.textContent="复制坐标",Q2.title=_1.dataset.coords,_1.hidden=!1}function M1(Z){if(Z===G1&&_1.hidden===!Z)return;if(G1=Z,N.value=Z,L1(Z),Z)O1(Z)}function v1(){try{let Z=JSON.parse(localStorage.getItem("campus-recent-places-v1")||"[]");return Array.isArray(Z)?Z.filter((O)=>typeof O==="string"):[]}catch{return[]}}function O1(Z){try{localStorage.setItem("campus-recent-places-v1",JSON.stringify([Z,...v1().filter((O)=>O!==Z)].slice(0,5)))}catch{}}J("place-close").onclick=()=>{M1(""),a2(),s1(),clearTimeout(A1),A1=setTimeout(T2,100)},J("place-locate").onclick=()=>{if(G1)L8(G1)},J("place-sun").onclick=()=>{let Z=J("env-button");if(Z.getAttribute("aria-expanded")!=="true")Z.click()},J("place-copy").onclick=async()=>{let Z=J("place-copy"),O=Z.lastChild;try{await navigator.clipboard.writeText(_1.dataset.coords),O.textContent="已复制"}catch{O.textContent=_1.dataset.coords}clearTimeout(Z._reset),Z._reset=setTimeout(()=>{O.textContent="复制坐标"},1800)},new ResizeObserver(()=>{$.style.setProperty("--place-card-h",(_1.hidden?0:_1.offsetHeight)+"px")}).observe(_1);let C1=new d1.Group;S.add(C1);let p1=x0(P),J2=M0(S,[...h.info.trees,...q.info.trees,...Q1.extraTrees||[],...Q1.streetTrees||[],...Q1.avenueTrees||[]],s1,E1.height,Q1.forms,()=>y1.invalidate(),b2.tier==="low"?new Set(Q1.streetTrees||[]):new Set,Q1.hedges||[]),y1=Z5(S,P,J2,Q1,E1.height,s1,()=>{clearTimeout(A1),A1=setTimeout(T2,180)},J,U),r1={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(Z)=>d?.top(Z)},m1=G5(_,g,$1,E1,L8,J("pins"),V),h1=()=>200/w.zoom,Z1=k0(P,D1,s1),S1=$6({onLost(){if(delete V.dataset.ready,cancelAnimationFrame(K1),K1=0,Z1.stop(),b2.source!=="override"){let Z=K3.indexOf(b2.tier);if(Z>0)y3(K3[Z-1],"recovery")}T("context")},onRestored(){delete V.dataset.ready,p1.invalidate(),y1.invalidate(),s1()},onGiveUp:()=>T("graphics")});if(Z2)window.__bake={look:(Z,O,y)=>x2(new d1.Vector3(Z,0,O),45,30,y),ready:()=>w1&&Boolean(V.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:P,scene:S,camera:w,controls:X,env:y1,frames:p1,drawScene:(Z)=>l1(Z),render:()=>n2(),motion:(Z)=>{R2=Z}};for(let Z of["input","change"])$.addEventListener(Z,()=>p1.invalidate(),!0);function l1(Z){let O=h1(),y=O>900,{farDetail:H1}=L2(),N1=y&&(H1===0||O>1500&&H1<2),P1=!N1?1:H1===0&&O>1500?4:2;h.merge(y,P1),q.merge(y,P1),J2.coarse(N1),m?.setWide(y),U1?.setWide(y),R?.setWide(y),p?.setWide(y),y1.focus(X.target,w);let R1=O>=350;if(R1)R?.shadowPass(!0),p?.shadowPass(!0);try{y1.renderShadow()}finally{if(R1)R?.shadowPass(!1),p?.shadowPass(!1)}P.render(S,Z)}function H2(){if(w1&&x&&U()&&!K1)K1=requestAnimationFrame(n2)}let t1=0,B2=[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")],e1=new Uint8Array(4096);function C2(){let Z=P.getContext();if(!Z||P.getRenderTarget())return;let O=V.getBoundingClientRect(),y=P.getPixelRatio();for(let H1 of B2){let N1=H1.getBoundingClientRect();if(!N1.width||N1.bottom<O.top||N1.top>O.bottom||N1.right<O.left||N1.left>O.right)continue;let P1=Math.min(32,Math.max(1,Math.round(N1.width*y))),R1=Math.min(32,Math.max(1,Math.round(N1.height*y))),G2=Math.round((N1.left-O.left+N1.width/2)*y-P1/2),_2=Math.round((O.bottom-N1.bottom+N1.height/2)*y-R1/2);try{Z.readPixels(Math.max(0,G2),Math.max(0,_2),P1,R1,Z.RGBA,Z.UNSIGNED_BYTE,e1)}catch{return}let Q2=0,Y2=0,K2=0;for(let s2=0;s2<P1*R1*4;s2+=16){let U8=(e1[s2]*0.299+e1[s2+1]*0.587+e1[s2+2]*0.114)/255;Q2+=U8,Y2+=U8*U8,K2++}let f2=Q2/K2,u2=Math.sqrt(Math.max(0,Y2/K2-f2*f2)),g2=f2<0.64&&(f2>0.1||u2>0.06);if(window.__orbit)(window.__orbit.chrome??={})[H1.className.split(" ")[0]]={mean:+f2.toFixed(3),sd:+u2.toFixed(3),dense:g2};if(H1.dataset.backdrop==="dense"!==g2)if(g2)H1.dataset.backdrop="dense";else delete H1.dataset.backdrop}}function s1(){p1.invalidate(),H2()}function n2(){if(K1=0,!U())return;if(!S1.canDraw(P.getContext()))return;let Z=h.thematic,O=L2(),y=w1&&!Z2&&b2.tier!=="low"&&Z.envPhysical.value&&Z.water.value&&Z.envIce.value<0.5&&h1()<850&&Z1.eligible(w)?1-d1.MathUtils.smoothstep(h1(),600,850):0,H1=p1.capture(w,(Q2)=>{E1.set("waterMask",!0),T1.envHeightMask.value=1;try{l1(Q2)}finally{E1.set("waterMask",!1),T1.envHeightMask.value=0}},1,O.msaa,y>0),N1=performance.now();if(Z1.present(w,H1,y),r1.center=X.target,m1.render(w,B,h1(),G1,r1),!R2&&N1-t1>280)t1=N1,C2();if(!V.dataset.ready)V.dataset.ready="true",I.textContent="",Q?.(!0),l0();if(r1.coordinates){let{x:Q2,z:Y2}=X.target,[K2,f2,u2,g2]=q.info.bounds,s2=Q2>=K2&&Q2<=u2&&Y2>=f2&&Y2<=g2;J("ground-readout").textContent=(116.304+Q2/85403.82).toFixed(5)+"° E　"+(39.992-Y2/111034.48).toFixed(5)+"° N"+(s2?"　地形约 "+(E1.height(Q2,Y2)+E1.info.datum).toFixed(1)+" m":"")}let P1=W(X.getAzimuthalAngle()),R1=90-W(X.getPolarAngle()),G2=W(Math.atan2(Math.sin(M(P1)),Math.sin(M(R1))*Math.cos(M(P1))));J("north").style.transform="rotate("+G2+"deg)";{let Q2=J("angle"),Y2=Math.round(R1)+"°";if(Q2.value!==Y2)Q2.value=Y2,Q2.setAttribute("aria-label","俯角 "+Y2),Q2.title="俯角 "+Y2+"（视线与地面的夹角）"}let _2=A?"":(0.12+0.88*d1.MathUtils.smoothstep(h1(),220,1500)).toFixed(2);if(D&&D.style.opacity!==_2)D.style.opacity=_2;V.dataset.azimuth=P1.toFixed(2),V.dataset.pitch=R1.toFixed(2),V.dataset.span=h1().toFixed(2)}let R2=!1,q2;function h2(){if(!w1||!x||!U()||o)return;o=setTimeout(()=>{if(o=0,!U())return;w.updateMatrixWorld();let Z=h1()/Math.max(1,G.clientHeight),O=(G.clientWidth+G.clientHeight)*Z;for(let y of[h,q])y.detail(Z,X.target,O);m?.detail(Z),R?.update(w,G,h1(),G1),p?.update(w,G,h1(),G1),d?.update(w,G,h1()),J2.update(X.target,h1(),{azimuth:X.getAzimuthalAngle(),pitch:Math.PI/2-X.getPolarAngle()}),a?.update(X.target,h1())},R2?150:85)}function T2(){if(!U())return;let Z=new URLSearchParams;if(y1.write(Z),G1)Z.set("place",G1);if(b2.source==="override")Z.set("quality",b2.tier);Z.set("at",[X.target.x,X.target.y,X.target.z].map((y)=>y.toFixed(1)).join(",")),Z.set("orbit",[W(X.getAzimuthalAngle()),90-W(X.getPolarAngle()),h1()].map((y)=>y.toFixed(1)).join(",")),history.replaceState(null,"","#"+Z),K?.();let O=J("pixel-link");if(O.setAttribute("data-camera-link",""),O.href="index.html?pixel=1#"+Z,J("atlas-link").href="pixel.html#"+Z,A)$.querySelector("nav [data-resume=orbit]").href="index.html#"+Z}function a2(){if(u)u=null,J2.cut(null)}function X2(){if(u&&(G1!==u.id||h1()>320||Math.hypot(X.target.x-u.tx,X.target.z-u.tz)>45))a2();b0(w,X,q.info.bounds),H2(),h2(),clearTimeout(A1),A1=setTimeout(T2,220)}X.addEventListener("change",X2);function x2(Z,O,y,H1,N1=20){X.maxPolarAngle=M(90-N1);let P1=M(A?45:O),R1=M(A?30:Y(y,N1,65)),G2=3600;X.target.copy(Z),w.position.set(Z.x+G2*Math.sin(P1)*Math.cos(R1),Z.y+G2*Math.sin(R1),Z.z+G2*Math.cos(P1)*Math.cos(R1)),w.zoom=Y(200/H1,X.minZoom,X.maxZoom),w.updateProjectionMatrix(),X.update(),X2()}let q8=new d1.Vector2;function f8(){if(!U())return;let{clientWidth:Z,clientHeight:O}=G,y=Z/O;w.left=-100*y,w.right=100*y,w.top=100,w.bottom=-100,X.minZoom=200/Math.max(5700,6000/y),X.maxZoom=50;let H1=L2(),N1=A?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,H1.maxDpr,Math.sqrt(H1.pixelBudget/(Z*O)));V.style.imageRendering=A?"pixelated":"auto";let P1=P.getSize(q8);if(P.getPixelRatio()!==N1||P1.x!==Z||P1.y!==O)P.setPixelRatio(N1),P.setSize(Z,O,!1);p1.invalidate(),w.updateProjectionMatrix(),X2()}X.addEventListener("start",()=>{if(clearTimeout(q2),R2)return;R2=!0,$.classList.add("manipulating"),d?.motion(!0)}),X.addEventListener("end",()=>{clearTimeout(q2),q2=setTimeout(()=>{if(R2=!1,$.classList.remove("manipulating"),d?.motion(!1),!U())return;h2(),H2()},360)});let w8=null,T8=null,w2=null,P2=()=>{return w8??=[...h.info.trees,...q.info.trees,...Q1.extraTrees||[],...Q1.streetTrees||[],...Q1.avenueTrees||[]].map(([,Z,O,y])=>{let H1=E1.height(Z,O);return[Z,O,H1+8.3*y,H1+2.6*y,3.4*y]}),T8??=n8.flatMap((Z)=>Z.replaces.map((O)=>g.get(O)).filter(Boolean).map((O)=>({id:O.id,bounds:O.bounds}))),{boxes:T8,trees:w8}},_8=null,o8=null;function y8(Z){if(_8)return _8[Z]||null;o8??=O2("data/building-fronts.json").then((O)=>{if(_8=O,w2&&G1===w2.id&&w2.view?.equals(w.position)&&w.zoom===w2.zoom)L8(w2.id)},()=>{_8={}});return}function G3(Z,O,y){if(!O||B.clientWidth>=B.clientHeight)return{};if(Z)return Z.roof?{roof:Z.roof,over:0,...Z.near?{least:Z.near}:{}}:{};return y<=D0+1?{roof:0.25,over:0.2}:{}}function L8(Z){if(Z==="thu/avenue"){f("avenue");return}let O=_.get(Z),y=O?.bounds?O.members.map((t2)=>g.get(t2)).filter(Boolean):null,H1=g.get(Z)||(y?{bounds:O.bounds}:null);if(!O)return;M1(Z),w2=null,a2();let N1=n8.find((t2)=>t2.place===Z&&t2.at),P1,R1;if(H1)R1=H1.bounds,P1=y?new d1.Vector3((R1[0]+R1[3])/2,R1[1],(R1[2]+R1[5])/2):new d1.Vector3(...H1.origin);else if(N1){let[t2,H8]=N1.at,F8=E1.height(t2,H8),J8=N1.radius;P1=new d1.Vector3(t2,F8+1,H8),R1=[t2-J8*0.7,F8,H8-J8*0.7,t2+J8*0.7,F8+Math.max(3,Math.min(10,J8*0.6)),H8+J8*0.7]}else P1=m1.anchor(O),R1=[P1.x-3,P1.y-0.5,P1.z-3,P1.x+3,P1.y+3,P1.z+3];let G2=Math.max(0.95,B.clientWidth/B.clientHeight),_2=Math.hypot(R1[3]-R1[0],R1[5]-R1[2]),Q2=R1[4]-R1[1],Y2=Math.max(22,1.24*_2/G2,1.2*(_2*0.48+Q2*0.85));if(!H1&&!N1)Y2=Z==="relation/21716245"?320:135;let K2=Y0(Z)||(y?.length?Y0(y[0].id):null);if(K2?.phone&&B.clientWidth<B.clientHeight)K2={...K2,...K2.phone};let f2=!K2&&H1&&!y?y8(Z):null,u2=K2?K2.azimuth:f2?f2[2]:H1||N1?0:W(X.getAzimuthalAngle()),g2=K2?K2.tilt:H1||N1?D0:Math.min(45,90-W(X.getPolarAngle())),s2=K2?.look||K2?.front||(f2?f2.slice(0,2):null);if(K2)Y2=Math.max(Y2,30);if(K2?.extent)Y2=K2.extent;let U8=P1;if((H1||N1)&&!A){let t2=[R?.surfaces(),p?.surfaces()].filter(Boolean);w2=t2.length<2||f2===void 0?{id:Z}:null;let H8=l5({meshes:t2,...P2()},(R1[0]+R1[3])/2,(R1[2]+R1[5])/2,Math.min(260,Math.max(90,Y2*1.6)),new Set([Z,...(y||[]).map((O8)=>O8.id)])),F8=!!(K2||f2);if(!F8&&H1)u2=(R1[3]-R1[0]>=R1[5]-R1[2]?[0,180]:[-90,90]).map((I8)=>[I8,M3(H8,R1,I8,g2,!1)+(I8===0||I8===-90?0:0.04)]).sort((I8,e8)=>I8[1]-e8[1])[0][0];let J8=K2?.tilt<x3,j8=J8?{azimuth:u2,pitch:Math.max(W0,g2)}:n5(H8,R1,u2,Y(g2,x3,b3),{turn:!0,maxPitch:b3,turnLimit:K2?30:F8?45:90,trees:!F8,entrance:s2});if(Math.abs(j8.azimuth-u2)>20)s2=null;u2=j8.azimuth,g2=j8.pitch;let X8=I3(),d2=o5(R1,u2,g2,{entrance:s2,aspect:B.clientWidth/B.clientHeight,free:X8.free,shift:(X8.bottom-X8.top)/2/X8.height,extent:K2?.extent||0,least:K2?30:22,low:K2?.low,wall:K2?.wall,...G3(K2,H1&&!y,g2)});if(window.__orbit)window.__orbit.focus={id:Z,azimuth:u2,pitch:g2,...d2};Y2=d2.extent,U8=new d1.Vector3(...d2.target);let t8=K2?.look?K2.front:d2.entrance;r1.focusPin=K2?.front?{id:Z,pt:new d1.Vector3(t8[0],R1[4]+1.3,t8[1])}:null;let V3=M3(H8,R1,u2,g2,!0,d2.entrance);if(J8||V3-M3(H8,R1,u2,g2,!1,d2.entrance)>0.05){let O8=M(u2);u={id:Z,x:d2.entrance[0],z:d2.entrance[1],dx:Math.sin(O8),dz:Math.cos(O8),r:J8?Y(0.45*d2.extent*B.clientWidth/B.clientHeight,4,40):Y(0.3*d2.width,4,14),tx:d2.target[0],tz:d2.target[2],...J8?{back:6}:{},length:Y((J8?20:16)/Math.tan(M(g2)),25,J8?80:60)},J2.cut(u)}}if(x2(U8,u2,g2,Y2,Math.min(x3,g2)),w2)w2.view=w.position.clone(),w2.zoom=w.zoom}let U3=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],i8=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],s8=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],h8=()=>B.clientWidth<B.clientHeight||B.clientHeight<600;function I3(){let Z=B.getBoundingClientRect(),O=0,y=0;for(let H1 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let N1=H1.getBoundingClientRect();if(!N1.height||N1.bottom<Z.top||N1.top>Z.bottom)continue;if((N1.top+N1.bottom)/2-Z.top<Z.height/2){if(!H1.matches(".location")||h8()&&N1.width>0.35*Z.width)O=Math.max(O,N1.bottom-Z.top)}else y=Math.max(y,Z.bottom-N1.top)}if(!_1.hidden){let H1=_1.getBoundingClientRect(),N1=parseFloat(getComputedStyle(_1).translate.split(" ")[1])||0;if(H1.height&&H1.width>0.5*Z.width)y=Math.max(y,Z.bottom-(H1.top-N1)+10)}return{height:Z.height,top:O,bottom:y,free:Y((Z.height-O-y)/Z.height,0.45,1)}}function u8(Z,{pitch:O,from:y,to:H1,prefer:N1,side:P1,cost:R1,depth:G2=1.06}){let _2=B.clientWidth/B.clientHeight,Q2=M(O),Y2=null,{height:K2,top:f2,bottom:u2,free:g2}=I3();for(let j8=y;j8<=H1;j8+=5){let X8=M(j8),d2=[Math.sin(X8)*Math.cos(Q2),Math.sin(Q2),Math.cos(X8)*Math.cos(Q2)],t8=[Math.cos(X8),-Math.sin(X8)],V3=[d2[1]*-Math.sin(X8),d2[2]*Math.cos(X8)-d2[0]*-Math.sin(X8),-d2[1]*Math.cos(X8)],O8=1/0,I8=-1/0,e8=1/0,_3=-1/0;for(let[F0,O0]of Z){let C0=F0*t8[0]+O0*t8[1],R0=F0*V3[0]+O0*V3[2];O8=Math.min(O8,C0),I8=Math.max(I8,C0),e8=Math.min(e8,R0),_3=Math.max(_3,R0)}let L0=Math.max((_3-e8)*G2/g2,(I8-O8)*P1/_2),P0=L0*(1+R1*Math.abs(j8-N1));if(!Y2||P0<Y2.cost)Y2={a:j8,cost:P0,extent:L0,cx:(O8+I8)/2,cy:(e8+_3)/2,xs:t8,up:V3}}let{xs:s2,up:U8,cx:t2}=Y2,H8=Y2.cy+(f2-u2)/2/K2*Y2.extent,F8=s2[0]*U8[2]-s2[1]*U8[0],J8=new d1.Vector3((t2*U8[2]-s2[1]*H8)/F8,0,(s2[0]*H8-t2*U8[0])/F8);x2(J8,Y2.a,O,Y2.extent)}function F(){if(M1(""),h8()){u8([...i8,...s8],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let Z=B.clientWidth/B.clientHeight;u8(U3,{pitch:59,from:-40,to:50,prefer:10,side:Z<1?1.1:1.04,cost:Z<1?0.001:0.003})}function v(){let Z=new URLSearchParams(location.hash.slice(1)),O=a1[Z.get("place")]||Z.get("place"),y=t5(location.hash);if(y)y3(y,"override"),b2.source="override";if(Z.get("detail")==="lean"||Z.get("detail")==="full")a5(Z.get("detail")==="lean");y1.restore(Z);let H1=Z.get("at")?.split(",").map(Number),N1=Z.get("orbit")?.split(",").map(Number);if(H1?.length===3&&N1?.length===3&&[...H1,...N1].every(Number.isFinite)&&N1[2]>0){M1(_.has(O)?O:""),x2(new d1.Vector3(Y(H1[0],q.info.bounds[0],q.info.bounds[2]),Y(H1[1],-10,100),Y(H1[2],q.info.bounds[1],q.info.bounds[3])),N1[0],N1[1],N1[2],Y(N1[1],W0,20));return}if(Z.get("view")==="avenue"){f("avenue");return}if(Z.get("view")==="thu"){f("thu");return}if(Z.get("view")==="pku"){f("pku");return}if(Z.get("view")==="all"){F();return}if(_.has(O)){L8(O);return}F()}function f(Z){if(M1(""),Z==="all"){F();return}if(Z==="avenue"){x2(new d1.Vector3(575,0,-950),0,64,Math.max(3470,850*B.clientHeight/B.clientWidth));return}if(h8()){let O=B.clientWidth<B.clientHeight;if(Z==="thu")u8(s8,{pitch:55,from:-25,to:25,prefer:10,side:O?0.92:1.06,cost:0.002});else u8(i8,{pitch:O?60:55,from:-10,to:40,prefer:20,side:O?0.8:1.1,cost:0.002});return}if(Z==="thu")x2(new d1.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*B.clientHeight/B.clientWidth));else x2(new d1.Vector3(-130,0,0),38,53,Math.max(1680,2540*B.clientHeight/B.clientWidth))}J("campus-view").onchange=(Z)=>{f(Z.target.value),Z.target.value=""},h.onChange(s1),q.onChange(s1),S.add(h.mesh,q.mesh);let V1=0;function q1(){if(V1++,H?.(V1===2?96:85,V1===2?"正在绘制首帧":"正在组装校园建筑"),V1===2){if(y1.invalidate(),w1=!0,w2&&G1===w2.id&&w2.view?.equals(w.position)&&w.zoom===w2.zoom)L8(w2.id)}h2(),s1()}if(R=N0(C1,i,s1,q1,T,h.thematic,"art/3d/",U,(Z)=>_.get(Z)?.name),p=N0(C1,X1,s1,q1,T,q.thematic,"art/tsinghua/",U,(Z)=>_.get(Z)?.name),d=f5(C1,[{campus:"pku",models:Y1.models,architecture:R},{campus:"thu",models:F1.models,architecture:p}],E1.height,s1,()=>y1.invalidate()),a=r5(S,[{campus:"pku",architecture:R},{campus:"thu",architecture:p}],E1.height,s1),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:R,thuArchitecture:p,landmarks:d,streetLife:a,scene:S,camera:w};m=D5(S,h,s1,E1.height,I1);let f1=s0();U1=r0(S,q,f1,s1),Promise.allSettled([I1.heavy,f1,J2.loaded]).then(c0);let g1,V2=new Promise((Z)=>{g1=Z});Promise.all([P3,V2]).then(()=>{let Z=[R,p].filter((O)=>O.inView(w)).map((O)=>O.requestAppearance());return Promise.allSettled(Z)}).then(p0),H?.(74,"正在组装校园建筑");{let Z=new d1.WebGLRenderTarget(1,1);P.setRenderTarget(Z),P.compileAsync(S,w).catch(()=>{}).finally(()=>Z.dispose()),P.setRenderTarget(null)}let n1=J("zone-legend"),$2=J("zone-list"),M2=[[h,m.data.districts],[q,q.info.districts]].flatMap(([Z,O])=>O.map((y,H1)=>{let N1=[1,3,5].map((R1)=>parseInt(y.color.slice(R1,R1+2),16)/255);Z.thematic.zoneColors.value[H1].set(...N1);let P1=document.createElement("button");return P1.type="button",P1.textContent=y.name,P1.style.setProperty("--zone",y.color),$2.append(P1),P1.setAttribute("aria-pressed","false"),P1.onclick=()=>{$2.querySelectorAll("button").forEach((K2)=>K2.setAttribute("aria-pressed",String(K2===P1))),h.set("activeZone",-1),q.set("activeZone",-1),Z.set("activeZone",H1+1),M1("");let[R1,G2,_2,Q2]=y.bounds,Y2=new d1.Vector3((R1+_2)/2,E1.height(...y.center),(G2+Q2)/2);x2(Y2,0,64,Math.max((_2-R1)*B.clientHeight/B.clientWidth,Q2-G2)*1.28+35)},{name:y.name,pt:new d1.Vector3(y.center[0],E1.height(...y.center)+2,y.center[1])}}));function A2(){E1.set("activeZone",0),$2.querySelectorAll("button").forEach((Z)=>Z.setAttribute("aria-pressed","false")),F()}J("drive-arrows").onchange=(Z)=>{m.guide.visible=Z.target.checked,U1.guide.visible=Z.target.checked,s1()},J("zone-all").onclick=A2,J("districts").onchange=(Z)=>{let O=Z.target.checked;if(n1.hidden=!O,E1.set("districtView",O),r1.zones=O?M2:null,O)A2();z1(),s1()};let N2=new d1.BufferGeometry,D8=[];for(let[Z,O]of l.points)D8.push(Z,E1.height(Z,O)+0.15,O);N2.setAttribute("position",new d1.Float32BufferAttribute(D8,3));let S2=new d1.Points(N2,new d1.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));S2.visible=!1,S2.renderOrder=3,S.add(S2),new ResizeObserver(()=>{L(),f8()}).observe(B),c2(()=>{f8(),h2(),s1()});function k2(Z,O=0){x2(X.target.clone(),W(X.getAzimuthalAngle())+Z,90-W(X.getPolarAngle())+O,h1(),90-W(X.maxPolarAngle))}function o2(Z){w.zoom=Y(w.zoom*Z,X.minZoom,X.maxZoom),w.updateProjectionMatrix(),X.update(),X2()}N.onchange=()=>{let Z=N.value;if(J("find-place").value)J("find-place").value="",a8();Z?L8(Z):F()},J("fit").onclick=F,J("north").onclick=()=>k2(-W(X.getAzimuthalAngle())),J("plus").onclick=()=>o2(1.35),J("minus").onclick=()=>o2(0.7407407407407407),J("turn-left").onclick=()=>k2(-45),J("turn-right").onclick=()=>k2(45);let i2=J("map-layers"),G8=J("layers-button"),$8;function P8(Z){if(R3(i2,G8,Z),!Z)return;let O=_.get(G1),y=J("place-evidence");if(y.replaceChildren(),!O?.source)return;$8??=fetch("data/appearance-references.json").then((H1)=>{if(!H1.ok)throw Error(H1.status);return H1.json()}).catch(()=>{return $8=null,{}}),$8.then((H1)=>{let N1=H1[O.id];if(!N1||G1!==O.id||i2.hidden||!y.isConnected)return;let P1=document.createElement("p");if(P1.textContent=N1.note+" ",N1.url){let R1=document.createElement("a");R1.href=N1.url,R1.target="_blank",R1.rel="noreferrer",R1.textContent="复核资料",P1.append(R1)}y.querySelector("[data-appearance]")?.remove(),P1.dataset.appearance="",y.append(P1)}),y.append(document.createTextNode(O.name+(O.heightNote?" · "+O.heightNote:"")+"。"+(O.formNote||"")+" "));for(let[H1,N1]of[[O.source,"位置来源"],[O.guide,O.heightNote?"标高依据":"校方导览"],[O.formSource,"立面资料"]]){if(!H1||!/^https?:/.test(H1))continue;let P1=document.createElement("a");P1.href=H1,P1.target="_blank",P1.rel="noreferrer",P1.textContent=N1,y.append(P1," ")}}G8.onclick=()=>P8(G8.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(Z)=>{if(!i2.hidden&&!i2.contains(Z.target)&&!G8.contains(Z.target)&&!(C3()&&Z.target.closest("#orbit-canvas,#pins"))&&!Z.target.closest(".zoom,.orientation"))P8(!1)}),G8.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")P8(!1)}),i2.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")P8(!1),G8.focus()});function z1(){let Z=Number(J("basemap").value),O=Z===0,y=O&&!r1.contours;J("terrain-note").hidden=!r1.contours,r1.flat=!y,y1.physical(y&&!J("districts").checked&&!i2.querySelector("[data-layer=canopyHeights]").checked&&!i2.querySelector("[data-layer=compareWater]").checked),E1.set("baseline",Z),C1.visible=y;let H1=i2.querySelector("[data-layer=roads]").checked;if(m.roads.visible=O&&H1,U1.roads.visible=y&&H1,m.sports.visible=O,U1.sports.visible=y,J2.group.visible=y&&J("trees").checked,J("trees").disabled=!y,J("outline-control").hidden=O,J("baseline-credit").hidden=O,J("raster-credit").hidden=O,J("raster-credit").textContent=Z===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",Z===3)J("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(Z===1)J("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(Z===2)J("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";s1()}J("source-photo").addEventListener("click",()=>{let{x:Z,z:O}=X.target,y=Math.max(55,Math.min(650,h1()*0.54)),H1=[116.304+(Z-y)/85403.82,39.992-(O+y)/111034.48,116.304+(Z+y)/85403.82,39.992-(O-y)/111034.48],N1=new URLSearchParams({bbox:H1.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});J("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+N1}),J("imagery-link").addEventListener("click",()=>{let{x:Z,z:O}=X.target,y=new URL("https://www.arcgis.com/apps/mapviewer/index.html");y.search=new URLSearchParams({basemap:"satellite",center:[116.304+Z/85403.82,39.992-O/111034.48].map((H1)=>H1.toFixed(6)).join(","),level:"18"}),J("imagery-link").href=y.href}),J("basemap").onchange=z1,J("outlines").onchange=(Z)=>{E1.set("outlines",Z.target.checked),s1()},J("trees").onchange=z1,J("name-density").onchange=(Z)=>{r1.density=Z.target.value,s1()},J("history-trees").onchange=(Z)=>{S2.visible=Z.target.checked,J("history-legend").hidden=!S2.visible,s1()},J("coordinates").onchange=(Z)=>{r1.coordinates=Z.target.checked,J("ground-readout").hidden=!Z.target.checked,J("map-centre").hidden=!Z.target.checked,s1()},J("laser-points").onchange=(Z)=>{r1.laser=Z.target.checked,s1()};for(let Z of i2.querySelectorAll("[data-layer]"))Z.onchange=()=>{let O=Z.dataset.layer;if(E1.set(O,Z.checked),O==="roads")m.roads.visible=Z.checked&&Number(J("basemap").value)===0,U1.roads.visible=m.roads.visible&&!r1.contours;if(O==="contours")r1.contours=Z.checked,J("height-legend").hidden=!Z.checked,z1();if(O==="canopyHeights"||O==="compareWater")z1();if(O==="canopyHeights")J("canopy-legend").hidden=!Z.checked;if(O==="compareWater")J("water-legend").hidden=!Z.checked;s1()};J("contour-step").onchange=(Z)=>{r1.interval=Number(Z.target.value),E1.set("interval",r1.interval),i2.querySelector("[data-layer=contours]").checked=!0,E1.set("contours",!0),r1.contours=!0,J("height-legend").hidden=!1,z1(),s1()};let o1=J("find-place"),v2=[...N.options].filter((Z)=>Z.value),M8=new Map(v2.map((Z)=>[Z.value,Z])),S8=(Z)=>!!n8.find((O)=>O.place===Z||O.replaces.includes(Z)||O.clip?.model===Z)||!!_.get(Z)?.members?.some((O)=>n8.some((y)=>y.replaces.includes(O))),E3=X6(v2.map((Z)=>_.get(Z.value)||{id:Z.value,name:Z.textContent}),{landmark:S8,featured:(Z)=>$1.has(Z.id)||!!Z.major,locate:(Z)=>{let O=g.get(Z.id),y=O?O.origin:m1.anchor(Z);return O?[y[0],y[2]]:[y.x,y.z]}}),Y6=(Z,O,y)=>{let H1=!1;for(let N1=0,P1=Z.length-1;N1<Z.length;P1=N1++){let[R1,G2]=Z[N1],[_2,Q2]=Z[P1];if(G2>y!==Q2>y&&O<(_2-R1)*(y-G2)/(Q2-G2)+R1)H1=!H1}return H1},B6=()=>{let{x:Z,z:O}=X.target;return{campus:Y6(s8,Z,O)?"thu":"pku",at:[Z,O]}},U0={thu:"清华",pku:"北大"},r8=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),j2=J("place-matches"),h3=new Map(v2.map((Z)=>[Z,Z.parentElement])),A3=!1;function I0(Z){if(!Z)return;if(o1.value="",j2.hidden=!0,a8(),L8(Z.value),o1.blur(),j2.contains(document.activeElement))B.focus({preventScroll:!0})}function a8(){let Z=o1.value.trim().toLowerCase(),O=B6(),y=Z?E3(Z,O).map((N1)=>M8.get(N1.id)):v2,H1=Z?[]:v1().map((N1)=>M8.get(N1)).filter(Boolean);if(!j2.hidden)j2.hidden=!Z&&!H1.length;if((Z||H1.length)&&document.activeElement===o1){j2.replaceChildren();let N1=new Map;if(!Z)N1.set("最近",H1);for(let P1 of Z?y.slice(0,8):[]){let R1=_.get(P1.value)?.campus==="thu"?"thu":"pku",G2=h3.get(P1).label,_2=R1===O.campus||G2.includes(U0[R1])?G2:G2+" · "+U0[R1];if(!N1.has(_2))N1.set(_2,[]);N1.get(_2).push(P1)}for(let[P1,R1]of N1){let G2=document.createElement("div");G2.className="match-section",G2.setAttribute("role","presentation"),G2.textContent=P1,j2.append(G2);for(let _2 of R1){let Q2=document.createElement("button");Q2.type="button",Q2.title=_2.textContent,Q2.setAttribute("aria-label",_2.textContent+"，"+P1);let Y2=document.createElement("i"),K2=document.createElement("span"),f2=document.createElement("b");Y2.className="match-glyph",Y2.setAttribute("aria-hidden","true"),Y2.innerHTML=w0(_2.textContent,h3.get(_2).label),f2.textContent=_2.textContent,K2.append(f2),Q2.append(Y2,K2),Q2.onclick=()=>I0(_2),j2.append(Q2)}}if(Z&&!y.length){let P1=document.createElement("p");P1.textContent="没有匹配的地点",j2.append(P1)}if(!r8.matches){let P1=o1.closest(".location");j2.style.top=P1.offsetTop+P1.offsetHeight+8+"px",j2.style.left=P1.offsetLeft+"px",j2.style.width=Math.max(P1.offsetWidth,340)+"px"}j2.hidden=!1}if(!r8.matches||A3){if(Z||A3){for(let N1 of J1.values())N1.replaceChildren();for(let N1 of r8.matches?v2:y)h3.get(N1).append(N1)}A3=!!Z&&!r8.matches,N.options[0].textContent=Z&&!y.length?"没有匹配的地点":"浏览校园",N.value=A3?"":G1}return y[0]}function E0(){if(r8.matches&&document.activeElement===o1)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",E0),o1.onfocus=()=>{E0(),a8()},o1.oninput=a8,o1.onkeydown=(Z)=>{if(Z.isComposing)return;if(Z.key==="Enter")I0(a8()),Z.preventDefault();if(Z.key==="ArrowDown"&&!j2.hidden)Z.preventDefault(),j2.querySelector("button")?.focus();if(Z.key==="Escape")j2.hidden=!0,o1.blur()};let A0=(Z)=>{if(!j2.contains(Z.relatedTarget)&&Z.relatedTarget!==o1)j2.hidden=!0};o1.addEventListener("focusout",A0),j2.addEventListener("focusout",A0),j2.onkeydown=(Z)=>{if(Z.key==="Escape"){o1.focus(),j2.hidden=!0;return}if(Z.key==="ArrowDown"||Z.key==="ArrowUp"){Z.preventDefault();let O=[...j2.querySelectorAll("button")],y=O.indexOf(Z.target);(Z.key==="ArrowDown"?O[y+1]:O[y-1]||o1)?.focus()}},r8.addEventListener("change",()=>{j2.hidden=!0,a8()});let g8=null;V.addEventListener("pointerdown",(Z)=>{g8=Z.isPrimary&&Z.button===0&&!Z.shiftKey?[Z.clientX,Z.clientY]:null}),V.addEventListener("pointercancel",()=>g8=null),V.addEventListener("pointermove",(Z)=>{if(g8&&Math.hypot(g8[0]-Z.clientX,g8[1]-Z.clientY)>4)g8=null});function _0(Z,O){if(!w1||!C1.visible)return;let y=V.getBoundingClientRect();j.set((Z-y.left)/y.width*2-1,1-(O-y.top)/y.height*2),E.setFromCamera(j,w);let H1=[R.pick(E),p.pick(E),d.pick(E)].filter(Boolean).sort((N1,P1)=>N1.distance-P1.distance)[0];if(H1)L8(H1.id)}V.addEventListener("pointerup",(Z)=>{if(g8)_0(Z.clientX,Z.clientY);g8=null});let M6=S0(V,{read:()=>({x:X.target.x,z:X.target.z,heading:W(X.getAzimuthalAngle()),pitch:90-W(X.getPolarAngle()),span:h1()}),apply:(Z)=>x2(new d1.Vector3(Z.x,X.target.y,Z.z),Z.heading,Z.pitch,Z.span),limits:()=>({min:200/X.maxZoom,max:200/X.minZoom}),fixed:()=>A,start:()=>X.dispatchEvent({type:"start"}),end:()=>X.dispatchEvent({type:"end"}),pick:_0});return window.addEventListener("keydown",(Z)=>{if(!U()||Z.target.closest?.("select,input,a,button")||Z.ctrlKey||Z.metaKey)return;switch(Z.key){case"ArrowLeft":k2(-10);break;case"ArrowRight":k2(10);break;case"ArrowUp":k2(0,5);break;case"ArrowDown":k2(0,-5);break;case"+":case"=":o2(1.25);break;case"-":o2(0.8);break;case"Home":F();break;default:return}Z.preventDefault()}),V.addEventListener("webglcontextlost",(Z)=>{Z.preventDefault(),S1.lose()}),V.addEventListener("webglcontextrestored",()=>S1.restore()),{resume(Z){let O=new URLSearchParams(location.search).get("pixel")==="1",y=O&&new URLSearchParams(location.search).get("panel")==="weather"&&(!x||Z);A=O,X.enableRotate=!A,$.classList.toggle("fixed-projection",A),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",A);for(let N1 of $.querySelectorAll("nav a"))if(N1.dataset.resume===(A?"pixel":"orbit"))N1.setAttribute("aria-current","page");else N1.removeAttribute("aria-current");if(A)C(!1);else C(J("rotate-mode").getAttribute("aria-pressed")==="true");if(J("north").disabled=A,A)document.title="云上校园 · 等距模式";if(y1.resume(),L(),f8(),!x)x2(new d1.Vector3,40,34,320),x=!0,Z=!0;if(Z)v();if(g1(),y&&J("env-panel").hidden)J("env-button").click();T2(),h2(),s1()},suspend(){if(M6.cancel(),y1.suspend(),p1.release(),Z1.release(),clearTimeout(q2),R2=!1,$.classList.remove("manipulating"),d?.motion(!1),clearTimeout(A1),clearTimeout(o),o=0,cancelAnimationFrame(K1),K1=0,P8(!1),J("env-button").getAttribute("aria-expanded")==="true")J("env-button").click()},flush:T2}}export{j9 as mountOrbit};
