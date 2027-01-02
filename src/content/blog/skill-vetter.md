---
category: "Skills&MCP"
title: "Skill Vetter：安装 Agent Skill 前先做一次安全审计"
name: "Skill Vetter"
description: "在把技能装进 Claude Code、OpenClaw 等 Agent 之前扫描源码，检测 prompt injection、凭据泄露与远程代码执行等风险。"
pubDate: 2027-01-01T19:13:59+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Skills", "安全", "审计"]
icon: "/icons/skill-vetter.png"
---

Agent Skill 本质是一段会被模型读取、还可能被执行的指令与脚本。装进 Agent 就等于给了它读写本机、调用命令的权限，来源不明的技能可能夹带 prompt injection 或恶意代码。Skill Vetter 就是一道安装前的安检门：先审源码，再决定装不装。

## 什么是 Skill Vetter？

Skill Vetter 是 app-incubator-xyz 开源的安全审计技能（约 38 Star，skills.sh 安装量约 944）。它在把任何技能安装到 Claude Code、OpenClaw 或其他 AI Agent 之前运行，检测恶意代码、漏洞与可疑模式，重点覆盖 prompt injection、凭据泄露、远程代码执行等风险，提供单个 `skill-vetter` 技能。

### 核心优势

1. **安装前把关**：在技能进入 Agent 环境之前拦截风险，防患于未然
2. **覆盖典型攻击面**：prompt injection、凭据外泄、RCE 等重点模式
3. **面向多宿主**：适用于 Claude Code、OpenClaw 等主流 Agent
4. **轻量单技能**：一次只做审计这件事，职责清晰

### 市场定位

技能生态的安全与质量工具链：

- **安全审计型**：Skill Vetter，查恶意代码与注入风险
- **质量优化型**：[darwin-skill](/project/darwin-skill/)、[skill-creator](/project/skill-creator/)，管的是好不好用而非安不安全
- **发现入口**：[find-skills](/project/find-skills/)，负责搜罗技能

从 [find-skills](/project/find-skills/) 搜到技能后，先过一遍 Skill Vetter 再 `npx skills add`，是较稳妥的引入流程。

## 快速上手

### 安装审计工具

```bash
npx skills add app-incubator-xyz/skill-vetter
```

### 审计一个待装技能

```text
用 skill-vetter 审计 ./candidate-skill 目录，
检查是否有 prompt injection、读取环境变量或可疑网络请求
```

工具会给出风险清单与说明，你再据此决定是否安装。

## 使用建议

- **装新技能前常态化审计**：尤其是来自陌生作者、带脚本或要读凭据的技能
- **重点看网络与执行**：留意是否向外部地址发送数据、是否执行未说明的命令
- **结合人工阅读**：自动审计是辅助，`SKILL.md` 与随附脚本仍建议自己扫一眼

## 注意事项

- 项目较新、star 与安装量不大，检测结果应作为参考而非唯一依据
- 静态审计难以覆盖所有混淆或运行时行为，高敏环境建议在隔离目录试用
- 审计本身不会自动阻止安装，需你根据报告自行判断

## 总结

Skill Vetter 为「随手装技能」补上了一道安全闸门。随着 Agent Skills 生态扩张、技能权限越来越大，把安装前审计变成习惯，能有效降低 prompt injection 与凭据泄露等风险。

---

*本文最后更新于 2027 年 1 月 1 日*
