---
category: "Skills&MCP"
title: "Claude-to-IM Skill：在 Telegram、Discord、飞书里远程指挥编码 Agent"
name: "Claude-to-IM"
description: "把 Claude Code / Codex 桥接到 IM 平台，支持从 Telegram、Discord、飞书聊天窗口远程派发编码任务。"
pubDate: 2027-01-01T19:11:49+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Skills", "IM", "桥接", "远程控制"]
icon: "/icons/claude-to-im-skill.png"
---

编码 Agent 再强，也得守在电脑前盯着终端。Claude-to-IM Skill 把 Claude Code、Codex 接到即时通讯工具上，让你在手机上打开 Telegram、Discord 或飞书，就能像给同事发消息一样下达任务、查看进度，把「随时随地带个编程助手」变成现实。

## 什么是 Claude-to-IM Skill？

Claude-to-IM Skill 是 op7418（郭浩）开源的技能（约 2.7K Star，skills.sh 安装量约 6.6K，技能名 `claude-to-im`）。它在 IM 平台与本机编码 Agent 之间架起一座桥：消息进来自渠道转发给 Claude Code / Codex，Agent 执行结果再回传到聊天窗口。支持 Telegram、Discord 以及飞书 / Lark，适合移动端远程指挥。

### 核心优势

1. **多 IM 渠道**：Telegram、Discord、飞书 / Lark 均可接入
2. **兼容主流 Agent**：同时支持 Claude Code 与 Codex
3. **移动端友好**：通勤、外出时用手机即可派活与查看结果
4. **安装轻量**：以技能形态分发，按引导完成渠道配置即可用

### 市场定位

「远程指挥 Agent」还有更重的桌面方案，例如 [AionUi](/project/aionui/) 把 20+ Agent CLI 收进统一工作台并支持微信/钉钉/飞书与定时调度。二者取向不同：

- **Claude-to-IM**：轻量桥接，聚焦把已有 Claude Code / Codex 接到 IM
- **AionUi 等工作台**：多 Agent 统一管理 + 远程 + cron 自动化的一体化壳

只想给某个编码 Agent 加个手机入口，用 Claude-to-IM 更直接；要统一调度多个 CLI 并做定时自动化，则考虑 AionUi。

## 快速上手

### 安装

```bash
npx skills add op7418/claude-to-im-skill
```

### 配置渠道并派发任务

1. 按技能文档在对应 IM 平台创建机器人，拿到 token / Webhook 等凭据
2. 将凭据填入技能配置，并确认本机 Claude Code / Codex 可正常运行
3. 在聊天窗口发一条消息测试，例如「看一下 home 目录里这个项目的测试为什么失败」

Agent 在本机执行，结果回传到聊天窗口。注意电脑需保持开机并运行相应服务。

## 使用建议

- **给机器人设白名单**：限定可对话的用户或群组，避免任何人都能触发本机编码操作
- **任务描述写清楚**：移动端输入有限，尽量说明目标目录与期望动作，减少来回澄清
- **敏感操作留确认**：涉及删除、提交、对外发布等动作，建议先在本地或明确确认后执行

## 注意事项

- 桥接意味着「聊天消息可触发本机命令」，务必保管好机器人凭据并控制访问权限
- 远程执行依赖本机在线，休眠或关机时任务无法进行
- IM 平台消息长度与格式有限制，长日志建议让 Agent 摘要后再回传

## 总结

Claude-to-IM Skill 用一座轻量桥梁把 Claude Code / Codex 接进常用 IM，让编码 Agent 不再被绑在电脑前。对经常移动办公、希望随手派活的开发者，这是成本很低的效率升级。

---

*本文最后更新于 2027 年 1 月 1 日*
