import{a as P8,b as k0,c as e5,d as $7,e as J7,f as Z7,g as K7}from"./app-mnbkwz3q.js";import{ja as z3,ka as $8,la as A2,ma as t5}from"./app-50n7113s.js";import{na as m3,oa as e0,pa as B3,qa as b8,sa as g8,ta as c3}from"./app-9gjb1bpk.js";import{Ha as L3,Ia as i8,Ja as S2,Ka as G2,La as s5,Ma as x3,Na as x2,Oa as r5,Pa as a5,Ra as P3}from"./app-0bke462n.js";import{pc as l}from"./app-rm4gx6y2.js";function R0($,K,Q,B,U){let J=Q.heading*Math.PI/180,I=Q.span/U,M=($-B/2)*I,D=(K-U/2)*I/Math.sin(Q.pitch*Math.PI/180);return[M*Math.cos(J)+D*Math.sin(J),D*Math.cos(J)-M*Math.sin(J)]}function C0([$,K]){let Q=K.x-$.x,B=K.y-$.y;return{x:($.x+K.x)/2,y:($.y+K.y)/2,distance:Math.max(1,Math.hypot(Q,B)),angle:Math.atan2(B,Q)}}function H7($,K,Q){if(Q)return"transform";let[B,U]=K.map((M,D)=>({x:M.x-$[D].x,y:M.y-$[D].y})),J=Math.hypot(B.x+U.x,B.y+U.y)/2,I=Math.hypot(B.x-U.x,B.y-U.y)/2;if(J>=5&&J>I*1.4&&B.x*U.x+B.y*U.y>0)return"orbit";if(I>=5)return"transform";return null}function W7($,K,Q,B,U,J,I,M){let D={...$},W=K[0],V=Q[0];if(Q.length===2){if(W=C0(K),V=C0(Q),B==="orbit")return D.heading-=(V.x-W.x)*0.3,D.pitch=Math.max(20,Math.min(65,$.pitch-(V.y-W.y)*0.22)),D;D.span=Math.min(M.max,Math.max(M.min,$.span*W.distance/V.distance));let N=V.angle-W.angle;if(!U)D.heading+=Math.atan2(Math.sin(N),Math.cos(N))*180/Math.PI}let Y=R0(W.x,W.y,$,J,I),H=R0(V.x,V.y,D,J,I);return D.x+=Y[0]-H[0],D.z+=Y[1]-H[1],D}function q0($,{read:K,apply:Q,limits:B,fixed:U,start:J,end:I,pick:M}){let D=new Map,W=[],V=[],Y=null,H=null,N=0,G=()=>Array.from(D.values());function F(){if(cancelAnimationFrame(N),N=0,!D.size||D.size>2)return;let q=G();if(q.every((z,Z1)=>z.x===W[Z1].x&&z.y===W[Z1].y))return;if(q.length===2){let z=H7(V,q,U());if(z)Y=z,V=q;if(!Y)return}if(q.length===1&&H)return;Q(W7(K(),W,q,Y,U(),$.clientWidth,$.clientHeight,B())),W=q}function _(){W=G(),V=W,Y=null}function k(q){let z=$.getBoundingClientRect();return{x:q.clientX-z.left,y:q.clientY-z.top}}function A(q){if(q.pointerType!=="touch")return;q.stopImmediatePropagation(),F();let z=k(q);if(H=D.size===0?z:null,!D.size)J();D.set(q.pointerId,z),$.setPointerCapture(q.pointerId),_()}function E(q){if(!D.has(q.pointerId))return;q.stopImmediatePropagation();let z=k(q);if(H&&Math.hypot(H.x-z.x,H.y-z.y)>4)H=null;if(D.set(q.pointerId,z),!N)N=requestAnimationFrame(F)}function j(q){if(!D.has(q.pointerId))return;if(q.stopImmediatePropagation(),q.type==="pointerup")E(q);else H=null;if(F(),D.delete(q.pointerId),_(),!D.size){if(I(),H)M(q.clientX,q.clientY)}H=null}function O(){cancelAnimationFrame(N),N=0,H=null;let q=[...D.keys()];D.clear(),_();for(let z of q)if($.hasPointerCapture(z))$.releasePointerCapture(z);if(q.length)I()}for(let[q,z]of Object.entries({pointerdown:A,pointermove:E,pointerup:j,pointercancel:j,lostpointercapture:j}))$.addEventListener(q,z,!0);return window.addEventListener("blur",O),{cancel:O}}import*as E2 from"three";import*as M2 from"three";var S1={envSun:{value:new M2.Vector3(0,1,0)},envBeam:{value:new M2.Vector3(1,1,1)},envSky:{value:new M2.Vector3(0.7,0.7,0.7)},envGround:{value:new M2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new M2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new M2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new M2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new M2.Vector4},envPhenology:{value:new M2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new M2.Vector3},envGlow:{value:new M2.Vector3},envFocus:{value:new M2.Vector3},envEye:{value:new M2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new M2.Matrix4},envTopInfo:{value:new M2.Vector4(640,200,0,0)},envHeightMask:{value:0}},V7=[0.085,0.16,0.33],N7=[0.05,0.06,0.07];function f3($,K){let Q=Math.max($,-3),B=1/(Math.sin(Q*Math.PI/180)+0.15*Math.pow(Q+3.885,-1.253));return V7.map((U,J)=>Math.exp(-(U+N7[J]*(1+4*K))*B))}var T0=($,K,Q)=>{return $=Math.min(1,Math.max(0,($-K)/(Q-K))),$*$*(3-2*$)},y3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function u3({alt:$,cloud:K,rain:Q,snow:B,haze:U,day:J,twilight:I,daylight:M}){let D=(o,b)=>Math.exp(-(((J-o)/b)**2)),W=D(205,60),V=D(15,50)+D(365,50),Y=0.08+0.1*W-0.03*V+0.6*U+0.15*Q,H=f3(60,Y),N=f3(Math.max($,-1),Y).map((o,b)=>(o/H[b])**0.6),G=f3(Math.max($,6),Y).map((o,b)=>(o/H[b])**0.6),F=y3(G),_=[1.42,0.88,0.47],k=1-T0($,-1,7),A=G.map((o,b)=>o/F*(1-k)+_[b]*k),E=T0($,-1,0.6),j=Math.max(y3(N),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),O=0.92+0.06*M,q=A.map((o)=>O*o*j*E*(1-K*0.94)),z=K*I*(0.3+0.08*M-0.07*Q+0.06*B),Z1=(0.72-0.14*M*(1-K))*(1-K)+K,a=[(0.46+0.1*I+0.3*M)*Z1+z,(0.55+0.09*I+0.255*M)*Z1+z*0.97,(0.69+0.03*I+0.22*M)*Z1+z*0.9],e=y3(a),s=Math.min(1,Y*0.9+U*0.6);a=a.map((o,b)=>o*(1-s)+e*[1.03,1,0.96][b]*s);let u=a.map((o,b)=>o*[0.7,0.66,0.56][b]+q[b]*0.16*[1,0.96,0.88][b]);return{beam:q,sky:a,ground:u}}function S0($,K,Q){let B=null,U=0,J=new M2.OrthographicCamera;J.layers.set(2);let I=new M2.Color(16777215);return{render(M,D,W){if(U!==W)B?.dispose(),B=new M2.WebGLRenderTarget(W,W,{minFilter:M2.NearestFilter,magFilter:M2.NearestFilter,generateMipmaps:!1}),U=W;let V=new M2.Box3().setFromPoints(D),Y=V.getCenter(new M2.Vector3);J.position.set(Y.x,V.max.y+10,Y.z),J.up.set(0,0,-1),J.lookAt(Y.x,V.min.y,Y.z),J.updateMatrixWorld();let H=Math.max(V.max.x-V.min.x,V.max.z-V.min.z);Object.assign(J,{left:-H/2,right:H/2,top:H/2,bottom:-H/2,near:1,far:V.max.y-V.min.y+20}),J.updateProjectionMatrix(),K.envTopMatrix.value.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),K.envTopInfo.value.set(H,J.far-J.near,0,0);let{background:N,overrideMaterial:G}=M,F=$.getRenderTarget();M.background=I,M.overrideMaterial=Q,$.setRenderTarget(B),$.render(M,J),$.setRenderTarget(F),M.overrideMaterial=G,M.background=N,K.envTop.value=B.texture},dispose(){B?.dispose(),K.envTop.value=null}}}var g2=`
#include <packing>
uniform sampler2D envShadow,envLampMap,envCityMap,envTop;
vec3 citySample(vec3 p){return texture2D(envCityMap,(p.xz-vec2(${P8[0]}.0,${P8[1]}.0))/vec2(${P8[2]-P8[0]}.0,${P8[3]-P8[1]}.0)).rgb;}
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
  if(envAO<.5)return 1.;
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
  return 1.-.7*occlusion*.5;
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
// stains over 2-10 m, 1 m roll seams with staggered laps, gravel grain, and painted roof plant on
// a 7 m lattice (condenser and AHU boxes with the shadow they cast toward the sun's azimuth,
// skylights with a pale frame, vent stacks) that averages out to a slightly darker roof from the
// overview. Hashes and value noise only, no texture fetch; plant and stains on medium/high only.
// Sizes and densities are typical of Beijing campus roofs in aerials, not surveyed per building.
// Weathering only (dust and ponding stains), for roofs that already carry a membrane texture.
vec3 roofStains(vec3 c,vec2 q,float px,float salt){
  float broad=1.-smoothstep(.8,3.,px);
  if(envTier<.5 || broad<=0.)return c;
  float stain=softNoise(q*.11+salt)*.65+softNoise(q*.37+salt*1.7)*.35;
  return c*(1.+(stain-.5)*.26*broad);
}
vec3 roofDetail(vec3 membrane,vec2 q,float px,float salt,bool plantOn){
  float fine=1.-smoothstep(.04,.16,px),mid=1.-smoothstep(.18,.9,px),broad=1.-smoothstep(.8,3.,px);
  vec3 c=membrane;
  if(fine>0.)c*=1.+(grainNoise(floor(q*14.)+salt)-.5)*.10*fine;
  if(envTier<.5 || broad<=0.)return c;
  c=roofStains(c,q,px,salt);
  // Roll seams every metre across x, laps every ~6.5 m staggered by row.
  if(mid>0.){
    vec2 cell=vec2(q.x/6.5+.37*floor(q.y),q.y);
    vec2 e=abs(fract(cell)-.5)*vec2(6.5,1.);
    float seam=1.-smoothstep(.0,max(.035,px*.7),min(.5*6.5-e.x,.5-e.y));
    c*=1.+.07*seam*mid;
  }
  // Roof plant on a 7 m lattice, gathered into plant zones (a 25 m noise) as on real roofs:
  // a row of condensers or an AHU yard here, open membrane there, a few skylights and vents.
  vec2 lat=q/7.,id=floor(lat),f=(fract(lat)-.5)*7.;
  float zone=softNoise(id*.28+salt*.7);
  float h=grainNoise(id+salt*3.1),h2=grainNoise(id+salt*3.1+17.);
  h=zone>.6?h*.5:h*2.6+.2;
  float plant=0.;vec3 tone=c;
  if(!plantOn)h=1.;
  if(h<.30){
    // Equipment box: 1.2-3.4 × 0.9-2.2 m, 0.8-1.8 m tall, pale condensers or dark AHUs.
    vec2 size=vec2(.6+1.1*h2,.45+.65*grainNoise(id+salt+5.))*(px<.35?1.:1.15);
    vec2 at=vec2(h2-.5,grainNoise(id+salt+9.)-.5)*(7.-2.*size-1.2);
    vec2 d=abs(f-at)-size;
    float inside=1.-smoothstep(-px*.5,px*.5,max(d.x,d.y));
    float tall=.8+h*3.3;
    vec2 reach=-envSun.xz/max(envSun.y,.25)*tall;
    vec2 ds=abs(f-at-reach*.5)-(size+abs(reach)*.5);
    float shade=(1.-smoothstep(-px*.5,px*.5,max(ds.x,ds.y)))*(1.-inside)*step(.05,envSun.y);
    tone=h2<.55?vec3(.60,.61,.60):vec3(.36,.38,.38);
    c=mix(c,c*.58,shade*.85*mid);
    plant=inside;
  }else if(h>.40 && h<.45){
    // Skylight: glass with a pale aluminium frame.
    vec2 size=vec2(.9+.8*h2,.6+.4*h2),d=abs(f)-size;
    float frame=1.-smoothstep(-px*.5,px*.5,max(d.x,d.y));
    float glass=1.-smoothstep(-px*.5,px*.5,max(d.x,d.y)+.12);
    tone=mix(vec3(.72,.73,.71),vec3(.24,.30,.34),glass);plant=frame;
  }else if(h>.52 && h<.60){
    // Vent stacks and roof drains.
    vec2 at=vec2(h2-.5,grainNoise(id+salt+2.)-.5)*4.;
    float r=length(f-at);plant=1.-smoothstep(.22-px*.5,.22+px*.5,r);tone=vec3(.30,.31,.31);
  }
  // Beyond the plant's own scale the lattice averages to a slightly darker roof, not speckle.
  return mix(c,tone,plant*mid)*(1.-.04*(1.-mid)*broad);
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
`;function j0($,K,Q){let B=new E2.Scene,U=new E2.Camera,J=new E2.Frustum,I=new E2.Matrix4,M=K.map(([E,j])=>new E2.Box3(new E2.Vector3(E,-12,j),new E2.Vector3(E+64,20,j+64))),D=matchMedia("(prefers-reduced-motion: reduce)"),W={...S1,frame:{value:null},crop:{value:new E2.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new E2.Matrix4},upUV:{value:new E2.Vector2}},V=new E2.Vector4,Y=new E2.ShaderMaterial({uniforms:W,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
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
      }`}),H=new E2.Mesh(new E2.PlaneGeometry(2,2),Y);H.frustumCulled=!1,B.add(H);let N,G;function F(){clearTimeout(N),cancelAnimationFrame(G)}function _(){if(document.hidden||!W.frame.value)return;if(W.seconds.value=performance.now()/1000,$.render(B,U),W.waves.value>0&&!D.matches)N=setTimeout(()=>{G=requestAnimationFrame(_)},40)}function k(E){return E.updateMatrixWorld(),J.setFromProjectionMatrix(I.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse)),M.some((j)=>J.intersectsBox(j))}function A(){if(F(),!document.hidden)Q()}return D.addEventListener("change",A),document.addEventListener("visibilitychange",A),{eligible(E){return!D.matches&&!document.hidden&&k(E)},present(E,j,O){F(),W.frame.value=j.texture,W.crop.value.copy(j.crop),W.waves.value=O,W.toWorld.value.multiplyMatrices(E.matrixWorld,E.projectionMatrixInverse),V.set(0,1,0,0).applyMatrix4(E.matrixWorldInverse).applyMatrix4(E.projectionMatrix),W.upUV.value.set(V.x*0.5,V.y*0.5),_()},stop:F,release(){F(),W.frame.value=null}}}var e2=($)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+$+"</svg>",D7={gate:e2('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6a3 3 0 0 1 6 0v6"/><path d="M3 20h18"/>'),library:e2('<path d="M5 4.5h4.5a2.5 2.5 0 0 1 2.5 2.5v13a2 2 0 0 0-2-2H5z"/><path d="M19 4.5h-4.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h5z"/>'),water:e2('<path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),food:e2('<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.2 1.3-3.5 3.7-3.5 7v3H17"/>'),sport:e2('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/><path d="M6 6c3 2.5 3 9.5 0 12M18 6c-3 2.5-3 9.5 0 12"/>'),home:e2('<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'),monument:e2('<path d="M10 3h4l1 13H9z"/><path d="M7 16h10v4H7z"/><path d="M5 20h14"/>'),garden:e2('<path d="M12 21v-7"/><path d="M12 14c-4 0-6.5-2.8-6.5-6.5C9.5 7.5 12 10 12 14Z"/><path d="M12 14c4 0 6.5-2.8 6.5-6.5-4 0-6.5 2.5-6.5 6.5Z"/>'),hall:e2('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>'),station:e2('<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9.5 14h.01M14.5 14h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4"/>'),building:e2('<path d="M5 20.5V5.5l7-2v17M12 7.5l7 2v11"/><path d="M8 8h1M8 11h1M8 14h1M15 12h1M15 15h1"/><path d="M3 20.5h18"/>'),road:e2('<path d="M8 3.5 5 20.5M16 3.5l3 17"/><path d="M12 4v2.5M12 10.5v3M12 17.5v3"/>'),pin:e2('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>')},G7=[["station",/站|地铁|出口/],["road",/路$|街$|大道|道路|胡同/],["gate",/[东西南北]门|校门|门$/],["library",/图书馆|书馆|档案馆|书店/],["water",/湖|池|河|塘|泉|溪|水/],["food",/食堂|餐厅|饭|咖啡|面包|超市|小吃|美食/],["sport",/体育|运动|球场|操场|游泳|田径|健身|网球|篮球|足球/],["home",/宿舍|公寓|斋|学生.*楼|家属|住宅|楼群|园区|里$/],["monument",/像$|碑|塔|钟|亭|雕|石舫|华表|日晷/],["garden",/园$|花园|林|山|岛|草坪/],["hall",/讲堂|礼堂|剧院|博物馆|纪念馆|艺术馆|展览|音乐厅/],["building",/楼|馆|院|中心|所|厅|堂|室|部|系/]];function U7($="",K=""){for(let Q of[$,K])for(let[B,U]of G7)if(U.test(Q))return B;return"pin"}function z0($,K){return D7[U7($,K)]}function w0($,K,Q){let[B,U,J,I]=k0.bounds,M=360,D=K.getAzimuthalAngle(),W=K.getPolarAngle(),V=Math.sin(D),Y=Math.cos(D),H=Math.max(0.1,Math.cos(W)),N=Math.sin(W)/H,G=($.right-$.left)/($.top-$.bottom),F=G*Math.abs(Y)+Math.abs(V)/H,_=G*Math.abs(V)+Math.abs(Y)/H,k=Math.min((J-B-720)/F,(I-U-720)/_),A=Math.min(($.top-$.bottom)/$.zoom,k),E=K.target,j=(o,b,S)=>Math.max(b,Math.min(S,o));E.y=j(E.y,-10,100);let O=A*F/2,q=A*_/2,z=E.y*N*V,Z1=E.y*N*Y;E.x=j(E.x,Math.max(Q[0],B+360+O+z),Math.min(Q[2],J-360-O+z)),E.z=j(E.z,Math.max(Q[1],U+360+q+Z1),Math.min(Q[3],I-360-q+Z1));let a=A*0.65*N+500,e=Math.max(3600,a+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(e).add(E);let s=($.top-$.bottom)/A,u=e+a+400;if(Math.abs($.zoom-s)>0.0000000001||Math.abs($.far-u)>0.001)$.zoom=s,$.far=u,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as s2 from"three";function g0($){let K=new s2.OrthographicCamera,Q=new s2.Matrix4,B=new s2.Matrix4,U=new s2.Vector2,J=new s2.Vector4,I={texture:null,crop:J,drawn:!1},M=new Map,D=null,W="",V=!1;function Y(H){Q.copy(B).multiply(H.matrixWorld).multiply(H.projectionMatrixInverse);let N=Q.elements;J.set(N[0],N[5],(1+N[12]-N[0])/2,(1+N[13]-N[5])/2)}return{invalidate(){V=!1},release(){for(let H of M.values())H.dispose();M.clear(),D=null,W="",I.texture=null,V=!1},capture(H,N,G=1,F=4){if(H.updateMatrixWorld(),$.getDrawingBufferSize(U),G<1)U.set(Math.max(1,Math.round(U.x*G)),Math.max(1,Math.round(U.y*G)));F=Math.min(F,$.capabilities.maxSamples);let _=G+"/"+F;if(_!==W)W=_,V=!1,D=M.get(W)||null;I.drawn=!1;let k=0.87,A=U.x+2*Math.ceil(U.x*(1/k-1)/2),E=U.y+2*Math.ceil(U.y*(1/k-1)/2);if(!D){D=new s2.WebGLRenderTarget(A,E,{minFilter:s2.LinearFilter,magFilter:s2.LinearFilter,generateMipmaps:!1,samples:F}),M.set(W,D);for(let[j,O]of M)if(M.size>2&&O!==D)O.dispose(),M.delete(j)}else if(D.width!==A||D.height!==E)D.setSize(A,E),V=!1;if(V)Y(H);if(V)J.z=Math.round(J.z*A)/A,J.w=Math.round(J.w*E)/E;if(!V||K.quaternion.angleTo(H.quaternion)>0.000001||Math.abs(J.x*A/U.x-1)>0.00001||Math.abs(J.y*E/U.y-1)>0.00001||J.z<0||J.w<0||J.x+J.z>1||J.y+J.w>1){K.copy(H),K.left*=A/U.x,K.right*=A/U.x,K.top*=E/U.y,K.bottom*=E/U.y,K.updateProjectionMatrix(),K.updateMatrixWorld(),B.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse);let j=$.getRenderTarget();$.setRenderTarget(D);try{N(K)}finally{$.setRenderTarget(j)}V=!0,I.drawn=!0,Y(H)}return I.texture=D.texture,I}}}import*as O2 from"three";import*as x0 from"three";var b0={"art/3d/campus-first.bin.gz":{revision:"fef7eb6003a85723",scale:0.06,sha:"88e1ac1de12d5f1b",source:"art/3d/catalog.json",triangles:29177},"art/3d/geography-first.webp":{revision:"196b61d0c6010a53",sha:"5616a4f74312468a",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"eea088df6dbe413e",sha:"0cc3fa6020fd0118",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"728b6ab0cd5db4f4",sha:"aa4312e76a170ebc",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"333e2278e7405dc2",sha:"0cb1b29662bbbfe5",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"efbaf5ba8fd248d2",sha:"f39c41cf124ed50b",source:"art/tsinghua/terrain.dat"}};function y2($,K){let Q=globalThis.campusEarly,B=Q?.get($);if(B)return Q.delete($),B;return fetch($,K)}function h3($){let K=b0[$]?.revision;return K?$+"?v="+K:$}function l8($){let K=h3($);return globalThis.campusEarly?.has(K)?K:null}function E3(){let $;return{promise:new Promise((Q)=>{$=Q}),open:$}}var v0=E3(),f0=E3(),y0=E3(),A3=v0.promise,H8=f0.promise,E7=y0.promise;function u0(){f0.open()}var w8=H8.then(()=>T8()),h0=E3(),n8=h0.promise.then(()=>T8());function p0(){h0.open()}function m0(){v0.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function c0(){y0.open()}var T8=()=>E7.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)}));async function A7($,K=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...K&&{imageOrientation:"flipY"}})}catch{}let Q=URL.createObjectURL($);try{let B=new Image;return B.src=Q,await B.decode(),B}finally{URL.revokeObjectURL(Q)}}async function b2($,{priority:K,cache:Q,flipY:B=!1}={}){let U={...K&&{priority:K},...Q&&{cache:Q}},J=await(K||Q?fetch($,U):y2($));if(!J.ok)throw Error($+" "+J.status);let I=await A7(await J.blob(),B),M=new x0.Texture(I);return M.flipY=B&&!(globalThis.ImageBitmap&&I instanceof ImageBitmap),M.needsUpdate=!0,M}import*as o2 from"three";function _3($,K,Q,B){let U=Q.reduce((G,F)=>G+F.position.length/3,0),J=Object.fromEntries(Object.entries(B).map(([G,F])=>[G,new Float32Array(U*F)])),I=Object.fromEntries(Object.entries(J).map(([G,F])=>[G,new o2.BufferAttribute(F,B[G])])),M=()=>{let G=new o2.BufferGeometry;for(let[F,_]of Object.entries(I))G.setAttribute(F,_);return G},D=[],W=J.position,V=new o2.Vector3,Y=0;for(let G of Q){let F=G.position.length/3;for(let[E,j]of Object.entries(J))j.set(G[E],Y*B[E]);let _=M();_.setDrawRange(Y,F);let k=_.boundingBox=new o2.Box3;for(let E=Y;E<Y+F;E++)k.expandByPoint(V.fromArray(W,E*3));_.boundingSphere=k.getBoundingSphere(new o2.Sphere);let A=new o2.Mesh(_,K);$.add(A),D.push(A),Y+=F}let H=M();H.boundingBox=D.reduce((G,F)=>G.union(F.geometry.boundingBox),new o2.Box3),H.boundingSphere=H.boundingBox.getBoundingSphere(new o2.Sphere);let N=new o2.Mesh(H,K);return N.visible=!1,$.add(N),{setWide(G){if(N.visible===G)return;N.visible=G;for(let F of D)F.visible=!G}}}var p3=null;function d0($){p3=$}function E8($,K){if(!p3){K();return}let Q=!1,B=()=>{if(!Q)Q=!0,K()};p3($).then(B,B)}var K8=-1,F3=-0.5,l0=2.5;var n0="art/tsinghua/";async function M3($){return A2(n0+$+".json",{options:{cache:"no-cache"},fetcher:y2})}async function o0(){await H8;let[$,K,Q]=await Promise.all([A2(n0+"street-mesh.bin.gz",{read:"blob"}),M3("field-lines"),M3("oneway")]),B=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(B.length%7)throw Error("Incomplete regional pavement mesh");return{packed:B,lines:K,directions:Q}}function i0($,K,Q,B){let U=new O2.Group,J=new Map,I=null,M=!1,D=()=>new O2.BufferGeometry().setAttribute("position",new O2.Float32BufferAttribute([],3)),W=new O2.Mesh(D(),new O2.MeshBasicMaterial({color:14737102,side:O2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1})),V=new O2.Mesh(D(),new O2.MeshBasicMaterial({color:16772013,side:O2.DoubleSide}));V.visible=!1,U.add(V),$.add(U,W),Promise.all([Q,T8()]).then(([H])=>Y(H)).catch((H)=>console.error("Regional streets",H));function Y({packed:H,lines:N,directions:G}){let F=new O2.ShaderMaterial({uniforms:K.thematic,side:O2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${g2}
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
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});for(let A=0;A<H.length;A+=7){let E=H[A+6],j=Math.floor(H[A]/24000)+","+Math.floor(H[A+1]/24000);if(!J.has(j))J.set(j,{pos:[],kind:[]});let O=J.get(j);for(let q=0;q<3;q++){let z=H[A+q*2]/100,Z1=H[A+q*2+1]/100,a=E===1?0.19:E===2?0.11:E===3?0.13:0.23+(E-4)*0.035;O.pos.push(z,K.height(z,Z1)+a,Z1),O.kind.push(E)}}if(J.size)I=_3(U,F,[...J.values()].map((A)=>({position:A.pos,roadType:A.kind})),{position:3,roadType:1}),I.setWide(M),U.traverse((A)=>{if(A.isMesh)A.renderOrder=F3});let _=[];for(let A of N)for(let E=1;E<A.length;E++){let e=function(s,u){let o=j[0]+(O[0]-j[0])*s+z*u,b=j[1]+(O[1]-j[1])*s+Z1*u;return[o,K.height(o,b)+0.06,b]},j=A[E-1],O=A[E],q=Math.hypot(O[0]-j[0],O[1]-j[1]);if(q<0.01)continue;let z=(O[1]-j[1])*0.09/q,Z1=(j[0]-O[0])*0.09/q,a=Math.ceil(q/3);for(let s=0;s<a;s++){let u=s/a,o=(s+1)/a;for(let b of[e(u,-1),e(o,-1),e(o,1),e(u,-1),e(o,1),e(u,1)])_.push(...b)}}W.geometry.dispose(),W.geometry=new O2.BufferGeometry,W.geometry.setAttribute("position",new O2.Float32BufferAttribute(_,3));let k=[];for(let[A,E,j,O]of G)for(let[q,z]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let Z1=A+q*j-z*O,a=E+q*O+z*j;k.push(Z1,K.height(Z1,a)+0.53,a)}V.geometry.dispose(),V.geometry=new O2.BufferGeometry,V.geometry.setAttribute("position",new O2.Float32BufferAttribute(k,3)),B()}return{roads:U,sports:W,guide:V,setWide(H){M=H,I?.setWide(H)}}}import*as m1 from"three";function _7($,K,Q,B,U){let J=document.createElement("canvas");J.width=J.height=$*2;let I=J.getContext("2d");if(!I)return"none";I.scale(2,2),I.lineCap="round";let M=Q==="rain"||Q==="mixed"||Q==="hail",D=M?K?14800:10500:K?22500:16500,W=Math.round($*$*B/D),V=Math.ceil(Math.sqrt(W)),Y=Math.ceil(W/V);for(let H=0;H<W;H++){let N=(H%V+0.09+Math.random()*0.82)*$/V,G=(Math.floor(H/V)+0.12+Math.random()*0.7)*$/Y,F=0.65+Math.random()*0.35;if(I.globalAlpha=F,I.beginPath(),Q==="rain"||M&&H%3!==0){let _=(K?10:6)*F;I.moveTo(N,G),I.lineTo(N+_*0.16,G+_),I.lineWidth=K?1.1:0.9,I.strokeStyle=K?"#eaf3f986":U?"#bdd6e85c":"#cbdce672",I.stroke()}else I.arc(N,G,(Q==="grains"||Q==="hail"?1.1:K?1.9:1.25)*F,0,2*Math.PI),I.fillStyle=K?"#fffef0ec":"#dfecf5bb",I.fill()}return"url("+J.toDataURL()+")"}function s0($,K){let Q=$.querySelector(".sky-wash"),B=matchMedia("(prefers-reduced-motion: reduce)"),U=new Map,J="clear",I=!1,M=!1,D=!0;function W(){let{particles:V,rain:Y,snow:H}=g8[J],N=D&&!I&&!document.hidden&&!B.matches&&V&&$.isConnected;if(N){let G=J+(M?"-night":"");if(K.dataset.tile!==G){if(!U.has(G))U.set(G,[331,463].map((k,A)=>_7(k,A===1,V,(V==="rain"?0.75:0.45)+3.6*Math.max(Y*Y,H*H),M)));let[F,_]=U.get(G);K.style.setProperty("--far-particles",F),K.style.setProperty("--near-particles",_),K.dataset.tile=G,K.dataset.weather=["rain","hail"].includes(V)?"rain":"snow",K.dataset.heavy=String(H>0.8)}}K.hidden=!N}return document.addEventListener("visibilitychange",W),B.addEventListener("change",W),{update(V,Y,H,N){J=V,M=Y<0.35,D=N,Q.hidden=!N;let G=g8[V],F=G.cloud>0.3||G.haze>0.7||G.snow>0.15||G.rain>0.25,_=(j,O,q)=>{return j=Math.min(1,Math.max(0,(j-O)/(q-O))),j*j*(3-2*j)},k=1-_(H,4,16),A=1-_(H,-4,0.5),E=1-_(H,-9,-4);Q.dataset.tone=F&&!M?G.snow>0.15?"snow":G.haze>0.7?"fog":G.rain>0.25?"rain":"cloud":"sky";for(let[j,O]of[["--golden",k],["--blue",A],["--night",F?1:E]])Q.style.setProperty(j,O.toFixed(3));W()},suspend(){I=!0,W()},resume(){I=!1,W()}}}var B2=m1.MathUtils.smoothstep,F7={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},L7=new m1.Vector3;function r0($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let K=Date.parse($+"T12:00:00Z");return Number.isFinite(K)&&new Date(K).toISOString().slice(0,10)===$}function a0($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var x8=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function P7($){let K=u3($),{alt:Q}=$,B=1+0.6*(1-B2(Q,2,12))*(1-B2(-Q,1.5,7));if(B>1){for(let H of["sky","ground"])K[H]=K[H].map((N)=>N*B);K.beam=K.beam.map((H)=>H*(1+(B-1)*0.5))}let U=B2(Q,3,14);if(U<=0)return t0(K,$);let J=u3({...$,alt:Math.max(Q,55),daylight:1}),I=x8(K.beam),M=x8(J.beam);if(I>0.0001&&M>0.0001)K.beam=K.beam.map((H,N)=>H+(J.beam[N]*I/M-H)*0.85*U);let D=(H)=>x8(H.beam)*Math.max(0,Math.sin(Q*Math.PI/180))+x8(H.sky),W=Math.max(0,Math.sin(55*Math.PI/180)),V=x8(J.beam)*W+x8(J.sky),Y=1+(Math.min(1.25,Math.max(1,Math.sqrt(V/Math.max(0.05,D(K)))))-1)*U;for(let H of["beam","sky","ground"])K[H]=K[H].map((N)=>N*Y);return t0(K,$)}var o8=($,K,Q)=>$.map((B,U)=>B+(K[U]-B)*Q);function t0($,{alt:K,cloud:Q,rain:B,snow:U,haze:J}){let I=Math.max(0,1-Q*1.6)*Math.max(0,1-B*2)*Math.max(0,1-U*2)*(1-0.5*J),M=B2(K,-8,-3.5)*(1-B2(K,9,22))*I;if(M<=0)return $;let D=Math.min(1,Math.max(0,(K-0.5)/14)),W=[1,0.56+0.35*D,0.27+0.5*D**1.3],V=x8(W),Y=(1+0.32*B2(K,0,8))*B2(K,-1,3)*(1-Q*0.94),H=W.map((F)=>F/V*Y),N=o8(o8([0.32,0.42,0.64],[0.44,0.46,0.55],B2(K,-2.5,0.5)),[0.36,0.41,0.52],B2(K,1,6)),G=N.map((F,_)=>F*[0.66,0.63,0.55][_]+H[_]*0.2*[1,0.93,0.8][_]);return{beam:o8($.beam,H,M),sky:o8($.sky,N,M),ground:o8($.ground,G,M)}}function O7({alt:$,cloud:K,rain:Q,snow:B,haze:U}){let J=Math.max(0,1-K*1.6)*Math.max(0,1-Q*2)*Math.max(0,1-B*2),I=B2($,-3.5,0.5)*(1-B2($,7,18))*J*(1+0.6*U);return o8([1,0.55,0.3],[1,0.78,0.52],B2($,-2,10)).map((M)=>M*I*(0.1+0.06*(1-B2($,2,9))))}function $5($,K,Q,B,U,J,I,M,D){let W=s0(M("view"),M("precipitation")),V=B3(),Y=V.date,H=V.minutes,N="clear",G=!0,F=!0,_=!0,k=null,A,E=null,j=0,O=!0,q=0,z=null,Z1=!1,a="campus-weather-beijing-v2";try{let p=JSON.parse(localStorage.getItem(a));if(p)z=c3(p)}catch{}let e=39.992,s=116.304,u="",o,b,S="",J1=-1,r=new m1.Color,Q1=new m1.Color(2898514),I1=new m1.Color(15197654),F1=new m1.Color(11197178),B1=new m1.Color(14411241),O1=new m1.Color(13547952),z1=new m1.Color(14861988),P1=new m1.Color(4874902),p1=new m1.Color,d1=()=>Math.min(G2().shadowSize,K.capabilities.maxTextureSize),W1=d1(),C=new m1.WebGLRenderTarget(W1,W1,{minFilter:m1.NearestFilter,magFilter:m1.NearestFilter,generateMipmaps:!1}),w=new m1.OrthographicCamera;w.layers.set(2);let X=new m1.MeshDepthMaterial({depthPacking:m1.RGBADepthPacking,side:m1.DoubleSide}),L=S0(K,S1,X);x2(()=>{_=!0,J()});let g=new m1.Color(16777215),t=new m1.Vector3(760,0,-900),i=new m1.DataTexture(new Uint8Array([255,255,255,255]),1,1);i.needsUpdate=!0;let K1=M("view").querySelector(".sky-wash"),x,c=[],X1=[],$1="",A1,_1=new m1.Vector3;for(let p of[B.bounds[0],B.bounds[2]])for(let C1 of[B.bounds[1],B.bounds[3]])for(let L1 of[-20,150])c.push(new m1.Vector3(p,L1,C1));S1.envShadow.value=C.texture,S1.envMapSize.value=W1,x2(()=>{let p=d1();if(p===C.width)return;C.setSize(p,p),S1.envMapSize.value=p,_=!0,J()});let g1=null;function T(){g1??=H8.then(()=>b2("art/environment/lamps.webp")).then((p)=>{p.format=m1.RedFormat,S1.envLampMap.value=p,J()},(p)=>{g1=null,console.warn("Lamp map",p)})}let[f,d,m,n]=B.bounds;S1.envLampBounds.value.set(f,d,m-f,n-d);let N1=new m1.BufferGeometry;N1.setAttribute("position",new m1.Float32BufferAttribute(B.lamps.flatMap(([p,C1])=>[p,U(p,C1)+5.2,C1]),3));let E1=new m1.Points(N1,new m1.ShaderMaterial({uniforms:S1,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.5+projectionMatrix[1][1]*220.,2.5,9.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.72,.44),vec3(1.,.94,.79),core),envDark*(1.-.72*smoothstep(350.,1800.,envSpan))*(.70*core+.26*glow));}"}));$.add(E1);function M1(){b=m3(Y,H,e,s);let p=Y+" "+e.toFixed(3)+" "+s.toFixed(3);if(p!==u)u=p,o=e0(Y,e,s),M("env-transit").textContent="太阳正午 "+b8(o[2])+"　高度 "+m3(Y,o[2],e,s).apparent.toFixed(1)+"°";let C1=b.apparent,L1=B2(C1,-8,5),o1=1-B2(C1,1,29),J2=g8[N],Z2=E??J2.cloud,n1=J2.rain,a1=J2.snow,K2=J2.haze;if(k){let U2=B2(performance.now()-k.start,0,6000);if(Z2=m1.MathUtils.lerp(k.from.x,Z2,U2),n1=m1.MathUtils.lerp(k.from.y,n1,U2),a1=m1.MathUtils.lerp(k.from.z,a1,U2),K2=m1.MathUtils.lerp(k.from.w,K2,U2),clearTimeout(A),U2<1&&D()&&!document.hidden)A=setTimeout(M1,450);else k=null}if(O&&Number.isFinite(z?.bearing)&&Number.isFinite(z.wind)){let U2=z.bearing*Math.PI/180;S1.envWind.value.set(-Math.sin(U2),Math.cos(U2),z.wind)}else S1.envWind.value.set(0.86,0.51,2.5);let _2=B2(C1,4,35),c2=(Date.parse(Y+"T12:00Z")-Date.parse(Y.slice(0,4)+"-01-01T12:00Z"))/86400000+1,i1=c2>=355||c2<=46;S1.envIce.value=Number(i1||!O&&N==="heavySnow");let j2=P7({alt:C1,cloud:Z2,rain:n1,snow:a1,haze:K2,day:c2,twilight:L1,daylight:_2});S1.envSun.value.fromArray(b.direction),S1.envBeam.value.fromArray(j2.beam),S1.envSky.value.fromArray(j2.sky),S1.envGround.value.fromArray(j2.ground),S1.envGlow.value.fromArray(O7({alt:C1,cloud:Z2,rain:n1,snow:a1,haze:K2}));let X2=B2(C1,-6,-1.5)*(1-B2(C1,2,9))*(1-Z2*0.82)*(1-K2*0.6);if(S1.envSky.value.x+=0.045*X2,S1.envSky.value.y+=0.012*X2,S1.envDark.value=1-B2(C1,-6,-0.5),S1.envDark.value>0.01)T();let R2=1-B2(C1,-9,-2);if(R2>0)for(let[U2,R8]of[["envSky",[0.6,0.62,0.66]],["envGround",[0.58,0.58,0.6]]])S1[U2].value.set(...S1[U2].value.toArray().map((C2,J3)=>C2*(1-(1-R8[J3])*R2)));W.update(N,L1,C1,F),M("view").parentElement.classList.toggle("night-ui",F&&C1<-1.5),S1.envWeather.value.set(Z2,n1,a1,K2);let L2=(Date.parse(Y+"T12:00Z")-Date.parse(Y.slice(0,4)+"-01-01T12:00Z"))/86400000+1,d2=B2(L2,68,114)*(1-B2(L2,285,325)),Y8=B2(L2,64,90)*(1-B2(L2,99,135)),a2=B2(L2,245,295)*(1-B2(L2,306,331));S1.envPhenology.value.set(d2,Y8,a2,1-d2),Q.season(d2,L2),r.copy(Q1).lerp(F1,L1).lerp(O1,X2*0.53).lerp(B1,Z2*0.8*L1);let u2=Math.max(0,1-Z2*1.6)*Math.max(0,1-n1*2)*Math.max(0,1-a1*2)*(1-0.5*K2);if(u2>0)p1.copy(Q1).lerp(P1,B2(C1,-9,-4)).lerp(z1,B2(C1,-4,0.5)).lerp(F1,B2(C1,8,22)).lerp(B1,Z2*0.8*L1),r.lerp(p1,u2);$.background=F?r:I1,S1.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),E1.visible=F&&S1.envDark.value>0.04,M("env-date-value").textContent=Y,M("env-time-value").textContent=b8(H),M("env-date").value=Y,M("env-time").value=b8(H),M("env-slider").value=H,M("env-weather").value=O?"auto":N;for(let U2 of document.querySelectorAll("#env-weather-chips button"))U2.setAttribute("aria-pressed",String(U2.dataset.value===(O?"auto":N)));M("env-slider").style.setProperty("--progress",H/1439*100+"%"),M("env-live").setAttribute("aria-pressed",String(G)),M("env-sun").textContent="太阳高度 "+b.apparent.toFixed(1)+"°　方位 "+b.azimuth.toFixed(1)+"°",M("env-events").textContent="日出 "+b8(o[0])+"　日落 "+b8(o[1]),M("env-shadow-length").textContent=C1>0?"平地上 10 米立杆影长约 "+(10/Math.tan(C1*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let _8=F?Math.min(1,0.6+0.4*L1):1;if(J1!==_8)J1=_8,$.traverse((U2)=>{if(U2.material?.isMeshBasicMaterial)U2.material.userData.dayColor??=U2.material.color.clone(),U2.material.color.copy(U2.material.userData.dayColor).multiplyScalar(_8**2)});let V8=[Y,H,Math.round(s*10),Math.round(e*10),d2,F].join("/");_=_||V8!==S,S=V8,J()}function x1(){let p=F&&b.apparent>0;S1.envShadowOn.value=p?1:0;let C1=F&&G2().ambientOcclusion&&X1.length>0;if(!C1)S1.envAO.value=0;if(!_||!p&&!C1)return;if(_=!1,C1)L.render($,X1,1024),S1.envAO.value=1;if(!p)return;_1.copy(S1.envSun.value),w.position.copy(t).addScaledVector(S1.envSun.value,6200),w.lookAt(t),w.updateMatrixWorld();let L1=new m1.Box3().setFromPoints((X1.length?X1:c).map((a1)=>a1.clone().applyMatrix4(w.matrixWorldInverse)));Object.assign(w,{left:L1.min.x-2,right:L1.max.x+2,top:L1.max.y+2,bottom:L1.min.y-2,near:Math.max(0.1,-L1.max.z-5),far:-L1.min.z+5}),w.updateProjectionMatrix(),S1.envShadowMatrix.value.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),S1.envShadowTexel.value=(w.right-w.left)/C.width;let{background:o1,overrideMaterial:J2}=$,Z2=K.getRenderTarget();$.background=g,$.overrideMaterial=X;let n1=Q.group;if(n1)n1.visible=!1;if(K.setRenderTarget(C),K.render($,w),n1)n1.visible=!0;$.overrideMaterial=J2,S1.envShadow.value=i,Q.renderShadow?.(K,$,w),S1.envShadow.value=C.texture,K.setRenderTarget(Z2),$.background=o1}function j1(){clearTimeout(A),k=null,j++,Z1=!1,E=null,M("env-report").replaceChildren(),M("weather-details").hidden=!0}function D1(){G=!1,M1(),I()}M("env-date").onchange=(p)=>{if(r0(p.target.value))Y=p.target.value;D1()},M("env-time").onchange=(p)=>{let C1=a0(p.target.value);if(C1!==null)H=C1;D1()},M("env-slider").oninput=(p)=>{H=Number(p.target.value),D1()},M("env-weather").onchange=(p)=>{if(j1(),O=p.target.value==="auto",O)q=0,y1();else N=p.target.value;M1(),I()},M("env-presets").onchange=(p)=>{if(p.target.value)Y=Y.slice(0,4)+"-"+F7[p.target.value],p.target.value="",D1()},M("env-live").onclick=()=>{if(G=!G,G)({date:Y,minutes:H}=B3());M1(),I()},M("env-noon").onclick=()=>{H=o[2],D1()},M("env-night").onclick=()=>{H=1260,D1()};function T1(p=""){let C1=M("env-report");if(!z){C1.textContent=p;return}N=z.key,E=z.cloud,M("weather-readings").replaceChildren(...z.measurements.flatMap(([J2,Z2,n1])=>{let a1=document.createElement("dt"),K2=document.createElement("dd");return a1.textContent=J2,K2.textContent=Z2+n1,[a1,K2]})),M("weather-details").hidden=!1;let o1=document.createElement("a");o1.href="https://open-meteo.com/en/docs",o1.target="_blank",o1.rel="noreferrer",o1.textContent="Open-Meteo",C1.replaceChildren(o1," · 校园网格 "+z.time.replace("T"," ")+" · "+z.label+" · "+z.temperature+" °C"+(p?" · "+p:""))}async function y1(){if(!O||!D()||document.hidden||Z1||Date.now()<q)return;Z1=!0;let p=++j;T1(z?"更新中":"正在读取校园网格天气…");try{let C1=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),L1=await fetch("https://api.open-meteo.com/v1/forecast?"+C1,{signal:AbortSignal.timeout(9000)});if(!L1.ok)throw Error("weather");let{current:o1}=await L1.json();if(p!==j)return;let J2=c3(o1);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(J2.key!==N||Math.abs(J2.cloud-(E??g8[N].cloud))>0.03))k={from:S1.envWeather.value.clone(),start:performance.now()};z=J2;try{localStorage.setItem(a,JSON.stringify(o1))}catch{}q=Date.now()+900000,T1(),M1()}catch{if(p!==j)return;q=Date.now()+120000,T1(z?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(p===j)Z1=!1}}M("env-grid").onclick=()=>{j1(),O=!0,q=0,y1(),M1(),I()};let G1=M("env-button"),v1=M("env-panel");function t1(p){P3(v1,G1,p)}G1.onclick=()=>t1(G1.getAttribute("aria-expanded")!=="true"),G1.addEventListener("keydown",(p)=>{if(p.key==="Escape")t1(!1)}),M("view").parentElement.addEventListener("pointerdown",(p)=>{if(!v1.hidden&&!v1.contains(p.target)&&!G1.contains(p.target)&&!(L3()&&p.target.closest("#orbit-canvas,#pins"))&&!p.target.closest(".zoom,.orientation"))t1(!1)}),v1.addEventListener("keydown",(p)=>{if(p.key==="Escape")t1(!1),G1.focus()});let c1=()=>{if(!D()||document.hidden)return;if(y1(),!G)return;let p=B3();if(p.date!==Y||p.minutes!==H)({date:Y,minutes:H}=p),M1()};return setInterval(c1,1e4),document.addEventListener("visibilitychange",c1),M1(),{renderShadow:x1,suspend(){W.suspend(),clearTimeout(A),k=null},resume(){W.resume()},invalidate(){_=!0,J1=-1,M1()},focus(p,C1){if(K1.dataset.tone==="sky"&&b.apparent<16&&b.apparent>-9){let j2=Math.atan2(C1.position.x-p.x,C1.position.z-p.z),X2=Math.cos(j2)*S1.envSun.value.x-Math.sin(j2)*S1.envSun.value.z,R2=Math.round(50+X2*64);if(R2!==x)x=R2,K1.style.setProperty("--sun-side",R2+"%")}let L1=(C1.right-C1.left)/C1.zoom,o1=(C1.top-C1.bottom)/C1.zoom;S1.envSpan.value=o1;let J2=1/Math.max(0.33,(C1.position.y-p.y)/C1.position.distanceTo(p)),Z2=Math.max(L1,o1*J2)+Math.min(1100,150/Math.max(0.07,S1.envSun.value.y)),n1=[320,640,1280].find((j2)=>j2>=Z2),a1=n1?Math.round(p.x/(n1*0.75))*n1*0.75:0,K2=n1?Math.round(p.z/(n1*0.75))*n1*0.75:0,_2=[n1,a1,K2].join("/");if(_2!==$1){if($1=_2,_=!0,X1.length=0,n1)for(let j2 of[-n1,n1])for(let X2 of[-n1,n1])for(let R2 of[-20,150])X1.push(new m1.Vector3(a1+j2,R2,K2+X2))}S1.envFocus.value.copy(p),S1.envEye.value.copy(L7.subVectors(p,C1.position).normalize());let c2=39.992-p.z/111034.48,i1=116.304+p.x/85403.82;if(Math.max(Math.abs(c2-e),Math.abs(i1-s))>=0.0001)e=c2,s=i1,M1(),clearTimeout(A1),A1=setTimeout(()=>{if(F&&b.apparent>0&&_1.angleTo(S1.envSun.value)>0.0004)_=!0,J()},180)},physical(p){F=p,S1.envPhysical.value=Number(p),_=!0,M1()},write(p){if(!G)p.set("date",Y),p.set("time",b8(H));if(!O)p.set("weather",N);if(!O&&E!==null)p.set("cloud",E)},restore(p){let C1=O;j1();let L1=Number(p.get("cloud"));if(p.has("cloud")&&Number.isFinite(L1)&&L1>=0&&L1<=1)E=L1;let o1=a0(p.get("time")),J2=r0(p.get("date"))?p.get("date"):null;if(G=o1===null&&!J2,{date:Y,minutes:H}=B3(),J2)Y=J2;if(o1!==null)H=o1;if(O=!Object.hasOwn(g8,p.get("weather")),N=O?z?.key||"clear":p.get("weather"),O){if(E=z?.cloud??null,!C1)q=0;T1(z?"":Date.now()<q?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),y1()}M1()}}}import*as h1 from"three";import*as d3 from"three";var J5=new Map;function O3($){let K=J5.get($);if(!K||K.retryAt&&Date.now()>=K.retryAt)K={retryAt:0},K.promise=b2("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((Q)=>{return Q.anisotropy=8,Q}).catch((Q)=>{throw K.retryAt=Date.now()+30000,Q}),J5.set($,K);return K.promise}var l3={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function Z5(){S1.envTier.value=G2().surfaceDetail?i8.indexOf(S2.tier):0}Z5();x2(Z5);function K5($=G2()){let K=$.textureSize>=1024;return{albedo:K?"materials-1k":"materials-preview",normal:K?"materials-normal-1k":null}}var R7=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],C7=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],X5={materialInfo:{value:R7.map(($)=>new d3.Vector4(...$))},materialMean:{value:C7.map(($)=>new d3.Vector4(...$))}},Q5=`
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
`;import*as f1 from"three";async function n3($="art/3d/"){let K=(C,w)=>A2($+C,{read:w,fetcher:y2}),Q=new f1.TextureLoader,B=["geography","sinolc"].map((C)=>l8($+C+"-first.webp")||$+C+".webp"),U=(C)=>$8((w)=>b2(C,w?{cache:"reload"}:void 0)),[J,I,M,D,W,V,Y]=await Promise.all([K("geography.json","json"),A2(h3($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:y2}),...B.map(U),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((C)=>U($+C))]),H=new f1.DataTexture(new Uint8Array([0,0,0,255]),1,1);H.needsUpdate=!0;let N=()=>{},G=new Set;function F(C,w,X=!1){if(G.has(C))return;G.add(C),Q.load($+w,(L)=>{if(L.flipY=!1,L.generateMipmaps=!1,L.minFilter=f1.NearestFilter,L.magFilter=f1.NearestFilter,X)L.format=f1.RedFormat;L.needsUpdate=!0,o[C].value=L,N()},void 0,()=>G.delete(C))}let _=new Int16Array(I);if(_.length!==J.cols*J.rows)throw Error("Terrain dimensions");for(let C=1;C<J.cols;C++)_[C]+=_[C-1];for(let C=1,w=J.cols;C<J.rows;C++)for(let X=0;X<J.cols;X++,w++)_[w]+=_[w-J.cols]+(X?_[w-1]-_[w-J.cols-1]:0);let[k,A,E,j]=J.bounds,O=J.step;function q(C,w){let X=f1.MathUtils.clamp((C-k)/O,0,J.cols-1.00001),L=f1.MathUtils.clamp((w-A)/O,0,J.rows-1.00001),g=Math.floor(X),t=Math.floor(L),i=t*J.cols+g,K1=X-g,x=L-t;if(K1+x<=1)return(_[i]+(_[i+1]-_[i])*K1+(_[i+J.cols]-_[i])*x)/100;let c=i+J.cols+1;return(_[c]+(_[c-1]-_[c])*(1-K1)+(_[c-J.cols]-_[c])*(1-x))/100}let z=new Float32Array(_.length*3);for(let C=0;C<J.rows;C++)for(let w=0;w<J.cols;w++){let X=C*J.cols+w;z[3*X]=k+O*w,z[3*X+1]=_[X]/100,z[3*X+2]=A+O*C}let Z1=new f1.BufferAttribute(z,3),a=new Int16Array(_.length*3);for(let C=0;C<J.rows;C++)for(let w=0;w<J.cols;w++){let X=C*J.cols+w,L=w>0?X-1:X,g=w<J.cols-1?X+1:X,t=C>0?X-J.cols:X,i=C<J.rows-1?X+J.cols:X,K1=(_[L]-_[g])/(100*O*(g-L||1)),x=(_[t]-_[i])/(100*O*((i-t)/J.cols||1)),c=Math.hypot(K1,1,x);a[3*X]=Math.round(K1/c*32767),a[3*X+1]=Math.round(32767/c),a[3*X+2]=Math.round(x/c*32767)}let e=new f1.BufferAttribute(a,3,!0);for(let C of[D,W,V,Y])C.format=f1.RedFormat;for(let C of[M,D,W,V,Y])C.flipY=!1,C.generateMipmaps=!1,C.minFilter=f1.NearestFilter,C.magFilter=f1.NearestFilter,C.needsUpdate=!0;if(B.some((C)=>C.includes("-first.webp")))w8.then(()=>Promise.all(["geography","sinolc"].map((C)=>U($+C+".webp")))).then(([C,w])=>{w.format=f1.RedFormat;for(let X of[C,w])X.flipY=!1,X.generateMipmaps=!1,X.minFilter=f1.NearestFilter,X.magFilter=f1.NearestFilter,X.needsUpdate=!0;o.cover.value.dispose(),o.sino.value.dispose(),o.cover.value=C,o.sino.value=w,N()},(C)=>console.warn("Full class rasters",$,C));let s=!1,u=!1,o={...S1,lawnField:{value:H},lawnReady:{value:0},sportCover:{value:Y},sportGrain:{value:H},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:H},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new f1.Vector3(1,1,1))},sceneClass:{value:V},sino:{value:D},evidence:{value:W},compareWater:{value:!1},satellite:{value:H},baseline:{value:0},outlines:{value:!0},cover:{value:M},chm:{value:H},bounds:{value:new f1.Vector4(k,A,E-k,j-A)},base:{value:J.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1}},b=$==="art/tsinghua/"?{REGIONAL:1}:{},S=new f1.ShaderMaterial({uniforms:o,defines:b,vertexShader:`
    uniform vec4 bounds;varying vec3 ground,smoothNormal;varying vec2 mapUV;
    void main(){ground=position;smoothNormal=normal;mapUV=(position.xz-bounds.xy)/bounds.zw;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    ${g2}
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
    }`}),J1=new f1.Group,r=72,Q1=[],I1=new Uint32Array((J.cols-1)*(J.rows-1)*6),F1=0,B1=new f1.BufferAttribute(I1,1);for(let C=0;C<J.rows-1;C+=r)for(let w=0;w<J.cols-1;w+=r){let X=Math.min(w+r,J.cols-1),L=Math.min(C+r,J.rows-1),g=F1,t=1/0,i=-1/0;for(let c=C;c<=L;c++)for(let X1=w;X1<=X;X1++){let $1=c*J.cols+X1;if(t=Math.min(t,_[$1]),i=Math.max(i,_[$1]),c===L||X1===X)continue;I1[F1++]=$1,I1[F1++]=$1+J.cols,I1[F1++]=$1+1,I1[F1++]=$1+J.cols,I1[F1++]=$1+J.cols+1,I1[F1++]=$1+1}let K1=new f1.BufferGeometry;K1.setAttribute("position",Z1),K1.setAttribute("normal",e),K1.setIndex(B1),K1.setDrawRange(g,F1-g),K1.boundingBox=new f1.Box3(new f1.Vector3(k+w*O,t/100,A+C*O),new f1.Vector3(k+X*O,i/100,A+L*O)),K1.boundingSphere=K1.boundingBox.getBoundingSphere(new f1.Sphere);let x=new f1.Mesh(K1,S);Q1.push(x),J1.add(x)}let O1=new f1.ShaderMaterial({uniforms:o,defines:{...b,SOLID:1},vertexShader:S.vertexShader,fragmentShader:S.fragmentShader}),z1=[];for(let C=0;C<J.rows-1;C+=r)for(let w=0;w<J.cols-1;w+=r)z1.push([w,C,Math.min(w+r,J.cols-1),Math.min(C+r,J.rows-1)]);H8.then(()=>q7(M.image)).then((C)=>{if(!C)return;let w=z1.map(([L,g,t,i])=>{let K1=Math.max(0,Math.floor(L/(J.cols-1)*C.width)-1),x=Math.min(C.width-1,Math.ceil(t/(J.cols-1)*C.width)+1),c=Math.max(0,Math.floor(g/(J.rows-1)*C.height)-1),X1=Math.min(C.height-1,Math.ceil(i/(J.rows-1)*C.height)+1);for(let $1=c>>4;$1<=X1>>4;$1++)for(let A1=K1>>4;A1<=x>>4;A1++)if(!C.full[$1*C.cols+A1])return!1;return!0});if(!w.some(Boolean))return;let X=new f1.Mesh(new f1.BufferGeometry,O1);X.geometry.setAttribute("position",new f1.Float32BufferAttribute(new Float32Array(9),3)),X.geometry.setAttribute("normal",new f1.Float32BufferAttribute(new Float32Array(9),3)),X.frustumCulled=!1,E8(X,()=>{X.geometry.dispose(),Q1.forEach((L,g)=>{if(w[g])L.material=O1}),N()})}).catch((C)=>console.warn("Ground coverage",C));let P1=new f1.BufferGeometry;P1.setAttribute("position",Z1),P1.setAttribute("normal",e),P1.setIndex(B1),P1.boundingBox=Q1.reduce((C,w)=>C.union(w.geometry.boundingBox),new f1.Box3),P1.boundingSphere=P1.boundingBox.getBoundingSphere(new f1.Sphere);let p1=new f1.Mesh(P1,S);p1.visible=!1,J1.add(p1);let d1=new Map;function W1(C){if(d1.has(C))return d1.get(C);let w=Math.ceil((J.cols-1)/C),X=Math.ceil((J.rows-1)/C),L=new Uint32Array(w*X*6),g=0;for(let i=0;i<J.rows-1;i+=C)for(let K1=0;K1<J.cols-1;K1+=C){let x=Math.min(K1+C,J.cols-1),c=Math.min(i+C,J.rows-1),X1=i*J.cols+K1,$1=i*J.cols+x,A1=c*J.cols+K1,_1=c*J.cols+x;L[g++]=X1,L[g++]=A1,L[g++]=$1,L[g++]=A1,L[g++]=_1,L[g++]=$1}let t=new f1.BufferAttribute(L.subarray(0,g),1);return d1.set(C,t),t}return{mesh:J1,height:q,info:J,thematic:o,merge(C,w=1){let X=w===!0?2:w||1,L=X>1?W1(X):B1;if(P1.index!==L)P1.setIndex(L);if(p1.visible===C)return;p1.visible=C;for(let g of Q1)g.visible=!C},detail(C,w,X){if(C<0.6&&!u)u=!0,$8(()=>b2($+"lawn-field.webp",{priority:"low"})).then((L)=>{L.format=f1.RedFormat,L.generateMipmaps=!1,L.minFilter=f1.LinearFilter,L.magFilter=f1.LinearFilter,L.needsUpdate=!0,o.lawnField.value=L,o.lawnReady.value=1,N()}).catch(()=>{u=!1});if(C>=0.16||o.sportReady.value||s)return;if(!J.sportsBounds?.some(([L,g,t,i])=>w.x+X>=L&&w.x-X<=t&&w.z+X>=g&&w.z-X<=i))return;s=!0,O3("athletics-grain").then((L)=>{o.sportGrain.value=L,o.sportReady.value=1,N()}).catch(()=>{}).finally(()=>{s=!1})},onChange(C){N=C},set(C,w){if(C==="baseline"&&w===1)F("satellite","sentinel-rgb.webp");if(C==="canopyHeights"&&w)F("chm","canopy.png",!0);if((C==="contours"||C==="districtView")&&w)F("districtTex","districts.png");o[C].value=w}}}async function q7($){let K=$?.width,Q=$?.height;if(!K||!Q||typeof OffscreenCanvas!=="function")return null;let B=Math.ceil(K/16),U=Math.ceil(Q/16),J=new Uint8Array(B*U).fill(1),I=128,M=new OffscreenCanvas(K,I),D=M.getContext("2d",{willReadFrequently:!0});if(!D)return null;for(let W=0;W<Q;W+=I){let V=Math.min(I,Q-W);D.clearRect(0,0,K,I),D.drawImage($,0,W,K,V,0,0,K,V);let Y=D.getImageData(0,0,K,V).data;for(let H=0;H<V;H++){let N=(W+H>>4)*B,G=H*K*4;for(let F=0;F<K;F++)if(Y[G+F*4+3]<1)J[N+(F>>4)]=0}await new Promise((H)=>setTimeout(H,0))}return{width:K,height:Q,cols:B,full:J}}import*as V2 from"three";function Y5($,K){let{band:Q,stroke:B,crossing:U,polygon:J,guideArrow:I}=K;for(let M of $){let _=function(A,E,j){if(!F.has(A))F.set(A,{type:E,points:[]});F.get(A).points.push(j)},k=function(A=new Set){for(let[E,j]of F)if(!A.has(E)){if(j.points.length>=2)B(j.type,j.points);F.delete(E)}},D=M.sections,W=M.axis==="x",V=M.name==="成府路",Y=(A,E)=>W?[A,E]:[E,A],H=(A)=>M.openings.some(([E,j])=>A>=E&&A<=j),N=(A,E,j)=>{let[O,q,z,Z1,a]=A;return Y(O,E<0?q+(z-q)*j:Z1+(a-Z1)*j)};for(let A of M.links){let E=A.kind==="footway",j=A.kind==="cycleway";K.link(A.points,E?2.2:j?3.3:A.kind==="service"?4.2:6,E?"#b9b2a2":j?"#93958d":"#777a76",E?2:1)}let G=(A,E)=>M.shoulderOpenings[A].some(([j,O])=>E>=j&&E<=O),F=new Map;for(let A=0;A<D.length;A++){let a=function(e,s,u){Z1.add(e),_(e,s,u)},[E,j,O,q,z]=D[A];if(A){let[e,s,u,o,b]=D[A-1],S=(E+e)/2,J1=(r,Q1,I1,F1,B1,O1,z1)=>Q(Y(e,r),Y(e,Q1),Y(E,I1),Y(E,F1),B1,O1,z1);J1(s,b,z,j,"#757775",0.09,1);{if(!H(S)&&(o-u>0.45||q-O>0.45))J1(u,o,q,O,V?"#b5b2a5":"#9caa82",0.115,V?2:1);if(!W&&!G(1,S)){let r=(Q1)=>Q1<135?1.15+0.8*Math.max(0,(Q1+460)/595):2.1;J1(b,b+r(e),z+r(E),z,"#b8ad9c",0.074,2)}else if(V)for(let r of[-1,1]){if(G(r<0?0:1,S))continue;let Q1=r<0?s:b,I1=r<0?j:z;J1(Q1,Q1+r*1.5,I1+r*1.5,I1,"#a4a58a",0.092,1),J1(Q1+r*1.5,Q1+r*4.7,I1+r*4.7,I1+r*1.5,"#999a93",0.087,1)}}}if(H(E)){k();continue}let Z1=new Set;if(q-O<0.45)a("center","opposing",Y(E,(q+O)/2));for(let e of[-1,1]){let s=e<0?j:z;if(!G(e<0?0:1,E))a("edge"+e,"edge",Y(E,s-e*0.28));if(M.dividedRuns.some(([o,b,S])=>o===e&&E>=b&&E<=S)){let o=M.dividedLanes;for(let b=1;b<o;b++)a(e+"lane"+b,"lane",N(D[A],e,b/o))}else if(W)a("cycle"+e,"edge",Y(E,s-e*2.65));if(A%22===12){let o=(W?1:-1)*e;I(N(D[A],e,0.5),W?[o,0]:[0,o])}}k(Z1)}k();for(let A of M.crossingStations){let E=D.findIndex((a)=>a[0]>=A);if(E<=0)continue;let j=D[E-1],O=D[E],q=(A-j[0])/(O[0]-j[0]),z=(a)=>j[a]+q*(O[a]-j[a]),Z1=z(3)-z(2)>1?[[z(1),z(2)],[z(3),z(4)]]:[[z(1),z(4)]];for(let[a,e]of Z1)U([Y(A,a+0.25),Y(A,e-0.25)],4);for(let a of[-1,1]){let e=(W?1:-1)*a,s=A-e*4.1,u=a<0?z(1):z(3),o=a<0?z(2):z(4);B("stop",[Y(s,u+0.25),Y(s,o-0.25)])}}if(!W){let A=D.find((z)=>z[0]>=144),E=D.find((z)=>z[0]>=168),j=(A[2]+A[3])/2,O=(E[2]+E[3])/2,q=(z)=>Y(A[0]+(E[0]-A[0])*z,j+(O-j)*z);for(let z=1;z<11;z++){let Z1=z/11,[a,e]=q(Z1),s=Z1*1.75;J([[a-s,e+0.85],[a+s,e-0.85],[a+s,e-0.55],[a-s,e+1.15]],"#e2decd",0.158)}}}}function M5($,K){let{stroke:Q,polygon:B,profile:U,atDistance:J,flat:I,quad:M,beam:D}=K;for(let W of $.edges)Q("seam",W);for(let W of $.observedEdges)Q("curbJoint",W);for(let W of $.parking)B(W.ring,"#96948b",0.074);for(let W of $.bikes)B(W.ring,"#b2aa9b",0.074);for(let W of $.parking)for(let V of W.rows)Q("parking",V);for(let W of $.bikes)for(let[V,Y]of W.rows){let H=I(...V,0.73),N=I(...Y,0.73);D(I(...V,0.07),H,0.052,"#827e72"),D(H,N,0.052,"#a29e92"),D(N,I(...Y,0.07),0.052,"#827e72")}for(let W of $.stairs){let V=U(W.points,1.25),Y=V.at(-1).d,H=W.count||Math.max(2,Math.round(Y/0.43)),N=(_,k)=>[-1,1].map((A)=>I(_.x+A*_.nx*W.width/2,_.z+A*_.nz*W.width/2,k)),G=N(V[0],0.085),F;for(let _=1;_<=H;_++){let k=N(J(V,_*Y/H),0.085),A=Math.max(...[...G,...k].map((j)=>j[1])),E=([j,,O],q)=>[j,q,O];if(M(E(G[0],A),E(G[1],A),E(k[1],A),E(k[0],A),_%2?"#b1aa97":"#b9b19e"),F!==void 0)M(E(G[0],F),E(G[1],F),E(G[1],A),E(G[0],A),"#948d7c");F=A,G=k}}for(let W of $.fixtures){let[V,Y]=W.p;if(W.type==="bollard"){D(I(V,Y,0.04),I(V,Y,0.85),0.18,"#787971");continue}let[H,N]=W.dir,G=(F,_,k)=>I(V+F*H-_*N,Y+F*N+_*H,k);if(D(G(-1.4,0,0),G(-1.4,0,2.4),0.08,"#827f73"),D(G(-1.4,0,1.8),G(-1.4,0,2.35),0.34,"#78968c"),W.bench)D(G(-0.8,0,0.48),G(0.8,0,0.48),0.31,"#928978");if(W.shelter){for(let F of[-1.6,1.6])D(G(F,0.5,0),G(F,0.5,2.35),0.09,"#83887f");M(G(-2,-0.8,2.38),G(2,-0.8,2.38),G(2,0.8,2.48),G(-2,0.8,2.48),"#9caca6")}}}var R3={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function B5($,K,Q=R3.crosswalk.depth,B){let{bar:U,gap:J}=R3.crosswalk,I=$.at(-1).d,M=Math.floor((I+J)/(U+J)),D=(I-(M-1)*(U+J))/2,W=[];for(let V=0;V<M;V++){let Y=K($,D+V*(U+J)),[H,N]=B||[Y.nx,Y.nz],G=Q/(2*Math.hypot(H,N));W.push([[-1,1].map((F)=>[Y.x+F*H*G,Y.z+F*N*G]),U])}return W}var T7={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function o3({center:$,direction:K,length:Q,movement:B}){let U=Math.hypot(...K),J=K[0]/U,I=K[1]/U;return T7[B].map(([M,D])=>[$[0]+Q*(D*J+M*I),$[1]+Q*(D*I-M*J)])}var S8="#eee9d9",C3="#c7c6b6",i3=new Map;function J8($){if(!i3.has($))i3.set($,[1,3,5].map((K)=>parseInt($.slice(K,K+2),16)/255));return i3.get($)}var H5="#6b6d6a",S7="#999791";async function W5(){let $=l8("art/environment/city-first.webp"),[K,Q,B]=await Promise.all([A2("art/3d/surfaces.json",{fetcher:y2}),A2("data/zhongguancun-avenue.json",{fetcher:y2}),$8((I)=>b2($||"art/environment/city-preview.webp?v=16200",I?{cache:"reload"}:void 0))]);B.anisotropy=4,S1.envCityMap.value=B,B.userData.standIn=Boolean($);let U=(I)=>A2(I,{read:"blob"}).then((M)=>new Response(M.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),J=H8.then(()=>Promise.all([U("art/3d/paving.bin.gz"),U("art/3d/bridge-decks.bin.gz")])).then(([I,M])=>({packed:I,deckBuffer:M}));return{data:K,avenue:Q,context:B,heavy:J}}function V5($,K,Q,B,{data:U,avenue:J,context:I,heavy:M}){let D=I,{height:W}=K,V=new V2.Group,Y=new V2.Group,H=new V2.Group,N=new Map;$.add(V,Y),H.visible=!1,V.add(H);let[G,F,_,k]=P8,A=new V2.PlaneGeometry(_-G,k-F,180,150);A.rotateX(-Math.PI/2),A.translate((_+G)/2,0,(F+k)/2);let E=A.attributes.position;for(let b=0;b<E.count;b++)E.setY(b,B(E.getX(b),E.getZ(b))-0.7);let j=new V2.ShaderMaterial({uniforms:K.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}",fragmentShader:`${g2}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`}),O=new V2.Mesh(A,j);O.renderOrder=l0,$.add(O);let q=!1,z=0;if(D.userData.standIn)w8.then(()=>$8(()=>b2("art/environment/city-preview.webp?v=16200"))).then((b)=>{if(b.anisotropy=4,S1.envCityMap.value===D)S1.envCityMap.value=b,Q();D.dispose(),D=b},(b)=>console.warn("City map",b));function Z1(b){let S=G2().textureSize>=1024?6:3;if(q||b>S||Date.now()<z)return;q=!0,n8.then(()=>b2("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((J1)=>{J1.anisotropy=4,S1.envCityMap.value=J1,D.dispose(),Q()},()=>{q=!1,z=Date.now()+30000})}let a=[],e=!1,u={data:U,roads:V,sports:Y,outer:O,guide:H,detail:Z1,setWide:(b)=>{e=b;for(let S of a)S.setWide(b)}};Promise.all([M,T8()]).then(([b])=>o(b)).catch((b)=>console.error("Campus surfaces",b));function o({packed:b,deckBuffer:S}){function J1(T,f,d,m,n,N1=0){let E1=T.id+":"+Math.floor(f[0]/175)+","+Math.floor(f[2]/175),M1=N.get(E1);if(!M1)M1={group:T,p:[],c:[],k:[]},N.set(E1,M1);M1.p.push(...f,...d,...m),M1.c.push(...n,...n,...n),M1.k.push(N1,N1,N1)}function r(T,f,d){return[T,W(T,f)+d,f]}function Q1(T,f,d,m,n,N1,E1=0){J1(T,f,d,m,N1,E1),J1(T,f,m,n,N1,E1)}let I1=new V2.ShaderMaterial({side:V2.DoubleSide,uniforms:K.thematic,vertexShader:`
    attribute vec3 tint;attribute float surface;varying vec3 ink,p;varying float k;
    void main(){p=position;ink=tint;k=surface;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`
    ${g2}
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
    }`});function F1(T,f=2.4){let d=[],m=0;for(let n=1;n<T.length;n++){let[N1,E1]=T[n-1],[M1,x1]=T[n],j1=M1-N1,D1=x1-E1,T1=Math.hypot(j1,D1);if(T1<0.003)continue;let y1=Math.ceil(T1/f);for(let G1=0;G1<y1;G1++)d.push([N1+j1*G1/y1,E1+D1*G1/y1,m+T1*G1/y1]);m+=T1}if(m)d.push([...T.at(-1),m]);return d.map(([n,N1,E1],M1)=>{let x1=d[Math.max(0,M1-1)],j1=d[Math.min(d.length-1,M1+1)],D1=j1[0]-x1[0],T1=j1[1]-x1[1],y1=Math.hypot(D1,T1)||1;return{x:n,z:N1,d:E1,nx:-T1/y1,nz:D1/y1}})}function B1(T,f,d){let m=T.x+f*T.nx,n=T.z+f*T.nz;return[m,d===null?W(m,n):d,n]}function O1(T,f,d){let m={};for(let n of["x","z","nx","nz","d"])m[n]=T[n]+(f[n]-T[n])*d;return m}function z1(T,f,d,m,n,N1,E1=0,M1=null){let x1=J8(n);for(let j1=1;j1<f.length;j1++){let D1=f[j1-1],T1=f[j1];if(T1.d<=D1.d)continue;for(let y1=D1.d;y1<T1.d-0.00001;){let G1=M1?M1[0]+M1[1]:1,v1=y1-Math.floor((y1+0.0000001)/G1)*G1,t1=!M1||v1<M1[0]-0.0000001,c1=M1?Math.min(T1.d,y1-v1+(t1?M1[0]:G1)):T1.d;if(t1){let p=O1(D1,T1,(y1-D1.d)/(T1.d-D1.d)),C1=O1(D1,T1,(c1-D1.d)/(T1.d-D1.d)),L1=[[p,-1],[p,1],[C1,1],[C1,-1]].map(([o1,J2])=>{let Z2=B1(o1,d+J2*m/2,null);return Z2[1]+=N1,Z2});Q1(T,...L1,x1,E1)}y1=c1}}}function P1(T,f,d,m,n){let N1=new V2.Vector3(...f),E1=new V2.Vector3(...d),M1=E1.clone().sub(N1).normalize(),x1=new V2.Vector3().crossVectors(M1,Math.abs(M1.y)>0.9?new V2.Vector3(1,0,0):new V2.Vector3(0,1,0)).normalize().multiplyScalar(m/2),j1=new V2.Vector3().crossVectors(M1,x1).normalize().multiplyScalar(m/2),D1=(v1)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([t1,c1])=>v1.clone().addScaledVector(x1,t1).addScaledVector(j1,c1).toArray()),T1=D1(N1),y1=D1(E1),G1=J8(n);for(let v1=0;v1<4;v1++)Q1(T,T1[v1],T1[(v1+1)%4],y1[(v1+1)%4],y1[v1],G1);Q1(T,...y1,G1)}let p1=new DataView(b);for(let T=0;T<p1.byteLength;T+=14){let f=p1.getUint16(T+12,!0),d=[0,4,8].map((m)=>r(p1.getInt16(T+m,!0)/16,p1.getInt16(T+m+2,!0)/16,0.032));J1(V,...d,J8(f===1?H5:f===4?"#a09b90":S7),f)}let d1=new DataView(S);for(let T=0;T<d1.byteLength;T+=40){if(d1.getUint8(T+39))continue;let f=[0,12,24].map((d)=>[0,4,8].map((m)=>d1.getFloat32(T+d+m,!0)));J1(V,...f,[36,37,38].map((d)=>d1.getUint8(T+d)/255))}function W1(T,f){let d=1;while(d<T.length-1&&T[d].d<f)d++;let m=T[d-1],n=T[d];return O1(m,n,V2.MathUtils.clamp((f-m.d)/(n.d-m.d),0,1))}function C(T,f,d=0){let m=R3[T];z1(V,f,d,m.width,m.color||S8,m.lift??0.158,0,m.pattern)}function w(T,f,d){for(let[m,n]of B5(F1(T,1),W1,f,d))z1(V,F1(m,1),0,n,"#dedbcc",0.162)}function X(T,f,d){let m=V2.ShapeUtils.triangulateShape(T.map(([n,N1])=>new V2.Vector2(n,N1)),[]);for(let n of m)J1(V,...n.map((N1)=>r(...T[N1],d)),J8(f))}let L=J.sections,g=(T)=>J.openings.some(([f,d])=>T>=f&&T<=d);function t(T,f,d){return r(T,f,d)}function i(T,f){if(f<L[0][0]||f>L.at(-1)[0])return!1;let d=Math.min(L.length-1,Math.round((f-L[0][0])/2));return T>=L[d][1]-0.45&&T<=L[d][3]+0.45}function K1(T,f){let d=T.findIndex((E1)=>E1[0]>=f);if(d<=0)return d===0?T[0]:T.at(-1);let m=T[d-1],n=T[d],N1=(f-m[0])/(n[0]-m[0]);return m.map((E1,M1)=>E1+(n[M1]-E1)*N1)}let x=J.junction.verges;for(let T=1;T<L.length;T++){let[f,d,,m]=L[T-1],[n,N1,,E1]=L[T];if(f<x[0][0]||n>x.at(-1)[0]||g((f+n)/2))continue;let[,M1,x1]=K1(x,f),[,j1,D1]=K1(x,n);for(let[T1,y1,G1,v1]of[[M1,d,N1,j1],[m,x1,D1,E1]])Q1(V,r(T1,f,0.052),r(y1,f,0.052),r(G1,n,0.052),r(v1,n,0.052),J8("#9a958b"),2)}for(let T of J.sides){let f=F1(T.points,1.7),d=T.kind==="footway",m=T.kind==="cycleway";z1(V,f,0,d?2.45:m?3.1:4.4,d?"#9c968c":m?"#878883":H5,0.067,d?2:1)}for(let T=1;T<L.length;T++){let[f,d,m,n]=L[T-1],[N1,E1,M1,x1]=L[T],j1=(D1,T1,y1,G1,v1,t1,c1)=>{let p=Math.max(1,Math.ceil(Math.max(Math.abs(T1-D1),Math.abs(y1-G1))/2));for(let C1=0;C1<p;C1++){let L1=C1/p,o1=(C1+1)/p;Q1(V,t(D1+(T1-D1)*L1,f,v1),t(D1+(T1-D1)*o1,f,v1),t(G1+(y1-G1)*o1,N1,v1),t(G1+(y1-G1)*L1,N1,v1),J8(t1),c1)}};if(j1(d,m,M1,E1,0.09,"#767875",1),j1(m,n,x1,M1,0.09,"#777975",1),!g((f+N1)/2))j1(m-0.22,m+0.22,M1+0.22,M1-0.22,0.16,"#c2baa1",0),j1(d-0.16,d+0.1,E1+0.1,E1-0.16,0.12,"#a8a596",0),j1(n-0.1,n+0.16,x1+0.16,x1-0.1,0.12,"#a8a596",0);if(T%28===0&&!g(f))for(let[D1,T1]of[[(d+m)/2,1],[(m+n)/2,-1]]){let y1=(v1,t1)=>r(D1+t1,f+T1*v1,0.18),G1=J8("#afd6d9");Q1(H,y1(-1.9,-0.18),y1(-1.9,0.18),y1(0.3,0.18),y1(0.3,-0.18),G1),J1(H,y1(0.3,-0.72),y1(0.3,0.72),y1(2,0),G1)}}for(let T of J.markings)if(T.type==="crosswalk")w(T.points,T.depth,T.axis);else if(T.type==="arrow")X(o3(T),S8,0.16);else C(T.type,F1(T.points,1.4));let c={profile:F1,atDistance:W1,flat:r,crossing:w,polygon:X,link:(T,f,d,m)=>z1(V,F1(T,1.8),0,f,d,0.068,m),stroke:(T,f)=>C(T,F1(f,1.4)),beam:(T,f,d,m)=>P1(V,T,f,d,m),quad:(T,f,d,m,n)=>Q1(V,T,f,d,m,J8(n)),band:(T,f,d,m,n,N1,E1)=>{let M1=Math.max(1,Math.ceil(Math.max(Math.hypot(f[0]-T[0],f[1]-T[1]),Math.hypot(d[0]-m[0],d[1]-m[1]))/2)),x1=(j1,D1,T1)=>r(j1[0]+(D1[0]-j1[0])*T1/M1,j1[1]+(D1[1]-j1[1])*T1/M1,N1);for(let j1=0;j1<M1;j1++)Q1(V,x1(T,f,j1),x1(T,f,j1+1),x1(m,d,j1+1),x1(m,d,j1),J8(n),E1)},guideArrow:(T,f)=>{let d=o3({center:T,direction:f,length:3.6,movement:"through"}),m=V2.ShapeUtils.triangulateShape(d.map(([n,N1])=>new V2.Vector2(n,N1)),[]);for(let n of m)J1(H,...n.map((N1)=>r(...d[N1],0.18)),J8("#afd6d9"))}};Y5(U.citySections,c),M5(U.campusStreets,c);function X1(T,f){return U.citySections.some((d)=>{let[m,n]=d.axis==="x"?[T,f]:[f,T];if(m<d.sections[0][0]||m>d.sections.at(-1)[0])return!1;let[,N1,,,E1]=K1(d.sections,m);return n>=N1-1&&n<=E1+1&&d.crossingStations.some((M1)=>Math.abs(M1-m)<9)})}for(let{p:T,axis:f,width:d}of U.crossings){let[m,n]=T,[N1,E1]=f,M1=-E1,x1=N1;if(i(m,n)||X1(m,n))continue;w([[m-M1*d/2,n-x1*d/2],[m+M1*d/2,n+x1*d/2]],3.3)}for(let T of U.imagePaint.filter((f)=>!i(...f.points[0])))z1(V,F1(T.points),0,T.width,T.color,0.121);for(let[,T]of U.curbs){let f=F1(T,1);for(let d=1;d<f.length;d++){let m=f[d-1],n=f[d];P1(V,[m.x,W(m.x,m.z)+0.12,m.z],[n.x,W(n.x,n.z)+0.12,n.z],0.145,"#bab6a6")}}let $1=[];for(let{p:T,axis:f,width:d}of U.signals){if($1.some((j1)=>Math.hypot(j1[0]-T[0],j1[1]-T[1])<9))continue;$1.push(T);let[m,n]=f,N1=T[1]+m*(d/2+0.8),E1=T[0]-n*(d/2+0.8);if(i(...T)){let[,j1,,D1]=K1(L,N1);E1=n>0?j1-0.7:D1+0.7}let M1=W(E1,N1);P1(V,[E1,M1,N1],[E1,M1+4.5,N1],0.14,C3);let x1=[E1+n*2.8,M1+4.35,N1-m*2.8];P1(V,[E1,M1+4.35,N1],x1,0.13,C3),P1(V,[x1[0],x1[1]-0.72,x1[2]],x1,0.3,"#404845");for(let j1=0;j1<3;j1++){let D1=[x1[0]-m*0.17,x1[1]-0.13-0.23*j1,x1[2]-n*0.17];P1(V,D1,[D1[0]-m*0.05,D1[1],D1[2]-n*0.05],0.13,["#ad7465","#a79764","#688b75"][j1])}}let A1=new Map,_1=(T)=>T.join(",");for(let T of U.bridges.filter((f)=>f.part==="span")){let f=Math.max(...T.points.map(([d,m])=>W(d,m)))+5.15;for(let d of T.points)A1.set(_1(d),f)}for(let T of U.bridges){let f=T.part==="stairs",d=T.points,m=F1(d,f?0.38:1.4);if(!m.length)continue;let n=m.at(-1).d,N1=A1.get(_1(d[0]))??W(...d[0])+5.15,E1=W(...d.at(-1))+0.1,M1=Math.max(1,Math.round((N1-E1)/0.155)),x1=(D1)=>f?N1+(E1-N1)*Math.round(D1/n*M1)/M1:N1,j1=-10;for(let D1=0;D1<m.length;D1++){let T1=m[D1],y1=x1(T1.d);if(D1){let G1=m[D1-1],v1=x1(G1.d),t1=J8("#aea99b"),c1=T.width/2,p=B1(G1,-c1,v1),C1=B1(G1,c1,v1),L1=B1(T1,c1,v1),o1=B1(T1,-c1,v1);if(Q1(V,p,C1,L1,o1,t1),f&&v1!==y1)Q1(V,o1,L1,B1(T1,c1,y1),B1(T1,-c1,y1),J8("#877f70"));for(let J2 of[-1,1]){let Z2=J2*c1;Q1(V,B1(G1,Z2,v1),B1(T1,Z2,v1),B1(T1,Z2,y1-0.38),B1(G1,Z2,v1-0.38),J8("#837d70"));for(let n1 of[0.52,1.08])P1(V,B1(G1,Z2,v1+n1),B1(T1,Z2,y1+n1),0.078,C3)}}if(T1.d-j1>=2.05||D1===m.length-1){for(let G1 of[-1,1])P1(V,B1(T1,G1*T.width/2,y1),B1(T1,G1*T.width/2,y1+1.08),0.086,C3);j1=T1.d}}if(!f)for(let D1 of[m[0],m.at(-1)])P1(V,[D1.x,W(D1.x,D1.z),D1.z],[D1.x,N1-0.38,D1.z],0.6,"#959184")}for(let[T,f]of U.sportsPaint)z1(Y,F1(f,1.65),0,T,S8,0.082);for(let[T,f,d,m]of U.goals){let n=W((T[0]+f[0])/2,(T[1]+f[1])/2)+0.055,N1=(E1,M1,x1=0)=>[E1[0]-d[0]*x1,n+M1,E1[1]-d[1]*x1];for(let E1 of[T,f])P1(Y,N1(E1,0),N1(E1,m),0.1,S8),P1(Y,N1(E1,m),N1(E1,m*0.77,1.1),0.07,S8),P1(Y,N1(E1,m*0.77,1.1),N1(E1,0,1.5),0.07,S8);P1(Y,N1(T,m),N1(f,m),0.1,S8),P1(Y,N1(T,m*0.77,1.1),N1(f,m*0.77,1.1),0.07,S8)}let g1=new Map;for(let T of N.values()){if(!g1.has(T.group))g1.set(T.group,[]);g1.get(T.group).push({position:T.p,tint:T.c,surface:T.k})}for(let[T,f]of g1)a.push(_3(T,I1,f,{position:3,tint:3,surface:1}));for(let T of a)T.setWide(e);for(let T of[V,Y])T.traverse((f)=>{if(f.isMesh)f.renderOrder=F3});N.clear(),Q()}return u}import*as s8 from"three";function N5($,K,Q,B,U,J,I){let M=window.CAMPUS,D=[],W=new s8.Vector3,V=null;function Y(S){if(!I||S.button>0)return;V={id:S.currentTarget.dataset.id,x:S.clientX,y:S.clientY,pointer:S.pointerId},I.dispatchEvent(new PointerEvent("pointerdown",S)),S.preventDefault()}addEventListener("pointerup",(S)=>{if(!V||S.pointerId!==V.pointer)return;let{id:J1,x:r,y:Q1}=V;if(V=null,J1&&Math.hypot(S.clientX-r,S.clientY-Q1)<6)setTimeout(()=>U(J1))},!0),addEventListener("pointercancel",()=>{V=null});let H=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function N(S){let J1=K.get(S.id);if(J1){let Q1=S.campus==="thu"&&S.point;return new s8.Vector3(Q1?Q1[0]:J1.origin[0],J1.bounds[4]+1.3,Q1?Q1[1]:J1.origin[2])}let r=S.point;if(!r){let Q1=(S.x-M.screenOrigin[0])/2.1213203436,I1=(S.y-M.screenOrigin[1])/1.0606601718;r=[(Q1+I1)/2,(I1-Q1)/2]}return new s8.Vector3(r[0],B.height(...r)+0.5,r[1])}let G={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},F=Object.fromEntries(Object.entries(G).filter(([,S])=>S)),_=new Map;for(let S of $.values()){let J1=N(S);if(!Number.isFinite(J1.x)||!Number.isFinite(J1.z))continue;let r=H.indexOf(S.district);_.set(S.id,{id:S.id,name:S.name,short:F[S.id],district:S.district,pt:J1,rank:Q.has(S.id)||S.major?-1:r<0?6:r,known:!["未命名","待核","未核名","地图单体"].some((Q1)=>S.name.includes(Q1)),source:S.source,title:[S.name,...S.aliases||[]].join(" · ")})}let k=new Map,A=new Map,E=(S,J1)=>Math.floor(S/30)+","+Math.floor(J1/30);for(let S of _.values()){let J1=E(S.pt.x,S.pt.z);if(!A.has(J1))A.set(J1,[]);A.get(J1).push(S)}for(let S of _.values()){let J1=Math.floor(S.pt.x/30),r=Math.floor(S.pt.z/30);for(let Q1=-1;Q1<=1;Q1++)for(let I1=-1;I1<=1;I1++)for(let F1 of A.get(J1+Q1+","+(r+I1))||[]){if(F1===S||S.name.length<2||F1.name.length<2||!(S.name.includes(F1.name)||F1.name.includes(S.name)))continue;if((S.pt.x-F1.pt.x)**2+(S.pt.z-F1.pt.z)**2>900)continue;if(!k.has(S.id))k.set(S.id,[]);k.get(S.id).push(F1.id)}}let j=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],O=[..._.values()].sort((S,J1)=>S.rank-J1.rank),q=j.map(([S,J1])=>_.has(S)?{..._.get(S),name:J1||_.get(S).name,priority:!0}:null).filter(Boolean),z=new Set(q.map((S)=>S.id)),Z1=O.filter((S)=>$.get(S.id)?.major&&!z.has(S.id)),a=420,e={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},s=[..._.values()].filter((S)=>S.known&&((S.id in G)||(S.district in e))&&!z.has(S.id)&&S.name.length>=2&&S.name.length<=12).map((S)=>({...S,weight:S.id in G?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(S.name)?0.8:e[S.district]})),u=B.info.labels.map(([S,J1,r])=>({pt:new s8.Vector3(S,r-B.info.datum+0.12,J1),n:r,name:r+" m"})),o=B.info.laser.map(([S,J1,r,Q1,I1,F1,B1])=>({pt:new s8.Vector3(S,B.height(S,J1)+0.3,J1),name:r.toFixed(2)+" m · "+Q1,title:I1+" · "+F1+" · "+B1}));function b(S,J1,r,Q1,I1){let{clientWidth:F1,clientHeight:B1}=J1,O1=I1.density==="major",z1=[],P1=new Set,p1=new Set,d1=0,W1=F1<600,C=F1<600?12:28,w=F1<600?42:55;function X(x,c,X1=!1){if(!x)return;if(W.copy(x.pt),I1.flat&&c==="name")W.y=B.height(W.x,W.z)+0.5;if(W.project(S),W.z<-1||W.z>1||Math.abs(W.x)>1||W.y<-1||!X1&&W.y>1)return;let $1=c==="minor";if($1)c="name";let A1=$1?W1?10:12:c==="name"?W1?10.5:13:c==="zone"?12:6.5,_1=c==="name"?X1?18:6:16,g1=(W.x+1)*F1/2,T=X1?Math.max(40,(1-W.y)*B1/2):(1-W.y)*B1/2,f=(x.name.length*A1+_1)/2;if(g1<f||g1>F1-f||T<23||T>B1-8)return;if(!X1&&O1&&c==="name"&&(T<Math.min(80,B1*0.16)||T>B1-Math.min(95,B1*0.12)))return;let d=$1?6:O1?C:4,m=$1?26:O1?w:25;if(!X1&&(P1.has(x.name)||k.get(x.id)?.some((j1)=>p1.has(j1))||z1.some(([j1,D1,T1])=>Math.abs(j1-g1)<T1+f+d&&Math.abs(D1-T)<m)))return;let n=D[d1];if(!n)n=document.createElement("button"),n.type="button",n.onpointerdown=Y,n.onclick=(j1)=>{if((!I||j1.detail===0)&&n.dataset.id)U(n.dataset.id)},D.push(n),J.append(n);if(d1++,n.hidden)n.hidden=!1;let N1=c==="name"?"marker"+(x.id===Q1?" selected":$1?" minor":""):"height-label "+c;if(n.className!==N1)n.className=N1;if(n.textContent!==x.name)n.textContent=x.name;let E1=x.title||x.name,M1=x.id||"",x1=c==="name"?0:-1;if(n.title!==E1)n.title=E1;if(n.dataset.id!==M1)n.dataset.id=M1;if(n.tabIndex!==x1)n.tabIndex=x1;if(n.style.translate=Math.round(g1)+"px "+Math.round(T)+"px",z1.push([g1,T,f]),c==="name"){if(P1.add(x.name),x.id)p1.add(x.id)}}let L=I1.density!=="none";if(L&&I1.zones)for(let x of I1.zones)X(x,"zone");if(L){let x=_.get(Q1),c=I1.focusPin?.id===Q1?I1.focusPin.pt:null,X1=x&&I1.top?.(Q1);X(x&&c?{...x,pt:c}:x&&X1>x.pt.y-1.3?{...x,pt:x.pt.clone().setY(X1+1.3)}:x,"name",!0)}if(I1.laser)for(let x of o)X(x,"laser");if(I1.contours){for(let x of u)if(x.n%I1.interval===0)X(x,"contour")}let g=K.get(Q1)?.bounds||$.get(Q1)?.bounds,t=g?(x)=>x.x>g[0]-4&&x.x<g[3]+4&&x.z>g[2]-4&&x.z<g[5]+4:()=>!1,i=O;if(I1.density==="major"){for(let x of Z1)W.copy(x.pt).project(S),x.distance=W.x**2+W.y**2;i=[...q,...Z1.sort((x,c)=>x.distance-c.distance)]}let K1=Math.max(4,Math.min(10,Math.round(F1*B1/60000)+1));if(L)for(let x of i){if(I1.density==="major"&&P1.size>=K1)break;if(!x.known||x.id===Q1||t(x.pt)||!x.priority&&(r>680&&x.rank>4||r>350&&x.rank>7))continue;X(x,"name")}if(L&&I1.density==="major"&&r<a){let x=r*1.3,c=I1.center?.x??0,X1=I1.center?.z??0,$1=[];for(let g1 of s){if(r>260&&g1.weight>0.3||Math.abs(g1.pt.x-c)>x||Math.abs(g1.pt.z-X1)>x||p1.has(g1.id)||g1.id===Q1||t(g1.pt))continue;if(W.copy(g1.pt).project(S),Math.abs(W.x)>0.92||Math.abs(W.y)>0.92)continue;$1.push([g1.weight+Math.hypot(W.x,W.y*0.8),g1])}$1.sort((g1,T)=>g1[0]-T[0]);let A1=F1<600?5:9,_1=0;for(let[,g1]of $1){if(_1>=A1)break;let T=d1;if(X(g1.short?{...g1,name:g1.short}:g1,"minor"),d1>T)_1++}}for(let x=d1;x<D.length;x++)if(!D[x].hidden)D[x].hidden=!0}return{render:b,anchor:N}}import{Controls as j7,MOUSE as a8,Quaternion as D5,Spherical as G5,TOUCH as r8,Vector2 as W8,Vector3 as A8,Plane as z7,Ray as k7,MathUtils as w7}from"three";var U5={type:"change"},r3={type:"start"},E5={type:"end"},q3=new k7,I5=new z7,g7=Math.cos(70*w7.DEG2RAD),k2=new A8,r2=2*Math.PI,N2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},s3=0.000001;class a3 extends j7{constructor($,K=null){super($,K);if(this.state=N2.NONE,this.enabled=!0,this.target=new A8,this.cursor=new A8,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:a8.ROTATE,MIDDLE:a8.DOLLY,RIGHT:a8.PAN},this.touches={ONE:r8.ROTATE,TWO:r8.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new A8,this._lastQuaternion=new D5,this._lastTargetPosition=new A8,this._quat=new D5().setFromUnitVectors($.up,new A8(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new G5,this._sphericalDelta=new G5,this._scale=1,this._panOffset=new A8,this._rotateStart=new W8,this._rotateEnd=new W8,this._rotateDelta=new W8,this._panStart=new W8,this._panEnd=new W8,this._panDelta=new W8,this._dollyStart=new W8,this._dollyEnd=new W8,this._dollyDelta=new W8,this._dollyDirection=new A8,this._mouse=new W8,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=x7.bind(this),this._onPointerDown=b7.bind(this),this._onPointerUp=v7.bind(this),this._onContextMenu=c7.bind(this),this._onMouseWheel=u7.bind(this),this._onKeyDown=h7.bind(this),this._onTouchStart=p7.bind(this),this._onTouchMove=m7.bind(this),this._onMouseDown=f7.bind(this),this._onMouseMove=y7.bind(this),this._interceptControlDown=d7.bind(this),this._interceptControlUp=l7.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(U5),this.update(),this.state=N2.NONE}update($=null){let K=this.object.position;if(k2.copy(K).sub(this.target),k2.applyQuaternion(this._quat),this._spherical.setFromVector3(k2),this.autoRotate&&this.state===N2.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let Q=this.minAzimuthAngle,B=this.maxAzimuthAngle;if(isFinite(Q)&&isFinite(B)){if(Q<-Math.PI)Q+=r2;else if(Q>Math.PI)Q-=r2;if(B<-Math.PI)B+=r2;else if(B>Math.PI)B-=r2;if(Q<=B)this._spherical.theta=Math.max(Q,Math.min(B,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(Q+B)/2?Math.max(Q,this._spherical.theta):Math.min(B,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let U=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let J=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),U=J!=this._spherical.radius}if(k2.setFromSpherical(this._spherical),k2.applyQuaternion(this._quatInverse),K.copy(this.target).add(k2),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let J=null;if(this.object.isPerspectiveCamera){let I=k2.length();J=this._clampDistance(I*this._scale);let M=I-J;this.object.position.addScaledVector(this._dollyDirection,M),this.object.updateMatrixWorld(),U=!!M}else if(this.object.isOrthographicCamera){let I=new A8(this._mouse.x,this._mouse.y,0);I.unproject(this.object);let M=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),U=M!==this.object.zoom;let D=new A8(this._mouse.x,this._mouse.y,0);D.unproject(this.object),this.object.position.sub(D).add(I),this.object.updateMatrixWorld(),J=k2.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(J!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(J).add(this.object.position);else if(q3.origin.copy(this.object.position),q3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(q3.direction))<g7)this.object.lookAt(this.target);else I5.setFromNormalAndCoplanarPoint(this.object.up,this.target),q3.intersectPlane(I5,this.target)}else if(this.object.isOrthographicCamera){let J=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),J!==this.object.zoom)this.object.updateProjectionMatrix(),U=!0}if(this._scale=1,this._performCursorZoom=!1,U||this._lastPosition.distanceToSquared(this.object.position)>s3||8*(1-this._lastQuaternion.dot(this.object.quaternion))>s3||this._lastTargetPosition.distanceToSquared(this.target)>s3)return this.dispatchEvent(U5),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return r2/60*this.autoRotateSpeed*$;else return r2/60/60*this.autoRotateSpeed}_getZoomScale($){let K=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*K)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,K){k2.setFromMatrixColumn(K,0),k2.multiplyScalar(-$),this._panOffset.add(k2)}_panUp($,K){if(this.screenSpacePanning===!0)k2.setFromMatrixColumn(K,1);else k2.setFromMatrixColumn(K,0),k2.crossVectors(this.object.up,k2);k2.multiplyScalar($),this._panOffset.add(k2)}_pan($,K){let Q=this.domElement;if(this.object.isPerspectiveCamera){let B=this.object.position;k2.copy(B).sub(this.target);let U=k2.length();U*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*U/Q.clientHeight,this.object.matrix),this._panUp(2*K*U/Q.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/Q.clientWidth,this.object.matrix),this._panUp(K*(this.object.top-this.object.bottom)/this.object.zoom/Q.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,K){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let Q=this.domElement.getBoundingClientRect(),B=$-Q.left,U=K-Q.top,J=Q.width,I=Q.height;this._mouse.x=B/J*2-1,this._mouse.y=-(U/I)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let K=this.domElement;this._rotateLeft(r2*this._rotateDelta.x/K.clientHeight),this._rotateUp(r2*this._rotateDelta.y/K.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let K=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(r2*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);K=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-r2*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);K=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(r2*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);K=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-r2*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);K=!0;break}if(K)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let K=this._getSecondPointerPosition($),Q=0.5*($.pageX+K.x),B=0.5*($.pageY+K.y);this._rotateStart.set(Q,B)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let K=this._getSecondPointerPosition($),Q=0.5*($.pageX+K.x),B=0.5*($.pageY+K.y);this._panStart.set(Q,B)}}_handleTouchStartDolly($){let K=this._getSecondPointerPosition($),Q=$.pageX-K.x,B=$.pageY-K.y,U=Math.sqrt(Q*Q+B*B);this._dollyStart.set(0,U)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let Q=this._getSecondPointerPosition($),B=0.5*($.pageX+Q.x),U=0.5*($.pageY+Q.y);this._rotateEnd.set(B,U)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let K=this.domElement;this._rotateLeft(r2*this._rotateDelta.x/K.clientHeight),this._rotateUp(r2*this._rotateDelta.y/K.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let K=this._getSecondPointerPosition($),Q=0.5*($.pageX+K.x),B=0.5*($.pageY+K.y);this._panEnd.set(Q,B)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let K=this._getSecondPointerPosition($),Q=$.pageX-K.x,B=$.pageY-K.y,U=Math.sqrt(Q*Q+B*B);this._dollyEnd.set(0,U),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let J=($.pageX+K.x)*0.5,I=($.pageY+K.y)*0.5;this._updateZoomParameters(J,I)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let K=0;K<this._pointers.length;K++)if(this._pointers[K]==$.pointerId){this._pointers.splice(K,1);return}}_isTrackingPointer($){for(let K=0;K<this._pointers.length;K++)if(this._pointers[K]==$.pointerId)return!0;return!1}_trackPointer($){let K=this._pointerPositions[$.pointerId];if(K===void 0)K=new W8,this._pointerPositions[$.pointerId]=K;K.set($.pageX,$.pageY)}_getSecondPointerPosition($){let K=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[K]}_customWheelEvent($){let K=$.deltaMode,Q={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(K){case 1:Q.deltaY*=16;break;case 2:Q.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)Q.deltaY*=10;return Q}}function b7($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function x7($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function v7($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(E5),this.state=N2.NONE;break;case 1:let K=this._pointers[0],Q=this._pointerPositions[K];this._onTouchStart({pointerId:K,pageX:Q.x,pageY:Q.y});break}}function f7($){let K;switch($.button){case 0:K=this.mouseButtons.LEFT;break;case 1:K=this.mouseButtons.MIDDLE;break;case 2:K=this.mouseButtons.RIGHT;break;default:K=-1}switch(K){case a8.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=N2.DOLLY;break;case a8.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=N2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=N2.ROTATE}break;case a8.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=N2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=N2.PAN}break;default:this.state=N2.NONE}if(this.state!==N2.NONE)this.dispatchEvent(r3)}function y7($){switch(this.state){case N2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case N2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case N2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function u7($){if(this.enabled===!1||this.enableZoom===!1||this.state!==N2.NONE)return;$.preventDefault(),this.dispatchEvent(r3),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(E5)}function h7($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function p7($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case r8.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=N2.TOUCH_ROTATE;break;case r8.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=N2.TOUCH_PAN;break;default:this.state=N2.NONE}break;case 2:switch(this.touches.TWO){case r8.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=N2.TOUCH_DOLLY_PAN;break;case r8.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=N2.TOUCH_DOLLY_ROTATE;break;default:this.state=N2.NONE}break;default:this.state=N2.NONE}if(this.state!==N2.NONE)this.dispatchEvent(r3)}function m7($){switch(this._trackPointer($),this.state){case N2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case N2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case N2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case N2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=N2.NONE}}function c7($){if(this.enabled===!1)return;$.preventDefault()}function d7($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function l7($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as V1 from"three";import*as m2 from"three";function A5($,K,Q,B,U){let J=!1,I=null,M=0,D=new m2.Box3;for(let W of K.models)if(W.signs)D.expandByPoint(new m2.Vector3(...W.bounds.slice(0,3))),D.expandByPoint(new m2.Vector3(...W.bounds.slice(3)));return function(V){let Y=K.signTexture;if(!Y||I||J||Date.now()<M||!V.intersectsBox(D))return;J=!0,b2(Q+Y.file+"?v="+K.geometryRevision,{priority:"low"}).then((H)=>{H.anisotropy=8;let N=[],G=[];for(let k of K.models){let A=k.signs;if(!A)continue;for(let E=0;E<A.length;E+=5){for(let j=0;j<3;j++)N.push(k.origin[j]+A[E+j]/64);G.push(A[E+3]/(16*Y.size[0]),A[E+4]/(16*Y.size[1]))}}let F=new m2.BufferGeometry;F.setAttribute("position",new m2.Float32BufferAttribute(N,3)),F.setAttribute("uv",new m2.Float32BufferAttribute(G,2));let _=new m2.ShaderMaterial({uniforms:{...B,lettering:{value:H}},side:m2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
          varying vec2 coord; varying vec3 world;
          void main(){coord=uv;world=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
        `,fragmentShader:`
          ${g2}
          varying vec2 coord; varying vec3 world; uniform sampler2D lettering;
          void main(){
            vec4 ink=texture2D(lettering,coord);
            if(ink.a<.38)discard;
            vec3 normal=normalize(cross(dFdx(world),dFdy(world)));
            gl_FragColor=vec4(sceneLight(ink.rgb,world,normal,.0,.55,.12),1.);
          }
        `});I=new m2.Mesh(F,_),E8(I,()=>{$.add(I),U()})},()=>{J=!1,M=Date.now()+5000})}}function _5($,K,Q,B,U){let J=null,I=null,M=null,D,W=[],V=new Map;function Y(G){for(let F of G)B(F)}function H(){clearTimeout(D),M?.terminate(),M=null,Y(W),W=[]}function N(G){if(G!==null&&Date.now()<(V.get(G)||0))G=null;if(G===I)return;if(H(),I=G,J)Y(J.meshes),J=null;if(G===null)return;D=setTimeout(()=>{let F=$[G],_=F.parts,k=0;M=new Worker("orbit-worker.js");let A=()=>{V.set(G,Date.now()+30000),H(),I=null,U()};function E(){let[j,O]=_[k];M.postMessage({key:G,url:"art/3d/parts/"+F.file+"-"+j+".bin.gz"+K,groups:[[{index:G,origin:F.origin,offset:0,count:O,retint:F.retint}]]})}M.onerror=A,M.onmessage=({data:j})=>{if(j.error){A();return}if(j.batch){let O=Q(j.batch);O.visible=!1,W.push(O)}if(j.done&&++k===_.length){J={index:G,meshes:W},W=[],M.terminate(),M=null;for(let O of J.meshes)O.visible=!0;U()}else if(j.done)E()},E()},180)}return{update:N,showing:(G)=>J?.index===G,requested:()=>I,meshes:()=>J?.meshes||[]}}import*as X8 from"three";var F5={},t3=6,L5=14;function T3(){return 0}function e3($){let K=(Q)=>{let B=T3(Q)>0;if(B==="FACADES"in $.defines)return;if(B)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};K(S2.tier),x2(K)}function n7($,K){let Q=F5[K.includes("tsinghua")?"thu":"pku"]||{},B=new Float32Array($.length*t3*4);for(let[J,I]of $.entries()){let M=Q[I.id];if(!M)continue;let D=J*t3*4,W=M.ent||[],V=W[0]||[0,0,-1,0],Y=W[1]||[0,0,-1,0];B.set([I.bounds[1],M.fh,M.g,M.st],D),B.set([M.wall[0]/255,M.wall[1]/255,M.wall[2]/255,M.sty+16*(M.flat||0)],D+4),B.set([M.w[0],M.w[1],M.w[2],M.w[3]],D+8),B.set([M.frame[0]/255,M.frame[1]/255,M.frame[2]/255,M.px],D+12),B.set([M.pz,V[0],V[1],V[2]*8+V[3]],D+16);let H=M.base?(M.base[0]>>3<<10|M.base[1]>>3<<5|M.base[2]>>3)*4+(M.bs||1):0;B.set([Y[0],Y[1],Y[2]*8+Y[3],H],D+20)}let U=new X8.DataTexture(B,t3,$.length,X8.RGBAFormat,X8.FloatType);return U.needsUpdate=!0,U}function P5($,K){let Q={facadeTex:{value:n7($,K)},facadeLevel:{value:T3(S2.tier)}};return x2((B)=>{Q.facadeLevel.value=T3(B)}),Q}var O5=`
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
  if(facadeLevel<.5 || abs(n.y)>.5 || sw==${L5}.)return f;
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
}`;function C5($,K,Q){let U=(F5[Q.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!U||!U.ent||T3(S2.tier)===0)return null;let J=[],I=[],M=[0.8,0.79,0.76],D=[0.7,0.69,0.66];function W(Y,H,N,G,F,_,k){let A=[[Y,H,N],[G,H,N],[G,F,N],[Y,F,N],[Y,H,_],[G,H,_],[G,F,_],[Y,F,_]],E=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[j,O,q,z]of E)for(let Z1 of[j,O,q,j,q,z])J.push(...A[Z1]),I.push(k[0]*255,k[1]*255,k[2]*255,L5)}for(let[Y,H,N,G]of U.ent){let z=function(Z1,a,e,s,u,o,b){let S=[Y+k*Z1+F*e,Y+k*a+F*e,Y+k*a+F*s,Y+k*Z1+F*s],J1=[H+A*Z1+_*e,H+A*a+_*e,H+A*a+_*s,H+A*Z1+_*s];W(Math.min(...S),u,Math.min(...J1),Math.max(...S),o,Math.max(...J1),b)},F=N===0?1:N===1?-1:0,_=N===3?1:N===4?-1:0,k=_,A=-F,E=$.bounds[1],j=G/2+0.7,O=G>3?2.2:1.6,q=Math.min(U.g-0.25,3.05);if(z(-j,j,-0.4,O,E+q-0.22,E+q,M),G>3)z(-j+0.15,-j+0.4,O-0.35,O-0.1,E,E+q-0.22,D),z(j-0.4,j-0.15,O-0.35,O-0.1,E,E+q-0.22,D);for(let Z1=0;Z1<3;Z1++)z(-j+0.2-Z1*0.12,j-0.2+Z1*0.12,-0.3,0.5+(Z1+1)*0.32,E-0.02,E+0.38-Z1*0.12,D)}let V=new X8.BufferGeometry;return V.setAttribute("position",new X8.BufferAttribute(new Float32Array(J),3)),V.setAttribute("tint",new X8.BufferAttribute(new Uint8Array(I),4,!0)),V.setAttribute("owner",new X8.BufferAttribute(new Uint16Array(J.length/3).fill(K),1)),V.computeBoundingSphere(),V.computeBoundingBox(),V}import*as Q8 from"three";function q5($,K){let Q=1/0,B=1/0,U=1/0,J=-1/0,I=-1/0,M=-1/0;for(let D=0;D<K.length;D+=3){let W=K[D],V=K[D+1],Y=K[D+2];if(W<Q)Q=W;if(W>J)J=W;if(V<B)B=V;if(V>I)I=V;if(Y<U)U=Y;if(Y>M)M=Y}if(!(Q<=J)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new Q8.Box3(new Q8.Vector3(Q,B,U),new Q8.Vector3(J,I,M)),$.boundingSphere=new Q8.Sphere(new Q8.Vector3((Q+J)/2,(B+I)/2,(U+M)/2),Math.hypot(J-Q,I-B,M-U)/2)}function T5($){let K=1/0,Q=1/0,B=1/0,U=-1/0,J=-1/0,I=-1/0;for(let M=0;M<$.length;M+=3){let D=$[M],W=$[M+1],V=$[M+2];if(D<K)K=D;if(D>U)U=D;if(W<Q)Q=W;if(W>J)J=W;if(V<B)B=V;if(V>I)I=V}return K<=U?new Q8.Box3(new Q8.Vector3(K,Q,B),new Q8.Vector3(U,J,I)):new Q8.Box3}import*as u1 from"three";var S5=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1208.2,-705.8],[1209.8,-488.2],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];import*as b1 from"three";var i7=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],s7=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],r7=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],a7=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class $0 extends Error{}var H3=null;function t7(){if(H3)return H3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};H3=class{constructor(Q){this.real=Q,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let K=H3.prototype;for(let Q of r7)if(Q in $)K[Q]=function(...B){this.ops.push(1,Q,B)};for(let Q of i7)if(Q in $)K[Q]=function(...B){if(this.ops.push(1,Q,B),this.mirror[Q](...B),Q==="save")this.stack.push({...this.state});else if(Q==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let Q of s7)if(Q in $)K[Q]=function(...B){return this.real[Q](...B)};for(let Q of a7)if(Q in $)Object.defineProperty(K,Q,{get(){return Q in this.state?this.state[Q]:this.real[Q]},set(B){this.state[Q]=B,this.ops.push(0,Q,B)}});for(let Q of Object.getOwnPropertyNames($))if(!(Q in K)&&typeof Object.getOwnPropertyDescriptor($,Q).value==="function")K[Q]=()=>{throw new $0(Q)};return H3}var S3=null;function j5($,K,Q){let B=t7();if(!S3){let J=document.createElement("canvas");J.width=J.height=1,S3=J.getContext("2d")}S3.setTransform($.getTransform());let U=new B($);U.mirror=S3;try{K(U,...Q)}catch(J){if(J instanceof $0)return null;throw J}return U.ops}function z5($,K,Q,B){let U=Q;while(U<K.length){let J=Math.min(K.length,U+1536);for(;U<J;U+=3)if(K[U]===0)$[K[U+1]]=K[U+2];else $[K[U+1]](...K[U+2]);if(performance.now()>=B)break}return U}var f8=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-4wxth3c9.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-kyb17t4c.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:0.04,phone:{extent:124}},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-5ymxe2f6.js")},{id:"pku-wusi",view:{azimuth:40,tilt:30,extent:135,look:[264.4,632.3],phone:{azimuth:35,tilt:33,extent:200,low:0,look:[240,628]}},campus:"pku",replaces:[],place:"relation/20442151",at:[264.4,632.3],radius:60},{id:"pku-weiming-lake",view:{azimuth:-111,tilt:28,extent:220},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0,extent:36,low:0.32,phone:{extent:36,low:0.08}},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-ztnwgpy2.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-73gwdc7a.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:118,tilt:21,extent:44,low:0.18,look:[454.3,136],phone:{azimuth:118,extent:38,low:0.35,look:[454.3,127]}},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-1nt3sfvv.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-p555kete.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-evdc107r.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-66t7zype.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-qwkkkz2h.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-wbyvxpac.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-mhmy89r2.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-wwq0svtq.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-tn4vmzcx.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-3c6nc30a.js")},{id:"pku-sanjiaodi",view:{azimuth:-30,extent:32,phone:{extent:36,low:0.32}},campus:"pku",replaces:[],place:"way/1100981978",at:[30.2,444.6],radius:16,load:()=>import("./sanjiaodi-2k092mh3.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-sp31x5de.js")},{id:"pku-jingyuan-lawn",view:{azimuth:40,tilt:34,extent:135,phone:{azimuth:70,tilt:30,extent:92,low:0.05,look:[-214,181]}},campus:"pku",replaces:[],place:"way/226703004",at:[-163.6,176],radius:60},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-z9nzan6p.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-z9nzan6p.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-z9nzan6p.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-z9nzan6p.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-z9nzan6p.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-z9nzan6p.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-100,tilt:14,low:0.05,phone:{azimuth:-90,tilt:14,low:0.3},extent:46,front:[228,178],wall:22.5,roof:0.25},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-x96wmte6.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-4twrs462.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-x9psqqn6.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-egmasp92.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-s2x7ajmt.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-3tt1vf9h.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-3tt1vf9h.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-3tt1vf9h.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-3tt1vf9h.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-900vw9y4.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-900vw9y4.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-ba8hmd97.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-prgfkmys.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-qvhmszxb.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-a33pmrj1.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-3gsxhnw8.js")},{id:"pku-nongyuan",view:{azimuth:135,tilt:16,extent:30,low:0.3,front:[212,457],phone:{tilt:19,extent:46,low:0.44}},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-z4f8k1ax.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-0dtb1n92.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-s9ak1qw4.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-r9j82zt7.js")},{id:"pku-dorms28",view:{azimuth:90,tilt:16,extent:50,low:0.3,phone:{tilt:16,extent:58}},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-h80vn7b9.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-jngpzv85.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-d4zfeffr.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-xmbaffje.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-ka6zkz9k.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-j4hd9fnd.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-j4hd9fnd.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-j4hd9fnd.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-canteen",view:{azimuth:90,tilt:18,extent:30,low:0.3,front:[29.2,310.5]},campus:"pku",replaces:[],at:[11.6,307.2],radius:24,clip:{model:"way/446944417",boxes:[[26.7,0,304.8,31,9,317]]},load:()=>import("./yannan-canteen-zc83gnes.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-mwr5xgd3.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-mwr5xgd3.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-mwr5xgd3.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-mwr5xgd3.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-mwr5xgd3.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-mwr5xgd3.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-mwr5xgd3.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-mwr5xgd3.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-mwr5xgd3.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-mwr5xgd3.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-276d9sgg.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-276d9sgg.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-276d9sgg.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-276d9sgg.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-276d9sgg.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-276d9sgg.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-0sptfe0h.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-0sptfe0h.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-0sptfe0h.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-0sptfe0h.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-guanghua",view:{azimuth:50,tilt:28,extent:45,low:0.3,front:[281.5,-306.3],look:[288,-311],phone:{extent:76,low:0,look:[281.5,-306.3]}},campus:"pku",replaces:["way/240825567"],at:[300,-300],radius:60,load:()=>import("./guanghua-dy4xgs95.js")},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-dxnjn2w0.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0,look:[1218.5,-866.3],extent:24,low:0,phone:{look:[1218.5,-866.3]}},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-gg7yavhs.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-wsn2zwqg.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997]},campus:"thu",replaces:["way/83805067","way/1337329588"],load:()=>import("./xuetang-h45xkb1x.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-8qhpag3q.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-w7gx8gm8.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-v3vezmyg.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90,phone:{extent:42}},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-vej5fcqt.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-x4ap4gg8.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-7jtsjhhf.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-7rd0gnnm.js")},{id:"thu-old-library",view:{azimuth:-35,tilt:14,extent:60,low:0.3,front:[1280,-1274],phone:{extent:45}},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-gcxr3gtv.js")},{id:"thu-new-xuetang",view:{azimuth:-90,tilt:14,extent:64,low:0.35,front:[1613.5,-926],wall:17,roof:0.3,near:45,phone:{tilt:20,extent:78,low:0.22}},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-2y39kzqf.js")},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-8wfnm9zn.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-x9a7882e.js")},{id:"thu-zijing",view:{azimuth:20},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-v4gajwwe.js")},{id:"thu-guanchou",view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:0.25,phone:{azimuth:45,extent:58,low:0.2}},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-8hy0yn1p.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-z21ew8e0.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-bmstndp1.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-6fkr20kx.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-hhanscdd.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-d99tarvh.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-9wdaq7ts.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-d14mep7r.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-pvz5893s.js")},{id:"thu-qingfenyuan",view:{azimuth:-90,tilt:25,extent:36,low:0.08,front:[1518.6,-1410],wall:15.4,roof:0.25,phone:{extent:0,low:0.22}},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-phkjd1jg.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-bm2r9r53.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-bm2r9r53.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-bm2r9r53.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:-40,tilt:10,extent:55,low:0.3,front:[1650.8,-1015.4],phone:{tilt:30,extent:78,low:0.3}},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-ynpxak5h.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-kxa9vbw2.js")},{id:"thu-zijing-field",view:{azimuth:15,tilt:28,extent:150,look:[1640,-1880],phone:{tilt:24,extent:110,low:0.35,look:[1640,-1925]}},campus:"thu",replaces:[],place:"way/32954864",at:[1651.4,-1851.1],radius:60},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-bq3kqmma.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-6rghx7ny.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-8cddnxgr.js")},{id:"thu-lingling-pavilion",view:{azimuth:0},campus:"thu",replaces:["way/1070554929"],load:()=>import("./lingling-pavilion-hyg683nk.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-n5jh0q15.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-n5jh0q15.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-sq110sf7.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-kpmp61eg.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-8g4zb1sh.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-01qh8j3p.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-9pbs3n3k.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:0.36,phone:{extent:60,low:0.3}},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-1r97zkf8.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-xjtkvzhj.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-fsa654t0.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-5mqe8v23.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-5k64et90.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-a10fd40z.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-g2vfrcv6.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-0h70bewt.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-g56q4687.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-2bvcnztv.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-e3fzphgx.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-5sysdw4e.js")}],J0=[8000,20000,40000],w5=[[453.4,134.8,7]];function K0($){let K=f8.find((Q)=>Q.view&&(Q.replaces.includes($)||Q.place===$||Q.clip?.model===$));return K?{tilt:25,...K.view}:null}function k5($={}){let K={...S1,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new b1.Vector3(...b5($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},landmarkFade:$.fade||{value:new b1.Vector2(0,1)},flood:{value:new b1.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)},groundLevel:{value:$.ground??-1e4},planSide:{value:$.planSide??0}},Q={};if($.flat)Q.FLAT=1;if($.batch)Q.BATCH=1;if($.vine)Q.VINE=1;if($.lawn)Q.LAWN=1;if($.roofTiles)Q.ROOF_TILES=1;return new b1.ShaderMaterial({uniforms:K,vertexColors:!0,side:$.side??b1.FrontSide,defines:Q,vertexShader:`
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
      ${g2}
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
        // Plain (untextured) grey flat parts: roofs above the base take the shared membrane, plant
        // and skylights, parts at the base the granite plaza grid, in the landmark's own frame
        // (orbit-shadow.js roofDetail / plazaDetail; critique 8 #1, #10).
        // Membrane decks already textured by lib/roof.js take the stains only.
        if(hasMap>.5 && n.y>.92 && envPhysical>.5 && groundLevel>-1e3 && world.y-groundLevel>2.5)
          ink=roofStains(ink,vLocal.xz,max(length(dFdx(vLocal.xz)),length(dFdy(vLocal.xz))),fract(groundLevel*.37)*50.);
        if(hasMap<.5 && glassy<.5 && n.y>.92 && envPhysical>.5 && groundLevel>-1e3){
          float chroma=max(max(ink.r,ink.g),ink.b)-min(min(ink.r,ink.g),ink.b),l=dot(ink,vec3(.3,.59,.11));
          float px=max(length(dFdx(vLocal.xz)),length(dFdy(vLocal.xz))),above=world.y-groundLevel;
          if(above>2.5 && chroma<.045 && l>.2 && l<.86)ink=roofDetail(ink,vLocal.xz,px,fract(groundLevel*.37)*50.,planSide>=16.);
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
      }`})}var Z0=new WeakMap;function g5($){if(Z0.has($))return Z0.get($);let K=$.image,Q=Math.max(8,Math.min(256,K?.width||0,K?.height||0)),B=()=>[1,1,1,1];try{let U=document.createElement("canvas");U.width=U.height=Q;let J=U.getContext("2d",{willReadFrequently:!0});J.drawImage(K,0,0,Q,Q);let I=J.getImageData(0,0,Q,Q).data,M=new Float64Array((Q+1)*(Q+1)*4);for(let V=0;V<Q;V++)for(let Y=0;Y<Q;Y++)for(let H=0;H<4;H++){let N=((V+1)*(Q+1)+Y+1)*4+H;M[N]=I[(V*Q+Y)*4+H]/255+M[N-4]+M[N-(Q+1)*4]-M[N-(Q+1)*4-4]}let D=(V,Y,H,N,G)=>{let F=(H-V)*(N-Y);for(let _=0;_<4;_++)G[_]+=M[(N*(Q+1)+H)*4+_]-M[(Y*(Q+1)+H)*4+_]-M[(N*(Q+1)+V)*4+_]+M[(Y*(Q+1)+V)*4+_];return F},W=(V,Y)=>{if(Y-V>=1)return[[0,Q]];let H=V-Math.floor(V),N=H+(Y-V),G=Math.floor(H*Q),F=Math.max(G+1,Math.ceil(N*Q));return F<=Q?[[G,F]]:[[G,Q],[0,F-Q]]};B=(V,Y,H,N)=>{let G=[0,0,0,0],F=0;if($.flipY){let _=1-N;N=1-Y,Y=_}for(let[_,k]of W(V,H))for(let[A,E]of W(Y,N))F+=D(_,A,k,E,G);return G.map((_)=>_/Math.max(1,F))}}catch{}return Z0.set($,B),B}function e7($,K){let Q=[],B=[],U=[],J=[];$.updateMatrixWorld(!0);let I=new b1.Vector3;return $.traverse((M)=>{if(!M.isMesh)return;let D=M.geometry.index?M.geometry.toNonIndexed():M.geometry,W=M.material.uniforms||{},V=D.attributes.position,Y=D.attributes.color,H=D.attributes.uv,N=W.hasMap?.value>0.5?W.map.value:null,G=N?g5(N):null,F=W.tintColor?.value||{x:1,y:1,z:1},_=W.glow?.value||0,k=W.flood?.value;for(let A=0;A+2<V.count;A+=3){let E=[1,1,1,1];if(G&&H){let j=[H.getX(A),H.getX(A+1),H.getX(A+2)],O=[H.getY(A),H.getY(A+1),H.getY(A+2)];E=G(Math.min(...j),Math.min(...O),Math.max(...j)+0.0001,Math.max(...O)+0.0001)}for(let j=A;j<A+3;j++){I.fromBufferAttribute(V,j).applyMatrix4(M.matrixWorld),Q.push(I.x,I.y,I.z);let O=Y?Y.getX(j):1,q=Y?Y.getY(j):1,z=Y?Y.getZ(j):1;B.push(O*F.x*E[0],q*F.y*E[1],z*F.z*E[2]);let Z1=k?.x>0?k.x*Math.exp(-Math.max(0,I.y-k.y)/k.z)*(0.3*O*F.x*E[0]+0.59*q*F.y*E[1]+0.11*z*F.z*E[2])*1.1:0;U.push(_*(1-E[3])+Z1),J.push(K)}}}),{pos:Q,col:B,glow:U,slots:J}}function b5($){let K=typeof $==="string"?parseInt($.slice(1),16):$;return[(K>>16&255)/255,(K>>8&255)/255,(K&255)/255]}function $6($,K){let Q=[],B=0;for(let Y of $){let H=Y.geometry;if(H.index)H=H.toNonIndexed();if(Y.matrix)H=H.clone().applyMatrix4(Y.matrix);if(!H.attributes.normal)H.computeVertexNormals();let N=H.attributes.position.array,G=H.attributes.normal.array,F=H.attributes.uv?.array,_=N.length/3;if(Y.uv){let[k,A,E,j]=Y.uv,O=new Float32Array(_*2);for(let q=0;q<_;q++){let z=F?Math.min(1,Math.max(0,F[2*q])):0.5,Z1=F?Math.min(1,Math.max(0,F[2*q+1])):0.5;O[2*q]=k+z*E,O[2*q+1]=A+(1-Z1)*j}F=O}Q.push({part:Y,p:N,n:G,uv:F,count:_}),B+=_}let U=new Float32Array(B*3),J=new Float32Array(B*3),I=new Float32Array(B*3),M=new Float32Array(B*2),D=0;for(let{part:Y,p:H,n:N,uv:G,count:F}of Q){if(U.set(H,D*3),J.set(N.length===H.length?N:N.subarray(0,H.length),D*3),Y.colors)I.set(Y.colors.length>F*3?Y.colors.slice(0,F*3):Y.colors,D*3);else{let[_,k,A]=b5(Y.color??16777215);for(let E=D*3,j=(D+F)*3;E<j;E+=3)I[E]=_,I[E+1]=k,I[E+2]=A}if(G)M.set(G.length>F*2?G.subarray(0,F*2):G,D*2);D+=F}let W=new b1.BufferGeometry;W.setAttribute("position",new b1.BufferAttribute(U,3)),W.setAttribute("normal",new b1.BufferAttribute(J,3)),W.setAttribute("color",new b1.BufferAttribute(I,3)),W.setAttribute("uv",new b1.BufferAttribute(M,2)),W.computeBoundingSphere(),W.computeBoundingBox();let V=new b1.Mesh(W,K);return V.layers.enable(2),V}function J6($){let K=0;return $.traverse((Q)=>{if(Q.isMesh){let B=Q.geometry;K+=(B.index?B.index.count:B.attributes.position.count)/3}}),K}function v8($){$.traverse((K)=>{if(K.geometry)K.geometry.dispose();let Q=Array.isArray(K.material)?K.material:K.material?[K.material]:[];for(let B of Q){for(let U of Object.keys(B.uniforms||{}))if(U==="map"&&B.uniforms.map.value)B.uniforms.map.value.dispose();B.dispose()}})}function x5($,K,Q,B,U=()=>{}){let J=0,I=()=>{clearTimeout(J),J=setTimeout(U,700)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},motion(){},pick(){},top(){return null},dispose(){}};let M=new b1.Group;M.name="landmarks",$.add(M);let D=new b1.Frustum,W=new b1.Matrix4,V=[];for(let X of f8){if(!X.load)continue;let L=K.find((c)=>c.campus===X.campus);if(!L)continue;let g=X.replaces.map((c)=>L.models.find((X1)=>X1.id===c)).filter(Boolean);if(X.replaces.length&&!g.length)continue;let t=X.clip&&L.models.find((c)=>c.id===X.clip.model);if(X.clip&&!t)continue;if(t&&!g.length)g.push(t);let i=new b1.Box3;if(g.length&&!X.at)for(let c of g)i.expandByPoint(new b1.Vector3(...c.bounds.slice(0,3))),i.expandByPoint(new b1.Vector3(...c.bounds.slice(3)));else{let[c,X1]=X.at,$1=Q(c,X1),A1=X.radius;i.set(new b1.Vector3(c-A1,$1-1,X1-A1),new b1.Vector3(c+A1,$1+A1*1.5,X1+A1))}let K1=g[0],x=K1?{origin:K1.origin,bounds:K1.bounds,ground:K1.bounds[1],center:{x:(K1.bounds[0]+K1.bounds[3])/2,z:(K1.bounds[2]+K1.bounds[5])/2},size:{x:K1.bounds[3]-K1.bounds[0],y:K1.bounds[4]-K1.bounds[1],z:K1.bounds[5]-K1.bounds[2]}}:{origin:[X.at[0],Q(...X.at),X.at[1]],bounds:i.min.toArray().concat(i.max.toArray()),ground:Q(...X.at),center:{x:X.at[0],z:X.at[1]},size:{x:X.radius*2,y:X.radius*1.5,z:X.radius*2}};V.push({spec:X,region:L,anchor:x,box:i,size:i.getSize(new b1.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:V.length,baked:null})}let Y=Math.max(1,V.length),H=new Uint8Array(Y).fill(255),N=new b1.DataTexture(H,Y,1,b1.RedFormat,b1.UnsignedByteType);N.needsUpdate=!0;let G=k5({batch:!0,flat:!0,side:b1.DoubleSide,snow:0.8,wet:0.4,hidden:N,hiddenCount:Y}),F=new Map,_=!1;function k(X,L){A(X,L?1:0)}function A(X,L){let g=Math.round(L*255);if(H[X.slot]===g)return;H[X.slot]=g,N.needsUpdate=!0}function E(){for(let X of V)if(X.target==="far"&&X.shown!=="far"&&X.shown!==null&&z(X))e(X,"far")}let j=260,O=new Set,q=0,z=(X)=>{let L=F.get(X.spec.campus);return Boolean(X.baked&&L?.mesh&&!L.dirty&&L.mesh.parent)};function Z1(X){X.fade=null,O.delete(X);for(let[L,g]of X.built)g.visible=L===X.shown,g.userData.fade?.value.set(0,1);k(X,X.shown!=="far")}function a(X){q=0;for(let L of O){let g=L.fade,t=Math.min(1,(X-g.start)/j);if(t>=1){Z1(L);continue}let i=g.to==="far"?1-t:t;for(let[K1,x]of L.built){let c=K1===g.to?!0:K1===g.from?!1:null;if(x.visible=c!==null,c!==null)x.userData.fade?.value.set(...c===(g.to!=="far")?[0,i]:[i,1])}if(g.to==="far"||g.from==="far")A(L,i);else k(L,!0)}if(B(),O.size)q=requestAnimationFrame(a)}function e(X,L){let g=X.fade?X.fade.to:X.shown;if(X.fade)Z1(X);let t=L==="far"?z(X):X.built.has(L),i=g!==null&&(g==="far"?z(X):X.built.has(g));if(L==="far"&&!t&&i)return;if(X.shown=L,g===L||!t||!i){Z1(X),B();return}if(X.fade={from:g,to:L,start:performance.now()},O.add(X),!q)q=requestAnimationFrame(a)}function s(){_=!1;for(let[X,L]of F){if(!L.dirty)continue;L.dirty=!1;let g=V.filter((_1)=>_1.spec.campus===X&&_1.baked),t=g.reduce((_1,g1)=>_1+g1.baked.slots.length,0),i=new Float32Array(t*3),K1=new Float32Array(t*3),x=new Float32Array(t),c=new Float32Array(t),X1=0;for(let _1 of g)i.set(_1.baked.pos,X1*3),K1.set(_1.baked.col,X1*3),x.set(_1.baked.glow,X1),c.set(_1.baked.slots,X1),X1+=_1.baked.slots.length;let $1=new b1.BufferGeometry;$1.setAttribute("position",new b1.BufferAttribute(i,3)),$1.setAttribute("color",new b1.BufferAttribute(K1,3)),$1.setAttribute("glowAmount",new b1.BufferAttribute(x,1)),$1.setAttribute("slot",new b1.BufferAttribute(c,1)),$1.setAttribute("normal",new b1.BufferAttribute(new Float32Array(t*3),3)),$1.setAttribute("uv",new b1.BufferAttribute(new Float32Array(t*2),2));let A1=new b1.Box3;for(let _1 of g)A1.union(_1.baked.box);if($1.boundingBox=A1,$1.boundingSphere=A1.isEmpty()?new b1.Sphere:A1.getBoundingSphere(new b1.Sphere),L.mesh)L.mesh.geometry.dispose(),L.mesh.geometry=$1;else{L.mesh=new b1.Mesh($1,G),L.mesh.renderOrder=K8,L.mesh.layers.enable(2),L.mesh.userData.batch=X,L.mesh.frustumCulled=!0;let _1=L.mesh;E8(_1,()=>{M.add(_1),E(),I(),B()})}}E(),I(),B()}function u(X,L){X.baked=e7(L,X.slot),X.baked.box=T5(X.baked.pos),X.baked.textureSize=G2().textureSize,v8(L);let g=F.get(X.spec.campus)||{mesh:null,dirty:!1};if(F.set(X.spec.campus,g),g.dirty=!0,!_)_=!0,setTimeout(s,120)}function o(X,L,g=!1){let i=G2().textureSize,K1=[];return K1.fade={value:new b1.Vector2(0,1)},{THREE:b1,detail:L,budget:J0[L],anchor:X.anchor,ground:Q,textureSize:i,paints:K1,material:(x)=>k5({fade:K1.fade,ground:X.anchor.ground,planSide:Math.min(X.anchor.size.x,X.anchor.size.z),...X.spec.floodlit?{flood:{strength:X.spec.floodlit,base:X.anchor.ground,reach:X.spec.floodReach}}:{},...x}),merge:$6,dispose:v8,canvas(x,c,X1){let $1=Math.min(1,i/Math.max(x,c)),A1=document.createElement("canvas");A1.width=Math.max(1,Math.round(x*$1)),A1.height=Math.max(1,Math.round(c*$1));let _1=A1.getContext("2d",g?{willReadFrequently:!0}:void 0);_1.scale($1,$1);for(let T of[X1].flat())K1.push({c:_1,draw:T,args:[x,c]});let g1=new b1.CanvasTexture(A1);return K1.textures=[...K1.textures||[],g1],g1.flipY=!1,g1.anisotropy=4,g1.wrapS=g1.wrapT=b1.RepeatWrapping,g1}}}let b=null;function S(X,L,g=!1){let t=g?"far":L,i=G2().textureSize,K1=X.prebuilt.get(t);if(K1){if(X.prebuilt.delete(t),K1.textureSize===i)return K1.object;v8(K1.object)}if(b)return null;try{let x=o(X,L,g),c=X.module.build(x);c.userData.fade=x.paints.fade;let X1=J6(c);if(X1>J0[L])console.warn("Landmark",X.spec.id,"detail",L,"uses",X1,"triangles (budget",J0[L]+")");let $1=[...x.paints];if(g)for(let A1 of x.paints.textures||[])$1.push(()=>g5(A1));if(!$1.length)return c;return b={entry:X,key:t,object:c,steps:$1,textures:x.paints.textures||[],textureSize:i,bake:g},null}catch(x){return console.error("Landmark",X.spec.id,x),X.failed=Date.now()+60000,null}}function J1(){let X=b,L=performance.now(),g=L+8;try{do{if(X.ops){if(X.at=z5(X.ops.c,X.ops.list,X.at,g),X.at<X.ops.list.length)break;X.ops=null;continue}if(performance.now()>L+3)break;let t=X.steps.shift();if(typeof t==="function"){t();continue}let i=j5(t.c,t.draw,t.args);if(i)X.ops={c:t.c,list:i},X.at=0;else t.draw(t.c,...t.args)}while((X.steps.length||X.ops)&&performance.now()<g)}catch(t){return console.error("Landmark",X.entry.spec.id,t),X.entry.failed=Date.now()+60000,b=null,v8(X.object),!0}if(X.steps.length||X.ops)return!1;for(let t of X.textures)t.needsUpdate=!0;return b=null,X.entry.prebuilt.set(X.key,{object:X.object,textureSize:X.textureSize}),!0}let r=(X,L,g)=>{let t=G2().textureSize;if(g)return X.baked?.textureSize===t;return(X.pending.get(L)||X.built.get(L))?.userData.textureSize===t};function Q1(X,L,g){let t=g?"far":L;if(X.target=t,X.shown===t&&r(X,L,g))return;if(g){if(!r(X,0,!0)){let i=S(X,0,!0);if(!i)return;u(X,i)}e(X,"far")}else if(!r(X,L,!1)){let i=G2().textureSize,K1=S(X,L);if(!K1)return;if(K1.userData.textureSize=i,K1.name=X.spec.id,K1.traverse((x)=>{if(x.isMesh){if(!x.userData.noShadow)x.layers.enable(2);if(x.userData.landmark=X,!x.material.transparent)x.renderOrder=K8}}),X.pending.set(L,K1),E8(K1,()=>{if(X.pending.get(L)!==K1){v8(K1);return}X.pending.delete(L);let x=X.built.get(L);if(x){if(X.fade)Z1(X);M.remove(x),v8(x)}if(X.built.set(L,K1),K1.visible=!1,M.add(K1),X.target===L){if(x&&X.shown===L)X.shown=null;e(X,L),I1(X)}I(),B()}),X.shown===null&&!X.baked)return;if(X.shown===null)e(X,"far")}else e(X,L);I1(X),B()}function I1(X){if(X.hidden||X.shown===null)return;X.hidden=!0;for(let L of X.spec.replaces)X.region.architecture.replace(L,!0);if(X.spec.clip){let L=X.anchor.ground;X.clipBoxes??=X.spec.clip.boxes.map(([g,t,i,K1,x,c])=>[g,t+L,i,K1,x+L,c]),X.region.architecture.clip(X.spec.clip.model,X.clipBoxes,!0)}I()}let F1=new Map,B1=0,O1=!1,z1=globalThis.requestIdleCallback?(X)=>requestIdleCallback(X,{timeout:250}):(X)=>setTimeout(X,30);function P1(){if(B1=0,b){if(J1()){if(W1)C(...W1)}if(b||F1.size)B1=z1(P1);return}let X=null;for(let[L,g]of F1)if(!X||g.priority>X[1].priority)X=[L,g];if(!X)return;if(O1&&!X[0].prebuilt.has(X[1].far?"far":X[1].detail)&&!r(X[0],X[1].detail,X[1].far)){B1=setTimeout(P1,200);return}if(F1.delete(X[0]),Q1(X[0],X[1].detail,X[1].far),F1.size||b)B1=z1(P1)}function p1(X,L,g,t){if(r(X,L,g)){F1.delete(X),Q1(X,L,g);return}if(F1.set(X,{detail:L,far:g,priority:t}),!B1)B1=z1(P1)}function d1(X){if(X.shown===null)return;if(X.target=null,X.fade)X.fade=null,O.delete(X);for(let L of X.built.values())L.visible=!1,L.userData.fade?.value.set(0,1);if(X.baked)k(X,!1);X.shown=null,B()}let W1=null;function C(X,L,g){W1=[X,L,g],W.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),D.setFromProjectionMatrix(W);let t=G2();for(let i of V){if(!D.intersectsBox(i.box)){F1.delete(i),d1(i);continue}let K1=i.size*L.clientHeight/g,x=i.target??i.shown,c=x!==null&&x!=="far",X1=K1<=(c?110:140),$1=Math.min(t.landmarkDetail,K1>(x===2?440:520)?2:K1>(c?110:140)?1:0);if(i.module){p1(i,$1,X1,K1);continue}if(i.loading||Date.now()<i.failed)continue;i.loading=!0,i.spec.load().then((A1)=>{if(i.module=A1.default,i.loading=!1,W1)C(...W1)}).catch((A1)=>{i.loading=!1,i.failed=Date.now()+30000,console.warn("Landmark module",i.spec.id,A1)})}}x2(()=>{let X=G2();for(let L of V){for(let[g,t]of L.built)if(g>X.landmarkDetail){if(M.remove(t),v8(t),L.built.delete(g),L.shown===g)L.shown=null}for(let g of L.pending.keys())if(g>X.landmarkDetail)L.pending.delete(g)}if(W1)C(...W1)});let w=new WeakMap;return{update:C,motion(X){O1=X},state(){let X=W1;if(!X)return[];return V.filter((L)=>D.intersectsBox(L.box)).map((L)=>({id:L.spec.id,shown:L.shown,pixels:Math.round(L.size*X[1].clientHeight/X[2]),queued:F1.has(L),built:[...L.built.keys()],painting:b?.entry===L}))},top(X){let L=V.find((t)=>t.spec.place===X||t.spec.replaces.includes(X)||t.spec.clip?.model===X),g=L&&[...L.built.values()].find((t)=>t.visible);if(!g)return null;if(!w.has(g))w.set(g,new b1.Box3().setFromObject(g).max.y);return w.get(g)},pick(X){let L=X.intersectObjects(M.children.filter((g)=>g.visible),!0);for(let g of L){let t=g.object.userData.landmark;if(g.object.userData.batch){if(t=V[g.object.geometry.attributes.slot.getX(g.face.a)],!t||H[t.slot])continue}if(!t)continue;let i=t.spec.place||t.spec.replaces[0]||t.spec.clip?.model;if(i)return{id:i,distance:g.distance}}},group:M}}var X0=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],t8=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],v5=800,f5=globalThis.requestIdleCallback?($)=>requestIdleCallback($,{timeout:200}):($)=>setTimeout($,16),O8={...S1,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1}},y5=`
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
}`,u5=`
${g2}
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
}`;async function Z6($){let K=await A2("art/3d/"+$,{read:"blob"});return new Response(K.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function K6($,K,Q){let B=K.templates[Q],J=B.vertexCount,I=B.vertexOffset*16,M=new DataView($),D=new Float32Array(J*3),W=new Int8Array(J*3),V=new Uint16Array(J*2),Y=new Uint8Array(J),H=new Uint8Array(J),N=new Uint8Array(J);for(let F=0;F<J;F++){let _=I+F*16;for(let k=0;k<3;k++)D[3*F+k]=M.getInt16(_+2*k,!0)/64,W[3*F+k]=M.getInt8(_+6+k);Y[F]=M.getUint8(_+9),V[2*F]=M.getUint16(_+10,!0),V[2*F+1]=M.getUint16(_+12,!0),H[F]=M.getUint8(_+14),N[F]=M.getUint8(_+15)}let G=new u1.BufferGeometry;return G.setAttribute("position",new u1.BufferAttribute(D,3)),G.setAttribute("normal",new u1.BufferAttribute(W,3,!0)),G.setAttribute("uv",new u1.BufferAttribute(V,2,!0)),G.setAttribute("kind",new u1.BufferAttribute(Y,1)),G.setAttribute("drop",new u1.BufferAttribute(H,1)),G.setAttribute("ao",new u1.BufferAttribute(N,1)),G.setIndex(new u1.BufferAttribute(new Uint16Array($,K.vertexBytes+B.indexOffset*2,B.indexCount),1)),G}function X6($){let K=$.attributes.kind.array,Q=$.attributes.position.array,B=$.index.array,U=[],J=[];for(let N=0;N<K.length;N++)if(K[N]===2)J.push(N);for(let N=0;N<B.length;N+=3)if(K[B[N]]===4)U.push(B[N],B[N+1],B[N+2]);if(J.length<8)return null;let I=0,M=0,D=J[0],W=J[0];for(let N of J){if(I+=Q[N*3],M+=Q[N*3+2],Q[N*3+1]>Q[D*3+1])D=N;if(Q[N*3+1]<Q[W*3+1])W=N}I/=J.length,M/=J.length;let V=[,,,,,,].fill(-1),Y=[,,,,,,].fill(-1);for(let N of J){if(N===D||N===W)continue;let G=Q[N*3]-I,F=Q[N*3+2]-M,_=G*G+F*F,k=Math.floor((Math.atan2(F,G)/Math.PI+1)*3)%6;if(_>Y[k])Y[k]=_,V[k]=N}let H=V.filter((N)=>N>=0);if(H.length<3)return null;for(let N=0;N<H.length;N++){let G=H[N],F=H[(N+1)%H.length];U.push(D,G,F,W,F,G)}return U}function Q6($,K,Q){let J=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],I=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],M=[150,170,230,230,170,150],D=[0.5,0.75,0.5,0.6666666666666666],W=[],V=[],Y=[],H=[],N=[],G=[],F=[],_=[];for(let E of $){let j=0,O=Math.abs(Math.sin(E[0][0]*12.9898+E[0][1]*78.233)*43758.5453)%1;for(let q=0;q<E.length;q++){let[z,Z1]=E[q],[a,e]=E[Math.max(0,q-1)],[s,u]=E[Math.min(E.length-1,q+1)],o=s-a,b=u-e,S=Math.hypot(o,b)||1;if(o/=S,b/=S,q)j+=Math.hypot(z-a,Z1-e);let J1=b,r=-o,Q1=K(z,Z1),I1=D[0]+(D[1]-D[0])*Math.abs(j/4%2-1),F1=W.length/3;if(J.forEach(([B1,O1],z1)=>{W.push(z+J1*B1,Q1+O1,Z1+r*B1),V.push(Math.round(J1*I[z1][0]*127),Math.round(I[z1][1]*127),Math.round(r*I[z1][0]*127)),Y.push(Math.round(I1*65535),Math.round((D[2]+(D[3]-D[2])*z1/5)*65535)),H.push(2),N.push(0),G.push(M[z1]),F.push(6,O,1)}),q)for(let B1=0;B1<5;B1++){let O1=F1-6+B1,z1=F1+B1;_.push(O1,z1,O1+1,O1+1,z1,z1+1)}}}let k=new u1.BufferGeometry;k.setAttribute("position",new u1.BufferAttribute(new Float32Array(W),3)),k.setAttribute("normal",new u1.BufferAttribute(new Int8Array(V),3,!0)),k.setAttribute("uv",new u1.BufferAttribute(new Uint16Array(Y),2,!0)),k.setAttribute("kind",new u1.BufferAttribute(new Uint8Array(H),1)),k.setAttribute("drop",new u1.BufferAttribute(new Uint8Array(N),1)),k.setAttribute("ao",new u1.BufferAttribute(new Uint8Array(G),1)),k.setAttribute("treeInfo",new u1.BufferAttribute(new Float32Array(F),3)),k.setIndex(new u1.BufferAttribute(new Uint32Array(_),1)),k.computeBoundingSphere();let A=new u1.Mesh(k,Q);return A.renderOrder=K8,A.layers.enable(3),A}function Q0($,K,Q,B,U,J,I=new Set,M=[]){let D=new u1.Group;$.add(D);let W=new Set(S5.map(([W1,C])=>W1+","+C)),V=(W1)=>w5.some(([C,w,X])=>(W1[1]-C)**2+(W1[2]-w)**2<X*X),Y=[],H=[];K.forEach((W1,C)=>{if(!W.has(W1[1]+","+W1[2])&&!V(W1)&&!I.has(W1))Y.push(W1),H.push(Number(U[C])||0)});let N=new Uint8Array(Y.length),G=new Uint8Array(Y.length),F=new u1.ShaderMaterial({uniforms:O8,vertexShader:y5,fragmentShader:u5,side:u1.DoubleSide,defines:{INSTANCED:1}}),_=new u1.ShaderMaterial({uniforms:O8,vertexShader:y5,fragmentShader:u5,side:u1.DoubleSide}),k=new u1.Object3D,A=new Map,E=new Map,j=!1,O,q=t8[G2().treeDetail]||t8[2],z=[],Z1=!1,a=null,e=0,s=null,u=!1,o=()=>!G2().treeDetail;O8.treeClumps.value=o()?0:1;let b=new Set,S=0,J1=(W1)=>Math.abs(Math.round(W1[1]*7+W1[2]*13))%2,r=(W1)=>Math.abs(Math.sin(W1[1]*12.9898+W1[2]*78.233)*43758.5453)%1,Q1=(W1)=>{let[,C,w,X]=W1;return k.position.set(C,B(C,w),w),k.rotation.set(0,Math.abs(C*19+w*37)%6.28,0),k.scale.setScalar(X),k.updateMatrix(),k.matrix};function I1(W1){let C=H[W1];return C===1?5:C===2?7:C===3?4:C===4?2:C===5?9:0}let F1=H8.then(()=>Promise.all([Z6("trees-species.bin.gz"),A2("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((W1)=>W1.ok?W1.json():null).catch(()=>null),$8(()=>b2("art/3d/tree-atlas.webp")),T8()])).then(([W1,C,w,X])=>{X.flipY=!1,X.anisotropy=4,X.generateMipmaps=!0,X.minFilter=u1.LinearMipmapLinearFilter,O8.treeAtlas.value=X,O8.treeBark.value=C.barkCells.map((c)=>new u1.Vector4(...c));let L=new Map;K.forEach((c,X1)=>L.set(c,X1)),Y.forEach((c,X1)=>{let $1=w?.species?.[L.get(c)];N[X1]=$1===void 0?I1(X1):parseInt($1,36),G[X1]=w?.paint?.[L.get(c)]==="1"?16:0;let A1=w?.scale?.[L.get(c)];if(A1)Y[X1]=[c[0],c[1],c[2],A1]});let g=new Map,t=(c)=>{if(!g.has(c))g.set(c,K6(W1,C,c));return g.get(c)},i=(c,X1)=>{let $1=0,A1=0,_1=0,g1=c.map((t1)=>{let c1=t(X0[N[t1]]+(X1?"-farlow-":"-far-")+J1(Y[t1]));return $1+=c1.attributes.position.count,A1+=c1.index.count,c1.userData.coarse??=X6(c1)||Array.from(c1.index.array),_1+=c1.userData.coarse.length,c1}),T=new Float32Array($1*3),f=new Int8Array($1*3),d=new Uint16Array($1*2),m=new Uint8Array($1),n=new Uint8Array($1),N1=new Uint8Array($1),E1=new Float32Array($1*3),M1=new Uint32Array(A1),x1=new Uint32Array(_1),j1=new Map,D1=0,T1=0,y1=0;c.forEach((t1,c1)=>{let p=g1[c1],C1=p.attributes.position.count,L1=Q1(Y[t1]).elements,o1=p.attributes.position.array,J2=p.attributes.normal.array,Z2=N[t1],n1=r(Y[t1]);for(let a1=0,K2=3*D1;a1<C1;a1++,K2+=3){let _2=o1[3*a1],c2=o1[3*a1+1],i1=o1[3*a1+2];T[K2]=L1[0]*_2+L1[4]*c2+L1[8]*i1+L1[12],T[K2+1]=L1[1]*_2+L1[5]*c2+L1[9]*i1+L1[13],T[K2+2]=L1[2]*_2+L1[6]*c2+L1[10]*i1+L1[14];let j2=J2[3*a1],X2=J2[3*a1+1],R2=J2[3*a1+2],L2=L1[0]*j2+L1[4]*X2+L1[8]*R2,d2=L1[1]*j2+L1[5]*X2+L1[9]*R2,Y8=L1[2]*j2+L1[6]*X2+L1[10]*R2,a2=127/(Math.hypot(L2,d2,Y8)||1);f[K2]=Math.round(L2*a2),f[K2+1]=Math.round(d2*a2),f[K2+2]=Math.round(Y8*a2),E1[K2]=Z2,E1[K2+1]=n1,E1[K2+2]=1}d.set(p.attributes.uv.array,D1*2),m.set(p.attributes.kind.array,D1),n.set(p.attributes.drop.array,D1),N1.set(p.attributes.ao.array,D1);for(let a1=0;a1<p.index.count;a1++)M1[T1+a1]=p.index.array[a1]+D1;for(let a1 of p.userData.coarse)x1[y1++]=a1+D1;j1.set(t1,{start:D1,count:C1,template:p}),D1+=C1,T1+=p.index.count});let G1=new u1.BufferGeometry;G1.setAttribute("position",new u1.BufferAttribute(T,3)),G1.setAttribute("normal",new u1.BufferAttribute(f,3,!0)),G1.setAttribute("uv",new u1.BufferAttribute(d,2,!0)),G1.setAttribute("kind",new u1.BufferAttribute(m,1)),G1.setAttribute("drop",new u1.BufferAttribute(n,1)),G1.setAttribute("ao",new u1.BufferAttribute(N1,1)),G1.setAttribute("treeInfo",new u1.BufferAttribute(E1,3)),G1.setIndex(new u1.BufferAttribute(M1,1));let v1=new u1.Mesh(G1,_);v1.renderOrder=K8,v1.layers.enable(3),v1.userData.full=G1.index,v1.userData.coarse=new u1.BufferAttribute(x1,1),G1.computeBoundingSphere();for(let t1 of j1.values())t1.mesh=v1;return{mesh:v1,refs:j1}},K1=()=>{let c=new Map;return Y.forEach((X1,$1)=>{let A1=[Math.floor(X1[1]/v5),Math.floor(X1[2]/v5)].join("/");if(!c.has(A1))c.set(A1,[]);c.get(A1).push($1)}),[...c.values()]},x=(c,X1)=>{for(let $1 of z)D.remove($1),$1.geometry.dispose();z=[],A.clear(),Z1=X1,a=null;for(let{mesh:$1,refs:A1}of c){if(u)$1.geometry.setIndex($1.userData.coarse);D.add($1),z.push($1);for(let[_1,g1]of A1)A.set(_1,g1)}for(let $1 of new Set([...b,...z1]))B1($1,!1)};if(s=(c,X1=!1)=>{let $1=++e,A1=K1();if(!X1){x(A1.map((T)=>i(T,c)),c);return}let _1=[];a=c;let g1=()=>{if($1!==e){for(let T of _1)T.mesh.geometry.dispose();return}if(_1.push(i(A1[_1.length],c)),_1.length<A1.length){f5(g1);return}x(_1,c),Q()};f5(g1)},s(o()),M.length)D.add(Q6(M,B,_));for(let c of X0)for(let X1 of[0,1]){let $1=c+"-near-"+X1,A1=t($1).clone();A1.setAttribute("treeInfo",new u1.InstancedBufferAttribute(new Float32Array(Math.max(t8[2].count,q.count)*3),3));let _1=new u1.InstancedMesh(A1,F,Math.max(t8[2].count,q.count));_1.renderOrder=K8,_1.layers.enable(3),_1.count=0,_1.frustumCulled=!1,D.add(_1),E.set($1,_1)}if(j=!0,Q(),J?.(),O1)p1(O1);if(O)d1(...O)}).catch((W1)=>console.warn("Trees",W1));function B1(W1,C){let{mesh:w,start:X,count:L}=A.get(W1),g=w.geometry.attributes.kind,t=A.get(W1).kinds??=g.array.slice(X,X+L);if(C)g.array.set(t,X);else g.array.fill(9,X,X+L);g.addUpdateRange(X,L),g.needsUpdate=!0}let O1=null,z1=new Set,P1=(W1)=>{let C=W1[1]-O1.x,w=W1[2]-O1.z,X=C*O1.dx+w*O1.dz;return X>-(O1.back??O1.r)&&X<O1.length&&Math.abs(C*O1.dz-w*O1.dx)<O1.r+3.4*W1[3]};function p1(W1){if(O1=W1,!j)return;for(let C of z1)if(!b.has(C))B1(C,!0);if(z1=new Set,O1)Y.forEach((C,w)=>{if(P1(C)){if(z1.add(w),!b.has(w))B1(w,!1)}});if(S=0,O)d1(...O);Q()}function d1(W1,C,w=O?.[2]){if(O=[W1.clone(),C,w],!j)return;let X=q.flat?q.radius:Math.min(q.radius,C*1.1+26),L=w?Math.sin(w.azimuth):0,g=w?Math.cos(w.azimuth):0,t=w?Math.sin(w.pitch):1,i=w?Math.cos(w.pitch):0,K1=w&&!q.flat?(X1)=>{let $1=X1[1]-W1.x,A1=X1[2]-W1.z;return Math.hypot($1*g-A1*L,($1*L+A1*g)*t-5.5*X1[3]*i)}:(X1)=>Math.hypot(X1[1]-W1.x,X1[2]-W1.z),x=C<=q.span*(b.size?1.15:1)?Y.map((X1,$1)=>[K1(X1),$1]).filter(([X1,$1])=>X1<X&&!z1.has($1)).sort((X1,$1)=>X1[0]-$1[0]).slice(0,q.count):[],c=new Set(x.map(([,X1])=>X1));if(Math.abs(C-S)<S*0.12&&c.size===b.size&&[...c].every((X1)=>b.has(X1)))return;for(let X1 of b)if(!c.has(X1))B1(X1,!z1.has(X1));for(let X1 of E.values())X1.count=0,X1.visible=!1;for(let[X1,$1]of x){let A1=Y[$1],_1=E.get(X0[N[$1]]+"-near-"+J1(A1)),g1=_1.geometry.attributes.treeInfo;if(_1.count>=_1.instanceMatrix.count)continue;if(!b.has($1))B1($1,!1);_1.visible=!0;let T=q.flat?0:u1.MathUtils.smoothstep(X1,X*0.35,X);g1.setXYZ(_1.count,N[$1]+G[$1],r(A1),q.detail*(1-0.7*T)),g1.needsUpdate=!0,_1.setMatrixAt(_1.count++,Q1(A1)),_1.instanceMatrix.needsUpdate=!0}b=c,S=C,Q()}return x2((W1,C)=>{q=t8[C.treeDetail]||t8[2],S=0,O8.treeClumps.value=C.treeDetail>0?1:0;let w=!C.treeDetail;if(s){if(w===Z1)e++,a=null;else if(w!==a)s(w,!0)}if(O)d1(...O)}),{group:D,update:d1,loaded:F1.then(()=>{},()=>{}),coarse(W1){if(W1===u)return;u=W1;for(let C of z)C.geometry.setIndex(W1?C.userData.coarse:C.userData.full)},cut(W1){if(W1!==O1&&(W1||O1))p1(W1)},season(W1,C){if(C!==void 0)O8.treeDay.value=C},renderShadow(W1,C,w){if(!j)return;let X=w.layers.mask,L=C.background,g=W1.autoClear;O8.treeDepth.value=1,w.layers.set(3),C.background=null,W1.autoClear=!1,W1.render(C,w),O8.treeDepth.value=0,w.layers.mask=X,C.background=L,W1.autoClear=g}}}var h5=()=>S2.tier!=="low",Y6="2",j3=new Map;function M6($,K){if(!j3.has($))j3.set($,A2($+"facade-layout.json"+p5(K),{tries:3}).catch((Q)=>{throw j3.delete($),Q}));return j3.get($)}var p5=($)=>($?$+"&":"?")+"atlas="+Y6;async function Y0($,K,Q,B){let[U,...J]=await Promise.all([M6($,K),...["colour","mask"].map((I)=>$8(()=>b2($+"facade-"+I+Q+".webp"+p5(K),{priority:B}),{tries:3}))]);for(let I of J)I.anisotropy=4;return{textures:J,layout:U}}var m5="orbit-worker.js?v=overview10";async function M0($,K){let Q=globalThis.campusWorkers?.pop()||null;if(!Q&&typeof Worker==="function")Q=new Worker(m5),Q.onerror=(Y)=>{Y.preventDefault?.(),Q.failed=!0};let B=await K,U=B.geometryRevision?"?v="+encodeURIComponent(B.geometryRevision):"",J=$+"campus.bin.gz"+U,I=()=>A2(J,{read:"blob",options:{cache:"reload"},tries:3}),M=l8($+"campus-first.bin.gz"),D=A2(M||J,{read:"blob",fetcher:y2}).then((Y)=>({blob:Y}),(Y)=>({error:Y}));return{catalog:B,geometry:D,appearance:()=>Y0($,U,"-preview").then((Y)=>({atlas:Y,full:!1}),()=>Y0($,U,"").then((Y)=>({atlas:Y,full:!0}))).catch((Y)=>{return console.warn("Building appearance",$,Y),null}),revision:U,reload:I,full:M?()=>A2(J,{read:"blob",tries:3}):null,worker:Q}}function B6($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function B0($,K,Q,B,U,J,I,M,D=()=>""){let{catalog:W,revision:V}=K,Y=W.models,H=A5($,W,I,J,Q),N=new Uint8Array(Y.length),G=new V1.DataTexture(N,Y.length,1,V1.RedFormat,V1.UnsignedByteType);G.needsUpdate=!0;let F=new V1.TextureLoader,_=()=>S2.tier==="low"?1:4,k=F.load("art/3d/materials-preview.webp",Q);k.anisotropy=_();let A=new V1.DataTexture(Uint8Array.from(Y.flatMap((R)=>[l3[R.id]||0,Math.round(255*B6(D(R.id)))])),Y.length,1,V1.RGFormat);A.needsUpdate=!0;let E=!1,j=!1,O=Y.some((R)=>l3[R.id]),q={...J,...X5,...P5(Y,I),finishes:{value:A},masonry:{value:k},masonryReady:{value:0},palette:{value:k},paletteNormal:{value:k},paletteDetail:{value:0},visibility:{value:G},count:{value:Y.length},clipLo:{value:Array.from({length:8},()=>new V1.Vector3)},clipHi:{value:Array.from({length:8},()=>new V1.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},z=new Float32Array(Y.length*8);for(let[R,h]of Y.entries())z.set(h.bounds.slice(0,3),R*8),z.set(h.bounds.slice(3).map((y,U1)=>Math.max(0.01,y-h.bounds[U1])),R*8+4);let Z1=new V1.DataTexture(z,2,Y.length,V1.RGBAFormat,V1.FloatType);Z1.needsUpdate=!0,Object.assign(q,{boxTexture:{value:Z1},facadeCrisp:{value:h5()},faceColour:{value:k},faceMask:{value:k},faceReady:{value:0},faceRects:{value:k},faceGutter:{value:2},faceAtlas:{value:new V1.Vector2(1,1)}});let a=new Map;x2(()=>{q.facadeCrisp.value=h5(),a.clear(),k.anisotropy=_(),k.needsUpdate=!0,Q()});function e(R,h,y){if(Date.now()<(a.get(R)||0))return;a.set(R,1/0),b2(h,{priority:"low",flipY:!0}).then((U1)=>{if(M1){U1.dispose();return}U1.anisotropy=_(),y(U1),Q()},()=>a.set(R,Date.now()+30000))}let s=!1,u=0;function o(R){if(R.value>0)return;let h=performance.now();R.value=0.001;let y=(U1)=>{if(M1)return;let k1=Math.min(1,(U1-h)/450);if(R.value=Math.max(0.001,1-(1-k1)*(1-k1)*(1-k1)),Q(),k1<1)requestAnimationFrame(y)};requestAnimationFrame(y)}function b({textures:[R,h],layout:y}){if(q.faceReady.value)q.faceColour.value.dispose(),q.faceMask.value.dispose();if(q.faceRects.value===k){let U1=new Map(y.ids.map((Q2,F2)=>[Q2,F2])),k1=new Float32Array(Y.length*20);for(let[Q2,F2]of Y.entries()){let s1=U1.get(F2.id);if(s1!==void 0)k1.set(y.rects.slice(s1*20,s1*20+20),Q2*20)}let l1=new V1.DataTexture(k1,5,Y.length,V1.RGBAFormat,V1.FloatType);l1.needsUpdate=!0,q.faceRects.value=l1,q.faceAtlas.value.set(...y.size),q.faceGutter.value=y.gutter}q.faceColour.value=R,q.faceMask.value=h,o(q.faceReady)}function S(R,h=!1){let y=R?I.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(h)y.SOLID=1;return new V1.ShaderMaterial({side:V1.DoubleSide,uniforms:q,defines:y,vertexShader:`
        attribute vec4 tint; attribute float owner;
        uniform sampler2D visibility,finishes,boxTexture; varying float nearWeight; uniform float count; varying float finish,aboveBase,occupancy;
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;
        #else
        attribute vec4 roofNormal;varying vec4 vRoof;
        #endif
        varying vec3 world; varying vec4 paint; varying float vOwner;
        #ifdef FACADES
        ${O5}
        #endif
        void main(){
          world=position; paint=tint; vOwner=owner;
          #ifdef FACADES
          facadeFetch(owner,count);
          #endif
          nearWeight=texture2D(visibility,vec2((owner+.5)/count,.5)).r;
          vec2 finishRow=texture2D(finishes,vec2((owner+.5)/count,.5)).rg;
          finish=finishRow.r*255.;occupancy=finishRow.g;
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
        ${g2}
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;
        uniform float facadeCrisp;
        #else
        varying vec4 vRoof;
        #endif
        ${Q5}
        #ifdef FACADES
        ${R5}
        #endif
        varying vec3 world; varying vec4 paint;varying float finish,aboveBase,occupancy; uniform sampler2D districtTex,masonry;uniform float masonryReady;
        varying float nearWeight,vOwner;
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
          float roofChroma=max(max(rgb.r,rgb.g),rgb.b)-min(min(rgb.r,rgb.g),rgb.b);
          if(n.y>.9 && aboveBase>3.5 && (sw==11.||sw==7.||sw==2.||sw==13.||sw==6. && roofChroma<.13)){
            float l=dot(rgb,vec3(.3,.59,.11));
            float fp=max(length(dFdx(world.xz)),length(dFdy(world.xz)));
            vec3 membrane=vec3(.43,.43,.42)*(.80+.30*min(l,1.));
            // Stains, seams, gravel and painted roof plant (orbit-shadow.js roofDetail).
            membrane=roofDetail(membrane,world.xz,fp,mod(vOwner,97.),true);
            rgb=mix(rgb,membrane,smoothstep(.30,.45,l));
          }
          vec3 baseColour=rgb;
          vec2 uv=a.y>max(a.x,a.z)?world.xz:(a.x>a.z?vec2(world.z,-world.y):vec2(world.x,-world.y));
          float footprint=max(length(dFdx(uv)),length(dFdy(uv)));
          // Atlas albedo keeps the voxel colour as its base; the normal map adds brick, tile
          // and panel relief to the lighting at close range (see orbit-materials.js).
          MaterialSample m=sampleMaterial(sw,world,n,rgb);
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
        }`})}let J1=S(!0),r=S(!1),Q1=S(!0,!0),I1=S(!1,!0);e3(r),e3(I1);let F1=!1,B1=!1,O1=null;function z1(){if(B1||M1)return;B1=!0;let R=new V1.BufferGeometry;R.setAttribute("position",new V1.Float32BufferAttribute(new Float32Array(9),3)),R.setAttribute("tint",new V1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),R.setAttribute("owner",new V1.Float32BufferAttribute(new Float32Array(3),1)),R.setAttribute("roofNormal",new V1.Int8BufferAttribute(new Int8Array(12),4,!0));let h=new V1.Group;h.add(new V1.Mesh(R,I1),new V1.Mesh(R,Q1));for(let y of h.children)y.frustumCulled=!1;E8(h,()=>{if(R.dispose(),M1)return;F1=!0,p1(),Q()})}let P1=()=>new Set(T1.map((R)=>R.owner));function p1(){if(!F1)return;let R=P1(),h=new Set;for(let y of _2.keys())h.add(y);for(let[y,U1]of g){let k1=!h.has(y)&&N[y]===255&&!R.has(y)?I1:r;if(U1.material!==k1){U1.material=k1;for(let l1 of U1.children)if(l1.material===r||l1.material===I1)l1.material=k1}}if(O1)for(let[y,U1]of L.entries()){let k1=O1[y],l1=!0;if(k1){for(let Q2 of k1)if(h.has(Q2)||R.has(Q2)){l1=!1;break}}U1.material=k1&&l1?Q1:J1}if(G1)G1.material=!h.size&&!R.size?Q1:J1}let d1=new V1.BufferGeometry;d1.setAttribute("position",new V1.Float32BufferAttribute(new Float32Array(9),3)),d1.setAttribute("tint",new V1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),d1.setAttribute("owner",new V1.Float32BufferAttribute(new Float32Array(3),1));let W1=new V1.Mesh(d1,J1);W1.frustumCulled=!1,$.add(W1);let C,w=null,X=0,L=[],g=new Map,t=new Map,i=new V1.Vector3,K1=new V1.Matrix4,x=new V1.Frustum,c=new V1.Frustum,X1=new V1.Matrix4,$1=new V1.Vector3,A1=new V1.Vector2,_1=Y.map((R)=>new V1.Box3(new V1.Vector3(...R.bounds.slice(0,3)),new V1.Vector3(...R.bounds.slice(3)))),g1=_1.map((R)=>R.getSize(new V1.Vector3).length()),T=new Map,f=3,d=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),m=new Set,n=[],N1=[],E1=new Set,M1=!1,x1=!1,j1=new Float64Array(Y.length),D1=new Set,T1=[];for(let R=0;R<Y.length;R++){let h=Y[R],y=Math.floor(h.origin[0]/180)+","+Math.floor(h.origin[2]/180);if(!t.has(y))t.set(y,[]);t.get(y).push({index:R,origin:h.origin,count:h.count,offset:h.offset,retint:h.retint,bounds:h.bounds})}function y1(R,h){let y=new V1.BufferGeometry;if(y.setAttribute("position",new V1.BufferAttribute(R.position,3)),y.setAttribute("tint",new V1.BufferAttribute(R.tint,4,!0)),y.setAttribute("owner",new V1.BufferAttribute(R.owner,1)),R.roof)y.setAttribute("roofNormal",new V1.BufferAttribute(R.roof,4,!0));if(R.box&&R.box[0]<=R.box[3]){let k1=R.box;y.boundingBox=new V1.Box3(new V1.Vector3(k1[0],k1[1],k1[2]),new V1.Vector3(k1[3],k1[4],k1[5])),y.boundingSphere=y.boundingBox.getBoundingSphere(new V1.Sphere)}else q5(y,R.position);let U1=new V1.Mesh(y,h);if(U1.renderOrder=K8,h===J1)U1.layers.enable(2),$.add(U1);else E8(U1,()=>{if(!U1.userData.gone)$.add(U1),Q()});return U1}let G1=null,v1=!1;function t1(R,h,y){let U1=new V1.BufferGeometry;U1.setAttribute("position",new V1.BufferAttribute(R.position,3)),U1.setAttribute("tint",new V1.BufferAttribute(R.tint,4,!0)),U1.setAttribute("owner",new V1.BufferAttribute(R.owner,1));let k1=R.position;for(let[Q2,[F2,s1]]of h.entries()){let I2=new V1.BufferGeometry;for(let q2 of["position","tint","owner"])I2.setAttribute(q2,U1.getAttribute(q2));I2.setDrawRange(F2,s1);let v2=I2.boundingBox=new V1.Box3;if(y&&s1)v2.min.fromArray(y,Q2*6),v2.max.fromArray(y,Q2*6+3);else for(let q2=F2;q2<F2+s1;q2++)v2.expandByPoint(i.set(k1[q2*3],k1[q2*3+1],k1[q2*3+2]));I2.boundingSphere=v2.getBoundingSphere(new V1.Sphere);let l2=new V1.Mesh(I2,J1);l2.renderOrder=K8,l2.layers.enable(2),$.add(l2),L.push(l2)}let l1=[...t.values()];if(l1.length===h.length)O1=l1.map((Q2)=>Q2.map((F2)=>F2.index));if(y){U1.boundingBox=new V1.Box3;for(let Q2 of L)U1.boundingBox.union(Q2.geometry.boundingBox);U1.boundingSphere=U1.boundingBox.getBoundingSphere(new V1.Sphere)}else U1.computeBoundingBox(),U1.computeBoundingSphere();G1=new V1.Mesh(U1,J1),G1.renderOrder=K8,G1.visible=!1,$.add(G1);for(let Q2 of D1)o1(Q2,!0);for(let Q2 of new Set(T1.map((F2)=>F2.owner)))Z2(Q2)}let c1=new Map,p=new Map;function C1(R=(h)=>Y[h].count){p.clear();let h=0;for(let y of t.values())for(let U1 of y){let k1=R(U1.index);p.set(U1.index,[h,k1*3]),h+=k1*3}}C1();function L1(R,h){let[y,U1]=p.get(h);R.addUpdateRange(y*3,U1*3),R.needsUpdate=!0}function o1(R,h){if(!G1)return;let y=G1.geometry.getAttribute("position"),U1=y.array,[k1,l1]=p.get(R);if(h&&!c1.has(R)){if(!l1)return;c1.set(R,U1.slice(k1*3,(k1+l1)*3));for(let Q2=k1+1;Q2<k1+l1;Q2++)U1.copyWithin(Q2*3,k1*3,k1*3+3);L1(y,R)}else if(!h&&c1.has(R))U1.set(c1.get(R),k1*3),c1.delete(R),L1(y,R)}let J2=new Map;function Z2(R){if(!G1)return;let h=G1.geometry.getAttribute("position"),y=h.array,U1=J2.get(R);if(U1)U1.idx.forEach((s1,I2)=>y.set(U1.keep.subarray(I2*3,I2*3+3),s1*3)),J2.delete(R);let k1=T1.filter((s1)=>s1.owner===R).map((s1)=>s1.box),l1=[],[Q2,F2]=p.get(R);if(k1.length)for(let s1=Q2;s1<Q2+F2;s1+=3){let I2=(y[s1*3]+y[s1*3+3]+y[s1*3+6])/3,v2=(y[s1*3+1]+y[s1*3+4]+y[s1*3+7])/3,l2=(y[s1*3+2]+y[s1*3+5]+y[s1*3+8])/3;if(k1.some((q2)=>I2>q2[0]&&I2<q2[3]&&v2>q2[1]&&v2<q2[4]&&l2>q2[2]&&l2<q2[5]))l1.push(s1,s1+1,s1+2)}if(l1.length){let s1=new Float32Array(l1.length*3);l1.forEach((I2,v2)=>s1.set(y.subarray(I2*3,I2*3+3),v2*3));for(let I2=0;I2<l1.length;I2+=3){let v2=l1[I2]*3;for(let l2 of[l1[I2+1],l1[I2+2]])y.set(y.subarray(v2,v2+3),l2*3)}J2.set(R,{idx:l1,keep:s1})}L1(h,R)}let n1=new Set,a1=0,K2=null,_2=new Map;function c2(R){a1=0;for(let[h,y]of _2){let U1=Math.min(1,(R-y.start)/200);if(N[h]=Math.round(y.from+(y.to-y.from)*U1),U1===1){if(_2.delete(h),!y.to&&g.has(h))g.get(h).visible=!1}}if(G.needsUpdate=!0,p1(),Q(),_2.size)a1=requestAnimationFrame(c2)}function i1(R,h){let y=h?255:0;if(_2.get(R)?.to===y||!_2.has(R)&&N[R]===y)return;if(_2.set(R,{from:N[R],to:y,start:performance.now()}),p1(),!a1)a1=requestAnimationFrame(c2)}function j2(){for(let R of n1){let h=g.get(R);if(h)h.visible=!X2.showing(R);let y=h||X2.showing(R)?255:0;i1(R,y!==0)}Q()}let X2=_5(Y,V,(R)=>y1(R,r),(R)=>{R.userData.gone=!0,$.remove(R),R.geometry.dispose()},j2);function R2(R){let h=g.get(R);if(!h)return;h.userData.gone=!0,$.remove(h),h.geometry.dispose();for(let y of h.children)y.geometry.dispose();g.delete(R),N[R]=0,G.needsUpdate=!0}function L2(){if(!M()||!x1||M1)return;while(m.size<f){let R=(U1)=>!g.has(U1)&&!E1.has(U1)&&!m.has(U1),h=n.find(R)??N1.find(R);if(h===void 0)return;m.add(h);let y=Y[h];C.postMessage({key:h,url:I+"models/"+y.file+".bin.gz"+V,roofs:!0,groups:[[{index:h,origin:y.origin,offset:0,count:y.detail,retint:y.retint}]]})}}function d2(R){if(M1||x1)return;if(++X>=3){console.error(I+"campus.bin.gz",R),U();return}K.full=null,console.warn("Retrying overview",I,R),setTimeout(()=>{if(M1)return;K.reload().then((h)=>{w={...w,compressed:h},C.postMessage(w)},(h)=>{console.error(I+"campus.bin.gz",h),U()})},z3(X))}function Y8(){if(K.worker?.failed)K.worker.terminate();C=K.worker&&!K.worker.failed?K.worker:new Worker(m5),K.worker=null,C.onmessage=u2,C.onerror=(R)=>{if(R.preventDefault?.(),C.terminate(),M1)return;if(++a2>=3){console.error("Geometry worker",I,R.message),U();return}setTimeout(()=>{if(M1)return;if(Y8(),m.clear(),!x1&&w)C.postMessage(w);else L2();if(_8&&!V8)w8.then(R8)},z3(a2))}}let a2=0;function u2({data:R}){if(M1)return;if(R.error){if(R.key==="base"){d2(R.error);return}if(R.key==="full"){C2(R.error);return}let h=R.key,y=(T.get(h)||0)+1;if(T.set(h,y),E1.add(h),m.delete(h),y<3)setTimeout(()=>{E1.delete(h),L2()},y*1200);L2();return}if(R.batch){if(R.key==="base")$.remove(W1),d1.dispose();if(R.key==="full"){J3(R);return}if(R.key==="base"&&R.counts)C1((h)=>R.counts[h]);if(R.key==="base"&&R.ranges)t1(R.batch,R.ranges,R.boxes);else if(R.key==="base"){let h=y1(R.batch,J1);L.push(h)}else if(n.includes(R.key)||N1.includes(R.key)){let h=n.includes(R.key),y=y1(R.batch,r);if(g.set(R.key,y),y.visible=h&&!X2.showing(R.key),h)i1(R.key,!0);let U1=C5(Y[R.key],R.key,I);if(U1){let k1=new V1.Mesh(U1,r);k1.renderOrder=K8,y.add(k1)}p1()}Q()}if(R.done){if(R.key==="full")return;if(R.key==="base"){if(!x1)x1=!0,B(),z1();if(K.full&&!_8)_8=!0,w8.then(R8)}else m.delete(R.key);L2()}}let _8=!1,V8=!1,U2=0;function R8(){if(M1)return;K.full().then((R)=>{if(!M1)C.postMessage({key:"full",compressed:R,groups:[...t.values()],merged:!0})},C2)}function C2(R){if(M1)return;if(++U2<3)setTimeout(R8,z3(U2));else console.warn("Full overview",I,R?.message||R)}function J3({batch:R,ranges:h,boxes:y}){if(M1||!R||V8)return;V8=!0;for(let U1 of L)$.remove(U1),U1.geometry.dispose();if(L.length=0,G1)$.remove(G1),G1.geometry.dispose(),G1=null;c1.clear(),J2.clear(),C1(),t1(R,h,y),G1.visible=v1;for(let U1 of L)U1.visible=!v1;p1(),Q()}Y8(),K.geometry.then(({blob:R,error:h})=>{if(h){console.error("Overview geometry",I,h),U();return}w={key:"base",compressed:R,groups:[...t.values()],merged:!0},C.postMessage(w)});let z8=_1.reduce((R,h)=>R.union(h),new V1.Box3),Z3=null;function W3(){return Z3??=K.appearance().then((R)=>{if(!R||M1)return;if(s){for(let h of R.atlas.textures)h.dispose();return}b(R.atlas),s=R.full,Q()}),Z3}K.geometry=null;let K3=!1;function N8(){if(K3||!K2||M1)return;K3=!0,queueMicrotask(()=>{if(K3=!1,!M1)V3.update(...K2)})}let V3={inView(R){return R.updateMatrixWorld(),x.setFromProjectionMatrix(K1.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse)),x.intersectsBox(z8)},requestAppearance:W3,surfaces(){return G1?{position:G1.geometry.getAttribute("position").array,owner:G1.geometry.getAttribute("owner").array,models:Y}:null},setWide(R){if(v1=R,!G1||G1.visible===R)return;G1.visible=R;for(let h of L)h.visible=!R},shadowPass(R){if(!G1||v1)return;G1.visible=R;for(let h of L)h.visible=!R;if(R)G1.layers.enable(2);else G1.layers.disable(2)},update(R,h,y,U1){if(K2=[R,h,y,U1],K1.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),x.setFromProjectionMatrix(K1),!Z3&&x.intersectsBox(z8))A3.then(W3);let k1=y/Math.max(1,h.clientHeight);if(x1&&k1<1.5)H(x);if(i.copy($1).project(R),$1.copy(R.position),Math.hypot(i.x,i.y)<2)A1.set(-i.x,-i.y);else A1.set(0,0);if(A1.lengthSq()>0.000001)A1.normalize();X1.makeScale(0.5555555555555556,0.5555555555555556,1),X1.elements[12]=-A1.x*0.35,X1.elements[13]=-A1.y*0.35,c.setFromProjectionMatrix(X1.multiply(K1));let l1=[],Q2=[];for(let w1=0;w1<Y.length;w1++){let Y2=Y[w1];if(D1.has(w1)||!c.intersectsBox(_1[w1]))continue;let D8=g1[w1]*h.clientHeight/y,h8=n1.has(w1),C8=Y2.id===U1;if(D8<(h8?41:62)&&!C8)continue;i.fromArray(Y2.origin).project(R);let G8=Math.hypot(i.x,i.y);if(!x.intersectsBox(_1[w1])){Q2.push([D8/(1+0.8*G8)*(1+0.6*Math.max(0,(i.x*A1.x+i.y*A1.y)/Math.max(G8,0.001))),w1]);continue}let h2=D8*(h8?1.32:1)/(1+0.8*G8);l1.push([C8?1/0:h2,w1])}l1.sort((w1,Y2)=>Y2[0]-w1[0]),Q2.sort((w1,Y2)=>Y2[0]-w1[0]);let{triangleBudget:F2,nearModels:s1,textureSize:I2}=G2(),v2=I2>=1024;n=[];let l2=0;if(d)l1.length=Q2.length=0;for(let[,w1]of l1){if(n.length&&(l2+Y[w1].detail>F2||n.length>=s1))continue;n.push(w1),l2+=Y[w1].detail}N1=[];let q2=0;for(let[,w1]of Q2){if(N1.length>=s1/2||q2+Y[w1].detail>F2*0.5)break;N1.push(w1),q2+=Y[w1].detail}let y8=new Set(n);if(n1=y8,v2&&x1&&!s&&Date.now()>=u)u=1/0,n8.then(()=>Y0(I,V,"","low")).then((w1)=>{if(M1)return;b(w1),s=!0,Q()}).catch(()=>{u=Date.now()+30000});if(x1&&!j)j=!0,n8.then(()=>{if(M1)return;let w1=K5();if(w1.albedo!=="materials-preview")e(w1.albedo,"art/3d/"+w1.albedo+".webp",(Y2)=>{q.palette.value=Y2});if(w1.normal)e(w1.normal,"art/3d/"+w1.normal+".webp",(Y2)=>{q.paletteNormal.value=Y2,o(q.paletteDetail)})});if(x1&&O&&!q.masonryReady.value&&!E)E=!0,n8.then(()=>O3("campus-masonry")).then((w1)=>{if(M1)return;q.masonry.value=w1,o(q.masonryReady),Q()}).catch(()=>{}).finally(()=>{E=!1});let u8=null,N3=1/0;if(k1<0.125)for(let w1 of n){if(!Y[w1].parts)continue;i.fromArray(Y[w1].origin).project(R);let Y2=Y[w1].id===U1?0:Math.hypot(i.x,i.y)*(X2.showing(w1)?0.8:1);if(Y2<0.9&&Y2<N3)N3=Y2,u8=w1}X2.update(u8);let D3=performance.now(),X3=new Set(N1);for(let w1 of n)j1[w1]=D3;let G3=[...g.keys()].filter((w1)=>!y8.has(w1)&&!_2.has(w1)).sort((w1,Y2)=>X3.has(Y2)-X3.has(w1)||j1[Y2]-j1[w1]),k8=0,F8=F2*(S2.tier==="low"?0.6:1);for(let w1 of G3)if((k8+=Y[w1].detail)>F8)R2(w1);for(let[w1,Y2]of g)i1(w1,y8.has(w1)),Y2.visible=(y8.has(w1)||N[w1]>0)&&!X2.showing(w1);L2()},inspect(R){let h=Y.findIndex((y)=>y.id===R);return{index:h,replaced:D1.has(h),mask:N[h],near:g.has(h),nearVisible:g.get(h)?.visible,parts:X2.showing(h),partMeshes:X2.meshes().length,desired:n.includes(h),ahead:N1.includes(h),pending:[...m]}},streaming(){let R=(h)=>[...h].map((y)=>Y[y].id);return{desired:R(n),ahead:R(N1),near:R(g.keys()),pending:R(m),failed:R(E1),triangles:n.reduce((h,y)=>h+Y[y].detail,0),inView:Y.map((h,y)=>[h.id,c.intersectsBox(_1[y]),x.intersectsBox(_1[y]),Math.round(g1[y]*K2[1].clientHeight/K2[2]),h.detail,N[y],D1.has(y),h.file,h.bounds.map((U1)=>Math.round(U1))]).filter((h)=>h[2]).map((h)=>h.join("|"))}},replace(R,h){let y=Y.findIndex((U1)=>U1.id===R);if(y<0)return!1;if(h){if(D1.add(y),_2.delete(y),n=n.filter((U1)=>U1!==y),n1.delete(y),R2(y),N[y]=255,X2.showing(y)||X2.requested()===y)X2.update(null);o1(y,!0)}else D1.delete(y),N[y]=0,o1(y,!1);return G.needsUpdate=!0,p1(),Q(),N8(),!0},clip(R,h,y){let U1=Y.findIndex((k1)=>k1.id===R);if(U1<0)return!1;if(T1=T1.filter((k1)=>k1.owner!==U1||!h.includes(k1.box)),y)for(let k1 of h)T1.push({owner:U1,box:k1});if(T1.length>8)console.warn("Too many clip boxes",T1.length);return T1.slice(0,8).forEach((k1,l1)=>{q.clipLo.value[l1].fromArray(k1.box,0),q.clipHi.value[l1].fromArray(k1.box,3),q.clipOwner.value[l1]=k1.owner}),q.clipCount.value=Math.min(8,T1.length),Z2(U1),p1(),Q(),!0},pick(R){let h=R.intersectObjects([...g.values()].filter((y)=>y.visible).concat(X2.meshes(),L),!1);for(let y of h){let U1=y.object.geometry.getAttribute("owner").getX(y.face.a);if((y.object.material===J1||y.object.material===Q1)&&N[U1])continue;return{id:Y[U1].id,distance:y.distance}}}};return V3}function c5($,K,Q,B,U){let J=Math.ceil(2*B/1.5),I=K-B,M=Q-B,D=new Float32Array(J*J).fill(-1e4),W=new Float32Array(J*J).fill(-1e4),V=new Float32Array(J*J).fill(1e4),Y=(N,G)=>[Math.floor((N-I)/1.5),Math.floor((G-M)/1.5)],H=(N,G,F,_,k,A)=>{let[E,j]=Y(N,G),[O,q]=Y(F,_);for(let z=Math.max(0,j);z<=Math.min(J-1,q);z++)for(let Z1=Math.max(0,E);Z1<=Math.min(J-1,O);Z1++){if(A&&!A(I+(Z1+0.5)*1.5,M+(z+0.5)*1.5))continue;let a=z*J+Z1;if(k>D[a])D[a]=k}};for(let{position:N,owner:G,models:F}of $.meshes){let _=new Uint8Array(F.length);F.forEach((k,A)=>{if(U.has(k.id))_[A]=1});for(let k=0;k+8<N.length;k+=9){let A=N[k],E=N[k+2],j=N[k+3],O=N[k+5],q=N[k+6],z=N[k+8],Z1=Math.min(A,j,q),a=Math.max(A,j,q),e=Math.min(E,O,z),s=Math.max(E,O,z);if(a<I||Z1>I+J*1.5||s<M||e>M+J*1.5)continue;if(_[G[k/3]])continue;let u=(j-A)*(z-E)-(q-A)*(O-E);if(Math.abs(u)<0.0001)continue;let o=Math.max(N[k+1],N[k+4],N[k+7]);if(a-Z1<1.5&&s-e<1.5){H(Z1,e,a,s,o);continue}let b=Math.sign(u);H(Z1,e,a,s,o,(S,J1)=>b*((j-A)*(J1-E)-(S-A)*(O-E))>=-0.6&&b*((q-j)*(J1-O)-(S-j)*(z-O))>=-0.6&&b*((A-q)*(J1-z)-(S-q)*(E-z))>=-0.6)}}for(let{id:N,bounds:G}of $.boxes||[]){if(U.has(N))continue;let F=(G[3]-G[0])*0.08,_=(G[5]-G[2])*0.08;H(G[0]+F,G[2]+_,G[3]-F,G[5]-_,G[4])}for(let[N,G,F,_,k]of $.trees||[]){if(Math.abs(N-K)>B+k||Math.abs(G-Q)>B+k)continue;let[A,E]=Y(N-k,G-k),[j,O]=Y(N+k,G+k);for(let q=Math.max(0,E);q<=Math.min(J-1,O);q++)for(let z=Math.max(0,A);z<=Math.min(J-1,j);z++){let Z1=I+(z+0.5)*1.5-N,a=M+(q+0.5)*1.5-G;if(Z1*Z1+a*a>k*k)continue;let e=q*J+z;W[e]=Math.max(W[e],F),V[e]=Math.min(V[e],_)}}return{n:J,x0:I,z0:M,solid:D,crown:W,crownLow:V}}function e8($,K,Q,B,U=!0,J=null){let I=Math.PI/180,M=Math.cos(B*I),D=[Math.sin(Q*I)*M,Math.sin(B*I),Math.cos(Q*I)*M],[W,V,Y,H,N,G]=K,F=Math.max(1,N-V),_=[],k=(u,o,b,S,J1,r)=>{let Q1=u*D[0]+o*D[2];if(Q1<0.12)return;for(let I1=0;I1<5;I1++)for(let[F1,B1]of[[0,2],[0.3,1.2],[0.65,0.7]]){let O1=(I1+0.5)/5,z1=Math.min(1.5,F*0.3);_.push([b+(J1-b)*O1+u*0.6,V+z1+(F-z1)*F1*0.9,S+(r-S)*O1+o*0.6,Q1*B1])}};k(0,1,W,G,H,G),k(0,-1,W,Y,H,Y),k(1,0,H,Y,H,G),k(-1,0,W,Y,W,G);for(let u=0;u<3;u++)for(let o=0;o<3;o++)_.push([W+(H-W)*(u+0.5)/3,N+0.3,Y+(G-Y)*(o+0.5)/3,0.35]);if(J)for(let u of[-3,0,3])for(let o of[1.2,3.5,Math.min(F,8)]){let b=J[0]+D[2]*u+D[0]*0.8,S=J[1]-D[0]*u+D[2]*0.8;_.push([b,V+o,S,3])}let{n:A,x0:E,z0:j,solid:O,crown:q,crownLow:z}=$,Z1=-1e4;for(let u=0;u<O.length;u++){if(O[u]>Z1)Z1=O[u];if(q[u]>Z1)Z1=q[u]}let a=1.0499999999999998/Math.max(0.2,Math.hypot(D[0],D[2])),e=0,s=0;for(let[u,o,b,S]of _){let J1=0;for(let r=a;;r+=a){let Q1=u+D[0]*r,I1=o+D[1]*r,F1=b+D[2]*r;if(I1>Z1)break;let B1=Math.floor((Q1-E)/1.5),O1=Math.floor((F1-j)/1.5);if(B1<0||O1<0||B1>=A||O1>=A)break;let z1=O1*A+B1;if(I1<O[z1]+2){J1=1;break}if(U&&I1<q[z1]&&I1>z[z1]){if(J1+=0.3,J1>=1){J1=1;break}}}e+=J1*S,s+=S}return s?e/s:0}var k3=35,w3=20,H0=14,W0=24;function d5($,K,Q,B,{turn:U=!0,maxPitch:J=k3,turnLimit:I=45,trees:M=!0,entrance:D=null}={}){let W=U?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((H)=>Math.abs(H)<=I):[0],V=[B];for(let H=Math.ceil((B+1)/5)*5;H<=J;H+=5)V.push(H);let Y={azimuth:Q,pitch:B,hidden:e8($,K,Q,B,M,D),cost:0};if(Y.cost=Y.hidden,Y.hidden<0.08)return Y;for(let H of W)for(let N of V){if(!H&&N===B)continue;let G=e8($,K,Q+H,N,M,D),F=G+0.0045*Math.abs(H)+0.006*(N-B);if(F<Y.cost)Y={azimuth:Q+H,pitch:N,hidden:G,cost:F}}return Y}function l5($,K,Q,{entrance:B=null,aspect:U=1,free:J=1,shift:I=0,low:M=0.22,extent:D=0,least:W=22,wall:V=0,roof:Y=1,over:H=Y}={}){let N=K*Math.PI/180,G=Q*Math.PI/180,F=Math.sin(N),_=Math.cos(N),k=Math.cos(N),A=-Math.sin(N),E=($[0]+$[3])/2,j=($[2]+$[5])/2,O=($[3]-$[0])/2,q=($[5]-$[2])/2,z=E,Z1=j;if(B)[z,Z1]=B;else if(Math.max(O,q)>10.5){let p1=0.92*Math.min(Math.abs(F)>0.001?O/Math.abs(F):1e9,Math.abs(_)>0.001?q/Math.abs(_):1e9);z=E+F*p1,Z1=j+_*p1}let a=0,e=0,s=0;for(let p1 of[$[0],$[3]])for(let d1 of[$[2],$[5]])for(let W1 of[$[1],$[4]]){let C=p1-z,w=d1-Z1,X=C*k+w*A;a=Math.min(a,X),e=Math.max(e,X),s=Math.max(s,-(C*F+w*_)*Math.sin(G)+(W1-$[1])*Math.cos(G))}let o=1.08*Math.min(e-a,B?90:1e9)/Math.max(U,0.8),b=s/((0.47+M)*J),S=D||Math.max(W,o,Math.min(b,1.5*Math.max(o,40)*Math.max(1,0.75/J))),J1=(V||$[4]-$[1])*Math.cos(G),r=Math.max(0,s-J1),Q1=I-M*J,I1=(p1)=>Math.max(0,(0.5-Q1)*p1-J1)/p1,B1=[((p1)=>Math.min(r/p1,I1(p1)))(S),I1(S)];if(B1[0]>H){if(S=Math.max(W,Math.min(S,J1/Math.max(0.05,0.5-Q1-Y))),I1(S)>Y)Q1=Math.min(I+0.08,0.5-Y-J1/S)}let O1=S*U,z1=Math.max(-O1/6,Math.min(O1/6,(a+e)/2)),P1=-Q1*S/Math.max(0.2,Math.sin(G));return{target:[z-F*P1+k*z1,$[1],Z1-_*P1+A*z1],extent:S,entrance:[z,Z1],width:e-a,roof:[...B1,I1(S)]}}import*as W2 from"three";var n5={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},$3=48,j8=0.9,g3=1.12,H6=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],o5=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],W6=[0.25,0.2,0.06,0.24,0.28,0.1],V0={...S1,bikeExtras:{value:1},bikeScale:{value:0.05}},V6=`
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
}`,N6=`
${g2}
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
}`;function D6(){let $=[],K=[],Q=[],B=[];function U(N,G,F,_,k,A,E){let j=[N,G,F,_];for(let O of[0,1,2,0,2,3])$.push(...j[O]),K.push(...k),B.push(A),Q.push(...E?E[O]:[0,0])}U([-j8,0,0],[j8,0,0],[j8,g3,0],[-j8,g3,0],[0,0,1],0,[[-j8,0],[j8,0],[j8,g3],[-j8,g3]]);let J=0.31,I=1.01;U([J-0.02,I,-0.28],[J+0.02,I,-0.28],[J+0.02,I,0.28],[J-0.02,I,0.28],[0,1,0],1),U([J+0.02,I-0.025,-0.28],[J+0.02,I-0.025,0.28],[J+0.02,I+0.005,0.28],[J+0.02,I+0.005,-0.28],[1,0,0],1),U([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let M=0.47,D=0.79,W=0.8,V=0.99,Y=0.17;U([M,W,-Y],[D,W,-Y],[D,V,-Y],[M,V,-Y],[0,0,-1],3),U([D,W,Y],[M,W,Y],[M,V,Y],[D,V,Y],[0,0,1],3),U([D,W,-Y],[D,W,Y],[D,V,Y],[D,V,-Y],[1,0,0],3),U([M,W,Y],[M,W,-Y],[M,V,-Y],[M,V,Y],[-1,0,0],3),U([M,W,-Y],[M,W,Y],[D,W,Y],[D,W,-Y],[0,1,0],3);let H=new W2.InstancedBufferGeometry;return H.setAttribute("position",new W2.Float32BufferAttribute($,3)),H.setAttribute("normal",new W2.Float32BufferAttribute(K,3)),H.setAttribute("uv",new W2.Float32BufferAttribute(Q,2)),H.setAttribute("part",new W2.Float32BufferAttribute(B,1)),H}function G6($,K){let Q=[],B=[],U=[],J=[0.3,0.72,0.74],I=[0.17,0.55,0.47];for(let[D,W,V,Y,H,N]of $){let G=-Y,F=V,_=K(D,W),E=(s,u,o)=>[D+V*s+G*u,_+o,W+Y*s+F*u],j=(s)=>2.3+0.55*Math.cos(Math.PI*s/N),O=(s,u,o,b)=>{let S=[u[0]-s[0],u[1]-s[1],u[2]-s[2]],J1=[o[0]-s[0],o[1]-s[1],o[2]-s[2]],r=[S[1]*J1[2]-S[2]*J1[1],S[2]*J1[0]-S[0]*J1[2],S[0]*J1[1]-S[1]*J1[0]],Q1=Math.hypot(...r)||1;if(r[1]<0)r.forEach((I1,F1)=>r[F1]=-r[F1]);for(let I1 of[s,u,o])Q.push(...I1),B.push(...b),U.push(r[0]/Q1,r[1]/Q1,r[2]/Q1)},q=(s,u,o,b,S)=>{O(s,u,o,S),O(s,o,b,S)},z=H/2,Z1=6,a=[...Array(7)].map((s,u)=>-N/2+N*u/6);for(let s=0;s<6;s++){let[u,o]=[a[s],a[s+1]];q(E(-z,u,j(u)),E(z,u,j(u)),E(z,o,j(o)),E(-z,o,j(o)),J)}let e=Math.max(2,Math.round(H/3.6));for(let s=0;s<=e;s++){let u=-z+0.15+(H-0.3)*s/e;for(let o of[-1,1]){let b=o*(N/2-0.25);q(E(u-0.045,b,0),E(u+0.045,b,0),E(u+0.045,b,j(b)),E(u-0.045,b,j(b)),I),q(E(u,b-0.045,0),E(u,b+0.045,0),E(u,b+0.045,j(b)),E(u,b-0.045,j(b)),I)}for(let o=0;o<6;o++){let[b,S]=[a[o],a[o+1]];q(E(u-0.04,b,j(b)-0.12),E(u+0.04,b,j(b)-0.12),E(u+0.04,S,j(S)-0.12),E(u-0.04,S,j(S)-0.12),I)}}for(let s of[-1,1]){let u=s*(N/2-0.25);q(E(-z,u,j(u)-0.2),E(z,u,j(u)-0.2),E(z,u,j(u)-0.02),E(-z,u,j(u)-0.02),I)}}let M=new W2.BufferGeometry;return M.setAttribute("position",new W2.Float32BufferAttribute(Q,3)),M.setAttribute("color",new W2.Float32BufferAttribute(B,3)),M.setAttribute("normal",new W2.Float32BufferAttribute(U,3)),M.computeBoundingSphere(),M}var U6=()=>new W2.ShaderMaterial({uniforms:S1,vertexColors:!0,side:W2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${g2}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function b3($){let K=Math.sin($*12.9898)*43758.5453;return K-Math.floor(K)}function i5($,K,Q,B){let U=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",J=new W2.Group;J.name="street-life",$.add(J);let I=null,M=!1,D=null,W=null,V=null,Y=null,H=!1,N=null,G="",F=()=>U?null:n5[S2.tier];function _(){if(M||I||!F())return;M=!0,fetch("art/environment/street-life.json").then((O)=>{if(!O.ok)throw Error("street-life");return O.json()}).then((O)=>{if(I=O,k(),N)j(...N)}).catch((O)=>{M=!1,console.warn("Street life",O)})}function k(){let O=[],q=[],z=[],Z1=[],a=[];for(let[b,S,J1,r,Q1,I1,F1,B1,O1]of I.rows){let z1=W6[I1]??0.25;for(let P1=0;P1<Q1;P1++){let p1=b3(B1*31.7+P1*7.13+b*0.01);if(p1>F1)continue;let d1=b3(p1*91.3+P1),W1=b3(d1*57.1+B1),C=b+J1*P1*I.pitch+(W1-0.5)*0.08,w=S+r*P1*I.pitch,X=O1+(d1-0.5)*0.32+(W1<0.08?Math.PI:0),L=(d1-0.5)*0.24,g=C+Math.cos(O1)*L,t=w+Math.sin(O1)*L;O.push(g),q.push(t),z.push(Q(g,t)),Z1.push(X);let i=b3(B1*3.1+Math.floor(P1/6)*17.7),K1=i<z1,x=K1?H6[Math.floor(i/z1*3)%3]:o5[Math.floor(d1*o5.length*0.999)];a.push(Math.round(x[0]*255),Math.round(x[1]*255),Math.round(x[2]*255),K1||d1>0.62?255:0)}}D={px:Float32Array.from(O),pz:Float32Array.from(q),py:Float32Array.from(z),yaw:Float32Array.from(Z1),colour:Uint8Array.from(a),count:O.length},W=new Map;for(let b=0;b<D.count;b++){let S=Math.floor(D.px[b]/$3)+","+Math.floor(D.pz[b]/$3);if(!W.has(S))W.set(S,[]);W.get(S).push(b)}let e=D6(),s=n5.high.count,u=new W2.InstancedBufferAttribute(new Float32Array(s*4),4),o=new W2.InstancedBufferAttribute(new Uint8Array(s*4),4,!0);if(u.setUsage(W2.DynamicDrawUsage),o.setUsage(W2.DynamicDrawUsage),e.setAttribute("iPose",u),e.setAttribute("iColor",o),e.instanceCount=0,V=new W2.Mesh(e,new W2.ShaderMaterial({uniforms:V0,vertexShader:V6,fragmentShader:N6,side:W2.DoubleSide})),V.frustumCulled=!1,V.visible=!1,J.add(V),I.sheds.length)Y=new W2.Mesh(G6(I.sheds,Q),U6()),Y.layers.enable(2),J.add(Y);E()}function A(O){if(!I||H===O)return;H=O;for(let q of I.hide)for(let z of K)if(z.architecture?.replace(q,O))break}function E(){let O=F();if(Y)Y.visible=!!O;if(A(!!O),!O&&V)V.visible=!1;G="",B()}function j(O,q){N=[O.clone(),q];let z=F();if(!z){if(V?.visible)V.visible=!1,B();return}if(!I){_();return}let Z1=q/Math.max(320,innerHeight);if(V0.bikeScale.value=Z1,q>z.span||Z1>0.12){if(V.visible)V.visible=!1,B();return}V0.bikeExtras.value=z.extras&&q<260?1:0;let a=q*1.35+20,e=a*0.2,s=[Math.round(O.x/e),Math.round(O.z/e),Math.round(Math.log2(q)*4),z.count].join("/");if(s===G){if(!V.visible)V.visible=!0,B();return}G=s;let u=[],o=Math.floor((O.x-a)/$3),b=Math.floor((O.x+a)/$3),S=Math.floor((O.z-a)/$3),J1=Math.floor((O.z+a)/$3);for(let B1=o;B1<=b;B1++)for(let O1=S;O1<=J1;O1++){let z1=W.get(B1+","+O1);if(!z1)continue;for(let P1 of z1){let p1=Math.hypot(D.px[P1]-O.x,D.pz[P1]-O.z);if(p1<a)u.push(p1,P1)}}let r=[];for(let B1=0;B1<u.length;B1+=2)r.push(B1);if(r.length>z.count)r=r.sort((B1,O1)=>u[B1]-u[O1]).slice(0,z.count);let Q1=V.geometry,I1=Q1.attributes.iPose,F1=Q1.attributes.iColor;r.forEach((B1,O1)=>{let z1=u[B1+1];I1.array.set([D.px[z1],D.py[z1],D.pz[z1],D.yaw[z1]],O1*4),F1.array.set(D.colour.subarray(z1*4,z1*4+4),O1*4)}),Q1.instanceCount=r.length,I1.clearUpdateRanges(),F1.clearUpdateRanges(),I1.addUpdateRange(0,r.length*4),F1.addUpdateRange(0,r.length*4),I1.needsUpdate=F1.needsUpdate=!0,V.visible=r.length>0,B()}return x2(()=>{if(I)E();else _();if(N)j(...N)}),_(),{group:J,update:j,stats:()=>({loaded:!!I,bikes:D?.count||0,shown:V?.visible?V.geometry.instanceCount:0,sheds:I?.sheds.length||0})}}async function j9($,K,Q,B){let U=()=>$.isConnected,J=(Z)=>$.querySelector("#"+Z),I=J("orbit-status"),M=J("view"),D=J("view")?.querySelector(".sky-wash"),W=J("orbit-canvas"),V=J("place"),Y=h1.MathUtils.clamp,H=h1.MathUtils.degToRad,N=h1.MathUtils.radToDeg,G={clientWidth:0,clientHeight:0};function F(){G.clientWidth=M.clientWidth,G.clientHeight=M.clientHeight}F();let _=new URLSearchParams(location.search).get("pixel")==="1",k=window.CAMPUS,A=new Map([...window.PKU_BUILDINGS,...k.landscapes,...k.places].map((Z)=>[Z.id,Z])),E=new h1.Raycaster,j=new h1.Vector2,O;function q(Z){Q?.(!1,Z)}let z=(Z)=>$8(Z,{tries:2,onRetry:(P,v)=>console.warn("Retrying map data",v,P?.message||P)}),Z1=A2("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:y2}),a=[M0("art/3d/",Z1),z(()=>n3()),A2("data/heritage-trees.json",{fetcher:y2}),A2("data/map-names.json",{fetcher:y2}),z(()=>n3("art/tsinghua/")),M0("art/tsinghua/",M3("catalog")),M3("places"),A2("art/environment/scene.json?v=20261203s",{fetcher:y2}),A2("art/environment/water-tiles.json",{fetcher:y2}),z(()=>W5())],e=0,[s,u,o,b,S,J1,r,Q1,I1,F1]=await Promise.all(a.map((Z)=>Z.then((P)=>{return B?.(30+Math.round(36*++e/a.length),"正在载入地形与道路"),P})));Promise.all([s.geometry,J1.geometry]).then(m0);let B1=s.catalog,O1=J1.catalog,z1=(Z,P)=>Z>=u.info.bounds[0]&&P>=u.info.bounds[1]&&Z<=u.info.bounds[2]&&P<=u.info.bounds[3],P1={...u,info:{...u.info,labels:[...u.info.labels,...S.info.labels]},height:(Z,P)=>z1(Z,P)?u.height(Z,P):S.height(Z,P),set:(Z,P)=>{u.set(Z,P),S.set(Z,P)}};for(let Z of r)if(!A.has(Z.id))A.set(Z.id,{...Z,campus:"thu"});for(let Z of b){let P=A.get(Z.id);A.set(Z.id,{...P,...Z,name:Z.guide?Z.name:P?.name||Z.name,aliases:[...new Set([...Z.aliases||[],Z.name,P?.name].filter(Boolean))]})}J7(A),A.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let p1={...$7,...e5(B1)};B1.models=B1.models.filter((Z)=>!p1[Z.id]);for(let Z of Object.keys(p1))A.delete(Z);for(let[Z,P]of[[B1,u],[O1,S]])for(let v of Z.models){let Y1=P.info.offsets[v.id]??P.height(v.origin[0],v.origin[2]);v.origin[1]+=Y1,v.bounds[1]+=Y1,v.bounds[4]+=Y1}try{O=await $8(()=>new h1.WebGLRenderer({canvas:W,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(Z){throw Object.assign(Error("WebGL initialization failed",{cause:Z}),{code:"graphics"})}a5(O.getContext());let d1=_&&new URLSearchParams(location.search).get("bake")==="1";if(d1)for(let Z of i8)Object.assign(G2(Z),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(d1)x3("high","override");O.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let W1=new h1.WebGLRenderTarget(1,1);d0((Z)=>{let P=O.getRenderTarget();O.setRenderTarget(W1);try{return O.compileAsync(Z,w,C)}finally{O.setRenderTarget(P)}});let C=new h1.Scene;C.background=new h1.Color(15197654);let w=new h1.OrthographicCamera(-100,100,100,-100,0.1,1e4),X=new a3(w,W);function L(Z){X.mouseButtons.LEFT=Z?h1.MOUSE.ROTATE:h1.MOUSE.PAN,X.mouseButtons.RIGHT=h1.MOUSE.ROTATE,J("pan-mode").setAttribute("aria-pressed",String(!Z)),J("rotate-mode").setAttribute("aria-pressed",String(Z));let P=_?"拖动平移":Z?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",v=_?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";M.setAttribute("aria-label",(_?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?v:P+"。滚轮缩放。")),$.querySelector(".hint").textContent=P+"　/　滚轮缩放　/　点击建筑定位"}J("pan-mode").onclick=()=>L(!1),J("rotate-mode").onclick=()=>L(!0),L(!1),X.minPolarAngle=H(25),X.maxPolarAngle=H(70),X.screenSpacePanning=!1,X.enableDamping=!1,X.rotateSpeed=0.65,X.zoomSpeed=1.05,X.zoomToCursor=!0;let g=new Map([...B1.models,...O1.models].map((Z)=>[Z.id,Z]));for(let Z of A.values()){let P=Z.members?.map((v)=>g.get(v)).filter(Boolean);if(P?.length)Z.bounds=[0,1,2].map((v)=>Math.min(...P.map((Y1)=>Y1.bounds[v]))).concat([3,4,5].map((v)=>Math.max(...P.map((Y1)=>Y1.bounds[v]))))}for(let Z of B1.models)if(!A.has(Z.id))A.set(Z.id,{id:Z.id,name:"未命名建筑 "+Z.id.split("/").pop(),district:"未命名建筑"});let t=new Intl.Collator("zh-CN",{numeric:!0}),i=new Set(k.places.map((Z)=>Z.id)),K1=new Map;for(let Z of[...A.values()].sort((P,v)=>t.compare(P.name,v.name))){let P=i.has(Z.id)?"校园地标":Z.district||"建筑";if(!K1.has(P)){let v=document.createElement("optgroup");v.label=P,K1.set(P,v)}K1.get(P).append(new Option(Z.name,Z.id))}if(K1.has("校园地标"))V.append(K1.get("校园地标"));for(let[Z,P]of K1)if(Z!=="校园地标")V.append(P);let x=!1,c=null,X1=0,$1,A1,_1="",g1=!1,T,f,d,m,n,N1,E1=J("place-card"),M1=(Z,P)=>[39.992-P/111034.48,116.304+Z/85403.82];function x1(Z){let P=A.get(Z),v=g.get(Z);if(v)return[v.origin[0],v.origin[2]];if(P?.bounds)return[(P.bounds[0]+P.bounds[3])/2,(P.bounds[2]+P.bounds[5])/2];if(P?.point)return P.point;let Y1=C1.anchor(P);return[Y1.x,Y1.z]}function j1(Z){let P=A.get(Z);if(!P){E1.hidden=!0;return}let v=P.campus==="thu"||(P.district||"").startsWith("清华")?"清华大学":"北京大学",Y1=i.has(P.id)?"校园地标":P.district||"建筑";J("place-kicker").textContent=Y1.includes("清华")||Y1.includes("北大")||Y1==="校园地标"?Y1+" · "+v:v+" · "+Y1,J("place-name").textContent=P.name;let H1=K7(P.name,P.aliases),R1=P.heightNote?"高度 "+P.heightNote:H1.length?"又称 "+H1.join(" · "):"",q1=J("place-note");q1.textContent=R1,q1.hidden=!R1;let[H2,D2]=M1(...x1(Z));E1.dataset.coords=H2.toFixed(5)+", "+D2.toFixed(5);let e1=J("place-copy");e1.lastChild.textContent="复制坐标",e1.title=E1.dataset.coords,E1.hidden=!1}function D1(Z){if(Z===_1&&E1.hidden===!Z)return;if(_1=Z,V.value=Z,j1(Z),Z)y1(Z)}function T1(){try{let Z=JSON.parse(localStorage.getItem("campus-recent-places-v1")||"[]");return Array.isArray(Z)?Z.filter((P)=>typeof P==="string"):[]}catch{return[]}}function y1(Z){try{localStorage.setItem("campus-recent-places-v1",JSON.stringify([Z,...T1().filter((P)=>P!==Z)].slice(0,5)))}catch{}}J("place-close").onclick=()=>{D1(""),Y8(),i1(),clearTimeout(A1),A1=setTimeout(d2,100)},J("place-locate").onclick=()=>{if(_1)N8(_1)},J("place-sun").onclick=()=>{let Z=J("env-button");if(Z.getAttribute("aria-expanded")!=="true")Z.click()},J("place-copy").onclick=async()=>{let Z=J("place-copy"),P=Z.lastChild;try{await navigator.clipboard.writeText(E1.dataset.coords),P.textContent="已复制"}catch{P.textContent=E1.dataset.coords}clearTimeout(Z._reset),Z._reset=setTimeout(()=>{P.textContent="复制坐标"},1800)},new ResizeObserver(()=>{$.style.setProperty("--place-card-h",(E1.hidden?0:E1.offsetHeight)+"px")}).observe(E1);let G1=new h1.Group;C.add(G1);let v1=g0(O),t1=Q0(C,[...u.info.trees,...S.info.trees,...Q1.extraTrees||[],...Q1.streetTrees||[],...Q1.avenueTrees||[]],i1,P1.height,Q1.forms,()=>c1.invalidate(),S2.tier==="low"?new Set(Q1.streetTrees||[]):new Set,Q1.hedges||[]),c1=$5(C,O,t1,Q1,P1.height,i1,()=>{clearTimeout(A1),A1=setTimeout(d2,180)},J,U),p={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(Z)=>m?.top(Z)},C1=N5(A,g,i,P1,N8,J("pins"),W),L1=()=>200/w.zoom,o1=j0(O,I1,i1),J2=t5({onLost(){if(delete W.dataset.ready,cancelAnimationFrame(X1),X1=0,o1.stop(),S2.source!=="override"){let Z=i8.indexOf(S2.tier);if(Z>0)x3(i8[Z-1],"recovery")}q("context")},onRestored(){delete W.dataset.ready,v1.invalidate(),c1.invalidate(),i1()},onGiveUp:()=>q("graphics")});if(d1)window.__bake={look:(Z,P,v)=>u2(new h1.Vector3(Z,0,P),45,30,v),ready:()=>g1&&Boolean(W.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:O,scene:C,camera:w,controls:X,env:c1,frames:v1,drawScene:(Z)=>Z2(Z),render:()=>j2(),motion:(Z)=>{X2=Z}};for(let Z of["input","change"])$.addEventListener(Z,()=>v1.invalidate(),!0);function Z2(Z){let P=L1(),v=P>900,{farDetail:Y1}=G2(),H1=v&&(Y1===0||P>1500&&Y1<2),R1=!H1?1:Y1===0&&P>1500?4:2;u.merge(v,R1),S.merge(v,R1),t1.coarse(H1),d?.setWide(v),N1?.setWide(v),T?.setWide(v),f?.setWide(v),c1.focus(X.target,w);let q1=P>=350;if(q1)T?.shadowPass(!0),f?.shadowPass(!0);try{c1.renderShadow()}finally{if(q1)T?.shadowPass(!1),f?.shadowPass(!1)}O.render(C,Z)}function n1(){if(g1&&x&&U()&&!X1)X1=requestAnimationFrame(j2)}let a1=0,K2=[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")],_2=new Uint8Array(4096);function c2(){let Z=O.getContext();if(!Z||O.getRenderTarget())return;let P=W.getBoundingClientRect(),v=O.getPixelRatio();for(let Y1 of K2){let H1=Y1.getBoundingClientRect();if(!H1.width||H1.bottom<P.top||H1.top>P.bottom||H1.right<P.left||H1.left>P.right)continue;let R1=Math.min(32,Math.max(1,Math.round(H1.width*v))),q1=Math.min(32,Math.max(1,Math.round(H1.height*v))),H2=Math.round((H1.left-P.left+H1.width/2)*v-R1/2),D2=Math.round((P.bottom-H1.bottom+H1.height/2)*v-q1/2);try{Z.readPixels(Math.max(0,H2),Math.max(0,D2),R1,q1,Z.RGBA,Z.UNSIGNED_BYTE,_2)}catch{return}let e1=0,$2=0,r1=0;for(let p2=0;p2<R1*q1*4;p2+=16){let M8=(_2[p2]*0.299+_2[p2+1]*0.587+_2[p2+2]*0.114)/255;e1+=M8,$2+=M8*M8,r1++}let z2=e1/r1,w2=Math.sqrt(Math.max(0,$2/r1-z2*z2)),T2=z2<0.64&&(z2>0.1||w2>0.06);if(window.__orbit)(window.__orbit.chrome??={})[Y1.className.split(" ")[0]]={mean:+z2.toFixed(3),sd:+w2.toFixed(3),dense:T2};if(Y1.dataset.backdrop==="dense"!==T2)if(T2)Y1.dataset.backdrop="dense";else delete Y1.dataset.backdrop}}function i1(){v1.invalidate(),n1()}function j2(){if(X1=0,!U())return;if(!J2.canDraw(O.getContext()))return;let Z=u.thematic,P=G2(),v=v1.capture(w,(e1)=>{P1.set("waterMask",!0),S1.envHeightMask.value=1;try{Z2(e1)}finally{P1.set("waterMask",!1),S1.envHeightMask.value=0}},1,P.msaa),Y1=performance.now(),H1=g1&&!d1&&S2.tier!=="low"&&Z.envPhysical.value&&Z.water.value&&Z.envIce.value<0.5&&L1()<850&&o1.eligible(w)?1-h1.MathUtils.smoothstep(L1(),600,850):0;if(o1.present(w,v,H1),p.center=X.target,C1.render(w,M,L1(),_1,p),!X2&&Y1-a1>280)a1=Y1,c2();if(!W.dataset.ready)W.dataset.ready="true",I.textContent="",Q?.(!0),c0();if(p.coordinates){let{x:e1,z:$2}=X.target,[r1,z2,w2,T2]=S.info.bounds,p2=e1>=r1&&e1<=w2&&$2>=z2&&$2<=T2;J("ground-readout").textContent=(116.304+e1/85403.82).toFixed(5)+"° E　"+(39.992-$2/111034.48).toFixed(5)+"° N"+(p2?"　地形约 "+(P1.height(e1,$2)+P1.info.datum).toFixed(1)+" m":"")}let R1=N(X.getAzimuthalAngle()),q1=90-N(X.getPolarAngle()),H2=N(Math.atan2(Math.sin(H(R1)),Math.sin(H(q1))*Math.cos(H(R1))));J("north").style.transform="rotate("+H2+"deg)";{let e1=J("angle"),$2=Math.round(q1)+"°";if(e1.value!==$2)e1.value=$2,e1.setAttribute("aria-label","俯角 "+$2),e1.title="俯角 "+$2+"（视线与地面的夹角）"}let D2=_?"":(0.12+0.88*h1.MathUtils.smoothstep(L1(),220,1500)).toFixed(2);if(D&&D.style.opacity!==D2)D.style.opacity=D2;W.dataset.azimuth=R1.toFixed(2),W.dataset.pitch=q1.toFixed(2),W.dataset.span=L1().toFixed(2)}let X2=!1,R2;function L2(){if(!g1||!x||!U()||$1)return;$1=setTimeout(()=>{if($1=0,!U())return;w.updateMatrixWorld();let Z=L1()/Math.max(1,G.clientHeight),P=(G.clientWidth+G.clientHeight)*Z;for(let v of[u,S])v.detail(Z,X.target,P);d?.detail(Z),T?.update(w,G,L1(),_1),f?.update(w,G,L1(),_1),m?.update(w,G,L1()),t1.update(X.target,L1(),{azimuth:X.getAzimuthalAngle(),pitch:Math.PI/2-X.getPolarAngle()}),n?.update(X.target,L1())},X2?150:85)}function d2(){if(!U())return;let Z=new URLSearchParams;if(c1.write(Z),_1)Z.set("place",_1);if(S2.source==="override")Z.set("quality",S2.tier);Z.set("at",[X.target.x,X.target.y,X.target.z].map((v)=>v.toFixed(1)).join(",")),Z.set("orbit",[N(X.getAzimuthalAngle()),90-N(X.getPolarAngle()),L1()].map((v)=>v.toFixed(1)).join(",")),history.replaceState(null,"","#"+Z),K?.();let P=J("pixel-link");if(P.setAttribute("data-camera-link",""),P.href="index.html?pixel=1#"+Z,J("atlas-link").href="pixel.html#"+Z,_)$.querySelector("nav [data-resume=orbit]").href="index.html#"+Z}function Y8(){if(c)c=null,t1.cut(null)}function a2(){if(c&&(_1!==c.id||L1()>320||Math.hypot(X.target.x-c.tx,X.target.z-c.tz)>45))Y8();w0(w,X,S.info.bounds),n1(),L2(),clearTimeout(A1),A1=setTimeout(d2,220)}X.addEventListener("change",a2);function u2(Z,P,v,Y1,H1=20){X.maxPolarAngle=H(90-H1);let R1=H(_?45:P),q1=H(_?30:Y(v,H1,65)),H2=3600;X.target.copy(Z),w.position.set(Z.x+H2*Math.sin(R1)*Math.cos(q1),Z.y+H2*Math.sin(q1),Z.z+H2*Math.cos(R1)*Math.cos(q1)),w.zoom=Y(200/Y1,X.minZoom,X.maxZoom),w.updateProjectionMatrix(),X.update(),a2()}let _8=new h1.Vector2;function V8(){if(!U())return;let{clientWidth:Z,clientHeight:P}=G,v=Z/P;w.left=-100*v,w.right=100*v,w.top=100,w.bottom=-100,X.minZoom=200/Math.max(5700,6000/v),X.maxZoom=50;let Y1=G2(),H1=_?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,Y1.maxDpr,Math.sqrt(Y1.pixelBudget/(Z*P)));W.style.imageRendering=_?"pixelated":"auto";let R1=O.getSize(_8);if(O.getPixelRatio()!==H1||R1.x!==Z||R1.y!==P)O.setPixelRatio(H1),O.setSize(Z,P,!1);v1.invalidate(),w.updateProjectionMatrix(),a2()}X.addEventListener("start",()=>{if(clearTimeout(R2),X2)return;X2=!0,$.classList.add("manipulating"),m?.motion(!0)}),X.addEventListener("end",()=>{clearTimeout(R2),R2=setTimeout(()=>{if(X2=!1,$.classList.remove("manipulating"),m?.motion(!1),!U())return;L2(),n1()},360)});let U2=null,R8=null,C2=null,J3=()=>{return U2??=[...u.info.trees,...S.info.trees,...Q1.extraTrees||[],...Q1.streetTrees||[],...Q1.avenueTrees||[]].map(([,Z,P,v])=>{let Y1=P1.height(Z,P);return[Z,P,Y1+8.3*v,Y1+2.6*v,3.4*v]}),R8??=f8.flatMap((Z)=>Z.replaces.map((P)=>g.get(P)).filter(Boolean).map((P)=>({id:P.id,bounds:P.bounds}))),{boxes:R8,trees:U2}},z8=null,Z3=null;function W3(Z){if(z8)return z8[Z]||null;Z3??=A2("data/building-fronts.json").then((P)=>{if(z8=P,C2&&_1===C2.id&&C2.view?.equals(w.position)&&w.zoom===C2.zoom)N8(C2.id)},()=>{z8={}});return}function K3(Z,P,v){if(!P||M.clientWidth>=M.clientHeight)return{};if(Z)return Z.roof?{roof:Z.roof,over:0,...Z.near?{least:Z.near}:{}}:{};return v<=W0+1?{roof:0.25,over:0.2}:{}}function N8(Z){if(Z==="thu/avenue"){F2("avenue");return}let P=A.get(Z),v=P?.bounds?P.members.map((n2)=>g.get(n2)).filter(Boolean):null,Y1=g.get(Z)||(v?{bounds:P.bounds}:null);if(!P)return;D1(Z),C2=null,Y8();let H1=f8.find((n2)=>n2.place===Z&&n2.at),R1,q1;if(Y1)q1=Y1.bounds,R1=v?new h1.Vector3((q1[0]+q1[3])/2,q1[1],(q1[2]+q1[5])/2):new h1.Vector3(...Y1.origin);else if(H1){let[n2,Z8]=H1.at,U8=P1.height(n2,Z8),i2=H1.radius;R1=new h1.Vector3(n2,U8+1,Z8),q1=[n2-i2*0.7,U8,Z8-i2*0.7,n2+i2*0.7,U8+Math.max(3,Math.min(10,i2*0.6)),Z8+i2*0.7]}else R1=C1.anchor(P),q1=[R1.x-3,R1.y-0.5,R1.z-3,R1.x+3,R1.y+3,R1.z+3];let H2=Math.max(0.95,M.clientWidth/M.clientHeight),D2=Math.hypot(q1[3]-q1[0],q1[5]-q1[2]),e1=q1[4]-q1[1],$2=Math.max(22,1.24*D2/H2,1.2*(D2*0.48+e1*0.85));if(!Y1&&!H1)$2=Z==="relation/21716245"?320:135;let r1=K0(Z)||(v?.length?K0(v[0].id):null);if(r1?.phone&&M.clientWidth<M.clientHeight)r1={...r1,...r1.phone};let z2=!r1&&Y1&&!v?W3(Z):null,w2=r1?r1.azimuth:z2?z2[2]:Y1||H1?0:N(X.getAzimuthalAngle()),T2=r1?r1.tilt:Y1||H1?W0:Math.min(45,90-N(X.getPolarAngle())),p2=r1?.look||r1?.front||(z2?z2.slice(0,2):null);if(r1)$2=Math.max($2,30);if(r1?.extent)$2=r1.extent;let M8=R1;if((Y1||H1)&&!_){let n2=[T?.surfaces(),f?.surfaces()].filter(Boolean);C2=n2.length<2||z2===void 0?{id:Z}:null;let Z8=c5({meshes:n2,...J3()},(q1[0]+q1[3])/2,(q1[2]+q1[5])/2,Math.min(260,Math.max(90,$2*1.6)),new Set([Z,...(v||[]).map((I8)=>I8.id)])),U8=!!(r1||z2);if(!U8&&Y1)w2=(q1[3]-q1[0]>=q1[5]-q1[2]?[0,180]:[-90,90]).map((B8)=>[B8,e8(Z8,q1,B8,T2,!1)+(B8===0||B8===-90?0:0.04)]).sort((B8,d8)=>B8[1]-d8[1])[0][0];let i2=r1?.tilt<w3,L8=i2?{azimuth:w2,pitch:Math.max(H0,T2)}:d5(Z8,q1,w2,Y(T2,w3,k3),{turn:!0,maxPitch:k3,turnLimit:r1?30:U8?45:90,trees:!U8,entrance:p2});if(Math.abs(L8.azimuth-w2)>20)p2=null;w2=L8.azimuth,T2=L8.pitch;let t2=U1(),f2=l5(q1,w2,T2,{entrance:p2,aspect:M.clientWidth/M.clientHeight,free:t2.free,shift:(t2.bottom-t2.top)/2/t2.height,extent:r1?.extent||0,least:r1?30:22,low:r1?.low,wall:r1?.wall,...K3(r1,Y1&&!v,T2)});if(window.__orbit)window.__orbit.focus={id:Z,azimuth:w2,pitch:T2,...f2};$2=f2.extent,M8=new h1.Vector3(...f2.target);let c8=r1?.look?r1.front:f2.entrance;p.focusPin=r1?.front?{id:Z,pt:new h1.Vector3(c8[0],q1[4]+1.3,c8[1])}:null;let Y3=e8(Z8,q1,w2,T2,!0,f2.entrance);if(i2||Y3-e8(Z8,q1,w2,T2,!1,f2.entrance)>0.05){let I8=H(w2);c={id:Z,x:f2.entrance[0],z:f2.entrance[1],dx:Math.sin(I8),dz:Math.cos(I8),r:i2?Y(0.45*f2.extent*M.clientWidth/M.clientHeight,4,40):Y(0.3*f2.width,4,14),tx:f2.target[0],tz:f2.target[2],...i2?{back:6}:{},length:Y((i2?20:16)/Math.tan(H(T2)),25,i2?80:60)},t1.cut(c)}}if(u2(M8,w2,T2,$2,Math.min(w3,T2)),C2)C2.view=w.position.clone(),C2.zoom=w.zoom}let V3=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],R=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],h=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],y=()=>M.clientWidth<M.clientHeight||M.clientHeight<600;function U1(){let Z=M.getBoundingClientRect(),P=0,v=0;for(let Y1 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let H1=Y1.getBoundingClientRect();if(!H1.height||H1.bottom<Z.top||H1.top>Z.bottom)continue;if((H1.top+H1.bottom)/2-Z.top<Z.height/2){if(!Y1.matches(".location")||y()&&H1.width>0.35*Z.width)P=Math.max(P,H1.bottom-Z.top)}else v=Math.max(v,Z.bottom-H1.top)}if(!E1.hidden){let Y1=E1.getBoundingClientRect(),H1=parseFloat(getComputedStyle(E1).translate.split(" ")[1])||0;if(Y1.height&&Y1.width>0.5*Z.width)v=Math.max(v,Z.bottom-(Y1.top-H1)+10)}return{height:Z.height,top:P,bottom:v,free:Y((Z.height-P-v)/Z.height,0.45,1)}}function k1(Z,{pitch:P,from:v,to:Y1,prefer:H1,side:R1,cost:q1,depth:H2=1.06}){let D2=M.clientWidth/M.clientHeight,e1=H(P),$2=null,{height:r1,top:z2,bottom:w2,free:T2}=U1();for(let L8=v;L8<=Y1;L8+=5){let t2=H(L8),f2=[Math.sin(t2)*Math.cos(e1),Math.sin(e1),Math.cos(t2)*Math.cos(e1)],c8=[Math.cos(t2),-Math.sin(t2)],Y3=[f2[1]*-Math.sin(t2),f2[2]*Math.cos(t2)-f2[0]*-Math.sin(t2),-f2[1]*Math.cos(t2)],I8=1/0,B8=-1/0,d8=1/0,I3=-1/0;for(let[F0,L0]of Z){let P0=F0*c8[0]+L0*c8[1],O0=F0*Y3[0]+L0*Y3[2];I8=Math.min(I8,P0),B8=Math.max(B8,P0),d8=Math.min(d8,O0),I3=Math.max(I3,O0)}let A0=Math.max((I3-d8)*H2/T2,(B8-I8)*R1/D2),_0=A0*(1+q1*Math.abs(L8-H1));if(!$2||_0<$2.cost)$2={a:L8,cost:_0,extent:A0,cx:(I8+B8)/2,cy:(d8+I3)/2,xs:c8,up:Y3}}let{xs:p2,up:M8,cx:n2}=$2,Z8=$2.cy+(z2-w2)/2/r1*$2.extent,U8=p2[0]*M8[2]-p2[1]*M8[0],i2=new h1.Vector3((n2*M8[2]-p2[1]*Z8)/U8,0,(p2[0]*Z8-n2*M8[0])/U8);u2(i2,$2.a,P,$2.extent)}function l1(){if(D1(""),y()){k1([...R,...h],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let Z=M.clientWidth/M.clientHeight;k1(V3,{pitch:59,from:-40,to:50,prefer:10,side:Z<1?1.1:1.04,cost:Z<1?0.001:0.003})}function Q2(){let Z=new URLSearchParams(location.hash.slice(1)),P=p1[Z.get("place")]||Z.get("place"),v=r5(location.hash);if(v)x3(v,"override"),S2.source="override";if(Z.get("detail")==="lean"||Z.get("detail")==="full")s5(Z.get("detail")==="lean");c1.restore(Z);let Y1=Z.get("at")?.split(",").map(Number),H1=Z.get("orbit")?.split(",").map(Number);if(Y1?.length===3&&H1?.length===3&&[...Y1,...H1].every(Number.isFinite)&&H1[2]>0){D1(A.has(P)?P:""),u2(new h1.Vector3(Y(Y1[0],S.info.bounds[0],S.info.bounds[2]),Y(Y1[1],-10,100),Y(Y1[2],S.info.bounds[1],S.info.bounds[3])),H1[0],H1[1],H1[2],Y(H1[1],H0,20));return}if(Z.get("view")==="avenue"){F2("avenue");return}if(Z.get("view")==="thu"){F2("thu");return}if(Z.get("view")==="pku"){F2("pku");return}if(Z.get("view")==="all"){l1();return}if(A.has(P)){N8(P);return}l1()}function F2(Z){if(D1(""),Z==="all"){l1();return}if(Z==="avenue"){u2(new h1.Vector3(575,0,-950),0,64,Math.max(3470,850*M.clientHeight/M.clientWidth));return}if(y()){let P=M.clientWidth<M.clientHeight;if(Z==="thu")k1(h,{pitch:55,from:-25,to:25,prefer:10,side:P?0.92:1.06,cost:0.002});else k1(R,{pitch:P?60:55,from:-10,to:40,prefer:20,side:P?0.8:1.1,cost:0.002});return}if(Z==="thu")u2(new h1.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*M.clientHeight/M.clientWidth));else u2(new h1.Vector3(-130,0,0),38,53,Math.max(1680,2540*M.clientHeight/M.clientWidth))}J("campus-view").onchange=(Z)=>{F2(Z.target.value),Z.target.value=""},u.onChange(i1),S.onChange(i1),C.add(u.mesh,S.mesh);let s1=0;function I2(){if(s1++,B?.(s1===2?96:85,s1===2?"正在绘制首帧":"正在组装校园建筑"),s1===2){if(c1.invalidate(),g1=!0,C2&&_1===C2.id&&C2.view?.equals(w.position)&&w.zoom===C2.zoom)N8(C2.id)}L2(),i1()}if(T=B0(G1,s,i1,I2,q,u.thematic,"art/3d/",U,(Z)=>A.get(Z)?.name),f=B0(G1,J1,i1,I2,q,S.thematic,"art/tsinghua/",U,(Z)=>A.get(Z)?.name),m=x5(G1,[{campus:"pku",models:B1.models,architecture:T},{campus:"thu",models:O1.models,architecture:f}],P1.height,i1,()=>c1.invalidate()),n=i5(C,[{campus:"pku",architecture:T},{campus:"thu",architecture:f}],P1.height,i1),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:T,thuArchitecture:f,landmarks:m,streetLife:n,scene:C,camera:w};d=V5(C,u,i1,P1.height,F1);let v2=o0();N1=i0(C,S,v2,i1),Promise.allSettled([F1.heavy,v2,t1.loaded]).then(p0);let l2,q2=new Promise((Z)=>{l2=Z});Promise.all([A3,q2]).then(()=>{let Z=[T,f].filter((P)=>P.inView(w)).map((P)=>P.requestAppearance());return Promise.allSettled(Z)}).then(u0),B?.(74,"正在组装校园建筑");{let Z=new h1.WebGLRenderTarget(1,1);O.setRenderTarget(Z),O.compileAsync(C,w).catch(()=>{}).finally(()=>Z.dispose()),O.setRenderTarget(null)}let y8=J("zone-legend"),u8=J("zone-list"),N3=[[u,d.data.districts],[S,S.info.districts]].flatMap(([Z,P])=>P.map((v,Y1)=>{let H1=[1,3,5].map((q1)=>parseInt(v.color.slice(q1,q1+2),16)/255);Z.thematic.zoneColors.value[Y1].set(...H1);let R1=document.createElement("button");return R1.type="button",R1.textContent=v.name,R1.style.setProperty("--zone",v.color),u8.append(R1),R1.setAttribute("aria-pressed","false"),R1.onclick=()=>{u8.querySelectorAll("button").forEach((r1)=>r1.setAttribute("aria-pressed",String(r1===R1))),u.set("activeZone",-1),S.set("activeZone",-1),Z.set("activeZone",Y1+1),D1("");let[q1,H2,D2,e1]=v.bounds,$2=new h1.Vector3((q1+D2)/2,P1.height(...v.center),(H2+e1)/2);u2($2,0,64,Math.max((D2-q1)*M.clientHeight/M.clientWidth,e1-H2)*1.28+35)},{name:v.name,pt:new h1.Vector3(v.center[0],P1.height(...v.center)+2,v.center[1])}}));function D3(){P1.set("activeZone",0),u8.querySelectorAll("button").forEach((Z)=>Z.setAttribute("aria-pressed","false")),l1()}J("drive-arrows").onchange=(Z)=>{d.guide.visible=Z.target.checked,N1.guide.visible=Z.target.checked,i1()},J("zone-all").onclick=D3,J("districts").onchange=(Z)=>{let P=Z.target.checked;if(y8.hidden=!P,P1.set("districtView",P),p.zones=P?N3:null,P)D3();G8(),i1()};let X3=new h1.BufferGeometry,G3=[];for(let[Z,P]of o.points)G3.push(Z,P1.height(Z,P)+0.15,P);X3.setAttribute("position",new h1.Float32BufferAttribute(G3,3));let k8=new h1.Points(X3,new h1.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));k8.visible=!1,k8.renderOrder=3,C.add(k8),new ResizeObserver(()=>{F(),V8()}).observe(M),x2(()=>{V8(),L2(),i1()});function F8(Z,P=0){u2(X.target.clone(),N(X.getAzimuthalAngle())+Z,90-N(X.getPolarAngle())+P,L1(),90-N(X.maxPolarAngle))}function w1(Z){w.zoom=Y(w.zoom*Z,X.minZoom,X.maxZoom),w.updateProjectionMatrix(),X.update(),a2()}V.onchange=()=>{let Z=V.value;if(J("find-place").value)J("find-place").value="",m8();Z?N8(Z):l1()},J("fit").onclick=l1,J("north").onclick=()=>F8(-N(X.getAzimuthalAngle())),J("plus").onclick=()=>w1(1.35),J("minus").onclick=()=>w1(0.7407407407407407),J("turn-left").onclick=()=>F8(-45),J("turn-right").onclick=()=>F8(45);let Y2=J("map-layers"),D8=J("layers-button"),h8;function C8(Z){if(P3(Y2,D8,Z),!Z)return;let P=A.get(_1),v=J("place-evidence");if(v.replaceChildren(),!P?.source)return;h8??=fetch("data/appearance-references.json").then((Y1)=>{if(!Y1.ok)throw Error(Y1.status);return Y1.json()}).catch(()=>{return h8=null,{}}),h8.then((Y1)=>{let H1=Y1[P.id];if(!H1||_1!==P.id||Y2.hidden||!v.isConnected)return;let R1=document.createElement("p");if(R1.textContent=H1.note+" ",H1.url){let q1=document.createElement("a");q1.href=H1.url,q1.target="_blank",q1.rel="noreferrer",q1.textContent="复核资料",R1.append(q1)}v.querySelector("[data-appearance]")?.remove(),R1.dataset.appearance="",v.append(R1)}),v.append(document.createTextNode(P.name+(P.heightNote?" · "+P.heightNote:"")+"。"+(P.formNote||"")+" "));for(let[Y1,H1]of[[P.source,"位置来源"],[P.guide,P.heightNote?"标高依据":"校方导览"],[P.formSource,"立面资料"]]){if(!Y1||!/^https?:/.test(Y1))continue;let R1=document.createElement("a");R1.href=Y1,R1.target="_blank",R1.rel="noreferrer",R1.textContent=H1,v.append(R1," ")}}D8.onclick=()=>C8(D8.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(Z)=>{if(!Y2.hidden&&!Y2.contains(Z.target)&&!D8.contains(Z.target)&&!(L3()&&Z.target.closest("#orbit-canvas,#pins"))&&!Z.target.closest(".zoom,.orientation"))C8(!1)}),D8.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")C8(!1)}),Y2.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")C8(!1),D8.focus()});function G8(){let Z=Number(J("basemap").value),P=Z===0,v=P&&!p.contours;J("terrain-note").hidden=!p.contours,p.flat=!v,c1.physical(v&&!J("districts").checked&&!Y2.querySelector("[data-layer=canopyHeights]").checked&&!Y2.querySelector("[data-layer=compareWater]").checked),P1.set("baseline",Z),G1.visible=v;let Y1=Y2.querySelector("[data-layer=roads]").checked;if(d.roads.visible=P&&Y1,N1.roads.visible=v&&Y1,d.sports.visible=P,N1.sports.visible=v,t1.group.visible=v&&J("trees").checked,J("trees").disabled=!v,J("outline-control").hidden=P,J("baseline-credit").hidden=P,J("raster-credit").hidden=P,J("raster-credit").textContent=Z===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",Z===3)J("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(Z===1)J("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(Z===2)J("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";i1()}J("source-photo").addEventListener("click",()=>{let{x:Z,z:P}=X.target,v=Math.max(55,Math.min(650,L1()*0.54)),Y1=[116.304+(Z-v)/85403.82,39.992-(P+v)/111034.48,116.304+(Z+v)/85403.82,39.992-(P-v)/111034.48],H1=new URLSearchParams({bbox:Y1.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});J("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+H1}),J("imagery-link").addEventListener("click",()=>{let{x:Z,z:P}=X.target,v=new URL("https://www.arcgis.com/apps/mapviewer/index.html");v.search=new URLSearchParams({basemap:"satellite",center:[116.304+Z/85403.82,39.992-P/111034.48].map((Y1)=>Y1.toFixed(6)).join(","),level:"18"}),J("imagery-link").href=v.href}),J("basemap").onchange=G8,J("outlines").onchange=(Z)=>{P1.set("outlines",Z.target.checked),i1()},J("trees").onchange=G8,J("name-density").onchange=(Z)=>{p.density=Z.target.value,i1()},J("history-trees").onchange=(Z)=>{k8.visible=Z.target.checked,J("history-legend").hidden=!k8.visible,i1()},J("coordinates").onchange=(Z)=>{p.coordinates=Z.target.checked,J("ground-readout").hidden=!Z.target.checked,J("map-centre").hidden=!Z.target.checked,i1()},J("laser-points").onchange=(Z)=>{p.laser=Z.target.checked,i1()};for(let Z of Y2.querySelectorAll("[data-layer]"))Z.onchange=()=>{let P=Z.dataset.layer;if(P1.set(P,Z.checked),P==="roads")d.roads.visible=Z.checked&&Number(J("basemap").value)===0,N1.roads.visible=d.roads.visible&&!p.contours;if(P==="contours")p.contours=Z.checked,J("height-legend").hidden=!Z.checked,G8();if(P==="canopyHeights"||P==="compareWater")G8();if(P==="canopyHeights")J("canopy-legend").hidden=!Z.checked;if(P==="compareWater")J("water-legend").hidden=!Z.checked;i1()};J("contour-step").onchange=(Z)=>{p.interval=Number(Z.target.value),P1.set("interval",p.interval),Y2.querySelector("[data-layer=contours]").checked=!0,P1.set("contours",!0),p.contours=!0,J("height-legend").hidden=!1,G8(),i1()};let h2=J("find-place"),Q3=[...V.options].filter((Z)=>Z.value),N0=new Map(Q3.map((Z)=>[Z.value,Z])),X7=(Z)=>!!f8.find((P)=>P.place===Z||P.replaces.includes(Z)||P.clip?.model===Z)||!!A.get(Z)?.members?.some((P)=>f8.some((v)=>v.replaces.includes(P))),Q7=Z7(Q3.map((Z)=>A.get(Z.value)||{id:Z.value,name:Z.textContent}),{landmark:X7,featured:(Z)=>i.has(Z.id)||!!Z.major,locate:(Z)=>{let P=g.get(Z.id),v=P?P.origin:C1.anchor(Z);return P?[v[0],v[2]]:[v.x,v.z]}}),Y7=(Z,P,v)=>{let Y1=!1;for(let H1=0,R1=Z.length-1;H1<Z.length;R1=H1++){let[q1,H2]=Z[H1],[D2,e1]=Z[R1];if(H2>v!==e1>v&&P<(D2-q1)*(v-H2)/(e1-H2)+q1)Y1=!Y1}return Y1},M7=()=>{let{x:Z,z:P}=X.target;return{campus:Y7(h,Z,P)?"thu":"pku",at:[Z,P]}},D0={thu:"清华",pku:"北大"},p8=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),P2=J("place-matches"),v3=new Map(Q3.map((Z)=>[Z,Z.parentElement])),U3=!1;function G0(Z){if(!Z)return;if(h2.value="",P2.hidden=!0,m8(),N8(Z.value),h2.blur(),P2.contains(document.activeElement))M.focus({preventScroll:!0})}function m8(){let Z=h2.value.trim().toLowerCase(),P=M7(),v=Z?Q7(Z,P).map((H1)=>N0.get(H1.id)):Q3,Y1=Z?[]:T1().map((H1)=>N0.get(H1)).filter(Boolean);if(!P2.hidden)P2.hidden=!Z&&!Y1.length;if((Z||Y1.length)&&document.activeElement===h2){P2.replaceChildren();let H1=new Map;if(!Z)H1.set("最近",Y1);for(let R1 of Z?v.slice(0,8):[]){let q1=A.get(R1.value)?.campus==="thu"?"thu":"pku",H2=v3.get(R1).label,D2=q1===P.campus||H2.includes(D0[q1])?H2:H2+" · "+D0[q1];if(!H1.has(D2))H1.set(D2,[]);H1.get(D2).push(R1)}for(let[R1,q1]of H1){let H2=document.createElement("div");H2.className="match-section",H2.setAttribute("role","presentation"),H2.textContent=R1,P2.append(H2);for(let D2 of q1){let e1=document.createElement("button");e1.type="button",e1.title=D2.textContent,e1.setAttribute("aria-label",D2.textContent+"，"+R1);let $2=document.createElement("i"),r1=document.createElement("span"),z2=document.createElement("b");$2.className="match-glyph",$2.setAttribute("aria-hidden","true"),$2.innerHTML=z0(D2.textContent,v3.get(D2).label),z2.textContent=D2.textContent,r1.append(z2),e1.append($2,r1),e1.onclick=()=>G0(D2),P2.append(e1)}}if(Z&&!v.length){let R1=document.createElement("p");R1.textContent="没有匹配的地点",P2.append(R1)}if(!p8.matches){let R1=h2.closest(".location");P2.style.top=R1.offsetTop+R1.offsetHeight+8+"px",P2.style.left=R1.offsetLeft+"px",P2.style.width=Math.max(R1.offsetWidth,340)+"px"}P2.hidden=!1}if(!p8.matches||U3){if(Z||U3){for(let H1 of K1.values())H1.replaceChildren();for(let H1 of p8.matches?Q3:v)v3.get(H1).append(H1)}U3=!!Z&&!p8.matches,V.options[0].textContent=Z&&!v.length?"没有匹配的地点":"浏览校园",V.value=U3?"":_1}return v[0]}function U0(){if(p8.matches&&document.activeElement===h2)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",U0),h2.onfocus=()=>{U0(),m8()},h2.oninput=m8,h2.onkeydown=(Z)=>{if(Z.isComposing)return;if(Z.key==="Enter")G0(m8()),Z.preventDefault();if(Z.key==="ArrowDown"&&!P2.hidden)Z.preventDefault(),P2.querySelector("button")?.focus();if(Z.key==="Escape")P2.hidden=!0,h2.blur()};let I0=(Z)=>{if(!P2.contains(Z.relatedTarget)&&Z.relatedTarget!==h2)P2.hidden=!0};h2.addEventListener("focusout",I0),P2.addEventListener("focusout",I0),P2.onkeydown=(Z)=>{if(Z.key==="Escape"){h2.focus(),P2.hidden=!0;return}if(Z.key==="ArrowDown"||Z.key==="ArrowUp"){Z.preventDefault();let P=[...P2.querySelectorAll("button")],v=P.indexOf(Z.target);(Z.key==="ArrowDown"?P[v+1]:P[v-1]||h2)?.focus()}},p8.addEventListener("change",()=>{P2.hidden=!0,m8()});let q8=null;W.addEventListener("pointerdown",(Z)=>{q8=Z.isPrimary&&Z.button===0&&!Z.shiftKey?[Z.clientX,Z.clientY]:null}),W.addEventListener("pointercancel",()=>q8=null),W.addEventListener("pointermove",(Z)=>{if(q8&&Math.hypot(q8[0]-Z.clientX,q8[1]-Z.clientY)>4)q8=null});function E0(Z,P){if(!g1||!G1.visible)return;let v=W.getBoundingClientRect();j.set((Z-v.left)/v.width*2-1,1-(P-v.top)/v.height*2),E.setFromCamera(j,w);let Y1=[T.pick(E),f.pick(E),m.pick(E)].filter(Boolean).sort((H1,R1)=>H1.distance-R1.distance)[0];if(Y1)N8(Y1.id)}W.addEventListener("pointerup",(Z)=>{if(q8)E0(Z.clientX,Z.clientY);q8=null});let B7=q0(W,{read:()=>({x:X.target.x,z:X.target.z,heading:N(X.getAzimuthalAngle()),pitch:90-N(X.getPolarAngle()),span:L1()}),apply:(Z)=>u2(new h1.Vector3(Z.x,X.target.y,Z.z),Z.heading,Z.pitch,Z.span),limits:()=>({min:200/X.maxZoom,max:200/X.minZoom}),fixed:()=>_,start:()=>X.dispatchEvent({type:"start"}),end:()=>X.dispatchEvent({type:"end"}),pick:E0});return window.addEventListener("keydown",(Z)=>{if(!U()||Z.target.closest?.("select,input,a,button")||Z.ctrlKey||Z.metaKey)return;switch(Z.key){case"ArrowLeft":F8(-10);break;case"ArrowRight":F8(10);break;case"ArrowUp":F8(0,5);break;case"ArrowDown":F8(0,-5);break;case"+":case"=":w1(1.25);break;case"-":w1(0.8);break;case"Home":l1();break;default:return}Z.preventDefault()}),W.addEventListener("webglcontextlost",(Z)=>{Z.preventDefault(),J2.lose()}),W.addEventListener("webglcontextrestored",()=>J2.restore()),{resume(Z){let P=new URLSearchParams(location.search).get("pixel")==="1",v=P&&new URLSearchParams(location.search).get("panel")==="weather"&&(!x||Z);_=P,X.enableRotate=!_,$.classList.toggle("fixed-projection",_),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",_);for(let H1 of $.querySelectorAll("nav a"))if(H1.dataset.resume===(_?"pixel":"orbit"))H1.setAttribute("aria-current","page");else H1.removeAttribute("aria-current");if(_)L(!1);else L(J("rotate-mode").getAttribute("aria-pressed")==="true");if(J("north").disabled=_,_)document.title="云上校园 · 等距模式";if(c1.resume(),F(),V8(),!x)u2(new h1.Vector3,40,34,320),x=!0,Z=!0;if(Z)Q2();if(l2(),v&&J("env-panel").hidden)J("env-button").click();d2(),L2(),i1()},suspend(){if(B7.cancel(),c1.suspend(),v1.release(),o1.release(),clearTimeout(R2),X2=!1,$.classList.remove("manipulating"),m?.motion(!1),clearTimeout(A1),clearTimeout($1),$1=0,cancelAnimationFrame(X1),X1=0,C8(!1),J("env-button").getAttribute("aria-expanded")==="true")J("env-button").click()},flush:d2}}export{j9 as mountOrbit};
