---
category: "开发部署"
title: "Notepad3：解压即用、可整体装进 U 盘的 Windows 便携编辑器"
name: "Notepad3"
description: "基于 Scintilla 的 Windows 轻量编辑器，全部设置存于同目录 INI、绿色可迁移，集成 grepWin 搜索与 AES-256 文件加解密。"
pubDate: 2027-01-02T00:55:00+08:00
author: "AIBOX"
draft: false
tags: ["编辑器", "Windows", "Scintilla", "开源"]
icon: "/icons/notepad3.png"
---

有些场景不方便装软件：公用电脑、受限的工作机、 or 想把所有工具随身带在 U 盘里。Notepad3 就是为这种需求设计的——完全免安装，解压运行，设置全部写在可执行文件旁的 INI 里，整个目录拷走就能换台机器继续用，还能顺手替换系统记事本。

## 什么是 Notepad3？

Notepad3 是 Rizonesoft 开源（BSD 3-Clause，约 6.7K Star，官网 rizonesoft.com）的 Windows 文本编辑器，基于 Scintilla 与 Lexilla 构建，覆盖 REST 之外的代码与文本编辑需求。它完全便携、解压即用，全部设置写入可执行文件旁的 `Notepad3.ini`，可随 U 盘整体迁移；提供代码折叠、书签、括号匹配、正则查找替换与编码转换，集成 grepWin 文件内容搜索（`Ctrl+Shift+F`），并内置 AES-256（Rijndael）文件加解密与命令行批处理工具，支持暗色模式与高 DPI。

### 核心优势

1. **彻底便携**：不写系统目录，程序与设置同在一处，拷到 U 盘随处可用
2. **grepWin 集成**：`Ctrl+Shift+F` 直接做正则内容搜索，排查日志与代码很顺手
3. **内置加密**：AES-256 Rijndael 文件加解密，处理敏感小文件不必另装工具
4. **可替换系统记事本**：按官方文档做系统级集成后，双击 txt 默认用它打开
5. **细节打磨**：暗色模式、高 DPI、16 字段可定制状态栏、文件历史记住光标与编码

### 市场定位

Notepad2 系轻量编辑器对比：

- **Notepad3**：最侧重便携与系统记事本替换，功能均衡、绿色免安装
- **[Notepad4](/project/notepad4/)**：现代化 C++ 重写，语法标准更跟进、单文件绿色
- **[Notepad--](/project/notepad--/)**：跨平台分支，覆盖 Linux/macOS 与国产系统

三者和 Notepad++ 同属轻量编辑器谱系，Notepad3 的关键词是「便携 + 记事本替代」。

## 快速上手

### 安装

无需安装：从官网下载签名安装包，或到 GitHub Releases 下压缩包，解压后直接运行 `Notepad3.exe`；官方另有 Nightly 预发布通道。

### 配置

按 `Ctrl+F7` 直接用编辑器打开配置文件 `Notepad3.ini`，在其中调整界面、状态栏与高级设置；设置与 exe 同目录，整体复制即可迁移。需要接管系统记事本时按官方文档做系统级集成。

## 使用建议

- **放进随身工具盘**：把 `Notepad3.exe` 与 `Notepad3.ini` 一起放 U 盘，换机配置不丢
- **用 `Ctrl+F7` 调设置**：改配置不用到处找文件，编辑器自己打开给你
- **grepWin 搜目录**：在多个文件里找关键字比逐个打开快得多

## 注意事项

- 许可为 BSD 3-Clause，许可文件实际位于 `Build/Docs/License.txt`（不在仓库根）
- 官网为 Rizonesoft 产品页，中文站 notepad3.cn 为非官方
- 仅面向 Windows，跨平台需求请看 [Notepad--](/project/notepad--/)

## 总结

Notepad3 把「绿色便携 + 免安装 + 可替换记事本」做到了极致，同时没在正则搜索、编码转换与文件加密上妥协。对经常在不固定电脑上处理文本、或想让记事本更好用的 Windows 用户，它是非常省心的选择；追新语法标准可看 [Notepad4](/project/notepad4/)，跨平台则看 [Notepad--](/project/notepad--/)。

---

*本文最后更新于 2027 年 1 月 2 日*
