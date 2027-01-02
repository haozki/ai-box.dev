---
category: "辅助工具"
title: "ClawEmail：网易给 AI Agent 的独立邮箱，发信即触发自动任务"
name: "ClawEmail"
description: "网易 163 团队出品的 Agent 邮箱服务，为每个智能体分配独立 @claw.163.com 地址，发信即触发处理并回执，原生适配 OpenClaw/Dify/Coze。"
pubDate: 2027-01-02T01:17:00+08:00
author: "AIBOX"
draft: false
tags: ["AI", "邮件", "Agent", "网易", "云服务"]
icon: "/icons/clawemail.png"
---

AI Agent 想要一个能对外收信、以邮件为入口被触发的身份，又不想暴露个人主邮箱？网易 163 团队推出的 ClawEmail 给每个 Agent 分配独立的 @claw.163.com 邮箱，别人往这个地址发信，Agent 就被唤醒处理并自动回执，主邮箱与 Agent 邮箱物理隔离。

## 什么是 ClawEmail？

ClawEmail 是网易（163 邮箱团队）面向 AI Agent 推出的商业邮箱服务（官网 claw.163.com，内测中，闭源无公开仓库）。它为每个 Agent 分配独立 @claw.163.com 收件箱，与个人邮箱物理隔离，向该邮箱发信即触发 Agent 处理并自动回执；封装邮件收发、正文解析、附件处理、历史搜索等标准接口，原生适配 OpenClaw、Dify、Coze 及 Python/Node SDK。架构分双模式：Email Channel（邮件即指令，Agent 理解后生成回复）与 mail-cli（邮件即数据，脚本批处理、零 token 消耗），并预置 github-triage、daily-report、support-router、notify-hub 等开箱 Skills。

### 核心优势

1. **邮箱即触发入口**：发信即驱动 Agent 执行并自动回执，无需额外调度器
2. **物理隔离的独立身份**：@claw.163.com 邮箱可随时创建/启停/删除，不动个人主邮箱
3. **双模式架构**：Email Channel 走语义理解，mail-cli 走脚本批处理（零 token）
4. **多框架适配 + 预置 Skills**：集成 OpenClaw / Dify / Coze / LangChain，常见场景开箱即用

### 市场定位

Agent 邮箱服务对比：

- **ClawEmail**：网易托管商业服务，邮件即指令触发任务，内测含免费额度
- **[AgentMail](/project/agentmail/)**：开源 SDK + 商业后端，API 优先、多语言生态
- **[Tencent AgentMail](/project/tencent-agentmail/)**：腾讯版，同为开源 SDK + 商业后端

三者都做「给 Agent 用的邮箱」，ClawEmail 的特色是把邮件直接做成任务触发器与预置 Skills；要开放 API 与 SDK 可看另两者。

## 快速上手

前往 claw.163.com 报名内测，创建 Agent 邮箱（或一行命令建箱），绑定 OpenClaw 等支持 Channel 的 Agent 框架，或配置 Webhook 接收邮件事件；之后用任意邮箱向该地址发信，Agent 即被触发处理并自动回复。

## 使用建议

- **按用途分配不同邮箱**：客服、日报、GitHub 分拣各用一个地址，便于隔离与权限控制
- **高频批处理走 mail-cli**：规则明确的批量邮件处理用脚本模式，省 token
- **善用预置 Skills**：先从 github-triage、notify-hub 等模板改起，比从零写快

## 注意事项

- 内测期每账号免费 5 个 Agent 邮箱、每月 3000 封发信额度、单封附件上限 30MB，后续计费政策以官方为准
- 同名警示：第三方开源工具 `WangXingFan/ClawEmail` 是子邮箱管理面板，非网易官方
- 涉敏邮件走第三方托管服务前，注意合规与数据边界

## 总结

ClawEmail 把「邮箱」变成 AI Agent 的任务入口，独立 @claw.163.com 身份 + 发信即触发 + 预置 Skills，让智能客服、通知聚合、GitHub 分拣、日报巡检等场景落地很直接。它与 [AgentMail](/project/agentmail/)、[Tencent AgentMail](/project/tencent-agentmail/) 构成 Agent 邮箱三条路线；目前内测阶段，适合已有 OpenClaw/Dify 体系的用户尝鲜。

---

*本文最后更新于 2027 年 1 月 2 日*
