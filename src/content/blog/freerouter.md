---
category: "辅助工具"
title: "FreeRouter：应用只接一次、在多个 LLM 网关间分流切换的中介层"
name: "FreeRouter"
description: "面向应用的跨网关 AI 模型路由服务，一次接入即可按百分比分流或优先级故障转移到 OpenRouter、Vercel、Cloudflare 等上游，支持 BYOK。"
pubDate: 2027-01-02T01:24:00+08:00
author: "AIBOX"
draft: false
tags: ["AI", "网关", "模型路由", "商业服务"]
icon: "/icons/freerouter.png"
---

应用直连一家模型网关，遇到涨价、下架模型或限流就得改代码迁移。FreeRouter 在应用与各家网关之间插了一层：只接一次，请求再按规则分流或故障转移到 OpenRouter、Vercel、Cloudflare 等上游，换供应商在控制台调规则即可，业务代码不动。

## 什么是 FreeRouter？

FreeRouter 是 FreeRouter 团队运营的商业跨网关 AI 模型路由服务（官网 freerouter.com，无公开仓库）。应用只接一次 FreeRouter，请求按规则转发到 OpenRouter、Vercel、Cloudflare 等上游网关；支持按百分比分流兼顾成本与性能、按优先级自动故障转移，也可让同一模型 id 在后台由不同供应商承接用于迁移、比价或灰度替换。默认输出 OpenAI 兼容形状，可按密钥切换为 OpenRouter / Anthropic / Google 形状；支持 Workspaces 多密钥、默认不记录请求体，并支持自带密钥（BYOK）保留与上游的直接付费关系。

### 核心优势

1. **接入只改两行**：`OPENAI_BASE_URL` 指向 FreeRouter、换成 `fr_live_` 前缀密钥即可
2. **流量分流与故障转移**：按成本/性能百分比分流，单个上游变慢或宕机不拖垮应用
3. **多形状输出与多密钥**：每把密钥独立设置 API 形状与路由规则
4. **BYOK**：保留与上游供应商的直接关系，通常可直付避开网关加价
5. **隐私默认**：默认不记录请求体，提示内容归用户所有

### 市场定位

模型路由层对比：

- **FreeRouter**：面向应用的**跨网关**中介层，在多个网关间分流与转移
- **[OpenRouter](/project/openrouter/)**：直接聚合 300+ 模型的单一托管网关
- **[OmniRoute](/project/omniroute/)**、**[Codex Router](/project/codex-router/)**：偏本地 CLI / Codex 侧的模型接入

要的是「不绑定单一网关、随时分流切换」，FreeRouter 的层次比直接接某一家更高一层。

## 快速上手

### 改两个环境变量

```bash
# 改动前
export OPENAI_BASE_URL="https://openrouter.ai/api/v1"
export OPENAI_API_KEY="sk-or-..."
# 改动后
export OPENAI_BASE_URL="https://api.freerouter.com/v1"
export OPENAI_API_KEY="fr_live_..."
```

然后在控制台为这把密钥粘贴各上游网关密钥、设定分流或优先级规则即可生效，其余代码不变。

## 使用建议

- **灰度替换用百分比分流**：新供应商先放 10% 流量观察稳定与成本，再逐步加大
- **配优先级兜底**：主力网关异常自动切备用，保障可用性
- **敏感场景确认日志策略**：默认不记录请求体，仍建议核对官方隐私说明

## 注意事项

- **歧义项**：`FreeRouter` 为泛化词，AI 方向存在多个同名项目，另有与 AI 无关的网络路由器 freeRtr，本条按确认采信商业站 freerouter.com
- 无公开仓库、无公开定价页，免费额度与计费细则需以官方为准
- 站点页面含广告相关请求，可能由广告支撑免费额度（页面观察，非官方声明）

## 总结

FreeRouter 把「换网关不改代码」做成了两行环境变量的事，分流与故障转移让应用对上游涨价、宕机更从容，BYOK 又保留了直付自由度。它适合已在用某家网关、又想保留切换弹性的团队；免费额度与计费以官方为准，选型前留意其无公开仓库的现状。

---

*本文最后更新于 2027 年 1 月 2 日*
