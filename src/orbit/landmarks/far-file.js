// The far look of every landmark in one file (art/3d/landmarks-far.bin.gz), so the overview shows
// the landmarks themselves from the first frame. Without it each landmark stood in as its catalog
// model (often a generic box: 同方部 was a cream four-storey block until its red-roofed hall was
// built) and changed shape, height and colour on screen seconds after the view had settled.
//
// The file holds what bake() in index.js makes of each module at detail 0: triangles with one flat
// colour and night glow per corner. tools/detail/landmark_looks.mjs writes it;
// tests/landmark-looks.test.mjs fails when a module, its catalog row or the ground under it changed.
//
// Layout: 'PKULMK01', uint32 length of the JSON head, the head (padded to 4 bytes), then per landmark
//   uint16 x/y/z delta planes of its distinct corners (box min + v · step),
//   uint32 corner codes (high-water mark − index), 3 per triangle,
//   uint8 planes r, g, b, glow and season (bake) of the first corner, then the other two corners' differences to it.
// Head: {landmarks:[{id, key, box:[6], step, vertices, triangles}]}.
const MAGIC='PKULMK01';
export const FAR_FILE='art/3d/landmarks-far.bin.gz';

const pad=n=>(n+3)&~3;

// looks: [{id, key, pos (xyz), paint (r, g, b, glow bytes)}], three corners per triangle.
export function encodeLooks(looks){
  const head=[],chunks=[];
  for(const {id,key,pos,paint} of looks){
    const corners=pos.length/3,triangles=corners/3,box=[Infinity,Infinity,Infinity,-Infinity,-Infinity,-Infinity];
    for(let i=0;i<pos.length;i++){const a=i%3;box[a]=Math.min(box[a],pos[i]);box[a+3]=Math.max(box[a+3],pos[i]);}
    if(!corners){head.push({id,key,box:[0,0,0,0,0,0],step:1,vertices:0,triangles:0});continue;}
    const step=Math.max(.001,Math.max(box[3]-box[0],box[4]-box[1],box[5]-box[2])/65535);
    const seen=new Map(),vertex=[],codes=new Uint32Array(corners);
    for(let c=0,high=0;c<corners;c++){
      const q=[0,1,2].map(a=>Math.round((pos[c*3+a]-box[a])/step)),name=q.join();
      let j=seen.get(name);
      if(j===undefined){j=vertex.length;seen.set(name,j);vertex.push(q);}
      codes[c]=high-j;if(j>=high)high=j+1;
    }
    const n=vertex.length,planes=new Uint16Array(3*n);
    for(let a=0;a<3;a++)for(let i=0,last=0;i<n;i++){planes[a*n+i]=vertex[i][a]-last;last=vertex[i][a];}
    const packed=new Uint8Array(12*triangles);
    for(let t=0;t<triangles;t++)for(let k=0;k<4;k++){
      const o=t*12+k,first=paint[o];
      packed[k*triangles+t]=first;
      for(const c of [1,2])packed[(4*c+k)*triangles+t]=paint[o+4*c]-first;
    }
    head.push({id,key,box:box.map(v=>+v.toFixed(4)),step,vertices:n,triangles});
    chunks.push(planes,codes,packed);
  }
  const text=new TextEncoder().encode(JSON.stringify({landmarks:head})),start=12+pad(text.length);
  const out=new Uint8Array(start+chunks.reduce((n,c)=>n+pad(c.byteLength),0)),view=new DataView(out.buffer);
  for(let i=0;i<8;i++)out[i]=MAGIC.charCodeAt(i);
  view.setUint32(8,text.length,true);out.set(text,12);
  let at=start;
  for(const c of chunks){out.set(new Uint8Array(c.buffer,c.byteOffset,c.byteLength),at);at+=pad(c.byteLength);}
  return out;
}

// → Map id → {key, pos:Float32Array, paint:Uint8Array (r, g, b, glow per corner), box:[6]}
export function decodeLooks(buffer){
  const bytes=new Uint8Array(buffer),view=new DataView(buffer);
  if(bytes.length<12 || String.fromCharCode(...bytes.subarray(0,8))!==MAGIC)throw Error('Not a landmark file');
  const length=view.getUint32(8,true),{landmarks}=JSON.parse(new TextDecoder().decode(bytes.subarray(12,12+length)));
  let at=12+pad(length);
  const take=(Type,n)=>{const part=new Type(buffer,at,n);at+=pad(part.byteLength);return part;};
  const looks=new Map();
  for(const {id,key,box,step,vertices:n,triangles} of landmarks){
    const planes=take(Uint16Array,3*n),codes=take(Uint32Array,3*triangles),packed=take(Uint8Array,12*triangles);
    const vertex=new Float32Array(3*n);
    for(let a=0;a<3;a++)for(let i=0,v=0;i<n;i++){v=(v+planes[a*n+i])&65535;vertex[i*3+a]=box[a]+v*step;}
    const pos=new Float32Array(9*triangles),paint=new Uint8Array(12*triangles);
    for(let c=0,high=0;c<3*triangles;c++){
      const j=high-codes[c];if(j>=high)high=j+1;
      pos[c*3]=vertex[j*3];pos[c*3+1]=vertex[j*3+1];pos[c*3+2]=vertex[j*3+2];
    }
    for(let k=0;k<4;k++)for(let t=0;t<triangles;t++){
      const first=packed[k*triangles+t],o=t*12+k;
      paint[o]=first;paint[o+4]=first+packed[(4+k)*triangles+t];paint[o+8]=first+packed[(8+k)*triangles+t];
    }
    looks.set(id,{key,pos,paint,box});
  }
  return looks;
}

export async function loadLooks(blob){
  return decodeLooks(await new Response(blob.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
}
