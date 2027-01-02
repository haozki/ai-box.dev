---
category: "Agent"
title: "oh-my-pi：终端 AI 编程 Agent，开箱即用的全功能 Rust 编码工作台"
name: "oh-my-pi"
description: "全面解析 oh-my-pi 的 Rust 内核、持久运行时与 LSP 深度集成，帮助开发者获得编辑命中率高的终端编码体验。"
pubDate: 2027-01-01T18:21:42+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Agent", "CLI", "编程"]
icon: "/icons/oh-my-pi.png"
---

极简 Agent 好看但啥都得自己配，全功能 Agent 好用又常常笨重。oh-my-pi（命令 `omp`）走的是中间路线：它派生自极简的 Pi，却内置 30+ 工具开箱即用，用约 8 万行 Rust 内核换来「编辑一次命中、读取智能摘要」的效率。

## 什么是 oh-my-pi？

oh-my-pi（`omp`）是 can1357 开源的终端 AI 编程 Agent（MIT，约 31K Star），派生自极简 Agent [Pi](/project/pi/) 并内置 30+ 工具开箱即用。它提供持久 Python/Bun 运行时、LSP 深度集成、调试适配器、浏览器/桌面自动化与子 Agent 并行分解，支持 40+ 模型提供商，以约 80k 行 Rust 内核保证编辑一次命中、读取智能摘要。

### 核心优势

1. **Rust 高性能内核**：约 80k 行 Rust，编辑格式优化使 pass rate 提升约 10 倍，减少反复重试
2. **持久 Python/Bun 内核**：可在 Agent 工具之间回调闭环，适合连续执行复杂脚本
3. **LSP 每次写操作联动**：重命名 / 重构自动同步，降低改错风险
4. **子 Agent 并行分解**：大任务拆给子 Agent，在隔离 worktree 中返回结构化结果
5. **40+ 模型提供商**：不绑定单一模型厂商

### 市场定位

终端编码 Agent 光谱里：

- **极简可扩展型**：如 [Pi](/project/pi/)，默认只给四个工具，靠扩展拼装
- **开箱即用全功能型**：如 oh-my-pi，内置 30+ 工具、LSP、运行时一步到位

它和同作者的 [oh-my-claudecode](/project/oh-my-claudecode/)、[oh-my-codex](/project/oh-my-codex/) 名字相近但并非同一体系——后两者是给特定 Agent 加编排层，oh-my-pi 本身就是一个完整终端 Agent。与 [Reasonix](/project/reasonix/)、[OpenCode](/project/opencode/) 同属终端编码 Agent 赛道。

## 快速上手

### 安装

```bash
curl -fsSL https://omp.sh/install | sh
```

### 下达任务

1. 在终端执行 `omp`，按引导配置模型提供商
2. 输入任务描述，例如「修复登录接口的空指针异常」
3. Agent 读写代码、运行命令并反馈；复杂任务自动拆子 Agent 并行处理

## 使用建议

- **开启 LSP 集成**：大项目重构前确认 LSP 已就绪，重命名与引用联动更可靠
- **善用持久运行时**：连续的数据处理/脚本任务可交给持久内核，避免反复冷启动
- **大任务交给子 Agent**：让主 Agent 做分解、子 Agent 在隔离 worktree 执行，结果更整洁

## 注意事项

- 是 Mario Zechner 极简 Agent `pi` 的「开箱即用」分支，CLI 命令为 `omp`，运行于 Bun 运行时
- 内置工具多、功能全，初次上手建议先看默认配置，按需裁剪
- 涉及自动重构时仍建议在有版本管理的分支上操作，便于审阅 diff

## 总结

oh-my-pi 把「极简 Pi 的基因」和「开箱即用的全功能工具箱」结合起来，靠 Rust 内核与 LSP 联动提升编辑命中率。想要一个不折腾、装完就能干活的终端编码 Agent，它很值得试；偏爱自己拼装工作流则可看 [Pi](/project/pi/)。

---

*本文最后更新于 2027 年 1 月 1 日*
