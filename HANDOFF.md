# 《两百万分之一 · 地球全动物科普抽卡》项目交接书

> **项目定位**：基于 MIT 开源项目 `100bcards`（《1000亿分之一》）改造的**纯前端、零后端、100% 客观真实**生物科普抽卡网页游戏。  
> **核心铁律**：严禁编造生物属性或虚构习性；稀有度严格对应 **IUCN 红色名录全球官方等级**（绝不将未评估 `NE` 等效为无危 `LC`）；所有数值与描述均可溯源至公开权威数据库。

---

## 一、架构说明：为什么不需要买服务器？

本项目完全沿用《四万分之一》（`ani.linxy.dev`）与《1000亿分之一》（`100bcards`）的**纯静态 + 第三方图床外链**架构：

1. **零后端逻辑**：抽卡概率、保底、图鉴、统计、存档（`localStorage`）全部在玩家手机/电脑浏览器本地运行。
2. **数据与图片分离**：网页只内联（或按需加载）纯文本 JSON 物种清单；真正翻开卡牌、打开图鉴或连开结果时，由玩家浏览器通过 `<img src="...">` **直接向第三方公开图床拉取对应照片**，不消耗开发者服务器带宽。
3. **0 元部署**：整个项目就是静态文件，直接拖进 **Cloudflare Pages** 或 **GitHub Pages** 即可公网访问。

---

## 二、当前工程文件清单（已打包在本交接压缩包内）

| 路径 | 说明 |
| :--- | :--- |
| `index.html` | **当前可直接玩的完整单文件版**（3.5 MB，内置 1,256 种全动物界真实物种，已通过静态与无错校验，双击即可在浏览器打开，或直接拖进 Cloudflare Pages 部署） |
| `HANDOFF.md` | 本交接说明文档 |
| `data/species_route2_all.json` | 已清洗完成的 **1,256 种全动物界物种数据**（严格通过全球 IUCN 评估、含中名、拉丁学名、分类阶元、中文维基摘要、精确维基多语言词条数、iNaturalist 观测/分布数、图片 URL 及 753 种 AnAge 实测体重/寿命） |
| `data/anage_data.txt` | **AnAge Build 15** 权威动物生命史原始数据表（4,645 种动物实测体重、最长寿命、性成熟期等） |
| `scripts/fetch_all_animals_route2.py` | 在线拉取脚本（按类群从 iNaturalist + Wikipedia 增量抓取并校验全球 IUCN 状态） |
| `scripts/build_species_100b.py` | 一键构建脚本：读取 `src_100b/` 原版框架 + `data/species_route2_all.json`，注入生物适配器并输出完整单文件 `index.html` |
| `src_100b/` | 原版 `100bcards`（MIT 协议）干净前端源码（`index.html`, `game.js`, `mods.js`, `styles.css`, `mods.css`, `fonts.css`, `data-historical.js`），用于后续二次开发 |

---

## 三、已完成进度与数据规范

### 1. 前端改造进度（约 90%）
- **视觉与动效**：100% 保留原版 3D 撕包动画、卡片稀有度光效、翻卡动画、六维雷达图、连开多包、图鉴筛选与排序。
- **彻底去人类化渲染**：已完全禁用原版 Q 版像素小人（`portrait` / `trackPortrait` / `pxPaint`），单卡、图鉴列表、`mods.js` 连开结果三处均已接入真实动物照片与抽卡预加载。
- **卡牌排版对齐原版固定高度**：
  - 顶部 2 行：分类阶元（`纲 · 目 · 科`）+ 斜体拉丁学名；
  - 3 栏客观指标：`IUCN 保护级` / `地理分布区划` / `野生观测次数`；
  - 1 行精简「科普档案」（点击弹出完整中文维基百科摘要、AnAge 实测体重/寿命及维基词条外链）；
  - 底部 3 个一行真实分类与保护标签（`IUCN` / `目` / `科` / `属` / `维基语种`），点击弹窗展示出处。

### 2. 数据与科普规则（已定型）
- **稀有度 ↔ IUCN 全球官方等级一一对应**：
  - `N` = **LC（无危）** — 当前 842 种
  - `R` = **NT（近危）** — 当前 106 种
  - `SR` = **VU（易危）** — 当前 122 种
  - `SSR` = **EN（濒危）** — 当前 100 种
  - `UR` = **CR（极危）/ EW（野外灭绝）/ EX（已灭绝）** — 当前 86 种
- **全动物界六维最大公约数（100% 物种有真实数据，零缺失）**：
  1. **濒危**：IUCN 官方等级映射（LC 15 → CR 94 → EX 100）
  2. **分布**：iNaturalist `listed_taxa_count` 地理区划数对数换算
  3. **稀缺**：iNaturalist 全球野生观测次数反比对数换算
  4. **独特**：分类树同属物种数倒数（或占同属观测比例）
  5. **代表**：该物种观测数占所属科全球观测总数的真实比例
  6. **科普**：维基百科全球多语言词条版本总数对数换算

---

## 四、第三方数据源与图床清单（核心接手资料）

本项目依赖以下 **4 个免费、权威、公开的第三方数据源与图床**，无任何自建后端依赖：

| 服务 / 平台 | 用途 | 关键接口 / 地址 | 注意事项与限流策略 |
| :--- | :--- | :--- | :--- |
| **iNaturalist API & Open Data S3 图床** | 物种中名、分类树、全球 IUCN 状态、野生观测数、地理区划数、中文维基摘要、**野生实拍照片图床** | 接口：`https://api.inaturalist.org/v1/taxa/{id1,...,id30}?locale=zh-CN`<br>图床：`https://inaturalist-open-data.s3.amazonaws.com/photos/{photo_id}/medium.jpg`<br>离线开放数据集：`https://github.com/inaturalist/inaturalist-open-data` | 1. API 建议控制在 **≤ 60 次/分钟**（每次可批量查 30 个 ID）。<br>2. **务必校验 `conservation_statuses` 中 `place === null`** 才是全球 IUCN 等级，切勿把地区保护等级当全球等级。<br>3. 照片多为 `CC-BY` / `CC-BY-NC`，公开发布需保留 `attribution`（摄影师署名）与 `license_code`。 |
| **GBIF / IUCN 离线数据包** | 将物种库从 1,256 种扩展到 **1 万～数万种全动物**（突破在线 API 限流） | GBIF 下载：`https://www.gbif.org/occurrence/download`<br>IUCN 红色名录：`https://www.iucnredlist.org/resources/spatial-data-download`<br>Catalogue of Life：`https://www.catalogueoflife.org/data/download` | 扩展到上万种动物时，**不要在线慢慢爬**：直接下载 IUCN / iNaturalist Open Data 的离线 CSV/TSV，在本地用 Python 离线关联清洗，几分钟就能产出 2 万+ 物种表。 |
| **Wikipedia MediaWiki API** | 获取精确的全球多语言词条数（`科普` 维度）与中文词条补充摘要 | `https://en.wikipedia.org/w/api.php?action=query&format=json&redirects=1&prop=langlinks&lllimit=500&titles=...` | 每次最多查 15～20 个标题，必须循环读取 `continue.llcontinue` 分页参数，并加 `0.3s~0.5s` 延迟防止 `HTTP 429`。 |
| **AnAge (HAGR Build 15)** | 动物实测成年体重与最长寿命补充档案 | `https://genomics.senescence.info/species/dataset.zip`（本包已内置 `data/anage_data.txt`） | 覆盖 4,645 种动物（以脊椎动物为主），作为科普档案弹窗的实测加分项展示，不强制要求无脊椎动物具备。 |

---

## 五、下一步实操路线（从 1,256 种到全动物公网正式上线）

### 第 1 步：0 元上线当前版本（5 分钟）
1. 注册并登录 [Cloudflare Pages](https://pages.cloudflare.com/)（免费，无流量限制）。
2. 选择 **“直接上传（Direct Upload）”**，新建一个只放本包里 `index.html` 的文件夹并拖入上传。
3. 几秒钟后即可获得 `https://你的项目名.pages.dev` 公网网址，手机电脑直接玩。

### 第 2 步：前端剩余 10% 文案收尾
在 `scripts/build_species_100b.py` 中继续替换 `src_100b/game.js` 里的两处原版残留文本：
- **奖杯成就（`TROPHIES`）**：将原版人类主题成就（如“抽到百岁老人”“集齐五大洲”）改为生物科普成就（如“集齐 100 种鸟纲”“首次抽到极危 CR 物种”“集齐 5 个动物门类”）。
- **市场卡包说明与弹窗文案**：将剩余与人类历史相关的描述文案替换为生态保护主题。

### 第 3 步：离线扩库至 1 万～数万种全动物
1. 从 `inaturalist-open-data`（AWS Open Data Registry 公开桶 `s3://inaturalist-open-data`）下载 `taxa.csv.gz` 与 `photos.csv.gz`，在本地 Python 与 IUCN 全球清单离线合并，筛选全部带中文名 + 全球 IUCN 等级 + 公开照片的动物物种。
2. **拆分为独立 JSON（避免单 HTML 过大）**：当物种数超过 5,000 种时，不要把 JSON 内联进 `index.html`，改为生成独立的 `species-data.json`（开启 Cloudflare Pages 自动 Brotli 压缩后，2 万种物种仅约 2~3 MB），前端启动时通过 `fetch('./species-data.json')` 加载。

### 第 4 步：大流量图床防盗链与版权合规（仅在爆火/正式公开发布时需要）
- **版权合规**：在数据字段中保留 iNaturalist 返回的 `default_photo.attribution` 与 `license_code`，在卡牌「科普档案」弹窗底部展示摄影师署名；若涉及商业化变现，仅筛选 `cc0`、`cc-by`、`cc-by-sa` 授权照片（剔除 `cc-by-nc`）。
- **自有图床（可选）**：开通 **Cloudflare R2**（免费额度 10 GB 存储 + **出口流量永久免费**），写脚本将筛选后的动物缩略图（建议压缩为 WebP，单张约 20~35 KB，2 万张仅 ~600 MB，完全在免费额度内）转存到 R2，把代码里的图片域名前缀替换为你的 R2 公开域名，彻底告别第三方限流与防盗链风险。
