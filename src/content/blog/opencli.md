---
category: "浏览器"
title: "OpenCLI：把网站与桌面应用统一封装成确定性 CLI"
name: "OpenCLI"
description: "内置 100+ 站点适配器，复用 Chrome 登录态直接取数，还能经 CDP 驱动 Electron 应用，为 AI Agent 提供 skill 与五种输出格式。"
pubDate: 2027-01-02T02:02:00+08:00
author: "AIBOX"
draft: false
tags: ["浏览器", "CLI", "Agent", "自动化", "开源"]
icon: "/icons/opencli.png"
---

让 Agent 读一个网站，与其每次都开浏览器慢慢点，不如直接把它封装成一条确定性命令。OpenCLI 就是这个思路：把网站、浏览器会话、Electron 应用和本地工具统一收进 CLI，内置上百个站点适配器，一行命令拿到榜单、热榜等实时数据。

## 什么是 OpenCLI？

OpenCLI 是 [jackwener/OpenCLI](https://github.com/jackwener/OpenCLI)（官网 opencli.info，约 29.3K Star，Apache-2.0）的浏览器自动化 / CLI 枢纽。它把网站、浏览器会话、Electron 应用与本地工具统一封装成确定性 CLI 接口：内置 100+ 站点适配器（B站、知乎、小红书、微博、Twitter/X、Reddit、HackerNews 等），经 Browser Bridge 扩展 + 本地 daemon 复用 Chrome/Chromium 登录态直接取数，凭证不离开浏览器；还能通过 CDP 后台驱动 Cursor、Codex、Notion 等 Electron 应用。面向 AI Agent 提供 skill，输出支持 table / json / yaml / md / csv 五种格式，并可把本地 CLI 注册进同一发现体系。

### 核心优势

1. **100+ 站点适配器开箱即用**：常见社区与内容平台一行命令取数
2. **复用登录态**：凭证留在浏览器，命令行直接拿已登录会话的数据
3. **桌面应用也能控**：经 CDP 后台驱动 Cursor / Codex / ChatGPT 等 Electron 应用
4. **Agent 与管道友好**：装 skill 后可用自然语言操作，输出统一 `-f json` 便于 jq 与 LLM 消费

### 市场定位

面向 Agent 的浏览器桥接对比：

- **确定性命令枢纽**：OpenCLI，站点适配器 + 统一 CLI 输出
- **命令式浏览器控制**：[agent-browser](/project/agent-browser/)，偏通用导航/交互/提取命令
- **复用登录态的桥接**：[browserskill](/project/browserskill/)、[kimi-webbridge](/project/kimi-webbridge/)，强调独立窗口与人工审批

当你想「把某个已登录网站变成一条可复用、可管道的命令」，OpenCLI 的适配器体系最省事。

## 快速上手

### 安装

需 Node.js ≥ 20.18.1，全局安装后浏览器型命令还需从 Chrome Web Store 装 OpenCLI 扩展：

```bash
node --version
npm install -g @jackwener/opencli
opencli doctor
```

### 基本使用

先看已注册命令，再用适配器取数，加 `-f json` 转机器可读格式：

```bash
opencli list
opencli hackernews top --limit 5
opencli bilibili hot --limit 5 -f json
```

## 使用建议

- **善用 `-f json`**：配合 jq 或交给 Agent，比解析表格文本可靠
- **登录态命令先装扩展**：浏览器型适配器依赖扩展 + daemon，缺一不可
- **高频流程沉淀为命令**：把固定查询封装进同一发现体系，复用性更高

## 注意事项

- npm 包名为 `@jackwener/opencli`（带作用域），与仓库名大小写不同
- 浏览器型命令依赖 Chrome/Chromium + 扩展 + 本地 daemon，才能复用已登录会话
- 适配器由社区维护，站点改版时个别适配器可能短暂失效
- 操作已登录账号注意权限边界与服务条款

## 总结

OpenCLI 把「网站即命令」落到实处：上百个适配器、登录态复用、统一机器可读输出，再加 Agent skill，既适合脚本管道也适合编码代理。它和 agent-browser、BrowserSkill 一起，构成了命令行侧操作真实网页的实用工具箱。

---

*本文最后更新于 2027 年 1 月 2 日*
