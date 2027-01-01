---
title: "AiShort：开源的 AI 提示词库与管理平台，5000+ 精选提示词，支持收藏、自定义与社区分享"
name: "AiShort"
description: "开源的 AI 提示词库与管理平台，5000+ 精选提示词，支持收藏、自定义与社区分享"
pubDate: 2027-01-01
author: "AIBOX"
draft: false
tags: ["AI", "提示词", "浏览器扩展", "工具"]
---

## 基本信息

- **项目类型**：开源项目（提示词库与管理平台）
- **GitHub**：[rockbenben/ChatGPT-Shortcut](https://github.com/rockbenben/ChatGPT-Shortcut)
- **官网**：[aishort.top](https://www.aishort.top)
- **作者/组织**：rockbenben
- **GitHub Stars**：8.8K
- **许可**：MIT

## 用途与能力

AiShort 是开源的 AI 提示词库与管理平台：收录 5000 多条精选与社区贡献的提示词，按 26 个场景标签与关键词检索，界面与提示词支持 18 种语言。免注册即可复制即用；登录后可收藏整理、创建自定义提示词、参与社区分享与投票并导出 JSON。另有 Chrome/Edge/Firefox 侧边栏扩展与油猴脚本，也支持自部署。

**亮点特性**：

- 5000+ 提示词，26 个场景标签 + `Ctrl/⌘+K` 搜索，18 种语言界面与提示词翻译
- 免注册即用；登录后可拖拽收藏、自定义提示词、社区分享与投票、一键导出 JSON
- Chrome / Edge / Firefox 侧边栏扩展（`Alt+Shift+S`）+ 油猴脚本，任意网站可唤起

## 安装与使用

**安装**：

```bash
# 自部署（Docker）
docker run -d -p 3000:3000 --name chatgpt-shortcut ghcr.io/rockbenben/chatgpt-shortcut:latest
# 本地开发（需 Node.js 20+）
yarn && yarn start
```

**基础用法**：打开 aishort.top（免注册）后按标签或 `Ctrl/⌘+K` 搜索提示词，点卡片一键复制并粘贴进 ChatGPT、Claude 或 Cursor 等工具；注册后可把常用提示词收进「我的收藏」。

**使用效果**：省去从零编写提示词，直接获得社区验证过的专家级指令；自部署则得到一套属于团队或内网的私有提示词库。

## 备注

- 品牌名 AiShort，仓库名沿用早期名 `ChatGPT-Shortcut`，主域 `aishort.top`。
- 部署方式四种：本地构建、Vercel、Cloudflare Pages、Docker；另有面向内网与涉密场景的「离线版」（无后端、数据存浏览器）。
- 独立自托管后端未开源，需邮件联系开发者；默认「标准部署」复用官方共享后端。
- 构建需 Node.js 20+，且要逐语言构建（如 `yarn build --locale zh-Hans`），一次性构建 18 种语言容易内存不足。
- 仓库创建于 2023-02-24，长期维护至今（最后推送 2026-08）。
