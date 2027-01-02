---
category: "创作"
title: "html-video：把提示词、文章或仓库交给 Agent，本地渲染成 MP4"
name: "html-video"
description: "本地优先的 HTML 转视频工作台，由编码 Agent 理解素材并逐帧生成 HTML/CSS 分镜，再用 Hyperframes 引擎与 headless Chromium 录制、ffmpeg 编码成 MP4。"
pubDate: 2027-01-01T21:59:23+08:00
author: "AIBOX"
draft: false
tags: ["视频生成", "HTML", "AI Agent", "开源"]
icon: "/icons/html-video.png"
---

用 AI 做视频有两条路：一条是调用视频生成大模型，按秒计费且画面难以精确控制；另一条是把视频当成「一堆会动的网页」，用代码逐帧描述，本地渲染。html-video 走的是后者，并把「写分镜」这一步交给本机编码 Agent，让不懂动画的人也能用一句话或一篇文章产出成片。

## 什么是 html-video？

html-video 是 nexu-io（OpenDesign 团队）开源的本地 HTML 转视频工作台（约 4.6K Star，Apache-2.0）。给它一段提示词、一个文章链接或一个 GitHub 仓库，Studio 先把素材压平成 Markdown，再由本机已登录的编码 Agent 组织分镜、逐帧生成 HTML/CSS 动画，最后用默认的 Hyperframes 引擎配合 headless Chromium 录帧、ffmpeg 编码成本地 MP4。内置 21 套模板，自动探测 14 种编码 Agent，配置 MiniMax Key 后还能加配乐与 TTS 旁白，全程无按次渲染费用。

### 核心优势

1. **三种素材入口**：提示词 / 文章链接 / GitHub 仓库，都能压平成分镜输入
2. **本地渲染零按次费**：Hyperframes 引擎录帧 + ffmpeg 编码，可插拔
3. **14 种编码 Agent 自动探测**：Claude Code、Codex、Cursor、Gemini CLI 等均可驱动
4. **分帧可版本化**：逐帧 HTML 可纳入 Git，便于做自动化出片流水线

### 市场定位

程序化视频工具对比：

- **Agent 分镜 + HTML/CSS 本地出片**：html-video，从内容到 MP4 的一体化工作台
- **HTML/CSS 视频框架**：[HyperFrames](/project/hyperframes/)，本工具默认采用的渲染引擎
- **React 视频框架**：[Remotion](/project/remotion/)，用组件精确控制每一帧
- **给主题自动出片**：[Pixelle-Video](/project/pixelle-video/)，走全自动流水线而非逐帧 HTML

想让「一篇文章自动变成一条讲解视频」，html-video 的内容入口设计比纯代码框架更贴合。

## 快速上手

### 安装运行

```bash
git clone https://github.com/nexu-io/html-video
cd html-video
pnpm install && pnpm -r build
node packages/cli/dist/bin.js studio   # 打开 http://127.0.0.1:3071
```

可先用 `doctor` 子命令检查已安装的渲染引擎与可用 Agent。

### 生成成片

1. 打开本地 Studio，粘贴提示词、文章链接或仓库地址
2. 由 Agent 生成逐帧 HTML 分镜，在预览中检查节奏
3. 需要配音时配置 MiniMax Key 添加背景音乐与 TTS 旁白，最后导出 MP4

## 使用建议

- **文章转视频先做内容裁剪**：把长文压成要点再喂进去，分镜节奏比全文照搬更紧凑
- **用 `doctor` 排查环境**：Chromium、ffmpeg 或 Agent 未就绪时先按提示补齐
- **分镜 HTML 纳入版本管理**：方便对同一条片子反复迭代而不丢历史版本

## 注意事项

- 依赖本机已登录编码 Agent 与 Chromium/ffmpeg，纯云端环境无法直接运行
- 仓库无 Release，官网地址取自仓库 homepage 字段，与 `open-design.ai/html-video` 同域
- 分镜质量取决于 Agent 对素材的理解，复杂长片仍可能需要人工调整关键帧
- 背景音乐与旁白需自备 MiniMax Key，会产生相应服务费用

## 总结

html-video 把「内容 → 分镜 → MP4」整条链收进一个本地工作台，借编码 Agent 省去手写动画的门槛，又借 Hyperframes 保住了零按次费用与可版本化的优势。适合想把文章、文档批量转成视频的创作者。

---

*本文最后更新于 2027 年 1 月 1 日*
