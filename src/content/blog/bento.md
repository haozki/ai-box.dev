---
category: "办公"
title: "Bento：把演示文稿、编辑器与放映器塞进同一个 HTML 文件"
name: "Bento"
description: "单文件 HTML 办公套件，一个约 560KB 的 .bento.html 同时装下文稿、字体、图片、动画与编辑器，浏览器打开即编辑放映，数据是明文 JSON 可被 Agent 直接改写。"
pubDate: 2027-01-02T00:20:00+08:00
author: "AIBOX"
draft: false
tags: ["办公", "HTML", "演示文稿", "本地优先", "开源"]
icon: "/icons/bento.png"
---

发一份演示文稿给同事，对方得先装软件、再处理版本兼容；用在线文档，又担心内容和账号都留在别人的服务器上。Bento 想让文档回到「一个能自己打开的文件」：双击 `.bento.html`，浏览器里就能编辑、放映、转发，断网也能用。

## 什么是 Bento？

Bento 是 nyblnet 开源的「单文件办公套件」（约 5.1K Star，MIT，官网 bento.page）。第一件产品 `bento/slides` 是 PowerPoint 替代品：单个约 560KB 的 `.bento.html` 里同时装下文稿、字体、图片、图表、动画与完整编辑器，任何浏览器打开即可编辑、放映与转发。文档数据是文件顶部一段明文 JSON（`#bento-doc`），有文件系统权限的 Agent 可以直接改写，任意聊天机器人都能做 JSON 往返。它还提供 Morph 放映（共享 id 的元素跨页自动补间）、端到端加密协作（AES-GCM）与自带图表引擎。

### 核心优势

1. **单文件分发**：文稿、资源与编辑器同在一个 HTML 内，收件人零安装即可查看编辑
2. **数据即明文 JSON**：`#bento-doc` 可被 Agent 直接编辑，也能做机器往返处理
3. **Morph 放映**：共享 id 的元素跨页自动补间位置、大小与颜色
4. **离线可用 + 加密协作**：本地可跑；协作走端到端加密，中继只存密文

### 市场定位

办公文档方案对比：

- **单文件 HTML、可再编辑**：Bento，文档自带编辑器与协作层
- **本地原生 Office 格式**：[GenOffice](/project/genoffice/)，读写真实 `.pptx`/`.docx` 文件
- **命令行面向 Agent 读写**：[OfficeCLI](/project/officecli/)，结构化 JSON 操作既有 Office 文件
- **一次性成品页面**：[HTML Anything](/project/html-anything/)，生成发布用页面而非可编辑文档

想把演示文稿做成「发出去就能改」的自包含文件，Bento 的单文件路线独树一帜。

## 快速上手

### 获取文件

直接打开 bento.page/slides 在线用，或从 Releases 下载单个 `Bento_Slides.bento.html`（约 560KB，无账号、无安装器）。也可源码构建：

```bash
cd slides
npm install
npm run build:single   # 产出 dist-single/Bento_Slides.bento.html
```

### 编辑与 Agent 协作

浏览器打开 `.bento.html` 就是编辑器，改完保存时文件会重写自己的 JSON 数据块。交给 Agent 时让它直接改 `#bento-doc` 里的 JSON；Claude Code 用户可装 `bento-slides` 技能，或用 `/plugin marketplace add nyblnet/bento` 加载。

## 使用建议

- **把 `.bento.html` 当作可执行文档**：发出去的不是导出成品，而是对方还能继续改的源文件
- **Morph 放映先在桌面端排好版**：移动端偏查看与放映，编辑以桌面为主
- **Agent 改写走明文 JSON**：改动前先备份原文件，JSON 结构变动一目了然

## 注意事项

- 单文件约 560KB 起步，资源多时会增大；超大图片建议压缩后嵌入
- 协作的撤销按快照回滚，可能覆盖协作者对同一属性的并发修改
- 手机端以查看与放映为主，不适合作为主要编辑设备
- 路线图上还有 spaces（笔记）、dash（表格）、vault 等独立 `.bento.html` 产品

## 总结

Bento 用「单文件 HTML」重新思考了办公文档的形态：文件即应用、数据即 JSON、浏览器即运行环境。对需要离线可用、可转发的演示场景，以及想让 Agent 直接改文稿的工作流，这是很新鲜也很实用的一条路。

---

*本文最后更新于 2027 年 1 月 2 日*
