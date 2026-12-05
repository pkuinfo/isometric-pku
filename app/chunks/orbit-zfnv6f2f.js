import{a as r1,b as N0,c as C7,d as T7,e as q7,f as S7}from"./app-446gnjqa.js";import{ta as h3,ua as m1,va as H1,wa as R7}from"./app-tjp4s7qw.js";import{Aa as D8,Ba as V8,Ca as A3,xa as P3,ya as S0,za as h8}from"./app-g8rkwkwh.js";import{$a as J3,Qa as $3,Ra as l1,Sa as o2,Ta as r2,Ua as F8,Va as j8,Wa as _1,Xa as E7,Ya as L7,Za as d3}from"./app-tfttadk6.js";import{Wb as r}from"./app-31d609tq.js";function X0($,J,K,Q,I){let X=K.heading*Math.PI/180,G=K.span/I,Y=($-Q/2)*G,D=(J-I/2)*G/Math.sin(K.pitch*Math.PI/180);return[Y*Math.cos(X)+D*Math.sin(X),D*Math.cos(X)-Y*Math.sin(X)]}function Y0([$,J]){let K=J.x-$.x,Q=J.y-$.y;return{x:($.x+J.x)/2,y:($.y+J.y)/2,distance:Math.max(1,Math.hypot(K,Q)),angle:Math.atan2(Q,K)}}function x7($,J,K){if(K)return"transform";let[Q,I]=J.map((Y,D)=>({x:Y.x-$[D].x,y:Y.y-$[D].y})),X=Math.hypot(Q.x+I.x,Q.y+I.y)/2,G=Math.hypot(Q.x-I.x,Q.y-I.y)/2;if(X>=5&&X>G*1.4&&Q.x*I.x+Q.y*I.y>0)return"orbit";if(G>=5)return"transform";return null}function b7($,J,K,Q,I,X,G,Y){let D={...$},W=J[0],B=K[0];if(K.length===2){if(W=Y0(J),B=Y0(K),Q==="orbit")return D.heading-=(B.x-W.x)*0.3,D.pitch=Math.max(20,Math.min(65,$.pitch-(B.y-W.y)*0.22)),D;D.span=Math.min(Y.max,Math.max(Y.min,$.span*W.distance/B.distance));let U=B.angle-W.angle;if(!I)D.heading+=Math.atan2(Math.sin(U),Math.cos(U))*180/Math.PI}let H=X0(W.x,W.y,$,X,G),N=X0(B.x,B.y,D,X,G);return D.x+=H[0]-N[0],D.z+=H[1]-N[1],D}function Q0($,{read:J,apply:K,limits:Q,fixed:I,start:X,end:G,pick:Y}){let D=new Map,W=[],B=[],H=null,N=null,U=0,M=()=>Array.from(D.values());function O(){if(cancelAnimationFrame(U),U=0,!D.size||D.size>2)return;let q=M();if(q.every((S,t)=>S.x===W[t].x&&S.y===W[t].y))return;if(q.length===2){let S=x7(B,q,I());if(S)H=S,B=q;if(!H)return}if(q.length===1&&N)return;K(b7(J(),W,q,H,I(),$.clientWidth,$.clientHeight,Q())),W=q}function A(){W=M(),B=W,H=null}function z(q){let S=$.getBoundingClientRect();return{x:q.clientX-S.left,y:q.clientY-S.top}}function P(q){if(q.pointerType!=="touch")return;q.stopImmediatePropagation(),O();let S=z(q);if(N=D.size===0?S:null,!D.size)X();D.set(q.pointerId,S),$.setPointerCapture(q.pointerId),A()}function V(q){if(!D.has(q.pointerId))return;q.stopImmediatePropagation();let S=z(q);if(N&&Math.hypot(N.x-S.x,N.y-S.y)>4)N=null;if(D.set(q.pointerId,S),!U)U=requestAnimationFrame(O)}function C(q){if(!D.has(q.pointerId))return;if(q.stopImmediatePropagation(),q.type==="pointerup")V(q);else N=null;if(O(),D.delete(q.pointerId),A(),!D.size){if(G(),N)Y(q.clientX,q.clientY)}N=null}function E(){cancelAnimationFrame(U),U=0,N=null;let q=[...D.keys()];D.clear(),A();for(let S of q)if($.hasPointerCapture(S))$.releasePointerCapture(S);if(q.length)G()}for(let[q,S]of Object.entries({pointerdown:P,pointermove:V,pointerup:C,pointercancel:C,lostpointercapture:C}))$.addEventListener(q,S,!0);return window.addEventListener("blur",E),{cancel:E}}import*as K1 from"three";import*as s2 from"three";var R2={envSun:{value:new s2.Vector3(0,1,0)},envBeam:{value:new s2.Vector3(1,1,1)},envSky:{value:new s2.Vector3(0.7,0.7,0.7)},envGround:{value:new s2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new s2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new s2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new s2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new s2.Vector4},envPhenology:{value:new s2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new s2.Vector3},envFocus:{value:new s2.Vector3},envEye:{value:new s2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new s2.Matrix4},envTopInfo:{value:new s2.Vector4(640,200,0,0)},envHeightMask:{value:0}},f7=[0.085,0.16,0.33],v7=[0.05,0.06,0.07];function F3($,J){let K=Math.max($,-3),Q=1/(Math.sin(K*Math.PI/180)+0.15*Math.pow(K+3.885,-1.253));return f7.map((I,X)=>Math.exp(-(I+v7[X]*(1+4*J))*Q))}var B0=($,J,K)=>{return $=Math.min(1,Math.max(0,($-J)/(K-J))),$*$*(3-2*$)},_3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function O3({alt:$,cloud:J,rain:K,snow:Q,haze:I,day:X,twilight:G,daylight:Y}){let D=(x,f)=>Math.exp(-(((X-x)/f)**2)),W=D(205,60),B=D(15,50)+D(365,50),H=0.08+0.1*W-0.03*B+0.6*I+0.15*K,N=F3(60,H),U=F3(Math.max($,-1),H).map((x,f)=>(x/N[f])**0.6),M=F3(Math.max($,6),H).map((x,f)=>(x/N[f])**0.6),O=_3(M),A=[1.42,0.88,0.47],z=1-B0($,-1,7),P=M.map((x,f)=>x/O*(1-z)+A[f]*z),V=B0($,-1,0.6),C=Math.max(_3(U),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),E=0.92+0.06*Y,q=P.map((x)=>E*x*C*V*(1-J*0.94)),S=J*G*(0.3+0.08*Y-0.07*K+0.06*Q),t=(0.72-0.14*Y*(1-J))*(1-J)+J,e=[(0.46+0.1*G+0.3*Y)*t+S,(0.55+0.09*G+0.255*Y)*t+S*0.97,(0.69+0.03*G+0.22*Y)*t+S*0.9],T=_3(e),w=Math.min(1,H*0.9+I*0.6);e=e.map((x,f)=>x*(1-w)+T*[1.03,1,0.96][f]*w);let k=e.map((x,f)=>x*[0.7,0.66,0.56][f]+q[f]*0.16*[1,0.96,0.88][f]);return{beam:q,sky:e,ground:k}}function W0($,J,K){let Q=null,I=0,X=new s2.OrthographicCamera;X.layers.set(2);let G=new s2.Color(16777215);return{render(Y,D,W){if(I!==W)Q?.dispose(),Q=new s2.WebGLRenderTarget(W,W,{minFilter:s2.NearestFilter,magFilter:s2.NearestFilter,generateMipmaps:!1}),I=W;let B=new s2.Box3().setFromPoints(D),H=B.getCenter(new s2.Vector3);X.position.set(H.x,B.max.y+10,H.z),X.up.set(0,0,-1),X.lookAt(H.x,B.min.y,H.z),X.updateMatrixWorld();let N=Math.max(B.max.x-B.min.x,B.max.z-B.min.z);Object.assign(X,{left:-N/2,right:N/2,top:N/2,bottom:-N/2,near:1,far:B.max.y-B.min.y+20}),X.updateProjectionMatrix(),J.envTopMatrix.value.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),J.envTopInfo.value.set(N,X.far-X.near,0,0);let{background:U,overrideMaterial:M}=Y,O=$.getRenderTarget();Y.background=G,Y.overrideMaterial=K,$.setRenderTarget(Q),$.render(Y,X),$.setRenderTarget(O),Y.overrideMaterial=M,Y.background=U,J.envTop.value=Q.texture},dispose(){Q?.dispose(),J.envTop.value=null}}}var F1=`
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
  float seam=1.-smoothstep(joint*.5,joint*1.6,min(edge.x,edge.y));
  float speck=(grainNoise(floor(p*40.))-.5)*.05;
  vec3 colour=base*(1.+tone*broad+speck*fine);
  return colour*(1.-.26*seam*fine);
}
vec3 grassDetail(vec3 base,vec2 p,float px){
  float fine=1.-smoothstep(.012,.06,px),mid=1.-smoothstep(.12,.7,px),broad=1.-smoothstep(.5,3.,px);
  // Campus lawns are a deeper, cooler green than the flat map swatch: sunlit turf in
  // photos sits near #566826, so the swatch is pulled down toward it (lighter, for a map).
  base*=vec3(.64,.72,.58);
  if(broad<=0.)return base;
  float blades=fine>0.?(grainNoise(floor(p*28.))-.5)*.12:0.;
  if(envTier<.5)return base*(1.+blades*fine);
  if(fine>0.)blades+=(grainNoise(floor(p*11.+3.))-.5)*.10;
  float clumps=mid>0.?(softNoise(p*1.7)-.5)*.16+(grainNoise(floor(p*.55))-.5)*.10:0.;
  float worn=smoothstep(.62,.9,softNoise(p*.13+2.))*.14;
  vec3 colour=base*(1.+blades*fine+clumps*mid);
  colour=mix(colour,colour*vec3(1.08,.98,.82),worn*broad);
  return colour;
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
`;function H0($,J,K){let Q=new K1.Scene,I=new K1.Camera,X=new K1.Frustum,G=new K1.Matrix4,Y=J.map(([V,C])=>new K1.Box3(new K1.Vector3(V,-12,C),new K1.Vector3(V+64,20,C+64))),D=matchMedia("(prefers-reduced-motion: reduce)"),W={...R2,frame:{value:null},crop:{value:new K1.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new K1.Matrix4},upUV:{value:new K1.Vector2}},B=new K1.Vector4,H=new K1.ShaderMaterial({uniforms:W,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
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
      }`}),N=new K1.Mesh(new K1.PlaneGeometry(2,2),H);N.frustumCulled=!1,Q.add(N);let U,M;function O(){clearTimeout(U),cancelAnimationFrame(M)}function A(){if(document.hidden||!W.frame.value)return;if(W.seconds.value=performance.now()/1000,$.render(Q,I),W.waves.value>0&&!D.matches)U=setTimeout(()=>{M=requestAnimationFrame(A)},40)}function z(V){return V.updateMatrixWorld(),X.setFromProjectionMatrix(G.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse)),Y.some((C)=>X.intersectsBox(C))}function P(){if(O(),!document.hidden)K()}return D.addEventListener("change",P),document.addEventListener("visibilitychange",P),{eligible(V){return!D.matches&&!document.hidden&&z(V)},present(V,C,E){O(),W.frame.value=C.texture,W.crop.value.copy(C.crop),W.waves.value=E,W.toWorld.value.multiplyMatrices(V.matrixWorld,V.projectionMatrixInverse),B.set(0,1,0,0).applyMatrix4(V.matrixWorldInverse).applyMatrix4(V.projectionMatrix),W.upUV.value.set(B.x*0.5,B.y*0.5),A()},stop:O,release(){O(),W.frame.value=null}}}function V0($,J,K){let[Q,I,X,G]=N0.bounds,Y=360,D=J.getAzimuthalAngle(),W=J.getPolarAngle(),B=Math.sin(D),H=Math.cos(D),N=Math.max(0.1,Math.cos(W)),U=Math.sin(W)/N,M=($.right-$.left)/($.top-$.bottom),O=M*Math.abs(H)+Math.abs(B)/N,A=M*Math.abs(B)+Math.abs(H)/N,z=Math.min((X-Q-720)/O,(G-I-720)/A),P=Math.min(($.top-$.bottom)/$.zoom,z),V=J.target,C=(x,f,s)=>Math.max(f,Math.min(s,x));V.y=C(V.y,-10,100);let E=P*O/2,q=P*A/2,S=V.y*U*B,t=V.y*U*H;V.x=C(V.x,Math.max(K[0],Q+360+E+S),Math.min(K[2],X-360-E+S)),V.z=C(V.z,Math.max(K[1],I+360+q+t),Math.min(K[3],G-360-q+t));let e=P*0.65*U+500,T=Math.max(3600,e+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(T).add(V);let w=($.top-$.bottom)/P,k=T+e+400;if(Math.abs($.zoom-w)>0.0000000001||Math.abs($.far-k)>0.001)$.zoom=w,$.far=k,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as j1 from"three";function D0($){let J=new j1.OrthographicCamera,K=new j1.Matrix4,Q=new j1.Matrix4,I=new j1.Vector2,X=new j1.Vector4,G={texture:null,crop:X,drawn:!1},Y=new Map,D=null,W="",B=!1;function H(N){K.copy(Q).multiply(N.matrixWorld).multiply(N.projectionMatrixInverse);let U=K.elements;X.set(U[0],U[5],(1+U[12]-U[0])/2,(1+U[13]-U[5])/2)}return{invalidate(){B=!1},release(){for(let N of Y.values())N.dispose();Y.clear(),D=null,W="",G.texture=null,B=!1},capture(N,U,M=1,O=4){if(N.updateMatrixWorld(),$.getDrawingBufferSize(I),M<1)I.set(Math.max(1,Math.round(I.x*M)),Math.max(1,Math.round(I.y*M)));O=Math.min(O,$.capabilities.maxSamples);let A=M+"/"+O;if(A!==W)W=A,B=!1,D=Y.get(W)||null;G.drawn=!1;let z=0.87,P=I.x+2*Math.ceil(I.x*(1/z-1)/2),V=I.y+2*Math.ceil(I.y*(1/z-1)/2);if(!D){D=new j1.WebGLRenderTarget(P,V,{minFilter:j1.LinearFilter,magFilter:j1.LinearFilter,generateMipmaps:!1,samples:O}),Y.set(W,D);for(let[C,E]of Y)if(Y.size>2&&E!==D)E.dispose(),Y.delete(C)}else if(D.width!==P||D.height!==V)D.setSize(P,V),B=!1;if(B)H(N);if(!B||J.quaternion.angleTo(N.quaternion)>0.000001||Math.abs(Math.log(X.x/z))>0.065||X.z<0||X.w<0||X.x+X.z>1||X.y+X.w>1){J.copy(N),J.left*=P/I.x,J.right*=P/I.x,J.top*=V/I.y,J.bottom*=V/I.y,J.updateProjectionMatrix(),J.updateMatrixWorld(),Q.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse);let C=$.getRenderTarget();$.setRenderTarget(D);try{U(J)}finally{$.setRenderTarget(C)}B=!0,G.drawn=!0,H(N)}return G.texture=D.texture,G}}}import*as W1 from"three";import*as U0 from"three";function a1($,J){let K=globalThis.campusEarly,Q=K?.get($);if(Q)return K.delete($),Q;return fetch($,J)}function a8(){let $;return{promise:new Promise((K)=>{$=K}),open:$}}var M0=a8(),G0=a8(),I0=a8(),t8=M0.promise,X8=G0.promise,y7=I0.promise;function F0(){G0.open()}var _0=a8(),v8=_0.promise.then(()=>N8());function O0(){_0.open()}function P0(){M0.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function A0(){I0.open()}var N8=()=>y7.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)}));async function h7($,J=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...J&&{imageOrientation:"flipY"}})}catch{}let K=URL.createObjectURL($);try{let Q=new Image;return Q.src=K,await Q.decode(),Q}finally{URL.revokeObjectURL(K)}}async function L1($,{priority:J,cache:K,flipY:Q=!1}={}){let I={...J&&{priority:J},...K&&{cache:K}},X=await(J||K?fetch($,I):a1($));if(!X.ok)throw Error($+" "+X.status);let G=await h7(await X.blob(),Q),Y=new U0.Texture(G);return Y.flipY=Q&&!(globalThis.ImageBitmap&&G instanceof ImageBitmap),Y.needsUpdate=!0,Y}import*as q1 from"three";function e8($,J,K,Q){let I=K.reduce((M,O)=>M+O.position.length/3,0),X=Object.fromEntries(Object.entries(Q).map(([M,O])=>[M,new Float32Array(I*O)])),G=Object.fromEntries(Object.entries(X).map(([M,O])=>[M,new q1.BufferAttribute(O,Q[M])])),Y=()=>{let M=new q1.BufferGeometry;for(let[O,A]of Object.entries(G))M.setAttribute(O,A);return M},D=[],W=X.position,B=new q1.Vector3,H=0;for(let M of K){let O=M.position.length/3;for(let[V,C]of Object.entries(X))C.set(M[V],H*Q[V]);let A=Y();A.setDrawRange(H,O);let z=A.boundingBox=new q1.Box3;for(let V=H;V<H+O;V++)z.expandByPoint(B.fromArray(W,V*3));A.boundingSphere=z.getBoundingSphere(new q1.Sphere);let P=new q1.Mesh(A,J);$.add(P),D.push(P),H+=O}let N=Y();N.boundingBox=D.reduce((M,O)=>M.union(O.geometry.boundingBox),new q1.Box3),N.boundingSphere=N.boundingBox.getBoundingSphere(new q1.Sphere);let U=new q1.Mesh(N,J);return U.visible=!1,$.add(U),{setWide(M){if(U.visible===M)return;U.visible=M;for(let O of D)O.visible=!M}}}var E0="art/tsinghua/";async function y8($){return H1(E0+$+".json",{options:{cache:"no-cache"},fetcher:a1})}async function L0(){await X8;let[$,J,K]=await Promise.all([H1(E0+"street-mesh.bin.gz",{read:"blob"}),y8("field-lines"),y8("oneway")]),Q=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(Q.length%7)throw Error("Incomplete regional pavement mesh");return{packed:Q,lines:J,directions:K}}function R0($,J,K,Q){let I=new W1.Group,X=new Map,G=null,Y=!1,D=()=>new W1.BufferGeometry().setAttribute("position",new W1.Float32BufferAttribute([],3)),W=new W1.Mesh(D(),new W1.MeshBasicMaterial({color:14737102,side:W1.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1})),B=new W1.Mesh(D(),new W1.MeshBasicMaterial({color:16772013,side:W1.DoubleSide}));B.visible=!1,I.add(B),$.add(I,W),Promise.all([K,N8()]).then(([N])=>H(N)).catch((N)=>console.error("Regional streets",N));function H({packed:N,lines:U,directions:M}){let O=new W1.ShaderMaterial({uniforms:J.thematic,side:W1.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${F1}
      varying float kind;varying vec3 p;uniform bool waterMask;
      void main(){float near=groundNear();vec3 c=mix(vec3(.48,.49,.46),vec3(.42,.43,.41),near);
        // Paths and plazas: granite grey slabs (lit ≈ #A29E96), steps a shade darker.
        float px=max(length(dFdx(p.xz)),length(dFdy(p.xz)));
        if(kind==2.)c=near>0.?mix(vec3(.69,.66,.59),slabDetail(vec3(.595,.59,.57),p.xz,vec2(.60,.30),.012,px,.5),near):vec3(.69,.66,.59);
        if(kind==3.)c=mix(vec3(.62,.60,.54),vec3(.50,.49,.47),near);
        if(kind==4.)c=vec3(.45,.46,.44);if(kind==5.)c=vec3(.69,.68,.60);
        if(kind==6.)c=vec3(.89,.88,.81);if(kind==7.)c=vec3(.83,.75,.51);
        vec3 city=citySample(p);if(envPhysical>.5)c=mix(campusInk(city,true),c,smoothstep(.05,.98,city.g));
        gl_FragColor=vec4(sceneLight(c,p,vec3(0.,1.,0.),.42,.82,1.),waterMask?.97:1.);}`});for(let P=0;P<N.length;P+=7){let V=N[P+6],C=Math.floor(N[P]/24000)+","+Math.floor(N[P+1]/24000);if(!X.has(C))X.set(C,{pos:[],kind:[]});let E=X.get(C);for(let q=0;q<3;q++){let S=N[P+q*2]/100,t=N[P+q*2+1]/100,e=V===1?0.19:V===2?0.11:V===3?0.13:0.23+(V-4)*0.035;E.pos.push(S,J.height(S,t)+e,t),E.kind.push(V)}}if(X.size)G=e8(I,O,[...X.values()].map((P)=>({position:P.pos,roadType:P.kind})),{position:3,roadType:1}),G.setWide(Y);let A=[];for(let P of U)for(let V=1;V<P.length;V++){let T=function(w,k){let x=C[0]+(E[0]-C[0])*w+S*k,f=C[1]+(E[1]-C[1])*w+t*k;return[x,J.height(x,f)+0.06,f]},C=P[V-1],E=P[V],q=Math.hypot(E[0]-C[0],E[1]-C[1]);if(q<0.01)continue;let S=(E[1]-C[1])*0.09/q,t=(C[0]-E[0])*0.09/q,e=Math.ceil(q/3);for(let w=0;w<e;w++){let k=w/e,x=(w+1)/e;for(let f of[T(k,-1),T(x,-1),T(x,1),T(k,-1),T(x,1),T(k,1)])A.push(...f)}}W.geometry.dispose(),W.geometry=new W1.BufferGeometry,W.geometry.setAttribute("position",new W1.Float32BufferAttribute(A,3));let z=[];for(let[P,V,C,E]of M)for(let[q,S]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let t=P+q*C-S*E,e=V+q*E+S*C;z.push(t,J.height(t,e)+0.53,e)}B.geometry.dispose(),B.geometry=new W1.BufferGeometry,B.geometry.setAttribute("position",new W1.Float32BufferAttribute(z,3)),Q()}return{roads:I,sports:W,guide:B,setWide(N){Y=N,G?.setWide(N)}}}import*as f2 from"three";function u7($,J,K,Q,I){let X=document.createElement("canvas");X.width=X.height=$*2;let G=X.getContext("2d");if(!G)return"none";G.scale(2,2),G.lineCap="round";let Y=K==="rain"||K==="mixed"||K==="hail",D=Y?J?14800:10500:J?22500:16500,W=Math.round($*$*Q/D),B=Math.ceil(Math.sqrt(W)),H=Math.ceil(W/B);for(let N=0;N<W;N++){let U=(N%B+0.09+Math.random()*0.82)*$/B,M=(Math.floor(N/B)+0.12+Math.random()*0.7)*$/H,O=0.65+Math.random()*0.35;if(G.globalAlpha=O,G.beginPath(),K==="rain"||Y&&N%3!==0){let A=(J?8:4)*O;G.moveTo(U,M),G.lineTo(U+A*0.16,M+A),G.lineWidth=J?1:0.75,G.strokeStyle=J?"#e4eff870":I?"#b7d2e748":"#c2d6e05a",G.stroke()}else G.arc(U,M,(K==="grains"||K==="hail"?1.1:J?1.9:1.25)*O,0,2*Math.PI),G.fillStyle=J?"#fffef0ec":"#dfecf5bb",G.fill()}return"url("+X.toDataURL()+")"}function C0($,J){let K=$.querySelector(".sky-wash"),Q=matchMedia("(prefers-reduced-motion: reduce)"),I=new Map,X="clear",G=!1,Y=!1,D=!0;function W(){let{particles:B,rain:H,snow:N}=V8[X],U=D&&!G&&!document.hidden&&!Q.matches&&B&&$.isConnected;if(U){let M=X+(Y?"-night":"");if(J.dataset.tile!==M){if(!I.has(M))I.set(M,[331,463].map((z,P)=>u7(z,P===1,B,0.45+3.6*Math.max(H*H,N*N),Y)));let[O,A]=I.get(M);J.style.setProperty("--far-particles",O),J.style.setProperty("--near-particles",A),J.dataset.tile=M,J.dataset.weather=["rain","hail"].includes(B)?"rain":"snow",J.dataset.heavy=String(N>0.8)}}J.hidden=!U}return document.addEventListener("visibilitychange",W),Q.addEventListener("change",W),{update(B,H,N,U){X=B,Y=H<0.35,D=U,K.hidden=!U;let M=V8[B],O=M.cloud>0.3||M.haze>0.7||M.snow>0.15||M.rain>0.25;K.dataset.tone=Y?"night":N<-1.5&&!O?"blue":N<8&&!O?"dusk":M.snow>0.15?"snow":M.haze>0.7?"fog":M.rain>0.25?"rain":M.cloud>0.3?"cloud":"clear",W()},suspend(){G=!0,W()},resume(){G=!1,W()}}}var R1=f2.MathUtils.smoothstep,p7={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},m7=new f2.Vector3;function T0($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let J=Date.parse($+"T12:00:00Z");return Number.isFinite(J)&&new Date(J).toISOString().slice(0,10)===$}function q0($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var L8=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function c7($){let J=O3($),{alt:K}=$,Q=1+0.6*(1-R1(K,2,12))*(1-R1(-K,1.5,7));if(Q>1){for(let N of["sky","ground"])J[N]=J[N].map((U)=>U*Q);J.beam=J.beam.map((N)=>N*(1+(Q-1)*0.5))}let I=R1(K,3,14);if(I<=0)return J;let X=O3({...$,alt:Math.max(K,55),daylight:1}),G=L8(J.beam),Y=L8(X.beam);if(G>0.0001&&Y>0.0001)J.beam=J.beam.map((N,U)=>N+(X.beam[U]*G/Y-N)*0.85*I);let D=(N)=>L8(N.beam)*Math.max(0,Math.sin(K*Math.PI/180))+L8(N.sky),W=Math.max(0,Math.sin(55*Math.PI/180)),B=L8(X.beam)*W+L8(X.sky),H=1+(Math.min(1.25,Math.max(1,Math.sqrt(B/Math.max(0.05,D(J)))))-1)*I;for(let N of["beam","sky","ground"])J[N]=J[N].map((U)=>U*H);return J}function j0($,J,K,Q,I,X,G,Y,D){let W=C0(Y("view"),Y("precipitation")),B=h8(),H=B.date,N=B.minutes,U="clear",M=!0,O=!0,A=!0,z=null,P,V=null,C=0,E=!0,q=0,S=null,t=!1,e="campus-weather-beijing-v2";try{let d=JSON.parse(localStorage.getItem(e));if(d)S=A3(d)}catch{}let T=39.992,w=116.304,k="",x,f,s="",J2=-1,Y2=new f2.Color,C2=new f2.Color(5269121),_=new f2.Color(15197654),F=new f2.Color(11197178),j=new f2.Color(14411241),b=new f2.Color(13547952),v=()=>Math.min(r2().shadowSize,J.capabilities.maxTextureSize),c=v(),p=new f2.WebGLRenderTarget(c,c,{minFilter:f2.NearestFilter,magFilter:f2.NearestFilter,generateMipmaps:!1}),h=new f2.OrthographicCamera;h.layers.set(2);let Q2=new f2.MeshDepthMaterial({depthPacking:f2.RGBADepthPacking,side:f2.DoubleSide}),X2=W0(J,R2,Q2);_1(()=>{A=!0,X()});let U2=new f2.Color(16777215),u=new f2.Vector3(760,0,-900),I2=new f2.DataTexture(new Uint8Array([255,255,255,255]),1,1);I2.needsUpdate=!0;let g2=Y("view").querySelector(".sky-wash"),q2,V2=[],a=[],S2="",n2,l2=new f2.Vector3;for(let d of[Q.bounds[0],Q.bounds[2]])for(let K2 of[Q.bounds[1],Q.bounds[3]])for(let h2 of[-20,150])V2.push(new f2.Vector3(d,h2,K2));R2.envShadow.value=p.texture,R2.envMapSize.value=c,_1(()=>{let d=v();if(d===p.width)return;p.setSize(d,d),R2.envMapSize.value=d,A=!0,X()});let J1=null;function B1(){J1??=X8.then(()=>L1("art/environment/lamps.webp")).then((d)=>{d.format=f2.RedFormat,R2.envLampMap.value=d,X()},(d)=>{J1=null,console.warn("Lamp map",d)})}let[t2,L,m,y]=Q.bounds;R2.envLampBounds.value.set(t2,L,m-t2,y-L);let n=new f2.BufferGeometry;n.setAttribute("position",new f2.Float32BufferAttribute(Q.lamps.flatMap(([d,K2])=>[d,I(d,K2)+5.2,K2]),3));let $2=new f2.Points(n,new f2.ShaderMaterial({uniforms:R2,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.5+projectionMatrix[1][1]*220.,2.5,9.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.72,.44),vec3(1.,.94,.79),core),envDark*(1.-.72*smoothstep(350.,1800.,envSpan))*(.70*core+.26*glow));}"}));$.add($2);function Z2(){f=P3(H,N,T,w);let d=H+" "+T.toFixed(3)+" "+w.toFixed(3);if(d!==k)k=d,x=S0(H,T,w),Y("env-transit").textContent="太阳正午 "+D8(x[2])+"　高度 "+P3(H,x[2],T,w).apparent.toFixed(1)+"°";let K2=f.apparent,h2=R1(K2,-8,5),L2=1-R1(K2,1,29),c2=V8[U],d2=V??c2.cloud,w2=c2.rain,i2=c2.snow,u2=c2.haze;if(z){let A2=R1(performance.now()-z.start,0,6000);if(d2=f2.MathUtils.lerp(z.from.x,d2,A2),w2=f2.MathUtils.lerp(z.from.y,w2,A2),i2=f2.MathUtils.lerp(z.from.z,i2,A2),u2=f2.MathUtils.lerp(z.from.w,u2,A2),clearTimeout(P),A2<1&&D()&&!document.hidden)P=setTimeout(Z2,450);else z=null}if(E&&Number.isFinite(S?.bearing)&&Number.isFinite(S.wind)){let A2=S.bearing*Math.PI/180;R2.envWind.value.set(-Math.sin(A2),Math.cos(A2),S.wind)}else R2.envWind.value.set(0.86,0.51,2.5);let n1=R1(K2,4,35),M1=(Date.parse(H+"T12:00Z")-Date.parse(H.slice(0,4)+"-01-01T12:00Z"))/86400000+1,k1=M1>=355||M1<=46;R2.envIce.value=Number(k1||!E&&U==="heavySnow");let D1=c7({alt:K2,cloud:d2,rain:w2,snow:i2,haze:u2,day:M1,twilight:h2,daylight:n1});R2.envSun.value.fromArray(f.direction),R2.envBeam.value.fromArray(D1.beam),R2.envSky.value.fromArray(D1.sky),R2.envGround.value.fromArray(D1.ground);let A1=R1(K2,-6,-1.5)*(1-R1(K2,2,9))*(1-d2*0.82)*(1-u2*0.6);if(R2.envSky.value.x+=0.045*A1,R2.envSky.value.y+=0.012*A1,R2.envDark.value=1-R1(K2,-6,-0.5),R2.envDark.value>0.01)B1();W.update(U,h2,K2,O),Y("view").parentElement.classList.toggle("night-ui",O&&K2<-1.5),R2.envWeather.value.set(d2,w2,i2,u2);let G1=(Date.parse(H+"T12:00Z")-Date.parse(H.slice(0,4)+"-01-01T12:00Z"))/86400000+1,b1=R1(G1,68,114)*(1-R1(G1,285,325)),R=R1(G1,64,90)*(1-R1(G1,99,135)),i=R1(G1,245,295)*(1-R1(G1,306,331));R2.envPhenology.value.set(b1,R,i,1-b1),K.season(b1,G1),Y2.copy(C2).lerp(F,h2).lerp(b,A1*0.53).lerp(j,d2*0.8*h2),$.background=O?Y2:_,R2.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),$2.visible=O&&R2.envDark.value>0.04,Y("env-date-value").textContent=H,Y("env-time-value").textContent=D8(N),Y("env-date").value=H,Y("env-time").value=D8(N),Y("env-slider").value=N,Y("env-weather").value=E?"auto":U,Y("env-slider").style.setProperty("--progress",N/1439*100+"%"),Y("env-live").setAttribute("aria-pressed",String(M)),Y("env-sun").textContent="太阳高度 "+f.apparent.toFixed(1)+"°　方位 "+f.azimuth.toFixed(1)+"°",Y("env-events").textContent="日出 "+D8(x[0])+"　日落 "+D8(x[1]),Y("env-shadow-length").textContent=K2>0?"平地上 10 米立杆影长约 "+(10/Math.tan(K2*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let l=O?Math.min(1,0.6+0.4*h2):1;if(J2!==l)J2=l,$.traverse((A2)=>{if(A2.material?.isMeshBasicMaterial)A2.material.userData.dayColor??=A2.material.color.clone(),A2.material.color.copy(A2.material.userData.dayColor).multiplyScalar(l**2)});let D2=[H,N,Math.round(w*10),Math.round(T*10),b1,O].join("/");A=A||D2!==s,s=D2,X()}function W2(){let d=O&&f.apparent>0;R2.envShadowOn.value=d?1:0;let K2=O&&r2().ambientOcclusion&&a.length>0;if(!K2)R2.envAO.value=0;if(!A||!d&&!K2)return;if(A=!1,K2)X2.render($,a,1024),R2.envAO.value=1;if(!d)return;l2.copy(R2.envSun.value),h.position.copy(u).addScaledVector(R2.envSun.value,6200),h.lookAt(u),h.updateMatrixWorld();let h2=new f2.Box3().setFromPoints((a.length?a:V2).map((i2)=>i2.clone().applyMatrix4(h.matrixWorldInverse)));Object.assign(h,{left:h2.min.x-2,right:h2.max.x+2,top:h2.max.y+2,bottom:h2.min.y-2,near:Math.max(0.1,-h2.max.z-5),far:-h2.min.z+5}),h.updateProjectionMatrix(),R2.envShadowMatrix.value.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse),R2.envShadowTexel.value=(h.right-h.left)/p.width;let{background:L2,overrideMaterial:c2}=$,d2=J.getRenderTarget();$.background=U2,$.overrideMaterial=Q2;let w2=K.group;if(w2)w2.visible=!1;if(J.setRenderTarget(p),J.render($,h),w2)w2.visible=!0;$.overrideMaterial=c2,R2.envShadow.value=I2,K.renderShadow?.(J,$,h),R2.envShadow.value=p.texture,J.setRenderTarget(d2),$.background=L2}function N2(){clearTimeout(P),z=null,C++,t=!1,V=null,Y("env-report").replaceChildren(),Y("weather-details").hidden=!0}function E2(){M=!1,Z2(),G()}Y("env-date").onchange=(d)=>{if(T0(d.target.value))H=d.target.value;E2()},Y("env-time").onchange=(d)=>{let K2=q0(d.target.value);if(K2!==null)N=K2;E2()},Y("env-slider").oninput=(d)=>{N=Number(d.target.value),E2()},Y("env-weather").onchange=(d)=>{if(N2(),E=d.target.value==="auto",E)q=0,F2();else U=d.target.value;Z2(),G()},Y("env-presets").onchange=(d)=>{if(d.target.value)H=H.slice(0,4)+"-"+p7[d.target.value],d.target.value="",E2()},Y("env-live").onclick=()=>{if(M=!M,M)({date:H,minutes:N}=h8());Z2(),G()},Y("env-noon").onclick=()=>{N=x[2],E2()},Y("env-night").onclick=()=>{N=1260,E2()};function H2(d=""){let K2=Y("env-report");if(!S){K2.textContent=d;return}U=S.key,V=S.cloud,Y("weather-readings").replaceChildren(...S.measurements.flatMap(([c2,d2,w2])=>{let i2=document.createElement("dt"),u2=document.createElement("dd");return i2.textContent=c2,u2.textContent=d2+w2,[i2,u2]})),Y("weather-details").hidden=!1;let L2=document.createElement("a");L2.href="https://open-meteo.com/en/docs",L2.target="_blank",L2.rel="noreferrer",L2.textContent="Open-Meteo",K2.replaceChildren(L2," · 校园网格 "+S.time.replace("T"," ")+" · "+S.label+" · "+S.temperature+" °C"+(d?" · "+d:""))}async function F2(){if(!E||!D()||document.hidden||t||Date.now()<q)return;t=!0;let d=++C;H2(S?"更新中":"正在读取校园网格天气…");try{let K2=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),h2=await fetch("https://api.open-meteo.com/v1/forecast?"+K2,{signal:AbortSignal.timeout(9000)});if(!h2.ok)throw Error("weather");let{current:L2}=await h2.json();if(d!==C)return;let c2=A3(L2);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(c2.key!==U||Math.abs(c2.cloud-(V??V8[U].cloud))>0.03))z={from:R2.envWeather.value.clone(),start:performance.now()};S=c2;try{localStorage.setItem(e,JSON.stringify(L2))}catch{}q=Date.now()+900000,H2(),Z2()}catch{if(d!==C)return;q=Date.now()+120000,H2(S?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(d===C)t=!1}}Y("env-grid").onclick=()=>{N2(),E=!0,q=0,F2(),Z2(),G()};let _2=Y("env-button"),G2=Y("env-panel");function P2(d){J3(G2,_2,d)}_2.onclick=()=>P2(_2.getAttribute("aria-expanded")!=="true"),_2.addEventListener("keydown",(d)=>{if(d.key==="Escape")P2(!1)}),Y("view").parentElement.addEventListener("pointerdown",(d)=>{if(!G2.hidden&&!G2.contains(d.target)&&!_2.contains(d.target)&&!($3()&&d.target.closest("#orbit-canvas,#pins"))&&!d.target.closest(".zoom,.orientation"))P2(!1)}),G2.addEventListener("keydown",(d)=>{if(d.key==="Escape")P2(!1),_2.focus()});let T2=()=>{if(!D()||document.hidden)return;if(F2(),!M)return;let d=h8();if(d.date!==H||d.minutes!==N)({date:H,minutes:N}=d),Z2()};return setInterval(T2,1e4),document.addEventListener("visibilitychange",T2),Z2(),{renderShadow:W2,suspend(){W.suspend(),clearTimeout(P),z=null},resume(){W.resume()},invalidate(){A=!0,J2=-1,Z2()},focus(d,K2){if(g2.dataset.tone==="dusk"){let D1=Math.atan2(K2.position.x-d.x,K2.position.z-d.z),A1=Math.cos(D1)*R2.envSun.value.x-Math.sin(D1)*R2.envSun.value.z,G1=Math.round(50+A1*64);if(G1!==q2)q2=G1,g2.style.setProperty("--sun-side",G1+"%")}let h2=(K2.right-K2.left)/K2.zoom,L2=(K2.top-K2.bottom)/K2.zoom;R2.envSpan.value=L2;let c2=1/Math.max(0.33,(K2.position.y-d.y)/K2.position.distanceTo(d)),d2=Math.max(h2,L2*c2)+Math.min(1100,150/Math.max(0.07,R2.envSun.value.y)),w2=[320,640,1280].find((D1)=>D1>=d2),i2=w2?Math.round(d.x/(w2*0.75))*w2*0.75:0,u2=w2?Math.round(d.z/(w2*0.75))*w2*0.75:0,n1=[w2,i2,u2].join("/");if(n1!==S2){if(S2=n1,A=!0,a.length=0,w2)for(let D1 of[-w2,w2])for(let A1 of[-w2,w2])for(let G1 of[-20,150])a.push(new f2.Vector3(i2+D1,G1,u2+A1))}R2.envFocus.value.copy(d),R2.envEye.value.copy(m7.subVectors(d,K2.position).normalize());let M1=39.992-d.z/111034.48,k1=116.304+d.x/85403.82;if(Math.max(Math.abs(M1-T),Math.abs(k1-w))>=0.0001)T=M1,w=k1,Z2(),clearTimeout(n2),n2=setTimeout(()=>{if(O&&f.apparent>0&&l2.angleTo(R2.envSun.value)>0.0004)A=!0,X()},180)},physical(d){O=d,R2.envPhysical.value=Number(d),A=!0,Z2()},write(d){if(!M)d.set("date",H),d.set("time",D8(N));if(!E)d.set("weather",U);if(!E&&V!==null)d.set("cloud",V)},restore(d){let K2=E;N2();let h2=Number(d.get("cloud"));if(d.has("cloud")&&Number.isFinite(h2)&&h2>=0&&h2<=1)V=h2;let L2=q0(d.get("time")),c2=T0(d.get("date"))?d.get("date"):null;if(M=L2===null&&!c2,{date:H,minutes:N}=h8(),c2)H=c2;if(L2!==null)N=L2;if(E=!Object.hasOwn(V8,d.get("weather")),U=E?S?.key||"clear":d.get("weather"),E){if(V=S?.cloud??null,!K2)q=0;H2(S?"":Date.now()<q?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),F2()}Z2()}}}import*as x2 from"three";import*as E3 from"three";var z0=new Map;function Z3($){let J=z0.get($);if(!J||J.retryAt&&Date.now()>=J.retryAt)J={retryAt:0},J.promise=L1("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((K)=>{return K.anisotropy=8,K}).catch((K)=>{throw J.retryAt=Date.now()+30000,K}),z0.set($,J);return J.promise}var L3={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function k0(){R2.envTier.value=r2().surfaceDetail?l1.indexOf(o2.tier):0}k0();_1(k0);function w0($=r2()){let J=$.textureSize>=1024;return{albedo:J?"materials-1k":"materials-preview",normal:J?"materials-normal-1k":null}}var d7=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],l7=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],g0={materialInfo:{value:d7.map(($)=>new E3.Vector4(...$))},materialMean:{value:l7.map(($)=>new E3.Vector4(...$))}},x0=`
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
`;import*as p2 from"three";async function R3($="art/3d/"){let J=(F,j)=>H1($+F,{read:j,fetcher:a1}),K=new p2.TextureLoader,[Q,I,X,G,Y,D,W]=await Promise.all([J("geography.json","json"),J("terrain.dat","arrayBuffer"),...["geography.webp","sinolc.webp","water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((F)=>m1((j)=>L1($+F,j?{cache:"reload"}:void 0)))]),B=new p2.DataTexture(new Uint8Array([0,0,0,255]),1,1);B.needsUpdate=!0;let H=()=>{},N=new Set;function U(F,j,b=!1){if(N.has(F))return;N.add(F),K.load($+j,(v)=>{if(v.flipY=!1,v.generateMipmaps=!1,v.minFilter=p2.NearestFilter,v.magFilter=p2.NearestFilter,b)v.format=p2.RedFormat;v.needsUpdate=!0,t[F].value=v,H()},void 0,()=>N.delete(F))}let M=new Int16Array(I);if(M.length!==Q.cols*Q.rows)throw Error("Terrain dimensions");let[O,A,z,P]=Q.bounds,V=Q.step;function C(F,j){let b=p2.MathUtils.clamp((F-O)/V,0,Q.cols-1.00001),v=p2.MathUtils.clamp((j-A)/V,0,Q.rows-1.00001),c=Math.floor(b),p=Math.floor(v),h=p*Q.cols+c,Q2=b-c,X2=v-p;if(Q2+X2<=1)return(M[h]+(M[h+1]-M[h])*Q2+(M[h+Q.cols]-M[h])*X2)/100;let U2=h+Q.cols+1;return(M[U2]+(M[U2-1]-M[U2])*(1-Q2)+(M[U2-Q.cols]-M[U2])*(1-X2))/100}let E=new Float32Array(M.length*3);for(let F=0;F<Q.rows;F++)for(let j=0;j<Q.cols;j++){let b=F*Q.cols+j;E[3*b]=O+V*j,E[3*b+1]=M[b]/100,E[3*b+2]=A+V*F}let q=new p2.BufferAttribute(E,3);for(let F of[G,Y,D,W])F.format=p2.RedFormat;for(let F of[X,G,Y,D,W])F.flipY=!1,F.generateMipmaps=!1,F.minFilter=p2.NearestFilter,F.magFilter=p2.NearestFilter,F.needsUpdate=!0;let S=!1,t={...R2,sportCover:{value:W},sportGrain:{value:B},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:B},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new p2.Vector3(1,1,1))},sceneClass:{value:D},sino:{value:G},evidence:{value:Y},compareWater:{value:!1},satellite:{value:B},baseline:{value:0},outlines:{value:!0},cover:{value:X},chm:{value:B},bounds:{value:new p2.Vector4(O,A,z-O,P-A)},base:{value:Q.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1}},e=new p2.ShaderMaterial({uniforms:t,defines:$==="art/tsinghua/"?{REGIONAL:1}:{},vertexShader:`
    uniform vec4 bounds;varying vec3 ground;varying vec2 mapUV;
    void main(){ground=position;mapUV=(position.xz-bounds.xy)/bounds.zw;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    ${F1}
    uniform float sportReady;uniform sampler2D sportCover,sportGrain;uniform vec4 bounds;uniform sampler2D cover,chm,satellite,sino,evidence,sceneClass;uniform bool compareWater;uniform float base,interval;uniform int baseline;uniform bool outlines;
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
          lawnScl=share>.5;
        }
      }
      if(g==4.)tint=vec3(.46,.58,.41);
      if(g==5.)tint=vec3(.55,.27,.21);
      if(g==6.)tint=vec3(.42,.56,.49);
      if(g==7.)tint=vec3(.60,.54,.44);
      if(green && g>0. && g<4.) tint=g==2.?vec3(.46,.56,.37):g==3.?vec3(.61,.67,.48):vec3(.65,.70,.49);
      // Map new vegetation only where independent land-cover products agree.
      if(green && g==0. && w==0. && r==0. && lawnScl){
        if(lc==2.)tint=vec3(.49,.59,.39);
        if(lc==3. || lc==4.)tint=vec3(.62,.70,.49);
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
        const vec3 colors[10]=vec3[10](vec3(124,82,62),vec3(72,94,122),vec3(68,96,64),
          vec3(82,98,80),vec3(116,78,66),vec3(64,88,112),vec3(126,98,100),
          vec3(150,137,110),vec3(74,128,138),vec3(176,164,136));
        if(sport>0 && sport<=10)tint=colors[sport-1]/255.;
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
    }`}),T=new p2.Group,w=72,k=[],x=new Uint32Array((Q.cols-1)*(Q.rows-1)*6),f=0,s=new p2.BufferAttribute(x,1);for(let F=0;F<Q.rows-1;F+=w)for(let j=0;j<Q.cols-1;j+=w){let b=Math.min(j+w,Q.cols-1),v=Math.min(F+w,Q.rows-1),c=f,p=1/0,h=-1/0;for(let U2=F;U2<=v;U2++)for(let u=j;u<=b;u++){let I2=U2*Q.cols+u;if(p=Math.min(p,M[I2]),h=Math.max(h,M[I2]),U2===v||u===b)continue;x[f++]=I2,x[f++]=I2+Q.cols,x[f++]=I2+1,x[f++]=I2+Q.cols,x[f++]=I2+Q.cols+1,x[f++]=I2+1}let Q2=new p2.BufferGeometry;Q2.setAttribute("position",q),Q2.setIndex(s),Q2.setDrawRange(c,f-c),Q2.boundingBox=new p2.Box3(new p2.Vector3(O+j*V,p/100,A+F*V),new p2.Vector3(O+b*V,h/100,A+v*V)),Q2.boundingSphere=Q2.boundingBox.getBoundingSphere(new p2.Sphere);let X2=new p2.Mesh(Q2,e);k.push(X2),T.add(X2)}let J2=new p2.BufferGeometry;J2.setAttribute("position",q),J2.setIndex(s),J2.boundingBox=k.reduce((F,j)=>F.union(j.geometry.boundingBox),new p2.Box3),J2.boundingSphere=J2.boundingBox.getBoundingSphere(new p2.Sphere);let Y2=new p2.Mesh(J2,e);Y2.visible=!1,T.add(Y2);let C2=new Map;function _(F){if(C2.has(F))return C2.get(F);let j=Math.ceil((Q.cols-1)/F),b=Math.ceil((Q.rows-1)/F),v=new Uint32Array(j*b*6),c=0;for(let h=0;h<Q.rows-1;h+=F)for(let Q2=0;Q2<Q.cols-1;Q2+=F){let X2=Math.min(Q2+F,Q.cols-1),U2=Math.min(h+F,Q.rows-1),u=h*Q.cols+Q2,I2=h*Q.cols+X2,g2=U2*Q.cols+Q2,q2=U2*Q.cols+X2;v[c++]=u,v[c++]=g2,v[c++]=I2,v[c++]=g2,v[c++]=q2,v[c++]=I2}let p=new p2.BufferAttribute(v.subarray(0,c),1);return C2.set(F,p),p}return{mesh:T,height:C,info:Q,thematic:t,merge(F,j=1){let b=j===!0?2:j||1,v=b>1?_(b):s;if(J2.index!==v)J2.setIndex(v);if(Y2.visible===F)return;Y2.visible=F;for(let c of k)c.visible=!F},detail(F,j,b){if(F>=0.16||t.sportReady.value||S)return;if(!Q.sportsBounds?.some(([v,c,p,h])=>j.x+b>=v&&j.x-b<=p&&j.z+b>=c&&j.z-b<=h))return;S=!0,Z3("athletics-grain").then((v)=>{t.sportGrain.value=v,t.sportReady.value=1,H()}).catch(()=>{}).finally(()=>{S=!1})},onChange(F){H=F},set(F,j){if(F==="baseline"&&j===1)U("satellite","sentinel-rgb.webp");if(F==="canopyHeights"&&j)U("chm","canopy.png",!0);if((F==="contours"||F==="districtView")&&j)U("districtTex","districts.png");t[F].value=j}}}import*as e2 from"three";function b0($,J){let{band:K,stroke:Q,crossing:I,polygon:X,guideArrow:G}=J;for(let Y of $){let A=function(P,V,C){if(!O.has(P))O.set(P,{type:V,points:[]});O.get(P).points.push(C)},z=function(P=new Set){for(let[V,C]of O)if(!P.has(V)){if(C.points.length>=2)Q(C.type,C.points);O.delete(V)}},D=Y.sections,W=Y.axis==="x",B=Y.name==="成府路",H=(P,V)=>W?[P,V]:[V,P],N=(P)=>Y.openings.some(([V,C])=>P>=V&&P<=C),U=(P,V,C)=>{let[E,q,S,t,e]=P;return H(E,V<0?q+(S-q)*C:t+(e-t)*C)};for(let P of Y.links){let V=P.kind==="footway",C=P.kind==="cycleway";J.link(P.points,V?2.2:C?3.3:P.kind==="service"?4.2:6,V?"#b9b2a2":C?"#93958d":"#777a76",V?2:1)}let M=(P,V)=>Y.shoulderOpenings[P].some(([C,E])=>V>=C&&V<=E),O=new Map;for(let P=0;P<D.length;P++){let e=function(T,w,k){t.add(T),A(T,w,k)},[V,C,E,q,S]=D[P];if(P){let[T,w,k,x,f]=D[P-1],s=(V+T)/2,J2=(Y2,C2,_,F,j,b,v)=>K(H(T,Y2),H(T,C2),H(V,_),H(V,F),j,b,v);J2(w,f,S,C,"#757775",0.09,1);{if(!N(s)&&(x-k>0.45||q-E>0.45))J2(k,x,q,E,B?"#b5b2a5":"#9caa82",0.115,B?2:1);if(!W&&!M(1,s)){let Y2=(C2)=>C2<135?1.15+0.8*Math.max(0,(C2+460)/595):2.1;J2(f,f+Y2(T),S+Y2(V),S,"#b8ad9c",0.074,2)}else if(B)for(let Y2 of[-1,1]){if(M(Y2<0?0:1,s))continue;let C2=Y2<0?w:f,_=Y2<0?C:S;J2(C2,C2+Y2*1.5,_+Y2*1.5,_,"#a4a58a",0.092,1),J2(C2+Y2*1.5,C2+Y2*4.7,_+Y2*4.7,_+Y2*1.5,"#999a93",0.087,1)}}}if(N(V)){z();continue}let t=new Set;if(q-E<0.45)e("center","opposing",H(V,(q+E)/2));for(let T of[-1,1]){let w=T<0?C:S;if(!M(T<0?0:1,V))e("edge"+T,"edge",H(V,w-T*0.28));if(Y.dividedRuns.some(([x,f,s])=>x===T&&V>=f&&V<=s)){let x=Y.dividedLanes;for(let f=1;f<x;f++)e(T+"lane"+f,"lane",U(D[P],T,f/x))}else if(W)e("cycle"+T,"edge",H(V,w-T*2.65));if(P%22===12){let x=(W?1:-1)*T;G(U(D[P],T,0.5),W?[x,0]:[0,x])}}z(t)}z();for(let P of Y.crossingStations){let V=D.findIndex((e)=>e[0]>=P);if(V<=0)continue;let C=D[V-1],E=D[V],q=(P-C[0])/(E[0]-C[0]),S=(e)=>C[e]+q*(E[e]-C[e]),t=S(3)-S(2)>1?[[S(1),S(2)],[S(3),S(4)]]:[[S(1),S(4)]];for(let[e,T]of t)I([H(P,e+0.25),H(P,T-0.25)],4);for(let e of[-1,1]){let T=(W?1:-1)*e,w=P-T*4.1,k=e<0?S(1):S(3),x=e<0?S(2):S(4);Q("stop",[H(w,k+0.25),H(w,x-0.25)])}}if(!W){let P=D.find((S)=>S[0]>=144),V=D.find((S)=>S[0]>=168),C=(P[2]+P[3])/2,E=(V[2]+V[3])/2,q=(S)=>H(P[0]+(V[0]-P[0])*S,C+(E-C)*S);for(let S=1;S<11;S++){let t=S/11,[e,T]=q(t),w=t*1.75;X([[e-w,T+0.85],[e+w,T-0.85],[e+w,T-0.55],[e-w,T+1.15]],"#e2decd",0.158)}}}}function f0($,J){let{stroke:K,polygon:Q,profile:I,atDistance:X,flat:G,quad:Y,beam:D}=J;for(let W of $.edges)K("seam",W);for(let W of $.observedEdges)K("curbJoint",W);for(let W of $.parking)Q(W.ring,"#96948b",0.074);for(let W of $.bikes)Q(W.ring,"#b2aa9b",0.074);for(let W of $.parking)for(let B of W.rows)K("parking",B);for(let W of $.bikes)for(let[B,H]of W.rows){let N=G(...B,0.73),U=G(...H,0.73);D(G(...B,0.07),N,0.052,"#827e72"),D(N,U,0.052,"#a29e92"),D(U,G(...H,0.07),0.052,"#827e72")}for(let W of $.stairs){let B=I(W.points,1.25),H=B.at(-1).d,N=W.count||Math.max(2,Math.round(H/0.43)),U=(A,z)=>[-1,1].map((P)=>G(A.x+P*A.nx*W.width/2,A.z+P*A.nz*W.width/2,z)),M=U(B[0],0.085),O;for(let A=1;A<=N;A++){let z=U(X(B,A*H/N),0.085),P=Math.max(...[...M,...z].map((C)=>C[1])),V=([C,,E],q)=>[C,q,E];if(Y(V(M[0],P),V(M[1],P),V(z[1],P),V(z[0],P),A%2?"#b1aa97":"#b9b19e"),O!==void 0)Y(V(M[0],O),V(M[1],O),V(M[1],P),V(M[0],P),"#948d7c");O=P,M=z}}for(let W of $.fixtures){let[B,H]=W.p;if(W.type==="bollard"){D(G(B,H,0.04),G(B,H,0.85),0.18,"#787971");continue}let[N,U]=W.dir,M=(O,A,z)=>G(B+O*N-A*U,H+O*U+A*N,z);if(D(M(-1.4,0,0),M(-1.4,0,2.4),0.08,"#827f73"),D(M(-1.4,0,1.8),M(-1.4,0,2.35),0.34,"#78968c"),W.bench)D(M(-0.8,0,0.48),M(0.8,0,0.48),0.31,"#928978");if(W.shelter){for(let O of[-1.6,1.6])D(M(O,0.5,0),M(O,0.5,2.35),0.09,"#83887f");Y(M(-2,-0.8,2.38),M(2,-0.8,2.38),M(2,0.8,2.48),M(-2,0.8,2.48),"#9caca6")}}}var K3={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function v0($,J,K=K3.crosswalk.depth,Q){let{bar:I,gap:X}=K3.crosswalk,G=$.at(-1).d,Y=Math.floor((G+X)/(I+X)),D=(G-(Y-1)*(I+X))/2,W=[];for(let B=0;B<Y;B++){let H=J($,D+B*(I+X)),[N,U]=Q||[H.nx,H.nz],M=K/(2*Math.hypot(N,U));W.push([[-1,1].map((O)=>[H.x+O*N*M,H.z+O*U*M]),I])}return W}var o7={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function C3({center:$,direction:J,length:K,movement:Q}){let I=Math.hypot(...J),X=J[0]/I,G=J[1]/I;return o7[Q].map(([Y,D])=>[$[0]+K*(D*X+Y*G),$[1]+K*(D*G-Y*X)])}var Y8="#eee9d9",X3="#c7c6b6",T3=new Map;function x1($){if(!T3.has($))T3.set($,[1,3,5].map((J)=>parseInt($.slice(J,J+2),16)/255));return T3.get($)}var y0="#6b6d6a",n7="#999791";async function h0(){let[$,J,K]=await Promise.all([H1("art/3d/surfaces.json"),H1("data/zhongguancun-avenue.json"),m1((X)=>L1("art/environment/city-preview.webp?v=16200",X?{cache:"reload"}:void 0))]);K.anisotropy=4,R2.envCityMap.value=K;let Q=(X)=>H1(X,{read:"blob"}).then((G)=>new Response(G.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),I=X8.then(()=>Promise.all([Q("art/3d/paving.bin.gz"),Q("art/3d/bridge-decks.bin.gz")])).then(([X,G])=>({packed:X,deckBuffer:G}));return{data:$,avenue:J,context:K,heavy:I}}function u0($,J,K,Q,{data:I,avenue:X,context:G,heavy:Y}){let{height:D}=J,W=new e2.Group,B=new e2.Group,H=new e2.Group,N=new Map;$.add(W,B),H.visible=!1,W.add(H);let[U,M,O,A]=r1,z=new e2.PlaneGeometry(O-U,A-M,180,150);z.rotateX(-Math.PI/2),z.translate((O+U)/2,0,(M+A)/2);let P=z.attributes.position;for(let x=0;x<P.count;x++)P.setY(x,Q(P.getX(x),P.getZ(x))-0.7);let V=new e2.ShaderMaterial({uniforms:J.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:`${F1}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        vec3 ink=sceneLight(cityInk(c,roads),p,vec3(0.,1.,0.),.35,.5,0.);
        gl_FragColor=vec4(mix(envHaze,ink,c.b),waterMask?.97:1.);}`}),C=new e2.Mesh(z,V);C.renderOrder=-2,$.add(C);let E=!1,q=0;function S(x){let f=r2().textureSize>=1024?6:3;if(E||x>f||Date.now()<q)return;E=!0,v8.then(()=>L1("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((s)=>{s.anisotropy=4,R2.envCityMap.value=s,G.dispose(),K()},()=>{E=!1,q=Date.now()+30000})}let t=[],e=!1,w={data:I,roads:W,sports:B,outer:C,guide:H,detail:S,setWide:(x)=>{e=x;for(let f of t)f.setWide(x)}};Promise.all([Y,N8()]).then(([x])=>k(x)).catch((x)=>console.error("Campus surfaces",x));function k({packed:x,deckBuffer:f}){function s(L,m,y,n,$2,Z2=0){let W2=L.id+":"+Math.floor(m[0]/175)+","+Math.floor(m[2]/175),N2=N.get(W2);if(!N2)N2={group:L,p:[],c:[],k:[]},N.set(W2,N2);N2.p.push(...m,...y,...n),N2.c.push(...$2,...$2,...$2),N2.k.push(Z2,Z2,Z2)}function J2(L,m,y){return[L,D(L,m)+y,m]}function Y2(L,m,y,n,$2,Z2,W2=0){s(L,m,y,n,Z2,W2),s(L,m,n,$2,Z2,W2)}let C2=new e2.ShaderMaterial({side:e2.DoubleSide,uniforms:J.thematic,vertexShader:`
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
    }`});function _(L,m=2.4){let y=[],n=0;for(let $2=1;$2<L.length;$2++){let[Z2,W2]=L[$2-1],[N2,E2]=L[$2],H2=N2-Z2,F2=E2-W2,_2=Math.hypot(H2,F2);if(_2<0.003)continue;let G2=Math.ceil(_2/m);for(let P2=0;P2<G2;P2++)y.push([Z2+H2*P2/G2,W2+F2*P2/G2,n+_2*P2/G2]);n+=_2}if(n)y.push([...L.at(-1),n]);return y.map(([$2,Z2,W2],N2)=>{let E2=y[Math.max(0,N2-1)],H2=y[Math.min(y.length-1,N2+1)],F2=H2[0]-E2[0],_2=H2[1]-E2[1],G2=Math.hypot(F2,_2)||1;return{x:$2,z:Z2,d:W2,nx:-_2/G2,nz:F2/G2}})}function F(L,m,y){let n=L.x+m*L.nx,$2=L.z+m*L.nz;return[n,y===null?D(n,$2):y,$2]}function j(L,m,y){let n={};for(let $2 of["x","z","nx","nz","d"])n[$2]=L[$2]+(m[$2]-L[$2])*y;return n}function b(L,m,y,n,$2,Z2,W2=0,N2=null){let E2=x1($2);for(let H2=1;H2<m.length;H2++){let F2=m[H2-1],_2=m[H2];if(_2.d<=F2.d)continue;for(let G2=F2.d;G2<_2.d-0.00001;){let P2=N2?N2[0]+N2[1]:1,T2=G2-Math.floor((G2+0.0000001)/P2)*P2,d=!N2||T2<N2[0]-0.0000001,K2=N2?Math.min(_2.d,G2-T2+(d?N2[0]:P2)):_2.d;if(d){let h2=j(F2,_2,(G2-F2.d)/(_2.d-F2.d)),L2=j(F2,_2,(K2-F2.d)/(_2.d-F2.d)),c2=[[h2,-1],[h2,1],[L2,1],[L2,-1]].map(([d2,w2])=>{let i2=F(d2,y+w2*n/2,null);return i2[1]+=Z2,i2});Y2(L,...c2,E2,W2)}G2=K2}}}function v(L,m,y,n,$2){let Z2=new e2.Vector3(...m),W2=new e2.Vector3(...y),N2=W2.clone().sub(Z2).normalize(),E2=new e2.Vector3().crossVectors(N2,Math.abs(N2.y)>0.9?new e2.Vector3(1,0,0):new e2.Vector3(0,1,0)).normalize().multiplyScalar(n/2),H2=new e2.Vector3().crossVectors(N2,E2).normalize().multiplyScalar(n/2),F2=(T2)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([d,K2])=>T2.clone().addScaledVector(E2,d).addScaledVector(H2,K2).toArray()),_2=F2(Z2),G2=F2(W2),P2=x1($2);for(let T2=0;T2<4;T2++)Y2(L,_2[T2],_2[(T2+1)%4],G2[(T2+1)%4],G2[T2],P2);Y2(L,...G2,P2)}let c=new DataView(x);for(let L=0;L<c.byteLength;L+=14){let m=c.getUint16(L+12,!0),y=[0,4,8].map((n)=>J2(c.getInt16(L+n,!0)/16,c.getInt16(L+n+2,!0)/16,0.032));s(W,...y,x1(m===1?y0:m===4?"#a09b90":n7),m)}let p=new DataView(f);for(let L=0;L<p.byteLength;L+=40){if(p.getUint8(L+39))continue;let m=[0,12,24].map((y)=>[0,4,8].map((n)=>p.getFloat32(L+y+n,!0)));s(W,...m,[36,37,38].map((y)=>p.getUint8(L+y)/255))}function h(L,m){let y=1;while(y<L.length-1&&L[y].d<m)y++;let n=L[y-1],$2=L[y];return j(n,$2,e2.MathUtils.clamp((m-n.d)/($2.d-n.d),0,1))}function Q2(L,m,y=0){let n=K3[L];b(W,m,y,n.width,n.color||Y8,n.lift??0.158,0,n.pattern)}function X2(L,m,y){for(let[n,$2]of v0(_(L,1),h,m,y))b(W,_(n,1),0,$2,"#dedbcc",0.162)}function U2(L,m,y){let n=e2.ShapeUtils.triangulateShape(L.map(([$2,Z2])=>new e2.Vector2($2,Z2)),[]);for(let $2 of n)s(W,...$2.map((Z2)=>J2(...L[Z2],y)),x1(m))}let u=X.sections,I2=(L)=>X.openings.some(([m,y])=>L>=m&&L<=y);function g2(L,m,y){return J2(L,m,y)}function q2(L,m){if(m<u[0][0]||m>u.at(-1)[0])return!1;let y=Math.min(u.length-1,Math.round((m-u[0][0])/2));return L>=u[y][1]-0.45&&L<=u[y][3]+0.45}function V2(L,m){let y=L.findIndex((W2)=>W2[0]>=m);if(y<=0)return y===0?L[0]:L.at(-1);let n=L[y-1],$2=L[y],Z2=(m-n[0])/($2[0]-n[0]);return n.map((W2,N2)=>W2+($2[N2]-W2)*Z2)}let a=X.junction.verges;for(let L=1;L<u.length;L++){let[m,y,,n]=u[L-1],[$2,Z2,,W2]=u[L];if(m<a[0][0]||$2>a.at(-1)[0]||I2((m+$2)/2))continue;let[,N2,E2]=V2(a,m),[,H2,F2]=V2(a,$2);for(let[_2,G2,P2,T2]of[[N2,y,Z2,H2],[n,E2,F2,W2]])Y2(W,J2(_2,m,0.052),J2(G2,m,0.052),J2(P2,$2,0.052),J2(T2,$2,0.052),x1("#9a958b"),2)}for(let L of X.sides){let m=_(L.points,1.7),y=L.kind==="footway",n=L.kind==="cycleway";b(W,m,0,y?2.45:n?3.1:4.4,y?"#9c968c":n?"#878883":y0,0.067,y?2:1)}for(let L=1;L<u.length;L++){let[m,y,n,$2]=u[L-1],[Z2,W2,N2,E2]=u[L],H2=(F2,_2,G2,P2,T2,d,K2)=>{let h2=Math.max(1,Math.ceil(Math.max(Math.abs(_2-F2),Math.abs(G2-P2))/2));for(let L2=0;L2<h2;L2++){let c2=L2/h2,d2=(L2+1)/h2;Y2(W,g2(F2+(_2-F2)*c2,m,T2),g2(F2+(_2-F2)*d2,m,T2),g2(P2+(G2-P2)*d2,Z2,T2),g2(P2+(G2-P2)*c2,Z2,T2),x1(d),K2)}};if(H2(y,n,N2,W2,0.09,"#767875",1),H2(n,$2,E2,N2,0.09,"#777975",1),!I2((m+Z2)/2))H2(n-0.22,n+0.22,N2+0.22,N2-0.22,0.16,"#c2baa1",0),H2(y-0.16,y+0.1,W2+0.1,W2-0.16,0.12,"#a8a596",0),H2($2-0.1,$2+0.16,E2+0.16,E2-0.1,0.12,"#a8a596",0);if(L%28===0&&!I2(m))for(let[F2,_2]of[[(y+n)/2,1],[(n+$2)/2,-1]]){let G2=(T2,d)=>J2(F2+d,m+_2*T2,0.18),P2=x1("#afd6d9");Y2(H,G2(-1.9,-0.18),G2(-1.9,0.18),G2(0.3,0.18),G2(0.3,-0.18),P2),s(H,G2(0.3,-0.72),G2(0.3,0.72),G2(2,0),P2)}}for(let L of X.markings)if(L.type==="crosswalk")X2(L.points,L.depth,L.axis);else if(L.type==="arrow")U2(C3(L),Y8,0.16);else Q2(L.type,_(L.points,1.4));let S2={profile:_,atDistance:h,flat:J2,crossing:X2,polygon:U2,link:(L,m,y,n)=>b(W,_(L,1.8),0,m,y,0.068,n),stroke:(L,m)=>Q2(L,_(m,1.4)),beam:(L,m,y,n)=>v(W,L,m,y,n),quad:(L,m,y,n,$2)=>Y2(W,L,m,y,n,x1($2)),band:(L,m,y,n,$2,Z2,W2)=>{let N2=Math.max(1,Math.ceil(Math.max(Math.hypot(m[0]-L[0],m[1]-L[1]),Math.hypot(y[0]-n[0],y[1]-n[1]))/2)),E2=(H2,F2,_2)=>J2(H2[0]+(F2[0]-H2[0])*_2/N2,H2[1]+(F2[1]-H2[1])*_2/N2,Z2);for(let H2=0;H2<N2;H2++)Y2(W,E2(L,m,H2),E2(L,m,H2+1),E2(n,y,H2+1),E2(n,y,H2),x1($2),W2)},guideArrow:(L,m)=>{let y=C3({center:L,direction:m,length:3.6,movement:"through"}),n=e2.ShapeUtils.triangulateShape(y.map(([$2,Z2])=>new e2.Vector2($2,Z2)),[]);for(let $2 of n)s(H,...$2.map((Z2)=>J2(...y[Z2],0.18)),x1("#afd6d9"))}};b0(I.citySections,S2),f0(I.campusStreets,S2);function n2(L,m){return I.citySections.some((y)=>{let[n,$2]=y.axis==="x"?[L,m]:[m,L];if(n<y.sections[0][0]||n>y.sections.at(-1)[0])return!1;let[,Z2,,,W2]=V2(y.sections,n);return $2>=Z2-1&&$2<=W2+1&&y.crossingStations.some((N2)=>Math.abs(N2-n)<9)})}for(let{p:L,axis:m,width:y}of I.crossings){let[n,$2]=L,[Z2,W2]=m,N2=-W2,E2=Z2;if(q2(n,$2)||n2(n,$2))continue;X2([[n-N2*y/2,$2-E2*y/2],[n+N2*y/2,$2+E2*y/2]],3.3)}for(let L of I.imagePaint.filter((m)=>!q2(...m.points[0])))b(W,_(L.points),0,L.width,L.color,0.121);for(let[,L]of I.curbs){let m=_(L,1);for(let y=1;y<m.length;y++){let n=m[y-1],$2=m[y];v(W,[n.x,D(n.x,n.z)+0.12,n.z],[$2.x,D($2.x,$2.z)+0.12,$2.z],0.145,"#bab6a6")}}let l2=[];for(let{p:L,axis:m,width:y}of I.signals){if(l2.some((H2)=>Math.hypot(H2[0]-L[0],H2[1]-L[1])<9))continue;l2.push(L);let[n,$2]=m,Z2=L[1]+n*(y/2+0.8),W2=L[0]-$2*(y/2+0.8);if(q2(...L)){let[,H2,,F2]=V2(u,Z2);W2=$2>0?H2-0.7:F2+0.7}let N2=D(W2,Z2);v(W,[W2,N2,Z2],[W2,N2+4.5,Z2],0.14,X3);let E2=[W2+$2*2.8,N2+4.35,Z2-n*2.8];v(W,[W2,N2+4.35,Z2],E2,0.13,X3),v(W,[E2[0],E2[1]-0.72,E2[2]],E2,0.3,"#404845");for(let H2=0;H2<3;H2++){let F2=[E2[0]-n*0.17,E2[1]-0.13-0.23*H2,E2[2]-$2*0.17];v(W,F2,[F2[0]-n*0.05,F2[1],F2[2]-$2*0.05],0.13,["#ad7465","#a79764","#688b75"][H2])}}let J1=new Map,B1=(L)=>L.join(",");for(let L of I.bridges.filter((m)=>m.part==="span")){let m=Math.max(...L.points.map(([y,n])=>D(y,n)))+5.15;for(let y of L.points)J1.set(B1(y),m)}for(let L of I.bridges){let m=L.part==="stairs",y=L.points,n=_(y,m?0.38:1.4);if(!n.length)continue;let $2=n.at(-1).d,Z2=J1.get(B1(y[0]))??D(...y[0])+5.15,W2=D(...y.at(-1))+0.1,N2=Math.max(1,Math.round((Z2-W2)/0.155)),E2=(F2)=>m?Z2+(W2-Z2)*Math.round(F2/$2*N2)/N2:Z2,H2=-10;for(let F2=0;F2<n.length;F2++){let _2=n[F2],G2=E2(_2.d);if(F2){let P2=n[F2-1],T2=E2(P2.d),d=x1("#aea99b"),K2=L.width/2,h2=F(P2,-K2,T2),L2=F(P2,K2,T2),c2=F(_2,K2,T2),d2=F(_2,-K2,T2);if(Y2(W,h2,L2,c2,d2,d),m&&T2!==G2)Y2(W,d2,c2,F(_2,K2,G2),F(_2,-K2,G2),x1("#877f70"));for(let w2 of[-1,1]){let i2=w2*K2;Y2(W,F(P2,i2,T2),F(_2,i2,T2),F(_2,i2,G2-0.38),F(P2,i2,T2-0.38),x1("#837d70"));for(let u2 of[0.52,1.08])v(W,F(P2,i2,T2+u2),F(_2,i2,G2+u2),0.078,X3)}}if(_2.d-H2>=2.05||F2===n.length-1){for(let P2 of[-1,1])v(W,F(_2,P2*L.width/2,G2),F(_2,P2*L.width/2,G2+1.08),0.086,X3);H2=_2.d}}if(!m)for(let F2 of[n[0],n.at(-1)])v(W,[F2.x,D(F2.x,F2.z),F2.z],[F2.x,Z2-0.38,F2.z],0.6,"#959184")}for(let[L,m]of I.sportsPaint)b(B,_(m,1.65),0,L,Y8,0.082);for(let[L,m,y,n]of I.goals){let $2=D((L[0]+m[0])/2,(L[1]+m[1])/2)+0.055,Z2=(W2,N2,E2=0)=>[W2[0]-y[0]*E2,$2+N2,W2[1]-y[1]*E2];for(let W2 of[L,m])v(B,Z2(W2,0),Z2(W2,n),0.1,Y8),v(B,Z2(W2,n),Z2(W2,n*0.77,1.1),0.07,Y8),v(B,Z2(W2,n*0.77,1.1),Z2(W2,0,1.5),0.07,Y8);v(B,Z2(L,n),Z2(m,n),0.1,Y8),v(B,Z2(L,n*0.77,1.1),Z2(m,n*0.77,1.1),0.07,Y8)}let t2=new Map;for(let L of N.values()){if(!t2.has(L.group))t2.set(L.group,[]);t2.get(L.group).push({position:L.p,tint:L.c,surface:L.k})}for(let[L,m]of t2)t.push(e8(L,C2,m,{position:3,tint:3,surface:1}));for(let L of t)L.setWide(e);N.clear(),K()}return w}import*as R8 from"three";function p0($,J,K,Q,I,X,G){let Y=window.CAMPUS,D=[],W=new R8.Vector3,B=null;function H(T){if(!G||T.button>0)return;B={id:T.currentTarget.dataset.id,x:T.clientX,y:T.clientY,pointer:T.pointerId},G.dispatchEvent(new PointerEvent("pointerdown",T)),T.preventDefault()}addEventListener("pointerup",(T)=>{if(!B||T.pointerId!==B.pointer)return;let{id:w,x:k,y:x}=B;if(B=null,w&&Math.hypot(T.clientX-k,T.clientY-x)<6)setTimeout(()=>I(w))},!0),addEventListener("pointercancel",()=>{B=null});let N=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function U(T){let w=J.get(T.id);if(w){let x=T.campus==="thu"&&T.point;return new R8.Vector3(x?x[0]:w.origin[0],w.bounds[4]+1.3,x?x[1]:w.origin[2])}let k=T.point;if(!k){let x=(T.x-Y.screenOrigin[0])/2.1213203436,f=(T.y-Y.screenOrigin[1])/1.0606601718;k=[(x+f)/2,(f-x)/2]}return new R8.Vector3(k[0],Q.height(...k)+0.5,k[1])}let M=new Map;for(let T of $.values()){let w=U(T);if(!Number.isFinite(w.x)||!Number.isFinite(w.z))continue;let k=N.indexOf(T.district);M.set(T.id,{id:T.id,name:T.name,pt:w,rank:K.has(T.id)||T.major?-1:k<0?6:k,known:!["未命名","待核","未核名","地图单体"].some((x)=>T.name.includes(x)),source:T.source,title:[T.name,...T.aliases||[]].join(" · ")})}let O=new Map,A=new Map,z=(T,w)=>Math.floor(T/30)+","+Math.floor(w/30);for(let T of M.values()){let w=z(T.pt.x,T.pt.z);if(!A.has(w))A.set(w,[]);A.get(w).push(T)}for(let T of M.values()){let w=Math.floor(T.pt.x/30),k=Math.floor(T.pt.z/30);for(let x=-1;x<=1;x++)for(let f=-1;f<=1;f++)for(let s of A.get(w+x+","+(k+f))||[]){if(s===T||T.name.length<2||s.name.length<2||!(T.name.includes(s.name)||s.name.includes(T.name)))continue;if((T.pt.x-s.pt.x)**2+(T.pt.z-s.pt.z)**2>900)continue;if(!O.has(T.id))O.set(T.id,[]);O.get(T.id).push(s.id)}}let P=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],V=[...M.values()].sort((T,w)=>T.rank-w.rank),C=P.map(([T,w])=>M.has(T)?{...M.get(T),name:w||M.get(T).name,priority:!0}:null).filter(Boolean),E=new Set(C.map((T)=>T.id)),q=V.filter((T)=>$.get(T.id)?.major&&!E.has(T.id)),S=Q.info.labels.map(([T,w,k])=>({pt:new R8.Vector3(T,k-Q.info.datum+0.12,w),n:k,name:k+" m"})),t=Q.info.laser.map(([T,w,k,x,f,s,J2])=>({pt:new R8.Vector3(T,Q.height(T,w)+0.3,w),name:k.toFixed(2)+" m · "+x,title:f+" · "+s+" · "+J2}));function e(T,w,k,x,f){let{clientWidth:s,clientHeight:J2}=w,Y2=f.density==="major",C2=[],_=new Set,F=new Set,j=0,b=s<600?12:28,v=s<600?42:55;function c(u,I2,g2=!1){if(!u)return;if(W.copy(u.pt),f.flat&&I2==="name")W.y=Q.height(W.x,W.z)+0.5;if(W.project(T),W.z<-1||W.z>1||Math.abs(W.x)>1||W.y<-1||!g2&&W.y>1)return;let q2=(W.x+1)*s/2,V2=g2?Math.max(40,(1-W.y)*J2/2):(1-W.y)*J2/2,a=(u.name.length*(I2==="name"||I2==="zone"?12:6.5)+16)/2;if(q2<a||q2>s-a||V2<23||V2>J2-8)return;if(!g2&&Y2&&I2==="name"&&(V2<Math.min(80,J2*0.16)||V2>J2-Math.min(95,J2*0.12)))return;if(!g2&&(_.has(u.name)||O.get(u.id)?.some((t2)=>F.has(t2))||C2.some(([t2,L,m])=>Math.abs(t2-q2)<m+a+(Y2?b:4)&&Math.abs(L-V2)<(Y2?v:25))))return;let S2=D[j];if(!S2)S2=document.createElement("button"),S2.type="button",S2.onpointerdown=H,S2.onclick=(t2)=>{if((!G||t2.detail===0)&&S2.dataset.id)I(S2.dataset.id)},D.push(S2),X.append(S2);if(j++,S2.hidden)S2.hidden=!1;let n2=I2==="name"?"marker"+(u.id===x?" selected":""):"height-label "+I2;if(S2.className!==n2)S2.className=n2;if(S2.textContent!==u.name)S2.textContent=u.name;let l2=u.title||u.name,J1=u.id||"",B1=I2==="name"?0:-1;if(S2.title!==l2)S2.title=l2;if(S2.dataset.id!==J1)S2.dataset.id=J1;if(S2.tabIndex!==B1)S2.tabIndex=B1;if(S2.style.translate=Math.round(q2)+"px "+Math.round(V2)+"px",C2.push([q2,V2,a]),I2==="name"){if(_.add(u.name),u.id)F.add(u.id)}}let p=f.density!=="none";if(p&&f.zones)for(let u of f.zones)c(u,"zone");if(p){let u=M.get(x),I2=u&&f.top?.(x);c(u&&I2>u.pt.y-1.3?{...u,pt:u.pt.clone().setY(I2+1.3)}:u,"name",!0)}if(f.laser)for(let u of t)c(u,"laser");if(f.contours){for(let u of S)if(u.n%f.interval===0)c(u,"contour")}let h=J.get(x)?.bounds||$.get(x)?.bounds,Q2=h?(u)=>u.x>h[0]-4&&u.x<h[3]+4&&u.z>h[2]-4&&u.z<h[5]+4:()=>!1,X2=V;if(f.density==="major"){for(let u of q)W.copy(u.pt).project(T),u.distance=W.x**2+W.y**2;X2=[...C,...q.sort((u,I2)=>u.distance-I2.distance)]}let U2=Math.max(4,Math.min(10,Math.round(s*J2/60000)+1));if(p)for(let u of X2){if(f.density==="major"&&_.size>=U2)break;if(!u.known||u.id===x||Q2(u.pt)||!u.priority&&(k>680&&u.rank>4||k>350&&u.rank>7))continue;c(u,"name")}for(let u=j;u<D.length;u++)if(!D[u].hidden)D[u].hidden=!0}return{render:e,anchor:U}}import{Controls as i7,MOUSE as T8,Quaternion as m0,Spherical as c0,TOUCH as C8,Vector2 as c1,Vector3 as o1,Plane as s7,Ray as r7,MathUtils as a7}from"three";var d0={type:"change"},S3={type:"start"},o0={type:"end"},Y3=new r7,l0=new s7,t7=Math.cos(70*a7.DEG2RAD),U1=new o1,z1=2*Math.PI,$1={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},q3=0.000001;class j3 extends i7{constructor($,J=null){super($,J);if(this.state=$1.NONE,this.enabled=!0,this.target=new o1,this.cursor=new o1,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:T8.ROTATE,MIDDLE:T8.DOLLY,RIGHT:T8.PAN},this.touches={ONE:C8.ROTATE,TWO:C8.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new o1,this._lastQuaternion=new m0,this._lastTargetPosition=new o1,this._quat=new m0().setFromUnitVectors($.up,new o1(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new c0,this._sphericalDelta=new c0,this._scale=1,this._panOffset=new o1,this._rotateStart=new c1,this._rotateEnd=new c1,this._rotateDelta=new c1,this._panStart=new c1,this._panEnd=new c1,this._panDelta=new c1,this._dollyStart=new c1,this._dollyEnd=new c1,this._dollyDelta=new c1,this._dollyDirection=new o1,this._mouse=new c1,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=$6.bind(this),this._onPointerDown=e7.bind(this),this._onPointerUp=J6.bind(this),this._onContextMenu=W6.bind(this),this._onMouseWheel=X6.bind(this),this._onKeyDown=Y6.bind(this),this._onTouchStart=Q6.bind(this),this._onTouchMove=B6.bind(this),this._onMouseDown=Z6.bind(this),this._onMouseMove=K6.bind(this),this._interceptControlDown=H6.bind(this),this._interceptControlUp=N6.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(d0),this.update(),this.state=$1.NONE}update($=null){let J=this.object.position;if(U1.copy(J).sub(this.target),U1.applyQuaternion(this._quat),this._spherical.setFromVector3(U1),this.autoRotate&&this.state===$1.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let K=this.minAzimuthAngle,Q=this.maxAzimuthAngle;if(isFinite(K)&&isFinite(Q)){if(K<-Math.PI)K+=z1;else if(K>Math.PI)K-=z1;if(Q<-Math.PI)Q+=z1;else if(Q>Math.PI)Q-=z1;if(K<=Q)this._spherical.theta=Math.max(K,Math.min(Q,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(K+Q)/2?Math.max(K,this._spherical.theta):Math.min(Q,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let I=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let X=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),I=X!=this._spherical.radius}if(U1.setFromSpherical(this._spherical),U1.applyQuaternion(this._quatInverse),J.copy(this.target).add(U1),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let X=null;if(this.object.isPerspectiveCamera){let G=U1.length();X=this._clampDistance(G*this._scale);let Y=G-X;this.object.position.addScaledVector(this._dollyDirection,Y),this.object.updateMatrixWorld(),I=!!Y}else if(this.object.isOrthographicCamera){let G=new o1(this._mouse.x,this._mouse.y,0);G.unproject(this.object);let Y=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),I=Y!==this.object.zoom;let D=new o1(this._mouse.x,this._mouse.y,0);D.unproject(this.object),this.object.position.sub(D).add(G),this.object.updateMatrixWorld(),X=U1.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(X!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(X).add(this.object.position);else if(Y3.origin.copy(this.object.position),Y3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Y3.direction))<t7)this.object.lookAt(this.target);else l0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Y3.intersectPlane(l0,this.target)}else if(this.object.isOrthographicCamera){let X=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),X!==this.object.zoom)this.object.updateProjectionMatrix(),I=!0}if(this._scale=1,this._performCursorZoom=!1,I||this._lastPosition.distanceToSquared(this.object.position)>q3||8*(1-this._lastQuaternion.dot(this.object.quaternion))>q3||this._lastTargetPosition.distanceToSquared(this.target)>q3)return this.dispatchEvent(d0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return z1/60*this.autoRotateSpeed*$;else return z1/60/60*this.autoRotateSpeed}_getZoomScale($){let J=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*J)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,J){U1.setFromMatrixColumn(J,0),U1.multiplyScalar(-$),this._panOffset.add(U1)}_panUp($,J){if(this.screenSpacePanning===!0)U1.setFromMatrixColumn(J,1);else U1.setFromMatrixColumn(J,0),U1.crossVectors(this.object.up,U1);U1.multiplyScalar($),this._panOffset.add(U1)}_pan($,J){let K=this.domElement;if(this.object.isPerspectiveCamera){let Q=this.object.position;U1.copy(Q).sub(this.target);let I=U1.length();I*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*I/K.clientHeight,this.object.matrix),this._panUp(2*J*I/K.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/K.clientWidth,this.object.matrix),this._panUp(J*(this.object.top-this.object.bottom)/this.object.zoom/K.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,J){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let K=this.domElement.getBoundingClientRect(),Q=$-K.left,I=J-K.top,X=K.width,G=K.height;this._mouse.x=Q/X*2-1,this._mouse.y=-(I/G)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(z1*this._rotateDelta.x/J.clientHeight),this._rotateUp(z1*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let J=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(z1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);J=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-z1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);J=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(z1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);J=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-z1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);J=!0;break}if(J)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),K=0.5*($.pageX+J.x),Q=0.5*($.pageY+J.y);this._rotateStart.set(K,Q)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),K=0.5*($.pageX+J.x),Q=0.5*($.pageY+J.y);this._panStart.set(K,Q)}}_handleTouchStartDolly($){let J=this._getSecondPointerPosition($),K=$.pageX-J.x,Q=$.pageY-J.y,I=Math.sqrt(K*K+Q*Q);this._dollyStart.set(0,I)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let K=this._getSecondPointerPosition($),Q=0.5*($.pageX+K.x),I=0.5*($.pageY+K.y);this._rotateEnd.set(Q,I)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(z1*this._rotateDelta.x/J.clientHeight),this._rotateUp(z1*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),K=0.5*($.pageX+J.x),Q=0.5*($.pageY+J.y);this._panEnd.set(K,Q)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let J=this._getSecondPointerPosition($),K=$.pageX-J.x,Q=$.pageY-J.y,I=Math.sqrt(K*K+Q*Q);this._dollyEnd.set(0,I),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let X=($.pageX+J.x)*0.5,G=($.pageY+J.y)*0.5;this._updateZoomParameters(X,G)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId){this._pointers.splice(J,1);return}}_isTrackingPointer($){for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId)return!0;return!1}_trackPointer($){let J=this._pointerPositions[$.pointerId];if(J===void 0)J=new c1,this._pointerPositions[$.pointerId]=J;J.set($.pageX,$.pageY)}_getSecondPointerPosition($){let J=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[J]}_customWheelEvent($){let J=$.deltaMode,K={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(J){case 1:K.deltaY*=16;break;case 2:K.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)K.deltaY*=10;return K}}function e7($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function $6($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function J6($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(o0),this.state=$1.NONE;break;case 1:let J=this._pointers[0],K=this._pointerPositions[J];this._onTouchStart({pointerId:J,pageX:K.x,pageY:K.y});break}}function Z6($){let J;switch($.button){case 0:J=this.mouseButtons.LEFT;break;case 1:J=this.mouseButtons.MIDDLE;break;case 2:J=this.mouseButtons.RIGHT;break;default:J=-1}switch(J){case T8.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=$1.DOLLY;break;case T8.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=$1.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=$1.ROTATE}break;case T8.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=$1.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=$1.PAN}break;default:this.state=$1.NONE}if(this.state!==$1.NONE)this.dispatchEvent(S3)}function K6($){switch(this.state){case $1.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case $1.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case $1.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function X6($){if(this.enabled===!1||this.enableZoom===!1||this.state!==$1.NONE)return;$.preventDefault(),this.dispatchEvent(S3),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(o0)}function Y6($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function Q6($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case C8.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=$1.TOUCH_ROTATE;break;case C8.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=$1.TOUCH_PAN;break;default:this.state=$1.NONE}break;case 2:switch(this.touches.TWO){case C8.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=$1.TOUCH_DOLLY_PAN;break;case C8.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=$1.TOUCH_DOLLY_ROTATE;break;default:this.state=$1.NONE}break;default:this.state=$1.NONE}if(this.state!==$1.NONE)this.dispatchEvent(S3)}function B6($){switch(this._trackPointer($),this.state){case $1.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case $1.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case $1.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case $1.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=$1.NONE}}function W6($){if(this.enabled===!1)return;$.preventDefault()}function H6($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function N6($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as B2 from"three";import*as C1 from"three";var z3=null;function n0($){z3=$}function U8($,J){if(!z3){J();return}let K=!1,Q=()=>{if(!K)K=!0,J()};z3($).then(Q,Q)}var v1=-1;function i0($,J,K,Q,I){let X=!1,G=null,Y=0,D=new C1.Box3;for(let W of J.models)if(W.signs)D.expandByPoint(new C1.Vector3(...W.bounds.slice(0,3))),D.expandByPoint(new C1.Vector3(...W.bounds.slice(3)));return function(B){let H=J.signTexture;if(!H||G||X||Date.now()<Y||!B.intersectsBox(D))return;X=!0,L1(K+H.file+"?v="+J.geometryRevision,{priority:"low"}).then((N)=>{N.anisotropy=8;let U=[],M=[];for(let z of J.models){let P=z.signs;if(!P)continue;for(let V=0;V<P.length;V+=5){for(let C=0;C<3;C++)U.push(z.origin[C]+P[V+C]/64);M.push(P[V+3]/(16*H.size[0]),P[V+4]/(16*H.size[1]))}}let O=new C1.BufferGeometry;O.setAttribute("position",new C1.Float32BufferAttribute(U,3)),O.setAttribute("uv",new C1.Float32BufferAttribute(M,2));let A=new C1.ShaderMaterial({uniforms:{...Q,lettering:{value:N}},side:C1.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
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
        `});G=new C1.Mesh(O,A),U8(G,()=>{$.add(G),I()})},()=>{X=!1,Y=Date.now()+5000})}}function s0($,J,K,Q,I){let X=null,G=null,Y=null,D,W=[],B=new Map;function H(M){for(let O of M)Q(O)}function N(){clearTimeout(D),Y?.terminate(),Y=null,H(W),W=[]}function U(M){if(M!==null&&Date.now()<(B.get(M)||0))M=null;if(M===G)return;if(N(),G=M,X)H(X.meshes),X=null;if(M===null)return;D=setTimeout(()=>{let O=$[M],A=O.parts,z=0;Y=new Worker("orbit-worker.js");let P=()=>{B.set(M,Date.now()+30000),N(),G=null,I()};function V(){let[C,E]=A[z];Y.postMessage({key:M,url:"art/3d/parts/"+O.file+"-"+C+".bin.gz"+J,groups:[[{index:M,origin:O.origin,offset:0,count:E,retint:O.retint}]]})}Y.onerror=P,Y.onmessage=({data:C})=>{if(C.error){P();return}if(C.batch){let E=K(C.batch);E.visible=!1,W.push(E)}if(C.done&&++z===A.length){X={index:M,meshes:W},W=[],Y.terminate(),Y=null;for(let E of X.meshes)E.visible=!0;I()}else if(C.done)V()},V()},180)}return{update:U,showing:(M)=>X?.index===M,requested:()=>G,meshes:()=>X?.meshes||[]}}import*as y1 from"three";var r0={},k3=6,a0=14;function Q3(){return 0}function t0($){let J=(K)=>{let Q=Q3(K)>0;if(Q==="FACADES"in $.defines)return;if(Q)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};J(o2.tier),_1(J)}function V6($,J){let K=r0[J.includes("tsinghua")?"thu":"pku"]||{},Q=new Float32Array($.length*k3*4);for(let[X,G]of $.entries()){let Y=K[G.id];if(!Y)continue;let D=X*k3*4,W=Y.ent||[],B=W[0]||[0,0,-1,0],H=W[1]||[0,0,-1,0];Q.set([G.bounds[1],Y.fh,Y.g,Y.st],D),Q.set([Y.wall[0]/255,Y.wall[1]/255,Y.wall[2]/255,Y.sty+16*(Y.flat||0)],D+4),Q.set([Y.w[0],Y.w[1],Y.w[2],Y.w[3]],D+8),Q.set([Y.frame[0]/255,Y.frame[1]/255,Y.frame[2]/255,Y.px],D+12),Q.set([Y.pz,B[0],B[1],B[2]*8+B[3]],D+16);let N=Y.base?(Y.base[0]>>3<<10|Y.base[1]>>3<<5|Y.base[2]>>3)*4+(Y.bs||1):0;Q.set([H[0],H[1],H[2]*8+H[3],N],D+20)}let I=new y1.DataTexture(Q,k3,$.length,y1.RGBAFormat,y1.FloatType);return I.needsUpdate=!0,I}function e0($,J){let K={facadeTex:{value:V6($,J)},facadeLevel:{value:Q3(o2.tier)}};return _1((Q)=>{K.facadeLevel.value=Q3(Q)}),K}var $7=`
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
}`;function Z7($,J,K){let I=(r0[K.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!I||!I.ent||Q3(o2.tier)===0)return null;let X=[],G=[],Y=[0.8,0.79,0.76],D=[0.7,0.69,0.66];function W(H,N,U,M,O,A,z){let P=[[H,N,U],[M,N,U],[M,O,U],[H,O,U],[H,N,A],[M,N,A],[M,O,A],[H,O,A]],V=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[C,E,q,S]of V)for(let t of[C,E,q,C,q,S])X.push(...P[t]),G.push(z[0]*255,z[1]*255,z[2]*255,a0)}for(let[H,N,U,M]of I.ent){let S=function(t,e,T,w,k,x,f){let s=[H+z*t+O*T,H+z*e+O*T,H+z*e+O*w,H+z*t+O*w],J2=[N+P*t+A*T,N+P*e+A*T,N+P*e+A*w,N+P*t+A*w];W(Math.min(...s),k,Math.min(...J2),Math.max(...s),x,Math.max(...J2),f)},O=U===0?1:U===1?-1:0,A=U===3?1:U===4?-1:0,z=A,P=-O,V=$.bounds[1],C=M/2+0.7,E=M>3?2.2:1.6,q=Math.min(I.g-0.25,3.05);if(S(-C,C,-0.4,E,V+q-0.22,V+q,Y),M>3)S(-C+0.15,-C+0.4,E-0.35,E-0.1,V,V+q-0.22,D),S(C-0.4,C-0.15,E-0.35,E-0.1,V,V+q-0.22,D);for(let t=0;t<3;t++)S(-C+0.2-t*0.12,C-0.2+t*0.12,-0.3,0.5+(t+1)*0.32,V-0.02,V+0.38-t*0.12,D)}let B=new y1.BufferGeometry;return B.setAttribute("position",new y1.BufferAttribute(new Float32Array(X),3)),B.setAttribute("tint",new y1.BufferAttribute(new Uint8Array(G),4,!0)),B.setAttribute("owner",new y1.BufferAttribute(new Uint16Array(X.length/3).fill(J),1)),B.computeBoundingSphere(),B.computeBoundingBox(),B}import*as h1 from"three";function K7($,J){let K=1/0,Q=1/0,I=1/0,X=-1/0,G=-1/0,Y=-1/0;for(let D=0;D<J.length;D+=3){let W=J[D],B=J[D+1],H=J[D+2];if(W<K)K=W;if(W>X)X=W;if(B<Q)Q=B;if(B>G)G=B;if(H<I)I=H;if(H>Y)Y=H}if(!(K<=X)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new h1.Box3(new h1.Vector3(K,Q,I),new h1.Vector3(X,G,Y)),$.boundingSphere=new h1.Sphere(new h1.Vector3((K+X)/2,(Q+G)/2,(I+Y)/2),Math.hypot(X-K,G-Q,Y-I)/2)}function X7($){let J=1/0,K=1/0,Q=1/0,I=-1/0,X=-1/0,G=-1/0;for(let Y=0;Y<$.length;Y+=3){let D=$[Y],W=$[Y+1],B=$[Y+2];if(D<J)J=D;if(D>I)I=D;if(W<K)K=W;if(W>X)X=W;if(B<Q)Q=B;if(B>G)G=B}return J<=I?new h1.Box3(new h1.Vector3(J,K,Q),new h1.Vector3(I,X,G)):new h1.Box3}import*as z2 from"three";var Y7=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1208.2,-705.8],[1209.8,-488.2],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];import*as j2 from"three";var U6=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],M6=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],G6=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],I6=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class w3 extends Error{}var u8=null;function F6(){if(u8)return u8;let $=globalThis.CanvasRenderingContext2D?.prototype||{};u8=class{constructor(K){this.real=K,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let J=u8.prototype;for(let K of G6)if(K in $)J[K]=function(...Q){this.ops.push(1,K,Q)};for(let K of U6)if(K in $)J[K]=function(...Q){if(this.ops.push(1,K,Q),this.mirror[K](...Q),K==="save")this.stack.push({...this.state});else if(K==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let K of M6)if(K in $)J[K]=function(...Q){return this.real[K](...Q)};for(let K of I6)if(K in $)Object.defineProperty(J,K,{get(){return K in this.state?this.state[K]:this.real[K]},set(Q){this.state[K]=Q,this.ops.push(0,K,Q)}});for(let K of Object.getOwnPropertyNames($))if(!(K in J)&&typeof Object.getOwnPropertyDescriptor($,K).value==="function")J[K]=()=>{throw new w3(K)};return u8}var B3=null;function Q7($,J,K){let Q=F6();if(!B3){let X=document.createElement("canvas");X.width=X.height=1,B3=X.getContext("2d")}B3.setTransform($.getTransform());let I=new Q($);I.mirror=B3;try{J(I,...K)}catch(X){if(X instanceof w3)return null;throw X}return I.ops}function B7($,J,K,Q){let I=K;while(I<J.length){let X=Math.min(J.length,I+1536);for(;I<X;I+=3)if(J[I]===0)$[J[I+1]]=J[I+2];else $[J[I+1]](...J[I+2]);if(performance.now()>=Q)break}return I}var G8=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-90},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-dwxwprr6.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-k9ty6f8z.js")},{id:"pku-boya",view:{azimuth:-45},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-q118qpg4.js")},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-bypprc96.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[74,762],radius:212,load:()=>import("./haidian-road-z9je4nmm.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:90},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-w52kg3pr.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-qtm6fcg6.js")},{id:"pku-alumni-bridge",view:{azimuth:-90},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-mb60c1ae.js")},{id:"pku-library",view:{azimuth:90},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-hxdtghan.js")},{id:"pku-centennial-hall",view:{azimuth:47},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-0tg24s7a.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-kz817psg.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-rnw6z624.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-6g9gre83.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-hy69x60x.js")},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-rnya988c.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-rnya988c.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-rnya988c.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-rnya988c.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-rnya988c.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-rnya988c.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-90},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-f95y094k.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-rhtnndcg.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-4gxf2wf4.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-17hg2awf.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-xagmgxmt.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-fnhkjs9q.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-fnhkjs9q.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-fnhkjs9q.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-fnhkjs9q.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-j8hjyjd9.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-j8hjyjd9.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-vr2ndde3.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-8gvchjgw.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-aye7mcj8.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-c6d2x7fy.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-j72yvev3.js")},{id:"pku-nongyuan",view:{azimuth:90},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-8tgxj8mn.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-4n6rkfxd.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-qrye6ede.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-kxwnw0rz.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-ds59k39t.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-8atvm8jq.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-5wnwhqwx.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-sfvkbj5z.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-j2a5t7at.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-j2a5t7at.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-j2a5t7at.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-j2a5t7at.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-j2a5t7at.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-j2a5t7at.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-j2a5t7at.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-j2a5t7at.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-j2a5t7at.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-j2a5t7at.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-fygd5nf3.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-fygd5nf3.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-fygd5nf3.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-fygd5nf3.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-fygd5nf3.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-fygd5nf3.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-0n690xnd.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-0n690xnd.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-0n690xnd.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-0n690xnd.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-va39fck2.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-vxjzq8eg.js")},{id:"thu-auditorium",view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-qtw4jq50.js")},{id:"thu-xuetang",view:{azimuth:-60},campus:"thu",replaces:["way/83805067"],load:()=>import("./xuetang-7znv7jb0.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-vv1fsyp1.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-1zgtwrs3.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-0b64nhew.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-tbq2wr74.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-hyt1a32e.js")},{id:"thu-old-library",campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-bt1cyd1f.js")},{id:"thu-new-xuetang",view:{azimuth:-90},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-9pxqdc0v.js")},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-brh2444b.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-cd2n4d0f.js")},{id:"thu-zijing",view:{azimuth:20},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-jn7wh1n2.js")},{id:"thu-guanchou",view:{azimuth:90},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-yzshfvdm.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-7tmcbksp.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-qqsq26z2.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-2e6enreg.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-3t1a7ya5.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-06wk7ytt.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-y8v699n3.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-08kjx7vs.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-h17t1v6h.js")},{id:"thu-qingfenyuan",view:{azimuth:-90},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-573x29cp.js")},{id:"thu-sixth-teaching",view:{azimuth:0},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-67m3s8mc.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-12p9pbt4.js")},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-cc9srt3g.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-d3j3cbkf.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-6fdd74rg.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-08qqnm7d.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-08qqnm7d.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-t2ed0mqs.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-j1ez9a1m.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-nxkkagn6.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-wzbkxz6h.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-re2r5be5.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:62},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-acstg2bp.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-ks3zkn0m.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-j86yvabk.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-jwcg90xg.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-nt0ve8ar.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-pcjwnmp4.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-aq61rygx.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-1y4f0mm2.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-c21z3cty.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-53qsjsrw.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-6xtwgkaz.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-fjsg3stv.js")}],g3=[8000,20000,40000],W7=[[453.4,134.8,7]];function f3($){let J=G8.find((K)=>K.view&&(K.replaces.includes($)||K.place===$||K.clip?.model===$));return J?{tilt:25,...J.view}:null}function x3($={}){let J={...R2,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new j2.Vector3(...N7($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},flood:{value:new j2.Vector2($.flood?.strength??0,$.flood?.base??0)},fillAmount:{value:$.fill??0}},K={};if($.flat)K.FLAT=1;if($.batch)K.BATCH=1;if($.vine)K.VINE=1;if($.lawn)K.LAWN=1;return new j2.ShaderMaterial({uniforms:J,vertexColors:!0,side:$.side??j2.FrontSide,defines:K,vertexShader:`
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
        vec3 n=normalize(cross(dFdx(world),dFdy(world)));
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
      }`})}var b3=new WeakMap;function H7($){if(b3.has($))return b3.get($);let J=$.image,K=Math.max(8,Math.min(256,J?.width||0,J?.height||0)),Q=()=>[1,1,1,1];try{let I=document.createElement("canvas");I.width=I.height=K;let X=I.getContext("2d",{willReadFrequently:!0});X.drawImage(J,0,0,K,K);let G=X.getImageData(0,0,K,K).data,Y=new Float64Array((K+1)*(K+1)*4);for(let B=0;B<K;B++)for(let H=0;H<K;H++)for(let N=0;N<4;N++){let U=((B+1)*(K+1)+H+1)*4+N;Y[U]=G[(B*K+H)*4+N]/255+Y[U-4]+Y[U-(K+1)*4]-Y[U-(K+1)*4-4]}let D=(B,H,N,U,M)=>{let O=(N-B)*(U-H);for(let A=0;A<4;A++)M[A]+=Y[(U*(K+1)+N)*4+A]-Y[(H*(K+1)+N)*4+A]-Y[(U*(K+1)+B)*4+A]+Y[(H*(K+1)+B)*4+A];return O},W=(B,H)=>{if(H-B>=1)return[[0,K]];let N=B-Math.floor(B),U=N+(H-B),M=Math.floor(N*K),O=Math.max(M+1,Math.ceil(U*K));return O<=K?[[M,O]]:[[M,K],[0,O-K]]};Q=(B,H,N,U)=>{let M=[0,0,0,0],O=0;if($.flipY){let A=1-U;U=1-H,H=A}for(let[A,z]of W(B,N))for(let[P,V]of W(H,U))O+=D(A,P,z,V,M);return M.map((A)=>A/Math.max(1,O))}}catch{}return b3.set($,Q),Q}function _6($,J){let K=[],Q=[],I=[],X=[];$.updateMatrixWorld(!0);let G=new j2.Vector3;return $.traverse((Y)=>{if(!Y.isMesh)return;let D=Y.geometry.index?Y.geometry.toNonIndexed():Y.geometry,W=Y.material.uniforms||{},B=D.attributes.position,H=D.attributes.color,N=D.attributes.uv,U=W.hasMap?.value>0.5?W.map.value:null,M=U?H7(U):null,O=W.tintColor?.value||{x:1,y:1,z:1},A=W.glow?.value||0;for(let z=0;z+2<B.count;z+=3){let P=[1,1,1,1];if(M&&N){let V=[N.getX(z),N.getX(z+1),N.getX(z+2)],C=[N.getY(z),N.getY(z+1),N.getY(z+2)];P=M(Math.min(...V),Math.min(...C),Math.max(...V)+0.0001,Math.max(...C)+0.0001)}for(let V=z;V<z+3;V++){G.fromBufferAttribute(B,V).applyMatrix4(Y.matrixWorld),K.push(G.x,G.y,G.z);let C=H?H.getX(V):1,E=H?H.getY(V):1,q=H?H.getZ(V):1;Q.push(C*O.x*P[0],E*O.y*P[1],q*O.z*P[2]),I.push(A*(1-P[3])),X.push(J)}}}),{pos:K,col:Q,glow:I,slots:X}}function N7($){let J=typeof $==="string"?parseInt($.slice(1),16):$;return[(J>>16&255)/255,(J>>8&255)/255,(J&255)/255]}function O6($,J){let K=[],Q=0;for(let H of $){let N=H.geometry;if(N.index)N=N.toNonIndexed();if(H.matrix)N=N.clone().applyMatrix4(H.matrix);if(!N.attributes.normal)N.computeVertexNormals();let U=N.attributes.position.array,M=N.attributes.normal.array,O=N.attributes.uv?.array,A=U.length/3;if(H.uv){let[z,P,V,C]=H.uv,E=new Float32Array(A*2);for(let q=0;q<A;q++){let S=O?Math.min(1,Math.max(0,O[2*q])):0.5,t=O?Math.min(1,Math.max(0,O[2*q+1])):0.5;E[2*q]=z+S*V,E[2*q+1]=P+(1-t)*C}O=E}K.push({part:H,p:U,n:M,uv:O,count:A}),Q+=A}let I=new Float32Array(Q*3),X=new Float32Array(Q*3),G=new Float32Array(Q*3),Y=new Float32Array(Q*2),D=0;for(let{part:H,p:N,n:U,uv:M,count:O}of K){if(I.set(N,D*3),X.set(U.length===N.length?U:U.subarray(0,N.length),D*3),H.colors)G.set(H.colors.length>O*3?H.colors.slice(0,O*3):H.colors,D*3);else{let[A,z,P]=N7(H.color??16777215);for(let V=D*3,C=(D+O)*3;V<C;V+=3)G[V]=A,G[V+1]=z,G[V+2]=P}if(M)Y.set(M.length>O*2?M.subarray(0,O*2):M,D*2);D+=O}let W=new j2.BufferGeometry;W.setAttribute("position",new j2.BufferAttribute(I,3)),W.setAttribute("normal",new j2.BufferAttribute(X,3)),W.setAttribute("color",new j2.BufferAttribute(G,3)),W.setAttribute("uv",new j2.BufferAttribute(Y,2)),W.computeBoundingSphere(),W.computeBoundingBox();let B=new j2.Mesh(W,J);return B.layers.enable(2),B}function P6($){let J=0;return $.traverse((K)=>{if(K.isMesh){let Q=K.geometry;J+=(Q.index?Q.index.count:Q.attributes.position.count)/3}}),J}function M8($){$.traverse((J)=>{if(J.geometry)J.geometry.dispose();let K=Array.isArray(J.material)?J.material:J.material?[J.material]:[];for(let Q of K){for(let I of Object.keys(Q.uniforms||{}))if(I==="map"&&Q.uniforms.map.value)Q.uniforms.map.value.dispose();Q.dispose()}})}function V7($,J,K,Q,I=()=>{}){let X=0,G=()=>{clearTimeout(X),X=setTimeout(I,700)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},pick(){},top(){return null},dispose(){}};let Y=new j2.Group;Y.name="landmarks",$.add(Y);let D=new j2.Frustum,W=new j2.Matrix4,B=[];for(let _ of G8){let F=J.find((h)=>h.campus===_.campus);if(!F)continue;let j=_.replaces.map((h)=>F.models.find((Q2)=>Q2.id===h)).filter(Boolean);if(_.replaces.length&&!j.length)continue;let b=_.clip&&F.models.find((h)=>h.id===_.clip.model);if(_.clip&&!b)continue;if(b&&!j.length)j.push(b);let v=new j2.Box3;if(j.length&&!_.at)for(let h of j)v.expandByPoint(new j2.Vector3(...h.bounds.slice(0,3))),v.expandByPoint(new j2.Vector3(...h.bounds.slice(3)));else{let[h,Q2]=_.at,X2=K(h,Q2),U2=_.radius;v.set(new j2.Vector3(h-U2,X2-1,Q2-U2),new j2.Vector3(h+U2,X2+U2*1.5,Q2+U2))}let c=j[0],p=c?{origin:c.origin,bounds:c.bounds,ground:c.bounds[1],center:{x:(c.bounds[0]+c.bounds[3])/2,z:(c.bounds[2]+c.bounds[5])/2},size:{x:c.bounds[3]-c.bounds[0],y:c.bounds[4]-c.bounds[1],z:c.bounds[5]-c.bounds[2]}}:{origin:[_.at[0],K(..._.at),_.at[1]],bounds:v.min.toArray().concat(v.max.toArray()),ground:K(..._.at),center:{x:_.at[0],z:_.at[1]},size:{x:_.radius*2,y:_.radius*1.5,z:_.radius*2}};B.push({spec:_,region:F,anchor:p,box:v,size:v.getSize(new j2.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:B.length,baked:null})}let H=Math.max(1,B.length),N=new Uint8Array(H).fill(255),U=new j2.DataTexture(N,H,1,j2.RedFormat,j2.UnsignedByteType);U.needsUpdate=!0;let M=x3({batch:!0,flat:!0,side:j2.DoubleSide,snow:0.8,wet:0.4,hidden:U,hiddenCount:H}),O=new Map,A=!1;function z(_,F){let j=F?255:0;if(N[_.slot]===j)return;N[_.slot]=j,U.needsUpdate=!0}function P(){A=!1;for(let[_,F]of O){if(!F.dirty)continue;F.dirty=!1;let j=B.filter((u)=>u.spec.campus===_&&u.baked),b=j.reduce((u,I2)=>u+I2.baked.slots.length,0),v=new Float32Array(b*3),c=new Float32Array(b*3),p=new Float32Array(b),h=new Float32Array(b),Q2=0;for(let u of j)v.set(u.baked.pos,Q2*3),c.set(u.baked.col,Q2*3),p.set(u.baked.glow,Q2),h.set(u.baked.slots,Q2),Q2+=u.baked.slots.length;let X2=new j2.BufferGeometry;X2.setAttribute("position",new j2.BufferAttribute(v,3)),X2.setAttribute("color",new j2.BufferAttribute(c,3)),X2.setAttribute("glowAmount",new j2.BufferAttribute(p,1)),X2.setAttribute("slot",new j2.BufferAttribute(h,1)),X2.setAttribute("normal",new j2.BufferAttribute(new Float32Array(b*3),3)),X2.setAttribute("uv",new j2.BufferAttribute(new Float32Array(b*2),2));let U2=new j2.Box3;for(let u of j)U2.union(u.baked.box);if(X2.boundingBox=U2,X2.boundingSphere=U2.isEmpty()?new j2.Sphere:U2.getBoundingSphere(new j2.Sphere),F.mesh)F.mesh.geometry.dispose(),F.mesh.geometry=X2;else{F.mesh=new j2.Mesh(X2,M),F.mesh.renderOrder=v1,F.mesh.layers.enable(2),F.mesh.userData.batch=_,F.mesh.frustumCulled=!0;let u=F.mesh;U8(u,()=>{Y.add(u),G(),Q()})}}G(),Q()}function V(_,F){_.baked=_6(F,_.slot),_.baked.box=X7(_.baked.pos),_.baked.textureSize=r2().textureSize,M8(F);let j=O.get(_.spec.campus)||{mesh:null,dirty:!1};if(O.set(_.spec.campus,j),j.dirty=!0,!A)A=!0,setTimeout(P,120)}function C(_,F,j=!1){let v=r2().textureSize,c=[];return{THREE:j2,detail:F,budget:g3[F],anchor:_.anchor,ground:K,textureSize:v,paints:c,material:_.spec.floodlit?(p)=>x3({flood:{strength:_.spec.floodlit,base:_.anchor.ground},...p}):x3,merge:O6,dispose:M8,canvas(p,h,Q2){let X2=Math.min(1,v/Math.max(p,h)),U2=document.createElement("canvas");U2.width=Math.max(1,Math.round(p*X2)),U2.height=Math.max(1,Math.round(h*X2));let u=U2.getContext("2d",j?{willReadFrequently:!0}:void 0);u.scale(X2,X2);for(let g2 of[Q2].flat())c.push({c:u,draw:g2,args:[p,h]});let I2=new j2.CanvasTexture(U2);return c.textures=[...c.textures||[],I2],I2.flipY=!1,I2.anisotropy=4,I2.wrapS=I2.wrapT=j2.RepeatWrapping,I2}}}let E=null;function q(_,F,j=!1){let b=j?"far":F,v=r2().textureSize,c=_.prebuilt.get(b);if(c){if(_.prebuilt.delete(b),c.textureSize===v)return c.object;M8(c.object)}if(E)return null;try{let p=C(_,F,j),h=_.module.build(p),Q2=P6(h);if(Q2>g3[F])console.warn("Landmark",_.spec.id,"detail",F,"uses",Q2,"triangles (budget",g3[F]+")");let X2=[...p.paints];if(j)for(let U2 of p.paints.textures||[])X2.push(()=>H7(U2));if(!X2.length)return h;return E={entry:_,key:b,object:h,steps:X2,textures:p.paints.textures||[],textureSize:v,bake:j},null}catch(p){return console.error("Landmark",_.spec.id,p),_.failed=Date.now()+60000,null}}function S(){let _=E,F=performance.now(),j=F+8;try{do{if(_.ops){if(_.at=B7(_.ops.c,_.ops.list,_.at,j),_.at<_.ops.list.length)break;_.ops=null;continue}if(performance.now()>F+3)break;let b=_.steps.shift();if(typeof b==="function"){b();continue}let v=Q7(b.c,b.draw,b.args);if(v)_.ops={c:b.c,list:v},_.at=0;else b.draw(b.c,...b.args)}while((_.steps.length||_.ops)&&performance.now()<j)}catch(b){return console.error("Landmark",_.entry.spec.id,b),_.entry.failed=Date.now()+60000,E=null,M8(_.object),!0}if(_.steps.length||_.ops)return!1;for(let b of _.textures)b.needsUpdate=!0;return E=null,_.entry.prebuilt.set(_.key,{object:_.object,textureSize:_.textureSize}),!0}let t=(_,F,j)=>{let b=r2().textureSize;if(j)return _.baked?.textureSize===b;return(_.pending.get(F)||_.built.get(F))?.userData.textureSize===b};function e(_,F,j){let b=j?"far":F;if(_.shown===b&&t(_,F,j))return;if(j){if(!t(_,0,!0)){let v=q(_,0,!0);if(!v)return;V(_,v)}for(let v of _.built.values())v.visible=!1;z(_,!1)}else{if(!t(_,F,!1)){let v=r2().textureSize,c=q(_,F);if(!c)return;c.userData.textureSize=v,c.traverse((p)=>{if(p.isMesh){if(!p.userData.noShadow)p.layers.enable(2);if(p.userData.landmark=_,!p.material.transparent)p.renderOrder=v1}}),_.pending.set(F,c),U8(c,()=>{if(_.pending.get(F)!==c){M8(c);return}_.pending.delete(F);let p=_.built.get(F);if(p)Y.remove(p),M8(p);_.built.set(F,c),c.visible=_.shown===F,Y.add(c),G(),Q()})}for(let[v,c]of _.built)c.visible=v===F;z(_,!0)}if(_.shown=b,!_.hidden){_.hidden=!0;for(let v of _.spec.replaces)_.region.architecture.replace(v,!0);if(_.spec.clip){let v=_.anchor.ground;_.clipBoxes??=_.spec.clip.boxes.map(([c,p,h,Q2,X2,U2])=>[c,p+v,h,Q2,X2+v,U2]),_.region.architecture.clip(_.spec.clip.model,_.clipBoxes,!0)}G()}Q()}let T=new Map,w=0,k=globalThis.requestIdleCallback?(_)=>requestIdleCallback(_,{timeout:250}):(_)=>setTimeout(_,30);function x(){if(w=0,E){if(S()){if(J2)Y2(...J2)}if(E||T.size)w=k(x);return}let _=null;for(let[F,j]of T)if(!_||j.priority>_[1].priority)_=[F,j];if(!_)return;if(T.delete(_[0]),e(_[0],_[1].detail,_[1].far),T.size||E)w=k(x)}function f(_,F,j,b){if(t(_,F,j)){T.delete(_),e(_,F,j);return}if(T.set(_,{detail:F,far:j,priority:b}),!w)w=k(x)}function s(_){if(_.shown===null)return;for(let F of _.built.values())F.visible=!1;if(_.baked)z(_,!1);_.shown=null,Q()}let J2=null;function Y2(_,F,j){J2=[_,F,j],W.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse),D.setFromProjectionMatrix(W);let b=r2();for(let v of B){if(!D.intersectsBox(v.box)){T.delete(v),s(v);continue}let c=v.size*F.clientHeight/j,p=Math.min(b.landmarkDetail,c>520?2:c>140?1:0),h=c<=140;if(v.module){f(v,p,h,c);continue}if(v.loading||Date.now()<v.failed)continue;v.loading=!0,v.spec.load().then((Q2)=>{if(v.module=Q2.default,v.loading=!1,J2)Y2(...J2)}).catch((Q2)=>{v.loading=!1,v.failed=Date.now()+30000,console.warn("Landmark module",v.spec.id,Q2)})}}_1(()=>{let _=r2();for(let F of B){for(let[j,b]of F.built)if(j>_.landmarkDetail){if(Y.remove(b),M8(b),F.built.delete(j),F.shown===j)F.shown=null}for(let j of F.pending.keys())if(j>_.landmarkDetail)F.pending.delete(j)}if(J2)Y2(...J2)});let C2=new WeakMap;return{update:Y2,state(){let _=J2;if(!_)return[];return B.filter((F)=>D.intersectsBox(F.box)).map((F)=>({id:F.spec.id,shown:F.shown,pixels:Math.round(F.size*_[1].clientHeight/_[2]),queued:T.has(F),built:[...F.built.keys()],painting:E?.entry===F}))},top(_){let F=B.find((b)=>b.spec.place===_||b.spec.replaces.includes(_)||b.spec.clip?.model===_),j=F&&[...F.built.values()].find((b)=>b.visible);if(!j)return null;if(!C2.has(j))C2.set(j,new j2.Box3().setFromObject(j).max.y);return C2.get(j)},pick(_){let F=_.intersectObjects(Y.children.filter((j)=>j.visible),!0);for(let j of F){let b=j.object.userData.landmark;if(j.object.userData.batch){if(b=B[j.object.geometry.attributes.slot.getX(j.face.a)],!b||N[b.slot])continue}if(!b)continue;let v=b.spec.place||b.spec.replaces[0]||b.spec.clip?.model;if(v)return{id:v,distance:j.distance}}},group:Y}}var v3=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],q8=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],D7=800,I8={...R2,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]}},U7=`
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
}`;async function A6($){let J=await H1("art/3d/"+$,{read:"blob"});return new Response(J.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function E6($,J,K){let Q=J.templates[K],X=Q.vertexCount,G=Q.vertexOffset*16,Y=new DataView($),D=new Float32Array(X*3),W=new Int8Array(X*3),B=new Uint16Array(X*2),H=new Uint8Array(X),N=new Uint8Array(X),U=new Uint8Array(X);for(let O=0;O<X;O++){let A=G+O*16;for(let z=0;z<3;z++)D[3*O+z]=Y.getInt16(A+2*z,!0)/64,W[3*O+z]=Y.getInt8(A+6+z);H[O]=Y.getUint8(A+9),B[2*O]=Y.getUint16(A+10,!0),B[2*O+1]=Y.getUint16(A+12,!0),N[O]=Y.getUint8(A+14),U[O]=Y.getUint8(A+15)}let M=new z2.BufferGeometry;return M.setAttribute("position",new z2.BufferAttribute(D,3)),M.setAttribute("normal",new z2.BufferAttribute(W,3,!0)),M.setAttribute("uv",new z2.BufferAttribute(B,2,!0)),M.setAttribute("kind",new z2.BufferAttribute(H,1)),M.setAttribute("drop",new z2.BufferAttribute(N,1)),M.setAttribute("ao",new z2.BufferAttribute(U,1)),M.setIndex(new z2.BufferAttribute(new Uint16Array($,J.vertexBytes+Q.indexOffset*2,Q.indexCount),1)),M}function L6($){let J=$.attributes.kind.array,K=$.attributes.position.array,Q=$.index.array,I=[],X=[];for(let U=0;U<J.length;U++)if(J[U]===2)X.push(U);for(let U=0;U<Q.length;U+=3)if(J[Q[U]]===4)I.push(Q[U],Q[U+1],Q[U+2]);if(X.length<8)return null;let G=0,Y=0,D=X[0],W=X[0];for(let U of X){if(G+=K[U*3],Y+=K[U*3+2],K[U*3+1]>K[D*3+1])D=U;if(K[U*3+1]<K[W*3+1])W=U}G/=X.length,Y/=X.length;let B=[,,,,,,].fill(-1),H=[,,,,,,].fill(-1);for(let U of X){if(U===D||U===W)continue;let M=K[U*3]-G,O=K[U*3+2]-Y,A=M*M+O*O,z=Math.floor((Math.atan2(O,M)/Math.PI+1)*3)%6;if(A>H[z])H[z]=A,B[z]=U}let N=B.filter((U)=>U>=0);if(N.length<3)return null;for(let U=0;U<N.length;U++){let M=N[U],O=N[(U+1)%N.length];I.push(D,M,O,W,O,M)}return I}function R6($,J,K){let X=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],G=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],Y=[150,170,230,230,170,150],D=[0.5,0.75,0.5,0.6666666666666666],W=[],B=[],H=[],N=[],U=[],M=[],O=[],A=[];for(let V of $){let C=0,E=Math.abs(Math.sin(V[0][0]*12.9898+V[0][1]*78.233)*43758.5453)%1;for(let q=0;q<V.length;q++){let[S,t]=V[q],[e,T]=V[Math.max(0,q-1)],[w,k]=V[Math.min(V.length-1,q+1)],x=w-e,f=k-T,s=Math.hypot(x,f)||1;if(x/=s,f/=s,q)C+=Math.hypot(S-e,t-T);let J2=f,Y2=-x,C2=J(S,t),_=D[0]+(D[1]-D[0])*Math.abs(C/4%2-1),F=W.length/3;if(X.forEach(([j,b],v)=>{W.push(S+J2*j,C2+b,t+Y2*j),B.push(Math.round(J2*G[v][0]*127),Math.round(G[v][1]*127),Math.round(Y2*G[v][0]*127)),H.push(Math.round(_*65535),Math.round((D[2]+(D[3]-D[2])*v/5)*65535)),N.push(2),U.push(0),M.push(Y[v]),O.push(6,E,1)}),q)for(let j=0;j<5;j++){let b=F-6+j,v=F+j;A.push(b,v,b+1,b+1,v,v+1)}}}let z=new z2.BufferGeometry;z.setAttribute("position",new z2.BufferAttribute(new Float32Array(W),3)),z.setAttribute("normal",new z2.BufferAttribute(new Int8Array(B),3,!0)),z.setAttribute("uv",new z2.BufferAttribute(new Uint16Array(H),2,!0)),z.setAttribute("kind",new z2.BufferAttribute(new Uint8Array(N),1)),z.setAttribute("drop",new z2.BufferAttribute(new Uint8Array(U),1)),z.setAttribute("ao",new z2.BufferAttribute(new Uint8Array(M),1)),z.setAttribute("treeInfo",new z2.BufferAttribute(new Float32Array(O),3)),z.setIndex(new z2.BufferAttribute(new Uint32Array(A),1)),z.computeBoundingSphere();let P=new z2.Mesh(z,K);return P.renderOrder=v1,P.layers.enable(3),P}function y3($,J,K,Q,I,X,G=new Set,Y=[]){let D=new z2.Group;$.add(D);let W=new Set(Y7.map(([p,h])=>p+","+h)),B=(p)=>W7.some(([h,Q2,X2])=>(p[1]-h)**2+(p[2]-Q2)**2<X2*X2),H=[],N=[];J.forEach((p,h)=>{if(!W.has(p[1]+","+p[2])&&!B(p)&&!G.has(p))H.push(p),N.push(Number(I[h])||0)});let U=new Uint8Array(H.length),M=new Uint8Array(H.length),O=new z2.ShaderMaterial({uniforms:I8,vertexShader:U7,fragmentShader:M7,side:z2.DoubleSide,defines:{INSTANCED:1}}),A=new z2.ShaderMaterial({uniforms:I8,vertexShader:U7,fragmentShader:M7,side:z2.DoubleSide}),z=new z2.Object3D,P=new Map,V=new Map,C=!1,E,q=q8[r2().treeDetail]||q8[2],S=[],t=!1,e=null,T=!1,w=()=>!r2().treeDetail,k=new Set,x=0,f=(p)=>Math.abs(Math.round(p[1]*7+p[2]*13))%2,s=(p)=>Math.abs(Math.sin(p[1]*12.9898+p[2]*78.233)*43758.5453)%1,J2=(p)=>{let[,h,Q2,X2]=p;return z.position.set(h,Q(h,Q2),Q2),z.rotation.set(0,Math.abs(h*19+Q2*37)%6.28,0),z.scale.setScalar(X2),z.updateMatrix(),z.matrix};function Y2(p){let h=N[p];return h===1?5:h===2?7:h===3?4:h===4?2:h===5?9:0}let C2=X8.then(()=>Promise.all([A6("trees-species.bin.gz"),H1("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((p)=>p.ok?p.json():null).catch(()=>null),m1(()=>L1("art/3d/tree-atlas.webp")),N8()])).then(([p,h,Q2,X2])=>{X2.flipY=!1,X2.anisotropy=4,X2.generateMipmaps=!0,X2.minFilter=z2.LinearMipmapLinearFilter,I8.treeAtlas.value=X2,I8.treeBark.value=h.barkCells.map((g2)=>new z2.Vector4(...g2));let U2=new Map;J.forEach((g2,q2)=>U2.set(g2,q2)),H.forEach((g2,q2)=>{let V2=Q2?.species?.[U2.get(g2)];U[q2]=V2===void 0?Y2(q2):parseInt(V2,36),M[q2]=Q2?.paint?.[U2.get(g2)]==="1"?16:0;let a=Q2?.scale?.[U2.get(g2)];if(a)H[q2]=[g2[0],g2[1],g2[2],a]});let u=new Map,I2=(g2)=>{if(!u.has(g2))u.set(g2,E6(p,h,g2));return u.get(g2)};if(e=(g2)=>{for(let n2 of S)D.remove(n2),n2.geometry.dispose();S=[],P.clear(),t=g2;let q2=new Map;H.forEach((n2,l2)=>{let J1=[Math.floor(n2[1]/D7),Math.floor(n2[2]/D7)].join("/");if(!q2.has(J1))q2.set(J1,[]);q2.get(J1).push(l2)});let V2=new z2.Vector3,a=new z2.Vector3,S2=new z2.Matrix3;for(let n2 of q2.values()){let l2=0,J1=0,B1=0,t2=n2.map((T2)=>{let d=I2(v3[U[T2]]+(g2?"-farlow-":"-far-")+f(H[T2]));return l2+=d.attributes.position.count,J1+=d.index.count,d.userData.coarse??=L6(d)||Array.from(d.index.array),B1+=d.userData.coarse.length,d}),L=new Float32Array(l2*3),m=new Int8Array(l2*3),y=new Uint16Array(l2*2),n=new Uint8Array(l2),$2=new Uint8Array(l2),Z2=new Uint8Array(l2),W2=new Float32Array(l2*3),N2=new Uint32Array(J1),E2=new Uint32Array(B1),H2=0,F2=0,_2=0;n2.forEach((T2,d)=>{let K2=t2[d],h2=K2.attributes.position.count,L2=J2(H[T2]).clone();S2.getNormalMatrix(L2);let c2=K2.attributes.position,d2=K2.attributes.normal;for(let w2=0;w2<h2;w2++)V2.fromBufferAttribute(c2,w2).applyMatrix4(L2).toArray(L,3*(H2+w2)),a.set(d2.getX(w2),d2.getY(w2),d2.getZ(w2)).applyMatrix3(S2).normalize(),m[3*(H2+w2)]=Math.round(a.x*127),m[3*(H2+w2)+1]=Math.round(a.y*127),m[3*(H2+w2)+2]=Math.round(a.z*127),W2[3*(H2+w2)]=U[T2],W2[3*(H2+w2)+1]=s(H[T2]),W2[3*(H2+w2)+2]=1;y.set(K2.attributes.uv.array,H2*2),n.set(K2.attributes.kind.array,H2),$2.set(K2.attributes.drop.array,H2),Z2.set(K2.attributes.ao.array,H2);for(let w2=0;w2<K2.index.count;w2++)N2[F2+w2]=K2.index.array[w2]+H2;for(let w2 of K2.userData.coarse)E2[_2++]=w2+H2;P.set(T2,{start:H2,count:h2,template:K2}),H2+=h2,F2+=K2.index.count});let G2=new z2.BufferGeometry;G2.setAttribute("position",new z2.BufferAttribute(L,3)),G2.setAttribute("normal",new z2.BufferAttribute(m,3,!0)),G2.setAttribute("uv",new z2.BufferAttribute(y,2,!0)),G2.setAttribute("kind",new z2.BufferAttribute(n,1)),G2.setAttribute("drop",new z2.BufferAttribute($2,1)),G2.setAttribute("ao",new z2.BufferAttribute(Z2,1)),G2.setAttribute("treeInfo",new z2.BufferAttribute(W2,3)),G2.setIndex(new z2.BufferAttribute(N2,1));let P2=new z2.Mesh(G2,A);if(P2.renderOrder=v1,P2.layers.enable(3),P2.userData.full=G2.index,P2.userData.coarse=new z2.BufferAttribute(E2,1),T)G2.setIndex(P2.userData.coarse);P2.geometry.computeBoundingSphere(),D.add(P2),S.push(P2);for(let T2 of n2)P.get(T2).mesh=P2}for(let n2 of new Set([...k,...j]))_(n2,!1)},e(w()),Y.length)D.add(R6(Y,Q,A));for(let g2 of v3)for(let q2 of[0,1]){let V2=g2+"-near-"+q2,a=I2(V2).clone();a.setAttribute("treeInfo",new z2.InstancedBufferAttribute(new Float32Array(Math.max(q8[2].count,q.count)*3),3));let S2=new z2.InstancedMesh(a,O,Math.max(q8[2].count,q.count));S2.renderOrder=v1,S2.layers.enable(3),S2.count=0,S2.frustumCulled=!1,D.add(S2),V.set(V2,S2)}if(C=!0,K(),X?.(),F)v(F);if(E)c(...E)}).catch((p)=>console.warn("Trees",p));function _(p,h){let{mesh:Q2,start:X2,count:U2}=P.get(p),u=Q2.geometry.attributes.kind,I2=P.get(p).kinds??=u.array.slice(X2,X2+U2);if(h)u.array.set(I2,X2);else u.array.fill(9,X2,X2+U2);u.addUpdateRange(X2,U2),u.needsUpdate=!0}let F=null,j=new Set,b=(p)=>{let h=p[1]-F.x,Q2=p[2]-F.z,X2=h*F.dx+Q2*F.dz;return X2>-F.r&&X2<F.length&&Math.abs(h*F.dz-Q2*F.dx)<F.r+3.4*p[3]};function v(p){if(F=p,!C)return;for(let h of j)if(!k.has(h))_(h,!0);if(j=new Set,F)H.forEach((h,Q2)=>{if(b(h)){if(j.add(Q2),!k.has(Q2))_(Q2,!1)}});if(x=0,E)c(...E);K()}function c(p,h){if(E=[p.clone(),h],!C)return;let Q2=q.flat?q.radius:Math.min(q.radius,h*1.1+26),X2=h<=q.span*(k.size?1.15:1)?H.map((u,I2)=>[Math.hypot(u[1]-p.x,u[2]-p.z),I2]).filter(([u,I2])=>u<Q2&&!j.has(I2)).sort((u,I2)=>u[0]-I2[0]).slice(0,q.count):[],U2=new Set(X2.map(([,u])=>u));if(Math.abs(h-x)<x*0.12&&U2.size===k.size&&[...U2].every((u)=>k.has(u)))return;for(let u of k)if(!U2.has(u))_(u,!j.has(u));for(let u of V.values())u.count=0,u.visible=!1;for(let[u,I2]of X2){let g2=H[I2],q2=V.get(v3[U[I2]]+"-near-"+f(g2)),V2=q2.geometry.attributes.treeInfo;if(q2.count>=q2.instanceMatrix.count)continue;if(!k.has(I2))_(I2,!1);q2.visible=!0;let a=q.flat?0:z2.MathUtils.smoothstep(u,Q2*0.35,Q2);V2.setXYZ(q2.count,U[I2]+M[I2],s(g2),q.detail*(1-0.7*a)),V2.needsUpdate=!0,q2.setMatrixAt(q2.count++,J2(g2)),q2.instanceMatrix.needsUpdate=!0}k=U2,x=h,K()}return _1((p,h)=>{if(q=q8[h.treeDetail]||q8[2],x=0,e&&t!==!h.treeDetail)e(!h.treeDetail),K();if(E)c(...E)}),{group:D,update:c,loaded:C2.then(()=>{},()=>{}),coarse(p){if(p===T)return;T=p;for(let h of S)h.geometry.setIndex(p?h.userData.coarse:h.userData.full)},cut(p){if(p!==F&&(p||F))v(p)},season(p,h){if(h!==void 0)I8.treeDay.value=h},renderShadow(p,h,Q2){if(!C)return;let X2=Q2.layers.mask,U2=h.background,u=p.autoClear;I8.treeDepth.value=1,Q2.layers.set(3),h.background=null,p.autoClear=!1,p.render(h,Q2),I8.treeDepth.value=0,Q2.layers.mask=X2,h.background=U2,p.autoClear=u}}}var G7=()=>o2.tier!=="low",C6="2",W3=new Map;function T6($,J){if(!W3.has($))W3.set($,H1($+"facade-layout.json"+I7(J),{tries:3}).catch((K)=>{throw W3.delete($),K}));return W3.get($)}var I7=($)=>($?$+"&":"?")+"atlas="+C6;async function u3($,J,K,Q){let[I,...X]=await Promise.all([T6($,J),...["colour","mask"].map((G)=>m1(()=>L1($+"facade-"+G+K+".webp"+I7(J),{priority:Q}),{tries:3}))]);for(let G of X)G.anisotropy=4;return{textures:X,layout:I}}async function p3($,J){let K=await J,Q=K.geometryRevision?"?v="+encodeURIComponent(K.geometryRevision):"",I=$+"campus.bin.gz"+Q,X=()=>H1(I,{read:"blob",options:{cache:"reload"},tries:3}),G=H1(I,{read:"blob",fetcher:a1}).then((D)=>({blob:D}),(D)=>({error:D}));return{catalog:K,geometry:G,appearance:()=>u3($,Q,"-preview").then((D)=>({atlas:D,full:!1}),()=>u3($,Q,"").then((D)=>({atlas:D,full:!0}))).catch((D)=>{return console.warn("Building appearance",$,D),null}),revision:Q,reload:X}}function m3($,J,K,Q,I,X,G,Y){let{catalog:D,revision:W}=J,B=D.models,H=i0($,D,G,X,K),N=new Uint8Array(B.length),U=new B2.DataTexture(N,B.length,1,B2.RedFormat,B2.UnsignedByteType);U.needsUpdate=!0;let M=new B2.TextureLoader,O=()=>o2.tier==="low"?1:4,A=M.load("art/3d/materials-preview.webp",K);A.anisotropy=O();let z=new B2.DataTexture(Uint8Array.from(B,(R)=>L3[R.id]||0),B.length,1,B2.RedFormat);z.needsUpdate=!0;let P=!1,V={...X,...g0,...e0(B,G),finishes:{value:z},masonry:{value:A},masonryReady:{value:0},palette:{value:A},paletteNormal:{value:A},paletteDetail:{value:0},visibility:{value:U},count:{value:B.length},clipLo:{value:Array.from({length:8},()=>new B2.Vector3)},clipHi:{value:Array.from({length:8},()=>new B2.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},C=new Float32Array(B.length*8);for(let[R,i]of B.entries())C.set(i.bounds.slice(0,3),R*8),C.set(i.bounds.slice(3).map((l,D2)=>Math.max(0.01,l-i.bounds[D2])),R*8+4);let E=new B2.DataTexture(C,2,B.length,B2.RGBAFormat,B2.FloatType);E.needsUpdate=!0,Object.assign(V,{boxTexture:{value:E},facadeCrisp:{value:G7()},faceColour:{value:A},faceMask:{value:A},faceReady:{value:0},faceRects:{value:A},faceGutter:{value:2},faceAtlas:{value:new B2.Vector2(1,1)}});let q=new Map;_1(()=>{V.facadeCrisp.value=G7(),q.clear(),A.anisotropy=O(),A.needsUpdate=!0,K()});function S(R,i,l){if(Date.now()<(q.get(R)||0))return;q.set(R,1/0),L1(i,{priority:"low",flipY:!0}).then((D2)=>{if(l2){D2.dispose();return}D2.anisotropy=O(),l(D2),K()},()=>q.set(R,Date.now()+30000))}let t=!1,e=0;function T({textures:[R,i],layout:l}){if(V.faceReady.value)V.faceColour.value.dispose(),V.faceMask.value.dispose();if(V.faceRects.value===A){let D2=new Map(l.ids.map((Y1,N1)=>[Y1,N1])),A2=new Float32Array(B.length*20);for(let[Y1,N1]of B.entries()){let m2=D2.get(N1.id);if(m2!==void 0)A2.set(l.rects.slice(m2*20,m2*20+20),Y1*20)}let y2=new B2.DataTexture(A2,5,B.length,B2.RGBAFormat,B2.FloatType);y2.needsUpdate=!0,V.faceRects.value=y2,V.faceAtlas.value.set(...l.size),V.faceGutter.value=l.gutter}V.faceColour.value=R,V.faceMask.value=i,V.faceReady.value=1}function w(R){let i=R?G.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};return new B2.ShaderMaterial({side:B2.DoubleSide,uniforms:V,defines:i,vertexShader:`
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
        }`})}let k=w(!0),x=w(!1);t0(x);let f=new B2.BufferGeometry;f.setAttribute("position",new B2.Float32BufferAttribute(new Float32Array(9),3)),f.setAttribute("tint",new B2.Uint8BufferAttribute(new Uint8Array(12),4,!0)),f.setAttribute("owner",new B2.Float32BufferAttribute(new Float32Array(3),1));let s=new B2.Mesh(f,k);s.frustumCulled=!1,$.add(s);let J2,Y2=null,C2=0,_=[],F=new Map,j=new Map,b=new B2.Vector3,v=new B2.Matrix4,c=new B2.Frustum,p=new B2.Frustum,h=new B2.Matrix4,Q2=new B2.Vector3,X2=new B2.Vector2,U2=B.map((R)=>new B2.Box3(new B2.Vector3(...R.bounds.slice(0,3)),new B2.Vector3(...R.bounds.slice(3)))),u=U2.map((R)=>R.getSize(new B2.Vector3).length()),I2=new Map,g2=3,q2=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),V2=new Set,a=[],S2=[],n2=new Set,l2=!1,J1=!1,B1=new Float64Array(B.length),t2=new Set,L=[];for(let R=0;R<B.length;R++){let i=B[R],l=Math.floor(i.origin[0]/180)+","+Math.floor(i.origin[2]/180);if(!j.has(l))j.set(l,[]);j.get(l).push({index:R,origin:i.origin,count:i.count,offset:i.offset,retint:i.retint,bounds:i.bounds})}function m(R,i){let l=new B2.BufferGeometry;if(l.setAttribute("position",new B2.BufferAttribute(R.position,3)),l.setAttribute("tint",new B2.BufferAttribute(R.tint,4,!0)),l.setAttribute("owner",new B2.BufferAttribute(R.owner,1)),R.roof)l.setAttribute("roofNormal",new B2.BufferAttribute(R.roof,4,!0));if(R.box&&R.box[0]<=R.box[3]){let A2=R.box;l.boundingBox=new B2.Box3(new B2.Vector3(A2[0],A2[1],A2[2]),new B2.Vector3(A2[3],A2[4],A2[5])),l.boundingSphere=l.boundingBox.getBoundingSphere(new B2.Sphere)}else K7(l,R.position);let D2=new B2.Mesh(l,i);if(D2.renderOrder=v1,i===k)D2.layers.enable(2),$.add(D2);else U8(D2,()=>{if(!D2.userData.gone)$.add(D2),K()});return D2}let y=null,n=!1;function $2(R,i,l){let D2=new B2.BufferGeometry;D2.setAttribute("position",new B2.BufferAttribute(R.position,3)),D2.setAttribute("tint",new B2.BufferAttribute(R.tint,4,!0)),D2.setAttribute("owner",new B2.BufferAttribute(R.owner,1));let A2=R.position;for(let[y2,[Y1,N1]]of i.entries()){let m2=new B2.BufferGeometry;for(let V1 of["position","tint","owner"])m2.setAttribute(V1,D2.getAttribute(V1));m2.setDrawRange(Y1,N1);let X1=m2.boundingBox=new B2.Box3;if(l&&N1)X1.min.fromArray(l,y2*6),X1.max.fromArray(l,y2*6+3);else for(let V1=Y1;V1<Y1+N1;V1++)X1.expandByPoint(b.set(A2[V1*3],A2[V1*3+1],A2[V1*3+2]));m2.boundingSphere=X1.getBoundingSphere(new B2.Sphere);let O1=new B2.Mesh(m2,k);O1.renderOrder=v1,O1.layers.enable(2),$.add(O1),_.push(O1)}if(l){D2.boundingBox=new B2.Box3;for(let y2 of _)D2.boundingBox.union(y2.geometry.boundingBox);D2.boundingSphere=D2.boundingBox.getBoundingSphere(new B2.Sphere)}else D2.computeBoundingBox(),D2.computeBoundingSphere();y=new B2.Mesh(D2,k),y.renderOrder=v1,y.visible=!1,$.add(y);for(let y2 of t2)E2(y2,!0);for(let y2 of new Set(L.map((Y1)=>Y1.owner)))F2(y2)}let Z2=new Map,W2=new Map;{let R=0;for(let i of j.values())for(let l of i)W2.set(l.index,[R,l.count*3]),R+=l.count*3}function N2(R,i){let[l,D2]=W2.get(i);R.addUpdateRange(l*3,D2*3),R.needsUpdate=!0}function E2(R,i){if(!y)return;let l=y.geometry.getAttribute("position"),D2=l.array,[A2,y2]=W2.get(R);if(i&&!Z2.has(R)){if(!y2)return;Z2.set(R,D2.slice(A2*3,(A2+y2)*3));for(let Y1=A2+1;Y1<A2+y2;Y1++)D2.copyWithin(Y1*3,A2*3,A2*3+3);N2(l,R)}else if(!i&&Z2.has(R))D2.set(Z2.get(R),A2*3),Z2.delete(R),N2(l,R)}let H2=new Map;function F2(R){if(!y)return;let i=y.geometry.getAttribute("position"),l=i.array,D2=H2.get(R);if(D2)D2.idx.forEach((m2,X1)=>l.set(D2.keep.subarray(X1*3,X1*3+3),m2*3)),H2.delete(R);let A2=L.filter((m2)=>m2.owner===R).map((m2)=>m2.box),y2=[],[Y1,N1]=W2.get(R);if(A2.length)for(let m2=Y1;m2<Y1+N1;m2+=3){let X1=(l[m2*3]+l[m2*3+3]+l[m2*3+6])/3,O1=(l[m2*3+1]+l[m2*3+4]+l[m2*3+7])/3,V1=(l[m2*3+2]+l[m2*3+5]+l[m2*3+8])/3;if(A2.some((u1)=>X1>u1[0]&&X1<u1[3]&&O1>u1[1]&&O1<u1[4]&&V1>u1[2]&&V1<u1[5]))y2.push(m2,m2+1,m2+2)}if(y2.length){let m2=new Float32Array(y2.length*3);y2.forEach((X1,O1)=>m2.set(l.subarray(X1*3,X1*3+3),O1*3));for(let X1=0;X1<y2.length;X1+=3){let O1=y2[X1]*3;for(let V1 of[y2[X1+1],y2[X1+2]])l.set(l.subarray(O1,O1+3),V1*3)}H2.set(R,{idx:y2,keep:m2})}N2(i,R)}let _2=new Set,G2=0,P2=null,T2=new Map;function d(R){G2=0;for(let[i,l]of T2){let D2=Math.min(1,(R-l.start)/200);if(N[i]=Math.round(l.from+(l.to-l.from)*D2),D2===1){if(T2.delete(i),!l.to&&F.has(i))F.get(i).visible=!1}}if(U.needsUpdate=!0,K(),T2.size)G2=requestAnimationFrame(d)}function K2(R,i){let l=i?255:0;if(T2.get(R)?.to===l||!T2.has(R)&&N[R]===l)return;if(T2.set(R,{from:N[R],to:l,start:performance.now()}),!G2)G2=requestAnimationFrame(d)}function h2(){for(let R of _2){let i=F.get(R);if(i)i.visible=!L2.showing(R);let l=i||L2.showing(R)?255:0;K2(R,l!==0)}K()}let L2=s0(B,W,(R)=>m(R,x),(R)=>{R.userData.gone=!0,$.remove(R),R.geometry.dispose()},h2);function c2(R){let i=F.get(R);if(!i)return;i.userData.gone=!0,$.remove(i),i.geometry.dispose();for(let l of i.children)l.geometry.dispose();F.delete(R),N[R]=0,U.needsUpdate=!0}function d2(){if(!Y()||!J1||l2)return;while(V2.size<g2){let R=(D2)=>!F.has(D2)&&!n2.has(D2)&&!V2.has(D2),i=a.find(R)??S2.find(R);if(i===void 0)return;V2.add(i);let l=B[i];J2.postMessage({key:i,url:G+"models/"+l.file+".bin.gz"+W,roofs:!0,groups:[[{index:i,origin:l.origin,offset:0,count:l.detail,retint:l.retint}]]})}}function w2(R){if(l2||J1)return;if(++C2>=3){console.error(G+"campus.bin.gz",R),I();return}console.warn("Retrying overview",G,R),setTimeout(()=>{if(l2)return;J.reload().then((i)=>{Y2={...Y2,compressed:i},J2.postMessage(Y2)},(i)=>{console.error(G+"campus.bin.gz",i),I()})},h3(C2))}function i2(){J2=new Worker("orbit-worker.js?v=overview9"),J2.onmessage=n1,J2.onerror=(R)=>{if(R.preventDefault?.(),J2.terminate(),l2)return;if(++u2>=3){console.error("Geometry worker",G,R.message),I();return}setTimeout(()=>{if(l2)return;if(i2(),V2.clear(),!J1&&Y2)J2.postMessage(Y2);else d2()},h3(u2))}}let u2=0;function n1({data:R}){if(l2)return;if(R.error){if(R.key==="base"){w2(R.error);return}let i=R.key,l=(I2.get(i)||0)+1;if(I2.set(i,l),n2.add(i),V2.delete(i),l<3)setTimeout(()=>{n2.delete(i),d2()},l*1200);d2();return}if(R.batch){if(R.key==="base")$.remove(s),f.dispose();if(R.key==="base"&&R.ranges)$2(R.batch,R.ranges,R.boxes);else if(R.key==="base"){let i=m(R.batch,k);_.push(i)}else if(a.includes(R.key)||S2.includes(R.key)){let i=a.includes(R.key),l=m(R.batch,x);if(F.set(R.key,l),l.visible=i&&!L2.showing(R.key),i)K2(R.key,!0);let D2=Z7(B[R.key],R.key,G);if(D2){let A2=new B2.Mesh(D2,x);A2.renderOrder=v1,l.add(A2)}}K()}if(R.done){if(R.key==="base"){if(!J1)J1=!0,Q()}else V2.delete(R.key);d2()}}i2(),J.geometry.then(({blob:R,error:i})=>{if(i){console.error("Overview geometry",G,i),I();return}Y2={key:"base",compressed:R,groups:[...j.values()],merged:!0},J2.postMessage(Y2)});let M1=U2.reduce((R,i)=>R.union(i),new B2.Box3),k1=null;function D1(){return k1??=J.appearance().then((R)=>{if(!R||l2)return;if(t){for(let i of R.atlas.textures)i.dispose();return}T(R.atlas),t=R.full,K()}),k1}J.geometry=null;let A1=!1;function G1(){if(A1||!P2||l2)return;A1=!0,queueMicrotask(()=>{if(A1=!1,!l2)b1.update(...P2)})}let b1={inView(R){return R.updateMatrixWorld(),c.setFromProjectionMatrix(v.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse)),c.intersectsBox(M1)},requestAppearance:D1,surfaces(){return y?{position:y.geometry.getAttribute("position").array,owner:y.geometry.getAttribute("owner").array,models:B}:null},setWide(R){if(n=R,!y||y.visible===R)return;y.visible=R;for(let i of _)i.visible=!R},shadowPass(R){if(!y||n)return;y.visible=R;for(let i of _)i.visible=!R;if(R)y.layers.enable(2);else y.layers.disable(2)},update(R,i,l,D2){if(P2=[R,i,l,D2],v.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),c.setFromProjectionMatrix(v),!k1&&c.intersectsBox(M1))t8.then(D1);let A2=l/Math.max(1,i.clientHeight);if(J1&&A2<1.5)H(c);if(b.copy(Q2).project(R),Q2.copy(R.position),Math.hypot(b.x,b.y)<2)X2.set(-b.x,-b.y);else X2.set(0,0);if(X2.lengthSq()>0.000001)X2.normalize();h.makeScale(0.5555555555555556,0.5555555555555556,1),h.elements[12]=-X2.x*0.35,h.elements[13]=-X2.y*0.35,p.setFromProjectionMatrix(h.multiply(v));let y2=[],Y1=[];for(let O2=0;O2<B.length;O2++){let Q1=B[O2];if(t2.has(O2)||!p.intersectsBox(U2[O2]))continue;let k8=u[O2]*i.clientHeight/l,w8=_2.has(O2),g8=Q1.id===D2;if(k8<(w8?41:62)&&!g8)continue;b.fromArray(Q1.origin).project(R);let O8=Math.hypot(b.x,b.y);if(!c.intersectsBox(U2[O2])){Y1.push([k8/(1+0.8*O8)*(1+0.6*Math.max(0,(b.x*X2.x+b.y*X2.y)/Math.max(O8,0.001))),O2]);continue}let B8=k8*(w8?1.32:1)/(1+0.8*O8);y2.push([g8?1/0:B8,O2])}y2.sort((O2,Q1)=>Q1[0]-O2[0]),Y1.sort((O2,Q1)=>Q1[0]-O2[0]);let{triangleBudget:N1,nearModels:m2,textureSize:X1}=r2(),O1=X1>=1024;a=[];let V1=0;if(q2)y2.length=Y1.length=0;for(let[,O2]of y2){if(a.length&&(V1+B[O2].detail>N1||a.length>=m2))continue;a.push(O2),V1+=B[O2].detail}S2=[];let u1=0;for(let[,O2]of Y1){if(S2.length>=m2/2||u1+B[O2].detail>N1*0.5)break;S2.push(O2),u1+=B[O2].detail}let i1=new Set(a);if(_2=i1,O1&&J1&&(a.length||q2)&&A2<2&&!t&&Date.now()>=e)e=1/0,v8.then(()=>u3(G,W,"","low")).then((O2)=>{if(l2)return;T(O2),t=!0,K()}).catch(()=>{e=Date.now()+30000});if(A2<0.5&&a.length)v8.then(()=>{let O2=w0();if(O2.albedo!=="materials-preview")S(O2.albedo,"art/3d/"+O2.albedo+".webp",(Q1)=>{V.palette.value=Q1});if(O2.normal)S(O2.normal,"art/3d/"+O2.normal+".webp",(Q1)=>{V.paletteNormal.value=Q1,V.paletteDetail.value=1})});if(A2<0.2&&a.some((O2)=>{return b.fromArray(B[O2].origin).project(R),u[O2]/A2>140&&(B[O2].id===D2||Math.hypot(b.x,b.y)<1)})&&!V.masonryReady.value&&!P&&a.some((O2)=>L3[B[O2].id]))P=!0,Z3("campus-masonry").then((O2)=>{V.masonry.value=O2,V.masonryReady.value=1,K()}).catch(()=>{}).finally(()=>{P=!1});let p8=null,e1=1/0;if(A2<0.125)for(let O2 of a){if(!B[O2].parts)continue;b.fromArray(B[O2].origin).project(R);let Q1=B[O2].id===D2?0:Math.hypot(b.x,b.y)*(L2.showing(O2)?0.8:1);if(Q1<0.9&&Q1<e1)e1=Q1,p8=O2}L2.update(p8);let _8=performance.now(),z8=new Set(S2);for(let O2 of a)B1[O2]=_8;let m8=[...F.keys()].filter((O2)=>!i1.has(O2)&&!T2.has(O2)).sort((O2,Q1)=>z8.has(Q1)-z8.has(O2)||B1[Q1]-B1[O2]),c8=0,U3=N1*(o2.tier==="low"?0.6:1);for(let O2 of m8)if((c8+=B[O2].detail)>U3)c2(O2);for(let[O2,Q1]of F)K2(O2,i1.has(O2)),Q1.visible=(i1.has(O2)||N[O2]>0)&&!L2.showing(O2);d2()},inspect(R){let i=B.findIndex((l)=>l.id===R);return{index:i,replaced:t2.has(i),mask:N[i],near:F.has(i),nearVisible:F.get(i)?.visible,parts:L2.showing(i),partMeshes:L2.meshes().length,desired:a.includes(i),ahead:S2.includes(i),pending:[...V2]}},streaming(){let R=(i)=>[...i].map((l)=>B[l].id);return{desired:R(a),ahead:R(S2),near:R(F.keys()),pending:R(V2),failed:R(n2),triangles:a.reduce((i,l)=>i+B[l].detail,0),inView:B.map((i,l)=>[i.id,p.intersectsBox(U2[l]),c.intersectsBox(U2[l]),Math.round(u[l]*P2[1].clientHeight/P2[2]),i.detail,N[l],t2.has(l),i.file,i.bounds.map((D2)=>Math.round(D2))]).filter((i)=>i[2]).map((i)=>i.join("|"))}},replace(R,i){let l=B.findIndex((D2)=>D2.id===R);if(l<0)return!1;if(i){if(t2.add(l),T2.delete(l),a=a.filter((D2)=>D2!==l),_2.delete(l),c2(l),N[l]=255,L2.showing(l)||L2.requested()===l)L2.update(null);E2(l,!0)}else t2.delete(l),N[l]=0,E2(l,!1);return U.needsUpdate=!0,K(),G1(),!0},clip(R,i,l){let D2=B.findIndex((A2)=>A2.id===R);if(D2<0)return!1;if(L=L.filter((A2)=>A2.owner!==D2||!i.includes(A2.box)),l)for(let A2 of i)L.push({owner:D2,box:A2});if(L.length>8)console.warn("Too many clip boxes",L.length);return L.slice(0,8).forEach((A2,y2)=>{V.clipLo.value[y2].fromArray(A2.box,0),V.clipHi.value[y2].fromArray(A2.box,3),V.clipOwner.value[y2]=A2.owner}),V.clipCount.value=Math.min(8,L.length),F2(D2),K(),!0},pick(R){let i=R.intersectObjects([...F.values()].filter((l)=>l.visible).concat(L2.meshes(),_),!1);for(let l of i){let D2=l.object.geometry.getAttribute("owner").getX(l.face.a);if(l.object.material===k&&N[D2])continue;return{id:B[D2].id,distance:l.distance}}}};return b1}function F7($,J,K,Q,I){let X=Math.ceil(2*Q/1.5),G=J-Q,Y=K-Q,D=new Float32Array(X*X).fill(-1e4),W=new Float32Array(X*X).fill(-1e4),B=new Float32Array(X*X).fill(1e4),H=(U,M)=>[Math.floor((U-G)/1.5),Math.floor((M-Y)/1.5)],N=(U,M,O,A,z,P)=>{let[V,C]=H(U,M),[E,q]=H(O,A);for(let S=Math.max(0,C);S<=Math.min(X-1,q);S++)for(let t=Math.max(0,V);t<=Math.min(X-1,E);t++){if(P&&!P(G+(t+0.5)*1.5,Y+(S+0.5)*1.5))continue;let e=S*X+t;if(z>D[e])D[e]=z}};for(let{position:U,owner:M,models:O}of $.meshes){let A=new Uint8Array(O.length);O.forEach((z,P)=>{if(I.has(z.id))A[P]=1});for(let z=0;z+8<U.length;z+=9){let P=U[z],V=U[z+2],C=U[z+3],E=U[z+5],q=U[z+6],S=U[z+8],t=Math.min(P,C,q),e=Math.max(P,C,q),T=Math.min(V,E,S),w=Math.max(V,E,S);if(e<G||t>G+X*1.5||w<Y||T>Y+X*1.5)continue;if(A[M[z/3]])continue;let k=(C-P)*(S-V)-(q-P)*(E-V);if(Math.abs(k)<0.0001)continue;let x=Math.max(U[z+1],U[z+4],U[z+7]);if(e-t<1.5&&w-T<1.5){N(t,T,e,w,x);continue}let f=Math.sign(k);N(t,T,e,w,x,(s,J2)=>f*((C-P)*(J2-V)-(s-P)*(E-V))>=-0.6&&f*((q-C)*(J2-E)-(s-C)*(S-E))>=-0.6&&f*((P-q)*(J2-S)-(s-q)*(V-S))>=-0.6)}}for(let{id:U,bounds:M}of $.boxes||[]){if(I.has(U))continue;let O=(M[3]-M[0])*0.08,A=(M[5]-M[2])*0.08;N(M[0]+O,M[2]+A,M[3]-O,M[5]-A,M[4])}for(let[U,M,O,A,z]of $.trees||[]){if(Math.abs(U-J)>Q+z||Math.abs(M-K)>Q+z)continue;let[P,V]=H(U-z,M-z),[C,E]=H(U+z,M+z);for(let q=Math.max(0,V);q<=Math.min(X-1,E);q++)for(let S=Math.max(0,P);S<=Math.min(X-1,C);S++){let t=G+(S+0.5)*1.5-U,e=Y+(q+0.5)*1.5-M;if(t*t+e*e>z*z)continue;let T=q*X+S;W[T]=Math.max(W[T],O),B[T]=Math.min(B[T],A)}}return{n:X,x0:G,z0:Y,solid:D,crown:W,crownLow:B}}function H3($,J,K,Q,I=!0){let X=Math.PI/180,G=Math.cos(Q*X),Y=[Math.sin(K*X)*G,Math.sin(Q*X),Math.cos(K*X)*G],[D,W,B,H,N,U]=J,M=Math.max(1,N-W),O=[],A=(w,k,x,f,s,J2)=>{let Y2=w*Y[0]+k*Y[2];if(Y2<0.12)return;for(let C2=0;C2<5;C2++)for(let[_,F]of[[0,2],[0.3,1.2],[0.65,0.7]]){let j=(C2+0.5)/5,b=Math.min(1.5,M*0.3);O.push([x+(s-x)*j+w*0.6,W+b+(M-b)*_*0.9,f+(J2-f)*j+k*0.6,Y2*F])}};A(0,1,D,U,H,U),A(0,-1,D,B,H,B),A(1,0,H,B,H,U),A(-1,0,D,B,D,U);for(let w=0;w<3;w++)for(let k=0;k<3;k++)O.push([D+(H-D)*(w+0.5)/3,N+0.3,B+(U-B)*(k+0.5)/3,0.35]);let{n:z,x0:P,z0:V,solid:C,crown:E,crownLow:q}=$,S=-1e4;for(let w=0;w<C.length;w++){if(C[w]>S)S=C[w];if(E[w]>S)S=E[w]}let t=1.0499999999999998/Math.max(0.2,Math.hypot(Y[0],Y[2])),e=0,T=0;for(let[w,k,x,f]of O){let s=0;for(let J2=t;;J2+=t){let Y2=w+Y[0]*J2,C2=k+Y[1]*J2,_=x+Y[2]*J2;if(C2>S)break;let F=Math.floor((Y2-P)/1.5),j=Math.floor((_-V)/1.5);if(F<0||j<0||F>=z||j>=z)break;let b=j*z+F;if(C2<C[b]+2){s=1;break}if(I&&C2<E[b]&&C2>q[b]){if(s+=0.3,s>=1){s=1;break}}}e+=s*f,T+=f}return T?e/T:0}var N3=35;function _7($,J,K,Q,{turn:I=!0,maxPitch:X=N3,turnLimit:G=45}={}){let Y=I?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((B)=>Math.abs(B)<=G):[0],D=[Q];for(let B=Math.ceil((Q+1)/5)*5;B<=X;B+=5)D.push(B);let W={azimuth:K,pitch:Q,hidden:H3($,J,K,Q),cost:0};if(W.cost=W.hidden,W.hidden<0.08)return W;for(let B of Y)for(let H of D){if(!B&&H===Q)continue;let N=H3($,J,K+B,H),U=N+0.0045*Math.abs(B)+0.006*(H-Q);if(U<W.cost)W={azimuth:K+B,pitch:H,hidden:N,cost:U}}return W}import*as a2 from"three";var O7={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},S8=48,Q8=0.9,V3=1.12,q6=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],P7=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],S6=[0.25,0.2,0.06,0.24,0.28,0.1],c3={...R2,bikeExtras:{value:1},bikeScale:{value:0.05}},j6=`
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
}`;function k6(){let $=[],J=[],K=[],Q=[];function I(U,M,O,A,z,P,V){let C=[U,M,O,A];for(let E of[0,1,2,0,2,3])$.push(...C[E]),J.push(...z),Q.push(P),K.push(...V?V[E]:[0,0])}I([-Q8,0,0],[Q8,0,0],[Q8,V3,0],[-Q8,V3,0],[0,0,1],0,[[-Q8,0],[Q8,0],[Q8,V3],[-Q8,V3]]);let X=0.31,G=1.01;I([X-0.02,G,-0.28],[X+0.02,G,-0.28],[X+0.02,G,0.28],[X-0.02,G,0.28],[0,1,0],1),I([X+0.02,G-0.025,-0.28],[X+0.02,G-0.025,0.28],[X+0.02,G+0.005,0.28],[X+0.02,G+0.005,-0.28],[1,0,0],1),I([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let Y=0.47,D=0.79,W=0.8,B=0.99,H=0.17;I([Y,W,-H],[D,W,-H],[D,B,-H],[Y,B,-H],[0,0,-1],3),I([D,W,H],[Y,W,H],[Y,B,H],[D,B,H],[0,0,1],3),I([D,W,-H],[D,W,H],[D,B,H],[D,B,-H],[1,0,0],3),I([Y,W,H],[Y,W,-H],[Y,B,-H],[Y,B,H],[-1,0,0],3),I([Y,W,-H],[Y,W,H],[D,W,H],[D,W,-H],[0,1,0],3);let N=new a2.InstancedBufferGeometry;return N.setAttribute("position",new a2.Float32BufferAttribute($,3)),N.setAttribute("normal",new a2.Float32BufferAttribute(J,3)),N.setAttribute("uv",new a2.Float32BufferAttribute(K,2)),N.setAttribute("part",new a2.Float32BufferAttribute(Q,1)),N}function w6($,J){let K=[],Q=[],I=[],X=[0.3,0.72,0.74],G=[0.17,0.55,0.47];for(let[D,W,B,H,N,U]of $){let M=-H,O=B,A=J(D,W),V=(w,k,x)=>[D+B*w+M*k,A+x,W+H*w+O*k],C=(w)=>2.3+0.55*Math.cos(Math.PI*w/U),E=(w,k,x,f)=>{let s=[k[0]-w[0],k[1]-w[1],k[2]-w[2]],J2=[x[0]-w[0],x[1]-w[1],x[2]-w[2]],Y2=[s[1]*J2[2]-s[2]*J2[1],s[2]*J2[0]-s[0]*J2[2],s[0]*J2[1]-s[1]*J2[0]],C2=Math.hypot(...Y2)||1;if(Y2[1]<0)Y2.forEach((_,F)=>Y2[F]=-Y2[F]);for(let _ of[w,k,x])K.push(..._),Q.push(...f),I.push(Y2[0]/C2,Y2[1]/C2,Y2[2]/C2)},q=(w,k,x,f,s)=>{E(w,k,x,s),E(w,x,f,s)},S=N/2,t=6,e=[...Array(7)].map((w,k)=>-U/2+U*k/6);for(let w=0;w<6;w++){let[k,x]=[e[w],e[w+1]];q(V(-S,k,C(k)),V(S,k,C(k)),V(S,x,C(x)),V(-S,x,C(x)),X)}let T=Math.max(2,Math.round(N/3.6));for(let w=0;w<=T;w++){let k=-S+0.15+(N-0.3)*w/T;for(let x of[-1,1]){let f=x*(U/2-0.25);q(V(k-0.045,f,0),V(k+0.045,f,0),V(k+0.045,f,C(f)),V(k-0.045,f,C(f)),G),q(V(k,f-0.045,0),V(k,f+0.045,0),V(k,f+0.045,C(f)),V(k,f-0.045,C(f)),G)}for(let x=0;x<6;x++){let[f,s]=[e[x],e[x+1]];q(V(k-0.04,f,C(f)-0.12),V(k+0.04,f,C(f)-0.12),V(k+0.04,s,C(s)-0.12),V(k-0.04,s,C(s)-0.12),G)}}for(let w of[-1,1]){let k=w*(U/2-0.25);q(V(-S,k,C(k)-0.2),V(S,k,C(k)-0.2),V(S,k,C(k)-0.02),V(-S,k,C(k)-0.02),G)}}let Y=new a2.BufferGeometry;return Y.setAttribute("position",new a2.Float32BufferAttribute(K,3)),Y.setAttribute("color",new a2.Float32BufferAttribute(Q,3)),Y.setAttribute("normal",new a2.Float32BufferAttribute(I,3)),Y.computeBoundingSphere(),Y}var g6=()=>new a2.ShaderMaterial({uniforms:R2,vertexColors:!0,side:a2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${F1}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function D3($){let J=Math.sin($*12.9898)*43758.5453;return J-Math.floor(J)}function A7($,J,K,Q){let I=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",X=new a2.Group;X.name="street-life",$.add(X);let G=null,Y=!1,D=null,W=null,B=null,H=null,N=!1,U=null,M="",O=()=>I?null:O7[o2.tier];function A(){if(Y||G||!O())return;Y=!0,fetch("art/environment/street-life.json").then((E)=>{if(!E.ok)throw Error("street-life");return E.json()}).then((E)=>{if(G=E,z(),U)C(...U)}).catch((E)=>{Y=!1,console.warn("Street life",E)})}function z(){let E=[],q=[],S=[],t=[],e=[];for(let[f,s,J2,Y2,C2,_,F,j,b]of G.rows){let v=S6[_]??0.25;for(let c=0;c<C2;c++){let p=D3(j*31.7+c*7.13+f*0.01);if(p>F)continue;let h=D3(p*91.3+c),Q2=D3(h*57.1+j),X2=f+J2*c*G.pitch+(Q2-0.5)*0.08,U2=s+Y2*c*G.pitch,u=b+(h-0.5)*0.32+(Q2<0.08?Math.PI:0),I2=(h-0.5)*0.24,g2=X2+Math.cos(b)*I2,q2=U2+Math.sin(b)*I2;E.push(g2),q.push(q2),S.push(K(g2,q2)),t.push(u);let V2=D3(j*3.1+Math.floor(c/6)*17.7),a=V2<v,S2=a?q6[Math.floor(V2/v*3)%3]:P7[Math.floor(h*P7.length*0.999)];e.push(Math.round(S2[0]*255),Math.round(S2[1]*255),Math.round(S2[2]*255),a||h>0.62?255:0)}}D={px:Float32Array.from(E),pz:Float32Array.from(q),py:Float32Array.from(S),yaw:Float32Array.from(t),colour:Uint8Array.from(e),count:E.length},W=new Map;for(let f=0;f<D.count;f++){let s=Math.floor(D.px[f]/S8)+","+Math.floor(D.pz[f]/S8);if(!W.has(s))W.set(s,[]);W.get(s).push(f)}let T=k6(),w=O7.high.count,k=new a2.InstancedBufferAttribute(new Float32Array(w*4),4),x=new a2.InstancedBufferAttribute(new Uint8Array(w*4),4,!0);if(k.setUsage(a2.DynamicDrawUsage),x.setUsage(a2.DynamicDrawUsage),T.setAttribute("iPose",k),T.setAttribute("iColor",x),T.instanceCount=0,B=new a2.Mesh(T,new a2.ShaderMaterial({uniforms:c3,vertexShader:j6,fragmentShader:z6,side:a2.DoubleSide})),B.frustumCulled=!1,B.visible=!1,X.add(B),G.sheds.length)H=new a2.Mesh(w6(G.sheds,K),g6()),H.layers.enable(2),X.add(H);V()}function P(E){if(!G||N===E)return;N=E;for(let q of G.hide)for(let S of J)if(S.architecture?.replace(q,E))break}function V(){let E=O();if(H)H.visible=!!E;if(P(!!E),!E&&B)B.visible=!1;M="",Q()}function C(E,q){U=[E.clone(),q];let S=O();if(!S){if(B?.visible)B.visible=!1,Q();return}if(!G){A();return}let t=q/Math.max(320,innerHeight);if(c3.bikeScale.value=t,q>S.span||t>0.12){if(B.visible)B.visible=!1,Q();return}c3.bikeExtras.value=S.extras&&q<260?1:0;let e=q*1.35+20,T=e*0.2,w=[Math.round(E.x/T),Math.round(E.z/T),Math.round(Math.log2(q)*4),S.count].join("/");if(w===M){if(!B.visible)B.visible=!0,Q();return}M=w;let k=[],x=Math.floor((E.x-e)/S8),f=Math.floor((E.x+e)/S8),s=Math.floor((E.z-e)/S8),J2=Math.floor((E.z+e)/S8);for(let j=x;j<=f;j++)for(let b=s;b<=J2;b++){let v=W.get(j+","+b);if(!v)continue;for(let c of v){let p=Math.hypot(D.px[c]-E.x,D.pz[c]-E.z);if(p<e)k.push(p,c)}}let Y2=[];for(let j=0;j<k.length;j+=2)Y2.push(j);if(Y2.length>S.count)Y2=Y2.sort((j,b)=>k[j]-k[b]).slice(0,S.count);let C2=B.geometry,_=C2.attributes.iPose,F=C2.attributes.iColor;Y2.forEach((j,b)=>{let v=k[j+1];_.array.set([D.px[v],D.py[v],D.pz[v],D.yaw[v]],b*4),F.array.set(D.colour.subarray(v*4,v*4+4),b*4)}),C2.instanceCount=Y2.length,_.clearUpdateRanges(),F.clearUpdateRanges(),_.addUpdateRange(0,Y2.length*4),F.addUpdateRange(0,Y2.length*4),_.needsUpdate=F.needsUpdate=!0,B.visible=Y2.length>0,Q()}return _1(()=>{if(G)V();else A();if(U)C(...U)}),A(),{group:X,update:C,stats:()=>({loaded:!!G,bikes:D?.count||0,shown:B?.visible?B.geometry.instanceCount:0,sheds:G?.sheds.length||0})}}async function u5($,J,K,Q){let I=()=>$.isConnected,X=(Z)=>$.querySelector("#"+Z),G=X("orbit-status"),Y=X("view"),D=X("view")?.querySelector(".sky-wash"),W=X("orbit-canvas"),B=X("place"),H=x2.MathUtils.clamp,N=x2.MathUtils.degToRad,U=x2.MathUtils.radToDeg,M={clientWidth:0,clientHeight:0};function O(){M.clientWidth=Y.clientWidth,M.clientHeight=Y.clientHeight}O();let A=new URLSearchParams(location.search).get("pixel")==="1",z=window.CAMPUS,P=new Map([...window.PKU_BUILDINGS,...z.landscapes,...z.places].map((Z)=>[Z.id,Z])),V=new x2.Raycaster,C=new x2.Vector2,E;function q(Z){K?.(!1,Z)}let S=(Z)=>m1(Z,{tries:2,onRetry:(g,o)=>console.warn("Retrying map data",o,g?.message||g)}),t=H1("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:a1}),e=[p3("art/3d/",t),S(()=>R3()),H1("data/heritage-trees.json"),H1("data/map-names.json"),S(()=>R3("art/tsinghua/")),p3("art/tsinghua/",y8("catalog")),y8("places"),H1("art/environment/scene.json?v=20261203s"),H1("art/environment/water-tiles.json"),S(()=>h0())],T=0,[w,k,x,f,s,J2,Y2,C2,_,F]=await Promise.all(e.map((Z)=>Z.then((g)=>{return Q?.(30+Math.round(36*++T/e.length),"正在载入地形与道路"),g})));Promise.all([w.geometry,J2.geometry]).then(P0);let j=w.catalog,b=J2.catalog,v=(Z,g)=>Z>=k.info.bounds[0]&&g>=k.info.bounds[1]&&Z<=k.info.bounds[2]&&g<=k.info.bounds[3],c={...k,info:{...k.info,labels:[...k.info.labels,...s.info.labels]},height:(Z,g)=>v(Z,g)?k.height(Z,g):s.height(Z,g),set:(Z,g)=>{k.set(Z,g),s.set(Z,g)}};for(let Z of Y2)if(!P.has(Z.id))P.set(Z.id,{...Z,campus:"thu"});for(let Z of f){let g=P.get(Z.id);P.set(Z.id,{...g,...Z,name:Z.guide?Z.name:g?.name||Z.name,aliases:[...new Set([...Z.aliases||[],Z.name,g?.name].filter(Boolean))]})}q7(P),P.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let p={...T7,...C7(j)};j.models=j.models.filter((Z)=>!p[Z.id]);for(let Z of Object.keys(p))P.delete(Z);for(let[Z,g]of[[j,k],[b,s]])for(let o of Z.models){let M2=g.info.offsets[o.id]??g.height(o.origin[0],o.origin[2]);o.origin[1]+=M2,o.bounds[1]+=M2,o.bounds[4]+=M2}try{E=await m1(()=>new x2.WebGLRenderer({canvas:W,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(Z){throw Object.assign(Error("WebGL initialization failed",{cause:Z}),{code:"graphics"})}L7(E.getContext());let h=A&&new URLSearchParams(location.search).get("bake")==="1";if(h)for(let Z of l1)Object.assign(r2(Z),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(h)j8("high","override");E.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let Q2=new x2.WebGLRenderTarget(1,1);n0((Z)=>{let g=E.getRenderTarget();E.setRenderTarget(Q2);try{return E.compileAsync(Z,V2,q2)}finally{E.setRenderTarget(g)}});let X2=d3({tier:o2.tier,deferClimb:!0,ceiling:o2.device?.mobile?"medium":"high"}),U2=d3({tier:"high",slowMs:25}),u=!1,I2=0,g2=!1,q2=new x2.Scene;q2.background=new x2.Color(15197654);let V2=new x2.OrthographicCamera(-100,100,100,-100,0.1,1e4),a=new j3(V2,W);function S2(Z){a.mouseButtons.LEFT=Z?x2.MOUSE.ROTATE:x2.MOUSE.PAN,a.mouseButtons.RIGHT=x2.MOUSE.ROTATE,X("pan-mode").setAttribute("aria-pressed",String(!Z)),X("rotate-mode").setAttribute("aria-pressed",String(Z));let g=A?"拖动平移":Z?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",o=A?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";Y.setAttribute("aria-label",(A?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?o:g+"。滚轮缩放。")),$.querySelector(".hint").textContent=g+"　/　滚轮缩放　/　点击建筑定位"}X("pan-mode").onclick=()=>S2(!1),X("rotate-mode").onclick=()=>S2(!0),S2(!1),a.minPolarAngle=N(25),a.maxPolarAngle=N(70),a.screenSpacePanning=!1,a.enableDamping=!1,a.rotateSpeed=0.65,a.zoomSpeed=1.05,a.zoomToCursor=!0;let n2=new Map([...j.models,...b.models].map((Z)=>[Z.id,Z]));for(let Z of P.values()){let g=Z.members?.map((o)=>n2.get(o)).filter(Boolean);if(g?.length)Z.bounds=[0,1,2].map((o)=>Math.min(...g.map((M2)=>M2.bounds[o]))).concat([3,4,5].map((o)=>Math.max(...g.map((M2)=>M2.bounds[o]))))}for(let Z of j.models)if(!P.has(Z.id))P.set(Z.id,{id:Z.id,name:"未命名建筑 "+Z.id.split("/").pop(),district:"未命名建筑"});let l2=new Intl.Collator("zh-CN",{numeric:!0}),J1=new Set(z.places.map((Z)=>Z.id)),B1=new Map;for(let Z of[...P.values()].sort((g,o)=>l2.compare(g.name,o.name))){let g=J1.has(Z.id)?"校园地标":Z.district||"建筑";if(!B1.has(g)){let o=document.createElement("optgroup");o.label=g,B1.set(g,o)}B1.get(g).append(new Option(Z.name,Z.id))}if(B1.has("校园地标"))B.append(B1.get("校园地标"));for(let[Z,g]of B1)if(Z!=="校园地标")B.append(g);let t2=!1,L=null,m=0,y,n,$2="",Z2=!1,W2,N2,E2,H2,F2,_2,G2=new x2.Group;q2.add(G2);let P2=D0(E),T2=y3(q2,[...k.info.trees,...s.info.trees,...C2.extraTrees||[],...C2.streetTrees||[],...C2.avenueTrees||[]],u2,c.height,C2.forms,()=>d.invalidate(),o2.tier==="low"?new Set(C2.streetTrees||[]):new Set,C2.hedges||[]),d=j0(q2,E,T2,C2,c.height,u2,()=>{clearTimeout(n),n=setTimeout(A1,180)},X,I),K2={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(Z)=>H2?.top(Z)},h2=p0(P,n2,J1,c,N1,X("pins"),W),L2=()=>200/V2.zoom,c2=H0(E,_,u2),d2=R7({onLost(){if(delete W.dataset.ready,cancelAnimationFrame(m),m=0,c2.stop(),o2.source!=="override"){let Z=l1.indexOf(o2.tier);if(Z>0)j8(l1[Z-1],"recovery")}q("context")},onRestored(){delete W.dataset.ready,P2.invalidate(),d.invalidate(),u2()},onGiveUp:()=>q("graphics")});if(h)window.__bake={look:(Z,g,o)=>R(new x2.Vector3(Z,0,g),45,30,o),ready:()=>Z2&&Boolean(W.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:E,scene:q2,camera:V2,controls:a,env:d,frames:P2,drawScene:(Z)=>w2(Z),render:()=>n1(),motion:(Z)=>{M1=Z}};for(let Z of["input","change"])$.addEventListener(Z,()=>P2.invalidate(),!0);function w2(Z){let g=L2(),o=g>900,{farDetail:M2}=r2(),k2=o&&(M2===0||g>1500&&M2<2),b2=!k2?1:M2===0&&g>1500?4:2;k.merge(o,b2),s.merge(o,b2),T2.coarse(k2),E2?.setWide(o),_2?.setWide(o),W2?.setWide(o),N2?.setWide(o),d.focus(a.target,V2);let v2=g>=350;if(v2)W2?.shadowPass(!0),N2?.shadowPass(!0);try{d.renderShadow()}finally{if(v2)W2?.shadowPass(!1),N2?.shadowPass(!1)}E.render(q2,Z)}function i2(){if(Z2&&t2&&I()&&!m)m=requestAnimationFrame(n1)}function u2(){P2.invalidate(),i2()}function n1(){if(m=0,!I())return;if(!d2.canDraw(E.getContext()))return;let Z=k.thematic,g=r2(),o=P2.capture(V2,(I1)=>{c.set("waterMask",!0),R2.envHeightMask.value=1;try{w2(I1)}finally{c.set("waterMask",!1),R2.envHeightMask.value=0}},M1&&!A?g.motionScale:1,g.msaa),M2=performance.now();if(M1&&g2&&o2.source!=="override"){let I1=M2-I2;if(!o2.lean&&r2().surfaceDetail&&U2.record(I1)!=="high")F8(!0),U2.reset("high"),X2.reset(o2.tier);else{let Z1=X2.record(I1);if(Z1!==o2.tier)if(l1.indexOf(Z1)>l1.indexOf(o2.tier)&&o2.lean)F8(!1),X2.reset(o2.tier);else F8(!1),U2.reset("high"),j8(Z1,"auto")}}I2=M2,g2=o.drawn;let k2=Z2&&!h&&o2.tier!=="low"&&Z.envPhysical.value&&Z.water.value&&Z.envIce.value<0.5&&L2()<850&&c2.eligible(V2)?1-x2.MathUtils.smoothstep(L2(),600,850):0;if(c2.present(V2,o,k2),h2.render(V2,Y,L2(),$2,K2),!W.dataset.ready)W.dataset.ready="true",G.textContent="",K?.(!0),A0();if(K2.coordinates){let{x:I1,z:Z1}=a.target,[T1,s1,Z8,E1]=s.info.bounds,S1=I1>=T1&&I1<=Z8&&Z1>=s1&&Z1<=E1;X("ground-readout").textContent=(116.304+I1/85403.82).toFixed(5)+"° E　"+(39.992-Z1/111034.48).toFixed(5)+"° N"+(S1?"　地形约 "+(c.height(I1,Z1)+c.info.datum).toFixed(1)+" m":"")}let b2=U(a.getAzimuthalAngle()),v2=90-U(a.getPolarAngle()),J8=U(Math.atan2(Math.sin(N(b2)),Math.sin(N(v2))*Math.cos(N(b2))));X("north").style.transform="rotate("+J8+"deg)",X("angle").value="俯角 "+Math.round(v2)+"°";let p1=A?"":(0.12+0.88*x2.MathUtils.smoothstep(L2(),220,1500)).toFixed(2);if(D&&D.style.opacity!==p1)D.style.opacity=p1;W.dataset.azimuth=b2.toFixed(2),W.dataset.pitch=v2.toFixed(2),W.dataset.span=L2().toFixed(2)}let M1=!1,k1;function D1(){if(!Z2||!t2||!I()||y)return;y=setTimeout(()=>{if(y=0,!I())return;V2.updateMatrixWorld();let Z=L2()/Math.max(1,M.clientHeight),g=(M.clientWidth+M.clientHeight)*Z;for(let o of[k,s])o.detail(Z,a.target,g);E2?.detail(Z),W2?.update(V2,M,L2(),$2),N2?.update(V2,M,L2(),$2),H2?.update(V2,M,L2()),T2.update(a.target,L2()),F2?.update(a.target,L2())},M1?150:85)}function A1(){if(!I())return;let Z=new URLSearchParams;if(d.write(Z),$2)Z.set("place",$2);if(o2.source==="override")Z.set("quality",o2.tier);Z.set("at",[a.target.x,a.target.y,a.target.z].map((o)=>o.toFixed(1)).join(",")),Z.set("orbit",[U(a.getAzimuthalAngle()),90-U(a.getPolarAngle()),L2()].map((o)=>o.toFixed(1)).join(",")),history.replaceState(null,"","#"+Z),J?.();let g=X("pixel-link");if(g.setAttribute("data-camera-link",""),g.href="index.html?pixel=1#"+Z,X("atlas-link").href="pixel.html#"+Z,A)$.querySelector("nav [data-resume=orbit]").href="index.html#"+Z}function G1(){if(L)L=null,T2.cut(null)}function b1(){if(L&&($2!==L.id||L2()>320||Math.hypot(a.target.x-L.x,a.target.z-L.z)>45))G1();V0(V2,a,s.info.bounds),i2(),D1(),clearTimeout(n),n=setTimeout(A1,220)}a.addEventListener("change",b1);function R(Z,g,o,M2){let k2=N(A?45:g),b2=N(A?30:H(o,20,65));a.target.copy(Z),V2.position.set(Z.x+3600*Math.sin(k2)*Math.cos(b2),Z.y+3600*Math.sin(b2),Z.z+3600*Math.cos(k2)*Math.cos(b2)),V2.zoom=H(200/M2,a.minZoom,a.maxZoom),V2.updateProjectionMatrix(),a.update(),b1()}let i=new x2.Vector2;function l(){if(!I())return;let{clientWidth:Z,clientHeight:g}=M,o=Z/g;V2.left=-100*o,V2.right=100*o,V2.top=100,V2.bottom=-100,a.minZoom=200/Math.max(5700,6000/o),a.maxZoom=50;let M2=r2(),k2=A?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,M2.maxDpr,Math.sqrt(M2.pixelBudget/(Z*g)));W.style.imageRendering=A?"pixelated":"auto";let b2=E.getSize(i);if(E.getPixelRatio()!==k2||b2.x!==Z||b2.y!==g)E.setPixelRatio(k2),E.setSize(Z,g,!1);P2.invalidate(),V2.updateProjectionMatrix(),b1()}a.addEventListener("start",()=>{if(clearTimeout(k1),M1)return;M1=!0,$.classList.add("manipulating")}),a.addEventListener("end",()=>{clearTimeout(k1),k1=setTimeout(()=>{if(M1=!1,$.classList.remove("manipulating"),g2=!1,o2.lean&&!u)F8(!1),U2.reset("high");if(o2.source!=="override"){let Z=X2.settle();if(l1.indexOf(Z)>l1.indexOf(o2.tier))F8(!1),U2.reset("high"),j8(Z,"auto")}if(!I())return;if(r2().motionScale<1)P2.invalidate();D1(),i2()},360)});let D2=null,A2=null,y2=null,Y1=()=>{return D2??=[...k.info.trees,...s.info.trees,...C2.extraTrees||[],...C2.streetTrees||[],...C2.avenueTrees||[]].map(([,Z,g,o])=>{let M2=c.height(Z,g);return[Z,g,M2+8.3*o,M2+2.6*o,3.4*o]}),A2??=G8.flatMap((Z)=>Z.replaces.map((g)=>n2.get(g)).filter(Boolean).map((g)=>({id:g.id,bounds:g.bounds}))),{boxes:A2,trees:D2}};function N1(Z){if(Z==="thu/avenue"){e1("avenue");return}let g=P.get(Z),o=g?.bounds?g.members.map((E1)=>n2.get(E1)).filter(Boolean):null,M2=n2.get(Z)||(o?{bounds:g.bounds}:null);if(!g)return;$2=Z,B.value=Z,y2=null,G1();let k2=G8.find((E1)=>E1.place===Z&&E1.at),b2,v2;if(M2)v2=M2.bounds,b2=o?new x2.Vector3((v2[0]+v2[3])/2,v2[1],(v2[2]+v2[5])/2):new x2.Vector3(...M2.origin);else if(k2){let[E1,S1]=k2.at,f1=c.height(E1,S1),g1=k2.radius;b2=new x2.Vector3(E1,f1+1,S1),v2=[E1-g1*0.7,f1,S1-g1*0.7,E1+g1*0.7,f1+Math.max(3,Math.min(10,g1*0.6)),S1+g1*0.7]}else b2=h2.anchor(g),v2=[b2.x-3,b2.y-0.5,b2.z-3,b2.x+3,b2.y+3,b2.z+3];let J8=Math.max(0.95,Y.clientWidth/Y.clientHeight),p1=Math.hypot(v2[3]-v2[0],v2[5]-v2[2]),I1=v2[4]-v2[1],Z1=Math.max(22,1.24*p1/J8,1.2*(p1*0.48+I1*0.85));if(!M2&&!k2)Z1=Z==="relation/21716245"?320:135;let T1=f3(Z)||(o?.length?f3(o[0].id):null),s1=T1?T1.azimuth:M2||k2?0:U(a.getAzimuthalAngle()),Z8=T1?T1.tilt:M2||k2?30:Math.min(45,90-U(a.getPolarAngle()));if(T1)Z1=Math.max(Z1,30);if(T1?.extent)Z1=T1.extent;if((M2||k2)&&!A){let E1=[W2?.surfaces(),N2?.surfaces()].filter(Boolean);y2=E1.length<2?{id:Z}:null;let S1=F7({meshes:E1,...Y1()},(v2[0]+v2[3])/2,(v2[2]+v2[5])/2,Math.min(260,Math.max(90,Z1*1.6)),new Set([Z,...(o||[]).map((g1)=>g1.id)])),f1=_7(S1,v2,s1,H(Z8,25,N3),{turn:!0,maxPitch:N3,turnLimit:T1?45:180});if(s1=f1.azimuth,Z8=f1.pitch,f1.hidden-H3(S1,v2,s1,Z8,!1)>0.08){let g1=N(s1);L={id:Z,x:(v2[0]+v2[3])/2,z:(v2[2]+v2[5])/2,dx:Math.sin(g1),dz:Math.cos(g1),r:Math.max(4,0.35*p1),length:45},T2.cut(L)}}if(R(b2,s1,Z8,Z1),y2)y2.view=V2.position.clone(),y2.zoom=V2.zoom}let m2=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],X1=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],O1=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],V1=()=>Y.clientWidth<Y.clientHeight||Y.clientHeight<600;function u1(){let Z=Y.getBoundingClientRect(),g=0,o=0;for(let M2 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let k2=M2.getBoundingClientRect();if(!k2.height||k2.bottom<Z.top||k2.top>Z.bottom)continue;if((k2.top+k2.bottom)/2-Z.top<Z.height/2){if(!M2.matches(".location")||V1()&&k2.width>0.35*Z.width)g=Math.max(g,k2.bottom-Z.top)}else o=Math.max(o,Z.bottom-k2.top)}return{height:Z.height,top:g,bottom:o,free:H((Z.height-g-o)/Z.height,0.5,1)}}function i1(Z,{pitch:g,from:o,to:M2,prefer:k2,side:b2,cost:v2,depth:J8=1.06}){let p1=Y.clientWidth/Y.clientHeight,I1=N(g),Z1=null,{height:T1,top:s1,bottom:Z8,free:E1}=u1();for(let f8=o;f8<=M2;f8+=5){let K8=N(f8),o8=[Math.sin(K8)*Math.cos(I1),Math.sin(I1),Math.cos(K8)*Math.cos(I1)],G3=[Math.cos(K8),-Math.sin(K8)],I3=[o8[1]*-Math.sin(K8),o8[2]*Math.cos(K8)-o8[0]*-Math.sin(K8),-o8[1]*Math.cos(K8)],n8=1/0,i8=-1/0,s8=1/0,r8=-1/0;for(let[$0,J0]of Z){let Z0=$0*G3[0]+J0*G3[1],K0=$0*I3[0]+J0*I3[2];n8=Math.min(n8,Z0),i8=Math.max(i8,Z0),s8=Math.min(s8,K0),r8=Math.max(r8,K0)}let t3=Math.max((r8-s8)*J8/E1,(i8-n8)*b2/p1),e3=t3*(1+v2*Math.abs(f8-k2));if(!Z1||e3<Z1.cost)Z1={a:f8,cost:e3,extent:t3,cx:(n8+i8)/2,cy:(s8+r8)/2,xs:G3,up:I3}}let{xs:S1,up:f1,cx:g1}=Z1,r3=Z1.cy+(s1-Z8)/2/T1*Z1.extent,a3=S1[0]*f1[2]-S1[1]*f1[0],g7=new x2.Vector3((g1*f1[2]-S1[1]*r3)/a3,0,(S1[0]*r3-g1*f1[0])/a3);R(g7,Z1.a,g,Z1.extent)}function t1(){if($2="",B.value="",V1()){i1([...X1,...O1],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let Z=Y.clientWidth/Y.clientHeight;i1(m2,{pitch:59,from:-40,to:50,prefer:10,side:Z<1?1.1:1.04,cost:Z<1?0.001:0.003})}function p8(){let Z=new URLSearchParams(location.hash.slice(1)),g=p[Z.get("place")]||Z.get("place"),o=E7(location.hash);if(o)j8(o,"override"),o2.source="override",X2.reset(o);if(Z.get("detail")==="lean"||Z.get("detail")==="full")u=!0,F8(Z.get("detail")==="lean");d.restore(Z);let M2=Z.get("at")?.split(",").map(Number),k2=Z.get("orbit")?.split(",").map(Number);if(M2?.length===3&&k2?.length===3&&[...M2,...k2].every(Number.isFinite)&&k2[2]>0){$2=P.has(g)?g:"",B.value=$2,R(new x2.Vector3(H(M2[0],s.info.bounds[0],s.info.bounds[2]),H(M2[1],-10,100),H(M2[2],s.info.bounds[1],s.info.bounds[3])),k2[0],k2[1],k2[2]);return}if(Z.get("view")==="avenue"){e1("avenue");return}if(Z.get("view")==="thu"){e1("thu");return}if(Z.get("view")==="pku"){e1("pku");return}if(Z.get("view")==="all"){t1();return}if(P.has(g)){N1(g);return}t1()}function e1(Z){if($2="",B.value="",Z==="all"){t1();return}if(Z==="avenue"){R(new x2.Vector3(575,0,-950),0,64,Math.max(3470,850*Y.clientHeight/Y.clientWidth));return}if(V1()){if(Z==="thu")i1(O1,{pitch:55,from:-25,to:25,prefer:10,side:1.06,cost:0.002});else i1(X1,{pitch:55,from:-10,to:40,prefer:20,side:1.1,cost:0.002});return}if(Z==="thu")R(new x2.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*Y.clientHeight/Y.clientWidth));else R(new x2.Vector3(-130,0,0),38,53,Math.max(1680,2540*Y.clientHeight/Y.clientWidth))}X("campus-view").onchange=(Z)=>{e1(Z.target.value),Z.target.value=""},k.onChange(u2),s.onChange(u2),q2.add(k.mesh,s.mesh);let _8=0;function z8(){if(_8++,Q?.(_8===2?96:85,_8===2?"正在绘制首帧":"正在组装校园建筑"),_8===2){if(d.invalidate(),Z2=!0,y2&&$2===y2.id&&y2.view?.equals(V2.position)&&V2.zoom===y2.zoom)N1(y2.id)}D1(),u2()}if(W2=m3(G2,w,u2,z8,q,k.thematic,"art/3d/",I),N2=m3(G2,J2,u2,z8,q,s.thematic,"art/tsinghua/",I),H2=V7(G2,[{campus:"pku",models:j.models,architecture:W2},{campus:"thu",models:b.models,architecture:N2}],c.height,u2,()=>d.invalidate()),F2=A7(q2,[{campus:"pku",architecture:W2},{campus:"thu",architecture:N2}],c.height,u2),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:W2,thuArchitecture:N2,landmarks:H2,streetLife:F2,scene:q2,camera:V2};E2=u0(q2,k,u2,c.height,F);let m8=L0();_2=R0(q2,s,m8,u2),Promise.allSettled([F.heavy,m8,T2.loaded]).then(O0);let c8,U3=new Promise((Z)=>{c8=Z});Promise.all([t8,U3]).then(()=>{let Z=[W2,N2].filter((g)=>g.inView(V2)).map((g)=>g.requestAppearance());return Promise.allSettled(Z)}).then(F0),Q?.(74,"正在组装校园建筑");{let Z=new x2.WebGLRenderTarget(1,1);E.setRenderTarget(Z),E.compileAsync(q2,V2).catch(()=>{}).finally(()=>Z.dispose()),E.setRenderTarget(null)}let O2=X("zone-legend"),Q1=X("zone-list"),k8=[[k,E2.data.districts],[s,s.info.districts]].flatMap(([Z,g])=>g.map((o,M2)=>{let k2=[1,3,5].map((v2)=>parseInt(o.color.slice(v2,v2+2),16)/255);Z.thematic.zoneColors.value[M2].set(...k2);let b2=document.createElement("button");return b2.type="button",b2.textContent=o.name,b2.style.setProperty("--zone",o.color),Q1.append(b2),b2.setAttribute("aria-pressed","false"),b2.onclick=()=>{Q1.querySelectorAll("button").forEach((T1)=>T1.setAttribute("aria-pressed",String(T1===b2))),k.set("activeZone",-1),s.set("activeZone",-1),Z.set("activeZone",M2+1),$2="",B.value="";let[v2,J8,p1,I1]=o.bounds,Z1=new x2.Vector3((v2+p1)/2,c.height(...o.center),(J8+I1)/2);R(Z1,0,64,Math.max((p1-v2)*Y.clientHeight/Y.clientWidth,I1-J8)*1.28+35)},{name:o.name,pt:new x2.Vector3(o.center[0],c.height(...o.center)+2,o.center[1])}}));function w8(){c.set("activeZone",0),Q1.querySelectorAll("button").forEach((Z)=>Z.setAttribute("aria-pressed","false")),t1()}X("drive-arrows").onchange=(Z)=>{E2.guide.visible=Z.target.checked,_2.guide.visible=Z.target.checked,u2()},X("zone-all").onclick=w8,X("districts").onchange=(Z)=>{let g=Z.target.checked;if(O2.hidden=!g,c.set("districtView",g),K2.zones=g?k8:null,g)w8();A8(),u2()};let g8=new x2.BufferGeometry,O8=[];for(let[Z,g]of x.points)O8.push(Z,c.height(Z,g)+0.15,g);g8.setAttribute("position",new x2.Float32BufferAttribute(O8,3));let B8=new x2.Points(g8,new x2.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));B8.visible=!1,B8.renderOrder=3,q2.add(B8),new ResizeObserver(()=>{O(),l()}).observe(Y),_1(()=>{X2.reset(o2.tier),l(),D1(),u2()});function W8(Z,g=0){R(a.target.clone(),U(a.getAzimuthalAngle())+Z,90-U(a.getPolarAngle())+g,L2())}function d8(Z){V2.zoom=H(V2.zoom*Z,a.minZoom,a.maxZoom),V2.updateProjectionMatrix(),a.update(),b1()}B.onchange=()=>{let Z=B.value;if(X("find-place").value)X("find-place").value="",E8();Z?N1(Z):t1()},X("fit").onclick=t1,X("north").onclick=()=>W8(-U(a.getAzimuthalAngle())),X("plus").onclick=()=>d8(1.35),X("minus").onclick=()=>d8(0.7407407407407407),X("turn-left").onclick=()=>W8(-45),X("turn-right").onclick=()=>W8(45);let d1=X("map-layers"),P8=X("layers-button"),M3;function x8(Z){if(J3(d1,P8,Z),!Z)return;let g=P.get($2),o=X("place-evidence");if(o.replaceChildren(),!g?.source)return;M3??=fetch("data/appearance-references.json").then((M2)=>{if(!M2.ok)throw Error(M2.status);return M2.json()}).catch(()=>{return M3=null,{}}),M3.then((M2)=>{let k2=M2[g.id];if(!k2||$2!==g.id||d1.hidden||!o.isConnected)return;let b2=document.createElement("p");if(b2.textContent=k2.note+" ",k2.url){let v2=document.createElement("a");v2.href=k2.url,v2.target="_blank",v2.rel="noreferrer",v2.textContent="复核资料",b2.append(v2)}o.querySelector("[data-appearance]")?.remove(),b2.dataset.appearance="",o.append(b2)}),o.append(document.createTextNode(g.name+(g.heightNote?" · "+g.heightNote:"")+"。"+(g.formNote||"")+" "));for(let[M2,k2]of[[g.source,"位置来源"],[g.guide,g.heightNote?"标高依据":"校方导览"],[g.formSource,"立面资料"]]){if(!M2||!/^https?:/.test(M2))continue;let b2=document.createElement("a");b2.href=M2,b2.target="_blank",b2.rel="noreferrer",b2.textContent=k2,o.append(b2," ")}}P8.onclick=()=>x8(P8.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(Z)=>{if(!d1.hidden&&!d1.contains(Z.target)&&!P8.contains(Z.target)&&!($3()&&Z.target.closest("#orbit-canvas,#pins"))&&!Z.target.closest(".zoom,.orientation"))x8(!1)}),P8.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")x8(!1)}),d1.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")x8(!1),P8.focus()});function A8(){let Z=Number(X("basemap").value),g=Z===0,o=g&&!K2.contours;X("terrain-note").hidden=!K2.contours,K2.flat=!o,d.physical(o&&!X("districts").checked&&!d1.querySelector("[data-layer=canopyHeights]").checked&&!d1.querySelector("[data-layer=compareWater]").checked),c.set("baseline",Z),G2.visible=o;let M2=d1.querySelector("[data-layer=roads]").checked;if(E2.roads.visible=g&&M2,_2.roads.visible=o&&M2,E2.sports.visible=g,_2.sports.visible=o,T2.group.visible=o&&X("trees").checked,X("trees").disabled=!o,X("outline-control").hidden=g,X("baseline-credit").hidden=g,X("raster-credit").hidden=g,X("raster-credit").textContent=Z===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",Z===3)X("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(Z===1)X("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(Z===2)X("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";u2()}X("source-photo").addEventListener("click",()=>{let{x:Z,z:g}=a.target,o=Math.max(55,Math.min(650,L2()*0.54)),M2=[116.304+(Z-o)/85403.82,39.992-(g+o)/111034.48,116.304+(Z+o)/85403.82,39.992-(g-o)/111034.48],k2=new URLSearchParams({bbox:M2.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});X("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+k2}),X("imagery-link").addEventListener("click",()=>{let{x:Z,z:g}=a.target,o=new URL("https://www.arcgis.com/apps/mapviewer/index.html");o.search=new URLSearchParams({basemap:"satellite",center:[116.304+Z/85403.82,39.992-g/111034.48].map((M2)=>M2.toFixed(6)).join(","),level:"18"}),X("imagery-link").href=o.href}),X("basemap").onchange=A8,X("outlines").onchange=(Z)=>{c.set("outlines",Z.target.checked),u2()},X("trees").onchange=A8,X("name-density").onchange=(Z)=>{K2.density=Z.target.value,u2()},X("history-trees").onchange=(Z)=>{B8.visible=Z.target.checked,X("history-legend").hidden=!B8.visible,u2()},X("coordinates").onchange=(Z)=>{K2.coordinates=Z.target.checked,X("ground-readout").hidden=!Z.target.checked,X("map-centre").hidden=!Z.target.checked,u2()},X("laser-points").onchange=(Z)=>{K2.laser=Z.target.checked,u2()};for(let Z of d1.querySelectorAll("[data-layer]"))Z.onchange=()=>{let g=Z.dataset.layer;if(c.set(g,Z.checked),g==="roads")E2.roads.visible=Z.checked&&Number(X("basemap").value)===0,_2.roads.visible=E2.roads.visible&&!K2.contours;if(g==="contours")K2.contours=Z.checked,X("height-legend").hidden=!Z.checked,A8();if(g==="canopyHeights"||g==="compareWater")A8();if(g==="canopyHeights")X("canopy-legend").hidden=!Z.checked;if(g==="compareWater")X("water-legend").hidden=!Z.checked;u2()};X("contour-step").onchange=(Z)=>{K2.interval=Number(Z.target.value),c.set("interval",K2.interval),d1.querySelector("[data-layer=contours]").checked=!0,c.set("contours",!0),K2.contours=!0,X("height-legend").hidden=!1,A8(),u2()};let w1=X("find-place"),b8=[...B.options].filter((Z)=>Z.value),j7=new Map(b8.map((Z)=>[Z.value,Z])),z7=(Z)=>!!G8.find((g)=>g.place===Z||g.replaces.includes(Z)||g.clip?.model===Z)||!!P.get(Z)?.members?.some((g)=>G8.some((o)=>o.replaces.includes(g))),k7=S7(b8.map((Z)=>P.get(Z.value)||{id:Z.value,name:Z.textContent}),{landmark:z7,featured:(Z)=>J1.has(Z.id)||!!Z.major}),H8=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),P1=X("place-matches"),l3=new Map(b8.map((Z)=>[Z,Z.parentElement])),l8=!1;function o3(Z){if(!Z)return;if(w1.value="",P1.hidden=!0,E8(),N1(Z.value),w1.blur(),P1.contains(document.activeElement))Y.focus({preventScroll:!0})}function E8(){let Z=w1.value.trim().toLowerCase(),g=Z?k7(Z).map((o)=>j7.get(o.id)):b8;if(H8.matches&&!P1.hidden)P1.hidden=!Z;if(H8.matches&&Z&&document.activeElement===w1){P1.replaceChildren();for(let o of g.slice(0,8)){let M2=document.createElement("button"),k2=document.createElement("small");M2.type="button",M2.append(o.textContent),k2.textContent=l3.get(o).label,M2.append(k2),M2.onclick=()=>o3(o),P1.append(M2)}if(!g.length){let o=document.createElement("p");o.textContent="没有匹配的地点",P1.append(o)}P1.hidden=!1}if(!H8.matches||l8){if(Z||l8){for(let o of B1.values())o.replaceChildren();for(let o of H8.matches?b8:g)l3.get(o).append(o)}l8=!!Z&&!H8.matches,B.options[0].textContent=Z&&!g.length?"没有匹配的地点":"浏览校园",B.value=l8?"":$2}return g[0]}function n3(){if(H8.matches&&document.activeElement===w1)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",n3),w1.onfocus=()=>{n3(),E8()},w1.oninput=E8,w1.onkeydown=(Z)=>{if(Z.isComposing)return;if(Z.key==="Enter")o3(E8()),Z.preventDefault();if(Z.key==="ArrowDown"&&!P1.hidden)Z.preventDefault(),P1.querySelector("button")?.focus();if(Z.key==="Escape")P1.hidden=!0,w1.blur()};let i3=(Z)=>{if(!P1.contains(Z.relatedTarget)&&Z.relatedTarget!==w1)P1.hidden=!0};w1.addEventListener("focusout",i3),P1.addEventListener("focusout",i3),P1.onkeydown=(Z)=>{if(Z.key==="Escape"){w1.focus(),P1.hidden=!0;return}if(Z.key==="ArrowDown"||Z.key==="ArrowUp")Z.preventDefault(),(Z.key==="ArrowDown"?Z.target.nextElementSibling:Z.target.previousElementSibling||w1)?.focus()},H8.addEventListener("change",()=>{P1.hidden=!0,E8()});let $8=null;W.addEventListener("pointerdown",(Z)=>{$8=Z.isPrimary&&Z.button===0&&!Z.shiftKey?[Z.clientX,Z.clientY]:null}),W.addEventListener("pointercancel",()=>$8=null),W.addEventListener("pointermove",(Z)=>{if($8&&Math.hypot($8[0]-Z.clientX,$8[1]-Z.clientY)>4)$8=null});function s3(Z,g){if(!Z2||!G2.visible)return;let o=W.getBoundingClientRect();C.set((Z-o.left)/o.width*2-1,1-(g-o.top)/o.height*2),V.setFromCamera(C,V2);let M2=[W2.pick(V),N2.pick(V),H2.pick(V)].filter(Boolean).sort((k2,b2)=>k2.distance-b2.distance)[0];if(M2)N1(M2.id)}W.addEventListener("pointerup",(Z)=>{if($8)s3(Z.clientX,Z.clientY);$8=null});let w7=Q0(W,{read:()=>({x:a.target.x,z:a.target.z,heading:U(a.getAzimuthalAngle()),pitch:90-U(a.getPolarAngle()),span:L2()}),apply:(Z)=>R(new x2.Vector3(Z.x,a.target.y,Z.z),Z.heading,Z.pitch,Z.span),limits:()=>({min:200/a.maxZoom,max:200/a.minZoom}),fixed:()=>A,start:()=>a.dispatchEvent({type:"start"}),end:()=>a.dispatchEvent({type:"end"}),pick:s3});return window.addEventListener("keydown",(Z)=>{if(!I()||Z.target.closest?.("select,input,a,button")||Z.ctrlKey||Z.metaKey)return;switch(Z.key){case"ArrowLeft":W8(-10);break;case"ArrowRight":W8(10);break;case"ArrowUp":W8(0,5);break;case"ArrowDown":W8(0,-5);break;case"+":case"=":d8(1.25);break;case"-":d8(0.8);break;case"Home":t1();break;default:return}Z.preventDefault()}),W.addEventListener("webglcontextlost",(Z)=>{Z.preventDefault(),d2.lose()}),W.addEventListener("webglcontextrestored",()=>d2.restore()),{resume(Z){let g=new URLSearchParams(location.search).get("pixel")==="1",o=g&&new URLSearchParams(location.search).get("panel")==="weather"&&(!t2||Z);A=g,a.enableRotate=!A,$.classList.toggle("fixed-projection",A),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",A);for(let k2 of $.querySelectorAll("nav a"))if(k2.dataset.resume===(A?"pixel":"orbit"))k2.setAttribute("aria-current","page");else k2.removeAttribute("aria-current");if(A)S2(!1);else S2(X("rotate-mode").getAttribute("aria-pressed")==="true");if(X("north").disabled=A,A)document.title="云上校园 · 等距模式";if(d.resume(),O(),l(),!t2)R(new x2.Vector3,40,34,320),t2=!0,Z=!0;if(Z)p8();if(c8(),o&&X("env-panel").hidden)X("env-button").click();A1(),D1(),u2()},suspend(){if(w7.cancel(),d.suspend(),P2.release(),c2.release(),clearTimeout(k1),M1=!1,$.classList.remove("manipulating"),clearTimeout(n),clearTimeout(y),y=0,cancelAnimationFrame(m),m=0,x8(!1),X("env-button").getAttribute("aria-expanded")==="true")X("env-button").click()},flush:A1}}export{u5 as mountOrbit};
