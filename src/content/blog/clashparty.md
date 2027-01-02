---
category: "科学魔法"
title: "Clash Party：一键 TUN、深度集成 Sub-Store 的 mihomo 图形客户端"
name: "Clash Party"
description: "基于 Electron 的 mihomo 图形客户端，免服务模式一键开 TUN、内置稳定/预览双内核，集成 Sub-Store 订阅转换、覆写与 WebDAV 备份。"
pubDate: 2027-01-02T02:34:00+08:00
author: "AIBOX"
draft: false
tags: ["科学魔法", "代理客户端", "mihomo", "开源"]
icon: "/icons/clashparty.png"
---

桌面端管理代理配置，最怕每换一个订阅就要手动改规则。Clash Party 把 TUN 模式、双内核切换、Sub-Store 订阅转换、配置覆写与 WebDAV 备份都做进了界面里，免服务模式一键接管全局流量，是功能相当完整的一款 mihomo 外壳。

## 什么是 Clash Party？

Clash Party 是 [mihomo-party-org/clash-party](https://github.com/mihomo-party-org/clash-party)（官网 clashparty.org，约 26.7K Star，GPL-3.0）基于 Electron 的 mihomo 图形客户端。它内置 mihomo 稳定版与预览版内核并可在界面内一键切换更新；无需安装系统服务即可一键开启 TUN 模式接管全部流量；深度集成 [sub-store](/project/sub-store/) 在本地完成订阅转换与管理，提供覆写功能（不改机场原始配置即可修订规则与 DNS）、WebDAV 一键备份恢复，并支持按 WiFi SSID 自动切换订阅。项目原名 MihomoParty，现更名 Clash Party。

### 核心优势

1. **开箱即用 TUN**：免装系统服务即可全局接管
2. **双内核一键切换**：稳定版与预览版 mihomo 随界面更新
3. **Sub-Store + 覆写**：本地转换订阅、无侵入修订规则与 DNS
4. **WebDAV 备份与按 SSID 切换**：配置可迁移、场景可自动化

### 市场定位

mihomo 客户端对比：

- **功能完整、桌面向、Sub-Store 深度集成**：Clash Party
- **Flutter 轻量全平台**：[clashmi](/project/clashmi/)
- **sing-box 多协议**：[hiddify](/project/hiddify/)

喜欢在图形界面里把订阅、覆写、备份一次配齐的桌面用户，Clash Party 功能最全。

## 快速上手

### 安装

从 Releases 下载对应平台安装包：

```bash
# Windows：setup.exe 双击安装，或解压 portable.7z 运行
# macOS：dmg/pkg 拖入 Applications（如提示损坏可移除隔离属性）
sudo xattr -r -d com.apple.quarantine /Applications/Clash\ Party.app
# Linux（Debian/Ubuntu）
sudo apt install ./clash-party-linux-amd64.deb
```

### 基本使用

首次启动进「订阅」页粘贴地址导入，待节点更新后在「代理组」选节点，再打开「系统代理」或「虚拟网卡（TUN）」开关即可；界面可实时看延迟、测速排序与连接列表。

## 使用建议

- **用覆写而非改原始配置**：升级订阅时不丢失自定义规则与 DNS
- **配 WebDAV 备份**：换机或重装时一键恢复订阅与设置
- **按 SSID 自动切换**：办公与家庭网络用不同订阅时很省心

## 注意事项

- 原名 MihomoParty，旧仓库 `mihomo-party-org/mihomo-party` 会 301 至现地址，与 Clash 档案中提及的是同一项目
- 内核来自 MetaCubeX/mihomo，与 clashmi、Clash Verge Rev、FlClash 同阵营
- 请遵守所在地区法律法规，合规使用

## 总结

Clash Party 把 mihomo 桌面端的常见进阶需求——TUN、双内核、订阅转换、覆写、备份——一次性做齐，是图形化管理代理配置的高完成度方案。

---

*本文最后更新于 2027 年 1 月 2 日*
