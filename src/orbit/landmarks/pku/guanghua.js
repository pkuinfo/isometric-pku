import * as T from 'three';
import {box,cylinder,part,pose} from '../lib/geometry.js';
import {atlas} from '../lib/paint.js';
import {metres,letters,pane,elevation,band} from '../lib/campus.js';
import {offset} from '../lib/massing.js';
import {bikeRow,hedge,planter} from '../lib/forecourt.js';
import {deck,gear,roofMaterial} from '../lib/roof.js';

// 光华管理学院: what identifies the school in every photo (critique 9 #3, 10 #3; references
// $S/refs/critique9/guanghua_bing_results.jpeg — Baidu Baike, 红动中国 and gsm.pku.edu.cn images):
// 1号楼 (way/240825567, 1997, the search place) is a long cream block — buff stone-tile cladding
// banded by white string courses at every floor, paired dark windows between them, a flat roof
// with a low parapet — whose north-east end rises as a tall blind tower carrying the white
// 北京大学 emblem over 光华管理学院 in vertical calligraphy; its east entrance is a stone-pier
// canopy with the red emblem and the name on its fascia, bamboo planters and bikes in front.
// 2号楼 (way/240825568, 2008) is dark charcoal brick with a regular window grid, a tall blind pier
// carrying the white emblem and calligraphy, and a two-storey curved glass drum entrance with
// the red emblem and the school name on its fascia. 1号楼 is rebuilt here from its OSM footprint
// (the voxel model was a plain cream slab); 2号楼 keeps its voxel massing (its violet-grey voxel
// wall colour is corrected to charcoal by a `retint` in art/3d/catalog.json) and gets the drum
// and signs. Storey height (4 × 4.2 m = the voxel's 16.8 m), band and window sizes, the tower
// (6 × 5 m plan, 6 m above the roof), drum radius and sign sizes are photo estimates (±15 %);
// entrance points come from data/building-fronts.json. Faces run 13° off north: ry below.
const DARK='#3d3d3e',CREAM='#d3c9b0',RED='#b7272c',BAND='#f1efe8',GLASS='rgba(44,56,64,.62)';
const RY_E=1.787;      // normal of the east faces (0.977,-0.215)
const RY_S=0.221;      // normal of the south faces (0.219,0.976)
const ST=4.2,LEVELS=4,BAY=3.6;
// 1号楼 footprint (OSM way/240825567 projected to world metres, +x east, +z south).
const FOOT=[[248.25,-311.05],[250.81,-296.3],[249.39,-292.44],[249.11,-288.81],[249.71,-285.46],[251.08,-282.38],[252.97,-279.88],[256.33,-277.29],[261.58,-254.86],[258.66,-254.2],[262.18,-239.07],[265.2,-239.58],[265.84,-236.91],[262.87,-236.1],[266.33,-221.28],[269.34,-222.15],[269.98,-219.43],[266.9,-218.87],[270.39,-203.89],[273.51,-204.57],[275.47,-196.3],[272.39,-195.32],[274.75,-185.16],[277.93,-185.89],[278.16,-184.94],[296.16,-189.18],[292.19,-205.9],[296.63,-206.93],[284.45,-258.37],[274.5,-256.16],[274.12,-257.63],[287.76,-260.65],[284.89,-273.43],[281.09,-272.51],[280.32,-275.77],[278.79,-275.3],[276.46,-284.75],[277.3,-288.76],[276.95,-292.8],[275.59,-296.33],[273.27,-299.44],[272.75,-301.64],[278.68,-302.79],[277.63,-307.93],[276.49,-307.81],[274.64,-316.13],[270.97,-315.26],[270.71,-316.33]];
const DOORS=[[278.14,-305.46],[286.33,-267.01]];   // facades.json `ent`, both on east faces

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
const area=pts=>pts.reduce((s,[x,z],i)=>{const [x2,z2]=pts[(i+1)%pts.length];return s+x*z2-x2*z;},0)/2;

export default {
  id:'pku-guanghua',campus:'pku',replaces:['way/240825567'],
  build(ctx){
    const {detail,anchor}=ctx,group=new T.Group(),signs=[],plain=[],street=[],walls=[];
    const A=atlas(ctx,detail?1024:512);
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
    // ---- 1号楼 atlas cells (one bay 3.6 m × one storey 4.2 m; canvas top = top of the cell) ----
    const px=detail>1?30:detail?20:12,cell=(w,h)=>[Math.round(w*px),Math.round(h*px)];
    const stone=(c,w,h,s)=>{c.fillStyle=CREAM;c.fillRect(0,0,w,h);let k=s;const r=()=>(k=(k*16807)%2147483647)/2147483647;
      for(let i=0;i<60;i++){const v=r();c.fillStyle=v<.5?`rgba(0,0,0,${.04*v})`:`rgba(255,255,255,${.05*(v-.5)})`;c.fillRect(r()*w,r()*h,.6,.4);}
      c.fillStyle='rgba(0,0,0,.09)';for(let y=.6;y<h;y+=.6)c.fillRect(0,y,w,.025);for(let x=.3;x<w;x+=1.2)c.fillRect(x,0,.025,h);};
    // Paired dark windows between two white string courses (photo: the bands read before the windows).
    const bay=(lit,s,doors)=>metres(BAY,ST,(c,w,h)=>{
      stone(c,w,h,s);
      c.fillStyle=BAND;c.fillRect(0,.55,w,.3);c.fillRect(0,h-1.25,w,.3);              // string courses (lintel, sill)
      if(doors){c.fillStyle='#2a2c2e';c.fillRect(.3,.95,w-.6,h-.95);pane(c,.4,1.05,w-.8,h-1.15,{cols:3,rows:2,frame:'#2a2c2e',tint:'rgba(52,64,72,.55)',bar:.07});c.fillStyle='#b9b9b2';c.fillRect(w/2-.5,h-1.3,.38,.07);c.fillRect(w/2+.12,h-1.3,.38,.07);return;}
      for(const x of [.35,w/2+.1]){c.fillStyle='#2a2c2e';c.fillRect(x-.06,.95,w/2-.45+.12,h-2.2+.12);pane(c,x,1.01,w/2-.45,h-2.32,{cols:2,rows:2,frame:'#2a2c2e',tint:lit?GLASS:'rgba(36,44,50,.9)',bar:.06});}
    });
    const uvBay=[A.add('b0',...cell(BAY,ST),bay(1,3)),A.add('b1',...cell(BAY,ST),bay(0,4)),A.add('b2',...cell(BAY,ST),bay(1,5))];
    const uvDoor=A.add('bd',...cell(BAY,ST),bay(1,6,true));
    const uvBlank=A.add('bb',...cell(BAY,ST),metres(BAY,ST,(c,w,h)=>{stone(c,w,h,7);c.fillStyle=BAND;c.fillRect(0,.55,w,.3);c.fillRect(0,h-1.25,w,.3);}));
    const uvTower=A.add('bt',...cell(BAY,ST),metres(BAY,ST,(c,w,h)=>stone(c,w,h,8)));
    const uvPlinth=A.add('bp',...cell(BAY,.6),metres(BAY,.6,(c,w,h)=>{c.fillStyle='#8f8b82';c.fillRect(0,0,w,h);c.fillStyle='rgba(0,0,0,.12)';for(let x=0;x<w;x+=1.2)c.fillRect(x,0,.03,h);}));
    // Sign quad: width w, height h, bottom-centre at (x,z), facing `ry`, lifted .08 m off the wall.
    const sign=(uv,w,h,x,y,z,ry)=>{
      // Plane uvs as three makes them (v 1 at the top): merge's atlas remap puts v 1 on the
      // cell's canvas top row. No v flip here (that is only for a quad with its own texture).
      const g=new T.PlaneGeometry(w,h);g.translate(0,h/2,0);
      signs.push({...part(g,'#ffffff',pose(x+Math.sin(ry)*.08,y,z+Math.cos(ry)*.08,ry)),uv});
    };
    // ---- 1号楼: walls from the footprint, plinth + 4 banded storeys, flat roof with parapet ----
    const g1=anchor.ground,PL=.6,top=PL+LEVELS*ST;
    const pts=area(FOOT)>0?[...FOOT].reverse():FOOT;   // elevation(): outward normal on the left of a→b
    pts.forEach((a,i)=>{
      const b=pts[(i+1)%pts.length],len=Math.hypot(b[0]-a[0],b[1]-a[1]);if(len<.8)return;
      const cols=Math.max(1,Math.round(len/BAY)),narrow=len<2.6;   // notches: blank stone returns
      const door=DOORS.map(d=>{const t=((d[0]-a[0])*(b[0]-a[0])+(d[1]-a[1])*(b[1]-a[1]))/(len*len);return t>=0&&t<=1&&Math.hypot(d[0]-(a[0]+(b[0]-a[0])*t),d[1]-(a[1]+(b[1]-a[1])*t))<1.5?Math.floor(t*cols):-1;}).filter(c=>c>=0);
      const bands=[[PL,uvPlinth]];
      for(let f=0;f<LEVELS;f++)bands.push([ST,(c)=>(f===0&&door.includes(c))?uvDoor:narrow?uvBlank:uvBay[(c*7+f*3+i)%3]]);
      const parts=elevation(a,b,g1,BAY,bands);walls.push(...parts);
    });
    // Round 28 (critique: "a small tower on a huge flat grey roof"): the 130 m roof was one untextured
    // plate that read as a blank slab; it now gets the shared membrane (roll seams, stains) and the
    // usual plant — stair heads, condenser rows, drains — kept clear of the tower and the canopy.
    const roofDeck=[deck(FOOT,g1+top)];
    plain.push(...gear(FOOT,g1+top,{detail,seed:28,tank:true,avoid:[[268,-314,284,-296]]}));
    plain.push(band(offset(FOOT,.12),g1+top-.05,g1+top+.7,'#e2ddd0'));          // parapet
    // Blind tower at the north-east end (plan 6 × 5 m on the entrance face), 6 m above the roof,
    // the emblem and calligraphy on its east face; bands stop at the tower (plain stone).
    {
      const cx=275.4,cz=-305.2,H=top+6;
      const t=new T.BoxGeometry(5,H,6.2);t.translate(0,H/2,0);
      const tp=part(t,'#ffffff',pose(cx,g1,cz,RY_E));tp.uv=uvTower;walls.push(tp);
      plain.push(box(5.3,.5,6.5,'#e2ddd0',cx,g1+H,cz,RY_E));
      sign(uvCream,2.6,12,cx+Math.sin(RY_E)*3.12,g1+8,cz+Math.cos(RY_E)*3.12,RY_E);
    }
    // Entrance canopy on cream stone piers over the doors (front 278.1,−305.5 facing east), the
    // red emblem and the name on its fascia; glazed doors behind, planters either side.
    {
      const cx=278.1,cz=-305.5,ex=Math.sin(RY_E),ez=Math.cos(RY_E),tx=Math.cos(RY_E),tz=-Math.sin(RY_E);
      const at=(o,s)=>[cx+ex*o+tx*s,cz+ez*o+tz*s];
      plain.push(box(14,.6,7,'#cfc7b2',...[at(3.5,0)[0],g1+5.2,at(3.5,0)[1]],RY_E));
      for(const s of [-5.8,5.8]){const [x,z]=at(5.5,s);plain.push(box(1.2,5.2,1.2,CREAM,x,g1,z,RY_E));}
      const [fx,fz]=at(7.05,0);sign(uvFasciaC,9,1.6,fx,g1+4.0,fz,RY_E);
      for(const s of [-7.6,7.6]){const [x,z]=at(5,s);planter(plain,ctx,x,z,detail,.7);}
      for(let i=0;i<3;i++){const [sx,sz]=at(.5+i*.4,0);plain.push(box(10,.16*(3-i),.4,'#a9a6a0',sx,g1,sz,RY_E));}
    }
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
    // Plaza between the two blocks: hedge strips and bike rows along 2号楼's west side and the
    // 1号楼 east front (bikes in every photo of the entrances).
    const bikes=[[[300,-318],[300,-300],[-1,0]],[[282,-300],[282,-284],[1,0]]];
    for(const [a,b,out] of bikes){hedge(street,ctx,[a[0]+out[0]*1.6,a[1]],[b[0]+out[0]*1.6,b[1]],.6,.6);if(detail>0)bikeRow(street,ctx,[a[0]+out[0]*3.2,a[1]],[b[0]+out[0]*3.2,b[1]],out,detail,5);}
    group.add(ctx.merge([...walls,...signs,...plain.map(p=>({...p,uv:uvWhite}))],ctx.material({map:A.texture(),snow:.6,glow:.6,flat:true,fill:.5})));
    group.add(ctx.merge(roofDeck,roofMaterial(ctx)));
    if(street.length)group.add(ctx.merge(street,ctx.material({snow:.9,flat:true,fill:.4})));
    return group;
  },
};
