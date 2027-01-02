---
category: "前端框架"
title: "HTML5 Boilerplate：十几年打磨的前端起点模板"
name: "HTML5 Boilerplate"
description: "57K Star 的生产级前端起始模板，内置规范化 CSS、打印样式、占位 Open Graph 与 Webpack 脚本，不绑定框架、按需可删，十余年两百多位贡献者打磨。"
pubDate: 2027-01-01T22:38:56+08:00
author: "AIBOX"
draft: false
tags: ["前端模板", "Web", "HTML5", "开源"]
icon: "/icons/html5-boilerplate.png"
---

新项目开工时，重置样式、meta 标签、打印样式这些「地基活」每次都要重做一遍。HTML5 Boilerplate 就是把这些地基沉淀成了模板：十几年迭代、两百多位贡献者打磨，开箱即用又「易删除」，不绑定任何框架。

## 什么是 HTML5 Boilerplate？

HTML5 Boilerplate 是 h5bp 组织维护的前端起始模板（约 57.6K Star，MIT，官网 html5boilerplate.com）。它为快速、健壮、可适配的网站提供合理默认配置：规范化 CSS、打印样式、占位 Open Graph 元信息、媒体查询与 Webpack 构建脚本，不含强绑定的开发框架，强调渐进增强与可按需删除，适合作为任意架构的项目起点。

### 核心优势

1. **十几年沉淀的默认值**：浏览器兼容、性能与安全的最佳实践已内嵌
2. **「易删除」哲学**：所有内容可按需拆掉，不留强制约束
3. **零框架绑定**：可自由搭配 React/Vue 或纯静态架构
4. **细节完整**：打印样式、Open Graph 占位、404 页等容易遗漏项都有

### 市场定位

项目起点方案对比：

- **纯静态骨架**：HTML5 Boilerplate，最通用的起点模板
- **内容站点框架**：[Astro](/project/astro/)，需要组件化与 MDX 时更合适
- **UI 组件库起步**：[Bootstrap](/project/bootstrap/)，直接带组件与栅格
- **特性检测搭档**：常与 [Modernizr](/project/modernizr/) 配合做渐进增强

不赶框架潮流、只要一个可靠起点时，它依然是最稳的选择。

## 快速上手

### 生成项目

```bash
npx create-html5-boilerplate new-site
cd new-site
npm install
npm run start
```

得到结构完整、开箱可用的站点骨架并启动本地开发服务器，按需删除不需要的部分即可开工。

## 使用建议

- **当骨架而非成品**：保留 reset、meta 与构建脚本，删掉用不上的示例内容
- **渐进增强思路沿用**：需要兼容旧浏览器时搭配特性检测库
- **关注 /dist 目录**：仓库是模板「产地」，实际取用的是 dist 产物（npm 包同名）

## 注意事项

- 它提供的是起点模板而非框架，组件、路由等能力需自行引入
- Webpack 配置较基础，复杂工程可能仍要替换构建方案
- 部分默认项（如 Google Analytics 占位）用不到记得删除
- MIT 许可，商用无障碍

## 总结

HTML5 Boilerplate 把「项目第一天的所有杂事」提前做完并持续维护了十几年。它不时髦，但作为任何前端项目的地基，依然省心可靠。

---

*本文最后更新于 2027 年 1 月 1 日*
