# 云上校园 · 燕园与清华园三维校园地图

主页可连续浏览北大和清华。左上「校园定位」跳至单个校园、中关村北大街或两校全景，搜索可定位到单栋、园区或水体。两校共享坐标、地面高程基准和相机比例。清华扩展包含近远两级建筑模型、正交像素瓦片、街道、桥梁、水体、高程、树冠和运动场。[清华园](http://127.0.0.1:8764/#view=thu) · [数据与误差](SOURCES.md) · [原始地理资料](art/tsinghua/campus.geojson)


在本目录运行 `python -m http.server 8764 --bind 127.0.0.1`，打开 [三维校园](http://127.0.0.1:8764/)。点击建筑或从「定位」选取建筑，镜头将绕它的中心旋转。默认用鼠标左键或单指拖动平移，右键拖动旋转。桌面底部的「平移 / 旋转」可切换左键拖动方式。在手机 3D 模式下，双指扭转可改变朝向，捏合可同时缩放，两指一起下滑拉平视角，上滑转向俯视，横滑调方向。上下方向键调节俯角，左右键转动方位，Home 查看全图。水平可绕行 360°，俯角限制在 20° 至 65°。地址会记录目标、方位、俯角与缩放。树木可以暂时隐藏，方便检查被树冠遮住的立面。

三维图使用本地 Three.js、正交相机和 WebGL 2。全图读取分区的简化三角网，近处再按建筑 ID 读取较高精度的彩色表面。几何位置与材质类别取自生成体素时的三角面，采样同一套特色建筑贴图；树冠为三维简化形体。重建运行 `python tools/detail/orbit_assets.py "$WORK" "$WORK_V2"`。低画质档使用由近景模型简化的 `*.mid.bin.gz`，近景模型、`retint` 或 `orbit-worker.js` 的屋顶、玻璃步骤改动后运行 `bun tools/detail/mid_simplify.mjs art/3d [模型 ID …]`。

## Preact 单页应用

等距模式和 3D 模式共用一个 Preact 10 入口。两种模式均可直接访问和刷新，浏览器前进、后退及建筑定位链接仍可用。切换顶部的分段导航会恢复上次的视图。手机竖屏的底部可搜索地点、打开天气或图层；面板把手可轻点或拖动，在半屏与展开之间切换，也可下拉关闭。平板与横屏手机使用右侧面板，露出的地图可继续平移和缩放。HTTP 版使用项目自带的静态资源，直接打开本地像素 HTML 时走经典脚本入口。

界面在 `src/ui/`，三维和等距渲染器分别在 `src/orbit/` 和 `src/pixel/`，样式在 `styles/`。从仓库根目录运行以下命令即可构建、检查和预览。开发环境使用 Bun 1.3.9、Node.js 24 和 Python 3。

```sh
bun install --frozen-lockfile
bun run build
bun run check
bun run dev
```

空间数据纠错、浏览器入口和生成资产的维护方式见[工程结构](docs/architecture.md)。原始代码使用 [MIT 许可](LICENSE)，地理数据、影像和模型的使用条款见[数据授权与署名](DATA.md)。


按路由加载 Three.js、像素瓦片索引。相机手势在渲染器中直接处理。两校全景下，相同朝向的平移和缩放可以从上一张带边距的正交图像取样；到达图像边缘时重新渲染。旋转、近景以及手势结束都由三维场景直接绘制。平移和缩放时，工具栏持续折射下方地图。夜景使用深色玻璃，减少透明度或提高对比度时切换为实色。

## 日照、物候与夜景

右上「日照与天气」可以跟随北京时间，或指定日期并逐分钟调节。面板显示当前地图中心的太阳高度、真北方位、日出日落及 10 米立杆在平地上的影长。建筑、地面、树木与道路共用太阳方向；园区分色、卫星图和高程色带保留原有颜色。分享地址会保存选定的日期、时间和天气。固定视角像素图也能从「日照与天气」进入同位置、同朝向的等距动态光照视图。

「读取当前天气」会定位到该气象网格最新可用的北京时间，显示来源、气温和云量。也可手动切换晴、多云、雨、雾或小雪。落叶树的展叶、秋色和冬枝随日期变化，常绿树保留树冠；夜间可见模拟的窗光、路灯与照明范围。屋顶和草地只显示局部薄雪。雨丝和飘雪使用独立的屏幕图层，在后台、专题图及系统减少动效设置下暂停。灯光启闭、树种和积雪均有估计成分。[夏季正午](http://127.0.0.1:8764/#place=way%2F188711087&date=2026-06-21&time=12:00) · [冬季正午](http://127.0.0.1:8764/#place=way%2F188711087&date=2026-12-22&time=12:00) · [夜景](http://127.0.0.1:8764/#place=way%2F188711087&date=2026-12-22&time=21:00)

两校外围的市政路网覆盖约 16.2 × 13.5 公里。校门、主要园区与中关村北大街保留清晰路面；沿街区向外，先淡化车道和支路，再逐渐淡化主干路。[两校与周边路网](http://127.0.0.1:8764/#view=all&date=2026-09-23&time=12:00)

## 模型比例核验

[两校模型网格量取结果](data/model-checks.json)记录模型与参考数据的差异。

重建清华区域使用 `python tools/tsinghua/build.py <清华数据缓存> <北京区域栅格缓存>`。输入源见[清华数据清单](art/tsinghua/sources.json)。发布两校模型后，运行 `python tools/detail/verify_models.py` 会从实际模型重新生成全量核验结果。

## 卫星与地图对照

在三维图右上角打开「图层」。底图可选三维校园、2026 年 9 月 23 日 Sentinel-2 真彩影像、同日卫星场景分类，或武汉大学 SinoLC-1 米级地表覆盖，切换时共用相机位置。参考底图可叠加地图岸线和路缘。地名默认只显示重要地标，可切换到「全部地名」或关闭。勾选「园区分色」可看全校 12 个片区，点击图例定位。勾选「等高线与设色」可查看地形及建筑占地。道路包括路缘、标线、天桥和独立开关的行车方向箭头。另有激光测高点、中心坐标、树冠高度、水岸差异和古树档案。「搜索地名」支持校方名称、地图别名和已有英文名，按回车定位首个匹配。图层面板提供选中地点的资料链接。

中关村北大街、成府路和颐和园路按各自道路断面绘制。校内可近看步道交接口、路缘、台阶和停车区。建筑先载入全校概览，视野拉近后载入单栋模型；13 栋有更细源几何的建筑另有主体、屋面或门窗构件。初始材质预览与近景高清图集独立下载。[道路和建筑的来源、实拍与精度](SOURCES.md)

地表位于 EGM2008 高程基准上。地形网格间隔 4 米，等高距可选 1、2、5 米。地图登记的道路中心线、校方园林名称、影像判读的路缘、历史档案点和卫星分类分别保留来源。各层观测年份和误差见[地理数据说明](SOURCES.md)。

三维地表可由以下脚本重建。参数依次使用 PKU-3D v2.0.0 源码目录、校园 CHMv2 栅格、北纬 39° 和 40° 两块 GLO-30 数据、上文所用 World Imagery 导出影像和同次导出的地理范围。卫星脚本读取包含所选景象的 STAC FeatureCollection，按燕园范围下载。SinoLC-1 使用发布方北京原始 ZIP 和全国影像年份索引。浏览已生成的地图无需这些原始文件。

```sh
# 复用本地影像分块或重新获取公开服务当前影像（服务更新后几何需再次核对）。
python tools/detail/road_imagery.py "$ROAD_IMAGES"
python tools/detail/zhongguancun.py "$ROAD_IMAGES"
PKU_ROAD_IMAGERY="$ROAD_IMAGES" python tools/detail/campus_surfaces.py
python tools/detail/geography.py "$REPO_V2" "$CHM" "$DEM39" "$DEM40" "$IMAGERY" "$IMAGERY_METADATA"
python tools/detail/gazetteer.py "$REPO_V2"
python tools/detail/heritage_trees.py "$PKU_FIGURE35"
python tools/detail/check_shore.py "$IMAGERY"
python tools/detail/satellite_baseline.py "$STAC_SEARCH" S2B_50TMK_20260923_0_L2A
python tools/detail/landcover_baseline.py "$SINOLC_BEIJING_ZIP" "$SINOLC_YEAR_TIF"
g++ -O3 -std=c++17 tools/detail/sun_depth.cpp -o /tmp/pku-sun-depth
python tools/detail/sun_depth.py /tmp/pku-sun-depth
```

## 固定视角像素地图

打开[像素地图](pixel.html)。左上角可定位园区及 212 栋有公开名称的建筑；新增楼栋按园区分组，选择后可复制地址或刷新返回该目的地。「人物尺度」在附近可见的室外道路或工学片区可见硬质地面放置一名 1.70 米高的角色，默认每米用 24 个图像像素表现，按相机倾角计算，人物竖直方向约占 35 个 CSS 像素。可拖动、双指或滚轮缩放，Home 回到全图。

[畅春园 62 号楼近景](pixel.html#place=way%2F849765892&view=human) · [燕东新园西门近景](pixel.html#place=east-gate&view=human) · [来源与精度说明](SOURCES.md)

## 特色建筑与园林

选择[北大西门](pixel.html#place=way%2F226703926)、[百周年纪念讲堂](pixel.html#place=way%2F188711087)、[博雅塔](pixel.html#place=way%2F240825562)、[新奥工学大楼](pixel.html#place=relation%2F15596323)或[校友桥](pixel.html#place=heritage%2Falumni-bridge)可以直接看全貌。「看模型」可从四个方位检查体素外壳，采用较低的俯角（距水平面约 12°），避免檐口遮住匾额。方向键可切换方位，「原尺寸」显示原始渲染像素。

42 栋建筑及 34 处园林、文物采用单独烘焙的 5 至 16 厘米体素。西门采用 5 厘米、博雅塔 8 厘米、百年讲堂和新奥工学大楼 15 厘米。单个文件的格长、来源及坐标见[地标清单](data/landmark-detail.json)。[建筑材质图集](art/detail/landmark-materials.png)含砖砌、筒瓦、彩绘木作、深色金属、玻璃与花岗岩。地图和四面视图使用同一批有颜色的体素。

## 地图与资产

覆盖燕园、畅春园、畅春新园、蔚秀园、承泽园及国发院、燕东园、燕东新园的物理与工学片区、中关园南北区和中关新园。保留 438 个建筑要素与 711 个道路要素。5 个重复建筑轮廓指向对应主体，实际绘制 433 个建筑模型。[逐栋平面、估高和依据](data/model-checks.json)。287 栋使用 PKU-3D 几何（246 栋来自 1.5.6，41 栋来自 2.0.0 的实地细化版本），150 栋依据占地与高度重建，新奥工学大楼另以庭院、翼楼及外观资料独立建模。窗格、屋顶和人物均有实体体素文件。固定视角像素版使用平面地表与同方向的近景相机。浏览器从本地 WebP 金字塔加载可见分块，在移动时复用已解码的较低层级。下载用的总览 PNG 为简化地表版本。

| 资源 | 用途 |
| --- | --- |
| [校园 GeoJSON](data/campus.geojson) | WGS84 占地、内院、道路、水域、场地、园区与来源标签 |
| [体素索引](data/voxel-index.json) | 逐栋来源、包围框、体素数量、图像锚点及道具模板 |
| [模型参考](data/model-reference.json) | 对齐到相同建筑 ID 的源项目高度依据、屋顶和风格，最终采用情况以体素索引为准 |
| [屋面色样](data/roof-samples.json) | 422 个建筑轮廓中的卫星影像颜色统计，含影像范围、大小与摘要 |
| [步行参考路网](data/walk-network.json) | 2,433 个节点、2,613 条边。每个节点为东、南米坐标及 OSM 图层，边含两端索引和原始道路 ID |
| [工学片区庭院观察点](data/courtyard-viewpoints.json) | 该片区缺少公开园路线，以卫星辨识的硬质地面、距建筑间隙和可见性选择观察位置，单列供人工核对 |
| [生成材料](art/detail/material-atlas.png)、[实拍参考材料](art/detail/site-atlas.png) | 建筑材料和场景道具的美术输入 |
| [地面底图](art/layers/ground.png)、[总览 PNG](art/yanyuan.png) | 固定视角预览与导出 |

从索引的 `sprite` 字段查找 `art/detail/sprites/<sprite>.webp`、`data/voxels/<sprite>.vxl.gz`。解压后是小端二进制，依次为 ASCII `YVX1`、三个 int32 原点、三个 int32 尺寸（东、上、南）、float32 格边长（米，各文件独立）。后续每个 8 字节记录包含 uint32 起点、uint16 连续格数、uint16 RGB565 颜色。格索引为 `(south * width + east) * height + up`，每个方向加上索引头原点后乘格边长得到米坐标。建筑文件描述外壳，步行网覆盖部分学校及居住区室外道路。台阶高差、门禁、室内和可通行净宽需要单独调查。

## 重建

Python 依赖见 [requirements.txt](requirements.txt)，体素烘焙使用支持 C++17 的编译器与 libwebp。OSM 快照与生成贴图已在项目中。上游源代码检出 v1.5.6，下载同版资产压缩包，解码时检查块的 SHA-256。下例中 REPO 为 1.5.6 源代码目录，REPO_V2 为 2.0.0 源代码目录，WORK 和 WORK_V2 为独立临时目录。需 Node.js、libwebp、zlib、C++17 以及 Noto Sans CJK Medium 字体。

```sh
python tools/extract.py
python tools/render.py
python tools/detail/fetch_mesh.py /tmp/pku-assets.zip
python tools/detail/mesh_source.py "$REPO" /tmp/pku-assets.zip "$WORK"
g++ -O3 -std=c++17 tools/detail/voxel.cpp -lwebp -o /tmp/pku-voxel-bake
python tools/detail/bake.py "$WORK" /tmp/pku-voxel-bake model
python tools/detail/bake.py "$WORK" /tmp/pku-voxel-bake fallback
python tools/detail/props.py "$WORK" /tmp/pku-voxel-bake
# 另取 PKU-3D v2.0.0 的 pku-3d-assets-2.0.0.zip，命令会核对发布清单。
python tools/detail/prepare_landmarks.py "$REPO_V2" /tmp/pku-3d-assets-2.0.0.zip "$WORK_V2"
python tools/detail/landmarks.py "$WORK_V2" /tmp/pku-voxel-bake
g++ -O3 -std=c++17 tools/detail/elevations.cpp -lwebp -lz -o /tmp/pku-elevations
python tools/detail/elevations.py /tmp/pku-elevations
python tools/detail/assemble.py "$WORK"
python tools/detail/tiles.py
```

若更新影像，使用同一次 World Imagery export 的 JPEG 与返回的 JSON 地理范围。先运行 `python tools/detail/roof_sample.py image.jpg metadata.json`，再烘焙建筑。运行 `python tools/detail/surface.py image.jpg metadata.json` 更新植被与硬质地面掩膜，再重建瓦片。现有色样和掩膜可直接使用。

坐标原点为东经 116.304°、北纬 39.992°。经度差乘 85403.82 得向东米数 E，原点纬度减纬度后乘 111034.48 得向南米数 S。高程 U 向上。地图投影为 `x = ox + s × 0.70710678 × (E − S)`，`y = oy + s × (0.35355339 × (E + S) − 0.8660254 × U)`。底图 s 为 3，近景母版为 24。建筑索引的 px 为母版图像包围框（未加地图原点），道具模板则相对其脚底。树木与建筑按深度排序，凹形长廊和室内需要更细的游戏遮挡几何。
