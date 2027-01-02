---
category: "桌面宠物"
title: "KuroCat：原生三端、支持 OBS 叠加与皮肤工坊的小黑猫桌宠"
name: "KuroCat"
description: "macOS/Windows/Linux 原生实现的键鼠同步黑猫，硬件级输入监听、2.5D 球面转头与捕猎圆瞳，支持 OBS 透明叠加与在线皮肤工坊。"
pubDate: 2027-01-02T02:44:00+08:00
author: "AIBOX"
draft: false
tags: ["桌面宠物", "OBS", "直播", "开源"]
icon: "/icons/kurocat.png"
---

想要一只不依赖 WebView、体积极小、还能在 OBS 直播里做透明叠加的桌宠？KuroCat 用三端原生实现交出了答案：macOS 走 Swift + IOHIDManager，Windows 用 C++17 + Raw Input，Linux 用 GTK3 + Cairo，单文件约 802 KB 双击即跑。

## 什么是 KuroCat？

KuroCat 是 [chanke17/KuroCat](https://github.com/chanke17/KuroCat)（官网 kurocat.cc，约 1.1K Star，MIT）的小黑猫桌宠，蹲在桌面小键盘与鼠标旁，实时复刻单键、组合键与鼠标移动，全屏游戏里也能响应。除拍键外还有 2.5D 球面转头、晃鼠标触发的捕猎圆瞳、数位板握笔与拎后颈拖拽；主播可把它作 OBS 透明窗口或 `#00FF00` 绿幕叠加层。在线皮肤工坊 workshop.kurocat.cc 支持照片取色、贝塞尔花纹画板，导出 `.kurocat` / `.kurokb` 拖到猫身上即换；另附零依赖 Node 的 `kurocat-mcp`，可让 Claude、Cursor 生成并安装皮肤，并覆盖统信 UOS 与银河麒麟。

### 核心优势

1. **三端原生、极致轻量**：不碰 WebView，Windows 单文件约 802 KB
2. **硬件级输入监听**：切输入法不影响读键，Windows 支持 DirectX/Vulkan 游戏内按键
3. **直播叠加友好**：OBS 透明窗口或绿幕两种模式，附主流直播伴侣接法
4. **皮肤工坊 + MCP**：在线画板定制皮肤，导出即拖即换，还能让 AI 生成

### 市场定位

键鼠同步桌宠对比：

- **原生轻量 + OBS 叠加 + 皮肤工坊**：KuroCat
- **Live2D 换模型 + 插件中心**：[bongocat](/project/bongocat/)
- **八猫轮班 + 换猫动画**：[clack-clack](/project/clack-clack/)
- **强制休息、已闭源**：[keycat](/project/keycat/)

直播主播与看重原生性能的用户，KuroCat 的叠加与皮肤能力最贴合。

## 快速上手

### 安装

从 Releases 取对应平台安装包：

```bash
# macOS 通用包 / Windows 便携版见 https://github.com/chanke17/KuroCat/releases/latest
# Linux / 统信 UOS
sudo apt install ./KuroCat-*.deb
bash install.sh
```

macOS 首次启动需右键打开并在「系统设置 → 隐私与安全性 → 输入监控」授权。

### 基本使用

猫蹲在桌面右下，敲键盘交替伸爪、动鼠标球面转头；右键猫或托盘图标进设置，可换猫、调帧率、开 OBS 透明或绿幕模式；皮肤工坊导出的 `.kurocat` 拖到猫身上即时生效。

## 使用建议

- **闲置自动降帧省电**：30→20→10 fps 自适应，无需手动干预
- **直播用透明窗口模式**：省去绿幕调试，直接叠加
- **用 MCP 让 AI 生成皮肤**：配合 Claude / Cursor 快速定制

## 注意事项

- **与 `qianyiai/KuroCat` 同名但不同源**：两支均 2026-11 冒起、均 MIT，但非 fork，皮肤格式互不兼容（本支 `.kurocat`/`.kurokb`，另一支 JSON schema），官网分别为 kurocat.cc 与 kurocat.org
- 本支主打原生轻量与直播叠加；另一支 Rust + Tauri、3D/2D 双引擎、重心更偏 AI 伴侣
- 请留意官网与仓库对应，避免装错版本

## 总结

KuroCat 以原生实现换来极小体积与硬件级输入响应，再叠加 OBS 直播模式与皮肤工坊，是键鼠桌宠里偏「硬核与主播向」的一支。同名项目易混，认准 kurocat.cc 即可。

---

*本文最后更新于 2027 年 1 月 2 日*
