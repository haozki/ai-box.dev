---
category: "桌面宠物"
title: "Clack-Clack：八只猫轮班、带换猫动画的键鼠同步桌宠"
name: "Clack-Clack"
description: "常驻 macOS/Windows 的键鼠同步桌宠，八只猫可切换并带顶头对峙换猫动画，含隐私模式与一键暂停，事件只在本机驱动动画。"
pubDate: 2027-01-02T02:42:00+08:00
author: "AIBOX"
draft: false
tags: ["桌面宠物", "macOS", "Windows", "开源"]
icon: "/icons/clack-clack.png"
---

有些桌宠靠换 Skins 取胜，Clack-Clack 走的是「八只猫轮班」：黑猫、暹罗、橘虎、布偶……每只都能改名，换猫时新猫还会从左边走来、和旧猫顶头对峙三秒再落座，仪式感拉满。

## 什么是 Clack-Clack？

Clack-Clack 是 [Chingyim/Clack-Clack](https://github.com/Chingyim/Clack-Clack)（约 955 Star）的键鼠同步桌宠，支持 macOS 与 Windows。猫猫交替伸爪敲键、按过的键位上方浮出键名，移动鼠标时侧身伸爪握住光标；内置八只猫（黑猫、暹罗、橘白虎斑「黄粽子」、旺财、奶牛猫、布偶猫、豹猫、狸花猫）可切换并改名，换猫是一段含入场、三秒顶头对峙与战斗音的完整动画。提供隐私模式（共享屏幕时隐藏键名）、一键暂停键鼠同步；事件只在本机驱动动画，不读剪贴板、不读输入法文字、不留按键历史、不上传。

### 核心优势

1. **八只猫 + 换猫动画**：顶头对峙三秒再落座，趣味性强
2. **隐私模式**：投屏时只显示双爪轻拍，隐藏具体键位
3. **一键暂停**：猫留在原地休息，不打扰工作
4. **本机事件、零上传**：不读剪贴板与输入文字，不留历史

### 市场定位

键鼠同步桌宠对比：

- **内置八猫 + 换猫动画、上手简单**：Clack-Clack
- **Live2D 换模型 + 插件**：[bongocat](/project/bongocat/)
- **原生轻量 + OBS/皮肤工坊**：[kurocat](/project/kurocat/)
- **强制休息 + 已闭源**：[keycat](/project/keycat/)

不想折腾模型、就想挑只可爱猫陪着打字，Clack-Clack 开箱即用。

## 快速上手

### 安装

从 Releases 取对应包（另提供 Gitee 镜像，国内下载更稳）：

```bash
# macOS：macOS-arm64.dmg（Apple 芯片、macOS 12+）
# Windows：Windows-x64-setup.exe（10/11 64 位）
# https://github.com/Chingyim/Clack-Clack/releases/latest
```

macOS 首次启动需在「系统设置 → 隐私与安全性 → 输入监控」勾选 Clack Clack 并重启应用，之后右键菜单栏或托盘猫头图标进入设置。

## 使用建议

- **投屏前开隐私模式**：避免暴露正在输入的内容
- **需要专注时一键暂停**：猫会安静待着
- **给猫改个名字**：设置里可自定义，更有陪伴感

## 注意事项

- 仓库未声明任何许可证（GitHub 返回 `license: null`），默认保留所有权利，二次使用或再分发前需联系作者
- 同名仓库有两个：`Chingyim/Clack-Clack`（本项，原作者）与 `ai-pm-lab/Clack-Clack`（Tauri 2 重写版），关系未见官方说明
- macOS 只出 arm64，Intel Mac 需自行编译通用包；首次打开可能被 Gatekeeper/SmartScreen 拦一次

## 总结

Clack-Clack 用八只猫、换猫动画和隐私模式做出了轻巧又有温度的桌宠体验，且输入事件完全留在本机。它适合想要简单可爱、不折腾模型的桌面陪伴用户。

---

*本文最后更新于 2027 年 1 月 2 日*
