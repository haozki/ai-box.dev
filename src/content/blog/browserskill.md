---
category: "浏览器"
title: "BrowserSkill：让编码 Agent 安全操作你已登录的真实浏览器"
name: "BrowserSkill"
description: "腾讯开源的本地桥接层，把 Cursor、Claude Code、Codex 等 Agent 接入已登录浏览器，独立窗口隔离、标签页借用、遇验证码自动暂停交还控制权。"
pubDate: 2027-01-02T01:53:00+08:00
author: "AIBOX"
draft: false
tags: ["浏览器", "AI", "桥接", "Agent", "腾讯", "开源"]
icon: "/icons/browserskill.png"
---

让 AI 操作你已登录的网页，最让人不放心的是两件事：会不会乱点、会不会把账号交出去。BrowserSkill 用一套「独立窗口 + 标签页借用 + 人工接管」机制回应了这两个顾虑——Agent 在可见的独立窗口里干活，复用同 Profile 的登录态，却碰不到你正在浏览的窗口。

## 什么是 BrowserSkill？

BrowserSkill 是 [Tencent/BrowserSkill](https://github.com/Tencent/BrowserSkill)（腾讯开源，约 2.0K Star，MIT）的本地桥接层，把 Cursor、Claude Code、Codex、OpenClaw、WorkBuddy 等 shell 型 Agent 接入你已登录的真实浏览器。它在独立的 Agent Window 中执行，复用同一 Profile 的 Cookie 登录态；标签页须显式「借用」、用完即归还；遇到验证码或确认弹窗即暂停，把控制权交还给人。任意 shell-capable Agent 都能经 `bsk` CLI 使用，不锁定特定客户端。

### 核心优势

1. **Agent Window 隔离**：任务在独立可见窗口运行，不干扰正常浏览
2. **登录态共享**：复用同 Profile Cookie，无需向 Agent 交出账密
3. **标签页 Borrow 机制**：显式借用、用完归还，不碰其他窗口
4. **Human-in-the-loop**：验证码、确认弹窗自动暂停交还控制权，人处理完再续跑

### 市场定位

「Agent 操作真实浏览器」桥接方案对比：

- **独立窗口 + 人工审批**：BrowserSkill、[kimi-webbridge](/project/kimi-webbridge/)，形态最接近
- **共享浏览器的 AI 浏览器**：[ego-lite](/project/ego-lite/)、[browseros](/project/browseros/)，自带浏览器本体
- **薄 CDP 执行层**：[browser-harness](/project/browser-harness/)，直连调试端口、Agent 自补 helper
- **自主代理框架**：[browser-use](/project/browser-use/)，另起浏览器实例循环决策

如果你的核心诉求是「安全地让编码 Agent 用我自己的登录态办事」，BrowserSkill 的隔离与审批设计相当贴合。

## 快速上手

### 安装

```bash
curl -fsSL https://raw.githubusercontent.com/Tencent/BrowserSkill/main/install.sh | sh
bsk --version
```

Windows 用 `irm https://raw.githubusercontent.com/Tencent/BrowserSkill/main/install.ps1 | iex`。另从 Chrome Web Store / Edge Add-ons 装浏览器扩展，再执行 `bsk install-skill` 装入 Agent 技能。

### 基本使用

启动会话后在 Agent 里下达任务，或直接用 CLI 截图：

```bash
bsk session start
bsk screenshot --session <id> --full-page --out page.png
```

在 Agent 中可输入 `/browser-skill open example.com and summarize` 一类的指令，由它在独立窗口复用登录态完成操作。

## 使用建议

- **让审批弹窗替你把关**：涉及删除、支付的操作交给 human-in-loop 暂停确认
- **按需加 `--no-focus`**：不想窗口抢占焦点时启动会话可加该参数
- **配好扩展再装技能**：扩展与 `bsk install-skill` 缺一不可

## 注意事项

- 无独立官网，仓库 homepage 为空，以 GitHub 仓库为准
- 核心 CLI / daemon 用 Rust，扩展用 TypeScript；非 skills 仓库，用官方 install.sh
- 2026 年 6 月新开源，star 数相对较小，以 GitHub 实测为准
- 首次使用需安装浏览器扩展并授权，登录态仅复用本地 Profile

## 总结

BrowserSkill 把「安全可控」放在了设计第一位：独立窗口、标签页借用、敏感步骤人工接管，让编码 Agent 能在真实登录态下干活而不越界。对既有账号体系又想自动化网页操作的用户，这是兼顾效率与安心的务实选择。

---

*本文最后更新于 2027 年 1 月 2 日*
