---
category: "Skills&MCP"
title: "Graphify：把整个代码库连文档解析成可查询知识图谱"
name: "Graphify"
description: "用本地 tree-sitter 确定性解析代码库连同文档、SQL 与 PDF，生成可交互知识图谱，以非向量图查询追踪概念连接。"
pubDate: 2027-01-01T19:12:26+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Skills", "知识图谱", "代码理解"]
icon: "/icons/graphify.png"
---

理解一个陌生项目，最怕的是「文件之间的关系看不见」：文档说一套、配置藏一处、SQL 表被某段代码悄悄引用。Graphify 把代码库连同文档、SQL schema、配置甚至 PDF 一起解析成一张真实的知识图谱，让 Agent 和你都能直接沿着「连接路径」追问，而不是一遍遍翻文件。

## 什么是 Graphify？

Graphify 是 Graphify Labs 开源的代码知识图谱技能（Apache-2.0，约 118K Star，官网 graphify.com），以 `/graphify` 技能接入 Claude Code、Cursor、Codex 等 20 多个编码助手。代码走本地 tree-sitter AST 确定性解析（约 40 种语言、不调用 LLM、数据不出本机），文档与 PDF 走语义解析；每条边会标注 `EXTRACTED`（源码显式）或 `INFERRED`（推断得出），区分事实与推测。产物是 `graph.html`（可交互力导向图）、`GRAPH_REPORT.md` 与 `graph.json` 三份文件。

### 核心优势

1. **本地确定性解析**：约 40 种语言走 tree-sitter，无 LLM、代码不出本机
2. **事实与推测可区分**：边标记 `EXTRACTED` / `INFERRED`，查证更放心
3. **真图遍历而非向量检索**：支持 `graphify path A B` 追踪两个概念间的连接路径
4. **材料范围广**：除代码外还支持 Markdown、SQL、YAML、PDF、图片与在线 PostgreSQL
5. **规则写入助手**：自动把使用规则写进 `CLAUDE.md`、`.cursor/rules/` 等文件

### 市场定位

「代码库 → 知识图谱」方向有几个代表：

- **多材料确定性图型**：Graphify，强调本地解析 + 非向量图查询 + 覆盖文档/PDF/SQL
- **轻量索引型**：[codegraph](/project/codegraph/)，AST + SQLite + MCP，主打工具调用与 token 节省
- **多 Agent 语义型**：[understand-anything](/project/understand-anything/)，多 Agent 流水线 + 语义搜索

想追踪「这个改动会影响哪些文档与表」这类跨材料关系，Graphify 更全面；只求最快、最省 token 的代码符号查询，codegraph 更轻。

## 快速上手

### 安装

注意 PyPI 包名是 `graphifyy`（双 y），命令才是 `graphify`：

```bash
uv tool install graphifyy     # 或 pipx install graphifyy
graphify claude install        # 把使用规则写进 Claude Code
```

### 生成图谱并提问

```text
/graphify .
```

产物落在 `graphify-out/`，随后可直接查图：

```bash
graphify query "认证流程怎么走的"
graphify path AuthMiddleware RateLimiter
graphify explain "RateLimiter"
```

## 使用建议

- **先看 `graph.html`**：力导向图能直观看出模块簇与关键枢纽，再决定往哪深挖
- **留意边类型**：做架构结论时优先采信 `EXTRACTED` 边，`INFERRED` 边当作线索再核实
- **随代码更新重建**：大改后重新跑一次 `/graphify`，避免拿旧图谱下判断

## 注意事项

- 安装时别把包名写成 `graphify`，正确是 `graphifyy`
- 文档/PDF 的语义解析与图构建在超大仓库上耗时较长，可先小范围试跑
- 需按宿主把规则文件装到位（如 `CLAUDE.md`、`.cursor/rules/graphify.mdc`），否则 Agent 不会主动用图

## 总结

Graphify 把代码库及其周边材料变成一张真实可查的知识图谱，让「概念之间怎么连」变得一目了然。对需要快速吃下大型项目、厘清跨文件依赖的开发者，它是很有穿透力的一款技能。

---

*本文最后更新于 2027 年 1 月 1 日*
