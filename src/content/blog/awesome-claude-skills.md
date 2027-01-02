---
category: "资源导航"
title: "awesome-claude-skills：随仓自带可复制技能目录的 Claude 资源清单"
name: "awesome-claude-skills"
description: "ComposioHQ 维护的 Claude 技能清单，除分类索引外仓库内直接存放一批含 SKILL.md 与脚本的技能目录，可复制到 Claude Code 即用。"
pubDate: 2027-01-02T02:12:00+08:00
author: "AIBOX"
draft: false
tags: ["资源导航", "Claude", "Agent Skills", "清单", "开源"]
icon: "/icons/awesome-claude-skills.png"
---

很多 awesome 清单只给链接，awesome-claude-skills 多走了一步：仓库里直接放了一批可复制的技能目录，连 `SKILL.md` 和配套脚本都备齐，复制到 Claude Code 的技能目录就能用。

## 什么是 awesome-claude-skills？

awesome-claude-skills 是 [ComposioHQ/awesome-claude-skills](https://github.com/ComposioHQ/awesome-claude-skills)（约 76.3K Star，README 声明 Apache-2.0、各技能子目录另附许可）面向 Claude 的技能与资源清单。它按文档处理、开发与代码工具、数据分析、商业与营销、沟通与写作、创意与媒体、生产力、协作、安全、辅助技术、应用自动化等 11 类组织条目，收录 Anthropic 官方与社区技能并标注来源作者；与纯链接清单不同，仓库内直接存放一批含 `SKILL.md` 与配套脚本的技能目录，另给出 Claude.ai、Claude Code、API 三种加载方式及应用自动化平台接入上千款外部应用的做法。

### 核心优势

1. **随仓自带技能目录**：可直接复制到本地使用，不只是链接
2. **11 类清晰索引**：文档、代码、数据、写作、生产力等场景一应俱全
3. **三种加载方式**：Claude.ai 上传、Claude Code 目录、API 各有说明
4. **标注来源作者**：便于判断技能出处与可信度

### 市场定位

技能清单对比：

- **聚焦 Claude + 随仓带技能文件**：awesome-claude-skills
- **跨助手宽覆盖**：[awesome-agent-skills](/project/awesome-agent-skills/)，不含技能文件但覆盖面更宽
- **OpenClaw 生态市场**：[clawhub-ai](/project/clawhub-ai/)、[clawskills-sh](/project/clawskills-sh/)

只用 Claude、想拿到能直接落地的技能目录，这份清单最省事。

## 快速上手

### 安装

把仓库内选中的技能目录复制到 Claude Code 的 skills 目录：

```bash
mkdir -p ~/.config/claude-code/skills/
cp -r skill-name ~/.config/claude-code/skills/
```

在 Claude.ai 中使用则在对话界面点技能图标上传。之后正常提需求，Claude 会在相关时自动激活对应技能。

## 使用建议

- **按需复制单项技能**：整仓复制会让技能过多，挑场景装即可
- **Claude Code 与 Claude.ai 分开配置**：两者加载路径不同
- **查看子目录许可**：整仓 Apache-2.0，但个别技能另有许可文件

## 注意事项

- 仓库根目录无 LICENSE 文件，许可声明在 README 末尾，各技能子目录另附许可
- 无独立官网，README 顶部链接是运营方 Composio 的产品入口
- 与 Skills&MCP 分类下的 canvas-design、frontend-design、web-artifacts-builder 等单档可互相参照

## 总结

awesome-claude-skills 把「清单」和「现成技能包」合二为一，让 Claude 用户从发现到安装几乎零摩擦。它是 Claude 生态里上手门槛最低的技能资源入口之一。

---

*本文最后更新于 2027 年 1 月 2 日*
