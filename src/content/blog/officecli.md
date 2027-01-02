---
category: "办公"
title: "OfficeCLI：不装 Office，用一条命令读写 Word、Excel、PowerPoint"
name: "OfficeCLI"
description: "面向 AI 智能体的 Office 命令行套件，单一二进制读写、编辑与自动化 Word/Excel/PPT，免装 Office 与运行时，支持 JSON 输出、HTML/PNG 渲染预览与 MCP 注册。"
pubDate: 2027-01-02T00:22:00+08:00
author: "AIBOX"
draft: false
tags: ["办公", "CLI", "Office", "AI Agent", "开源"]
icon: "/icons/officecli.png"
---

让 Agent 处理一份 Word 或 Excel，传统做法得先装上 Office 或解析一堆运行时库。OfficeCLI 把它收敛成一个单文件二进制：不依赖 Microsoft Office、WPS 或任何运行时，直接读、改、自动化 `.docx`、`.xlsx`、`.pptx`——还顺手把排版渲染成图片给多模态模型「看」。

## 什么是 OfficeCLI？

OfficeCLI 是 iOfficeAI 开源的面向 AI 智能体的 Office 命令行套件（约 31.5K Star，Apache-2.0，最新 v1.0.153）。它以单一二进制读取、编辑并自动化 Word、Excel 与 PowerPoint，无需安装 Microsoft Office、WPS 或运行时依赖：支持创建文档、读取文本/样式/公式、分析格式问题、修改字体颜色布局公式图表图片，可跨文档移动复制元素，输出纯文本或结构化 JSON，并可渲染为 HTML 或逐页 PNG 供核对排版。它还有 `watch` 本地预览服务与 `mcp` 子命令，可把自己注册进 Claude Code、Cursor、VS Code 等宿主。

### 核心优势

1. **免装 Office 与运行时**：单文件二进制开箱即用
2. **三层读取架构**：`view` 高级视图、`get`/`query` 元素级 DOM、`raw` 原生 XML 逐层下探
3. **结构化 JSON 输出**：各命令均支持 `--json`，方便智能体解析与二次编辑
4. **内置渲染引擎**：`view html` 自包含网页、`view screenshot` 逐页 PNG，给智能体补上「视觉」

### 市场定位

AI 办公文档工具对比：

- **纯 CLI + 结构化 JSON**：OfficeCLI，智能体的文件读写后端
- **带桌面的完整套件**：[GenOffice](/project/genoffice/)，编辑器界面 + 字节保留式编辑
- **从零生成演示文稿**：[ppt-master](/project/ppt-master/)、[presenton](/project/presenton/)
- **给开发者内嵌的 SDK**：[Univer](/project/univer/)，在自有产品里嵌入表格/文档编辑器

只想要一个「Agent 能调的命令行 Office 后端」，OfficeCLI 的定位最纯粹。

## 快速上手

### 安装

macOS / Linux：

```bash
curl -fsSL https://raw.githubusercontent.com/iOfficeAI/OfficeCLI/main/install.sh | bash
```

Windows（PowerShell）：

```powershell
irm https://raw.githubusercontent.com/iOfficeAI/OfficeCLI/main/install.ps1 | iex
```

也支持 `brew install officecli`、`scoop install officecli`、`npm install -g @officecli/officecli`。

### 常用命令

```bash
officecli view report.docx annotated          # 带标注查看
officecli get deck.pptx '/slide[1]/shape[1]' --json
officecli set report.docx /body/p[1]/r[1] --prop bold=true
officecli view deck.pptx screenshot -o /tmp/deck.png
```

改写后的 docx 仍可在 Word 中正常打开；`view html` 与 `view screenshot` 让多模态模型目视核对排版，闭合「渲染 → 查看 → 修正」循环。

## 使用建议

- **先 `view` 再改**：用 annotated 视图摸清文档结构，再按路径精准修改
- **Agent 场景用 `--json`**：结构化输出比解析文本可靠得多
- **`mcp` 子命令注册进宿主**：一次配置即可在 Claude Code / Cursor / VS Code 里调用
- **改完用 screenshot 复核**：逐页 PNG 是成本最低的排版验收

## 注意事项

- **同名项目务必区分**：`officecli/officecli`（约 106 星，Shell）是另一团队「从零生成」文档的工具；本项 `iOfficeAI/OfficeCLI` 是 C# 编写的读写自动化套件
- 不含桌面端，面向命令行与 JSON；需要图形编辑器用 [GenOffice](/project/genoffice/)
- 依赖文件结构路径（如 `/body/p[1]/r[1]`），复杂文档先 `view` 确认结构
- 迭代密集（v1.0.153），命令参数以官网文档为准

## 总结

OfficeCLI 把 Office 操作做成了 Agent 友好的命令行积木：免环境、给 JSON、能看渲染结果。给自动化流水线或 AI 助手配一个「Office 读写后端」，它是当前最简洁的选择。

---

*本文最后更新于 2027 年 1 月 2 日*
