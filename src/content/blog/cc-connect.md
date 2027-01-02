---
category: "辅助工具"
title: "cc-connect：在飞书、钉钉、微信里远程驱动本地 AI 编程助手"
name: "cc-connect"
description: "Go 编写的常驻代理，把 Claude Code、Codex、Gemini CLI 等本地 Agent 桥接到 12+ IM 平台，长连接多数无需公网 IP。"
pubDate: 2027-01-02T01:14:00+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Agent", "IM", "远程开发"]
icon: "/icons/cc-connect.png"
---

人不在电脑前，却想让本地的 Claude Code 改个 bug、看眼日志？cc-connect 把本地 AI 编程助手桥接到飞书、钉钉、企业微信、Telegram、Slack 等 12+ 聊天平台，用长连接方式在 IM 里发消息就能驱动本地 Agent，多数平台连公网 IP 都不用配。

## 什么是 cc-connect？

cc-connect 是 chenhg5 开源（约 15.3K Star）的 Go 常驻代理工具，把本地 AI 编程 Agent（Claude Code、Codex、Cursor Agent、Gemini CLI 等）桥接到飞书、钉钉、企业微信、Telegram、Slack、Discord 等 12+ 聊天平台，让用户在 IM 里远程调用本地 Agent。它采用 WebSocket / Stream / Long Polling 等长连接，多数平台无需公网 IP；支持 15 种 Agent 驱动、会话管理与上下文漂移防护、运行时权限模式与模型/Provider 切换、定时任务、Agent 内存读写与文件回传。

### 核心优势

1. **IM 即远程入口**：在飞书/钉钉里发消息就能驱动本地编码 Agent 并实时收结果
2. **无需公网 IP**：长连接方式省去内网穿透与公网服务器配置
3. **覆盖面广**：15 种 Agent 驱动 × 12+ IM 平台，可运行时切换模型与 Provider
4. **会话与权限管理**：上下文漂移防护、运行时权限模式，兼顾连续对话与安全
5. **单二进制轻量**：Go 实现，部署简单高效

### 市场定位

本地 Agent 远程接入对比：

- **cc-connect**：把本地 Agent 接进 IM，长连接免公网 IP，平台覆盖广
- **[Chat SDK](/project/chat-sdk/)**：把机器人分发到多平台的 TypeScript SDK，面向开发自有 Bot
- **自建内网穿透 + Webhook**：灵活但要自己搭网络与鉴权

想「手机上用飞书指挥家里的 Claude Code」，cc-connect 的开箱程度很高。

## 快速上手

### 安装

```bash
npm install -g cc-connect
```

### 配置并启动

运行 `cc-connect web` 打开配置面板，创建项目并绑定飞书机器人，再运行 `cc-connect` 启动常驻服务；之后在飞书里给机器人发消息，即可驱动本地 Claude Code 执行并实时返回结果。

## 使用建议

- **权限模式按需收紧**：远程触发时别默认给全权限，涉及写文件/执行命令设确认或白名单
- **一项目一会话**：按项目绑定，减少上下文串台与漂移
- **留意长连接稳定性**：网络切换或休眠后检查 `doctor`/日志，必要时重启服务

## 注意事项

- 本地 Agent 的能力取决于其自身鉴权与配置，cc-connect 只做桥接
- 定时任务与文件回传涉及本地读写，务必确认运行目录与权限边界
- 公司 IM 机器人可能需管理员审批，接入前先确认权限

## 总结

cc-connect 用一条长连接把「IM 消息」和「本地编码 Agent」接了起来，免公网 IP、平台与 Agent 覆盖面都广，是把 AI 编程能力装进口袋的实用桥。与面向开发自有机器人的 [Chat SDK](/project/chat-sdk/) 不同，它专注「远程驱动本地 Agent」这一场景；使用时把好权限关即可。

---

*本文最后更新于 2027 年 1 月 2 日*
