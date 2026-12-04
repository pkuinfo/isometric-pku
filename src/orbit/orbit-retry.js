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
export function contextGuard({onLost,onRestored,onGiveUp,timeout=15000,setTimer=setTimeout,clearTimer=clearTimeout}={}){
  let lost=false,timer=null;
  return {
    get lost(){return lost;},
    lose(){
      clearTimer(timer);lost=true;onLost?.();
      timer=setTimer(()=>{timer=null;if(lost)onGiveUp?.();},timeout);
    },
    restore(){
      clearTimer(timer);timer=null;
      if(!lost)return;
      lost=false;onRestored?.();
    },
    // A frame may be presented (and count as the first frame) only with a live context.
    canDraw(gl){return !lost && !gl?.isContextLost?.();},
  };
}
