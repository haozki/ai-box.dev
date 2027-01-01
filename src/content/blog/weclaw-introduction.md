---
title: "WeClaw：微信 AI Agent 桥接器，将微信 ClawBot 连接本地各类 AI Agent（Claude、Codex 等）"
name: "WeClaw"
description: "微信 AI Agent 桥接器，将微信 ClawBot 连接本地各类 AI Agent（Claude、Codex 等）"
pubDate: 2027-01-01
author: "AIBOX"
draft: false
tags: ["AI", "微信", "Agent", "桥接器"]
---

## 基本信息

- **项目类型**：开源项目
- **GitHub**：[fastclaw-ai/weclaw](https://github.com/fastclaw-ai/weclaw)
- **官网**：[weclaw.im](https://weclaw.im)
- **作者/组织**：fastclaw-ai（idoubi，前腾讯微信团队工程师）
- **GitHub Stars**：1.7K
- **许可**：MIT

## 用途与能力

WeClaw 是微信 AI Agent 桥接器，通过 iLink API 把微信作为 AI Agent 的输入输出通道，自动发现并连接本地已装的 Claude、Codex、Gemini、Kimi、OpenClaw 等 Agent。支持 ACP 长驻、CLI 与 OpenAI 兼容 HTTP 三种接入模式，提供微信消息路由、别名切换、主动推送与图文文件收发，让用户直接在微信里驱动本地 Agent。

**亮点特性**：

- 三种接入模式：ACP 长驻子进程（最快）、CLI 每次新起、OpenAI 兼容 HTTP
- 别名路由：`/cc`→Claude、`/cx`→Codex、`/gm`→Gemini、`/oc`→OpenClaw，可在配置中自定义
- 主动推送：CLI `weclaw send` 或本地 HTTP API（127.0.0.1:18011）向微信用户发送文本/图片/文件
- 媒体处理：语音自动转写、Agent 回复图片提取上传、Markdown 转微信纯文本

## 安装与使用

**安装**：

```bash
curl -sSL https://raw.githubusercontent.com/fastclaw-ai/weclaw/main/install.sh | sh
```

**基础用法**：`weclaw start` 首次运行展示二维码，用微信扫码登录并自动发现本地已装 Agent。

**使用效果**：登录后微信消息自动路由到对应 Agent 并回传回复，可在微信里用 `/cc`、`/gm` 等别名直接调用 Claude、Gemini 等本地 Agent。

## 备注

- 项目声明「For personal learning only, not for commercial use」，使用 iLink 微信私有协议，存在账号封禁与自动化合规风险。
- 与 agentmail / tencent-agentmail / clawemail 同属「把通信渠道接入 Agent」的基础设施，但 WeClaw 侧重微信作为 Agent 的操作入口（operator surface），而非为 Agent 分配独立邮箱。
