---
category: "开发部署"
title: "Netlify：Git 推送即自动上线的前端部署与 Serverless 平台"
name: "Netlify"
description: "前端托管平台，接入 Git 后自动构建、预览部署与一键回滚，配套开源 CLI 在本地代理函数并一键发布。"
pubDate: 2027-01-02T00:52:00+08:00
author: "AIBOX"
draft: false
tags: ["前端", "部署", "Serverless", "CLI", "开源"]
icon: "/icons/netlify.png"
---

把前端仓库连上 Netlify，之后每次 push 都会自动构建、生成预览链接、上线，出问题还能一键回滚；想在本地先验证函数和边缘函数，用开源 CLI 的 `netlify dev` 就能起一个与线上行为一致的服务器。它是最老牌的 Git 驱动前端托管平台之一。

## 什么是 Netlify？

Netlify 是前端部署与 Serverless 托管平台（官网 netlify.com，官方 CLI `netlify/cli` 约 1.9K Star、MIT，最新版 27.x）。接入 Git 仓库后自动构建、发布与回滚静态站点和前端应用，并提供 Serverless 函数、边缘函数、表单、身份认证与预览部署等能力；其官方 CLI 让开发者在本机完成本地开发服务器、手动部署、环境变量管理与函数调试，无需切到控制台。

### 核心优势

1. **Git 驱动的自动发布**：push 即构建上线，每个 PR 生成预览部署，回滚一键完成
2. **`netlify dev` 本地一致性**：本地起服务并自动代理函数与边缘函数，调试体验贴近线上
3. **函数与边缘能力**：Serverless Functions + Edge Functions，静态站点也能带后端逻辑
4. **CLI 一键部署**：`netlify deploy --prod` 直接发布，不必依赖 Git 或控制台

### 市场定位

前端托管平台对比：

- **Netlify**：老牌 Git 驱动托管，CLI 成熟，函数/边缘/表单等配套齐全
- **[Vercel](/project/vercel/)**：与 Next.js 生态绑定最深，框架体验与边缘网络突出
- **GitHub Pages + 自建流水线**（本项目所用）：完全免费可控，但需自己组织构建与部署

与 Vercel 同类，CLI 均开源（MIT）、平台为商业托管；差异主要在框架生态与函数/边缘能力的侧重。

## 快速上手

### 安装 CLI

```bash
npm install netlify-cli -g
```

### 本地开发与发布

```bash
netlify dev            # 本地开发服务器，代理函数
netlify deploy --prod  # 直接发布到生产
```

也可在 Netlify 控制台连接 Git 仓库，之后 push 自动触发构建与预览部署。

## 使用建议

- **PR 预览部署用于评审**：让产品/设计在合并前就能点开真实预览，减少返工
- **环境变量分上下文管理**：本地、预览、生产分别配置，避免密钥混用
- **`netlify dev` 先验证函数**：本地跑通函数与重定向规则再上线，排查更快

## 注意事项

- CLI 开源（MIT），平台本身为商业托管服务，超出免费额度后按流量/构建分钟计费
- 仓库 `homepage` 字段指向 `cli.netlify.com`，平台主站为 netlify.com
- 免费层有构建时长与带宽限制，高流量站点需评估账单

## 总结

Netlify 把「Git 推送 → 自动构建 → 预览 → 上线 → 回滚」做成了前端部署的标准范式，配套的开源 CLI 又补上了本地函数调试与一键发布。对希望少操心运维、快速交付静态站点与轻量 Serverless 应用的团队，它和 [Vercel](/project/vercel/) 是最成熟的两个托管选择；追求完全自控与零成本则可像本站一样走 GitHub Pages。

---

*本文最后更新于 2027 年 1 月 2 日*
