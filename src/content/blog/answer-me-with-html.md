---
category: "Skills&MCP"
title: "Answer Me With HTML：让 AI 把复杂回答渲染成一页图文 HTML"
name: "Answer Me With HTML"
description: "模型只写 Markdown 草稿，由自带 CLI 套模板生成带图表的一页离线 HTML，省下大量输出 token，替代满屏终端文字。"
pubDate: 2027-01-01T19:11:45+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Skills", "HTML", "可视化"]
icon: "/icons/answer-me-with-html.png"
---

问 AI 一个稍复杂的问题——TCP 三次握手、微服务调用链、两个方案的对比——往往得到满满一屏纯文本，图表全靠 ASCII 硬画，读起来费劲，还特别耗输出 token。Answer Me With HTML 换了个思路：让模型只写一份简短的 Markdown 草稿，排版和 SVG 图表交给本地 CLI 套模板生成，又快又省。

## 什么是 Answer Me With HTML？

Answer Me With HTML 是 QingYunA 开源的 Agent Skill（MIT 许可，约 2.8K Star，官网 answer-me-with-html.com）。它把「回答」拆成两步：模型负责写约 1/8 长度的 Markdown 草稿，技能自带的渲染 CLI 在约 50 毫秒内套用模板，产出带时序图、对比表、时间线或模块调用图的单页 HTML，输出到 `~/.answer-me-with-html/pages/`。兼容 Claude Code、Codex、Cursor、OpenCode 等 70+ 种 Agent。

### 核心优势

1. **大幅省 token**：SVG、CSS 与 HTML 标签由 CLI 生成，模型只写草稿，约省六到七成输出
2. **渲染极快**：约 50ms 出页面，几乎不打断对话节奏
3. **内置多种版式**：时序图、对比表、时间线、模块调用图等，适合解释型问题
4. **单文件离线可读**：产物是可直接双击打开的一页 HTML，便于留存与分享
5. **兼容面广**：只要 Agent 能调用技能与本地命令即可，前置仅需 Node.js ≥ 20

### 市场定位

「让 AI 产出可视化页面」有几个相近方向：

- **轻量解释型**：如本项，专注把一次回答变成一页图文 HTML，主打省 token 与速度
- **完整应用构建型**：如 [web-artifacts-builder](/project/web-artifacts-builder/)，用 React + Tailwind 构建多组件交互应用，能力更强也更重
- **配图排版型**：如 [screenshot-infographic-skill](/project/screenshot-infographic-skill/)，面向社交媒体成套教程图

只想把一次讲解讲清楚，Answer Me With HTML 更轻更快；要做可交互的复杂页面，则交给 web-artifacts-builder。

## 快速上手

### 安装

```bash
npx skills add QingYunA/answer-me-with-html
```

前置条件为 Node.js ≥ 20；也可通过 Claude Code 插件市场安装：

```text
/plugin marketplace add QingYunA/answer-me-with-html
```

### 提问即生成

安装后照常提问，无需改写法：

```text
解释 TCP 三次握手，画一张时序图
```

Agent 会先写 Markdown 草稿，再调用技能 CLI 渲染成一页 HTML，路径落在 `~/.answer-me-with-html/pages/`，用浏览器打开即可阅读。

## 使用建议

- **用于解释与对比类问题**：时序、流程、方案对比最能发挥版式优势，简单一句话问答没必要生成页面
- **配合系统提示**：若希望每次复杂回答都自动出页，可在项目规则里约定「涉及流程/对比时调用该技能」
- **归档产物**：页面是独立 HTML，适合按主题存进个人知识库长期翻阅

## 注意事项

- 渲染依赖本机 Node.js，且 Agent 需被允许执行本地命令
- 输出是静态展示页，不是可交互应用；需要复杂交互请用 web-artifacts-builder
- 生成内容仍来自模型草稿，涉及技术细节建议核对图表中的术语与顺序

## 总结

Answer Me With HTML 用「模型写草稿、CLI 套模板」的分工，把复杂回答变成一页美观、可离线阅读的图文 HTML，同时显著节省 token。对于经常让 AI 讲解原理与对比方案的读者，它是很实用的展示升级。

---

*本文最后更新于 2027 年 1 月 1 日*
