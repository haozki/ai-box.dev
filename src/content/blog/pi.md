---
category: "Agent"
title: "Pi：可自行扩展改造的极简终端 AI 编程 Agent harness，内置统一 LLM API 与工具运行时"
name: "Pi"
description: "全面解析 Pi 的极简四工具设计、树形会话与四层扩展体系，帮助开发者按需定义自己的 Agent 工作流。"
pubDate: 2027-01-01T18:22:59+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Agent", "编程", "CLI", "终端"]
icon: "/icons/pi.png"
---

有些 Agent 一装就是一整套既定流程，想改一点得绕开重重封装。Pi 走的是相反的路：默认只给模型 `read`、`write`、`edit`、`bash` 四个工具、系统提示不到 1000 token，把其余能力交给扩展、技能、提示模板与主题四层来补，让你从一块干净的地基开始，自己定义 Agent 该长什么样。

## 什么是 Pi？

Pi 是 Earendil Inc.（earendil-works，原作者 Mario Zechner）开源的终端 AI 编程 Agent harness（MIT，约 103.8K Star），包含编码 Agent CLI、工具调用 runtime、统一多厂商 LLM API 与终端 UI 库。它默认只提供 `read`、`write`、`edit`、`bash` 四个工具、系统提示不足 1000 token，其余能力由 extensions、skills、prompt templates、themes 四层扩展补齐，适合想自行定义 Agent 工作流或接入自托管模型的开发者。

### 核心优势

1. **极简默认**：四个基础工具 + 不足 1000 token 的系统提示，干净可控
2. **四种运行模式**：交互式 TUI、`pi -p "query"` 的 print/JSON、基于 stdin/stdout 的 RPC、供 Node 应用集成的 SDK
3. **树形会话**：会话按树形结构存储，`/tree` 可回到任意节点续写，`/export` 导出 HTML、`/share` 生成分享链接
4. **15+ 服务商与可打包扩展**：会话内 `/model` 切换；扩展、技能、提示模板、主题可打包为 Pi Packages 分发
5. **上下文可控**：读 `AGENTS.md`、可用 `SYSTEM.md` 改写系统提示、压缩策略可由扩展自定义

### 市场定位

终端 Agent 光谱里，Pi 是最「极简、可塑」的一端：

- **极简可扩展**：Pi，只给地基，能力按需装配
- **开箱即用分支**：[oh-my-pi](/project/oh-my-pi/)，派生自 Pi、内置 30+ 工具
- **其他终端 Agent**：[OpenCode](/project/opencode/)、[Claude Code](/project/claude-code/)、[Reasonix](/project/reasonix/)

OpenClaw、MiniMax Code 的编码能力即基于 Pi 构建。适合喜欢自己掌控工作流、或要嵌入自有系统的开发者。

## 快速上手

### 安装

```bash
npm install -g @earendil-works/pi-coding-agent
```

### 开始使用

1. 在项目目录运行 `pi` 进入交互式 TUI，或用 `pi -p "给 auth 模块补测试"` 非交互执行单次任务
2. Pi 加载 `AGENTS.md` 等上下文后调用内置工具改文件、跑命令
3. 会话以树形结构落盘，可用 `/tree` 回退到任意节点继续，`/export` 导出 HTML 留档
4. 需要更多能力时，用 `pi install npm:<pkg>` 或 `git:<repo>` 安装 Pi Packages

## 使用建议

- **先跑极简版**：默认四工具就够处理不少任务，缺什么再补扩展，避免一上来堆太重
- **善用树形回退**：尝试不同方案时从同一节点分叉，比反复撤销更清爽
- **用 `SYSTEM.md` 定规矩**：把团队约定写进系统提示，所有会话统一生效

## 注意事项

- 原仓库为 `badlogic/pi-mono`（Mario Zechner，libGDX 作者），2026 年 4 月归入 Earendil Inc.，迁至 `earendil-works/pi`
- **不内置 MCP、子代理、权限弹窗、计划模式与后台任务**，这些需通过扩展或 Pi Packages 补齐
- 没有内置权限隔离，需要更强边界时应容器化或沙箱运行（如 Gondolin 扩展、Docker、OpenShell）

## 总结

Pi 把「极简内核 + 四层扩展」做到了极致，是给愿意自己定义 Agent 工作流的开发者的理想地基；想要开箱即用的完整工具集，可以直接看它的衍生版 [oh-my-pi](/project/oh-my-pi/)。

---

*本文最后更新于 2027 年 1 月 1 日*
