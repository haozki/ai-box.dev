---
category: "创作"
title: "ComfyUI：节点式工作流，把 AI 出图变成可复现的流水线"
name: "ComfyUI"
description: "用流程图节点精确控制 Stable Diffusion 等模型的每一步生成，复杂工作流可保存、复现与批量执行，是进阶 AI 绘画与研究的首选前端。"
pubDate: 2027-01-01T21:58:45+08:00
author: "AIBOX"
draft: false
tags: ["图像生成", "Stable-Diffusion", "节点工作流", "开源"]
icon: "/icons/comfyui.png"
---

在本地跑 Stable Diffusion，入门时用一键式 WebUI 很省事，但一旦想把「加载模型 → 编码提示词 → 采样 → 放大 → 换脸」这类多步骤流程固定下来反复使用，图形界面的固定表单就不够用了。ComfyUI 给出的答案是把整个生成过程拆成一张可自由连线的节点流程图，每一步都看得见、调得动、存得下。

## 什么是 ComfyUI？

ComfyUI 是 Comfy-Org 维护的开源 AI 图像生成前端（约 130.9K Star，GPL-3.0，官网 comfy.org）。它围绕 Stable Diffusion 生态设计，把模型加载、提示词编码、潜空间采样、VAE 解码、超分放大等每个环节都抽象成一个节点，用户通过拖拽连线把它们串成工作流。这套「节点即流程」的组织方式让生成过程完全透明，工作流可以导出成 JSON 分享，也便于脚本化批量调用，是进阶绘画师与研究者最常用的本地前端之一。

### 核心优势

1. **节点式精确控制**：每个步骤都可单独替换与调参，不再受限于固定表单
2. **可复现、可分享**：整张工作流可保存为文件，别人导入即得完全一致的生成管线
3. **高性能低显存**：按需加载与释放节点，执行效率高，消费级显卡也能跑复杂流程
4. **庞大插件生态**：自定义节点社区活跃，ControlNet、Flux、视频生成等新能力跟进迅速

### 市场定位

本地 SD 前端横向对比：

- **节点式、最灵活**：ComfyUI，适合复杂流程与批量生产
- **表单式、上手最快**：[Stable Diffusion WebUI](/project/stable-diffusion-webui/)（AUTOMATIC1111），用户基数最大，插件多
- **在线托管、免显卡**：[LiblibAI](/project/liblibai/) 与 [Stable Diffusion Online](/project/stablediffusionweb/)，浏览器直接用
- **节点式商业平台**：[LibTV](/project/libtv/)，把节点画布延伸到视频与团队协作

如果你需要把生成流程沉淀成可复用的资产，ComfyUI 是这批工具里最值得投入学习成本的一个。

## 快速上手

### 安装

最省事的是下载官方打包版（Windows / macOS 一键运行），也可源码安装：

```bash
git clone https://github.com/Comfy-Org/ComfyUI.git
cd ComfyUI
pip install -r requirements.txt
python main.py
```

启动后浏览器打开 `http://127.0.0.1:8188`，即可看到默认的基础文生图工作流。

### 跑通第一张图

1. 把 SD 模型权重放进 `models/checkpoints/`，在「Load Checkpoint」节点选中它
2. 在两个「CLIP Text Encode」节点分别填正向与反向提示词
3. 调整「KSampler」的步数、CFG 与种子，点「Queue Prompt」运行

首次可直接在官网 Gallery 或社区导入一份现成的工作流 JSON，省去从零连线的过程。

## 使用建议

- **从模板改起**：先导入成熟工作流看懂连线逻辑，再逐步替换自己的模型与参数
- **固定种子做对照**：调参时锁定 seed，才能判断某次改动到底带来了什么变化
- **把常用流程导出存档**：工作流即资产，按项目分类保存 JSON 便于团队复用
- **显存紧张时分段执行**：善用模型卸载与低显存模式，避免一次性加载过多节点

## 注意事项

- 节点自由度高的代价是**学习曲线较陡**，纯新手建议先用 [Stable Diffusion WebUI](/project/stable-diffusion-webui/) 熟悉基本概念
- 模型权重需自行从 Hugging Face 等渠道下载并放对目录，ComfyUI 本体不含模型
- 自定义节点来源复杂，安装第三方插件前留意其维护状态与安全性
- GPL-3.0 许可，商用集成时需评估合规要求

## 总结

ComfyUI 把 AI 出图从「填表单」升级为「搭流水线」，用节点化的方式换来精确控制、可复现与批量能力。愿意花一点时间理解节点逻辑，它就能成为从个人创作到自动化生产都通用的图像底座。

---

*本文最后更新于 2027 年 1 月 1 日*
