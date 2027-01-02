---
category: "内容分发"
title: "SyncCaster：采集网页或自写文章，统一转 Markdown 同步 17+ 博客平台"
name: "SyncCaster"
description: "Chrome 扩展，把网页采集或内置编辑器写作的内容统一转为 Markdown，一键同步到掘金、CSDN、知乎、公众号等 17+ 平台。"
pubDate: 2027-01-01T19:36:00+08:00
author: "AIBOX"
draft: false
tags: ["浏览器", "多平台分发", "Markdown"]
icon: "/icons/synccaster.png"
---

看到一篇好文章想转到自己的多个博客，或者写完一篇 Markdown 想发到掘金、CSDN、知乎、公众号——SyncCaster 把「采集 / 写作 → 统一转 Markdown → 一键同步」做成一条流水线，还在扩展里内置了支持公式与图表的 Markdown 编辑器，数据全部留在本地。

## 什么是 SyncCaster？

SyncCaster 是 RyanYipeng 开源的 Chrome 扩展（MIT 许可，约 508 Star，官网 ryanyipeng.github.io/SyncCaster，最新版 v2.0.7）。它既可从任意网页采集文章，也可在内置编辑器自撰写，内容统一转换为 Markdown 后通过 DOM 自动化同步到掘金、CSDN、知乎、微信公众号等 17+ 博客平台。内置编辑器支持实时预览、代码高亮、LaTeX 公式（KaTeX）与 Mermaid 图表；采集基于 AST 规范化（CanonicalAST），文章、账号与任务数据存于本地 IndexedDB，不经过任何服务器。

### 核心优势

1. **采集 + 编辑双入口**：网页采集或内置写作，统一规范化为 Markdown
2. **内置强编辑器**：实时预览、代码高亮、KaTeX 公式与 Mermaid 图表
3. **账号与任务管理**：自动检测登录态、Cookie 过期预警、发布队列、进度跟踪与失败重试
4. **插件化平台适配**：`BaseAdapter` / `PlatformAdapter` 扩展点，社区可贡献新平台
5. **数据本地化**：IndexedDB + 本地运行，文章不经服务器

### 市场定位

Markdown 文章同步扩展对比：

- **采集 + 自写一体型**：SyncCaster，AST 规范化 + 内置编辑器 + 任务队列
- **编辑器绑定型**：[COSE](/project/cose/)，依赖 doocs/md
- **平台覆盖广型**：[Wechatsync](/project/wechatsync/)，29+ 平台并带 CLI/MCP

既要采集网页又要自己写、还看重公式图表与任务重试，SyncCaster 功能较完整；追求最多平台数或 CLI/MCP 接入，Wechatsync 更合适。

## 快速上手

### 安装

下载 Release 预构建包，在 `chrome://extensions` 开发者模式加载 `apps/extension/dist`；或从源码构建：

```bash
git clone https://github.com/RyanYipeng/SyncCaster.git
cd SyncCaster
pnpm install
pnpm build
```

### 采集或写作并同步

1. 在浏览器登录目标平台
2. 打开任意文章页用扩展采集（或直接在内置编辑器写作）
3. 在发布面板勾选目标平台并执行同步

文章以 Markdown 形式同步到各平台编辑器，图片自动上传，进度与失败重试可在任务中心查看。

## 使用建议

- **先规范采集结果**：网页来源排版各异，同步前在内置编辑器过一遍公式、图表与图片
- **留意 Cookie 预警**：账号过期前及时刷新，避免发布队列集中失败
- **用任务日志排查**：失败时看详细日志，多为目标平台登录态或字段限制问题

## 注意事项

- 技术栈为 Vue 3 + TypeScript + Vite + pnpm monorepo，扩展为 Manifest V3；已在 Chrome 应用商店上线
- 仓库另有 `apps/agent-bridge` 与 `synccaster-skill`，但均需依赖扩展本体桥接，**不能脱离浏览器独立运行**
- 同步依赖 DOM 自动化，目标平台改版时适配器可能需要更新

## 总结

SyncCaster 用「AST 规范化 + 内置 Markdown 编辑器 + 任务队列」把文章采集与多平台同步做得清晰可控，且全程本地、数据不外泄。对经常搬运或分发技术文章的博主，是一款注重工程质量的工具。

---

*本文最后更新于 2027 年 1 月 1 日*
