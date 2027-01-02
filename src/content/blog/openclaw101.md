---
category: "资源导航"
title: "openclaw101：中文 OpenClaw 教程与资源聚合导航站"
name: "openclaw101"
description: "面向中文用户的 OpenClaw 资源导航，9 大分类聚合 448 条教程、部署方案与技能推荐，附中英双语 7 天学习路径，纯静态可自部署。"
pubDate: 2027-01-02T02:27:00+08:00
author: "AIBOX"
draft: false
tags: ["资源导航", "OpenClaw", "教程", "中文", "开源"]
icon: "/icons/openclaw101.png"
---

OpenClaw 的资料散在官方文档、社区博客和各个视频平台，中文新手常常不知从哪一步开始。openclaw101 把教程、部署方案、平台接入与技能推荐收进一个导航站，还配了中英双语 7 天学习路径，照着走就能从装环境到多平台接入。

## 什么是 openclaw101？

openclaw101 是 [mengjian-github/openclaw101](https://github.com/mengjian-github/openclaw101)（官网 openclaw101.dev，约 2.9K Star）面向中文用户的 OpenClaw 资源聚合导航站。实测收录 448 条资源，按官方资源、入门部署、平台接入、技能开发、视频教程、深度文章、工具插件、云平台部署、玩法场景 9 类组织，支持按语言与关键词筛选，另附中英双语 7 天学习路径。站点为纯静态导出（Cloudflare Pages），可整站克隆自部署或二次加工资源数据（数据在 `src/data/resources.ts`）。

### 核心优势

1. **9 类 448 条资源**：教程、部署、技能、玩法一站式聚合
2. **7 天双语学习路径**：从装环境到多平台接入循序渐进
3. **语言与关键词筛选**：中英资源都能按条件定位
4. **纯静态可自部署**：可当团队内部的 OpenClaw 文档站

### 市场定位

OpenClaw 生态导航对比：

- **教程与部署资源聚合**：openclaw101
- **官方技能市场**：[clawhub-ai](/project/clawhub-ai/)
- **社区技能策展**：[clawskills-sh](/project/clawskills-sh/)

想入门 OpenClaw、找部署与教程资源，从 openclaw101 起步最顺；装技能再转 ClawHub 与 clawskills.sh。

## 快速上手

### 本地运行

```bash
git clone https://github.com/mengjian-github/openclaw101.git
cd openclaw101
npm install
npm run dev
```

### 基本使用

直接访问 openclaw101.dev（英文）或 `openclaw101.dev/zh`（中文），在资源页按分类与语言筛选；本地可往 `src/data/resources.ts` 增补条目后 `npm run build` 静态导出。

## 使用建议

- **跟着 7 天路径走一遍**：比零散搜教程更有连贯性
- **按分类查具体场景**：部署卡住时直奔「入门部署」或「云平台部署」
- **自部署做团队知识库**：把内部经验补进 `resources.ts`

## 注意事项

- 仓库未附 LICENSE 文件，许可未声明，二次分发前留意授权
- 仓库与站点是同一项目两种形态，中英路由分别为 `/` 与 `/zh`
- 站内多处 star 数为宣传口径且自相矛盾，本项不采信，以 GitHub 实测为准

## 总结

openclaw101 用 9 类资源与 7 天路径，为中文用户铺平了 OpenClaw 的入门台阶；可自部署的静态形态又让它能延伸成团队内部文档站。学 OpenClaw，这里是很好的第一站。

---

*本文最后更新于 2027 年 1 月 2 日*
