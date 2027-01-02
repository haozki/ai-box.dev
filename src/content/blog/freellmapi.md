---
category: "资源导航"
title: "freellmapi：把数十家免费模型聚合成一个本地 OpenAI 兼容网关"
name: "freellmapi"
description: "聚合 34 家供应商 635 个免费模型端点，自动路由与失败切换、按密钥跟踪用量，本地一个 /v1 端点即可供各类客户端低成本调用。"
pubDate: 2027-01-02T02:23:00+08:00
author: "AIBOX"
draft: false
tags: ["资源导航", "免费 API", "网关", "LLM", "开源"]
icon: "/icons/freellmapi.png"
---

清单帮你选出免费供应商，但要真正把它们用起来，还得一家家配 Base URL、自己处理限流和切换。freellmapi 往前走了一步：在本地起一个 OpenAI 兼容网关，把 34 家免费额度聚到同一个 `/v1` 端点，某家限流就自动切到下一家。

## 什么是 freellmapi？

freellmapi 是 [tashfeenahmed/freellmapi](https://github.com/tashfeenahmed/freellmapi)（官网 freellmapi.co，约 30.1K Star，MIT）的本地免费模型聚合网关。它聚合 34 家供应商、474 个模型族、635 个免费模型端点（README 折算约 74 亿 token/月），请求由路由器挑当前可用模型，某家限流自动切换下一家（Fallback Chain 可拖拽排序、最多重试 20 次），并按密钥跟踪用量以卡住各家免费层上限。供应商密钥以 AES-256-GCM 静态加密，对外提供统一密钥；自带 Dashboard（Models / Keys / Playground / Analytics）与 macOS / Windows 菜单栏 App，并提供 `npx freellmapi setup-claude` 等十余个生成器一键写入 Claude Code、Codex、Aider 等工具配置。

### 核心优势

1. **635 个免费端点聚合成一个 `/v1`**：业务代码无需改动即可切换模型
2. **智能路由 + Fallback Chain**：限流失败自动切换，稳定性更高
3. **用量跟踪与密钥加密**：按密钥卡住各家免费上限，密钥静态加密
4. **配置生成器一键接入**：Claude Code / Codex / Aider 等即配即用

### 市场定位

免费 LLM 资源的不同形态：

- **本地聚合网关**：freellmapi，运行时自动路由切换
- **清单 + 配置片段**：[awesome-freellm-apis](/project/awesome-freellm-apis/)、[awesome-free-llm-apis](/project/awesome-free-llm-apis/)
- **在线可筛选目录**：[free-model-com](/project/free-model-com/)

常配合清单先选供应商、再用本网关聚合，是个人低成本调用模型的一套组合拳。

## 快速上手

### 安装

```bash
curl -fsSL https://freellmapi.co/install.sh | bash
```

也可用 Docker Compose 部署，或 `npm install && npm run dev` 本地开发。

### 基本使用

启动后打开 `http://localhost:3001`，在 Keys 页添加各供应商密钥并调整 Fallback Chain，取出统一密钥；把任意 OpenAI 兼容客户端指向本地网关：

```python
base_url = "http://localhost:3001/v1"
```

## 使用建议

- **先配 2–3 家互补供应商**：避免单点限流时无路可切
- **用 Dashboard 看用量**：留意各家免费上限，别触顶
- **配置生成器接常用工具**：省去手改配置

## 注意事项

- 作者声明仅供个人实验与学习，**不建议用于生产环境**，需自行遵守各上游平台条款
- 与清单类项目不同，本项是可本地运行的工具而非资料列表
- 免费额度与可用性由上游供应商决定，聚合不保证 SLA

## 总结

freellmapi 把「分散的免费额度」变成了「统一可用的一个端点」，用自动路由和失败切换把免费模型的可用性抬升了一档。对个人原型与实验性工具，它是极具性价比的本地基础设施。

---

*本文最后更新于 2027 年 1 月 2 日*
