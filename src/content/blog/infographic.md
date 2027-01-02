---
category: "创作"
title: "Infographic：蚂蚁 AntV 的声明式信息图引擎，把文字直接渲染成成品图"
name: "Infographic"
description: "蚂蚁 AntV 出品的新一代信息图可视化引擎，用专门的信息图语法描述版式与内容，一键把结构化数据、文章要点或业务指标渲染成高质量信息图。"
pubDate: 2027-01-01T21:59:51+08:00
author: "AIBOX"
draft: false
tags: ["可视化", "信息图", "TypeScript", "AntV"]
icon: "/icons/infographic.png"
---

做信息图通常很费劲：先想版式、再拖图形、再一点点填数据，改一次文案就得重排。AntV 的 Infographic 想把这件事变成「写描述、出成品」——你不再手工画图，而是用一套专为信息图设计的语法说明内容与布局，剩下的排版与渲染交给引擎。

## 什么是 Infographic？

Infographic 是蚂蚁集团 AntV 可视化团队开源的声明式信息图可视化引擎（约 7.0K Star，MIT，TypeScript，官网 infographic.antv.vision）。它区别于「先画图再填数据」的传统可视化范式：用一套信息图语法描述版式与内容，引擎直接渲染成可发布的高质量成品图。提供 npm 包 `@antv/infographic` 可嵌入前端工程，官网有 Playground 与 Gallery，仓库还自带 `skills/` 目录与 AI Agent 集成页，方便直接作为 Agent 技能调用。

### 核心优势

1. **声明式语法**：描述内容与版式即出成品，省去手工排版
2. **可嵌入可集成**：`@antv/infographic` npm 包 + 官方 skills，既能写代码也能给 Agent 用
3. **AntV 体系同源**：背靠蚂蚁成熟的可视化技术栈与文档、画廊资源
4. **适配多种内容**：结构化数据、文章要点、业务指标都能快速转成信息图

### 市场定位

图文与版面生成工具对比：

- **结构化数据 → 信息图**：Infographic，声明式语法、可嵌入工程
- **Markdown/表格 → 多形态成品页**：[HTML Anything](/project/html-anything/)，覆盖文章、海报、卡片等更广形态
- **AI 品牌套件与营销图**：[Lovart](/project/lovart/)，走生成式设计路线
- **传统图表库**：AntV G2 / ECharts 等，偏数据图表而非「图文并茂的信息图」

当你需要的是「一段文字 + 几个指标 → 一张能直接发出去的信息图」，Infographic 比通用图表库更对口。

## 快速上手

### 安装

```bash
npm install @antv/infographic
```

### 渲染信息图

引入 `@antv/infographic` 后，用信息图语法描述内容与布局，交给引擎渲染；不想写代码可直接访问官网 Playground 交互式试用，或照 Gallery 里的样例改写。需要接入 AI 工作流时，仓库 `skills/` 目录与官网 `/ai` 集成页提供了 Agent 用法。

## 使用建议

- **先用 Gallery 找接近的版式**：套用现成模板再替换内容，比从零写语法快
- **把要点先结构化**：把长文拆成标题、要点与数字，信息图语法表达起来更顺
- **Agent 场景配合 skills 使用**：让 Agent 按语法生成描述，再由引擎渲染成图

## 注意事项

- 属于「声明式渲染」而非自由绘图，追求完全自由的手绘排版时不如设计软件灵活
- 需要一定 TypeScript / 前端环境来嵌入工程；纯网页试用可用 Playground
- 信息图内容（尤其数据）发布前仍建议人工核对准确性
- MIT 许可，商用友好

## 总结

Infographic 把「做一张信息图」压缩成「写一段描述」，用 AntV 的声明式语法换来高效与一致，还能通过 skills 接入 Agent 工作流。对经常要把数据、要点转成配图的创作者和开发者，它是很省事的一环。

---

*本文最后更新于 2027 年 1 月 1 日*
