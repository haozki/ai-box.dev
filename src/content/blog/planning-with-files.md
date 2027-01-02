---
category: "Skills&MCP"
title: "Planning With Files：用三个 Markdown 文件给 AI 装持久化记忆"
name: "Planning With Files"
description: "Manus 风格的文件持久化规划技能，用 task_plan、findings、progress 三文件对抗上下文丢失与目标漂移。"
pubDate: 2027-01-01T19:13:14+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Skills", "规划", "持久化"]
icon: "/icons/planning-with-files.png"
---

长任务跑着跑着，AI 忘了最初要做什么、把已经查过的结论又查一遍、甚至偏离目标——这是上下文窗口有限带来的老大难。Planning With Files 借鉴 Manus 的做法，把计划、发现与进度全部落到三个 Markdown 文件里，让 Agent 随时可回看、可恢复。

## 什么是 Planning With Files？

Planning With Files 是 OthmanAdi（Ahmad Othman）开源的技能（约 23.6K Star，skills.sh 安装量约 2.4 万，兼容 Claude Code、Codex、Cursor、Kiro 等 60+ Agent）。它通过三个文件实现持久化记忆：`task_plan.md` 记任务规划、`findings.md` 记已查明的事实、`progress.md` 记执行进度，用「写文件」替代「靠脑子记」，对抗上下文丢失与目标漂移。v3 版本还支持会话恢复、并行任务、完成门控与自主模式，并做了安全加固（SHA-256 认证、nonce 分隔符）。

### 核心优势

1. **三文件持久化**：计划、发现、进度各归其位，信息不随会话消失
2. **会话可恢复**：中断后读文件即可接着干，适合跨多次对话的长任务
3. **完成门控**：每步完成有据可查，降低「假装做完」的概率
4. **兼容面广**：60+ Agent 可用，ClawHub 亦有收录

### 市场定位

「让 AI 有条理地干活」有几种思路：

- **文件持久化型**：Planning With Files，以三个文件作外部记忆
- **流程规约型**：[superpower](/project/superpower/)（superpowers），用头脑风暴、TDD、审查约束开发流程
- **决策盘问型**：[grill-me](/project/grill-me/)，动手前先把方案问清楚

三者并不冲突：先用 grill-me 敲定方案，用 Planning With Files 持久化执行，用 superpowers 规范开发动作。

## 快速上手

### 安装

```bash
npx skills add OthmanAdi/planning-with-files
```

### 规划一个多步骤任务

```text
用 planning-with-files 规划「把项目从旧鉴权迁移到新鉴权」这个任务
```

技能会创建 `task_plan.md`、`findings.md`、`progress.md`；每完成一步更新进度、把查到的事实写入 findings，会话中断后重开也能续上。

## 使用建议

- **长任务才启用**：几步就能完成的简单需求不必建三份文件，避免过度管理
- **把 findings 当唯一事实源**：查过的接口、踩过的坑及时写进去，省得重复调研
- **配合版本控制**：把三份文件纳入项目目录时，注意是否要随代码提交

## 注意事项

- 三个文件会随任务推进不断增长，超大任务需定期归档精简
- 门控与自主模式依赖宿主能读写文件与执行命令，需授予相应权限
- 文件内容由 Agent 维护，关键结论建议人工扫一眼，防止记错

## 总结

Planning With Files 用最朴素的三份 Markdown，给 AI 装上一套可恢复的外部记忆。对跨多轮对话、步骤繁琐的长任务，它能明显减少「忘了目标、重复劳动、半途跑偏」的问题。

---

*本文最后更新于 2027 年 1 月 1 日*
