---
category: "辅助工具"
title: "Watermarks Remover：为自有内容清除 AI 溯源标记与文件元数据"
name: "Watermarks Remover"
description: "guillaumemeyer 开源的隐私卫生工具，分三层清除不可见 Unicode、统计型文本水印与 C2PA/EXIF/XMP 元数据，覆盖图片、文档与音视频。"
pubDate: 2027-01-02T01:45:00+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Skills", "隐私", "Python", "CLI"]
icon: "/icons/watermarks-remover.png"
---

AI 生成的文本与文件常带有不可见 Unicode、溯源水印或 C2PA/EXIF 等元数据。Watermarks Remover 定位于「给自己拥有的内容做隐私与卫生处理」：A 层剥不可见字符、B 层弱化统计型文本水印、文件层清元数据，覆盖图片、PDF、Office、EPUB 与音视频。

## 什么是 Watermarks Remover？

Watermarks Remover 是 guillaumemeyer 开源（MIT，约 22.2K Star，Agent Skill + 本地 HTTP 服务，Python 3.10+ 标准库无第三方依赖）的隐私清洁工具，明确限定用于自有内容。三层处理：A 层用确定性脚本剥掉不可见 Unicode、异形空格、双向控制符与标签字符；B 层通过 Agent 改写或 `rewrite_text.py` 钩子弱化统计型 token 采样水印；文件层清除 C2PA / EXIF / XMP 与文档属性，覆盖 PNG/JPEG/WebP/AVIF/HEIC/SVG、PDF、DOCX/XLSX/PPTX、EPUB、MP4/MOV、WAV/MP3/FLAC 等。以 Claude Code 插件市场分发，提供 `Stop` 与 pre-commit 钩子、本地 HTTP 服务（OpenAPI 3.0.3）与 Docker 镜像，可选 SynthID 像素打分。

### 核心优势

1. **三层覆盖**：不可见字符 + 统计型水印 + 文件元数据，文本与二进制都照顾
2. **格式广**：图片、PDF、Office、EPUB、音视频一应俱全，按格式路由不误处理
3. **集成方式多**：Skill、`Stop`/pre-commit 钩子、本地 HTTP 服务与 Docker
4. **零依赖、确定性**：A 层纯标准库 Python，行为可预期

### 市场定位

内容隐私/卫生工具对比：

- **Watermarks Remover**：清除不可见标记与元数据，面向自有内容隐私
- **[Bulk Crap Uninstaller](/project/bulk-crap-uninstaller/)**：同属「本地卫生」方向但对象是系统与软件残留
- **专业元数据编辑器（ExifTool 等）**：仅元数据层，不含文本水印处理

想给自有图文、文档、音视频做统一「去痕」，它的三层覆盖较完整。

## 快速上手

### 安装 Skill

```bash
python3 install_skill.py --skill remove-ai-marks --target claude-code
# 或在 Claude Code 内：
# /plugin marketplace add guillaumemeyer/watermarks-remover
# /plugin install watermarks-remover@watermarks-remover
```

### 启动服务并清洗

```bash
make serve    # http://127.0.0.1:8765
# 或 python3 service/scripts/server.py --host 127.0.0.1 --port 8765
```

服务不在默认地址时设 `WATERMARKS_SERVICE_URL`，再由 skill 把文件交给它清洗。

## 使用建议

- **仅用于自有内容**：README 明确限定，尊重他人版权与平台规则
- **Stop / pre-commit 钩子自动化**：写文件或提交前确定性地剥掉不可见字符
- **二进制按格式路由**：无法识别的格式不会自动清理，需手动确认

## 注意事项

- 定位是自有内容隐私卫生，不应被用于规避溯源义务或侵权
- `Stop` 钩子只能读 `last_assistant_message`，改不了已发出的聊天消息，对「只在对话里的文本」尽力而为
- 仓库 `homepage` 指向自身，无独立官网

## 总结

Watermarks Remover 用三层处理把「自有内容的不可见标记与元数据清理」做成了可直接装进 Agent 的工具，格式覆盖广、零依赖、集成方式灵活。它在隐私与内容卫生上很实用，但务必遵守其「仅限自有内容」的定位与相关平台/法律要求，不用于不当规避。

---

*本文最后更新于 2027 年 1 月 2 日*
