---
category: "科学魔法"
title: "anaer/Sub：个人维护的轻量 Clash 订阅链接集合"
name: "anaer/Sub"
description: "仅含两份 YAML 与一份说明的订阅集合，clash.yaml 定时汇总更新、proxies.yaml 手动整理，通过 GitHub Pages 与 raw 直链双通道分发。"
pubDate: 2027-01-02T02:30:00+08:00
author: "AIBOX"
draft: false
tags: ["科学魔法", "订阅", "Clash", "开源"]
icon: "/icons/anaer-sub.png"
---

不是所有相关仓库都是完整软件，anaer/Sub 就是极简的一类：仓库里只有两份 YAML 和一份 README，对外提供可直接填进 Clash 客户端的订阅地址。它适合作为了解「订阅配置长什么样」的最小样本。

## 什么是 anaer/Sub？

anaer/Sub 是 [anaer/Sub](https://github.com/anaer/Sub)（约 3.7K Star）的个人 Clash 订阅链接集合。仓库仅含 `README.MD`、`clash.yaml`、`proxies.yaml` 三个文件：`clash.yaml` 由定时任务从网络公开节点汇总并自动更新，`proxies.yaml` 为作者按本机网络情况手动整理的自用节点；通过 GitHub Pages 与 raw 直链两条通道对外提供订阅地址，供客户端直接拉取。

### 核心优势

1. **两份订阅分工明确**：定时汇总与手动整理各一份，可按需选
2. **双通道分发**：GitHub Pages 与 raw 直链都可作为订阅地址
3. **结构极简**：三个文件即可看清一份订阅配置的组织方式

### 市场定位

网络分流生态资源对比：

- **节点订阅集合**：anaer/Sub
- **分流规则集**：[acl4ssr](/project/acl4ssr/)、[clash-rules](/project/clash-rules/)
- **订阅聚合与管理**：[sub-store](/project/sub-store/)

本项提供的是「节点与基础配置」，规则细化可再配合前面的规则集项目。

## 快速上手

### 订阅地址

无需安装，把下面任一地址填进 Clash 系客户端的「订阅」入口并触发更新：

```bash
https://raw.githubusercontent.com/anaer/Sub/main/clash.yaml
https://anaer.github.io/Sub/clash.yaml
```

## 使用建议

- **两份地址都可试**：`proxies.yaml` 的节点由作者手动筛选，可用性通常更高
- **理解订阅结构**：打开 YAML 看 proxies / proxy-groups / rules 三段，是学习配置的好材料
- **自行核验节点**：公开收集的节点不保证稳定与安全

## 注意事项

- 非软件项目，仓库未附许可声明
- README 说明节点来自互联网收集、未逐条测试，仅供学习交流
- 请遵守所在地区法律法规，合规使用，并注意公开节点可能带来的隐私风险

## 总结

anaer/Sub 以最朴素的形态展示了「订阅即一份 YAML 配置」这件事，适合用来理解 Clash 订阅的基本结构；作为实际节点来源，则应自行评估稳定性与合规性。

---

*本文最后更新于 2027 年 1 月 2 日*
