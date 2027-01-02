---
category: "资源导航"
title: "awesome-gpt-image-2：GPT Image 2 的案例库与结构化提示词 Skill"
name: "awesome-gpt-image-2"
description: "530+ 编号案例、20+ 工业级模板与一个可安装的风格库 Skill，把散文式提示词拆成主体、光线、材质、版式等可组合字段。"
pubDate: 2027-01-02T02:16:00+08:00
author: "AIBOX"
draft: false
tags: ["资源导航", "提示词", "图像生成", "Agent Skills", "开源"]
icon: "/icons/awesome-gpt-image-2.png"
---

给 GPT Image 2 写提示词，靠临场攒一段散文往往不稳定。awesome-gpt-image-2 提出「Prompt as Code」：把镜头、光线、材质、版式、信息层级拆成可组合的原子字段，配上 530+ 编号案例与一个可安装的风格库 Skill，让出图变成填模板而不是碰运气。

## 什么是 awesome-gpt-image-2？

awesome-gpt-image-2 是 [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2)（官网 gpt-image2.canghe.ai，约 36.3K Star，MIT）的 GPT Image 2 / 2.5 提示词与案例库。它收录 530+ 个按编号组织的案例（1–550，每条附完整提示词与生成记录，另有 2.5 同提示词对比专区）与 20+ 套工业级模板，并随仓库分发 Agent Skill `gpt-image-2-style-library`，支持 `npx skills add`、Claude Code 插件市场、npm CLI 三种装法。核心理念是把提示词结构化为可组合 schema，便于批量生成与模板系统复用；线上画廊与仓库数据同源，可先看图再抄提示词。

### 核心优势

1. **Prompt as Code**：镜头、材质、版式拆成原子字段，换主题即可出系列图
2. **530+ 编号案例 + 2.5 对比专区**：先看效果再选结构，也能判断版本差异
3. **可安装 Skill**：装好后描述目标画面，Agent 自动选型并填字段
4. **画廊与模板文档同源**：`docs/gallery.md` 与 `docs/templates.md` 配套

### 市场定位

提示词与风格资源对比：

- **案例库 + 结构化协议 + Skill**：awesome-gpt-image-2，覆盖广且可组合
- **可枚举画风编号体系**：handraw-style 一类，提供固定风格编号但不做案例模板库

想为 Agent 或自动化出图流水线做稳定可控的提示词，本项目是现成的结构范本。

## 快速上手

### 安装 Skill

```bash
npx skills add freestylefly/awesome-gpt-image-2 --skill gpt-image-2-style-library --agent claude-code codex --global --yes --copy
```

或走 npm CLI：`npm install -g gpt-image-2-style-library && gpt-image-2-style-library install all`。

### 基本使用

装好 Skill 后描述目标画面，让 Agent 从风格库选型并按模板填字段；不装也能直接翻 `docs/gallery.md` 找编号复制提示词：

```text
用 gpt-image-2-style-library 做一张城市生活系统图，竖版，信息密度高，配色克制。
```

## 使用建议

- **两步走**：先翻案例相册定视觉方向，再进模板分类落成可复用结构
- **批量出图用同一模板**：只换主题字段，风格一致性更好
- **升级 2.5 前看对比专区**：判断新版本是否值得迁移

## 注意事项

- 仓库免责声明：只整理公开社区提示词与示例图，商用前须向原作者取得授权
- 同名仓库至少三个，本项记录的是 star 最高的一个（另两个偏 API 调用或每日更新提示词）
- 官网为单页应用，取值依据仓库 homepage 字段与页面标题一致

## 总结

awesome-gpt-image-2 把「写好一张图」变成「选好一个结构」，案例、模板与 Skill 三层配合，既适合手动抄作业，也适合接进 Agent 做批量出图。对追求出图稳定性的创作者，它是一套很实用的方法论与弹药库。

---

*本文最后更新于 2027 年 1 月 2 日*
