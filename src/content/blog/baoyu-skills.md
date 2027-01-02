---
category: "Skills&MCP"
title: "宝玉 Skills：把公众号写作与内容创作流程装进 AI Agent"
name: "Baoyu Skills"
description: "宝玉分享的 25 个效率技能合集，覆盖公众号排版发布、AI 配图、Markdown 转换、封面与信息图制作等内容创作全流程。"
pubDate: 2027-01-01T19:11:46+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Skills", "内容创作", "公众号", "效率"]
icon: "/icons/baoyu-skills.png"
---

做内容的人常被一套琐碎流程拖住：写完 Markdown 要转微信排版、配封面、做信息图、最后还要手动贴进公众号后台。宝玉（Baoyu）把这些高频环节拆成一个个 Agent Skill，让 Claude Code、Codex 这类助手按成熟流程自动完成，把精力还给选题和写作本身。

## 什么是 Baoyu Skills？

Baoyu Skills 是 JimLiu（宝玉）开源的技能合集（约 21.9K Star），包含 25 个技能，覆盖内容创作全流程。热门技能包括 `baoyu-post-to-wechat`（公众号排版与发布）、`baoyu-image-gen`（配图生成）、`baoyu-markdown-to-html`（Markdown 转 HTML）、`baoyu-cover-image`（封面图）与 `baoyu-infographic`（信息图）。技能兼容 Claude Code、Codex 等主流编码 Agent。

### 核心优势

1. **覆盖完整创作链**：从写作、配图、封面到排版发布，环节齐全
2. **模块化按需用**：25 个技能可单独安装调用，不必整套塞满上下文
3. **贴合中文内容生态**：尤其针对微信公众号的排版与发布做了打磨
4. **社区验证充分**：多个单技能安装量过两万，流程经过大量实际使用

### 市场定位

面向公众号的 AI 技能近两年涌现了不少，可大致区分：

- **全流程套件类**：如 Baoyu Skills、[wechat-article-skills](/project/wechat-article-skills/)、[wewrite](/project/wewrite/)，覆盖选题到发布多个环节
- **单点排版类**：如 [xiaohu-wechat-format](/project/xiaohu-wechat-format/)，专注 Markdown 转微信 HTML 与推送草稿箱

Baoyu Skills 的特点是「技能粒度细 + 通用创作能力（配图、信息图、转换）与公众号场景兼顾」，不只服务公众号，做图文、做封面也能用上其中单个技能。

## 快速上手

### 安装整套技能

```bash
npx skills add jimliu/baoyu-skills
```

也可以只装某个需要的技能，减少上下文占用。

### 完成一次公众号排版

```text
用 baoyu-post-to-wechat 把 src/article.md 排版成公众号格式，并推送到草稿箱
```

Agent 会按技能约定完成 Markdown 转微信兼容 HTML、套用样式与素材上传等步骤；需要配图时再点名 `baoyu-image-gen` 或 `baoyu-cover-image`。

## 使用建议

- **先跑通排版再扩展**：从 `baoyu-post-to-wechat` 入手，验证账号权限与样式后再逐步接入配图、信息图
- **把个人风格固化**：公众号排版涉及品牌色与字号，建议把偏好写进技能配置或项目规则，避免每次重调
- **草稿箱先行**：发布前先推草稿箱人工过一遍，确认排版、二维码与版权信息无误

## 注意事项

- 推送公众号草稿箱需要配置微信相关凭据，注意妥善保管、不要写进公开仓库
- 生成图片与排版效果依赖所用模型与外部服务，可能产生相应费用
- 内容发布前仍需人工审校事实与合规，AI 排版不等于内容把关

## 总结

Baoyu Skills 把内容创作者最耗时的「配图—封面—排版—发布」串成可调用的技能链，尤其适合以微信公众号为主阵地的中文作者。按需挑几个技能装进 Agent，就能明显减轻重复劳动。

---

*本文最后更新于 2027 年 1 月 1 日*
