---
category: "内容分发"
title: "AiToEarn：面向一人公司的 AI 内容营销与 14 平台分发智能体"
name: "AiToEarn"
description: "把内容创作、多平台分发与变现串成流水线的开源 AI 营销智能体，一次创作即可投放国内外 14 个平台。"
pubDate: 2027-01-01T19:35:28+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Agent", "内容营销", "多平台分发"]
icon: "/icons/aitoearn.png"
---

一个人做内容最累的不是写，而是写完还要挨个平台改格式、传图、排期、盯互动。AiToEarn 干脆把「创作—分发—变现」整条链路交给 AI Agent：生成图文或视频草稿，一键投到国内外 14 个平台，再用日历统一排期，让一人公司也能像团队一样运营矩阵。

## 什么是 AiToEarn？

AiToEarn 是 yikart 开源的 AI 内容营销与多平台分发平台（MIT 许可，约 26K Star，官网 aitoearn.ai），面向一人公司（OPC）、创作者与品牌。它用 Agent 把内容创作、分发与变现串成一条流水线：生成图文或视频草稿后，一键分发到抖音、小红书、快手、B站、视频号、公众号，以及 TikTok、YouTube、Facebook、Instagram、Threads、X、Pinterest、LinkedIn 共 14 个平台，并提供日历排期、互动管理与内容交易市场。支持 Docker 自托管，另有 Electron 桌面客户端与开放平台 API。

### 核心优势

1. **一键分发 14 平台**：国内外主流图文与视频平台全覆盖，省去逐平台手动发布
2. **日历排期**：像排日程一样统一规划各平台发布时间
3. **Agent 与 MCP 接入**：支持 MCP 协议，可在 Claude、Cursor 等 Agent 内直接调用，也可接入 [OpenClaw](/project/openclaw/)
4. **部署形态灵活**：Docker 一键自托管 + Electron 桌面端 + 开放平台 API
5. **内容变现**：官网首屏提供付费推广任务广场，把流量与变现一并纳入

### 市场定位

多平台分发工具大致分两类：

- **全链路营销智能体型**：AiToEarn，从 AI 创作到分发、排期、变现一体
- **浏览器同步/排期型**：如 [Wechatsync](/project/wechatsync/)、[COSE](/project/cose/) 专注文章同步，[Postiz](/project/postiz/) 专注社媒排期

如果需要「AI 生成 + 一键铺 14 个平台 + 排期」，AiToEarn 覆盖面与自动化程度更高；若已有成稿只想同步到少数平台，浏览器扩展更轻。专注国内视频矩阵可看 [MatrixMedia](/project/matrixmedia/)。

## 快速上手

### Docker 自托管

```bash
git clone https://github.com/yikart/AiToEarn.git
cd AiToEarn
docker compose up -d
```

### 配置并发布

1. 部署后在「配置管理」里配置 Relay 与模型服务商
2. 在创作界面生成图文/视频草稿
3. 勾选目标平台并发布，或用日历排期统一安排

```text
# 中国版 Key 配 https://aitoearn.cn/api；国际版配 https://aitoearn.ai/api
# 环境与 Key 不匹配会返回 401
```

## 使用建议

- **善用 Server Relay**：配置后可借用官方凭据完成各平台 OAuth 授权，免去自行申请每个平台开发者账号
- **先小范围试投**：初次使用先选一两个平台验证文案与画面适配，再放量到 14 平台
- **日历集中排期**：把一周内容一次排好，比每天临时发更稳定

## 注意事项

- 发布依赖各平台 OAuth 授权，注意账号安全与授权有效期
- 官方文档在 `docs.aitoearn.cn`；最新版 2.5（2026-06-23）新增开放平台与 MCP 支持
- 各平台对自动化发布有各自规则，使用前建议了解目标平台政策

## 总结

AiToEarn 把「AI 创作 + 14 平台分发 + 日历排期 + 变现」打包进一个可自托管的智能体，特别适合想一人运营多平台矩阵的内容创业者。相比单纯的同步插件，它更接近一套完整的 AI 营销流水线。

---

*本文最后更新于 2027 年 1 月 1 日*
