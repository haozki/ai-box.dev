---
category: "内容分发"
title: "MultiPost：一次编辑把图文视频发到 10+ 社交平台的开源扩展"
name: "MultiPost"
description: "支持 Chrome/Edge 的开源社交分发扩展，免登录免 API Key 一键发布多平台，并提供扩展 API 与 RESTful API。"
pubDate: 2027-01-01T19:35:31+08:00
author: "AIBOX"
draft: false
tags: ["浏览器", "多平台分发", "API"]
icon: "/icons/multipost.png"
---

运营社交媒体时，同一条动态往往要发到知乎、微博、小红书、抖音等好几个平台，每个平台又各有字数、话题标签的规矩。MultiPost 是一款开源浏览器扩展，一次编辑就能把文字、图片、视频发到 10+ 平台，还自动按平台特性适配格式，并提供两套编程接口供自动化调用。

## 什么是 MultiPost？

MultiPost 是 leaperone（UnderSky）开源的浏览器扩展（约 3.6K Star，Apache-2.0，官网 multipost.app），支持 Chrome 与 Edge。它让用户一次编辑就把文字、图片、视频发布到知乎、微博、小红书、抖音等 10+ 平台，免登录、免注册、免 API Key（依托浏览器平台登录态）。除手动操作外还提供两套编程接口：供 Web 应用内调用的扩展 API，与供脚本/服务端调用的 RESTful API，并附在线文章编辑器 `multipost.app`。最新版 v1.5.0（2026-09-28），技术栈为 Plasmo + pnpm。

### 核心优势

1. **双 API 接口**：扩展 API + RESTful API，便于接入自动化流程
2. **自动适配平台特性**：如微博字数限制、小红书话题标签等
3. **内容抓取能力**：网页阅读器（输出 Markdown / JSON）、搜索引擎结果与社媒内容
4. **数据分析**：追踪内容在不同平台的表现
5. **配套在线编辑器**：`multipost.app` 可直接写作并发布

### 市场定位

社交分发与文章同步工具各有侧重：

- **社交内容分发型**：MultiPost，文字/图片/视频通吃，强调免 Key 与双 API
- **文章同步型**：[Wechatsync](/project/wechatsync/)、[COSE](/project/cose/)、[SyncCaster](/project/synccaster/)，主打 Markdown 文章的样式保真
- **海外排期型**：[Postiz](/project/postiz/)，面向海外平台定时发布与数据分析

发图文视频动态、看重编程接口，选 MultiPost；以长文/Markdown 同步为主，选文章同步类。

## 快速上手

### 安装扩展

从 Chrome 应用商店或 Edge 加载项商店搜索「MultiPost」安装（推荐）。源码构建：

```bash
pnpm i
pnpm dev     # 开发模式，在 chrome://extensions 加载 build/chrome-mv3-dev
pnpm build   # 生产构建，产物在 build/
```

开发需 Node 20+、pnpm 9。

### 一键发布

安装扩展并在浏览器登录各平台后，打开扩展或官方在线编辑器填写内容，勾选目标平台即可一键发布；程序化调用则按文档使用扩展 API 或 RESTful API。

## 使用建议

- **用商店版获得完整能力**：本仓库是开源快照，商店版由主仓库构建并包含未公开的 Agent 模块
- **自动化走 RESTful API**：需要定时或批量发布时，用 API 配合脚本比点界面更稳
- **善用格式适配**：发布前确认自动转换后的话题标签与字数是否符合预期

## 注意事项

- 本仓库为 **开源快照**：仅维护 Apache-2.0 开源部分，不运行发布流水线；商店版的 Agent 模块未在本仓库公开
- 文档含中/英/日/法/韩五种语言；另有配套仓库 `leaperone/multipost-wechat-markdown-editor`
- 依赖浏览器登录态，平台登录过期需重新登录

## 总结

MultiPost 把「一次编辑、多社交平台发布」做成免 Key、带双 API 的开源扩展，兼顾手动与自动化场景。对个人创作者和希望把分发接入脚本的开发者，都是一款灵活的选择。

---

*本文最后更新于 2027 年 1 月 1 日*
