---
category: "内容分发"
title: "COSE：doocs/md 配套的 30+ 平台 Markdown 一键同步扩展"
name: "COSE"
description: "Create Once, Sync Everywhere——Doocs 出品的浏览器扩展，在 doocs/md 编辑器内把文章同步到 30+ 内容平台。"
pubDate: 2027-01-01T19:35:29+08:00
author: "AIBOX"
draft: false
tags: ["浏览器", "多平台分发", "Markdown"]
icon: "/icons/cose.png"
---

用 Markdown 写好一篇文章，想同时发到公众号、掘金、知乎和几家云厂商社区，最烦的是每个平台各贴一遍、样式还全乱。COSE（Create Once, Sync Everywhere）是 Doocs 为自家 `doocs/md` 编辑器做的配套扩展，在编辑器里点一下「发布」，文章就能同步到 30 多个平台。

## 什么是 COSE？

COSE 是 Doocs 开源的浏览器扩展（约 754 Star，Apache-2.0，官网 md.doocs.org），与 `doocs/md` Markdown 编辑器深度集成。在编辑器内点击「发布」即可把文章同步到 30+ 内容平台，覆盖媒体平台、博客平台与云厂商开发者社区——除主流自媒体与技术社区外，还包括阿里云社区、华为开发者文章、火山引擎社区、ModelScope 魔搭社区、百度云千帆、支付宝开放平台、Medium、少数派等。公众号同步会完整保留渲染样式并自动存为草稿，打开的标签页自动归组管理，且插件完全本地运行、不收集用户信息。

### 核心优势

1. **编辑器内直接发布**：与 doocs/md 无缝集成，写完即发，不用来回切工具
2. **平台覆盖极广**：30+ 平台，尤其涵盖多家云厂商开发者社区
3. **公众号样式保真**：保留渲染样式并自动保存草稿
4. **标签页自动分组**：同步过程打开的标签自动归类，自动检测各平台登录状态
5. **纯本地运行**：不上传、不收集用户信息

### 市场定位

Markdown 文章同步类扩展有几款代表：

- **绑定专用编辑器型**：COSE，必须配合 doocs/md 使用
- **通用采集/编辑型**：[SyncCaster](/project/synccaster/) 可采集网页或内置写作后同步，[Wechatsync](/project/wechatsync/) 支持公众号文章/Markdown/网页正文
- **社交平台型**：[MultiPost](/project/multipost/) 偏文字图片视频的社交分发

如果你本来就习惯用 doocs/md 写作，COSE 是最顺手的零摩擦选择；想从任意网页采集或独立写作，SyncCaster / Wechatsync 更灵活。

## 快速上手

### 安装扩展

从 Chrome 网上应用店搜索「COSE」安装；源码构建方式：

```bash
pnpm install && pnpm build
```

### 一键同步

1. 在浏览器中登录各目标平台
2. 打开 [md.doocs.org](https://md.doocs.org) 编写 Markdown
3. 点击顶部「发布」，在弹窗勾选目标平台并确定

文章会被同步推到各平台后台（公众号自动存为草稿），无需逐平台复制粘贴。

## 使用建议

- **把 doocs/md 作为固定写作入口**：与 COSE 配合才能发挥「写完即发」的效率
- **提前登录目标平台**：登录态齐全时同步最顺畅，标签页分组也便于核对结果
- **公众号草稿再确认**：自动存草稿后仍建议进后台预览一次排版

## 注意事项

- **必须配合 doocs/md 编辑器**，脱离编辑器无法单独发布
- 许可以仓库根 `LICENSE` 为准为 **Apache-2.0**（README 徽章标注的 MIT 与实际不符）
- 本体即浏览器扩展，无命令行 `bin` 入口

## 总结

COSE 把「一次写作、30+ 平台同步」做成了编辑器里的一个按钮，尤其适合已在使用 doocs/md 的技术作者。若你常在云厂商社区与公众号多端发布，它能省下大量重复搬运的时间。

---

*本文最后更新于 2027 年 1 月 1 日*
