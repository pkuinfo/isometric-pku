import assert from 'node:assert/strict';
import {readFile,readdir} from 'node:fs/promises';
import {test} from 'node:test';
import {TIERS,quality,qualityFlags,setQualityTier,setQualityLean,onQualityChange,qualityOverride,guessTier} from '../src/orbit/orbit-quality.js';

test('every tier exposes the shared flags, cheapest first',()=>{
  const keys=['maxDpr','shadowSize','ambientOcclusion','treeDetail','textureSize','landmarkDetail','triangleBudget','glassBlur','pixelBudget','msaa','nearModels'];
  for(const tier of TIERS)for(const key of keys)assert.ok(key in qualityFlags(tier),tier+' '+key);
  for(const key of ['maxDpr','shadowSize','pixelBudget','msaa','nearModels'])
    assert.ok(qualityFlags('low')[key]<=qualityFlags('medium')[key] && qualityFlags('medium')[key]<=qualityFlags('high')[key],key);
  assert.equal(qualityFlags('nonsense'),qualityFlags('high'));
});

// The low tier has no façade textures to dress its overview meshes, so a building outside the
// budget shows as a crumpled box: its triangle budget must hold a close view's buildings.
test('low tier keeps close views on detailed models; phones and 2 GB devices get a smaller budget',()=>{
  const before=quality.device;
  try{
    quality.device={mobile:false,memory:8};
    assert.ok(qualityFlags('low').triangleBudget>=1200000);
    assert.ok(qualityFlags('low').shadowSize>=2048);
    for(const device of [{mobile:true,memory:4},{mobile:false,memory:2}]){
      quality.device=device;
      assert.ok(qualityFlags('low').triangleBudget<=500000);
      assert.ok(qualityFlags('low').shadowSize<2048);
      assert.ok(qualityFlags('low').midModels);
      assert.equal(qualityFlags('medium').triangleBudget,950000);
    }
  }finally{quality.device=before;}
});

// Reduced models (tools/detail/mid_simplify.mjs) replace the detailed ones on the low tier only.
test('only the low tier takes reduced models, all of them present and lighter',async()=>{
  assert.deepEqual(TIERS.map(tier=>!!qualityFlags(tier).midModels),TIERS.map(tier=>tier==='low'));
  const {models,midRevision}=JSON.parse(await readFile(new URL('../art/3d/catalog.json',import.meta.url),'utf8'));
  assert.match(midRevision,/^[0-9a-f]{16}$/);
  const files=new Set(await readdir(new URL('../art/3d/models/',import.meta.url)));
  for(const m of models){
    assert.equal(!!m.mid,m.detail>8000,m.id);
    assert.equal(files.has(m.file+'.mid.bin.gz'),!!m.mid,m.id);
    if(m.mid)assert.ok(m.mid<=m.detail,m.id);
  }
});

test('URL override is read from hash or query',()=>{
  assert.equal(qualityOverride('#view=all&quality=low'),'low');
  assert.equal(qualityOverride('?quality=medium'),'medium');
  assert.equal(qualityOverride('#quality=ultra'),null);
  assert.equal(qualityOverride(''),null);
});

test('device guess',()=>{
  assert.equal(guessTier({renderer:'ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero)), SwiftShader driver)'}),'low');
  assert.equal(guessTier({renderer:'ANGLE (NVIDIA Corporation, NVIDIA GeForce GTX 750 Ti/PCIe/SSE2, OpenGL ES 3.2)',memory:8,cores:8,width:1440,height:900}),'medium');
  assert.equal(guessTier({renderer:'NVIDIA GeForce GT 730',memory:8,cores:8}),'low');
  assert.equal(guessTier({renderer:'ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Direct3D11)',memory:8,cores:16,width:2560,height:1440}),'high');
  assert.equal(guessTier({renderer:'Mali-G52',memory:4,cores:8,width:393,height:851,dpr:2.75,mobile:true}),'low');
  assert.equal(guessTier({renderer:'Adreno (TM) 650',memory:8,cores:8,width:412,height:915,dpr:2.6,mobile:true}),'medium');
  assert.equal(guessTier({renderer:'Apple GPU',width:390,height:844,dpr:3,mobile:true}),'medium');
  assert.equal(guessTier({renderer:'Intel(R) UHD Graphics 620',memory:8,cores:8}),'low');
  assert.equal(guessTier({renderer:'',memory:2,cores:8}),'low');
  assert.equal(guessTier({renderer:'',memory:4,cores:8}),'medium');
  assert.equal(guessTier({}),'high');
});



test('setQualityTier notifies listeners once per change',()=>{
  const seen=[];const off=onQualityChange((tier,flags)=>seen.push([tier,flags.msaa]));
  const before=quality.tier;
  setQualityTier('low');setQualityTier('low');setQualityTier('bogus');setQualityTier('high');
  off();setQualityTier('medium');
  assert.deepEqual(seen,before==='low'?[['high',4]]:[['low',0],['high',4]]);
  setQualityTier(before);
});

test('lean keeps the tier but drops per-pixel surface detail',()=>{
  setQualityTier('high');
  assert.equal(qualityFlags().surfaceDetail,true);
  let calls=0;const off=onQualityChange(()=>calls++);
  setQualityLean(true);
  assert.equal(quality.tier,'high');assert.equal(qualityFlags().surfaceDetail,false);assert.equal(qualityFlags().ambientOcclusion,false);
  assert.equal(qualityFlags().maxDpr,2);
  setQualityLean(false);off();
  assert.equal(calls,2);assert.equal(qualityFlags().surfaceDetail,true);
  assert.equal(qualityFlags('low').surfaceDetail,false);
});

test('no tier switches at runtime: the module has no frame-time governor and no motion scaling',async()=>{
  const mod=await import('../src/orbit/orbit-quality.js');
  assert.equal(mod.createGovernor,undefined);
  for(const tier of TIERS)assert.equal('motionScale' in qualityFlags(tier),false,tier);
});
