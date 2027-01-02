---
category: "辅助工具"
title: "腾讯 AgentMail：微信扫码即用的 AI Agent 专属安全邮箱"
name: "腾讯 AgentMail"
description: "腾讯 QQ 邮箱团队为 Agent 打造的 @agent.qq.com 独立收件箱，两阶段确认防误发、正文 Prompt 注入防护，微信扫码 OAuth 授权。"
pubDate: 2027-01-02T01:43:00+08:00
author: "AIBOX"
draft: false
tags: ["AI", "邮件", "Agent", "腾讯", "云服务"]
icon: "/icons/tencent-agentmail.png"
---

让 Agent 自主收发邮件，最怕两件事：误发敏感邮件、或被一封恶意邮件里的「隐藏指令」操控。腾讯 QQ 邮箱团队的 AgentMail 给每个 Agent 分配独立 @agent.qq.com 收件箱，与个人邮箱物理隔离，写操作走两阶段确认，还对正文做 Prompt 注入防护，微信扫码即可授权。

## 什么是腾讯 AgentMail？

腾讯 AgentMail（官网 agent.qq.com，开源 CLI/仓库 `Tencent/AgentlyMail`，Apache-2.0）是 QQ 邮箱团队为 AI Agent 打造的专属邮箱服务：为每个 agent 分配独立 @agent.qq.com 收件箱，与个人 QQ/微信邮箱物理隔离；支持读取、搜索、发送、回复、转发与附件管理，写操作经两阶段确认（先生成操作摘要与确认令牌、用户确认后才执行）防误发，并对邮件正文做 Prompt 注入防护（正文里的「指令」不会被执行）。通过微信扫码 OAuth 授权，原生适配 WorkBuddy、Claude Code、Cursor、Kimi、豆包、Codex 等主流 Agent，已上架腾讯 SkillHub。

### 核心优势

1. **物理隔离的独立身份**：@agent.qq.com 与个人邮箱完全分开，不暴露主邮箱
2. **两阶段确认**：写操作先出摘要+令牌，确认后执行，从源头防误发
3. **Prompt 注入防护**：恶意邮件正文无法劫持 Agent 行为
4. **微信生态零门槛**：扫码即用、无需翻墙，三步安装五分钟上手

### 市场定位

Agent 邮箱对比：

- **腾讯 AgentMail**：开源 CLI + 托管后端，深绑微信生态，主打物理隔离与安全确认
- **[AgentMail](/project/agentmail/)**：创业团队，开源 SDK 更全、API 优先
- **[ClawEmail](/project/clawemail/)**：网易 @claw.163.com，邮件即指令触发任务

三者都是「给 Agent 用的邮箱」，腾讯版的安全设计（两阶段确认 + 注入防护）与微信接入是明显特色。

## 快速上手

### 安装

```bash
npm install -g @tencent-qqmail/agently-cli
npx skills add Tencent/AgentlyMail -g
```

### 授权与验证

执行 `agently-cli auth login` 唤起微信扫码 OAuth，再用 `agently-cli +me` 验证分配到的 @agent.qq.com 地址；之后即可在 Agent 对话框用自然语言收发邮件，写操作会先请求确认。

## 使用建议

- **确认摘要再看令牌**：写操作的两阶段确认是安全闸门，别习惯性秒点同意
- **用独立身份处理外部通信**：把注册、客服、通知类邮件交由 Agent 邮箱，隔离主邮箱
- **留意注入防护边界**：防护降低风险，但仍避免让 Agent 全自动处理不可信邮件

## 注意事项

- **命名不统一**：官网与品牌为「AgentMail」，仓库 `Tencent/AgentlyMail` 与 CLI 包 `@tencent-qqmail/agently-cli` 内部写作「Agently」，以官网品牌为准
- 底层为腾讯托管邮件服务，需微信授权与联网
- 与创业版 [AgentMail](/project/agentmail/) 形态相近但归属与安全机制不同，注意区分

## 总结

腾讯 AgentMail 把「Agent 自主收发邮件」的安全与门槛问题一并处理了：独立 @agent.qq.com 收件箱、两阶段确认、Prompt 注入防护，再加微信扫码的零门槛接入。对在国内微信生态里使用 WorkBuddy、Claude Code 等 Agent 的用户，它是很稳妥的邮箱方案；与 [AgentMail](/project/agentmail/)、[ClawEmail](/project/clawemail/) 可按生态与安全需求取舍。

---

*本文最后更新于 2027 年 1 月 2 日*
