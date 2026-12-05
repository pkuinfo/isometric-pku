import{a as r1,b as N0,c as C7,d as T7,e as q7,f as S7}from"./app-446gnjqa.js";import{Aa as W1,Ba as R7,ya as h3,za as v1}from"./app-g7kavmz7.js";import{Ca as P3,Da as S0,Ea as h8,Fa as D8,Ga as V8,Ha as A3}from"./app-9ym15bhq.js";import{$a as _1,Va as $3,Wa as l1,Xa as o2,Ya as r2,Za as F8,_a as j8,ab as E7,bb as L7,cb as d3,eb as J3}from"./app-4jk8war3.js";import{_b as i}from"./app-dcx8yqea.js";function X0($,J,K,Q,I){let X=K.heading*Math.PI/180,G=K.span/I,Y=($-Q/2)*G,D=(J-I/2)*G/Math.sin(K.pitch*Math.PI/180);return[Y*Math.cos(X)+D*Math.sin(X),D*Math.cos(X)-Y*Math.sin(X)]}function Y0([$,J]){let K=J.x-$.x,Q=J.y-$.y;return{x:($.x+J.x)/2,y:($.y+J.y)/2,distance:Math.max(1,Math.hypot(K,Q)),angle:Math.atan2(Q,K)}}function x7($,J,K){if(K)return"transform";let[Q,I]=J.map((Y,D)=>({x:Y.x-$[D].x,y:Y.y-$[D].y})),X=Math.hypot(Q.x+I.x,Q.y+I.y)/2,G=Math.hypot(Q.x-I.x,Q.y-I.y)/2;if(X>=5&&X>G*1.4&&Q.x*I.x+Q.y*I.y>0)return"orbit";if(G>=5)return"transform";return null}function b7($,J,K,Q,I,X,G,Y){let D={...$},H=J[0],B=K[0];if(K.length===2){if(H=Y0(J),B=Y0(K),Q==="orbit")return D.heading-=(B.x-H.x)*0.3,D.pitch=Math.max(20,Math.min(65,$.pitch-(B.y-H.y)*0.22)),D;D.span=Math.min(Y.max,Math.max(Y.min,$.span*H.distance/B.distance));let U=B.angle-H.angle;if(!I)D.heading+=Math.atan2(Math.sin(U),Math.cos(U))*180/Math.PI}let W=X0(H.x,H.y,$,X,G),N=X0(B.x,B.y,D,X,G);return D.x+=W[0]-N[0],D.z+=W[1]-N[1],D}function Q0($,{read:J,apply:K,limits:Q,fixed:I,start:X,end:G,pick:Y}){let D=new Map,H=[],B=[],W=null,N=null,U=0,M=()=>Array.from(D.values());function _(){if(cancelAnimationFrame(U),U=0,!D.size||D.size>2)return;let q=M();if(q.every((S,$2)=>S.x===H[$2].x&&S.y===H[$2].y))return;if(q.length===2){let S=x7(B,q,I());if(S)W=S,B=q;if(!W)return}if(q.length===1&&N)return;K(b7(J(),H,q,W,I(),$.clientWidth,$.clientHeight,Q())),H=q}function P(){H=M(),B=H,W=null}function j(q){let S=$.getBoundingClientRect();return{x:q.clientX-S.left,y:q.clientY-S.top}}function O(q){if(q.pointerType!=="touch")return;q.stopImmediatePropagation(),_();let S=j(q);if(N=D.size===0?S:null,!D.size)X();D.set(q.pointerId,S),$.setPointerCapture(q.pointerId),P()}function V(q){if(!D.has(q.pointerId))return;q.stopImmediatePropagation();let S=j(q);if(N&&Math.hypot(N.x-S.x,N.y-S.y)>4)N=null;if(D.set(q.pointerId,S),!U)U=requestAnimationFrame(_)}function C(q){if(!D.has(q.pointerId))return;if(q.stopImmediatePropagation(),q.type==="pointerup")V(q);else N=null;if(_(),D.delete(q.pointerId),P(),!D.size){if(G(),N)Y(q.clientX,q.clientY)}N=null}function E(){cancelAnimationFrame(U),U=0,N=null;let q=[...D.keys()];D.clear(),P();for(let S of q)if($.hasPointerCapture(S))$.releasePointerCapture(S);if(q.length)G()}for(let[q,S]of Object.entries({pointerdown:O,pointermove:V,pointerup:C,pointercancel:C,lostpointercapture:C}))$.addEventListener(q,S,!0);return window.addEventListener("blur",E),{cancel:E}}import*as K1 from"three";import*as s2 from"three";var C2={envSun:{value:new s2.Vector3(0,1,0)},envBeam:{value:new s2.Vector3(1,1,1)},envSky:{value:new s2.Vector3(0.7,0.7,0.7)},envGround:{value:new s2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new s2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new s2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new s2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new s2.Vector4},envPhenology:{value:new s2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new s2.Vector3},envFocus:{value:new s2.Vector3},envEye:{value:new s2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new s2.Matrix4},envTopInfo:{value:new s2.Vector4(640,200,0,0)},envHeightMask:{value:0}},f7=[0.085,0.16,0.33],v7=[0.05,0.06,0.07];function F3($,J){let K=Math.max($,-3),Q=1/(Math.sin(K*Math.PI/180)+0.15*Math.pow(K+3.885,-1.253));return f7.map((I,X)=>Math.exp(-(I+v7[X]*(1+4*J))*Q))}var B0=($,J,K)=>{return $=Math.min(1,Math.max(0,($-J)/(K-J))),$*$*(3-2*$)},_3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function O3({alt:$,cloud:J,rain:K,snow:Q,haze:I,day:X,twilight:G,daylight:Y}){let D=(f,y)=>Math.exp(-(((X-f)/y)**2)),H=D(205,60),B=D(15,50)+D(365,50),W=0.08+0.1*H-0.03*B+0.6*I+0.15*K,N=F3(60,W),U=F3(Math.max($,-1),W).map((f,y)=>(f/N[y])**0.6),M=F3(Math.max($,6),W).map((f,y)=>(f/N[y])**0.6),_=_3(M),P=[1.42,0.88,0.47],j=1-B0($,-1,7),O=M.map((f,y)=>f/_*(1-j)+P[y]*j),V=B0($,-1,0.6),C=Math.max(_3(U),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),E=0.92+0.06*Y,q=O.map((f)=>E*f*C*V*(1-J*0.94)),S=J*G*(0.3+0.08*Y-0.07*K+0.06*Q),$2=(0.72-0.14*Y*(1-J))*(1-J)+J,a=[(0.46+0.1*G+0.3*Y)*$2+S,(0.55+0.09*G+0.255*Y)*$2+S*0.97,(0.69+0.03*G+0.22*Y)*$2+S*0.9],T=_3(a),g=Math.min(1,W*0.9+I*0.6);a=a.map((f,y)=>f*(1-g)+T*[1.03,1,0.96][y]*g);let z=a.map((f,y)=>f*[0.7,0.66,0.56][y]+q[y]*0.16*[1,0.96,0.88][y]);return{beam:q,sky:a,ground:z}}function H0($,J,K){let Q=null,I=0,X=new s2.OrthographicCamera;X.layers.set(2);let G=new s2.Color(16777215);return{render(Y,D,H){if(I!==H)Q?.dispose(),Q=new s2.WebGLRenderTarget(H,H,{minFilter:s2.NearestFilter,magFilter:s2.NearestFilter,generateMipmaps:!1}),I=H;let B=new s2.Box3().setFromPoints(D),W=B.getCenter(new s2.Vector3);X.position.set(W.x,B.max.y+10,W.z),X.up.set(0,0,-1),X.lookAt(W.x,B.min.y,W.z),X.updateMatrixWorld();let N=Math.max(B.max.x-B.min.x,B.max.z-B.min.z);Object.assign(X,{left:-N/2,right:N/2,top:N/2,bottom:-N/2,near:1,far:B.max.y-B.min.y+20}),X.updateProjectionMatrix(),J.envTopMatrix.value.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),J.envTopInfo.value.set(N,X.far-X.near,0,0);let{background:U,overrideMaterial:M}=Y,_=$.getRenderTarget();Y.background=G,Y.overrideMaterial=K,$.setRenderTarget(Q),$.render(Y,X),$.setRenderTarget(_),Y.overrideMaterial=M,Y.background=U,J.envTop.value=Q.texture},dispose(){Q?.dispose(),J.envTop.value=null}}}var F1=`
#include <packing>
uniform sampler2D envShadow,envLampMap,envCityMap,envTop;
vec3 citySample(vec3 p){return texture2D(envCityMap,(p.xz-vec2(${r1[0]}.0,${r1[1]}.0))/vec2(${r1[2]-r1[0]}.0,${r1[3]-r1[1]}.0)).rgb;}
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
  float soak=envWeather.y*wet*(.14+.32*slope);
  ink*=1.-soak;
  vec3 illumination=envSky*(.80+.20*slope)+envBeam*max(0.,dot(normal,envSun))*lightAt(p+shadowLift(normal));
  illumination+=envSky*envWeather.y*wet*smoothstep(.55,1.,slope)*.16;
  float skyFace=.5+.5*dot(normal,vec3(-.56,.65,.51));
  illumination+=envSky*(skyFace-.45)*(.10*envWeather.x+.28*envDark);
  vec3 color=ink*illumination+envDark*(.22+.78*skyFace)*vec3(.074,.093,.122);
  color+=vec3(.042,.055,.066)*envWeather.y*wet*(.25+.75*slope);
  if(envDark>.01 && pools>0.){
    float light=lampPool(p);
    color+=(vec3(.44,.29,.14)*light+vec3(.39,.34,.22)*light*light)*envDark*pools*(.72+.28*wet);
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
  float wetness=envWeather.y*wet;
  float soak=wetness*(.16+.36*slope);
  ink=mix(ink,ink*ink*2.1,soak*.35);
  ink*=1.-soak;
  // Puddles gather in the low spots of paving and asphalt (medium/high tier): a broad
  // world-space noise picks them, and they mirror the sky almost fully below.
  float puddle=0.;
  if(rich && envTier>.5 && wetness>.05 && slope>.9){
    float px=length(dFdx(p.xz))+length(dFdy(p.xz));
    puddle=smoothstep(.74,.86,softNoise(p.xz*.23)+.25*softNoise(p.xz*1.1))*smoothstep(.72,1.,envWeather.y)*(1.-smoothstep(.4,1.6,px));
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
  if(puddle>0.)color=mix(color,envSky*ao*vec3(1.,1.,1.04)*(1.-.5*envDark)+vec3(.03,.04,.06),puddle*.62);
  color+=vec3(.030,.040,.050)*wetness*(.25+.75*slope)*(1.-film);
  if(envDark>.01 && pools>0.){
    float light=lampPool(p);
    vec3 artificial=vec3(.44,.29,.14)*light+vec3(.39,.34,.22)*light*light;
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
`;function W0($,J,K){let Q=new K1.Scene,I=new K1.Camera,X=new K1.Frustum,G=new K1.Matrix4,Y=J.map(([V,C])=>new K1.Box3(new K1.Vector3(V,-12,C),new K1.Vector3(V+64,20,C+64))),D=matchMedia("(prefers-reduced-motion: reduce)"),H={...C2,frame:{value:null},crop:{value:new K1.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new K1.Matrix4},upUV:{value:new K1.Vector2}},B=new K1.Vector4,W=new K1.ShaderMaterial({uniforms:H,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
      void main(){uvMap=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`uniform sampler2D frame;
      uniform mat4 toWorld;uniform vec4 crop;uniform float waves;
      uniform float seconds,envDark,envTier;uniform vec2 upUV;
      uniform vec3 envEye,envSun,envBeam,envWind,envSky;
      uniform vec4 envWeather;
      varying vec2 uvMap;
      void main(){
        vec4 base=texture2D(frame,uvMap*crop.xy+crop.zw);
        if(waves<=0. || base.a>.64 || base.a<.12){gl_FragColor=vec4(base.rgb,1.);return;}
        vec3 nearPoint=(toWorld*vec4(uvMap*2.-1.,-1.,1.)).xyz;
        bool channel=base.a>.38;
        float level=(base.a-.16-(channel?.40:0.))/.002;
        vec2 p=nearPoint.xz+envEye.xz*((level-nearPoint.y)/envEye.y);
        float scale=length(dFdx(nearPoint.xz))+length(dFdy(nearPoint.xz));

        float t=seconds*(.55+min(envWind.z,12.)*.14+.4*envWeather.y);
        vec2 dir=channel?vec2(.35,.94):envWind.xy;
        vec2 v=vec2(dot(p,dir),dot(p,vec2(-dir.y,dir.x)));
        float a=v.x*.86+1.8*sin(v.y*.18+v.x*.055)-t*1.75;
        float b=v.x*2.3+v.y*.87+sin(v.y*.61-t*.26)-t*3.1;
        float c=v.x*.27-v.y*.14+sin(v.y*.115)-t*.67;
        float fine=1.-smoothstep(.25,1.6,scale);
        float slope=.47*cos(a)+.22*cos(b)*fine+.31*cos(c);
        float crest=smoothstep(.38,.90,slope);
        vec3 normal=normalize(vec3(dir.x*slope*.16,1.,dir.y*slope*.16+.055*cos(b)*fine));
        float packet=.38+.62*smoothstep(-.65,.85,sin(v.y*.33+v.x*.12-t*.21)+.55*cos(v.x*.26-v.y*.16));
        // The orthographic camera sees every point of the lake at the same angle, so a broad
        // lobe would light the whole surface at once; a tight lobe on rippled facets, broken
        // by travelling packets, reads as glitter instead.
        float spec=pow(max(dot(normal,normalize(envSun-envEye)),0.),260.)*packet*packet;
        float light=(.022*slope+.058*crest*packet)*(1.-smoothstep(1.6,5.,scale));
        vec3 color=base.rgb+light*mix(vec3(.70,.96,1.),vec3(.48,.64,.91),envDark);
        color+=vec3(1.,.90,.68)*spec*length(envBeam)*.30;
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
            vec2 shear=vec2(slope*.35+.12*sin(v.y*.9-t*1.3),0.)*length(stepUV)*min(2.2,.25+hi*.12);
            vec4 mirrored=texture2D(frame,frameUV+stepUV*2.*hi+shear);
            if(STANDS(mirrored.a)>-11.){
              float strength=(.62-.26*smoothstep(8.,45.,hi))*(1.-smoothstep(.45,.85,envDark));
              vec3 seen=mirrored.rgb*vec3(.80,.86,.90);
              color=mix(color,seen,strength);
            }
          }
        }
        // Warm shore reflections pulse across travelling wave faces at night.
        color+=vec3(.20,.12,.05)*envDark*crest*clamp((base.r-base.b+.14)*5.,0.,1.);
        gl_FragColor=vec4(mix(base.rgb,color,waves),1.);
      }`}),N=new K1.Mesh(new K1.PlaneGeometry(2,2),W);N.frustumCulled=!1,Q.add(N);let U,M;function _(){clearTimeout(U),cancelAnimationFrame(M)}function P(){if(document.hidden||!H.frame.value)return;if(H.seconds.value=performance.now()/1000,$.render(Q,I),H.waves.value>0&&!D.matches)U=setTimeout(()=>{M=requestAnimationFrame(P)},40)}function j(V){return V.updateMatrixWorld(),X.setFromProjectionMatrix(G.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse)),Y.some((C)=>X.intersectsBox(C))}function O(){if(_(),!document.hidden)K()}return D.addEventListener("change",O),document.addEventListener("visibilitychange",O),{eligible(V){return!D.matches&&!document.hidden&&j(V)},present(V,C,E){_(),H.frame.value=C.texture,H.crop.value.copy(C.crop),H.waves.value=E,H.toWorld.value.multiplyMatrices(V.matrixWorld,V.projectionMatrixInverse),B.set(0,1,0,0).applyMatrix4(V.matrixWorldInverse).applyMatrix4(V.projectionMatrix),H.upUV.value.set(B.x*0.5,B.y*0.5),P()},stop:_,release(){_(),H.frame.value=null}}}function V0($,J,K){let[Q,I,X,G]=N0.bounds,Y=360,D=J.getAzimuthalAngle(),H=J.getPolarAngle(),B=Math.sin(D),W=Math.cos(D),N=Math.max(0.1,Math.cos(H)),U=Math.sin(H)/N,M=($.right-$.left)/($.top-$.bottom),_=M*Math.abs(W)+Math.abs(B)/N,P=M*Math.abs(B)+Math.abs(W)/N,j=Math.min((X-Q-720)/_,(G-I-720)/P),O=Math.min(($.top-$.bottom)/$.zoom,j),V=J.target,C=(f,y,s)=>Math.max(y,Math.min(s,f));V.y=C(V.y,-10,100);let E=O*_/2,q=O*P/2,S=V.y*U*B,$2=V.y*U*W;V.x=C(V.x,Math.max(K[0],Q+360+E+S),Math.min(K[2],X-360-E+S)),V.z=C(V.z,Math.max(K[1],I+360+q+$2),Math.min(K[3],G-360-q+$2));let a=O*0.65*U+500,T=Math.max(3600,a+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(T).add(V);let g=($.top-$.bottom)/O,z=T+a+400;if(Math.abs($.zoom-g)>0.0000000001||Math.abs($.far-z)>0.001)$.zoom=g,$.far=z,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as j1 from"three";function D0($){let J=new j1.OrthographicCamera,K=new j1.Matrix4,Q=new j1.Matrix4,I=new j1.Vector2,X=new j1.Vector4,G={texture:null,crop:X,drawn:!1},Y=new Map,D=null,H="",B=!1;function W(N){K.copy(Q).multiply(N.matrixWorld).multiply(N.projectionMatrixInverse);let U=K.elements;X.set(U[0],U[5],(1+U[12]-U[0])/2,(1+U[13]-U[5])/2)}return{invalidate(){B=!1},release(){for(let N of Y.values())N.dispose();Y.clear(),D=null,H="",G.texture=null,B=!1},capture(N,U,M=1,_=4){if(N.updateMatrixWorld(),$.getDrawingBufferSize(I),M<1)I.set(Math.max(1,Math.round(I.x*M)),Math.max(1,Math.round(I.y*M)));_=Math.min(_,$.capabilities.maxSamples);let P=M+"/"+_;if(P!==H)H=P,B=!1,D=Y.get(H)||null;G.drawn=!1;let j=0.87,O=I.x+2*Math.ceil(I.x*(1/j-1)/2),V=I.y+2*Math.ceil(I.y*(1/j-1)/2);if(!D){D=new j1.WebGLRenderTarget(O,V,{minFilter:j1.LinearFilter,magFilter:j1.LinearFilter,generateMipmaps:!1,samples:_}),Y.set(H,D);for(let[C,E]of Y)if(Y.size>2&&E!==D)E.dispose(),Y.delete(C)}else if(D.width!==O||D.height!==V)D.setSize(O,V),B=!1;if(B)W(N);if(!B||J.quaternion.angleTo(N.quaternion)>0.000001||Math.abs(Math.log(X.x/j))>0.065||X.z<0||X.w<0||X.x+X.z>1||X.y+X.w>1){J.copy(N),J.left*=O/I.x,J.right*=O/I.x,J.top*=V/I.y,J.bottom*=V/I.y,J.updateProjectionMatrix(),J.updateMatrixWorld(),Q.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse);let C=$.getRenderTarget();$.setRenderTarget(D);try{U(J)}finally{$.setRenderTarget(C)}B=!0,G.drawn=!0,W(N)}return G.texture=D.texture,G}}}import*as H1 from"three";import*as U0 from"three";function a1($,J){let K=globalThis.campusEarly,Q=K?.get($);if(Q)return K.delete($),Q;return fetch($,J)}function a8(){let $;return{promise:new Promise((K)=>{$=K}),open:$}}var M0=a8(),G0=a8(),I0=a8(),t8=M0.promise,X8=G0.promise,y7=I0.promise;function F0(){G0.open()}var _0=a8(),v8=_0.promise.then(()=>N8());function O0(){_0.open()}function P0(){M0.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function A0(){I0.open()}var N8=()=>y7.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)}));async function h7($,J=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...J&&{imageOrientation:"flipY"}})}catch{}let K=URL.createObjectURL($);try{let Q=new Image;return Q.src=K,await Q.decode(),Q}finally{URL.revokeObjectURL(K)}}async function A1($,{priority:J,cache:K,flipY:Q=!1}={}){let I={...J&&{priority:J},...K&&{cache:K}},X=await(J||K?fetch($,I):a1($));if(!X.ok)throw Error($+" "+X.status);let G=await h7(await X.blob(),Q),Y=new U0.Texture(G);return Y.flipY=Q&&!(globalThis.ImageBitmap&&G instanceof ImageBitmap),Y.needsUpdate=!0,Y}import*as q1 from"three";function e8($,J,K,Q){let I=K.reduce((M,_)=>M+_.position.length/3,0),X=Object.fromEntries(Object.entries(Q).map(([M,_])=>[M,new Float32Array(I*_)])),G=Object.fromEntries(Object.entries(X).map(([M,_])=>[M,new q1.BufferAttribute(_,Q[M])])),Y=()=>{let M=new q1.BufferGeometry;for(let[_,P]of Object.entries(G))M.setAttribute(_,P);return M},D=[],H=X.position,B=new q1.Vector3,W=0;for(let M of K){let _=M.position.length/3;for(let[V,C]of Object.entries(X))C.set(M[V],W*Q[V]);let P=Y();P.setDrawRange(W,_);let j=P.boundingBox=new q1.Box3;for(let V=W;V<W+_;V++)j.expandByPoint(B.fromArray(H,V*3));P.boundingSphere=j.getBoundingSphere(new q1.Sphere);let O=new q1.Mesh(P,J);$.add(O),D.push(O),W+=_}let N=Y();N.boundingBox=D.reduce((M,_)=>M.union(_.geometry.boundingBox),new q1.Box3),N.boundingSphere=N.boundingBox.getBoundingSphere(new q1.Sphere);let U=new q1.Mesh(N,J);return U.visible=!1,$.add(U),{setWide(M){if(U.visible===M)return;U.visible=M;for(let _ of D)_.visible=!M}}}var E0="art/tsinghua/";async function y8($){return W1(E0+$+".json",{options:{cache:"no-cache"},fetcher:a1})}async function L0(){await X8;let[$,J,K]=await Promise.all([W1(E0+"street-mesh.bin.gz",{read:"blob"}),y8("field-lines"),y8("oneway")]),Q=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(Q.length%7)throw Error("Incomplete regional pavement mesh");return{packed:Q,lines:J,directions:K}}function R0($,J,K,Q){let I=new H1.Group,X=new Map,G=null,Y=!1,D=()=>new H1.BufferGeometry().setAttribute("position",new H1.Float32BufferAttribute([],3)),H=new H1.Mesh(D(),new H1.MeshBasicMaterial({color:14737102,side:H1.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1})),B=new H1.Mesh(D(),new H1.MeshBasicMaterial({color:16772013,side:H1.DoubleSide}));B.visible=!1,I.add(B),$.add(I,H),Promise.all([K,N8()]).then(([N])=>W(N)).catch((N)=>console.error("Regional streets",N));function W({packed:N,lines:U,directions:M}){let _=new H1.ShaderMaterial({uniforms:J.thematic,side:H1.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${F1}
      varying float kind;varying vec3 p;uniform bool waterMask;
      void main(){float near=groundNear();vec3 c=mix(vec3(.48,.49,.46),vec3(.42,.43,.41),near);
        // Paths and plazas: granite grey slabs (lit ≈ #A29E96), steps a shade darker.
        float px=max(length(dFdx(p.xz)),length(dFdy(p.xz)));
        if(kind==2.)c=near>0.?mix(vec3(.69,.66,.59),slabDetail(vec3(.595,.59,.57),p.xz,vec2(.60,.30),.012,px,.5),near):vec3(.69,.66,.59);
        if(kind==3.)c=mix(vec3(.62,.60,.54),vec3(.50,.49,.47),near);
        if(kind==4.)c=vec3(.45,.46,.44);if(kind==5.)c=vec3(.69,.68,.60);
        if(kind==6.)c=vec3(.89,.88,.81);if(kind==7.)c=vec3(.83,.75,.51);
        vec3 city=citySample(p);if(envPhysical>.5)c=mix(campusInk(city,true),c,smoothstep(.05,.98,city.g));
        gl_FragColor=vec4(sceneLight(c,p,vec3(0.,1.,0.),.42,.82,1.),waterMask?.97:1.);}`});for(let O=0;O<N.length;O+=7){let V=N[O+6],C=Math.floor(N[O]/24000)+","+Math.floor(N[O+1]/24000);if(!X.has(C))X.set(C,{pos:[],kind:[]});let E=X.get(C);for(let q=0;q<3;q++){let S=N[O+q*2]/100,$2=N[O+q*2+1]/100,a=V===1?0.19:V===2?0.11:V===3?0.13:0.23+(V-4)*0.035;E.pos.push(S,J.height(S,$2)+a,$2),E.kind.push(V)}}if(X.size)G=e8(I,_,[...X.values()].map((O)=>({position:O.pos,roadType:O.kind})),{position:3,roadType:1}),G.setWide(Y);let P=[];for(let O of U)for(let V=1;V<O.length;V++){let T=function(g,z){let f=C[0]+(E[0]-C[0])*g+S*z,y=C[1]+(E[1]-C[1])*g+$2*z;return[f,J.height(f,y)+0.06,y]},C=O[V-1],E=O[V],q=Math.hypot(E[0]-C[0],E[1]-C[1]);if(q<0.01)continue;let S=(E[1]-C[1])*0.09/q,$2=(C[0]-E[0])*0.09/q,a=Math.ceil(q/3);for(let g=0;g<a;g++){let z=g/a,f=(g+1)/a;for(let y of[T(z,-1),T(f,-1),T(f,1),T(z,-1),T(f,1),T(z,1)])P.push(...y)}}H.geometry.dispose(),H.geometry=new H1.BufferGeometry,H.geometry.setAttribute("position",new H1.Float32BufferAttribute(P,3));let j=[];for(let[O,V,C,E]of M)for(let[q,S]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let $2=O+q*C-S*E,a=V+q*E+S*C;j.push($2,J.height($2,a)+0.53,a)}B.geometry.dispose(),B.geometry=new H1.BufferGeometry,B.geometry.setAttribute("position",new H1.Float32BufferAttribute(j,3)),Q()}return{roads:I,sports:H,guide:B,setWide(N){Y=N,G?.setWide(N)}}}import*as f2 from"three";function u7($,J,K,Q,I){let X=document.createElement("canvas");X.width=X.height=$*2;let G=X.getContext("2d");if(!G)return"none";G.scale(2,2),G.lineCap="round";let Y=K==="rain"||K==="mixed"||K==="hail",D=Y?J?14800:10500:J?22500:16500,H=Math.round($*$*Q/D),B=Math.ceil(Math.sqrt(H)),W=Math.ceil(H/B);for(let N=0;N<H;N++){let U=(N%B+0.09+Math.random()*0.82)*$/B,M=(Math.floor(N/B)+0.12+Math.random()*0.7)*$/W,_=0.65+Math.random()*0.35;if(G.globalAlpha=_,G.beginPath(),K==="rain"||Y&&N%3!==0){let P=(J?8:4)*_;G.moveTo(U,M),G.lineTo(U+P*0.16,M+P),G.lineWidth=J?1:0.75,G.strokeStyle=J?"#e4eff870":I?"#b7d2e748":"#c2d6e05a",G.stroke()}else G.arc(U,M,(K==="grains"||K==="hail"?1.1:J?1.9:1.25)*_,0,2*Math.PI),G.fillStyle=J?"#fffef0ec":"#dfecf5bb",G.fill()}return"url("+X.toDataURL()+")"}function C0($,J){let K=$.querySelector(".sky-wash"),Q=matchMedia("(prefers-reduced-motion: reduce)"),I=new Map,X="clear",G=!1,Y=!1,D=!0;function H(){let{particles:B,rain:W,snow:N}=V8[X],U=D&&!G&&!document.hidden&&!Q.matches&&B&&$.isConnected;if(U){let M=X+(Y?"-night":"");if(J.dataset.tile!==M){if(!I.has(M))I.set(M,[331,463].map((j,O)=>u7(j,O===1,B,0.45+3.6*Math.max(W*W,N*N),Y)));let[_,P]=I.get(M);J.style.setProperty("--far-particles",_),J.style.setProperty("--near-particles",P),J.dataset.tile=M,J.dataset.weather=["rain","hail"].includes(B)?"rain":"snow",J.dataset.heavy=String(N>0.8)}}J.hidden=!U}return document.addEventListener("visibilitychange",H),Q.addEventListener("change",H),{update(B,W,N,U){X=B,Y=W<0.35,D=U,K.hidden=!U;let M=V8[B],_=M.cloud>0.3||M.haze>0.7||M.snow>0.15||M.rain>0.25;K.dataset.tone=Y?"night":N<-1.5&&!_?"blue":N<8&&!_?"dusk":M.snow>0.15?"snow":M.haze>0.7?"fog":M.rain>0.25?"rain":M.cloud>0.3?"cloud":"clear",H()},suspend(){G=!0,H()},resume(){G=!1,H()}}}var R1=f2.MathUtils.smoothstep,p7={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},m7=new f2.Vector3;function T0($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let J=Date.parse($+"T12:00:00Z");return Number.isFinite(J)&&new Date(J).toISOString().slice(0,10)===$}function q0($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var L8=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function c7($){let J=O3($),{alt:K}=$,Q=1+0.6*(1-R1(K,2,12))*(1-R1(-K,1.5,7));if(Q>1){for(let N of["sky","ground"])J[N]=J[N].map((U)=>U*Q);J.beam=J.beam.map((N)=>N*(1+(Q-1)*0.5))}let I=R1(K,3,14);if(I<=0)return J;let X=O3({...$,alt:Math.max(K,55),daylight:1}),G=L8(J.beam),Y=L8(X.beam);if(G>0.0001&&Y>0.0001)J.beam=J.beam.map((N,U)=>N+(X.beam[U]*G/Y-N)*0.85*I);let D=(N)=>L8(N.beam)*Math.max(0,Math.sin(K*Math.PI/180))+L8(N.sky),H=Math.max(0,Math.sin(55*Math.PI/180)),B=L8(X.beam)*H+L8(X.sky),W=1+(Math.min(1.25,Math.max(1,Math.sqrt(B/Math.max(0.05,D(J)))))-1)*I;for(let N of["beam","sky","ground"])J[N]=J[N].map((U)=>U*W);return J}function j0($,J,K,Q,I,X,G,Y,D){let H=C0(Y("view"),Y("precipitation")),B=h8(),W=B.date,N=B.minutes,U="clear",M=!0,_=!0,P=!0,j=null,O,V=null,C=0,E=!0,q=0,S=null,$2=!1,a="campus-weather-beijing-v2";try{let d=JSON.parse(localStorage.getItem(a));if(d)S=A3(d)}catch{}let T=39.992,g=116.304,z="",f,y,s="",X2=-1,Y2=new f2.Color,E2=new f2.Color(5269121),F=new f2.Color(15197654),k=new f2.Color(11197178),A=new f2.Color(14411241),w=new f2.Color(13547952),p=()=>Math.min(r2().shadowSize,J.capabilities.maxTextureSize),b=p(),u=new f2.WebGLRenderTarget(b,b,{minFilter:f2.NearestFilter,magFilter:f2.NearestFilter,generateMipmaps:!1}),c=new f2.OrthographicCamera;c.layers.set(2);let Q2=new f2.MeshDepthMaterial({depthPacking:f2.RGBADepthPacking,side:f2.DoubleSide}),J2=H0(J,C2,Q2);_1(()=>{P=!0,X()});let I2=new f2.Color(16777215),v=new f2.Vector3(760,0,-900),P2=new f2.DataTexture(new Uint8Array([255,255,255,255]),1,1);P2.needsUpdate=!0;let T2=Y("view").querySelector(".sky-wash"),S2,N2=[],t=[],j2="",n2,l2=new f2.Vector3;for(let d of[Q.bounds[0],Q.bounds[2]])for(let K2 of[Q.bounds[1],Q.bounds[3]])for(let u2 of[-20,150])N2.push(new f2.Vector3(d,u2,K2));C2.envShadow.value=u.texture,C2.envMapSize.value=b,_1(()=>{let d=p();if(d===u.width)return;u.setSize(d,d),C2.envMapSize.value=d,P=!0,X()});let J1=null;function B1(){J1??=X8.then(()=>A1("art/environment/lamps.webp")).then((d)=>{d.format=f2.RedFormat,C2.envLampMap.value=d,X()},(d)=>{J1=null,console.warn("Lamp map",d)})}let[t2,L,m,h]=Q.bounds;C2.envLampBounds.value.set(t2,L,m-t2,h-L);let n=new f2.BufferGeometry;n.setAttribute("position",new f2.Float32BufferAttribute(Q.lamps.flatMap(([d,K2])=>[d,I(d,K2)+5.2,K2]),3));let e=new f2.Points(n,new f2.ShaderMaterial({uniforms:C2,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.5+projectionMatrix[1][1]*220.,2.5,9.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.72,.44),vec3(1.,.94,.79),core),envDark*(1.-.72*smoothstep(350.,1800.,envSpan))*(.70*core+.26*glow));}"}));$.add(e);function Z2(){y=P3(W,N,T,g);let d=W+" "+T.toFixed(3)+" "+g.toFixed(3);if(d!==z)z=d,f=S0(W,T,g),Y("env-transit").textContent="太阳正午 "+D8(f[2])+"　高度 "+P3(W,f[2],T,g).apparent.toFixed(1)+"°";let K2=y.apparent,u2=R1(K2,-8,5),R2=1-R1(K2,1,29),c2=V8[U],d2=V??c2.cloud,g2=c2.rain,i2=c2.snow,p2=c2.haze;if(j){let F2=R1(performance.now()-j.start,0,6000);if(d2=f2.MathUtils.lerp(j.from.x,d2,F2),g2=f2.MathUtils.lerp(j.from.y,g2,F2),i2=f2.MathUtils.lerp(j.from.z,i2,F2),p2=f2.MathUtils.lerp(j.from.w,p2,F2),clearTimeout(O),F2<1&&D()&&!document.hidden)O=setTimeout(Z2,450);else j=null}if(E&&Number.isFinite(S?.bearing)&&Number.isFinite(S.wind)){let F2=S.bearing*Math.PI/180;C2.envWind.value.set(-Math.sin(F2),Math.cos(F2),S.wind)}else C2.envWind.value.set(0.86,0.51,2.5);let n1=R1(K2,4,35),M1=(Date.parse(W+"T12:00Z")-Date.parse(W.slice(0,4)+"-01-01T12:00Z"))/86400000+1,k1=M1>=355||M1<=46;C2.envIce.value=Number(k1||!E&&U==="heavySnow");let D1=c7({alt:K2,cloud:d2,rain:g2,snow:i2,haze:p2,day:M1,twilight:u2,daylight:n1});C2.envSun.value.fromArray(y.direction),C2.envBeam.value.fromArray(D1.beam),C2.envSky.value.fromArray(D1.sky),C2.envGround.value.fromArray(D1.ground);let E1=R1(K2,-6,-1.5)*(1-R1(K2,2,9))*(1-d2*0.82)*(1-p2*0.6);if(C2.envSky.value.x+=0.045*E1,C2.envSky.value.y+=0.012*E1,C2.envDark.value=1-R1(K2,-6,-0.5),C2.envDark.value>0.01)B1();H.update(U,u2,K2,_),Y("view").parentElement.classList.toggle("night-ui",_&&K2<-1.5),C2.envWeather.value.set(d2,g2,i2,p2);let G1=(Date.parse(W+"T12:00Z")-Date.parse(W.slice(0,4)+"-01-01T12:00Z"))/86400000+1,b1=R1(G1,68,114)*(1-R1(G1,285,325)),R=R1(G1,64,90)*(1-R1(G1,99,135)),r=R1(G1,245,295)*(1-R1(G1,306,331));C2.envPhenology.value.set(b1,R,r,1-b1),K.season(b1,G1),Y2.copy(E2).lerp(k,u2).lerp(w,E1*0.53).lerp(A,d2*0.8*u2),$.background=_?Y2:F,C2.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),e.visible=_&&C2.envDark.value>0.04,Y("env-date-value").textContent=W,Y("env-time-value").textContent=D8(N),Y("env-date").value=W,Y("env-time").value=D8(N),Y("env-slider").value=N,Y("env-weather").value=E?"auto":U;for(let F2 of document.querySelectorAll("#env-weather-chips button"))F2.setAttribute("aria-pressed",String(F2.dataset.value===(E?"auto":U)));Y("env-slider").style.setProperty("--progress",N/1439*100+"%"),Y("env-live").setAttribute("aria-pressed",String(M)),Y("env-sun").textContent="太阳高度 "+y.apparent.toFixed(1)+"°　方位 "+y.azimuth.toFixed(1)+"°",Y("env-events").textContent="日出 "+D8(f[0])+"　日落 "+D8(f[1]),Y("env-shadow-length").textContent=K2>0?"平地上 10 米立杆影长约 "+(10/Math.tan(K2*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let l=_?Math.min(1,0.6+0.4*u2):1;if(X2!==l)X2=l,$.traverse((F2)=>{if(F2.material?.isMeshBasicMaterial)F2.material.userData.dayColor??=F2.material.color.clone(),F2.material.color.copy(F2.material.userData.dayColor).multiplyScalar(l**2)});let D2=[W,N,Math.round(g*10),Math.round(T*10),b1,_].join("/");P=P||D2!==s,s=D2,X()}function H2(){let d=_&&y.apparent>0;C2.envShadowOn.value=d?1:0;let K2=_&&r2().ambientOcclusion&&t.length>0;if(!K2)C2.envAO.value=0;if(!P||!d&&!K2)return;if(P=!1,K2)J2.render($,t,1024),C2.envAO.value=1;if(!d)return;l2.copy(C2.envSun.value),c.position.copy(v).addScaledVector(C2.envSun.value,6200),c.lookAt(v),c.updateMatrixWorld();let u2=new f2.Box3().setFromPoints((t.length?t:N2).map((i2)=>i2.clone().applyMatrix4(c.matrixWorldInverse)));Object.assign(c,{left:u2.min.x-2,right:u2.max.x+2,top:u2.max.y+2,bottom:u2.min.y-2,near:Math.max(0.1,-u2.max.z-5),far:-u2.min.z+5}),c.updateProjectionMatrix(),C2.envShadowMatrix.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),C2.envShadowTexel.value=(c.right-c.left)/u.width;let{background:R2,overrideMaterial:c2}=$,d2=J.getRenderTarget();$.background=I2,$.overrideMaterial=Q2;let g2=K.group;if(g2)g2.visible=!1;if(J.setRenderTarget(u),J.render($,c),g2)g2.visible=!0;$.overrideMaterial=c2,C2.envShadow.value=P2,K.renderShadow?.(J,$,c),C2.envShadow.value=u.texture,J.setRenderTarget(d2),$.background=R2}function V2(){clearTimeout(O),j=null,C++,$2=!1,V=null,Y("env-report").replaceChildren(),Y("weather-details").hidden=!0}function L2(){M=!1,Z2(),G()}Y("env-date").onchange=(d)=>{if(T0(d.target.value))W=d.target.value;L2()},Y("env-time").onchange=(d)=>{let K2=q0(d.target.value);if(K2!==null)N=K2;L2()},Y("env-slider").oninput=(d)=>{N=Number(d.target.value),L2()},Y("env-weather").onchange=(d)=>{if(V2(),E=d.target.value==="auto",E)q=0,G2();else U=d.target.value;Z2(),G()},Y("env-presets").onchange=(d)=>{if(d.target.value)W=W.slice(0,4)+"-"+p7[d.target.value],d.target.value="",L2()},Y("env-live").onclick=()=>{if(M=!M,M)({date:W,minutes:N}=h8());Z2(),G()},Y("env-noon").onclick=()=>{N=f[2],L2()},Y("env-night").onclick=()=>{N=1260,L2()};function W2(d=""){let K2=Y("env-report");if(!S){K2.textContent=d;return}U=S.key,V=S.cloud,Y("weather-readings").replaceChildren(...S.measurements.flatMap(([c2,d2,g2])=>{let i2=document.createElement("dt"),p2=document.createElement("dd");return i2.textContent=c2,p2.textContent=d2+g2,[i2,p2]})),Y("weather-details").hidden=!1;let R2=document.createElement("a");R2.href="https://open-meteo.com/en/docs",R2.target="_blank",R2.rel="noreferrer",R2.textContent="Open-Meteo",K2.replaceChildren(R2," · 校园网格 "+S.time.replace("T"," ")+" · "+S.label+" · "+S.temperature+" °C"+(d?" · "+d:""))}async function G2(){if(!E||!D()||document.hidden||$2||Date.now()<q)return;$2=!0;let d=++C;W2(S?"更新中":"正在读取校园网格天气…");try{let K2=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),u2=await fetch("https://api.open-meteo.com/v1/forecast?"+K2,{signal:AbortSignal.timeout(9000)});if(!u2.ok)throw Error("weather");let{current:R2}=await u2.json();if(d!==C)return;let c2=A3(R2);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(c2.key!==U||Math.abs(c2.cloud-(V??V8[U].cloud))>0.03))j={from:C2.envWeather.value.clone(),start:performance.now()};S=c2;try{localStorage.setItem(a,JSON.stringify(R2))}catch{}q=Date.now()+900000,W2(),Z2()}catch{if(d!==C)return;q=Date.now()+120000,W2(S?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(d===C)$2=!1}}Y("env-grid").onclick=()=>{V2(),E=!0,q=0,G2(),Z2(),G()};let _2=Y("env-button"),M2=Y("env-panel");function A2(d){J3(M2,_2,d)}_2.onclick=()=>A2(_2.getAttribute("aria-expanded")!=="true"),_2.addEventListener("keydown",(d)=>{if(d.key==="Escape")A2(!1)}),Y("view").parentElement.addEventListener("pointerdown",(d)=>{if(!M2.hidden&&!M2.contains(d.target)&&!_2.contains(d.target)&&!($3()&&d.target.closest("#orbit-canvas,#pins"))&&!d.target.closest(".zoom,.orientation"))A2(!1)}),M2.addEventListener("keydown",(d)=>{if(d.key==="Escape")A2(!1),_2.focus()});let q2=()=>{if(!D()||document.hidden)return;if(G2(),!M)return;let d=h8();if(d.date!==W||d.minutes!==N)({date:W,minutes:N}=d),Z2()};return setInterval(q2,1e4),document.addEventListener("visibilitychange",q2),Z2(),{renderShadow:H2,suspend(){H.suspend(),clearTimeout(O),j=null},resume(){H.resume()},invalidate(){P=!0,X2=-1,Z2()},focus(d,K2){if(T2.dataset.tone==="dusk"){let D1=Math.atan2(K2.position.x-d.x,K2.position.z-d.z),E1=Math.cos(D1)*C2.envSun.value.x-Math.sin(D1)*C2.envSun.value.z,G1=Math.round(50+E1*64);if(G1!==S2)S2=G1,T2.style.setProperty("--sun-side",G1+"%")}let u2=(K2.right-K2.left)/K2.zoom,R2=(K2.top-K2.bottom)/K2.zoom;C2.envSpan.value=R2;let c2=1/Math.max(0.33,(K2.position.y-d.y)/K2.position.distanceTo(d)),d2=Math.max(u2,R2*c2)+Math.min(1100,150/Math.max(0.07,C2.envSun.value.y)),g2=[320,640,1280].find((D1)=>D1>=d2),i2=g2?Math.round(d.x/(g2*0.75))*g2*0.75:0,p2=g2?Math.round(d.z/(g2*0.75))*g2*0.75:0,n1=[g2,i2,p2].join("/");if(n1!==j2){if(j2=n1,P=!0,t.length=0,g2)for(let D1 of[-g2,g2])for(let E1 of[-g2,g2])for(let G1 of[-20,150])t.push(new f2.Vector3(i2+D1,G1,p2+E1))}C2.envFocus.value.copy(d),C2.envEye.value.copy(m7.subVectors(d,K2.position).normalize());let M1=39.992-d.z/111034.48,k1=116.304+d.x/85403.82;if(Math.max(Math.abs(M1-T),Math.abs(k1-g))>=0.0001)T=M1,g=k1,Z2(),clearTimeout(n2),n2=setTimeout(()=>{if(_&&y.apparent>0&&l2.angleTo(C2.envSun.value)>0.0004)P=!0,X()},180)},physical(d){_=d,C2.envPhysical.value=Number(d),P=!0,Z2()},write(d){if(!M)d.set("date",W),d.set("time",D8(N));if(!E)d.set("weather",U);if(!E&&V!==null)d.set("cloud",V)},restore(d){let K2=E;V2();let u2=Number(d.get("cloud"));if(d.has("cloud")&&Number.isFinite(u2)&&u2>=0&&u2<=1)V=u2;let R2=q0(d.get("time")),c2=T0(d.get("date"))?d.get("date"):null;if(M=R2===null&&!c2,{date:W,minutes:N}=h8(),c2)W=c2;if(R2!==null)N=R2;if(E=!Object.hasOwn(V8,d.get("weather")),U=E?S?.key||"clear":d.get("weather"),E){if(V=S?.cloud??null,!K2)q=0;W2(S?"":Date.now()<q?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),G2()}Z2()}}}import*as x2 from"three";import*as E3 from"three";var z0=new Map;function Z3($){let J=z0.get($);if(!J||J.retryAt&&Date.now()>=J.retryAt)J={retryAt:0},J.promise=A1("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((K)=>{return K.anisotropy=8,K}).catch((K)=>{throw J.retryAt=Date.now()+30000,K}),z0.set($,J);return J.promise}var L3={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function k0(){C2.envTier.value=r2().surfaceDetail?l1.indexOf(o2.tier):0}k0();_1(k0);function w0($=r2()){let J=$.textureSize>=1024;return{albedo:J?"materials-1k":"materials-preview",normal:J?"materials-normal-1k":null}}var d7=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],l7=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],g0={materialInfo:{value:d7.map(($)=>new E3.Vector4(...$))},materialMean:{value:l7.map(($)=>new E3.Vector4(...$))}},x0=`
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
`;import*as h2 from"three";async function R3($="art/3d/"){let J=(A,w)=>W1($+A,{read:w,fetcher:a1}),K=new h2.TextureLoader,[Q,I,X,G,Y,D,H]=await Promise.all([J("geography.json","json"),J("terrain.dat","arrayBuffer"),...["geography.webp","sinolc.webp","water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((A)=>v1((w)=>A1($+A,w?{cache:"reload"}:void 0)))]),B=new h2.DataTexture(new Uint8Array([0,0,0,255]),1,1);B.needsUpdate=!0;let W=()=>{},N=new Set;function U(A,w,p=!1){if(N.has(A))return;N.add(A),K.load($+w,(b)=>{if(b.flipY=!1,b.generateMipmaps=!1,b.minFilter=h2.NearestFilter,b.magFilter=h2.NearestFilter,p)b.format=h2.RedFormat;b.needsUpdate=!0,a[A].value=b,W()},void 0,()=>N.delete(A))}let M=new Int16Array(I);if(M.length!==Q.cols*Q.rows)throw Error("Terrain dimensions");let[_,P,j,O]=Q.bounds,V=Q.step;function C(A,w){let p=h2.MathUtils.clamp((A-_)/V,0,Q.cols-1.00001),b=h2.MathUtils.clamp((w-P)/V,0,Q.rows-1.00001),u=Math.floor(p),c=Math.floor(b),Q2=c*Q.cols+u,J2=p-u,I2=b-c;if(J2+I2<=1)return(M[Q2]+(M[Q2+1]-M[Q2])*J2+(M[Q2+Q.cols]-M[Q2])*I2)/100;let v=Q2+Q.cols+1;return(M[v]+(M[v-1]-M[v])*(1-J2)+(M[v-Q.cols]-M[v])*(1-I2))/100}let E=new Float32Array(M.length*3);for(let A=0;A<Q.rows;A++)for(let w=0;w<Q.cols;w++){let p=A*Q.cols+w;E[3*p]=_+V*w,E[3*p+1]=M[p]/100,E[3*p+2]=P+V*A}let q=new h2.BufferAttribute(E,3);for(let A of[G,Y,D,H])A.format=h2.RedFormat;for(let A of[X,G,Y,D,H])A.flipY=!1,A.generateMipmaps=!1,A.minFilter=h2.NearestFilter,A.magFilter=h2.NearestFilter,A.needsUpdate=!0;let S=!1,$2=!1,a={...C2,lawnField:{value:B},lawnReady:{value:0},sportCover:{value:H},sportGrain:{value:B},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:B},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new h2.Vector3(1,1,1))},sceneClass:{value:D},sino:{value:G},evidence:{value:Y},compareWater:{value:!1},satellite:{value:B},baseline:{value:0},outlines:{value:!0},cover:{value:X},chm:{value:B},bounds:{value:new h2.Vector4(_,P,j-_,O-P)},base:{value:Q.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1}},T=new h2.ShaderMaterial({uniforms:a,defines:$==="art/tsinghua/"?{REGIONAL:1}:{},vertexShader:`
    uniform vec4 bounds;varying vec3 ground;varying vec2 mapUV;
    void main(){ground=position;mapUV=(position.xz-bounds.xy)/bounds.zw;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    ${F1}
    uniform float sportReady,lawnReady;uniform sampler2D sportCover,sportGrain,lawnField;uniform vec4 bounds;uniform sampler2D cover,chm,satellite,sino,evidence,sceneClass;uniform bool compareWater;uniform float base,interval;uniform int baseline;uniform bool outlines;
    uniform float envIce;uniform bool roads,water,green,canopyHeights,contours,waterMask;
    varying vec3 ground;varying vec2 mapUV;
    uniform bool districtView;uniform int activeZone;uniform vec3 zoneColors[12];uniform sampler2D districtTex;
    float noise(vec2 xy){vec3 q=fract(vec3(xy.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
    void main(){
      vec4 layers=floor(texture2D(cover,mapUV)*255.+.5);
      if(layers.a<1.)discard;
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
      vec3 tint=mix(vec3(.77,.75,.67),vec3(.475,.47,.455),near);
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
        pattern=.032*pow(max(0.,sin(ground.z*6.+sin(ground.x*.6))),5.)*(1.-smoothstep(.1,.9,pixel));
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
      vec3 n=normalize(cross(dFdx(ground),dFdy(ground)));
      n*=n.y<0.?-1.:1.;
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
      if(baseline==0 && !contours && !districtView && !canopyHeights && !compareWater){
        vec3 city=citySample(ground);
        float detail=smoothstep(.05,.98,city.g)*smoothstep(0.,.85,layers.a/255.);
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
      vec3 lit=surfaceLight(tint,ground,n,openWater?0.:r>0.?.2:.78,openWater?1.:.65,1.,openWater?.92:r==1.?.90:.80,openWater?0.:.02);
      if(openWater && !frozen && envPhysical>.5){
        // Still, slightly turbid lake water: a dark olive body colour seen through the
        // surface plus the sky dome it mirrors. Wind ripples tilt facets toward grazing
        // angles, so the mean reflectance sits well above flat-water Fresnel (~6 % at the
        // usual 34° pitch). Clear skies turn the lake blue, overcast grey-green (#757775).
        // The orthographic view would spread a mirrored sun over the whole lake, so the
        // diffuse call above carries no specular; the wave pass adds the rippled glitter.
        float facing=clamp(-envEye.y,0.,1.);
        float reflectance=.30+.62*pow(1.-facing,5.);
        vec3 dome=envSky*vec3(.86,1.02,1.30);
        dome=mix(dome,vec3(dot(dome,vec3(.3,.59,.11))),.35*envWeather.x);
        vec3 body=lit*vec3(.50,.57,.53);
        vec3 lake=mix(body,dome,reflectance);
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
    }`}),g=new h2.Group,z=72,f=[],y=new Uint32Array((Q.cols-1)*(Q.rows-1)*6),s=0,X2=new h2.BufferAttribute(y,1);for(let A=0;A<Q.rows-1;A+=z)for(let w=0;w<Q.cols-1;w+=z){let p=Math.min(w+z,Q.cols-1),b=Math.min(A+z,Q.rows-1),u=s,c=1/0,Q2=-1/0;for(let v=A;v<=b;v++)for(let P2=w;P2<=p;P2++){let T2=v*Q.cols+P2;if(c=Math.min(c,M[T2]),Q2=Math.max(Q2,M[T2]),v===b||P2===p)continue;y[s++]=T2,y[s++]=T2+Q.cols,y[s++]=T2+1,y[s++]=T2+Q.cols,y[s++]=T2+Q.cols+1,y[s++]=T2+1}let J2=new h2.BufferGeometry;J2.setAttribute("position",q),J2.setIndex(X2),J2.setDrawRange(u,s-u),J2.boundingBox=new h2.Box3(new h2.Vector3(_+w*V,c/100,P+A*V),new h2.Vector3(_+p*V,Q2/100,P+b*V)),J2.boundingSphere=J2.boundingBox.getBoundingSphere(new h2.Sphere);let I2=new h2.Mesh(J2,T);f.push(I2),g.add(I2)}let Y2=new h2.BufferGeometry;Y2.setAttribute("position",q),Y2.setIndex(X2),Y2.boundingBox=f.reduce((A,w)=>A.union(w.geometry.boundingBox),new h2.Box3),Y2.boundingSphere=Y2.boundingBox.getBoundingSphere(new h2.Sphere);let E2=new h2.Mesh(Y2,T);E2.visible=!1,g.add(E2);let F=new Map;function k(A){if(F.has(A))return F.get(A);let w=Math.ceil((Q.cols-1)/A),p=Math.ceil((Q.rows-1)/A),b=new Uint32Array(w*p*6),u=0;for(let Q2=0;Q2<Q.rows-1;Q2+=A)for(let J2=0;J2<Q.cols-1;J2+=A){let I2=Math.min(J2+A,Q.cols-1),v=Math.min(Q2+A,Q.rows-1),P2=Q2*Q.cols+J2,T2=Q2*Q.cols+I2,S2=v*Q.cols+J2,N2=v*Q.cols+I2;b[u++]=P2,b[u++]=S2,b[u++]=T2,b[u++]=S2,b[u++]=N2,b[u++]=T2}let c=new h2.BufferAttribute(b.subarray(0,u),1);return F.set(A,c),c}return{mesh:g,height:C,info:Q,thematic:a,merge(A,w=1){let p=w===!0?2:w||1,b=p>1?k(p):X2;if(Y2.index!==b)Y2.setIndex(b);if(E2.visible===A)return;E2.visible=A;for(let u of f)u.visible=!A},detail(A,w,p){if(A<0.6&&!$2)$2=!0,v1(()=>A1($+"lawn-field.webp",{priority:"low"})).then((b)=>{b.format=h2.RedFormat,b.generateMipmaps=!1,b.minFilter=h2.LinearFilter,b.magFilter=h2.LinearFilter,b.needsUpdate=!0,a.lawnField.value=b,a.lawnReady.value=1,W()}).catch(()=>{$2=!1});if(A>=0.16||a.sportReady.value||S)return;if(!Q.sportsBounds?.some(([b,u,c,Q2])=>w.x+p>=b&&w.x-p<=c&&w.z+p>=u&&w.z-p<=Q2))return;S=!0,Z3("athletics-grain").then((b)=>{a.sportGrain.value=b,a.sportReady.value=1,W()}).catch(()=>{}).finally(()=>{S=!1})},onChange(A){W=A},set(A,w){if(A==="baseline"&&w===1)U("satellite","sentinel-rgb.webp");if(A==="canopyHeights"&&w)U("chm","canopy.png",!0);if((A==="contours"||A==="districtView")&&w)U("districtTex","districts.png");a[A].value=w}}}import*as e2 from"three";function b0($,J){let{band:K,stroke:Q,crossing:I,polygon:X,guideArrow:G}=J;for(let Y of $){let P=function(O,V,C){if(!_.has(O))_.set(O,{type:V,points:[]});_.get(O).points.push(C)},j=function(O=new Set){for(let[V,C]of _)if(!O.has(V)){if(C.points.length>=2)Q(C.type,C.points);_.delete(V)}},D=Y.sections,H=Y.axis==="x",B=Y.name==="成府路",W=(O,V)=>H?[O,V]:[V,O],N=(O)=>Y.openings.some(([V,C])=>O>=V&&O<=C),U=(O,V,C)=>{let[E,q,S,$2,a]=O;return W(E,V<0?q+(S-q)*C:$2+(a-$2)*C)};for(let O of Y.links){let V=O.kind==="footway",C=O.kind==="cycleway";J.link(O.points,V?2.2:C?3.3:O.kind==="service"?4.2:6,V?"#b9b2a2":C?"#93958d":"#777a76",V?2:1)}let M=(O,V)=>Y.shoulderOpenings[O].some(([C,E])=>V>=C&&V<=E),_=new Map;for(let O=0;O<D.length;O++){let a=function(T,g,z){$2.add(T),P(T,g,z)},[V,C,E,q,S]=D[O];if(O){let[T,g,z,f,y]=D[O-1],s=(V+T)/2,X2=(Y2,E2,F,k,A,w,p)=>K(W(T,Y2),W(T,E2),W(V,F),W(V,k),A,w,p);X2(g,y,S,C,"#757775",0.09,1);{if(!N(s)&&(f-z>0.45||q-E>0.45))X2(z,f,q,E,B?"#b5b2a5":"#9caa82",0.115,B?2:1);if(!H&&!M(1,s)){let Y2=(E2)=>E2<135?1.15+0.8*Math.max(0,(E2+460)/595):2.1;X2(y,y+Y2(T),S+Y2(V),S,"#b8ad9c",0.074,2)}else if(B)for(let Y2 of[-1,1]){if(M(Y2<0?0:1,s))continue;let E2=Y2<0?g:y,F=Y2<0?C:S;X2(E2,E2+Y2*1.5,F+Y2*1.5,F,"#a4a58a",0.092,1),X2(E2+Y2*1.5,E2+Y2*4.7,F+Y2*4.7,F+Y2*1.5,"#999a93",0.087,1)}}}if(N(V)){j();continue}let $2=new Set;if(q-E<0.45)a("center","opposing",W(V,(q+E)/2));for(let T of[-1,1]){let g=T<0?C:S;if(!M(T<0?0:1,V))a("edge"+T,"edge",W(V,g-T*0.28));if(Y.dividedRuns.some(([f,y,s])=>f===T&&V>=y&&V<=s)){let f=Y.dividedLanes;for(let y=1;y<f;y++)a(T+"lane"+y,"lane",U(D[O],T,y/f))}else if(H)a("cycle"+T,"edge",W(V,g-T*2.65));if(O%22===12){let f=(H?1:-1)*T;G(U(D[O],T,0.5),H?[f,0]:[0,f])}}j($2)}j();for(let O of Y.crossingStations){let V=D.findIndex((a)=>a[0]>=O);if(V<=0)continue;let C=D[V-1],E=D[V],q=(O-C[0])/(E[0]-C[0]),S=(a)=>C[a]+q*(E[a]-C[a]),$2=S(3)-S(2)>1?[[S(1),S(2)],[S(3),S(4)]]:[[S(1),S(4)]];for(let[a,T]of $2)I([W(O,a+0.25),W(O,T-0.25)],4);for(let a of[-1,1]){let T=(H?1:-1)*a,g=O-T*4.1,z=a<0?S(1):S(3),f=a<0?S(2):S(4);Q("stop",[W(g,z+0.25),W(g,f-0.25)])}}if(!H){let O=D.find((S)=>S[0]>=144),V=D.find((S)=>S[0]>=168),C=(O[2]+O[3])/2,E=(V[2]+V[3])/2,q=(S)=>W(O[0]+(V[0]-O[0])*S,C+(E-C)*S);for(let S=1;S<11;S++){let $2=S/11,[a,T]=q($2),g=$2*1.75;X([[a-g,T+0.85],[a+g,T-0.85],[a+g,T-0.55],[a-g,T+1.15]],"#e2decd",0.158)}}}}function f0($,J){let{stroke:K,polygon:Q,profile:I,atDistance:X,flat:G,quad:Y,beam:D}=J;for(let H of $.edges)K("seam",H);for(let H of $.observedEdges)K("curbJoint",H);for(let H of $.parking)Q(H.ring,"#96948b",0.074);for(let H of $.bikes)Q(H.ring,"#b2aa9b",0.074);for(let H of $.parking)for(let B of H.rows)K("parking",B);for(let H of $.bikes)for(let[B,W]of H.rows){let N=G(...B,0.73),U=G(...W,0.73);D(G(...B,0.07),N,0.052,"#827e72"),D(N,U,0.052,"#a29e92"),D(U,G(...W,0.07),0.052,"#827e72")}for(let H of $.stairs){let B=I(H.points,1.25),W=B.at(-1).d,N=H.count||Math.max(2,Math.round(W/0.43)),U=(P,j)=>[-1,1].map((O)=>G(P.x+O*P.nx*H.width/2,P.z+O*P.nz*H.width/2,j)),M=U(B[0],0.085),_;for(let P=1;P<=N;P++){let j=U(X(B,P*W/N),0.085),O=Math.max(...[...M,...j].map((C)=>C[1])),V=([C,,E],q)=>[C,q,E];if(Y(V(M[0],O),V(M[1],O),V(j[1],O),V(j[0],O),P%2?"#b1aa97":"#b9b19e"),_!==void 0)Y(V(M[0],_),V(M[1],_),V(M[1],O),V(M[0],O),"#948d7c");_=O,M=j}}for(let H of $.fixtures){let[B,W]=H.p;if(H.type==="bollard"){D(G(B,W,0.04),G(B,W,0.85),0.18,"#787971");continue}let[N,U]=H.dir,M=(_,P,j)=>G(B+_*N-P*U,W+_*U+P*N,j);if(D(M(-1.4,0,0),M(-1.4,0,2.4),0.08,"#827f73"),D(M(-1.4,0,1.8),M(-1.4,0,2.35),0.34,"#78968c"),H.bench)D(M(-0.8,0,0.48),M(0.8,0,0.48),0.31,"#928978");if(H.shelter){for(let _ of[-1.6,1.6])D(M(_,0.5,0),M(_,0.5,2.35),0.09,"#83887f");Y(M(-2,-0.8,2.38),M(2,-0.8,2.38),M(2,0.8,2.48),M(-2,0.8,2.48),"#9caca6")}}}var K3={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function v0($,J,K=K3.crosswalk.depth,Q){let{bar:I,gap:X}=K3.crosswalk,G=$.at(-1).d,Y=Math.floor((G+X)/(I+X)),D=(G-(Y-1)*(I+X))/2,H=[];for(let B=0;B<Y;B++){let W=J($,D+B*(I+X)),[N,U]=Q||[W.nx,W.nz],M=K/(2*Math.hypot(N,U));H.push([[-1,1].map((_)=>[W.x+_*N*M,W.z+_*U*M]),I])}return H}var o7={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function C3({center:$,direction:J,length:K,movement:Q}){let I=Math.hypot(...J),X=J[0]/I,G=J[1]/I;return o7[Q].map(([Y,D])=>[$[0]+K*(D*X+Y*G),$[1]+K*(D*G-Y*X)])}var Y8="#eee9d9",X3="#c7c6b6",T3=new Map;function x1($){if(!T3.has($))T3.set($,[1,3,5].map((J)=>parseInt($.slice(J,J+2),16)/255));return T3.get($)}var y0="#6b6d6a",n7="#999791";async function h0(){let[$,J,K]=await Promise.all([W1("art/3d/surfaces.json"),W1("data/zhongguancun-avenue.json"),v1((X)=>A1("art/environment/city-preview.webp?v=16200",X?{cache:"reload"}:void 0))]);K.anisotropy=4,C2.envCityMap.value=K;let Q=(X)=>W1(X,{read:"blob"}).then((G)=>new Response(G.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),I=X8.then(()=>Promise.all([Q("art/3d/paving.bin.gz"),Q("art/3d/bridge-decks.bin.gz")])).then(([X,G])=>({packed:X,deckBuffer:G}));return{data:$,avenue:J,context:K,heavy:I}}function u0($,J,K,Q,{data:I,avenue:X,context:G,heavy:Y}){let{height:D}=J,H=new e2.Group,B=new e2.Group,W=new e2.Group,N=new Map;$.add(H,B),W.visible=!1,H.add(W);let[U,M,_,P]=r1,j=new e2.PlaneGeometry(_-U,P-M,180,150);j.rotateX(-Math.PI/2),j.translate((_+U)/2,0,(M+P)/2);let O=j.attributes.position;for(let f=0;f<O.count;f++)O.setY(f,Q(O.getX(f),O.getZ(f))-0.7);let V=new e2.ShaderMaterial({uniforms:J.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:`${F1}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        vec3 ink=sceneLight(cityInk(c,roads),p,vec3(0.,1.,0.),.35,.5,0.);
        gl_FragColor=vec4(mix(envHaze,ink,c.b),waterMask?.97:1.);}`}),C=new e2.Mesh(j,V);C.renderOrder=-2,$.add(C);let E=!1,q=0;function S(f){let y=r2().textureSize>=1024?6:3;if(E||f>y||Date.now()<q)return;E=!0,v8.then(()=>A1("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((s)=>{s.anisotropy=4,C2.envCityMap.value=s,G.dispose(),K()},()=>{E=!1,q=Date.now()+30000})}let $2=[],a=!1,g={data:I,roads:H,sports:B,outer:C,guide:W,detail:S,setWide:(f)=>{a=f;for(let y of $2)y.setWide(f)}};Promise.all([Y,N8()]).then(([f])=>z(f)).catch((f)=>console.error("Campus surfaces",f));function z({packed:f,deckBuffer:y}){function s(L,m,h,n,e,Z2=0){let H2=L.id+":"+Math.floor(m[0]/175)+","+Math.floor(m[2]/175),V2=N.get(H2);if(!V2)V2={group:L,p:[],c:[],k:[]},N.set(H2,V2);V2.p.push(...m,...h,...n),V2.c.push(...e,...e,...e),V2.k.push(Z2,Z2,Z2)}function X2(L,m,h){return[L,D(L,m)+h,m]}function Y2(L,m,h,n,e,Z2,H2=0){s(L,m,h,n,Z2,H2),s(L,m,n,e,Z2,H2)}let E2=new e2.ShaderMaterial({side:e2.DoubleSide,uniforms:J.thematic,vertexShader:`
    attribute vec3 tint;attribute float surface;varying vec3 ink,p;varying float k;
    void main(){p=position;ink=tint;k=surface;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`
    ${F1}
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
      if(envPhysical>.5)color=mix(campusInk(city,true),color,smoothstep(.05,.98,city.g));
      vec3 n=normalize(cross(dFdx(p),dFdy(p)));if(n.y<0.)n=-n;
      // Flat paving is marked .97 in the water capture: water must not mirror it (orbit-water).
      gl_FragColor=vec4(surfaceLight(color,p,n,.42,.82,1.,asphalt?.90:.78,.02),waterMask && k>.5 && k<4.5?.97:1.);
    }`});function F(L,m=2.4){let h=[],n=0;for(let e=1;e<L.length;e++){let[Z2,H2]=L[e-1],[V2,L2]=L[e],W2=V2-Z2,G2=L2-H2,_2=Math.hypot(W2,G2);if(_2<0.003)continue;let M2=Math.ceil(_2/m);for(let A2=0;A2<M2;A2++)h.push([Z2+W2*A2/M2,H2+G2*A2/M2,n+_2*A2/M2]);n+=_2}if(n)h.push([...L.at(-1),n]);return h.map(([e,Z2,H2],V2)=>{let L2=h[Math.max(0,V2-1)],W2=h[Math.min(h.length-1,V2+1)],G2=W2[0]-L2[0],_2=W2[1]-L2[1],M2=Math.hypot(G2,_2)||1;return{x:e,z:Z2,d:H2,nx:-_2/M2,nz:G2/M2}})}function k(L,m,h){let n=L.x+m*L.nx,e=L.z+m*L.nz;return[n,h===null?D(n,e):h,e]}function A(L,m,h){let n={};for(let e of["x","z","nx","nz","d"])n[e]=L[e]+(m[e]-L[e])*h;return n}function w(L,m,h,n,e,Z2,H2=0,V2=null){let L2=x1(e);for(let W2=1;W2<m.length;W2++){let G2=m[W2-1],_2=m[W2];if(_2.d<=G2.d)continue;for(let M2=G2.d;M2<_2.d-0.00001;){let A2=V2?V2[0]+V2[1]:1,q2=M2-Math.floor((M2+0.0000001)/A2)*A2,d=!V2||q2<V2[0]-0.0000001,K2=V2?Math.min(_2.d,M2-q2+(d?V2[0]:A2)):_2.d;if(d){let u2=A(G2,_2,(M2-G2.d)/(_2.d-G2.d)),R2=A(G2,_2,(K2-G2.d)/(_2.d-G2.d)),c2=[[u2,-1],[u2,1],[R2,1],[R2,-1]].map(([d2,g2])=>{let i2=k(d2,h+g2*n/2,null);return i2[1]+=Z2,i2});Y2(L,...c2,L2,H2)}M2=K2}}}function p(L,m,h,n,e){let Z2=new e2.Vector3(...m),H2=new e2.Vector3(...h),V2=H2.clone().sub(Z2).normalize(),L2=new e2.Vector3().crossVectors(V2,Math.abs(V2.y)>0.9?new e2.Vector3(1,0,0):new e2.Vector3(0,1,0)).normalize().multiplyScalar(n/2),W2=new e2.Vector3().crossVectors(V2,L2).normalize().multiplyScalar(n/2),G2=(q2)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([d,K2])=>q2.clone().addScaledVector(L2,d).addScaledVector(W2,K2).toArray()),_2=G2(Z2),M2=G2(H2),A2=x1(e);for(let q2=0;q2<4;q2++)Y2(L,_2[q2],_2[(q2+1)%4],M2[(q2+1)%4],M2[q2],A2);Y2(L,...M2,A2)}let b=new DataView(f);for(let L=0;L<b.byteLength;L+=14){let m=b.getUint16(L+12,!0),h=[0,4,8].map((n)=>X2(b.getInt16(L+n,!0)/16,b.getInt16(L+n+2,!0)/16,0.032));s(H,...h,x1(m===1?y0:m===4?"#a09b90":n7),m)}let u=new DataView(y);for(let L=0;L<u.byteLength;L+=40){if(u.getUint8(L+39))continue;let m=[0,12,24].map((h)=>[0,4,8].map((n)=>u.getFloat32(L+h+n,!0)));s(H,...m,[36,37,38].map((h)=>u.getUint8(L+h)/255))}function c(L,m){let h=1;while(h<L.length-1&&L[h].d<m)h++;let n=L[h-1],e=L[h];return A(n,e,e2.MathUtils.clamp((m-n.d)/(e.d-n.d),0,1))}function Q2(L,m,h=0){let n=K3[L];w(H,m,h,n.width,n.color||Y8,n.lift??0.158,0,n.pattern)}function J2(L,m,h){for(let[n,e]of v0(F(L,1),c,m,h))w(H,F(n,1),0,e,"#dedbcc",0.162)}function I2(L,m,h){let n=e2.ShapeUtils.triangulateShape(L.map(([e,Z2])=>new e2.Vector2(e,Z2)),[]);for(let e of n)s(H,...e.map((Z2)=>X2(...L[Z2],h)),x1(m))}let v=X.sections,P2=(L)=>X.openings.some(([m,h])=>L>=m&&L<=h);function T2(L,m,h){return X2(L,m,h)}function S2(L,m){if(m<v[0][0]||m>v.at(-1)[0])return!1;let h=Math.min(v.length-1,Math.round((m-v[0][0])/2));return L>=v[h][1]-0.45&&L<=v[h][3]+0.45}function N2(L,m){let h=L.findIndex((H2)=>H2[0]>=m);if(h<=0)return h===0?L[0]:L.at(-1);let n=L[h-1],e=L[h],Z2=(m-n[0])/(e[0]-n[0]);return n.map((H2,V2)=>H2+(e[V2]-H2)*Z2)}let t=X.junction.verges;for(let L=1;L<v.length;L++){let[m,h,,n]=v[L-1],[e,Z2,,H2]=v[L];if(m<t[0][0]||e>t.at(-1)[0]||P2((m+e)/2))continue;let[,V2,L2]=N2(t,m),[,W2,G2]=N2(t,e);for(let[_2,M2,A2,q2]of[[V2,h,Z2,W2],[n,L2,G2,H2]])Y2(H,X2(_2,m,0.052),X2(M2,m,0.052),X2(A2,e,0.052),X2(q2,e,0.052),x1("#9a958b"),2)}for(let L of X.sides){let m=F(L.points,1.7),h=L.kind==="footway",n=L.kind==="cycleway";w(H,m,0,h?2.45:n?3.1:4.4,h?"#9c968c":n?"#878883":y0,0.067,h?2:1)}for(let L=1;L<v.length;L++){let[m,h,n,e]=v[L-1],[Z2,H2,V2,L2]=v[L],W2=(G2,_2,M2,A2,q2,d,K2)=>{let u2=Math.max(1,Math.ceil(Math.max(Math.abs(_2-G2),Math.abs(M2-A2))/2));for(let R2=0;R2<u2;R2++){let c2=R2/u2,d2=(R2+1)/u2;Y2(H,T2(G2+(_2-G2)*c2,m,q2),T2(G2+(_2-G2)*d2,m,q2),T2(A2+(M2-A2)*d2,Z2,q2),T2(A2+(M2-A2)*c2,Z2,q2),x1(d),K2)}};if(W2(h,n,V2,H2,0.09,"#767875",1),W2(n,e,L2,V2,0.09,"#777975",1),!P2((m+Z2)/2))W2(n-0.22,n+0.22,V2+0.22,V2-0.22,0.16,"#c2baa1",0),W2(h-0.16,h+0.1,H2+0.1,H2-0.16,0.12,"#a8a596",0),W2(e-0.1,e+0.16,L2+0.16,L2-0.1,0.12,"#a8a596",0);if(L%28===0&&!P2(m))for(let[G2,_2]of[[(h+n)/2,1],[(n+e)/2,-1]]){let M2=(q2,d)=>X2(G2+d,m+_2*q2,0.18),A2=x1("#afd6d9");Y2(W,M2(-1.9,-0.18),M2(-1.9,0.18),M2(0.3,0.18),M2(0.3,-0.18),A2),s(W,M2(0.3,-0.72),M2(0.3,0.72),M2(2,0),A2)}}for(let L of X.markings)if(L.type==="crosswalk")J2(L.points,L.depth,L.axis);else if(L.type==="arrow")I2(C3(L),Y8,0.16);else Q2(L.type,F(L.points,1.4));let j2={profile:F,atDistance:c,flat:X2,crossing:J2,polygon:I2,link:(L,m,h,n)=>w(H,F(L,1.8),0,m,h,0.068,n),stroke:(L,m)=>Q2(L,F(m,1.4)),beam:(L,m,h,n)=>p(H,L,m,h,n),quad:(L,m,h,n,e)=>Y2(H,L,m,h,n,x1(e)),band:(L,m,h,n,e,Z2,H2)=>{let V2=Math.max(1,Math.ceil(Math.max(Math.hypot(m[0]-L[0],m[1]-L[1]),Math.hypot(h[0]-n[0],h[1]-n[1]))/2)),L2=(W2,G2,_2)=>X2(W2[0]+(G2[0]-W2[0])*_2/V2,W2[1]+(G2[1]-W2[1])*_2/V2,Z2);for(let W2=0;W2<V2;W2++)Y2(H,L2(L,m,W2),L2(L,m,W2+1),L2(n,h,W2+1),L2(n,h,W2),x1(e),H2)},guideArrow:(L,m)=>{let h=C3({center:L,direction:m,length:3.6,movement:"through"}),n=e2.ShapeUtils.triangulateShape(h.map(([e,Z2])=>new e2.Vector2(e,Z2)),[]);for(let e of n)s(W,...e.map((Z2)=>X2(...h[Z2],0.18)),x1("#afd6d9"))}};b0(I.citySections,j2),f0(I.campusStreets,j2);function n2(L,m){return I.citySections.some((h)=>{let[n,e]=h.axis==="x"?[L,m]:[m,L];if(n<h.sections[0][0]||n>h.sections.at(-1)[0])return!1;let[,Z2,,,H2]=N2(h.sections,n);return e>=Z2-1&&e<=H2+1&&h.crossingStations.some((V2)=>Math.abs(V2-n)<9)})}for(let{p:L,axis:m,width:h}of I.crossings){let[n,e]=L,[Z2,H2]=m,V2=-H2,L2=Z2;if(S2(n,e)||n2(n,e))continue;J2([[n-V2*h/2,e-L2*h/2],[n+V2*h/2,e+L2*h/2]],3.3)}for(let L of I.imagePaint.filter((m)=>!S2(...m.points[0])))w(H,F(L.points),0,L.width,L.color,0.121);for(let[,L]of I.curbs){let m=F(L,1);for(let h=1;h<m.length;h++){let n=m[h-1],e=m[h];p(H,[n.x,D(n.x,n.z)+0.12,n.z],[e.x,D(e.x,e.z)+0.12,e.z],0.145,"#bab6a6")}}let l2=[];for(let{p:L,axis:m,width:h}of I.signals){if(l2.some((W2)=>Math.hypot(W2[0]-L[0],W2[1]-L[1])<9))continue;l2.push(L);let[n,e]=m,Z2=L[1]+n*(h/2+0.8),H2=L[0]-e*(h/2+0.8);if(S2(...L)){let[,W2,,G2]=N2(v,Z2);H2=e>0?W2-0.7:G2+0.7}let V2=D(H2,Z2);p(H,[H2,V2,Z2],[H2,V2+4.5,Z2],0.14,X3);let L2=[H2+e*2.8,V2+4.35,Z2-n*2.8];p(H,[H2,V2+4.35,Z2],L2,0.13,X3),p(H,[L2[0],L2[1]-0.72,L2[2]],L2,0.3,"#404845");for(let W2=0;W2<3;W2++){let G2=[L2[0]-n*0.17,L2[1]-0.13-0.23*W2,L2[2]-e*0.17];p(H,G2,[G2[0]-n*0.05,G2[1],G2[2]-e*0.05],0.13,["#ad7465","#a79764","#688b75"][W2])}}let J1=new Map,B1=(L)=>L.join(",");for(let L of I.bridges.filter((m)=>m.part==="span")){let m=Math.max(...L.points.map(([h,n])=>D(h,n)))+5.15;for(let h of L.points)J1.set(B1(h),m)}for(let L of I.bridges){let m=L.part==="stairs",h=L.points,n=F(h,m?0.38:1.4);if(!n.length)continue;let e=n.at(-1).d,Z2=J1.get(B1(h[0]))??D(...h[0])+5.15,H2=D(...h.at(-1))+0.1,V2=Math.max(1,Math.round((Z2-H2)/0.155)),L2=(G2)=>m?Z2+(H2-Z2)*Math.round(G2/e*V2)/V2:Z2,W2=-10;for(let G2=0;G2<n.length;G2++){let _2=n[G2],M2=L2(_2.d);if(G2){let A2=n[G2-1],q2=L2(A2.d),d=x1("#aea99b"),K2=L.width/2,u2=k(A2,-K2,q2),R2=k(A2,K2,q2),c2=k(_2,K2,q2),d2=k(_2,-K2,q2);if(Y2(H,u2,R2,c2,d2,d),m&&q2!==M2)Y2(H,d2,c2,k(_2,K2,M2),k(_2,-K2,M2),x1("#877f70"));for(let g2 of[-1,1]){let i2=g2*K2;Y2(H,k(A2,i2,q2),k(_2,i2,q2),k(_2,i2,M2-0.38),k(A2,i2,q2-0.38),x1("#837d70"));for(let p2 of[0.52,1.08])p(H,k(A2,i2,q2+p2),k(_2,i2,M2+p2),0.078,X3)}}if(_2.d-W2>=2.05||G2===n.length-1){for(let A2 of[-1,1])p(H,k(_2,A2*L.width/2,M2),k(_2,A2*L.width/2,M2+1.08),0.086,X3);W2=_2.d}}if(!m)for(let G2 of[n[0],n.at(-1)])p(H,[G2.x,D(G2.x,G2.z),G2.z],[G2.x,Z2-0.38,G2.z],0.6,"#959184")}for(let[L,m]of I.sportsPaint)w(B,F(m,1.65),0,L,Y8,0.082);for(let[L,m,h,n]of I.goals){let e=D((L[0]+m[0])/2,(L[1]+m[1])/2)+0.055,Z2=(H2,V2,L2=0)=>[H2[0]-h[0]*L2,e+V2,H2[1]-h[1]*L2];for(let H2 of[L,m])p(B,Z2(H2,0),Z2(H2,n),0.1,Y8),p(B,Z2(H2,n),Z2(H2,n*0.77,1.1),0.07,Y8),p(B,Z2(H2,n*0.77,1.1),Z2(H2,0,1.5),0.07,Y8);p(B,Z2(L,n),Z2(m,n),0.1,Y8),p(B,Z2(L,n*0.77,1.1),Z2(m,n*0.77,1.1),0.07,Y8)}let t2=new Map;for(let L of N.values()){if(!t2.has(L.group))t2.set(L.group,[]);t2.get(L.group).push({position:L.p,tint:L.c,surface:L.k})}for(let[L,m]of t2)$2.push(e8(L,E2,m,{position:3,tint:3,surface:1}));for(let L of $2)L.setWide(a);N.clear(),K()}return g}import*as R8 from"three";function p0($,J,K,Q,I,X,G){let Y=window.CAMPUS,D=[],H=new R8.Vector3,B=null;function W(T){if(!G||T.button>0)return;B={id:T.currentTarget.dataset.id,x:T.clientX,y:T.clientY,pointer:T.pointerId},G.dispatchEvent(new PointerEvent("pointerdown",T)),T.preventDefault()}addEventListener("pointerup",(T)=>{if(!B||T.pointerId!==B.pointer)return;let{id:g,x:z,y:f}=B;if(B=null,g&&Math.hypot(T.clientX-z,T.clientY-f)<6)setTimeout(()=>I(g))},!0),addEventListener("pointercancel",()=>{B=null});let N=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function U(T){let g=J.get(T.id);if(g){let f=T.campus==="thu"&&T.point;return new R8.Vector3(f?f[0]:g.origin[0],g.bounds[4]+1.3,f?f[1]:g.origin[2])}let z=T.point;if(!z){let f=(T.x-Y.screenOrigin[0])/2.1213203436,y=(T.y-Y.screenOrigin[1])/1.0606601718;z=[(f+y)/2,(y-f)/2]}return new R8.Vector3(z[0],Q.height(...z)+0.5,z[1])}let M=new Map;for(let T of $.values()){let g=U(T);if(!Number.isFinite(g.x)||!Number.isFinite(g.z))continue;let z=N.indexOf(T.district);M.set(T.id,{id:T.id,name:T.name,pt:g,rank:K.has(T.id)||T.major?-1:z<0?6:z,known:!["未命名","待核","未核名","地图单体"].some((f)=>T.name.includes(f)),source:T.source,title:[T.name,...T.aliases||[]].join(" · ")})}let _=new Map,P=new Map,j=(T,g)=>Math.floor(T/30)+","+Math.floor(g/30);for(let T of M.values()){let g=j(T.pt.x,T.pt.z);if(!P.has(g))P.set(g,[]);P.get(g).push(T)}for(let T of M.values()){let g=Math.floor(T.pt.x/30),z=Math.floor(T.pt.z/30);for(let f=-1;f<=1;f++)for(let y=-1;y<=1;y++)for(let s of P.get(g+f+","+(z+y))||[]){if(s===T||T.name.length<2||s.name.length<2||!(T.name.includes(s.name)||s.name.includes(T.name)))continue;if((T.pt.x-s.pt.x)**2+(T.pt.z-s.pt.z)**2>900)continue;if(!_.has(T.id))_.set(T.id,[]);_.get(T.id).push(s.id)}}let O=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],V=[...M.values()].sort((T,g)=>T.rank-g.rank),C=O.map(([T,g])=>M.has(T)?{...M.get(T),name:g||M.get(T).name,priority:!0}:null).filter(Boolean),E=new Set(C.map((T)=>T.id)),q=V.filter((T)=>$.get(T.id)?.major&&!E.has(T.id)),S=Q.info.labels.map(([T,g,z])=>({pt:new R8.Vector3(T,z-Q.info.datum+0.12,g),n:z,name:z+" m"})),$2=Q.info.laser.map(([T,g,z,f,y,s,X2])=>({pt:new R8.Vector3(T,Q.height(T,g)+0.3,g),name:z.toFixed(2)+" m · "+f,title:y+" · "+s+" · "+X2}));function a(T,g,z,f,y){let{clientWidth:s,clientHeight:X2}=g,Y2=y.density==="major",E2=[],F=new Set,k=new Set,A=0,w=s<600?12:28,p=s<600?42:55;function b(v,P2,T2=!1){if(!v)return;if(H.copy(v.pt),y.flat&&P2==="name")H.y=Q.height(H.x,H.z)+0.5;if(H.project(T),H.z<-1||H.z>1||Math.abs(H.x)>1||H.y<-1||!T2&&H.y>1)return;let S2=(H.x+1)*s/2,N2=T2?Math.max(40,(1-H.y)*X2/2):(1-H.y)*X2/2,t=(v.name.length*(P2==="name"||P2==="zone"?12:6.5)+16)/2;if(S2<t||S2>s-t||N2<23||N2>X2-8)return;if(!T2&&Y2&&P2==="name"&&(N2<Math.min(80,X2*0.16)||N2>X2-Math.min(95,X2*0.12)))return;if(!T2&&(F.has(v.name)||_.get(v.id)?.some((t2)=>k.has(t2))||E2.some(([t2,L,m])=>Math.abs(t2-S2)<m+t+(Y2?w:4)&&Math.abs(L-N2)<(Y2?p:25))))return;let j2=D[A];if(!j2)j2=document.createElement("button"),j2.type="button",j2.onpointerdown=W,j2.onclick=(t2)=>{if((!G||t2.detail===0)&&j2.dataset.id)I(j2.dataset.id)},D.push(j2),X.append(j2);if(A++,j2.hidden)j2.hidden=!1;let n2=P2==="name"?"marker"+(v.id===f?" selected":""):"height-label "+P2;if(j2.className!==n2)j2.className=n2;if(j2.textContent!==v.name)j2.textContent=v.name;let l2=v.title||v.name,J1=v.id||"",B1=P2==="name"?0:-1;if(j2.title!==l2)j2.title=l2;if(j2.dataset.id!==J1)j2.dataset.id=J1;if(j2.tabIndex!==B1)j2.tabIndex=B1;if(j2.style.translate=Math.round(S2)+"px "+Math.round(N2)+"px",E2.push([S2,N2,t]),P2==="name"){if(F.add(v.name),v.id)k.add(v.id)}}let u=y.density!=="none";if(u&&y.zones)for(let v of y.zones)b(v,"zone");if(u){let v=M.get(f),P2=v&&y.top?.(f);b(v&&P2>v.pt.y-1.3?{...v,pt:v.pt.clone().setY(P2+1.3)}:v,"name",!0)}if(y.laser)for(let v of $2)b(v,"laser");if(y.contours){for(let v of S)if(v.n%y.interval===0)b(v,"contour")}let c=J.get(f)?.bounds||$.get(f)?.bounds,Q2=c?(v)=>v.x>c[0]-4&&v.x<c[3]+4&&v.z>c[2]-4&&v.z<c[5]+4:()=>!1,J2=V;if(y.density==="major"){for(let v of q)H.copy(v.pt).project(T),v.distance=H.x**2+H.y**2;J2=[...C,...q.sort((v,P2)=>v.distance-P2.distance)]}let I2=Math.max(4,Math.min(10,Math.round(s*X2/60000)+1));if(u)for(let v of J2){if(y.density==="major"&&F.size>=I2)break;if(!v.known||v.id===f||Q2(v.pt)||!v.priority&&(z>680&&v.rank>4||z>350&&v.rank>7))continue;b(v,"name")}for(let v=A;v<D.length;v++)if(!D[v].hidden)D[v].hidden=!0}return{render:a,anchor:U}}import{Controls as i7,MOUSE as T8,Quaternion as m0,Spherical as c0,TOUCH as C8,Vector2 as c1,Vector3 as o1,Plane as s7,Ray as r7,MathUtils as a7}from"three";var d0={type:"change"},S3={type:"start"},o0={type:"end"},Y3=new r7,l0=new s7,t7=Math.cos(70*a7.DEG2RAD),U1=new o1,z1=2*Math.PI,$1={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},q3=0.000001;class j3 extends i7{constructor($,J=null){super($,J);if(this.state=$1.NONE,this.enabled=!0,this.target=new o1,this.cursor=new o1,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:T8.ROTATE,MIDDLE:T8.DOLLY,RIGHT:T8.PAN},this.touches={ONE:C8.ROTATE,TWO:C8.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new o1,this._lastQuaternion=new m0,this._lastTargetPosition=new o1,this._quat=new m0().setFromUnitVectors($.up,new o1(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new c0,this._sphericalDelta=new c0,this._scale=1,this._panOffset=new o1,this._rotateStart=new c1,this._rotateEnd=new c1,this._rotateDelta=new c1,this._panStart=new c1,this._panEnd=new c1,this._panDelta=new c1,this._dollyStart=new c1,this._dollyEnd=new c1,this._dollyDelta=new c1,this._dollyDirection=new o1,this._mouse=new c1,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=$6.bind(this),this._onPointerDown=e7.bind(this),this._onPointerUp=J6.bind(this),this._onContextMenu=H6.bind(this),this._onMouseWheel=X6.bind(this),this._onKeyDown=Y6.bind(this),this._onTouchStart=Q6.bind(this),this._onTouchMove=B6.bind(this),this._onMouseDown=Z6.bind(this),this._onMouseMove=K6.bind(this),this._interceptControlDown=W6.bind(this),this._interceptControlUp=N6.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(d0),this.update(),this.state=$1.NONE}update($=null){let J=this.object.position;if(U1.copy(J).sub(this.target),U1.applyQuaternion(this._quat),this._spherical.setFromVector3(U1),this.autoRotate&&this.state===$1.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let K=this.minAzimuthAngle,Q=this.maxAzimuthAngle;if(isFinite(K)&&isFinite(Q)){if(K<-Math.PI)K+=z1;else if(K>Math.PI)K-=z1;if(Q<-Math.PI)Q+=z1;else if(Q>Math.PI)Q-=z1;if(K<=Q)this._spherical.theta=Math.max(K,Math.min(Q,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(K+Q)/2?Math.max(K,this._spherical.theta):Math.min(Q,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let I=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let X=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),I=X!=this._spherical.radius}if(U1.setFromSpherical(this._spherical),U1.applyQuaternion(this._quatInverse),J.copy(this.target).add(U1),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let X=null;if(this.object.isPerspectiveCamera){let G=U1.length();X=this._clampDistance(G*this._scale);let Y=G-X;this.object.position.addScaledVector(this._dollyDirection,Y),this.object.updateMatrixWorld(),I=!!Y}else if(this.object.isOrthographicCamera){let G=new o1(this._mouse.x,this._mouse.y,0);G.unproject(this.object);let Y=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),I=Y!==this.object.zoom;let D=new o1(this._mouse.x,this._mouse.y,0);D.unproject(this.object),this.object.position.sub(D).add(G),this.object.updateMatrixWorld(),X=U1.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(X!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(X).add(this.object.position);else if(Y3.origin.copy(this.object.position),Y3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Y3.direction))<t7)this.object.lookAt(this.target);else l0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Y3.intersectPlane(l0,this.target)}else if(this.object.isOrthographicCamera){let X=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),X!==this.object.zoom)this.object.updateProjectionMatrix(),I=!0}if(this._scale=1,this._performCursorZoom=!1,I||this._lastPosition.distanceToSquared(this.object.position)>q3||8*(1-this._lastQuaternion.dot(this.object.quaternion))>q3||this._lastTargetPosition.distanceToSquared(this.target)>q3)return this.dispatchEvent(d0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return z1/60*this.autoRotateSpeed*$;else return z1/60/60*this.autoRotateSpeed}_getZoomScale($){let J=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*J)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,J){U1.setFromMatrixColumn(J,0),U1.multiplyScalar(-$),this._panOffset.add(U1)}_panUp($,J){if(this.screenSpacePanning===!0)U1.setFromMatrixColumn(J,1);else U1.setFromMatrixColumn(J,0),U1.crossVectors(this.object.up,U1);U1.multiplyScalar($),this._panOffset.add(U1)}_pan($,J){let K=this.domElement;if(this.object.isPerspectiveCamera){let Q=this.object.position;U1.copy(Q).sub(this.target);let I=U1.length();I*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*I/K.clientHeight,this.object.matrix),this._panUp(2*J*I/K.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/K.clientWidth,this.object.matrix),this._panUp(J*(this.object.top-this.object.bottom)/this.object.zoom/K.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,J){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let K=this.domElement.getBoundingClientRect(),Q=$-K.left,I=J-K.top,X=K.width,G=K.height;this._mouse.x=Q/X*2-1,this._mouse.y=-(I/G)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(z1*this._rotateDelta.x/J.clientHeight),this._rotateUp(z1*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let J=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(z1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);J=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-z1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);J=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(z1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);J=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-z1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);J=!0;break}if(J)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),K=0.5*($.pageX+J.x),Q=0.5*($.pageY+J.y);this._rotateStart.set(K,Q)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),K=0.5*($.pageX+J.x),Q=0.5*($.pageY+J.y);this._panStart.set(K,Q)}}_handleTouchStartDolly($){let J=this._getSecondPointerPosition($),K=$.pageX-J.x,Q=$.pageY-J.y,I=Math.sqrt(K*K+Q*Q);this._dollyStart.set(0,I)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let K=this._getSecondPointerPosition($),Q=0.5*($.pageX+K.x),I=0.5*($.pageY+K.y);this._rotateEnd.set(Q,I)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(z1*this._rotateDelta.x/J.clientHeight),this._rotateUp(z1*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),K=0.5*($.pageX+J.x),Q=0.5*($.pageY+J.y);this._panEnd.set(K,Q)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let J=this._getSecondPointerPosition($),K=$.pageX-J.x,Q=$.pageY-J.y,I=Math.sqrt(K*K+Q*Q);this._dollyEnd.set(0,I),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let X=($.pageX+J.x)*0.5,G=($.pageY+J.y)*0.5;this._updateZoomParameters(X,G)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId){this._pointers.splice(J,1);return}}_isTrackingPointer($){for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId)return!0;return!1}_trackPointer($){let J=this._pointerPositions[$.pointerId];if(J===void 0)J=new c1,this._pointerPositions[$.pointerId]=J;J.set($.pageX,$.pageY)}_getSecondPointerPosition($){let J=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[J]}_customWheelEvent($){let J=$.deltaMode,K={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(J){case 1:K.deltaY*=16;break;case 2:K.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)K.deltaY*=10;return K}}function e7($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function $6($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function J6($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(o0),this.state=$1.NONE;break;case 1:let J=this._pointers[0],K=this._pointerPositions[J];this._onTouchStart({pointerId:J,pageX:K.x,pageY:K.y});break}}function Z6($){let J;switch($.button){case 0:J=this.mouseButtons.LEFT;break;case 1:J=this.mouseButtons.MIDDLE;break;case 2:J=this.mouseButtons.RIGHT;break;default:J=-1}switch(J){case T8.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=$1.DOLLY;break;case T8.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=$1.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=$1.ROTATE}break;case T8.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=$1.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=$1.PAN}break;default:this.state=$1.NONE}if(this.state!==$1.NONE)this.dispatchEvent(S3)}function K6($){switch(this.state){case $1.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case $1.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case $1.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function X6($){if(this.enabled===!1||this.enableZoom===!1||this.state!==$1.NONE)return;$.preventDefault(),this.dispatchEvent(S3),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(o0)}function Y6($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function Q6($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case C8.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=$1.TOUCH_ROTATE;break;case C8.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=$1.TOUCH_PAN;break;default:this.state=$1.NONE}break;case 2:switch(this.touches.TWO){case C8.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=$1.TOUCH_DOLLY_PAN;break;case C8.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=$1.TOUCH_DOLLY_ROTATE;break;default:this.state=$1.NONE}break;default:this.state=$1.NONE}if(this.state!==$1.NONE)this.dispatchEvent(S3)}function B6($){switch(this._trackPointer($),this.state){case $1.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case $1.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case $1.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case $1.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=$1.NONE}}function H6($){if(this.enabled===!1)return;$.preventDefault()}function W6($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function N6($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as B2 from"three";import*as C1 from"three";var z3=null;function n0($){z3=$}function U8($,J){if(!z3){J();return}let K=!1,Q=()=>{if(!K)K=!0,J()};z3($).then(Q,Q)}var y1=-1;function i0($,J,K,Q,I){let X=!1,G=null,Y=0,D=new C1.Box3;for(let H of J.models)if(H.signs)D.expandByPoint(new C1.Vector3(...H.bounds.slice(0,3))),D.expandByPoint(new C1.Vector3(...H.bounds.slice(3)));return function(B){let W=J.signTexture;if(!W||G||X||Date.now()<Y||!B.intersectsBox(D))return;X=!0,A1(K+W.file+"?v="+J.geometryRevision,{priority:"low"}).then((N)=>{N.anisotropy=8;let U=[],M=[];for(let j of J.models){let O=j.signs;if(!O)continue;for(let V=0;V<O.length;V+=5){for(let C=0;C<3;C++)U.push(j.origin[C]+O[V+C]/64);M.push(O[V+3]/(16*W.size[0]),O[V+4]/(16*W.size[1]))}}let _=new C1.BufferGeometry;_.setAttribute("position",new C1.Float32BufferAttribute(U,3)),_.setAttribute("uv",new C1.Float32BufferAttribute(M,2));let P=new C1.ShaderMaterial({uniforms:{...Q,lettering:{value:N}},side:C1.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
          varying vec2 coord; varying vec3 world;
          void main(){coord=uv;world=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
        `,fragmentShader:`
          ${F1}
          varying vec2 coord; varying vec3 world; uniform sampler2D lettering;
          void main(){
            vec4 ink=texture2D(lettering,coord);
            if(ink.a<.38)discard;
            vec3 normal=normalize(cross(dFdx(world),dFdy(world)));
            gl_FragColor=vec4(sceneLight(ink.rgb,world,normal,.0,.55,.12),1.);
          }
        `});G=new C1.Mesh(_,P),U8(G,()=>{$.add(G),I()})},()=>{X=!1,Y=Date.now()+5000})}}function s0($,J,K,Q,I){let X=null,G=null,Y=null,D,H=[],B=new Map;function W(M){for(let _ of M)Q(_)}function N(){clearTimeout(D),Y?.terminate(),Y=null,W(H),H=[]}function U(M){if(M!==null&&Date.now()<(B.get(M)||0))M=null;if(M===G)return;if(N(),G=M,X)W(X.meshes),X=null;if(M===null)return;D=setTimeout(()=>{let _=$[M],P=_.parts,j=0;Y=new Worker("orbit-worker.js");let O=()=>{B.set(M,Date.now()+30000),N(),G=null,I()};function V(){let[C,E]=P[j];Y.postMessage({key:M,url:"art/3d/parts/"+_.file+"-"+C+".bin.gz"+J,groups:[[{index:M,origin:_.origin,offset:0,count:E,retint:_.retint}]]})}Y.onerror=O,Y.onmessage=({data:C})=>{if(C.error){O();return}if(C.batch){let E=K(C.batch);E.visible=!1,H.push(E)}if(C.done&&++j===P.length){X={index:M,meshes:H},H=[],Y.terminate(),Y=null;for(let E of X.meshes)E.visible=!0;I()}else if(C.done)V()},V()},180)}return{update:U,showing:(M)=>X?.index===M,requested:()=>G,meshes:()=>X?.meshes||[]}}import*as h1 from"three";var r0={},k3=6,a0=14;function Q3(){return 0}function t0($){let J=(K)=>{let Q=Q3(K)>0;if(Q==="FACADES"in $.defines)return;if(Q)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};J(o2.tier),_1(J)}function V6($,J){let K=r0[J.includes("tsinghua")?"thu":"pku"]||{},Q=new Float32Array($.length*k3*4);for(let[X,G]of $.entries()){let Y=K[G.id];if(!Y)continue;let D=X*k3*4,H=Y.ent||[],B=H[0]||[0,0,-1,0],W=H[1]||[0,0,-1,0];Q.set([G.bounds[1],Y.fh,Y.g,Y.st],D),Q.set([Y.wall[0]/255,Y.wall[1]/255,Y.wall[2]/255,Y.sty+16*(Y.flat||0)],D+4),Q.set([Y.w[0],Y.w[1],Y.w[2],Y.w[3]],D+8),Q.set([Y.frame[0]/255,Y.frame[1]/255,Y.frame[2]/255,Y.px],D+12),Q.set([Y.pz,B[0],B[1],B[2]*8+B[3]],D+16);let N=Y.base?(Y.base[0]>>3<<10|Y.base[1]>>3<<5|Y.base[2]>>3)*4+(Y.bs||1):0;Q.set([W[0],W[1],W[2]*8+W[3],N],D+20)}let I=new h1.DataTexture(Q,k3,$.length,h1.RGBAFormat,h1.FloatType);return I.needsUpdate=!0,I}function e0($,J){let K={facadeTex:{value:V6($,J)},facadeLevel:{value:Q3(o2.tier)}};return _1((Q)=>{K.facadeLevel.value=Q3(Q)}),K}var $7=`
flat varying float fOwner;
void facadeFetch(float owner,float count){fOwner=owner;}`,J7=`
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
  if(facadeLevel<.5 || abs(n.y)>.5 || sw==${a0}.)return f;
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
}`;function Z7($,J,K){let I=(r0[K.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!I||!I.ent||Q3(o2.tier)===0)return null;let X=[],G=[],Y=[0.8,0.79,0.76],D=[0.7,0.69,0.66];function H(W,N,U,M,_,P,j){let O=[[W,N,U],[M,N,U],[M,_,U],[W,_,U],[W,N,P],[M,N,P],[M,_,P],[W,_,P]],V=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[C,E,q,S]of V)for(let $2 of[C,E,q,C,q,S])X.push(...O[$2]),G.push(j[0]*255,j[1]*255,j[2]*255,a0)}for(let[W,N,U,M]of I.ent){let S=function($2,a,T,g,z,f,y){let s=[W+j*$2+_*T,W+j*a+_*T,W+j*a+_*g,W+j*$2+_*g],X2=[N+O*$2+P*T,N+O*a+P*T,N+O*a+P*g,N+O*$2+P*g];H(Math.min(...s),z,Math.min(...X2),Math.max(...s),f,Math.max(...X2),y)},_=U===0?1:U===1?-1:0,P=U===3?1:U===4?-1:0,j=P,O=-_,V=$.bounds[1],C=M/2+0.7,E=M>3?2.2:1.6,q=Math.min(I.g-0.25,3.05);if(S(-C,C,-0.4,E,V+q-0.22,V+q,Y),M>3)S(-C+0.15,-C+0.4,E-0.35,E-0.1,V,V+q-0.22,D),S(C-0.4,C-0.15,E-0.35,E-0.1,V,V+q-0.22,D);for(let $2=0;$2<3;$2++)S(-C+0.2-$2*0.12,C-0.2+$2*0.12,-0.3,0.5+($2+1)*0.32,V-0.02,V+0.38-$2*0.12,D)}let B=new h1.BufferGeometry;return B.setAttribute("position",new h1.BufferAttribute(new Float32Array(X),3)),B.setAttribute("tint",new h1.BufferAttribute(new Uint8Array(G),4,!0)),B.setAttribute("owner",new h1.BufferAttribute(new Uint16Array(X.length/3).fill(J),1)),B.computeBoundingSphere(),B.computeBoundingBox(),B}import*as u1 from"three";function K7($,J){let K=1/0,Q=1/0,I=1/0,X=-1/0,G=-1/0,Y=-1/0;for(let D=0;D<J.length;D+=3){let H=J[D],B=J[D+1],W=J[D+2];if(H<K)K=H;if(H>X)X=H;if(B<Q)Q=B;if(B>G)G=B;if(W<I)I=W;if(W>Y)Y=W}if(!(K<=X)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new u1.Box3(new u1.Vector3(K,Q,I),new u1.Vector3(X,G,Y)),$.boundingSphere=new u1.Sphere(new u1.Vector3((K+X)/2,(Q+G)/2,(I+Y)/2),Math.hypot(X-K,G-Q,Y-I)/2)}function X7($){let J=1/0,K=1/0,Q=1/0,I=-1/0,X=-1/0,G=-1/0;for(let Y=0;Y<$.length;Y+=3){let D=$[Y],H=$[Y+1],B=$[Y+2];if(D<J)J=D;if(D>I)I=D;if(H<K)K=H;if(H>X)X=H;if(B<Q)Q=B;if(B>G)G=B}return J<=I?new u1.Box3(new u1.Vector3(J,K,Q),new u1.Vector3(I,X,G)):new u1.Box3}import*as k2 from"three";var Y7=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1208.2,-705.8],[1209.8,-488.2],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];import*as z2 from"three";var U6=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],M6=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],G6=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],I6=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class w3 extends Error{}var u8=null;function F6(){if(u8)return u8;let $=globalThis.CanvasRenderingContext2D?.prototype||{};u8=class{constructor(K){this.real=K,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let J=u8.prototype;for(let K of G6)if(K in $)J[K]=function(...Q){this.ops.push(1,K,Q)};for(let K of U6)if(K in $)J[K]=function(...Q){if(this.ops.push(1,K,Q),this.mirror[K](...Q),K==="save")this.stack.push({...this.state});else if(K==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let K of M6)if(K in $)J[K]=function(...Q){return this.real[K](...Q)};for(let K of I6)if(K in $)Object.defineProperty(J,K,{get(){return K in this.state?this.state[K]:this.real[K]},set(Q){this.state[K]=Q,this.ops.push(0,K,Q)}});for(let K of Object.getOwnPropertyNames($))if(!(K in J)&&typeof Object.getOwnPropertyDescriptor($,K).value==="function")J[K]=()=>{throw new w3(K)};return u8}var B3=null;function Q7($,J,K){let Q=F6();if(!B3){let X=document.createElement("canvas");X.width=X.height=1,B3=X.getContext("2d")}B3.setTransform($.getTransform());let I=new Q($);I.mirror=B3;try{J(I,...K)}catch(X){if(X instanceof w3)return null;throw X}return I.ops}function B7($,J,K,Q){let I=K;while(I<J.length){let X=Math.min(J.length,I+1536);for(;I<X;I+=3)if(J[I]===0)$[J[I+1]]=J[I+2];else $[J[I+1]](...J[I+2]);if(performance.now()>=Q)break}return I}var G8=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-cvjhjrjx.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-wf6v6wc5.js")},{id:"pku-boya",view:{azimuth:-45},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-s168ddar.js")},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-dj4hqk40.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[74,762],radius:212,load:()=>import("./haidian-road-hk2902e9.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:90,extent:150},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-6kbfe573.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-fzbezfs0.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-4v8xhr1v.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-r85950rn.js")},{id:"pku-library",view:{azimuth:90},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-fqp3kzmy.js")},{id:"pku-centennial-hall",view:{azimuth:47},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-eqk8jzyz.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-7rqqkn9z.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-2e65zqj0.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-cav9jsqv.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-6ctpzm2p.js")},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-be2jq0jm.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-be2jq0jm.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-be2jq0jm.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-be2jq0jm.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-be2jq0jm.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-be2jq0jm.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-90},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-zctws8jc.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-zyq2hekn.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-m6t7ha2d.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-b12nev0k.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-qnf5g167.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-rxc21w61.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-rxc21w61.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-rxc21w61.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-rxc21w61.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-yddct7ck.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-yddct7ck.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-67dyjnbv.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-vy95w0be.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-xav29swb.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-efqj7dp0.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-2ybj7kj7.js")},{id:"pku-nongyuan",view:{azimuth:90},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-8g0mm7b9.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-fd7tvjnc.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-1wnd0sa5.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-7p2rcr3n.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-vs24r755.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-2zhpfa09.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-2vr286zd.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-9be09ebw.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-7875y8wb.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-7875y8wb.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-7875y8wb.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-bvngrkk4.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-bvngrkk4.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-bvngrkk4.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-bvngrkk4.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-bvngrkk4.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-bvngrkk4.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-bvngrkk4.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-bvngrkk4.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-bvngrkk4.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-bvngrkk4.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-80zhtx08.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-80zhtx08.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-80zhtx08.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-80zhtx08.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-80zhtx08.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-80zhtx08.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-f49v3m1m.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-f49v3m1m.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-f49v3m1m.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-f49v3m1m.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-gknzycxk.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-m2ht6479.js")},{id:"thu-auditorium",view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-gahfx0b3.js")},{id:"thu-xuetang",view:{azimuth:-60},campus:"thu",replaces:["way/83805067"],load:()=>import("./xuetang-jtpgv67q.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-xtyzqtbp.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-yfxjsrpz.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-twqvgync.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-cgzzn9jy.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-h4q1z61n.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-vrsgt2wq.js")},{id:"thu-old-library",campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-9zdbcgtw.js")},{id:"thu-new-xuetang",view:{azimuth:-90},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-h2arnnp9.js")},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-feqftg0t.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-zwe63j4r.js")},{id:"thu-zijing",view:{azimuth:20},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-5k0302zj.js")},{id:"thu-guanchou",view:{azimuth:90},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-cc436v0t.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-1bm0jag9.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-t63d24mh.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-6srv91ds.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-k519h44c.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-4ag1d59q.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-4zns8484.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-43j2qse4.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-14r9wg2r.js")},{id:"thu-qingfenyuan",view:{azimuth:-90},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-55dfrsvt.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-hvx807ms.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-hvx807ms.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-hvx807ms.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:0},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-0qs0vqm7.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-af12q965.js")},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-1wewwqqk.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-m9vcsvxr.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-mzk4rhbj.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-bnq8p5jr.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-bnq8p5jr.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-svypaq67.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-bzssg8ff.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-vwye0e8e.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-ctkpckak.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-s86apf29.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:62},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-5gc7ngwe.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-5xpwc29z.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-rb3g24ac.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-rkh7z5yx.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-36anekdr.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-nt5nztmx.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-wwwphzrh.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-y6wzjndv.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-3n0ntr5q.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-44b21t9n.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-svms0sab.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-gmtkmwz0.js")}],g3=[8000,20000,40000],H7=[[453.4,134.8,7]];function f3($){let J=G8.find((K)=>K.view&&(K.replaces.includes($)||K.place===$||K.clip?.model===$));return J?{tilt:25,...J.view}:null}function x3($={}){let J={...C2,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new z2.Vector3(...N7($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},flood:{value:new z2.Vector2($.flood?.strength??0,$.flood?.base??0)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)}},K={};if($.flat)K.FLAT=1;if($.batch)K.BATCH=1;if($.vine)K.VINE=1;if($.lawn)K.LAWN=1;return new z2.ShaderMaterial({uniforms:J,vertexColors:!0,side:$.side??z2.FrontSide,defines:K,vertexShader:`
      varying vec3 world,vNormal,vColor;varying vec2 vUv;varying float vGlow;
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
        vec4 w=modelMatrix*vec4(position,1.);world=w.xyz;
        vNormal=normalize(mat3(modelMatrix)*normal);vColor=color;vUv=uv;
        gl_Position=projectionMatrix*viewMatrix*w;
      }`,fragmentShader:`
      ${F1}
      uniform sampler2D map;uniform float hasMap,snowCover,wetness,alphaCut,glow,fillAmount;uniform vec3 tintColor;uniform vec2 flood;
      varying vec3 world,vNormal,vColor;varying vec2 vUv;varying float vGlow;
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
          c+=flood.x*envDark*ink*vec3(1.,.70,.40)*exp(-rise/5.5)*(abs(n.y)<.5?1.:.35);
        }
        #endif
        c+=vGlow*envDark*vec3(.80,.56,.28);
        gl_FragColor=vec4(c,frameAlpha(world.y));
      }`})}var b3=new WeakMap;function W7($){if(b3.has($))return b3.get($);let J=$.image,K=Math.max(8,Math.min(256,J?.width||0,J?.height||0)),Q=()=>[1,1,1,1];try{let I=document.createElement("canvas");I.width=I.height=K;let X=I.getContext("2d",{willReadFrequently:!0});X.drawImage(J,0,0,K,K);let G=X.getImageData(0,0,K,K).data,Y=new Float64Array((K+1)*(K+1)*4);for(let B=0;B<K;B++)for(let W=0;W<K;W++)for(let N=0;N<4;N++){let U=((B+1)*(K+1)+W+1)*4+N;Y[U]=G[(B*K+W)*4+N]/255+Y[U-4]+Y[U-(K+1)*4]-Y[U-(K+1)*4-4]}let D=(B,W,N,U,M)=>{let _=(N-B)*(U-W);for(let P=0;P<4;P++)M[P]+=Y[(U*(K+1)+N)*4+P]-Y[(W*(K+1)+N)*4+P]-Y[(U*(K+1)+B)*4+P]+Y[(W*(K+1)+B)*4+P];return _},H=(B,W)=>{if(W-B>=1)return[[0,K]];let N=B-Math.floor(B),U=N+(W-B),M=Math.floor(N*K),_=Math.max(M+1,Math.ceil(U*K));return _<=K?[[M,_]]:[[M,K],[0,_-K]]};Q=(B,W,N,U)=>{let M=[0,0,0,0],_=0;if($.flipY){let P=1-U;U=1-W,W=P}for(let[P,j]of H(B,N))for(let[O,V]of H(W,U))_+=D(P,O,j,V,M);return M.map((P)=>P/Math.max(1,_))}}catch{}return b3.set($,Q),Q}function _6($,J){let K=[],Q=[],I=[],X=[];$.updateMatrixWorld(!0);let G=new z2.Vector3;return $.traverse((Y)=>{if(!Y.isMesh)return;let D=Y.geometry.index?Y.geometry.toNonIndexed():Y.geometry,H=Y.material.uniforms||{},B=D.attributes.position,W=D.attributes.color,N=D.attributes.uv,U=H.hasMap?.value>0.5?H.map.value:null,M=U?W7(U):null,_=H.tintColor?.value||{x:1,y:1,z:1},P=H.glow?.value||0;for(let j=0;j+2<B.count;j+=3){let O=[1,1,1,1];if(M&&N){let V=[N.getX(j),N.getX(j+1),N.getX(j+2)],C=[N.getY(j),N.getY(j+1),N.getY(j+2)];O=M(Math.min(...V),Math.min(...C),Math.max(...V)+0.0001,Math.max(...C)+0.0001)}for(let V=j;V<j+3;V++){G.fromBufferAttribute(B,V).applyMatrix4(Y.matrixWorld),K.push(G.x,G.y,G.z);let C=W?W.getX(V):1,E=W?W.getY(V):1,q=W?W.getZ(V):1;Q.push(C*_.x*O[0],E*_.y*O[1],q*_.z*O[2]),I.push(P*(1-O[3])),X.push(J)}}}),{pos:K,col:Q,glow:I,slots:X}}function N7($){let J=typeof $==="string"?parseInt($.slice(1),16):$;return[(J>>16&255)/255,(J>>8&255)/255,(J&255)/255]}function O6($,J){let K=[],Q=0;for(let W of $){let N=W.geometry;if(N.index)N=N.toNonIndexed();if(W.matrix)N=N.clone().applyMatrix4(W.matrix);if(!N.attributes.normal)N.computeVertexNormals();let U=N.attributes.position.array,M=N.attributes.normal.array,_=N.attributes.uv?.array,P=U.length/3;if(W.uv){let[j,O,V,C]=W.uv,E=new Float32Array(P*2);for(let q=0;q<P;q++){let S=_?Math.min(1,Math.max(0,_[2*q])):0.5,$2=_?Math.min(1,Math.max(0,_[2*q+1])):0.5;E[2*q]=j+S*V,E[2*q+1]=O+(1-$2)*C}_=E}K.push({part:W,p:U,n:M,uv:_,count:P}),Q+=P}let I=new Float32Array(Q*3),X=new Float32Array(Q*3),G=new Float32Array(Q*3),Y=new Float32Array(Q*2),D=0;for(let{part:W,p:N,n:U,uv:M,count:_}of K){if(I.set(N,D*3),X.set(U.length===N.length?U:U.subarray(0,N.length),D*3),W.colors)G.set(W.colors.length>_*3?W.colors.slice(0,_*3):W.colors,D*3);else{let[P,j,O]=N7(W.color??16777215);for(let V=D*3,C=(D+_)*3;V<C;V+=3)G[V]=P,G[V+1]=j,G[V+2]=O}if(M)Y.set(M.length>_*2?M.subarray(0,_*2):M,D*2);D+=_}let H=new z2.BufferGeometry;H.setAttribute("position",new z2.BufferAttribute(I,3)),H.setAttribute("normal",new z2.BufferAttribute(X,3)),H.setAttribute("color",new z2.BufferAttribute(G,3)),H.setAttribute("uv",new z2.BufferAttribute(Y,2)),H.computeBoundingSphere(),H.computeBoundingBox();let B=new z2.Mesh(H,J);return B.layers.enable(2),B}function P6($){let J=0;return $.traverse((K)=>{if(K.isMesh){let Q=K.geometry;J+=(Q.index?Q.index.count:Q.attributes.position.count)/3}}),J}function M8($){$.traverse((J)=>{if(J.geometry)J.geometry.dispose();let K=Array.isArray(J.material)?J.material:J.material?[J.material]:[];for(let Q of K){for(let I of Object.keys(Q.uniforms||{}))if(I==="map"&&Q.uniforms.map.value)Q.uniforms.map.value.dispose();Q.dispose()}})}function V7($,J,K,Q,I=()=>{}){let X=0,G=()=>{clearTimeout(X),X=setTimeout(I,700)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},pick(){},top(){return null},dispose(){}};let Y=new z2.Group;Y.name="landmarks",$.add(Y);let D=new z2.Frustum,H=new z2.Matrix4,B=[];for(let F of G8){let k=J.find((c)=>c.campus===F.campus);if(!k)continue;let A=F.replaces.map((c)=>k.models.find((Q2)=>Q2.id===c)).filter(Boolean);if(F.replaces.length&&!A.length)continue;let w=F.clip&&k.models.find((c)=>c.id===F.clip.model);if(F.clip&&!w)continue;if(w&&!A.length)A.push(w);let p=new z2.Box3;if(A.length&&!F.at)for(let c of A)p.expandByPoint(new z2.Vector3(...c.bounds.slice(0,3))),p.expandByPoint(new z2.Vector3(...c.bounds.slice(3)));else{let[c,Q2]=F.at,J2=K(c,Q2),I2=F.radius;p.set(new z2.Vector3(c-I2,J2-1,Q2-I2),new z2.Vector3(c+I2,J2+I2*1.5,Q2+I2))}let b=A[0],u=b?{origin:b.origin,bounds:b.bounds,ground:b.bounds[1],center:{x:(b.bounds[0]+b.bounds[3])/2,z:(b.bounds[2]+b.bounds[5])/2},size:{x:b.bounds[3]-b.bounds[0],y:b.bounds[4]-b.bounds[1],z:b.bounds[5]-b.bounds[2]}}:{origin:[F.at[0],K(...F.at),F.at[1]],bounds:p.min.toArray().concat(p.max.toArray()),ground:K(...F.at),center:{x:F.at[0],z:F.at[1]},size:{x:F.radius*2,y:F.radius*1.5,z:F.radius*2}};B.push({spec:F,region:k,anchor:u,box:p,size:p.getSize(new z2.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:B.length,baked:null})}let W=Math.max(1,B.length),N=new Uint8Array(W).fill(255),U=new z2.DataTexture(N,W,1,z2.RedFormat,z2.UnsignedByteType);U.needsUpdate=!0;let M=x3({batch:!0,flat:!0,side:z2.DoubleSide,snow:0.8,wet:0.4,hidden:U,hiddenCount:W}),_=new Map,P=!1;function j(F,k){let A=k?255:0;if(N[F.slot]===A)return;N[F.slot]=A,U.needsUpdate=!0}function O(){P=!1;for(let[F,k]of _){if(!k.dirty)continue;k.dirty=!1;let A=B.filter((v)=>v.spec.campus===F&&v.baked),w=A.reduce((v,P2)=>v+P2.baked.slots.length,0),p=new Float32Array(w*3),b=new Float32Array(w*3),u=new Float32Array(w),c=new Float32Array(w),Q2=0;for(let v of A)p.set(v.baked.pos,Q2*3),b.set(v.baked.col,Q2*3),u.set(v.baked.glow,Q2),c.set(v.baked.slots,Q2),Q2+=v.baked.slots.length;let J2=new z2.BufferGeometry;J2.setAttribute("position",new z2.BufferAttribute(p,3)),J2.setAttribute("color",new z2.BufferAttribute(b,3)),J2.setAttribute("glowAmount",new z2.BufferAttribute(u,1)),J2.setAttribute("slot",new z2.BufferAttribute(c,1)),J2.setAttribute("normal",new z2.BufferAttribute(new Float32Array(w*3),3)),J2.setAttribute("uv",new z2.BufferAttribute(new Float32Array(w*2),2));let I2=new z2.Box3;for(let v of A)I2.union(v.baked.box);if(J2.boundingBox=I2,J2.boundingSphere=I2.isEmpty()?new z2.Sphere:I2.getBoundingSphere(new z2.Sphere),k.mesh)k.mesh.geometry.dispose(),k.mesh.geometry=J2;else{k.mesh=new z2.Mesh(J2,M),k.mesh.renderOrder=y1,k.mesh.layers.enable(2),k.mesh.userData.batch=F,k.mesh.frustumCulled=!0;let v=k.mesh;U8(v,()=>{Y.add(v),G(),Q()})}}G(),Q()}function V(F,k){F.baked=_6(k,F.slot),F.baked.box=X7(F.baked.pos),F.baked.textureSize=r2().textureSize,M8(k);let A=_.get(F.spec.campus)||{mesh:null,dirty:!1};if(_.set(F.spec.campus,A),A.dirty=!0,!P)P=!0,setTimeout(O,120)}function C(F,k,A=!1){let p=r2().textureSize,b=[];return{THREE:z2,detail:k,budget:g3[k],anchor:F.anchor,ground:K,textureSize:p,paints:b,material:F.spec.floodlit?(u)=>x3({flood:{strength:F.spec.floodlit,base:F.anchor.ground},...u}):x3,merge:O6,dispose:M8,canvas(u,c,Q2){let J2=Math.min(1,p/Math.max(u,c)),I2=document.createElement("canvas");I2.width=Math.max(1,Math.round(u*J2)),I2.height=Math.max(1,Math.round(c*J2));let v=I2.getContext("2d",A?{willReadFrequently:!0}:void 0);v.scale(J2,J2);for(let T2 of[Q2].flat())b.push({c:v,draw:T2,args:[u,c]});let P2=new z2.CanvasTexture(I2);return b.textures=[...b.textures||[],P2],P2.flipY=!1,P2.anisotropy=4,P2.wrapS=P2.wrapT=z2.RepeatWrapping,P2}}}let E=null;function q(F,k,A=!1){let w=A?"far":k,p=r2().textureSize,b=F.prebuilt.get(w);if(b){if(F.prebuilt.delete(w),b.textureSize===p)return b.object;M8(b.object)}if(E)return null;try{let u=C(F,k,A),c=F.module.build(u),Q2=P6(c);if(Q2>g3[k])console.warn("Landmark",F.spec.id,"detail",k,"uses",Q2,"triangles (budget",g3[k]+")");let J2=[...u.paints];if(A)for(let I2 of u.paints.textures||[])J2.push(()=>W7(I2));if(!J2.length)return c;return E={entry:F,key:w,object:c,steps:J2,textures:u.paints.textures||[],textureSize:p,bake:A},null}catch(u){return console.error("Landmark",F.spec.id,u),F.failed=Date.now()+60000,null}}function S(){let F=E,k=performance.now(),A=k+8;try{do{if(F.ops){if(F.at=B7(F.ops.c,F.ops.list,F.at,A),F.at<F.ops.list.length)break;F.ops=null;continue}if(performance.now()>k+3)break;let w=F.steps.shift();if(typeof w==="function"){w();continue}let p=Q7(w.c,w.draw,w.args);if(p)F.ops={c:w.c,list:p},F.at=0;else w.draw(w.c,...w.args)}while((F.steps.length||F.ops)&&performance.now()<A)}catch(w){return console.error("Landmark",F.entry.spec.id,w),F.entry.failed=Date.now()+60000,E=null,M8(F.object),!0}if(F.steps.length||F.ops)return!1;for(let w of F.textures)w.needsUpdate=!0;return E=null,F.entry.prebuilt.set(F.key,{object:F.object,textureSize:F.textureSize}),!0}let $2=(F,k,A)=>{let w=r2().textureSize;if(A)return F.baked?.textureSize===w;return(F.pending.get(k)||F.built.get(k))?.userData.textureSize===w};function a(F,k,A){let w=A?"far":k;if(F.shown===w&&$2(F,k,A))return;if(A){if(!$2(F,0,!0)){let p=q(F,0,!0);if(!p)return;V(F,p)}for(let p of F.built.values())p.visible=!1;j(F,!1)}else{if(!$2(F,k,!1)){let p=r2().textureSize,b=q(F,k);if(!b)return;b.userData.textureSize=p,b.traverse((u)=>{if(u.isMesh){if(!u.userData.noShadow)u.layers.enable(2);if(u.userData.landmark=F,!u.material.transparent)u.renderOrder=y1}}),F.pending.set(k,b),U8(b,()=>{if(F.pending.get(k)!==b){M8(b);return}F.pending.delete(k);let u=F.built.get(k);if(u)Y.remove(u),M8(u);F.built.set(k,b),b.visible=F.shown===k,Y.add(b),G(),Q()})}for(let[p,b]of F.built)b.visible=p===k;j(F,!0)}if(F.shown=w,!F.hidden){F.hidden=!0;for(let p of F.spec.replaces)F.region.architecture.replace(p,!0);if(F.spec.clip){let p=F.anchor.ground;F.clipBoxes??=F.spec.clip.boxes.map(([b,u,c,Q2,J2,I2])=>[b,u+p,c,Q2,J2+p,I2]),F.region.architecture.clip(F.spec.clip.model,F.clipBoxes,!0)}G()}Q()}let T=new Map,g=0,z=globalThis.requestIdleCallback?(F)=>requestIdleCallback(F,{timeout:250}):(F)=>setTimeout(F,30);function f(){if(g=0,E){if(S()){if(X2)Y2(...X2)}if(E||T.size)g=z(f);return}let F=null;for(let[k,A]of T)if(!F||A.priority>F[1].priority)F=[k,A];if(!F)return;if(T.delete(F[0]),a(F[0],F[1].detail,F[1].far),T.size||E)g=z(f)}function y(F,k,A,w){if($2(F,k,A)){T.delete(F),a(F,k,A);return}if(T.set(F,{detail:k,far:A,priority:w}),!g)g=z(f)}function s(F){if(F.shown===null)return;for(let k of F.built.values())k.visible=!1;if(F.baked)j(F,!1);F.shown=null,Q()}let X2=null;function Y2(F,k,A){X2=[F,k,A],H.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),D.setFromProjectionMatrix(H);let w=r2();for(let p of B){if(!D.intersectsBox(p.box)){T.delete(p),s(p);continue}let b=p.size*k.clientHeight/A,u=Math.min(w.landmarkDetail,b>520?2:b>140?1:0),c=b<=140;if(p.module){y(p,u,c,b);continue}if(p.loading||Date.now()<p.failed)continue;p.loading=!0,p.spec.load().then((Q2)=>{if(p.module=Q2.default,p.loading=!1,X2)Y2(...X2)}).catch((Q2)=>{p.loading=!1,p.failed=Date.now()+30000,console.warn("Landmark module",p.spec.id,Q2)})}}_1(()=>{let F=r2();for(let k of B){for(let[A,w]of k.built)if(A>F.landmarkDetail){if(Y.remove(w),M8(w),k.built.delete(A),k.shown===A)k.shown=null}for(let A of k.pending.keys())if(A>F.landmarkDetail)k.pending.delete(A)}if(X2)Y2(...X2)});let E2=new WeakMap;return{update:Y2,state(){let F=X2;if(!F)return[];return B.filter((k)=>D.intersectsBox(k.box)).map((k)=>({id:k.spec.id,shown:k.shown,pixels:Math.round(k.size*F[1].clientHeight/F[2]),queued:T.has(k),built:[...k.built.keys()],painting:E?.entry===k}))},top(F){let k=B.find((w)=>w.spec.place===F||w.spec.replaces.includes(F)||w.spec.clip?.model===F),A=k&&[...k.built.values()].find((w)=>w.visible);if(!A)return null;if(!E2.has(A))E2.set(A,new z2.Box3().setFromObject(A).max.y);return E2.get(A)},pick(F){let k=F.intersectObjects(Y.children.filter((A)=>A.visible),!0);for(let A of k){let w=A.object.userData.landmark;if(A.object.userData.batch){if(w=B[A.object.geometry.attributes.slot.getX(A.face.a)],!w||N[w.slot])continue}if(!w)continue;let p=w.spec.place||w.spec.replaces[0]||w.spec.clip?.model;if(p)return{id:p,distance:A.distance}}},group:Y}}var v3=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],q8=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],D7=800,I8={...C2,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]}},U7=`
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
}`,M7=`
${F1}
uniform sampler2D treeAtlas;uniform float treeDepth;
varying vec3 vWorld,vNormal;varying vec2 vUv;varying float vKind,vAo,vSeed,vSpecies,vSpring,vAutumn,vLeaf,vBase,vBud;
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
  float snow=foliage?(vSpecies>4.5&&vSpecies<8.5?1.:.6):.5;
  vec3 color=sceneLight(ink,vWorld,n,snow,.18,.14);
  if(foliage){
    // Thin leaves pass sunlight: brighten cards whose shading normal faces away from the sun.
    float back=max(0.,-dot(n,envSun))*lightAt(vWorld);
    color+=ink*envBeam*back*.28*vAo;
  }
  gl_FragColor=vec4(color,frameAlpha(vWorld.y));
}`;async function A6($){let J=await W1("art/3d/"+$,{read:"blob"});return new Response(J.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function E6($,J,K){let Q=J.templates[K],X=Q.vertexCount,G=Q.vertexOffset*16,Y=new DataView($),D=new Float32Array(X*3),H=new Int8Array(X*3),B=new Uint16Array(X*2),W=new Uint8Array(X),N=new Uint8Array(X),U=new Uint8Array(X);for(let _=0;_<X;_++){let P=G+_*16;for(let j=0;j<3;j++)D[3*_+j]=Y.getInt16(P+2*j,!0)/64,H[3*_+j]=Y.getInt8(P+6+j);W[_]=Y.getUint8(P+9),B[2*_]=Y.getUint16(P+10,!0),B[2*_+1]=Y.getUint16(P+12,!0),N[_]=Y.getUint8(P+14),U[_]=Y.getUint8(P+15)}let M=new k2.BufferGeometry;return M.setAttribute("position",new k2.BufferAttribute(D,3)),M.setAttribute("normal",new k2.BufferAttribute(H,3,!0)),M.setAttribute("uv",new k2.BufferAttribute(B,2,!0)),M.setAttribute("kind",new k2.BufferAttribute(W,1)),M.setAttribute("drop",new k2.BufferAttribute(N,1)),M.setAttribute("ao",new k2.BufferAttribute(U,1)),M.setIndex(new k2.BufferAttribute(new Uint16Array($,J.vertexBytes+Q.indexOffset*2,Q.indexCount),1)),M}function L6($){let J=$.attributes.kind.array,K=$.attributes.position.array,Q=$.index.array,I=[],X=[];for(let U=0;U<J.length;U++)if(J[U]===2)X.push(U);for(let U=0;U<Q.length;U+=3)if(J[Q[U]]===4)I.push(Q[U],Q[U+1],Q[U+2]);if(X.length<8)return null;let G=0,Y=0,D=X[0],H=X[0];for(let U of X){if(G+=K[U*3],Y+=K[U*3+2],K[U*3+1]>K[D*3+1])D=U;if(K[U*3+1]<K[H*3+1])H=U}G/=X.length,Y/=X.length;let B=[,,,,,,].fill(-1),W=[,,,,,,].fill(-1);for(let U of X){if(U===D||U===H)continue;let M=K[U*3]-G,_=K[U*3+2]-Y,P=M*M+_*_,j=Math.floor((Math.atan2(_,M)/Math.PI+1)*3)%6;if(P>W[j])W[j]=P,B[j]=U}let N=B.filter((U)=>U>=0);if(N.length<3)return null;for(let U=0;U<N.length;U++){let M=N[U],_=N[(U+1)%N.length];I.push(D,M,_,H,_,M)}return I}function R6($,J,K){let X=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],G=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],Y=[150,170,230,230,170,150],D=[0.5,0.75,0.5,0.6666666666666666],H=[],B=[],W=[],N=[],U=[],M=[],_=[],P=[];for(let V of $){let C=0,E=Math.abs(Math.sin(V[0][0]*12.9898+V[0][1]*78.233)*43758.5453)%1;for(let q=0;q<V.length;q++){let[S,$2]=V[q],[a,T]=V[Math.max(0,q-1)],[g,z]=V[Math.min(V.length-1,q+1)],f=g-a,y=z-T,s=Math.hypot(f,y)||1;if(f/=s,y/=s,q)C+=Math.hypot(S-a,$2-T);let X2=y,Y2=-f,E2=J(S,$2),F=D[0]+(D[1]-D[0])*Math.abs(C/4%2-1),k=H.length/3;if(X.forEach(([A,w],p)=>{H.push(S+X2*A,E2+w,$2+Y2*A),B.push(Math.round(X2*G[p][0]*127),Math.round(G[p][1]*127),Math.round(Y2*G[p][0]*127)),W.push(Math.round(F*65535),Math.round((D[2]+(D[3]-D[2])*p/5)*65535)),N.push(2),U.push(0),M.push(Y[p]),_.push(6,E,1)}),q)for(let A=0;A<5;A++){let w=k-6+A,p=k+A;P.push(w,p,w+1,w+1,p,p+1)}}}let j=new k2.BufferGeometry;j.setAttribute("position",new k2.BufferAttribute(new Float32Array(H),3)),j.setAttribute("normal",new k2.BufferAttribute(new Int8Array(B),3,!0)),j.setAttribute("uv",new k2.BufferAttribute(new Uint16Array(W),2,!0)),j.setAttribute("kind",new k2.BufferAttribute(new Uint8Array(N),1)),j.setAttribute("drop",new k2.BufferAttribute(new Uint8Array(U),1)),j.setAttribute("ao",new k2.BufferAttribute(new Uint8Array(M),1)),j.setAttribute("treeInfo",new k2.BufferAttribute(new Float32Array(_),3)),j.setIndex(new k2.BufferAttribute(new Uint32Array(P),1)),j.computeBoundingSphere();let O=new k2.Mesh(j,K);return O.renderOrder=y1,O.layers.enable(3),O}function y3($,J,K,Q,I,X,G=new Set,Y=[]){let D=new k2.Group;$.add(D);let H=new Set(Y7.map(([u,c])=>u+","+c)),B=(u)=>H7.some(([c,Q2,J2])=>(u[1]-c)**2+(u[2]-Q2)**2<J2*J2),W=[],N=[];J.forEach((u,c)=>{if(!H.has(u[1]+","+u[2])&&!B(u)&&!G.has(u))W.push(u),N.push(Number(I[c])||0)});let U=new Uint8Array(W.length),M=new Uint8Array(W.length),_=new k2.ShaderMaterial({uniforms:I8,vertexShader:U7,fragmentShader:M7,side:k2.DoubleSide,defines:{INSTANCED:1}}),P=new k2.ShaderMaterial({uniforms:I8,vertexShader:U7,fragmentShader:M7,side:k2.DoubleSide}),j=new k2.Object3D,O=new Map,V=new Map,C=!1,E,q=q8[r2().treeDetail]||q8[2],S=[],$2=!1,a=null,T=!1,g=()=>!r2().treeDetail,z=new Set,f=0,y=(u)=>Math.abs(Math.round(u[1]*7+u[2]*13))%2,s=(u)=>Math.abs(Math.sin(u[1]*12.9898+u[2]*78.233)*43758.5453)%1,X2=(u)=>{let[,c,Q2,J2]=u;return j.position.set(c,Q(c,Q2),Q2),j.rotation.set(0,Math.abs(c*19+Q2*37)%6.28,0),j.scale.setScalar(J2),j.updateMatrix(),j.matrix};function Y2(u){let c=N[u];return c===1?5:c===2?7:c===3?4:c===4?2:c===5?9:0}let E2=X8.then(()=>Promise.all([A6("trees-species.bin.gz"),W1("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((u)=>u.ok?u.json():null).catch(()=>null),v1(()=>A1("art/3d/tree-atlas.webp")),N8()])).then(([u,c,Q2,J2])=>{J2.flipY=!1,J2.anisotropy=4,J2.generateMipmaps=!0,J2.minFilter=k2.LinearMipmapLinearFilter,I8.treeAtlas.value=J2,I8.treeBark.value=c.barkCells.map((T2)=>new k2.Vector4(...T2));let I2=new Map;J.forEach((T2,S2)=>I2.set(T2,S2)),W.forEach((T2,S2)=>{let N2=Q2?.species?.[I2.get(T2)];U[S2]=N2===void 0?Y2(S2):parseInt(N2,36),M[S2]=Q2?.paint?.[I2.get(T2)]==="1"?16:0;let t=Q2?.scale?.[I2.get(T2)];if(t)W[S2]=[T2[0],T2[1],T2[2],t]});let v=new Map,P2=(T2)=>{if(!v.has(T2))v.set(T2,E6(u,c,T2));return v.get(T2)};if(a=(T2)=>{for(let n2 of S)D.remove(n2),n2.geometry.dispose();S=[],O.clear(),$2=T2;let S2=new Map;W.forEach((n2,l2)=>{let J1=[Math.floor(n2[1]/D7),Math.floor(n2[2]/D7)].join("/");if(!S2.has(J1))S2.set(J1,[]);S2.get(J1).push(l2)});let N2=new k2.Vector3,t=new k2.Vector3,j2=new k2.Matrix3;for(let n2 of S2.values()){let l2=0,J1=0,B1=0,t2=n2.map((q2)=>{let d=P2(v3[U[q2]]+(T2?"-farlow-":"-far-")+y(W[q2]));return l2+=d.attributes.position.count,J1+=d.index.count,d.userData.coarse??=L6(d)||Array.from(d.index.array),B1+=d.userData.coarse.length,d}),L=new Float32Array(l2*3),m=new Int8Array(l2*3),h=new Uint16Array(l2*2),n=new Uint8Array(l2),e=new Uint8Array(l2),Z2=new Uint8Array(l2),H2=new Float32Array(l2*3),V2=new Uint32Array(J1),L2=new Uint32Array(B1),W2=0,G2=0,_2=0;n2.forEach((q2,d)=>{let K2=t2[d],u2=K2.attributes.position.count,R2=X2(W[q2]).clone();j2.getNormalMatrix(R2);let c2=K2.attributes.position,d2=K2.attributes.normal;for(let g2=0;g2<u2;g2++)N2.fromBufferAttribute(c2,g2).applyMatrix4(R2).toArray(L,3*(W2+g2)),t.set(d2.getX(g2),d2.getY(g2),d2.getZ(g2)).applyMatrix3(j2).normalize(),m[3*(W2+g2)]=Math.round(t.x*127),m[3*(W2+g2)+1]=Math.round(t.y*127),m[3*(W2+g2)+2]=Math.round(t.z*127),H2[3*(W2+g2)]=U[q2],H2[3*(W2+g2)+1]=s(W[q2]),H2[3*(W2+g2)+2]=1;h.set(K2.attributes.uv.array,W2*2),n.set(K2.attributes.kind.array,W2),e.set(K2.attributes.drop.array,W2),Z2.set(K2.attributes.ao.array,W2);for(let g2=0;g2<K2.index.count;g2++)V2[G2+g2]=K2.index.array[g2]+W2;for(let g2 of K2.userData.coarse)L2[_2++]=g2+W2;O.set(q2,{start:W2,count:u2,template:K2}),W2+=u2,G2+=K2.index.count});let M2=new k2.BufferGeometry;M2.setAttribute("position",new k2.BufferAttribute(L,3)),M2.setAttribute("normal",new k2.BufferAttribute(m,3,!0)),M2.setAttribute("uv",new k2.BufferAttribute(h,2,!0)),M2.setAttribute("kind",new k2.BufferAttribute(n,1)),M2.setAttribute("drop",new k2.BufferAttribute(e,1)),M2.setAttribute("ao",new k2.BufferAttribute(Z2,1)),M2.setAttribute("treeInfo",new k2.BufferAttribute(H2,3)),M2.setIndex(new k2.BufferAttribute(V2,1));let A2=new k2.Mesh(M2,P);if(A2.renderOrder=y1,A2.layers.enable(3),A2.userData.full=M2.index,A2.userData.coarse=new k2.BufferAttribute(L2,1),T)M2.setIndex(A2.userData.coarse);A2.geometry.computeBoundingSphere(),D.add(A2),S.push(A2);for(let q2 of n2)O.get(q2).mesh=A2}for(let n2 of new Set([...z,...A]))F(n2,!1)},a(g()),Y.length)D.add(R6(Y,Q,P));for(let T2 of v3)for(let S2 of[0,1]){let N2=T2+"-near-"+S2,t=P2(N2).clone();t.setAttribute("treeInfo",new k2.InstancedBufferAttribute(new Float32Array(Math.max(q8[2].count,q.count)*3),3));let j2=new k2.InstancedMesh(t,_,Math.max(q8[2].count,q.count));j2.renderOrder=y1,j2.layers.enable(3),j2.count=0,j2.frustumCulled=!1,D.add(j2),V.set(N2,j2)}if(C=!0,K(),X?.(),k)p(k);if(E)b(...E)}).catch((u)=>console.warn("Trees",u));function F(u,c){let{mesh:Q2,start:J2,count:I2}=O.get(u),v=Q2.geometry.attributes.kind,P2=O.get(u).kinds??=v.array.slice(J2,J2+I2);if(c)v.array.set(P2,J2);else v.array.fill(9,J2,J2+I2);v.addUpdateRange(J2,I2),v.needsUpdate=!0}let k=null,A=new Set,w=(u)=>{let c=u[1]-k.x,Q2=u[2]-k.z,J2=c*k.dx+Q2*k.dz;return J2>-k.r&&J2<k.length&&Math.abs(c*k.dz-Q2*k.dx)<k.r+3.4*u[3]};function p(u){if(k=u,!C)return;for(let c of A)if(!z.has(c))F(c,!0);if(A=new Set,k)W.forEach((c,Q2)=>{if(w(c)){if(A.add(Q2),!z.has(Q2))F(Q2,!1)}});if(f=0,E)b(...E);K()}function b(u,c){if(E=[u.clone(),c],!C)return;let Q2=q.flat?q.radius:Math.min(q.radius,c*1.1+26),J2=c<=q.span*(z.size?1.15:1)?W.map((v,P2)=>[Math.hypot(v[1]-u.x,v[2]-u.z),P2]).filter(([v,P2])=>v<Q2&&!A.has(P2)).sort((v,P2)=>v[0]-P2[0]).slice(0,q.count):[],I2=new Set(J2.map(([,v])=>v));if(Math.abs(c-f)<f*0.12&&I2.size===z.size&&[...I2].every((v)=>z.has(v)))return;for(let v of z)if(!I2.has(v))F(v,!A.has(v));for(let v of V.values())v.count=0,v.visible=!1;for(let[v,P2]of J2){let T2=W[P2],S2=V.get(v3[U[P2]]+"-near-"+y(T2)),N2=S2.geometry.attributes.treeInfo;if(S2.count>=S2.instanceMatrix.count)continue;if(!z.has(P2))F(P2,!1);S2.visible=!0;let t=q.flat?0:k2.MathUtils.smoothstep(v,Q2*0.35,Q2);N2.setXYZ(S2.count,U[P2]+M[P2],s(T2),q.detail*(1-0.7*t)),N2.needsUpdate=!0,S2.setMatrixAt(S2.count++,X2(T2)),S2.instanceMatrix.needsUpdate=!0}z=I2,f=c,K()}return _1((u,c)=>{if(q=q8[c.treeDetail]||q8[2],f=0,a&&$2!==!c.treeDetail)a(!c.treeDetail),K();if(E)b(...E)}),{group:D,update:b,loaded:E2.then(()=>{},()=>{}),coarse(u){if(u===T)return;T=u;for(let c of S)c.geometry.setIndex(u?c.userData.coarse:c.userData.full)},cut(u){if(u!==k&&(u||k))p(u)},season(u,c){if(c!==void 0)I8.treeDay.value=c},renderShadow(u,c,Q2){if(!C)return;let J2=Q2.layers.mask,I2=c.background,v=u.autoClear;I8.treeDepth.value=1,Q2.layers.set(3),c.background=null,u.autoClear=!1,u.render(c,Q2),I8.treeDepth.value=0,Q2.layers.mask=J2,c.background=I2,u.autoClear=v}}}var G7=()=>o2.tier!=="low",C6="2",H3=new Map;function T6($,J){if(!H3.has($))H3.set($,W1($+"facade-layout.json"+I7(J),{tries:3}).catch((K)=>{throw H3.delete($),K}));return H3.get($)}var I7=($)=>($?$+"&":"?")+"atlas="+C6;async function u3($,J,K,Q){let[I,...X]=await Promise.all([T6($,J),...["colour","mask"].map((G)=>v1(()=>A1($+"facade-"+G+K+".webp"+I7(J),{priority:Q}),{tries:3}))]);for(let G of X)G.anisotropy=4;return{textures:X,layout:I}}async function p3($,J){let K=await J,Q=K.geometryRevision?"?v="+encodeURIComponent(K.geometryRevision):"",I=$+"campus.bin.gz"+Q,X=()=>W1(I,{read:"blob",options:{cache:"reload"},tries:3}),G=W1(I,{read:"blob",fetcher:a1}).then((D)=>({blob:D}),(D)=>({error:D}));return{catalog:K,geometry:G,appearance:()=>u3($,Q,"-preview").then((D)=>({atlas:D,full:!1}),()=>u3($,Q,"").then((D)=>({atlas:D,full:!0}))).catch((D)=>{return console.warn("Building appearance",$,D),null}),revision:Q,reload:X}}function m3($,J,K,Q,I,X,G,Y){let{catalog:D,revision:H}=J,B=D.models,W=i0($,D,G,X,K),N=new Uint8Array(B.length),U=new B2.DataTexture(N,B.length,1,B2.RedFormat,B2.UnsignedByteType);U.needsUpdate=!0;let M=new B2.TextureLoader,_=()=>o2.tier==="low"?1:4,P=M.load("art/3d/materials-preview.webp",K);P.anisotropy=_();let j=new B2.DataTexture(Uint8Array.from(B,(R)=>L3[R.id]||0),B.length,1,B2.RedFormat);j.needsUpdate=!0;let O=!1,V={...X,...g0,...e0(B,G),finishes:{value:j},masonry:{value:P},masonryReady:{value:0},palette:{value:P},paletteNormal:{value:P},paletteDetail:{value:0},visibility:{value:U},count:{value:B.length},clipLo:{value:Array.from({length:8},()=>new B2.Vector3)},clipHi:{value:Array.from({length:8},()=>new B2.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},C=new Float32Array(B.length*8);for(let[R,r]of B.entries())C.set(r.bounds.slice(0,3),R*8),C.set(r.bounds.slice(3).map((l,D2)=>Math.max(0.01,l-r.bounds[D2])),R*8+4);let E=new B2.DataTexture(C,2,B.length,B2.RGBAFormat,B2.FloatType);E.needsUpdate=!0,Object.assign(V,{boxTexture:{value:E},facadeCrisp:{value:G7()},faceColour:{value:P},faceMask:{value:P},faceReady:{value:0},faceRects:{value:P},faceGutter:{value:2},faceAtlas:{value:new B2.Vector2(1,1)}});let q=new Map;_1(()=>{V.facadeCrisp.value=G7(),q.clear(),P.anisotropy=_(),P.needsUpdate=!0,K()});function S(R,r,l){if(Date.now()<(q.get(R)||0))return;q.set(R,1/0),A1(r,{priority:"low",flipY:!0}).then((D2)=>{if(l2){D2.dispose();return}D2.anisotropy=_(),l(D2),K()},()=>q.set(R,Date.now()+30000))}let $2=!1,a=0;function T({textures:[R,r],layout:l}){if(V.faceReady.value)V.faceColour.value.dispose(),V.faceMask.value.dispose();if(V.faceRects.value===P){let D2=new Map(l.ids.map((Y1,N1)=>[Y1,N1])),F2=new Float32Array(B.length*20);for(let[Y1,N1]of B.entries()){let m2=D2.get(N1.id);if(m2!==void 0)F2.set(l.rects.slice(m2*20,m2*20+20),Y1*20)}let y2=new B2.DataTexture(F2,5,B.length,B2.RGBAFormat,B2.FloatType);y2.needsUpdate=!0,V.faceRects.value=y2,V.faceAtlas.value.set(...l.size),V.faceGutter.value=l.gutter}V.faceColour.value=R,V.faceMask.value=r,V.faceReady.value=1}function g(R){let r=R?G.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};return new B2.ShaderMaterial({side:B2.DoubleSide,uniforms:V,defines:r,vertexShader:`
        attribute vec4 tint; attribute float owner;
        uniform sampler2D visibility,finishes,boxTexture; varying float nearWeight; uniform float count; varying float finish,aboveBase;
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;
        #else
        attribute vec4 roofNormal;varying vec4 vRoof;
        #endif
        varying vec3 world; varying vec4 paint; varying float vOwner;
        #ifdef FACADES
        ${$7}
        #endif
        void main(){
          world=position; paint=tint; vOwner=owner;
          #ifdef FACADES
          facadeFetch(owner,count);
          #endif
          nearWeight=texture2D(visibility,vec2((owner+.5)/count,.5)).r;
          finish=texture2D(finishes,vec2((owner+.5)/count,.5)).r*255.;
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
        ${F1}
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;
        uniform float facadeCrisp;
        #else
        varying vec4 vRoof;
        #endif
        ${x0}
        #ifdef FACADES
        ${J7}
        #endif
        varying vec3 world; varying vec4 paint;varying float finish,aboveBase; uniform sampler2D districtTex,masonry;uniform float masonryReady;
        varying float nearWeight,vOwner;
        uniform vec3 clipLo[8],clipHi[8];uniform float clipOwner[8];uniform int clipCount;
        #ifdef OVERVIEW
        uniform sampler2D faceColour,faceMask,faceRects;uniform float faceReady,faceGutter;uniform vec2 faceAtlas;
        #endif
        uniform bool districtView;uniform int activeZone;uniform vec4 bounds;uniform vec3 zoneColors[12];
        void main(){
          for(int i=0;i<8;i++){
            if(i>=clipCount)break;
            if(abs(vOwner-clipOwner[i])<.5 && all(greaterThan(world,clipLo[i])) && all(lessThan(world,clipHi[i])))discard;
          }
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
          if(nearWeight>0. && nearWeight<1.){
            float sampleRank=fract(dot(mod(floor(gl_FragCoord.xy),4.),vec2(.3125,.25))+.03125);
            #ifdef OVERVIEW
            if(sampleRank<nearWeight)discard;
            #else
            if(sampleRank>=nearWeight)discard;
            #endif
          }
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
          // #1; aerials ≈ #6a6a66–#8b8a84). A hash and a fract, no texture fetch; the grain fades
          // with distance. Dark roofs (l < .3) already read right and keep their colour.
          if(n.y>.9 && aboveBase>3.5 && (sw==11.||sw==7.||sw==2.||sw==13.)){
            float l=dot(rgb,vec3(.3,.59,.11));
            float fp=max(length(dFdx(world.xz)),length(dFdy(world.xz)));
            float fade=1.-smoothstep(.3,1.2,fp);
            float grain=fract(sin(dot(floor(world.xz*1.5),vec2(12.9898,78.233)))*43758.5453);
            float stain=fract(sin(dot(floor(world.xz*.15),vec2(39.3467,11.135)))*23421.63);
            vec3 membrane=vec3(.43,.43,.42)*(.80+.30*min(l,1.))*(1.+(grain-.5)*.12*fade+(stain-.5)*.10);
            membrane+=step(.95,fract(world.z))*.05*fade;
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
          // Contact shade along the base of walls stands buildings on the ground.
          float contact=1.-.30*(1.-a.y)*exp(-max(0.,aboveBase)/2.4);
          vec3 outColor=surfaceLight(rgb*contact,world+n*lift,m.normal,.82,.55,.12,m.rough,m.f0);
          #ifdef FACADES
          outColor=facadeGlass(outColor,world,n,fac,envSky,envBeam,envSun,envDark,envPhysical);
          if(fac.lit>=0.)glass=0.;
          #endif
          if(envPhysical>.5 && envDark>.0 && glass>.001 && abs(n.y)<.4){
            vec2 room=floor(vec2(dot(world.xz,vec2(.73,.68))/3.5,world.y/3.2));
            float occupied=step(.49,fract(sin(dot(room,vec2(17.13,87.31)))*17319.7));
            float distant=smoothstep(180.,850.,envSpan);
            float warmth=fract(sin(dot(room,vec2(4.31,29.73)))*1457.);
            vec3 windowLight=mix(vec3(.63,.39,.19),vec3(.52,.46,.33),warmth);
            outColor+=glass*envDark*mix(occupied,.30,distant)*windowLight;
          }
          gl_FragColor=vec4(outColor,frameAlpha(world.y));
        }`})}let z=g(!0),f=g(!1);t0(f);let y=new B2.BufferGeometry;y.setAttribute("position",new B2.Float32BufferAttribute(new Float32Array(9),3)),y.setAttribute("tint",new B2.Uint8BufferAttribute(new Uint8Array(12),4,!0)),y.setAttribute("owner",new B2.Float32BufferAttribute(new Float32Array(3),1));let s=new B2.Mesh(y,z);s.frustumCulled=!1,$.add(s);let X2,Y2=null,E2=0,F=[],k=new Map,A=new Map,w=new B2.Vector3,p=new B2.Matrix4,b=new B2.Frustum,u=new B2.Frustum,c=new B2.Matrix4,Q2=new B2.Vector3,J2=new B2.Vector2,I2=B.map((R)=>new B2.Box3(new B2.Vector3(...R.bounds.slice(0,3)),new B2.Vector3(...R.bounds.slice(3)))),v=I2.map((R)=>R.getSize(new B2.Vector3).length()),P2=new Map,T2=3,S2=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),N2=new Set,t=[],j2=[],n2=new Set,l2=!1,J1=!1,B1=new Float64Array(B.length),t2=new Set,L=[];for(let R=0;R<B.length;R++){let r=B[R],l=Math.floor(r.origin[0]/180)+","+Math.floor(r.origin[2]/180);if(!A.has(l))A.set(l,[]);A.get(l).push({index:R,origin:r.origin,count:r.count,offset:r.offset,retint:r.retint,bounds:r.bounds})}function m(R,r){let l=new B2.BufferGeometry;if(l.setAttribute("position",new B2.BufferAttribute(R.position,3)),l.setAttribute("tint",new B2.BufferAttribute(R.tint,4,!0)),l.setAttribute("owner",new B2.BufferAttribute(R.owner,1)),R.roof)l.setAttribute("roofNormal",new B2.BufferAttribute(R.roof,4,!0));if(R.box&&R.box[0]<=R.box[3]){let F2=R.box;l.boundingBox=new B2.Box3(new B2.Vector3(F2[0],F2[1],F2[2]),new B2.Vector3(F2[3],F2[4],F2[5])),l.boundingSphere=l.boundingBox.getBoundingSphere(new B2.Sphere)}else K7(l,R.position);let D2=new B2.Mesh(l,r);if(D2.renderOrder=y1,r===z)D2.layers.enable(2),$.add(D2);else U8(D2,()=>{if(!D2.userData.gone)$.add(D2),K()});return D2}let h=null,n=!1;function e(R,r,l){let D2=new B2.BufferGeometry;D2.setAttribute("position",new B2.BufferAttribute(R.position,3)),D2.setAttribute("tint",new B2.BufferAttribute(R.tint,4,!0)),D2.setAttribute("owner",new B2.BufferAttribute(R.owner,1));let F2=R.position;for(let[y2,[Y1,N1]]of r.entries()){let m2=new B2.BufferGeometry;for(let V1 of["position","tint","owner"])m2.setAttribute(V1,D2.getAttribute(V1));m2.setDrawRange(Y1,N1);let X1=m2.boundingBox=new B2.Box3;if(l&&N1)X1.min.fromArray(l,y2*6),X1.max.fromArray(l,y2*6+3);else for(let V1=Y1;V1<Y1+N1;V1++)X1.expandByPoint(w.set(F2[V1*3],F2[V1*3+1],F2[V1*3+2]));m2.boundingSphere=X1.getBoundingSphere(new B2.Sphere);let O1=new B2.Mesh(m2,z);O1.renderOrder=y1,O1.layers.enable(2),$.add(O1),F.push(O1)}if(l){D2.boundingBox=new B2.Box3;for(let y2 of F)D2.boundingBox.union(y2.geometry.boundingBox);D2.boundingSphere=D2.boundingBox.getBoundingSphere(new B2.Sphere)}else D2.computeBoundingBox(),D2.computeBoundingSphere();h=new B2.Mesh(D2,z),h.renderOrder=y1,h.visible=!1,$.add(h);for(let y2 of t2)L2(y2,!0);for(let y2 of new Set(L.map((Y1)=>Y1.owner)))G2(y2)}let Z2=new Map,H2=new Map;{let R=0;for(let r of A.values())for(let l of r)H2.set(l.index,[R,l.count*3]),R+=l.count*3}function V2(R,r){let[l,D2]=H2.get(r);R.addUpdateRange(l*3,D2*3),R.needsUpdate=!0}function L2(R,r){if(!h)return;let l=h.geometry.getAttribute("position"),D2=l.array,[F2,y2]=H2.get(R);if(r&&!Z2.has(R)){if(!y2)return;Z2.set(R,D2.slice(F2*3,(F2+y2)*3));for(let Y1=F2+1;Y1<F2+y2;Y1++)D2.copyWithin(Y1*3,F2*3,F2*3+3);V2(l,R)}else if(!r&&Z2.has(R))D2.set(Z2.get(R),F2*3),Z2.delete(R),V2(l,R)}let W2=new Map;function G2(R){if(!h)return;let r=h.geometry.getAttribute("position"),l=r.array,D2=W2.get(R);if(D2)D2.idx.forEach((m2,X1)=>l.set(D2.keep.subarray(X1*3,X1*3+3),m2*3)),W2.delete(R);let F2=L.filter((m2)=>m2.owner===R).map((m2)=>m2.box),y2=[],[Y1,N1]=H2.get(R);if(F2.length)for(let m2=Y1;m2<Y1+N1;m2+=3){let X1=(l[m2*3]+l[m2*3+3]+l[m2*3+6])/3,O1=(l[m2*3+1]+l[m2*3+4]+l[m2*3+7])/3,V1=(l[m2*3+2]+l[m2*3+5]+l[m2*3+8])/3;if(F2.some((p1)=>X1>p1[0]&&X1<p1[3]&&O1>p1[1]&&O1<p1[4]&&V1>p1[2]&&V1<p1[5]))y2.push(m2,m2+1,m2+2)}if(y2.length){let m2=new Float32Array(y2.length*3);y2.forEach((X1,O1)=>m2.set(l.subarray(X1*3,X1*3+3),O1*3));for(let X1=0;X1<y2.length;X1+=3){let O1=y2[X1]*3;for(let V1 of[y2[X1+1],y2[X1+2]])l.set(l.subarray(O1,O1+3),V1*3)}W2.set(R,{idx:y2,keep:m2})}V2(r,R)}let _2=new Set,M2=0,A2=null,q2=new Map;function d(R){M2=0;for(let[r,l]of q2){let D2=Math.min(1,(R-l.start)/200);if(N[r]=Math.round(l.from+(l.to-l.from)*D2),D2===1){if(q2.delete(r),!l.to&&k.has(r))k.get(r).visible=!1}}if(U.needsUpdate=!0,K(),q2.size)M2=requestAnimationFrame(d)}function K2(R,r){let l=r?255:0;if(q2.get(R)?.to===l||!q2.has(R)&&N[R]===l)return;if(q2.set(R,{from:N[R],to:l,start:performance.now()}),!M2)M2=requestAnimationFrame(d)}function u2(){for(let R of _2){let r=k.get(R);if(r)r.visible=!R2.showing(R);let l=r||R2.showing(R)?255:0;K2(R,l!==0)}K()}let R2=s0(B,H,(R)=>m(R,f),(R)=>{R.userData.gone=!0,$.remove(R),R.geometry.dispose()},u2);function c2(R){let r=k.get(R);if(!r)return;r.userData.gone=!0,$.remove(r),r.geometry.dispose();for(let l of r.children)l.geometry.dispose();k.delete(R),N[R]=0,U.needsUpdate=!0}function d2(){if(!Y()||!J1||l2)return;while(N2.size<T2){let R=(D2)=>!k.has(D2)&&!n2.has(D2)&&!N2.has(D2),r=t.find(R)??j2.find(R);if(r===void 0)return;N2.add(r);let l=B[r];X2.postMessage({key:r,url:G+"models/"+l.file+".bin.gz"+H,roofs:!0,groups:[[{index:r,origin:l.origin,offset:0,count:l.detail,retint:l.retint}]]})}}function g2(R){if(l2||J1)return;if(++E2>=3){console.error(G+"campus.bin.gz",R),I();return}console.warn("Retrying overview",G,R),setTimeout(()=>{if(l2)return;J.reload().then((r)=>{Y2={...Y2,compressed:r},X2.postMessage(Y2)},(r)=>{console.error(G+"campus.bin.gz",r),I()})},h3(E2))}function i2(){X2=new Worker("orbit-worker.js?v=overview9"),X2.onmessage=n1,X2.onerror=(R)=>{if(R.preventDefault?.(),X2.terminate(),l2)return;if(++p2>=3){console.error("Geometry worker",G,R.message),I();return}setTimeout(()=>{if(l2)return;if(i2(),N2.clear(),!J1&&Y2)X2.postMessage(Y2);else d2()},h3(p2))}}let p2=0;function n1({data:R}){if(l2)return;if(R.error){if(R.key==="base"){g2(R.error);return}let r=R.key,l=(P2.get(r)||0)+1;if(P2.set(r,l),n2.add(r),N2.delete(r),l<3)setTimeout(()=>{n2.delete(r),d2()},l*1200);d2();return}if(R.batch){if(R.key==="base")$.remove(s),y.dispose();if(R.key==="base"&&R.ranges)e(R.batch,R.ranges,R.boxes);else if(R.key==="base"){let r=m(R.batch,z);F.push(r)}else if(t.includes(R.key)||j2.includes(R.key)){let r=t.includes(R.key),l=m(R.batch,f);if(k.set(R.key,l),l.visible=r&&!R2.showing(R.key),r)K2(R.key,!0);let D2=Z7(B[R.key],R.key,G);if(D2){let F2=new B2.Mesh(D2,f);F2.renderOrder=y1,l.add(F2)}}K()}if(R.done){if(R.key==="base"){if(!J1)J1=!0,Q()}else N2.delete(R.key);d2()}}i2(),J.geometry.then(({blob:R,error:r})=>{if(r){console.error("Overview geometry",G,r),I();return}Y2={key:"base",compressed:R,groups:[...A.values()],merged:!0},X2.postMessage(Y2)});let M1=I2.reduce((R,r)=>R.union(r),new B2.Box3),k1=null;function D1(){return k1??=J.appearance().then((R)=>{if(!R||l2)return;if($2){for(let r of R.atlas.textures)r.dispose();return}T(R.atlas),$2=R.full,K()}),k1}J.geometry=null;let E1=!1;function G1(){if(E1||!A2||l2)return;E1=!0,queueMicrotask(()=>{if(E1=!1,!l2)b1.update(...A2)})}let b1={inView(R){return R.updateMatrixWorld(),b.setFromProjectionMatrix(p.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse)),b.intersectsBox(M1)},requestAppearance:D1,surfaces(){return h?{position:h.geometry.getAttribute("position").array,owner:h.geometry.getAttribute("owner").array,models:B}:null},setWide(R){if(n=R,!h||h.visible===R)return;h.visible=R;for(let r of F)r.visible=!R},shadowPass(R){if(!h||n)return;h.visible=R;for(let r of F)r.visible=!R;if(R)h.layers.enable(2);else h.layers.disable(2)},update(R,r,l,D2){if(A2=[R,r,l,D2],p.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),b.setFromProjectionMatrix(p),!k1&&b.intersectsBox(M1))t8.then(D1);let F2=l/Math.max(1,r.clientHeight);if(J1&&F2<1.5)W(b);if(w.copy(Q2).project(R),Q2.copy(R.position),Math.hypot(w.x,w.y)<2)J2.set(-w.x,-w.y);else J2.set(0,0);if(J2.lengthSq()>0.000001)J2.normalize();c.makeScale(0.5555555555555556,0.5555555555555556,1),c.elements[12]=-J2.x*0.35,c.elements[13]=-J2.y*0.35,u.setFromProjectionMatrix(c.multiply(p));let y2=[],Y1=[];for(let O2=0;O2<B.length;O2++){let Q1=B[O2];if(t2.has(O2)||!u.intersectsBox(I2[O2]))continue;let k8=v[O2]*r.clientHeight/l,w8=_2.has(O2),g8=Q1.id===D2;if(k8<(w8?41:62)&&!g8)continue;w.fromArray(Q1.origin).project(R);let O8=Math.hypot(w.x,w.y);if(!b.intersectsBox(I2[O2])){Y1.push([k8/(1+0.8*O8)*(1+0.6*Math.max(0,(w.x*J2.x+w.y*J2.y)/Math.max(O8,0.001))),O2]);continue}let B8=k8*(w8?1.32:1)/(1+0.8*O8);y2.push([g8?1/0:B8,O2])}y2.sort((O2,Q1)=>Q1[0]-O2[0]),Y1.sort((O2,Q1)=>Q1[0]-O2[0]);let{triangleBudget:N1,nearModels:m2,textureSize:X1}=r2(),O1=X1>=1024;t=[];let V1=0;if(S2)y2.length=Y1.length=0;for(let[,O2]of y2){if(t.length&&(V1+B[O2].detail>N1||t.length>=m2))continue;t.push(O2),V1+=B[O2].detail}j2=[];let p1=0;for(let[,O2]of Y1){if(j2.length>=m2/2||p1+B[O2].detail>N1*0.5)break;j2.push(O2),p1+=B[O2].detail}let i1=new Set(t);if(_2=i1,O1&&J1&&(t.length||S2)&&F2<2&&!$2&&Date.now()>=a)a=1/0,v8.then(()=>u3(G,H,"","low")).then((O2)=>{if(l2)return;T(O2),$2=!0,K()}).catch(()=>{a=Date.now()+30000});if(F2<0.5&&t.length)v8.then(()=>{let O2=w0();if(O2.albedo!=="materials-preview")S(O2.albedo,"art/3d/"+O2.albedo+".webp",(Q1)=>{V.palette.value=Q1});if(O2.normal)S(O2.normal,"art/3d/"+O2.normal+".webp",(Q1)=>{V.paletteNormal.value=Q1,V.paletteDetail.value=1})});if(F2<0.2&&t.some((O2)=>{return w.fromArray(B[O2].origin).project(R),v[O2]/F2>140&&(B[O2].id===D2||Math.hypot(w.x,w.y)<1)})&&!V.masonryReady.value&&!O&&t.some((O2)=>L3[B[O2].id]))O=!0,Z3("campus-masonry").then((O2)=>{V.masonry.value=O2,V.masonryReady.value=1,K()}).catch(()=>{}).finally(()=>{O=!1});let p8=null,e1=1/0;if(F2<0.125)for(let O2 of t){if(!B[O2].parts)continue;w.fromArray(B[O2].origin).project(R);let Q1=B[O2].id===D2?0:Math.hypot(w.x,w.y)*(R2.showing(O2)?0.8:1);if(Q1<0.9&&Q1<e1)e1=Q1,p8=O2}R2.update(p8);let _8=performance.now(),z8=new Set(j2);for(let O2 of t)B1[O2]=_8;let m8=[...k.keys()].filter((O2)=>!i1.has(O2)&&!q2.has(O2)).sort((O2,Q1)=>z8.has(Q1)-z8.has(O2)||B1[Q1]-B1[O2]),c8=0,U3=N1*(o2.tier==="low"?0.6:1);for(let O2 of m8)if((c8+=B[O2].detail)>U3)c2(O2);for(let[O2,Q1]of k)K2(O2,i1.has(O2)),Q1.visible=(i1.has(O2)||N[O2]>0)&&!R2.showing(O2);d2()},inspect(R){let r=B.findIndex((l)=>l.id===R);return{index:r,replaced:t2.has(r),mask:N[r],near:k.has(r),nearVisible:k.get(r)?.visible,parts:R2.showing(r),partMeshes:R2.meshes().length,desired:t.includes(r),ahead:j2.includes(r),pending:[...N2]}},streaming(){let R=(r)=>[...r].map((l)=>B[l].id);return{desired:R(t),ahead:R(j2),near:R(k.keys()),pending:R(N2),failed:R(n2),triangles:t.reduce((r,l)=>r+B[l].detail,0),inView:B.map((r,l)=>[r.id,u.intersectsBox(I2[l]),b.intersectsBox(I2[l]),Math.round(v[l]*A2[1].clientHeight/A2[2]),r.detail,N[l],t2.has(l),r.file,r.bounds.map((D2)=>Math.round(D2))]).filter((r)=>r[2]).map((r)=>r.join("|"))}},replace(R,r){let l=B.findIndex((D2)=>D2.id===R);if(l<0)return!1;if(r){if(t2.add(l),q2.delete(l),t=t.filter((D2)=>D2!==l),_2.delete(l),c2(l),N[l]=255,R2.showing(l)||R2.requested()===l)R2.update(null);L2(l,!0)}else t2.delete(l),N[l]=0,L2(l,!1);return U.needsUpdate=!0,K(),G1(),!0},clip(R,r,l){let D2=B.findIndex((F2)=>F2.id===R);if(D2<0)return!1;if(L=L.filter((F2)=>F2.owner!==D2||!r.includes(F2.box)),l)for(let F2 of r)L.push({owner:D2,box:F2});if(L.length>8)console.warn("Too many clip boxes",L.length);return L.slice(0,8).forEach((F2,y2)=>{V.clipLo.value[y2].fromArray(F2.box,0),V.clipHi.value[y2].fromArray(F2.box,3),V.clipOwner.value[y2]=F2.owner}),V.clipCount.value=Math.min(8,L.length),G2(D2),K(),!0},pick(R){let r=R.intersectObjects([...k.values()].filter((l)=>l.visible).concat(R2.meshes(),F),!1);for(let l of r){let D2=l.object.geometry.getAttribute("owner").getX(l.face.a);if(l.object.material===z&&N[D2])continue;return{id:B[D2].id,distance:l.distance}}}};return b1}function F7($,J,K,Q,I){let X=Math.ceil(2*Q/1.5),G=J-Q,Y=K-Q,D=new Float32Array(X*X).fill(-1e4),H=new Float32Array(X*X).fill(-1e4),B=new Float32Array(X*X).fill(1e4),W=(U,M)=>[Math.floor((U-G)/1.5),Math.floor((M-Y)/1.5)],N=(U,M,_,P,j,O)=>{let[V,C]=W(U,M),[E,q]=W(_,P);for(let S=Math.max(0,C);S<=Math.min(X-1,q);S++)for(let $2=Math.max(0,V);$2<=Math.min(X-1,E);$2++){if(O&&!O(G+($2+0.5)*1.5,Y+(S+0.5)*1.5))continue;let a=S*X+$2;if(j>D[a])D[a]=j}};for(let{position:U,owner:M,models:_}of $.meshes){let P=new Uint8Array(_.length);_.forEach((j,O)=>{if(I.has(j.id))P[O]=1});for(let j=0;j+8<U.length;j+=9){let O=U[j],V=U[j+2],C=U[j+3],E=U[j+5],q=U[j+6],S=U[j+8],$2=Math.min(O,C,q),a=Math.max(O,C,q),T=Math.min(V,E,S),g=Math.max(V,E,S);if(a<G||$2>G+X*1.5||g<Y||T>Y+X*1.5)continue;if(P[M[j/3]])continue;let z=(C-O)*(S-V)-(q-O)*(E-V);if(Math.abs(z)<0.0001)continue;let f=Math.max(U[j+1],U[j+4],U[j+7]);if(a-$2<1.5&&g-T<1.5){N($2,T,a,g,f);continue}let y=Math.sign(z);N($2,T,a,g,f,(s,X2)=>y*((C-O)*(X2-V)-(s-O)*(E-V))>=-0.6&&y*((q-C)*(X2-E)-(s-C)*(S-E))>=-0.6&&y*((O-q)*(X2-S)-(s-q)*(V-S))>=-0.6)}}for(let{id:U,bounds:M}of $.boxes||[]){if(I.has(U))continue;let _=(M[3]-M[0])*0.08,P=(M[5]-M[2])*0.08;N(M[0]+_,M[2]+P,M[3]-_,M[5]-P,M[4])}for(let[U,M,_,P,j]of $.trees||[]){if(Math.abs(U-J)>Q+j||Math.abs(M-K)>Q+j)continue;let[O,V]=W(U-j,M-j),[C,E]=W(U+j,M+j);for(let q=Math.max(0,V);q<=Math.min(X-1,E);q++)for(let S=Math.max(0,O);S<=Math.min(X-1,C);S++){let $2=G+(S+0.5)*1.5-U,a=Y+(q+0.5)*1.5-M;if($2*$2+a*a>j*j)continue;let T=q*X+S;H[T]=Math.max(H[T],_),B[T]=Math.min(B[T],P)}}return{n:X,x0:G,z0:Y,solid:D,crown:H,crownLow:B}}function W3($,J,K,Q,I=!0){let X=Math.PI/180,G=Math.cos(Q*X),Y=[Math.sin(K*X)*G,Math.sin(Q*X),Math.cos(K*X)*G],[D,H,B,W,N,U]=J,M=Math.max(1,N-H),_=[],P=(g,z,f,y,s,X2)=>{let Y2=g*Y[0]+z*Y[2];if(Y2<0.12)return;for(let E2=0;E2<5;E2++)for(let[F,k]of[[0,2],[0.3,1.2],[0.65,0.7]]){let A=(E2+0.5)/5,w=Math.min(1.5,M*0.3);_.push([f+(s-f)*A+g*0.6,H+w+(M-w)*F*0.9,y+(X2-y)*A+z*0.6,Y2*k])}};P(0,1,D,U,W,U),P(0,-1,D,B,W,B),P(1,0,W,B,W,U),P(-1,0,D,B,D,U);for(let g=0;g<3;g++)for(let z=0;z<3;z++)_.push([D+(W-D)*(g+0.5)/3,N+0.3,B+(U-B)*(z+0.5)/3,0.35]);let{n:j,x0:O,z0:V,solid:C,crown:E,crownLow:q}=$,S=-1e4;for(let g=0;g<C.length;g++){if(C[g]>S)S=C[g];if(E[g]>S)S=E[g]}let $2=1.0499999999999998/Math.max(0.2,Math.hypot(Y[0],Y[2])),a=0,T=0;for(let[g,z,f,y]of _){let s=0;for(let X2=$2;;X2+=$2){let Y2=g+Y[0]*X2,E2=z+Y[1]*X2,F=f+Y[2]*X2;if(E2>S)break;let k=Math.floor((Y2-O)/1.5),A=Math.floor((F-V)/1.5);if(k<0||A<0||k>=j||A>=j)break;let w=A*j+k;if(E2<C[w]+2){s=1;break}if(I&&E2<E[w]&&E2>q[w]){if(s+=0.3,s>=1){s=1;break}}}a+=s*y,T+=y}return T?a/T:0}var N3=35;function _7($,J,K,Q,{turn:I=!0,maxPitch:X=N3,turnLimit:G=45}={}){let Y=I?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((B)=>Math.abs(B)<=G):[0],D=[Q];for(let B=Math.ceil((Q+1)/5)*5;B<=X;B+=5)D.push(B);let H={azimuth:K,pitch:Q,hidden:W3($,J,K,Q),cost:0};if(H.cost=H.hidden,H.hidden<0.08)return H;for(let B of Y)for(let W of D){if(!B&&W===Q)continue;let N=W3($,J,K+B,W),U=N+0.0045*Math.abs(B)+0.006*(W-Q);if(U<H.cost)H={azimuth:K+B,pitch:W,hidden:N,cost:U}}return H}import*as a2 from"three";var O7={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},S8=48,Q8=0.9,V3=1.12,q6=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],P7=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],S6=[0.25,0.2,0.06,0.24,0.28,0.1],c3={...C2,bikeExtras:{value:1},bikeScale:{value:0.05}},j6=`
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
}`,z6=`
${F1}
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
}`;function k6(){let $=[],J=[],K=[],Q=[];function I(U,M,_,P,j,O,V){let C=[U,M,_,P];for(let E of[0,1,2,0,2,3])$.push(...C[E]),J.push(...j),Q.push(O),K.push(...V?V[E]:[0,0])}I([-Q8,0,0],[Q8,0,0],[Q8,V3,0],[-Q8,V3,0],[0,0,1],0,[[-Q8,0],[Q8,0],[Q8,V3],[-Q8,V3]]);let X=0.31,G=1.01;I([X-0.02,G,-0.28],[X+0.02,G,-0.28],[X+0.02,G,0.28],[X-0.02,G,0.28],[0,1,0],1),I([X+0.02,G-0.025,-0.28],[X+0.02,G-0.025,0.28],[X+0.02,G+0.005,0.28],[X+0.02,G+0.005,-0.28],[1,0,0],1),I([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let Y=0.47,D=0.79,H=0.8,B=0.99,W=0.17;I([Y,H,-W],[D,H,-W],[D,B,-W],[Y,B,-W],[0,0,-1],3),I([D,H,W],[Y,H,W],[Y,B,W],[D,B,W],[0,0,1],3),I([D,H,-W],[D,H,W],[D,B,W],[D,B,-W],[1,0,0],3),I([Y,H,W],[Y,H,-W],[Y,B,-W],[Y,B,W],[-1,0,0],3),I([Y,H,-W],[Y,H,W],[D,H,W],[D,H,-W],[0,1,0],3);let N=new a2.InstancedBufferGeometry;return N.setAttribute("position",new a2.Float32BufferAttribute($,3)),N.setAttribute("normal",new a2.Float32BufferAttribute(J,3)),N.setAttribute("uv",new a2.Float32BufferAttribute(K,2)),N.setAttribute("part",new a2.Float32BufferAttribute(Q,1)),N}function w6($,J){let K=[],Q=[],I=[],X=[0.3,0.72,0.74],G=[0.17,0.55,0.47];for(let[D,H,B,W,N,U]of $){let M=-W,_=B,P=J(D,H),V=(g,z,f)=>[D+B*g+M*z,P+f,H+W*g+_*z],C=(g)=>2.3+0.55*Math.cos(Math.PI*g/U),E=(g,z,f,y)=>{let s=[z[0]-g[0],z[1]-g[1],z[2]-g[2]],X2=[f[0]-g[0],f[1]-g[1],f[2]-g[2]],Y2=[s[1]*X2[2]-s[2]*X2[1],s[2]*X2[0]-s[0]*X2[2],s[0]*X2[1]-s[1]*X2[0]],E2=Math.hypot(...Y2)||1;if(Y2[1]<0)Y2.forEach((F,k)=>Y2[k]=-Y2[k]);for(let F of[g,z,f])K.push(...F),Q.push(...y),I.push(Y2[0]/E2,Y2[1]/E2,Y2[2]/E2)},q=(g,z,f,y,s)=>{E(g,z,f,s),E(g,f,y,s)},S=N/2,$2=6,a=[...Array(7)].map((g,z)=>-U/2+U*z/6);for(let g=0;g<6;g++){let[z,f]=[a[g],a[g+1]];q(V(-S,z,C(z)),V(S,z,C(z)),V(S,f,C(f)),V(-S,f,C(f)),X)}let T=Math.max(2,Math.round(N/3.6));for(let g=0;g<=T;g++){let z=-S+0.15+(N-0.3)*g/T;for(let f of[-1,1]){let y=f*(U/2-0.25);q(V(z-0.045,y,0),V(z+0.045,y,0),V(z+0.045,y,C(y)),V(z-0.045,y,C(y)),G),q(V(z,y-0.045,0),V(z,y+0.045,0),V(z,y+0.045,C(y)),V(z,y-0.045,C(y)),G)}for(let f=0;f<6;f++){let[y,s]=[a[f],a[f+1]];q(V(z-0.04,y,C(y)-0.12),V(z+0.04,y,C(y)-0.12),V(z+0.04,s,C(s)-0.12),V(z-0.04,s,C(s)-0.12),G)}}for(let g of[-1,1]){let z=g*(U/2-0.25);q(V(-S,z,C(z)-0.2),V(S,z,C(z)-0.2),V(S,z,C(z)-0.02),V(-S,z,C(z)-0.02),G)}}let Y=new a2.BufferGeometry;return Y.setAttribute("position",new a2.Float32BufferAttribute(K,3)),Y.setAttribute("color",new a2.Float32BufferAttribute(Q,3)),Y.setAttribute("normal",new a2.Float32BufferAttribute(I,3)),Y.computeBoundingSphere(),Y}var g6=()=>new a2.ShaderMaterial({uniforms:C2,vertexColors:!0,side:a2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${F1}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function D3($){let J=Math.sin($*12.9898)*43758.5453;return J-Math.floor(J)}function A7($,J,K,Q){let I=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",X=new a2.Group;X.name="street-life",$.add(X);let G=null,Y=!1,D=null,H=null,B=null,W=null,N=!1,U=null,M="",_=()=>I?null:O7[o2.tier];function P(){if(Y||G||!_())return;Y=!0,fetch("art/environment/street-life.json").then((E)=>{if(!E.ok)throw Error("street-life");return E.json()}).then((E)=>{if(G=E,j(),U)C(...U)}).catch((E)=>{Y=!1,console.warn("Street life",E)})}function j(){let E=[],q=[],S=[],$2=[],a=[];for(let[y,s,X2,Y2,E2,F,k,A,w]of G.rows){let p=S6[F]??0.25;for(let b=0;b<E2;b++){let u=D3(A*31.7+b*7.13+y*0.01);if(u>k)continue;let c=D3(u*91.3+b),Q2=D3(c*57.1+A),J2=y+X2*b*G.pitch+(Q2-0.5)*0.08,I2=s+Y2*b*G.pitch,v=w+(c-0.5)*0.32+(Q2<0.08?Math.PI:0),P2=(c-0.5)*0.24,T2=J2+Math.cos(w)*P2,S2=I2+Math.sin(w)*P2;E.push(T2),q.push(S2),S.push(K(T2,S2)),$2.push(v);let N2=D3(A*3.1+Math.floor(b/6)*17.7),t=N2<p,j2=t?q6[Math.floor(N2/p*3)%3]:P7[Math.floor(c*P7.length*0.999)];a.push(Math.round(j2[0]*255),Math.round(j2[1]*255),Math.round(j2[2]*255),t||c>0.62?255:0)}}D={px:Float32Array.from(E),pz:Float32Array.from(q),py:Float32Array.from(S),yaw:Float32Array.from($2),colour:Uint8Array.from(a),count:E.length},H=new Map;for(let y=0;y<D.count;y++){let s=Math.floor(D.px[y]/S8)+","+Math.floor(D.pz[y]/S8);if(!H.has(s))H.set(s,[]);H.get(s).push(y)}let T=k6(),g=O7.high.count,z=new a2.InstancedBufferAttribute(new Float32Array(g*4),4),f=new a2.InstancedBufferAttribute(new Uint8Array(g*4),4,!0);if(z.setUsage(a2.DynamicDrawUsage),f.setUsage(a2.DynamicDrawUsage),T.setAttribute("iPose",z),T.setAttribute("iColor",f),T.instanceCount=0,B=new a2.Mesh(T,new a2.ShaderMaterial({uniforms:c3,vertexShader:j6,fragmentShader:z6,side:a2.DoubleSide})),B.frustumCulled=!1,B.visible=!1,X.add(B),G.sheds.length)W=new a2.Mesh(w6(G.sheds,K),g6()),W.layers.enable(2),X.add(W);V()}function O(E){if(!G||N===E)return;N=E;for(let q of G.hide)for(let S of J)if(S.architecture?.replace(q,E))break}function V(){let E=_();if(W)W.visible=!!E;if(O(!!E),!E&&B)B.visible=!1;M="",Q()}function C(E,q){U=[E.clone(),q];let S=_();if(!S){if(B?.visible)B.visible=!1,Q();return}if(!G){P();return}let $2=q/Math.max(320,innerHeight);if(c3.bikeScale.value=$2,q>S.span||$2>0.12){if(B.visible)B.visible=!1,Q();return}c3.bikeExtras.value=S.extras&&q<260?1:0;let a=q*1.35+20,T=a*0.2,g=[Math.round(E.x/T),Math.round(E.z/T),Math.round(Math.log2(q)*4),S.count].join("/");if(g===M){if(!B.visible)B.visible=!0,Q();return}M=g;let z=[],f=Math.floor((E.x-a)/S8),y=Math.floor((E.x+a)/S8),s=Math.floor((E.z-a)/S8),X2=Math.floor((E.z+a)/S8);for(let A=f;A<=y;A++)for(let w=s;w<=X2;w++){let p=H.get(A+","+w);if(!p)continue;for(let b of p){let u=Math.hypot(D.px[b]-E.x,D.pz[b]-E.z);if(u<a)z.push(u,b)}}let Y2=[];for(let A=0;A<z.length;A+=2)Y2.push(A);if(Y2.length>S.count)Y2=Y2.sort((A,w)=>z[A]-z[w]).slice(0,S.count);let E2=B.geometry,F=E2.attributes.iPose,k=E2.attributes.iColor;Y2.forEach((A,w)=>{let p=z[A+1];F.array.set([D.px[p],D.py[p],D.pz[p],D.yaw[p]],w*4),k.array.set(D.colour.subarray(p*4,p*4+4),w*4)}),E2.instanceCount=Y2.length,F.clearUpdateRanges(),k.clearUpdateRanges(),F.addUpdateRange(0,Y2.length*4),k.addUpdateRange(0,Y2.length*4),F.needsUpdate=k.needsUpdate=!0,B.visible=Y2.length>0,Q()}return _1(()=>{if(G)V();else P();if(U)C(...U)}),P(),{group:X,update:C,stats:()=>({loaded:!!G,bikes:D?.count||0,shown:B?.visible?B.geometry.instanceCount:0,sheds:G?.sheds.length||0})}}async function u5($,J,K,Q){let I=()=>$.isConnected,X=(Z)=>$.querySelector("#"+Z),G=X("orbit-status"),Y=X("view"),D=X("view")?.querySelector(".sky-wash"),H=X("orbit-canvas"),B=X("place"),W=x2.MathUtils.clamp,N=x2.MathUtils.degToRad,U=x2.MathUtils.radToDeg,M={clientWidth:0,clientHeight:0};function _(){M.clientWidth=Y.clientWidth,M.clientHeight=Y.clientHeight}_();let P=new URLSearchParams(location.search).get("pixel")==="1",j=window.CAMPUS,O=new Map([...window.PKU_BUILDINGS,...j.landscapes,...j.places].map((Z)=>[Z.id,Z])),V=new x2.Raycaster,C=new x2.Vector2,E;function q(Z){K?.(!1,Z)}let S=(Z)=>v1(Z,{tries:2,onRetry:(x,o)=>console.warn("Retrying map data",o,x?.message||x)}),$2=W1("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:a1}),a=[p3("art/3d/",$2),S(()=>R3()),W1("data/heritage-trees.json"),W1("data/map-names.json"),S(()=>R3("art/tsinghua/")),p3("art/tsinghua/",y8("catalog")),y8("places"),W1("art/environment/scene.json?v=20261203s"),W1("art/environment/water-tiles.json"),S(()=>h0())],T=0,[g,z,f,y,s,X2,Y2,E2,F,k]=await Promise.all(a.map((Z)=>Z.then((x)=>{return Q?.(30+Math.round(36*++T/a.length),"正在载入地形与道路"),x})));Promise.all([g.geometry,X2.geometry]).then(P0);let A=g.catalog,w=X2.catalog,p=(Z,x)=>Z>=z.info.bounds[0]&&x>=z.info.bounds[1]&&Z<=z.info.bounds[2]&&x<=z.info.bounds[3],b={...z,info:{...z.info,labels:[...z.info.labels,...s.info.labels]},height:(Z,x)=>p(Z,x)?z.height(Z,x):s.height(Z,x),set:(Z,x)=>{z.set(Z,x),s.set(Z,x)}};for(let Z of Y2)if(!O.has(Z.id))O.set(Z.id,{...Z,campus:"thu"});for(let Z of y){let x=O.get(Z.id);O.set(Z.id,{...x,...Z,name:Z.guide?Z.name:x?.name||Z.name,aliases:[...new Set([...Z.aliases||[],Z.name,x?.name].filter(Boolean))]})}q7(O),O.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let u={...T7,...C7(A)};A.models=A.models.filter((Z)=>!u[Z.id]);for(let Z of Object.keys(u))O.delete(Z);for(let[Z,x]of[[A,z],[w,s]])for(let o of Z.models){let U2=x.info.offsets[o.id]??x.height(o.origin[0],o.origin[2]);o.origin[1]+=U2,o.bounds[1]+=U2,o.bounds[4]+=U2}try{E=await v1(()=>new x2.WebGLRenderer({canvas:H,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(Z){throw Object.assign(Error("WebGL initialization failed",{cause:Z}),{code:"graphics"})}L7(E.getContext());let c=P&&new URLSearchParams(location.search).get("bake")==="1";if(c)for(let Z of l1)Object.assign(r2(Z),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(c)j8("high","override");E.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let Q2=new x2.WebGLRenderTarget(1,1);n0((Z)=>{let x=E.getRenderTarget();E.setRenderTarget(Q2);try{return E.compileAsync(Z,N2,S2)}finally{E.setRenderTarget(x)}});let J2=d3({tier:o2.tier,deferClimb:!0,ceiling:o2.device?.mobile?"medium":"high"}),I2=d3({tier:"high",slowMs:25}),v=!1,P2=0,T2=!1,S2=new x2.Scene;S2.background=new x2.Color(15197654);let N2=new x2.OrthographicCamera(-100,100,100,-100,0.1,1e4),t=new j3(N2,H);function j2(Z){t.mouseButtons.LEFT=Z?x2.MOUSE.ROTATE:x2.MOUSE.PAN,t.mouseButtons.RIGHT=x2.MOUSE.ROTATE,X("pan-mode").setAttribute("aria-pressed",String(!Z)),X("rotate-mode").setAttribute("aria-pressed",String(Z));let x=P?"拖动平移":Z?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",o=P?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";Y.setAttribute("aria-label",(P?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?o:x+"。滚轮缩放。")),$.querySelector(".hint").textContent=x+"　/　滚轮缩放　/　点击建筑定位"}X("pan-mode").onclick=()=>j2(!1),X("rotate-mode").onclick=()=>j2(!0),j2(!1),t.minPolarAngle=N(25),t.maxPolarAngle=N(70),t.screenSpacePanning=!1,t.enableDamping=!1,t.rotateSpeed=0.65,t.zoomSpeed=1.05,t.zoomToCursor=!0;let n2=new Map([...A.models,...w.models].map((Z)=>[Z.id,Z]));for(let Z of O.values()){let x=Z.members?.map((o)=>n2.get(o)).filter(Boolean);if(x?.length)Z.bounds=[0,1,2].map((o)=>Math.min(...x.map((U2)=>U2.bounds[o]))).concat([3,4,5].map((o)=>Math.max(...x.map((U2)=>U2.bounds[o]))))}for(let Z of A.models)if(!O.has(Z.id))O.set(Z.id,{id:Z.id,name:"未命名建筑 "+Z.id.split("/").pop(),district:"未命名建筑"});let l2=new Intl.Collator("zh-CN",{numeric:!0}),J1=new Set(j.places.map((Z)=>Z.id)),B1=new Map;for(let Z of[...O.values()].sort((x,o)=>l2.compare(x.name,o.name))){let x=J1.has(Z.id)?"校园地标":Z.district||"建筑";if(!B1.has(x)){let o=document.createElement("optgroup");o.label=x,B1.set(x,o)}B1.get(x).append(new Option(Z.name,Z.id))}if(B1.has("校园地标"))B.append(B1.get("校园地标"));for(let[Z,x]of B1)if(Z!=="校园地标")B.append(x);let t2=!1,L=null,m=0,h,n,e="",Z2=!1,H2,V2,L2,W2,G2,_2,M2=new x2.Group;S2.add(M2);let A2=D0(E),q2=y3(S2,[...z.info.trees,...s.info.trees,...E2.extraTrees||[],...E2.streetTrees||[],...E2.avenueTrees||[]],p2,b.height,E2.forms,()=>d.invalidate(),o2.tier==="low"?new Set(E2.streetTrees||[]):new Set,E2.hedges||[]),d=j0(S2,E,q2,E2,b.height,p2,()=>{clearTimeout(n),n=setTimeout(E1,180)},X,I),K2={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(Z)=>W2?.top(Z)},u2=p0(O,n2,J1,b,N1,X("pins"),H),R2=()=>200/N2.zoom,c2=W0(E,F,p2),d2=R7({onLost(){if(delete H.dataset.ready,cancelAnimationFrame(m),m=0,c2.stop(),o2.source!=="override"){let Z=l1.indexOf(o2.tier);if(Z>0)j8(l1[Z-1],"recovery")}q("context")},onRestored(){delete H.dataset.ready,A2.invalidate(),d.invalidate(),p2()},onGiveUp:()=>q("graphics")});if(c)window.__bake={look:(Z,x,o)=>R(new x2.Vector3(Z,0,x),45,30,o),ready:()=>Z2&&Boolean(H.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:E,scene:S2,camera:N2,controls:t,env:d,frames:A2,drawScene:(Z)=>g2(Z),render:()=>n1(),motion:(Z)=>{M1=Z}};for(let Z of["input","change"])$.addEventListener(Z,()=>A2.invalidate(),!0);function g2(Z){let x=R2(),o=x>900,{farDetail:U2}=r2(),w2=o&&(U2===0||x>1500&&U2<2),b2=!w2?1:U2===0&&x>1500?4:2;z.merge(o,b2),s.merge(o,b2),q2.coarse(w2),L2?.setWide(o),_2?.setWide(o),H2?.setWide(o),V2?.setWide(o),d.focus(t.target,N2);let v2=x>=350;if(v2)H2?.shadowPass(!0),V2?.shadowPass(!0);try{d.renderShadow()}finally{if(v2)H2?.shadowPass(!1),V2?.shadowPass(!1)}E.render(S2,Z)}function i2(){if(Z2&&t2&&I()&&!m)m=requestAnimationFrame(n1)}function p2(){A2.invalidate(),i2()}function n1(){if(m=0,!I())return;if(!d2.canDraw(E.getContext()))return;let Z=z.thematic,x=r2(),o=A2.capture(N2,(I1)=>{b.set("waterMask",!0),C2.envHeightMask.value=1;try{g2(I1)}finally{b.set("waterMask",!1),C2.envHeightMask.value=0}},M1&&!P?x.motionScale:1,x.msaa),U2=performance.now();if(M1&&T2&&o2.source!=="override"){let I1=U2-P2;if(!o2.lean&&r2().surfaceDetail&&I2.record(I1)!=="high")F8(!0),I2.reset("high"),J2.reset(o2.tier);else{let Z1=J2.record(I1);if(Z1!==o2.tier)if(l1.indexOf(Z1)>l1.indexOf(o2.tier)&&o2.lean)F8(!1),J2.reset(o2.tier);else F8(!1),I2.reset("high"),j8(Z1,"auto")}}P2=U2,T2=o.drawn;let w2=Z2&&!c&&o2.tier!=="low"&&Z.envPhysical.value&&Z.water.value&&Z.envIce.value<0.5&&R2()<850&&c2.eligible(N2)?1-x2.MathUtils.smoothstep(R2(),600,850):0;if(c2.present(N2,o,w2),u2.render(N2,Y,R2(),e,K2),!H.dataset.ready)H.dataset.ready="true",G.textContent="",K?.(!0),A0();if(K2.coordinates){let{x:I1,z:Z1}=t.target,[T1,s1,Z8,L1]=s.info.bounds,S1=I1>=T1&&I1<=Z8&&Z1>=s1&&Z1<=L1;X("ground-readout").textContent=(116.304+I1/85403.82).toFixed(5)+"° E　"+(39.992-Z1/111034.48).toFixed(5)+"° N"+(S1?"　地形约 "+(b.height(I1,Z1)+b.info.datum).toFixed(1)+" m":"")}let b2=U(t.getAzimuthalAngle()),v2=90-U(t.getPolarAngle()),J8=U(Math.atan2(Math.sin(N(b2)),Math.sin(N(v2))*Math.cos(N(b2))));X("north").style.transform="rotate("+J8+"deg)",X("angle").value=Math.round(v2)+"°";let m1=P?"":(0.12+0.88*x2.MathUtils.smoothstep(R2(),220,1500)).toFixed(2);if(D&&D.style.opacity!==m1)D.style.opacity=m1;H.dataset.azimuth=b2.toFixed(2),H.dataset.pitch=v2.toFixed(2),H.dataset.span=R2().toFixed(2)}let M1=!1,k1;function D1(){if(!Z2||!t2||!I()||h)return;h=setTimeout(()=>{if(h=0,!I())return;N2.updateMatrixWorld();let Z=R2()/Math.max(1,M.clientHeight),x=(M.clientWidth+M.clientHeight)*Z;for(let o of[z,s])o.detail(Z,t.target,x);L2?.detail(Z),H2?.update(N2,M,R2(),e),V2?.update(N2,M,R2(),e),W2?.update(N2,M,R2()),q2.update(t.target,R2()),G2?.update(t.target,R2())},M1?150:85)}function E1(){if(!I())return;let Z=new URLSearchParams;if(d.write(Z),e)Z.set("place",e);if(o2.source==="override")Z.set("quality",o2.tier);Z.set("at",[t.target.x,t.target.y,t.target.z].map((o)=>o.toFixed(1)).join(",")),Z.set("orbit",[U(t.getAzimuthalAngle()),90-U(t.getPolarAngle()),R2()].map((o)=>o.toFixed(1)).join(",")),history.replaceState(null,"","#"+Z),J?.();let x=X("pixel-link");if(x.setAttribute("data-camera-link",""),x.href="index.html?pixel=1#"+Z,X("atlas-link").href="pixel.html#"+Z,P)$.querySelector("nav [data-resume=orbit]").href="index.html#"+Z}function G1(){if(L)L=null,q2.cut(null)}function b1(){if(L&&(e!==L.id||R2()>320||Math.hypot(t.target.x-L.x,t.target.z-L.z)>45))G1();V0(N2,t,s.info.bounds),i2(),D1(),clearTimeout(n),n=setTimeout(E1,220)}t.addEventListener("change",b1);function R(Z,x,o,U2){let w2=N(P?45:x),b2=N(P?30:W(o,20,65));t.target.copy(Z),N2.position.set(Z.x+3600*Math.sin(w2)*Math.cos(b2),Z.y+3600*Math.sin(b2),Z.z+3600*Math.cos(w2)*Math.cos(b2)),N2.zoom=W(200/U2,t.minZoom,t.maxZoom),N2.updateProjectionMatrix(),t.update(),b1()}let r=new x2.Vector2;function l(){if(!I())return;let{clientWidth:Z,clientHeight:x}=M,o=Z/x;N2.left=-100*o,N2.right=100*o,N2.top=100,N2.bottom=-100,t.minZoom=200/Math.max(5700,6000/o),t.maxZoom=50;let U2=r2(),w2=P?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,U2.maxDpr,Math.sqrt(U2.pixelBudget/(Z*x)));H.style.imageRendering=P?"pixelated":"auto";let b2=E.getSize(r);if(E.getPixelRatio()!==w2||b2.x!==Z||b2.y!==x)E.setPixelRatio(w2),E.setSize(Z,x,!1);A2.invalidate(),N2.updateProjectionMatrix(),b1()}t.addEventListener("start",()=>{if(clearTimeout(k1),M1)return;M1=!0,$.classList.add("manipulating")}),t.addEventListener("end",()=>{clearTimeout(k1),k1=setTimeout(()=>{if(M1=!1,$.classList.remove("manipulating"),T2=!1,o2.lean&&!v)F8(!1),I2.reset("high");if(o2.source!=="override"){let Z=J2.settle();if(l1.indexOf(Z)>l1.indexOf(o2.tier))F8(!1),I2.reset("high"),j8(Z,"auto")}if(!I())return;if(r2().motionScale<1)A2.invalidate();D1(),i2()},360)});let D2=null,F2=null,y2=null,Y1=()=>{return D2??=[...z.info.trees,...s.info.trees,...E2.extraTrees||[],...E2.streetTrees||[],...E2.avenueTrees||[]].map(([,Z,x,o])=>{let U2=b.height(Z,x);return[Z,x,U2+8.3*o,U2+2.6*o,3.4*o]}),F2??=G8.flatMap((Z)=>Z.replaces.map((x)=>n2.get(x)).filter(Boolean).map((x)=>({id:x.id,bounds:x.bounds}))),{boxes:F2,trees:D2}};function N1(Z){if(Z==="thu/avenue"){e1("avenue");return}let x=O.get(Z),o=x?.bounds?x.members.map((L1)=>n2.get(L1)).filter(Boolean):null,U2=n2.get(Z)||(o?{bounds:x.bounds}:null);if(!x)return;e=Z,B.value=Z,y2=null,G1();let w2=G8.find((L1)=>L1.place===Z&&L1.at),b2,v2;if(U2)v2=U2.bounds,b2=o?new x2.Vector3((v2[0]+v2[3])/2,v2[1],(v2[2]+v2[5])/2):new x2.Vector3(...U2.origin);else if(w2){let[L1,S1]=w2.at,f1=b.height(L1,S1),g1=w2.radius;b2=new x2.Vector3(L1,f1+1,S1),v2=[L1-g1*0.7,f1,S1-g1*0.7,L1+g1*0.7,f1+Math.max(3,Math.min(10,g1*0.6)),S1+g1*0.7]}else b2=u2.anchor(x),v2=[b2.x-3,b2.y-0.5,b2.z-3,b2.x+3,b2.y+3,b2.z+3];let J8=Math.max(0.95,Y.clientWidth/Y.clientHeight),m1=Math.hypot(v2[3]-v2[0],v2[5]-v2[2]),I1=v2[4]-v2[1],Z1=Math.max(22,1.24*m1/J8,1.2*(m1*0.48+I1*0.85));if(!U2&&!w2)Z1=Z==="relation/21716245"?320:135;let T1=f3(Z)||(o?.length?f3(o[0].id):null),s1=T1?T1.azimuth:U2||w2?0:U(t.getAzimuthalAngle()),Z8=T1?T1.tilt:U2||w2?30:Math.min(45,90-U(t.getPolarAngle()));if(T1)Z1=Math.max(Z1,30);if(T1?.extent)Z1=T1.extent;if((U2||w2)&&!P){let L1=[H2?.surfaces(),V2?.surfaces()].filter(Boolean);y2=L1.length<2?{id:Z}:null;let S1=F7({meshes:L1,...Y1()},(v2[0]+v2[3])/2,(v2[2]+v2[5])/2,Math.min(260,Math.max(90,Z1*1.6)),new Set([Z,...(o||[]).map((g1)=>g1.id)])),f1=_7(S1,v2,s1,W(Z8,25,N3),{turn:!0,maxPitch:N3,turnLimit:T1?45:180});if(s1=f1.azimuth,Z8=f1.pitch,f1.hidden-W3(S1,v2,s1,Z8,!1)>0.08){let g1=N(s1);L={id:Z,x:(v2[0]+v2[3])/2,z:(v2[2]+v2[5])/2,dx:Math.sin(g1),dz:Math.cos(g1),r:Math.max(4,0.35*m1),length:45},q2.cut(L)}}if(R(b2,s1,Z8,Z1),y2)y2.view=N2.position.clone(),y2.zoom=N2.zoom}let m2=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],X1=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],O1=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],V1=()=>Y.clientWidth<Y.clientHeight||Y.clientHeight<600;function p1(){let Z=Y.getBoundingClientRect(),x=0,o=0;for(let U2 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let w2=U2.getBoundingClientRect();if(!w2.height||w2.bottom<Z.top||w2.top>Z.bottom)continue;if((w2.top+w2.bottom)/2-Z.top<Z.height/2){if(!U2.matches(".location")||V1()&&w2.width>0.35*Z.width)x=Math.max(x,w2.bottom-Z.top)}else o=Math.max(o,Z.bottom-w2.top)}return{height:Z.height,top:x,bottom:o,free:W((Z.height-x-o)/Z.height,0.5,1)}}function i1(Z,{pitch:x,from:o,to:U2,prefer:w2,side:b2,cost:v2,depth:J8=1.06}){let m1=Y.clientWidth/Y.clientHeight,I1=N(x),Z1=null,{height:T1,top:s1,bottom:Z8,free:L1}=p1();for(let f8=o;f8<=U2;f8+=5){let K8=N(f8),o8=[Math.sin(K8)*Math.cos(I1),Math.sin(I1),Math.cos(K8)*Math.cos(I1)],G3=[Math.cos(K8),-Math.sin(K8)],I3=[o8[1]*-Math.sin(K8),o8[2]*Math.cos(K8)-o8[0]*-Math.sin(K8),-o8[1]*Math.cos(K8)],n8=1/0,i8=-1/0,s8=1/0,r8=-1/0;for(let[$0,J0]of Z){let Z0=$0*G3[0]+J0*G3[1],K0=$0*I3[0]+J0*I3[2];n8=Math.min(n8,Z0),i8=Math.max(i8,Z0),s8=Math.min(s8,K0),r8=Math.max(r8,K0)}let t3=Math.max((r8-s8)*J8/L1,(i8-n8)*b2/m1),e3=t3*(1+v2*Math.abs(f8-w2));if(!Z1||e3<Z1.cost)Z1={a:f8,cost:e3,extent:t3,cx:(n8+i8)/2,cy:(s8+r8)/2,xs:G3,up:I3}}let{xs:S1,up:f1,cx:g1}=Z1,r3=Z1.cy+(s1-Z8)/2/T1*Z1.extent,a3=S1[0]*f1[2]-S1[1]*f1[0],g7=new x2.Vector3((g1*f1[2]-S1[1]*r3)/a3,0,(S1[0]*r3-g1*f1[0])/a3);R(g7,Z1.a,x,Z1.extent)}function t1(){if(e="",B.value="",V1()){i1([...X1,...O1],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let Z=Y.clientWidth/Y.clientHeight;i1(m2,{pitch:59,from:-40,to:50,prefer:10,side:Z<1?1.1:1.04,cost:Z<1?0.001:0.003})}function p8(){let Z=new URLSearchParams(location.hash.slice(1)),x=u[Z.get("place")]||Z.get("place"),o=E7(location.hash);if(o)j8(o,"override"),o2.source="override",J2.reset(o);if(Z.get("detail")==="lean"||Z.get("detail")==="full")v=!0,F8(Z.get("detail")==="lean");d.restore(Z);let U2=Z.get("at")?.split(",").map(Number),w2=Z.get("orbit")?.split(",").map(Number);if(U2?.length===3&&w2?.length===3&&[...U2,...w2].every(Number.isFinite)&&w2[2]>0){e=O.has(x)?x:"",B.value=e,R(new x2.Vector3(W(U2[0],s.info.bounds[0],s.info.bounds[2]),W(U2[1],-10,100),W(U2[2],s.info.bounds[1],s.info.bounds[3])),w2[0],w2[1],w2[2]);return}if(Z.get("view")==="avenue"){e1("avenue");return}if(Z.get("view")==="thu"){e1("thu");return}if(Z.get("view")==="pku"){e1("pku");return}if(Z.get("view")==="all"){t1();return}if(O.has(x)){N1(x);return}t1()}function e1(Z){if(e="",B.value="",Z==="all"){t1();return}if(Z==="avenue"){R(new x2.Vector3(575,0,-950),0,64,Math.max(3470,850*Y.clientHeight/Y.clientWidth));return}if(V1()){if(Z==="thu")i1(O1,{pitch:55,from:-25,to:25,prefer:10,side:1.06,cost:0.002});else i1(X1,{pitch:55,from:-10,to:40,prefer:20,side:1.1,cost:0.002});return}if(Z==="thu")R(new x2.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*Y.clientHeight/Y.clientWidth));else R(new x2.Vector3(-130,0,0),38,53,Math.max(1680,2540*Y.clientHeight/Y.clientWidth))}X("campus-view").onchange=(Z)=>{e1(Z.target.value),Z.target.value=""},z.onChange(p2),s.onChange(p2),S2.add(z.mesh,s.mesh);let _8=0;function z8(){if(_8++,Q?.(_8===2?96:85,_8===2?"正在绘制首帧":"正在组装校园建筑"),_8===2){if(d.invalidate(),Z2=!0,y2&&e===y2.id&&y2.view?.equals(N2.position)&&N2.zoom===y2.zoom)N1(y2.id)}D1(),p2()}if(H2=m3(M2,g,p2,z8,q,z.thematic,"art/3d/",I),V2=m3(M2,X2,p2,z8,q,s.thematic,"art/tsinghua/",I),W2=V7(M2,[{campus:"pku",models:A.models,architecture:H2},{campus:"thu",models:w.models,architecture:V2}],b.height,p2,()=>d.invalidate()),G2=A7(S2,[{campus:"pku",architecture:H2},{campus:"thu",architecture:V2}],b.height,p2),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:H2,thuArchitecture:V2,landmarks:W2,streetLife:G2,scene:S2,camera:N2};L2=u0(S2,z,p2,b.height,k);let m8=L0();_2=R0(S2,s,m8,p2),Promise.allSettled([k.heavy,m8,q2.loaded]).then(O0);let c8,U3=new Promise((Z)=>{c8=Z});Promise.all([t8,U3]).then(()=>{let Z=[H2,V2].filter((x)=>x.inView(N2)).map((x)=>x.requestAppearance());return Promise.allSettled(Z)}).then(F0),Q?.(74,"正在组装校园建筑");{let Z=new x2.WebGLRenderTarget(1,1);E.setRenderTarget(Z),E.compileAsync(S2,N2).catch(()=>{}).finally(()=>Z.dispose()),E.setRenderTarget(null)}let O2=X("zone-legend"),Q1=X("zone-list"),k8=[[z,L2.data.districts],[s,s.info.districts]].flatMap(([Z,x])=>x.map((o,U2)=>{let w2=[1,3,5].map((v2)=>parseInt(o.color.slice(v2,v2+2),16)/255);Z.thematic.zoneColors.value[U2].set(...w2);let b2=document.createElement("button");return b2.type="button",b2.textContent=o.name,b2.style.setProperty("--zone",o.color),Q1.append(b2),b2.setAttribute("aria-pressed","false"),b2.onclick=()=>{Q1.querySelectorAll("button").forEach((T1)=>T1.setAttribute("aria-pressed",String(T1===b2))),z.set("activeZone",-1),s.set("activeZone",-1),Z.set("activeZone",U2+1),e="",B.value="";let[v2,J8,m1,I1]=o.bounds,Z1=new x2.Vector3((v2+m1)/2,b.height(...o.center),(J8+I1)/2);R(Z1,0,64,Math.max((m1-v2)*Y.clientHeight/Y.clientWidth,I1-J8)*1.28+35)},{name:o.name,pt:new x2.Vector3(o.center[0],b.height(...o.center)+2,o.center[1])}}));function w8(){b.set("activeZone",0),Q1.querySelectorAll("button").forEach((Z)=>Z.setAttribute("aria-pressed","false")),t1()}X("drive-arrows").onchange=(Z)=>{L2.guide.visible=Z.target.checked,_2.guide.visible=Z.target.checked,p2()},X("zone-all").onclick=w8,X("districts").onchange=(Z)=>{let x=Z.target.checked;if(O2.hidden=!x,b.set("districtView",x),K2.zones=x?k8:null,x)w8();A8(),p2()};let g8=new x2.BufferGeometry,O8=[];for(let[Z,x]of f.points)O8.push(Z,b.height(Z,x)+0.15,x);g8.setAttribute("position",new x2.Float32BufferAttribute(O8,3));let B8=new x2.Points(g8,new x2.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));B8.visible=!1,B8.renderOrder=3,S2.add(B8),new ResizeObserver(()=>{_(),l()}).observe(Y),_1(()=>{J2.reset(o2.tier),l(),D1(),p2()});function H8(Z,x=0){R(t.target.clone(),U(t.getAzimuthalAngle())+Z,90-U(t.getPolarAngle())+x,R2())}function d8(Z){N2.zoom=W(N2.zoom*Z,t.minZoom,t.maxZoom),N2.updateProjectionMatrix(),t.update(),b1()}B.onchange=()=>{let Z=B.value;if(X("find-place").value)X("find-place").value="",E8();Z?N1(Z):t1()},X("fit").onclick=t1,X("north").onclick=()=>H8(-U(t.getAzimuthalAngle())),X("plus").onclick=()=>d8(1.35),X("minus").onclick=()=>d8(0.7407407407407407),X("turn-left").onclick=()=>H8(-45),X("turn-right").onclick=()=>H8(45);let d1=X("map-layers"),P8=X("layers-button"),M3;function x8(Z){if(J3(d1,P8,Z),!Z)return;let x=O.get(e),o=X("place-evidence");if(o.replaceChildren(),!x?.source)return;M3??=fetch("data/appearance-references.json").then((U2)=>{if(!U2.ok)throw Error(U2.status);return U2.json()}).catch(()=>{return M3=null,{}}),M3.then((U2)=>{let w2=U2[x.id];if(!w2||e!==x.id||d1.hidden||!o.isConnected)return;let b2=document.createElement("p");if(b2.textContent=w2.note+" ",w2.url){let v2=document.createElement("a");v2.href=w2.url,v2.target="_blank",v2.rel="noreferrer",v2.textContent="复核资料",b2.append(v2)}o.querySelector("[data-appearance]")?.remove(),b2.dataset.appearance="",o.append(b2)}),o.append(document.createTextNode(x.name+(x.heightNote?" · "+x.heightNote:"")+"。"+(x.formNote||"")+" "));for(let[U2,w2]of[[x.source,"位置来源"],[x.guide,x.heightNote?"标高依据":"校方导览"],[x.formSource,"立面资料"]]){if(!U2||!/^https?:/.test(U2))continue;let b2=document.createElement("a");b2.href=U2,b2.target="_blank",b2.rel="noreferrer",b2.textContent=w2,o.append(b2," ")}}P8.onclick=()=>x8(P8.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(Z)=>{if(!d1.hidden&&!d1.contains(Z.target)&&!P8.contains(Z.target)&&!($3()&&Z.target.closest("#orbit-canvas,#pins"))&&!Z.target.closest(".zoom,.orientation"))x8(!1)}),P8.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")x8(!1)}),d1.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")x8(!1),P8.focus()});function A8(){let Z=Number(X("basemap").value),x=Z===0,o=x&&!K2.contours;X("terrain-note").hidden=!K2.contours,K2.flat=!o,d.physical(o&&!X("districts").checked&&!d1.querySelector("[data-layer=canopyHeights]").checked&&!d1.querySelector("[data-layer=compareWater]").checked),b.set("baseline",Z),M2.visible=o;let U2=d1.querySelector("[data-layer=roads]").checked;if(L2.roads.visible=x&&U2,_2.roads.visible=o&&U2,L2.sports.visible=x,_2.sports.visible=o,q2.group.visible=o&&X("trees").checked,X("trees").disabled=!o,X("outline-control").hidden=x,X("baseline-credit").hidden=x,X("raster-credit").hidden=x,X("raster-credit").textContent=Z===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",Z===3)X("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(Z===1)X("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(Z===2)X("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";p2()}X("source-photo").addEventListener("click",()=>{let{x:Z,z:x}=t.target,o=Math.max(55,Math.min(650,R2()*0.54)),U2=[116.304+(Z-o)/85403.82,39.992-(x+o)/111034.48,116.304+(Z+o)/85403.82,39.992-(x-o)/111034.48],w2=new URLSearchParams({bbox:U2.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});X("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+w2}),X("imagery-link").addEventListener("click",()=>{let{x:Z,z:x}=t.target,o=new URL("https://www.arcgis.com/apps/mapviewer/index.html");o.search=new URLSearchParams({basemap:"satellite",center:[116.304+Z/85403.82,39.992-x/111034.48].map((U2)=>U2.toFixed(6)).join(","),level:"18"}),X("imagery-link").href=o.href}),X("basemap").onchange=A8,X("outlines").onchange=(Z)=>{b.set("outlines",Z.target.checked),p2()},X("trees").onchange=A8,X("name-density").onchange=(Z)=>{K2.density=Z.target.value,p2()},X("history-trees").onchange=(Z)=>{B8.visible=Z.target.checked,X("history-legend").hidden=!B8.visible,p2()},X("coordinates").onchange=(Z)=>{K2.coordinates=Z.target.checked,X("ground-readout").hidden=!Z.target.checked,X("map-centre").hidden=!Z.target.checked,p2()},X("laser-points").onchange=(Z)=>{K2.laser=Z.target.checked,p2()};for(let Z of d1.querySelectorAll("[data-layer]"))Z.onchange=()=>{let x=Z.dataset.layer;if(b.set(x,Z.checked),x==="roads")L2.roads.visible=Z.checked&&Number(X("basemap").value)===0,_2.roads.visible=L2.roads.visible&&!K2.contours;if(x==="contours")K2.contours=Z.checked,X("height-legend").hidden=!Z.checked,A8();if(x==="canopyHeights"||x==="compareWater")A8();if(x==="canopyHeights")X("canopy-legend").hidden=!Z.checked;if(x==="compareWater")X("water-legend").hidden=!Z.checked;p2()};X("contour-step").onchange=(Z)=>{K2.interval=Number(Z.target.value),b.set("interval",K2.interval),d1.querySelector("[data-layer=contours]").checked=!0,b.set("contours",!0),K2.contours=!0,X("height-legend").hidden=!1,A8(),p2()};let w1=X("find-place"),b8=[...B.options].filter((Z)=>Z.value),j7=new Map(b8.map((Z)=>[Z.value,Z])),z7=(Z)=>!!G8.find((x)=>x.place===Z||x.replaces.includes(Z)||x.clip?.model===Z)||!!O.get(Z)?.members?.some((x)=>G8.some((o)=>o.replaces.includes(x))),k7=S7(b8.map((Z)=>O.get(Z.value)||{id:Z.value,name:Z.textContent}),{landmark:z7,featured:(Z)=>J1.has(Z.id)||!!Z.major}),W8=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),P1=X("place-matches"),l3=new Map(b8.map((Z)=>[Z,Z.parentElement])),l8=!1;function o3(Z){if(!Z)return;if(w1.value="",P1.hidden=!0,E8(),N1(Z.value),w1.blur(),P1.contains(document.activeElement))Y.focus({preventScroll:!0})}function E8(){let Z=w1.value.trim().toLowerCase(),x=Z?k7(Z).map((o)=>j7.get(o.id)):b8;if(W8.matches&&!P1.hidden)P1.hidden=!Z;if(W8.matches&&Z&&document.activeElement===w1){P1.replaceChildren();for(let o of x.slice(0,8)){let U2=document.createElement("button"),w2=document.createElement("small");U2.type="button",U2.append(o.textContent),w2.textContent=l3.get(o).label,U2.append(w2),U2.onclick=()=>o3(o),P1.append(U2)}if(!x.length){let o=document.createElement("p");o.textContent="没有匹配的地点",P1.append(o)}P1.hidden=!1}if(!W8.matches||l8){if(Z||l8){for(let o of B1.values())o.replaceChildren();for(let o of W8.matches?b8:x)l3.get(o).append(o)}l8=!!Z&&!W8.matches,B.options[0].textContent=Z&&!x.length?"没有匹配的地点":"浏览校园",B.value=l8?"":e}return x[0]}function n3(){if(W8.matches&&document.activeElement===w1)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",n3),w1.onfocus=()=>{n3(),E8()},w1.oninput=E8,w1.onkeydown=(Z)=>{if(Z.isComposing)return;if(Z.key==="Enter")o3(E8()),Z.preventDefault();if(Z.key==="ArrowDown"&&!P1.hidden)Z.preventDefault(),P1.querySelector("button")?.focus();if(Z.key==="Escape")P1.hidden=!0,w1.blur()};let i3=(Z)=>{if(!P1.contains(Z.relatedTarget)&&Z.relatedTarget!==w1)P1.hidden=!0};w1.addEventListener("focusout",i3),P1.addEventListener("focusout",i3),P1.onkeydown=(Z)=>{if(Z.key==="Escape"){w1.focus(),P1.hidden=!0;return}if(Z.key==="ArrowDown"||Z.key==="ArrowUp")Z.preventDefault(),(Z.key==="ArrowDown"?Z.target.nextElementSibling:Z.target.previousElementSibling||w1)?.focus()},W8.addEventListener("change",()=>{P1.hidden=!0,E8()});let $8=null;H.addEventListener("pointerdown",(Z)=>{$8=Z.isPrimary&&Z.button===0&&!Z.shiftKey?[Z.clientX,Z.clientY]:null}),H.addEventListener("pointercancel",()=>$8=null),H.addEventListener("pointermove",(Z)=>{if($8&&Math.hypot($8[0]-Z.clientX,$8[1]-Z.clientY)>4)$8=null});function s3(Z,x){if(!Z2||!M2.visible)return;let o=H.getBoundingClientRect();C.set((Z-o.left)/o.width*2-1,1-(x-o.top)/o.height*2),V.setFromCamera(C,N2);let U2=[H2.pick(V),V2.pick(V),W2.pick(V)].filter(Boolean).sort((w2,b2)=>w2.distance-b2.distance)[0];if(U2)N1(U2.id)}H.addEventListener("pointerup",(Z)=>{if($8)s3(Z.clientX,Z.clientY);$8=null});let w7=Q0(H,{read:()=>({x:t.target.x,z:t.target.z,heading:U(t.getAzimuthalAngle()),pitch:90-U(t.getPolarAngle()),span:R2()}),apply:(Z)=>R(new x2.Vector3(Z.x,t.target.y,Z.z),Z.heading,Z.pitch,Z.span),limits:()=>({min:200/t.maxZoom,max:200/t.minZoom}),fixed:()=>P,start:()=>t.dispatchEvent({type:"start"}),end:()=>t.dispatchEvent({type:"end"}),pick:s3});return window.addEventListener("keydown",(Z)=>{if(!I()||Z.target.closest?.("select,input,a,button")||Z.ctrlKey||Z.metaKey)return;switch(Z.key){case"ArrowLeft":H8(-10);break;case"ArrowRight":H8(10);break;case"ArrowUp":H8(0,5);break;case"ArrowDown":H8(0,-5);break;case"+":case"=":d8(1.25);break;case"-":d8(0.8);break;case"Home":t1();break;default:return}Z.preventDefault()}),H.addEventListener("webglcontextlost",(Z)=>{Z.preventDefault(),d2.lose()}),H.addEventListener("webglcontextrestored",()=>d2.restore()),{resume(Z){let x=new URLSearchParams(location.search).get("pixel")==="1",o=x&&new URLSearchParams(location.search).get("panel")==="weather"&&(!t2||Z);P=x,t.enableRotate=!P,$.classList.toggle("fixed-projection",P),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",P);for(let w2 of $.querySelectorAll("nav a"))if(w2.dataset.resume===(P?"pixel":"orbit"))w2.setAttribute("aria-current","page");else w2.removeAttribute("aria-current");if(P)j2(!1);else j2(X("rotate-mode").getAttribute("aria-pressed")==="true");if(X("north").disabled=P,P)document.title="云上校园 · 等距模式";if(d.resume(),_(),l(),!t2)R(new x2.Vector3,40,34,320),t2=!0,Z=!0;if(Z)p8();if(c8(),o&&X("env-panel").hidden)X("env-button").click();E1(),D1(),p2()},suspend(){if(w7.cancel(),d.suspend(),A2.release(),c2.release(),clearTimeout(k1),M1=!1,$.classList.remove("manipulating"),clearTimeout(n),clearTimeout(h),h=0,cancelAnimationFrame(m),m=0,x8(!1),X("env-button").getAttribute("aria-expanded")==="true")X("env-button").click()},flush:E1}}export{u5 as mountOrbit};
