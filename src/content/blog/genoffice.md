---
category: "办公"
title: "GenOffice：在本地原生读写 docx、xlsx、pptx 的开源 AI 办公套件"
name: "GenOffice"
description: "Genspark 开源办公套件，文档/表格/演示/PDF/Markdown 六个编辑器直接读写原生 Office 文件，字节保留式编辑，附 CLI、Agent Skill 与 MCP server。"
pubDate: 2027-01-02T00:21:00+08:00
author: "AIBOX"
draft: false
tags: ["办公", "AI", "CLI", "桌面应用", "开源"]
icon: "/icons/genoffice.png"
---

AI 办公工具大多在「生成新文档」，但真实工作里更多是「改一份别人发来的 docx/xlsx/pptx」——还要求改完在 Word、Excel 里能正常打开。GenOffice 专攻这件事：本地原生读写真实 Office 文件，只重写被改动的部分，还用「修订 + diff」的方式让 AI 的每次编辑都能撤销。

## 什么是 GenOffice？

GenOffice 是 Genspark 开源（Apache-2.0，约 7.3K Star，官网 genoffice.ai）的跨平台办公套件，面向 macOS、Windows 与 Linux，包含文档、表格、演示、PDF、Markdown 与 HTML 六个编辑器，直接读写原生 `.docx`、`.xlsx`、`.pptx` 与 PDF 文件。它采用字节保留式编辑：只重写被改动的部分，文件其余内容逐字节不变，改完仍可在 Microsoft Office 中正常打开；AI 编辑以修订和 diff 形式落地、可一键回滚，表格保留活公式而非粘贴数值。附带 `genoffice` 无头命令行（带 Agent Skill）、内置 MCP server，文件处理全在本地，只有模型请求发往用户自选的供应商。

### 核心优势

1. **字节保留式编辑**：局部重写、其余不动，产物仍是标准 Office 文件
2. **AI 修订可回滚**：diff 呈现每次改动，确认后再落地
3. **CLI + MCP 四件套**：桌面应用、命令行、Agent Skill、MCP server 全覆盖
4. **本地转换**：PDF → Word/Excel/PPT、Markdown → Word、HTML → Word 全在设备上完成

### 市场定位

AI 办公工具对比：

- **本地原生格式套件**：GenOffice，处理真实 Office 文件的高手
- **单向命令行读写**：[OfficeCLI](/project/officecli/)，面向 Agent 的纯 CLI 后端
- **单文件 HTML 文档**：[Bento](/project/bento/)，文档即 `.bento.html` 自带编辑器
- **演示文稿生成**：[ppt-master](/project/ppt-master/)、[presenton](/project/presenton/)，从零生成 PPT

需要「不破坏原文件格式地改 Office 文档」，GenOffice 的字节保留是同类里少见的卖点。

## 快速上手

### 安装

桌面端按平台下载（macOS `.dmg`、Windows `.exe`、Linux `.deb/.rpm/.AppImage`），`genoffice` 命令行随桌面端一同安装。Agent 技能：

```bash
npx skills add genspark-ai/genoffice
```

### 命令行操作

```bash
genoffice info report.docx --json           # 查看文档结构
genoffice convert report.md --to pdf        # 本地格式转换
genoffice create --type xlsx --from table.json --out sales.xlsx
genoffice render report.docx --out shots/   # 逐页导出 PNG 复核
```

`.xlsx` 中写入的 `=SUM(B2:B9)` 会保持为活公式。

## 使用建议

- **AI 编辑先看 diff 再接受**：修订式落地就是给你复核的窗口
- **模型自带 Key**：接入 Claude、OpenAI、Gemini、DeepSeek 等任意 OpenAI 兼容端点
- **批量处理走 CLI**：`genoffice info --json` 的输出可直接喂给流水线

## 注意事项

- 桌面端为 Electron 应用，体积较大，命令行随桌面端安装
- 本地处理 ≠ 模型本地：提示与相关段落仍会发给所选模型供应商
- 字节保留不保证宏、复杂嵌入对象等边缘场景，改完建议用 `render` 复核
- 项目较新（2026-07 建仓），接口仍在快速迭代

## 总结

GenOffice 抓住了一个很实际的需求：AI 帮改 Office 文件，但产物必须还是「正经」的 Office 文件。字节保留 + 修订回滚 + 全套 CLI/MCP 接入，让它成为少数能安心放进日常办公流程的开源方案。

---

*本文最后更新于 2027 年 1 月 2 日*
