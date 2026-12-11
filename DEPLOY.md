# 《两百万分之一》双通道部署指南

本项目为**纯静态前端 + 第三方公开图床外链**架构，无需自建后端或购买服务器，支持 **GitHub Pages** 与 **Cloudflare Pages** 双通道零成本公网部署。

---

## 本地构建

在项目根目录执行：

```bash
python scripts/build_species_100b.py
```

构建脚本会读取 `src_100b/` 与 `data/species_route2_all.json`，自动注入生物适配器、生态卡包、生物多样性奖杯与 UI 增强，并将可部署的完整静态站点输出至 `dist/` 目录（数据已拆分为独立 `dist/species-data.json`）。

如需额外生成可离线传阅的单文件版 `index.html`，可运行：

```bash
python scripts/build_species_100b.py --single-file
```

本地预览（因使用 `fetch('./species-data.json')`，请通过静态 HTTP 服务打开而非直接双击 `file://`）：

```bash
python -m http.server 8765 -d dist
# 浏览器访问 http://127.0.0.1:8765/
```

---

## 通道一：GitHub Pages（已配置自动部署）

仓库内置 `.github/workflows/deploy-pages.yml`：
1. 每次推送到 `main` 分支或手动触发 `workflow_dispatch`，GitHub Actions 会自动执行 `python3 scripts/build_species_100b.py`。
2. 构建产物 `dist/` 会自动发布到 GitHub Pages。
3. 公网地址：`https://juglanshutao-sudo.github.io/species-2m/`

---

## 通道二：Cloudflare Pages（绑定 `pages.dev` 与国内加速可选）

### 方式 A：在 Cloudflare Dashboard 绑定 GitHub 仓库（推荐，自动随 git push 更新）
1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**。
2. 选择本 GitHub 仓库（`species-2m`）。
3. 填写构建配置：
   - **Production branch**：`main`
   - **Build command**：`python3 scripts/build_species_100b.py`
   - **Build output directory**：`dist`
4. 点击 **Save and Deploy**，数秒后即可获得 `https://species-2m.pages.dev`（或自定义域名）。

### 方式 B：本地 Wrangler CLI 一键推送
仓库已内置 `wrangler.toml` 与 `dist/_headers`（含资源缓存策略与 `Referrer-Policy: no-referrer`）：

```bash
python scripts/build_species_100b.py
npx wrangler login
npx wrangler pages deploy dist --project-name=species-2m
```
