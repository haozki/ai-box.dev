---
category: "办公"
title: "ppt-master：让编码 Agent 把文档变成原生可编辑的 PPTX"
name: "ppt-master"
description: "把一份文档或一个主题变成真正原生 PowerPoint 的 Agent 技能包——原生形状、转场与动画，可生成数据驱动图表、把演讲者备注转音频旁白，55K Star 的开源方案。"
pubDate: 2027-01-02T00:23:00+08:00
author: "AIBOX"
draft: false
tags: ["办公", "PPT", "演示文稿", "AI Agent", "开源"]
icon: "/icons/ppt-master.png"
---

用 AI 做 PPT，很多工具的输出是「一张张图片拼成的幻灯片」——看着像，但动不了、改不了。ppt-master 走的是另一条路：输出真正原生可编辑的 `.pptx`，形状、转场、动画都是 PowerPoint 原生对象，还能把演讲者备注转成音频旁白。

## 什么是 ppt-master？

ppt-master 是 Hugo He 开源的 AI 演示文稿生成技能包（约 55K Star，MIT，skills.sh 安装量 15.5K）。它把一份文档或一个主题变成真正的原生 PowerPoint：带原生形状、转场与动画的 `.pptx`，可按需生成数据驱动的图表与表格、把演讲者备注转成音频旁白（可出成自播放视频），并支持套用你自己的 `.pptx` 模板。运行方式是把技能装进任意具备读写文件与执行命令能力的编码 Agent（如 Claude Code、Cursor、Codex CLI），引擎为 Python（3.10+）。

### 核心优势

1. **原生可编辑 PPTX**：形状、转场与动画都是 PowerPoint 原生对象，不是截图
2. **演讲者备注转旁白**：可生成音频旁白乃至自播放视频
3. **数据驱动图表与表格**：直接从数据出图，随文档更新
4. **自定义模板与工作区**：支持品牌、风格与版式约定

### 市场定位

AI 演示文稿方案对比：

- **编码 Agent 里驱动的技能包**：ppt-master，产物原生可编辑
- **自带界面的自托管应用**：[presenton](/project/presenton/)，Docker/桌面/API 三形态
- **本地原生 Office 编辑器**：[GenOffice](/project/genoffice/)，在既有 pptx 上做字节保留式编辑
- **单文件 HTML 幻灯片**：[Bento](/project/bento/)，浏览器打开的 `.bento.html`

想让 Agent 在终端里「一句话出稿、交回真 PPT」，ppt-master 的技能形态最顺滑。

## 快速上手

### 安装

```bash
git clone https://github.com/hugohe3/ppt-master.git
cd ppt-master
pip install -r requirements.txt     # 需要 Python 3.10+
```

随后在你的编码 Agent 中启用 `skills/ppt-master`；Claude Code 用户可直接从仓库插件市场加载。

### 生成演示文稿

把要转的文档放进 `projects/`，或直接给出主题，在编码 Agent 对话面板里让它用 ppt-master 生成。得到的 `.pptx` 可在 PowerPoint 里继续编辑，形状、动画与图表都是原生对象。

## 使用建议

- **配强模型出稿**：作者建议搭配 Claude 或 Kimi K3 级别模型效果最好
- **用 `.pptx` 模板锁版式**：把公司模板喂进去，产出节奏更统一
- **需要旁白时把备注写细**：演讲者备注会自动转成音频旁白
- **配 `ocr-image-to-markdown` 子技能**：扫描版文档也能作为输入

## 注意事项

- 本项目是 Claude Code 插件化的技能包，**没有独立 CLI 或库**，必须挂在编码 Agent 里用
- 无独立产品官网（`hugohe3.github.io/ppt-master/` 只是示例画廊）
- 生成质量依赖所配模型与文档整理程度，复杂版式仍建议人工过一遍
- 星数与安装量增长快，关注仓库版本变化

## 总结

ppt-master 用「技能包」形态把生成能力交给编码 Agent，产出却是货真价实的原生 PPTX。想要 AI 出稿又能继续在 PowerPoint 里精修，它是开源阵营里完成度最高的一档。

---

*本文最后更新于 2027 年 1 月 2 日*
