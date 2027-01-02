---
category: "桌面宠物"
title: "BongoCat：把键鼠输入映射成 Live2D 猫动作的桌面宠物"
name: "BongoCat"
description: "用键盘敲击、鼠标与手柄输入实时驱动 Live2D 猫动作的开源桌宠，支持导入自制模型、插件中心与点击穿透，离线运行不收集数据。"
pubDate: 2027-01-02T02:41:00+08:00
author: "AIBOX"
draft: false
tags: ["桌面宠物", "Live2D", "Rust", "开源"]
icon: "/icons/bongocat.png"
---

桌面宠物里最经典的一类是「你敲键盘它敲键」。BongoCat 把这个交互做成了 Live2D 猫：每次按键都触发对应动作帧，猫眼与猫爪跟着光标走，还能换自制模型、装插件，直播录屏时把窗口设成透明叠加就行。

## 什么是 BongoCat？

BongoCat 是 [ayangweb/BongoCat](https://github.com/ayangweb/BongoCat)（约 25.2K Star，Apache-2.0，Rust + Tauri）的桌面宠物。它用**输入映射而非循环动画**：每次键鼠与手柄输入都触发与键位对应的动作帧，猫眼与猫爪随光标移动；支持导入 Cubism 3/4 标准 Live2D 模型（把模型文件夹拖到猫窗口即切换），配有社区模型库 Awesome-BongoCat 与插件中心（番茄钟、按键音效、输入法状态）；窗口支持置顶、点击穿透、悬停隐藏与无操作自动隐藏，完全离线运行、不收集用户数据。

### 核心优势

1. **输入映射驱动**：每次按键对应专属动作帧，比循环动画更有互动感
2. **Live2D 模型生态**：兼容 Cubism 3/4，社区模型库可浏览投稿
3. **插件中心 + 窗口灵活**：番茄钟等插件、点击穿透与透明叠加适合直播
4. **离线与隐私友好**：不联网、不收集数据，断网照常工作

### 市场定位

键鼠同步桌宠对比：

- **Live2D 换模型 + 插件中心**：BongoCat
- **八只内置猫 + 换猫动画**：[clack-clack](/project/clack-clack/)
- **原生轻量 + OBS 叠加 + 皮肤工坊**：[kurocat](/project/kurocat/)
- **番茄钟/强制休息 + 已闭源**：[keycat](/project/keycat/)
- **联动 AI 编程 Agent**：[openpets](/project/openpets/)

喜欢折腾 Live2D 形象与插件，BongoCat 的生态最丰富。

## 快速上手

### 安装

从 Releases 取对应平台安装包（Windows x64 / ARM64、macOS Apple Silicon / Intel，或 Homebrew）：

```bash
# 安装包见 https://github.com/ayangweb/BongoCat/releases/latest
```

### 基本使用

打开后猫即出现在桌面，打字它拍键、动鼠标它跟随。想换形象时，把根目录含 `.model3.json` 的 Live2D 模型文件夹整个拖到猫窗口上自动加载；直播时把背景设为透明并叠加到画面。

## 使用建议

- **开点击穿透**：不挡日常操作，猫只是安静陪伴
- **直播用透明背景**：叠加到 OBS 画面即可
- **按需启停插件**：番茄钟、按键音效可单独开关

## 注意事项

- 仓库 homepage 指向模型资源库 Awesome-BongoCat，不是项目官网
- 2025-03 建仓，2026-09 重新以 Apache-2.0 授权；现标注支持 macOS 与 Windows，早期版本另有 Linux (x11)
- 灵感源自 Bongo-Cat-Mver，本项目在 macOS 上重写并扩展至多平台

## 总结

BongoCat 用 Live2D 模型生态、输入精准映射与插件中心，把键鼠桌宠做到了高完成度，且离线不收集数据。它是想装扮桌面或做直播叠加时最受欢迎的选择之一。

---

*本文最后更新于 2027 年 1 月 2 日*
