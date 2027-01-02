---
category: "Skills&MCP"
title: "Tavily AI Skills：给 Agent 装上搜索、提取与深度研究能力"
name: "Tavily AI Skills"
description: "Tavily 官方 7 个子技能，基于 tvly CLI 提供 LLM 优化的网页搜索、内容提取、站点爬取、URL 发现与多源研究。"
pubDate: 2027-01-01T19:14:23+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Skills", "搜索", "研究"]
icon: "/icons/tavily-ai-skills.png"
---

让 AI Agent 联网查资料，最怕搜出一堆广告页、提取不了正文、来源还不可靠。Tavily 是专为 LLM 设计的搜索服务，它的官方 Agent Skills 把搜索、提取、爬取与深度研究拆成 7 个子技能，让编码 Agent 拥有一套干净、结构化的联网工具链。

## 什么是 Tavily AI Skills？

Tavily AI Skills 是 Tavily AI 官方发布的技能集（仓库 `tavily-ai/skills`，官网 docs.tavily.com），基于 Tavily CLI（`tvly`）为 AI Agent 提供网页搜索、内容提取、站点爬取、URL 发现与深度研究能力。包含 7 个子技能：`tavily-search`、`tavily-extract`、`tavily-crawl`、`tavily-map`、`tavily-research`、`tavily-cli` 与 `tavily-best-practices`，支持 LLM 优化结果、域名过滤、时间范围与多页面爬取。深度研究需 Tavily API Key（免费注册获取）。

### 核心优势

1. **LLM 友好**：返回为模型优化过的结构化结果，而非原始 HTML 噪声
2. **7 个子技能分工明确**：搜索、提取、爬取、站点地图、研究各司其职
3. **过滤能力**：支持域名白/黑名单与时间范围，便于精准取源
4. **官方维护**：CLI 代码已迁至 `tavily-ai/tavily-cli`，与 Tavily 服务同步

### 市场定位

联网与研究类技能层次不同：

- **底层搜索能力型**：Tavily AI Skills，提供可靠搜索/提取/爬取 API，可供其他技能调用
- **上层调研流程型**：[deep-research-skills](/project/deep-research-skills/) 管研究框架，[last30days](/project/last30days/) 管社媒舆情，可接入 Tavily 作检索后端
- **浏览器调试型**：[chrome-devtools-mcp](/project/chrome-devtools-mcp/)、[web-access](/project/web-access/) 面向浏览器与实时页面

把 Tavily 当「稳定联网底座」，再叠加上层研究流程，是较合理的组合。

## 快速上手

### 安装技能与 CLI

```bash
npx skills add https://github.com/tavily-ai/skills
curl -fsSL https://cli.tavily.com/install.sh | bash
```

配置 Tavily API Key 后即可调用。

### 搜索与研究

```text
用 tavily-search 搜索「2026 年 Web Assembly 在生产环境的应用」，限定近一年
```

需要多源综合时用 `tavily-research`：

```text
用 tavily-research 就这个主题生成一份带来源的综合研究
```

## 使用建议

- **按需求选子技能**：只要答案用 search，要正文用 extract，要整站结构用 crawl / map
- **善用域名与时间过滤**：限定权威来源能显著提升合成质量
- **和上层流程配合**：把 Tavily 作为 deep-research-skills 的检索后端，框架 + 数据源两全

## 注意事项

- 深度研究与部分能力需要 API Key，免费额度有限，注意用量
- 搜索结果仍要核对关键事实，尤其数字与时效
- CLI 仓库已迁至 `tavily-ai/tavily-cli`，安装时留意文档指向

## 总结

Tavily AI Skills 为 Agent 补齐了「搜得准、提得净、查得全」的联网底座。无论直接做检索，还是作为深度研究技能的后端，它都是构建研究型 Agent 的可靠选择。

---

*本文最后更新于 2027 年 1 月 1 日*
