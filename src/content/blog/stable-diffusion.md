---
category: "创作"
title: "Stable Diffusion：把 AI 绘画带进消费级显卡的潜在扩散模型家族"
name: "Stable Diffusion"
description: "由 CompVis 与慕尼黑大学提出的潜在扩散文生图模型家族，在潜空间执行扩散大幅降低算力需求，是众多本地 AI 绘画工具与 LoRA 生态的模型基础。"
pubDate: 2027-01-01T22:01:46+08:00
author: "AIBOX"
draft: false
tags: ["图像生成", "Stable-Diffusion", "扩散模型", "开源"]
icon: "/icons/stable-diffusion.png"
---

AI 绘画真正走向大众，很大程度始于 Stable Diffusion：它把扩散过程搬到「潜空间」里做，显存与算力需求骤降，消费级显卡也能本地跑图。理解它的模型脉络，是用好 ComfyUI、WebUI、LoRA 这一整套生态的前提。

## 什么是 Stable Diffusion？

Stable Diffusion 是由 CompVis（慕尼黑大学）与 Stability AI 支持提出的潜在扩散（Latent Diffusion）文生图模型家族，官方开源实现为 `CompVis/stable-diffusion`（约 73K Star，CreativeML Open RAIL-M）。它在潜空间而非像素空间执行扩散，大幅降低显存与算力开销，支持文生图、图生图、图像修复与多步采样，包含 SD 1.x 的推理/训练代码及预训练权重，是后续大量 AI 绘画工具、LoRA 与工作流生态的模型基础。

### 核心优势

1. **潜在扩散架构**：在潜空间计算，消费级显卡即可本地运行
2. **开放模型权重**：带动庞大的 LoRA、ControlNet 与社区模型生态
3. **多任务脚本**：内置 `txt2img`、`img2img`、`inpaint` 等命令行入口
4. **生态基座**：几乎所有主流本地绘画前端都围绕它构建

### 市场定位与生态选型

如今谈「最新 Stable Diffusion」要分清**模型权重**与**跑图程序**两层，老的 `Stability-AI/stablediffusion` 仓库已下线，不用再找：

- **模型权重**：以 Hugging Face 的 `stabilityai` 组织为准（SDXL 1.0、SD 3.5 Large / Medium / Turbo 等，采用 Stability AI Community License）
- **训练/推理代码**：`Stability-AI/generative-models`（SDXL、SVD 等，MIT，官方新主入口）
- **本地跑图前端**：[ComfyUI](/project/comfyui/)（节点式、最推荐，支持 SD1.5/SDXL/SD3.5/FLUX）、[Stable Diffusion WebUI](/project/stable-diffusion-webui/)（AUTOMATIC1111，用户基数最大）、SD WebUI Forge、SD.Next、InvokeAI
- **托管在线服务**：[LiblibAI](/project/liblibai/)、[Stable Diffusion Online](/project/stablediffusionweb/)，免本地显卡

### 快速上手

### 命令行跑通 SD 1.x

```bash
git clone https://github.com/CompVis/stable-diffusion.git
cd stable-diffusion
conda env create -f environment.yaml
conda activate ldm
# 下载 SD 1.x 权重后
python scripts/txt2img.py --prompt "a photograph of an astronaut riding a horse"
```

实际使用中，多数人不会再直接跑这个原始仓库，而是选 [ComfyUI](/project/comfyui/) 或 [Stable Diffusion WebUI](/project/stable-diffusion-webui/) 载入新模型权重来出图：Windows 中文用户也可直接用秋叶整合包（非 GitHub 项目），把底模放 `models/Stable-diffusion/`、LoRA 放 `models/Lora/`。

## 使用建议

- **新项目别从原始 SD 1.x 仓库起步**：模型权重去 Hugging Face，跑图程序选 ComfyUI / Forge
- **按显存选模型与前端**：显存有限时优先考虑 ComfyUI 的低显存执行与 SD 3.5 Medium 等较小模型
- **把工作流沉淀成文件**：用 ComfyUI 保存 JSON，比散落的参数更易复现

## 注意事项

- `CompVis/stable-diffusion` 原始仓库 2022-08 发布、2024-06 后基本停更，主要作考古参考
- 许可分两层：原始 SD 1.x 为 CreativeML Open RAIL-M，新权重多为 Stability AI Community License（非纯 OSI 开源，但允许商用与非商用下载）
- `Stability-AI/stablediffusion` 已 404 下线，SD2 代码由社区 fork `w-e-w/stablediffusion` 顶替
- 模型权重需自行下载并遵守对应许可，商用前核对具体条款

## 总结

Stable Diffusion 的价值不只在某个版本，而在它把高质量文生图带进本地、并催生出模型权重 + 跑图前端 + LoRA 的完整生态。分清「权重去哪下、程序用哪个」，就能绕开过时教程，直接用上 [ComfyUI](/project/comfyui/) 等现代工具。

---

*本文最后更新于 2027 年 1 月 1 日*
