import assert from 'node:assert/strict';
import {test} from 'node:test';
import {TIERS,quality,qualityFlags,setQualityTier,setQualityLean,onQualityChange,qualityOverride,guessTier,createGovernor} from '../src/orbit/orbit-quality.js';

test('every tier exposes the shared flags, cheapest first',()=>{
  const keys=['maxDpr','shadowSize','ambientOcclusion','treeDetail','textureSize','landmarkDetail','triangleBudget','glassBlur','pixelBudget','msaa','motionScale','nearModels'];
  for(const tier of TIERS)for(const key of keys)assert.ok(key in qualityFlags(tier),tier+' '+key);
  for(const key of ['maxDpr','shadowSize','triangleBudget','pixelBudget','msaa','motionScale','nearModels'])
    assert.ok(qualityFlags('low')[key]<=qualityFlags('medium')[key] && qualityFlags('medium')[key]<=qualityFlags('high')[key],key);
  assert.equal(qualityFlags('nonsense'),qualityFlags('high'));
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

test('governor steps down on sustained slow frames, ignores single spikes',()=>{
  let t=0;const g=createGovernor({tier:'high',now:()=>t});
  for(let i=0;i<30;i++){t+=16;g.record(i%5?16:120);}
  assert.equal(g.tier,'high');
  for(let i=0;i<10;i++){t+=60;g.record(60);}
  assert.equal(g.tier,'medium');
  // Cooldown: no second step right away.
  for(let i=0;i<10;i++){t+=60;g.record(60);}
  assert.equal(g.tier,'medium');
  t+=5000;for(let i=0;i<10;i++){t+=60;g.record(60);}
  assert.equal(g.tier,'low');
  t+=5000;for(let i=0;i<10;i++){t+=60;g.record(60);}
  assert.equal(g.tier,'low');
  // Idle gaps (> 400 ms) are not frame times.
  for(let i=0;i<20;i++)g.record(2000);
  assert.equal(g.tier,'low');
});

test('governor climbs only after a long fast run and never retries a failed climb',()=>{
  let t=0;const g=createGovernor({tier:'low',now:()=>t});
  for(let i=0;i<39;i++){t+=16;g.record(16);}
  assert.equal(g.tier,'low');
  t+=20000;for(let i=0;i<40;i++){t+=16;g.record(16);}
  assert.equal(g.tier,'medium');
  // The upgrade turns out too slow: step back and stay there.
  t+=5000;for(let i=0;i<10;i++){t+=80;g.record(80);}
  assert.equal(g.tier,'low');
  t+=60000;for(let i=0;i<80;i++){t+=16;g.record(16);}
  assert.equal(g.tier,'low');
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

test('deferred governor climbs only when the camera settles, never at launch or above its ceiling',()=>{
  let t=0;const g=createGovernor({tier:'medium',now:()=>t,deferClimb:true});
  // Fast frames right after launch: no climb yet.
  for(let i=0;i<60;i++){t+=16;g.record(16);}
  assert.equal(g.settle(),'medium');
  t+=20000;for(let i=0;i<40;i++){t+=16;g.record(16);}
  // Due, but not taken mid-drag.
  assert.equal(g.tier,'medium');
  assert.equal(g.settle(),'high');
  // Phones stay at their ceiling.
  t=0;const phone=createGovernor({tier:'medium',now:()=>t,deferClimb:true,ceiling:'medium'});
  t+=30000;for(let i=0;i<80;i++){t+=16;phone.record(16);}
  assert.equal(phone.settle(),'medium');
  const weak=createGovernor({tier:'low',now:()=>t,deferClimb:true,ceiling:'medium'});
  t+=30000;for(let i=0;i<80;i++){t+=16;weak.record(16);}
  assert.equal(weak.settle(),'medium');
});
