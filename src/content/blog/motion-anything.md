---
category: "创作"
title: "motion-anything：一句话生成动效页面，还能在页面上逐个组件改动画"
name: "motion-anything"
description: "本地优先、对话式的动效引擎，由编码 Agent 产出动效页面或视频，内置 403 套动效配方，支持在运行页面上按组件微调并导出多种格式。"
pubDate: 2027-01-01T22:00:48+08:00
author: "AIBOX"
draft: false
tags: ["动效", "AI Agent", "Web", "视频创作", "开源"]
icon: "/icons/motion-anything.png"
---

给网页加动效，通常要么写 CSS/React 动画代码，要么翻动效库找现成效果再调参数。motion-anything 把这件事做成「对话 + 所见即所得」：用一句话描述想要的感觉，本机编码 Agent 生成动效页面，然后直接在运行中的页面上按组件改动画，不用碰代码。

## 什么是 motion-anything？

motion-anything 是 nexu-io（Open Design 家族）开源的本地优先动效引擎（约 797 Star，Apache-2.0）。它 chat-native：用一句话描述动效，由 8 个可选编码 Agent（Claude Code、Codex、Cursor、OpenCode、Grok Build、Hermes、Gemini、Open Design Cloud）或 BYOK 产出动效页面或发布视频，并可在运行页面上按组件逐个调整。内置 4 种触发器、13 个动效动词、弹簧缓动与关键帧编辑器，配 403 套动效配方（其中 35 套零依赖移植，两个 `<script>` 标签即可跑），可导出 JSON、CSS、React、Lottie、MP4、GIF，零 npm 依赖、无水印、无按次渲染费。

### 核心优势

1. **对话式生成 + 组件级微调**：先一句话出效果，再在运行页面上逐组件改
2. **403 套动效配方**：覆盖面广，含零依赖移植版，嵌入任意页面方便
3. **多格式导出**：JSON / CSS / React / Lottie / MP4 / GIF 按需取用
4. **接入 Open Design 生态**：共享品牌包、HyperFrames 模板、图标与便携技能

### 市场定位

动效与动画工具对比：

- **无代码、对话式、本地动效层**：motion-anything，适合快速给页面加动效并微调
- **代码驱动矢量动画库**：[Motion Canvas](/project/motion-canvas/)，用 TypeScript 精确编排信息动画
- **React 视频框架**：[Remotion](/project/remotion/)，面向成片而非网页动效
- **同门 HTML 页面/视频**：[HTML Anything](/project/html-anything/)、[html-video](/project/html-video/)

想给网页或原型快速加「有感觉」的动效且不想写代码，motion-anything 比传统动效库更轻快。

## 快速上手

### 本地启动

```bash
git clone https://github.com/nexu-io/motion-anything.git
node cli/bin/motion.js serve 4399
# 打开 http://localhost:4399
```

### 生成与微调

1. 首页输入一句话描述动效，选设计系统与动效档位（Subtle → Cinematic）
2. 产出动画页面后，直接在运行页面上按组件改触发方式、动词与缓动
3. 导出 JSON / CSS / React / Lottie，或渲染成 MP4、GIF

## 使用建议

- **先选品牌包定调**：59 套 `DESIGN.md` 品牌包能让动效风格与页面一致
- **导出零依赖配方嵌入现有项目**：35 套无依赖移植只需两个 `<script>` 标签
- **把配方导出为 SKILL.md 复用**：230 个便携技能可交给其他 Agent 继续用

## 注意事项

- 属早期项目：仅 v0.1.0 一个 Release，最后推送为 2026-07-07，更新节奏偏慢
- 无独立官网，家族入口为 `nexu-io/open-design`
- 需要本机登录其支持的编码 Agent，否则无法对话生成
- 与 [Motion Canvas](/project/motion-canvas/) 方向相近但形态不同：一个是无代码动效层，一个是代码动画库

## 总结

motion-anything 用「对话生成 + 运行页面微调」把动效制作门槛压得很低，403 套配方与多格式导出又保证了实用性。对想快速给页面加质感动效的创作者，它是个轻巧的本地选择。

---

*本文最后更新于 2027 年 1 月 1 日*
