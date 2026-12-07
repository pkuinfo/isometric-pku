// Time and sky hero for the 日照与天气 sheet: a live Beijing clock, the day's solar
// arc, current conditions and the campus-grid hourly outlook (Open-Meteo). The
// simulation state is read from the controls the environment controller already
// writes (#env-date, #env-time-value, #env-live, #env-weather); this card never
// drives the scene itself.
import {render} from 'preact';
import {useEffect,useMemo,useRef,useState} from 'preact/hooks';
import {sunPosition,solarEvents,clockText,civilNow,goldenHours} from '../shared/solar-position.js';
import {moonPosition,moonEvents,phaseName} from '../shared/moon-position.js';
import {moonDisc} from '../shared/moon-disc.js';
import {weatherTypes,observedWeather} from '../shared/weather.js';

// Campus centre. The controller recomputes sun events for the map centre; across
// the two campuses the times differ by well under a minute.
const LAT=39.992,LON=116.304;
const cacheKey='campus-sky-outlook-v1';
const reducedMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const weekdays='日一二三四五六';
const seasonOf=month=>month>=3&&month<=5?'春':month>=6&&month<=8?'夏':month>=9&&month<=11?'秋':'冬';
const detailsKey='sky-card-details-open';
// Temperatures use a true minus sign, like Apple Weather.
const degrees=t=>{const n=Math.round(t);return (n<0?'\u2212'+(-n):String(n))+'°';};
const span=m=>{m=Math.max(1,Math.round(m));const h=Math.floor(m/60),r=m%60;return h?h+' 小时'+(r?' '+r+' 分':''):r+' 分';};
const addDay=date=>{const d=new Date(date+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+1);return d.toISOString().slice(0,10);};

// One line that tells the story of the light, from the sun's altitude and the day's events.
// Golden hour runs from 10° down to −4°, the blue hour from −4° to −8° (the same bands the
// scene's lighting uses), night below that.
export function lightStory(date,minutes,alt){
  const {events:[rise,set,noon],peak}=dayArc(date),am=minutes<noon;
  if(alt>=10){
    if(Math.abs(minutes-noon)<=15)return {phase:'noon',lead:'正午',rest:'太阳高度 '+Math.round(peak)+'°'};
    return am?{phase:'day',lead:'上午',rest:'距正午 '+span(noon-minutes)}:{phase:'day',lead:'下午',rest:'距日落 '+span(set-minutes)};
  }
  if(alt>=-.833)return {phase:'golden',lead:'金色时刻',rest:am?'日出后 '+span(minutes-rise):'距日落 '+span(set-minutes)};
  if(alt>=-4)return am?{phase:'twilight',lead:'破晓',rest:'距日出 '+span(rise-minutes)}:{phase:'twilight',lead:'暮光',rest:'日落后 '+span(minutes-set)};
  if(alt>=-8)return {phase:'blue',lead:'蓝调时刻',rest:am?'距日出 '+span(rise-minutes):'日落后 '+span(minutes-set)};
  const next=am?rise:1440+solarEvents(addDay(date),LAT,LON)[0];
  return {phase:'night',lead:'夜晚',rest:'距日出 '+span(next-minutes)};
}

// Today's real observation, published by the card for the quiet chip in the panel header.
// A simulated time or weather must never sit next to a contradicting real reading inside the card.
let nowValue=null;const nowListeners=new Set();
function publishNow(value){
  if(JSON.stringify(value)===JSON.stringify(nowValue))return;
  nowValue=value;for(const listener of nowListeners)listener(value);
}
export function NowChip(){
  const [value,setValue]=useState(nowValue);
  useEffect(()=>{nowListeners.add(setValue);setValue(nowValue);return ()=>nowListeners.delete(setValue);},[]);
  if(!value)return null;
  // While the hero shows a simulated sky this is only a quiet reference tag (实况 = observed), never
  // a second, competing weather: no live dot, secondary ink, the hero keeps the one condition.
  const body=<><span>实况</span><b>{value.label} {value.temp}</b></>;
  // Tapping it while the clock is simulated reuses 跟随当前时间 (#env-live).
  const snap=e=>e.currentTarget.closest('#env-panel')?.querySelector('#env-live')?.click();
  return value.snap
    ?<button type="button" class="sky-now-chip" onClick={snap} title="回到实时天气与时间" aria-label={`实况 ${value.label} ${value.temp}，回到实时`}>{body}</button>
    :<span class="sky-now-chip" aria-label={`实况 ${value.label} ${value.temp}`}>{body}</span>;
}

// WMO code → icon family. Simulation presets map through their weatherTypes key.
function iconFor(code,day=true){
  if(code===0||code===1)return day?'sun':'moon';
  if(code===2)return day?'partly':'partlyNight';
  if(code===3)return 'cloud';
  if(code===45||code===48)return 'fog';
  if(code>=95)return 'storm';
  if((code>=71&&code<=77)||code===85||code===86)return 'snow';
  if(code>=51)return 'rain';
  return day?'sun':'moon';
}
const presetIcons={clear:0,fair:1,cloud:2,overcast:3,fog:45,rime:48,drizzle:51,lightRain:61,rain:63,heavyRain:65,freezingRain:66,shower:80,sleet:66,snow:71,moderateSnow:73,heavySnow:75,snowGrains:77,snowShower:85,storm:95,hail:96,unknown:3};

// Procedural condition art. Motion lives in CSS so hidden sheets cost nothing.
// The moon is drawn at its real phase (0 new … .5 full; the lit limb is on the right while
// waxing, as seen from Beijing). `sunset` is the disc half-down on the horizon line.
export function SkyIcon({kind,size=44,animate=false,phase=.25}){
  const cls='sky-icon sky-'+kind+(animate?' sky-live':'');
  const rays=(cx,cy,r,count=8)=><g class="sky-rays" stroke="#ffd166" stroke-opacity=".8" stroke-width="1.15" stroke-linecap="round" style={{transformOrigin:cx+'px '+cy+'px'}}>
    {Array.from({length:count},(_,i)=>{const a=count===8?i*Math.PI/4:Math.PI+i*Math.PI/4,r1=r+2.2,r2=r+4.6;
      return <line key={i} x1={cx+Math.cos(a)*r1} y1={cy+Math.sin(a)*r1} x2={cx+Math.cos(a)*r2} y2={cy+Math.sin(a)*r2}/>;})}
  </g>;
  // The sun is a glowing disc first: a wide soft halo, a limb-darkened disc, and short low-contrast
  // rays that read as light rather than as spokes.
  const sun=(cx,cy,r)=><g class="sky-sun" style={{transformOrigin:cx+'px '+cy+'px'}}>
    <circle cx={cx} cy={cy} r={r*2.3} fill="url(#sky-sun-halo)"/>
    {rays(cx,cy,r)}
    <circle cx={cx} cy={cy} r={r} fill="url(#sky-sun-fill)"/>
    <circle cx={cx} cy={cy} r={r} fill="none" stroke="#fff" stroke-opacity=".55" stroke-width=".5"/></g>;
  const sunset=(cx,cy,r)=><g class="sky-sun sky-horizon-sun">
    <clipPath id="sky-horizon-clip"><rect x="0" y="0" width="32" height={cy}/></clipPath>
    <g clip-path="url(#sky-horizon-clip)"><circle cx={cx} cy={cy} r={r} fill="url(#sky-sun-fill)"/>{rays(cx,cy,r,5)}</g>
    <line x1={cx-r-5} x2={cx+r+5} y1={cy+.5} y2={cy+.5} stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
    <line x1={cx-r+1} x2={cx+r-1} y1={cy+4.5} y2={cy+4.5} stroke="currentColor" stroke-width="1.4" stroke-linecap="round" opacity=".55"/>
  </g>;
  // The moon at its real phase: a soft halo, the night side in earthshine, the lit side cut by
  // the true terminator (moon-disc.js), with faint maria so it reads as a body, not a ball.
  const moon=(cx,cy,r)=>{
    const disc=moonDisc(cx,cy,r,phase),clip='sky-moon-clip-'+Math.round(r*10);
    return <g class="sky-moon">
      <clipPath id={clip}><path d={disc.path}/></clipPath>
      <circle cx={cx} cy={cy} r={r*1.9} fill="url(#sky-moon-halo)" class="sky-moon-halo"/>
      <circle cx={cx} cy={cy} r={r} class="sky-moon-dark"/>
      <path d={disc.path} fill="url(#sky-moon-fill)"/>
      <g clip-path={`url(#${clip})`} class="sky-moon-maria">
        <ellipse cx={cx-r*.28} cy={cy-r*.22} rx={r*.34} ry={r*.26}/>
        <ellipse cx={cx+r*.22} cy={cy+r*.3} rx={r*.22} ry={r*.17}/>
        <ellipse cx={cx+r*.3} cy={cy-r*.38} rx={r*.14} ry={r*.11}/>
      </g>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#fff" stroke-opacity=".28" stroke-width=".5"/>
    </g>;
  };
  const cloud=(x,y,s,cls2='sky-cloud')=><path class={cls2} transform={`translate(${x} ${y}) scale(${s})`}
    d="M8 20a6 6 0 0 1-.6-11.97A8 8 0 0 1 22.6 6.5 5.5 5.5 0 0 1 24 20z" fill="url(#sky-cloud-fill)"/>;
  const drops=(kind2)=><g class={'sky-'+kind2+'s'} stroke="currentColor" stroke-linecap="round">
    {[7,13,19,25].map((x,i)=>kind2==='drop'
      ?<line key={i} x1={x} y1={22} x2={x-1.6} y2={27} stroke-width="1.7" style={{animationDelay:(i*.23)+'s'}}/>
      :<circle key={i} cx={x} cy={25} r="1.4" fill="currentColor" stroke="none" style={{animationDelay:(i*.31)+'s'}}/>)}
  </g>;
  return <svg class={cls} viewBox="0 0 32 32" width={size} height={size} aria-hidden="true">
    <defs>
      <radialGradient id="sky-sun-fill" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#fff7d6"/><stop offset=".55" stop-color="#ffd166"/><stop offset="1" stop-color="#f59e2c"/></radialGradient>
      <radialGradient id="sky-moon-fill" cx=".38" cy=".32" r=".78"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#e9eef7"/><stop offset="1" stop-color="#b9c6da"/></radialGradient>
      <radialGradient id="sky-moon-halo"><stop offset=".45" stop-color="#ffffff" stop-opacity=".32"/><stop offset=".7" stop-color="#ffffff" stop-opacity=".1"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>
      <radialGradient id="sky-sun-halo"><stop offset=".3" stop-color="#ffd166" stop-opacity=".55"/><stop offset=".65" stop-color="#ffc24d" stop-opacity=".16"/><stop offset="1" stop-color="#ffb84d" stop-opacity="0"/></radialGradient>
      <linearGradient id="sky-cloud-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cfd9e4"/></linearGradient>
    </defs>
    {kind==='sun'&&sun(16,16,6.2)}
    {(kind==='sunset'||kind==='sunrise')&&sunset(16,18,6.4)}
    {kind==='moon'&&moon(16,16,8)}
    {kind==='partly'&&<>{sun(12,11,5)}{cloud(6,8,.85)}</>}
    {kind==='partlyNight'&&<>{moon(11,11,5.5)}{cloud(6,8,.85)}</>}
    {kind==='cloud'&&<>{cloud(10,4,.6,'sky-cloud sky-cloud-back')}{cloud(2,9,.95)}</>}
    {(kind==='rain'||kind==='storm')&&<>{cloud(2,4,.95)}{drops('drop')}
      {kind==='storm'&&<path class="sky-bolt" d="M17 19l-4 6h3l-1.5 5 5-7h-3z" fill="#ffd166"/>}</>}
    {kind==='snow'&&<>{cloud(2,4,.95)}{drops('flake')}</>}
    {kind==='fog'&&<>{cloud(2,2,.9)}<g class="sky-fog" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
      <line x1="5" y1="22" x2="25" y2="22"/><line x1="9" y1="26.5" x2="27" y2="26.5" style={{animationDelay:'.7s'}}/></g></>}
  </svg>;
}

// The altitude curve for one date, sampled every 20 minutes and cached per date.
const arcCache=new Map();
function dayArc(date){
  let arc=arcCache.get(date);
  if(arc)return arc;
  const samples=[],moon=[];
  for(let m=0;m<=1440;m+=20){samples.push(sunPosition(date,m,LAT,LON).apparent);moon.push(moonPosition(date,m,LAT,LON).altitude);}
  const events=solarEvents(date,LAT,LON);
  arc={samples,moon,events,moonEvents:moonEvents(date,LAT,LON),peak:sunPosition(date,events[2],LAT,LON).apparent};
  if(arcCache.size>40)arcCache.clear();
  arcCache.set(date,arc);
  return arc;
}
// Geometry: the day is drawn tall (its peak always lands near the top, so the card never opens
// on an empty band), the night shallow beneath the horizon, and the event labels under the whole
// track. Winter days still read lower: the stretch is capped at 1.5×.
const W=320,TOP=13,DAY_H=66,HORIZON=TOP+DAY_H,NIGHT_H=15,H=HORIZON+NIGHT_H+33;
const px=m=>m/1440*W;
const yOf=scale=>alt=>alt>=0?Math.max(4,HORIZON-Math.min(80,alt)*scale):HORIZON+Math.min(NIGHT_H,-alt*.6);

// The arc is also the time scrubber: dragging along it writes the minute to #env-slider,
// whose input handler owns the simulation (the card never drives the scene directly).
function scrub(svg,event){
  const slider=svg.closest('#env-panel')?.querySelector('#env-slider');
  if(!slider)return;
  const r=svg.getBoundingClientRect();
  const minute=Math.round(Math.min(1,Math.max(0,(event.clientX-r.left)/r.width))*1439);
  if(Number(slider.value)===minute)return;
  slider.value=minute;slider.dispatchEvent(new Event('input',{bubbles:true}));
}
// The day's real events under the time slider: sunrise, solar noon and sunset as labelled ticks,
// and the two golden hours (sun between −4° and 10°) as a faint warm band. Positions follow the
// thumb's centre (half a thumb in from each end), so the thumb sits on a tick at that minute.
function SolarTicks({date}){
  const {events:[rise,set,noon]}=dayArc(date),[am,pm]=goldenHours(date,LAT,LON);
  const at=m=>'calc(var(--thumb)/2 + (100% - var(--thumb))*'+(Math.min(1439,Math.max(0,m))/1439).toFixed(4)+')';
  const band=(span,key)=>span&&<i class="solar-gold" key={key} style={{left:at(span[0]),width:'calc((100% - var(--thumb))*'+((span[1]-span[0])/1439).toFixed(4)+')'}}/>;
  return <>
    {band(am,'am')}{band(pm,'pm')}
    {[[rise,'日出'],[noon,'正午'],[set,'日落']].map(([m,label])=>
      <span class="solar-event" key={label} style={{left:at(m)}}><b>{clockText(m)}</b><small>{label}</small></span>)}
  </>;
}
function SunArc({date,minutes,night,moon}){
  const {samples,events,peak,moon:moonSamples}=dayArc(date);
  const onPointerDown=e=>{
    if(e.button!==0&&e.pointerType==='mouse')return;
    const svg=e.currentTarget;svg.setPointerCapture(e.pointerId);svg.dataset.scrubbing='';scrub(svg,e);
  };
  const onPointerMove=e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))scrub(e.currentTarget,e);};
  const onPointerUp=e=>{const svg=e.currentTarget;if(svg.hasPointerCapture(e.pointerId))svg.releasePointerCapture(e.pointerId);delete svg.dataset.scrubbing;};
  const py=useMemo(()=>yOf(Math.min(1.5,DAY_H/Math.max(1,peak))),[date]);
  const path=useMemo(()=>samples.map((alt,i)=>(i?'L':'M')+px(i*20).toFixed(1)+' '+py(alt).toFixed(1)).join(''),[date]);
  // The daylight under the curve: a soft wash from the arc down to the horizon.
  const area=useMemo(()=>path+`L${W} ${HORIZON}L0 ${HORIZON}Z`,[date]);
  // The moon's own arc (only while it is up) is a thin pale trace behind the sun's.
  const moonPath=useMemo(()=>moonSamples.map((alt,i)=>(i?'L':'M')+px(i*20).toFixed(1)+' '+py(alt).toFixed(1)).join(''),[date]);
  const sun=sunPosition(date,minutes,LAT,LON);
  const up=sun.apparent>-.833;
  // The moon's dot joins the arc once the sun is down, and never crowds the sun's dot (dusk/dawn).
  const [rise,set,noon]=events;
  const sx=px(minutes),sy=py(sun.apparent),mx=px(minutes),my=py(moon.altitude);
  const moonUp=moon.altitude>-.25&&!up&&Math.abs(my-sy)>14;
  const gradient='sky-arc-'+date.replace(/-/g,'');
  const labelY=HORIZON+NIGHT_H+12;
  return <svg class={'sun-arc'+(up?'':' sun-arc-night')} viewBox={`0 0 ${W} ${H}`} role="img"
    aria-label={`日出 ${clockText(rise)}，日落 ${clockText(set)}，太阳正午 ${clockText(noon)} 高度 ${peak.toFixed(1)}°。沿弧线拖动可调整时间`}
    onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp}>
    <defs>
      <linearGradient id={gradient} x1="0" x2="1"><stop offset={rise/1440} stop-color="#ffb35c"/><stop offset={noon/1440} stop-color="#ffe9a8"/><stop offset={set/1440} stop-color="#ff9a62"/></linearGradient>
      <linearGradient id="sun-arc-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#ffe7a3" stop-opacity=".55"/><stop offset="1" stop-color="#ffe7a3" stop-opacity="0"/></linearGradient>
      <clipPath id="sun-arc-day"><rect x="0" y="0" width={W} height={HORIZON}/></clipPath>
      <clipPath id="sun-arc-night"><rect x="0" y={HORIZON} width={W} height={H-HORIZON}/></clipPath>
      <radialGradient id="sun-arc-glow"><stop offset="0" stop-color="#fff2c4" stop-opacity=".95"/><stop offset=".45" stop-color="#ffd37a" stop-opacity=".45"/><stop offset="1" stop-color="#ffb84d" stop-opacity="0"/></radialGradient>
    </defs>
    <path class="arc-fill" d={area} fill="url(#sun-arc-fill)" clip-path="url(#sun-arc-day)"/>
    <line class="arc-horizon" x1="0" x2={W} y1={HORIZON} y2={HORIZON}/>
    <path class="arc-moon-path" d={moonPath} clip-path="url(#sun-arc-day)"/>
    {moonUp&&<g class="arc-moon" transform={`translate(${(mx-8).toFixed(1)} ${(my-8).toFixed(1)})`}>
      <SkyIcon kind="moon" size={16} phase={moon.phase}/>
    </g>}
    <path class="arc-night" d={path} clip-path="url(#sun-arc-night)"/>
    <path class="arc-day" d={path} stroke={`url(#${gradient})`} clip-path="url(#sun-arc-day)"/>
    <line class="arc-noon" x1={px(noon)} x2={px(noon)} y1={py(peak)-6} y2={py(peak)-1}/>
    {[rise,set].map((m,i)=><g key={i} class="arc-event" transform={`translate(${px(m)} 0)`}>
      <circle r="2.4" cy={HORIZON}/><line class="arc-event-stem" y1={HORIZON+4} y2={labelY-10}/>
      <text y={labelY} text-anchor={m<W*.1?'start':m>1440*.9?'end':'middle'}>{clockText(m)}</text>
      <text y={labelY+14} text-anchor={m<W*.1?'start':m>1440*.9?'end':'middle'} class="arc-caption">{i?'日落':'日出'}</text>
    </g>)}
    <g class={'arc-sun'+(up?'':' arc-sun-under')} transform={`translate(${sx.toFixed(1)} ${sy.toFixed(1)})`}>
      {up&&<circle r="15" fill="url(#sun-arc-glow)"/>}
      {/* Below the horizon the sun is a small hollow ring, so it never reads as a second moon. */}
      <circle class="arc-disc" r={up?5.5:3.2}/>
    </g>
  </svg>;
}

// Open-Meteo campus grid: current conditions, 26 forecast hours and the day's extremes.
async function fetchOutlook(){
  const params=new URLSearchParams({latitude:'40.00',longitude:'116.31',timezone:'Asia/Shanghai',wind_speed_unit:'ms',forecast_days:'2',
    current:'temperature_2m,apparent_temperature,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation,is_day,uv_index',
    hourly:'temperature_2m,weather_code,precipitation_probability,cloud_cover,is_day',
    daily:'temperature_2m_max,temperature_2m_min,uv_index_max,sunrise,sunset'});
  const response=await fetch('https://api.open-meteo.com/v1/forecast?'+params,{signal:AbortSignal.timeout(9000)});
  if(!response.ok)throw Error('outlook');
  const data=await response.json();
  if(!Array.isArray(data?.hourly?.time)||!data.current)throw Error('outlook');
  return {fetched:Date.now(),current:data.current,hourly:data.hourly,daily:data.daily};
}
function cachedOutlook(){
  try{const raw=JSON.parse(localStorage.getItem(cacheKey));if(raw&&Date.now()-raw.fetched<6*3600000)return raw;}catch{}
  return null;
}
// Hours from the current hour onwards, with sunrise and sunset slotted in like a timeline.
function hourlyItems(outlook,now){
  const {hourly,daily}=outlook;
  const start=hourly.time.findIndex(t=>Date.parse(t+':00+08:00')+3600000>now);
  if(start<0)return [];
  const items=[];
  for(let i=start;i<Math.min(hourly.time.length,start+25);i++){
    items.push({at:Date.parse(hourly.time[i]+':00+08:00'),label:i===start?'现在':hourly.time[i].slice(11,13)+'时',
      icon:iconFor(hourly.weather_code[i],hourly.is_day?.[i]!==0),temp:hourly.temperature_2m[i],pop:hourly.precipitation_probability?.[i]});
  }
  for(const [key,label] of [['sunrise','日出'],['sunset','日落']])for(const t of daily?.[key]||[]){
    const at=Date.parse(t+':00+08:00');
    if(at>now&&at<items.at(-1)?.at)items.push({at,label:t.slice(11,16),icon:key,text:label,event:true});
  }
  return items.sort((a,b)=>a.at-b.at);
}

function readState(root){
  const date=root.querySelector('#env-date')?.value||'',time=root.querySelector('#env-time')?.value||'00:00';
  return {date,minutes:Number(time.slice(0,2))*60+Number(time.slice(3,5)),
    live:root.querySelector('#env-live')?.getAttribute('aria-pressed')==='true',
    weather:root.querySelector('#env-weather')?.value||'auto'};
}

export function SkyCard(){
  const card=useRef(null);
  const [state,setState]=useState({date:'',minutes:0,live:true,weather:'auto'});
  const [outlook,setOutlook]=useState(cachedOutlook);
  const [status,setStatus]=useState('');
  const [tick,setTick]=useState(0);
  const [open,setOpen]=useState(()=>{try{return localStorage.getItem(detailsKey)==='1';}catch{return false;}});
  const toggle=()=>setOpen(was=>{try{localStorage.setItem(detailsKey,was?'0':'1');}catch{}return !was;});
  const outlookRef=useRef(outlook);outlookRef.current=outlook;
  useEffect(()=>{
    const panel=card.current.closest('#env-panel'),root=panel.closest('.view-root');
    const sync=()=>setState(readState(root));
    sync();
    // The controller rewrites these spans in every apply(); mirror them instead of polling.
    const watch=new MutationObserver(sync);
    for(const id of ['env-time-value','env-date-value'])watch.observe(root.querySelector('#'+id),{childList:true,characterData:true,subtree:true});
    watch.observe(root.querySelector('#env-live'),{attributes:true,attributeFilter:['aria-pressed']});
    root.querySelector('#env-weather').addEventListener('change',sync);
    let timer=0,pending=false;
    const visible=()=>!panel.hidden&&!document.hidden;
    async function refresh(force){
      if(pending||!visible())return;
      const stale=!outlookRef.current||Date.now()-outlookRef.current.fetched>30*60000;
      if(!stale&&!force)return;
      pending=true;setStatus(outlookRef.current?'更新中…':'正在读取校园网格预报…');
      try{
        const next=await fetchOutlook();
        outlookRef.current=next;setOutlook(next);setStatus('');
        try{localStorage.setItem(cacheKey,JSON.stringify(next));}catch{}
      }catch{setStatus(outlookRef.current?'预报更新失败，显示上次数据':'预报暂不可用，稍后重试');}
      finally{pending=false;}
    }
    function schedule(){
      clearInterval(timer);timer=0;
      if(!visible())return;
      refresh();setTick(t=>t+1);
      timer=setInterval(()=>{setTick(t=>t+1);if(Date.now()%600000<1000)refresh();},1000);
    }
    const shown=new MutationObserver(schedule);
    shown.observe(panel,{attributes:true,attributeFilter:['hidden']});
    document.addEventListener('visibilitychange',schedule);
    schedule();
    return ()=>{watch.disconnect();shown.disconnect();clearInterval(timer);document.removeEventListener('visibilitychange',schedule);root.querySelector('#env-weather')?.removeEventListener('change',sync);};
  },[]);

  const {date,minutes,live,weather}=state;
  if(!date)return <section class="sky-card" ref={card}/>;
  const now=Date.now();
  const sun=sunPosition(date,minutes,LAT,LON),alt=sun.apparent;
  const moon=moonPosition(date,minutes,LAT,LON);
  // Night for the glyphs once the disc is fully down (−0.83°); the card's dusk tint runs
  // through civil twilight, the night tint from nautical twilight.
  const night=alt<-6,dusk=alt<6,sunDown=alt<-.83,horizon=alt>=-.83&&alt<1.2;
  const current=useMemo(()=>{try{return outlook&&observedWeather(outlook.current,now);}catch{return null;}},[outlook,Math.floor(now/60000)]);
  // Live readings belong to the live clock only. A simulated date/time shows the
  // simulated condition (the #env-weather choice, or the campus condition type when it
  // follows the grid) with computed solar data; today's observation sits in its own row.
  const simWeather=weather!=='auto';
  const preset=simWeather?weatherTypes[weather]:null;
  const conditionCode=simWeather?(presetIcons[weather]??3):current?outlook.current.weather_code:null;
  const clearSky=conditionCode===null||conditionCode<=1;
  const kind=clearSky&&horizon?(minutes<dayArc(date).events[2]?'sunrise':'sunset'):conditionCode===null?(sunDown?'moon':'sun'):iconFor(conditionCode,!sunDown);
  const {moonEvents:moonTimes}=dayArc(date);
  const conditionLabel=simWeather?preset.label:current?current.label:null;
  const cloud=simWeather?Math.round(preset.cloud*100):current?Math.round(current.cloud*100):null;
  const d=new Date(date+'T12:00:00Z'); // civil date fields via UTC getters, independent of the viewer's zone
  const items=live&&outlook?hourlyItems(outlook,now):[];
  const today=outlook?.daily;
  const tone=night?'night':dusk?'dusk':cloud>60?'cloud':'day';
  const measure=(label)=>current?.measurements.find(([l])=>l===label)?.[1];
  const {events:dayEvents}=dayArc(date);
  const daylight=dayEvents[1]-dayEvents[0];
  // The time slider under the card shows this day: its track gradient takes the real sunrise,
  // noon and sunset so the thumb crosses dawn and dusk where the arc does.
  useEffect(()=>{
    const track=card.current?.parentElement?.querySelector('.time-track');
    if(!track)return;
    const pct=m=>(m/1440*100).toFixed(1)+'%';
    track.style.setProperty('--rise',pct(dayEvents[0]));track.style.setProperty('--noon',pct(dayEvents[2]));track.style.setProperty('--set',pct(dayEvents[1]));
    const ticks=track.querySelector('.time-ticks');
    if(ticks){ticks.classList.add('solar-ticks');render(<SolarTicks date={date}/>,ticks);}
  },[date]);
  // The readout above the slider rides with its thumb.
  useEffect(()=>{
    const track=card.current?.parentElement?.querySelector('.time-track');
    if(!track)return;
    track.style.setProperty('--at',String(minutes/1439));
    // Sun below the horizon: the thumb turns into a dimmed moon disc.
    const down=minutes<dayEvents[0]||minutes>dayEvents[1]?'down':'up';
    if(track.dataset.sun!==down)track.dataset.sun=down;
    const readout=track.querySelector('.time-readout');
    if(readout&&readout.textContent!==clockText(minutes))readout.textContent=clockText(minutes);
  },[minutes,date]);
  const observed=current&&Number.isFinite(current.temperature)?{label:current.label,temp:degrees(current.temperature)}:null;
  useEffect(()=>{publishNow(observed&&(!live||simWeather)?{...observed,snap:!live}:null);},[observed?.label,observed?.temp,live,simWeather]);
  useEffect(()=>()=>publishNow(null),[]);
  const story=lightStory(date,minutes,alt);
  const below=alt<-.833;
  // The hero's light source sits over the sun's place on the arc (left at dawn, right at dusk).
  const sunX=Math.round(8+84*Math.min(1,Math.max(0,minutes/1440)))+'%';
  return <section class="sky-card" ref={card} data-tone={tone} data-light={story.phase} data-mode={live?'live':'sim'} style={{'--sun-x':sunX}} aria-label={(live?'北京时间':'模拟时间')+'与天气'}>
    <div class="sky-hero">
      <div class="sky-clock">
        <time class="sky-time" datetime={date+'T'+clockText(minutes)}>{clockText(minutes)}</time>
        <span class="sky-date">{d.getUTCMonth()+1} 月 {d.getUTCDate()} 日 周{weekdays[d.getUTCDay()]} · {seasonOf(d.getUTCMonth()+1)}季{live?'':<span class="sky-sim-tag">模拟</span>}</span>
      </div>
      <div class="sky-now">
        <div class="sky-now-main">
          <SkyIcon kind={kind} size={30} animate={!reducedMotion()} phase={moon.phase}/>
          {live&&current?<b class="sky-temp">{degrees(current.temperature)}</b>
            :<b class="sky-cond">{conditionLabel||'—'}</b>}
        </div>
        <span class="sky-condition">{live
          ?(current?current.label+(today?' · '+degrees(today.temperature_2m_max[0])+' / '+degrees(today.temperature_2m_min[0]):''):status||'天气读取中')
          :simWeather?'':conditionLabel?'校园天气':''}</span>
      </div>
    </div>
    <p class="sky-story"><b>{story.lead}</b> · {story.rest}</p>
    <SunArc date={date} minutes={minutes} night={night} moon={moon}/>
    {items.length>0&&<div class="sky-hourly" role="list" aria-label="逐小时预报">
      {items.map(item=><div class={'sky-hour'+(item.event?' sky-hour-event':'')} role="listitem" key={item.at+item.label}>
        <small>{item.label}</small>
        <SkyIcon kind={item.icon} size={24} phase={(()=>{const c=civilNow(item.at);return moonPosition(c.date,c.minutes,LAT,LON).phase;})()}/>
        {item.event?<b class="sky-hour-text">{item.text}</b>:<b>{degrees(item.temp)}</b>}
        <em>{!item.event&&item.pop>=20?item.pop+'%':''}</em>
      </div>)}
    </div>}
    <button type="button" class="sky-more" aria-expanded={open} aria-controls="sky-details" onClick={toggle}>
      <span>详细信息</span>
      <small>{phaseName(moon.phase)} · 昼长 {Math.floor(daylight/60)} 时 {daylight%60} 分</small>
      <svg viewBox="0 0 8 13" width="7" height="12" aria-hidden="true"><path d="M1.5 1.5 6.5 6.5 1.5 11.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </button>
    <div class="sky-details" id="sky-details" data-open={open?'':undefined}>
      <div class="sky-details-inner" inert={!open}>
        <div class="sky-moon-row" role="group" aria-label="月相与月出月落">
          <SkyIcon kind="moon" size={46} phase={moon.phase}/>
          <span class="sky-moon-main"><b>{phaseName(moon.phase)}</b><small>照亮 {Math.round(moon.illumination*100)}%{moon.altitude>-.25?' · 高度 '+moon.altitude.toFixed(0)+'°':' · 在地平线下'}</small></span>
          <span class="sky-moon-times">
            <span><small>月出</small><b>{moonTimes.rise!==null?clockText(moonTimes.rise):'—'}</b></span>
            <span><small>月落</small><b>{moonTimes.set!==null?clockText(moonTimes.set):'—'}</b></span>
          </span>
        </div>
        <div class={'sky-facts'+(live&&current?' sky-facts-6':'')}>
          <span><small>太阳高度</small>{below?<b class="sky-below">地平线下 {Math.round(-alt)}°</b>:<b>{alt.toFixed(1)}°</b>}</span>
          <span><small>方位</small><b>{sun.azimuth.toFixed(0)}°</b></span>
          <span><small>云量</small><b>{cloud===null?'—':cloud+'%'}</b></span>
          {live&&current?<>
            <span><small>体感</small><b>{Number.isFinite(outlook.current.apparent_temperature)?degrees(outlook.current.apparent_temperature):'—'}</b></span>
            <span><small>湿度</small><b>{measure('相对湿度')??'—'}%</b></span>
            <span><small>风</small><b>{current.wind} m/s</b></span>
          </>:<span><small>昼长</small><b>{Math.floor(daylight/60)}<i class="unit">时</i>{daylight%60}<i class="unit">分</i></b></span>}
        </div>
        <p class="sky-source">{live?status||(outlook?'校园网格 · Open-Meteo · '+(outlook.current.time||'').replace('T',' '):''):''}</p>
      </div>
    </div>
  </section>;
}
