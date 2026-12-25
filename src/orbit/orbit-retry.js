// Phones on campus Wi-Fi drop requests and run out of GPU memory. Launch work retries
// with growing, jittered delays before the map gives up and shows its recovery card.

// Delay before retry number `attempt` (1 = first retry), in milliseconds.
export function backoff(attempt,{base=700,factor=2.4,max=8000,random=Math.random}={}){
  const ideal=Math.min(max,base*factor**Math.max(0,attempt-1));
  return Math.round(ideal*(.75+.5*random()));
}

// A 4xx answer (other than timeout / rate limit) will not change on retry.
export function transient(error){
  const status=error?.status;
  return !(status>=400 && status<500 && status!==408 && status!==429);
}

const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));

// Run task(attempt) until it resolves; attempt counts from 0. Rethrows the last error.
export async function retry(task,{tries=4,shouldRetry=transient,sleep=pause,onRetry,...timing}={}){
  for(let attempt=0;;attempt++){
    try{return await task(attempt);}
    catch(error){
      if(attempt+1>=tries || !shouldRetry(error))throw error;
      const wait=backoff(attempt+1,timing);
      onRetry?.(error,attempt+1,wait);
      await sleep(wait);
    }
  }
}

// fetch + body read as one unit, so a truncated transfer (TypeError from json()/blob())
// is retried too. Retries bypass the HTTP cache in case it holds the broken copy.
export function fetchRetry(url,{read='json',options,fetcher=globalThis.fetch,...settings}={}){
  return retry(async attempt=>{
    const response=await fetcher(url,attempt?{...options,cache:'reload'}:options);
    if(!response.ok)throw Object.assign(new Error(url+' '+response.status),{status:response.status});
    return read?response[read]():response;
  },settings);
}

// WebGL context loss bookkeeping. While lost, nothing may be reported as drawn: frames
// painted into a lost context are blank. Gives up (onGiveUp) if the browser never restores.
// watching(): false while the map is hidden. Phones take the context from a background tab and give
// it back on return, so the wait only runs in view: sleep() when it is hidden, wake() when it is back.
export function contextGuard({onLost,onRestored,onGiveUp,timeout=15000,watching=()=>true,setTimer=setTimeout,clearTimer=clearTimeout}={}){
  let lost=false,timer=null;
  const wait=()=>{clearTimer(timer);timer=setTimer(()=>{timer=null;if(lost && watching())onGiveUp?.();},timeout);};
  return {
    get lost(){return lost;},
    lose(){lost=true;onLost?.();wait();},
    restore(){
      clearTimer(timer);timer=null;
      if(!lost)return;
      lost=false;onRestored?.();
    },
    sleep(){clearTimer(timer);timer=null;},
    wake(){if(lost && timer===null)wait();},
    // A frame may be presented (and count as the first frame) only with a live context.
    canDraw(gl){return !lost && !gl?.isContextLost?.();},
  };
}

// The browser never gave the context back: reload the page, once. The reload is noted in session
// storage before it happens; a second loss within RELOAD_GAP, or storage that does not hold the
// note, ends at the recovery card, so this can never loop. probe() asks whether a new page would get
// a context at all: Chromium refuses a page that ran the GPU out of memory ("blocked", over 110 s and
// under 170 s measured), and a reload by script meanwhile fails too. Until it would work, the question
// is asked again under the "recovering" card. `state` travels with the note.
const RELOAD_KEY='cloud-campus:context';
export const RELOAD_GAP=600000;
export function lastReload(store,now=Date.now()){
  try{const note=JSON.parse(store().getItem(RELOAD_KEY));return note && now-note.at<RELOAD_GAP?note:null;}catch{return null;}
}
// The note on the page after the reload: its state is taken once (a later reload by hand starts
// clean), the time and the tier stay until RELOAD_GAP is over.
export function takeReload(store,now=Date.now()){
  const note=lastReload(store,now);
  if(note)try{store().setItem(RELOAD_KEY,JSON.stringify({at:note.at,tier:note.tier}));}catch{}
  return note;
}
export async function reloadOnce({store,state={},probe,reload,card,stopped=()=>false,sleep=pause,now=Date.now,waits=[0,5000,15000,30000,45000,15000,45000]}={}){
  if(lastReload(store,now())){card();return 'spent';}
  for(const wait of waits){
    if(wait)await sleep(wait);
    if(stopped())return 'stopped';
    if(!probe())continue;
    try{store().setItem(RELOAD_KEY,JSON.stringify({...state,at:now()}));}catch{}
    if(!lastReload(store,now())){card();return 'untracked';}
    reload();return 'reload';
  }
  card();return 'blocked';
}

// The browser keeps a page that was left whole for the Back button, several visits deep: 200–300 MB
// per map, and on a 4 GB phone Android killed the tab at the fifth to seventh visit. A kept page
// that is sent a message is dropped, so each map that opens clears the copies left behind it. Maps
// open in other tabs ignore the message, and Back stays instant until another map is opened.
export function dropOldCopies(Channel=globalThis.BroadcastChannel){
  if(!Channel)return null;
  const channel=new Channel('campus-map-opened');
  channel.onmessage=()=>{};   // only a page that listens is dropped
  channel.postMessage('opened');
  return channel;
}
