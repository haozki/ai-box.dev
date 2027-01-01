---
title: "Prompt Optimizer：把粗糙提示词一键优化为精准提示词的 AI 提示词优化工具"
name: "Prompt Optimizer"
description: "把粗糙提示词一键优化为精准提示词的 AI 提示词优化工具"
pubDate: 2027-01-01
author: "AIBOX"
draft: false
tags: ["AI", "提示词", "写作", "跨平台", "多模型"]
---

## 基本信息

- **项目类型**：开源项目（提示词优化工具）
- **GitHub**：[linshenkx/prompt-optimizer](https://github.com/linshenkx/prompt-optimizer)
- **官网**：[prompt.always200.com](https://prompt.always200.com)
- **作者/组织**：linshenkx
- **GitHub Stars**：36.1K
- **许可**：AGPL-3.0

## 用途与能力

把粗糙提示词一键优化为精准提示词，从角色定义、任务拆解、输出约束到上下文注入做结构化改造。支持系统与用户提示词双模式、多轮迭代、多结果对比评估，集成 OpenAI、Gemini、DeepSeek、Grok、智谱 AI 等多家模型；纯客户端处理、直连厂商，适合打磨提示词的开发者与内容创作者。

**亮点特性**：

- 多平台覆盖：Web 应用、桌面应用、Chrome 扩展、Docker 部署并行
- 图像生成模式：文生图（T2I）、图生图（I2I）与多图生成，支持风格迁移
- 高级测试模式：上下文变量管理、多轮对话测试、Function Calling 集成
- MCP 集成：提供 `optimize-user-prompt`、`optimize-system-prompt`、`iterate-prompt` 三个工具，可接入 Claude Desktop 等 MCP 应用
- 智能收藏带版本历史、可复现示例与来源绑定，支持本地导入与 Prompt Garden 导入

## 安装与使用

**安装**：

```bash
# Docker
docker run -d -p 8081:80 --restart unless-stopped linshen/prompt-optimizer

# 本地运行（Node.js）
pnpm install && pnpm dev
```

**基础用法**：打开 Web 应用，在「模型管理」里先配置一个可用的文本模型，输入原始提示词后点优化，即可在双栏对比中查看优化前后版本；可用系统提示词模式优化角色设定，或用多结果对比模式挑出更优产出。

**使用效果**：一句模糊需求被改写为带角色、步骤、输出约束与示例的完整提示词，减少反复试探；优化结果可迭代改进、收藏复用，或通过 MCP 让 AI 应用直接调用优化能力。

## 备注

- 许可为 **AGPL-3.0**：可自由使用、修改与商用，但若把它做成面向他人的网站或服务，须公开源代码。项目早期用 MIT / ISC，后迁移至 AGPL-3.0（`LICENSE` 与所有 `package.json` 的 `license` 字段均为 `AGPL-3.0-only`）。
- 站点族：在线优化器 `prompt.always200.com`、官方网站 `always200.com`、文档 `docs.always200.com`、Prompt Garden `garden.always200.com`，另有 Chrome 网上应用店扩展。
- 与 [aishort](/blog/aishort-introduction/) 同属「提示词工具」类：AiShort 偏提示词库的整理与检索，本项偏提示词的自动优化与效果对比。
