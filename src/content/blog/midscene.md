---
category: "浏览器"
title: "Midscene.js：纯视觉驱动、跨 Web/桌面/移动端的 UI 自动化框架"
name: "Midscene.js"
description: "字节跳动 Web Infra 开源的视觉驱动自动化框架，用自然语言配合截图定位操作元素，无需 selector，一套 API 覆盖 Web、PC 与移动端。"
pubDate: 2027-01-02T02:00:00+08:00
author: "AIBOX"
draft: false
tags: ["浏览器", "AI", "UI 自动化", "测试", "字节跳动", "开源"]
icon: "/icons/midscene.png"
---

端到端测试最耗维护力的地方，是 selector 一改用例就红。Midscene.js 换了一条路：不看 DOM 选择器，只给视觉模型看截图，用「点搜索框」「断言结果已显示」这类自然语言下达动作，一套 API 同时管 Web、桌面与移动端。

## 什么是 Midscene.js？

Midscene.js 是 [web-infra-dev/midscene](https://github.com/web-infra-dev/midscene)（官网 midscenejs.com，字节跳动 Web Infra 团队，约 15K Star，MIT）的视觉驱动 UI 自动化框架。它把自然语言交给视觉模型执行点击、输入与断言，无需 selector 或元素标注；统一 API 覆盖 Web（Playwright / Puppeteer / Chrome 扩展桥接）、PC 桌面与 Android / iOS / HarmonyOS 移动端，可用于 E2E 测试、流程自动化与数据采集。提供 `aiTap` / `aiAssert` / `aiQuery` 等原子 API 与 YAML 用例，默认 Doubao Seed，可换 Qwen / GPT / Gemini / Kimi 或自托管，并产出可逐步回放的可视化 HTML 报告。

### 核心优势

1. **纯视觉定位**：只靠截图操作，能处理无标注元素、canvas、原生 App 与跨域 iframe
2. **跨平台统一 API**：Web、PC 桌面、移动端一套写法
3. **多模型组合**：规划模型 + 视觉模型配对提升完成率，支持自托管
4. **报告与 Skills**：每步截图与推理可回放，配套 Skills 让编码 Agent 经 CLI 驱动测试

### 市场定位

浏览器 / UI 自动化对比：

- **视觉驱动 E2E**：Midscene.js，跨端、免 selector、面向测试
- **自然语言代理**：[browser-use](/project/browser-use/)、[stagehand](/project/stagehand/)，偏代理式网页任务
- **确定性底层**：[playwright](/project/playwright/)、[puppeteer](/project/puppeteer/)，Midscene 的 Web 集成底座

当痛点是「用例因页面改版频繁失效」，且要覆盖移动端与桌面端时，Midscene 的视觉路线优势明显。

## 快速上手

### 安装

```bash
npm i @midscene/web
# 或命令行 / YAML 测试
npm i @midscene/cli
# 移动端 / 桌面端
npm i @midscene/android @midscene/computer
```

### 基本使用

在 Playwright 测试中创建 agent 后直接用自然语言下指令：

```javascript
const agent = new PlaywrightAgent(page);
await agent.aiTap('搜索框');
await agent.aiInput('搜索框', 'Midscene');
await agent.aiAssert('结果列表已显示');
```

执行后产出含每步截图与推理的 HTML 可视化报告，可逐步回放核对。

## 使用建议

- **原子 API 起步**：先用 `aiTap` / `aiAssert` 替换易碎的 selector，再逐步扩展到 YAML 用例
- **按场景选模型**：默认 Doubao Seed，效果或成本有要求时换用其他模型或自托管
- **用可视化报告排障**：断言失败时逐帧看截图与推理，比翻日志高效

## 注意事项

- 视觉模型调用会产生 token 成本，大规模用例需评估开销
- Web 端需配合 Playwright / Puppeteer 或扩展桥接，不是独立浏览器
- 官方基准亮眼（AndroidWorld 93.1% Pass@1 等），但实际效果受页面复杂度与模型影响
- 组织 `web-infra-dev` 为字节跳动 Web Infra 团队（同维护 Rspack、Rsbuild、Modern.js）

## 总结

Midscene.js 用「截图 + 自然语言」替掉了最脆弱的 selector 层，并把同一套能力铺到 Web、桌面与移动端。对想降低 E2E 维护成本、又需要跨端覆盖的团队，它是当前视觉自动化里很有竞争力的选项。

---

*本文最后更新于 2027 年 1 月 2 日*
