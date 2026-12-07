import {TemporalField} from './temporal-field.jsx';
import {SkyCard,NowChip} from './sky-card.jsx';
import { CameraTools, Header, Icon, MapFooter, PanelTitle } from './controls.jsx';

function Chip({id,children,pressed}){
  return <button type="button" id={id} aria-pressed={pressed}>{children}</button>;
}
// Season chips drive the existing preset select so the controller's handler stays the owner.
function SeasonChips(){
  const pick=value=>e=>{
    const select=e.currentTarget.closest('#env-panel').querySelector('#env-presets');
    select.value=value;select.dispatchEvent(new Event('change',{bubbles:true}));
  };
  return <div class="season-chips" role="group" aria-label="季节示例">
    {[['spring','春','4·10'],['summer','夏','6·21'],['autumn','秋','10·25'],['winter','冬','12·22']].map(([key,name,day])=>
      <button type="button" key={key} onClick={pick(key)}><b>{name}</b><small>{day}</small></button>)}
  </div>;
}
// Weather chips drive the hidden weather select so the controller's handler stays the owner;
// orbit-environment.js mirrors the current value back onto aria-pressed.
function WeatherChips(){
  const pick=value=>e=>{
    const select=e.currentTarget.closest('#env-panel').querySelector('#env-weather');
    select.value=value;select.dispatchEvent(new Event('change',{bubbles:true}));
  };
  return <div class="chip-row weather-chips" id="env-weather-chips" role="group" aria-label="天气">
    {[['auto','跟随校园'],['clear','晴'],['cloud','多云'],['rain','雨'],['fog','雾'],['snow','小雪'],['heavySnow','大雪']].map(([value,label])=>
      <button type="button" key={value} data-value={value} aria-pressed={value==='auto'} onClick={pick(value)}>{label}</button>)}
  </div>;
}
// Segmented glass chips in place of a native select (critique 7 #15): the hidden select keeps its
// id and change handler in orbit.js, the chips set its value and mirror it on aria-pressed.
function SelectChips({id,label,options,initial}){
  const pick=value=>e=>{
    const row=e.currentTarget.parentElement,select=row.parentElement.querySelector('#'+id);
    for(const chip of row.children)chip.setAttribute('aria-pressed',String(chip.dataset.value===value));
    select.value=value;select.dispatchEvent(new Event('change',{bubbles:true}));
  };
  return <div class="chip-row select-chips" role="group" aria-label={label}>
    {options.map(([value,text,title])=>
      <button type="button" key={value} data-value={value} title={title} aria-pressed={value===initial} onClick={pick(value)}>{text}</button>)}
  </div>;
}
function EnvironmentPanel() {
  return (
    <section id="env-panel" aria-label="日照与天气" hidden>
      <PanelTitle title="日照与天气" button="env-button" extra={<NowChip />} />
      <div class="sheet-body">
      <div class="sky-stack">
        <SkyCard />
        <div class="time-track" role="group" aria-label="时间">
          <output class="time-readout" for="env-slider" aria-hidden="true"></output>
          <div class="time-rail"><input id="env-slider" type="range" min="0" max="1439" step="1" aria-label="北京时间，分钟" /></div>
          <div class="time-ticks" aria-hidden="true"><span>0</span><span>6</span><span>12</span><span>18</span><span>24</span></div>
        </div>
      </div>
      <div class="env-group" role="group" aria-label="日期">
        <TemporalField kind="date" label="日期" />
        <SeasonChips />
        <select id="env-presets" aria-label="季节示例" hidden>
          <option value="">选择日期</option>
          <option value="spring">春 · 4 月 10 日</option>
          <option value="summer">夏 · 6 月 21 日</option>
          <option value="autumn">秋 · 10 月 25 日</option>
          <option value="winter">冬 · 12 月 22 日</option>
        </select>
      </div>
      <div class="env-group" role="group" aria-label="时间">
        <TemporalField kind="time" label="北京时间" />
        <div class="chip-row">
          <Chip id="env-live" pressed="true">跟随当前时间</Chip>
          <Chip id="env-noon">太阳正午</Chip>
          <Chip id="env-night">夜景</Chip>
        </div>
      </div>
      <div class="env-group" role="group" aria-label="天气">
        <div class="setting-row"><span>天气</span></div>
        <WeatherChips />
        <select id="env-weather" aria-label="天气" hidden>
          <option value="auto">跟随校园天气</option>
          <option value="clear">晴</option>
          <option value="cloud">多云</option>
          <option value="rain">雨</option>
          <option value="fog">雾</option>
          <option value="snow">小雪</option>
          <option value="heavySnow">大雪</option>
        </select>
        <small id="env-report" role="status"></small>
        <details id="weather-details" hidden><summary>观测详情</summary><dl id="weather-readings"></dl></details>
        <button type="button" id="env-grid" class="text-button">刷新校园天气</button>
      </div>
      <div class="env-group env-readings" role="group" aria-label="日照">
        <p id="env-sun"></p>
        <p id="env-events"></p>
        <p id="env-transit"></p>
        <p id="env-shadow-length"></p>
      </div>
      <small class="env-note">
        按地图中心计算，方位从正北顺时针计。日出日落采用无遮挡地平线。树木物候、积雪、冰面和灯光为情景模拟。
      </small>
      </div>
    </section>
  );
}

// The selected place's card. orbit.js fills it (name, group, note, coordinates) when a place is
// focused and empties it when the selection clears; the buttons call back into the engine.
function PlaceCard() {
  return (
    <aside id="place-card" aria-label="所选地点" hidden>
      <div class="place-head">
        <i class="place-glyph" aria-hidden="true"><Icon name="pin" /></i>
        <div class="place-titles">
          <small class="place-kicker" id="place-kicker"></small>
          <h3 id="place-name"></h3>
          <p id="place-note" hidden></p>
        </div>
        <button type="button" id="place-close" aria-label="取消选择">
          <Icon name="close" />
        </button>
      </div>
      <div class="place-actions">
        <button type="button" id="place-locate"><Icon name="pin" />定位</button>
        <button type="button" id="place-sun"><Icon name="sun" />在此看日照</button>
        <button type="button" id="place-copy"><Icon name="copy" />复制坐标</button>
      </div>
    </aside>
  );
}

function LayerCheck({ id, layer, initial, children }) {
  return (
    <label class="layer-switch">
      <input type="checkbox" id={id} data-layer={layer} checked={initial} />
      {children}
    </label>
  );
}

function LayersPanel() {
  return (
    <section id="map-layers" aria-label="地图图层" hidden>
      <PanelTitle title="地图图层" button="layers-button" />
      <div class="sheet-body">
      <div class="setting-row chip-setting">
        <span>底图</span>
        <SelectChips id="basemap" label="底图" initial="0" options={[['0','三维校园'],['1','卫星影像','卫星真彩影像'],['2','地表覆盖','武汉大学米级地表覆盖'],['3','场景分类','卫星场景分类']]} />
        <select id="basemap" aria-label="底图" hidden>
          <option value="0">三维校园</option>
          <option value="1">卫星真彩影像</option>
          <option value="2">武汉大学米级地表覆盖</option>
          <option value="3">卫星场景分类</option>
        </select>
      </div>
      <p id="baseline-credit" hidden></p>
      <div class="setting-row chip-setting">
        <span>地名显示</span>
        <SelectChips id="name-density" label="地名显示" initial="major" options={[['major','重要地标'],['all','全部地名'],['none','不显示']]} />
        <select id="name-density" aria-label="地名显示" hidden>
          <option value="major">重要地标</option>
          <option value="all">全部地名</option>
          <option value="none">不显示地名</option>
        </select>
      </div>
      <fieldset>
        <legend>地图内容</legend>
        <LayerCheck id="trees" initial>
          树木
        </LayerCheck>
        <LayerCheck layer="green" initial>
          绿地
        </LayerCheck>
        <LayerCheck layer="water" initial>
          水系
        </LayerCheck>
        <LayerCheck layer="roads" initial>
          道路
        </LayerCheck>
        <LayerCheck id="drive-arrows">行车方向</LayerCheck>
        <LayerCheck id="districts">园区分色</LayerCheck>
      </fieldset>
      <fieldset>
        <legend>测绘对照</legend>
        <LayerCheck layer="contours">等高线与设色</LayerCheck>
        <LayerCheck layer="canopyHeights">树冠高度</LayerCheck>
        <LayerCheck id="laser-points">激光测高点</LayerCheck>
        <LayerCheck id="coordinates">中心坐标</LayerCheck>
        <LayerCheck layer="compareWater">水岸差异</LayerCheck>
        <LayerCheck id="history-trees">古树档案</LayerCheck>
      </fieldset>
      <div id="zone-legend" hidden>
        <button id="zone-all" type="button">
          查看全部园区
        </button>
        <div id="zone-list"></div>
      </div>
      <div class="setting-row chip-setting">
        <span>等高距</span>
        <SelectChips id="contour-step" label="等高距" initial="1" options={[['1','1 米'],['2','2 米'],['5','5 米']]} />
        <select id="contour-step" aria-label="等高距" hidden>
          <option value="1">1 米</option>
          <option value="2">2 米</option>
          <option value="5">5 米</option>
        </select>
      </div>
      <p id="terrain-note" hidden>
        地形设色采用 EGM2008 高程。清华区按 30 米地表高程估算地面，渲染网格为 12
        米。开启后以建筑占地轮廓定位，测高点显示观测年份和高程。
      </p>
      <label id="outline-control" class="layer-switch" hidden>
        <input type="checkbox" id="outlines" checked />
        叠加地图岸线、路缘
      </label>
      <div id="height-legend" hidden>
        <span>海拔 · EGM2008</span>
        <i></i>
        <span>42 m</span>
        <span>48 m</span>
        <span>54 m</span>
      </div>
      <div id="canopy-legend" hidden>
        树冠高度 <i></i> 2–24+ 米
      </div>
      <p id="history-legend" hidden>
        棕色圆环为 2006 年规划附图上可辨的古树标记，位置经湖岸配准。
      </p>
      <p id="water-legend" hidden>
        青色为地图与武汉大学 2021 年分类都有水，橙色仅地图有水，紫色仅该分类有水。
      </p>
      <details class="source-links">
        <summary>数据来源</summary>
        <div class="source-list">
          <div id="place-evidence"></div>
          <a href="data/appearance-review.csv" download>下载逐栋与场地复核表（CSV）</a>
          <a href="SOURCES.md" target="_blank" rel="noreferrer">
            数据来源与精度
          </a>
          <a href="https://beijing.tianditu.gov.cn/" target="_blank" rel="noreferrer">
            天地图·北京
          </a>
          <a
            id="imagery-link"
            href="https://www.arcgis.com/apps/mapviewer/index.html?basemap=satellite&amp;center=116.304,39.992&amp;level=18"
            target="_blank"
            rel="noreferrer"
          >
            同位置高分影像 ↗
          </a>
          <a
            id="source-photo"
            href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer"
            target="_blank"
            rel="noreferrer"
          >
            当前地点俯视原图 ↗
          </a>
        </div>
      </details>
      </div>
    </section>
  );
}

export function OrbitView() {
  return (
    <>
      <Header mode="orbit" />
      <main id="view" tabindex="0" aria-label="三维校园。拖动平移，右键拖动旋转，滚轮缩放。">
        <canvas id="orbit-canvas"></canvas>
        <div class="sky-wash" aria-hidden="true"></div>
        <div id="precipitation" aria-hidden="true" hidden></div>
        <div id="pins"></div>
        <div class="location">
          <label for="place" aria-label="定位">
            <Icon name="search" />
          </label>
          <input id="find-place" type="search" enterKeyHint="search" autocomplete="off" placeholder="搜索地名" aria-label="按名称或别名搜索" />
          <select id="place" aria-label="按地点定位">
            <option value="">浏览校园</option>
          </select>
        </div>
        <div class="place-results" id="place-matches" aria-label="匹配地点" hidden></div>
        <PlaceCard />
        <EnvironmentPanel />
        <LayersPanel />
        <div class="orientation">
          <button id="north" title="上北下南" aria-label="朝北">
            <b>N</b>
            <i></i>
          </button>
          <output id="angle" aria-label="俯角"></output>
        </div>
        <CameraTools>
          <p class="touch-guide">单指平移 · 双指捏合缩放<span>双指下滑拉平，上滑俯视；横滑或扭转调方向</span></p>
          <div class="drag-mode" role="group" aria-label="拖动方式">
            <button id="pan-mode" aria-pressed="true">
              <Icon name="pan" />
              平移
            </button>
            <button id="rotate-mode" aria-pressed="false">
              <Icon name="rotate" />
              旋转
            </button>
          </div>
          <button id="minus" aria-label="缩小" title="缩小">
            <Icon name="minus" />
          </button>
          <button id="plus" aria-label="放大" title="放大">
            <Icon name="plus" />
          </button>
          <button id="turn-left" aria-label="向左旋转四十五度" title="向左旋转 45°">
            <Icon name="turn-left" />
          </button>
          <button id="turn-right" aria-label="向右旋转四十五度" title="向右旋转 45°">
            <Icon name="turn-right" />
          </button>
          <button id="fit" title="显示整个校园">
            <Icon name="fit" />
            全图
          </button>
        </CameraTools>
        <i id="map-centre" hidden aria-hidden="true">
          +
        </i>
        <output id="ground-readout" hidden></output>
        <div id="orbit-status" role="status">
          正在载入三维校园…
        </div>
      </main>
      <MapFooter mode="orbit" />
    </>
  );
}
