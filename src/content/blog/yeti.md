---
category: "前端框架"
title: "Yeti：Foundation 继任者，CSS 优先零构建的新一代框架"
name: "Yeti"
description: "Foundation for Sites 的继任框架，CSS 优先、原生零构建，规则写在 cascade layers，单一令牌刻度推导类型与间距，默认处理焦点与 ARIA。"
pubDate: 2027-01-01T22:44:12+08:00
author: "AIBOX"
draft: false
tags: ["前端框架", "CSS", "设计系统", "开源"]
icon: "/icons/yeti.png"
---

老牌框架 Foundation 宣布继任者 Yeti 时，很多人以为是换汤不换药。实际上它是一次彻底重想：不要 Sass、不要 Node、不要打包器，规则全部写进 CSS cascade layers，改一个比例参数整站间距与字号自动重算。

## 什么是 Yeti？

Yeti 是 Foundation 出品的 CSS 优先、原生、零构建的布局与样式框架（约 29.8K Star，官网 foundationcss.com，仓库 foundation/yeti），是 Foundation for Sites 的继任者（v6 仍在 `v6` 分支维护）。它主张用可读的 HTML 与少量 data 属性搭建页面，内置设计令牌、命名布局原语与二十余个组件，默认处理焦点与 ARIA 并在 CI 校验；规则写在 cascade layers 中，自定义样式无需与框架争优先级；类型与间距由单一基准与比例运行时推导，改比例即整体重算。无需 Sass、Node 或打包器，浏览器基线为 Baseline 2025。

### 核心优势

1. **cascade layers 无冲突**：自定义样式永远能覆盖框架，不再打架
2. **单一令牌刻度**：改一个比例，整站字号与间距联动重算
3. **零构建工具链**：无 Sass/Node/打包器，链一个 CSS 文件即生效
4. **无障碍默认**：组件默认处理焦点与 ARIA，并有 CI 校验

### 市场定位

前端框架对比：

- **零构建、CSS 优先**：Yeti，渐进增强与现代 CSS 的结合
- **生态最大**：[Bootstrap](/project/bootstrap/)，组件与社区覆盖面第一
- **属性式轻量**：[UIkit](/project/uikit/)，声明式交互组件
- **内容站点框架**：[Astro](/project/astro/)，框架级方案而非纯 CSS

想要「链个 CSS 就能用、又能整体调设计」的框架，Yeti 代表了后构建时代的新方向。

## 快速上手

### 获取与构建

```bash
git clone https://github.com/foundation/yeti
cd yeti
npm ci
npm run build
```

### 直接使用

把样式表链到页面（构建产出的 `dist/yeti.css`，或直接引用源码 `src/yeti.css`），裸 HTML 即生效：

```html
<link rel="stylesheet" href="dist/yeti.css">

<main class="stack" data-gap="3xl">…</main>
```

纯 HTML 自动套用排版刻度、间距节奏与表单样式；叠加 `data-*` 属性即可调用命名布局与组件，全程无需构建步骤。

## 使用建议

- **先调令牌再写样式**：改基准比例让系统自动重算，比手调各处尺寸高效
- **善用命名布局原语**：`stack`、`grid` 等原语覆盖大部分页面结构
- **关注机器可读清单**：文档、类型提示与 MCP server 均由组件清单生成，可接入 AI 工具

## 注意事项

- 截至建档处于 `7.0.0-beta`，**尚未发布 npm 包**，安装方式为 clone 后自行构建
- 仓库原为 `foundation/foundation-sites`，已改名 `foundation/yeti`；`andyet/yeti.css` 是另一个无关的同名项目
- 浏览器基线为 Baseline 2025，需要兼容更老浏览器的项目不适用
- 许可为 FSL-1.1-MIT（发布满两年后转 MIT），商用前确认当前条款

## 总结

Yeti 用 cascade layers 与单一令牌刻度重新定义了「CSS 框架该有的样子」：零构建、无冲突、改一个参数整站联动。虽处 beta 阶段，但它指向的后构建时代设计值得所有前端团队关注。

---

*本文最后更新于 2027 年 1 月 1 日*
