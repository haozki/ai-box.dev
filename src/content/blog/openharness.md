---
category: "Agent"
title: "OpenHarness：用少量 Python 代码复刻编码 Agent 核心骨架的可读式 Agent 运行底座"
name: "OpenHarness"
description: "全面解析 OpenHarness 的查询循环、工具注册与分层架构，帮助开发者读懂 Agent 内核并改造自定义工作流。"
pubDate: 2027-01-01T18:22:09+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Agent", "CLI", "Python"]
icon: "/icons/openharness.png"
---

产品级编码 Agent 越强，主干逻辑被封装得越深：想知道「模型输出 → 调工具 → 回注结果 → 下一轮」到底怎么转，往往得翻几万行。香港大学数据科学研究院开源的 OpenHarness 反其道而行，用约万行量级的 Python 把编码 Agent 的核心骨架摊开成可读代码，既方便研究，也能直接当自定义工作流的起点。

## 什么是 OpenHarness？

OpenHarness 是 HKUDS（香港大学数据科学研究院）开源的 Agent 框架 / CLI（MIT，约 15.9K Star）。它用约万行量级 Python 复刻编码 Agent 的核心骨架——查询循环、工具注册与执行、权限校验、技能与记忆装载、后台任务与多 Agent 协调，定位为可拆解、可改造的 Agent 运行底座，适合研究 Agent 实现细节，也适合作为自定义工作流的起点。

### 核心优势

1. **主链直接暴露**：`src/openharness/engine/query.py` 把「模型流式输出 → 工具调用 → 结果回注 → 下一轮」摊开，支持单工具顺序与多工具并发
2. **清晰分层目录**：`tools/` 注册、`permissions/` 权限与路径规则、`skills/`+`plugins/`+`memory/` 扩展装载、`tasks/`+`coordinator/` 后台任务与多代理
3. **内置个人 Agent「ohmo」**：预置多套可切换的工作流 profile
4. **Provider 兼容层**：覆盖 Anthropic / OpenAI 兼容 API、Ollama 本地模型与 GitHub Copilot API 格式
5. **非交互与调试友好**：支持单次提示、JSON 结果与 stream-json 实时事件，`--dry-run` 可预览执行路径而不实际调用

### 市场定位

终端 Agent 里，[Pi](/project/pi/) 强调极简可扩展、[oh-my-pi](/project/oh-my-pi/) 强调开箱即用，而 OpenHarness 的独特点是「**教学/研究导向的可读内核**」：

- **产品型 Agent**：Claude Code、Codex、OpenCode，追求开箱体验与性能
- **可读底座型**：OpenHarness，追求「看得懂、改得动」，适合学习实现原理或二次开发

如果你不满足于「会用」，想知道 Agent 内部到底怎么转、并想在此基础上改自己的 harness，它比黑盒产品更合适。

## 快速上手

### 安装

```bash
# Linux / macOS / WSL 一键安装
curl -fsSL https://raw.githubusercontent.com/HKUDS/OpenHarness/main/scripts/install.sh | bash

# 或通过 pip 安装
pip install openharness-ai
```

### 配置并启动会话

```bash
openh setup   # 配置 provider（Anthropic / OpenAI / Ollama / Copilot 等）
openh         # 启动交互式 Agent 会话
```

进入会话后可让它读代码、改文件、执行检查；配合非交互模式，用 JSON 或 stream-json 把同一条链路接进脚本与管道。

## 使用建议

- **先读 `query.py`**：理解主循环后再看工具与权限模块，能最快建立整体认知
- **用 `--dry-run` 调试**：改工作流前先预览执行路径，避免误调模型或工具
- **当作二次开发起点**：按 `tools/`、`permissions/`、`skills/` 分层往里加自己的扩展

## 注意事项

- 仓库 `homepage` 为空，无独立官网，文档以仓库 README、`docs/SHOWCASE.md`、`CONTRIBUTING.md`、`CHANGELOG.md` 为准
- 与 cli-anything 等 HKUDS 项目同属一个组织；本项目侧重可读的 Agent harness
- 定位是「小型、可检视的 harness」，生产级高并发/强隔离场景仍需自行加固

## 总结

OpenHarness 把编码 Agent 的主干骨架写成了一份可运行、可读、可改的 Python 代码。想深入理解 Agent 运行机制、或需要一个轻便底座来搭自定义工作流，它比黑盒产品更有价值。

---

*本文最后更新于 2027 年 1 月 1 日*
