---
category: "Agent"
title: "oh-my-codex：OpenAI Codex CLI 的多智能体编排与工作流增强层，含 32 个角色提示词与 25 个工作流技能"
name: "oh-my-codex"
description: "全面解析 oh-my-codex 的阶段化团队流水线、独立 CLI 与持久记忆能力，帮助 Codex 用户扩展协作与可观测性。"
pubDate: 2027-01-01T18:21:33+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Agent", "CLI", "Codex", "多智能体"]
icon: "/icons/oh-my-codex.png"
---

Codex CLI 本身擅长单线执行，但想让它像一支分工明确的团队那样按阶段推进、还能记住跨会话的状态，就需要一层编排。oh-my-codex 正是为 Codex 准备的增强层：一个独立 CLI 加插件，内置 32 个角色提示词、25 个工作流技能与 6 个 MCP 服务，把按阶段拆分的团队流水线带进 Codex。

## 什么是 oh-my-codex？

oh-my-codex 是 Yeachan-Heo 开源的 OpenAI Codex CLI 编排与工作流增强层（MIT，约 33.4K Star）。它以独立 CLI（`omx`）加插件两种方式接入，按阶段拆分的团队流水线并行推进任务；内部包含 32 个角色提示词、25 个工作流技能与 6 个 MCP 服务（状态、记忆、代码情报、追踪、wiki、Hermes），并支持钩子扩展与持久记忆。

### 核心优势

1. **独立 CLI**：`omx` 提供 `setup`、`doctor`、`team`、`--madmax` 等子命令，可独立安装运行
2. **Rust 内核**：workspace 含 6 个 crate（omx-api、omx-explore、omx-mux、omx-runtime-core、omx-runtime、omx-sparkshell）
3. **丰富内部分发**：32 个角色提示词、25 个工作流技能、6 个 MCP 服务
4. **阶段化团队流水线**：按阶段拆分任务，配套持久记忆与状态追踪
5. **双接入方式**：既可全局装 CLI，也提供官方 Codex 插件布局

### 市场定位

同作者的编排层按底层 Agent 分家：

- [oh-my-claudecode](/project/oh-my-claudecode/)：面向 Claude Code
- **oh-my-codex**：面向 OpenAI [Codex](/project/codex/)，强调按阶段团队流水线与 6 个 MCP 服务
- [oh-my-pi](/project/oh-my-pi/)：基于 Pi 的开箱即用工作台

三者都是「终端 Agent + 多智能体编排」思路。若你用 Codex 又想要角色分工与可观测能力，oh-my-codex 是对应选择。

## 快速上手

### 安装

```bash
# 路径一：CLI 原生安装（前置 @openai/codex）
npm install -g @openai/codex
npm install -g oh-my-codex

# 路径二：作为 Codex 插件安装（插件作用域 hooks 仍会调用已装的 omx CLI）
# 布局见仓库 plugins/oh-my-codex，前置仍需完成路径一
```

### 启动编排

1. 执行 `omx setup` 完成初始化
2. 用 `omx team` 或 `omx --madmax --high` 启动按阶段的团队编排任务
3. 借助状态、记忆与追踪 MCP 服务查看进度与历史

## 使用建议

- **务必先装全局 CLI**：插件不能替代 `oh-my-codex` CLI，作用域 hooks 依赖已安装的 `omx`
- **按阶段定义流水线**：把任务拆成清晰的阶段与角色，比一次性丢大需求更可控
- **利用持久记忆**：跨会话任务开启记忆服务，减少重复交代上下文

## 注意事项

- 产品本体是全局安装的 `omx` CLI（前置 `@openai/codex`），插件只是附加布局
- 32 角色 / 25 技能 / 6 MCP 属于内部分发形态，skills 只是打包方式之一
- 多角色并行会放大 token 与 API 消耗，配合 `--madmax` 等高强度选项时注意成本

## 总结

oh-my-codex 给 Codex CLI 叠加了阶段化团队编排、角色分工、持久记忆与可观测 MCP 服务。如果你是 Codex 用户、希望把复杂任务拆成一支「多角色团队」推进，它是目前最成体系的增强层。

---

*本文最后更新于 2027 年 1 月 1 日*
