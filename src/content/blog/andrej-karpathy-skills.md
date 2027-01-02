---
category: "Skills&MCP"
title: "Andrej Karpathy Skills：用一份 CLAUDE.md 避开 LLM 编码的常见陷阱"
name: "Karpathy Skills"
description: "基于 Andrej Karpathy 对大模型编码陷阱的观察整理的 CLAUDE.md 规则，用简洁准则约束 AI 编码助手的行为。"
pubDate: 2027-01-01T19:11:44+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Skills", "编码规范", "Claude"]
icon: "/icons/andrej-karpathy-skills.png"
---

用 AI 写代码久了会发现一类反复出现的问题：它总爱过度设计、擅自加抽象、把简单需求复杂化，改动一大堆却没解决核心问题。Andrej Karpathy 把这些 LLM 编码的典型毛病总结成几条准则，社区将其做成一份可直接放进项目的 `CLAUDE.md` 技能，让 Claude Code 等助手每次动手前先自我约束。

## 什么是 Andrej Karpathy Skills？

Andrej Karpathy Skills 是 multica-ai 整理发布的技能（仓库约 179K Star），核心是一个 `karpathy-guidelines` 技能，本质是一份面向 Claude Code 的 `CLAUDE.md` 规则文件。它把 Karpathy 对「LLM 为什么会写出糟糕代码」的观察转成可执行的禁令与建议，安装后直接影响 Claude Code 的编码行为，而不是等待某个关键词才触发。

### 核心优势

1. **来自一线观察**：针对 LLM 编码的真实失败模式，而非泛泛的最佳实践
2. **常驻生效**：CLAUDE.md 形态在会话开始即加载，持续约束每次改动
3. **极简克制**：规则不多，重点突出，不给上下文带来沉重负担
4. **天然可改**：纯文本规则，可按自己项目的口味增删条目

### 市场定位

「约束 AI 编码行为」这一类技能近一年增长很快：

- **准则型**：如本项与 [ponytail](/project/ponytail/)，用简短原则抑制过度设计
- **流程型**：如 [superpower](/project/superpower/)（superpowers），用头脑风暴、TDD、代码审查等完整流程规范开发

如果只想要一份「少犯错」的轻量底线，Karpathy Skills 比完整方法论更轻；若希望把整个开发流程管起来，则更适合 superpowers 这类框架。

## 快速上手

### 安装

```bash
npx skills add multica-ai/andrej-karpathy-skills
```

安装后按提示将规则放入项目根目录的 `CLAUDE.md`，或让 Claude Code 加载该技能。

### 验证效果

用一个容易触发过度设计的任务对比安装前后的差异：

```text
给这个脚本加一个「按扩展名过滤文件」的功能，改动尽量小
```

观察助手是否克制住新增配置文件、抽象层与额外依赖，只做最小实现。

## 使用建议

- **与项目规则合并**：把这份准则放在项目 `CLAUDE.md` 前半部分，后面接本团队的特有约定
- **配合审查类技能**：写完让 [grill-me](/project/grill-me/) 或代码审查流程再过一遍，双重把关
- **逐步微调**：遇到它反复犯的自家项目毛病，直接补一条针对性规则

## 注意事项

- 仓库 star 数高，但 skills.sh 上的安装量相对不大；注意认准 `multica-ai/andrej-karpathy-skills` 原版，社区存在低星衍生版本
- 规则对 Claude Code 最直接，换用其他助手时需确认其是否读取 `CLAUDE.md` 或等价规则文件
- 过强的「少改动」约束在需要大规模重构时可能显得保守，可临时放宽

## 总结

Andrej Karpathy Skills 用一份克制的规则文件，帮 AI 编码助手改掉过度设计等常见坏习惯。它轻量、易改、见效快，适合作为任何 AI 编码项目的第一层行为底线。

---

*本文最后更新于 2027 年 1 月 1 日*
