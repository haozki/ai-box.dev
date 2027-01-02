---
category: "开发部署"
title: "Motty：把终端、SFTP、远程桌面与 AI 助手合一的原生 SSH 客户端"
name: "Motty"
description: "Go 编写的原生桌面 SSH 客户端，无 Electron，集成终端、SFTP、端口转发与 VNC/RDP，内置可读终端、带审批门控的 AI 助手与 MCP 接口。"
pubDate: 2027-01-02T00:51:00+08:00
author: "AIBOX"
draft: false
tags: ["AI", "MCP", "SSH", "SFTP", "远程桌面", "开源"]
icon: "/icons/motty.png"
---

运维和开发常用 SSH 客户端，但把终端、传文件、端口转发、远程桌面和 AI 助手塞进同一个原生窗口的并不多。Motty 用 Go 和自研 UI 框架直接绘制界面，没有 Electron 和 JS 层，轻快之余还内置了一个「看得见当前终端」的 AI 助手，并对外暴露 MCP 接口。

## 什么是 Motty？

Motty 是 t8y2 开源（Apache-2.0，约 2.4K Star，官网 motty.page，2026-10 建仓）的原生桌面 SSH 客户端，把终端、SFTP 文件面板、端口转发与 VNC/RDP 远程桌面收进同一窗口，并内置可读当前终端的 AI 助手。它支持跳板链、Mosh 会话与 SOCKS5/HTTP 代理，可从 OpenSSH config、PuTTY、MobaXterm 等十余种客户端导入主机；基于 Go 与自研 Viva 框架经 Metal/Direct3D/Vulkan 直接绘制，无 Electron、无内嵌浏览器、无 JS 层。

### 核心优势

1. **原生自绘、轻快**：无 webview 与 JS，空闲窗口不重绘，资源占用低
2. **All-in-one 远程工作区**：终端、SFTP、隧道转发、VNC/RDP 同窗口协同
3. **内置 AI 助手（Ask / Agent 两档）**：Agent 可在当前终端执行命令，带风险分级与审批门控；送入模型前先脱敏密钥、URL 凭据与常见 Token
4. **对外 MCP 接口**：窗口版限 loopback + bearer token，`motty mcp-serve` 走 stdio，提供 `terminal_start/poll/stop` 后台作业接口，长命令不阻塞对话
5. **安全与同步**：密码/私钥口令存 AES-256-GCM 保险库 + 系统密钥库，主机密钥先校验；支持 `.mottybak` 加密备份与 WebDAV/S3/Gist/Gitee 记录级同步

### 市场定位

SSH / 远程终端客户端对比：

- **Motty**：原生自绘 + 内置 AI 助手 + MCP 接口，面向同时管多台服务器的开发/运维
- **FinalShell / Xshell / MobaXterm / Termius**：成熟远程工具，但无内建 AI/MCP 或依赖 webview
- **纯终端 + 独立 AI 工具**：灵活但要在多应用间来回切换

想要「一个窗口管服务器，还能让 AI 在受控终端里帮忙」，Motty 的集成度很突出。

## 快速上手

### 安装

```bash
# macOS
brew install --cask t8y2/tap/motty
```

```powershell
# Windows（Scoop，便携版）
scoop bucket add t8y2 https://github.com/t8y2/scoop-bucket
scoop install t8y2/motty
```

Linux 可下载 `.deb` / `.tar.gz`；也可从 releases 页取安装包。

### 连接主机

打开 Hosts → New host，填名称、地址与账号，认证选 ssh-agent、私钥或密码；连接后比对主机密钥指纹并信任，即进入登录 shell。右侧挂 SFTP 面板拖拽传文件，切到转发页加隧道，需要图形界面时再开 VNC/RDP。命令面板（macOS `Command+Shift+P` / 其他 `Control+Shift+P`）可调出全部操作。

## 使用建议

- **先校验主机密钥再输凭据**：默认行为就是先校验，别为省事跳过
- **Agent 审批门控别关**：它是安全控制而非沙箱，官方明确提醒不要把 Agent 指向「执行错命令后果严重」的主机
- **多机同步用记录级同步**：靠混合逻辑时钟与 90 天墓碑收敛，比手工拷配置稳

## 注意事项

- 无遥测，更新检查默认关闭；AUR 与 AppImage 暂未提供
- VNC/RDP 的能力边界见仓库 `docs/remote-desktop.md`，官方自陈「诚实说明限制」，别按全能客户端预期
- 隧道规则默认只绑 loopback 并随 SSH 标签页停止，跳板链逐跳独立校验

## 总结

Motty 用原生自绘 UI 换来了轻快手感，又用「内置 AI 助手 + 对外 MCP + 全协议远程桌面板」把 SSH 客户端带进了 Agent 时代。对经常同时管理多台服务器、又希望让 AI 在可审批边界内协助运维的开发者，它是很有新意且注重安全细节的选择。

---

*本文最后更新于 2027 年 1 月 2 日*
