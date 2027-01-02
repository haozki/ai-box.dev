---
category: "浏览器"
title: "agent-browser：给 AI 代理用的浏览器自动化命令行工具"
name: "agent-browser"
description: "Vercel Labs 开源的浏览器自动化 CLI，把无头 Chromium、真实 Chrome 与云托管远程浏览器收进一套命令里，让代理用几行命令完成打开页面、交互与数据提取。"
pubDate: 2027-01-02T01:48:00+08:00
author: "AIBOX"
draft: false
tags: ["浏览器", "AI", "自动化", "CLI", "Agent Skill", "开源"]
icon: "/icons/agent-browser.png"
---

让 AI 代理操作网页，最省事的形态往往不是一整套 Python 框架，而是一组语义清晰、能被 shell 直接调用的命令。agent-browser 就是这样一个工具：Vercel Labs 把它做成面向代理的浏览器 CLI，打开、点击、提取、管 Cookie 都有对应子命令，代理不用自己写脚本就能跑通网页流程。

## 什么是 agent-browser？

agent-browser 是 [vercel-labs/agent-browser](https://github.com/vercel-labs/agent-browser)（官网 agent-browser.dev，约 36.3K Star）提供的浏览器自动化命令行工具，同时以 Agent Skill 形态分发（skills.sh 安装量约 46 万）。它支持三种浏览器模式：无头 Chromium、带本地配置文件的真实 Chrome、以及带代理配置的云托管远程浏览器；内置 15 类以上命令，覆盖导航、页面检查、交互、数据提取、Cookie 管理与 JavaScript 执行。因为输出面向机器读取，特别契合在终端里工作的编码代理。

### 核心优势

1. **三种浏览器模式按需切换**：无头跑批量、真实 Chrome 复用登录态、远程浏览器做隔离或并发
2. **15+ 命令类别**：导航、检查、交互、提取、Cookie、JS 执行一套齐全，语义直观
3. **CLI 优先、代理友好**：命令式调用天然适配 shell 型 Agent，不必 Learning 一整套库 API
4. **Skill 分发**：`npx skills add` 一行把用法说明装进代理的技能目录

### 市场定位

浏览器自动化工具对比：

- **CLI 型代理工具**：agent-browser，命令式、多浏览器模式，TypeScript/skill 形态
- **Python 代理框架**：[browser-use](/project/browser-use/)，给 agent 一句任务自主循环决策
- **薄执行层**：[browser-harness](/project/browser-harness/)，一条 CDP WebSocket 直连本机 Chrome
- **底层自动化引擎**：[playwright](/project/playwright/)、[puppeteer](/project/puppeteer/)，确定性的测试与抓取底座

想要「让终端里的代理快速操作网页」，agent-browser 的命令行形态最轻量。

## 快速上手

### 安装

通过 skills 安装并附带浏览器能力：

```bash
npx skills add https://github.com/vercel-labs/agent-browser --skill agent-browser
```

### 基本使用

打开目标页面，再调用提取命令抓取正文或结构化数据：

```bash
agent-browser open https://example.com
```

其余交互、Cookie、JS 执行等子命令可按 `agent-browser --help` 查看；需要登录态时切到真实 Chrome 模式，需要并发与隔离时切到云托管模式。

## 使用建议

- **先无头后真实**：调试流程用无头 Chromium，涉及登录态再切真实 Chrome 配置
- **批量任务用远程模式**：把并发与代理 IP 交给云端，避免本机浏览器被拖慢
- **交给代理时配好 Skill**：装好 skill 后代理能直接查到命令清单，减少试错

## 注意事项

- 与 browser-use 形态接近但实现语言不同：本项目是 TypeScript CLI 工具，browser-use 是 Python 库
- 真实 Chrome 模式会用到本地用户配置，注意账号权限与隐私边界
- 云托管远程浏览器为增值能力，涉及网关与计费，以官方文档为准

## 总结

agent-browser 把浏览器自动化压缩成一组代理易用的命令，并在无头、真实与远程三种模式间留出切换空间。对于习惯在终端驱动 Agent 的开发者，它是比引入重型框架更快上手的一条路径。

---

*本文最后更新于 2027 年 1 月 2 日*
