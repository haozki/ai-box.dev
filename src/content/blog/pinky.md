---
category: "浏览器"
title: "Pinky：把真实手机接入 MCP，并给支付步骤加上审批网关"
name: "Pinky"
description: "DIYgod 开源的真机桥接工具，让 Claude Code、Codex 等 Agent 经 MCP 远程操作 iPhone/Android，支付转账等风险步骤由网关拦截待人工放行。"
pubDate: 2027-01-02T02:04:00+08:00
author: "AIBOX"
draft: false
tags: ["浏览器", "AI", "MCP", "移动端", "开源"]
icon: "/icons/pinky.png"
---

浏览器之外，手机才是很多任务的终点。Pinky 把真实的 iPhone 或 Android 接到支持 MCP 的 Agent 上，让 Claude Code、Codex 在电脑上远程点手机屏幕；更关键的是，支付、转账、删除这类高风险动作由网关拦住，Agent 自己批不了。

## 什么是 Pinky？

Pinky 是 [DIYgod/pinky](https://github.com/DIYgod/pinky)（Apache-2.0，pre-alpha）的桌面客户端 + 手机端桥接工具，把真实手机接到任意支持 MCP 的 Agent。窗口由 MyGo 在 GPU 上直接绘制，无 Electron / webview，安装包 16–22 MB；Android 13+ 时 Agent 工作在隐藏的第二块屏幕，手机主屏仍归你。**审批规则跑在 Pinky 网关里而非提示词里**，能识别 10 种语言的支付、下单、转账按钮，银行/钱包/密码管理器类 App 默认对 Agent 不可见；手机 PIN 存在 Pinky 内、Agent 永远看不到，解锁需 Touch ID / Windows Hello / 钥匙串确认。每次运行都留下文字说明、截图与带步骤标记的录屏，全部留在本机。

### 核心优势

1. **网关级审批**：风险按钮识别与拦截在网关完成，不靠提示词自觉
2. **隐私与凭证隔离**：PIN 对 Agent 不可见，敏感 App 默认隐藏，密码框禁止写入
3. **轻量原生绘制**：无 Electron/webview，安装包 16–22 MB，第二屏不打扰主屏
4. **一键接入主流 Agent**：可把自身注册进 Claude Code、Codex、Cursor、VS Code 等 MCP 配置，并附 SKILL.md

### 市场定位

「Agent 操作真实设备 UI」的执行桥对比：

- **手机真机**：Pinky，经 MCP 操作 iPhone/Android，带审批网关
- **桌面浏览器**：[browserskill](/project/browserskill/)、[kimi-webbridge](/project/kimi-webbridge/)，操作已登录网页
- **整台桌面**：[cua](/project/cua/)，覆盖原生桌面应用

想把移动端 App 纳入 Agent 自动化，Pinky 在安全审批上的设计相当扎实。

## 快速上手

### 安装

macOS 用 Homebrew，Windows 下载安装包，Linux 用 `.deb` / tar.gz（详见 releases）：

```bash
brew install --cask diygod/tap/pinky
```

### 连接手机与 Agent

打开 Pinky 选 **Add phone**：Android 开启开发者选项与 USB 调试后插线授权；iPhone 插线点信任并在隐私与安全性中打开开发者模式。随后在 **Settings › Agents** 点目标 Agent 旁的 **Connect** 一键写入 MCP 条目，或手动配置：

```json
{ "mcpServers": { "pinky": { "command": "pinkyctl", "args": ["mcp"] } } }
```

对 Agent 说「打开手机上的信息，跟 Sam 说我迟到了」，即可看到真机被实时镜像操作。

## 使用建议

- **放行前看清镜像**：遇支付按钮会挂起等你点 Allow，点一下镜像即可接管
- **利用回放审计**：结束后可逐步回看说明、截图与录屏
- **无真机可先试演示**：`pinkyctl --fake` 起两台脚本化演示手机

## 注意事项

- 状态为 pre-alpha，解锁、后台工作、录屏、Wi-Fi 配对等能力部分待人工验收（见 `docs/ACCEPTANCE.md`）
- CLI 命令名是 `pinkyctl` 而非 `pinky`（避免与系统同名程序冲突）
- 电脑端覆盖 macOS 13+ / Windows 10-11 / Linux（GTK 3）；手机端 Android 10-17 与 iOS 16+
- 无独立官网，README 只指向 releases 与 Discord

## 总结

Pinky 把「Agent 操作手机」这件事的安全边界做进了网关和系统设计里：审批不靠提示词、PIN 不进 Agent、全程可回放。虽然仍是 pre-alpha，但它为移动端自动化提供了一个兼顾能力与可控性的范本。

---

*本文最后更新于 2027 年 1 月 2 日*
