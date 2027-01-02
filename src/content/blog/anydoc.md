---
category: "辅助工具"
title: "anydoc：纯 Rust 把 Word/PPT/Excel/PDF 转成干净 Markdown，单文档不到 5 毫秒"
name: "anydoc"
description: "Firecrawl 开源的文档转换库与 CLI，各格式统一进同一文档模型再输出 GFM Markdown，无模型无外部服务，提供库/WASM/CLI/Skill 多形态。"
pubDate: 2027-01-02T01:12:00+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Markdown", "转换", "Rust", "CLI"]
icon: "/icons/anydoc.png"
---

给 LLM 或 RAG 喂办公文档，第一步得转成干净的 Markdown。anydoc 把 Word、PPT、Excel、PDF、EPUB 等格式统一解析进同一文档模型，再由单一序列化器输出，因此转义、表格、标题与公式的表现一致；纯 Rust 实现、不靠模型也不调外部服务，中位转换耗时不到 5 毫秒。

## 什么是 anydoc？

anydoc 是 Firecrawl 开源（MIT，约 21.7K Star，文档页 firecrawl.github.io/anydoc）的文档转换库，把 Word、PowerPoint、Excel、OpenDocument、RTF、EPUB、CSV 与 PDF 转成统一的 GitHub 风格 Markdown 供 LLM 与 RAG 消费。纯 Rust 实现、各格式先解析进同一文档模型再由单一序列化器输出，按字节内容判型（后缀标错也能转），Word/PPT 的 OMML 公式转 LaTeX；同一能力以 Rust 库、Node/Python/WASM 绑定、CLI 与 Agent Skill 五种形态提供，也是 Firecrawl Parse 的底层引擎。

### 核心优势

1. **一份输出**：所有格式共用同一文档模型与序列化器，转义、表格、标题锚点、脚注表现一致
2. **按内容判型**：靠 PDF 头、RTF 起始组、OLE 流名、ZIP mimetype 识别，扩展名标错也无妨
3. **公式保真**：Word / PowerPoint 的 OMML 公式转成 `$...$` 行内与 `$$` 块级 LaTeX
4. **极快且离线**：纯 Rust、无模型无外部服务，中位耗时 < 5ms
5. **Skill 形态**：一条 `npx skills add firecrawl/anydoc` 就能让任意 Agent 读懂办公文档

### 市场定位

文档转 Markdown 工具对比：

- **anydoc**：纯 Rust、统一模型、格式覆盖广、多形态分发，快且一致
- **[MarkItDown](/project/markitdown/)**：微软出品、Python 生态、同样面向 AI 消费文档
- **[Firecrawl](/project/firecrawl/)**：偏网页抓取与结构化，anydoc 是其 Parse 的文档底层

本地批量转办公文档喂 AI，anydoc 的速度与一致性很能打；扫描件需 OCR 时可选用其云端 Firecrawl Parse。

## 快速上手

### 安装

```bash
npx skills add firecrawl/anydoc          # 作为 Agent Skill
npm install -g @firecrawl/anydoc         # 全局 CLI
npm install @firecrawl/anydoc            # Node.js 绑定
pip install firecrawl-anydoc             # Python 绑定
```

### 转换

```bash
npx @firecrawl/anydoc report.docx               # 输出到 stdout
npx @firecrawl/anydoc slides.pptx -o slides.md  # 写入文件
npx @firecrawl/anydoc - --format csv < data.csv # 从 stdin 读
npx @firecrawl/anydoc scan.pdf --ocr hosted     # 扫描页走云端 OCR
```

## 使用建议

- **优先本地转换**：绝大多数文档纯 Rust 离线即可，快且数据不出本机
- **用 Skill 武装 Agent**：给编码/研究 Agent 装上 Skill，直接读 docx/pptx/pdf
- **扫描件再上 OCR**：纯文本 PDF 无需 OCR，只有图片型扫描页才需 `--ocr hosted`

## 注意事项

- 包名与命令名不统一：npm 包 `@firecrawl/anydoc`、PyPI 包 `firecrawl-anydoc`、crate 名 `anydoc`，CLI 命令为 `anydoc`
- 同名干扰项 `egoist/anydoc` 仅 31★，与本项量级差三个数量级，别装错
- 无独立官网，`url` 指向 GitHub Pages 的 WASM 演示页（浏览器本地转换不上传）

## 总结

anydoc 用「统一文档模型 + 纯 Rust」把办公文档转 Markdown 做得又快又一致，五种形态覆盖了从命令行到 Agent Skill 的各种用法。它是给 LLM/RAG 准备文档输入的优质底座，与 [MarkItDown](/project/markitdown/) 可按语言生态与一致性需求取舍；网页抓取则交给 [Firecrawl](/project/firecrawl/)。

---

*本文最后更新于 2027 年 1 月 2 日*
