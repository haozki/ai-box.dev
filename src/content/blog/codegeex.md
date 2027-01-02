---
category: "Agent"
title: "CodeGeeX：清华大学与智谱 AI 推出的开源多语言代码生成模型及 IDE 插件"
name: "CodeGeeX"
description: "全面解析 CodeGeeX 的多语言代码生成、跨语言翻译与 IDE 插件用法，帮助开发者免费获得日常编码辅助。"
pubDate: 2027-01-01T18:19:34+08:00
author: "AIBOX"
draft: false
tags: ["AI", "编程", "代码生成", "IDE插件"]
icon: "/icons/codegeex.png"
---

不是每个开发场景都需要一个能自主改完整仓库的 Agent，很多时候你只想要一个又快又稳的代码补全与翻译助手。CodeGeeX 出自清华大学知识工程实验室与智谱 AI，既是开源的多语言代码生成模型，也通过 VS Code、JetBrains 插件把补全、翻译、注释与问答免费送到日常编辑器里。

## 什么是 CodeGeeX？

CodeGeeX 是开源的多语言代码生成模型（Apache-2.0），支持 Python、C++、Java、JavaScript、Go 等 20 余种编程语言，提供代码补全、代码翻译、注释生成与智能问答能力。模型权重与训练代码开源，并通过 VS Code、JetBrains 等 IDE 插件免费向开发者提供日常编码辅助；插件由智谱 AI 运营。

### 核心优势

1. **20+ 语言覆盖**：主流编程语言的代码生成与补全都能胜任
2. **跨语言翻译**：可把一段代码从一种语言转写到另一种，迁移老项目时很实用
3. **模型与训练代码开源**：Apache-2.0 许可，适合研究与二次开发（模型权重需申请下载）
4. **免费 IDE 插件**：装进编辑器即可用，无需自建模型服务

### 市场定位

AI 编程辅助大致分两类：

- **补全/问答插件类**：如 CodeGeeX、[Fitten Code](/project/fitten-code/)、[GitHub Copilot](/project/github-copilot/)，嵌在 IDE 里做行级补全、注释与问答
- **自主 Agent 类**：如 [Claude Code](/project/claude-code/)、[Codex](/project/codex/)，能理解整库并自主完成多步任务

CodeGeeX 定位偏前者，且带「开源模型 + 国产团队 + 免费插件」标签，适合日常编码辅助、或想在国产模型与开源Weights基础上做定制的团队。

## 快速上手

### 安装 IDE 插件

在 VS Code 插件市场搜索「CodeGeeX」安装，JetBrains 系 IDE 可在插件市场搜索同名插件。

### 从源码搭建模型开发环境

如需研究或自部署模型：

```bash
git clone https://github.com/THUDM/CodeGeeX.git
cd CodeGeeX
pip install -e .
```

安装插件并登录（按插件引导）后，编写代码时会自动获得行级 / 函数级补全、注释生成与代码解释；选中代码可调用翻译或问答功能。

## 使用建议

- **日常补全用插件即可**：不必自己跑模型，插件已封装好服务
- **跨语言迁移先小段试**：代码翻译对复杂依赖未必一次到位，建议分函数验证
- **研究用途再拉模型**：需要微调或离线部署时再申请模型权重并搭本地环境

## 注意事项

- 模型权重需向官方申请下载，并非 clone 仓库后立即可用
- 插件由智谱 AI 运营，与开源模型仓库在服务和更新节奏上相互独立
- Apache-2.0 许可对模型与训练代码生效，商用前留意权重的具体授权条款

## 总结

CodeGeeX 把「开源多语言代码模型」和「免费 IDE 插件」结合起来，适合想要轻量、免费、国产背景的日常编码辅助，或有模型研究需求的开发者。若追求更快的补全响应，可一并看看 [Fitten Code](/project/fitten-code/)。

---

*本文最后更新于 2027 年 1 月 1 日*
