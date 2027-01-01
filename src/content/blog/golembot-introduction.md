---
title: "GolemBot：开源框架，将 Coding Agent 部署为可接入 IM 与 HTTP 的 AI 助手"
name: "GolemBot"
description: "开源框架，将 Coding Agent 部署为可接入 IM 与 HTTP 的 AI 助手"
pubDate: 2027-01-01
author: "AIBOX"
draft: false
tags: ["AI", "Agent", "部署", "IM"]
---

## 基本信息

- **项目类型**：开源项目（AI Agent 部署框架）
- **GitHub**：[0xranx/golembot](https://github.com/0xranx/golembot)
- **官网**：[0xranx.github.io/golembot](https://0xranx.github.io/golembot)
- **作者/组织**：0xranx

## 用途与能力

GolemBot 是开源框架，旨在将 Claude Code、Codex、OpenCode 等 Coding Agent 转化为可部署的 AI 助手。它支持通过 Provider 路由接入多种大模型，并部署到 Slack、Telegram、飞书、钉钉等 IM 平台或嵌入自有产品。

**亮点特性**：

- 多 Agent 运行时兼容
- 13,000+ OpenClaw Skills 一键安装
- 内置 IM 与 HTTP 网关

## 安装与使用

**安装**：

```bash
npm install -g golembot
```

**基础用法**：运行 `golembot init -e claude-code -n my-bot` 初始化一个 Claude Code 机器人。

**使用效果**：生成 bot 配置并通过 `golembot gateway` 启动 IM + HTTP 服务。

## 备注

开源 MIT 项目，基于 TypeScript，需 Node.js >= 18。
