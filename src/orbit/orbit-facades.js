// Shader-drawn façades for the ordinary buildings: storey-aligned windows with frames,
// mullions, sills and reflective glass, plus doors with canopies and steps at the
// entrances. Parameters per building come from data/facades.json (tools/detail/facades.py);
// hero landmarks with modelled parts are left untouched.
import * as T from 'three';
// Generic rule-based windows are switched off: on most buildings they covered the PKU-3D models'
// own doors and windows with a uniform grid that did not match the real façades. The researched
// parameters stay in data/facades.json; landmark modules model windows from photos instead.
const facadeData={};
import {quality,onQualityChange} from './orbit-quality.js';

export const FACADE_ROWS=6;          // texels per building in the parameter texture
export const PROP_SWATCH=14;         // material code for canopies and steps: plain, never glazed

// Detail level for the façade function: 0 compiled out (low tier: walls keep the model's own
// paint, no extra shader cost), 1 plain windows without surrounds/ledges/blinds, 2 full.
export function facadeLevel(){return 0;}

// Compile the façade code into the near-building material only when the tier draws it.
export function facadeDefines(material){
  const apply=tier=>{
    const on=facadeLevel(tier)>0;
    if(on===('FACADES' in material.defines))return;
    if(on)material.defines.FACADES=1;else delete material.defines.FACADES;
    material.needsUpdate=true;
  };
  apply(quality.tier);
  onQualityChange(apply);
}

// Pack every building's parameters into one RGBA float texture, one row per model.
export function facadeTexture(models,folder){
  const table=facadeData[folder.includes('tsinghua')?'thu':'pku']||{};
  const data=new Float32Array(models.length*FACADE_ROWS*4);
  for(const [i,m] of models.entries()){
    const f=table[m.id];
    if(!f)continue;
    const o=i*FACADE_ROWS*4;
    const ent=f.ent||[];
    const e1=ent[0]||[0,0,-1,0],e2=ent[1]||[0,0,-1,0];
    // Base from the runtime bounds: orbit.js lifts every model onto the terrain after loading.
    data.set([m.bounds[1],f.fh,f.g,f.st],o);
    data.set([f.wall[0]/255,f.wall[1]/255,f.wall[2]/255,f.sty+16*(f.flat||0)],o+4);
    data.set([f.w[0],f.w[1],f.w[2],f.w[3]],o+8);
    data.set([f.frame[0]/255,f.frame[1]/255,f.frame[2]/255,f.px],o+12);
    data.set([f.pz,e1[0],e1[1],e1[2]*8+e1[3]],o+16);
    // Base-course colour packed as 5-bit RGB, plus how many storeys it covers.
    const base=f.base?(((f.base[0]>>3)<<10)|((f.base[1]>>3)<<5)|(f.base[2]>>3))*4+(f.bs||1):0;
    data.set([e2[0],e2[1],e2[2]*8+e2[3],base],o+20);
  }
  const texture=new T.DataTexture(data,FACADE_ROWS,models.length,T.RGBAFormat,T.FloatType);
  texture.needsUpdate=true;
  return texture;
}

export function facadeUniforms(models,folder){
  const uniforms={facadeTex:{value:facadeTexture(models,folder)},facadeLevel:{value:facadeLevel(quality.tier)}};
  onQualityChange(tier=>{uniforms.facadeLevel.value=facadeLevel(tier);});
  return uniforms;
}

// Vertex side: pass the model index on; the parameter rows are read per wall fragment
// (texelFetch, one cache line) instead of six fetches for every one of ~3 M vertices.
export const facadeVertexGLSL=`
flat varying float fOwner;
void facadeFetch(float owner,float count){fOwner=owner;}`;

// Fragment side. facadeShade() repaints a wall fragment and reports how much of it is glass
// and whether the room behind is lit at night. It must run before sceneLight().
export const facadeFragmentGLSL=`
flat varying float fOwner;
uniform sampler2D facadeTex;
uniform float facadeLevel;
vec4 fA,fB,fC,fD,fE,fF;
float facadeHash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
// Antialiased box coverage: 1 inside the rectangle, soft edges one footprint wide.
float facadeBox(vec2 d,vec2 hs,float aa){
  vec2 c=smoothstep(hs+aa,hs-aa,abs(d));
  return c.x*c.y;
}
struct Facade{vec3 rgb;float glass;float lit;float door;};
// paint = original voxel colour, rgb = colour after grain/micro detail.
Facade facadeShade(vec3 paint,vec3 rgb,vec3 world,vec3 n,float sw,float footprint){
  Facade f;f.rgb=rgb;f.glass=0.;f.lit=-1.;f.door=0.;
  if(facadeLevel<.5 || abs(n.y)>.5 || sw==${PROP_SWATCH}.)return f;
  int row=int(fOwner+.5);
  fA=texelFetch(facadeTex,ivec2(0,row),0);
  if(fA.w<.5)return f;
  fB=texelFetch(facadeTex,ivec2(1,row),0);fC=texelFetch(facadeTex,ivec2(2,row),0);
  fD=texelFetch(facadeTex,ivec2(3,row),0);fE=texelFetch(facadeTex,ivec2(4,row),0);
  fF=texelFetch(facadeTex,ivec2(5,row),0);
  vec3 a=abs(n);
  bool xFace=a.x>a.z;
  float u=xFace?world.z:world.x;
  float phase=xFace?fE.x:fD.w;
  float v=world.y-fA.x;
  float ground=fA.z,storeyH=fA.y,storeys=fA.w;
  float bay=fC.x,winW=fC.y,winH=fC.z,sill=fC.w;
  int style=int(mod(fB.w+.5,16.));
  // Flat repaint keeps half the material grain so rendered walls do not look quilted.
  vec3 wall=fB.rgb+(rgb-paint)*.5;
  bool flatWall=fB.w>=16.||sw==12.||sw==13.;
  if(!flatWall)wall=rgb;
  if(style==5)wall=mix(wall,fB.rgb,.5);
  if(fF.w>0.){
    float packed=floor(fF.w/4.),baseStoreys=fF.w-packed*4.;
    vec3 baseRGB=vec3(floor(packed/1024.),floor(mod(packed,1024.)/32.),mod(packed,32.))/31.;
    if(v<fA.z+(baseStoreys-1.)*fA.y-.02)wall=baseRGB+(rgb-paint)*.5;
  }
  // Grid fade: once the window is a couple of pixels wide draw the average instead.
  float fade=1.-smoothstep(winW*.18,winW*.55,footprint);
  if(fade<=0.){
    float cover=winW*min(winH,storeyH-.6)/(bay*storeyH);
    f.rgb=mix(wall,fB.rgb*.55,cover*.9);f.glass=cover*.6;return f;
  }
  float aa=max(footprint*.8,.01);
  // Storey index: a taller ground storey, then regular floors, parapet above the last.
  float fi=v<ground?0.:1.+floor((v-ground)/storeyH);
  float sBase=fi<.5?0.:ground+(fi-1.)*storeyH;
  float sH=fi<.5?ground:storeyH;
  float dv=v-sBase;
  float ci=floor((u-phase)/bay+.5);
  float du=u-phase-ci*bay;
  bool parapet=fi>=storeys-.5 && v>sBase+sH-.05 || v>ground+storeyH*(storeys-1.)+.02;
  // Entrances: a door replaces the ground-floor window on the matching wall.
  float dir=xFace?(n.x>0.?0.:1.):(n.z>0.?3.:4.);
  float doorMask=0.,doorHalf=0.,doorU=0.;
  for(int k=0;k<2;k++){
    vec4 e=k==0?vec4(fE.yzw,0.):vec4(fF.xyz,0.);
    float code=e.z;if(code<0.)continue;
    float edir=floor(code/8.),ew=code-edir*8.;
    if(abs(edir-dir)>.5)continue;
    float eu=xFace?e.y:e.x;
    float m=facadeBox(vec2(u-eu,v-1.4),vec2(ew*.5,1.4),aa);
    if(m>doorMask){doorMask=m;doorHalf=ew*.5;doorU=eu;}
    float beside=facadeBox(vec2(u-eu,v-1.6),vec2(ew*.5+.9,1.8),aa);
    if(beside>0.&&fi<.5)du=99.;      // no window right beside the door
  }
  vec3 frame=fD.rgb;
  vec3 col=wall;
  // Ground-floor base course: stone plinth or darker band under the first windows.
  if(v<.55 && style!=1)col=mix(col,col*vec3(.78,.78,.80),facadeBox(vec2(0.,v-.275),vec2(99.,.275),aa));
  if(!parapet){
    float wH=fi<.5?min(winH*1.25,sH-sill-.5):min(winH,sH-sill-.3);
    float wW=winW;
    if(style==5){wW=bay-.28;}                  // curtain wall: glazing band between slim piers
    vec2 d=vec2(du,dv-sill-wH*.5);
    vec2 hs=vec2(wW*.5,wH*.5);
    float opening=facadeBox(d,hs,aa);
    if(opening>0.){
      // Window surround / sill: white or red reveal for the brick styles.
      float surround=facadeBox(d,hs+.13,aa)-opening;
      float inner=facadeBox(d,hs-.07,aa);
      vec3 glassBase=mix(vec3(.30,.36,.40),vec3(.40,.46,.50),facadeHash(vec2(ci,fi)+fA.xy));
      float h=facadeHash(vec2(ci*3.1,fi*7.7)+fB.xy);
      vec3 room=glassBase;
      if(facadeLevel>1.5){
        // Curtains and blinds behind some of the glass.
        float curtain=step(.80,h);
        float blind=step(.93,h);
        float drop=smoothstep(-.1,.1,(d.y+hs.y)-(wH*(.35+.5*fract(h*13.))));
        room=mix(room,vec3(.62,.58,.52),curtain*(1.-drop)*.6);
        // Slats only while they resolve; further out a blind is a flat pale panel.
        float slats=mix(.5,.5+.5*sin(d.y*62.),1.-smoothstep(.02,.05,footprint));
        room=mix(room,mix(vec3(.56,.55,.52),vec3(.70,.69,.66),slats),blind*.7);
        // Mullions: a centre post on paired leaves, a transom on tall openings.
        float mull=0.;
        if(wW>1.15)mull=max(mull,facadeBox(vec2(d.x,0.),vec2(.035,99.),aa));
        if(style==5)mull=max(mull,facadeBox(vec2(fract(d.x/1.4+.5)-.5,0.)*vec2(1.4,1.),vec2(.03,99.),aa));
        if(wH>(style==1?1.45:1.7))mull=max(mull,facadeBox(vec2(0.,d.y-hs.y*.3),vec2(99.,.035),aa));
        room=mix(room,frame,mull*inner);
      }
      vec3 win=mix(frame,room,inner);
      col=mix(col,win,opening);
      f.glass=inner*(1.-((facadeLevel>1.5&&h>.93)?.6:0.));
      f.lit=step(.42,facadeHash(vec2(ci*5.3,fi*2.9)+fB.zw));
      if(facadeLevel>1.5&&(style==1||style==2||style==6))col=mix(col,frame*(style==1?.85:1.),surround*.9);
    }
    // Sill ledge with its shadow line, and storey bands; the low tier skips both.
    if(facadeLevel>1.5){
      float ledge=facadeBox(vec2(du,dv-sill+.06),vec2(wW*.5+.12,.06),aa);
      float ledgeShade=facadeBox(vec2(du,dv-sill-.08),vec2(wW*.5+.12,.05),aa);
      if(style!=5){col=mix(col,mix(frame,wall,.45)*1.04,ledge*.65);col=mix(col,col*.88,ledgeShade*(1.-opening));}
      // Storey bands for 1990s tile and office blocks.
      if((style==4||style==7)&&fi>.5)col=mix(col,col*.90,facadeBox(vec2(0.,dv-.12),vec2(99.,.12),aa));
    }
  }
  if(doorMask>0.){
    float dframe=facadeBox(vec2(u-doorU,v-1.4),vec2(doorHalf-.09,1.33),aa);
    vec3 leaf=style==1||style==3?vec3(.36,.24,.16):vec3(.25,.29,.32);
    vec3 door=mix(frame*.8,leaf,dframe);
    if(facadeLevel>1.5 && doorHalf>1.3)door=mix(door,frame*.8,facadeBox(vec2(u-doorU,0.),vec2(.03,99.),aa)*dframe);
    col=mix(col,door,doorMask);
    f.glass=max(f.glass,dframe*doorMask*(style==1||style==3?0.:.9));
    f.door=doorMask;f.lit=max(f.lit,doorMask);
  }
  f.rgb=mix(wall,col,fade);
  f.glass*=fade;
  return f;
}
// Glass after lighting: sky reflection by Fresnel, a sun glint, and warm rooms at night.
vec3 facadeGlass(vec3 lit,vec3 world,vec3 n,Facade f,vec3 sky,vec3 beam,vec3 sun,float dark,float physical){
  if(f.glass<=0.001)return lit;
  vec3 view=normalize(cameraPosition-world);
  float fres=.05+.40*pow(1.-max(dot(n,view),0.),3.);
  vec3 reflection=sky*(.55+.45*max(0.,n.y+.4))*(1.-dark*.8);
  vec3 halfVec=normalize(sun+view);
  reflection+=beam*pow(max(0.,dot(n,halfVec)),40.)*.6*(1.-dark);
  vec3 colour=mix(lit,reflection,fres*f.glass*physical);
  if(dark>0.&&f.lit>=0.){
    vec3 warm=mix(vec3(.66,.44,.22),vec3(.56,.52,.40),facadeHash(world.xz));
    colour+=f.glass*dark*(f.lit*.9+.08)*warm;
  }
  return colour;
}`;

// Geometry for entrance canopies and steps, drawn with the building shader (owner = model
// index, so they fade in and out with the near mesh). Returns null without entrances.
export function entranceGeometry(model,index,folder){
  const table=facadeData[folder.includes('tsinghua')?'thu':'pku']||{};
  const f=table[model.id];
  if(!f || !f.ent || facadeLevel(quality.tier)===0)return null;   // low tier: no extra draw calls
  const position=[],tint=[];
  const slab=[.80,.79,.76],stone=[.70,.69,.66];
  function box(x0,y0,z0,x1,y1,z1,c){
    const P=[[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0],[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]];
    const faces=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];
    for(const [a,b,c2,d] of faces)for(const i of [a,b,c2,a,c2,d]){position.push(...P[i]);tint.push(c[0]*255,c[1]*255,c[2]*255,PROP_SWATCH);}
  }
  for(const [x,z,dir,w] of f.ent){
    const nx=dir===0?1:dir===1?-1:0,nz=dir===3?1:dir===4?-1:0;
    const tx=nz,tz=-nx;                       // along the wall
    const y=model.bounds[1];
    const hw=w/2+.7,depth=w>3?2.2:1.6,top=Math.min(f.g-.25,3.05);
    // Canopy slab starts inside the wall so a slightly offset voxel face never shows a gap.
    function rect(u0,u1,v0,v1,y0,y1,c){
      const xs=[x+tx*u0+nx*v0,x+tx*u1+nx*v0,x+tx*u1+nx*v1,x+tx*u0+nx*v1];
      const zs=[z+tz*u0+nz*v0,z+tz*u1+nz*v0,z+tz*u1+nz*v1,z+tz*u0+nz*v1];
      box(Math.min(...xs),y0,Math.min(...zs),Math.max(...xs),y1,Math.max(...zs),c);
    }
    rect(-hw,hw,-.4,depth,y+top-.22,y+top,slab);
    if(w>3){
      rect(-hw+.15,-hw+.4,depth-.35,depth-.1,y,y+top-.22,stone);
      rect(hw-.4,hw-.15,depth-.35,depth-.1,y,y+top-.22,stone);
    }
    for(let s=0;s<3;s++)rect(-hw+.2-s*.12,hw-.2+s*.12,-.3,.5+(s+1)*.32,y-.02,y+.38-s*.12,stone);
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.BufferAttribute(new Float32Array(position),3));
  g.setAttribute('tint',new T.BufferAttribute(new Uint8Array(tint),4,true));
  g.setAttribute('owner',new T.BufferAttribute(new Uint16Array(position.length/3).fill(index),1));
  g.computeBoundingSphere();g.computeBoundingBox();
  return g;
}
