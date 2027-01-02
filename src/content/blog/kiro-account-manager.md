---
category: "辅助工具"
title: "Kiro Account Manager：管理 Kiro IDE 多账号、配额与 Token 刷新"
name: "Kiro Account Manager"
description: "Kiro IDE 多账号管理桌面工具，账号级机器码隔离、一键切号、配额监控与 Token 自动刷新，内置兼容 Anthropic/OpenAI 的网关。"
pubDate: 2027-01-02T01:27:00+08:00
author: "AIBOX"
draft: false
tags: ["AI", "桌面应用", "账号管理", "Kiro"]
icon: "/icons/kiro-account-manager.png"
---

用 Kiro IDE 又是多账号、又要盯着配额和 Token 过期，切一次号还得处理机器码关联，相当费神。Kiro Account Manager 把这些做成卡片式管理：导入账号、看配额与封禁状态、一键切换并写入该账号专属机器码，还带 Token 自动刷新与内置兼容网关。

## 什么是 Kiro Account Manager？

Kiro Account Manager 是 hj01857655 开源（CC BY-NC-SA 4.0，禁止商业使用，约 2.0K Star）的 Kiro IDE（AWS 的 AI 编程 IDE）多账号管理桌面应用。它支持从 Kiro IDE 或 kiro-cli 导入账号，卡片/列表查看配额与封禁状态，一键切号并写入账号级独立 `machineId`；提供 Token 自动刷新、余额不足自动换号、配额恢复自动启用，并内置兼容 Anthropic `/v1/messages` 与 OpenAI 接口的 Kiro API Gateway（多账号负载均衡，可一键生成 Claude Code / Codex 接入配置）。还支持一站式同步 Kiro 的 MCP、Steering、Hooks、Skills、Custom Agents 等本地配置，跨平台三语（简中/英/俄）。

### 核心优势

1. **账号级机器码隔离**：每账号独立随机 `machineId` 持久化，切号写入自己的机器码
2. **自动化调度**：Token 后台自动刷新、余额不足换号、配额恢复启用、封禁自动停用
3. **内置兼容网关**：多账号负载均衡，把 Kiro 额度转成 Anthropic/OpenAI 兼容接口
4. **配置一站式同步**：MCP、Steering、Hooks、Skills、Custom Agents、Powers 随账号管理
5. **跨平台三语**：Windows / macOS / Linux 全平台安装包界面支持三语

### 市场定位

多账号/配置切换工具对比：

- **Kiro Account Manager**：面向 Kiro IDE 的账号、配额与机器码管理，带兼容网关
- **[cc-switch](/project/cc-switch/)**：面向 Claude Code、Codex 等 CLI 的 API 与 MCP 配置切换
- **[AI Toolbox](/project/ai-toolbox/)**：多助手配置统管与代理网关

对象是 Kiro IDE 账号层时选它；多 CLI 的 API 配置则看 cc-switch 系列。

## 快速上手

### 安装

从 GitHub Releases 下载对应平台安装包：Windows 双击 `.msi`（按当前用户安装、不需管理员权限）或解压便携 zip；macOS 拖 dmg 入 Applications；Linux 用 AppImage / `dpkg -i` / `rpm -i`。源码编译需 Node.js 20+、Rust 与系统 WebView 依赖（`bun install && bun run tauri build`）。

### 使用

先在本机安装并登录 Kiro IDE，打开应用后在「账号管理」页从 Kiro IDE / kiro-cli 导入账号，点账号卡片电源图标即切换；配额、Token 过期倒计时与封禁状态在卡片上一目了然。

## 使用建议

- **先用导入而非在线登录**：从已登录的 Kiro 导入最省事，机器码也会独立生成
- **配好阈值再开自动换号**：明确余额阈值，避免频繁误切
- **数据位置知悉**：账号与设置存于 `%APPDATA%\.kiro-account-manager`，随账号而非安装目录

## 注意事项

- **许可与合规**：CC BY-NC-SA 4.0 明示禁止商业使用，非 OSI 开源许可；机器码重置、自动换号与把订阅额度转成第三方接口**与 Kiro/AWS 服务条款存在冲突风险**，使用前请自行评估
- **同名不同项目**：`chaogei/Kiro-account-manager`（Electron、AGPL-3.0）是独立撞名项目，技术栈与许可均不同
- 默认分支 `public`，安装包以 Releases 为准

## 总结

Kiro Account Manager 在 Kiro IDE 多账号管理上做得相当细致：机器码隔离、配额监控、Token 自动刷新与内置网关一应俱全。但需特别注意其非商业许可与服务条款冲突风险，建议仅在合规允许的个人场景评估使用；多 CLI 配置切换可参考 [cc-switch](/project/cc-switch/)。

---

*本文最后更新于 2027 年 1 月 2 日*
