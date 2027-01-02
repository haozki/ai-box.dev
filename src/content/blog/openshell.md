---
category: "辅助工具"
title: "OpenShell：NVIDIA 出品的智能体安全私有运行时"
name: "OpenShell"
description: "NVIDIA 开源的 Agent 隔离沙箱运行时，让自主 Agent 在受控私有环境中读文件、装包、调 API，配套 TS/Go/Rust SDK 与公开技能。"
pubDate: 2027-01-02T01:38:00+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Agent", "沙箱", "Rust"]
icon: "/icons/openshell.png"
---

自主 Agent 要真干活就得能读文件、装依赖、调 API，可一旦失控代价很高。NVIDIA 的 OpenShell 给这批 Agent 搭了一层私有隔离运行时：让它们在沙箱里放开手脚，宿主机与数据保持私有安全，默认沙箱镜像是干净的精简 Ubuntu，Agent 需你自己装进去再跑。

## 什么是 OpenShell？

OpenShell 是 NVIDIA 开源（Apache-2.0，约 15.8K Star，Rust 编写，文档 docs.nvidia.com/openshell）的智能体安全私有运行时。它为一批自主 Agent 提供受控沙箱与隔离运行环境，同时保持数据私有；安装后配置好 CLI 与本地网关，默认沙箱镜像是未装任何 Agent 的最小 Ubuntu，需自行把 Agent 装入其中再运行。支持 Docker、Podman 或宿主虚拟化（需 Linux、Apple 芯片 macOS 或 WSL 2），提供 TypeScript、Go、Rust 三种 SDK 连接网关，并发布可装进编码 Agent 的公开技能（`npx skills add NVIDIA/OpenShell`）。

### 核心优势

1. **隔离且私有**：Agent 在沙箱内执行真实操作，与宿主机隔离、数据不外泄
2. **默认最小镜像**：未预装 Agent 的精简 Ubuntu，按需装入，攻击面可控
3. **三语言 SDK**：TypeScript / Go / Rust 连接本地网关，易于集成
4. **大厂背书与技能包**：NVIDIA 维护、Apache-2.0，附官方 Agent 技能

### 市场定位

Agent 沙箱对比：

- **OpenShell**：私有运行时 + 隔离沙箱 + 多语言 SDK，偏「自管一批自主 Agent」的运行时
- **[E2B](/project/e2b/)**：SDK 驱动的云端 microVM 沙箱，可托管或 BYOC
- **[exe.dev](/project/exe-dev/)**：可 SSH 的完整持久 Linux 虚拟机，偏开发/部署机

要在本机或自有虚拟化上安全运行一批自主 Agent，OpenShell 的私有运行时定位很清晰；与 [E2B](/project/e2b/) 是执行隔离层的两种部署取向。

## 快速上手

### 安装

```bash
curl -LsSf https://raw.githubusercontent.com/NVIDIA/OpenShell/main/install.sh | sh
```

### 使用

安装器创建 CLI 与本地网关；按文档把真实 Agent 装进沙箱镜像后，通过 SDK 或 CLI 把应用连到网关，让 Agent 在沙箱内执行任务。

## 使用建议

- **最小镜像原则**：只装任务必需的 Agent 与依赖，别把宿主工具链整包搬进沙箱
- **按语言选 SDK**：集成现有系统时选对应 TS/Go/Rust SDK 连网关
- **装官方技能到编码 Agent**：让 Claude Code 等直接会用 OpenShell 起沙箱

## 注意事项

- 支持矩阵：Linux、Apple 芯片 macOS、Windows 需 WSL 2（实验性），依赖 Docker / Podman / 宿主虚拟化
- **会收集匿名遥测**：仅运行类目与计数，不含沙箱名称与内容；介意可查文档关闭方式
- 默认镜像不含 Agent，首次使用需自行装入并配置

## 总结

OpenShell 把「让自主 Agent 安全干活」落成了一个可自管的私有运行时：隔离沙箱、最小镜像、多语言 SDK 与官方技能齐备，又带 NVIDIA 的工程背书。对在意数据私有、希望在本机/自有虚拟化上受控运行 Agent 的团队，它与云端取向的 [E2B](/project/e2b/) 形成互补；留意其匿名遥测与支持平台范围即可。

---

*本文最后更新于 2027 年 1 月 2 日*
