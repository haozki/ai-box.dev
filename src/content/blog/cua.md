---
category: "浏览器"
title: "Cua：给 AI Agent 一台可后台操作的真实计算机"
name: "Cua"
description: "开源 Computer-Use 基建，让 Agent 通过 CLI、MCP 或 SDK 在后台驱动 macOS/Windows/Linux 原生应用与浏览器，不抢光标，并提供隔离沙箱与云端桌面调度。"
pubDate: 2027-01-02T01:54:00+08:00
author: "AIBOX"
draft: false
tags: ["浏览器", "AI", "Computer Use", "沙箱", "开源"]
icon: "/icons/cua.png"
---

浏览器只是桌面的一部分。Cua 把目标放大到「整台计算机」：让 Agent 在后台打开原生应用、操作浏览器、点击菜单，全程不抢你的鼠标和前台窗口，还能在隔离沙箱或云端桌面里批量跑任务。

## 什么是 Cua？

Cua 是 [trycua/cua](https://github.com/trycua/cua)（官网 cua.ai，约 22.7K Star，MIT）的开源 Computer-Use 基础设施，由几块拼成：**Cua Driver** 通过 CLI、MCP 或类型化 SDK 让 Agent 在后台驱动 macOS、Windows、Linux 的原生应用与浏览器；**Cua Sandbox** 提供跨系统隔离沙箱；**Cua Fleets** 云端批量调度桌面（按 vCPU / 内存计费）；**Lume** 在 Apple Silicon 本地跑 macOS / Linux 虚拟机；**Cua Bench** 负责生成任务与评测轨迹。

### 核心优势

1. **后台交付（Background delivery）**：Agent 操作应用时不抢占用户光标、键盘与前台窗口
2. **三种接入方式**：CLI、MCP 与类型化 SDK（Python 侧 `pip install cua`）
3. **完整基建栈**：驱动 + 隔离沙箱 + 云端舰队 + 本地 VM + 评测工具
4. **自我验证**：可让 Agent 在真实应用里完成任务并核对结果，如打开计算器确认 6×7=42

### 市场定位

「让 Agent 操作图形界面」的基础设施对比：

- **整台桌面**：Cua，覆盖原生应用与浏览器，后台不抢焦点
- **只做浏览器**：[browser-use](/project/browser-use/)、[obscura](/project/obscura/)，聚焦网页场景
- **手机设备**：[pinky](/project/pinky/)，把真机接入 MCP 并带审批网关

当任务要跨多个桌面应用而非只在网页里完成，Cua 的粒度更合适。

## 快速上手

### 安装

macOS / Linux 安装 Driver，Windows 用 PowerShell：

```bash
/bin/bash -c "$(curl -fsSL https://cua.ai/driver/install.sh)"
```

```powershell
irm https://cua.ai/driver/install.ps1 | iex
```

沙箱 SDK 用 `pip install cua`，评测工具用 `uv tool install 'cua-bench[browser]'`。

### 基本使用

接好 Driver 后把自己的 Agent 接进来，让它打开计算器算出 `6 × 7` 并自行核对显示是否为 42，即可验证桌面操作链路已通。

## 使用建议

- **先用本地 Driver 跑通**：确认后台操作与前台互不干扰，再考虑云端 Fleets
- **敏感任务放 Sandbox**：隔离环境降低对主系统的影响
- **用 Cua Bench 做回归**：批量造任务、导出轨迹，量化 Agent 稳定性

## 注意事项

- `c/ua` 是旧写法 / 旧域名（trycua.com），现统一为 Cua，并非另一家公司
- 开源部分为 Driver / Sandbox / Lume / Bench，**Cua Fleets 是商业云服务**，按用量计费
- 仓库主语言字段显示 HTML（README 富媒体所致），实为 Python + Rust + TypeScript 多语言仓库
- 后台操作桌面应用依赖各系统辅助功能 / 自动化权限，首次授权需手工确认

## 总结

Cua 把 Computer-Use 从「驱动一个浏览器」扩展到「调度一整台桌面」，且兼顾本地后台不打扰与云端批量扩展。对构建通用桌面 Agent 的团队，它提供了一套少见的完整开源骨架。

---

*本文最后更新于 2027 年 1 月 2 日*
