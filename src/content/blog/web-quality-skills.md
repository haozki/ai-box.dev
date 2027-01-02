---
category: "Skills&MCP"
title: "Web Quality Skills：基于 Lighthouse 的 Web 质量优化技能集"
name: "Web Quality Skills"
description: "由 Addy Osmani 维护，含 6 个子技能覆盖 150+ 项 Lighthouse 审计规则，优化无障碍、SEO、性能与 Core Web Vitals。"
pubDate: 2027-01-01T19:14:50+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Skills", "Web", "性能优化"]
icon: "/icons/web-quality-skills.png"
---

网页上线前，无障碍、SEO、性能、Core Web Vitals 一项项查下来很费神。Web Quality Skills 由 Google Chrome 团队的 Addy Osmani 维护，把 Lighthouse 的 150+ 项审计规则拆成 6 个子技能，让 AI 按维度体检并修复，质量评分 100/100。

## 什么是 Web Quality Skills？

Web Quality Skills 是 addyosmani 开源的技能集（约 2.4K Star，skills.sh 总安装量约 10.7 万），基于 Google Lighthouse 与 Core Web Vitals。它包含 6 个子技能：`accessibility`（约 3 万）、`seo`（约 2.7 万）、`performance`（约 1.8 万）、`web-quality-audit`（约 1.1 万）、`core-web-vitals`（约 1.1 万）与 `best-practices`（约 1 万），覆盖 150+ 项 Lighthouse 审计规则，支持主流前端框架，官方标注质量评分 100/100、信任评分 91/100。

### 核心优势

1. **标准权威**：以 Lighthouse 与 Core Web Vitals 为依据，非主观建议
2. **六大维度**：审计、性能、SEO、无障碍、核心指标、最佳实践齐全
3. **150+ 项规则**：覆盖面广，适合上线前系统体检
4. **框架通用**：支持主流前端框架，社区采用度高

### 市场定位

Web 质量类技能各有入口：

- **审计评分型**：Web Quality Skills，按 Lighthouse 规则全面体检并给修复建议
- **工程细节型**：[ui-skills](/project/ui-skills/)，针对动效性能、无障碍、元数据做专项修复
- **浏览器实测型**：[chrome-devtools-mcp](/project/chrome-devtools-mcp/)，连真实浏览器查运行时瓶颈

上线前系统体检用 web-quality-skills，针对性修某类问题用 ui-skills，实测运行时表现配 chrome-devtools-mcp。

## 快速上手

### 安装

```bash
npx skills add addyosmani/web-quality-skills
```

### 审计并修复无障碍

```text
用 accessibility 技能审计这个页面，按 Lighthouse 规则指出问题并给出修复代码
```

或聚焦核心指标：

```text
用 core-web-vitals 分析这个页面的 LCP / CLS / INP 问题
```

## 使用建议

- **先审计后修复**：`web-quality-audit` 出全景报告，再按维度逐个调用专项技能
- **性能问题结合实测**：Lighthouse 分数受环境影响，改完用真实设备或 DevTools 复核
- **纳入发布清单**：把无障碍与 SEO 检查固化为上线前的固定步骤

## 注意事项

- 属社区项目（作者为 Google Chrome 团队成员，但非官方发布）
- 自动化建议不能替代真实用户测试，尤其无障碍需辅助技术验证
- 修复性能时留意不要牺牲可读性或引入新的回归

## 总结

Web Quality Skills 把 Lighthouse 的严谨标准变成 AI 可执行的体检与修复流程，让无障碍、SEO 与性能优化不再靠记忆。对重视上线质量的 Web 团队，它是一套可靠的标准化检查表。

---

*本文最后更新于 2027 年 1 月 1 日*
