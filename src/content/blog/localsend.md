---
category: "辅助工具"
title: "LocalSend：无需云端与账号的开源跨平台 AirDrop 替代"
name: "LocalSend"
description: "同一局域网内设备直连互传文件与文本，HTTPS 加密、原文件不压缩、Flutter 一套代码覆盖五大平台，断网可用热点组网。"
pubDate: 2027-01-02T01:30:00+08:00
author: "AIBOX"
draft: false
tags: ["跨平台", "文件传输", "局域网", "开源"]
icon: "/icons/localsend.png"
---

AirDrop 好用但只认苹果设备，跨到 Windows、Android 就断了。LocalSend 是活跃维护的开源替代：一套 Flutter 代码覆盖五大平台，同一局域网内 UDP 多播发现、HTTPS 加密直传，不压缩原文件、不经任何云端、不用注册账号，断网时开热点也能传。

## 什么是 LocalSend？

LocalSend 是 localsend 团队开源（Apache-2.0，约 93.2K Star，官网 localsend.org）的跨平台局域网文件互传工具。同一份 Flutter 代码库覆盖 Windows、macOS、Linux、Android 与 iOS，设备每台同时是客户端与服务端（UDP 多播自动发现 + TCP 53317 上的 REST 协议），传输经 HTTPS 加密、原文件不压缩。可用 PIN 校验接收方，设备指纹为 TLS 证书 SHA-256 哈希；提供无界面的 `localsend-cli`，并支持接收方仅用浏览器反向取文件。

### 核心优势

1. **纯开源、活跃维护**：Apache-2.0、社区庞大，不依赖任何云服务
2. **全平台一致体验**：一套 Flutter 代码打通 Windows/macOS/Linux/Android/iOS
3. **安全与灵活**：HTTPS 加密、PIN 校验、证书指纹识别，另有 CLI 与浏览器反向取文件
4. **断网可用**：不依赖外网，手机热点即可组网传文件

### 市场定位

局域网互传对比：

- **LocalSend**：活跃开源、全平台、加密直传，综合最稳
- **[LANDrop](/project/landrop/)**：支持热点与跨网络 WebRTC，但仓库停更、现闭源维护
- **AirDrop**：苹果生态无缝，但不跨平台

要长期可靠、完全开源，LocalSend 是首选；跨设备收发短信通知可配合 [SMS Forwarder](/project/smsforwarder/)。

## 快速上手

### 安装

Windows 用包管理器，其他平台从官网或应用商店获取：

```bash
winget install localsend
# 或 choco install localsend / scoop install localsend（需先加 extras 源）
```

### 传输

两端装好并接入同一 Wi-Fi，发送端点「发送」选文件、从自动发现列表选目标设备，接收端确认即开始；文件直达对端下载目录，原文件不压缩。

## 使用建议

- **传大体积照片/视频最合适**：原样直传、不耗流量不降质
- **PIN 校验更安心**：公共网络下开启 PIN，确认接收方身份
- **发现不到设备先查网络**：AP 隔离、访客网络、VPN 或防火墙会阻断多播发现

## 注意事项

- 无法跨公网互传，仅局域网或热点临时网络
- AP 隔离、访客 Wi-Fi、VPN、防火墙可能阻断设备发现
- 官方另有 `localsend-cli` 供终端脚本化发送

## 总结

LocalSend 用「开源 + 全平台 + HTTPS 加密直传 + 断网可用」把 AirDrop 的体验带到了所有设备，且社区活跃、维护稳定。与已转闭源的 [LANDrop](/project/landrop/) 相比，它是当下跨平台局域网互传更值得长期依赖的选择。

---

*本文最后更新于 2027 年 1 月 2 日*
