// Apply the same per-instance registrations as the upstream browser before flattening the mesh.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const scope = vm.createContext({YY:{}, Float32Array, atob});
for (const file of ['data','math','geometry','models','footprints','architecture-adapter','architecture-v30',
                    'hall45-entry','central-landmarks','hall-stage-roof','hall-court-roof']) {
  const source = fs.readFileSync(path.join(process.argv[2], 'app/src',file+'.js'),'utf8');
  vm.runInContext(source,scope,{filename:file});
}
const {HallStageRoof,HallCourtRoof} = scope.YY;
const batches=JSON.parse(fs.readFileSync(0,'utf8'));
for(const batch of batches){
  for(const row of batch.rows){
    const data=Float32Array.from(row);
    HallStageRoof.fitFrame(batch.key,data,0);
    if(HallCourtRoof.shared.has(batch.key))HallCourtRoof.fitRow(batch.key,data,0);
    for(let k=0;k<data.length;k++)row[k]=data[k];
  }
}
process.stdout.write(JSON.stringify(batches.map(b=>b.rows)));
