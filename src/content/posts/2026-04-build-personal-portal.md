---
title: 从 0 到 1 搭建个人门户:Vue3 + Vite + Naive UI
date: 2026-04-20
tag: 前端
excerpt: 记录个人网站从设计到部署的完整流程,分享极简风格的设计决策与组件封装。
---

## 一、技术选型

| 维度 | 选型 | 理由 |
|---|---|---|
| 框架 | Vue 3 | Composition API 简洁 |
| 构建 | Vite | HMR 极快 |
| UI | Naive UI | 类型友好,主题灵活 |
| 部署 | Vercel | 一键部署,自动 HTTPS |

## 二、设计原则

参考 Linear / Vercel / GitHub,坚持:

1. **极简**:5 色系统,9 级字号,8px 间距
2. **配置驱动**:个人信息抽离到 `src/config/`
3. **可扩展**:为后续 Markdown 博客留接口

## 三、目录结构

```
src/
├── config/       # 个人信息(一处修改,全站生效)
├── components/   # 通用组件
├── views/        # 页面
├── layouts/      # 布局
└── styles/       # Design System 令牌
```

## 四、踩坑记录

### 4.1 Naive UI 的 n-button tag 跳转不可靠

```html
<!-- ❌ 不可靠 -->
<n-button tag="a" :href="url">GitHub</n-button>

<!-- ✅ 改用 click 事件 -->
<n-button @click="openUrl">GitHub</n-button>
```

### 4.2 Hero 区 100vh 撑不起内容

改用内容自适应 + padding,避免移动端溢出。

## 五、总结

个人网站的核心不是炫技,而是**长期可维护**。配置化 + Markdown 接入,让内容更新脱离代码改动。
