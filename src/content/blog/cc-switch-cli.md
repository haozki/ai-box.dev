---
category: "辅助工具"
title: "cc-switch-cli：用 TUI 或脚本切换多个 AI 编程工具的供应商配置"
name: "cc-switch-cli"
description: "cc-switch 的命令行衍生版，Rust 编写，用交互式 TUI 或可脚本化命令统一管理 Claude Code、Codex、Gemini 等的 API 与 MCP 配置，支持 WebDAV 同步。"
pubDate: 2027-01-02T01:15:00+08:00
author: "AIBOX"
draft: false
tags: ["AI", "CLI", "工具管理", "配置"]
icon: "/icons/cc-switch-cli.png"
---

习惯待在终端里、不想为了换个 API 供应商打开桌面窗口？cc-switch-cli 是 cc-switch 的命令行版，用 Rust 写成，提供交互式 TUI 和可脚本化的子命令，一键切换 Claude Code、Codex、Gemini、OpenCode 等工具的 API 与 MCP 配置，还能经 WebDAV 在多设备间同步。

## 什么是 cc-switch-cli？

cc-switch-cli 是 SaladDay 开源（MIT，约 5.3K Star，2025-11 建仓）的命令行 AI 编程工具配置管理器，是 `farion1231/cc-switch`（见 [cc-switch](/project/cc-switch/)）的 CLI 衍生版，二者 WebDAV 同步兼容。它用交互式 TUI 或可脚本化 CLI 统一管理 Claude Code、Codex、Gemini、OpenCode、Hermes、OpenClaw、Pi 等工具的供应商配置，一键切换 API 与 MCP，跨平台（Windows / macOS / Linux），Rust 编写。

### 核心优势

1. **TUI + 脚本双形态**：交互模式下手选切换，也能用子命令接进自动化脚本
2. **覆盖主流编码 CLI**：Claude Code、Codex、Gemini、OpenCode、OpenClaw 等一处管理
3. **WebDAV 同步**：多设备共享同一套配置，且与上游桌面版 cc-switch 兼容
4. **Rust 单二进制**：轻快、跨平台，无运行时负担

### 市场定位

AI 编程工具配置切换对比：

- **cc-switch-cli**：终端 TUI + 脚本，适合命令行重度用户与自动化
- **[cc-switch](/project/cc-switch/)**：桌面 GUI + 系统托盘，适合喜欢图形界面的用户
- **[AI Toolbox](/project/ai-toolbox/)**：覆盖更多助手并内置代理网关，功能更综合但更重

只管配置切换，CLI 党选 cc-switch-cli、GUI 党选 cc-switch；要代理网关与用量统计再看 AI Toolbox。

## 快速上手

### 安装

```bash
# Homebrew
brew install cc-switch-cli

# 或官方一键脚本
curl -fsSL https://github.com/SaladDay/cc-switch-cli/releases/latest/download/install.sh | bash
```

### 使用

终端运行 `cc-switch` 进入交互式 TUI，选目标工具与供应商完成切换；也可用子命令脚本化，如 `cc-switch config webdav download` 拉取同步配置。

## 使用建议

- **别装 npm 同名包**：npm 上的 `cc-switch-cli` 是另一项目，请用 Homebrew 或官方脚本
- **配好 WebDAV 再多端用**：一台改完其他设备一键同步，省去重复配置
- **脚本里用子命令**：CI 或环境初始化时用命令行切换，比 TUI 更适合自动化

## 注意事项

- 与桌面版 [cc-switch](/project/cc-switch/) 是**不同仓库**（CLI 衍生版），靠 WebDAV 配置格式兼容而非共用代码
- 切换会改写目标工具配置文件，重要配置先备份
- 支持平台广，但各工具配置路径随其版本可能变化，遇到异常看项目说明

## 总结

cc-switch-cli 把「多 AI 编程工具供应商切换」搬进了终端，TUI 顺手、子命令可自动化，还能与桌面版 cc-switch 通过 WebDAV 互通。对不离开命令行的开发者，它比图形界面更高效；需要内置代理网关则可评估 [AI Toolbox](/project/ai-toolbox/)。

---

*本文最后更新于 2027 年 1 月 2 日*
