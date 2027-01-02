---
category: "前端框架"
title: "Moment.js：经典日期库的辉煌与退场提示"
name: "Moment.js"
description: "曾是 JavaScript 日期处理事实标准的经典库，提供解析、校验、操作、格式化与相对时间，内置多语言支持；官方已列为遗留项目，新项目建议迁移。"
pubDate: 2027-01-01T22:41:58+08:00
author: "AIBOX"
draft: false
tags: ["日期时间", "JavaScript", "遗留项目", "开源"]
icon: "/icons/momentjs.png"
---

在 day.js 和 date-fns 出现之前，几乎所有 JS 项目的 `package.json` 里都有 moment——「几天前」「日期格式化」这些需求它都包了。不过如今打开官网会看到官方明确的提示：这是一个遗留项目，不再新增特性，新项目请迁移。它值得了解，也值得了解为什么被替代。

## 什么是 Moment.js？

Moment.js 是经典的 JavaScript 日期时间处理库（约 47.9K Star，MIT，官网 momentjs.com）。它提供日期的解析、校验、操作、格式化与相对时间计算，内置多语言（locale）与时长（duration）支持，可通过 `moment-timezone` 插件处理时区，覆盖从字符串解析到「x 天前」式展示的常见需求，是长期被广泛采用的日期库。

### 核心优势（历史视角）

1. **API 覆盖全面**：解析、格式化、相对时间、时长一体
2. **locale 生态成熟**：多语言本地化输出开箱即用
3. **时区插件**：moment-timezone 解决复杂时区场景
4. **社区资料海量**：十年积累的教程与问答

### 市场定位：为什么被替代

- **官方定调**：Moment 已列为**遗留项目**，不再新增特性，官方建议新项目迁移到 day.js、luxon 或 date-fns
- **体积问题**：Moment 为可变对象且无法 tree-shake，包体积在现代前端是硬伤
- **继任者**：day.js（API 兼容、2KB）、date-fns（函数式、可摇树）、luxon（现代 API 设计）
- **国际化搭配**：多语言界面常与 [i18next](/project/i18next/) 配合处理文案与日期本地化

## 快速上手（维护存量项目）

### 安装

```bash
npm install moment
```

### 常用示例

```js
import moment from 'moment';

moment().format('YYYY-MM-DD');        // 当前日期
moment('2026-10-02').fromNow();       // "x 天前"
moment().add(7, 'days');              // 七天后
```

## 使用建议

- **存量项目不必慌**：已稳定运行的系统可继续用，官方仍维护关键修复
- **新项目直接选替代品**：day.js 迁移成本最低（API 高度兼容）
- **迁移时注意可变性**：Moment 的对象是可变的，替代品多为不可变设计，写法需调整

## 注意事项

- 官方明确不再新增特性，依赖其「未来功能」的方案不可取
- 可变对象易引发共享状态 bug，多线程或并发更新日期时小心
- 时区处理需额外引入 moment-timezone 插件，且体积可观
- MIT 许可，商用无障碍

## 总结

Moment.js 定义了 JS 日期处理的一代标准，但可变设计与不可摇树的体积让它功成身退。维护老项目可以安心继续用；开新项目，请把它当作「为什么现代日期库长这样」的最佳注脚。

---

*本文最后更新于 2027 年 1 月 1 日*
