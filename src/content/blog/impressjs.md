---
category: "前端框架"
title: "impress.js：用 CSS3 写 3D 演示，HTML 即幻灯片"
name: "impress.js"
description: "基于 CSS3 3D 变换与过渡的网页演示框架，每个 .step 元素是一张幻灯片，可在三维空间任意布局并沿路径平滑切换，灵感来自 Prezi。"
pubDate: 2027-01-01T22:39:29+08:00
author: "AIBOX"
draft: false
tags: ["网页演示", "JavaScript", "CSS3", "开源"]
icon: "/icons/impressjs.png"
---

Prezi 式的「缩放穿梭」演示总能让人眼前一亮，但它绑定在自家平台上。impress.js 把这种体验搬进了浏览器：用纯 HTML + CSS3 3D 变换写幻灯片，每一屏可以放在三维空间的任何位置，演示时沿路径平滑穿梭。

## 什么是 impress.js？

impress.js 是 impress 组织维护的网页 3D 演示框架（约 38.2K Star，MIT，官网 impress.js.org）。它把 HTML 当作幻灯片舞台，每个 `.step` 元素是一张幻灯片，可用 `data-x` / `data-y` / `data-rotate` / `data-scale` 在三维空间精确定位，演示时按路径平滑切换；支持键盘、触屏与 URL hash 导航及自动播放，无需额外构建即可直接书写，适合技术分享、产品演示与网页版 Keynote 式讲演。

### 核心优势

1. **纯 CSS3 实现**：无运行时依赖，3D 变换由浏览器原生加速
2. **HTML 即幻灯片**：写标记即完成演示文稿，前端友好
3. **空间自由布局**：平移、旋转、缩放自由编排视觉路径
4. **导航方式全面**：键盘、触屏、URL hash、自动播放

### 市场定位

网页演示方案对比：

- **3D 空间穿梭**：impress.js，视觉冲击最强的浏览器演示
- **整屏叙事滚动**：[fullPage.js](/project/fullpagejs/)，一屏一节的线性节奏
- **代码生成幻灯片**：Reveal.js、Slidev，偏传统平面翻页
- **视频化演示**：[Remotion](/project/remotion/)，输出视频文件而非网页

想做出「记得住」的现场演示效果，impress.js 的空间感是平面幻灯片给不了的。

## 快速上手

### 安装

```bash
npm install impress.js
```

### 写一个演示

```html
<div id="impress">
  <div class="step" data-x="0" data-y="0">开场</div>
  <div class="step" data-x="1000" data-y="0" data-scale="1.5">第二页</div>
  <div class="step" data-x="1000" data-y="1000" data-rotate="45">第三页</div>
</div>
<script>impress().init();</script>
```

页面按 3D 变换在幻灯片之间平滑推进，方向键与 URL hash 可定位到指定步骤。

## 使用建议

- **先规划空间路径**：在纸上画出各页位置与镜头走向，再填 data 属性
- **旋转适度**：大幅 rotate 视觉惊艳但易晕，控制在可读范围
- **准备降级视图**：给不支持 3D 的环境或打印场景留平面大纲

## 注意事项

- 观众体验两极：空间穿梭对部分人是干扰，正式商务场合慎用强旋转
- 维护节奏平缓，复杂交互需求可能需自行扩展
- 幻灯片内容仍在 DOM 中，敏感信息注意查看源码泄露
- MIT 许可，商用无障碍

## 总结

impress.js 用纯 CSS3 把浏览器变成 3D 演示舞台，HTML 即幻灯片的写法对前端极友好。做技术分享想让人记住，它依然是最有戏剧张力的一张牌。

---

*本文最后更新于 2027 年 1 月 1 日*
