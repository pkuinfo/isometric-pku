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
      const positions=[],coordinates=[],facing=[];
      for(const row of catalog.models){
        const values=row.signs;
        if(!values)continue;
        for(let i=0;i<values.length;i+=5){
          for(let a=0;a<3;a++)positions.push(row.origin[a]+values[i+a]/64);
          coordinates.push(values[i+3]/(16*atlas.size[0]),values[i+4]/(16*atlas.size[1]));
        }
      }
      // The side a sign reads from, per triangle, from its uv mapping alone: the text runs along
      // +u with its up along the atlas rows, so the reading side is -(dP/du × dP/dv). From the
      // other side the lettering is mirrored (r94): those fragments are dropped, not drawn twice.
      for(let t=0;t<positions.length/9;t++){
        const p=k=>positions.slice(t*9+k*3,t*9+k*3+3),q=k=>coordinates.slice(t*6+k*2,t*6+k*2+2);
        const [p0,p1,p2]=[p(0),p(1),p(2)],[q0,q1,q2]=[q(0),q(1),q(2)];
        const e1=[0,1,2].map(a=>p1[a]-p0[a]),e2=[0,1,2].map(a=>p2[a]-p0[a]);
        const d1=[q1[0]-q0[0],q1[1]-q0[1]],d2=[q2[0]-q0[0],q2[1]-q0[1]],det=d1[0]*d2[1]-d1[1]*d2[0]||1e-12;
        const pu=[0,1,2].map(a=>(e1[a]*d2[1]-e2[a]*d1[1])/det),pv=[0,1,2].map(a=>(e2[a]*d1[0]-e1[a]*d2[0])/det);
        const n=[-(pu[1]*pv[2]-pu[2]*pv[1]),-(pu[2]*pv[0]-pu[0]*pv[2]),-(pu[0]*pv[1]-pu[1]*pv[0])];
        const l=Math.hypot(...n)||1;
        for(let k=0;k<3;k++)facing.push(n[0]/l,n[1]/l,n[2]/l);
      }
      const geometry=new T.BufferGeometry();
      geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));
      geometry.setAttribute('uv',new T.Float32BufferAttribute(coordinates,2));
      geometry.setAttribute('facing',new T.Float32BufferAttribute(facing,3));
      const material=new T.ShaderMaterial({uniforms:{...uniforms,lettering:{value:texture}},
        side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,
        vertexShader:`
          attribute vec3 facing;
          varying vec2 coord; varying vec3 world; varying vec3 side;
          void main(){coord=uv;world=position;side=facing;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
        `,
        fragmentShader:`
          ${shadowGLSL}
          varying vec2 coord; varying vec3 world; varying vec3 side; uniform sampler2D lettering;
          void main(){
            // Seen from behind: the reading side faces away from the camera (orthographic or not).
            vec3 toEye=isOrthographic?vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):cameraPosition-world;
            if(dot(side,toEye)<=0.)discard;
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
