---
category: "开发部署"
title: "Chat SDK：一套 TypeScript 代码同时接入 Slack、Teams、Telegram 等 15+ 平台"
name: "Chat SDK"
description: "Vercel 开源的跨平台聊天机器人 SDK，用适配器抽象各平台消息格式，配状态后端与类型安全事件，一次编写多平台分发。"
pubDate: 2027-01-02T00:31:00+08:00
author: "AIBOX"
draft: false
tags: ["AI", "SDK", "TypeScript", "Bot", "Vercel"]
icon: "/icons/chat-sdk.png"
---

给公司做一个能同时挂在 Slack、飞书生态外的 Teams、Telegram、Discord 上的机器人，通常要为每家平台各写一套 webhook 解析与消息格式转换。Vercel 的 Chat SDK 把这份重复劳动抽成了「适配器 + 状态 + 事件」三层，让同一段业务逻辑一次编写、多平台运行。

## 什么是 Chat SDK？

Chat SDK 是 Vercel 开源（MIT，约 2.4K Star，官网 chat-sdk.dev）的跨平台聊天机器人 TypeScript 库，用一套代码部署到 Slack、Microsoft Teams、Google Chat、Discord、Telegram、GitHub、Linear、WhatsApp 等 15+ 平台。核心是 Chat、Adapters、State 三个概念：适配器负责各平台 webhook 解析与消息格式转换，State 提供 Redis / PostgreSQL / 内存等持久化订阅与分布式锁，配合类型安全的事件处理器、JSX 交互卡片与 AI 流式回复。

### 核心优势

1. **一次编写、多平台分发**：`@chat-adapter/*` 官方适配器覆盖 15+ 主流协作与社交平台
2. **事件驱动且类型安全**：`onNewMention`、`onReaction`、`onSubscribedMessage` 等处理器有严格类型提示
3. **富交互消息**：纯文本、Markdown、AST 三种格式，支持 JSX 卡片、按钮与模态框
4. **AI 流式集成**：可直接把 [AI SDK](/project/ai-sdk/) 的流式输出按各平台原生方式渲染
5. **可插拔状态后端**：Redis、ioredis、PostgreSQL、内存四种 State 按需选用

### 市场定位

聊天机器人框架对比：

- **Chat SDK**：TypeScript、多平台适配器、与 Vercel AI SDK 深度协同，适合现代 Web 团队
- **Bot Framework / Slack Bolt**：单平台官方 SDK，能力最深但绑定单一生态
- **自研 webhook 适配**：灵活度最高，但多平台维护成本成倍上升

需要「一个机器人铺到多个平台」，Chat SDK 的抽象层能省下大量重复代码。

## 快速上手

### 安装

```bash
npm install chat
```

### 初始化并响应 @ 提及

```ts
import { Chat } from 'chat';
import { createSlackAdapter } from 'chat/adapters/slack';
import { createRedisState } from 'chat/state/redis';

const bot = new Chat({
  adapters: { slack: createSlackAdapter() },
  state: createRedisState(),
});

bot.onNewMention(async (thread) => {
  await thread.subscribe();
  await thread.post('已收到你的消息！');
});
```

适配器会自动读取 `SLACK_BOT_TOKEN`、`REDIS_URL` 等环境变量；也可用 `npx create-chat-sdk@latest` 直接起项目。

## 使用建议

- **先跑通一个平台再扩展**：单适配器验证业务逻辑后，加平台往往只需补一个 adapter 配置
- **与 AI SDK 联用做流式回复**：`thread.post(agent.fullStream)` 可直接把 Agent 的流式输出发到聊天窗口
- **写操作加审批**：`chat/ai` 子路径的 `createChatTools` 让 Agent 发帖、私信、管理订阅，默认应对写操作设审批

## 注意事项

- MIT 许可，2025-12 才开源，生态与第三方适配器仍在快速扩充
- 多平台状态与订阅依赖外部 State 后端，生产环境别用内存 State（重启即丢）
- 各平台消息能力不对等（如卡片/模态框），富交互需注意降级

## 总结

Chat SDK 把跨平台机器人的「协议差异」收敛进适配器层，让开发者专注业务与 AI 逻辑。对已经在用 [AI SDK](/project/ai-sdk/)、又需要把同一个助手铺到多个 IM 平台的 TypeScript 团队，这是目前最省心的选择之一；与 [Vercel](/project/vercel/) 部署也天然契合。

---

*本文最后更新于 2027 年 1 月 2 日*
