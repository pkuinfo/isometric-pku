// Lotus (荷花) on the 近春园 荷塘 and in 水木清华池 — the scene of 朱自清's 《荷塘月色》. Photos
// (Commons: The_lotus_pond_in_Tsinghua_University.jpg, Moonlit_pond_of_Tsinghua_University.jpg,
// both CC BY-SA 4.0): in summer the 荷塘 is a near-continuous mass of round leaves (#4E7D3A–#6C9F4A)
// standing ≈ 0.5 m above the water with a few pink flowers; 水木清华池 has smaller patches along its
// edges. Through winter only broken brown stalks stick out of the ice. Cheap layer: clumps of
// alpha-tested 7 m quads (plus gap-filling clumps inside the bed, round 34), each painted as a round clump, (one draw, ≈ 1100 triangles) at points scattered over the OSM pond outlines
// (inset 2.5 m) with a smooth noise mask (≈ 60 % cover on the 荷塘, a shore band on 水木清华池 —
// cover and clump layout are estimates, generated once). The season comes from the scene's leaf
// phenology in the vertex shader: leaves from ≈ June to September, browning in autumn, dry stalks
// otherwise. Off at landmark detail 0 (low tier and overviews).
const PONDS={
  'relation/1260420':{at:[827,-929],p:[2.6,-114.1,-17.6,-108.6,-13.1,-109.1,-10.8,-110.3,-6,-108.9,-1.5,-109.5,2.7,-110.2,7.9,-109.4,11.1,-110.3,14.5,-108.6,-26.7,-105.7,-21.1,-105.5,-19.1,-106.6,-14,-105,-10.9,-107.1,-5,-104.6,-1.6,-104.7,3.6,-106,6.7,-105.5,11.1,-106,54.6,-104.9,56.8,-105.5,62.5,-104.3,-39.4,-100.3,-34.9,-101.4,-30.2,-100.2,-27.6,-102.4,-23.2,-103,-19,-102.3,-14.2,-100.4,-10.4,-102.6,-3.8,-100.5,-2.2,-102,3.9,-101.4,7.2,-102.5,11.6,-102.9,52.1,-100.4,56.9,-100.6,62.6,-100.3,65.9,-100.6,70.7,-102.8,-43.7,-96,-37.4,-98.9,-35.6,-97.8,-29.6,-96.4,-25.1,-97,-23.4,-97.7,-5.4,-98.4,54.4,-97,57.7,-95.9,60.8,-97.3,65.1,-96,71.5,-97.2,75.8,-98.7,80,-96.7,-52.2,-93,-45.9,-92.7,-43.4,-92.6,-39.7,-93.7,-35.4,-94.6,25.2,-94,52.6,-93.7,74.8,-92.1,78.7,-94.3,83.3,-91.7,87.4,-94.3,-48.2,-88.4,-41.7,-87.5,34.1,-89.1,38.3,-88.8,41.3,-88.8,44.5,-88.7,75.1,-89.6,79.7,-89.5,82,-90.2,85.8,-90.5,46.2,-85,76,-83.5,78.8,-84.4,84.4,-83.4,87.9,-84.3,-71.7,-81.4,78.9,-81.9,81.6,-80.6,86,-80.5,90.7,-81.5,-79.4,-75,-75.2,-77.4,-73.8,-77.3,83.2,-75.5,86.2,-76,91.9,-77.4,-59.1,-70.9,88.6,-73.6,91.1,-72.6,-63.5,-67.8,-60.6,-66.5,62.9,-68.2,64.9,-68.3,-69.4,-62.4,-63.8,-64.8,67.3,-62.4,-67.5,-59.9,-64.6,-59,71.1,-60.4,-71.5,-54.6,-67,-55.2,-65,-55.2,69.8,-56,74.9,-55,-85.9,-52,-79.7,-51.7,-75.7,-52,-73.6,-50.3,-67.3,-50.5,74.9,-52.6,-84.4,-48.5,-81.8,-45.6,-76.4,-45.7,-71.4,-48.4,-68.7,-46.8,75,-47,95.7,-45.6,-86.5,-44,-80.1,-43.4,-75.6,-44.1,-71.4,-43.8,-67.4,-42.3,79.9,-43.6,84.3,-41.5,88.1,-43.6,90.1,-43.9,96.7,-43.9,-86.1,-38.6,-82,-38.9,-75.9,-38.2,-71.1,-38.1,-68.2,-38.6,79,-37.9,84.3,-37.6,86.1,-39.1,92,-37.8,95.9,-38.3,-86,-35.1,-81.9,-34.3,-77.1,-35.6,-73.5,-33.2,-68.5,-33.8,81.7,-33.6,88.6,-35.5,92.3,-34,96.8,-33.1,-87.9,-29,-83.9,-29.3,-79.6,-31.4,-77.6,-30,-73.2,-31.2,-67.1,-29.8,84.3,-31,86.5,-31,91.6,-29.3,95.7,-29.4,-88.6,-26.1,-85.2,-24.7,-79.7,-26.1,-75.5,-26.1,-73.5,-25.8,-67.8,-25.4,-65.1,-26.3,84.4,-27.2,88.3,-24.9,91,-25.7,96.8,-27.3,-83.8,-20.8,-79.7,-22.2,-77.1,-22.7,-71.4,-20.8,-68.3,-21.6,-65.5,-22.4,87.1,-22.8,90.8,-21.5,96.1,-23,-88.9,-16.4,-84.4,-16.1,-81.4,-19,-77.8,-18.2,-71.7,-17.5,-67.9,-16.2,-63.6,-18.3,-58.9,-18.4,88.3,-18.3,92.5,-17.4,95.6,-18.1,-87.8,-14,-71.4,-12.2,-68.2,-14.2,-62.5,-14.7,-60.6,-13.2,86.4,-14.4,90.9,-13.2,95.6,-14.4,-71.7,-7.7,-66.7,-10.2,-63.4,-9.4,-58.8,-7.9,85.8,-9.1,92.3,-10.3,96.2,-9.1,-73.6,-4.1,-69.4,-3.6,-64.8,-6,-58.4,-5.3,84.3,-3.8,88.2,-4.5,91.1,-6.2,94.5,-6.1,-73,0.1,-67.5,-1.2,-65.1,-1.5,-60.7,-1,80.2,0.7,82,0.2,86.1,-0.6,90.2,0,96.1,-0.8,-80.6,4.5,-76.7,2.8,-72.3,3.2,-69.6,4.8,-63.3,2.2,-61.2,2.5,78.6,2.5,84,2.1,87.1,3.4,92.1,2.8,97,4.5,99.7,2,-88.8,8.3,-86.1,6.7,-79.7,7.1,-75.9,6.2,-71.7,7.1,-69.6,7.7,75.4,7.9,78.2,7.1,81.8,8.8,87.4,6.2,92.4,7.1,94.2,7.2,-89.9,13,-84.6,10.5,-79.7,10.5,-78,11,-71.4,10.6,69.5,10.6,73.6,12.3,90,13,96.1,10.6,100.2,11.7,-88.3,15.4,-86,16.6,-80.4,17.1,-77.2,15.4,20.4,15.9,24.3,15.9,28.1,15,33.3,16.2,36.3,17.1,39.7,17.1,95,17,100.7,16.1,-90.1,19.5,-86.4,19.3,-79.4,19.4,-27.2,21.6,-8.7,21.3,2.3,20.6,6.9,21.6,10.8,21.5,16.2,19.8,18.9,19.4,23.7,21.5,27.6,19.6,31.5,20.3,35.8,20.2,95.9,19.8,99.9,19,-90.1,25.5,-43.3,22.9,-38.6,24,-35.3,25.6,-29.9,23.8,-25.4,23.2,-21.9,24.6,-18.4,25.2,-12.7,23.9,-8.7,25.8,-4.5,24.6,-1.3,25.6,1.9,23.9,8.4,22.9,12.7,24.5,14.4,25,19.4,24.5,24.5,24.6,29.1,24,33.9,23.8,96.6,24,99.1,24.5,-65.2,28.7,-50.9,29.3,-46.2,28.3,-42.2,27.5,-37.4,28.9,-35.6,29.4,-29.4,29,-25,28.4,-22.9,29.7,-18.2,27.6,-13.8,27.9,-10.5,29.7,-4.2,28.7,-1.4,29.9,3.5,28.9,8.7,28.2,12.2,27.4,14.9,29.6,20.2,29,24,28.1,27.4,28.3,44.6,29.8,49.5,28.8,52.9,28.1,56.4,28.5,100.1,29.9,-41.9,32,-38,32.1,-21.3,31.7,-18.3,32.9,-13.9,32.6,-9.3,31.9,-3.7,31.5,-0.7,32.4,2.9,32.7,7,31.8,11.4,31.8,15.3,32.1,20.3,32.2,23.6,34,45,31.9,49.4,33.2,54.6,33.3,57.5,32.6,62.5,32.9,100.7,32.3,-13.6,36.8,-10.6,35.7,-5.1,37.3,48.4,35.6,52.3,35.8,-92.5,45.7,-88.8,46.1,-85.3,45.6,-98.3,50.7,-94.4,50.7,-89.2,48.3,-84.2,48.7,84,50.9,88.5,50.4,-97.4,54.9,-93.2,53.7,-90.2,52.7,-86.1,52.6,84.3,54.5,88.5,55.3,92.2,52.4,-98.2,56.7,-94,58.8,-89.5,57.2,-86.3,58.1,-81,59,-76.7,59.5,82.4,58.2,88.1,57.9,90.6,58.1,94.3,58.8,-96.1,63.2,-92.8,61.3,-89.7,61.1,-86,61.8,-80.7,63.3,-77.8,63.2,-72.5,62.3,-66.8,62.9,83,61.5,86.4,61.6,91.7,61.3,95.3,63.6,98.7,62.8,-96.9,66.8,-92.9,66.1,-88.8,65.6,-83.6,66.9,-82.1,66.9,-76.6,67.5,-71.7,67.8,-68.7,65.3,-65.4,66.6,79.3,67.5,84.2,66.9,87.9,67.4,91.8,65.1,95.1,65.7,98.9,66.5,-98.1,70.3,-92,70.1,-90.4,69.9,-84.7,70.7,-79.9,69.6,-75.3,70,-73.7,69.6,-67.7,71.8,-65.4,69.6,80.2,72.1,83.4,69.1,86.6,69.3,92.5,71.1,96.6,71.8,99.2,69.1,-97.2,75.7,-94.5,73.9,-88.6,73.6,-86,75.1,-81,73.8,-76.4,75.8,-73.1,74.7,-67.5,76,84.5,73.8,86,75.5,90.9,74.2,-98.5,79.6,-94.4,77.6,-88.9,79.4,-84.1,79,-81.3,79.5,-75.2,79.5,-71.2,79.8,-69.6,79.6,-64.3,79.3,82.9,78.2,86.8,78.4,92.6,78.6,-97.7,84.3,-94.8,83.3,-87.7,82.8,-75.7,82.6,-73.1,83.6,-67.1,83.1,-62.6,82.9,77.6,83.2,82,82.6,86.7,83.9,90.7,82.9,-92.2,86.8,-73.3,88.3,-67.8,87.8,-63.4,87.3,-60.5,88,77.7,87.1,82.5,86.7,87.1,85.9,-77.5,91.5,-71.8,90.9,-69.1,92.7,-63.6,91,-61.3,92.8,78.1,90.4,82.3,91.9,86,91.2,-79.8,95.1,-75.9,95.3,-71.5,96.6,-69.5,95.7,-63.9,95.8,-58.9,95.5,80.3,95.1,81.9,96.9,-84.2,99,-80,98.8,-76.8,100.5,-71.1,101.4,-67.7,99.2,-65.2,100.7,79.2,100.6,81.8,98.9,-80.3,105.6,-75.8,105.5,-72.6,104.8,82.7,104.7,82.5,109.5,85.9,108.7,87.1,111.4]},
  'way/659826163':{at:[1064,-1123],p:[12.5,-11.9,22.3,-12.1,24.8,-12.9,37,-11.2,-57.4,-9.5,-55.2,-8.1,-49.9,-7.1,-46.8,-7.2,-40.5,-8.2,-28.5,-7.5,-21,-7.3,-2.2,-8.5,1.8,-9.1,3.3,-8.2,35.4,-8.2,38.7,-8,46,-9.6,50,-9.5,54.3,-9.1,58.2,-9.7,-56.8,-3.1,-27.5,-5.3,-17.7,-5.2,-11.1,-4.7,-7,-5.2,57.9,-5.2,-57.6,0.1,-61.1,4.1,-59.4,4.1,60,4.3,1.1,9.9,9.1,8,12,8.5,51.5,8.6,53.8,7.7,-44.4,12.8,-42.1,13.9,-37.7,11.4,-32.6,14,-28.8,13.1,-23.6,11.5,-20.8,13.8,-16.1,13.9,-11.3,11.4,-4.8,12.8,5.3,11.4,17.3,11.3,26.2,13.9,31.4,11.9,34.3,13.4,38.4,13.8,42.8,12.8,46.9,11.7]},
};
const SIZE=7;

function paint(c,w,h){
  c.clearRect(0,0,w,h);
  let s=19;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
  const half=w/2;
  // Points inside a disc per cell, so each quad reads as a round clump, not a square.
  const disc=(cx,k=.36)=>{const a=rnd()*6.28,r=Math.sqrt(rnd())*h*k;return [cx+Math.cos(a)*r,h/2+Math.sin(a)*r];};
  // Summer cell (left): overlapping round leaves with a notch, radial veins, lighter rims.
  // Round 34 (critique 32, refs/critique7/thu_hetang_ref.jpg, summer): the pond reads as one
  // continuous sheet of large glaucous blue-green leaves, not dark green pads with water between;
  // the clump now fills its quad (the quads overlap, below), leaves are the photo's pale grey-green
  // and each casts a dark shadow onto the leaves under it, so the sheet has depth. Few flowers.
  // Round 42 (critique 41: "lotus reads as a blobby mat"; thu_hetang_ref.jpg): the 150 big leaves
  // each had a dark drop shadow and a pale highlight blob, so at search distance every clump read
  // as a bumpy, foamy cauliflower. The photo's surface is flat: many small (≈ 0.5–0.8 m) glaucous
  // leaves of nearly one tone, edges just a shade darker, slivers of dark water between them.
  // Leaves are drawn darker than the photo because up-facing faces render ≈ 1.5× brighter.
  const S=w/256;                                                   // canvas scale (texture 512 px)
  for(let i=0;i<340;i++){
    const [x,y]=disc(half/2,.37),r=(6+rnd()*5)*S,a=rnd()*6.28;
    const g=['#486f4e','#4f7754','#557d59','#4b7350','#5a825d'][Math.floor(rnd()*5)];
    c.fillStyle=g;c.beginPath();c.moveTo(x,y);c.arc(x,y,r,a+.2,a+6.08);c.closePath();c.fill();
    c.strokeStyle='rgba(30,52,36,.35)';c.lineWidth=S;c.beginPath();c.arc(x,y,r-.5*S,a+.2,a+6.08);c.stroke();
  }
  for(let i=0;i<2;i++){const [x,y]=disc(half/2,.38);c.fillStyle='#e07aa0';c.beginPath();c.arc(x,y,2.4*S,0,6.28);c.fill();c.fillStyle='#f6c8d8';c.beginPath();c.arc(x,y,1.1*S,0,6.28);c.fill();}
  // Winter cell (right): broken brown stalks and a few curled dead leaves.
  c.lineCap='round';
  for(let i=0;i<60;i++){
    const [x,y]=disc(half*1.5),l=(5+rnd()*10)*S,a=rnd()*6.28,k=.4+rnd()*1.2;
    c.strokeStyle=['#6b5236','#7d6040','#5a4430'][Math.floor(rnd()*3)];c.lineWidth=1.4*S;
    c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);c.lineTo(x+Math.cos(a+k)*l*1.5,y+Math.sin(a+k)*l*1.5);c.stroke();
    if(rnd()<.3){c.fillStyle='#5e4a33';c.beginPath();c.arc(x+Math.cos(a)*l,y+Math.sin(a)*l,(3+rnd()*3)*S,0,3.5);c.fill();}
  }
}

export default {
  id:'thu-lotus',campus:'thu',replaces:[],
  footing:false,   // leaves stand on stalks over the water: no footings (lib/settle.js)
  build(ctx){
    const {THREE:T,detail,ground,anchor}=ctx;
    const g=new T.Group();
    if(!detail)return g;
    const pond=Object.values(PONDS).reduce((a,b)=>Math.hypot(b.at[0]-anchor.center.x,b.at[1]-anchor.center.z)<Math.hypot(a.at[0]-anchor.center.x,a.at[1]-anchor.center.z)?b:a);
    const parts=[];
    let s=5;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
    const quad=new T.PlaneGeometry(SIZE,SIZE);quad.rotateX(-Math.PI/2);
    // Summer cover is near-continuous (thu_hetang_ref.jpg): besides the clump points, gaps between
    // them are filled on a 4 m grid wherever clumps lie within 9 m in at least three of the four
    // quadrants — holes inside the bed close, the outer edge (clumps on one side only) stays put,
    // so the leaves never spill onto the bank. Leaves stand at 0.3–0.8 m on their stalks.
    const pts=[];for(let i=0;i<pond.p.length;i+=2)pts.push([pond.at[0]+pond.p[i],pond.at[1]+pond.p[i+1]]);
    let x0=Infinity,z0=Infinity,x1=-Infinity,z1=-Infinity;for(const [x,z] of pts){x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,z);z1=Math.max(z1,z);}
    const fill=[];
    for(let x=x0;x<=x1;x+=4)for(let z=z0;z<=z1;z+=4){
      let q=0,near=Infinity;
      for(const [px,pz] of pts){const dx=px-x,dz=pz-z,d=dx*dx+dz*dz;if(d<near)near=d;if(d<81)q|=(dx>=0?1:2)*(dz>=0?1:4);}
      // quadrant bits: dx≥0&dz≥0 → 1, dx<0&dz≥0 → 2, dx≥0&dz<0 → 4, dx<0&dz<0 → 8
      const quads=[1,2,4,8].filter(b=>q&b).length;
      if(quads>=3 && near>6)fill.push([x+(rnd()-.5)*2,z+(rnd()-.5)*2]);
    }
    for(const [x,z] of pts.concat(fill)){
      const k=.95+rnd()*.3;
      const m=new T.Matrix4().compose(new T.Vector3(x,ground(x,z)+.35+rnd()*.4,z),new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),rnd()*6.28),new T.Vector3(k,1,k));
      parts.push({geometry:quad,color:0xffffff,matrix:m});
    }
    const map=ctx.canvas(512,256,paint);map.wrapS=map.wrapT=T.ClampToEdgeWrapping;
    const mat=ctx.material({map,alphaTest:.5,side:T.DoubleSide,snow:.35,wet:.6});
    // Season in the vertex shader (no rebuild when the date changes): leaves while the trees are in
    // full leaf, browning with autumn, otherwise the dry-stalk half of the map, lowered to the water.
    mat.vertexShader='uniform vec4 envPhenology;\n'+mat.vertexShader
      .replace('vec4 w=modelMatrix*vec4(position,1.);','float leafS=smoothstep(.6,.95,envPhenology.x);bool dry=leafS<.5;vec3 pos=position;if(dry)pos.y-=.45;vec4 w=modelMatrix*vec4(pos,1.);')
      .replace('vColor=color;vUv=uv;','vColor=color*mix(vec3(1.),vec3(1.25,.95,.55),dry?0.:envPhenology.z);vUv=vec2(uv.x*.5+(dry?.5:0.),uv.y);');
    // The shadow pass draws with one depth material that ignores alpha: no shadows from the quads.
    const mesh=ctx.merge(parts,mat);mesh.layers.disable(2);mesh.userData.noShadow=true;g.add(mesh);
    return g;
  },
};
