---
category: "浏览器"
title: "Playwright：统一驱动三大引擎的浏览器自动化与端到端测试框架"
name: "Playwright"
description: "微软开源的浏览器自动化框架，一套 API 覆盖 Chromium/Firefox/WebKit 与多种语言，内置自动等待、追踪回放与专用测试 runner。"
pubDate: 2027-01-02T02:05:00+08:00
author: "AIBOX"
draft: false
tags: ["浏览器", "测试", "自动化", "微软", "开源"]
icon: "/icons/playwright.png"
---

端到端测试里最常见的「抖动」，多半来自没等元素就绪就操作、或选择器在不同浏览器表现不一。Playwright 用自动等待、web-first 断言与真实输入管线从源头消除这类问题，一套 API 同时覆盖 Chromium、Firefox 与 WebKit，既做测试，也是众多 AI 浏览器工具的底层引擎。

## 什么是 Playwright？

Playwright 是 [microsoft/playwright](https://github.com/microsoft/playwright)（官网 playwright.dev，约 96.0K Star，Apache-2.0）的浏览器自动化框架，统一驱动 Chromium、Firefox、WebKit，支持 JS/TS、Python、.NET、Java。它内置自动等待、网络拦截、多上下文隔离与追踪回放；提供 `@playwright/test` 专用 runner（web-first 断言、自动重试、并行执行）、Codegen 录制、Inspector 定位器选取与 Trace Viewer 回放，真实浏览器输入管线可穿透 Shadow DOM。同时提供 Playwright MCP server，把浏览器能力暴露给编码 Agent，是 [browser-use](/project/browser-use/)、[agent-browser](/project/agent-browser/) 等上层工具的常用底座。

### 核心优势

1. **跨浏览器 + 跨语言统一 API**：Chromium / Firefox / WebKit 与多语言一致写法
2. **自动等待与 web-first 断言**：从机制上减少测试抖动
3. **完整工具链**：Codegen 录制、Inspector、Trace Viewer 回放排查
4. **多上下文隔离与登录态复用**：多标签页、多用户零开销并行，并支持 MCP 对接 Agent

### 市场定位

浏览器自动化底座对比：

- **跨浏览器多语言**：Playwright，测试与 Agent 双场景主力
- **Chrome/DevTools 纵深**：[puppeteer](/project/puppeteer/)，同源但更偏 Node.js 与 Chrome 专属
- **在其上叠 AI 能力**：[stagehand](/project/stagehand/)、[midscene](/project/midscene/)，保留确定性 API 或纯视觉定位

需要稳定、可回放、跨浏览器的 Web 自动化，Playwright 是事实标准之一。

## 快速上手

### 安装

```bash
npm i playwright
npx playwright install
```

Python 侧用 `pip install playwright` 后 `playwright install` 下载浏览器。

### 基本使用

```javascript
const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://example.com');
  // 自动等待元素可操作后点击
  await page.getByRole('button', { name: 'Search' }).click();
  await browser.close();
})();
```

或用 `npm init playwright@latest` 初始化，编写 `@playwright/test` 的 spec 文件跑完整测试套件。

## 使用建议

- **优先用 role / text 定位器**：贴近用户视角，比 CSS 选择器更抗改版
- **用 Trace Viewer 复盘失败**：`--trace on` 记录完整时间线，排查更快
- **登录态做 storageState**：复用上下文避免每个用例重复登录

## 注意事项

- 许可为 **Apache-2.0**（非 MIT）
- star 以 GitHub 实测为准（约 96.0K），第三方旧快照数字偏低
- 非 skills 仓库，安装用 `npm i playwright` + `npx playwright install`，勿用 `npx skills add`
- 主仓库为 TS/JS 实现，Python/.NET/Java 绑定由官方独立维护

## 总结

Playwright 用自动等待、跨浏览器统一 API 和完整调试工具链，把 Web 自动化从「易碎脚本」变成了可工程化的测试体系。无论是测自己的产品，还是作为 AI 浏览器 Agent 的底层引擎，它都是绕不开的基石。

---

*本文最后更新于 2027 年 1 月 2 日*
