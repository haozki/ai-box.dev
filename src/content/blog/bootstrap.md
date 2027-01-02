---
category: "前端框架"
title: "Bootstrap：最经典的响应式前端框架，栅格与组件开箱即用"
name: "Bootstrap"
description: "175K Star 的 HTML/CSS/JS 响应式前端框架，提供十二列栅格、三十余个内置组件与 Sass 定制能力，v5 起零 jQuery 依赖并支持暗色模式。"
pubDate: 2027-01-01T22:36:42+08:00
author: "AIBOX"
draft: false
tags: ["前端框架", "CSS", "响应式", "开源"]
icon: "/icons/bootstrap.png"
---

十多年前「做网站先引 Bootstrap」几乎是默认动作，今天它依然是最流行的响应式前端框架。原因不复杂：一套十二列栅格加三十多个预置组件，能让不懂设计的人也拼出整齐、响应式的页面。

## 什么是 Bootstrap？

Bootstrap 是 twbs 维护的响应式、移动优先 HTML/CSS/JavaScript 前端框架（约 175K Star，MIT，官网 getbootstrap.com）。它提供栅格系统、预置组件（按钮、导航、模态框、轮播等）与工具类，基于 Sass 构建，支持按需定制主题变量；v5 起不再依赖 jQuery，并附带 RTL 与暗色模式支持，适合从原型到生产站点的各类 Web 项目。

### 核心优势

1. **十二列栅格**：可自定义断点，响应式布局的最快解法
2. **三十余个内置组件**：Modal、Navbar、Carousel 等开箱即用
3. **双重定制**：Sass 变量与 CSS 自定义属性灵活改主题
4. **现代底座**：v5 零 jQuery 依赖，暗色模式与 RTL 内置

### 市场定位

通用前端框架对比：

- **组件最全、生态最大**：Bootstrap，原型与通用站点的默认选择
- **属性式 API、轻量模块化**：[UIkit](/project/uikit/)，接口风格更统一
- **CSS 优先、零构建**：[Yeti](/project/yeti/)（Foundation 继任者），纯 HTML + data 属性
- **后台模板起点**：[Bootstrap-Admin-Template](/project/bootstrap-admin-template/)（Metis），基于 Bootstrap 5 的成套后台页面

需要快速出活、团队熟悉度最高时，Bootstrap 仍是稳妥答案。

## 快速上手

### 安装

```bash
npm install bootstrap@5
```

### 写一个按钮

```html
<link rel="stylesheet" href="bootstrap/dist/css/bootstrap.min.css">
<script src="bootstrap/dist/js/bootstrap.bundle.min.js"></script>

<button type="button" class="btn btn-primary">按钮</button>
```

按钮自动获得主题色、圆角、悬停与聚焦态；同类 class 组合可快速拼出导航栏、卡片、模态框等整套界面。

## 使用建议

- **用 Sass 变量改主题**：覆盖 `$primary` 等变量重新编译，比运行时覆盖 class 更干净
- **组件交互靠 data 属性**：`data-bs-toggle` 等无需手写 JS 即可启用模态、下拉
- **按需引入**：生产环境只打包用到的组件 CSS/JS，控制体积

## 注意事项

- 默认分支为 Bootstrap 5，v4 及更早版本在 `v4-dev` 分支维护
- 默认样式辨识度高，不做定制容易「一眼 Bootstrap」，建议至少改主题色与圆角
- 代码 MIT、文档 CC 授权，商用无障碍
- 重度定制与设计感要求高的项目，可考虑 Tailwind 等原子化方案

## 总结

Bootstrap 以最大的组件覆盖面和最成熟的文档生态，把响应式页面的门槛压到最低。快速搭原型、做内部工具与通用站点，它依然是效率最高、最不会出错的选择之一。

---

*本文最后更新于 2027 年 1 月 1 日*
