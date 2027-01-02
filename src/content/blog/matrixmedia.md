---
category: "内容分发"
title: "MatrixMedia：国内 8 平台视频矩阵批量发布，带 GUI、CLI 与 MCP"
name: "MatrixMedia"
description: "基于 Electron + Puppeteer 的国内视频矩阵分发工具，一次发布 8 个平台，提供 GUI、CLI、HTTP API 与 MCP 四种入口。"
pubDate: 2027-01-01T19:35:30+08:00
author: "AIBOX"
draft: false
tags: ["视频创作", "MCP", "CLI", "Electron", "分发"]
icon: "/icons/matrixmedia.png"
---

做国内短视频矩阵，一条片子要手动传抖音、快手、B站、视频号、小红书……重复劳动极多。MatrixMedia 把这条流程做成一条命令或一个按钮：基于 Electron + Puppeteer，一次分发到 8 个国内平台，还提供 GUI、CLI、HTTP API 与原生 MCP Server 四种入口，既能手工点，也能交给脚本或 AI 调用。

## 什么是 MatrixMedia？

MatrixMedia 是 hanliang97 开源的多平台视频批量发布桌面应用（GPL-2.0，约 814 Star，官网 hanliang97.github.io/MatrixMedia）。它面向国内自媒体矩阵，把一条视频一次分发到抖音、快手、B站、百家号、头条号、视频号、小红书与番茄视频，并支持发布掘金文章。同一套能力提供四种入口：GUI、命令行（`matrixmedia cli`）、内置 HTTP API 与原生 MCP Server（内置 `mcp/` 子包），Claude Desktop、Cursor、Cline 可免 shell 直接调用。

### 核心优势

1. **一次分发 8 平台**：覆盖抖音、快手、B站、百家号、头条号、视频号、小红书、番茄视频
2. **四种入口**：GUI、CLI、HTTP API、MCP Server，手工与自动化兼顾
3. **登录态复用**：抖音与视频号支持终端扫码登录，其他平台 GUI 登录一次后 CLI 复用同一 session 分区
4. **可查询的发布记录**：按平台、手机号、状态与时间过滤，支持 JSON 输出
5. **附文章发布**：`cli publish-article` 支持发布掘金文章

### 市场定位

多平台分发工具里，MatrixMedia 的定位很聚焦：

- **国内视频矩阵型**：MatrixMedia，Electron 桌面端 + MCP，主打国内 8 大视频平台
- **全链路营销型**：[AiToEarn](/project/aitoearn/)，国内外 14 平台 + AI 创作与变现
- **海外社媒排期型**：[Postiz](/project/postiz/)，28+ 海外平台定时发布

若你的主战场是国内短视频矩阵并希望脚本/AI 批量驱动，MatrixMedia 更对口；要图文视频通吃并带 AI 创作，则看 AiToEarn。

## 快速上手

### 安装

Windows 下载 NSIS 安装包（0.4.5 起安装时自动把应用目录写入 PATH）；macOS 拖入 `/Applications` 后需手动建立符号链接（见 README）。国内可从 Gitee 镜像 `gitee.com/gzlingyi_0/pubtw` 下载。

### 命令行扫码登录并发布

```bash
# 抖音扫码登录
matrixmedia cli login -p dy --phone 13800138000

# 发布视频到抖音
matrixmedia cli publish -p dy --phone 13800138000 -f /path/to/video.mp4 \
  -t "标题" --description "视频简介" --tags "#跑步 #新手"

# 查看账号登录态与近 7 天发布记录
matrixmedia cli accounts --json
matrixmedia cli history --json --days 7
```

一条命令即可把视频推到指定平台并拿到 JSON 结果；批量场景可让脚本或 MCP 客户端遍历账号与素材。

## 使用建议

- **先 GUI 登录再 CLI 复用**：在 GUI 把各平台登录态准备好，后续命令行与 MCP 直接复用
- **用 `--json` 接自动化**：发布记录与结果输出 JSON，便于写脚本统计成败
- **通过 MCP 接入 Agent**：在 Claude Desktop / Cursor 配置 MCP Server，让 AI 直接调度发布

## 注意事项

- 许可为 **GPL-2.0**（内容分发这批工具中唯一的非 MIT 系项目，商用与二次分发需遵守 GPL）
- CLI 登录态依赖 cookie 持久化（`persist:<手机号><平台>` 分区），过期需重新登录
- 仓库设有「使用声明」章节，正式使用前建议先阅读并了解平台规则

## 总结

MatrixMedia 用「桌面端 + CLI + MCP」把国内 8 平台视频矩阵发布变成可脚本化、可被 AI 调度的流程。对批量运营国内短视频账号的创作者，它比逐平台手工上传高效得多。

---

*本文最后更新于 2027 年 1 月 1 日*
