import {box} from '../lib/geometry.js';
import {rect,glass} from '../lib/massing.js';
import {collegiate,upText} from '../lib/collegiate.js';

// 科学馆 (Science Building, Murphy & Dana, 1919), west side of the 大草坪, entrance facing the lawn
// (east). From Science_Building_of_Tsinghua_University.jpg and 清華大學科學館.jpg (CC BY-SA 4.0):
// three storeys of red face brick on a granite plinth, windows in pairs with dark-green multi-pane
// sashes and white sills, a low hipped roof (light grey in the ESRI aerial) on deep eaves with a
// bracket row; the centre bay rises above the eaves as a brick tower with a tall round-arched
// window, three slender windows over it, a stepped parapet, a dark-green doorcase with a small
// pediment under the bronze "SCIENCE BVILDING" board, lanterns either side and granite steps with
// cheek walls. Storey heights, bay (3.8 m) and tower width are photo estimates.
const BRICK={colors:['#b4644f','#a95a46','#bd6e57','#9f5541','#b06150'],mortar:'#cdb9a8'};
const GREEN='#21352e';

export default {
  id:'thu-science-hall',campus:'thu',replaces:['way/79701310'],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const g=new T.Group();
    const b=collegiate(ctx,{
      pts:rect(-30.6,-10.8,30.6,10.8),H:13.6,plinth:1.2,floors:[1.2,5.4,9.4],bay:3.8,brick:BRICK,
      win:{w:1.0,pair:.42,sill:.95,h:f=>f<2?2.5:f<6?2.6:2.3,cols:2,rows:4,frame:GREEN,recess:true},
      roof:{type:'hip',rise:3.8,overhang:1.3,color:0x8c8a83,brackets:true,fascia:0x5d655f},
      entrance:{x:0,w:8.4,proud:.9,top:16.2,cap:0xb1624d,steps:[7,6.4],draw(c,w,h){
        const m=w/2;
        c.fillStyle='#8f8c85';c.fillRect(0,0,w,1.2);
        // Doorcase: green frame, glazed double door, pediment, bronze name board.
        c.fillStyle=GREEN;c.fillRect(m-1.45,1.2,2.9,3.6);
        glass(c,m-1.05,1.25,2.1,2.9,{cols:2,rows:4,frame:'#1c2e28',bar:.06,color:'rgba(40,64,60,.6)'});
        c.beginPath();c.moveTo(m-1.6,4.8);c.lineTo(m+1.6,4.8);c.lineTo(m,5.45);c.closePath();c.fill();
        c.fillStyle='#3d3a32';c.fillRect(m-1.9,5.55,3.8,.55);
        upText(c,'SCIENCE BVILDING',m,5.83,.34,'#c9b27a',undefined,.04);
        // Tall round-arched window over the door, three slender lights above it.
        glass(c,m-1.25,6.5,2.5,3.4,{cols:4,rows:5,frame:'#1c2e28',bar:.05});
        c.fillStyle='#1c2e28';c.beginPath();c.arc(m,9.9,1.25,0,Math.PI);c.fill();
        c.fillStyle='rgba(48,58,62,.55)';c.beginPath();c.arc(m,9.9,1.17,0,Math.PI);c.fill();
        c.strokeStyle='#a2533f';c.lineWidth=.28;c.beginPath();c.arc(m,9.9,1.45,0,Math.PI);c.stroke();
        for(const dx of [-1.1,0,1.1])glass(c,m+dx-.32,11.4,.64,2.4,{cols:1,rows:4,frame:'#1c2e28',bar:.05});
        c.fillStyle='#e6e1d5';c.fillRect(0,h-.3,w,.3);
        // Red name boards beside the door.
        c.fillStyle='#8d2a22';c.fillRect(m-2.4,1.9,.45,1.9);c.fillRect(m+1.95,1.9,.45,1.9);
      }},
    });
    // Stepped parapet above the tower, lanterns at the door.
    const front=10.8+.9;
    b.plain.push(box(5.4,.7,4,0xb1624d,0,16.2,front-2),box(5.7,.12,4.2,0x8b8a84,0,16.9,front-2),box(5.7,.2,.3,0xe4dfd3,0,16.85,front-.05));
    if(detail>1)for(const x of [-2.1,2.1])b.plain.push(box(.28,.5,.28,0x1f2b27,x,3.9,front+.25),box(.08,.08,.4,0x1f2b27,x,4.0,front+.05));
    for(const s of [-1,1])b.plain.push(box(.6,1.4,2.6,0x9b978e,s*3.4,0,front+1.3));
    b.finish(g);
    g.position.set(anchor.center.x,anchor.ground,anchor.center.z);
    g.rotation.y=(3.99+90)*Math.PI/180;
    return g;
  }
};
