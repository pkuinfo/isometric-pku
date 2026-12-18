import {persistentMapPanel} from '../ui/compact-sheet.js';
import {showGlassPanel} from '../ui/liquid-glass.js';
import * as T from 'three';
import {secondary,imageTexture} from './orbit-loading.js';
import {fetchRetry} from './orbit-retry.js';
import {environmentUniforms as u,daylightColours,createHeightOcclusion} from './orbit-shadow.js';
import {qualityFlags,onQualityChange} from './orbit-quality.js';
import {fadeClock} from './fade-clock.js';
import {sunPosition,solarEvents,civilNow,clockText} from '../shared/solar-position.js';
import {createAtmosphere} from './orbit-atmosphere.js';
const smooth=T.MathUtils.smoothstep;
import {weatherTypes,observedWeather} from '../shared/weather.js';
// Night skylight and ground bounce against the model's −9° sky (see apply()).
const NIGHT_SKY=[.96,.97,1.04],NIGHT_GROUND=[.90,.90,.92];
const presets={spring:'04-10',summer:'06-21',autumn:'10-25',winter:'12-22'};
const direction=new T.Vector3();
function validDate(value){
  if(!/^\d{4}-\d\d-\d\d$/.test(value))return false;
  const instant=Date.parse(value+'T12:00:00Z');
  return Number.isFinite(instant)&&new Date(instant).toISOString().slice(0,10)===value;
}
function parseTime(value){
  if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(value))return null;
  return Number(value.slice(0,2))*60+Number(value.slice(3,5));
}
// A camera exposes and white-balances for the scene: a clear December noon (sun ≈ 26°) is
// crisp and cold in photos of Beijing, not the dim amber that the raw transmittance gives.
// Against the same sky at a 55° sun, the beam keeps its brightness but takes the high-sun
// colour, and all light is scaled by up to 1.25× toward that horizontal illuminance. Both
// fade out below ≈ 10° so sunrise, sunset and the golden hour stay warm and dim.
const luma=c=>c[0]*.3+c[1]*.59+c[2]*.11;
export function exposedDaylight(params){
  const light=daylightColours(params),{alt}=params;
  // Around sunset the eye (and every photo) holds exposure while the light fades: the
  // golden hour and the blue hour stay readable, not a dim grey-green — the night level
  // below −7° is unchanged.
  const hold=1+.6*(1-smooth(alt,2,12))*(1-smooth(-alt,1.5,7));
  if(hold>1){
    for(const key of ['sky','ground'])light[key]=light[key].map(c=>c*hold);
    light.beam=light.beam.map(c=>c*(1+(hold-1)*.5));
  }
  const k=smooth(alt,3,14);
  if(k<=0)return goldenHour(light,params);
  const reference=daylightColours({...params,alt:Math.max(alt,55),daylight:1});
  const b=luma(light.beam),r=luma(reference.beam);
  if(b>1e-4 && r>1e-4)light.beam=light.beam.map((c,i)=>c+(reference.beam[i]*b/r-c)*.85*k);
  const horizontal=c=>luma(c.beam)*Math.max(0,Math.sin(alt*Math.PI/180))+luma(c.sky);
  const s=Math.max(0,Math.sin(55*Math.PI/180));
  const target=luma(reference.beam)*s+luma(reference.sky);
  const gain=1+(Math.min(1.25,Math.max(1,Math.sqrt(target/Math.max(.05,horizontal(light)))))-1)*k;
  for(const key of ['beam','sky','ground'])light[key]=light[key].map(c=>c*gain);
  return goldenHour(light,params);
}
// Golden and blue hour under a clear sky. The camera exposes for the sunlit faces, so the low
// sun stays a strong key while the skylight it is measured against drops: photos of Beijing
// at a 3–12° sun show amber-orange walls and treetops, long shadows filled by a cool blue sky
// and a key-to-fill ratio far above the flat, grey-blue balance the raw model gives there
// (its held sky outshone a dim beam ≈ 5:1 on the ground). After sunset the exposure holds a
// dim cobalt blue hour until the lamps take over. Above ≈ 22° and below ≈ −8° (noon, night)
// nothing changes; in between the grade is a smooth weight of altitude, so the slider never
// pops. Overcast, rain, snow and fog keep the model's own even light.
const lerp3=(a,b,t)=>a.map((c,i)=>c+(b[i]-c)*t);
export function goldenHour(light,{alt,cloud,rain,snow,haze}){
  const clear=Math.max(0,1-cloud*1.6)*Math.max(0,1-rain*2)*Math.max(0,1-snow*2)*(1-.5*haze);
  const w=smooth(alt,-8,-3.5)*(1-smooth(alt,9,22))*clear;
  if(w<=0)return light;
  // Beam: amber at 10°, orange on the horizon (sunlit render and 西门's red columns at sunset
  // photograph ≈ #ffb070); key ≈ 1.3 × the fill's luma-normalised strength above 8°, fading into the horizon haze below 3°.
  const t=Math.min(1,Math.max(0,(alt-.5)/14));
  const tint=[1,.56+.35*t,.27+.50*t**1.3],tl=luma(tint);
  const strength=(1+.32*smooth(alt,0,8))*smooth(alt,-1,3)*(1-cloud*.94);
  const beam=tint.map(c=>c/tl*strength);
  // Fill: a cooler, dimmer skylight (shade under a golden-hour sky is blue-violet), then the
  // cobalt of the blue hour, dimmer still.
  // Around sunset itself the exposure opens as the beam fades and the bright western sky adds
  // a lavender-warm fill; the cobalt takes over once the sun is ≈ 2° down.
  const sky=lerp3(lerp3([.38,.46,.64],[.44,.46,.55],smooth(alt,-2.5,.5)),[.36,.41,.52],smooth(alt,1,6));
  const ground=sky.map((c,i)=>c*[.66,.63,.55][i]+beam[i]*.20*[1,.93,.80][i]);
  return {beam:lerp3(light.beam,beam,w),sky:lerp3(light.sky,sky,w),ground:lerp3(light.ground,ground,w)};
}
// Warm in-scattered light toward the low sun (display RGB, pre-multiplied by its strength):
// the hazy amber veil over the half of the view that faces the sunset. Zero by day and night.
export function sunGlow({alt,cloud,rain,snow,haze}){
  const clear=Math.max(0,1-cloud*1.6)*Math.max(0,1-rain*2)*Math.max(0,1-snow*2);
  const k=smooth(alt,-3.5,.5)*(1-smooth(alt,7,18))*clear*(1+.6*haze);
  // Strongest as the disc sinks into the horizon haze (≈ 0–3°), a light veil by 10°.
  return lerp3([1,.55,.30],[1,.78,.52],smooth(alt,-2,10)).map(c=>c*k*(.10+.06*(1-smooth(alt,2,9))));
}
export function createEnvironment(scene,renderer,trees,metadata,height,refresh,save,id,active){
  const atmosphere=createAtmosphere(id('view'),id('precipitation'));
  const now=civilNow();
  let date=now.date,minutes=now.minutes,weather='clear',live=true,physical=true,dirty=true;
  let blend=null,blendTimer;
  let gridCloud=null,requestGeneration=0,autoWeather=true,nextPoll=0,observation=null,pending=false;
  const cacheKey='campus-weather-beijing-v2';
  try {const raw=JSON.parse(localStorage.getItem(cacheKey));if(raw)observation=observedWeather(raw);} catch {}
  let lat=39.992,lon=116.304,eventsKey='',events,solar,shadowKey='',lastBright=-1;
  const backdrop=new T.Color(),night=new T.Color(0x2c3a52),neutral=new T.Color(0xe7e5d6),daySky=new T.Color(0xaadafa),overcast=new T.Color(0xdbe5e9),afterglowSky=new T.Color(0xceb9b0),goldenSky=new T.Color(0xe2c6a4),blueHourSky=new T.Color(0x4a6296),lowSky=new T.Color();
  // Shadow-map resolution follows the device tier (1024 / 2048 / 3072).
  const shadowSize=()=>Math.min(qualityFlags().shadowSize,renderer.capabilities.maxTextureSize);
  const mapSize=shadowSize();
  const target=new T.WebGLRenderTarget(mapSize,mapSize,{minFilter:T.NearestFilter,magFilter:T.NearestFilter,generateMipmaps:false});
  const shadowCamera=new T.OrthographicCamera();shadowCamera.layers.set(2);
  const depth=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide});
  const occlusion=createHeightOcclusion(renderer,u,depth);
  onQualityChange(()=>{dirty=true;refresh();});
  const white=new T.Color(0xffffff),centre=new T.Vector3(760,0,-900);
  const noShadow=new T.DataTexture(new Uint8Array([255,255,255,255]),1,1);noShadow.needsUpdate=true;
  const skyWash=id('view').querySelector('.sky-wash');let glowPosition;
  const corners=[],localCorners=[];let localRadius=0,aoWeight=1,aoReady=false,shadowRegion='',settledTimer;const shadowDirection=new T.Vector3();
  for(const x of [metadata.bounds[0],metadata.bounds[2]])for(const z of [metadata.bounds[1],metadata.bounds[3]])for(const y of [-20,150])corners.push(new T.Vector3(x,y,z));
  u.envShadow.value=target.texture;u.envMapSize.value=mapSize;u.envShadowNear.value=noShadow;
  // Near map (medium/high tier): a 2048 / 3072 px window fitted to the view footprint in light space.
  // Its side steps by √2 and never drops below 192 m (≈0.09 m texels, 0.06 m on high: a sun penumbra of one to
  // two texels, so edges keep the same softness at every zoom); its centre snaps to eighth
  // windows, i.e. whole texels, so panning re-renders it every ~quarter screen with identical edges.
  const nearCamera=new T.OrthographicCamera();nearCamera.layers.set(2);
  const nearSize=()=>qualityFlags().shadowSize>=2048?Math.min(qualityFlags().shadowSize,renderer.capabilities.maxTextureSize):0;
  let nearTarget=null,nearKey='',treeVersion=0,casters=false;const view=[];
  // Soft re-renders: a caster change at rest (a landmark level swap or build, a crown leaving
  // the card set) would move every affected shadow in one frame right after the camera stops.
  // The new map renders into a staging target and replaces the shown one texel by texel in a
  // 4 × 4 ordered dither over SOFT_MS (the shadow lookups filter 4–9 texels, so the term blends
  // like the buildings' dither fade). Only maps that changed hold a staging target, only during
  // the transition; nothing runs otherwise.
  const STILL_MS=200,lastCamera=new T.Matrix4();let cameraMoved=0,lastCameraZoom=0;
  const SOFT_MS=250,transitions=[];let soft=false,recastPending=false,moving=false,softFrame=0,lastNearWindow='';
  const swapScene=new T.Scene(),swapCamera=new T.OrthographicCamera(-1,1,1,-1,0,1);
  const swapMaterial=new T.ShaderMaterial({uniforms:{source:{value:null},level:{value:0}},depthTest:false,depthWrite:false,
    vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:`uniform sampler2D source;uniform float level;
      const float bayer[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
      void main(){ivec2 at=ivec2(gl_FragCoord.xy);if((bayer[(at.y&3)*4+(at.x&3)]+.5)/16.>level)discard;gl_FragColor=texelFetch(source,at,0);}`});
  swapScene.add(new T.Mesh(new T.PlaneGeometry(2,2),swapMaterial));swapScene.children[0].frustumCulled=false;
  // Staging targets are kept for reuse, not disposed after each transition: a new 2048² colour +
  // depth target and its first clear stalled the GPU process for 100–350 ms on a GPU with little
  // free memory (a 2 GB GTX 750 Ti with both campuses loaded), several times per zoom or pan.
  // One per map that can dither (region, near window, and the height map on the high tier); they
  // are made in idle time a few seconds after the first shadow pass (warmStaging), so no
  // transition allocates one.
  const spareStaging=[];let stagingWarm=false,spareTimer=0;
  const newStaging=(w,h)=>new T.WebGLRenderTarget(w,h,{minFilter:T.NearestFilter,magFilter:T.NearestFilter,generateMipmaps:false});
  function takeStaging(w,h){
    const k=spareStaging.findIndex(t=>t.width===w && t.height===h);
    return k>=0?spareStaging.splice(k,1)[0]:newStaging(w,h);
  }
  function releaseStaging(t){
    spareStaging.push(t);
    while(spareStaging.length>3)spareStaging.shift().dispose();
  }
  // Allocate and clear the spare staging targets ahead of time (the first clear is the slow part).
  function warmStaging(){
    if(!stagingWarm || renderer.getContext().isContextLost())return;
    const sizes=[target.width,nearSize(),qualityFlags().ambientOcclusion?1024:0].filter(Boolean);
    const previous=renderer.getRenderTarget();
    for(const size of sizes){
      if(spareStaging.filter(t=>t.width===size).length+transitions.filter(j=>j.staging.width===size).length>=sizes.filter(x=>x===size).length)continue;
      const t=newStaging(size,size);renderer.setRenderTarget(t);renderer.clear();releaseStaging(t);
    }
    renderer.setRenderTarget(previous);
    // Send the work now: unflushed, it waited in the command buffer for the next frame (the start
    // of the next gesture) and stalled that frame instead of this idle moment.
    renderer.getContext().flush();
  }
  // Renders a map: straight into its target, or (soft) into a staging copy that dithers in.
  function stage(into,draw){
    if(!soft){for(let k=transitions.length-1;k>=0;k--)if(transitions[k].into===into){releaseStaging(transitions[k].staging);transitions.splice(k,1);}draw(into);return;}
    let job=transitions.find(j=>j.into===into);
    if(!job){
      job={into,staging:takeStaging(into.width,into.height)};
      transitions.push(job);
    }
    job.elapsed=0;job.last=undefined;draw(job.staging);
  }
  function stepTransitions(){
    if(!transitions.length)return;
    const now=performance.now(),previous=renderer.getRenderTarget(),autoClear=renderer.autoClear;
    renderer.autoClear=false;
    for(let k=transitions.length-1;k>=0;k--){
      // At most 50 ms of progress per frame, done within ~1 s of wall time (fade-clock.js).
      const job=transitions[k];
      const level=Math.min(1,fadeClock(job,now,SOFT_MS)/SOFT_MS);
      swapMaterial.uniforms.source.value=job.staging.texture;swapMaterial.uniforms.level.value=level;
      renderer.setRenderTarget(job.into);renderer.render(swapScene,swapCamera);
      if(level>=1){releaseStaging(job.staging);transitions.splice(k,1);}
    }
    renderer.setRenderTarget(previous);renderer.autoClear=autoClear;
    if(transitions.length && !softFrame)softFrame=requestAnimationFrame(()=>{softFrame=0;refresh();});
  }
  // Headless diagnostics (debug=1): which shadow windows are current.
  if(location.hash.includes('debug=1'))globalThis.__shadow=()=>({soft:transitions.length,near:nearKey,region:shadowRegion,texel:u.envShadowTexel.value,fade:u.envNearInfo.value.w});
  const scratch=new T.Vector3(),right=new T.Vector3(),up=new T.Vector3(),forward=new T.Vector3();
  onQualityChange(()=>{
    const near=nearSize();
    if(nearTarget && nearTarget.width!==near){nearTarget.dispose();nearTarget=null;nearKey='';u.envNearInfo.value.z=0;u.envShadowNear.value=noShadow;refresh();}
    const size=shadowSize();
    stagingWarm=false;
    if(size===target.width)return;
    target.setSize(size,size);u.envMapSize.value=size;dirty=true;refresh();
  });
  // Street-lamp light map: the shaders read it only when envDark>.01, so it downloads at dusk
  // (and never on a daytime visit), after the first-frame and building-appearance downloads.
  let lampRequest=null,cityBeacons=null;
  function lamps(){
    lampRequest??=secondary.then(()=>Promise.all([imageTexture('art/environment/lamps.webp?v=2'),cityLamps()])).then(([tex])=>{tex.format=T.RedFormat;u.envLampMap.value=tex;refresh();},
      error=>{lampRequest=null;console.warn('Lamp map',error);});
  }
  const [w,n,e,s]=metadata.bounds;u.envLampBounds.value.set(w,n,e-w,s-n);
  const points=new T.BufferGeometry();
  points.setAttribute('position',new T.Float32BufferAttribute(metadata.lamps.flatMap(([x,z])=>[x,height(x,z)+5.2,z]),3));
  const beacons=new T.Points(points,new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,
    vertexShader:'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.+projectionMatrix[1][1]*200.,2.,8.);}',
    fragmentShader:'uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.70,.42),vec3(1.,.88,.68),core),envDark*(.60-.545*smoothstep(300.,1500.,envSpan))*(.70*core+.26*glow));}'}));
  scene.add(beacons);
  // The city's arterial lamps (tools/detail/city_blocks.py city_lamps; their pools are in the same
  // lamp map): the same beacons, downloaded with the lamp map at dusk.
  function cityLamps(){
    return fetchRetry('art/environment/city-lamps.json').then(({lamps})=>{
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(lamps.flatMap(([x,z])=>[x,height(x,z)+5.2,z]),3));
      // Smaller and dimmer than the campus lamps (2–5 px at .6 of their opacity; those are 2–8 px):
      // a fine dotted line along each arterial, legible as street light without drawing the eye
      // away from the campus.
      const material=beacons.material.clone();material.uniforms=u;
      material.vertexShader=material.vertexShader.replace('clamp(2.+projectionMatrix[1][1]*200.,2.,8.)','clamp(2.+projectionMatrix[1][1]*110.,2.,5.)');
      material.fragmentShader=material.fragmentShader.replace('gl_FragColor=vec4(','gl_FragColor=vec4(1.,1.,1.,.6)*vec4(');
      cityBeacons=new T.Points(g,material);cityBeacons.visible=beacons.visible;
      scene.add(cityBeacons);refresh();
    });
  }
  function apply(){
    solar=sunPosition(date,minutes,lat,lon);
    const key=date+' '+lat.toFixed(3)+' '+lon.toFixed(3);
    if(key!==eventsKey){
      eventsKey=key;events=solarEvents(date,lat,lon);
      id('env-transit').textContent='太阳正午 '+clockText(events[2])+'　高度 '+sunPosition(date,events[2],lat,lon).apparent.toFixed(1)+'°';
    }
    const alt=solar.apparent,twilight=smooth(alt,-8,5),warm=1-smooth(alt,1,29);
    const preset=weatherTypes[weather];
    let cloud=gridCloud??preset.cloud,rain=preset.rain,snow=preset.snow,haze=preset.haze;
    if(blend){
      const t=smooth(performance.now()-blend.start,0,6000);
      cloud=T.MathUtils.lerp(blend.from.x,cloud,t);rain=T.MathUtils.lerp(blend.from.y,rain,t);
      snow=T.MathUtils.lerp(blend.from.z,snow,t);haze=T.MathUtils.lerp(blend.from.w,haze,t);
      clearTimeout(blendTimer);
      if(t<1&&active()&&!document.hidden)blendTimer=setTimeout(apply,450);
      else blend=null;
    }
    if(autoWeather&&Number.isFinite(observation?.bearing)&&Number.isFinite(observation.wind)){
      const bearing=observation.bearing*Math.PI/180;
      u.envWind.value.set(-Math.sin(bearing),Math.cos(bearing),observation.wind);
    }else u.envWind.value.set(.86,.51,2.5);
    const daylight=smooth(alt,4,35);
    const dayOfYear=(Date.parse(date+'T12:00Z')-Date.parse(date.slice(0,4)+'-01-01T12:00Z'))/86400000+1;
    // 未名湖 and the 荷塘 usually carry skating ice from about late December to mid February
    // (campus skating season reports; exact dates vary by year), or under simulated heavy snow.
    const deepWinter=dayOfYear>=355 || dayOfYear<=46;
    u.envIce.value=Number(deepWinter || (!autoWeather && weather==='heavySnow'));
    // Sun, sky and ground-bounce colours from the atmospheric model in orbit-shadow.js.
    const light=exposedDaylight({alt,cloud,rain,snow,haze,day:dayOfYear,twilight,daylight});
    u.envSun.value.fromArray(solar.direction);
    u.envBeam.value.fromArray(light.beam);u.envSky.value.fromArray(light.sky);u.envGround.value.fromArray(light.ground);
    u.envGlow.value.fromArray(sunGlow({alt,cloud,rain,snow,haze}));
    // Diffuse twilight persists after the solar disc drops below the horizon.
    // Suppress the warm contribution under dense cloud or precipitation.
    // The warm cast stays small: in the blue hour the ambient is cobalt, and the amber lives
    // in the western sky (sky wash), the lamps and the windows, not on every lawn.
    const afterglow=smooth(alt,-6,-1.5)*(1-smooth(alt,2,9))*(1-cloud*.82)*(1-haze*.6);
    u.envSky.value.x+=.045*afterglow;
    u.envSky.value.y+=.012*afterglow;
    // Window lights come on around sunset, street lamps through civil twilight (≈ −3°);
    // both are at full strength by nautical twilight.
    u.envDark.value=1-smooth(alt,-6,-.5);if(u.envDark.value>.01)lamps();
    // Night exposure: a long-exposure night photograph, not the naked eye. The model's sky below
    // −7° is a moonlit grey-blue (luma ≈ .39); r64 held 62 % of it so the lights carried the
    // scene, which left the ground near black (display ≈ 45/255) under lamps that then read as
    // glare. Full night now keeps the whole skylight, a little less blue (moon and city glow
    // off the haze are close to neutral), so brick, lawn, paving, water and roofs stay apart,
    // and the artificial lights sit on top as soft warm accents (orbit-shadow.js, NIGHT_*).
    const nightDim=1-smooth(alt,-9,-2);
    if(nightDim>0){
      for(const [key,k] of [['envSky',NIGHT_SKY],['envGround',NIGHT_GROUND]])
        u[key].value.set(...u[key].value.toArray().map((c,i)=>c*(1-(1-k[i])*nightDim)));
    }
    atmosphere.update(weather,twilight,alt,physical);
    id('view').parentElement.classList.toggle('night-ui',physical&&alt<-1.5);u.envWeather.value.set(cloud,rain,snow,haze);
    const day=(Date.parse(date+'T12:00Z')-Date.parse(date.slice(0,4)+'-01-01T12:00Z'))/86400000+1;
    const leaf=smooth(day,68,114)*(1-smooth(day,285,325)),spring=smooth(day,64,90)*(1-smooth(day,99,135));
    const autumn=smooth(day,245,295)*(1-smooth(day,306,331));
    u.envPhenology.value.set(leaf,spring,autumn,1-leaf);trees.season(leaf,day);
    backdrop.copy(night).lerp(daySky,twilight).lerp(afterglowSky,afterglow*.53).lerp(overcast,cloud*.8*twilight);
    // Under a clear sky the haze colour follows the light instead: the day's pale blue, a warm
    // sand-gold veil in the golden hour, cobalt in the blue hour, then night. The old mix pulled
    // navy into the haze while the sun was still up (the grey-lavender scrim over the map at 18:05).
    // The gold holds until the sun is ≈ 8° up, so a clear 17:16 in September (≈ 10°) reads warm.
    const clearSky=Math.max(0,1-cloud*1.6)*Math.max(0,1-rain*2)*Math.max(0,1-snow*2)*(1-.5*haze);
    if(clearSky>0){
      lowSky.copy(night).lerp(blueHourSky,smooth(alt,-9,-4)).lerp(goldenSky,smooth(alt,-4,.5)).lerp(daySky,smooth(alt,8,22)).lerp(overcast,cloud*.8*twilight);
      backdrop.lerp(lowSky,clearSky);
    }
    scene.background=physical?backdrop:neutral;
    u.envHaze.value.setFromColor(scene.background.clone().convertLinearToSRGB());
    beacons.visible=physical&&u.envDark.value>.04;if(cityBeacons)cityBeacons.visible=beacons.visible;
    id('env-date-value').textContent=date;id('env-time-value').textContent=clockText(minutes);
    id('env-date').value=date;id('env-time').value=clockText(minutes);id('env-slider').value=minutes;id('env-weather').value=autoWeather?'auto':weather;
    for(const chip of document.querySelectorAll('#env-weather-chips button'))chip.setAttribute('aria-pressed',String(chip.dataset.value===(autoWeather?'auto':weather)));
    id('env-slider').style.setProperty('--progress', (minutes/1439*100)+'%');
    id('env-live').setAttribute('aria-pressed',String(live));
    id('env-sun').textContent='太阳高度 '+solar.apparent.toFixed(1)+'°　方位 '+solar.azimuth.toFixed(1)+'°';
    id('env-events').textContent='日出 '+clockText(events[0])+'　日落 '+clockText(events[1]);
    id('env-shadow-length').textContent=alt>0?'平地上 10 米立杆影长约 '+(10/Math.tan(alt*Math.PI/180)).toFixed(1)+' 米':'太阳在地平线以下';
    const bright=physical?Math.min(1,.60+.40*twilight):1;
    if(lastBright!==bright){lastBright=bright;scene.traverse(m=>{if(m.material?.isMeshBasicMaterial){
      m.material.userData.dayColor??=m.material.color.clone();m.material.color.copy(m.material.userData.dayColor).multiplyScalar(bright**2);
    }});}
    const next=[date,minutes,Math.round(lon*10),Math.round(lat*10),leaf,physical].join('/');
    dirty=dirty||next!==shadowKey;shadowKey=next;
    refresh();
  }
  // partial: a damage redraw of part of the frame (orbit-gesture.js). The maps stay as they are
  // then (the new shadows would show inside that rectangle alone); a full frame follows.
  function renderShadow(partial=false){
    const active=physical&&solar.apparent>0;
    if(partial){
      if(dirty||casters||recastPending||transitions.length||(active && trees.version!==treeVersion))refresh();
      return;
    }
    u.envShadowOn.value=active?1:0;
    // The top-down occlusion map covers the cached local region on the high tier only.
    const wantAO=physical&&qualityFlags().ambientOcclusion&&localCorners.length>0&&localRadius<=1280;
    u.envAO.value=wantAO&&aoReady?aoWeight:0;
    // New card crowns (promoted just outside the frame) must cast their own shadows before they
    // pan into view: the near map redraws, or the region map while there is no near map.
    // At rest, caster changes dither in (stage); a moving camera re-renders outright. A gesture
    // that holds the camera still (STILL_MS) counts as at rest: a swap there re-rendered outright
    // and its shadow edges stepped in one frame (7-9k px just after a zoom ended).
    // (Not when the held view also needs a new map window: old and new windows would mix.)
    soft=false;const still=!moving || performance.now()-cameraMoved>STILL_MS && !dirty;
    if(active && trees.version!==treeVersion){treeVersion=trees.version;soft=still;if(u.envNearInfo.value.z>0)nearKey='';else casters=true;}
    if(recastPending && !dirty){recastPending=false;soft=still;dirty=casters=true;}
    else if(dirty)recastPending=false;
    if((dirty||casters) && (active||wantAO)){
      const full=dirty;dirty=false;casters=false;
      // A 1024 px height map (≈0.6 m texels over the local region) is enough for 1–3 m taps.
      // (A soft pass keeps aoReady: the map it replaces is the same region's.)
      if(wantAO && full){const ready=soft && aoReady;occlusion.render(scene,localCorners,1024,ready?stage:undefined);aoReady=true;u.envAO.value=aoWeight;}
      if(active){renderRegion();nearKey='';}
    }
    if(active)renderNear();else{u.envNearInfo.value.z=0;}
    soft=false;
    stepTransitions();
    if(!stagingWarm && active){
      stagingWarm=true;
      setTimeout(()=>(globalThis.requestIdleCallback||setTimeout)(warmStaging,{timeout:3000}),4000);
    }
  }
  // Depth pass shared by both maps. Trees cast through their own alpha-tested pass; the opaque
  // override would turn every leaf card (and every hidden winter card) into a solid square.
  function depthPass(into,camera){
    const bg=scene.background,override=scene.overrideMaterial,previous=renderer.getRenderTarget();
    scene.background=white;scene.overrideMaterial=depth;
    const treeGroup=trees.group;if(treeGroup)treeGroup.visible=false;
    renderer.setRenderTarget(into);renderer.render(scene,camera);
    if(treeGroup)treeGroup.visible=true;
    scene.overrideMaterial=override;
    // Tree materials declare the shadow samplers; with a map bound while drawing into it,
    // WebGL rejects every tree draw as a feedback loop (and trees cast no shadow).
    const far=u.envShadow.value,near=u.envShadowNear.value;
    u.envShadow.value=noShadow;u.envShadowNear.value=noShadow;trees.renderShadow?.(renderer,scene,camera);
    u.envShadow.value=far;u.envShadowNear.value=near;
    renderer.setRenderTarget(previous);scene.background=bg;
  }
  function renderNear(){
    const size=nearSize();
    // The view footprint between 4 m below and 30 m above the focus, in light space.
    let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity;
    for(const v of view){scratch.copy(v).applyMatrix4(shadowCamera.matrixWorldInverse);x0=Math.min(x0,scratch.x);x1=Math.max(x1,scratch.x);y0=Math.min(y0,scratch.y);y1=Math.max(y1,scratch.y);}
    const side=view.length?Math.max(192,Math.SQRT2**Math.ceil(2*Math.log2(1.8*Math.max(x1-x0,y1-y0)))):Infinity;
    // Only while it resolves finer than the region map; it fades in with the zoom (log scale)
    // from 3/4 to 2/5 of the region texel, so leaf self-shadowing on the crowns sharpens
    // gradually instead of switching at one zoom step.
    const ratio=size>0?side/size/u.envShadowTexel.value:1;
    if(ratio>=.75){u.envNearInfo.value.z=0;return;}
    u.envNearInfo.value.w=smooth(Math.log(.75/ratio),0,Math.log(.75/.4));
    // Snapped to eighth windows: with the 1.8× footprint padding the view never reaches the
    // 4 % fade band, whatever the snap.
    const grid=side/8,cx=Math.round((x0+x1)/2/grid)*grid,cy=Math.round((y0+y1)/2/grid)*grid;
    const key=side+'/'+cx+'/'+cy;
    if(key!==nearKey || !nearTarget){
      // Only a re-render of the same window can dither in (a moved window is new content).
      const same=key===lastNearWindow && nearTarget;
      if(!nearTarget){nearTarget=new T.WebGLRenderTarget(size,size,{minFilter:T.NearestFilter,magFilter:T.NearestFilter,generateMipmaps:false});}
      nearKey=lastNearWindow=key;
      nearCamera.position.copy(shadowCamera.position);nearCamera.quaternion.copy(shadowCamera.quaternion);nearCamera.updateMatrixWorld();
      Object.assign(nearCamera,{left:cx-side/2,right:cx+side/2,bottom:cy-side/2,top:cy+side/2,near:shadowCamera.near,far:shadowCamera.far});
      nearCamera.updateProjectionMatrix();
      u.envNearMatrix.value.multiplyMatrices(nearCamera.projectionMatrix,nearCamera.matrixWorldInverse);
      u.envShadowNear.value=noShadow;u.envNearInfo.value.z=0;
      const wasSoft=soft;soft=soft && Boolean(same);
      stage(nearTarget,into=>depthPass(into,nearCamera));soft=wasSoft;
      u.envShadowNear.value=nearTarget.texture;u.envNearInfo.value.x=size;
    }
    u.envNearInfo.value.z=1;
  }
  function renderRegion(){
    shadowDirection.copy(u.envSun.value);
    shadowCamera.position.copy(centre).addScaledVector(u.envSun.value,6200);
    shadowCamera.lookAt(centre);shadowCamera.updateMatrixWorld();
    const box=new T.Box3().setFromPoints((localCorners.length?localCorners:corners).map(v=>v.clone().applyMatrix4(shadowCamera.matrixWorldInverse)));
    // Snapped to the map's own texel grid (the box size only depends on the region radius and the
    // sun), so a region step while panning redraws every shadow edge on the same texels.
    const texel=Math.max(box.max.x-box.min.x,box.max.y-box.min.y,1)*1.01/target.width+4/target.width;
    const left=Math.floor((box.min.x-2)/texel)*texel,bottom=Math.floor((box.min.y-2)/texel)*texel;
    Object.assign(shadowCamera,{left,right:left+texel*target.width,bottom,top:bottom+texel*target.height,near:Math.max(.1,-box.max.z-5),far:-box.min.z+5});
    shadowCamera.updateProjectionMatrix();
    u.envShadowMatrix.value.multiplyMatrices(shadowCamera.projectionMatrix,shadowCamera.matrixWorldInverse);
    u.envShadowTexel.value=(shadowCamera.right-shadowCamera.left)/target.width;
    stage(target,into=>depthPass(into,shadowCamera));
  }
  function clearGrid(){clearTimeout(blendTimer);blend=null;requestGeneration++;pending=false;gridCloud=null;id('env-report').replaceChildren();id('weather-details').hidden=true;}
  function manual(){live=false;apply();save();}
  id('env-date').onchange=e=>{if(validDate(e.target.value))date=e.target.value;manual();};
  id('env-time').onchange=e=>{const t=parseTime(e.target.value);if(t!==null)minutes=t;manual();};
  id('env-slider').oninput=e=>{minutes=Number(e.target.value);manual();};
  id('env-weather').onchange=e=>{
    clearGrid();autoWeather=e.target.value==='auto';
    if(autoWeather){nextPoll=0;followWeather();}else weather=e.target.value;
    apply();save();
  };
  id('env-presets').onchange=e=>{if(e.target.value){date=date.slice(0,4)+'-'+presets[e.target.value];e.target.value='';manual();}};
  id('env-live').onclick=()=>{live=!live;if(live)({date,minutes}=civilNow());apply();save();};
  id('env-noon').onclick=()=>{minutes=events[2];manual();};
  id('env-night').onclick=()=>{minutes=21*60;manual();};
  function showObservation(note=''){
    const report=id('env-report');
    if(!observation){report.textContent=note;return;}
    weather=observation.key;gridCloud=observation.cloud;
    const readings=id('weather-readings');
    readings.replaceChildren(...observation.measurements.flatMap(([label,value,unit])=>{
      const dt=document.createElement('dt'),dd=document.createElement('dd');
      dt.textContent=label;dd.textContent=value+unit;return [dt,dd];
    }));
    id('weather-details').hidden=false;
    const link=document.createElement('a');
    link.href='https://open-meteo.com/en/docs';link.target='_blank';link.rel='noreferrer';link.textContent='Open-Meteo';
    report.replaceChildren(link,' · 校园网格 '+observation.time.replace('T',' ')+' · '+observation.label+' · '+observation.temperature+' °C'+(note?' · '+note:''));
  }
  async function followWeather(){
    if(!autoWeather||!active()||document.hidden||pending||Date.now()<nextPoll)return;
    pending=true;
    const generation=++requestGeneration;
    showObservation(observation?'更新中':'正在读取校园网格天气…');
    try{
      const params=new URLSearchParams({latitude:'40.00',longitude:'116.31',timezone:'Asia/Shanghai',
        wind_speed_unit:'ms',
        current:'temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation'});
      const response=await fetch('https://api.open-meteo.com/v1/forecast?'+params,{signal:AbortSignal.timeout(9000)});
      if(!response.ok)throw Error('weather');
      const {current}=await response.json();
      if(generation!==requestGeneration)return;
      const next=observedWeather(current);
      if(!matchMedia('(prefers-reduced-motion: reduce)').matches &&
          (next.key!==weather||Math.abs(next.cloud-(gridCloud??weatherTypes[weather].cloud))>.03))
        blend={from:u.envWeather.value.clone(),start:performance.now()};
      observation=next;
      try{localStorage.setItem(cacheKey,JSON.stringify(current));}catch{}
      nextPoll=Date.now()+15*60000;
      showObservation();apply();
    }catch{
      if(generation!==requestGeneration)return;
      nextPoll=Date.now()+120000;
      showObservation(observation?'更新失败，显示上次网格数据':'天气暂不可用，显示示意天空。稍后自动重试。');
    }finally{if(generation===requestGeneration)pending=false;}
  }
  id('env-grid').onclick=()=>{clearGrid();autoWeather=true;nextPoll=0;followWeather();apply();save();};
  const button=id('env-button'),panel=id('env-panel');
  function open(v){showGlassPanel(panel,button,v);}
  button.onclick=()=>open(button.getAttribute('aria-expanded')!=='true');
  button.addEventListener('keydown',e=>{if(e.key==='Escape')open(false);});
  id('view').parentElement.addEventListener('pointerdown',e=>{if(!panel.hidden&&!panel.contains(e.target)&&!button.contains(e.target)&&!(persistentMapPanel() && e.target.closest('#orbit-canvas,#pins'))&&!e.target.closest('.zoom,.orientation'))open(false);});
  panel.addEventListener('keydown',e=>{if(e.key==='Escape'){open(false);button.focus();}});
  const tick=()=>{if(!active()||document.hidden)return;followWeather();if(!live)return;const t=civilNow();if(t.date!==date||t.minutes!==minutes){({date,minutes}=t);apply();}};
  setInterval(tick,10000);document.addEventListener('visibilitychange',tick);
  apply();
  return {renderShadow, suspend(){atmosphere.suspend();
    // A hash navigation suspends and resumes at once: the spare staging targets go only when the
    // 3D view stays hidden (等距模式), or every place link would allocate them again.
    clearTimeout(spareTimer);spareTimer=setTimeout(()=>{stagingWarm=false;for(const t of spareStaging.splice(0))t.dispose();},10000);clearTimeout(blendTimer);blend=null;},resume(){clearTimeout(spareTimer);atmosphere.resume();}, invalidate(){dirty=true;lastBright=-1;apply();},
    // Casters changed with the camera at rest (landmarks): re-render, dithering the change in.
    recast(){recastPending=true;lastBright=-1;apply();},
    // Camera manipulation in progress (orbit.js): caster changes then re-render outright.
    motion(on){moving=on;},
    focus(p,camera){
      if(!lastCamera.equals(camera.matrixWorld) || camera.zoom!==lastCameraZoom){lastCamera.copy(camera.matrixWorld);lastCameraZoom=camera.zoom;cameraMoved=performance.now();}
      // Cache a padded light frustum while the user pans. Near views resolve sub-metre roof edges.
      if(skyWash.dataset.tone==='sky'&&solar.apparent<16&&solar.apparent>-9){
        const azimuth=Math.atan2(camera.position.x-p.x,camera.position.z-p.z);
        const side=Math.cos(azimuth)*u.envSun.value.x-Math.sin(azimuth)*u.envSun.value.z;
        const position=Math.round(50+side*64);
        if(position!==glowPosition){glowPosition=position;skyWash.style.setProperty('--sun-side',position+'%');}
      }
      const screenWidth=(camera.right-camera.left)/camera.zoom,screenDepth=(camera.top-camera.bottom)/camera.zoom;
      u.envSpan.value=screenDepth;
      // Corners of the view between 4 m below and 30 m above the focus, for the near shadow map.
      view.length=0;camera.matrixWorld.extractBasis(right,up,forward);forward.negate();
      if(forward.y<-.05)for(const sx of [camera.left,camera.right])for(const sy of [camera.top,camera.bottom])for(const h of [-4,30]){
        const o=scratch.copy(camera.position).addScaledVector(right,sx/camera.zoom).addScaledVector(up,sy/camera.zoom);
        view.push(o.clone().addScaledVector(forward,(p.y+h-o.y)/forward.y));
      }
      const stretch=1/Math.max(.33,(camera.position.y-p.y)/camera.position.distanceTo(p));
      const required=Math.max(screenWidth,screenDepth*stretch)+Math.min(1100,150/Math.max(.07,u.envSun.value.y));
      // The 2560 m region keeps sun shadows through mid zoom: beyond 1280 m the map used to fall
      // back to the whole city, where its texels (metres wide) lost every building shadow, so the
      // shadows switched off at a span of ~900 m and the walls brightened mid-zoom.
      const radius=[320,640,1280,2560].find(r=>r>=required);
      // Ambient occlusion only covers regions up to 1280 m: it fades out with the zoom before
      // that edge instead of switching off there (walls and courtyards brightened in one step),
      // evenly per zoom step (log scale) from 400 m of coverage.
      const fade=Math.min(1,Math.max(0,Math.log(required/400)/Math.log(1280/400)));aoWeight=1-fade*fade*(3-2*fade);
      const x=radius?Math.round(p.x/(radius*.75))*radius*.75:0,z=radius?Math.round(p.z/(radius*.75))*radius*.75:0;
      const key=[radius,x,z].join('/');
      if(key!==shadowRegion){
        shadowRegion=key;dirty=true;aoReady=false;localCorners.length=0;localRadius=radius||0;
        if(radius)for(const dx of [-radius,radius])for(const dz of [-radius,radius])for(const y of [-20,150])localCorners.push(new T.Vector3(x+dx,y,z+dz));
      }
      u.envFocus.value.copy(p);u.envEye.value.copy(direction.subVectors(p,camera.position).normalize());
      const la=39.992-p.z/111034.48,lo=116.304+p.x/85403.82;
      if(Math.max(Math.abs(la-lat),Math.abs(lo-lon))>=.0001){
        lat=la;lon=lo;apply();clearTimeout(settledTimer);
        // Panning across campus shifts the computed sun by microradians; only re-render the
        // shadow map once the direction moved enough to shift a 50 m edge by ~2 cm.
        settledTimer=setTimeout(()=>{
          if(physical&&solar.apparent>0&&shadowDirection.angleTo(u.envSun.value)>.0004){dirty=true;refresh();}
        },180);
      }},
    physical(v){physical=v;u.envPhysical.value=Number(v);dirty=true;apply();},
    write(q){if(!live){q.set('date',date);q.set('time',clockText(minutes));}if(!autoWeather)q.set('weather',weather);if(!autoWeather&&gridCloud!==null)q.set('cloud',gridCloud);},
    restore(q){const wasAutomatic=autoWeather;clearGrid();const cloud=Number(q.get('cloud'));if(q.has('cloud')&&Number.isFinite(cloud)&&cloud>=0&&cloud<=1)gridCloud=cloud;// A lone time= means that time today; a lone date= keeps the current clock time on that day.
      const at=parseTime(q.get('time')),on=validDate(q.get('date'))?q.get('date'):null;live=at===null&&!on;
      ({date,minutes}=civilNow());if(on)date=on;if(at!==null)minutes=at;
      autoWeather=!Object.hasOwn(weatherTypes,q.get('weather'));
      weather=autoWeather?(observation?.key||'clear'):q.get('weather');
      if(autoWeather){gridCloud=observation?.cloud??null;if(!wasAutomatic)nextPoll=0;
        showObservation(observation?'':Date.now()<nextPoll?'天气暂不可用，稍后自动重试。':'正在读取校园网格天气…');followWeather();}
      apply();}
  };
}
