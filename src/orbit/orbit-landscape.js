import {shadowGLSL,environmentUniforms} from './orbit-shadow.js';
import {fetchRetry} from './orbit-retry.js';
import * as T from 'three';

async function compressed(name){
  const blob=await fetchRetry('art/3d/'+name,{read:'blob'});
  return new Response(blob.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
}
export async function addPaths(scene,refresh){
  const raw=new Int32Array(await compressed('paths.bin.gz'));
  const pos=new Float32Array(raw.length/7*9),kind=new Float32Array(raw.length/7*3);
  for(let i=0;i<raw.length/7;i++){
    const k=raw[7*i+6],height=k<=3?-.072+k*.004:-.25+(k-4)*.022;
    for(let j=0;j<3;j++){
      pos[9*i+3*j]=raw[7*i+2*j]/100;pos[9*i+3*j+1]=height;pos[9*i+3*j+2]=raw[7*i+2*j+1]/100;
      kind[3*i+j]=k;
    }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('kind',new T.BufferAttribute(kind,1));
  const mat=new T.ShaderMaterial({side:T.DoubleSide,vertexShader:`
    attribute float kind; varying float k; varying vec2 ground;
    void main(){k=kind;ground=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`
    varying float k;varying vec2 ground;
    float noise(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
    void main(){
      vec3 color;
      float footprint=max(length(dFdx(ground)),length(dFdy(ground)));
      if(k<3.5){
        color=k<1.5?vec3(.46,.47,.43):vec3(.69,.66,.57);
        vec2 bricks=ground/vec2(.72,.38);bricks.x+=.5*mod(floor(bricks.y),2.);
        vec2 edges=min(fract(bricks),1.-fract(bricks));
        float seam=1.-smoothstep(.015,.08,min(edges.x,edges.y));
        if(k>1.5)color-=seam*.075*(1.-smoothstep(.05,.32,footprint));
        color+=(noise(floor(ground*11.))-.5)*.044*(1.-smoothstep(.05,.22,footprint));
      }else{
        color=k<4.5?vec3(.50,.57,.46):k<5.5?vec3(.42,.54,.47):k<6.5?vec3(.34,.50,.46):vec3(.285,.455,.44);
        float wave=sin(ground.y*7.+1.4*sin(ground.x*.59)+.6*sin(ground.y*1.71));
        color+=.038*pow(max(0.,wave),6.)*max(0.,sin(ground.x*1.18+ground.y*.6))*(1.-smoothstep(.1,1.,footprint));
      }
      gl_FragColor=vec4(color,1.);
    }`});
  scene.add(new T.Mesh(g,mat));refresh();
}

export async function treeTemplates(coarse=false){
  const file=coarse?'trees-coarse':'trees';
  const [raw,meta]=await Promise.all([compressed(file+'.bin.gz'),fetchRetry('art/3d/'+file+'.json')]);
  const view=new DataView(raw),templates=new Map();
  const mat=new T.ShaderMaterial({side:T.DoubleSide,uniforms:environmentUniforms,vertexShader:`
    attribute float treeForm;varying float form;attribute vec3 foliage;varying vec3 tint;varying vec3 world;
    void main(){form=treeForm;tint=foliage;vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);world=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,
    fragmentShader:`
    ${shadowGLSL}
    varying float form;varying vec3 tint;varying vec3 world;
    void main(){vec3 n=normalize(cross(dFdx(world),dFdy(world)));
      vec3 ink=tint.g>tint.r*.99?leafColor(tint,form,.5):tint;
      gl_FragColor=vec4(sceneLight(ink,world,n,tint.g>tint.r*.99?1.12:.82,.18,.14),frameAlpha(world.y));}`});
  for(const [name,{offset,count}] of Object.entries(meta)){
    const pos=new Float32Array(count*9),rgb=new Uint8Array(count*9);
    for(let i=0;i<count;i++)for(let j=0;j<3;j++)for(let a=0;a<3;a++){
      pos[9*i+j*3+a]=view.getInt16(offset+i*22+j*6+2*a,true)/64;
      rgb[9*i+j*3+a]=view.getUint8(offset+i*22+18+a);
    }
    const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(pos,3));
    geo.setAttribute('treeForm',new T.InstancedBufferAttribute(new Float32Array(40),1));
    geo.setAttribute('foliage',new T.BufferAttribute(rgb,3,true));
    const mesh=new T.InstancedMesh(geo,mat,40);mesh.layers.enable(2);mesh.count=0;mesh.frustumCulled=false;templates.set(name,mesh);
  }
  return templates;
}
