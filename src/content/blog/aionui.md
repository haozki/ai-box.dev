---
category: "Agent"
title: "AionUi：本地优先的开源 AI 协作工作台，统一调度多款 Agent CLI"
name: "AionUi"
description: "全面解析 AionUi 的多 Agent 统一调度、远程控制与定时自动化能力，帮助用户在本地搭建自己的 AI 协作中心。"
pubDate: 2027-01-01T18:18:42+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Agent", "桌面应用", "自动化"]
icon: "/icons/aionui.png"
---

命令行 Agent 越强，问题也越具体：Claude Code、Codex、Gemini CLI 各装一套，各自一个终端窗口，人不在电脑前就全都没法用。AionUi 把 20 多款 Agent CLI 收进一个本地桌面工作台，还能用手机远程下指令、按 cron 定时跑任务，让这些 Agent 真正 24 小时为你干活。

## 什么是 AionUi？

AionUi 是 iOfficeAI 开源的本地优先 AI 协作工作台（Apache-2.0，约 33K Star），把 Claude Code、Codex、Gemini CLI 等 20+ 命令行 Agent 统一到一个桌面界面里管理。它既是一层多 Agent 的图形壳，也是一套远程与定时调度系统：可通过 Telegram、微信、飞书（Lark）、钉钉或 WebUI 远程下达指令，并按 cron 排程让 Agent 持续自动执行，所有数据保留在本地，不经由官方服务器中转。

### 核心优势

1. **多 Agent 一个界面**：20+ 命令行 Agent 统一接入，不必在多个终端间来回切换
2. **远程控制**：从手机经 Telegram / 微信 / 飞书 / 钉钉下发任务，离开电脑也能继续
3. **定时自动化**：cron 调度让 Agent 按计划 24/7 自主运行，适合报表、巡检等重复任务
4. **办公工具箱**：本地原生生成 PPT、Excel、Word、PDF，不止于写代码
5. **统一 MCP**：一次配置自动同步到所有已接入的 Agent，省去重复配置
6. **数据本地化**：任务与文件都留在本机，不依赖官方云端中转

### 市场定位

多 Agent 工作台近一年大量涌现，大致可分两类：

- **本地调度壳类**：如 AionUi，侧重把本机已装的 CLI 收进统一界面，强调本地优先与远程/定时控制
- **云端并行编排类**：如 [Orca](/project/orca/)、[Paseo](/project/paseo/)，侧重多 worktree 并行与跨端同步

AionUi 的差异点在「本地数据 + 国内 IM 渠道（微信/钉钉/飞书）+ 办公文档生成」，对习惯在国内 IM 里指挥 Agent、又在意数据不出本机的用户更贴合。与 OpenClaw、Hermes Agent 等 CLI 生态兼容。

## 快速上手

### 安装桌面客户端

从 [GitHub Releases](https://github.com/iOfficeAI/AionUi/releases) 下载对应平台安装包（macOS / Windows / Linux）并安装：

```bash
# 打开 https://github.com/iOfficeAI/AionUi/releases
# 下载对应系统版本后按常规方式安装
```

### 连接 Agent 并下达任务

1. 打开 AionUi 客户端，在设置中连接本机已安装的 Claude Code / Codex 等 CLI
2. 在对话框描述任务，例如「生成本周销售报告」
3. Agent 在本地执行，结果回传到界面；也可绑定 Telegram / 微信等渠道，用手机远程追加指令或查看进度
4. 需要定时执行的任务，配置 cron 表达式即可让它自动循环运行

## 使用建议

- **先把常用 CLI 接齐**：统一 MCP 配置的优势要在多个 Agent 都接入后才明显
- **远程渠道按需开启**：只在需要移动办公时绑定 IM 渠道，并注意给机器人设置访问权限
- **定时任务先手动验证**：cron 正式启用前先手动跑一次，确认提示词与权限无误，避免无人值守时反复出错

## 注意事项

- 项目以 Apache-2.0 开源，官网为 `aionui.com`（部分页面写作 `www.aionui.com`），仓库原 `iOfficeAI/AionUi` 指向同一项目
- 远程控制与定时自动化依赖本机保持开机并运行客户端，电脑休眠或关机时任务会中断
- 让 Agent 本地操作文件与生成文档时，建议先确认工作目录与文件权限范围

## 总结

AionUi 把「本地多 Agent 管理 + 手机远程指挥 + 定时自动执行 + 办公文档生成」打包进一个桌面工作台。如果你已经装了好几个 Agent CLI，又希望人不在电脑前也能让它们持续干活，它会是一个省心的统一入口。

---

*本文最后更新于 2027 年 1 月 1 日*
