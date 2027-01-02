---
category: "前端框架"
title: "Highlight.js：190+ 语言的零依赖语法高亮库"
name: "Highlight.js"
description: "零依赖的 JavaScript 语法高亮库，自动识别 190+ 种语言并着色，内置多种主题，浏览器与 Node 端通用，可按需构建减小体积。"
pubDate: 2027-01-01T22:38:39+08:00
author: "AIBOX"
draft: false
tags: ["代码高亮", "JavaScript", "文档站", "开源"]
icon: "/icons/highlightjs.png"
---

技术博客、文档站都绕不开一件事：让代码块好看。Highlight.js 是这个领域的经典之选——零依赖、自动识别语言、内置多套主题，页面里一行初始化就能让所有 `<pre><code>` 上色。

## 什么是 Highlight.js？

Highlight.js 是 highlightjs 组织维护的语法高亮库（约 25K Star，BSD-3-Clause，官网 highlightjs.org）。它内置对 190 余种语言的支持并能自动检测语言，零运行时依赖；既可在浏览器端引入后自动高亮 `<pre><code>`，也可在 Node 端按需构建只含所需语言的轻量包，提供 CDN 版本与 Node API，适合文档站、博客、技术教程与代码示例展示。

### 核心优势

1. **语言自动检测**：190+ 语言无需逐个标注
2. **零依赖**：纯前端库，集成几乎无成本
3. **可按需构建**：只打包所需语言，显著减小体积
4. **双端通用**：浏览器 CDN 一行引入，Node 端也有 API

### 市场定位

代码高亮方案对比：

- **自动检测、语言最全**：Highlight.js，通用文档站首选
- **正则驱动、主题多**：Prism.js，插件生态丰富
- **Shiki**：基于 VS Code 语法定义，色彩最精确但偏构建侧
- **中文排版搭配**：代码高亮常与 [typo.css](/project/typo-css/) 一并使用

追求「引入即用 + 什么代码都认识」，Highlight.js 的平衡点最好。

## 快速上手

### 安装

```bash
npm install highlight.js
```

### 一行高亮全页

```js
import hljs from 'highlight.js';
import 'highlight.js/styles/github.css';

hljs.highlightAll();
```

页面中 `<pre><code>` 内的代码按检测到的语言着色，并套用所选主题样式。

## 使用建议

- **限定语言集合**：用 `registerLanguage` 或自定义构建只带常用语言，体积可控
- **明确语言更稳**：自动检测偶尔误判，短代码块建议显式标 `class="language-xx"`
- **主题随站点风格选**：官方多套主题 CSS 可直接换，或以变量微调

## 注意事项

- 许可为 BSD-3-Clause，商用无障碍
- 自动检测在片段极短时准确率下降，关键内容显式标注语言
- 浏览器全量包体积可观，生产环境务必按需构建或用 CDN 细分包
- 服务端渲染场景可走 Node API 预渲染，避免客户端闪烁

## 总结

Highlight.js 用零依赖、自动检测与按需构建，把「让代码块好看」变成一行初始化的事。文档站与博客的默认之选，配合中文排版优化库使用体验更完整。

---

*本文最后更新于 2027 年 1 月 1 日*
