---
category: "Agent"
title: "OpenHuman：开源个人 AI 超级智能框架，本地构建你的记忆树"
name: "OpenHuman"
description: "全面解析 OpenHuman 的记忆树、118+ 服务集成与 TokenJuice 压缩，帮助用户构建了解自己的本地 AI 助手。"
pubDate: 2027-01-01T18:22:23+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Agent", "个人助手", "本地优先"]
icon: "/icons/openhuman.png"
---

大多数 AI 助手「第一天不认识你」，每次都要重新交代背景。OpenHuman 换了个办法：自动连接你常用的 Gmail、Notion、GitHub、Slack、日历等上百个服务，每 20 分钟拉取一次最新数据，在本地慢慢长成一棵属于你的「记忆树」，让助手从第一天起就懂你的上下文。

## 什么是 OpenHuman？

OpenHuman 是 tinyhumansai 开源的个人 AI 超级智能框架（GPL-3.0，约 40K Star，早期 Beta）。它自动连接 Gmail、Notion、GitHub、Slack、Calendar 等 118+ 服务，每 20 分钟拉取最新数据构建本地「记忆树」；所有数据以 Obsidian 风格 Markdown 存入本地 SQLite，让 AI 助手从第一天起就认识用户，并内置模型路由与 TokenJuice 压缩层以降低上下文消耗。

### 核心优势

1. **记忆树**：自动同步多源数据、本地 Markdown 化存储，形成可持续更新的个人知识上下文
2. **118+ 内置集成**：Gmail / Notion / GitHub / Jira / Stripe 等开箱即用
3. **TokenJuice 压缩层**：最多降低约 80% token 消耗，长上下文更省
4. **模型路由**：单一订阅覆盖多模型，按任务自动选择
5. **本地优先**：Rust 核心 + Tauri 桌面 UI，数据留在本地

### 市场定位

个人 AI 助手里，[Manus](/project/manus/) 是云端通用执行、[CowAgent](/project/cowagent/) 偏多 IM 渠道应答，而 OpenHuman 独辟蹊径：

- **任务执行型 / 渠道助理型**：重在「帮你干活 / 随时应答」
- **个人记忆型**：如 OpenHuman，重在「先真正了解你」，再基于记忆主动给建议

它更像一个「本地个人上下文引擎」，适合希望 AI 真正记住自己工作与生活脉络、又在意数据不出本机的人。

## 快速上手

### 安装桌面客户端

从 [GitHub Releases](https://github.com/tinyhumansai/openhuman/releases) 下载桌面客户端（Rust + Tauri）并安装。

### 连接服务并构建记忆树

1. 启动后按引导授权连接 Gmail / Notion / GitHub 等账号
2. 等待系统每 20 分钟自动同步、逐步构建本地记忆树（以 Obsidian 风格 Markdown 存入本地 SQLite）
3. 记忆成形后，直接向助手提问，它会结合你的个人上下文给出贴合的回答与建议

## 使用建议

- **先连最核心的两三个服务**：从邮件、日历、文档起步，记忆质量比数量更重要
- **给同步留时间**：记忆树是逐步累积的，用几天后贴合度会明显提升
- **善用本地 Markdown**：记忆以可读文件落地，便于检查、修正与迁移

## 注意事项

- 项目处于**早期 Beta 阶段**，接口与功能可能变动
- 以 Rust 核心 + Tauri 桌面 UI 构建，强调本地优先与隐私；但连接外部服务需授予相应账号权限，授权范围要留意
- GPL-3.0 许可，二次分发需遵循对应开源义务

## 总结

OpenHuman 把「让 AI 真正认识你」落到了本地记忆树与上百个服务的自动同步上，并用 TokenJuice 压低上下文成本。如果你厌倦了每次都向助手重复自我介绍、又希望数据留在本机，它是一条值得关注的新思路。

---

*本文最后更新于 2027 年 1 月 1 日*
