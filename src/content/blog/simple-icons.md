---
category: "前端框架"
title: "Simple Icons：3400+ 品牌 SVG 图标，连官方色都帮你标好"
name: "Simple Icons"
description: "收录 3400+ 主流品牌单色 SVG 图标的开源库，统一 24×24 路径并附官方品牌色，npm 可 tree-shaking，CDN 一行引用，数据以 CC0 公共领域释放。"
pubDate: 2027-01-01T22:42:48+08:00
author: "AIBOX"
draft: false
tags: ["图标", "品牌", "SVG", "开源"]
icon: "/icons/simple-icons.png"
---

README 里的技术栈徽标、官网的「我们支持这些平台」品牌墙，都需要品牌图标——而且要形状标准、颜色准确。Simple Icons 就是这个场景的事实标准：3400+ 个品牌图标，统一 24×24 路径，连每个品牌的官方色都标好了。

## 什么是 Simple Icons？

Simple Icons 是 simple-icons 组织维护的品牌图标库（约 25.9K Star，CC0-1.0，官网 simpleicons.org）。它收录 3400 余个主流品牌的单色 SVG 图标，每枚附官方品牌色（hex），统一为 24×24 路径数据；提供 jsDelivr、unpkg 与带配色的 cdn.simpleicons.org 三种 CDN 用法，npm 包可 tree-shaking 只打包用到的图标，附 TypeScript 类型与多种第三方框架封装，常用于技术栈徽标、品牌墙与图标展示。

### 核心优势

1. **量大且标准**：3400+ 品牌统一 24×24 网格，视觉一致
2. **官方色随图标走**：`siXxx.hex` 直接取到品牌色
3. **接入方式灵活**：npm 按需引入 / CDN 一行 `<img>` 引用
4. **CC0 公共领域**：数据自由使用，几乎零许可负担

### 市场定位

图标库对比：

- **品牌图标专精**：Simple Icons，技术栈与品牌墙首选
- **界面通用图标**：[Font Awesome](/project/font-awesome/)、[Lucide](/project/lucide/)，品类偏功能图标
- **跨端双风格**：[Ionicons](/project/ionicons/)，移动应用向
- **实时提取**：[OpenBrand](/project/openbrand/)，预置库没有的品牌走原站抓取

界面图标与品牌图标是两类需求，Simple Icons 精准覆盖后者。

## 快速上手

### npm 引入

```bash
npm install simple-icons
```

```js
import { siSimpleicons } from 'simple-icons';

console.log(siSimpleicons.hex);  // 品牌色 "111111"
console.log(siSimpleicons.path); // 24×24 SVG 路径
```

拿到路径与品牌色后拼成任意尺寸的 SVG，配合 tree-shaking 只保留用到的图标。

### CDN 直接引用

```html
<img src="https://cdn.simpleicons.org/github/111111" />
```

URL 后缀即品牌色，一行代码完成带色引用。

## 使用建议

- **品牌墙统一单色更高级**：全部用同一灰色调，比五彩斑斓更协调
- **npm + tree-shaking 用于产品内**：CDN 适合静态页面与 README
- **缺的品牌提 PR 或用 OpenBrand 兜底**：收录有门槛但社区活跃

## 注意事项

- 数据 CC0 释放，但**图标中的商标仍归各自品牌所有**，使用前阅读其法律免责声明
- 品牌图标随品牌改版更新，偶有图标变更或移除，重要场合定期核对
- 单色设计（仅路径），需要彩色原版 Logo 时改用 [logo.wine](/project/logo-wine/) 或 OpenBrand
- 官网 simpleicons.org 提供搜索与即时预览

## 总结

Simple Icons 用「标准路径 + 官方色 + CC0」把品牌图标这件小事做到了极致。技术栈徽标、客户墙、支持平台列表，这 3400+ 枚图标就是最省心的素材库。

---

*本文最后更新于 2027 年 1 月 1 日*
