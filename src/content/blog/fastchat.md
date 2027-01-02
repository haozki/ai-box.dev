---
category: "开发部署"
title: "FastChat：LMSYS 开源的 LLM 训练、服务与评测全栈平台"
name: "FastChat"
description: "Vicuna 与 Chatbot Arena 的官方发布仓库，覆盖模型训练、命令行/Web 对话与 OpenAI 兼容 API 服务。"
pubDate: 2027-01-02T00:39:00+08:00
author: "AIBOX"
draft: false
tags: ["AI", "LLM", "模型服务", "评测", "开源"]
icon: "/icons/fastchat.png"
---

在开源大模型刚兴起的年代，想在本机跑起一个能对话的 Vicuna、再给它套个 Web 界面或 OpenAI 兼容接口，几乎都要从 FastChat 开始。它是 LMSYS Org 的旗舰全栈平台，也是 Chatbot Arena 与 Vicuna 模型的官方发布仓库。

## 什么是 FastChat？

FastChat 是 LMSYS Org（UC Berkeley SkyLab 等）开源（Apache-2.0，约 39.5K Star）的 LLM Chatbot 全栈平台，覆盖训练、微调、服务与评测全流程，提供命令行与 Gradio Web 两种交互方式。它可加载 Vicuna、LongChat、FastChat-T5、Llama 2、ChatGLM、Falcon 等众多模型，同时支持 OpenAI、Anthropic、Gemini、Mistral 等 API 型模型，并对外提供 OpenAI 兼容的 RESTful API，可作本地 OpenAI 服务的 drop-in 替代。

### 核心优势

1. **全流程覆盖**：训练、微调、推理服务与评测一体，一个仓库打通研究到部署
2. **OpenAI 兼容 API**：把客户端 `base_url` 指过来，现有 OpenAI SDK 代码几乎零改动即可调本地模型
3. **多交互形态**：命令行一键对话，Gradio Web 用 controller + model_worker + web_server 三段式部署
4. **模型支持面广**：既跑开源权重，也可代理商业 API 模型，便于横向对比

### 市场定位

本地模型服务方案对比：

- **FastChat**：老牌全栈平台，训练/服务/评测兼备，研究色彩浓
- **[Ollama](/project/ollama/) / [LocalAI](/project/localai/)**：更聚焦「一键在本地跑模型」，部署与生态更轻量
- **vLLM / SGLang**：专注高性能推理吞吐，适合生产级 serving

FastChat 的历史意义还在于孵化了 [Arena](/project/arena/)（Chatbot Arena）与 Vicuna；三者同源，故在资料库中并存而不合并。其组织 [LMSYS](/project/lmsys/) 另有独立条目。

## 快速上手

### 安装

```bash
pip3 install "fschat[model_worker,webui]"
```

### 命令行对话

```bash
python3 -m fastchat.serve.cli --model-path lmsys/vicuna-7b-v1.5
```

若要起 Web 界面，依次运行 `fastchat.serve.controller`、`fastchat.serve.model_worker --model-path ...` 与 `fastchat.serve.gradio_web_server`；把 API 服务起在 `fastchat.serve.openai_api_server` 后，用 OpenAI 客户端指向它即可。

## 使用建议

- **研究/对比场景首选**：需要训练、评测与多模型混跑时，FastChat 的全栈能力仍很顺手
- **纯本地推理可考虑更轻工具**：只求快速跑起一个模型，[Ollama](/project/ollama/) 的安装与模型管理更省心
- **API 型模型统一入口**：借它把多家 API 收成 OpenAI 格式，方便做一致性测试

## 注意事项

- 仓库最近一次推送为 2026-05-01（2023-03 建仓），组织主力工作已转向 SGLang 与 Miles，新项目选型需留意活跃度
- 平台为 Apache-2.0，但所加载的各模型权重许可各自独立，不随平台统一
- 三段式 Web 部署组件较多，生产高可用需自行编排与监控

## 总结

FastChat 是开源 LLM 史上的里程碑项目：Vicuna 与 Chatbot Arena 都从这里诞生，训练、服务、评测一条龙且提供 OpenAI 兼容接口。虽然组织重心已转向更新的推理引擎，它仍是理解本地模型服务架构与复现经典评测的极佳参考；新项目追求轻量部署可搭配 [Ollama](/project/ollama/)，追求吞吐则看 SGLang / vLLM。

---

*本文最后更新于 2027 年 1 月 2 日*
