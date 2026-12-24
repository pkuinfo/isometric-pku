import * as T from 'three';
import {shadowGLSL} from './orbit-shadow.js';

// Campus roads with a measured section (tools/tsinghua/road_sections.py): the carriageway at its
// real width and surface, granite kerbs, and the planted bed behind them, over the class-width strip
// of the street mesh. Metres above the terrain; the street mesh lies at .19.
const ROAD=.215,BED=.27,KERB=.40,KERB_WIDTH=.28;
// kind: 0 concrete, 1 asphalt, 2 planted bed, 3 kerb granite, 4 paint.
const KIND={concrete:0,asphalt:1};

export function sectionMesh({roads,kerbs,beds,frames,aprons},height,uniforms){
  const position=[],normal=[],lane=[],kind=[];
  const at=([x,z],lift)=>[x,height(x,z)+lift,z];
  function quad(a,b,c,d,k,n=[0,1,0],uv=[[0,0],[0,0],[0,0],[0,0]]){
    const corner=[a,b,c,d];
    for(const i of [0,1,2,0,2,3]){position.push(...corner[i]);normal.push(...n);lane.push(...uv[i],uv.half||0);kind.push(k);}
  }
  // Unit normal of a run at point i, turned left of its direction.
  function across(run,i){
    const a=run[Math.max(0,i-1)],b=run[Math.min(run.length-1,i+1)],n=Math.hypot(b[0]-a[0],b[1]-a[1])||1;
    return [-(b[1]-a[1])/n,(b[0]-a[0])/n];
  }
  const shift=(p,n,d)=>[p[0]+n[0]*d,p[1]+n[1]*d];
  for(const road of roads){
    let s=road.from;
    // Two panels across, so the crown follows the terrain between the kerbs.
    for(let i=1;i<road.line.length;i++){
      const a=road.line[i-1],b=road.line[i],na=across(road.line,i-1),nb=across(road.line,i),t=s+Math.hypot(b[0]-a[0],b[1]-a[1]);
      for(const [u,v] of [[-road.half,0],[0,road.half]]){
        const uv=[[s,u],[t,u],[t,v],[s,v]];uv.half=road.half;
        quad(at(shift(a,na,u),ROAD),at(shift(b,nb,u),ROAD),at(shift(b,nb,v),ROAD),at(shift(a,na,v),ROAD),KIND[road.surface],[0,1,0],uv);
      }
      s=t;
    }
  }
  for(const bed of beds)for(let i=1;i<bed.length;i++)
    quad(at(bed[i-1][0],BED),at(bed[i][0],BED),at(bed[i][1],BED),at(bed[i-1][1],BED),2);
  // Kerb stones: the face to the road, the top and the back, closed across each end.
  function kerb(run,side){
    for(let i=1;i<run.length;i++){
      const a=run[i-1],b=run[i],na=across(run,i-1),nb=across(run,i),A=shift(a,na,side*KERB_WIDTH),B=shift(b,nb,side*KERB_WIDTH);
      quad(at(a,.1),at(b,.1),at(b,KERB),at(a,KERB),3,[-side*na[0],0,-side*na[1]]);
      quad(at(a,KERB),at(b,KERB),at(B,KERB),at(A,KERB),3);
      quad(at(A,.1),at(B,.1),at(B,KERB),at(A,KERB),3,[side*na[0],0,side*na[1]]);
    }
    for(const [i,sign] of [[0,1],[run.length-1,-1]]){
      const n=across(run,i),p=run[i],q=shift(p,n,side*KERB_WIDTH);
      quad(at(p,.1),at(q,.1),at(q,KERB),at(p,KERB),3,[-n[1]*sign,0,n[0]*sign]);
    }
  }
  for(const run of kerbs){
    // Which side of the run is away from the carriageway: the one farther from the nearest centreline point.
    const p=run[run.length>>1],n=across(run,run.length>>1);
    let best=Infinity,centre=null;
    for(const road of roads)for(const q of road.line){const d=(q[0]-p[0])**2+(q[1]-p[1])**2;if(d<best){best=d;centre=q;}}
    kerb(run,(p[0]-centre[0])*n[0]+(p[1]-centre[1])*n[1]>0?1:-1);
  }
  // A bed's two ends are kerbed across as well (the pale bars between bed and side road in the image).
  for(const bed of beds)for(const [i,j] of [[0,1],[bed.length-1,bed.length-2]]){
    const [a,b]=bed[i],[c]=bed[j],n=Math.hypot(b[0]-a[0],b[1]-a[1])||1,left=[-(b[1]-a[1])/n,(b[0]-a[0])/n];
    kerb([a,b],(c[0]-a[0])*left[0]+(c[1]-a[1])*left[1]>0?1:-1);
  }
  for(const p of aprons)quad(...p.map(v=>at(v,.205)),1);
  for(const p of frames)for(let i=0;i<4;i++){
    const a=p[i],b=p[(i+1)%4],n=across([a,b],0),w=.06;
    const parts=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/4),mix=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
    for(let k=0;k<parts;k++){
      const c=mix(k/parts),d=mix((k+1)/parts);
      quad(at(shift(c,n,-w),.14),at(shift(d,n,-w),.14),at(shift(d,n,w),.14),at(shift(c,n,w),.14),4);
    }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(position,3));
  g.setAttribute('normal',new T.Float32BufferAttribute(normal,3));
  g.setAttribute('lane',new T.Float32BufferAttribute(lane,3));
  g.setAttribute('kind',new T.Float32BufferAttribute(kind,1));
  return new T.Mesh(g,new T.ShaderMaterial({uniforms,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,
    vertexShader:`attribute vec3 lane;attribute float kind;varying vec3 p,vNormal,vLane;varying float vKind;
      void main(){p=position;vNormal=normal;vLane=lane;vKind=kind;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`${shadowGLSL}
      varying vec3 p,vNormal,vLane;varying float vKind;uniform bool waterMask;
      // Share of a pixel footprint f centred at offset d covered by a joint of width w.
      float joint(float d,float w,float f){f=max(f,1e-4);return clamp((min(d+f*.5,w*.5)-max(d-f*.5,-w*.5))/f,0.,1.);}
      void main(){
        float px=max(length(dFdx(p.xz)),length(dFdy(p.xz)));
        vec3 c;float rough=.9;
        if(vKind<.5){
          // Cast concrete (the 2024 photo on this road): warm grey slabs in two lanes, 5 m long, dark
          // tarred joints down the middle and between slabs, and a gutter strip .5 m from each kerb.
          vec2 f=fwidth(vLane.xy);
          float slab=grainNoise(vec2(floor(vLane.x/5.),step(0.,vLane.y)))-.5;
          c=asphaltDetail(vec3(.535,.52,.49),p.xz,px)*(1.+.05*slab);
          float line=max(joint(vLane.y,.05,f.y),joint(vLane.z-.5-abs(vLane.y),.03,f.y));
          line=max(line,joint(abs(fract(vLane.x/5.+.5)-.5)*5.,.04,f.x));
          c*=1.-.45*line;
        }else if(vKind<1.5)c=asphaltDetail(vec3(.375,.38,.375),p.xz,px);
        else if(vKind<2.5){
          // Earth and low planting under the trees: bare and brown in winter, green when in leaf.
          float cover=softNoise(p.xz*.9)*.6+softNoise(p.xz*3.1)*.4;
          c=mix(vec3(.33,.29,.23),mix(vec3(.40,.38,.25),vec3(.30,.40,.19),envPhenology.x),.25+.5*mix(cover,.5,smoothstep(.15,1.,px)));
          rough=1.;
        }else if(vKind<3.5)c=vec3(.53,.525,.505);
        else c=vec3(.80,.79,.75);
        vec3 lit=surfaceLight(c,p,normalize(vNormal),.42,vKind>1.5 && vKind<2.5?.4:.82,1.,rough,.02);
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`}));
}
