---
category: "辅助工具"
title: "workbuddy-switch：WorkBuddy 与 CodeBuddy 多账号切换与用量监控"
name: "workbuddy-switch"
description: "Tauri 多账号管理桌面应用，覆盖 WorkBuddy/CodeBuddy IDE/CLI/插件，共享账号库、监控积分到期与 Token 用量、支持会话跨账号复制。"
pubDate: 2027-01-02T01:46:00+08:00
author: "AIBOX"
draft: false
tags: ["Tauri", "账号管理", "桌面应用", "Rust"]
icon: "/icons/workbuddy-switch.png"
---

WorkBuddy、CodeBuddy IDE、CodeBuddy CLI 和编辑器插件各用一套登录态，多账号来回切很麻烦，积分什么时候到期也不好盯。workbuddy-switch 用 Tauri 做了一个统一账号库，四端共享登录态、一键切换，还把积分到期监控、Token 统计和会话跨账号复制都收了进来。

## 什么是 workbuddy-switch？

workbuddy-switch 是 changexbc 开源（MIT，约 1.2K Star，Rust + Tauri）的多账号管理桌面应用，面向 WorkBuddy 与 CodeBuddy 生态。WorkBuddy、CodeBuddy IDE、CodeBuddy CLI 以及 VS Code / JetBrains 里的 CodeBuddy 插件都能在同一套账号库中切换登录态，国内版与国际版均支持；围绕多账号还整合了积分到期查询与高亮排序、积分与 Token 统计（趋势、热力图、项目与模型 Top10）、会话跨账号复制与关联、积分最紧迫账号自动设为 CLI 启动账号，以及显示 Codex / WorkBuddy / CodeBuddy 会话状态的 Agent Companion 悬浮栏。

### 核心优势

1. **四端共享账号库**：WorkBuddy / CodeBuddy IDE / CLI / 编辑器插件一处切，即时生效免重启
2. **用量与到期监控**：积分到期高亮、Token 趋势/热力图/项目与模型 Top10 一目了然
3. **会话跨账号复制**：把当前账号会话复制给目标账号，源数据不受影响
4. **悬浮栏状态聚合**：Agent Companion 集中显示多端会话状态
5. **国内/国际版都支持**：覆盖两种版本生态

### 市场定位

账号配置切换工具对比：

- **workbuddy-switch**：面向 WorkBuddy / CodeBuddy 全家桶的账号与用量管理
- **[WorkDaddy](/project/workdaddy/)**：同为 WorkBuddy 桌面增强，侧重 CDP 注入、自动签到与会话续接
- **[cc-switch](/project/cc-switch/)**：面向 Claude Code、Codex 等 CLI 的 API/MCP 配置切换

管 WorkBuddy/CodeBuddy 账号选它；要自动签到与免打扰长任务可看 [WorkDaddy](/project/workdaddy/)；其他 CLI 看 cc-switch。

## 快速上手

### 安装

从 GitHub Releases 下载对应平台安装包（Windows setup.exe、macOS dmg、Linux deb/AppImage）；另有 npm / webui 版可在浏览器使用。

### 使用

安装后扫码登录各账号，即可一键切换，登录态即时生效无需重启 CLI。macOS 首次启动若提示无法验证开发者，按住 Control 点击选「打开」。

## 使用建议

- **按到期时间排序管理**：把快过期的积分账号排前，优先使用
- **跨账号复制前确认源会话**：复制不影响源账号，但目标账号会产生副本
- **搭配悬浮栏盯长任务**：Agent Companion 集中看多端状态

## 注意事项

- 无官网，仓库提供 GitHub Pages 只读在线演示（数据虚构、业务操作已禁用）
- 涉及多账号本地登录态存储，注意设备与账号安全
- 与 [WorkDaddy](/project/workdaddy/) 机制不同（本项 Tauri 管理、后者 CDP 注入），可按需组合

## 总结

workbuddy-switch 把 WorkBuddy / CodeBuddy 全家桶的多账号切换、积分到期与 Token 用量监控、会话跨账号复制整合成一个 Tauri 桌面应用，省去逐端登录与手盯账单的麻烦。它是 WorkBuddy/CodeBuddy 重度多账号用户的顺手助手；要自动签到与无人值守长任务再看 [WorkDaddy](/project/workdaddy/)。

---

*本文最后更新于 2027 年 1 月 2 日*
