---
category: "前端框架"
title: "Modernizr：检测浏览器特性、践行渐进增强的经典库"
name: "Modernizr"
description: "在页面加载时快速检测浏览器对 HTML5/CSS3 特性的支持，结果暴露为全局对象与 html 标签 class，支持按需构建，是渐进增强开发的经典工具。"
pubDate: 2027-01-01T22:41:25+08:00
author: "AIBOX"
draft: false
tags: ["特性检测", "JavaScript", "Web", "开源"]
icon: "/icons/modernizr.png"
---

「新特性想用，又怕老浏览器炸掉」——这个问题在 HTML5 时代造就了 Modernizr：加载时快速检测浏览器能力，把结果写进全局对象和 `<html>` 的 class，让新特性只在支持的浏览器启用，同时不放弃旧用户。

## 什么是 Modernizr？

Modernizr 是开源的前端特性检测库（约 25.7K Star，MIT）。它在页面加载时运行一组极快的特性检测，判断当前浏览器是否支持某项 HTML5/CSS3 能力，结果同时暴露为全局 `Modernizr` 对象属性和 `<html>` 上的 class；支持按需勾选检测项生成自定义构建以控制体积，也可作为 npm 模块在构建流程中以编程方式生成。

### 核心优势

1. **双通道结果**：JS 对象属性 + CSS class，样式与逻辑都能分支
2. **按需构建**：只勾选需要的检测项，体积可控
3. **构建管线友好**：可编程生成，融入 Gulp/Webpack 流程
4. **渐进增强标准件**：十余年验证的检测实现

### 市场定位

兼容性处理方案对比：

- **特性检测**：Modernizr，按能力而非浏览器名分支
- **CSS 原生查询**：`@supports`，简单场景已可替代部分检测
- ** polyfill 库**：core-js 等，补齐缺失能力而非检测
- **早期工具链搭档**：常与 [HTML5 Boilerplate](/project/html5-boilerplate/) 一同构成 HTML5 时代最佳实践

今天大多数特性已是 Baseline，但在需要兼容长尾浏览器或按能力分级下发体验时，它仍有用武之地。

## 快速上手

### 安装

```bash
npm install modernizr
```

### 按需生成构建

```js
const modernizr = require("modernizr");

modernizr.build({ "feature-detects": ["test/css/flexbox"] }, (result) => {
  console.log(result); // 生成的检测脚本
});
```

把生成的脚本引入页面，加载即完成检测，可在 CSS 或脚本里依据 class/属性分支——例如支持 flexbox 时用新布局、否则回退。

## 使用建议

- **只检测真正需要的项**：全量构建早已没必要，按项目清单勾选
- **优先 `@supports`**：纯样式分支用原生 CSS 查询，JS 检测留给逻辑分支
- **配合回退样式设计**：检测的意义在于有像样的降级体验

## 注意事项

- 原官网 modernizr.com 已过时损坏，官方建议从 npm 构建使用（README 明示）
- 现代浏览器覆盖率高的项目大多不再需要它，先评估目标用户
- 检测结果是「能力存在与否」，不代表实现的正确性，关键特性仍需真机验证
- MIT 许可，商用无障碍

## 总结

Modernizr 是渐进增强时代的标志性工具：用特性检测代替浏览器嗅探，让新旧浏览器各得其所。虽然如今多数项目可以离开它，但维护兼容面广的产品时，它依然是一把趁手的旧工具。

---

*本文最后更新于 2027 年 1 月 1 日*
