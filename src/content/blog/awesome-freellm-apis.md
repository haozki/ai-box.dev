---
category: "资源导航"
title: "awesome-freellm-apis：带现成工具配置与在线站点的免费 LLM API 清单"
name: "awesome-freellm-apis"
description: "收录 494+ 免费 API、覆盖 30 家供应商，除永久免费层清单外还提供 Claude Code、Cursor、Aider 等工具的现成接入配置与 freellm.net 站点。"
pubDate: 2027-01-02T02:15:00+08:00
author: "AIBOX"
draft: false
tags: ["资源导航", "免费 API", "LLM", "清单", "开源"]
icon: "/icons/awesome-freellm-apis.png"
---

拿到免费 key 之后，最烦的是把它接进 Claude Code、Cursor、Aider 这些工具时，每个都要翻一遍环境变量怎么写。awesome-freellm-apis 直接把这些工具的现成配置片段备好，再配上每日刷新的站点与 Playground，让「找免费接口」到「跑通调用」几乎一气呵成。

## 什么是 awesome-freellm-apis？

awesome-freellm-apis 是 [open-free-llm-api/awesome-freellm-apis](https://github.com/open-free-llm-api/awesome-freellm-apis)（官网 freellm.net，约 3.6K Star，MIT）的全球免费 LLM API 清单。它按「永久免费层」与「周期性赠金」两类列出供应商、Base URL、免费模型数、额度上限与密钥申请入口，收录 494+ 个免费 API、覆盖 30 家供应商，列表每日从 freellm.net 自动刷新；与纯清单不同，它还给出 Claude Code、Codex CLI、Cursor、Aider、Cline、Open WebUI 等十余款工具的逐步接入配置（含 `OPENAI_BASE_URL` / `ANTHROPIC_BASE_URL` 等环境变量写法），配套站点提供 Playground、配置生成器与模型并排对比。

### 核心优势

1. **494+ 免费 API / 30 家供应商，每日刷新**：信息时效性好
2. **十余款工具现成配置**：拿 key 直接粘进 Claude Code / Cursor 等
3. **配套站点与 Playground**：可在线试跑、生成配置、并排比模型
4. **收录门槛明确**：只收永久免费层，赠金须标注且价值 ≥ 1 美元

### 市场定位

免费 API 清单对比：

- **工具配置 + 在线站点**：awesome-freellm-apis
- **纯净清单、模型表详实**：[awesome-free-llm-apis](/project/awesome-free-llm-apis/)
- **免费开发资源合集**：[free-for-dev](/project/free-for-dev/)

想最快把免费模型接进常用编码工具，这份清单带配置的优势最明显。

## 快速上手

### 基本使用

在 README 的 Provider Directory 选定供应商，点 Get Key 到官方页注册取密钥，再粘进 Quick Start 片段：

```python
from openai import OpenAI
client = OpenAI(
    base_url="https://api.groq.com/openai/v1",
    api_key="GROQ_API_KEY",
)
response = client.chat.completions.create(
    model="llama-3.3-70b-versatile",
    messages=[{"role": "user", "content": "Hello!"}],
)
print(response.choices[0].message.content)
```

换用 Claude Code、Cursor 时，把对应片段里的 Base URL 与密钥填进工具设置即可。

## 使用建议

- **用配置生成器省事**：站点可按工具生成环境变量片段
- **区分永久免费与周期赠金**：长期项目优先选永久免费层
- **Playground 先试模型**：确认效果再改工具配置

## 注意事项

- 与 awesome-free-llm-apis 名称仅差一个连字符，仓库与作者均不同，是两份独立清单
- 仓库与站点数据每日自动同步，README 标注最后更新时间
- 免费额度与可用性最终由各供应商决定

## 总结

awesome-freellm-apis 把「免费模型目录」升级成了「带接入配置与在线工具的一站式入口」，大幅缩短了从选供应商到跑通调用的距离。对想零成本试用多家模型的开发者，它比纯链接清单更顺手。

---

*本文最后更新于 2027 年 1 月 2 日*
