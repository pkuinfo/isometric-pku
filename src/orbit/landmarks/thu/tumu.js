import * as T from 'three';
import {box,cylinder,part,pose} from '../lib/geometry.js';
import {collegiate} from '../lib/collegiate.js';

// 土木工程馆 (旧土木馆; 庄俊, 1922 as the one-storey 工艺馆, raised to two storeys with two wings in
// 1932; zh.wikipedia 清华大学土木工程馆), between 机械馆 and 旧水利馆. OSM way/83990426: a 28.6 m
// centre block standing 6 m proud of two 19 m wings on its north side. Photos (Wikimedia Commons):
// 清华大学土木工程馆.jpg (葉又嘉, CC BY-SA 4.0, geotagged ≈ 20 m north of the hall, so the front
// faces north), Hall of Civil Engineering of Tsinghua University.jpg (Dquai, CC BY-SA 4.0),
// 2017年清華大學土木工程館春景.jpg and 2021年清華土木館前雪景(2).jpg (CC0). They show two tall
// storeys of dark grey-brown brick on a low granite base; tall dark steel casements with stone
// sills, four bays either side of the door; a pale stone cornice on a row of modillions over a
// light frieze band and a flat roof; a pale stone doorcase with the name on its lintel
// (土木工程館), a glazed double door and a short granite flight with cheek walls; above the door a
// tall round-arched window. Storey heights, the 2.85 m bay and the window sizes are photo
// estimates; the wings and the back repeat the front rhythm (no photos).
const BRICK={colors:['#79726d','#6f6863','#827a74','#6a625d','#76706a'],mortar:'#a29c94'};
const PTS=[[32.9,5.8],[13.4,5.8],[13.4,11.5],[-15.2,11.5],[-15.2,7.9],[-32.9,7.9],[-32.9,-5.8],[-15.7,-5.8],[-15.7,-11.6],[13.9,-11.6],[13.9,-5.4],[32.9,-5.4]];
const STONE=0xd9d2c2,FRAME='#24282a';

export default {
  id:'thu-tumu',campus:'thu',replaces:['way/83990426'],
  build(ctx){
    const {detail,anchor}=ctx,g=new T.Group(),H=11.2,front=11.5,ex=-.9;
    const b=collegiate(ctx,{
      pts:PTS,H,plinth:.6,floors:[.6,5.6],bay:2.85,u0:.4,brick:BRICK,granite:'#9c968c',trim:'#d9d2c2',
      win:{w:1.7,sill:.9,h:f=>f<2?3.2:2.9,cols:3,rows:5,frame:FRAME,recess:true,lintel:'rgba(0,0,0,.18)'},
      courses:[H-1.25],roofFlat:0x6a6a66,   // dark grey flat roof (ESRI aerial)
      roof:{type:'flat',parapet:.55,cornice:STONE,over:.5,brackets:true,bracketPitch:.8,bracketColor:0xd2cbbb},
    });
    const P=b.plain;
    // Doorcase: stone surround and lintel, dark glazed double door, steps with cheek walls.
    P.push(box(4.8,5.0,.3,0xcfc6b2,ex,.6,front+.15),box(5.2,.5,.45,STONE,ex,5.6,front+.22));
    P.push(box(2.2,3.6,.06,0x2a2725,ex,.75,front+.31));
    if(detail>0){
      P.push(box(2.0,.12,.05,0x3a4448,ex,3.0,front+.35),box(2.6,.6,.06,0xb8ae98,ex,4.55,front+.31));   // transom bar, name panel
      for(let i=0;i<4;i++)P.push(box(5.6,.15,.34*(4-i)+.2,0x9b968c,ex,i*.15,front+.3+(.34*(4-i)+.2)/2));
      for(const s of [-1,1])P.push(box(.55,.9,1.75,0xa29d93,ex+s*3.05,0,front+1.15));
      // Round-arched window over the door: dark glass, glazing bars, brick arch ring.
      const w=2.4,y0=6.3,hh=2.6,r=w/2;
      P.push(box(4.6,4.5,.04,0x857d77,ex,6.1,front+.02));   // brick panel over the bay's own windows
      P.push(box(w,hh,.06,0x394a52,ex,y0,front+.06));
      const arch=new T.CylinderGeometry(r,r,.06,detail>1?16:8,1,false,-Math.PI/2,Math.PI);arch.rotateX(-Math.PI/2);
      P.push(part(arch,0x394a52,pose(ex,y0+hh,front+.06)));
      const ring=new T.TorusGeometry(r+.12,.13,4,detail>1?16:8,Math.PI);
      P.push(part(ring,0x6a625d,pose(ex,y0+hh,front+.07)));
      P.push(box(w+.3,.12,.18,STONE,ex,y0-.12,front+.05));
      if(detail>1){
        for(const dx of [-.6,0,.6])P.push(box(.05,hh+r*.9,.05,0x24282a,ex+dx,y0,front+.1));
        for(let k=1;k<4;k++)P.push(box(w,.05,.05,0x24282a,ex,y0+k*hh/4,front+.1));
        // Flagpole on the forecourt (snow photos) and a pair of wall lanterns.
        P.push(cylinder(.07,.05,9,0xcfcfca,ex-9,0,front+9,6));
        for(const s of [-1,1])P.push(box(.25,.45,.25,0x1e1e1e,ex+s*2.9,3.3,front+.4));
      }
    }
    b.finish(g);
    g.position.set(anchor.center.x,anchor.ground,anchor.center.z);
    g.rotation.y=182.54*Math.PI/180;   // front (local +z) faces north; OSM long side 2.5° off east
    return g;
  }
};
