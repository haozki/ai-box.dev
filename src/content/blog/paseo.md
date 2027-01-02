---
category: "Agent"
title: "Paseo：多编码 Agent 并行编排的开发环境，桌面、手机与远程同源"
name: "Paseo"
description: "全面解析 Paseo 的多 Agent 并行 workspace、多端同源与可编程扩展，帮助用户跨设备调度编码 Agent。"
pubDate: 2027-01-01T18:22:50+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Agent", "编排", "桌面端", "移动端"]
icon: "/icons/paseo.png"
---

把 Claude Code、Codex、Copilot、OpenCode、Pi 都装好了，却仍各自一个终端、各跑各的？Paseo 给它们建了一个统一的开发环境（ADE）：每个任务一个独立 workspace 与 git worktree，可同时跑多个 Agent、审阅 diff 并合并；桌面、Web、手机与命令行连到同一个 daemon，人在哪都能接着看。

## 什么是 Paseo？

Paseo 是 getpaseo（Mohamed Boudra）开源的编码 Agent 开发环境（主体 Apache-2.0，约 29.5K Star）。它把 Claude Code、Codex、Copilot、OpenCode、Pi 等 CLI 接到同一工作台：每个任务一个 workspace 与独立 Git worktree，可同时跑多个 Agent、审阅 diff 并合并；桌面端、Web、iOS / Android 与 CLI 多端同源，可跑在本机、远程服务器或 Docker，并提供 TypeScript SDK、MCP server 与插件系统。

### 核心优势

1. **多 Agent 并行**：每个任务独立 workspace + Git worktree，互不覆盖
2. **Agent 编排**：一个 Agent 可创建 worktree、拉起其他 Agent，并跨 provider 派活传话
3. **多端同源**：桌面端、Web、iOS / Android 连同一个 daemon，支持 SSH、Tailscale 与端到端加密 relay
4. **可编程**：CLI、TypeScript SDK、MCP server；Paseo Hub 可从 GitHub issue、Slack 消息或定时计划启动 Agent
5. **插件与隐私**：插件可加界面、主题、集成与新 provider，安装无需重启；无遥测、无强制登录，还支持语音口述任务

### 市场定位

多端编码 Agent 工作台里，[Orca](/project/orca/) 主打「扇出多路择优」，[T3 Code](/project/t3-code/) 主打「统一控制平面 + 权限模式」，而 Paseo 的特点是「**多端同源 + 可编程 Hub + 端到端加密 relay**」：

- 与 [Orca](/project/orca/) 同属「并行调度多个编码 Agent 的多端工作台」
- 同层还有 [T3 Code](/project/t3-code/)、[Cindy](/project/cindy/)

若你既想要多端接力，又希望用 SDK / MCP / Hub 把 Agent 接进 issue、Slack 与定时任务，Paseo 的可编程性更突出。

## 快速上手

### 安装 CLI 或桌面端

```bash
npm install -g @getpaseo/cli
paseo
```

也可从 [paseo.sh/download](https://paseo.sh/download) 下载桌面应用（自带 daemon），或自托管 Docker 镜像 `ghcr.io/getpaseo/paseo:latest`（Web 端口 6767）。前置条件：至少装好并登录一个 Agent CLI（Claude Code、Codex 等）。

### 启动任务并配对手机

1. 运行 `paseo` 启动 daemon（会询问是否开启端到端加密 relay，拒绝则走 SSH / Tailscale）
2. 用 `paseo run --provider claude "implement user authentication"` 起任务，或打开桌面端新建工作区
3. 手机端在 **Settings → 对应主机 → Pair Device** 配对，即可远程看实时输出、审 diff、开终端
4. 终端里用 `paseo ls`、`paseo attach`、`paseo send` 管理正在跑的 Agent

## 使用建议

- **一任务一 worktree**：保持隔离，多个 Agent 并行也不怕互相覆盖
- **用 Hub 接自动化**：把重复的 issue / Slack 请求通过 Paseo Hub 自动起 Agent
- **选好远程方式**：重视隐私可拒绝官方 relay，改用 SSH 或 Tailscale 直连

## 注意事项

- 许可：主体 Apache-2.0，第三方组件沿用各自许可（LICENSE 实读）
- 2025-10-13 创建、迭代活跃；作者 Mohamed Boudra（@moboudra），官网与文档、插件市场均在 paseo.sh
- 使用前需先安装并登录至少一个 Agent CLI，否则无法派发任务

## 总结

Paseo 把「多 Agent 并行 + 多端同源 + 可编程 Hub + 端到端加密远程」整合进一个开源开发环境。想要一个既能桌面手机接力、又能用 SDK/MCP 深度自动化的 Agent 工作台，它是很有竞争力的选择。

---

*本文最后更新于 2027 年 1 月 1 日*
