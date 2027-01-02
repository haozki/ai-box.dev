---
category: "科学魔法"
title: "clash-rules：按四类 rule-providers 发布的每日分流规则集"
name: "clash-rules"
description: "面向 Clash Premium 内核的分流规则集，把域名分为 direct/proxy/reject/private 四类纯文本列表，每日自动构建，可直接作为远程规则源接入。"
pubDate: 2027-01-02T02:31:00+08:00
author: "AIBOX"
draft: false
tags: ["科学魔法", "规则集", "Clash", "开源"]
icon: "/icons/clash-rules.png"
---

Clash 的配置里，规则往往是最长、最需要持续维护的一段。clash-rules 把域名按直连、代理、广告拦截、私有网络分成四个列表，每日自动构建发布，客户端以 `rule-providers` 远程引用即可，本地再也不用手工维护域名清单。

## 什么是 clash-rules？

clash-rules 是 [Loyalsoldier/clash-rules](https://github.com/Loyalsoldier/clash-rules)（约 28.6K Star，GPL-3.0）面向 Clash Premium 内核的分流规则集。它把域名按直连（direct）、代理（proxy）、广告拦截（reject）、私有网络（private）四类，以纯文本列表形式每日自动构建发布，版本号即时间戳；规则文件可直接作为 `rule-providers` 的远程源接入，兼容 ClashX Pro、Clash for Windows、Clash Verge Rev、[clashparty](/project/clashparty/) 等基于该内核的图形客户端，另提供约 12 小时延迟的 jsDelivr 镜像。仓库本身仅含 LICENSE 与 README，产出物是持续更新的规则数据。

### 核心优势

1. **四类规则分文件**：direct / proxy / reject / private 按需组合引用
2. **每日自动构建**：版本号带时间戳，跟进域名变化
3. **标准 rule-providers 接入**：适配所有 Clash Premium 内核 GUI 客户端
4. **提供镜像备选**：jsDelivr 地址便于网络受限时拉取

### 市场定位

分流规则集对比：

- **四类 rule-providers 纯文本列表**：clash-rules
- **碎片化规则 + 转换样例**：[acl4ssr](/project/acl4ssr/)
- **代理内核与客户端**：[clash](/project/clash/)

偏好「分类清晰、标准 provider 接入」的用户，clash-rules 配置起来最干净。

## 快速上手

### 在配置中登记远程规则源

```yaml
rule-providers:
  reject:
    type: http
    behavior: domain
    format: text
    url: "https://raw.githubusercontent.com/Loyalsoldier/clash-rules/release/reject.txt"
    path: ./ruleset/reject.yaml
    interval: 86400
rules:
  - RULE-SET,reject,REJECT
```

同理登记 `direct.txt`、`proxy.txt`、`private.txt` 并在 `rules` 段按顺序引用。jsDelivr 镜像为 `https://cdn.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/direct.txt`。

## 使用建议

- **规则顺序按需求排**：reject 通常靠前，private 与 direct 视网络环境调整
- **设置合理 interval**：默认 86400 秒每日拉取，兼顾新鲜度与请求量
- **结合 mihomo 使用**：原版 Clash 内核已停更，实际多用继任内核 mihomo

## 注意事项

- 仓库仅含规则数据，无程序代码
- 面向 Clash Premium 内核编写，需配合兼容内核（如 mihomo）
- 请遵守所在地区法律法规，合规使用相关网络工具

## 总结

clash-rules 用四类标准 rule-providers 把分流规则做成了「填个地址就能用」的远程数据源，是 Clash 生态里维护最省心、引用最规范的规则集之一。

---

*本文最后更新于 2027 年 1 月 2 日*
