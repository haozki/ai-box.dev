---
category: "辅助工具"
title: "markitdown：微软出品的文档转 Markdown 库，专为喂给 LLM 设计"
name: "markitdown"
description: "微软维护的 Python 转换库，把 PDF、Office、图片、音视频、HTML 等转成面向 LLM 的 Markdown，可选依赖按需安装并支持插件扩展。"
pubDate: 2027-01-02T01:32:00+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Markdown", "转换", "Python", "CLI"]
icon: "/icons/markitdown.png"
---

给大模型或 RAG 准备知识库，第一关是把 PDF、Word、Excel、PPT、图片甚至音视频统一转成文本。微软的 markitdown 就是干这件事的轻量 Python 库：按格式按需装依赖，一条命令或几行代码输出保留结构的 Markdown，还能挂 OCR 与 Azure 文档智能插件。

## 什么是 markitdown？

markitdown 是 Microsoft 开源（MIT，约 185.1K Star）的文档转换库与 CLI，把 PDF、Office（Word/Excel/PowerPoint）、图片、音频、HTML、CSV、JSON、XML、EPUB 与 ZIP 转成面向 LLM 的 Markdown。它以 Python API、`markitdown` 命令行与 Docker 镜像三种入口提供，格式支持按可选依赖拆分（如 `markitdown[pdf,docx,pptx]`），并通过插件扩展：官方 `markitdown-ocr` 插件可用 LLM Vision 提取文档内嵌图片文字，也可接 Azure Document Intelligence / Content Understanding 做结构化字段抽取与音视频转写。微软明确定位它是「供其他系统嵌入的库，而非面向终端用户的应用」。

### 核心优势

1. **格式覆盖广**：文档、表格、图片、音视频、HTML 一网打尽，输出统一 Markdown
2. **按需装依赖**：`[pdf,docx,pptx]` 只装所需格式，不为一种格式拖入全部依赖
3. **插件与云服务**：OCR 插件、Azure 文档智能，支持图片描述与音视频转写
4. **三入口**：Python API / CLI / Docker，易于集成

### 市场定位

文档转 Markdown 对比：

- **markitdown**：Python 生态、微软背书、可选依赖 + 插件 + Azure 扩展，库定位
- **[anydoc](/project/anydoc/)**：纯 Rust、各格式统一序列化器、中位 < 5ms，无外部服务
- **[Knap](/project/knap/)**：同属 Markdown 内容处理层，方向是模板渲染

追求 Python 集成与云服务扩展选 markitdown；追求极致速度与离线一致性可看 [anydoc](/project/anydoc/)。

## 快速上手

### 安装

```bash
pip install 'markitdown[all]'
# 或只装需要的格式
pip install 'markitdown[pdf, docx, pptx]'
```

### 转换

```bash
markitdown path-to-file.pdf > document.md
markitdown path-to-file.pdf -o document.md
cat path-to-file.pdf | markitdown
```

Python 里用 `MarkItDown().convert("test.xlsx").markdown` 取结果。

## 使用建议

- **按格式装依赖**：生产环境别一律 `[all]`，减小镜像与攻击面
- **不可信输入用窄接口**：README 提示按当前进程权限做 I/O，处理外来文件用 `convert_stream()` / `convert_local()`
- **扫描版配 OCR 插件**：纯文本 PDF 直接转，图片型再上 `markitdown-ocr`

## 注意事项

- 是库而非应用；仓库内无 `SKILL.md`，所谓「Agent Skill / `npx skills add`」安装方式不成立（2026-09 已复核更正）
- 无独立官网（PyPI home_page 为空）
- 版本 v0.1.7，处理敏感文档时注意 Azure 云服务的数据边界

## 总结

markitdown 把「各类文档 → 面向 LLM 的 Markdown」做成了 Python 生态最易集成的库之一，可选依赖与插件体系兼顾轻量与扩展。它是搭 RAG 知识库、给 AI 喂办公文档的常用底座；要纯离线极速可对比 [anydoc](/project/anydoc/)。

---

*本文最后更新于 2027 年 1 月 2 日*
