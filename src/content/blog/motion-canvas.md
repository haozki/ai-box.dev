---
category: "创作"
title: "Motion Canvas：把动画写成 TypeScript 代码，配实时预览编辑器"
name: "Motion Canvas"
description: "用 TypeScript 生成器函数把动画写成代码并带实时预览编辑器的开源框架，专为矢量信息动画与配音同步设计，可导出图像序列或 FFmpeg 视频。"
pubDate: 2027-01-01T22:00:58+08:00
author: "AIBOX"
draft: false
tags: ["动画", "TypeScript", "视频创作", "可视化", "开源"]
icon: "/icons/motion-canvas.png"
---

用 After Effects 拖时间轴做动画，改动难以复用也无法进 Git；用纯代码写动画，又常常看不到即时效果。Motion Canvas 把两者结合：动画是用 TypeScript 生成器函数写出来的，同时配一个改代码即刷新的实时预览编辑器，既保留了代码的可版本化、可参数化，又有所见即所得的调试体验。

## 什么是 Motion Canvas？

Motion Canvas 是 motion-canvas 开源的动画库与编辑器（约 19.1K Star，MIT，官网 motioncanvas.io）。它用 TypeScript 的生成器函数（`yield*`）描述动画时序，串行与并行编排天然契合动画逻辑，专为矢量信息动画与配音同步设计。编辑器支持实时预览、拖动时间轴与实时改属性，导出可走图像序列（进剪辑软件）或 FFmpeg 直出视频；monorepo 拆成 `core` / `2d` / `ui` / `player` / `vite-plugin` 等包，可按需单独取用。

### 核心优势

1. **动画即代码**：`yield*` 表达时序，天然可版本化、可复用、可参数化
2. **实时预览编辑器**：改代码即热更新，可拖时间轴、实时调属性
3. **双导出路线**：图像序列或 FFmpeg 直接出视频，衔接后期或一步到位
4. **为信息动画与配音同步设计**：做讲解、数据动画时对齐语音更顺手

### 市场定位

代码动画与视频框架对比：

- **TypeScript 生成器函数 + 矢量信息动画**：Motion Canvas，讲解类动画与配音同步见长
- **React 组件出视频**：[Remotion](/project/remotion/)，通用成片、逐帧控制
- **原生 HTML/CSS 写视频**：[HyperFrames](/project/hyperframes/)，贴近 Web 栈
- **无代码对话动效**：[motion-anything](/project/motion-anything/)，给网页加动效

做技术讲解、算法演示这类「矢量信息动画 + 配音」内容，Motion Canvas 的表达方式比通用视频框架更贴合。

## 快速上手

### 脚手架安装

```bash
npm init @motion-canvas@latest
cd <project-path>
npm install
npm start   # 编辑器跑在 http://localhost:9000/
```

需要 Node.js 16 或更高。

### 写第一段动画

编辑 `src/scenes/example.tsx`，在 `makeScene2D(function* (view) {...})` 里添加节点并用 `yield*` 编排动画，保存即热更新预览：

```ts
import { makeScene2D, Rect } from '@motion-canvas/2d';
import { createRef, waitFor } from '@motion-canvas/core';

export default makeScene2D(function* (view) {
  const box = createRef<Rect>();
  view.add(<Rect ref={box} width={160} height={160} fill="#22c55e" radius={12} />);
  yield* box().scale(1.5, 1);
  yield* waitFor(1);
});
```

## 使用建议

- **用 `yield*` 与 `all()` 组织并行**：串行推进叙事、并行处理同时发生的元素，代码更清晰
- **边改边看预览**：编辑器热重载很快，适合反复微调缓动与节奏
- **配音先就位**：把语音时间轴定好再对齐动画，信息动画的节奏感更准

## 注意事项

- 需要一定 TypeScript / 编程基础，非代码向用户上手成本偏高
- 官网规范地址取 `motioncanvas.io`（`motion-canvas.io` 同样可达，按 og:url 约定取前者）
- 定位是「信息型矢量动画」，复杂实拍剪辑或 3D 渲染并非其强项
- 最新版 v3.17.2，最近推送 2026-07-02，维护稳定

## 总结

Motion Canvas 把动画变成可版本管理、可参数化的 TypeScript 代码，又用实时预览编辑器补上了调试体验。对做技术讲解、数据动画的开发者，它是「代码写动画」这条路线里手感很好的一个。

---

*本文最后更新于 2027 年 1 月 1 日*
