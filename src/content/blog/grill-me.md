---
category: "Skills&MCP"
title: "Grill Me：写代码前反复盘问方案直到想清楚"
name: "Grill Me"
description: "让 AI 沿决策树一次一题地盘问你的方案，可查证的事实自行核实，只把真正需要拍板的决策留给你。"
pubDate: 2027-01-01T19:12:27+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Skills", "方案设计", "提问"]
icon: "/icons/grill-me.png"
---

很多返工不是代码写得差，而是动手前没把方案想明白：边界条件没定、数据流向含糊、技术选型凭感觉。Grill Me 反其道而行之——在你写代码之前，让 AI 像一位较真的架构师一样反复追问，一次只问一题，直到方案真正清晰。

## 什么是 Grill Me？

Grill Me 是 Matt Pocock 开源的技能（原仓库 `mattpocock/skills` 约 241K Star，官网 aihero.dev/skills-grill-me，skills.sh 安装量约 100 万）。它的核心规则极为克制：沿决策树逐分支推进，一次只问一个问题，每题附推荐答案与理由；凡是能通过读代码库、文档、日志查清的事实，由 Agent 自行核实，只把真正需要人拍板的决策留给用户。原版 `SKILL.md` 正文仅五条规则、不含任何代码。

### 核心优势

1. **一次一题**：不给一堆问题轰炸，沿决策树逐分支聚焦
2. **带推荐答案**：每题给出建议与理由，降低决策负担
3. **自行核实事实**：能从代码与文档查到的不问用户，省时且不打扰
4. **极简规则**：五条规则即全部，轻量、不占上下文

### 市场定位

「动手前想清楚」有几类做法：

- **盘问决策型**：Grill Me，用提问把方案中的模糊点逐个逼出来
- **流程规约型**：[superpower](/project/superpower/)（superpowers），用头脑风暴、写计划、TDD 覆盖全流程
- **文件规划型**：[planning-with-files](/project/planning-with-files/)，用三个文件持久化计划防目标漂移

只想把某个方案问透，Grill Me 最轻最直接；要管住整个开发周期，则配合 superpowers 或 planning-with-files。

## 快速上手

### 安装

```bash
npx skills add https://github.com/mattpocock/skills --skill grill-me
```

### 开始一轮盘问

```text
我打算给这个服务加一层缓存来降低数据库压力，用 grill-me 盘问我的方案
```

Agent 会先自己读代码确认现有查询与瓶颈，再就缓存位置、失效策略、一致性要求等逐题发问，直到方案可落地。

## 使用建议

- **用于动手前的方案阶段**：重构范围、技术选型、架构调整 prior 到写代码前用，收益最大
- **信任它的核实能力**：把「先自己查清楚」交给它，别替它把能查的事实也回答一遍
- **与计划文件配合**：盘问达成共识后，把结论落到 [planning-with-files](/project/planning-with-files/) 的任务文件里，防止会话中断丢失

## 注意事项

- 社区存在多个衍生改版（如可调强度版），star 与安装量均远低于原版，建议认准 mattpocock 原版
- 盘问会多花几轮对话，简单明确的改动无需启动
- 推荐答案只是建议，最终取舍仍需结合业务实际

## 总结

Grill Me 用「一次一题 + 自行核实事实」的盘问机制，把方案里的含糊之处在写代码前逐个逼清。它是抑制「边写边改、反复返工」的一剂轻量良药。

---

*本文最后更新于 2027 年 1 月 1 日*
