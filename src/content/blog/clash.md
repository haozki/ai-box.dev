---
category: "科学魔法"
title: "Clash：规则驱动的跨平台代理内核与它的继任者 mihomo"
name: "Clash"
description: "以 YAML 配置和规则分流为核心的跨平台代理内核，支持多协议与 RESTful API，原版已停更，社区继任内核 mihomo 延续并扩展了整个生态。"
pubDate: 2027-01-02T02:32:00+08:00
author: "AIBOX"
draft: false
tags: ["科学魔法", "代理内核", "mihomo", "开源"]
icon: "/icons/clash.png"
---

谈网络分流工具，绕不开 Clash：它把「代理、策略组、规则」抽象成一份 YAML 配置，再用 RESTful API 暴露给各种图形面板，几乎定义了当代代理客户端的工作方式。原版仓库虽已停止维护，但其配置范式由社区继任内核 mihomo 完整继承下来。

## 什么是 Clash？

Clash（原 [Dreamacro/clash](https://github.com/Dreamacro/clash)，GPL-3.0）是基于规则的跨平台代理内核，读取 YAML 配置与订阅链接后按域名、IP、进程等规则分流网络流量，支持 Shadowsocks、VMess、Trojan、Snell 等协议，提供手动 / 自动 / 回退 / 负载均衡等策略组，并暴露 RESTful API 供 WebUI 与各平台 GUI 客户端接管。

**重要现状**：原版 `Dreamacro/clash` 与配套 `Fndroid/clash_for_windows_pkg` 仓库约 2023 年已被作者删除，闭源的 Clash Premium 亦停更。社区在其基础上发展出继任内核 **mihomo**（曾名 Clash.Meta，`MetaCubeX/mihomo`，MIT，活跃维护），兼容原有 YAML 配置并扩展更多协议与规则能力；当前绝大多数客户端都以内置 mihomo 内核运行。

### 核心优势

1. **规则驱动分流**：按域名/IP/进程/地区自动决定直连或代理
2. **单份 YAML 配置**：代理、策略组、规则集集中描述，易版本化
3. **RESTful API**：WebUI 与 GUI 可实时查看连接、切换策略、测延迟
4. **生态延续**：mihomo 兼容原配置，衍生出覆盖桌面/移动/路由器的客户端矩阵

### 市场定位

代理内核对比：

- **Clash 配置生态（mihomo 内核）**：Clash / [clashmi](/project/clashmi/)、[clashparty](/project/clashparty/)，规则与策略组见长
- **sing-box 内核**：[hiddify](/project/hiddify/)，协议覆盖更广
- **规则与转换配套**：[clash-rules](/project/clash-rules/)、[subconverter](/project/subconverter/)

### 各端客户端

mihomo 内核之上有 Clash Verge Rev、[clashparty](/project/clashparty/)、[clashmi](/project/clashmi/)、FlClash 等图形客户端，以及移动端与路由器实现，通常已内置内核、安装即可使用。

## 快速上手

### 安装继任内核 mihomo

原版二进制已不再分发，实际使用请安装 mihomo：

```bash
# macOS / Linux（Homebrew）
brew install mihomo
# 或从 MetaCubeX/mihomo 的 GitHub Release 下载对应平台二进制
```

### 基本使用

将配置保存为 `config.yaml` 放到内核工作目录（Linux/macOS 默认 `~/.config/mihomo/`），启动后默认监听 `7890`（HTTP）与 `7891`（SOCKS5）端口，把系统或浏览器代理指向该端口，配合 WebUI 面板即可查看连接与切换策略组。

## 使用建议

- **直接用内置 mihomo 的 GUI 客户端**：免去手写配置与命令行
- **规则集远程引用**：配合 [clash-rules](/project/clash-rules/) 或 [acl4ssr](/project/acl4ssr/) 免维护域名清单
- **妥善保管 API 密钥**：WebUI 面板凭密钥接管内核，别暴露到公网

## 注意事项

- 原版仓库与 Clash for Windows 已删除，本档按历史信息建档，实践以 mihomo 为准
- 请务必遵守所在地区法律法规与授权要求，合规使用相关网络工具

## 总结

Clash 的历史意义在于把代理行为「配置化、规则化、API 化」，这套范式至今仍是整个生态的通用语言。理解 Clash 与 mihomo 的关系，就能看懂当下大多数客户端出自同一套设计。

---

*本文最后更新于 2027 年 1 月 2 日*
