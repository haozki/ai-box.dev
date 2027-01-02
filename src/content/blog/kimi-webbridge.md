---
category: "浏览器"
title: "Kimi WebBridge：经 CDP 驱动本机已登录浏览器的 Agent 桥接扩展"
name: "Kimi WebBridge"
description: "月之暗面 Kimi 团队推出的浏览器扩展，开放兼容多家 Agent，经 CDP 复用本机已登录 Chrome/Edge，遇验证码自动暂停交还控制权。"
pubDate: 2027-01-02T01:58:00+08:00
author: "AIBOX"
draft: false
tags: ["浏览器", "AI", "桥接", "Agent", "Kimi"]
icon: "/icons/kimi-webbridge.png"
---

比价、采集、填表这类活儿，难点往往不是「怎么点」，而是「已登录的会话怎么安全复用」。Kimi WebBridge 走的是本机 CDP 桥接：直接操控你已登录的 Chrome/Edge，登录态与 TLS 指纹和真人一致，且向 Claude Code、Cursor、Codex、OpenClaw 等主流 Agent 开放。

## 什么是 Kimi WebBridge？

Kimi WebBridge 是 Moonshot AI（月之暗面）Kimi 团队推出的浏览器桥接扩展（闭源，官网 `kimi.com/features/webbridge`）。它经 CDP 直接驱动本机已登录的 Chrome / Edge，复用 Cookie 完成点击、输入、滚动与内容提取，并开放兼容 Kimi Code、Claude Code、Cursor、Codex、OpenClaw 等 Agent。Agent 在独立的 Agent Window 中操作、被控标签页有专属标记，遇验证码或确认弹窗以内置 human-in-loop 交还控制权；固定网页流程还能沉淀成 CLI 工具复用，避免每次都消耗大模型 Token，全程本地执行不出端。

### 核心优势

1. **复用真实登录态**：已信任设备可绕过二次验证，无需为 Agent 单独登录
2. **多 Agent 开放兼容**：不局限于自家 Kimi Code，主流编码 Agent 都能接
3. **Agent Window 隔离**：不占用鼠标键盘，被控标签页有标记，可随时接管
4. **流程沉淀 CLI**：高频网页操作封装成独立命令，省 token 又稳定

### 市场定位

「Agent 操作用户已登录浏览器」桥接方案对比：

- **扩展 + 本地守护进程**：Kimi WebBridge、[browserskill](/project/browserskill/)（腾讯开源），形态最接近
- **自带共享浏览器**：[ego-lite](/project/ego-lite/)、[browseros](/project/browseros/)，需换浏览器本体
- **另起实例的框架**：[browser-use](/project/browser-use/)，不复用本机登录态

想在现有 Chrome 上让编码 Agent 直接办已登录站点的活，WebBridge 是门槛很低的一条路。

## 快速上手

### 安装

从 Chrome 应用商店安装 Kimi WebBridge 扩展（或手动加载已解压扩展包），再拉起本地守护进程并安装配套 Skill：

```bash
curl -fsSL https://cdn.kimi.com/webbridge/install.sh | bash
```

### 基本使用

向 Agent 下达自然语言任务，例如「在京东和淘宝搜索斐乐帆布鞋，对比价格找出最便宜的」；Agent 会在你已登录的浏览器中跨站打开页面、提取价格与店铺、自动整理成表格，遇验证码自动暂停交人工处理。

## 使用建议

- **把重复流程沉淀成 CLI**：稳定后的比价、采集步骤封装复用，省 token
- **敏感操作保持接管**：支付、删除弹窗交给 human-in-loop 确认
- **只在可信站点使用**：复用真实登录态意味着 Agent 拥有你账号的权限

## 注意事项

- 闭源、无官方主仓库，GitHub 上的同名项目均为第三方衍生，并非官方本体
- 官网是 `kimi.com/features/webbridge` 子页，非独立域名
- 与 Playwright / Puppeteer 本质不同：后者另起独立浏览器，WebBridge 直驱本机已登录浏览器；代价是依赖本机环境，触碰部分站点 ToS 有账号风控风险
- 版本口径不一，以实际安装的扩展与守护进程为准

## 总结

Kimi WebBridge 用本机 CDP 桥接把「真实登录态」和「多 Agent 开放兼容」结合起来，让比价、采集、表单填报这类依赖登录的网页任务变得可行。它和 BrowserSkill 一起，代表了「不换浏览器、让 Agent 借用你的会话」这一实用流派。

---

*本文最后更新于 2027 年 1 月 2 日*
