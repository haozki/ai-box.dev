---
category: "Skills&MCP"
title: "Chrome DevTools MCP：让编码 Agent 直接调试浏览器"
name: "Chrome DevTools MCP"
description: "Google 官方 MCP 服务与技能集合，把 Chrome DevTools 的调试、性能、无障碍与内存分析能力交给编码 Agent。"
pubDate: 2027-01-01T19:11:48+08:00
author: "AIBOX"
draft: false
tags: ["AI", "MCP", "Skills", "Chrome", "调试"]
icon: "/icons/chrome-devtools-mcp.png"
---

AI 写完前端代码，怎么知道页面到底有没有错位、LCP 是不是超标、控制台有没有报错？过去得人来开 DevTools 截图、看日志再贴给 AI。Chrome DevTools MCP 把这套浏览器调试能力直接对接给编码 Agent，让它自己打开页面、查问题、验证修复。

## 什么是 Chrome DevTools MCP？

Chrome DevTools MCP 是 Google ChromeDevTools 团队开源的 MCP 服务与技能集合（约 44K Star），让 Claude Code、Cursor、Codex 等编码 Agent 通过 MCP 协议调用 Chrome DevTools 能力。它附带 6 个子技能：`chrome-devtools`、`chrome-devtools-cli`、`a11y-debugging`（无障碍）、`debug-optimize-lcp`（优化最大内容绘制）、`troubleshooting`（排障）与 `memory-leak-debugging`（内存泄漏）。

### 核心优势

1. **官方出品**：来自 Chrome DevTools 团队，能力贴合真实浏览器调试
2. **覆盖多类问题**：布局、性能、无障碍、内存泄漏、控制台排障一站式
3. **闭环验证**：Agent 不仅能定位问题，改完还能重新打开页面复核效果
4. **主流助手通用**：支持 Claude Code、Cursor、Codex 等，配合 MCP 生态使用

### 市场定位

浏览器与 Web 质量相关技能可分两类：

- **调试诊断型**：如 Chrome DevTools MCP，连上真实浏览器查运行时问题
- **规范审计型**：如 [web-quality-skills](/project/web-quality-skills/)、[ui-skills](/project/ui-skills/)，基于 Lighthouse 与规则做静态/审计式优化

排查「页面为什么白屏、为什么卡、按钮为什么点不动」用 Chrome DevTools MCP；系统性提升 SEO、无障碍与性能评分，则配合 web-quality-skills 更全面。检索代码库结构的问题可交给 [codegraph](/project/codegraph/)。

## 快速上手

### 安装技能与配置 MCP

```bash
npx skills add chromedevtools/chrome-devtools-mcp
```

同时按仓库说明在宿主 Agent 的 MCP 配置中添加 `chrome-devtools-mcp` 服务，并让本机 Chrome/Chromium 可被启动。

### 让 Agent 调页面问题

```text
用 chrome-devtools 打开 http://localhost:3000，
检查控制台报错和移动端下的布局溢出，并给出修复建议
```

Agent 会启动浏览器、读取控制台与 DOM 状态，定位问题后再改代码、刷新页面验证。

## 使用建议

- **先起本地服务**：调试前确保目标页面可访问，本地开发服务器最方便反复验证
- **问题说具体**：指明视口尺寸、复现步骤或关注指标（如 LCP、内存增长），能显著缩短排查路径
- **与性能优化技能联用**：先靠本技能定位瓶颈，再按 [web-quality-skills](/project/web-quality-skills/) 的规范系统优化

## 注意事项

- 需要本机可运行 Chrome/Chromium，且 Agent 需被授予启动浏览器与外部命令的权限
- 避免在生产环境或含敏感登录态的浏览器配置下直接调试，注意数据与账号安全
- 性能数据受本机负载与网络波动影响，建议多次测量取稳定值

## 总结

Chrome DevTools MCP 把「开浏览器查问题」这一步交还给 AI，让前端调试从「人截图、AI 猜」变成「AI 自查、自改、自验」。做 Web 开发的读者，它是补齐 Agent 运行时感知能力的关键一环。

---

*本文最后更新于 2027 年 1 月 1 日*
