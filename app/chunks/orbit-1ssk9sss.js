import{a as P8,b as w0,c as t7,d as e7,e as $6,f as J6,g as Z6}from"./app-mnbkwz3q.js";import{ja as z3,ka as a1,la as G1,ma as a7}from"./app-50n7113s.js";import{na as c3,oa as e0,pa as H3,qa as w8,ra as k8,sa as d3}from"./app-aj2bmdny.js";import{Ga as P3,Ha as I8,Ia as J1,Ja as Q1,Ka as x8,La as t8,Ma as g1,Na as i7,Oa as r7,Pa as G0,Ra as L3}from"./app-j50zaz9s.js";import{pc as n}from"./app-rm4gx6y2.js";function q0($,K,X,H,I){let J=X.heading*Math.PI/180,U=X.span/I,Q=($-H/2)*U,D=(K-I/2)*U/Math.sin(X.pitch*Math.PI/180);return[Q*Math.cos(J)+D*Math.sin(J),D*Math.cos(J)-Q*Math.sin(J)]}function T0([$,K]){let X=K.x-$.x,H=K.y-$.y;return{x:($.x+K.x)/2,y:($.y+K.y)/2,distance:Math.max(1,Math.hypot(X,H)),angle:Math.atan2(H,X)}}function H6($,K,X){if(X)return"transform";let[H,I]=K.map((Q,D)=>({x:Q.x-$[D].x,y:Q.y-$[D].y})),J=Math.hypot(H.x+I.x,H.y+I.y)/2,U=Math.hypot(H.x-I.x,H.y-I.y)/2;if(J>=5&&J>U*1.4&&H.x*I.x+H.y*I.y>0)return"orbit";if(U>=5)return"transform";return null}function N6($,K,X,H,I,J,U,Q){let D={...$},W=K[0],V=X[0];if(X.length===2){if(W=T0(K),V=T0(X),H==="orbit")return D.heading-=(V.x-W.x)*0.3,D.pitch=Math.max(20,Math.min(65,$.pitch-(V.y-W.y)*0.22)),D;D.span=Math.min(Q.max,Math.max(Q.min,$.span*W.distance/V.distance));let N=V.angle-W.angle;if(!I)D.heading+=Math.atan2(Math.sin(N),Math.cos(N))*180/Math.PI}let Y=q0(W.x,W.y,$,J,U),B=q0(V.x,V.y,D,J,U);return D.x+=Y[0]-B[0],D.z+=Y[1]-B[1],D}function S0($,{read:K,apply:X,limits:H,fixed:I,start:J,end:U,pick:Q}){let D=new Map,W=[],V=[],Y=null,B=null,N=0,G=()=>Array.from(D.values());function E(){if(cancelAnimationFrame(N),N=0,!D.size||D.size>2)return;let z=G();if(z.every((S,Z2)=>S.x===W[Z2].x&&S.y===W[Z2].y))return;if(z.length===2){let S=H6(V,z,I());if(S)Y=S,V=z;if(!Y)return}if(z.length===1&&B)return;X(N6(K(),W,z,Y,I(),$.clientWidth,$.clientHeight,H())),W=z}function _(){W=G(),V=W,Y=null}function j(z){let S=$.getBoundingClientRect();return{x:z.clientX-S.left,y:z.clientY-S.top}}function F(z){if(z.pointerType!=="touch")return;z.stopImmediatePropagation(),E();let S=j(z);if(B=D.size===0?S:null,!D.size)J();D.set(z.pointerId,S),$.setPointerCapture(z.pointerId),_()}function A(z){if(!D.has(z.pointerId))return;z.stopImmediatePropagation();let S=j(z);if(B&&Math.hypot(B.x-S.x,B.y-S.y)>4)B=null;if(D.set(z.pointerId,S),!N)N=requestAnimationFrame(E)}function O(z){if(!D.has(z.pointerId))return;if(z.stopImmediatePropagation(),z.type==="pointerup")A(z);else B=null;if(E(),D.delete(z.pointerId),_(),!D.size){if(U(),B)Q(z.clientX,z.clientY)}B=null}function L(){cancelAnimationFrame(N),N=0,B=null;let z=[...D.keys()];D.clear(),_();for(let S of z)if($.hasPointerCapture(S))$.releasePointerCapture(S);if(z.length)U()}for(let[z,S]of Object.entries({pointerdown:F,pointermove:A,pointerup:O,pointercancel:O,lostpointercapture:O}))$.addEventListener(z,S,!0);return window.addEventListener("blur",L),{cancel:L}}import*as D1 from"three";import*as Y1 from"three";var C2={envSun:{value:new Y1.Vector3(0,1,0)},envBeam:{value:new Y1.Vector3(1,1,1)},envSky:{value:new Y1.Vector3(0.7,0.7,0.7)},envGround:{value:new Y1.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new Y1.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new Y1.Vector4(-1704,-3168,5124,4512)},envWind:{value:new Y1.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new Y1.Vector4},envPhenology:{value:new Y1.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new Y1.Vector3},envFocus:{value:new Y1.Vector3},envEye:{value:new Y1.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new Y1.Matrix4},envTopInfo:{value:new Y1.Vector4(640,200,0,0)},envHeightMask:{value:0}},V6=[0.085,0.16,0.33],D6=[0.05,0.06,0.07];function y3($,K){let X=Math.max($,-3),H=1/(Math.sin(X*Math.PI/180)+0.15*Math.pow(X+3.885,-1.253));return V6.map((I,J)=>Math.exp(-(I+D6[J]*(1+4*K))*H))}var j0=($,K,X)=>{return $=Math.min(1,Math.max(0,($-K)/(X-K))),$*$*(3-2*$)},h3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function u3({alt:$,cloud:K,rain:X,snow:H,haze:I,day:J,twilight:U,daylight:Q}){let D=(d,x)=>Math.exp(-(((J-d)/x)**2)),W=D(205,60),V=D(15,50)+D(365,50),Y=0.08+0.1*W-0.03*V+0.6*I+0.15*X,B=y3(60,Y),N=y3(Math.max($,-1),Y).map((d,x)=>(d/B[x])**0.6),G=y3(Math.max($,6),Y).map((d,x)=>(d/B[x])**0.6),E=h3(G),_=[1.42,0.88,0.47],j=1-j0($,-1,7),F=G.map((d,x)=>d/E*(1-j)+_[x]*j),A=j0($,-1,0.6),O=Math.max(h3(N),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),L=0.92+0.06*Q,z=F.map((d)=>L*d*O*A*(1-K*0.94)),S=K*U*(0.3+0.08*Q-0.07*X+0.06*H),Z2=(0.72-0.14*Q*(1-K))*(1-K)+K,t=[(0.46+0.1*U+0.3*Q)*Z2+S,(0.55+0.09*U+0.255*Q)*Z2+S*0.97,(0.69+0.03*U+0.22*Q)*Z2+S*0.9],e=h3(t),a=Math.min(1,Y*0.9+I*0.6);t=t.map((d,x)=>d*(1-a)+e*[1.03,1,0.96][x]*a);let f=t.map((d,x)=>d*[0.7,0.66,0.56][x]+z[x]*0.16*[1,0.96,0.88][x]);return{beam:z,sky:t,ground:f}}function z0($,K,X){let H=null,I=0,J=new Y1.OrthographicCamera;J.layers.set(2);let U=new Y1.Color(16777215);return{render(Q,D,W){if(I!==W)H?.dispose(),H=new Y1.WebGLRenderTarget(W,W,{minFilter:Y1.NearestFilter,magFilter:Y1.NearestFilter,generateMipmaps:!1}),I=W;let V=new Y1.Box3().setFromPoints(D),Y=V.getCenter(new Y1.Vector3);J.position.set(Y.x,V.max.y+10,Y.z),J.up.set(0,0,-1),J.lookAt(Y.x,V.min.y,Y.z),J.updateMatrixWorld();let B=Math.max(V.max.x-V.min.x,V.max.z-V.min.z);Object.assign(J,{left:-B/2,right:B/2,top:B/2,bottom:-B/2,near:1,far:V.max.y-V.min.y+20}),J.updateProjectionMatrix(),K.envTopMatrix.value.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),K.envTopInfo.value.set(B,J.far-J.near,0,0);let{background:N,overrideMaterial:G}=Q,E=$.getRenderTarget();Q.background=U,Q.overrideMaterial=X,$.setRenderTarget(H),$.render(Q,J),$.setRenderTarget(E),Q.overrideMaterial=G,Q.background=N,K.envTop.value=H.texture},dispose(){H?.dispose(),K.envTop.value=null}}}var k1=`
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
vec3 asphaltDetail(vec3 base,vec2 p,float px){
  float fine=1.-smoothstep(.03,.16,px),broad=1.-smoothstep(.3,2.5,px);
  if(broad<=0.)return base;
  float aggregate=fine>0.?(grainNoise(floor(p*22.))-.5)*.07:0.;
  if(envTier<.5)return base*(1.+aggregate*fine);
  if(fine>0.)aggregate+=(softNoise(p*5.)-.5)*.05;
  float patches=(softNoise(p*.21)-.5)*.10+(grainNoise(floor(p*.047))-.5)*.05;
  return base*(1.+aggregate*fine+patches*broad);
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
  float speck=(grainNoise(floor(p*40.))-.5)*.05;
  vec3 colour=base*(1.+tone*broad+speck*fine);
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
vec3 grassDetail(vec3 base,vec2 p,float px){
  float fine=1.-smoothstep(.012,.06,px),mid=1.-smoothstep(.12,.7,px),broad=1.-smoothstep(.5,3.,px);
  // Campus lawns are a deeper, cooler green than the flat map swatch: sunlit turf in
  // photos sits near #566826, so the swatch is pulled down toward it (lighter, for a map).
  base*=vec3(.64,.72,.58);
  if(broad<=0.)return base;
  float blades=fine>0.?(grainNoise(floor(p*28.))-.5)*.12:0.;
  if(envTier<.5)return base*(1.+blades*fine);
  if(fine>0.)blades+=(softNoise(p*11.+3.)-.5)*.10;
  float clumps=mid>0.?(softNoise(p*1.7)-.5)*.13+(softNoise(p*.42+5.)-.5)*.10:0.;
  float swale=softNoise(p*.05+11.),patchy=softNoise(p*.13+2.);
  vec3 colour=base*(1.+blades*fine+clumps*mid);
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
`;function k0($,K,X){let H=new D1.Scene,I=new D1.Camera,J=new D1.Frustum,U=new D1.Matrix4,Q=K.map(([A,O])=>new D1.Box3(new D1.Vector3(A,-12,O),new D1.Vector3(A+64,20,O+64))),D=matchMedia("(prefers-reduced-motion: reduce)"),W={...C2,frame:{value:null},crop:{value:new D1.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new D1.Matrix4},upUV:{value:new D1.Vector2}},V=new D1.Vector4,Y=new D1.ShaderMaterial({uniforms:W,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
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
      }`}),B=new D1.Mesh(new D1.PlaneGeometry(2,2),Y);B.frustumCulled=!1,H.add(B);let N,G;function E(){clearTimeout(N),cancelAnimationFrame(G)}function _(){if(document.hidden||!W.frame.value)return;if(W.seconds.value=performance.now()/1000,$.render(H,I),W.waves.value>0&&!D.matches)N=setTimeout(()=>{G=requestAnimationFrame(_)},40)}function j(A){return A.updateMatrixWorld(),J.setFromProjectionMatrix(U.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse)),Q.some((O)=>J.intersectsBox(O))}function F(){if(E(),!document.hidden)X()}return D.addEventListener("change",F),document.addEventListener("visibilitychange",F),{eligible(A){return!D.matches&&!document.hidden&&j(A)},present(A,O,L){E(),W.frame.value=O.texture,W.crop.value.copy(O.crop),W.waves.value=L,W.toWorld.value.multiplyMatrices(A.matrixWorld,A.projectionMatrixInverse),V.set(0,1,0,0).applyMatrix4(A.matrixWorldInverse).applyMatrix4(A.projectionMatrix),W.upUV.value.set(V.x*0.5,V.y*0.5),_()},stop:E,release(){E(),W.frame.value=null}}}function g0($,K,X){let[H,I,J,U]=w0.bounds,Q=360,D=K.getAzimuthalAngle(),W=K.getPolarAngle(),V=Math.sin(D),Y=Math.cos(D),B=Math.max(0.1,Math.cos(W)),N=Math.sin(W)/B,G=($.right-$.left)/($.top-$.bottom),E=G*Math.abs(Y)+Math.abs(V)/B,_=G*Math.abs(V)+Math.abs(Y)/B,j=Math.min((J-H-720)/E,(U-I-720)/_),F=Math.min(($.top-$.bottom)/$.zoom,j),A=K.target,O=(d,x,q)=>Math.max(x,Math.min(q,d));A.y=O(A.y,-10,100);let L=F*E/2,z=F*_/2,S=A.y*N*V,Z2=A.y*N*Y;A.x=O(A.x,Math.max(X[0],H+360+L+S),Math.min(X[2],J-360-L+S)),A.z=O(A.z,Math.max(X[1],I+360+z+Z2),Math.min(X[3],U-360-z+Z2));let t=F*0.65*N+500,e=Math.max(3600,t+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(e).add(A);let a=($.top-$.bottom)/F,f=e+t+400;if(Math.abs($.zoom-a)>0.0000000001||Math.abs($.far-f)>0.001)$.zoom=a,$.far=f,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as o1 from"three";function b0($){let K=new o1.OrthographicCamera,X=new o1.Matrix4,H=new o1.Matrix4,I=new o1.Vector2,J=new o1.Vector4,U={texture:null,crop:J,drawn:!1},Q=new Map,D=null,W="",V=!1;function Y(B){X.copy(H).multiply(B.matrixWorld).multiply(B.projectionMatrixInverse);let N=X.elements;J.set(N[0],N[5],(1+N[12]-N[0])/2,(1+N[13]-N[5])/2)}return{invalidate(){V=!1},release(){for(let B of Q.values())B.dispose();Q.clear(),D=null,W="",U.texture=null,V=!1},capture(B,N,G=1,E=4){if(B.updateMatrixWorld(),$.getDrawingBufferSize(I),G<1)I.set(Math.max(1,Math.round(I.x*G)),Math.max(1,Math.round(I.y*G)));E=Math.min(E,$.capabilities.maxSamples);let _=G+"/"+E;if(_!==W)W=_,V=!1,D=Q.get(W)||null;U.drawn=!1;let j=0.87,F=I.x+2*Math.ceil(I.x*(1/j-1)/2),A=I.y+2*Math.ceil(I.y*(1/j-1)/2);if(!D){D=new o1.WebGLRenderTarget(F,A,{minFilter:o1.LinearFilter,magFilter:o1.LinearFilter,generateMipmaps:!1,samples:E}),Q.set(W,D);for(let[O,L]of Q)if(Q.size>2&&L!==D)L.dispose(),Q.delete(O)}else if(D.width!==F||D.height!==A)D.setSize(F,A),V=!1;if(V)Y(B);if(!V||K.quaternion.angleTo(B.quaternion)>0.000001||Math.abs(Math.log(J.x/j))>0.065||J.z<0||J.w<0||J.x+J.z>1||J.y+J.w>1){K.copy(B),K.left*=F/I.x,K.right*=F/I.x,K.top*=A/I.y,K.bottom*=A/I.y,K.updateProjectionMatrix(),K.updateMatrixWorld(),H.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse);let O=$.getRenderTarget();$.setRenderTarget(D);try{N(K)}finally{$.setRenderTarget(O)}V=!0,U.drawn=!0,Y(B)}return U.texture=D.texture,U}}}import*as _1 from"three";import*as v0 from"three";var x0={"art/3d/campus-first.bin.gz":{revision:"fef7eb6003a85723",scale:0.06,sha:"e423700da35ead1a",source:"art/3d/catalog.json",triangles:29177},"art/3d/geography-first.webp":{revision:"196b61d0c6010a53",sha:"5616a4f74312468a",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"eea088df6dbe413e",sha:"0cc3fa6020fd0118",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"728b6ab0cd5db4f4",sha:"aa4312e76a170ebc",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"333e2278e7405dc2",sha:"0cb1b29662bbbfe5",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"efbaf5ba8fd248d2",sha:"f39c41cf124ed50b",source:"art/tsinghua/terrain.dat"}};function f1($,K){let X=globalThis.campusEarly,H=X?.get($);if(H)return X.delete($),H;return fetch($,K)}function p3($){let K=x0[$]?.revision;return K?$+"?v="+K:$}function d8($){let K=p3($);return globalThis.campusEarly?.has(K)?K:null}function A3(){let $;return{promise:new Promise((X)=>{$=X}),open:$}}var f0=A3(),y0=A3(),h0=A3(),F3=f0.promise,B8=y0.promise,U6=h0.promise;function u0(){y0.open()}var z8=B8.then(()=>q8()),p0=A3(),B3=p0.promise.then(()=>q8());function m0(){p0.open()}function c0(){f0.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function d0(){h0.open()}var q8=()=>U6.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)}));async function M6($,K=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...K&&{imageOrientation:"flipY"}})}catch{}let X=URL.createObjectURL($);try{let H=new Image;return H.src=X,await H.decode(),H}finally{URL.revokeObjectURL(X)}}async function w1($,{priority:K,cache:X,flipY:H=!1}={}){let I={...K&&{priority:K},...X&&{cache:X}},J=await(K||X?fetch($,I):f1($));if(!J.ok)throw Error($+" "+J.status);let U=await M6(await J.blob(),H),Q=new v0.Texture(U);return Q.flipY=H&&!(globalThis.ImageBitmap&&U instanceof ImageBitmap),Q.needsUpdate=!0,Q}import*as c1 from"three";function _3($,K,X,H){let I=X.reduce((G,E)=>G+E.position.length/3,0),J=Object.fromEntries(Object.entries(H).map(([G,E])=>[G,new Float32Array(I*E)])),U=Object.fromEntries(Object.entries(J).map(([G,E])=>[G,new c1.BufferAttribute(E,H[G])])),Q=()=>{let G=new c1.BufferGeometry;for(let[E,_]of Object.entries(U))G.setAttribute(E,_);return G},D=[],W=J.position,V=new c1.Vector3,Y=0;for(let G of X){let E=G.position.length/3;for(let[A,O]of Object.entries(J))O.set(G[A],Y*H[A]);let _=Q();_.setDrawRange(Y,E);let j=_.boundingBox=new c1.Box3;for(let A=Y;A<Y+E;A++)j.expandByPoint(V.fromArray(W,A*3));_.boundingSphere=j.getBoundingSphere(new c1.Sphere);let F=new c1.Mesh(_,K);$.add(F),D.push(F),Y+=E}let B=Q();B.boundingBox=D.reduce((G,E)=>G.union(E.geometry.boundingBox),new c1.Box3),B.boundingSphere=B.boundingBox.getBoundingSphere(new c1.Sphere);let N=new c1.Mesh(B,K);return N.visible=!1,$.add(N),{setWide(G){if(N.visible===G)return;N.visible=G;for(let E of D)E.visible=!G}}}var m3=null;function l0($){m3=$}function M8($,K){if(!m3){K();return}let X=!1,H=()=>{if(!X)X=!0,K()};m3($).then(H,H)}var Z8=-1,E3=-0.5,n0=2.5;var o0="art/tsinghua/";async function W3($){return G1(o0+$+".json",{options:{cache:"no-cache"},fetcher:f1})}async function s0(){await B8;let[$,K,X]=await Promise.all([G1(o0+"street-mesh.bin.gz",{read:"blob"}),W3("field-lines"),W3("oneway")]),H=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(H.length%7)throw Error("Incomplete regional pavement mesh");return{packed:H,lines:K,directions:X}}function i0($,K,X,H){let I=new _1.Group,J=new Map,U=null,Q=!1,D=()=>new _1.BufferGeometry().setAttribute("position",new _1.Float32BufferAttribute([],3)),W=new _1.Mesh(D(),new _1.MeshBasicMaterial({color:14737102,side:_1.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1})),V=new _1.Mesh(D(),new _1.MeshBasicMaterial({color:16772013,side:_1.DoubleSide}));V.visible=!1,I.add(V),$.add(I,W),Promise.all([X,q8()]).then(([B])=>Y(B)).catch((B)=>console.error("Regional streets",B));function Y({packed:B,lines:N,directions:G}){let E=new _1.ShaderMaterial({uniforms:K.thematic,side:_1.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${k1}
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
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});for(let F=0;F<B.length;F+=7){let A=B[F+6],O=Math.floor(B[F]/24000)+","+Math.floor(B[F+1]/24000);if(!J.has(O))J.set(O,{pos:[],kind:[]});let L=J.get(O);for(let z=0;z<3;z++){let S=B[F+z*2]/100,Z2=B[F+z*2+1]/100,t=A===1?0.19:A===2?0.11:A===3?0.13:0.23+(A-4)*0.035;L.pos.push(S,K.height(S,Z2)+t,Z2),L.kind.push(A)}}if(J.size)U=_3(I,E,[...J.values()].map((F)=>({position:F.pos,roadType:F.kind})),{position:3,roadType:1}),U.setWide(Q),I.traverse((F)=>{if(F.isMesh)F.renderOrder=E3});let _=[];for(let F of N)for(let A=1;A<F.length;A++){let e=function(a,f){let d=O[0]+(L[0]-O[0])*a+S*f,x=O[1]+(L[1]-O[1])*a+Z2*f;return[d,K.height(d,x)+0.06,x]},O=F[A-1],L=F[A],z=Math.hypot(L[0]-O[0],L[1]-O[1]);if(z<0.01)continue;let S=(L[1]-O[1])*0.09/z,Z2=(O[0]-L[0])*0.09/z,t=Math.ceil(z/3);for(let a=0;a<t;a++){let f=a/t,d=(a+1)/t;for(let x of[e(f,-1),e(d,-1),e(d,1),e(f,-1),e(d,1),e(f,1)])_.push(...x)}}W.geometry.dispose(),W.geometry=new _1.BufferGeometry,W.geometry.setAttribute("position",new _1.Float32BufferAttribute(_,3));let j=[];for(let[F,A,O,L]of G)for(let[z,S]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let Z2=F+z*O-S*L,t=A+z*L+S*O;j.push(Z2,K.height(Z2,t)+0.53,t)}V.geometry.dispose(),V.geometry=new _1.BufferGeometry,V.geometry.setAttribute("position",new _1.Float32BufferAttribute(j,3)),H()}return{roads:I,sports:W,guide:V,setWide(B){Q=B,U?.setWide(B)}}}import*as l2 from"three";function I6($,K,X,H,I){let J=document.createElement("canvas");J.width=J.height=$*2;let U=J.getContext("2d");if(!U)return"none";U.scale(2,2),U.lineCap="round";let Q=X==="rain"||X==="mixed"||X==="hail",D=Q?K?14800:10500:K?22500:16500,W=Math.round($*$*H/D),V=Math.ceil(Math.sqrt(W)),Y=Math.ceil(W/V);for(let B=0;B<W;B++){let N=(B%V+0.09+Math.random()*0.82)*$/V,G=(Math.floor(B/V)+0.12+Math.random()*0.7)*$/Y,E=0.65+Math.random()*0.35;if(U.globalAlpha=E,U.beginPath(),X==="rain"||Q&&B%3!==0){let _=(K?10:6)*E;U.moveTo(N,G),U.lineTo(N+_*0.16,G+_),U.lineWidth=K?1.1:0.9,U.strokeStyle=K?"#eaf3f986":I?"#bdd6e85c":"#cbdce672",U.stroke()}else U.arc(N,G,(X==="grains"||X==="hail"?1.1:K?1.9:1.25)*E,0,2*Math.PI),U.fillStyle=K?"#fffef0ec":"#dfecf5bb",U.fill()}return"url("+J.toDataURL()+")"}function r0($,K){let X=$.querySelector(".sky-wash"),H=matchMedia("(prefers-reduced-motion: reduce)"),I=new Map,J="clear",U=!1,Q=!1,D=!0;function W(){let{particles:V,rain:Y,snow:B}=k8[J],N=D&&!U&&!document.hidden&&!H.matches&&V&&$.isConnected;if(N){let G=J+(Q?"-night":"");if(K.dataset.tile!==G){if(!I.has(G))I.set(G,[331,463].map((j,F)=>I6(j,F===1,V,(V==="rain"?0.75:0.45)+3.6*Math.max(Y*Y,B*B),Q)));let[E,_]=I.get(G);K.style.setProperty("--far-particles",E),K.style.setProperty("--near-particles",_),K.dataset.tile=G,K.dataset.weather=["rain","hail"].includes(V)?"rain":"snow",K.dataset.heavy=String(B>0.8)}}K.hidden=!N}return document.addEventListener("visibilitychange",W),H.addEventListener("change",W),{update(V,Y,B,N){J=V,Q=Y<0.35,D=N,X.hidden=!N;let G=k8[V],E=G.cloud>0.3||G.haze>0.7||G.snow>0.15||G.rain>0.25;X.dataset.tone=Q?"night":B<-1.5&&!E?"blue":B<8&&!E?"dusk":G.snow>0.15?"snow":G.haze>0.7?"fog":G.rain>0.25?"rain":G.cloud>0.3?"cloud":"clear",W()},suspend(){U=!0,W()},resume(){U=!1,W()}}}var y1=l2.MathUtils.smoothstep,A6={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},F6=new l2.Vector3;function a0($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let K=Date.parse($+"T12:00:00Z");return Number.isFinite(K)&&new Date(K).toISOString().slice(0,10)===$}function t0($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var l8=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function _6($){let K=u3($),{alt:X}=$,H=1+0.6*(1-y1(X,2,12))*(1-y1(-X,1.5,7));if(H>1){for(let B of["sky","ground"])K[B]=K[B].map((N)=>N*H);K.beam=K.beam.map((B)=>B*(1+(H-1)*0.5))}let I=y1(X,3,14);if(I<=0)return K;let J=u3({...$,alt:Math.max(X,55),daylight:1}),U=l8(K.beam),Q=l8(J.beam);if(U>0.0001&&Q>0.0001)K.beam=K.beam.map((B,N)=>B+(J.beam[N]*U/Q-B)*0.85*I);let D=(B)=>l8(B.beam)*Math.max(0,Math.sin(X*Math.PI/180))+l8(B.sky),W=Math.max(0,Math.sin(55*Math.PI/180)),V=l8(J.beam)*W+l8(J.sky),Y=1+(Math.min(1.25,Math.max(1,Math.sqrt(V/Math.max(0.05,D(K)))))-1)*I;for(let B of["beam","sky","ground"])K[B]=K[B].map((N)=>N*Y);return K}function $7($,K,X,H,I,J,U,Q,D){let W=r0(Q("view"),Q("precipitation")),V=H3(),Y=V.date,B=V.minutes,N="clear",G=!0,E=!0,_=!0,j=null,F,A=null,O=0,L=!0,z=0,S=null,Z2=!1,t="campus-weather-beijing-v2";try{let u=JSON.parse(localStorage.getItem(t));if(u)S=d3(u)}catch{}let e=39.992,a=116.304,f="",d,x,q="",K2=-1,$2=new l2.Color,B2=new l2.Color(2898514),U2=new l2.Color(15197654),M=new l2.Color(11197178),g=new l2.Color(14411241),h=new l2.Color(13547952),i=()=>Math.min(Q1().shadowSize,K.capabilities.maxTextureSize),l=i(),Y2=new l2.WebGLRenderTarget(l,l,{minFilter:l2.NearestFilter,magFilter:l2.NearestFilter,generateMipmaps:!1}),V2=new l2.OrthographicCamera;V2.layers.set(2);let X2=new l2.MeshDepthMaterial({depthPacking:l2.RGBADepthPacking,side:l2.DoubleSide}),P=z0(K,C2,X2);g1(()=>{_=!0,J()});let b=new l2.Color(16777215),o=new l2.Vector3(760,0,-900),s=new l2.DataTexture(new Uint8Array([255,255,255,255]),1,1);s.needsUpdate=!0;let P2=Q("view").querySelector(".sky-wash"),j2,I2=[],w=[],w2="",W2,_2=new l2.Vector3;for(let u of[H.bounds[0],H.bounds[2]])for(let E2 of[H.bounds[1],H.bounds[3]])for(let k2 of[-20,150])I2.push(new l2.Vector3(u,k2,E2));C2.envShadow.value=Y2.texture,C2.envMapSize.value=l,g1(()=>{let u=i();if(u===Y2.width)return;Y2.setSize(u,u),C2.envMapSize.value=u,_=!0,J()});let D2=null;function g2(){D2??=B8.then(()=>w1("art/environment/lamps.webp")).then((u)=>{u.format=l2.RedFormat,C2.envLampMap.value=u,J()},(u)=>{D2=null,console.warn("Lamp map",u)})}let[S2,t2,T,k]=H.bounds;C2.envLampBounds.value.set(S2,t2,T-S2,k-t2);let p=new l2.BufferGeometry;p.setAttribute("position",new l2.Float32BufferAttribute(H.lamps.flatMap(([u,E2])=>[u,I(u,E2)+5.2,E2]),3));let y=new l2.Points(p,new l2.ShaderMaterial({uniforms:C2,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.5+projectionMatrix[1][1]*220.,2.5,9.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.72,.44),vec3(1.,.94,.79),core),envDark*(1.-.72*smoothstep(350.,1800.,envSpan))*(.70*core+.26*glow));}"}));$.add(y);function r(){x=c3(Y,B,e,a);let u=Y+" "+e.toFixed(3)+" "+a.toFixed(3);if(u!==f)f=u,d=e0(Y,e,a),Q("env-transit").textContent="太阳正午 "+w8(d[2])+"　高度 "+c3(Y,d[2],e,a).apparent.toFixed(1)+"°";let E2=x.apparent,k2=y1(E2,-8,5),u2=1-y1(E2,1,29),n2=k8[N],x2=A??n2.cloud,v2=n2.rain,K1=n2.snow,d2=n2.haze;if(j){let $1=y1(performance.now()-j.start,0,6000);if(x2=l2.MathUtils.lerp(j.from.x,x2,$1),v2=l2.MathUtils.lerp(j.from.y,v2,$1),K1=l2.MathUtils.lerp(j.from.z,K1,$1),d2=l2.MathUtils.lerp(j.from.w,d2,$1),clearTimeout(F),$1<1&&D()&&!document.hidden)F=setTimeout(r,450);else j=null}if(L&&Number.isFinite(S?.bearing)&&Number.isFinite(S.wind)){let $1=S.bearing*Math.PI/180;C2.envWind.value.set(-Math.sin($1),Math.cos($1),S.wind)}else C2.envWind.value.set(0.86,0.51,2.5);let U1=y1(E2,4,35),X1=(Date.parse(Y+"T12:00Z")-Date.parse(Y.slice(0,4)+"-01-01T12:00Z"))/86400000+1,I1=X1>=355||X1<=46;C2.envIce.value=Number(I1||!L&&N==="heavySnow");let P1=_6({alt:E2,cloud:x2,rain:v2,snow:K1,haze:d2,day:X1,twilight:k2,daylight:U1});C2.envSun.value.fromArray(x.direction),C2.envBeam.value.fromArray(P1.beam),C2.envSky.value.fromArray(P1.sky),C2.envGround.value.fromArray(P1.ground);let N1=y1(E2,-6,-1.5)*(1-y1(E2,2,9))*(1-x2*0.82)*(1-d2*0.6);if(C2.envSky.value.x+=0.045*N1,C2.envSky.value.y+=0.012*N1,C2.envDark.value=1-y1(E2,-6,-0.5),C2.envDark.value>0.01)g2();let b1=1-y1(E2,-9,-2);if(b1>0)for(let[$1,N8]of[["envSky",[0.6,0.62,0.66]],["envGround",[0.58,0.58,0.6]]])C2[$1].value.set(...C2[$1].value.toArray().map((F8,_8)=>F8*(1-(1-N8[_8])*b1)));W.update(N,k2,E2,E),Q("view").parentElement.classList.toggle("night-ui",E&&E2<-1.5),C2.envWeather.value.set(x2,v2,K1,d2);let A1=(Date.parse(Y+"T12:00Z")-Date.parse(Y.slice(0,4)+"-01-01T12:00Z"))/86400000+1,e1=y1(A1,68,114)*(1-y1(A1,285,325)),e2=y1(A1,64,90)*(1-y1(A1,99,135)),H8=y1(A1,245,295)*(1-y1(A1,306,331));C2.envPhenology.value.set(e1,e2,H8,1-e1),X.season(e1,A1),$2.copy(B2).lerp(M,k2).lerp(h,N1*0.53).lerp(g,x2*0.8*k2),$.background=E?$2:U2,C2.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),y.visible=E&&C2.envDark.value>0.04,Q("env-date-value").textContent=Y,Q("env-time-value").textContent=w8(B),Q("env-date").value=Y,Q("env-time").value=w8(B),Q("env-slider").value=B,Q("env-weather").value=L?"auto":N;for(let $1 of document.querySelectorAll("#env-weather-chips button"))$1.setAttribute("aria-pressed",String($1.dataset.value===(L?"auto":N)));Q("env-slider").style.setProperty("--progress",B/1439*100+"%"),Q("env-live").setAttribute("aria-pressed",String(G)),Q("env-sun").textContent="太阳高度 "+x.apparent.toFixed(1)+"°　方位 "+x.azimuth.toFixed(1)+"°",Q("env-events").textContent="日出 "+w8(d[0])+"　日落 "+w8(d[1]),Q("env-shadow-length").textContent=E2>0?"平地上 10 米立杆影长约 "+(10/Math.tan(E2*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let j1=E?Math.min(1,0.6+0.4*k2):1;if(K2!==j1)K2=j1,$.traverse(($1)=>{if($1.material?.isMeshBasicMaterial)$1.material.userData.dayColor??=$1.material.color.clone(),$1.material.color.copy($1.material.userData.dayColor).multiplyScalar(j1**2)});let d1=[Y,B,Math.round(a*10),Math.round(e*10),e1,E].join("/");_=_||d1!==q,q=d1,J()}function H2(){let u=E&&x.apparent>0;C2.envShadowOn.value=u?1:0;let E2=E&&Q1().ambientOcclusion&&w.length>0;if(!E2)C2.envAO.value=0;if(!_||!u&&!E2)return;if(_=!1,E2)P.render($,w,1024),C2.envAO.value=1;if(!u)return;_2.copy(C2.envSun.value),V2.position.copy(o).addScaledVector(C2.envSun.value,6200),V2.lookAt(o),V2.updateMatrixWorld();let k2=new l2.Box3().setFromPoints((w.length?w:I2).map((K1)=>K1.clone().applyMatrix4(V2.matrixWorldInverse)));Object.assign(V2,{left:k2.min.x-2,right:k2.max.x+2,top:k2.max.y+2,bottom:k2.min.y-2,near:Math.max(0.1,-k2.max.z-5),far:-k2.min.z+5}),V2.updateProjectionMatrix(),C2.envShadowMatrix.value.multiplyMatrices(V2.projectionMatrix,V2.matrixWorldInverse),C2.envShadowTexel.value=(V2.right-V2.left)/Y2.width;let{background:u2,overrideMaterial:n2}=$,x2=K.getRenderTarget();$.background=b,$.overrideMaterial=X2;let v2=X.group;if(v2)v2.visible=!1;if(K.setRenderTarget(Y2),K.render($,V2),v2)v2.visible=!0;$.overrideMaterial=n2,C2.envShadow.value=s,X.renderShadow?.(K,$,V2),C2.envShadow.value=Y2.texture,K.setRenderTarget(x2),$.background=u2}function G2(){clearTimeout(F),j=null,O++,Z2=!1,A=null,Q("env-report").replaceChildren(),Q("weather-details").hidden=!0}function A2(){G=!1,r(),U()}Q("env-date").onchange=(u)=>{if(a0(u.target.value))Y=u.target.value;A2()},Q("env-time").onchange=(u)=>{let E2=t0(u.target.value);if(E2!==null)B=E2;A2()},Q("env-slider").oninput=(u)=>{B=Number(u.target.value),A2()},Q("env-weather").onchange=(u)=>{if(G2(),L=u.target.value==="auto",L)z=0,z2();else N=u.target.value;r(),U()},Q("env-presets").onchange=(u)=>{if(u.target.value)Y=Y.slice(0,4)+"-"+A6[u.target.value],u.target.value="",A2()},Q("env-live").onclick=()=>{if(G=!G,G)({date:Y,minutes:B}=H3());r(),U()},Q("env-noon").onclick=()=>{B=d[2],A2()},Q("env-night").onclick=()=>{B=1260,A2()};function L2(u=""){let E2=Q("env-report");if(!S){E2.textContent=u;return}N=S.key,A=S.cloud,Q("weather-readings").replaceChildren(...S.measurements.flatMap(([n2,x2,v2])=>{let K1=document.createElement("dt"),d2=document.createElement("dd");return K1.textContent=n2,d2.textContent=x2+v2,[K1,d2]})),Q("weather-details").hidden=!1;let u2=document.createElement("a");u2.href="https://open-meteo.com/en/docs",u2.target="_blank",u2.rel="noreferrer",u2.textContent="Open-Meteo",E2.replaceChildren(u2," · 校园网格 "+S.time.replace("T"," ")+" · "+S.label+" · "+S.temperature+" °C"+(u?" · "+u:""))}async function z2(){if(!L||!D()||document.hidden||Z2||Date.now()<z)return;Z2=!0;let u=++O;L2(S?"更新中":"正在读取校园网格天气…");try{let E2=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),k2=await fetch("https://api.open-meteo.com/v1/forecast?"+E2,{signal:AbortSignal.timeout(9000)});if(!k2.ok)throw Error("weather");let{current:u2}=await k2.json();if(u!==O)return;let n2=d3(u2);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(n2.key!==N||Math.abs(n2.cloud-(A??k8[N].cloud))>0.03))j={from:C2.envWeather.value.clone(),start:performance.now()};S=n2;try{localStorage.setItem(t,JSON.stringify(u2))}catch{}z=Date.now()+900000,L2(),r()}catch{if(u!==O)return;z=Date.now()+120000,L2(S?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(u===O)Z2=!1}}Q("env-grid").onclick=()=>{G2(),L=!0,z=0,z2(),r(),U()};let Q2=Q("env-button"),R2=Q("env-panel");function p2(u){L3(R2,Q2,u)}Q2.onclick=()=>p2(Q2.getAttribute("aria-expanded")!=="true"),Q2.addEventListener("keydown",(u)=>{if(u.key==="Escape")p2(!1)}),Q("view").parentElement.addEventListener("pointerdown",(u)=>{if(!R2.hidden&&!R2.contains(u.target)&&!Q2.contains(u.target)&&!(P3()&&u.target.closest("#orbit-canvas,#pins"))&&!u.target.closest(".zoom,.orientation"))p2(!1)}),R2.addEventListener("keydown",(u)=>{if(u.key==="Escape")p2(!1),Q2.focus()});let f2=()=>{if(!D()||document.hidden)return;if(z2(),!G)return;let u=H3();if(u.date!==Y||u.minutes!==B)({date:Y,minutes:B}=u),r()};return setInterval(f2,1e4),document.addEventListener("visibilitychange",f2),r(),{renderShadow:H2,suspend(){W.suspend(),clearTimeout(F),j=null},resume(){W.resume()},invalidate(){_=!0,K2=-1,r()},focus(u,E2){if(P2.dataset.tone==="dusk"){let P1=Math.atan2(E2.position.x-u.x,E2.position.z-u.z),N1=Math.cos(P1)*C2.envSun.value.x-Math.sin(P1)*C2.envSun.value.z,b1=Math.round(50+N1*64);if(b1!==j2)j2=b1,P2.style.setProperty("--sun-side",b1+"%")}let k2=(E2.right-E2.left)/E2.zoom,u2=(E2.top-E2.bottom)/E2.zoom;C2.envSpan.value=u2;let n2=1/Math.max(0.33,(E2.position.y-u.y)/E2.position.distanceTo(u)),x2=Math.max(k2,u2*n2)+Math.min(1100,150/Math.max(0.07,C2.envSun.value.y)),v2=[320,640,1280].find((P1)=>P1>=x2),K1=v2?Math.round(u.x/(v2*0.75))*v2*0.75:0,d2=v2?Math.round(u.z/(v2*0.75))*v2*0.75:0,U1=[v2,K1,d2].join("/");if(U1!==w2){if(w2=U1,_=!0,w.length=0,v2)for(let P1 of[-v2,v2])for(let N1 of[-v2,v2])for(let b1 of[-20,150])w.push(new l2.Vector3(K1+P1,b1,d2+N1))}C2.envFocus.value.copy(u),C2.envEye.value.copy(F6.subVectors(u,E2.position).normalize());let X1=39.992-u.z/111034.48,I1=116.304+u.x/85403.82;if(Math.max(Math.abs(X1-e),Math.abs(I1-a))>=0.0001)e=X1,a=I1,r(),clearTimeout(W2),W2=setTimeout(()=>{if(E&&x.apparent>0&&_2.angleTo(C2.envSun.value)>0.0004)_=!0,J()},180)},physical(u){E=u,C2.envPhysical.value=Number(u),_=!0,r()},write(u){if(!G)u.set("date",Y),u.set("time",w8(B));if(!L)u.set("weather",N);if(!L&&A!==null)u.set("cloud",A)},restore(u){let E2=L;G2();let k2=Number(u.get("cloud"));if(u.has("cloud")&&Number.isFinite(k2)&&k2>=0&&k2<=1)A=k2;let u2=t0(u.get("time")),n2=a0(u.get("date"))?u.get("date"):null;if(G=u2===null&&!n2,{date:Y,minutes:B}=H3(),n2)Y=n2;if(u2!==null)B=u2;if(L=!Object.hasOwn(k8,u.get("weather")),N=L?S?.key||"clear":u.get("weather"),L){if(A=S?.cloud??null,!E2)z=0;L2(S?"":Date.now()<z?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),z2()}r()}}}import*as c2 from"three";import*as l3 from"three";var J7=new Map;function O3($){let K=J7.get($);if(!K||K.retryAt&&Date.now()>=K.retryAt)K={retryAt:0},K.promise=w1("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((X)=>{return X.anisotropy=8,X}).catch((X)=>{throw K.retryAt=Date.now()+30000,X}),J7.set($,K);return K.promise}var n3={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function Z7(){C2.envTier.value=Q1().surfaceDetail?I8.indexOf(J1.tier):0}Z7();g1(Z7);function K7($=Q1()){let K=$.textureSize>=1024;return{albedo:K?"materials-1k":"materials-preview",normal:K?"materials-normal-1k":null}}var E6=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],P6=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],X7={materialInfo:{value:E6.map(($)=>new l3.Vector4(...$))},materialMean:{value:P6.map(($)=>new l3.Vector4(...$))}},Y7=`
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
`;import*as h2 from"three";async function o3($="art/3d/"){let K=(P,b)=>G1($+P,{read:b,fetcher:f1}),X=new h2.TextureLoader,H=["geography","sinolc"].map((P)=>d8($+P+"-first.webp")||$+P+".webp"),I=(P)=>a1((b)=>w1(P,b?{cache:"reload"}:void 0)),[J,U,Q,D,W,V,Y]=await Promise.all([K("geography.json","json"),G1(p3($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:f1}),...H.map(I),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((P)=>I($+P))]),B=new h2.DataTexture(new Uint8Array([0,0,0,255]),1,1);B.needsUpdate=!0;let N=()=>{},G=new Set;function E(P,b,o=!1){if(G.has(P))return;G.add(P),X.load($+b,(s)=>{if(s.flipY=!1,s.generateMipmaps=!1,s.minFilter=h2.NearestFilter,s.magFilter=h2.NearestFilter,o)s.format=h2.RedFormat;s.needsUpdate=!0,d[P].value=s,N()},void 0,()=>G.delete(P))}let _=new Int16Array(U);if(_.length!==J.cols*J.rows)throw Error("Terrain dimensions");for(let P=1;P<J.cols;P++)_[P]+=_[P-1];for(let P=1,b=J.cols;P<J.rows;P++)for(let o=0;o<J.cols;o++,b++)_[b]+=_[b-J.cols]+(o?_[b-1]-_[b-J.cols-1]:0);let[j,F,A,O]=J.bounds,L=J.step;function z(P,b){let o=h2.MathUtils.clamp((P-j)/L,0,J.cols-1.00001),s=h2.MathUtils.clamp((b-F)/L,0,J.rows-1.00001),P2=Math.floor(o),j2=Math.floor(s),I2=j2*J.cols+P2,w=o-P2,w2=s-j2;if(w+w2<=1)return(_[I2]+(_[I2+1]-_[I2])*w+(_[I2+J.cols]-_[I2])*w2)/100;let W2=I2+J.cols+1;return(_[W2]+(_[W2-1]-_[W2])*(1-w)+(_[W2-J.cols]-_[W2])*(1-w2))/100}let S=new Float32Array(_.length*3);for(let P=0;P<J.rows;P++)for(let b=0;b<J.cols;b++){let o=P*J.cols+b;S[3*o]=j+L*b,S[3*o+1]=_[o]/100,S[3*o+2]=F+L*P}let Z2=new h2.BufferAttribute(S,3),t=new Int16Array(_.length*3);for(let P=0;P<J.rows;P++)for(let b=0;b<J.cols;b++){let o=P*J.cols+b,s=b>0?o-1:o,P2=b<J.cols-1?o+1:o,j2=P>0?o-J.cols:o,I2=P<J.rows-1?o+J.cols:o,w=(_[s]-_[P2])/(100*L*(P2-s||1)),w2=(_[j2]-_[I2])/(100*L*((I2-j2)/J.cols||1)),W2=Math.hypot(w,1,w2);t[3*o]=Math.round(w/W2*32767),t[3*o+1]=Math.round(32767/W2),t[3*o+2]=Math.round(w2/W2*32767)}let e=new h2.BufferAttribute(t,3,!0);for(let P of[D,W,V,Y])P.format=h2.RedFormat;for(let P of[Q,D,W,V,Y])P.flipY=!1,P.generateMipmaps=!1,P.minFilter=h2.NearestFilter,P.magFilter=h2.NearestFilter,P.needsUpdate=!0;if(H.some((P)=>P.includes("-first.webp")))z8.then(()=>Promise.all(["geography","sinolc"].map((P)=>I($+P+".webp")))).then(([P,b])=>{b.format=h2.RedFormat;for(let o of[P,b])o.flipY=!1,o.generateMipmaps=!1,o.minFilter=h2.NearestFilter,o.magFilter=h2.NearestFilter,o.needsUpdate=!0;d.cover.value.dispose(),d.sino.value.dispose(),d.cover.value=P,d.sino.value=b,N()},(P)=>console.warn("Full class rasters",$,P));let a=!1,f=!1,d={...C2,lawnField:{value:B},lawnReady:{value:0},sportCover:{value:Y},sportGrain:{value:B},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:B},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new h2.Vector3(1,1,1))},sceneClass:{value:V},sino:{value:D},evidence:{value:W},compareWater:{value:!1},satellite:{value:B},baseline:{value:0},outlines:{value:!0},cover:{value:Q},chm:{value:B},bounds:{value:new h2.Vector4(j,F,A-j,O-F)},base:{value:J.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1}},x=$==="art/tsinghua/"?{REGIONAL:1}:{},q=new h2.ShaderMaterial({uniforms:d,defines:x,vertexShader:`
    uniform vec4 bounds;varying vec3 ground,smoothNormal;varying vec2 mapUV;
    void main(){ground=position;smoothNormal=normal;mapUV=(position.xz-bounds.xy)/bounds.zw;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    ${k1}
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
    }`}),K2=new h2.Group,$2=72,B2=[],U2=new Uint32Array((J.cols-1)*(J.rows-1)*6),M=0,g=new h2.BufferAttribute(U2,1);for(let P=0;P<J.rows-1;P+=$2)for(let b=0;b<J.cols-1;b+=$2){let o=Math.min(b+$2,J.cols-1),s=Math.min(P+$2,J.rows-1),P2=M,j2=1/0,I2=-1/0;for(let W2=P;W2<=s;W2++)for(let _2=b;_2<=o;_2++){let D2=W2*J.cols+_2;if(j2=Math.min(j2,_[D2]),I2=Math.max(I2,_[D2]),W2===s||_2===o)continue;U2[M++]=D2,U2[M++]=D2+J.cols,U2[M++]=D2+1,U2[M++]=D2+J.cols,U2[M++]=D2+J.cols+1,U2[M++]=D2+1}let w=new h2.BufferGeometry;w.setAttribute("position",Z2),w.setAttribute("normal",e),w.setIndex(g),w.setDrawRange(P2,M-P2),w.boundingBox=new h2.Box3(new h2.Vector3(j+b*L,j2/100,F+P*L),new h2.Vector3(j+o*L,I2/100,F+s*L)),w.boundingSphere=w.boundingBox.getBoundingSphere(new h2.Sphere);let w2=new h2.Mesh(w,q);B2.push(w2),K2.add(w2)}let h=new h2.ShaderMaterial({uniforms:d,defines:{...x,SOLID:1},vertexShader:q.vertexShader,fragmentShader:q.fragmentShader}),i=[];for(let P=0;P<J.rows-1;P+=$2)for(let b=0;b<J.cols-1;b+=$2)i.push([b,P,Math.min(b+$2,J.cols-1),Math.min(P+$2,J.rows-1)]);B8.then(()=>L6(Q.image)).then((P)=>{if(!P)return;let b=i.map(([s,P2,j2,I2])=>{let w=Math.max(0,Math.floor(s/(J.cols-1)*P.width)-1),w2=Math.min(P.width-1,Math.ceil(j2/(J.cols-1)*P.width)+1),W2=Math.max(0,Math.floor(P2/(J.rows-1)*P.height)-1),_2=Math.min(P.height-1,Math.ceil(I2/(J.rows-1)*P.height)+1);for(let D2=W2>>4;D2<=_2>>4;D2++)for(let g2=w>>4;g2<=w2>>4;g2++)if(!P.full[D2*P.cols+g2])return!1;return!0});if(!b.some(Boolean))return;let o=new h2.Mesh(new h2.BufferGeometry,h);o.geometry.setAttribute("position",new h2.Float32BufferAttribute(new Float32Array(9),3)),o.geometry.setAttribute("normal",new h2.Float32BufferAttribute(new Float32Array(9),3)),o.frustumCulled=!1,M8(o,()=>{o.geometry.dispose(),B2.forEach((s,P2)=>{if(b[P2])s.material=h}),N()})}).catch((P)=>console.warn("Ground coverage",P));let l=new h2.BufferGeometry;l.setAttribute("position",Z2),l.setAttribute("normal",e),l.setIndex(g),l.boundingBox=B2.reduce((P,b)=>P.union(b.geometry.boundingBox),new h2.Box3),l.boundingSphere=l.boundingBox.getBoundingSphere(new h2.Sphere);let Y2=new h2.Mesh(l,q);Y2.visible=!1,K2.add(Y2);let V2=new Map;function X2(P){if(V2.has(P))return V2.get(P);let b=Math.ceil((J.cols-1)/P),o=Math.ceil((J.rows-1)/P),s=new Uint32Array(b*o*6),P2=0;for(let I2=0;I2<J.rows-1;I2+=P)for(let w=0;w<J.cols-1;w+=P){let w2=Math.min(w+P,J.cols-1),W2=Math.min(I2+P,J.rows-1),_2=I2*J.cols+w,D2=I2*J.cols+w2,g2=W2*J.cols+w,S2=W2*J.cols+w2;s[P2++]=_2,s[P2++]=g2,s[P2++]=D2,s[P2++]=g2,s[P2++]=S2,s[P2++]=D2}let j2=new h2.BufferAttribute(s.subarray(0,P2),1);return V2.set(P,j2),j2}return{mesh:K2,height:z,info:J,thematic:d,merge(P,b=1){let o=b===!0?2:b||1,s=o>1?X2(o):g;if(l.index!==s)l.setIndex(s);if(Y2.visible===P)return;Y2.visible=P;for(let P2 of B2)P2.visible=!P},detail(P,b,o){if(P<0.6&&!f)f=!0,a1(()=>w1($+"lawn-field.webp",{priority:"low"})).then((s)=>{s.format=h2.RedFormat,s.generateMipmaps=!1,s.minFilter=h2.LinearFilter,s.magFilter=h2.LinearFilter,s.needsUpdate=!0,d.lawnField.value=s,d.lawnReady.value=1,N()}).catch(()=>{f=!1});if(P>=0.16||d.sportReady.value||a)return;if(!J.sportsBounds?.some(([s,P2,j2,I2])=>b.x+o>=s&&b.x-o<=j2&&b.z+o>=P2&&b.z-o<=I2))return;a=!0,O3("athletics-grain").then((s)=>{d.sportGrain.value=s,d.sportReady.value=1,N()}).catch(()=>{}).finally(()=>{a=!1})},onChange(P){N=P},set(P,b){if(P==="baseline"&&b===1)E("satellite","sentinel-rgb.webp");if(P==="canopyHeights"&&b)E("chm","canopy.png",!0);if((P==="contours"||P==="districtView")&&b)E("districtTex","districts.png");d[P].value=b}}}async function L6($){let K=$?.width,X=$?.height;if(!K||!X||typeof OffscreenCanvas!=="function")return null;let H=Math.ceil(K/16),I=Math.ceil(X/16),J=new Uint8Array(H*I).fill(1),U=128,Q=new OffscreenCanvas(K,U),D=Q.getContext("2d",{willReadFrequently:!0});if(!D)return null;for(let W=0;W<X;W+=U){let V=Math.min(U,X-W);D.clearRect(0,0,K,U),D.drawImage($,0,W,K,V,0,0,K,V);let Y=D.getImageData(0,0,K,V).data;for(let B=0;B<V;B++){let N=(W+B>>4)*H,G=B*K*4;for(let E=0;E<K;E++)if(Y[G+E*4+3]<1)J[N+(E>>4)]=0}await new Promise((B)=>setTimeout(B,0))}return{width:K,height:X,cols:H,full:J}}import*as W1 from"three";function Q7($,K){let{band:X,stroke:H,crossing:I,polygon:J,guideArrow:U}=K;for(let Q of $){let _=function(F,A,O){if(!E.has(F))E.set(F,{type:A,points:[]});E.get(F).points.push(O)},j=function(F=new Set){for(let[A,O]of E)if(!F.has(A)){if(O.points.length>=2)H(O.type,O.points);E.delete(A)}},D=Q.sections,W=Q.axis==="x",V=Q.name==="成府路",Y=(F,A)=>W?[F,A]:[A,F],B=(F)=>Q.openings.some(([A,O])=>F>=A&&F<=O),N=(F,A,O)=>{let[L,z,S,Z2,t]=F;return Y(L,A<0?z+(S-z)*O:Z2+(t-Z2)*O)};for(let F of Q.links){let A=F.kind==="footway",O=F.kind==="cycleway";K.link(F.points,A?2.2:O?3.3:F.kind==="service"?4.2:6,A?"#b9b2a2":O?"#93958d":"#777a76",A?2:1)}let G=(F,A)=>Q.shoulderOpenings[F].some(([O,L])=>A>=O&&A<=L),E=new Map;for(let F=0;F<D.length;F++){let t=function(e,a,f){Z2.add(e),_(e,a,f)},[A,O,L,z,S]=D[F];if(F){let[e,a,f,d,x]=D[F-1],q=(A+e)/2,K2=($2,B2,U2,M,g,h,i)=>X(Y(e,$2),Y(e,B2),Y(A,U2),Y(A,M),g,h,i);K2(a,x,S,O,"#757775",0.09,1);{if(!B(q)&&(d-f>0.45||z-L>0.45))K2(f,d,z,L,V?"#b5b2a5":"#9caa82",0.115,V?2:1);if(!W&&!G(1,q)){let $2=(B2)=>B2<135?1.15+0.8*Math.max(0,(B2+460)/595):2.1;K2(x,x+$2(e),S+$2(A),S,"#b8ad9c",0.074,2)}else if(V)for(let $2 of[-1,1]){if(G($2<0?0:1,q))continue;let B2=$2<0?a:x,U2=$2<0?O:S;K2(B2,B2+$2*1.5,U2+$2*1.5,U2,"#a4a58a",0.092,1),K2(B2+$2*1.5,B2+$2*4.7,U2+$2*4.7,U2+$2*1.5,"#999a93",0.087,1)}}}if(B(A)){j();continue}let Z2=new Set;if(z-L<0.45)t("center","opposing",Y(A,(z+L)/2));for(let e of[-1,1]){let a=e<0?O:S;if(!G(e<0?0:1,A))t("edge"+e,"edge",Y(A,a-e*0.28));if(Q.dividedRuns.some(([d,x,q])=>d===e&&A>=x&&A<=q)){let d=Q.dividedLanes;for(let x=1;x<d;x++)t(e+"lane"+x,"lane",N(D[F],e,x/d))}else if(W)t("cycle"+e,"edge",Y(A,a-e*2.65));if(F%22===12){let d=(W?1:-1)*e;U(N(D[F],e,0.5),W?[d,0]:[0,d])}}j(Z2)}j();for(let F of Q.crossingStations){let A=D.findIndex((t)=>t[0]>=F);if(A<=0)continue;let O=D[A-1],L=D[A],z=(F-O[0])/(L[0]-O[0]),S=(t)=>O[t]+z*(L[t]-O[t]),Z2=S(3)-S(2)>1?[[S(1),S(2)],[S(3),S(4)]]:[[S(1),S(4)]];for(let[t,e]of Z2)I([Y(F,t+0.25),Y(F,e-0.25)],4);for(let t of[-1,1]){let e=(W?1:-1)*t,a=F-e*4.1,f=t<0?S(1):S(3),d=t<0?S(2):S(4);H("stop",[Y(a,f+0.25),Y(a,d-0.25)])}}if(!W){let F=D.find((S)=>S[0]>=144),A=D.find((S)=>S[0]>=168),O=(F[2]+F[3])/2,L=(A[2]+A[3])/2,z=(S)=>Y(F[0]+(A[0]-F[0])*S,O+(L-O)*S);for(let S=1;S<11;S++){let Z2=S/11,[t,e]=z(Z2),a=Z2*1.75;J([[t-a,e+0.85],[t+a,e-0.85],[t+a,e-0.55],[t-a,e+1.15]],"#e2decd",0.158)}}}}function B7($,K){let{stroke:X,polygon:H,profile:I,atDistance:J,flat:U,quad:Q,beam:D}=K;for(let W of $.edges)X("seam",W);for(let W of $.observedEdges)X("curbJoint",W);for(let W of $.parking)H(W.ring,"#96948b",0.074);for(let W of $.bikes)H(W.ring,"#b2aa9b",0.074);for(let W of $.parking)for(let V of W.rows)X("parking",V);for(let W of $.bikes)for(let[V,Y]of W.rows){let B=U(...V,0.73),N=U(...Y,0.73);D(U(...V,0.07),B,0.052,"#827e72"),D(B,N,0.052,"#a29e92"),D(N,U(...Y,0.07),0.052,"#827e72")}for(let W of $.stairs){let V=I(W.points,1.25),Y=V.at(-1).d,B=W.count||Math.max(2,Math.round(Y/0.43)),N=(_,j)=>[-1,1].map((F)=>U(_.x+F*_.nx*W.width/2,_.z+F*_.nz*W.width/2,j)),G=N(V[0],0.085),E;for(let _=1;_<=B;_++){let j=N(J(V,_*Y/B),0.085),F=Math.max(...[...G,...j].map((O)=>O[1])),A=([O,,L],z)=>[O,z,L];if(Q(A(G[0],F),A(G[1],F),A(j[1],F),A(j[0],F),_%2?"#b1aa97":"#b9b19e"),E!==void 0)Q(A(G[0],E),A(G[1],E),A(G[1],F),A(G[0],F),"#948d7c");E=F,G=j}}for(let W of $.fixtures){let[V,Y]=W.p;if(W.type==="bollard"){D(U(V,Y,0.04),U(V,Y,0.85),0.18,"#787971");continue}let[B,N]=W.dir,G=(E,_,j)=>U(V+E*B-_*N,Y+E*N+_*B,j);if(D(G(-1.4,0,0),G(-1.4,0,2.4),0.08,"#827f73"),D(G(-1.4,0,1.8),G(-1.4,0,2.35),0.34,"#78968c"),W.bench)D(G(-0.8,0,0.48),G(0.8,0,0.48),0.31,"#928978");if(W.shelter){for(let E of[-1.6,1.6])D(G(E,0.5,0),G(E,0.5,2.35),0.09,"#83887f");Q(G(-2,-0.8,2.38),G(2,-0.8,2.38),G(2,0.8,2.48),G(-2,0.8,2.48),"#9caca6")}}}var R3={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function W7($,K,X=R3.crosswalk.depth,H){let{bar:I,gap:J}=R3.crosswalk,U=$.at(-1).d,Q=Math.floor((U+J)/(I+J)),D=(U-(Q-1)*(I+J))/2,W=[];for(let V=0;V<Q;V++){let Y=K($,D+V*(I+J)),[B,N]=H||[Y.nx,Y.nz],G=X/(2*Math.hypot(B,N));W.push([[-1,1].map((E)=>[Y.x+E*B*G,Y.z+E*N*G]),I])}return W}var O6={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function s3({center:$,direction:K,length:X,movement:H}){let I=Math.hypot(...K),J=K[0]/I,U=K[1]/I;return O6[H].map(([Q,D])=>[$[0]+X*(D*J+Q*U),$[1]+X*(D*U-Q*J)])}var T8="#eee9d9",C3="#c7c6b6",i3=new Map;function t1($){if(!i3.has($))i3.set($,[1,3,5].map((K)=>parseInt($.slice(K,K+2),16)/255));return i3.get($)}var H7="#6b6d6a",R6="#999791";async function N7(){let $=d8("art/environment/city-first.webp"),[K,X,H]=await Promise.all([G1("art/3d/surfaces.json",{fetcher:f1}),G1("data/zhongguancun-avenue.json",{fetcher:f1}),a1((U)=>w1($||"art/environment/city-preview.webp?v=16200",U?{cache:"reload"}:void 0))]);H.anisotropy=4,C2.envCityMap.value=H,H.userData.standIn=Boolean($);let I=(U)=>G1(U,{read:"blob"}).then((Q)=>new Response(Q.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),J=B8.then(()=>Promise.all([I("art/3d/paving.bin.gz"),I("art/3d/bridge-decks.bin.gz")])).then(([U,Q])=>({packed:U,deckBuffer:Q}));return{data:K,avenue:X,context:H,heavy:J}}function V7($,K,X,H,{data:I,avenue:J,context:U,heavy:Q}){let D=U,{height:W}=K,V=new W1.Group,Y=new W1.Group,B=new W1.Group,N=new Map;$.add(V,Y),B.visible=!1,V.add(B);let[G,E,_,j]=P8,F=new W1.PlaneGeometry(_-G,j-E,180,150);F.rotateX(-Math.PI/2),F.translate((_+G)/2,0,(E+j)/2);let A=F.attributes.position;for(let x=0;x<A.count;x++)A.setY(x,H(A.getX(x),A.getZ(x))-0.7);let O=new W1.ShaderMaterial({uniforms:K.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}",fragmentShader:`${k1}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`}),L=new W1.Mesh(F,O);L.renderOrder=n0,$.add(L);let z=!1,S=0;if(D.userData.standIn)z8.then(()=>a1(()=>w1("art/environment/city-preview.webp?v=16200"))).then((x)=>{if(x.anisotropy=4,C2.envCityMap.value===D)C2.envCityMap.value=x,X();D.dispose(),D=x},(x)=>console.warn("City map",x));function Z2(x){let q=Q1().textureSize>=1024?6:3;if(z||x>q||Date.now()<S)return;z=!0,B3.then(()=>w1("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((K2)=>{K2.anisotropy=4,C2.envCityMap.value=K2,D.dispose(),X()},()=>{z=!1,S=Date.now()+30000})}let t=[],e=!1,f={data:I,roads:V,sports:Y,outer:L,guide:B,detail:Z2,setWide:(x)=>{e=x;for(let q of t)q.setWide(x)}};Promise.all([Q,q8()]).then(([x])=>d(x)).catch((x)=>console.error("Campus surfaces",x));function d({packed:x,deckBuffer:q}){function K2(T,k,p,y,r,H2=0){let G2=T.id+":"+Math.floor(k[0]/175)+","+Math.floor(k[2]/175),A2=N.get(G2);if(!A2)A2={group:T,p:[],c:[],k:[]},N.set(G2,A2);A2.p.push(...k,...p,...y),A2.c.push(...r,...r,...r),A2.k.push(H2,H2,H2)}function $2(T,k,p){return[T,W(T,k)+p,k]}function B2(T,k,p,y,r,H2,G2=0){K2(T,k,p,y,H2,G2),K2(T,k,y,r,H2,G2)}let U2=new W1.ShaderMaterial({side:W1.DoubleSide,uniforms:K.thematic,vertexShader:`
    attribute vec3 tint;attribute float surface;varying vec3 ink,p;varying float k;
    void main(){p=position;ink=tint;k=surface;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`
    ${k1}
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
    }`});function M(T,k=2.4){let p=[],y=0;for(let r=1;r<T.length;r++){let[H2,G2]=T[r-1],[A2,L2]=T[r],z2=A2-H2,Q2=L2-G2,R2=Math.hypot(z2,Q2);if(R2<0.003)continue;let p2=Math.ceil(R2/k);for(let f2=0;f2<p2;f2++)p.push([H2+z2*f2/p2,G2+Q2*f2/p2,y+R2*f2/p2]);y+=R2}if(y)p.push([...T.at(-1),y]);return p.map(([r,H2,G2],A2)=>{let L2=p[Math.max(0,A2-1)],z2=p[Math.min(p.length-1,A2+1)],Q2=z2[0]-L2[0],R2=z2[1]-L2[1],p2=Math.hypot(Q2,R2)||1;return{x:r,z:H2,d:G2,nx:-R2/p2,nz:Q2/p2}})}function g(T,k,p){let y=T.x+k*T.nx,r=T.z+k*T.nz;return[y,p===null?W(y,r):p,r]}function h(T,k,p){let y={};for(let r of["x","z","nx","nz","d"])y[r]=T[r]+(k[r]-T[r])*p;return y}function i(T,k,p,y,r,H2,G2=0,A2=null){let L2=t1(r);for(let z2=1;z2<k.length;z2++){let Q2=k[z2-1],R2=k[z2];if(R2.d<=Q2.d)continue;for(let p2=Q2.d;p2<R2.d-0.00001;){let f2=A2?A2[0]+A2[1]:1,u=p2-Math.floor((p2+0.0000001)/f2)*f2,E2=!A2||u<A2[0]-0.0000001,k2=A2?Math.min(R2.d,p2-u+(E2?A2[0]:f2)):R2.d;if(E2){let u2=h(Q2,R2,(p2-Q2.d)/(R2.d-Q2.d)),n2=h(Q2,R2,(k2-Q2.d)/(R2.d-Q2.d)),x2=[[u2,-1],[u2,1],[n2,1],[n2,-1]].map(([v2,K1])=>{let d2=g(v2,p+K1*y/2,null);return d2[1]+=H2,d2});B2(T,...x2,L2,G2)}p2=k2}}}function l(T,k,p,y,r){let H2=new W1.Vector3(...k),G2=new W1.Vector3(...p),A2=G2.clone().sub(H2).normalize(),L2=new W1.Vector3().crossVectors(A2,Math.abs(A2.y)>0.9?new W1.Vector3(1,0,0):new W1.Vector3(0,1,0)).normalize().multiplyScalar(y/2),z2=new W1.Vector3().crossVectors(A2,L2).normalize().multiplyScalar(y/2),Q2=(u)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([E2,k2])=>u.clone().addScaledVector(L2,E2).addScaledVector(z2,k2).toArray()),R2=Q2(H2),p2=Q2(G2),f2=t1(r);for(let u=0;u<4;u++)B2(T,R2[u],R2[(u+1)%4],p2[(u+1)%4],p2[u],f2);B2(T,...p2,f2)}let Y2=new DataView(x);for(let T=0;T<Y2.byteLength;T+=14){let k=Y2.getUint16(T+12,!0),p=[0,4,8].map((y)=>$2(Y2.getInt16(T+y,!0)/16,Y2.getInt16(T+y+2,!0)/16,0.032));K2(V,...p,t1(k===1?H7:k===4?"#a09b90":R6),k)}let V2=new DataView(q);for(let T=0;T<V2.byteLength;T+=40){if(V2.getUint8(T+39))continue;let k=[0,12,24].map((p)=>[0,4,8].map((y)=>V2.getFloat32(T+p+y,!0)));K2(V,...k,[36,37,38].map((p)=>V2.getUint8(T+p)/255))}function X2(T,k){let p=1;while(p<T.length-1&&T[p].d<k)p++;let y=T[p-1],r=T[p];return h(y,r,W1.MathUtils.clamp((k-y.d)/(r.d-y.d),0,1))}function P(T,k,p=0){let y=R3[T];i(V,k,p,y.width,y.color||T8,y.lift??0.158,0,y.pattern)}function b(T,k,p){for(let[y,r]of W7(M(T,1),X2,k,p))i(V,M(y,1),0,r,"#dedbcc",0.162)}function o(T,k,p){let y=W1.ShapeUtils.triangulateShape(T.map(([r,H2])=>new W1.Vector2(r,H2)),[]);for(let r of y)K2(V,...r.map((H2)=>$2(...T[H2],p)),t1(k))}let s=J.sections,P2=(T)=>J.openings.some(([k,p])=>T>=k&&T<=p);function j2(T,k,p){return $2(T,k,p)}function I2(T,k){if(k<s[0][0]||k>s.at(-1)[0])return!1;let p=Math.min(s.length-1,Math.round((k-s[0][0])/2));return T>=s[p][1]-0.45&&T<=s[p][3]+0.45}function w(T,k){let p=T.findIndex((G2)=>G2[0]>=k);if(p<=0)return p===0?T[0]:T.at(-1);let y=T[p-1],r=T[p],H2=(k-y[0])/(r[0]-y[0]);return y.map((G2,A2)=>G2+(r[A2]-G2)*H2)}let w2=J.junction.verges;for(let T=1;T<s.length;T++){let[k,p,,y]=s[T-1],[r,H2,,G2]=s[T];if(k<w2[0][0]||r>w2.at(-1)[0]||P2((k+r)/2))continue;let[,A2,L2]=w(w2,k),[,z2,Q2]=w(w2,r);for(let[R2,p2,f2,u]of[[A2,p,H2,z2],[y,L2,Q2,G2]])B2(V,$2(R2,k,0.052),$2(p2,k,0.052),$2(f2,r,0.052),$2(u,r,0.052),t1("#9a958b"),2)}for(let T of J.sides){let k=M(T.points,1.7),p=T.kind==="footway",y=T.kind==="cycleway";i(V,k,0,p?2.45:y?3.1:4.4,p?"#9c968c":y?"#878883":H7,0.067,p?2:1)}for(let T=1;T<s.length;T++){let[k,p,y,r]=s[T-1],[H2,G2,A2,L2]=s[T],z2=(Q2,R2,p2,f2,u,E2,k2)=>{let u2=Math.max(1,Math.ceil(Math.max(Math.abs(R2-Q2),Math.abs(p2-f2))/2));for(let n2=0;n2<u2;n2++){let x2=n2/u2,v2=(n2+1)/u2;B2(V,j2(Q2+(R2-Q2)*x2,k,u),j2(Q2+(R2-Q2)*v2,k,u),j2(f2+(p2-f2)*v2,H2,u),j2(f2+(p2-f2)*x2,H2,u),t1(E2),k2)}};if(z2(p,y,A2,G2,0.09,"#767875",1),z2(y,r,L2,A2,0.09,"#777975",1),!P2((k+H2)/2))z2(y-0.22,y+0.22,A2+0.22,A2-0.22,0.16,"#c2baa1",0),z2(p-0.16,p+0.1,G2+0.1,G2-0.16,0.12,"#a8a596",0),z2(r-0.1,r+0.16,L2+0.16,L2-0.1,0.12,"#a8a596",0);if(T%28===0&&!P2(k))for(let[Q2,R2]of[[(p+y)/2,1],[(y+r)/2,-1]]){let p2=(u,E2)=>$2(Q2+E2,k+R2*u,0.18),f2=t1("#afd6d9");B2(B,p2(-1.9,-0.18),p2(-1.9,0.18),p2(0.3,0.18),p2(0.3,-0.18),f2),K2(B,p2(0.3,-0.72),p2(0.3,0.72),p2(2,0),f2)}}for(let T of J.markings)if(T.type==="crosswalk")b(T.points,T.depth,T.axis);else if(T.type==="arrow")o(s3(T),T8,0.16);else P(T.type,M(T.points,1.4));let W2={profile:M,atDistance:X2,flat:$2,crossing:b,polygon:o,link:(T,k,p,y)=>i(V,M(T,1.8),0,k,p,0.068,y),stroke:(T,k)=>P(T,M(k,1.4)),beam:(T,k,p,y)=>l(V,T,k,p,y),quad:(T,k,p,y,r)=>B2(V,T,k,p,y,t1(r)),band:(T,k,p,y,r,H2,G2)=>{let A2=Math.max(1,Math.ceil(Math.max(Math.hypot(k[0]-T[0],k[1]-T[1]),Math.hypot(p[0]-y[0],p[1]-y[1]))/2)),L2=(z2,Q2,R2)=>$2(z2[0]+(Q2[0]-z2[0])*R2/A2,z2[1]+(Q2[1]-z2[1])*R2/A2,H2);for(let z2=0;z2<A2;z2++)B2(V,L2(T,k,z2),L2(T,k,z2+1),L2(y,p,z2+1),L2(y,p,z2),t1(r),G2)},guideArrow:(T,k)=>{let p=s3({center:T,direction:k,length:3.6,movement:"through"}),y=W1.ShapeUtils.triangulateShape(p.map(([r,H2])=>new W1.Vector2(r,H2)),[]);for(let r of y)K2(B,...r.map((H2)=>$2(...p[H2],0.18)),t1("#afd6d9"))}};Q7(I.citySections,W2),B7(I.campusStreets,W2);function _2(T,k){return I.citySections.some((p)=>{let[y,r]=p.axis==="x"?[T,k]:[k,T];if(y<p.sections[0][0]||y>p.sections.at(-1)[0])return!1;let[,H2,,,G2]=w(p.sections,y);return r>=H2-1&&r<=G2+1&&p.crossingStations.some((A2)=>Math.abs(A2-y)<9)})}for(let{p:T,axis:k,width:p}of I.crossings){let[y,r]=T,[H2,G2]=k,A2=-G2,L2=H2;if(I2(y,r)||_2(y,r))continue;b([[y-A2*p/2,r-L2*p/2],[y+A2*p/2,r+L2*p/2]],3.3)}for(let T of I.imagePaint.filter((k)=>!I2(...k.points[0])))i(V,M(T.points),0,T.width,T.color,0.121);for(let[,T]of I.curbs){let k=M(T,1);for(let p=1;p<k.length;p++){let y=k[p-1],r=k[p];l(V,[y.x,W(y.x,y.z)+0.12,y.z],[r.x,W(r.x,r.z)+0.12,r.z],0.145,"#bab6a6")}}let D2=[];for(let{p:T,axis:k,width:p}of I.signals){if(D2.some((z2)=>Math.hypot(z2[0]-T[0],z2[1]-T[1])<9))continue;D2.push(T);let[y,r]=k,H2=T[1]+y*(p/2+0.8),G2=T[0]-r*(p/2+0.8);if(I2(...T)){let[,z2,,Q2]=w(s,H2);G2=r>0?z2-0.7:Q2+0.7}let A2=W(G2,H2);l(V,[G2,A2,H2],[G2,A2+4.5,H2],0.14,C3);let L2=[G2+r*2.8,A2+4.35,H2-y*2.8];l(V,[G2,A2+4.35,H2],L2,0.13,C3),l(V,[L2[0],L2[1]-0.72,L2[2]],L2,0.3,"#404845");for(let z2=0;z2<3;z2++){let Q2=[L2[0]-y*0.17,L2[1]-0.13-0.23*z2,L2[2]-r*0.17];l(V,Q2,[Q2[0]-y*0.05,Q2[1],Q2[2]-r*0.05],0.13,["#ad7465","#a79764","#688b75"][z2])}}let g2=new Map,S2=(T)=>T.join(",");for(let T of I.bridges.filter((k)=>k.part==="span")){let k=Math.max(...T.points.map(([p,y])=>W(p,y)))+5.15;for(let p of T.points)g2.set(S2(p),k)}for(let T of I.bridges){let k=T.part==="stairs",p=T.points,y=M(p,k?0.38:1.4);if(!y.length)continue;let r=y.at(-1).d,H2=g2.get(S2(p[0]))??W(...p[0])+5.15,G2=W(...p.at(-1))+0.1,A2=Math.max(1,Math.round((H2-G2)/0.155)),L2=(Q2)=>k?H2+(G2-H2)*Math.round(Q2/r*A2)/A2:H2,z2=-10;for(let Q2=0;Q2<y.length;Q2++){let R2=y[Q2],p2=L2(R2.d);if(Q2){let f2=y[Q2-1],u=L2(f2.d),E2=t1("#aea99b"),k2=T.width/2,u2=g(f2,-k2,u),n2=g(f2,k2,u),x2=g(R2,k2,u),v2=g(R2,-k2,u);if(B2(V,u2,n2,x2,v2,E2),k&&u!==p2)B2(V,v2,x2,g(R2,k2,p2),g(R2,-k2,p2),t1("#877f70"));for(let K1 of[-1,1]){let d2=K1*k2;B2(V,g(f2,d2,u),g(R2,d2,u),g(R2,d2,p2-0.38),g(f2,d2,u-0.38),t1("#837d70"));for(let U1 of[0.52,1.08])l(V,g(f2,d2,u+U1),g(R2,d2,p2+U1),0.078,C3)}}if(R2.d-z2>=2.05||Q2===y.length-1){for(let f2 of[-1,1])l(V,g(R2,f2*T.width/2,p2),g(R2,f2*T.width/2,p2+1.08),0.086,C3);z2=R2.d}}if(!k)for(let Q2 of[y[0],y.at(-1)])l(V,[Q2.x,W(Q2.x,Q2.z),Q2.z],[Q2.x,H2-0.38,Q2.z],0.6,"#959184")}for(let[T,k]of I.sportsPaint)i(Y,M(k,1.65),0,T,T8,0.082);for(let[T,k,p,y]of I.goals){let r=W((T[0]+k[0])/2,(T[1]+k[1])/2)+0.055,H2=(G2,A2,L2=0)=>[G2[0]-p[0]*L2,r+A2,G2[1]-p[1]*L2];for(let G2 of[T,k])l(Y,H2(G2,0),H2(G2,y),0.1,T8),l(Y,H2(G2,y),H2(G2,y*0.77,1.1),0.07,T8),l(Y,H2(G2,y*0.77,1.1),H2(G2,0,1.5),0.07,T8);l(Y,H2(T,y),H2(k,y),0.1,T8),l(Y,H2(T,y*0.77,1.1),H2(k,y*0.77,1.1),0.07,T8)}let t2=new Map;for(let T of N.values()){if(!t2.has(T.group))t2.set(T.group,[]);t2.get(T.group).push({position:T.p,tint:T.c,surface:T.k})}for(let[T,k]of t2)t.push(_3(T,U2,k,{position:3,tint:3,surface:1}));for(let T of t)T.setWide(e);for(let T of[V,Y])T.traverse((k)=>{if(k.isMesh)k.renderOrder=E3});N.clear(),X()}return f}import*as n8 from"three";function D7($,K,X,H,I,J,U){let Q=window.CAMPUS,D=[],W=new n8.Vector3,V=null;function Y(q){if(!U||q.button>0)return;V={id:q.currentTarget.dataset.id,x:q.clientX,y:q.clientY,pointer:q.pointerId},U.dispatchEvent(new PointerEvent("pointerdown",q)),q.preventDefault()}addEventListener("pointerup",(q)=>{if(!V||q.pointerId!==V.pointer)return;let{id:K2,x:$2,y:B2}=V;if(V=null,K2&&Math.hypot(q.clientX-$2,q.clientY-B2)<6)setTimeout(()=>I(K2))},!0),addEventListener("pointercancel",()=>{V=null});let B=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function N(q){let K2=K.get(q.id);if(K2){let B2=q.campus==="thu"&&q.point;return new n8.Vector3(B2?B2[0]:K2.origin[0],K2.bounds[4]+1.3,B2?B2[1]:K2.origin[2])}let $2=q.point;if(!$2){let B2=(q.x-Q.screenOrigin[0])/2.1213203436,U2=(q.y-Q.screenOrigin[1])/1.0606601718;$2=[(B2+U2)/2,(U2-B2)/2]}return new n8.Vector3($2[0],H.height(...$2)+0.5,$2[1])}let G={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},E=Object.fromEntries(Object.entries(G).filter(([,q])=>q)),_=new Map;for(let q of $.values()){let K2=N(q);if(!Number.isFinite(K2.x)||!Number.isFinite(K2.z))continue;let $2=B.indexOf(q.district);_.set(q.id,{id:q.id,name:q.name,short:E[q.id],district:q.district,pt:K2,rank:X.has(q.id)||q.major?-1:$2<0?6:$2,known:!["未命名","待核","未核名","地图单体"].some((B2)=>q.name.includes(B2)),source:q.source,title:[q.name,...q.aliases||[]].join(" · ")})}let j=new Map,F=new Map,A=(q,K2)=>Math.floor(q/30)+","+Math.floor(K2/30);for(let q of _.values()){let K2=A(q.pt.x,q.pt.z);if(!F.has(K2))F.set(K2,[]);F.get(K2).push(q)}for(let q of _.values()){let K2=Math.floor(q.pt.x/30),$2=Math.floor(q.pt.z/30);for(let B2=-1;B2<=1;B2++)for(let U2=-1;U2<=1;U2++)for(let M of F.get(K2+B2+","+($2+U2))||[]){if(M===q||q.name.length<2||M.name.length<2||!(q.name.includes(M.name)||M.name.includes(q.name)))continue;if((q.pt.x-M.pt.x)**2+(q.pt.z-M.pt.z)**2>900)continue;if(!j.has(q.id))j.set(q.id,[]);j.get(q.id).push(M.id)}}let O=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],L=[..._.values()].sort((q,K2)=>q.rank-K2.rank),z=O.map(([q,K2])=>_.has(q)?{..._.get(q),name:K2||_.get(q).name,priority:!0}:null).filter(Boolean),S=new Set(z.map((q)=>q.id)),Z2=L.filter((q)=>$.get(q.id)?.major&&!S.has(q.id)),t=420,e={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},a=[..._.values()].filter((q)=>q.known&&((q.id in G)||(q.district in e))&&!S.has(q.id)&&q.name.length>=2&&q.name.length<=12).map((q)=>({...q,weight:q.id in G?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(q.name)?0.8:e[q.district]})),f=H.info.labels.map(([q,K2,$2])=>({pt:new n8.Vector3(q,$2-H.info.datum+0.12,K2),n:$2,name:$2+" m"})),d=H.info.laser.map(([q,K2,$2,B2,U2,M,g])=>({pt:new n8.Vector3(q,H.height(q,K2)+0.3,K2),name:$2.toFixed(2)+" m · "+B2,title:U2+" · "+M+" · "+g}));function x(q,K2,$2,B2,U2){let{clientWidth:M,clientHeight:g}=K2,h=U2.density==="major",i=[],l=new Set,Y2=new Set,V2=0,X2=M<600?12:28,P=M<600?42:55;function b(w,w2,W2=!1){if(!w)return;if(W.copy(w.pt),U2.flat&&w2==="name")W.y=H.height(W.x,W.z)+0.5;if(W.project(q),W.z<-1||W.z>1||Math.abs(W.x)>1||W.y<-1||!W2&&W.y>1)return;let _2=w2==="minor";if(_2)w2="name";let D2=(W.x+1)*M/2,g2=W2?Math.max(40,(1-W.y)*g/2):(1-W.y)*g/2,S2=(w.name.length*(_2?10.5:w2==="name"||w2==="zone"?12:6.5)+(_2?12:16))/2;if(D2<S2||D2>M-S2||g2<23||g2>g-8)return;if(!W2&&h&&w2==="name"&&(g2<Math.min(80,g*0.16)||g2>g-Math.min(95,g*0.12)))return;let t2=_2?6:h?X2:4,T=_2?26:h?P:25;if(!W2&&(l.has(w.name)||j.get(w.id)?.some((G2)=>Y2.has(G2))||i.some(([G2,A2,L2])=>Math.abs(G2-D2)<L2+S2+t2&&Math.abs(A2-g2)<T)))return;let k=D[V2];if(!k)k=document.createElement("button"),k.type="button",k.onpointerdown=Y,k.onclick=(G2)=>{if((!U||G2.detail===0)&&k.dataset.id)I(k.dataset.id)},D.push(k),J.append(k);if(V2++,k.hidden)k.hidden=!1;let p=w2==="name"?"marker"+(w.id===B2?" selected":_2?" minor":""):"height-label "+w2;if(k.className!==p)k.className=p;if(k.textContent!==w.name)k.textContent=w.name;let y=w.title||w.name,r=w.id||"",H2=w2==="name"?0:-1;if(k.title!==y)k.title=y;if(k.dataset.id!==r)k.dataset.id=r;if(k.tabIndex!==H2)k.tabIndex=H2;if(k.style.translate=Math.round(D2)+"px "+Math.round(g2)+"px",i.push([D2,g2,S2]),w2==="name"){if(l.add(w.name),w.id)Y2.add(w.id)}}let o=U2.density!=="none";if(o&&U2.zones)for(let w of U2.zones)b(w,"zone");if(o){let w=_.get(B2),w2=U2.focusPin?.id===B2?U2.focusPin.pt:null,W2=w&&U2.top?.(B2);b(w&&w2?{...w,pt:w2}:w&&W2>w.pt.y-1.3?{...w,pt:w.pt.clone().setY(W2+1.3)}:w,"name",!0)}if(U2.laser)for(let w of d)b(w,"laser");if(U2.contours){for(let w of f)if(w.n%U2.interval===0)b(w,"contour")}let s=K.get(B2)?.bounds||$.get(B2)?.bounds,P2=s?(w)=>w.x>s[0]-4&&w.x<s[3]+4&&w.z>s[2]-4&&w.z<s[5]+4:()=>!1,j2=L;if(U2.density==="major"){for(let w of Z2)W.copy(w.pt).project(q),w.distance=W.x**2+W.y**2;j2=[...z,...Z2.sort((w,w2)=>w.distance-w2.distance)]}let I2=Math.max(4,Math.min(10,Math.round(M*g/60000)+1));if(o)for(let w of j2){if(U2.density==="major"&&l.size>=I2)break;if(!w.known||w.id===B2||P2(w.pt)||!w.priority&&($2>680&&w.rank>4||$2>350&&w.rank>7))continue;b(w,"name")}if(o&&U2.density==="major"&&$2<t){let w=$2*1.3,w2=U2.center?.x??0,W2=U2.center?.z??0,_2=[];for(let S2 of a){if($2>260&&S2.weight>0.3||Math.abs(S2.pt.x-w2)>w||Math.abs(S2.pt.z-W2)>w||Y2.has(S2.id)||S2.id===B2||P2(S2.pt))continue;if(W.copy(S2.pt).project(q),Math.abs(W.x)>0.92||Math.abs(W.y)>0.92)continue;_2.push([S2.weight+Math.hypot(W.x,W.y*0.8),S2])}_2.sort((S2,t2)=>S2[0]-t2[0]);let D2=M<600?5:9,g2=0;for(let[,S2]of _2){if(g2>=D2)break;let t2=V2;if(b(S2.short?{...S2,name:S2.short}:S2,"minor"),V2>t2)g2++}}for(let w=V2;w<D.length;w++)if(!D[w].hidden)D[w].hidden=!0}return{render:x,anchor:N}}import{Controls as C6,MOUSE as s8,Quaternion as G7,Spherical as U7,TOUCH as o8,Vector2 as W8,Vector3 as A8,Plane as q6,Ray as T6,MathUtils as S6}from"three";var M7={type:"change"},a3={type:"start"},A7={type:"end"},q3=new T6,I7=new q6,j6=Math.cos(70*S6.DEG2RAD),S1=new A8,s1=2*Math.PI,H1={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r3=0.000001;class t3 extends C6{constructor($,K=null){super($,K);if(this.state=H1.NONE,this.enabled=!0,this.target=new A8,this.cursor=new A8,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:s8.ROTATE,MIDDLE:s8.DOLLY,RIGHT:s8.PAN},this.touches={ONE:o8.ROTATE,TWO:o8.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new A8,this._lastQuaternion=new G7,this._lastTargetPosition=new A8,this._quat=new G7().setFromUnitVectors($.up,new A8(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new U7,this._sphericalDelta=new U7,this._scale=1,this._panOffset=new A8,this._rotateStart=new W8,this._rotateEnd=new W8,this._rotateDelta=new W8,this._panStart=new W8,this._panEnd=new W8,this._panDelta=new W8,this._dollyStart=new W8,this._dollyEnd=new W8,this._dollyDelta=new W8,this._dollyDirection=new A8,this._mouse=new W8,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=k6.bind(this),this._onPointerDown=z6.bind(this),this._onPointerUp=w6.bind(this),this._onContextMenu=h6.bind(this),this._onMouseWheel=x6.bind(this),this._onKeyDown=v6.bind(this),this._onTouchStart=f6.bind(this),this._onTouchMove=y6.bind(this),this._onMouseDown=g6.bind(this),this._onMouseMove=b6.bind(this),this._interceptControlDown=u6.bind(this),this._interceptControlUp=p6.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(M7),this.update(),this.state=H1.NONE}update($=null){let K=this.object.position;if(S1.copy(K).sub(this.target),S1.applyQuaternion(this._quat),this._spherical.setFromVector3(S1),this.autoRotate&&this.state===H1.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let X=this.minAzimuthAngle,H=this.maxAzimuthAngle;if(isFinite(X)&&isFinite(H)){if(X<-Math.PI)X+=s1;else if(X>Math.PI)X-=s1;if(H<-Math.PI)H+=s1;else if(H>Math.PI)H-=s1;if(X<=H)this._spherical.theta=Math.max(X,Math.min(H,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(X+H)/2?Math.max(X,this._spherical.theta):Math.min(H,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let I=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let J=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),I=J!=this._spherical.radius}if(S1.setFromSpherical(this._spherical),S1.applyQuaternion(this._quatInverse),K.copy(this.target).add(S1),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let J=null;if(this.object.isPerspectiveCamera){let U=S1.length();J=this._clampDistance(U*this._scale);let Q=U-J;this.object.position.addScaledVector(this._dollyDirection,Q),this.object.updateMatrixWorld(),I=!!Q}else if(this.object.isOrthographicCamera){let U=new A8(this._mouse.x,this._mouse.y,0);U.unproject(this.object);let Q=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),I=Q!==this.object.zoom;let D=new A8(this._mouse.x,this._mouse.y,0);D.unproject(this.object),this.object.position.sub(D).add(U),this.object.updateMatrixWorld(),J=S1.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(J!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(J).add(this.object.position);else if(q3.origin.copy(this.object.position),q3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(q3.direction))<j6)this.object.lookAt(this.target);else I7.setFromNormalAndCoplanarPoint(this.object.up,this.target),q3.intersectPlane(I7,this.target)}else if(this.object.isOrthographicCamera){let J=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),J!==this.object.zoom)this.object.updateProjectionMatrix(),I=!0}if(this._scale=1,this._performCursorZoom=!1,I||this._lastPosition.distanceToSquared(this.object.position)>r3||8*(1-this._lastQuaternion.dot(this.object.quaternion))>r3||this._lastTargetPosition.distanceToSquared(this.target)>r3)return this.dispatchEvent(M7),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return s1/60*this.autoRotateSpeed*$;else return s1/60/60*this.autoRotateSpeed}_getZoomScale($){let K=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*K)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,K){S1.setFromMatrixColumn(K,0),S1.multiplyScalar(-$),this._panOffset.add(S1)}_panUp($,K){if(this.screenSpacePanning===!0)S1.setFromMatrixColumn(K,1);else S1.setFromMatrixColumn(K,0),S1.crossVectors(this.object.up,S1);S1.multiplyScalar($),this._panOffset.add(S1)}_pan($,K){let X=this.domElement;if(this.object.isPerspectiveCamera){let H=this.object.position;S1.copy(H).sub(this.target);let I=S1.length();I*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*I/X.clientHeight,this.object.matrix),this._panUp(2*K*I/X.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/X.clientWidth,this.object.matrix),this._panUp(K*(this.object.top-this.object.bottom)/this.object.zoom/X.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,K){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let X=this.domElement.getBoundingClientRect(),H=$-X.left,I=K-X.top,J=X.width,U=X.height;this._mouse.x=H/J*2-1,this._mouse.y=-(I/U)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let K=this.domElement;this._rotateLeft(s1*this._rotateDelta.x/K.clientHeight),this._rotateUp(s1*this._rotateDelta.y/K.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let K=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(s1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);K=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-s1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);K=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(s1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);K=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-s1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);K=!0;break}if(K)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let K=this._getSecondPointerPosition($),X=0.5*($.pageX+K.x),H=0.5*($.pageY+K.y);this._rotateStart.set(X,H)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let K=this._getSecondPointerPosition($),X=0.5*($.pageX+K.x),H=0.5*($.pageY+K.y);this._panStart.set(X,H)}}_handleTouchStartDolly($){let K=this._getSecondPointerPosition($),X=$.pageX-K.x,H=$.pageY-K.y,I=Math.sqrt(X*X+H*H);this._dollyStart.set(0,I)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let X=this._getSecondPointerPosition($),H=0.5*($.pageX+X.x),I=0.5*($.pageY+X.y);this._rotateEnd.set(H,I)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let K=this.domElement;this._rotateLeft(s1*this._rotateDelta.x/K.clientHeight),this._rotateUp(s1*this._rotateDelta.y/K.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let K=this._getSecondPointerPosition($),X=0.5*($.pageX+K.x),H=0.5*($.pageY+K.y);this._panEnd.set(X,H)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let K=this._getSecondPointerPosition($),X=$.pageX-K.x,H=$.pageY-K.y,I=Math.sqrt(X*X+H*H);this._dollyEnd.set(0,I),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let J=($.pageX+K.x)*0.5,U=($.pageY+K.y)*0.5;this._updateZoomParameters(J,U)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let K=0;K<this._pointers.length;K++)if(this._pointers[K]==$.pointerId){this._pointers.splice(K,1);return}}_isTrackingPointer($){for(let K=0;K<this._pointers.length;K++)if(this._pointers[K]==$.pointerId)return!0;return!1}_trackPointer($){let K=this._pointerPositions[$.pointerId];if(K===void 0)K=new W8,this._pointerPositions[$.pointerId]=K;K.set($.pageX,$.pageY)}_getSecondPointerPosition($){let K=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[K]}_customWheelEvent($){let K=$.deltaMode,X={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(K){case 1:X.deltaY*=16;break;case 2:X.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)X.deltaY*=10;return X}}function z6($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function k6($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function w6($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(A7),this.state=H1.NONE;break;case 1:let K=this._pointers[0],X=this._pointerPositions[K];this._onTouchStart({pointerId:K,pageX:X.x,pageY:X.y});break}}function g6($){let K;switch($.button){case 0:K=this.mouseButtons.LEFT;break;case 1:K=this.mouseButtons.MIDDLE;break;case 2:K=this.mouseButtons.RIGHT;break;default:K=-1}switch(K){case s8.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=H1.DOLLY;break;case s8.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=H1.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=H1.ROTATE}break;case s8.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=H1.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=H1.PAN}break;default:this.state=H1.NONE}if(this.state!==H1.NONE)this.dispatchEvent(a3)}function b6($){switch(this.state){case H1.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case H1.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case H1.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function x6($){if(this.enabled===!1||this.enableZoom===!1||this.state!==H1.NONE)return;$.preventDefault(),this.dispatchEvent(a3),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(A7)}function v6($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function f6($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case o8.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=H1.TOUCH_ROTATE;break;case o8.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=H1.TOUCH_PAN;break;default:this.state=H1.NONE}break;case 2:switch(this.touches.TWO){case o8.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=H1.TOUCH_DOLLY_PAN;break;case o8.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=H1.TOUCH_DOLLY_ROTATE;break;default:this.state=H1.NONE}break;default:this.state=H1.NONE}if(this.state!==H1.NONE)this.dispatchEvent(a3)}function y6($){switch(this._trackPointer($),this.state){case H1.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case H1.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case H1.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case H1.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=H1.NONE}}function h6($){if(this.enabled===!1)return;$.preventDefault()}function u6($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function p6($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as N2 from"three";import*as p1 from"three";function F7($,K,X,H,I){let J=!1,U=null,Q=0,D=new p1.Box3;for(let W of K.models)if(W.signs)D.expandByPoint(new p1.Vector3(...W.bounds.slice(0,3))),D.expandByPoint(new p1.Vector3(...W.bounds.slice(3)));return function(V){let Y=K.signTexture;if(!Y||U||J||Date.now()<Q||!V.intersectsBox(D))return;J=!0,w1(X+Y.file+"?v="+K.geometryRevision,{priority:"low"}).then((B)=>{B.anisotropy=8;let N=[],G=[];for(let j of K.models){let F=j.signs;if(!F)continue;for(let A=0;A<F.length;A+=5){for(let O=0;O<3;O++)N.push(j.origin[O]+F[A+O]/64);G.push(F[A+3]/(16*Y.size[0]),F[A+4]/(16*Y.size[1]))}}let E=new p1.BufferGeometry;E.setAttribute("position",new p1.Float32BufferAttribute(N,3)),E.setAttribute("uv",new p1.Float32BufferAttribute(G,2));let _=new p1.ShaderMaterial({uniforms:{...H,lettering:{value:B}},side:p1.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
          varying vec2 coord; varying vec3 world;
          void main(){coord=uv;world=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
        `,fragmentShader:`
          ${k1}
          varying vec2 coord; varying vec3 world; uniform sampler2D lettering;
          void main(){
            vec4 ink=texture2D(lettering,coord);
            if(ink.a<.38)discard;
            vec3 normal=normalize(cross(dFdx(world),dFdy(world)));
            gl_FragColor=vec4(sceneLight(ink.rgb,world,normal,.0,.55,.12),1.);
          }
        `});U=new p1.Mesh(E,_),M8(U,()=>{$.add(U),I()})},()=>{J=!1,Q=Date.now()+5000})}}function _7($,K,X,H,I){let J=null,U=null,Q=null,D,W=[],V=new Map;function Y(G){for(let E of G)H(E)}function B(){clearTimeout(D),Q?.terminate(),Q=null,Y(W),W=[]}function N(G){if(G!==null&&Date.now()<(V.get(G)||0))G=null;if(G===U)return;if(B(),U=G,J)Y(J.meshes),J=null;if(G===null)return;D=setTimeout(()=>{let E=$[G],_=E.parts,j=0;Q=new Worker("orbit-worker.js");let F=()=>{V.set(G,Date.now()+30000),B(),U=null,I()};function A(){let[O,L]=_[j];Q.postMessage({key:G,url:"art/3d/parts/"+E.file+"-"+O+".bin.gz"+K,groups:[[{index:G,origin:E.origin,offset:0,count:L,retint:E.retint}]]})}Q.onerror=F,Q.onmessage=({data:O})=>{if(O.error){F();return}if(O.batch){let L=X(O.batch);L.visible=!1,W.push(L)}if(O.done&&++j===_.length){J={index:G,meshes:W},W=[],Q.terminate(),Q=null;for(let L of J.meshes)L.visible=!0;I()}else if(O.done)A()},A()},180)}return{update:N,showing:(G)=>J?.index===G,requested:()=>U,meshes:()=>J?.meshes||[]}}import*as K8 from"three";var E7={},e3=6,P7=14;function T3(){return 0}function $0($){let K=(X)=>{let H=T3(X)>0;if(H==="FACADES"in $.defines)return;if(H)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};K(J1.tier),g1(K)}function m6($,K){let X=E7[K.includes("tsinghua")?"thu":"pku"]||{},H=new Float32Array($.length*e3*4);for(let[J,U]of $.entries()){let Q=X[U.id];if(!Q)continue;let D=J*e3*4,W=Q.ent||[],V=W[0]||[0,0,-1,0],Y=W[1]||[0,0,-1,0];H.set([U.bounds[1],Q.fh,Q.g,Q.st],D),H.set([Q.wall[0]/255,Q.wall[1]/255,Q.wall[2]/255,Q.sty+16*(Q.flat||0)],D+4),H.set([Q.w[0],Q.w[1],Q.w[2],Q.w[3]],D+8),H.set([Q.frame[0]/255,Q.frame[1]/255,Q.frame[2]/255,Q.px],D+12),H.set([Q.pz,V[0],V[1],V[2]*8+V[3]],D+16);let B=Q.base?(Q.base[0]>>3<<10|Q.base[1]>>3<<5|Q.base[2]>>3)*4+(Q.bs||1):0;H.set([Y[0],Y[1],Y[2]*8+Y[3],B],D+20)}let I=new K8.DataTexture(H,e3,$.length,K8.RGBAFormat,K8.FloatType);return I.needsUpdate=!0,I}function L7($,K){let X={facadeTex:{value:m6($,K)},facadeLevel:{value:T3(J1.tier)}};return g1((H)=>{X.facadeLevel.value=T3(H)}),X}var O7=`
flat varying float fOwner;
void facadeFetch(float owner,float count){fOwner=owner;}`,R7=`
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
  if(facadeLevel<.5 || abs(n.y)>.5 || sw==${P7}.)return f;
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
}`;function C7($,K,X){let I=(E7[X.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!I||!I.ent||T3(J1.tier)===0)return null;let J=[],U=[],Q=[0.8,0.79,0.76],D=[0.7,0.69,0.66];function W(Y,B,N,G,E,_,j){let F=[[Y,B,N],[G,B,N],[G,E,N],[Y,E,N],[Y,B,_],[G,B,_],[G,E,_],[Y,E,_]],A=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[O,L,z,S]of A)for(let Z2 of[O,L,z,O,z,S])J.push(...F[Z2]),U.push(j[0]*255,j[1]*255,j[2]*255,P7)}for(let[Y,B,N,G]of I.ent){let S=function(Z2,t,e,a,f,d,x){let q=[Y+j*Z2+E*e,Y+j*t+E*e,Y+j*t+E*a,Y+j*Z2+E*a],K2=[B+F*Z2+_*e,B+F*t+_*e,B+F*t+_*a,B+F*Z2+_*a];W(Math.min(...q),f,Math.min(...K2),Math.max(...q),d,Math.max(...K2),x)},E=N===0?1:N===1?-1:0,_=N===3?1:N===4?-1:0,j=_,F=-E,A=$.bounds[1],O=G/2+0.7,L=G>3?2.2:1.6,z=Math.min(I.g-0.25,3.05);if(S(-O,O,-0.4,L,A+z-0.22,A+z,Q),G>3)S(-O+0.15,-O+0.4,L-0.35,L-0.1,A,A+z-0.22,D),S(O-0.4,O-0.15,L-0.35,L-0.1,A,A+z-0.22,D);for(let Z2=0;Z2<3;Z2++)S(-O+0.2-Z2*0.12,O-0.2+Z2*0.12,-0.3,0.5+(Z2+1)*0.32,A-0.02,A+0.38-Z2*0.12,D)}let V=new K8.BufferGeometry;return V.setAttribute("position",new K8.BufferAttribute(new Float32Array(J),3)),V.setAttribute("tint",new K8.BufferAttribute(new Uint8Array(U),4,!0)),V.setAttribute("owner",new K8.BufferAttribute(new Uint16Array(J.length/3).fill(K),1)),V.computeBoundingSphere(),V.computeBoundingBox(),V}import*as X8 from"three";function q7($,K){let X=1/0,H=1/0,I=1/0,J=-1/0,U=-1/0,Q=-1/0;for(let D=0;D<K.length;D+=3){let W=K[D],V=K[D+1],Y=K[D+2];if(W<X)X=W;if(W>J)J=W;if(V<H)H=V;if(V>U)U=V;if(Y<I)I=Y;if(Y>Q)Q=Y}if(!(X<=J)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new X8.Box3(new X8.Vector3(X,H,I),new X8.Vector3(J,U,Q)),$.boundingSphere=new X8.Sphere(new X8.Vector3((X+J)/2,(H+U)/2,(I+Q)/2),Math.hypot(J-X,U-H,Q-I)/2)}function T7($){let K=1/0,X=1/0,H=1/0,I=-1/0,J=-1/0,U=-1/0;for(let Q=0;Q<$.length;Q+=3){let D=$[Q],W=$[Q+1],V=$[Q+2];if(D<K)K=D;if(D>I)I=D;if(W<X)X=W;if(W>J)J=W;if(V<H)H=V;if(V>U)U=V}return K<=I?new X8.Box3(new X8.Vector3(K,X,H),new X8.Vector3(I,J,U)):new X8.Box3}import*as m2 from"three";var S7=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1208.2,-705.8],[1209.8,-488.2],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];import*as y2 from"three";var d6=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],l6=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],n6=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],o6=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class J0 extends Error{}var N3=null;function s6(){if(N3)return N3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};N3=class{constructor(X){this.real=X,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let K=N3.prototype;for(let X of n6)if(X in $)K[X]=function(...H){this.ops.push(1,X,H)};for(let X of d6)if(X in $)K[X]=function(...H){if(this.ops.push(1,X,H),this.mirror[X](...H),X==="save")this.stack.push({...this.state});else if(X==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let X of l6)if(X in $)K[X]=function(...H){return this.real[X](...H)};for(let X of o6)if(X in $)Object.defineProperty(K,X,{get(){return X in this.state?this.state[X]:this.real[X]},set(H){this.state[X]=H,this.ops.push(0,X,H)}});for(let X of Object.getOwnPropertyNames($))if(!(X in K)&&typeof Object.getOwnPropertyDescriptor($,X).value==="function")K[X]=()=>{throw new J0(X)};return N3}var S3=null;function j7($,K,X){let H=s6();if(!S3){let J=document.createElement("canvas");J.width=J.height=1,S3=J.getContext("2d")}S3.setTransform($.getTransform());let I=new H($);I.mirror=S3;try{K(I,...X)}catch(J){if(J instanceof J0)return null;throw J}return I.ops}function z7($,K,X,H){let I=X;while(I<K.length){let J=Math.min(K.length,I+1536);for(;I<J;I+=3)if(K[I]===0)$[K[I+1]]=K[I+2];else $[K[I+1]](...K[I+2]);if(performance.now()>=H)break}return I}var b8=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-pwdrv7a6.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-p80443gx.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:0.04},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-5ymxe2f6.js")},{id:"pku-weiming-lake",view:{azimuth:-111,tilt:28,extent:220},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0,extent:36,low:0.32,phone:{extent:44,low:0.3}},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-54qwxwt3.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-73gwdc7a.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:118,tilt:21,extent:44,low:0.18,look:[454.3,136],phone:{azimuth:118,extent:38,low:0.35,look:[454.3,127]}},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-2cwc31fh.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-zbqv9ybp.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-evdc107r.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-66t7zype.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-qwkkkz2h.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-7qf3mgfs.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-tm7mvacj.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-wwq0svtq.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-yntesg33.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-3c6nc30a.js")},{id:"pku-sanjiaodi",view:{azimuth:-30,extent:32,phone:{extent:36,low:0.32}},campus:"pku",replaces:[],place:"way/1100981978",at:[30.2,444.6],radius:16,load:()=>import("./sanjiaodi-2k092mh3.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-k3r7bfgk.js")},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-f9999f76.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-f9999f76.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-f9999f76.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-f9999f76.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-f9999f76.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-f9999f76.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-100,tilt:14,low:0.05,phone:{azimuth:-90,tilt:14,low:0.3},extent:46,front:[228,178],wall:22.5,roof:0.25},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-0trf06zr.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-kd8d9z2v.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-b143fs3m.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-0jkxkshy.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-kw8wjg28.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-1drvd7ca.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-1drvd7ca.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-1drvd7ca.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-1drvd7ca.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-f6xh0atm.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-f6xh0atm.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-ra2z7yyq.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-51k26xcy.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-jxtndxq3.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-2y85087j.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-xnj8sk36.js")},{id:"pku-nongyuan",view:{azimuth:135,tilt:16,extent:30,low:0.3,front:[212,457],phone:{tilt:16,extent:48,low:0.25}},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-vs4ssj7f.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-0dtb1n92.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-jvvsfv8k.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-52y0mgmz.js")},{id:"pku-dorms28",view:{azimuth:90,tilt:16,extent:50,low:0.3,phone:{tilt:16,extent:45}},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-9ap9k1wr.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-jngpzv85.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-denghfxt.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-ztcfb7bk.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-nh6yjewg.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-j4hd9fnd.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-j4hd9fnd.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-j4hd9fnd.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-canteen",view:{azimuth:90,tilt:18,extent:30,low:0.3,front:[29.2,310.5]},campus:"pku",replaces:[],at:[11.6,307.2],radius:24,clip:{model:"way/446944417",boxes:[[26.7,0,304.8,31,9,317]]},load:()=>import("./yannan-canteen-dhnq8pse.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-f0tk3ac7.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-f0tk3ac7.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-f0tk3ac7.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-f0tk3ac7.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-f0tk3ac7.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-f0tk3ac7.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-f0tk3ac7.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-f0tk3ac7.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-f0tk3ac7.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-f0tk3ac7.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-t0max1b8.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-t0max1b8.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-t0max1b8.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-t0max1b8.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-t0max1b8.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-t0max1b8.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-xzp84tc1.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-xzp84tc1.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-xzp84tc1.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-xzp84tc1.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-guanghua",view:{azimuth:50,tilt:28,extent:45,low:0.3,front:[281.5,-306.3],look:[288,-311],phone:{extent:76,low:0,look:[281.5,-306.3]}},campus:"pku",replaces:["way/240825567"],at:[300,-300],radius:60,load:()=>import("./guanghua-5theccdj.js")},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-dxnjn2w0.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0,look:[1218.5,-866.3],extent:24,low:0,phone:{look:[1218.5,-866.3]}},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-60b8z7nh.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-wsn2zwqg.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997]},campus:"thu",replaces:["way/83805067","way/1337329588"],load:()=>import("./xuetang-4k89e2sv.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-9rmv4t2f.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-xr7jg4y9.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-v3vezmyg.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-et10y517.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-x4ap4gg8.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-7jtsjhhf.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-7v93db25.js")},{id:"thu-old-library",view:{azimuth:-35,tilt:14,extent:60,low:0.3,front:[1280,-1274],phone:{extent:45}},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-x1gw1m2h.js")},{id:"thu-new-xuetang",view:{azimuth:-90,tilt:14,extent:64,low:0.35,front:[1613.5,-926],wall:17,roof:0.3,near:45,phone:{tilt:20,extent:78,low:0.22}},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-gpq4q5yg.js")},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-8wfnm9zn.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-pspe82mr.js")},{id:"thu-zijing",view:{azimuth:20},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-e2wkgekx.js")},{id:"thu-guanchou",view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:0.25},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-vzwx81kk.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-z21ew8e0.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-bmstndp1.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-6fkr20kx.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-hhanscdd.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-d99tarvh.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-9wdaq7ts.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-zrsb5j0x.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-18k7gb5f.js")},{id:"thu-qingfenyuan",view:{azimuth:-90,tilt:25,extent:36,front:[1518.6,-1410],wall:15.4,roof:0.25,phone:{extent:0}},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-8vgwwdzc.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-bm2r9r53.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-bm2r9r53.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-bm2r9r53.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:-40,tilt:10,extent:55,low:0.3,front:[1650.8,-1015.4],phone:{extent:50,low:0.3}},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-305hwpy3.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-kxa9vbw2.js")},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-nm3b7f52.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-6rghx7ny.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-zepw7nbq.js")},{id:"thu-lingling-pavilion",view:{azimuth:0},campus:"thu",replaces:["way/1070554929"],load:()=>import("./lingling-pavilion-hyg683nk.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-37w43nef.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-37w43nef.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-gc5htpax.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-kpmp61eg.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-8g4zb1sh.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-01qh8j3p.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-7b7217ba.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:0.36},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-zbdqj817.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-xjtkvzhj.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-fsa654t0.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-5mqe8v23.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-0w6e6r7d.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-a10fd40z.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-g2vfrcv6.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-0h70bewt.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-w1e7vn0p.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-ar84cd8h.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-ysc6cq34.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-5sysdw4e.js")}],Z0=[8000,20000,40000],w7=[[453.4,134.8,7]];function X0($){let K=b8.find((X)=>X.view&&(X.replaces.includes($)||X.place===$||X.clip?.model===$));return K?{tilt:25,...K.view}:null}function k7($={}){let K={...C2,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new y2.Vector3(...b7($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},flood:{value:new y2.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)},groundLevel:{value:$.ground??-1e4},planSide:{value:$.planSide??0}},X={};if($.flat)X.FLAT=1;if($.batch)X.BATCH=1;if($.vine)X.VINE=1;if($.lawn)X.LAWN=1;return new y2.ShaderMaterial({uniforms:K,vertexColors:!0,side:$.side??y2.FrontSide,defines:X,vertexShader:`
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
      ${k1}
      uniform sampler2D map;uniform float hasMap,snowCover,wetness,alphaCut,glow,fillAmount,groundLevel,planSide;uniform vec3 tintColor;uniform vec3 flood;
      varying vec3 world,vNormal,vColor,vLocal;varying vec2 vUv;varying float vGlow;
      void main(){
        vec3 ink=vColor*tintColor;float lit=0.;
        #ifndef BATCH
        // Untextured glass parts (dark blue-grey vertex colour: classical GLASS #394a52, 学堂 #30363a)
        // light up like painted glass; neutral grey brick and stone never match.
        float glassy=hasMap<.5?smoothstep(.015,.04,ink.b-ink.r)*(1.-smoothstep(.28,.38,dot(ink,vec3(.3,.59,.11)))):0.;
        #endif
        if(hasMap>.5){vec4 t=texture2D(map,vUv);if(alphaCut>0. && t.a<alphaCut)discard;ink*=t.rgb;lit=1.-t.a;}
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
      }`})}var K0=new WeakMap;function g7($){if(K0.has($))return K0.get($);let K=$.image,X=Math.max(8,Math.min(256,K?.width||0,K?.height||0)),H=()=>[1,1,1,1];try{let I=document.createElement("canvas");I.width=I.height=X;let J=I.getContext("2d",{willReadFrequently:!0});J.drawImage(K,0,0,X,X);let U=J.getImageData(0,0,X,X).data,Q=new Float64Array((X+1)*(X+1)*4);for(let V=0;V<X;V++)for(let Y=0;Y<X;Y++)for(let B=0;B<4;B++){let N=((V+1)*(X+1)+Y+1)*4+B;Q[N]=U[(V*X+Y)*4+B]/255+Q[N-4]+Q[N-(X+1)*4]-Q[N-(X+1)*4-4]}let D=(V,Y,B,N,G)=>{let E=(B-V)*(N-Y);for(let _=0;_<4;_++)G[_]+=Q[(N*(X+1)+B)*4+_]-Q[(Y*(X+1)+B)*4+_]-Q[(N*(X+1)+V)*4+_]+Q[(Y*(X+1)+V)*4+_];return E},W=(V,Y)=>{if(Y-V>=1)return[[0,X]];let B=V-Math.floor(V),N=B+(Y-V),G=Math.floor(B*X),E=Math.max(G+1,Math.ceil(N*X));return E<=X?[[G,E]]:[[G,X],[0,E-X]]};H=(V,Y,B,N)=>{let G=[0,0,0,0],E=0;if($.flipY){let _=1-N;N=1-Y,Y=_}for(let[_,j]of W(V,B))for(let[F,A]of W(Y,N))E+=D(_,F,j,A,G);return G.map((_)=>_/Math.max(1,E))}}catch{}return K0.set($,H),H}function i6($,K){let X=[],H=[],I=[],J=[];$.updateMatrixWorld(!0);let U=new y2.Vector3;return $.traverse((Q)=>{if(!Q.isMesh)return;let D=Q.geometry.index?Q.geometry.toNonIndexed():Q.geometry,W=Q.material.uniforms||{},V=D.attributes.position,Y=D.attributes.color,B=D.attributes.uv,N=W.hasMap?.value>0.5?W.map.value:null,G=N?g7(N):null,E=W.tintColor?.value||{x:1,y:1,z:1},_=W.glow?.value||0,j=W.flood?.value;for(let F=0;F+2<V.count;F+=3){let A=[1,1,1,1];if(G&&B){let O=[B.getX(F),B.getX(F+1),B.getX(F+2)],L=[B.getY(F),B.getY(F+1),B.getY(F+2)];A=G(Math.min(...O),Math.min(...L),Math.max(...O)+0.0001,Math.max(...L)+0.0001)}for(let O=F;O<F+3;O++){U.fromBufferAttribute(V,O).applyMatrix4(Q.matrixWorld),X.push(U.x,U.y,U.z);let L=Y?Y.getX(O):1,z=Y?Y.getY(O):1,S=Y?Y.getZ(O):1;H.push(L*E.x*A[0],z*E.y*A[1],S*E.z*A[2]);let Z2=j?.x>0?j.x*Math.exp(-Math.max(0,U.y-j.y)/j.z)*(0.3*L*E.x*A[0]+0.59*z*E.y*A[1]+0.11*S*E.z*A[2])*1.1:0;I.push(_*(1-A[3])+Z2),J.push(K)}}}),{pos:X,col:H,glow:I,slots:J}}function b7($){let K=typeof $==="string"?parseInt($.slice(1),16):$;return[(K>>16&255)/255,(K>>8&255)/255,(K&255)/255]}function r6($,K){let X=[],H=0;for(let Y of $){let B=Y.geometry;if(B.index)B=B.toNonIndexed();if(Y.matrix)B=B.clone().applyMatrix4(Y.matrix);if(!B.attributes.normal)B.computeVertexNormals();let N=B.attributes.position.array,G=B.attributes.normal.array,E=B.attributes.uv?.array,_=N.length/3;if(Y.uv){let[j,F,A,O]=Y.uv,L=new Float32Array(_*2);for(let z=0;z<_;z++){let S=E?Math.min(1,Math.max(0,E[2*z])):0.5,Z2=E?Math.min(1,Math.max(0,E[2*z+1])):0.5;L[2*z]=j+S*A,L[2*z+1]=F+(1-Z2)*O}E=L}X.push({part:Y,p:N,n:G,uv:E,count:_}),H+=_}let I=new Float32Array(H*3),J=new Float32Array(H*3),U=new Float32Array(H*3),Q=new Float32Array(H*2),D=0;for(let{part:Y,p:B,n:N,uv:G,count:E}of X){if(I.set(B,D*3),J.set(N.length===B.length?N:N.subarray(0,B.length),D*3),Y.colors)U.set(Y.colors.length>E*3?Y.colors.slice(0,E*3):Y.colors,D*3);else{let[_,j,F]=b7(Y.color??16777215);for(let A=D*3,O=(D+E)*3;A<O;A+=3)U[A]=_,U[A+1]=j,U[A+2]=F}if(G)Q.set(G.length>E*2?G.subarray(0,E*2):G,D*2);D+=E}let W=new y2.BufferGeometry;W.setAttribute("position",new y2.BufferAttribute(I,3)),W.setAttribute("normal",new y2.BufferAttribute(J,3)),W.setAttribute("color",new y2.BufferAttribute(U,3)),W.setAttribute("uv",new y2.BufferAttribute(Q,2)),W.computeBoundingSphere(),W.computeBoundingBox();let V=new y2.Mesh(W,K);return V.layers.enable(2),V}function a6($){let K=0;return $.traverse((X)=>{if(X.isMesh){let H=X.geometry;K+=(H.index?H.index.count:H.attributes.position.count)/3}}),K}function g8($){$.traverse((K)=>{if(K.geometry)K.geometry.dispose();let X=Array.isArray(K.material)?K.material:K.material?[K.material]:[];for(let H of X){for(let I of Object.keys(H.uniforms||{}))if(I==="map"&&H.uniforms.map.value)H.uniforms.map.value.dispose();H.dispose()}})}function x7($,K,X,H,I=()=>{}){let J=0,U=()=>{clearTimeout(J),J=setTimeout(I,700)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},motion(){},pick(){},top(){return null},dispose(){}};let Q=new y2.Group;Q.name="landmarks",$.add(Q);let D=new y2.Frustum,W=new y2.Matrix4,V=[];for(let M of b8){if(!M.load)continue;let g=K.find((X2)=>X2.campus===M.campus);if(!g)continue;let h=M.replaces.map((X2)=>g.models.find((P)=>P.id===X2)).filter(Boolean);if(M.replaces.length&&!h.length)continue;let i=M.clip&&g.models.find((X2)=>X2.id===M.clip.model);if(M.clip&&!i)continue;if(i&&!h.length)h.push(i);let l=new y2.Box3;if(h.length&&!M.at)for(let X2 of h)l.expandByPoint(new y2.Vector3(...X2.bounds.slice(0,3))),l.expandByPoint(new y2.Vector3(...X2.bounds.slice(3)));else{let[X2,P]=M.at,b=X(X2,P),o=M.radius;l.set(new y2.Vector3(X2-o,b-1,P-o),new y2.Vector3(X2+o,b+o*1.5,P+o))}let Y2=h[0],V2=Y2?{origin:Y2.origin,bounds:Y2.bounds,ground:Y2.bounds[1],center:{x:(Y2.bounds[0]+Y2.bounds[3])/2,z:(Y2.bounds[2]+Y2.bounds[5])/2},size:{x:Y2.bounds[3]-Y2.bounds[0],y:Y2.bounds[4]-Y2.bounds[1],z:Y2.bounds[5]-Y2.bounds[2]}}:{origin:[M.at[0],X(...M.at),M.at[1]],bounds:l.min.toArray().concat(l.max.toArray()),ground:X(...M.at),center:{x:M.at[0],z:M.at[1]},size:{x:M.radius*2,y:M.radius*1.5,z:M.radius*2}};V.push({spec:M,region:g,anchor:V2,box:l,size:l.getSize(new y2.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:V.length,baked:null})}let Y=Math.max(1,V.length),B=new Uint8Array(Y).fill(255),N=new y2.DataTexture(B,Y,1,y2.RedFormat,y2.UnsignedByteType);N.needsUpdate=!0;let G=k7({batch:!0,flat:!0,side:y2.DoubleSide,snow:0.8,wet:0.4,hidden:N,hiddenCount:Y}),E=new Map,_=!1;function j(M,g){let h=g?255:0;if(B[M.slot]===h)return;B[M.slot]=h,N.needsUpdate=!0}function F(){_=!1;for(let[M,g]of E){if(!g.dirty)continue;g.dirty=!1;let h=V.filter((s)=>s.spec.campus===M&&s.baked),i=h.reduce((s,P2)=>s+P2.baked.slots.length,0),l=new Float32Array(i*3),Y2=new Float32Array(i*3),V2=new Float32Array(i),X2=new Float32Array(i),P=0;for(let s of h)l.set(s.baked.pos,P*3),Y2.set(s.baked.col,P*3),V2.set(s.baked.glow,P),X2.set(s.baked.slots,P),P+=s.baked.slots.length;let b=new y2.BufferGeometry;b.setAttribute("position",new y2.BufferAttribute(l,3)),b.setAttribute("color",new y2.BufferAttribute(Y2,3)),b.setAttribute("glowAmount",new y2.BufferAttribute(V2,1)),b.setAttribute("slot",new y2.BufferAttribute(X2,1)),b.setAttribute("normal",new y2.BufferAttribute(new Float32Array(i*3),3)),b.setAttribute("uv",new y2.BufferAttribute(new Float32Array(i*2),2));let o=new y2.Box3;for(let s of h)o.union(s.baked.box);if(b.boundingBox=o,b.boundingSphere=o.isEmpty()?new y2.Sphere:o.getBoundingSphere(new y2.Sphere),g.mesh)g.mesh.geometry.dispose(),g.mesh.geometry=b;else{g.mesh=new y2.Mesh(b,G),g.mesh.renderOrder=Z8,g.mesh.layers.enable(2),g.mesh.userData.batch=M,g.mesh.frustumCulled=!0;let s=g.mesh;M8(s,()=>{Q.add(s),U(),H()})}}U(),H()}function A(M,g){M.baked=i6(g,M.slot),M.baked.box=T7(M.baked.pos),M.baked.textureSize=Q1().textureSize,g8(g);let h=E.get(M.spec.campus)||{mesh:null,dirty:!1};if(E.set(M.spec.campus,h),h.dirty=!0,!_)_=!0,setTimeout(F,120)}function O(M,g,h=!1){let l=Q1().textureSize,Y2=[];return{THREE:y2,detail:g,budget:Z0[g],anchor:M.anchor,ground:X,textureSize:l,paints:Y2,material:(V2)=>k7({ground:M.anchor.ground,planSide:Math.min(M.anchor.size.x,M.anchor.size.z),...M.spec.floodlit?{flood:{strength:M.spec.floodlit,base:M.anchor.ground,reach:M.spec.floodReach}}:{},...V2}),merge:r6,dispose:g8,canvas(V2,X2,P){let b=Math.min(1,l/Math.max(V2,X2)),o=document.createElement("canvas");o.width=Math.max(1,Math.round(V2*b)),o.height=Math.max(1,Math.round(X2*b));let s=o.getContext("2d",h?{willReadFrequently:!0}:void 0);s.scale(b,b);for(let j2 of[P].flat())Y2.push({c:s,draw:j2,args:[V2,X2]});let P2=new y2.CanvasTexture(o);return Y2.textures=[...Y2.textures||[],P2],P2.flipY=!1,P2.anisotropy=4,P2.wrapS=P2.wrapT=y2.RepeatWrapping,P2}}}let L=null;function z(M,g,h=!1){let i=h?"far":g,l=Q1().textureSize,Y2=M.prebuilt.get(i);if(Y2){if(M.prebuilt.delete(i),Y2.textureSize===l)return Y2.object;g8(Y2.object)}if(L)return null;try{let V2=O(M,g,h),X2=M.module.build(V2),P=a6(X2);if(P>Z0[g])console.warn("Landmark",M.spec.id,"detail",g,"uses",P,"triangles (budget",Z0[g]+")");let b=[...V2.paints];if(h)for(let o of V2.paints.textures||[])b.push(()=>g7(o));if(!b.length)return X2;return L={entry:M,key:i,object:X2,steps:b,textures:V2.paints.textures||[],textureSize:l,bake:h},null}catch(V2){return console.error("Landmark",M.spec.id,V2),M.failed=Date.now()+60000,null}}function S(){let M=L,g=performance.now(),h=g+8;try{do{if(M.ops){if(M.at=z7(M.ops.c,M.ops.list,M.at,h),M.at<M.ops.list.length)break;M.ops=null;continue}if(performance.now()>g+3)break;let i=M.steps.shift();if(typeof i==="function"){i();continue}let l=j7(i.c,i.draw,i.args);if(l)M.ops={c:i.c,list:l},M.at=0;else i.draw(i.c,...i.args)}while((M.steps.length||M.ops)&&performance.now()<h)}catch(i){return console.error("Landmark",M.entry.spec.id,i),M.entry.failed=Date.now()+60000,L=null,g8(M.object),!0}if(M.steps.length||M.ops)return!1;for(let i of M.textures)i.needsUpdate=!0;return L=null,M.entry.prebuilt.set(M.key,{object:M.object,textureSize:M.textureSize}),!0}let Z2=(M,g,h)=>{let i=Q1().textureSize;if(h)return M.baked?.textureSize===i;return(M.pending.get(g)||M.built.get(g))?.userData.textureSize===i};function t(M,g,h){let i=h?"far":g;if(M.shown===i&&Z2(M,g,h))return;if(h){if(!Z2(M,0,!0)){let l=z(M,0,!0);if(!l)return;A(M,l)}for(let l of M.built.values())l.visible=!1;j(M,!1)}else{if(!Z2(M,g,!1)){let l=Q1().textureSize,Y2=z(M,g);if(!Y2)return;Y2.userData.textureSize=l,Y2.name=M.spec.id,Y2.traverse((V2)=>{if(V2.isMesh){if(!V2.userData.noShadow)V2.layers.enable(2);if(V2.userData.landmark=M,!V2.material.transparent)V2.renderOrder=Z8}}),M.pending.set(g,Y2),M8(Y2,()=>{if(M.pending.get(g)!==Y2){g8(Y2);return}M.pending.delete(g);let V2=M.built.get(g);if(V2)Q.remove(V2),g8(V2);M.built.set(g,Y2),Y2.visible=M.shown===g,Q.add(Y2),U(),H()})}for(let[l,Y2]of M.built)Y2.visible=l===g;j(M,!0)}if(M.shown=i,!M.hidden){M.hidden=!0;for(let l of M.spec.replaces)M.region.architecture.replace(l,!0);if(M.spec.clip){let l=M.anchor.ground;M.clipBoxes??=M.spec.clip.boxes.map(([Y2,V2,X2,P,b,o])=>[Y2,V2+l,X2,P,b+l,o]),M.region.architecture.clip(M.spec.clip.model,M.clipBoxes,!0)}U()}H()}let e=new Map,a=0,f=!1,d=globalThis.requestIdleCallback?(M)=>requestIdleCallback(M,{timeout:250}):(M)=>setTimeout(M,30);function x(){if(a=0,L){if(S()){if($2)B2(...$2)}if(L||e.size)a=d(x);return}let M=null;for(let[g,h]of e)if(!M||h.priority>M[1].priority)M=[g,h];if(!M)return;if(f&&!M[0].prebuilt.has(M[1].far?"far":M[1].detail)&&!Z2(M[0],M[1].detail,M[1].far)){a=setTimeout(x,200);return}if(e.delete(M[0]),t(M[0],M[1].detail,M[1].far),e.size||L)a=d(x)}function q(M,g,h,i){if(Z2(M,g,h)){e.delete(M),t(M,g,h);return}if(e.set(M,{detail:g,far:h,priority:i}),!a)a=d(x)}function K2(M){if(M.shown===null)return;for(let g of M.built.values())g.visible=!1;if(M.baked)j(M,!1);M.shown=null,H()}let $2=null;function B2(M,g,h){$2=[M,g,h],W.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),D.setFromProjectionMatrix(W);let i=Q1();for(let l of V){if(!D.intersectsBox(l.box)){e.delete(l),K2(l);continue}let Y2=l.size*g.clientHeight/h,V2=Math.min(i.landmarkDetail,Y2>520?2:Y2>140?1:0),X2=Y2<=140;if(l.module){q(l,V2,X2,Y2);continue}if(l.loading||Date.now()<l.failed)continue;l.loading=!0,l.spec.load().then((P)=>{if(l.module=P.default,l.loading=!1,$2)B2(...$2)}).catch((P)=>{l.loading=!1,l.failed=Date.now()+30000,console.warn("Landmark module",l.spec.id,P)})}}g1(()=>{let M=Q1();for(let g of V){for(let[h,i]of g.built)if(h>M.landmarkDetail){if(Q.remove(i),g8(i),g.built.delete(h),g.shown===h)g.shown=null}for(let h of g.pending.keys())if(h>M.landmarkDetail)g.pending.delete(h)}if($2)B2(...$2)});let U2=new WeakMap;return{update:B2,motion(M){f=M},state(){let M=$2;if(!M)return[];return V.filter((g)=>D.intersectsBox(g.box)).map((g)=>({id:g.spec.id,shown:g.shown,pixels:Math.round(g.size*M[1].clientHeight/M[2]),queued:e.has(g),built:[...g.built.keys()],painting:L?.entry===g}))},top(M){let g=V.find((i)=>i.spec.place===M||i.spec.replaces.includes(M)||i.spec.clip?.model===M),h=g&&[...g.built.values()].find((i)=>i.visible);if(!h)return null;if(!U2.has(h))U2.set(h,new y2.Box3().setFromObject(h).max.y);return U2.get(h)},pick(M){let g=M.intersectObjects(Q.children.filter((h)=>h.visible),!0);for(let h of g){let i=h.object.userData.landmark;if(h.object.userData.batch){if(i=V[h.object.geometry.attributes.slot.getX(h.face.a)],!i||B[i.slot])continue}if(!i)continue;let l=i.spec.place||i.spec.replaces[0]||i.spec.clip?.model;if(l)return{id:l,distance:h.distance}}},group:Q}}var Y0=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],i8=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],v7=800,f7=globalThis.requestIdleCallback?($)=>requestIdleCallback($,{timeout:200}):($)=>setTimeout($,16),L8={...C2,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1}},y7=`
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
}`,h7=`
${k1}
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
      vec3 leafy=mean*(.84+.30*id)*lobe*mix(.36,1.06,gap)*(.86+.28*leaf);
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
    ink*=mix(.52,1.,vAo);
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
    ink=mix(ink,ink/mix(.52,1.,vAo)*mix(.80,1.,vAo),soften);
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
    float back=max(0.,-dot(n,envSun))*lightAt(vWorld);
    color+=ink*envBeam*back*.28*vAo;
  }
  gl_FragColor=vec4(color,frameAlpha(vWorld.y));
}`;async function t6($){let K=await G1("art/3d/"+$,{read:"blob"});return new Response(K.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function e6($,K,X){let H=K.templates[X],J=H.vertexCount,U=H.vertexOffset*16,Q=new DataView($),D=new Float32Array(J*3),W=new Int8Array(J*3),V=new Uint16Array(J*2),Y=new Uint8Array(J),B=new Uint8Array(J),N=new Uint8Array(J);for(let E=0;E<J;E++){let _=U+E*16;for(let j=0;j<3;j++)D[3*E+j]=Q.getInt16(_+2*j,!0)/64,W[3*E+j]=Q.getInt8(_+6+j);Y[E]=Q.getUint8(_+9),V[2*E]=Q.getUint16(_+10,!0),V[2*E+1]=Q.getUint16(_+12,!0),B[E]=Q.getUint8(_+14),N[E]=Q.getUint8(_+15)}let G=new m2.BufferGeometry;return G.setAttribute("position",new m2.BufferAttribute(D,3)),G.setAttribute("normal",new m2.BufferAttribute(W,3,!0)),G.setAttribute("uv",new m2.BufferAttribute(V,2,!0)),G.setAttribute("kind",new m2.BufferAttribute(Y,1)),G.setAttribute("drop",new m2.BufferAttribute(B,1)),G.setAttribute("ao",new m2.BufferAttribute(N,1)),G.setIndex(new m2.BufferAttribute(new Uint16Array($,K.vertexBytes+H.indexOffset*2,H.indexCount),1)),G}function $4($){let K=$.attributes.kind.array,X=$.attributes.position.array,H=$.index.array,I=[],J=[];for(let N=0;N<K.length;N++)if(K[N]===2)J.push(N);for(let N=0;N<H.length;N+=3)if(K[H[N]]===4)I.push(H[N],H[N+1],H[N+2]);if(J.length<8)return null;let U=0,Q=0,D=J[0],W=J[0];for(let N of J){if(U+=X[N*3],Q+=X[N*3+2],X[N*3+1]>X[D*3+1])D=N;if(X[N*3+1]<X[W*3+1])W=N}U/=J.length,Q/=J.length;let V=[,,,,,,].fill(-1),Y=[,,,,,,].fill(-1);for(let N of J){if(N===D||N===W)continue;let G=X[N*3]-U,E=X[N*3+2]-Q,_=G*G+E*E,j=Math.floor((Math.atan2(E,G)/Math.PI+1)*3)%6;if(_>Y[j])Y[j]=_,V[j]=N}let B=V.filter((N)=>N>=0);if(B.length<3)return null;for(let N=0;N<B.length;N++){let G=B[N],E=B[(N+1)%B.length];I.push(D,G,E,W,E,G)}return I}function J4($,K,X){let J=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],U=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],Q=[150,170,230,230,170,150],D=[0.5,0.75,0.5,0.6666666666666666],W=[],V=[],Y=[],B=[],N=[],G=[],E=[],_=[];for(let A of $){let O=0,L=Math.abs(Math.sin(A[0][0]*12.9898+A[0][1]*78.233)*43758.5453)%1;for(let z=0;z<A.length;z++){let[S,Z2]=A[z],[t,e]=A[Math.max(0,z-1)],[a,f]=A[Math.min(A.length-1,z+1)],d=a-t,x=f-e,q=Math.hypot(d,x)||1;if(d/=q,x/=q,z)O+=Math.hypot(S-t,Z2-e);let K2=x,$2=-d,B2=K(S,Z2),U2=D[0]+(D[1]-D[0])*Math.abs(O/4%2-1),M=W.length/3;if(J.forEach(([g,h],i)=>{W.push(S+K2*g,B2+h,Z2+$2*g),V.push(Math.round(K2*U[i][0]*127),Math.round(U[i][1]*127),Math.round($2*U[i][0]*127)),Y.push(Math.round(U2*65535),Math.round((D[2]+(D[3]-D[2])*i/5)*65535)),B.push(2),N.push(0),G.push(Q[i]),E.push(6,L,1)}),z)for(let g=0;g<5;g++){let h=M-6+g,i=M+g;_.push(h,i,h+1,h+1,i,i+1)}}}let j=new m2.BufferGeometry;j.setAttribute("position",new m2.BufferAttribute(new Float32Array(W),3)),j.setAttribute("normal",new m2.BufferAttribute(new Int8Array(V),3,!0)),j.setAttribute("uv",new m2.BufferAttribute(new Uint16Array(Y),2,!0)),j.setAttribute("kind",new m2.BufferAttribute(new Uint8Array(B),1)),j.setAttribute("drop",new m2.BufferAttribute(new Uint8Array(N),1)),j.setAttribute("ao",new m2.BufferAttribute(new Uint8Array(G),1)),j.setAttribute("treeInfo",new m2.BufferAttribute(new Float32Array(E),3)),j.setIndex(new m2.BufferAttribute(new Uint32Array(_),1)),j.computeBoundingSphere();let F=new m2.Mesh(j,X);return F.renderOrder=Z8,F.layers.enable(3),F}function Q0($,K,X,H,I,J,U=new Set,Q=[]){let D=new m2.Group;$.add(D);let W=new Set(S7.map(([X2,P])=>X2+","+P)),V=(X2)=>w7.some(([P,b,o])=>(X2[1]-P)**2+(X2[2]-b)**2<o*o),Y=[],B=[];K.forEach((X2,P)=>{if(!W.has(X2[1]+","+X2[2])&&!V(X2)&&!U.has(X2))Y.push(X2),B.push(Number(I[P])||0)});let N=new Uint8Array(Y.length),G=new Uint8Array(Y.length),E=new m2.ShaderMaterial({uniforms:L8,vertexShader:y7,fragmentShader:h7,side:m2.DoubleSide,defines:{INSTANCED:1}}),_=new m2.ShaderMaterial({uniforms:L8,vertexShader:y7,fragmentShader:h7,side:m2.DoubleSide}),j=new m2.Object3D,F=new Map,A=new Map,O=!1,L,z=i8[Q1().treeDetail]||i8[2],S=[],Z2=!1,t=null,e=0,a=null,f=!1,d=()=>!Q1().treeDetail;L8.treeClumps.value=d()?0:1;let x=new Set,q=0,K2=(X2)=>Math.abs(Math.round(X2[1]*7+X2[2]*13))%2,$2=(X2)=>Math.abs(Math.sin(X2[1]*12.9898+X2[2]*78.233)*43758.5453)%1,B2=(X2)=>{let[,P,b,o]=X2;return j.position.set(P,H(P,b),b),j.rotation.set(0,Math.abs(P*19+b*37)%6.28,0),j.scale.setScalar(o),j.updateMatrix(),j.matrix};function U2(X2){let P=B[X2];return P===1?5:P===2?7:P===3?4:P===4?2:P===5?9:0}let M=B8.then(()=>Promise.all([t6("trees-species.bin.gz"),G1("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((X2)=>X2.ok?X2.json():null).catch(()=>null),a1(()=>w1("art/3d/tree-atlas.webp")),q8()])).then(([X2,P,b,o])=>{o.flipY=!1,o.anisotropy=4,o.generateMipmaps=!0,o.minFilter=m2.LinearMipmapLinearFilter,L8.treeAtlas.value=o,L8.treeBark.value=P.barkCells.map((W2)=>new m2.Vector4(...W2));let s=new Map;K.forEach((W2,_2)=>s.set(W2,_2)),Y.forEach((W2,_2)=>{let D2=b?.species?.[s.get(W2)];N[_2]=D2===void 0?U2(_2):parseInt(D2,36),G[_2]=b?.paint?.[s.get(W2)]==="1"?16:0;let g2=b?.scale?.[s.get(W2)];if(g2)Y[_2]=[W2[0],W2[1],W2[2],g2]});let P2=new Map,j2=(W2)=>{if(!P2.has(W2))P2.set(W2,e6(X2,P,W2));return P2.get(W2)},I2=(W2,_2)=>{let D2=0,g2=0,S2=0,t2=W2.map((E2)=>{let k2=j2(Y0[N[E2]]+(_2?"-farlow-":"-far-")+K2(Y[E2]));return D2+=k2.attributes.position.count,g2+=k2.index.count,k2.userData.coarse??=$4(k2)||Array.from(k2.index.array),S2+=k2.userData.coarse.length,k2}),T=new Float32Array(D2*3),k=new Int8Array(D2*3),p=new Uint16Array(D2*2),y=new Uint8Array(D2),r=new Uint8Array(D2),H2=new Uint8Array(D2),G2=new Float32Array(D2*3),A2=new Uint32Array(g2),L2=new Uint32Array(S2),z2=new Map,Q2=0,R2=0,p2=0;W2.forEach((E2,k2)=>{let u2=t2[k2],n2=u2.attributes.position.count,x2=B2(Y[E2]).elements,v2=u2.attributes.position.array,K1=u2.attributes.normal.array,d2=N[E2],U1=$2(Y[E2]);for(let X1=0,I1=3*Q2;X1<n2;X1++,I1+=3){let P1=v2[3*X1],N1=v2[3*X1+1],b1=v2[3*X1+2];T[I1]=x2[0]*P1+x2[4]*N1+x2[8]*b1+x2[12],T[I1+1]=x2[1]*P1+x2[5]*N1+x2[9]*b1+x2[13],T[I1+2]=x2[2]*P1+x2[6]*N1+x2[10]*b1+x2[14];let A1=K1[3*X1],e1=K1[3*X1+1],e2=K1[3*X1+2],H8=x2[0]*A1+x2[4]*e1+x2[8]*e2,j1=x2[1]*A1+x2[5]*e1+x2[9]*e2,d1=x2[2]*A1+x2[6]*e1+x2[10]*e2,$1=127/(Math.hypot(H8,j1,d1)||1);k[I1]=Math.round(H8*$1),k[I1+1]=Math.round(j1*$1),k[I1+2]=Math.round(d1*$1),G2[I1]=d2,G2[I1+1]=U1,G2[I1+2]=1}p.set(u2.attributes.uv.array,Q2*2),y.set(u2.attributes.kind.array,Q2),r.set(u2.attributes.drop.array,Q2),H2.set(u2.attributes.ao.array,Q2);for(let X1=0;X1<u2.index.count;X1++)A2[R2+X1]=u2.index.array[X1]+Q2;for(let X1 of u2.userData.coarse)L2[p2++]=X1+Q2;z2.set(E2,{start:Q2,count:n2,template:u2}),Q2+=n2,R2+=u2.index.count});let f2=new m2.BufferGeometry;f2.setAttribute("position",new m2.BufferAttribute(T,3)),f2.setAttribute("normal",new m2.BufferAttribute(k,3,!0)),f2.setAttribute("uv",new m2.BufferAttribute(p,2,!0)),f2.setAttribute("kind",new m2.BufferAttribute(y,1)),f2.setAttribute("drop",new m2.BufferAttribute(r,1)),f2.setAttribute("ao",new m2.BufferAttribute(H2,1)),f2.setAttribute("treeInfo",new m2.BufferAttribute(G2,3)),f2.setIndex(new m2.BufferAttribute(A2,1));let u=new m2.Mesh(f2,_);u.renderOrder=Z8,u.layers.enable(3),u.userData.full=f2.index,u.userData.coarse=new m2.BufferAttribute(L2,1),f2.computeBoundingSphere();for(let E2 of z2.values())E2.mesh=u;return{mesh:u,refs:z2}},w=()=>{let W2=new Map;return Y.forEach((_2,D2)=>{let g2=[Math.floor(_2[1]/v7),Math.floor(_2[2]/v7)].join("/");if(!W2.has(g2))W2.set(g2,[]);W2.get(g2).push(D2)}),[...W2.values()]},w2=(W2,_2)=>{for(let D2 of S)D.remove(D2),D2.geometry.dispose();S=[],F.clear(),Z2=_2,t=null;for(let{mesh:D2,refs:g2}of W2){if(f)D2.geometry.setIndex(D2.userData.coarse);D.add(D2),S.push(D2);for(let[S2,t2]of g2)F.set(S2,t2)}for(let D2 of new Set([...x,...i]))g(D2,!1)};if(a=(W2,_2=!1)=>{let D2=++e,g2=w();if(!_2){w2(g2.map((T)=>I2(T,W2)),W2);return}let S2=[];t=W2;let t2=()=>{if(D2!==e){for(let T of S2)T.mesh.geometry.dispose();return}if(S2.push(I2(g2[S2.length],W2)),S2.length<g2.length){f7(t2);return}w2(S2,W2),X()};f7(t2)},a(d()),Q.length)D.add(J4(Q,H,_));for(let W2 of Y0)for(let _2 of[0,1]){let D2=W2+"-near-"+_2,g2=j2(D2).clone();g2.setAttribute("treeInfo",new m2.InstancedBufferAttribute(new Float32Array(Math.max(i8[2].count,z.count)*3),3));let S2=new m2.InstancedMesh(g2,E,Math.max(i8[2].count,z.count));S2.renderOrder=Z8,S2.layers.enable(3),S2.count=0,S2.frustumCulled=!1,D.add(S2),A.set(D2,S2)}if(O=!0,X(),J?.(),h)Y2(h);if(L)V2(...L)}).catch((X2)=>console.warn("Trees",X2));function g(X2,P){let{mesh:b,start:o,count:s}=F.get(X2),P2=b.geometry.attributes.kind,j2=F.get(X2).kinds??=P2.array.slice(o,o+s);if(P)P2.array.set(j2,o);else P2.array.fill(9,o,o+s);P2.addUpdateRange(o,s),P2.needsUpdate=!0}let h=null,i=new Set,l=(X2)=>{let P=X2[1]-h.x,b=X2[2]-h.z,o=P*h.dx+b*h.dz;return o>-(h.back??h.r)&&o<h.length&&Math.abs(P*h.dz-b*h.dx)<h.r+3.4*X2[3]};function Y2(X2){if(h=X2,!O)return;for(let P of i)if(!x.has(P))g(P,!0);if(i=new Set,h)Y.forEach((P,b)=>{if(l(P)){if(i.add(b),!x.has(b))g(b,!1)}});if(q=0,L)V2(...L);X()}function V2(X2,P,b=L?.[2]){if(L=[X2.clone(),P,b],!O)return;let o=z.flat?z.radius:Math.min(z.radius,P*1.1+26),s=b?Math.sin(b.azimuth):0,P2=b?Math.cos(b.azimuth):0,j2=b?Math.sin(b.pitch):1,I2=b?Math.cos(b.pitch):0,w=b&&!z.flat?(_2)=>{let D2=_2[1]-X2.x,g2=_2[2]-X2.z;return Math.hypot(D2*P2-g2*s,(D2*s+g2*P2)*j2-5.5*_2[3]*I2)}:(_2)=>Math.hypot(_2[1]-X2.x,_2[2]-X2.z),w2=P<=z.span*(x.size?1.15:1)?Y.map((_2,D2)=>[w(_2),D2]).filter(([_2,D2])=>_2<o&&!i.has(D2)).sort((_2,D2)=>_2[0]-D2[0]).slice(0,z.count):[],W2=new Set(w2.map(([,_2])=>_2));if(Math.abs(P-q)<q*0.12&&W2.size===x.size&&[...W2].every((_2)=>x.has(_2)))return;for(let _2 of x)if(!W2.has(_2))g(_2,!i.has(_2));for(let _2 of A.values())_2.count=0,_2.visible=!1;for(let[_2,D2]of w2){let g2=Y[D2],S2=A.get(Y0[N[D2]]+"-near-"+K2(g2)),t2=S2.geometry.attributes.treeInfo;if(S2.count>=S2.instanceMatrix.count)continue;if(!x.has(D2))g(D2,!1);S2.visible=!0;let T=z.flat?0:m2.MathUtils.smoothstep(_2,o*0.35,o);t2.setXYZ(S2.count,N[D2]+G[D2],$2(g2),z.detail*(1-0.7*T)),t2.needsUpdate=!0,S2.setMatrixAt(S2.count++,B2(g2)),S2.instanceMatrix.needsUpdate=!0}x=W2,q=P,X()}return g1((X2,P)=>{z=i8[P.treeDetail]||i8[2],q=0,L8.treeClumps.value=P.treeDetail>0?1:0;let b=!P.treeDetail;if(a){if(b===Z2)e++,t=null;else if(b!==t)a(b,!0)}if(L)V2(...L)}),{group:D,update:V2,loaded:M.then(()=>{},()=>{}),coarse(X2){if(X2===f)return;f=X2;for(let P of S)P.geometry.setIndex(X2?P.userData.coarse:P.userData.full)},cut(X2){if(X2!==h&&(X2||h))Y2(X2)},season(X2,P){if(P!==void 0)L8.treeDay.value=P},renderShadow(X2,P,b){if(!O)return;let o=b.layers.mask,s=P.background,P2=X2.autoClear;L8.treeDepth.value=1,b.layers.set(3),P.background=null,X2.autoClear=!1,X2.render(P,b),L8.treeDepth.value=0,b.layers.mask=o,P.background=s,X2.autoClear=P2}}}var u7=()=>J1.tier!=="low",Z4="2",j3=new Map;function K4($,K){if(!j3.has($))j3.set($,G1($+"facade-layout.json"+p7(K),{tries:3}).catch((X)=>{throw j3.delete($),X}));return j3.get($)}var p7=($)=>($?$+"&":"?")+"atlas="+Z4;async function B0($,K,X,H){let[I,...J]=await Promise.all([K4($,K),...["colour","mask"].map((U)=>a1(()=>w1($+"facade-"+U+X+".webp"+p7(K),{priority:H}),{tries:3}))]);for(let U of J)U.anisotropy=4;return{textures:J,layout:I}}var m7="orbit-worker.js?v=overview10";async function W0($,K){let X=globalThis.campusWorkers?.pop()||null;if(!X&&typeof Worker==="function")X=new Worker(m7),X.onerror=(Y)=>{Y.preventDefault?.(),X.failed=!0};let H=await K,I=H.geometryRevision?"?v="+encodeURIComponent(H.geometryRevision):"",J=$+"campus.bin.gz"+I,U=()=>G1(J,{read:"blob",options:{cache:"reload"},tries:3}),Q=d8($+"campus-first.bin.gz"),D=G1(Q||J,{read:"blob",fetcher:f1}).then((Y)=>({blob:Y}),(Y)=>({error:Y}));return{catalog:H,geometry:D,appearance:()=>B0($,I,"-preview").then((Y)=>({atlas:Y,full:!1}),()=>B0($,I,"").then((Y)=>({atlas:Y,full:!0}))).catch((Y)=>{return console.warn("Building appearance",$,Y),null}),revision:I,reload:U,full:Q?()=>G1(J,{read:"blob",tries:3}):null,worker:X}}function X4($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function H0($,K,X,H,I,J,U,Q,D=()=>""){let{catalog:W,revision:V}=K,Y=W.models,B=F7($,W,U,J,X),N=new Uint8Array(Y.length),G=new N2.DataTexture(N,Y.length,1,N2.RedFormat,N2.UnsignedByteType);G.needsUpdate=!0;let E=new N2.TextureLoader,_=()=>J1.tier==="low"?1:4,j=E.load("art/3d/materials-preview.webp",X);j.anisotropy=_();let F=new N2.DataTexture(Uint8Array.from(Y.flatMap((R)=>[n3[R.id]||0,Math.round(255*X4(D(R.id)))])),Y.length,1,N2.RGFormat);F.needsUpdate=!0;let A=!1,O={...J,...X7,...L7(Y,U),finishes:{value:F},masonry:{value:j},masonryReady:{value:0},palette:{value:j},paletteNormal:{value:j},paletteDetail:{value:0},visibility:{value:G},count:{value:Y.length},clipLo:{value:Array.from({length:8},()=>new N2.Vector3)},clipHi:{value:Array.from({length:8},()=>new N2.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},L=new Float32Array(Y.length*8);for(let[R,m]of Y.entries())L.set(m.bounds.slice(0,3),R*8),L.set(m.bounds.slice(3).map((c,M2)=>Math.max(0.01,c-m.bounds[M2])),R*8+4);let z=new N2.DataTexture(L,2,Y.length,N2.RGBAFormat,N2.FloatType);z.needsUpdate=!0,Object.assign(O,{boxTexture:{value:z},facadeCrisp:{value:u7()},faceColour:{value:j},faceMask:{value:j},faceReady:{value:0},faceRects:{value:j},faceGutter:{value:2},faceAtlas:{value:new N2.Vector2(1,1)}});let S=new Map;g1(()=>{O.facadeCrisp.value=u7(),S.clear(),j.anisotropy=_(),j.needsUpdate=!0,X()});function Z2(R,m,c){if(Date.now()<(S.get(R)||0))return;S.set(R,1/0),w1(m,{priority:"low",flipY:!0}).then((M2)=>{if(r){M2.dispose();return}M2.anisotropy=_(),c(M2),X()},()=>S.set(R,Date.now()+30000))}let t=!1,e=0;function a({textures:[R,m],layout:c}){if(O.faceReady.value)O.faceColour.value.dispose(),O.faceMask.value.dispose();if(O.faceRects.value===j){let M2=new Map(c.ids.map((Z1,E1)=>[Z1,E1])),q2=new Float32Array(Y.length*20);for(let[Z1,E1]of Y.entries()){let s2=M2.get(E1.id);if(s2!==void 0)q2.set(c.rects.slice(s2*20,s2*20+20),Z1*20)}let i2=new N2.DataTexture(q2,5,Y.length,N2.RGBAFormat,N2.FloatType);i2.needsUpdate=!0,O.faceRects.value=i2,O.faceAtlas.value.set(...c.size),O.faceGutter.value=c.gutter}O.faceColour.value=R,O.faceMask.value=m,O.faceReady.value=1}function f(R,m=!1){let c=R?U.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(m)c.SOLID=1;return new N2.ShaderMaterial({side:N2.DoubleSide,uniforms:O,defines:c,vertexShader:`
        attribute vec4 tint; attribute float owner;
        uniform sampler2D visibility,finishes,boxTexture; varying float nearWeight; uniform float count; varying float finish,aboveBase,occupancy;
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;
        #else
        attribute vec4 roofNormal;varying vec4 vRoof;
        #endif
        varying vec3 world; varying vec4 paint; varying float vOwner;
        #ifdef FACADES
        ${O7}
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
        ${k1}
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;
        uniform float facadeCrisp;
        #else
        varying vec4 vRoof;
        #endif
        ${Y7}
        #ifdef FACADES
        ${R7}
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
        }`})}let d=f(!0),x=f(!1),q=f(!0,!0),K2=f(!1,!0);$0(x),$0(K2);let $2=!1,B2=!1,U2=null;function M(){if(B2||r)return;B2=!0;let R=new N2.BufferGeometry;R.setAttribute("position",new N2.Float32BufferAttribute(new Float32Array(9),3)),R.setAttribute("tint",new N2.Uint8BufferAttribute(new Uint8Array(12),4,!0)),R.setAttribute("owner",new N2.Float32BufferAttribute(new Float32Array(3),1)),R.setAttribute("roofNormal",new N2.Int8BufferAttribute(new Int8Array(12),4,!0));let m=new N2.Group;m.add(new N2.Mesh(R,K2),new N2.Mesh(R,q));for(let c of m.children)c.frustumCulled=!1;M8(m,()=>{if(R.dispose(),r)return;$2=!0,h(),X()})}let g=()=>new Set(L2.map((R)=>R.owner));function h(){if(!$2)return;let R=g(),m=new Set;for(let c of U1.keys())m.add(c);for(let[c,M2]of b){let q2=!m.has(c)&&N[c]===255&&!R.has(c)?K2:x;if(M2.material!==q2){M2.material=q2;for(let i2 of M2.children)if(i2.material===x||i2.material===K2)i2.material=q2}}if(U2)for(let[c,M2]of P.entries()){let q2=U2[c],i2=!0;if(q2){for(let Z1 of q2)if(m.has(Z1)||R.has(Z1)){i2=!1;break}}M2.material=q2&&i2?q:d}if(Q2)Q2.material=!m.size&&!R.size?q:d}let i=new N2.BufferGeometry;i.setAttribute("position",new N2.Float32BufferAttribute(new Float32Array(9),3)),i.setAttribute("tint",new N2.Uint8BufferAttribute(new Uint8Array(12),4,!0)),i.setAttribute("owner",new N2.Float32BufferAttribute(new Float32Array(3),1));let l=new N2.Mesh(i,d);l.frustumCulled=!1,$.add(l);let Y2,V2=null,X2=0,P=[],b=new Map,o=new Map,s=new N2.Vector3,P2=new N2.Matrix4,j2=new N2.Frustum,I2=new N2.Frustum,w=new N2.Matrix4,w2=new N2.Vector3,W2=new N2.Vector2,_2=Y.map((R)=>new N2.Box3(new N2.Vector3(...R.bounds.slice(0,3)),new N2.Vector3(...R.bounds.slice(3)))),D2=_2.map((R)=>R.getSize(new N2.Vector3).length()),g2=new Map,S2=3,t2=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),T=new Set,k=[],p=[],y=new Set,r=!1,H2=!1,G2=new Float64Array(Y.length),A2=new Set,L2=[];for(let R=0;R<Y.length;R++){let m=Y[R],c=Math.floor(m.origin[0]/180)+","+Math.floor(m.origin[2]/180);if(!o.has(c))o.set(c,[]);o.get(c).push({index:R,origin:m.origin,count:m.count,offset:m.offset,retint:m.retint,bounds:m.bounds})}function z2(R,m){let c=new N2.BufferGeometry;if(c.setAttribute("position",new N2.BufferAttribute(R.position,3)),c.setAttribute("tint",new N2.BufferAttribute(R.tint,4,!0)),c.setAttribute("owner",new N2.BufferAttribute(R.owner,1)),R.roof)c.setAttribute("roofNormal",new N2.BufferAttribute(R.roof,4,!0));if(R.box&&R.box[0]<=R.box[3]){let q2=R.box;c.boundingBox=new N2.Box3(new N2.Vector3(q2[0],q2[1],q2[2]),new N2.Vector3(q2[3],q2[4],q2[5])),c.boundingSphere=c.boundingBox.getBoundingSphere(new N2.Sphere)}else q7(c,R.position);let M2=new N2.Mesh(c,m);if(M2.renderOrder=Z8,m===d)M2.layers.enable(2),$.add(M2);else M8(M2,()=>{if(!M2.userData.gone)$.add(M2),X()});return M2}let Q2=null,R2=!1;function p2(R,m,c){let M2=new N2.BufferGeometry;M2.setAttribute("position",new N2.BufferAttribute(R.position,3)),M2.setAttribute("tint",new N2.BufferAttribute(R.tint,4,!0)),M2.setAttribute("owner",new N2.BufferAttribute(R.owner,1));let q2=R.position;for(let[Z1,[E1,s2]]of m.entries()){let V1=new N2.BufferGeometry;for(let O1 of["position","tint","owner"])V1.setAttribute(O1,M2.getAttribute(O1));V1.setDrawRange(E1,s2);let q1=V1.boundingBox=new N2.Box3;if(c&&s2)q1.min.fromArray(c,Z1*6),q1.max.fromArray(c,Z1*6+3);else for(let O1=E1;O1<E1+s2;O1++)q1.expandByPoint(s.set(q2[O1*3],q2[O1*3+1],q2[O1*3+2]));V1.boundingSphere=q1.getBoundingSphere(new N2.Sphere);let L1=new N2.Mesh(V1,d);L1.renderOrder=Z8,L1.layers.enable(2),$.add(L1),P.push(L1)}let i2=[...o.values()];if(i2.length===m.length)U2=i2.map((Z1)=>Z1.map((E1)=>E1.index));if(c){M2.boundingBox=new N2.Box3;for(let Z1 of P)M2.boundingBox.union(Z1.geometry.boundingBox);M2.boundingSphere=M2.boundingBox.getBoundingSphere(new N2.Sphere)}else M2.computeBoundingBox(),M2.computeBoundingSphere();Q2=new N2.Mesh(M2,d),Q2.renderOrder=Z8,Q2.visible=!1,$.add(Q2);for(let Z1 of A2)u2(Z1,!0);for(let Z1 of new Set(L2.map((E1)=>E1.owner)))x2(Z1)}let f2=new Map,u=new Map;function E2(R=(m)=>Y[m].count){u.clear();let m=0;for(let c of o.values())for(let M2 of c){let q2=R(M2.index);u.set(M2.index,[m,q2*3]),m+=q2*3}}E2();function k2(R,m){let[c,M2]=u.get(m);R.addUpdateRange(c*3,M2*3),R.needsUpdate=!0}function u2(R,m){if(!Q2)return;let c=Q2.geometry.getAttribute("position"),M2=c.array,[q2,i2]=u.get(R);if(m&&!f2.has(R)){if(!i2)return;f2.set(R,M2.slice(q2*3,(q2+i2)*3));for(let Z1=q2+1;Z1<q2+i2;Z1++)M2.copyWithin(Z1*3,q2*3,q2*3+3);k2(c,R)}else if(!m&&f2.has(R))M2.set(f2.get(R),q2*3),f2.delete(R),k2(c,R)}let n2=new Map;function x2(R){if(!Q2)return;let m=Q2.geometry.getAttribute("position"),c=m.array,M2=n2.get(R);if(M2)M2.idx.forEach((s2,V1)=>c.set(M2.keep.subarray(V1*3,V1*3+3),s2*3)),n2.delete(R);let q2=L2.filter((s2)=>s2.owner===R).map((s2)=>s2.box),i2=[],[Z1,E1]=u.get(R);if(q2.length)for(let s2=Z1;s2<Z1+E1;s2+=3){let V1=(c[s2*3]+c[s2*3+3]+c[s2*3+6])/3,q1=(c[s2*3+1]+c[s2*3+4]+c[s2*3+7])/3,L1=(c[s2*3+2]+c[s2*3+5]+c[s2*3+8])/3;if(q2.some((O1)=>V1>O1[0]&&V1<O1[3]&&q1>O1[1]&&q1<O1[4]&&L1>O1[2]&&L1<O1[5]))i2.push(s2,s2+1,s2+2)}if(i2.length){let s2=new Float32Array(i2.length*3);i2.forEach((V1,q1)=>s2.set(c.subarray(V1*3,V1*3+3),q1*3));for(let V1=0;V1<i2.length;V1+=3){let q1=i2[V1]*3;for(let L1 of[i2[V1+1],i2[V1+2]])c.set(c.subarray(q1,q1+3),L1*3)}n2.set(R,{idx:i2,keep:s2})}k2(m,R)}let v2=new Set,K1=0,d2=null,U1=new Map;function X1(R){K1=0;for(let[m,c]of U1){let M2=Math.min(1,(R-c.start)/200);if(N[m]=Math.round(c.from+(c.to-c.from)*M2),M2===1){if(U1.delete(m),!c.to&&b.has(m))b.get(m).visible=!1}}if(G.needsUpdate=!0,h(),X(),U1.size)K1=requestAnimationFrame(X1)}function I1(R,m){let c=m?255:0;if(U1.get(R)?.to===c||!U1.has(R)&&N[R]===c)return;if(U1.set(R,{from:N[R],to:c,start:performance.now()}),h(),!K1)K1=requestAnimationFrame(X1)}function P1(){for(let R of v2){let m=b.get(R);if(m)m.visible=!N1.showing(R);let c=m||N1.showing(R)?255:0;I1(R,c!==0)}X()}let N1=_7(Y,V,(R)=>z2(R,x),(R)=>{R.userData.gone=!0,$.remove(R),R.geometry.dispose()},P1);function b1(R){let m=b.get(R);if(!m)return;m.userData.gone=!0,$.remove(m),m.geometry.dispose();for(let c of m.children)c.geometry.dispose();b.delete(R),N[R]=0,G.needsUpdate=!0}function A1(){if(!Q()||!H2||r)return;while(T.size<S2){let R=(M2)=>!b.has(M2)&&!y.has(M2)&&!T.has(M2),m=k.find(R)??p.find(R);if(m===void 0)return;T.add(m);let c=Y[m];Y2.postMessage({key:m,url:U+"models/"+c.file+".bin.gz"+V,roofs:!0,groups:[[{index:m,origin:c.origin,offset:0,count:c.detail,retint:c.retint}]]})}}function e1(R){if(r||H2)return;if(++X2>=3){console.error(U+"campus.bin.gz",R),I();return}K.full=null,console.warn("Retrying overview",U,R),setTimeout(()=>{if(r)return;K.reload().then((m)=>{V2={...V2,compressed:m},Y2.postMessage(V2)},(m)=>{console.error(U+"campus.bin.gz",m),I()})},z3(X2))}function e2(){if(K.worker?.failed)K.worker.terminate();Y2=K.worker&&!K.worker.failed?K.worker:new Worker(m7),K.worker=null,Y2.onmessage=j1,Y2.onerror=(R)=>{if(R.preventDefault?.(),Y2.terminate(),r)return;if(++H8>=3){console.error("Geometry worker",U,R.message),I();return}setTimeout(()=>{if(r)return;if(e2(),T.clear(),!H2&&V2)Y2.postMessage(V2);else A1();if(d1&&!$1)z8.then(F8)},z3(H8))}}let H8=0;function j1({data:R}){if(r)return;if(R.error){if(R.key==="base"){e1(R.error);return}if(R.key==="full"){_8(R.error);return}let m=R.key,c=(g2.get(m)||0)+1;if(g2.set(m,c),y.add(m),T.delete(m),c<3)setTimeout(()=>{y.delete(m),A1()},c*1200);A1();return}if(R.batch){if(R.key==="base")$.remove(l),i.dispose();if(R.key==="full"){i1(R);return}if(R.key==="base"&&R.counts)E2((m)=>R.counts[m]);if(R.key==="base"&&R.ranges)p2(R.batch,R.ranges,R.boxes);else if(R.key==="base"){let m=z2(R.batch,d);P.push(m)}else if(k.includes(R.key)||p.includes(R.key)){let m=k.includes(R.key),c=z2(R.batch,x);if(b.set(R.key,c),c.visible=m&&!N1.showing(R.key),m)I1(R.key,!0);let M2=C7(Y[R.key],R.key,U);if(M2){let q2=new N2.Mesh(M2,x);q2.renderOrder=Z8,c.add(q2)}h()}X()}if(R.done){if(R.key==="full")return;if(R.key==="base"){if(!H2)H2=!0,H(),M();if(K.full&&!d1)d1=!0,z8.then(F8)}else T.delete(R.key);A1()}}let d1=!1,$1=!1,N8=0;function F8(){if(r)return;K.full().then((R)=>{if(!r)Y2.postMessage({key:"full",compressed:R,groups:[...o.values()],merged:!0})},_8)}function _8(R){if(r)return;if(++N8<3)setTimeout(F8,z3(N8));else console.warn("Full overview",U,R?.message||R)}function i1({batch:R,ranges:m,boxes:c}){if(r||!R||$1)return;$1=!0;for(let M2 of P)$.remove(M2),M2.geometry.dispose();if(P.length=0,Q2)$.remove(Q2),Q2.geometry.dispose(),Q2=null;f2.clear(),n2.clear(),E2(),p2(R,m,c),Q2.visible=R2;for(let M2 of P)M2.visible=!R2;h(),X()}e2(),K.geometry.then(({blob:R,error:m})=>{if(m){console.error("Overview geometry",U,m),I();return}V2={key:"base",compressed:R,groups:[...o.values()],merged:!0},Y2.postMessage(V2)});let V3=_2.reduce((R,m)=>R.union(m),new N2.Box3),j8=null;function e8(){return j8??=K.appearance().then((R)=>{if(!R||r)return;if(t){for(let m of R.atlas.textures)m.dispose();return}a(R.atlas),t=R.full,X()}),j8}K.geometry=null;let v8=!1;function x1(){if(v8||!d2||r)return;v8=!0,queueMicrotask(()=>{if(v8=!1,!r)D3.update(...d2)})}let D3={inView(R){return R.updateMatrixWorld(),j2.setFromProjectionMatrix(P2.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse)),j2.intersectsBox(V3)},requestAppearance:e8,surfaces(){return Q2?{position:Q2.geometry.getAttribute("position").array,owner:Q2.geometry.getAttribute("owner").array,models:Y}:null},setWide(R){if(R2=R,!Q2||Q2.visible===R)return;Q2.visible=R;for(let m of P)m.visible=!R},shadowPass(R){if(!Q2||R2)return;Q2.visible=R;for(let m of P)m.visible=!R;if(R)Q2.layers.enable(2);else Q2.layers.disable(2)},update(R,m,c,M2){if(d2=[R,m,c,M2],P2.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),j2.setFromProjectionMatrix(P2),!j8&&j2.intersectsBox(V3))F3.then(e8);let q2=c/Math.max(1,m.clientHeight);if(H2&&q2<1.5)B(j2);if(s.copy(w2).project(R),w2.copy(R.position),Math.hypot(s.x,s.y)<2)W2.set(-s.x,-s.y);else W2.set(0,0);if(W2.lengthSq()>0.000001)W2.normalize();w.makeScale(0.5555555555555556,0.5555555555555556,1),w.elements[12]=-W2.x*0.35,w.elements[13]=-W2.y*0.35,I2.setFromProjectionMatrix(w.multiply(P2));let i2=[],Z1=[];for(let T2=0;T2<Y.length;T2++){let F1=Y[T2];if(A2.has(T2)||!I2.intersectsBox(_2[T2]))continue;let f8=D2[T2]*m.clientHeight/c,O8=v2.has(T2),D8=F1.id===M2;if(f8<(O8?41:62)&&!D8)continue;s.fromArray(F1.origin).project(R);let R8=Math.hypot(s.x,s.y);if(!j2.intersectsBox(_2[T2])){Z1.push([f8/(1+0.8*R8)*(1+0.6*Math.max(0,(s.x*W2.x+s.y*W2.y)/Math.max(R8,0.001))),T2]);continue}let $8=f8*(O8?1.32:1)/(1+0.8*R8);i2.push([D8?1/0:$8,T2])}i2.sort((T2,F1)=>F1[0]-T2[0]),Z1.sort((T2,F1)=>F1[0]-T2[0]);let{triangleBudget:E1,nearModels:s2,textureSize:V1}=Q1(),q1=V1>=1024;k=[];let L1=0;if(t2)i2.length=Z1.length=0;for(let[,T2]of i2){if(k.length&&(L1+Y[T2].detail>E1||k.length>=s2))continue;k.push(T2),L1+=Y[T2].detail}p=[];let O1=0;for(let[,T2]of Z1){if(p.length>=s2/2||O1+Y[T2].detail>E1*0.5)break;p.push(T2),O1+=Y[T2].detail}let V8=new Set(k);if(v2=V8,q1&&H2&&(k.length||t2)&&q2<2&&!t&&Date.now()>=e)e=1/0,B3.then(()=>B0(U,V,"","low")).then((T2)=>{if(r)return;a(T2),t=!0,X()}).catch(()=>{e=Date.now()+30000});if(q2<0.5&&k.length)B3.then(()=>{let T2=K7();if(T2.albedo!=="materials-preview")Z2(T2.albedo,"art/3d/"+T2.albedo+".webp",(F1)=>{O.palette.value=F1});if(T2.normal)Z2(T2.normal,"art/3d/"+T2.normal+".webp",(F1)=>{O.paletteNormal.value=F1,O.paletteDetail.value=1})});if(q2<0.2&&k.some((T2)=>{return s.fromArray(Y[T2].origin).project(R),D2[T2]/q2>140&&(Y[T2].id===M2||Math.hypot(s.x,s.y)<1)})&&!O.masonryReady.value&&!A&&k.some((T2)=>n3[Y[T2].id]))A=!0,O3("campus-masonry").then((T2)=>{O.masonry.value=T2,O.masonryReady.value=1,X()}).catch(()=>{}).finally(()=>{A=!1});let J3=null,Z3=1/0;if(q2<0.125)for(let T2 of k){if(!Y[T2].parts)continue;s.fromArray(Y[T2].origin).project(R);let F1=Y[T2].id===M2?0:Math.hypot(s.x,s.y)*(N1.showing(T2)?0.8:1);if(F1<0.9&&F1<Z3)Z3=F1,J3=T2}N1.update(J3);let G3=performance.now(),U3=new Set(p);for(let T2 of k)G2[T2]=G3;let x3=[...b.keys()].filter((T2)=>!V8.has(T2)&&!U1.has(T2)).sort((T2,F1)=>U3.has(F1)-U3.has(T2)||G2[F1]-G2[T2]),K3=0,v3=E1*(J1.tier==="low"?0.6:1);for(let T2 of x3)if((K3+=Y[T2].detail)>v3)b1(T2);for(let[T2,F1]of b)I1(T2,V8.has(T2)),F1.visible=(V8.has(T2)||N[T2]>0)&&!N1.showing(T2);A1()},inspect(R){let m=Y.findIndex((c)=>c.id===R);return{index:m,replaced:A2.has(m),mask:N[m],near:b.has(m),nearVisible:b.get(m)?.visible,parts:N1.showing(m),partMeshes:N1.meshes().length,desired:k.includes(m),ahead:p.includes(m),pending:[...T]}},streaming(){let R=(m)=>[...m].map((c)=>Y[c].id);return{desired:R(k),ahead:R(p),near:R(b.keys()),pending:R(T),failed:R(y),triangles:k.reduce((m,c)=>m+Y[c].detail,0),inView:Y.map((m,c)=>[m.id,I2.intersectsBox(_2[c]),j2.intersectsBox(_2[c]),Math.round(D2[c]*d2[1].clientHeight/d2[2]),m.detail,N[c],A2.has(c),m.file,m.bounds.map((M2)=>Math.round(M2))]).filter((m)=>m[2]).map((m)=>m.join("|"))}},replace(R,m){let c=Y.findIndex((M2)=>M2.id===R);if(c<0)return!1;if(m){if(A2.add(c),U1.delete(c),k=k.filter((M2)=>M2!==c),v2.delete(c),b1(c),N[c]=255,N1.showing(c)||N1.requested()===c)N1.update(null);u2(c,!0)}else A2.delete(c),N[c]=0,u2(c,!1);return G.needsUpdate=!0,h(),X(),x1(),!0},clip(R,m,c){let M2=Y.findIndex((q2)=>q2.id===R);if(M2<0)return!1;if(L2=L2.filter((q2)=>q2.owner!==M2||!m.includes(q2.box)),c)for(let q2 of m)L2.push({owner:M2,box:q2});if(L2.length>8)console.warn("Too many clip boxes",L2.length);return L2.slice(0,8).forEach((q2,i2)=>{O.clipLo.value[i2].fromArray(q2.box,0),O.clipHi.value[i2].fromArray(q2.box,3),O.clipOwner.value[i2]=q2.owner}),O.clipCount.value=Math.min(8,L2.length),x2(M2),h(),X(),!0},pick(R){let m=R.intersectObjects([...b.values()].filter((c)=>c.visible).concat(N1.meshes(),P),!1);for(let c of m){let M2=c.object.geometry.getAttribute("owner").getX(c.face.a);if((c.object.material===d||c.object.material===q)&&N[M2])continue;return{id:Y[M2].id,distance:c.distance}}}};return D3}function c7($,K,X,H,I){let J=Math.ceil(2*H/1.5),U=K-H,Q=X-H,D=new Float32Array(J*J).fill(-1e4),W=new Float32Array(J*J).fill(-1e4),V=new Float32Array(J*J).fill(1e4),Y=(N,G)=>[Math.floor((N-U)/1.5),Math.floor((G-Q)/1.5)],B=(N,G,E,_,j,F)=>{let[A,O]=Y(N,G),[L,z]=Y(E,_);for(let S=Math.max(0,O);S<=Math.min(J-1,z);S++)for(let Z2=Math.max(0,A);Z2<=Math.min(J-1,L);Z2++){if(F&&!F(U+(Z2+0.5)*1.5,Q+(S+0.5)*1.5))continue;let t=S*J+Z2;if(j>D[t])D[t]=j}};for(let{position:N,owner:G,models:E}of $.meshes){let _=new Uint8Array(E.length);E.forEach((j,F)=>{if(I.has(j.id))_[F]=1});for(let j=0;j+8<N.length;j+=9){let F=N[j],A=N[j+2],O=N[j+3],L=N[j+5],z=N[j+6],S=N[j+8],Z2=Math.min(F,O,z),t=Math.max(F,O,z),e=Math.min(A,L,S),a=Math.max(A,L,S);if(t<U||Z2>U+J*1.5||a<Q||e>Q+J*1.5)continue;if(_[G[j/3]])continue;let f=(O-F)*(S-A)-(z-F)*(L-A);if(Math.abs(f)<0.0001)continue;let d=Math.max(N[j+1],N[j+4],N[j+7]);if(t-Z2<1.5&&a-e<1.5){B(Z2,e,t,a,d);continue}let x=Math.sign(f);B(Z2,e,t,a,d,(q,K2)=>x*((O-F)*(K2-A)-(q-F)*(L-A))>=-0.6&&x*((z-O)*(K2-L)-(q-O)*(S-L))>=-0.6&&x*((F-z)*(K2-S)-(q-z)*(A-S))>=-0.6)}}for(let{id:N,bounds:G}of $.boxes||[]){if(I.has(N))continue;let E=(G[3]-G[0])*0.08,_=(G[5]-G[2])*0.08;B(G[0]+E,G[2]+_,G[3]-E,G[5]-_,G[4])}for(let[N,G,E,_,j]of $.trees||[]){if(Math.abs(N-K)>H+j||Math.abs(G-X)>H+j)continue;let[F,A]=Y(N-j,G-j),[O,L]=Y(N+j,G+j);for(let z=Math.max(0,A);z<=Math.min(J-1,L);z++)for(let S=Math.max(0,F);S<=Math.min(J-1,O);S++){let Z2=U+(S+0.5)*1.5-N,t=Q+(z+0.5)*1.5-G;if(Z2*Z2+t*t>j*j)continue;let e=z*J+S;W[e]=Math.max(W[e],E),V[e]=Math.min(V[e],_)}}return{n:J,x0:U,z0:Q,solid:D,crown:W,crownLow:V}}function r8($,K,X,H,I=!0,J=null){let U=Math.PI/180,Q=Math.cos(H*U),D=[Math.sin(X*U)*Q,Math.sin(H*U),Math.cos(X*U)*Q],[W,V,Y,B,N,G]=K,E=Math.max(1,N-V),_=[],j=(f,d,x,q,K2,$2)=>{let B2=f*D[0]+d*D[2];if(B2<0.12)return;for(let U2=0;U2<5;U2++)for(let[M,g]of[[0,2],[0.3,1.2],[0.65,0.7]]){let h=(U2+0.5)/5,i=Math.min(1.5,E*0.3);_.push([x+(K2-x)*h+f*0.6,V+i+(E-i)*M*0.9,q+($2-q)*h+d*0.6,B2*g])}};j(0,1,W,G,B,G),j(0,-1,W,Y,B,Y),j(1,0,B,Y,B,G),j(-1,0,W,Y,W,G);for(let f=0;f<3;f++)for(let d=0;d<3;d++)_.push([W+(B-W)*(f+0.5)/3,N+0.3,Y+(G-Y)*(d+0.5)/3,0.35]);if(J)for(let f of[-3,0,3])for(let d of[1.2,3.5,Math.min(E,8)]){let x=J[0]+D[2]*f+D[0]*0.8,q=J[1]-D[0]*f+D[2]*0.8;_.push([x,V+d,q,3])}let{n:F,x0:A,z0:O,solid:L,crown:z,crownLow:S}=$,Z2=-1e4;for(let f=0;f<L.length;f++){if(L[f]>Z2)Z2=L[f];if(z[f]>Z2)Z2=z[f]}let t=1.0499999999999998/Math.max(0.2,Math.hypot(D[0],D[2])),e=0,a=0;for(let[f,d,x,q]of _){let K2=0;for(let $2=t;;$2+=t){let B2=f+D[0]*$2,U2=d+D[1]*$2,M=x+D[2]*$2;if(U2>Z2)break;let g=Math.floor((B2-A)/1.5),h=Math.floor((M-O)/1.5);if(g<0||h<0||g>=F||h>=F)break;let i=h*F+g;if(U2<L[i]+2){K2=1;break}if(I&&U2<z[i]&&U2>S[i]){if(K2+=0.3,K2>=1){K2=1;break}}}e+=K2*q,a+=q}return a?e/a:0}var k3=35,w3=20,N0=14,V0=24;function d7($,K,X,H,{turn:I=!0,maxPitch:J=k3,turnLimit:U=45,trees:Q=!0,entrance:D=null}={}){let W=I?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((B)=>Math.abs(B)<=U):[0],V=[H];for(let B=Math.ceil((H+1)/5)*5;B<=J;B+=5)V.push(B);let Y={azimuth:X,pitch:H,hidden:r8($,K,X,H,Q,D),cost:0};if(Y.cost=Y.hidden,Y.hidden<0.08)return Y;for(let B of W)for(let N of V){if(!B&&N===H)continue;let G=r8($,K,X+B,N,Q,D),E=G+0.0045*Math.abs(B)+0.006*(N-H);if(E<Y.cost)Y={azimuth:X+B,pitch:N,hidden:G,cost:E}}return Y}function l7($,K,X,{entrance:H=null,aspect:I=1,free:J=1,shift:U=0,low:Q=0.22,extent:D=0,least:W=22,wall:V=0,roof:Y=1,over:B=Y}={}){let N=K*Math.PI/180,G=X*Math.PI/180,E=Math.sin(N),_=Math.cos(N),j=Math.cos(N),F=-Math.sin(N),A=($[0]+$[3])/2,O=($[2]+$[5])/2,L=($[3]-$[0])/2,z=($[5]-$[2])/2,S=A,Z2=O;if(H)[S,Z2]=H;else if(Math.max(L,z)>10.5){let Y2=0.92*Math.min(Math.abs(E)>0.001?L/Math.abs(E):1e9,Math.abs(_)>0.001?z/Math.abs(_):1e9);S=A+E*Y2,Z2=O+_*Y2}let t=0,e=0,a=0;for(let Y2 of[$[0],$[3]])for(let V2 of[$[2],$[5]])for(let X2 of[$[1],$[4]]){let P=Y2-S,b=V2-Z2,o=P*j+b*F;t=Math.min(t,o),e=Math.max(e,o),a=Math.max(a,-(P*E+b*_)*Math.sin(G)+(X2-$[1])*Math.cos(G))}let d=1.08*Math.min(e-t,H?90:1e9)/Math.max(I,0.8),x=a/((0.47+Q)*J),q=D||Math.max(W,d,Math.min(x,1.5*Math.max(d,40))),K2=(V||$[4]-$[1])*Math.cos(G),$2=Math.max(0,a-K2),B2=U-Q*J,U2=(Y2)=>Math.max(0,(0.5-B2)*Y2-K2)/Y2,g=[((Y2)=>Math.min($2/Y2,U2(Y2)))(q),U2(q)];if(g[0]>B){if(q=Math.max(W,Math.min(q,K2/Math.max(0.05,0.5-B2-Y))),U2(q)>Y)B2=Math.min(U+0.08,0.5-Y-K2/q)}let h=q*I,i=Math.max(-h/6,Math.min(h/6,(t+e)/2)),l=-B2*q/Math.max(0.2,Math.sin(G));return{target:[S-E*l+j*i,$[1],Z2-_*l+F*i],extent:q,entrance:[S,Z2],width:e-t,roof:[...g,U2(q)]}}import*as B1 from"three";var n7={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},a8=48,S8=0.9,g3=1.12,Y4=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],o7=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],Q4=[0.25,0.2,0.06,0.24,0.28,0.1],D0={...C2,bikeExtras:{value:1},bikeScale:{value:0.05}},B4=`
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
}`,W4=`
${k1}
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
}`;function H4(){let $=[],K=[],X=[],H=[];function I(N,G,E,_,j,F,A){let O=[N,G,E,_];for(let L of[0,1,2,0,2,3])$.push(...O[L]),K.push(...j),H.push(F),X.push(...A?A[L]:[0,0])}I([-S8,0,0],[S8,0,0],[S8,g3,0],[-S8,g3,0],[0,0,1],0,[[-S8,0],[S8,0],[S8,g3],[-S8,g3]]);let J=0.31,U=1.01;I([J-0.02,U,-0.28],[J+0.02,U,-0.28],[J+0.02,U,0.28],[J-0.02,U,0.28],[0,1,0],1),I([J+0.02,U-0.025,-0.28],[J+0.02,U-0.025,0.28],[J+0.02,U+0.005,0.28],[J+0.02,U+0.005,-0.28],[1,0,0],1),I([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let Q=0.47,D=0.79,W=0.8,V=0.99,Y=0.17;I([Q,W,-Y],[D,W,-Y],[D,V,-Y],[Q,V,-Y],[0,0,-1],3),I([D,W,Y],[Q,W,Y],[Q,V,Y],[D,V,Y],[0,0,1],3),I([D,W,-Y],[D,W,Y],[D,V,Y],[D,V,-Y],[1,0,0],3),I([Q,W,Y],[Q,W,-Y],[Q,V,-Y],[Q,V,Y],[-1,0,0],3),I([Q,W,-Y],[Q,W,Y],[D,W,Y],[D,W,-Y],[0,1,0],3);let B=new B1.InstancedBufferGeometry;return B.setAttribute("position",new B1.Float32BufferAttribute($,3)),B.setAttribute("normal",new B1.Float32BufferAttribute(K,3)),B.setAttribute("uv",new B1.Float32BufferAttribute(X,2)),B.setAttribute("part",new B1.Float32BufferAttribute(H,1)),B}function N4($,K){let X=[],H=[],I=[],J=[0.3,0.72,0.74],U=[0.17,0.55,0.47];for(let[D,W,V,Y,B,N]of $){let G=-Y,E=V,_=K(D,W),A=(a,f,d)=>[D+V*a+G*f,_+d,W+Y*a+E*f],O=(a)=>2.3+0.55*Math.cos(Math.PI*a/N),L=(a,f,d,x)=>{let q=[f[0]-a[0],f[1]-a[1],f[2]-a[2]],K2=[d[0]-a[0],d[1]-a[1],d[2]-a[2]],$2=[q[1]*K2[2]-q[2]*K2[1],q[2]*K2[0]-q[0]*K2[2],q[0]*K2[1]-q[1]*K2[0]],B2=Math.hypot(...$2)||1;if($2[1]<0)$2.forEach((U2,M)=>$2[M]=-$2[M]);for(let U2 of[a,f,d])X.push(...U2),H.push(...x),I.push($2[0]/B2,$2[1]/B2,$2[2]/B2)},z=(a,f,d,x,q)=>{L(a,f,d,q),L(a,d,x,q)},S=B/2,Z2=6,t=[...Array(7)].map((a,f)=>-N/2+N*f/6);for(let a=0;a<6;a++){let[f,d]=[t[a],t[a+1]];z(A(-S,f,O(f)),A(S,f,O(f)),A(S,d,O(d)),A(-S,d,O(d)),J)}let e=Math.max(2,Math.round(B/3.6));for(let a=0;a<=e;a++){let f=-S+0.15+(B-0.3)*a/e;for(let d of[-1,1]){let x=d*(N/2-0.25);z(A(f-0.045,x,0),A(f+0.045,x,0),A(f+0.045,x,O(x)),A(f-0.045,x,O(x)),U),z(A(f,x-0.045,0),A(f,x+0.045,0),A(f,x+0.045,O(x)),A(f,x-0.045,O(x)),U)}for(let d=0;d<6;d++){let[x,q]=[t[d],t[d+1]];z(A(f-0.04,x,O(x)-0.12),A(f+0.04,x,O(x)-0.12),A(f+0.04,q,O(q)-0.12),A(f-0.04,q,O(q)-0.12),U)}}for(let a of[-1,1]){let f=a*(N/2-0.25);z(A(-S,f,O(f)-0.2),A(S,f,O(f)-0.2),A(S,f,O(f)-0.02),A(-S,f,O(f)-0.02),U)}}let Q=new B1.BufferGeometry;return Q.setAttribute("position",new B1.Float32BufferAttribute(X,3)),Q.setAttribute("color",new B1.Float32BufferAttribute(H,3)),Q.setAttribute("normal",new B1.Float32BufferAttribute(I,3)),Q.computeBoundingSphere(),Q}var V4=()=>new B1.ShaderMaterial({uniforms:C2,vertexColors:!0,side:B1.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${k1}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function b3($){let K=Math.sin($*12.9898)*43758.5453;return K-Math.floor(K)}function s7($,K,X,H){let I=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",J=new B1.Group;J.name="street-life",$.add(J);let U=null,Q=!1,D=null,W=null,V=null,Y=null,B=!1,N=null,G="",E=()=>I?null:n7[J1.tier];function _(){if(Q||U||!E())return;Q=!0,fetch("art/environment/street-life.json").then((L)=>{if(!L.ok)throw Error("street-life");return L.json()}).then((L)=>{if(U=L,j(),N)O(...N)}).catch((L)=>{Q=!1,console.warn("Street life",L)})}function j(){let L=[],z=[],S=[],Z2=[],t=[];for(let[x,q,K2,$2,B2,U2,M,g,h]of U.rows){let i=Q4[U2]??0.25;for(let l=0;l<B2;l++){let Y2=b3(g*31.7+l*7.13+x*0.01);if(Y2>M)continue;let V2=b3(Y2*91.3+l),X2=b3(V2*57.1+g),P=x+K2*l*U.pitch+(X2-0.5)*0.08,b=q+$2*l*U.pitch,o=h+(V2-0.5)*0.32+(X2<0.08?Math.PI:0),s=(V2-0.5)*0.24,P2=P+Math.cos(h)*s,j2=b+Math.sin(h)*s;L.push(P2),z.push(j2),S.push(X(P2,j2)),Z2.push(o);let I2=b3(g*3.1+Math.floor(l/6)*17.7),w=I2<i,w2=w?Y4[Math.floor(I2/i*3)%3]:o7[Math.floor(V2*o7.length*0.999)];t.push(Math.round(w2[0]*255),Math.round(w2[1]*255),Math.round(w2[2]*255),w||V2>0.62?255:0)}}D={px:Float32Array.from(L),pz:Float32Array.from(z),py:Float32Array.from(S),yaw:Float32Array.from(Z2),colour:Uint8Array.from(t),count:L.length},W=new Map;for(let x=0;x<D.count;x++){let q=Math.floor(D.px[x]/a8)+","+Math.floor(D.pz[x]/a8);if(!W.has(q))W.set(q,[]);W.get(q).push(x)}let e=H4(),a=n7.high.count,f=new B1.InstancedBufferAttribute(new Float32Array(a*4),4),d=new B1.InstancedBufferAttribute(new Uint8Array(a*4),4,!0);if(f.setUsage(B1.DynamicDrawUsage),d.setUsage(B1.DynamicDrawUsage),e.setAttribute("iPose",f),e.setAttribute("iColor",d),e.instanceCount=0,V=new B1.Mesh(e,new B1.ShaderMaterial({uniforms:D0,vertexShader:B4,fragmentShader:W4,side:B1.DoubleSide})),V.frustumCulled=!1,V.visible=!1,J.add(V),U.sheds.length)Y=new B1.Mesh(N4(U.sheds,X),V4()),Y.layers.enable(2),J.add(Y);A()}function F(L){if(!U||B===L)return;B=L;for(let z of U.hide)for(let S of K)if(S.architecture?.replace(z,L))break}function A(){let L=E();if(Y)Y.visible=!!L;if(F(!!L),!L&&V)V.visible=!1;G="",H()}function O(L,z){N=[L.clone(),z];let S=E();if(!S){if(V?.visible)V.visible=!1,H();return}if(!U){_();return}let Z2=z/Math.max(320,innerHeight);if(D0.bikeScale.value=Z2,z>S.span||Z2>0.12){if(V.visible)V.visible=!1,H();return}D0.bikeExtras.value=S.extras&&z<260?1:0;let t=z*1.35+20,e=t*0.2,a=[Math.round(L.x/e),Math.round(L.z/e),Math.round(Math.log2(z)*4),S.count].join("/");if(a===G){if(!V.visible)V.visible=!0,H();return}G=a;let f=[],d=Math.floor((L.x-t)/a8),x=Math.floor((L.x+t)/a8),q=Math.floor((L.z-t)/a8),K2=Math.floor((L.z+t)/a8);for(let g=d;g<=x;g++)for(let h=q;h<=K2;h++){let i=W.get(g+","+h);if(!i)continue;for(let l of i){let Y2=Math.hypot(D.px[l]-L.x,D.pz[l]-L.z);if(Y2<t)f.push(Y2,l)}}let $2=[];for(let g=0;g<f.length;g+=2)$2.push(g);if($2.length>S.count)$2=$2.sort((g,h)=>f[g]-f[h]).slice(0,S.count);let B2=V.geometry,U2=B2.attributes.iPose,M=B2.attributes.iColor;$2.forEach((g,h)=>{let i=f[g+1];U2.array.set([D.px[i],D.py[i],D.pz[i],D.yaw[i]],h*4),M.array.set(D.colour.subarray(i*4,i*4+4),h*4)}),B2.instanceCount=$2.length,U2.clearUpdateRanges(),M.clearUpdateRanges(),U2.addUpdateRange(0,$2.length*4),M.addUpdateRange(0,$2.length*4),U2.needsUpdate=M.needsUpdate=!0,V.visible=$2.length>0,H()}return g1(()=>{if(U)A();else _();if(N)O(...N)}),_(),{group:J,update:O,stats:()=>({loaded:!!U,bikes:D?.count||0,shown:V?.visible?V.geometry.instanceCount:0,sheds:U?.sheds.length||0})}}async function O9($,K,X,H){let I=()=>$.isConnected,J=(Z)=>$.querySelector("#"+Z),U=J("orbit-status"),Q=J("view"),D=J("view")?.querySelector(".sky-wash"),W=J("orbit-canvas"),V=J("place"),Y=c2.MathUtils.clamp,B=c2.MathUtils.degToRad,N=c2.MathUtils.radToDeg,G={clientWidth:0,clientHeight:0};function E(){G.clientWidth=Q.clientWidth,G.clientHeight=Q.clientHeight}E();let _=new URLSearchParams(location.search).get("pixel")==="1",j=window.CAMPUS,F=new Map([...window.PKU_BUILDINGS,...j.landscapes,...j.places].map((Z)=>[Z.id,Z])),A=new c2.Raycaster,O=new c2.Vector2,L;function z(Z){X?.(!1,Z)}let S=(Z)=>a1(Z,{tries:2,onRetry:(C,v)=>console.warn("Retrying map data",v,C?.message||C)}),Z2=G1("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:f1}),t=[W0("art/3d/",Z2),S(()=>o3()),G1("data/heritage-trees.json",{fetcher:f1}),G1("data/map-names.json",{fetcher:f1}),S(()=>o3("art/tsinghua/")),W0("art/tsinghua/",W3("catalog")),W3("places"),G1("art/environment/scene.json?v=20261203s",{fetcher:f1}),G1("art/environment/water-tiles.json",{fetcher:f1}),S(()=>N7())],e=0,[a,f,d,x,q,K2,$2,B2,U2,M]=await Promise.all(t.map((Z)=>Z.then((C)=>{return H?.(30+Math.round(36*++e/t.length),"正在载入地形与道路"),C})));Promise.all([a.geometry,K2.geometry]).then(c0);let g=a.catalog,h=K2.catalog,i=(Z,C)=>Z>=f.info.bounds[0]&&C>=f.info.bounds[1]&&Z<=f.info.bounds[2]&&C<=f.info.bounds[3],l={...f,info:{...f.info,labels:[...f.info.labels,...q.info.labels]},height:(Z,C)=>i(Z,C)?f.height(Z,C):q.height(Z,C),set:(Z,C)=>{f.set(Z,C),q.set(Z,C)}};for(let Z of $2)if(!F.has(Z.id))F.set(Z.id,{...Z,campus:"thu"});for(let Z of x){let C=F.get(Z.id);F.set(Z.id,{...C,...Z,name:Z.guide?Z.name:C?.name||Z.name,aliases:[...new Set([...Z.aliases||[],Z.name,C?.name].filter(Boolean))]})}$6(F),F.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let Y2={...e7,...t7(g)};g.models=g.models.filter((Z)=>!Y2[Z.id]);for(let Z of Object.keys(Y2))F.delete(Z);for(let[Z,C]of[[g,f],[h,q]])for(let v of Z.models){let J2=C.info.offsets[v.id]??C.height(v.origin[0],v.origin[2]);v.origin[1]+=J2,v.bounds[1]+=J2,v.bounds[4]+=J2}try{L=await a1(()=>new c2.WebGLRenderer({canvas:W,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(Z){throw Object.assign(Error("WebGL initialization failed",{cause:Z}),{code:"graphics"})}r7(L.getContext());let V2=_&&new URLSearchParams(location.search).get("bake")==="1";if(V2)for(let Z of I8)Object.assign(Q1(Z),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(V2)t8("high","override");L.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let X2=new c2.WebGLRenderTarget(1,1);l0((Z)=>{let C=L.getRenderTarget();L.setRenderTarget(X2);try{return L.compileAsync(Z,I2,j2)}finally{L.setRenderTarget(C)}});let P=G0({tier:J1.tier,deferClimb:!0,ceiling:J1.device?.mobile?"medium":"high"}),b=G0({tier:"high",slowMs:25}),o=!1,s=0,P2=!1,j2=new c2.Scene;j2.background=new c2.Color(15197654);let I2=new c2.OrthographicCamera(-100,100,100,-100,0.1,1e4),w=new t3(I2,W);function w2(Z){w.mouseButtons.LEFT=Z?c2.MOUSE.ROTATE:c2.MOUSE.PAN,w.mouseButtons.RIGHT=c2.MOUSE.ROTATE,J("pan-mode").setAttribute("aria-pressed",String(!Z)),J("rotate-mode").setAttribute("aria-pressed",String(Z));let C=_?"拖动平移":Z?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",v=_?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";Q.setAttribute("aria-label",(_?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?v:C+"。滚轮缩放。")),$.querySelector(".hint").textContent=C+"　/　滚轮缩放　/　点击建筑定位"}J("pan-mode").onclick=()=>w2(!1),J("rotate-mode").onclick=()=>w2(!0),w2(!1),w.minPolarAngle=B(25),w.maxPolarAngle=B(70),w.screenSpacePanning=!1,w.enableDamping=!1,w.rotateSpeed=0.65,w.zoomSpeed=1.05,w.zoomToCursor=!0;let W2=new Map([...g.models,...h.models].map((Z)=>[Z.id,Z]));for(let Z of F.values()){let C=Z.members?.map((v)=>W2.get(v)).filter(Boolean);if(C?.length)Z.bounds=[0,1,2].map((v)=>Math.min(...C.map((J2)=>J2.bounds[v]))).concat([3,4,5].map((v)=>Math.max(...C.map((J2)=>J2.bounds[v]))))}for(let Z of g.models)if(!F.has(Z.id))F.set(Z.id,{id:Z.id,name:"未命名建筑 "+Z.id.split("/").pop(),district:"未命名建筑"});let _2=new Intl.Collator("zh-CN",{numeric:!0}),D2=new Set(j.places.map((Z)=>Z.id)),g2=new Map;for(let Z of[...F.values()].sort((C,v)=>_2.compare(C.name,v.name))){let C=D2.has(Z.id)?"校园地标":Z.district||"建筑";if(!g2.has(C)){let v=document.createElement("optgroup");v.label=C,g2.set(C,v)}g2.get(C).append(new Option(Z.name,Z.id))}if(g2.has("校园地标"))V.append(g2.get("校园地标"));for(let[Z,C]of g2)if(Z!=="校园地标")V.append(C);let S2=!1,t2=null,T=0,k,p,y="",r=!1,H2,G2,A2,L2,z2,Q2,R2=J("place-card"),p2=(Z,C)=>[39.992-C/111034.48,116.304+Z/85403.82];function f2(Z){let C=F.get(Z),v=W2.get(Z);if(v)return[v.origin[0],v.origin[2]];if(C?.bounds)return[(C.bounds[0]+C.bounds[3])/2,(C.bounds[2]+C.bounds[5])/2];if(C?.point)return C.point;let J2=K1.anchor(C);return[J2.x,J2.z]}function u(Z){let C=F.get(Z);if(!C){R2.hidden=!0;return}let v=C.campus==="thu"||(C.district||"").startsWith("清华")?"清华大学":"北京大学",J2=D2.has(C.id)?"校园地标":C.district||"建筑";J("place-kicker").textContent=J2.includes("清华")||J2.includes("北大")||J2==="校园地标"?J2+" · "+v:v+" · "+J2,J("place-name").textContent=C.name;let F2=Z6(C.name,C.aliases),b2=C.heightNote?"高度 "+C.heightNote:F2.length?"又称 "+F2.join(" · "):"",O2=J("place-note");O2.textContent=b2,O2.hidden=!b2;let[M1,T1]=p2(...f2(Z));R2.dataset.coords=M1.toFixed(5)+", "+T1.toFixed(5);let r2=J("place-copy");r2.lastChild.textContent="复制坐标",r2.title=R2.dataset.coords,R2.hidden=!1}function E2(Z){if(Z===y&&R2.hidden===!Z)return;y=Z,V.value=Z,u(Z)}J("place-close").onclick=()=>{E2(""),F8(),e2(),clearTimeout(p),p=setTimeout(N8,100)},J("place-locate").onclick=()=>{if(y)q2(y)},J("place-sun").onclick=()=>{let Z=J("env-button");if(Z.getAttribute("aria-expanded")!=="true")Z.click()},J("place-copy").onclick=async()=>{let Z=J("place-copy"),C=Z.lastChild;try{await navigator.clipboard.writeText(R2.dataset.coords),C.textContent="已复制"}catch{C.textContent=R2.dataset.coords}clearTimeout(Z._reset),Z._reset=setTimeout(()=>{C.textContent="复制坐标"},1800)},new ResizeObserver(()=>{$.style.setProperty("--place-card-h",(R2.hidden?0:R2.offsetHeight)+"px")}).observe(R2);let k2=new c2.Group;j2.add(k2);let u2=b0(L),n2=Q0(j2,[...f.info.trees,...q.info.trees,...B2.extraTrees||[],...B2.streetTrees||[],...B2.avenueTrees||[]],e2,l.height,B2.forms,()=>x2.invalidate(),J1.tier==="low"?new Set(B2.streetTrees||[]):new Set,B2.hedges||[]),x2=$7(j2,L,n2,B2,l.height,e2,()=>{clearTimeout(p),p=setTimeout(N8,180)},J,I),v2={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(Z)=>L2?.top(Z)},K1=D7(F,W2,D2,l,q2,J("pins"),W),d2=()=>200/I2.zoom,U1=k0(L,U2,e2),X1=a7({onLost(){if(delete W.dataset.ready,cancelAnimationFrame(T),T=0,U1.stop(),J1.source!=="override"){let Z=I8.indexOf(J1.tier);if(Z>0)t8(I8[Z-1],"recovery")}z("context")},onRestored(){delete W.dataset.ready,u2.invalidate(),x2.invalidate(),e2()},onGiveUp:()=>z("graphics")});if(V2)window.__bake={look:(Z,C,v)=>i1(new c2.Vector3(Z,0,C),45,30,v),ready:()=>r&&Boolean(W.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:L,scene:j2,camera:I2,controls:w,env:x2,frames:u2,drawScene:(Z)=>I1(Z),render:()=>H8(),motion:(Z)=>{j1=Z}};for(let Z of["input","change"])$.addEventListener(Z,()=>u2.invalidate(),!0);function I1(Z){let C=d2(),v=C>900,{farDetail:J2}=Q1(),F2=v&&(J2===0||C>1500&&J2<2),b2=!F2?1:J2===0&&C>1500?4:2;f.merge(v,b2),q.merge(v,b2),n2.coarse(F2),A2?.setWide(v),Q2?.setWide(v),H2?.setWide(v),G2?.setWide(v),x2.focus(w.target,I2);let O2=C>=350;if(O2)H2?.shadowPass(!0),G2?.shadowPass(!0);try{x2.renderShadow()}finally{if(O2)H2?.shadowPass(!1),G2?.shadowPass(!1)}L.render(j2,Z)}function P1(){if(r&&S2&&I()&&!T)T=requestAnimationFrame(H8)}let N1=0,b1=[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")],A1=new Uint8Array(4096);function e1(){let Z=L.getContext();if(!Z||L.getRenderTarget())return;let C=W.getBoundingClientRect(),v=L.getPixelRatio();for(let J2 of b1){let F2=J2.getBoundingClientRect();if(!F2.width||F2.bottom<C.top||F2.top>C.bottom||F2.right<C.left||F2.left>C.right)continue;let b2=Math.min(32,Math.max(1,Math.round(F2.width*v))),O2=Math.min(32,Math.max(1,Math.round(F2.height*v))),M1=Math.round((F2.left-C.left+F2.width/2)*v-b2/2),T1=Math.round((C.bottom-F2.bottom+F2.height/2)*v-O2/2);try{Z.readPixels(Math.max(0,M1),Math.max(0,T1),b2,O2,Z.RGBA,Z.UNSIGNED_BYTE,A1)}catch{return}let r2=0,o2=0,a2=0;for(let u1=0;u1<b2*O2*4;u1+=16){let Y8=(A1[u1]*0.299+A1[u1+1]*0.587+A1[u1+2]*0.114)/255;r2+=Y8,o2+=Y8*Y8,a2++}let h1=r2/a2,z1=Math.sqrt(Math.max(0,o2/a2-h1*h1)),C1=h1<0.64&&(h1>0.1||z1>0.06);if(window.__orbit)(window.__orbit.chrome??={})[J2.className.split(" ")[0]]={mean:+h1.toFixed(3),sd:+z1.toFixed(3),dense:C1};if(J2.dataset.backdrop==="dense"!==C1)if(C1)J2.dataset.backdrop="dense";else delete J2.dataset.backdrop}}function e2(){u2.invalidate(),P1()}function H8(){if(T=0,!I())return;if(!X1.canDraw(L.getContext()))return;let Z=f.thematic,C=Q1(),v=u2.capture(I2,(r2)=>{l.set("waterMask",!0),C2.envHeightMask.value=1;try{I1(r2)}finally{l.set("waterMask",!1),C2.envHeightMask.value=0}},j1&&!_?C.motionScale:1,C.msaa),J2=performance.now();if(j1&&P2&&J1.source!=="override"){let r2=J2-s;if(!J1.lean&&Q1().surfaceDetail&&b.record(r2)!=="high")x8(!0),b.reset("high"),P.reset(J1.tier);else{let o2=P.record(r2);if(o2!==J1.tier)if(I8.indexOf(o2)>I8.indexOf(J1.tier)&&J1.lean)x8(!1),P.reset(J1.tier);else x8(!1),b.reset("high"),t8(o2,"auto")}}s=J2,P2=v.drawn;let F2=r&&!V2&&J1.tier!=="low"&&Z.envPhysical.value&&Z.water.value&&Z.envIce.value<0.5&&d2()<850&&U1.eligible(I2)?1-c2.MathUtils.smoothstep(d2(),600,850):0;if(U1.present(I2,v,F2),v2.center=w.target,K1.render(I2,Q,d2(),y,v2),!j1&&J2-N1>280)N1=J2,e1();if(!W.dataset.ready)W.dataset.ready="true",U.textContent="",X?.(!0),d0();if(v2.coordinates){let{x:r2,z:o2}=w.target,[a2,h1,z1,C1]=q.info.bounds,u1=r2>=a2&&r2<=z1&&o2>=h1&&o2<=C1;J("ground-readout").textContent=(116.304+r2/85403.82).toFixed(5)+"° E　"+(39.992-o2/111034.48).toFixed(5)+"° N"+(u1?"　地形约 "+(l.height(r2,o2)+l.info.datum).toFixed(1)+" m":"")}let b2=N(w.getAzimuthalAngle()),O2=90-N(w.getPolarAngle()),M1=N(Math.atan2(Math.sin(B(b2)),Math.sin(B(O2))*Math.cos(B(b2))));J("north").style.transform="rotate("+M1+"deg)";{let r2=J("angle"),o2=Math.round(O2)+"°";if(r2.value!==o2)r2.value=o2,r2.setAttribute("aria-label","俯角 "+o2),r2.title="俯角 "+o2+"（视线与地面的夹角）"}let T1=_?"":(0.12+0.88*c2.MathUtils.smoothstep(d2(),220,1500)).toFixed(2);if(D&&D.style.opacity!==T1)D.style.opacity=T1;W.dataset.azimuth=b2.toFixed(2),W.dataset.pitch=O2.toFixed(2),W.dataset.span=d2().toFixed(2)}let j1=!1,d1;function $1(){if(!r||!S2||!I()||k)return;k=setTimeout(()=>{if(k=0,!I())return;I2.updateMatrixWorld();let Z=d2()/Math.max(1,G.clientHeight),C=(G.clientWidth+G.clientHeight)*Z;for(let v of[f,q])v.detail(Z,w.target,C);A2?.detail(Z),H2?.update(I2,G,d2(),y),G2?.update(I2,G,d2(),y),L2?.update(I2,G,d2()),n2.update(w.target,d2(),{azimuth:w.getAzimuthalAngle(),pitch:Math.PI/2-w.getPolarAngle()}),z2?.update(w.target,d2())},j1?150:85)}function N8(){if(!I())return;let Z=new URLSearchParams;if(x2.write(Z),y)Z.set("place",y);if(J1.source==="override")Z.set("quality",J1.tier);Z.set("at",[w.target.x,w.target.y,w.target.z].map((v)=>v.toFixed(1)).join(",")),Z.set("orbit",[N(w.getAzimuthalAngle()),90-N(w.getPolarAngle()),d2()].map((v)=>v.toFixed(1)).join(",")),history.replaceState(null,"","#"+Z),K?.();let C=J("pixel-link");if(C.setAttribute("data-camera-link",""),C.href="index.html?pixel=1#"+Z,J("atlas-link").href="pixel.html#"+Z,_)$.querySelector("nav [data-resume=orbit]").href="index.html#"+Z}function F8(){if(t2)t2=null,n2.cut(null)}function _8(){if(t2&&(y!==t2.id||d2()>320||Math.hypot(w.target.x-t2.tx,w.target.z-t2.tz)>45))F8();g0(I2,w,q.info.bounds),P1(),$1(),clearTimeout(p),p=setTimeout(N8,220)}w.addEventListener("change",_8);function i1(Z,C,v,J2,F2=20){w.maxPolarAngle=B(90-F2);let b2=B(_?45:C),O2=B(_?30:Y(v,F2,65)),M1=3600;w.target.copy(Z),I2.position.set(Z.x+M1*Math.sin(b2)*Math.cos(O2),Z.y+M1*Math.sin(O2),Z.z+M1*Math.cos(b2)*Math.cos(O2)),I2.zoom=Y(200/J2,w.minZoom,w.maxZoom),I2.updateProjectionMatrix(),w.update(),_8()}let V3=new c2.Vector2;function j8(){if(!I())return;let{clientWidth:Z,clientHeight:C}=G,v=Z/C;I2.left=-100*v,I2.right=100*v,I2.top=100,I2.bottom=-100,w.minZoom=200/Math.max(5700,6000/v),w.maxZoom=50;let J2=Q1(),F2=_?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,J2.maxDpr,Math.sqrt(J2.pixelBudget/(Z*C)));W.style.imageRendering=_?"pixelated":"auto";let b2=L.getSize(V3);if(L.getPixelRatio()!==F2||b2.x!==Z||b2.y!==C)L.setPixelRatio(F2),L.setSize(Z,C,!1);u2.invalidate(),I2.updateProjectionMatrix(),_8()}w.addEventListener("start",()=>{if(clearTimeout(d1),j1)return;j1=!0,$.classList.add("manipulating"),L2?.motion(!0)}),w.addEventListener("end",()=>{clearTimeout(d1),d1=setTimeout(()=>{if(j1=!1,$.classList.remove("manipulating"),P2=!1,L2?.motion(!1),J1.lean&&!o)x8(!1),b.reset("high");if(J1.source!=="override"){let Z=P.settle();if(I8.indexOf(Z)>I8.indexOf(J1.tier))x8(!1),b.reset("high"),t8(Z,"auto")}if(!I())return;if(Q1().motionScale<1)u2.invalidate();$1(),P1()},360)});let e8=null,v8=null,x1=null,D3=()=>{return e8??=[...f.info.trees,...q.info.trees,...B2.extraTrees||[],...B2.streetTrees||[],...B2.avenueTrees||[]].map(([,Z,C,v])=>{let J2=l.height(Z,C);return[Z,C,J2+8.3*v,J2+2.6*v,3.4*v]}),v8??=b8.flatMap((Z)=>Z.replaces.map((C)=>W2.get(C)).filter(Boolean).map((C)=>({id:C.id,bounds:C.bounds}))),{boxes:v8,trees:e8}},R=null,m=null;function c(Z){if(R)return R[Z]||null;m??=G1("data/building-fronts.json").then((C)=>{if(R=C,x1&&y===x1.id&&x1.view?.equals(I2.position)&&I2.zoom===x1.zoom)q2(x1.id)},()=>{R={}});return}function M2(Z,C,v){if(!C||Q.clientWidth>=Q.clientHeight)return{};if(Z)return Z.roof?{roof:Z.roof,over:0,...Z.near?{least:Z.near}:{}}:{};return v<=V0+1?{roof:0.25,over:0.2}:{}}function q2(Z){if(Z==="thu/avenue"){V8("avenue");return}let C=F.get(Z),v=C?.bounds?C.members.map((m1)=>W2.get(m1)).filter(Boolean):null,J2=W2.get(Z)||(v?{bounds:C.bounds}:null);if(!C)return;E2(Z),x1=null,F8();let F2=b8.find((m1)=>m1.place===Z&&m1.at),b2,O2;if(J2)O2=J2.bounds,b2=v?new c2.Vector3((O2[0]+O2[3])/2,O2[1],(O2[2]+O2[5])/2):new c2.Vector3(...J2.origin);else if(F2){let[m1,J8]=F2.at,G8=l.height(m1,J8),n1=F2.radius;b2=new c2.Vector3(m1,G8+1,J8),O2=[m1-n1*0.7,G8,J8-n1*0.7,m1+n1*0.7,G8+Math.max(3,Math.min(10,n1*0.6)),J8+n1*0.7]}else b2=K1.anchor(C),O2=[b2.x-3,b2.y-0.5,b2.z-3,b2.x+3,b2.y+3,b2.z+3];let M1=Math.max(0.95,Q.clientWidth/Q.clientHeight),T1=Math.hypot(O2[3]-O2[0],O2[5]-O2[2]),r2=O2[4]-O2[1],o2=Math.max(22,1.24*T1/M1,1.2*(T1*0.48+r2*0.85));if(!J2&&!F2)o2=Z==="relation/21716245"?320:135;let a2=X0(Z)||(v?.length?X0(v[0].id):null);if(a2?.phone&&Q.clientWidth<Q.clientHeight)a2={...a2,...a2.phone};let h1=!a2&&J2&&!v?c(Z):null,z1=a2?a2.azimuth:h1?h1[2]:J2||F2?0:N(w.getAzimuthalAngle()),C1=a2?a2.tilt:J2||F2?V0:Math.min(45,90-N(w.getPolarAngle())),u1=a2?.look||a2?.front||(h1?h1.slice(0,2):null);if(a2)o2=Math.max(o2,30);if(a2?.extent)o2=a2.extent;let Y8=b2;if((J2||F2)&&!_){let m1=[H2?.surfaces(),G2?.surfaces()].filter(Boolean);x1=m1.length<2||h1===void 0?{id:Z}:null;let J8=c7({meshes:m1,...D3()},(O2[0]+O2[3])/2,(O2[2]+O2[5])/2,Math.min(260,Math.max(90,o2*1.6)),new Set([Z,...(v||[]).map((U8)=>U8.id)])),G8=!!(a2||h1);if(!G8&&J2)z1=(O2[3]-O2[0]>=O2[5]-O2[2]?[0,180]:[-90,90]).map((Q8)=>[Q8,r8(J8,O2,Q8,C1,!1)+(Q8===0||Q8===-90?0:0.04)]).sort((Q8,c8)=>Q8[1]-c8[1])[0][0];let n1=a2?.tilt<w3,E8=n1?{azimuth:z1,pitch:Math.max(N0,C1)}:d7(J8,O2,z1,Y(C1,w3,k3),{turn:!0,maxPitch:k3,turnLimit:a2?30:G8?45:90,trees:!G8,entrance:u1});if(Math.abs(E8.azimuth-z1)>20)u1=null;z1=E8.azimuth,C1=E8.pitch;let r1=V1(),v1=l7(O2,z1,C1,{entrance:u1,aspect:Q.clientWidth/Q.clientHeight,free:r1.free,shift:(r1.bottom-r1.top)/2/r1.height,extent:a2?.extent||0,least:a2?30:22,low:a2?.low,wall:a2?.wall,...M2(a2,J2&&!v,C1)});if(window.__orbit)window.__orbit.focus={id:Z,azimuth:z1,pitch:C1,...v1};o2=v1.extent,Y8=new c2.Vector3(...v1.target);let m8=a2?.look?a2.front:v1.entrance;v2.focusPin=a2?.front?{id:Z,pt:new c2.Vector3(m8[0],O2[4]+1.3,m8[1])}:null;let Q3=r8(J8,O2,z1,C1,!0,v1.entrance);if(n1||Q3-r8(J8,O2,z1,C1,!1,v1.entrance)>0.05){let U8=B(z1);t2={id:Z,x:v1.entrance[0],z:v1.entrance[1],dx:Math.sin(U8),dz:Math.cos(U8),r:n1?Y(0.45*v1.extent*Q.clientWidth/Q.clientHeight,4,40):Y(0.3*v1.width,4,14),tx:v1.target[0],tz:v1.target[2],...n1?{back:6}:{},length:Y((n1?20:16)/Math.tan(B(C1)),25,n1?80:60)},n2.cut(t2)}}if(i1(Y8,z1,C1,o2,Math.min(w3,C1)),x1)x1.view=I2.position.clone(),x1.zoom=I2.zoom}let i2=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],Z1=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],E1=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],s2=()=>Q.clientWidth<Q.clientHeight||Q.clientHeight<600;function V1(){let Z=Q.getBoundingClientRect(),C=0,v=0;for(let J2 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let F2=J2.getBoundingClientRect();if(!F2.height||F2.bottom<Z.top||F2.top>Z.bottom)continue;if((F2.top+F2.bottom)/2-Z.top<Z.height/2){if(!J2.matches(".location")||s2()&&F2.width>0.35*Z.width)C=Math.max(C,F2.bottom-Z.top)}else v=Math.max(v,Z.bottom-F2.top)}return{height:Z.height,top:C,bottom:v,free:Y((Z.height-C-v)/Z.height,0.5,1)}}function q1(Z,{pitch:C,from:v,to:J2,prefer:F2,side:b2,cost:O2,depth:M1=1.06}){let T1=Q.clientWidth/Q.clientHeight,r2=B(C),o2=null,{height:a2,top:h1,bottom:z1,free:C1}=V1();for(let E8=v;E8<=J2;E8+=5){let r1=B(E8),v1=[Math.sin(r1)*Math.cos(r2),Math.sin(r2),Math.cos(r1)*Math.cos(r2)],m8=[Math.cos(r1),-Math.sin(r1)],Q3=[v1[1]*-Math.sin(r1),v1[2]*Math.cos(r1)-v1[0]*-Math.sin(r1),-v1[1]*Math.cos(r1)],U8=1/0,Q8=-1/0,c8=1/0,I3=-1/0;for(let[L0,O0]of Z){let R0=L0*m8[0]+O0*m8[1],C0=L0*Q3[0]+O0*Q3[2];U8=Math.min(U8,R0),Q8=Math.max(Q8,R0),c8=Math.min(c8,C0),I3=Math.max(I3,C0)}let E0=Math.max((I3-c8)*M1/C1,(Q8-U8)*b2/T1),P0=E0*(1+O2*Math.abs(E8-F2));if(!o2||P0<o2.cost)o2={a:E8,cost:P0,extent:E0,cx:(U8+Q8)/2,cy:(c8+I3)/2,xs:m8,up:Q3}}let{xs:u1,up:Y8,cx:m1}=o2,J8=o2.cy+(h1-z1)/2/a2*o2.extent,G8=u1[0]*Y8[2]-u1[1]*Y8[0],n1=new c2.Vector3((m1*Y8[2]-u1[1]*J8)/G8,0,(u1[0]*J8-m1*Y8[0])/G8);i1(n1,o2.a,C,o2.extent)}function L1(){if(E2(""),s2()){q1([...Z1,...E1],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let Z=Q.clientWidth/Q.clientHeight;q1(i2,{pitch:59,from:-40,to:50,prefer:10,side:Z<1?1.1:1.04,cost:Z<1?0.001:0.003})}function O1(){let Z=new URLSearchParams(location.hash.slice(1)),C=Y2[Z.get("place")]||Z.get("place"),v=i7(location.hash);if(v)t8(v,"override"),J1.source="override",P.reset(v);if(Z.get("detail")==="lean"||Z.get("detail")==="full")o=!0,x8(Z.get("detail")==="lean");x2.restore(Z);let J2=Z.get("at")?.split(",").map(Number),F2=Z.get("orbit")?.split(",").map(Number);if(J2?.length===3&&F2?.length===3&&[...J2,...F2].every(Number.isFinite)&&F2[2]>0){E2(F.has(C)?C:""),i1(new c2.Vector3(Y(J2[0],q.info.bounds[0],q.info.bounds[2]),Y(J2[1],-10,100),Y(J2[2],q.info.bounds[1],q.info.bounds[3])),F2[0],F2[1],F2[2],Y(F2[1],N0,20));return}if(Z.get("view")==="avenue"){V8("avenue");return}if(Z.get("view")==="thu"){V8("thu");return}if(Z.get("view")==="pku"){V8("pku");return}if(Z.get("view")==="all"){L1();return}if(F.has(C)){q2(C);return}L1()}function V8(Z){if(E2(""),Z==="all"){L1();return}if(Z==="avenue"){i1(new c2.Vector3(575,0,-950),0,64,Math.max(3470,850*Q.clientHeight/Q.clientWidth));return}if(s2()){if(Z==="thu")q1(E1,{pitch:55,from:-25,to:25,prefer:10,side:1.06,cost:0.002});else q1(Z1,{pitch:55,from:-10,to:40,prefer:20,side:1.1,cost:0.002});return}if(Z==="thu")i1(new c2.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*Q.clientHeight/Q.clientWidth));else i1(new c2.Vector3(-130,0,0),38,53,Math.max(1680,2540*Q.clientHeight/Q.clientWidth))}J("campus-view").onchange=(Z)=>{V8(Z.target.value),Z.target.value=""},f.onChange(e2),q.onChange(e2),j2.add(f.mesh,q.mesh);let $3=0;function J3(){if($3++,H?.($3===2?96:85,$3===2?"正在绘制首帧":"正在组装校园建筑"),$3===2){if(x2.invalidate(),r=!0,x1&&y===x1.id&&x1.view?.equals(I2.position)&&I2.zoom===x1.zoom)q2(x1.id)}$1(),e2()}if(H2=H0(k2,a,e2,J3,z,f.thematic,"art/3d/",I,(Z)=>F.get(Z)?.name),G2=H0(k2,K2,e2,J3,z,q.thematic,"art/tsinghua/",I,(Z)=>F.get(Z)?.name),L2=x7(k2,[{campus:"pku",models:g.models,architecture:H2},{campus:"thu",models:h.models,architecture:G2}],l.height,e2,()=>x2.invalidate()),z2=s7(j2,[{campus:"pku",architecture:H2},{campus:"thu",architecture:G2}],l.height,e2),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:H2,thuArchitecture:G2,landmarks:L2,streetLife:z2,scene:j2,camera:I2};A2=V7(j2,f,e2,l.height,M);let Z3=s0();Q2=i0(j2,q,Z3,e2),Promise.allSettled([M.heavy,Z3,n2.loaded]).then(m0);let G3,U3=new Promise((Z)=>{G3=Z});Promise.all([F3,U3]).then(()=>{let Z=[H2,G2].filter((C)=>C.inView(I2)).map((C)=>C.requestAppearance());return Promise.allSettled(Z)}).then(u0),H?.(74,"正在组装校园建筑");{let Z=new c2.WebGLRenderTarget(1,1);L.setRenderTarget(Z),L.compileAsync(j2,I2).catch(()=>{}).finally(()=>Z.dispose()),L.setRenderTarget(null)}let x3=J("zone-legend"),K3=J("zone-list"),v3=[[f,A2.data.districts],[q,q.info.districts]].flatMap(([Z,C])=>C.map((v,J2)=>{let F2=[1,3,5].map((O2)=>parseInt(v.color.slice(O2,O2+2),16)/255);Z.thematic.zoneColors.value[J2].set(...F2);let b2=document.createElement("button");return b2.type="button",b2.textContent=v.name,b2.style.setProperty("--zone",v.color),K3.append(b2),b2.setAttribute("aria-pressed","false"),b2.onclick=()=>{K3.querySelectorAll("button").forEach((a2)=>a2.setAttribute("aria-pressed",String(a2===b2))),f.set("activeZone",-1),q.set("activeZone",-1),Z.set("activeZone",J2+1),E2("");let[O2,M1,T1,r2]=v.bounds,o2=new c2.Vector3((O2+T1)/2,l.height(...v.center),(M1+r2)/2);i1(o2,0,64,Math.max((T1-O2)*Q.clientHeight/Q.clientWidth,r2-M1)*1.28+35)},{name:v.name,pt:new c2.Vector3(v.center[0],l.height(...v.center)+2,v.center[1])}}));function T2(){l.set("activeZone",0),K3.querySelectorAll("button").forEach((Z)=>Z.setAttribute("aria-pressed","false")),L1()}J("drive-arrows").onchange=(Z)=>{A2.guide.visible=Z.target.checked,Q2.guide.visible=Z.target.checked,e2()},J("zone-all").onclick=T2,J("districts").onchange=(Z)=>{let C=Z.target.checked;if(x3.hidden=!C,l.set("districtView",C),v2.zones=C?v3:null,C)T2();h8(),e2()};let F1=new c2.BufferGeometry,f8=[];for(let[Z,C]of d.points)f8.push(Z,l.height(Z,C)+0.15,C);F1.setAttribute("position",new c2.Float32BufferAttribute(f8,3));let O8=new c2.Points(F1,new c2.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));O8.visible=!1,O8.renderOrder=3,j2.add(O8),new ResizeObserver(()=>{E(),j8()}).observe(Q),g1(()=>{P.reset(J1.tier),j8(),$1(),e2()});function D8(Z,C=0){i1(w.target.clone(),N(w.getAzimuthalAngle())+Z,90-N(w.getPolarAngle())+C,d2(),90-N(w.maxPolarAngle))}function R8(Z){I2.zoom=Y(I2.zoom*Z,w.minZoom,w.maxZoom),I2.updateProjectionMatrix(),w.update(),_8()}V.onchange=()=>{let Z=V.value;if(J("find-place").value)J("find-place").value="",p8();Z?q2(Z):L1()},J("fit").onclick=L1,J("north").onclick=()=>D8(-N(w.getAzimuthalAngle())),J("plus").onclick=()=>R8(1.35),J("minus").onclick=()=>R8(0.7407407407407407),J("turn-left").onclick=()=>D8(-45),J("turn-right").onclick=()=>D8(45);let $8=J("map-layers"),y8=J("layers-button"),f3;function X3(Z){if(L3($8,y8,Z),!Z)return;let C=F.get(y),v=J("place-evidence");if(v.replaceChildren(),!C?.source)return;f3??=fetch("data/appearance-references.json").then((J2)=>{if(!J2.ok)throw Error(J2.status);return J2.json()}).catch(()=>{return f3=null,{}}),f3.then((J2)=>{let F2=J2[C.id];if(!F2||y!==C.id||$8.hidden||!v.isConnected)return;let b2=document.createElement("p");if(b2.textContent=F2.note+" ",F2.url){let O2=document.createElement("a");O2.href=F2.url,O2.target="_blank",O2.rel="noreferrer",O2.textContent="复核资料",b2.append(O2)}v.querySelector("[data-appearance]")?.remove(),b2.dataset.appearance="",v.append(b2)}),v.append(document.createTextNode(C.name+(C.heightNote?" · "+C.heightNote:"")+"。"+(C.formNote||"")+" "));for(let[J2,F2]of[[C.source,"位置来源"],[C.guide,C.heightNote?"标高依据":"校方导览"],[C.formSource,"立面资料"]]){if(!J2||!/^https?:/.test(J2))continue;let b2=document.createElement("a");b2.href=J2,b2.target="_blank",b2.rel="noreferrer",b2.textContent=F2,v.append(b2," ")}}y8.onclick=()=>X3(y8.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(Z)=>{if(!$8.hidden&&!$8.contains(Z.target)&&!y8.contains(Z.target)&&!(P3()&&Z.target.closest("#orbit-canvas,#pins"))&&!Z.target.closest(".zoom,.orientation"))X3(!1)}),y8.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")X3(!1)}),$8.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")X3(!1),y8.focus()});function h8(){let Z=Number(J("basemap").value),C=Z===0,v=C&&!v2.contours;J("terrain-note").hidden=!v2.contours,v2.flat=!v,x2.physical(v&&!J("districts").checked&&!$8.querySelector("[data-layer=canopyHeights]").checked&&!$8.querySelector("[data-layer=compareWater]").checked),l.set("baseline",Z),k2.visible=v;let J2=$8.querySelector("[data-layer=roads]").checked;if(A2.roads.visible=C&&J2,Q2.roads.visible=v&&J2,A2.sports.visible=C,Q2.sports.visible=v,n2.group.visible=v&&J("trees").checked,J("trees").disabled=!v,J("outline-control").hidden=C,J("baseline-credit").hidden=C,J("raster-credit").hidden=C,J("raster-credit").textContent=Z===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",Z===3)J("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(Z===1)J("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(Z===2)J("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";e2()}J("source-photo").addEventListener("click",()=>{let{x:Z,z:C}=w.target,v=Math.max(55,Math.min(650,d2()*0.54)),J2=[116.304+(Z-v)/85403.82,39.992-(C+v)/111034.48,116.304+(Z+v)/85403.82,39.992-(C-v)/111034.48],F2=new URLSearchParams({bbox:J2.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});J("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+F2}),J("imagery-link").addEventListener("click",()=>{let{x:Z,z:C}=w.target,v=new URL("https://www.arcgis.com/apps/mapviewer/index.html");v.search=new URLSearchParams({basemap:"satellite",center:[116.304+Z/85403.82,39.992-C/111034.48].map((J2)=>J2.toFixed(6)).join(","),level:"18"}),J("imagery-link").href=v.href}),J("basemap").onchange=h8,J("outlines").onchange=(Z)=>{l.set("outlines",Z.target.checked),e2()},J("trees").onchange=h8,J("name-density").onchange=(Z)=>{v2.density=Z.target.value,e2()},J("history-trees").onchange=(Z)=>{O8.visible=Z.target.checked,J("history-legend").hidden=!O8.visible,e2()},J("coordinates").onchange=(Z)=>{v2.coordinates=Z.target.checked,J("ground-readout").hidden=!Z.target.checked,J("map-centre").hidden=!Z.target.checked,e2()},J("laser-points").onchange=(Z)=>{v2.laser=Z.target.checked,e2()};for(let Z of $8.querySelectorAll("[data-layer]"))Z.onchange=()=>{let C=Z.dataset.layer;if(l.set(C,Z.checked),C==="roads")A2.roads.visible=Z.checked&&Number(J("basemap").value)===0,Q2.roads.visible=A2.roads.visible&&!v2.contours;if(C==="contours")v2.contours=Z.checked,J("height-legend").hidden=!Z.checked,h8();if(C==="canopyHeights"||C==="compareWater")h8();if(C==="canopyHeights")J("canopy-legend").hidden=!Z.checked;if(C==="compareWater")J("water-legend").hidden=!Z.checked;e2()};J("contour-step").onchange=(Z)=>{v2.interval=Number(Z.target.value),l.set("interval",v2.interval),$8.querySelector("[data-layer=contours]").checked=!0,l.set("contours",!0),v2.contours=!0,J("height-legend").hidden=!1,h8(),e2()};let l1=J("find-place"),Y3=[...V.options].filter((Z)=>Z.value),K6=new Map(Y3.map((Z)=>[Z.value,Z])),X6=(Z)=>!!b8.find((C)=>C.place===Z||C.replaces.includes(Z)||C.clip?.model===Z)||!!F.get(Z)?.members?.some((C)=>b8.some((v)=>v.replaces.includes(C))),Y6=J6(Y3.map((Z)=>F.get(Z.value)||{id:Z.value,name:Z.textContent}),{landmark:X6,featured:(Z)=>D2.has(Z.id)||!!Z.major,locate:(Z)=>{let C=W2.get(Z.id),v=C?C.origin:K1.anchor(Z);return C?[v[0],v[2]]:[v.x,v.z]}}),Q6=(Z,C,v)=>{let J2=!1;for(let F2=0,b2=Z.length-1;F2<Z.length;b2=F2++){let[O2,M1]=Z[F2],[T1,r2]=Z[b2];if(M1>v!==r2>v&&C<(T1-O2)*(v-M1)/(r2-M1)+O2)J2=!J2}return J2},B6=()=>{let{x:Z,z:C}=w.target;return{campus:Q6(E1,Z,C)?"thu":"pku",at:[Z,C]}},U0={thu:"清华",pku:"北大"},u8=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),R1=J("place-matches"),M0=new Map(Y3.map((Z)=>[Z,Z.parentElement])),M3=!1;function I0(Z){if(!Z)return;if(l1.value="",R1.hidden=!0,p8(),q2(Z.value),l1.blur(),R1.contains(document.activeElement))Q.focus({preventScroll:!0})}function p8(){let Z=l1.value.trim().toLowerCase(),C=B6(),v=Z?Y6(Z,C).map((J2)=>K6.get(J2.id)):Y3;if(!R1.hidden)R1.hidden=!Z;if(Z&&document.activeElement===l1){R1.replaceChildren();for(let J2 of v.slice(0,8)){let F2=document.createElement("button"),b2=document.createElement("small");F2.type="button",F2.title=J2.textContent;let O2=document.createElement("i"),M1=document.createElement("span"),T1=document.createElement("b");O2.className="match-glyph",O2.setAttribute("aria-hidden","true"),O2.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/></svg>',T1.textContent=J2.textContent,M1.append(T1),F2.append(O2,M1);let r2=F.get(J2.value)?.campus==="thu"?"thu":"pku",o2=M0.get(J2).label;b2.textContent=r2===C.campus||o2.includes(U0[r2])?o2:o2+" · "+U0[r2],M1.append(b2),F2.onclick=()=>I0(J2),R1.append(F2)}if(!v.length){let J2=document.createElement("p");J2.textContent="没有匹配的地点",R1.append(J2)}if(!u8.matches){let J2=l1.closest(".location");R1.style.top=J2.offsetTop+J2.offsetHeight+8+"px",R1.style.left=J2.offsetLeft+"px",R1.style.width=Math.max(J2.offsetWidth,340)+"px"}R1.hidden=!1}if(!u8.matches||M3){if(Z||M3){for(let J2 of g2.values())J2.replaceChildren();for(let J2 of u8.matches?Y3:v)M0.get(J2).append(J2)}M3=!!Z&&!u8.matches,V.options[0].textContent=Z&&!v.length?"没有匹配的地点":"浏览校园",V.value=M3?"":y}return v[0]}function A0(){if(u8.matches&&document.activeElement===l1)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",A0),l1.onfocus=()=>{A0(),p8()},l1.oninput=p8,l1.onkeydown=(Z)=>{if(Z.isComposing)return;if(Z.key==="Enter")I0(p8()),Z.preventDefault();if(Z.key==="ArrowDown"&&!R1.hidden)Z.preventDefault(),R1.querySelector("button")?.focus();if(Z.key==="Escape")R1.hidden=!0,l1.blur()};let F0=(Z)=>{if(!R1.contains(Z.relatedTarget)&&Z.relatedTarget!==l1)R1.hidden=!0};l1.addEventListener("focusout",F0),R1.addEventListener("focusout",F0),R1.onkeydown=(Z)=>{if(Z.key==="Escape"){l1.focus(),R1.hidden=!0;return}if(Z.key==="ArrowDown"||Z.key==="ArrowUp")Z.preventDefault(),(Z.key==="ArrowDown"?Z.target.nextElementSibling:Z.target.previousElementSibling||l1)?.focus()},u8.addEventListener("change",()=>{R1.hidden=!0,p8()});let C8=null;W.addEventListener("pointerdown",(Z)=>{C8=Z.isPrimary&&Z.button===0&&!Z.shiftKey?[Z.clientX,Z.clientY]:null}),W.addEventListener("pointercancel",()=>C8=null),W.addEventListener("pointermove",(Z)=>{if(C8&&Math.hypot(C8[0]-Z.clientX,C8[1]-Z.clientY)>4)C8=null});function _0(Z,C){if(!r||!k2.visible)return;let v=W.getBoundingClientRect();O.set((Z-v.left)/v.width*2-1,1-(C-v.top)/v.height*2),A.setFromCamera(O,I2);let J2=[H2.pick(A),G2.pick(A),L2.pick(A)].filter(Boolean).sort((F2,b2)=>F2.distance-b2.distance)[0];if(J2)q2(J2.id)}W.addEventListener("pointerup",(Z)=>{if(C8)_0(Z.clientX,Z.clientY);C8=null});let W6=S0(W,{read:()=>({x:w.target.x,z:w.target.z,heading:N(w.getAzimuthalAngle()),pitch:90-N(w.getPolarAngle()),span:d2()}),apply:(Z)=>i1(new c2.Vector3(Z.x,w.target.y,Z.z),Z.heading,Z.pitch,Z.span),limits:()=>({min:200/w.maxZoom,max:200/w.minZoom}),fixed:()=>_,start:()=>w.dispatchEvent({type:"start"}),end:()=>w.dispatchEvent({type:"end"}),pick:_0});return window.addEventListener("keydown",(Z)=>{if(!I()||Z.target.closest?.("select,input,a,button")||Z.ctrlKey||Z.metaKey)return;switch(Z.key){case"ArrowLeft":D8(-10);break;case"ArrowRight":D8(10);break;case"ArrowUp":D8(0,5);break;case"ArrowDown":D8(0,-5);break;case"+":case"=":R8(1.25);break;case"-":R8(0.8);break;case"Home":L1();break;default:return}Z.preventDefault()}),W.addEventListener("webglcontextlost",(Z)=>{Z.preventDefault(),X1.lose()}),W.addEventListener("webglcontextrestored",()=>X1.restore()),{resume(Z){let C=new URLSearchParams(location.search).get("pixel")==="1",v=C&&new URLSearchParams(location.search).get("panel")==="weather"&&(!S2||Z);_=C,w.enableRotate=!_,$.classList.toggle("fixed-projection",_),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",_);for(let F2 of $.querySelectorAll("nav a"))if(F2.dataset.resume===(_?"pixel":"orbit"))F2.setAttribute("aria-current","page");else F2.removeAttribute("aria-current");if(_)w2(!1);else w2(J("rotate-mode").getAttribute("aria-pressed")==="true");if(J("north").disabled=_,_)document.title="云上校园 · 等距模式";if(x2.resume(),E(),j8(),!S2)i1(new c2.Vector3,40,34,320),S2=!0,Z=!0;if(Z)O1();if(G3(),v&&J("env-panel").hidden)J("env-button").click();N8(),$1(),e2()},suspend(){if(W6.cancel(),x2.suspend(),u2.release(),U1.release(),clearTimeout(d1),j1=!1,$.classList.remove("manipulating"),L2?.motion(!1),clearTimeout(p),clearTimeout(k),k=0,cancelAnimationFrame(T),T=0,X3(!1),J("env-button").getAttribute("aria-expanded")==="true")J("env-button").click()},flush:N8}}export{O9 as mountOrbit};
