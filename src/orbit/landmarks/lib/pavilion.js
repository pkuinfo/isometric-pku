import * as T from 'three';
import {atlas,caihua,barrelTiles,eaveTiles,plaster,lattice} from './paint.js';
import {box,cylinder,lathe,surface,loft,pose,v3,lerp} from './geometry.js';
import {column} from './timber.js';

// Polygonal garden pavilion (六角亭 / 四角亭) of the Tsinghua gardens (闻亭, 荷塘月色亭): red columns,
// 苏式 beams with a landscape 包袱, green 倒挂楣子 and 坐凳栏杆 (open on the front side, +z), grey
// 攒尖 roof with upturned corners, 垂脊 and 宝顶, on a stone base, optionally on a low rock mound,
// with an optional hanging bell and a black board with gold characters (text given right→left).
// Returns a Group in the local frame (front = +z, base at y = 0); three draws.
export function pavilion(ctx,{sides=6,R=2.3,COL=3.0,BASE=.45,mound=1.6,bell=false,board=null}={}){
  const {detail}=ctx,g=new T.Group();
    const A=atlas(ctx,256);
    const uvBeam=A.add('beam',250,40,(c,w,h)=>{caihua(true,false)(c,w,h);
      // 包袱 landscape medallion in the centre of the 苏式 beam.
      c.fillStyle='#e9e2cc';c.beginPath();c.ellipse(w/2,h/2,w*.17,h*.46,0,0,7);c.fill();
      c.fillStyle='#6f8a6a';c.beginPath();c.moveTo(w*.36,h*.7);c.lineTo(w*.44,h*.35);c.lineTo(w*.5,h*.6);c.lineTo(w*.57,h*.3);c.lineTo(w*.64,h*.7);c.fill();});
    const uvLattice=A.add('lattice',96,40,lattice(5,2,'#2c6a4e'));
    const uvSeat=A.add('seat',96,32,(c,w,h)=>{c.fillStyle='#a3352a';c.fillRect(0,0,w,h);c.fillStyle='#2c6a4e';c.fillRect(5,5,w-10,h-10);c.fillStyle='#a3352a';for(let x=10;x<w-5;x+=10)c.fillRect(x,5,2,h-10);c.fillRect(5,h/2-1,w-10,2);});
    const uvRed=A.add('red',32,32,plaster('#9a3026'));
    const uvBoard=board?A.add('board',128,32,(c,w,h)=>{c.fillStyle='#17140f';c.fillRect(0,0,w,h);c.strokeStyle='#c9a24a';c.lineWidth=2;c.strokeRect(2,2,w-4,h-4);c.fillStyle='#d4b25a';c.font='bold 20px "KaiTi","AR PL UKai CN","Noto Serif CJK SC",serif';c.textAlign='center';c.textBaseline='middle';c.fillText(board,w/2,h/2+1);}):null;
    const tiles=ctx.canvas(128,512,c=>{
      const tile=barrelTiles(),eave=eaveTiles();
      for(let i=0;i<3;i++){c.save();c.translate(0,i*128);c.beginPath();c.rect(0,0,128,128);c.clip();tile(c,128,128);c.restore();}
      c.save();c.translate(0,384);c.beginPath();c.rect(0,0,128,128);c.clip();tile(c,128,128);c.translate(0,64);eave(c,128,64);c.restore();
    });
    const plain=[],painted=[],tileParts=[];
    const step=2*Math.PI/sides,front=Math.round(sides/4-.5);   // edge `front` is centred on +z
    const corner=k=>{const a=k*step+Math.PI/2-(front+.5)*step;return [Math.cos(a)*R,Math.sin(a)*R];};
    // Mound: a low rounded earth hill with rock terraces, then the hexagonal stone base.
    const M=mound;
    if(M>0){
      const hill=[];for(let i=0;i<=6;i++){const t=i/6;hill.push([lerp(8,3.5,t),M*Math.sin(t*Math.PI/2)]);}hill.push([0,M]);
      plain.push(lathe(hill,0x66844c,0,-.2,0,detail>1?28:12));
    }
    if(M>0 && detail>0){
      let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;
      for(let i=0;i<(detail>1?16:8);i++){
        const a=r()*Math.PI*2,d=4.2+r()*3.4,w=.7+r()*1.2;
        plain.push(box(w,.5+r()*.7,.6+r()*.8,0x86847c,Math.cos(a)*d,lerp(M-.3,-.15,(d-4.2)/3.4),Math.sin(a)*d,a));
      }
      for(let i=0;i<Math.round(M/.3);i++)plain.push(box(1.6,.2,.5,0x99968e,0,M-i*.3-.2,4.0+i*.55));   // rock steps
    }
    // Stone base: same polygon as the columns, a little larger. CylinderGeometry puts a vertex on +z
    // (angle π/2 in our x/z polar frame), so turn it onto corner(0).
    const ground=Math.max(0,M-.2),a0=Math.atan2(corner(0)[1],corner(0)[0]);
    const base=cylinder(R+.75,R+.75,BASE,0xa7a397,0,ground,0,sides);base.geometry.rotateY(Math.PI/2-a0);plain.push(base);
    if(M<=0)plain.push(box(1.6,BASE/2,.6,0xa7a397,0,0,R+1.05));
    const y0=ground+BASE;
    const segs=detail>1?10:6;
    for(let k=0;k<sides;k++){
      const [x,z]=corner(k);
      plain.push(...column(x,y0,z,COL,.13,'#8e2a20',segs));
      const [x2,z2]=corner(k+1),mx=(x+x2)/2,mz=(z+z2)/2,ry=Math.atan2(x2-x,z2-z)-Math.PI/2,len=Math.hypot(x2-x,z2-z);
      const m=pose(mx,0,mz,ry),at=b=>({...b,matrix:m.clone().multiply(b.matrix)});
      painted.push(at(box(len+.1,.42,.2,'#ffffff',0,y0+COL-.3,0,0,uvBeam)));
      painted.push(at(box(len+.1,.14,.26,'#ffffff',0,y0+COL+.12,0,0,uvRed)));
      if(detail>0){
        painted.push(at(box(len-.3,.42,.05,'#ffffff',0,y0+COL-.72,0,0,uvLattice)));
        if(k!==front)painted.push(at(box(len-.3,.48,.3,'#ffffff',0,y0,0,0,uvSeat)));   // open on the front (+z)
      }
      if(board && k===front && detail>0)painted.push(at(box(Math.min(1.5,len*.6),.4,.06,'#ffffff',0,y0+COL-1.2,.14,0,uvBoard)));
    }
    // 攒尖 roof: six curved sheets from the apex to the eave ring, corners lifted.
    const eaveR=R+1.05,eaveY=y0+COL+.45,apexY=eaveY+2.15,lift=.32;
    const prof=v=>apexY-(apexY-eaveY)*v*(1.3-.3*v);
    for(let k=0;k<sides;k++){
      const [ax,az]=corner(k),[bx,bz]=corner(k+1),sc=eaveR/R;
      const s=surface(detail>1?8:4,detail>1?8:4,(u,v)=>{
        const t=2*u-1,e=Math.pow(Math.max(0,(Math.abs(t)-.45)/.55),2)*v*v*v;
        const x=lerp(ax,bx,u)*sc*v,z=lerp(az,bz,u)*sc*v,k2=1+e*.12;
        return [x*k2,prof(v)+lift*e,z*k2];
      },'#ffffff',[eaveR/.22,4]);
      // Courses count up from the eave (the roof-tile shader's convention, see timber.roof).
      {const uv=s.geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setY(i,4-uv.getY(i));}
      // Winding: make the sheet face outward/up.
      const p=s.geometry.attributes.position,nrm=new T.Vector3();
      s.geometry.computeVertexNormals();nrm.fromBufferAttribute(s.geometry.attributes.normal,Math.floor(p.count/2));
      if(nrm.y<0){const idx=s.geometry.index.array;for(let i=0;i<idx.length;i+=3){const t=idx[i];idx[i]=idx[i+2];idx[i+2]=t;}s.geometry.computeVertexNormals();}
      tileParts.push(s);
      // 垂脊 hip ridge down each corner, ending in an upturned tip.
      const path=[];for(let i=0;i<=6;i++){const v=i/6,e=v*v*v;path.push(v3(ax*sc*v*(1+e*.12),prof(v)+lift*e+.08,az*sc*v*(1+e*.12)));}
      plain.push(loft([[-.09,0],[.09,0],[.09,.2],[-.09,.2]],path,'#4a4c49'));
      // Red fascia board along the eave edge.
      const [ex,ez]=[(ax+bx)/2*sc,(az+bz)/2*sc];
      plain.push(box(Math.hypot(bx-ax,bz-az)*sc*.92,.18,.08,0x8e2a20,ex,eaveY-.2,ez,Math.atan2(bx-ax,bz-az)-Math.PI/2));
    }
    // Soffit (red rafters seen from below) and 宝顶 finial.
    const sof=cylinder(eaveR*.98,.3,apexY-eaveY-.1,0x7d2c22,0,eaveY-.22,0,sides);sof.geometry.rotateY(Math.PI/2-a0);plain.push(sof);
    plain.push(lathe([[.3,0],[.34,.1],[.2,.3],[.26,.55],[.24,.75],[0,.9]],0x6d6f6a,0,apexY-.05,0,detail>1?10:6));
    // The bronze bell hanging from the centre beam.
    if(bell)plain.push(box(R*1.9,.16,.16,0x7a2a20,0,eaveY-.15,0));
    if(bell)plain.push(lathe([[.6,0],[.56,.12],[.48,.5],[.44,1.0],[.42,1.35],[.3,1.5],[0,1.55]],0x4c5249,0,eaveY-.15-1.85,0,detail>1?14:8));
    g.add(ctx.merge(tileParts,ctx.material({map:tiles,roofTiles:1,snow:1})));
    g.add(ctx.merge(painted,ctx.material({map:A.texture(),snow:.4,flat:true,glow:0})));
    g.add(ctx.merge(plain,ctx.material({snow:.8,flat:true,side:T.DoubleSide,lawn:true})));   // mound turf follows the seasons
    return g;
}
