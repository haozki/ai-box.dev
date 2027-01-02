---
category: "Skills&MCP"
title: "Theme Factory：给演示稿、文档与 Web 作品套专业配色主题"
name: "Theme Factory"
description: "Anthropic 官方字体与配色主题工具包，含 10 套预设主题并支持自定义生成，统一幻灯片、文档与网页视觉。"
pubDate: 2027-01-01T19:14:24+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Skills", "设计", "主题", "Anthropic"]
icon: "/icons/theme-factory.png"
---

一份 PPT 里配色乱、字体杂，往往不是内容差，而是缺一套统一的主题。Theme Factory 提供 10 套经过搭配的字体与配色主题，也能按品牌生成自定义主题，让 AI 在产出演示稿、文档或 Web 作品时一眼套上协调的视觉规范。

## 什么是 Theme Factory？

Theme Factory 是 Anthropic 官方技能（`anthropics/skills`，仓库约 152K Star，skills.sh 安装量约 5.9 万），是专业字体与配色主题工具包，用于样式化演示文稿、文档和 Web 作品。它内置 10 个预设主题：Ocean Depths、Sunset Boulevard、Forest Canopy、Modern Minimalist、Golden Hour、Arctic Frost、Desert Rose、Tech Innovation、Botanical Garden、Midnight Galaxy，同时支持自定义主题生成，并通过官方安全审计。

### 核心优势

1. **10 套预设主题**：配色与字体已搭配好，拿来即用不翻车
2. **自定义生成**：可按品牌色与气质生成专属主题
3. **跨载体统一**：演示稿、文档、Web 作品共用一套视觉语言
4. **官方维护**：安全审计全部通过，质量稳定

### 市场定位

设计类技能分工清晰：

- **主题配色型**：Theme Factory，管字体与配色体系
- **页面美学型**：[frontend-design](/project/frontend-design/)、[taste-skill](/project/taste-skill/)，管布局、动效与整体品味
- **海报艺术型**：[canvas-design](/project/canvas-design/)，产出静态视觉成品

想快速统一多份材料的配色字体，Theme Factory 最省事；要打磨单个页面的构图与质感，再叠加 frontend-design。

## 快速上手

### 安装

```bash
npx skills add https://github.com/anthropics/skills --skill theme-factory
```

### 套用主题

```text
用 theme-factory 的 Ocean Depths 主题重做这份季度汇报 PPT 的配色和字体
```

或生成自定义主题：

```text
用 theme-factory 按我们的品牌主色 #7C3AED 生成一套浅色演示主题
```

## 使用建议

- **一套主题贯穿全篇**：演示稿、配套文档统一选同一主题，专业感最明显
- **自定义主题先定 2–3 个色**：主色、强调色与中性底色定好，其余交给技能推导
- **检查对比度**：浅色主题下注意正文与背景的可读性，尤其投屏场景

## 注意事项

- 预设主题偏通用审美，强品牌识别场景建议用自定义主题
- 应用到具体格式（PPT/PDF/HTML）仍依赖宿主生成能力，成品需人工复核
- 字体需目标环境可用，避免换机后回退影响排版

## 总结

Theme Factory 用「预设主题 + 自定义生成」把配色与字体这件事标准化，让 AI 产出的演示稿、文档与网页一眼就协调。做汇报、出材料时，它是提升视觉一致性的省心工具。

---

*本文最后更新于 2027 年 1 月 1 日*
