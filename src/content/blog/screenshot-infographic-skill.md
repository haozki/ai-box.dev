---
category: "Skills&MCP"
title: "Screenshot Infographic Skill：截图一键变成整套竖版教程图"
name: "Screenshot Infographic Skill"
description: "把一张截图或一段文字渲染成整套 1080×1440 竖版教程图与信息图，纯 HTML/CSS 离线排版，不调生图模型。"
pubDate: 2027-01-01T19:13:32+08:00
author: "AIBOX"
draft: false
tags: ["AI", "Skills", "信息图", "排版", "教程图"]
icon: "/icons/screenshot-infographic-skill.png"
---

给产品写功能教程，最费劲的是把一张界面截图拆成封面、概览、逐功能细节图，还要保证尺寸、页脚、字号统一。Screenshot Infographic Skill 直接把这一步自动化：丢进一张截图或一段文案，用无头浏览器把 HTML/CSS 离线渲染成一整套 1080×1440 竖版图，可复现、零模型费用。

## 什么是 Screenshot Infographic Skill？

Screenshot Infographic Skill 是 Wanqiu12345 开源的技能（MIT 许可，版本 2.0.5）。它有两种模式：截图模式产出封面、概览与逐功能细节图，文案模式产出封面与多页信息图。统一 1080×1440 竖版 3:4（2× 渲染为 2160×2880），带统一页脚与页码，靠无头浏览器做 HTML/CSS 离线渲染，不调用生图模型。视觉采用单一品牌色的「晚秋简约」风格——截图模式自动从主色推导，文案模式默认深蓝 `#1A3A6B` 配哑光金强调与暖白背景。

### 核心优势

1. **不调生图模型**：版式由 HTML/CSS 决定，同一输入出图可复现、无需 API Key
2. **先回述方案再出图**：不乱裁截图区域，也不误带隐私内容
3. **适配多种宿主**：分别支持 Claude Code（`~/.claude/skills/`）、Codex（`~/.agents/skills/`）、WorkBuddy（`~/.workbuddy/skills/`）
4. **依赖极薄**：Python 3.10+ 加 Pillow，渲染复用系统已有浏览器（Windows Edge、macOS Chrome、Linux Chromium）
5. **可脱离对话批量渲染**：保留 `run_text_tutorial.py` 与 `run_screenshot_tutorial.py` 命令行入口

### 市场定位

信息图/教程图类技能的分野：

- **确定性排版型**：本项，HTML/CSS 离线渲染，出图可复现、零费用，面向社媒成套图
- **提示词生图型**：[handraw-style](/project/handraw-style/) 产出提示词交给生图模型，[oil-visual](/project/oil-visual/) 产出统一墨线插画

要「截图转一套尺寸统一的发布图」，本项最直接；要「艺术化插画或多样画风」，再看生图路线。

## 快速上手

### 安装

```bash
git clone https://github.com/Wanqiu12345/screenshot-infographic-skill.git
cd screenshot-infographic-skill
python install.py
```

随后把整个文件夹放进对应技能目录（WorkBuddy 为 `%USERPROFILE%\.workbuddy\skills\`）。也可把仓库地址与「运行 install.py」直接交给 AI 处理。

### 从截图出一套教程图

把截图拖进输入框，补一句功能与品牌信息：

```text
用 screenshot-infographic-skill 根据这张截图做一套功能教程图。
功能包括：聊天生成导图、导入文档解析、图表类型切换、多格式导出。
品牌名：你的产品名，网址：https://你的产品网址/
```

输出目录会出现以 `00_cover.png` 开头的一整套 PNG，尺寸与页脚页码统一，可直接发小红书或公众号。

## 使用建议

- **先确认方案再出图**：技能会先回述拆分方案，务必核对自己是否希望裁切某块区域
- **检查隐私内容**：截图前遮住账号、密钥等敏感信息，回述阶段再复核一遍
- **装完跑示例**：用 `python run_text_tutorial.py` 跑一遍示例，出现成套图即表示环境就绪

## 注意事项

- 无独立官网，README 只链仓库自身与英文文档、变更日志；星标仅个位数，属小众但可自证的实用 Skill

- 必须安装 Chromium 内核浏览器，部分环境下无头渲染会秒退
- 密集正文与可编辑图表不在能力范围，作者自列为已知限制
- 生成后建议目视检查各页文字是否溢出、截图是否清晰

## 总结

Screenshot Infographic Skill 用「HTML/CSS 确定性渲染」把截图或文案变成一套尺寸统一、可直接发布的竖版教程图，省去逐页排版与调风格的重复劳动。做小红书、公众号产品教程的读者会觉得很趁手。

---

*本文最后更新于 2027 年 1 月 1 日*
