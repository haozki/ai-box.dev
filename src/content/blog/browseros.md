---
category: "浏览器"
title: "BrowserOS：本地优先、可接自有模型的开源 AI 浏览器"
name: "BrowserOS"
description: "基于 Chromium 的开源 AI 浏览器，兼容 Chrome 扩展与登录态，多个 Agent 在独立标签页并行跑网页任务，可接自有 Key 或本地 Ollama。"
pubDate: 2027-01-02T01:52:00+08:00
author: "AIBOX"
draft: false
tags: ["浏览器", "AI", "Chromium", "本地优先", "开源"]
icon: "/icons/browseros.png"
---

闭源 AI 浏览器好用，但模型和浏览数据都绑在厂商云端。BrowserOS 提供了另一条路：基于 Chromium、兼容 Chrome 扩展与登录态，把 Agent 装进每个标签页，会话与历史全部留在本地，还能接自己的 API Key 或本地 Ollama。

## 什么是 BrowserOS？

BrowserOS 是 [browseros-ai/BrowserOS](https://github.com/browseros-ai/BrowserOS)（官网 browseros.com，约 13.6K Star，AGPL-3.0）的开源 AI 浏览器。仓库内含两款产品：**BrowserOS neo** 是 AI agent 驱动的副浏览器，一键导入 Chrome 登录态、并行执行网页任务；**BrowserOS** 是人用浏览器，每个标签页内置 agent，可接自有 API Key 或本地 Ollama。它兼容 Chrome 扩展、书签与密码，通过 MCP 对接 Claude Code / Codex / Cursor / OpenClaw 等编码 Agent，适合想开源替代 Atlas / Comet / Dia 的用户。

### 核心优势

1. **登录态与扩展无缝迁移**：兼容 Chrome 扩展、书签、密码，一键导入
2. **并行 Agent**：多任务在各自标签页同时运行，可实时监看与回放
3. **本地优先、隐私优先**：会话与历史存本地不上传，非 headless、非云浏览器
4. **MCP 对接编码 Agent**：可从 Claude Code / Codex 等直接下达网页任务

### 市场定位

AI 浏览器对比：

- **开源本地优先**：BrowserOS、[ego-lite](/project/ego-lite/)，可接自有模型、登录态真实可用
- **闭源商业**：[Atlas](/project/atlas/)、[tabbit](/project/tabbit/)，开箱即用但绑定厂商服务
- **桥接现有浏览器**：[browserskill](/project/browserskill/)、[kimi-webbridge](/project/kimi-webbridge/)，不换浏览器本体

既要 AI 能力又要数据留在本地，BrowserOS 是开源阵营里完成度较高的一款。

## 快速上手

### 安装

macOS 上可用 Homebrew 安装 neo 版，或从官网下载 macOS / Windows 安装包：

```bash
brew tap browseros-ai/tap && brew install --cask browseros-neo
```

人用版 BrowserOS 可从 releases 下载，或按 README 源码构建（Chromium fork，约需 100GB 磁盘）。

### 基本使用

安装后一键从 Chrome 导入登录态与扩展；在 neo 中连接本地 coding agent，直接在对话里下达网页任务（例如「订最便宜的去伦敦机票」），任务会在独立标签页实时执行或事后回放。

## 使用建议

- **neo 当副浏览器**：让它坐在 Chrome 旁专跑 Agent 任务，主力浏览不受影响
- **隐私敏感场景接本地模型**：用 Ollama 承载推理，页面内容不出本机
- **重要操作看回放**：利用录屏回放审计 Agent 的每一步动作

## 注意事项

- 无官方一键脚本，非 skills 仓库，勿用 `npx skills add`
- 仓库为 monorepo，含 neo 与人用版两款产品，均 AGPL-3.0
- 源码构建 Chromium fork 磁盘开销大，普通用户优先用安装包
- AGPL-3.0 有传染性约束，二次分发需留意合规

## 总结

BrowserOS 把「AI 浏览器」做成可本地掌控的开源方案：真实登录态、并行标签页、MCP 对接一应俱全。对不愿把浏览数据交给云端、又想跟上 Agent 浪潮的用户，它比闭源产品更值得长期投入。

---

*本文最后更新于 2027 年 1 月 2 日*
