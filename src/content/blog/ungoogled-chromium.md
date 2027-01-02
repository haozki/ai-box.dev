---
category: "浏览器"
title: "ungoogled-chromium：从源码切断 Google 依赖的 Chromium"
name: "ungoogled-chromium"
description: "通过域名替换与剥离预置二进制构建的去 Google 化 Chromium，尽量保留原生体验，附带一批需手动开启的隐私开关，是多个隐私浏览器的上游。"
pubDate: 2027-01-02T02:10:00+08:00
author: "AIBOX"
draft: false
tags: ["浏览器", "隐私", "Chromium", "开源"]
icon: "/icons/ungoogled-chromium.png"
---

想用 Chromium 又不想让它和 Google 服务器有任何往来，ungoogled-chromium 是最「正统」的起点：直接从源码层面替换 Google 域名、剥离预置组件，尽量不改变浏览器本身的手感，把隐私开关的决定权留给用户。

## 什么是 ungoogled-chromium？

ungoogled-chromium 是 [ungoogled-software/ungoogled-chromium](https://github.com/ungoogled-software/ungoogled-chromium)（官网 ungoogled-software.github.io，约 27.8K Star，BSD-3-Clause）从源码构建的 Chromium 去 Google 化版本。它用**域名替换**（把源码中 Google 域名改写成 `qjz9zk` 等不可解析占位并在运行时阻断请求）、**剥离预置二进制**与**禁用 Google 集成功能**实现去 Google 化，同时新增一批命令行开关与 `chrome://flags` 项、Omnibox 的 "No Search" 搜索引擎等。主仓库只含各平台通用代码，安装需借平台仓库或发行版包管理器；它也是 [helium](/project/helium/) 等隐私浏览器的上游基座。

### 核心优势

1. **源码级去 Google 化**：域名替换 + 组件剥离，从根上切断集成依赖
2. **尽量保留原生体验**：不以改变可感知行为为代价，操作与 Chromium 一致
3. **细粒度隐私开关**：大量 flags 与命令行参数按需开启
4. **成熟生态**：各平台由独立仓库维护，衍生浏览器众多

### 市场定位

隐私向 Chromium 对比：

- **纯去 Google 化构建**：ungoogled-chromium，不预装拦截、开关手动开
- **加料开箱即用**：[helium](/project/helium/)，在其上内置广告拦截与补丁
- **无头引擎**：[obscura](/project/obscura/)，面向抓取而非桌面浏览

想要最干净、可控的 Chromium 基座，或自己基于它做二次构建，ungoogled-chromium 是首选。

## 快速上手

### 安装

```bash
# macOS（Homebrew Cask）
brew install --cask ungoogled-chromium
# Windows（平台仓库提供）
winget install --id=eloston.ungoogled-chromium -e
# Linux：按发行版选 AUR / OBS / PPA / COPR / Flatpak / nixpkgs 等
```

### 基本使用

安装后操作与 Chromium 一致；去 Google 化的隐私开关默认不全部生效，需在地址栏打开 `chrome://flags` 逐项启用或启动时追加命令行参数，完整清单见仓库 `docs/flags.md`。

## 使用建议

- **按 `docs/flags.md` 逐项配置**：按自己的隐私需求开启开关，而非指望开箱即用
- **想要现成拦截可看 Helium**：不想逐项折腾开关就直接用其下游
- **自行核验第三方二进制**：组织不提供官方二进制，社区构建需自行验完整性

## 注意事项

- **旧地址** `Eloston/ungoogled-chromium` 已 301 重定向至现址，为同一仓库
- 主仓库不含完整平台配置，且 releases **不提供预编译二进制**；实际分发由组织下 16 个平台仓库承担
- 去 Google 化的取舍：Safe Browsing 默认关闭，钓鱼/恶意站点防护失效需自行承担；强制门户检测会失效
- 不内置广告拦截、不预装扩展，并非开箱即用的隐私浏览器
- 与 Agent Skill 体系无关，勿尝试用 skills 方式安装

## 总结

ungoogled-chromium 以源码级手段把 Chromium 从 Google 服务中解耦，同时克制地保留原生行为，成为整个去 Google 化浏览器生态的基石。它更适合愿意自己配置开关、甚至二次构建的用户；想要省事则可从它的下游 Helium 起步。

---

*本文最后更新于 2027 年 1 月 2 日*
