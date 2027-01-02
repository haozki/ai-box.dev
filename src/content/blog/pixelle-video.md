---
category: "创作"
title: "Pixelle-Video：输入一个主题，全自动产出带配音字幕的短视频"
name: "Pixelle-Video"
description: "基于 ComfyUI 的 AI 全自动短视频引擎，输入主题即可自动写文案、生成画面、TTS 配音与字幕并合成为成片，适合批量生产口播与资讯视频。"
pubDate: 2027-01-01T22:01:27+08:00
author: "AIBOX"
draft: false
tags: ["视频生成", "短视频", "ComfyUI", "开源"]
icon: "/icons/pixelle-video.png"
---

做批量口播、资讯类短视频，最耗人的不是剪辑而是「每条都要走一遍选题、写稿、配图、配音、加字幕」。Pixelle-Video 把这条链路整体自动化：给它一个主题，它自动写文案、生成画面、合成配音与字幕，最后直接输出一条可发布的成片。

## 什么是 Pixelle-Video？

Pixelle-Video 是 ATH-MaaS（原 AIDC-AI）开源的 AI 短视频生成引擎（约 28.2K Star，Apache-2.0）。它实现「主题到成片」的全链路：自动写文案、拆镜、生成画面、TTS 配音、烧字幕并用 ffmpeg 合成，底层复用 [ComfyUI](/project/comfyui/) 做图像与视频生成，模型与工作流可替换，提供 Streamlit Web 界面，另有 Windows 一键整合包，适合批量生产口播与资讯类短视频。

### 核心优势

1. **主题到成片全自动**：文案、分镜、画面、配音、字幕、合成一条龙
2. **基于 ComfyUI**：图像/视频模型与工作流可替换，可按需定制画面风格
3. **三种上手方式**：源码运行（Streamlit）、Windows 整合包、在线文档站
4. **适合批量**：换个主题即可重复产出，边际人工成本极低

### 市场定位

AI 视频生产工具对比：

- **给主题自动出片**：Pixelle-Video，全自动流水线、最少人工介入
- **剧本→分镜画布精细把控**：[Jellyfish](/project/jellyfish/)、[LibTV](/project/libtv/)，人工编排优先
- **HTML/CSS 逐帧分镜**：[html-video](/project/html-video/)、[HyperFrames](/project/hyperframes/)，代码化表达
- **对话式剪已有素材**：[video-use](/project/video-use/)，后期剪辑

如果目标是「低成本批量铺量」的口播/资讯视频，Pixelle-Video 的自动化程度最高；要精修镜头质感则更适合画布型工具。

## 快速上手

### 安装运行

需先装系统级 ffmpeg（如 macOS `brew install ffmpeg`）：

```bash
git clone https://github.com/ATH-MaaS/Pixelle-Video.git
cd Pixelle-Video
uv run streamlit run web/app.py
```

Windows 用户也可用官方一键整合包省去环境配置。

### 生成成片

打开 Web 界面，输入主题或关键词，选择文案风格、画面模型与配音音色，点击生成即可得到带配音和字幕的成片。

## 使用建议

- **先固定一套模板**：文案风格、画面工作流与音色定下来后，批量出片质量更稳定
- **成片做人工抽检**：全自动链路偶尔会在文案事实或画面匹配上出错，发布前过一遍
- **理解 ComfyUI 工作流后再定制**：想改画面风格时，调底层工作流比改上层参数更灵活

## 注意事项

- **组织与文档地址已迁移**：仓库原属 `AIDC-AI` 现为 `ATH-MaaS`；`homepage` 字段与 README 仍是旧组织/旧文档地址（已 404），实际文档在 `ath-maas.github.io/Pixelle-Video/zh`
- 迭代节奏较慢（最新 v0.1.15，最近推送 2026-06-14），选用前留意维护活跃度
- 自动生成内容的事实准确性与版权需自行把关
- 依赖 ffmpeg 与 ComfyUI 模型权重，首次配置有一定门槛

## 总结

Pixelle-Video 把「主题 → 成片」压缩成一次输入，用 ComfyUI 作画面底座换来讲稿、配音、字幕全自动。对需要规模化产出标准口播与资讯短视频的团队，它是省人力的一条高效流水线。

---

*本文最后更新于 2027 年 1 月 1 日*
