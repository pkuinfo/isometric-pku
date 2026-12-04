// 石舫遗迹 at the south tip of the lake island: modelled on the Summer Palace 清晏舫, the timber
// superstructure burned in 1860 and only the two-tier stone hull remains, with four carved stone
// screens bearing a poem. Source: https://zys.pku.edu.cn/wwbh/wwxx/6bazys386.htm. Hull length
// (≈ 20 m) follows the voxel footprint; the hull is pointed toward the lake (south).
import {box,prism} from '../lib/geometry.js';
import {balustrade} from '../lib/timber.js';

const STONE='#b4b0a5',DARK='#8e8a80';

export default {
  id:'pku-stone-boat',campus:'pku',replaces:['way/272349094'],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const group=new T.Group();
    group.position.set(anchor.center.x,anchor.ground,anchor.center.z);
    const L=Math.min(anchor.size.z,21),W=5.2,parts=[];
    // Hull outline: bow to the south (+z), square stern to the north.
    const hull=s=>[[-W/2*s,-L/2*s],[W/2*s,-L/2*s],[W/2*s,L*.22*s],[W*.3*s,L*.42*s],[0,L/2*s],[-W*.3*s,L*.42*s],[-W/2*s,L*.22*s]];
    parts.push(prism(hull(1),.9,DARK,0,-.2,0));
    parts.push(prism(hull(.92),.5,STONE,0,.7,0));
    parts.push(prism(hull(.8),.25,'#c2beb3',0,1.2,0));
    // Four stone screens (two each side) and a low rail round the deck.
    for(const sx of [-1,1])for(const z of [-L*.3,L*.05])parts.push(box(.25,1.5,1.6,STONE,sx*W*.33,1.45,z));
    if(detail>0){
      parts.push(...balustrade([-W*.4,-L*.46],[-W*.4,L*.2],1.45,detail,STONE));
      parts.push(...balustrade([W*.4,-L*.46],[W*.4,L*.2],1.45,detail,STONE));
      parts.push(...balustrade([-W*.4,-L*.46],[W*.4,-L*.46],1.45,detail,STONE));
    }
    // Jetty to the island shore (north).
    parts.push(box(2.4,.6,4,DARK,0,-.1,-L/2-2));
    group.add(ctx.merge(parts,ctx.material({snow:.7,wet:.5,flat:true})));
    return group;
  },
};
