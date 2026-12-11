import * as T from 'three';
import {fetchRetry} from './orbit-retry.js';
import {afterPaint,secondary} from './orbit-loading.js';
import {shadowGLSL,environmentUniforms} from './orbit-shadow.js';
import {OCCLUDERS} from './orbit-warm.js';

// The city's buildings outside the campus ground (tools/detail/city_blocks.py): plain masses from
// the OSM footprints with CNBH heights, a muted wall tone per building type and a grey membrane roof.
// No windows, no facade detail, nothing invented: they stand for the blocks beside the roads so the
// city is not a white void, and stay clearly secondary to the campuses. One mesh drawn the same at
// every zoom (no level swap), lit and shadowed like the campus. Toward the region's edge (city-land
// b) the masses take the pale plane's tone along with the ground, so the far view dissolves calmly.

function parse(buffer){
  const view=new DataView(buffer),count=view.getInt32(0,true),blocks=[];
  let at=4;
  for(let b=0;b<count;b++){
    const n=view.getUint16(at,true),h=view.getUint16(at+2,true)/10,rgb=[view.getUint8(at+4),view.getUint8(at+5),view.getUint8(at+6)];
    let x=view.getInt32(at+7,true),z=view.getInt32(at+11,true);at+=15;
    const points=[[x/4,z/4]];
    for(let i=1;i<n;i++){x+=view.getInt16(at,true);z+=view.getInt16(at+2,true);at+=4;points.push([x/4,z/4]);}
    blocks.push({points,height:h,rgb});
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
        // Night: the mean glow of lit rooms, no window pattern.
        if(!roof && envDark>0.)lit+=envDark*.05*smoothstep(1.,3.,above)*vec3(.63,.45,.25);
        lit=mix(cityGround(vec3(0.),world,vec3(0.,1.,0.),false),lit,land.b);
      }
      gl_FragColor=vec4(lit,frameAlpha(world.y));
    }`});
  const mesh=new T.Mesh(new T.BufferGeometry(),material);
  mesh.renderOrder=OCCLUDERS;mesh.visible=false;mesh.layers.enable(2);
  scene.add(mesh);
  Promise.all([request,afterPaint()]).then(([blocks])=>build(blocks)).catch(error=>console.error('City blocks',error));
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
      const low=Math.min(...ground),bottom=low-.6,top=low+b.height;
      shapes.push({ring,faces,bottom,top,rgb:b.rgb});
      verts+=ring.length*4+ring.length;tris+=ring.length*2+faces.length;
    }
    const position=new Float32Array(verts*3),normal=new Float32Array(verts*3),tint=new Uint8Array(verts*4),base=new Float32Array(verts);
    const index=new Uint32Array(tris*3);
    let v=0,k=0;
    const put=(x,y,z,nx,ny,nz,rgb,b0)=>{
      position.set([x,y,z],v*3);normal.set([nx,ny,nz],v*3);tint.set([rgb[0],rgb[1],rgb[2],255],v*4);base[v]=b0;return v++;
    };
    for(const s of shapes){
      const {ring,faces,bottom,top,rgb}=s,n=ring.length;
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

// Street trees off the campus ground (city_blocks.py street_trees: OSM trees and tree rows, kerb rows
// along the arterials): a smooth low-poly crown on a short trunk, one mesh, the same at every zoom.
// Leaf colour follows the season like the campus trees (leafColor), a shade calmer.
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
    void main(){world=position;vn=normal;vTint=tint;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    ${shadowGLSL}
    varying vec3 world,vn;varying vec2 vTint;
    void main(){
      vec3 n=normalize(vn);
      // vTint: (variant, shade / 1.2) for the crown; shade 0 marks the trunk.
      vec3 rgb=vTint.y<.01?vec3(.33,.30,.26):leafColor(vec3(.22,.34,.21)*vTint.y*1.2,0.,vTint.x);
      vec3 lit=sceneLight(rgb,world+shadowLift(n),n,.30,.45,0.);
      if(envPhysical>.5)lit=mix(cityGround(vec3(0.),world,vec3(0.,1.,0.),false),lit,landSample(world).b);
      gl_FragColor=vec4(lit,frameAlpha(world.y));
    }`});
  const mesh=new T.Mesh(new T.BufferGeometry(),material);
  mesh.renderOrder=OCCLUDERS;mesh.visible=false;mesh.layers.enable(2);
  scene.add(mesh);
  Promise.all([request,afterPaint()]).then(([trees])=>build(trees)).catch(error=>console.error('City trees',error));
  function build(trees){
    // Indexed: 12 crown and 8 trunk vertices per tree; normals and tints in bytes.
    const crown=new T.IcosahedronGeometry(1,0),trunk=new T.CylinderGeometry(.16,.22,1,4,1,true);
    const parts=[crown,trunk].map(g=>{
      // IcosahedronGeometry comes non-indexed: weld its 60 corners into the 12 vertices.
      const p=g.getAttribute('position').array,map=new Map(),pos=[],nor=[],idx=[];
      const n=g.getAttribute('normal')?.array;
      const src=g.index?g.index.array:[...Array(p.length/3).keys()];
      for(const i of src){
        const key=p[i*3].toFixed(4)+','+p[i*3+1].toFixed(4)+','+p[i*3+2].toFixed(4)+(g===trunk?','+n[i*3].toFixed(3)+','+n[i*3+2].toFixed(3):'');
        if(!map.has(key)){map.set(key,pos.length/3);pos.push(p[i*3],p[i*3+1],p[i*3+2]);nor.push(n[i*3],n[i*3+1],n[i*3+2]);}
        idx.push(map.get(key));
      }
      return {pos,nor,idx};
    });
    const [C,K]=parts,perTree=C.pos.length/3+K.pos.length/3,perIndex=C.idx.length+K.idx.length;
    const position=new Float32Array(trees.length*perTree*3),normal=new Int8Array(trees.length*perTree*3),tint=new Uint8Array(trees.length*perTree*2);
    const index=new Uint32Array(trees.length*perIndex);
    let v=0,k=0;
    for(const [i,[x,z,r]] of trees.entries()){
      const y=height(x,z),h=r*.92,lift=2.6+r*.6;
      const hash=Math.abs(Math.sin(i*12.9898)*43758.5453)%1,shade=.92+.16*((hash*7.3)%1);
      const first=v;
      for(let q=0;q<C.pos.length;q+=3){
        const nx=C.pos[q],ny=C.pos[q+1],nz=C.pos[q+2];
        position.set([x+nx*r,y+lift+ny*h,z+nz*r],v*3);
        const l=Math.hypot(nx,ny*r/h,nz)||1;normal.set([nx/l*127,ny*r/h/l*127,nz/l*127].map(Math.round),v*3);
        tint.set([Math.round(hash*255),Math.round(shade/1.2*255)],v*2);v++;
      }
      for(const q of C.idx)index[k++]=first+q;
      const base=v;
      for(let q=0;q<K.pos.length;q+=3){
        position.set([x+K.pos[q],y-.3+(K.pos[q+1]+.5)*(lift-h*.4+.3),z+K.pos[q+2]],v*3);
        normal.set([K.nor[q]*127,K.nor[q+1]*127,K.nor[q+2]*127].map(Math.round),v*3);tint.set([0,0],v*2);v++;
      }
      for(const q of K.idx)index[k++]=base+q;
    }
    const g=mesh.geometry;
    g.setAttribute('position',new T.BufferAttribute(position,3));
    g.setAttribute('normal',new T.BufferAttribute(normal,3,true));
    g.setAttribute('tint',new T.BufferAttribute(tint,2,true));
    g.setIndex(new T.BufferAttribute(index,1));
    g.computeBoundingSphere();
    crown.dispose();trunk.dispose();
    mesh.userData.stats={trees:trees.length,vertices:v,triangles:k/3};
    mesh.visible=true;refresh();
  }
  return {mesh};
}
