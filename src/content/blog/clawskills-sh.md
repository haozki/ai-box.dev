---
category: "资源导航"
title: "clawskills.sh：按 40+ 分类策展 5400+ OpenClaw 技能的市场入口"
name: "clawskills.sh"
description: "VoltAgent 维护的 OpenClaw 社区技能策展清单与在线市场，按 40+ 分类整理 5400+ 来自 ClawHub 的技能，便于按类发现与过滤低质内容。"
pubDate: 2027-01-02T02:19:00+08:00
author: "AIBOX"
draft: false
tags: ["资源导航", "OpenClaw", "Agent Skills", "市场", "开源"]
icon: "/icons/clawskills-sh.png"
---

官方注册中心解决「发布与安装」，但技能一多，怎么发现就成了新问题。clawskills.sh 专门做「策展与发现」：把 ClawHub 上 5400+ 技能按 40+ 分类整理成在线市场，方便按领域逛、按类别筛，再交给 ClawHub CLI 安装。

## 什么是 clawskills.sh？

clawskills.sh 是 [VoltAgent/awesome-openclaw-skills](https://github.com/VoltAgent/awesome-openclaw-skills)（官网 clawskills.sh，约 52.3K Star，MIT）的 OpenClaw 社区技能市场。底层是策展清单，按 40+ 分类整理 5400+ 个来自 ClawHub 的技能，覆盖 Git、DevOps、营销、浏览器自动化等数十个领域；站点侧提供网页浏览与检索，方便按分类发现技能、过滤低质量内容，再通过 ClawHub CLI 或手动方式安装到本地 Agent 环境，安装命令兼容 `clawhub install <owner>/<skill>`。

### 核心优势

1. **40+ 分类 / 5400+ 技能**：规模大且归类清晰
2. **在线检索与策展**：网页端过滤低质内容，比在注册中心盲搜更省力
3. **兼容 ClawHub CLI**：发现后一条命令安装，不额外学新工具
4. **清单与站点同源**：仓库 README 索引与网站入口互为补充

### 市场定位

OpenClaw 技能生态分工：

- **策展与发现**：clawskills.sh，按分类逛、过滤筛选
- **发布与分发**：[clawhub-ai](/project/clawhub-ai/)，官方注册中心与版本/安检
- **跨助手通用清单**：[awesome-agent-skills](/project/awesome-agent-skills/)

两者互补：ClawHub 管「上架与安装」，clawskills.sh 管「挑出来给你看」。

## 快速上手

### 安装与发现

```bash
git clone https://github.com/VoltAgent/awesome-openclaw-skills.git
```

访问 clawskills.sh 按分类浏览或检索目标技能，也可直接翻仓库 README 索引，再用下面的命令安装：

```bash
clawhub install <owner>/<skill>
```

技能落到 `./skills/` 或 `~/.openclaw/skills/`，重启 OpenClaw 后即可调用。

## 使用建议

- **先按分类缩小范围**：40+ 分类里先定位领域，再看具体技能
- **配合 ClawHub 安检**：从本站发现、经 ClawHub 安装，兼顾发现效率与安全性
- **逛 README 也能离线挑**：clone 仓库后可本地检索索引

## 注意事项

- 仓库（策展清单）与站点（在线入口）为同一项目的两种形态，共用同一仓库
- 与官方注册中心 ClawHub 互补而非竞争，安装仍依赖 ClawHub CLI
- 社区策展条目数量庞大，安装前仍应审技能内容与权限

## 总结

clawskills.sh 把「技能太多不知道怎么挑」这个问题用分类策展和网页检索解决了，与 ClawHub 一发现、一分发，构成了 OpenClaw 技能生态的完整入口。想给 OpenClaw 扩充能力，从这儿逛起最合适。

---

*本文最后更新于 2027 年 1 月 2 日*
