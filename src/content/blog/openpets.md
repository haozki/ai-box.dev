---
category: "桌面宠物"
title: "OpenPets：与 AI 编程 Agent 状态联动的桌面伴侣平台"
name: "OpenPets"
description: "本地优先的桌面动画宠物平台，通过 MCP 与 Claude Code、OpenCode 等联动，随 Agent 思考/编辑/测试/出错实时反应，气泡均为本地安全文案。"
pubDate: 2027-01-02T02:45:00+08:00
author: "AIBOX"
draft: false
tags: ["桌面宠物", "AI", "MCP", "Agent", "开源"]
icon: "/icons/openpets.png"
---

前面几只桌宠陪你敲键盘，OpenPets 陪的则是「AI 干活」。它把桌面动画宠物通过 MCP 接到 Claude Code、OpenCode 等编程 Agent 上：Agent 思考、改代码、跑测试、成功或报错时，宠物实时做出反应，让漫长的等待多一点陪伴感。

## 什么是 OpenPets？

OpenPets 是 [OpenPetsHQ/openpets](https://github.com/OpenPetsHQ/openpets)（官网 openpets.dev，约 1.2K Star，MIT，Electron + TypeScript）的本地优先桌面伴侣平台。它提供常驻桌面的动画宠物，内置宠物画廊与插件 SDK，可独立运行；更核心的是通过 MCP 与 Claude Code、OpenCode、Pi 等 AI 编程 Agent 联动，在 Agent 的 thinking / editing / testing / waiting / success / error 状态下做出陪伴式动画与简短气泡。关键设计是**隐私安全**：钩子气泡全部来自本地静态安全文案池，结构上绝不上传代码、日志、URL、路径或密钥。

### 核心优势

1. **Agent 状态联动**：随编码 Agent 的工作阶段实时反应，等待不枯燥
2. **本地优先、可独立运行**：不接 Agent 也能当普通桌面宠物
3. **隐私安全设计**：气泡为本地静态文案，结构上不泄露代码与密钥
4. **宠物画廊 + 插件 SDK + MCP 开放**：支持 Pi、Claude Code、OpenCode 及任意 MCP 客户端

### 市场定位

桌面宠物对比：

- **联动 AI 编程 Agent**：OpenPets
- **键鼠输入同步陪伴**：[bongocat](/project/bongocat/)、[clack-clack](/project/clack-clack/)、[kurocat](/project/kurocat/)、[keycat](/project/keycat/)

OpenPets 把桌宠的场景从「打字装饰」扩展到「AI 协作氛围」，是这一波 Agent 桌宠的代表。

## 快速上手

### 安装

从 Releases 下载桌面客户端（macOS / Windows / Linux），并安装 CLI 连接 Agent：

```bash
npm install -g @open-pets/cli
npx @open-pets/cli configure --agent claude --pet
```

### 基本使用

启动 OpenPets 后选一只宠物，在 Control Center 启用官方插件；连接 Claude Code / OpenCode 后，宠物会随 Agent 的思考、编辑、测试、等待、成功、出错状态播放动画与安全气泡。

## 使用建议

- **长任务时开着**：跑测试或等待构建时，宠物的状态反馈能让进度更可感知
- **放心用于私有仓库**：气泡为本地静态文案，不上传代码与路径
- **也能纯当桌宠**：不装 CLI、不连 Agent 照样能用

## 注意事项

- 仓库现规范名为 `OpenPetsHQ/openpets`，早期路径 `alvinunreal/openpets` 已重定向
- 由 Boring Dystopia Development 维护，基于 Electron + TypeScript
- skills.sh 安装量约 292（collect.py 实测口径）

## 总结

OpenPets 把桌面宠物接进了 AI 编程工作流，用本地安全文案守住隐私底线，又让 Agent 的运行状态变得可见、有温度。对天天和编码 Agent 打交道的开发者，它是既好玩又让人安心的一款伴侣。

---

*本文最后更新于 2027 年 1 月 2 日*
