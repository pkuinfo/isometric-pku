// Canvas command recorder. A landmark paint step (one atlas cell, one facade) can issue tens of
// thousands of canvas calls: 家园's brick fronts are ~36 k fillRects, 80–100 ms in one task even
// when painted a cell per idle slice. record() runs a step against a stand-in context that only
// writes the calls down (a few ms); replay() then issues them on the real context a few thousand
// at a time, so a cell spreads over several idle slices. Same calls, same order, same context:
// the pixels are identical to painting inline.
//
// The stand-in answers what painters read back: properties (with save/restore), the transform
// (getTransform, through a 1×1 mirror canvas that follows every transform call), `canvas`, and
// gradients/patterns (made on the real context; they hold no drawing state). A step that needs
// anything else (getImageData, measureText, isPointInPath…) throws Unrecorded and is painted
// directly instead, which is still correct because every earlier call has been replayed by then
// (none of today's painters needs this; a step that also advances shared state, e.g. a module-level
// random generator, before such a call would see it advanced twice).

const SET=0,CALL=1;
const TRANSFORMS=['save','restore','translate','scale','rotate','transform','setTransform','resetTransform'];
const MAKERS=['createLinearGradient','createRadialGradient','createConicGradient','createPattern'];
const DRAWS=['fillRect','strokeRect','clearRect','beginPath','closePath','moveTo','lineTo','arc','arcTo','ellipse','rect',
  'roundRect','bezierCurveTo','quadraticCurveTo','fill','stroke','clip','fillText','strokeText','drawImage','setLineDash',
  'putImageData'];
const PROPS=['fillStyle','strokeStyle','lineWidth','lineCap','lineJoin','miterLimit','lineDashOffset','font','textAlign',
  'textBaseline','direction','letterSpacing','wordSpacing','fontKerning','globalAlpha','globalCompositeOperation',
  'imageSmoothingEnabled','imageSmoothingQuality','shadowBlur','shadowColor','shadowOffsetX','shadowOffsetY','filter'];

export class Unrecorded extends Error {}

let Recorder=null;
function recorderClass(){
  if(Recorder)return Recorder;
  const proto=globalThis.CanvasRenderingContext2D?.prototype||{};
  Recorder=class{
    constructor(real){
      this.real=real;this.ops=[];this.state={};this.stack=[];this.mirror=null;
    }
    get canvas(){return this.real.canvas;}
    getTransform(){return this.mirror.getTransform();}
  };
  const R=Recorder.prototype;
  for(const name of DRAWS)if(name in proto)R[name]=function(...args){this.ops.push(CALL,name,args);};
  for(const name of TRANSFORMS)if(name in proto)R[name]=function(...args){
    this.ops.push(CALL,name,args);this.mirror[name](...args);
    if(name==='save')this.stack.push({...this.state});
    else if(name==='restore' && this.stack.length)this.state=this.stack.pop();
  };
  for(const name of MAKERS)if(name in proto)R[name]=function(...args){return this.real[name](...args);};
  for(const name of PROPS)if(name in proto)Object.defineProperty(R,name,{
    get(){return name in this.state?this.state[name]:this.real[name];},
    set(value){this.state[name]=value;this.ops.push(SET,name,value);},
  });
  // Anything else on the real context (reads of pixels, text metrics, hit tests…) cannot be deferred.
  for(const name of Object.getOwnPropertyNames(proto))if(!(name in R) && typeof Object.getOwnPropertyDescriptor(proto,name).value==='function')
    R[name]=()=>{throw new Unrecorded(name);};
  return Recorder;
}

let mirror=null;
// Run draw(stand-in, ...args) and return its calls, or null if the step must be painted directly.
export function record(real,draw,args){
  const C=recorderClass();
  if(!mirror){const canvas=document.createElement('canvas');canvas.width=canvas.height=1;mirror=canvas.getContext('2d');}
  mirror.setTransform(real.getTransform());
  const r=new C(real);r.mirror=mirror;
  try{draw(r,...args);}
  catch(error){if(error instanceof Unrecorded)return null;throw error;}
  return r.ops;
}

// Issue recorded calls from ops[from] on; stops once `deadline` (performance.now()) has passed.
// Returns the index to resume from (ops.length when done).
export function replay(real,ops,from,deadline){
  let i=from;
  while(i<ops.length){
    const end=Math.min(ops.length,i+3*512);
    for(;i<end;i+=3){
      if(ops[i]===SET)real[ops[i+1]]=ops[i+2];
      else real[ops[i+1]](...ops[i+2]);
    }
    if(performance.now()>=deadline)break;
  }
  return i;
}
