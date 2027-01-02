---
category: "Agent"
title: "T3 Code：开源编码 Agent 控制台，桌面/Web/手机统一调度 Claude Code、Codex 等"
name: "T3 Code"
description: "全面解析 T3 Code 的多端同屏、不捆绑 harness 与线程级 worktree 隔离，帮助用户统一管理已装的各类 Agent。"
pubDate: 2027-01-01T18:23:19+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Agent", "编排", "移动端", "TypeScript"]
icon: "/icons/t3-code.png"
---

电脑上已经登录了 Claude Code、Codex、OpenCode、Copilot，却要在不同终端来回切？T3 Code 的思路很干脆：不捆绑任何 Agent，而是跑一个 server，把所有已装的 CLI 和任意 ACP Agent 收进同一界面，桌面、Web、手机共享同一批线程，手机上还能审批命令、看 diff、开 PR。

## 什么是 T3 Code？

T3 Code 是 pingdotgg（Ping.gg，Theo 的团队）开源的编码 Agent 控制台 / control plane（MIT 仅覆盖源码，约 119.7K Star）。在本机或服务器上跑一个 T3 Code server，把已登录的 Claude Code、Codex、Grok Build、Antigravity、OpenCode、Kiro、Pi、Muse Code、fx、GitHub Copilot 及任意 ACP Agent 收进同一界面；桌面端、Web 与 iOS / Android 共享同一批线程，支持线程级 worktree、权限模式、diff 审阅与一键开 PR，可经局域网、Tailscale 或 T3 Connect 远程接入。

### 核心优势

1. **一个 server，多端同屏**：Electron 桌面端、Web（app.t3.codes 或本地）、iOS 与 Android 共享同一批线程
2. **不捆绑 harness**：复用已装的 Claude Code、Codex、OpenCode 等与任意 ACP provider，线程中途可换模型
3. **线程 + worktree**：每个任务独立 thread，可选 New worktree 隔离并行；支持 Subagents 与委派
4. **四档权限模式**：Supervised、Auto-accept edits、Auto、Full access
5. **远程就绪**：`t3 up`、Tailscale、T3 Connect 隧道，手机端可审批命令与查看 diff

### 市场定位

多端 Agent 控制台里，[Orca](/project/orca/) 主打并行扇出择优、[Paseo](/project/paseo/) 主打可编程 Hub、[Cindy](/project/cindy/) 主打换引擎与 computer use，而 T3 Code 的特点是「**纯控制平面 + 不捆绑 harness + 四档权限模式**」：

- 你装什么 Agent 它就接什么，不强迫换工具链
- 同层还有 [Orca](/project/orca/)、[Paseo](/project/paseo/)、[Cindy](/project/cindy/)

若你已有一堆常用 CLI、只想给它们套一个多端统一的控制界面，T3 Code 的侵入性最低。

## 快速上手

### 安装

桌面端从 [t3.codes/download](https://t3.codes/download) 下载（macOS / Windows / Linux，或 `brew install --cask t3-code`、`winget`）；命令行：

```bash
curl -fsSL https://t3.codes/install.sh | sh
# Windows PowerShell: irm https://t3.codes/install.ps1 | iex
# 免安装试用: npx t3@latest
```

### 启动并接入 Agent

1. 运行 `t3` 启动服务并打开 Web 应用
2. 在 Welcome 页或「设置 → Providers」登录至少一个已安装 Agent（如 Claude Code 或 Codex）
3. 打开文件夹后新建 thread 下发任务；需要隔离并行时勾选 New worktree
4. 手机端装 App 后连接同一 host，即可远程审批命令、看 diff 与合并 PR

## 使用建议

- **从 Supervised 权限起步**：熟悉后再按信任程度放宽到 Auto-accept 或 Full access
- **一任务一线程 + 可选 worktree**：并行改动开独立 worktree，避免相互覆盖
- **手机端用于审批与审阅**：离开工位时审批下一条命令、快速看 diff，节奏不断

## 注意事项

- 由 pingdotgg（Ping.gg，Theo 团队）开源；README 声明 T3 Code 名称、字标与图标属 T3 Tools, Inc.，**MIT 仅覆盖源码**，fork 需换品牌并注明非官方； GitHub 上汉化 fork 均非官方
- 2026-02-08 创建，增长极快；官网 t3.codes，另有在线 Web 端 app.t3.codes 与 T3 Connect 隧道
- 需自行安装并登录至少一个 Agent CLI 才能实际派发任务

## 总结

T3 Code 以「不捆绑、多端同屏、权限分档」把散落各处的编码 Agent 收进一个统一控制平面。若你不想更换已有工具链、只想要一个能从桌面和手机共同调度的总控台，它是最轻的选择之一。

---

*本文最后更新于 2027 年 1 月 1 日*
