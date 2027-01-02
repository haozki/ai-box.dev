---
category: "辅助工具"
title: "magpie：菜单栏统一管理各编码 Agent 的模型与账号，配额耗尽自动切换"
name: "magpie"
description: "yetone 开源的菜单栏 AI 模型路由工具，为 Claude Code、Codex、Gemini CLI 等统一分配模型与账号，经本地网关转发，额度用尽自动切换。"
pubDate: 2027-01-02T01:31:00+08:00
author: "AIBOX"
draft: false
tags: ["AI", "模型路由", "网关", "CLI"]
icon: "/icons/magpie.png"
---

同时用 Claude Code、Codex、Gemini CLI、OpenCode，每个都要各自配模型、管账号，某个额度用尽了还得手动换。magpie 把这些集中到菜单栏一个列表：为每个 Agent 选模型与账号，统一经本地网关转发，某个账号配额耗尽时路由组自动切到下一个，Agent 全程无感。

## 什么是 magpie？

magpie 是 yetone 开源（MIT，约 8.8K Star，官网 usemagpie.ai，Go 编写）的菜单栏 AI 模型管理与路由工具。它把 Claude Code、Codex、Gemini CLI、OpenCode 等编码 Agent 的模型来源集中到一处：同一列表为每个 Agent 选任意模型或供应商，经一个本地网关统一转发；当某账号配额耗尽，路由组自动切换到下一账号或模型，Agent 不报错。支持 API Key、本地模型或已登录的 Claude / ChatGPT / Copilot / Gemini / Grok 订阅全局共用，覆盖 macOS / Windows / Linux（菜单栏、窗口、TUI、Web UI、CLI）及 Docker、Termux。

### 核心优势

1. **一处管所有 Agent**：单一列表选模型，自动改写各 Agent 配置关键字段
2. **供应商全局共用**：API Key、本地模型或已登录订阅一处配置，多 Agent 复用
3. **配额耗尽自动切换**：路由组自动换账号/模型，编码不中断
4. **形态齐全**：菜单栏 / 窗口 / TUI / Web UI / CLI，跨平台含 Docker 与 Termux

### 市场定位

本地模型路由对比：

- **magpie**：菜单栏统一管理多 Agent 的模型与账号，配额自动切换，轻量直观
- **[OmniRoute](/project/omniroute/)**：自托管重网关，带 352 Provider 目录与压缩管线
- **[Codex Router](/project/codex-router/)**：专做外部模型并入 Codex 选择器
- **[OpenRelay](/project/openrelay/)**：聚合本机与各 IDE 免费配额，覆盖面最广

想给多个编码 Agent 集中分配模型与账号，magpie 的菜单栏体验很顺手；与 [cc-switch](/project/cc-switch/) 的「切配置」不同，它偏向「运行时路由与自动切换」。

## 快速上手

### 安装

```bash
curl -fsSL https://usemagpie.ai/install.sh | sh
```

### 使用

启动 magpie，在菜单栏打开 Agents 列表，为每个 Agent 选择要用的模型与账号即可；各 Agent 按所选运行并共享本地网关，额度用尽自动切换。

## 使用建议

- **配好路由组顺序**：把稳定来源排前面、备用排后面，自动切换才平滑
- **订阅与 Key 分开标记**：便于观察哪个来源快耗尽
- **留意合规性**：把已登录订阅经网关共享给第三方 Agent 可能涉及服务条款，自行评估

## 注意事项

- **同名易混**：`Blinue/Magpie`（Windows 窗口超分工具）是无关项目
- 自动改写 Agent 配置文件，升级编码工具后留意路径兼容性
- 创建于 2026-09-23，项目较新、迭代活跃

## 总结

magpie 用「菜单栏一处选模型 + 本地网关 + 配额自动切换」把多编码 Agent 的模型与账号管理理顺了，省去逐个改配置和手动换号的琐碎。它是轻量本地路由的顺手选择；需要压缩管线与超大 Provider 目录可看 [OmniRoute](/project/omniroute/)，聚合 IDE 免费额度可看 [OpenRelay](/project/openrelay/)。

---

*本文最后更新于 2027 年 1 月 2 日*
