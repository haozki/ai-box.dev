---
category: "辅助工具"
title: "Codex Router：把 DeepSeek、Kimi、Claude 并入 Codex 原生模型选择器"
name: "Codex Router"
description: "给 Codex App 与 CLI 增加外部模型通道，把 DeepSeek、Kimi、GLM、Grok、Claude 等并入原生选择器，带引导安装、托盘与配置回滚。"
pubDate: 2027-01-02T01:22:00+08:00
author: "AIBOX"
draft: false
tags: ["AI", "CLI", "模型路由", "Codex"]
icon: "/icons/codex-router.png"
---

Codex 原生只认自家模型，想用它跑 DeepSeek、Kimi 或 GLM 得另找门路。Codex Router 做的就是这件事：把外部模型接进 Codex App 与 CLI 的原生选择器，装好后像切换内置模型一样直接选，还带引导式配置、托盘与安全回滚。

## 什么是 Codex Router？

Codex Router 是 duolahypercho 开源（MIT，约 3.6K Star，官网 codex-router.com）的本地模型路由工具，给 Codex App 与 Codex CLI 增加外部模型通道，把 DeepSeek、Kimi、GLM、Grok、Claude 与 GitHub Copilot 的模型并入 Codex 原生模型选择器。安装脚本提供引导式配置与托盘应用，支持 Kimi 的 OAuth / API 接入、配置安全迁移与回滚，并附带实验性的订阅型 Agent 桥接（探测并调用 anthropic、cursor、gemini 等），覆盖 macOS、Linux、Windows。

### 核心优势

1. **原生选择器无缝接入**：外部模型出现在 Codex 自带下拉里，不改变原有工作流
2. **一条命令引导安装**：`--guided --with-tray` 完成配置与托盘部署
3. **配置安全可回滚**：迁移前备份，避免覆盖既有 Codex 设置
4. **订阅型 Agent 桥接（实验性）**：把订阅制 Agent 当作模型提供方调用与对比

### 市场定位

Codex 周边模型路由对比：

- **Codex Router**：专注外部模型并入 Codex 原生选择器，轻且聚焦
- **[Codex++](/project/codex-plusplus/)**：CDP 注入式综合增强，含供应商管理与界面扩展
- **[cc-switch](/project/cc-switch/)**：多 CLI 工具的 API 配置切换，不限 Codex

只想在 Codex 里多几个模型选项，Codex Router 最轻；要界面增强与供应商全管理看 Codex++。与 [LiteLLM](/project/litellm/)、[New API](/project/new-api/) 同属模型路由层，但作用点在 Codex 客户端侧。

## 快速上手

### 安装

```bash
curl -fsSL https://raw.githubusercontent.com/duolahypercho/codex-router/main/install.sh \
  | sh -s -- --target codex --guided --with-tray
```

### 使用

安装完成后打开 Codex App 或 CLI，在原生模型选择器中即可看到新接入的 DeepSeek、Kimi、GLM 等模型；用 `./bin/model-router codex agents status` 查看桥接状态。

## 使用建议

- **走 `--guided` 引导**：首次配置按提示走最稳，别手改配置
- **留好回滚点**：配置迁移虽安全，升级 Codex 前仍建议备份 `~/.codex`
- **实验性桥接先探测**：用 `agents probe` 确认可用再实际调用

## 注意事项

- **同名易混**：`HernanJiang/CodexRouter`（Rust、仅 Windows）与 `oli799/codex-router`（多账号切换）是不同项目
- README 长达 2500+ 行，含故障排查与进阶配置，遇到问题先查
- 订阅型 Agent 桥接为实验性，稳定性与合规性需自行评估

## 总结

Codex Router 用极轻的方式把外部模型塞进了 Codex 原生选择器，让 DeepSeek、Kimi、GLM 等能直接在同一套界面里对比使用，配置可回滚也降低了折腾风险。它是 Codex 用户扩展模型选择的最简单入口；需要更全面的供应商与界面增强再看 [Codex++](/project/codex-plusplus/)。

---

*本文最后更新于 2027 年 1 月 2 日*
