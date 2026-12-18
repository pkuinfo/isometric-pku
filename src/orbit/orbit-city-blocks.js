import * as T from 'three';
import {fetchRetry} from './orbit-retry.js';
import {afterPaint,secondary,heavyBuild} from './orbit-loading.js';
import {shadowGLSL,environmentUniforms} from './orbit-shadow.js';
import {OCCLUDERS} from './orbit-warm.js';

// The city's buildings outside the campus ground (tools/detail/city_blocks.py): plain masses from
// the OSM footprints with CNBH heights, a muted wall tone per building type and a grey membrane roof.
// No windows, no facade detail, nothing invented: they stand for the blocks beside the roads so the
// city is not a white void, and stay clearly secondary to the campuses. One mesh drawn the same at
// every zoom (no level swap), lit and shadowed like the campus. Toward the region's edge (city-land
// b) the masses take the pale plane's tone along with the ground, so the far view dissolves calmly.
// A block with a lift is elevated (13号线's viaduct deck and station boxes): walls from the lift up,
// and an underside facing down, over the road it spans.

function parse(buffer){
  const view=new DataView(buffer),count=view.getInt32(0,true),blocks=[];
  let at=4;
  for(let b=0;b<count;b++){
    const n=view.getUint16(at,true),h=view.getUint16(at+2,true)/10,rgb=[view.getUint8(at+4),view.getUint8(at+5),view.getUint8(at+6)],lift=view.getUint8(at+7)/10;
    let x=view.getInt32(at+8,true),z=view.getInt32(at+12,true);at+=16;
    const points=[[x/4,z/4]];
    for(let i=1;i<n;i++){x+=view.getInt16(at,true);z+=view.getInt16(at+2,true);at+=4;points.push([x/4,z/4]);}
    blocks.push({points,height:h,rgb,lift});
  }
  return blocks;
}

export async function loadCityBlocks(){
  await secondary;
  const blob=await fetchRetry('art/environment/city-blocks.bin.gz',{read:'blob'});
  return parse(await new Response(blob.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
}

export function createCityBlocks(scene,height,request,refresh){
  const material=new T.ShaderMaterial({uniforms:environmentUniforms,side:T.DoubleSide,vertexShader:`
    attribute vec4 tint;attribute float base;
    varying vec3 world,vn;varying vec4 vTint;varying float above;
    void main(){world=position;vn=normal;vTint=tint;above=position.y-base;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    ${shadowGLSL}
    varying vec3 world,vn;varying vec4 vTint;varying float above;
    void main(){
      vec3 n=normalize(vn);
      bool roof=n.y>.5;
      // Roof: the campus lids' grey membrane, a touch of the wall tone; walls: the muted tone.
      vec3 rgb=roof?mix(vec3(.47,.47,.46),vTint.rgb,.18):vTint.rgb;
      // Contact shade along the foot of the walls stands the masses on the ground (as the campus).
      if(!roof)rgb*=1.-.22*exp(-max(0.,above)/2.4);
      // The region's outer edge: the masses fade into the pale plane with the ground.
      vec3 land=landSample(world);
      // Matte, without the height-map sky occlusion: that map is re-rendered per view region, and
      // its resolution step lit whole walls of the masses a shade lighter or darker between zooms.
      vec3 lit=sceneLight(rgb,world+shadowLift(n),n,.82,.55,.12);
      if(envPhysical>.5){
        // Night windows (reviewer X2), the campus models' rule (orbit-scene.js): rooms 3.5 m wide
        // and 3.2 m tall lit on a hash at the block's evening occupancy (homes, the warm residential
        // tones, more than offices), the pane the middle of the room, box-filtered over the pixel.
        // Farther out the rooms blur to their mean and the walls take the mean pane share, as the
        // campus walls do, so the city reads as the same warm speckle up to the campus edge.
        // Fixed per block and room: the same rooms stay lit at every zoom and every frame.
        if(!roof && envDark>0. && n.y>-.5){
          float floors=smoothstep(1.,3.,above);
          vec2 cell=vec2(dot(world.xz,vec2(-n.z,n.x))/3.5,above/3.2),fw=max(fwidth(cell),vec2(1e-4)),f=fract(cell);
          vec2 room=floor(cell)+floor(vTint.rgb*255.).xy*7.;
          float share=clamp((min(f.x-.5+fw.x*.5,.27)-max(f.x-.5-fw.x*.5,-.27))/fw.x,0.,1.)*clamp((min(f.y-.55+fw.y*.5,.24)-max(f.y-.55-fw.y*.5,-.24))/fw.y,0.,1.);
          float home=step(4.,(vTint.r-vTint.b)*255.),block=fract(sin(dot(floor(vTint.rgb*255.),vec3(12.99,78.23,37.71)))*43758.5);
          float occupancy=mix(.22,.42,home)*(.75+.5*block);
          float occupied=step(1.-occupancy,fract(sin(dot(room,vec2(17.13,87.31)))*17319.7));
          vec3 windowLight=mix(vec3(.63,.39,.19),vec3(.52,.46,.33),fract(sin(dot(room,vec2(4.31,29.73)))*1457.));
          float footprint=max(length(dFdx(world)),length(dFdy(world)));
          float distant=smoothstep(180.,850.,envSpan),blur=1.-smoothstep(1.5,3.,3.2/max(footprint,1e-3));
          float paneShare=max(share*(1.-blur)+.22*blur,distant*.34)*floors;
          lit+=.85*paneShare*envDark*mix(occupied,occupancy,blur)*(1.+1.2*distant)*windowLight;
        }
        lit=mix(cityGround(vec3(0.),world,vec3(0.,1.,0.),false),lit,land.b);
      }
      gl_FragColor=vec4(lit,frameAlpha(world.y));
    }`});
  const mesh=new T.Mesh(new T.BufferGeometry(),material);
  mesh.renderOrder=OCCLUDERS;mesh.visible=false;mesh.layers.enable(2);
  scene.add(mesh);
  Promise.all([request,afterPaint()]).then(([blocks])=>heavyBuild(()=>build(blocks))).catch(error=>console.error('City blocks',error));
  function build(blocks){
    let verts=0,tris=0;
    const shapes=[];
    for(const b of blocks){
      const pts=b.points;
      // Ring orientation in the xz plane (z runs south): walls face outward.
      let area=0;for(let i=0;i<pts.length;i++){const [ax,az]=pts[i],[bx,bz]=pts[(i+1)%pts.length];area+=ax*bz-bx*az;}
      const ring=area<0?pts.slice().reverse():pts;
      const contour=ring.map(([x,z])=>new T.Vector2(x,z));
      const faces=T.ShapeUtils.triangulateShape(contour,[]);
      const ground=ring.map(([x,z])=>height(x,z));
      const low=Math.min(...ground),bottom=b.lift>0?low+b.lift:low-.6,top=low+b.height;
      shapes.push({ring,faces,bottom,top,rgb:b.rgb,under:b.lift>0});
      verts+=ring.length*4+ring.length*(b.lift>0?2:1);tris+=ring.length*2+faces.length*(b.lift>0?2:1);
    }
    const position=new Float32Array(verts*3),normal=new Float32Array(verts*3),tint=new Uint8Array(verts*4),base=new Float32Array(verts);
    const index=new Uint32Array(tris*3);
    let v=0,k=0;
    const put=(x,y,z,nx,ny,nz,rgb,b0)=>{
      position.set([x,y,z],v*3);normal.set([nx,ny,nz],v*3);tint.set([rgb[0],rgb[1],rgb[2],255],v*4);base[v]=b0;return v++;
    };
    for(const s of shapes){
      const {ring,faces,bottom,top,rgb,under}=s,n=ring.length;
      for(let i=0;i<n;i++){
        const [ax,az]=ring[i],[bx,bz]=ring[(i+1)%n],dx=bx-ax,dz=bz-az,l=Math.hypot(dx,dz)||1;
        // Outward normal of a counter-clockwise ring (x east, z south): (dz, -dx).
        const nx=dz/l,nz=-dx/l;
        const a=put(ax,bottom,az,nx,0,nz,rgb,bottom),b=put(bx,bottom,bz,nx,0,nz,rgb,bottom),
              c=put(bx,top,bz,nx,0,nz,rgb,bottom),d=put(ax,top,az,nx,0,nz,rgb,bottom);
        index.set([a,c,b,a,d,c],k);k+=6;
      }
      const first=v;
      for(const [x,z] of ring)put(x,top,z,0,1,0,rgb,bottom);
      for(const [a,b,c] of faces){index.set([first+a,first+c,first+b],k);k+=3;}
      if(under){
        // The underside: the wall tone in the shade under the deck (the roof test is n.y > .5).
        const low=v;
        for(const [x,z] of ring)put(x,bottom,z,0,-1,0,rgb,bottom-8);
        for(const [a,b,c] of faces){index.set([low+a,low+b,low+c],k);k+=3;}
      }
    }
    const g=mesh.geometry;
    g.setAttribute('position',new T.BufferAttribute(position,3));
    g.setAttribute('normal',new T.BufferAttribute(normal,3));
    g.setAttribute('tint',new T.BufferAttribute(tint,4,true));
    g.setAttribute('base',new T.BufferAttribute(base,1));
    g.setIndex(new T.BufferAttribute(index,1));
    g.computeBoundingSphere();
    mesh.userData.stats={blocks:blocks.length,vertices:verts,triangles:tris};
    mesh.visible=true;refresh();
  }
  return {mesh};
}

// Street and park trees off the campus ground (city_blocks.py street_trees: OSM trees and tree rows,
// kerb rows along the arterials; park_trees: tree cover placed by rule in the parks and woods, kind 3):
// a softly rounded low-poly crown on a short trunk, the same at every zoom. Two instanced meshes (crowns,
// trunks; the shadow pass draws them through its override material like any instanced mesh), so the
// ~50k trees cost a few MB of per-tree matrices instead of a merged mesh. Leaf colour follows the
// season like the campus trees (leafColor), a shade calmer.
function parseTrees(buffer){
  const view=new DataView(buffer),count=view.getInt32(0,true),trees=[];
  for(let i=0,at=4;i<count;i++,at+=6)trees.push([view.getInt16(at,true)/4,view.getInt16(at+2,true)/4,view.getUint8(at+4,true)/10,view.getUint8(at+5)]);
  return trees;
}
export async function loadCityTrees(){
  await secondary;
  const blob=await fetchRetry('art/environment/city-trees.bin.gz',{read:'blob'});
  return parseTrees(await new Response(blob.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
}
export function createCityTrees(scene,height,request,refresh){
  const material=new T.ShaderMaterial({uniforms:environmentUniforms,vertexShader:`
    attribute vec2 tint;
    varying vec3 world,vn;varying vec2 vTint;
    void main(){
      vec4 p=instanceMatrix*vec4(position,1.);world=p.xyz;
      // Normals through the instance's scale (sphere normals of the squashed crown).
      mat3 m=mat3(instanceMatrix);vn=m*(normal/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2])));
      vTint=tint;gl_Position=projectionMatrix*modelViewMatrix*p;}
  `,fragmentShader:`
    ${shadowGLSL}
    varying vec3 world,vn;varying vec2 vTint;
    void main(){
      vec3 n=normalize(vn);
      // vTint: (variant, shade / 1.2) for the crown; shade 0 marks the trunk.
      // The campus hulls' green (orbit-trees.js inks), not the old olive; the crown's lower half
      // in its own soft shade, as a leafy crown's underside reads.
      vec3 rgb=vTint.y<.01?vec3(.33,.30,.26):leafColor(vec3(.20,.37,.16)*vTint.y*1.2,0.,vTint.x);
      if(vTint.y>=.01)rgb*=mix(.72,1.,smoothstep(-.7,.5,n.y));
      vec3 lit=sceneLight(rgb,world+shadowLift(n),n,.30,.45,0.);
      if(envPhysical>.5)lit=mix(cityGround(vec3(0.),world,vec3(0.,1.,0.),false),lit,landSample(world).b);
      gl_FragColor=vec4(lit,frameAlpha(world.y));
    }`});
  // A softly rounded crown (reviewer W10: the 20-face icosahedron read as a faceted olive prism):
  // three staggered rings of eight and two poles, 26 vertices and 48 triangles, with sphere normals
  // so the shading has no facets; each crown turned by its own angle, so the octagonal outline never
  // lines up along a row. Trunk: an open 4-sided cylinder.
  const RINGS=[[.62,.80,.5],[0,1,0],[-.52,.74,.5]],crown=[[0,1,0]];
  for(const [y,r,o] of RINGS)for(let q=0;q<8;q++){const a=(q+o)/8*Math.PI*2;crown.push([Math.cos(a)*r,y,Math.sin(a)*r]);}
  crown.push([0,-.80,0]);
  const cIdx=[],last=crown.length-1;
  for(let q=0;q<8;q++){
    const n=(q+1)%8;
    cIdx.push(0,1+n,1+q);
    for(let ring=0;ring<2;ring++){
      const A=1+ring*8,B=A+8;
      // Staggered rings: ring A vertex q sits between B q and B q+1 (offset .5), and the reverse.
      if(ring===0)cIdx.push(A+q,A+n,B+n,A+q,B+n,B+q);
      else cIdx.push(A+q,A+n,B+q,A+n,B+n,B+q);
    }
    cIdx.push(last,1+16+q,1+16+n);
  }
  const crownGeometry=new T.BufferGeometry();
  crownGeometry.setAttribute('position',new T.Float32BufferAttribute(crown.flat(),3));
  crownGeometry.setAttribute('normal',new T.Float32BufferAttribute(crown.flat(),3));
  crownGeometry.setIndex(cIdx);
  const trunkGeometry=new T.CylinderGeometry(.16,.22,1,4,1,true);
  const meshes=[[crownGeometry,'crowns'],[trunkGeometry,'trunks']].map(([g])=>{
    const m=new T.InstancedMesh(g,material,1);m.count=0;
    m.renderOrder=OCCLUDERS;m.visible=false;m.frustumCulled=false;m.layers.enable(2);scene.add(m);return m;});
  const mesh=meshes[0];
  Promise.all([request,afterPaint()]).then(([trees])=>heavyBuild(()=>build(trees))).catch(error=>console.error('City trees',error));
  function build(trees){
    const N=trees.length,crowns=new Float32Array(N*16),trunks=new Float32Array(N*16),crownTint=new Uint8Array(N*2);
    const M=new T.Matrix4(),Q=new T.Quaternion(),P=new T.Vector3(),S=new T.Vector3(),UP=new T.Vector3(0,1,0);
    for(const [i,[x,z,r]] of trees.entries()){
      const y=height(x,z),h=r*.86,lift=2.6+r*.6;
      const hash=Math.abs(Math.sin(i*12.9898)*43758.5453)%1,shade=.92+.16*((hash*7.3)%1);
      // The crown turns by -hash·45° about y (the old merged mesh's x·cos − z·sin turn).
      M.compose(P.set(x,y+lift,z),Q.setFromAxisAngle(UP,-hash*Math.PI/4),S.set(r,h,r));M.toArray(crowns,i*16);
      crownTint.set([Math.round(hash*255),Math.round(shade/1.2*255)],i*2);
      const L=lift-h*.4+.3;
      M.compose(P.set(x,y-.3+L/2,z),Q.identity(),S.set(1,L,1));M.toArray(trunks,i*16);
    }
    for(const [m,matrices,tint] of [[meshes[0],crowns,crownTint],[meshes[1],trunks,new Uint8Array(N*2)]]){
      m.instanceMatrix=new T.InstancedBufferAttribute(matrices,16);
      m.geometry.setAttribute('tint',new T.InstancedBufferAttribute(tint,2,true));
      m.count=N;m.visible=true;
    }
    const tris=(cIdx.length+trunkGeometry.index.count)/3;
    mesh.userData.stats={trees:N,park:trees.filter(t=>t[3]===3).length,trianglesPerTree:tris,triangles:N*tris,instanceBytes:N*(16*4*2+2*2)};
    refresh();
  }
  return {mesh,meshes};
}

// Paths and park roads in the city's parks (city_blocks.py park_network): ribbons like the city
// streets (orbit-city-streets.js), widened in the vertex shader by a 1.5 px margin and box-filtered
// over the pixel's footprint, so a 2.5 m footway keeps its share of a pixel far out instead of
// flickering, and the network reads the same at every zoom. Pale paving lit like the city plane,
// no paint; they end on the campus ground's edge.
function parsePaths(buffer){
  const view=new DataView(buffer),count=view.getInt32(0,true),paths=[];
  let at=4;
  for(let r=0;r<count;r++){
    const n=view.getUint16(at,true),half=view.getUint8(at+2)/8;
    let x=view.getInt32(at+3,true),z=view.getInt32(at+7,true);at+=11;
    const points=[[x/4,z/4]];
    for(let i=1;i<n;i++){x+=view.getInt16(at,true);z+=view.getInt16(at+2,true);at+=4;points.push([x/4,z/4]);}
    paths.push({points,half});
  }
  return paths;
}
export async function loadCityPaths(){
  await secondary;
  const blob=await fetchRetry('art/environment/city-paths.bin.gz',{read:'blob'});
  return parsePaths(await new Response(blob.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
}
export function createCityPaths(group,height,regional,request,refresh){
  const uniforms={...regional.thematic,viewport:{value:new T.Vector2(1,1)}};
  const material=new T.ShaderMaterial({uniforms,side:T.DoubleSide,vertexShader:`
    uniform vec2 viewport;
    attribute vec2 miter;attribute vec2 road;
    varying vec3 p;varying vec2 lateral;
    void main(){
      float hw=road.x,side=road.y;
      vec3 m=vec3(miter.x,0.,miter.y);
      vec4 a=projectionMatrix*modelViewMatrix*vec4(position,1.),b=projectionMatrix*modelViewMatrix*vec4(position+m,1.);
      float ppm=max(length((b.xy/b.w-a.xy/a.w)*viewport*.5),1e-4);
      float reach=hw+1.5/ppm;
      p=position+m*side*reach;lateral=vec2(side*reach,hw);
      vec4 v=modelViewMatrix*vec4(p,1.);
      // Over the city plane, under every street ribbon (those lift .35 m and more).
      v.z+=.22;
      gl_Position=projectionMatrix*v;
    }`,fragmentShader:`
    ${shadowGLSL}
    uniform bool roads;uniform sampler2D groundExtent;uniform vec4 bounds;
    varying vec3 p;varying vec2 lateral;
    float band(float d,float w,float f){f=max(f,1e-4);return clamp((min(d+f*.5,w*.5)-max(d-f*.5,-w*.5))/f,0.,1.);}
    void main(){
      if(!roads)discard;
      vec2 extentUV=(p.xz-bounds.xy)/bounds.zw;
      float sd=all(greaterThanEqual(extentUV,vec2(0.))) && all(lessThanEqual(extentUV,vec2(1.)))?(texture2D(groundExtent,extentUV).r*255.-128.)*.25:-99.;
      if(sd>-1.)discard;
      float cover=band(lateral.x,2.*lateral.y,fwidth(lateral.x));
      if(cover<.004)discard;
      vec3 up=vec3(0.,1.,0.);
      // Park paving: a pale warm grey a step lighter than the city ground (satellite: pale paths).
      vec3 c=citySample(p);
      vec3 plane=envPhysical>.5?cityGround(c,p,up,false):vec3(.90,.90,.885);
      vec3 lit=envPhysical>.5?sceneLight(vec3(.60,.59,.565),p,up,.35,.65,1.):vec3(.86,.86,.84);
      gl_FragColor=vec4(mix(envHaze,mix(plane,lit,cover),c.b),1.);
    }`});
  const mesh=new T.Mesh(new T.BufferGeometry(),material);
  mesh.frustumCulled=false;mesh.visible=false;
  const size=new T.Vector2();
  mesh.onBeforeRender=renderer=>{
    renderer.getDrawingBufferSize(size);
    const target=renderer.getRenderTarget();
    if(target)size.set(target.width,target.height);
    uniforms.viewport.value.copy(size);
  };
  group.add(mesh);
  Promise.all([request,afterPaint()]).then(([paths])=>heavyBuild(()=>build(paths))).catch(error=>console.error('City paths',error));
  function build(paths){
    const position=[],miter=[],road=[],index=[];
    const dir=(a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1;return [dx/l,dz/l];};
    for(const r of paths){
      // Resample every 6 m so the ribbon follows the ground.
      const pts=[];
      for(let i=1;i<r.points.length;i++){
        const [ax,az]=r.points[i-1],[bx,bz]=r.points[i],k=Math.max(1,Math.ceil(Math.hypot(bx-ax,bz-az)/6));
        for(let j=i===1?0:1;j<=k;j++)pts.push([ax+(bx-ax)*j/k,az+(bz-az)*j/k]);
      }
      if(pts.length<2)continue;
      const L=pts.length-1,y=pts.map(([x,z])=>height(x,z)+.05);
      // Ends run on half a width so pieces that meet overlap instead of notching.
      const first=dir(pts[0],pts[1]),lastDir=dir(pts[L-1],pts[L]),ext=r.half;
      const st=[[pts[0][0]-first[0]*ext,pts[0][1]-first[1]*ext,y[0],-first[1],first[0]]];
      for(let i=0;i<=L;i++){
        const a=dir(pts[Math.max(0,i-1)],pts[i===0?1:i]),b=dir(pts[i===L?i-1:i],pts[Math.min(L,i+1)]);
        let nx=-(a[1]+b[1]),nz=a[0]+b[0];const l=Math.hypot(nx,nz);
        if(l<1e-3){nx=-a[1];nz=a[0];}else{nx/=l;nz/=l;}
        const cos=Math.max(.5,nx*-a[1]+nz*a[0]);
        st.push([pts[i][0],pts[i][1],y[i],nx/cos,nz/cos]);
      }
      st.push([pts[L][0]+lastDir[0]*ext,pts[L][1]+lastDir[1]*ext,y[L],-lastDir[1],lastDir[0]]);
      const base=position.length/3;
      for(const [x,z,yy,mx,mz] of st)for(const side of [-1,1]){position.push(x,yy,z);miter.push(mx,mz);road.push(r.half,side);}
      for(let k=1;k<st.length;k++){const q=base+(k-1)*2;index.push(q,q+1,q+2,q+1,q+3,q+2);}
    }
    const g=mesh.geometry;
    g.setAttribute('position',new T.Float32BufferAttribute(position,3));
    g.setAttribute('miter',new T.Float32BufferAttribute(miter,2));
    g.setAttribute('road',new T.Float32BufferAttribute(road,2));
    g.setIndex(index);
    mesh.userData.stats={paths:paths.length,vertices:position.length/3,triangles:index.length/3};
    mesh.visible=true;refresh();
  }
  return {mesh};
}
