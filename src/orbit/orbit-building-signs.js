import * as T from 'three';
import {shadowGLSL} from './orbit-shadow.js';
import {imageTexture} from './orbit-loading.js';
import {warm} from './orbit-warm.js';

// Labels share one draw and keep their registered near-mesh position through LOD changes.
export function buildingSigns(scene,catalog,folder,uniforms,refresh){
  let loading=false, mesh=null, retryAfter=0;
  const bounds=new T.Box3();
  for(const row of catalog.models){
    if(row.signs){
      bounds.expandByPoint(new T.Vector3(...row.bounds.slice(0,3)));
      bounds.expandByPoint(new T.Vector3(...row.bounds.slice(3)));
    }
  }
  return function update(frustum){
    const atlas=catalog.signTexture;
    if(!atlas || mesh || loading || Date.now()<retryAfter || !frustum.intersectsBox(bounds))return;
    loading=true;
    // Decoded off the main thread and attached once its shader is compiled: the signs arrive as
    // the camera closes in, often mid-pan.
    imageTexture(folder+atlas.file+'?v='+catalog.geometryRevision,{priority:'low'}).then(texture=>{
      texture.anisotropy=8;
      const positions=[],coordinates=[];
      for(const row of catalog.models){
        const values=row.signs;
        if(!values)continue;
        for(let i=0;i<values.length;i+=5){
          for(let a=0;a<3;a++)positions.push(row.origin[a]+values[i+a]/64);
          coordinates.push(values[i+3]/(16*atlas.size[0]),values[i+4]/(16*atlas.size[1]));
        }
      }
      const geometry=new T.BufferGeometry();
      geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));
      geometry.setAttribute('uv',new T.Float32BufferAttribute(coordinates,2));
      const material=new T.ShaderMaterial({uniforms:{...uniforms,lettering:{value:texture}},
        side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,
        vertexShader:`
          varying vec2 coord; varying vec3 world;
          void main(){coord=uv;world=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
        `,
        fragmentShader:`
          ${shadowGLSL}
          varying vec2 coord; varying vec3 world; uniform sampler2D lettering;
          void main(){
            vec4 ink=texture2D(lettering,coord);
            if(ink.a<.38)discard;
            vec3 normal=normalize(cross(dFdx(world),dFdy(world)));
            gl_FragColor=vec4(sceneLight(ink.rgb,world,normal,.0,.55,.12),1.);
          }
        `});
      mesh=new T.Mesh(geometry,material);
      warm(mesh,()=>{scene.add(mesh);refresh();});
    },()=>{loading=false;retryAfter=Date.now()+5000;});
  };
}
