---
title: "Open WebUI：可自托管的 AI 交互界面，连接本地与云端任意模型并完全自持数据"
name: "Open WebUI"
description: "可自托管的 AI 交互界面，连接本地与云端任意模型并完全自持数据"
pubDate: 2027-01-01
author: "AIBOX"
draft: false
tags: ["AI", "自托管", "多模型", "Web", "RAG"]
---

## 基本信息

- **项目类型**：开源项目（自托管 AI 交互界面）
- **GitHub**：[open-webui/open-webui](https://github.com/open-webui/open-webui)
- **官网**：[openwebui.com](https://openwebui.com)
- **作者/组织**：open-webui（由 Tim J. Baek 创建）
- **GitHub Stars**：153.8K
- **许可**：Open WebUI License（自定义，附加品牌保留条款）

## 用途与能力

自托管的 AI 交互界面，可连接 Ollama、OpenAI、Anthropic 等本地或云端任意兼容模型，支持语音、视觉、检索增强（RAG）、图像生成与联网搜索。数据与模型完全由自己掌握，可用 Python 扩展功能，适合个人搭建私人 AI 工作台，也支持企业级 SSO、RBAC 与本地化部署。

**亮点特性**：

- `pip install open-webui` 一条命令启动，Docker 同样开箱即用
- 扩展体系三层：Tools 赋予模型新能力、Functions 改写平台行为、Pipelines 做 UI 无关的插件框架
- 社区库共享提示词、模型、工具与函数，官网社区成员 50 万+
- 多模态齐备：语音、视觉、RAG、图像生成、联网搜索开箱可用
- 企业能力：SSO、RBAC、审计日志、数据驻留，支持本地与气隙部署

## 安装与使用

**安装**：

```bash
pip install open-webui
open-webui serve
```

（或用 Docker：`docker run -d -p 3000:8080 -v open-webui:/app/backend/data --name open-webui ghcr.io/open-webui/open-webui:main`）

**基础用法**：启动后访问本地服务地址（默认 `http://localhost:8080`）注册管理员账号，在设置里添加模型连接 —— 指向本机 Ollama 或填入 OpenAI / Anthropic 等服务的 API Key，即可开始对话；再从社区库一键安装提示词、工具与函数。

**使用效果**：获得一个浏览器里的统一 AI 工作台，本地模型与云端模型并列可选，对话与知识库数据留在自己机器上；通过 Tools / Functions 可把 RAG、联网搜索、代码执行等能力挂给模型，无需改动平台代码。

## 备注

- **许可非标准**：README 明确当前代码库包含「Open WebUI License + 保留 Open WebUI 品牌的要求」，并混有历史贡献者各自的原许可，条款记录见 `LICENSE_HISTORY` / `LICENSE_NOTICE`，故不套 SPDX 简写。
- 与 [chatbox](/blog/chatbox-introduction/) 同属「多模型 AI 交互客户端」：Chatbox 是桌面原生应用（本地优先），Open WebUI 是自托管 Web 服务（可多用户、可扩展）。
- 常用配套：ollama 提供本地模型；官方组织的 `mcpo`（MCP-to-OpenAPI 代理）可为 Open WebUI 扩展工具能力。官方组织下另有 `pipelines`、`open-terminal`、`desktop` 等仓库。
- 官网 398M+ 下载量、501K+ 社区成员（官网口径，2026-10 快照）。
