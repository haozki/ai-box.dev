---
category: "辅助工具"
title: "CLI-Anything：为任意软件自动生成 Agent 可调用的 CLI 与技能"
name: "CLI-Anything"
description: "HKUDS 开源的 Agent 原生 CLI 生成工具链，分析软件源码后自动生成带 --json 的 Click CLI 包装器与 SKILL.md，配套 CLI-Hub 分发。"
pubDate: 2027-01-02T01:18:00+08:00
author: "AIBOX"
draft: false
tags: ["AI", "CLI", "Agent", "Skills"]
icon: "/icons/cli-anything.png"
---

让 AI Agent 操作一个桌面软件，靠 GUI 截图点按钮既脆弱又慢，重写一遍功能又残缺。CLI-Anything 走了第三条路：分析软件源码，自动生成一套带 `--json` 结构化输出的 CLI 包装器和配套 `SKILL.md`，让 Agent 通过真实命令行直接驱动它，并用 CLI-Hub 统一分发。

## 什么是 CLI-Anything？

CLI-Anything 是 HKUDS 开源（Apache-2.0，约 49.5K Star，官网 clianything.cc）的 Agent 原生 CLI 生成与注册工具链。它分析软件源码后，经七阶段生成器自动产出 Click CLI 包装器与 `SKILL.md` 技能文件（每条命令内置 `--json` 结构化输出与 REPL），让 Agent 直接驱动真实软件，绕开脆弱的 GUI 自动化；配套的 CLI-Hub 作为 CLI 工具注册中心与包管理器（`cli-hub` 命令），让 Agent 自行发现、安装、更新与调用所需 CLI，目标覆盖 Claude Code、Cursor、Codex、OpenClaw 等 20 余个 Agent。

### 核心优势

1. **七阶段自动生成**：从源码分析到 CLI 包装器 + `SKILL.md`，无需手工写胶水
2. **原生结构化输出**：每条命令内置 `--json`，直接给 Agent 结构化数据，省去解析文本
3. **文本命令可组合**：CLI 天然贴合 LLM 的调用与串联格式，比 GUI 稳定
4. **CLI-Hub 注册中心**：浏览、搜索、安装、更新、卸载 CLI 一条命令完成
5. **真实软件而非重写**：调用原软件能力，不牺牲功能完整性

### 市场定位

Agent 能力接入对比：

- **CLI-Anything**：把任意软件包成 Agent 可调用的 CLI，让 Agent「操作」软件
- **[Smithery](/project/smithery/)**：分发 MCP server，走 MCP 协议接入工具
- **codegraph / understand-anything**：让 Agent「读懂」代码，而非操作软件
- **[Agent Reach](/project/agent-reach/)**：给 Agent 接入互联网读取渠道，对象不同

要让 Agent 真正指挥本地软件干活，CLI-Anything 与 MCP 生态是两条主要路径。

## 快速上手

### 安装 CLI-Hub 或元技能

```bash
pip install cli-anything-hub
# 或给 Agent 装元技能
npx skills add HKUDS/CLI-Anything --skill cli-hub-meta-skill -g -y
```

### 发现并安装包装器

用 `cli-hub` 搜索、安装所需软件包装器；已接入的软件也可进入其 `agent-harness` 目录单独安装：

```bash
cd <software>/agent-harness && pip install -e .
```

## 使用建议

- **优先用 `--json` 模式**：让 Agent 拿结构化结果，减少误判与解析失败
- **从 CLI-Hub 找现成包装器**：多数常见软件已有生成好的 harness，不必自己跑生成流程
- **给敏感软件设权限边界**：Agent 通过 CLI 能真实改动文件与系统，注意沙箱与确认

## 注意事项

- PyPI 包名 `cli-anything-hub`（命令行入口 `cli-hub`），别与项目名混淆
- 生成质量依赖目标软件源码的可分析程度，冷门或高度闭源软件可能需人工调整
- Agent 获得的是真实软件操作能力，误操作后果真实，务必做好权限隔离

## 总结

CLI-Anything 用「源码分析 → 自动生成 CLI + Skill」把 Agent 操作任意软件这件事标准化，配合 CLI-Hub 的分发，既避开 GUI 自动化的脆弱，又避免重写带来的功能缺失。它与 [Smithery](/project/smithery/) 的 MCP 路线、[Agent Reach](/project/agent-reach/) 的互联网渠道各占一方，是构建「能干活的 Agent」的重要拼图。

---

*本文最后更新于 2027 年 1 月 2 日*
