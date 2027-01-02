---
category: "开发部署"
title: "New API：可自托管、支持多协议互转的开源 LLM 网关"
name: "New API"
description: "基于 One API 演进而来的 AI 资产管理系统，把各家模型聚合到统一入口并在 OpenAI/Claude/Gemini 协议间互转，带渠道路由、限流与计费。"
pubDate: 2027-01-02T00:53:00+08:00
author: "AIBOX"
draft: false
tags: ["AI", "LLM", "API网关", "自托管", "开源"]
icon: "/icons/new-api.png"
---

手里有好几家模型的 API Key，想给团队统一发一把令牌、按用量计费、还能让只支持 OpenAI 格式的老应用去调 Claude 或 Gemini？New API 就是这样一套可自托管的开源 LLM 网关，把「聚合、协议互转、路由与计费」全收进一个管理后台。

## 什么是 New API？

New API 是 QuantumNous（原 Calcium-Ion）开源（AGPL-3.0，约 48K Star，官网 www.newapi.ai）的 LLM API 网关与 AI 资产管理系统，基于 One API 演进而来并完全兼容其数据库。它把各家大模型聚合到统一入口，支持 OpenAI Compatible、Claude Messages、Gemini 等协议间互转（含 Thinking-to-content），内置渠道加权随机路由、失败自动重试、令牌分组与用户级限流、数据看板，以及按请求/用量/缓存命中的计费与充值配额，适合个人自托管或企业集中管理模型调用。

### 核心优势

1. **多协议互转**：OpenAI ⇄ Claude、OpenAI → Gemini、Gemini → OpenAI，老客户端也能调新模型
2. **智能渠道路由**：加权随机、失败自动重试、用户级模型限流与可视化看板
3. **计费与配额**：对接易支付 / Stripe，支持按请求、按用量、缓存命中计费，覆盖主流国内外模型
4. **生态兼容**：兼容原 One API 数据库，支持 Midjourney-Proxy、Suno-API、[Dify](/project/dify/)、Rerank 与多语言界面
5. **统一登录与令牌管控**：Discord / LinuxDO / Telegram / OIDC 登录，令牌分组与模型限制

### 市场定位

LLM 网关对比：

- **New API**：开源自托管、多协议互转、计费与多用户管理完整，密钥数据自己掌控
- **[OpenRouter](/project/openrouter/)**：托管型商业网关，免运维、按量透传原价
- **[LiteLLM](/project/litellm/)**：Python 库 + 网关双形态，偏工程集成与预算治理

要完全掌握密钥与数据、又需要计费和多协议互转，New API 是国内自托管场景的热门选择；不想运维则看 OpenRouter。

## 快速上手

### Docker 部署

```bash
docker run --name new-api -d --restart always \
  -p 3000:3000 \
  -e TZ=Asia/Shanghai \
  -v ./data:/data \
  calciumion/new-api:latest
```

### 配置渠道与令牌

访问 `http://localhost:3000` 用管理员登录，在「渠道」填入各家上游 Key 并选模型，再签发令牌即可对外提供统一 API；客户端把 `base_url` 指向网关、`model` 填目标模型名即可。也支持宝塔面板（≥ 9.2.0）应用商店一键安装。

## 使用建议

- **渠道分组 + 加权路由**：把稳定渠道与备用渠道分组，配合失败重试提高可用性
- **按用户/令牌设限流与配额**：避免单个调用方打爆额度或拖垮账单
- **定期备份 `/data`**：渠道密钥、令牌与计费记录都在数据目录，务必纳入备份

## 注意事项

- 本体为 **AGPL-3.0**（上游 One API 为 MIT，衍生后换用 AGPL），商用与二次分发需遵循 AGPL 条款
- 仓库已从 `Calcium-Ion/new-api` 迁至 `QuantumNous/new-api`（GitHub 自动跳转），Docker 镜像仍沿用 `calciumion/new-api`
- README 声明「仅限合法授权场景使用」，接入上游模型须遵守各厂商条款

## 总结

New API 把「多模型聚合 + 协议互转 + 渠道路由 + 计费管控」做成了一套可私有部署的完整网关，特别适合需要自己掌管密钥、给团队统一发额度并让旧应用兼容新模型的场景。它与免运维的 [OpenRouter](/project/openrouter/)、偏 Python 工程集成的 [LiteLLM](/project/litellm/) 构成三条清晰路线；采用前记得留意 AGPL 许可义务。

---

*本文最后更新于 2027 年 1 月 2 日*
