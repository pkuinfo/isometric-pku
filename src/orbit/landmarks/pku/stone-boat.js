// 石舫遗迹 at the south tip of the lake island: the timber superstructure burned in 1860 and only
// the stone hull remains (https://zys.pku.edu.cn/wwbh/wwxx/6bazys386.htm). Photos (Sohu 2021
// "春风又绿未名湖畔", Toutiao 古物寻踪 石舫, $S/r94/ref_shifang_bing2.jpeg) show just that: a low grey
// weathered stone mass in the water, boat-shaped, a flat paved deck people stand on, and a low
// solid carved lip round the bow. No rail, no screens, nothing standing on the deck. Hull length
// (≈ 20 m) follows the voxel footprint; the bow points into the lake (south, +z).
import {prism} from '../lib/geometry.js';

// Albedos darker than the photo greys: the scene light lifts lit stone by ≈ 20 % (huashen-shore.js).
const STONE='#8a8780',WET='#64625d',DECK='#93908a';

export default {
  id:'pku-stone-boat',campus:'pku',replaces:['way/272349094'],
  build(ctx){
    const {THREE:T,anchor}=ctx;
    const group=new T.Group();
    group.position.set(anchor.center.x,anchor.ground,anchor.center.z);
    const L=Math.min(anchor.size.z,21),W=5.2,parts=[];
    // Hull outline: bow to the south (+z), square stern against the island shore (north).
    const hull=s=>[[-W/2*s,-L/2*s],[W/2*s,-L/2*s],[W/2*s,L*.22*s],[W*.3*s,L*.42*s],[0,L/2*s],[-W*.3*s,L*.42*s],[-W/2*s,L*.22*s]];
    parts.push(prism(hull(1),.5,WET,0,-.3,0));        // waterline course, darker and damp
    parts.push(prism(hull(1),.6,STONE,0,.2,0));       // hull side up to the deck
    parts.push(prism(hull(.97),.04,DECK,0,.8,0));     // paved deck
    // Low solid lip round the bow only (photo: carved stone edge, knee height at most).
    const lip=[[W/2,L*.12],[W/2,L*.22],[W*.3,L*.42],[0,L/2],[-W*.3,L*.42],[-W/2,L*.22],[-W/2,L*.12]];
    for(let i=0;i+1<lip.length;i++){
      const [a,b]=[lip[i],lip[i+1]],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz),nx=-dz/len*.28,nz=dx/len*.28;
      const inward=(a[0]+b[0])*nx+(a[1]+b[1])*nz>0?-1:1;
      parts.push(prism([a,b,[b[0]+inward*nx,b[1]+inward*nz],[a[0]+inward*nx,a[1]+inward*nz]],.3,STONE,0,.8,0));
    }
    group.add(ctx.merge(parts,ctx.material({snow:.7,wet:.5,flat:true})));
    return group;
  },
};
