---
category: "浏览器"
title: "Puppeteer：Google Chrome 团队出品的 Node.js 浏览器自动化库"
name: "Puppeteer"
description: "通过 DevTools 协议精确控制 Chrome/Chromium，安装即附带 Chrome for Testing，擅长截图、PDF、抓取与 Chrome 扩展测试。"
pubDate: 2027-01-02T02:06:00+08:00
author: "AIBOX"
draft: false
tags: ["浏览器", "Node.js", "自动化", "Google", "开源"]
icon: "/icons/puppeteer.png"
---

需要以代码精确驱动 Chrome、批量生成截图或 PDF、甚至测试 Chrome 扩展时，Puppeteer 是最直接的选项。它由 Google Chrome DevTools 团队维护，通过 DevTools 协议深入控制浏览器，安装即附带 Chrome for Testing，开箱即用。

## 什么是 Puppeteer？

Puppeteer 是 [puppeteer/puppeteer](https://github.com/puppeteer/puppeteer)（官网 pptr.dev，约 95.6K Star，Apache-2.0）的 Node.js 浏览器自动化库，由 Google Chrome DevTools Team 开源。它经 DevTools Protocol 控制 Chrome/Chromium，v23 起通过 WebDriver BiDi 也支持 Firefox；默认无头运行，提供截图与 PDF 生成、表单与 UI 自动化、网页抓取及端到端测试的高层 API，并原生支持 Chrome 扩展测试。另有剥离浏览器下载的 `puppeteer-core`，适合连接远程或自管 Chrome；也提供 Puppeteer MCP server 把能力暴露给编码 Agent。

### 核心优势

1. **安装即用**：默认附带 Chrome for Testing，无需另配浏览器
2. **DevTools 纵深控制**：对 Chrome 的底层能力强，精确控制视口、样式与协议
3. **Chrome 扩展测试原生支持**：这是 Playwright 不覆盖的场景
4. **puppeteer-core 灵活接入**：连接已有或远程 Chrome，适合容器与自管环境

### 市场定位

浏览器自动化库对比：

- **Chrome 纵深 + Node.js**：Puppeteer，DevTools 协议与扩展测试见长
- **跨浏览器 + 多语言**：[playwright](/project/playwright/)，由 Puppeteer 前核心成员在微软创建，同源而更全能
- **AI 驱动代理**：[browser-use](/project/browser-use/)、[stagehand](/project/stagehand/)，多基于 Playwright，Puppeteer 为可选底座

若场景锁定 Chrome 且看重 DevTools 集成或扩展测试，Puppeteer 依然很趁手。

## 快速上手

### 安装

```bash
npm i puppeteer
```

### 基本使用

```javascript
import puppeteer from 'puppeteer';

const browser = await puppeteer.launch();
const page = await browser.newPage();
await page.goto('https://example.com');
await page.screenshot({ path: 'example.png' });
await browser.close();
```

连接已有 Chrome 时用 `puppeteer-core` 并指定 `executablePath` 或 `browserURL`。

## 使用建议

- **截图/PDF 渲染优先用它**：视口与样式控制精细，报告批量生成稳定
- **容器部署选 puppeteer-core**：配合自管 Chrome，省去重复下载
- **跨浏览器需求转 Playwright**：需要 Firefox/WebKit 或多语言时换用同源兄弟项目

## 注意事项

- 许可为 **Apache-2.0**（非 MIT）
- star 以 GitHub 实测为准（约 95.6K），第三方旧快照偏低
- 非 skills 仓库，用 `npm i puppeteer`，勿用 `npx skills add`
- 仓库由旧址 `GoogleChrome/puppeteer` 迁入 `puppeteer/puppeteer`

## 总结

Puppeteer 把 Chrome 的 DevTools 能力包装成简洁的 Node.js API，在截图、PDF、抓取与扩展测试上依旧是第一梯队。它与 Playwright 同源而分工不同：认准 Chrome 就用 Puppeteer，要跨浏览器再看 Playwright。

---

*本文最后更新于 2027 年 1 月 2 日*
