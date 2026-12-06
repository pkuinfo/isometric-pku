import {shadowGLSL,environmentUniforms} from './orbit-shadow.js';
import {fetchRetry} from './orbit-retry.js';
import * as T from 'three';
import {early,secondary,afterPaint} from './orbit-loading.js';
import {tiledMesh} from './orbit-chunks.js';
import {GROUND_COVER} from './orbit-warm.js';

const folder='art/tsinghua/';
export async function regionJSON(file){
  return fetchRetry(folder+file+'.json',{options:{cache:'no-cache'},fetcher:early});
}

// Pavement follows the first-frame and building-appearance downloads (orbit-loading.js).
export async function loadRegionalStreets(){
  await secondary;
  const [response,lines,directions]=await Promise.all([fetchRetry(folder+'street-mesh.bin.gz',{read:'blob'}),regionJSON('field-lines'),regionJSON('oneway')]);
  const packed=new Int32Array(await new Response(response.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  if(packed.length%7)throw Error('Incomplete regional pavement mesh');
  return {packed,lines,directions};
}

// Render the derived paint mask on the same triangulated ground used by the terrain.
// The groups and meshes exist at once (layer toggles set their visibility); geometry follows the first frame.
export function createRegionalStreets(scene,terrain,request,refresh){
  const group=new T.Group(),chunks=new Map();
  // 240 m pavement chunks; wide views draw them in one call (orbit-chunks.js).
  let tiled=null,wide=false;
  const empty=()=>new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([],3));
  const sports=new T.Mesh(empty(),new T.MeshBasicMaterial({color:0xe0dece,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1}));
  const guide=new T.Mesh(empty(),new T.MeshBasicMaterial({color:0xffebad,side:T.DoubleSide}));
  guide.visible=false;group.add(guide);scene.add(group,sports);
  Promise.all([request,afterPaint()]).then(([data])=>build(data)).catch(error=>console.error('Regional streets',error));
  function build({packed,lines,directions}){
  const surfaceMaterial=new T.ShaderMaterial({uniforms:terrain.thematic,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,
    vertexShader:`attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`${shadowGLSL}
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
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});
  for(let i=0;i<packed.length;i+=7){
    const style=packed[i+6],key=Math.floor(packed[i]/24000)+','+Math.floor(packed[i+1]/24000);
    if(!chunks.has(key))chunks.set(key,{pos:[],kind:[]});
    const dst=chunks.get(key);
    for(let k=0;k<3;k++){
      const x=packed[i+k*2]/100,z=packed[i+k*2+1]/100;
      const lift=style===1?.19:style===2?.11:style===3?.13:.23+(style-4)*.035;
      dst.pos.push(x,terrain.height(x,z)+lift,z);dst.kind.push(style);
    }
  }
  if(chunks.size){
    tiled=tiledMesh(group,surfaceMaterial,[...chunks.values()].map(dst=>({position:dst.pos,roadType:dst.kind})),{position:3,roadType:1});
    tiled.setWide(wide);
    // Paving draws before the terrain it lies on, so early depth skips the terrain shading under it.
    group.traverse(m=>{if(m.isMesh)m.renderOrder=GROUND_COVER;});
  }
  const fieldPositions=[];
  for(const points of lines)for(let i=1;i<points.length;i++){
    const a=points[i-1],b=points[i],len=Math.hypot(b[0]-a[0],b[1]-a[1]);
    if(len<.01)continue;
    const ex=(b[1]-a[1])*.09/len,ez=(a[0]-b[0])*.09/len,steps=Math.ceil(len/3);
    function edge(t,side){
      const x=a[0]+(b[0]-a[0])*t+ex*side,z=a[1]+(b[1]-a[1])*t+ez*side;
      return [x,terrain.height(x,z)+.06,z];
    }
    for(let k=0;k<steps;k++){
      const f=k/steps,t=(k+1)/steps;
      for(const pt of [edge(f,-1),edge(t,-1),edge(t,1),edge(f,-1),edge(t,1),edge(f,1)])fieldPositions.push(...pt);
    }
  }
  sports.geometry.dispose();sports.geometry=new T.BufferGeometry();sports.geometry.setAttribute('position',new T.Float32BufferAttribute(fieldPositions,3));
  const arrows=[];
  for(const [x,z,dx,dz] of directions){
    for(const [u,v] of [[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){
      const px=x+u*dx-v*dz,pz=z+u*dz+v*dx;arrows.push(px,terrain.height(px,pz)+.53,pz);
    }
  }
  guide.geometry.dispose();guide.geometry=new T.BufferGeometry();guide.geometry.setAttribute('position',new T.Float32BufferAttribute(arrows,3));
  refresh();
  }
  return {roads:group,sports,guide,setWide(on){wide=on;tiled?.setWide(on);}};
}
