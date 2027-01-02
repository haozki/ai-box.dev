---
category: "开发部署"
title: "AI SDK：Vercel 出品的框架无关 TypeScript AI 开发工具包"
name: "AI SDK"
description: "用一套统一 API 接入 100+ 大模型，原生支持流式输出、结构化生成、工具调用与 UI 钩子，覆盖 Next.js、React、Vue、Svelte 与 Node.js。"
pubDate: 2027-01-02T00:27:00+08:00
author: "AIBOX"
draft: false
tags: ["AI", "SDK", "TypeScript", "Agent", "Vercel"]
icon: "/icons/ai-sdk.png"
---

在 TypeScript 项目里接大模型，最麻烦的往往是「换一家厂商就要重写一遍调用与流式解析」。Vercel 的 AI SDK 把这件事标准化了：无论后端是 OpenAI、Anthropic 还是 Google，前端是 React 还是 Vue，都用同一套函数与钩子，让模型切换变成改一行配置的事。

## 什么是 AI SDK？

AI SDK 是 Vercel 开源（Apache-2.0，约 26.7K Star，官网 ai-sdk.dev）的框架无关 TypeScript 工具包，用于构建 AI 应用与智能体。它用统一抽象接入 100+ 模型（可经 Vercel AI Gateway 免管多把密钥），内置流式响应、基于 Zod 的结构化对象生成、工具调用与多步 Agent 循环，并提供 `useChat` 等 UI 钩子快速搭建对话与生成式界面，适配 Next.js、React、Vue、Svelte 与 Node.js。

### 核心优势

1. **统一多模型层**：一行代码切换 100+ 模型服务商，也可通过 AI Gateway 统一管理密钥与配额
2. **流式与结构化输出**：原生流式响应，`generateText` / `generateObject` 配合 Zod schema 直接产出类型安全的结构化对象
3. **Agent 与工具调用**：`ToolLoopAgent` 支持多步推理、工具循环与沙箱执行，可构建编码或终端类智能体
4. **框架无关的 UI 钩子**：`useChat`、`useCompletion` 等覆盖主流前端框架，聊天界面不用自己造轮子

### 市场定位

AI 应用开发工具对比：

- **AI SDK**：TypeScript 全栈首选，模型层 + Agent + UI 钩子一体，与 Vercel 生态契合
- **LangChain / LangGraph**：Python 生态与复杂编排更强，节点与状态图抽象更重
- **直连厂商 SDK**：控制最精细，但每接一家都要单独适配流式与错误处理

做 Next.js / Node.js 技术栈的 AI 产品，AI SDK 的集成成本通常最低；与 [Chat SDK](/project/chat-sdk/) 配合还能把同一套 Agent 分发到 Slack、Telegram 等聊天平台。

## 快速上手

### 安装

需要 Node.js 22+：

```bash
npm install ai
```

### 生成文本

```ts
import { generateText } from 'ai';

const { text } = await generateText({
  model: 'openai/gpt-5.4',
  prompt: '用一句话解释什么是 Agent',
});
console.log(text);
```

也可安装 `@ai-sdk/openai` 等 provider 包直连特定厂商；前端用 `useChat` 即可快速接出流式对话界面。

## 使用建议

- **优先走统一模型字符串**：如 `openai/gpt-5.4`，日后换模型或换 Gateway 都不用改业务代码
- **结构化输出用 schema 约束**：需要稳定 JSON 时直接用 `generateObject` + Zod，比提示词里恳求模型「只输出 JSON」可靠得多
- **善用 UI 钩子**：`useChat` 已处理好流式拼接、中止与错误态，别重复实现

## 注意事项

- 需要较新的 Node.js 运行时（22+），老项目升级前先确认版本
- 经 AI Gateway 会经过 Vercel 中转，对数据出境有合规要求的场景需评估，或改用 provider 直连
- 模型名与能力更新很快，示例中的具体模型 ID 应以官方文档为准

## 总结

AI SDK 把「接模型、做流式、写 Agent、搭界面」这条链路用一套 TypeScript API 串了起来，大幅降低了全栈 AI 应用的样板代码。对 Vercel 生态或任何 Node/前端团队，它都是当前最顺手的起点之一；与 [Vercel](/project/vercel/) 的部署能力搭配尤其完整。

---

*本文最后更新于 2027 年 1 月 2 日*
