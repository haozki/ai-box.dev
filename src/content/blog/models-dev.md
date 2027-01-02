---
category: "开发部署"
title: "Models.dev：用统一字段汇总各家模型定价与能力的开源数据库"
name: "Models.dev"
description: "社区共建的 AI 模型规格数据库，以 TOML 记录上下文、模态、能力token价格，提供公开 JSON API，模型 ID 与 AI SDK 一致。"
pubDate: 2027-01-02T00:49:00+08:00
author: "AIBOX"
draft: false
tags: ["AI", "模型数据库", "LLM", "TypeScript", "开源"]
icon: "/icons/models-dev.png"
---

做模型选型或成本核算时，最费劲的往往是「挨个抄各家官网的价格和能力表」。Models.dev 把这件事做成了开源结构化数据：用统一字段记录上百家模型的上下文、模态、能力与每百万 token 价格，一条 `curl` 就能拿到完整 JSON，而且模型 ID 直接和 [AI SDK](/project/ai-sdk/) 对齐。

## 什么是 Models.dev？

Models.dev 是 Anomaly（anomalyco，原 sst）开源（MIT，约 6.8K Star，官网 models.dev）的社区共建 AI 模型规格数据库。它以 TOML 文件按 provider 与模型组织数据，统一记录上下文与输出上限、输入输出模态、是否支持推理/工具调用/结构化输出、是否开放权重，以及每百万 token 的输入、输出与缓存价格；通过公开 JSON API 与网页总表对外提供，模型 ID 与 AI SDK 保持一致，并提供 provider 的 SVG logo。数据经 PR + Zod 校验后部署到 Cloudflare 边缘，网页端支持搜索、排序与筛选（`Cmd/Ctrl+K`）。

### 核心优势

1. **统一 schema**：16 个字段覆盖规格、能力与定价，跨厂商可直接对比
2. **公开 JSON API**：`curl https://models.dev/api.json` 即可程序化消费，适合接进选型/成本脚本
3. **与 AI SDK ID 对齐**：查表得到的模型 ID 能直接在代码里引用，无缝衔接
4. **社区共建 + 自动同步**：TOML 数据可 PR 贡献，也有从 OpenRouter 等上游自动同步的流程
5. **网页端好用**：可搜索、列排序、筛选的模型总表，附 provider logo

### 市场定位

模型信息源对比：

- **Models.dev**：只收「规格与定价元数据」，机器可读、面向选型与成本核算
- **[Hugging Face](/project/hugging-face/) / [ModelScope](/project/modelscope/)**：托管模型权重本身，侧重下载与推理
- **[OpenRouter](/project/openrouter/)**：可实际调用的路由网关，价格信息附带于调用入口

定位清晰：Models.dev 不是模型市场，而是「模型参数与价格的开放目录」；OpenCode 内部即以它作为模型目录，二者同属 Anomaly。

## 快速上手

### 拉取全量数据

```bash
curl https://models.dev/api.json
```

### 取厂商 logo

```bash
curl https://models.dev/logos/anthropic.svg
```

返回 JSON 中每条模型含 `name`、`modalities`、`limit`、`cost`、`open_weights`、`release_date` 等字段；网页端可按 Lab 与 Provider 分类浏览。

## 使用建议

- **接进成本测算脚本**：用 `cost` 字段按实际 token 量估算月度账单，比手抄价目表可靠
- **以模型 ID 为键做配置**：统一用 Models.dev / AI SDK 的 ID，避免各厂商别名混乱
- **定期刷新**：模型价格与新版发布频繁，脚本里定时重拉 `api.json`

## 注意事项

- 仓库已随团队更名为 `anomalyco/models.dev`（原 `sst/models.dev`，GitHub 自动跳转），默认分支为 `dev`
- 数据依赖社区维护与上游同步，个别新模型或临时调价可能有滞后，关键决策以厂商官方为准
- 仅为元信息目录，不提供模型托管或调用能力

## 总结

Models.dev 把散落各家官网的模型规格与价格收敛成一份机器可读的开放数据，让「比较模型」和「算成本」第一次有了统一接口。做 AI 应用选型、预算核算或想让代码里的模型 ID 有个权威来源，它都是很实用的基础设施；与 [AI SDK](/project/ai-sdk/)、[OpenRouter](/project/openrouter/) 搭配尤其顺。

---

*本文最后更新于 2027 年 1 月 2 日*
