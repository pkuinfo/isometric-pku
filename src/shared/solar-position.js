// NOAA/Meeus apparent solar coordinates, evaluated at the actual UTC instant.
// World axes are east, up, south. Civil time is China Standard Time (UTC+8).
const rad=Math.PI/180;
const wrap=x=>(x%360+360)%360;
const sin=x=>Math.sin(x*rad), cos=x=>Math.cos(x*rad);
export function sunPosition(date,minutes,lat=40,lon=116.316){
  const midnight=Date.parse(date+'T00:00:00+08:00');
  const t=((midnight+minutes*60000)/86400000+2440587.5-2451545)/36525;
  const mean=wrap(280.46646+t*(36000.76983+t*.0003032));
  const m=357.52911+t*(35999.05029-.0001537*t);
  const e=.016708634-t*(.000042037+.0000001267*t);
  const center=sin(m)*(1.914602-t*(.004817+t*.000014))+sin(2*m)*(.019993-.000101*t)+sin(3*m)*.000289;
  const omega=125.04-1934.136*t;
  const lambda=mean+center-.00569-.00478*sin(omega);
  const tilt=23+(26+(21.448-t*(46.815+t*(.00059-.001813*t)))/60)/60+.00256*cos(omega);
  const decl=Math.asin(sin(tilt)*sin(lambda)),y=Math.tan(tilt*rad/2)**2;
  const eq=4/rad*(y*sin(2*mean)-2*e*sin(m)+4*e*y*sin(m)*cos(2*mean)-.5*y*y*sin(4*mean)-1.25*e*e*sin(2*m));
  const hour=(minutes+eq+4*lon-480)/4-180;
  const east=-Math.cos(decl)*sin(hour);
  const up=sin(lat)*Math.sin(decl)+cos(lat)*Math.cos(decl)*cos(hour);
  const south=sin(lat)*Math.cos(decl)*cos(hour)-cos(lat)*Math.sin(decl);
  const altitude=Math.asin(Math.min(1,Math.max(-1,up)))/rad;
  const azimuth=wrap(Math.atan2(east,-south)/rad);
  const tangent=Math.tan(altitude*rad);
  let correction=0;
  if(altitude<=85 && altitude>5)correction=(58.1/tangent-.07/tangent**3+.000086/tangent**5)/3600;
  else if(altitude<=5 && altitude>-.575)correction=(1735+altitude*(-518.2+altitude*(103.4+altitude*(-12.79+altitude*.711))))/3600;
  else if(altitude<=-.575)correction=-20.772/tangent/3600;
  const apparent=altitude+correction;
  return {azimuth,altitude,apparent,hourAngle:hour,direction:[sin(azimuth)*cos(apparent),sin(apparent),-cos(azimuth)*cos(apparent)]};
}
export function solarEvents(date,lat,lon){
  function crossing(start,end,rising){
    for(let i=0;i<16;i++){
      const mid=(start+end)/2,above=sunPosition(date,mid,lat,lon).altitude>-.833;
      if(above===rising)end=mid;else start=mid;
    }
    return Math.round((start+end)/2);
  }
  // At upper transit the local apparent solar hour angle crosses zero.
  let noon=720;
  for(let i=0;i<3;i++)noon-=4*sunPosition(date,noon,lat,lon).hourAngle;
  return [crossing(0,720,true),crossing(720,1440,false),Math.round(noon)];
}
export function civilNow(now=Date.now()){
  const iso=new Date(now+8*3600000).toISOString();
  return {date:iso.slice(0,10),minutes:Number(iso.slice(11,13))*60+Number(iso.slice(14,16))};
}
export function clockText(m){return [Math.floor(m/60),m%60].map(v=>String(v).padStart(2,'0')).join(':');}
// The golden hours of one civil date: the spans where the apparent sun stands between −4° and 10°
// (the band the scene's lighting and the sky card's story use), as [[start,end] morning, [start,end]
// evening] in minutes. Bisected on the apparent altitude; a span the sun never enters is null.
export function goldenHours(date,lat,lon,low=-4,high=10){
  const alt=m=>sunPosition(date,m,lat,lon).apparent;
  function cross(start,end,level){
    const up=alt(end)>alt(start);
    if((alt(start)-level)*(alt(end)-level)>0)return null;
    for(let i=0;i<14;i++){const mid=(start+end)/2;if((alt(mid)>level)===up)end=mid;else start=mid;}
    return Math.round((start+end)/2);
  }
  let noon=720;
  for(let i=0;i<3;i++)noon-=4*sunPosition(date,noon,lat,lon).hourAngle;
  const am=[cross(0,noon,low),cross(0,noon,high)],pm=[cross(noon,1440,high),cross(noon,1440,low)];
  return [am.includes(null)?null:am,pm.includes(null)?null:pm];
}
