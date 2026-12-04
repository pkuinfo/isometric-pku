// Procedural paint: canvas textures for Qing official-style joinery. All colours are display sRGB.
// Nothing here is photographic; patterns are simplified from reference photos (see research notes).

export const GOLD='#d8b454',GOLD_DARK='#9c7a2a',RED='#9e2a22',RED_DEEP='#7a1d17',BLUE='#1f4a9c',BLUE_DEEP='#142f66',
  GREEN='#2d7a57',GREEN_DEEP='#1c5038',WHITE='#e8e4d6',TILE='#6b6e6a',TILE_DARK='#474a47',STONE='#a39f94',BRICK='#7b7d7a';

// Shelf-packed atlas. add(name,w,h,draw) → rect [x,y,w,h] in 0-1 uv space; texture() paints once.
export function atlas(ctx,size){
  const items=[];let x=0,y=0,row=0;
  const rects={};
  function add(name,w,h,draw){
    if(x+w>size){x=0;y+=row;row=0;}
    if(y+h>size)throw Error('atlas full');
    items.push({x,y,w,h,draw});
    rects[name]=[(x+.5)/size,(y+.5)/size,(w-1)/size,(h-1)/size];
    x+=w;row=Math.max(row,h);
    return rects[name];
  }
  function texture(){
    // One painting step per cell, so the build queue can spread a large atlas over idle slices.
    const tex=ctx.canvas(size,size,[c=>{c.fillStyle='#ffffff';c.fillRect(0,0,size,size);},
      ...items.map(it=>c=>{c.save();c.translate(it.x,it.y);c.beginPath();c.rect(0,0,it.w,it.h);c.clip();it.draw(c,it.w,it.h);c.restore();})]);
    tex.flipY=false;tex.wrapS=tex.wrapT=1001;tex.generateMipmaps=true;
    return tex;
  }
  return {add,texture,rects};
}

export function solid(color){return (c,w,h)=>{c.fillStyle=color;c.fillRect(0,0,w,h);};}

function noise(c,w,h,amount,seed=1){
  let s=seed;
  const rnd=()=>{s=(s*16807)%2147483647;return s/2147483647;};
  for(let i=0;i<w*h/22;i++){
    const v=Math.floor(rnd()*255);
    c.fillStyle=`rgba(${v},${v},${v},${amount})`;
    c.fillRect(rnd()*w,rnd()*h,1.6,1.6);
  }
}

// 筒瓦 barrel tiles: repeat horizontally every tile pitch, vertically every tile length.
// uv: u = position along the eave / pitch, v = distance down the slope / length.
export function barrelTiles(color=TILE,dark=TILE_DARK){
  return (c,w,h)=>{
    c.fillStyle=dark;c.fillRect(0,0,w,h);
    const g=c.createLinearGradient(0,0,w,0);
    g.addColorStop(0,dark);g.addColorStop(.18,color);g.addColorStop(.42,'#858884');g.addColorStop(.62,color);g.addColorStop(.82,dark);g.addColorStop(1,dark);
    c.fillStyle=g;c.fillRect(0,0,w*.74,h);
    // 板瓦 trough between barrels, lighter at the centre.
    const t=c.createLinearGradient(w*.74,0,w,0);
    t.addColorStop(0,dark);t.addColorStop(.5,'#5a5d59');t.addColorStop(1,dark);
    c.fillStyle=t;c.fillRect(w*.74,0,w*.26,h);
    // Overlap joint of consecutive tiles down the slope.
    c.fillStyle='rgba(0,0,0,.28)';c.fillRect(0,h*.90,w,h*.10);
    c.fillStyle='rgba(255,255,255,.08)';c.fillRect(0,0,w,h*.06);
    noise(c,w,h,.10,3);
  };
}
// 瓦当 + 滴水 eave end row: round caps over pointed drips, dark grey with a lighter relief.
export function eaveTiles(){
  return (c,w,h)=>{
    c.fillStyle='#3f423f';c.fillRect(0,0,w,h);
    const n=Math.round(w/14);
    for(let i=0;i<n;i++){
      const x=(i+.5)*w/n,r=w/n*.42;
      c.fillStyle='#5f625e';c.beginPath();c.moveTo(x-r*1.2,h*.46);c.lineTo(x,h*.98);c.lineTo(x+r*1.2,h*.46);c.fill();
      c.fillStyle='#6a6d69';c.beginPath();c.arc(x,h*.34,r,0,7);c.fill();
      c.fillStyle='#4a4d4a';c.beginPath();c.arc(x,h*.34,r*.62,0,7);c.fill();
      c.fillStyle='#777a76';c.beginPath();c.arc(x,h*.34,r*.22,0,7);c.fill();
    }
  };
}

// 旋子彩画 strip for a beam: blue / green ground, 箍头 bands, 旋花 roundels and a central 枋心.
// Pass alternate=true for the neighbouring beam so colours swap, as in the real sequence.
export function caihua(alternate=false,withCentre=true){
  const A=alternate?GREEN:BLUE,B=alternate?BLUE:GREEN,Ad=alternate?GREEN_DEEP:BLUE_DEEP,Bd=alternate?BLUE_DEEP:GREEN_DEEP;
  return (c,w,h)=>{
    c.fillStyle=A;c.fillRect(0,0,w,h);
    const band=h*.12,head=w*.07;
    // 箍头 end bands
    for(const x of [0,w-head]){
      c.fillStyle=B;c.fillRect(x,0,head,h);
      c.fillStyle=GOLD;c.fillRect(x+head*.42,0,head*.16,h);
      c.fillStyle=WHITE;c.fillRect(x+head*.12,0,head*.08,h);c.fillRect(x+head*.80,0,head*.08,h);
    }
    // 藻头 roundels either side of the centre
    const zone=withCentre?w*.22:w*.5;
    for(const sx of [head,w-head-zone]){
      c.fillStyle=Ad;c.fillRect(sx,band,zone,h-2*band);
      for(let k=0;k<2;k++){
        const cx=sx+zone*(k?.72:.28),cy=h/2,r=h*.30;
        c.fillStyle=GOLD;c.beginPath();c.arc(cx,cy,r,0,7);c.fill();
        c.fillStyle=B;c.beginPath();c.arc(cx,cy,r*.74,0,7);c.fill();
        c.fillStyle=WHITE;c.beginPath();c.arc(cx,cy,r*.46,0,7);c.fill();
        c.fillStyle=GOLD;c.beginPath();c.arc(cx,cy,r*.20,0,7);c.fill();
        c.strokeStyle=WHITE;c.lineWidth=Math.max(1,h*.025);
        for(let a=0;a<6;a++){c.beginPath();c.moveTo(cx+Math.cos(a*1.047)*r*.5,cy+Math.sin(a*1.047)*r*.5);c.lineTo(cx+Math.cos(a*1.047)*r*.95,cy+Math.sin(a*1.047)*r*.95);c.stroke();}
      }
    }
    if(withCentre){
      // 枋心 centre panel with a pale ground and a dragon-like gold scroll
      const x0=head+zone,x1=w-head-zone;
      c.fillStyle=GOLD;c.beginPath();c.moveTo(x0,h/2);c.lineTo(x0+h*.4,band*.6);c.lineTo(x1-h*.4,band*.6);c.lineTo(x1,h/2);c.lineTo(x1-h*.4,h-band*.6);c.lineTo(x0+h*.4,h-band*.6);c.closePath();c.fill();
      c.fillStyle=Bd;c.beginPath();c.moveTo(x0+h*.12,h/2);c.lineTo(x0+h*.45,band*.95);c.lineTo(x1-h*.45,band*.95);c.lineTo(x1-h*.12,h/2);c.lineTo(x1-h*.45,h-band*.95);c.lineTo(x0+h*.45,h-band*.95);c.closePath();c.fill();
      c.strokeStyle=GOLD;c.lineWidth=Math.max(1.5,h*.06);c.beginPath();
      const mid=(x0+x1)/2,span=(x1-x0)*.33;
      for(let i=0;i<=24;i++){const t=i/24,x=mid-span+2*span*t;const y=h/2+Math.sin(t*9.4)*h*.17;i?c.lineTo(x,y):c.moveTo(x,y);}
      c.stroke();
      c.fillStyle=GOLD;c.beginPath();c.arc(mid+span*.95,h/2,h*.09,0,7);c.fill();
    }
    // Top and bottom gold/white edge lines
    c.fillStyle=WHITE;c.fillRect(0,band*.35,w,band*.18);c.fillRect(0,h-band*.53,w,band*.18);
    c.fillStyle=GOLD;c.fillRect(0,0,w,band*.3);c.fillRect(0,h-band*.3,w,band*.3);
  };
}

// 匾额: blue ground, gold border, gold calligraphy.
export function plaque(text,font='"KaiTi","STKaiti","AR PL UKai CN","Noto Serif CJK SC","Noto Sans CJK SC",serif',ground=BLUE_DEEP,ink=GOLD){
  return (c,w,h)=>{
    c.fillStyle=GOLD;c.fillRect(0,0,w,h);
    c.fillStyle=ground;c.fillRect(h*.08,h*.08,w-h*.16,h-h*.16);
    c.strokeStyle=GOLD;c.lineWidth=Math.max(1,h*.02);c.strokeRect(h*.14,h*.14,w-h*.28,h-h*.28);
    c.fillStyle=ink;c.textAlign='center';c.textBaseline='middle';
    const size=Math.min(h*.62,(w-h*.6)/text.length*.95);
    c.font=`bold ${size}px ${font}`;
    c.fillText(text,w/2,h*.52,w-h*.5);
  };
}

// 板门 with rows of gilded door nails (门钉) and a 铺首 knocker. rows × cols in the real gate.
export function door(rows=7,cols=7,withKnocker=true){
  return (c,w,h)=>{
    c.fillStyle='#b02a22';c.fillRect(0,0,w,h);
    const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(255,255,255,.07)');g.addColorStop(1,'rgba(0,0,0,.18)');
    c.fillStyle=g;c.fillRect(0,0,w,h);
    c.fillStyle='rgba(0,0,0,.16)';for(let i=1;i<4;i++)c.fillRect(i*w/4-1,0,1.5,h);
    const r=Math.min(w/cols,h/rows)*.19;
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
      const x=(i+.5)*w/cols,y=(j+.5)*h/rows;
      c.fillStyle=GOLD_DARK;c.beginPath();c.arc(x+r*.25,y+r*.3,r,0,7);c.fill();
      c.fillStyle=GOLD;c.beginPath();c.arc(x,y,r,0,7);c.fill();
      c.fillStyle='#f3dc8e';c.beginPath();c.arc(x-r*.3,y-r*.3,r*.4,0,7);c.fill();
    }
    if(withKnocker){
      const x=w*.5,y=h*.56,R=r*2.6;
      c.strokeStyle=GOLD;c.lineWidth=r*.7;c.beginPath();c.arc(x,y+R*.9,R*.9,0,7);c.stroke();
      c.fillStyle=GOLD;c.beginPath();c.arc(x,y,R*.8,0,7);c.fill();
      c.fillStyle=GOLD_DARK;c.beginPath();c.arc(x,y,R*.35,0,7);c.fill();
    }
    c.fillStyle='rgba(0,0,0,.35)';c.fillRect(0,0,w*.025,h);c.fillRect(w-w*.025,0,w*.025,h);
  };
}

// 隔扇 lattice window: red frame, 步步锦 lattice over a dark pane. Pane alpha < 1 glows at night.
export function lattice(cols=3,rows=4,frame=RED){
  return (c,w,h)=>{
    c.clearRect(0,0,w,h);
    c.fillStyle='rgba(28,24,22,.45)';c.fillRect(0,0,w,h);
    c.fillStyle=frame;
    const f=Math.max(2,w*.045);
    c.fillRect(0,0,w,f);c.fillRect(0,h-f,w,f);c.fillRect(0,0,f,h);c.fillRect(w-f,0,f,h);
    const cw=(w-2*f)/cols,ch=(h-2*f)/rows,t=Math.max(1.2,w*.012);
    for(let i=1;i<cols;i++)c.fillRect(f+i*cw-t/2,0,t,h);
    for(let j=1;j<rows;j++)c.fillRect(0,f+j*ch-t/2,w,t);
    // 步步锦: short staggered bars inside each cell
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
      const x=f+i*cw,y=f+j*ch;
      c.fillRect(x+cw*.25-t/2,y,t,ch*.42);c.fillRect(x+cw*.75-t/2,y+ch*.58,t,ch*.42);
      c.fillRect(x,y+ch*.42-t/2,cw*.5,t);c.fillRect(x+cw*.5,y+ch*.58-t/2,cw*.5,t);
      c.fillRect(x+cw*.5-t/2,y+ch*.25,t,ch*.5);
    }
  };
}

export function brick(color=BRICK,rows=10){
  return (c,w,h)=>{
    c.fillStyle='#5f615e';c.fillRect(0,0,w,h);
    const bh=h/rows,bw=bh*2.3;
    for(let j=0;j<rows;j++)for(let i=-1;i<w/bw+1;i++){
      const x=i*bw+(j%2?bw/2:0),shade=((i*7+j*13)%5)*4-8;
      c.fillStyle=`rgb(${123+shade},${125+shade},${122+shade})`;
      c.fillRect(x+1,j*bh+1,bw-2,bh-2);
    }
    noise(c,w,h,.08,5);
  };
}
export function granite(color=STONE){
  return (c,w,h)=>{c.fillStyle=color;c.fillRect(0,0,w,h);noise(c,w,h,.22,9);};
}
export function plaster(color){
  return (c,w,h)=>{c.fillStyle=color;c.fillRect(0,0,w,h);noise(c,w,h,.05,11);};
}

// 斗拱 band seen from a distance: repeating bracket silhouettes, blue-green ground, gold arms.
export function bracketBand(pitch=48){
  return (c,w,h)=>{
    c.fillStyle='#1b2f4a';c.fillRect(0,0,w,h);
    for(let x=0;x<w;x+=pitch){
      c.fillStyle=GREEN_DEEP;c.fillRect(x+pitch*.15,h*.55,pitch*.7,h*.45);
      c.fillStyle=GOLD;c.fillRect(x+pitch*.08,h*.30,pitch*.84,h*.09);c.fillRect(x+pitch*.22,h*.56,pitch*.56,h*.09);
      c.fillStyle='#c7c0a8';c.fillRect(x+pitch*.44,h*.70,pitch*.12,h*.3);
      c.fillStyle=WHITE;for(const k of [.12,.44,.76])c.fillRect(x+pitch*k,h*.40,pitch*.12,h*.08);
      c.fillStyle=GOLD;c.fillRect(x+pitch*.44,h*.06,pitch*.12,h*.1);
    }
    c.fillStyle='rgba(0,0,0,.25)';c.fillRect(0,0,w,h*.05);
  };
}
