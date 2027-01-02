---
category: "浏览器"
title: "Browser Use：让大模型直接驱动真实浏览器的开源代理框架"
name: "Browser Use"
description: "约 114K Star 的 Python 框架，把页面状态交给 LLM 自主决定点击、输入与滚动，无需硬编码选择器即可完成多步网页任务。"
pubDate: 2027-01-02T01:51:00+08:00
author: "AIBOX"
draft: false
tags: ["浏览器", "AI", "Python", "自动化", "Agent", "开源"]
icon: "/icons/browser-use.png"
---

传统网页自动化最怕改版：选择器一变，脚本就崩。Browser Use 把决策权交给大模型——它读取页面状态，自己判断下一步点哪儿、填什么、读哪段文字，遇到网站改版或动态加载也能随机应变，是开源圈最热门的 AI 浏览器代理框架之一。

## 什么是 Browser Use？

Browser Use 是 [browser-use/browser-use](https://github.com/browser-use/browser-use)（官网 browser-use.com，约 114.3K Star，MIT）的 Python 框架，让大语言模型直接驱动真实浏览器完成多步任务。它把页面状态交给 agent，由其循环决定点击、输入、滚动与读取，无须硬编码选择器；底层通过 Playwright 启动浏览器，支持 OpenAI / Anthropic / Google 等多模型并允许自带 Key。除 Python API 外还提供 `browser-use open/click/type/screenshot` 等 CLI 命令，云端平台则开放 API / SDK / OpenAPI / MCP server 四种集成方式。

### 核心优势

1. **免选择器自主决策**：靠模型理解页面，应对改版、动态加载与登录态保持
2. **开源免费 + 云端可选**：本地自托管 MIT 免费，云端托管浏览器按量计费含代理与指纹
3. **多模型自带 Key**：主流模型都能接，不绑定单一推理商
4. **双形态与多集成**：CLI 与 Python API 兼备，云端支持 API / SDK / MCP

### 市场定位

浏览器 AI 自动化对比：

- **自主代理框架**：Browser Use，一句任务自主循环决策
- **CLI 工具**：[agent-browser](/project/agent-browser/)，命令式、代理友好
- **薄执行层**：[browser-harness](/project/browser-harness/)，同组织出品，直连 CDP 可自补 helper
- **视觉驱动测试**：[midscene](/project/midscene/)，纯截图定位、跨端覆盖
- **确定性底层**：[playwright](/project/playwright/)，Browser Use 的底层引擎

需要从无 API 的网页门户抽数据、跑预订下单流程，Browser Use 是成熟度与社区活跃度都很高的选择。

## 快速上手

### 安装

```bash
pip install browser-use
```

### 基本使用

在 Python 中创建 agent，给出一句任务后运行：

```python
from browser_use import Agent, Browser

agent = Agent(task="在示例站点查找最便宜的机票", browser=Browser())
```

配合模型对象调用 `asyncio.run(agent.run())`，agent 会通过 Playwright 启动浏览器、读取页面并循环决策，直到任务完成；也可用 `browser-use open https://example.com` 直接打开网页。

## 使用建议

- **明确任务边界**：把目标、约束与完成条件写清，减少模型来回试探
- **自带 Key 控成本**：本地自托管免推理加成，长任务注意 token 消耗
- **登录态任务用真实浏览器**：涉及账号时优先复用已有会话，必要时配合云端持久化

## 注意事项

- 开源库本体 MIT 免费，云端管理平台为付费增值，按量计费
- star 口径以 GitHub 实测为准（约 114.3K），官网首页及第三方旧快照数字略低
- 非 skills 仓库，安装用官方 `pip install browser-use`，不要用 `npx skills add`
- 自主决策存在不确定性，支付、删除等高风险步骤建议设人工确认

## 总结

Browser Use 把「网页操作」从写死流程变成给模型下目标，大幅降低了脆弱界面自动化的维护成本。它既是可以直接落地的工具，也是理解 AI 浏览器代理工作方式的一个绝佳样本。

---

*本文最后更新于 2027 年 1 月 2 日*
