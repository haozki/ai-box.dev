---
category: "辅助工具"
title: "NanaZip：为现代 Windows 重做界面的 7-Zip 衍生压缩软件"
name: "NanaZip"
description: "M2Team 基于 7-Zip 源码衍生的开源压缩工具，补齐深色模式、Mica 材质与新右键菜单，扩展 Zstandard/LZ4/Brotli 等格式与智能解压。"
pubDate: 2027-01-02T01:35:00+08:00
author: "AIBOX"
draft: false
tags: ["Windows", "压缩", "开源"]
icon: "/icons/nanazip.png"
---

7-Zip 压缩率可靠、免费开源，但界面停留在十几年前，深色模式、Win11 新右键菜单、Mica 材质统统没有。NanaZip 从 7-Zip 源码衍生，把现代 Windows 体验补齐，还扩展了 Zstandard、LZ4、Brotli、Electron ASAR 等格式和智能解压，是 7-Zip 的现代化替代。

## 什么是 NanaZip？

NanaZip 是 M2Team（Kenji Mouri）开源（约 15.7K Star，官网 nanazip.org）的 Windows 文件压缩与解压工具，从 7-Zip 源码衍生而来。它继承 7-Zip 全部功能，新增深色模式、Mica 材质主窗口、Windows 10/11 资源管理器右键菜单、MSIX 打包与智能解压（单根目录包自动省去一层嵌套），并扩展 Zstandard、LZ4、Brotli、Electron ASAR、.NET Single File Bundle 等格式与 BLAKE2b、SHA3 等大量哈希算法；默认传递 Mark-of-the-Web，内置控制流保护、Shadow Stack 等安全缓解，支持组策略统一下发，并提供 7-Zip 执行别名便于迁移。

### 核心优势

1. **现代 Windows 原生体验**：深色模式、Mica 材质、Win10/11 新右键菜单
2. **格式与算法扩展**：在 7-Zip 基础上加 Zstandard、LZ4、Brotli、ASAR 与多种哈希
3. **智能解压**：单根目录压缩包自动去一层嵌套，少点一次
4. **安全与部署友好**：传递 MotW、CFI/Shadow Stack、组策略下发、MSIX 打包与 7-Zip 别名

### 市场定位

Windows 压缩软件对比：

- **NanaZip**：7-Zip 内核 + 现代界面与格式扩展，开源免费
- **7-Zip**：经典可靠、兼容性最广，界面较旧
- **WinRAR / Bandizip**：商业软件，体验与格式各有侧重

喜欢 7-Zip 的可靠又想要现代界面，NanaZip 几乎是无缝升级；与 [Bulk Crap Uninstaller](/project/bulk-crap-uninstaller/) 同属 Windows 系统工具序列。

## 快速上手

### 安装

推荐 Microsoft Store 或包管理器：

```bash
winget install M2Team.NanaZip
```

也可从 Releases 下载 MSIX 包或使用便携版。

### 使用

在资源管理器右键压缩包选 NanaZip 菜单解压；打开单根目录包时智能解压自动处理层级；压缩时可选扩展格式与哈希算法。

## 使用建议

- **从 7-Zip 迁移很顺**：启用 7-Zip 执行别名后，旧脚本与关联可平滑过渡
- **企业部署用组策略**：内置安全缓解可通过组策略统一下发
- **校验大文件用新哈希**：BLAKE2b、SHA3 等现成可用

## 注意事项

- 许可分层：NanaZip 自身 MIT，图标为 CC BY-ND 4.0，`NanaZip.Core\SevenZip` 等 7-Zip 衍生源码遵循 7-Zip License，第三方库各自许可；GitHub API 识别为 `NOASSERTION`，以 `License.md` 原文为准
- 另有 NanaZip Classic 变体，界面与更新通道不同
- 仅面向 Windows

## 总结

NanaZip 在保留 7-Zip 全部可靠性的同时，把深色模式、Mica、新右键菜单、智能解压与现代格式一次补齐，是 Windows 上很值得换用的开源压缩软件。许可按 `License.md` 分层理解即可；想要经典原味继续用 7-Zip，想要现代体验就选它。

---

*本文最后更新于 2027 年 1 月 2 日*
