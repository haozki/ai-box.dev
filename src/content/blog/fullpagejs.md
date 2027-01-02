---
category: "前端框架"
title: "fullPage.js：一屏一节的整屏滚动网页库"
name: "fullPage.js"
description: "把网页切成整屏区块逐屏切换的 JavaScript 库，支持横向幻灯片、锚点导航、键盘触屏操作与框架组件封装，35K Star 的产品落地页利器。"
pubDate: 2027-01-01T22:38:23+08:00
author: "AIBOX"
draft: false
tags: ["全屏滚动", "JavaScript", "落地页", "开源"]
icon: "/icons/fullpagejs.png"
---

产品官网想做出「一屏讲一件事」的叙事感，普通滚动页面很难控制节奏。fullPage.js 把网页切成一张张整屏区块，滚轮、键盘或触屏逐屏切换，还能在区块内横向翻页——用很少的代码做出 Keynote 式的浏览体验。

## 什么是 fullPage.js？

fullPage.js 是 Álvaro Trigo 开发的整屏滚动 JavaScript 库（约 35.4K Star，官网 alvarotrigo.com/fullPage）。它把网页内容切成整屏区块，通过滚轮、键盘或触屏逐屏切换，支持区块内的横向幻灯片、锚点导航与回调事件，并提供 Vue、React、Angular 官方组件封装，适合产品官网、落地页与品牌展示页。

### 核心优势

1. **整屏 + 横向双层结构**：竖向叙事、横向展开细节，节奏可控
2. **输入方式全覆盖**：滚动条、锚点、键盘、触屏、自动分页
3. **主流框架官方封装**：Vue / React / Angular 组件可直接用
4. **回调丰富**：切换前后事件可挂动画与埋点

### 市场定位

滚动与演示方案对比：

- **一屏一节的落地页**：fullPage.js，产品官网叙事首选
- **3D 空间演示**：[impress.js](/project/impressjs/)，CSS3 变换做非线性幻灯片
- **元素级引导**：[driver.js](/project/driverjs/)，高亮元素而非整屏切换
- **内容轮播**：[slick](/project/slick/)，卡片列表滑动而非整屏

想让访客按你的节奏看完一个故事，整屏滚动比自由滚动有效得多。

## 快速上手

### 安装

```bash
npm install fullpage.js
```

### 初始化

页面按 `.section` 分段后初始化：

```html
<div id="fullpage">
  <div class="section">第一屏</div>
  <div class="section">第二屏</div>
</div>
```

```js
new fullpage('#fullpage', { autoScrolling: true });
```

页面即整屏滚动切换区块，滚轮、键盘与触屏均可导航，区块内还可横向翻页。

## 使用建议

- **每屏信息量克制**：一屏一个核心信息 + 一个行动点，别塞满
- **移动端做降级**：小屏内容多时保留原生滚动，避免整屏挤压
- **用回调挂动画**：进入某屏时触发入场动画，叙事感更强

## 注意事项

- 许可为 GPL-3.0 与商业授权双轨：**闭源项目需购买商业授权**，GPLv3 版也需有效 `licenseKey`
- 整屏滚动对 SEO 与无障碍有一定影响，内容型站点慎用
- 强制接管滚轮行为可能让部分用户不适，提供跳过或普通滚动入口
- 与 Scala 数据库库 `slick`、同名 slick 库无关，检索时注意

## 总结

fullPage.js 用成熟的整屏滚动方案，把产品官网做成有节奏的叙事演示。开源版注意 GPL 义务，商业项目购买授权后，它是落地页「讲好一个故事」的高效工具。

---

*本文最后更新于 2027 年 1 月 1 日*
