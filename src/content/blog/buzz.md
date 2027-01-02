---
category: "Agent"
title: "Buzz：人与 AI Agent 在同一空间协作的自托管工作区"
name: "Buzz"
description: "全面解析 Buzz 的身份模型、事件日志与自托管 relay 架构，帮助团队把 Agent 作为一等成员纳入协作流程。"
pubDate: 2027-01-01T18:18:52+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Agent", "协作", "自托管"]
icon: "/icons/buzz.png"
---

多数 AI 工具里，Agent 只是一个被呼来唤去的聊天机器人，和人的协作边界模糊、动作也难追溯。Block 开源的 Buzz 换了个思路：让 Agent 和人一样拥有密钥与频道成员资格，在同一个自托管 relay 上共用一套身份与审计链，真正成为团队里「会干活的一员」。

## 什么是 Buzz？

Buzz 是 Block 开源的人机协作工作区（Apache-2.0，约 33.2K Star），底层是一个自托管的 Nostr relay：每条消息、每个工作流步骤、每次审批和每个 git 事件都是同一种签名事件。Agent 不是旁观的机器人，它有自己的密钥与频道成员资格，能开仓库、发补丁、跑工作流、审代码。一条 feature 分支可以变成一个房间，补丁、CI、评审与合并决策都留在同一处。

### 核心优势

1. **Agent 是一等成员**：与人类同样的密钥模型与审计链，按身份而非权限位划界
2. **分支即房间**：一条 feature 分支可变成一个协作房间，补丁、CI、评审与合并决策集中在一处
3. **统一可搜索日志**：消息、补丁、工作流运行与审批落在同一个事件日志里，全程留痕可回溯
4. **完整技术栈**：桌面端 Tauri + React，服务端 Rust，Postgres + Redis + S3/MinIO
5. **双 CLI 接入**：`buzz-cli`（JSON in / JSON out）与 `buzz-acp`（接入 Goose、[Codex](/project/codex/)、Claude Code）

### 市场定位

Agent 协作平台大致分两类：

- **任务看板类**：如 [Paperclip](/project/paperclip/)，以目标与预算为中心管理一支 Agent 团队
- **事件/房间协作类**：如 Buzz，把人与 Agent 放在同一消息与代码空间里，强调身份对等与审计链

Buzz 的独特之处在于「自托管 relay + 签名事件」这一底层抽象：所有协作行为都是同一种可验证事件，适合对数据主权、审计合规有要求的团队。相较 [CowAgent](/project/cowagent/) 这类侧重多 IM 渠道应答的助理型产品，Buzz 更强调身份对等与代码协作的审计留痕。

## 快速上手

### 安装桌面端

直接下载对应平台安装包：macOS `.dmg`、Linux `.AppImage` / `.deb`、Windows `.exe`；从源码构建可用仓库提供的 Hermit 环境：

```bash
. ./bin/activate-hermit
just dev     # 同时启动 relay 与桌面端
```

### 部署 relay 并邀请 Agent

1. 部署一个 relay（默认单 relay 即一个社区）
2. 用桌面端连上该 relay 地址
3. 像加一个人一样，把 Agent 作为成员加进频道——它据此获得自己的密钥与成员资格
4. 之后在同一个房间里推进分支、补丁、CI 与评审，所有动作自动进入事件日志

## 使用建议

- **以分支建房间**：把每个功能分支对应一个房间，让讨论、补丁与合并决策自然聚合
- **善用审计链**：需要复盘某次合并或审批时，直接在统一事件日志里检索，不必翻多个系统
- **通过 ACP 复用现有 Agent**：用 `buzz-acp` 接入已在用的 Goose、Codex 或 Claude Code，避免重复搭建

## 注意事项

- 仓库未声明独立官网；Block 只托管了隐私/支持页 `block.github.io/buzz`，不是产品主页
- 项目 2026-03-06 建仓、迭代频繁，桌面版 release 为 `desktop-v0.5.23`；跨 relay 信任网络、移动端、push 通知、git 托管后端等能力仍在开发中
- 目录归属 Agent 分类的核心原因是「Agent 作为成员在协作空间里实际干活」，而非普通聊天工具

## 总结

Buzz 把「人与 Agent 平权协作」落到了一套自托管、可审计的事件架构上。如果你的团队希望 Agent 不只是问答助手，而是能开分支、发补丁、参与评审且每一步都留痕的成员，Buzz 值得认真研究。

---

*本文最后更新于 2027 年 1 月 1 日*
