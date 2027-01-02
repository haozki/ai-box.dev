---
category: "辅助工具"
title: "summarize：把网页、视频与播客摘成要点的命令行与侧边栏工具"
name: "summarize"
description: "steipete 开源的摘要工具，从网页、本地文件、YouTube、播客抽正文并压成五档长度要点，支持 CLI 与浏览器侧边栏，模型来源可混搭。"
pubDate: 2027-01-02T01:42:00+08:00
author: "AIBOX"
draft: false
tags: ["AI", "摘要", "内容提取", "CLI", "TypeScript"]
icon: "/icons/summarize.png"
---

长文、长视频、播客没时间看完，又不想把整段内容塞给大模型慢慢磨？summarize 把链接或文件丢进去，先抽出干净正文再压成要点摘要，长度分五档，模型可接 API、Ollama、OpenRouter 免费模型甚至已登录的编码 CLI，命令行与浏览器侧边栏双入口。

## 什么是 summarize？

summarize 是 steipete（Peter Steinberger）开源（MIT，约 6.6K Star，官网 summarize.sh，TypeScript）的命令行工具与浏览器扩展。它从网页、本地文件、YouTube、播客及音视频中抽出干净正文，压成 short / medium / long / xl / xxl 五档要点摘要；模型按 `provider/model` 指定，可接配置好的 API 商、任意 OpenAI 兼容端点、Ollama、OpenRouter 免费模型，或复用已登录的 Codex 等编码 CLI；入口为 Node.js CLI 与 Chrome/Firefox 侧边栏扩展，`summarize status` 可检查模型可用性而不索取密钥。

### 核心优势

1. **输入面广**：网页、文件、YouTube、播客、音视频一网打尽，支持媒体幻灯片提取
2. **五档长度**：short 到 xxl 按需控制详略
3. **模型来源灵活**：API / OpenAI 兼容 / Ollama / OpenRouter 免费 / 已登录编码 CLI 混搭
4. **双正式入口**：Node.js CLI + 浏览器侧边栏，命令行与浏览场景都覆盖

### 市场定位

内容处理工具对比：

- **summarize**：读进来出摘要，面向「快速读懂」
- **[MarkItDown](/project/markitdown/)**、**[anydoc](/project/anydoc/)**：格式转换为 Markdown，面向「喂给 LLM 的输入准备」
- **[Knap](/project/knap/)**：模板渲染成笔记

三者同属「本机内容处理」但分工不同：要摘要用 summarize，要结构化正文用 MarkItDown / anydoc。

## 快速上手

### 安装

```bash
npm install --global @steipete/summarize
# 或 brew install summarize
```

### 使用

```bash
summarize "https://example.com/article"
summarize status           # 先查模型可用性
# 免安装临时跑：npx -y @steipete/summarize <url>
```

## 使用建议

- **先 `status` 确认模型**：避免摘要到一半才发现模型不可用
- **涉密内容切本地模型**：接 Ollama 即可让内容不出本机
- **依长度档位取舍**：长报告用 long/xl，快速扫读用 short

## 注意事项

- 产品本体是 CLI 与浏览器扩展，随附的 Agent Skill 只是外壳（SKILL.md 明确以 CLI 为规范接口）
- skills.sh 安装量 69 为仓库实测口径，与 ClawHub 等第三方统计不可混用
- 摘要质量依赖所选模型与原文可提取性，视频/播客需能拿到字幕或转写

## 总结

summarize 用「抽正文 + 五档摘要 + 灵活模型来源 + CLI/侧边栏双入口」把「快速读懂长内容」做得很顺手，尤其可复用已登录的编码 CLI 或本地 Ollama 省去额外配 Key。与 [MarkItDown](/project/markitdown/) 的格式转换、[Knap](/project/knap/) 的模板渲染各司其职，都是很实用的内容处理小工具。

---

*本文最后更新于 2027 年 1 月 2 日*
