---
category: "科学魔法"
title: "Hiddify：基于 sing-box 内核的多协议跨平台代理客户端"
name: "Hiddify"
description: "以 sing-box 为内核，支持 VLESS/Reality/TUIC/Hysteria 等 30+ 协议与多种订阅格式，自动选节点、TUN 模式，覆盖五大平台。"
pubDate: 2027-01-02T02:35:00+08:00
author: "AIBOX"
draft: false
tags: ["科学魔法", "代理客户端", "sing-box", "开源"]
icon: "/icons/hiddify.png"
---

与 Clash 系的 mihomo 内核不同，Hiddify 走的是另一条技术路线：基于通用代理内核 sing-box，协议覆盖更广，可导入 Sing-box / V2ray / Clash / mihomo 多种订阅格式，并按延迟自动挑节点。需要跨设备、多协议统一管理时，它是主流选择之一。

## 什么是 Hiddify？

Hiddify 是 [hiddify/hiddify-app](https://github.com/hiddify/hiddify-app)（官网 hiddify.com，约 32.9K Star，Hiddify Extended GPL v3）基于 sing-box 内核的多平台代理客户端，覆盖 Android、iOS、Windows、macOS 与 Linux。它支持 VLESS、VMess、Reality、TUIC、Hysteria、WireGuard、SSH 等 30 余种协议，可导入 Sing-box、V2ray、Clash、mihomo 等常见订阅格式，提供自动节点选择、TUN 模式、订阅信息面板（剩余天数与流量用量），并兼容各类自建面板（含官方服务端 Hiddify Manager）。项目原名 Hiddify Next。

### 核心优势

1. **sing-box 通用内核**：协议覆盖比单一内核客户端更广
2. **多订阅格式互通**：Clash / mihomo / V2ray / Sing-box 都能导入
3. **自动选节点**：按延迟挑选用最优线路，省去手动切换
4. **订阅信息面板 + 深浅主题**：用量与到期直观可见，无广告

### 市场定位

代理内核阵营对比：

- **sing-box 内核、多协议**：Hiddify
- **mihomo 内核、规则与策略组**：[clashparty](/project/clashparty/)、[clashmi](/project/clashmi/)、[clash](/project/clash/)
- **订阅转换与规则配套**：[subconverter](/project/subconverter/)、[clash-rules](/project/clash-rules/)

协议类型多、希望一个客户端兼容不同订阅来源，Hiddify 的通用性更好。

## 快速上手

### 安装

从 Releases 或官网商店链接获取对应平台安装包：

```bash
# Android：下载 Hiddify-Android-arm64.apk 安装
# Windows：下载 Hiddify-Windows-Portable-x64.zip 解压运行
# macOS：下载 Hiddify-MacOS.dmg 拖入 Applications
# Linux（Debian/Ubuntu）
sudo apt install ./Hiddify-Debian-x64.deb
```

### 基本使用

启动后点「新增配置」，粘贴订阅链接或扫码导入，选节点后打开连接开关；需要全局接管时可在设置中启用 TUN 模式。应用按延迟自动排序节点，首页显示订阅到期与流量用量。

## 使用建议

- **用自动选节点省心**：按延迟推荐最优线路
- **订阅格式灵活切换**：从 Clash 系迁来也可直接导入原有订阅
- **关注自定义许可条款**：二次分发前留意附加限制

## 注意事项

- 许可为「Hiddify Extended GNU GPL v3」，在 GPL v3 上附加 7 项条款（含仅限非商业用途、须署名等），**不可简记为 GPL-3.0**
- 原名 Hiddify Next，旧仓库会 301 至现地址；另有更早的 Android 客户端 Hiddify NG 已归档
- 官方另有服务端 Hiddify Manager，与本客户端配套但相互独立
- 请遵守所在地区法律法规，合规使用

## 总结

Hiddify 凭 sing-box 内核的多协议能力与跨订阅格式兼容，在 Clash 系之外提供了另一套完整方案。重视协议广度与自动选线的用户，它值得重点评估。

---

*本文最后更新于 2027 年 1 月 2 日*
