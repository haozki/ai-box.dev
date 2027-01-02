---
category: "前端框架"
title: "mo·js：声明式 API 的网页动效工具带"
name: "mojs"
description: "面向网页动效的动态图形库，以声明式 API 定义形状、缓动与时间轴，内置 Burst、ShapeSwirl 等模块，适合按钮反馈、加载动画与粒子微交互。"
pubDate: 2027-01-01T22:41:42+08:00
author: "AIBOX"
draft: false
tags: ["动画", "JavaScript", "动效", "开源"]
icon: "/icons/mojs.png"
---

点赞按钮炸开一朵粒子花、提交表单时图标旋转缩放——这类「点睛」微交互最考验动效库的表达力。mo·js 是专门的动态图形工具带：用声明式 API 描述形状与时间轴，Burst（爆发）、Swirl（旋涡）等特效开箱即用。

## 什么是 mo·js？

mo·js 是开源的网页动效库（约 18.8K Star，MIT，官网 mojs.github.io）。它定位为「动态图形工具带」，以声明式 API 定义形状、缓动、延迟与时间轴，提供 `Shape`、`ShapeSwirl`、`Burst`、`Timeline` 等模块，支持链式播放与回放，内置缓动（easing）与交错（stagger）时间控制，配套 `@mojs/curve-editor` 等可视化曲线调试工具，适合为交互界面制作按钮反馈、加载动画、路径绘制与粒子等细节动效。

### 核心优势

1. **声明式动效对象**：Shape、Burst、Timeline 等模块化表达
2. **特效开箱即用**：粒子爆发、旋涡、路径绘制即取即用
3. **时间轴编排**：链式播放、交错延迟，复杂序列也好组织
4. **配套调试工具**：曲线编辑器可视化调 easing

### 市场定位

浏览器动效方案对比：

- **微交互动效图形**：mo·js，点睛特效表现力最强
- **WebGL 2D 渲染**：[PixiJS](/project/pixijs/)，面向游戏级渲染而非 UI 动效
- **代码编排动画**：[Motion Canvas](/project/motion-canvas/)，面向成片输出
- **CSS 动画**：简单过渡够用，复杂图形动效表达力不足

给产品加「让人愿意多点几下」的反馈动效，mo·js 的模块最对口。

## 快速上手

### 安装

```bash
npm install @mojs/core
```

### 播放一个动画

```js
import mojs from '@mojs/core';

new mojs.Shape({
  shape: 'circle',
  fill: '#22c55e',
}).play();
```

页面元素按设定的时长、缓动与延迟播放形变与位移动画；换成 `Burst` 即可得到粒子爆发效果。

## 使用建议

- **动效服务于反馈**：按钮点击、操作成功等场景使用，别为炫而炫
- **用 Timeline 编排序列**：多个 Shape 串并行播放统一管理
- **曲线编辑器调手感**：easing 是动效灵魂，可视化工具比拍脑袋准

## 注意事项

- 项目维护节奏较慢，重大框架升级时留意兼容性
- 大量粒子动画注意移动端性能，控制元素数量
- API 以英文文档为主，入门建议先跑官方 Demo 站示例
- MIT 许可，商用无障碍

## 总结

mo·js 用声明式模块把网页微交互做成了「特效积木」，Burst 与 Timeline 让粒子动效不再是专业动效师的专利。想给产品加一点灵动的细节，它是最有表现力的轻量选择之一。

---

*本文最后更新于 2027 年 1 月 1 日*
