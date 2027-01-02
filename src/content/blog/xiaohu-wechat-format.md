---
category: "Skills&MCP"
title: "Xiaohu WeChat Format：Markdown 一键排版并推送微信草稿箱"
name: "Xiaohu WeChat Format"
description: "Claude Code 公众号排版发布技能，把 Markdown 转为微信兼容 HTML，提供 30 套主题与可视化画廊，一键推送草稿箱。"
pubDate: 2027-01-01T19:15:09+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Skills", "公众号", "排版"]
icon: "/icons/xiaohu-wechat-format.png"
---

文章写好了，最枯燥的往往是把 Markdown 搬进公众号后台：调字号、改行距、配主题、贴图片，一弄就是半小时。Xiaohu WeChat Format 专门解决这一步——把 Markdown 转成微信兼容 HTML，内置 30 套主题和可视化画廊，选好样式即可一键推送到草稿箱。

## 什么是 Xiaohu WeChat Format？

Xiaohu WeChat Format 是 xiaohuailabs 开源的 Claude Code 公众号排版发布技能（约 608 Star，官网 skills.sh/xiaohuailabs/xiaohu-wechat-format）。它完成「Markdown → 微信兼容 HTML → 推送草稿箱」的转换，提供 30 套排版主题与可视化画廊，方便先预览再选用。skills.sh 上收录为 `xiaohu-wechat-cover`。

### 核心优势

1. **一键转换**：Markdown 直接变微信兼容 HTML，省去手工调样式
2. **30 套主题**：风格选择丰富，适配不同账号调性
3. **可视化画廊**：先预览效果再定主题，不必盲选
4. **直推草稿箱**：排完直接进草稿箱，减少复制粘贴

### 市场定位

公众号技能里，本项专注「排版 + 发布」这一段：

- **排版发布专精型**：Xiaohu WeChat Format，只把最后一段做到顺手
- **全流程套件型**：[wewrite](/project/wewrite/)、[wechat-article-skills](/project/wechat-article-skills/)、[baoyu-skills](/project/baoyu-skills/)，覆盖从选题写作到发布

文章已在别处写好、只缺微信排版时，本项最轻；要从选题一起托管，再上全流程套件。

## 快速上手

### 安装

```bash
npx skills add xiaohuailabs/xiaohu-wechat-format
```

### 排版并推送

```text
把 article.md 用 xiaohu-wechat-format 排版成微信风格，
从画廊里选一套简约主题，推送到草稿箱
```

Agent 会转换 HTML、套用所选主题并调用发布能力送入草稿箱。

## 使用建议

- **先在画廊挑主题**：同一账号固定一两套主题，读者识别度更稳定
- **检查图片与代码样式**：微信对部分 HTML/CSS 支持有限，转换后预览一遍
- **配合写作与润色**：成文可先用 [humanizer-zh](/project/humanizer-zh/) 去 AI 味，再排版

## 注意事项

- 推送草稿箱需配置微信凭据，注意保密并避免写入公开仓库
- 微信编辑器会过滤部分样式，复杂排版需实测确认效果
- 草稿箱内容需人工复核后再群发

## 总结

Xiaohu WeChat Format 把「Markdown 转微信排版并推送」这件琐事压缩成一步，30 套主题加可视化画廊让样式选择直观省心。习惯用 Markdown 写作的公众号作者，能明显省下排版时间。

---

*本文最后更新于 2027 年 1 月 1 日*
