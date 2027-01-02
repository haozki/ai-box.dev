---
category: "AI应用"
title: "Metabot：在飞书 / Telegram / 微信里遥控本地 Coding Agent"
name: "Metabot"
description: "全面解析 Metabot 的 IM 桥接、自托管架构与安装方式，帮助开发者用手机远程驱动本地 AI 编程代理。"
pubDate: 2027-01-01T17:26:12+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Agent", "IM", "远程开发"]
icon: "/icons/metabot.png"
---

出门在外，突然想让电脑上的 Coding Agent 跑个任务？如果把本地 Agent 接到飞书、Telegram 或微信，手机发条消息就能下单、看进度。Metabot 就是一个面向个人、可自托管的 IM ↔ Agent 工作台。

## 什么是 Metabot？

Metabot 是一个自托管的个人 Agent 工作台，把 Claude Code、Kimi Code、Codex CLI 等 Coding Agent 桥接到飞书、Telegram、微信等聊天平台，支持手机远程下发任务、实时跟进进度与合并 PR。它基于「本地 Core + IM Bridge + Web 控制台」架构，提供共享记忆、Agent 工厂、定时任务与通信总线。

### 核心优势

1. **多引擎支持**：Codex、Kimi Code、Claude Code 等兼容
2. **多渠道接入**：飞书、Telegram、微信均可作为消息入口
3. **本地自托管**：数据与控制权在自己手里，单 token 鉴权，不需要企业 SSO
4. **不止单 Agent**：Agent 团队与通信总线、定时任务调度

### 市场定位

和同类项目对比：GolemBot 偏通用框架与网关，WeClaw 专注微信入口；Metabot 更偏向「个人 Agent 工作台」，自带记忆、任务调度和 Agent 协作，开箱即用程度更高。

## 快速上手

```bash
curl -fsSL https://raw.githubusercontent.com/xvirobotics/metabot/main/install.sh | bash
```

运行一键安装脚本，选择引擎并登录；按引导连接飞书 / Telegram，最后用 `metabot status` 验证服务状态。

**使用效果**：在手机聊天里给机器人发指令，即可远程驱动本地 Coding Agent 执行任务，并实时收到结果。

## 使用建议

- **用飞书 / Telegram 做通知渠道**：长任务完成或出错时主动通知
- **定时任务**：把例行的检查、构建、报告交给调度器
- **注意权限**：能够驱动本地终端，token 与会话不要外泄

## 注意事项

- MIT 开源，TypeScript 编写，要求 Node.js >= 22.19
- GitHub Stars 约 972，属于新项目（2026-08 建档），长期维护情况待观察
- 让 IM 消息可以驱动本地命令，务必只在可信渠道与个人账号使用

## 总结

Metabot 把「本地 Coding Agent」和「手机聊天软件」接到了一起：你不在电脑前，也能继续推进任务。它适合重度使用 Claude Code / Codex 的开发者，作为一个自托管的远程指挥台。

---

*本文最后更新于 2027 年 1 月 1 日*
