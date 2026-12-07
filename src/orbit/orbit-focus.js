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
// entrance [x,z]: the door the frame is built around; rays from it weigh most.
export function occlusion(field,box,a,t,trees=true,entrance=null){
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
  if(entrance)for(const s of [-3,0,3])for(const y of [1.2,3.5,Math.min(h,8)]){
    const x=entrance[0]+v[2]*s+v[0]*.8,z=entrance[1]-v[0]*s+v[2]*.8;
    samples.push([x,by0+y,z,3]);
  }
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
// The lowest pitch the orbit controls allow (orbit.js maxPolarAngle 70°): wide low halls open here.
export const FOCUS_MIN_PITCH=20;
// A landmark's hand-tuned front (view.tilt) may go lower, down to forecourt eye level as in the
// photos (critique 10 #7, #11, #12, #13: 理教, 六教, 农园, 老馆 opened on their roofs at 20°).
export const FOCUS_LOW_PITCH=14;
// Default pitch of a searched building: low enough that the front is most of the picture.
export const FRONT_PITCH=24;

// Best (azimuth, pitch) near the preferred one. Occluders are avoided by turning first (pitch is
// capped low so facades stay readable), up to turnLimit degrees either way.
// trees:false when crowns in the way are cut anyway (a known front is not given up for a tree).
export function clearView(field,box,azimuth,pitch,{turn=true,maxPitch=FOCUS_MAX_PITCH,turnLimit=45,trees=true,entrance=null}={}){
  const turns=turn?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter(d=>Math.abs(d)<=turnLimit):[0];
  const pitches=[pitch];for(let t=Math.ceil((pitch+1)/5)*5;t<=maxPitch;t+=5)pitches.push(t);
  let best={azimuth,pitch,hidden:occlusion(field,box,azimuth,pitch,trees,entrance),cost:0};
  best.cost=best.hidden;
  if(best.hidden<.08)return best;
  for(const da of turns)for(const t of pitches){
    if(!da && t===pitch)continue;
    const hidden=occlusion(field,box,azimuth+da,t,trees,entrance);
    const cost=hidden+.0045*Math.abs(da)+.006*(t-pitch);
    if(cost<best.cost)best={azimuth:azimuth+da,pitch:t,hidden,cost};
  }
  return best;
}

// Searched places open the way students photograph them: from the forecourt, the entrance in the
// lower-middle of the free band with the façade above it and the roof behind, not the box centre in
// the middle of the screen (critique 7 #1: 理教, 图书馆, 清华学堂 opened on their roofs).
// box = [x0,y0,z0,x1,y1,z1]; azimuth / pitch in degrees (orbit convention); entrance = [x,z] or null
// (then the point where the view ray from the box centre leaves the box, or the centre of a small
// object); aspect = width / height; free = share of the height between the header and the search bar,
// shift = that band's centre above the view centre (fraction of the height); low = how far below the
// band centre the entrance sits (fraction of the band); least = smallest extent. Returns the orbit target and extent.
export function frontFrame(box,azimuth,pitch,{entrance=null,aspect=1,free=1,shift=0,low=.22,extent:fixed=0,least=22,wall=0,roof=1,over:limit=roof}={}){
  const r=azimuth*Math.PI/180,t=pitch*Math.PI/180,dx=Math.sin(r),dz=Math.cos(r),rx=Math.cos(r),rz=-Math.sin(r);
  const cx=(box[0]+box[3])/2,cz=(box[2]+box[5])/2,hx=(box[3]-box[0])/2,hz=(box[5]-box[2])/2;
  let ex=cx,ez=cz;
  if(entrance){[ex,ez]=entrance;}
  else if(Math.max(hx,hz)>10.5){
    // Axis-aligned boxes over-reach rotated plans along a diagonal: stop a little short of the edge.
    const s=.92*Math.min(Math.abs(dx)>1e-3?hx/Math.abs(dx):1e9,Math.abs(dz)>1e-3?hz/Math.abs(dz):1e9);
    ex=cx+dx*s;ez=cz+dz*s;
  }
  let x0=0,x1=0,top=0;
  for(const x of [box[0],box[3]])for(const z of [box[2],box[5]])for(const y of [box[1],box[4]]){
    const px=x-ex,pz=z-ez,sx=px*rx+pz*rz;
    x0=Math.min(x0,sx);x1=Math.max(x1,sx);
    top=Math.max(top,-(px*dx+pz*dz)*Math.sin(t)+(y-box[1])*Math.cos(t));
  }
  // Wide fronts may overflow a portrait phone's sides; a long range seen from a door near one end
  // (清华学堂's corner pavilion, the old library's stair) is framed on the door, not the whole range.
  // The whole building fits above the entrance unless that would shrink the façade too far.
  const width=Math.min(x1-x0,entrance?90:1e9);
  // A phone's place card leaves a shorter band (free ≈ .58 instead of ≈ .8): the cap on shrinking
  // grows with it, so a tall front (大礼堂's dome) is not cut at the header (critique 30 #1).
  const byWidth=1.08*width/Math.max(aspect,.8),byHeight=top/((.47+low)*free);
  let extent=fixed || Math.max(least,byWidth,Math.min(byHeight,1.5*Math.max(byWidth,40)*Math.max(1,.75/free)));
  // Roof share (critique 9 #1): above the front wall's eave (wall m, default the box height) the frame
  // shows roof, up to the box's far edge. A deep hall seen on a tall phone was 45–60 % roof; once the
  // share passes `limit` the frame closes in on the front until the roof is at most `roof` of it, and
  // when that would come closer than `least`, the entrance rises toward the middle instead (more
  // forecourt, as in the photos, which are taken from there).
  const eave=(wall || box[4]-box[1])*Math.cos(t),over=Math.max(0,top-eave);
  let ye=shift-low*free;
  const above=e=>Math.max(0,(.5-ye)*e-eave)/e,own=e=>Math.min(over/e,above(e));
  const before=[own(extent),above(extent)];
  if(before[0]>limit){
    extent=Math.max(least,Math.min(extent,eave/Math.max(.05,.5-ye-roof)));
    if(above(extent)>roof)ye=Math.min(shift+.08,.5-roof-eave/extent);
  }
  // The building's middle pulls the frame sideways, but the entrance stays in the middle third.
  const seen=extent*aspect,side=Math.max(-seen/6,Math.min(seen/6,(x0+x1)/2));
  // Ground point under the band position: the entrance is u metres in front of the target.
  const u=-ye*extent/Math.max(.2,Math.sin(t));
  return {target:[ex-dx*u+rx*side,box[1],ez-dz*u+rz*side],extent,entrance:[ex,ez],width:x1-x0,roof:[...before,above(extent)]};
}
