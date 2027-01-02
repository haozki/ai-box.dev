---
category: "浏览器"
title: "Helium：基于 ungoogled-chromium 的轻量隐私浏览器"
name: "Helium"
description: "以 ungoogled-chromium 为基座深度改造的桌面浏览器，剥离 Google 集成、内置定制版 uBlock Origin，保留 Chromium 操作体验同时默认防追踪。"
pubDate: 2027-01-02T01:57:00+08:00
author: "AIBOX"
draft: false
tags: ["浏览器", "隐私", "Chromium", "开源"]
icon: "/icons/helium.png"
---

想要 Chromium 的兼容性与手感，却不想顺带接受默认的数据收集和资讯推送，Helium 是为此而生的桌面浏览器。它在去 Google 化基座上又叠了广告拦截与多家隐私浏览器的补丁，装好就能当日常主力用。

## 什么是 Helium？

Helium 是 [imputnet/helium](https://github.com/imputnet/helium)（官网 helium.computer，约 21.1K Star，GPL-3.0；导入自 ungoogled-chromium 的部分沿用 BSD-3-Clause）的桌面浏览器。它以 [ungoogled-chromium](/project/ungoogled-chromium/) 为基座深度改造，额外合入 Inox、Bromite、Brave 等项目的补丁，剥离 Google 集成、内置 uBlock Origin 的 Helium 定制分支，不预装扩展与推广内容，操作方式与 Chromium 保持一致。平台打包、服务组件、引导页与滤镜列表拆成独立仓库长期维护。

### 核心优势

1. **站在成熟去 Google 化基座上**：上游为 ungoogled-chromium，再合入多家隐私浏览器补丁
2. **内置定制版广告拦截**：使用独立维护的 `imputnet/uBlock` 分支，开箱生效
3. **无预装推广**：搜索引擎与内容过滤可在设置中自行调整
4. **全部公开可自建**：源码、补丁与构建脚本开放，平台仓库分别维护

### 市场定位

隐私向 Chromium 浏览器对比：

- **开箱即用隐私浏览器**：Helium、[obscura](/project/obscura/)（无头引擎），默认带拦截
- **纯去 Google 化构建**：[ungoogled-chromium](/project/ungoogled-chromium/)，不预装拦截、开关需手动开启
- **AI 原生浏览器**：[browseros](/project/browseros/)、[ego-lite](/project/ego-lite/)，主打 Agent 能力

嫌 ungoogled-chromium 要自己折腾开关、又不想装一堆扩展，Helium 是更省心的中间档。

## 快速上手

### 安装

从官网 `https://helium.computer/` 下载会自动匹配当前系统的安装包（Windows / macOS / Linux），也可从各平台仓库的 Releases 获取：

```bash
# 官网会自动识别系统，直接下载对应安装包即可
# https://helium.computer/
```

### 基本使用

安装后直接作为日常浏览器使用；隐私与广告拦截默认生效，需要调整搜索引擎或内容过滤时到设置页修改。

## 使用建议

- **当作主力日常浏览器**：界面与 Chromium 一致，迁移成本低
- **按习惯微调过滤规则**：内置 uBlock 分支可按需补充自定义规则
- **关注 beta 状态**：新版本发布后留意更新与 Issue 反馈

## 注意事项

- 项目处于 beta 阶段，README 提示可能出现意外问题，建议通过 Issue 反馈
- 与 ungoogled-chromium 同源但并非同一产品，Helium 在其上做了大量改动
- 同名项目众多（Obscura VPN、ObscuraCam 等），注意辨别，本项指浏览器
- GPL-3.0 与上游 BSD-3-Clause 混合，二次分发需留意许可

## 总结

Helium 在去 Google 化的 Chromium 之上补上了「开箱即用的广告拦截与零推广」，把隐私浏览器从折腾配置变成了安装即用。对想要干净、熟悉、轻量的日常浏览器的人，它值得放进候选清单。

---

*本文最后更新于 2027 年 1 月 2 日*
