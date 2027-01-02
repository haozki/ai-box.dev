---
category: "Skills&MCP"
title: "Last30Days：一条命令汇总全网近 30 天讨论"
name: "Last30Days"
description: "并行检索 Reddit、X、YouTube、Hacker News 等 20+ 来源近 30 天讨论，按真实互动量排序并逐条带引用合成研究简报。"
pubDate: 2027-01-01T19:13:11+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Skills", "深度研究", "多源检索", "舆情"]
icon: "/icons/last30days.png"
---

想知道某个话题最近 30 天在社区里到底热不热、大家真实评价如何，得挨个刷 Reddit、X、Hacker News、YouTube……Last30Days 把这些来源的检索与汇总打包成一个斜杠命令：一次并行搜遍 20+ 平台，按真实互动量排序，逐条带引用给你一份可读简报。

## 什么是 Last30Days？

Last30Days 是 mvanhorn 开源的多来源调研技能（MIT 许可，约 62K Star，skills.sh 安装量约 4.1 万）。它用一个 `/last30days <话题>` 命令并行检索 Reddit（含高赞评论）、X、YouTube 转录、TikTok、Hacker News、Polymarket 赔率、GitHub、arXiv 等 20+ 来源，按真实互动量（Reddit 赞数、X likes、HN 点数、Polymarket 赔率）排序并带引用合成简报。其中 Reddit、Hacker News、Polymarket、GitHub 四条路径零配置、免 API key。

### 核心优势

1. **20+ 来源并行**：一次覆盖社交、视频、代码与预测市场，免于逐站手翻
2. **按互动量排序**：用真实赞数/点数/赔率衡量热度，而非随机罗列
3. **逐条带引用**：结论可溯源，方便回查原帖
4. **多宿主原生打包**：Claude Code 官方插件、Codex 插件、Grok、Gemini 扩展、OpenClaw 均有对应入口
5. **可累积可订阅**：`--store` 跨次累积研究库，支持产出 Atom 订阅与库内检索

### 市场定位

研究类技能各有分工：

- **实时社媒舆情型**：Last30Days，专做近 30 天多平台讨论与热度排序
- **结构化深研型**：[deep-research-skills](/project/deep-research-skills/)，先定大纲再逐节调查，适合成文报告
- **搜索接口型**：[tavily-ai-skills](/project/tavily-ai-skills/)，提供通用网页搜索与爬取能力

追「最近大家怎么说」用 Last30Days，写「系统研究报告」用 deep-research-skills，两者可互补。

## 快速上手

### 安装

```bash
npx skills add mvanhorn/last30days-skill -g
```

### 跑一次近 30 天调研

```text
/last30days Peter Steinberger
```

首次运行会走 setup 向导；Reddit、Hacker News、Polymarket、GitHub 无需 key，YouTube 转录需先 `brew install yt-dlp`。想跨次累积可加 `--store`。另有 `doctor` 子命令逐来源体检，直接提示缺哪个 key 或 CLI。

## 使用建议

- **先跑 `doctor`**：确认哪些来源已就绪、哪些需要补 key，避免结果缺半边
- **追问进专家模式**：首份简报后继续追问，可针对某条线索深挖
- **用 `--store` 建研究库**：持续跟踪同一主题时，把多次结果累积成可检索的档案

## 注意事项

- 无独立官网，homepage 指向仓库自身；中文移植版 `Jesseovo/last30days-skill-cn`（接微博、知乎、B 站等）是不同仓库，别装混
- 可选 API key 共 14 个，用于启用 LinkedIn、X、Perplexity 等来源，按需要配置即可
- 检索结果受平台访问与 key 配置影响，热度排序是相对参考，非精确统计

## 总结

Last30Days 把「近 30 天全网讨论」压缩成一条命令与一份带引用的简报，是追踪行业动态、产品口碑与社区情绪的高效率工具。做竞品或趋势调研时，它能省下大量逐站翻找的时间。

---

*本文最后更新于 2027 年 1 月 1 日*
