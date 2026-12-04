import assert from 'node:assert/strict';
import {observedWeather,weatherTypes} from '../src/shared/weather.js';

const time='2026-11-30T14:00', now=Date.parse(time+':00+08:00');
const raw={time,temperature_2m:-1,cloud_cover:86};
const conditions=[0,1,2,3,45,48,51,53,55,56,57,61,63,65,66,67,71,73,75,77,80,81,82,85,86,95,96,97,99];
for(const code of conditions){
  const report=observedWeather({...raw,weather_code:code},now);
  assert.ok(weatherTypes[report.key] && report.key!=='unknown');
  assert.equal(report.cloud,.86);
}
for(const [code,key] of [[75,'heavySnow'],[66,'freezingRain'],[96,'hail'],[3,'overcast'],[48,'rime'],[200,'unknown']])
  assert.equal(observedWeather({...raw,weather_code:code},now).key,key);
assert.equal(observedWeather({...raw,weather_code:73,rain:.1,snowfall:.3},now).key,'sleet');
for(const fields of [{time:'invalid'},{time:'2026-11-29T23:15'},{cloud_cover:null},{cloud_cover:-1},{temperature_2m:null}])
  assert.throws(()=>observedWeather({...raw,weather_code:1,...fields},now));
console.log('All 29 documented weather codes, mixed precipitation, unknown codes and stale/missing observations passed.');
