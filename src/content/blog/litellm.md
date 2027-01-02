---
category: "开发部署"
title: "LiteLLM：用 OpenAI 格式统一调用 100+ 家模型的网关与 SDK"
name: "LiteLLM"
description: "既可作为 Python 库嵌入代码，也可部署为自托管 AI 网关，把上百家模型统一成 OpenAI 接口，并带虚拟密钥、配额与花费追踪。"
pubDate: 2027-01-02T00:43:00+08:00
author: "AIBOX"
draft: false
tags: ["AI", "网关", "SDK", "模型路由", "Python", "开源"]
icon: "/icons/litellm.png"
---

一家公司同时用 OpenAI、Anthropic、Gemini 和几家国内模型，每接一家就要维护一套 SDK、鉴权和错误格式，很快就乱了。LiteLLM 把它们统一成一套 OpenAI 风格接口：既可以当 Python 库直接调，也能起成一个网关让全团队共用一把密钥、集中管配额和花费。

## 什么是 LiteLLM？

LiteLLM 是 Berri AI（Y Combinator W23）开源（约 59.2K Star，官网 litellm.ai）的 AI 网关与 Python SDK。它把 OpenAI、Anthropic、Gemini、Bedrock、Azure 等上百家模型统一成一套 OpenAI 格式接口，提供两种用法：以 Python 库（`completion`）嵌入代码，或部署为自托管 Proxy Server 网关供团队集中调用。网关自带虚拟密钥、按用户/项目的花费追踪、限流与负载均衡、失败回退、安全护栏、日志回调与 Web 管理台，并同时代理 A2A 协议的 Agent 与 MCP 服务器；官方还提供 AWS / GCP 一键生产部署的 Terraform 模块。

### 核心优势

1. **库 + 网关双形态**：小项目当库用零负担，团队场景起网关集中治理
2. **OpenAI 兼容端点**：现有应用只改 `base_url` 即可接入，业务代码几乎不动
3. **集中治理能力**：虚拟密钥、多租户预算与配额、负载均衡、护栏、缓存、SSO 一应俱全
4. **不止 LLM**：同时代理 A2A Agent 与 MCP 服务，统一 AI 资源入口
5. **生态成熟**：Python 阵营该方向体量最大，提供生产级 Terraform 部署模板

### 市场定位

模型网关 / 路由层对比：

- **LiteLLM**：Python 库 + 自托管网关双形态，功能最全、生态最成熟
- **[OpenRouter](/project/openrouter/)**：托管式模型路由，免运维、按量计费，省去自己搭网关
- **[AI SDK](/project/ai-sdk/)**：TypeScript 侧的统一模型层，偏前端/全栈应用开发
- **[omniroute](/project/omniroute/)**、**[codex-router](/project/codex-router/)**、**[freerouter](/project/freerouter/)**：同类路由/中转，定位更聚焦

需要完全掌控数据、预算与密钥，且是 Python 技术栈，LiteLLM 是首选；不想运维网关则可看 OpenRouter。

## 快速上手

### 作为库使用

```bash
uv add litellm
```

```python
from litellm import completion

completion(model="openai/gpt-4o", messages=[{"role": "user", "content": "Hello!"}])
completion(model="anthropic/claude-sonnet-4-20250514", messages=[{"role": "user", "content": "Hello!"}])
```

只改 `model` 前缀即可在厂商间切换，无需维护各家 SDK 差异。

### 启动网关

```bash
uv tool install 'litellm[proxy]'
litellm --model gpt-4o
```

默认监听 4000 端口，用标准 OpenAI 客户端指向 `http://0.0.0.0:4000` 即可调用。

## 使用建议

- **先定统一模型别名**：在网关配置里给模型起稳定别名，业务只认别名，换底层厂商不用改代码
- **按项目设虚拟密钥与预算**：把花费归因到具体业务线，避免账单失控
- **配失败回退与限流**：主模型不可用时自动切备用，同时保护下游不被打爆

## 注意事项

- **双许可**：主体为 MIT，但 `enterprise/` 目录适用单独商业条款，商用前需核对
- 规模口径：仓库写「100+ providers」，官网写「140+ providers、1,800+ models」，引用时注明来源
- 官方另有托管与 Enterprise 商业版，与开源自托管并行；自托管生产部署需规划 Redis、数据库等依赖

## 总结

LiteLLM 把「多模型统一接入 + 团队级 AI 网关治理」做成了 Python 生态最成熟的一站式方案，库与网关双形态覆盖了从个人脚本到企业平台的各种规模。对需要自托管、精细化控费与密钥管理的团队，它是当前最稳妥的选型；与 [FastAPI](/project/fastapi/) 搭配还可承载自定义网关服务。

---

*本文最后更新于 2027 年 1 月 2 日*
