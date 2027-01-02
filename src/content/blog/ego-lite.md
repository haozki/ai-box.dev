---
category: "浏览器"
title: "ego lite：人与 AI 代理共享、各占独立 Space 的浏览器"
name: "ego lite"
description: "从设计之初就让人与 Agent 共用的浏览器，代理在各自 Space 并行跑任务、复用真实登录态，代码优先的内核级 Snapshot 处理复杂页面更稳。"
pubDate: 2027-01-02T01:55:00+08:00
author: "AIBOX"
draft: false
tags: ["浏览器", "AI", "Chromium", "Agent", "开源"]
icon: "/icons/ego-lite.png"
---

有些方案是「人用浏览器，Agent 另起实例」，而 ego lite 从一开始就按「人和 Agent 共享同一个浏览器」来设计：你照常刷网页，代理在各自独立的 Space 里并行干活，既不抢标签页，也不用反复登录。

## 什么是 ego lite？

ego lite 是 [citrolabs/ego-lite](https://github.com/citrolabs/ego-lite)（官网 lite.ego.app，约 15.8K Star）推出的 AI 共享浏览器。每个 agent 拥有独立 Space，多任务并行互不抢占标签页，可随时查看、接管或停止；经 `ego-browser` 连接层，任意 agent CLI 通过页面内 JavaScript 工具（snapshot / fill / click / wait）直接驱动浏览器，并复用你真实的登录态、Cookie、书签与扩展。仓库内的 skill/运行时以 MIT 开源，浏览器应用本体为单独免费下载。

### 核心优势

1. **每 Agent 独立 Space**：并行多任务互不干扰，可随时人工接管
2. **复用真实登录态**：首次可选迁移 Chrome 数据，代理继承登录与扩展
3. **内核级页面 Snapshot**：深度嵌套 iframe 等难例处理优于传统方案
4. **代码优先**：复杂任务快至 2.5×，单次任务工具调用更少

### 市场定位

AI 浏览器对比：

- **自带浏览器、人与 Agent 共享**：ego lite、[browseros](/project/browseros/)，登录态真实可用
- **桥接现有浏览器**：[browserskill](/project/browserskill/)、[kimi-webbridge](/project/kimi-webbridge/)，不换本体
- **框架 + 另驱浏览器**：[browser-use](/project/browser-use/)、[agent-browser](/project/agent-browser/)

想让 Claude Code / Codex / Cursor 安全复用本人登录态、并行完成网页操作，ego lite 的 Space 隔离很对味。

## 快速上手

### 安装与使用

下载 macOS DMG（Apple Silicon / Intel）安装，首次启动选择是否迁移 Chrome 数据；随后在 agent CLI 输入：

```bash
/ego-browser <任务>
```

代理即在独立 Space 中执行网页操作，你的标签页不受影响；任务完成后 Space 默认关闭清理，不残留登录态。

## 使用建议

- **迁移 Chrome 数据省登录**：首次启动时导入，Agent 直接继承已登录站点
- **复杂任务交给 Space 并行**：多个独立目标同时派发，分别监看结果
- **敏感步骤随时接管**：Space 可人工介入，不必等任务跑完

## 注意事项

- 仓库 MIT 开源的是 `ego-browser` skill/运行时，**浏览器应用本体是单独的免费闭源下载**，不能自行编译内核
- 目前仅支持 macOS（Apple Silicon / Intel），Windows / Linux 在路线图
- `npx skills add citrolabs/ego-lite` 只装 skill，不装应用本体
- star 以 GitHub 实测为准（约 15.8K），第三方 Trending 快照为更早数据

## 总结

ego lite 用「独立 Space + 真实登录态 + 代码优先 Snapshot」把人机共享浏览器这件事做得干净利落。虽然应用本体闭源且暂限 macOS，但对 Mac 上重度使用编码 Agent 的开发者，它是并行网页任务的高效工作台。

---

*本文最后更新于 2027 年 1 月 2 日*
