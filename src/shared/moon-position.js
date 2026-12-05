// Moon position and phase for the sky card: Meeus (Astronomical Algorithms, ch. 47)
// truncated to the terms above 0.01°, which keeps the geocentric place within ~0.3° —
// plenty for a glyph, a rise/set time and an arc. Same axes and civil time as
// solar-position.js (east, up, south; UTC+8).
const rad=Math.PI/180;
const wrap=x=>(x%360+360)%360;
const sin=x=>Math.sin(x*rad), cos=x=>Math.cos(x*rad);
function instant(date,minutes){return Date.parse(date+'T00:00:00+08:00')+minutes*60000;}
function julianCenturies(ms){return (ms/86400000+2440587.5-2451545)/36525;}
// Geocentric apparent longitude of the sun (NOAA, as in solar-position.js).
function sunLongitude(t){
  const mean=wrap(280.46646+t*(36000.76983+t*.0003032));
  const m=357.52911+t*(35999.05029-.0001537*t);
  const center=sin(m)*(1.914602-t*(.004817+t*.000014))+sin(2*m)*(.019993-.000101*t)+sin(3*m)*.000289;
  return wrap(mean+center-.00569-.00478*sin(125.04-1934.136*t));
}
function moonEcliptic(t){
  const L=wrap(218.3164477+481267.88123421*t), D=wrap(297.8501921+445267.1114034*t);
  const M=wrap(357.5291092+35999.0502909*t), Mp=wrap(134.9633964+477198.8675055*t), F=wrap(93.272095+483202.0175233*t);
  const lon=L+6.288774*sin(Mp)+1.274027*sin(2*D-Mp)+.658314*sin(2*D)+.213618*sin(2*Mp)-.185116*sin(M)-.114332*sin(2*F)
    +.058793*sin(2*D-2*Mp)+.057066*sin(2*D-M-Mp)+.053322*sin(2*D+Mp)+.045758*sin(2*D-M)-.040923*sin(M-Mp)-.03472*sin(D)
    -.030383*sin(M+Mp)+.015327*sin(2*D-2*F)-.012528*sin(Mp+2*F)+.01098*sin(Mp-2*F)+.010675*sin(4*D-Mp)+.010034*sin(3*Mp);
  const lat=5.128122*sin(F)+.280602*sin(Mp+F)+.277693*sin(Mp-F)+.173237*sin(2*D-F)+.055413*sin(2*D-Mp+F)+.046271*sin(2*D-Mp-F)
    +.032573*sin(2*D+F)+.017198*sin(2*Mp+F)+.009267*sin(2*D+Mp-F)+.008823*sin(2*Mp-F);
  const distance=385000.56-20905.355*cos(Mp)-3699.111*cos(2*D-Mp)-2955.968*cos(2*D)-569.925*cos(2*Mp);
  return {lon:wrap(lon),lat,distance};
}
export function moonPosition(date,minutes,lat=40,lon=116.316){
  const ms=instant(date,minutes),t=julianCenturies(ms);
  const moon=moonEcliptic(t),tilt=23.439291-.0130042*t;
  const ra=Math.atan2(sin(moon.lon)*cos(tilt)-Math.tan(moon.lat*rad)*sin(tilt),cos(moon.lon))/rad;
  const decl=Math.asin(sin(moon.lat)*cos(tilt)+cos(moon.lat)*sin(tilt)*sin(moon.lon))/rad;
  const days=ms/86400000+2440587.5-2451545;
  const sidereal=wrap(280.46061837+360.98564736629*days+.000387933*t*t);
  const hour=wrap(sidereal+lon-ra+180)-180;
  const east=-cos(decl)*sin(hour);
  const up=sin(lat)*sin(decl)+cos(lat)*cos(decl)*cos(hour);
  const south=sin(lat)*cos(decl)*cos(hour)-cos(lat)*sin(decl);
  const geocentric=Math.asin(Math.min(1,Math.max(-1,up)))/rad;
  const azimuth=wrap(Math.atan2(east,-south)/rad);
  // Topocentric altitude (the moon's parallax is almost a degree) with refraction.
  let altitude=geocentric-Math.asin(6378.14/moon.distance*cos(geocentric))/rad;
  const tangent=Math.tan(altitude*rad);
  if(altitude>5&&altitude<=85)altitude+=(58.1/tangent-.07/tangent**3+.000086/tangent**5)/3600;
  else if(altitude>-.575)altitude+=(1735+altitude*(-518.2+altitude*(103.4+altitude*(-12.79+altitude*.711))))/3600;
  else altitude+=-20.772/tangent/3600;
  // Phase from the sun–earth–moon elongation: fraction of the cycle (0 new, .5 full),
  // illuminated fraction, and whether the moon is waxing (ahead of the sun).
  const sun=sunLongitude(t);
  const elongation=Math.acos(Math.min(1,Math.max(-1,cos(moon.lat)*cos(moon.lon-sun))))/rad;
  const phase=wrap(moon.lon-sun)/360;
  return {altitude,azimuth,phase,illumination:(1-cos(elongation))/2,waxing:phase<.5,
    direction:[sin(azimuth)*cos(altitude),sin(altitude),-cos(azimuth)*cos(altitude)]};
}
// Moonrise and moonset in civil minutes for the date, or null when the moon neither
// rises nor sets that day (it happens about once a month for each).
export function moonEvents(date,lat,lon){
  const above=m=>moonPosition(date,m,lat,lon).altitude>-.25;
  function crossing(start,end,rising){
    for(let i=0;i<14;i++){const mid=(start+end)/2;if(above(mid)===rising)end=mid;else start=mid;}
    return Math.round((start+end)/2);
  }
  let rise=null,set=null,was=above(0);
  for(let m=10;m<=1440;m+=10){
    const now=above(m);
    if(now!==was){if(now&&rise===null)rise=crossing(m-10,m,true);if(!now&&set===null)set=crossing(m-10,m,false);}
    was=now;
  }
  return {rise,set};
}
export const phaseNames=['新月','娥眉月','上弦月','盈凸月','满月','亏凸月','下弦月','残月'];
export function phaseName(phase){
  const i=Math.round(phase*8)%8;
  return phaseNames[i];
}
