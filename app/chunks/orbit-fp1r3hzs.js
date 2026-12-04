import{a as l1,b as B0,c as A7,d as E7,e as L7,f as R7}from"./app-446gnjqa.js";import{na as j3,oa as v1,pa as B1,qa as P7}from"./app-dn7nty7x.js";import{ra as I3,sa as C0,ta as w8,ua as N8,va as B8,wa as F3}from"./app-ha0a1hev.js";import{Ka as e8,La as t1,Ma as d2,Na as n2,Oa as L8,Pa as b8,Qa as F1,Ra as _7,Sa as O7,Ta as u3,Va as $3}from"./app-fx526gat.js";import{Qb as a}from"./app-hzhcsjbp.js";function J0($,J,K,B,G){let X=K.heading*Math.PI/180,I=K.span/G,Y=($-B/2)*I,W=(J-G/2)*I/Math.sin(K.pitch*Math.PI/180);return[Y*Math.cos(X)+W*Math.sin(X),W*Math.cos(X)-Y*Math.sin(X)]}function Z0([$,J]){let K=J.x-$.x,B=J.y-$.y;return{x:($.x+J.x)/2,y:($.y+J.y)/2,distance:Math.max(1,Math.hypot(K,B)),angle:Math.atan2(B,K)}}function z7($,J,K){if(K)return"transform";let[B,G]=J.map((Y,W)=>({x:Y.x-$[W].x,y:Y.y-$[W].y})),X=Math.hypot(B.x+G.x,B.y+G.y)/2,I=Math.hypot(B.x-G.x,B.y-G.y)/2;if(X>=5&&X>I*1.4&&B.x*G.x+B.y*G.y>0)return"orbit";if(I>=5)return"transform";return null}function k7($,J,K,B,G,X,I,Y){let W={...$},N=J[0],Q=K[0];if(K.length===2){if(N=Z0(J),Q=Z0(K),B==="orbit")return W.heading-=(Q.x-N.x)*0.3,W.pitch=Math.max(20,Math.min(65,$.pitch-(Q.y-N.y)*0.22)),W;W.span=Math.min(Y.max,Math.max(Y.min,$.span*N.distance/Q.distance));let M=Q.angle-N.angle;if(!G)W.heading+=Math.atan2(Math.sin(M),Math.cos(M))*180/Math.PI}let V=J0(N.x,N.y,$,X,I),U=J0(Q.x,Q.y,W,X,I);return W.x+=V[0]-U[0],W.z+=V[1]-U[1],W}function K0($,{read:J,apply:K,limits:B,fixed:G,start:X,end:I,pick:Y}){let W=new Map,N=[],Q=[],V=null,U=null,M=0,D=()=>Array.from(W.values());function F(){if(cancelAnimationFrame(M),M=0,!W.size||W.size>2)return;let k=D();if(k.every((j,e)=>j.x===N[e].x&&j.y===N[e].y))return;if(k.length===2){let j=z7(Q,k,G());if(j)V=j,Q=k;if(!V)return}if(k.length===1&&U)return;K(k7(J(),N,k,V,G(),$.clientWidth,$.clientHeight,B())),N=k}function E(){N=D(),Q=N,V=null}function f(k){let j=$.getBoundingClientRect();return{x:k.clientX-j.left,y:k.clientY-j.top}}function O(k){if(k.pointerType!=="touch")return;k.stopImmediatePropagation(),F();let j=f(k);if(U=W.size===0?j:null,!W.size)X();W.set(k.pointerId,j),$.setPointerCapture(k.pointerId),E()}function H(k){if(!W.has(k.pointerId))return;k.stopImmediatePropagation();let j=f(k);if(U&&Math.hypot(U.x-j.x,U.y-j.y)>4)U=null;if(W.set(k.pointerId,j),!M)M=requestAnimationFrame(F)}function T(k){if(!W.has(k.pointerId))return;if(k.stopImmediatePropagation(),k.type==="pointerup")H(k);else U=null;if(F(),W.delete(k.pointerId),E(),!W.size){if(I(),U)Y(k.clientX,k.clientY)}U=null}function C(){cancelAnimationFrame(M),M=0,U=null;let k=[...W.keys()];W.clear(),E();for(let j of k)if($.hasPointerCapture(j))$.releasePointerCapture(j);if(k.length)I()}for(let[k,j]of Object.entries({pointerdown:O,pointermove:H,pointerup:T,pointercancel:T,lostpointercapture:T}))$.addEventListener(k,j,!0);return window.addEventListener("blur",C),{cancel:C}}import*as J1 from"three";import*as o2 from"three";var T2={envSun:{value:new o2.Vector3(0,1,0)},envBeam:{value:new o2.Vector3(1,1,1)},envSky:{value:new o2.Vector3(0.7,0.7,0.7)},envGround:{value:new o2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new o2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new o2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new o2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new o2.Vector4},envPhenology:{value:new o2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new o2.Vector3},envFocus:{value:new o2.Vector3},envEye:{value:new o2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new o2.Matrix4},envTopInfo:{value:new o2.Vector4(640,200,0,0)}},w7=[0.085,0.16,0.33],g7=[0.05,0.06,0.07];function X0($,J){let K=Math.max($,-3),B=1/(Math.sin(K*Math.PI/180)+0.15*Math.pow(K+3.885,-1.253));return w7.map((G,X)=>Math.exp(-(G+g7[X]*(1+4*J))*B))}function G3({alt:$,cloud:J,rain:K,snow:B,haze:G,day:X,twilight:I,daylight:Y}){let W=(n,L)=>Math.exp(-(((X-n)/L)**2)),N=W(205,60),Q=W(15,50)+W(365,50),V=0.08+0.1*N-0.03*Q+0.6*G+0.15*K,U=X0(60,V),D=X0($,V).map((n,L)=>n/U[L]),F=Math.min(1,Math.max(0,($+0.25)/4.25)),E=F*F*(3-2*F),O=[0.92+0.06*Y,0.89+0.06*Y,0.84+0.06*Y].map((n,L)=>n*D[L]**0.6*E*(1-J*0.94)),H=J*I*(0.3+0.08*Y-0.07*K+0.06*B),T=(0.72-0.14*Y*(1-J))*(1-J)+J,C=[(0.46+0.23*I+0.17*Y)*T+H,(0.55+0.14*I+0.205*Y)*T+H*0.97,(0.69+0.25*Y)*T+H*0.9],k=C[0]*0.3+C[1]*0.59+C[2]*0.11,j=Math.min(1,V*0.9+G*0.6);C=C.map((n,L)=>n*(1-j)+k*[1.03,1,0.96][L]*j);let e=C.map((n,L)=>n*[0.7,0.66,0.56][L]+O[L]*0.16*[1,0.96,0.88][L]);return{beam:O,sky:C,ground:e}}function Y0($,J,K){let B=null,G=0,X=new o2.OrthographicCamera;X.layers.set(2);let I=new o2.Color(16777215);return{render(Y,W,N){if(G!==N)B?.dispose(),B=new o2.WebGLRenderTarget(N,N,{minFilter:o2.NearestFilter,magFilter:o2.NearestFilter,generateMipmaps:!1}),G=N;let Q=new o2.Box3().setFromPoints(W),V=Q.getCenter(new o2.Vector3);X.position.set(V.x,Q.max.y+10,V.z),X.up.set(0,0,-1),X.lookAt(V.x,Q.min.y,V.z),X.updateMatrixWorld();let U=Math.max(Q.max.x-Q.min.x,Q.max.z-Q.min.z);Object.assign(X,{left:-U/2,right:U/2,top:U/2,bottom:-U/2,near:1,far:Q.max.y-Q.min.y+20}),X.updateProjectionMatrix(),J.envTopMatrix.value.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),J.envTopInfo.value.set(U,X.far-X.near,0,0);let{background:M,overrideMaterial:D}=Y,F=$.getRenderTarget();Y.background=I,Y.overrideMaterial=K,$.setRenderTarget(B),$.render(Y,X),$.setRenderTarget(F),Y.overrideMaterial=D,Y.background=M,J.envTop.value=B.texture},dispose(){B?.dispose(),J.envTop.value=null}}}var I1=`
#include <packing>
uniform sampler2D envShadow,envLampMap,envCityMap,envTop;
vec3 citySample(vec3 p){return texture2D(envCityMap,(p.xz-vec2(${l1[0]}.0,${l1[1]}.0))/vec2(${l1[2]-l1[0]}.0,${l1[3]-l1[1]}.0)).rgb;}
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
uniform float envDark,envShadowOn,envMapSize,envPhysical,envTier,envAO;
float lampPool(vec3 p){
  vec2 uv=(p.xz-envLampBounds.xy)/envLampBounds.zw;
  if(any(lessThan(uv,vec2(0.)))||any(greaterThan(uv,vec2(1.))))return 0.;
  return texture2D(envLampMap,uv).r;
}
float screenHash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float shadowTaps(vec3 p,bool soft){
  if(envShadowOn<.5)return 1.;
  vec4 q=envShadowMatrix*vec4(p+vec3(0.,.22,0.),1.);
  vec3 uv=q.xyz*.5+.5;
  if(any(lessThan(uv,vec3(0.)))||any(greaterThan(uv,vec3(1.))))return 1.;
  float occlusion=0.;
  if(!soft || envTier<1.5){
    for(int i=0;i<4;i++){
      vec2 d=(vec2(float(i%2),float(i/2))-.5)*1.7/envMapSize;
      occlusion+=step(unpackRGBAToDepth(texture2D(envShadow,uv.xy+d))+.00015,uv.z)*.25;
    }
  }else{
    // Fixed Poisson taps: a per-pixel rotation would turn the penumbra into speckle on a
    // still map, whereas eight graded steps read as a soft edge. The four outer taps go
    // first; fully lit or fully shaded pixels (most of the screen) stop there.
    const vec2 taps[8]=vec2[8](vec2(-.72,-.21),vec2(.49,-.65),vec2(.10,.82),vec2(.86,.23),vec2(-.33,.42),vec2(-.86,.33),vec2(.26,-.17),vec2(-.19,-.85));
    for(int i=0;i<4;i++){
      vec2 d=taps[i]*2.4/envMapSize;
      occlusion+=step(unpackRGBAToDepth(texture2D(envShadow,uv.xy+d))+.00015,uv.z)*.25;
    }
    if(occlusion>.01 && occlusion<.99){
      occlusion*=.5;
      for(int i=4;i<8;i++){
        vec2 d=taps[i]*2.4/envMapSize;
        occlusion+=step(unpackRGBAToDepth(texture2D(envShadow,uv.xy+d))+.00015,uv.z)*.125;
      }
    }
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
  ink*=1.-envWeather.y*.085*wet;
  vec3 illumination=envSky*(.80+.20*slope)+envBeam*max(0.,dot(normal,envSun))*lightAt(p+shadowLift(normal));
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
  return mix(color,envHaze,envWeather.w*(.07+.65*away)+aerial);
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
  float wetness=envWeather.y*wet;
  ink*=1.-wetness*.085;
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
  color+=vec3(.042,.055,.066)*wetness*(.25+.75*slope);
  if(envDark>.01 && pools>0.){
    float light=lampPool(p);
    vec3 artificial=vec3(.44,.29,.14)*light+vec3(.39,.34,.22)*light*light;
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
  return mix(color,envHaze,envWeather.w*(.07+.65*away)+aerial);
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
`;function Q0($,J,K){let B=new J1.Scene,G=new J1.Camera,X=new J1.Frustum,I=new J1.Matrix4,Y=J.map(([H,T])=>new J1.Box3(new J1.Vector3(H,-12,T),new J1.Vector3(H+64,20,T+64))),W=matchMedia("(prefers-reduced-motion: reduce)"),N={...T2,frame:{value:null},crop:{value:new J1.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new J1.Matrix4},upUV:{value:new J1.Vector2}},Q=new J1.Vector4,V=new J1.ShaderMaterial({uniforms:N,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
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
        if(envTier>.5 && envDark<.6){
          // Screen-space mirror (medium/high tier): walk up the screen to the first dry
          // pixel (the shore line). Seen from an orthographic camera, an object standing
          // at that line reflects about it, so the colour twice as far up is what the
          // water mirrors. Ripples shear the image; it fades with distance from the bank.
          vec2 frameUV=uvMap*crop.xy+crop.zw,stepUV=upUV*crop.xy;
          float lo=0.,hi=0.;
          for(int i=1;i<=10;i++){
            float h=float(i)*1.8;
            if(texture2D(frame,frameUV+stepUV*h).a>.64){hi=h;break;}
            lo=h;
          }
          if(hi>0.){
            for(int i=0;i<3;i++){float mid=(lo+hi)*.5;if(texture2D(frame,frameUV+stepUV*mid).a>.64)hi=mid;else lo=mid;}
            vec2 shear=vec2(slope*.35+.12*sin(v.y*.9-t*1.3),0.)*length(stepUV)*min(1.,hi*.25);
            vec4 mirrored=texture2D(frame,frameUV+stepUV*(2.*hi)+shear);
            // Only upright things mirror (alpha 1); flat ground and paving beyond the bank
            // (alpha .97) lie at the water's level and cannot be seen in it.
            if(mirrored.a>.985){
              float strength=.62*(1.-smoothstep(6.,18.,hi))*(1.-envDark/.6);
              vec3 seen=mirrored.rgb*vec3(.80,.86,.90);
              color=mix(color,seen,strength);
            }
          }
        }
        // Warm shore reflections pulse across travelling wave faces at night.
        color+=vec3(.20,.12,.05)*envDark*crest*clamp((base.r-base.b+.14)*5.,0.,1.);
        gl_FragColor=vec4(mix(base.rgb,color,waves),1.);
      }`}),U=new J1.Mesh(new J1.PlaneGeometry(2,2),V);U.frustumCulled=!1,B.add(U);let M,D;function F(){clearTimeout(M),cancelAnimationFrame(D)}function E(){if(document.hidden||!N.frame.value)return;if(N.seconds.value=performance.now()/1000,$.render(B,G),N.waves.value>0&&!W.matches)M=setTimeout(()=>{D=requestAnimationFrame(E)},40)}function f(H){return H.updateMatrixWorld(),X.setFromProjectionMatrix(I.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse)),Y.some((T)=>X.intersectsBox(T))}function O(){if(F(),!document.hidden)K()}return W.addEventListener("change",O),document.addEventListener("visibilitychange",O),{eligible(H){return!W.matches&&!document.hidden&&f(H)},present(H,T,C){F(),N.frame.value=T.texture,N.crop.value.copy(T.crop),N.waves.value=C,N.toWorld.value.multiplyMatrices(H.matrixWorld,H.projectionMatrixInverse),Q.set(0,1,0,0).applyMatrix4(H.matrixWorldInverse).applyMatrix4(H.projectionMatrix),N.upUV.value.set(Q.x*0.5,Q.y*0.5),E()},stop:F,release(){F(),N.frame.value=null}}}function N0($,J,K){let[B,G,X,I]=B0.bounds,Y=360,W=J.getAzimuthalAngle(),N=J.getPolarAngle(),Q=Math.sin(W),V=Math.cos(W),U=Math.max(0.1,Math.cos(N)),M=Math.sin(N)/U,D=($.right-$.left)/($.top-$.bottom),F=D*Math.abs(V)+Math.abs(Q)/U,E=D*Math.abs(Q)+Math.abs(V)/U,f=Math.min((X-B-720)/F,(I-G-720)/E),O=Math.min(($.top-$.bottom)/$.zoom,f),H=J.target,T=(y,d,i)=>Math.max(d,Math.min(i,y));H.y=T(H.y,-10,100);let C=O*F/2,k=O*E/2,j=H.y*M*Q,e=H.y*M*V;H.x=T(H.x,Math.max(K[0],B+360+C+j),Math.min(K[2],X-360-C+j)),H.z=T(H.z,Math.max(K[1],G+360+k+e),Math.min(K[3],I-360-k+e));let n=O*0.65*M+500,L=Math.max(3600,n+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(L).add(H);let g=($.top-$.bottom)/O,b=L+n+400;if(Math.abs($.zoom-g)>0.0000000001||Math.abs($.far-b)>0.001)$.zoom=g,$.far=b,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as R1 from"three";function H0($){let J=new R1.OrthographicCamera,K=new R1.Matrix4,B=new R1.Matrix4,G=new R1.Vector2,X=new R1.Vector4,I={texture:null,crop:X,drawn:!1},Y=new Map,W=null,N="",Q=!1;function V(U){K.copy(B).multiply(U.matrixWorld).multiply(U.projectionMatrixInverse);let M=K.elements;X.set(M[0],M[5],(1+M[12]-M[0])/2,(1+M[13]-M[5])/2)}return{invalidate(){Q=!1},release(){for(let U of Y.values())U.dispose();Y.clear(),W=null,N="",I.texture=null,Q=!1},capture(U,M,D=1,F=4){if(U.updateMatrixWorld(),$.getDrawingBufferSize(G),D<1)G.set(Math.max(1,Math.round(G.x*D)),Math.max(1,Math.round(G.y*D)));F=Math.min(F,$.capabilities.maxSamples);let E=D+"/"+F;if(E!==N)N=E,Q=!1,W=Y.get(N)||null;I.drawn=!1;let f=0.87,O=G.x+2*Math.ceil(G.x*(1/f-1)/2),H=G.y+2*Math.ceil(G.y*(1/f-1)/2);if(!W){W=new R1.WebGLRenderTarget(O,H,{minFilter:R1.LinearFilter,magFilter:R1.LinearFilter,generateMipmaps:!1,samples:F}),Y.set(N,W);for(let[T,C]of Y)if(Y.size>2&&C!==W)C.dispose(),Y.delete(T)}else if(W.width!==O||W.height!==H)W.setSize(O,H),Q=!1;if(Q)V(U);if(!Q||J.quaternion.angleTo(U.quaternion)>0.000001||Math.abs(Math.log(X.x/f))>0.065||X.z<0||X.w<0||X.x+X.z>1||X.y+X.w>1){J.copy(U),J.left*=O/G.x,J.right*=O/G.x,J.top*=H/G.y,J.bottom*=H/G.y,J.updateProjectionMatrix(),J.updateMatrixWorld(),B.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse);let T=$.getRenderTarget();$.setRenderTarget(W);try{M(J)}finally{$.setRenderTarget(T)}Q=!0,I.drawn=!0,V(U)}return I.texture=W.texture,I}}}import*as Q1 from"three";import*as W0 from"three";function o1($,J){let K=globalThis.campusEarly,B=K?.get($);if(B)return K.delete($),B;return fetch($,J)}function r8(){let $;return{promise:new Promise((K)=>{$=K}),open:$}}var V0=r8(),D0=r8(),U0=r8(),a8=V0.promise,a1=D0.promise,x7=U0.promise;function M0(){D0.open()}var G0=r8(),z8=G0.promise.then(()=>Q8());function I0(){G0.open()}function F0(){V0.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function _0(){U0.open()}var Q8=()=>x7.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)}));async function f7($){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{}let J=URL.createObjectURL($);try{let K=new Image;return K.src=J,await K.decode(),K}finally{URL.revokeObjectURL(J)}}async function b1($,{priority:J,cache:K}={}){let B={...J&&{priority:J},...K&&{cache:K}},G=await(J||K?fetch($,B):o1($));if(!G.ok)throw Error($+" "+G.status);let X=new W0.Texture(await f7(await G.blob()));return X.flipY=!1,X.needsUpdate=!0,X}import*as E1 from"three";function t8($,J,K,B){let G=K.reduce((D,F)=>D+F.position.length/3,0),X=Object.fromEntries(Object.entries(B).map(([D,F])=>[D,new Float32Array(G*F)])),I=Object.fromEntries(Object.entries(X).map(([D,F])=>[D,new E1.BufferAttribute(F,B[D])])),Y=()=>{let D=new E1.BufferGeometry;for(let[F,E]of Object.entries(I))D.setAttribute(F,E);return D},W=[],N=X.position,Q=new E1.Vector3,V=0;for(let D of K){let F=D.position.length/3;for(let[H,T]of Object.entries(X))T.set(D[H],V*B[H]);let E=Y();E.setDrawRange(V,F);let f=E.boundingBox=new E1.Box3;for(let H=V;H<V+F;H++)f.expandByPoint(Q.fromArray(N,H*3));E.boundingSphere=f.getBoundingSphere(new E1.Sphere);let O=new E1.Mesh(E,J);$.add(O),W.push(O),V+=F}let U=Y();U.boundingBox=W.reduce((D,F)=>D.union(F.geometry.boundingBox),new E1.Box3),U.boundingSphere=U.boundingBox.getBoundingSphere(new E1.Sphere);let M=new E1.Mesh(U,J);return M.visible=!1,$.add(M),{setWide(D){if(M.visible===D)return;M.visible=D;for(let F of W)F.visible=!D}}}var O0="art/tsinghua/";async function k8($){return B1(O0+$+".json",{options:{cache:"no-cache"},fetcher:o1})}async function P0(){await a1;let[$,J,K]=await Promise.all([B1(O0+"street-mesh.bin.gz",{read:"blob"}),k8("field-lines"),k8("oneway")]),B=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(B.length%7)throw Error("Incomplete regional pavement mesh");return{packed:B,lines:J,directions:K}}function A0($,J,K,B){let G=new Q1.Group,X=new Map,I=null,Y=!1,W=()=>new Q1.BufferGeometry().setAttribute("position",new Q1.Float32BufferAttribute([],3)),N=new Q1.Mesh(W(),new Q1.MeshBasicMaterial({color:14737102,side:Q1.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1})),Q=new Q1.Mesh(W(),new Q1.MeshBasicMaterial({color:16772013,side:Q1.DoubleSide}));Q.visible=!1,G.add(Q),$.add(G,N),Promise.all([K,Q8()]).then(([U])=>V(U)).catch((U)=>console.error("Regional streets",U));function V({packed:U,lines:M,directions:D}){let F=new Q1.ShaderMaterial({uniforms:J.thematic,side:Q1.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${I1}
      varying float kind;varying vec3 p;uniform bool waterMask;
      void main(){float near=groundNear();vec3 c=mix(vec3(.48,.49,.46),vec3(.42,.43,.41),near);
        // Paths and plazas: granite grey slabs (lit ≈ #A29E96), steps a shade darker.
        float px=max(length(dFdx(p.xz)),length(dFdy(p.xz)));
        if(kind==2.)c=near>0.?mix(vec3(.69,.66,.59),slabDetail(vec3(.595,.59,.57),p.xz,vec2(.60,.30),.012,px,.5),near):vec3(.69,.66,.59);
        if(kind==3.)c=mix(vec3(.62,.60,.54),vec3(.50,.49,.47),near);
        if(kind==4.)c=vec3(.45,.46,.44);if(kind==5.)c=vec3(.69,.68,.60);
        if(kind==6.)c=vec3(.89,.88,.81);if(kind==7.)c=vec3(.83,.75,.51);
        vec3 city=citySample(p);if(envPhysical>.5)c=mix(campusInk(city,true),c,smoothstep(.05,.98,city.g));
        gl_FragColor=vec4(sceneLight(c,p,vec3(0.,1.,0.),.42,.82,1.),waterMask?.97:1.);}`});for(let O=0;O<U.length;O+=7){let H=U[O+6],T=Math.floor(U[O]/24000)+","+Math.floor(U[O+1]/24000);if(!X.has(T))X.set(T,{pos:[],kind:[]});let C=X.get(T);for(let k=0;k<3;k++){let j=U[O+k*2]/100,e=U[O+k*2+1]/100,n=H===1?0.19:H===2?0.11:H===3?0.13:0.23+(H-4)*0.035;C.pos.push(j,J.height(j,e)+n,e),C.kind.push(H)}}if(X.size)I=t8(G,F,[...X.values()].map((O)=>({position:O.pos,roadType:O.kind})),{position:3,roadType:1}),I.setWide(Y);let E=[];for(let O of M)for(let H=1;H<O.length;H++){let L=function(g,b){let y=T[0]+(C[0]-T[0])*g+j*b,d=T[1]+(C[1]-T[1])*g+e*b;return[y,J.height(y,d)+0.06,d]},T=O[H-1],C=O[H],k=Math.hypot(C[0]-T[0],C[1]-T[1]);if(k<0.01)continue;let j=(C[1]-T[1])*0.09/k,e=(T[0]-C[0])*0.09/k,n=Math.ceil(k/3);for(let g=0;g<n;g++){let b=g/n,y=(g+1)/n;for(let d of[L(b,-1),L(y,-1),L(y,1),L(b,-1),L(y,1),L(b,1)])E.push(...d)}}N.geometry.dispose(),N.geometry=new Q1.BufferGeometry,N.geometry.setAttribute("position",new Q1.Float32BufferAttribute(E,3));let f=[];for(let[O,H,T,C]of D)for(let[k,j]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let e=O+k*T-j*C,n=H+k*C+j*T;f.push(e,J.height(e,n)+0.53,n)}Q.geometry.dispose(),Q.geometry=new Q1.BufferGeometry,Q.geometry.setAttribute("position",new Q1.Float32BufferAttribute(f,3)),B()}return{roads:G,sports:N,guide:Q,setWide(U){Y=U,I?.setWide(U)}}}import*as g2 from"three";function b7($,J,K,B,G){let X=document.createElement("canvas");X.width=X.height=$*2;let I=X.getContext("2d");if(!I)return"none";I.scale(2,2),I.lineCap="round";let Y=K==="rain"||K==="mixed"||K==="hail",W=Y?J?14800:10500:J?22500:16500,N=Math.round($*$*B/W),Q=Math.ceil(Math.sqrt(N)),V=Math.ceil(N/Q);for(let U=0;U<N;U++){let M=(U%Q+0.09+Math.random()*0.82)*$/Q,D=(Math.floor(U/Q)+0.12+Math.random()*0.7)*$/V,F=0.65+Math.random()*0.35;if(I.globalAlpha=F,I.beginPath(),K==="rain"||Y&&U%3!==0){let E=(J?10:5)*F;I.moveTo(M,D),I.lineTo(M+E*0.16,D+E),I.lineWidth=J?1.2:0.85,I.strokeStyle=J?"#e4eff8ae":G?"#b7d2e764":"#b4cfdc83",I.stroke()}else I.arc(M,D,(K==="grains"||K==="hail"?1.1:J?1.9:1.25)*F,0,2*Math.PI),I.fillStyle=J?"#fffef0ec":"#dfecf5bb",I.fill()}return"url("+X.toDataURL()+")"}function E0($,J){let K=$.querySelector(".sky-wash"),B=matchMedia("(prefers-reduced-motion: reduce)"),G=new Map,X="clear",I=!1,Y=!1,W=!0;function N(){let{particles:Q,rain:V,snow:U}=B8[X],M=W&&!I&&!document.hidden&&!B.matches&&Q&&$.isConnected;if(M){let D=X+(Y?"-night":"");if(J.dataset.tile!==D){if(!G.has(D))G.set(D,[331,463].map((f,O)=>b7(f,O===1,Q,0.45+3.6*Math.max(V*V,U*U),Y)));let[F,E]=G.get(D);J.style.setProperty("--far-particles",F),J.style.setProperty("--near-particles",E),J.dataset.tile=D,J.dataset.weather=["rain","hail"].includes(Q)?"rain":"snow",J.dataset.heavy=String(U>0.8)}}J.hidden=!M}return document.addEventListener("visibilitychange",N),B.addEventListener("change",N),{update(Q,V,U,M){X=Q,Y=V<0.35,W=M,K.hidden=!M;let D=B8[Q];K.dataset.tone=Y?"night":U<10?"dusk":D.snow>0.15?"snow":D.haze>0.7?"fog":D.rain>0.25?"rain":D.cloud>0.3?"cloud":"clear",N()},suspend(){I=!0,N()},resume(){I=!1,N()}}}var C1=g2.MathUtils.smoothstep,v7={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},y7=new g2.Vector3;function L0($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let J=Date.parse($+"T12:00:00Z");return Number.isFinite(J)&&new Date(J).toISOString().slice(0,10)===$}function R0($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var F8=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function u7($){let J=G3($),{alt:K}=$,B=C1(K,3,14);if(B<=0)return J;let G=G3({...$,alt:Math.max(K,55),daylight:1}),X=F8(J.beam),I=F8(G.beam);if(X>0.0001&&I>0.0001)J.beam=J.beam.map((V,U)=>V+(G.beam[U]*X/I-V)*0.85*B);let Y=(V)=>F8(V.beam)*Math.max(0,Math.sin(K*Math.PI/180))+F8(V.sky),W=Math.max(0,Math.sin(55*Math.PI/180)),N=F8(G.beam)*W+F8(G.sky),Q=1+(Math.min(1.25,Math.max(1,Math.sqrt(N/Math.max(0.05,Y(J)))))-1)*B;for(let V of["beam","sky","ground"])J[V]=J[V].map((U)=>U*Q);return J}function T0($,J,K,B,G,X,I,Y,W){let N=E0(Y("view"),Y("precipitation")),Q=w8(),V=Q.date,U=Q.minutes,M="clear",D=!0,F=!0,E=!0,f=null,O,H=null,T=0,C=!0,k=0,j=null,e=!1,n="campus-weather-beijing-v2";try{let l=JSON.parse(localStorage.getItem(n));if(l)j=F3(l)}catch{}let L=39.992,g=116.304,b="",y,d,i="",Z2=-1,J2=new g2.Color,R2=new g2.Color(5269121),_=new g2.Color(15197654),A=new g2.Color(11197178),z=new g2.Color(14411241),P=new g2.Color(13547952),q=()=>Math.min(n2().shadowSize,J.capabilities.maxTextureSize),x=q(),$2=new g2.WebGLRenderTarget(x,x,{minFilter:g2.NearestFilter,magFilter:g2.NearestFilter,generateMipmaps:!1}),t=new g2.OrthographicCamera;t.layers.set(2);let X2=new g2.MeshDepthMaterial({depthPacking:g2.RGBADepthPacking,side:g2.DoubleSide}),Q2=Y0(J,T2,X2);F1(()=>{E=!0,X()});let N2=new g2.Color(16777215),h=new g2.Vector3(760,0,-900),E2=new g2.DataTexture(new Uint8Array([255,255,255,255]),1,1);E2.needsUpdate=!0;let p2=Y("view").querySelector(".sky-wash"),b2,D2=[],s=[],z2="",W1,N1=new g2.Vector3;for(let l of[B.bounds[0],B.bounds[2]])for(let H2 of[B.bounds[1],B.bounds[3]])for(let j2 of[-20,150])D2.push(new g2.Vector3(l,j2,H2));T2.envShadow.value=$2.texture,T2.envMapSize.value=x,F1(()=>{let l=q();if(l===$2.width)return;$2.setSize(l,l),T2.envMapSize.value=l,E=!0,X()});let K1=null;function Z1(){K1??=a1.then(()=>b1("art/environment/lamps.webp")).then((l)=>{l.format=g2.RedFormat,T2.envLampMap.value=l,X()},(l)=>{K1=null,console.warn("Lamp map",l)})}let[s2,R,u,v]=B.bounds;T2.envLampBounds.value.set(s2,R,u-s2,v-R);let p=new g2.BufferGeometry;p.setAttribute("position",new g2.Float32BufferAttribute(B.lamps.flatMap(([l,H2])=>[l,G(l,H2)+5.2,H2]),3));let r=new g2.Points(p,new g2.ShaderMaterial({uniforms:T2,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.5+projectionMatrix[1][1]*220.,2.5,9.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.72,.44),vec3(1.,.94,.79),core),envDark*(1.-.72*smoothstep(350.,1800.,envSpan))*(.70*core+.26*glow));}"}));$.add(r);function K2(){d=I3(V,U,L,g);let l=V+" "+L.toFixed(3)+" "+g.toFixed(3);if(l!==b)b=l,y=C0(V,L,g),Y("env-transit").textContent="太阳正午 "+N8(y[2])+"　高度 "+I3(V,y[2],L,g).apparent.toFixed(1)+"°";let H2=d.apparent,j2=C1(H2,-8,5),F2=1-C1(H2,1,29),m2=B8[M],e2=H??m2.cloud,c2=m2.rain,l2=m2.snow,y2=m2.haze;if(f){let A2=C1(performance.now()-f.start,0,6000);if(e2=g2.MathUtils.lerp(f.from.x,e2,A2),c2=g2.MathUtils.lerp(f.from.y,c2,A2),l2=g2.MathUtils.lerp(f.from.z,l2,A2),y2=g2.MathUtils.lerp(f.from.w,y2,A2),clearTimeout(O),A2<1&&W()&&!document.hidden)O=setTimeout(K2,450);else f=null}if(C&&Number.isFinite(j?.bearing)&&Number.isFinite(j.wind)){let A2=j.bearing*Math.PI/180;T2.envWind.value.set(-Math.sin(A2),Math.cos(A2),j.wind)}else T2.envWind.value.set(0.86,0.51,2.5);let h1=C1(H2,4,35),V1=(Date.parse(V+"T12:00Z")-Date.parse(V.slice(0,4)+"-01-01T12:00Z"))/86400000+1,z1=V1>=355||V1<=46;T2.envIce.value=Number(z1||!C&&M==="heavySnow");let S=u7({alt:H2,cloud:e2,rain:c2,snow:l2,haze:y2,day:V1,twilight:j2,daylight:h1});T2.envSun.value.fromArray(d.direction),T2.envBeam.value.fromArray(S.beam),T2.envSky.value.fromArray(S.sky),T2.envGround.value.fromArray(S.ground);let o=C1(H2,-7,-2)*(1-C1(H2,4,13))*(1-e2*0.82)*(1-y2*0.6);if(T2.envSky.value.x+=0.105*o,T2.envSky.value.y+=0.045*o,T2.envDark.value=1-C1(H2,-5,3),T2.envDark.value>0.01)Z1();N.update(M,j2,H2,F),Y("view").parentElement.classList.toggle("night-ui",F&&H2<-3),T2.envWeather.value.set(e2,c2,l2,y2);let m=(Date.parse(V+"T12:00Z")-Date.parse(V.slice(0,4)+"-01-01T12:00Z"))/86400000+1,G2=C1(m,68,114)*(1-C1(m,285,325)),C2=C1(m,64,90)*(1-C1(m,99,135)),h2=C1(m,245,295)*(1-C1(m,306,331));T2.envPhenology.value.set(G2,C2,h2,1-G2),K.season(G2,m),J2.copy(R2).lerp(A,j2).lerp(P,o*0.53).lerp(z,e2*0.8*j2),$.background=F?J2:_,T2.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),r.visible=F&&T2.envDark.value>0.04,Y("env-date-value").textContent=V,Y("env-time-value").textContent=N8(U),Y("env-date").value=V,Y("env-time").value=N8(U),Y("env-slider").value=U,Y("env-weather").value=C?"auto":M,Y("env-slider").style.setProperty("--progress",U/1439*100+"%"),Y("env-live").setAttribute("aria-pressed",String(D)),Y("env-sun").textContent="太阳高度 "+d.apparent.toFixed(1)+"°　方位 "+d.azimuth.toFixed(1)+"°",Y("env-events").textContent="日出 "+N8(y[0])+"　日落 "+N8(y[1]),Y("env-shadow-length").textContent=H2>0?"平地上 10 米立杆影长约 "+(10/Math.tan(H2*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let r2=F?Math.min(1,0.6+0.4*j2):1;if(Z2!==r2)Z2=r2,$.traverse((A2)=>{if(A2.material?.isMeshBasicMaterial)A2.material.userData.dayColor??=A2.material.color.clone(),A2.material.color.copy(A2.material.userData.dayColor).multiplyScalar(r2**2)});let D1=[V,U,Math.round(g*10),Math.round(L*10),G2,F].join("/");E=E||D1!==i,i=D1,X()}function Y2(){let l=F&&d.apparent>0;T2.envShadowOn.value=l?1:0;let H2=F&&n2().ambientOcclusion&&s.length>0;if(!H2)T2.envAO.value=0;if(!E||!l&&!H2)return;if(E=!1,H2)Q2.render($,s,1024),T2.envAO.value=1;if(!l)return;N1.copy(T2.envSun.value),t.position.copy(h).addScaledVector(T2.envSun.value,6200),t.lookAt(h),t.updateMatrixWorld();let j2=new g2.Box3().setFromPoints((s.length?s:D2).map((l2)=>l2.clone().applyMatrix4(t.matrixWorldInverse)));Object.assign(t,{left:j2.min.x-2,right:j2.max.x+2,top:j2.max.y+2,bottom:j2.min.y-2,near:Math.max(0.1,-j2.max.z-5),far:-j2.min.z+5}),t.updateProjectionMatrix(),T2.envShadowMatrix.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),T2.envShadowTexel.value=(t.right-t.left)/$2.width;let{background:F2,overrideMaterial:m2}=$,e2=J.getRenderTarget();$.background=N2,$.overrideMaterial=X2;let c2=K.group;if(c2)c2.visible=!1;if(J.setRenderTarget($2),J.render($,t),c2)c2.visible=!0;$.overrideMaterial=m2,T2.envShadow.value=E2,K.renderShadow?.(J,$,t),T2.envShadow.value=$2.texture,J.setRenderTarget(e2),$.background=F2}function V2(){clearTimeout(O),f=null,T++,e=!1,H=null,Y("env-report").replaceChildren(),Y("weather-details").hidden=!0}function L2(){D=!1,K2(),I()}Y("env-date").onchange=(l)=>{if(L0(l.target.value))V=l.target.value;L2()},Y("env-time").onchange=(l)=>{let H2=R0(l.target.value);if(H2!==null)U=H2;L2()},Y("env-slider").oninput=(l)=>{U=Number(l.target.value),L2()},Y("env-weather").onchange=(l)=>{if(V2(),C=l.target.value==="auto",C)k=0,W2();else M=l.target.value;K2(),I()},Y("env-presets").onchange=(l)=>{if(l.target.value)V=V.slice(0,4)+"-"+v7[l.target.value],l.target.value="",L2()},Y("env-live").onclick=()=>{if(D=!D,D)({date:V,minutes:U}=w8());K2(),I()},Y("env-noon").onclick=()=>{U=y[2],L2()},Y("env-night").onclick=()=>{U=1260,L2()};function U2(l=""){let H2=Y("env-report");if(!j){H2.textContent=l;return}M=j.key,H=j.cloud,Y("weather-readings").replaceChildren(...j.measurements.flatMap(([m2,e2,c2])=>{let l2=document.createElement("dt"),y2=document.createElement("dd");return l2.textContent=m2,y2.textContent=e2+c2,[l2,y2]})),Y("weather-details").hidden=!1;let F2=document.createElement("a");F2.href="https://open-meteo.com/en/docs",F2.target="_blank",F2.rel="noreferrer",F2.textContent="Open-Meteo",H2.replaceChildren(F2," · 校园网格 "+j.time.replace("T"," ")+" · "+j.label+" · "+j.temperature+" °C"+(l?" · "+l:""))}async function W2(){if(!C||!W()||document.hidden||e||Date.now()<k)return;e=!0;let l=++T;U2(j?"更新中":"正在读取校园网格天气…");try{let H2=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),j2=await fetch("https://api.open-meteo.com/v1/forecast?"+H2,{signal:AbortSignal.timeout(9000)});if(!j2.ok)throw Error("weather");let{current:F2}=await j2.json();if(l!==T)return;let m2=F3(F2);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(m2.key!==M||Math.abs(m2.cloud-(H??B8[M].cloud))>0.03))f={from:T2.envWeather.value.clone(),start:performance.now()};j=m2;try{localStorage.setItem(n,JSON.stringify(F2))}catch{}k=Date.now()+900000,U2(),K2()}catch{if(l!==T)return;k=Date.now()+120000,U2(j?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(l===T)e=!1}}Y("env-grid").onclick=()=>{V2(),C=!0,k=0,W2(),K2(),I()};let M2=Y("env-button"),O2=Y("env-panel");function _2(l){$3(O2,M2,l)}M2.onclick=()=>_2(M2.getAttribute("aria-expanded")!=="true"),M2.addEventListener("keydown",(l)=>{if(l.key==="Escape")_2(!1)}),Y("view").parentElement.addEventListener("pointerdown",(l)=>{if(!O2.hidden&&!O2.contains(l.target)&&!M2.contains(l.target)&&!(e8()&&l.target.closest("#orbit-canvas,#pins"))&&!l.target.closest(".zoom,.orientation"))_2(!1)}),O2.addEventListener("keydown",(l)=>{if(l.key==="Escape")_2(!1),M2.focus()});let w2=()=>{if(!W()||document.hidden)return;if(W2(),!D)return;let l=w8();if(l.date!==V||l.minutes!==U)({date:V,minutes:U}=l),K2()};return setInterval(w2,1e4),document.addEventListener("visibilitychange",w2),K2(),{renderShadow:Y2,suspend(){N.suspend(),clearTimeout(O),f=null},resume(){N.resume()},invalidate(){E=!0,Z2=-1,K2()},focus(l,H2){if(p2.dataset.tone==="dusk"){let S=Math.atan2(H2.position.x-l.x,H2.position.z-l.z),o=Math.cos(S)*T2.envSun.value.x-Math.sin(S)*T2.envSun.value.z,m=Math.round(50+o*64);if(m!==b2)b2=m,p2.style.setProperty("--sun-side",m+"%")}let j2=(H2.right-H2.left)/H2.zoom,F2=(H2.top-H2.bottom)/H2.zoom;T2.envSpan.value=F2;let m2=1/Math.max(0.33,(H2.position.y-l.y)/H2.position.distanceTo(l)),e2=Math.max(j2,F2*m2)+Math.min(1100,150/Math.max(0.07,T2.envSun.value.y)),c2=[320,640,1280].find((S)=>S>=e2),l2=c2?Math.round(l.x/(c2*0.75))*c2*0.75:0,y2=c2?Math.round(l.z/(c2*0.75))*c2*0.75:0,h1=[c2,l2,y2].join("/");if(h1!==z2){if(z2=h1,E=!0,s.length=0,c2)for(let S of[-c2,c2])for(let o of[-c2,c2])for(let m of[-20,150])s.push(new g2.Vector3(l2+S,m,y2+o))}T2.envFocus.value.copy(l),T2.envEye.value.copy(y7.subVectors(l,H2.position).normalize());let V1=39.992-l.z/111034.48,z1=116.304+l.x/85403.82;if(Math.max(Math.abs(V1-L),Math.abs(z1-g))>=0.0001)L=V1,g=z1,K2(),clearTimeout(W1),W1=setTimeout(()=>{if(F&&d.apparent>0&&N1.angleTo(T2.envSun.value)>0.0004)E=!0,X()},180)},physical(l){F=l,T2.envPhysical.value=Number(l),E=!0,K2()},write(l){if(!D)l.set("date",V),l.set("time",N8(U));if(!C)l.set("weather",M);if(!C&&H!==null)l.set("cloud",H)},restore(l){let H2=C;V2();let j2=Number(l.get("cloud"));if(l.has("cloud")&&Number.isFinite(j2)&&j2>=0&&j2<=1)H=j2;let F2=R0(l.get("time")),m2=L0(l.get("date"))?l.get("date"):null;if(D=F2===null&&!m2,{date:V,minutes:U}=w8(),m2)V=m2;if(F2!==null)U=F2;if(C=!Object.hasOwn(B8,l.get("weather")),M=C?j?.key||"clear":l.get("weather"),C){if(H=j?.cloud??null,!H2)k=0;U2(j?"":Date.now()<k?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),W2()}K2()}}}import*as k2 from"three";import*as g8 from"three";var q0=new Map;function J3($){let J=q0.get($);if(!J||J.retryAt&&Date.now()>=J.retryAt)J={retryAt:0},J.promise=new g8.TextureLoader().loadAsync("art/3d/"+$+".webp").then((K)=>{return K.anisotropy=8,K}).catch((K)=>{throw J.retryAt=Date.now()+30000,K}),q0.set($,J);return J.promise}var _3={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function S0(){T2.envTier.value=n2().surfaceDetail?t1.indexOf(d2.tier):0}S0();F1(S0);function j0($=n2()){let J=$.textureSize>=1024;return{albedo:J?"materials-1k":"materials-preview",normal:J?"materials-normal-1k":null}}var h7=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],p7=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],z0={materialInfo:{value:h7.map(($)=>new g8.Vector4(...$))},materialMean:{value:p7.map(($)=>new g8.Vector4(...$))}},k0=`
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
`;import*as u2 from"three";async function O3($="art/3d/"){let J=(A,z)=>B1($+A,{read:z,fetcher:o1}),K=new u2.TextureLoader,[B,G,X,I,Y,W,N]=await Promise.all([J("geography.json","json"),J("terrain.dat","arrayBuffer"),...["geography.webp","sinolc.webp","water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((A)=>v1((z)=>b1($+A,z?{cache:"reload"}:void 0)))]),Q=new u2.DataTexture(new Uint8Array([0,0,0,255]),1,1);Q.needsUpdate=!0;let V=()=>{},U=new Set;function M(A,z,P=!1){if(U.has(A))return;U.add(A),K.load($+z,(q)=>{if(q.flipY=!1,q.generateMipmaps=!1,q.minFilter=u2.NearestFilter,q.magFilter=u2.NearestFilter,P)q.format=u2.RedFormat;q.needsUpdate=!0,e[A].value=q,V()},void 0,()=>U.delete(A))}let D=new Int16Array(G);if(D.length!==B.cols*B.rows)throw Error("Terrain dimensions");let[F,E,f,O]=B.bounds,H=B.step;function T(A,z){let P=u2.MathUtils.clamp((A-F)/H,0,B.cols-1.00001),q=u2.MathUtils.clamp((z-E)/H,0,B.rows-1.00001),x=Math.floor(P),$2=Math.floor(q),t=$2*B.cols+x,X2=P-x,Q2=q-$2;if(X2+Q2<=1)return(D[t]+(D[t+1]-D[t])*X2+(D[t+B.cols]-D[t])*Q2)/100;let N2=t+B.cols+1;return(D[N2]+(D[N2-1]-D[N2])*(1-X2)+(D[N2-B.cols]-D[N2])*(1-Q2))/100}let C=new Float32Array(D.length*3);for(let A=0;A<B.rows;A++)for(let z=0;z<B.cols;z++){let P=A*B.cols+z;C[3*P]=F+H*z,C[3*P+1]=D[P]/100,C[3*P+2]=E+H*A}let k=new u2.BufferAttribute(C,3);for(let A of[I,Y,W,N])A.format=u2.RedFormat;for(let A of[X,I,Y,W,N])A.flipY=!1,A.generateMipmaps=!1,A.minFilter=u2.NearestFilter,A.magFilter=u2.NearestFilter,A.needsUpdate=!0;let j=!1,e={...T2,sportCover:{value:N},sportGrain:{value:Q},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:Q},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new u2.Vector3(1,1,1))},sceneClass:{value:W},sino:{value:I},evidence:{value:Y},compareWater:{value:!1},satellite:{value:Q},baseline:{value:0},outlines:{value:!0},cover:{value:X},chm:{value:Q},bounds:{value:new u2.Vector4(F,E,f-F,O-E)},base:{value:B.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1}},n=new u2.ShaderMaterial({uniforms:e,defines:$==="art/tsinghua/"?{REGIONAL:1}:{},vertexShader:`
    uniform vec4 bounds;varying vec3 ground;varying vec2 mapUV;
    void main(){ground=position;mapUV=(position.xz-bounds.xy)/bounds.zw;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    ${I1}
    uniform float sportReady;uniform sampler2D sportCover,sportGrain;uniform vec4 bounds;uniform sampler2D cover,chm,satellite,sino,evidence,sceneClass;uniform bool compareWater;uniform float base,interval;uniform int baseline;uniform bool outlines;
    uniform float envIce;uniform bool roads,water,green,canopyHeights,contours,waterMask;
    varying vec3 ground;varying vec2 mapUV;
    uniform bool districtView;uniform int activeZone;uniform vec3 zoneColors[12];uniform sampler2D districtTex;
    float noise(vec2 xy){vec3 q=fract(vec3(xy.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
    void main(){
      vec4 layers=floor(texture2D(cover,mapUV)*255.+.5);
      if(layers.a<1.)discard;
      // Close up, the 1 m class grid reads as stair-steps along lawn, path and shore edges.
      // Re-pick the class from the four surrounding cells, each weighted by a smoothed
      // bilinear share and grouped by kind (water, lawn, other). Linear shares put the
      // boundary on the iso-line of the bilinear class indicator: a 1 m staircase becomes a
      // straight diagonal, isolated 1 m cells shrink to small diamonds. Medium/high tier,
      // views up to ~0.9 m per pixel, edge pixels only (four extra fetches).
      vec2 cells=vec2(textureSize(cover,0)),c=mapUV*cells-.5,i0=floor(c),f=fract(c);
      // The own cell keeps a share of at least 1/2 over most of its area (towards its
      // centre); only there can a neighbour win, so most pixels skip the extra fetches.
      vec2 own=max(f,1.-f);
      if(envTier>.5 && baseline==0 && !contours && own.x*own.y<.5 && length(fwidth(ground.xz))<.9){
        vec4 k0=floor(texture2D(cover,(i0+vec2(.5,.5))/cells)*255.+.5),k1=floor(texture2D(cover,(i0+vec2(1.5,.5))/cells)*255.+.5),
             k2=floor(texture2D(cover,(i0+vec2(.5,1.5))/cells)*255.+.5),k3=floor(texture2D(cover,(i0+vec2(1.5,1.5))/cells)*255.+.5);
        // Kinds: water 2, lawn 1, sports grounds 3 (their outlines were 1 m stair-steps), other 0.
        #define KIND(k) (k.g>0.?2.:k.r==0.&&k.b>=4.?3.:k.b>0.&&k.b<4.&&k.r==0.?1.:0.)
        vec4 kind=vec4(KIND(k0),KIND(k1),KIND(k2),KIND(k3));
        vec4 weight=vec4((1.-f.x)*(1.-f.y),f.x*(1.-f.y),(1.-f.x)*f.y,f.x*f.y);
        vec4 share=vec4(dot(weight,vec4(equal(kind,vec4(kind.x)))),dot(weight,vec4(equal(kind,vec4(kind.y)))),
                        dot(weight,vec4(equal(kind,vec4(kind.z)))),dot(weight,vec4(equal(kind,vec4(kind.w)))));
        // Straight edges stay on the cell boundary (shares cross 0.5 there); only corners round off.
        float best=max(max(share.x,share.y),max(share.z,share.w));
        vec4 pick=share.x>=best?k0:share.y>=best?k1:share.z>=best?k2:k3;
        if(pick.a>=1.)layers=pick;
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
      // Lawn evidence from the 4 m Sentinel scene classes: close up, threshold its bilinear
      // indicator at 1/2 instead of taking the nearest cell, so lawn edges run as smooth
      // diagonals rather than 4 m stair-steps (medium/high tier, candidate pixels only).
      float pixelSize=max(length(dFdx(ground.xz)),length(dFdy(ground.xz)));
      bool lawnScl=scl==4.;
      if(envTier>.5 && envSpan<400. && pixelSize<.9 && green && g==0. && w==0. && r==0. && (lc==2. || lc==3. || lc==4.)){
        vec2 sc=vec2(textureSize(sceneClass,0)),q=mapUV*sc-.5,b=floor(q),t=q-b;
        ivec2 i0=ivec2(b);
        vec4 v=vec4(texelFetch(sceneClass,i0,0).r,texelFetch(sceneClass,i0+ivec2(1,0),0).r,
                    texelFetch(sceneClass,i0+ivec2(0,1),0).r,texelFetch(sceneClass,i0+ivec2(1,1),0).r);
        v=vec4(equal(floor(v*255.+.5),vec4(4.)));
        lawnScl=mix(mix(v.x,v.y,t.x),mix(v.z,v.w,t.x),t.y)>.5;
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
        const vec3 colors[10]=vec3[10](vec3(124,82,62),vec3(72,94,122),vec3(76,108,64),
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
    }`}),L=new u2.Group,g=72,b=[],y=new Uint32Array((B.cols-1)*(B.rows-1)*6),d=0,i=new u2.BufferAttribute(y,1);for(let A=0;A<B.rows-1;A+=g)for(let z=0;z<B.cols-1;z+=g){let P=Math.min(z+g,B.cols-1),q=Math.min(A+g,B.rows-1),x=d,$2=1/0,t=-1/0;for(let N2=A;N2<=q;N2++)for(let h=z;h<=P;h++){let E2=N2*B.cols+h;if($2=Math.min($2,D[E2]),t=Math.max(t,D[E2]),N2===q||h===P)continue;y[d++]=E2,y[d++]=E2+B.cols,y[d++]=E2+1,y[d++]=E2+B.cols,y[d++]=E2+B.cols+1,y[d++]=E2+1}let X2=new u2.BufferGeometry;X2.setAttribute("position",k),X2.setIndex(i),X2.setDrawRange(x,d-x),X2.boundingBox=new u2.Box3(new u2.Vector3(F+z*H,$2/100,E+A*H),new u2.Vector3(F+P*H,t/100,E+q*H)),X2.boundingSphere=X2.boundingBox.getBoundingSphere(new u2.Sphere);let Q2=new u2.Mesh(X2,n);b.push(Q2),L.add(Q2)}let Z2=new u2.BufferGeometry;Z2.setAttribute("position",k),Z2.setIndex(i),Z2.boundingBox=b.reduce((A,z)=>A.union(z.geometry.boundingBox),new u2.Box3),Z2.boundingSphere=Z2.boundingBox.getBoundingSphere(new u2.Sphere);let J2=new u2.Mesh(Z2,n);J2.visible=!1,L.add(J2);let R2=new Map;function _(A){if(R2.has(A))return R2.get(A);let z=Math.ceil((B.cols-1)/A),P=Math.ceil((B.rows-1)/A),q=new Uint32Array(z*P*6),x=0;for(let t=0;t<B.rows-1;t+=A)for(let X2=0;X2<B.cols-1;X2+=A){let Q2=Math.min(X2+A,B.cols-1),N2=Math.min(t+A,B.rows-1),h=t*B.cols+X2,E2=t*B.cols+Q2,p2=N2*B.cols+X2,b2=N2*B.cols+Q2;q[x++]=h,q[x++]=p2,q[x++]=E2,q[x++]=p2,q[x++]=b2,q[x++]=E2}let $2=new u2.BufferAttribute(q.subarray(0,x),1);return R2.set(A,$2),$2}return{mesh:L,height:T,info:B,thematic:e,merge(A,z=1){let P=z===!0?2:z||1,q=P>1?_(P):i;if(Z2.index!==q)Z2.setIndex(q);if(J2.visible===A)return;J2.visible=A;for(let x of b)x.visible=!A},detail(A,z,P){if(A>=0.16||e.sportReady.value||j)return;if(!B.sportsBounds?.some(([q,x,$2,t])=>z.x+P>=q&&z.x-P<=$2&&z.z+P>=x&&z.z-P<=t))return;j=!0,J3("athletics-grain").then((q)=>{e.sportGrain.value=q,e.sportReady.value=1,V()}).catch(()=>{}).finally(()=>{j=!1})},onChange(A){V=A},set(A,z){if(A==="baseline"&&z===1)M("satellite","sentinel-rgb.webp");if(A==="canopyHeights"&&z)M("chm","canopy.png",!0);if((A==="contours"||A==="districtView")&&z)M("districtTex","districts.png");e[A].value=z}}}import*as a2 from"three";function w0($,J){let{band:K,stroke:B,crossing:G,polygon:X,guideArrow:I}=J;for(let Y of $){let E=function(O,H,T){if(!F.has(O))F.set(O,{type:H,points:[]});F.get(O).points.push(T)},f=function(O=new Set){for(let[H,T]of F)if(!O.has(H)){if(T.points.length>=2)B(T.type,T.points);F.delete(H)}},W=Y.sections,N=Y.axis==="x",Q=Y.name==="成府路",V=(O,H)=>N?[O,H]:[H,O],U=(O)=>Y.openings.some(([H,T])=>O>=H&&O<=T),M=(O,H,T)=>{let[C,k,j,e,n]=O;return V(C,H<0?k+(j-k)*T:e+(n-e)*T)};for(let O of Y.links){let H=O.kind==="footway",T=O.kind==="cycleway";J.link(O.points,H?2.2:T?3.3:O.kind==="service"?4.2:6,H?"#b9b2a2":T?"#93958d":"#777a76",H?2:1)}let D=(O,H)=>Y.shoulderOpenings[O].some(([T,C])=>H>=T&&H<=C),F=new Map;for(let O=0;O<W.length;O++){let n=function(L,g,b){e.add(L),E(L,g,b)},[H,T,C,k,j]=W[O];if(O){let[L,g,b,y,d]=W[O-1],i=(H+L)/2,Z2=(J2,R2,_,A,z,P,q)=>K(V(L,J2),V(L,R2),V(H,_),V(H,A),z,P,q);Z2(g,d,j,T,"#757775",0.09,1);{if(!U(i)&&(y-b>0.45||k-C>0.45))Z2(b,y,k,C,Q?"#b5b2a5":"#9caa82",0.115,Q?2:1);if(!N&&!D(1,i)){let J2=(R2)=>R2<135?1.15+0.8*Math.max(0,(R2+460)/595):2.1;Z2(d,d+J2(L),j+J2(H),j,"#b8ad9c",0.074,2)}else if(Q)for(let J2 of[-1,1]){if(D(J2<0?0:1,i))continue;let R2=J2<0?g:d,_=J2<0?T:j;Z2(R2,R2+J2*1.5,_+J2*1.5,_,"#a4a58a",0.092,1),Z2(R2+J2*1.5,R2+J2*4.7,_+J2*4.7,_+J2*1.5,"#999a93",0.087,1)}}}if(U(H)){f();continue}let e=new Set;if(k-C<0.45)n("center","opposing",V(H,(k+C)/2));for(let L of[-1,1]){let g=L<0?T:j;if(!D(L<0?0:1,H))n("edge"+L,"edge",V(H,g-L*0.28));if(Y.dividedRuns.some(([y,d,i])=>y===L&&H>=d&&H<=i)){let y=Y.dividedLanes;for(let d=1;d<y;d++)n(L+"lane"+d,"lane",M(W[O],L,d/y))}else if(N)n("cycle"+L,"edge",V(H,g-L*2.65));if(O%22===12){let y=(N?1:-1)*L;I(M(W[O],L,0.5),N?[y,0]:[0,y])}}f(e)}f();for(let O of Y.crossingStations){let H=W.findIndex((n)=>n[0]>=O);if(H<=0)continue;let T=W[H-1],C=W[H],k=(O-T[0])/(C[0]-T[0]),j=(n)=>T[n]+k*(C[n]-T[n]),e=j(3)-j(2)>1?[[j(1),j(2)],[j(3),j(4)]]:[[j(1),j(4)]];for(let[n,L]of e)G([V(O,n+0.25),V(O,L-0.25)],4);for(let n of[-1,1]){let L=(N?1:-1)*n,g=O-L*4.1,b=n<0?j(1):j(3),y=n<0?j(2):j(4);B("stop",[V(g,b+0.25),V(g,y-0.25)])}}if(!N){let O=W.find((j)=>j[0]>=144),H=W.find((j)=>j[0]>=168),T=(O[2]+O[3])/2,C=(H[2]+H[3])/2,k=(j)=>V(O[0]+(H[0]-O[0])*j,T+(C-T)*j);for(let j=1;j<11;j++){let e=j/11,[n,L]=k(e),g=e*1.75;X([[n-g,L+0.85],[n+g,L-0.85],[n+g,L-0.55],[n-g,L+1.15]],"#e2decd",0.158)}}}}function g0($,J){let{stroke:K,polygon:B,profile:G,atDistance:X,flat:I,quad:Y,beam:W}=J;for(let N of $.edges)K("seam",N);for(let N of $.observedEdges)K("curbJoint",N);for(let N of $.parking)B(N.ring,"#96948b",0.074);for(let N of $.bikes)B(N.ring,"#b2aa9b",0.074);for(let N of $.parking)for(let Q of N.rows)K("parking",Q);for(let N of $.bikes)for(let[Q,V]of N.rows){let U=I(...Q,0.73),M=I(...V,0.73);W(I(...Q,0.07),U,0.052,"#827e72"),W(U,M,0.052,"#a29e92"),W(M,I(...V,0.07),0.052,"#827e72")}for(let N of $.stairs){let Q=G(N.points,1.25),V=Q.at(-1).d,U=N.count||Math.max(2,Math.round(V/0.43)),M=(E,f)=>[-1,1].map((O)=>I(E.x+O*E.nx*N.width/2,E.z+O*E.nz*N.width/2,f)),D=M(Q[0],0.085),F;for(let E=1;E<=U;E++){let f=M(X(Q,E*V/U),0.085),O=Math.max(...[...D,...f].map((T)=>T[1])),H=([T,,C],k)=>[T,k,C];if(Y(H(D[0],O),H(D[1],O),H(f[1],O),H(f[0],O),E%2?"#b1aa97":"#b9b19e"),F!==void 0)Y(H(D[0],F),H(D[1],F),H(D[1],O),H(D[0],O),"#948d7c");F=O,D=f}}for(let N of $.fixtures){let[Q,V]=N.p;if(N.type==="bollard"){W(I(Q,V,0.04),I(Q,V,0.85),0.18,"#787971");continue}let[U,M]=N.dir,D=(F,E,f)=>I(Q+F*U-E*M,V+F*M+E*U,f);if(W(D(-1.4,0,0),D(-1.4,0,2.4),0.08,"#827f73"),W(D(-1.4,0,1.8),D(-1.4,0,2.35),0.34,"#78968c"),N.bench)W(D(-0.8,0,0.48),D(0.8,0,0.48),0.31,"#928978");if(N.shelter){for(let F of[-1.6,1.6])W(D(F,0.5,0),D(F,0.5,2.35),0.09,"#83887f");Y(D(-2,-0.8,2.38),D(2,-0.8,2.38),D(2,0.8,2.48),D(-2,0.8,2.48),"#9caca6")}}}var Z3={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function x0($,J,K=Z3.crosswalk.depth,B){let{bar:G,gap:X}=Z3.crosswalk,I=$.at(-1).d,Y=Math.floor((I+X)/(G+X)),W=(I-(Y-1)*(G+X))/2,N=[];for(let Q=0;Q<Y;Q++){let V=J($,W+Q*(G+X)),[U,M]=B||[V.nx,V.nz],D=K/(2*Math.hypot(U,M));N.push([[-1,1].map((F)=>[V.x+F*U*D,V.z+F*M*D]),G])}return N}var m7={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function P3({center:$,direction:J,length:K,movement:B}){let G=Math.hypot(...J),X=J[0]/G,I=J[1]/G;return m7[B].map(([Y,W])=>[$[0]+K*(W*X+Y*I),$[1]+K*(W*I-Y*X)])}var e1="#eee9d9",K3="#c7c6b6",A3=new Map;function j1($){if(!A3.has($))A3.set($,[1,3,5].map((J)=>parseInt($.slice(J,J+2),16)/255));return A3.get($)}var f0="#6b6d6a",c7="#999791";async function b0(){let[$,J,K]=await Promise.all([B1("art/3d/surfaces.json"),B1("data/zhongguancun-avenue.json"),v1((X)=>b1("art/environment/city-preview.webp?v=16200",X?{cache:"reload"}:void 0))]);K.anisotropy=4,T2.envCityMap.value=K;let B=(X)=>B1(X,{read:"blob"}).then((I)=>new Response(I.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),G=a1.then(()=>Promise.all([B("art/3d/paving.bin.gz"),B("art/3d/bridge-decks.bin.gz")])).then(([X,I])=>({packed:X,deckBuffer:I}));return{data:$,avenue:J,context:K,heavy:G}}function v0($,J,K,B,{data:G,avenue:X,context:I,heavy:Y}){let{height:W}=J,N=new a2.Group,Q=new a2.Group,V=new a2.Group,U=new Map;$.add(N,Q),V.visible=!1,N.add(V);let[M,D,F,E]=l1,f=new a2.PlaneGeometry(F-M,E-D,180,150);f.rotateX(-Math.PI/2),f.translate((F+M)/2,0,(D+E)/2);let O=f.attributes.position;for(let y=0;y<O.count;y++)O.setY(y,B(O.getX(y),O.getZ(y))-0.7);let H=new a2.ShaderMaterial({uniforms:J.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:`${I1}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        vec3 ink=sceneLight(cityInk(c,roads),p,vec3(0.,1.,0.),.35,.5,0.);
        gl_FragColor=vec4(mix(envHaze,ink,c.b),waterMask?.97:1.);}`}),T=new a2.Mesh(f,H);T.renderOrder=-2,$.add(T);let C=!1,k=0;function j(y){let d=n2().textureSize>=1024?6:3;if(C||y>d||Date.now()<k)return;C=!0,z8.then(()=>b1("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((i)=>{i.anisotropy=4,T2.envCityMap.value=i,I.dispose(),K()},()=>{C=!1,k=Date.now()+30000})}let e=[],n=!1,g={data:G,roads:N,sports:Q,outer:T,guide:V,detail:j,setWide:(y)=>{n=y;for(let d of e)d.setWide(y)}};Promise.all([Y,Q8()]).then(([y])=>b(y)).catch((y)=>console.error("Campus surfaces",y));function b({packed:y,deckBuffer:d}){function i(R,u,v,p,r,K2=0){let Y2=R.id+":"+Math.floor(u[0]/175)+","+Math.floor(u[2]/175),V2=U.get(Y2);if(!V2)V2={group:R,p:[],c:[],k:[]},U.set(Y2,V2);V2.p.push(...u,...v,...p),V2.c.push(...r,...r,...r),V2.k.push(K2,K2,K2)}function Z2(R,u,v){return[R,W(R,u)+v,u]}function J2(R,u,v,p,r,K2,Y2=0){i(R,u,v,p,K2,Y2),i(R,u,p,r,K2,Y2)}let R2=new a2.ShaderMaterial({side:a2.DoubleSide,uniforms:J.thematic,vertexShader:`
    attribute vec3 tint;attribute float surface;varying vec3 ink,p;varying float k;
    void main(){p=position;ink=tint;k=surface;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`
    ${I1}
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
    }`});function _(R,u=2.4){let v=[],p=0;for(let r=1;r<R.length;r++){let[K2,Y2]=R[r-1],[V2,L2]=R[r],U2=V2-K2,W2=L2-Y2,M2=Math.hypot(U2,W2);if(M2<0.003)continue;let O2=Math.ceil(M2/u);for(let _2=0;_2<O2;_2++)v.push([K2+U2*_2/O2,Y2+W2*_2/O2,p+M2*_2/O2]);p+=M2}if(p)v.push([...R.at(-1),p]);return v.map(([r,K2,Y2],V2)=>{let L2=v[Math.max(0,V2-1)],U2=v[Math.min(v.length-1,V2+1)],W2=U2[0]-L2[0],M2=U2[1]-L2[1],O2=Math.hypot(W2,M2)||1;return{x:r,z:K2,d:Y2,nx:-M2/O2,nz:W2/O2}})}function A(R,u,v){let p=R.x+u*R.nx,r=R.z+u*R.nz;return[p,v===null?W(p,r):v,r]}function z(R,u,v){let p={};for(let r of["x","z","nx","nz","d"])p[r]=R[r]+(u[r]-R[r])*v;return p}function P(R,u,v,p,r,K2,Y2=0,V2=null){let L2=j1(r);for(let U2=1;U2<u.length;U2++){let W2=u[U2-1],M2=u[U2];if(M2.d<=W2.d)continue;for(let O2=W2.d;O2<M2.d-0.00001;){let _2=V2?V2[0]+V2[1]:1,w2=O2-Math.floor((O2+0.0000001)/_2)*_2,l=!V2||w2<V2[0]-0.0000001,H2=V2?Math.min(M2.d,O2-w2+(l?V2[0]:_2)):M2.d;if(l){let j2=z(W2,M2,(O2-W2.d)/(M2.d-W2.d)),F2=z(W2,M2,(H2-W2.d)/(M2.d-W2.d)),m2=[[j2,-1],[j2,1],[F2,1],[F2,-1]].map(([e2,c2])=>{let l2=A(e2,v+c2*p/2,null);return l2[1]+=K2,l2});J2(R,...m2,L2,Y2)}O2=H2}}}function q(R,u,v,p,r){let K2=new a2.Vector3(...u),Y2=new a2.Vector3(...v),V2=Y2.clone().sub(K2).normalize(),L2=new a2.Vector3().crossVectors(V2,Math.abs(V2.y)>0.9?new a2.Vector3(1,0,0):new a2.Vector3(0,1,0)).normalize().multiplyScalar(p/2),U2=new a2.Vector3().crossVectors(V2,L2).normalize().multiplyScalar(p/2),W2=(w2)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([l,H2])=>w2.clone().addScaledVector(L2,l).addScaledVector(U2,H2).toArray()),M2=W2(K2),O2=W2(Y2),_2=j1(r);for(let w2=0;w2<4;w2++)J2(R,M2[w2],M2[(w2+1)%4],O2[(w2+1)%4],O2[w2],_2);J2(R,...O2,_2)}let x=new DataView(y);for(let R=0;R<x.byteLength;R+=14){let u=x.getUint16(R+12,!0),v=[0,4,8].map((p)=>Z2(x.getInt16(R+p,!0)/16,x.getInt16(R+p+2,!0)/16,0.032));i(N,...v,j1(u===1?f0:u===4?"#a09b90":c7),u)}let $2=new DataView(d);for(let R=0;R<$2.byteLength;R+=40){if($2.getUint8(R+39))continue;let u=[0,12,24].map((v)=>[0,4,8].map((p)=>$2.getFloat32(R+v+p,!0)));i(N,...u,[36,37,38].map((v)=>$2.getUint8(R+v)/255))}function t(R,u){let v=1;while(v<R.length-1&&R[v].d<u)v++;let p=R[v-1],r=R[v];return z(p,r,a2.MathUtils.clamp((u-p.d)/(r.d-p.d),0,1))}function X2(R,u,v=0){let p=Z3[R];P(N,u,v,p.width,p.color||e1,p.lift??0.158,0,p.pattern)}function Q2(R,u,v){for(let[p,r]of x0(_(R,1),t,u,v))P(N,_(p,1),0,r,"#dedbcc",0.162)}function N2(R,u,v){let p=a2.ShapeUtils.triangulateShape(R.map(([r,K2])=>new a2.Vector2(r,K2)),[]);for(let r of p)i(N,...r.map((K2)=>Z2(...R[K2],v)),j1(u))}let h=X.sections,E2=(R)=>X.openings.some(([u,v])=>R>=u&&R<=v);function p2(R,u,v){return Z2(R,u,v)}function b2(R,u){if(u<h[0][0]||u>h.at(-1)[0])return!1;let v=Math.min(h.length-1,Math.round((u-h[0][0])/2));return R>=h[v][1]-0.45&&R<=h[v][3]+0.45}function D2(R,u){let v=R.findIndex((Y2)=>Y2[0]>=u);if(v<=0)return v===0?R[0]:R.at(-1);let p=R[v-1],r=R[v],K2=(u-p[0])/(r[0]-p[0]);return p.map((Y2,V2)=>Y2+(r[V2]-Y2)*K2)}let s=X.junction.verges;for(let R=1;R<h.length;R++){let[u,v,,p]=h[R-1],[r,K2,,Y2]=h[R];if(u<s[0][0]||r>s.at(-1)[0]||E2((u+r)/2))continue;let[,V2,L2]=D2(s,u),[,U2,W2]=D2(s,r);for(let[M2,O2,_2,w2]of[[V2,v,K2,U2],[p,L2,W2,Y2]])J2(N,Z2(M2,u,0.052),Z2(O2,u,0.052),Z2(_2,r,0.052),Z2(w2,r,0.052),j1("#9a958b"),2)}for(let R of X.sides){let u=_(R.points,1.7),v=R.kind==="footway",p=R.kind==="cycleway";P(N,u,0,v?2.45:p?3.1:4.4,v?"#9c968c":p?"#878883":f0,0.067,v?2:1)}for(let R=1;R<h.length;R++){let[u,v,p,r]=h[R-1],[K2,Y2,V2,L2]=h[R],U2=(W2,M2,O2,_2,w2,l,H2)=>{let j2=Math.max(1,Math.ceil(Math.max(Math.abs(M2-W2),Math.abs(O2-_2))/2));for(let F2=0;F2<j2;F2++){let m2=F2/j2,e2=(F2+1)/j2;J2(N,p2(W2+(M2-W2)*m2,u,w2),p2(W2+(M2-W2)*e2,u,w2),p2(_2+(O2-_2)*e2,K2,w2),p2(_2+(O2-_2)*m2,K2,w2),j1(l),H2)}};if(U2(v,p,V2,Y2,0.09,"#767875",1),U2(p,r,L2,V2,0.09,"#777975",1),!E2((u+K2)/2))U2(p-0.22,p+0.22,V2+0.22,V2-0.22,0.16,"#c2baa1",0),U2(v-0.16,v+0.1,Y2+0.1,Y2-0.16,0.12,"#a8a596",0),U2(r-0.1,r+0.16,L2+0.16,L2-0.1,0.12,"#a8a596",0);if(R%28===0&&!E2(u))for(let[W2,M2]of[[(v+p)/2,1],[(p+r)/2,-1]]){let O2=(w2,l)=>Z2(W2+l,u+M2*w2,0.18),_2=j1("#afd6d9");J2(V,O2(-1.9,-0.18),O2(-1.9,0.18),O2(0.3,0.18),O2(0.3,-0.18),_2),i(V,O2(0.3,-0.72),O2(0.3,0.72),O2(2,0),_2)}}for(let R of X.markings)if(R.type==="crosswalk")Q2(R.points,R.depth,R.axis);else if(R.type==="arrow")N2(P3(R),e1,0.16);else X2(R.type,_(R.points,1.4));let z2={profile:_,atDistance:t,flat:Z2,crossing:Q2,polygon:N2,link:(R,u,v,p)=>P(N,_(R,1.8),0,u,v,0.068,p),stroke:(R,u)=>X2(R,_(u,1.4)),beam:(R,u,v,p)=>q(N,R,u,v,p),quad:(R,u,v,p,r)=>J2(N,R,u,v,p,j1(r)),band:(R,u,v,p,r,K2,Y2)=>{let V2=Math.max(1,Math.ceil(Math.max(Math.hypot(u[0]-R[0],u[1]-R[1]),Math.hypot(v[0]-p[0],v[1]-p[1]))/2)),L2=(U2,W2,M2)=>Z2(U2[0]+(W2[0]-U2[0])*M2/V2,U2[1]+(W2[1]-U2[1])*M2/V2,K2);for(let U2=0;U2<V2;U2++)J2(N,L2(R,u,U2),L2(R,u,U2+1),L2(p,v,U2+1),L2(p,v,U2),j1(r),Y2)},guideArrow:(R,u)=>{let v=P3({center:R,direction:u,length:3.6,movement:"through"}),p=a2.ShapeUtils.triangulateShape(v.map(([r,K2])=>new a2.Vector2(r,K2)),[]);for(let r of p)i(V,...r.map((K2)=>Z2(...v[K2],0.18)),j1("#afd6d9"))}};w0(G.citySections,z2),g0(G.campusStreets,z2);function W1(R,u){return G.citySections.some((v)=>{let[p,r]=v.axis==="x"?[R,u]:[u,R];if(p<v.sections[0][0]||p>v.sections.at(-1)[0])return!1;let[,K2,,,Y2]=D2(v.sections,p);return r>=K2-1&&r<=Y2+1&&v.crossingStations.some((V2)=>Math.abs(V2-p)<9)})}for(let{p:R,axis:u,width:v}of G.crossings){let[p,r]=R,[K2,Y2]=u,V2=-Y2,L2=K2;if(b2(p,r)||W1(p,r))continue;Q2([[p-V2*v/2,r-L2*v/2],[p+V2*v/2,r+L2*v/2]],3.3)}for(let R of G.imagePaint.filter((u)=>!b2(...u.points[0])))P(N,_(R.points),0,R.width,R.color,0.121);for(let[,R]of G.curbs){let u=_(R,1);for(let v=1;v<u.length;v++){let p=u[v-1],r=u[v];q(N,[p.x,W(p.x,p.z)+0.12,p.z],[r.x,W(r.x,r.z)+0.12,r.z],0.145,"#bab6a6")}}let N1=[];for(let{p:R,axis:u,width:v}of G.signals){if(N1.some((U2)=>Math.hypot(U2[0]-R[0],U2[1]-R[1])<9))continue;N1.push(R);let[p,r]=u,K2=R[1]+p*(v/2+0.8),Y2=R[0]-r*(v/2+0.8);if(b2(...R)){let[,U2,,W2]=D2(h,K2);Y2=r>0?U2-0.7:W2+0.7}let V2=W(Y2,K2);q(N,[Y2,V2,K2],[Y2,V2+4.5,K2],0.14,K3);let L2=[Y2+r*2.8,V2+4.35,K2-p*2.8];q(N,[Y2,V2+4.35,K2],L2,0.13,K3),q(N,[L2[0],L2[1]-0.72,L2[2]],L2,0.3,"#404845");for(let U2=0;U2<3;U2++){let W2=[L2[0]-p*0.17,L2[1]-0.13-0.23*U2,L2[2]-r*0.17];q(N,W2,[W2[0]-p*0.05,W2[1],W2[2]-r*0.05],0.13,["#ad7465","#a79764","#688b75"][U2])}}let K1=new Map,Z1=(R)=>R.join(",");for(let R of G.bridges.filter((u)=>u.part==="span")){let u=Math.max(...R.points.map(([v,p])=>W(v,p)))+5.15;for(let v of R.points)K1.set(Z1(v),u)}for(let R of G.bridges){let u=R.part==="stairs",v=R.points,p=_(v,u?0.38:1.4);if(!p.length)continue;let r=p.at(-1).d,K2=K1.get(Z1(v[0]))??W(...v[0])+5.15,Y2=W(...v.at(-1))+0.1,V2=Math.max(1,Math.round((K2-Y2)/0.155)),L2=(W2)=>u?K2+(Y2-K2)*Math.round(W2/r*V2)/V2:K2,U2=-10;for(let W2=0;W2<p.length;W2++){let M2=p[W2],O2=L2(M2.d);if(W2){let _2=p[W2-1],w2=L2(_2.d),l=j1("#aea99b"),H2=R.width/2,j2=A(_2,-H2,w2),F2=A(_2,H2,w2),m2=A(M2,H2,w2),e2=A(M2,-H2,w2);if(J2(N,j2,F2,m2,e2,l),u&&w2!==O2)J2(N,e2,m2,A(M2,H2,O2),A(M2,-H2,O2),j1("#877f70"));for(let c2 of[-1,1]){let l2=c2*H2;J2(N,A(_2,l2,w2),A(M2,l2,w2),A(M2,l2,O2-0.38),A(_2,l2,w2-0.38),j1("#837d70"));for(let y2 of[0.52,1.08])q(N,A(_2,l2,w2+y2),A(M2,l2,O2+y2),0.078,K3)}}if(M2.d-U2>=2.05||W2===p.length-1){for(let _2 of[-1,1])q(N,A(M2,_2*R.width/2,O2),A(M2,_2*R.width/2,O2+1.08),0.086,K3);U2=M2.d}}if(!u)for(let W2 of[p[0],p.at(-1)])q(N,[W2.x,W(W2.x,W2.z),W2.z],[W2.x,K2-0.38,W2.z],0.6,"#959184")}for(let[R,u]of G.sportsPaint)P(Q,_(u,1.65),0,R,e1,0.082);for(let[R,u,v,p]of G.goals){let r=W((R[0]+u[0])/2,(R[1]+u[1])/2)+0.055,K2=(Y2,V2,L2=0)=>[Y2[0]-v[0]*L2,r+V2,Y2[1]-v[1]*L2];for(let Y2 of[R,u])q(Q,K2(Y2,0),K2(Y2,p),0.1,e1),q(Q,K2(Y2,p),K2(Y2,p*0.77,1.1),0.07,e1),q(Q,K2(Y2,p*0.77,1.1),K2(Y2,0,1.5),0.07,e1);q(Q,K2(R,p),K2(u,p),0.1,e1),q(Q,K2(R,p*0.77,1.1),K2(u,p*0.77,1.1),0.07,e1)}let s2=new Map;for(let R of U.values()){if(!s2.has(R.group))s2.set(R.group,[]);s2.get(R.group).push({position:R.p,tint:R.c,surface:R.k})}for(let[R,u]of s2)e.push(t8(R,R2,u,{position:3,tint:3,surface:1}));for(let R of e)R.setWide(n);U.clear(),K()}return g}import*as _8 from"three";function y0($,J,K,B,G,X,I){let Y=window.CAMPUS,W=[],N=new _8.Vector3,Q=null;function V(L){if(!I||L.button>0)return;Q={id:L.currentTarget.dataset.id,x:L.clientX,y:L.clientY,pointer:L.pointerId},I.dispatchEvent(new PointerEvent("pointerdown",L)),L.preventDefault()}addEventListener("pointerup",(L)=>{if(!Q||L.pointerId!==Q.pointer)return;let{id:g,x:b,y}=Q;if(Q=null,g&&Math.hypot(L.clientX-b,L.clientY-y)<6)setTimeout(()=>G(g))},!0),addEventListener("pointercancel",()=>{Q=null});let U=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function M(L){let g=J.get(L.id);if(g){let y=L.campus==="thu"&&L.point;return new _8.Vector3(y?y[0]:g.origin[0],g.bounds[4]+1.3,y?y[1]:g.origin[2])}let b=L.point;if(!b){let y=(L.x-Y.screenOrigin[0])/2.1213203436,d=(L.y-Y.screenOrigin[1])/1.0606601718;b=[(y+d)/2,(d-y)/2]}return new _8.Vector3(b[0],B.height(...b)+0.5,b[1])}let D=new Map;for(let L of $.values()){let g=M(L);if(!Number.isFinite(g.x)||!Number.isFinite(g.z))continue;let b=U.indexOf(L.district);D.set(L.id,{id:L.id,name:L.name,pt:g,rank:K.has(L.id)||L.major?-1:b<0?6:b,known:!["未命名","待核","未核名","地图单体"].some((y)=>L.name.includes(y)),source:L.source,title:[L.name,...L.aliases||[]].join(" · ")})}let F=new Map,E=new Map,f=(L,g)=>Math.floor(L/30)+","+Math.floor(g/30);for(let L of D.values()){let g=f(L.pt.x,L.pt.z);if(!E.has(g))E.set(g,[]);E.get(g).push(L)}for(let L of D.values()){let g=Math.floor(L.pt.x/30),b=Math.floor(L.pt.z/30);for(let y=-1;y<=1;y++)for(let d=-1;d<=1;d++)for(let i of E.get(g+y+","+(b+d))||[]){if(i===L||L.name.length<2||i.name.length<2||!(L.name.includes(i.name)||i.name.includes(L.name)))continue;if((L.pt.x-i.pt.x)**2+(L.pt.z-i.pt.z)**2>900)continue;if(!F.has(L.id))F.set(L.id,[]);F.get(L.id).push(i.id)}}let O=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],H=[...D.values()].sort((L,g)=>L.rank-g.rank),T=O.map(([L,g])=>D.has(L)?{...D.get(L),name:g||D.get(L).name,priority:!0}:null).filter(Boolean),C=new Set(T.map((L)=>L.id)),k=H.filter((L)=>$.get(L.id)?.major&&!C.has(L.id)),j=B.info.labels.map(([L,g,b])=>({pt:new _8.Vector3(L,b-B.info.datum+0.12,g),n:b,name:b+" m"})),e=B.info.laser.map(([L,g,b,y,d,i,Z2])=>({pt:new _8.Vector3(L,B.height(L,g)+0.3,g),name:b.toFixed(2)+" m · "+y,title:d+" · "+i+" · "+Z2}));function n(L,g,b,y,d){let{clientWidth:i,clientHeight:Z2}=g,J2=d.density==="major",R2=[],_=new Set,A=new Set,z=0,P=i<600?12:28,q=i<600?42:55;function x(h,E2,p2=!1){if(!h)return;if(N.copy(h.pt),d.flat&&E2==="name")N.y=B.height(N.x,N.z)+0.5;if(N.project(L),N.z<-1||N.z>1||Math.abs(N.x)>1||N.y<-1||!p2&&N.y>1)return;let b2=(N.x+1)*i/2,D2=p2?Math.max(40,(1-N.y)*Z2/2):(1-N.y)*Z2/2,s=(h.name.length*(E2==="name"||E2==="zone"?12:6.5)+16)/2;if(b2<s||b2>i-s||D2<23||D2>Z2-8)return;if(!p2&&J2&&E2==="name"&&(D2<Math.min(80,Z2*0.16)||D2>Z2-Math.min(95,Z2*0.12)))return;if(!p2&&(_.has(h.name)||F.get(h.id)?.some((s2)=>A.has(s2))||R2.some(([s2,R,u])=>Math.abs(s2-b2)<u+s+(J2?P:4)&&Math.abs(R-D2)<(J2?q:25))))return;let z2=W[z];if(!z2)z2=document.createElement("button"),z2.type="button",z2.onpointerdown=V,z2.onclick=(s2)=>{if((!I||s2.detail===0)&&z2.dataset.id)G(z2.dataset.id)},W.push(z2),X.append(z2);if(z++,z2.hidden)z2.hidden=!1;let W1=E2==="name"?"marker"+(h.id===y?" selected":""):"height-label "+E2;if(z2.className!==W1)z2.className=W1;if(z2.textContent!==h.name)z2.textContent=h.name;let N1=h.title||h.name,K1=h.id||"",Z1=E2==="name"?0:-1;if(z2.title!==N1)z2.title=N1;if(z2.dataset.id!==K1)z2.dataset.id=K1;if(z2.tabIndex!==Z1)z2.tabIndex=Z1;if(z2.style.translate=Math.round(b2)+"px "+Math.round(D2)+"px",R2.push([b2,D2,s]),E2==="name"){if(_.add(h.name),h.id)A.add(h.id)}}let $2=d.density!=="none";if($2&&d.zones)for(let h of d.zones)x(h,"zone");if($2){let h=D.get(y),E2=h&&d.top?.(y);x(h&&E2>h.pt.y-1.3?{...h,pt:h.pt.clone().setY(E2+1.3)}:h,"name",!0)}if(d.laser)for(let h of e)x(h,"laser");if(d.contours){for(let h of j)if(h.n%d.interval===0)x(h,"contour")}let t=J.get(y)?.bounds||$.get(y)?.bounds,X2=t?(h)=>h.x>t[0]-4&&h.x<t[3]+4&&h.z>t[2]-4&&h.z<t[5]+4:()=>!1,Q2=H;if(d.density==="major"){for(let h of k)N.copy(h.pt).project(L),h.distance=N.x**2+N.y**2;Q2=[...T,...k.sort((h,E2)=>h.distance-E2.distance)]}let N2=Math.max(4,Math.min(10,Math.round(i*Z2/60000)+1));if($2)for(let h of Q2){if(d.density==="major"&&_.size>=N2)break;if(!h.known||h.id===y||X2(h.pt)||!h.priority&&(b>680&&h.rank>4||b>350&&h.rank>7))continue;x(h,"name")}for(let h=z;h<W.length;h++)if(!W[h].hidden)W[h].hidden=!0}return{render:n,anchor:M}}import{Controls as d7,MOUSE as P8,Quaternion as u0,Spherical as h0,TOUCH as O8,Vector2 as y1,Vector3 as m1,Plane as l7,Ray as o7,MathUtils as n7}from"three";var p0={type:"change"},L3={type:"start"},c0={type:"end"},X3=new o7,m0=new l7,i7=Math.cos(70*n7.DEG2RAD),U1=new m1,T1=2*Math.PI,t2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},E3=0.000001;class R3 extends d7{constructor($,J=null){super($,J);if(this.state=t2.NONE,this.enabled=!0,this.target=new m1,this.cursor=new m1,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:P8.ROTATE,MIDDLE:P8.DOLLY,RIGHT:P8.PAN},this.touches={ONE:O8.ROTATE,TWO:O8.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new m1,this._lastQuaternion=new u0,this._lastTargetPosition=new m1,this._quat=new u0().setFromUnitVectors($.up,new m1(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new h0,this._sphericalDelta=new h0,this._scale=1,this._panOffset=new m1,this._rotateStart=new y1,this._rotateEnd=new y1,this._rotateDelta=new y1,this._panStart=new y1,this._panEnd=new y1,this._panDelta=new y1,this._dollyStart=new y1,this._dollyEnd=new y1,this._dollyDelta=new y1,this._dollyDirection=new m1,this._mouse=new y1,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=r7.bind(this),this._onPointerDown=s7.bind(this),this._onPointerUp=a7.bind(this),this._onContextMenu=X6.bind(this),this._onMouseWheel=$6.bind(this),this._onKeyDown=J6.bind(this),this._onTouchStart=Z6.bind(this),this._onTouchMove=K6.bind(this),this._onMouseDown=t7.bind(this),this._onMouseMove=e7.bind(this),this._interceptControlDown=Y6.bind(this),this._interceptControlUp=Q6.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(p0),this.update(),this.state=t2.NONE}update($=null){let J=this.object.position;if(U1.copy(J).sub(this.target),U1.applyQuaternion(this._quat),this._spherical.setFromVector3(U1),this.autoRotate&&this.state===t2.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let K=this.minAzimuthAngle,B=this.maxAzimuthAngle;if(isFinite(K)&&isFinite(B)){if(K<-Math.PI)K+=T1;else if(K>Math.PI)K-=T1;if(B<-Math.PI)B+=T1;else if(B>Math.PI)B-=T1;if(K<=B)this._spherical.theta=Math.max(K,Math.min(B,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(K+B)/2?Math.max(K,this._spherical.theta):Math.min(B,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let G=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let X=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),G=X!=this._spherical.radius}if(U1.setFromSpherical(this._spherical),U1.applyQuaternion(this._quatInverse),J.copy(this.target).add(U1),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let X=null;if(this.object.isPerspectiveCamera){let I=U1.length();X=this._clampDistance(I*this._scale);let Y=I-X;this.object.position.addScaledVector(this._dollyDirection,Y),this.object.updateMatrixWorld(),G=!!Y}else if(this.object.isOrthographicCamera){let I=new m1(this._mouse.x,this._mouse.y,0);I.unproject(this.object);let Y=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),G=Y!==this.object.zoom;let W=new m1(this._mouse.x,this._mouse.y,0);W.unproject(this.object),this.object.position.sub(W).add(I),this.object.updateMatrixWorld(),X=U1.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(X!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(X).add(this.object.position);else if(X3.origin.copy(this.object.position),X3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(X3.direction))<i7)this.object.lookAt(this.target);else m0.setFromNormalAndCoplanarPoint(this.object.up,this.target),X3.intersectPlane(m0,this.target)}else if(this.object.isOrthographicCamera){let X=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),X!==this.object.zoom)this.object.updateProjectionMatrix(),G=!0}if(this._scale=1,this._performCursorZoom=!1,G||this._lastPosition.distanceToSquared(this.object.position)>E3||8*(1-this._lastQuaternion.dot(this.object.quaternion))>E3||this._lastTargetPosition.distanceToSquared(this.target)>E3)return this.dispatchEvent(p0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return T1/60*this.autoRotateSpeed*$;else return T1/60/60*this.autoRotateSpeed}_getZoomScale($){let J=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*J)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,J){U1.setFromMatrixColumn(J,0),U1.multiplyScalar(-$),this._panOffset.add(U1)}_panUp($,J){if(this.screenSpacePanning===!0)U1.setFromMatrixColumn(J,1);else U1.setFromMatrixColumn(J,0),U1.crossVectors(this.object.up,U1);U1.multiplyScalar($),this._panOffset.add(U1)}_pan($,J){let K=this.domElement;if(this.object.isPerspectiveCamera){let B=this.object.position;U1.copy(B).sub(this.target);let G=U1.length();G*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*G/K.clientHeight,this.object.matrix),this._panUp(2*J*G/K.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/K.clientWidth,this.object.matrix),this._panUp(J*(this.object.top-this.object.bottom)/this.object.zoom/K.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,J){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let K=this.domElement.getBoundingClientRect(),B=$-K.left,G=J-K.top,X=K.width,I=K.height;this._mouse.x=B/X*2-1,this._mouse.y=-(G/I)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(T1*this._rotateDelta.x/J.clientHeight),this._rotateUp(T1*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let J=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(T1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);J=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-T1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);J=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(T1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);J=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-T1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);J=!0;break}if(J)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),K=0.5*($.pageX+J.x),B=0.5*($.pageY+J.y);this._rotateStart.set(K,B)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),K=0.5*($.pageX+J.x),B=0.5*($.pageY+J.y);this._panStart.set(K,B)}}_handleTouchStartDolly($){let J=this._getSecondPointerPosition($),K=$.pageX-J.x,B=$.pageY-J.y,G=Math.sqrt(K*K+B*B);this._dollyStart.set(0,G)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let K=this._getSecondPointerPosition($),B=0.5*($.pageX+K.x),G=0.5*($.pageY+K.y);this._rotateEnd.set(B,G)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(T1*this._rotateDelta.x/J.clientHeight),this._rotateUp(T1*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),K=0.5*($.pageX+J.x),B=0.5*($.pageY+J.y);this._panEnd.set(K,B)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let J=this._getSecondPointerPosition($),K=$.pageX-J.x,B=$.pageY-J.y,G=Math.sqrt(K*K+B*B);this._dollyEnd.set(0,G),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let X=($.pageX+J.x)*0.5,I=($.pageY+J.y)*0.5;this._updateZoomParameters(X,I)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId){this._pointers.splice(J,1);return}}_isTrackingPointer($){for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId)return!0;return!1}_trackPointer($){let J=this._pointerPositions[$.pointerId];if(J===void 0)J=new y1,this._pointerPositions[$.pointerId]=J;J.set($.pageX,$.pageY)}_getSecondPointerPosition($){let J=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[J]}_customWheelEvent($){let J=$.deltaMode,K={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(J){case 1:K.deltaY*=16;break;case 2:K.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)K.deltaY*=10;return K}}function s7($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function r7($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function a7($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(c0),this.state=t2.NONE;break;case 1:let J=this._pointers[0],K=this._pointerPositions[J];this._onTouchStart({pointerId:J,pageX:K.x,pageY:K.y});break}}function t7($){let J;switch($.button){case 0:J=this.mouseButtons.LEFT;break;case 1:J=this.mouseButtons.MIDDLE;break;case 2:J=this.mouseButtons.RIGHT;break;default:J=-1}switch(J){case P8.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=t2.DOLLY;break;case P8.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=t2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=t2.ROTATE}break;case P8.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=t2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=t2.PAN}break;default:this.state=t2.NONE}if(this.state!==t2.NONE)this.dispatchEvent(L3)}function e7($){switch(this.state){case t2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case t2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case t2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function $6($){if(this.enabled===!1||this.enableZoom===!1||this.state!==t2.NONE)return;$.preventDefault(),this.dispatchEvent(L3),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(c0)}function J6($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function Z6($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case O8.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=t2.TOUCH_ROTATE;break;case O8.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=t2.TOUCH_PAN;break;default:this.state=t2.NONE}break;case 2:switch(this.touches.TWO){case O8.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=t2.TOUCH_DOLLY_PAN;break;case O8.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=t2.TOUCH_DOLLY_ROTATE;break;default:this.state=t2.NONE}break;default:this.state=t2.NONE}if(this.state!==t2.NONE)this.dispatchEvent(L3)}function K6($){switch(this._trackPointer($),this.state){case t2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case t2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case t2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case t2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=t2.NONE}}function X6($){if(this.enabled===!1)return;$.preventDefault()}function Y6($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function Q6($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as B2 from"three";import*as _1 from"three";function d0($,J,K,B,G){let X=!1,I=null,Y=0,W=new _1.Box3;for(let N of J.models)if(N.signs)W.expandByPoint(new _1.Vector3(...N.bounds.slice(0,3))),W.expandByPoint(new _1.Vector3(...N.bounds.slice(3)));return function(Q){let V=J.signTexture;if(!V||I||X||Date.now()<Y||!Q.intersectsBox(W))return;X=!0,new _1.TextureLoader().load(K+V.file+"?v="+J.geometryRevision,(U)=>{U.flipY=!1,U.anisotropy=8;let M=[],D=[];for(let f of J.models){let O=f.signs;if(!O)continue;for(let H=0;H<O.length;H+=5){for(let T=0;T<3;T++)M.push(f.origin[T]+O[H+T]/64);D.push(O[H+3]/(16*V.size[0]),O[H+4]/(16*V.size[1]))}}let F=new _1.BufferGeometry;F.setAttribute("position",new _1.Float32BufferAttribute(M,3)),F.setAttribute("uv",new _1.Float32BufferAttribute(D,2));let E=new _1.ShaderMaterial({uniforms:{...B,lettering:{value:U}},side:_1.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
          varying vec2 coord; varying vec3 world;
          void main(){coord=uv;world=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
        `,fragmentShader:`
          ${I1}
          varying vec2 coord; varying vec3 world; uniform sampler2D lettering;
          void main(){
            vec4 ink=texture2D(lettering,coord);
            if(ink.a<.38)discard;
            vec3 normal=normalize(cross(dFdx(world),dFdy(world)));
            gl_FragColor=vec4(sceneLight(ink.rgb,world,normal,.0,.55,.12),1.);
          }
        `});I=new _1.Mesh(F,E),$.add(I),G()},void 0,()=>{X=!1,Y=Date.now()+5000})}}function l0($,J,K,B,G){let X=null,I=null,Y=null,W,N=[],Q=new Map;function V(D){for(let F of D)B(F)}function U(){clearTimeout(W),Y?.terminate(),Y=null,V(N),N=[]}function M(D){if(D!==null&&Date.now()<(Q.get(D)||0))D=null;if(D===I)return;if(U(),I=D,X)V(X.meshes),X=null;if(D===null)return;W=setTimeout(()=>{let F=$[D],E=F.parts,f=0;Y=new Worker("orbit-worker.js");let O=()=>{Q.set(D,Date.now()+30000),U(),I=null,G()};function H(){let[T,C]=E[f];Y.postMessage({key:D,url:"art/3d/parts/"+F.file+"-"+T+".bin.gz"+J,groups:[[{index:D,origin:F.origin,offset:0,count:C,retint:F.retint}]]})}Y.onerror=O,Y.onmessage=({data:T})=>{if(T.error){O();return}if(T.batch){let C=K(T.batch);C.visible=!1,N.push(C)}if(T.done&&++f===E.length){X={index:D,meshes:N},N=[],Y.terminate(),Y=null;for(let C of X.meshes)C.visible=!0;G()}else if(T.done)H()},H()},180)}return{update:M,showing:(D)=>X?.index===D,requested:()=>I,meshes:()=>X?.meshes||[]}}import*as g1 from"three";var o0={},C3=6,n0=14;function Y3(){return 0}function i0($){let J=(K)=>{let B=Y3(K)>0;if(B==="FACADES"in $.defines)return;if(B)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};J(d2.tier),F1(J)}function B6($,J){let K=o0[J.includes("tsinghua")?"thu":"pku"]||{},B=new Float32Array($.length*C3*4);for(let[X,I]of $.entries()){let Y=K[I.id];if(!Y)continue;let W=X*C3*4,N=Y.ent||[],Q=N[0]||[0,0,-1,0],V=N[1]||[0,0,-1,0];B.set([I.bounds[1],Y.fh,Y.g,Y.st],W),B.set([Y.wall[0]/255,Y.wall[1]/255,Y.wall[2]/255,Y.sty+16*(Y.flat||0)],W+4),B.set([Y.w[0],Y.w[1],Y.w[2],Y.w[3]],W+8),B.set([Y.frame[0]/255,Y.frame[1]/255,Y.frame[2]/255,Y.px],W+12),B.set([Y.pz,Q[0],Q[1],Q[2]*8+Q[3]],W+16);let U=Y.base?(Y.base[0]>>3<<10|Y.base[1]>>3<<5|Y.base[2]>>3)*4+(Y.bs||1):0;B.set([V[0],V[1],V[2]*8+V[3],U],W+20)}let G=new g1.DataTexture(B,C3,$.length,g1.RGBAFormat,g1.FloatType);return G.needsUpdate=!0,G}function s0($,J){let K={facadeTex:{value:B6($,J)},facadeLevel:{value:Y3(d2.tier)}};return F1((B)=>{K.facadeLevel.value=Y3(B)}),K}var r0=`
flat varying float fOwner;
void facadeFetch(float owner,float count){fOwner=owner;}`,a0=`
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
  if(facadeLevel<.5 || abs(n.y)>.5 || sw==${n0}.)return f;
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
}`;function t0($,J,K){let G=(o0[K.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!G||!G.ent||Y3(d2.tier)===0)return null;let X=[],I=[],Y=[0.8,0.79,0.76],W=[0.7,0.69,0.66];function N(V,U,M,D,F,E,f){let O=[[V,U,M],[D,U,M],[D,F,M],[V,F,M],[V,U,E],[D,U,E],[D,F,E],[V,F,E]],H=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[T,C,k,j]of H)for(let e of[T,C,k,T,k,j])X.push(...O[e]),I.push(f[0]*255,f[1]*255,f[2]*255,n0)}for(let[V,U,M,D]of G.ent){let j=function(e,n,L,g,b,y,d){let i=[V+f*e+F*L,V+f*n+F*L,V+f*n+F*g,V+f*e+F*g],Z2=[U+O*e+E*L,U+O*n+E*L,U+O*n+E*g,U+O*e+E*g];N(Math.min(...i),b,Math.min(...Z2),Math.max(...i),y,Math.max(...Z2),d)},F=M===0?1:M===1?-1:0,E=M===3?1:M===4?-1:0,f=E,O=-F,H=$.bounds[1],T=D/2+0.7,C=D>3?2.2:1.6,k=Math.min(G.g-0.25,3.05);if(j(-T,T,-0.4,C,H+k-0.22,H+k,Y),D>3)j(-T+0.15,-T+0.4,C-0.35,C-0.1,H,H+k-0.22,W),j(T-0.4,T-0.15,C-0.35,C-0.1,H,H+k-0.22,W);for(let e=0;e<3;e++)j(-T+0.2-e*0.12,T-0.2+e*0.12,-0.3,0.5+(e+1)*0.32,H-0.02,H+0.38-e*0.12,W)}let Q=new g1.BufferGeometry;return Q.setAttribute("position",new g1.BufferAttribute(new Float32Array(X),3)),Q.setAttribute("tint",new g1.BufferAttribute(new Uint8Array(I),4,!0)),Q.setAttribute("owner",new g1.BufferAttribute(new Uint16Array(X.length/3).fill(J),1)),Q.computeBoundingSphere(),Q.computeBoundingBox(),Q}var T3=null;function e0($){T3=$}function x8($,J){if(!T3){J();return}let K=!1,B=()=>{if(!K)K=!0,J()};T3($).then(B,B)}var u1=-1;import*as x1 from"three";function $7($,J){let K=1/0,B=1/0,G=1/0,X=-1/0,I=-1/0,Y=-1/0;for(let W=0;W<J.length;W+=3){let N=J[W],Q=J[W+1],V=J[W+2];if(N<K)K=N;if(N>X)X=N;if(Q<B)B=Q;if(Q>I)I=Q;if(V<G)G=V;if(V>Y)Y=V}if(!(K<=X)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new x1.Box3(new x1.Vector3(K,B,G),new x1.Vector3(X,I,Y)),$.boundingSphere=new x1.Sphere(new x1.Vector3((K+X)/2,(B+I)/2,(G+Y)/2),Math.hypot(X-K,I-B,Y-G)/2)}function J7($){let J=1/0,K=1/0,B=1/0,G=-1/0,X=-1/0,I=-1/0;for(let Y=0;Y<$.length;Y+=3){let W=$[Y],N=$[Y+1],Q=$[Y+2];if(W<J)J=W;if(W>G)G=W;if(N<K)K=N;if(N>X)X=N;if(Q<B)B=Q;if(Q>I)I=Q}return J<=G?new x1.Box3(new x1.Vector3(J,K,B),new x1.Vector3(G,X,I)):new x1.Box3}import*as x2 from"three";var Z7=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1208.2,-705.8],[1209.8,-488.2],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];var q3=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],A8=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],K7=800,H8={...T2,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]}},X7=`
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
}`,Y7=`
${I1}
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
  gl_FragColor=vec4(color,1.);
}`;async function H6($){let J=await B1("art/3d/"+$,{read:"blob"});return new Response(J.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function W6($,J,K){let B=J.templates[K],X=B.vertexCount,I=B.vertexOffset*16,Y=new DataView($),W=new Float32Array(X*3),N=new Int8Array(X*3),Q=new Uint16Array(X*2),V=new Uint8Array(X),U=new Uint8Array(X),M=new Uint8Array(X);for(let F=0;F<X;F++){let E=I+F*16;for(let f=0;f<3;f++)W[3*F+f]=Y.getInt16(E+2*f,!0)/64,N[3*F+f]=Y.getInt8(E+6+f);V[F]=Y.getUint8(E+9),Q[2*F]=Y.getUint16(E+10,!0),Q[2*F+1]=Y.getUint16(E+12,!0),U[F]=Y.getUint8(E+14),M[F]=Y.getUint8(E+15)}let D=new x2.BufferGeometry;return D.setAttribute("position",new x2.BufferAttribute(W,3)),D.setAttribute("normal",new x2.BufferAttribute(N,3,!0)),D.setAttribute("uv",new x2.BufferAttribute(Q,2,!0)),D.setAttribute("kind",new x2.BufferAttribute(V,1)),D.setAttribute("drop",new x2.BufferAttribute(U,1)),D.setAttribute("ao",new x2.BufferAttribute(M,1)),D.setIndex(new x2.BufferAttribute(new Uint16Array($,J.vertexBytes+B.indexOffset*2,B.indexCount),1)),D}function V6($){let J=$.attributes.kind.array,K=$.attributes.position.array,B=$.index.array,G=[],X=[];for(let M=0;M<J.length;M++)if(J[M]===2)X.push(M);for(let M=0;M<B.length;M+=3)if(J[B[M]]===4)G.push(B[M],B[M+1],B[M+2]);if(X.length<8)return null;let I=0,Y=0,W=X[0],N=X[0];for(let M of X){if(I+=K[M*3],Y+=K[M*3+2],K[M*3+1]>K[W*3+1])W=M;if(K[M*3+1]<K[N*3+1])N=M}I/=X.length,Y/=X.length;let Q=[,,,,,,].fill(-1),V=[,,,,,,].fill(-1);for(let M of X){if(M===W||M===N)continue;let D=K[M*3]-I,F=K[M*3+2]-Y,E=D*D+F*F,f=Math.floor((Math.atan2(F,D)/Math.PI+1)*3)%6;if(E>V[f])V[f]=E,Q[f]=M}let U=Q.filter((M)=>M>=0);if(U.length<3)return null;for(let M=0;M<U.length;M++){let D=U[M],F=U[(M+1)%U.length];G.push(W,D,F,N,F,D)}return G}function S3($,J,K,B,G,X){let I=new x2.Group;$.add(I);let Y=new Set(Z7.map(([P,q])=>P+","+q)),W=[],N=[];J.forEach((P,q)=>{if(!Y.has(P[1]+","+P[2]))W.push(P),N.push(Number(G[q])||0)});let Q=new Uint8Array(W.length),V=new Uint8Array(W.length),U=new x2.ShaderMaterial({uniforms:H8,vertexShader:X7,fragmentShader:Y7,side:x2.DoubleSide,defines:{INSTANCED:1}}),M=new x2.ShaderMaterial({uniforms:H8,vertexShader:X7,fragmentShader:Y7,side:x2.DoubleSide}),D=new x2.Object3D,F=new Map,E=new Map,f=!1,O,H=A8[n2().treeDetail]||A8[2],T=[],C=!1,k=null,j=!1,e=()=>!n2().treeDetail,n=new Set,L=0,g=(P)=>Math.abs(Math.round(P[1]*7+P[2]*13))%2,b=(P)=>Math.abs(Math.sin(P[1]*12.9898+P[2]*78.233)*43758.5453)%1,y=(P)=>{let[,q,x,$2]=P;return D.position.set(q,B(q,x),x),D.rotation.set(0,Math.abs(q*19+x*37)%6.28,0),D.scale.setScalar($2),D.updateMatrix(),D.matrix};function d(P){let q=N[P];return q===1?5:q===2?7:q===3?4:q===4?2:q===5?9:0}let i=a1.then(()=>Promise.all([H6("trees-species.bin.gz"),B1("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((P)=>P.ok?P.json():null).catch(()=>null),v1(()=>b1("art/3d/tree-atlas.webp")),Q8()])).then(([P,q,x,$2])=>{$2.flipY=!1,$2.anisotropy=4,$2.generateMipmaps=!0,$2.minFilter=x2.LinearMipmapLinearFilter,H8.treeAtlas.value=$2,H8.treeBark.value=q.barkCells.map((N2)=>new x2.Vector4(...N2));let t=new Map;J.forEach((N2,h)=>t.set(N2,h)),W.forEach((N2,h)=>{let E2=x?.species?.[t.get(N2)];Q[h]=E2===void 0?d(h):parseInt(E2,36),V[h]=x?.paint?.[t.get(N2)]==="1"?16:0;let p2=x?.scale?.[t.get(N2)];if(p2)W[h]=[N2[0],N2[1],N2[2],p2]});let X2=new Map,Q2=(N2)=>{if(!X2.has(N2))X2.set(N2,W6(P,q,N2));return X2.get(N2)};k=(N2)=>{for(let D2 of T)I.remove(D2),D2.geometry.dispose();T=[],F.clear(),C=N2;let h=new Map;W.forEach((D2,s)=>{let z2=[Math.floor(D2[1]/K7),Math.floor(D2[2]/K7)].join("/");if(!h.has(z2))h.set(z2,[]);h.get(z2).push(s)});let E2=new x2.Vector3,p2=new x2.Vector3,b2=new x2.Matrix3;for(let D2 of h.values()){let s=0,z2=0,W1=0,N1=D2.map((M2)=>{let O2=Q2(q3[Q[M2]]+(N2?"-farlow-":"-far-")+g(W[M2]));return s+=O2.attributes.position.count,z2+=O2.index.count,O2.userData.coarse??=V6(O2)||Array.from(O2.index.array),W1+=O2.userData.coarse.length,O2}),K1=new Float32Array(s*3),Z1=new Int8Array(s*3),s2=new Uint16Array(s*2),R=new Uint8Array(s),u=new Uint8Array(s),v=new Uint8Array(s),p=new Float32Array(s*3),r=new Uint32Array(z2),K2=new Uint32Array(W1),Y2=0,V2=0,L2=0;D2.forEach((M2,O2)=>{let _2=N1[O2],w2=_2.attributes.position.count,l=y(W[M2]).clone();b2.getNormalMatrix(l);let H2=_2.attributes.position,j2=_2.attributes.normal;for(let F2=0;F2<w2;F2++)E2.fromBufferAttribute(H2,F2).applyMatrix4(l).toArray(K1,3*(Y2+F2)),p2.set(j2.getX(F2),j2.getY(F2),j2.getZ(F2)).applyMatrix3(b2).normalize(),Z1[3*(Y2+F2)]=Math.round(p2.x*127),Z1[3*(Y2+F2)+1]=Math.round(p2.y*127),Z1[3*(Y2+F2)+2]=Math.round(p2.z*127),p[3*(Y2+F2)]=Q[M2],p[3*(Y2+F2)+1]=b(W[M2]),p[3*(Y2+F2)+2]=1;s2.set(_2.attributes.uv.array,Y2*2),R.set(_2.attributes.kind.array,Y2),u.set(_2.attributes.drop.array,Y2),v.set(_2.attributes.ao.array,Y2);for(let F2=0;F2<_2.index.count;F2++)r[V2+F2]=_2.index.array[F2]+Y2;for(let F2 of _2.userData.coarse)K2[L2++]=F2+Y2;F.set(M2,{start:Y2,count:w2,template:_2}),Y2+=w2,V2+=_2.index.count});let U2=new x2.BufferGeometry;U2.setAttribute("position",new x2.BufferAttribute(K1,3)),U2.setAttribute("normal",new x2.BufferAttribute(Z1,3,!0)),U2.setAttribute("uv",new x2.BufferAttribute(s2,2,!0)),U2.setAttribute("kind",new x2.BufferAttribute(R,1)),U2.setAttribute("drop",new x2.BufferAttribute(u,1)),U2.setAttribute("ao",new x2.BufferAttribute(v,1)),U2.setAttribute("treeInfo",new x2.BufferAttribute(p,3)),U2.setIndex(new x2.BufferAttribute(r,1));let W2=new x2.Mesh(U2,M);if(W2.renderOrder=u1,W2.layers.enable(3),W2.userData.full=U2.index,W2.userData.coarse=new x2.BufferAttribute(K2,1),j)U2.setIndex(W2.userData.coarse);W2.geometry.computeBoundingSphere(),I.add(W2),T.push(W2);for(let M2 of D2)F.get(M2).mesh=W2}for(let D2 of new Set([...n,...R2]))Z2(D2,!1)},k(e());for(let N2 of q3)for(let h of[0,1]){let E2=N2+"-near-"+h,p2=Q2(E2).clone();p2.setAttribute("treeInfo",new x2.InstancedBufferAttribute(new Float32Array(Math.max(A8[2].count,H.count)*3),3));let b2=new x2.InstancedMesh(p2,U,Math.max(A8[2].count,H.count));b2.renderOrder=u1,b2.layers.enable(3),b2.count=0,b2.frustumCulled=!1,I.add(b2),E.set(E2,b2)}if(f=!0,K(),X?.(),J2)A(J2);if(O)z(...O)}).catch((P)=>console.warn("Trees",P));function Z2(P,q){let{mesh:x,start:$2,count:t}=F.get(P),X2=x.geometry.attributes.kind,Q2=F.get(P).kinds??=X2.array.slice($2,$2+t);if(q)X2.array.set(Q2,$2);else X2.array.fill(9,$2,$2+t);X2.addUpdateRange($2,t),X2.needsUpdate=!0}let J2=null,R2=new Set,_=(P)=>{let q=P[1]-J2.x,x=P[2]-J2.z,$2=q*J2.dx+x*J2.dz;return $2>-J2.r&&$2<J2.length&&Math.abs(q*J2.dz-x*J2.dx)<J2.r+3.4*P[3]};function A(P){if(J2=P,!f)return;for(let q of R2)if(!n.has(q))Z2(q,!0);if(R2=new Set,J2)W.forEach((q,x)=>{if(_(q)){if(R2.add(x),!n.has(x))Z2(x,!1)}});if(L=0,O)z(...O);K()}function z(P,q){if(O=[P.clone(),q],!f)return;let x=H.flat?H.radius:Math.min(H.radius,q*1.1+26),$2=q<=H.span*(n.size?1.15:1)?W.map((X2,Q2)=>[Math.hypot(X2[1]-P.x,X2[2]-P.z),Q2]).filter(([X2,Q2])=>X2<x&&!R2.has(Q2)).sort((X2,Q2)=>X2[0]-Q2[0]).slice(0,H.count):[],t=new Set($2.map(([,X2])=>X2));if(Math.abs(q-L)<L*0.12&&t.size===n.size&&[...t].every((X2)=>n.has(X2)))return;for(let X2 of n)if(!t.has(X2))Z2(X2,!R2.has(X2));for(let X2 of E.values())X2.count=0,X2.visible=!1;for(let[X2,Q2]of $2){let N2=W[Q2],h=E.get(q3[Q[Q2]]+"-near-"+g(N2)),E2=h.geometry.attributes.treeInfo;if(h.count>=h.instanceMatrix.count)continue;if(!n.has(Q2))Z2(Q2,!1);h.visible=!0;let p2=H.flat?0:x2.MathUtils.smoothstep(X2,x*0.35,x);E2.setXYZ(h.count,Q[Q2]+V[Q2],b(N2),H.detail*(1-0.7*p2)),E2.needsUpdate=!0,h.setMatrixAt(h.count++,y(N2)),h.instanceMatrix.needsUpdate=!0}n=t,L=q,K()}return F1((P,q)=>{if(H=A8[q.treeDetail]||A8[2],L=0,k&&C!==!q.treeDetail)k(!q.treeDetail),K();if(O)z(...O)}),{group:I,update:z,loaded:i.then(()=>{},()=>{}),coarse(P){if(P===j)return;j=P;for(let q of T)q.geometry.setIndex(P?q.userData.coarse:q.userData.full)},cut(P){if(P!==J2&&(P||J2))A(P)},season(P,q){if(q!==void 0)H8.treeDay.value=q},renderShadow(P,q,x){if(!f)return;let $2=x.layers.mask,t=q.background,X2=P.autoClear;H8.treeDepth.value=1,x.layers.set(3),q.background=null,P.autoClear=!1,P.render(q,x),H8.treeDepth.value=0,x.layers.mask=$2,q.background=t,P.autoClear=X2}}}var Q7=()=>d2.tier!=="low",D6="2",Q3=new Map;function U6($,J){if(!Q3.has($))Q3.set($,B1($+"facade-layout.json"+B7(J),{tries:3}).catch((K)=>{throw Q3.delete($),K}));return Q3.get($)}var B7=($)=>($?$+"&":"?")+"atlas="+D6;async function z3($,J,K,B){let[G,...X]=await Promise.all([U6($,J),...["colour","mask"].map((I)=>v1(()=>b1($+"facade-"+I+K+".webp"+B7(J),{priority:B}),{tries:3}))]);for(let I of X)I.anisotropy=4;return{textures:X,layout:G}}async function k3($,J){let K=await J,B=K.geometryRevision?"?v="+encodeURIComponent(K.geometryRevision):"",G=$+"campus.bin.gz"+B,X=()=>B1(G,{read:"blob",options:{cache:"reload"},tries:3}),I=B1(G,{read:"blob",fetcher:o1}).then((W)=>({blob:W}),(W)=>({error:W}));return{catalog:K,geometry:I,appearance:()=>z3($,B,"-preview").then((W)=>({atlas:W,full:!1}),()=>z3($,B,"").then((W)=>({atlas:W,full:!0}))).catch((W)=>{return console.warn("Building appearance",$,W),null}),revision:B,reload:X}}function w3($,J,K,B,G,X,I,Y){let{catalog:W,revision:N}=J,Q=W.models,V=d0($,W,I,X,K),U=new Uint8Array(Q.length),M=new B2.DataTexture(U,Q.length,1,B2.RedFormat,B2.UnsignedByteType);M.needsUpdate=!0;let D=new B2.TextureLoader,F=()=>d2.tier==="low"?1:4,E=D.load("art/3d/materials-preview.webp",K);E.anisotropy=F();let f=new B2.DataTexture(Uint8Array.from(Q,(S)=>_3[S.id]||0),Q.length,1,B2.RedFormat);f.needsUpdate=!0;let O=!1,H={...X,...z0,...s0(Q,I),finishes:{value:f},masonry:{value:E},masonryReady:{value:0},palette:{value:E},paletteNormal:{value:E},paletteDetail:{value:0},visibility:{value:M},count:{value:Q.length},clipLo:{value:Array.from({length:8},()=>new B2.Vector3)},clipHi:{value:Array.from({length:8},()=>new B2.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},T=new Float32Array(Q.length*8);for(let[S,o]of Q.entries())T.set(o.bounds.slice(0,3),S*8),T.set(o.bounds.slice(3).map((m,G2)=>Math.max(0.01,m-o.bounds[G2])),S*8+4);let C=new B2.DataTexture(T,2,Q.length,B2.RGBAFormat,B2.FloatType);C.needsUpdate=!0,Object.assign(H,{boxTexture:{value:C},facadeCrisp:{value:Q7()},faceColour:{value:E},faceMask:{value:E},faceReady:{value:0},faceRects:{value:E},faceGutter:{value:2},faceAtlas:{value:new B2.Vector2(1,1)}});let k=new Map;F1(()=>{H.facadeCrisp.value=Q7(),k.clear(),E.anisotropy=F(),E.needsUpdate=!0,K()});function j(S,o,m){if(Date.now()<(k.get(S)||0))return;k.set(S,1/0),D.load(o,(G2)=>{G2.anisotropy=F(),m(G2),K()},void 0,()=>k.set(S,Date.now()+30000))}let e=!1,n=0;function L({textures:[S,o],layout:m}){if(H.faceReady.value)H.faceColour.value.dispose(),H.faceMask.value.dispose();if(H.faceRects.value===E){let G2=new Map(m.ids.map((r2,D1)=>[r2,D1])),C2=new Float32Array(Q.length*20);for(let[r2,D1]of Q.entries()){let A2=G2.get(D1.id);if(A2!==void 0)C2.set(m.rects.slice(A2*20,A2*20+20),r2*20)}let h2=new B2.DataTexture(C2,5,Q.length,B2.RGBAFormat,B2.FloatType);h2.needsUpdate=!0,H.faceRects.value=h2,H.faceAtlas.value.set(...m.size),H.faceGutter.value=m.gutter}H.faceColour.value=S,H.faceMask.value=o,H.faceReady.value=1}function g(S){let o=S?I.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};return new B2.ShaderMaterial({side:B2.DoubleSide,uniforms:H,defines:o,vertexShader:`
        attribute vec4 tint; attribute float owner;
        uniform sampler2D visibility,finishes,boxTexture; varying float nearWeight; uniform float count; varying float finish,aboveBase;
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;
        #else
        attribute vec4 roofNormal;varying vec4 vRoof;
        #endif
        varying vec3 world; varying vec4 paint; varying float vOwner;
        #ifdef FACADES
        ${r0}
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
        ${I1}
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;
        uniform float facadeCrisp;
        #else
        varying vec4 vRoof;
        #endif
        ${k0}
        #ifdef FACADES
        ${a0}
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
          gl_FragColor=vec4(outColor,1.);
        }`})}let b=g(!0),y=g(!1);i0(y);let d=new B2.BufferGeometry;d.setAttribute("position",new B2.Float32BufferAttribute(new Float32Array(9),3)),d.setAttribute("tint",new B2.Uint8BufferAttribute(new Uint8Array(12),4,!0)),d.setAttribute("owner",new B2.Float32BufferAttribute(new Float32Array(3),1));let i=new B2.Mesh(d,b);i.frustumCulled=!1,$.add(i);let Z2,J2=null,R2=0,_=[],A=new Map,z=new Map,P=new B2.Vector3,q=new B2.Matrix4,x=new B2.Frustum,$2=new B2.Frustum,t=new B2.Matrix4,X2=new B2.Vector3,Q2=new B2.Vector2,N2=Q.map((S)=>new B2.Box3(new B2.Vector3(...S.bounds.slice(0,3)),new B2.Vector3(...S.bounds.slice(3)))),h=N2.map((S)=>S.getSize(new B2.Vector3).length()),E2=new Map,p2=3,b2=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),D2=new Set,s=[],z2=[],W1=new Set,N1=!1,K1=!1,Z1=new Float64Array(Q.length),s2=new Set,R=[];for(let S=0;S<Q.length;S++){let o=Q[S],m=Math.floor(o.origin[0]/180)+","+Math.floor(o.origin[2]/180);if(!z.has(m))z.set(m,[]);z.get(m).push({index:S,origin:o.origin,count:o.count,offset:o.offset,retint:o.retint,bounds:o.bounds})}function u(S,o){let m=new B2.BufferGeometry;if(m.setAttribute("position",new B2.BufferAttribute(S.position,3)),m.setAttribute("tint",new B2.BufferAttribute(S.tint,4,!0)),m.setAttribute("owner",new B2.BufferAttribute(S.owner,1)),S.roof)m.setAttribute("roofNormal",new B2.BufferAttribute(S.roof,4,!0));if(S.box&&S.box[0]<=S.box[3]){let C2=S.box;m.boundingBox=new B2.Box3(new B2.Vector3(C2[0],C2[1],C2[2]),new B2.Vector3(C2[3],C2[4],C2[5])),m.boundingSphere=m.boundingBox.getBoundingSphere(new B2.Sphere)}else $7(m,S.position);let G2=new B2.Mesh(m,o);if(G2.renderOrder=u1,o===b)G2.layers.enable(2),$.add(G2);else x8(G2,()=>{if(!G2.userData.gone)$.add(G2),K()});return G2}let v=null,p=!1;function r(S,o,m){let G2=new B2.BufferGeometry;G2.setAttribute("position",new B2.BufferAttribute(S.position,3)),G2.setAttribute("tint",new B2.BufferAttribute(S.tint,4,!0)),G2.setAttribute("owner",new B2.BufferAttribute(S.owner,1));let C2=S.position;for(let[h2,[r2,D1]]of o.entries()){let A2=new B2.BufferGeometry;for(let M1 of["position","tint","owner"])A2.setAttribute(M1,G2.getAttribute(M1));A2.setDrawRange(r2,D1);let X1=A2.boundingBox=new B2.Box3;if(m&&D1)X1.min.fromArray(m,h2*6),X1.max.fromArray(m,h2*6+3);else for(let M1=r2;M1<r2+D1;M1++)X1.expandByPoint(P.set(C2[M1*3],C2[M1*3+1],C2[M1*3+2]));A2.boundingSphere=X1.getBoundingSphere(new B2.Sphere);let H1=new B2.Mesh(A2,b);H1.renderOrder=u1,H1.layers.enable(2),$.add(H1),_.push(H1)}if(m){G2.boundingBox=new B2.Box3;for(let h2 of _)G2.boundingBox.union(h2.geometry.boundingBox);G2.boundingSphere=G2.boundingBox.getBoundingSphere(new B2.Sphere)}else G2.computeBoundingBox(),G2.computeBoundingSphere();v=new B2.Mesh(G2,b),v.renderOrder=u1,v.visible=!1,$.add(v);for(let h2 of s2)L2(h2,!0);for(let h2 of new Set(R.map((r2)=>r2.owner)))W2(h2)}let K2=new Map,Y2=new Map;{let S=0;for(let o of z.values())for(let m of o)Y2.set(m.index,[S,m.count*3]),S+=m.count*3}function V2(S,o){let[m,G2]=Y2.get(o);S.addUpdateRange(m*3,G2*3),S.needsUpdate=!0}function L2(S,o){if(!v)return;let m=v.geometry.getAttribute("position"),G2=m.array,[C2,h2]=Y2.get(S);if(o&&!K2.has(S)){if(!h2)return;K2.set(S,G2.slice(C2*3,(C2+h2)*3));for(let r2=C2+1;r2<C2+h2;r2++)G2.copyWithin(r2*3,C2*3,C2*3+3);V2(m,S)}else if(!o&&K2.has(S))G2.set(K2.get(S),C2*3),K2.delete(S),V2(m,S)}let U2=new Map;function W2(S){if(!v)return;let o=v.geometry.getAttribute("position"),m=o.array,G2=U2.get(S);if(G2)G2.idx.forEach((A2,X1)=>m.set(G2.keep.subarray(X1*3,X1*3+3),A2*3)),U2.delete(S);let C2=R.filter((A2)=>A2.owner===S).map((A2)=>A2.box),h2=[],[r2,D1]=Y2.get(S);if(C2.length)for(let A2=r2;A2<r2+D1;A2+=3){let X1=(m[A2*3]+m[A2*3+3]+m[A2*3+6])/3,H1=(m[A2*3+1]+m[A2*3+4]+m[A2*3+7])/3,M1=(m[A2*3+2]+m[A2*3+5]+m[A2*3+8])/3;if(C2.some((k1)=>X1>k1[0]&&X1<k1[3]&&H1>k1[1]&&H1<k1[4]&&M1>k1[2]&&M1<k1[5]))h2.push(A2,A2+1,A2+2)}if(h2.length){let A2=new Float32Array(h2.length*3);h2.forEach((X1,H1)=>A2.set(m.subarray(X1*3,X1*3+3),H1*3));for(let X1=0;X1<h2.length;X1+=3){let H1=h2[X1]*3;for(let M1 of[h2[X1+1],h2[X1+2]])m.set(m.subarray(H1,H1+3),M1*3)}U2.set(S,{idx:h2,keep:A2})}V2(o,S)}let M2=new Set,O2=0,_2=new Map;function w2(S){O2=0;for(let[o,m]of _2){let G2=Math.min(1,(S-m.start)/200);if(U[o]=Math.round(m.from+(m.to-m.from)*G2),G2===1){if(_2.delete(o),!m.to&&A.has(o))A.get(o).visible=!1}}if(M.needsUpdate=!0,K(),_2.size)O2=requestAnimationFrame(w2)}function l(S,o){let m=o?255:0;if(_2.get(S)?.to===m||!_2.has(S)&&U[S]===m)return;if(_2.set(S,{from:U[S],to:m,start:performance.now()}),!O2)O2=requestAnimationFrame(w2)}function H2(){for(let S of M2){let o=A.get(S);if(o)o.visible=!j2.showing(S);let m=o||j2.showing(S)?255:0;l(S,m!==0)}K()}let j2=l0(Q,N,(S)=>u(S,y),(S)=>{S.userData.gone=!0,$.remove(S),S.geometry.dispose()},H2);function F2(S){let o=A.get(S);if(!o)return;o.userData.gone=!0,$.remove(o),o.geometry.dispose();for(let m of o.children)m.geometry.dispose();A.delete(S),U[S]=0,M.needsUpdate=!0}function m2(){if(!Y()||!K1||N1)return;while(D2.size<p2){let S=(G2)=>!A.has(G2)&&!W1.has(G2)&&!D2.has(G2),o=s.find(S)??z2.find(S);if(o===void 0)return;D2.add(o);let m=Q[o];Z2.postMessage({key:o,url:I+"models/"+m.file+".bin.gz"+N,roofs:!0,groups:[[{index:o,origin:m.origin,offset:0,count:m.detail,retint:m.retint}]]})}}function e2(S){if(N1||K1)return;if(++R2>=3){console.error(I+"campus.bin.gz",S),G();return}console.warn("Retrying overview",I,S),setTimeout(()=>{if(N1)return;J.reload().then((o)=>{J2={...J2,compressed:o},Z2.postMessage(J2)},(o)=>{console.error(I+"campus.bin.gz",o),G()})},j3(R2))}function c2(){Z2=new Worker("orbit-worker.js?v=overview9"),Z2.onmessage=y2,Z2.onerror=(S)=>{if(S.preventDefault?.(),Z2.terminate(),N1)return;if(++l2>=3){console.error("Geometry worker",I,S.message),G();return}setTimeout(()=>{if(N1)return;if(c2(),D2.clear(),!K1&&J2)Z2.postMessage(J2);else m2()},j3(l2))}}let l2=0;function y2({data:S}){if(N1)return;if(S.error){if(S.key==="base"){e2(S.error);return}let o=S.key,m=(E2.get(o)||0)+1;if(E2.set(o,m),W1.add(o),D2.delete(o),m<3)setTimeout(()=>{W1.delete(o),m2()},m*1200);m2();return}if(S.batch){if(S.key==="base")$.remove(i),d.dispose();if(S.key==="base"&&S.ranges)r(S.batch,S.ranges,S.boxes);else if(S.key==="base"){let o=u(S.batch,b);_.push(o)}else if(s.includes(S.key)||z2.includes(S.key)){let o=s.includes(S.key),m=u(S.batch,y);if(A.set(S.key,m),m.visible=o&&!j2.showing(S.key),o)l(S.key,!0);let G2=t0(Q[S.key],S.key,I);if(G2){let C2=new B2.Mesh(G2,y);C2.renderOrder=u1,m.add(C2)}}K()}if(S.done){if(S.key==="base"){if(!K1)K1=!0,B()}else D2.delete(S.key);m2()}}c2(),J.geometry.then(({blob:S,error:o})=>{if(o){console.error("Overview geometry",I,o),G();return}J2={key:"base",compressed:S,groups:[...z.values()],merged:!0},Z2.postMessage(J2)});let h1=N2.reduce((S,o)=>S.union(o),new B2.Box3),V1=null;function z1(){return V1??=J.appearance().then((S)=>{if(!S||N1)return;if(e){for(let o of S.atlas.textures)o.dispose();return}L(S.atlas),e=S.full,K()}),V1}return J.geometry=null,{inView(S){return S.updateMatrixWorld(),x.setFromProjectionMatrix(q.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse)),x.intersectsBox(h1)},requestAppearance:z1,surfaces(){return v?{position:v.geometry.getAttribute("position").array,owner:v.geometry.getAttribute("owner").array,models:Q}:null},setWide(S){if(p=S,!v||v.visible===S)return;v.visible=S;for(let o of _)o.visible=!S},shadowPass(S){if(!v||p)return;v.visible=S;for(let o of _)o.visible=!S;if(S)v.layers.enable(2);else v.layers.disable(2)},update(S,o,m,G2){if(q.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse),x.setFromProjectionMatrix(q),!V1&&x.intersectsBox(h1))a8.then(z1);let C2=m/Math.max(1,o.clientHeight);if(K1&&C2<1.5)V(x);if(P.copy(X2).project(S),X2.copy(S.position),Math.hypot(P.x,P.y)<2)Q2.set(-P.x,-P.y);else Q2.set(0,0);if(Q2.lengthSq()>0.000001)Q2.normalize();t.makeScale(0.5555555555555556,0.5555555555555556,1),t.elements[12]=-Q2.x*0.35,t.elements[13]=-Q2.y*0.35,$2.setFromProjectionMatrix(t.multiply(q));let h2=[],r2=[];for(let P2=0;P2<Q.length;P2++){let Y1=Q[P2];if(s2.has(P2)||!$2.intersectsBox(N2[P2]))continue;let R8=h[P2]*o.clientHeight/m,p8=M2.has(P2),U8=Y1.id===G2;if(R8<(p8?41:62)&&!U8)continue;P.fromArray(Y1.origin).project(S);let C8=Math.hypot(P.x,P.y);if(!x.intersectsBox(N2[P2])){r2.push([R8/(1+0.8*C8)*(1+0.6*Math.max(0,(P.x*Q2.x+P.y*Q2.y)/Math.max(C8,0.001))),P2]);continue}let m8=R8*(p8?1.32:1)/(1+0.8*C8);h2.push([U8?1/0:m8,P2])}h2.sort((P2,Y1)=>Y1[0]-P2[0]),r2.sort((P2,Y1)=>Y1[0]-P2[0]);let{triangleBudget:D1,nearModels:A2,textureSize:X1}=n2(),H1=X1>=1024;s=[];let M1=0;if(b2)h2.length=r2.length=0;for(let[,P2]of h2){if(s.length&&(M1+Q[P2].detail>D1||s.length>=A2))continue;s.push(P2),M1+=Q[P2].detail}z2=[];let k1=0;for(let[,P2]of r2){if(z2.length>=A2/2||k1+Q[P2].detail>D1*0.5)break;z2.push(P2),k1+=Q[P2].detail}let J8=new Set(s);if(M2=J8,H1&&K1&&(s.length||b2)&&C2<2&&!e&&Date.now()>=n)n=1/0,z8.then(()=>z3(I,N,"","low")).then((P2)=>{if(N1)return;L(P2),e=!0,K()}).catch(()=>{n=Date.now()+30000});if(C2<0.5&&s.length)z8.then(()=>{let P2=j0();if(P2.albedo!=="materials-preview")j(P2.albedo,"art/3d/"+P2.albedo+".webp",(Y1)=>{H.palette.value=Y1});if(P2.normal)j(P2.normal,"art/3d/"+P2.normal+".webp",(Y1)=>{H.paletteNormal.value=Y1,H.paletteDetail.value=1})});if(C2<0.2&&s.some((P2)=>{return P.fromArray(Q[P2].origin).project(S),h[P2]/C2>140&&(Q[P2].id===G2||Math.hypot(P.x,P.y)<1)})&&!H.masonryReady.value&&!O&&s.some((P2)=>_3[Q[P2].id]))O=!0,J3("campus-masonry").then((P2)=>{H.masonry.value=P2,H.masonryReady.value=1,K()}).catch(()=>{}).finally(()=>{O=!1});let y8=null,Z8=1/0;if(C2<0.125)for(let P2 of s){if(!Q[P2].parts)continue;P.fromArray(Q[P2].origin).project(S);let Y1=Q[P2].id===G2?0:Math.hypot(P.x,P.y)*(j2.showing(P2)?0.8:1);if(Y1<0.9&&Y1<Z8)Z8=Y1,y8=P2}j2.update(y8);let c1=performance.now(),u8=new Set(z2);for(let P2 of s)Z1[P2]=c1;let K8=[...A.keys()].filter((P2)=>!J8.has(P2)&&!_2.has(P2)).sort((P2,Y1)=>u8.has(Y1)-u8.has(P2)||Z1[Y1]-Z1[P2]),D8=0,h8=D1*(d2.tier==="low"?0.6:1);for(let P2 of K8)if((D8+=Q[P2].detail)>h8)F2(P2);for(let[P2,Y1]of A)l(P2,J8.has(P2)),Y1.visible=(J8.has(P2)||U[P2]>0)&&!j2.showing(P2);m2()},inspect(S){let o=Q.findIndex((m)=>m.id===S);return{index:o,replaced:s2.has(o),mask:U[o],near:A.has(o),nearVisible:A.get(o)?.visible,parts:j2.showing(o),partMeshes:j2.meshes().length,desired:s.includes(o),ahead:z2.includes(o),pending:[...D2]}},replace(S,o){let m=Q.findIndex((G2)=>G2.id===S);if(m<0)return!1;if(o){if(s2.add(m),_2.delete(m),s=s.filter((G2)=>G2!==m),M2.delete(m),F2(m),U[m]=255,j2.showing(m)||j2.requested()===m)j2.update(null);L2(m,!0)}else s2.delete(m),U[m]=0,L2(m,!1);return M.needsUpdate=!0,K(),!0},clip(S,o,m){let G2=Q.findIndex((C2)=>C2.id===S);if(G2<0)return!1;if(R=R.filter((C2)=>C2.owner!==G2||!o.includes(C2.box)),m)for(let C2 of o)R.push({owner:G2,box:C2});if(R.length>8)console.warn("Too many clip boxes",R.length);return R.slice(0,8).forEach((C2,h2)=>{H.clipLo.value[h2].fromArray(C2.box,0),H.clipHi.value[h2].fromArray(C2.box,3),H.clipOwner.value[h2]=C2.owner}),H.clipCount.value=Math.min(8,R.length),W2(G2),K(),!0},pick(S){let o=S.intersectObjects([...A.values()].filter((m)=>m.visible).concat(j2.meshes(),_),!1);for(let m of o){let G2=m.object.geometry.getAttribute("owner").getX(m.face.a);if(m.object.material===b&&U[G2])continue;return{id:Q[G2].id,distance:m.distance}}}}}import*as q2 from"three";var M6=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],G6=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],I6=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],F6=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class g3 extends Error{}var f8=null;function _6(){if(f8)return f8;let $=globalThis.CanvasRenderingContext2D?.prototype||{};f8=class{constructor(K){this.real=K,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let J=f8.prototype;for(let K of I6)if(K in $)J[K]=function(...B){this.ops.push(1,K,B)};for(let K of M6)if(K in $)J[K]=function(...B){if(this.ops.push(1,K,B),this.mirror[K](...B),K==="save")this.stack.push({...this.state});else if(K==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let K of G6)if(K in $)J[K]=function(...B){return this.real[K](...B)};for(let K of F6)if(K in $)Object.defineProperty(J,K,{get(){return K in this.state?this.state[K]:this.real[K]},set(B){this.state[K]=B,this.ops.push(0,K,B)}});for(let K of Object.getOwnPropertyNames($))if(!(K in J)&&typeof Object.getOwnPropertyDescriptor($,K).value==="function")J[K]=()=>{throw new g3(K)};return f8}var B3=null;function N7($,J,K){let B=_6();if(!B3){let X=document.createElement("canvas");X.width=X.height=1,B3=X.getContext("2d")}B3.setTransform($.getTransform());let G=new B($);G.mirror=B3;try{J(G,...K)}catch(X){if(X instanceof g3)return null;throw X}return G.ops}function H7($,J,K,B){let G=K;while(G<J.length){let X=Math.min(J.length,G+1536);for(;G<X;G+=3)if(J[G]===0)$[J[G+1]]=J[G+2];else $[J[G+1]](...J[G+2]);if(performance.now()>=B)break}return G}var V8=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-90},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-yfzc3xn8.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-v52qvbms.js")},{id:"pku-boya",view:{azimuth:-45},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-j2ts0d91.js")},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-sj0wveh0.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[74,762],radius:212,load:()=>import("./haidian-road-8139842s.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:90},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-7s5pznxj.js")},{id:"pku-library",view:{azimuth:90},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-92514hmr.js")},{id:"pku-centennial-hall",view:{azimuth:47},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-p4hwskaw.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-jzekzp14.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-tkrrtndc.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-r4e1mjm4.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-ayeeadrk.js")},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-c6qsejr8.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-c6qsejr8.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-c6qsejr8.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-c6qsejr8.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-c6qsejr8.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-c6qsejr8.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-90},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-3fx8d531.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-np9c1tx2.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-5qz3bckw.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-1jr0p1x9.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-8cxpbxnw.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-q44mkcv6.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-q44mkcv6.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-q44mkcv6.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-q44mkcv6.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-xn8kktas.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-xn8kktas.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-2k3q0qyq.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-86rdhz0t.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-nmacnvf6.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-33h7nb16.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-kc4e5d18.js")},{id:"pku-nongyuan",view:{azimuth:90},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-pk3shyfq.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-sf181b9a.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-e16fws71.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-0nwf2h9g.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-ne5w3wc2.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-asb2cj0h.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-pn2b4a48.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-gp0xtkts.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-4epy906m.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-4epy906m.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-4epy906m.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-4epy906m.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-4epy906m.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-4epy906m.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-4epy906m.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-4epy906m.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-4epy906m.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-4epy906m.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-f7qd6t4k.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-f7qd6t4k.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-f7qd6t4k.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-f7qd6t4k.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-f7qd6t4k.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-f7qd6t4k.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-fdvt70c4.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0},campus:"thu",replaces:["way/993282841"],load:()=>import("./second-gate-dbc4bnh0.js")},{id:"thu-auditorium",view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-p11k9h23.js")},{id:"thu-xuetang",view:{azimuth:-60},campus:"thu",replaces:["way/83805067"],load:()=>import("./xuetang-m4vsv3km.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-3fvbsyrx.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-wn5m6xcw.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-pxfktvq2.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-hah4mspy.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-s8ct8g5y.js")},{id:"thu-old-library",campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-qctb12xd.js")},{id:"thu-new-xuetang",view:{azimuth:-90},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-gxzg1cpq.js")},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-j5t60m93.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-s1t0c0bv.js")},{id:"thu-zijing",view:{azimuth:20},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-hg8nhn58.js")},{id:"thu-guanchou",view:{azimuth:90},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-p96gd5hb.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-nn8fnyxn.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-2bzqn1ys.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-z1cvxz2t.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-jv5kmreq.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-zq51grdz.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-gyz4dbz8.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-6p94tjz2.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-f6e81swt.js")},{id:"thu-qingfenyuan",view:{azimuth:-90},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-snrx8pfe.js")},{id:"thu-sixth-teaching",view:{azimuth:0},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-dwh96530.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-8q7z0esb.js")},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-rcwd7zyd.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-3da17z1b.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-3s9mnbxm.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-chp5h958.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-chp5h958.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-bfy1s6e4.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-e10t6qsb.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-87fh3x9j.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-6v430kjb.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-ss3zj2wd.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:62},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-3cfbvfqa.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-tv5hzw6z.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-69xez9r7.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-dejm7102.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-pbr9dv3x.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-m575j9a3.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-9ykzmh9k.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-rgn6xbxw.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-q7rzdszz.js")}],x3=[8000,20000,40000];function v3($){let J=V8.find((K)=>K.view&&(K.replaces.includes($)||K.place===$||K.clip?.model===$));return J?{tilt:25,...J.view}:null}function f3($={}){let J={...T2,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new q2.Vector3(...V7($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},flood:{value:new q2.Vector2($.flood?.strength??0,$.flood?.base??0)}},K={};if($.flat)K.FLAT=1;if($.batch)K.BATCH=1;if($.vine)K.VINE=1;if($.lawn)K.LAWN=1;return new q2.ShaderMaterial({uniforms:J,vertexColors:!0,side:$.side??q2.FrontSide,defines:K,vertexShader:`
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
      ${I1}
      uniform sampler2D map;uniform float hasMap,snowCover,wetness,alphaCut,glow;uniform vec3 tintColor;uniform vec2 flood;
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
        vec3 c=sceneLight(ink,world+n*.14+envSun*.4,n,snowCover,wetness,.12);   // normal + sunward offset against self-shadow acne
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
        gl_FragColor=vec4(c,1.);
      }`})}var b3=new WeakMap;function W7($){if(b3.has($))return b3.get($);let J=$.image,K=Math.max(8,Math.min(256,J?.width||0,J?.height||0)),B=()=>[1,1,1,1];try{let G=document.createElement("canvas");G.width=G.height=K;let X=G.getContext("2d",{willReadFrequently:!0});X.drawImage(J,0,0,K,K);let I=X.getImageData(0,0,K,K).data,Y=new Float64Array((K+1)*(K+1)*4);for(let Q=0;Q<K;Q++)for(let V=0;V<K;V++)for(let U=0;U<4;U++){let M=((Q+1)*(K+1)+V+1)*4+U;Y[M]=I[(Q*K+V)*4+U]/255+Y[M-4]+Y[M-(K+1)*4]-Y[M-(K+1)*4-4]}let W=(Q,V,U,M,D)=>{let F=(U-Q)*(M-V);for(let E=0;E<4;E++)D[E]+=Y[(M*(K+1)+U)*4+E]-Y[(V*(K+1)+U)*4+E]-Y[(M*(K+1)+Q)*4+E]+Y[(V*(K+1)+Q)*4+E];return F},N=(Q,V)=>{if(V-Q>=1)return[[0,K]];let U=Q-Math.floor(Q),M=U+(V-Q),D=Math.floor(U*K),F=Math.max(D+1,Math.ceil(M*K));return F<=K?[[D,F]]:[[D,K],[0,F-K]]};B=(Q,V,U,M)=>{let D=[0,0,0,0],F=0;if($.flipY){let E=1-M;M=1-V,V=E}for(let[E,f]of N(Q,U))for(let[O,H]of N(V,M))F+=W(E,O,f,H,D);return D.map((E)=>E/Math.max(1,F))}}catch{}return b3.set($,B),B}function O6($,J){let K=[],B=[],G=[],X=[];$.updateMatrixWorld(!0);let I=new q2.Vector3;return $.traverse((Y)=>{if(!Y.isMesh)return;let W=Y.geometry.index?Y.geometry.toNonIndexed():Y.geometry,N=Y.material.uniforms||{},Q=W.attributes.position,V=W.attributes.color,U=W.attributes.uv,M=N.hasMap?.value>0.5?N.map.value:null,D=M?W7(M):null,F=N.tintColor?.value||{x:1,y:1,z:1},E=N.glow?.value||0;for(let f=0;f+2<Q.count;f+=3){let O=[1,1,1,1];if(D&&U){let H=[U.getX(f),U.getX(f+1),U.getX(f+2)],T=[U.getY(f),U.getY(f+1),U.getY(f+2)];O=D(Math.min(...H),Math.min(...T),Math.max(...H)+0.0001,Math.max(...T)+0.0001)}for(let H=f;H<f+3;H++){I.fromBufferAttribute(Q,H).applyMatrix4(Y.matrixWorld),K.push(I.x,I.y,I.z);let T=V?V.getX(H):1,C=V?V.getY(H):1,k=V?V.getZ(H):1;B.push(T*F.x*O[0],C*F.y*O[1],k*F.z*O[2]),G.push(E*(1-O[3])),X.push(J)}}}),{pos:K,col:B,glow:G,slots:X}}function V7($){let J=typeof $==="string"?parseInt($.slice(1),16):$;return[(J>>16&255)/255,(J>>8&255)/255,(J&255)/255]}function P6($,J){let K=[],B=0;for(let V of $){let U=V.geometry;if(U.index)U=U.toNonIndexed();if(V.matrix)U=U.clone().applyMatrix4(V.matrix);if(!U.attributes.normal)U.computeVertexNormals();let M=U.attributes.position.array,D=U.attributes.normal.array,F=U.attributes.uv?.array,E=M.length/3;if(V.uv){let[f,O,H,T]=V.uv,C=new Float32Array(E*2);for(let k=0;k<E;k++){let j=F?Math.min(1,Math.max(0,F[2*k])):0.5,e=F?Math.min(1,Math.max(0,F[2*k+1])):0.5;C[2*k]=f+j*H,C[2*k+1]=O+(1-e)*T}F=C}K.push({part:V,p:M,n:D,uv:F,count:E}),B+=E}let G=new Float32Array(B*3),X=new Float32Array(B*3),I=new Float32Array(B*3),Y=new Float32Array(B*2),W=0;for(let{part:V,p:U,n:M,uv:D,count:F}of K){if(G.set(U,W*3),X.set(M.length===U.length?M:M.subarray(0,U.length),W*3),V.colors)I.set(V.colors.length>F*3?V.colors.slice(0,F*3):V.colors,W*3);else{let[E,f,O]=V7(V.color??16777215);for(let H=W*3,T=(W+F)*3;H<T;H+=3)I[H]=E,I[H+1]=f,I[H+2]=O}if(D)Y.set(D.length>F*2?D.subarray(0,F*2):D,W*2);W+=F}let N=new q2.BufferGeometry;N.setAttribute("position",new q2.BufferAttribute(G,3)),N.setAttribute("normal",new q2.BufferAttribute(X,3)),N.setAttribute("color",new q2.BufferAttribute(I,3)),N.setAttribute("uv",new q2.BufferAttribute(Y,2)),N.computeBoundingSphere(),N.computeBoundingBox();let Q=new q2.Mesh(N,J);return Q.layers.enable(2),Q}function A6($){let J=0;return $.traverse((K)=>{if(K.isMesh){let B=K.geometry;J+=(B.index?B.index.count:B.attributes.position.count)/3}}),J}function W8($){$.traverse((J)=>{if(J.geometry)J.geometry.dispose();let K=Array.isArray(J.material)?J.material:J.material?[J.material]:[];for(let B of K){for(let G of Object.keys(B.uniforms||{}))if(G==="map"&&B.uniforms.map.value)B.uniforms.map.value.dispose();B.dispose()}})}function D7($,J,K,B,G=()=>{}){let X=0,I=()=>{clearTimeout(X),X=setTimeout(G,700)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},pick(){},top(){return null},dispose(){}};let Y=new q2.Group;Y.name="landmarks",$.add(Y);let W=new q2.Frustum,N=new q2.Matrix4,Q=[];for(let _ of V8){let A=J.find((t)=>t.campus===_.campus);if(!A)continue;let z=_.replaces.map((t)=>A.models.find((X2)=>X2.id===t)).filter(Boolean);if(_.replaces.length&&!z.length)continue;let P=_.clip&&A.models.find((t)=>t.id===_.clip.model);if(_.clip&&!P)continue;if(P&&!z.length)z.push(P);let q=new q2.Box3;if(z.length&&!_.at)for(let t of z)q.expandByPoint(new q2.Vector3(...t.bounds.slice(0,3))),q.expandByPoint(new q2.Vector3(...t.bounds.slice(3)));else{let[t,X2]=_.at,Q2=K(t,X2),N2=_.radius;q.set(new q2.Vector3(t-N2,Q2-1,X2-N2),new q2.Vector3(t+N2,Q2+N2*1.5,X2+N2))}let x=z[0],$2=x?{origin:x.origin,bounds:x.bounds,ground:x.bounds[1],center:{x:(x.bounds[0]+x.bounds[3])/2,z:(x.bounds[2]+x.bounds[5])/2},size:{x:x.bounds[3]-x.bounds[0],y:x.bounds[4]-x.bounds[1],z:x.bounds[5]-x.bounds[2]}}:{origin:[_.at[0],K(..._.at),_.at[1]],bounds:q.min.toArray().concat(q.max.toArray()),ground:K(..._.at),center:{x:_.at[0],z:_.at[1]},size:{x:_.radius*2,y:_.radius*1.5,z:_.radius*2}};Q.push({spec:_,region:A,anchor:$2,box:q,size:q.getSize(new q2.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:Q.length,baked:null})}let V=Math.max(1,Q.length),U=new Uint8Array(V).fill(255),M=new q2.DataTexture(U,V,1,q2.RedFormat,q2.UnsignedByteType);M.needsUpdate=!0;let D=f3({batch:!0,flat:!0,side:q2.DoubleSide,snow:0.8,wet:0.4,hidden:M,hiddenCount:V}),F=new Map,E=!1;function f(_,A){let z=A?255:0;if(U[_.slot]===z)return;U[_.slot]=z,M.needsUpdate=!0}function O(){E=!1;for(let[_,A]of F){if(!A.dirty)continue;A.dirty=!1;let z=Q.filter((h)=>h.spec.campus===_&&h.baked),P=z.reduce((h,E2)=>h+E2.baked.slots.length,0),q=new Float32Array(P*3),x=new Float32Array(P*3),$2=new Float32Array(P),t=new Float32Array(P),X2=0;for(let h of z)q.set(h.baked.pos,X2*3),x.set(h.baked.col,X2*3),$2.set(h.baked.glow,X2),t.set(h.baked.slots,X2),X2+=h.baked.slots.length;let Q2=new q2.BufferGeometry;Q2.setAttribute("position",new q2.BufferAttribute(q,3)),Q2.setAttribute("color",new q2.BufferAttribute(x,3)),Q2.setAttribute("glowAmount",new q2.BufferAttribute($2,1)),Q2.setAttribute("slot",new q2.BufferAttribute(t,1)),Q2.setAttribute("normal",new q2.BufferAttribute(new Float32Array(P*3),3)),Q2.setAttribute("uv",new q2.BufferAttribute(new Float32Array(P*2),2));let N2=new q2.Box3;for(let h of z)N2.union(h.baked.box);if(Q2.boundingBox=N2,Q2.boundingSphere=N2.isEmpty()?new q2.Sphere:N2.getBoundingSphere(new q2.Sphere),A.mesh)A.mesh.geometry.dispose(),A.mesh.geometry=Q2;else{A.mesh=new q2.Mesh(Q2,D),A.mesh.renderOrder=u1,A.mesh.layers.enable(2),A.mesh.userData.batch=_,A.mesh.frustumCulled=!0;let h=A.mesh;x8(h,()=>{Y.add(h),I(),B()})}}I(),B()}function H(_,A){_.baked=O6(A,_.slot),_.baked.box=J7(_.baked.pos),_.baked.textureSize=n2().textureSize,W8(A);let z=F.get(_.spec.campus)||{mesh:null,dirty:!1};if(F.set(_.spec.campus,z),z.dirty=!0,!E)E=!0,setTimeout(O,120)}function T(_,A,z=!1){let q=n2().textureSize,x=[];return{THREE:q2,detail:A,budget:x3[A],anchor:_.anchor,ground:K,textureSize:q,paints:x,material:_.spec.floodlit?($2)=>f3({flood:{strength:_.spec.floodlit,base:_.anchor.ground},...$2}):f3,merge:P6,dispose:W8,canvas($2,t,X2){let Q2=Math.min(1,q/Math.max($2,t)),N2=document.createElement("canvas");N2.width=Math.max(1,Math.round($2*Q2)),N2.height=Math.max(1,Math.round(t*Q2));let h=N2.getContext("2d",z?{willReadFrequently:!0}:void 0);h.scale(Q2,Q2);for(let p2 of[X2].flat())x.push({c:h,draw:p2,args:[$2,t]});let E2=new q2.CanvasTexture(N2);return x.textures=[...x.textures||[],E2],E2.flipY=!1,E2.anisotropy=4,E2.wrapS=E2.wrapT=q2.RepeatWrapping,E2}}}let C=null;function k(_,A,z=!1){let P=z?"far":A,q=n2().textureSize,x=_.prebuilt.get(P);if(x){if(_.prebuilt.delete(P),x.textureSize===q)return x.object;W8(x.object)}if(C)return null;try{let $2=T(_,A,z),t=_.module.build($2),X2=A6(t);if(X2>x3[A])console.warn("Landmark",_.spec.id,"detail",A,"uses",X2,"triangles (budget",x3[A]+")");let Q2=[...$2.paints];if(z)for(let N2 of $2.paints.textures||[])Q2.push(()=>W7(N2));if(!Q2.length)return t;return C={entry:_,key:P,object:t,steps:Q2,textures:$2.paints.textures||[],textureSize:q,bake:z},null}catch($2){return console.error("Landmark",_.spec.id,$2),_.failed=Date.now()+60000,null}}function j(){let _=C,A=performance.now(),z=A+8;try{do{if(_.ops){if(_.at=H7(_.ops.c,_.ops.list,_.at,z),_.at<_.ops.list.length)break;_.ops=null;continue}if(performance.now()>A+3)break;let P=_.steps.shift();if(typeof P==="function"){P();continue}let q=N7(P.c,P.draw,P.args);if(q)_.ops={c:P.c,list:q},_.at=0;else P.draw(P.c,...P.args)}while((_.steps.length||_.ops)&&performance.now()<z)}catch(P){return console.error("Landmark",_.entry.spec.id,P),_.entry.failed=Date.now()+60000,C=null,W8(_.object),!0}if(_.steps.length||_.ops)return!1;for(let P of _.textures)P.needsUpdate=!0;return C=null,_.entry.prebuilt.set(_.key,{object:_.object,textureSize:_.textureSize}),!0}let e=(_,A,z)=>{let P=n2().textureSize;if(z)return _.baked?.textureSize===P;return(_.pending.get(A)||_.built.get(A))?.userData.textureSize===P};function n(_,A,z){let P=z?"far":A;if(_.shown===P&&e(_,A,z))return;if(z){if(!e(_,0,!0)){let q=k(_,0,!0);if(!q)return;H(_,q)}for(let q of _.built.values())q.visible=!1;f(_,!1)}else{if(!e(_,A,!1)){let q=n2().textureSize,x=k(_,A);if(!x)return;x.userData.textureSize=q,x.traverse(($2)=>{if($2.isMesh){if(!$2.userData.noShadow)$2.layers.enable(2);if($2.userData.landmark=_,!$2.material.transparent)$2.renderOrder=u1}}),_.pending.set(A,x),x8(x,()=>{if(_.pending.get(A)!==x){W8(x);return}_.pending.delete(A);let $2=_.built.get(A);if($2)Y.remove($2),W8($2);_.built.set(A,x),x.visible=_.shown===A,Y.add(x),I(),B()})}for(let[q,x]of _.built)x.visible=q===A;f(_,!0)}if(_.shown=P,!_.hidden){_.hidden=!0;for(let q of _.spec.replaces)_.region.architecture.replace(q,!0);if(_.spec.clip){let q=_.anchor.ground;_.clipBoxes??=_.spec.clip.boxes.map(([x,$2,t,X2,Q2,N2])=>[x,$2+q,t,X2,Q2+q,N2]),_.region.architecture.clip(_.spec.clip.model,_.clipBoxes,!0)}I()}B()}let L=new Map,g=0,b=globalThis.requestIdleCallback?(_)=>requestIdleCallback(_,{timeout:250}):(_)=>setTimeout(_,30);function y(){if(g=0,C){if(j()){if(Z2)J2(...Z2)}if(C||L.size)g=b(y);return}let _=null;for(let[A,z]of L)if(!_||z.priority>_[1].priority)_=[A,z];if(!_)return;if(L.delete(_[0]),n(_[0],_[1].detail,_[1].far),L.size||C)g=b(y)}function d(_,A,z,P){if(e(_,A,z)){L.delete(_),n(_,A,z);return}if(L.set(_,{detail:A,far:z,priority:P}),!g)g=b(y)}function i(_){if(_.shown===null)return;for(let A of _.built.values())A.visible=!1;if(_.baked)f(_,!1);_.shown=null,B()}let Z2=null;function J2(_,A,z){Z2=[_,A,z],N.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse),W.setFromProjectionMatrix(N);let P=n2();for(let q of Q){if(!W.intersectsBox(q.box)){L.delete(q),i(q);continue}let x=q.size*A.clientHeight/z,$2=Math.min(P.landmarkDetail,x>520?2:x>140?1:0),t=x<=140;if(q.module){d(q,$2,t,x);continue}if(q.loading||Date.now()<q.failed)continue;q.loading=!0,q.spec.load().then((X2)=>{if(q.module=X2.default,q.loading=!1,Z2)J2(...Z2)}).catch((X2)=>{q.loading=!1,q.failed=Date.now()+30000,console.warn("Landmark module",q.spec.id,X2)})}}F1(()=>{let _=n2();for(let A of Q){for(let[z,P]of A.built)if(z>_.landmarkDetail){if(Y.remove(P),W8(P),A.built.delete(z),A.shown===z)A.shown=null}for(let z of A.pending.keys())if(z>_.landmarkDetail)A.pending.delete(z)}if(Z2)J2(...Z2)});let R2=new WeakMap;return{update:J2,top(_){let A=Q.find((P)=>P.spec.place===_||P.spec.replaces.includes(_)||P.spec.clip?.model===_),z=A&&[...A.built.values()].find((P)=>P.visible);if(!z)return null;if(!R2.has(z))R2.set(z,new q2.Box3().setFromObject(z).max.y);return R2.get(z)},pick(_){let A=_.intersectObjects(Y.children.filter((z)=>z.visible),!0);for(let z of A){let P=z.object.userData.landmark;if(z.object.userData.batch){if(P=Q[z.object.geometry.attributes.slot.getX(z.face.a)],!P||U[P.slot])continue}if(!P)continue;let q=P.spec.place||P.spec.replaces[0]||P.spec.clip?.model;if(q)return{id:q,distance:z.distance}}},group:Y}}function U7($,J,K,B,G){let X=Math.ceil(2*B/1.5),I=J-B,Y=K-B,W=new Float32Array(X*X).fill(-1e4),N=new Float32Array(X*X).fill(-1e4),Q=new Float32Array(X*X).fill(1e4),V=(M,D)=>[Math.floor((M-I)/1.5),Math.floor((D-Y)/1.5)],U=(M,D,F,E,f,O)=>{let[H,T]=V(M,D),[C,k]=V(F,E);for(let j=Math.max(0,T);j<=Math.min(X-1,k);j++)for(let e=Math.max(0,H);e<=Math.min(X-1,C);e++){if(O&&!O(I+(e+0.5)*1.5,Y+(j+0.5)*1.5))continue;let n=j*X+e;if(f>W[n])W[n]=f}};for(let{position:M,owner:D,models:F}of $.meshes){let E=new Uint8Array(F.length);F.forEach((f,O)=>{if(G.has(f.id))E[O]=1});for(let f=0;f+8<M.length;f+=9){let O=M[f],H=M[f+2],T=M[f+3],C=M[f+5],k=M[f+6],j=M[f+8],e=Math.min(O,T,k),n=Math.max(O,T,k),L=Math.min(H,C,j),g=Math.max(H,C,j);if(n<I||e>I+X*1.5||g<Y||L>Y+X*1.5)continue;if(E[D[f/3]])continue;let b=(T-O)*(j-H)-(k-O)*(C-H);if(Math.abs(b)<0.0001)continue;let y=Math.max(M[f+1],M[f+4],M[f+7]);if(n-e<1.5&&g-L<1.5){U(e,L,n,g,y);continue}let d=Math.sign(b);U(e,L,n,g,y,(i,Z2)=>d*((T-O)*(Z2-H)-(i-O)*(C-H))>=-0.6&&d*((k-T)*(Z2-C)-(i-T)*(j-C))>=-0.6&&d*((O-k)*(Z2-j)-(i-k)*(H-j))>=-0.6)}}for(let{id:M,bounds:D}of $.boxes||[]){if(G.has(M))continue;let F=(D[3]-D[0])*0.08,E=(D[5]-D[2])*0.08;U(D[0]+F,D[2]+E,D[3]-F,D[5]-E,D[4])}for(let[M,D,F,E,f]of $.trees||[]){if(Math.abs(M-J)>B+f||Math.abs(D-K)>B+f)continue;let[O,H]=V(M-f,D-f),[T,C]=V(M+f,D+f);for(let k=Math.max(0,H);k<=Math.min(X-1,C);k++)for(let j=Math.max(0,O);j<=Math.min(X-1,T);j++){let e=I+(j+0.5)*1.5-M,n=Y+(k+0.5)*1.5-D;if(e*e+n*n>f*f)continue;let L=k*X+j;N[L]=Math.max(N[L],F),Q[L]=Math.min(Q[L],E)}}return{n:X,x0:I,z0:Y,solid:W,crown:N,crownLow:Q}}function N3($,J,K,B,G=!0){let X=Math.PI/180,I=Math.cos(B*X),Y=[Math.sin(K*X)*I,Math.sin(B*X),Math.cos(K*X)*I],[W,N,Q,V,U,M]=J,D=Math.max(1,U-N),F=[],E=(g,b,y,d,i,Z2)=>{let J2=g*Y[0]+b*Y[2];if(J2<0.12)return;for(let R2=0;R2<5;R2++)for(let[_,A]of[[0,2],[0.3,1.2],[0.65,0.7]]){let z=(R2+0.5)/5,P=Math.min(1.5,D*0.3);F.push([y+(i-y)*z+g*0.6,N+P+(D-P)*_*0.9,d+(Z2-d)*z+b*0.6,J2*A])}};E(0,1,W,M,V,M),E(0,-1,W,Q,V,Q),E(1,0,V,Q,V,M),E(-1,0,W,Q,W,M);for(let g=0;g<3;g++)for(let b=0;b<3;b++)F.push([W+(V-W)*(g+0.5)/3,U+0.3,Q+(M-Q)*(b+0.5)/3,0.35]);let{n:f,x0:O,z0:H,solid:T,crown:C,crownLow:k}=$,j=-1e4;for(let g=0;g<T.length;g++){if(T[g]>j)j=T[g];if(C[g]>j)j=C[g]}let e=1.0499999999999998/Math.max(0.2,Math.hypot(Y[0],Y[2])),n=0,L=0;for(let[g,b,y,d]of F){let i=0;for(let Z2=e;;Z2+=e){let J2=g+Y[0]*Z2,R2=b+Y[1]*Z2,_=y+Y[2]*Z2;if(R2>j)break;let A=Math.floor((J2-O)/1.5),z=Math.floor((_-H)/1.5);if(A<0||z<0||A>=f||z>=f)break;let P=z*f+A;if(R2<T[P]+2){i=1;break}if(G&&R2<C[P]&&R2>k[P]){if(i+=0.3,i>=1){i=1;break}}}n+=i*d,L+=d}return L?n/L:0}var H3=35;function M7($,J,K,B,{turn:G=!0,maxPitch:X=H3,turnLimit:I=45}={}){let Y=G?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((Q)=>Math.abs(Q)<=I):[0],W=[B];for(let Q=Math.ceil((B+1)/5)*5;Q<=X;Q+=5)W.push(Q);let N={azimuth:K,pitch:B,hidden:N3($,J,K,B),cost:0};if(N.cost=N.hidden,N.hidden<0.08)return N;for(let Q of Y)for(let V of W){if(!Q&&V===B)continue;let U=N3($,J,K+Q,V),M=U+0.0045*Math.abs(Q)+0.006*(V-B);if(M<N.cost)N={azimuth:K+Q,pitch:V,hidden:U,cost:M}}return N}import*as i2 from"three";var G7={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},E8=48,$8=0.9,W3=1.12,E6=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],I7=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],L6=[0.25,0.2,0.06,0.24,0.28,0.1],y3={...T2,bikeExtras:{value:1},bikeScale:{value:0.05}},R6=`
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
}`,C6=`
${I1}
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
}`;function T6(){let $=[],J=[],K=[],B=[];function G(M,D,F,E,f,O,H){let T=[M,D,F,E];for(let C of[0,1,2,0,2,3])$.push(...T[C]),J.push(...f),B.push(O),K.push(...H?H[C]:[0,0])}G([-$8,0,0],[$8,0,0],[$8,W3,0],[-$8,W3,0],[0,0,1],0,[[-$8,0],[$8,0],[$8,W3],[-$8,W3]]);let X=0.31,I=1.01;G([X-0.02,I,-0.28],[X+0.02,I,-0.28],[X+0.02,I,0.28],[X-0.02,I,0.28],[0,1,0],1),G([X+0.02,I-0.025,-0.28],[X+0.02,I-0.025,0.28],[X+0.02,I+0.005,0.28],[X+0.02,I+0.005,-0.28],[1,0,0],1),G([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let Y=0.47,W=0.79,N=0.8,Q=0.99,V=0.17;G([Y,N,-V],[W,N,-V],[W,Q,-V],[Y,Q,-V],[0,0,-1],3),G([W,N,V],[Y,N,V],[Y,Q,V],[W,Q,V],[0,0,1],3),G([W,N,-V],[W,N,V],[W,Q,V],[W,Q,-V],[1,0,0],3),G([Y,N,V],[Y,N,-V],[Y,Q,-V],[Y,Q,V],[-1,0,0],3),G([Y,N,-V],[Y,N,V],[W,N,V],[W,N,-V],[0,1,0],3);let U=new i2.InstancedBufferGeometry;return U.setAttribute("position",new i2.Float32BufferAttribute($,3)),U.setAttribute("normal",new i2.Float32BufferAttribute(J,3)),U.setAttribute("uv",new i2.Float32BufferAttribute(K,2)),U.setAttribute("part",new i2.Float32BufferAttribute(B,1)),U}function q6($,J){let K=[],B=[],G=[],X=[0.3,0.72,0.74],I=[0.17,0.55,0.47];for(let[W,N,Q,V,U,M]of $){let D=-V,F=Q,E=J(W,N),H=(g,b,y)=>[W+Q*g+D*b,E+y,N+V*g+F*b],T=(g)=>2.3+0.55*Math.cos(Math.PI*g/M),C=(g,b,y,d)=>{let i=[b[0]-g[0],b[1]-g[1],b[2]-g[2]],Z2=[y[0]-g[0],y[1]-g[1],y[2]-g[2]],J2=[i[1]*Z2[2]-i[2]*Z2[1],i[2]*Z2[0]-i[0]*Z2[2],i[0]*Z2[1]-i[1]*Z2[0]],R2=Math.hypot(...J2)||1;if(J2[1]<0)J2.forEach((_,A)=>J2[A]=-J2[A]);for(let _ of[g,b,y])K.push(..._),B.push(...d),G.push(J2[0]/R2,J2[1]/R2,J2[2]/R2)},k=(g,b,y,d,i)=>{C(g,b,y,i),C(g,y,d,i)},j=U/2,e=6,n=[...Array(7)].map((g,b)=>-M/2+M*b/6);for(let g=0;g<6;g++){let[b,y]=[n[g],n[g+1]];k(H(-j,b,T(b)),H(j,b,T(b)),H(j,y,T(y)),H(-j,y,T(y)),X)}let L=Math.max(2,Math.round(U/3.6));for(let g=0;g<=L;g++){let b=-j+0.15+(U-0.3)*g/L;for(let y of[-1,1]){let d=y*(M/2-0.25);k(H(b-0.045,d,0),H(b+0.045,d,0),H(b+0.045,d,T(d)),H(b-0.045,d,T(d)),I),k(H(b,d-0.045,0),H(b,d+0.045,0),H(b,d+0.045,T(d)),H(b,d-0.045,T(d)),I)}for(let y=0;y<6;y++){let[d,i]=[n[y],n[y+1]];k(H(b-0.04,d,T(d)-0.12),H(b+0.04,d,T(d)-0.12),H(b+0.04,i,T(i)-0.12),H(b-0.04,i,T(i)-0.12),I)}}for(let g of[-1,1]){let b=g*(M/2-0.25);k(H(-j,b,T(b)-0.2),H(j,b,T(b)-0.2),H(j,b,T(b)-0.02),H(-j,b,T(b)-0.02),I)}}let Y=new i2.BufferGeometry;return Y.setAttribute("position",new i2.Float32BufferAttribute(K,3)),Y.setAttribute("color",new i2.Float32BufferAttribute(B,3)),Y.setAttribute("normal",new i2.Float32BufferAttribute(G,3)),Y.computeBoundingSphere(),Y}var S6=()=>new i2.ShaderMaterial({uniforms:T2,vertexColors:!0,side:i2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${I1}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function V3($){let J=Math.sin($*12.9898)*43758.5453;return J-Math.floor(J)}function F7($,J,K,B){let G=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",X=new i2.Group;X.name="street-life",$.add(X);let I=null,Y=!1,W=null,N=null,Q=null,V=null,U=!1,M=null,D="",F=()=>G?null:G7[d2.tier];function E(){if(Y||I||!F())return;Y=!0,fetch("art/environment/street-life.json").then((C)=>{if(!C.ok)throw Error("street-life");return C.json()}).then((C)=>{if(I=C,f(),M)T(...M)}).catch((C)=>{Y=!1,console.warn("Street life",C)})}function f(){let C=[],k=[],j=[],e=[],n=[];for(let[d,i,Z2,J2,R2,_,A,z,P]of I.rows){let q=L6[_]??0.25;for(let x=0;x<R2;x++){let $2=V3(z*31.7+x*7.13+d*0.01);if($2>A)continue;let t=V3($2*91.3+x),X2=V3(t*57.1+z),Q2=d+Z2*x*I.pitch+(X2-0.5)*0.08,N2=i+J2*x*I.pitch,h=P+(t-0.5)*0.32+(X2<0.08?Math.PI:0),E2=(t-0.5)*0.24,p2=Q2+Math.cos(P)*E2,b2=N2+Math.sin(P)*E2;C.push(p2),k.push(b2),j.push(K(p2,b2)),e.push(h);let D2=V3(z*3.1+Math.floor(x/6)*17.7),s=D2<q,z2=s?E6[Math.floor(D2/q*3)%3]:I7[Math.floor(t*I7.length*0.999)];n.push(Math.round(z2[0]*255),Math.round(z2[1]*255),Math.round(z2[2]*255),s||t>0.62?255:0)}}W={px:Float32Array.from(C),pz:Float32Array.from(k),py:Float32Array.from(j),yaw:Float32Array.from(e),colour:Uint8Array.from(n),count:C.length},N=new Map;for(let d=0;d<W.count;d++){let i=Math.floor(W.px[d]/E8)+","+Math.floor(W.pz[d]/E8);if(!N.has(i))N.set(i,[]);N.get(i).push(d)}let L=T6(),g=G7.high.count,b=new i2.InstancedBufferAttribute(new Float32Array(g*4),4),y=new i2.InstancedBufferAttribute(new Uint8Array(g*4),4,!0);if(b.setUsage(i2.DynamicDrawUsage),y.setUsage(i2.DynamicDrawUsage),L.setAttribute("iPose",b),L.setAttribute("iColor",y),L.instanceCount=0,Q=new i2.Mesh(L,new i2.ShaderMaterial({uniforms:y3,vertexShader:R6,fragmentShader:C6,side:i2.DoubleSide})),Q.frustumCulled=!1,Q.visible=!1,X.add(Q),I.sheds.length)V=new i2.Mesh(q6(I.sheds,K),S6()),V.layers.enable(2),X.add(V);H()}function O(C){if(!I||U===C)return;U=C;for(let k of I.hide)for(let j of J)if(j.architecture?.replace(k,C))break}function H(){let C=F();if(V)V.visible=!!C;if(O(!!C),!C&&Q)Q.visible=!1;D="",B()}function T(C,k){M=[C.clone(),k];let j=F();if(!j){if(Q?.visible)Q.visible=!1,B();return}if(!I){E();return}let e=k/Math.max(320,innerHeight);if(y3.bikeScale.value=e,k>j.span||e>0.12){if(Q.visible)Q.visible=!1,B();return}y3.bikeExtras.value=j.extras&&k<260?1:0;let n=k*1.35+20,L=n*0.2,g=[Math.round(C.x/L),Math.round(C.z/L),Math.round(Math.log2(k)*4),j.count].join("/");if(g===D){if(!Q.visible)Q.visible=!0,B();return}D=g;let b=[],y=Math.floor((C.x-n)/E8),d=Math.floor((C.x+n)/E8),i=Math.floor((C.z-n)/E8),Z2=Math.floor((C.z+n)/E8);for(let z=y;z<=d;z++)for(let P=i;P<=Z2;P++){let q=N.get(z+","+P);if(!q)continue;for(let x of q){let $2=Math.hypot(W.px[x]-C.x,W.pz[x]-C.z);if($2<n)b.push($2,x)}}let J2=[];for(let z=0;z<b.length;z+=2)J2.push(z);if(J2.length>j.count)J2=J2.sort((z,P)=>b[z]-b[P]).slice(0,j.count);let R2=Q.geometry,_=R2.attributes.iPose,A=R2.attributes.iColor;J2.forEach((z,P)=>{let q=b[z+1];_.array.set([W.px[q],W.py[q],W.pz[q],W.yaw[q]],P*4),A.array.set(W.colour.subarray(q*4,q*4+4),P*4)}),R2.instanceCount=J2.length,_.clearUpdateRanges(),A.clearUpdateRanges(),_.addUpdateRange(0,J2.length*4),A.addUpdateRange(0,J2.length*4),_.needsUpdate=A.needsUpdate=!0,Q.visible=J2.length>0,B()}return F1(()=>{if(I)H();else E();if(M)T(...M)}),E(),{group:X,update:T,stats:()=>({loaded:!!I,bikes:W?.count||0,shown:Q?.visible?Q.geometry.instanceCount:0,sheds:I?.sheds.length||0})}}async function z5($,J,K,B){let G=()=>$.isConnected,X=(Z)=>$.querySelector("#"+Z),I=X("orbit-status"),Y=X("view"),W=X("view")?.querySelector(".sky-wash"),N=X("orbit-canvas"),Q=X("place"),V=k2.MathUtils.clamp,U=k2.MathUtils.degToRad,M=k2.MathUtils.radToDeg,D={clientWidth:0,clientHeight:0};function F(){D.clientWidth=Y.clientWidth,D.clientHeight=Y.clientHeight}F();let E=new URLSearchParams(location.search).get("pixel")==="1",f=window.CAMPUS,O=new Map([...window.PKU_BUILDINGS,...f.landscapes,...f.places].map((Z)=>[Z.id,Z])),H=new k2.Raycaster,T=new k2.Vector2,C;function k(Z){K?.(!1,Z)}let j=(Z)=>v1(Z,{tries:2,onRetry:(w,c)=>console.warn("Retrying map data",c,w?.message||w)}),e=B1("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:o1}),n=[k3("art/3d/",e),j(()=>O3()),B1("data/heritage-trees.json"),B1("data/map-names.json"),j(()=>O3("art/tsinghua/")),k3("art/tsinghua/",k8("catalog")),k8("places"),B1("art/environment/scene.json?v=20261203s"),B1("art/environment/water-tiles.json"),j(()=>b0())],L=0,[g,b,y,d,i,Z2,J2,R2,_,A]=await Promise.all(n.map((Z)=>Z.then((w)=>{return B?.(30+Math.round(36*++L/n.length),"正在载入地形与道路"),w})));Promise.all([g.geometry,Z2.geometry]).then(F0);let z=g.catalog,P=Z2.catalog,q=(Z,w)=>Z>=b.info.bounds[0]&&w>=b.info.bounds[1]&&Z<=b.info.bounds[2]&&w<=b.info.bounds[3],x={...b,info:{...b.info,labels:[...b.info.labels,...i.info.labels]},height:(Z,w)=>q(Z,w)?b.height(Z,w):i.height(Z,w),set:(Z,w)=>{b.set(Z,w),i.set(Z,w)}};for(let Z of J2)if(!O.has(Z.id))O.set(Z.id,{...Z,campus:"thu"});for(let Z of d){let w=O.get(Z.id);O.set(Z.id,{...w,...Z,name:Z.guide?Z.name:w?.name||Z.name,aliases:[...new Set([...Z.aliases||[],Z.name,w?.name].filter(Boolean))]})}L7(O),O.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let $2={...E7,...A7(z)};z.models=z.models.filter((Z)=>!$2[Z.id]);for(let Z of Object.keys($2))O.delete(Z);for(let[Z,w]of[[z,b],[P,i]])for(let c of Z.models){let I2=w.info.offsets[c.id]??w.height(c.origin[0],c.origin[2]);c.origin[1]+=I2,c.bounds[1]+=I2,c.bounds[4]+=I2}try{C=await v1(()=>new k2.WebGLRenderer({canvas:N,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(Z){throw Object.assign(Error("WebGL initialization failed",{cause:Z}),{code:"graphics"})}O7(C.getContext());let t=E&&new URLSearchParams(location.search).get("bake")==="1";if(t)for(let Z of t1)Object.assign(n2(Z),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(t)b8("high","override");C.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let X2=new k2.WebGLRenderTarget(1,1);e0((Z)=>{let w=C.getRenderTarget();C.setRenderTarget(X2);try{return C.compileAsync(Z,D2,b2)}finally{C.setRenderTarget(w)}});let Q2=u3({tier:d2.tier}),N2=u3({tier:"high",slowMs:25}),h=!1,E2=0,p2=!1,b2=new k2.Scene;b2.background=new k2.Color(15197654);let D2=new k2.OrthographicCamera(-100,100,100,-100,0.1,1e4),s=new R3(D2,N);function z2(Z){s.mouseButtons.LEFT=Z?k2.MOUSE.ROTATE:k2.MOUSE.PAN,s.mouseButtons.RIGHT=k2.MOUSE.ROTATE,X("pan-mode").setAttribute("aria-pressed",String(!Z)),X("rotate-mode").setAttribute("aria-pressed",String(Z));let w=E?"拖动平移":Z?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",c=E?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";Y.setAttribute("aria-label",(E?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?c:w+"。滚轮缩放。")),$.querySelector(".hint").textContent=w+"　/　滚轮缩放　/　点击建筑定位"}X("pan-mode").onclick=()=>z2(!1),X("rotate-mode").onclick=()=>z2(!0),z2(!1),s.minPolarAngle=U(25),s.maxPolarAngle=U(70),s.screenSpacePanning=!1,s.enableDamping=!1,s.rotateSpeed=0.65,s.zoomSpeed=1.05,s.zoomToCursor=!0;let W1=new Map([...z.models,...P.models].map((Z)=>[Z.id,Z]));for(let Z of O.values()){let w=Z.members?.map((c)=>W1.get(c)).filter(Boolean);if(w?.length)Z.bounds=[0,1,2].map((c)=>Math.min(...w.map((I2)=>I2.bounds[c]))).concat([3,4,5].map((c)=>Math.max(...w.map((I2)=>I2.bounds[c]))))}for(let Z of z.models)if(!O.has(Z.id))O.set(Z.id,{id:Z.id,name:"未命名建筑 "+Z.id.split("/").pop(),district:"未命名建筑"});let N1=new Intl.Collator("zh-CN",{numeric:!0}),K1=new Set(f.places.map((Z)=>Z.id)),Z1=new Map;for(let Z of[...O.values()].sort((w,c)=>N1.compare(w.name,c.name))){let w=K1.has(Z.id)?"校园地标":Z.district||"建筑";if(!Z1.has(w)){let c=document.createElement("optgroup");c.label=w,Z1.set(w,c)}Z1.get(w).append(new Option(Z.name,Z.id))}if(Z1.has("校园地标"))Q.append(Z1.get("校园地标"));for(let[Z,w]of Z1)if(Z!=="校园地标")Q.append(w);let s2=!1,R=null,u=0,v,p,r="",K2=!1,Y2,V2,L2,U2,W2,M2,O2=new k2.Group;b2.add(O2);let _2=H0(C),w2=S3(b2,[...b.info.trees,...i.info.trees,...R2.extraTrees||[],...d2.tier==="low"?[]:R2.streetTrees||[]],y2,x.height,R2.forms,()=>l.invalidate()),l=T0(b2,C,w2,R2,x.height,y2,()=>{clearTimeout(p),p=setTimeout(o,180)},X,G),H2={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(Z)=>U2?.top(Z)},j2=y0(O,W1,K1,x,H1,X("pins"),N),F2=()=>200/D2.zoom,m2=Q0(C,_,y2),e2=P7({onLost(){if(delete N.dataset.ready,cancelAnimationFrame(u),u=0,m2.stop(),d2.source!=="override"){let Z=t1.indexOf(d2.tier);if(Z>0)b8(t1[Z-1],"recovery")}k("context")},onRestored(){delete N.dataset.ready,_2.invalidate(),l.invalidate(),y2()},onGiveUp:()=>k("graphics")});if(t)window.__bake={look:(Z,w,c)=>C2(new k2.Vector3(Z,0,w),45,30,c),ready:()=>K2&&Boolean(N.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:C,scene:b2,camera:D2,controls:s,env:l,frames:_2,drawScene:(Z)=>c2(Z),render:()=>h1(),motion:(Z)=>{V1=Z}};for(let Z of["input","change"])$.addEventListener(Z,()=>_2.invalidate(),!0);function c2(Z){let w=F2(),c=w>900,{farDetail:I2}=n2(),S2=c&&(I2===0||w>1500&&I2<2),v2=!S2?1:I2===0&&w>1500?4:2;b.merge(c,v2),i.merge(c,v2),w2.coarse(S2),L2?.setWide(c),M2?.setWide(c),Y2?.setWide(c),V2?.setWide(c),l.focus(s.target,D2);let f2=w>=350;if(f2)Y2?.shadowPass(!0),V2?.shadowPass(!0);try{l.renderShadow()}finally{if(f2)Y2?.shadowPass(!1),V2?.shadowPass(!1)}C.render(b2,Z)}function l2(){if(K2&&s2&&G()&&!u)u=requestAnimationFrame(h1)}function y2(){_2.invalidate(),l2()}function h1(){if(u=0,!G())return;if(!e2.canDraw(C.getContext()))return;let Z=b.thematic,w=n2(),c=_2.capture(D2,(G1)=>{x.set("waterMask",!0);try{c2(G1)}finally{x.set("waterMask",!1)}},V1&&!E?w.motionScale:1,w.msaa),I2=performance.now();if(V1&&p2&&d2.source!=="override"){let G1=I2-E2;if(!d2.lean&&n2().surfaceDetail&&N2.record(G1)!=="high")L8(!0),N2.reset("high"),Q2.reset(d2.tier);else{let $1=Q2.record(G1);if($1!==d2.tier)if(t1.indexOf($1)>t1.indexOf(d2.tier)&&d2.lean)L8(!1),Q2.reset(d2.tier);else L8(!1),N2.reset("high"),b8($1,"auto")}}E2=I2,p2=c.drawn;let S2=K2&&!t&&d2.tier!=="low"&&Z.envPhysical.value&&Z.water.value&&Z.envIce.value<0.5&&F2()<850&&m2.eligible(D2)?1-k2.MathUtils.smoothstep(F2(),600,850):0;if(m2.present(D2,c,S2),j2.render(D2,Y,F2(),r,H2),!N.dataset.ready)N.dataset.ready="true",I.textContent="",K?.(!0),_0();if(H2.coordinates){let{x:G1,z:$1}=s.target,[A1,d1,s1,P1]=i.info.bounds,L1=G1>=A1&&G1<=s1&&$1>=d1&&$1<=P1;X("ground-readout").textContent=(116.304+G1/85403.82).toFixed(5)+"° E　"+(39.992-$1/111034.48).toFixed(5)+"° N"+(L1?"　地形约 "+(x.height(G1,$1)+x.info.datum).toFixed(1)+" m":"")}let v2=M(s.getAzimuthalAngle()),f2=90-M(s.getPolarAngle()),i1=M(Math.atan2(Math.sin(U(v2)),Math.sin(U(f2))*Math.cos(U(v2))));X("north").style.transform="rotate("+i1+"deg)",X("angle").value="俯角 "+Math.round(f2)+"°";let f1=E?"":(0.12+0.88*k2.MathUtils.smoothstep(F2(),220,1500)).toFixed(2);if(W&&W.style.opacity!==f1)W.style.opacity=f1;N.dataset.azimuth=v2.toFixed(2),N.dataset.pitch=f2.toFixed(2),N.dataset.span=F2().toFixed(2)}let V1=!1,z1;function S(){if(!K2||!s2||!G()||v)return;v=setTimeout(()=>{if(v=0,!G())return;D2.updateMatrixWorld();let Z=F2()/Math.max(1,D.clientHeight),w=(D.clientWidth+D.clientHeight)*Z;for(let c of[b,i])c.detail(Z,s.target,w);L2?.detail(Z),Y2?.update(D2,D,F2(),r),V2?.update(D2,D,F2(),r),U2?.update(D2,D,F2()),w2.update(s.target,F2()),W2?.update(s.target,F2())},V1?150:85)}function o(){if(!G())return;let Z=new URLSearchParams;if(l.write(Z),r)Z.set("place",r);if(d2.source==="override")Z.set("quality",d2.tier);Z.set("at",[s.target.x,s.target.y,s.target.z].map((c)=>c.toFixed(1)).join(",")),Z.set("orbit",[M(s.getAzimuthalAngle()),90-M(s.getPolarAngle()),F2()].map((c)=>c.toFixed(1)).join(",")),history.replaceState(null,"","#"+Z),J?.();let w=X("pixel-link");if(w.setAttribute("data-camera-link",""),w.href="index.html?pixel=1#"+Z,X("atlas-link").href="pixel.html#"+Z,E)$.querySelector("nav [data-resume=orbit]").href="index.html#"+Z}function m(){if(R)R=null,w2.cut(null)}function G2(){if(R&&(r!==R.id||F2()>320||Math.hypot(s.target.x-R.x,s.target.z-R.z)>45))m();N0(D2,s,i.info.bounds),l2(),S(),clearTimeout(p),p=setTimeout(o,220)}s.addEventListener("change",G2);function C2(Z,w,c,I2){let S2=U(E?45:w),v2=U(E?30:V(c,20,65));s.target.copy(Z),D2.position.set(Z.x+3600*Math.sin(S2)*Math.cos(v2),Z.y+3600*Math.sin(v2),Z.z+3600*Math.cos(S2)*Math.cos(v2)),D2.zoom=V(200/I2,s.minZoom,s.maxZoom),D2.updateProjectionMatrix(),s.update(),G2()}function h2(){if(!G())return;let{clientWidth:Z,clientHeight:w}=D,c=Z/w;D2.left=-100*c,D2.right=100*c,D2.top=100,D2.bottom=-100,s.minZoom=200/Math.max(5700,6000/c),s.maxZoom=50;let I2=n2(),S2=E?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,I2.maxDpr,Math.sqrt(I2.pixelBudget/(Z*w)));C.setPixelRatio(S2),_2.invalidate(),N.style.imageRendering=E?"pixelated":"auto",C.setSize(Z,w,!1),D2.updateProjectionMatrix(),G2()}s.addEventListener("start",()=>{if(clearTimeout(z1),V1)return;V1=!0,$.classList.add("manipulating")}),s.addEventListener("end",()=>{clearTimeout(z1),z1=setTimeout(()=>{if(V1=!1,$.classList.remove("manipulating"),p2=!1,d2.lean&&!h)L8(!1),N2.reset("high");if(!G())return;if(n2().motionScale<1)_2.invalidate();S(),l2()},360)});let r2=null,D1=null,A2=null,X1=()=>{return r2??=[...b.info.trees,...i.info.trees,...R2.extraTrees||[],...R2.streetTrees||[]].map(([,Z,w,c])=>{let I2=x.height(Z,w);return[Z,w,I2+8.3*c,I2+2.6*c,3.4*c]}),D1??=V8.flatMap((Z)=>Z.replaces.map((w)=>W1.get(w)).filter(Boolean).map((w)=>({id:w.id,bounds:w.bounds}))),{boxes:D1,trees:r2}};function H1(Z){if(Z==="thu/avenue"){K8("avenue");return}let w=O.get(Z),c=w?.bounds?w.members.map((P1)=>W1.get(P1)).filter(Boolean):null,I2=W1.get(Z)||(c?{bounds:w.bounds}:null);if(!w)return;r=Z,Q.value=Z,A2=null,m();let S2=V8.find((P1)=>P1.place===Z&&P1.at),v2,f2;if(I2)f2=I2.bounds,v2=c?new k2.Vector3((f2[0]+f2[3])/2,f2[1],(f2[2]+f2[5])/2):new k2.Vector3(...I2.origin);else if(S2){let[P1,L1]=S2.at,w1=x.height(P1,L1),S1=S2.radius;v2=new k2.Vector3(P1,w1+1,L1),f2=[P1-S1*0.7,w1,L1-S1*0.7,P1+S1*0.7,w1+Math.max(3,Math.min(10,S1*0.6)),L1+S1*0.7]}else v2=j2.anchor(w),f2=[v2.x-3,v2.y-0.5,v2.z-3,v2.x+3,v2.y+3,v2.z+3];let i1=Math.max(0.95,Y.clientWidth/Y.clientHeight),f1=Math.hypot(f2[3]-f2[0],f2[5]-f2[2]),G1=f2[4]-f2[1],$1=Math.max(22,1.24*f1/i1,1.2*(f1*0.48+G1*0.85));if(!I2&&!S2)$1=Z==="relation/21716245"?320:135;let A1=v3(Z)||(c?.length?v3(c[0].id):null),d1=A1?A1.azimuth:I2||S2?0:M(s.getAzimuthalAngle()),s1=A1?A1.tilt:I2||S2?30:Math.min(45,90-M(s.getPolarAngle()));if(A1)$1=Math.max($1,30);if(A1?.extent)$1=A1.extent;if((I2||S2)&&!E){let P1=[Y2?.surfaces(),V2?.surfaces()].filter(Boolean);A2=P1.length<2?{id:Z}:null;let L1=U7({meshes:P1,...X1()},(f2[0]+f2[3])/2,(f2[2]+f2[5])/2,Math.min(260,Math.max(90,$1*1.6)),new Set([Z,...(c||[]).map((S1)=>S1.id)])),w1=M7(L1,f2,d1,V(s1,25,H3),{turn:!0,maxPitch:H3,turnLimit:A1?45:180});if(d1=w1.azimuth,s1=w1.pitch,w1.hidden-N3(L1,f2,d1,s1,!1)>0.08){let S1=U(d1);R={id:Z,x:(f2[0]+f2[3])/2,z:(f2[2]+f2[5])/2,dx:Math.sin(S1),dz:Math.cos(S1),r:Math.max(4,0.35*f1),length:45},w2.cut(R)}}if(C2(v2,d1,s1,$1),A2)A2.view=D2.position.clone(),A2.zoom=D2.zoom}let M1=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],k1=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],J8=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],v8=()=>Y.clientWidth<Y.clientHeight||Y.clientHeight<600;function y8(){let Z=Y.getBoundingClientRect(),w=0,c=0;for(let I2 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let S2=I2.getBoundingClientRect();if(!S2.height||S2.bottom<Z.top||S2.top>Z.bottom)continue;if((S2.top+S2.bottom)/2-Z.top<Z.height/2){if(!I2.matches(".location")||v8()&&S2.width>0.35*Z.width)w=Math.max(w,S2.bottom-Z.top)}else c=Math.max(c,Z.bottom-S2.top)}return{height:Z.height,top:w,bottom:c,free:V((Z.height-w-c)/Z.height,0.5,1)}}function Z8(Z,{pitch:w,from:c,to:I2,prefer:S2,side:v2,cost:f2,depth:i1=1.06}){let f1=Y.clientWidth/Y.clientHeight,G1=U(w),$1=null,{height:A1,top:d1,bottom:s1,free:P1}=y8();for(let j8=c;j8<=I2;j8+=5){let r1=U(j8),l8=[Math.sin(r1)*Math.cos(G1),Math.sin(G1),Math.cos(r1)*Math.cos(G1)],U3=[Math.cos(r1),-Math.sin(r1)],M3=[l8[1]*-Math.sin(r1),l8[2]*Math.cos(r1)-l8[0]*-Math.sin(r1),-l8[1]*Math.cos(r1)],o8=1/0,n8=-1/0,i8=1/0,s8=-1/0;for(let[a3,t3]of Z){let e3=a3*U3[0]+t3*U3[1],$0=a3*M3[0]+t3*M3[2];o8=Math.min(o8,e3),n8=Math.max(n8,e3),i8=Math.min(i8,$0),s8=Math.max(s8,$0)}let s3=Math.max((s8-i8)*i1/P1,(n8-o8)*v2/f1),r3=s3*(1+f2*Math.abs(j8-S2));if(!$1||r3<$1.cost)$1={a:j8,cost:r3,extent:s3,cx:(o8+n8)/2,cy:(i8+s8)/2,xs:U3,up:M3}}let{xs:L1,up:w1,cx:S1}=$1,n3=$1.cy+(d1-s1)/2/A1*$1.extent,i3=L1[0]*w1[2]-L1[1]*w1[0],j7=new k2.Vector3((S1*w1[2]-L1[1]*n3)/i3,0,(L1[0]*n3-S1*w1[0])/i3);C2(j7,$1.a,w,$1.extent)}function c1(){if(r="",Q.value="",v8()){Z8([...k1,...J8],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let Z=Y.clientWidth/Y.clientHeight;Z8(M1,{pitch:59,from:-40,to:50,prefer:10,side:Z<1?1.1:1.04,cost:Z<1?0.001:0.003})}function u8(){let Z=new URLSearchParams(location.hash.slice(1)),w=$2[Z.get("place")]||Z.get("place"),c=_7(location.hash);if(c)b8(c,"override"),d2.source="override",Q2.reset(c);if(Z.get("detail")==="lean"||Z.get("detail")==="full")h=!0,L8(Z.get("detail")==="lean");l.restore(Z);let I2=Z.get("at")?.split(",").map(Number),S2=Z.get("orbit")?.split(",").map(Number);if(I2?.length===3&&S2?.length===3&&[...I2,...S2].every(Number.isFinite)&&S2[2]>0){r=O.has(w)?w:"",Q.value=r,C2(new k2.Vector3(V(I2[0],i.info.bounds[0],i.info.bounds[2]),V(I2[1],-10,100),V(I2[2],i.info.bounds[1],i.info.bounds[3])),S2[0],S2[1],S2[2]);return}if(Z.get("view")==="avenue"){K8("avenue");return}if(Z.get("view")==="thu"){K8("thu");return}if(Z.get("view")==="pku"){K8("pku");return}if(Z.get("view")==="all"){c1();return}if(O.has(w)){H1(w);return}c1()}function K8(Z){if(r="",Q.value="",Z==="all"){c1();return}if(Z==="avenue"){C2(new k2.Vector3(575,0,-950),0,64,Math.max(3470,850*Y.clientHeight/Y.clientWidth));return}if(v8()){if(Z==="thu")Z8(J8,{pitch:55,from:-25,to:25,prefer:10,side:1.06,cost:0.002});else Z8(k1,{pitch:55,from:-10,to:40,prefer:20,side:1.1,cost:0.002});return}if(Z==="thu")C2(new k2.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*Y.clientHeight/Y.clientWidth));else C2(new k2.Vector3(-130,0,0),38,53,Math.max(1680,2540*Y.clientHeight/Y.clientWidth))}X("campus-view").onchange=(Z)=>{K8(Z.target.value),Z.target.value=""},b.onChange(y2),i.onChange(y2),b2.add(b.mesh,i.mesh);let D8=0;function h8(){if(D8++,B?.(D8===2?96:85,D8===2?"正在绘制首帧":"正在组装校园建筑"),D8===2){if(l.invalidate(),K2=!0,A2&&r===A2.id&&A2.view?.equals(D2.position)&&D2.zoom===A2.zoom)H1(A2.id)}S(),y2()}if(Y2=w3(O2,g,y2,h8,k,b.thematic,"art/3d/",G),V2=w3(O2,Z2,y2,h8,k,i.thematic,"art/tsinghua/",G),U2=D7(O2,[{campus:"pku",models:z.models,architecture:Y2},{campus:"thu",models:P.models,architecture:V2}],x.height,y2,()=>l.invalidate()),W2=F7(b2,[{campus:"pku",architecture:Y2},{campus:"thu",architecture:V2}],x.height,y2),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:Y2,thuArchitecture:V2,landmarks:U2,streetLife:W2,scene:b2,camera:D2};L2=v0(b2,b,y2,x.height,A);let P2=P0();M2=A0(b2,i,P2,y2),Promise.allSettled([A.heavy,P2,w2.loaded]).then(I0);let Y1,R8=new Promise((Z)=>{Y1=Z});Promise.all([a8,R8]).then(()=>{let Z=[Y2,V2].filter((w)=>w.inView(D2)).map((w)=>w.requestAppearance());return Promise.allSettled(Z)}).then(M0),B?.(74,"正在组装校园建筑");{let Z=new k2.WebGLRenderTarget(1,1);C.setRenderTarget(Z),C.compileAsync(b2,D2).catch(()=>{}).finally(()=>Z.dispose()),C.setRenderTarget(null)}let p8=X("zone-legend"),U8=X("zone-list"),C8=[[b,L2.data.districts],[i,i.info.districts]].flatMap(([Z,w])=>w.map((c,I2)=>{let S2=[1,3,5].map((f2)=>parseInt(c.color.slice(f2,f2+2),16)/255);Z.thematic.zoneColors.value[I2].set(...S2);let v2=document.createElement("button");return v2.type="button",v2.textContent=c.name,v2.style.setProperty("--zone",c.color),U8.append(v2),v2.setAttribute("aria-pressed","false"),v2.onclick=()=>{U8.querySelectorAll("button").forEach((A1)=>A1.setAttribute("aria-pressed",String(A1===v2))),b.set("activeZone",-1),i.set("activeZone",-1),Z.set("activeZone",I2+1),r="",Q.value="";let[f2,i1,f1,G1]=c.bounds,$1=new k2.Vector3((f2+f1)/2,x.height(...c.center),(i1+G1)/2);C2($1,0,64,Math.max((f1-f2)*Y.clientHeight/Y.clientWidth,G1-i1)*1.28+35)},{name:c.name,pt:new k2.Vector3(c.center[0],x.height(...c.center)+2,c.center[1])}}));function m8(){x.set("activeZone",0),U8.querySelectorAll("button").forEach((Z)=>Z.setAttribute("aria-pressed","false")),c1()}X("drive-arrows").onchange=(Z)=>{L2.guide.visible=Z.target.checked,M2.guide.visible=Z.target.checked,y2()},X("zone-all").onclick=m8,X("districts").onchange=(Z)=>{let w=Z.target.checked;if(p8.hidden=!w,x.set("districtView",w),H2.zones=w?C8:null,w)m8();G8(),y2()};let h3=new k2.BufferGeometry,p3=[];for(let[Z,w]of y.points)p3.push(Z,x.height(Z,w)+0.15,w);h3.setAttribute("position",new k2.Float32BufferAttribute(p3,3));let T8=new k2.Points(h3,new k2.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));T8.visible=!1,T8.renderOrder=3,b2.add(T8),new ResizeObserver(()=>{F(),h2()}).observe(Y),F1(()=>{Q2.reset(d2.tier),h2(),S(),y2()});function X8(Z,w=0){C2(s.target.clone(),M(s.getAzimuthalAngle())+Z,90-M(s.getPolarAngle())+w,F2())}function c8(Z){D2.zoom=V(D2.zoom*Z,s.minZoom,s.maxZoom),D2.updateProjectionMatrix(),s.update(),G2()}Q.onchange=()=>{let Z=Q.value;if(X("find-place").value)X("find-place").value="",I8();Z?H1(Z):c1()},X("fit").onclick=c1,X("north").onclick=()=>X8(-M(s.getAzimuthalAngle())),X("plus").onclick=()=>c8(1.35),X("minus").onclick=()=>c8(0.7407407407407407),X("turn-left").onclick=()=>X8(-45),X("turn-right").onclick=()=>X8(45);let p1=X("map-layers"),M8=X("layers-button"),D3;function q8(Z){if($3(p1,M8,Z),!Z)return;let w=O.get(r),c=X("place-evidence");if(c.replaceChildren(),!w?.source)return;D3??=fetch("data/appearance-references.json").then((I2)=>{if(!I2.ok)throw Error(I2.status);return I2.json()}).catch(()=>{return D3=null,{}}),D3.then((I2)=>{let S2=I2[w.id];if(!S2||r!==w.id||p1.hidden||!c.isConnected)return;let v2=document.createElement("p");if(v2.textContent=S2.note+" ",S2.url){let f2=document.createElement("a");f2.href=S2.url,f2.target="_blank",f2.rel="noreferrer",f2.textContent="复核资料",v2.append(f2)}c.querySelector("[data-appearance]")?.remove(),v2.dataset.appearance="",c.append(v2)}),c.append(document.createTextNode(w.name+(w.heightNote?" · "+w.heightNote:"")+"。"+(w.formNote||"")+" "));for(let[I2,S2]of[[w.source,"位置来源"],[w.guide,w.heightNote?"标高依据":"校方导览"],[w.formSource,"立面资料"]]){if(!I2||!/^https?:/.test(I2))continue;let v2=document.createElement("a");v2.href=I2,v2.target="_blank",v2.rel="noreferrer",v2.textContent=S2,c.append(v2," ")}}M8.onclick=()=>q8(M8.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(Z)=>{if(!p1.hidden&&!p1.contains(Z.target)&&!M8.contains(Z.target)&&!(e8()&&Z.target.closest("#orbit-canvas,#pins"))&&!Z.target.closest(".zoom,.orientation"))q8(!1)}),M8.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")q8(!1)}),p1.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")q8(!1),M8.focus()});function G8(){let Z=Number(X("basemap").value),w=Z===0,c=w&&!H2.contours;X("terrain-note").hidden=!H2.contours,H2.flat=!c,l.physical(c&&!X("districts").checked&&!p1.querySelector("[data-layer=canopyHeights]").checked&&!p1.querySelector("[data-layer=compareWater]").checked),x.set("baseline",Z),O2.visible=c;let I2=p1.querySelector("[data-layer=roads]").checked;if(L2.roads.visible=w&&I2,M2.roads.visible=c&&I2,L2.sports.visible=w,M2.sports.visible=c,w2.group.visible=c&&X("trees").checked,X("trees").disabled=!c,X("outline-control").hidden=w,X("baseline-credit").hidden=w,X("raster-credit").hidden=w,X("raster-credit").textContent=Z===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",Z===3)X("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(Z===1)X("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(Z===2)X("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";y2()}X("source-photo").addEventListener("click",()=>{let{x:Z,z:w}=s.target,c=Math.max(55,Math.min(650,F2()*0.54)),I2=[116.304+(Z-c)/85403.82,39.992-(w+c)/111034.48,116.304+(Z+c)/85403.82,39.992-(w-c)/111034.48],S2=new URLSearchParams({bbox:I2.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});X("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+S2}),X("imagery-link").addEventListener("click",()=>{let{x:Z,z:w}=s.target,c=new URL("https://www.arcgis.com/apps/mapviewer/index.html");c.search=new URLSearchParams({basemap:"satellite",center:[116.304+Z/85403.82,39.992-w/111034.48].map((I2)=>I2.toFixed(6)).join(","),level:"18"}),X("imagery-link").href=c.href}),X("basemap").onchange=G8,X("outlines").onchange=(Z)=>{x.set("outlines",Z.target.checked),y2()},X("trees").onchange=G8,X("name-density").onchange=(Z)=>{H2.density=Z.target.value,y2()},X("history-trees").onchange=(Z)=>{T8.visible=Z.target.checked,X("history-legend").hidden=!T8.visible,y2()},X("coordinates").onchange=(Z)=>{H2.coordinates=Z.target.checked,X("ground-readout").hidden=!Z.target.checked,X("map-centre").hidden=!Z.target.checked,y2()},X("laser-points").onchange=(Z)=>{H2.laser=Z.target.checked,y2()};for(let Z of p1.querySelectorAll("[data-layer]"))Z.onchange=()=>{let w=Z.dataset.layer;if(x.set(w,Z.checked),w==="roads")L2.roads.visible=Z.checked&&Number(X("basemap").value)===0,M2.roads.visible=L2.roads.visible&&!H2.contours;if(w==="contours")H2.contours=Z.checked,X("height-legend").hidden=!Z.checked,G8();if(w==="canopyHeights"||w==="compareWater")G8();if(w==="canopyHeights")X("canopy-legend").hidden=!Z.checked;if(w==="compareWater")X("water-legend").hidden=!Z.checked;y2()};X("contour-step").onchange=(Z)=>{H2.interval=Number(Z.target.value),x.set("interval",H2.interval),p1.querySelector("[data-layer=contours]").checked=!0,x.set("contours",!0),H2.contours=!0,X("height-legend").hidden=!1,G8(),y2()};let q1=X("find-place"),S8=[...Q.options].filter((Z)=>Z.value),C7=new Map(S8.map((Z)=>[Z.value,Z])),T7=(Z)=>!!V8.find((w)=>w.place===Z||w.replaces.includes(Z)||w.clip?.model===Z)||!!O.get(Z)?.members?.some((w)=>V8.some((c)=>c.replaces.includes(w))),q7=R7(S8.map((Z)=>O.get(Z.value)||{id:Z.value,name:Z.textContent}),{landmark:T7,featured:(Z)=>K1.has(Z.id)||!!Z.major}),Y8=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),O1=X("place-matches"),m3=new Map(S8.map((Z)=>[Z,Z.parentElement])),d8=!1;function c3(Z){if(!Z)return;if(q1.value="",O1.hidden=!0,I8(),H1(Z.value),q1.blur(),O1.contains(document.activeElement))Y.focus({preventScroll:!0})}function I8(){let Z=q1.value.trim().toLowerCase(),w=Z?q7(Z).map((c)=>C7.get(c.id)):S8;if(Y8.matches&&!O1.hidden)O1.hidden=!Z;if(Y8.matches&&Z&&document.activeElement===q1){O1.replaceChildren();for(let c of w.slice(0,8)){let I2=document.createElement("button"),S2=document.createElement("small");I2.type="button",I2.append(c.textContent),S2.textContent=m3.get(c).label,I2.append(S2),I2.onclick=()=>c3(c),O1.append(I2)}if(!w.length){let c=document.createElement("p");c.textContent="没有匹配的地点",O1.append(c)}O1.hidden=!1}if(!Y8.matches||d8){if(Z||d8){for(let c of Z1.values())c.replaceChildren();for(let c of Y8.matches?S8:w)m3.get(c).append(c)}d8=!!Z&&!Y8.matches,Q.options[0].textContent=Z&&!w.length?"没有匹配的地点":"浏览校园",Q.value=d8?"":r}return w[0]}function d3(){if(Y8.matches&&document.activeElement===q1)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",d3),q1.onfocus=()=>{d3(),I8()},q1.oninput=I8,q1.onkeydown=(Z)=>{if(Z.isComposing)return;if(Z.key==="Enter")c3(I8()),Z.preventDefault();if(Z.key==="ArrowDown"&&!O1.hidden)Z.preventDefault(),O1.querySelector("button")?.focus();if(Z.key==="Escape")O1.hidden=!0,q1.blur()};let l3=(Z)=>{if(!O1.contains(Z.relatedTarget)&&Z.relatedTarget!==q1)O1.hidden=!0};q1.addEventListener("focusout",l3),O1.addEventListener("focusout",l3),O1.onkeydown=(Z)=>{if(Z.key==="Escape"){q1.focus(),O1.hidden=!0;return}if(Z.key==="ArrowDown"||Z.key==="ArrowUp")Z.preventDefault(),(Z.key==="ArrowDown"?Z.target.nextElementSibling:Z.target.previousElementSibling||q1)?.focus()},Y8.addEventListener("change",()=>{O1.hidden=!0,I8()});let n1=null;N.addEventListener("pointerdown",(Z)=>{n1=Z.isPrimary&&Z.button===0&&!Z.shiftKey?[Z.clientX,Z.clientY]:null}),N.addEventListener("pointercancel",()=>n1=null),N.addEventListener("pointermove",(Z)=>{if(n1&&Math.hypot(n1[0]-Z.clientX,n1[1]-Z.clientY)>4)n1=null});function o3(Z,w){if(!K2||!O2.visible)return;let c=N.getBoundingClientRect();T.set((Z-c.left)/c.width*2-1,1-(w-c.top)/c.height*2),H.setFromCamera(T,D2);let I2=[Y2.pick(H),V2.pick(H),U2.pick(H)].filter(Boolean).sort((S2,v2)=>S2.distance-v2.distance)[0];if(I2)H1(I2.id)}N.addEventListener("pointerup",(Z)=>{if(n1)o3(Z.clientX,Z.clientY);n1=null});let S7=K0(N,{read:()=>({x:s.target.x,z:s.target.z,heading:M(s.getAzimuthalAngle()),pitch:90-M(s.getPolarAngle()),span:F2()}),apply:(Z)=>C2(new k2.Vector3(Z.x,s.target.y,Z.z),Z.heading,Z.pitch,Z.span),limits:()=>({min:200/s.maxZoom,max:200/s.minZoom}),fixed:()=>E,start:()=>s.dispatchEvent({type:"start"}),end:()=>s.dispatchEvent({type:"end"}),pick:o3});return window.addEventListener("keydown",(Z)=>{if(!G()||Z.target.closest?.("select,input,a,button")||Z.ctrlKey||Z.metaKey)return;switch(Z.key){case"ArrowLeft":X8(-10);break;case"ArrowRight":X8(10);break;case"ArrowUp":X8(0,5);break;case"ArrowDown":X8(0,-5);break;case"+":case"=":c8(1.25);break;case"-":c8(0.8);break;case"Home":c1();break;default:return}Z.preventDefault()}),N.addEventListener("webglcontextlost",(Z)=>{Z.preventDefault(),e2.lose()}),N.addEventListener("webglcontextrestored",()=>e2.restore()),{resume(Z){let w=new URLSearchParams(location.search).get("pixel")==="1",c=w&&new URLSearchParams(location.search).get("panel")==="weather"&&(!s2||Z);E=w,s.enableRotate=!E,$.classList.toggle("fixed-projection",E),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",E);for(let S2 of $.querySelectorAll("nav a"))if(S2.dataset.resume===(E?"pixel":"orbit"))S2.setAttribute("aria-current","page");else S2.removeAttribute("aria-current");if(E)z2(!1);else z2(X("rotate-mode").getAttribute("aria-pressed")==="true");if(X("north").disabled=E,E)document.title="云上校园 · 等距模式";if(l.resume(),F(),h2(),!s2)C2(new k2.Vector3,40,34,320),s2=!0,Z=!0;if(Z)u8();if(Y1(),c&&X("env-panel").hidden)X("env-button").click();o(),S(),y2()},suspend(){if(S7.cancel(),l.suspend(),_2.release(),m2.release(),clearTimeout(z1),V1=!1,$.classList.remove("manipulating"),clearTimeout(p),clearTimeout(v),v=0,cancelAnimationFrame(u),u=0,q8(!1),X("env-button").getAttribute("aria-expanded")==="true")X("env-button").click()},flush:o}}export{z5 as mountOrbit};
