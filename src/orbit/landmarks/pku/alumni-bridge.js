// 校友桥 (1926, 燕京大学校友捐建; 北大文物页 "西门入口向东10米…石桥"): a three-arch round-vault stone
// bridge (三孔圆券石拱桥) ≈ 15 m long × 4 m wide with a humped deck and a 望柱/栏板 balustrade of
// 12 square panels (北大新闻网; the official photo shows 6 panels a side, lotus-capped posts and
// cloud-carved panels). Grey-white weathered marble (#c3bfb4 in the photo, sun), not the bright
// white of the voxel model. The voxel footprint (22.5 × 5.7 m, heritage/alumni-bridge) includes the
// ramps; deck height (≈ 1.1 m hump over the banks), arch spans (3.6 / 2.6 m) and the balustrade
// section are photo estimates (±15 %). Axis east–west, straight behind 西门.
import {box,sphere,loft,v3} from '../lib/geometry.js';
import {wall} from '../lib/classical.js';

const STONE=0xaaa69b,SHADE=0x9a968b,PANEL=0xb8b4a9;

export default {
  id:'pku-alumni-bridge',campus:'pku',replaces:['heritage/alumni-bridge'],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const group=new T.Group();
    const cx=anchor.center.x,cz=anchor.center.z,base=anchor.ground;
    group.position.set(cx,base,cz);
    const span=15,W=4.0,half=anchor.size.x/2;              // ramps reach the voxel extent
    // Bank levels relative to the model base (water) at the two ramp ends.
    const bankW=Math.max(.3,ctx.ground(cx-half,cz)-base),bankE=Math.max(.3,ctx.ground(cx+half,cz)-base);
    // The map's moat is a flat plane at bank level, so the vaults must clear the bank to show at all:
    // deck crown 1.6 m over the bank (real: ≈ 1.5–2 m over the water, the water ≈ 1 m below the banks).
    const bank=Math.max(bankW,bankE),crown=bank+1.6,deckT=.32,body=crown-.35;
    // Deck profile: linear ramps to the abutments, a parabola over the span.
    const y=x=>{
      const a=Math.abs(x);
      if(a<=span/2)return crown-(crown-bank-.5)*(a/(span/2))**2;
      const t=Math.min(1,(a-span/2)/(half-span/2)),end=x<0?bankW:bankE;
      return (bank+.5)*(1-t)+end*t;
    };
    const parts=[],seg=detail>1?20:detail?14:8;
    // Spandrel body with the three vaults (holes from water level), piers implied between them.
    parts.push(wall({w:span,h:body,d:W+.2,color:SHADE,segments:seg,
      openings:[{x:0,w:3.6,h:body-.2,round:true,sill:Math.max(0,bank-.6)},{x:-5.1,w:2.4,h:body-.6,round:true,sill:Math.max(0,bank-.6)},{x:5.1,w:2.4,h:body-.6,round:true,sill:Math.max(0,bank-.6)}]}));
    for(const s of [-1,1])parts.push(box(2.2,body,W+.6,SHADE,s*(span/2+1.1),0,0));   // abutments
    // Humped deck slab swept along the profile, slightly wider than the body.
    const path=[];const n=detail?22:12;
    for(let i=0;i<=n;i++){const x=-half+2*half*i/n;path.push(v3(x,y(x)-deckT,0));}
    parts.push(loft([[-W/2-.15,0],[W/2+.15,0],[W/2+.15,deckT],[-W/2-.15,deckT]],path,STONE));
    // Balustrade: 7 posts a side over the span (6 panels), one more post at each ramp foot.
    const posts=[];for(let i=0;i<=6;i++)posts.push(-span/2+span*i/6);posts.push(-half+.4,half-.4);
    posts.sort((a,b)=>a-b);
    for(const s of [-1,1]){
      const z=s*(W/2-.12);
      for(const x of posts){
        parts.push(box(.28,1.12,.28,STONE,x,y(x),z));
        if(detail>0)parts.push(sphere(.15,STONE,x,y(x)+1.22,z,8,6));
        else parts.push(box(.26,.2,.26,STONE,x,y(x)+1.12,z));
      }
      for(let i=0;i<posts.length-1;i++){
        const a=posts[i],b=posts[i+1],mid=(a+b)/2,len=b-a-.28;
        if(len<.3)continue;
        const ry=Math.atan2(y(b)-y(a),b-a);          // panels follow the deck slope
        const m=new T.Matrix4().makeRotationZ(ry).setPosition(mid,y(mid),z);
        const p=box(len,.78,.12,STONE,0,.1,0);p.matrix=m.clone().multiply(p.matrix);parts.push(p);
        const rail=box(len+.1,.1,.2,STONE,0,.88,0);rail.matrix=m.clone().multiply(rail.matrix);parts.push(rail);
        if(detail>0){                                  // sunk cloud panel on both faces
          for(const f of [-1,1]){const q=box(len*.72,.46,.03,PANEL,0,.26,f*.065);q.matrix=m.clone().multiply(q.matrix);parts.push(q);}
        }
      }
    }
    group.add(ctx.merge(parts,ctx.material({snow:.85,fill:.5,flat:true})));
    return group;
  },
};
