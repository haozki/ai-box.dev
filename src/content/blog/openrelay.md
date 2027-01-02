---
category: "辅助工具"
title: "OpenRelay：聚合本机与直连免费额度，一键接入各类编码工具"
name: "OpenRelay"
description: "本地 AI 配额聚合网关，自动发现 Claude Desktop、Kiro、Cursor、Copilot 等来源，用本地端点统一兼容 Anthropic/OpenAI 协议并自动故障转移。"
pubDate: 2027-01-02T01:37:00+08:00
author: "AIBOX"
draft: false
tags: ["AI", "模型路由", "网关", "CLI", "IDE"]
icon: "/icons/openrelay.png"
---

电脑上装了一堆 AI 应用和免费额度，却各自为政、换工具就要重配？OpenRelay 把本机已装应用与直连 API 的配额聚合成一个本地端点（`http://localhost:18765`），同时兼容 Anthropic 与 OpenAI 两套协议，让 Claude Code、Aider、Cursor、Windsurf 等随意取用，额度耗尽自动切下一个。

## 什么是 OpenRelay？

OpenRelay 是 romgX 开源（MIT，Pro 功能另附商业授权，约 2.3K Star）的本地 AI 配额聚合与模型路由网关。它自动发现 Claude Desktop、Kiro、Windsurf、Cursor、VS Code Copilot、OpenCode 等本机来源，加上 34 个直连 API / 本地端点（Groq、Cerebras、SambaNova、Gemini、OpenRouter、DeepSeek、Ollama 等），合计 45 个 Provider，经本地端点统一兼容 Anthropic 与 OpenAI 协议；支持自定义模型组把多个 Provider 合并并在额度耗尽时自动故障转移，凭据留在本机 `~/.openrelay/`、请求直连 Provider、默认不记录提示词。

### 核心优势

1. **45 个 Provider 聚合**：13 个本地/CLI/IDE 来源 + 34 个直连 API，覆盖面广
2. **IDE 代理接入**：Cursor/Windsurf 走 ConnectRPC，Copilot 走 Ollama BYOK 桥接，Antigravity 走 Gemini REST 代理
3. **模型组自动转移**：多个 Provider 合并为虚拟模型，额度耗尽自动切下一个
4. **按 Provider 路由**：端点路径即选择器（如 `/kiro` 用 Kiro 额度驱动 Anthropic 协议工具）
5. **隐私与零依赖**：单可执行文件免 Node 环境，凭据留本机、请求不经过官方服务器

### 市场定位

本地配额聚合对比：

- **OpenRelay**：含 IDE 代理、45 Provider、覆盖面最广，单文件免运行时
- **[OmniRoute](/project/omniroute/)**：自托管重网关，带压缩管线与桌面端，token 优化突出
- **[magpie](/project/magpie/)**：菜单栏轻管理，配额自动切换
- **[Codex Router](/project/codex-router/)**：专服务 Codex

想把本机零散免费额度串成一条链、连 IDE 一起接管，OpenRelay 很贴合；要压缩省 token 可看 [OmniRoute](/project/omniroute/)。

## 快速上手

### 安装

直接下载对应平台可执行文件运行，无需 npm install：Windows 双击 exe；macOS `chmod +x` 并 `xattr -d com.apple.quarantine` 后运行；Linux 同理。

### 使用

启动后浏览器打开 `http://localhost:18765`，在 Web 面板（中英双语）Work 标签为 Claude Code 等工具选 Provider 并开开关，或设置环境变量：

```bash
export ANTHROPIC_BASE_URL=http://localhost:18765
export ANTHROPIC_API_KEY=unused
```

## 使用建议

- **先配模型组再接工具**：把同类 Provider 成组，故障转移才顺滑
- **利用路径路由**：不同工具直接指向 `/kiro`、`/groq` 等路径，互不干扰
- **留意上游额度变化**：免费额度由各 Provider 控制，可能随时调整

## 注意事项

- 无独立官网，`openrelay.cc` 是官方**社区论坛**而非产品主站
- **Open Core 许可**：框架 MIT，Pro 功能（模型组合、更高请求上限）商业授权
- **同名易混**：`starnose-dev/OpenRelay`、`slaveOftime/open-relay` 为无关项目
- 把本地订阅/应用额度转给第三方工具可能涉及服务条款，自行评估合规

## 总结

OpenRelay 用「本地端点 + 45 Provider + IDE 代理 + 模型组故障转移」把分散的免费额度整合成统一入口，单文件免运行时也很省心。它是同时用多个编码工具与 IDE、想榨干现有额度的实用选择；与更重的 [OmniRoute](/project/omniroute/)、更轻的 [magpie](/project/magpie/) 按需求取舍即可。

---

*本文最后更新于 2027 年 1 月 2 日*
