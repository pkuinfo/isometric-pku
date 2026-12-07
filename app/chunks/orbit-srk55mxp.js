import{a as L8,b as b0,c as $7,d as J7,e as Z7,f as K7,g as X7}from"./app-mnbkwz3q.js";import{ja as k3,ka as t2,la as D2,ma as e5}from"./app-50n7113s.js";import{na as l3,oa as J5,pa as V3,qa as g8,ra as w8,sa as n3}from"./app-aj2bmdny.js";import{Ga as L3,Ha as A8,Ia as J2,Ja as Q2,Ka as v8,La as e8,Ma as g2,Na as a5,Oa as t5,Pa as U0,Ra as O3}from"./app-37cxpssg.js";import{pc as o}from"./app-rm4gx6y2.js";function T0($,K,X,H,U){let J=X.heading*Math.PI/180,G=X.span/U,Q=($-H/2)*G,N=(K-U/2)*G/Math.sin(X.pitch*Math.PI/180);return[Q*Math.cos(J)+N*Math.sin(J),N*Math.cos(J)-Q*Math.sin(J)]}function S0([$,K]){let X=K.x-$.x,H=K.y-$.y;return{x:($.x+K.x)/2,y:($.y+K.y)/2,distance:Math.max(1,Math.hypot(X,H)),angle:Math.atan2(H,X)}}function W7($,K,X){if(X)return"transform";let[H,U]=K.map((Q,N)=>({x:Q.x-$[N].x,y:Q.y-$[N].y})),J=Math.hypot(H.x+U.x,H.y+U.y)/2,G=Math.hypot(H.x-U.x,H.y-U.y)/2;if(J>=5&&J>G*1.4&&H.x*U.x+H.y*U.y>0)return"orbit";if(G>=5)return"transform";return null}function N7($,K,X,H,U,J,G,Q){let N={...$},B=K[0],W=X[0];if(X.length===2){if(B=S0(K),W=S0(X),H==="orbit")return N.heading-=(W.x-B.x)*0.3,N.pitch=Math.max(20,Math.min(65,$.pitch-(W.y-B.y)*0.22)),N;N.span=Math.min(Q.max,Math.max(Q.min,$.span*B.distance/W.distance));let V=W.angle-B.angle;if(!U)N.heading+=Math.atan2(Math.sin(V),Math.cos(V))*180/Math.PI}let Y=T0(B.x,B.y,$,J,G),M=T0(W.x,W.y,N,J,G);return N.x+=Y[0]-M[0],N.z+=Y[1]-M[1],N}function j0($,{read:K,apply:X,limits:H,fixed:U,start:J,end:G,pick:Q}){let N=new Map,B=[],W=[],Y=null,M=null,V=0,D=()=>Array.from(N.values());function _(){if(cancelAnimationFrame(V),V=0,!N.size||N.size>2)return;let z=D();if(z.every((S,Z1)=>S.x===B[Z1].x&&S.y===B[Z1].y))return;if(z.length===2){let S=W7(W,z,U());if(S)Y=S,W=z;if(!Y)return}if(z.length===1&&M)return;X(N7(K(),B,z,Y,U(),$.clientWidth,$.clientHeight,H())),B=z}function F(){B=D(),W=B,Y=null}function j(z){let S=$.getBoundingClientRect();return{x:z.clientX-S.left,y:z.clientY-S.top}}function E(z){if(z.pointerType!=="touch")return;z.stopImmediatePropagation(),_();let S=j(z);if(M=N.size===0?S:null,!N.size)J();N.set(z.pointerId,S),$.setPointerCapture(z.pointerId),F()}function A(z){if(!N.has(z.pointerId))return;z.stopImmediatePropagation();let S=j(z);if(M&&Math.hypot(M.x-S.x,M.y-S.y)>4)M=null;if(N.set(z.pointerId,S),!V)V=requestAnimationFrame(_)}function O(z){if(!N.has(z.pointerId))return;if(z.stopImmediatePropagation(),z.type==="pointerup")A(z);else M=null;if(_(),N.delete(z.pointerId),F(),!N.size){if(G(),M)Q(z.clientX,z.clientY)}M=null}function L(){cancelAnimationFrame(V),V=0,M=null;let z=[...N.keys()];N.clear(),F();for(let S of z)if($.hasPointerCapture(S))$.releasePointerCapture(S);if(z.length)G()}for(let[z,S]of Object.entries({pointerdown:E,pointermove:A,pointerup:O,pointercancel:O,lostpointercapture:O}))$.addEventListener(z,S,!0);return window.addEventListener("blur",L),{cancel:L}}import*as N2 from"three";import*as Y2 from"three";var T1={envSun:{value:new Y2.Vector3(0,1,0)},envBeam:{value:new Y2.Vector3(1,1,1)},envSky:{value:new Y2.Vector3(0.7,0.7,0.7)},envGround:{value:new Y2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new Y2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new Y2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new Y2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new Y2.Vector4},envPhenology:{value:new Y2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new Y2.Vector3},envFocus:{value:new Y2.Vector3},envEye:{value:new Y2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new Y2.Matrix4},envTopInfo:{value:new Y2.Vector4(640,200,0,0)},envHeightMask:{value:0}},D7=[0.085,0.16,0.33],G7=[0.05,0.06,0.07];function u3($,K){let X=Math.max($,-3),H=1/(Math.sin(X*Math.PI/180)+0.15*Math.pow(X+3.885,-1.253));return D7.map((U,J)=>Math.exp(-(U+G7[J]*(1+4*K))*H))}var z0=($,K,X)=>{return $=Math.min(1,Math.max(0,($-K)/(X-K))),$*$*(3-2*$)},p3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function m3({alt:$,cloud:K,rain:X,snow:H,haze:U,day:J,twilight:G,daylight:Q}){let N=(d,b)=>Math.exp(-(((J-d)/b)**2)),B=N(205,60),W=N(15,50)+N(365,50),Y=0.08+0.1*B-0.03*W+0.6*U+0.15*X,M=u3(60,Y),V=u3(Math.max($,-1),Y).map((d,b)=>(d/M[b])**0.6),D=u3(Math.max($,6),Y).map((d,b)=>(d/M[b])**0.6),_=p3(D),F=[1.42,0.88,0.47],j=1-z0($,-1,7),E=D.map((d,b)=>d/_*(1-j)+F[b]*j),A=z0($,-1,0.6),O=Math.max(p3(V),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),L=0.92+0.06*Q,z=E.map((d)=>L*d*O*A*(1-K*0.94)),S=K*G*(0.3+0.08*Q-0.07*X+0.06*H),Z1=(0.72-0.14*Q*(1-K))*(1-K)+K,a=[(0.46+0.1*G+0.3*Q)*Z1+S,(0.55+0.09*G+0.255*Q)*Z1+S*0.97,(0.69+0.03*G+0.22*Q)*Z1+S*0.9],t=p3(a),r=Math.min(1,Y*0.9+U*0.6);a=a.map((d,b)=>d*(1-r)+t*[1.03,1,0.96][b]*r);let f=a.map((d,b)=>d*[0.7,0.66,0.56][b]+z[b]*0.16*[1,0.96,0.88][b]);return{beam:z,sky:a,ground:f}}function k0($,K,X){let H=null,U=0,J=new Y2.OrthographicCamera;J.layers.set(2);let G=new Y2.Color(16777215);return{render(Q,N,B){if(U!==B)H?.dispose(),H=new Y2.WebGLRenderTarget(B,B,{minFilter:Y2.NearestFilter,magFilter:Y2.NearestFilter,generateMipmaps:!1}),U=B;let W=new Y2.Box3().setFromPoints(N),Y=W.getCenter(new Y2.Vector3);J.position.set(Y.x,W.max.y+10,Y.z),J.up.set(0,0,-1),J.lookAt(Y.x,W.min.y,Y.z),J.updateMatrixWorld();let M=Math.max(W.max.x-W.min.x,W.max.z-W.min.z);Object.assign(J,{left:-M/2,right:M/2,top:M/2,bottom:-M/2,near:1,far:W.max.y-W.min.y+20}),J.updateProjectionMatrix(),K.envTopMatrix.value.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),K.envTopInfo.value.set(M,J.far-J.near,0,0);let{background:V,overrideMaterial:D}=Q,_=$.getRenderTarget();Q.background=G,Q.overrideMaterial=X,$.setRenderTarget(H),$.render(Q,J),$.setRenderTarget(_),Q.overrideMaterial=D,Q.background=V,K.envTop.value=H.texture},dispose(){H?.dispose(),K.envTop.value=null}}}var k2=`
#include <packing>
uniform sampler2D envShadow,envLampMap,envCityMap,envTop;
vec3 citySample(vec3 p){return texture2D(envCityMap,(p.xz-vec2(${L8[0]}.0,${L8[1]}.0))/vec2(${L8[2]-L8[0]}.0,${L8[3]-L8[1]}.0)).rgb;}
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
uniform vec3 envSun,envBeam,envSky,envGround,envHaze,envFocus,envEye;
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
  vec3 illumination=envSky*(.80+.20*slope)+envBeam*max(0.,dot(normal,envSun))*lightAt(p+shadowLift(normal));
  illumination+=envSky*envWeather.y*wet*smoothstep(.55,1.,slope)*.16;
  float skyFace=.5+.5*dot(normal,vec3(-.56,.65,.51));
  illumination+=envSky*(skyFace-.45)*(.10*envWeather.x+.28*envDark);
  vec3 color=ink*illumination+envDark*(.22+.78*skyFace)*vec3(.074,.093,.122);
  color+=vec3(.042,.055,.066)*envWeather.y*wet*(.25+.75*slope);
  if(envDark>.01 && pools>0.){
    float light=lampPool(p),spread=1.+1.3*smoothstep(250.,1200.,envSpan);
    color+=(vec3(.44,.29,.14)*light*spread+vec3(.39,.34,.22)*light*light)*envDark*pools*(.72+.28*wet);
  }
  vec3 highlight=max(color-.86,0.);
  color=min(color,.86)+highlight/(1.+highlight*5.);
  float away=clamp(.30+dot(p-envFocus,envEye)/max(170.,envSpan*1.35),0.,1.);
  float aerial=away*away*smoothstep(150.,1450.,envSpan)*(.13+.10*envWeather.w);
  // Fog and haze thicken with depth even in a close view (the far bank of the moat whitens
  // behind 西门), not only with the map extent.
  float depth=clamp(.40+dot(p-envFocus,envEye)/max(120.,envSpan*.9),0.,1.);
  return mix(color,envHaze,envWeather.w*(.08+.30*away+.42*depth*depth)+aerial);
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
  vec3 ambient=mix(envGround,envSky,.5+.5*normal.y)*ao*(1.+fill*(1.-abs(normal.y))*(1.-envDark));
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
  vec3 highlight=max(color-.86,0.);
  color=min(color,.86)+highlight/(1.+highlight*5.);
  // The curve steepens mid-tones only: shade on walls keeps its brick and window detail
  // (photos of shaded 青砖 sit near #4A4A46, not black).
  color=mix(color,color*color*(3.-2.*color),.18*smoothstep(.12,.42,color));
  color=mix(vec3(dot(color,vec3(.3,.59,.11))),color,1.10);
  float away=clamp(.30+dot(p-envFocus,envEye)/max(170.,envSpan*1.35),0.,1.);
  float aerial=away*away*smoothstep(150.,1450.,envSpan)*(.13+.10*envWeather.w);
  // Fog and haze thicken with depth even in a close view (the far bank of the moat whitens
  // behind 西门), not only with the map extent.
  float depth=clamp(.40+dot(p-envFocus,envEye)/max(120.,envSpan*.9),0.,1.);
  return mix(color,envHaze,envWeather.w*(.08+.30*away+.42*depth*depth)+aerial);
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
vec3 cityGround(vec3 c,vec3 p,vec3 n,bool roads){
  vec3 lit=sceneLight(cityInk(c,roads),p,n,.35,.65,0.);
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
`;function w0($,K,X){let H=new N2.Scene,U=new N2.Camera,J=new N2.Frustum,G=new N2.Matrix4,Q=K.map(([A,O])=>new N2.Box3(new N2.Vector3(A,-12,O),new N2.Vector3(A+64,20,O+64))),N=matchMedia("(prefers-reduced-motion: reduce)"),B={...T1,frame:{value:null},crop:{value:new N2.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new N2.Matrix4},upUV:{value:new N2.Vector2}},W=new N2.Vector4,Y=new N2.ShaderMaterial({uniforms:B,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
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
      }`}),M=new N2.Mesh(new N2.PlaneGeometry(2,2),Y);M.frustumCulled=!1,H.add(M);let V,D;function _(){clearTimeout(V),cancelAnimationFrame(D)}function F(){if(document.hidden||!B.frame.value)return;if(B.seconds.value=performance.now()/1000,$.render(H,U),B.waves.value>0&&!N.matches)V=setTimeout(()=>{D=requestAnimationFrame(F)},40)}function j(A){return A.updateMatrixWorld(),J.setFromProjectionMatrix(G.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse)),Q.some((O)=>J.intersectsBox(O))}function E(){if(_(),!document.hidden)X()}return N.addEventListener("change",E),document.addEventListener("visibilitychange",E),{eligible(A){return!N.matches&&!document.hidden&&j(A)},present(A,O,L){_(),B.frame.value=O.texture,B.crop.value.copy(O.crop),B.waves.value=L,B.toWorld.value.multiplyMatrices(A.matrixWorld,A.projectionMatrixInverse),W.set(0,1,0,0).applyMatrix4(A.matrixWorldInverse).applyMatrix4(A.projectionMatrix),B.upUV.value.set(W.x*0.5,W.y*0.5),F()},stop:_,release(){_(),B.frame.value=null}}}var a2=($)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+$+"</svg>",U7={gate:a2('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6a3 3 0 0 1 6 0v6"/><path d="M3 20h18"/>'),library:a2('<path d="M5 4.5h4.5a2.5 2.5 0 0 1 2.5 2.5v13a2 2 0 0 0-2-2H5z"/><path d="M19 4.5h-4.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h5z"/>'),water:a2('<path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),food:a2('<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.2 1.3-3.5 3.7-3.5 7v3H17"/>'),sport:a2('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/><path d="M6 6c3 2.5 3 9.5 0 12M18 6c-3 2.5-3 9.5 0 12"/>'),home:a2('<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'),monument:a2('<path d="M10 3h4l1 13H9z"/><path d="M7 16h10v4H7z"/><path d="M5 20h14"/>'),garden:a2('<path d="M12 21v-7"/><path d="M12 14c-4 0-6.5-2.8-6.5-6.5C9.5 7.5 12 10 12 14Z"/><path d="M12 14c4 0 6.5-2.8 6.5-6.5-4 0-6.5 2.5-6.5 6.5Z"/>'),hall:a2('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>'),station:a2('<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9.5 14h.01M14.5 14h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4"/>'),building:a2('<path d="M5 20.5V5.5l7-2v17M12 7.5l7 2v11"/><path d="M8 8h1M8 11h1M8 14h1M15 12h1M15 15h1"/><path d="M3 20.5h18"/>'),road:a2('<path d="M8 3.5 5 20.5M16 3.5l3 17"/><path d="M12 4v2.5M12 10.5v3M12 17.5v3"/>'),pin:a2('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>')},I7=[["station",/站|地铁|出口/],["road",/路$|街$|大道|道路|胡同/],["gate",/[东西南北]门|校门|门$/],["library",/图书馆|书馆|档案馆|书店/],["water",/湖|池|河|塘|泉|溪|水/],["food",/食堂|餐厅|饭|咖啡|面包|超市|小吃|美食/],["sport",/体育|运动|球场|操场|游泳|田径|健身|网球|篮球|足球/],["home",/宿舍|公寓|斋|学生.*楼|家属|住宅|楼群|园区|里$/],["monument",/像$|碑|塔|钟|亭|雕|石舫|华表|日晷/],["garden",/园$|花园|林|山|岛|草坪/],["hall",/讲堂|礼堂|剧院|博物馆|纪念馆|艺术馆|展览|音乐厅/],["building",/楼|馆|院|中心|所|厅|堂|室|部|系/]];function A7($="",K=""){for(let X of[$,K])for(let[H,U]of I7)if(U.test(X))return H;return"pin"}function g0($,K){return U7[A7($,K)]}function x0($,K,X){let[H,U,J,G]=b0.bounds,Q=360,N=K.getAzimuthalAngle(),B=K.getPolarAngle(),W=Math.sin(N),Y=Math.cos(N),M=Math.max(0.1,Math.cos(B)),V=Math.sin(B)/M,D=($.right-$.left)/($.top-$.bottom),_=D*Math.abs(Y)+Math.abs(W)/M,F=D*Math.abs(W)+Math.abs(Y)/M,j=Math.min((J-H-720)/_,(G-U-720)/F),E=Math.min(($.top-$.bottom)/$.zoom,j),A=K.target,O=(d,b,T)=>Math.max(b,Math.min(T,d));A.y=O(A.y,-10,100);let L=E*_/2,z=E*F/2,S=A.y*V*W,Z1=A.y*V*Y;A.x=O(A.x,Math.max(X[0],H+360+L+S),Math.min(X[2],J-360-L+S)),A.z=O(A.z,Math.max(X[1],U+360+z+Z1),Math.min(X[3],G-360-z+Z1));let a=E*0.65*V+500,t=Math.max(3600,a+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(t).add(A);let r=($.top-$.bottom)/E,f=t+a+400;if(Math.abs($.zoom-r)>0.0000000001||Math.abs($.far-f)>0.001)$.zoom=r,$.far=f,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as o2 from"three";function v0($){let K=new o2.OrthographicCamera,X=new o2.Matrix4,H=new o2.Matrix4,U=new o2.Vector2,J=new o2.Vector4,G={texture:null,crop:J,drawn:!1},Q=new Map,N=null,B="",W=!1;function Y(M){X.copy(H).multiply(M.matrixWorld).multiply(M.projectionMatrixInverse);let V=X.elements;J.set(V[0],V[5],(1+V[12]-V[0])/2,(1+V[13]-V[5])/2)}return{invalidate(){W=!1},release(){for(let M of Q.values())M.dispose();Q.clear(),N=null,B="",G.texture=null,W=!1},capture(M,V,D=1,_=4){if(M.updateMatrixWorld(),$.getDrawingBufferSize(U),D<1)U.set(Math.max(1,Math.round(U.x*D)),Math.max(1,Math.round(U.y*D)));_=Math.min(_,$.capabilities.maxSamples);let F=D+"/"+_;if(F!==B)B=F,W=!1,N=Q.get(B)||null;G.drawn=!1;let j=0.87,E=U.x+2*Math.ceil(U.x*(1/j-1)/2),A=U.y+2*Math.ceil(U.y*(1/j-1)/2);if(!N){N=new o2.WebGLRenderTarget(E,A,{minFilter:o2.LinearFilter,magFilter:o2.LinearFilter,generateMipmaps:!1,samples:_}),Q.set(B,N);for(let[O,L]of Q)if(Q.size>2&&L!==N)L.dispose(),Q.delete(O)}else if(N.width!==E||N.height!==A)N.setSize(E,A),W=!1;if(W)Y(M);if(!W||K.quaternion.angleTo(M.quaternion)>0.000001||Math.abs(Math.log(J.x/j))>0.065||J.z<0||J.w<0||J.x+J.z>1||J.y+J.w>1){K.copy(M),K.left*=E/U.x,K.right*=E/U.x,K.top*=A/U.y,K.bottom*=A/U.y,K.updateProjectionMatrix(),K.updateMatrixWorld(),H.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse);let O=$.getRenderTarget();$.setRenderTarget(N);try{V(K)}finally{$.setRenderTarget(O)}W=!0,G.drawn=!0,Y(M)}return G.texture=N.texture,G}}}import*as F2 from"three";import*as y0 from"three";var f0={"art/3d/campus-first.bin.gz":{revision:"fef7eb6003a85723",scale:0.06,sha:"e423700da35ead1a",source:"art/3d/catalog.json",triangles:29177},"art/3d/geography-first.webp":{revision:"196b61d0c6010a53",sha:"5616a4f74312468a",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"eea088df6dbe413e",sha:"0cc3fa6020fd0118",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"728b6ab0cd5db4f4",sha:"aa4312e76a170ebc",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"333e2278e7405dc2",sha:"0cb1b29662bbbfe5",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"efbaf5ba8fd248d2",sha:"f39c41cf124ed50b",source:"art/tsinghua/terrain.dat"}};function f2($,K){let X=globalThis.campusEarly,H=X?.get($);if(H)return X.delete($),H;return fetch($,K)}function c3($){let K=f0[$]?.revision;return K?$+"?v="+K:$}function l8($){let K=c3($);return globalThis.campusEarly?.has(K)?K:null}function E3(){let $;return{promise:new Promise((X)=>{$=X}),open:$}}var h0=E3(),u0=E3(),p0=E3(),F3=h0.promise,B8=u0.promise,F7=p0.promise;function m0(){u0.open()}var k8=B8.then(()=>T8()),c0=E3(),B3=c0.promise.then(()=>T8());function d0(){c0.open()}function l0(){h0.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function n0(){p0.open()}var T8=()=>F7.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)}));async function _7($,K=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...K&&{imageOrientation:"flipY"}})}catch{}let X=URL.createObjectURL($);try{let H=new Image;return H.src=X,await H.decode(),H}finally{URL.revokeObjectURL(X)}}async function w2($,{priority:K,cache:X,flipY:H=!1}={}){let U={...K&&{priority:K},...X&&{cache:X}},J=await(K||X?fetch($,U):f2($));if(!J.ok)throw Error($+" "+J.status);let G=await _7(await J.blob(),H),Q=new y0.Texture(G);return Q.flipY=H&&!(globalThis.ImageBitmap&&G instanceof ImageBitmap),Q.needsUpdate=!0,Q}import*as c2 from"three";function _3($,K,X,H){let U=X.reduce((D,_)=>D+_.position.length/3,0),J=Object.fromEntries(Object.entries(H).map(([D,_])=>[D,new Float32Array(U*_)])),G=Object.fromEntries(Object.entries(J).map(([D,_])=>[D,new c2.BufferAttribute(_,H[D])])),Q=()=>{let D=new c2.BufferGeometry;for(let[_,F]of Object.entries(G))D.setAttribute(_,F);return D},N=[],B=J.position,W=new c2.Vector3,Y=0;for(let D of X){let _=D.position.length/3;for(let[A,O]of Object.entries(J))O.set(D[A],Y*H[A]);let F=Q();F.setDrawRange(Y,_);let j=F.boundingBox=new c2.Box3;for(let A=Y;A<Y+_;A++)j.expandByPoint(W.fromArray(B,A*3));F.boundingSphere=j.getBoundingSphere(new c2.Sphere);let E=new c2.Mesh(F,K);$.add(E),N.push(E),Y+=_}let M=Q();M.boundingBox=N.reduce((D,_)=>D.union(_.geometry.boundingBox),new c2.Box3),M.boundingSphere=M.boundingBox.getBoundingSphere(new c2.Sphere);let V=new c2.Mesh(M,K);return V.visible=!1,$.add(V),{setWide(D){if(V.visible===D)return;V.visible=D;for(let _ of N)_.visible=!D}}}var d3=null;function o0($){d3=$}function I8($,K){if(!d3){K();return}let X=!1,H=()=>{if(!X)X=!0,K()};d3($).then(H,H)}var K8=-1,P3=-0.5,s0=2.5;var i0="art/tsinghua/";async function H3($){return D2(i0+$+".json",{options:{cache:"no-cache"},fetcher:f2})}async function r0(){await B8;let[$,K,X]=await Promise.all([D2(i0+"street-mesh.bin.gz",{read:"blob"}),H3("field-lines"),H3("oneway")]),H=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(H.length%7)throw Error("Incomplete regional pavement mesh");return{packed:H,lines:K,directions:X}}function a0($,K,X,H){let U=new F2.Group,J=new Map,G=null,Q=!1,N=()=>new F2.BufferGeometry().setAttribute("position",new F2.Float32BufferAttribute([],3)),B=new F2.Mesh(N(),new F2.MeshBasicMaterial({color:14737102,side:F2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1})),W=new F2.Mesh(N(),new F2.MeshBasicMaterial({color:16772013,side:F2.DoubleSide}));W.visible=!1,U.add(W),$.add(U,B),Promise.all([X,T8()]).then(([M])=>Y(M)).catch((M)=>console.error("Regional streets",M));function Y({packed:M,lines:V,directions:D}){let _=new F2.ShaderMaterial({uniforms:K.thematic,side:F2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${k2}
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
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});for(let E=0;E<M.length;E+=7){let A=M[E+6],O=Math.floor(M[E]/24000)+","+Math.floor(M[E+1]/24000);if(!J.has(O))J.set(O,{pos:[],kind:[]});let L=J.get(O);for(let z=0;z<3;z++){let S=M[E+z*2]/100,Z1=M[E+z*2+1]/100,a=A===1?0.19:A===2?0.11:A===3?0.13:0.23+(A-4)*0.035;L.pos.push(S,K.height(S,Z1)+a,Z1),L.kind.push(A)}}if(J.size)G=_3(U,_,[...J.values()].map((E)=>({position:E.pos,roadType:E.kind})),{position:3,roadType:1}),G.setWide(Q),U.traverse((E)=>{if(E.isMesh)E.renderOrder=P3});let F=[];for(let E of V)for(let A=1;A<E.length;A++){let t=function(r,f){let d=O[0]+(L[0]-O[0])*r+S*f,b=O[1]+(L[1]-O[1])*r+Z1*f;return[d,K.height(d,b)+0.06,b]},O=E[A-1],L=E[A],z=Math.hypot(L[0]-O[0],L[1]-O[1]);if(z<0.01)continue;let S=(L[1]-O[1])*0.09/z,Z1=(O[0]-L[0])*0.09/z,a=Math.ceil(z/3);for(let r=0;r<a;r++){let f=r/a,d=(r+1)/a;for(let b of[t(f,-1),t(d,-1),t(d,1),t(f,-1),t(d,1),t(f,1)])F.push(...b)}}B.geometry.dispose(),B.geometry=new F2.BufferGeometry,B.geometry.setAttribute("position",new F2.Float32BufferAttribute(F,3));let j=[];for(let[E,A,O,L]of D)for(let[z,S]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let Z1=E+z*O-S*L,a=A+z*L+S*O;j.push(Z1,K.height(Z1,a)+0.53,a)}W.geometry.dispose(),W.geometry=new F2.BufferGeometry,W.geometry.setAttribute("position",new F2.Float32BufferAttribute(j,3)),H()}return{roads:U,sports:B,guide:W,setWide(M){Q=M,G?.setWide(M)}}}import*as n1 from"three";function P7($,K,X,H,U){let J=document.createElement("canvas");J.width=J.height=$*2;let G=J.getContext("2d");if(!G)return"none";G.scale(2,2),G.lineCap="round";let Q=X==="rain"||X==="mixed"||X==="hail",N=Q?K?14800:10500:K?22500:16500,B=Math.round($*$*H/N),W=Math.ceil(Math.sqrt(B)),Y=Math.ceil(B/W);for(let M=0;M<B;M++){let V=(M%W+0.09+Math.random()*0.82)*$/W,D=(Math.floor(M/W)+0.12+Math.random()*0.7)*$/Y,_=0.65+Math.random()*0.35;if(G.globalAlpha=_,G.beginPath(),X==="rain"||Q&&M%3!==0){let F=(K?10:6)*_;G.moveTo(V,D),G.lineTo(V+F*0.16,D+F),G.lineWidth=K?1.1:0.9,G.strokeStyle=K?"#eaf3f986":U?"#bdd6e85c":"#cbdce672",G.stroke()}else G.arc(V,D,(X==="grains"||X==="hail"?1.1:K?1.9:1.25)*_,0,2*Math.PI),G.fillStyle=K?"#fffef0ec":"#dfecf5bb",G.fill()}return"url("+J.toDataURL()+")"}function t0($,K){let X=$.querySelector(".sky-wash"),H=matchMedia("(prefers-reduced-motion: reduce)"),U=new Map,J="clear",G=!1,Q=!1,N=!0;function B(){let{particles:W,rain:Y,snow:M}=w8[J],V=N&&!G&&!document.hidden&&!H.matches&&W&&$.isConnected;if(V){let D=J+(Q?"-night":"");if(K.dataset.tile!==D){if(!U.has(D))U.set(D,[331,463].map((j,E)=>P7(j,E===1,W,(W==="rain"?0.75:0.45)+3.6*Math.max(Y*Y,M*M),Q)));let[_,F]=U.get(D);K.style.setProperty("--far-particles",_),K.style.setProperty("--near-particles",F),K.dataset.tile=D,K.dataset.weather=["rain","hail"].includes(W)?"rain":"snow",K.dataset.heavy=String(M>0.8)}}K.hidden=!V}return document.addEventListener("visibilitychange",B),H.addEventListener("change",B),{update(W,Y,M,V){J=W,Q=Y<0.35,N=V,X.hidden=!V;let D=w8[W],_=D.cloud>0.3||D.haze>0.7||D.snow>0.15||D.rain>0.25;X.dataset.tone=Q?"night":M<-1.5&&!_?"blue":M<8&&!_?"dusk":D.snow>0.15?"snow":D.haze>0.7?"fog":D.rain>0.25?"rain":D.cloud>0.3?"cloud":"clear",B()},suspend(){G=!0,B()},resume(){G=!1,B()}}}var y2=n1.MathUtils.smoothstep,L7={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},O7=new n1.Vector3;function e0($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let K=Date.parse($+"T12:00:00Z");return Number.isFinite(K)&&new Date(K).toISOString().slice(0,10)===$}function $5($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var n8=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function R7($){let K=m3($),{alt:X}=$,H=1+0.6*(1-y2(X,2,12))*(1-y2(-X,1.5,7));if(H>1){for(let M of["sky","ground"])K[M]=K[M].map((V)=>V*H);K.beam=K.beam.map((M)=>M*(1+(H-1)*0.5))}let U=y2(X,3,14);if(U<=0)return K;let J=m3({...$,alt:Math.max(X,55),daylight:1}),G=n8(K.beam),Q=n8(J.beam);if(G>0.0001&&Q>0.0001)K.beam=K.beam.map((M,V)=>M+(J.beam[V]*G/Q-M)*0.85*U);let N=(M)=>n8(M.beam)*Math.max(0,Math.sin(X*Math.PI/180))+n8(M.sky),B=Math.max(0,Math.sin(55*Math.PI/180)),W=n8(J.beam)*B+n8(J.sky),Y=1+(Math.min(1.25,Math.max(1,Math.sqrt(W/Math.max(0.05,N(K)))))-1)*U;for(let M of["beam","sky","ground"])K[M]=K[M].map((V)=>V*Y);return K}function Z5($,K,X,H,U,J,G,Q,N){let B=t0(Q("view"),Q("precipitation")),W=V3(),Y=W.date,M=W.minutes,V="clear",D=!0,_=!0,F=!0,j=null,E,A=null,O=0,L=!0,z=0,S=null,Z1=!1,a="campus-weather-beijing-v2";try{let u=JSON.parse(localStorage.getItem(a));if(u)S=n3(u)}catch{}let t=39.992,r=116.304,f="",d,b,T="",X1=-1,e=new n1.Color,B1=new n1.Color(2898514),G1=new n1.Color(15197654),I=new n1.Color(11197178),k=new n1.Color(14411241),y=new n1.Color(13547952),s=()=>Math.min(Q2().shadowSize,K.capabilities.maxTextureSize),l=s(),Q1=new n1.WebGLRenderTarget(l,l,{minFilter:n1.NearestFilter,magFilter:n1.NearestFilter,generateMipmaps:!1}),N1=new n1.OrthographicCamera;N1.layers.set(2);let K1=new n1.MeshDepthMaterial({depthPacking:n1.RGBADepthPacking,side:n1.DoubleSide}),P=k0(K,T1,K1);g2(()=>{F=!0,J()});let w=new n1.Color(16777215),n=new n1.Vector3(760,0,-900),i=new n1.DataTexture(new Uint8Array([255,255,255,255]),1,1);i.needsUpdate=!0;let L1=Q("view").querySelector(".sky-wash"),z1,I1=[],J1=[],H1="",M1,_1=new n1.Vector3;for(let u of[H.bounds[0],H.bounds[2]])for(let P1 of[H.bounds[1],H.bounds[3]])for(let k1 of[-20,150])I1.push(new n1.Vector3(u,k1,P1));T1.envShadow.value=Q1.texture,T1.envMapSize.value=l,g2(()=>{let u=s();if(u===Q1.width)return;Q1.setSize(u,u),T1.envMapSize.value=u,F=!0,J()});let D1=null;function h1(){D1??=B8.then(()=>w2("art/environment/lamps.webp")).then((u)=>{u.format=n1.RedFormat,T1.envLampMap.value=u,J()},(u)=>{D1=null,console.warn("Lamp map",u)})}let[d1,u1,q,g]=H.bounds;T1.envLampBounds.value.set(d1,u1,q-d1,g-u1);let c=new n1.BufferGeometry;c.setAttribute("position",new n1.Float32BufferAttribute(H.lamps.flatMap(([u,P1])=>[u,U(u,P1)+5.2,P1]),3));let h=new n1.Points(c,new n1.ShaderMaterial({uniforms:T1,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.5+projectionMatrix[1][1]*220.,2.5,9.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.72,.44),vec3(1.,.94,.79),core),envDark*(1.-.72*smoothstep(350.,1800.,envSpan))*(.70*core+.26*glow));}"}));$.add(h);function x(){b=l3(Y,M,t,r);let u=Y+" "+t.toFixed(3)+" "+r.toFixed(3);if(u!==f)f=u,d=J5(Y,t,r),Q("env-transit").textContent="太阳正午 "+g8(d[2])+"　高度 "+l3(Y,d[2],t,r).apparent.toFixed(1)+"°";let P1=b.apparent,k1=y2(P1,-8,5),y1=1-y2(P1,1,29),o1=w8[V],g1=A??o1.cloud,b1=o1.rain,K2=o1.snow,l1=o1.haze;if(j){let $2=y2(performance.now()-j.start,0,6000);if(g1=n1.MathUtils.lerp(j.from.x,g1,$2),b1=n1.MathUtils.lerp(j.from.y,b1,$2),K2=n1.MathUtils.lerp(j.from.z,K2,$2),l1=n1.MathUtils.lerp(j.from.w,l1,$2),clearTimeout(E),$2<1&&N()&&!document.hidden)E=setTimeout(x,450);else j=null}if(L&&Number.isFinite(S?.bearing)&&Number.isFinite(S.wind)){let $2=S.bearing*Math.PI/180;T1.envWind.value.set(-Math.sin($2),Math.cos($2),S.wind)}else T1.envWind.value.set(0.86,0.51,2.5);let G2=y2(P1,4,35),X2=(Date.parse(Y+"T12:00Z")-Date.parse(Y.slice(0,4)+"-01-01T12:00Z"))/86400000+1,I2=X2>=355||X2<=46;T1.envIce.value=Number(I2||!L&&V==="heavySnow");let P2=R7({alt:P1,cloud:g1,rain:b1,snow:K2,haze:l1,day:X2,twilight:k1,daylight:G2});T1.envSun.value.fromArray(b.direction),T1.envBeam.value.fromArray(P2.beam),T1.envSky.value.fromArray(P2.sky),T1.envGround.value.fromArray(P2.ground);let V2=y2(P1,-6,-1.5)*(1-y2(P1,2,9))*(1-g1*0.82)*(1-l1*0.6);if(T1.envSky.value.x+=0.045*V2,T1.envSky.value.y+=0.012*V2,T1.envDark.value=1-y2(P1,-6,-0.5),T1.envDark.value>0.01)h1();let b2=1-y2(P1,-9,-2);if(b2>0)for(let[$2,W8]of[["envSky",[0.6,0.62,0.66]],["envGround",[0.58,0.58,0.6]]])T1[$2].value.set(...T1[$2].value.toArray().map((F8,_8)=>F8*(1-(1-W8[_8])*b2)));B.update(V,k1,P1,_),Q("view").parentElement.classList.toggle("night-ui",_&&P1<-1.5),T1.envWeather.value.set(g1,b1,K2,l1);let A2=(Date.parse(Y+"T12:00Z")-Date.parse(Y.slice(0,4)+"-01-01T12:00Z"))/86400000+1,$8=y2(A2,68,114)*(1-y2(A2,285,325)),e1=y2(A2,64,90)*(1-y2(A2,99,135)),V8=y2(A2,245,295)*(1-y2(A2,306,331));T1.envPhenology.value.set($8,e1,V8,1-$8),X.season($8,A2),e.copy(B1).lerp(I,k1).lerp(y,V2*0.53).lerp(k,g1*0.8*k1),$.background=_?e:G1,T1.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),h.visible=_&&T1.envDark.value>0.04,Q("env-date-value").textContent=Y,Q("env-time-value").textContent=g8(M),Q("env-date").value=Y,Q("env-time").value=g8(M),Q("env-slider").value=M,Q("env-weather").value=L?"auto":V;for(let $2 of document.querySelectorAll("#env-weather-chips button"))$2.setAttribute("aria-pressed",String($2.dataset.value===(L?"auto":V)));Q("env-slider").style.setProperty("--progress",M/1439*100+"%"),Q("env-live").setAttribute("aria-pressed",String(D)),Q("env-sun").textContent="太阳高度 "+b.apparent.toFixed(1)+"°　方位 "+b.azimuth.toFixed(1)+"°",Q("env-events").textContent="日出 "+g8(d[0])+"　日落 "+g8(d[1]),Q("env-shadow-length").textContent=P1>0?"平地上 10 米立杆影长约 "+(10/Math.tan(P1*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let j2=_?Math.min(1,0.6+0.4*k1):1;if(X1!==j2)X1=j2,$.traverse(($2)=>{if($2.material?.isMeshBasicMaterial)$2.material.userData.dayColor??=$2.material.color.clone(),$2.material.color.copy($2.material.userData.dayColor).multiplyScalar(j2**2)});let d2=[Y,M,Math.round(r*10),Math.round(t*10),$8,_].join("/");F=F||d2!==T,T=d2,J()}function V1(){let u=_&&b.apparent>0;T1.envShadowOn.value=u?1:0;let P1=_&&Q2().ambientOcclusion&&J1.length>0;if(!P1)T1.envAO.value=0;if(!F||!u&&!P1)return;if(F=!1,P1)P.render($,J1,1024),T1.envAO.value=1;if(!u)return;_1.copy(T1.envSun.value),N1.position.copy(n).addScaledVector(T1.envSun.value,6200),N1.lookAt(n),N1.updateMatrixWorld();let k1=new n1.Box3().setFromPoints((J1.length?J1:I1).map((K2)=>K2.clone().applyMatrix4(N1.matrixWorldInverse)));Object.assign(N1,{left:k1.min.x-2,right:k1.max.x+2,top:k1.max.y+2,bottom:k1.min.y-2,near:Math.max(0.1,-k1.max.z-5),far:-k1.min.z+5}),N1.updateProjectionMatrix(),T1.envShadowMatrix.value.multiplyMatrices(N1.projectionMatrix,N1.matrixWorldInverse),T1.envShadowTexel.value=(N1.right-N1.left)/Q1.width;let{background:y1,overrideMaterial:o1}=$,g1=K.getRenderTarget();$.background=w,$.overrideMaterial=K1;let b1=X.group;if(b1)b1.visible=!1;if(K.setRenderTarget(Q1),K.render($,N1),b1)b1.visible=!0;$.overrideMaterial=o1,T1.envShadow.value=i,X.renderShadow?.(K,$,N1),T1.envShadow.value=Q1.texture,K.setRenderTarget(g1),$.background=y1}function E1(){clearTimeout(E),j=null,O++,Z1=!1,A=null,Q("env-report").replaceChildren(),Q("weather-details").hidden=!0}function A1(){D=!1,x(),G()}Q("env-date").onchange=(u)=>{if(e0(u.target.value))Y=u.target.value;A1()},Q("env-time").onchange=(u)=>{let P1=$5(u.target.value);if(P1!==null)M=P1;A1()},Q("env-slider").oninput=(u)=>{M=Number(u.target.value),A1()},Q("env-weather").onchange=(u)=>{if(E1(),L=u.target.value==="auto",L)z=0,C1();else V=u.target.value;x(),G()},Q("env-presets").onchange=(u)=>{if(u.target.value)Y=Y.slice(0,4)+"-"+L7[u.target.value],u.target.value="",A1()},Q("env-live").onclick=()=>{if(D=!D,D)({date:Y,minutes:M}=V3());x(),G()},Q("env-noon").onclick=()=>{M=d[2],A1()},Q("env-night").onclick=()=>{M=1260,A1()};function O1(u=""){let P1=Q("env-report");if(!S){P1.textContent=u;return}V=S.key,A=S.cloud,Q("weather-readings").replaceChildren(...S.measurements.flatMap(([o1,g1,b1])=>{let K2=document.createElement("dt"),l1=document.createElement("dd");return K2.textContent=o1,l1.textContent=g1+b1,[K2,l1]})),Q("weather-details").hidden=!1;let y1=document.createElement("a");y1.href="https://open-meteo.com/en/docs",y1.target="_blank",y1.rel="noreferrer",y1.textContent="Open-Meteo",P1.replaceChildren(y1," · 校园网格 "+S.time.replace("T"," ")+" · "+S.label+" · "+S.temperature+" °C"+(u?" · "+u:""))}async function C1(){if(!L||!N()||document.hidden||Z1||Date.now()<z)return;Z1=!0;let u=++O;O1(S?"更新中":"正在读取校园网格天气…");try{let P1=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),k1=await fetch("https://api.open-meteo.com/v1/forecast?"+P1,{signal:AbortSignal.timeout(9000)});if(!k1.ok)throw Error("weather");let{current:y1}=await k1.json();if(u!==O)return;let o1=n3(y1);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(o1.key!==V||Math.abs(o1.cloud-(A??w8[V].cloud))>0.03))j={from:T1.envWeather.value.clone(),start:performance.now()};S=o1;try{localStorage.setItem(a,JSON.stringify(y1))}catch{}z=Date.now()+900000,O1(),x()}catch{if(u!==O)return;z=Date.now()+120000,O1(S?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(u===O)Z1=!1}}Q("env-grid").onclick=()=>{E1(),L=!0,z=0,C1(),x(),G()};let Y1=Q("env-button"),R1=Q("env-panel");function p1(u){O3(R1,Y1,u)}Y1.onclick=()=>p1(Y1.getAttribute("aria-expanded")!=="true"),Y1.addEventListener("keydown",(u)=>{if(u.key==="Escape")p1(!1)}),Q("view").parentElement.addEventListener("pointerdown",(u)=>{if(!R1.hidden&&!R1.contains(u.target)&&!Y1.contains(u.target)&&!(L3()&&u.target.closest("#orbit-canvas,#pins"))&&!u.target.closest(".zoom,.orientation"))p1(!1)}),R1.addEventListener("keydown",(u)=>{if(u.key==="Escape")p1(!1),Y1.focus()});let x1=()=>{if(!N()||document.hidden)return;if(C1(),!D)return;let u=V3();if(u.date!==Y||u.minutes!==M)({date:Y,minutes:M}=u),x()};return setInterval(x1,1e4),document.addEventListener("visibilitychange",x1),x(),{renderShadow:V1,suspend(){B.suspend(),clearTimeout(E),j=null},resume(){B.resume()},invalidate(){F=!0,X1=-1,x()},focus(u,P1){if(L1.dataset.tone==="dusk"){let P2=Math.atan2(P1.position.x-u.x,P1.position.z-u.z),V2=Math.cos(P2)*T1.envSun.value.x-Math.sin(P2)*T1.envSun.value.z,b2=Math.round(50+V2*64);if(b2!==z1)z1=b2,L1.style.setProperty("--sun-side",b2+"%")}let k1=(P1.right-P1.left)/P1.zoom,y1=(P1.top-P1.bottom)/P1.zoom;T1.envSpan.value=y1;let o1=1/Math.max(0.33,(P1.position.y-u.y)/P1.position.distanceTo(u)),g1=Math.max(k1,y1*o1)+Math.min(1100,150/Math.max(0.07,T1.envSun.value.y)),b1=[320,640,1280].find((P2)=>P2>=g1),K2=b1?Math.round(u.x/(b1*0.75))*b1*0.75:0,l1=b1?Math.round(u.z/(b1*0.75))*b1*0.75:0,G2=[b1,K2,l1].join("/");if(G2!==H1){if(H1=G2,F=!0,J1.length=0,b1)for(let P2 of[-b1,b1])for(let V2 of[-b1,b1])for(let b2 of[-20,150])J1.push(new n1.Vector3(K2+P2,b2,l1+V2))}T1.envFocus.value.copy(u),T1.envEye.value.copy(O7.subVectors(u,P1.position).normalize());let X2=39.992-u.z/111034.48,I2=116.304+u.x/85403.82;if(Math.max(Math.abs(X2-t),Math.abs(I2-r))>=0.0001)t=X2,r=I2,x(),clearTimeout(M1),M1=setTimeout(()=>{if(_&&b.apparent>0&&_1.angleTo(T1.envSun.value)>0.0004)F=!0,J()},180)},physical(u){_=u,T1.envPhysical.value=Number(u),F=!0,x()},write(u){if(!D)u.set("date",Y),u.set("time",g8(M));if(!L)u.set("weather",V);if(!L&&A!==null)u.set("cloud",A)},restore(u){let P1=L;E1();let k1=Number(u.get("cloud"));if(u.has("cloud")&&Number.isFinite(k1)&&k1>=0&&k1<=1)A=k1;let y1=$5(u.get("time")),o1=e0(u.get("date"))?u.get("date"):null;if(D=y1===null&&!o1,{date:Y,minutes:M}=V3(),o1)Y=o1;if(y1!==null)M=y1;if(L=!Object.hasOwn(w8,u.get("weather")),V=L?S?.key||"clear":u.get("weather"),L){if(A=S?.cloud??null,!P1)z=0;O1(S?"":Date.now()<z?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),C1()}x()}}}import*as c1 from"three";import*as o3 from"three";var K5=new Map;function R3($){let K=K5.get($);if(!K||K.retryAt&&Date.now()>=K.retryAt)K={retryAt:0},K.promise=w2("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((X)=>{return X.anisotropy=8,X}).catch((X)=>{throw K.retryAt=Date.now()+30000,X}),K5.set($,K);return K.promise}var s3={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function X5(){T1.envTier.value=Q2().surfaceDetail?A8.indexOf(J2.tier):0}X5();g2(X5);function Y5($=Q2()){let K=$.textureSize>=1024;return{albedo:K?"materials-1k":"materials-preview",normal:K?"materials-normal-1k":null}}var C7=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],q7=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],Q5={materialInfo:{value:C7.map(($)=>new o3.Vector4(...$))},materialMean:{value:q7.map(($)=>new o3.Vector4(...$))}},M5=`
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
  if(paletteDetail>.5 && relief>.01){
    vec3 bump=textureGrad(paletteNormal,atlasUV,dx,dy).rgb;
    vec2 slope=(bump.xy*2.-1.)*relief;
    m.normal=normalize(n+tangent*slope.x-bitangent*slope.y);
    m.rough=mix(m.rough,bump.z,detail);
  }
  return m;
}
`;import*as f1 from"three";async function i3($="art/3d/"){let K=(P,w)=>D2($+P,{read:w,fetcher:f2}),X=new f1.TextureLoader,H=["geography","sinolc"].map((P)=>l8($+P+"-first.webp")||$+P+".webp"),U=(P)=>t2((w)=>w2(P,w?{cache:"reload"}:void 0)),[J,G,Q,N,B,W,Y]=await Promise.all([K("geography.json","json"),D2(c3($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:f2}),...H.map(U),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((P)=>U($+P))]),M=new f1.DataTexture(new Uint8Array([0,0,0,255]),1,1);M.needsUpdate=!0;let V=()=>{},D=new Set;function _(P,w,n=!1){if(D.has(P))return;D.add(P),X.load($+w,(i)=>{if(i.flipY=!1,i.generateMipmaps=!1,i.minFilter=f1.NearestFilter,i.magFilter=f1.NearestFilter,n)i.format=f1.RedFormat;i.needsUpdate=!0,d[P].value=i,V()},void 0,()=>D.delete(P))}let F=new Int16Array(G);if(F.length!==J.cols*J.rows)throw Error("Terrain dimensions");for(let P=1;P<J.cols;P++)F[P]+=F[P-1];for(let P=1,w=J.cols;P<J.rows;P++)for(let n=0;n<J.cols;n++,w++)F[w]+=F[w-J.cols]+(n?F[w-1]-F[w-J.cols-1]:0);let[j,E,A,O]=J.bounds,L=J.step;function z(P,w){let n=f1.MathUtils.clamp((P-j)/L,0,J.cols-1.00001),i=f1.MathUtils.clamp((w-E)/L,0,J.rows-1.00001),L1=Math.floor(n),z1=Math.floor(i),I1=z1*J.cols+L1,J1=n-L1,H1=i-z1;if(J1+H1<=1)return(F[I1]+(F[I1+1]-F[I1])*J1+(F[I1+J.cols]-F[I1])*H1)/100;let M1=I1+J.cols+1;return(F[M1]+(F[M1-1]-F[M1])*(1-J1)+(F[M1-J.cols]-F[M1])*(1-H1))/100}let S=new Float32Array(F.length*3);for(let P=0;P<J.rows;P++)for(let w=0;w<J.cols;w++){let n=P*J.cols+w;S[3*n]=j+L*w,S[3*n+1]=F[n]/100,S[3*n+2]=E+L*P}let Z1=new f1.BufferAttribute(S,3),a=new Int16Array(F.length*3);for(let P=0;P<J.rows;P++)for(let w=0;w<J.cols;w++){let n=P*J.cols+w,i=w>0?n-1:n,L1=w<J.cols-1?n+1:n,z1=P>0?n-J.cols:n,I1=P<J.rows-1?n+J.cols:n,J1=(F[i]-F[L1])/(100*L*(L1-i||1)),H1=(F[z1]-F[I1])/(100*L*((I1-z1)/J.cols||1)),M1=Math.hypot(J1,1,H1);a[3*n]=Math.round(J1/M1*32767),a[3*n+1]=Math.round(32767/M1),a[3*n+2]=Math.round(H1/M1*32767)}let t=new f1.BufferAttribute(a,3,!0);for(let P of[N,B,W,Y])P.format=f1.RedFormat;for(let P of[Q,N,B,W,Y])P.flipY=!1,P.generateMipmaps=!1,P.minFilter=f1.NearestFilter,P.magFilter=f1.NearestFilter,P.needsUpdate=!0;if(H.some((P)=>P.includes("-first.webp")))k8.then(()=>Promise.all(["geography","sinolc"].map((P)=>U($+P+".webp")))).then(([P,w])=>{w.format=f1.RedFormat;for(let n of[P,w])n.flipY=!1,n.generateMipmaps=!1,n.minFilter=f1.NearestFilter,n.magFilter=f1.NearestFilter,n.needsUpdate=!0;d.cover.value.dispose(),d.sino.value.dispose(),d.cover.value=P,d.sino.value=w,V()},(P)=>console.warn("Full class rasters",$,P));let r=!1,f=!1,d={...T1,lawnField:{value:M},lawnReady:{value:0},sportCover:{value:Y},sportGrain:{value:M},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:M},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new f1.Vector3(1,1,1))},sceneClass:{value:W},sino:{value:N},evidence:{value:B},compareWater:{value:!1},satellite:{value:M},baseline:{value:0},outlines:{value:!0},cover:{value:Q},chm:{value:M},bounds:{value:new f1.Vector4(j,E,A-j,O-E)},base:{value:J.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1}},b=$==="art/tsinghua/"?{REGIONAL:1}:{},T=new f1.ShaderMaterial({uniforms:d,defines:b,vertexShader:`
    uniform vec4 bounds;varying vec3 ground,smoothNormal;varying vec2 mapUV;
    void main(){ground=position;smoothNormal=normal;mapUV=(position.xz-bounds.xy)/bounds.zw;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    ${k2}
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
        lit=surfaceLight(tint,ground,n,openWater?0.:r>0.?.2:.78,openWater?1.:.65,1.,openWater?.92:r==1.?.90:.80,openWater?0.:.02);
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
    }`}),X1=new f1.Group,e=72,B1=[],G1=new Uint32Array((J.cols-1)*(J.rows-1)*6),I=0,k=new f1.BufferAttribute(G1,1);for(let P=0;P<J.rows-1;P+=e)for(let w=0;w<J.cols-1;w+=e){let n=Math.min(w+e,J.cols-1),i=Math.min(P+e,J.rows-1),L1=I,z1=1/0,I1=-1/0;for(let M1=P;M1<=i;M1++)for(let _1=w;_1<=n;_1++){let D1=M1*J.cols+_1;if(z1=Math.min(z1,F[D1]),I1=Math.max(I1,F[D1]),M1===i||_1===n)continue;G1[I++]=D1,G1[I++]=D1+J.cols,G1[I++]=D1+1,G1[I++]=D1+J.cols,G1[I++]=D1+J.cols+1,G1[I++]=D1+1}let J1=new f1.BufferGeometry;J1.setAttribute("position",Z1),J1.setAttribute("normal",t),J1.setIndex(k),J1.setDrawRange(L1,I-L1),J1.boundingBox=new f1.Box3(new f1.Vector3(j+w*L,z1/100,E+P*L),new f1.Vector3(j+n*L,I1/100,E+i*L)),J1.boundingSphere=J1.boundingBox.getBoundingSphere(new f1.Sphere);let H1=new f1.Mesh(J1,T);B1.push(H1),X1.add(H1)}let y=new f1.ShaderMaterial({uniforms:d,defines:{...b,SOLID:1},vertexShader:T.vertexShader,fragmentShader:T.fragmentShader}),s=[];for(let P=0;P<J.rows-1;P+=e)for(let w=0;w<J.cols-1;w+=e)s.push([w,P,Math.min(w+e,J.cols-1),Math.min(P+e,J.rows-1)]);B8.then(()=>T7(Q.image)).then((P)=>{if(!P)return;let w=s.map(([i,L1,z1,I1])=>{let J1=Math.max(0,Math.floor(i/(J.cols-1)*P.width)-1),H1=Math.min(P.width-1,Math.ceil(z1/(J.cols-1)*P.width)+1),M1=Math.max(0,Math.floor(L1/(J.rows-1)*P.height)-1),_1=Math.min(P.height-1,Math.ceil(I1/(J.rows-1)*P.height)+1);for(let D1=M1>>4;D1<=_1>>4;D1++)for(let h1=J1>>4;h1<=H1>>4;h1++)if(!P.full[D1*P.cols+h1])return!1;return!0});if(!w.some(Boolean))return;let n=new f1.Mesh(new f1.BufferGeometry,y);n.geometry.setAttribute("position",new f1.Float32BufferAttribute(new Float32Array(9),3)),n.geometry.setAttribute("normal",new f1.Float32BufferAttribute(new Float32Array(9),3)),n.frustumCulled=!1,I8(n,()=>{n.geometry.dispose(),B1.forEach((i,L1)=>{if(w[L1])i.material=y}),V()})}).catch((P)=>console.warn("Ground coverage",P));let l=new f1.BufferGeometry;l.setAttribute("position",Z1),l.setAttribute("normal",t),l.setIndex(k),l.boundingBox=B1.reduce((P,w)=>P.union(w.geometry.boundingBox),new f1.Box3),l.boundingSphere=l.boundingBox.getBoundingSphere(new f1.Sphere);let Q1=new f1.Mesh(l,T);Q1.visible=!1,X1.add(Q1);let N1=new Map;function K1(P){if(N1.has(P))return N1.get(P);let w=Math.ceil((J.cols-1)/P),n=Math.ceil((J.rows-1)/P),i=new Uint32Array(w*n*6),L1=0;for(let I1=0;I1<J.rows-1;I1+=P)for(let J1=0;J1<J.cols-1;J1+=P){let H1=Math.min(J1+P,J.cols-1),M1=Math.min(I1+P,J.rows-1),_1=I1*J.cols+J1,D1=I1*J.cols+H1,h1=M1*J.cols+J1,d1=M1*J.cols+H1;i[L1++]=_1,i[L1++]=h1,i[L1++]=D1,i[L1++]=h1,i[L1++]=d1,i[L1++]=D1}let z1=new f1.BufferAttribute(i.subarray(0,L1),1);return N1.set(P,z1),z1}return{mesh:X1,height:z,info:J,thematic:d,merge(P,w=1){let n=w===!0?2:w||1,i=n>1?K1(n):k;if(l.index!==i)l.setIndex(i);if(Q1.visible===P)return;Q1.visible=P;for(let L1 of B1)L1.visible=!P},detail(P,w,n){if(P<0.6&&!f)f=!0,t2(()=>w2($+"lawn-field.webp",{priority:"low"})).then((i)=>{i.format=f1.RedFormat,i.generateMipmaps=!1,i.minFilter=f1.LinearFilter,i.magFilter=f1.LinearFilter,i.needsUpdate=!0,d.lawnField.value=i,d.lawnReady.value=1,V()}).catch(()=>{f=!1});if(P>=0.16||d.sportReady.value||r)return;if(!J.sportsBounds?.some(([i,L1,z1,I1])=>w.x+n>=i&&w.x-n<=z1&&w.z+n>=L1&&w.z-n<=I1))return;r=!0,R3("athletics-grain").then((i)=>{d.sportGrain.value=i,d.sportReady.value=1,V()}).catch(()=>{}).finally(()=>{r=!1})},onChange(P){V=P},set(P,w){if(P==="baseline"&&w===1)_("satellite","sentinel-rgb.webp");if(P==="canopyHeights"&&w)_("chm","canopy.png",!0);if((P==="contours"||P==="districtView")&&w)_("districtTex","districts.png");d[P].value=w}}}async function T7($){let K=$?.width,X=$?.height;if(!K||!X||typeof OffscreenCanvas!=="function")return null;let H=Math.ceil(K/16),U=Math.ceil(X/16),J=new Uint8Array(H*U).fill(1),G=128,Q=new OffscreenCanvas(K,G),N=Q.getContext("2d",{willReadFrequently:!0});if(!N)return null;for(let B=0;B<X;B+=G){let W=Math.min(G,X-B);N.clearRect(0,0,K,G),N.drawImage($,0,B,K,W,0,0,K,W);let Y=N.getImageData(0,0,K,W).data;for(let M=0;M<W;M++){let V=(B+M>>4)*H,D=M*K*4;for(let _=0;_<K;_++)if(Y[D+_*4+3]<1)J[V+(_>>4)]=0}await new Promise((M)=>setTimeout(M,0))}return{width:K,height:X,cols:H,full:J}}import*as B2 from"three";function B5($,K){let{band:X,stroke:H,crossing:U,polygon:J,guideArrow:G}=K;for(let Q of $){let F=function(E,A,O){if(!_.has(E))_.set(E,{type:A,points:[]});_.get(E).points.push(O)},j=function(E=new Set){for(let[A,O]of _)if(!E.has(A)){if(O.points.length>=2)H(O.type,O.points);_.delete(A)}},N=Q.sections,B=Q.axis==="x",W=Q.name==="成府路",Y=(E,A)=>B?[E,A]:[A,E],M=(E)=>Q.openings.some(([A,O])=>E>=A&&E<=O),V=(E,A,O)=>{let[L,z,S,Z1,a]=E;return Y(L,A<0?z+(S-z)*O:Z1+(a-Z1)*O)};for(let E of Q.links){let A=E.kind==="footway",O=E.kind==="cycleway";K.link(E.points,A?2.2:O?3.3:E.kind==="service"?4.2:6,A?"#b9b2a2":O?"#93958d":"#777a76",A?2:1)}let D=(E,A)=>Q.shoulderOpenings[E].some(([O,L])=>A>=O&&A<=L),_=new Map;for(let E=0;E<N.length;E++){let a=function(t,r,f){Z1.add(t),F(t,r,f)},[A,O,L,z,S]=N[E];if(E){let[t,r,f,d,b]=N[E-1],T=(A+t)/2,X1=(e,B1,G1,I,k,y,s)=>X(Y(t,e),Y(t,B1),Y(A,G1),Y(A,I),k,y,s);X1(r,b,S,O,"#757775",0.09,1);{if(!M(T)&&(d-f>0.45||z-L>0.45))X1(f,d,z,L,W?"#b5b2a5":"#9caa82",0.115,W?2:1);if(!B&&!D(1,T)){let e=(B1)=>B1<135?1.15+0.8*Math.max(0,(B1+460)/595):2.1;X1(b,b+e(t),S+e(A),S,"#b8ad9c",0.074,2)}else if(W)for(let e of[-1,1]){if(D(e<0?0:1,T))continue;let B1=e<0?r:b,G1=e<0?O:S;X1(B1,B1+e*1.5,G1+e*1.5,G1,"#a4a58a",0.092,1),X1(B1+e*1.5,B1+e*4.7,G1+e*4.7,G1+e*1.5,"#999a93",0.087,1)}}}if(M(A)){j();continue}let Z1=new Set;if(z-L<0.45)a("center","opposing",Y(A,(z+L)/2));for(let t of[-1,1]){let r=t<0?O:S;if(!D(t<0?0:1,A))a("edge"+t,"edge",Y(A,r-t*0.28));if(Q.dividedRuns.some(([d,b,T])=>d===t&&A>=b&&A<=T)){let d=Q.dividedLanes;for(let b=1;b<d;b++)a(t+"lane"+b,"lane",V(N[E],t,b/d))}else if(B)a("cycle"+t,"edge",Y(A,r-t*2.65));if(E%22===12){let d=(B?1:-1)*t;G(V(N[E],t,0.5),B?[d,0]:[0,d])}}j(Z1)}j();for(let E of Q.crossingStations){let A=N.findIndex((a)=>a[0]>=E);if(A<=0)continue;let O=N[A-1],L=N[A],z=(E-O[0])/(L[0]-O[0]),S=(a)=>O[a]+z*(L[a]-O[a]),Z1=S(3)-S(2)>1?[[S(1),S(2)],[S(3),S(4)]]:[[S(1),S(4)]];for(let[a,t]of Z1)U([Y(E,a+0.25),Y(E,t-0.25)],4);for(let a of[-1,1]){let t=(B?1:-1)*a,r=E-t*4.1,f=a<0?S(1):S(3),d=a<0?S(2):S(4);H("stop",[Y(r,f+0.25),Y(r,d-0.25)])}}if(!B){let E=N.find((S)=>S[0]>=144),A=N.find((S)=>S[0]>=168),O=(E[2]+E[3])/2,L=(A[2]+A[3])/2,z=(S)=>Y(E[0]+(A[0]-E[0])*S,O+(L-O)*S);for(let S=1;S<11;S++){let Z1=S/11,[a,t]=z(Z1),r=Z1*1.75;J([[a-r,t+0.85],[a+r,t-0.85],[a+r,t-0.55],[a-r,t+1.15]],"#e2decd",0.158)}}}}function H5($,K){let{stroke:X,polygon:H,profile:U,atDistance:J,flat:G,quad:Q,beam:N}=K;for(let B of $.edges)X("seam",B);for(let B of $.observedEdges)X("curbJoint",B);for(let B of $.parking)H(B.ring,"#96948b",0.074);for(let B of $.bikes)H(B.ring,"#b2aa9b",0.074);for(let B of $.parking)for(let W of B.rows)X("parking",W);for(let B of $.bikes)for(let[W,Y]of B.rows){let M=G(...W,0.73),V=G(...Y,0.73);N(G(...W,0.07),M,0.052,"#827e72"),N(M,V,0.052,"#a29e92"),N(V,G(...Y,0.07),0.052,"#827e72")}for(let B of $.stairs){let W=U(B.points,1.25),Y=W.at(-1).d,M=B.count||Math.max(2,Math.round(Y/0.43)),V=(F,j)=>[-1,1].map((E)=>G(F.x+E*F.nx*B.width/2,F.z+E*F.nz*B.width/2,j)),D=V(W[0],0.085),_;for(let F=1;F<=M;F++){let j=V(J(W,F*Y/M),0.085),E=Math.max(...[...D,...j].map((O)=>O[1])),A=([O,,L],z)=>[O,z,L];if(Q(A(D[0],E),A(D[1],E),A(j[1],E),A(j[0],E),F%2?"#b1aa97":"#b9b19e"),_!==void 0)Q(A(D[0],_),A(D[1],_),A(D[1],E),A(D[0],E),"#948d7c");_=E,D=j}}for(let B of $.fixtures){let[W,Y]=B.p;if(B.type==="bollard"){N(G(W,Y,0.04),G(W,Y,0.85),0.18,"#787971");continue}let[M,V]=B.dir,D=(_,F,j)=>G(W+_*M-F*V,Y+_*V+F*M,j);if(N(D(-1.4,0,0),D(-1.4,0,2.4),0.08,"#827f73"),N(D(-1.4,0,1.8),D(-1.4,0,2.35),0.34,"#78968c"),B.bench)N(D(-0.8,0,0.48),D(0.8,0,0.48),0.31,"#928978");if(B.shelter){for(let _ of[-1.6,1.6])N(D(_,0.5,0),D(_,0.5,2.35),0.09,"#83887f");Q(D(-2,-0.8,2.38),D(2,-0.8,2.38),D(2,0.8,2.48),D(-2,0.8,2.48),"#9caca6")}}}var C3={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function V5($,K,X=C3.crosswalk.depth,H){let{bar:U,gap:J}=C3.crosswalk,G=$.at(-1).d,Q=Math.floor((G+J)/(U+J)),N=(G-(Q-1)*(U+J))/2,B=[];for(let W=0;W<Q;W++){let Y=K($,N+W*(U+J)),[M,V]=H||[Y.nx,Y.nz],D=X/(2*Math.hypot(M,V));B.push([[-1,1].map((_)=>[Y.x+_*M*D,Y.z+_*V*D]),U])}return B}var S7={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function r3({center:$,direction:K,length:X,movement:H}){let U=Math.hypot(...K),J=K[0]/U,G=K[1]/U;return S7[H].map(([Q,N])=>[$[0]+X*(N*J+Q*G),$[1]+X*(N*G-Q*J)])}var S8="#eee9d9",q3="#c7c6b6",a3=new Map;function e2($){if(!a3.has($))a3.set($,[1,3,5].map((K)=>parseInt($.slice(K,K+2),16)/255));return a3.get($)}var W5="#6b6d6a",j7="#999791";async function N5(){let $=l8("art/environment/city-first.webp"),[K,X,H]=await Promise.all([D2("art/3d/surfaces.json",{fetcher:f2}),D2("data/zhongguancun-avenue.json",{fetcher:f2}),t2((G)=>w2($||"art/environment/city-preview.webp?v=16200",G?{cache:"reload"}:void 0))]);H.anisotropy=4,T1.envCityMap.value=H,H.userData.standIn=Boolean($);let U=(G)=>D2(G,{read:"blob"}).then((Q)=>new Response(Q.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),J=B8.then(()=>Promise.all([U("art/3d/paving.bin.gz"),U("art/3d/bridge-decks.bin.gz")])).then(([G,Q])=>({packed:G,deckBuffer:Q}));return{data:K,avenue:X,context:H,heavy:J}}function D5($,K,X,H,{data:U,avenue:J,context:G,heavy:Q}){let N=G,{height:B}=K,W=new B2.Group,Y=new B2.Group,M=new B2.Group,V=new Map;$.add(W,Y),M.visible=!1,W.add(M);let[D,_,F,j]=L8,E=new B2.PlaneGeometry(F-D,j-_,180,150);E.rotateX(-Math.PI/2),E.translate((F+D)/2,0,(_+j)/2);let A=E.attributes.position;for(let b=0;b<A.count;b++)A.setY(b,H(A.getX(b),A.getZ(b))-0.7);let O=new B2.ShaderMaterial({uniforms:K.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}",fragmentShader:`${k2}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`}),L=new B2.Mesh(E,O);L.renderOrder=s0,$.add(L);let z=!1,S=0;if(N.userData.standIn)k8.then(()=>t2(()=>w2("art/environment/city-preview.webp?v=16200"))).then((b)=>{if(b.anisotropy=4,T1.envCityMap.value===N)T1.envCityMap.value=b,X();N.dispose(),N=b},(b)=>console.warn("City map",b));function Z1(b){let T=Q2().textureSize>=1024?6:3;if(z||b>T||Date.now()<S)return;z=!0,B3.then(()=>w2("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((X1)=>{X1.anisotropy=4,T1.envCityMap.value=X1,N.dispose(),X()},()=>{z=!1,S=Date.now()+30000})}let a=[],t=!1,f={data:U,roads:W,sports:Y,outer:L,guide:M,detail:Z1,setWide:(b)=>{t=b;for(let T of a)T.setWide(b)}};Promise.all([Q,T8()]).then(([b])=>d(b)).catch((b)=>console.error("Campus surfaces",b));function d({packed:b,deckBuffer:T}){function X1(q,g,c,h,x,V1=0){let E1=q.id+":"+Math.floor(g[0]/175)+","+Math.floor(g[2]/175),A1=V.get(E1);if(!A1)A1={group:q,p:[],c:[],k:[]},V.set(E1,A1);A1.p.push(...g,...c,...h),A1.c.push(...x,...x,...x),A1.k.push(V1,V1,V1)}function e(q,g,c){return[q,B(q,g)+c,g]}function B1(q,g,c,h,x,V1,E1=0){X1(q,g,c,h,V1,E1),X1(q,g,h,x,V1,E1)}let G1=new B2.ShaderMaterial({side:B2.DoubleSide,uniforms:K.thematic,vertexShader:`
    attribute vec3 tint;attribute float surface;varying vec3 ink,p;varying float k;
    void main(){p=position;ink=tint;k=surface;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`
    ${k2}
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
    }`});function I(q,g=2.4){let c=[],h=0;for(let x=1;x<q.length;x++){let[V1,E1]=q[x-1],[A1,O1]=q[x],C1=A1-V1,Y1=O1-E1,R1=Math.hypot(C1,Y1);if(R1<0.003)continue;let p1=Math.ceil(R1/g);for(let x1=0;x1<p1;x1++)c.push([V1+C1*x1/p1,E1+Y1*x1/p1,h+R1*x1/p1]);h+=R1}if(h)c.push([...q.at(-1),h]);return c.map(([x,V1,E1],A1)=>{let O1=c[Math.max(0,A1-1)],C1=c[Math.min(c.length-1,A1+1)],Y1=C1[0]-O1[0],R1=C1[1]-O1[1],p1=Math.hypot(Y1,R1)||1;return{x,z:V1,d:E1,nx:-R1/p1,nz:Y1/p1}})}function k(q,g,c){let h=q.x+g*q.nx,x=q.z+g*q.nz;return[h,c===null?B(h,x):c,x]}function y(q,g,c){let h={};for(let x of["x","z","nx","nz","d"])h[x]=q[x]+(g[x]-q[x])*c;return h}function s(q,g,c,h,x,V1,E1=0,A1=null){let O1=e2(x);for(let C1=1;C1<g.length;C1++){let Y1=g[C1-1],R1=g[C1];if(R1.d<=Y1.d)continue;for(let p1=Y1.d;p1<R1.d-0.00001;){let x1=A1?A1[0]+A1[1]:1,u=p1-Math.floor((p1+0.0000001)/x1)*x1,P1=!A1||u<A1[0]-0.0000001,k1=A1?Math.min(R1.d,p1-u+(P1?A1[0]:x1)):R1.d;if(P1){let y1=y(Y1,R1,(p1-Y1.d)/(R1.d-Y1.d)),o1=y(Y1,R1,(k1-Y1.d)/(R1.d-Y1.d)),g1=[[y1,-1],[y1,1],[o1,1],[o1,-1]].map(([b1,K2])=>{let l1=k(b1,c+K2*h/2,null);return l1[1]+=V1,l1});B1(q,...g1,O1,E1)}p1=k1}}}function l(q,g,c,h,x){let V1=new B2.Vector3(...g),E1=new B2.Vector3(...c),A1=E1.clone().sub(V1).normalize(),O1=new B2.Vector3().crossVectors(A1,Math.abs(A1.y)>0.9?new B2.Vector3(1,0,0):new B2.Vector3(0,1,0)).normalize().multiplyScalar(h/2),C1=new B2.Vector3().crossVectors(A1,O1).normalize().multiplyScalar(h/2),Y1=(u)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([P1,k1])=>u.clone().addScaledVector(O1,P1).addScaledVector(C1,k1).toArray()),R1=Y1(V1),p1=Y1(E1),x1=e2(x);for(let u=0;u<4;u++)B1(q,R1[u],R1[(u+1)%4],p1[(u+1)%4],p1[u],x1);B1(q,...p1,x1)}let Q1=new DataView(b);for(let q=0;q<Q1.byteLength;q+=14){let g=Q1.getUint16(q+12,!0),c=[0,4,8].map((h)=>e(Q1.getInt16(q+h,!0)/16,Q1.getInt16(q+h+2,!0)/16,0.032));X1(W,...c,e2(g===1?W5:g===4?"#a09b90":j7),g)}let N1=new DataView(T);for(let q=0;q<N1.byteLength;q+=40){if(N1.getUint8(q+39))continue;let g=[0,12,24].map((c)=>[0,4,8].map((h)=>N1.getFloat32(q+c+h,!0)));X1(W,...g,[36,37,38].map((c)=>N1.getUint8(q+c)/255))}function K1(q,g){let c=1;while(c<q.length-1&&q[c].d<g)c++;let h=q[c-1],x=q[c];return y(h,x,B2.MathUtils.clamp((g-h.d)/(x.d-h.d),0,1))}function P(q,g,c=0){let h=C3[q];s(W,g,c,h.width,h.color||S8,h.lift??0.158,0,h.pattern)}function w(q,g,c){for(let[h,x]of V5(I(q,1),K1,g,c))s(W,I(h,1),0,x,"#dedbcc",0.162)}function n(q,g,c){let h=B2.ShapeUtils.triangulateShape(q.map(([x,V1])=>new B2.Vector2(x,V1)),[]);for(let x of h)X1(W,...x.map((V1)=>e(...q[V1],c)),e2(g))}let i=J.sections,L1=(q)=>J.openings.some(([g,c])=>q>=g&&q<=c);function z1(q,g,c){return e(q,g,c)}function I1(q,g){if(g<i[0][0]||g>i.at(-1)[0])return!1;let c=Math.min(i.length-1,Math.round((g-i[0][0])/2));return q>=i[c][1]-0.45&&q<=i[c][3]+0.45}function J1(q,g){let c=q.findIndex((E1)=>E1[0]>=g);if(c<=0)return c===0?q[0]:q.at(-1);let h=q[c-1],x=q[c],V1=(g-h[0])/(x[0]-h[0]);return h.map((E1,A1)=>E1+(x[A1]-E1)*V1)}let H1=J.junction.verges;for(let q=1;q<i.length;q++){let[g,c,,h]=i[q-1],[x,V1,,E1]=i[q];if(g<H1[0][0]||x>H1.at(-1)[0]||L1((g+x)/2))continue;let[,A1,O1]=J1(H1,g),[,C1,Y1]=J1(H1,x);for(let[R1,p1,x1,u]of[[A1,c,V1,C1],[h,O1,Y1,E1]])B1(W,e(R1,g,0.052),e(p1,g,0.052),e(x1,x,0.052),e(u,x,0.052),e2("#9a958b"),2)}for(let q of J.sides){let g=I(q.points,1.7),c=q.kind==="footway",h=q.kind==="cycleway";s(W,g,0,c?2.45:h?3.1:4.4,c?"#9c968c":h?"#878883":W5,0.067,c?2:1)}for(let q=1;q<i.length;q++){let[g,c,h,x]=i[q-1],[V1,E1,A1,O1]=i[q],C1=(Y1,R1,p1,x1,u,P1,k1)=>{let y1=Math.max(1,Math.ceil(Math.max(Math.abs(R1-Y1),Math.abs(p1-x1))/2));for(let o1=0;o1<y1;o1++){let g1=o1/y1,b1=(o1+1)/y1;B1(W,z1(Y1+(R1-Y1)*g1,g,u),z1(Y1+(R1-Y1)*b1,g,u),z1(x1+(p1-x1)*b1,V1,u),z1(x1+(p1-x1)*g1,V1,u),e2(P1),k1)}};if(C1(c,h,A1,E1,0.09,"#767875",1),C1(h,x,O1,A1,0.09,"#777975",1),!L1((g+V1)/2))C1(h-0.22,h+0.22,A1+0.22,A1-0.22,0.16,"#c2baa1",0),C1(c-0.16,c+0.1,E1+0.1,E1-0.16,0.12,"#a8a596",0),C1(x-0.1,x+0.16,O1+0.16,O1-0.1,0.12,"#a8a596",0);if(q%28===0&&!L1(g))for(let[Y1,R1]of[[(c+h)/2,1],[(h+x)/2,-1]]){let p1=(u,P1)=>e(Y1+P1,g+R1*u,0.18),x1=e2("#afd6d9");B1(M,p1(-1.9,-0.18),p1(-1.9,0.18),p1(0.3,0.18),p1(0.3,-0.18),x1),X1(M,p1(0.3,-0.72),p1(0.3,0.72),p1(2,0),x1)}}for(let q of J.markings)if(q.type==="crosswalk")w(q.points,q.depth,q.axis);else if(q.type==="arrow")n(r3(q),S8,0.16);else P(q.type,I(q.points,1.4));let M1={profile:I,atDistance:K1,flat:e,crossing:w,polygon:n,link:(q,g,c,h)=>s(W,I(q,1.8),0,g,c,0.068,h),stroke:(q,g)=>P(q,I(g,1.4)),beam:(q,g,c,h)=>l(W,q,g,c,h),quad:(q,g,c,h,x)=>B1(W,q,g,c,h,e2(x)),band:(q,g,c,h,x,V1,E1)=>{let A1=Math.max(1,Math.ceil(Math.max(Math.hypot(g[0]-q[0],g[1]-q[1]),Math.hypot(c[0]-h[0],c[1]-h[1]))/2)),O1=(C1,Y1,R1)=>e(C1[0]+(Y1[0]-C1[0])*R1/A1,C1[1]+(Y1[1]-C1[1])*R1/A1,V1);for(let C1=0;C1<A1;C1++)B1(W,O1(q,g,C1),O1(q,g,C1+1),O1(h,c,C1+1),O1(h,c,C1),e2(x),E1)},guideArrow:(q,g)=>{let c=r3({center:q,direction:g,length:3.6,movement:"through"}),h=B2.ShapeUtils.triangulateShape(c.map(([x,V1])=>new B2.Vector2(x,V1)),[]);for(let x of h)X1(M,...x.map((V1)=>e(...c[V1],0.18)),e2("#afd6d9"))}};B5(U.citySections,M1),H5(U.campusStreets,M1);function _1(q,g){return U.citySections.some((c)=>{let[h,x]=c.axis==="x"?[q,g]:[g,q];if(h<c.sections[0][0]||h>c.sections.at(-1)[0])return!1;let[,V1,,,E1]=J1(c.sections,h);return x>=V1-1&&x<=E1+1&&c.crossingStations.some((A1)=>Math.abs(A1-h)<9)})}for(let{p:q,axis:g,width:c}of U.crossings){let[h,x]=q,[V1,E1]=g,A1=-E1,O1=V1;if(I1(h,x)||_1(h,x))continue;w([[h-A1*c/2,x-O1*c/2],[h+A1*c/2,x+O1*c/2]],3.3)}for(let q of U.imagePaint.filter((g)=>!I1(...g.points[0])))s(W,I(q.points),0,q.width,q.color,0.121);for(let[,q]of U.curbs){let g=I(q,1);for(let c=1;c<g.length;c++){let h=g[c-1],x=g[c];l(W,[h.x,B(h.x,h.z)+0.12,h.z],[x.x,B(x.x,x.z)+0.12,x.z],0.145,"#bab6a6")}}let D1=[];for(let{p:q,axis:g,width:c}of U.signals){if(D1.some((C1)=>Math.hypot(C1[0]-q[0],C1[1]-q[1])<9))continue;D1.push(q);let[h,x]=g,V1=q[1]+h*(c/2+0.8),E1=q[0]-x*(c/2+0.8);if(I1(...q)){let[,C1,,Y1]=J1(i,V1);E1=x>0?C1-0.7:Y1+0.7}let A1=B(E1,V1);l(W,[E1,A1,V1],[E1,A1+4.5,V1],0.14,q3);let O1=[E1+x*2.8,A1+4.35,V1-h*2.8];l(W,[E1,A1+4.35,V1],O1,0.13,q3),l(W,[O1[0],O1[1]-0.72,O1[2]],O1,0.3,"#404845");for(let C1=0;C1<3;C1++){let Y1=[O1[0]-h*0.17,O1[1]-0.13-0.23*C1,O1[2]-x*0.17];l(W,Y1,[Y1[0]-h*0.05,Y1[1],Y1[2]-x*0.05],0.13,["#ad7465","#a79764","#688b75"][C1])}}let h1=new Map,d1=(q)=>q.join(",");for(let q of U.bridges.filter((g)=>g.part==="span")){let g=Math.max(...q.points.map(([c,h])=>B(c,h)))+5.15;for(let c of q.points)h1.set(d1(c),g)}for(let q of U.bridges){let g=q.part==="stairs",c=q.points,h=I(c,g?0.38:1.4);if(!h.length)continue;let x=h.at(-1).d,V1=h1.get(d1(c[0]))??B(...c[0])+5.15,E1=B(...c.at(-1))+0.1,A1=Math.max(1,Math.round((V1-E1)/0.155)),O1=(Y1)=>g?V1+(E1-V1)*Math.round(Y1/x*A1)/A1:V1,C1=-10;for(let Y1=0;Y1<h.length;Y1++){let R1=h[Y1],p1=O1(R1.d);if(Y1){let x1=h[Y1-1],u=O1(x1.d),P1=e2("#aea99b"),k1=q.width/2,y1=k(x1,-k1,u),o1=k(x1,k1,u),g1=k(R1,k1,u),b1=k(R1,-k1,u);if(B1(W,y1,o1,g1,b1,P1),g&&u!==p1)B1(W,b1,g1,k(R1,k1,p1),k(R1,-k1,p1),e2("#877f70"));for(let K2 of[-1,1]){let l1=K2*k1;B1(W,k(x1,l1,u),k(R1,l1,u),k(R1,l1,p1-0.38),k(x1,l1,u-0.38),e2("#837d70"));for(let G2 of[0.52,1.08])l(W,k(x1,l1,u+G2),k(R1,l1,p1+G2),0.078,q3)}}if(R1.d-C1>=2.05||Y1===h.length-1){for(let x1 of[-1,1])l(W,k(R1,x1*q.width/2,p1),k(R1,x1*q.width/2,p1+1.08),0.086,q3);C1=R1.d}}if(!g)for(let Y1 of[h[0],h.at(-1)])l(W,[Y1.x,B(Y1.x,Y1.z),Y1.z],[Y1.x,V1-0.38,Y1.z],0.6,"#959184")}for(let[q,g]of U.sportsPaint)s(Y,I(g,1.65),0,q,S8,0.082);for(let[q,g,c,h]of U.goals){let x=B((q[0]+g[0])/2,(q[1]+g[1])/2)+0.055,V1=(E1,A1,O1=0)=>[E1[0]-c[0]*O1,x+A1,E1[1]-c[1]*O1];for(let E1 of[q,g])l(Y,V1(E1,0),V1(E1,h),0.1,S8),l(Y,V1(E1,h),V1(E1,h*0.77,1.1),0.07,S8),l(Y,V1(E1,h*0.77,1.1),V1(E1,0,1.5),0.07,S8);l(Y,V1(q,h),V1(g,h),0.1,S8),l(Y,V1(q,h*0.77,1.1),V1(g,h*0.77,1.1),0.07,S8)}let u1=new Map;for(let q of V.values()){if(!u1.has(q.group))u1.set(q.group,[]);u1.get(q.group).push({position:q.p,tint:q.c,surface:q.k})}for(let[q,g]of u1)a.push(_3(q,G1,g,{position:3,tint:3,surface:1}));for(let q of a)q.setWide(t);for(let q of[W,Y])q.traverse((g)=>{if(g.isMesh)g.renderOrder=P3});V.clear(),X()}return f}import*as o8 from"three";function G5($,K,X,H,U,J,G){let Q=window.CAMPUS,N=[],B=new o8.Vector3,W=null;function Y(T){if(!G||T.button>0)return;W={id:T.currentTarget.dataset.id,x:T.clientX,y:T.clientY,pointer:T.pointerId},G.dispatchEvent(new PointerEvent("pointerdown",T)),T.preventDefault()}addEventListener("pointerup",(T)=>{if(!W||T.pointerId!==W.pointer)return;let{id:X1,x:e,y:B1}=W;if(W=null,X1&&Math.hypot(T.clientX-e,T.clientY-B1)<6)setTimeout(()=>U(X1))},!0),addEventListener("pointercancel",()=>{W=null});let M=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function V(T){let X1=K.get(T.id);if(X1){let B1=T.campus==="thu"&&T.point;return new o8.Vector3(B1?B1[0]:X1.origin[0],X1.bounds[4]+1.3,B1?B1[1]:X1.origin[2])}let e=T.point;if(!e){let B1=(T.x-Q.screenOrigin[0])/2.1213203436,G1=(T.y-Q.screenOrigin[1])/1.0606601718;e=[(B1+G1)/2,(G1-B1)/2]}return new o8.Vector3(e[0],H.height(...e)+0.5,e[1])}let D={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},_=Object.fromEntries(Object.entries(D).filter(([,T])=>T)),F=new Map;for(let T of $.values()){let X1=V(T);if(!Number.isFinite(X1.x)||!Number.isFinite(X1.z))continue;let e=M.indexOf(T.district);F.set(T.id,{id:T.id,name:T.name,short:_[T.id],district:T.district,pt:X1,rank:X.has(T.id)||T.major?-1:e<0?6:e,known:!["未命名","待核","未核名","地图单体"].some((B1)=>T.name.includes(B1)),source:T.source,title:[T.name,...T.aliases||[]].join(" · ")})}let j=new Map,E=new Map,A=(T,X1)=>Math.floor(T/30)+","+Math.floor(X1/30);for(let T of F.values()){let X1=A(T.pt.x,T.pt.z);if(!E.has(X1))E.set(X1,[]);E.get(X1).push(T)}for(let T of F.values()){let X1=Math.floor(T.pt.x/30),e=Math.floor(T.pt.z/30);for(let B1=-1;B1<=1;B1++)for(let G1=-1;G1<=1;G1++)for(let I of E.get(X1+B1+","+(e+G1))||[]){if(I===T||T.name.length<2||I.name.length<2||!(T.name.includes(I.name)||I.name.includes(T.name)))continue;if((T.pt.x-I.pt.x)**2+(T.pt.z-I.pt.z)**2>900)continue;if(!j.has(T.id))j.set(T.id,[]);j.get(T.id).push(I.id)}}let O=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],L=[...F.values()].sort((T,X1)=>T.rank-X1.rank),z=O.map(([T,X1])=>F.has(T)?{...F.get(T),name:X1||F.get(T).name,priority:!0}:null).filter(Boolean),S=new Set(z.map((T)=>T.id)),Z1=L.filter((T)=>$.get(T.id)?.major&&!S.has(T.id)),a=420,t={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},r=[...F.values()].filter((T)=>T.known&&((T.id in D)||(T.district in t))&&!S.has(T.id)&&T.name.length>=2&&T.name.length<=12).map((T)=>({...T,weight:T.id in D?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(T.name)?0.8:t[T.district]})),f=H.info.labels.map(([T,X1,e])=>({pt:new o8.Vector3(T,e-H.info.datum+0.12,X1),n:e,name:e+" m"})),d=H.info.laser.map(([T,X1,e,B1,G1,I,k])=>({pt:new o8.Vector3(T,H.height(T,X1)+0.3,X1),name:e.toFixed(2)+" m · "+B1,title:G1+" · "+I+" · "+k}));function b(T,X1,e,B1,G1){let{clientWidth:I,clientHeight:k}=X1,y=G1.density==="major",s=[],l=new Set,Q1=new Set,N1=0,K1=I<600,P=I<600?12:28,w=I<600?42:55;function n(H1,M1,_1=!1){if(!H1)return;if(B.copy(H1.pt),G1.flat&&M1==="name")B.y=H.height(B.x,B.z)+0.5;if(B.project(T),B.z<-1||B.z>1||Math.abs(B.x)>1||B.y<-1||!_1&&B.y>1)return;let D1=M1==="minor";if(D1)M1="name";let h1=D1?K1?10:12:M1==="name"?K1?10.5:13:M1==="zone"?12:6.5,d1=M1==="name"?_1?18:6:16,u1=(B.x+1)*I/2,q=_1?Math.max(40,(1-B.y)*k/2):(1-B.y)*k/2,g=(H1.name.length*h1+d1)/2;if(u1<g||u1>I-g||q<23||q>k-8)return;if(!_1&&y&&M1==="name"&&(q<Math.min(80,k*0.16)||q>k-Math.min(95,k*0.12)))return;let c=D1?6:y?P:4,h=D1?26:y?w:25;if(!_1&&(l.has(H1.name)||j.get(H1.id)?.some((C1)=>Q1.has(C1))||s.some(([C1,Y1,R1])=>Math.abs(C1-u1)<R1+g+c&&Math.abs(Y1-q)<h)))return;let x=N[N1];if(!x)x=document.createElement("button"),x.type="button",x.onpointerdown=Y,x.onclick=(C1)=>{if((!G||C1.detail===0)&&x.dataset.id)U(x.dataset.id)},N.push(x),J.append(x);if(N1++,x.hidden)x.hidden=!1;let V1=M1==="name"?"marker"+(H1.id===B1?" selected":D1?" minor":""):"height-label "+M1;if(x.className!==V1)x.className=V1;if(x.textContent!==H1.name)x.textContent=H1.name;let E1=H1.title||H1.name,A1=H1.id||"",O1=M1==="name"?0:-1;if(x.title!==E1)x.title=E1;if(x.dataset.id!==A1)x.dataset.id=A1;if(x.tabIndex!==O1)x.tabIndex=O1;if(x.style.translate=Math.round(u1)+"px "+Math.round(q)+"px",s.push([u1,q,g]),M1==="name"){if(l.add(H1.name),H1.id)Q1.add(H1.id)}}let i=G1.density!=="none";if(i&&G1.zones)for(let H1 of G1.zones)n(H1,"zone");if(i){let H1=F.get(B1),M1=G1.focusPin?.id===B1?G1.focusPin.pt:null,_1=H1&&G1.top?.(B1);n(H1&&M1?{...H1,pt:M1}:H1&&_1>H1.pt.y-1.3?{...H1,pt:H1.pt.clone().setY(_1+1.3)}:H1,"name",!0)}if(G1.laser)for(let H1 of d)n(H1,"laser");if(G1.contours){for(let H1 of f)if(H1.n%G1.interval===0)n(H1,"contour")}let L1=K.get(B1)?.bounds||$.get(B1)?.bounds,z1=L1?(H1)=>H1.x>L1[0]-4&&H1.x<L1[3]+4&&H1.z>L1[2]-4&&H1.z<L1[5]+4:()=>!1,I1=L;if(G1.density==="major"){for(let H1 of Z1)B.copy(H1.pt).project(T),H1.distance=B.x**2+B.y**2;I1=[...z,...Z1.sort((H1,M1)=>H1.distance-M1.distance)]}let J1=Math.max(4,Math.min(10,Math.round(I*k/60000)+1));if(i)for(let H1 of I1){if(G1.density==="major"&&l.size>=J1)break;if(!H1.known||H1.id===B1||z1(H1.pt)||!H1.priority&&(e>680&&H1.rank>4||e>350&&H1.rank>7))continue;n(H1,"name")}if(i&&G1.density==="major"&&e<a){let H1=e*1.3,M1=G1.center?.x??0,_1=G1.center?.z??0,D1=[];for(let u1 of r){if(e>260&&u1.weight>0.3||Math.abs(u1.pt.x-M1)>H1||Math.abs(u1.pt.z-_1)>H1||Q1.has(u1.id)||u1.id===B1||z1(u1.pt))continue;if(B.copy(u1.pt).project(T),Math.abs(B.x)>0.92||Math.abs(B.y)>0.92)continue;D1.push([u1.weight+Math.hypot(B.x,B.y*0.8),u1])}D1.sort((u1,q)=>u1[0]-q[0]);let h1=I<600?5:9,d1=0;for(let[,u1]of D1){if(d1>=h1)break;let q=N1;if(n(u1.short?{...u1,name:u1.short}:u1,"minor"),N1>q)d1++}}for(let H1=N1;H1<N.length;H1++)if(!N[H1].hidden)N[H1].hidden=!0}return{render:b,anchor:V}}import{Controls as z7,MOUSE as i8,Quaternion as U5,Spherical as I5,TOUCH as s8,Vector2 as H8,Vector3 as E8,Plane as k7,Ray as w7,MathUtils as g7}from"three";var A5={type:"change"},e3={type:"start"},F5={type:"end"},T3=new w7,E5=new k7,b7=Math.cos(70*g7.DEG2RAD),S2=new E8,s2=2*Math.PI,H2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},t3=0.000001;class $0 extends z7{constructor($,K=null){super($,K);if(this.state=H2.NONE,this.enabled=!0,this.target=new E8,this.cursor=new E8,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:i8.ROTATE,MIDDLE:i8.DOLLY,RIGHT:i8.PAN},this.touches={ONE:s8.ROTATE,TWO:s8.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new E8,this._lastQuaternion=new U5,this._lastTargetPosition=new E8,this._quat=new U5().setFromUnitVectors($.up,new E8(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new I5,this._sphericalDelta=new I5,this._scale=1,this._panOffset=new E8,this._rotateStart=new H8,this._rotateEnd=new H8,this._rotateDelta=new H8,this._panStart=new H8,this._panEnd=new H8,this._panDelta=new H8,this._dollyStart=new H8,this._dollyEnd=new H8,this._dollyDelta=new H8,this._dollyDirection=new E8,this._mouse=new H8,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=v7.bind(this),this._onPointerDown=x7.bind(this),this._onPointerUp=f7.bind(this),this._onContextMenu=d7.bind(this),this._onMouseWheel=u7.bind(this),this._onKeyDown=p7.bind(this),this._onTouchStart=m7.bind(this),this._onTouchMove=c7.bind(this),this._onMouseDown=y7.bind(this),this._onMouseMove=h7.bind(this),this._interceptControlDown=l7.bind(this),this._interceptControlUp=n7.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(A5),this.update(),this.state=H2.NONE}update($=null){let K=this.object.position;if(S2.copy(K).sub(this.target),S2.applyQuaternion(this._quat),this._spherical.setFromVector3(S2),this.autoRotate&&this.state===H2.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let X=this.minAzimuthAngle,H=this.maxAzimuthAngle;if(isFinite(X)&&isFinite(H)){if(X<-Math.PI)X+=s2;else if(X>Math.PI)X-=s2;if(H<-Math.PI)H+=s2;else if(H>Math.PI)H-=s2;if(X<=H)this._spherical.theta=Math.max(X,Math.min(H,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(X+H)/2?Math.max(X,this._spherical.theta):Math.min(H,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let U=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let J=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),U=J!=this._spherical.radius}if(S2.setFromSpherical(this._spherical),S2.applyQuaternion(this._quatInverse),K.copy(this.target).add(S2),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let J=null;if(this.object.isPerspectiveCamera){let G=S2.length();J=this._clampDistance(G*this._scale);let Q=G-J;this.object.position.addScaledVector(this._dollyDirection,Q),this.object.updateMatrixWorld(),U=!!Q}else if(this.object.isOrthographicCamera){let G=new E8(this._mouse.x,this._mouse.y,0);G.unproject(this.object);let Q=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),U=Q!==this.object.zoom;let N=new E8(this._mouse.x,this._mouse.y,0);N.unproject(this.object),this.object.position.sub(N).add(G),this.object.updateMatrixWorld(),J=S2.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(J!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(J).add(this.object.position);else if(T3.origin.copy(this.object.position),T3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(T3.direction))<b7)this.object.lookAt(this.target);else E5.setFromNormalAndCoplanarPoint(this.object.up,this.target),T3.intersectPlane(E5,this.target)}else if(this.object.isOrthographicCamera){let J=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),J!==this.object.zoom)this.object.updateProjectionMatrix(),U=!0}if(this._scale=1,this._performCursorZoom=!1,U||this._lastPosition.distanceToSquared(this.object.position)>t3||8*(1-this._lastQuaternion.dot(this.object.quaternion))>t3||this._lastTargetPosition.distanceToSquared(this.target)>t3)return this.dispatchEvent(A5),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return s2/60*this.autoRotateSpeed*$;else return s2/60/60*this.autoRotateSpeed}_getZoomScale($){let K=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*K)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,K){S2.setFromMatrixColumn(K,0),S2.multiplyScalar(-$),this._panOffset.add(S2)}_panUp($,K){if(this.screenSpacePanning===!0)S2.setFromMatrixColumn(K,1);else S2.setFromMatrixColumn(K,0),S2.crossVectors(this.object.up,S2);S2.multiplyScalar($),this._panOffset.add(S2)}_pan($,K){let X=this.domElement;if(this.object.isPerspectiveCamera){let H=this.object.position;S2.copy(H).sub(this.target);let U=S2.length();U*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*U/X.clientHeight,this.object.matrix),this._panUp(2*K*U/X.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/X.clientWidth,this.object.matrix),this._panUp(K*(this.object.top-this.object.bottom)/this.object.zoom/X.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,K){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let X=this.domElement.getBoundingClientRect(),H=$-X.left,U=K-X.top,J=X.width,G=X.height;this._mouse.x=H/J*2-1,this._mouse.y=-(U/G)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let K=this.domElement;this._rotateLeft(s2*this._rotateDelta.x/K.clientHeight),this._rotateUp(s2*this._rotateDelta.y/K.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let K=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(s2*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);K=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-s2*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);K=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(s2*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);K=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-s2*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);K=!0;break}if(K)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let K=this._getSecondPointerPosition($),X=0.5*($.pageX+K.x),H=0.5*($.pageY+K.y);this._rotateStart.set(X,H)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let K=this._getSecondPointerPosition($),X=0.5*($.pageX+K.x),H=0.5*($.pageY+K.y);this._panStart.set(X,H)}}_handleTouchStartDolly($){let K=this._getSecondPointerPosition($),X=$.pageX-K.x,H=$.pageY-K.y,U=Math.sqrt(X*X+H*H);this._dollyStart.set(0,U)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let X=this._getSecondPointerPosition($),H=0.5*($.pageX+X.x),U=0.5*($.pageY+X.y);this._rotateEnd.set(H,U)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let K=this.domElement;this._rotateLeft(s2*this._rotateDelta.x/K.clientHeight),this._rotateUp(s2*this._rotateDelta.y/K.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let K=this._getSecondPointerPosition($),X=0.5*($.pageX+K.x),H=0.5*($.pageY+K.y);this._panEnd.set(X,H)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let K=this._getSecondPointerPosition($),X=$.pageX-K.x,H=$.pageY-K.y,U=Math.sqrt(X*X+H*H);this._dollyEnd.set(0,U),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let J=($.pageX+K.x)*0.5,G=($.pageY+K.y)*0.5;this._updateZoomParameters(J,G)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let K=0;K<this._pointers.length;K++)if(this._pointers[K]==$.pointerId){this._pointers.splice(K,1);return}}_isTrackingPointer($){for(let K=0;K<this._pointers.length;K++)if(this._pointers[K]==$.pointerId)return!0;return!1}_trackPointer($){let K=this._pointerPositions[$.pointerId];if(K===void 0)K=new H8,this._pointerPositions[$.pointerId]=K;K.set($.pageX,$.pageY)}_getSecondPointerPosition($){let K=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[K]}_customWheelEvent($){let K=$.deltaMode,X={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(K){case 1:X.deltaY*=16;break;case 2:X.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)X.deltaY*=10;return X}}function x7($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function v7($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function f7($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(F5),this.state=H2.NONE;break;case 1:let K=this._pointers[0],X=this._pointerPositions[K];this._onTouchStart({pointerId:K,pageX:X.x,pageY:X.y});break}}function y7($){let K;switch($.button){case 0:K=this.mouseButtons.LEFT;break;case 1:K=this.mouseButtons.MIDDLE;break;case 2:K=this.mouseButtons.RIGHT;break;default:K=-1}switch(K){case i8.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=H2.DOLLY;break;case i8.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=H2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=H2.ROTATE}break;case i8.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=H2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=H2.PAN}break;default:this.state=H2.NONE}if(this.state!==H2.NONE)this.dispatchEvent(e3)}function h7($){switch(this.state){case H2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case H2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case H2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function u7($){if(this.enabled===!1||this.enableZoom===!1||this.state!==H2.NONE)return;$.preventDefault(),this.dispatchEvent(e3),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(F5)}function p7($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function m7($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case s8.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=H2.TOUCH_ROTATE;break;case s8.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=H2.TOUCH_PAN;break;default:this.state=H2.NONE}break;case 2:switch(this.touches.TWO){case s8.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=H2.TOUCH_DOLLY_PAN;break;case s8.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=H2.TOUCH_DOLLY_ROTATE;break;default:this.state=H2.NONE}break;default:this.state=H2.NONE}if(this.state!==H2.NONE)this.dispatchEvent(e3)}function c7($){switch(this._trackPointer($),this.state){case H2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case H2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case H2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case H2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=H2.NONE}}function d7($){if(this.enabled===!1)return;$.preventDefault()}function l7($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function n7($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as W1 from"three";import*as p2 from"three";function _5($,K,X,H,U){let J=!1,G=null,Q=0,N=new p2.Box3;for(let B of K.models)if(B.signs)N.expandByPoint(new p2.Vector3(...B.bounds.slice(0,3))),N.expandByPoint(new p2.Vector3(...B.bounds.slice(3)));return function(W){let Y=K.signTexture;if(!Y||G||J||Date.now()<Q||!W.intersectsBox(N))return;J=!0,w2(X+Y.file+"?v="+K.geometryRevision,{priority:"low"}).then((M)=>{M.anisotropy=8;let V=[],D=[];for(let j of K.models){let E=j.signs;if(!E)continue;for(let A=0;A<E.length;A+=5){for(let O=0;O<3;O++)V.push(j.origin[O]+E[A+O]/64);D.push(E[A+3]/(16*Y.size[0]),E[A+4]/(16*Y.size[1]))}}let _=new p2.BufferGeometry;_.setAttribute("position",new p2.Float32BufferAttribute(V,3)),_.setAttribute("uv",new p2.Float32BufferAttribute(D,2));let F=new p2.ShaderMaterial({uniforms:{...H,lettering:{value:M}},side:p2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
          varying vec2 coord; varying vec3 world;
          void main(){coord=uv;world=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
        `,fragmentShader:`
          ${k2}
          varying vec2 coord; varying vec3 world; uniform sampler2D lettering;
          void main(){
            vec4 ink=texture2D(lettering,coord);
            if(ink.a<.38)discard;
            vec3 normal=normalize(cross(dFdx(world),dFdy(world)));
            gl_FragColor=vec4(sceneLight(ink.rgb,world,normal,.0,.55,.12),1.);
          }
        `});G=new p2.Mesh(_,F),I8(G,()=>{$.add(G),U()})},()=>{J=!1,Q=Date.now()+5000})}}function P5($,K,X,H,U){let J=null,G=null,Q=null,N,B=[],W=new Map;function Y(D){for(let _ of D)H(_)}function M(){clearTimeout(N),Q?.terminate(),Q=null,Y(B),B=[]}function V(D){if(D!==null&&Date.now()<(W.get(D)||0))D=null;if(D===G)return;if(M(),G=D,J)Y(J.meshes),J=null;if(D===null)return;N=setTimeout(()=>{let _=$[D],F=_.parts,j=0;Q=new Worker("orbit-worker.js");let E=()=>{W.set(D,Date.now()+30000),M(),G=null,U()};function A(){let[O,L]=F[j];Q.postMessage({key:D,url:"art/3d/parts/"+_.file+"-"+O+".bin.gz"+K,groups:[[{index:D,origin:_.origin,offset:0,count:L,retint:_.retint}]]})}Q.onerror=E,Q.onmessage=({data:O})=>{if(O.error){E();return}if(O.batch){let L=X(O.batch);L.visible=!1,B.push(L)}if(O.done&&++j===F.length){J={index:D,meshes:B},B=[],Q.terminate(),Q=null;for(let L of J.meshes)L.visible=!0;U()}else if(O.done)A()},A()},180)}return{update:V,showing:(D)=>J?.index===D,requested:()=>G,meshes:()=>J?.meshes||[]}}import*as X8 from"three";var L5={},J0=6,O5=14;function S3(){return 0}function Z0($){let K=(X)=>{let H=S3(X)>0;if(H==="FACADES"in $.defines)return;if(H)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};K(J2.tier),g2(K)}function o7($,K){let X=L5[K.includes("tsinghua")?"thu":"pku"]||{},H=new Float32Array($.length*J0*4);for(let[J,G]of $.entries()){let Q=X[G.id];if(!Q)continue;let N=J*J0*4,B=Q.ent||[],W=B[0]||[0,0,-1,0],Y=B[1]||[0,0,-1,0];H.set([G.bounds[1],Q.fh,Q.g,Q.st],N),H.set([Q.wall[0]/255,Q.wall[1]/255,Q.wall[2]/255,Q.sty+16*(Q.flat||0)],N+4),H.set([Q.w[0],Q.w[1],Q.w[2],Q.w[3]],N+8),H.set([Q.frame[0]/255,Q.frame[1]/255,Q.frame[2]/255,Q.px],N+12),H.set([Q.pz,W[0],W[1],W[2]*8+W[3]],N+16);let M=Q.base?(Q.base[0]>>3<<10|Q.base[1]>>3<<5|Q.base[2]>>3)*4+(Q.bs||1):0;H.set([Y[0],Y[1],Y[2]*8+Y[3],M],N+20)}let U=new X8.DataTexture(H,J0,$.length,X8.RGBAFormat,X8.FloatType);return U.needsUpdate=!0,U}function R5($,K){let X={facadeTex:{value:o7($,K)},facadeLevel:{value:S3(J2.tier)}};return g2((H)=>{X.facadeLevel.value=S3(H)}),X}var C5=`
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
}`;function T5($,K,X){let U=(L5[X.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!U||!U.ent||S3(J2.tier)===0)return null;let J=[],G=[],Q=[0.8,0.79,0.76],N=[0.7,0.69,0.66];function B(Y,M,V,D,_,F,j){let E=[[Y,M,V],[D,M,V],[D,_,V],[Y,_,V],[Y,M,F],[D,M,F],[D,_,F],[Y,_,F]],A=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[O,L,z,S]of A)for(let Z1 of[O,L,z,O,z,S])J.push(...E[Z1]),G.push(j[0]*255,j[1]*255,j[2]*255,O5)}for(let[Y,M,V,D]of U.ent){let S=function(Z1,a,t,r,f,d,b){let T=[Y+j*Z1+_*t,Y+j*a+_*t,Y+j*a+_*r,Y+j*Z1+_*r],X1=[M+E*Z1+F*t,M+E*a+F*t,M+E*a+F*r,M+E*Z1+F*r];B(Math.min(...T),f,Math.min(...X1),Math.max(...T),d,Math.max(...X1),b)},_=V===0?1:V===1?-1:0,F=V===3?1:V===4?-1:0,j=F,E=-_,A=$.bounds[1],O=D/2+0.7,L=D>3?2.2:1.6,z=Math.min(U.g-0.25,3.05);if(S(-O,O,-0.4,L,A+z-0.22,A+z,Q),D>3)S(-O+0.15,-O+0.4,L-0.35,L-0.1,A,A+z-0.22,N),S(O-0.4,O-0.15,L-0.35,L-0.1,A,A+z-0.22,N);for(let Z1=0;Z1<3;Z1++)S(-O+0.2-Z1*0.12,O-0.2+Z1*0.12,-0.3,0.5+(Z1+1)*0.32,A-0.02,A+0.38-Z1*0.12,N)}let W=new X8.BufferGeometry;return W.setAttribute("position",new X8.BufferAttribute(new Float32Array(J),3)),W.setAttribute("tint",new X8.BufferAttribute(new Uint8Array(G),4,!0)),W.setAttribute("owner",new X8.BufferAttribute(new Uint16Array(J.length/3).fill(K),1)),W.computeBoundingSphere(),W.computeBoundingBox(),W}import*as Y8 from"three";function S5($,K){let X=1/0,H=1/0,U=1/0,J=-1/0,G=-1/0,Q=-1/0;for(let N=0;N<K.length;N+=3){let B=K[N],W=K[N+1],Y=K[N+2];if(B<X)X=B;if(B>J)J=B;if(W<H)H=W;if(W>G)G=W;if(Y<U)U=Y;if(Y>Q)Q=Y}if(!(X<=J)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new Y8.Box3(new Y8.Vector3(X,H,U),new Y8.Vector3(J,G,Q)),$.boundingSphere=new Y8.Sphere(new Y8.Vector3((X+J)/2,(H+G)/2,(U+Q)/2),Math.hypot(J-X,G-H,Q-U)/2)}function j5($){let K=1/0,X=1/0,H=1/0,U=-1/0,J=-1/0,G=-1/0;for(let Q=0;Q<$.length;Q+=3){let N=$[Q],B=$[Q+1],W=$[Q+2];if(N<K)K=N;if(N>U)U=N;if(B<X)X=B;if(B>J)J=B;if(W<H)H=W;if(W>G)G=W}return K<=U?new Y8.Box3(new Y8.Vector3(K,X,H),new Y8.Vector3(U,J,G)):new Y8.Box3}import*as m1 from"three";var z5=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1208.2,-705.8],[1209.8,-488.2],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];import*as v1 from"three";var i7=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],r7=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],a7=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],t7=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class K0 extends Error{}var W3=null;function e7(){if(W3)return W3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};W3=class{constructor(X){this.real=X,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let K=W3.prototype;for(let X of a7)if(X in $)K[X]=function(...H){this.ops.push(1,X,H)};for(let X of i7)if(X in $)K[X]=function(...H){if(this.ops.push(1,X,H),this.mirror[X](...H),X==="save")this.stack.push({...this.state});else if(X==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let X of r7)if(X in $)K[X]=function(...H){return this.real[X](...H)};for(let X of t7)if(X in $)Object.defineProperty(K,X,{get(){return X in this.state?this.state[X]:this.real[X]},set(H){this.state[X]=H,this.ops.push(0,X,H)}});for(let X of Object.getOwnPropertyNames($))if(!(X in K)&&typeof Object.getOwnPropertyDescriptor($,X).value==="function")K[X]=()=>{throw new K0(X)};return W3}var j3=null;function k5($,K,X){let H=e7();if(!j3){let J=document.createElement("canvas");J.width=J.height=1,j3=J.getContext("2d")}j3.setTransform($.getTransform());let U=new H($);U.mirror=j3;try{K(U,...X)}catch(J){if(J instanceof K0)return null;throw J}return U.ops}function w5($,K,X,H){let U=X;while(U<K.length){let J=Math.min(K.length,U+1536);for(;U<J;U+=3)if(K[U]===0)$[K[U+1]]=K[U+2];else $[K[U+1]](...K[U+2]);if(performance.now()>=H)break}return U}var x8=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-4wxth3c9.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-kyb17t4c.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:0.04},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-5ymxe2f6.js")},{id:"pku-weiming-lake",view:{azimuth:-111,tilt:28,extent:220},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0,extent:36,low:0.32,phone:{extent:44,low:0.3}},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-ztnwgpy2.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-73gwdc7a.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:118,tilt:21,extent:44,low:0.18,look:[454.3,136],phone:{azimuth:118,extent:38,low:0.35,look:[454.3,127]}},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-1nt3sfvv.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-zbqv9ybp.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-evdc107r.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-66t7zype.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-qwkkkz2h.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-z4c28yvh.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-tm7mvacj.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-wwq0svtq.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-tn4vmzcx.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-3c6nc30a.js")},{id:"pku-sanjiaodi",view:{azimuth:-30,extent:32,phone:{extent:36,low:0.32}},campus:"pku",replaces:[],place:"way/1100981978",at:[30.2,444.6],radius:16,load:()=>import("./sanjiaodi-2k092mh3.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-sp31x5de.js")},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-7chrqvvp.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-7chrqvvp.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-7chrqvvp.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-7chrqvvp.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-7chrqvvp.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-7chrqvvp.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-100,tilt:14,low:0.05,phone:{azimuth:-90,tilt:14,low:0.3},extent:46,front:[228,178],wall:22.5,roof:0.25},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-0trf06zr.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-4twrs462.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-x9psqqn6.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-egmasp92.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-s2x7ajmt.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-3tt1vf9h.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-3tt1vf9h.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-3tt1vf9h.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-3tt1vf9h.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-900vw9y4.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-900vw9y4.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-ba8hmd97.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-prgfkmys.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-qvhmszxb.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-a33pmrj1.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-3gsxhnw8.js")},{id:"pku-nongyuan",view:{azimuth:135,tilt:16,extent:30,low:0.3,front:[212,457],phone:{tilt:16,extent:48,low:0.25}},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-ym5effn6.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-0dtb1n92.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-s9ak1qw4.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-r9j82zt7.js")},{id:"pku-dorms28",view:{azimuth:90,tilt:16,extent:50,low:0.3,phone:{tilt:16,extent:45}},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-9ap9k1wr.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-jngpzv85.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-d4zfeffr.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-xmbaffje.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-ka6zkz9k.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-j4hd9fnd.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-j4hd9fnd.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-j4hd9fnd.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-canteen",view:{azimuth:90,tilt:18,extent:30,low:0.3,front:[29.2,310.5]},campus:"pku",replaces:[],at:[11.6,307.2],radius:24,clip:{model:"way/446944417",boxes:[[26.7,0,304.8,31,9,317]]},load:()=>import("./yannan-canteen-dhnq8pse.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-mwr5xgd3.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-mwr5xgd3.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-mwr5xgd3.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-mwr5xgd3.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-mwr5xgd3.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-mwr5xgd3.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-mwr5xgd3.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-mwr5xgd3.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-mwr5xgd3.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-mwr5xgd3.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-276d9sgg.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-276d9sgg.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-276d9sgg.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-276d9sgg.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-276d9sgg.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-276d9sgg.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-0sptfe0h.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-0sptfe0h.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-0sptfe0h.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-0sptfe0h.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-guanghua",view:{azimuth:50,tilt:28,extent:45,low:0.3,front:[281.5,-306.3],look:[288,-311],phone:{extent:76,low:0,look:[281.5,-306.3]}},campus:"pku",replaces:["way/240825567"],at:[300,-300],radius:60,load:()=>import("./guanghua-5theccdj.js")},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-dxnjn2w0.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0,look:[1218.5,-866.3],extent:24,low:0,phone:{look:[1218.5,-866.3]}},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-60b8z7nh.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-wsn2zwqg.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997]},campus:"thu",replaces:["way/83805067","way/1337329588"],load:()=>import("./xuetang-h45xkb1x.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-8qhpag3q.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-w7gx8gm8.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-v3vezmyg.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-pajx52ry.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-x4ap4gg8.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-7jtsjhhf.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-7v93db25.js")},{id:"thu-old-library",view:{azimuth:-35,tilt:14,extent:60,low:0.3,front:[1280,-1274],phone:{extent:45}},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-x1gw1m2h.js")},{id:"thu-new-xuetang",view:{azimuth:-90,tilt:14,extent:64,low:0.35,front:[1613.5,-926],wall:17,roof:0.3,near:45,phone:{tilt:20,extent:78,low:0.22}},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-gpq4q5yg.js")},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-8wfnm9zn.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-pspe82mr.js")},{id:"thu-zijing",view:{azimuth:20},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-e2wkgekx.js")},{id:"thu-guanchou",view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:0.25},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-vzwx81kk.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-z21ew8e0.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-bmstndp1.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-6fkr20kx.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-hhanscdd.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-d99tarvh.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-9wdaq7ts.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-zrsb5j0x.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-18k7gb5f.js")},{id:"thu-qingfenyuan",view:{azimuth:-90,tilt:25,extent:36,front:[1518.6,-1410],wall:15.4,roof:0.25,phone:{extent:0}},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-8vgwwdzc.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-bm2r9r53.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-bm2r9r53.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-bm2r9r53.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:-40,tilt:10,extent:55,low:0.3,front:[1650.8,-1015.4],phone:{extent:50,low:0.3}},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-305hwpy3.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-kxa9vbw2.js")},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-nm3b7f52.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-6rghx7ny.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-8cddnxgr.js")},{id:"thu-lingling-pavilion",view:{azimuth:0},campus:"thu",replaces:["way/1070554929"],load:()=>import("./lingling-pavilion-hyg683nk.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-37w43nef.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-37w43nef.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-sq110sf7.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-kpmp61eg.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-8g4zb1sh.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-01qh8j3p.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-9pbs3n3k.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:0.36},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-zbdqj817.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-xjtkvzhj.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-fsa654t0.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-5mqe8v23.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-5k64et90.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-a10fd40z.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-g2vfrcv6.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-0h70bewt.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-g56q4687.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-2bvcnztv.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-e3fzphgx.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-5sysdw4e.js")}],X0=[8000,20000,40000],b5=[[453.4,134.8,7]];function Q0($){let K=x8.find((X)=>X.view&&(X.replaces.includes($)||X.place===$||X.clip?.model===$));return K?{tilt:25,...K.view}:null}function g5($={}){let K={...T1,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new v1.Vector3(...v5($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},flood:{value:new v1.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)},groundLevel:{value:$.ground??-1e4},planSide:{value:$.planSide??0}},X={};if($.flat)X.FLAT=1;if($.batch)X.BATCH=1;if($.vine)X.VINE=1;if($.lawn)X.LAWN=1;if($.roofTiles)X.ROOF_TILES=1;return new v1.ShaderMaterial({uniforms:K,vertexColors:!0,side:$.side??v1.FrontSide,defines:X,vertexShader:`
      varying vec3 world,vNormal,vColor,vLocal;varying vec2 vUv;varying float vGlow;
      #ifdef BATCH
      attribute float glowAmount,slot;uniform sampler2D hiddenTex;uniform float hiddenCount;
      #endif
      void main(){
        #ifdef BATCH
        if(texture2D(hiddenTex,vec2((slot+.5)/hiddenCount,.5)).r>.5){gl_Position=vec4(3.,3.,3.,1.);return;}
        vGlow=glowAmount;
        #else
        vGlow=0.;
        #endif
        vec4 w=modelMatrix*vec4(position,1.);world=w.xyz;vLocal=position;
        vNormal=normalize(mat3(modelMatrix)*normal);vColor=color;vUv=uv;
        gl_Position=projectionMatrix*viewMatrix*w;
      }`,fragmentShader:`
      ${k2}
      uniform sampler2D map;uniform float hasMap,snowCover,wetness,alphaCut,glow,fillAmount,groundLevel,planSide;uniform vec3 tintColor;uniform vec3 flood;
      varying vec3 world,vNormal,vColor,vLocal;varying vec2 vUv;varying float vGlow;
      void main(){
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
        gl_FragColor=vec4(c,frameAlpha(world.y));
      }`})}var Y0=new WeakMap;function x5($){if(Y0.has($))return Y0.get($);let K=$.image,X=Math.max(8,Math.min(256,K?.width||0,K?.height||0)),H=()=>[1,1,1,1];try{let U=document.createElement("canvas");U.width=U.height=X;let J=U.getContext("2d",{willReadFrequently:!0});J.drawImage(K,0,0,X,X);let G=J.getImageData(0,0,X,X).data,Q=new Float64Array((X+1)*(X+1)*4);for(let W=0;W<X;W++)for(let Y=0;Y<X;Y++)for(let M=0;M<4;M++){let V=((W+1)*(X+1)+Y+1)*4+M;Q[V]=G[(W*X+Y)*4+M]/255+Q[V-4]+Q[V-(X+1)*4]-Q[V-(X+1)*4-4]}let N=(W,Y,M,V,D)=>{let _=(M-W)*(V-Y);for(let F=0;F<4;F++)D[F]+=Q[(V*(X+1)+M)*4+F]-Q[(Y*(X+1)+M)*4+F]-Q[(V*(X+1)+W)*4+F]+Q[(Y*(X+1)+W)*4+F];return _},B=(W,Y)=>{if(Y-W>=1)return[[0,X]];let M=W-Math.floor(W),V=M+(Y-W),D=Math.floor(M*X),_=Math.max(D+1,Math.ceil(V*X));return _<=X?[[D,_]]:[[D,X],[0,_-X]]};H=(W,Y,M,V)=>{let D=[0,0,0,0],_=0;if($.flipY){let F=1-V;V=1-Y,Y=F}for(let[F,j]of B(W,M))for(let[E,A]of B(Y,V))_+=N(F,E,j,A,D);return D.map((F)=>F/Math.max(1,_))}}catch{}return Y0.set($,H),H}function $6($,K){let X=[],H=[],U=[],J=[];$.updateMatrixWorld(!0);let G=new v1.Vector3;return $.traverse((Q)=>{if(!Q.isMesh)return;let N=Q.geometry.index?Q.geometry.toNonIndexed():Q.geometry,B=Q.material.uniforms||{},W=N.attributes.position,Y=N.attributes.color,M=N.attributes.uv,V=B.hasMap?.value>0.5?B.map.value:null,D=V?x5(V):null,_=B.tintColor?.value||{x:1,y:1,z:1},F=B.glow?.value||0,j=B.flood?.value;for(let E=0;E+2<W.count;E+=3){let A=[1,1,1,1];if(D&&M){let O=[M.getX(E),M.getX(E+1),M.getX(E+2)],L=[M.getY(E),M.getY(E+1),M.getY(E+2)];A=D(Math.min(...O),Math.min(...L),Math.max(...O)+0.0001,Math.max(...L)+0.0001)}for(let O=E;O<E+3;O++){G.fromBufferAttribute(W,O).applyMatrix4(Q.matrixWorld),X.push(G.x,G.y,G.z);let L=Y?Y.getX(O):1,z=Y?Y.getY(O):1,S=Y?Y.getZ(O):1;H.push(L*_.x*A[0],z*_.y*A[1],S*_.z*A[2]);let Z1=j?.x>0?j.x*Math.exp(-Math.max(0,G.y-j.y)/j.z)*(0.3*L*_.x*A[0]+0.59*z*_.y*A[1]+0.11*S*_.z*A[2])*1.1:0;U.push(F*(1-A[3])+Z1),J.push(K)}}}),{pos:X,col:H,glow:U,slots:J}}function v5($){let K=typeof $==="string"?parseInt($.slice(1),16):$;return[(K>>16&255)/255,(K>>8&255)/255,(K&255)/255]}function J6($,K){let X=[],H=0;for(let Y of $){let M=Y.geometry;if(M.index)M=M.toNonIndexed();if(Y.matrix)M=M.clone().applyMatrix4(Y.matrix);if(!M.attributes.normal)M.computeVertexNormals();let V=M.attributes.position.array,D=M.attributes.normal.array,_=M.attributes.uv?.array,F=V.length/3;if(Y.uv){let[j,E,A,O]=Y.uv,L=new Float32Array(F*2);for(let z=0;z<F;z++){let S=_?Math.min(1,Math.max(0,_[2*z])):0.5,Z1=_?Math.min(1,Math.max(0,_[2*z+1])):0.5;L[2*z]=j+S*A,L[2*z+1]=E+(1-Z1)*O}_=L}X.push({part:Y,p:V,n:D,uv:_,count:F}),H+=F}let U=new Float32Array(H*3),J=new Float32Array(H*3),G=new Float32Array(H*3),Q=new Float32Array(H*2),N=0;for(let{part:Y,p:M,n:V,uv:D,count:_}of X){if(U.set(M,N*3),J.set(V.length===M.length?V:V.subarray(0,M.length),N*3),Y.colors)G.set(Y.colors.length>_*3?Y.colors.slice(0,_*3):Y.colors,N*3);else{let[F,j,E]=v5(Y.color??16777215);for(let A=N*3,O=(N+_)*3;A<O;A+=3)G[A]=F,G[A+1]=j,G[A+2]=E}if(D)Q.set(D.length>_*2?D.subarray(0,_*2):D,N*2);N+=_}let B=new v1.BufferGeometry;B.setAttribute("position",new v1.BufferAttribute(U,3)),B.setAttribute("normal",new v1.BufferAttribute(J,3)),B.setAttribute("color",new v1.BufferAttribute(G,3)),B.setAttribute("uv",new v1.BufferAttribute(Q,2)),B.computeBoundingSphere(),B.computeBoundingBox();let W=new v1.Mesh(B,K);return W.layers.enable(2),W}function Z6($){let K=0;return $.traverse((X)=>{if(X.isMesh){let H=X.geometry;K+=(H.index?H.index.count:H.attributes.position.count)/3}}),K}function b8($){$.traverse((K)=>{if(K.geometry)K.geometry.dispose();let X=Array.isArray(K.material)?K.material:K.material?[K.material]:[];for(let H of X){for(let U of Object.keys(H.uniforms||{}))if(U==="map"&&H.uniforms.map.value)H.uniforms.map.value.dispose();H.dispose()}})}function f5($,K,X,H,U=()=>{}){let J=0,G=()=>{clearTimeout(J),J=setTimeout(U,700)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},motion(){},pick(){},top(){return null},dispose(){}};let Q=new v1.Group;Q.name="landmarks",$.add(Q);let N=new v1.Frustum,B=new v1.Matrix4,W=[];for(let I of x8){if(!I.load)continue;let k=K.find((K1)=>K1.campus===I.campus);if(!k)continue;let y=I.replaces.map((K1)=>k.models.find((P)=>P.id===K1)).filter(Boolean);if(I.replaces.length&&!y.length)continue;let s=I.clip&&k.models.find((K1)=>K1.id===I.clip.model);if(I.clip&&!s)continue;if(s&&!y.length)y.push(s);let l=new v1.Box3;if(y.length&&!I.at)for(let K1 of y)l.expandByPoint(new v1.Vector3(...K1.bounds.slice(0,3))),l.expandByPoint(new v1.Vector3(...K1.bounds.slice(3)));else{let[K1,P]=I.at,w=X(K1,P),n=I.radius;l.set(new v1.Vector3(K1-n,w-1,P-n),new v1.Vector3(K1+n,w+n*1.5,P+n))}let Q1=y[0],N1=Q1?{origin:Q1.origin,bounds:Q1.bounds,ground:Q1.bounds[1],center:{x:(Q1.bounds[0]+Q1.bounds[3])/2,z:(Q1.bounds[2]+Q1.bounds[5])/2},size:{x:Q1.bounds[3]-Q1.bounds[0],y:Q1.bounds[4]-Q1.bounds[1],z:Q1.bounds[5]-Q1.bounds[2]}}:{origin:[I.at[0],X(...I.at),I.at[1]],bounds:l.min.toArray().concat(l.max.toArray()),ground:X(...I.at),center:{x:I.at[0],z:I.at[1]},size:{x:I.radius*2,y:I.radius*1.5,z:I.radius*2}};W.push({spec:I,region:k,anchor:N1,box:l,size:l.getSize(new v1.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:W.length,baked:null})}let Y=Math.max(1,W.length),M=new Uint8Array(Y).fill(255),V=new v1.DataTexture(M,Y,1,v1.RedFormat,v1.UnsignedByteType);V.needsUpdate=!0;let D=g5({batch:!0,flat:!0,side:v1.DoubleSide,snow:0.8,wet:0.4,hidden:V,hiddenCount:Y}),_=new Map,F=!1;function j(I,k){let y=k?255:0;if(M[I.slot]===y)return;M[I.slot]=y,V.needsUpdate=!0}function E(){F=!1;for(let[I,k]of _){if(!k.dirty)continue;k.dirty=!1;let y=W.filter((i)=>i.spec.campus===I&&i.baked),s=y.reduce((i,L1)=>i+L1.baked.slots.length,0),l=new Float32Array(s*3),Q1=new Float32Array(s*3),N1=new Float32Array(s),K1=new Float32Array(s),P=0;for(let i of y)l.set(i.baked.pos,P*3),Q1.set(i.baked.col,P*3),N1.set(i.baked.glow,P),K1.set(i.baked.slots,P),P+=i.baked.slots.length;let w=new v1.BufferGeometry;w.setAttribute("position",new v1.BufferAttribute(l,3)),w.setAttribute("color",new v1.BufferAttribute(Q1,3)),w.setAttribute("glowAmount",new v1.BufferAttribute(N1,1)),w.setAttribute("slot",new v1.BufferAttribute(K1,1)),w.setAttribute("normal",new v1.BufferAttribute(new Float32Array(s*3),3)),w.setAttribute("uv",new v1.BufferAttribute(new Float32Array(s*2),2));let n=new v1.Box3;for(let i of y)n.union(i.baked.box);if(w.boundingBox=n,w.boundingSphere=n.isEmpty()?new v1.Sphere:n.getBoundingSphere(new v1.Sphere),k.mesh)k.mesh.geometry.dispose(),k.mesh.geometry=w;else{k.mesh=new v1.Mesh(w,D),k.mesh.renderOrder=K8,k.mesh.layers.enable(2),k.mesh.userData.batch=I,k.mesh.frustumCulled=!0;let i=k.mesh;I8(i,()=>{Q.add(i),G(),H()})}}G(),H()}function A(I,k){I.baked=$6(k,I.slot),I.baked.box=j5(I.baked.pos),I.baked.textureSize=Q2().textureSize,b8(k);let y=_.get(I.spec.campus)||{mesh:null,dirty:!1};if(_.set(I.spec.campus,y),y.dirty=!0,!F)F=!0,setTimeout(E,120)}function O(I,k,y=!1){let l=Q2().textureSize,Q1=[];return{THREE:v1,detail:k,budget:X0[k],anchor:I.anchor,ground:X,textureSize:l,paints:Q1,material:(N1)=>g5({ground:I.anchor.ground,planSide:Math.min(I.anchor.size.x,I.anchor.size.z),...I.spec.floodlit?{flood:{strength:I.spec.floodlit,base:I.anchor.ground,reach:I.spec.floodReach}}:{},...N1}),merge:J6,dispose:b8,canvas(N1,K1,P){let w=Math.min(1,l/Math.max(N1,K1)),n=document.createElement("canvas");n.width=Math.max(1,Math.round(N1*w)),n.height=Math.max(1,Math.round(K1*w));let i=n.getContext("2d",y?{willReadFrequently:!0}:void 0);i.scale(w,w);for(let z1 of[P].flat())Q1.push({c:i,draw:z1,args:[N1,K1]});let L1=new v1.CanvasTexture(n);return Q1.textures=[...Q1.textures||[],L1],L1.flipY=!1,L1.anisotropy=4,L1.wrapS=L1.wrapT=v1.RepeatWrapping,L1}}}let L=null;function z(I,k,y=!1){let s=y?"far":k,l=Q2().textureSize,Q1=I.prebuilt.get(s);if(Q1){if(I.prebuilt.delete(s),Q1.textureSize===l)return Q1.object;b8(Q1.object)}if(L)return null;try{let N1=O(I,k,y),K1=I.module.build(N1),P=Z6(K1);if(P>X0[k])console.warn("Landmark",I.spec.id,"detail",k,"uses",P,"triangles (budget",X0[k]+")");let w=[...N1.paints];if(y)for(let n of N1.paints.textures||[])w.push(()=>x5(n));if(!w.length)return K1;return L={entry:I,key:s,object:K1,steps:w,textures:N1.paints.textures||[],textureSize:l,bake:y},null}catch(N1){return console.error("Landmark",I.spec.id,N1),I.failed=Date.now()+60000,null}}function S(){let I=L,k=performance.now(),y=k+8;try{do{if(I.ops){if(I.at=w5(I.ops.c,I.ops.list,I.at,y),I.at<I.ops.list.length)break;I.ops=null;continue}if(performance.now()>k+3)break;let s=I.steps.shift();if(typeof s==="function"){s();continue}let l=k5(s.c,s.draw,s.args);if(l)I.ops={c:s.c,list:l},I.at=0;else s.draw(s.c,...s.args)}while((I.steps.length||I.ops)&&performance.now()<y)}catch(s){return console.error("Landmark",I.entry.spec.id,s),I.entry.failed=Date.now()+60000,L=null,b8(I.object),!0}if(I.steps.length||I.ops)return!1;for(let s of I.textures)s.needsUpdate=!0;return L=null,I.entry.prebuilt.set(I.key,{object:I.object,textureSize:I.textureSize}),!0}let Z1=(I,k,y)=>{let s=Q2().textureSize;if(y)return I.baked?.textureSize===s;return(I.pending.get(k)||I.built.get(k))?.userData.textureSize===s};function a(I,k,y){let s=y?"far":k;if(I.shown===s&&Z1(I,k,y))return;if(y){if(!Z1(I,0,!0)){let l=z(I,0,!0);if(!l)return;A(I,l)}for(let l of I.built.values())l.visible=!1;j(I,!1)}else{if(!Z1(I,k,!1)){let l=Q2().textureSize,Q1=z(I,k);if(!Q1)return;Q1.userData.textureSize=l,Q1.name=I.spec.id,Q1.traverse((N1)=>{if(N1.isMesh){if(!N1.userData.noShadow)N1.layers.enable(2);if(N1.userData.landmark=I,!N1.material.transparent)N1.renderOrder=K8}}),I.pending.set(k,Q1),I8(Q1,()=>{if(I.pending.get(k)!==Q1){b8(Q1);return}I.pending.delete(k);let N1=I.built.get(k);if(N1)Q.remove(N1),b8(N1);I.built.set(k,Q1),Q1.visible=I.shown===k,Q.add(Q1),G(),H()})}for(let[l,Q1]of I.built)Q1.visible=l===k;j(I,!0)}if(I.shown=s,!I.hidden){I.hidden=!0;for(let l of I.spec.replaces)I.region.architecture.replace(l,!0);if(I.spec.clip){let l=I.anchor.ground;I.clipBoxes??=I.spec.clip.boxes.map(([Q1,N1,K1,P,w,n])=>[Q1,N1+l,K1,P,w+l,n]),I.region.architecture.clip(I.spec.clip.model,I.clipBoxes,!0)}G()}H()}let t=new Map,r=0,f=!1,d=globalThis.requestIdleCallback?(I)=>requestIdleCallback(I,{timeout:250}):(I)=>setTimeout(I,30);function b(){if(r=0,L){if(S()){if(e)B1(...e)}if(L||t.size)r=d(b);return}let I=null;for(let[k,y]of t)if(!I||y.priority>I[1].priority)I=[k,y];if(!I)return;if(f&&!I[0].prebuilt.has(I[1].far?"far":I[1].detail)&&!Z1(I[0],I[1].detail,I[1].far)){r=setTimeout(b,200);return}if(t.delete(I[0]),a(I[0],I[1].detail,I[1].far),t.size||L)r=d(b)}function T(I,k,y,s){if(Z1(I,k,y)){t.delete(I),a(I,k,y);return}if(t.set(I,{detail:k,far:y,priority:s}),!r)r=d(b)}function X1(I){if(I.shown===null)return;for(let k of I.built.values())k.visible=!1;if(I.baked)j(I,!1);I.shown=null,H()}let e=null;function B1(I,k,y){e=[I,k,y],B.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),N.setFromProjectionMatrix(B);let s=Q2();for(let l of W){if(!N.intersectsBox(l.box)){t.delete(l),X1(l);continue}let Q1=l.size*k.clientHeight/y,N1=Math.min(s.landmarkDetail,Q1>520?2:Q1>140?1:0),K1=Q1<=140;if(l.module){T(l,N1,K1,Q1);continue}if(l.loading||Date.now()<l.failed)continue;l.loading=!0,l.spec.load().then((P)=>{if(l.module=P.default,l.loading=!1,e)B1(...e)}).catch((P)=>{l.loading=!1,l.failed=Date.now()+30000,console.warn("Landmark module",l.spec.id,P)})}}g2(()=>{let I=Q2();for(let k of W){for(let[y,s]of k.built)if(y>I.landmarkDetail){if(Q.remove(s),b8(s),k.built.delete(y),k.shown===y)k.shown=null}for(let y of k.pending.keys())if(y>I.landmarkDetail)k.pending.delete(y)}if(e)B1(...e)});let G1=new WeakMap;return{update:B1,motion(I){f=I},state(){let I=e;if(!I)return[];return W.filter((k)=>N.intersectsBox(k.box)).map((k)=>({id:k.spec.id,shown:k.shown,pixels:Math.round(k.size*I[1].clientHeight/I[2]),queued:t.has(k),built:[...k.built.keys()],painting:L?.entry===k}))},top(I){let k=W.find((s)=>s.spec.place===I||s.spec.replaces.includes(I)||s.spec.clip?.model===I),y=k&&[...k.built.values()].find((s)=>s.visible);if(!y)return null;if(!G1.has(y))G1.set(y,new v1.Box3().setFromObject(y).max.y);return G1.get(y)},pick(I){let k=I.intersectObjects(Q.children.filter((y)=>y.visible),!0);for(let y of k){let s=y.object.userData.landmark;if(y.object.userData.batch){if(s=W[y.object.geometry.attributes.slot.getX(y.face.a)],!s||M[s.slot])continue}if(!s)continue;let l=s.spec.place||s.spec.replaces[0]||s.spec.clip?.model;if(l)return{id:l,distance:y.distance}}},group:Q}}var M0=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],r8=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],y5=800,h5=globalThis.requestIdleCallback?($)=>requestIdleCallback($,{timeout:200}):($)=>setTimeout($,16),O8={...T1,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1}},u5=`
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
${k2}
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
      float lobe=.66+.34*max(0.,dot(clumpN,envSun));
      // Leaves: two octaves of value noise; low values open gaps into the dark crown, more of
      // them toward a clump's edge, so outlines fray instead of drawing cells.
      float leaf=leafNoise(vWorld*7.)*.6+leafNoise(vWorld*17.+5.)*.4;
      float gap=smoothstep(.30,.52,leaf+.22*inner-.10);
      vec3 mean=textureLod(treeAtlas,vUv,5.).rgb;
      // Floor .48 (was .36): creases between clumps stay readable but the crown no longer goes
      // near-black inside — photos (未名湖 autumn, 博雅塔) show light reaching well into the mass.
      vec3 leafy=mean*(.84+.30*id)*lobe*mix(.48,1.06,gap)*(.86+.28*leaf);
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
  if(clumpOn>0.)n=normalize(mix(n,clumpN,.6*clumpOn));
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
    color+=ink*envBeam*(back*.28*vAo+facing*rim*rim*.34*lit);
    // Skylight bounced up from the lawn and paving lifts the undersides (and a little the sides).
    color+=ink*envSky*(max(0.,-n.y)*.16+.05*(1.-abs(n.y)));
  }
  gl_FragColor=vec4(color,frameAlpha(vWorld.y));
}`;async function K6($){let K=await D2("art/3d/"+$,{read:"blob"});return new Response(K.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function X6($,K,X){let H=K.templates[X],J=H.vertexCount,G=H.vertexOffset*16,Q=new DataView($),N=new Float32Array(J*3),B=new Int8Array(J*3),W=new Uint16Array(J*2),Y=new Uint8Array(J),M=new Uint8Array(J),V=new Uint8Array(J);for(let _=0;_<J;_++){let F=G+_*16;for(let j=0;j<3;j++)N[3*_+j]=Q.getInt16(F+2*j,!0)/64,B[3*_+j]=Q.getInt8(F+6+j);Y[_]=Q.getUint8(F+9),W[2*_]=Q.getUint16(F+10,!0),W[2*_+1]=Q.getUint16(F+12,!0),M[_]=Q.getUint8(F+14),V[_]=Q.getUint8(F+15)}let D=new m1.BufferGeometry;return D.setAttribute("position",new m1.BufferAttribute(N,3)),D.setAttribute("normal",new m1.BufferAttribute(B,3,!0)),D.setAttribute("uv",new m1.BufferAttribute(W,2,!0)),D.setAttribute("kind",new m1.BufferAttribute(Y,1)),D.setAttribute("drop",new m1.BufferAttribute(M,1)),D.setAttribute("ao",new m1.BufferAttribute(V,1)),D.setIndex(new m1.BufferAttribute(new Uint16Array($,K.vertexBytes+H.indexOffset*2,H.indexCount),1)),D}function Y6($){let K=$.attributes.kind.array,X=$.attributes.position.array,H=$.index.array,U=[],J=[];for(let V=0;V<K.length;V++)if(K[V]===2)J.push(V);for(let V=0;V<H.length;V+=3)if(K[H[V]]===4)U.push(H[V],H[V+1],H[V+2]);if(J.length<8)return null;let G=0,Q=0,N=J[0],B=J[0];for(let V of J){if(G+=X[V*3],Q+=X[V*3+2],X[V*3+1]>X[N*3+1])N=V;if(X[V*3+1]<X[B*3+1])B=V}G/=J.length,Q/=J.length;let W=[,,,,,,].fill(-1),Y=[,,,,,,].fill(-1);for(let V of J){if(V===N||V===B)continue;let D=X[V*3]-G,_=X[V*3+2]-Q,F=D*D+_*_,j=Math.floor((Math.atan2(_,D)/Math.PI+1)*3)%6;if(F>Y[j])Y[j]=F,W[j]=V}let M=W.filter((V)=>V>=0);if(M.length<3)return null;for(let V=0;V<M.length;V++){let D=M[V],_=M[(V+1)%M.length];U.push(N,D,_,B,_,D)}return U}function Q6($,K,X){let J=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],G=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],Q=[150,170,230,230,170,150],N=[0.5,0.75,0.5,0.6666666666666666],B=[],W=[],Y=[],M=[],V=[],D=[],_=[],F=[];for(let A of $){let O=0,L=Math.abs(Math.sin(A[0][0]*12.9898+A[0][1]*78.233)*43758.5453)%1;for(let z=0;z<A.length;z++){let[S,Z1]=A[z],[a,t]=A[Math.max(0,z-1)],[r,f]=A[Math.min(A.length-1,z+1)],d=r-a,b=f-t,T=Math.hypot(d,b)||1;if(d/=T,b/=T,z)O+=Math.hypot(S-a,Z1-t);let X1=b,e=-d,B1=K(S,Z1),G1=N[0]+(N[1]-N[0])*Math.abs(O/4%2-1),I=B.length/3;if(J.forEach(([k,y],s)=>{B.push(S+X1*k,B1+y,Z1+e*k),W.push(Math.round(X1*G[s][0]*127),Math.round(G[s][1]*127),Math.round(e*G[s][0]*127)),Y.push(Math.round(G1*65535),Math.round((N[2]+(N[3]-N[2])*s/5)*65535)),M.push(2),V.push(0),D.push(Q[s]),_.push(6,L,1)}),z)for(let k=0;k<5;k++){let y=I-6+k,s=I+k;F.push(y,s,y+1,y+1,s,s+1)}}}let j=new m1.BufferGeometry;j.setAttribute("position",new m1.BufferAttribute(new Float32Array(B),3)),j.setAttribute("normal",new m1.BufferAttribute(new Int8Array(W),3,!0)),j.setAttribute("uv",new m1.BufferAttribute(new Uint16Array(Y),2,!0)),j.setAttribute("kind",new m1.BufferAttribute(new Uint8Array(M),1)),j.setAttribute("drop",new m1.BufferAttribute(new Uint8Array(V),1)),j.setAttribute("ao",new m1.BufferAttribute(new Uint8Array(D),1)),j.setAttribute("treeInfo",new m1.BufferAttribute(new Float32Array(_),3)),j.setIndex(new m1.BufferAttribute(new Uint32Array(F),1)),j.computeBoundingSphere();let E=new m1.Mesh(j,X);return E.renderOrder=K8,E.layers.enable(3),E}function B0($,K,X,H,U,J,G=new Set,Q=[]){let N=new m1.Group;$.add(N);let B=new Set(z5.map(([K1,P])=>K1+","+P)),W=(K1)=>b5.some(([P,w,n])=>(K1[1]-P)**2+(K1[2]-w)**2<n*n),Y=[],M=[];K.forEach((K1,P)=>{if(!B.has(K1[1]+","+K1[2])&&!W(K1)&&!G.has(K1))Y.push(K1),M.push(Number(U[P])||0)});let V=new Uint8Array(Y.length),D=new Uint8Array(Y.length),_=new m1.ShaderMaterial({uniforms:O8,vertexShader:u5,fragmentShader:p5,side:m1.DoubleSide,defines:{INSTANCED:1}}),F=new m1.ShaderMaterial({uniforms:O8,vertexShader:u5,fragmentShader:p5,side:m1.DoubleSide}),j=new m1.Object3D,E=new Map,A=new Map,O=!1,L,z=r8[Q2().treeDetail]||r8[2],S=[],Z1=!1,a=null,t=0,r=null,f=!1,d=()=>!Q2().treeDetail;O8.treeClumps.value=d()?0:1;let b=new Set,T=0,X1=(K1)=>Math.abs(Math.round(K1[1]*7+K1[2]*13))%2,e=(K1)=>Math.abs(Math.sin(K1[1]*12.9898+K1[2]*78.233)*43758.5453)%1,B1=(K1)=>{let[,P,w,n]=K1;return j.position.set(P,H(P,w),w),j.rotation.set(0,Math.abs(P*19+w*37)%6.28,0),j.scale.setScalar(n),j.updateMatrix(),j.matrix};function G1(K1){let P=M[K1];return P===1?5:P===2?7:P===3?4:P===4?2:P===5?9:0}let I=B8.then(()=>Promise.all([K6("trees-species.bin.gz"),D2("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((K1)=>K1.ok?K1.json():null).catch(()=>null),t2(()=>w2("art/3d/tree-atlas.webp")),T8()])).then(([K1,P,w,n])=>{n.flipY=!1,n.anisotropy=4,n.generateMipmaps=!0,n.minFilter=m1.LinearMipmapLinearFilter,O8.treeAtlas.value=n,O8.treeBark.value=P.barkCells.map((M1)=>new m1.Vector4(...M1));let i=new Map;K.forEach((M1,_1)=>i.set(M1,_1)),Y.forEach((M1,_1)=>{let D1=w?.species?.[i.get(M1)];V[_1]=D1===void 0?G1(_1):parseInt(D1,36),D[_1]=w?.paint?.[i.get(M1)]==="1"?16:0;let h1=w?.scale?.[i.get(M1)];if(h1)Y[_1]=[M1[0],M1[1],M1[2],h1]});let L1=new Map,z1=(M1)=>{if(!L1.has(M1))L1.set(M1,X6(K1,P,M1));return L1.get(M1)},I1=(M1,_1)=>{let D1=0,h1=0,d1=0,u1=M1.map((P1)=>{let k1=z1(M0[V[P1]]+(_1?"-farlow-":"-far-")+X1(Y[P1]));return D1+=k1.attributes.position.count,h1+=k1.index.count,k1.userData.coarse??=Y6(k1)||Array.from(k1.index.array),d1+=k1.userData.coarse.length,k1}),q=new Float32Array(D1*3),g=new Int8Array(D1*3),c=new Uint16Array(D1*2),h=new Uint8Array(D1),x=new Uint8Array(D1),V1=new Uint8Array(D1),E1=new Float32Array(D1*3),A1=new Uint32Array(h1),O1=new Uint32Array(d1),C1=new Map,Y1=0,R1=0,p1=0;M1.forEach((P1,k1)=>{let y1=u1[k1],o1=y1.attributes.position.count,g1=B1(Y[P1]).elements,b1=y1.attributes.position.array,K2=y1.attributes.normal.array,l1=V[P1],G2=e(Y[P1]);for(let X2=0,I2=3*Y1;X2<o1;X2++,I2+=3){let P2=b1[3*X2],V2=b1[3*X2+1],b2=b1[3*X2+2];q[I2]=g1[0]*P2+g1[4]*V2+g1[8]*b2+g1[12],q[I2+1]=g1[1]*P2+g1[5]*V2+g1[9]*b2+g1[13],q[I2+2]=g1[2]*P2+g1[6]*V2+g1[10]*b2+g1[14];let A2=K2[3*X2],$8=K2[3*X2+1],e1=K2[3*X2+2],V8=g1[0]*A2+g1[4]*$8+g1[8]*e1,j2=g1[1]*A2+g1[5]*$8+g1[9]*e1,d2=g1[2]*A2+g1[6]*$8+g1[10]*e1,$2=127/(Math.hypot(V8,j2,d2)||1);g[I2]=Math.round(V8*$2),g[I2+1]=Math.round(j2*$2),g[I2+2]=Math.round(d2*$2),E1[I2]=l1,E1[I2+1]=G2,E1[I2+2]=1}c.set(y1.attributes.uv.array,Y1*2),h.set(y1.attributes.kind.array,Y1),x.set(y1.attributes.drop.array,Y1),V1.set(y1.attributes.ao.array,Y1);for(let X2=0;X2<y1.index.count;X2++)A1[R1+X2]=y1.index.array[X2]+Y1;for(let X2 of y1.userData.coarse)O1[p1++]=X2+Y1;C1.set(P1,{start:Y1,count:o1,template:y1}),Y1+=o1,R1+=y1.index.count});let x1=new m1.BufferGeometry;x1.setAttribute("position",new m1.BufferAttribute(q,3)),x1.setAttribute("normal",new m1.BufferAttribute(g,3,!0)),x1.setAttribute("uv",new m1.BufferAttribute(c,2,!0)),x1.setAttribute("kind",new m1.BufferAttribute(h,1)),x1.setAttribute("drop",new m1.BufferAttribute(x,1)),x1.setAttribute("ao",new m1.BufferAttribute(V1,1)),x1.setAttribute("treeInfo",new m1.BufferAttribute(E1,3)),x1.setIndex(new m1.BufferAttribute(A1,1));let u=new m1.Mesh(x1,F);u.renderOrder=K8,u.layers.enable(3),u.userData.full=x1.index,u.userData.coarse=new m1.BufferAttribute(O1,1),x1.computeBoundingSphere();for(let P1 of C1.values())P1.mesh=u;return{mesh:u,refs:C1}},J1=()=>{let M1=new Map;return Y.forEach((_1,D1)=>{let h1=[Math.floor(_1[1]/y5),Math.floor(_1[2]/y5)].join("/");if(!M1.has(h1))M1.set(h1,[]);M1.get(h1).push(D1)}),[...M1.values()]},H1=(M1,_1)=>{for(let D1 of S)N.remove(D1),D1.geometry.dispose();S=[],E.clear(),Z1=_1,a=null;for(let{mesh:D1,refs:h1}of M1){if(f)D1.geometry.setIndex(D1.userData.coarse);N.add(D1),S.push(D1);for(let[d1,u1]of h1)E.set(d1,u1)}for(let D1 of new Set([...b,...s]))k(D1,!1)};if(r=(M1,_1=!1)=>{let D1=++t,h1=J1();if(!_1){H1(h1.map((q)=>I1(q,M1)),M1);return}let d1=[];a=M1;let u1=()=>{if(D1!==t){for(let q of d1)q.mesh.geometry.dispose();return}if(d1.push(I1(h1[d1.length],M1)),d1.length<h1.length){h5(u1);return}H1(d1,M1),X()};h5(u1)},r(d()),Q.length)N.add(Q6(Q,H,F));for(let M1 of M0)for(let _1 of[0,1]){let D1=M1+"-near-"+_1,h1=z1(D1).clone();h1.setAttribute("treeInfo",new m1.InstancedBufferAttribute(new Float32Array(Math.max(r8[2].count,z.count)*3),3));let d1=new m1.InstancedMesh(h1,_,Math.max(r8[2].count,z.count));d1.renderOrder=K8,d1.layers.enable(3),d1.count=0,d1.frustumCulled=!1,N.add(d1),A.set(D1,d1)}if(O=!0,X(),J?.(),y)Q1(y);if(L)N1(...L)}).catch((K1)=>console.warn("Trees",K1));function k(K1,P){let{mesh:w,start:n,count:i}=E.get(K1),L1=w.geometry.attributes.kind,z1=E.get(K1).kinds??=L1.array.slice(n,n+i);if(P)L1.array.set(z1,n);else L1.array.fill(9,n,n+i);L1.addUpdateRange(n,i),L1.needsUpdate=!0}let y=null,s=new Set,l=(K1)=>{let P=K1[1]-y.x,w=K1[2]-y.z,n=P*y.dx+w*y.dz;return n>-(y.back??y.r)&&n<y.length&&Math.abs(P*y.dz-w*y.dx)<y.r+3.4*K1[3]};function Q1(K1){if(y=K1,!O)return;for(let P of s)if(!b.has(P))k(P,!0);if(s=new Set,y)Y.forEach((P,w)=>{if(l(P)){if(s.add(w),!b.has(w))k(w,!1)}});if(T=0,L)N1(...L);X()}function N1(K1,P,w=L?.[2]){if(L=[K1.clone(),P,w],!O)return;let n=z.flat?z.radius:Math.min(z.radius,P*1.1+26),i=w?Math.sin(w.azimuth):0,L1=w?Math.cos(w.azimuth):0,z1=w?Math.sin(w.pitch):1,I1=w?Math.cos(w.pitch):0,J1=w&&!z.flat?(_1)=>{let D1=_1[1]-K1.x,h1=_1[2]-K1.z;return Math.hypot(D1*L1-h1*i,(D1*i+h1*L1)*z1-5.5*_1[3]*I1)}:(_1)=>Math.hypot(_1[1]-K1.x,_1[2]-K1.z),H1=P<=z.span*(b.size?1.15:1)?Y.map((_1,D1)=>[J1(_1),D1]).filter(([_1,D1])=>_1<n&&!s.has(D1)).sort((_1,D1)=>_1[0]-D1[0]).slice(0,z.count):[],M1=new Set(H1.map(([,_1])=>_1));if(Math.abs(P-T)<T*0.12&&M1.size===b.size&&[...M1].every((_1)=>b.has(_1)))return;for(let _1 of b)if(!M1.has(_1))k(_1,!s.has(_1));for(let _1 of A.values())_1.count=0,_1.visible=!1;for(let[_1,D1]of H1){let h1=Y[D1],d1=A.get(M0[V[D1]]+"-near-"+X1(h1)),u1=d1.geometry.attributes.treeInfo;if(d1.count>=d1.instanceMatrix.count)continue;if(!b.has(D1))k(D1,!1);d1.visible=!0;let q=z.flat?0:m1.MathUtils.smoothstep(_1,n*0.35,n);u1.setXYZ(d1.count,V[D1]+D[D1],e(h1),z.detail*(1-0.7*q)),u1.needsUpdate=!0,d1.setMatrixAt(d1.count++,B1(h1)),d1.instanceMatrix.needsUpdate=!0}b=M1,T=P,X()}return g2((K1,P)=>{z=r8[P.treeDetail]||r8[2],T=0,O8.treeClumps.value=P.treeDetail>0?1:0;let w=!P.treeDetail;if(r){if(w===Z1)t++,a=null;else if(w!==a)r(w,!0)}if(L)N1(...L)}),{group:N,update:N1,loaded:I.then(()=>{},()=>{}),coarse(K1){if(K1===f)return;f=K1;for(let P of S)P.geometry.setIndex(K1?P.userData.coarse:P.userData.full)},cut(K1){if(K1!==y&&(K1||y))Q1(K1)},season(K1,P){if(P!==void 0)O8.treeDay.value=P},renderShadow(K1,P,w){if(!O)return;let n=w.layers.mask,i=P.background,L1=K1.autoClear;O8.treeDepth.value=1,w.layers.set(3),P.background=null,K1.autoClear=!1,K1.render(P,w),O8.treeDepth.value=0,w.layers.mask=n,P.background=i,K1.autoClear=L1}}}var m5=()=>J2.tier!=="low",M6="2",z3=new Map;function B6($,K){if(!z3.has($))z3.set($,D2($+"facade-layout.json"+c5(K),{tries:3}).catch((X)=>{throw z3.delete($),X}));return z3.get($)}var c5=($)=>($?$+"&":"?")+"atlas="+M6;async function H0($,K,X,H){let[U,...J]=await Promise.all([B6($,K),...["colour","mask"].map((G)=>t2(()=>w2($+"facade-"+G+X+".webp"+c5(K),{priority:H}),{tries:3}))]);for(let G of J)G.anisotropy=4;return{textures:J,layout:U}}var d5="orbit-worker.js?v=overview10";async function V0($,K){let X=globalThis.campusWorkers?.pop()||null;if(!X&&typeof Worker==="function")X=new Worker(d5),X.onerror=(Y)=>{Y.preventDefault?.(),X.failed=!0};let H=await K,U=H.geometryRevision?"?v="+encodeURIComponent(H.geometryRevision):"",J=$+"campus.bin.gz"+U,G=()=>D2(J,{read:"blob",options:{cache:"reload"},tries:3}),Q=l8($+"campus-first.bin.gz"),N=D2(Q||J,{read:"blob",fetcher:f2}).then((Y)=>({blob:Y}),(Y)=>({error:Y}));return{catalog:H,geometry:N,appearance:()=>H0($,U,"-preview").then((Y)=>({atlas:Y,full:!1}),()=>H0($,U,"").then((Y)=>({atlas:Y,full:!0}))).catch((Y)=>{return console.warn("Building appearance",$,Y),null}),revision:U,reload:G,full:Q?()=>D2(J,{read:"blob",tries:3}):null,worker:X}}function H6($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function W0($,K,X,H,U,J,G,Q,N=()=>""){let{catalog:B,revision:W}=K,Y=B.models,M=_5($,B,G,J,X),V=new Uint8Array(Y.length),D=new W1.DataTexture(V,Y.length,1,W1.RedFormat,W1.UnsignedByteType);D.needsUpdate=!0;let _=new W1.TextureLoader,F=()=>J2.tier==="low"?1:4,j=_.load("art/3d/materials-preview.webp",X);j.anisotropy=F();let E=new W1.DataTexture(Uint8Array.from(Y.flatMap((R)=>[s3[R.id]||0,Math.round(255*H6(N(R.id)))])),Y.length,1,W1.RGFormat);E.needsUpdate=!0;let A=!1,O={...J,...Q5,...R5(Y,G),finishes:{value:E},masonry:{value:j},masonryReady:{value:0},palette:{value:j},paletteNormal:{value:j},paletteDetail:{value:0},visibility:{value:D},count:{value:Y.length},clipLo:{value:Array.from({length:8},()=>new W1.Vector3)},clipHi:{value:Array.from({length:8},()=>new W1.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},L=new Float32Array(Y.length*8);for(let[R,p]of Y.entries())L.set(p.bounds.slice(0,3),R*8),L.set(p.bounds.slice(3).map((m,U1)=>Math.max(0.01,m-p.bounds[U1])),R*8+4);let z=new W1.DataTexture(L,2,Y.length,W1.RGBAFormat,W1.FloatType);z.needsUpdate=!0,Object.assign(O,{boxTexture:{value:z},facadeCrisp:{value:m5()},faceColour:{value:j},faceMask:{value:j},faceReady:{value:0},faceRects:{value:j},faceGutter:{value:2},faceAtlas:{value:new W1.Vector2(1,1)}});let S=new Map;g2(()=>{O.facadeCrisp.value=m5(),S.clear(),j.anisotropy=F(),j.needsUpdate=!0,X()});function Z1(R,p,m){if(Date.now()<(S.get(R)||0))return;S.set(R,1/0),w2(p,{priority:"low",flipY:!0}).then((U1)=>{if(x){U1.dispose();return}U1.anisotropy=F(),m(U1),X()},()=>S.set(R,Date.now()+30000))}let a=!1,t=0;function r({textures:[R,p],layout:m}){if(O.faceReady.value)O.faceColour.value.dispose(),O.faceMask.value.dispose();if(O.faceRects.value===j){let U1=new Map(m.ids.map((Z2,_2)=>[Z2,_2])),S1=new Float32Array(Y.length*20);for(let[Z2,_2]of Y.entries()){let i1=U1.get(_2.id);if(i1!==void 0)S1.set(m.rects.slice(i1*20,i1*20+20),Z2*20)}let r1=new W1.DataTexture(S1,5,Y.length,W1.RGBAFormat,W1.FloatType);r1.needsUpdate=!0,O.faceRects.value=r1,O.faceAtlas.value.set(...m.size),O.faceGutter.value=m.gutter}O.faceColour.value=R,O.faceMask.value=p,O.faceReady.value=1}function f(R,p=!1){let m=R?G.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(p)m.SOLID=1;return new W1.ShaderMaterial({side:W1.DoubleSide,uniforms:O,defines:m,vertexShader:`
        attribute vec4 tint; attribute float owner;
        uniform sampler2D visibility,finishes,boxTexture; varying float nearWeight; uniform float count; varying float finish,aboveBase,occupancy;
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
        ${k2}
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;
        uniform float facadeCrisp;
        #else
        varying vec4 vRoof;
        #endif
        ${M5}
        #ifdef FACADES
        ${q5}
        #endif
        varying vec3 world; varying vec4 paint;varying float finish,aboveBase,occupancy; uniform sampler2D districtTex,masonry;uniform float masonryReady;
        varying float nearWeight,vOwner;
        uniform vec3 clipLo[8],clipHi[8];uniform float clipOwner[8];uniform int clipCount;
        #ifdef OVERVIEW
        uniform sampler2D faceColour,faceMask,faceRects;uniform float faceReady,faceGutter;uniform vec2 faceAtlas;
        #endif
        uniform bool districtView;uniform int activeZone;uniform vec4 bounds;uniform vec3 zoneColors[12];
        void main(){
          #ifndef SOLID
          for(int i=0;i<8;i++){
            if(i>=clipCount)break;
            if(abs(vOwner-clipOwner[i])<.5 && all(greaterThan(world,clipLo[i])) && all(lessThan(world,clipHi[i])))discard;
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
          #ifndef SOLID
          if(nearWeight>0. && nearWeight<1.){
            float sampleRank=fract(dot(mod(floor(gl_FragCoord.xy),4.),vec2(.3125,.25))+.03125);
            #ifdef OVERVIEW
            if(sampleRank<nearWeight)discard;
            #else
            if(sampleRank>=nearWeight)discard;
            #endif
          }
          #endif
          #ifdef OVERVIEW
          // Tile roofs darken by the groove shade of the smoothed near roofs, so a roof keeps its
          // tone when the detailed model takes over. The atlas has the near colours baked in
          // (tools/detail/near_tints.mjs); this is for the voxel paint where it does not match.
          if(sw>3.5 && sw<6.5 && n.y>.25 && n.y<.95)rgb*=.72;
          float atlasGlass=0.,atlasMatch=0.;
          if(faceReady>.5){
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
          if(masonryReady>.5 && finish>.5 && a.y<.35 && (sw==2. || sw==15.)){
            bool brick=finish<1.5 ? paint.r>paint.g*1.14 :
              (max(max(paint.r,paint.g),paint.b)<.70 && abs(paint.r-paint.b)<.15);
            if(brick){
              vec2 plane=vec2(dot(world.xz,normalize(vec2(n.z,-n.x))),world.y)/vec2(.92,.82);
              vec2 tileUV=fract(plane)*.992+.004;
              vec2 atlas=vec2((tileUV.x+step(1.5,finish))*.5,tileUV.y);
              vec3 grain=textureGrad(masonry,atlas,dFdx(plane)*vec2(.496,.992),dFdy(plane)*vec2(.496,.992)).rgb;
              float value=dot(grain,vec3(.299,.587,.114));
              float centre=finish<1.5?.30:.36;
              rgb=mix(rgb,baseColour+clamp(value-centre,-.20,.20)*.45,1.-smoothstep(.065,.20,footprint));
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
          gl_FragColor=vec4(outColor,frameAlpha(world.y));
        }`})}let d=f(!0),b=f(!1),T=f(!0,!0),X1=f(!1,!0);Z0(b),Z0(X1);let e=!1,B1=!1,G1=null;function I(){if(B1||x)return;B1=!0;let R=new W1.BufferGeometry;R.setAttribute("position",new W1.Float32BufferAttribute(new Float32Array(9),3)),R.setAttribute("tint",new W1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),R.setAttribute("owner",new W1.Float32BufferAttribute(new Float32Array(3),1)),R.setAttribute("roofNormal",new W1.Int8BufferAttribute(new Int8Array(12),4,!0));let p=new W1.Group;p.add(new W1.Mesh(R,X1),new W1.Mesh(R,T));for(let m of p.children)m.frustumCulled=!1;I8(p,()=>{if(R.dispose(),x)return;e=!0,y(),X()})}let k=()=>new Set(O1.map((R)=>R.owner));function y(){if(!e)return;let R=k(),p=new Set;for(let m of G2.keys())p.add(m);for(let[m,U1]of w){let S1=!p.has(m)&&V[m]===255&&!R.has(m)?X1:b;if(U1.material!==S1){U1.material=S1;for(let r1 of U1.children)if(r1.material===b||r1.material===X1)r1.material=S1}}if(G1)for(let[m,U1]of P.entries()){let S1=G1[m],r1=!0;if(S1){for(let Z2 of S1)if(p.has(Z2)||R.has(Z2)){r1=!1;break}}U1.material=S1&&r1?T:d}if(Y1)Y1.material=!p.size&&!R.size?T:d}let s=new W1.BufferGeometry;s.setAttribute("position",new W1.Float32BufferAttribute(new Float32Array(9),3)),s.setAttribute("tint",new W1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),s.setAttribute("owner",new W1.Float32BufferAttribute(new Float32Array(3),1));let l=new W1.Mesh(s,d);l.frustumCulled=!1,$.add(l);let Q1,N1=null,K1=0,P=[],w=new Map,n=new Map,i=new W1.Vector3,L1=new W1.Matrix4,z1=new W1.Frustum,I1=new W1.Frustum,J1=new W1.Matrix4,H1=new W1.Vector3,M1=new W1.Vector2,_1=Y.map((R)=>new W1.Box3(new W1.Vector3(...R.bounds.slice(0,3)),new W1.Vector3(...R.bounds.slice(3)))),D1=_1.map((R)=>R.getSize(new W1.Vector3).length()),h1=new Map,d1=3,u1=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),q=new Set,g=[],c=[],h=new Set,x=!1,V1=!1,E1=new Float64Array(Y.length),A1=new Set,O1=[];for(let R=0;R<Y.length;R++){let p=Y[R],m=Math.floor(p.origin[0]/180)+","+Math.floor(p.origin[2]/180);if(!n.has(m))n.set(m,[]);n.get(m).push({index:R,origin:p.origin,count:p.count,offset:p.offset,retint:p.retint,bounds:p.bounds})}function C1(R,p){let m=new W1.BufferGeometry;if(m.setAttribute("position",new W1.BufferAttribute(R.position,3)),m.setAttribute("tint",new W1.BufferAttribute(R.tint,4,!0)),m.setAttribute("owner",new W1.BufferAttribute(R.owner,1)),R.roof)m.setAttribute("roofNormal",new W1.BufferAttribute(R.roof,4,!0));if(R.box&&R.box[0]<=R.box[3]){let S1=R.box;m.boundingBox=new W1.Box3(new W1.Vector3(S1[0],S1[1],S1[2]),new W1.Vector3(S1[3],S1[4],S1[5])),m.boundingSphere=m.boundingBox.getBoundingSphere(new W1.Sphere)}else S5(m,R.position);let U1=new W1.Mesh(m,p);if(U1.renderOrder=K8,p===d)U1.layers.enable(2),$.add(U1);else I8(U1,()=>{if(!U1.userData.gone)$.add(U1),X()});return U1}let Y1=null,R1=!1;function p1(R,p,m){let U1=new W1.BufferGeometry;U1.setAttribute("position",new W1.BufferAttribute(R.position,3)),U1.setAttribute("tint",new W1.BufferAttribute(R.tint,4,!0)),U1.setAttribute("owner",new W1.BufferAttribute(R.owner,1));let S1=R.position;for(let[Z2,[_2,i1]]of p.entries()){let W2=new W1.BufferGeometry;for(let O2 of["position","tint","owner"])W2.setAttribute(O2,U1.getAttribute(O2));W2.setDrawRange(_2,i1);let q2=W2.boundingBox=new W1.Box3;if(m&&i1)q2.min.fromArray(m,Z2*6),q2.max.fromArray(m,Z2*6+3);else for(let O2=_2;O2<_2+i1;O2++)q2.expandByPoint(i.set(S1[O2*3],S1[O2*3+1],S1[O2*3+2]));W2.boundingSphere=q2.getBoundingSphere(new W1.Sphere);let L2=new W1.Mesh(W2,d);L2.renderOrder=K8,L2.layers.enable(2),$.add(L2),P.push(L2)}let r1=[...n.values()];if(r1.length===p.length)G1=r1.map((Z2)=>Z2.map((_2)=>_2.index));if(m){U1.boundingBox=new W1.Box3;for(let Z2 of P)U1.boundingBox.union(Z2.geometry.boundingBox);U1.boundingSphere=U1.boundingBox.getBoundingSphere(new W1.Sphere)}else U1.computeBoundingBox(),U1.computeBoundingSphere();Y1=new W1.Mesh(U1,d),Y1.renderOrder=K8,Y1.visible=!1,$.add(Y1);for(let Z2 of A1)y1(Z2,!0);for(let Z2 of new Set(O1.map((_2)=>_2.owner)))g1(Z2)}let x1=new Map,u=new Map;function P1(R=(p)=>Y[p].count){u.clear();let p=0;for(let m of n.values())for(let U1 of m){let S1=R(U1.index);u.set(U1.index,[p,S1*3]),p+=S1*3}}P1();function k1(R,p){let[m,U1]=u.get(p);R.addUpdateRange(m*3,U1*3),R.needsUpdate=!0}function y1(R,p){if(!Y1)return;let m=Y1.geometry.getAttribute("position"),U1=m.array,[S1,r1]=u.get(R);if(p&&!x1.has(R)){if(!r1)return;x1.set(R,U1.slice(S1*3,(S1+r1)*3));for(let Z2=S1+1;Z2<S1+r1;Z2++)U1.copyWithin(Z2*3,S1*3,S1*3+3);k1(m,R)}else if(!p&&x1.has(R))U1.set(x1.get(R),S1*3),x1.delete(R),k1(m,R)}let o1=new Map;function g1(R){if(!Y1)return;let p=Y1.geometry.getAttribute("position"),m=p.array,U1=o1.get(R);if(U1)U1.idx.forEach((i1,W2)=>m.set(U1.keep.subarray(W2*3,W2*3+3),i1*3)),o1.delete(R);let S1=O1.filter((i1)=>i1.owner===R).map((i1)=>i1.box),r1=[],[Z2,_2]=u.get(R);if(S1.length)for(let i1=Z2;i1<Z2+_2;i1+=3){let W2=(m[i1*3]+m[i1*3+3]+m[i1*3+6])/3,q2=(m[i1*3+1]+m[i1*3+4]+m[i1*3+7])/3,L2=(m[i1*3+2]+m[i1*3+5]+m[i1*3+8])/3;if(S1.some((O2)=>W2>O2[0]&&W2<O2[3]&&q2>O2[1]&&q2<O2[4]&&L2>O2[2]&&L2<O2[5]))r1.push(i1,i1+1,i1+2)}if(r1.length){let i1=new Float32Array(r1.length*3);r1.forEach((W2,q2)=>i1.set(m.subarray(W2*3,W2*3+3),q2*3));for(let W2=0;W2<r1.length;W2+=3){let q2=r1[W2]*3;for(let L2 of[r1[W2+1],r1[W2+2]])m.set(m.subarray(q2,q2+3),L2*3)}o1.set(R,{idx:r1,keep:i1})}k1(p,R)}let b1=new Set,K2=0,l1=null,G2=new Map;function X2(R){K2=0;for(let[p,m]of G2){let U1=Math.min(1,(R-m.start)/200);if(V[p]=Math.round(m.from+(m.to-m.from)*U1),U1===1){if(G2.delete(p),!m.to&&w.has(p))w.get(p).visible=!1}}if(D.needsUpdate=!0,y(),X(),G2.size)K2=requestAnimationFrame(X2)}function I2(R,p){let m=p?255:0;if(G2.get(R)?.to===m||!G2.has(R)&&V[R]===m)return;if(G2.set(R,{from:V[R],to:m,start:performance.now()}),y(),!K2)K2=requestAnimationFrame(X2)}function P2(){for(let R of b1){let p=w.get(R);if(p)p.visible=!V2.showing(R);let m=p||V2.showing(R)?255:0;I2(R,m!==0)}X()}let V2=P5(Y,W,(R)=>C1(R,b),(R)=>{R.userData.gone=!0,$.remove(R),R.geometry.dispose()},P2);function b2(R){let p=w.get(R);if(!p)return;p.userData.gone=!0,$.remove(p),p.geometry.dispose();for(let m of p.children)m.geometry.dispose();w.delete(R),V[R]=0,D.needsUpdate=!0}function A2(){if(!Q()||!V1||x)return;while(q.size<d1){let R=(U1)=>!w.has(U1)&&!h.has(U1)&&!q.has(U1),p=g.find(R)??c.find(R);if(p===void 0)return;q.add(p);let m=Y[p];Q1.postMessage({key:p,url:G+"models/"+m.file+".bin.gz"+W,roofs:!0,groups:[[{index:p,origin:m.origin,offset:0,count:m.detail,retint:m.retint}]]})}}function $8(R){if(x||V1)return;if(++K1>=3){console.error(G+"campus.bin.gz",R),U();return}K.full=null,console.warn("Retrying overview",G,R),setTimeout(()=>{if(x)return;K.reload().then((p)=>{N1={...N1,compressed:p},Q1.postMessage(N1)},(p)=>{console.error(G+"campus.bin.gz",p),U()})},k3(K1))}function e1(){if(K.worker?.failed)K.worker.terminate();Q1=K.worker&&!K.worker.failed?K.worker:new Worker(d5),K.worker=null,Q1.onmessage=j2,Q1.onerror=(R)=>{if(R.preventDefault?.(),Q1.terminate(),x)return;if(++V8>=3){console.error("Geometry worker",G,R.message),U();return}setTimeout(()=>{if(x)return;if(e1(),q.clear(),!V1&&N1)Q1.postMessage(N1);else A2();if(d2&&!$2)k8.then(F8)},k3(V8))}}let V8=0;function j2({data:R}){if(x)return;if(R.error){if(R.key==="base"){$8(R.error);return}if(R.key==="full"){_8(R.error);return}let p=R.key,m=(h1.get(p)||0)+1;if(h1.set(p,m),h.add(p),q.delete(p),m<3)setTimeout(()=>{h.delete(p),A2()},m*1200);A2();return}if(R.batch){if(R.key==="base")$.remove(l),s.dispose();if(R.key==="full"){i2(R);return}if(R.key==="base"&&R.counts)P1((p)=>R.counts[p]);if(R.key==="base"&&R.ranges)p1(R.batch,R.ranges,R.boxes);else if(R.key==="base"){let p=C1(R.batch,d);P.push(p)}else if(g.includes(R.key)||c.includes(R.key)){let p=g.includes(R.key),m=C1(R.batch,b);if(w.set(R.key,m),m.visible=p&&!V2.showing(R.key),p)I2(R.key,!0);let U1=T5(Y[R.key],R.key,G);if(U1){let S1=new W1.Mesh(U1,b);S1.renderOrder=K8,m.add(S1)}y()}X()}if(R.done){if(R.key==="full")return;if(R.key==="base"){if(!V1)V1=!0,H(),I();if(K.full&&!d2)d2=!0,k8.then(F8)}else q.delete(R.key);A2()}}let d2=!1,$2=!1,W8=0;function F8(){if(x)return;K.full().then((R)=>{if(!x)Q1.postMessage({key:"full",compressed:R,groups:[...n.values()],merged:!0})},_8)}function _8(R){if(x)return;if(++W8<3)setTimeout(F8,k3(W8));else console.warn("Full overview",G,R?.message||R)}function i2({batch:R,ranges:p,boxes:m}){if(x||!R||$2)return;$2=!0;for(let U1 of P)$.remove(U1),U1.geometry.dispose();if(P.length=0,Y1)$.remove(Y1),Y1.geometry.dispose(),Y1=null;x1.clear(),o1.clear(),P1(),p1(R,p,m),Y1.visible=R1;for(let U1 of P)U1.visible=!R1;y(),X()}e1(),K.geometry.then(({blob:R,error:p})=>{if(p){console.error("Overview geometry",G,p),U();return}N1={key:"base",compressed:R,groups:[...n.values()],merged:!0},Q1.postMessage(N1)});let N3=_1.reduce((R,p)=>R.union(p),new W1.Box3),z8=null;function $3(){return z8??=K.appearance().then((R)=>{if(!R||x)return;if(a){for(let p of R.atlas.textures)p.dispose();return}r(R.atlas),a=R.full,X()}),z8}K.geometry=null;let f8=!1;function x2(){if(f8||!l1||x)return;f8=!0,queueMicrotask(()=>{if(f8=!1,!x)D3.update(...l1)})}let D3={inView(R){return R.updateMatrixWorld(),z1.setFromProjectionMatrix(L1.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse)),z1.intersectsBox(N3)},requestAppearance:$3,surfaces(){return Y1?{position:Y1.geometry.getAttribute("position").array,owner:Y1.geometry.getAttribute("owner").array,models:Y}:null},setWide(R){if(R1=R,!Y1||Y1.visible===R)return;Y1.visible=R;for(let p of P)p.visible=!R},shadowPass(R){if(!Y1||R1)return;Y1.visible=R;for(let p of P)p.visible=!R;if(R)Y1.layers.enable(2);else Y1.layers.disable(2)},update(R,p,m,U1){if(l1=[R,p,m,U1],L1.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),z1.setFromProjectionMatrix(L1),!z8&&z1.intersectsBox(N3))F3.then($3);let S1=m/Math.max(1,p.clientHeight);if(V1&&S1<1.5)M(z1);if(i.copy(H1).project(R),H1.copy(R.position),Math.hypot(i.x,i.y)<2)M1.set(-i.x,-i.y);else M1.set(0,0);if(M1.lengthSq()>0.000001)M1.normalize();J1.makeScale(0.5555555555555556,0.5555555555555556,1),J1.elements[12]=-M1.x*0.35,J1.elements[13]=-M1.y*0.35,I1.setFromProjectionMatrix(J1.multiply(L1));let r1=[],Z2=[];for(let j1=0;j1<Y.length;j1++){let E2=Y[j1];if(A1.has(j1)||!I1.intersectsBox(_1[j1]))continue;let y8=D1[j1]*p.clientHeight/m,R8=b1.has(j1),D8=E2.id===U1;if(y8<(R8?41:62)&&!D8)continue;i.fromArray(E2.origin).project(R);let C8=Math.hypot(i.x,i.y);if(!z1.intersectsBox(_1[j1])){Z2.push([y8/(1+0.8*C8)*(1+0.6*Math.max(0,(i.x*M1.x+i.y*M1.y)/Math.max(C8,0.001))),j1]);continue}let J8=y8*(R8?1.32:1)/(1+0.8*C8);r1.push([D8?1/0:J8,j1])}r1.sort((j1,E2)=>E2[0]-j1[0]),Z2.sort((j1,E2)=>E2[0]-j1[0]);let{triangleBudget:_2,nearModels:i1,textureSize:W2}=Q2(),q2=W2>=1024;g=[];let L2=0;if(u1)r1.length=Z2.length=0;for(let[,j1]of r1){if(g.length&&(L2+Y[j1].detail>_2||g.length>=i1))continue;g.push(j1),L2+=Y[j1].detail}c=[];let O2=0;for(let[,j1]of Z2){if(c.length>=i1/2||O2+Y[j1].detail>_2*0.5)break;c.push(j1),O2+=Y[j1].detail}let N8=new Set(g);if(b1=N8,q2&&V1&&(g.length||u1)&&S1<2&&!a&&Date.now()>=t)t=1/0,B3.then(()=>H0(G,W,"","low")).then((j1)=>{if(x)return;r(j1),a=!0,X()}).catch(()=>{t=Date.now()+30000});if(S1<0.5&&g.length)B3.then(()=>{let j1=Y5();if(j1.albedo!=="materials-preview")Z1(j1.albedo,"art/3d/"+j1.albedo+".webp",(E2)=>{O.palette.value=E2});if(j1.normal)Z1(j1.normal,"art/3d/"+j1.normal+".webp",(E2)=>{O.paletteNormal.value=E2,O.paletteDetail.value=1})});if(S1<0.2&&g.some((j1)=>{return i.fromArray(Y[j1].origin).project(R),D1[j1]/S1>140&&(Y[j1].id===U1||Math.hypot(i.x,i.y)<1)})&&!O.masonryReady.value&&!A&&g.some((j1)=>s3[Y[j1].id]))A=!0,R3("campus-masonry").then((j1)=>{O.masonry.value=j1,O.masonryReady.value=1,X()}).catch(()=>{}).finally(()=>{A=!1});let Z3=null,K3=1/0;if(S1<0.125)for(let j1 of g){if(!Y[j1].parts)continue;i.fromArray(Y[j1].origin).project(R);let E2=Y[j1].id===U1?0:Math.hypot(i.x,i.y)*(V2.showing(j1)?0.8:1);if(E2<0.9&&E2<K3)K3=E2,Z3=j1}V2.update(Z3);let G3=performance.now(),U3=new Set(c);for(let j1 of g)E1[j1]=G3;let v3=[...w.keys()].filter((j1)=>!N8.has(j1)&&!G2.has(j1)).sort((j1,E2)=>U3.has(E2)-U3.has(j1)||E1[E2]-E1[j1]),X3=0,f3=_2*(J2.tier==="low"?0.6:1);for(let j1 of v3)if((X3+=Y[j1].detail)>f3)b2(j1);for(let[j1,E2]of w)I2(j1,N8.has(j1)),E2.visible=(N8.has(j1)||V[j1]>0)&&!V2.showing(j1);A2()},inspect(R){let p=Y.findIndex((m)=>m.id===R);return{index:p,replaced:A1.has(p),mask:V[p],near:w.has(p),nearVisible:w.get(p)?.visible,parts:V2.showing(p),partMeshes:V2.meshes().length,desired:g.includes(p),ahead:c.includes(p),pending:[...q]}},streaming(){let R=(p)=>[...p].map((m)=>Y[m].id);return{desired:R(g),ahead:R(c),near:R(w.keys()),pending:R(q),failed:R(h),triangles:g.reduce((p,m)=>p+Y[m].detail,0),inView:Y.map((p,m)=>[p.id,I1.intersectsBox(_1[m]),z1.intersectsBox(_1[m]),Math.round(D1[m]*l1[1].clientHeight/l1[2]),p.detail,V[m],A1.has(m),p.file,p.bounds.map((U1)=>Math.round(U1))]).filter((p)=>p[2]).map((p)=>p.join("|"))}},replace(R,p){let m=Y.findIndex((U1)=>U1.id===R);if(m<0)return!1;if(p){if(A1.add(m),G2.delete(m),g=g.filter((U1)=>U1!==m),b1.delete(m),b2(m),V[m]=255,V2.showing(m)||V2.requested()===m)V2.update(null);y1(m,!0)}else A1.delete(m),V[m]=0,y1(m,!1);return D.needsUpdate=!0,y(),X(),x2(),!0},clip(R,p,m){let U1=Y.findIndex((S1)=>S1.id===R);if(U1<0)return!1;if(O1=O1.filter((S1)=>S1.owner!==U1||!p.includes(S1.box)),m)for(let S1 of p)O1.push({owner:U1,box:S1});if(O1.length>8)console.warn("Too many clip boxes",O1.length);return O1.slice(0,8).forEach((S1,r1)=>{O.clipLo.value[r1].fromArray(S1.box,0),O.clipHi.value[r1].fromArray(S1.box,3),O.clipOwner.value[r1]=S1.owner}),O.clipCount.value=Math.min(8,O1.length),g1(U1),y(),X(),!0},pick(R){let p=R.intersectObjects([...w.values()].filter((m)=>m.visible).concat(V2.meshes(),P),!1);for(let m of p){let U1=m.object.geometry.getAttribute("owner").getX(m.face.a);if((m.object.material===d||m.object.material===T)&&V[U1])continue;return{id:Y[U1].id,distance:m.distance}}}};return D3}function l5($,K,X,H,U){let J=Math.ceil(2*H/1.5),G=K-H,Q=X-H,N=new Float32Array(J*J).fill(-1e4),B=new Float32Array(J*J).fill(-1e4),W=new Float32Array(J*J).fill(1e4),Y=(V,D)=>[Math.floor((V-G)/1.5),Math.floor((D-Q)/1.5)],M=(V,D,_,F,j,E)=>{let[A,O]=Y(V,D),[L,z]=Y(_,F);for(let S=Math.max(0,O);S<=Math.min(J-1,z);S++)for(let Z1=Math.max(0,A);Z1<=Math.min(J-1,L);Z1++){if(E&&!E(G+(Z1+0.5)*1.5,Q+(S+0.5)*1.5))continue;let a=S*J+Z1;if(j>N[a])N[a]=j}};for(let{position:V,owner:D,models:_}of $.meshes){let F=new Uint8Array(_.length);_.forEach((j,E)=>{if(U.has(j.id))F[E]=1});for(let j=0;j+8<V.length;j+=9){let E=V[j],A=V[j+2],O=V[j+3],L=V[j+5],z=V[j+6],S=V[j+8],Z1=Math.min(E,O,z),a=Math.max(E,O,z),t=Math.min(A,L,S),r=Math.max(A,L,S);if(a<G||Z1>G+J*1.5||r<Q||t>Q+J*1.5)continue;if(F[D[j/3]])continue;let f=(O-E)*(S-A)-(z-E)*(L-A);if(Math.abs(f)<0.0001)continue;let d=Math.max(V[j+1],V[j+4],V[j+7]);if(a-Z1<1.5&&r-t<1.5){M(Z1,t,a,r,d);continue}let b=Math.sign(f);M(Z1,t,a,r,d,(T,X1)=>b*((O-E)*(X1-A)-(T-E)*(L-A))>=-0.6&&b*((z-O)*(X1-L)-(T-O)*(S-L))>=-0.6&&b*((E-z)*(X1-S)-(T-z)*(A-S))>=-0.6)}}for(let{id:V,bounds:D}of $.boxes||[]){if(U.has(V))continue;let _=(D[3]-D[0])*0.08,F=(D[5]-D[2])*0.08;M(D[0]+_,D[2]+F,D[3]-_,D[5]-F,D[4])}for(let[V,D,_,F,j]of $.trees||[]){if(Math.abs(V-K)>H+j||Math.abs(D-X)>H+j)continue;let[E,A]=Y(V-j,D-j),[O,L]=Y(V+j,D+j);for(let z=Math.max(0,A);z<=Math.min(J-1,L);z++)for(let S=Math.max(0,E);S<=Math.min(J-1,O);S++){let Z1=G+(S+0.5)*1.5-V,a=Q+(z+0.5)*1.5-D;if(Z1*Z1+a*a>j*j)continue;let t=z*J+S;B[t]=Math.max(B[t],_),W[t]=Math.min(W[t],F)}}return{n:J,x0:G,z0:Q,solid:N,crown:B,crownLow:W}}function a8($,K,X,H,U=!0,J=null){let G=Math.PI/180,Q=Math.cos(H*G),N=[Math.sin(X*G)*Q,Math.sin(H*G),Math.cos(X*G)*Q],[B,W,Y,M,V,D]=K,_=Math.max(1,V-W),F=[],j=(f,d,b,T,X1,e)=>{let B1=f*N[0]+d*N[2];if(B1<0.12)return;for(let G1=0;G1<5;G1++)for(let[I,k]of[[0,2],[0.3,1.2],[0.65,0.7]]){let y=(G1+0.5)/5,s=Math.min(1.5,_*0.3);F.push([b+(X1-b)*y+f*0.6,W+s+(_-s)*I*0.9,T+(e-T)*y+d*0.6,B1*k])}};j(0,1,B,D,M,D),j(0,-1,B,Y,M,Y),j(1,0,M,Y,M,D),j(-1,0,B,Y,B,D);for(let f=0;f<3;f++)for(let d=0;d<3;d++)F.push([B+(M-B)*(f+0.5)/3,V+0.3,Y+(D-Y)*(d+0.5)/3,0.35]);if(J)for(let f of[-3,0,3])for(let d of[1.2,3.5,Math.min(_,8)]){let b=J[0]+N[2]*f+N[0]*0.8,T=J[1]-N[0]*f+N[2]*0.8;F.push([b,W+d,T,3])}let{n:E,x0:A,z0:O,solid:L,crown:z,crownLow:S}=$,Z1=-1e4;for(let f=0;f<L.length;f++){if(L[f]>Z1)Z1=L[f];if(z[f]>Z1)Z1=z[f]}let a=1.0499999999999998/Math.max(0.2,Math.hypot(N[0],N[2])),t=0,r=0;for(let[f,d,b,T]of F){let X1=0;for(let e=a;;e+=a){let B1=f+N[0]*e,G1=d+N[1]*e,I=b+N[2]*e;if(G1>Z1)break;let k=Math.floor((B1-A)/1.5),y=Math.floor((I-O)/1.5);if(k<0||y<0||k>=E||y>=E)break;let s=y*E+k;if(G1<L[s]+2){X1=1;break}if(U&&G1<z[s]&&G1>S[s]){if(X1+=0.3,X1>=1){X1=1;break}}}t+=X1*T,r+=T}return r?t/r:0}var w3=35,g3=20,N0=14,D0=24;function n5($,K,X,H,{turn:U=!0,maxPitch:J=w3,turnLimit:G=45,trees:Q=!0,entrance:N=null}={}){let B=U?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((M)=>Math.abs(M)<=G):[0],W=[H];for(let M=Math.ceil((H+1)/5)*5;M<=J;M+=5)W.push(M);let Y={azimuth:X,pitch:H,hidden:a8($,K,X,H,Q,N),cost:0};if(Y.cost=Y.hidden,Y.hidden<0.08)return Y;for(let M of B)for(let V of W){if(!M&&V===H)continue;let D=a8($,K,X+M,V,Q,N),_=D+0.0045*Math.abs(M)+0.006*(V-H);if(_<Y.cost)Y={azimuth:X+M,pitch:V,hidden:D,cost:_}}return Y}function o5($,K,X,{entrance:H=null,aspect:U=1,free:J=1,shift:G=0,low:Q=0.22,extent:N=0,least:B=22,wall:W=0,roof:Y=1,over:M=Y}={}){let V=K*Math.PI/180,D=X*Math.PI/180,_=Math.sin(V),F=Math.cos(V),j=Math.cos(V),E=-Math.sin(V),A=($[0]+$[3])/2,O=($[2]+$[5])/2,L=($[3]-$[0])/2,z=($[5]-$[2])/2,S=A,Z1=O;if(H)[S,Z1]=H;else if(Math.max(L,z)>10.5){let Q1=0.92*Math.min(Math.abs(_)>0.001?L/Math.abs(_):1e9,Math.abs(F)>0.001?z/Math.abs(F):1e9);S=A+_*Q1,Z1=O+F*Q1}let a=0,t=0,r=0;for(let Q1 of[$[0],$[3]])for(let N1 of[$[2],$[5]])for(let K1 of[$[1],$[4]]){let P=Q1-S,w=N1-Z1,n=P*j+w*E;a=Math.min(a,n),t=Math.max(t,n),r=Math.max(r,-(P*_+w*F)*Math.sin(D)+(K1-$[1])*Math.cos(D))}let d=1.08*Math.min(t-a,H?90:1e9)/Math.max(U,0.8),b=r/((0.47+Q)*J),T=N||Math.max(B,d,Math.min(b,1.5*Math.max(d,40))),X1=(W||$[4]-$[1])*Math.cos(D),e=Math.max(0,r-X1),B1=G-Q*J,G1=(Q1)=>Math.max(0,(0.5-B1)*Q1-X1)/Q1,k=[((Q1)=>Math.min(e/Q1,G1(Q1)))(T),G1(T)];if(k[0]>M){if(T=Math.max(B,Math.min(T,X1/Math.max(0.05,0.5-B1-Y))),G1(T)>Y)B1=Math.min(G+0.08,0.5-Y-X1/T)}let y=T*U,s=Math.max(-y/6,Math.min(y/6,(a+t)/2)),l=-B1*T/Math.max(0.2,Math.sin(D));return{target:[S-_*l+j*s,$[1],Z1-F*l+E*s],extent:T,entrance:[S,Z1],width:t-a,roof:[...k,G1(T)]}}import*as M2 from"three";var s5={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},t8=48,j8=0.9,b3=1.12,V6=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],i5=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],W6=[0.25,0.2,0.06,0.24,0.28,0.1],G0={...T1,bikeExtras:{value:1},bikeScale:{value:0.05}},N6=`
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
}`,D6=`
${k2}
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
}`;function G6(){let $=[],K=[],X=[],H=[];function U(V,D,_,F,j,E,A){let O=[V,D,_,F];for(let L of[0,1,2,0,2,3])$.push(...O[L]),K.push(...j),H.push(E),X.push(...A?A[L]:[0,0])}U([-j8,0,0],[j8,0,0],[j8,b3,0],[-j8,b3,0],[0,0,1],0,[[-j8,0],[j8,0],[j8,b3],[-j8,b3]]);let J=0.31,G=1.01;U([J-0.02,G,-0.28],[J+0.02,G,-0.28],[J+0.02,G,0.28],[J-0.02,G,0.28],[0,1,0],1),U([J+0.02,G-0.025,-0.28],[J+0.02,G-0.025,0.28],[J+0.02,G+0.005,0.28],[J+0.02,G+0.005,-0.28],[1,0,0],1),U([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let Q=0.47,N=0.79,B=0.8,W=0.99,Y=0.17;U([Q,B,-Y],[N,B,-Y],[N,W,-Y],[Q,W,-Y],[0,0,-1],3),U([N,B,Y],[Q,B,Y],[Q,W,Y],[N,W,Y],[0,0,1],3),U([N,B,-Y],[N,B,Y],[N,W,Y],[N,W,-Y],[1,0,0],3),U([Q,B,Y],[Q,B,-Y],[Q,W,-Y],[Q,W,Y],[-1,0,0],3),U([Q,B,-Y],[Q,B,Y],[N,B,Y],[N,B,-Y],[0,1,0],3);let M=new M2.InstancedBufferGeometry;return M.setAttribute("position",new M2.Float32BufferAttribute($,3)),M.setAttribute("normal",new M2.Float32BufferAttribute(K,3)),M.setAttribute("uv",new M2.Float32BufferAttribute(X,2)),M.setAttribute("part",new M2.Float32BufferAttribute(H,1)),M}function U6($,K){let X=[],H=[],U=[],J=[0.3,0.72,0.74],G=[0.17,0.55,0.47];for(let[N,B,W,Y,M,V]of $){let D=-Y,_=W,F=K(N,B),A=(r,f,d)=>[N+W*r+D*f,F+d,B+Y*r+_*f],O=(r)=>2.3+0.55*Math.cos(Math.PI*r/V),L=(r,f,d,b)=>{let T=[f[0]-r[0],f[1]-r[1],f[2]-r[2]],X1=[d[0]-r[0],d[1]-r[1],d[2]-r[2]],e=[T[1]*X1[2]-T[2]*X1[1],T[2]*X1[0]-T[0]*X1[2],T[0]*X1[1]-T[1]*X1[0]],B1=Math.hypot(...e)||1;if(e[1]<0)e.forEach((G1,I)=>e[I]=-e[I]);for(let G1 of[r,f,d])X.push(...G1),H.push(...b),U.push(e[0]/B1,e[1]/B1,e[2]/B1)},z=(r,f,d,b,T)=>{L(r,f,d,T),L(r,d,b,T)},S=M/2,Z1=6,a=[...Array(7)].map((r,f)=>-V/2+V*f/6);for(let r=0;r<6;r++){let[f,d]=[a[r],a[r+1]];z(A(-S,f,O(f)),A(S,f,O(f)),A(S,d,O(d)),A(-S,d,O(d)),J)}let t=Math.max(2,Math.round(M/3.6));for(let r=0;r<=t;r++){let f=-S+0.15+(M-0.3)*r/t;for(let d of[-1,1]){let b=d*(V/2-0.25);z(A(f-0.045,b,0),A(f+0.045,b,0),A(f+0.045,b,O(b)),A(f-0.045,b,O(b)),G),z(A(f,b-0.045,0),A(f,b+0.045,0),A(f,b+0.045,O(b)),A(f,b-0.045,O(b)),G)}for(let d=0;d<6;d++){let[b,T]=[a[d],a[d+1]];z(A(f-0.04,b,O(b)-0.12),A(f+0.04,b,O(b)-0.12),A(f+0.04,T,O(T)-0.12),A(f-0.04,T,O(T)-0.12),G)}}for(let r of[-1,1]){let f=r*(V/2-0.25);z(A(-S,f,O(f)-0.2),A(S,f,O(f)-0.2),A(S,f,O(f)-0.02),A(-S,f,O(f)-0.02),G)}}let Q=new M2.BufferGeometry;return Q.setAttribute("position",new M2.Float32BufferAttribute(X,3)),Q.setAttribute("color",new M2.Float32BufferAttribute(H,3)),Q.setAttribute("normal",new M2.Float32BufferAttribute(U,3)),Q.computeBoundingSphere(),Q}var I6=()=>new M2.ShaderMaterial({uniforms:T1,vertexColors:!0,side:M2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${k2}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function x3($){let K=Math.sin($*12.9898)*43758.5453;return K-Math.floor(K)}function r5($,K,X,H){let U=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",J=new M2.Group;J.name="street-life",$.add(J);let G=null,Q=!1,N=null,B=null,W=null,Y=null,M=!1,V=null,D="",_=()=>U?null:s5[J2.tier];function F(){if(Q||G||!_())return;Q=!0,fetch("art/environment/street-life.json").then((L)=>{if(!L.ok)throw Error("street-life");return L.json()}).then((L)=>{if(G=L,j(),V)O(...V)}).catch((L)=>{Q=!1,console.warn("Street life",L)})}function j(){let L=[],z=[],S=[],Z1=[],a=[];for(let[b,T,X1,e,B1,G1,I,k,y]of G.rows){let s=W6[G1]??0.25;for(let l=0;l<B1;l++){let Q1=x3(k*31.7+l*7.13+b*0.01);if(Q1>I)continue;let N1=x3(Q1*91.3+l),K1=x3(N1*57.1+k),P=b+X1*l*G.pitch+(K1-0.5)*0.08,w=T+e*l*G.pitch,n=y+(N1-0.5)*0.32+(K1<0.08?Math.PI:0),i=(N1-0.5)*0.24,L1=P+Math.cos(y)*i,z1=w+Math.sin(y)*i;L.push(L1),z.push(z1),S.push(X(L1,z1)),Z1.push(n);let I1=x3(k*3.1+Math.floor(l/6)*17.7),J1=I1<s,H1=J1?V6[Math.floor(I1/s*3)%3]:i5[Math.floor(N1*i5.length*0.999)];a.push(Math.round(H1[0]*255),Math.round(H1[1]*255),Math.round(H1[2]*255),J1||N1>0.62?255:0)}}N={px:Float32Array.from(L),pz:Float32Array.from(z),py:Float32Array.from(S),yaw:Float32Array.from(Z1),colour:Uint8Array.from(a),count:L.length},B=new Map;for(let b=0;b<N.count;b++){let T=Math.floor(N.px[b]/t8)+","+Math.floor(N.pz[b]/t8);if(!B.has(T))B.set(T,[]);B.get(T).push(b)}let t=G6(),r=s5.high.count,f=new M2.InstancedBufferAttribute(new Float32Array(r*4),4),d=new M2.InstancedBufferAttribute(new Uint8Array(r*4),4,!0);if(f.setUsage(M2.DynamicDrawUsage),d.setUsage(M2.DynamicDrawUsage),t.setAttribute("iPose",f),t.setAttribute("iColor",d),t.instanceCount=0,W=new M2.Mesh(t,new M2.ShaderMaterial({uniforms:G0,vertexShader:N6,fragmentShader:D6,side:M2.DoubleSide})),W.frustumCulled=!1,W.visible=!1,J.add(W),G.sheds.length)Y=new M2.Mesh(U6(G.sheds,X),I6()),Y.layers.enable(2),J.add(Y);A()}function E(L){if(!G||M===L)return;M=L;for(let z of G.hide)for(let S of K)if(S.architecture?.replace(z,L))break}function A(){let L=_();if(Y)Y.visible=!!L;if(E(!!L),!L&&W)W.visible=!1;D="",H()}function O(L,z){V=[L.clone(),z];let S=_();if(!S){if(W?.visible)W.visible=!1,H();return}if(!G){F();return}let Z1=z/Math.max(320,innerHeight);if(G0.bikeScale.value=Z1,z>S.span||Z1>0.12){if(W.visible)W.visible=!1,H();return}G0.bikeExtras.value=S.extras&&z<260?1:0;let a=z*1.35+20,t=a*0.2,r=[Math.round(L.x/t),Math.round(L.z/t),Math.round(Math.log2(z)*4),S.count].join("/");if(r===D){if(!W.visible)W.visible=!0,H();return}D=r;let f=[],d=Math.floor((L.x-a)/t8),b=Math.floor((L.x+a)/t8),T=Math.floor((L.z-a)/t8),X1=Math.floor((L.z+a)/t8);for(let k=d;k<=b;k++)for(let y=T;y<=X1;y++){let s=B.get(k+","+y);if(!s)continue;for(let l of s){let Q1=Math.hypot(N.px[l]-L.x,N.pz[l]-L.z);if(Q1<a)f.push(Q1,l)}}let e=[];for(let k=0;k<f.length;k+=2)e.push(k);if(e.length>S.count)e=e.sort((k,y)=>f[k]-f[y]).slice(0,S.count);let B1=W.geometry,G1=B1.attributes.iPose,I=B1.attributes.iColor;e.forEach((k,y)=>{let s=f[k+1];G1.array.set([N.px[s],N.py[s],N.pz[s],N.yaw[s]],y*4),I.array.set(N.colour.subarray(s*4,s*4+4),y*4)}),B1.instanceCount=e.length,G1.clearUpdateRanges(),I.clearUpdateRanges(),G1.addUpdateRange(0,e.length*4),I.addUpdateRange(0,e.length*4),G1.needsUpdate=I.needsUpdate=!0,W.visible=e.length>0,H()}return g2(()=>{if(G)A();else F();if(V)O(...V)}),F(),{group:J,update:O,stats:()=>({loaded:!!G,bikes:N?.count||0,shown:W?.visible?W.geometry.instanceCount:0,sheds:G?.sheds.length||0})}}async function z9($,K,X,H){let U=()=>$.isConnected,J=(Z)=>$.querySelector("#"+Z),G=J("orbit-status"),Q=J("view"),N=J("view")?.querySelector(".sky-wash"),B=J("orbit-canvas"),W=J("place"),Y=c1.MathUtils.clamp,M=c1.MathUtils.degToRad,V=c1.MathUtils.radToDeg,D={clientWidth:0,clientHeight:0};function _(){D.clientWidth=Q.clientWidth,D.clientHeight=Q.clientHeight}_();let F=new URLSearchParams(location.search).get("pixel")==="1",j=window.CAMPUS,E=new Map([...window.PKU_BUILDINGS,...j.landscapes,...j.places].map((Z)=>[Z.id,Z])),A=new c1.Raycaster,O=new c1.Vector2,L;function z(Z){X?.(!1,Z)}let S=(Z)=>t2(Z,{tries:2,onRetry:(C,v)=>console.warn("Retrying map data",v,C?.message||C)}),Z1=D2("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:f2}),a=[V0("art/3d/",Z1),S(()=>i3()),D2("data/heritage-trees.json",{fetcher:f2}),D2("data/map-names.json",{fetcher:f2}),S(()=>i3("art/tsinghua/")),V0("art/tsinghua/",H3("catalog")),H3("places"),D2("art/environment/scene.json?v=20261203s",{fetcher:f2}),D2("art/environment/water-tiles.json",{fetcher:f2}),S(()=>N5())],t=0,[r,f,d,b,T,X1,e,B1,G1,I]=await Promise.all(a.map((Z)=>Z.then((C)=>{return H?.(30+Math.round(36*++t/a.length),"正在载入地形与道路"),C})));Promise.all([r.geometry,X1.geometry]).then(l0);let k=r.catalog,y=X1.catalog,s=(Z,C)=>Z>=f.info.bounds[0]&&C>=f.info.bounds[1]&&Z<=f.info.bounds[2]&&C<=f.info.bounds[3],l={...f,info:{...f.info,labels:[...f.info.labels,...T.info.labels]},height:(Z,C)=>s(Z,C)?f.height(Z,C):T.height(Z,C),set:(Z,C)=>{f.set(Z,C),T.set(Z,C)}};for(let Z of e)if(!E.has(Z.id))E.set(Z.id,{...Z,campus:"thu"});for(let Z of b){let C=E.get(Z.id);E.set(Z.id,{...C,...Z,name:Z.guide?Z.name:C?.name||Z.name,aliases:[...new Set([...Z.aliases||[],Z.name,C?.name].filter(Boolean))]})}Z7(E),E.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let Q1={...J7,...$7(k)};k.models=k.models.filter((Z)=>!Q1[Z.id]);for(let Z of Object.keys(Q1))E.delete(Z);for(let[Z,C]of[[k,f],[y,T]])for(let v of Z.models){let $1=C.info.offsets[v.id]??C.height(v.origin[0],v.origin[2]);v.origin[1]+=$1,v.bounds[1]+=$1,v.bounds[4]+=$1}try{L=await t2(()=>new c1.WebGLRenderer({canvas:B,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(Z){throw Object.assign(Error("WebGL initialization failed",{cause:Z}),{code:"graphics"})}t5(L.getContext());let N1=F&&new URLSearchParams(location.search).get("bake")==="1";if(N1)for(let Z of A8)Object.assign(Q2(Z),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(N1)e8("high","override");L.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let K1=new c1.WebGLRenderTarget(1,1);o0((Z)=>{let C=L.getRenderTarget();L.setRenderTarget(K1);try{return L.compileAsync(Z,I1,z1)}finally{L.setRenderTarget(C)}});let P=U0({tier:J2.tier,deferClimb:!0,ceiling:J2.device?.mobile?"medium":"high"}),w=U0({tier:"high",slowMs:25}),n=!1,i=0,L1=!1,z1=new c1.Scene;z1.background=new c1.Color(15197654);let I1=new c1.OrthographicCamera(-100,100,100,-100,0.1,1e4),J1=new $0(I1,B);function H1(Z){J1.mouseButtons.LEFT=Z?c1.MOUSE.ROTATE:c1.MOUSE.PAN,J1.mouseButtons.RIGHT=c1.MOUSE.ROTATE,J("pan-mode").setAttribute("aria-pressed",String(!Z)),J("rotate-mode").setAttribute("aria-pressed",String(Z));let C=F?"拖动平移":Z?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",v=F?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";Q.setAttribute("aria-label",(F?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?v:C+"。滚轮缩放。")),$.querySelector(".hint").textContent=C+"　/　滚轮缩放　/　点击建筑定位"}J("pan-mode").onclick=()=>H1(!1),J("rotate-mode").onclick=()=>H1(!0),H1(!1),J1.minPolarAngle=M(25),J1.maxPolarAngle=M(70),J1.screenSpacePanning=!1,J1.enableDamping=!1,J1.rotateSpeed=0.65,J1.zoomSpeed=1.05,J1.zoomToCursor=!0;let M1=new Map([...k.models,...y.models].map((Z)=>[Z.id,Z]));for(let Z of E.values()){let C=Z.members?.map((v)=>M1.get(v)).filter(Boolean);if(C?.length)Z.bounds=[0,1,2].map((v)=>Math.min(...C.map(($1)=>$1.bounds[v]))).concat([3,4,5].map((v)=>Math.max(...C.map(($1)=>$1.bounds[v]))))}for(let Z of k.models)if(!E.has(Z.id))E.set(Z.id,{id:Z.id,name:"未命名建筑 "+Z.id.split("/").pop(),district:"未命名建筑"});let _1=new Intl.Collator("zh-CN",{numeric:!0}),D1=new Set(j.places.map((Z)=>Z.id)),h1=new Map;for(let Z of[...E.values()].sort((C,v)=>_1.compare(C.name,v.name))){let C=D1.has(Z.id)?"校园地标":Z.district||"建筑";if(!h1.has(C)){let v=document.createElement("optgroup");v.label=C,h1.set(C,v)}h1.get(C).append(new Option(Z.name,Z.id))}if(h1.has("校园地标"))W.append(h1.get("校园地标"));for(let[Z,C]of h1)if(Z!=="校园地标")W.append(C);let d1=!1,u1=null,q=0,g,c,h="",x=!1,V1,E1,A1,O1,C1,Y1,R1=J("place-card"),p1=(Z,C)=>[39.992-C/111034.48,116.304+Z/85403.82];function x1(Z){let C=E.get(Z),v=M1.get(Z);if(v)return[v.origin[0],v.origin[2]];if(C?.bounds)return[(C.bounds[0]+C.bounds[3])/2,(C.bounds[2]+C.bounds[5])/2];if(C?.point)return C.point;let $1=K2.anchor(C);return[$1.x,$1.z]}function u(Z){let C=E.get(Z);if(!C){R1.hidden=!0;return}let v=C.campus==="thu"||(C.district||"").startsWith("清华")?"清华大学":"北京大学",$1=D1.has(C.id)?"校园地标":C.district||"建筑";J("place-kicker").textContent=$1.includes("清华")||$1.includes("北大")||$1==="校园地标"?$1+" · "+v:v+" · "+$1,J("place-name").textContent=C.name;let F1=X7(C.name,C.aliases),w1=C.heightNote?"高度 "+C.heightNote:F1.length?"又称 "+F1.join(" · "):"",q1=J("place-note");q1.textContent=w1,q1.hidden=!w1;let[U2,T2]=p1(...x1(Z));R1.dataset.coords=U2.toFixed(5)+", "+T2.toFixed(5);let a1=J("place-copy");a1.lastChild.textContent="复制坐标",a1.title=R1.dataset.coords,R1.hidden=!1}function P1(Z){if(Z===h&&R1.hidden===!Z)return;h=Z,W.value=Z,u(Z)}J("place-close").onclick=()=>{P1(""),F8(),e1(),clearTimeout(c),c=setTimeout(W8,100)},J("place-locate").onclick=()=>{if(h)S1(h)},J("place-sun").onclick=()=>{let Z=J("env-button");if(Z.getAttribute("aria-expanded")!=="true")Z.click()},J("place-copy").onclick=async()=>{let Z=J("place-copy"),C=Z.lastChild;try{await navigator.clipboard.writeText(R1.dataset.coords),C.textContent="已复制"}catch{C.textContent=R1.dataset.coords}clearTimeout(Z._reset),Z._reset=setTimeout(()=>{C.textContent="复制坐标"},1800)},new ResizeObserver(()=>{$.style.setProperty("--place-card-h",(R1.hidden?0:R1.offsetHeight)+"px")}).observe(R1);let k1=new c1.Group;z1.add(k1);let y1=v0(L),o1=B0(z1,[...f.info.trees,...T.info.trees,...B1.extraTrees||[],...B1.streetTrees||[],...B1.avenueTrees||[]],e1,l.height,B1.forms,()=>g1.invalidate(),J2.tier==="low"?new Set(B1.streetTrees||[]):new Set,B1.hedges||[]),g1=Z5(z1,L,o1,B1,l.height,e1,()=>{clearTimeout(c),c=setTimeout(W8,180)},J,U),b1={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(Z)=>O1?.top(Z)},K2=G5(E,M1,D1,l,S1,J("pins"),B),l1=()=>200/I1.zoom,G2=w0(L,G1,e1),X2=e5({onLost(){if(delete B.dataset.ready,cancelAnimationFrame(q),q=0,G2.stop(),J2.source!=="override"){let Z=A8.indexOf(J2.tier);if(Z>0)e8(A8[Z-1],"recovery")}z("context")},onRestored(){delete B.dataset.ready,y1.invalidate(),g1.invalidate(),e1()},onGiveUp:()=>z("graphics")});if(N1)window.__bake={look:(Z,C,v)=>i2(new c1.Vector3(Z,0,C),45,30,v),ready:()=>x&&Boolean(B.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:L,scene:z1,camera:I1,controls:J1,env:g1,frames:y1,drawScene:(Z)=>I2(Z),render:()=>V8(),motion:(Z)=>{j2=Z}};for(let Z of["input","change"])$.addEventListener(Z,()=>y1.invalidate(),!0);function I2(Z){let C=l1(),v=C>900,{farDetail:$1}=Q2(),F1=v&&($1===0||C>1500&&$1<2),w1=!F1?1:$1===0&&C>1500?4:2;f.merge(v,w1),T.merge(v,w1),o1.coarse(F1),A1?.setWide(v),Y1?.setWide(v),V1?.setWide(v),E1?.setWide(v),g1.focus(J1.target,I1);let q1=C>=350;if(q1)V1?.shadowPass(!0),E1?.shadowPass(!0);try{g1.renderShadow()}finally{if(q1)V1?.shadowPass(!1),E1?.shadowPass(!1)}L.render(z1,Z)}function P2(){if(x&&d1&&U()&&!q)q=requestAnimationFrame(V8)}let V2=0,b2=[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")],A2=new Uint8Array(4096);function $8(){let Z=L.getContext();if(!Z||L.getRenderTarget())return;let C=B.getBoundingClientRect(),v=L.getPixelRatio();for(let $1 of b2){let F1=$1.getBoundingClientRect();if(!F1.width||F1.bottom<C.top||F1.top>C.bottom||F1.right<C.left||F1.left>C.right)continue;let w1=Math.min(32,Math.max(1,Math.round(F1.width*v))),q1=Math.min(32,Math.max(1,Math.round(F1.height*v))),U2=Math.round((F1.left-C.left+F1.width/2)*v-w1/2),T2=Math.round((C.bottom-F1.bottom+F1.height/2)*v-q1/2);try{Z.readPixels(Math.max(0,U2),Math.max(0,T2),w1,q1,Z.RGBA,Z.UNSIGNED_BYTE,A2)}catch{return}let a1=0,s1=0,t1=0;for(let u2=0;u2<w1*q1*4;u2+=16){let Q8=(A2[u2]*0.299+A2[u2+1]*0.587+A2[u2+2]*0.114)/255;a1+=Q8,s1+=Q8*Q8,t1++}let h2=a1/t1,z2=Math.sqrt(Math.max(0,s1/t1-h2*h2)),C2=h2<0.64&&(h2>0.1||z2>0.06);if(window.__orbit)(window.__orbit.chrome??={})[$1.className.split(" ")[0]]={mean:+h2.toFixed(3),sd:+z2.toFixed(3),dense:C2};if($1.dataset.backdrop==="dense"!==C2)if(C2)$1.dataset.backdrop="dense";else delete $1.dataset.backdrop}}function e1(){y1.invalidate(),P2()}function V8(){if(q=0,!U())return;if(!X2.canDraw(L.getContext()))return;let Z=f.thematic,C=Q2(),v=y1.capture(I1,(a1)=>{l.set("waterMask",!0),T1.envHeightMask.value=1;try{I2(a1)}finally{l.set("waterMask",!1),T1.envHeightMask.value=0}},j2&&!F?C.motionScale:1,C.msaa),$1=performance.now();if(j2&&L1&&J2.source!=="override"){let a1=$1-i;if(!J2.lean&&Q2().surfaceDetail&&w.record(a1)!=="high")v8(!0),w.reset("high"),P.reset(J2.tier);else{let s1=P.record(a1);if(s1!==J2.tier)if(A8.indexOf(s1)>A8.indexOf(J2.tier)&&J2.lean)v8(!1),P.reset(J2.tier);else v8(!1),w.reset("high"),e8(s1,"auto")}}i=$1,L1=v.drawn;let F1=x&&!N1&&J2.tier!=="low"&&Z.envPhysical.value&&Z.water.value&&Z.envIce.value<0.5&&l1()<850&&G2.eligible(I1)?1-c1.MathUtils.smoothstep(l1(),600,850):0;if(G2.present(I1,v,F1),b1.center=J1.target,K2.render(I1,Q,l1(),h,b1),!j2&&$1-V2>280)V2=$1,$8();if(!B.dataset.ready)B.dataset.ready="true",G.textContent="",X?.(!0),n0();if(b1.coordinates){let{x:a1,z:s1}=J1.target,[t1,h2,z2,C2]=T.info.bounds,u2=a1>=t1&&a1<=z2&&s1>=h2&&s1<=C2;J("ground-readout").textContent=(116.304+a1/85403.82).toFixed(5)+"° E　"+(39.992-s1/111034.48).toFixed(5)+"° N"+(u2?"　地形约 "+(l.height(a1,s1)+l.info.datum).toFixed(1)+" m":"")}let w1=V(J1.getAzimuthalAngle()),q1=90-V(J1.getPolarAngle()),U2=V(Math.atan2(Math.sin(M(w1)),Math.sin(M(q1))*Math.cos(M(w1))));J("north").style.transform="rotate("+U2+"deg)";{let a1=J("angle"),s1=Math.round(q1)+"°";if(a1.value!==s1)a1.value=s1,a1.setAttribute("aria-label","俯角 "+s1),a1.title="俯角 "+s1+"（视线与地面的夹角）"}let T2=F?"":(0.12+0.88*c1.MathUtils.smoothstep(l1(),220,1500)).toFixed(2);if(N&&N.style.opacity!==T2)N.style.opacity=T2;B.dataset.azimuth=w1.toFixed(2),B.dataset.pitch=q1.toFixed(2),B.dataset.span=l1().toFixed(2)}let j2=!1,d2;function $2(){if(!x||!d1||!U()||g)return;g=setTimeout(()=>{if(g=0,!U())return;I1.updateMatrixWorld();let Z=l1()/Math.max(1,D.clientHeight),C=(D.clientWidth+D.clientHeight)*Z;for(let v of[f,T])v.detail(Z,J1.target,C);A1?.detail(Z),V1?.update(I1,D,l1(),h),E1?.update(I1,D,l1(),h),O1?.update(I1,D,l1()),o1.update(J1.target,l1(),{azimuth:J1.getAzimuthalAngle(),pitch:Math.PI/2-J1.getPolarAngle()}),C1?.update(J1.target,l1())},j2?150:85)}function W8(){if(!U())return;let Z=new URLSearchParams;if(g1.write(Z),h)Z.set("place",h);if(J2.source==="override")Z.set("quality",J2.tier);Z.set("at",[J1.target.x,J1.target.y,J1.target.z].map((v)=>v.toFixed(1)).join(",")),Z.set("orbit",[V(J1.getAzimuthalAngle()),90-V(J1.getPolarAngle()),l1()].map((v)=>v.toFixed(1)).join(",")),history.replaceState(null,"","#"+Z),K?.();let C=J("pixel-link");if(C.setAttribute("data-camera-link",""),C.href="index.html?pixel=1#"+Z,J("atlas-link").href="pixel.html#"+Z,F)$.querySelector("nav [data-resume=orbit]").href="index.html#"+Z}function F8(){if(u1)u1=null,o1.cut(null)}function _8(){if(u1&&(h!==u1.id||l1()>320||Math.hypot(J1.target.x-u1.tx,J1.target.z-u1.tz)>45))F8();x0(I1,J1,T.info.bounds),P2(),$2(),clearTimeout(c),c=setTimeout(W8,220)}J1.addEventListener("change",_8);function i2(Z,C,v,$1,F1=20){J1.maxPolarAngle=M(90-F1);let w1=M(F?45:C),q1=M(F?30:Y(v,F1,65)),U2=3600;J1.target.copy(Z),I1.position.set(Z.x+U2*Math.sin(w1)*Math.cos(q1),Z.y+U2*Math.sin(q1),Z.z+U2*Math.cos(w1)*Math.cos(q1)),I1.zoom=Y(200/$1,J1.minZoom,J1.maxZoom),I1.updateProjectionMatrix(),J1.update(),_8()}let N3=new c1.Vector2;function z8(){if(!U())return;let{clientWidth:Z,clientHeight:C}=D,v=Z/C;I1.left=-100*v,I1.right=100*v,I1.top=100,I1.bottom=-100,J1.minZoom=200/Math.max(5700,6000/v),J1.maxZoom=50;let $1=Q2(),F1=F?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,$1.maxDpr,Math.sqrt($1.pixelBudget/(Z*C)));B.style.imageRendering=F?"pixelated":"auto";let w1=L.getSize(N3);if(L.getPixelRatio()!==F1||w1.x!==Z||w1.y!==C)L.setPixelRatio(F1),L.setSize(Z,C,!1);y1.invalidate(),I1.updateProjectionMatrix(),_8()}J1.addEventListener("start",()=>{if(clearTimeout(d2),j2)return;j2=!0,$.classList.add("manipulating"),O1?.motion(!0)}),J1.addEventListener("end",()=>{clearTimeout(d2),d2=setTimeout(()=>{if(j2=!1,$.classList.remove("manipulating"),L1=!1,O1?.motion(!1),J2.lean&&!n)v8(!1),w.reset("high");if(J2.source!=="override"){let Z=P.settle();if(A8.indexOf(Z)>A8.indexOf(J2.tier))v8(!1),w.reset("high"),e8(Z,"auto")}if(!U())return;if(Q2().motionScale<1)y1.invalidate();$2(),P2()},360)});let $3=null,f8=null,x2=null,D3=()=>{return $3??=[...f.info.trees,...T.info.trees,...B1.extraTrees||[],...B1.streetTrees||[],...B1.avenueTrees||[]].map(([,Z,C,v])=>{let $1=l.height(Z,C);return[Z,C,$1+8.3*v,$1+2.6*v,3.4*v]}),f8??=x8.flatMap((Z)=>Z.replaces.map((C)=>M1.get(C)).filter(Boolean).map((C)=>({id:C.id,bounds:C.bounds}))),{boxes:f8,trees:$3}},R=null,p=null;function m(Z){if(R)return R[Z]||null;p??=D2("data/building-fronts.json").then((C)=>{if(R=C,x2&&h===x2.id&&x2.view?.equals(I1.position)&&I1.zoom===x2.zoom)S1(x2.id)},()=>{R={}});return}function U1(Z,C,v){if(!C||Q.clientWidth>=Q.clientHeight)return{};if(Z)return Z.roof?{roof:Z.roof,over:0,...Z.near?{least:Z.near}:{}}:{};return v<=D0+1?{roof:0.25,over:0.2}:{}}function S1(Z){if(Z==="thu/avenue"){N8("avenue");return}let C=E.get(Z),v=C?.bounds?C.members.map((m2)=>M1.get(m2)).filter(Boolean):null,$1=M1.get(Z)||(v?{bounds:C.bounds}:null);if(!C)return;P1(Z),x2=null,F8();let F1=x8.find((m2)=>m2.place===Z&&m2.at),w1,q1;if($1)q1=$1.bounds,w1=v?new c1.Vector3((q1[0]+q1[3])/2,q1[1],(q1[2]+q1[5])/2):new c1.Vector3(...$1.origin);else if(F1){let[m2,Z8]=F1.at,G8=l.height(m2,Z8),n2=F1.radius;w1=new c1.Vector3(m2,G8+1,Z8),q1=[m2-n2*0.7,G8,Z8-n2*0.7,m2+n2*0.7,G8+Math.max(3,Math.min(10,n2*0.6)),Z8+n2*0.7]}else w1=K2.anchor(C),q1=[w1.x-3,w1.y-0.5,w1.z-3,w1.x+3,w1.y+3,w1.z+3];let U2=Math.max(0.95,Q.clientWidth/Q.clientHeight),T2=Math.hypot(q1[3]-q1[0],q1[5]-q1[2]),a1=q1[4]-q1[1],s1=Math.max(22,1.24*T2/U2,1.2*(T2*0.48+a1*0.85));if(!$1&&!F1)s1=Z==="relation/21716245"?320:135;let t1=Q0(Z)||(v?.length?Q0(v[0].id):null);if(t1?.phone&&Q.clientWidth<Q.clientHeight)t1={...t1,...t1.phone};let h2=!t1&&$1&&!v?m(Z):null,z2=t1?t1.azimuth:h2?h2[2]:$1||F1?0:V(J1.getAzimuthalAngle()),C2=t1?t1.tilt:$1||F1?D0:Math.min(45,90-V(J1.getPolarAngle())),u2=t1?.look||t1?.front||(h2?h2.slice(0,2):null);if(t1)s1=Math.max(s1,30);if(t1?.extent)s1=t1.extent;let Q8=w1;if(($1||F1)&&!F){let m2=[V1?.surfaces(),E1?.surfaces()].filter(Boolean);x2=m2.length<2||h2===void 0?{id:Z}:null;let Z8=l5({meshes:m2,...D3()},(q1[0]+q1[3])/2,(q1[2]+q1[5])/2,Math.min(260,Math.max(90,s1*1.6)),new Set([Z,...(v||[]).map((U8)=>U8.id)])),G8=!!(t1||h2);if(!G8&&$1)z2=(q1[3]-q1[0]>=q1[5]-q1[2]?[0,180]:[-90,90]).map((M8)=>[M8,a8(Z8,q1,M8,C2,!1)+(M8===0||M8===-90?0:0.04)]).sort((M8,d8)=>M8[1]-d8[1])[0][0];let n2=t1?.tilt<g3,P8=n2?{azimuth:z2,pitch:Math.max(N0,C2)}:n5(Z8,q1,z2,Y(C2,g3,w3),{turn:!0,maxPitch:w3,turnLimit:t1?30:G8?45:90,trees:!G8,entrance:u2});if(Math.abs(P8.azimuth-z2)>20)u2=null;z2=P8.azimuth,C2=P8.pitch;let r2=W2(),v2=o5(q1,z2,C2,{entrance:u2,aspect:Q.clientWidth/Q.clientHeight,free:r2.free,shift:(r2.bottom-r2.top)/2/r2.height,extent:t1?.extent||0,least:t1?30:22,low:t1?.low,wall:t1?.wall,...U1(t1,$1&&!v,C2)});if(window.__orbit)window.__orbit.focus={id:Z,azimuth:z2,pitch:C2,...v2};s1=v2.extent,Q8=new c1.Vector3(...v2.target);let c8=t1?.look?t1.front:v2.entrance;b1.focusPin=t1?.front?{id:Z,pt:new c1.Vector3(c8[0],q1[4]+1.3,c8[1])}:null;let M3=a8(Z8,q1,z2,C2,!0,v2.entrance);if(n2||M3-a8(Z8,q1,z2,C2,!1,v2.entrance)>0.05){let U8=M(z2);u1={id:Z,x:v2.entrance[0],z:v2.entrance[1],dx:Math.sin(U8),dz:Math.cos(U8),r:n2?Y(0.45*v2.extent*Q.clientWidth/Q.clientHeight,4,40):Y(0.3*v2.width,4,14),tx:v2.target[0],tz:v2.target[2],...n2?{back:6}:{},length:Y((n2?20:16)/Math.tan(M(C2)),25,n2?80:60)},o1.cut(u1)}}if(i2(Q8,z2,C2,s1,Math.min(g3,C2)),x2)x2.view=I1.position.clone(),x2.zoom=I1.zoom}let r1=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],Z2=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],_2=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],i1=()=>Q.clientWidth<Q.clientHeight||Q.clientHeight<600;function W2(){let Z=Q.getBoundingClientRect(),C=0,v=0;for(let $1 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let F1=$1.getBoundingClientRect();if(!F1.height||F1.bottom<Z.top||F1.top>Z.bottom)continue;if((F1.top+F1.bottom)/2-Z.top<Z.height/2){if(!$1.matches(".location")||i1()&&F1.width>0.35*Z.width)C=Math.max(C,F1.bottom-Z.top)}else v=Math.max(v,Z.bottom-F1.top)}return{height:Z.height,top:C,bottom:v,free:Y((Z.height-C-v)/Z.height,0.5,1)}}function q2(Z,{pitch:C,from:v,to:$1,prefer:F1,side:w1,cost:q1,depth:U2=1.06}){let T2=Q.clientWidth/Q.clientHeight,a1=M(C),s1=null,{height:t1,top:h2,bottom:z2,free:C2}=W2();for(let P8=v;P8<=$1;P8+=5){let r2=M(P8),v2=[Math.sin(r2)*Math.cos(a1),Math.sin(a1),Math.cos(r2)*Math.cos(a1)],c8=[Math.cos(r2),-Math.sin(r2)],M3=[v2[1]*-Math.sin(r2),v2[2]*Math.cos(r2)-v2[0]*-Math.sin(r2),-v2[1]*Math.cos(r2)],U8=1/0,M8=-1/0,d8=1/0,A3=-1/0;for(let[O0,R0]of Z){let C0=O0*c8[0]+R0*c8[1],q0=O0*M3[0]+R0*M3[2];U8=Math.min(U8,C0),M8=Math.max(M8,C0),d8=Math.min(d8,q0),A3=Math.max(A3,q0)}let P0=Math.max((A3-d8)*U2/C2,(M8-U8)*w1/T2),L0=P0*(1+q1*Math.abs(P8-F1));if(!s1||L0<s1.cost)s1={a:P8,cost:L0,extent:P0,cx:(U8+M8)/2,cy:(d8+A3)/2,xs:c8,up:M3}}let{xs:u2,up:Q8,cx:m2}=s1,Z8=s1.cy+(h2-z2)/2/t1*s1.extent,G8=u2[0]*Q8[2]-u2[1]*Q8[0],n2=new c1.Vector3((m2*Q8[2]-u2[1]*Z8)/G8,0,(u2[0]*Z8-m2*Q8[0])/G8);i2(n2,s1.a,C,s1.extent)}function L2(){if(P1(""),i1()){q2([...Z2,..._2],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let Z=Q.clientWidth/Q.clientHeight;q2(r1,{pitch:59,from:-40,to:50,prefer:10,side:Z<1?1.1:1.04,cost:Z<1?0.001:0.003})}function O2(){let Z=new URLSearchParams(location.hash.slice(1)),C=Q1[Z.get("place")]||Z.get("place"),v=a5(location.hash);if(v)e8(v,"override"),J2.source="override",P.reset(v);if(Z.get("detail")==="lean"||Z.get("detail")==="full")n=!0,v8(Z.get("detail")==="lean");g1.restore(Z);let $1=Z.get("at")?.split(",").map(Number),F1=Z.get("orbit")?.split(",").map(Number);if($1?.length===3&&F1?.length===3&&[...$1,...F1].every(Number.isFinite)&&F1[2]>0){P1(E.has(C)?C:""),i2(new c1.Vector3(Y($1[0],T.info.bounds[0],T.info.bounds[2]),Y($1[1],-10,100),Y($1[2],T.info.bounds[1],T.info.bounds[3])),F1[0],F1[1],F1[2],Y(F1[1],N0,20));return}if(Z.get("view")==="avenue"){N8("avenue");return}if(Z.get("view")==="thu"){N8("thu");return}if(Z.get("view")==="pku"){N8("pku");return}if(Z.get("view")==="all"){L2();return}if(E.has(C)){S1(C);return}L2()}function N8(Z){if(P1(""),Z==="all"){L2();return}if(Z==="avenue"){i2(new c1.Vector3(575,0,-950),0,64,Math.max(3470,850*Q.clientHeight/Q.clientWidth));return}if(i1()){if(Z==="thu")q2(_2,{pitch:55,from:-25,to:25,prefer:10,side:1.06,cost:0.002});else q2(Z2,{pitch:55,from:-10,to:40,prefer:20,side:1.1,cost:0.002});return}if(Z==="thu")i2(new c1.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*Q.clientHeight/Q.clientWidth));else i2(new c1.Vector3(-130,0,0),38,53,Math.max(1680,2540*Q.clientHeight/Q.clientWidth))}J("campus-view").onchange=(Z)=>{N8(Z.target.value),Z.target.value=""},f.onChange(e1),T.onChange(e1),z1.add(f.mesh,T.mesh);let J3=0;function Z3(){if(J3++,H?.(J3===2?96:85,J3===2?"正在绘制首帧":"正在组装校园建筑"),J3===2){if(g1.invalidate(),x=!0,x2&&h===x2.id&&x2.view?.equals(I1.position)&&I1.zoom===x2.zoom)S1(x2.id)}$2(),e1()}if(V1=W0(k1,r,e1,Z3,z,f.thematic,"art/3d/",U,(Z)=>E.get(Z)?.name),E1=W0(k1,X1,e1,Z3,z,T.thematic,"art/tsinghua/",U,(Z)=>E.get(Z)?.name),O1=f5(k1,[{campus:"pku",models:k.models,architecture:V1},{campus:"thu",models:y.models,architecture:E1}],l.height,e1,()=>g1.invalidate()),C1=r5(z1,[{campus:"pku",architecture:V1},{campus:"thu",architecture:E1}],l.height,e1),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:V1,thuArchitecture:E1,landmarks:O1,streetLife:C1,scene:z1,camera:I1};A1=D5(z1,f,e1,l.height,I);let K3=r0();Y1=a0(z1,T,K3,e1),Promise.allSettled([I.heavy,K3,o1.loaded]).then(d0);let G3,U3=new Promise((Z)=>{G3=Z});Promise.all([F3,U3]).then(()=>{let Z=[V1,E1].filter((C)=>C.inView(I1)).map((C)=>C.requestAppearance());return Promise.allSettled(Z)}).then(m0),H?.(74,"正在组装校园建筑");{let Z=new c1.WebGLRenderTarget(1,1);L.setRenderTarget(Z),L.compileAsync(z1,I1).catch(()=>{}).finally(()=>Z.dispose()),L.setRenderTarget(null)}let v3=J("zone-legend"),X3=J("zone-list"),f3=[[f,A1.data.districts],[T,T.info.districts]].flatMap(([Z,C])=>C.map((v,$1)=>{let F1=[1,3,5].map((q1)=>parseInt(v.color.slice(q1,q1+2),16)/255);Z.thematic.zoneColors.value[$1].set(...F1);let w1=document.createElement("button");return w1.type="button",w1.textContent=v.name,w1.style.setProperty("--zone",v.color),X3.append(w1),w1.setAttribute("aria-pressed","false"),w1.onclick=()=>{X3.querySelectorAll("button").forEach((t1)=>t1.setAttribute("aria-pressed",String(t1===w1))),f.set("activeZone",-1),T.set("activeZone",-1),Z.set("activeZone",$1+1),P1("");let[q1,U2,T2,a1]=v.bounds,s1=new c1.Vector3((q1+T2)/2,l.height(...v.center),(U2+a1)/2);i2(s1,0,64,Math.max((T2-q1)*Q.clientHeight/Q.clientWidth,a1-U2)*1.28+35)},{name:v.name,pt:new c1.Vector3(v.center[0],l.height(...v.center)+2,v.center[1])}}));function j1(){l.set("activeZone",0),X3.querySelectorAll("button").forEach((Z)=>Z.setAttribute("aria-pressed","false")),L2()}J("drive-arrows").onchange=(Z)=>{A1.guide.visible=Z.target.checked,Y1.guide.visible=Z.target.checked,e1()},J("zone-all").onclick=j1,J("districts").onchange=(Z)=>{let C=Z.target.checked;if(v3.hidden=!C,l.set("districtView",C),b1.zones=C?f3:null,C)j1();u8(),e1()};let E2=new c1.BufferGeometry,y8=[];for(let[Z,C]of d.points)y8.push(Z,l.height(Z,C)+0.15,C);E2.setAttribute("position",new c1.Float32BufferAttribute(y8,3));let R8=new c1.Points(E2,new c1.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));R8.visible=!1,R8.renderOrder=3,z1.add(R8),new ResizeObserver(()=>{_(),z8()}).observe(Q),g2(()=>{P.reset(J2.tier),z8(),$2(),e1()});function D8(Z,C=0){i2(J1.target.clone(),V(J1.getAzimuthalAngle())+Z,90-V(J1.getPolarAngle())+C,l1(),90-V(J1.maxPolarAngle))}function C8(Z){I1.zoom=Y(I1.zoom*Z,J1.minZoom,J1.maxZoom),I1.updateProjectionMatrix(),J1.update(),_8()}W.onchange=()=>{let Z=W.value;if(J("find-place").value)J("find-place").value="",m8();Z?S1(Z):L2()},J("fit").onclick=L2,J("north").onclick=()=>D8(-V(J1.getAzimuthalAngle())),J("plus").onclick=()=>C8(1.35),J("minus").onclick=()=>C8(0.7407407407407407),J("turn-left").onclick=()=>D8(-45),J("turn-right").onclick=()=>D8(45);let J8=J("map-layers"),h8=J("layers-button"),y3;function Y3(Z){if(O3(J8,h8,Z),!Z)return;let C=E.get(h),v=J("place-evidence");if(v.replaceChildren(),!C?.source)return;y3??=fetch("data/appearance-references.json").then(($1)=>{if(!$1.ok)throw Error($1.status);return $1.json()}).catch(()=>{return y3=null,{}}),y3.then(($1)=>{let F1=$1[C.id];if(!F1||h!==C.id||J8.hidden||!v.isConnected)return;let w1=document.createElement("p");if(w1.textContent=F1.note+" ",F1.url){let q1=document.createElement("a");q1.href=F1.url,q1.target="_blank",q1.rel="noreferrer",q1.textContent="复核资料",w1.append(q1)}v.querySelector("[data-appearance]")?.remove(),w1.dataset.appearance="",v.append(w1)}),v.append(document.createTextNode(C.name+(C.heightNote?" · "+C.heightNote:"")+"。"+(C.formNote||"")+" "));for(let[$1,F1]of[[C.source,"位置来源"],[C.guide,C.heightNote?"标高依据":"校方导览"],[C.formSource,"立面资料"]]){if(!$1||!/^https?:/.test($1))continue;let w1=document.createElement("a");w1.href=$1,w1.target="_blank",w1.rel="noreferrer",w1.textContent=F1,v.append(w1," ")}}h8.onclick=()=>Y3(h8.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(Z)=>{if(!J8.hidden&&!J8.contains(Z.target)&&!h8.contains(Z.target)&&!(L3()&&Z.target.closest("#orbit-canvas,#pins"))&&!Z.target.closest(".zoom,.orientation"))Y3(!1)}),h8.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")Y3(!1)}),J8.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")Y3(!1),h8.focus()});function u8(){let Z=Number(J("basemap").value),C=Z===0,v=C&&!b1.contours;J("terrain-note").hidden=!b1.contours,b1.flat=!v,g1.physical(v&&!J("districts").checked&&!J8.querySelector("[data-layer=canopyHeights]").checked&&!J8.querySelector("[data-layer=compareWater]").checked),l.set("baseline",Z),k1.visible=v;let $1=J8.querySelector("[data-layer=roads]").checked;if(A1.roads.visible=C&&$1,Y1.roads.visible=v&&$1,A1.sports.visible=C,Y1.sports.visible=v,o1.group.visible=v&&J("trees").checked,J("trees").disabled=!v,J("outline-control").hidden=C,J("baseline-credit").hidden=C,J("raster-credit").hidden=C,J("raster-credit").textContent=Z===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",Z===3)J("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(Z===1)J("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(Z===2)J("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";e1()}J("source-photo").addEventListener("click",()=>{let{x:Z,z:C}=J1.target,v=Math.max(55,Math.min(650,l1()*0.54)),$1=[116.304+(Z-v)/85403.82,39.992-(C+v)/111034.48,116.304+(Z+v)/85403.82,39.992-(C-v)/111034.48],F1=new URLSearchParams({bbox:$1.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});J("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+F1}),J("imagery-link").addEventListener("click",()=>{let{x:Z,z:C}=J1.target,v=new URL("https://www.arcgis.com/apps/mapviewer/index.html");v.search=new URLSearchParams({basemap:"satellite",center:[116.304+Z/85403.82,39.992-C/111034.48].map(($1)=>$1.toFixed(6)).join(","),level:"18"}),J("imagery-link").href=v.href}),J("basemap").onchange=u8,J("outlines").onchange=(Z)=>{l.set("outlines",Z.target.checked),e1()},J("trees").onchange=u8,J("name-density").onchange=(Z)=>{b1.density=Z.target.value,e1()},J("history-trees").onchange=(Z)=>{R8.visible=Z.target.checked,J("history-legend").hidden=!R8.visible,e1()},J("coordinates").onchange=(Z)=>{b1.coordinates=Z.target.checked,J("ground-readout").hidden=!Z.target.checked,J("map-centre").hidden=!Z.target.checked,e1()},J("laser-points").onchange=(Z)=>{b1.laser=Z.target.checked,e1()};for(let Z of J8.querySelectorAll("[data-layer]"))Z.onchange=()=>{let C=Z.dataset.layer;if(l.set(C,Z.checked),C==="roads")A1.roads.visible=Z.checked&&Number(J("basemap").value)===0,Y1.roads.visible=A1.roads.visible&&!b1.contours;if(C==="contours")b1.contours=Z.checked,J("height-legend").hidden=!Z.checked,u8();if(C==="canopyHeights"||C==="compareWater")u8();if(C==="canopyHeights")J("canopy-legend").hidden=!Z.checked;if(C==="compareWater")J("water-legend").hidden=!Z.checked;e1()};J("contour-step").onchange=(Z)=>{b1.interval=Number(Z.target.value),l.set("interval",b1.interval),J8.querySelector("[data-layer=contours]").checked=!0,l.set("contours",!0),b1.contours=!0,J("height-legend").hidden=!1,u8(),e1()};let l2=J("find-place"),Q3=[...W.options].filter((Z)=>Z.value),Y7=new Map(Q3.map((Z)=>[Z.value,Z])),Q7=(Z)=>!!x8.find((C)=>C.place===Z||C.replaces.includes(Z)||C.clip?.model===Z)||!!E.get(Z)?.members?.some((C)=>x8.some((v)=>v.replaces.includes(C))),M7=K7(Q3.map((Z)=>E.get(Z.value)||{id:Z.value,name:Z.textContent}),{landmark:Q7,featured:(Z)=>D1.has(Z.id)||!!Z.major,locate:(Z)=>{let C=M1.get(Z.id),v=C?C.origin:K2.anchor(Z);return C?[v[0],v[2]]:[v.x,v.z]}}),B7=(Z,C,v)=>{let $1=!1;for(let F1=0,w1=Z.length-1;F1<Z.length;w1=F1++){let[q1,U2]=Z[F1],[T2,a1]=Z[w1];if(U2>v!==a1>v&&C<(T2-q1)*(v-U2)/(a1-U2)+q1)$1=!$1}return $1},H7=()=>{let{x:Z,z:C}=J1.target;return{campus:B7(_2,Z,C)?"thu":"pku",at:[Z,C]}},I0={thu:"清华",pku:"北大"},p8=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),R2=J("place-matches"),h3=new Map(Q3.map((Z)=>[Z,Z.parentElement])),I3=!1;function A0(Z){if(!Z)return;if(l2.value="",R2.hidden=!0,m8(),S1(Z.value),l2.blur(),R2.contains(document.activeElement))Q.focus({preventScroll:!0})}function m8(){let Z=l2.value.trim().toLowerCase(),C=H7(),v=Z?M7(Z,C).map(($1)=>Y7.get($1.id)):Q3;if(!R2.hidden)R2.hidden=!Z;if(Z&&document.activeElement===l2){R2.replaceChildren();for(let $1 of v.slice(0,8)){let F1=document.createElement("button"),w1=document.createElement("small");F1.type="button",F1.title=$1.textContent;let q1=document.createElement("i"),U2=document.createElement("span"),T2=document.createElement("b");q1.className="match-glyph",q1.setAttribute("aria-hidden","true"),q1.innerHTML=g0($1.textContent,h3.get($1).label),T2.textContent=$1.textContent,U2.append(T2),F1.append(q1,U2);let a1=E.get($1.value)?.campus==="thu"?"thu":"pku",s1=h3.get($1).label;w1.textContent=a1===C.campus||s1.includes(I0[a1])?s1:s1+" · "+I0[a1],U2.append(w1),F1.onclick=()=>A0($1),R2.append(F1)}if(!v.length){let $1=document.createElement("p");$1.textContent="没有匹配的地点",R2.append($1)}if(!p8.matches){let $1=l2.closest(".location");R2.style.top=$1.offsetTop+$1.offsetHeight+8+"px",R2.style.left=$1.offsetLeft+"px",R2.style.width=Math.max($1.offsetWidth,340)+"px"}R2.hidden=!1}if(!p8.matches||I3){if(Z||I3){for(let $1 of h1.values())$1.replaceChildren();for(let $1 of p8.matches?Q3:v)h3.get($1).append($1)}I3=!!Z&&!p8.matches,W.options[0].textContent=Z&&!v.length?"没有匹配的地点":"浏览校园",W.value=I3?"":h}return v[0]}function E0(){if(p8.matches&&document.activeElement===l2)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",E0),l2.onfocus=()=>{E0(),m8()},l2.oninput=m8,l2.onkeydown=(Z)=>{if(Z.isComposing)return;if(Z.key==="Enter")A0(m8()),Z.preventDefault();if(Z.key==="ArrowDown"&&!R2.hidden)Z.preventDefault(),R2.querySelector("button")?.focus();if(Z.key==="Escape")R2.hidden=!0,l2.blur()};let F0=(Z)=>{if(!R2.contains(Z.relatedTarget)&&Z.relatedTarget!==l2)R2.hidden=!0};l2.addEventListener("focusout",F0),R2.addEventListener("focusout",F0),R2.onkeydown=(Z)=>{if(Z.key==="Escape"){l2.focus(),R2.hidden=!0;return}if(Z.key==="ArrowDown"||Z.key==="ArrowUp")Z.preventDefault(),(Z.key==="ArrowDown"?Z.target.nextElementSibling:Z.target.previousElementSibling||l2)?.focus()},p8.addEventListener("change",()=>{R2.hidden=!0,m8()});let q8=null;B.addEventListener("pointerdown",(Z)=>{q8=Z.isPrimary&&Z.button===0&&!Z.shiftKey?[Z.clientX,Z.clientY]:null}),B.addEventListener("pointercancel",()=>q8=null),B.addEventListener("pointermove",(Z)=>{if(q8&&Math.hypot(q8[0]-Z.clientX,q8[1]-Z.clientY)>4)q8=null});function _0(Z,C){if(!x||!k1.visible)return;let v=B.getBoundingClientRect();O.set((Z-v.left)/v.width*2-1,1-(C-v.top)/v.height*2),A.setFromCamera(O,I1);let $1=[V1.pick(A),E1.pick(A),O1.pick(A)].filter(Boolean).sort((F1,w1)=>F1.distance-w1.distance)[0];if($1)S1($1.id)}B.addEventListener("pointerup",(Z)=>{if(q8)_0(Z.clientX,Z.clientY);q8=null});let V7=j0(B,{read:()=>({x:J1.target.x,z:J1.target.z,heading:V(J1.getAzimuthalAngle()),pitch:90-V(J1.getPolarAngle()),span:l1()}),apply:(Z)=>i2(new c1.Vector3(Z.x,J1.target.y,Z.z),Z.heading,Z.pitch,Z.span),limits:()=>({min:200/J1.maxZoom,max:200/J1.minZoom}),fixed:()=>F,start:()=>J1.dispatchEvent({type:"start"}),end:()=>J1.dispatchEvent({type:"end"}),pick:_0});return window.addEventListener("keydown",(Z)=>{if(!U()||Z.target.closest?.("select,input,a,button")||Z.ctrlKey||Z.metaKey)return;switch(Z.key){case"ArrowLeft":D8(-10);break;case"ArrowRight":D8(10);break;case"ArrowUp":D8(0,5);break;case"ArrowDown":D8(0,-5);break;case"+":case"=":C8(1.25);break;case"-":C8(0.8);break;case"Home":L2();break;default:return}Z.preventDefault()}),B.addEventListener("webglcontextlost",(Z)=>{Z.preventDefault(),X2.lose()}),B.addEventListener("webglcontextrestored",()=>X2.restore()),{resume(Z){let C=new URLSearchParams(location.search).get("pixel")==="1",v=C&&new URLSearchParams(location.search).get("panel")==="weather"&&(!d1||Z);F=C,J1.enableRotate=!F,$.classList.toggle("fixed-projection",F),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",F);for(let F1 of $.querySelectorAll("nav a"))if(F1.dataset.resume===(F?"pixel":"orbit"))F1.setAttribute("aria-current","page");else F1.removeAttribute("aria-current");if(F)H1(!1);else H1(J("rotate-mode").getAttribute("aria-pressed")==="true");if(J("north").disabled=F,F)document.title="云上校园 · 等距模式";if(g1.resume(),_(),z8(),!d1)i2(new c1.Vector3,40,34,320),d1=!0,Z=!0;if(Z)O2();if(G3(),v&&J("env-panel").hidden)J("env-button").click();W8(),$2(),e1()},suspend(){if(V7.cancel(),g1.suspend(),y1.release(),G2.release(),clearTimeout(d2),j2=!1,$.classList.remove("manipulating"),O1?.motion(!1),clearTimeout(c),clearTimeout(g),g=0,cancelAnimationFrame(q),q=0,Y3(!1),J("env-button").getAttribute("aria-expanded")==="true")J("env-button").click()},flush:W8}}export{z9 as mountOrbit};
