---
title: "AstrBot：一站式 LLM 聊天机器人平台及开发框架，接入多 IM 平台与主流大模型"
name: "AstrBot"
description: "一站式 LLM 聊天机器人平台及开发框架，接入多 IM 平台与主流大模型"
pubDate: 2027-01-01
author: "AIBOX"
draft: false
tags: ["AI", "聊天机器人", "Agent", "框架"]
---

## 基本信息

- **项目类型**：开源项目
- **GitHub**：[AstrBotDevs/AstrBot](https://github.com/AstrBotDevs/AstrBot)
- **官网**：[astrbot.app](https://astrbot.app)
- **作者/组织**：AstrBotDevs
- **GitHub Stars**：40.4K
- **许可**：AGPL-3.0

## 用途与能力

AstrBot 是开源的一站式 Agentic 聊天机器人平台及开发框架，将多种大模型（OpenAI、DeepSeek、Gemini、Claude、Ollama 等）接入 QQ、企业微信、飞书、钉钉、微信公众号、Telegram、Discord 等 IM 平台。内置知识库、MCP 服务器、工具调用、多模态与 WebUI 管理面板，拥有近 800 个社区插件，支持 Docker、宝塔、1Panel 等多种一键部署，可作为 openclaw 的替代方案。

**亮点特性**：

- 多平台适配器：QQ（OneBot/官方）、微信、企微、飞书、钉钉、Telegram、Discord、KOOK 等
- 近 800 社区插件 + 原生 MCP 服务器，可扩展工具、知识库与 Agent 能力
- 内置 WebUI 管理面板，支持 Docker、宝塔、1Panel、雨云等一键部署

## 安装与使用

**安装**：

```bash
uvx astrbot init
uvx astrbot run
```

**基础用法**：首次运行 `uvx astrbot init` 初始化配置目录，`uvx astrbot run` 启动服务，浏览器打开 `http://localhost:6185` 进入 WebUI 配置模型与平台适配器。

**使用效果**：在 WebUI 完成配置后，机器人即在所接入的 IM 平台（如 QQ、微信）自动响应用户消息，可按需安装插件扩展功能。

## 备注

- AGPL-3.0 协议，商业化或修改后分发需开源；自部署个人使用无限制。
- 与 [langbot](/blog/langbot-introduction/) 同为多平台 LLM 机器人框架，AstrBot 社区插件生态更庞大（近 800 个），LangBot 强调生产级多租户与知识库编排。
