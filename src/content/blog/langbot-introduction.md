---
title: "LangBot：生产级多平台智能机器人开发平台，支持 Agent、知识库编排与插件系统"
name: "LangBot"
description: "生产级多平台智能机器人开发平台，支持 Agent、知识库编排与插件系统"
pubDate: 2027-01-01
author: "AIBOX"
draft: false
tags: ["AI", "聊天机器人", "平台", "Agent"]
---

## 基本信息

- **项目类型**：开源项目
- **GitHub**：[RockChinQ/LangBot](https://github.com/RockChinQ/LangBot)
- **官网**：[langbot.app](https://langbot.app)
- **作者/组织**：RockChinQ
- **GitHub Stars**：53
- **许可**：Apache-2.0

## 用途与能力

LangBot 是生产级多平台智能机器人开发平台，对接 Discord、Slack、LINE、Telegram、企业微信、公众号、飞书、钉钉、QQ 等 IM，集成 ChatGPT、DeepSeek、Dify、Claude、Gemini、Ollama 等大模型。提供 Agent 能力、知识库编排、插件系统，适配 MCP 协议，内置访问控制、限速、敏感词过滤，并带 Web 管理面板，支持 Docker、宝塔、Zeabur 等部署。

**亮点特性**：

- 多平台 Bot：Discord、Slack、LINE、Telegram、企业微信、飞书、钉钉、QQ 等
- 知识库编排 + Agent 能力，适配 Anthropic MCP 协议，数十个社区插件
- 生产级治理：访问控制、限速、敏感词过滤，内置 Web 管理面板与多租户基础

## 安装与使用

**安装**：

```bash
git clone https://github.com/RockChinQ/LangBot && cd LangBot
```

**基础用法**：通过 Docker Compose 或下载发行版 `langbot-xxx-all.zip` 启动，浏览器打开 Web 管理面板，配置 IM 适配器与 LLM 提供商（推荐 Python 3.10.14）。

**使用效果**：配置完成后，LangBot 即在所接平台（如 QQ、企业微信、飞书）响应用户消息，可安装插件或编排 Agent 工作流扩展能力。

## 备注

- 与 [astrbot](/blog/astrbot-introduction/) 同为多平台 LLM 机器人框架；LangBot 强调生产级与知识库编排，当前 GitHub Stars 较低（生态成熟度不及 AstrBot），但已支持 MCP 与多租户。
