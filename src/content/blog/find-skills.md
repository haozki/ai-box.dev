---
category: "Skills&MCP"
title: "Find Skills：在开放技能生态里搜索并安装需要的 Agent Skill"
name: "Find Skills"
description: "Vercel 官方技能搜索与安装入口，用 npx skills find 交互式检索，再把匹配的技能一键装进编码 Agent。"
pubDate: 2027-01-01T19:12:24+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Skills", "工具", "搜索", "Vercel"]
icon: "/icons/find-skills.png"
---

Agent Skills 生态爆发后，一个新问题出现了：技能太多，根本不知道有没有现成的、哪个更靠谱。Find Skills 是 Vercel 提供的「技能搜索引擎 + 安装器」，让你用一条命令按领域和任务搜出相关技能，再直接安装。

## 什么是 Find Skills？

Find Skills 是 `vercel-labs/skills` 中的官方技能（约 22.8K Star，官网 skills.sh，安装量超 210 万，是整个生态里最热门的技能之一）。它帮助用户按领域与任务识别相关 Agent 技能：用 `npx skills find [query]` 交互式搜索，返回技能名、描述与所属仓库；再用 `npx skills add <package>` 从 GitHub 或其他来源安装。

### 核心优势

1. **生态入口**：对接 skills.sh 的开放技能目录，覆盖面广
2. **交互式搜索**：一条命令按关键词找技能，附描述与来源
3. **一键安装**：搜到即可用 `npx skills add` 装进宿主 Agent
4. **官方维护**：Vercel Labs 出品，与 `npx skills` 命令行体系一致

### 市场定位

技能生态里的「找」与「审」是两件事：

- **发现与安装型**：Find Skills，解决「有没有、去哪装」
- **安装前审计型**：[skill-vetter](/project/skill-vetter/)，解决「装了安不安全」
- **创作型**：[skill-creator](/project/skill-creator/)，解决「没有就自己造」

Recommended 工作流是：先用 Find Skills 搜，再用 skill-vetter 过一遍安全，找不到合适的再考虑自己写。

## 快速上手

### 搜索技能

```bash
npx skills find pdf
```

返回与 PDF 处理相关的技能列表，包含名称、简介与仓库。

### 安装目标技能

```bash
npx skills add <owner>/<repo>
```

也可以给 Agent 装 `find-skills` 本体，让它自己按需检索：

```bash
npx skills add https://github.com/vercel-labs/skills --skill find-skills
```

## 使用建议

- **关键词用任务而非名词**：如「pdf form fill」「react accessibility」比单个词更容易命中合适技能
- **看安装量与来源**：优先选官方或高安装量、更新活跃的技能，降低踩坑概率
- **装前做安全审计**：尤其是要执行本地命令或访问凭据的技能，先交给 skill-vetter 检查

## 注意事项

- 搜索结果来自开放生态，质量参差不齐，别只看标题就装
- `npx skills` 依赖 Node.js 环境，需确保网络可访问相应源
- 技能会读取或执行本机资源，安装前留意其权限与依赖说明

## 总结

Find Skills 是进入 Agent Skills 生态的第一站：一条命令搜罗现成技能、一键安装，省去在 GitHub 里大海捞针。配合安全审计与技能创建工具，就凑齐了「搜—审—造」的完整闭环。

---

*本文最后更新于 2027 年 1 月 1 日*
