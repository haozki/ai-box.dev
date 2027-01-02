---
category: "资源导航"
title: "awesome-agent-skills：跨编码助手通用的 Agent Skills 精选清单"
name: "awesome-agent-skills"
description: "VoltAgent 维护的跨助手技能清单，人工精选近 1500 项官方与社区技能，按提供方与语言分节，并附各编码助手的 skills 目录对照表。"
pubDate: 2027-01-02T02:11:00+08:00
author: "AIBOX"
draft: false
tags: ["资源导航", "Agent Skills", "清单", "开源"]
icon: "/icons/awesome-agent-skills.png"
---

Agent Skills 生态爆发后，一个现实问题出现了：好用的技能散落在几十家厂商和社区的仓库里，而且每款编码助手读取技能的目录还不一样。awesome-agent-skills 把这件事整理成一张跨助手的地图，人工精选近 1500 项技能并直接告诉你该装到哪个目录。

## 什么是 awesome-agent-skills？

awesome-agent-skills 是 [VoltAgent/awesome-agent-skills](https://github.com/VoltAgent/awesome-agent-skills)（约 35.1K Star，MIT）的跨编码助手技能清单。它收录 Anthropic、Google、Vercel、Stripe、Cloudflare、Hugging Face、Sentry、Microsoft、Figma 等官方与社区技能共约 1497+ 项，强调人工精选而非 AI 批量生成；条目按提供方分节，另设按语言划分的核心技能节（.NET、Java、Python、Rust、TypeScript），并附各助手读取技能的目录路径对照表，明确兼容 Claude Code、Codex、Gemini CLI、Cursor、Copilot、OpenCode、Windsurf 等。

### 核心优势

1. **近 1500 项人工精选**：不靠批量生成，质量相对稳定
2. **按提供方与语言双维度组织**：找官方技能或某语言技能都能快速定位
3. **skills 路径对照表**：直接给出项目路径与全局路径，省去翻各助手文档
4. **跨助手通用**：一份清单覆盖主流编码助手

### 市场定位

技能清单对比：

- **跨助手宽覆盖**：awesome-agent-skills，官方 + 社区、按提供方与语言分节
- **聚焦 Claude 且随仓带技能文件**：[awesome-claude-skills](/project/awesome-claude-skills/)
- **OpenClaw 生态策展**：[clawskills-sh](/project/clawskills-sh/)、[clawhub-ai](/project/clawhub-ai/)

如果你用多款编码助手、想横向挑技能，这份清单的覆盖面与路径对照最实用。

## 快速上手

### 基本使用

打开 README 的目录，按提供方或语言找到目标技能并点进对应仓库，再照「Skills Paths」表把技能放进所用助手的 skills 目录：

```text
Claude Code → .claude/skills/
Codex       → .agents/skills/
```

## 使用建议

- **先按官方提供方筛**：官方技能维护更稳定，优先评估
- **核对助手目录**：不同助手路径不同，装错目录不会生效
- **只装需要的**：技能过多会挤占上下文，按需启用

## 注意事项

- 与 Skills&MCP 分类下的 `agent-skills`（Vercel 官方 vercel-labs/agent-skills）不是同一个项目，本项是跨助手清单
- 无独立官网，以 GitHub 仓库为准
- 社区技能质量参差，安装前留意来源与权限

## 总结

awesome-agent-skills 用人工精选和路径对照表，把分散的 Agent Skills 生态收成一份可直接照做的索引。对同时使用多款编码助手的开发者，它省掉的是最琐碎的「去哪找、往哪装」两步。

---

*本文最后更新于 2027 年 1 月 2 日*
