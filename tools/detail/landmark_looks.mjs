// The landmarks' far looks (art/3d/landmarks-far.bin.gz, see src/orbit/landmarks/far-file.js):
// headless Chromium opens the map with `looks=live`, where every landmark module bakes its own far
// look as before, and this writes them all to one file.
//
//   bunx bun@1.3.9 tools/detail/landmark_looks.mjs [--browser /usr/bin/chromium]
//
// One command: it builds the bundle (the modules as they are now), serves the repository on a free
// port, bakes, writes the file and its revision, and builds again so index.html and the bundle take
// the revision. The same sources and browser give the same bytes. Run it after changing a landmark
// module, its catalog row or the terrain under it: tests/landmark-looks.test.mjs says when.
import {chromium} from 'playwright-core';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {readFile,writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {gzipSync} from 'node:zlib';
import {encodeLooks} from '../../src/orbit/landmarks/far-file.js';

const root=fileURLToPath(new URL('../../',import.meta.url));
const option=(name,fallback)=>{const i=process.argv.indexOf('--'+name);return i>0?process.argv[i+1]:fallback;};
if(typeof Bun==='undefined' || 'bun@'+Bun.version!==JSON.parse(await readFile(root+'package.json','utf8')).packageManager)throw Error('Run with the pinned bun: bunx bun@1.3.9 tools/detail/landmark_looks.mjs');
const publish=()=>execFileSync(process.execPath,['tools/build-ui.mjs'],{cwd:root,stdio:'inherit'});
// The bundle imports the revision, so a first run needs the file to exist.
if(!await Bun.file(root+'art/3d/landmarks-far.json').exists())await writeFile(root+'art/3d/landmarks-far.json','{"revision":"0"}\n');
publish();
const server=Bun.serve({port:0,hostname:'127.0.0.1',async fetch(request){
  const path=decodeURIComponent(new URL(request.url).pathname),file=Bun.file(root+(path==='/'?'index.html':path.slice(1)));
  return path.includes('..') || !await file.exists()?new Response(null,{status:404}):new Response(file);
}});
const base=`http://127.0.0.1:${server.port}/`;
const keys=JSON.parse(execFileSync('node',[root+'tools/checks/landmark-keys.mjs'],{maxBuffer:1e8}).toString());

const browser=await chromium.launch({executablePath:option('browser','/usr/bin/chromium'),headless:true,
  args:['--use-angle=vulkan','--enable-features=Vulkan','--ignore-gpu-blocklist']});
let rows;
try{
  const page=await browser.newPage({viewport:{width:640,height:400}});page.setDefaultTimeout(480000);
  page.on('pageerror',e=>console.error('page:',e.message));
  await page.goto(base+'index.html#at=-900,0,-900&orbit=0,40,120&date=2026-09-23&time=12:00&weather=clear&quality=high&debug=1&looks=live');
  await page.waitForFunction(()=>window.__iso?.landmarks.looks(),null,{polling:1000});
  rows=await page.evaluate(()=>{
    const text=a=>{const b=new Uint8Array(a.buffer,a.byteOffset,a.byteLength);let s='';for(let i=0;i<b.length;i+=32768)s+=String.fromCharCode(...b.subarray(i,i+32768));return btoa(s);};
    return window.__iso.landmarks.looks().map(r=>({id:r.id,pos:text(r.pos),paint:text(r.paint)}));
  });
}finally{await browser.close();server.stop(true);}
const bytes=s=>{const b=Buffer.from(s,'base64');return b.buffer.slice(b.byteOffset,b.byteOffset+b.length);};
const looks=rows.map(r=>({id:r.id,key:keys[r.id],pos:new Float32Array(bytes(r.pos)),paint:new Uint8Array(bytes(r.paint))}));
const missing=Object.keys(keys).filter(id=>!looks.some(l=>l.id===id)).concat(looks.filter(l=>!l.key).map(l=>l.id));
if(missing.length)throw Error('Landmarks without a look or a key: '+missing.join(' '));
const file=gzipSync(encodeLooks(looks),{level:9}),revision=createHash('sha256').update(file).digest('hex').slice(0,16);
await writeFile(root+'art/3d/landmarks-far.bin.gz',file);
await writeFile(root+'art/3d/landmarks-far.json',JSON.stringify({revision})+'\n');
publish();
console.log(looks.length,'landmarks,',looks.reduce((n,l)=>n+l.pos.length/9,0),'triangles,',(file.length/1024).toFixed(0),'KB');
