---
category: "Agent"
title: "oh-my-claudecode：Claude Code 的团队优先多智能体编排层，内部分发 19 个 Agent、47 个技能与 55 个 MCP 工具"
name: "oh-my-claudecode"
description: "全面解析 oh-my-claudecode 的双界面编排、内置代理与技能体系，帮助 Claude Code 用户并行化大型开发任务。"
pubDate: 2027-01-01T18:21:23+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Agent", "CLI", "多智能体", "Claude-Code"]
icon: "/icons/oh-my-claudecode.png"
---

Claude Code 单兵作战已经很强，但遇到大型任务，一个人排队做还是慢。oh-my-claudecode 给它加了一层「团队编排」：把复杂任务拆给多个子代理分工并行，内置 19 个专用代理、47 个技能与 55 个 MCP 工具，还能协调 Claude、Gemini、Codex 三家 CLI 一起干活。

## 什么是 oh-my-claudecode？

oh-my-claudecode 是 Yeachan-Heo 开源的 Claude Code 多智能体编排 CLI + 插件（MIT，约 39.5K Star）。它提供**终端 CLI（`omc`）与会话内技能（`/...`）两套界面**，把复杂任务拆给多个子代理分工执行；内部包含 19 个专用代理、47 个技能与 55 个 MCP 工具，覆盖规划、钩子、HUD、通知与代码图谱等环节。产品本体是可独立运行的 CLI，npm 安装后不必依附 Claude Code。

### 核心优势

1. **双界面并存**：终端 `omc` 命令与 Claude Code 会话内斜杠技能两套入口，可独立安装使用
2. **丰富的内部分发**：19 个专用 agent、47 个 skill、55 个 MCP 工具，开箱即有分工体系
3. **多模型协同**：官网自述可协调 Claude、Gemini 与 Codex 三家 CLI 并行工作
4. **完整运行时模块**：`src/` 覆盖 cli、installer、hooks、hud、mcp、notifications、planning、graph
5. **双安装路径**：既可按 npm 独立装，也可作为 Claude Code 插件安装

### 市场定位

同作者还有面向 Codex 的 [oh-my-codex](/project/oh-my-codex/) 与面向 Pi 的 [oh-my-pi](/project/oh-my-pi/)；它们都是「给某款终端 Agent 叠加多智能体编排」的增强层：

- **oh-my-claudecode**：服务 Claude Code，团队优先的多智能体编排
- **oh-my-codex**：服务 Codex CLI，按阶段拆分的团队流水线
- **oh-my-pi**：基于 Pi 的开箱即用 Rust 工作台

若你主力用 Claude Code 且想并行化大型任务，oh-my-claudecode 是最直接的搭配；与 [Freebuff](/project/freebuff/) 的差异在于它专注编排层而非免费模型。

## 快速上手

### 安装（二选一）

```bash
# 路径一：CLI 原生安装（可脱离 Claude Code 独立运行）
npm install -g oh-my-claude-sisyphus@latest

# 路径二：作为 Claude Code 插件安装（会话内使用）
/plugin marketplace add Yeachan-Heo/oh-my-claudecode
/plugin install oh-my-claudecode
```

### 启动编排

1. 安装后在终端用 `omc` 命令启动，或在 Claude Code 会话中用斜杠命令调用
2. 描述复杂任务，编排层将其拆给多个子代理并行或协作处理
3. 通过 HUD 与通知跟踪各子代理进度与结果

## 使用建议

- **优先走 CLI 路径**：`omc` 可独立运行、能力最完整，插件路径适合只在会话内使用的人
- **任务粒度划清**：把可并行的子任务（如不同模块改造）拆开，收益比串行更明显
- **关注成本**：多代理并行会成倍增加模型调用，长任务注意额度

## 注意事项

- npm 包名为 `oh-my-claude-sisyphus`（全局安装后得到 `omc` / `omc-cli` 命令），与仓库名不同，安装时别搞混
- 19 agent / 47 skill / 55 MCP 工具是**内部分发形态**，skills 只是打包方式之一，并非产品本体
- 安装量（skills.sh）会随时间波动，官网 2026-10-01 实测约 17.5k/月

## 总结

oh-my-claudecode 为 Claude Code 补上了「多智能体团队编排」这一层，让大型开发任务可以拆给多个子代理并行推进。如果你是 Claude Code 重度用户、常嫌单线执行太慢，它值得装来提效。

---

*本文最后更新于 2027 年 1 月 1 日*
