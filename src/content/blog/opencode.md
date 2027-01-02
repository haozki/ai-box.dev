---
category: "Agent"
title: "OpenCode：终端 AI 编码智能体，支持 75+ 模型与 GitHub Copilot 登录"
name: "OpenCode"
description: "全面解析 OpenCode 的多模型支持、LSP 自动加载与 AGENTS.md 规则，帮助用户不限厂商地使用终端编码 Agent。"
pubDate: 2027-01-01T18:21:50+08:00
author: "AIBOX"
draft: false
tags: ["AI", "编程", "Agent", "终端"]
icon: "/icons/opencode.png"
---

不想被某一家模型或订阅绑死，又想要一个终端里就能读代码、改文件、跑命令的开源编码 Agent？OpenCode 是当下热度最高的选择之一：75+ 模型服务商、可用 GitHub Copilot / ChatGPT 账号登录、还能接本地模型，终端、桌面与 IDE 都能用。

## 什么是 OpenCode？

OpenCode 是 Anomaly（anomalyco）开源的 AI 编码智能体（MIT，约 206.3K Star），可在终端、桌面与 IDE 中使用，内置 LSP 自动加载与多会话并行，支持 GitHub Copilot、ChatGPT Plus/Pro 登录及 75+ 模型服务商（含本地模型），适合不限定厂商的开发者。

### 核心优势

1. **模型极度自由**：75+ 服务商 + 本地模型，还可用 GitHub Copilot / ChatGPT Plus/Pro 账号登录
2. **多端形态**：终端为主，另有桌面应用与 IDE 扩展可选
3. **LSP 自动加载**：进入项目自动接入语言服务，理解与改动更准
4. **多会话并行 + 分享链接**：同时开多个会话，生成分享链接便于回溯与协作
5. **读项目规则**：读 `AGENTS.md`，缺失时回退 `CLAUDE.md`，另支持全局 `~/.config/opencode/AGENTS.md`

### 市场定位

开源终端编码 Agent 里，[Claude Code](/project/claude-code/) 绑定 Anthropic、[Codex](/project/codex/) 偏 OpenAI 生态，而 OpenCode 主打「模型中立」：

- **厂商绑定型**：Claude Code / Codex，深度优化自家模型
- **模型中立型**：OpenCode、[Pi](/project/pi/)、[oh-my-pi](/project/oh-my-pi/)，任意模型自由切换

若你已有 Copilot 或 ChatGPT 订阅、又想换开源终端壳来用，OpenCode 能直接复用现有账号；想极致精简自己拼装可看 [Pi](/project/pi/)。

## 快速上手

### 安装

```bash
curl -fsSL https://opencode.ai/install | bash
```

### 启动并下达任务

1. 进入项目目录运行 `opencode` 进入交互界面，或用 `opencode "给 auth 模块补测试"` 直接下达任务
2. 配置要用的模型提供商（或登录 GitHub Copilot / ChatGPT 账号）
3. OpenCode 读取项目上下文与 `AGENTS.md` 规则，规划后自动修改文件、运行命令并展示改动

## 使用建议

- **写好 `AGENTS.md`**：把构建、测试、代码约定写进项目规则文件，OpenCode 会自动遵循
- **用多会话并行**：不相关的任务开不同会话，互不干扰
- **复用已有订阅**：有 Copilot / ChatGPT Plus 的话优先登录，省去单独备 Key

## 注意事项

- 原仓库 `sst/opencode` 已随团队更名为 `anomalyco/opencode`（Anomaly），GitHub 会自动跳转
- 除自带 API Key 外也可接入本地模型；桌面应用与 IDE 扩展为可选形态
- 不同模型在工具调用稳定性上有差异，复杂 Agent 任务建议选用对工具支持较好的模型

## 总结

OpenCode 以「75+ 模型、复用现有订阅、LSP 自动加载、读 `AGENTS.md`」组合成了模型中立的终端编码 Agent 标杆。不想被单一厂商锁定、又想要开箱即用的终端体验，它是首选之一。

---

*本文最后更新于 2027 年 1 月 1 日*
