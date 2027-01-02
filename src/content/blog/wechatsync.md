---
category: "内容分发"
title: "Wechatsync：29+ 平台文章一键同步草稿箱，带 CLI 与 MCP"
name: "Wechatsync"
description: "开源 Chromium 扩展，把公众号文章、Markdown 或网页正文一键推送到 29+ 平台草稿箱，v2 另提供 CLI、MCP 与 Claude Code Skill。"
pubDate: 2027-01-01T19:36:01+08:00
author: "AIBOX"
draft: false
tags: ["浏览器", "多平台分发", "Markdown", "MCP"]
icon: "/icons/wechatsync.png"
---

「文章同步助手」Wechatsync 是内容分发圈里的老牌开源扩展：把公众号文章、Markdown 文稿或任意网页正文提取后，一键推送到 29 多个平台的草稿箱，图片自动转存、样式自动适配。v2 之后又补上 CLI、MCP Server 与 Claude Code Skill，让同步能力可以直接接入 AI 工作流。

## 什么是 Wechatsync？

Wechatsync 是独立开发者 fun 开源的 Chromium 浏览器扩展（约 6.4K Star，GPL-3.0，官网 wechatsync.com）。它基于浏览器登录态运行，把公众号文章、Markdown 或网页正文一键推送到知乎、头条、掘金、CSDN、小红书等 29+ 平台草稿箱，也支持 WordPress、Typecho 等自建站。图片会自动转存到目标平台图床，Markdown 平台输出 Markdown、富文本平台输出 HTML；另提供网页转 Markdown（智能提取正文、过滤广告、图片本地化打包 ZIP）。v2 提供 `@wechatsync/cli`、Anthropic MCP Server、Claude Code Skill 与 OpenClaw（ClawHub）三套 AI 接入方式。

### 核心优势

1. **覆盖 29+ 平台**：主流自媒体、技术社区、财经、海外 X，以及 WordPress/Typecho 自建站
2. **图片与样式自动迁移**：图片转存目标图床、按平台输出 Markdown 或 HTML
3. **网页转 Markdown**：正文提取去噪，图片本地化打包
4. **三套 AI 接入**：CLI、MCP Server、Claude Code Skill，可进 AI 工作流
5. **草稿箱设计**：同步到草稿而非直接发布，保留人工确认环节

### 市场定位

文章同步工具横向对比：

- **平台最广 + AI 接入**：Wechatsync，29+ 平台 + CLI/MCP/Skill
- **编辑器集成**：[COSE](/project/cose/)（doocs/md）、[SyncCaster](/project/synccaster/)（采集+编辑）
- **社交图文视频**：[MultiPost](/project/multipost/)，双 API 面向社交平台

若你最看重平台覆盖面，又希望通过命令行或 MCP 让 Agent 帮你同步，Wechatsync 是这批工具里最接近「全能」的选择。

## 快速上手

### 安装扩展

Chrome 网上应用店搜索「文章同步助手」安装（可自动更新）；或下载 Release 解压后在 `chrome://extensions` 加载已解压扩展；也可源码构建 `pnpm install && pnpm build`。

### 图形界面或命令行同步

图形界面：登录目标平台后打开要同步的文章页，点扩展图标勾选平台同步。

命令行（需先在扩展设置启用「MCP 连接」取得 Token）：

```bash
npm install -g @wechatsync/cli
export WECHATSYNC_TOKEN="你的token"
wechatsync sync article.md -p zhihu,juejin,csdn
```

## 使用建议

- **把「同步草稿」当默认工作流**：各平台后台确认排版与合规后再发布，避免一键群发风险
- **自动化用 CLI + Token**：批量同步时把 Token 存进环境变量，别硬编码进脚本
- **网页转 Markdown 先本地打包**：需要归档时利用 ZIP 导出把图片一并留存

## 注意事项

- 同步结果是**草稿而非直接发布**，这是有意设计
- Releases 长期停在 1.0.10（2021），实际最新版为 **v2.0.9（2026-03-24）**，版本以 CHANGELOG 与官网为准
- 小红书、抖音、头条等适配器在私有 submodule（`wechatsync-private-adapters`），仅公开部分可自行审计
- 依赖浏览器 Cookie 维持登录态，无 refresh token，过期需重登；仅支持文字与图片，不支持音视频

## 总结

Wechatsync 凭借 29+ 平台覆盖、图片样式自动迁移与 v2 的 CLI/MCP/Skill 接入，成为文章多平台同步里能力最全的开源方案之一。接受「先入草稿、人工确认」的节奏，它能显著减轻多端发布的重复劳动。

---

*本文最后更新于 2027 年 1 月 1 日*
