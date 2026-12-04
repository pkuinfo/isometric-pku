import * as T from 'three';
import {box,part,pose} from '../lib/geometry.js';
import {bayTexture,glass} from '../lib/massing.js';

// 美术学院 (Academy of Arts & Design, 2005). From meiyuan.jpg, meiyuan_canopy.jpg (Baidu) and
// Tsinghua_University_Academy_of_Arts_and_Design*.jpg (hwanghsuhui, CC BY-SA 4.0): huge boxes clad
// in sand-pink / terracotta stone (#AD9180 lit, #8E715F shade) laid in 0.6 × 1.2 m courses, the
// long south faces and the east end raked back (the light sloping strips in the ESRI aerial), few
// narrow window slots, a glazed stair prism and a black steel slatted canopy with a ring at the
// east entrance, red steel portal frames before the south entrance, courtyards cut into the roof.
// Two blocks approximate the OSM multipolygon; rake depth (8 m) and 24 m height are estimates.
const ST='#b39a86';

export default {
  id:'thu-art-academy',campus:'thu',replaces:['relation/19719020'],
  build(ctx){
    const {detail,anchor}=ctx,g=new T.Group(),stone=[],plain=[];
    const map=bayTexture(ctx,{bay:9.6,storey:4.8,px:detail>1?30:12,draw(c,bw,bh){
      c.fillStyle=ST;c.fillRect(0,0,bw,bh);
      let s=5;const r=()=>(s=(s*16807)%2147483647)/2147483647;
      for(let y=0;y<bh;y+=.6)for(let x=((y/.6)%2)*.6;x<bw;x+=1.2){c.fillStyle=`rgba(${r()>.5?255:60},${r()>.5?240:40},${200},${.03+r()*.05})`;c.fillRect(x+.02,y+.02,1.16,.56);}
      c.fillStyle='rgba(60,40,30,.18)';for(let y=0;y<bh;y+=.6)c.fillRect(0,y,bw,.025);
      glass(c,6.6,.9,.45,3.0,{cols:1,rows:1,frame:'#3b3632',bar:.04,color:'rgba(40,46,52,.6)'});
    }});
    const H=24;
    // block(x0,z0,x1,z1,{s,e}): rect volume; s/e = rake depth of the south / east faces.
    const block=(x0,z0,x1,z1,rk)=>{
      const top=[x0,z0,x1-(rk.e||0),z1-(rk.s||0)];
      const quads=[
        [[x0,0,z1],[x1,0,z1],[top[2],H,top[3]],[x0,H,top[3]]],   // south
        [[x1,0,z1],[x1,0,z0],[top[2],H,z0],[top[2],H,top[3]]],   // east
        [[x1,0,z0],[x0,0,z0],[x0,H,z0],[top[2],H,z0]],           // north
        [[x0,0,z0],[x0,0,z1],[x0,H,top[3]],[x0,H,z0]],           // west
      ];
      for(const q of quads)stone.push(quad(q));
      plain.push(box(top[2]-x0,.4,top[3]-z0,0x8d867f,(x0+top[2])/2,H,(z0+top[3])/2));
    };
    block(-100,-36.4,-18.7,12.6,{s:8});
    block(-18.7,-55.1,100,55.1,{s:8,e:8});
    // Dark courtyard wells and rooftop plant (aerial).
    for(const [x0,z0,x1,z1] of [[54,-39,70,-8],[-34,-31,-14,-12],[47,-4,73,22],[-8,4,42,20]])plain.push(box(x1-x0,.1,z1-z0,0x3c3936,(x0+x1)/2,H+.42,(z0+z1)/2));
    if(detail>1)for(let i=0;i<4;i++)for(let j=0;j<3;j++)plain.push(box(2.6,1.6,2,0xb7b9b8,-88+i*7,H+.4,-24+j*6),box(2.6,1.6,2,0xb7b9b8,0+i*7,H+.4,-44+j*6));
    // East entrance: glazed stair prism, black slatted canopy with its ring.
    plain.push(box(9,26,12,0x5d7a8c,96,0,-14),box(9.4,.4,12.4,0x2b2b2b,96,26,-14));
    if(detail>0){
      for(let k=0;k<8;k++)plain.push(box(14,.35,.5,0x2c2c2c,107,6.2,-24+k*1.6));
      plain.push(box(.4,6.2,.4,0x2c2c2c,112,0,-24),box(.4,6.2,.4,0x2c2c2c,112,0,-13));
      const ring=new T.TorusGeometry(2.4,.25,6,detail>1?24:12);ring.rotateX(Math.PI/2);plain.push(part(ring,0x2c2c2c,pose(110,6.5,-18)));
      // Red steel portal frames before the south entrance and its glazing.
      plain.push(box(24,9,.3,0x4f6676,-4,0,55.25));
      for(const x of [-12,-5,2])plain.push(box(.4,7,.4,0xc4282a,x-1.6,0,59),box(.4,7,.4,0xc4282a,x+1.6,0,59),box(3.6,.4,.4,0xc4282a,x,7,59));
    }
    g.add(ctx.merge(stone,ctx.material({map,flat:true,snow:.3,glow:.6})),ctx.merge(plain,ctx.material({snow:.8,flat:true})));
    g.position.set(anchor.center.x-.36,anchor.ground,anchor.center.z+.97);
    g.rotation.y=2.19*Math.PI/180;
    return g;
  }
};
// Planar quad a,b,c,d (counter-clockwise seen from outside) with metre uvs (u along a→b, v up).
function quad([a,b,c,d]){
  const L=Math.hypot(b[0]-a[0],b[2]-a[2]),Hs=Math.hypot(d[0]-a[0],d[1]-a[1],d[2]-a[2]),Lt=Math.hypot(c[0]-d[0],c[2]-d[2]);
  const pos=[...a,...b,...c,...a,...c,...d],uv=[0,0,L/9.6,0,Lt/9.6,Hs/4.8,0,0,Lt/9.6,Hs/4.8,0,Hs/4.8];
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();
  return part(g,0xffffff);
}
