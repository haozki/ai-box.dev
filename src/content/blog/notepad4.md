---
category: "开发部署"
title: "Notepad4：用现代 C++ 重写的单文件绿色 Windows 编辑器"
name: "Notepad4"
description: "从 Notepad2 与 Notepad2-mod 现代化重写的轻量编辑器，单文件便携、语法高亮紧跟语言新标准，附 matepath 文件浏览器。"
pubDate: 2027-01-02T00:56:00+08:00
author: "AIBOX"
draft: false
tags: ["编辑器", "Windows", "Scintilla", "开源"]
icon: "/icons/notepad4.png"
---

Notepad2 轻快但语法标准渐旧，Notepad4 接过了这面旗：用现代 C++ 重写，单文件绿色运行，语法高亮与 API 补全紧跟 C++20、C# 12、CSS 新快照，还附赠一个文件浏览器 matepath。想找一款「比记事本强、又不臃肿」的代码/日志编辑器，它很值得一看。

## 什么是 Notepad4？

Notepad4 是 zufuliu（Zufu Liu）开源（BSD 3-Clause，约 5.0K Star）的 Windows 轻量文本编辑器，基于 Scintilla，由 Florian Balmer 的 Notepad2 与 XhmikosR 的 Notepad2-mod 用现代 C++ 重写而来，单文件即可运行、不写系统目录。它为大量语言提供语法高亮、代码折叠、自动补全与 API 列表（README 标注跟进到 C# 12.0、C++20、CSS 2023-12 快照等），相比官方 Notepad2 增加书签、全词标记与匹配计数、括号自动补全、Base64 编解码与 CallTip 颜色预览，并随包附带文件浏览器 matepath；界面本地化覆盖简繁中文、日、韩等多语区。

### 核心优势

1. **语法标准跟进及时**：高亮与 API 列表紧跟主流语言新版本，写现代代码不报「不认识」
2. **单文件绿色便携**：不写系统目录，解压即用，MSVC / Clang / GCC 三条工具链均可自构建
3. **实用增强**：书签、全词匹配计数、括号补全、Base64 编解码、CallTip 颜色预览
4. **附 matepath 文件浏览器**：由 metapath 重写，可单独启动当侧边文件树
5. **多语言本地化**：简体/繁体中文、日语、韩语等覆盖完整

### 市场定位

Notepad2 系对比：

- **Notepad4**：现代 C++ 重写、语法标准最新、单文件绿色，偏「轻量代码编辑」
- **[Notepad3](/project/notepad3/)**：更强调便携与系统记事本替换，内置 grepWin 与文件加密
- **[Notepad--](/project/notepad--/)**：跨平台分支，支持 Linux/macOS 与国产系统

要语法新、单文件干净看 Notepad4；要 grepWin/加密与记事本替换看 Notepad3；跨平台看 Notepad--。

## 快速上手

### 安装

从仓库 Releases 下载对应架构压缩包，解压后运行 `Notepad4.exe` 即可，无需安装。如需自行构建，README 提供 MSVC / Clang / GCC 三条工具链，详细步骤见仓库 Wiki 的 Build Notepad4。

### 使用

打开文件后按扩展名自动匹配高亮与折叠；输入函数名弹出 API 提示列表；随包附带的 matepath 可单独启动作文件浏览器。

## 使用建议

- **替代系统记事本看代码/日志**：轻量启动、高亮折叠，比记事本直观得多
- **用 matepath 管小项目**：临时改一组配置文件时，文件树 + 编辑一体很方便
- **Base64 编解码随手用**：处理小型编码串不必开在线工具

## 注意事项

- 许可为 BSD 3-Clause，版权含 Notepad4、matepath、Notepad2-mod、Notepad2、metapath 五层
- `v25.07r5738` 及之后不再支持 Windows XP、Server 2003 与 ARM32 的 Windows RT，旧系统需用更早版本
- 无独立官网，文档与发行均在 GitHub（Wiki 含构建与本地化说明）

## 总结

Notepad4 在 Notepad2 的轻快骨架上用现代 C++ 焕了新，语法标准、补全与实用小功能都跟得上当下，单文件绿色又免去安装负担。它是 Windows 上「轻量但认真」的代码/文本编辑选择，与 [Notepad3](/project/notepad3/)、[Notepad--](/project/notepad--/) 各按侧重取舍即可。

---

*本文最后更新于 2027 年 1 月 2 日*
