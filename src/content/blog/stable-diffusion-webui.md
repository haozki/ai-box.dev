---
category: "创作"
title: "Stable Diffusion WebUI：最流行的本地 AI 绘画入门前端"
name: "Stable Diffusion WebUI"
description: "基于 Gradio 的 Stable Diffusion 网页界面，无需命令行即可文生图、图生图，内置 XYZ plot 与高清修复，并有庞大的扩展插件生态。"
pubDate: 2027-01-01T22:01:55+08:00
author: "AIBOX"
draft: false
tags: ["图像生成", "Stable-Diffusion", "开源"]
icon: "/icons/stable-diffusion-webui.png"
---

很多人第一次在本地跑 AI 绘画，用的都是 AUTOMATIC1111 的 Stable Diffusion WebUI：装好一键脚本，浏览器打开 `localhost:7860`，填提示词点 Generate 就出图。它没有节点式界面那么灵活，但胜在上手最快、插件最多，至今仍是用户基数最大的本地 SD 前端。

## 什么是 Stable Diffusion WebUI？

Stable Diffusion WebUI 是基于 Gradio 实现的 Stable Diffusion 网页操作界面（约 164.9K Star，AGPL-3.0），让用户无需命令行即可通过浏览器做文生图（txt2img）与图生图（img2img）。它内置提示词矩阵、XYZ 网格 plot、模型融合与高清修复（Hires fix）等进阶工具，并通过 Extensions 机制积累了海量自定义脚本与插件，是本地部署 AI 绘画最流行的入门前端之一。

### 核心优势

1. **图形化零门槛**：参数表单化，填提示词即可出图，最适合新手
2. **Extensions 插件生态**：海量脚本与扩展，功能几乎都能找到对应插件
3. **进阶工具齐全**：XYZ plot 网格测试、高清修复、模型融合开箱即用
4. **用户基数最大**：教程与社区资源最丰富，遇到问题容易查到解法

### 市场定位

本地 SD 前端对比：

- **表单式、上手最快**：Stable Diffusion WebUI（AUTOMATIC1111），新手与轻度用户首选
- **节点式、可复现流水线**：[ComfyUI](/project/comfyui/)，复杂工作流与批量生产更优
- **WebUI 分支**：Forge（修过老依赖、支持新模型）、SD.Next（更新激进）、InvokeAI（画布式）
- **托管在线**：[LiblibAI](/project/liblibai/)、[Stable Diffusion Online](/project/stablediffusionweb/)，免本地显卡

先用它熟悉文生图、LoRA、采样器等概念，再按需迁移到 ComfyUI，是很多人的自然路径。

## 快速上手

### 安装与启动

```bash
git clone https://github.com/AUTOMATIC1111/stable-diffusion-webui.git
cd stable-diffusion-webui
# Windows 双击
webui-user.bat
# Linux / macOS
./webui.sh
```

首次启动会自动准备环境并打开 `http://localhost:7860`。

### 生成第一张图

1. 把 SD 模型权重放进 `models/Stable-diffusion/`，在顶部下拉选中
2. 在 txt2img 页填正向/反向提示词，设置采样步数、分辨率与种子
3. 点击 Generate，结果下方会显示参数，方便复现

## 使用建议

- **新手先别装太多插件**：原生功能够用，插件过多容易引发依赖冲突
- **用 XYZ plot 系统调参**：一次网格对比多个采样器/CFG/权重，比逐个试高效
- **复杂流程转向 ComfyUI**：当工作流多步骤、需要固定复现时，[ComfyUI](/project/comfyui/) 更合适

## 注意事项

- 2024 年后项目转入**低活跃维护**，新模型与新特性支持放缓，追求新模型可考虑 Forge 或 ComfyUI
- AGPL-3.0 许可，商用集成需评估合规
- 依赖 Python 与本地显卡，首次启动下载依赖耗时较长
- 需自行准备模型权重（参见 [Stable Diffusion](/project/stable-diffusion/) 的生态选型）

## 总结

Stable Diffusion WebUI 用最直观的表单界面，把本地 AI 绘画的门槛降到了最低，庞大的插件与教程生态至今仍值得新手作为第一站。等到需要复杂、可复现的流水线时，再平滑过渡到 ComfyUI 即可。

---

*本文最后更新于 2027 年 1 月 1 日*
