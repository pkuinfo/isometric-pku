import assert from 'node:assert/strict';
import {test} from 'node:test';
import {backoff,transient,retry,fetchRetry,contextGuard,lastReload,takeReload,reloadOnce,RELOAD_GAP,dropOldCopies} from '../src/orbit/orbit-retry.js';

const instant={sleep:async()=>{}};

test('backoff grows, is capped and jittered around the ideal delay',()=>{
  const mid={random:()=>.5};
  assert.equal(backoff(1,mid),700);
  assert.equal(backoff(2,mid),1680);
  assert.equal(backoff(9,mid),8000);
  assert.equal(backoff(1,{random:()=>0}),525);
  assert.equal(backoff(1,{random:()=>1}),875);
});

test('client errors are final, everything else is transient',()=>{
  assert.equal(transient(new TypeError('Failed to fetch')),true);
  assert.equal(transient({status:503}),true);
  assert.equal(transient({status:429}),true);
  assert.equal(transient({status:404}),false);
});

test('retry resolves after transient failures and reports each retry',async()=>{
  const seen=[],waits=[];
  const value=await retry(async attempt=>{seen.push(attempt);if(attempt<2)throw new TypeError('dropped');return 'ok';},
    {sleep:async ms=>{waits.push(ms);},onRetry:(e,n)=>seen.push('retry'+n),random:()=>.5});
  assert.equal(value,'ok');
  assert.deepEqual(seen,[0,'retry1',1,'retry2',2]);
  assert.deepEqual(waits,[700,1680]);
});

test('retry gives up after its budget or on a permanent error',async()=>{
  let calls=0;
  await assert.rejects(retry(async()=>{calls++;throw new TypeError('down');},{tries:3,...instant}),/down/);
  assert.equal(calls,3);
  calls=0;
  await assert.rejects(retry(async()=>{calls++;throw Object.assign(new Error('gone'),{status:404});},instant),/gone/);
  assert.equal(calls,1);
});

test('fetchRetry rereads truncated bodies and bypasses the cache on retries',async()=>{
  const requests=[];
  const fetcher=async(url,options)=>{
    requests.push(options?.cache||'default');
    if(requests.length===1)return {ok:false,status:503};
    if(requests.length===2)return {ok:true,json:async()=>{throw new TypeError('body stream truncated');}};
    return {ok:true,json:async()=>({models:[]})};
  };
  assert.deepEqual(await fetchRetry('catalog.json',{fetcher,options:{cache:'no-cache'},...instant}),{models:[]});
  assert.deepEqual(requests,['no-cache','reload','reload']);
  await assert.rejects(fetchRetry('missing.json',{fetcher:async()=>({ok:false,status:404}),...instant}),e=>e.status===404);
});

function fakeTimers(){
  const timers=new Map();let id=0;
  return {timers,setTimer:(fn)=>{timers.set(++id,fn);return id;},clearTimer:t=>timers.delete(t),
    fire(){for(const [k,fn] of [...timers]){timers.delete(k);fn();}}};
}

test('a lost context blocks drawing until restored',()=>{
  const clock=fakeTimers(),events=[];
  const guard=contextGuard({...clock,onLost:()=>events.push('lost'),onRestored:()=>events.push('restored'),onGiveUp:()=>events.push('give up')});
  const live={isContextLost:()=>false};
  assert.equal(guard.canDraw(live),true);
  guard.lose();
  assert.equal(guard.canDraw(live),false);
  guard.restore();
  assert.equal(guard.canDraw(live),true);
  clock.fire();
  assert.deepEqual(events,['lost','restored']);
  // The browser can report a lost context before the event arrives.
  assert.equal(guard.canDraw({isContextLost:()=>true}),false);
});

test('a context that never comes back escalates once',()=>{
  const clock=fakeTimers(),events=[];
  const guard=contextGuard({...clock,onLost:()=>events.push('lost'),onGiveUp:()=>events.push('give up')});
  guard.lose();clock.fire();clock.fire();
  assert.deepEqual(events,['lost','give up']);
  assert.equal(guard.lost,true);
  guard.restore();
  assert.equal(guard.lost,false);
});

test('a hidden map waits for its return before it gives up',()=>{
  const clock=fakeTimers(),events=[];let hidden=false;
  const guard=contextGuard({...clock,watching:()=>!hidden,onGiveUp:()=>events.push('give up')});
  guard.wake();assert.equal(clock.timers.size,0);   // nothing lost, nothing to wait for
  guard.lose();hidden=true;guard.sleep();clock.fire();
  assert.deepEqual(events,[]);
  hidden=false;guard.wake();guard.wake();
  assert.equal(clock.timers.size,1);
  clock.fire();
  assert.deepEqual(events,['give up']);
  // Hidden without a visibility event (another view on top): the wait ends silently, wake() restarts it.
  guard.lose();hidden=true;clock.fire();hidden=false;
  assert.equal(events.length,1);
  guard.wake();clock.fire();
  assert.equal(events.length,2);
});

const memoryStore=()=>{const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v))};};

test('a context that never returns reloads the page once per incident, then shows the card',async()=>{
  const box=memoryStore(),log=[];let now=1e6;
  const run=()=>reloadOnce({store:()=>box,state:{tier:'medium',layers:[true,'2']},probe:()=>true,reload:()=>log.push('reload'),card:()=>log.push('card'),now:()=>now,...instant});
  assert.equal(await run(),'reload');
  assert.deepEqual(lastReload(()=>box,now),{tier:'medium',layers:[true,'2'],at:1e6});
  // The new page takes the state once; the time and the tier keep guarding.
  assert.deepEqual(takeReload(()=>box,now).layers,[true,'2']);
  assert.deepEqual(takeReload(()=>box,now),{tier:'medium',at:1e6});
  now+=RELOAD_GAP-1;
  assert.equal(await run(),'spent');
  assert.deepEqual(log,['reload','card']);
  now+=1;
  assert.equal(lastReload(()=>box,now),null);
  assert.equal(await run(),'reload');
});

test('no reload without a context to reload into, nor without a note to stop a loop',async()=>{
  const log=[],box=memoryStore();let free=3;
  const settings={reload:()=>log.push('reload'),card:()=>log.push('card'),...instant};
  assert.equal(await reloadOnce({...settings,store:()=>box,probe:()=>--free<0}),'reload');
  assert.deepEqual(log,['reload']);
  log.length=0;
  assert.equal(await reloadOnce({...settings,store:memoryStore,probe:()=>false}),'blocked');
  assert.deepEqual(log,['card']);
  log.length=0;
  const denied=()=>{throw new Error('denied');};
  assert.equal(await reloadOnce({...settings,store:denied,probe:()=>true}),'untracked');
  assert.equal(await reloadOnce({...settings,store:()=>({getItem:()=>null,setItem(){}}),probe:()=>true}),'untracked');
  assert.deepEqual(log,['card','card']);
  log.length=0;
  assert.equal(await reloadOnce({...settings,store:memoryStore,probe:()=>true,stopped:()=>true}),'stopped');
  assert.deepEqual(log,[]);
});

test('a map that opens calls the copies left behind it, and listens to be called itself',()=>{
  const sent=[];
  class Channel{constructor(name){this.name=name;}postMessage(message){assert.equal(typeof this.onmessage,'function');sent.push([this.name,message]);}}
  const channel=dropOldCopies(Channel);
  assert.deepEqual(sent,[['campus-map-opened','opened']]);
  assert.equal(channel.name,'campus-map-opened');
  assert.equal(dropOldCopies(null),null);
});
