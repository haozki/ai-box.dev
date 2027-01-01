---
title: "Chatbox：跨平台桌面 AI 客户端，统一接入多模型并支持本地优先存储"
name: "Chatbox"
description: "跨平台桌面 AI 客户端，统一接入多模型并支持本地优先存储"
pubDate: 2027-01-01
author: "AIBOX"
draft: false
tags: ["AI", "客户端", "多模型", "跨平台", "开源"]
---

## 基本信息

- **项目类型**：开源项目（跨平台 AI 客户端）
- **GitHub**：[chatboxai/chatbox](https://github.com/chatboxai/chatbox)
- **官网**：[chatboxai.app](https://chatboxai.app)
- **作者/组织**：chatboxai（Chatbox 团队）
- **GitHub Stars**：41.7K
- **许可**：GPL-3.0

## 用途与能力

Chatbox 是跨平台桌面 AI 客户端，统一接入 OpenAI、Claude、Gemini、Ollama 等主流大模型，支持本地优先存储与自管 API Key。可并排对比多个模型回答、用 Prompt 库复用提示词，适合想以原生应用替代网页版 ChatGPT、或离线使用本地模型的人群。

**亮点特性**：

- 本地优先存储：对话历史、API Key 与设置默认留在本地设备，不上传第三方服务器
- 支持 Ollama 等本地模型，可完全离线进行隐私对话
- 团队可共享 OpenAI API 额度，并内置 DALL·E-3 图片生成
- 社区版 GPLv3 与 Pro 商业版代码双向同步

## 安装与使用

**安装**：

```bash
npx chatbox
```

（或从 [releases](https://github.com/chatboxai/chatbox/releases) 下载 Windows / macOS / Linux 安装包）

**基础用法**：启动后在设置里配置 AI 服务商（OpenAI / Claude / Ollama 等）的 API Key，即可开始对话；同一界面切换模型并排比较。

**使用效果**：以原生窗口而非浏览器标签页使用多模型对话，对话记录本地留存，可离线调用本地模型。

## 备注

仓库为官方 Community Edition（GPLv3 开源版），另有 Pro 商业版，两者代码定期双向同步。早期 fork `lencx/Chatbox` 已非官方维护入口。采集数值（Stars 41.7K、许可 GPL-3.0）取自 GitHub API，2026-09-12 快照。
