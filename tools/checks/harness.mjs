// Node harness for the permanent map checks (tests/grounding.test.mjs, tests/signs.test.mjs):
// the published terrain and catalogs placed as orbit.js places them, and every landmark module
// built as the browser builds it, with a canvas stand-in that records the lettering it paints.
// No browser or GPU: three.js builds geometry and materials without a context.
import {registerHooks} from 'node:module';
import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';

const ROOT=new URL('../../',import.meta.url);
const THREE_URL=new URL('vendor/three-0.169.module.js',ROOT).href;
// The browser bundle resolves `three` through the import map and JSON imports (with named
// exports) through the bundler; node needs both spelled out.
registerHooks({
  resolve(specifier,context,next){
    if(specifier==='three')return {url:THREE_URL,shortCircuit:true};
    return next(specifier,{...context,importAttributes:{}});
  },
  load(url,context,next){
    if(!url.endsWith('.json'))return next(url,context);
    const text=fs.readFileSync(new URL(url),'utf8'),data=JSON.parse(text);
    const keys=data && typeof data==='object' && !Array.isArray(data)?Object.keys(data).filter(k=>/^[A-Za-z_$][\w$]*$/.test(k)):[];
    return {format:'module',shortCircuit:true,
      source:`const d=${text};export default d;`+keys.map(k=>`export const ${k}=d[${JSON.stringify(k)}];`).join('')};
  },
});
globalThis.location??={hash:'',search:'',href:'http://localhost/'};

export const T=await import('three');
const {terrainGrid}=await import('../../src/orbit/terrain-grid.js');
const {modelOffset}=await import('../../src/orbit/model-placement.js');
export const landmarks=await import('../../src/orbit/landmarks/index.js');
const {settle}=await import('../../src/orbit/landmarks/lib/settle.js');

export const read=path=>fs.readFileSync(new URL(path,ROOT));
export const readJSON=path=>JSON.parse(read(path));

// Terrain of one campus folder ('art/3d/' or 'art/tsinghua/'), as orbit-geography.js decodes it.
export function terrain(folder){
  const info=readJSON(folder+'geography.json'),bytes=read(folder+'terrain-delta.dat');
  const {height}=terrainGrid(info,bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength));
  return {info,height};
}

// Both campuses with their catalog models placed (orbit.js), and the combined ground function.
export function scene(){
  const pku=terrain('art/3d/'),thu=terrain('art/tsinghua/');
  const [w,n,e,s]=pku.info.bounds;
  const height=(x,z)=>x>=w && z>=n && x<=e && z<=s?pku.height(x,z):thu.height(x,z);
  const regions=[];
  for(const [campus,folder,layer] of [['pku','art/3d/',pku],['thu','art/tsinghua/',thu]]){
    const models=readJSON(folder+'catalog.json').models;
    for(const m of models){
      const offset=modelOffset(m,layer);
      m.origin[1]+=offset;m.bounds[1]+=offset;m.bounds[4]+=offset;
    }
    regions.push({campus,folder,layer,models,lakes:lakes(campus,layer.info)});
  }
  return {height,regions};
}

// Levelled lakes: [{ring list, level}] (local metres), where walls meet the water, not the bed.
function lakes(campus,info){
  const source=campus==='pku'?'data/campus.geojson':'art/tsinghua/campus.geojson';
  const out=[];
  for(const f of readJSON(source).features){
    if(!(f.id in (info.lakeLevels||{})))continue;
    const polys=f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.type==='MultiPolygon'?f.geometry.coordinates:[];
    for(const p of polys)out.push({rings:p.map(r=>r.map(([lon,lat])=>[(lon-116.304)*85403.82,-(lat-39.992)*111034.48])),level:info.lakeLevels[f.id]-info.datum});
  }
  return out;
}
function inside(rings,x,z){
  let c=false;
  for(const r of rings)for(let i=0,j=r.length-1;i<r.length;j=i++){
    const [xi,zi]=r[i],[xj,zj]=r[j];
    if((zi>z)!==(zj>z) && x<(xj-xi)*(z-zi)/(zj-zi)+xi)c=!c;
  }
  return c;
}
// Visible ground at a point of a region: the terrain, or the water surface over a lake bed.
export function surface(region,height){
  return (x,z)=>{
    let y=height(x,z);
    for(const l of region.lakes)if(y<l.level && inside(l.rings,x,z))y=l.level;
    return y;
  };
}

// Wall feet of a placed catalog model: points every metre along the bottom edges of its detail
// mesh's wall triangles (two corners at the base, the third above), and the base height.
export function wallFeet(folder,m){
  const raw=gunzipSync(read(`${folder}models/${m.file}.bin.gz`)),n=Math.floor(raw.length/22);
  const view=new DataView(raw.buffer,raw.byteOffset,raw.byteLength);
  const tris=[];let base=Infinity;
  for(let t=0;t<n;t++){
    const v=[0,1,2].map(k=>[0,1,2].map(a=>m.origin[a]+view.getInt16(t*22+6*k+2*a,true)/64));
    tris.push(v);for(const p of v)base=Math.min(base,p[1]);
  }
  const feet=[];
  for(const v of tris){
    const low=v.filter(p=>Math.abs(p[1]-base)<.05);
    if(low.length!==2 || Math.max(...v.map(p=>p[1]))<base+.3)continue;
    const [a,b]=low,len=Math.hypot(b[0]-a[0],b[2]-a[2]),k=Math.max(2,Math.floor(len)+2);
    for(let i=0;i<k;i++){const t=i/(k-1);feet.push([a[0]+(b[0]-a[0])*t,a[2]+(b[2]-a[2])*t]);}
  }
  return {feet,base};
}

// Canvas stand-in: keeps the transform, records fillText/strokeText in device pixels with the
// canvas directions of the text's +x and +y (as the r94 sign finder did in the browser).
class Context{
  constructor(canvas){this.canvas=canvas;this.m=[1,0,0,1,0,0];this.stack=[];this.font='10px sans-serif';this.textAlign='start';}
  save(){this.stack.push({m:[...this.m],font:this.font,textAlign:this.textAlign});}
  restore(){const s=this.stack.pop();if(s)Object.assign(this,s);}
  transform(a,b,c,d,e,f){const [A,B,C,D,E,F]=this.m;this.m=[A*a+C*b,B*a+D*b,A*c+C*d,B*c+D*d,A*e+C*f+E,B*e+D*f+F];}
  setTransform(a,b,c,d,e,f){if(typeof a==='object' && a){({a,b,c,d,e,f}=a);}this.m=a===undefined?[1,0,0,1,0,0]:[a,b,c,d,e,f];}
  resetTransform(){this.m=[1,0,0,1,0,0];}
  translate(x,y){this.transform(1,0,0,1,x,y);}
  scale(x,y){this.transform(x,0,0,y,0,0);}
  rotate(r){const c=Math.cos(r),s=Math.sin(r);this.transform(c,s,-s,c,0,0);}
  getTransform(){const [a,b,c,d,e,f]=this.m;return {a,b,c,d,e,f,m11:a,m12:b,m21:c,m22:d,m41:e,m42:f,is2D:true,isIdentity:false};}
  measureText(text){const size=parseFloat((String(this.font).match(/([\d.]+)px/)||[])[1]||10);
    return {width:size*String(text).length*.9,actualBoundingBoxAscent:size*.8,actualBoundingBoxDescent:size*.2,fontBoundingBoxAscent:size*.8,fontBoundingBoxDescent:size*.2};}
  fillText(text,x,y){this.text(text,x,y);}
  strokeText(text,x,y){this.text(text,x,y);}
  text(text,x,y){
    const [a,b,c,d,e,f]=this.m,px=a*x+c*y+e,py=b*x+d*y+f;
    const w=this.measureText(text).width*Math.hypot(a,b),al=this.textAlign,sign=Math.sign(a||1);
    const cx=al==='center'?px:(al==='right'||al==='end')?px-w/2*sign:px+w/2*sign;
    const gl=Math.hypot(a,b)||1,gm=Math.hypot(c,d)||1;
    this.canvas.texts.push({text:String(text),x:cx,y:py,gr:[a/gl,b/gl],gd:[c/gm,d/gm]});
  }
  createLinearGradient(){return {addColorStop(){}};}
  createRadialGradient(){return {addColorStop(){}};}
  createConicGradient(){return {addColorStop(){}};}
  createPattern(){return {setTransform(){}};}
  getImageData(x,y,w,h){return {width:w,height:h,data:new Uint8ClampedArray(Math.max(1,w*h)*4)};}
  createImageData(w,h){return {width:w,height:h,data:new Uint8ClampedArray(Math.max(1,w*h)*4)};}
  isPointInPath(){return false;}
}
const NOOP=['fillRect','strokeRect','clearRect','beginPath','closePath','moveTo','lineTo','arc','arcTo','ellipse','rect','roundRect',
  'bezierCurveTo','quadraticCurveTo','fill','stroke','clip','drawImage','setLineDash','putImageData'];
for(const name of NOOP)Context.prototype[name]=function(){};
Context.prototype.getLineDash=()=>[];
export class Canvas{
  constructor(w=1,h=1){this.width=w;this.height=h;this.texts=[];}
  getContext(){return this.ctx??=new Context(this);}
}

// Build one landmark (registry spec) at a detail level, as createLandmarks() does. paint: also run
// its deferred canvas painting (the lettering). Returns the object (world coordinates).
export async function build(spec,regions,height,{detail=2,paint=false,textureSize=2048}={}){
  const T3=T,region=regions.find(r=>r.campus===spec.campus);
  const rows=spec.replaces.map(id=>region.models.find(m=>m.id===id)).filter(Boolean);
  const clipRow=spec.clip && region.models.find(m=>m.id===spec.clip.model);
  if(clipRow && !rows.length)rows.push(clipRow);
  if((spec.replaces.length || spec.clip) && !rows.length)return null;
  const row=rows[0];
  let anchor;
  if(row)anchor={origin:row.origin,bounds:row.bounds,ground:row.bounds[1],
    center:{x:(row.bounds[0]+row.bounds[3])/2,z:(row.bounds[2]+row.bounds[5])/2},
    size:{x:row.bounds[3]-row.bounds[0],y:row.bounds[4]-row.bounds[1],z:row.bounds[5]-row.bounds[2]}};
  else{
    const [x,z]=spec.at,y=region.models.find(m=>m.id===spec.base)?.bounds[1]??height(x,z),r=spec.radius;
    anchor={origin:[x,y,z],bounds:[x-r,y-1,z-r,x+r,y+r*1.5,z+r],ground:y,center:{x,z},size:{x:r*2,y:r*1.5,z:r*2}};
  }
  const module=(await spec.load()).default,paints=[];
  paints.fade={value:new T3.Vector2(0,1)};
  const ctx={THREE:T3,detail,budget:[8000,20000,40000][detail],anchor,ground:height,textureSize,paints,
    material:opts=>landmarks.landmarkMaterial({fade:paints.fade,ground:anchor.ground,...opts}),
    merge:landmarks.mergeParts,dispose:landmarks.disposeObject,
    canvas(w,h,draw){
      const scale=Math.min(1,textureSize/Math.max(w,h));
      const canvas=new Canvas(Math.max(1,Math.round(w*scale)),Math.max(1,Math.round(h*scale)));
      const c=canvas.getContext('2d');c.scale(scale,scale);
      for(const step of [draw].flat())paints.push({c,draw:step,args:[w,h]});
      const texture=new T3.CanvasTexture(canvas);
      texture.flipY=false;texture.wrapS=texture.wrapT=T3.RepeatWrapping;
      return texture;
    }};
  const object=module.build(ctx);
  if(module.footing!==false)object.userData.settled=settle(object,height,anchor.ground);
  object.userData.footing=module.footing!==false;
  object.userData.anchorGround=anchor.ground;
  if(paint)for(const p of paints)p.draw(p.c,...p.args);
  object.updateMatrixWorld(true);
  return object;
}
