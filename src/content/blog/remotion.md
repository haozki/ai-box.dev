---
category: "创作"
title: "Remotion：用 React 写视频，逐帧精确控制的编程式视频框架"
name: "Remotion"
description: "把时间轴、动画与转场写成 React 组件，用 useCurrentFrame 逐帧控制画面的开源视频框架，配套官方 skills 供 AI 编程 Agent 直接出片。"
pubDate: 2027-01-01T22:01:36+08:00
author: "AIBOX"
draft: false
tags: ["视频生成", "React", "开发者工具", "AI Agent"]
icon: "/icons/remotion.png"
---

前端开发者最熟悉的是组件和状态，而视频本质上是「随时间变化的一帧帧画面」。Remotion 把这两者接了起来：用 React 组件描述视频，用 `useCurrentFrame()` 拿到当前帧号来驱动动画，再由命令行渲染成 MP4。对写惯了 React 的人来说，这是最顺手的程序化出片方式。

## 什么是 Remotion？

Remotion 是 remotion-dev 开源的编程式视频框架（约 59.1K Star，skills.sh 安装量约 33.9K，官网 remotion.dev）。它把时间轴、动画、转场写成 React 组件，`useCurrentFrame` 提供逐帧精确控制，配套完整渲染管线：序列帧、转场、音频、字幕与 3D（`@remotion/three`）一体化。官方还维护 `remotion-dev/skills`，供 Claude Code、Codex 等 AI 编程 Agent 直接调用出片，适合批量、可版本化地生产产品宣传片、动态字幕与数据可视化短片。

### 核心优势

1. **React 组件即视频**：前端技术栈零迁移成本，组件可复用
2. **逐帧精确控制**：`useCurrentFrame` + `interpolate` 精确编排每一帧
3. **完整渲染管线**：序列帧、转场、音频、字幕、3D 一体，命令行直出 MP4
4. **Agent 友好**：官方 skills 让编程 Agent 直接生成并渲染视频

### 市场定位

程序化视频框架对比：

- **React 组件表达画面**：Remotion，React 团队首选、逐帧控制强
- **原生 HTML/CSS 写视频**：[HyperFrames](/project/hyperframes/)，更贴近纯 Web 栈
- **TypeScript 生成器函数**：[Motion Canvas](/project/motion-canvas/)，偏矢量信息动画与配音同步
- **HTML 分镜工作台**：[html-video](/project/html-video/)，把 HyperFrames 包成一体化产品

团队已在 React 体系内、需要精确控制每一帧时，Remotion 是这套路线里最成熟的选择。

## 快速上手

### 安装或初始化模板

```bash
npm install remotion @remotion/cli
# 或初始化模板项目
npx create-video@latest
```

### 渲染一个组件

组件内通过 `useCurrentFrame()` 获取当前帧序号，用 `interpolate` 驱动动画，再渲染为 MP4：

```tsx
import { useCurrentFrame, interpolate } from 'remotion';

export const MyVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 30], [0, 1]);
  return <div style={{ opacity, fontSize: 64 }}>Hello Remotion</div>;
};
```

```bash
npx remotion render src/index.ts MyVideo out/video.mp4
```

## 使用建议

- **用 `<Sequence>` 拆分镜头**：每个镜头一个组件，便于复用与并行开发
- **参数化内容进 `defaultProps`**：把文案、数据做成属性，才能批量套模板出片
- **Agent 场景装官方 skills**：让 Claude Code / Codex 按最佳实践生成组件与渲染命令

## 注意事项

- **许可需留意**：GitHub API 返回 `NOASSERTION`；核心以 Apache-2.0 发布，但附带商业使用限制——年收入超 100 万美元的闭源产品需购买商业许可并保留署名，个人与非商业用途免费
- 与 Skills&MCP 分类里的 `remotion-best-practices`（官方 skills 档案）是两回事，本页讲框架本体
- 渲染较吃 CPU/内存，长片或高分辨率建议做好缓存与并发规划
- 需要 React 与 Node.js 基础，非前端用户上手门槛偏高

## 总结

Remotion 把「写视频」变成「写 React 组件」，用逐帧控制和完整渲染管线换来精确与可复现，加上官方 skills 又能接进 AI Agent 流水线。对前端团队做自动化、批量化视频生产，它是最成熟的方案之一。

---

*本文最后更新于 2027 年 1 月 1 日*
