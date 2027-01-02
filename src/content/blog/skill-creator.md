---
category: "Skills&MCP"
title: "Skill Creator：Anthropic 官方的技能创建、优化与评测工具"
name: "Skill Creator"
description: "从草稿、测试、评审到迭代的完整技能工作流，含评估查看器与基准测试，帮助打造高质量的 Agent Skills。"
pubDate: 2027-01-01T19:13:58+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Skills", "技能开发", "评测", "Anthropic"]
icon: "/icons/skill-creator.png"
---

想给团队沉淀一个专属 Agent Skill，光写几段 `SKILL.md` 往往不够：描述怎么写才能被正确触发、怎么测它到底有没有用、如何避免改一版退化一版。Skill Creator 是 Anthropic 官方提供的技能工程工具，把「创建—测试—评审—迭代」走成一条有评估、有基准的完整流程。

## 什么是 Skill Creator？

Skill Creator 是 Anthropic 官方技能仓库 `anthropics/skills` 中的工具技能（仓库约 153K Star，skills.sh 单技能安装量约 28 万）。它用于创建新技能、修改优化现有技能、衡量技能性能，支持从草稿到测试、评审、迭代的完整工作流，并包含评估查看器、基准测试、描述优化与打包等功能。适用于 Claude Code、Claude.ai 与 Cowork，且通过官方安全审计。

### 核心优势

1. **完整工作流**：从草稿、测试、评审到迭代逐步引导，不遗漏环节
2. **量化评估**：支持子 Agent 并行测试、盲测对比与基准打分
3. **描述优化**：帮助打磨技能描述，提升触发准确率
4. **官方背书**：Anthropic 维护，安全审计全部通过

### 市场定位

技能生命周期里的几类工具各有分工：

- **创建与评测型**：Skill Creator，从零造技能并量化验证
- **自动提分型**：[darwin-skill](/project/darwin-skill/)，用 9 维评分自动爬山优化已有技能
- **安装前审查型**：[skill-vetter](/project/skill-vetter/)，查安全风险
- **发现型**：[find-skills](/project/find-skills/)，先找有没有现成的

推荐顺序是：先 find-skills 搜，找不到用 skill-creator 造，想进一步提分用 darwin-skill，分发前用 skill-vetter 审。

## 快速上手

### 安装

```bash
npx skills add https://github.com/anthropics/skills --skill skill-creator
```

### 从草稿创建一个技能

```text
用 skill-creator 创建一个「把 SQL 查询结果写成简报」的技能，
先产出草稿与触发描述，再设计 3 个测试用例做基准评估
```

Agent 会引导你确定技能边界、撰写 `SKILL.md`、构造评测样例并运行对比，最后打包成可分发目录。

## 使用建议

- **先定触发条件**：技能描述决定了何时被加载，写清楚「做什么、何时用」比堆功能列表更重要
- **用真实任务做评测**：测试用例尽量贴近日常输入，才能测出实际收益
- **一次改一处**：迭代时每次只调整一个变量，便于判断哪版更好

## 注意事项

- 评测与盲测会调用子 Agent，token 消耗相对较大
- 技能质量最终取决于指令清晰度，工具只能帮你在流程上少走弯路
- 若只是给现有技能小修小补，可直接编辑 `SKILL.md`，不必每次走完整流水线

## 总结

Skill Creator 把「做技能」从随手写提示词升级为有评估、有基准的工程流程。对希望沉淀稳定、可复用、可量化 Agent Skills 的开发者，它是官方最可靠的主力工具。

---

*本文最后更新于 2027 年 1 月 1 日*
