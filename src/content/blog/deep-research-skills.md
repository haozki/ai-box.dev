---
category: "Skills&MCP"
title: "Deep Research Skills：两阶段结构化深度研究技能"
name: "Deep Research Skills"
description: "把「先出可扩展大纲、再逐节深度调查」做成可组合的研究技能，支持人机协作控制，产出完整研究报告。"
pubDate: 2027-01-01T19:12:23+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Skills", "研究", "深度研究"]
icon: "/icons/deep-research-skills.png"
---

直接让 AI「研究一下某个主题」，往往得到一篇泛泛而谈、缺引用、结构松散的文字。Deep Research Skills 把研究拆成两阶段——先和你敲定一份可扩展的大纲，再逐节深入调查，并在过程中保留人工把控，让产出更可控、更扎实。

## 什么是 Deep Research Skills？

Deep Research Skills 是 Weizhena 开源的结构化研究技能集（约 1.2K Star），适用于 Claude Code、OpenCode、Codex。它包含 5 个可组合子技能：`research-report`、`research-deep`、`research`、`research-add-fields`、`research-add-items`。核心是两阶段工作流：大纲生成（可扩展）与深度调查，支持人机协作控制，先确定研究框架再逐步填充证据。

### 核心优势

1. **两阶段可控**：先看大纲、确认方向，再进入逐节深挖，避免跑偏
2. **可扩展结构**：`add-fields` / `add-items` 让你随时补充研究维度与条目
3. **子技能可组合**：按需要单独调用大纲、深度调查或报告生成
4. **人机协作**：关键节点由人拍板，适合严肃的调研任务

### 市场定位

研究与检索类技能侧重不同：

- **结构化深研型**：Deep Research Skills，主打两阶段大纲 + 逐节调查
- **多源舆情型**：[last30days](/project/last30days/)，横跨 Reddit/X/YouTube 等 20+ 来源按互动量合成近 30 天简报
- **搜索 API 型**：[tavily-ai-skills](/project/tavily-ai-skills/)，提供网页搜索、提取与爬取的底层能力

要写一份结构完整的主题研究报告用 Deep Research Skills；追最新社媒讨论用 last30days；需要可靠搜索接口则可接入 tavily。

## 快速上手

### 安装

```bash
npx skills add weizhena/deep-research-skills
```

### 走一遍两阶段研究

```text
用 research 技能就「企业级 IM 私有化部署」生成研究大纲
```

确认大纲后：

```text
用 research-deep 逐节深入调查，并补齐成本与合规两个字段
```

Agent 会按大纲逐节检索、汇总，最后用 `research-report` 输出成文。

## 使用建议

- **先审大纲再深挖**：大纲阶段花几分钟调整维度，比成文后大改省力得多
- **明确信息时效与来源要求**：在调查指令里说明时间范围、是否需要一手来源
- **拆大主题**：特别宽泛的题目先拆成几个子主题分别研究，再合并报告

## 注意事项

- 深度调查阶段检索次数多、耗时与 token 消耗较大，建议先从较小范围试跑
- 结论与数据需人工复核来源，尤其涉及数字、时间与引言
- 不同宿主 Agent 的联网能力差异会影响可用来源，必要时配合联网技能

## 总结

Deep Research Skills 用「大纲 + 深挖」的两阶段结构，把深度研究变成一个人机协作、可护航的流程。适合需要产出有框架、有依据的研究报告的读者。

---

*本文最后更新于 2027 年 1 月 1 日*
