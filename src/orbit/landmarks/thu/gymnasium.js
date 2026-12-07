import * as T from 'three';
import {box,cylinder,lathe,part,pose,loft,surface} from '../lib/geometry.js';
import {walls,coping,rect} from '../lib/massing.js';
import {deck,roofMaterial} from '../lib/roof.js';

// 综合体育馆 (清华大学体育中心, 2001; 12 000 m², cast-in-place RC; 48.25 m to the arch top per the
// project board in gym_side.jpg). From gym_arch.jpg, gym_front.jpg, gym_side.jpg (Baidu, reference
// only), 清華大學綜合體育館.jpg and 從主樓看….jpg (葉又嘉, CC BY-SA 4.0) and the ESRI aerial: a
// square podium clad in silver standing-seam metal with two broad flights of granite steps on the
// south front either side of a central entrance block; on it a round drum ringed by ≈ 40 slender
// white piers in front of a continuous glazed clerestory; a low silver dome; and the huge white
// concrete double arch spanning east–west over the dome, its two ribs ≈ 8 m apart, linked by
// cross-members and glazing. Dome rise (to the 29 m published crown) and drum heights are estimates.
// Podium deck: the aerial shows a mid grey standing-seam roof, darker than the dome (0xa9adb0 here;
// the earlier 0xc4c8cb rendered as a white slab, critique 5 #1); the dome keeps the lighter silver.
// Round 34 (critique 32; gym_front.jpg, gym_arch.jpg): the drum is not glass all the way down —
// a pale warm stone wall carries a white projecting ledge, and only the band above it is the glazed
// clerestory behind the white piers, its glass a grey-teal, not saturated blue. The dome was plain
// grey with no map, so the shared flat-roof shader painted condensers and skylights on its crown
// (the floating rectangles): it now has its own standing-seam map, which also keeps that off.
const SILVER=0xc4c8cb,DECK=0xa9adb0,WHITE=0xefeee9,GLASS=0x5b6a72,STONE=0xd6cbbb;

export default {
  id:'thu-gymnasium',campus:'thu',replaces:['way/83799756'],
  build(ctx){
    const {detail,anchor}=ctx,g=new T.Group(),plain=[];
    const seg=detail>1?64:detail?40:24,PH=6,R=36;
    // Podium with standing-seam roof terraces and a white upper band.
    const pod=rect(-51,-46.5,51,46.5);
    plain.push(walls(pod,0,PH,{color:0xd9d9d5}),...coping(pod,PH,.5,WHITE,.1));
    const decks=[deck(pod,PH)];   // grey membrane (lib/roof.js) under the standing seams
    if(detail>0)for(let x=-50;x<=50;x+=detail>1?2.5:5)plain.push(box(.08,.08,92,0x8e9396,x,PH,0));
    // Plant on the podium corners (aerial: air handlers and a lift head on the north side).
    if(detail>0)for(const [x,z] of [[-44,-40],[44,-40]])plain.push(box(3.2,2.6,3.0,0xc6c3bc,x,PH,z),box(3.5,.18,3.3,0x9c9993,x,PH+2.6,z));
    if(detail>0)for(let i=0;i<4;i++)plain.push(box(2.4,1.2,1.4,0xb5b7b5,-30+i*4,PH,-42),box(2.4,1.2,1.4,0xb5b7b5,18+i*4,PH,-42));
    // South front: central entrance block, two broad flights rising to the podium deck.
    plain.push(box(14,PH,8,0xe2e1dc,0,0,50.5),box(15,.5,9,WHITE,0,PH,50.5),box(10,3.2,.1,GLASS,0,0,54.56));
    for(const s of [-1,1]){
      for(let i=0;i<20;i++)plain.push(box(16,.3,.42*(20-i),0xa9a69f,s*16,i*.3,46.5+.42*(20-i)/2));
      plain.push(box(.5,PH+1,8.6,0xd9d9d5,s*24.2,0,50.8),box(.5,PH+1,8.6,0xd9d9d5,s*7.8,0,50.8));
    }
    // Drum: glazed clerestory behind a ring of white piers, white ring beam.
    plain.push(cylinder(R-1.2,R-1.2,3.6,STONE,0,PH,0,seg),cylinder(R+.9,R+.9,.45,WHITE,0,PH+3.6,0,seg));
    plain.push(cylinder(R-1.2,R-1.2,4.4,GLASS,0,PH+4.05,0,seg));
    if(detail>0){const n=40;for(let i=0;i<n;i++){const a=i/n*Math.PI*2;plain.push(box(.6,8.6,1.2,WHITE,Math.cos(a)*(R-.2),PH,Math.sin(a)*(R-.2),-a));}}
    plain.push(cylinder(R+.6,R+.6,1.6,WHITE,0,PH+8.4,0,seg));
    // Low silver dome to the 29 m crown, with standing seams at detail 2.
    const prof=[];for(let i=0;i<=12;i++){const t=i/12;prof.push([R*Math.cos(t*Math.PI/2)**.85,13*Math.sin(t*Math.PI/2)]);}
    // Dome: lathe UVs run round (u) and up the profile (v); 48 standing seams round the map, a
    // faint weathering gradient towards the eave.
    const domeMap=ctx.canvas(detail>1?512:256,64,(c,w,h)=>{
      const gr=c.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#b9bdc0');gr.addColorStop(.5,'#c6cacc');gr.addColorStop(1,'#cdd0d2');
      c.fillStyle=gr;c.fillRect(0,0,w,h);
      for(let i=0;i<48;i++){const x=i/48*w;c.fillStyle='rgba(255,255,255,.35)';c.fillRect(x,0,Math.max(1,w/400),h);c.fillStyle='rgba(0,0,0,.10)';c.fillRect(x+Math.max(1,w/400),0,Math.max(1,w/400),h);}
    });
    domeMap.wrapS=T.RepeatWrapping;
    g.add(ctx.merge([lathe(prof,0xffffff,0,PH+10,0,seg)],ctx.material({map:domeMap,snow:1,flat:true,side:T.DoubleSide})));
    // The double arch: parabolic white ribs from the ground outside the podium to 48.25 m.
    const span=58,top=48.25,steps=detail>1?28:detail?16:10;
    const arch=z=>{const p=[];for(let i=0;i<=steps;i++){const x=-span+2*span*i/steps;p.push(new T.Vector3(x,top*(1-(x/span)**2),z));}return p;};
    const sec=[[-1.3,-1.3],[1.3,-1.3],[1.3,1.3],[-1.3,1.3]];
    for(const z of [-12,-4])plain.push(loft(sec,arch(z),WHITE));
    if(detail>0){
      for(let i=2;i<steps-1;i+=2){const x=-span+2*span*i/steps,y=top*(1-(x/span)**2);plain.push(box(.5,.6,8,WHITE,x,y-.3,-8));}
      // Glazing between the ribs over the dome.
      plain.push(surface(steps,1,(u,v)=>{const x=-span*.55+u*span*1.1;return [x,top*(1-(x/span)**2)-.6,-11+v*6];},0x9fb9c6));
      const s=plain[plain.length-1].geometry;s.computeVertexNormals();
    }
    g.add(ctx.merge(plain,ctx.material({snow:.9,flat:true,side:T.DoubleSide})),ctx.merge(decks,roofMaterial(ctx)));
    g.position.set(anchor.center.x,anchor.ground,anchor.center.z);
    g.rotation.y=1.96*Math.PI/180;
    return g;
  }
};
