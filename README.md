# Laws (Personal Study) · Astro

一个 **zh/en 双语** 的“law 条目库”私有学习站点骨架（Astro 6 + Content Collections）。

> 备注（重要）：如果你的来源内容是 **CC BY-NC-ND 4.0**，通常允许你“制作翻译/改编”，但 **不允许公开分享译文**。本项目按“个人学习、私有使用”来设计；如需公开发布，请先获取权利人授权或更换可发布译文的许可内容来源。

## 快速开始

```bash
npm install
npm run dev
```

打开：
- `/en/` 英文
- `/zh/` 中文

## 部署

### GitHub Pages（项目页）

仓库：`https://github.com/hu-qi/lawsofsoftwareengineering`

部署后地址：
`https://hu-qi.github.io/lawsofsoftwareengineering/`

已内置 GitHub Actions 工作流：`.github/workflows/deploy-pages.yml`

你需要在仓库设置里打开 Pages：
1. Repo → **Settings** → **Pages**
2. Build and deployment → **Source** 选择 **GitHub Actions**
3. 之后每次 push `main` 会自动部署

> 说明：Astro 的 `base` 会在 GitHub Actions 环境下自动设置为 `/lawsofsoftwareengineering`（见 `astro.config.mjs`），以适配项目页路径。

### Vercel

1. Vercel 新建项目，选择该仓库
2. Framework 选 **Astro**
3. Build Command: `npm run build`
4. Output Directory: `dist`

Vercel 环境下不会设置 `base`，站点默认跑在根路径 `/`。

## 添加/维护内容

每条 law 用一个稳定 `id`，并在同一个目录下维护中英文两份文件：

```text
src/content/laws/<id>/
  en.md
  zh.md
```

两份文件的 frontmatter 必须包含相同的 `id`，并分别设置 `lang: en` / `lang: zh`。

### 译文“过期”提示

- `sourceUpdatedAt`: 原文更新时间（en/zh 都填）
- `translatedFromSourceUpdatedAt`: 译文基于的原文版本时间（仅 zh 需要）

当 `translatedFromSourceUpdatedAt < sourceUpdatedAt` 时，会在列表与详情页提示“译文可能已过期”。

## 路由

- `/` 语言选择页
- `/:lang/` 列表页（含 Level / Category 筛选）
- `/:lang/laws/:id/` 详情页
