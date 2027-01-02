---
category: "办公"
title: "Univer：在自有产品里内嵌表格、文档与幻灯片的开源 Office SDK"
name: "Univer"
description: "TypeScript 编写的开源 Office 文档 SDK，表格、文档、幻灯片、画板与 PDF 共用同一运行时，浏览器与 Node 同跑，被官方称作「AI Agent 的 Office Harness」。"
pubDate: 2027-01-02T00:25:00+08:00
author: "AIBOX"
draft: false
tags: ["办公", "SDK", "TypeScript", "开源"]
icon: "/icons/univer.png"
---

很多产品都想内置一块类似 Excel 或腾讯文档的编辑区：在线表格、报表编辑器、文档协作。自己写公式引擎和 Canvas 渲染几乎是不可能的任务，Univer 把这件事做成了可嵌入的开源 SDK——而且不止表格，文档、幻灯片、画板都共用一套运行时。

## 什么是 Univer？

Univer 是 dream-num（势象科技）开源（Apache-2.0 OSS 部分，约 22.5K Star，官网 univer.ai）的 Office 文档 SDK，用于在自有产品里内嵌生产力体验。电子表格、文档、幻灯片、数据库表（Bases）、画板与 PDF 共用同一套存储与计算运行时，内容可跨形态自由组合与嵌入；插件化架构 + Canvas 渲染 + 公式引擎 + Facade API，浏览器与 Node.js 同跑；提供预设模式快速起步与插件模式按需组合。官方称其为「AI Agent 的 Office Harness」——让 Agent 直接在结构化办公文档上工作，另有 AI SDK 文档与开源衍生项目 Univer Workspace。

### 核心优势

1. **一套运行时打通六种形态**：表格、文档、幻灯片、Bases、画板、PDF 可跨形态组合嵌入
2. **同构运行**：浏览器与 Node.js 同跑，前端展示与服务端计算一致
3. **插件化 + Canvas 渲染**：包体按需控制，公式引擎与渲染层无需自研
4. **为 Agent 设计**：AI SDK 文档适配 Agent 场景

### 市场定位

办公文档技术方案对比：

- **开发者内嵌 SDK**：Univer，在自有产品里造表格/文档编辑器
- **成品命令行后端**：[OfficeCLI](/project/officecli/)，给 Agent 读写 office 文件
- **桌面办公套件**：[GenOffice](/project/genoffice/)，终端用户直接用的应用
- **AI 生成演示文稿**：[presenton](/project/presenton/)、[ppt-master](/project/ppt-master/)，内容生成而非编辑内核

需要「自己产品的表格编辑能力」，Univer 是开源圈少有的完整选项。

## 快速上手

### 安装

```bash
npm install @univerjs/*
```

按官方安装文档引入 `@univerjs/*` 系列包并用 `createUniver` 创建实例；同一系列包须保持在同一条 Univer 发布线的同一版本上。

### 两种模式

- **预设模式**：快速起步，开箱获得完整编辑器
- **插件模式**：按需组合插件，控制包体或做深度集成

## 使用建议

- **版本对齐**：所有 `@univerjs/*` 包必须同版本，升版整批升
- **从预设模式起步**：先跑通再逐步拆插件定制
- **Node 侧做重计算**：公式与结构可在服务端跑，前端只负责交互

## 注意事项

- **官网与文档站不同**：仓库 homepage 是 docs.univer.ai（文档），官网为 univer.ai
- OSS 按 Apache-2.0 授权，Univer Pro 为可选商业产品，开源部分不需要 Pro
- 集成深度较高，需要扎实的 TypeScript / 前端工程能力
- 公式、渲染等行为与 Microsoft Office 存在细节差异，需实测验收

## 总结

Univer 把「做一款在线 Office」拆成了可嵌入的积木，用统一运行时解决了多形态文档协作的技术门槛。对要自研表格/文档编辑能力的产品团队，这是目前开源阵营里最值得评估的 SDK。

---

*本文最后更新于 2027 年 1 月 2 日*
