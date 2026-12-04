// Search / place-list camera: pick the orbit (azimuth, pitch) from which the searched
// building is actually visible. A local height field (1.5 m cells) is rasterised from the
// campus overview meshes, hand-built landmark boxes and tree crowns around the target; rays
// from points on the target's camera-facing walls and roof are marched toward the camera for
// a small set of candidate views around the preferred one (its front / entrance side). The
// cheapest view wins: occlusion first, then how far it turns or tilts away from the preferred.

const CELL=1.5;
// Eaves, parapets and rebuilt landmark roofs stand a little above the overview voxels.
const MARGIN=2;

// sources: {meshes:[{position:Float32Array, owner:Float32Array|Uint16Array, models}], boxes:[{id,bounds}],
//   trees:[[x,z,crownTop,crownBottom,radius]]}; exclude: Set of model ids that are the target itself.
export function heightField(sources,cx,cz,radius,exclude){
  const n=Math.ceil(2*radius/CELL),x0=cx-radius,z0=cz-radius;
  const solid=new Float32Array(n*n).fill(-1e4),crown=new Float32Array(n*n).fill(-1e4),crownLow=new Float32Array(n*n).fill(1e4);
  const cellOf=(x,z)=>[Math.floor((x-x0)/CELL),Math.floor((z-z0)/CELL)];
  const fill=(ax,az,bx,bz,top,inside)=>{
    const [i0,j0]=cellOf(ax,az),[i1,j1]=cellOf(bx,bz);
    for(let j=Math.max(0,j0);j<=Math.min(n-1,j1);j++)for(let i=Math.max(0,i0);i<=Math.min(n-1,i1);i++){
      if(inside && !inside(x0+(i+.5)*CELL,z0+(j+.5)*CELL))continue;
      const k=j*n+i;if(top>solid[k])solid[k]=top;
    }
  };
  for(const {position:p,owner,models} of sources.meshes){
    const skip=new Uint8Array(models.length);
    models.forEach((m,i)=>{if(exclude.has(m.id))skip[i]=1;});
    for(let v=0;v+8<p.length;v+=9){
      const ax=p[v],az=p[v+2],bx=p[v+3],bz=p[v+5],qx=p[v+6],qz=p[v+8];
      const minX=Math.min(ax,bx,qx),maxX=Math.max(ax,bx,qx),minZ=Math.min(az,bz,qz),maxZ=Math.max(az,bz,qz);
      if(maxX<x0 || minX>x0+n*CELL || maxZ<z0 || minZ>z0+n*CELL)continue;
      if(skip[owner[v/3]])continue;
      const area=(bx-ax)*(qz-az)-(qx-ax)*(bz-az);
      // Walls (zero plan area) add nothing a roof does not; collapsed (hidden) models are points.
      if(Math.abs(area)<1e-4)continue;
      const top=Math.max(p[v+1],p[v+4],p[v+7]);
      if(maxX-minX<CELL && maxZ-minZ<CELL){fill(minX,minZ,maxX,maxZ,top);continue;}
      const s=Math.sign(area);
      fill(minX,minZ,maxX,maxZ,top,(x,z)=>
        s*((bx-ax)*(z-az)-(x-ax)*(bz-az))>=-.6 && s*((qx-bx)*(z-bz)-(x-bx)*(qz-bz))>=-.6 && s*((ax-qx)*(z-qz)-(x-qx)*(az-qz))>=-.6);
    }
  }
  for(const {id,bounds:b} of sources.boxes||[]){
    if(exclude.has(id))continue;
    // Axis-aligned boxes over-cover rotated plans; shrink them a little.
    const sx=(b[3]-b[0])*.08,sz=(b[5]-b[2])*.08;
    fill(b[0]+sx,b[2]+sz,b[3]-sx,b[5]-sz,b[4]);
  }
  for(const [x,z,top,low,r] of sources.trees||[]){
    if(Math.abs(x-cx)>radius+r || Math.abs(z-cz)>radius+r)continue;
    const [i0,j0]=cellOf(x-r,z-r),[i1,j1]=cellOf(x+r,z+r);
    for(let j=Math.max(0,j0);j<=Math.min(n-1,j1);j++)for(let i=Math.max(0,i0);i<=Math.min(n-1,i1);i++){
      const dx=x0+(i+.5)*CELL-x,dz=z0+(j+.5)*CELL-z;if(dx*dx+dz*dz>r*r)continue;
      const k=j*n+i;crown[k]=Math.max(crown[k],top);crownLow[k]=Math.min(crownLow[k],low);
    }
  }
  return {n,x0,z0,solid,crown,crownLow};
}

// Fraction (0-1) of the target hidden from a camera at azimuth a / pitch t (degrees; azimuth 0 =
// camera south of the target looking north). box = [x0,y0,z0,x1,y1,z1] of the target.
export function occlusion(field,box,a,t,trees=true){
  const r=Math.PI/180,ca=Math.cos(t*r);
  const v=[Math.sin(a*r)*ca,Math.sin(t*r),Math.cos(a*r)*ca];
  const [bx0,by0,bz0,bx1,by1,bz1]=box,h=Math.max(1,by1-by0);
  const samples=[];
  const wall=(nx,nz,ax,az,bx,bz)=>{
    const facing=nx*v[0]+nz*v[2];
    if(facing<.12)return;
    // Entrances and the ground floor matter most: lower rows weigh more.
    for(let i=0;i<5;i++)for(const [f,weight] of [[0,2],[.3,1.2],[.65,.7]]){
      const s=(i+.5)/5,base=Math.min(1.5,h*.3);
      samples.push([ax+(bx-ax)*s+nx*.6,by0+base+(h-base)*f*.9,az+(bz-az)*s+nz*.6,facing*weight]);
    }
  };
  wall(0,1,bx0,bz1,bx1,bz1);wall(0,-1,bx0,bz0,bx1,bz0);wall(1,0,bx1,bz0,bx1,bz1);wall(-1,0,bx0,bz0,bx0,bz1);
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)samples.push([bx0+(bx1-bx0)*(i+.5)/3,by1+.3,bz0+(bz1-bz0)*(j+.5)/3,.35]);
  const {n,x0,z0,solid,crown,crownLow}=field;
  let peak=-1e4;for(let k=0;k<solid.length;k++){if(solid[k]>peak)peak=solid[k];if(crown[k]>peak)peak=crown[k];}
  const step=CELL*.7/Math.max(.2,Math.hypot(v[0],v[2]));
  let hidden=0,total=0;
  for(const [sx,sy,sz,w] of samples){
    let blocked=0;
    for(let d=step;;d+=step){
      const x=sx+v[0]*d,y=sy+v[1]*d,z=sz+v[2]*d;
      if(y>peak)break;
      const i=Math.floor((x-x0)/CELL),j=Math.floor((z-z0)/CELL);
      if(i<0 || j<0 || i>=n || j>=n)break;
      const k=j*n+i;
      if(y<solid[k]+MARGIN){blocked=1;break;}
      if(trees && y<crown[k] && y>crownLow[k]){blocked+=.3;if(blocked>=1){blocked=1;break;}}
    }
    hidden+=blocked*w;total+=w;
  }
  return total?hidden/total:0;
}

// Searched places never open steeper than this: at 45–55° a small hall was all roof.
export const FOCUS_MAX_PITCH=35;

// Best (azimuth, pitch) near the preferred one. Occluders are avoided by turning first (pitch is
// capped low so facades stay readable), up to turnLimit degrees either way.
export function clearView(field,box,azimuth,pitch,{turn=true,maxPitch=FOCUS_MAX_PITCH,turnLimit=45}={}){
  const turns=turn?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter(d=>Math.abs(d)<=turnLimit):[0];
  const pitches=[pitch];for(let t=Math.ceil((pitch+1)/5)*5;t<=maxPitch;t+=5)pitches.push(t);
  let best={azimuth,pitch,hidden:occlusion(field,box,azimuth,pitch),cost:0};
  best.cost=best.hidden;
  if(best.hidden<.08)return best;
  for(const da of turns)for(const t of pitches){
    if(!da && t===pitch)continue;
    const hidden=occlusion(field,box,azimuth+da,t);
    const cost=hidden+.0045*Math.abs(da)+.006*(t-pitch);
    if(cost<best.cost)best={azimuth:azimuth+da,pitch:t,hidden,cost};
  }
  return best;
}
