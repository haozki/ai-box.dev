---
category: "前端框架"
title: "driver.js：5KB 的零依赖页面引导库，高亮元素做产品导览"
name: "driver.js"
description: "零依赖的轻量 JavaScript 页面引导库，高亮任意元素、逐步弹出气泡说明，用于产品导览、新功能引导与上下文帮助，压缩后仅约 5KB。"
pubDate: 2027-01-01T22:37:34+08:00
author: "AIBOX"
draft: false
tags: ["页面引导", "JavaScript", "交互", "开源"]
icon: "/icons/driverjs.png"
---

新功能上线，用户往往注意不到入口；做一份产品导览，又不想为一个引导功能引入十几 KB 的依赖。driver.js 的答案是 5KB、零依赖：高亮任意元素、逐步弹出气泡说明，还能顺手当遮罩和焦点转移工具用。

## 什么是 driver.js？

driver.js 是 nilbuild 维护的轻量页面引导库（约 26.9K Star，MIT，官网 driverjs.com，作者 Kamran Ahmed）。它无需任何外部依赖即可高亮页面上任意元素、逐步弹出气泡说明，支持键盘全程操作，提供高亮前/后/取消时机的钩子便于自定义；除导览外也可用作遮罩、模态与焦点转移工具。使用 Vanilla TypeScript 编写，兼容主流浏览器。

### 核心优势

1. **极致轻量**：零依赖，压缩后约 5KB（同类库多在 12KB 以上）
2. **任意元素高亮**：配合气泡步骤讲解，可做完整产品导览
3. **键盘全程可用**：无障碍与效率兼顾
4. **钩子灵活**：高亮前后与取消时机均可注入自定义逻辑

### 市场定位

页面引导方案对比：

- **轻量零依赖**：driver.js，最适合体积敏感的项目
- **功能更重的导览套件**：Intro.js 等，功能相近但体积更大
- **全屏叙事引导**：[fullPage.js](/project/fullpagejs/)，把整页切成屏幕切换，非元素高亮路线
- **自研遮罩**：手写 overlay + tooltip，灵活但维护成本高

要一个「够用、够小、够好改」的引导库，driver.js 几乎是默认答案。

## 快速上手

### 安装

```bash
npm install driver.js
```

### 定义引导步骤

```js
import { driver } from "driver.js";
import "driver.js/dist/driver.css";

const d = driver({
  steps: [
    { element: "#logo", popover: { title: "Logo", description: "这是站点的 Logo" } },
    { element: "#menu", popover: { title: "菜单", description: "在这里导航" } },
  ],
});

d.drive();
```

页面按步骤依次高亮目标元素、其余区域变暗并弹出气泡提示；同一套 API 也可做焦点转移、模态与遮罩。

## 使用建议

- **步骤控制在 5 步以内**：引导太长用户会直接跳过，挑关键路径讲
- **配合钩子做埋点**：在步骤切换钩子里上报，评估导览完成率
- **新功能引导复用同一实例**：按 feature 定义不同 steps，按需触发

## 注意事项

- 仓库已从 `kamranahmedse/driver.js` 迁移至 `nilbuild/driver.js`（旧地址 301 跳转），npm 包名不变
- 高亮目标需在触发时已渲染完成，异步页面注意时机
- 深度自定义气泡样式需覆盖其 CSS，改动前先看主题变量
- MIT 许可，商用无障碍

## 总结

driver.js 用 5KB 的体积做全了「高亮 + 气泡 + 步骤引导」这件事，钩子与键盘支持让它在实战中足够灵活。给产品加新手引导或功能提示，它是最省心的起点。

---

*本文最后更新于 2027 年 1 月 1 日*
