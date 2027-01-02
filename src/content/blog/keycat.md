---
category: "桌面宠物"
title: "KeyCat：带番茄钟与强制休息的键鼠同步黑猫桌宠"
name: "KeyCat"
description: "趴在小键盘前的黑猫桌宠，按键伸爪、摸头呼噜、会认快捷键，连续工作约 50 分钟会趴在键盘上强制休息；自 v1.2.0 起闭源。"
pubDate: 2027-01-02T02:43:00+08:00
author: "AIBOX"
draft: false
tags: ["桌面宠物", "番茄钟", "闭源", "免费"]
icon: "/icons/keycat.png"
---

KeyCat 不只是「你敲它敲」：摸头会呼噜、双击慢眨眼、久无人理自己睡着，还会认快捷键（连按退格冒汗、保存时点头）；最有特点是连续工作约 50 分钟它会直接趴在键盘上不让你打字，逼你休息。

## 什么是 KeyCat？

KeyCat 是 ElloboDK 开发的免费桌面宠物（自 v1.2.0 起不再公开源码，仓库只发布安装包）。它是一只趴在桌面小键盘前的黑猫：按哪个键伸爪按哪个键，鼠标移动时视线与桌上鼠标跟着走；提供 11 种毛色与「捏一只」编辑器（可从照片取色定花纹），支持第二只猫陪伴或分工，配有番茄钟与强制休息（约 50 分钟趴键盘打断）、「今日小结」统计按键与摸头次数；鼠标穿透与全屏自动隐藏，除检查更新外不联网，只记按键次数与时长、不记具体内容。

### 核心优势

1. **约束型陪伴**：番茄钟与强制休息，真正提醒你停下
2. **丰富的互动细节**：认快捷键、摸头呼噜、睡眠、双猫互动与捏猫编辑器
3. **隐私与不打扰**：不记输入内容、不联网、鼠标穿透与全屏隐藏
4. **多平台**：macOS 13+、Windows 10/11、Linux（X11）

### 市场定位

键鼠同步桌宠对比：

- **强制休息 + 捏猫、已闭源**：KeyCat
- **开源 + Live2D 换模型**：[bongocat](/project/bongocat/)
- **开源 + OBS/皮肤工坊**：[kurocat](/project/kurocat/)
- **八猫轮班 + 换猫动画**：[clack-clack](/project/clack-clack/)

看重「健康提醒」而非换肤自由度，KeyCat 的强制休息是别家少见的卖点。

## 快速上手

### 安装

从 Releases 或下载页取对应安装包（macOS 拖入应用程序、Windows 运行 Setup.exe、Linux 用 `.deb` 或 AppImage）：

```bash
# macOS
curl -L -o /tmp/KeyCat-macOS.zip https://github.com/ElloboDK/KeyCat/releases/latest/download/KeyCat-macOS.zip \
&& unzip -qo /tmp/KeyCat-macOS.zip -d /Applications && open /Applications/KeyCat.app
# Debian / Ubuntu
curl -L -o /tmp/KeyCat-Linux.deb https://github.com/ElloboDK/KeyCat/releases/latest/download/KeyCat-Linux.deb \
&& sudo apt install -y /tmp/KeyCat-Linux.deb
```

首次启动在 macOS「输入监控」授权，再右键猫或托盘图标进入设置。

## 使用建议

- **开启强制休息**：把 50 分钟提醒用起来，护眼护腕
- **管理员游戏需切模式**：以管理员身份运行的游戏收不到按键时，按设置切到管理员模式重启
- **两只猫分工**：一只管键盘一只管鼠标，更有意思

## 注意事项

- **自 v1.2.0 起不再公开源码**（作者称因有人小改后收费倒卖），无法用源码审计二进制，这是使用时最需知道的限制
- 自定义许可：个人与工作场景免费、设备不限、可分享未修改官方包，但禁止出售、付费墙、发布修改版，名称与图标不在授权内
- Linux 仅支持 X11（Wayland 收不到按键），独占全屏游戏会盖住猫

## 总结

KeyCat 把桌宠从「可爱装饰」往「工作节律管家」推了一步，番茄钟与强制休息很实用；但闭源且限制再分发，使用前需权衡对可审计性的要求。

---

*本文最后更新于 2027 年 1 月 2 日*
