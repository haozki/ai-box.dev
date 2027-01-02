---
category: "AI应用"
title: "GolemBot：把 Coding Agent 变成能接入 IM 和 HTTP 的机器人"
name: "GolemBot"
description: "全面解析 GolemBot 的 Agent 运行时兼容、IM 网关与部署流程，帮助开发者把 Claude Code、Codex 等接入聊天渠道。"
pubDate: 2027-01-01T17:26:09+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Agent", "部署", "IM"]
icon: "/icons/golembot.png"
---

Claude Code、Codex 这些 Coding Agent 很强，但通常只能在终端里用。如果把它接到 Slack、Telegram、飞书里，就可以在聊天窗口里给它派活、看进度——GolemBot 做的就是这层「把 Agent 变成机器人」的胶水。

## 什么是 GolemBot？

GolemBot 是一个开源框架，用于把 Claude Code、Codex、OpenCode 等 Coding Agent 转化为可部署的 AI 助手。它支持通过 Provider 路由接入多种大模型，并可将助手部署到 Slack、Telegram、飞书、钉钉等 IM 平台，或嵌入自有产品。

### 核心优势

1. **多 Agent 运行时兼容**：Claude Code、Codex、OpenCode 等 Coding Agent 都能接
2. **技能生态直接复用**：可一键安装 13,000+ OpenClaw Skills
3. **内置 IM 与 HTTP 网关**：一套配置同时对外提供聊天渠道与 HTTP 接口
4. **轻量部署**：一条 npm 命令即可开始，基于 TypeScript，需要 Node.js 18+

### 市场定位

「把 Agent 接到聊天渠道」这一方向上，几个项目的侧重点不同：

- **GolemBot**：偏开发框架，强调 Agent 运行时兼容与网关能力
- **WeClaw**：专注微信入口，把微信当作 Agent 的操作界面
- **Metabot**：偏个人工作台，自带记忆、定时任务与 Agent 团队

GolemBot 的优势在于：定位轻、通用性强，适合开发者自己动手把 Agent 接进团队现有的 IM。

## 快速上手

```bash
npm install -g golembot
golembot init -e claude-code -n my-bot
golembot gateway
```

`init` 会初始化一个绑定 Claude Code 的机器人配置，`gateway` 启动 IM 与 HTTP 服务。之后按提示补齐各渠道的凭据即可在聊天里对话。

## 使用建议

- **先跑通本地**：用 `golembot gateway` 先验证 HTTP 与单渠道，再逐一添加 IM
- **模型按任务选**：在 Provider 里配置多个模型路由，让简单任务走便宜模型
- **注意权限边界**：Coding Agent 能改文件、执行命令，接入群聊前确认谁可以触发

## 注意事项

- MIT 开源，TypeScript 编写，要求 Node.js >= 18
- 让 Coding Agent 在聊天里被陌生人触发有风险，务必做好身份鉴权与范围限制

## 总结

GolemBot 不重新发明 Agent，而是补齐「入口」这一块：把你已经在用的 Coding Agent 变成一个能接入 IM 与 HTTP 的助手。对想把 AI 编程能力带进团队聊天工具的开发者，这是条很直接的路径。

---

*本文最后更新于 2027 年 1 月 1 日*
