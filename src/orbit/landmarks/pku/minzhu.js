// 民主楼 (原燕京大学宁德楼 Ninde Hall, the school of religion; Murphy 1920s), north of 办公楼. Photo
// Commons "北京大學民主樓.jpg" (葉又嘉, CC BY-SA 4.0) of the west front and the voxel model's west steps:
// a tall granite basement with central steps and a pair of stone lions, white plaster ends, four wide
// bays of big red lattice windows (upper and lower storey, a white panel with three carved roundels
// between), a narrow centre bay with the door under a small white canopy, a deep two-tier 彩画 band
// with brackets, grey 筒瓦 庑殿 roof with 正吻 (ridge ≈ 0.64 of the eave). Footprint 17.8 × 38.2 m from
// OSM. Heights from photo proportions: the voxel model's 12.2 m top is too low for the photographed
// roof, ridge ≈ 15 m is an estimate; end and back bays are estimates.
import {hall} from '../lib/yenching.js';

export default {
  id:'pku-minzhu',campus:'pku',replaces:['way/240832218'],
  build(ctx){
    const {anchor}=ctx,L=38.2,D=17.8;
    const front=[[3.5,'wall'],[7,'grid'],[7,'grid'],[3.2,'door'],[7,'grid'],[7,'grid'],[3.5,'wall']];
    const h=hall(ctx,{L,D,plinth:1.5,H:7.2,floor:3.7,beam:1.5,bracket:.8,ridgeY:15,style:'wudian',columns:'all',front,
      ends:[[6,'w2'],[6,'w2'],[6,'w2']],roof:{ridgeLength:26.4},
      entrances:[{side:1,x:0,w:2.6,canopy:true,lions:true}]});
    const group=h.finish();
    group.position.set(-309.45,anchor.ground,-226.0);group.rotation.y=-Math.PI/2+.013;   // local +z = west
    return group;
  },
};
