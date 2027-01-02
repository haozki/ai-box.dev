---
category: "Agent"
title: "Orca：并行调度多个编码 Agent 的开发环境，桌面、移动与远程三端同源"
name: "Orca"
description: "全面解析 Orca 的 Parallel Worktrees 并行对比、移动伴侣与无头部署，帮助用户多路调度编码 Agent。"
pubDate: 2027-01-01T18:22:32+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Agent", "编排", "桌面端", "TypeScript"]
icon: "/icons/orca.png"
---

同一个需求，让 Claude Code、Codex、Cursor 各做一版，再挑最好的合并——如果每路都要手动开 worktree、切终端、盯进度，并行就成了负担。Orca 把这件事做成一个工作台：一条提示扇出给多个 Agent，各自在独立 git worktree 里干活，并排对比结果后合并胜出者。

## 什么是 Orca？

Orca 是 stablyai 开源的并行 Agent 开发环境（ADE，MIT，约 70.9K Star）。它把多个编码 Agent 放进同一工作台并行调度：一条提示可扇出给五个 Agent，各自在独立 git worktree 里干活，对比结果后合并胜出者。支持自带订阅运行 Codex、Claude Code、OpenCode、Pi、Cursor、Copilot、Grok、Devin、Goose 等 CLI Agent，提供桌面端（macOS / Windows / Linux）、移动端伴侣应用与远程运行时。

### 核心优势

1. **Parallel Worktrees**：一条提示扇出到 5 个 Agent，各占独立 git worktree，对比后合并胜出者
2. **Mobile Companion**：iOS / Android 伴侣应用，Agent 跑完推送通知，可在手机端追问
3. **Orca CLI**：`orca serve` 可跑在无头 Linux 服务器上，支持远程运行
4. **丰富编辑体验**：终端分屏、设计模式、SSH worktree、AI diff 批注、把文件直接拖给 Agent
5. **判定标准宽松**：任何能在终端里跑的 CLI Agent 都能进 Orca，并与 GitHub、Linear 原生打通

### 市场定位

多 Agent 并行工作台里，[Paseo](/project/paseo/)、[T3 Code](/project/t3-code/)、[Cindy](/project/cindy/) 都支持多路调度：

- **Orca**：侧重「一条提示扇出多路 + 并排对比择优 + 移动伴侣遥控」
- **Paseo / T3 Code**：更强调「多端同源的控制平面 + 可编程扩展」

与 [Buzz](/project/buzz/)、[Cherry Studio](/project/cherry-studio/) 同属「多 Agent 工作台」形态，Orca 的核心标签是并行 worktree 调度与跨端遥控。

## 快速上手

### 安装桌面端

```bash
# macOS（Homebrew）
brew install --cask stablyai/orca/orca

# Arch Linux（AUR）
yay -S stably-orca-bin
```

也可从 [onorca.dev/download](https://onorca.dev/download) 取 macOS / Windows / Linux 安装包；移动端伴侣应用见 App Store、TestFlight 与 Android APK。

### 并行跑一条提示

1. 打开桌面应用，把同一个提示发给多个已配置的 Agent（如 Claude Code + Codex + OpenCode）
2. 每个 Agent 在各自独立 worktree 中运行，互不干扰
3. 并排查看各路产出与 diff，选中一路合并进主干
4. 手机装伴侣应用并与桌面配对，即可远程看进度、收通知、追问

## 使用建议

- **用多路对比攻难题**：对方案不确定的复杂需求，扇出 2–3 个 Agent 比单线反复试更快
- **配好常用 CLI 订阅**：Orca 复用你已登录的 Agent，前期把几家都接齐收益最大
- **长任务配移动伴侣**：跑起来后离开工位，靠通知与手机追问跟进

## 注意事项

- 官网取 `onorca.dev`（README 中亦写作 `onOrca.dev` 的大小写变体，同一站点）
- 移动端 Android 侧仍需手动安装 APK；桌面端支持无头 Linux 服务器部署（`orca serve`）
- 多路并行会成倍消耗模型额度，注意各订阅的用量上限

## 总结

Orca 把「多 Agent 并行扇出 + 独立 worktree 隔离 + 并排择优 + 跨端遥控」做成了顺手的工作台。如果你常想让不同模型就同一需求各出一版再挑最好的，它会显著提升效率。

---

*本文最后更新于 2027 年 1 月 1 日*
