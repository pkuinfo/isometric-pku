// One key per landmark for its shipped far look (art/3d/landmarks-far.bin.gz): a hash of what the
// bake is made from, i.e. the detail-0 geometry in place, its colours and uvs and every canvas call
// that paints its textures. tools/detail/landmark_looks.mjs stores the keys in the file and
// tests/landmark-looks.test.mjs compares them, so a module, catalog row or terrain that changed
// without a new bake is named. Run directly, it prints {id: key}.
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {scene,build,landmarks,Canvas} from './harness.mjs';

const text=v=>typeof v==='number'?String(Math.round(v*100)/100):Array.isArray(v)?'['+v.map(text)+']':
  v && typeof v==='object'?(v.stops?'g'+v.stops:v.width!==undefined?v.width+'x'+v.height:'o'):String(v);
let hash=null;
// The harness canvas ignores drawing: here each call is hashed with the state it draws in.
function listen(){
  const proto=Object.getPrototypeOf(new Canvas().getContext('2d'));
  for(const name of ['fillRect','strokeRect','clearRect','beginPath','closePath','moveTo','lineTo','arc','arcTo','ellipse','rect','roundRect',
    'bezierCurveTo','quadraticCurveTo','fill','stroke','clip','drawImage','setLineDash','putImageData','fillText','strokeText']){
    const plain=proto[name];
    proto[name]=function(...args){
      hash?.update([name,...args.map(text),this.m.map(text),...['fillStyle','strokeStyle','lineWidth','globalAlpha','globalCompositeOperation','font'].map(k=>text(this[k]))].join()+';');
      return plain.apply(this,args);
    };
  }
  for(const name of ['createLinearGradient','createRadialGradient','createConicGradient'])proto[name]=(...args)=>{
    const g={stops:name+args.map(text),addColorStop(at,colour){g.stops+='|'+text(at)+colour;}};return g;
  };
}

export async function landmarkKeys({regions,height}=scene()){
  listen();
  const keys={};
  for(const spec of landmarks.REGISTRY){
    if(!spec.load)continue;
    hash=createHash('sha256');
    const object=await build(spec,regions,height,{detail:0,paint:true});
    if(!object)continue;
    hash.update(text(spec.floodlit||0)+text(spec.floodReach||0));
    object.traverse(mesh=>{
      if(!mesh.isMesh)return;
      const u=mesh.material.uniforms||{},m=mesh.matrixWorld.elements,g=mesh.geometry,p=g.attributes.position;
      const t=u.tintColor?.value,out=[t?[t.x,t.y,t.z].map(text):'',text(u.glow?.value??0),Object.keys(mesh.material.defines||{}).join('+'),u.map?.value?1:0,g.index?Array.from(g.index.array).join():''];
      for(let i=0;i<p.count;i++){
        const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
        for(let k=0;k<3;k++)out.push(Math.round((m[k]*x+m[k+4]*y+m[k+8]*z+m[k+12])*50));
      }
      for(const name of ['color','uv'])if(g.attributes[name])for(const v of g.attributes[name].array)out.push(Math.round(v*200));
      hash.update(out.join());
    });
    keys[spec.id]=hash.digest('hex').slice(0,12);hash=null;
  }
  return keys;
}

if(process.argv[1]===fileURLToPath(import.meta.url))console.log(JSON.stringify(await landmarkKeys()));
