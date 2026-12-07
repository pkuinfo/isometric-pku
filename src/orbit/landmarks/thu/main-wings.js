import {walls,coping,offset,bayTexture,glass} from '../lib/massing.js';
import {deck,gear,roofMaterial} from '../lib/roof.js';

// 西主楼 / 东主楼, the 西配楼 / 东配楼 wings and the four 过街楼 links of the 主楼 ensemble (1956–58):
// one continuous cream-stone Soviet composition with the central 主楼 landmark (critique #6, where
// they rendered as grey generic boxes). From West_wing_of_main_building_of_Tsinghua_University.jpg
// and East_wing_… (CC BY-SA 4.0): five storeys of grey-beige stone cladding (#CFC5B2 in daylight) on a
// granite-grey base, pilaster strips between regular single windows with pale frames and a 3-light
// transom, a white cornice band and flat roofs. Footprints from OSM; the links are taken at four
// storeys and every block at a 3.6 m storey — estimates.
const PARTS=[
  ['way/79699846',19.6,[[-14.8,59.6],[-25.1,60.0],[-26.8,60.1],[-27.5,43.4],[11.3,41.9],[10.0,11.1],[-13.8,12.0],[-14.3,-2.2],[9.1,-3.1],[7.8,-45.2],[-29.8,-43.8],[-30.4,-58.6],[7.7,-60.1],[7.9,-54.7],[23.4,-55.3],[23.8,-45.3],[26.2,-45.4],[27.9,-4.1],[28.2,4.5],[30.4,57.8]]],
  ['way/84653294',19.6,[[238.3,49.3],[237.7,34.1],[199.4,35.5],[198.3,7.4],[197.3,-18.6],[196.0,-53.8],[234.1,-55.2],[233.5,-70.2],[193.8,-68.7],[193.9,-64.4],[181.2,-63.9],[181.6,-53.5],[177.2,-53.3],[178.8,-10.3],[179.1,-2.2],[181.1,51.5],[225.7,49.8]]],
  ['way/79699857',15.6,[[27.9,-4.1],[50.9,-5.0],[51.2,3.5],[28.2,4.5]]],
  ['way/79699868',15.6,[[178.8,-10.3],[159.6,-9.6],[159.9,-1.5],[179.1,-2.2]]],
  ['way/743595593',19.6,[[-86.6,98.2],[-85.6,123.6],[-68.9,123.0],[-69.1,119.9],[-25.1,118.1],[-25.0,121.3],[-11.6,120.8],[-13.1,84.4],[-13.8,84.5],[-24.0,84.9],[-25.7,84.9],[-24.9,104.3],[-68.9,106.0],[-69.2,97.5]]],
  ['way/84653292',19.6,[[239.4,78.3],[226.8,78.8],[224.7,78.9],[225.7,105.7],[242.6,105.1],[242.4,100.5],[298.8,98.4],[299.0,102.6],[316.2,102.0],[315.2,73.8],[298.1,74.4],[298.5,83.3],[240.4,85.5],[240.1,78.3]]],
  ['way/743595592',15.6,[[-14.8,59.6],[-13.8,84.5],[-24.0,84.9],[-25.1,60.0]]],
  ['way/79699858',15.6,[[226.8,78.8],[239.4,78.3],[238.3,49.3],[225.7,49.8]]],
];
export const MAIN_WING_IDS=PARTS.map(p=>p[0]);
const BASE=1.2,STOREY=3.6;

// Shared 3.6 × 3.6 m bay of the 主楼 ensemble: beige stone, a lighter pilaster strip, one window
// with a pale frame, mullion and 3-light transom in a slightly lighter surround.
export function sovietBay(ctx,detail){
  return bayTexture(ctx,{bay:3.6,storey:STOREY,px:detail>1?40:detail?24:12,draw(c,bw,bh){
    // Grey-beige stone (lawn photo Main_building_of_Tsinghua_University.jpg: a warm grey, not the
    // yellow cream the old #c9bea8 rendered as in sun; photo ≈ #CFC5B2 sunlit, painted at ≈ 1/1.3); the pilaster strips cast a shadow both sides.
    c.fillStyle='#a19a8d';c.fillRect(0,0,bw,bh);
    c.fillStyle='#ada699';c.fillRect(0,0,.5,bh);
    c.fillStyle='rgba(0,0,0,.13)';c.fillRect(.5,0,.08,bh);c.fillStyle='rgba(0,0,0,.06)';c.fillRect(bw-.06,0,.06,bh);
    c.fillStyle='rgba(0,0,0,.08)';c.fillRect(0,bh-.04,bw,.04);
    const x=1.05,w=1.7,y=.95,h=2.2;
    c.fillStyle='#b8b2a6';c.fillRect(x-.12,y-.12,w+.24,h+.22);
    glass(c,x,y,w,h,{cols:2,rows:1,frame:'#e6e0d2',bar:.07,color:'rgba(62,74,80,.55)'});
    c.fillStyle='#e6e0d2';c.fillRect(x,y+h*.72,w,.06);c.fillRect(x+w/3,y+h*.72,.05,h*.28);
  }});
}

export default {
  id:'thu-main-wings',campus:'thu',replaces:MAIN_WING_IDS,
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const g=new T.Group(),wall=[],plain=[],decks=[];   // decks: grey membrane roofs (lib/roof.js)
    const map=sovietBay(ctx,detail);
    for(const [,h,pts] of PARTS){
      wall.push(walls(pts,BASE,h,{bay:3.6,storey:STOREY,v0:BASE}));
      plain.push(walls(offset(pts,.06),0,BASE,{color:0xa8a49b}));
      decks.push(deck(pts,h));plain.push(...coping(pts,h-.5,.9,0xdcd4c3,.3,.3),...gear(pts,h,{detail,seed:h|0,heads:0,tank:false,drains:false,rows:1}));
      if(detail>0)plain.push(walls(offset(pts,.12),h-3.0,h-2.8,{color:0xe4ddcc}));
    }
    g.add(ctx.merge(wall,ctx.material({map,flat:true,snow:.4,glow:.8})));
    g.add(ctx.merge(plain,ctx.material({snow:.8,flat:true})),ctx.merge(decks,roofMaterial(ctx)));
    g.position.set(anchor.center.x,anchor.ground,anchor.center.z);
    return g;
  }
};
