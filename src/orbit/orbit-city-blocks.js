import * as T from 'three';
import {fetchRetry} from './orbit-retry.js';
import {afterPaint,fadesSettled,secondary} from './orbit-loading.js';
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
        // Night: the mean glow of lit rooms, no window pattern.
        if(!roof && envDark>0.)lit+=envDark*.05*smoothstep(1.,3.,above)*vec3(.63,.45,.25);
        lit=mix(cityGround(vec3(0.),world,vec3(0.,1.,0.),false),lit,land.b);
      }
      gl_FragColor=vec4(lit,frameAlpha(world.y));
    }`});
  const mesh=new T.Mesh(new T.BufferGeometry(),material);
  mesh.renderOrder=OCCLUDERS;mesh.visible=false;mesh.layers.enable(2);
  scene.add(mesh);
  Promise.all([request,afterPaint()]).then(fadesSettled).then(([blocks])=>build(blocks)).catch(error=>console.error('City blocks',error));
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

// Street trees off the campus ground (city_blocks.py street_trees: OSM trees and tree rows, kerb rows
// along the arterials): a softly rounded low-poly crown on a short trunk, one mesh, the same at every zoom.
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
      // The campus hulls' green (orbit-trees.js inks), not the old olive; the crown's lower half
      // in its own soft shade, as a leafy crown's underside reads.
      vec3 rgb=vTint.y<.01?vec3(.33,.30,.26):leafColor(vec3(.20,.37,.16)*vTint.y*1.2,0.,vTint.x);
      if(vTint.y>=.01)rgb*=mix(.72,1.,smoothstep(-.7,.5,n.y));
      vec3 lit=sceneLight(rgb,world+shadowLift(n),n,.30,.45,0.);
      if(envPhysical>.5)lit=mix(cityGround(vec3(0.),world,vec3(0.,1.,0.),false),lit,landSample(world).b);
      gl_FragColor=vec4(lit,frameAlpha(world.y));
    }`});
  const mesh=new T.Mesh(new T.BufferGeometry(),material);
  mesh.renderOrder=OCCLUDERS;mesh.visible=false;mesh.layers.enable(2);
  scene.add(mesh);
  Promise.all([request,afterPaint()]).then(fadesSettled).then(([trees])=>build(trees)).catch(error=>console.error('City trees',error));
  function build(trees){
    // A softly rounded crown (reviewer W10: the 20-face icosahedron read as a faceted olive
    // prism): three staggered rings of eight and two poles, 26 vertices and 48 triangles, with
    // sphere normals so the shading has no facets; each crown turned by its own angle, so the
    // octagonal outline never lines up along a row. Trunk: an open 4-sided cylinder.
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
    const trunk=new T.CylinderGeometry(.16,.22,1,4,1,true);
    const K={pos:[...trunk.getAttribute('position').array],nor:[...trunk.getAttribute('normal').array],idx:[...trunk.index.array]};
    trunk.dispose();
    const perTree=crown.length+K.pos.length/3,perIndex=cIdx.length+K.idx.length;
    const position=new Float32Array(trees.length*perTree*3),normal=new Int8Array(trees.length*perTree*3),tint=new Uint8Array(trees.length*perTree*2);
    const index=new Uint32Array(trees.length*perIndex);
    let v=0,k=0;
    for(const [i,[x,z,r]] of trees.entries()){
      const y=height(x,z),h=r*.86,lift=2.6+r*.6;
      const hash=Math.abs(Math.sin(i*12.9898)*43758.5453)%1,shade=.92+.16*((hash*7.3)%1);
      const turn=hash*Math.PI/4,cs=Math.cos(turn),sn=Math.sin(turn);
      const first=v;
      for(const [px,py,pz] of crown){
        const nx=px*cs-pz*sn,nz=px*sn+pz*cs;
        position.set([x+nx*r,y+lift+py*h,z+nz*r],v*3);
        const l=Math.hypot(nx,py*r/h,nz)||1;normal.set([nx/l*127,py*r/h/l*127,nz/l*127].map(Math.round),v*3);
        tint.set([Math.round(hash*255),Math.round(shade/1.2*255)],v*2);v++;
      }
      for(const q of cIdx)index[k++]=first+q;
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
    mesh.userData.stats={trees:trees.length,vertices:v,triangles:k/3};
    mesh.visible=true;refresh();
  }
  return {mesh};
}
