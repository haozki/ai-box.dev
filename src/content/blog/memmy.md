---
category: "辅助工具"
title: "Memmy：让多个编码 Agent 共享同一份本地长期记忆"
name: "Memmy"
description: "本地记忆中枢，扫描你在各编码 Agent 里的协作历史压成结构化长期记忆，让 Claude Code、Codex、OpenClaw 等跨工具续做同一件事。"
pubDate: 2027-01-02T01:33:00+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Agent", "记忆", "TypeScript", "桌面端"]
icon: "/icons/memmy.png"
---

上午用 Claude Code 做了一半的需求，下午换 Codex 接着做，却得把背景重新讲一遍？Memmy 给多个编码 Agent 搭了一个共享的本地记忆中枢：后台扫描你在各工具里的协作历史，压成结构化长期记忆，再让所有接入的 Agent 读到「同一份关于你」的上下文，跨工具无缝接续。

## 什么是 Memmy？

Memmy 是 MemTensor 开源（MIT，约 1.9K Star，官网 memmy.bot）的本地记忆中枢与 Agent 运行时。它后台扫描你在 Claude Code、Codex、DeepSeek Harness、OpenClaw、Hermes Agent 等工具里的协作历史，把散落对话压成结构化长期记忆，让这些 Agent 读到同一份上下文，从而跨工具接着做同一件事；记忆与配置留在本机，接入的 Agent 无需改自身配置。提供桌面应用（macOS/Windows）、`memmy` CLI/TUI 与 Web UI 三端，`memmy serve` 暴露 OpenAI 兼容接口（`:18990`），支持 BYOK 或试用额度。

### 核心优势

1. **跨 Agent 任务接续**：在 Claude Code / Codex / DeepSeek Harness 之间续做同一件事，不重复交代背景
2. **本地优先**：记忆服务在本机运行，数据不出本机，Agent 零改动接入
3. **三端形态**：桌面应用 + CLI/TUI + Web UI，另有 OpenAI 兼容接口可被其他工具调用
4. **历史自动沉淀**：首次扫描生成报告，把历史协作整理成记忆条目

### 市场定位

Agent 记忆方案对比：

- **Memmy**：跨多个编码 Agent 共享本地记忆中枢，强调「换工具不丢上下文」
- **[Hindsight](/project/hindsight/)**：独立记忆服务 + 多语言 SDK，强调「会学习」，可自托管
- **各 Agent 自带记忆**：局限于单一工具，无法跨 Agent 共享

要在多个编码 Agent 间无缝续上下文，Memmy 的跨工具视角很贴合；偏服务化与多语言 SDK 可看 [Hindsight](/project/hindsight/)。

## 快速上手

### 安装

```bash
curl -fsSL https://raw.githubusercontent.com/MemTensor/memmy-agent/main/scripts/install.sh | bash
memmy
```

需 Linux x64/arm64、Node.js 22+ 与 systemd user session；桌面端从官网或 Releases 下载。

### 使用

```bash
memmy onboard          # 交互式配置模型、供应商、网关、记忆与工具
memmy status           # 查看当前配置
memmy                  # 进入交互式 TUI
```

首次扫描会把历史协作整理成记忆条目；之后接入的 Agent 共享同一份长期记忆。

## 使用建议

- **先跑首次扫描**：把已有协作历史沉淀下来，换工具续做才有基础
- **用 BYOK 控成本**：试用 token 用尽后切自己的模型 API
- **定期审阅记忆条目**：长期记忆也需清理过时或错误内容

## 注意事项

- **同名消歧**：与 Lemmy 社交客户端 `Memmy-App/memmy` 完全无关，本项指 AI 记忆中枢
- skills.sh 收录但安装量仅 1，社区采用尚早
- 依赖 systemd user session，非 systemd 环境需用桌面端或容器

## 总结

Memmy 精准命中「多编码 Agent 各记各的、换工具就丢上下文」的痛点，用本地共享记忆中枢把协作历史沉淀下来供所有 Agent 复用。它本地优先、零改动接入，适合同时用多个编码助手的开发者；与更偏服务化的 [Hindsight](/project/hindsight/) 可按集成方式取舍。

---

*本文最后更新于 2027 年 1 月 2 日*
