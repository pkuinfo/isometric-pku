import{a as O8,b as x0,c as Z7,d as K7,e as X7,f as Y7,g as Q7}from"./app-mnbkwz3q.js";import{ja as w3,ka as $8,la as E2,ma as J7}from"./app-50n7113s.js";import{na as n3,oa as K5,pa as N3,qa as b8,ra as g8,sa as o3}from"./app-aj2bmdny.js";import{Ga as O3,Ha as F8,Ia as X2,Ja as V2,Ka as y8,La as Z3,Ma as g2,Na as e5,Oa as $7,Pa as I0,Ra as R3}from"./app-37cxpssg.js";import{pc as n}from"./app-rm4gx6y2.js";function S0($,Z,X,B,U){let J=X.heading*Math.PI/180,G=X.span/U,Q=($-B/2)*G,N=(Z-U/2)*G/Math.sin(X.pitch*Math.PI/180);return[Q*Math.cos(J)+N*Math.sin(J),N*Math.cos(J)-Q*Math.sin(J)]}function j0([$,Z]){let X=Z.x-$.x,B=Z.y-$.y;return{x:($.x+Z.x)/2,y:($.y+Z.y)/2,distance:Math.max(1,Math.hypot(X,B)),angle:Math.atan2(B,X)}}function D7($,Z,X){if(X)return"transform";let[B,U]=Z.map((Q,N)=>({x:Q.x-$[N].x,y:Q.y-$[N].y})),J=Math.hypot(B.x+U.x,B.y+U.y)/2,G=Math.hypot(B.x-U.x,B.y-U.y)/2;if(J>=5&&J>G*1.4&&B.x*U.x+B.y*U.y>0)return"orbit";if(G>=5)return"transform";return null}function G7($,Z,X,B,U,J,G,Q){let N={...$},H=Z[0],W=X[0];if(X.length===2){if(H=j0(Z),W=j0(X),B==="orbit")return N.heading-=(W.x-H.x)*0.3,N.pitch=Math.max(20,Math.min(65,$.pitch-(W.y-H.y)*0.22)),N;N.span=Math.min(Q.max,Math.max(Q.min,$.span*H.distance/W.distance));let V=W.angle-H.angle;if(!U)N.heading+=Math.atan2(Math.sin(V),Math.cos(V))*180/Math.PI}let Y=S0(H.x,H.y,$,J,G),M=S0(W.x,W.y,N,J,G);return N.x+=Y[0]-M[0],N.z+=Y[1]-M[1],N}function z0($,{read:Z,apply:X,limits:B,fixed:U,start:J,end:G,pick:Q}){let N=new Map,H=[],W=[],Y=null,M=null,V=0,D=()=>Array.from(N.values());function _(){if(cancelAnimationFrame(V),V=0,!N.size||N.size>2)return;let z=D();if(z.every((S,$1)=>S.x===H[$1].x&&S.y===H[$1].y))return;if(z.length===2){let S=D7(W,z,U());if(S)Y=S,W=z;if(!Y)return}if(z.length===1&&M)return;X(G7(Z(),H,z,Y,U(),$.clientWidth,$.clientHeight,B())),H=z}function E(){H=D(),W=H,Y=null}function j(z){let S=$.getBoundingClientRect();return{x:z.clientX-S.left,y:z.clientY-S.top}}function F(z){if(z.pointerType!=="touch")return;z.stopImmediatePropagation(),_();let S=j(z);if(M=N.size===0?S:null,!N.size)J();N.set(z.pointerId,S),$.setPointerCapture(z.pointerId),E()}function A(z){if(!N.has(z.pointerId))return;z.stopImmediatePropagation();let S=j(z);if(M&&Math.hypot(M.x-S.x,M.y-S.y)>4)M=null;if(N.set(z.pointerId,S),!V)V=requestAnimationFrame(_)}function O(z){if(!N.has(z.pointerId))return;if(z.stopImmediatePropagation(),z.type==="pointerup")A(z);else M=null;if(_(),N.delete(z.pointerId),E(),!N.size){if(G(),M)Q(z.clientX,z.clientY)}M=null}function L(){cancelAnimationFrame(V),V=0,M=null;let z=[...N.keys()];N.clear(),E();for(let S of z)if($.hasPointerCapture(S))$.releasePointerCapture(S);if(z.length)G()}for(let[z,S]of Object.entries({pointerdown:F,pointermove:A,pointerup:O,pointercancel:O,lostpointercapture:O}))$.addEventListener(z,S,!0);return window.addEventListener("blur",L),{cancel:L}}import*as A2 from"three";import*as B2 from"three";var T1={envSun:{value:new B2.Vector3(0,1,0)},envBeam:{value:new B2.Vector3(1,1,1)},envSky:{value:new B2.Vector3(0.7,0.7,0.7)},envGround:{value:new B2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new B2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new B2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new B2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new B2.Vector4},envPhenology:{value:new B2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new B2.Vector3},envGlow:{value:new B2.Vector3},envFocus:{value:new B2.Vector3},envEye:{value:new B2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new B2.Matrix4},envTopInfo:{value:new B2.Vector4(640,200,0,0)},envHeightMask:{value:0}},U7=[0.085,0.16,0.33],I7=[0.05,0.06,0.07];function p3($,Z){let X=Math.max($,-3),B=1/(Math.sin(X*Math.PI/180)+0.15*Math.pow(X+3.885,-1.253));return U7.map((U,J)=>Math.exp(-(U+I7[J]*(1+4*Z))*B))}var k0=($,Z,X)=>{return $=Math.min(1,Math.max(0,($-Z)/(X-Z))),$*$*(3-2*$)},m3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function c3({alt:$,cloud:Z,rain:X,snow:B,haze:U,day:J,twilight:G,daylight:Q}){let N=(c,b)=>Math.exp(-(((J-c)/b)**2)),H=N(205,60),W=N(15,50)+N(365,50),Y=0.08+0.1*H-0.03*W+0.6*U+0.15*X,M=p3(60,Y),V=p3(Math.max($,-1),Y).map((c,b)=>(c/M[b])**0.6),D=p3(Math.max($,6),Y).map((c,b)=>(c/M[b])**0.6),_=m3(D),E=[1.42,0.88,0.47],j=1-k0($,-1,7),F=D.map((c,b)=>c/_*(1-j)+E[b]*j),A=k0($,-1,0.6),O=Math.max(m3(V),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),L=0.92+0.06*Q,z=F.map((c)=>L*c*O*A*(1-Z*0.94)),S=Z*G*(0.3+0.08*Q-0.07*X+0.06*B),$1=(0.72-0.14*Q*(1-Z))*(1-Z)+Z,a=[(0.46+0.1*G+0.3*Q)*$1+S,(0.55+0.09*G+0.255*Q)*$1+S*0.97,(0.69+0.03*G+0.22*Q)*$1+S*0.9],t=m3(a),r=Math.min(1,Y*0.9+U*0.6);a=a.map((c,b)=>c*(1-r)+t*[1.03,1,0.96][b]*r);let v=a.map((c,b)=>c*[0.7,0.66,0.56][b]+z[b]*0.16*[1,0.96,0.88][b]);return{beam:z,sky:a,ground:v}}function w0($,Z,X){let B=null,U=0,J=new B2.OrthographicCamera;J.layers.set(2);let G=new B2.Color(16777215);return{render(Q,N,H){if(U!==H)B?.dispose(),B=new B2.WebGLRenderTarget(H,H,{minFilter:B2.NearestFilter,magFilter:B2.NearestFilter,generateMipmaps:!1}),U=H;let W=new B2.Box3().setFromPoints(N),Y=W.getCenter(new B2.Vector3);J.position.set(Y.x,W.max.y+10,Y.z),J.up.set(0,0,-1),J.lookAt(Y.x,W.min.y,Y.z),J.updateMatrixWorld();let M=Math.max(W.max.x-W.min.x,W.max.z-W.min.z);Object.assign(J,{left:-M/2,right:M/2,top:M/2,bottom:-M/2,near:1,far:W.max.y-W.min.y+20}),J.updateProjectionMatrix(),Z.envTopMatrix.value.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),Z.envTopInfo.value.set(M,J.far-J.near,0,0);let{background:V,overrideMaterial:D}=Q,_=$.getRenderTarget();Q.background=G,Q.overrideMaterial=X,$.setRenderTarget(B),$.render(Q,J),$.setRenderTarget(_),Q.overrideMaterial=D,Q.background=V,Z.envTop.value=B.texture},dispose(){B?.dispose(),Z.envTop.value=null}}}var k2=`
#include <packing>
uniform sampler2D envShadow,envLampMap,envCityMap,envTop;
vec3 citySample(vec3 p){return texture2D(envCityMap,(p.xz-vec2(${O8[0]}.0,${O8[1]}.0))/vec2(${O8[2]-O8[0]}.0,${O8[3]-O8[1]}.0)).rgb;}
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
`;function g0($,Z,X){let B=new A2.Scene,U=new A2.Camera,J=new A2.Frustum,G=new A2.Matrix4,Q=Z.map(([A,O])=>new A2.Box3(new A2.Vector3(A,-12,O),new A2.Vector3(A+64,20,O+64))),N=matchMedia("(prefers-reduced-motion: reduce)"),H={...T1,frame:{value:null},crop:{value:new A2.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new A2.Matrix4},upUV:{value:new A2.Vector2}},W=new A2.Vector4,Y=new A2.ShaderMaterial({uniforms:H,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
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
      }`}),M=new A2.Mesh(new A2.PlaneGeometry(2,2),Y);M.frustumCulled=!1,B.add(M);let V,D;function _(){clearTimeout(V),cancelAnimationFrame(D)}function E(){if(document.hidden||!H.frame.value)return;if(H.seconds.value=performance.now()/1000,$.render(B,U),H.waves.value>0&&!N.matches)V=setTimeout(()=>{D=requestAnimationFrame(E)},40)}function j(A){return A.updateMatrixWorld(),J.setFromProjectionMatrix(G.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse)),Q.some((O)=>J.intersectsBox(O))}function F(){if(_(),!document.hidden)X()}return N.addEventListener("change",F),document.addEventListener("visibilitychange",F),{eligible(A){return!N.matches&&!document.hidden&&j(A)},present(A,O,L){_(),H.frame.value=O.texture,H.crop.value.copy(O.crop),H.waves.value=L,H.toWorld.value.multiplyMatrices(A.matrixWorld,A.projectionMatrixInverse),W.set(0,1,0,0).applyMatrix4(A.matrixWorldInverse).applyMatrix4(A.projectionMatrix),H.upUV.value.set(W.x*0.5,W.y*0.5),E()},stop:_,release(){_(),H.frame.value=null}}}var e2=($)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+$+"</svg>",A7={gate:e2('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6a3 3 0 0 1 6 0v6"/><path d="M3 20h18"/>'),library:e2('<path d="M5 4.5h4.5a2.5 2.5 0 0 1 2.5 2.5v13a2 2 0 0 0-2-2H5z"/><path d="M19 4.5h-4.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h5z"/>'),water:e2('<path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),food:e2('<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.2 1.3-3.5 3.7-3.5 7v3H17"/>'),sport:e2('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/><path d="M6 6c3 2.5 3 9.5 0 12M18 6c-3 2.5-3 9.5 0 12"/>'),home:e2('<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'),monument:e2('<path d="M10 3h4l1 13H9z"/><path d="M7 16h10v4H7z"/><path d="M5 20h14"/>'),garden:e2('<path d="M12 21v-7"/><path d="M12 14c-4 0-6.5-2.8-6.5-6.5C9.5 7.5 12 10 12 14Z"/><path d="M12 14c4 0 6.5-2.8 6.5-6.5-4 0-6.5 2.5-6.5 6.5Z"/>'),hall:e2('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>'),station:e2('<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9.5 14h.01M14.5 14h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4"/>'),building:e2('<path d="M5 20.5V5.5l7-2v17M12 7.5l7 2v11"/><path d="M8 8h1M8 11h1M8 14h1M15 12h1M15 15h1"/><path d="M3 20.5h18"/>'),road:e2('<path d="M8 3.5 5 20.5M16 3.5l3 17"/><path d="M12 4v2.5M12 10.5v3M12 17.5v3"/>'),pin:e2('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>')},E7=[["station",/站|地铁|出口/],["road",/路$|街$|大道|道路|胡同/],["gate",/[东西南北]门|校门|门$/],["library",/图书馆|书馆|档案馆|书店/],["water",/湖|池|河|塘|泉|溪|水/],["food",/食堂|餐厅|饭|咖啡|面包|超市|小吃|美食/],["sport",/体育|运动|球场|操场|游泳|田径|健身|网球|篮球|足球/],["home",/宿舍|公寓|斋|学生.*楼|家属|住宅|楼群|园区|里$/],["monument",/像$|碑|塔|钟|亭|雕|石舫|华表|日晷/],["garden",/园$|花园|林|山|岛|草坪/],["hall",/讲堂|礼堂|剧院|博物馆|纪念馆|艺术馆|展览|音乐厅/],["building",/楼|馆|院|中心|所|厅|堂|室|部|系/]];function F7($="",Z=""){for(let X of[$,Z])for(let[B,U]of E7)if(U.test(X))return B;return"pin"}function b0($,Z){return A7[F7($,Z)]}function v0($,Z,X){let[B,U,J,G]=x0.bounds,Q=360,N=Z.getAzimuthalAngle(),H=Z.getPolarAngle(),W=Math.sin(N),Y=Math.cos(N),M=Math.max(0.1,Math.cos(H)),V=Math.sin(H)/M,D=($.right-$.left)/($.top-$.bottom),_=D*Math.abs(Y)+Math.abs(W)/M,E=D*Math.abs(W)+Math.abs(Y)/M,j=Math.min((J-B-720)/_,(G-U-720)/E),F=Math.min(($.top-$.bottom)/$.zoom,j),A=Z.target,O=(c,b,T)=>Math.max(b,Math.min(T,c));A.y=O(A.y,-10,100);let L=F*_/2,z=F*E/2,S=A.y*V*W,$1=A.y*V*Y;A.x=O(A.x,Math.max(X[0],B+360+L+S),Math.min(X[2],J-360-L+S)),A.z=O(A.z,Math.max(X[1],U+360+z+$1),Math.min(X[3],G-360-z+$1));let a=F*0.65*V+500,t=Math.max(3600,a+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(t).add(A);let r=($.top-$.bottom)/F,v=t+a+400;if(Math.abs($.zoom-r)>0.0000000001||Math.abs($.far-v)>0.001)$.zoom=r,$.far=v,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as i2 from"three";function f0($){let Z=new i2.OrthographicCamera,X=new i2.Matrix4,B=new i2.Matrix4,U=new i2.Vector2,J=new i2.Vector4,G={texture:null,crop:J,drawn:!1},Q=new Map,N=null,H="",W=!1;function Y(M){X.copy(B).multiply(M.matrixWorld).multiply(M.projectionMatrixInverse);let V=X.elements;J.set(V[0],V[5],(1+V[12]-V[0])/2,(1+V[13]-V[5])/2)}return{invalidate(){W=!1},release(){for(let M of Q.values())M.dispose();Q.clear(),N=null,H="",G.texture=null,W=!1},capture(M,V,D=1,_=4){if(M.updateMatrixWorld(),$.getDrawingBufferSize(U),D<1)U.set(Math.max(1,Math.round(U.x*D)),Math.max(1,Math.round(U.y*D)));_=Math.min(_,$.capabilities.maxSamples);let E=D+"/"+_;if(E!==H)H=E,W=!1,N=Q.get(H)||null;G.drawn=!1;let j=0.87,F=U.x+2*Math.ceil(U.x*(1/j-1)/2),A=U.y+2*Math.ceil(U.y*(1/j-1)/2);if(!N){N=new i2.WebGLRenderTarget(F,A,{minFilter:i2.LinearFilter,magFilter:i2.LinearFilter,generateMipmaps:!1,samples:_}),Q.set(H,N);for(let[O,L]of Q)if(Q.size>2&&L!==N)L.dispose(),Q.delete(O)}else if(N.width!==F||N.height!==A)N.setSize(F,A),W=!1;if(W)Y(M);if(!W||Z.quaternion.angleTo(M.quaternion)>0.000001||Math.abs(Math.log(J.x/j))>0.065||J.z<0||J.w<0||J.x+J.z>1||J.y+J.w>1){Z.copy(M),Z.left*=F/U.x,Z.right*=F/U.x,Z.top*=A/U.y,Z.bottom*=A/U.y,Z.updateProjectionMatrix(),Z.updateMatrixWorld(),B.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse);let O=$.getRenderTarget();$.setRenderTarget(N);try{V(Z)}finally{$.setRenderTarget(O)}W=!0,G.drawn=!0,Y(M)}return G.texture=N.texture,G}}}import*as L2 from"three";import*as h0 from"three";var y0={"art/3d/campus-first.bin.gz":{revision:"fef7eb6003a85723",scale:0.06,sha:"88e1ac1de12d5f1b",source:"art/3d/catalog.json",triangles:29177},"art/3d/geography-first.webp":{revision:"196b61d0c6010a53",sha:"5616a4f74312468a",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"eea088df6dbe413e",sha:"0cc3fa6020fd0118",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"728b6ab0cd5db4f4",sha:"aa4312e76a170ebc",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"333e2278e7405dc2",sha:"0cb1b29662bbbfe5",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"efbaf5ba8fd248d2",sha:"f39c41cf124ed50b",source:"art/tsinghua/terrain.dat"}};function v2($,Z){let X=globalThis.campusEarly,B=X?.get($);if(B)return X.delete($),B;return fetch($,Z)}function d3($){let Z=y0[$]?.revision;return Z?$+"?v="+Z:$}function i8($){let Z=d3($);return globalThis.campusEarly?.has(Z)?Z:null}function F3(){let $;return{promise:new Promise((X)=>{$=X}),open:$}}var u0=F3(),p0=F3(),m0=F3(),_3=u0.promise,W8=p0.promise,P7=m0.promise;function c0(){p0.open()}var w8=W8.then(()=>S8()),d0=F3(),V3=d0.promise.then(()=>S8());function l0(){d0.open()}function n0(){u0.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function o0(){m0.open()}var S8=()=>P7.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)}));async function L7($,Z=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...Z&&{imageOrientation:"flipY"}})}catch{}let X=URL.createObjectURL($);try{let B=new Image;return B.src=X,await B.decode(),B}finally{URL.revokeObjectURL(X)}}async function w2($,{priority:Z,cache:X,flipY:B=!1}={}){let U={...Z&&{priority:Z},...X&&{cache:X}},J=await(Z||X?fetch($,U):v2($));if(!J.ok)throw Error($+" "+J.status);let G=await L7(await J.blob(),B),Q=new h0.Texture(G);return Q.flipY=B&&!(globalThis.ImageBitmap&&G instanceof ImageBitmap),Q.needsUpdate=!0,Q}import*as d2 from"three";function P3($,Z,X,B){let U=X.reduce((D,_)=>D+_.position.length/3,0),J=Object.fromEntries(Object.entries(B).map(([D,_])=>[D,new Float32Array(U*_)])),G=Object.fromEntries(Object.entries(J).map(([D,_])=>[D,new d2.BufferAttribute(_,B[D])])),Q=()=>{let D=new d2.BufferGeometry;for(let[_,E]of Object.entries(G))D.setAttribute(_,E);return D},N=[],H=J.position,W=new d2.Vector3,Y=0;for(let D of X){let _=D.position.length/3;for(let[A,O]of Object.entries(J))O.set(D[A],Y*B[A]);let E=Q();E.setDrawRange(Y,_);let j=E.boundingBox=new d2.Box3;for(let A=Y;A<Y+_;A++)j.expandByPoint(W.fromArray(H,A*3));E.boundingSphere=j.getBoundingSphere(new d2.Sphere);let F=new d2.Mesh(E,Z);$.add(F),N.push(F),Y+=_}let M=Q();M.boundingBox=N.reduce((D,_)=>D.union(_.geometry.boundingBox),new d2.Box3),M.boundingSphere=M.boundingBox.getBoundingSphere(new d2.Sphere);let V=new d2.Mesh(M,Z);return V.visible=!1,$.add(V),{setWide(D){if(V.visible===D)return;V.visible=D;for(let _ of N)_.visible=!D}}}var l3=null;function i0($){l3=$}function E8($,Z){if(!l3){Z();return}let X=!1,B=()=>{if(!X)X=!0,Z()};l3($).then(B,B)}var X8=-1,L3=-0.5,s0=2.5;var r0="art/tsinghua/";async function W3($){return E2(r0+$+".json",{options:{cache:"no-cache"},fetcher:v2})}async function a0(){await W8;let[$,Z,X]=await Promise.all([E2(r0+"street-mesh.bin.gz",{read:"blob"}),W3("field-lines"),W3("oneway")]),B=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(B.length%7)throw Error("Incomplete regional pavement mesh");return{packed:B,lines:Z,directions:X}}function t0($,Z,X,B){let U=new L2.Group,J=new Map,G=null,Q=!1,N=()=>new L2.BufferGeometry().setAttribute("position",new L2.Float32BufferAttribute([],3)),H=new L2.Mesh(N(),new L2.MeshBasicMaterial({color:14737102,side:L2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1})),W=new L2.Mesh(N(),new L2.MeshBasicMaterial({color:16772013,side:L2.DoubleSide}));W.visible=!1,U.add(W),$.add(U,H),Promise.all([X,S8()]).then(([M])=>Y(M)).catch((M)=>console.error("Regional streets",M));function Y({packed:M,lines:V,directions:D}){let _=new L2.ShaderMaterial({uniforms:Z.thematic,side:L2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${k2}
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
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});for(let F=0;F<M.length;F+=7){let A=M[F+6],O=Math.floor(M[F]/24000)+","+Math.floor(M[F+1]/24000);if(!J.has(O))J.set(O,{pos:[],kind:[]});let L=J.get(O);for(let z=0;z<3;z++){let S=M[F+z*2]/100,$1=M[F+z*2+1]/100,a=A===1?0.19:A===2?0.11:A===3?0.13:0.23+(A-4)*0.035;L.pos.push(S,Z.height(S,$1)+a,$1),L.kind.push(A)}}if(J.size)G=P3(U,_,[...J.values()].map((F)=>({position:F.pos,roadType:F.kind})),{position:3,roadType:1}),G.setWide(Q),U.traverse((F)=>{if(F.isMesh)F.renderOrder=L3});let E=[];for(let F of V)for(let A=1;A<F.length;A++){let t=function(r,v){let c=O[0]+(L[0]-O[0])*r+S*v,b=O[1]+(L[1]-O[1])*r+$1*v;return[c,Z.height(c,b)+0.06,b]},O=F[A-1],L=F[A],z=Math.hypot(L[0]-O[0],L[1]-O[1]);if(z<0.01)continue;let S=(L[1]-O[1])*0.09/z,$1=(O[0]-L[0])*0.09/z,a=Math.ceil(z/3);for(let r=0;r<a;r++){let v=r/a,c=(r+1)/a;for(let b of[t(v,-1),t(c,-1),t(c,1),t(v,-1),t(c,1),t(v,1)])E.push(...b)}}H.geometry.dispose(),H.geometry=new L2.BufferGeometry,H.geometry.setAttribute("position",new L2.Float32BufferAttribute(E,3));let j=[];for(let[F,A,O,L]of D)for(let[z,S]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let $1=F+z*O-S*L,a=A+z*L+S*O;j.push($1,Z.height($1,a)+0.53,a)}W.geometry.dispose(),W.geometry=new L2.BufferGeometry,W.geometry.setAttribute("position",new L2.Float32BufferAttribute(j,3)),B()}return{roads:U,sports:H,guide:W,setWide(M){Q=M,G?.setWide(M)}}}import*as d1 from"three";function O7($,Z,X,B,U){let J=document.createElement("canvas");J.width=J.height=$*2;let G=J.getContext("2d");if(!G)return"none";G.scale(2,2),G.lineCap="round";let Q=X==="rain"||X==="mixed"||X==="hail",N=Q?Z?14800:10500:Z?22500:16500,H=Math.round($*$*B/N),W=Math.ceil(Math.sqrt(H)),Y=Math.ceil(H/W);for(let M=0;M<H;M++){let V=(M%W+0.09+Math.random()*0.82)*$/W,D=(Math.floor(M/W)+0.12+Math.random()*0.7)*$/Y,_=0.65+Math.random()*0.35;if(G.globalAlpha=_,G.beginPath(),X==="rain"||Q&&M%3!==0){let E=(Z?10:6)*_;G.moveTo(V,D),G.lineTo(V+E*0.16,D+E),G.lineWidth=Z?1.1:0.9,G.strokeStyle=Z?"#eaf3f986":U?"#bdd6e85c":"#cbdce672",G.stroke()}else G.arc(V,D,(X==="grains"||X==="hail"?1.1:Z?1.9:1.25)*_,0,2*Math.PI),G.fillStyle=Z?"#fffef0ec":"#dfecf5bb",G.fill()}return"url("+J.toDataURL()+")"}function e0($,Z){let X=$.querySelector(".sky-wash"),B=matchMedia("(prefers-reduced-motion: reduce)"),U=new Map,J="clear",G=!1,Q=!1,N=!0;function H(){let{particles:W,rain:Y,snow:M}=g8[J],V=N&&!G&&!document.hidden&&!B.matches&&W&&$.isConnected;if(V){let D=J+(Q?"-night":"");if(Z.dataset.tile!==D){if(!U.has(D))U.set(D,[331,463].map((j,F)=>O7(j,F===1,W,(W==="rain"?0.75:0.45)+3.6*Math.max(Y*Y,M*M),Q)));let[_,E]=U.get(D);Z.style.setProperty("--far-particles",_),Z.style.setProperty("--near-particles",E),Z.dataset.tile=D,Z.dataset.weather=["rain","hail"].includes(W)?"rain":"snow",Z.dataset.heavy=String(M>0.8)}}Z.hidden=!V}return document.addEventListener("visibilitychange",H),B.addEventListener("change",H),{update(W,Y,M,V){J=W,Q=Y<0.35,N=V,X.hidden=!V;let D=g8[W],_=D.cloud>0.3||D.haze>0.7||D.snow>0.15||D.rain>0.25,E=(O,L,z)=>{return O=Math.min(1,Math.max(0,(O-L)/(z-L))),O*O*(3-2*O)},j=1-E(M,4,16),F=1-E(M,-4,0.5),A=1-E(M,-9,-4);X.dataset.tone=_&&!Q?D.snow>0.15?"snow":D.haze>0.7?"fog":D.rain>0.25?"rain":"cloud":"sky";for(let[O,L]of[["--golden",j],["--blue",F],["--night",_?1:A]])X.style.setProperty(O,L.toFixed(3));H()},suspend(){G=!0,H()},resume(){G=!1,H()}}}var H2=d1.MathUtils.smoothstep,R7={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},C7=new d1.Vector3;function $5($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let Z=Date.parse($+"T12:00:00Z");return Number.isFinite(Z)&&new Date(Z).toISOString().slice(0,10)===$}function J5($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var x8=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function q7($){let Z=c3($),{alt:X}=$,B=1+0.6*(1-H2(X,2,12))*(1-H2(-X,1.5,7));if(B>1){for(let M of["sky","ground"])Z[M]=Z[M].map((V)=>V*B);Z.beam=Z.beam.map((M)=>M*(1+(B-1)*0.5))}let U=H2(X,3,14);if(U<=0)return Z5(Z,$);let J=c3({...$,alt:Math.max(X,55),daylight:1}),G=x8(Z.beam),Q=x8(J.beam);if(G>0.0001&&Q>0.0001)Z.beam=Z.beam.map((M,V)=>M+(J.beam[V]*G/Q-M)*0.85*U);let N=(M)=>x8(M.beam)*Math.max(0,Math.sin(X*Math.PI/180))+x8(M.sky),H=Math.max(0,Math.sin(55*Math.PI/180)),W=x8(J.beam)*H+x8(J.sky),Y=1+(Math.min(1.25,Math.max(1,Math.sqrt(W/Math.max(0.05,N(Z)))))-1)*U;for(let M of["beam","sky","ground"])Z[M]=Z[M].map((V)=>V*Y);return Z5(Z,$)}var s8=($,Z,X)=>$.map((B,U)=>B+(Z[U]-B)*X);function Z5($,{alt:Z,cloud:X,rain:B,snow:U,haze:J}){let G=Math.max(0,1-X*1.6)*Math.max(0,1-B*2)*Math.max(0,1-U*2)*(1-0.5*J),Q=H2(Z,-8,-3.5)*(1-H2(Z,9,22))*G;if(Q<=0)return $;let N=Math.min(1,Math.max(0,(Z-0.5)/14)),H=[1,0.56+0.35*N,0.27+0.5*N**1.3],W=x8(H),Y=(1+0.32*H2(Z,0,8))*H2(Z,-1,3)*(1-X*0.94),M=H.map((_)=>_/W*Y),V=s8(s8([0.32,0.42,0.64],[0.44,0.46,0.55],H2(Z,-2.5,0.5)),[0.36,0.41,0.52],H2(Z,1,6)),D=V.map((_,E)=>_*[0.66,0.63,0.55][E]+M[E]*0.2*[1,0.93,0.8][E]);return{beam:s8($.beam,M,Q),sky:s8($.sky,V,Q),ground:s8($.ground,D,Q)}}function T7({alt:$,cloud:Z,rain:X,snow:B,haze:U}){let J=Math.max(0,1-Z*1.6)*Math.max(0,1-X*2)*Math.max(0,1-B*2),G=H2($,-3.5,0.5)*(1-H2($,7,18))*J*(1+0.6*U);return s8([1,0.55,0.3],[1,0.78,0.52],H2($,-2,10)).map((Q)=>Q*G*(0.1+0.06*(1-H2($,2,9))))}function X5($,Z,X,B,U,J,G,Q,N){let H=e0(Q("view"),Q("precipitation")),W=N3(),Y=W.date,M=W.minutes,V="clear",D=!0,_=!0,E=!0,j=null,F,A=null,O=0,L=!0,z=0,S=null,$1=!1,a="campus-weather-beijing-v2";try{let o=JSON.parse(localStorage.getItem(a));if(o)S=o3(o)}catch{}let t=39.992,r=116.304,v="",c,b,T="",K1=-1,e=new d1.Color,Q1=new d1.Color(2898514),U1=new d1.Color(15197654),I=new d1.Color(11197178),w=new d1.Color(14411241),f=new d1.Color(13547952),i=new d1.Color(14861988),d=new d1.Color(4874902),B1=new d1.Color,_1=()=>Math.min(V2().shadowSize,Z.capabilities.maxTextureSize),J1=_1(),P=new d1.WebGLRenderTarget(J1,J1,{minFilter:d1.NearestFilter,magFilter:d1.NearestFilter,generateMipmaps:!1}),k=new d1.OrthographicCamera;k.layers.set(2);let l=new d1.MeshDepthMaterial({depthPacking:d1.RGBADepthPacking,side:d1.DoubleSide}),s=w0(Z,T1,l);g2(()=>{E=!0,J()});let L1=new d1.Color(16777215),k1=new d1.Vector3(760,0,-900),A1=new d1.DataTexture(new Uint8Array([255,255,255,255]),1,1);A1.needsUpdate=!0;let Z1=Q("view").querySelector(".sky-wash"),H1,M1=[],E1=[],G1="",v1,l1=new d1.Vector3;for(let o of[B.bounds[0],B.bounds[2]])for(let P1 of[B.bounds[1],B.bounds[3]])for(let R1 of[-20,150])M1.push(new d1.Vector3(o,R1,P1));T1.envShadow.value=P.texture,T1.envMapSize.value=J1,g2(()=>{let o=_1();if(o===P.width)return;P.setSize(o,o),T1.envMapSize.value=o,E=!0,J()});let f1=null;function q(){f1??=W8.then(()=>w2("art/environment/lamps.webp")).then((o)=>{o.format=d1.RedFormat,T1.envLampMap.value=o,J()},(o)=>{f1=null,console.warn("Lamp map",o)})}let[g,p,y,m]=B.bounds;T1.envLampBounds.value.set(g,p,y-g,m-p);let V1=new d1.BufferGeometry;V1.setAttribute("position",new d1.Float32BufferAttribute(B.lamps.flatMap(([o,P1])=>[o,U(o,P1)+5.2,P1]),3));let F1=new d1.Points(V1,new d1.ShaderMaterial({uniforms:T1,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.5+projectionMatrix[1][1]*220.,2.5,9.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.72,.44),vec3(1.,.94,.79),core),envDark*(1.-.72*smoothstep(350.,1800.,envSpan))*(.70*core+.26*glow));}"}));$.add(F1);function D1(){b=n3(Y,M,t,r);let o=Y+" "+t.toFixed(3)+" "+r.toFixed(3);if(o!==v)v=o,c=K5(Y,t,r),Q("env-transit").textContent="太阳正午 "+b8(c[2])+"　高度 "+n3(Y,c[2],t,r).apparent.toFixed(1)+"°";let P1=b.apparent,R1=H2(P1,-8,5),h1=1-H2(P1,1,29),Z2=g8[V],m1=A??Z2.cloud,n1=Z2.rain,t1=Z2.snow,Q2=Z2.haze;if(j){let K2=H2(performance.now()-j.start,0,6000);if(m1=d1.MathUtils.lerp(j.from.x,m1,K2),n1=d1.MathUtils.lerp(j.from.y,n1,K2),t1=d1.MathUtils.lerp(j.from.z,t1,K2),Q2=d1.MathUtils.lerp(j.from.w,Q2,K2),clearTimeout(F),K2<1&&N()&&!document.hidden)F=setTimeout(D1,450);else j=null}if(L&&Number.isFinite(S?.bearing)&&Number.isFinite(S.wind)){let K2=S.bearing*Math.PI/180;T1.envWind.value.set(-Math.sin(K2),Math.cos(K2),S.wind)}else T1.envWind.value.set(0.86,0.51,2.5);let l2=H2(P1,4,35),G2=(Date.parse(Y+"T12:00Z")-Date.parse(Y.slice(0,4)+"-01-01T12:00Z"))/86400000+1,r2=G2>=355||G2<=46;T1.envIce.value=Number(r2||!L&&V==="heavySnow");let U2=q7({alt:P1,cloud:m1,rain:n1,snow:t1,haze:Q2,day:G2,twilight:R1,daylight:l2});T1.envSun.value.fromArray(b.direction),T1.envBeam.value.fromArray(U2.beam),T1.envSky.value.fromArray(U2.sky),T1.envGround.value.fromArray(U2.ground),T1.envGlow.value.fromArray(T7({alt:P1,cloud:m1,rain:n1,snow:t1,haze:Q2}));let p2=H2(P1,-6,-1.5)*(1-H2(P1,2,9))*(1-m1*0.82)*(1-Q2*0.6);if(T1.envSky.value.x+=0.045*p2,T1.envSky.value.y+=0.012*p2,T1.envDark.value=1-H2(P1,-6,-0.5),T1.envDark.value>0.01)q();let o1=1-H2(P1,-9,-2);if(o1>0)for(let[K2,h8]of[["envSky",[0.6,0.62,0.66]],["envGround",[0.58,0.58,0.6]]])T1[K2].value.set(...T1[K2].value.toArray().map((P8,k8)=>P8*(1-(1-h8[k8])*o1)));H.update(V,R1,P1,_),Q("view").parentElement.classList.toggle("night-ui",_&&P1<-1.5),T1.envWeather.value.set(m1,n1,t1,Q2);let f2=(Date.parse(Y+"T12:00Z")-Date.parse(Y.slice(0,4)+"-01-01T12:00Z"))/86400000+1,T2=H2(f2,68,114)*(1-H2(f2,285,325)),a2=H2(f2,64,90)*(1-H2(f2,99,135)),m2=H2(f2,245,295)*(1-H2(f2,306,331));T1.envPhenology.value.set(T2,a2,m2,1-T2),X.season(T2,f2),e.copy(Q1).lerp(I,R1).lerp(f,p2*0.53).lerp(w,m1*0.8*R1);let M8=Math.max(0,1-m1*1.6)*Math.max(0,1-n1*2)*Math.max(0,1-t1*2)*(1-0.5*Q2);if(M8>0)B1.copy(Q1).lerp(d,H2(P1,-9,-4)).lerp(i,H2(P1,-4,0.5)).lerp(I,H2(P1,8,22)).lerp(w,m1*0.8*R1),e.lerp(B1,M8);$.background=_?e:U1,T1.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),F1.visible=_&&T1.envDark.value>0.04,Q("env-date-value").textContent=Y,Q("env-time-value").textContent=b8(M),Q("env-date").value=Y,Q("env-time").value=b8(M),Q("env-slider").value=M,Q("env-weather").value=L?"auto":V;for(let K2 of document.querySelectorAll("#env-weather-chips button"))K2.setAttribute("aria-pressed",String(K2.dataset.value===(L?"auto":V)));Q("env-slider").style.setProperty("--progress",M/1439*100+"%"),Q("env-live").setAttribute("aria-pressed",String(D)),Q("env-sun").textContent="太阳高度 "+b.apparent.toFixed(1)+"°　方位 "+b.azimuth.toFixed(1)+"°",Q("env-events").textContent="日出 "+b8(c[0])+"　日落 "+b8(c[1]),Q("env-shadow-length").textContent=P1>0?"平地上 10 米立杆影长约 "+(10/Math.tan(P1*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let B8=_?Math.min(1,0.6+0.4*R1):1;if(K1!==B8)K1=B8,$.traverse((K2)=>{if(K2.material?.isMeshBasicMaterial)K2.material.userData.dayColor??=K2.material.color.clone(),K2.material.color.copy(K2.material.userData.dayColor).multiplyScalar(B8**2)});let D8=[Y,M,Math.round(r*10),Math.round(t*10),T2,_].join("/");E=E||D8!==T,T=D8,J()}function S1(){let o=_&&b.apparent>0;T1.envShadowOn.value=o?1:0;let P1=_&&V2().ambientOcclusion&&E1.length>0;if(!P1)T1.envAO.value=0;if(!E||!o&&!P1)return;if(E=!1,P1)s.render($,E1,1024),T1.envAO.value=1;if(!o)return;l1.copy(T1.envSun.value),k.position.copy(k1).addScaledVector(T1.envSun.value,6200),k.lookAt(k1),k.updateMatrixWorld();let R1=new d1.Box3().setFromPoints((E1.length?E1:M1).map((t1)=>t1.clone().applyMatrix4(k.matrixWorldInverse)));Object.assign(k,{left:R1.min.x-2,right:R1.max.x+2,top:R1.max.y+2,bottom:R1.min.y-2,near:Math.max(0.1,-R1.max.z-5),far:-R1.min.z+5}),k.updateProjectionMatrix(),T1.envShadowMatrix.value.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),T1.envShadowTexel.value=(k.right-k.left)/P.width;let{background:h1,overrideMaterial:Z2}=$,m1=Z.getRenderTarget();$.background=L1,$.overrideMaterial=l;let n1=X.group;if(n1)n1.visible=!1;if(Z.setRenderTarget(P),Z.render($,k),n1)n1.visible=!0;$.overrideMaterial=Z2,T1.envShadow.value=A1,X.renderShadow?.(Z,$,k),T1.envShadow.value=P.texture,Z.setRenderTarget(m1),$.background=h1}function q1(){clearTimeout(F),j=null,O++,$1=!1,A=null,Q("env-report").replaceChildren(),Q("weather-details").hidden=!0}function X1(){D=!1,D1(),G()}Q("env-date").onchange=(o)=>{if($5(o.target.value))Y=o.target.value;X1()},Q("env-time").onchange=(o)=>{let P1=J5(o.target.value);if(P1!==null)M=P1;X1()},Q("env-slider").oninput=(o)=>{M=Number(o.target.value),X1()},Q("env-weather").onchange=(o)=>{if(q1(),L=o.target.value==="auto",L)z=0,y1();else V=o.target.value;D1(),G()},Q("env-presets").onchange=(o)=>{if(o.target.value)Y=Y.slice(0,4)+"-"+R7[o.target.value],o.target.value="",X1()},Q("env-live").onclick=()=>{if(D=!D,D)({date:Y,minutes:M}=N3());D1(),G()},Q("env-noon").onclick=()=>{M=c[2],X1()},Q("env-night").onclick=()=>{M=1260,X1()};function O1(o=""){let P1=Q("env-report");if(!S){P1.textContent=o;return}V=S.key,A=S.cloud,Q("weather-readings").replaceChildren(...S.measurements.flatMap(([Z2,m1,n1])=>{let t1=document.createElement("dt"),Q2=document.createElement("dd");return t1.textContent=Z2,Q2.textContent=m1+n1,[t1,Q2]})),Q("weather-details").hidden=!1;let h1=document.createElement("a");h1.href="https://open-meteo.com/en/docs",h1.target="_blank",h1.rel="noreferrer",h1.textContent="Open-Meteo",P1.replaceChildren(h1," · 校园网格 "+S.time.replace("T"," ")+" · "+S.label+" · "+S.temperature+" °C"+(o?" · "+o:""))}async function y1(){if(!L||!N()||document.hidden||$1||Date.now()<z)return;$1=!0;let o=++O;O1(S?"更新中":"正在读取校园网格天气…");try{let P1=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),R1=await fetch("https://api.open-meteo.com/v1/forecast?"+P1,{signal:AbortSignal.timeout(9000)});if(!R1.ok)throw Error("weather");let{current:h1}=await R1.json();if(o!==O)return;let Z2=o3(h1);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(Z2.key!==V||Math.abs(Z2.cloud-(A??g8[V].cloud))>0.03))j={from:T1.envWeather.value.clone(),start:performance.now()};S=Z2;try{localStorage.setItem(a,JSON.stringify(h1))}catch{}z=Date.now()+900000,O1(),D1()}catch{if(o!==O)return;z=Date.now()+120000,O1(S?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(o===O)$1=!1}}Q("env-grid").onclick=()=>{q1(),L=!0,z=0,y1(),D1(),G()};let g1=Q("env-button"),c1=Q("env-panel");function J2(o){R3(c1,g1,o)}g1.onclick=()=>J2(g1.getAttribute("aria-expanded")!=="true"),g1.addEventListener("keydown",(o)=>{if(o.key==="Escape")J2(!1)}),Q("view").parentElement.addEventListener("pointerdown",(o)=>{if(!c1.hidden&&!c1.contains(o.target)&&!g1.contains(o.target)&&!(O3()&&o.target.closest("#orbit-canvas,#pins"))&&!o.target.closest(".zoom,.orientation"))J2(!1)}),c1.addEventListener("keydown",(o)=>{if(o.key==="Escape")J2(!1),g1.focus()});let s1=()=>{if(!N()||document.hidden)return;if(y1(),!D)return;let o=N3();if(o.date!==Y||o.minutes!==M)({date:Y,minutes:M}=o),D1()};return setInterval(s1,1e4),document.addEventListener("visibilitychange",s1),D1(),{renderShadow:S1,suspend(){H.suspend(),clearTimeout(F),j=null},resume(){H.resume()},invalidate(){E=!0,K1=-1,D1()},focus(o,P1){if(Z1.dataset.tone==="sky"&&b.apparent<16&&b.apparent>-9){let U2=Math.atan2(P1.position.x-o.x,P1.position.z-o.z),p2=Math.cos(U2)*T1.envSun.value.x-Math.sin(U2)*T1.envSun.value.z,o1=Math.round(50+p2*64);if(o1!==H1)H1=o1,Z1.style.setProperty("--sun-side",o1+"%")}let R1=(P1.right-P1.left)/P1.zoom,h1=(P1.top-P1.bottom)/P1.zoom;T1.envSpan.value=h1;let Z2=1/Math.max(0.33,(P1.position.y-o.y)/P1.position.distanceTo(o)),m1=Math.max(R1,h1*Z2)+Math.min(1100,150/Math.max(0.07,T1.envSun.value.y)),n1=[320,640,1280].find((U2)=>U2>=m1),t1=n1?Math.round(o.x/(n1*0.75))*n1*0.75:0,Q2=n1?Math.round(o.z/(n1*0.75))*n1*0.75:0,l2=[n1,t1,Q2].join("/");if(l2!==G1){if(G1=l2,E=!0,E1.length=0,n1)for(let U2 of[-n1,n1])for(let p2 of[-n1,n1])for(let o1 of[-20,150])E1.push(new d1.Vector3(t1+U2,o1,Q2+p2))}T1.envFocus.value.copy(o),T1.envEye.value.copy(C7.subVectors(o,P1.position).normalize());let G2=39.992-o.z/111034.48,r2=116.304+o.x/85403.82;if(Math.max(Math.abs(G2-t),Math.abs(r2-r))>=0.0001)t=G2,r=r2,D1(),clearTimeout(v1),v1=setTimeout(()=>{if(_&&b.apparent>0&&l1.angleTo(T1.envSun.value)>0.0004)E=!0,J()},180)},physical(o){_=o,T1.envPhysical.value=Number(o),E=!0,D1()},write(o){if(!D)o.set("date",Y),o.set("time",b8(M));if(!L)o.set("weather",V);if(!L&&A!==null)o.set("cloud",A)},restore(o){let P1=L;q1();let R1=Number(o.get("cloud"));if(o.has("cloud")&&Number.isFinite(R1)&&R1>=0&&R1<=1)A=R1;let h1=J5(o.get("time")),Z2=$5(o.get("date"))?o.get("date"):null;if(D=h1===null&&!Z2,{date:Y,minutes:M}=N3(),Z2)Y=Z2;if(h1!==null)M=h1;if(L=!Object.hasOwn(g8,o.get("weather")),V=L?S?.key||"clear":o.get("weather"),L){if(A=S?.cloud??null,!P1)z=0;O1(S?"":Date.now()<z?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),y1()}D1()}}}import*as p1 from"three";import*as i3 from"three";var Y5=new Map;function C3($){let Z=Y5.get($);if(!Z||Z.retryAt&&Date.now()>=Z.retryAt)Z={retryAt:0},Z.promise=w2("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((X)=>{return X.anisotropy=8,X}).catch((X)=>{throw Z.retryAt=Date.now()+30000,X}),Y5.set($,Z);return Z.promise}var s3={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function Q5(){T1.envTier.value=V2().surfaceDetail?F8.indexOf(X2.tier):0}Q5();g2(Q5);function M5($=V2()){let Z=$.textureSize>=1024;return{albedo:Z?"materials-1k":"materials-preview",normal:Z?"materials-normal-1k":null}}var S7=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],j7=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],B5={materialInfo:{value:S7.map(($)=>new i3.Vector4(...$))},materialMean:{value:j7.map(($)=>new i3.Vector4(...$))}},H5=`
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
`;import*as x1 from"three";async function r3($="art/3d/"){let Z=(P,k)=>E2($+P,{read:k,fetcher:v2}),X=new x1.TextureLoader,B=["geography","sinolc"].map((P)=>i8($+P+"-first.webp")||$+P+".webp"),U=(P)=>$8((k)=>w2(P,k?{cache:"reload"}:void 0)),[J,G,Q,N,H,W,Y]=await Promise.all([Z("geography.json","json"),E2(d3($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:v2}),...B.map(U),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((P)=>U($+P))]),M=new x1.DataTexture(new Uint8Array([0,0,0,255]),1,1);M.needsUpdate=!0;let V=()=>{},D=new Set;function _(P,k,l=!1){if(D.has(P))return;D.add(P),X.load($+k,(s)=>{if(s.flipY=!1,s.generateMipmaps=!1,s.minFilter=x1.NearestFilter,s.magFilter=x1.NearestFilter,l)s.format=x1.RedFormat;s.needsUpdate=!0,c[P].value=s,V()},void 0,()=>D.delete(P))}let E=new Int16Array(G);if(E.length!==J.cols*J.rows)throw Error("Terrain dimensions");for(let P=1;P<J.cols;P++)E[P]+=E[P-1];for(let P=1,k=J.cols;P<J.rows;P++)for(let l=0;l<J.cols;l++,k++)E[k]+=E[k-J.cols]+(l?E[k-1]-E[k-J.cols-1]:0);let[j,F,A,O]=J.bounds,L=J.step;function z(P,k){let l=x1.MathUtils.clamp((P-j)/L,0,J.cols-1.00001),s=x1.MathUtils.clamp((k-F)/L,0,J.rows-1.00001),L1=Math.floor(l),k1=Math.floor(s),A1=k1*J.cols+L1,Z1=l-L1,H1=s-k1;if(Z1+H1<=1)return(E[A1]+(E[A1+1]-E[A1])*Z1+(E[A1+J.cols]-E[A1])*H1)/100;let M1=A1+J.cols+1;return(E[M1]+(E[M1-1]-E[M1])*(1-Z1)+(E[M1-J.cols]-E[M1])*(1-H1))/100}let S=new Float32Array(E.length*3);for(let P=0;P<J.rows;P++)for(let k=0;k<J.cols;k++){let l=P*J.cols+k;S[3*l]=j+L*k,S[3*l+1]=E[l]/100,S[3*l+2]=F+L*P}let $1=new x1.BufferAttribute(S,3),a=new Int16Array(E.length*3);for(let P=0;P<J.rows;P++)for(let k=0;k<J.cols;k++){let l=P*J.cols+k,s=k>0?l-1:l,L1=k<J.cols-1?l+1:l,k1=P>0?l-J.cols:l,A1=P<J.rows-1?l+J.cols:l,Z1=(E[s]-E[L1])/(100*L*(L1-s||1)),H1=(E[k1]-E[A1])/(100*L*((A1-k1)/J.cols||1)),M1=Math.hypot(Z1,1,H1);a[3*l]=Math.round(Z1/M1*32767),a[3*l+1]=Math.round(32767/M1),a[3*l+2]=Math.round(H1/M1*32767)}let t=new x1.BufferAttribute(a,3,!0);for(let P of[N,H,W,Y])P.format=x1.RedFormat;for(let P of[Q,N,H,W,Y])P.flipY=!1,P.generateMipmaps=!1,P.minFilter=x1.NearestFilter,P.magFilter=x1.NearestFilter,P.needsUpdate=!0;if(B.some((P)=>P.includes("-first.webp")))w8.then(()=>Promise.all(["geography","sinolc"].map((P)=>U($+P+".webp")))).then(([P,k])=>{k.format=x1.RedFormat;for(let l of[P,k])l.flipY=!1,l.generateMipmaps=!1,l.minFilter=x1.NearestFilter,l.magFilter=x1.NearestFilter,l.needsUpdate=!0;c.cover.value.dispose(),c.sino.value.dispose(),c.cover.value=P,c.sino.value=k,V()},(P)=>console.warn("Full class rasters",$,P));let r=!1,v=!1,c={...T1,lawnField:{value:M},lawnReady:{value:0},sportCover:{value:Y},sportGrain:{value:M},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:M},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new x1.Vector3(1,1,1))},sceneClass:{value:W},sino:{value:N},evidence:{value:H},compareWater:{value:!1},satellite:{value:M},baseline:{value:0},outlines:{value:!0},cover:{value:Q},chm:{value:M},bounds:{value:new x1.Vector4(j,F,A-j,O-F)},base:{value:J.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1}},b=$==="art/tsinghua/"?{REGIONAL:1}:{},T=new x1.ShaderMaterial({uniforms:c,defines:b,vertexShader:`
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
    }`}),K1=new x1.Group,e=72,Q1=[],U1=new Uint32Array((J.cols-1)*(J.rows-1)*6),I=0,w=new x1.BufferAttribute(U1,1);for(let P=0;P<J.rows-1;P+=e)for(let k=0;k<J.cols-1;k+=e){let l=Math.min(k+e,J.cols-1),s=Math.min(P+e,J.rows-1),L1=I,k1=1/0,A1=-1/0;for(let M1=P;M1<=s;M1++)for(let E1=k;E1<=l;E1++){let G1=M1*J.cols+E1;if(k1=Math.min(k1,E[G1]),A1=Math.max(A1,E[G1]),M1===s||E1===l)continue;U1[I++]=G1,U1[I++]=G1+J.cols,U1[I++]=G1+1,U1[I++]=G1+J.cols,U1[I++]=G1+J.cols+1,U1[I++]=G1+1}let Z1=new x1.BufferGeometry;Z1.setAttribute("position",$1),Z1.setAttribute("normal",t),Z1.setIndex(w),Z1.setDrawRange(L1,I-L1),Z1.boundingBox=new x1.Box3(new x1.Vector3(j+k*L,k1/100,F+P*L),new x1.Vector3(j+l*L,A1/100,F+s*L)),Z1.boundingSphere=Z1.boundingBox.getBoundingSphere(new x1.Sphere);let H1=new x1.Mesh(Z1,T);Q1.push(H1),K1.add(H1)}let f=new x1.ShaderMaterial({uniforms:c,defines:{...b,SOLID:1},vertexShader:T.vertexShader,fragmentShader:T.fragmentShader}),i=[];for(let P=0;P<J.rows-1;P+=e)for(let k=0;k<J.cols-1;k+=e)i.push([k,P,Math.min(k+e,J.cols-1),Math.min(P+e,J.rows-1)]);W8.then(()=>z7(Q.image)).then((P)=>{if(!P)return;let k=i.map(([s,L1,k1,A1])=>{let Z1=Math.max(0,Math.floor(s/(J.cols-1)*P.width)-1),H1=Math.min(P.width-1,Math.ceil(k1/(J.cols-1)*P.width)+1),M1=Math.max(0,Math.floor(L1/(J.rows-1)*P.height)-1),E1=Math.min(P.height-1,Math.ceil(A1/(J.rows-1)*P.height)+1);for(let G1=M1>>4;G1<=E1>>4;G1++)for(let v1=Z1>>4;v1<=H1>>4;v1++)if(!P.full[G1*P.cols+v1])return!1;return!0});if(!k.some(Boolean))return;let l=new x1.Mesh(new x1.BufferGeometry,f);l.geometry.setAttribute("position",new x1.Float32BufferAttribute(new Float32Array(9),3)),l.geometry.setAttribute("normal",new x1.Float32BufferAttribute(new Float32Array(9),3)),l.frustumCulled=!1,E8(l,()=>{l.geometry.dispose(),Q1.forEach((s,L1)=>{if(k[L1])s.material=f}),V()})}).catch((P)=>console.warn("Ground coverage",P));let d=new x1.BufferGeometry;d.setAttribute("position",$1),d.setAttribute("normal",t),d.setIndex(w),d.boundingBox=Q1.reduce((P,k)=>P.union(k.geometry.boundingBox),new x1.Box3),d.boundingSphere=d.boundingBox.getBoundingSphere(new x1.Sphere);let B1=new x1.Mesh(d,T);B1.visible=!1,K1.add(B1);let _1=new Map;function J1(P){if(_1.has(P))return _1.get(P);let k=Math.ceil((J.cols-1)/P),l=Math.ceil((J.rows-1)/P),s=new Uint32Array(k*l*6),L1=0;for(let A1=0;A1<J.rows-1;A1+=P)for(let Z1=0;Z1<J.cols-1;Z1+=P){let H1=Math.min(Z1+P,J.cols-1),M1=Math.min(A1+P,J.rows-1),E1=A1*J.cols+Z1,G1=A1*J.cols+H1,v1=M1*J.cols+Z1,l1=M1*J.cols+H1;s[L1++]=E1,s[L1++]=v1,s[L1++]=G1,s[L1++]=v1,s[L1++]=l1,s[L1++]=G1}let k1=new x1.BufferAttribute(s.subarray(0,L1),1);return _1.set(P,k1),k1}return{mesh:K1,height:z,info:J,thematic:c,merge(P,k=1){let l=k===!0?2:k||1,s=l>1?J1(l):w;if(d.index!==s)d.setIndex(s);if(B1.visible===P)return;B1.visible=P;for(let L1 of Q1)L1.visible=!P},detail(P,k,l){if(P<0.6&&!v)v=!0,$8(()=>w2($+"lawn-field.webp",{priority:"low"})).then((s)=>{s.format=x1.RedFormat,s.generateMipmaps=!1,s.minFilter=x1.LinearFilter,s.magFilter=x1.LinearFilter,s.needsUpdate=!0,c.lawnField.value=s,c.lawnReady.value=1,V()}).catch(()=>{v=!1});if(P>=0.16||c.sportReady.value||r)return;if(!J.sportsBounds?.some(([s,L1,k1,A1])=>k.x+l>=s&&k.x-l<=k1&&k.z+l>=L1&&k.z-l<=A1))return;r=!0,C3("athletics-grain").then((s)=>{c.sportGrain.value=s,c.sportReady.value=1,V()}).catch(()=>{}).finally(()=>{r=!1})},onChange(P){V=P},set(P,k){if(P==="baseline"&&k===1)_("satellite","sentinel-rgb.webp");if(P==="canopyHeights"&&k)_("chm","canopy.png",!0);if((P==="contours"||P==="districtView")&&k)_("districtTex","districts.png");c[P].value=k}}}async function z7($){let Z=$?.width,X=$?.height;if(!Z||!X||typeof OffscreenCanvas!=="function")return null;let B=Math.ceil(Z/16),U=Math.ceil(X/16),J=new Uint8Array(B*U).fill(1),G=128,Q=new OffscreenCanvas(Z,G),N=Q.getContext("2d",{willReadFrequently:!0});if(!N)return null;for(let H=0;H<X;H+=G){let W=Math.min(G,X-H);N.clearRect(0,0,Z,G),N.drawImage($,0,H,Z,W,0,0,Z,W);let Y=N.getImageData(0,0,Z,W).data;for(let M=0;M<W;M++){let V=(H+M>>4)*B,D=M*Z*4;for(let _=0;_<Z;_++)if(Y[D+_*4+3]<1)J[V+(_>>4)]=0}await new Promise((M)=>setTimeout(M,0))}return{width:Z,height:X,cols:B,full:J}}import*as N2 from"three";function V5($,Z){let{band:X,stroke:B,crossing:U,polygon:J,guideArrow:G}=Z;for(let Q of $){let E=function(F,A,O){if(!_.has(F))_.set(F,{type:A,points:[]});_.get(F).points.push(O)},j=function(F=new Set){for(let[A,O]of _)if(!F.has(A)){if(O.points.length>=2)B(O.type,O.points);_.delete(A)}},N=Q.sections,H=Q.axis==="x",W=Q.name==="成府路",Y=(F,A)=>H?[F,A]:[A,F],M=(F)=>Q.openings.some(([A,O])=>F>=A&&F<=O),V=(F,A,O)=>{let[L,z,S,$1,a]=F;return Y(L,A<0?z+(S-z)*O:$1+(a-$1)*O)};for(let F of Q.links){let A=F.kind==="footway",O=F.kind==="cycleway";Z.link(F.points,A?2.2:O?3.3:F.kind==="service"?4.2:6,A?"#b9b2a2":O?"#93958d":"#777a76",A?2:1)}let D=(F,A)=>Q.shoulderOpenings[F].some(([O,L])=>A>=O&&A<=L),_=new Map;for(let F=0;F<N.length;F++){let a=function(t,r,v){$1.add(t),E(t,r,v)},[A,O,L,z,S]=N[F];if(F){let[t,r,v,c,b]=N[F-1],T=(A+t)/2,K1=(e,Q1,U1,I,w,f,i)=>X(Y(t,e),Y(t,Q1),Y(A,U1),Y(A,I),w,f,i);K1(r,b,S,O,"#757775",0.09,1);{if(!M(T)&&(c-v>0.45||z-L>0.45))K1(v,c,z,L,W?"#b5b2a5":"#9caa82",0.115,W?2:1);if(!H&&!D(1,T)){let e=(Q1)=>Q1<135?1.15+0.8*Math.max(0,(Q1+460)/595):2.1;K1(b,b+e(t),S+e(A),S,"#b8ad9c",0.074,2)}else if(W)for(let e of[-1,1]){if(D(e<0?0:1,T))continue;let Q1=e<0?r:b,U1=e<0?O:S;K1(Q1,Q1+e*1.5,U1+e*1.5,U1,"#a4a58a",0.092,1),K1(Q1+e*1.5,Q1+e*4.7,U1+e*4.7,U1+e*1.5,"#999a93",0.087,1)}}}if(M(A)){j();continue}let $1=new Set;if(z-L<0.45)a("center","opposing",Y(A,(z+L)/2));for(let t of[-1,1]){let r=t<0?O:S;if(!D(t<0?0:1,A))a("edge"+t,"edge",Y(A,r-t*0.28));if(Q.dividedRuns.some(([c,b,T])=>c===t&&A>=b&&A<=T)){let c=Q.dividedLanes;for(let b=1;b<c;b++)a(t+"lane"+b,"lane",V(N[F],t,b/c))}else if(H)a("cycle"+t,"edge",Y(A,r-t*2.65));if(F%22===12){let c=(H?1:-1)*t;G(V(N[F],t,0.5),H?[c,0]:[0,c])}}j($1)}j();for(let F of Q.crossingStations){let A=N.findIndex((a)=>a[0]>=F);if(A<=0)continue;let O=N[A-1],L=N[A],z=(F-O[0])/(L[0]-O[0]),S=(a)=>O[a]+z*(L[a]-O[a]),$1=S(3)-S(2)>1?[[S(1),S(2)],[S(3),S(4)]]:[[S(1),S(4)]];for(let[a,t]of $1)U([Y(F,a+0.25),Y(F,t-0.25)],4);for(let a of[-1,1]){let t=(H?1:-1)*a,r=F-t*4.1,v=a<0?S(1):S(3),c=a<0?S(2):S(4);B("stop",[Y(r,v+0.25),Y(r,c-0.25)])}}if(!H){let F=N.find((S)=>S[0]>=144),A=N.find((S)=>S[0]>=168),O=(F[2]+F[3])/2,L=(A[2]+A[3])/2,z=(S)=>Y(F[0]+(A[0]-F[0])*S,O+(L-O)*S);for(let S=1;S<11;S++){let $1=S/11,[a,t]=z($1),r=$1*1.75;J([[a-r,t+0.85],[a+r,t-0.85],[a+r,t-0.55],[a-r,t+1.15]],"#e2decd",0.158)}}}}function W5($,Z){let{stroke:X,polygon:B,profile:U,atDistance:J,flat:G,quad:Q,beam:N}=Z;for(let H of $.edges)X("seam",H);for(let H of $.observedEdges)X("curbJoint",H);for(let H of $.parking)B(H.ring,"#96948b",0.074);for(let H of $.bikes)B(H.ring,"#b2aa9b",0.074);for(let H of $.parking)for(let W of H.rows)X("parking",W);for(let H of $.bikes)for(let[W,Y]of H.rows){let M=G(...W,0.73),V=G(...Y,0.73);N(G(...W,0.07),M,0.052,"#827e72"),N(M,V,0.052,"#a29e92"),N(V,G(...Y,0.07),0.052,"#827e72")}for(let H of $.stairs){let W=U(H.points,1.25),Y=W.at(-1).d,M=H.count||Math.max(2,Math.round(Y/0.43)),V=(E,j)=>[-1,1].map((F)=>G(E.x+F*E.nx*H.width/2,E.z+F*E.nz*H.width/2,j)),D=V(W[0],0.085),_;for(let E=1;E<=M;E++){let j=V(J(W,E*Y/M),0.085),F=Math.max(...[...D,...j].map((O)=>O[1])),A=([O,,L],z)=>[O,z,L];if(Q(A(D[0],F),A(D[1],F),A(j[1],F),A(j[0],F),E%2?"#b1aa97":"#b9b19e"),_!==void 0)Q(A(D[0],_),A(D[1],_),A(D[1],F),A(D[0],F),"#948d7c");_=F,D=j}}for(let H of $.fixtures){let[W,Y]=H.p;if(H.type==="bollard"){N(G(W,Y,0.04),G(W,Y,0.85),0.18,"#787971");continue}let[M,V]=H.dir,D=(_,E,j)=>G(W+_*M-E*V,Y+_*V+E*M,j);if(N(D(-1.4,0,0),D(-1.4,0,2.4),0.08,"#827f73"),N(D(-1.4,0,1.8),D(-1.4,0,2.35),0.34,"#78968c"),H.bench)N(D(-0.8,0,0.48),D(0.8,0,0.48),0.31,"#928978");if(H.shelter){for(let _ of[-1.6,1.6])N(D(_,0.5,0),D(_,0.5,2.35),0.09,"#83887f");Q(D(-2,-0.8,2.38),D(2,-0.8,2.38),D(2,0.8,2.48),D(-2,0.8,2.48),"#9caca6")}}}var q3={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function N5($,Z,X=q3.crosswalk.depth,B){let{bar:U,gap:J}=q3.crosswalk,G=$.at(-1).d,Q=Math.floor((G+J)/(U+J)),N=(G-(Q-1)*(U+J))/2,H=[];for(let W=0;W<Q;W++){let Y=Z($,N+W*(U+J)),[M,V]=B||[Y.nx,Y.nz],D=X/(2*Math.hypot(M,V));H.push([[-1,1].map((_)=>[Y.x+_*M*D,Y.z+_*V*D]),U])}return H}var k7={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function a3({center:$,direction:Z,length:X,movement:B}){let U=Math.hypot(...Z),J=Z[0]/U,G=Z[1]/U;return k7[B].map(([Q,N])=>[$[0]+X*(N*J+Q*G),$[1]+X*(N*G-Q*J)])}var j8="#eee9d9",T3="#c7c6b6",t3=new Map;function J8($){if(!t3.has($))t3.set($,[1,3,5].map((Z)=>parseInt($.slice(Z,Z+2),16)/255));return t3.get($)}var D5="#6b6d6a",w7="#999791";async function G5(){let $=i8("art/environment/city-first.webp"),[Z,X,B]=await Promise.all([E2("art/3d/surfaces.json",{fetcher:v2}),E2("data/zhongguancun-avenue.json",{fetcher:v2}),$8((G)=>w2($||"art/environment/city-preview.webp?v=16200",G?{cache:"reload"}:void 0))]);B.anisotropy=4,T1.envCityMap.value=B,B.userData.standIn=Boolean($);let U=(G)=>E2(G,{read:"blob"}).then((Q)=>new Response(Q.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),J=W8.then(()=>Promise.all([U("art/3d/paving.bin.gz"),U("art/3d/bridge-decks.bin.gz")])).then(([G,Q])=>({packed:G,deckBuffer:Q}));return{data:Z,avenue:X,context:B,heavy:J}}function U5($,Z,X,B,{data:U,avenue:J,context:G,heavy:Q}){let N=G,{height:H}=Z,W=new N2.Group,Y=new N2.Group,M=new N2.Group,V=new Map;$.add(W,Y),M.visible=!1,W.add(M);let[D,_,E,j]=O8,F=new N2.PlaneGeometry(E-D,j-_,180,150);F.rotateX(-Math.PI/2),F.translate((E+D)/2,0,(_+j)/2);let A=F.attributes.position;for(let b=0;b<A.count;b++)A.setY(b,B(A.getX(b),A.getZ(b))-0.7);let O=new N2.ShaderMaterial({uniforms:Z.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}",fragmentShader:`${k2}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`}),L=new N2.Mesh(F,O);L.renderOrder=s0,$.add(L);let z=!1,S=0;if(N.userData.standIn)w8.then(()=>$8(()=>w2("art/environment/city-preview.webp?v=16200"))).then((b)=>{if(b.anisotropy=4,T1.envCityMap.value===N)T1.envCityMap.value=b,X();N.dispose(),N=b},(b)=>console.warn("City map",b));function $1(b){let T=V2().textureSize>=1024?6:3;if(z||b>T||Date.now()<S)return;z=!0,V3.then(()=>w2("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((K1)=>{K1.anisotropy=4,T1.envCityMap.value=K1,N.dispose(),X()},()=>{z=!1,S=Date.now()+30000})}let a=[],t=!1,v={data:U,roads:W,sports:Y,outer:L,guide:M,detail:$1,setWide:(b)=>{t=b;for(let T of a)T.setWide(b)}};Promise.all([Q,S8()]).then(([b])=>c(b)).catch((b)=>console.error("Campus surfaces",b));function c({packed:b,deckBuffer:T}){function K1(q,g,p,y,m,V1=0){let F1=q.id+":"+Math.floor(g[0]/175)+","+Math.floor(g[2]/175),D1=V.get(F1);if(!D1)D1={group:q,p:[],c:[],k:[]},V.set(F1,D1);D1.p.push(...g,...p,...y),D1.c.push(...m,...m,...m),D1.k.push(V1,V1,V1)}function e(q,g,p){return[q,H(q,g)+p,g]}function Q1(q,g,p,y,m,V1,F1=0){K1(q,g,p,y,V1,F1),K1(q,g,y,m,V1,F1)}let U1=new N2.ShaderMaterial({side:N2.DoubleSide,uniforms:Z.thematic,vertexShader:`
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
    }`});function I(q,g=2.4){let p=[],y=0;for(let m=1;m<q.length;m++){let[V1,F1]=q[m-1],[D1,S1]=q[m],q1=D1-V1,X1=S1-F1,O1=Math.hypot(q1,X1);if(O1<0.003)continue;let y1=Math.ceil(O1/g);for(let g1=0;g1<y1;g1++)p.push([V1+q1*g1/y1,F1+X1*g1/y1,y+O1*g1/y1]);y+=O1}if(y)p.push([...q.at(-1),y]);return p.map(([m,V1,F1],D1)=>{let S1=p[Math.max(0,D1-1)],q1=p[Math.min(p.length-1,D1+1)],X1=q1[0]-S1[0],O1=q1[1]-S1[1],y1=Math.hypot(X1,O1)||1;return{x:m,z:V1,d:F1,nx:-O1/y1,nz:X1/y1}})}function w(q,g,p){let y=q.x+g*q.nx,m=q.z+g*q.nz;return[y,p===null?H(y,m):p,m]}function f(q,g,p){let y={};for(let m of["x","z","nx","nz","d"])y[m]=q[m]+(g[m]-q[m])*p;return y}function i(q,g,p,y,m,V1,F1=0,D1=null){let S1=J8(m);for(let q1=1;q1<g.length;q1++){let X1=g[q1-1],O1=g[q1];if(O1.d<=X1.d)continue;for(let y1=X1.d;y1<O1.d-0.00001;){let g1=D1?D1[0]+D1[1]:1,c1=y1-Math.floor((y1+0.0000001)/g1)*g1,J2=!D1||c1<D1[0]-0.0000001,s1=D1?Math.min(O1.d,y1-c1+(J2?D1[0]:g1)):O1.d;if(J2){let o=f(X1,O1,(y1-X1.d)/(O1.d-X1.d)),P1=f(X1,O1,(s1-X1.d)/(O1.d-X1.d)),R1=[[o,-1],[o,1],[P1,1],[P1,-1]].map(([h1,Z2])=>{let m1=w(h1,p+Z2*y/2,null);return m1[1]+=V1,m1});Q1(q,...R1,S1,F1)}y1=s1}}}function d(q,g,p,y,m){let V1=new N2.Vector3(...g),F1=new N2.Vector3(...p),D1=F1.clone().sub(V1).normalize(),S1=new N2.Vector3().crossVectors(D1,Math.abs(D1.y)>0.9?new N2.Vector3(1,0,0):new N2.Vector3(0,1,0)).normalize().multiplyScalar(y/2),q1=new N2.Vector3().crossVectors(D1,S1).normalize().multiplyScalar(y/2),X1=(c1)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([J2,s1])=>c1.clone().addScaledVector(S1,J2).addScaledVector(q1,s1).toArray()),O1=X1(V1),y1=X1(F1),g1=J8(m);for(let c1=0;c1<4;c1++)Q1(q,O1[c1],O1[(c1+1)%4],y1[(c1+1)%4],y1[c1],g1);Q1(q,...y1,g1)}let B1=new DataView(b);for(let q=0;q<B1.byteLength;q+=14){let g=B1.getUint16(q+12,!0),p=[0,4,8].map((y)=>e(B1.getInt16(q+y,!0)/16,B1.getInt16(q+y+2,!0)/16,0.032));K1(W,...p,J8(g===1?D5:g===4?"#a09b90":w7),g)}let _1=new DataView(T);for(let q=0;q<_1.byteLength;q+=40){if(_1.getUint8(q+39))continue;let g=[0,12,24].map((p)=>[0,4,8].map((y)=>_1.getFloat32(q+p+y,!0)));K1(W,...g,[36,37,38].map((p)=>_1.getUint8(q+p)/255))}function J1(q,g){let p=1;while(p<q.length-1&&q[p].d<g)p++;let y=q[p-1],m=q[p];return f(y,m,N2.MathUtils.clamp((g-y.d)/(m.d-y.d),0,1))}function P(q,g,p=0){let y=q3[q];i(W,g,p,y.width,y.color||j8,y.lift??0.158,0,y.pattern)}function k(q,g,p){for(let[y,m]of N5(I(q,1),J1,g,p))i(W,I(y,1),0,m,"#dedbcc",0.162)}function l(q,g,p){let y=N2.ShapeUtils.triangulateShape(q.map(([m,V1])=>new N2.Vector2(m,V1)),[]);for(let m of y)K1(W,...m.map((V1)=>e(...q[V1],p)),J8(g))}let s=J.sections,L1=(q)=>J.openings.some(([g,p])=>q>=g&&q<=p);function k1(q,g,p){return e(q,g,p)}function A1(q,g){if(g<s[0][0]||g>s.at(-1)[0])return!1;let p=Math.min(s.length-1,Math.round((g-s[0][0])/2));return q>=s[p][1]-0.45&&q<=s[p][3]+0.45}function Z1(q,g){let p=q.findIndex((F1)=>F1[0]>=g);if(p<=0)return p===0?q[0]:q.at(-1);let y=q[p-1],m=q[p],V1=(g-y[0])/(m[0]-y[0]);return y.map((F1,D1)=>F1+(m[D1]-F1)*V1)}let H1=J.junction.verges;for(let q=1;q<s.length;q++){let[g,p,,y]=s[q-1],[m,V1,,F1]=s[q];if(g<H1[0][0]||m>H1.at(-1)[0]||L1((g+m)/2))continue;let[,D1,S1]=Z1(H1,g),[,q1,X1]=Z1(H1,m);for(let[O1,y1,g1,c1]of[[D1,p,V1,q1],[y,S1,X1,F1]])Q1(W,e(O1,g,0.052),e(y1,g,0.052),e(g1,m,0.052),e(c1,m,0.052),J8("#9a958b"),2)}for(let q of J.sides){let g=I(q.points,1.7),p=q.kind==="footway",y=q.kind==="cycleway";i(W,g,0,p?2.45:y?3.1:4.4,p?"#9c968c":y?"#878883":D5,0.067,p?2:1)}for(let q=1;q<s.length;q++){let[g,p,y,m]=s[q-1],[V1,F1,D1,S1]=s[q],q1=(X1,O1,y1,g1,c1,J2,s1)=>{let o=Math.max(1,Math.ceil(Math.max(Math.abs(O1-X1),Math.abs(y1-g1))/2));for(let P1=0;P1<o;P1++){let R1=P1/o,h1=(P1+1)/o;Q1(W,k1(X1+(O1-X1)*R1,g,c1),k1(X1+(O1-X1)*h1,g,c1),k1(g1+(y1-g1)*h1,V1,c1),k1(g1+(y1-g1)*R1,V1,c1),J8(J2),s1)}};if(q1(p,y,D1,F1,0.09,"#767875",1),q1(y,m,S1,D1,0.09,"#777975",1),!L1((g+V1)/2))q1(y-0.22,y+0.22,D1+0.22,D1-0.22,0.16,"#c2baa1",0),q1(p-0.16,p+0.1,F1+0.1,F1-0.16,0.12,"#a8a596",0),q1(m-0.1,m+0.16,S1+0.16,S1-0.1,0.12,"#a8a596",0);if(q%28===0&&!L1(g))for(let[X1,O1]of[[(p+y)/2,1],[(y+m)/2,-1]]){let y1=(c1,J2)=>e(X1+J2,g+O1*c1,0.18),g1=J8("#afd6d9");Q1(M,y1(-1.9,-0.18),y1(-1.9,0.18),y1(0.3,0.18),y1(0.3,-0.18),g1),K1(M,y1(0.3,-0.72),y1(0.3,0.72),y1(2,0),g1)}}for(let q of J.markings)if(q.type==="crosswalk")k(q.points,q.depth,q.axis);else if(q.type==="arrow")l(a3(q),j8,0.16);else P(q.type,I(q.points,1.4));let M1={profile:I,atDistance:J1,flat:e,crossing:k,polygon:l,link:(q,g,p,y)=>i(W,I(q,1.8),0,g,p,0.068,y),stroke:(q,g)=>P(q,I(g,1.4)),beam:(q,g,p,y)=>d(W,q,g,p,y),quad:(q,g,p,y,m)=>Q1(W,q,g,p,y,J8(m)),band:(q,g,p,y,m,V1,F1)=>{let D1=Math.max(1,Math.ceil(Math.max(Math.hypot(g[0]-q[0],g[1]-q[1]),Math.hypot(p[0]-y[0],p[1]-y[1]))/2)),S1=(q1,X1,O1)=>e(q1[0]+(X1[0]-q1[0])*O1/D1,q1[1]+(X1[1]-q1[1])*O1/D1,V1);for(let q1=0;q1<D1;q1++)Q1(W,S1(q,g,q1),S1(q,g,q1+1),S1(y,p,q1+1),S1(y,p,q1),J8(m),F1)},guideArrow:(q,g)=>{let p=a3({center:q,direction:g,length:3.6,movement:"through"}),y=N2.ShapeUtils.triangulateShape(p.map(([m,V1])=>new N2.Vector2(m,V1)),[]);for(let m of y)K1(M,...m.map((V1)=>e(...p[V1],0.18)),J8("#afd6d9"))}};V5(U.citySections,M1),W5(U.campusStreets,M1);function E1(q,g){return U.citySections.some((p)=>{let[y,m]=p.axis==="x"?[q,g]:[g,q];if(y<p.sections[0][0]||y>p.sections.at(-1)[0])return!1;let[,V1,,,F1]=Z1(p.sections,y);return m>=V1-1&&m<=F1+1&&p.crossingStations.some((D1)=>Math.abs(D1-y)<9)})}for(let{p:q,axis:g,width:p}of U.crossings){let[y,m]=q,[V1,F1]=g,D1=-F1,S1=V1;if(A1(y,m)||E1(y,m))continue;k([[y-D1*p/2,m-S1*p/2],[y+D1*p/2,m+S1*p/2]],3.3)}for(let q of U.imagePaint.filter((g)=>!A1(...g.points[0])))i(W,I(q.points),0,q.width,q.color,0.121);for(let[,q]of U.curbs){let g=I(q,1);for(let p=1;p<g.length;p++){let y=g[p-1],m=g[p];d(W,[y.x,H(y.x,y.z)+0.12,y.z],[m.x,H(m.x,m.z)+0.12,m.z],0.145,"#bab6a6")}}let G1=[];for(let{p:q,axis:g,width:p}of U.signals){if(G1.some((q1)=>Math.hypot(q1[0]-q[0],q1[1]-q[1])<9))continue;G1.push(q);let[y,m]=g,V1=q[1]+y*(p/2+0.8),F1=q[0]-m*(p/2+0.8);if(A1(...q)){let[,q1,,X1]=Z1(s,V1);F1=m>0?q1-0.7:X1+0.7}let D1=H(F1,V1);d(W,[F1,D1,V1],[F1,D1+4.5,V1],0.14,T3);let S1=[F1+m*2.8,D1+4.35,V1-y*2.8];d(W,[F1,D1+4.35,V1],S1,0.13,T3),d(W,[S1[0],S1[1]-0.72,S1[2]],S1,0.3,"#404845");for(let q1=0;q1<3;q1++){let X1=[S1[0]-y*0.17,S1[1]-0.13-0.23*q1,S1[2]-m*0.17];d(W,X1,[X1[0]-y*0.05,X1[1],X1[2]-m*0.05],0.13,["#ad7465","#a79764","#688b75"][q1])}}let v1=new Map,l1=(q)=>q.join(",");for(let q of U.bridges.filter((g)=>g.part==="span")){let g=Math.max(...q.points.map(([p,y])=>H(p,y)))+5.15;for(let p of q.points)v1.set(l1(p),g)}for(let q of U.bridges){let g=q.part==="stairs",p=q.points,y=I(p,g?0.38:1.4);if(!y.length)continue;let m=y.at(-1).d,V1=v1.get(l1(p[0]))??H(...p[0])+5.15,F1=H(...p.at(-1))+0.1,D1=Math.max(1,Math.round((V1-F1)/0.155)),S1=(X1)=>g?V1+(F1-V1)*Math.round(X1/m*D1)/D1:V1,q1=-10;for(let X1=0;X1<y.length;X1++){let O1=y[X1],y1=S1(O1.d);if(X1){let g1=y[X1-1],c1=S1(g1.d),J2=J8("#aea99b"),s1=q.width/2,o=w(g1,-s1,c1),P1=w(g1,s1,c1),R1=w(O1,s1,c1),h1=w(O1,-s1,c1);if(Q1(W,o,P1,R1,h1,J2),g&&c1!==y1)Q1(W,h1,R1,w(O1,s1,y1),w(O1,-s1,y1),J8("#877f70"));for(let Z2 of[-1,1]){let m1=Z2*s1;Q1(W,w(g1,m1,c1),w(O1,m1,c1),w(O1,m1,y1-0.38),w(g1,m1,c1-0.38),J8("#837d70"));for(let n1 of[0.52,1.08])d(W,w(g1,m1,c1+n1),w(O1,m1,y1+n1),0.078,T3)}}if(O1.d-q1>=2.05||X1===y.length-1){for(let g1 of[-1,1])d(W,w(O1,g1*q.width/2,y1),w(O1,g1*q.width/2,y1+1.08),0.086,T3);q1=O1.d}}if(!g)for(let X1 of[y[0],y.at(-1)])d(W,[X1.x,H(X1.x,X1.z),X1.z],[X1.x,V1-0.38,X1.z],0.6,"#959184")}for(let[q,g]of U.sportsPaint)i(Y,I(g,1.65),0,q,j8,0.082);for(let[q,g,p,y]of U.goals){let m=H((q[0]+g[0])/2,(q[1]+g[1])/2)+0.055,V1=(F1,D1,S1=0)=>[F1[0]-p[0]*S1,m+D1,F1[1]-p[1]*S1];for(let F1 of[q,g])d(Y,V1(F1,0),V1(F1,y),0.1,j8),d(Y,V1(F1,y),V1(F1,y*0.77,1.1),0.07,j8),d(Y,V1(F1,y*0.77,1.1),V1(F1,0,1.5),0.07,j8);d(Y,V1(q,y),V1(g,y),0.1,j8),d(Y,V1(q,y*0.77,1.1),V1(g,y*0.77,1.1),0.07,j8)}let f1=new Map;for(let q of V.values()){if(!f1.has(q.group))f1.set(q.group,[]);f1.get(q.group).push({position:q.p,tint:q.c,surface:q.k})}for(let[q,g]of f1)a.push(P3(q,U1,g,{position:3,tint:3,surface:1}));for(let q of a)q.setWide(t);for(let q of[W,Y])q.traverse((g)=>{if(g.isMesh)g.renderOrder=L3});V.clear(),X()}return v}import*as r8 from"three";function I5($,Z,X,B,U,J,G){let Q=window.CAMPUS,N=[],H=new r8.Vector3,W=null;function Y(T){if(!G||T.button>0)return;W={id:T.currentTarget.dataset.id,x:T.clientX,y:T.clientY,pointer:T.pointerId},G.dispatchEvent(new PointerEvent("pointerdown",T)),T.preventDefault()}addEventListener("pointerup",(T)=>{if(!W||T.pointerId!==W.pointer)return;let{id:K1,x:e,y:Q1}=W;if(W=null,K1&&Math.hypot(T.clientX-e,T.clientY-Q1)<6)setTimeout(()=>U(K1))},!0),addEventListener("pointercancel",()=>{W=null});let M=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function V(T){let K1=Z.get(T.id);if(K1){let Q1=T.campus==="thu"&&T.point;return new r8.Vector3(Q1?Q1[0]:K1.origin[0],K1.bounds[4]+1.3,Q1?Q1[1]:K1.origin[2])}let e=T.point;if(!e){let Q1=(T.x-Q.screenOrigin[0])/2.1213203436,U1=(T.y-Q.screenOrigin[1])/1.0606601718;e=[(Q1+U1)/2,(U1-Q1)/2]}return new r8.Vector3(e[0],B.height(...e)+0.5,e[1])}let D={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},_=Object.fromEntries(Object.entries(D).filter(([,T])=>T)),E=new Map;for(let T of $.values()){let K1=V(T);if(!Number.isFinite(K1.x)||!Number.isFinite(K1.z))continue;let e=M.indexOf(T.district);E.set(T.id,{id:T.id,name:T.name,short:_[T.id],district:T.district,pt:K1,rank:X.has(T.id)||T.major?-1:e<0?6:e,known:!["未命名","待核","未核名","地图单体"].some((Q1)=>T.name.includes(Q1)),source:T.source,title:[T.name,...T.aliases||[]].join(" · ")})}let j=new Map,F=new Map,A=(T,K1)=>Math.floor(T/30)+","+Math.floor(K1/30);for(let T of E.values()){let K1=A(T.pt.x,T.pt.z);if(!F.has(K1))F.set(K1,[]);F.get(K1).push(T)}for(let T of E.values()){let K1=Math.floor(T.pt.x/30),e=Math.floor(T.pt.z/30);for(let Q1=-1;Q1<=1;Q1++)for(let U1=-1;U1<=1;U1++)for(let I of F.get(K1+Q1+","+(e+U1))||[]){if(I===T||T.name.length<2||I.name.length<2||!(T.name.includes(I.name)||I.name.includes(T.name)))continue;if((T.pt.x-I.pt.x)**2+(T.pt.z-I.pt.z)**2>900)continue;if(!j.has(T.id))j.set(T.id,[]);j.get(T.id).push(I.id)}}let O=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],L=[...E.values()].sort((T,K1)=>T.rank-K1.rank),z=O.map(([T,K1])=>E.has(T)?{...E.get(T),name:K1||E.get(T).name,priority:!0}:null).filter(Boolean),S=new Set(z.map((T)=>T.id)),$1=L.filter((T)=>$.get(T.id)?.major&&!S.has(T.id)),a=420,t={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},r=[...E.values()].filter((T)=>T.known&&((T.id in D)||(T.district in t))&&!S.has(T.id)&&T.name.length>=2&&T.name.length<=12).map((T)=>({...T,weight:T.id in D?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(T.name)?0.8:t[T.district]})),v=B.info.labels.map(([T,K1,e])=>({pt:new r8.Vector3(T,e-B.info.datum+0.12,K1),n:e,name:e+" m"})),c=B.info.laser.map(([T,K1,e,Q1,U1,I,w])=>({pt:new r8.Vector3(T,B.height(T,K1)+0.3,K1),name:e.toFixed(2)+" m · "+Q1,title:U1+" · "+I+" · "+w}));function b(T,K1,e,Q1,U1){let{clientWidth:I,clientHeight:w}=K1,f=U1.density==="major",i=[],d=new Set,B1=new Set,_1=0,J1=I<600,P=I<600?12:28,k=I<600?42:55;function l(H1,M1,E1=!1){if(!H1)return;if(H.copy(H1.pt),U1.flat&&M1==="name")H.y=B.height(H.x,H.z)+0.5;if(H.project(T),H.z<-1||H.z>1||Math.abs(H.x)>1||H.y<-1||!E1&&H.y>1)return;let G1=M1==="minor";if(G1)M1="name";let v1=G1?J1?10:12:M1==="name"?J1?10.5:13:M1==="zone"?12:6.5,l1=M1==="name"?E1?18:6:16,f1=(H.x+1)*I/2,q=E1?Math.max(40,(1-H.y)*w/2):(1-H.y)*w/2,g=(H1.name.length*v1+l1)/2;if(f1<g||f1>I-g||q<23||q>w-8)return;if(!E1&&f&&M1==="name"&&(q<Math.min(80,w*0.16)||q>w-Math.min(95,w*0.12)))return;let p=G1?6:f?P:4,y=G1?26:f?k:25;if(!E1&&(d.has(H1.name)||j.get(H1.id)?.some((q1)=>B1.has(q1))||i.some(([q1,X1,O1])=>Math.abs(q1-f1)<O1+g+p&&Math.abs(X1-q)<y)))return;let m=N[_1];if(!m)m=document.createElement("button"),m.type="button",m.onpointerdown=Y,m.onclick=(q1)=>{if((!G||q1.detail===0)&&m.dataset.id)U(m.dataset.id)},N.push(m),J.append(m);if(_1++,m.hidden)m.hidden=!1;let V1=M1==="name"?"marker"+(H1.id===Q1?" selected":G1?" minor":""):"height-label "+M1;if(m.className!==V1)m.className=V1;if(m.textContent!==H1.name)m.textContent=H1.name;let F1=H1.title||H1.name,D1=H1.id||"",S1=M1==="name"?0:-1;if(m.title!==F1)m.title=F1;if(m.dataset.id!==D1)m.dataset.id=D1;if(m.tabIndex!==S1)m.tabIndex=S1;if(m.style.translate=Math.round(f1)+"px "+Math.round(q)+"px",i.push([f1,q,g]),M1==="name"){if(d.add(H1.name),H1.id)B1.add(H1.id)}}let s=U1.density!=="none";if(s&&U1.zones)for(let H1 of U1.zones)l(H1,"zone");if(s){let H1=E.get(Q1),M1=U1.focusPin?.id===Q1?U1.focusPin.pt:null,E1=H1&&U1.top?.(Q1);l(H1&&M1?{...H1,pt:M1}:H1&&E1>H1.pt.y-1.3?{...H1,pt:H1.pt.clone().setY(E1+1.3)}:H1,"name",!0)}if(U1.laser)for(let H1 of c)l(H1,"laser");if(U1.contours){for(let H1 of v)if(H1.n%U1.interval===0)l(H1,"contour")}let L1=Z.get(Q1)?.bounds||$.get(Q1)?.bounds,k1=L1?(H1)=>H1.x>L1[0]-4&&H1.x<L1[3]+4&&H1.z>L1[2]-4&&H1.z<L1[5]+4:()=>!1,A1=L;if(U1.density==="major"){for(let H1 of $1)H.copy(H1.pt).project(T),H1.distance=H.x**2+H.y**2;A1=[...z,...$1.sort((H1,M1)=>H1.distance-M1.distance)]}let Z1=Math.max(4,Math.min(10,Math.round(I*w/60000)+1));if(s)for(let H1 of A1){if(U1.density==="major"&&d.size>=Z1)break;if(!H1.known||H1.id===Q1||k1(H1.pt)||!H1.priority&&(e>680&&H1.rank>4||e>350&&H1.rank>7))continue;l(H1,"name")}if(s&&U1.density==="major"&&e<a){let H1=e*1.3,M1=U1.center?.x??0,E1=U1.center?.z??0,G1=[];for(let f1 of r){if(e>260&&f1.weight>0.3||Math.abs(f1.pt.x-M1)>H1||Math.abs(f1.pt.z-E1)>H1||B1.has(f1.id)||f1.id===Q1||k1(f1.pt))continue;if(H.copy(f1.pt).project(T),Math.abs(H.x)>0.92||Math.abs(H.y)>0.92)continue;G1.push([f1.weight+Math.hypot(H.x,H.y*0.8),f1])}G1.sort((f1,q)=>f1[0]-q[0]);let v1=I<600?5:9,l1=0;for(let[,f1]of G1){if(l1>=v1)break;let q=_1;if(l(f1.short?{...f1,name:f1.short}:f1,"minor"),_1>q)l1++}}for(let H1=_1;H1<N.length;H1++)if(!N[H1].hidden)N[H1].hidden=!0}return{render:b,anchor:V}}import{Controls as g7,MOUSE as t8,Quaternion as A5,Spherical as E5,TOUCH as a8,Vector2 as N8,Vector3 as _8,Plane as b7,Ray as x7,MathUtils as v7}from"three";var F5={type:"change"},$0={type:"start"},P5={type:"end"},S3=new x7,_5=new b7,f7=Math.cos(70*v7.DEG2RAD),j2=new _8,s2=2*Math.PI,D2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},e3=0.000001;class J0 extends g7{constructor($,Z=null){super($,Z);if(this.state=D2.NONE,this.enabled=!0,this.target=new _8,this.cursor=new _8,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:t8.ROTATE,MIDDLE:t8.DOLLY,RIGHT:t8.PAN},this.touches={ONE:a8.ROTATE,TWO:a8.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new _8,this._lastQuaternion=new A5,this._lastTargetPosition=new _8,this._quat=new A5().setFromUnitVectors($.up,new _8(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new E5,this._sphericalDelta=new E5,this._scale=1,this._panOffset=new _8,this._rotateStart=new N8,this._rotateEnd=new N8,this._rotateDelta=new N8,this._panStart=new N8,this._panEnd=new N8,this._panDelta=new N8,this._dollyStart=new N8,this._dollyEnd=new N8,this._dollyDelta=new N8,this._dollyDirection=new _8,this._mouse=new N8,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=h7.bind(this),this._onPointerDown=y7.bind(this),this._onPointerUp=u7.bind(this),this._onContextMenu=o7.bind(this),this._onMouseWheel=c7.bind(this),this._onKeyDown=d7.bind(this),this._onTouchStart=l7.bind(this),this._onTouchMove=n7.bind(this),this._onMouseDown=p7.bind(this),this._onMouseMove=m7.bind(this),this._interceptControlDown=i7.bind(this),this._interceptControlUp=s7.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(F5),this.update(),this.state=D2.NONE}update($=null){let Z=this.object.position;if(j2.copy(Z).sub(this.target),j2.applyQuaternion(this._quat),this._spherical.setFromVector3(j2),this.autoRotate&&this.state===D2.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let X=this.minAzimuthAngle,B=this.maxAzimuthAngle;if(isFinite(X)&&isFinite(B)){if(X<-Math.PI)X+=s2;else if(X>Math.PI)X-=s2;if(B<-Math.PI)B+=s2;else if(B>Math.PI)B-=s2;if(X<=B)this._spherical.theta=Math.max(X,Math.min(B,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(X+B)/2?Math.max(X,this._spherical.theta):Math.min(B,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let U=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let J=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),U=J!=this._spherical.radius}if(j2.setFromSpherical(this._spherical),j2.applyQuaternion(this._quatInverse),Z.copy(this.target).add(j2),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let J=null;if(this.object.isPerspectiveCamera){let G=j2.length();J=this._clampDistance(G*this._scale);let Q=G-J;this.object.position.addScaledVector(this._dollyDirection,Q),this.object.updateMatrixWorld(),U=!!Q}else if(this.object.isOrthographicCamera){let G=new _8(this._mouse.x,this._mouse.y,0);G.unproject(this.object);let Q=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),U=Q!==this.object.zoom;let N=new _8(this._mouse.x,this._mouse.y,0);N.unproject(this.object),this.object.position.sub(N).add(G),this.object.updateMatrixWorld(),J=j2.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(J!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(J).add(this.object.position);else if(S3.origin.copy(this.object.position),S3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(S3.direction))<f7)this.object.lookAt(this.target);else _5.setFromNormalAndCoplanarPoint(this.object.up,this.target),S3.intersectPlane(_5,this.target)}else if(this.object.isOrthographicCamera){let J=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),J!==this.object.zoom)this.object.updateProjectionMatrix(),U=!0}if(this._scale=1,this._performCursorZoom=!1,U||this._lastPosition.distanceToSquared(this.object.position)>e3||8*(1-this._lastQuaternion.dot(this.object.quaternion))>e3||this._lastTargetPosition.distanceToSquared(this.target)>e3)return this.dispatchEvent(F5),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return s2/60*this.autoRotateSpeed*$;else return s2/60/60*this.autoRotateSpeed}_getZoomScale($){let Z=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*Z)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,Z){j2.setFromMatrixColumn(Z,0),j2.multiplyScalar(-$),this._panOffset.add(j2)}_panUp($,Z){if(this.screenSpacePanning===!0)j2.setFromMatrixColumn(Z,1);else j2.setFromMatrixColumn(Z,0),j2.crossVectors(this.object.up,j2);j2.multiplyScalar($),this._panOffset.add(j2)}_pan($,Z){let X=this.domElement;if(this.object.isPerspectiveCamera){let B=this.object.position;j2.copy(B).sub(this.target);let U=j2.length();U*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*U/X.clientHeight,this.object.matrix),this._panUp(2*Z*U/X.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/X.clientWidth,this.object.matrix),this._panUp(Z*(this.object.top-this.object.bottom)/this.object.zoom/X.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,Z){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let X=this.domElement.getBoundingClientRect(),B=$-X.left,U=Z-X.top,J=X.width,G=X.height;this._mouse.x=B/J*2-1,this._mouse.y=-(U/G)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Z=this.domElement;this._rotateLeft(s2*this._rotateDelta.x/Z.clientHeight),this._rotateUp(s2*this._rotateDelta.y/Z.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let Z=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(s2*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);Z=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-s2*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);Z=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(s2*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);Z=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-s2*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);Z=!0;break}if(Z)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let Z=this._getSecondPointerPosition($),X=0.5*($.pageX+Z.x),B=0.5*($.pageY+Z.y);this._rotateStart.set(X,B)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let Z=this._getSecondPointerPosition($),X=0.5*($.pageX+Z.x),B=0.5*($.pageY+Z.y);this._panStart.set(X,B)}}_handleTouchStartDolly($){let Z=this._getSecondPointerPosition($),X=$.pageX-Z.x,B=$.pageY-Z.y,U=Math.sqrt(X*X+B*B);this._dollyStart.set(0,U)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let X=this._getSecondPointerPosition($),B=0.5*($.pageX+X.x),U=0.5*($.pageY+X.y);this._rotateEnd.set(B,U)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Z=this.domElement;this._rotateLeft(s2*this._rotateDelta.x/Z.clientHeight),this._rotateUp(s2*this._rotateDelta.y/Z.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let Z=this._getSecondPointerPosition($),X=0.5*($.pageX+Z.x),B=0.5*($.pageY+Z.y);this._panEnd.set(X,B)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let Z=this._getSecondPointerPosition($),X=$.pageX-Z.x,B=$.pageY-Z.y,U=Math.sqrt(X*X+B*B);this._dollyEnd.set(0,U),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let J=($.pageX+Z.x)*0.5,G=($.pageY+Z.y)*0.5;this._updateZoomParameters(J,G)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let Z=0;Z<this._pointers.length;Z++)if(this._pointers[Z]==$.pointerId){this._pointers.splice(Z,1);return}}_isTrackingPointer($){for(let Z=0;Z<this._pointers.length;Z++)if(this._pointers[Z]==$.pointerId)return!0;return!1}_trackPointer($){let Z=this._pointerPositions[$.pointerId];if(Z===void 0)Z=new N8,this._pointerPositions[$.pointerId]=Z;Z.set($.pageX,$.pageY)}_getSecondPointerPosition($){let Z=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[Z]}_customWheelEvent($){let Z=$.deltaMode,X={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(Z){case 1:X.deltaY*=16;break;case 2:X.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)X.deltaY*=10;return X}}function y7($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function h7($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function u7($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(P5),this.state=D2.NONE;break;case 1:let Z=this._pointers[0],X=this._pointerPositions[Z];this._onTouchStart({pointerId:Z,pageX:X.x,pageY:X.y});break}}function p7($){let Z;switch($.button){case 0:Z=this.mouseButtons.LEFT;break;case 1:Z=this.mouseButtons.MIDDLE;break;case 2:Z=this.mouseButtons.RIGHT;break;default:Z=-1}switch(Z){case t8.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=D2.DOLLY;break;case t8.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=D2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=D2.ROTATE}break;case t8.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=D2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=D2.PAN}break;default:this.state=D2.NONE}if(this.state!==D2.NONE)this.dispatchEvent($0)}function m7($){switch(this.state){case D2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case D2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case D2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function c7($){if(this.enabled===!1||this.enableZoom===!1||this.state!==D2.NONE)return;$.preventDefault(),this.dispatchEvent($0),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(P5)}function d7($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function l7($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case a8.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=D2.TOUCH_ROTATE;break;case a8.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=D2.TOUCH_PAN;break;default:this.state=D2.NONE}break;case 2:switch(this.touches.TWO){case a8.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=D2.TOUCH_DOLLY_PAN;break;case a8.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=D2.TOUCH_DOLLY_ROTATE;break;default:this.state=D2.NONE}break;default:this.state=D2.NONE}if(this.state!==D2.NONE)this.dispatchEvent($0)}function n7($){switch(this._trackPointer($),this.state){case D2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case D2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case D2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case D2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=D2.NONE}}function o7($){if(this.enabled===!1)return;$.preventDefault()}function i7($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function s7($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as N1 from"three";import*as u2 from"three";function L5($,Z,X,B,U){let J=!1,G=null,Q=0,N=new u2.Box3;for(let H of Z.models)if(H.signs)N.expandByPoint(new u2.Vector3(...H.bounds.slice(0,3))),N.expandByPoint(new u2.Vector3(...H.bounds.slice(3)));return function(W){let Y=Z.signTexture;if(!Y||G||J||Date.now()<Q||!W.intersectsBox(N))return;J=!0,w2(X+Y.file+"?v="+Z.geometryRevision,{priority:"low"}).then((M)=>{M.anisotropy=8;let V=[],D=[];for(let j of Z.models){let F=j.signs;if(!F)continue;for(let A=0;A<F.length;A+=5){for(let O=0;O<3;O++)V.push(j.origin[O]+F[A+O]/64);D.push(F[A+3]/(16*Y.size[0]),F[A+4]/(16*Y.size[1]))}}let _=new u2.BufferGeometry;_.setAttribute("position",new u2.Float32BufferAttribute(V,3)),_.setAttribute("uv",new u2.Float32BufferAttribute(D,2));let E=new u2.ShaderMaterial({uniforms:{...B,lettering:{value:M}},side:u2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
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
        `});G=new u2.Mesh(_,E),E8(G,()=>{$.add(G),U()})},()=>{J=!1,Q=Date.now()+5000})}}function O5($,Z,X,B,U){let J=null,G=null,Q=null,N,H=[],W=new Map;function Y(D){for(let _ of D)B(_)}function M(){clearTimeout(N),Q?.terminate(),Q=null,Y(H),H=[]}function V(D){if(D!==null&&Date.now()<(W.get(D)||0))D=null;if(D===G)return;if(M(),G=D,J)Y(J.meshes),J=null;if(D===null)return;N=setTimeout(()=>{let _=$[D],E=_.parts,j=0;Q=new Worker("orbit-worker.js");let F=()=>{W.set(D,Date.now()+30000),M(),G=null,U()};function A(){let[O,L]=E[j];Q.postMessage({key:D,url:"art/3d/parts/"+_.file+"-"+O+".bin.gz"+Z,groups:[[{index:D,origin:_.origin,offset:0,count:L,retint:_.retint}]]})}Q.onerror=F,Q.onmessage=({data:O})=>{if(O.error){F();return}if(O.batch){let L=X(O.batch);L.visible=!1,H.push(L)}if(O.done&&++j===E.length){J={index:D,meshes:H},H=[],Q.terminate(),Q=null;for(let L of J.meshes)L.visible=!0;U()}else if(O.done)A()},A()},180)}return{update:V,showing:(D)=>J?.index===D,requested:()=>G,meshes:()=>J?.meshes||[]}}import*as Y8 from"three";var R5={},Z0=6,C5=14;function j3(){return 0}function K0($){let Z=(X)=>{let B=j3(X)>0;if(B==="FACADES"in $.defines)return;if(B)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};Z(X2.tier),g2(Z)}function r7($,Z){let X=R5[Z.includes("tsinghua")?"thu":"pku"]||{},B=new Float32Array($.length*Z0*4);for(let[J,G]of $.entries()){let Q=X[G.id];if(!Q)continue;let N=J*Z0*4,H=Q.ent||[],W=H[0]||[0,0,-1,0],Y=H[1]||[0,0,-1,0];B.set([G.bounds[1],Q.fh,Q.g,Q.st],N),B.set([Q.wall[0]/255,Q.wall[1]/255,Q.wall[2]/255,Q.sty+16*(Q.flat||0)],N+4),B.set([Q.w[0],Q.w[1],Q.w[2],Q.w[3]],N+8),B.set([Q.frame[0]/255,Q.frame[1]/255,Q.frame[2]/255,Q.px],N+12),B.set([Q.pz,W[0],W[1],W[2]*8+W[3]],N+16);let M=Q.base?(Q.base[0]>>3<<10|Q.base[1]>>3<<5|Q.base[2]>>3)*4+(Q.bs||1):0;B.set([Y[0],Y[1],Y[2]*8+Y[3],M],N+20)}let U=new Y8.DataTexture(B,Z0,$.length,Y8.RGBAFormat,Y8.FloatType);return U.needsUpdate=!0,U}function q5($,Z){let X={facadeTex:{value:r7($,Z)},facadeLevel:{value:j3(X2.tier)}};return g2((B)=>{X.facadeLevel.value=j3(B)}),X}var T5=`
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
  if(facadeLevel<.5 || abs(n.y)>.5 || sw==${C5}.)return f;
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
}`;function j5($,Z,X){let U=(R5[X.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!U||!U.ent||j3(X2.tier)===0)return null;let J=[],G=[],Q=[0.8,0.79,0.76],N=[0.7,0.69,0.66];function H(Y,M,V,D,_,E,j){let F=[[Y,M,V],[D,M,V],[D,_,V],[Y,_,V],[Y,M,E],[D,M,E],[D,_,E],[Y,_,E]],A=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[O,L,z,S]of A)for(let $1 of[O,L,z,O,z,S])J.push(...F[$1]),G.push(j[0]*255,j[1]*255,j[2]*255,C5)}for(let[Y,M,V,D]of U.ent){let S=function($1,a,t,r,v,c,b){let T=[Y+j*$1+_*t,Y+j*a+_*t,Y+j*a+_*r,Y+j*$1+_*r],K1=[M+F*$1+E*t,M+F*a+E*t,M+F*a+E*r,M+F*$1+E*r];H(Math.min(...T),v,Math.min(...K1),Math.max(...T),c,Math.max(...K1),b)},_=V===0?1:V===1?-1:0,E=V===3?1:V===4?-1:0,j=E,F=-_,A=$.bounds[1],O=D/2+0.7,L=D>3?2.2:1.6,z=Math.min(U.g-0.25,3.05);if(S(-O,O,-0.4,L,A+z-0.22,A+z,Q),D>3)S(-O+0.15,-O+0.4,L-0.35,L-0.1,A,A+z-0.22,N),S(O-0.4,O-0.15,L-0.35,L-0.1,A,A+z-0.22,N);for(let $1=0;$1<3;$1++)S(-O+0.2-$1*0.12,O-0.2+$1*0.12,-0.3,0.5+($1+1)*0.32,A-0.02,A+0.38-$1*0.12,N)}let W=new Y8.BufferGeometry;return W.setAttribute("position",new Y8.BufferAttribute(new Float32Array(J),3)),W.setAttribute("tint",new Y8.BufferAttribute(new Uint8Array(G),4,!0)),W.setAttribute("owner",new Y8.BufferAttribute(new Uint16Array(J.length/3).fill(Z),1)),W.computeBoundingSphere(),W.computeBoundingBox(),W}import*as Q8 from"three";function z5($,Z){let X=1/0,B=1/0,U=1/0,J=-1/0,G=-1/0,Q=-1/0;for(let N=0;N<Z.length;N+=3){let H=Z[N],W=Z[N+1],Y=Z[N+2];if(H<X)X=H;if(H>J)J=H;if(W<B)B=W;if(W>G)G=W;if(Y<U)U=Y;if(Y>Q)Q=Y}if(!(X<=J)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new Q8.Box3(new Q8.Vector3(X,B,U),new Q8.Vector3(J,G,Q)),$.boundingSphere=new Q8.Sphere(new Q8.Vector3((X+J)/2,(B+G)/2,(U+Q)/2),Math.hypot(J-X,G-B,Q-U)/2)}function k5($){let Z=1/0,X=1/0,B=1/0,U=-1/0,J=-1/0,G=-1/0;for(let Q=0;Q<$.length;Q+=3){let N=$[Q],H=$[Q+1],W=$[Q+2];if(N<Z)Z=N;if(N>U)U=N;if(H<X)X=H;if(H>J)J=H;if(W<B)B=W;if(W>G)G=W}return Z<=U?new Q8.Box3(new Q8.Vector3(Z,X,B),new Q8.Vector3(U,J,G)):new Q8.Box3}import*as u1 from"three";var w5=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1208.2,-705.8],[1209.8,-488.2],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];import*as b1 from"three";var t7=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],e7=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],$6=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],J6=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class X0 extends Error{}var D3=null;function Z6(){if(D3)return D3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};D3=class{constructor(X){this.real=X,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let Z=D3.prototype;for(let X of $6)if(X in $)Z[X]=function(...B){this.ops.push(1,X,B)};for(let X of t7)if(X in $)Z[X]=function(...B){if(this.ops.push(1,X,B),this.mirror[X](...B),X==="save")this.stack.push({...this.state});else if(X==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let X of e7)if(X in $)Z[X]=function(...B){return this.real[X](...B)};for(let X of J6)if(X in $)Object.defineProperty(Z,X,{get(){return X in this.state?this.state[X]:this.real[X]},set(B){this.state[X]=B,this.ops.push(0,X,B)}});for(let X of Object.getOwnPropertyNames($))if(!(X in Z)&&typeof Object.getOwnPropertyDescriptor($,X).value==="function")Z[X]=()=>{throw new X0(X)};return D3}var z3=null;function g5($,Z,X){let B=Z6();if(!z3){let J=document.createElement("canvas");J.width=J.height=1,z3=J.getContext("2d")}z3.setTransform($.getTransform());let U=new B($);U.mirror=z3;try{Z(U,...X)}catch(J){if(J instanceof X0)return null;throw J}return U.ops}function b5($,Z,X,B){let U=X;while(U<Z.length){let J=Math.min(Z.length,U+1536);for(;U<J;U+=3)if(Z[U]===0)$[Z[U+1]]=Z[U+2];else $[Z[U+1]](...Z[U+2]);if(performance.now()>=B)break}return U}var f8=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-4wxth3c9.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-kyb17t4c.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:0.04,phone:{extent:124}},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-5ymxe2f6.js")},{id:"pku-wusi",view:{azimuth:40,tilt:30,extent:135,look:[264.4,632.3],phone:{tilt:26,extent:84,low:0.1,look:[203,629]}},campus:"pku",replaces:[],place:"relation/20442151",at:[264.4,632.3],radius:60},{id:"pku-weiming-lake",view:{azimuth:-111,tilt:28,extent:220},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0,extent:36,low:0.32,phone:{extent:36,low:0.08}},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-ztnwgpy2.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-73gwdc7a.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:118,tilt:21,extent:44,low:0.18,look:[454.3,136],phone:{azimuth:118,extent:38,low:0.35,look:[454.3,127]}},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-1nt3sfvv.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-p555kete.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-evdc107r.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-66t7zype.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-qwkkkz2h.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-wbyvxpac.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-mhmy89r2.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-wwq0svtq.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-tn4vmzcx.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-3c6nc30a.js")},{id:"pku-sanjiaodi",view:{azimuth:-30,extent:32,phone:{extent:36,low:0.32}},campus:"pku",replaces:[],place:"way/1100981978",at:[30.2,444.6],radius:16,load:()=>import("./sanjiaodi-2k092mh3.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-sp31x5de.js")},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-z9nzan6p.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-z9nzan6p.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-z9nzan6p.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-z9nzan6p.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-z9nzan6p.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-z9nzan6p.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-100,tilt:14,low:0.05,phone:{azimuth:-90,tilt:14,low:0.3},extent:46,front:[228,178],wall:22.5,roof:0.25},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-0trf06zr.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-4twrs462.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-x9psqqn6.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-egmasp92.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-s2x7ajmt.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-3tt1vf9h.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-3tt1vf9h.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-3tt1vf9h.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-3tt1vf9h.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-900vw9y4.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-900vw9y4.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-ba8hmd97.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-prgfkmys.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-qvhmszxb.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-a33pmrj1.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-3gsxhnw8.js")},{id:"pku-nongyuan",view:{azimuth:135,tilt:16,extent:30,low:0.3,front:[212,457],phone:{tilt:16,extent:48,low:0.25}},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-z4f8k1ax.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-0dtb1n92.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-s9ak1qw4.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-r9j82zt7.js")},{id:"pku-dorms28",view:{azimuth:90,tilt:16,extent:50,low:0.3,phone:{tilt:16,extent:58}},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-h80vn7b9.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-jngpzv85.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-d4zfeffr.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-xmbaffje.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-ka6zkz9k.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-j4hd9fnd.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-j4hd9fnd.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-j4hd9fnd.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-canteen",view:{azimuth:90,tilt:18,extent:30,low:0.3,front:[29.2,310.5]},campus:"pku",replaces:[],at:[11.6,307.2],radius:24,clip:{model:"way/446944417",boxes:[[26.7,0,304.8,31,9,317]]},load:()=>import("./yannan-canteen-8w1qn1t3.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-mwr5xgd3.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-mwr5xgd3.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-mwr5xgd3.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-mwr5xgd3.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-mwr5xgd3.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-mwr5xgd3.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-mwr5xgd3.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-mwr5xgd3.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-mwr5xgd3.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-mwr5xgd3.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-276d9sgg.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-276d9sgg.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-276d9sgg.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-276d9sgg.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-276d9sgg.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-276d9sgg.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-0sptfe0h.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-0sptfe0h.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-0sptfe0h.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-0sptfe0h.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-guanghua",view:{azimuth:50,tilt:28,extent:45,low:0.3,front:[281.5,-306.3],look:[288,-311],phone:{extent:76,low:0,look:[281.5,-306.3]}},campus:"pku",replaces:["way/240825567"],at:[300,-300],radius:60,load:()=>import("./guanghua-dy4xgs95.js")},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-dxnjn2w0.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0,look:[1218.5,-866.3],extent:24,low:0,phone:{look:[1218.5,-866.3]}},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-gg7yavhs.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-wsn2zwqg.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997]},campus:"thu",replaces:["way/83805067","way/1337329588"],load:()=>import("./xuetang-h45xkb1x.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-8qhpag3q.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-w7gx8gm8.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-v3vezmyg.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90,phone:{extent:42}},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-rjx2dsjk.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-x4ap4gg8.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-7jtsjhhf.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-7rd0gnnm.js")},{id:"thu-old-library",view:{azimuth:-35,tilt:14,extent:60,low:0.3,front:[1280,-1274],phone:{extent:45}},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-gcxr3gtv.js")},{id:"thu-new-xuetang",view:{azimuth:-90,tilt:14,extent:64,low:0.35,front:[1613.5,-926],wall:17,roof:0.3,near:45,phone:{tilt:20,extent:78,low:0.22}},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-2y39kzqf.js")},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-8wfnm9zn.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-x9a7882e.js")},{id:"thu-zijing",view:{azimuth:20},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-v4gajwwe.js")},{id:"thu-guanchou",view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:0.25,phone:{azimuth:45,extent:58,low:0.2}},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-8hy0yn1p.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-z21ew8e0.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-bmstndp1.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-6fkr20kx.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-hhanscdd.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-d99tarvh.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-9wdaq7ts.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-d14mep7r.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-pvz5893s.js")},{id:"thu-qingfenyuan",view:{azimuth:-90,tilt:25,extent:36,low:0.08,front:[1518.6,-1410],wall:15.4,roof:0.25,phone:{extent:0,low:0.22}},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-phkjd1jg.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-bm2r9r53.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-bm2r9r53.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-bm2r9r53.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:-40,tilt:10,extent:55,low:0.3,front:[1650.8,-1015.4],phone:{extent:50,low:0.3}},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-ynpxak5h.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-kxa9vbw2.js")},{id:"thu-zijing-field",view:{azimuth:15,tilt:28,extent:150,look:[1640,-1880],phone:{tilt:26,extent:130,low:0.35,look:[1635,-1895]}},campus:"thu",replaces:[],place:"way/32954864",at:[1651.4,-1851.1],radius:60},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-bq3kqmma.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-6rghx7ny.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-8cddnxgr.js")},{id:"thu-lingling-pavilion",view:{azimuth:0},campus:"thu",replaces:["way/1070554929"],load:()=>import("./lingling-pavilion-hyg683nk.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-n5jh0q15.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-n5jh0q15.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-sq110sf7.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-kpmp61eg.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-8g4zb1sh.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-01qh8j3p.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-9pbs3n3k.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:0.36,phone:{extent:60,low:0.3}},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-zbdqj817.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-xjtkvzhj.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-fsa654t0.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-5mqe8v23.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-5k64et90.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-a10fd40z.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-g2vfrcv6.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-0h70bewt.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-g56q4687.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-2bvcnztv.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-e3fzphgx.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-5sysdw4e.js")}],Y0=[8000,20000,40000],v5=[[453.4,134.8,7]];function M0($){let Z=f8.find((X)=>X.view&&(X.replaces.includes($)||X.place===$||X.clip?.model===$));return Z?{tilt:25,...Z.view}:null}function x5($={}){let Z={...T1,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new b1.Vector3(...y5($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},flood:{value:new b1.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)},groundLevel:{value:$.ground??-1e4},planSide:{value:$.planSide??0}},X={};if($.flat)X.FLAT=1;if($.batch)X.BATCH=1;if($.vine)X.VINE=1;if($.lawn)X.LAWN=1;if($.roofTiles)X.ROOF_TILES=1;return new b1.ShaderMaterial({uniforms:Z,vertexColors:!0,side:$.side??b1.FrontSide,defines:X,vertexShader:`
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
      }`})}var Q0=new WeakMap;function f5($){if(Q0.has($))return Q0.get($);let Z=$.image,X=Math.max(8,Math.min(256,Z?.width||0,Z?.height||0)),B=()=>[1,1,1,1];try{let U=document.createElement("canvas");U.width=U.height=X;let J=U.getContext("2d",{willReadFrequently:!0});J.drawImage(Z,0,0,X,X);let G=J.getImageData(0,0,X,X).data,Q=new Float64Array((X+1)*(X+1)*4);for(let W=0;W<X;W++)for(let Y=0;Y<X;Y++)for(let M=0;M<4;M++){let V=((W+1)*(X+1)+Y+1)*4+M;Q[V]=G[(W*X+Y)*4+M]/255+Q[V-4]+Q[V-(X+1)*4]-Q[V-(X+1)*4-4]}let N=(W,Y,M,V,D)=>{let _=(M-W)*(V-Y);for(let E=0;E<4;E++)D[E]+=Q[(V*(X+1)+M)*4+E]-Q[(Y*(X+1)+M)*4+E]-Q[(V*(X+1)+W)*4+E]+Q[(Y*(X+1)+W)*4+E];return _},H=(W,Y)=>{if(Y-W>=1)return[[0,X]];let M=W-Math.floor(W),V=M+(Y-W),D=Math.floor(M*X),_=Math.max(D+1,Math.ceil(V*X));return _<=X?[[D,_]]:[[D,X],[0,_-X]]};B=(W,Y,M,V)=>{let D=[0,0,0,0],_=0;if($.flipY){let E=1-V;V=1-Y,Y=E}for(let[E,j]of H(W,M))for(let[F,A]of H(Y,V))_+=N(E,F,j,A,D);return D.map((E)=>E/Math.max(1,_))}}catch{}return Q0.set($,B),B}function K6($,Z){let X=[],B=[],U=[],J=[];$.updateMatrixWorld(!0);let G=new b1.Vector3;return $.traverse((Q)=>{if(!Q.isMesh)return;let N=Q.geometry.index?Q.geometry.toNonIndexed():Q.geometry,H=Q.material.uniforms||{},W=N.attributes.position,Y=N.attributes.color,M=N.attributes.uv,V=H.hasMap?.value>0.5?H.map.value:null,D=V?f5(V):null,_=H.tintColor?.value||{x:1,y:1,z:1},E=H.glow?.value||0,j=H.flood?.value;for(let F=0;F+2<W.count;F+=3){let A=[1,1,1,1];if(D&&M){let O=[M.getX(F),M.getX(F+1),M.getX(F+2)],L=[M.getY(F),M.getY(F+1),M.getY(F+2)];A=D(Math.min(...O),Math.min(...L),Math.max(...O)+0.0001,Math.max(...L)+0.0001)}for(let O=F;O<F+3;O++){G.fromBufferAttribute(W,O).applyMatrix4(Q.matrixWorld),X.push(G.x,G.y,G.z);let L=Y?Y.getX(O):1,z=Y?Y.getY(O):1,S=Y?Y.getZ(O):1;B.push(L*_.x*A[0],z*_.y*A[1],S*_.z*A[2]);let $1=j?.x>0?j.x*Math.exp(-Math.max(0,G.y-j.y)/j.z)*(0.3*L*_.x*A[0]+0.59*z*_.y*A[1]+0.11*S*_.z*A[2])*1.1:0;U.push(E*(1-A[3])+$1),J.push(Z)}}}),{pos:X,col:B,glow:U,slots:J}}function y5($){let Z=typeof $==="string"?parseInt($.slice(1),16):$;return[(Z>>16&255)/255,(Z>>8&255)/255,(Z&255)/255]}function X6($,Z){let X=[],B=0;for(let Y of $){let M=Y.geometry;if(M.index)M=M.toNonIndexed();if(Y.matrix)M=M.clone().applyMatrix4(Y.matrix);if(!M.attributes.normal)M.computeVertexNormals();let V=M.attributes.position.array,D=M.attributes.normal.array,_=M.attributes.uv?.array,E=V.length/3;if(Y.uv){let[j,F,A,O]=Y.uv,L=new Float32Array(E*2);for(let z=0;z<E;z++){let S=_?Math.min(1,Math.max(0,_[2*z])):0.5,$1=_?Math.min(1,Math.max(0,_[2*z+1])):0.5;L[2*z]=j+S*A,L[2*z+1]=F+(1-$1)*O}_=L}X.push({part:Y,p:V,n:D,uv:_,count:E}),B+=E}let U=new Float32Array(B*3),J=new Float32Array(B*3),G=new Float32Array(B*3),Q=new Float32Array(B*2),N=0;for(let{part:Y,p:M,n:V,uv:D,count:_}of X){if(U.set(M,N*3),J.set(V.length===M.length?V:V.subarray(0,M.length),N*3),Y.colors)G.set(Y.colors.length>_*3?Y.colors.slice(0,_*3):Y.colors,N*3);else{let[E,j,F]=y5(Y.color??16777215);for(let A=N*3,O=(N+_)*3;A<O;A+=3)G[A]=E,G[A+1]=j,G[A+2]=F}if(D)Q.set(D.length>_*2?D.subarray(0,_*2):D,N*2);N+=_}let H=new b1.BufferGeometry;H.setAttribute("position",new b1.BufferAttribute(U,3)),H.setAttribute("normal",new b1.BufferAttribute(J,3)),H.setAttribute("color",new b1.BufferAttribute(G,3)),H.setAttribute("uv",new b1.BufferAttribute(Q,2)),H.computeBoundingSphere(),H.computeBoundingBox();let W=new b1.Mesh(H,Z);return W.layers.enable(2),W}function Y6($){let Z=0;return $.traverse((X)=>{if(X.isMesh){let B=X.geometry;Z+=(B.index?B.index.count:B.attributes.position.count)/3}}),Z}function v8($){$.traverse((Z)=>{if(Z.geometry)Z.geometry.dispose();let X=Array.isArray(Z.material)?Z.material:Z.material?[Z.material]:[];for(let B of X){for(let U of Object.keys(B.uniforms||{}))if(U==="map"&&B.uniforms.map.value)B.uniforms.map.value.dispose();B.dispose()}})}function h5($,Z,X,B,U=()=>{}){let J=0,G=()=>{clearTimeout(J),J=setTimeout(U,700)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},motion(){},pick(){},top(){return null},dispose(){}};let Q=new b1.Group;Q.name="landmarks",$.add(Q);let N=new b1.Frustum,H=new b1.Matrix4,W=[];for(let I of f8){if(!I.load)continue;let w=Z.find((J1)=>J1.campus===I.campus);if(!w)continue;let f=I.replaces.map((J1)=>w.models.find((P)=>P.id===J1)).filter(Boolean);if(I.replaces.length&&!f.length)continue;let i=I.clip&&w.models.find((J1)=>J1.id===I.clip.model);if(I.clip&&!i)continue;if(i&&!f.length)f.push(i);let d=new b1.Box3;if(f.length&&!I.at)for(let J1 of f)d.expandByPoint(new b1.Vector3(...J1.bounds.slice(0,3))),d.expandByPoint(new b1.Vector3(...J1.bounds.slice(3)));else{let[J1,P]=I.at,k=X(J1,P),l=I.radius;d.set(new b1.Vector3(J1-l,k-1,P-l),new b1.Vector3(J1+l,k+l*1.5,P+l))}let B1=f[0],_1=B1?{origin:B1.origin,bounds:B1.bounds,ground:B1.bounds[1],center:{x:(B1.bounds[0]+B1.bounds[3])/2,z:(B1.bounds[2]+B1.bounds[5])/2},size:{x:B1.bounds[3]-B1.bounds[0],y:B1.bounds[4]-B1.bounds[1],z:B1.bounds[5]-B1.bounds[2]}}:{origin:[I.at[0],X(...I.at),I.at[1]],bounds:d.min.toArray().concat(d.max.toArray()),ground:X(...I.at),center:{x:I.at[0],z:I.at[1]},size:{x:I.radius*2,y:I.radius*1.5,z:I.radius*2}};W.push({spec:I,region:w,anchor:_1,box:d,size:d.getSize(new b1.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:W.length,baked:null})}let Y=Math.max(1,W.length),M=new Uint8Array(Y).fill(255),V=new b1.DataTexture(M,Y,1,b1.RedFormat,b1.UnsignedByteType);V.needsUpdate=!0;let D=x5({batch:!0,flat:!0,side:b1.DoubleSide,snow:0.8,wet:0.4,hidden:V,hiddenCount:Y}),_=new Map,E=!1;function j(I,w){let f=w?255:0;if(M[I.slot]===f)return;M[I.slot]=f,V.needsUpdate=!0}function F(){E=!1;for(let[I,w]of _){if(!w.dirty)continue;w.dirty=!1;let f=W.filter((s)=>s.spec.campus===I&&s.baked),i=f.reduce((s,L1)=>s+L1.baked.slots.length,0),d=new Float32Array(i*3),B1=new Float32Array(i*3),_1=new Float32Array(i),J1=new Float32Array(i),P=0;for(let s of f)d.set(s.baked.pos,P*3),B1.set(s.baked.col,P*3),_1.set(s.baked.glow,P),J1.set(s.baked.slots,P),P+=s.baked.slots.length;let k=new b1.BufferGeometry;k.setAttribute("position",new b1.BufferAttribute(d,3)),k.setAttribute("color",new b1.BufferAttribute(B1,3)),k.setAttribute("glowAmount",new b1.BufferAttribute(_1,1)),k.setAttribute("slot",new b1.BufferAttribute(J1,1)),k.setAttribute("normal",new b1.BufferAttribute(new Float32Array(i*3),3)),k.setAttribute("uv",new b1.BufferAttribute(new Float32Array(i*2),2));let l=new b1.Box3;for(let s of f)l.union(s.baked.box);if(k.boundingBox=l,k.boundingSphere=l.isEmpty()?new b1.Sphere:l.getBoundingSphere(new b1.Sphere),w.mesh)w.mesh.geometry.dispose(),w.mesh.geometry=k;else{w.mesh=new b1.Mesh(k,D),w.mesh.renderOrder=X8,w.mesh.layers.enable(2),w.mesh.userData.batch=I,w.mesh.frustumCulled=!0;let s=w.mesh;E8(s,()=>{Q.add(s),G(),B()})}}G(),B()}function A(I,w){I.baked=K6(w,I.slot),I.baked.box=k5(I.baked.pos),I.baked.textureSize=V2().textureSize,v8(w);let f=_.get(I.spec.campus)||{mesh:null,dirty:!1};if(_.set(I.spec.campus,f),f.dirty=!0,!E)E=!0,setTimeout(F,120)}function O(I,w,f=!1){let d=V2().textureSize,B1=[];return{THREE:b1,detail:w,budget:Y0[w],anchor:I.anchor,ground:X,textureSize:d,paints:B1,material:(_1)=>x5({ground:I.anchor.ground,planSide:Math.min(I.anchor.size.x,I.anchor.size.z),...I.spec.floodlit?{flood:{strength:I.spec.floodlit,base:I.anchor.ground,reach:I.spec.floodReach}}:{},..._1}),merge:X6,dispose:v8,canvas(_1,J1,P){let k=Math.min(1,d/Math.max(_1,J1)),l=document.createElement("canvas");l.width=Math.max(1,Math.round(_1*k)),l.height=Math.max(1,Math.round(J1*k));let s=l.getContext("2d",f?{willReadFrequently:!0}:void 0);s.scale(k,k);for(let k1 of[P].flat())B1.push({c:s,draw:k1,args:[_1,J1]});let L1=new b1.CanvasTexture(l);return B1.textures=[...B1.textures||[],L1],L1.flipY=!1,L1.anisotropy=4,L1.wrapS=L1.wrapT=b1.RepeatWrapping,L1}}}let L=null;function z(I,w,f=!1){let i=f?"far":w,d=V2().textureSize,B1=I.prebuilt.get(i);if(B1){if(I.prebuilt.delete(i),B1.textureSize===d)return B1.object;v8(B1.object)}if(L)return null;try{let _1=O(I,w,f),J1=I.module.build(_1),P=Y6(J1);if(P>Y0[w])console.warn("Landmark",I.spec.id,"detail",w,"uses",P,"triangles (budget",Y0[w]+")");let k=[..._1.paints];if(f)for(let l of _1.paints.textures||[])k.push(()=>f5(l));if(!k.length)return J1;return L={entry:I,key:i,object:J1,steps:k,textures:_1.paints.textures||[],textureSize:d,bake:f},null}catch(_1){return console.error("Landmark",I.spec.id,_1),I.failed=Date.now()+60000,null}}function S(){let I=L,w=performance.now(),f=w+8;try{do{if(I.ops){if(I.at=b5(I.ops.c,I.ops.list,I.at,f),I.at<I.ops.list.length)break;I.ops=null;continue}if(performance.now()>w+3)break;let i=I.steps.shift();if(typeof i==="function"){i();continue}let d=g5(i.c,i.draw,i.args);if(d)I.ops={c:i.c,list:d},I.at=0;else i.draw(i.c,...i.args)}while((I.steps.length||I.ops)&&performance.now()<f)}catch(i){return console.error("Landmark",I.entry.spec.id,i),I.entry.failed=Date.now()+60000,L=null,v8(I.object),!0}if(I.steps.length||I.ops)return!1;for(let i of I.textures)i.needsUpdate=!0;return L=null,I.entry.prebuilt.set(I.key,{object:I.object,textureSize:I.textureSize}),!0}let $1=(I,w,f)=>{let i=V2().textureSize;if(f)return I.baked?.textureSize===i;return(I.pending.get(w)||I.built.get(w))?.userData.textureSize===i};function a(I,w,f){let i=f?"far":w;if(I.shown===i&&$1(I,w,f))return;if(f){if(!$1(I,0,!0)){let d=z(I,0,!0);if(!d)return;A(I,d)}for(let d of I.built.values())d.visible=!1;j(I,!1)}else{if(!$1(I,w,!1)){let d=V2().textureSize,B1=z(I,w);if(!B1)return;B1.userData.textureSize=d,B1.name=I.spec.id,B1.traverse((_1)=>{if(_1.isMesh){if(!_1.userData.noShadow)_1.layers.enable(2);if(_1.userData.landmark=I,!_1.material.transparent)_1.renderOrder=X8}}),I.pending.set(w,B1),E8(B1,()=>{if(I.pending.get(w)!==B1){v8(B1);return}I.pending.delete(w);let _1=I.built.get(w);if(_1)Q.remove(_1),v8(_1);I.built.set(w,B1),B1.visible=I.shown===w,Q.add(B1),G(),B()})}for(let[d,B1]of I.built)B1.visible=d===w;j(I,!0)}if(I.shown=i,!I.hidden){I.hidden=!0;for(let d of I.spec.replaces)I.region.architecture.replace(d,!0);if(I.spec.clip){let d=I.anchor.ground;I.clipBoxes??=I.spec.clip.boxes.map(([B1,_1,J1,P,k,l])=>[B1,_1+d,J1,P,k+d,l]),I.region.architecture.clip(I.spec.clip.model,I.clipBoxes,!0)}G()}B()}let t=new Map,r=0,v=!1,c=globalThis.requestIdleCallback?(I)=>requestIdleCallback(I,{timeout:250}):(I)=>setTimeout(I,30);function b(){if(r=0,L){if(S()){if(e)Q1(...e)}if(L||t.size)r=c(b);return}let I=null;for(let[w,f]of t)if(!I||f.priority>I[1].priority)I=[w,f];if(!I)return;if(v&&!I[0].prebuilt.has(I[1].far?"far":I[1].detail)&&!$1(I[0],I[1].detail,I[1].far)){r=setTimeout(b,200);return}if(t.delete(I[0]),a(I[0],I[1].detail,I[1].far),t.size||L)r=c(b)}function T(I,w,f,i){if($1(I,w,f)){t.delete(I),a(I,w,f);return}if(t.set(I,{detail:w,far:f,priority:i}),!r)r=c(b)}function K1(I){if(I.shown===null)return;for(let w of I.built.values())w.visible=!1;if(I.baked)j(I,!1);I.shown=null,B()}let e=null;function Q1(I,w,f){e=[I,w,f],H.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),N.setFromProjectionMatrix(H);let i=V2();for(let d of W){if(!N.intersectsBox(d.box)){t.delete(d),K1(d);continue}let B1=d.size*w.clientHeight/f,_1=Math.min(i.landmarkDetail,B1>520?2:B1>140?1:0),J1=B1<=140;if(d.module){T(d,_1,J1,B1);continue}if(d.loading||Date.now()<d.failed)continue;d.loading=!0,d.spec.load().then((P)=>{if(d.module=P.default,d.loading=!1,e)Q1(...e)}).catch((P)=>{d.loading=!1,d.failed=Date.now()+30000,console.warn("Landmark module",d.spec.id,P)})}}g2(()=>{let I=V2();for(let w of W){for(let[f,i]of w.built)if(f>I.landmarkDetail){if(Q.remove(i),v8(i),w.built.delete(f),w.shown===f)w.shown=null}for(let f of w.pending.keys())if(f>I.landmarkDetail)w.pending.delete(f)}if(e)Q1(...e)});let U1=new WeakMap;return{update:Q1,motion(I){v=I},state(){let I=e;if(!I)return[];return W.filter((w)=>N.intersectsBox(w.box)).map((w)=>({id:w.spec.id,shown:w.shown,pixels:Math.round(w.size*I[1].clientHeight/I[2]),queued:t.has(w),built:[...w.built.keys()],painting:L?.entry===w}))},top(I){let w=W.find((i)=>i.spec.place===I||i.spec.replaces.includes(I)||i.spec.clip?.model===I),f=w&&[...w.built.values()].find((i)=>i.visible);if(!f)return null;if(!U1.has(f))U1.set(f,new b1.Box3().setFromObject(f).max.y);return U1.get(f)},pick(I){let w=I.intersectObjects(Q.children.filter((f)=>f.visible),!0);for(let f of w){let i=f.object.userData.landmark;if(f.object.userData.batch){if(i=W[f.object.geometry.attributes.slot.getX(f.face.a)],!i||M[i.slot])continue}if(!i)continue;let d=i.spec.place||i.spec.replaces[0]||i.spec.clip?.model;if(d)return{id:d,distance:f.distance}}},group:Q}}var B0=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],e8=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],u5=800,p5=globalThis.requestIdleCallback?($)=>requestIdleCallback($,{timeout:200}):($)=>setTimeout($,16),R8={...T1,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1}},m5=`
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
}`;async function Q6($){let Z=await E2("art/3d/"+$,{read:"blob"});return new Response(Z.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function M6($,Z,X){let B=Z.templates[X],J=B.vertexCount,G=B.vertexOffset*16,Q=new DataView($),N=new Float32Array(J*3),H=new Int8Array(J*3),W=new Uint16Array(J*2),Y=new Uint8Array(J),M=new Uint8Array(J),V=new Uint8Array(J);for(let _=0;_<J;_++){let E=G+_*16;for(let j=0;j<3;j++)N[3*_+j]=Q.getInt16(E+2*j,!0)/64,H[3*_+j]=Q.getInt8(E+6+j);Y[_]=Q.getUint8(E+9),W[2*_]=Q.getUint16(E+10,!0),W[2*_+1]=Q.getUint16(E+12,!0),M[_]=Q.getUint8(E+14),V[_]=Q.getUint8(E+15)}let D=new u1.BufferGeometry;return D.setAttribute("position",new u1.BufferAttribute(N,3)),D.setAttribute("normal",new u1.BufferAttribute(H,3,!0)),D.setAttribute("uv",new u1.BufferAttribute(W,2,!0)),D.setAttribute("kind",new u1.BufferAttribute(Y,1)),D.setAttribute("drop",new u1.BufferAttribute(M,1)),D.setAttribute("ao",new u1.BufferAttribute(V,1)),D.setIndex(new u1.BufferAttribute(new Uint16Array($,Z.vertexBytes+B.indexOffset*2,B.indexCount),1)),D}function B6($){let Z=$.attributes.kind.array,X=$.attributes.position.array,B=$.index.array,U=[],J=[];for(let V=0;V<Z.length;V++)if(Z[V]===2)J.push(V);for(let V=0;V<B.length;V+=3)if(Z[B[V]]===4)U.push(B[V],B[V+1],B[V+2]);if(J.length<8)return null;let G=0,Q=0,N=J[0],H=J[0];for(let V of J){if(G+=X[V*3],Q+=X[V*3+2],X[V*3+1]>X[N*3+1])N=V;if(X[V*3+1]<X[H*3+1])H=V}G/=J.length,Q/=J.length;let W=[,,,,,,].fill(-1),Y=[,,,,,,].fill(-1);for(let V of J){if(V===N||V===H)continue;let D=X[V*3]-G,_=X[V*3+2]-Q,E=D*D+_*_,j=Math.floor((Math.atan2(_,D)/Math.PI+1)*3)%6;if(E>Y[j])Y[j]=E,W[j]=V}let M=W.filter((V)=>V>=0);if(M.length<3)return null;for(let V=0;V<M.length;V++){let D=M[V],_=M[(V+1)%M.length];U.push(N,D,_,H,_,D)}return U}function H6($,Z,X){let J=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],G=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],Q=[150,170,230,230,170,150],N=[0.5,0.75,0.5,0.6666666666666666],H=[],W=[],Y=[],M=[],V=[],D=[],_=[],E=[];for(let A of $){let O=0,L=Math.abs(Math.sin(A[0][0]*12.9898+A[0][1]*78.233)*43758.5453)%1;for(let z=0;z<A.length;z++){let[S,$1]=A[z],[a,t]=A[Math.max(0,z-1)],[r,v]=A[Math.min(A.length-1,z+1)],c=r-a,b=v-t,T=Math.hypot(c,b)||1;if(c/=T,b/=T,z)O+=Math.hypot(S-a,$1-t);let K1=b,e=-c,Q1=Z(S,$1),U1=N[0]+(N[1]-N[0])*Math.abs(O/4%2-1),I=H.length/3;if(J.forEach(([w,f],i)=>{H.push(S+K1*w,Q1+f,$1+e*w),W.push(Math.round(K1*G[i][0]*127),Math.round(G[i][1]*127),Math.round(e*G[i][0]*127)),Y.push(Math.round(U1*65535),Math.round((N[2]+(N[3]-N[2])*i/5)*65535)),M.push(2),V.push(0),D.push(Q[i]),_.push(6,L,1)}),z)for(let w=0;w<5;w++){let f=I-6+w,i=I+w;E.push(f,i,f+1,f+1,i,i+1)}}}let j=new u1.BufferGeometry;j.setAttribute("position",new u1.BufferAttribute(new Float32Array(H),3)),j.setAttribute("normal",new u1.BufferAttribute(new Int8Array(W),3,!0)),j.setAttribute("uv",new u1.BufferAttribute(new Uint16Array(Y),2,!0)),j.setAttribute("kind",new u1.BufferAttribute(new Uint8Array(M),1)),j.setAttribute("drop",new u1.BufferAttribute(new Uint8Array(V),1)),j.setAttribute("ao",new u1.BufferAttribute(new Uint8Array(D),1)),j.setAttribute("treeInfo",new u1.BufferAttribute(new Float32Array(_),3)),j.setIndex(new u1.BufferAttribute(new Uint32Array(E),1)),j.computeBoundingSphere();let F=new u1.Mesh(j,X);return F.renderOrder=X8,F.layers.enable(3),F}function H0($,Z,X,B,U,J,G=new Set,Q=[]){let N=new u1.Group;$.add(N);let H=new Set(w5.map(([J1,P])=>J1+","+P)),W=(J1)=>v5.some(([P,k,l])=>(J1[1]-P)**2+(J1[2]-k)**2<l*l),Y=[],M=[];Z.forEach((J1,P)=>{if(!H.has(J1[1]+","+J1[2])&&!W(J1)&&!G.has(J1))Y.push(J1),M.push(Number(U[P])||0)});let V=new Uint8Array(Y.length),D=new Uint8Array(Y.length),_=new u1.ShaderMaterial({uniforms:R8,vertexShader:m5,fragmentShader:c5,side:u1.DoubleSide,defines:{INSTANCED:1}}),E=new u1.ShaderMaterial({uniforms:R8,vertexShader:m5,fragmentShader:c5,side:u1.DoubleSide}),j=new u1.Object3D,F=new Map,A=new Map,O=!1,L,z=e8[V2().treeDetail]||e8[2],S=[],$1=!1,a=null,t=0,r=null,v=!1,c=()=>!V2().treeDetail;R8.treeClumps.value=c()?0:1;let b=new Set,T=0,K1=(J1)=>Math.abs(Math.round(J1[1]*7+J1[2]*13))%2,e=(J1)=>Math.abs(Math.sin(J1[1]*12.9898+J1[2]*78.233)*43758.5453)%1,Q1=(J1)=>{let[,P,k,l]=J1;return j.position.set(P,B(P,k),k),j.rotation.set(0,Math.abs(P*19+k*37)%6.28,0),j.scale.setScalar(l),j.updateMatrix(),j.matrix};function U1(J1){let P=M[J1];return P===1?5:P===2?7:P===3?4:P===4?2:P===5?9:0}let I=W8.then(()=>Promise.all([Q6("trees-species.bin.gz"),E2("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((J1)=>J1.ok?J1.json():null).catch(()=>null),$8(()=>w2("art/3d/tree-atlas.webp")),S8()])).then(([J1,P,k,l])=>{l.flipY=!1,l.anisotropy=4,l.generateMipmaps=!0,l.minFilter=u1.LinearMipmapLinearFilter,R8.treeAtlas.value=l,R8.treeBark.value=P.barkCells.map((M1)=>new u1.Vector4(...M1));let s=new Map;Z.forEach((M1,E1)=>s.set(M1,E1)),Y.forEach((M1,E1)=>{let G1=k?.species?.[s.get(M1)];V[E1]=G1===void 0?U1(E1):parseInt(G1,36),D[E1]=k?.paint?.[s.get(M1)]==="1"?16:0;let v1=k?.scale?.[s.get(M1)];if(v1)Y[E1]=[M1[0],M1[1],M1[2],v1]});let L1=new Map,k1=(M1)=>{if(!L1.has(M1))L1.set(M1,M6(J1,P,M1));return L1.get(M1)},A1=(M1,E1)=>{let G1=0,v1=0,l1=0,f1=M1.map((J2)=>{let s1=k1(B0[V[J2]]+(E1?"-farlow-":"-far-")+K1(Y[J2]));return G1+=s1.attributes.position.count,v1+=s1.index.count,s1.userData.coarse??=B6(s1)||Array.from(s1.index.array),l1+=s1.userData.coarse.length,s1}),q=new Float32Array(G1*3),g=new Int8Array(G1*3),p=new Uint16Array(G1*2),y=new Uint8Array(G1),m=new Uint8Array(G1),V1=new Uint8Array(G1),F1=new Float32Array(G1*3),D1=new Uint32Array(v1),S1=new Uint32Array(l1),q1=new Map,X1=0,O1=0,y1=0;M1.forEach((J2,s1)=>{let o=f1[s1],P1=o.attributes.position.count,R1=Q1(Y[J2]).elements,h1=o.attributes.position.array,Z2=o.attributes.normal.array,m1=V[J2],n1=e(Y[J2]);for(let t1=0,Q2=3*X1;t1<P1;t1++,Q2+=3){let l2=h1[3*t1],G2=h1[3*t1+1],r2=h1[3*t1+2];q[Q2]=R1[0]*l2+R1[4]*G2+R1[8]*r2+R1[12],q[Q2+1]=R1[1]*l2+R1[5]*G2+R1[9]*r2+R1[13],q[Q2+2]=R1[2]*l2+R1[6]*G2+R1[10]*r2+R1[14];let U2=Z2[3*t1],p2=Z2[3*t1+1],o1=Z2[3*t1+2],f2=R1[0]*U2+R1[4]*p2+R1[8]*o1,T2=R1[1]*U2+R1[5]*p2+R1[9]*o1,a2=R1[2]*U2+R1[6]*p2+R1[10]*o1,m2=127/(Math.hypot(f2,T2,a2)||1);g[Q2]=Math.round(f2*m2),g[Q2+1]=Math.round(T2*m2),g[Q2+2]=Math.round(a2*m2),F1[Q2]=m1,F1[Q2+1]=n1,F1[Q2+2]=1}p.set(o.attributes.uv.array,X1*2),y.set(o.attributes.kind.array,X1),m.set(o.attributes.drop.array,X1),V1.set(o.attributes.ao.array,X1);for(let t1=0;t1<o.index.count;t1++)D1[O1+t1]=o.index.array[t1]+X1;for(let t1 of o.userData.coarse)S1[y1++]=t1+X1;q1.set(J2,{start:X1,count:P1,template:o}),X1+=P1,O1+=o.index.count});let g1=new u1.BufferGeometry;g1.setAttribute("position",new u1.BufferAttribute(q,3)),g1.setAttribute("normal",new u1.BufferAttribute(g,3,!0)),g1.setAttribute("uv",new u1.BufferAttribute(p,2,!0)),g1.setAttribute("kind",new u1.BufferAttribute(y,1)),g1.setAttribute("drop",new u1.BufferAttribute(m,1)),g1.setAttribute("ao",new u1.BufferAttribute(V1,1)),g1.setAttribute("treeInfo",new u1.BufferAttribute(F1,3)),g1.setIndex(new u1.BufferAttribute(D1,1));let c1=new u1.Mesh(g1,E);c1.renderOrder=X8,c1.layers.enable(3),c1.userData.full=g1.index,c1.userData.coarse=new u1.BufferAttribute(S1,1),g1.computeBoundingSphere();for(let J2 of q1.values())J2.mesh=c1;return{mesh:c1,refs:q1}},Z1=()=>{let M1=new Map;return Y.forEach((E1,G1)=>{let v1=[Math.floor(E1[1]/u5),Math.floor(E1[2]/u5)].join("/");if(!M1.has(v1))M1.set(v1,[]);M1.get(v1).push(G1)}),[...M1.values()]},H1=(M1,E1)=>{for(let G1 of S)N.remove(G1),G1.geometry.dispose();S=[],F.clear(),$1=E1,a=null;for(let{mesh:G1,refs:v1}of M1){if(v)G1.geometry.setIndex(G1.userData.coarse);N.add(G1),S.push(G1);for(let[l1,f1]of v1)F.set(l1,f1)}for(let G1 of new Set([...b,...i]))w(G1,!1)};if(r=(M1,E1=!1)=>{let G1=++t,v1=Z1();if(!E1){H1(v1.map((q)=>A1(q,M1)),M1);return}let l1=[];a=M1;let f1=()=>{if(G1!==t){for(let q of l1)q.mesh.geometry.dispose();return}if(l1.push(A1(v1[l1.length],M1)),l1.length<v1.length){p5(f1);return}H1(l1,M1),X()};p5(f1)},r(c()),Q.length)N.add(H6(Q,B,E));for(let M1 of B0)for(let E1 of[0,1]){let G1=M1+"-near-"+E1,v1=k1(G1).clone();v1.setAttribute("treeInfo",new u1.InstancedBufferAttribute(new Float32Array(Math.max(e8[2].count,z.count)*3),3));let l1=new u1.InstancedMesh(v1,_,Math.max(e8[2].count,z.count));l1.renderOrder=X8,l1.layers.enable(3),l1.count=0,l1.frustumCulled=!1,N.add(l1),A.set(G1,l1)}if(O=!0,X(),J?.(),f)B1(f);if(L)_1(...L)}).catch((J1)=>console.warn("Trees",J1));function w(J1,P){let{mesh:k,start:l,count:s}=F.get(J1),L1=k.geometry.attributes.kind,k1=F.get(J1).kinds??=L1.array.slice(l,l+s);if(P)L1.array.set(k1,l);else L1.array.fill(9,l,l+s);L1.addUpdateRange(l,s),L1.needsUpdate=!0}let f=null,i=new Set,d=(J1)=>{let P=J1[1]-f.x,k=J1[2]-f.z,l=P*f.dx+k*f.dz;return l>-(f.back??f.r)&&l<f.length&&Math.abs(P*f.dz-k*f.dx)<f.r+3.4*J1[3]};function B1(J1){if(f=J1,!O)return;for(let P of i)if(!b.has(P))w(P,!0);if(i=new Set,f)Y.forEach((P,k)=>{if(d(P)){if(i.add(k),!b.has(k))w(k,!1)}});if(T=0,L)_1(...L);X()}function _1(J1,P,k=L?.[2]){if(L=[J1.clone(),P,k],!O)return;let l=z.flat?z.radius:Math.min(z.radius,P*1.1+26),s=k?Math.sin(k.azimuth):0,L1=k?Math.cos(k.azimuth):0,k1=k?Math.sin(k.pitch):1,A1=k?Math.cos(k.pitch):0,Z1=k&&!z.flat?(E1)=>{let G1=E1[1]-J1.x,v1=E1[2]-J1.z;return Math.hypot(G1*L1-v1*s,(G1*s+v1*L1)*k1-5.5*E1[3]*A1)}:(E1)=>Math.hypot(E1[1]-J1.x,E1[2]-J1.z),H1=P<=z.span*(b.size?1.15:1)?Y.map((E1,G1)=>[Z1(E1),G1]).filter(([E1,G1])=>E1<l&&!i.has(G1)).sort((E1,G1)=>E1[0]-G1[0]).slice(0,z.count):[],M1=new Set(H1.map(([,E1])=>E1));if(Math.abs(P-T)<T*0.12&&M1.size===b.size&&[...M1].every((E1)=>b.has(E1)))return;for(let E1 of b)if(!M1.has(E1))w(E1,!i.has(E1));for(let E1 of A.values())E1.count=0,E1.visible=!1;for(let[E1,G1]of H1){let v1=Y[G1],l1=A.get(B0[V[G1]]+"-near-"+K1(v1)),f1=l1.geometry.attributes.treeInfo;if(l1.count>=l1.instanceMatrix.count)continue;if(!b.has(G1))w(G1,!1);l1.visible=!0;let q=z.flat?0:u1.MathUtils.smoothstep(E1,l*0.35,l);f1.setXYZ(l1.count,V[G1]+D[G1],e(v1),z.detail*(1-0.7*q)),f1.needsUpdate=!0,l1.setMatrixAt(l1.count++,Q1(v1)),l1.instanceMatrix.needsUpdate=!0}b=M1,T=P,X()}return g2((J1,P)=>{z=e8[P.treeDetail]||e8[2],T=0,R8.treeClumps.value=P.treeDetail>0?1:0;let k=!P.treeDetail;if(r){if(k===$1)t++,a=null;else if(k!==a)r(k,!0)}if(L)_1(...L)}),{group:N,update:_1,loaded:I.then(()=>{},()=>{}),coarse(J1){if(J1===v)return;v=J1;for(let P of S)P.geometry.setIndex(J1?P.userData.coarse:P.userData.full)},cut(J1){if(J1!==f&&(J1||f))B1(J1)},season(J1,P){if(P!==void 0)R8.treeDay.value=P},renderShadow(J1,P,k){if(!O)return;let l=k.layers.mask,s=P.background,L1=J1.autoClear;R8.treeDepth.value=1,k.layers.set(3),P.background=null,J1.autoClear=!1,J1.render(P,k),R8.treeDepth.value=0,k.layers.mask=l,P.background=s,J1.autoClear=L1}}}var d5=()=>X2.tier!=="low",V6="2",k3=new Map;function W6($,Z){if(!k3.has($))k3.set($,E2($+"facade-layout.json"+l5(Z),{tries:3}).catch((X)=>{throw k3.delete($),X}));return k3.get($)}var l5=($)=>($?$+"&":"?")+"atlas="+V6;async function V0($,Z,X,B){let[U,...J]=await Promise.all([W6($,Z),...["colour","mask"].map((G)=>$8(()=>w2($+"facade-"+G+X+".webp"+l5(Z),{priority:B}),{tries:3}))]);for(let G of J)G.anisotropy=4;return{textures:J,layout:U}}var n5="orbit-worker.js?v=overview10";async function W0($,Z){let X=globalThis.campusWorkers?.pop()||null;if(!X&&typeof Worker==="function")X=new Worker(n5),X.onerror=(Y)=>{Y.preventDefault?.(),X.failed=!0};let B=await Z,U=B.geometryRevision?"?v="+encodeURIComponent(B.geometryRevision):"",J=$+"campus.bin.gz"+U,G=()=>E2(J,{read:"blob",options:{cache:"reload"},tries:3}),Q=i8($+"campus-first.bin.gz"),N=E2(Q||J,{read:"blob",fetcher:v2}).then((Y)=>({blob:Y}),(Y)=>({error:Y}));return{catalog:B,geometry:N,appearance:()=>V0($,U,"-preview").then((Y)=>({atlas:Y,full:!1}),()=>V0($,U,"").then((Y)=>({atlas:Y,full:!0}))).catch((Y)=>{return console.warn("Building appearance",$,Y),null}),revision:U,reload:G,full:Q?()=>E2(J,{read:"blob",tries:3}):null,worker:X}}function N6($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function N0($,Z,X,B,U,J,G,Q,N=()=>""){let{catalog:H,revision:W}=Z,Y=H.models,M=L5($,H,G,J,X),V=new Uint8Array(Y.length),D=new N1.DataTexture(V,Y.length,1,N1.RedFormat,N1.UnsignedByteType);D.needsUpdate=!0;let _=new N1.TextureLoader,E=()=>X2.tier==="low"?1:4,j=_.load("art/3d/materials-preview.webp",X);j.anisotropy=E();let F=new N1.DataTexture(Uint8Array.from(Y.flatMap((C)=>[s3[C.id]||0,Math.round(255*N6(N(C.id)))])),Y.length,1,N1.RGFormat);F.needsUpdate=!0;let A=!1,O={...J,...B5,...q5(Y,G),finishes:{value:F},masonry:{value:j},masonryReady:{value:0},palette:{value:j},paletteNormal:{value:j},paletteDetail:{value:0},visibility:{value:D},count:{value:Y.length},clipLo:{value:Array.from({length:8},()=>new N1.Vector3)},clipHi:{value:Array.from({length:8},()=>new N1.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},L=new Float32Array(Y.length*8);for(let[C,h]of Y.entries())L.set(h.bounds.slice(0,3),C*8),L.set(h.bounds.slice(3).map((u,I1)=>Math.max(0.01,u-h.bounds[I1])),C*8+4);let z=new N1.DataTexture(L,2,Y.length,N1.RGBAFormat,N1.FloatType);z.needsUpdate=!0,Object.assign(O,{boxTexture:{value:z},facadeCrisp:{value:d5()},faceColour:{value:j},faceMask:{value:j},faceReady:{value:0},faceRects:{value:j},faceGutter:{value:2},faceAtlas:{value:new N1.Vector2(1,1)}});let S=new Map;g2(()=>{O.facadeCrisp.value=d5(),S.clear(),j.anisotropy=E(),j.needsUpdate=!0,X()});function $1(C,h,u){if(Date.now()<(S.get(C)||0))return;S.set(C,1/0),w2(h,{priority:"low",flipY:!0}).then((I1)=>{if(m){I1.dispose();return}I1.anisotropy=E(),u(I1),X()},()=>S.set(C,Date.now()+30000))}let a=!1,t=0;function r({textures:[C,h],layout:u}){if(O.faceReady.value)O.faceColour.value.dispose(),O.faceMask.value.dispose();if(O.faceRects.value===j){let I1=new Map(u.ids.map((Y2,O2)=>[Y2,O2])),j1=new Float32Array(Y.length*20);for(let[Y2,O2]of Y.entries()){let r1=I1.get(O2.id);if(r1!==void 0)j1.set(u.rects.slice(r1*20,r1*20+20),Y2*20)}let e1=new N1.DataTexture(j1,5,Y.length,N1.RGBAFormat,N1.FloatType);e1.needsUpdate=!0,O.faceRects.value=e1,O.faceAtlas.value.set(...u.size),O.faceGutter.value=u.gutter}O.faceColour.value=C,O.faceMask.value=h,O.faceReady.value=1}function v(C,h=!1){let u=C?G.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(h)u.SOLID=1;return new N1.ShaderMaterial({side:N1.DoubleSide,uniforms:O,defines:u,vertexShader:`
        attribute vec4 tint; attribute float owner;
        uniform sampler2D visibility,finishes,boxTexture; varying float nearWeight; uniform float count; varying float finish,aboveBase,occupancy;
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
        ${H5}
        #ifdef FACADES
        ${S5}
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
        }`})}let c=v(!0),b=v(!1),T=v(!0,!0),K1=v(!1,!0);K0(b),K0(K1);let e=!1,Q1=!1,U1=null;function I(){if(Q1||m)return;Q1=!0;let C=new N1.BufferGeometry;C.setAttribute("position",new N1.Float32BufferAttribute(new Float32Array(9),3)),C.setAttribute("tint",new N1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),C.setAttribute("owner",new N1.Float32BufferAttribute(new Float32Array(3),1)),C.setAttribute("roofNormal",new N1.Int8BufferAttribute(new Int8Array(12),4,!0));let h=new N1.Group;h.add(new N1.Mesh(C,K1),new N1.Mesh(C,T));for(let u of h.children)u.frustumCulled=!1;E8(h,()=>{if(C.dispose(),m)return;e=!0,f(),X()})}let w=()=>new Set(S1.map((C)=>C.owner));function f(){if(!e)return;let C=w(),h=new Set;for(let u of n1.keys())h.add(u);for(let[u,I1]of k){let j1=!h.has(u)&&V[u]===255&&!C.has(u)?K1:b;if(I1.material!==j1){I1.material=j1;for(let e1 of I1.children)if(e1.material===b||e1.material===K1)e1.material=j1}}if(U1)for(let[u,I1]of P.entries()){let j1=U1[u],e1=!0;if(j1){for(let Y2 of j1)if(h.has(Y2)||C.has(Y2)){e1=!1;break}}I1.material=j1&&e1?T:c}if(X1)X1.material=!h.size&&!C.size?T:c}let i=new N1.BufferGeometry;i.setAttribute("position",new N1.Float32BufferAttribute(new Float32Array(9),3)),i.setAttribute("tint",new N1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),i.setAttribute("owner",new N1.Float32BufferAttribute(new Float32Array(3),1));let d=new N1.Mesh(i,c);d.frustumCulled=!1,$.add(d);let B1,_1=null,J1=0,P=[],k=new Map,l=new Map,s=new N1.Vector3,L1=new N1.Matrix4,k1=new N1.Frustum,A1=new N1.Frustum,Z1=new N1.Matrix4,H1=new N1.Vector3,M1=new N1.Vector2,E1=Y.map((C)=>new N1.Box3(new N1.Vector3(...C.bounds.slice(0,3)),new N1.Vector3(...C.bounds.slice(3)))),G1=E1.map((C)=>C.getSize(new N1.Vector3).length()),v1=new Map,l1=3,f1=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),q=new Set,g=[],p=[],y=new Set,m=!1,V1=!1,F1=new Float64Array(Y.length),D1=new Set,S1=[];for(let C=0;C<Y.length;C++){let h=Y[C],u=Math.floor(h.origin[0]/180)+","+Math.floor(h.origin[2]/180);if(!l.has(u))l.set(u,[]);l.get(u).push({index:C,origin:h.origin,count:h.count,offset:h.offset,retint:h.retint,bounds:h.bounds})}function q1(C,h){let u=new N1.BufferGeometry;if(u.setAttribute("position",new N1.BufferAttribute(C.position,3)),u.setAttribute("tint",new N1.BufferAttribute(C.tint,4,!0)),u.setAttribute("owner",new N1.BufferAttribute(C.owner,1)),C.roof)u.setAttribute("roofNormal",new N1.BufferAttribute(C.roof,4,!0));if(C.box&&C.box[0]<=C.box[3]){let j1=C.box;u.boundingBox=new N1.Box3(new N1.Vector3(j1[0],j1[1],j1[2]),new N1.Vector3(j1[3],j1[4],j1[5])),u.boundingSphere=u.boundingBox.getBoundingSphere(new N1.Sphere)}else z5(u,C.position);let I1=new N1.Mesh(u,h);if(I1.renderOrder=X8,h===c)I1.layers.enable(2),$.add(I1);else E8(I1,()=>{if(!I1.userData.gone)$.add(I1),X()});return I1}let X1=null,O1=!1;function y1(C,h,u){let I1=new N1.BufferGeometry;I1.setAttribute("position",new N1.BufferAttribute(C.position,3)),I1.setAttribute("tint",new N1.BufferAttribute(C.tint,4,!0)),I1.setAttribute("owner",new N1.BufferAttribute(C.owner,1));let j1=C.position;for(let[Y2,[O2,r1]]of h.entries()){let I2=new N1.BufferGeometry;for(let C2 of["position","tint","owner"])I2.setAttribute(C2,I1.getAttribute(C2));I2.setDrawRange(O2,r1);let S2=I2.boundingBox=new N1.Box3;if(u&&r1)S2.min.fromArray(u,Y2*6),S2.max.fromArray(u,Y2*6+3);else for(let C2=O2;C2<O2+r1;C2++)S2.expandByPoint(s.set(j1[C2*3],j1[C2*3+1],j1[C2*3+2]));I2.boundingSphere=S2.getBoundingSphere(new N1.Sphere);let R2=new N1.Mesh(I2,c);R2.renderOrder=X8,R2.layers.enable(2),$.add(R2),P.push(R2)}let e1=[...l.values()];if(e1.length===h.length)U1=e1.map((Y2)=>Y2.map((O2)=>O2.index));if(u){I1.boundingBox=new N1.Box3;for(let Y2 of P)I1.boundingBox.union(Y2.geometry.boundingBox);I1.boundingSphere=I1.boundingBox.getBoundingSphere(new N1.Sphere)}else I1.computeBoundingBox(),I1.computeBoundingSphere();X1=new N1.Mesh(I1,c),X1.renderOrder=X8,X1.visible=!1,$.add(X1);for(let Y2 of D1)o(Y2,!0);for(let Y2 of new Set(S1.map((O2)=>O2.owner)))R1(Y2)}let g1=new Map,c1=new Map;function J2(C=(h)=>Y[h].count){c1.clear();let h=0;for(let u of l.values())for(let I1 of u){let j1=C(I1.index);c1.set(I1.index,[h,j1*3]),h+=j1*3}}J2();function s1(C,h){let[u,I1]=c1.get(h);C.addUpdateRange(u*3,I1*3),C.needsUpdate=!0}function o(C,h){if(!X1)return;let u=X1.geometry.getAttribute("position"),I1=u.array,[j1,e1]=c1.get(C);if(h&&!g1.has(C)){if(!e1)return;g1.set(C,I1.slice(j1*3,(j1+e1)*3));for(let Y2=j1+1;Y2<j1+e1;Y2++)I1.copyWithin(Y2*3,j1*3,j1*3+3);s1(u,C)}else if(!h&&g1.has(C))I1.set(g1.get(C),j1*3),g1.delete(C),s1(u,C)}let P1=new Map;function R1(C){if(!X1)return;let h=X1.geometry.getAttribute("position"),u=h.array,I1=P1.get(C);if(I1)I1.idx.forEach((r1,I2)=>u.set(I1.keep.subarray(I2*3,I2*3+3),r1*3)),P1.delete(C);let j1=S1.filter((r1)=>r1.owner===C).map((r1)=>r1.box),e1=[],[Y2,O2]=c1.get(C);if(j1.length)for(let r1=Y2;r1<Y2+O2;r1+=3){let I2=(u[r1*3]+u[r1*3+3]+u[r1*3+6])/3,S2=(u[r1*3+1]+u[r1*3+4]+u[r1*3+7])/3,R2=(u[r1*3+2]+u[r1*3+5]+u[r1*3+8])/3;if(j1.some((C2)=>I2>C2[0]&&I2<C2[3]&&S2>C2[1]&&S2<C2[4]&&R2>C2[2]&&R2<C2[5]))e1.push(r1,r1+1,r1+2)}if(e1.length){let r1=new Float32Array(e1.length*3);e1.forEach((I2,S2)=>r1.set(u.subarray(I2*3,I2*3+3),S2*3));for(let I2=0;I2<e1.length;I2+=3){let S2=e1[I2]*3;for(let R2 of[e1[I2+1],e1[I2+2]])u.set(u.subarray(S2,S2+3),R2*3)}P1.set(C,{idx:e1,keep:r1})}s1(h,C)}let h1=new Set,Z2=0,m1=null,n1=new Map;function t1(C){Z2=0;for(let[h,u]of n1){let I1=Math.min(1,(C-u.start)/200);if(V[h]=Math.round(u.from+(u.to-u.from)*I1),I1===1){if(n1.delete(h),!u.to&&k.has(h))k.get(h).visible=!1}}if(D.needsUpdate=!0,f(),X(),n1.size)Z2=requestAnimationFrame(t1)}function Q2(C,h){let u=h?255:0;if(n1.get(C)?.to===u||!n1.has(C)&&V[C]===u)return;if(n1.set(C,{from:V[C],to:u,start:performance.now()}),f(),!Z2)Z2=requestAnimationFrame(t1)}function l2(){for(let C of h1){let h=k.get(C);if(h)h.visible=!G2.showing(C);let u=h||G2.showing(C)?255:0;Q2(C,u!==0)}X()}let G2=O5(Y,W,(C)=>q1(C,b),(C)=>{C.userData.gone=!0,$.remove(C),C.geometry.dispose()},l2);function r2(C){let h=k.get(C);if(!h)return;h.userData.gone=!0,$.remove(h),h.geometry.dispose();for(let u of h.children)u.geometry.dispose();k.delete(C),V[C]=0,D.needsUpdate=!0}function U2(){if(!Q()||!V1||m)return;while(q.size<l1){let C=(I1)=>!k.has(I1)&&!y.has(I1)&&!q.has(I1),h=g.find(C)??p.find(C);if(h===void 0)return;q.add(h);let u=Y[h];B1.postMessage({key:h,url:G+"models/"+u.file+".bin.gz"+W,roofs:!0,groups:[[{index:h,origin:u.origin,offset:0,count:u.detail,retint:u.retint}]]})}}function p2(C){if(m||V1)return;if(++J1>=3){console.error(G+"campus.bin.gz",C),U();return}Z.full=null,console.warn("Retrying overview",G,C),setTimeout(()=>{if(m)return;Z.reload().then((h)=>{_1={..._1,compressed:h},B1.postMessage(_1)},(h)=>{console.error(G+"campus.bin.gz",h),U()})},w3(J1))}function o1(){if(Z.worker?.failed)Z.worker.terminate();B1=Z.worker&&!Z.worker.failed?Z.worker:new Worker(n5),Z.worker=null,B1.onmessage=T2,B1.onerror=(C)=>{if(C.preventDefault?.(),B1.terminate(),m)return;if(++f2>=3){console.error("Geometry worker",G,C.message),U();return}setTimeout(()=>{if(m)return;if(o1(),q.clear(),!V1&&_1)B1.postMessage(_1);else U2();if(a2&&!m2)w8.then(B8)},w3(f2))}}let f2=0;function T2({data:C}){if(m)return;if(C.error){if(C.key==="base"){p2(C.error);return}if(C.key==="full"){D8(C.error);return}let h=C.key,u=(v1.get(h)||0)+1;if(v1.set(h,u),y.add(h),q.delete(h),u<3)setTimeout(()=>{y.delete(h),U2()},u*1200);U2();return}if(C.batch){if(C.key==="base")$.remove(d),i.dispose();if(C.key==="full"){K2(C);return}if(C.key==="base"&&C.counts)J2((h)=>C.counts[h]);if(C.key==="base"&&C.ranges)y1(C.batch,C.ranges,C.boxes);else if(C.key==="base"){let h=q1(C.batch,c);P.push(h)}else if(g.includes(C.key)||p.includes(C.key)){let h=g.includes(C.key),u=q1(C.batch,b);if(k.set(C.key,u),u.visible=h&&!G2.showing(C.key),h)Q2(C.key,!0);let I1=j5(Y[C.key],C.key,G);if(I1){let j1=new N1.Mesh(I1,b);j1.renderOrder=X8,u.add(j1)}f()}X()}if(C.done){if(C.key==="full")return;if(C.key==="base"){if(!V1)V1=!0,B(),I();if(Z.full&&!a2)a2=!0,w8.then(B8)}else q.delete(C.key);U2()}}let a2=!1,m2=!1,M8=0;function B8(){if(m)return;Z.full().then((C)=>{if(!m)B1.postMessage({key:"full",compressed:C,groups:[...l.values()],merged:!0})},D8)}function D8(C){if(m)return;if(++M8<3)setTimeout(B8,w3(M8));else console.warn("Full overview",G,C?.message||C)}function K2({batch:C,ranges:h,boxes:u}){if(m||!C||m2)return;m2=!0;for(let I1 of P)$.remove(I1),I1.geometry.dispose();if(P.length=0,X1)$.remove(X1),X1.geometry.dispose(),X1=null;g1.clear(),P1.clear(),J2(),y1(C,h,u),X1.visible=O1;for(let I1 of P)I1.visible=!O1;f(),X()}o1(),Z.geometry.then(({blob:C,error:h})=>{if(h){console.error("Overview geometry",G,h),U();return}_1={key:"base",compressed:C,groups:[...l.values()],merged:!0},B1.postMessage(_1)});let h8=E1.reduce((C,h)=>C.union(h),new N1.Box3),P8=null;function k8(){return P8??=Z.appearance().then((C)=>{if(!C||m)return;if(a){for(let h of C.atlas.textures)h.dispose();return}r(C.atlas),a=C.full,X()}),P8}Z.geometry=null;let u8=!1;function b2(){if(u8||!m1||m)return;u8=!0,queueMicrotask(()=>{if(u8=!1,!m)G3.update(...m1)})}let G3={inView(C){return C.updateMatrixWorld(),k1.setFromProjectionMatrix(L1.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse)),k1.intersectsBox(h8)},requestAppearance:k8,surfaces(){return X1?{position:X1.geometry.getAttribute("position").array,owner:X1.geometry.getAttribute("owner").array,models:Y}:null},setWide(C){if(O1=C,!X1||X1.visible===C)return;X1.visible=C;for(let h of P)h.visible=!C},shadowPass(C){if(!X1||O1)return;X1.visible=C;for(let h of P)h.visible=!C;if(C)X1.layers.enable(2);else X1.layers.disable(2)},update(C,h,u,I1){if(m1=[C,h,u,I1],L1.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),k1.setFromProjectionMatrix(L1),!P8&&k1.intersectsBox(h8))_3.then(k8);let j1=u/Math.max(1,h.clientHeight);if(V1&&j1<1.5)M(k1);if(s.copy(H1).project(C),H1.copy(C.position),Math.hypot(s.x,s.y)<2)M1.set(-s.x,-s.y);else M1.set(0,0);if(M1.lengthSq()>0.000001)M1.normalize();Z1.makeScale(0.5555555555555556,0.5555555555555556,1),Z1.elements[12]=-M1.x*0.35,Z1.elements[13]=-M1.y*0.35,A1.setFromProjectionMatrix(Z1.multiply(L1));let e1=[],Y2=[];for(let z1=0;z1<Y.length;z1++){let _2=Y[z1];if(D1.has(z1)||!A1.intersectsBox(E1[z1]))continue;let p8=G1[z1]*h.clientHeight/u,C8=h1.has(z1),U8=_2.id===I1;if(p8<(C8?41:62)&&!U8)continue;s.fromArray(_2.origin).project(C);let q8=Math.hypot(s.x,s.y);if(!k1.intersectsBox(E1[z1])){Y2.push([p8/(1+0.8*q8)*(1+0.6*Math.max(0,(s.x*M1.x+s.y*M1.y)/Math.max(q8,0.001))),z1]);continue}let Z8=p8*(C8?1.32:1)/(1+0.8*q8);e1.push([U8?1/0:Z8,z1])}e1.sort((z1,_2)=>_2[0]-z1[0]),Y2.sort((z1,_2)=>_2[0]-z1[0]);let{triangleBudget:O2,nearModels:r1,textureSize:I2}=V2(),S2=I2>=1024;g=[];let R2=0;if(f1)e1.length=Y2.length=0;for(let[,z1]of e1){if(g.length&&(R2+Y[z1].detail>O2||g.length>=r1))continue;g.push(z1),R2+=Y[z1].detail}p=[];let C2=0;for(let[,z1]of Y2){if(p.length>=r1/2||C2+Y[z1].detail>O2*0.5)break;p.push(z1),C2+=Y[z1].detail}let G8=new Set(g);if(h1=G8,S2&&V1&&(g.length||f1)&&j1<2&&!a&&Date.now()>=t)t=1/0,V3.then(()=>V0(G,W,"","low")).then((z1)=>{if(m)return;r(z1),a=!0,X()}).catch(()=>{t=Date.now()+30000});if(j1<0.5&&g.length)V3.then(()=>{let z1=M5();if(z1.albedo!=="materials-preview")$1(z1.albedo,"art/3d/"+z1.albedo+".webp",(_2)=>{O.palette.value=_2});if(z1.normal)$1(z1.normal,"art/3d/"+z1.normal+".webp",(_2)=>{O.paletteNormal.value=_2,O.paletteDetail.value=1})});if(j1<0.2&&g.some((z1)=>{return s.fromArray(Y[z1].origin).project(C),G1[z1]/j1>140&&(Y[z1].id===I1||Math.hypot(s.x,s.y)<1)})&&!O.masonryReady.value&&!A&&g.some((z1)=>s3[Y[z1].id]))A=!0,C3("campus-masonry").then((z1)=>{O.masonry.value=z1,O.masonryReady.value=1,X()}).catch(()=>{}).finally(()=>{A=!1});let X3=null,Y3=1/0;if(j1<0.125)for(let z1 of g){if(!Y[z1].parts)continue;s.fromArray(Y[z1].origin).project(C);let _2=Y[z1].id===I1?0:Math.hypot(s.x,s.y)*(G2.showing(z1)?0.8:1);if(_2<0.9&&_2<Y3)Y3=_2,X3=z1}G2.update(X3);let U3=performance.now(),I3=new Set(p);for(let z1 of g)F1[z1]=U3;let f3=[...k.keys()].filter((z1)=>!G8.has(z1)&&!n1.has(z1)).sort((z1,_2)=>I3.has(_2)-I3.has(z1)||F1[_2]-F1[z1]),Q3=0,y3=O2*(X2.tier==="low"?0.6:1);for(let z1 of f3)if((Q3+=Y[z1].detail)>y3)r2(z1);for(let[z1,_2]of k)Q2(z1,G8.has(z1)),_2.visible=(G8.has(z1)||V[z1]>0)&&!G2.showing(z1);U2()},inspect(C){let h=Y.findIndex((u)=>u.id===C);return{index:h,replaced:D1.has(h),mask:V[h],near:k.has(h),nearVisible:k.get(h)?.visible,parts:G2.showing(h),partMeshes:G2.meshes().length,desired:g.includes(h),ahead:p.includes(h),pending:[...q]}},streaming(){let C=(h)=>[...h].map((u)=>Y[u].id);return{desired:C(g),ahead:C(p),near:C(k.keys()),pending:C(q),failed:C(y),triangles:g.reduce((h,u)=>h+Y[u].detail,0),inView:Y.map((h,u)=>[h.id,A1.intersectsBox(E1[u]),k1.intersectsBox(E1[u]),Math.round(G1[u]*m1[1].clientHeight/m1[2]),h.detail,V[u],D1.has(u),h.file,h.bounds.map((I1)=>Math.round(I1))]).filter((h)=>h[2]).map((h)=>h.join("|"))}},replace(C,h){let u=Y.findIndex((I1)=>I1.id===C);if(u<0)return!1;if(h){if(D1.add(u),n1.delete(u),g=g.filter((I1)=>I1!==u),h1.delete(u),r2(u),V[u]=255,G2.showing(u)||G2.requested()===u)G2.update(null);o(u,!0)}else D1.delete(u),V[u]=0,o(u,!1);return D.needsUpdate=!0,f(),X(),b2(),!0},clip(C,h,u){let I1=Y.findIndex((j1)=>j1.id===C);if(I1<0)return!1;if(S1=S1.filter((j1)=>j1.owner!==I1||!h.includes(j1.box)),u)for(let j1 of h)S1.push({owner:I1,box:j1});if(S1.length>8)console.warn("Too many clip boxes",S1.length);return S1.slice(0,8).forEach((j1,e1)=>{O.clipLo.value[e1].fromArray(j1.box,0),O.clipHi.value[e1].fromArray(j1.box,3),O.clipOwner.value[e1]=j1.owner}),O.clipCount.value=Math.min(8,S1.length),R1(I1),f(),X(),!0},pick(C){let h=C.intersectObjects([...k.values()].filter((u)=>u.visible).concat(G2.meshes(),P),!1);for(let u of h){let I1=u.object.geometry.getAttribute("owner").getX(u.face.a);if((u.object.material===c||u.object.material===T)&&V[I1])continue;return{id:Y[I1].id,distance:u.distance}}}};return G3}function o5($,Z,X,B,U){let J=Math.ceil(2*B/1.5),G=Z-B,Q=X-B,N=new Float32Array(J*J).fill(-1e4),H=new Float32Array(J*J).fill(-1e4),W=new Float32Array(J*J).fill(1e4),Y=(V,D)=>[Math.floor((V-G)/1.5),Math.floor((D-Q)/1.5)],M=(V,D,_,E,j,F)=>{let[A,O]=Y(V,D),[L,z]=Y(_,E);for(let S=Math.max(0,O);S<=Math.min(J-1,z);S++)for(let $1=Math.max(0,A);$1<=Math.min(J-1,L);$1++){if(F&&!F(G+($1+0.5)*1.5,Q+(S+0.5)*1.5))continue;let a=S*J+$1;if(j>N[a])N[a]=j}};for(let{position:V,owner:D,models:_}of $.meshes){let E=new Uint8Array(_.length);_.forEach((j,F)=>{if(U.has(j.id))E[F]=1});for(let j=0;j+8<V.length;j+=9){let F=V[j],A=V[j+2],O=V[j+3],L=V[j+5],z=V[j+6],S=V[j+8],$1=Math.min(F,O,z),a=Math.max(F,O,z),t=Math.min(A,L,S),r=Math.max(A,L,S);if(a<G||$1>G+J*1.5||r<Q||t>Q+J*1.5)continue;if(E[D[j/3]])continue;let v=(O-F)*(S-A)-(z-F)*(L-A);if(Math.abs(v)<0.0001)continue;let c=Math.max(V[j+1],V[j+4],V[j+7]);if(a-$1<1.5&&r-t<1.5){M($1,t,a,r,c);continue}let b=Math.sign(v);M($1,t,a,r,c,(T,K1)=>b*((O-F)*(K1-A)-(T-F)*(L-A))>=-0.6&&b*((z-O)*(K1-L)-(T-O)*(S-L))>=-0.6&&b*((F-z)*(K1-S)-(T-z)*(A-S))>=-0.6)}}for(let{id:V,bounds:D}of $.boxes||[]){if(U.has(V))continue;let _=(D[3]-D[0])*0.08,E=(D[5]-D[2])*0.08;M(D[0]+_,D[2]+E,D[3]-_,D[5]-E,D[4])}for(let[V,D,_,E,j]of $.trees||[]){if(Math.abs(V-Z)>B+j||Math.abs(D-X)>B+j)continue;let[F,A]=Y(V-j,D-j),[O,L]=Y(V+j,D+j);for(let z=Math.max(0,A);z<=Math.min(J-1,L);z++)for(let S=Math.max(0,F);S<=Math.min(J-1,O);S++){let $1=G+(S+0.5)*1.5-V,a=Q+(z+0.5)*1.5-D;if($1*$1+a*a>j*j)continue;let t=z*J+S;H[t]=Math.max(H[t],_),W[t]=Math.min(W[t],E)}}return{n:J,x0:G,z0:Q,solid:N,crown:H,crownLow:W}}function $3($,Z,X,B,U=!0,J=null){let G=Math.PI/180,Q=Math.cos(B*G),N=[Math.sin(X*G)*Q,Math.sin(B*G),Math.cos(X*G)*Q],[H,W,Y,M,V,D]=Z,_=Math.max(1,V-W),E=[],j=(v,c,b,T,K1,e)=>{let Q1=v*N[0]+c*N[2];if(Q1<0.12)return;for(let U1=0;U1<5;U1++)for(let[I,w]of[[0,2],[0.3,1.2],[0.65,0.7]]){let f=(U1+0.5)/5,i=Math.min(1.5,_*0.3);E.push([b+(K1-b)*f+v*0.6,W+i+(_-i)*I*0.9,T+(e-T)*f+c*0.6,Q1*w])}};j(0,1,H,D,M,D),j(0,-1,H,Y,M,Y),j(1,0,M,Y,M,D),j(-1,0,H,Y,H,D);for(let v=0;v<3;v++)for(let c=0;c<3;c++)E.push([H+(M-H)*(v+0.5)/3,V+0.3,Y+(D-Y)*(c+0.5)/3,0.35]);if(J)for(let v of[-3,0,3])for(let c of[1.2,3.5,Math.min(_,8)]){let b=J[0]+N[2]*v+N[0]*0.8,T=J[1]-N[0]*v+N[2]*0.8;E.push([b,W+c,T,3])}let{n:F,x0:A,z0:O,solid:L,crown:z,crownLow:S}=$,$1=-1e4;for(let v=0;v<L.length;v++){if(L[v]>$1)$1=L[v];if(z[v]>$1)$1=z[v]}let a=1.0499999999999998/Math.max(0.2,Math.hypot(N[0],N[2])),t=0,r=0;for(let[v,c,b,T]of E){let K1=0;for(let e=a;;e+=a){let Q1=v+N[0]*e,U1=c+N[1]*e,I=b+N[2]*e;if(U1>$1)break;let w=Math.floor((Q1-A)/1.5),f=Math.floor((I-O)/1.5);if(w<0||f<0||w>=F||f>=F)break;let i=f*F+w;if(U1<L[i]+2){K1=1;break}if(U&&U1<z[i]&&U1>S[i]){if(K1+=0.3,K1>=1){K1=1;break}}}t+=K1*T,r+=T}return r?t/r:0}var g3=35,b3=20,D0=14,G0=24;function i5($,Z,X,B,{turn:U=!0,maxPitch:J=g3,turnLimit:G=45,trees:Q=!0,entrance:N=null}={}){let H=U?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((M)=>Math.abs(M)<=G):[0],W=[B];for(let M=Math.ceil((B+1)/5)*5;M<=J;M+=5)W.push(M);let Y={azimuth:X,pitch:B,hidden:$3($,Z,X,B,Q,N),cost:0};if(Y.cost=Y.hidden,Y.hidden<0.08)return Y;for(let M of H)for(let V of W){if(!M&&V===B)continue;let D=$3($,Z,X+M,V,Q,N),_=D+0.0045*Math.abs(M)+0.006*(V-B);if(_<Y.cost)Y={azimuth:X+M,pitch:V,hidden:D,cost:_}}return Y}function s5($,Z,X,{entrance:B=null,aspect:U=1,free:J=1,shift:G=0,low:Q=0.22,extent:N=0,least:H=22,wall:W=0,roof:Y=1,over:M=Y}={}){let V=Z*Math.PI/180,D=X*Math.PI/180,_=Math.sin(V),E=Math.cos(V),j=Math.cos(V),F=-Math.sin(V),A=($[0]+$[3])/2,O=($[2]+$[5])/2,L=($[3]-$[0])/2,z=($[5]-$[2])/2,S=A,$1=O;if(B)[S,$1]=B;else if(Math.max(L,z)>10.5){let B1=0.92*Math.min(Math.abs(_)>0.001?L/Math.abs(_):1e9,Math.abs(E)>0.001?z/Math.abs(E):1e9);S=A+_*B1,$1=O+E*B1}let a=0,t=0,r=0;for(let B1 of[$[0],$[3]])for(let _1 of[$[2],$[5]])for(let J1 of[$[1],$[4]]){let P=B1-S,k=_1-$1,l=P*j+k*F;a=Math.min(a,l),t=Math.max(t,l),r=Math.max(r,-(P*_+k*E)*Math.sin(D)+(J1-$[1])*Math.cos(D))}let c=1.08*Math.min(t-a,B?90:1e9)/Math.max(U,0.8),b=r/((0.47+Q)*J),T=N||Math.max(H,c,Math.min(b,1.5*Math.max(c,40)*Math.max(1,0.75/J))),K1=(W||$[4]-$[1])*Math.cos(D),e=Math.max(0,r-K1),Q1=G-Q*J,U1=(B1)=>Math.max(0,(0.5-Q1)*B1-K1)/B1,w=[((B1)=>Math.min(e/B1,U1(B1)))(T),U1(T)];if(w[0]>M){if(T=Math.max(H,Math.min(T,K1/Math.max(0.05,0.5-Q1-Y))),U1(T)>Y)Q1=Math.min(G+0.08,0.5-Y-K1/T)}let f=T*U,i=Math.max(-f/6,Math.min(f/6,(a+t)/2)),d=-Q1*T/Math.max(0.2,Math.sin(D));return{target:[S-_*d+j*i,$[1],$1-E*d+F*i],extent:T,entrance:[S,$1],width:t-a,roof:[...w,U1(T)]}}import*as W2 from"three";var r5={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},J3=48,z8=0.9,x3=1.12,D6=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],a5=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],G6=[0.25,0.2,0.06,0.24,0.28,0.1],U0={...T1,bikeExtras:{value:1},bikeScale:{value:0.05}},U6=`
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
}`,I6=`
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
}`;function A6(){let $=[],Z=[],X=[],B=[];function U(V,D,_,E,j,F,A){let O=[V,D,_,E];for(let L of[0,1,2,0,2,3])$.push(...O[L]),Z.push(...j),B.push(F),X.push(...A?A[L]:[0,0])}U([-z8,0,0],[z8,0,0],[z8,x3,0],[-z8,x3,0],[0,0,1],0,[[-z8,0],[z8,0],[z8,x3],[-z8,x3]]);let J=0.31,G=1.01;U([J-0.02,G,-0.28],[J+0.02,G,-0.28],[J+0.02,G,0.28],[J-0.02,G,0.28],[0,1,0],1),U([J+0.02,G-0.025,-0.28],[J+0.02,G-0.025,0.28],[J+0.02,G+0.005,0.28],[J+0.02,G+0.005,-0.28],[1,0,0],1),U([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let Q=0.47,N=0.79,H=0.8,W=0.99,Y=0.17;U([Q,H,-Y],[N,H,-Y],[N,W,-Y],[Q,W,-Y],[0,0,-1],3),U([N,H,Y],[Q,H,Y],[Q,W,Y],[N,W,Y],[0,0,1],3),U([N,H,-Y],[N,H,Y],[N,W,Y],[N,W,-Y],[1,0,0],3),U([Q,H,Y],[Q,H,-Y],[Q,W,-Y],[Q,W,Y],[-1,0,0],3),U([Q,H,-Y],[Q,H,Y],[N,H,Y],[N,H,-Y],[0,1,0],3);let M=new W2.InstancedBufferGeometry;return M.setAttribute("position",new W2.Float32BufferAttribute($,3)),M.setAttribute("normal",new W2.Float32BufferAttribute(Z,3)),M.setAttribute("uv",new W2.Float32BufferAttribute(X,2)),M.setAttribute("part",new W2.Float32BufferAttribute(B,1)),M}function E6($,Z){let X=[],B=[],U=[],J=[0.3,0.72,0.74],G=[0.17,0.55,0.47];for(let[N,H,W,Y,M,V]of $){let D=-Y,_=W,E=Z(N,H),A=(r,v,c)=>[N+W*r+D*v,E+c,H+Y*r+_*v],O=(r)=>2.3+0.55*Math.cos(Math.PI*r/V),L=(r,v,c,b)=>{let T=[v[0]-r[0],v[1]-r[1],v[2]-r[2]],K1=[c[0]-r[0],c[1]-r[1],c[2]-r[2]],e=[T[1]*K1[2]-T[2]*K1[1],T[2]*K1[0]-T[0]*K1[2],T[0]*K1[1]-T[1]*K1[0]],Q1=Math.hypot(...e)||1;if(e[1]<0)e.forEach((U1,I)=>e[I]=-e[I]);for(let U1 of[r,v,c])X.push(...U1),B.push(...b),U.push(e[0]/Q1,e[1]/Q1,e[2]/Q1)},z=(r,v,c,b,T)=>{L(r,v,c,T),L(r,c,b,T)},S=M/2,$1=6,a=[...Array(7)].map((r,v)=>-V/2+V*v/6);for(let r=0;r<6;r++){let[v,c]=[a[r],a[r+1]];z(A(-S,v,O(v)),A(S,v,O(v)),A(S,c,O(c)),A(-S,c,O(c)),J)}let t=Math.max(2,Math.round(M/3.6));for(let r=0;r<=t;r++){let v=-S+0.15+(M-0.3)*r/t;for(let c of[-1,1]){let b=c*(V/2-0.25);z(A(v-0.045,b,0),A(v+0.045,b,0),A(v+0.045,b,O(b)),A(v-0.045,b,O(b)),G),z(A(v,b-0.045,0),A(v,b+0.045,0),A(v,b+0.045,O(b)),A(v,b-0.045,O(b)),G)}for(let c=0;c<6;c++){let[b,T]=[a[c],a[c+1]];z(A(v-0.04,b,O(b)-0.12),A(v+0.04,b,O(b)-0.12),A(v+0.04,T,O(T)-0.12),A(v-0.04,T,O(T)-0.12),G)}}for(let r of[-1,1]){let v=r*(V/2-0.25);z(A(-S,v,O(v)-0.2),A(S,v,O(v)-0.2),A(S,v,O(v)-0.02),A(-S,v,O(v)-0.02),G)}}let Q=new W2.BufferGeometry;return Q.setAttribute("position",new W2.Float32BufferAttribute(X,3)),Q.setAttribute("color",new W2.Float32BufferAttribute(B,3)),Q.setAttribute("normal",new W2.Float32BufferAttribute(U,3)),Q.computeBoundingSphere(),Q}var F6=()=>new W2.ShaderMaterial({uniforms:T1,vertexColors:!0,side:W2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${k2}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function v3($){let Z=Math.sin($*12.9898)*43758.5453;return Z-Math.floor(Z)}function t5($,Z,X,B){let U=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",J=new W2.Group;J.name="street-life",$.add(J);let G=null,Q=!1,N=null,H=null,W=null,Y=null,M=!1,V=null,D="",_=()=>U?null:r5[X2.tier];function E(){if(Q||G||!_())return;Q=!0,fetch("art/environment/street-life.json").then((L)=>{if(!L.ok)throw Error("street-life");return L.json()}).then((L)=>{if(G=L,j(),V)O(...V)}).catch((L)=>{Q=!1,console.warn("Street life",L)})}function j(){let L=[],z=[],S=[],$1=[],a=[];for(let[b,T,K1,e,Q1,U1,I,w,f]of G.rows){let i=G6[U1]??0.25;for(let d=0;d<Q1;d++){let B1=v3(w*31.7+d*7.13+b*0.01);if(B1>I)continue;let _1=v3(B1*91.3+d),J1=v3(_1*57.1+w),P=b+K1*d*G.pitch+(J1-0.5)*0.08,k=T+e*d*G.pitch,l=f+(_1-0.5)*0.32+(J1<0.08?Math.PI:0),s=(_1-0.5)*0.24,L1=P+Math.cos(f)*s,k1=k+Math.sin(f)*s;L.push(L1),z.push(k1),S.push(X(L1,k1)),$1.push(l);let A1=v3(w*3.1+Math.floor(d/6)*17.7),Z1=A1<i,H1=Z1?D6[Math.floor(A1/i*3)%3]:a5[Math.floor(_1*a5.length*0.999)];a.push(Math.round(H1[0]*255),Math.round(H1[1]*255),Math.round(H1[2]*255),Z1||_1>0.62?255:0)}}N={px:Float32Array.from(L),pz:Float32Array.from(z),py:Float32Array.from(S),yaw:Float32Array.from($1),colour:Uint8Array.from(a),count:L.length},H=new Map;for(let b=0;b<N.count;b++){let T=Math.floor(N.px[b]/J3)+","+Math.floor(N.pz[b]/J3);if(!H.has(T))H.set(T,[]);H.get(T).push(b)}let t=A6(),r=r5.high.count,v=new W2.InstancedBufferAttribute(new Float32Array(r*4),4),c=new W2.InstancedBufferAttribute(new Uint8Array(r*4),4,!0);if(v.setUsage(W2.DynamicDrawUsage),c.setUsage(W2.DynamicDrawUsage),t.setAttribute("iPose",v),t.setAttribute("iColor",c),t.instanceCount=0,W=new W2.Mesh(t,new W2.ShaderMaterial({uniforms:U0,vertexShader:U6,fragmentShader:I6,side:W2.DoubleSide})),W.frustumCulled=!1,W.visible=!1,J.add(W),G.sheds.length)Y=new W2.Mesh(E6(G.sheds,X),F6()),Y.layers.enable(2),J.add(Y);A()}function F(L){if(!G||M===L)return;M=L;for(let z of G.hide)for(let S of Z)if(S.architecture?.replace(z,L))break}function A(){let L=_();if(Y)Y.visible=!!L;if(F(!!L),!L&&W)W.visible=!1;D="",B()}function O(L,z){V=[L.clone(),z];let S=_();if(!S){if(W?.visible)W.visible=!1,B();return}if(!G){E();return}let $1=z/Math.max(320,innerHeight);if(U0.bikeScale.value=$1,z>S.span||$1>0.12){if(W.visible)W.visible=!1,B();return}U0.bikeExtras.value=S.extras&&z<260?1:0;let a=z*1.35+20,t=a*0.2,r=[Math.round(L.x/t),Math.round(L.z/t),Math.round(Math.log2(z)*4),S.count].join("/");if(r===D){if(!W.visible)W.visible=!0,B();return}D=r;let v=[],c=Math.floor((L.x-a)/J3),b=Math.floor((L.x+a)/J3),T=Math.floor((L.z-a)/J3),K1=Math.floor((L.z+a)/J3);for(let w=c;w<=b;w++)for(let f=T;f<=K1;f++){let i=H.get(w+","+f);if(!i)continue;for(let d of i){let B1=Math.hypot(N.px[d]-L.x,N.pz[d]-L.z);if(B1<a)v.push(B1,d)}}let e=[];for(let w=0;w<v.length;w+=2)e.push(w);if(e.length>S.count)e=e.sort((w,f)=>v[w]-v[f]).slice(0,S.count);let Q1=W.geometry,U1=Q1.attributes.iPose,I=Q1.attributes.iColor;e.forEach((w,f)=>{let i=v[w+1];U1.array.set([N.px[i],N.py[i],N.pz[i],N.yaw[i]],f*4),I.array.set(N.colour.subarray(i*4,i*4+4),f*4)}),Q1.instanceCount=e.length,U1.clearUpdateRanges(),I.clearUpdateRanges(),U1.addUpdateRange(0,e.length*4),I.addUpdateRange(0,e.length*4),U1.needsUpdate=I.needsUpdate=!0,W.visible=e.length>0,B()}return g2(()=>{if(G)A();else E();if(V)O(...V)}),E(),{group:J,update:O,stats:()=>({loaded:!!G,bikes:N?.count||0,shown:W?.visible?W.geometry.instanceCount:0,sheds:G?.sheds.length||0})}}async function g9($,Z,X,B){let U=()=>$.isConnected,J=(K)=>$.querySelector("#"+K),G=J("orbit-status"),Q=J("view"),N=J("view")?.querySelector(".sky-wash"),H=J("orbit-canvas"),W=J("place"),Y=p1.MathUtils.clamp,M=p1.MathUtils.degToRad,V=p1.MathUtils.radToDeg,D={clientWidth:0,clientHeight:0};function _(){D.clientWidth=Q.clientWidth,D.clientHeight=Q.clientHeight}_();let E=new URLSearchParams(location.search).get("pixel")==="1",j=window.CAMPUS,F=new Map([...window.PKU_BUILDINGS,...j.landscapes,...j.places].map((K)=>[K.id,K])),A=new p1.Raycaster,O=new p1.Vector2,L;function z(K){X?.(!1,K)}let S=(K)=>$8(K,{tries:2,onRetry:(R,x)=>console.warn("Retrying map data",x,R?.message||R)}),$1=E2("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:v2}),a=[W0("art/3d/",$1),S(()=>r3()),E2("data/heritage-trees.json",{fetcher:v2}),E2("data/map-names.json",{fetcher:v2}),S(()=>r3("art/tsinghua/")),W0("art/tsinghua/",W3("catalog")),W3("places"),E2("art/environment/scene.json?v=20261203s",{fetcher:v2}),E2("art/environment/water-tiles.json",{fetcher:v2}),S(()=>G5())],t=0,[r,v,c,b,T,K1,e,Q1,U1,I]=await Promise.all(a.map((K)=>K.then((R)=>{return B?.(30+Math.round(36*++t/a.length),"正在载入地形与道路"),R})));Promise.all([r.geometry,K1.geometry]).then(n0);let w=r.catalog,f=K1.catalog,i=(K,R)=>K>=v.info.bounds[0]&&R>=v.info.bounds[1]&&K<=v.info.bounds[2]&&R<=v.info.bounds[3],d={...v,info:{...v.info,labels:[...v.info.labels,...T.info.labels]},height:(K,R)=>i(K,R)?v.height(K,R):T.height(K,R),set:(K,R)=>{v.set(K,R),T.set(K,R)}};for(let K of e)if(!F.has(K.id))F.set(K.id,{...K,campus:"thu"});for(let K of b){let R=F.get(K.id);F.set(K.id,{...R,...K,name:K.guide?K.name:R?.name||K.name,aliases:[...new Set([...K.aliases||[],K.name,R?.name].filter(Boolean))]})}X7(F),F.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let B1={...K7,...Z7(w)};w.models=w.models.filter((K)=>!B1[K.id]);for(let K of Object.keys(B1))F.delete(K);for(let[K,R]of[[w,v],[f,T]])for(let x of K.models){let Y1=R.info.offsets[x.id]??R.height(x.origin[0],x.origin[2]);x.origin[1]+=Y1,x.bounds[1]+=Y1,x.bounds[4]+=Y1}try{L=await $8(()=>new p1.WebGLRenderer({canvas:H,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(K){throw Object.assign(Error("WebGL initialization failed",{cause:K}),{code:"graphics"})}$7(L.getContext());let _1=E&&new URLSearchParams(location.search).get("bake")==="1";if(_1)for(let K of F8)Object.assign(V2(K),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(_1)Z3("high","override");L.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let J1=new p1.WebGLRenderTarget(1,1);i0((K)=>{let R=L.getRenderTarget();L.setRenderTarget(J1);try{return L.compileAsync(K,A1,k1)}finally{L.setRenderTarget(R)}});let P=I0({tier:X2.tier,deferClimb:!0,ceiling:X2.device?.mobile?"medium":"high"}),k=I0({tier:"high",slowMs:25}),l=!1,s=0,L1=!1,k1=new p1.Scene;k1.background=new p1.Color(15197654);let A1=new p1.OrthographicCamera(-100,100,100,-100,0.1,1e4),Z1=new J0(A1,H);function H1(K){Z1.mouseButtons.LEFT=K?p1.MOUSE.ROTATE:p1.MOUSE.PAN,Z1.mouseButtons.RIGHT=p1.MOUSE.ROTATE,J("pan-mode").setAttribute("aria-pressed",String(!K)),J("rotate-mode").setAttribute("aria-pressed",String(K));let R=E?"拖动平移":K?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",x=E?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";Q.setAttribute("aria-label",(E?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?x:R+"。滚轮缩放。")),$.querySelector(".hint").textContent=R+"　/　滚轮缩放　/　点击建筑定位"}J("pan-mode").onclick=()=>H1(!1),J("rotate-mode").onclick=()=>H1(!0),H1(!1),Z1.minPolarAngle=M(25),Z1.maxPolarAngle=M(70),Z1.screenSpacePanning=!1,Z1.enableDamping=!1,Z1.rotateSpeed=0.65,Z1.zoomSpeed=1.05,Z1.zoomToCursor=!0;let M1=new Map([...w.models,...f.models].map((K)=>[K.id,K]));for(let K of F.values()){let R=K.members?.map((x)=>M1.get(x)).filter(Boolean);if(R?.length)K.bounds=[0,1,2].map((x)=>Math.min(...R.map((Y1)=>Y1.bounds[x]))).concat([3,4,5].map((x)=>Math.max(...R.map((Y1)=>Y1.bounds[x]))))}for(let K of w.models)if(!F.has(K.id))F.set(K.id,{id:K.id,name:"未命名建筑 "+K.id.split("/").pop(),district:"未命名建筑"});let E1=new Intl.Collator("zh-CN",{numeric:!0}),G1=new Set(j.places.map((K)=>K.id)),v1=new Map;for(let K of[...F.values()].sort((R,x)=>E1.compare(R.name,x.name))){let R=G1.has(K.id)?"校园地标":K.district||"建筑";if(!v1.has(R)){let x=document.createElement("optgroup");x.label=R,v1.set(R,x)}v1.get(R).append(new Option(K.name,K.id))}if(v1.has("校园地标"))W.append(v1.get("校园地标"));for(let[K,R]of v1)if(K!=="校园地标")W.append(R);let l1=!1,f1=null,q=0,g,p,y="",m=!1,V1,F1,D1,S1,q1,X1,O1=J("place-card"),y1=(K,R)=>[39.992-R/111034.48,116.304+K/85403.82];function g1(K){let R=F.get(K),x=M1.get(K);if(x)return[x.origin[0],x.origin[2]];if(R?.bounds)return[(R.bounds[0]+R.bounds[3])/2,(R.bounds[2]+R.bounds[5])/2];if(R?.point)return R.point;let Y1=Z2.anchor(R);return[Y1.x,Y1.z]}function c1(K){let R=F.get(K);if(!R){O1.hidden=!0;return}let x=R.campus==="thu"||(R.district||"").startsWith("清华")?"清华大学":"北京大学",Y1=G1.has(R.id)?"校园地标":R.district||"建筑";J("place-kicker").textContent=Y1.includes("清华")||Y1.includes("北大")||Y1==="校园地标"?Y1+" · "+x:x+" · "+Y1,J("place-name").textContent=R.name;let W1=Q7(R.name,R.aliases),w1=R.heightNote?"高度 "+R.heightNote:W1.length?"又称 "+W1.join(" · "):"",C1=J("place-note");C1.textContent=w1,C1.hidden=!w1;let[M2,F2]=y1(...g1(K));O1.dataset.coords=M2.toFixed(5)+", "+F2.toFixed(5);let $2=J("place-copy");$2.lastChild.textContent="复制坐标",$2.title=O1.dataset.coords,O1.hidden=!1}function J2(K){if(K===y&&O1.hidden===!K)return;y=K,W.value=K,c1(K)}J("place-close").onclick=()=>{J2(""),B8(),o1(),clearTimeout(p),p=setTimeout(M8,100)},J("place-locate").onclick=()=>{if(y)j1(y)},J("place-sun").onclick=()=>{let K=J("env-button");if(K.getAttribute("aria-expanded")!=="true")K.click()},J("place-copy").onclick=async()=>{let K=J("place-copy"),R=K.lastChild;try{await navigator.clipboard.writeText(O1.dataset.coords),R.textContent="已复制"}catch{R.textContent=O1.dataset.coords}clearTimeout(K._reset),K._reset=setTimeout(()=>{R.textContent="复制坐标"},1800)},new ResizeObserver(()=>{$.style.setProperty("--place-card-h",(O1.hidden?0:O1.offsetHeight)+"px")}).observe(O1);let s1=new p1.Group;k1.add(s1);let o=f0(L),P1=H0(k1,[...v.info.trees,...T.info.trees,...Q1.extraTrees||[],...Q1.streetTrees||[],...Q1.avenueTrees||[]],o1,d.height,Q1.forms,()=>R1.invalidate(),X2.tier==="low"?new Set(Q1.streetTrees||[]):new Set,Q1.hedges||[]),R1=X5(k1,L,P1,Q1,d.height,o1,()=>{clearTimeout(p),p=setTimeout(M8,180)},J,U),h1={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(K)=>S1?.top(K)},Z2=I5(F,M1,G1,d,j1,J("pins"),H),m1=()=>200/A1.zoom,n1=g0(L,U1,o1),t1=J7({onLost(){if(delete H.dataset.ready,cancelAnimationFrame(q),q=0,n1.stop(),X2.source!=="override"){let K=F8.indexOf(X2.tier);if(K>0)Z3(F8[K-1],"recovery")}z("context")},onRestored(){delete H.dataset.ready,o.invalidate(),R1.invalidate(),o1()},onGiveUp:()=>z("graphics")});if(_1)window.__bake={look:(K,R,x)=>K2(new p1.Vector3(K,0,R),45,30,x),ready:()=>m&&Boolean(H.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:L,scene:k1,camera:A1,controls:Z1,env:R1,frames:o,drawScene:(K)=>Q2(K),render:()=>f2(),motion:(K)=>{T2=K}};for(let K of["input","change"])$.addEventListener(K,()=>o.invalidate(),!0);function Q2(K){let R=m1(),x=R>900,{farDetail:Y1}=V2(),W1=x&&(Y1===0||R>1500&&Y1<2),w1=!W1?1:Y1===0&&R>1500?4:2;v.merge(x,w1),T.merge(x,w1),P1.coarse(W1),D1?.setWide(x),X1?.setWide(x),V1?.setWide(x),F1?.setWide(x),R1.focus(Z1.target,A1);let C1=R>=350;if(C1)V1?.shadowPass(!0),F1?.shadowPass(!0);try{R1.renderShadow()}finally{if(C1)V1?.shadowPass(!1),F1?.shadowPass(!1)}L.render(k1,K)}function l2(){if(m&&l1&&U()&&!q)q=requestAnimationFrame(f2)}let G2=0,r2=[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")],U2=new Uint8Array(4096);function p2(){let K=L.getContext();if(!K||L.getRenderTarget())return;let R=H.getBoundingClientRect(),x=L.getPixelRatio();for(let Y1 of r2){let W1=Y1.getBoundingClientRect();if(!W1.width||W1.bottom<R.top||W1.top>R.bottom||W1.right<R.left||W1.left>R.right)continue;let w1=Math.min(32,Math.max(1,Math.round(W1.width*x))),C1=Math.min(32,Math.max(1,Math.round(W1.height*x))),M2=Math.round((W1.left-R.left+W1.width/2)*x-w1/2),F2=Math.round((R.bottom-W1.bottom+W1.height/2)*x-C1/2);try{K.readPixels(Math.max(0,M2),Math.max(0,F2),w1,C1,K.RGBA,K.UNSIGNED_BYTE,U2)}catch{return}let $2=0,a1=0,i1=0;for(let h2=0;h2<w1*C1*4;h2+=16){let H8=(U2[h2]*0.299+U2[h2+1]*0.587+U2[h2+2]*0.114)/255;$2+=H8,a1+=H8*H8,i1++}let y2=$2/i1,z2=Math.sqrt(Math.max(0,a1/i1-y2*y2)),q2=y2<0.64&&(y2>0.1||z2>0.06);if(window.__orbit)(window.__orbit.chrome??={})[Y1.className.split(" ")[0]]={mean:+y2.toFixed(3),sd:+z2.toFixed(3),dense:q2};if(Y1.dataset.backdrop==="dense"!==q2)if(q2)Y1.dataset.backdrop="dense";else delete Y1.dataset.backdrop}}function o1(){o.invalidate(),l2()}function f2(){if(q=0,!U())return;if(!t1.canDraw(L.getContext()))return;let K=v.thematic,R=V2(),x=o.capture(A1,($2)=>{d.set("waterMask",!0),T1.envHeightMask.value=1;try{Q2($2)}finally{d.set("waterMask",!1),T1.envHeightMask.value=0}},T2&&!E?R.motionScale:1,R.msaa),Y1=performance.now();if(T2&&L1&&X2.source!=="override"){let $2=Y1-s;if(!X2.lean&&V2().surfaceDetail&&k.record($2)!=="high")y8(!0),k.reset("high"),P.reset(X2.tier);else{let a1=P.record($2);if(a1!==X2.tier)if(F8.indexOf(a1)>F8.indexOf(X2.tier)&&X2.lean)y8(!1),P.reset(X2.tier);else y8(!1),k.reset("high"),Z3(a1,"auto")}}s=Y1,L1=x.drawn;let W1=m&&!_1&&X2.tier!=="low"&&K.envPhysical.value&&K.water.value&&K.envIce.value<0.5&&m1()<850&&n1.eligible(A1)?1-p1.MathUtils.smoothstep(m1(),600,850):0;if(n1.present(A1,x,W1),h1.center=Z1.target,Z2.render(A1,Q,m1(),y,h1),!T2&&Y1-G2>280)G2=Y1,p2();if(!H.dataset.ready)H.dataset.ready="true",G.textContent="",X?.(!0),o0();if(h1.coordinates){let{x:$2,z:a1}=Z1.target,[i1,y2,z2,q2]=T.info.bounds,h2=$2>=i1&&$2<=z2&&a1>=y2&&a1<=q2;J("ground-readout").textContent=(116.304+$2/85403.82).toFixed(5)+"° E　"+(39.992-a1/111034.48).toFixed(5)+"° N"+(h2?"　地形约 "+(d.height($2,a1)+d.info.datum).toFixed(1)+" m":"")}let w1=V(Z1.getAzimuthalAngle()),C1=90-V(Z1.getPolarAngle()),M2=V(Math.atan2(Math.sin(M(w1)),Math.sin(M(C1))*Math.cos(M(w1))));J("north").style.transform="rotate("+M2+"deg)";{let $2=J("angle"),a1=Math.round(C1)+"°";if($2.value!==a1)$2.value=a1,$2.setAttribute("aria-label","俯角 "+a1),$2.title="俯角 "+a1+"（视线与地面的夹角）"}let F2=E?"":(0.12+0.88*p1.MathUtils.smoothstep(m1(),220,1500)).toFixed(2);if(N&&N.style.opacity!==F2)N.style.opacity=F2;H.dataset.azimuth=w1.toFixed(2),H.dataset.pitch=C1.toFixed(2),H.dataset.span=m1().toFixed(2)}let T2=!1,a2;function m2(){if(!m||!l1||!U()||g)return;g=setTimeout(()=>{if(g=0,!U())return;A1.updateMatrixWorld();let K=m1()/Math.max(1,D.clientHeight),R=(D.clientWidth+D.clientHeight)*K;for(let x of[v,T])x.detail(K,Z1.target,R);D1?.detail(K),V1?.update(A1,D,m1(),y),F1?.update(A1,D,m1(),y),S1?.update(A1,D,m1()),P1.update(Z1.target,m1(),{azimuth:Z1.getAzimuthalAngle(),pitch:Math.PI/2-Z1.getPolarAngle()}),q1?.update(Z1.target,m1())},T2?150:85)}function M8(){if(!U())return;let K=new URLSearchParams;if(R1.write(K),y)K.set("place",y);if(X2.source==="override")K.set("quality",X2.tier);K.set("at",[Z1.target.x,Z1.target.y,Z1.target.z].map((x)=>x.toFixed(1)).join(",")),K.set("orbit",[V(Z1.getAzimuthalAngle()),90-V(Z1.getPolarAngle()),m1()].map((x)=>x.toFixed(1)).join(",")),history.replaceState(null,"","#"+K),Z?.();let R=J("pixel-link");if(R.setAttribute("data-camera-link",""),R.href="index.html?pixel=1#"+K,J("atlas-link").href="pixel.html#"+K,E)$.querySelector("nav [data-resume=orbit]").href="index.html#"+K}function B8(){if(f1)f1=null,P1.cut(null)}function D8(){if(f1&&(y!==f1.id||m1()>320||Math.hypot(Z1.target.x-f1.tx,Z1.target.z-f1.tz)>45))B8();v0(A1,Z1,T.info.bounds),l2(),m2(),clearTimeout(p),p=setTimeout(M8,220)}Z1.addEventListener("change",D8);function K2(K,R,x,Y1,W1=20){Z1.maxPolarAngle=M(90-W1);let w1=M(E?45:R),C1=M(E?30:Y(x,W1,65)),M2=3600;Z1.target.copy(K),A1.position.set(K.x+M2*Math.sin(w1)*Math.cos(C1),K.y+M2*Math.sin(C1),K.z+M2*Math.cos(w1)*Math.cos(C1)),A1.zoom=Y(200/Y1,Z1.minZoom,Z1.maxZoom),A1.updateProjectionMatrix(),Z1.update(),D8()}let h8=new p1.Vector2;function P8(){if(!U())return;let{clientWidth:K,clientHeight:R}=D,x=K/R;A1.left=-100*x,A1.right=100*x,A1.top=100,A1.bottom=-100,Z1.minZoom=200/Math.max(5700,6000/x),Z1.maxZoom=50;let Y1=V2(),W1=E?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,Y1.maxDpr,Math.sqrt(Y1.pixelBudget/(K*R)));H.style.imageRendering=E?"pixelated":"auto";let w1=L.getSize(h8);if(L.getPixelRatio()!==W1||w1.x!==K||w1.y!==R)L.setPixelRatio(W1),L.setSize(K,R,!1);o.invalidate(),A1.updateProjectionMatrix(),D8()}Z1.addEventListener("start",()=>{if(clearTimeout(a2),T2)return;T2=!0,$.classList.add("manipulating"),S1?.motion(!0)}),Z1.addEventListener("end",()=>{clearTimeout(a2),a2=setTimeout(()=>{if(T2=!1,$.classList.remove("manipulating"),L1=!1,S1?.motion(!1),X2.lean&&!l)y8(!1),k.reset("high");if(X2.source!=="override"){let K=P.settle();if(F8.indexOf(K)>F8.indexOf(X2.tier))y8(!1),k.reset("high"),Z3(K,"auto")}if(!U())return;if(V2().motionScale<1)o.invalidate();m2(),l2()},360)});let k8=null,u8=null,b2=null,G3=()=>{return k8??=[...v.info.trees,...T.info.trees,...Q1.extraTrees||[],...Q1.streetTrees||[],...Q1.avenueTrees||[]].map(([,K,R,x])=>{let Y1=d.height(K,R);return[K,R,Y1+8.3*x,Y1+2.6*x,3.4*x]}),u8??=f8.flatMap((K)=>K.replaces.map((R)=>M1.get(R)).filter(Boolean).map((R)=>({id:R.id,bounds:R.bounds}))),{boxes:u8,trees:k8}},C=null,h=null;function u(K){if(C)return C[K]||null;h??=E2("data/building-fronts.json").then((R)=>{if(C=R,b2&&y===b2.id&&b2.view?.equals(A1.position)&&A1.zoom===b2.zoom)j1(b2.id)},()=>{C={}});return}function I1(K,R,x){if(!R||Q.clientWidth>=Q.clientHeight)return{};if(K)return K.roof?{roof:K.roof,over:0,...K.near?{least:K.near}:{}}:{};return x<=G0+1?{roof:0.25,over:0.2}:{}}function j1(K){if(K==="thu/avenue"){G8("avenue");return}let R=F.get(K),x=R?.bounds?R.members.map((c2)=>M1.get(c2)).filter(Boolean):null,Y1=M1.get(K)||(x?{bounds:R.bounds}:null);if(!R)return;J2(K),b2=null,B8();let W1=f8.find((c2)=>c2.place===K&&c2.at),w1,C1;if(Y1)C1=Y1.bounds,w1=x?new p1.Vector3((C1[0]+C1[3])/2,C1[1],(C1[2]+C1[5])/2):new p1.Vector3(...Y1.origin);else if(W1){let[c2,K8]=W1.at,I8=d.height(c2,K8),o2=W1.radius;w1=new p1.Vector3(c2,I8+1,K8),C1=[c2-o2*0.7,I8,K8-o2*0.7,c2+o2*0.7,I8+Math.max(3,Math.min(10,o2*0.6)),K8+o2*0.7]}else w1=Z2.anchor(R),C1=[w1.x-3,w1.y-0.5,w1.z-3,w1.x+3,w1.y+3,w1.z+3];let M2=Math.max(0.95,Q.clientWidth/Q.clientHeight),F2=Math.hypot(C1[3]-C1[0],C1[5]-C1[2]),$2=C1[4]-C1[1],a1=Math.max(22,1.24*F2/M2,1.2*(F2*0.48+$2*0.85));if(!Y1&&!W1)a1=K==="relation/21716245"?320:135;let i1=M0(K)||(x?.length?M0(x[0].id):null);if(i1?.phone&&Q.clientWidth<Q.clientHeight)i1={...i1,...i1.phone};let y2=!i1&&Y1&&!x?u(K):null,z2=i1?i1.azimuth:y2?y2[2]:Y1||W1?0:V(Z1.getAzimuthalAngle()),q2=i1?i1.tilt:Y1||W1?G0:Math.min(45,90-V(Z1.getPolarAngle())),h2=i1?.look||i1?.front||(y2?y2.slice(0,2):null);if(i1)a1=Math.max(a1,30);if(i1?.extent)a1=i1.extent;let H8=w1;if((Y1||W1)&&!E){let c2=[V1?.surfaces(),F1?.surfaces()].filter(Boolean);b2=c2.length<2||y2===void 0?{id:K}:null;let K8=o5({meshes:c2,...G3()},(C1[0]+C1[3])/2,(C1[2]+C1[5])/2,Math.min(260,Math.max(90,a1*1.6)),new Set([K,...(x||[]).map((A8)=>A8.id)])),I8=!!(i1||y2);if(!I8&&Y1)z2=(C1[3]-C1[0]>=C1[5]-C1[2]?[0,180]:[-90,90]).map((V8)=>[V8,$3(K8,C1,V8,q2,!1)+(V8===0||V8===-90?0:0.04)]).sort((V8,o8)=>V8[1]-o8[1])[0][0];let o2=i1?.tilt<b3,L8=o2?{azimuth:z2,pitch:Math.max(D0,q2)}:i5(K8,C1,z2,Y(q2,b3,g3),{turn:!0,maxPitch:g3,turnLimit:i1?30:I8?45:90,trees:!I8,entrance:h2});if(Math.abs(L8.azimuth-z2)>20)h2=null;z2=L8.azimuth,q2=L8.pitch;let t2=I2(),x2=s5(C1,z2,q2,{entrance:h2,aspect:Q.clientWidth/Q.clientHeight,free:t2.free,shift:(t2.bottom-t2.top)/2/t2.height,extent:i1?.extent||0,least:i1?30:22,low:i1?.low,wall:i1?.wall,...I1(i1,Y1&&!x,q2)});if(window.__orbit)window.__orbit.focus={id:K,azimuth:z2,pitch:q2,...x2};a1=x2.extent,H8=new p1.Vector3(...x2.target);let n8=i1?.look?i1.front:x2.entrance;h1.focusPin=i1?.front?{id:K,pt:new p1.Vector3(n8[0],C1[4]+1.3,n8[1])}:null;let H3=$3(K8,C1,z2,q2,!0,x2.entrance);if(o2||H3-$3(K8,C1,z2,q2,!1,x2.entrance)>0.05){let A8=M(z2);f1={id:K,x:x2.entrance[0],z:x2.entrance[1],dx:Math.sin(A8),dz:Math.cos(A8),r:o2?Y(0.45*x2.extent*Q.clientWidth/Q.clientHeight,4,40):Y(0.3*x2.width,4,14),tx:x2.target[0],tz:x2.target[2],...o2?{back:6}:{},length:Y((o2?20:16)/Math.tan(M(q2)),25,o2?80:60)},P1.cut(f1)}}if(K2(H8,z2,q2,a1,Math.min(b3,q2)),b2)b2.view=A1.position.clone(),b2.zoom=A1.zoom}let e1=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],Y2=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],O2=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],r1=()=>Q.clientWidth<Q.clientHeight||Q.clientHeight<600;function I2(){let K=Q.getBoundingClientRect(),R=0,x=0;for(let Y1 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let W1=Y1.getBoundingClientRect();if(!W1.height||W1.bottom<K.top||W1.top>K.bottom)continue;if((W1.top+W1.bottom)/2-K.top<K.height/2){if(!Y1.matches(".location")||r1()&&W1.width>0.35*K.width)R=Math.max(R,W1.bottom-K.top)}else x=Math.max(x,K.bottom-W1.top)}if(!O1.hidden){let Y1=O1.getBoundingClientRect(),W1=parseFloat(getComputedStyle(O1).translate.split(" ")[1])||0;if(Y1.height&&Y1.width>0.5*K.width)x=Math.max(x,K.bottom-(Y1.top-W1)+10)}return{height:K.height,top:R,bottom:x,free:Y((K.height-R-x)/K.height,0.45,1)}}function S2(K,{pitch:R,from:x,to:Y1,prefer:W1,side:w1,cost:C1,depth:M2=1.06}){let F2=Q.clientWidth/Q.clientHeight,$2=M(R),a1=null,{height:i1,top:y2,bottom:z2,free:q2}=I2();for(let L8=x;L8<=Y1;L8+=5){let t2=M(L8),x2=[Math.sin(t2)*Math.cos($2),Math.sin($2),Math.cos(t2)*Math.cos($2)],n8=[Math.cos(t2),-Math.sin(t2)],H3=[x2[1]*-Math.sin(t2),x2[2]*Math.cos(t2)-x2[0]*-Math.sin(t2),-x2[1]*Math.cos(t2)],A8=1/0,V8=-1/0,o8=1/0,E3=-1/0;for(let[R0,C0]of K){let q0=R0*n8[0]+C0*n8[1],T0=R0*H3[0]+C0*H3[2];A8=Math.min(A8,q0),V8=Math.max(V8,q0),o8=Math.min(o8,T0),E3=Math.max(E3,T0)}let L0=Math.max((E3-o8)*M2/q2,(V8-A8)*w1/F2),O0=L0*(1+C1*Math.abs(L8-W1));if(!a1||O0<a1.cost)a1={a:L8,cost:O0,extent:L0,cx:(A8+V8)/2,cy:(o8+E3)/2,xs:n8,up:H3}}let{xs:h2,up:H8,cx:c2}=a1,K8=a1.cy+(y2-z2)/2/i1*a1.extent,I8=h2[0]*H8[2]-h2[1]*H8[0],o2=new p1.Vector3((c2*H8[2]-h2[1]*K8)/I8,0,(h2[0]*K8-c2*H8[0])/I8);K2(o2,a1.a,R,a1.extent)}function R2(){if(J2(""),r1()){S2([...Y2,...O2],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let K=Q.clientWidth/Q.clientHeight;S2(e1,{pitch:59,from:-40,to:50,prefer:10,side:K<1?1.1:1.04,cost:K<1?0.001:0.003})}function C2(){let K=new URLSearchParams(location.hash.slice(1)),R=B1[K.get("place")]||K.get("place"),x=e5(location.hash);if(x)Z3(x,"override"),X2.source="override",P.reset(x);if(K.get("detail")==="lean"||K.get("detail")==="full")l=!0,y8(K.get("detail")==="lean");R1.restore(K);let Y1=K.get("at")?.split(",").map(Number),W1=K.get("orbit")?.split(",").map(Number);if(Y1?.length===3&&W1?.length===3&&[...Y1,...W1].every(Number.isFinite)&&W1[2]>0){J2(F.has(R)?R:""),K2(new p1.Vector3(Y(Y1[0],T.info.bounds[0],T.info.bounds[2]),Y(Y1[1],-10,100),Y(Y1[2],T.info.bounds[1],T.info.bounds[3])),W1[0],W1[1],W1[2],Y(W1[1],D0,20));return}if(K.get("view")==="avenue"){G8("avenue");return}if(K.get("view")==="thu"){G8("thu");return}if(K.get("view")==="pku"){G8("pku");return}if(K.get("view")==="all"){R2();return}if(F.has(R)){j1(R);return}R2()}function G8(K){if(J2(""),K==="all"){R2();return}if(K==="avenue"){K2(new p1.Vector3(575,0,-950),0,64,Math.max(3470,850*Q.clientHeight/Q.clientWidth));return}if(r1()){if(K==="thu")S2(O2,{pitch:55,from:-25,to:25,prefer:10,side:1.06,cost:0.002});else S2(Y2,{pitch:55,from:-10,to:40,prefer:20,side:1.1,cost:0.002});return}if(K==="thu")K2(new p1.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*Q.clientHeight/Q.clientWidth));else K2(new p1.Vector3(-130,0,0),38,53,Math.max(1680,2540*Q.clientHeight/Q.clientWidth))}J("campus-view").onchange=(K)=>{G8(K.target.value),K.target.value=""},v.onChange(o1),T.onChange(o1),k1.add(v.mesh,T.mesh);let K3=0;function X3(){if(K3++,B?.(K3===2?96:85,K3===2?"正在绘制首帧":"正在组装校园建筑"),K3===2){if(R1.invalidate(),m=!0,b2&&y===b2.id&&b2.view?.equals(A1.position)&&A1.zoom===b2.zoom)j1(b2.id)}m2(),o1()}if(V1=N0(s1,r,o1,X3,z,v.thematic,"art/3d/",U,(K)=>F.get(K)?.name),F1=N0(s1,K1,o1,X3,z,T.thematic,"art/tsinghua/",U,(K)=>F.get(K)?.name),S1=h5(s1,[{campus:"pku",models:w.models,architecture:V1},{campus:"thu",models:f.models,architecture:F1}],d.height,o1,()=>R1.invalidate()),q1=t5(k1,[{campus:"pku",architecture:V1},{campus:"thu",architecture:F1}],d.height,o1),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:V1,thuArchitecture:F1,landmarks:S1,streetLife:q1,scene:k1,camera:A1};D1=U5(k1,v,o1,d.height,I);let Y3=a0();X1=t0(k1,T,Y3,o1),Promise.allSettled([I.heavy,Y3,P1.loaded]).then(l0);let U3,I3=new Promise((K)=>{U3=K});Promise.all([_3,I3]).then(()=>{let K=[V1,F1].filter((R)=>R.inView(A1)).map((R)=>R.requestAppearance());return Promise.allSettled(K)}).then(c0),B?.(74,"正在组装校园建筑");{let K=new p1.WebGLRenderTarget(1,1);L.setRenderTarget(K),L.compileAsync(k1,A1).catch(()=>{}).finally(()=>K.dispose()),L.setRenderTarget(null)}let f3=J("zone-legend"),Q3=J("zone-list"),y3=[[v,D1.data.districts],[T,T.info.districts]].flatMap(([K,R])=>R.map((x,Y1)=>{let W1=[1,3,5].map((C1)=>parseInt(x.color.slice(C1,C1+2),16)/255);K.thematic.zoneColors.value[Y1].set(...W1);let w1=document.createElement("button");return w1.type="button",w1.textContent=x.name,w1.style.setProperty("--zone",x.color),Q3.append(w1),w1.setAttribute("aria-pressed","false"),w1.onclick=()=>{Q3.querySelectorAll("button").forEach((i1)=>i1.setAttribute("aria-pressed",String(i1===w1))),v.set("activeZone",-1),T.set("activeZone",-1),K.set("activeZone",Y1+1),J2("");let[C1,M2,F2,$2]=x.bounds,a1=new p1.Vector3((C1+F2)/2,d.height(...x.center),(M2+$2)/2);K2(a1,0,64,Math.max((F2-C1)*Q.clientHeight/Q.clientWidth,$2-M2)*1.28+35)},{name:x.name,pt:new p1.Vector3(x.center[0],d.height(...x.center)+2,x.center[1])}}));function z1(){d.set("activeZone",0),Q3.querySelectorAll("button").forEach((K)=>K.setAttribute("aria-pressed","false")),R2()}J("drive-arrows").onchange=(K)=>{D1.guide.visible=K.target.checked,X1.guide.visible=K.target.checked,o1()},J("zone-all").onclick=z1,J("districts").onchange=(K)=>{let R=K.target.checked;if(f3.hidden=!R,d.set("districtView",R),h1.zones=R?y3:null,R)z1();c8(),o1()};let _2=new p1.BufferGeometry,p8=[];for(let[K,R]of c.points)p8.push(K,d.height(K,R)+0.15,R);_2.setAttribute("position",new p1.Float32BufferAttribute(p8,3));let C8=new p1.Points(_2,new p1.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));C8.visible=!1,C8.renderOrder=3,k1.add(C8),new ResizeObserver(()=>{_(),P8()}).observe(Q),g2(()=>{P.reset(X2.tier),P8(),m2(),o1()});function U8(K,R=0){K2(Z1.target.clone(),V(Z1.getAzimuthalAngle())+K,90-V(Z1.getPolarAngle())+R,m1(),90-V(Z1.maxPolarAngle))}function q8(K){A1.zoom=Y(A1.zoom*K,Z1.minZoom,Z1.maxZoom),A1.updateProjectionMatrix(),Z1.update(),D8()}W.onchange=()=>{let K=W.value;if(J("find-place").value)J("find-place").value="",l8();K?j1(K):R2()},J("fit").onclick=R2,J("north").onclick=()=>U8(-V(Z1.getAzimuthalAngle())),J("plus").onclick=()=>q8(1.35),J("minus").onclick=()=>q8(0.7407407407407407),J("turn-left").onclick=()=>U8(-45),J("turn-right").onclick=()=>U8(45);let Z8=J("map-layers"),m8=J("layers-button"),h3;function M3(K){if(R3(Z8,m8,K),!K)return;let R=F.get(y),x=J("place-evidence");if(x.replaceChildren(),!R?.source)return;h3??=fetch("data/appearance-references.json").then((Y1)=>{if(!Y1.ok)throw Error(Y1.status);return Y1.json()}).catch(()=>{return h3=null,{}}),h3.then((Y1)=>{let W1=Y1[R.id];if(!W1||y!==R.id||Z8.hidden||!x.isConnected)return;let w1=document.createElement("p");if(w1.textContent=W1.note+" ",W1.url){let C1=document.createElement("a");C1.href=W1.url,C1.target="_blank",C1.rel="noreferrer",C1.textContent="复核资料",w1.append(C1)}x.querySelector("[data-appearance]")?.remove(),w1.dataset.appearance="",x.append(w1)}),x.append(document.createTextNode(R.name+(R.heightNote?" · "+R.heightNote:"")+"。"+(R.formNote||"")+" "));for(let[Y1,W1]of[[R.source,"位置来源"],[R.guide,R.heightNote?"标高依据":"校方导览"],[R.formSource,"立面资料"]]){if(!Y1||!/^https?:/.test(Y1))continue;let w1=document.createElement("a");w1.href=Y1,w1.target="_blank",w1.rel="noreferrer",w1.textContent=W1,x.append(w1," ")}}m8.onclick=()=>M3(m8.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(K)=>{if(!Z8.hidden&&!Z8.contains(K.target)&&!m8.contains(K.target)&&!(O3()&&K.target.closest("#orbit-canvas,#pins"))&&!K.target.closest(".zoom,.orientation"))M3(!1)}),m8.addEventListener("keydown",(K)=>{if(K.key==="Escape")M3(!1)}),Z8.addEventListener("keydown",(K)=>{if(K.key==="Escape")M3(!1),m8.focus()});function c8(){let K=Number(J("basemap").value),R=K===0,x=R&&!h1.contours;J("terrain-note").hidden=!h1.contours,h1.flat=!x,R1.physical(x&&!J("districts").checked&&!Z8.querySelector("[data-layer=canopyHeights]").checked&&!Z8.querySelector("[data-layer=compareWater]").checked),d.set("baseline",K),s1.visible=x;let Y1=Z8.querySelector("[data-layer=roads]").checked;if(D1.roads.visible=R&&Y1,X1.roads.visible=x&&Y1,D1.sports.visible=R,X1.sports.visible=x,P1.group.visible=x&&J("trees").checked,J("trees").disabled=!x,J("outline-control").hidden=R,J("baseline-credit").hidden=R,J("raster-credit").hidden=R,J("raster-credit").textContent=K===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",K===3)J("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(K===1)J("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(K===2)J("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";o1()}J("source-photo").addEventListener("click",()=>{let{x:K,z:R}=Z1.target,x=Math.max(55,Math.min(650,m1()*0.54)),Y1=[116.304+(K-x)/85403.82,39.992-(R+x)/111034.48,116.304+(K+x)/85403.82,39.992-(R-x)/111034.48],W1=new URLSearchParams({bbox:Y1.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});J("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+W1}),J("imagery-link").addEventListener("click",()=>{let{x:K,z:R}=Z1.target,x=new URL("https://www.arcgis.com/apps/mapviewer/index.html");x.search=new URLSearchParams({basemap:"satellite",center:[116.304+K/85403.82,39.992-R/111034.48].map((Y1)=>Y1.toFixed(6)).join(","),level:"18"}),J("imagery-link").href=x.href}),J("basemap").onchange=c8,J("outlines").onchange=(K)=>{d.set("outlines",K.target.checked),o1()},J("trees").onchange=c8,J("name-density").onchange=(K)=>{h1.density=K.target.value,o1()},J("history-trees").onchange=(K)=>{C8.visible=K.target.checked,J("history-legend").hidden=!C8.visible,o1()},J("coordinates").onchange=(K)=>{h1.coordinates=K.target.checked,J("ground-readout").hidden=!K.target.checked,J("map-centre").hidden=!K.target.checked,o1()},J("laser-points").onchange=(K)=>{h1.laser=K.target.checked,o1()};for(let K of Z8.querySelectorAll("[data-layer]"))K.onchange=()=>{let R=K.dataset.layer;if(d.set(R,K.checked),R==="roads")D1.roads.visible=K.checked&&Number(J("basemap").value)===0,X1.roads.visible=D1.roads.visible&&!h1.contours;if(R==="contours")h1.contours=K.checked,J("height-legend").hidden=!K.checked,c8();if(R==="canopyHeights"||R==="compareWater")c8();if(R==="canopyHeights")J("canopy-legend").hidden=!K.checked;if(R==="compareWater")J("water-legend").hidden=!K.checked;o1()};J("contour-step").onchange=(K)=>{h1.interval=Number(K.target.value),d.set("interval",h1.interval),Z8.querySelector("[data-layer=contours]").checked=!0,d.set("contours",!0),h1.contours=!0,J("height-legend").hidden=!1,c8(),o1()};let n2=J("find-place"),B3=[...W.options].filter((K)=>K.value),M7=new Map(B3.map((K)=>[K.value,K])),B7=(K)=>!!f8.find((R)=>R.place===K||R.replaces.includes(K)||R.clip?.model===K)||!!F.get(K)?.members?.some((R)=>f8.some((x)=>x.replaces.includes(R))),H7=Y7(B3.map((K)=>F.get(K.value)||{id:K.value,name:K.textContent}),{landmark:B7,featured:(K)=>G1.has(K.id)||!!K.major,locate:(K)=>{let R=M1.get(K.id),x=R?R.origin:Z2.anchor(K);return R?[x[0],x[2]]:[x.x,x.z]}}),V7=(K,R,x)=>{let Y1=!1;for(let W1=0,w1=K.length-1;W1<K.length;w1=W1++){let[C1,M2]=K[W1],[F2,$2]=K[w1];if(M2>x!==$2>x&&R<(F2-C1)*(x-M2)/($2-M2)+C1)Y1=!Y1}return Y1},W7=()=>{let{x:K,z:R}=Z1.target;return{campus:V7(O2,K,R)?"thu":"pku",at:[K,R]}},A0={thu:"清华",pku:"北大"},d8=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),P2=J("place-matches"),u3=new Map(B3.map((K)=>[K,K.parentElement])),A3=!1;function E0(K){if(!K)return;if(n2.value="",P2.hidden=!0,l8(),j1(K.value),n2.blur(),P2.contains(document.activeElement))Q.focus({preventScroll:!0})}function l8(){let K=n2.value.trim().toLowerCase(),R=W7(),x=K?H7(K,R).map((Y1)=>M7.get(Y1.id)):B3;if(!P2.hidden)P2.hidden=!K;if(K&&document.activeElement===n2){P2.replaceChildren();let Y1=new Map;for(let W1 of x.slice(0,8)){let w1=F.get(W1.value)?.campus==="thu"?"thu":"pku",C1=u3.get(W1).label,M2=w1===R.campus||C1.includes(A0[w1])?C1:C1+" · "+A0[w1];if(!Y1.has(M2))Y1.set(M2,[]);Y1.get(M2).push(W1)}for(let[W1,w1]of Y1){let C1=document.createElement("div");C1.className="match-section",C1.setAttribute("role","presentation"),C1.textContent=W1,P2.append(C1);for(let M2 of w1){let F2=document.createElement("button");F2.type="button",F2.title=M2.textContent,F2.setAttribute("aria-label",M2.textContent+"，"+W1);let $2=document.createElement("i"),a1=document.createElement("span"),i1=document.createElement("b");$2.className="match-glyph",$2.setAttribute("aria-hidden","true"),$2.innerHTML=b0(M2.textContent,u3.get(M2).label),i1.textContent=M2.textContent,a1.append(i1),F2.append($2,a1),F2.onclick=()=>E0(M2),P2.append(F2)}}if(!x.length){let W1=document.createElement("p");W1.textContent="没有匹配的地点",P2.append(W1)}if(!d8.matches){let W1=n2.closest(".location");P2.style.top=W1.offsetTop+W1.offsetHeight+8+"px",P2.style.left=W1.offsetLeft+"px",P2.style.width=Math.max(W1.offsetWidth,340)+"px"}P2.hidden=!1}if(!d8.matches||A3){if(K||A3){for(let Y1 of v1.values())Y1.replaceChildren();for(let Y1 of d8.matches?B3:x)u3.get(Y1).append(Y1)}A3=!!K&&!d8.matches,W.options[0].textContent=K&&!x.length?"没有匹配的地点":"浏览校园",W.value=A3?"":y}return x[0]}function F0(){if(d8.matches&&document.activeElement===n2)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",F0),n2.onfocus=()=>{F0(),l8()},n2.oninput=l8,n2.onkeydown=(K)=>{if(K.isComposing)return;if(K.key==="Enter")E0(l8()),K.preventDefault();if(K.key==="ArrowDown"&&!P2.hidden)K.preventDefault(),P2.querySelector("button")?.focus();if(K.key==="Escape")P2.hidden=!0,n2.blur()};let _0=(K)=>{if(!P2.contains(K.relatedTarget)&&K.relatedTarget!==n2)P2.hidden=!0};n2.addEventListener("focusout",_0),P2.addEventListener("focusout",_0),P2.onkeydown=(K)=>{if(K.key==="Escape"){n2.focus(),P2.hidden=!0;return}if(K.key==="ArrowDown"||K.key==="ArrowUp"){K.preventDefault();let R=[...P2.querySelectorAll("button")],x=R.indexOf(K.target);(K.key==="ArrowDown"?R[x+1]:R[x-1]||n2)?.focus()}},d8.addEventListener("change",()=>{P2.hidden=!0,l8()});let T8=null;H.addEventListener("pointerdown",(K)=>{T8=K.isPrimary&&K.button===0&&!K.shiftKey?[K.clientX,K.clientY]:null}),H.addEventListener("pointercancel",()=>T8=null),H.addEventListener("pointermove",(K)=>{if(T8&&Math.hypot(T8[0]-K.clientX,T8[1]-K.clientY)>4)T8=null});function P0(K,R){if(!m||!s1.visible)return;let x=H.getBoundingClientRect();O.set((K-x.left)/x.width*2-1,1-(R-x.top)/x.height*2),A.setFromCamera(O,A1);let Y1=[V1.pick(A),F1.pick(A),S1.pick(A)].filter(Boolean).sort((W1,w1)=>W1.distance-w1.distance)[0];if(Y1)j1(Y1.id)}H.addEventListener("pointerup",(K)=>{if(T8)P0(K.clientX,K.clientY);T8=null});let N7=z0(H,{read:()=>({x:Z1.target.x,z:Z1.target.z,heading:V(Z1.getAzimuthalAngle()),pitch:90-V(Z1.getPolarAngle()),span:m1()}),apply:(K)=>K2(new p1.Vector3(K.x,Z1.target.y,K.z),K.heading,K.pitch,K.span),limits:()=>({min:200/Z1.maxZoom,max:200/Z1.minZoom}),fixed:()=>E,start:()=>Z1.dispatchEvent({type:"start"}),end:()=>Z1.dispatchEvent({type:"end"}),pick:P0});return window.addEventListener("keydown",(K)=>{if(!U()||K.target.closest?.("select,input,a,button")||K.ctrlKey||K.metaKey)return;switch(K.key){case"ArrowLeft":U8(-10);break;case"ArrowRight":U8(10);break;case"ArrowUp":U8(0,5);break;case"ArrowDown":U8(0,-5);break;case"+":case"=":q8(1.25);break;case"-":q8(0.8);break;case"Home":R2();break;default:return}K.preventDefault()}),H.addEventListener("webglcontextlost",(K)=>{K.preventDefault(),t1.lose()}),H.addEventListener("webglcontextrestored",()=>t1.restore()),{resume(K){let R=new URLSearchParams(location.search).get("pixel")==="1",x=R&&new URLSearchParams(location.search).get("panel")==="weather"&&(!l1||K);E=R,Z1.enableRotate=!E,$.classList.toggle("fixed-projection",E),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",E);for(let W1 of $.querySelectorAll("nav a"))if(W1.dataset.resume===(E?"pixel":"orbit"))W1.setAttribute("aria-current","page");else W1.removeAttribute("aria-current");if(E)H1(!1);else H1(J("rotate-mode").getAttribute("aria-pressed")==="true");if(J("north").disabled=E,E)document.title="云上校园 · 等距模式";if(R1.resume(),_(),P8(),!l1)K2(new p1.Vector3,40,34,320),l1=!0,K=!0;if(K)C2();if(U3(),x&&J("env-panel").hidden)J("env-button").click();M8(),m2(),o1()},suspend(){if(N7.cancel(),R1.suspend(),o.release(),n1.release(),clearTimeout(a2),T2=!1,$.classList.remove("manipulating"),S1?.motion(!1),clearTimeout(p),clearTimeout(g),g=0,cancelAnimationFrame(q),q=0,M3(!1),J("env-button").getAttribute("aria-expanded")==="true")J("env-button").click()},flush:M8}}export{g9 as mountOrbit};
