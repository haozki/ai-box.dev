---
category: "Skills&MCP"
title: "UI Skills：面向设计工程师的界面性能与无障碍技能集"
name: "UI Skills"
description: "ibelick 的 6 个子技能集合，专注动效性能、无障碍与元数据修复，帮设计工程师打磨 UI 质量。"
pubDate: 2027-01-01T19:14:25+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Skills", "设计", "性能优化"]
icon: "/icons/ui-skills.png"
---

界面做得好看只是第一步，动效掉帧、屏幕阅读器读不懂、元数据缺失这些「看不见的质量」常常被忽略。UI Skills 把这类工程化细节做成 6 个子技能，面向设计工程师，让 AI 帮你把动效性能、无障碍和元数据一项项修到位。

## 什么是 UI Skills？

UI Skills 是 ibelick 开源的 UI 技能集合（约 3K Star，skills.sh 总安装量约 5.6 万，定位 "Skills for Design Engineers"）。它包含 6 个子技能：`fixing-motion-performance`（约 1.7 万）、`baseline-ui`（约 1.4 万）、`fixing-accessibility`（约 1.3 万）、`fixing-metadata`（约 1.2 万）以及 `ui-skills-root`、`ui-skills`，专注于 UI 性能优化、无障碍与元数据等工程质量问题。

### 核心优势

1. **聚焦质量而非样式**：动效性能、无障碍、元数据等易被忽略的维度
2. **修复导向**：以「定位并修复问题」为核心，适合已有页面体检
3. **子技能粒度细**：按问题类型点名调用，不占多余上下文
4. **设计工程师视角**：兼顾视觉与工程，贴合组件化开发

### 市场定位

Web 质量类技能侧重点不同：

- **工程细节修复型**：UI Skills，动效性能、无障碍、元数据
- **审计评分型**：[web-quality-skills](/project/web-quality-skills/)，基于 Lighthouse 与 Core Web Vitals 覆盖 150+ 项规则
- **浏览器实测型**：[chrome-devtools-mcp](/project/chrome-devtools-mcp/)，连真实浏览器查运行时问题

要针对性修某类 UI 毛病，UI Skills 直接；要系统性跑一遍质量评分，web-quality-skills 更全面；要实测运行时表现，配 chrome-devtools-mcp。

## 快速上手

### 安装

```bash
npx skills add ibelick/ui-skills
```

### 修复动效性能

```text
用 fixing-motion-performance 检查这个页面滚动时的掉帧原因并给出修复
```

或排查无障碍问题：

```text
用 fixing-accessibility 审查这个表单组件的键盘导航与 ARIA 标注
```

## 使用建议

- **按症状选子技能**：卡顿找 motion-performance，读屏与键盘问题找 accessibility
- **改动后回归验证**：性能与无障碍修复建议配合浏览器实测确认，别只看代码
- **与质量审计联动**：先用 web-quality-skills 找出扣分项，再用本技能逐项修

## 注意事项

- 不同技术栈（React / Vue / 原生）的修复写法有差异，需让 Agent 结合项目框架
- 无障碍修复涉及语义与交互设计，自动化建议仍需人工复核
- 并非官方 Anthropic/Google 技能，属社区高质量作品

## 总结

UI Skills 把「设计工程师该管却常漏」的动效性能、无障碍与元数据做成可调用技能，让 AI 帮界面补齐看不见的质量。与审计、实测类工具搭配，能形成从发现问题到修复验证的闭环。

---

*本文最后更新于 2027 年 1 月 1 日*
