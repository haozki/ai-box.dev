---
category: "创作"
title: "HTML Anything：复用本机编程 Agent，把 Markdown 变成可发布的单文件 HTML"
name: "HTML Anything"
description: "本地运行的 Agent 化 HTML 编辑器，不调云端 API 而是复用已登录的 8 种编程 Agent CLI，用 78 套模板把 Markdown/表格/JSON 渲染成可直接发布的页面。"
pubDate: 2027-01-01T21:59:13+08:00
author: "AIBOX"
draft: false
tags: ["HTML", "内容生成", "AI Agent", "开源"]
icon: "/icons/html-anything.png"
---

把一份 Markdown 或表格变成排版精美的网页，过去要么手调 CSS，要么把内容发给云端模型并承担按次费用。HTML Anything 换了个思路：不联网调 API，而是直接复用你电脑上已经登录好的编程 Agent（Claude Code、Codex、Cursor 等），用内置模板把内容渲染成单文件 HTML，边际成本几乎为零。

## 什么是 HTML Anything？

HTML Anything 是 nexu-io（OpenDesign 团队）开源的本地 HTML 编辑器（约 8.8K Star，Apache-2.0）。它内置 78 套 `SKILL.md` 模板，覆盖杂志文章、演示文稿、简历、海报、小红书卡片、推文卡片、网页原型、数据报告与视频分镜帧等 9 种输出形态。运行时自动探测本机已登录的 8 种编程 Agent CLI，粘贴 Markdown、CSV、Excel 或 JSON 后按 ⌘+Enter，由该 Agent 生成页面并在沙箱 iframe 中通过 SSE 流式实时预览，最后一键导出到微信公众号、X、知乎或下载 HTML / PNG。

### 核心优势

1. **零 API Key、边际成本 $0**：复用本机已登录的编程 Agent，不另付模型费
2. **78 套模板 × 9 种形态**：从长文到小红书卡片、数据报告都有现成版式
3. **流式实时预览**：生成过程经 SSE 写入沙箱 iframe，边出边看
4. **一键多端导出**：微信 CSS 内联、X/微博 2× PNG、知乎公式、单文件 HTML

### 市场定位

内容与页面生成工具对比：

- **本地 Agent 驱动 + 78 套模板**：HTML Anything，适合把结构化内容快速做成成品页面
- **信息图语法引擎**：[Infographic](/project/infographic/)，专注数据到信息图的声明式渲染
- **HTML 转视频**：[html-video](/project/html-video/)，同门项目，把分镜帧渲染成 MP4
- **动效页面**：[motion-anything](/project/motion-anything/)，同生态的对话式动效层

如果你已经装了某个编程 Agent 又常做图文排版，HTML Anything 相当于给它加了一层「成品页面」的外壳。

## 快速上手

### 安装运行

```bash
git clone https://github.com/nexu-io/html-anything
cd html-anything
pnpm install
pnpm -F @html-anything/next dev   # 打开 http://localhost:3000
```

### 生成并导出

1. 浏览器打开后，顶栏会自动探测本机已登录的编程 Agent CLI
2. 选一套模板，粘贴 Markdown 或表格数据
3. 按 ⌘+Enter 生成，在 iframe 中实时查看
4. 一键导出到微信公众号、X、知乎，或下载单文件 `.html` 与高清 PNG

## 使用建议

- **先确认本机 Agent 已登录**：它不自带模型，Agent CLI 没登录就跑不起来
- **结构化数据优先用 CSV/JSON**：做数据报告时把字段整理干净，生成版式更稳定
- **导出前在 iframe 里核对排版**：特别是微信公众号的 CSS 内联效果，避免图片或公式错位

## 注意事项

- 仓库**无 Release**，只跟 `main` 分支持续推送，适合愿意跟进开发版的用户
- 同名项目 `hushicai/html-anything` 是早期 fork 快照，认准 `nexu-io/html-anything`
- 与 [HyperFrames](/project/hyperframes/) 仅同名概念易混：本工具的 `video-hyperframes` 是分镜帧形态，并非 heygen 的 HyperFrames 框架
- 依赖 Node.js / pnpm 环境，技术栈为 Next.js 16 + React 19 + Tailwind v4

## 总结

HTML Anything 用「复用本机 Agent + 模板库」绕开了云端 API 成本，把 Markdown、表格与 JSON 直接变成可发布的多端成品。对已有编程 Agent、又频繁做图文排版的人来说，这是一个顺手且省钱的本地工具。

---

*本文最后更新于 2027 年 1 月 1 日*
