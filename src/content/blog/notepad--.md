---
category: "开发部署"
title: "Notepad--：重点适配国产 Linux 的跨平台轻量文本编辑器"
name: "Notepad--"
description: "C++ 与 Qt 编写的开源编辑器，一套代码覆盖 Windows/Linux/macOS，适配统信 UOS 等国产系统，支持语法高亮、文件对比与 Lua 插件。"
pubDate: 2027-01-02T00:54:00+08:00
author: "AIBOX"
draft: false
tags: ["编辑器", "Windows", "Linux", "macOS", "开源"]
icon: "/icons/notepad--.png"
---

Notepad++ 好用，但只在 Windows 上。想在 Linux（尤其是统信 UOS 这类国产发行版）或 macOS 上获得接近的编辑体验，Notepad-- 是一个国产开发者做的跨平台替代：用 C++ 与 Qt 一套代码打通三大平台，还带 Lua 插件系统。

## 什么是 Notepad--？

Notepad-- 是 cxasm 开源（GPL-3.0，约 10.4K Star）的跨平台文本编辑器，用 C++ 与 Qt 编写，一套代码覆盖 Windows、Linux 与 macOS，重点适配统信 UOS 等国产 Linux 发行版。它提供语法高亮、多标签编辑、文件对比，并以 Lua 脚本扩展插件能力，面向需要在 Windows 之外获得一致编辑体验、寻找 Notepad++ 跨平台替代品的开发与运维人员。主库托管在 Gitee，GitHub 为定期同步镜像，最新版与问题反馈以 Gitee 为主。

### 核心优势

1. **真正跨平台**：Windows / Linux / macOS 一套界面与体验，尤其照顾国产 Linux 发行版
2. **Lua 插件系统**：可用 Lua 编写插件扩展能力，仓库附插件编程说明
3. **轻量且分发形态多**：Windows 提供插件版安装包（关联右键菜单）与绿色免安装压缩包，Arch 有 AUR 包
4. **贴近 Notepad++ 习惯**：多标签、语法高亮与文件对比，迁移成本低

### 市场定位

轻量文本编辑器对比：

- **Notepad--**：跨平台（含国产 Linux）+ Lua 插件，Notepad++ 的跨平台替代
- **[Notepad3](/project/notepad3/) / [Notepad4](/project/notepad4/)**：Notepad2 系分支，专注 Windows 便携与绿色单文件
- **Notepad++**：Windows 老牌，插件生态最大但不跨平台

需要跨 Windows/Linux/macOS 统一工具链，Notepad-- 是这一组里唯一的选择；只在 Windows 上要极致便携则看 Notepad3 / Notepad4。

## 快速上手

### 安装

Windows 与 macOS 从项目 Releases 下载安装包（macOS 提供 arm64 dmg，需 macOS 12+）；Arch Linux 可用 AUR：

```bash
yay -S notepad---git
```

### 使用与编译

Windows 解压绿色包后直接运行主程序即可打开文本或代码文件。若发行版无现成包，Ubuntu/Debian 可按 README 用 CMake 自行编译：

```bash
sudo apt-get install g++ make cmake qtbase5-dev qt5-qmake qtbase5-dev-tools
cmake -B build -DCMAKE_BUILD_TYPE=Release
cd build && make -j && cpack
```

## 使用建议

- **国产 Linux 环境优先试用**：对统信 UOS 等的适配是它的主打场景
- **免安装版随 U 盘走**：Windows 绿色包不写系统目录，适合临时机器
- **插件用 Lua 定制**：有批量文本处理需求时，按仓库说明写 Lua 插件比外部脚本更顺手

## 注意事项

- 主仓库在 Gitee（`gitee.com/cxasm/notepad--`），GitHub 仅为镜像，追新版本与提 issue 去 Gitee
- GPL-3.0 许可，二次分发需遵守对应条款
- 编译安装需 Qt5 开发环境，首次构建耗时较长

## 总结

Notepad-- 以「跨平台 + 国产 Linux 适配 + Lua 插件」在庞大的 Notepad 系编辑器里占住了独特位置，是国产系统与多平台办公场景下很实用的 Notepad++ 替代。只在 Windows 上追求单文件绿色可看 [Notepad3](/project/notepad3/)、[Notepad4](/project/notepad4/)；跨平台一致体验则首选它。

---

*本文最后更新于 2027 年 1 月 2 日*
