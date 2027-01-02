---
category: "辅助工具"
title: "Codex++：不改官方安装文件的 Codex 桌面增强启动器"
name: "Codex++"
description: "通过 CDP 注入与本地服务为 Codex 桌面应用加供应商切换、协议转换、会话管理与界面增强，不修改 app.asar，关闭增强后仍可作启动管理器。"
pubDate: 2027-01-02T01:21:00+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Codex", "桌面应用", "模型路由", "增强工具"]
icon: "/icons/codex-plusplus.png"
---

给 Codex 桌面应用加供应商切换、会话批量管理、微信连接和插件市场，又不想动官方安装文件免得升级就坏？Codex++ 走外部启动器路线：用 Chromium DevTools Protocol 注入脚本加本地辅助服务，官方 `app.asar` 一个字节不改，关掉增强还能当供应商与启动管理器用。

## 什么是 Codex++？

Codex++ 是 BigPizzaV3 开源（AGPL-3.0，约 31.8K Star，官网 codexpp.cc）的 Codex / ChatGPT 桌面应用外部增强启动器与管理工具。它通过 CDP 注入脚本与本地辅助服务，提供供应商切换、协议转换、会话管理与界面增强，不修改官方 `app.asar`、不向安装目录写补丁。供应商模式四分离（官方登录 / 官方 login 混 API / 纯 API / 聚合供应商），聚合支持故障转移与多种轮转，另有微信扫码连接会话、插件市场解锁、模型白名单、Markdown 导出、皮肤管理与 Chat Completions→Responses 协议转换。

### 核心优势

1. **零侵入**：不改官方安装文件，关闭增强总开关后仍可作供应商与启动管理器
2. **供应商四分离 + 聚合路由**：各模式独立保存配置认证，聚合支持故障转移与权重/轮转
3. **微信连接**：个人微信扫码连本机 Codex 会话，每个联系人映射独立会话
4. **丰富增强**：插件市场解锁、会话批量删除与导出、Stepwise 建议、皮肤管理
5. **协议转换**：本地代理把 Chat Completions 转成 Codex 用的 Responses 协议

### 市场定位

Codex 桌面增强对比：

- **Codex++**：CDP 注入 + 供应商管理 + 界面增强，不 patch 官方文件
- **[Codex Router](/project/codex-router/)**：只做外部模型并入 Codex 原生选择器，更聚焦
- **[Codex App Mirror](/project/codex-app-mirror/)**：分发层，提供官方包镜像

与 [Codex](/project/codex/) 是「宿主应用 ↔ 增强工具」关系；注意同名 `b-nnett/codex-plusplus` 是 patch `app.asar` 的另一项目，与本项无关。

## 快速上手

### 安装

从 GitHub Releases 下载对应平台安装包（Windows setup.exe、macOS x64/arm64 dmg）。

### 使用

安装后有两个入口：`Codex++`（静默启动官方应用并加载已保存的供应商配置与增强）与 `Codex++ 管理工具`（管理供应商、模型、插件、会话、增强、脚本、更新与诊断）。首次先开管理工具确认应用路径与运行状态，再配供应商与增强，最后从 `Codex++` 入口启动。

## 使用建议

- **先用管理工具确认路径**：官方应用路径识别对了，注入才稳定
- **按需开增强开关**：只要多供应商切换可关掉界面增强，减少官方更新带来的适配风险
- **macOS 被 Gatekeeper 拦截时**：未签名/未公证需 `xattr -rd com.apple.quarantine` 解除隔离

## 注意事项

- **AGPL-3.0**：修改分发或网络提供修改版需按 AGPLv3 提供源码；许可不覆盖 OpenAI/ChatGPT 商标与应用资源
- 依赖官方应用的页面结构、CDP 与本地数据格式，官方更新后部分注入功能可能需跟随适配
- 配置在 `~/.codex/config.toml`，登录态 `~/.codex/auth.json`，Codex++ 自身状态在 `~/.codex-session-delete/`

## 总结

Codex++ 用「外部启动器 + CDP 注入」给 Codex 桌面应用补齐了供应商管理、协议转换与界面增强，又不碰官方安装文件，升级友好度更高。它是 Codex 重度用户扩展能力的强力工具；采用前留意 AGPL 许可与官方更新适配节奏，只需外部模型路由可看更轻的 [Codex Router](/project/codex-router/)。

---

*本文最后更新于 2027 年 1 月 2 日*
