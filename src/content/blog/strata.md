---
category: "开发部署"
title: "Strata：用显存+内存+SSD 分层加载，在消费级硬件上跑本地大模型"
name: "Strata"
description: "开源本地大模型推理引擎与桌面/终端工作台，把模型分层放到 GPU 显存、系统内存与 SSD，6 GiB 显存即可起步，提供 OpenAI/Anthropic 兼容接口。"
pubDate: 2027-01-02T01:04:00+08:00
author: "AIBOX"
draft: false
tags: ["AI", "推理引擎", "本地部署", "LLM", "开源"]
icon: "/icons/strata.png"
---

显存不够跑大模型，是本地 AI 最常见的拦路虎。Strata 的解法很直接：把模型按显存需求打包成档位，放不下的部分自动卸载到系统内存甚至 SSD，6 GiB 显存就能起步；再配上桌面应用和终端工作台，还能把 Claude Code、Codex CLI 接到本地模型上。

## 什么是 Strata？

Strata 是 Niko Veit（Niko1221）开源（MIT，约 72.6K Star，2026-09 建仓）的本地大模型推理引擎与桌面/终端工作台，面向消费级硬件。它将模型按需求打包为 Compact / Balanced / Ultra 档位，采用显存 + 内存 + SSD 分层加载——MoE 专家按需分配到 GPU 显存、系统内存或 SSD，6 GiB 显存即可起步，并支持自动双卡 Tensor Parallelism（TP=2）。模型包附带 MTP / DFlash-2 / DSpark-3 草稿模型与视觉侧车（mmproj），同时支持 GGUF 与自家模型包；提供 Windows / Linux / macOS 桌面应用与 `strata` 命令行，对外给出 OpenAI 与 Anthropic 兼容接口。

### 核心优势

1. **三层分级加载**：显存不足自动卸载到内存与 SSD，让消费级显卡也能跑大模型
2. **硬件覆盖极广**：NVIDIA RTX 20–50 系（含部分 GTX 10 / P40 / V100）、AMD RDNA 2–4 与 Strix Halo、Intel Arc、Apple Silicon
3. **桌面 + 终端双形态**：安装包即用，`strata launch` 选模型启动，`strata connect` 给出各编码工具接入说明
4. **兼容主流客户端**：OpenAI / Anthropic 接口可接 Claude Code、Codex CLI、OpenCode、Hermes Agent、OpenClaw 等
5. **配套草稿与视觉模型**：自带 drafter 加速推理、mmproj 支持多模态

### 市场定位

本地推理引擎对比：

- **Strata**：分层加载 + 桌面工作台 + 兼容 Claude/Codex，主打「消费级硬件跑大模型并接编码工具」
- **[Ollama](/project/ollama/)**：CLI 极简、模型库与 Agent 生态最广
- **[LocalAI](/project/localai/)**：多模态与广泛 drop-in API 兼容，无需 GPU 可跑

三者解决同一层问题（模型在哪跑），Strata 的差异点是显存分级卸载与自带桌面工作台；[E2B](/project/e2b/) 则是 Agent 代码执行沙箱，属另一层。

## 快速上手

### 安装

```bash
# Windows（WinGet）
winget install Niko1221.Strata
```

```bash
# Linux / macOS 终端版
curl -fsSL --connect-timeout 15 --max-time 120 \
  https://github.com/Niko1221/Strata/releases/latest/download/install.sh -o install.sh && sh install.sh
```

Windows PowerShell 终端版可用 `irm ... | iex`；桌面版安装后在界面选模型即可对话。

### 启动与接入

```bash
strata launch     # 下载并启动模型
strata connect    # 查看接入编码工具的配置说明
```

也可把客户端的 `base_url` 直接指向本地 OpenAI / Anthropic 兼容端点。

## 使用建议

- **按显存选模型档位**：先用 Compact 跑通速度，再按硬件余量升 Balanced / Ultra
- **双卡用户试 TP=2**：自动双卡张量并行能明显提升可用规模
- **借 `strata connect` 接编码工具**：把 Claude Code / Codex CLI 指向本地模型，敏感代码不出本机

## 注意事项

- 引擎 MIT 许可，但模型包与 GGUF 权重各自遵循上游许可，二者独立
- 官方模型包发布在 Hugging Face 的 `strata-engine` 组织；仓库 homepage 为空，注意 `strata.org.cn` 等第三方中文站无仓库背书
- 同名区分：最高星同名仓库是衍生分支 PolyStrata 与 Linux 文件管理器 strata，本项以 `Niko1221/Strata` 为准

## 总结

Strata 用「显存 + 内存 + SSD 分层加载」巧妙绕开了消费级硬件的显存瓶颈，再以桌面/终端双形态与 OpenAI/Anthropic 兼容接口把本地模型直接接进编码工作流。对显卡有限又想在本地跑大模型、且希望 Claude Code / Codex 用本地后端的开发者，它是非常有针对性的选择；与更极简的 [Ollama](/project/ollama/) 可按硬件与需求取舍。

---

*本文最后更新于 2027 年 1 月 2 日*
