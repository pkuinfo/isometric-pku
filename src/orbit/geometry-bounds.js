import * as T from 'three';

// Bounds in one pass over the typed array: three's computeBoundingBox/Sphere walk every vertex
// through attribute accessors, which cost ~2 s of main thread per drag over a dense campus.
// The sphere is the box's circumsphere (slightly loose, fine for frustum culling).
export function fastBounds(geometry,position){
  let x0=Infinity,y0=Infinity,z0=Infinity,x1=-Infinity,y1=-Infinity,z1=-Infinity;
  for(let i=0;i<position.length;i+=3){
    const x=position[i],y=position[i+1],z=position[i+2];
    if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;if(z<z0)z0=z;if(z>z1)z1=z;
  }
  if(!(x0<=x1)){geometry.computeBoundingBox();geometry.computeBoundingSphere();return;}
  geometry.boundingBox=new T.Box3(new T.Vector3(x0,y0,z0),new T.Vector3(x1,y1,z1));
  geometry.boundingSphere=new T.Sphere(new T.Vector3((x0+x1)/2,(y0+y1)/2,(z0+z1)/2),Math.hypot(x1-x0,y1-y0,z1-z0)/2);
}

// Axis-aligned box of a flat xyz array, one pass.
export function boxOf(position){
  let x0=Infinity,y0=Infinity,z0=Infinity,x1=-Infinity,y1=-Infinity,z1=-Infinity;
  for(let i=0;i<position.length;i+=3){
    const x=position[i],y=position[i+1],z=position[i+2];
    if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;if(z<z0)z0=z;if(z>z1)z1=z;
  }
  return x0<=x1?new T.Box3(new T.Vector3(x0,y0,z0),new T.Vector3(x1,y1,z1)):new T.Box3();
}
