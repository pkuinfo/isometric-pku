// The keys also identify saved views. Cloud, wetness, snow cover and haze are
// illustrative material parameters, independent of the reported WMO condition.
const profiles = [
  ['clear','晴',0,0,0,0], ['fair','少云',.19,0,0,.02],
  ['cloud','多云',.62,0,0,.10], ['overcast','阴',.98,0,0,.16],
  ['fog','雾',.84,0,0,.92], ['rime','雾凇',.86,0,.22,.82],
  ['drizzle','毛毛雨',.78,.3,0,.22,'rain'], ['lightRain','小雨',.82,.45,0,.22,'rain'],
  ['rain','中雨',.91,.72,0,.30,'rain'], ['heavyRain','大雨',.98,1,0,.47,'rain'],
  ['freezingRain','冻雨',.94,.75,.10,.30,'rain'], ['shower','阵雨',.74,.76,0,.23,'rain'],
  ['sleet','雨夹雪',.92,.56,.17,.36,'mixed'], ['snow','小雪',.78,.06,.35,.21,'snow'],
  ['moderateSnow','中雪',.88,.05,.61,.27,'snow'], ['heavySnow','大雪',.96,.02,1,.36,'snow'],
  ['snowGrains','米雪',.82,.06,.24,.24,'grains'], ['snowShower','阵雪',.74,.06,.49,.22,'snow'],
  ['storm','雷暴',.98,.95,0,.41,'rain'], ['hail','雷暴伴冰雹',.98,.95,0,.45,'hail'],
  ['unknown','天气类型未知',.5,0,0,.10]
];
export const weatherTypes = Object.fromEntries(profiles.map(([key,label,cloud,rain,snow,haze,particles]) =>
  [key,{label,cloud,rain,snow,haze,particles}]));
const codes = [
  [0,'clear'],[1,'fair'],[2,'cloud'],[3,'overcast'],[45,'fog'],[48,'rime'],
  [51,'drizzle','小毛毛雨'],[53,'drizzle','中毛毛雨'],[55,'drizzle','浓毛毛雨'],
  [56,'freezingRain','轻冻毛毛雨'],[57,'freezingRain','浓冻毛毛雨'],
  [61,'lightRain'],[63,'rain'],[65,'heavyRain'],[66,'freezingRain','轻冻雨'],[67,'freezingRain','强冻雨'],
  [71,'snow'],[73,'moderateSnow'],[75,'heavySnow'],[77,'snowGrains'],
  [80,'shower','小阵雨'],[81,'shower','中阵雨'],[82,'heavyRain','强阵雨'],
  [85,'snowShower','小阵雪'],[86,'heavySnow','强阵雪'],
  [95,'storm'],[96,'hail','雷暴伴小冰雹'],[97,'storm','强雷暴'],[99,'hail','雷暴伴大冰雹']
];
const conditions = new Map(codes.map(([code,key,label]) => [code,{key,label:label||weatherTypes[key].label}]));
export function observedWeather(v, now = Date.now()) {
  const timestamp = Date.parse(v?.time + ':00+08:00');
  if (!Number.isFinite(timestamp) || Math.abs(now-timestamp)>2*3600000 ||
      !Number.isInteger(v?.weather_code) || !Number.isFinite(v.cloud_cover) ||
      v.cloud_cover<0 || v.cloud_cover>100 || !Number.isFinite(v.temperature_2m)) throw Error('Invalid weather observation');
  let condition = conditions.get(v.weather_code) || {key:'unknown',label:'未知天气码 '+v.weather_code};
  if ((v.rain>0 || v.showers>0) && v.snowfall>0 && ['rain','snow'].includes(weatherTypes[condition.key].particles))
    condition = {key:'sleet',label:'雨夹雪'};
  const measurements=[['云量',v.cloud_cover,'%'],['相对湿度',v.relative_humidity_2m,'%'],
    ['能见度',Number.isFinite(v.visibility)?+(v.visibility/1000).toFixed(1):null,' km'],
    ['10 米风速',v.wind_speed_10m,' m/s'],['风向（来向）',v.wind_direction_10m,'°'],
    ['阵风',v.wind_gusts_10m,' m/s']];
  if(Number.isFinite(v.interval)&&v.interval>0)measurements.push(['近 '+v.interval/60+' 分钟降水',v.precipitation,' mm']);
  return {...condition, cloud:v.cloud_cover/100, time:v.time, temperature:v.temperature_2m,
    wind:v.wind_speed_10m,bearing:v.wind_direction_10m,
    measurements:measurements.filter(([,value])=>Number.isFinite(value))};

}
