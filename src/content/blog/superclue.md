---
category: "开发部署"
title: "SuperCLUE：按月发布榜单的中文大模型综合评测基准"
name: "SuperCLUE"
description: "CLUE 团队维护的中文通用大模型评测基准，四大能力象限细化 12 项能力，以 OPEN/OPT/琅琊榜三大子基准按月发布中文榜单。"
pubDate: 2027-01-02T01:05:00+08:00
author: "AIBOX"
draft: false
tags: ["AI", "LLM", "评测", "Benchmark"]
icon: "/icons/superclue.png"
---

国际榜单看 [Arena](/project/arena/)，但中文语境下的理解、生成与文化特性，还需要专门的尺子。SuperCLUE 就是国内最具代表性的中文大模型综合评测基准：把语言、专业技能、Agent 与安全四大象限拆成 12 项能力，按月发布中文榜单与年度报告，是国产模型选型时绕不开的参考。

## 什么是 SuperCLUE？

SuperCLUE 是 CLUEbenchmark（CLUE 中文语言理解测评基准团队）开源（约 3.3K Star，官网 superclueai.com）的中文通用大模型综合评测基准。它把语言理解与生成、专业技能与知识、Agent 智能体、安全性四大能力象限细化为 12 项基础能力，通过 OPEN 多轮开放问题、OPT 客观题与琅琊榜匿名对战三大子基准打分，按月发布中文大模型榜单与年度报告（含英文版 State Of Chinese AI），技术报告为 arXiv:2307.15020。仓库主体是各月榜单快照与年度报告 PDF，并衍生出 SuperCLUE-V、-Agent、-RAG、-Image、-Video、-Coder、-Long、-Safety 等子基准矩阵。

### 核心优势

1. **中文场景专门设计**：覆盖中文理解、生成与本土知识，比国际基准更贴近中文应用
2. **评测体系立体**：OPEN / OPT / 琅琊榜匿名对战三结合，兼顾开放问答、客观题与主观偏好
3. **能力维度细**：四大象限 12 项基础能力，另有代码、长文本、多模态、安全等专项子榜
4. **持续更新**：月度榜单 + 年度报告，紧跟模型迭代节奏

### 市场定位

模型评测基准对比：

- **SuperCLUE**：中文综合评测、按月更新、专项子基准齐全，国内选型常用
- **[Arena](/project/arena/)**：全球匿名对战 Elo 榜，反映国际综合口碑
- **[Claw-Eval](/project/claw-eval/)**：面向自主 Agent 的完成度/安全/鲁棒性深度评测

三者互补：SuperCLUE 看中文能力、Arena 看全球口碑、Claw-Eval 看 Agent 可靠性；琅琊榜匿名对战与 Arena 思路相近，是其中文对应形态。

## 快速上手

无需安装，直接访问 superclueai.com 查看最新月度总榜、基础能力榜、中文特性榜与开源榜；历月榜单快照（README_2305 等）与年度报告 PDF 归档在 `CLUEbenchmark/SuperCLUE` 仓库与 cluebenchmarks.com。

## 使用建议

- **按子榜对号入座**：做中文客服看语言理解榜、做编码看 -Coder、做 RAG 看 -RAG，总榜只作初筛
- **结合自有用例复核**：公开榜单用于缩小候选范围，最终选型仍要用真实业务题测
- **关注开源榜**：若计划本地/私有部署，开源模型专项榜更有针对性

## 注意事项

- 仓库根目录无 LICENSE 文件、GitHub 未识别许可声明，引用数据时注意这一点
- 榜单以 README 快照 + 报告 PDF 形式发布，不是可安装的工具库
- 评测方法与题目会随版本调整，跨月分数横向对比需注意口径变化

## 总结

SuperCLUE 用一套面向中文、按月更新的立体评测体系，补上了国际榜单在中文场景上的空白，是国产大模型选型与能力追踪的重要参照。与 [Arena](/project/arena/) 的全球口碑、[Claw-Eval](/project/claw-eval/) 的 Agent 可靠性合起来看，能拼出模型能力更完整的画像。

---

*本文最后更新于 2027 年 1 月 2 日*
