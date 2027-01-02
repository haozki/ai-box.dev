---
category: "前端框架"
title: "Maple Mono：带连字与 Nerd-Font 图标的圆角等宽编程字体"
name: "Maple Mono"
description: "开源圆角等宽编程字体，内置智能连字与一等 Nerd-Font 图标支持，可变字重连续可调，CN 版补全简繁日字符并实现中英文 2:1 严格等宽对齐。"
pubDate: 2027-01-01T22:41:09+08:00
author: "AIBOX"
draft: false
tags: ["字体", "开发工具", "开源", "OFL"]
icon: "/icons/maple-font.png"
---

写代码的字体大多是为英文设计的，中文一混排就对不齐；想要连字和终端图标，又得东拼西凑。Maple Mono 一并解决了：圆角设计、智能连字、Nerd-Font 图标内置，CN 版还能让中英文严格 2:1 等宽对齐。

## 什么是 Maple Mono？

Maple Mono 是 subframe7536 开发的开源圆角等宽编程字体（约 29.2K Star，OFL-1.1，官网 font.subf.dev）。它在保持代码可读性的同时优化视觉体验：V7 起为可变字体，字重连续可调并含细粒度斜体字形；内置大量智能连字，`@ $ % & Q ->` 等符号重绘，斜体 `f i j k l x y` 采用手写体；一等 Nerd-Font 图标支持让终端展示更丰富；CN 版本基于 Resource Han Rounded 补全简繁日字符集，实现中英文严格 2:1 等宽对齐。

### 核心优势

1. **中英 2:1 等宽**：CN 版混排严格对齐，中文注释排版整齐
2. **智能连字 + 符号重绘**：`->`、`!=` 等自动合字，代码辨识度提升
3. **Nerd-Font 图标内置**：终端 prompt、vim 图标无需另装补丁字体
4. **可变字重**：一款字体覆盖从细到粗的连续字重

### 市场定位

编程字体对比：

- **圆角 + 中文等宽**：Maple Mono，中文开发者体验最完整
- **经典默认**：JetBrains Mono、Cascadia Code，英文生态成熟
- **中文等宽同类**：Sarasa Gothic（更思源黑体风），风格更硬朗
- **终端美学**：连字 + Nerd-Font 让终端截图自带精致感

中文为主、常混排代码与注释的开发者，Maple Mono 的 2:1 对齐是杀手锏。

## 快速上手

### 安装

```bash
# Windows（Scoop）
scoop bucket add nerd-fonts
scoop install Maple-Mono-NF-CN

# macOS / Linux（Homebrew）
brew install --cask font-maple-mono-nf-cn
```

也可从 Releases 下载字体包，或克隆仓库自行构建。

### 启用

编辑器或终端把等宽字体设为 `Maple Mono`，并开启连字（如 VS Code 的 `editor.fontLigatures: true`），连字与图标即刻生效。

## 使用建议

- **选 NF-CN 变体**：同时获得图标与中文等宽，一步到位
- **编辑器开连字**：不开启连字等于浪费了一半特色
- **终端主题搭配圆角风格**：Maple 的圆润气质配柔和配色更好看

## 注意事项

- 当前默认分支为 V7 冻结快照，新特性在 `variable` 分支跟进
- CN 版字体文件较大，低端设备渲染略有开销
- OFL-1.1 许可，个人与商业均可免费使用，但不可单独出售字体本身
- 圆角风格见仁见智，团队统一字体前先征求意见

## 总结

Maple Mono 把「好看、好用、中英对齐、终端图标」四个愿望装进了一款字体。中文开发者的编辑器与终端，值得一试这套圆角等宽方案。

---

*本文最后更新于 2027 年 1 月 1 日*
