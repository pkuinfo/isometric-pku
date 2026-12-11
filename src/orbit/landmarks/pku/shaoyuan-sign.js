import * as T from 'three';
import {box} from '../lib/geometry.js';

// 勺园 rooftop name on 勺园7号楼 (北京大学正大国际中心). From the official 勺园 photo
// (shaoyuan.pku.edu.cn 学校简介, 2025): two free-standing characters 勺 园, white faces with dark
// returns, on a light steel frame at the front edge of the roof above the east entrance porch.
// Glyph height (≈ 2.4 m), spacing and the 1.6 m set-back from the bowed front are photo estimates; the voxel model of
// the building stays (its roof carries only a tiny mark there).
const AT=[-320.6,322.7],ROOF=14.5;

export default {
  id:'pku-shaoyuan-sign',campus:'pku',replaces:[],place:'way/240832237',at:AT,radius:5,
  build(ctx){
    const {detail}=ctx,g=new T.Group();
    g.position.set(AT[0],ctx.ground(...AT)+ROOF,AT[1]);
    g.rotation.y=Math.PI/2;   // local +z (the faces) → east
    const plain=[];
    for(const x of [-1.9,1.9])plain.push(box(.08,.7,.08,0x55585a,x-.8,0,-.25),box(.08,.7,.08,0x55585a,x+.8,0,-.25),box(1.8,.08,.08,0x55585a,x,.62,-.25));
    if(detail>0){
      const map=ctx.canvas(256,128,(c,w,h)=>{
        c.clearRect(0,0,w,h);c.font='bold 108px "Noto Serif CJK SC","AR PL UKai CN",serif';c.textAlign='center';c.textBaseline='middle';
        for(const [ch,x] of [['勺',w*.25],['园',w*.75]]){
          c.lineWidth=10;c.strokeStyle='#3c3f42';c.strokeText(ch,x,h/2+4);
          c.fillStyle='#f4f2ec';c.fillText(ch,x,h/2+4);
        }
      });
      map.wrapS=map.wrapT=T.ClampToEdgeWrapping;
      const p=new T.PlaneGeometry(6.2,3.1);p.translate(0,.7+1.55,0);
      const uv=p.attributes.uv;for(let i=0;i<uv.count;i++)uv.setY(i,1-uv.getY(i));
      // Faces read from the front only; from behind (west) the cut-out shows the letters' dark steel
      // backs (the same silhouette, grey), not the white faces mirrored.
      g.add(ctx.merge([{geometry:p}],ctx.material({map,alphaTest:.5,snow:0})));
      g.add(ctx.merge([{geometry:p.clone()}],ctx.material({map,alphaTest:.5,side:T.BackSide,snow:0,color:0x2c2e30})));
    }
    g.add(ctx.merge(plain,ctx.material({flat:true,snow:.3})));
    return g;
  }
};
