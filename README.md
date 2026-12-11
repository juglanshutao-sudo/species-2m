# 《两百万分之一 · 地球全动物科普抽卡》

> **纯前端、零后端、100% 客观真实**的全动物界生物科普抽卡网页应用。  
> 稀有度严格对应 **IUCN 红色名录全球官方等级**（`N` 无危 LC / `R` 近危 NT / `SR` 易危 VU / `SSR` 濒危 EN / `UR` 极危 CR+EW+EX），所有数据与照片均溯源至公开权威数据库。

---

## 核心特性

- **1,256 种真实物种全门类覆盖**：涵盖哺乳纲、鸟纲、爬行纲、两栖纲、辐鳍鱼纲、软骨鱼纲、昆虫纲、蛛形纲、软体动物、甲壳动物、珊瑚海葵、棘皮动物等。
- **双层毛玻璃自适应动物写真框 + 高清 Lightbox**：参考 `ani.linxy.dev` 卡片质感，完整呈现不同画幅野生实拍照片，支持点击 `↗` 放大查看原图与百科外链。
- **全动物界六维最大公约数雷达图**：濒危、分布、稀缺、独特、代表、科普六个维度 100% 有真实数据支撑，点击任意维度即可查看原始指标与换算公式；含 753 种 AnAge 实测体重/寿命补充档案。
- **图鉴「按类群」完成度视图与生物多样性奖杯**：支持中名/拉丁学名/纲目科/IUCN 搜索、多维排序、9 大生态类群收集进度与未收录剪影、纯生物科普奖杯成就体系及昼夜双主题切换。
- **纯静态双通道部署**：独立拆分 `species-data.json`，开箱即用支持 **GitHub Pages** 自动部署与 **Cloudflare Pages** 托管。

---

## 快速开始

```bash
# 1. 构建模块化静态站点到 dist/
python scripts/build_species_100b.py

# 2. 本地启动预览服务器
python -m http.server 18765 -d dist
```

详细部署步骤请参阅 [DEPLOY.md](./DEPLOY.md)，项目背景与数据规范请参阅 [HANDOFF.md](./HANDOFF.md)。

## 开源致谢与数据源

- 前端基础框架改造自 MIT 开源项目 [100bcards](https://github.com/100bcards)
- 物种分类、地理分布、野生观测与实拍照片：[iNaturalist API & Open Data](https://www.inaturalist.org/)
- 全球保护等级评估：[IUCN Red List](https://www.iucnredlist.org/)
- 多语言词条与科普摘要：[Wikipedia MediaWiki API](https://www.wikipedia.org/)
- 实测体重与寿命记录：[AnAge (HAGR Build 15)](https://genomics.senescence.info/species/)
