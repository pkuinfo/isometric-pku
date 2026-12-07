import * as T from 'three';
import {TIERS,quality,qualityFlags,onQualityChange} from './orbit-quality.js';
import {environmentUniforms} from './orbit-shadow.js';
import {imageTexture} from './orbit-loading.js';

// Both regional renderers share the actual GPU texture. Failed requests can retry.
const atlases = new Map();
export function detailTexture(name) {
  let entry=atlases.get(name);
  if (!entry || (entry.retryAt && Date.now()>=entry.retryAt)) {
    entry={retryAt:0};
    // Decoded off the main thread: a TextureLoader image decodes at its first upload (20–30 ms
    // inside a frame, mid-pan, when the close-up detail arrives).
    entry.promise=imageTexture('art/3d/'+name+'.webp',{priority:'low',flipY:true}).then(texture=>{
      texture.anisotropy=8;
      return texture;
    }).catch(error=>{entry.retryAt=Date.now()+30000;throw error;});
    atlases.set(name,entry);
  }
  return entry.promise;
}

// These classes are assigned only to the registered buildings. The face material
// and orientation further distinguish masonry from glazing, trim and roof planes.
export const wallFinish={
  'way/544328791':1, 'way/33457842':1, 'way/83805067':2,
  'way/444894329':2, 'way/993282841':2,
};

// The tier (detected, governed or pinned with #quality=) drives the shader paths.
// Shader paths follow the tier; a lean tier (surfaceDetail off) takes the low-tier paths.
function syncTier(){environmentUniforms.envTier.value=qualityFlags().surfaceDetail?TIERS.indexOf(quality.tier):0;}
syncTier();onQualityChange(syncTier);

// Atlas files per tier. The 512 px preview ships with the first frame; medium and high
// share the 1024 px pair (albedo + normal/roughness): a 2048 px set cost the high tier
// most of its frame time on 2 GB GPUs (bandwidth and video memory) for detail that the
// relief fade hides at the usual zoom anyway. The low tier samples no atlas at all.
export function materialAtlasNames(flags=qualityFlags()){
  const full=flags.textureSize>=1024;
  return {albedo:full?'materials-1k':'materials-preview',normal:full?'materials-normal-1k':null};
}

// Swatch table shared with tools/detail/material_atlas.py: metres per tile, mean tile
// colour (albedo is normalised by it so the voxel colour keeps each building's identity),
// roughness, Fresnel reflectance at normal incidence and how far the atlas hue may replace
// the voxel hue (brick, glaze, lacquer and paint are recognisable by their colour).
// Per material: [metres per tile, roughness, Fresnel f0, chroma] and [mean tile colour,
// finest repeating feature in metres]. Passed as uniform arrays: dynamically indexed
// const arrays spill to local memory on several GPU drivers and cost a lot per fragment.
const INFO=[
  [1.32,.82,.02,.15],
  [1.32,.82,.02,.45],
  [2.4,.86,.02,0],
  [1.8,.8,.02,.1],
  [1.05,.78,.025,.2],
  [1.05,.3,.05,.5],
  [1.05,.74,.02,.4],
  [2.8,.86,.02,.1],
  [1.55,.52,.03,.5],
  [1.8,.32,.045,.5],
  [1.8,.66,.025,.3],
  [1.45,.9,.02,0],
  [4.2,.06,.06,.1],
  [2.2,.62,.02,0],
  [2,.42,.22,.2],
  [1.8,.76,.02,.1]];
const MEAN=[
  [.557,.562,.548,.053],
  [.644,.433,.368,.053],
  [.799,.769,.699,.3],
  [.667,.631,.553,.45],
  [.403,.415,.415,.21],
  [.183,.4,.298,.21],
  [.565,.357,.257,.21],
  [.301,.301,.301,.9],
  [.367,.421,.366,.31],
  [.557,.172,.121,.4],
  [.407,.31,.212,.3],
  [.627,.616,.576,.5],
  [.433,.527,.583,1.05],
  [.842,.832,.792,1.1],
  [.495,.505,.495,.4],
  [.585,.585,.566,.3]];
export const materialUniforms={
  materialInfo:{value:INFO.map(v=>new T.Vector4(...v))},
  materialMean:{value:MEAN.map(v=>new T.Vector4(...v))},
};
export const materialGLSL=`
uniform sampler2D palette,paletteNormal;uniform float paletteDetail;
uniform vec4 materialInfo[16],materialMean[16];
struct MaterialSample{vec3 albedo;vec3 normal;float rough;float f0;float detail;};
// Callers lower this where another source (the overview facade atlas) already draws the detail.
float materialDamp=1.;
// Planar projection per dominant axis with a tangent frame. Roof tile rows run down the
// fall line of each pitch; detail fades with the pixel footprint so far views stay calm.
MaterialSample sampleMaterial(float sw,vec3 world,vec3 n,vec3 base){
  int i=int(sw);vec4 info=materialInfo[i],meanInfo=materialMean[i];
  // Low tier: voxel colour and the material's roughness only — no projection, no fetches.
  if(envTier<.5){MaterialSample q;q.albedo=base;q.normal=n;q.rough=info.y;q.f0=info.z;q.detail=0.;return q;}
  vec3 a=abs(n);
  vec2 uv;vec3 tangent,bitangent;
  if(a.y>max(a.x,a.z)){
    uv=world.xz;tangent=vec3(1.,0.,0.);bitangent=vec3(0.,0.,1.);
    if(sw>=4. && sw<=6.){
      float down=n.z;
      if(a.x>a.z){uv=vec2(world.z,world.x);tangent=vec3(0.,0.,1.);bitangent=vec3(1.,0.,0.);down=n.x;}
      if(down<0.){uv.y=-uv.y;bitangent=-bitangent;}
    }
  }else if(a.x>a.z){uv=vec2(world.z,-world.y);tangent=vec3(0.,0.,1.);bitangent=vec3(0.,-1.,0.);}
  else{uv=vec2(world.x,-world.y);tangent=vec3(1.,0.,0.);bitangent=vec3(0.,-1.,0.);}
  vec2 coords=uv/info.x;
  vec2 tile=vec2(mod(sw,4.),3.-floor(sw/4.));
  vec2 atlasUV=(tile+.004+.992*fract(coords))*.25;
  vec2 dx=dFdx(coords)*.248,dy=dFdy(coords)*.248;
  float footprint=max(length(dFdx(uv)),length(dFdy(uv)));
  // Atlas detail stops once a metre spans fewer than ~3 px; the fetches are skipped beyond it.
  float detail=(1.-smoothstep(.07,.36,footprint))*materialDamp;
  // Courses narrower than ~3 px read as moiré stripes: soften the pattern toward its mean.
  float fine=1.-.7*smoothstep(meanInfo.w*.35,meanInfo.w*.8,footprint);
  // Relief needs its finest feature (tile rib, brick course) ≥ 4 px: normal-map ribs between
  // 2 and 4 px wide alias into bright moiré lines under the sun's specular lobe.
  float relief=(1.-smoothstep(meanInfo.w*.25,meanInfo.w*.5,footprint))*materialDamp;
  MaterialSample m;
  m.normal=n;m.rough=info.y;m.f0=info.z;m.detail=detail;
  // Far surfaces keep the voxel colour exactly; skip both atlas fetches.
  if(detail<=0.){m.albedo=base;return m;}
  vec3 tex=textureGrad(palette,atlasUV,dx,dy).rgb;
  vec3 mean=meanInfo.rgb;
  vec3 scaled=base*tex/mean;
  float luma=dot(base,vec3(.3,.59,.11))/dot(mean,vec3(.3,.59,.11));
  m.albedo=mix(base,mix(scaled,tex*luma,info.w),detail*.62*fine);
  // paletteDetail: 0 until the normal atlas arrives, then fades to 1 (orbit-scene.js fadeIn).
  if(paletteDetail>0. && relief>.01){
    vec3 bump=textureGrad(paletteNormal,atlasUV,dx,dy).rgb;
    vec2 slope=(bump.xy*2.-1.)*relief*paletteDetail;
    m.normal=normalize(n+tangent*slope.x-bitangent*slope.y);
    m.rough=mix(m.rough,bump.z,detail*paletteDetail);
  }
  return m;
}
`;
