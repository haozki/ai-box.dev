---
category: "Agent"
title: "CowAgent：开源超级 AI 助理与 Agent Harness，多智能体、长期记忆与多通道接入"
name: "CowAgent"
description: "全面解析 CowAgent 的多智能体团队、三层长期记忆与多 IM 通道接入，帮助用户搭建 7×24 私人 AI 助理。"
pubDate: 2027-01-01T18:19:52+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Agent", "Bot", "Multi-Agent", "MCP"]
icon: "/icons/cowagent.png"
---

想要一个常驻本机或服务器、能在微信飞书钉钉里随时应答、还会自己拆解任务、记长期记忆、组团队干活的私人助理？CowAgent 前身是知名的 chatgpt-on-wechat，2026 年正式升级更名为 CowAgent，从「微信机器人」进化成了一套完整的 Agent Harness。

## 什么是 CowAgent？

CowAgent 是 zhayujie 开源的超级 AI 助理与 Agent Harness（MIT，约 47K Star）：能理解复杂任务并自主分解执行，内置文件、终端、浏览器、定时任务、联网搜索等 10+ 工具并支持 MCP；具备三层长期记忆与自动整理的知识库，可组建多智能体团队分工协作，并通过 Skill Hub 一键安装或对话创造技能。

### 核心优势

1. **多智能体团队**：创建多个 Agent 组成团队，成员各有独立记忆、能力与知识，分工完成复杂任务
2. **三层长期记忆**：上下文 → 天级 → 核心三层架构，每日「梦境蒸馏」自动整理为长期记忆与叙事日记
3. **多通道接入**：单个实例同时接入 Web 控制台、微信、飞书、钉钉、企微、QQ、公众号、Telegram、Slack、Discord
4. **一键安装**：安装脚本自动完成依赖、配置与启动，Web 控制台（`http://localhost:9899`）统一管理模型、渠道与技能
5. **工具与技能扩展**：10+ 内置工具 + MCP 协议，Skill Hub 一键装技能

### 市场定位

IM 助理与 Agent 平台里：

- **对话助理型**：如 [CowAgent](/project/cowagent/)、[WeClaw](/project/weclaw/)，核心是把 AI 接进日常聊天渠道、随时应答并逐步积累记忆
- **研发编排型**：如 [Paperclip](/project/paperclip/)、[Buzz](/project/buzz/)，核心面向工程团队的目标/代码协作

CowAgent 的差异化在于「从 chatgpt-on-wechat 沉淀而来的多渠道接入成熟度 + 多智能体团队 + 三层记忆蒸馏」，非常适合个人和小团队搭建一个全渠道、长期陪伴的私有 AI 助理。

## 快速上手

### 一键安装

```bash
bash <(curl -fsSL https://cdn.link-ai.tech/code/cow/run.sh)
```

### 配置模型与渠道

1. 安装启动后访问 `http://localhost:9899` 进入 Web 控制台
2. 在控制台填写模型 API Key，并接入需要的消息通道（微信 / 飞书 / 钉钉等）
3. 在技能广场搜索技能，用 `/skill install <名称>` 一键安装
4. 需要分工时，在控制台创建多个 Agent 组成团队并分配职责

## 使用建议

- **从单 Agent 起步**：先把一个助理和常用渠道跑顺，再逐步加成员组团队
- **重视记忆整理**：三层记忆与梦境蒸馏需要一定运行时间，长期用下来优势才明显
- **按需装技能**：技能广场按场景安装，避免一次性加载过多影响响应

## 注意事项

- 项目前身为 `chatgpt-on-wechat`，2026-04-13 更名 CowAgent，旧 GitHub 地址会自动重定向
- 商业侧由 LinkAI（link-ai.tech）提供云端托管与企业级支持，开源版可完全自建
- 同作者相关项目还有 cow-skill-hub（开源技能广场）、bot-on-anything、AgentMesh（多智能体框架）
- 接入公众号、企微等渠道需按各平台要求配置相应凭证与回调

## 总结

CowAgent 把一个全渠道聊天机器人升级成了带多智能体、长期记忆与技能生态的 Agent Harness。想在本机或服务器上养一个 7×24、跨微信飞书钉钉随时可召唤的私有助理，它是最成熟的开源方案之一。

---

*本文最后更新于 2027 年 1 月 1 日*
