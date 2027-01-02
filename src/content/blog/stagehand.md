---
category: "浏览器"
title: "Stagehand：在 Playwright 风格 API 上叠加自然语言与自愈选择器"
name: "Stagehand"
description: "Browserbase 开源的浏览器 Agent SDK，用 act/observe/extract/agent 四原语驱动网页，保留确定性 API 并自动修复改版后的选择器。"
pubDate: 2027-01-02T02:08:00+08:00
author: "AIBOX"
draft: false
tags: ["浏览器", "AI", "Agent", "TypeScript", "开源"]
icon: "/icons/stagehand.png"
---

纯自然语言代理不可控，纯选择器脚本又怕改版。Stagehand 走中间路线：保留你熟悉的 Playwright 风格 API，再叠上 act / observe / extract / agent 四个原语，页面改版时自愈选择器自动刷新动作定位，兼顾确定性与灵活性。

## 什么是 Stagehand？

Stagehand 是 [browserbase/stagehand](https://github.com/browserbase/stagehand)（官网 stagehand.dev，约 24K Star，MIT）的浏览器 Agent SDK。它在 Playwright 风格 API 之上叠加自然语言能力，用 **act（执行动作）、observe（观察可交互元素）、extract（结构化抽取）、agent（自主多步）** 四原语驱动网页操作与数据抽取；运行时贴近浏览器（以扩展形式运行，官方称比 Playwright 快 2×、token 省 80%），支持自愈选择器、深度 iframe 与闭包 Shadow DOM，提供 TypeScript / Python / Go 三语言 SDK，并带 WebMCP、域名白黑名单与 OTel tracing。

### 核心优势

1. **四原语 + 确定性 API**：`goto`/`click`/`locator`/`screenshot` 照旧，AI 能力按需叠加
2. **自愈选择器**：站点改版后自动刷新动作定位，无需手改脚本
3. **贴近浏览器运行**：低往返延迟，官方称更快更省 token
4. **三语言 SDK 与 Agent 向特性**：TS / Python / Go 齐备，覆盖深度 iframe、Shadow DOM、tracing

### 市场定位

浏览器 AI 自动化对比：

- **确定性 API + 自愈**：Stagehand，官方定位「Playwright 为测试而生，Stagehand 为 Agent 而生」
- **纯视觉定位**：[midscene](/project/midscene/)，截图驱动、跨端
- **全自主代理**：[browser-use](/project/browser-use/)，一句任务循环决策

想在不放弃确定性控制的前提下给脚本加 AI 弹性，Stagehand 的定位最贴合。

## 快速上手

### 安装

```bash
npm i @browserbasehq/stagehand
# Python
pip install stagehand
```

### 基本使用

```typescript
import { localBrowser, Stagehand } from "@browserbasehq/stagehand";
const browser = await localBrowser.launch();
const sh = await Stagehand.create({ browser });
const page = await browser.context.activePage();
await page.goto("https://news.ycombinator.com");
await sh.act("upvote the top story");
const data = await sh.extract("Extract the top 5 stories", schema);
```

`extract` 按传入 schema 返回结构化 JSON，并可逐步回放核对。

## 使用建议

- **确定性动作仍用原生 API**：`goto`/`click` 能写死的就写死，把 AI 留给易变环节
- **抽取配 schema**：结构化输出比自由文本更稳、更易接下游
- **善用本地浏览器起步**：`localBrowser` 免云端配置，跑通再迁 Browserbase

## 注意事项

- 出品方 Browserbase 是商业云浏览器平台；SDK 为 MIT 开源，可跑云端或本地
- 当前主版本 v4（`@browserbasehq/stagehand`），文档站 docs.stagehand.dev
- 构建在 Playwright 之上，需理解浏览器自动化基本概念
- AI 原语调用会产生模型成本，高频动作尽量用确定性方法替代

## 总结

Stagehand 用「确定性 API + AI 原语 + 自愈选择器」在可控与灵活之间找到了平衡点，让浏览器脚本既保留工程确定性，又能扛住页面改版。对已有 Playwright 脚本、想渐进引入 AI 能力的团队，迁移成本很低。

---

*本文最后更新于 2027 年 1 月 2 日*
