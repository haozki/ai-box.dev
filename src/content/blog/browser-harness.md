---
category: "浏览器"
title: "browser-harness：一条 CDP 连接让 Agent 直连真实浏览器"
name: "browser-harness"
description: "browser-use 团队开源的薄执行层，用一条可编辑的 CDP WebSocket 直连本机 Chrome，Agent 缺什么 helper 就自己补写，让执行能力随任务生长。"
pubDate: 2027-01-02T01:50:00+08:00
author: "AIBOX"
draft: false
tags: ["浏览器", "AI", "CDP", "Agent", "开源"]
icon: "/icons/browser-harness.png"
---

有些浏览器 Agent 框架越封装越厚，遇到框架没预置的操作就只能等更新。browser-harness 反其道而行：不给模型套一层厚抽象，只开一条可编辑的 CDP WebSocket 直连本机 Chrome，让 Agent 直接读写页面；缺函数就自己写进本地工作区，边跑边补。

## 什么是 browser-harness？

browser-harness 是 [browser-use/browser-harness](https://github.com/browser-use/browser-harness)（官网 browser-harness.com，约 18.3K Star，MIT）开源的 Agent 浏览器执行层。它用单条 CDP WebSocket 连接真实浏览器，中间层极薄；自带「自愈」机制——Agent 执行任务时若发现现有 helper 不够用，可直接把缺失函数写进工作区的 `agent_helpers.py` 再继续，不必等待框架发版。项目还能输出 `SKILL.md` 注册为 Claude Code / Codex 等 Agent 的技能，并附带 stdio 形态的 `browser-harness-mcp`，任何 MCP 客户端都能直接驱动浏览器。

### 核心优势

1. **中间层极薄**：模型与浏览器之间只隔一条可编辑的 CDP 连接，无多余抽象
2. **自愈式 helper**：缺什么能力 Agent 自己补写，执行层随任务积累持续增强
3. **多形态接入**：CLI、Skill（SKILL.md）与 MCP server 三条路都通
4. **本地与云端可选**：既用本机浏览器保登录态，也能按名字接入 Browser Use Cloud 远程实例并行扩展

### 市场定位

同组织与同类工具对比：

- **薄执行层**：browser-harness，直连 CDP、Agent 自补 helper
- **完整自动化框架**：[browser-use](/project/browser-use/)，同组织出品，面向自主多步网页任务
- **桥接已登录浏览器**：[browserskill](/project/browserskill/)、[kimi-webbridge](/project/kimi-webbridge/)，强调隔离窗口与人工审批
- **底层引擎**：[playwright](/project/playwright/)，确定性测试底座

想要「模型直接掌控浏览器、还能自己扩展能力」，browser-harness 的薄层设计最灵活。

## 快速上手

### 安装与注册技能

```bash
uv tool install --python 3.12 --upgrade --force browser-harness
browser-harness skill > "${CODEX_HOME:-$HOME/.codex}/skills/browser-harness/SKILL.md"
```

### 连接浏览器

首次在 Chrome 打开 `chrome://inspect/#remote-debugging` 并允许远程调试，然后经管道执行 Python 片段验证连接：

```bash
browser-harness <<'PY'
print(page_info())
PY
```

终端打印出当前页面信息，即表示 Agent 已接管真实浏览器，可继续填表、抓取、上传等任务。

## 使用建议

- **把 README 的 setup prompt 直接交给 Agent**：安装、注册、连调试一步到位
- **善用工作区 helper**：把重复出现的页面操作固化成函数，越用越顺手
- **用 `--doctor` 排障**：连接异常先跑健康检查，再查调试权限

## 注意事项

- 依赖 Chrome/Chromium 远程调试权限，首次勾选为一次性手工步骤；macOS 还需给终端授予辅助功能权限
- 状态文件默认在 `~/.config/browser-harness`，可用 `BH_HOME` 覆盖
- 本地浏览器无需 Browser Use API Key；提供 `telemetry disable` 关闭遥测

## 总结

browser-harness 把「浏览器执行层」做成一条透明、可改写、能自我生长的通道，而不是黑盒框架。对愿意让 Agent 深度接管真实浏览器、又希望保留完全控制权的开发者，这是很值得试的一条路线。

---

*本文最后更新于 2027 年 1 月 2 日*
