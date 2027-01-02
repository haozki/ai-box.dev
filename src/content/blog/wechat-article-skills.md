---
category: "Skills&MCP"
title: "WeChat Article Skills：公众号选题到发布的 9 技能运营套件"
name: "WeChat Article Skills"
description: "覆盖选题、写稿、审稿、排版、配图、发布全流程的 9 个子技能，支持 OpenClaw、Claude Code、Cursor 与 Codex。"
pubDate: 2027-01-01T19:15:07+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Skills", "公众号", "运营"]
icon: "/icons/wechat-article-skills.png"
---

运营一个公众号，从选题、写稿、审稿到排版、配图、推送草稿箱，每一步都能占掉不少时间。WeChat Article Skills 把这条链路拆成 9 个子技能，让 AI 在你把控方向的前提下逐环节协作，覆盖从灵感到发布的完整流程。

## 什么是 WeChat Article Skills？

WeChat Article Skills 是 aiworkskills 开源的全流程技能套件（约 252 Star），面向微信公众号 AI 运营，支持 OpenClaw / Claude Code / Cursor / Codex。它包含 9 个子技能：`aws-wechat-article-topics`（选题）、`aws-wechat-article-writing`（写稿）、`aws-wechat-article-review`（审稿）、`aws-wechat-article-formatting`（排版）、`aws-wechat-article-images`（配图）、`aws-wechat-article-assets`（素材）、`aws-wechat-sticker`（表情/贴纸）、`aws-wechat-article-publish`（发布）与 `aws-wechat-article-main`（主编协调）。

### 核心优势

1. **全流程覆盖**：选题到发布 9 个环节各有技能，不漏步骤
2. **多宿主支持**：OpenClaw、Claude Code、Cursor、Codex 都能用
3. **分工明确**：写、审、排、发拆开，便于逐段把控质量
4. **主编协调**：`aws-wechat-article-main` 可串联各环节

### 市场定位

公众号类技能套件有几个代表：

- **全流程套件型**：WeChat Article Skills、[wewrite](/project/wewrite/)、[baoyu-skills](/project/baoyu-skills/)
- **单点排版发布型**：[xiaohu-wechat-format](/project/xiaohu-wechat-format/)，专注 Markdown 转微信 HTML 与推送

WeChat Article Skills 的特点是「环节拆得细、带审稿与选题」，适合想让 AI 深度参与运营流程的团队；只要排版发布，xiaohu-wechat-format 更轻。

## 快速上手

### 安装

```bash
npx skills add aiworkskills/wechat-article-skills
```

### 走一遍写稿流程

```text
用 aws-wechat-article-topics 给「AI 工具评测」账号出 5 个本周选题
```

选定后用 `aws-wechat-article-writing` 起草、`aws-wechat-article-review` 审稿，再由 `aws-wechat-article-formatting` 排版、通过 `aws-wechat-article-publish` 推送草稿箱。

## 使用建议

- **选题与审稿保留人工拍板**：AI 擅长铺量与初筛，方向和观点由人定
- **先跑通排版发布**：确认微信凭据与样式无误后，再向前扩展到写稿选题
- **逐环节调用**：不必一次跑完全流程，哪个环节费时就用哪个技能

## 注意事项

- 推送草稿箱需要微信相关凭据，务必妥善保管、不要提交进公开仓库
- AI 写稿的事实与观点需人工核查，尤其涉及数据与引用
- 项目较新（star 与安装量不大），建议先在测试账号验证流程

## 总结

WeChat Article Skills 把公众号运营拆成 9 个可调用技能，让 AI 成为从选题到发布的流程助手。对希望系统化提效的公众号运营者，它提供了一套结构完整的协作框架。

---

*本文最后更新于 2027 年 1 月 1 日*
