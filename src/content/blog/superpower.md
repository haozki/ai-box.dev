---
category: "Skills&MCP"
title: "Superpowers：给 AI 编码 Agent 一套完整的软件开发方法论"
name: "Superpowers"
description: "包含 14 个可组合技能的开发方法论框架，覆盖头脑风暴、Git 工作树、写计划、TDD 与代码审查全流程。"
pubDate: 2027-01-01T19:14:00+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Skills", "开发", "工作流"]
icon: "/icons/superpower.png"
---

让 AI「直接把这个功能做了」，常常换来一段没计划、没测试、没审查的代码，短期看着快，长期全是债。Superpowers（obra/superpowers）给出了另一种范式：用一组可组合的技能，把 AI 编码 Agent 拉进头脑风暴、写计划、Git 工作树、TDD、代码审查的完整工程流程。

## 什么是 Superpowers？

Superpowers 是 obra（Jesse Vincent）开源的方法论与技能框架（约 231K Star，官网 primeradiant.com，skills.sh 安装量约 23 万）。它包含 14 个可组合技能模块，热门的有 `brainstorming`（头脑风暴）、`writing-plans`（编写计划）、`test-driven-development`（测试驱动开发）、`systematic-debugging`（系统性调试）、`using-git-worktrees`（使用 Git 工作树）等。核心工作流为：头脑风暴 → 使用 Git 工作树 → 撰写计划 → 子智能体驱动开发 → TDD → 请求代码审查 → 结束开发分支，支持 Claude Code、Cursor、Codex、Gemini CLI 等主流助手。

### 核心优势

1. **覆盖完整开发周期**：从需求澄清到分支收尾，一步不落
2. **TDD 与代码审查内建**：把测试先行和审查变成默认动作，而非可选
3. **Git 工作树隔离**：每个功能独立 worktree，避免改动相互污染
4. **可组合**：14 个技能可按需单独调用，也可串成完整流程

### 市场定位

「规范 AI 开发行为」的几个流派：

- **完整方法论型**：Superpowers，用流程与纪律管住整个开发周期
- **轻量准则型**：[andrej-karpathy-skills](/project/andrej-karpathy-skills/)、[ponytail](/project/ponytail/)，聚焦少犯错、少写码
- **文件规划型**：[planning-with-files](/project/planning-with-files/)，用三文件做持久化记忆

想要 AI 像 disciplined 的工程师一样按流程干活，Superpowers 最系统；只想轻量约束，则前两者更省事。

## 快速上手

### 安装

```bash
npx skills add https://github.com/obra/superpowers --skill superpowers
```

### 按流程开发一个功能

```text
用 superpowers 的方法开发「给用户增加导出 CSV 的功能」，从头脑风暴开始
```

Agent 会先澄清需求与边界、在独立 worktree 中写计划，再按 TDD 逐步实现并请求代码审查，最后收尾分支。

## 使用建议

- **适合中大型改动**：完整流程有仪式感，小修小补直接改反而更高效
- **尊重工作树隔离**：让每个任务待在自己的 worktree，合并前逐一审查，可控性最好
- **与项目规则叠加**：把团队特有的测试与提交约定写进项目规则文件，与 superpowers 配合

## 注意事项

- 流程步骤多，token 与时间开销高于「直接开写」，按任务规模取舍
- 需要宿主具备执行 Git、测试命令与启动子 Agent 的权限
- 注意认准官方仓库 `obra/superpowers`

## 总结

Superpowers 把成熟团队的开发纪律固化成一组 AI 可执行的技能，让编码 Agent 从「即兴改代码」转向「有计划、有测试、有审查」。对想用 AI 承担真实工程项目、又在意长期代码质量的开发者，它是一套值得投入的框架。

---

*本文最后更新于 2027 年 1 月 1 日*
