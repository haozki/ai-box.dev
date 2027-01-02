---
category: "科学魔法"
title: "ACL4SSR：面向 SSR 与 Clash 的分流与去广告规则集"
name: "ACL4SSR"
description: "按 Acl 与 Clash 两套目录维护的分流规则集，含数百个规则碎片与订阅转换配置样例，可配合订阅转换服务把流量分为直连、代理与广告拦截。"
pubDate: 2027-01-02T02:29:00+08:00
author: "AIBOX"
draft: false
tags: ["科学魔法", "规则集", "去广告", "开源"]
icon: "/icons/acl4ssr.png"
---

网络分流的核心不是「连不连」，而是「哪些流量走哪条路」。ACL4SSR 提供的是一套持续更新的规则数据与配置样例：把域名按去广告、直连、代理分类，再配合订阅转换服务组装成各客户端可用的配置，省去自己维护域名清单。

## 什么是 ACL4SSR？

ACL4SSR 是 [ACL4SSR/ACL4SSR](https://github.com/ACL4SSR/ACL4SSR)（官网 acl4ssr-sub.github.io，约 6.8K Star，CC-BY-SA-4.0）的分流与去广告规则集，按 `Acl/` 与 `Clash/` 两套目录并行维护。`Acl/` 下有 7 个即用型 ACL 规则（`banAD`、`onlybanAD`、`gfwlist-banAD` 等），`Clash/` 下有 560 个规则碎片 `.list`（去广告、直连域名/IP、常用服务等），`Clash/config/` 提供 12 个订阅转换配置样例，并附带中文注释的 `GeneralClashConfig.yml`。规则由 GitHub Actions 每日自动更新，兼容 Clash、Surge、Quantumult X、Loon、Surfboard 等十余种客户端。仓库只含规则数据与配置，不含程序代码。

### 核心优势

1. **规则碎片粒度细**：560 个 `.list` 按需组合去广告、直连与服务规则
2. **即用型 ACL 与配置样例**：7 个 ACL 规则 + 12 个 ini 样例，上手快
3. **每日自动更新**：本地无需维护域名清单
4. **多客户端兼容**：一套规则供给十余种客户端

### 市场定位

分流规则源对比：

- **碎片化规则 + 订阅转换样例**：ACL4SSR
- **面向 Clash Premium 的四类 rule-providers**：[clash-rules](/project/clash-rules/)
- **订阅转换前后端**：[sub-web](/project/sub-web/)、[subconverter](/project/subconverter/)

想要细粒度、可按需拼装并配好转换样例的规则集，ACL4SSR 是老牌选择。

## 快速上手

### 引用规则地址

规则以在线地址直接引用，无需安装：

```bash
# Clash 规则碎片
https://raw.githubusercontent.com/ACL4SSR/ACL4SSR/master/Clash/BanAD.list
# SS/SSR 客户端 ACL 规则
https://raw.githubusercontent.com/ACL4SSR/ACL4SSR/master/Acl/banAD.acl
# jsDelivr 镜像（国内访问更快）
https://cdn.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/BanAD.list
```

### 基本使用

三种方式任选：在订阅转换服务里用 `ruleset=` 引用碎片、`config=` 指向 ini 样例；或在 SSR 客户端「路由 → 自定义 ACL 文件」填 ACL 地址；或用官方在线订阅转换站选「远程配置」生成订阅。

## 使用建议

- **按需挑配置样例**：`ACL4SSR.ini` 到精简版按需求选，避免规则过多拖慢匹配
- **国内访问用镜像**：jsDelivr 地址通常更稳
- **与订阅转换配套**：规则碎片本身不提供转换能力，需配合 subconverter 等

## 注意事项

- 仓库仅含规则数据，无 Releases，版本即 master 最新提交
- README 中部分旧地址已 404，规则已移入 `Acl/`，配置样例名为 `Clash/config/ACL4SSR*.ini`，以现行路径为准
- 请仅在符合所在地区法律法规与授权的前提下使用相关网络工具

## 总结

ACL4SSR 把分流规则做成可自由拼装的碎片与开箱样例，配合订阅转换就能生成适配多种客户端的配置。它是理解「规则驱动分流」这套机制的经典资料库。

---

*本文最后更新于 2027 年 1 月 2 日*
