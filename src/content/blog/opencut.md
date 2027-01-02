---
category: "创作"
title: "OpenCut：正在用 Rust 重写、面向多端的开源视频剪辑器"
name: "OpenCut"
description: "定位为剪映自托管替代的免费开源多端视频编辑器，现以 Rust 核心重写，规划插件架构、Editor API、MCP Server 与无头批量渲染。"
pubDate: 2027-01-01T22:01:18+08:00
author: "AIBOX"
draft: false
tags: ["视频创作", "视频编辑", "Web", "开源"]
icon: "/icons/opencut.png"
---

剪映好用，但闭源、云端绑定，想自托管或让 Agent 参与剪辑就没那么自由。OpenCut 是一个热门的开源替代：网页版已经可用，团队正在用 Rust 核心重写，目标是把插件架构、Editor API、MCP Server 与无头渲染一并做进来，覆盖网页、桌面与移动端。

## 什么是 OpenCut？

OpenCut 是 OpenCut-app 开源的免费多端视频编辑器（约 89.7K Star，MIT，官网 opencut.app），定位为剪映（CapCut）的自托管替代品。当前线上版本由 TypeScript 实现，正在用 Rust 核心重写：将引入插件优先架构与 Editor API、面向 AI Agent 的 MCP Server、无头模式（自动化与批量渲染），以及编辑器内嵌脚本标签页；桌面端与移动端尚未发布。重写前的版本保留在 `OpenCut-app/opencut-classic`，README 称其为「今天仍该用的那一版」。

### 核心优势

1. **自托管、开源免费**：数据留在自己手里，不依赖闭源云服务
2. **插件优先 + Editor API**：第三方可扩展编辑器能力
3. **规划 MCP Server 与无头模式**：面向 Agent 驱动剪辑与批量渲染
4. **社区热度高**：近 90K Star，赞助方含 fal.ai，生态关注度大

### 市场定位

视频编辑工具对比：

- **开源自托管、多端规划**：OpenCut，面向想要可控与可扩展的剪辑
- **对话式 Agent 剪辑**：[video-use](/project/video-use/)，以 Skill 形式让 Agent 剪已有素材
- **节点画布商业平台**：[LibTV](/project/libtv/)，托管式视频创作与编排
- **闭源主流**：剪映 / CapCut，功能成熟但闭源云端

想要一套能自托管、未来还能接 Agent 与插件的剪辑底座，OpenCut 是开源圈里最受关注的选择之一。

## 快速上手

### 用 proto 准备工具链

```bash
# Linux / macOS / WSL
bash <(curl -fsSL https://moonrepo.dev/install/proto.sh)
# Windows PowerShell
irm https://moonrepo.dev/install/proto.ps1 | iex

proto use    # 安装 .prototools 固定的工具链
```

### 启动编辑器

```bash
moon run web:dev      # 前端，localhost:5173
moon run api:dev      # 后端，localhost:8787
moon run desktop:dev  # 桌面端（开发中）
```

想立刻稳定使用，可优先考虑 `opencut-classic` 版本。

## 使用建议

- **生产用途先看 classic**：Rust 重写期间新架构尚在演进，稳定剪辑用 classic 更稳妥
- **关注 Release 节奏**：最新 tagged release 为 v0.3.0，按官方进度评估何时切换新核心
- **插件与 MCP 能力待落地**：若正是冲着 MCP/无头渲染而来，需留意对应功能是否已合并

## 注意事项

- 重写期间**暂不接受外部贡献**（README 明示尚未准备好接收外部 PR）
- 桌面端与移动端尚未发布，目前主要是 Web 版可用
- 官网只认 `opencut.app`：`opencut.net`、`opencut.pro` 均非官方；另有同名 SketchUp 插件、ComfyUI 节点等干扰项
- MCP Server、无头模式等属于规划/推进中能力，别当作已完全可用

## 总结

OpenCut 以开源自托管切入视频剪辑，并用 Rust 重写规划了插件、Agent 与无头渲染的长期蓝图。愿意跟随社区演进、看重可控性的用户值得关注；追求当下稳定，则先用 classic 版本。

---

*本文最后更新于 2027 年 1 月 1 日*
