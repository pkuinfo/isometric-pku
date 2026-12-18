import {useRef,useState} from 'preact/hooks';
import {Icon} from './controls.jsx';

const pad = n => String(n).padStart(2,'0');
const iso = date => date.toISOString().slice(0,10);
const utcDate = (year,month,day) => {
  const date=new Date(0);date.setUTCFullYear(year,month,day);return date;
};

export function TemporalField({kind,label}) {
  const field=useRef(null), opener=useRef(null), panel=useRef(null);
  const [month,setMonth]=useState(null), [time,setTime]=useState([12,0]);
  const id='env-'+kind;
  function close(){
    panel.current.hidePopover();opener.current.focus({preventScroll:true});
  }
  function commit(value){
    field.current.value=value;
    field.current.dispatchEvent(new Event('change',{bubbles:true}));
    close();
  }
  function open(){
    if(panel.current.matches(':popover-open')){close();return;}
    const value=field.current.value;
    if(kind==='date')setMonth(new Date(value+'T12:00Z'));
    else setTime(value.split(':').map(Number));
    const sheet=panel.current;
    sheet.showPopover();
    // Placed from the sheet's real size (wider with 44 pt day cells on touch screens), once the
    // new month or time has rendered: right-aligned to the field, below it if there is room.
    const place=()=>{
      const r=opener.current.getBoundingClientRect(),w=sheet.offsetWidth,h=sheet.offsetHeight;
      sheet.style.setProperty('--field-left',Math.max(8,Math.min(r.right-w,innerWidth-w-8))+'px');
      const below=r.bottom+6;
      sheet.style.setProperty('--field-top',Math.max(8,below+h<innerHeight-8?below:Math.min(r.top-h-6,innerHeight-h-8))+'px');
    };
    place();requestAnimationFrame(place);
    requestAnimationFrame(()=>sheet.querySelector('[aria-pressed=true], select')?.focus({preventScroll:true}));
  }
  const year=month?.getUTCFullYear(), m=month?.getUTCMonth();
  const first=month?(utcDate(year,m,1).getUTCDay()+6)%7:0;
  const days=month?utcDate(year,m+1,0).getUTCDate():0;
  return <div class="temporal-row">
    <label for={id+'-open'}>{label}</label>
    <input type={kind} id={id} hidden ref={field}/>
    <button id={id+'-open'} ref={opener} type="button" aria-haspopup="dialog" aria-expanded="false" aria-controls={id+'-picker'} onClick={open}>
      <span id={id+'-value'}></span><Icon name="down" />
    </button>
    <div id={id+'-picker'} popover="auto" role="dialog" aria-label={label} ref={panel} class="field-sheet"
      onToggle={e=>opener.current?.setAttribute('aria-expanded',String(e.newState==='open'))}
      onKeyDown={e=>{if(e.key==='Escape'){e.stopPropagation();e.preventDefault();close();}}}>
      {kind==='date'&&month ? <>
        <div class="calendar-head">
          <button aria-label="上个月" disabled={m===0&&year<=1} onClick={()=>setMonth(utcDate(year,m-1,1))}>‹</button>
          <strong aria-live="polite">{year} 年 {m+1} 月</strong>
          <button aria-label="下个月" disabled={m===11&&year>=9999} onClick={()=>setMonth(utcDate(year,m+1,1))}>›</button>
        </div>
        <div class="calendar-grid">
          {Array.from('一二三四五六日',d=><small key={d}>{d}</small>)}
          {Array.from({length:first},(_,i)=><i key={'space'+i}/>)}
          {Array.from({length:days},(_,i)=>{
            const value=iso(utcDate(year,m,i+1));
            return <button key={value} aria-label={value} aria-pressed={value===field.current.value} onClick={()=>commit(value)}>{i+1}</button>;
          })}
        </div>
        <input class="date-entry" type="text" inputMode="text" aria-label="输入完整日期，回车确认" placeholder="YYYY-MM-DD" key={year+'-'+m}
          onKeyDown={e=>{if(e.key==='Enter'){
            const v=e.currentTarget.value.trim(),t=Date.parse(v+'T12:00Z');
            if(/^\d{4}-\d\d-\d\d$/.test(v)&&Number.isFinite(t)&&iso(new Date(t))===v)commit(v);
            else {e.currentTarget.setCustomValidity('请输入有效日期，如 2026-12-01');e.currentTarget.reportValidity();}
          }}} onInput={e=>e.currentTarget.setCustomValidity('')}/>
      </> : kind==='time' && <>
        <div class="time-pair">
          {[24,60].map((n,index)=><label key={n}>{index?'分':'时'}
            <select aria-label={index?'分钟':'小时'} value={time[index]} onChange={e=>setTime(index?[time[0],+e.currentTarget.value]:[+e.currentTarget.value,time[1]])}>
              {Array.from({length:n},(_,i)=><option value={i} key={i}>{pad(i)}</option>)}
            </select>
          </label>)}
        </div>
        <button class="confirm-time" onClick={()=>commit(time.map(pad).join(':'))}>确定</button>
      </>}
    </div>
  </div>;
}
