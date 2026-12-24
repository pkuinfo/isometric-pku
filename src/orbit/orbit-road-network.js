import {CARRIAGEWAY, CAMPUS_ROAD} from './road-markings.js';

// Each corridor has a sequence of measured cross-sections and explicit openings.
// Lanes are continuous in road coordinates even on bends and through width transitions.
export function municipalStreets(corridors,draw){
  const {band,stroke,crossing,polygon,guideArrow}=draw;
  for(const road of corridors){
    const rows=road.sections, horizontal=road.axis==='x',cheng=road.name==='成府路';
    const xy=(s,o)=>horizontal?[s,o]:[o,s];
    const open=s=>road.openings.some(([a,b])=>s>=a && s<=b);
    const samples=(row,side,ratio)=>{
      const [s,left,l,r,right]=row;
      return xy(s,side<0?left+(l-left)*ratio:r+(right-r)*ratio);
    };
    for(const link of road.links){
      const walk=link.kind==='footway',bike=link.kind==='cycleway';
      draw.link(link.points,walk?2.2:bike?3.3:link.kind==='service'?4.2:6,walk?'#b9b2a2':CAMPUS_ROAD,walk?2:1);
    }
    const sideOpen=(index,s)=>road.shoulderOpenings[index].some(([a,b])=>s>=a && s<=b);
    let runs=new Map();
    function line(key,type,p){
      if(!runs.has(key))runs.set(key,{type,points:[]});
      runs.get(key).points.push(p);
    }
    function flush(keep=new Set()){
      for(const [key,value] of runs)if(!keep.has(key)){
        if(value.points.length>=2)stroke(value.type,value.points);
        runs.delete(key);
      }
    }
    for(let i=0;i<rows.length;i++){
      const [s,a,l,r,b]=rows[i];
      if(i){
        const [prev,A,L,R,B]=rows[i-1],mid=(s+prev)/2;
        const ribbon=(aa,bb,cc,dd,color,lift,kind)=>band(xy(prev,aa),xy(prev,bb),xy(s,cc),xy(s,dd),color,lift,kind);
        ribbon(A,B,b,a,CARRIAGEWAY,.09,1);
        {
          // 颐和园路's median is planted (turf, hedges and trees in photos and imagery): lawn, not
          // the asphalt-shaded pale swatch it was; 成府路's is a paved island.
          if(!open(mid) && (R-L>.45 || r-l>.45)){
            ribbon(L,R,r,l,cheng?'#b5b2a5':'#7b9055',.115,cheng?2:5);
            // Kerbs of the island: a pale 20 cm upstand line on each side.
            if(!cheng && R-L>1.2 && r-l>1.2){ribbon(L,L+.2,l+.2,l,'#b7b2a3',.125,0);ribbon(R-.2,R,r,r-.2,'#b7b2a3',.125,0);}
          }
          // The west-gate footway is pinched between the trees and the road.
          // Interpolate its sampled widths along this side instead of extending a broad uniform pavement.
          if(!horizontal && !sideOpen(1,mid)){
            const width=z=>z<135?1.15+.8*Math.max(0,(z+460)/595):2.1;
            ribbon(B,B+width(prev),b+width(s),b,'#b8ad9c',.074,2);
          }else if(cheng){
            // Physically separate cycling tracks behind the narrow roadside islands.
            for(const sign of [-1,1]){
              if(sideOpen(sign<0?0:1,mid))continue;
              const j=sign<0?A:B,k=sign<0?a:b;
              ribbon(j,j+sign*1.5,k+sign*1.5,k,'#a4a58a',.092,1);
              ribbon(j+sign*1.5,j+sign*4.7,k+sign*4.7,k+sign*1.5,'#999a93',.087,1);
            }
          }
        }
      }
      if(open(s)){flush();continue;}
      const keys=new Set();
      function add(key,type,point){keys.add(key);line(key,type,point);}
      if(r-l<.45)add('center','opposing',xy(s,(r+l)/2));
      for(const side of [-1,1]){
        const edge=side<0?a:b;
        if(!sideOpen(side<0?0:1,s))add('edge'+side,'edge',xy(s,edge-side*.28));
        const divided=road.dividedRuns.some(([dir,start,end])=>dir===side && s>=start && s<=end);
        if(divided){
          const lanes=road.dividedLanes;
          for(let j=1;j<lanes;j++)
            add(side+'lane'+j,'lane',samples(rows[i],side,j/lanes));
        }else if(horizontal){
          add('cycle'+side,'edge',xy(s,edge-side*2.65));
        }
        if(i%22===12){
          const dir=(horizontal?1:-1)*side;
          guideArrow(samples(rows[i],side,.5),horizontal?[dir,0]:[0,dir]);
        }
      }
      flush(keys);
    }
    flush();
    for(const s of road.crossingStations){
      const i=rows.findIndex(r=>r[0]>=s);
      if(i<=0)continue;
      const p=rows[i-1],q=rows[i],t=(s-p[0])/(q[0]-p[0]);
      const at=k=>p[k]+t*(q[k]-p[k]);
      const spans=at(3)-at(2)>1?[[at(1),at(2)],[at(3),at(4)]]:[[at(1),at(4)]];
      for(const [a,b] of spans)crossing([xy(s,a+.25),xy(s,b-.25)],4);
      for(const side of [-1,1]){
        const dir=(horizontal?1:-1)*side,station=s-dir*4.1;
        const aa=side<0?at(1):at(3),bb=side<0?at(2):at(4);
        stroke('stop',[xy(station,aa+.25),xy(station,bb-.25)]);
      }
    }
    // Striped nose visible ahead of the planted median south of the campus west gate.
    if(!horizontal){
      const tip=rows.find(r=>r[0]>=144),base=rows.find(r=>r[0]>=168);
      const start=(tip[2]+tip[3])/2,end=(base[2]+base[3])/2;
      const p=t=>xy(tip[0]+(base[0]-tip[0])*t,start+(end-start)*t);
      for(let i=1;i<11;i++){
        const t=i/11,[x,z]=p(t),half=t*1.75;
        polygon([[x-half,z+.85],[x+half,z-.85],[x+half,z-.55],[x-half,z+1.15]],'#e2decd',.158);
      }
    }
  }
}

export function campusStreets(data,draw){
  const {stroke,polygon,profile,atDistance,flat,quad,beam}=draw;
  for(const edge of data.edges)stroke('seam',edge);
  for(const line of data.observedEdges)stroke('curbJoint',line);
  for(const site of data.parking)polygon(site.ring,'#96948b',.074);
  for(const site of data.bikes)polygon(site.ring,'#b2aa9b',.074);
  for(const site of data.parking)for(const stripe of site.rows)stroke('parking',stripe);
  for(const site of data.bikes)for(const [a,b] of site.rows){
    const l=flat(...a,.73),r=flat(...b,.73);
    beam(flat(...a,.07),l,.052,'#827e72');beam(l,r,.052,'#a29e92');beam(r,flat(...b,.07),.052,'#827e72');
  }
  for(const flight of data.stairs){
    const path=profile(flight.points,1.25),length=path.at(-1).d;
    const count=flight.count||Math.max(2,Math.round(length/.43));
    const ends=(p,lift)=>[-1,1].map(s=>flat(p.x+s*p.nx*flight.width/2,p.z+s*p.nz*flight.width/2,lift));
    let prev=ends(path[0],.085),lastLevel;
    for(let j=1;j<=count;j++){
      const next=ends(atDistance(path,j*length/count),.085);
      const y=Math.max(...[...prev,...next].map(v=>v[1]));
      const up=([x,,z],height)=>[x,height,z];
      quad(up(prev[0],y),up(prev[1],y),up(next[1],y),up(next[0],y),j%2?'#b1aa97':'#b9b19e');
      if(lastLevel!==undefined)quad(up(prev[0],lastLevel),up(prev[1],lastLevel),up(prev[1],y),up(prev[0],y),'#948d7c');
      lastLevel=y;prev=next;
    }
  }
  for(const item of data.fixtures){
    const [x,z]=item.p;
    if(item.type==='bollard'){beam(flat(x,z,.04),flat(x,z,.85),.18,'#787971');continue;}
    const [dx,dz]=item.dir,at=(along,side,y)=>flat(x+along*dx-side*dz,z+along*dz+side*dx,y);
    // Beijing stop (photos of 中关村北大街 / 海淀路 stops): a tall stop column with the route boards
    // at the kerb end, and where mapped a shelter: a 6 m canopy, thick and pale grey, on grey steel
    // posts, with a glazed back wall, an advertising light box at one end and a bench.
    beam(at(-3.4,0,0),at(-3.4,0,2.9),.12,'#6f777a');
    quad(at(-3.4,-.05,1.7),at(-3.4,.55,1.7),at(-3.4,.55,2.85),at(-3.4,-.05,2.85),'#c9cfd2');
    beam(at(-3.4,.25,2.86),at(-3.4,.25,2.98),.62,'#3f6f9a');
    if(item.shelter){
      const back=.95,front=-.35,top=2.55;
      for(const s of [-2.8,0,2.8]){beam(at(s,back,0),at(s,back,top),.1,'#737a7d');beam(at(s,front+.15,0),at(s,front+.15,top),.08,'#737a7d');}
      // Canopy: a 20 cm box, overhanging the posts.
      const c=(u,v,y)=>at(u,v,y);
      quad(c(-3.1,front-.25,top+.2),c(3.1,front-.25,top+.2),c(3.1,back+.25,top+.2),c(-3.1,back+.25,top+.2),'#c8cbca');
      quad(c(-3.1,front-.25,top),c(3.1,front-.25,top),c(3.1,back+.25,top),c(-3.1,back+.25,top),'#8e9394');
      for(const [u0,v0,u1,v1] of [[-3.1,front-.25,3.1,front-.25],[-3.1,back+.25,3.1,back+.25],[-3.1,front-.25,-3.1,back+.25],[3.1,front-.25,3.1,back+.25]])
        quad(c(u0,v0,top),c(u1,v1,top),c(u1,v1,top+.2),c(u0,v0,top+.2),'#aeb2b2');
      // Glazed back wall (tinted, low contrast) and the light box at the downstream end.
      quad(at(-2.8,back,.25),at(2.8,back,.25),at(2.8,back,2.2),at(-2.8,back,2.2),'#93a3a6');
      for(const v of [back-.12,back+.12])quad(at(2.15,v,.1),at(2.8,v,.1),at(2.8,v,2.1),at(2.15,v,2.1),'#d9dcd4');
      quad(at(2.15,back-.12,2.1),at(2.8,back-.12,2.1),at(2.8,back+.12,2.1),at(2.15,back+.12,2.1),'#9ea3a3');
    }
    if(item.bench || item.shelter)beam(at(-1.6,.55,.46),at(1.6,.55,.46),.38,'#8a8f90');
  }
}
