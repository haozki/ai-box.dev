---
category: "Skills&MCP"
title: "Web Access：给 Claude Code 装上完整联网能力"
name: "Web Access"
description: "用三层通道调度、浏览器 CDP 与并行分治，让 Claude Code 具备网页访问、搜索与数据提取的完整联网能力。"
pubDate: 2027-01-01T19:14:48+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Skills", "联网", "浏览器"]
icon: "/icons/web-access.png"
---

Claude Code 擅长读写本地文件，但默认上网能力有限：抓个动态渲染的页面、按不同渠道搜资料、并行提取一批网页，往往束手无策。Web Access 为它补上三层联网通道、浏览器 CDP 控制与并行分治，让终端里的编码助手也能顺畅访问和提取网络内容。

## 什么是 Web Access？

Web Access 是 eze-is 开源的单技能包（约 7.8K Star，skills.sh 安装量约 1.2 万），目标是给 Claude Code 装上完整联网能力。它采用「三层通道调度 + 浏览器 CDP + 并行分治」的架构，支持网页访问、搜索、数据提取等网络操作：按场景选择合适的联网通道，需要渲染页面时接管浏览器，批量提取时并行分治提速。

### 核心优势

1. **三层通道调度**：按目标与场景自动选通道，提高访问成功率
2. **浏览器 CDP 控制**：可操作真实浏览器，应对 JS 动态渲染页面
3. **并行分治**：多页面/多来源提取并行处理，省时
4. **单技能专注**：只解决联网这一件事，职责清晰

### 市场定位

Agent 联网的几种方案：

- **能力增强型**：Web Access，给 Claude Code 补齐网页访问与浏览器控制
- **搜索 API 型**：[tavily-ai-skills](/project/tavily-ai-skills/)，走结构化搜索与提取 API
- **浏览器调试型**：[chrome-devtools-mcp](/project/chrome-devtools-mcp/)，侧重 DevTools 调试与性能诊断
- **社媒舆情型**：[last30days](/project/last30days/)，专做近 30 天多平台调研

想让终端编码 Agent「自己能上网看页面」，Web Access 直接；要稳定结构化搜索结果，Tavily 更可靠。

## 快速上手

### 安装

```bash
npx skills add eze-is/web-access
```

### 访问并提取网页数据

```text
用 web-access 打开这个文档站，提取所有 API 端点和鉴权说明，整理成表格
```

技能会按通道策略访问目标，必要时启用浏览器 CDP 渲染，再并行提取汇总。

## 使用建议

- **明确目标与字段**：说清要提取什么，并行分治才不会抓回一堆无关内容
- **动态页面交给 CDP**：纯静态内容用轻量通道更快，SPA 或需登录的场景再启用浏览器
- **与本地分析配合**：抓到数据后直接交给编码 Agent 做整理、入库或生成代码

## 注意事项

- 浏览器 CDP 需要本机可运行 Chrome/Chromium，并授予相应权限
- 访问外网受网络环境影响，必要时配置代理
- 遵守目标站点的 robots 与使用条款，避免高频抓取

## 总结

Web Access 让 Claude Code 从「只认本地文件」升级为「能自己上网查资料、抓页面」，三层通道与并行分治兼顾成功率与效率。对需要在终端里完成调研与数据提取的开发者，是很实用的能力补丁。

---

*本文最后更新于 2027 年 1 月 1 日*
