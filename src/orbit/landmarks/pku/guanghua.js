import {box,cylinder,part,pose} from '../lib/geometry.js';
import {atlas} from '../lib/paint.js';
import {metres,letters,pane} from '../lib/campus.js';
import {bikeRow,hedge,planter} from '../lib/forecourt.js';

// 光华管理学院: what identifies the school in every photo (critique 9 #3; references
// $S/refs/critique9/guanghua_bing_results.jpeg — Baidu Baike, 红动中国 and gsm.pku.edu.cn images):
// 2号楼 (way/240825568, 2008) is dark charcoal brick with a regular window grid, a tall blind pier
// carrying the white 北京大学 emblem over 光华管理学院 in vertical calligraphy, and a two-storey
// curved glass drum entrance with the red emblem and the school name on its fascia. 1号楼 (the
// cream 1997 block, way/240825567) has the same emblem and calligraphy on its tall tower face
// and a stone-pier entrance canopy with the red emblem and 光华管理学院 on the fascia. The voxel
// models keep the massing (2号楼's wall colour is corrected in data/facades.json); this module
// adds the drum, canopy, signs and the plaza bikes in world coordinates. Drum radius, sign
// sizes and the pier are photo estimates (±15 %); the entrance points come from
// data/building-fronts.json. Faces run 13° off north (OSM footprints): ry below.
const DARK='#3d3d3e',CREAM='#d9d2bf',RED='#b7272c';
const RY_E=1.787;      // normal of the east faces (0.977,-0.215)
const RY_S=0.221;      // normal of the south faces (0.219,0.976)

// 北京大学 emblem (鲁迅 design): a ring with the stylised 北大 — two standing figures (北) over 大 —
// simplified to the ring and the three strokes a 2 m badge shows at map scale.
export function emblem(c,x,y,r,ink){
  c.save();c.translate(x,y);c.strokeStyle=ink;c.fillStyle=ink;c.lineCap='round';
  c.lineWidth=r*.11;c.beginPath();c.arc(0,0,r*.92,0,7);c.stroke();
  c.lineWidth=r*.09;c.beginPath();c.arc(0,0,r*.72,0,7);c.stroke();
  c.lineWidth=r*.16;
  for(const s of [-1,1]){                                   // 北: two figures back to back
    c.beginPath();c.moveTo(s*r*.22,-r*.46);c.lineTo(s*r*.22,r*.02);c.stroke();
    c.beginPath();c.moveTo(s*r*.22,-r*.3);c.lineTo(s*r*.46,-r*.18);c.stroke();
    c.beginPath();c.moveTo(s*r*.22,r*.02);c.lineTo(s*r*.44,r*.2);c.stroke();
  }
  c.beginPath();c.moveTo(-r*.4,r*.18);c.lineTo(r*.4,r*.18);c.stroke();   // 大
  c.beginPath();c.moveTo(0,r*.18);c.lineTo(0,r*.5);c.stroke();
  c.beginPath();c.moveTo(0,r*.3);c.lineTo(-r*.3,r*.52);c.stroke();
  c.beginPath();c.moveTo(0,r*.3);c.lineTo(r*.3,r*.52);c.stroke();
  c.restore();
}

export default {
  id:'pku-guanghua',campus:'pku',replaces:[],
  build(ctx){
    const {THREE:T,detail}=ctx,group=new T.Group(),signs=[],plain=[],street=[];
    const A=atlas(ctx,512);
    const CAL='"Noto Serif CJK SC","AR PL UKai CN","Songti SC",serif';
    // Vertical sign: emblem over six characters, 2.6 × 12 m, on a dark or cream ground.
    const tower=(ground,ink)=>A.add('t'+ground,52,240,metres(2.6,12,(c,w,h)=>{
      c.fillStyle=ground;c.fillRect(0,0,w,h);emblem(c,w/2,1.5,1.0,ink);
      [...'光华管理学院'].forEach((ch,i)=>letters(c,ch,w/2,3.9+i*1.3,1.05,ink,{font:CAL,weight:'bold'}));
    }));
    const uvDark=tower(DARK,'#ece9e2'),uvCream=tower(CREAM,'#8a6a2a');
    // Fascia band: red emblem then the name left to right, 9 × 1.6 m.
    const fascia=(ground,ink)=>A.add('f'+ground,180,32,metres(9,1.6,(c,w,h)=>{
      c.fillStyle=ground;c.fillRect(0,0,w,h);emblem(c,1.2,.8,.62,RED);
      letters(c,'光华管理学院',5.4,.78,.9,ink,{font:CAL,weight:'bold',spacing:.1});
    }));
    const uvFasciaC=fascia('#cfc7b2','#5a3a1a');
    // Drum glazing and fascia are painted over the whole 17 m arc (the half-cylinder's u runs 0–1).
    const uvDrum=A.add('drum',240,120,metres(17,8.4,(c,w,h)=>pane(c,0,0,w,h,{cols:9,rows:3,tint:'rgba(48,62,72,.55)',frame:'#2a2c2e',bar:.06})));
    const uvFasciaDrum=A.add('fd',240,24,metres(17,1.6,(c,w,h)=>{c.fillStyle='#2e2f31';c.fillRect(0,0,w,h);emblem(c,5.6,.8,.62,RED);letters(c,'光华管理学院',10.2,.78,.9,'#e8e4da',{font:CAL,weight:'bold',spacing:.1});}));
    const uvWhite=A.add('white',8,8,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);});
    // Sign quad: width w, height h, bottom-centre at (x,z), facing `ry`, lifted .08 m off the wall.
    const sign=(uv,w,h,x,y,z,ry)=>{
      const g=new T.PlaneGeometry(w,h);g.translate(0,h/2,0);
      const t=g.attributes.uv;for(let i=0;i<t.count;i++)t.setY(i,1-t.getY(i));
      signs.push({...part(g,'#ffffff',pose(x+Math.sin(ry)*.08,y,z+Math.cos(ry)*.08,ry)),uv});
    };
    // ---- 2号楼 ----
    const g2=ctx.ground(330,-325);
    // Tall blind pier on the south face of the tower block (upper roof plan x 308–331, z ≈ −321),
    // emblem and calligraphy near its east end, visible from the south-east search frame.
    sign(uvDark,2.6,12,327.6,g2+16,-321.6,RY_S);
    // Glass drum at the east entrance (building-fronts 337.7,−326.1): a half-cylinder R 5.5 m,
    // two storeys, dark fascia with the red emblem and the name, steps and bollards in front.
    {
      const cx=337.7,cz=-326.1,R=5.5,H=8.4,seg=detail>1?20:detail?12:8;
      const drum=new T.CylinderGeometry(R,R,H,seg,1,true,0,Math.PI);   // open half, facing +x before rotation
      drum.translate(0,H/2,0);
      signs.push({...part(drum,'#ffffff',pose(cx,g2,cz,RY_E-Math.PI/2)),uv:uvDrum});
      const lid=cylinder(R+.3,R+.3,.5,'#2e2f31',cx,g2+H,cz,seg);plain.push(lid);
      const fasciaG=new T.CylinderGeometry(R+.32,R+.32,1.6,seg,1,true,0,Math.PI);fasciaG.translate(0,.8,0);
      signs.push({...part(fasciaG,'#ffffff',pose(cx,g2+H-2.0,cz,RY_E-Math.PI/2)),uv:uvFasciaDrum});
      for(let i=0;i<4;i++)plain.push(box(12,.16*(4-i),.4,'#a9a6a0',cx+Math.sin(RY_E)*(R+.6+i*.4),g2,cz+Math.cos(RY_E)*(R+.6+i*.4),RY_E));
      if(detail>0)for(let i=-4;i<=4;i++)plain.push(cylinder(.1,.1,.9,'#2a2a2a',cx+Math.sin(RY_E)*(R+4)+Math.cos(RY_E)*i*1.6,g2,cz+Math.cos(RY_E)*(R+4)-Math.sin(RY_E)*i*1.6,5));
    }
    // ---- 1号楼 ----
    const g1=ctx.ground(278,-305);
    // Tower face (east edge 278.7,−302.8 → 277.6,−307.9) carries the emblem and calligraphy.
    sign(uvCream,2.6,12,278.2,g1+4,-305.3,RY_E);
    // Entrance canopy on cream stone piers over the doors (front 278.1,−305.5 facing east), the
    // red emblem and the name on its fascia; glazed doors behind, planters either side.
    {
      const cx=278.1,cz=-305.5,ex=Math.sin(RY_E),ez=Math.cos(RY_E),tx=Math.cos(RY_E),tz=-Math.sin(RY_E);
      const at=(o,s)=>[cx+ex*o+tx*s,cz+ez*o+tz*s];
      plain.push(box(14,.6,7,'#cfc7b2',...[at(3.5,0)[0],g1+5.2,at(3.5,0)[1]],RY_E));
      for(const s of [-5.8,5.8]){const [x,z]=at(5.5,s);plain.push(box(1.2,5.2,1.2,CREAM,x,g1,z,RY_E));}
      const [fx,fz]=at(7.05,0);sign(uvFasciaC,9,1.6,fx,g1+4.0,fz,RY_E);
      for(const s of [-7.6,7.6]){const [x,z]=at(5,s);planter(plain,ctx,x,z,detail,.7);}
    }
    // Plaza between the two blocks: hedge strips and bike rows along 2号楼's west side and the
    // 1号楼 east front (bikes in every photo of the entrances).
    const bikes=[[[300,-318],[300,-300],[-1,0]],[[282,-300],[282,-284],[1,0]]];
    for(const [a,b,out] of bikes){hedge(street,ctx,[a[0]+out[0]*1.6,a[1]],[b[0]+out[0]*1.6,b[1]],.6,.6);if(detail>0)bikeRow(street,ctx,[a[0]+out[0]*3.2,a[1]],[b[0]+out[0]*3.2,b[1]],out,detail,5);}
    group.add(ctx.merge([...signs,...plain.map(p=>({...p,uv:uvWhite}))],ctx.material({map:A.texture(),snow:.6,glow:.6,flat:true,fill:.5})));
    if(street.length)group.add(ctx.merge(street,ctx.material({snow:.9,flat:true,fill:.4})));
    return group;
  },
};
