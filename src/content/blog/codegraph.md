---
category: "Skills&MCP"
title: "CodeGraph：为编码 Agent 预建代码知识图谱的本地 MCP 服务"
name: "CodeGraph"
description: "用原生解析内核把 20+ 语言转成符号与调用关系存入本地 SQLite，以 MCP 工具供 Agent 一次查询，替代反复 grep 与读文件。"
pubDate: 2027-01-01T19:11:50+08:00
author: "AIBOX"
draft: false
tags: ["AI", "MCP", "Agent", "代码理解", "知识图谱"]
icon: "/icons/codegraph.png"
---

编码 Agent 理解一个大仓库，最常见动作是一遍遍 grep、read、再 grep，既慢又烧 token。CodeGraph 换了个办法：先在本地把代码解析成一张符号与调用关系的知识图谱，Agent 一次查询就能拿到入口、符号和依赖，官方基准显示工具调用中位数减少 88%、token 减少 62%。

## 什么是 CodeGraph？

CodeGraph 是 colbymchenry 开源的本地 MCP 服务（MIT 许可，约 71K Star，官网 colbymchenry.github.io/codegraph）。它用原生解析内核把 20 多种语言解析为符号与调用/导入/继承关系，存进项目内 `.codegraph/` 的本地 SQLite 库，再通过 MCP 工具对外暴露。Agent 调用 `codegraph_explore` 即可获取架构信息；文件变更会自动增量同步，全程本地、无需 API Key。

### 核心优势

1. **预建索引替代实时扫描**：官方基准中位数为工具调用 −88%、耗时 −53%、token −62%、成本 −44%
2. **确定性解析**：符号与关系由 AST 提取，不依赖 LLM，结果准确可复现
3. **完全本地**：图谱存于项目内 `.codegraph/`，增量同步、无需 API Key
4. **一套服务适配多 Agent**：Claude Code、Cursor、Codex、OpenCode、Gemini CLI、GitHub Copilot 等 9 类编码 Agent

### 市场定位

「代码库 → 知识图谱」方向近一年出现多个方案：

- **本地确定性解析型**：CodeGraph（AST + SQLite）与 [graphify](/project/graphify/)（tree-sitter + 图遍历），都强调代码不出本机
- **多 Agent 语义型**：[understand-anything](/project/understand-anything/)，走多 Agent 流水线与语义搜索
- **MCP 其他用途**：[chrome-devtools-mcp](/project/chrome-devtools-mcp/) 面向浏览器调试，与代码检索互补

若你关心 token 成本与可复现性、希望零云端依赖，CodeGraph 与 graphify 这类本地方案更契合；想补文档、PDF 等多模态材料的语义理解，可看 graphify 或 understand-anything。

## 快速上手

### 安装并初始化

```bash
npm install -g @colbymchenry/codegraph
cd your-project
codegraph init -i
```

`init -i` 会建立索引并把 MCP 配置写入常见 Agent 的配置文件。

### 在 Agent 中查询

```text
用 codegraph_explore 查一下这个项目的认证入口和它依赖的中间件
```

此后 Agent 提问架构类问题时会直接走图谱查询，大仓库上常见「零文件读取」即可作答。

## 使用建议

- **先建索引再开工**：在较大仓库里先跑一次 `codegraph init -i`，后续对话的省 token 效果最明显
- **调整防抖参数**：频繁改动时可按仓库规模调节增量同步的防抖间隔，平衡实时性与开销
- **与特定查询配合**：架构/依赖类问题交给图谱，具体某几行实现仍需直接读文件确认

## 注意事项

- 官方基准为 7 个真实仓库的中位数口径，实际收益随仓库规模与提问方式浮动
- 索引写入项目内 `.codegraph/`，建议加入 `.gitignore`，避免把本地库提交进版本库
- 解析依赖语言支持范围，冷门语言或动态生成代码可能无法完整覆盖

## 总结

CodeGraph 用「预建本地知识图谱 + MCP 查询」把 Agent 从重复扫文件中解放出来，在大型仓库上既省 token 又快。它是给高频使用编码 Agent 的开发者准备的基础设施型工具。

---

*本文最后更新于 2027 年 1 月 1 日*
