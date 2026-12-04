import { CameraTools, Header, Icon, MapFooter, PanelTitle } from './controls.jsx';

export function PixelView() {
  return (
    <>
      <Header mode="pixel" />
      <main
        id="view"
        tabindex="0"
        aria-label="燕园固定视角地图。拖动或使用方向键平移，加减键缩放，Home 键查看全图。"
      >
        <img id="city-background" src="art/environment/city-pixel.webp?v=16200" alt="" draggable="false" />
        <canvas id="regional-detail" aria-hidden="true"></canvas>
        <canvas id="detail" aria-label="固定视角的燕园地图"></canvas>
        <div class="sky-wash" aria-hidden="true"></div>
        <div id="scene">
          <div id="markers"></div>
        </div>
        <div class="location">
          <label for="place" aria-label="定位">
            <Icon name="search" />
          </label>
          <select id="place" aria-label="按地点定位">
            <option value="">浏览全图</option>
          </select>
          <button id="inspect-model" type="button" hidden>
            看模型
          </button>
        </div>
        <div class="compass" aria-label="北方朝屏幕右上方">
          <b>N</b>
          <span></span>
        </div>
        <CameraTools>
          <button id="minus" aria-label="缩小">
            <Icon name="minus" />
          </button>
          <output id="scale" aria-label="显示比例">
            100%
          </output>
          <button id="plus" aria-label="放大">
            <Icon name="plus" />
          </button>
          <button id="human" title="在附近室外地面放置 1.70 米人物并放大">
            人物尺度
          </button>
          <button id="fit" aria-label="查看全图" title="查看全图">
            <Icon name="fit" />
            全图
          </button>
        </CameraTools>
        <button id="mini" title="点击概览定位" aria-label="校园概览，点击地图上的位置可移动视野">
          <img src="art/tsinghua/overview.webp?v=bake1" alt="" draggable="false" />
          <i></i>
        </button>
      </main>
      <MapFooter mode="pixel" />
      <dialog id="details">
        <div class="dialoghead">
          <h2>地图资料</h2>
          <button id="close" aria-label="关闭资料">
            ×
          </button>
        </div>
        <p>
          这张图覆盖清华园、中关村北大街全段、燕园和畅春园、燕东新园等相邻园区，把建筑、园路和水系投影到同一个固定视角。建筑高度优先使用地图标注，其次按层数估算。博雅塔按校方记载的十三层、37
          米单独绘制。
        </p>
        <p>
          已匹配建筑沿用 PKU-3D 公开几何，其他建筑根据占地和高度重建。特色建筑与园林景物采用 5 至 16
          厘米体素，其他建筑采用 20
          厘米体素，图像生成贴图用于材料。树木与缺少实测的门窗均为近似，地形按平地处理。
        </p>
        <ul>
          <li>
            <a href="data/campus.geojson" download>
              下载校园地理数据（GeoJSON）
            </a>
          </li>
          <li>
            <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
              © OpenStreetMap contributors · ODbL 1.0
            </a>
          </li>
          <li>
            <a href="licenses/PKU-3D-DATA.md" target="_blank" rel="noreferrer">
              PKU-3D 建筑、园林与雕刻的逐项来源和许可
            </a>
          </li>
          <li>
            <a href="data/voxel-index.json" download>
              逐栋体素索引与建模来源
            </a>
          </li>
          <li>
            <a href="data/walk-network.json" download>
              室外步行参考路网
            </a>
          </li>
          <li>
            <a href="data/roof-reference.json" download>
              下载本图使用的建筑类别索引
            </a>
          </li>
          <li>
            <a href="art/yanyuan.png?v=bake1" download>
              保存完整像素地图（PNG）
            </a>
          </li>
        </ul>
      </dialog>
      <dialog id="model-viewer" aria-labelledby="model-title">
        <div class="dialoghead">
          <h2 id="model-title"></h2>
          <button id="model-close" type="button" aria-label="关闭模型">
            ×
          </button>
        </div>
        <div id="model-stage" tabindex="0" aria-label="模型视图">
          <img id="model-image" alt="" draggable="false" />
          <output id="model-loading" aria-live="polite"></output>
        </div>
        <div class="model-tools">
          <div id="model-angles" role="group" aria-label="观察方向">
            <button data-angle="0">南</button>
            <button data-angle="1">东</button>
            <button data-angle="2">北</button>
            <button data-angle="3">西</button>
          </div>
          <button id="model-size" aria-pressed="false">
            原尺寸
          </button>
        </div>
      </dialog>
    </>
  );
}
