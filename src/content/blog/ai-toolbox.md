---
category: "辅助工具"
title: "AI Toolbox：一个桌面界面统管 7 类 AI 编程助手的配置与网关"
name: "AI Toolbox"
description: "跨平台桌面应用，集中管理 OpenCode、Claude Code、Codex 等助手的供应商、Prompt、MCP 与 Skills，内置本机代理网关与配置同步。"
pubDate: 2027-01-02T01:11:00+08:00
author: "AIBOX"
draft: false
tags: ["AI", "桌面应用", "MCP", "Skills", "配置管理"]
icon: "/icons/ai-toolbox.png"
---

同时用 Claude Code、Codex、Gemini CLI、OpenClaw 等多个编码助手，最烦的就是每个工具一套配置文件、换个供应商要挨个改 JSON。AI Toolbox 用一套桌面界面把它们收拢起来，还内置本机代理网关做协议转换与故障切换，系统托盘一点就能切供应商、模型和 Skills。

## 什么是 AI Toolbox？

AI Toolbox 是 coulsontl 开源（MIT，约 1.7K Star）的跨平台桌面应用，面向同时使用多个 AI 编程助手的开发者。它集中管理 OpenCode、Oh My OpenAgent、Claude Code、Codex、Gemini CLI、OpenClaw、Pi 等 7 类助手的供应商与模型配置、全局 Prompt、插件与会话；内置本机代理网关做协议转换、故障切换、请求日志、用量统计与模型价格管理，并提供 MCP 服务器集中管理、Skills 中央仓库、WSL/SSH 配置同步、系统托盘快切及多种加密备份。

### 核心优势

1. **7 类助手一处统管**：供应商、模型、全局 Prompt、插件与会话不再分散在各处配置文件
2. **本机代理网关**：接管 Claude Code / Codex / Gemini CLI，支持协议转换、故障切换与用量/价格统计
3. **MCP + Skills 集中管理**：导入导出、分组同步，从 Git 仓库或本地目录安装 Skills 并按工具启停
4. **同步与备份**：WSL / SSH 推送配置，支持本地、WebDAV、GitHub/Gitee 私有仓库加密备份
5. **托盘快切**：不动主窗口即可切换当前生效的供应商、模型、Prompt、MCP 与 Skills

### 市场定位

AI 编程助手配置管理对比：

- **AI Toolbox**：覆盖 7 类助手 + 内置代理网关 + MCP/Skills 管理，功能最综合
- **[cc-switch](/project/cc-switch/)**：桌面应用，聚焦 Claude Code 单一生态，无代理网关
- **[cc-switch-cli](/project/cc-switch-cli/)**：cc-switch 的命令行/TUI 版，适合脚本与无 GUI 环境

要跨多助手统管并需要代理网关，AI Toolbox 更全面；只管 Claude Code 且喜欢轻量可看 cc-switch 系列。

## 快速上手

### 安装

```bash
# macOS
brew tap coulsontl/ai-toolbox https://github.com/coulsontl/ai-toolbox
brew install --cask coulsontl/ai-toolbox/ai-toolbox

# Windows
scoop bucket add ai-toolbox https://github.com/coulsontl/ai-toolbox
scoop install ai-toolbox/ai-toolbox
```

### 使用

打开应用后在模块页选目标助手，可视化增删供应商与模型、编辑全局 Prompt 与插件；日常切换直接用系统托盘即可，无需改 JSON。

## 使用建议

- **先接管一两个常用助手**：确认代理网关工作正常，再逐步迁入其他工具
- **用加密备份防丢配置**：供应商与 Skills 配置积累久了很值钱，绑定 WebDAV 或私有仓库
- **善用用量与价格统计**：网关的统计能帮你及时发现异常调用与成本飙升

## 注意事项

- 无独立官网，安装入口为 GitHub Releases 与 Homebrew / Scoop；仓库 description 极简，完整能力看中文 README
- **同名消歧**：微软 `responsible-ai-toolbox`、C++ 强化学习 `AI-Toolbox` 等均与本项无关
- 支持 Windows / macOS / Linux，界面含中英文

## 总结

AI Toolbox 把「多 AI 编程助手配置混乱」这个现实痛点一次性理顺：统管 7 类工具、内置代理网关、兼顾 MCP/Skills 与多端同步。对同时维护多个编码 Agent 的开发者，它比逐个改配置文件省心太多；单一生态轻量需求则可看 [cc-switch](/project/cc-switch/)。

---

*本文最后更新于 2027 年 1 月 2 日*
