---
category: "辅助工具"
title: "AgentMail：给每个 AI Agent 一个可编程收发的专属邮箱"
name: "AgentMail"
description: "API 优先的 Agent 邮件服务，为每个 agent 分配独立收件箱，提供 Python/TS SDK、MCP server 与 REST API，让 Agent 自主收发与处理邮件。"
pubDate: 2027-01-02T01:10:00+08:00
author: "AIBOX"
draft: false
tags: ["AI", "邮件", "Agent", "API", "SDK"]
icon: "/icons/agentmail.png"
---

很多自动化流程卡在「需要注册个账号、收一封验证邮件」这一步，而 Agent 没有自己的邮箱就只能求人中转。AgentMail 专门为 AI Agent 设计：给每个 agent 分配一个专属收件箱，用 API 或 MCP 就能自主发信、收信、按线程回复，无需人类介入。

## 什么是 AgentMail？

AgentMail 是 agentmail-to 团队开源的「开源 SDK + 商业后端」邮件服务（主仓库 `agentmail-node`，MIT，官网 agentmail.to）。它是 API 优先的电子邮件服务商，为每个 agent 分配可验证的专属邮箱地址，使其能自主发送、接收并按线程处理邮件；提供 Python / TypeScript SDK、MCP server、CLI 与 REST API，支持 Webhooks / WebSockets 实时事件及 IMAP / SMTP 兼容，便于把邮件能力嵌进 Agent 工作流。底层邮件 API 为托管商业服务（Freemium），需注册获取 API Key。

### 核心优势

1. **Agent 独立邮箱身份**：可用来注册外部服务、接收验证码与身份验证，与个人邮箱隔离
2. **完整邮件线程**：发送、接收、线程回复、附件与多方会话，邮件持久化且可搜索
3. **多协议与实时**：REST 程序化建箱，Webhooks / WebSockets 推实时事件，兼容 IMAP / SMTP
4. **MCP 即插即用**：官方 MCP server 让 Agent 直接通过工具调用收发邮件

### 市场定位

Agent 邮箱服务对比：

- **AgentMail**：创业团队，开源 SDK + 商业后端，API 优先、多语言生态全
- **[ClawEmail](/project/clawemail/)**：网易 163 出品，@claw.163.com 独立邮箱，邮件即指令触发任务
- **[Tencent AgentMail](/project/tencent-agentmail/)**：腾讯版 Agent 邮箱，同为开源 SDK + 商业后端

三者都做「给 Agent 用的邮箱」，AgentMail 胜在 API 与 SDK 形态的完整与开放。

## 快速上手

### 安装

```bash
npm install agentmail     # 或 pip install agentmail
```

### 建箱并发信

用 API Key 初始化客户端，调用 `create_inbox` 为 agent 分配专属收件箱，即可程序化发送、接收并按线程回复邮件；也可接入 MCP server，让 Agent 通过工具调用直接收发。

## 使用建议

- **一个 Agent 一个收件箱**：按职责隔离，便于审计与回收，避免共用混淆
- **用 Webhook 驱动流程**：收到特定邮件即触发后续任务，比轮询高效
- **妥善保管 API Key**：邮箱能收验证码，密钥泄露等于身份泄露

## 注意事项

- SDK 为 MIT 开源，但底层邮件 API 是托管商业服务，需注册账号获取 Key，按 Freemium 计费
- 用于注册外部服务时遵守对方服务条款，勿滥用自动化注册
- 同组织多仓库（`agentmail-node`、`agentmail-python`、`agentmail-mcp` 等），主仓库以 `agentmail-node` 为准

## 总结

AgentMail 把「邮箱」这一人类身份基础设施改造成了 Agent 可编程的能力，让自主注册、验证、客服初筛、收据解析等场景不再卡在邮件中转上。它与网易 [ClawEmail](/project/clawemail/)、[Tencent AgentMail](/project/tencent-agentmail/) 代表了 Agent 邮箱这一新兴方向的三种实现；要开放 API 与多语言 SDK 可选它。

---

*本文最后更新于 2027 年 1 月 2 日*
