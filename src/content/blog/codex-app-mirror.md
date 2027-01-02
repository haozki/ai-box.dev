---
category: "辅助工具"
title: "Codex App Mirror：官方 Codex 桌面安装包的可校验国内镜像"
name: "Codex App Mirror"
description: "把 OpenAI Codex 桌面应用官方安装包原样镜像到 GitHub Release 与国内 S3 副镜像，提供 SHA256 校验与 macOS Sparkle 增量更新源。"
pubDate: 2027-01-02T01:19:00+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Codex", "镜像", "部署", "国内加速"]
icon: "/icons/codex-app-mirror.png"
---

在一些地区从 Microsoft Store 或官网下载 Codex 桌面应用并不顺畅。Codex App Mirror 把官方安装包原样镜像出来，按地域自动分流到 Cloudflare R2 或国内 S3 副镜像，每个 Release 附 SHA256SUMS 与上游指纹 manifest，只做搬运、不改一个字节。

## 什么是 Codex App Mirror？

Codex App Mirror 是 Wangnov 开源（MIT，约 3.6K Star，官网 codexapp.agentsmirror.com）的官方 Codex 桌面应用安装包镜像与更新源。它把官方安装包原样镜像到 GitHub Release，为商店/官网下载不便的地区提供稳定可校验的获取渠道，并提供 macOS Sparkle 增量更新源；只做镜像，不构建、不修改、不重打包，每个 Release 附 SHA256SUMS 与上游指纹 manifest。上游探测每 15 分钟一次（Cloudflare Cron 主调度 + GitHub Actions 6 小时兜底），双层镜像按地域分流（全球 R2、中国大陆自动切 S3），覆盖 Windows MSIX（x64/ARM64）、macOS DMG（Apple Silicon/Intel）与 Linux DEB/RPM。

### 核心优势

1. **原样可校验**：不改包，附 SHA256SUMS 与上游指纹，下载后可核验完整性
2. **国内加速分流**：同一短链按地域透明选路，大陆自动切 S3 副镜像
3. **macOS 增量更新**：字节级复制官方 EdDSA 签名的 appcast 与 delta 差量包，只改下载地址
4. **短链始终指向最新稳定版**：无需手动比对版本号

### 市场定位

软件分发镜像对比：

- **Codex App Mirror**：专注官方 Codex 桌面包的可校验镜像 + 增量更新源
- **官方 Microsoft Store / OpenAI 静态地址**：一手来源、权威，但部分地区访问受限
- **[Codex++](/project/codex-plusplus/)**：同为 Codex 桌面周边配套，但属增强层而非分发层

与 [Codex](/project/codex/) 是「官方应用 ↔ 安装包镜像」关系；同作者另有 Codex App Manager 与皮肤生态共用官网。

## 快速上手

### 按平台下载

打开对应短链直接下载镜像后的官方安装包：

```
Windows x64        https://codexapp.agentsmirror.com/latest/win-x64
Apple Silicon Mac  https://codexapp.agentsmirror.com/latest/mac-arm64
校验和              https://codexapp.agentsmirror.com/latest/checksums
```

下载后用 `latest/checksums` 的 SHA256SUMS 核验，再正常安装。

## 使用建议

- **务必校验 SHA256**：镜像再可信，也养成核完整性 habits
- **Windows 装不了先看策略**：提示「已被系统管理员阻止」是本机 AppX/MSIX 策略，需管理员放行，镜像不绕过
- **macOS 走 Sparkle 增量更新**：装一次后用镜像源可持续拿差量更新

## 注意事项

- 明确不做：不修改安装包、不绕过 Store 或 OpenAI 授权、不伪造/重算 Sparkle 签名、不替代官方分发
- 安装包版权与授权仍归 OpenAI，镜像只解决网络可达性
- Linux 的 DEB/RPM 走独立 prerelease，稳定性以官方为准

## 总结

Codex App Mirror 用「原样镜像 + 校验和 + 国内分流 + 增量更新」把 Codex 桌面应用的获取门槛降了下来，且边界清晰、不碰授权逻辑。对下载不便地区的 Codex 用户很实用；想要界面/供应商增强再看 [Codex++](/project/codex-plusplus/)。

---

*本文最后更新于 2027 年 1 月 2 日*
