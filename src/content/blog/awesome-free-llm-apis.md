---
category: "资源导航"
title: "awesome-free-llm-apis：只收永久免费层的 LLM 推理接口清单"
name: "awesome-free-llm-apis"
description: "明确排除限时试用与赠金，只收录长期可用免费额度的文本推理 API，逐个给出 Base URL、模型表与密钥申请入口，CC0 许可。"
pubDate: 2027-01-02T02:14:00+08:00
author: "AIBOX"
draft: false
tags: ["资源导航", "免费 API", "LLM", "清单", "开源"]
icon: "/icons/awesome-free-llm-apis.png"
---

网上「免费 LLM API」清单不少，但很多混进了限时试用和注册赠金，用一段时间就断。awesome-free-llm-apis 立了条硬门槛：只收永久免费层，每个供应商还配一张模型表，标清上下文、输出上限与速率限制。

## 什么是 awesome-free-llm-apis？

awesome-free-llm-apis 是 [mnfst/awesome-free-llm-apis](https://github.com/mnfst/awesome-free-llm-apis)（约 9.0K Star，CC0-1.0）的免费文本推理接口清单。它明确排除限时试用与促销赠金，只保留长期可用的免费额度；条目按「Provider APIs（模型方自营）」与「Inference providers（第三方托管开源权重）」两类组织，逐个给出 Base URL、模型表（上下文、最大输出、模态、速率限制）与官方密钥申请直链，并标注地域限制（如 Gemini 免费层不含欧盟/英国/瑞士）。除个别注明外均声明 OpenAI SDK 兼容。

### 核心优势

1. **只收永久免费层**：把试用与赠金挡在门外，避免用着用着失效
2. **每家一张模型表**：上下文、输出、模态、速率一目了然
3. **自营与第三方分列**：便于按额度与地域筛选
4. **CC0-1.0 + OpenAI SDK 兼容**：拿来即用，替换 Base URL 即可

### 市场定位

免费 API 清单对比：

- **纯净清单、模型表详实**：awesome-free-llm-apis
- **配套站点 + 工具配置片段**：[awesome-freellm-apis](/project/awesome-freellm-apis/)，含 Claude Code / Cursor 等现成配置
- **按场景汇总免费资源**：[free-for-dev](/project/free-for-dev/)

只想安静挑一个长期稳定的免费接口，这份清单最干净。

## 快速上手

### 基本使用

仓库无需安装。打开 README 目录找到目标供应商（如 Groq），点标题旁链接直达密钥申请页注册取 key，再用该供应商的 Base URL 替换 OpenAI SDK 地址即可：

```python
from openai import OpenAI
client = OpenAI(base_url="https://api.groq.com/openai/v1", api_key="YOUR_KEY")
```

## 使用建议

- **看速率限制选型**：免费层通常限 RPM/TPM，按调用量挑供应商
- **注意地域限制**：部分免费层不对特定地区开放
- **多备一两家**：免费额度政策可能变化，别把生产押在单一供应商

## 注意事项

- 仓库 homepage 为空，无独立官网
- 与 awesome-freellm-apis 是两份独立清单，名称仅差一个连字符
- 免费层条款由各供应商决定，可能随政策调整

## 总结

awesome-free-llm-apis 靠「只收永久免费 + 逐家模型表」建立了清晰可信的选库标准，是低成本试验 LLM 应用时很省心的第一站。

---

*本文最后更新于 2027 年 1 月 2 日*
