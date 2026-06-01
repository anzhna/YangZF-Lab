# YangZF Lab

Java 后端开发者个人技术门户，基于 Vue3、Vite、Vue Router 和 Naive UI 构建。网站用于展示项目、博客、技术栈，并作为后续 AI Agent、RAG 系统、Neo4j 项目、WebRTC 项目和在线 Demo 的统一入口。

## 技术栈

- Vue3 + Composition API
- Vite
- Vue Router
- Naive UI 深色主题
- 配置化项目数据
- 响应式布局

## 目录结构

```text
.
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src
    ├── App.vue
    ├── main.js
    ├── components
    │   ├── common
    │   │   ├── GlassCard.vue
    │   │   └── PageHeader.vue
    │   └── project
    │       └── ProjectCard.vue
    ├── config
    │   └── site.js
    ├── data
    │   └── projects.json
    ├── layouts
    │   ├── SiteFooter.vue
    │   ├── SiteNav.vue
    │   └── SiteShell.vue
    ├── router
    │   └── index.js
    ├── styles
    │   └── main.css
    └── views
        ├── AboutView.vue
        ├── BlogView.vue
        ├── HomeView.vue
        └── ProjectsView.vue
```

## 本地开发

```bash
npm install
npm run dev
```

默认开发地址通常为：

```text
http://localhost:5173
```

## 构建

```bash
npm run build
```

构建产物输出到 `dist`。

## 项目数据维护

项目页数据来自：

```text
src/data/projects.json
```

新增项目只需要追加 JSON：

```json
{
  "title": "项目名称",
  "desc": "项目简介",
  "tech": ["SpringBoot", "Redis", "MySQL"],
  "highlights": ["高并发", "分布式锁"],
  "github": "https://github.com/your-name/project",
  "demo": "https://demo.example.com"
}
```

## 站点配置

站点名称、GitHub、邮箱、技术栈和导航入口集中在：

```text
src/config/site.js
```

上线前建议更新：

- `github`
- `email`
- `techStack`
- `focusAreas`
- About 页中的学校和实习经历

## Vercel 部署

1. 将项目推送到 GitHub。
2. 登录 Vercel，选择 `Add New Project`。
3. 导入 GitHub 仓库。
4. Framework Preset 选择 `Vite`。
5. Build Command 使用：

```bash
npm run build
```

6. Output Directory 使用：

```text
dist
```

项目已包含 `vercel.json`，用于把 `/projects`、`/blog`、`/about` 等 Vue Router 前端路由统一回退到 `index.html`。

之后每次执行：

```bash
git push
```

Vercel 会自动拉取最新代码并重新部署。

## GitHub Pages 说明

当前配置优先适配 Vercel。如果后续需要部署到 GitHub Pages，建议根据仓库名在 `vite.config.js` 中补充 `base` 配置，并添加 GitHub Actions 自动构建流程。
