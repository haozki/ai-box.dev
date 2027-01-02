---
category: "浏览器"
title: "PageAgent：一行脚本把 GUI Agent 直接注入网页内部"
name: "PageAgent"
description: "阿里巴巴开源的页面内 GUI Agent 库，加一行 script 即用自然语言读 DOM、规划并执行动作，无需后端、扩展或多模态截图。"
pubDate: 2027-01-02T02:03:00+08:00
author: "AIBOX"
draft: false
tags: ["浏览器", "AI", "Agent", "JavaScript", "阿里巴巴", "开源"]
icon: "/icons/page-agent.png"
---

大多数浏览器 Agent 站在页面「外面」，靠调试协议或截图去操作。PageAgent 反过来：加一行脚本，Agent 就住在页面「里面」，用自然语言读 DOM、规划动作并执行，不截图、不用多模态模型，也不用后端或浏览器扩展。

## 什么是 PageAgent？

PageAgent 是 [alibaba/page-agent](https://github.com/alibaba/page-agent)（官网 alibaba.github.io/page-agent，约 29.1K Star，MIT）的页面内 GUI Agent 库。它把 Agent 直接注入网页：一行 `<script>` 接入后，用户说「点登录按钮」「填这张报销单」，Agent 就在页面内读 DOM、规划并执行，天然拥有当前用户权限。方案为纯前端——不需要 Python、无头浏览器或扩展，也不截图、不用多模态模型；页面结构文本化后交给自带 LLM（OpenAI、Claude、Qwen、DeepSeek、Ollama 等），并配 human-in-the-loop 面板在动手前征求确认。

### 核心优势

1. **零后端零扩展**：一行 script 接入，在页面内运行、天然带当前权限
2. **DOM 文本化而非截图**：成本与延迟都低，纯文本模型即可驱动
3. **自带确认面板**：Agent 动手前先征求用户确认，可控性更好
4. **可扩展形态**：可选 Chrome 扩展支持跨标签页，MCP Server（Beta）支持外部控制

### 市场定位

浏览器 Agent 对比：

- **住在页面里**：PageAgent，注入 script、读 DOM、纯文本模型
- **从外驱动浏览器**：[browser-use](/project/browser-use/)、[playwright](/project/playwright/)，经 CDP / 无头浏览器
- **视觉定位**：[midscene](/project/midscene/)，靠截图与视觉模型

给自有 ERP、CRM、管理后台加一个「说一句话就帮你操作」的 AI 副驾，PageAgent 的接入成本极低。

## 快速上手

### 安装

```bash
npm install page-agent
```

### 基本使用

```javascript
import { PageAgent } from 'page-agent'

const agent = new PageAgent({
  model: 'gpt-5.1',
  apiKey: process.env.KEY,
  language: 'zh-CN',
})
await agent.execute('点击登录按钮')
```

## 使用建议

- **嵌入自有后台最划算**：一行脚本就能给内部系统加 AI 副驾
- **保留确认面板**：涉及写操作让用户过目，避免误执行
- **按权限选模型**：纯文本模型即可，敏感数据可接自托管 Ollama

## 注意事项

- 与 browser-use / playwright 的根本区别是「住在页面里」还是「从外向内」，本项不需跨域调试与无头浏览器
- DOM 处理与提示词设计参考了 browser-use
- Chrome 扩展与 MCP Server 仍标注 Beta，生产使用需评估稳定性
- API Key 写在前端需妥善保管，建议经后端代理中转，避免暴露在浏览器里

## 总结

PageAgent 用「注入页面 + DOM 文本化」把 GUI Agent 的成本和接入门槛压到很低，特别适合给自有 Web 系统内嵌 AI 操作能力。它和从外驱动的框架形成互补，代表了浏览器 Agent 的另一条轻盈路线。

---

*本文最后更新于 2027 年 1 月 2 日*
