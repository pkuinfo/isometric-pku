// Expand compact face records off the rendering thread. All buffers are transferred.
async function unpack(task) {
  let stream;
  if (task.compressed) {
    stream=task.compressed.stream();
  } else {
    const response=await fetch(task.url);
    if(!response.ok) throw Error('HTTP '+response.status);
    stream=response.body;
  }
  const data=new DataView(await new Response(stream.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  return firstFrame(data)||{data:planar(data)};
}
// The first-frame overview (tools/detail/first_frame.py): 'PKUFRS01', uint32 model count m, m uint32
// triangle counts in catalog order, then an overview payload. Its rows replace the catalog's.
function firstFrame(data){
  if(data.byteLength<12 || String.fromCharCode(...new Uint8Array(data.buffer,data.byteOffset,8))!=='PKUFRS01')return null;
  const m=data.getUint32(8,true),counts=new Uint32Array(m),offsets=new Uint32Array(m);
  for(let i=0,offset=0;i<m;i++){counts[i]=data.getUint32(12+4*i,true);offsets[i]=offset;offset+=counts[i]*22;}
  return {counts,offsets,data:planar(new DataView(data.buffer,data.byteOffset+12+4*m,data.byteLength-12-4*m))};
}
// The overview can also ship indexed (tools/detail/overview_pack.py to_indexed): 'PKUIDX01',
// uint32 triangles n, vertices v, escapes e; int16 x/y/z delta planes of the vertices; 3n uint16
// corner codes (high-water mark − index, 65535 = next uint32 escape); e escapes; four tint planes.
// It expands here to the planar layout below.
function planar(data){
  if(data.byteLength<20 || String.fromCharCode(...new Uint8Array(data.buffer,data.byteOffset,8))!=='PKUIDX01')return data;
  const n=data.getUint32(8,true),v=data.getUint32(12,true),e=data.getUint32(16,true),base=data.byteOffset;
  const deltas=new Int16Array(data.buffer.slice(base+20,base+20+6*v)),codes=new Uint16Array(data.buffer.slice(base+20+6*v,base+20+6*v+6*n));
  const escapes=new Uint32Array(data.buffer.slice(base+20+6*v+6*n,base+20+6*v+6*n+4*e));
  const tints=new Uint8Array(data.buffer,base+20+6*v+6*n+4*e,4*n);
  if(tints.byteOffset+4*n>base+data.byteLength)throw Error('Incomplete mesh');
  const vertex=new Int16Array(3*v);
  for(let a=0;a<3;a++){let c=0;for(let i=0;i<v;i++){c=(c+deltas[a*v+i])<<16>>16;vertex[i*3+a]=c;}}
  const out=new Uint8Array(12+22*n),head=new DataView(out.buffer),coords=new Int16Array(out.buffer,12,9*n);
  out.set([80,75,85,80,76,78,48,49]);head.setUint32(8,n,true);   // 'PKUPLN01'
  for(let i=0,high=0,k=0;i<3*n;i++){
    const j=codes[i]===65535?escapes[k++]:high-codes[i];
    if(j>=high)high=j+1;
    const t=Math.floor(i/3),corner=i%3;
    for(let a=0;a<3;a++)coords[(3*corner+a)*n+t]=vertex[j*3+a];
  }
  out.set(tints,12+18*n);
  return new DataView(out.buffer);
}
// The overviews ship as planes (tools/detail/overview_pack.py): 'PKUPLN01', uint32 triangle count n,
// nine int16 coordinate planes, four tint planes. Everything else is 22-byte records. Row offsets
// always count bytes of the record layout.
function layout(data) {
  const planar=data.byteLength%22===12 && data.byteLength>=12 &&
    String.fromCharCode(...new Uint8Array(data.buffer,data.byteOffset,8))==='PKUPLN01';
  const n=planar?data.getUint32(8,true):data.byteLength/22;
  if(planar && data.byteLength!==12+22*n) throw Error('Incomplete mesh');
  return {planar,n};
}
function geometry(data,rows) {
  const vertices=rows.reduce((n,row)=>n+row.count*3,0);
  const position=new Float32Array(vertices*3), tint=new Uint8Array(vertices*4), owner=new Uint16Array(vertices);
  const {planar,n}=layout(data);
  let vertex=0;
  for(const {index,origin,offset,count,retint} of rows) {
    if(offset+count*22>n*22) throw Error('Incomplete mesh');
    // Catalog colour corrections for this model: {'rrggbb':'rrggbb'} on the voxel tint (material kept).
    const swap=retint&&new Map(Object.entries(retint).map(([a,b])=>[parseInt(a,16),parseInt(b,16)]));
    for(let i=0;i<count;i++) {
      const face=offset+i*22, record=face/22;
      for(let k=0;k<3;k++,vertex++) {
        for(let a=0;a<3;a++) position[vertex*3+a]=origin[a]+(planar?data.getInt16(12+((3*k+a)*n+record)*2,true):data.getInt16(face+6*k+2*a,true))/64;
        for(let a=0;a<4;a++) tint[vertex*4+a]=data.getUint8(planar?12+18*n+a*n+record:face+18+a);
        if(swap){
          const c=swap.get(tint[vertex*4]<<16|tint[vertex*4+1]<<8|tint[vertex*4+2]);
          if(c!==undefined){tint[vertex*4]=c>>16;tint[vertex*4+1]=c>>8&255;tint[vertex*4+2]=c&255;}
        }
        owner[vertex]=index;
      }
    }
  }
  return {position,tint,owner};
}
// The overview LOD of several roofs keeps the gables of decimated dormers and roof sections as
// free-standing fins: zero-thickness vertical triangles (one per winding), 1–15 m² each, whose
// apex stands at the ridge and touches no other surface. They read as white spikes. Such a fin
// in the upper 40 % of its model collapses to a point (≈ 3.5k of 642k overview triangles);
// lower or shorter (< 2.5 m) thin parts such as railings stay.
function dropFins(position,first,count,lo,hi){
  const p=position,floor=lo+.6*(hi-lo),vertical=new Uint8Array(count);
  let any=false;
  for(let t=0;t<count;t++){
    const a=(first+t*3)*3,b=a+3,c=a+6;
    const ux=p[b]-p[a],uy=p[b+1]-p[a+1],uz=p[b+2]-p[a+2],vx=p[c]-p[a],vy=p[c+1]-p[a+1],vz=p[c+2]-p[a+2];
    const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,area2=Math.sqrt(nx*nx+ny*ny+nz*nz);
    if(!(area2>1e-6) || Math.abs(ny)>.2*area2)continue;
    vertical[t]=1;
    const top=Math.max(p[a+1],p[b+1],p[c+1]);
    if(area2>1.6 && area2<30 && top>floor && top-Math.min(p[a+1],p[b+1],p[c+1])>2.5){vertical[t]=2;any=true;}
  }
  if(!any)return;
  // Corners are compared by exact position: each one gets the index of the first corner at the
  // same float32 xyz (hash on the bit patterns, ±0 equal), so shapes and lookups are numbers, not
  // strings (string keys cost ~1.5 s of the PKU overview decode).
  const n=count*3,bits=new Uint32Array(p.buffer,p.byteOffset,p.length),id=new Int32Array(n);
  let size=1;while(size<n*2)size<<=1;
  const table=new Int32Array(size).fill(-1),mask=size-1;
  const word=k=>{const b=bits[k];return b===0x80000000?0:b;};
  for(let i=0;i<n;i++){
    const k=(first+i)*3,x=word(k),y=word(k+1),z=word(k+2);
    let h=(Math.imul(x,73856093)^Math.imul(y,19349663)^Math.imul(z,83492791))&mask;
    for(;;h=(h+1)&mask){
      const j=table[h];
      if(j<0){table[h]=i;id[i]=i;break;}
      const q=(first+j)*3;
      if(word(q)===x && word(q+1)===y && word(q+2)===z){id[i]=j;break;}
    }
  }
  // Zero thickness: the same three corners occur twice among the vertical triangles.
  const shape=t=>{
    let a=id[t*3],b=id[t*3+1],c=id[t*3+2],s;
    if(a>b){s=a;a=b;b=s;}if(b>c){s=b;b=c;c=s;}if(a>b){s=a;a=b;b=s;}
    return (a*n+b)*n+c;   // < 2^53 while n < 208k corners (one model's overview)
  };
  const seen=new Map();
  for(let t=0;t<count;t++)if(vertical[t]){const s=shape(t);seen.set(s,(seen.get(s)||0)+1);}
  const solid=new Uint8Array(n);
  for(let t=0;t<count;t++)if(!vertical[t] || seen.get(shape(t))<2)for(let k=0;k<3;k++)solid[id[t*3+k]]=1;
  for(let t=0;t<count;t++){
    if(vertical[t]!==2 || seen.get(shape(t))<2)continue;
    const v=first+t*3;let apex=0;
    for(let k=1;k<3;k++)if(p[(v+k)*3+1]>p[(v+apex)*3+1])apex=k;
    if(solid[id[t*3+apex]])continue;
    for(let k=1;k<3;k++)p.copyWithin((v+k)*3,v*3,v*3+3);
  }
}
// Tiled roofs (materials 4-6) of the 10 cm voxel models are staircases: per-facet normals
// alternate between tread and riser, so the shader's flat normal shades them as sawtooth bands
// and flips the tile projection every step. Summing area-weighted facet normals over ~2 m
// recovers the roof plane (tread area : riser area = 1 : tan(pitch)). Winding in the source
// meshes is not consistent: treads and slopes are turned upward, risers follow the downhill
// direction of the treads around them. Other vertices get 0 (the shader keeps the facet normal).
// Dense cell grid (≤ 4 M cells, coarser cells for huge batches): ~10 ms per 100k triangles.
function roofNormals({position,tint}){
  const vertices=position.length/3,out=new Int8Array(vertices*4);
  let lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity],roofs=0;
  for(let t=0;t<vertices;t+=3){
    const sw=tint[t*4+3];if(sw<4||sw>6)continue;
    roofs++;
    for(let v=t;v<t+3;v++)for(let a=0;a<3;a++){const c=position[v*3+a];if(c<lo[a])lo[a]=c;if(c>hi[a])hi[a]=c;}
  }
  if(!roofs)return out;
  let cell=.7;
  const volume=(hi[0]-lo[0]+3)*(hi[1]-lo[1]+3)*(hi[2]-lo[2]+3);
  cell=Math.max(cell,Math.cbrt(volume/4e6));
  // One empty cell of margin on every side so neighbour offsets never wrap.
  const X=Math.ceil((hi[0]-lo[0])/cell)+3,Y=Math.ceil((hi[1]-lo[1])/cell)+3,Z=Math.ceil((hi[2]-lo[2])/cell)+3;
  const N=X*Y*Z,sum=new Float32Array(N*3),moments=new Float64Array(N*6),paint=new Float32Array(N*4);
  const index=(x,y,z)=>((Math.floor((x-lo[0])/cell)+1)*Y+Math.floor((y-lo[1])/cell)+1)*Z+Math.floor((z-lo[2])/cell)+1;
  const offsets=new Int32Array(27);
  for(let di=-1,o=0;di<=1;di++)for(let dj=-1;dj<=1;dj++)for(let dk=-1;dk<=1;dk++)offsets[o++]=((di*Y+dj)*Z+dk)*3;
  const risers=[];
  for(let t=0;t<vertices;t+=3){
    const sw=tint[t*4+3];if(sw<4||sw>6)continue;
    const p=position,a=t*3,b=a+3,c=a+6;
    const ux=p[b]-p[a],uy=p[b+1]-p[a+1],uz=p[b+2]-p[a+2],vx=p[c]-p[a],vy=p[c+1]-p[a+1],vz=p[c+2]-p[a+2];
    let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;   // length = 2 × area
    const len=Math.sqrt(nx*nx+ny*ny+nz*nz);if(len<1e-9)continue;
    const cx=(p[a]+p[b]+p[c])/3-lo[0],cy=(p[a+1]+p[b+1]+p[c+1])/3-lo[1],cz=(p[a+2]+p[b+2]+p[c+2])/3-lo[2];
    const k=index(cx+lo[0],cy+lo[1],cz+lo[2])*3;
    const q=k/3*4;
    for(let i=0;i<3;i++)paint[q+i]+=len*(tint[t*4+i]+tint[t*4+4+i]+tint[t*4+8+i]);
    paint[q+3]+=len*3;
    if(Math.abs(ny)<.1*len){risers.push(k,nx,nz,cx,cy,cz);continue;}
    if(ny<0){nx=-nx;ny=-ny;nz=-nz;}
    sum[k]+=nx;sum[k+1]+=ny;sum[k+2]+=nz;
    // Area moments of the treads and slopes: which way the roof falls around a riser.
    const m=k*2;moments[m]+=len;moments[m+1]+=len*cx;moments[m+2]+=len*cy;moments[m+3]+=len*cz;moments[m+4]+=len*cy*cx;moments[m+5]+=len*cy*cz;
  }
  // A riser faces downhill: height of the surrounding treads falls along its normal.
  const gathered=new Map();
  for(let r=0;r<risers.length;r+=6){
    const k=risers[r],hx=risers[r+1],hz=risers[r+2],xc=risers[r+3],yc=risers[r+4],zc=risers[r+5];
    let g=gathered.get(k);
    if(!g){
      g=new Float64Array(6);gathered.set(k,g);
      for(let o=0;o<27;o++){const m=(k+offsets[o])*2;for(let i=0;i<6;i++)g[i]+=moments[m+i];}
    }
    const w=g[0],wx=g[1],wy=g[2],wz=g[3],wyx=g[4],wyz=g[5];
    // Σ w (y-yc)((x-xc)hx+(z-zc)hz), expanded over the stored moments.
    const fall=hx*(wyx-xc*wy-yc*wx+xc*yc*w)+hz*(wyz-zc*wy-yc*wz+zc*yc*w);
    if(fall>0){sum[k]-=hx;sum[k+2]-=hz;}else if(fall<0){sum[k]+=hx;sum[k+2]+=hz;}
  }
  // Pass 1: unit 3×3×3 average of every cell near a roof. Pass 2 sums only neighbours whose
  // average agrees with this cell's, so ridges and hips stay creased instead of rounding over.
  const occupied=new Uint8Array(N),average=new Float32Array(N*3),smooth=new Float32Array(N*3),colour=new Float32Array(N*4);
  for(let q=0;q<N;q++)if(sum[q*3]||sum[q*3+1]||sum[q*3+2])for(let o=0;o<27;o++)occupied[q+offsets[o]/3]=1;
  for(let q=0;q<N;q++){
    if(!occupied[q])continue;
    let x=0,y=0,z=0;
    for(let o=0;o<27;o++){const r=q*3+offsets[o];x+=sum[r];y+=sum[r+1];z+=sum[r+2];}
    const l=Math.sqrt(x*x+y*y+z*z);if(l>0){average[q*3]=x/l;average[q*3+1]=y/l;average[q*3+2]=z/l;}
  }
  for(let q=0;q<N;q++){
    if(!occupied[q])continue;
    const ax=average[q*3],ay=average[q*3+1],az=average[q*3+2];
    let x=0,y=0,z=0;
    for(let o=0;o<27;o++){
      const r=q*3+offsets[o];
      if(average[r]*ax+average[r+1]*ay+average[r+2]*az>.9){
        x+=sum[r];y+=sum[r+1];z+=sum[r+2];
        const c=r/3*4;for(let i=0;i<4;i++)colour[q*4+i]+=paint[c+i];
      }
    }
    const l=Math.sqrt(x*x+y*y+z*z);
    if(l>0){smooth[q*3]=x/l;smooth[q*3+1]=y/l;smooth[q*3+2]=z/l;}
    else{smooth[q*3]=ax;smooth[q*3+1]=ay;smooth[q*3+2]=az;}
  }
  const corners=new Int32Array(8);
  for(let c=0;c<8;c++)corners[c]=(((c&1)*Y+(c>>1&1))*Z+(c>>2&1))*3;
  for(let t=0;t<vertices;t+=3){
    const sw=tint[t*4+3];if(sw<4||sw>6)continue;
    for(let v=t;v<t+3;v++){
      // Trilinear blend of the eight surrounding cell centres: no seams at cell borders.
      const gx=(position[v*3]-lo[0])/cell-.5,gy=(position[v*3+1]-lo[1])/cell-.5,gz=(position[v*3+2]-lo[2])/cell-.5;
      const ix=Math.floor(gx),iy=Math.floor(gy),iz=Math.floor(gz),fx=gx-ix,fy=gy-iy,fz=gz-iz;
      const base=(((ix+1)*Y+iy+1)*Z+iz+1)*3;
      let x=0,y=0,z=0,cr=0,cg=0,cb=0,cw=0;
      for(let c=0;c<8;c++){
        const r=base+corners[c],w=(c&1?fx:1-fx)*(c&2?fy:1-fy)*(c&4?fz:1-fz);
        x+=smooth[r]*w;y+=smooth[r+1]*w;z+=smooth[r+2]*w;
        const q=r/3*4,a=colour[q+3];
        if(a>0){cr+=colour[q]/a*w;cg+=colour[q+1]/a*w;cb+=colour[q+2]/a*w;cw+=w;}
      }
      // Tile courses baked into the voxel colours alias into stripes; the material atlas draws
      // the courses instead, so roof vertices take the neighbourhood's mean colour.
      if(cw>0){tint[v*4]=Math.round(cr/cw);tint[v*4+1]=Math.round(cg/cw);tint[v*4+2]=Math.round(cb/cw);}
      const len=Math.sqrt(x*x+y*y+z*z);
      if(len<1e-6)continue;
      out[v*4]=Math.round(x/len*127);out[v*4+1]=Math.round(y/len*127);out[v*4+2]=Math.round(z/len*127);out[v*4+3]=127;
    }
  }
  return out;
}
// Window glass of the voxel models is a mosaic: the PKU-3D texture sampled into ~0.3 m cells of
// unrelated greys (5–9 of 16 levels in one pane), so close up every window reads as a blotchy
// grid of squares. Each pane (a connected patch of grey glass) takes one tone instead: its own
// area-weighted mean, pulled halfway to the building's mean glass, so panes stay clean
// rectangles with a little variation between them (patches over 40 m², glazed bands and
// dark plinths, keep their own mean). Glass here = vertical, near-neutral and
// darker than the building's dominant wall colour; frames and reveals keep their paint.
function glazing({position:p,tint}){
  const count=tint.length/12;if(count<8)return;
  const lum=new Float32Array(count),area=new Float32Array(count),hist=new Float32Array(64);
  let vertical=0;
  for(let t=0;t<count;t++){
    const a=t*9,ux=p[a+3]-p[a],uy=p[a+4]-p[a+1],uz=p[a+5]-p[a+2],vx=p[a+6]-p[a],vy=p[a+7]-p[a+1],vz=p[a+8]-p[a+2];
    const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,len=Math.sqrt(nx*nx+ny*ny+nz*nz);
    const sw=tint[t*12+3];
    if(!(len>1e-6) || Math.abs(ny)>.3*len || (sw>=4&&sw<=6) || sw===14)continue;
    const r=tint[t*12],g=tint[t*12+1],b=tint[t*12+2];
    area[t]=len*.5;lum[t]=.3*r+.59*g+.11*b;vertical+=area[t];
    hist[Math.min(63,lum[t]>>2)]+=area[t];
  }
  if(!vertical)return;
  let mode=0;for(let i=1;i<64;i++)if(hist[i]>hist[mode])mode=i;
  const wall=mode*4+2;
  // Wall chroma: mean over the dominant luminance bin. Glass must be greyer than the wall.
  let wc=0,wa=0;
  for(let t=0;t<count;t++)if(area[t]&&Math.abs(lum[t]-wall)<4){const o=t*12;wc+=area[t]*(Math.max(tint[o],tint[o+1],tint[o+2])-Math.min(tint[o],tint[o+1],tint[o+2]));wa+=area[t];}
  wc/=wa||1;
  const limit=Math.max(18,Math.min(.6*wc,24));
  const glass=new Uint8Array(count);let glassArea=0;
  for(let t=0;t<count;t++){
    if(!area[t]||lum[t]>.8*wall||wall-lum[t]<24)continue;
    const o=t*12,chroma=Math.max(tint[o],tint[o+1],tint[o+2])-Math.min(tint[o],tint[o+1],tint[o+2]);
    if(chroma>limit)continue;
    glass[t]=1;glassArea+=area[t];
  }
  if(!glassArea || glassArea>.45*vertical)return;
  // Panes: union-find over shared corners (on the 1/64 m grid of the packed coordinates).
  const parent=new Int32Array(count).map((_,i)=>i);
  const find=i=>{while(parent[i]!==i){parent[i]=parent[parent[i]];i=parent[i];}return i;};
  const corner=new Map();
  for(let t=0;t<count;t++){
    if(!glass[t])continue;
    for(let k=0;k<3;k++){
      const a=t*9+k*3,key=((Math.round(p[a]*64)+131072)*16384+Math.round(p[a+1]*64)+8192)*262144+Math.round(p[a+2]*64)+131072;
      const s=corner.get(key);
      if(s===undefined)corner.set(key,t);else{const x=find(s),y=find(t);if(x!==y)parent[x]=y;}
    }
  }
  const sum=new Map();let gr=0,gg=0,gb=0;
  for(let t=0;t<count;t++){
    if(!glass[t])continue;
    const o=t*12,w=area[t],r=find(t);let s=sum.get(r);if(!s)sum.set(r,s=[0,0,0,0]);
    s[0]+=w*tint[o];s[1]+=w*tint[o+1];s[2]+=w*tint[o+2];s[3]+=w;
    gr+=w*tint[o];gg+=w*tint[o+1];gb+=w*tint[o+2];
  }
  gr/=glassArea;gg/=glassArea;gb/=glassArea;
  let changed=0;
  for(let t=0;t<count;t++){
    if(!glass[t])continue;
    const s=sum.get(find(t)),o=t*12,pull=s[3]>40?0:.5;
    const c=[s[0]/s[3]*(1-pull)+gr*pull,s[1]/s[3]*(1-pull)+gg*pull,s[2]/s[3]*(1-pull)+gb*pull].map(Math.round);
    for(let k=0;k<3;k++){tint[o+k*4]=c[0];tint[o+k*4+1]=c[1];tint[o+k*4+2]=c[2];}
    changed++;
  }
  return changed;
}
// Detailed models arrive as triangle soup: every corner its own vertex, though neighbouring voxel
// faces share ~3 in 4 of them (same position, paint, owner and roof normal). Identical vertices
// shade identically, so they are merged and the triangles index them (same order, same corners):
// the GPU runs the vertex shader ~4× less often and keeps the buffers ~3× smaller, same pixels.
function indexVertices(batch){
  const names=['position','tint','owner','roof'].filter(name=>batch[name]);
  const n=batch.position.length/3,bytes=names.map(name=>{const a=batch[name];return [new Uint8Array(a.buffer,a.byteOffset,a.byteLength),a.byteLength/n];});
  let size=1;while(size<n*2)size<<=1;
  const table=new Int32Array(size).fill(-1),index=new Uint32Array(n),first=new Int32Array(n);
  let unique=0;
  for(let i=0;i<n;i++){
    let h=2166136261;
    for(const [b,w] of bytes)for(let k=i*w,end=k+w;k<end;k++)h=Math.imul(h^b[k],16777619);
    let slot=(h>>>0)&(size-1),found=-1;
    while(table[slot]>=0){
      const j=first[table[slot]];let same=true;
      for(const [b,w] of bytes){for(let k=0;k<w;k++)if(b[i*w+k]!==b[j*w+k]){same=false;break;}if(!same)break;}
      if(same){found=table[slot];break;}
      slot=(slot+1)&(size-1);
    }
    if(found<0){found=unique++;table[slot]=found;first[found]=i;}
    index[i]=found;
  }
  for(const name of names){
    const a=batch[name],w=a.length/n,out=new a.constructor(unique*w);
    for(let u=0;u<unique;u++)for(let k=0;k<w;k++)out[u*w+k]=a[first[u]*w+k];
    batch[name]=out;
  }
  batch.index=index;
}
// Mid-detail models (tools/detail/mid_simplify.mjs, format at its pack()): final indexed vertices.
function midMesh(data,{index:owner,origin}){
  if(data.byteLength<16 || String.fromCharCode(...new Uint8Array(data.buffer,data.byteOffset,8))!=='PKUMID01')return null;
  const n=data.getUint32(8,true),v=data.getUint32(12,true),wide=v>65535?4:2,codes=16+6*v,planes=codes+3*wide*n;
  if(data.byteLength!==planes+7*v)throw Error('Incomplete mesh');
  const position=new Float32Array(v*3),tint=new Uint8Array(v*4),roof=new Int8Array(v*4),index=new Uint32Array(n*3);
  for(let a=0;a<3;a++)for(let i=0,c=0;i<v;i++){c=(c+data.getInt16(16+2*(a*v+i),true))<<16>>16;position[i*3+a]=origin[a]+c/64;}
  for(let i=0,high=0;i<3*n;i++){const j=high-(wide===4?data.getUint32(codes+4*i,true):data.getUint16(codes+2*i,true));if(j>=high)high=j+1;index[i]=j;}
  for(let a=0;a<4;a++)for(let i=0,c=0;i<v;i++)tint[i*4+a]=c=c+data.getUint8(planes+a*v+i)&255;
  for(let a=0;a<3;a++)for(let i=0,c=0;i<v;i++){c=(c+data.getUint8(planes+(4+a)*v+i))<<24>>24;roof[i*4+a]=c;}
  // Length 127: a tiled roof's plane; 64: the surface a turned face stands for (shaded, not tiled).
  for(let i=0;i<v;i++){const l=Math.hypot(roof[i*4],roof[i*4+1],roof[i*4+2]);roof[i*4+3]=l>96?127:l>0?40:0;}
  return {position,tint,owner:new Uint16Array(v).fill(owner),roof,index};
}
self.onmessage=async ({data:task})=>{
  try {
    const {data:buffer,counts,offsets}=await unpack(task);
    if(counts)task.groups=task.groups.map(rows=>rows.map(row=>({...row,count:counts[row.index],offset:offsets[row.index]})));
    if(task.merged) {
      // One set of buffers for every group; each group is a contiguous vertex range.
      const ranges=[];let start=0;
      for(const rows of task.groups){const count=rows.reduce((n,row)=>n+row.count*3,0);ranges.push([start,count]);start+=count;}
      const batch=geometry(buffer,task.groups.flat());
      let first=0;
      for(const row of task.groups.flat()){
        if(row.bounds)dropFins(batch.position,first,row.count,row.bounds[1],row.bounds[4]);
        first+=row.count*3;
      }
      // Bounds of every range (min xyz, max xyz) so the main thread need not scan ~2 M vertices.
      const boxes=new Float32Array(ranges.length*6),p=batch.position;
      ranges.forEach(([first,count],r)=>{
        const box=boxes.subarray(r*6,r*6+6).fill(Infinity,0,3).fill(-Infinity,3);
        for(let v=first*3,end=(first+count)*3;v<end;v+=3)for(let a=0;a<3;a++){
          const c=p[v+a];if(c<box[a])box[a]=c;if(c>box[a+3])box[a+3]=c;
        }
      });
      // A first-frame overview reports its own per-model triangle counts (orbit-scene.js runs).
      postMessage({key:task.key,batch,ranges,boxes,...counts&&{counts}},[...Object.values(batch).map(array=>array.buffer),boxes.buffer]);
    } else for(const rows of task.groups) {
      const mid=midMesh(buffer,rows[0]),batch=mid||geometry(buffer,rows);
      if(task.glazing && !mid)glazing(batch);
      if(task.roofs && !mid)batch.roof=roofNormals(batch);
      // Bounds here too, so streaming a detailed model costs the main thread no vertex scan.
      const box=batch.box=new Float32Array([Infinity,Infinity,Infinity,-Infinity,-Infinity,-Infinity]),q=batch.position;
      for(let v=0;v<q.length;v+=3)for(let a=0;a<3;a++){const c=q[v+a];if(c<box[a])box[a]=c;if(c>box[a+3])box[a+3]=c;}
      if(q.length && !mid)indexVertices(batch);
      postMessage({key:task.key,batch},Object.values(batch).map(array=>array.buffer));
    }
    postMessage({key:task.key,done:true});
  } catch(error) {postMessage({key:task.key,error:String(error)});}
};
