// 花神庙山门 (慈济寺山门) on the south shore of 未名湖. The PKU-3D voxel model carries its own ground:
// a 47 × 30 m grey base slab and a cream plaza that ran out over the water as a flat tilted
// rectangle (critique round 2 #5, where it was taken for the 钟亭 mound — the 钟亭 model is 210 m
// further west, heritage/bell-pavilion, and has no slab). The registry clip cuts that ground away
// everywhere except under the gate, so the mapped terrain, lawn and lake show; this module adds the
// rough rubble-stone edging (驳岸) of the shore below the gate: grey granite blocks 0.4–1.1 m set
// along the mapped shoreline (OSM relation/21716245, simplified), as on every 未名湖 photo
// (refs/pku-boya-lake/*: rock revetment 0.4–0.8 m above the water, #8A8680). Stone sizes, spacing
// and colour jitter are estimates.

const SHORE=[[50.0,-78.4],[46.8,-82.3],[41.9,-90.4],[39.3,-93.0],[31.1,-96.4],[26.8,-102.0],[24.2,-103.1],[19.3,-102.5],[17.5,-101.5],[16.6,-99.9],[16.8,-97.8],[15.4,-95.4],[12.7,-93.1],[7.2,-90.8],[4.1,-88.0],[-1.4,-81.1],[-3.0,-80.0],[-6.1,-80.4]];
// Albedo darker than the photo value: the scene light lifts lit stone by ≈ 20 %.
const GREYS=['#6f6c66','#66635e','#77736c','#5e5c58','#7d786f','#6a675f'];

export default {
  id:'pku-huashen-shore',campus:'pku',replaces:[],
  build(ctx){
    const {THREE:T,detail,ground}=ctx;
    const g=new T.Group(),parts=[];
    let s=7;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
    const step=detail>1?.9:detail?1.2:2.2;
    const stone=detail?new T.IcosahedronGeometry(1,0):new T.OctahedronGeometry(1,0);
    for(let i=0;i<SHORE.length-1;i++){
      const [ax,az]=SHORE[i],[bx,bz]=SHORE[i+1],len=Math.hypot(bx-ax,bz-az),n=Math.max(1,Math.round(len/step));
      const nx=-(bz-az)/len,nz=(bx-ax)/len;                  // left normal (≈ toward the water)
      for(let k=0;k<n;k++){
        // Two loose courses: a lower one stepping into the water, an upper one on the bank.
        for(const row of detail?[0,1]:[0]){
        const t=(k+rnd()*.8)/n,off=row?-.5+(rnd()-.5)*.6:.4+(rnd()-.5)*.5;
        const x=ax+(bx-ax)*t+nx*off,z=az+(bz-az)*t+nz*off,r=(detail?.35:.6)+rnd()*(row?.35:.55);
        const m=new T.Matrix4().compose(new T.Vector3(x,ground(x,z)-(row?.1:.45),z),
          new T.Quaternion().setFromEuler(new T.Euler(rnd()*.6,rnd()*6.3,rnd()*.6)),new T.Vector3(r*(1+rnd()*.5),r*(.55+rnd()*.3),r));
        parts.push({geometry:stone,color:GREYS[Math.floor(rnd()*GREYS.length)],matrix:m});
        }
      }
    }
    g.add(ctx.merge(parts,ctx.material({flat:true,snow:.9,wet:.5})));
    return g;
  },
};
