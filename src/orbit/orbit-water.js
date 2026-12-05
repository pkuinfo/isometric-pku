import * as T from 'three';
import {environmentUniforms} from './orbit-shadow.js';

// Only recapture the opaque scene when its camera, lighting or geometry changes.
// Between captures one quad shades exposed liquid. Occluding objects have alpha 1.
export function createWaterPass(renderer, tiles, refresh) {
  const scene = new T.Scene(), screenCamera = new T.Camera();
  const frustum = new T.Frustum(), projection = new T.Matrix4();
  const boxes = tiles.map(([x,z]) => new T.Box3(new T.Vector3(x,-12,z),new T.Vector3(x+64,20,z+64)));
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const uniforms = {...environmentUniforms, frame:{value:null}, crop:{value:new T.Vector4()}, waves:{value:0}, seconds:{value:0}, toWorld:{value:new T.Matrix4()}, upUV:{value:new T.Vector2()}};
  const up = new T.Vector4();
  const material = new T.ShaderMaterial({
    uniforms, depthTest:false, depthWrite:false,
    vertexShader:`varying vec2 uvMap;
      void main(){uvMap=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader:`uniform sampler2D frame;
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
      }`
  });
  const quad = new T.Mesh(new T.PlaneGeometry(2,2),material);
  quad.frustumCulled=false;scene.add(quad);
  let timer, raf;
  function stop(){clearTimeout(timer);cancelAnimationFrame(raf);}
  function paint(){
    if(document.hidden||!uniforms.frame.value)return;
    uniforms.seconds.value=performance.now()/1000;
    renderer.render(scene,screenCamera);
    if(uniforms.waves.value>0 && !motion.matches)timer=setTimeout(()=>{raf=requestAnimationFrame(paint);},40);
  }
  function visible(camera){
    camera.updateMatrixWorld();
    frustum.setFromProjectionMatrix(projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
    return boxes.some(box=>frustum.intersectsBox(box));
  }
  function visibility(){stop();if(!document.hidden)refresh();}
  motion.addEventListener('change',visibility);
  document.addEventListener('visibilitychange',visibility);
  return {
    eligible(camera){return !motion.matches&&!document.hidden&&visible(camera);},
    present(camera,frame,waves){
      stop();
      uniforms.frame.value=frame.texture;
      uniforms.crop.value.copy(frame.crop);
      uniforms.waves.value=waves;
      uniforms.toWorld.value.multiplyMatrices(camera.matrixWorld,camera.projectionMatrixInverse);
      // Screen (uv) offset of one metre straight up, for the shore mirror.
      up.set(0,1,0,0).applyMatrix4(camera.matrixWorldInverse).applyMatrix4(camera.projectionMatrix);
      uniforms.upUV.value.set(up.x*.5,up.y*.5);
      paint();
    },
    stop,
    release(){stop();uniforms.frame.value=null;}
  };
}
