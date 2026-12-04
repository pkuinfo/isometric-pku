import {courtyards} from './gongzi-precinct.js';
import {balustrade} from '../lib/timber.js';

// 近春园 island (荒岛) in the 荷塘: the map had 临漪榭 (way/1059178271) and an unnamed hall
// (way/1359847314) as 9 m flat-roofed three-storey boxes ("类型默认估高"). They are single-storey
// garden buildings: Moonlit_pond_of_Tsinghua_University.jpg (Commons, CC BY-SA 4.0) shows 临漪榭 as
// a grey-tiled hall with red columns and lattice on a stone base right at the water, a white stone
// balustrade along the bank; Esri World Imagery (reference only) shows small pitched grey roofs
// under the island's trees. Plans are the OSM outlines split into rectangles: the 17.8 × 7.2 m main
// hall faces the pond on the north (lattice both sides, as a 榭), a 4.2 m wide wing runs south along
// its west end, the 13.5 × 9.9 m hall east of it faces south. Eave, ridge, bay and the balustrade
// length are estimates (the shared 工字厅 hall: eave 3.4 m on a 0.45 m base).
const IDS=['way/1059178271','way/1359847314'];

export default {
  id:'thu-jinchun-island',campus:'thu',replaces:IDS,
  build(ctx){
    const {THREE:T,detail}=ctx;
    // Rows relative to the 临漪榭 bounds centre (789.1, −923.1): [cx,cz,len,depth,deg,front,own].
    const g=courtyards(ctx,{halls:[
      [2.1,6.9,17.8,7.2,-.7,1,{front:-1,both:true}],
      [-8.85,-2.45,16.3,4.2,89.3,1,{front:1}],
      [49.7,-12.8,13.5,9.9,-.3,1,{front:1}],
    ]});
    if(detail>0){
      // White stone balustrade on the pond edge in front of the hall (photo; length estimated).
      const rail=balustrade([-6.6,11.2],[11.1,11.4],0,detail,'#dcd8cc');
      g.add(ctx.merge(rail,ctx.material({snow:.8,flat:true})));
    }
    return g;
  },
};
