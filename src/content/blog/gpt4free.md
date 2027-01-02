---
category: "辅助工具"
title: "GPT4Free：聚合多家模型服务方的 Python 客户端与本地网关"
name: "GPT4Free"
description: "g4f 把多家可访问的模型服务方聚合成统一接口，覆盖文本、图像、音频与视频生成，可作 Python/JS 库或本地 OpenAI 兼容网关。"
pubDate: 2027-01-02T01:25:00+08:00
author: "AIBOX"
draft: false
tags: ["AI", "LLM", "Python", "API"]
icon: "/icons/gpt4free.png"
---

不想为每家模型服务单独适配 API，又希望在本地起一个统一入口连文本、图像、音频、视频一起调？GPT4Free（g4f）把多家可访问的服务方聚合成一套接口，既能当 Python/JS 客户端库嵌入项目，也能跑成兼容 OpenAI 格式的本地网关。

## 什么是 GPT4Free？

GPT4Free 是 xtekky 主导（主要维护者 hlohaus）开源（GPL-3.0，约 66.7K Star，官网 g4f.dev）的多模型聚合客户端库与本地应用。它把多家可访问的模型服务方聚合成统一调用接口，除文本对话外还覆盖图像、音频与视频生成，并能对接本地推理后端；提供 Interference API（OpenAI 兼容 REST 服务）、Web GUI、`g4f` CLI、Python 同步/异步客户端、浏览器端 JS 客户端与 MCP server，分发含 Docker 镜像与 Windows 单文件 `g4f.exe`。

### 核心优势

1. **多 provider 统一层**：同时适配第三方服务与本地推理后端，一套代码切换
2. **OpenAI 兼容网关**：Interference API 可直接替换现有 OpenAI 端点
3. **模态覆盖全**：文本之外还支持图像、音频、视频生成并可落盘
4. **入口丰富**：Web GUI / CLI / Python / JS / MCP / Docker / 单文件 exe 任选

### 市场定位

多模型调用方案对比：

- **GPT4Free**：社区聚合多服务方，入口与模态最杂，偏个人/实验性使用
- **[LiteLLM](/project/litellm/)**：正规多厂商统一层 + 企业网关治理，适合生产
- **[OmniRoute](/project/omniroute/)**：偏模型路由与免费渠道接入

g4f 的聚合能力强、上手快，但依赖社区适配与第三方服务可用性，生产合规场景更宜用 LiteLLM 这类正规网关。

## 快速上手

### 安装

```bash
pip install -U g4f[all]
# 或 Docker（推荐）
docker run -p 8080:8080 -p 7900:7900 --shm-size="2g" hlohaus789/g4f:latest
```

### Python 调用

```python
from g4f.client import Client

client = Client()
response = client.chat.completions.create(
    model="gpt-4o-mini",
    messages=[{"role": "user", "content": "用一句话介绍你自己"}],
)
print(response.choices[0].message.content)
```

换成 `client.images.generate(...)` 即可生成图片；启动 Web GUI / Interference API 后也可用浏览器或标准 OpenAI SDK 访问本地端点。

## 使用建议

- **优先用 Docker 起本地网关**：省去依赖冲突，还能统一给局域网应用调用
- **生产场景换正规网关**：需要 SLA、计费与合规时用 [LiteLLM](/project/litellm/)
- **看 README 的 LEGAL_NOTICE**：了解使用边界与服务方条款

## 注意事项

- GPL-3.0 许可，二次分发需注意传染性条款
- 官网为 g4f.dev；仓库 `homepage` 指向 Telegram 频道，非项目官网
- 上游服务可用性受第三方策略影响，社区驱动项目不保证稳定

## 总结

GPT4Free 用一套接口把多家模型服务与多模态生成聚合起来，入口形态之全在同类里少见，适合个人实验、快速原型与本地统一网关。但由于依赖社区适配与第三方服务、且为 GPL-3.0，正式生产更推荐 [LiteLLM](/project/litellm/) 等治理完善的方案；仓库附有 Security/Privacy/Takedown 与法律声明，使用前请阅读。

---

*本文最后更新于 2027 年 1 月 2 日*
