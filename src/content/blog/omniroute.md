---
category: "辅助工具"
title: "OmniRoute：把多家 AI 额度聚合成一个带压缩管线的自托管网关"
name: "OmniRoute"
description: "自托管 AI 网关，用 OpenAI 兼容端点聚合 352 家 Provider 与 1200+ 模型，内置配额感知回退、19 种路由策略与压缩管线，官方称省 15–95% token。"
pubDate: 2027-01-02T01:36:00+08:00
author: "AIBOX"
draft: false
tags: ["AI", "CLI", "网关", "模型路由", "Token优化"]
icon: "/icons/omniroute.png"
---

编码 Agent 要接好几家模型来源，配额耗尽又要手动切，token 花得还快。OmniRoute 把各家额度聚成一个本地 OpenAI 兼容端点，配 19 种路由策略与配额感知自动回退，请求默认走 `RTK → Caveman` 压缩管线（官方称省 15–95%），还带 Dashboard、桌面端与 MCP/A2A 接口。

## 什么是 OmniRoute？

OmniRoute 是 diegosouzapw 开源（MIT，约 67.3K Star，官网 omniroute.online）的自托管 AI 网关，把各家 AI 厂商额度聚合成一个本地 OpenAI 兼容端点供 Claude Code、Codex、Cursor 等接入。内置配额感知自动回退与 19 种路由策略（含 8 个零配置 `auto` 变体如 `auto/coding`、`auto/cheap`、`auto/offline`），请求默认经 `RTK → Caveman` 压缩栈（代码块/URL/JSON 由保留引擎跳过，官方均值省 89.2%），并提供 80+ 命令 CLI、MCP/A2A 服务端、远程模式（scoped token 指向 VPS）、Web Dashboard、Electron 桌面、macOS 菜单栏、Android Termux、PWA 与 VS Code 扩展。

### 核心优势

1. **聚合规模大**：一个端点接入 352 家 Provider、1200+ 模型，无需逐个维护 SDK 与 Key
2. **token 压缩管线**：`RTK → Caveman` 叠加压缩，保留引擎跳过代码/URL/JSON
3. **自动回退与策略**：配额感知回退 + 8 个 `auto` 变体 + 3 层韧性
4. **多端交付**：npm / Docker（AMD64+ARM64）/ 桌面 / 菜单栏 / Termux / PWA / 扩展
5. **Agent 可反向驱动网关**：MCP/A2A 服务端让 Agent 管理路由本身

### 市场定位

本地模型网关对比：

- **OmniRoute**：自托管重网关，Provider 目录 + 压缩管线 + 桌面端，功能最全
- **[OpenRelay](/project/openrelay/)**：聚合本机/IDE 免费额度，覆盖面广含 IDE 代理，更轻
- **[magpie](/project/magpie/)**：菜单栏统一管理多 Agent 模型与账号，轻量
- **[LiteLLM](/project/litellm/)**：Python 库 + 企业网关，偏工程集成与预算治理

要压缩省 token 与超大 Provider 目录，OmniRoute 很突出；与 [Codex Router](/project/codex-router/) 同属本地路由层但体量更重。

## 快速上手

### 安装

```bash
npm install -g omniroute
omniroute
```

### 使用

访问 Dashboard `http://localhost:20128`，在 Providers 连接一个免凭证来源（如 OpenCode Free）或复制 API Key，再把编码工具 Base URL 指向 `http://localhost:20128/v1`、模型填 `auto`；也可用 `curl` 直接验证端点。

## 使用建议

- **先用 `auto` 系列起步**：`auto/coding`、`auto/cheap` 等零配置，省去手工选模型
- **信任压缩管线前先测质量**：压缩省 token，但关键任务核对输出完整性
- **远程模式用最小权限 token**：`read`/`write`/`admin` 分级，按用途签发

## 注意事项

- 免费额度口径来自 README 自述（约 452 条免费档、1.47B 免费 token/月，每两周重审、数值可升降），以实际目录为准
- 默认分支 `release/v3.8.51`，版本迭代快
- **同名易混**：`omnilabs-ai/OmniRouter` 是停更无关项目；仓库自带合规与安全文档可参考

## 总结

OmniRoute 把「多来源聚合 + 智能路由回退 + token 压缩」做成了一个自托管重网关，对想省成本、少维护 Key 又需要多端体验的编码 Agent 用户很有吸引力。使用时留意压缩对输出的影响与免费额度口径；更轻的菜单栏管理可看 [magpie](/project/magpie/)，聚合 IDE 额度可看 [OpenRelay](/project/openrelay/)。

---

*本文最后更新于 2027 年 1 月 2 日*
