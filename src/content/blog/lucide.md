---
category: "前端框架"
title: "Lucide：Feather Icons 的社区继任者，1600+ 统一描边图标"
name: "Lucide"
description: "社区维护的开源 SVG 图标库，1600+ 枚图标统一 24×24 网格与描边风格，官方包覆盖 React/Vue/Svelte/Astro 等框架，附 Figma 插件。"
pubDate: 2027-01-01T22:40:51+08:00
author: "AIBOX"
draft: false
tags: ["图标", "SVG", "设计", "开源"]
icon: "/icons/lucide.png"
---

Feather Icons 停止活跃维护后，社区在它基础上接棒了——这就是 Lucide。它保留了 Feather 标志性的 24×24 细线条风格，把图标量扩展到 1600+，并为几乎所有主流框架提供官方包，如今已是现代 Web 界面最常用的线条图标库之一。

## 什么是 Lucide？

Lucide 是 lucide-icons 社区维护的开源 SVG 图标库（约 24.9K Star，ISC 许可，官网 lucide.dev）。它提供 1600 余枚风格统一的矢量图标，全部基于 24×24 网格与一致描边风格；官方为 React、Vue、Svelte、Solid、Preact、Angular、Astro 及 React Native 提供独立包，另有 `lucide-static` 纯 SVG 包与图标字体，并附 Figma 插件供设计端直接取用。

### 核心优势

1. **风格高度统一**：24×24 网格 + 统一描边，混排不违和
2. **框架包最全**：React/Vue/Svelte/Solid/Preact/Angular/Astro/RN 官方维护
3. **属性化定制**：`size`、`color`、`strokeWidth` 直接调整
4. **设计端友好**：Figma 插件 + tree-shaking 按需打包

### 市场定位

图标库对比：

- **线条统一、框架包细**：Lucide，现代 Web 界面的默认线条图标
- **品类最全**：[Font Awesome](/project/font-awesome/)，冷门品类命中率高
- **移动端双风格**：[Ionicons](/project/ionicons/)，iOS/Material 变体
- **品牌单色**：[Simple Icons](/project/simple-icons/)，品牌标场景

界面图标追求「干净、一致、好定制」，Lucide 是当下最顺手的答案。

## 快速上手

### 安装

```bash
# React 项目
npm install lucide-react
# 或框架无关的图标集合
npm install lucide
```

### 按需引入

```jsx
import { Camera } from 'lucide-react';

<Camera color="#000" size={32} />;
```

页面渲染出矢量图标，配合 tree-shaking 只保留实际用到的图标。

## 使用建议

- **统一 strokeWidth**：全局固定描边宽度，视觉一致性最好
- **用 tree-shaking 控体积**：按需引入单图标，别全量打包
- **设计稿直接用 Figma 插件**：设计端与代码端同一套图标源

## 注意事项

- 主许可 ISC，早期源自 Feather Icons 的部分图标沿用 MIT（LICENSE 附清单），GitHub API 显示 NOASSERTION 系复合许可所致
- 图标风格为线性，需要填充风格时其自有覆盖有限
- 1600+ 枚数量不小，找图善用官网搜索与分类
- 与 Feather Icons 的关系：它是其社区衍生/继任项目，而非同一项目

## 总结

Lucide 接过 Feather 的细线条美学，用更大的图标量与更全的框架官方包，成为现代界面图标的事实选项之一。干净、统一、按需打包，界面图标配它基本不会错。

---

*本文最后更新于 2027 年 1 月 1 日*
