---
title: "Metabot：自托管个人 Agent 工作台，通过飞书/Telegram/微信远程运行 Claude Code、Kimi Code 或 Codex CLI"
name: "Metabot"
description: "自托管个人 Agent 工作台，通过飞书/Telegram/微信远程运行 Claude Code、Kimi Code 或 Codex CLI"
pubDate: 2027-01-01
author: "AIBOX"
draft: false
tags: ["AI", "Agent", "IM", "远程开发"]
---

## 基本信息

- **项目类型**：开源项目（IM 连接 / Agent 运行框架）
- **GitHub**：[xvirobotics/metabot](https://github.com/xvirobotics/metabot)
- **官网**：[xvirobotics.com/metabot](https://xvirobotics.com/metabot/)
- **作者/组织**：xvirobotics
- **GitHub Stars**：972
- **许可**：MIT

## 用途与能力

Metabot 是自托管的个人 Agent 工作台，把 Claude Code、Kimi Code、Codex CLI 等 Coding Agent 桥接到飞书、Telegram、微信等聊天平台，支持手机远程下发任务、实时跟进进度与合并 PR。它基于本地 Core + IM Bridge + Web 控制台架构，提供共享记忆、Agent 工厂、定时任务与通信总线。

**亮点特性**：

- 多引擎支持（Codex / Kimi Code / Claude Code 兼容）
- 飞书 / Telegram / 微信多渠道接入
- 本地自托管，单 token 鉴权，无需企业 SSO
- Agent 团队与通信总线、定时任务调度

## 安装与使用

**安装**：

```bash
curl -fsSL https://raw.githubusercontent.com/xvirobotics/metabot/main/install.sh | bash
```

**基础用法**：运行一键安装脚本，选择引擎并登录后，按引导连接飞书/Telegram，再通过 `metabot status` 验证服务。

**使用效果**：在手机聊天中向机器人下达指令，即可远程驱动本地 Coding Agent 执行任务并实时返回结果。

## 备注

MIT 协议，基于 TypeScript，要求 Node.js >= 22.19。当前处于 2026-08-31 建档，待补充长期维护信息。
