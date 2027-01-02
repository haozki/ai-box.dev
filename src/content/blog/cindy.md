---
category: "Agent"
title: "Cindy：开源 AI Agent 客户端，桌面与手机同用，可切换 Claude Code、Codex、Pi 引擎"
name: "Cindy"
description: "全面解析 Cindy 的多端同会话、中途换引擎与 Lead+Workers 并行能力，帮助用户跨设备接力 Agent 任务。"
pubDate: 2027-01-01T18:19:15+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Agent", "桌面端", "移动端", "TypeScript"]
icon: "/icons/cindy.png"
---

在电脑前开了一个 Agent 任务，出门就想接着看进度、补一句话；更麻烦的是，同一个任务有时想用 Claude Code，有时又想换 Codex，换了就得从头重来。Cindy 把「电脑当服务端、手机续聊」和「任务中途换引擎并交接上下文」做成了同一套开源客户端。

## 什么是 Cindy？

Cindy 是 makecindy 开源的 AI Agent 客户端（Apache-2.0，约 11.9K Star），桌面端与 iOS / Android 共用同一会话，可驱动 Claude Code、Codex、Pi 执行编码与日常工作，任务中途可换引擎并交接上下文。它支持 Lead+Workers 并行、独立 Git worktree、远程桌面、浏览器与电脑操作、定时自动化、持久记忆、Skills 与 SkillHub、MCP，并接入微信、飞书、钉钉、Slack、Telegram、Discord 等聊天渠道。

### 核心优势

1. **多端同一会话**：电脑当服务端，手机续聊、看文件，内置远程桌面可直接操作电脑
2. **中途换引擎**：Claude Code / Codex / Pi 随客户端安装，换 harness 时交接已有上下文
3. **Lead + Workers 并行**：主 Agent 拆活给 Worker，本地 Worker 可选独立 Git worktree，混合引擎并设 reviewer / tester
4. **跟进 PR**：GitHub / GitLab 的 CI 失败、评审意见与合并冲突在后台持续处理
5. **不止编码**：computer use 操作桌面应用、内置浏览器、生成 Office 文档与图像视频、语音对话
6. **自动化与扩展**：cron / interval / webhook 定时任务、持久记忆、SkillHub、插件与 MCP

### 市场定位

多端 Agent 控制台是近期热点，可横向参照：

- **并行 worktree 型**：如 [Orca](/project/orca/)、[Paseo](/project/paseo/)，强调一条提示扇出多个 Agent 对比
- **多端同会话 + 换引擎型**：如 Cindy，强调手机与电脑接力、中途切换 harness 且保留上下文

同层的还有 [T3 Code](/project/t3-code/)。Cindy 的差异点是「换引擎不丢上下文 + computer use 操作桌面 + 自带远程桌面」，更像一个随身的全能 Agent 遥控器。

## 快速上手

### 安装

桌面端（Electron）与移动端（Expo / React Native）可从 [cindy.app/download](https://cindy.app/download) 下载。开发者从源码运行需 Node.js ≥ 22.13、pnpm 11.x 与 Git LFS：

```bash
git clone https://github.com/makecindy/cindy.git
cd cindy
git lfs pull
pnpm install
```

### 开始一个跨端任务

1. 安装后登录 Cindy 账号（或在登录页选 **Skip Sign-In** 走纯本地模式）
2. 接入已有 Claude / ChatGPT 订阅或自备 API Key，新建任务并选工作目录
3. 同一账号在手机端打开，即可接着同一任务续聊、看文件或远程操作桌面
4. 需要并行开发时，启用 Lead + Workers 并给 Worker 分配独立 worktree 与 reviewer

## 使用建议

- **先确定主引擎**：把最常用的 Claude Code / Codex 配好，再体验中途切换的上下文交接
- **手机端用于跟进与审批**：长任务在电脑跑，通勤时用手机看进度、补指令，效率最高
- **并行任务开独立 worktree**：多个 Worker 同时改代码时务必隔离工作树，避免互相覆盖

## 注意事项

- 仓库只包含桌面/移动**客户端**（pnpm monorepo：`apps/desktop`、`apps/mobile`、`packages/*`），后端服务在另一仓库、未包含其中；不登录可纯本地使用，但依赖服务端的能力不可用
- 大陆网络访问 `cindy.app` 会 302 到 `cindy.cn/region-notice`——官方分国际版与国内版（README 的 `--region=cn|global`）
- 官方构建带 TapDB 使用统计（设置里可关，本地模式不上报），不含对话、提示词与文件数据

## 总结

Cindy 把「跨端接力」和「引擎可换」这两个高频痛点放在了同一个开源客户端里，再叠上并行 Worker、computer use 与多 IM 接入。如果你经常在电脑和手机之间切换、又不想被单一 Agent 引擎绑死，Cindy 很值得试。

---

*本文最后更新于 2027 年 1 月 1 日*
