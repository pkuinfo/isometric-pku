# 工程结构

从仓库根目录运行静态服务器即可预览已提交的地图。所有公开入口都能部署在子目录下。修改某一类功能时，可从下表的入口开始。

| 功能 | 源码入口 | 验证方式 |
| --- | --- | --- |
| 页头、双模式导航与开屏 | `src/ui/controls.jsx`、`src/ui/app.jsx`、`src/ui/launch.js`、`styles/` | 新标签页首次进入后切换模式、刷新，并检查手机宽度 |
| 三维场景、分级加载和相机 | `src/orbit/orbit.js`、`src/orbit/orbit-scene.js` | 同一地点拉远、靠近和旋转。运行相机边界测试 |
| 等距画布与瓦片 | `src/pixel/map.js`、`src/pixel/detail.js`、`src/pixel/pixel-region.js` | 从 `pixel.html` 进入，检查两所校园和本地文件入口 |
| 北京时间、太阳和天气分类 | `src/shared/`、`src/orbit/orbit-environment.js` | `bun run test` 检查日照位置、日期边界和气象代码 |
| 校园数据与资产 | `tools/detail/`、`tools/tsinghua/` | 对照证据更新 `data/` 和 `art/`，运行相应核验脚本 |

## 页面怎样加载

`index.html` 和 `pixel.html` 提供首屏、样式链接与 Three.js 导入映射。`start.js` 根据访问协议选择入口。通过 HTTP 访问时，Preact 路由按需载入当前渲染器，渲染器绘出底图后通知开屏退出。两种模式各自保留画布和镜头状态。直接从磁盘打开时，`src/ui/file-pixel.jsx` 构建的经典脚本负责等距视图。`building-audit.html` 保留旧链接，并把楼栋定位转到地图。

三维视图按设备分为 low / medium / high 三档（`src/orbit/orbit-quality.js`）。首档依据 GPU 名称、内存、核数与屏幕估计，拖动镜头时按实测帧间隔降档（稳定流畅很久后最多试升一次；升档要重建地标、阴影贴图和画面缓冲，只在镜头停下后进行，开屏后 20 秒内不升，手机最高到中档）。档位决定像素比上限、MSAA、拖动中的降分辨率比例、阴影贴图尺寸、近景模型三角形预算和贴图精度，其他三维功能也读取同一组参数。地址栏追加 `&quality=low|medium|high` 可固定档位，追加 `&debug` 会暴露 `window.__orbit` 供性能分析。宽视野（屏幕纵向跨度超过 900 米）下，地形、概览建筑、铺装与清华路面各以一次绘制调用画出整校区。低档在宽视野、中档在跨度超过 1500 米时改用远景细节：树冠为 12 个三角形的双锥（不画树干），地形隔行取网格（低档在 1500 米以上隔三行）。中档的近景模型预算提高到 24 栋、70 万三角形（高档 28 栋、76 万）；地标接管某栋模型后立即重新挑选，被替换的模型不再占用预算，近处建筑都显示真实窗户与屋面；概览网格的外观图集也套用目录中的 `retint` 改色，解码时去掉屋脊上孤立的竖直薄片（"白色尖刺"）。

三维视图分三段下载（`src/orbit/orbit-loading.js`）。首帧只等两校概览网格、目录、地形、地面数据贴图和城市底图预览（地形着色器用它的绿色通道作细节遮罩）：`index.html` 在脚本载入前就用 `fetch()` 发出这些请求（列表由 `tools/build-ui.mjs` 生成，网址和参数须与加载代码一致），代码经 `early()` 领用。这些文件到齐后，再下载镜头内校区的外观图集，然后是铺装、清华路面和树木；后两段在首帧画出后才构建网格。路灯光照图到傍晚才下载，全分辨率外观图集、近景材质图集与 4 米城市图只在近景、其余下载完成后以低优先级下载。图片贴图用 `createImageBitmap` 在主线程外解码。北大概览网格 `campus.bin.gz` 按坐标分平面存储，体积小约 27%，工具经 `tools/detail/overview_pack.py` 读写；重新生成后运行 `python3 tools/detail/overview_pack.py art/3d art/tsinghua` 重新打包。

手工地标的远景外形放在一个文件里（`art/3d/landmarks-far.bin.gz`，解码在 `src/orbit/landmarks/far-file.js`），首帧的文件到齐后第一个下载，不拖慢首帧；浏览器缓存里有时直接用于首帧。装上之后，地标取代的目录模型不再画，概览里看到的就是地标自己的高度、屋顶和颜色，放大时不会再换一栋楼。开屏退出前到达就直接换上，之后到达则淡入。改动地标模块、对应的目录行或地形后，`tests/landmark-looks.test.mjs` 会列出过期的地标；此时运行一条命令即可（自带构建与本地服务，同样的源码得到同样的字节）：

```bash
bunx bun@1.3.9 tools/detail/landmark_looks.mjs
```

弱网和显存不足时，三维视图宁可显示可恢复的状态卡，也不显示空白场景（`src/orbit/orbit-retry.js`）。启动所需的文件、概览网格、立面图集和 WebGL 上下文创建都按递增间隔重试；概览解码失败会重新下载网格，几何工作线程启动失败会重建。上下文丢失（显存耗尽、GPU 进程重启）期间不计任何帧为已绘制，页面显示“3D 画面正在恢复”，降一档以减少显存；浏览器恢复上下文后重绘画面与阴影贴图，长时间未恢复则提示改用等距地图。画布本身不开 MSAA 和深度缓冲：场景画进多重采样的离屏帧，画布只接收一个全屏四边形。

浏览器按页面地址解析地图请求。几何解码工作线程 `orbit-worker.js` 放在站点根目录，因为它按自身地址解析 `art/` 下的网格文件。CSS 中的图片路径则相对于 `styles/`。在这两处移动文件时，应同时检查 HTTP 子目录部署和本地文件模式。

三维视图只画两所校园。校园范围由 `tools/detail/campus_extent.py` 规定：北京大学为 PKU-3D 地图覆盖范围（`data/campus.geojson` 的 `boundary`），清华大学为已制图的校园范围（`art/tsinghua/campus.geojson` 的 `extent`）；轮廓在范围内不足一半的目录模型标为 `outside`，`orbit.js` 不加载也不显示。校园地面（`tools/detail/ground_extent.py` → `art/tsinghua/ground-extent.png`）以外没有建筑、树木和园路，只有道路（`orbit-city-streets.js`，任何距离都不变淡）：地面的墨色在 `orbit-shadow.js` 的 `landInk` 中随 `art/environment/city-land.webp` 蓝色通道（到校园地面边缘距离的平滑函数，约 420 米降到 0）从校园边的灰铺装淡入浅底色，公园随之淡出，水面保留浅色轮廓；夜间校园外只有道路自身的路灯色调和主干路灯点，灯光光斑随同一通道淡出。`tests/city-layer.test.mjs` 核对这些约定。

## 等距瓦片烘焙

等距模式的瓦片由三维视图渲染：`index.html?pixel=1&bake=1` 把三维引擎锁定在等距图的投影上（方位 45°、俯角 30°、正交、每米 3 个地图像素），并让画面内的所有近景模型与树冠都取全细节、水面静止，相邻画幅才能无缝拼接。随画面纵深变化的效果（湖面映天、霾、日落辉光）在烘焙时取固定值（`envAlong`=0），否则两幅相接处的水面会有一道横线。`tools/pixel_bake/bake.mjs` 用无头 Chromium 在真实 GPU 上逐幅截取 2048 像素见方的画面（北大在第 8 级，即每米 24 像素；清华在第 4 级），`tools/pixel_bake/tiles.py` 再切成 512 像素的 WebP 瓦片：烘焙级直接裁切，其余各级是上一级 2×2 的盒式缩小，因此各级都是同一次渲染的超采样。只写已发布清单（`art/detail/tiles.js`、`art/tsinghua/pixel.js`）中的瓦片，校园岛边缘的透明度沿用被替换的瓦片，城市底图仍从边缘透出。光照固定为 2026 年 9 月 23 日上午 10 点晴天。

```sh
bun run dev   # 另开终端；bake.mjs 默认读取 http://127.0.0.1:8764/
nice -n 19 bun tools/pixel_bake/bake.mjs --campus pku --limit 60   # 重复运行直到提示 0 to render
nice -n 19 bun tools/pixel_bake/bake.mjs --campus thu --limit 60
python tools/pixel_bake/tiles.py pku && python tools/pixel_bake/tiles.py pku --extras
python tools/pixel_bake/tiles.py thu && python tools/pixel_bake/tiles.py thu --extras   # 需要 numpy、Pillow、scipy
```

成本（2026-12-11，GTX 750 Ti、机器同时跑其他任务）：北大 288 幅、清华 768 幅（较粗各级要求完整覆盖，所以远多于第 1 级的 278 块）；每幅 7–20 秒，浏览器内存峰值约 1.9 GB（`--limit 40` 下不再增长），PNG 画幅约 1.3–2.3 MB 一幅。北大全量约 1 小时，清华约 2–4 小时；切瓦片（WebP method 6）北大约 40 分钟。清华的岛屿透明度不再原样沿用：`tiles.py` 用当前 `geography.webp` 的覆盖度与 `data/edge-buildings.json` 的边缘楼栋（不透明棱柱）把它扩大，并把原先很宽的羽化边缘切在半覆盖等值线上（三维视图中校园地面与城市相接处），否则三维城市图层的楼块和行道树会在羽化带里变成半透明的虚影。城市图层本身不进入等距图：岛外仍是 `art/environment/city-pixel.webp` 道路底图。

每幅截图前，`bake.mjs` 除了等画布静止、请求清空，还要等（经 `debug=1` 的 `window.__iso`）画面内的地标都已建好、上色、淡入完毕，并且两校的近景模型不再加载：地标在空闲切片里构建和上色，期间不重绘，只等画布静止会截到体素替身（2026-12-17 第一次重烘时化学北楼和华表因此缺失）。加了这道等待后（2026-12-17，同一块 GTX 750 Ti），北大每幅 5–16 秒，共约 50 分钟。

画幅缓存在 `.cache/pixel-bake/`，中断后再运行会跳过已有画幅；`--region tx0,ty0,tx1,ty1` 只烘焙烘焙级瓦片坐标内的区域。每个浏览器进程渲染 `--limit` 幅后退出，以免缓存的模型占满内存。`--extras` 用新瓦片重建可下载的 `art/yanyuan.png`、加载时的底图 `art/detail/preview.webp`、`art/overview.png` 和清华导航缩略图。更新瓦片后修改 `src/pixel/detail.js`、`src/pixel/pixel-region.js` 与 `src/ui/pixel-view.jsx` 中的 `?v=` 版本号。

瓦片目录 `art/detail/tiles-landmarks/`、`art/tsinghua/pixel/` 与 `art/yanyuan.png` 不进 git，放在发布附件里：`tools/pixel_tiles.sh fetch` 下载并校验 sha256，`tools/pixel_tiles.sh pack` 打包新烘焙的结果（再上传为新的发布标签，并改脚本里的 `tag`）。`tiles.py` 沿用旧瓦片的岛屿透明度、`--extras` 在旧 `yanyuan.png` 上覆盖，所以重新切瓦片前要先 fetch。线上站点 `/srv/isometric-pku` 的更新任务用 `git clean -fd`（不带 `-x`），被忽略的瓦片不会被删；服务器拉到停止跟踪瓦片的提交后，运行 `tools/deploy_pixel_tiles.sh`（先加 `--dry-run` 查看）用 rsync 把瓦片同步上去。

## 构建与发布

`tools/build-ui.mjs` 使用 Bun 构建 HTTP 入口与本地文件入口，两者都编译成功后才写入 `app/`。它先写内容哈希命名的模块，再更新入口，最后清理过期模块。提交源码时一并提交构建产物，这样克隆完成即可运行。修改 CSS 后刷新即可查看。

`bun run check` 运行 `tests/` 下的回归测试，并在内存中重新构建，逐字节比对已提交的产物。产物缺失、内容过期或遗留旧模块都会使检查失败。修复后运行 `bun run build`，检查差异再提交。

## 地图纠错

先在 [SOURCES.md](../SOURCES.md) 和 [DATA.md](../DATA.md) 找到相关输入、日期与许可，记录地图位置和误差。修改生成脚本后，一并更新两种模式实际使用的派生文件。地理核验使用 `requirements.txt` 中的 Python 依赖，在仓库根目录运行。

```sh
python tools/detail/tree_clearance.py
python tools/detail/verify_bridges.py
python tools/detail/verify_signs.py
```

树木检查比对两校树位与路面，桥梁检查核对桥面归属及水道，标识检查遍历近远景模型。后两项会重写对应的审核 CSV，提交前检查这些记录。影像下载缓存和模型生成的临时文件放在忽略目录 `.cache/`。

生产站点由 Caddy 从域名根路径提供服务。在该站点块内引入 `import /srv/isometric-pku/deploy/map-errors.caddy`，并在配置验证通过后重载。文档错误使用独立静态页面，缺失的脚本、地图数据与图片保留原始 HTTP 错误码。离线导航仅缓存 `offline.html`，不缓存校园网格或切片。首次访问需要网络。
