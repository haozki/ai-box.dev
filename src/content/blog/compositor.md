---
category: "创作"
title: "Compositor：工程即文件夹、AI Agent 能直接改写的开源 Photoshop 替代"
name: "Compositor"
description: "面向 Mac 的开源位图编辑器，图层、蒙版与调整层齐全，工程文件是普通 PNG 文件夹，可被 Claude Code 等 Agent 直接改写并实时重载。"
pubDate: 2027-01-01T21:58:55+08:00
author: "AIBOX"
draft: false
tags: ["图像编辑", "macOS", "开源", "AI Agent"]
icon: "/icons/compositor.png"
---

Photoshop 的订阅制让不少人寻找一次性买断或完全开源替代品，但大多数替代工具都差在「图层合成」这一核心能力上。Compositor 的特别之处在于：它既把 Photoshop 的合成工作流做全了，还把工程文件格式设计成对 AI Agent 完全敞开——`.comp` 工程就是一个装着 PNG 图层和清单的普通文件夹。

## 什么是 Compositor？

Compositor 是前 Google / Apple 设计师 Robbie Tilton 独立开发的开源位图图像编辑器（约 15.7K Star，MIT，Swift 编写），专为 macOS 26+ 与 Apple 芯片打造。它按 Photoshop 的习惯组织图层与文件夹、图层蒙版、剪贴蒙版、调整层与图层效果，混色模式顺序也与 Photoshop 对齐，并支持导入 PSD/PSB、Camera Raw 滤镜与去背景。真正让它区别于同类的是工程格式：`.comp` 是纯文件夹结构，图层是普通 PNG、蒙版是独立的 `.mask.png`，任何能改本地文件的脚本或 Agent 都能直接写入，界面会在约半秒内热重载。

### 核心优势

1. **合成能力完整**：图层/文件夹、蒙版、剪贴蒙版、调整层与混色模式对齐 Photoshop
2. **工程即文件夹**：`.comp` 无私有格式、无插件或 API，Agent 与脚本可直接读写
3. **热重载自动化**：Agent 写入图层后画布自动刷新，改完即是可继续手调的普通图层
4. **可自行改造**：可下载 Xcode 工程增删功能，自动更新与签名公证

### 市场定位

桌面图像编辑器对比：

- **开源 + Agent 可编程**：Compositor，唯一把工程格式做成纯文件夹的主流合成器
- **开源跨平台老牌**：GIMP、Krita，功能全但不针对 AI Agent 工作流设计
- **闭源行业标准**：Adobe Photoshop，生态与插件最全，但订阅制且格式封闭
- **云端 AI 设计**：[Dzine](/project/dzine/)、[Lovart](/project/lovart/)，走在线生成路线而非本地合成

如果你用 Mac 且希望「人手动微调 + Agent 批量改图层」协同，Compositor 目前几乎没有对手。

## 快速上手

### 安装

```bash
brew install --cask robbietilton-compositor
```

也可从 GitHub Releases 下载，或克隆仓库用 Xcode 26+ 打开 `Compositor.xcodeproj` 自行构建（要求 Apple 芯片、macOS 26.0+）。

### 手动合成或交给 Agent

手动：按 Photoshop 习惯新建图层、加蒙版与调整层即可。

自动化：让 Claude Code、Codex 等能改本地文件的 Agent 按 `docs/writing-comp-files.md` 的规范直接写入 `.comp` 目录，例如新增一个 PNG 图层或改某张蒙版，界面随即热重载。

## 使用建议

- **把 Agent 当批量图层工人**：重复性的抠图替换、批量改色、套版式交给 Agent，最终细节自己手调
- **保持图层命名规范**：给 PNG 与蒙版文件起清晰名字，Agent 读写时更不易出错
- **重要版本另存一份**：工程是文件夹，直接复制目录就能做快照，比二进制文件更友好

## 注意事项

- 硬件门槛明确：**仅支持 Apple 芯片 + macOS 26.0+**，Intel Mac 与旧系统无法运行
- 暂不支持中文界面，作者一人维护且明确暂不接受本地化 PR
- PSD/PSB 导入只保留部分图层结构可编辑，复杂特效层可能需手动重建
- 「Works with AI agents」靠的是纯文件夹格式，不涉及插件或 API，别去找不存在的 SDK

## 总结

Compositor 用「工程即文件夹」这一朴素设计，同时满足了开源 Photoshop 替代与 AI Agent 可编程两件事。对 Mac 上既重视图层合成、又想把重复操作交给 Agent 的创作者来说，它是很独特的一个选择。

---

*本文最后更新于 2027 年 1 月 1 日*
