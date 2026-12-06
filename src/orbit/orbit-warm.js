// Shader programs compiled on first use stall the main thread for tens to hundreds of ms, which
// shows as a hitch mid-drag when a landmark or detailed building appears. Objects built after
// launch go through warm(): their programs compile in the background (KHR_parallel_shader_compile)
// and the object is attached once they are ready, a frame or two later instead of a freeze.
let compile=null;

export function setWarmCompiler(fn){compile=fn;}

export function warm(object,attach){
  if(!compile){attach();return;}
  let done=false;
  const finish=()=>{if(!done){done=true;attach();}};
  compile(object).then(finish,finish);
}

// Draw order: three sorts opaque objects by material before depth, so the terrain (created
// first) used to be shaded in full and then covered by buildings. Buildings, landmarks and
// trees draw first instead (renderOrder -1): the ground hidden
// behind them fails the depth test before its expensive shader runs. Same pixels, ~9 % less GPU
// time at mid zoom on a GTX 750 Ti.
export const OCCLUDERS=-1;
// Paving and street meshes draw next (they lie on the terrain), then the terrain (0); the city
// backdrop plane comes last among the opaque layers and fills only what is left.
export const GROUND_COVER=-.5,BACKDROP=2.5;
