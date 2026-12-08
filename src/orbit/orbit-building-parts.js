// Keep the previous level visible until all components of the replacement are ready.
export function buildingParts(models, revision, makeMesh, removeMesh, refresh) {
  let current=null, requested=null, worker=null, timer, staged=[];
  const retryAfter=new Map();
  function release(meshes) { for(const mesh of meshes)removeMesh(mesh); }
  function cancel() {
    clearTimeout(timer);
    worker?.terminate();worker=null;
    release(staged);staged=[];
  }
  function update(index) {
    if(index!==null && Date.now()<(retryAfter.get(index)||0))index=null;
    if(index===requested)return;
    cancel();requested=index;
    if(current){release(current.meshes);current=null;}
    if(index===null)return;
    timer=setTimeout(()=>{
      const row=models[index], parts=row.parts;
      let cursor=0;
      worker=new Worker('orbit-worker.js');
      const fail=()=>{
        retryAfter.set(index,Date.now()+30000);
        cancel();requested=null;refresh();
      };
      function next() {
        const [part,count]=parts[cursor];
        // Smoothed roof planes as on the whole detailed model: without them the parts' stepped
        // roofs shaded by facet and turned lighter the moment the parts took over.
        worker.postMessage({key:index,url:'art/3d/parts/'+row.file+'-'+part+'.bin.gz'+revision,roofs:true,
          groups:[[{index,origin:row.origin,offset:0,count,retint:row.retint}]]});
      }
      worker.onerror=fail;
      worker.onmessage=({data})=>{
        if(data.error){fail();return;}
        if(data.batch){
          const mesh=makeMesh(data.batch);
          mesh.visible=false;staged.push(mesh);
        }
        if(data.done && ++cursor===parts.length){
          current={index,meshes:staged};staged=[];worker.terminate();worker=null;
          for(const mesh of current.meshes)mesh.visible=true;
          refresh();
        }else if(data.done)next();
      };
      next();
    },180);
  }
  return {update, showing:i=>current?.index===i, requested:()=>requested, meshes:()=>current?.meshes||[]};
}
