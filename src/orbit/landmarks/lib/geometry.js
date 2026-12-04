import * as T from 'three';

// Small builders returning "parts" for ctx.merge(): {geometry, color, matrix?, uv?:[x,y,w,h] atlas rect}.
// Local frame of every landmark: x along the facade, z depth (+z = front), y up, metres.

const _m=new T.Matrix4(),_q=new T.Quaternion(),_s=new T.Vector3(),_p=new T.Vector3(),_e=new T.Euler();
export function pose(x=0,y=0,z=0,ry=0,sx=1,sy=sx,sz=sx){
  return new T.Matrix4().compose(_p.set(x,y,z),_q.setFromEuler(_e.set(0,ry,0)),_s.set(sx,sy,sz));
}
export const part=(geometry,color,matrix,uv)=>({geometry,color,matrix,uv});

// Box with its base at y (not centred vertically). Thin boxes make fascias, beams, panels.
export function box(w,h,d,color,x=0,y=0,z=0,ry=0,uv){
  const g=new T.BoxGeometry(w,h,d);g.translate(0,h/2,0);
  return part(g,color,ry?pose(x,y,z,ry):pose(x,y,z),uv);
}
export function cylinder(rb,rt,h,color,x=0,y=0,z=0,seg=8,uv){
  const g=new T.CylinderGeometry(rt,rb,h,seg,1);g.translate(0,h/2,0);
  return part(g,color,pose(x,y,z),uv);
}
export function sphere(r,color,x,y,z,w=8,h=6,sx=1,sy=1,sz=1,ry=0,uv){
  const g=new T.SphereGeometry(r,w,h);
  return part(g,color,pose(x,y,z,ry,sx,sy,sz),uv);
}
// Profile [[radius,y],...] from bottom to top, revolved around y.
export function lathe(profile,color,x=0,y=0,z=0,seg=12,uv){
  const g=new T.LatheGeometry(profile.map(([r,h])=>new T.Vector2(Math.max(0.0005,r),h)),seg);
  return part(g,color,pose(x,y,z),uv);
}
// Polygon in the xz plane ([[x,z],...], counter-clockwise seen from above) extruded upward.
export function prism(points,h,color,x=0,y=0,z=0,uv){
  const shape=new T.Shape(points.map(([px,pz])=>new T.Vector2(px,-pz)));
  const g=new T.ExtrudeGeometry(shape,{depth:h,bevelEnabled:false});
  g.rotateX(-Math.PI/2);
  return part(g,color,pose(x,y,z),uv);
}
// Parametric sheet. fn(u,v) → [x,y,z]; uvs scaled by uvScale (tile pitch units) for repeat maps.
export function surface(nu,nv,fn,color,uvScale=[1,1],uv){
  const pos=[],uvs=[],idx=[];
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){
    const u=i/nu,v=j/nv,[x,y,z]=fn(u,v);
    pos.push(x,y,z);uvs.push(u*uvScale[0],v*uvScale[1]);
  }
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){
    const a=j*(nu+1)+i,b=a+1,c=a+nu+1,d=c+1;
    idx.push(a,c,b,b,c,d);
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));
  g.setIndex(idx);g.computeVertexNormals();
  return part(g,color,undefined,uv);
}
// Sweep a 2D section ([[side,up],...], closed loop) along a polyline of Vector3.
export function loft(section,path,color,uv){
  const n=path.length,m=section.length,pos=[],uvs=[],idx=[];
  const up=new T.Vector3(0,1,0),t=new T.Vector3(),side=new T.Vector3(),norm=new T.Vector3();
  for(let i=0;i<n;i++){
    const a=path[Math.max(0,i-1)],b=path[Math.min(n-1,i+1)];
    t.subVectors(b,a).normalize();
    side.crossVectors(up,t);
    if(side.lengthSq()<1e-6)side.set(1,0,0);
    side.normalize();norm.crossVectors(t,side).normalize();
    for(let k=0;k<=m;k++){
      const [s,h]=section[k%m];
      pos.push(path[i].x+side.x*s+norm.x*h,path[i].y+side.y*s+norm.y*h,path[i].z+side.z*s+norm.z*h);
      uvs.push(i/(n-1),k/m);
    }
  }
  for(let i=0;i<n-1;i++)for(let k=0;k<m;k++){
    const a=i*(m+1)+k,b=a+1,c=a+m+1,d=c+1;
    idx.push(a,b,c,b,d,c);
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));
  g.setIndex(idx);g.computeVertexNormals();
  return part(g,color,undefined,uv);
}
export function flat(partOrGeometry){
  const g=partOrGeometry.geometry||partOrGeometry;
  const plain=g.index?g.toNonIndexed():g;
  plain.computeVertexNormals();
  if(partOrGeometry.geometry){partOrGeometry.geometry=plain;return partOrGeometry;}
  return plain;
}
export function triangles(parts){
  return parts.reduce((n,{geometry:g})=>n+(g.index?g.index.count:g.attributes.position.count)/3,0);
}
export const v3=(x,y,z)=>new T.Vector3(x,y,z);
export const lerp=T.MathUtils.lerp,smooth=T.MathUtils.smoothstep;
