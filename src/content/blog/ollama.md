---
category: "开发部署"
title: "Ollama：一条命令在本地跑起开源大语言模型"
name: "Ollama"
description: "把模型下载、权重管理与推理服务打包成一条命令的本地 LLM 工具，默认提供 REST 与 OpenAI 兼容接口，数据不出本机。"
pubDate: 2027-01-02T00:57:00+08:00
author: "AIBOX"
draft: false
tags: ["AI", "LLM", "本地部署", "CLI", "开源"]
icon: "/icons/ollama.png"
---

想在自己电脑上跑一个开源模型，过去要折腾权重下载、量化格式、推理后端和端口服务。Ollama 把这些全收进了一条 `ollama run <model>`：敲下命令就自动拉模型、起服务、进对话，是本地大模型入门门槛最低、生态集成最广的工具之一。

## 什么是 Ollama？

Ollama 是 Ollama 团队开源（MIT，约 181K Star，官网 ollama.com，Go 编写，2023-06 开源）的本地大模型运行与部署工具，把模型下载、权重管理与推理服务打包成一条命令。执行 `ollama run` 即可拉起 Gemma、Qwen、DeepSeek、gpt-oss、GLM、Kimi、MiniMax、Llama、Mistral 等开源模型对话；内置服务默认监听 `localhost:11434`，提供 REST API 与 OpenAI 兼容接口，支持 GPU 加速与上下文长度配置，常被 Claude Code、Codex、OpenCode 等编码 Agent 用作本地模型后端。

### 核心优势

1. **一条命令跑模型**：`ollama run <model>` 自动下载并启动，无需手配权重与推理环境
2. **本地 REST / OpenAI 兼容接口**：`localhost:11434` 即可被自家应用或现成客户端调用
3. **主流开源模型库齐全**：Gemma、Qwen、DeepSeek、GLM、Kimi、Llama、Mistral 等随手可拉
4. **多平台 + 硬件加速**：macOS / Linux / Windows 一键安装，支持 NVIDIA、AMD 与 Apple Silicon
5. **Agent 生态广泛**：被众多编码 Agent 与本地应用当作模型后端，切换模型只改名字

### 市场定位

本地模型运行工具对比：

- **Ollama**：聚焦 LLM、CLI 极简、生态集成最广，新手最易上手
- **[LocalAI](/project/localai/)**：强调多模态与广泛 drop-in API 兼容，任意硬件无需 GPU
- **[FastChat](/project/fastchat/)**：训练/服务/评测全栈，研究用途更强

只求本地把开源 LLM 跑起来并接入应用，Ollama 最省心；要多模态或完全无 GPU 场景可看 LocalAI。它解决「模型在哪跑」，与解决「Agent 代码在哪跑」的 [E2B](/project/e2b/) 是不同层。

## 快速上手

### 安装

```bash
# macOS / Linux
curl -fsSL https://ollama.com/install.sh | sh
# Windows（PowerShell）
irm https://ollama.com/install.ps1 | iex
```

### 运行与调用

```bash
ollama run gemma4
```

进入命令行对话；也可调用本地接口：

```bash
curl http://localhost:11434/api/chat -d '{
  "model": "gemma4",
  "messages": [{"role": "user", "content": "Why is the sky blue?"}],
  "stream": false
}'
```

## 使用建议

- **按显存选模型规模**：先从小参数量 + 量化版试起，确认速度再往上加
- **用 OpenAI 兼容端点接应用**：改 `base_url` 到 `localhost:11434/v1` 即可复用现成 SDK
- **给编码 Agent 做本地后端**：涉密代码不出本机时，把 Agent 的模型指向 Ollama

## 注意事项

- 工具本身 MIT 许可，但各模型权重遵循各自上游许可，商用需逐一核对
- 本地推理速度取决于硬件，CPU 上大模型会很慢，NVIDIA / Apple Silicon 体验更佳
- 官网 ollama.com 同时承载模型库与云端入口，本条以本地开源工具为准

## 总结

Ollama 用极致的简洁把「在本地跑开源大模型」变成了敲一行命令的事，又凭借 REST/OpenAI 兼容接口成了本地 AI 应用的默认模型后端。无论是隐私敏感的编码、离线问答还是模型尝鲜，它都是目前最值得首选的起点；需要多模态与无 GPU 兼容时再看 [LocalAI](/project/localai/)。

---

*本文最后更新于 2027 年 1 月 2 日*
