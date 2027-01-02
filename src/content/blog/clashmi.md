---
category: "科学魔法"
title: "Clash Mi：基于 Flutter 与 mihomo 的跨平台代理客户端"
name: "Clash Mi"
description: "内置 mihomo 内核、覆盖 iOS/Android/TV 与桌面端的图形客户端，自带 zashboard 面板、兼容机场订阅与 MetaCubeX 配置，界面简洁易上手。"
pubDate: 2027-01-02T02:33:00+08:00
author: "AIBOX"
draft: false
tags: ["科学魔法", "代理客户端", "mihomo", "开源"]
icon: "/icons/clashmi.png"
---

在 mihomo 内核之上，各家客户端比的是界面与易用性。Clash Mi（clashmi.app）用 Flutter 做了一套覆盖手机、电视与桌面的统一界面，内置 zashboard 网页面板，导入订阅即可选节点、看连接，上手门槛很低。

## 什么是 Clash Mi？

Clash Mi 是 [KaringX/clashmi](https://github.com/KaringX/clashmi)（官网 clashmi.app，约 9.6K Star，GPL-3.0）基于 Flutter 与 mihomo（Clash.Meta）内核的跨平台代理客户端，覆盖 iOS、Android、Android TV、Windows、macOS 与 Linux。它支持导入 mihomo 推荐配置与机场订阅，内置 zashboard 网页面板查看连接与切换节点，可直接用 MetaCubeX 的 YAML 配置运行，并附各平台安装包与用户手册。

### 核心优势

1. **内核与客户端同步更新**：内置 mihomo，配置生态互通
2. **自带 zashboard 面板**：连接与策略组可视化操作
3. **全平台覆盖含 Android TV**：移动端、桌面端与大屏通吃
4. **订阅开箱即用**：兼容 MetaCubeX 推荐配置与常见订阅格式

### 市场定位

mihomo 系客户端对比：

- **Flutter 轻量跨端 + zashboard**：Clash Mi
- **Electron + TUN 一键 + Sub-Store 集成**：[clashparty](/project/clashparty/)
- **sing-box 多协议内核**：[hiddify](/project/hiddify/)

想要一个简洁、跨手机与桌面、不用折腾的 mihomo 客户端，Clash Mi 很合适。

## 快速上手

### 安装

从官网 clashmi.app 或 Releases 获取对应平台安装包：

```bash
# iOS：App Store 搜索 Clash Mi，或经官网 TestFlight 装测试版
# Android：下载 clashmi_*_android_arm64-v8a.apk 安装
# Linux（Debian/Ubuntu）
sudo apt install ./clashmi_*_linux_amd64.deb
```

### 基本使用

启动后进入配置页粘贴订阅链接导入，更新完成后在代理组选择节点，打开连接开关（移动端建议开启 VPN/TUN 模式），即可通过内置 zashboard 面板查看连接与测延迟。

## 使用建议

- **官网认准 clashmi.app**：`clashmi.com` 为第三方下载站，避免二次打包软件
- **移动端用 TUN/VPN 模式**：接管应用流量更彻底
- **定期更新内核**：内置内核随客户端升级，留意 Release 说明

## 注意事项

- 官方唯一官网为 clashmi.app，README 明确提示勿信其他网址的二次打包软件
- 由 KaringX 组织开发，同组织另有 Karing 等客户端
- 请遵守所在地区法律法规，合规使用

## 总结

Clash Mi 以 Flutter 统一了多端体验，把 mihomo 内核、zashboard 面板与订阅导入打包成开箱即用的形态，是 mihomo 客户端家族里简洁易上手的代表。

---

*本文最后更新于 2027 年 1 月 2 日*
