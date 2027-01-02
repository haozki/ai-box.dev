---
category: "开发部署"
title: "Shields.io：给 README 与网页生成统一状态徽标的开源服务"
name: "Shields.io"
description: "开源徽章生成服务，覆盖 CI、下载量、覆盖率等数十类数据源并支持自定义静态徽章，输出统一 SVG/PNG，也可 Docker 自托管。"
pubDate: 2027-01-02T01:02:00+08:00
author: "AIBOX"
draft: false
tags: ["开发", "徽章", "Markdown", "服务", "开源"]
icon: "/icons/shields-io.png"
---

几乎每个开源项目的 README 顶部都有一排小徽章：build passing、npm version、Stars、license……这些样式统一的标签大多出自 Shields.io。它把 CI 状态、包下载量、代码覆盖率等元数据渲染成简洁的 SVG/PNG，也能按 URL 自由定制静态徽章，是 GitHub 生态的事实标准。

## 什么是 Shields.io？

Shields.io 是 badges 社区开源（MIT + Apache-2.0 双许可，约 27.2K Star，官网 shields.io）的徽章生成服务，覆盖 CI 状态、包仓库下载量、发行版、应用商店、社交网络、代码覆盖率与代码分析等数十类数据源，并支持自定义静态徽章，输出统一的 SVG 与 PNG 供嵌入 README 或网页。它提供可视化徽章工厂、npm 库 `badge-maker` 与 Docker 自托管镜像，每月服务超 16 亿张图片，被 VS Code、Vue.js、Bootstrap 等大型项目采用；仓库同时承载徽章设计规范 `spec/`，是徽章样式的标准来源。

### 核心优势

1. **静态徽章自由定制**：一条 URL 即可生成任意文案与配色的徽章，无需上游服务
2. **数据源覆盖广、样式多**：数十类动态数据源，flat / flat-square / plastic / for-the-badge / social 多种风格
3. **生产级规模**：每月 16 亿+ 图片、边缘缓存，稳定支撑大型开源项目
4. **可离线自托管**：官方 Docker 镜像 + `badge-maker` 库，内网也能用，还能关闭动态徽章规避 SSRF

### 市场定位

开发徽章与元数据工具对比：

- **Shields.io**：把任意元数据渲染成统一徽章图片，README 可视化的事实标准
- **[ungh](/project/ungh/)**：输出结构化精简 JSON，供脚本消费而非渲染图片
- **[Models.dev](/project/models-dev/)**：提供模型规格与定价数据，与徽章渲染是不同层

三者同属「开源开发基础设施」，Shields.io 专管「把状态做成好看的标签」。

## 快速上手

### 在 README 中引入

```markdown
![build](https://img.shields.io/badge/build-passing-brightgreen)
![stars](https://img.shields.io/github/stars/badges/shields)
```

静态徽章按 URL 文案即时生成并边缘缓存；动态徽章由服务端实时拉取 Star 数、CI 结果、下载量后渲染。也可在官网徽章列表按分类检索、填参数调配色后直接复制 URL。

### 自托管

```bash
docker run --rm -p 8080:8080 --env PORT=8080 --name shields shieldsio/shields:next
```

源码安装需 Node 24（`npm ci` → `npm run build` → `node server`）。

## 使用建议

- **静态徽章用 `?logo=` 搭品牌图标**：一行 URL 就能做出带项目 logo 的漂亮徽章
- **内网自托管关掉动态端点**：设 `DYNAMIC_AND_ENDPOINT_BADGES_ENABLED=false`，避免 SSRF 风险
- **代码里生成用 `badge-maker`**：不想依赖托管服务时，npm 库可直接产出 SVG

## 注意事项

- 双许可（MIT 与 Apache-2.0 任选），GitHub 侧栏仅识别出 Apache-2.0
- 仓库含前端/服务端、badge-maker 与规范 `spec/` 三部分，别只看一侧
- 历史脉络：前身为 2013 年的 `gh-badges` 与 `b.adge.me`，plastic 为旧版样式、flat 为现行

## 总结

Shields.io 用一套 URL 语法和统一视觉规范，把「项目状态可视化」变成了 README 里几乎必备的标配，规模与生态都经得起考验。需要程序化读取元数据而非图片可看 [ungh](/project/ungh/)；要把状态贴出来，Shields.io 仍是首选。

---

*本文最后更新于 2027 年 1 月 2 日*
