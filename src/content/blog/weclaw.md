---
category: "AI应用"
title: "WeClaw：把微信变成驱动本地 AI Agent 的操作入口"
name: "WeClaw"
description: "全面解析 WeClaw 的微信桥接、三种接入模式与安装方式，帮助用户在微信里直接调用 Claude、Codex 等 Agent。"
pubDate: 2027-01-01T17:26:54+08:00
author: "AIBOX"
draft: false
tags: ["AI", "微信", "Agent", "桥接器"]
icon: "/icons/weclaw.png"
---

微信是中国用户每天打开次数最多的 App。如果能让本地跑的 Claude、Codex 等 Agent 直接接收微信消息、在微信里回结果，很多「远程干活」的场景就顺了。WeClaw 做的就是这座桥。

## 什么是 WeClaw？

WeClaw 是一个微信 AI Agent 桥接器，通过 iLink API 把微信作为 AI Agent 的输入输出通道，自动发现并连接本地已安装的 Claude、Codex、Gemini、Kimi、OpenClaw 等 Agent。它支持 ACP 长驻、CLI 与 OpenAI 兼容 HTTP 三种接入模式，并提供微信消息路由、别名切换、主动推送与图文文件收发。

### 核心优势

1. **三种接入模式**：ACP 长驻子进程（最快）、CLI 每次新起、OpenAI 兼容 HTTP
2. **别名路由**：`/cc`→Claude、`/cx`→Codex、`/gm`→Gemini、`/oc`→OpenClaw，均可在配置中自定义
3. **主动推送**：CLI `weclaw send` 或本地 HTTP API（`127.0.0.1:18011`）向微信用户发送文本 / 图片 / 文件
4. **媒体处理**：语音自动转写、Agent 回复中的图片自动提取上传、Markdown 转微信纯文本

### 市场定位

「把通信渠道接入 Agent」这条路上有几种不同做法：WeClaw 侧重把微信当作 Agent 的操作入口（operator surface），而不是给 Agent 分配独立邮箱（如 agentmail 一类）。如果你想让本地 Agent 直接在微信里被指挥，它属于对口方案。

## 快速上手

```bash
curl -sSL https://raw.githubusercontent.com/fastclaw-ai/weclaw/main/install.sh | sh
weclaw start
```

首次运行 `weclaw start` 会展示二维码，用微信扫码登录；登录后它会自动发现本地已安装的 Agent。

**使用效果**：微信消息会自动路由到对应 Agent 并回传回复；在微信里用 `/cc`、`/gm` 等别名就能直接调用 Claude、Gemini 等本地 Agent。

## 使用建议

- **别名要记住**：`/cc`、`/cx`、`/gm`、`/oc` 是高频入口，可按习惯自定义
- **主动推送**：把长任务的进度 / 结果用 `weclaw send` 推送到微信
- **先从个人号测起**：在非重要账号上验证稳定性，再决定是否日常使用

## 注意事项

- 项目声明「For personal learning only, not for commercial use」，请遵守授权范围
- 使用 iLink 微信私有协议，存在**账号封禁与自动化合规风险**，谨慎评估
- 开源 MIT；GitHub Stars 约 1.7K（2026-09 快照）；作者 fastclaw-ai（idoubi，前腾讯微信团队工程师）

## 总结

WeClaw 把微信变成了本地 Agent 的「遥控器」：不用另开客户端，在聊天窗口里就能派活、收图、看结果。它适合愿意折腾的个人开发者，但鉴于微信私有协议带来的封号与合规风险，建议只作学习与个人实验用途。

---

*本文最后更新于 2027 年 1 月 1 日*
