---
category: "辅助工具"
title: "TokenEconomizer：不改模型，从历史会话学习替 Coding Agent 省钱"
name: "TokenEconomizer"
description: "微软研究院出品的黑盒成本控制器，读取同一仓库历史会话注入已验证事实、剪掉闲置工具、卡住时提醒换思路，平均降本 18–31%。"
pubDate: 2027-01-02T01:44:00+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Agent", "Token", "Claude-Code", "Codex"]
icon: "/icons/tokeneconomizer.png"
---

省 token 的常见做法是换便宜模型或换渠道，但可能影响代码质量。微软研究院的 TokenEconomizer 走了另一条路：不换模型、不改 Agent 代码，只从同一仓库的历史会话里学，把反复解释的仓库事实记住、把长期不用的工具从上下文剪掉、卡住时提醒换思路，论文实测平均降本 18%–31%。

## 什么是 TokenEconomizer？

TokenEconomizer 是 Microsoft Research（与 UC Berkeley、Microsoft Security 合作）开源（MIT，约 8.2K Star，官网 tokeneconomizer.github.io，论文 arXiv:2610.22732）的 Coding Agent 黑盒成本控制器。它不换模型、不改 Agent 代码，靠读取同一仓库历史会话在后续会话削减重复开销：会话开头注入经三会话交叉验证的仓库事实（micro-skills，矛盾证据即退役）、剪掉长期闲置的工具定义（保留核心命令与文件读写、可一键恢复）、卡住时由裁判模型（置信度 ≥0.7、每轮最多一次、从不自行结束任务）给一次换思路提醒。插件不持有任何 API Key，学到的东西只存本机 `~/.tokeneconomizer`，三条机制全可逆。

### 核心优势

1. **不动模型只动上下文**：换模型/换渠道之外的第三条降本路径，不牺牲模型能力
2. **证据驱动的事实注入**：micro-skills 要三会话交叉确认，矛盾即退役，减少幻觉
3. **可逆与克制**：工具剪枝可一键恢复，loop guard 只在有把握时轻提醒
4. **论文实证**：6 仓库 277 个 SWE-Bench 任务，平均降 18.4%–30.9%，Pass@1 在 4/5 组上升

### 市场定位

Agent 降本方案对比：

- **TokenEconomizer**：黑盒上下文/工具优化，不改模型，适合长期反复用少数仓库
- **[OmniRoute](/project/omniroute/)**、**[magpie](/project/magpie/)**：靠换模型/渠道或压缩管线降本
- **[Hindsight](/project/hindsight/)**、**[Memmy](/project/memmy/)**：长期记忆层，目标偏「记住」而非「省 token」

想在不动模型的前提下省重复开销，TokenEconomizer 的切入点很独特。

## 快速上手

### 安装（Claude Code 示例）

```bash
git clone https://github.com/microsoft/TokenEconomizer.git
claude plugin marketplace add "$PWD/TokenEconomizer"
claude plugin install tokeneconomizer@tokeneconomizer
```

Codex / Copilot CLI 把中间两行换成对应 `plugin` 命令；Pi 用 `pi install git:github.com/microsoft/TokenEconomizer`。需 Python 3.10+ 与已登录宿主 Agent，克隆目录需保留。

### 使用

在目标仓库启动 `claude` 并信任目录，执行 `/tokeneconomizer:status` 启动脚本；每台机器装完跑一次 `/tokeneconomizer:toolprune refresh-catalog`，之后照常用即可，`status` 可查看学到的事实、剪掉的工具与累计省下的成本。

## 使用建议

- **同一仓库反复用才划算**：论文中六个仓库都要到第六个任务后才净省钱，前几次反而更贵
- **三项全开需手动配置**：micro-skills 默认关闭，工具剪枝与 loop guard 默认开启
- **升级宿主后刷新目录**：Claude Code / Copilot 升级后重跑 `toolprune refresh-catalog`

## 注意事项

- 许可是 **MIT**（网上误传 Apache-2.0，以仓库为准）
- 交互式使用尚未验证，安全审计类基准只省 6%–20%
- 插件自身模型调用走宿主 Agent 登录与套餐，其开销计入报告

## 总结

TokenEconomizer 用「从历史会话学仓库事实 + 剪闲置工具 + 轻量防卡住」实现了不换模型的黑盒降本，论文数据扎实且机制可逆。它最适合长期在少数仓库反复用 Claude Code / Codex 的团队；偶尔换项目或交互式探索的场景收益有限。要按渠道/压缩降本可看 [OmniRoute](/project/omniroute/)。

---

*本文最后更新于 2027 年 1 月 2 日*
