---
category: "资源导航"
title: "awesome-opencode：数据化、可程序读取的 opencode 生态清单"
name: "awesome-opencode"
description: "面向 opencode 终端编码代理的生态清单，分官方仓库、插件、主题、子代理等六类，条目以 YAML 存放并由 Actions 自动生成 README 与 JSON 注册表。"
pubDate: 2027-01-02T02:17:00+08:00
author: "AIBOX"
draft: false
tags: ["资源导航", "opencode", "清单", "CLI", "开源"]
icon: "/icons/awesome-opencode.png"
---

有些 awesome 清单只是 README 里的一长串链接，awesome-opencode 不一样：条目以 YAML 存在 `data/` 目录，由 GitHub Actions 自动生成 README 并导出 JSON 注册表，因此能被程序直接读取，也更容易保持更新。

## 什么是 awesome-opencode？

awesome-opencode 是 [awesome-opencode/awesome-opencode](https://github.com/awesome-opencode/awesome-opencode)（社区组织维护，约 10.5K Star，CC0-1.0）的 opencode 生态清单，分官方仓库、插件、主题、子代理、项目、资源六类。官方仓库节含 opencode 本体与 JavaScript / Go / Python 三套 SDK；插件覆盖面广，含后台任务、持久记忆、动态技能加载、安全防护、成本分析与主题等，另收多套子代理团队与规格驱动开发工作流。条目数据化为 `data/**/*.yaml`，Actions 自动生成 README 并导出 JSON 注册表，方便程序化取数。

### 核心优势

1. **数据化条目**：YAML 源 + JSON 注册表，可程序读取而非只能肉眼翻 README
2. **六类完整生态**：官方、插件、主题、子代理、项目、资源分区清晰
3. **自动生成与导出**：CI 驱动，减少手工维护滞后
4. **覆盖子代理团队与 SDD 工作流**：不止单点插件

### 市场定位

终端代理生态清单对比：

- **聚焦 opencode + 数据化**：awesome-opencode
- **覆盖多家终端代理与编排层**：[awesome-cli-coding-agents](/project/awesome-cli-coding-agents/)

已确定使用 opencode、想系统挑插件与子代理的读者，这份清单更聚焦也更易自动化消费。

## 快速上手

### 基本使用

打开 README 的 PLUGINS / THEMES / AGENTS 等小节按需点进条目仓库；若要做程序化取数，直接读取 `data/` 下的 YAML 或导出的 JSON 注册表。插件按条目仓库说明放入 opencode 插件目录，再由配置启用。

## 使用建议

- **程序化消费用 JSON 注册表**：做选型脚本或聚合工具时比解析 Markdown 可靠
- **插件按需启用**：记忆、安全、成本类优先评估，避免装太多拖慢启动
- **关注官方 SDK 节**：要做集成时先看三语言 SDK

## 注意事项

- 无独立官网，README 关联的是 opencode 本体站点
- 本清单只收录第三方扩展；opencode 本体见本库既有的 `opencode.md`
- 与 awesome-cli-coding-agents 同为终端代理生态清单，本项聚焦 opencode 一家

## 总结

awesome-opencode 用「YAML 源 + 自动生成」把生态清单做成了可机器消费的数据集，既方便人挑插件，也方便脚本取数。对 opencode 用户而言，这是跟进插件与子代理生态最省心的入口。

---

*本文最后更新于 2027 年 1 月 2 日*
