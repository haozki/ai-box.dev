---
category: "浏览器"
title: "Firecrawl：把任意网站变成 LLM 友好的 Markdown 与结构化数据"
name: "Firecrawl"
description: "约 181K Star 的 AI 网页采集服务，提供 Scrape/Crawl/Map/Search/Agent 接口，自带 JS 渲染与反爬处理，可自托管也可直连云端 API。"
pubDate: 2027-01-02T01:56:00+08:00
author: "AIBOX"
draft: false
tags: ["浏览器", "抓取", "AI", "RAG", "开源"]
icon: "/icons/firecrawl.png"
---

给大模型或 RAG 喂网页内容，麻烦往往不在「拿到 HTML」，而在清洗导航、广告、脚本，再应对 JS 渲染与反爬。Firecrawl 把这一整条管线收进一个服务：丢给它一个网址，直接还你干净的 Markdown 或按结构抽取的 JSON。

## 什么是 Firecrawl？

Firecrawl 是 [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl)（官网 firecrawl.dev，约 180.7K Star，AGPL-3.0，原 mendableai）面向 AI 的网页数据采集服务。它提供 **Scrape（单页）、Crawl（整站）、Map（站点地图）、Search（联网检索）与 Agent（自主多步抓取）** 五类接口，自带 JS 渲染、反爬处理与代理管理，默认输出 LLM 友好的 Markdown。既可用 Docker Compose 自托管，也能直接调用云端 API，SDK 覆盖 Node 与 Python。

### 核心优势

1. **五类接口覆盖全场景**：从单页抓取到整站爬取、站点映射与联网检索
2. **开箱的反爬与渲染**：JS 渲染、代理轮换、自动清洗，省去自建管线
3. **LLM 友好输出**：默认 Markdown，也可按 schema 抽取结构化 JSON
4. **开源 + 云端双形态**：自托管免费可控，云端 API 省运维

### 市场定位

网页采集工具对比：

- **交付 AI 数据**：Firecrawl，面向 RAG 与 LLM 的抓取 API/服务
- **Python 抓取库**：[scrapling](/project/scrapling/)，可 import、自适应选择器、自带隐身后端
- **驱动浏览器**：[playwright](/project/playwright/)、[stagehand](/project/stagehand/)，偏控制浏览器而非交付清洗数据

如果你的目标是「把网站内容送进知识库或模型」，Firecrawl 省事程度最高；需要精细控制抓取逻辑则看 scrapling。

## 快速上手

### 安装

```bash
# Node SDK
npm install firecrawl
# Python SDK
pip install firecrawl-py
# 或自托管
docker compose up -d
```

### 基本使用

用 SDK 传入 URL 调用 `scrape` 即可取回 Markdown 与元数据；换成 `crawl` 则按规则批量抓取子页面：

```javascript
import FirecrawlApp from 'firecrawl';
const app = new FirecrawlApp({ apiKey: process.env.FIRECRAWL_API_KEY });
const result = await app.scrapeUrl('https://example.com', { formats: ['markdown'] });
```

## 使用建议

- **先 Map 再 Crawl**：大站点先用 Map 摸清 URL 结构，再限定范围爬取，省额度
- **结构化抽取配 schema**：要字段化数据时用 `extract`/JSON 模式，比后处理 Markdown 稳
- **合规抓取**：尊重目标站 robots 与服务条款，控制并发与频率

## 注意事项

- 许可分层：主仓库 AGPL-3.0，Node / Python SDK 为 MIT
- 组织已改名，旧地址 `mendableai/firecrawl` 重定向到 `firecrawl/firecrawl`
- Scrape / Crawl / Map / Search 为确定性接口，Agent 为自主多步抓取
- 云端 API 为付费商业服务；自托管配置见仓库 `SELF_HOST.md`，AGPL 商用需注意合规

## 总结

Firecrawl 把「网页 → 干净数据」这段最耗时的脏活标准化成了几个接口，是搭建 RAG 与 AI 数据采集管线时最省力的起点之一。开源可自托管也给了数据敏感场景留足退路。

---

*本文最后更新于 2027 年 1 月 2 日*
