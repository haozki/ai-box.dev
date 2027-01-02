---
category: "辅助工具"
title: "cc-switch：桌面一键切换 Claude Code 等 AI 编程工具的 API 与 MCP 配置"
name: "cc-switch"
description: "Tauri 2 + Rust 构建的跨平台桌面应用，统一管理 Claude Code、Codex、Gemini CLI、OpenClaw 的供应商、MCP 与 Skills，系统托盘快切。"
pubDate: 2027-01-02T01:16:00+08:00
author: "AIBOX"
draft: false
tags: ["AI", "工具管理", "配置", "桌面应用"]
icon: "/icons/cc-switch.png"
---

给 Claude Code 换一个 API 供应商，往往要翻配置文件改 base_url、密钥和模型名；用多个工具时更是改到手酸。cc-switch 把这些配置收进一个桌面应用，添加好 provider，点一下就切换，还能顺手管 MCP 与 Skills，系统托盘里就能完成日常切换。

## 什么是 cc-switch？

cc-switch 是 farion1231 / 社区开源的跨平台桌面应用（MIT，官网 ccswitch.io，Tauri 2 + Rust 构建），统一管理 Claude Code、Codex、Gemini CLI、OpenClaw 等 AI 编程工具的 API 配置、MCP 服务器与 Skills。它解决多工具、多供应商之间手动改配置文件的痛点，支持系统托盘快速切换与配置同步，无需再手工编辑各工具的 JSON 配置。

### 核心优势

1. **多工具配置一处管**：Claude Code、Codex、Gemini CLI、OpenClaw 的供应商集中维护
2. **一键切换 + 托盘快切**：添加 provider 后点选即生效，日常切换不必开主窗口
3. **MCP 与 Skills 一键装**：服务器与技能的安装、启停一并管理
4. **Tauri 2 轻量桌面**：Rust 内核、体积小，跨平台体验顺畅

### 市场定位

AI 编程工具配置管理对比：

- **cc-switch**：桌面 GUI，聚焦 Claude Code 等主流编码 CLI 的配置切换，简单直观
- **[cc-switch-cli](/project/cc-switch-cli/)**：其 CLI 衍生版，TUI / 脚本化，适合终端党，WebDAV 兼容
- **[AI Toolbox](/project/ai-toolbox/)**：覆盖 7 类助手 + 内置代理网关与用量统计，功能更综合

只求图形界面快速切换供应商，cc-switch 最省心；要命令行或代理网关则看上面两者。

## 快速上手

### 安装

```bash
# macOS
brew tap farion1231/ccswitch
brew install --cask cc-switch
```

Windows / Linux 从项目 Releases 下载安装包。

### 使用

打开 cc-switch，添加 provider（填 API 地址、密钥与模型），再切换至目标工具，对应工具即自动使用新配置；日常用系统托盘快速切。

## 使用建议

- **给 provider 起清晰名字**：按用途或供应商命名，切换时一眼分辨
- **备份配置**：provider 信息积累多了价值不低，留意应用内的同步/导出能力
- **与 CLI 版混用时开 WebDAV**：桌面版和 [cc-switch-cli](/project/cc-switch-cli/) 可通过 WebDAV 共享配置

## 注意事项

- MIT 开源、Tauri 2 + Rust 构建，无独立商业后端
- 切换会改写目标工具配置，升级编码工具后留意配置格式是否变化
- 与 cc-switch-cli 是不同仓库的衍生关系，配置兼容但非同一程序

## 总结

cc-switch 把「多 AI 编程工具换供应商」从手改 JSON 变成了托盘点一下的事，界面清爽、上手门槛低。它是 Claude Code 等 CLI 多供应商用户的轻量首选；需要命令行自动化看 [cc-switch-cli](/project/cc-switch-cli/)，需要跨多助手与代理网关看 [AI Toolbox](/project/ai-toolbox/)。

---

*本文最后更新于 2027 年 1 月 2 日*
